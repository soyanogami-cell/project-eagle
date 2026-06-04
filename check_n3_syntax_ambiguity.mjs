import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import 'dotenv/config';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

if (!GOOGLE_API_KEY) {
    console.error("❌ GOOGLE_API_KEY is not set.");
    process.exit(1);
}

// Function to call Gemini
async function callGemini(prompt) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GOOGLE_API_KEY}`;
    
    const body = {
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
            temperature: 0.2, 
            responseMimeType: "application/json"
        }
    };

    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    });

    if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    return JSON.parse(data.candidates[0].content.parts[0].text);
}

async function checkAmbiguity() {
    const file1 = `file://${path.join(__dirname, 'frontend', 'src', 'data', 'questions_n3_syntax_1.js')}`;
    const file2 = `file://${path.join(__dirname, 'frontend', 'src', 'data', 'questions_n3_syntax_2.js')}`;

    console.log(`📦 Loading data...`);
    const mod1 = await import(file1);
    const mod2 = await import(file2);
    
    const allQuestions = [...mod1.n3_s_1, ...mod2.n3_s_2];

    console.log(`🤖 Double-checking ${allQuestions.length} questions for structural ambiguities (悪問) using AI...`);

    const badQuestions = [];
    const BATCH_SIZE = 10;
    
    for (let i = 0; i < allQuestions.length; i += BATCH_SIZE) {
        const batch = allQuestions.slice(i, i + BATCH_SIZE);
        console.log(`   Analyzing batch ${i+1} to ${i + batch.length}...`);

        const prompt = `You are an expert Japanese JLPT N3 examiner.
Your job is to find "悪問" (ambiguous/bad questions) in this JLPT sentence building quiz.
For each question, the user must arrange exactly 4 choices into the blanks.
Look at the 'choices'. Think if there is MORE THAN ONE perfectly natural, grammatically correct structural order using ALL 4 choices.
For example, if the pieces are ["昨日", "私は", "りんごを", "食べた"], "昨日 私は りんごを 食べた" and "私は 昨日 りんごを 食べた" are BOTH perfectly natural, which makes it an AMBIGUOUS bad question!
Another example: duplicate particles or interchangeable adverbs.

Analyze these questions:
${JSON.stringify(batch, null, 2)}

Return a JSON array of objects with exactly two keys: "id" and "is_ambiguous" (boolean). If it's ambiguous, add "reason" explaining the alternative natural order. If it's OK and only has ONE natural order, return is_ambiguous: false.`;

        try {
            const batchResult = await callGemini(prompt);
            for (const res of batchResult) {
                if (res.is_ambiguous) {
                    badQuestions.push(res);
                }
            }
        } catch (error) {
            console.error(`   ❌ Failed batch at index ${i}:`, error.message);
        }
        
        await new Promise(res => setTimeout(res, 2000));
    }

    console.log('\\n======================================');
    if (badQuestions.length === 0) {
        console.log('🎉 AI found ZERO ambiguous questions! All questions are perfectly logically solid.');
    } else {
        console.log(`⚠️ AI found ${badQuestions.length} potentially ambiguous questions (悪問):`);
        fs.writeFileSync('bad_questions.json', JSON.stringify(badQuestions, null, 2));
        console.log('Saved to bad_questions.json');
    }
    console.log('======================================\\n');
}

checkAmbiguity();
