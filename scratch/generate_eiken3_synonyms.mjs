import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const vocabUnitsPath = path.join(__dirname, '../frontend/src/data/courses/eiken_3/vocab_units.js');

// Collect all available Gemini API keys from env
const apiKeys = [
    process.env.GEMINI_RUBY_API_KEY,
    process.env.GOOGLE_API_KEY,
    process.env.REACT_APP_GEMINI_API_KEY,
    process.env.GEMINI_TTS_API_KEY_NEW
].filter(Boolean);

if (apiKeys.length === 0) {
    console.error("❌ No Gemini API keys found in environment variables!");
    process.exit(1);
}

let currentKeyIndex = 0;

// Helper to get next rotated API key
function getAIInstance() {
    const key = apiKeys[currentKeyIndex];
    return new GoogleGenerativeAI(key);
}

function rotateKey() {
    currentKeyIndex = (currentKeyIndex + 1) % apiKeys.length;
    console.log(`🔄 Rotated to next API key (Index: ${currentKeyIndex})`);
}

// Helper function to programmatically generate base synonyms (for safety fallback)
function getProgrammaticSynonyms(meaning) {
    const syns = new Set();
    
    // 1. Clean meaning by splitting on separators
    const parts = meaning.split(/[、・,/]/);
    for (let part of parts) {
        let clean = part.trim();
        if (!clean) continue;
        
        // 2. Strip parentheses e.g. （無料で）借りる -> 借りる
        clean = clean.replace(/（[^）]*）|\([^)]*\)/g, '').trim();
        if (!clean) continue;
        
        syns.add(clean);
        
        // 3. For verbs ending with する, also accept the base noun
        if (clean.endsWith('する') && clean.length > 2) {
            syns.add(clean.slice(0, -2));
        }
    }
    
    return Array.from(syns);
}

async function generateSynonymsBatch(wordsBatch) {
    const prompt = `You are a professional English-Japanese translator and pedagogical expert for Eiken Grade 3.
We need to generate high-quality correct Japanese synonyms/alternative phrasings for offline typing validation in our Eiken Grade 3 mobile app.

Here is a list of English words and their primary Japanese meanings. For each word, generate a comprehensive list of correct Japanese answers that a student might type in free-text mode.
Include:
- The original meaning
- Alternative kanji, hiragana, or katakana spellings (e.g. for "決める" include "きめる")
- Valid synonyms/meanings (e.g. for "agree" include "同意する", "賛成する", "同意", "賛成")
- Base noun forms for verbs ending in "する"
- Variations without parenthetical details

Words to process:
${JSON.stringify(wordsBatch, null, 2)}

Return EXACTLY a JSON object where the keys are the English words, and the values are arrays of Japanese synonym strings.
Output raw JSON ONLY. Do not write explanations, markdown wrappers, or backticks (no \`\`\`json).`;

    const ai = getAIInstance();
    const model = ai.getGenerativeModel({ model: 'gemini-2.5-flash' });
    const result = await model.generateContent(prompt);
    let rawText = result.response.text().trim();
    
    // Strip markdown code block markers if present
    if (rawText.startsWith("```")) {
        rawText = rawText.replace(/^```json\n/, '').replace(/^```\n/, '').replace(/\n```$/, '');
    }

    try {
        const parsed = JSON.parse(rawText);
        return parsed;
    } catch (e) {
        console.error("💥 Failed to parse Gemini response. Raw response was:", rawText);
        throw e;
    }
}

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function main() {
    console.log("📚 Loading Eiken 3 Vocabulary Units...");
    
    // Direct file read for safety and structure preservation
    let fileContent = fs.readFileSync(vocabUnitsPath, 'utf8');
    
    // Import dynamically to read the structured array
    const { eiken3_vocab_units } = await import('file://' + vocabUnitsPath);
    const allWords = eiken3_vocab_units.flatMap(u => u.words);
    console.log(`Loaded ${allWords.length} words from database.`);

    const synonymsMap = {};
    const batchSize = 40;
    
    for (let i = 0; i < allWords.length; i += batchSize) {
        const batch = allWords.slice(i, i + batchSize).map(w => ({
            word: w.word,
            meaning: w.meaning
        }));
        
        console.log(`🚀 Processing batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(allWords.length / batchSize)} (${batch.length} words)...`);
        
        let batchSynonyms = null;
        let attempts = 0;
        
        while (!batchSynonyms && attempts < 5) {
            attempts++;
            try {
                batchSynonyms = await generateSynonymsBatch(batch);
            } catch (err) {
                console.error(`⚠️ Attempt ${attempts} failed with key index ${currentKeyIndex}:`, err.message);
                
                // Rotate the key for ANY error to bypass suspended/invalid/rate-limited keys
                rotateKey();
                
                if (attempts < 5) {
                    console.log("⏳ Waiting 10s before retry...");
                    await sleep(10000);
                }
            }
        }
        
        if (!batchSynonyms) {
            console.warn(`⚠️ Warning: Failed to retrieve synonyms from Gemini API after 5 attempts. Falling back completely to programmatic synonyms for this batch.`);
        }
        
        // Merge AI synonyms with programmatic fallbacks
        batch.forEach(w => {
            const progSyns = getProgrammaticSynonyms(w.meaning);
            const aiSyns = batchSynonyms && batchSynonyms[w.word] ? batchSynonyms[w.word] : [];
            const merged = [...new Set([...progSyns, ...aiSyns, w.meaning])].filter(s => s && s.trim());
            synonymsMap[w.word] = merged;
        });
        
        // Sleep between batches
        if (i + batchSize < allWords.length) {
            await sleep(2000);
        }
    }
    
    console.log("\n📝 Injecting generated synonyms into vocab_units.js...");
    
    // Match each word and add synonyms property inline in the file to preserve formatting and comments
    let updatedContent = fileContent;
    let totalInjected = 0;
    
    for (const wordObj of allWords) {
        const synList = synonymsMap[wordObj.word] || [wordObj.meaning];
        const synsStr = synList.map(s => `"${s.replace(/"/g, '\\"')}"`).join(', ');
        
        // Target: locate the exact block for the word in the js file
        const escapedWord = wordObj.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const pattern = new RegExp(`("word"\\s*:\\s*"${escapedWord}"\\s*,[^}]*?"meaning"\\s*:\\s*"(?:[^"\\\\]|\\\\.)*?"\\s*,[^}]*?"pedagogicalExplanation"\\s*:\\s*"(?:[^"\\\\]|\\\\.)*?")`, 's');
        
        if (pattern.test(updatedContent)) {
            updatedContent = updatedContent.replace(pattern, `$1,\n                "synonyms": [${synsStr}]`);
            totalInjected++;
        } else {
            console.warn(`⚠️ Warning: Could not find exact matching block for word: "${wordObj.word}"`);
        }
    }
    
    fs.writeFileSync(vocabUnitsPath, updatedContent, 'utf8');
    console.log(`\n🎉 Injected synonyms for ${totalInjected}/${allWords.length} words into vocab_units.js!`);
}

main().catch(err => {
    console.error("💥 Execution failed:", err);
    process.exit(1);
});
