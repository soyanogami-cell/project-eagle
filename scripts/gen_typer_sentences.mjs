import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '..', '.env') });
const apiKey = process.env.GOOGLE_API_KEY || process.env.REACT_APP_GEMINI_API_KEY;

if (!apiKey) {
    console.error("Error: GOOGLE_API_KEY not found in .env");
    process.exit(1);
}

const MODEL = "gemini-2.5-flash";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${apiKey}`;

async function callGemini(prompt) {
    const body = {
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
            temperature: 0.2,
            responseMimeType: "application/json"
        }
    };

    const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    });

    if (!res.ok) {
        const errText = await res.text();
        throw new Error(`API Error ${res.status}: ${errText}`);
    }

    const data = await res.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error("Empty response from Gemini");
    return JSON.parse(text);
}

async function processFile(filename) {
    const filepath = path.join(__dirname, '..', 'frontend', 'src', 'data', 'typer', filename);
    console.log(`\n========================================`);
    console.log(`📄 Processing ${filename}...`);
    console.log(`========================================`);
    
    const content = fs.readFileSync(filepath, 'utf-8');
    
    const varNameMatch = content.match(/export const (\w+) =/);
    if (!varNameMatch) { console.log("Could not find export statement."); return; }
    const varName = varNameMatch[1];
    
    const arrayMatch = content.match(/export const \w+ = (\[[\s\S]*\]);/);
    if (!arrayMatch) { console.log("Could not extract array."); return; }
    
    let vocab;
    try {
        vocab = eval(`(${arrayMatch[1]})`);
    } catch (e) {
        console.error("Failed to parse JS array:", e.message);
        return;
    }

    // De-duplicate by id (some files have duplicates)
    const seen = new Set();
    vocab = vocab.filter(w => {
        if (seen.has(w.id)) return false;
        seen.add(w.id);
        return true;
    });

    const batchSize = 30;
    let totalGenerated = 0;

    for (let i = 0; i < vocab.length; i += batchSize) {
        const batch = vocab.slice(i, i + batchSize);
        const needsProcessing = batch.filter(w => !w.example);
        
        if (needsProcessing.length === 0) {
            // console.log(`  Batch ${Math.floor(i/batchSize) + 1}: already has sentences, skipping.`);
            continue;
        }
        
        console.log(`  🔄 Batch ${Math.floor(i/batchSize) + 1}: Generating for ${needsProcessing.length} words (${i+1} to ${Math.min(i+batchSize, vocab.length)})...`);
        
        const inputData = needsProcessing.map(w => ({ id: w.id, japanese: w.japanese, english: w.english }));
        
        const prompt = `You are a Japanese linguistics expert. 
For each vocabulary word provided, generate a short, natural Japanese example sentence.

Input words:
${JSON.stringify(inputData)}

Rules:
1. Sentences must be SHORT: 10-30 romaji keystrokes max.
2. "example" field: the sentence in Japanese with ruby in parentheses after each kanji. e.g., 猫(ねこ)が好(す)きです
3. "example_romaji": exact romaji typing keystrokes for the sentence (no spaces between words, but keep punctuation).
4. "example_english": concise English translation.

Output a JSON array matching the exact input order:
[
  {
    "id": "word_id",
    "example": "猫(ねこ)が好(す)きです",
    "example_romaji": "nekogasukidesu",
    "example_english": "I like cats."
  }
]`;

        try {
            const data = await callGemini(prompt);
            
            const dataMap = {};
            for (const item of data) {
                dataMap[item.id] = item;
            }
            
            let batchCount = 0;
            for (const item of vocab.slice(i, i + batchSize)) {
                if (dataMap[item.id]) {
                    item.example = dataMap[item.id].example;
                    item.example_romaji = dataMap[item.id].example_romaji;
                    item.example_english = dataMap[item.id].example_english;
                    batchCount++;
                }
            }
            totalGenerated += batchCount;
            
            console.log(`  ✅ Batch complete: ${batchCount} sentences generated.`);
            
            // Save progress after every batch
            const jsContent = `export const ${varName} = ${JSON.stringify(vocab, null, 2)};\n`;
            fs.writeFileSync(filepath, jsContent, 'utf-8');
            
            // Rate limit: 2s between batches
            await new Promise(resolve => setTimeout(resolve, 2000));
            
        } catch (e) {
            console.error(`  ❌ Error on batch ${Math.floor(i/batchSize) + 1}:`, e.message);
            // On rate limit, wait longer and retry
            if (e.message.includes('429') || e.message.includes('RESOURCE_EXHAUSTED')) {
                console.log("  ⏳ Rate limited. Waiting 30s before retry...");
                await new Promise(resolve => setTimeout(resolve, 30000));
                i -= batchSize; // Retry this batch
            } else {
                // Save what we have and move on
                const jsContent = `export const ${varName} = ${JSON.stringify(vocab, null, 2)};\n`;
                fs.writeFileSync(filepath, jsContent, 'utf-8');
                break;
            }
        }
    }

    // Final save
    const jsContent = `export const ${varName} = ${JSON.stringify(vocab, null, 2)};\n`;
    fs.writeFileSync(filepath, jsContent, 'utf-8');
    console.log(`\n✅ ${filename} complete: ${totalGenerated} new sentences generated. Total words: ${vocab.length}`);
}

// Process ALL vocab files
const FILES = [
    'a1_vocab.js',
    'a2_vocab.js',
    'b1_vocab.js',
    'b2_vocab.js',
    'c1_vocab.js',
    'c2_vocab.js',
];

async function main() {
    console.log(`🦅 Eagle Typer Sentence Generator`);
    console.log(`Using model: ${MODEL}`);
    console.log(`Processing ${FILES.length} vocab files...\n`);

    for (const file of FILES) {
        const filepath = path.join(__dirname, '..', 'frontend', 'src', 'data', 'typer', file);
        if (!fs.existsSync(filepath)) {
            console.log(`⚠️  ${file} not found, skipping.`);
            continue;
        }
        await processFile(file);
    }

    console.log(`\n🎉 All files processed!`);
}

main().catch(e => console.error("Fatal error:", e));
