import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import 'dotenv/config';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const GEMINI_API_KEY = process.env.GOOGLE_API_KEY;

if (!GEMINI_API_KEY) {
    console.error("❌ GOOGLE_API_KEY is not set.");
    process.exit(1);
}

// Function to call Gemini via fetch
async function callGemini(prompt) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;
    
    // Create the structured payload
    const body = {
        contents: [{
            parts: [{ text: prompt }]
        }],
        generationConfig: {
            temperature: 0.1, // extremely low temperature for pure deterministic translation
            responseMimeType: "application/json"
        }
    };

    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    });

    if (!response.ok) {
        const err = await response.text();
        throw new Error(`API Error: ${response.status} - ${err}`);
    }

    const data = await response.json();
    try {
        const textResp = data.candidates[0].content.parts[0].text;
        return JSON.parse(textResp);
    } catch (e) {
        console.error("Could not parse JSON:", data.candidates[0].content.parts[0].text);
        throw e;
    }
}

async function processFile(filename, variableName) {
    const dataPath = path.join(__dirname, 'frontend', 'src', 'data', filename);
    const fileUrl = `file://${dataPath}`;

    console.log(`📦 Loading ${filename}...`);
    const module = await import(fileUrl);
    const rawQuestions = module[variableName];

    console.log(`🤖 Starting Kanji Upgrade for ${rawQuestions.length} questions in ${filename}...`);

    let updatedQuestions = [];
    
    // We process in small batches of 10 to avoid API timeouts and huge context windows
    const BATCH_SIZE = 10;
    
    for (let i = 0; i < rawQuestions.length; i += BATCH_SIZE) {
        const batch = rawQuestions.slice(i, i + BATCH_SIZE);
        console.log(`   Processing batch ${i+1} to ${i + batch.length}...`);

        const prompt = `You are a Japanese linguistics expert specializing in the JLPT N3 level.
I have a list of Japanese syntax-puzzle questions currently represented largely in 'hiragana'.
Your task: Upgrade the Japanese strings ('display', 'choices', 'answers', and 'explanation') so that any Word/Vocabulary that is normally written using N5, N4, or N3 Kanji is PROPERLY written in standard Kanji. DO NOT use N2 or N1 kanji.
Do NOT modify 'hiragana' field or 'english' field.
CRITICAL: 
1. If you change a word in 'choices', you MUST identically change the exact same word inside 'answers' so the logic matches perfectly.
2. Maintain all exact spacing, prefixes, suffixes, and '★'/'＿＿' markers in the 'display' string.
3. Only output a JSON array of updated object properties.

Input JSON:
${JSON.stringify(batch, null, 2)}

Return a strict JSON array representing the updated objects EXACTLY matching the input array length. Keep all IDs the same.`;

        try {
            const batchResult = await callGemini(prompt);
            
            // Merge the result
            for (let j = 0; j < batch.length; j++) {
                const original = batch[j];
                const updated = batchResult[j];
                
                if (updated && updated.id === original.id) {
                    updatedQuestions.push({
                        ...original,
                        display: updated.display || original.display,
                        choices: updated.choices || original.choices,
                        answers: updated.answers || original.answers,
                        explanation: updated.explanation || original.explanation
                    });
                } else {
                    console.warn(`   ⚠️ ID mismatch or missing item for ${original.id}. Using original.`);
                    updatedQuestions.push(original);
                }
            }
        } catch (error) {
            console.error(`   ❌ Failed batch at index ${i}:`, error.message);
            console.log("   Reverting to original for this batch.");
            updatedQuestions.push(...batch);
        }
        
        // Sleep to avoid rate limits
        await new Promise(res => setTimeout(res, 2000));
    }

    // Write back the JS file
    const newFileContent = `export const ${variableName} = ${JSON.stringify(updatedQuestions, null, 4)};\n`;
    fs.writeFileSync(dataPath, newFileContent, 'utf-8');
    
    console.log(`✅ Completed Kanji Upgrade for ${filename}!`);
}

(async () => {
    try {
        await processFile('questions_n3_syntax_1.js', 'n3_s_1');
        await processFile('questions_n3_syntax_2.js', 'n3_s_2');
        console.log('\n🎉 ALL KANJI UPGRADES FINISHED!');
    } catch (e) {
        console.error('Fatal execution error:', e);
    }
})();
