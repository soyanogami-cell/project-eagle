import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';
import dotenv from 'dotenv';
dotenv.config();

const API_KEY = process.env.GOOGLE_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({
    model: "gemini-2.5-pro",
    generationConfig: { responseMimeType: "application/json" }
});

const delay = ms => new Promise(res => setTimeout(res, ms));

async function generateWithRetry(prompt, retries = 7) {
    for (let i = 0; i < retries; i++) {
        try {
            const result = await model.generateContent(prompt);
            return JSON.parse(result.response.text());
        } catch (e) {
            if (e.status === 503 || e.message?.includes('503') || e.status === 500) {
                console.log(`   [503/500 Error] API overloaded. Retrying in ${Math.pow(2, i)}s...`);
                await delay(Math.pow(2, i) * 1000);
            } else {
                throw e;
            }
        }
    }
    throw new Error("Max retries reached.");
}

function loadData(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    const arrayStr = content.substring(content.indexOf('['), content.lastIndexOf(']') + 1);
    return { content, arrayStr, data: JSON.parse(arrayStr) };
}

async function enhanceExplanations(filePath) {
    const { content, arrayStr, data } = loadData(filePath);
    console.log(`\nEnhancing ${data.length} items in ${filePath}...`);
    
    const chunkSize = 20;
    const enhancedData = [...data];

    for (let i = 0; i < data.length; i += chunkSize) {
        const chunk = data.slice(i, i + chunkSize);
        console.log(`Processing chunk ${i} to ${Math.min(i + chunkSize - 1, data.length - 1)}...`);
        
        const prompt = `
You are an expert English teacher in Japan for Eiken Grade 5 (Junior High 1st Year).
I will provide a JSON array of questions.
Your task is to REVIEW and ENHANCE the "explanation" field for each question.
1. The explanation must be in Japanese, polite, and easy to understand for a 12-year-old.
2. It MUST explain WHY the correct answer is correct, giving Japanese translations of the key words or the whole sentence.
3. For syntax (語句整序), explain the grammar rule or sentence structure simply and state what goes in the ★ blank.
4. DO NOT change any IDs, questions, options, or correct answers. ONLY update the "explanation" field.

Return a JSON array of objects with ONLY "id" and the newly enhanced "explanation" string.
IMPORTANT: Even if the original explanation is an object like {"en":..., "ja":...}, replace it entirely with a single detailed Japanese string.

Questions:
${JSON.stringify(chunk, null, 2)}
`;
        try {
            const updates = await generateWithRetry(prompt);
            for (const update of updates) {
                const idx = enhancedData.findIndex(item => item.id === update.id);
                if (idx !== -1) {
                    enhancedData[idx].explanation = update.explanation;
                }
            }
        } catch (e) {
            console.error(`Failed on chunk ${i}:`, e.message);
        }
        await delay(3000);
    }
    
    let finalContent = content.replace(arrayStr, JSON.stringify(enhancedData, null, 4));
    fs.writeFileSync(filePath, finalContent, 'utf8');
    console.log(`✅ Saved enhanced explanations to ${filePath}`);
}

async function run() {
    await enhanceExplanations('./frontend/src/data/courses/eiken_5/mock1_vocab.js');
    await enhanceExplanations('./frontend/src/data/courses/eiken_5/mock1_conversation.js');
    await enhanceExplanations('./frontend/src/data/courses/eiken_5/mock1_syntax.js');
    console.log("All explanations enhanced!");
}
run();
