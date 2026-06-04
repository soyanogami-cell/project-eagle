import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';
import dotenv from 'dotenv';
dotenv.config();

const API_KEY = process.env.GOOGLE_API_KEY;
if (!API_KEY) {
    console.error("No GOOGLE_API_KEY found in .env");
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(API_KEY);
// Using 2.0-flash because it's fast, stable, and great for analytical tasks
const model = genAI.getGenerativeModel({
    model: "gemini-3.1-pro-preview",
    generationConfig: {
        responseMimeType: "application/json",
    }
});

function loadData(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    const arrayStr = content.substring(content.indexOf('['), content.lastIndexOf(']') + 1);
    return JSON.parse(arrayStr);
}

const delay = ms => new Promise(res => setTimeout(res, ms));

async function generateWithRetry(prompt, retries = 5) {
    for (let i = 0; i < retries; i++) {
        try {
            const result = await model.generateContent(prompt);
            return JSON.parse(result.response.text());
        } catch (e) {
            if (e.status === 503 || e.message.includes('503')) {
                console.log(`   [503] API overloaded. Retrying in ${Math.pow(2, i)}s...`);
                await delay(Math.pow(2, i) * 1000);
            } else {
                throw e;
            }
        }
    }
    throw new Error("Max retries reached for API call.");
}

async function auditQuestions(questions, sectionName) {
    console.log(`\n🔍 Auditing ${questions.length} questions in ${sectionName} using Gemini 3.1 Pro...`);
    const chunkSize = 15;
    const badQuestions = [];

    for (let i = 0; i < questions.length; i += chunkSize) {
        const chunk = questions.slice(i, i + chunkSize);
        const prompt = `
You are an expert English teacher and linguist in Japan specializing in Eiken Grade 5 (Junior High School 1st Year level).
I will provide a JSON array of questions.
Your task is to strictly identify ANY "bad questions" (悪問).
A "bad question" is defined as:
1. Too difficult for Eiken Grade 5 (e.g., uses relative pronouns, past perfect, difficult vocabulary outside the Grade 5 scope).
2. Has multiple possible correct answers among the options.
3. Has grammatical errors, unnatural English, or punctuation mistakes.
4. The Japanese translation/explanation does not match the English.

Output ONLY a JSON array of objects for the bad questions you found. If none, output an empty array [].
Schema for bad questions:
{
  "id": "question_id",
  "reason": "Explain in Japanese why it is a bad question and how to fix it."
}

Questions to evaluate:
${JSON.stringify(chunk, null, 2)}
`;
        try {
            const bad = await generateWithRetry(prompt);
            if (bad.length > 0) {
                badQuestions.push(...bad);
                for (const b of bad) {
                    console.log(`⚠️ Bad Question Found! ID: ${b.id}`);
                    console.log(`   Reason: ${b.reason}`);
                }
            }
        } catch (e) {
            console.error(`Error auditing chunk starting at ${i}:`, e.message);
        }
        await delay(3000); // Rate limit prevention
    }
    
    if (badQuestions.length === 0) {
        console.log(`✅ ${sectionName} passed the audit! No bad questions found.`);
    }
    return badQuestions;
}

async function run() {
    try {
        const vocab = loadData('./frontend/src/data/courses/eiken_5/mock1_vocab.js');
        const conv = loadData('./frontend/src/data/courses/eiken_5/mock1_conversation.js');
        const syntax = loadData('./frontend/src/data/courses/eiken_5/mock1_syntax.js');

        const allBad = [];
        allBad.push(...await auditQuestions(vocab, 'Vocab'));
        allBad.push(...await auditQuestions(conv, 'Conversation'));
        allBad.push(...await auditQuestions(syntax, 'Syntax'));

        if (allBad.length > 0) {
            fs.writeFileSync('eiken5_audit_report.json', JSON.stringify(allBad, null, 2));
            console.log(`\n📝 Audit report saved to eiken5_audit_report.json. Total bad questions: ${allBad.length}`);
        } else {
            console.log('\n🎉 All 100 questions are perfect! No bad questions found across all sections.');
        }
    } catch (e) {
        console.error("Fatal error:", e);
    }
}
run();
