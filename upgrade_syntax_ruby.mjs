import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenerativeAI } from "@google/generative-ai";
import 'dotenv/config';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

if (!GOOGLE_API_KEY) {
    console.error("❌ GOOGLE_API_KEY is not set.");
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(GOOGLE_API_KEY);

async function upgradeFile(filename) {
    const filePath = path.join(__dirname, 'frontend', 'src', 'data', filename);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Extract array content
    const arrayRegex = /export const [a-zA-Z0-9_]+ = (\[[\s\S]*\]);/;
    const match = content.match(arrayRegex);
    if (!match) {
        console.error("Could not parse array from", filename);
        return;
    }
    
    let questions = [];
    try {
        const { pathToFileURL } = await import('url');
        const fileUrl = pathToFileURL(filePath).href;
        const module = await import(fileUrl);
        const keys = Object.keys(module);
        questions = module[keys[0]];
    } catch(e) {
        console.error("Eval failed:", e);
        return;
    }

    console.log(`\n📦 Processing ${filename} (${questions.length} items)...`);

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    const BATCH_SIZE = 10;
    let upgradedQuestions = [];

    for (let i = 0; i < questions.length; i += BATCH_SIZE) {
        const batch = questions.slice(i, i + BATCH_SIZE);
        console.log(`   Upgrading batch ${i+1} to ${i + batch.length}...`);

        const prompt = `You are an expert Japanese localizer.
Task: Add inline ruby (Furigana) in the format "漢字(かんじ)" to the JLPT N3 Syntax JSON data.
Only add ruby to kanji. Do NOT add ruby if it's already there.

CRITICAL RULES FOR CONSISTENCY:
1. ONLY modify the strings inside 'display', 'choices', 'answers', and 'explanation'.
2. DO NOT modify 'id', 'type', 'english', or 'hiragana'.
3. CRUCIAL: The exact same ruby boundaries and characters MUST be used consistently across all fields in the same object.
   If a choice is "影響(えいきょう)で、", and that choice is the correct answer, the 'answers' array MUST have exactly "影響(えいきょう)で、". If it differs by even 1 character, the app logic will break entirely.
   - Good: choices: ["影響(えいきょう)で、"], answers: ["影響(えいきょう)で、"]
   - FATAL BUG: choices: ["影響(えいきょう)で、"], answers: ["影(えい)響(きょう)で、"]
4. Make sure you don't corrupt JSON brackets or quotes.

Input Batch:
${JSON.stringify(batch, null, 2)}

Return ONLY a perfectly valid JSON array containing the upgraded objects. No markdown formatting (\`\`\`json etc.). Just the raw JSON array.`;

        try {
            const result = await model.generateContent({
                contents: [{ role: "user", parts: [{ text: prompt }] }],
                generationConfig: {
                    temperature: 0.1,
                    responseMimeType: "application/json"
                }
            });
            const response = await result.response;
            const responseText = response.text().trim();
            const upgradedBatch = JSON.parse(responseText);
            upgradedQuestions.push(...upgradedBatch);
        } catch (error) {
            console.error(`   ❌ Failed batch at index ${i}:`, error.message);
            // Fallback: push the original batch if it fails
            upgradedQuestions.push(...batch);
        }
        
        await new Promise(res => setTimeout(res, 2000));
    }

    if (upgradedQuestions.length === questions.length) {
        const jsonStr = JSON.stringify(upgradedQuestions, null, 4);
        // Replace the array content inside the file
        const newContent = content.replace(arrayRegex, (fullMatch) => {
            const varNameMatch = fullMatch.match(/export const ([a-zA-Z0-9_]+) =/);
            const varName = varNameMatch[1];
            return `export const ${varName} = ${jsonStr};`;
        });
        fs.writeFileSync(filePath, newContent, 'utf8');
        console.log(`✅ Successfully saved upgraded Ruby data to ${filename}`);
    } else {
        console.error(`❌ Length mismatch on ${filename}. Expected ${questions.length}, got ${upgradedQuestions.length}. Save aborted.`);
    }
}

async function main() {
    await upgradeFile('questions_n3_syntax_1.js');
    await upgradeFile('questions_n3_syntax_2.js');
    console.log('🎉 Done!');
}

main();
