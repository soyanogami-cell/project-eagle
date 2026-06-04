import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config();

const API_KEYS = [
    process.env.REACT_APP_GEMINI_API_KEY,
    process.env.GEMINI_TTS_API_KEY_NEW,
    process.env.GEMINI_TTS_API_KEY,
    process.env.GOOGLE_API_KEY
].filter(Boolean);

if (API_KEYS.length === 0) {
    console.error("❌ No API keys found in .env");
    process.exit(1);
}

let activeKeyIndex = 0;
let activeModel = "gemini-2.5-flash";
let genAI = new GoogleGenerativeAI(API_KEYS[activeKeyIndex]);
let model = genAI.getGenerativeModel({
    model: activeModel,
    generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.1,
    }
});

function rotateApiKey() {
    activeKeyIndex++;
    if (activeKeyIndex >= API_KEYS.length) {
        throw new Error("All API keys exhausted or rate-limited.");
    }
    console.warn(`\n🔄 Switching to API Key #${activeKeyIndex + 1}...`);
    genAI = new GoogleGenerativeAI(API_KEYS[activeKeyIndex]);
    model = genAI.getGenerativeModel({
        model: activeModel,
        generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.1,
        }
    });
}

const delay = ms => new Promise(res => setTimeout(res, ms));

const filePath = './frontend/src/data/courses/eiken_4/vocab_units.js';
console.log(`Reading Eiken 4 vocabulary from: ${filePath}`);
const content = fs.readFileSync(filePath, 'utf8');
const limitIdx = content.indexOf('export const eiken4_all_vocab_questions');
const jsonStr = content.substring(content.indexOf('['), content.lastIndexOf(']', limitIdx) + 1);
const units = JSON.parse(jsonStr);

// Collect all fallback words
const retryWords = [];
for (let uIdx = 0; uIdx < units.length; uIdx++) {
    const unit = units[uIdx];
    for (let wIdx = 0; wIdx < unit.words.length; wIdx++) {
        const w = unit.words[wIdx];
        
        // Calculate what the fallback synonyms would have been
        const meaning = w.meaning;
        const fallbackParts = meaning.split(/[、・,，or/／]/).map(p => p.replace(/\([^)]+\)/g, '').replace(/（[^）]+）/g, '').replace(/^～/, '').trim()).filter(Boolean);
        const expectedFallback = [...new Set([meaning, ...fallbackParts])];
        
        // Check if current synonyms are exactly equal to the fallback synonyms
        const isFallback = w.synonyms && 
                           w.synonyms.length === expectedFallback.length && 
                           w.synonyms.every((val, index) => val === expectedFallback[index]);
        
        if (isFallback || !w.synonyms || w.synonyms.length === 0) {
            retryWords.push({
                unitIndex: uIdx,
                wordIndex: wIdx,
                word: w.word,
                meaning: w.meaning,
                partOfSpeech: w.partOfSpeech,
                exampleJa: w.exampleJa
            });
        }
    }
}

console.log(`Identified ${retryWords.length} fallback vocabulary words that need AI enrichment.`);

if (retryWords.length === 0) {
    console.log("🎉 All words are already enriched! No retry needed.");
    process.exit(0);
}

async function generateBatch(chunk) {
    const prompt = `You are a professional Japanese-English teacher and bilingual expert specializing in Eiken Grade 4 (Junior High School 2nd Year level).
For each word in the provided JSON array, generate a robust list of correct synonyms/alternative answers that a Japanese junior high student might type in a free-input quiz.
You must think carefully about both EN_TO_JP (English prompt -> Japanese typed answer) and JP_TO_EN (Japanese prompt -> English typed answer) directions.

Guidelines for synonyms:
1. For Japanese synonyms (user types Japanese in response to English prompt):
   - Include Hiragana/Katakana readings for all Kanji meanings (e.g., "到着する" -> "とうちゃくする", "家族" -> "かぞく").
   - Include alternative phrasing/polite/informal forms (e.g., "普通は" -> "ふつうは", "たいてい", "大抵").
   - Split compound/multiple meanings (e.g., "～を捕まえる、～に間に合う" -> "捕まえる", "間に合う", "つかまえる", "まにあう").
   - Strip parentheses or prefix waves and add clean variants (e.g., "～を借りる" -> "借りる", "かりる", "借ります").
   - CRITICAL: Ensure there are absolutely NO typos or syallabic duplicates. DO NOT generate incorrect words like "たいいてい" (which has double "い"). All synonyms must be grammatically and orthographically 100% correct.
2. For English synonyms (user types English in response to Japanese prompt):
   - Include common spelling variations or extremely simple synonyms (e.g., "start" -> "begin", "start").
   - Do NOT include advanced college/high school synonyms. Only Eiken Grade 4 level English.

Output EXACTLY a JSON object mapping the exact "word" to its array of string synonyms, in this schema:
{
  "arrive": ["到着する", "とうちゃくする", "着く", "つく", "到着", "とうちゃく"],
  "usually": ["たいてい", "普通は", "ふつうは", "大抵"]
}

Input words to process:
${JSON.stringify(chunk, null, 2)}`;

    for (let attempt = 1; attempt <= 5; attempt++) {
        try {
            const result = await model.generateContent(prompt);
            const text = result.response.text();
            const synonymsMap = JSON.parse(text);
            return synonymsMap;
        } catch (e) {
            console.warn(`   [Attempt ${attempt}/5] Failed:`, e.message);
            if (e.message.includes('429') || e.message.includes('ResourceExhausted') || e.message.includes('quota') || e.message.includes('limit')) {
                try {
                    rotateApiKey();
                    await delay(2000);
                } catch (rotateError) {
                    console.error("   ❌ Key rotation failed:", rotateError.message);
                    throw e; 
                }
            } else {
                await delay(Math.pow(2, attempt) * 1000);
            }
        }
    }
    throw new Error("Max retries reached for batch call.");
}

async function run() {
    const chunkSize = 30; // Safer chunk size
    let successCount = 0;

    for (let i = 0; i < retryWords.length; i += chunkSize) {
        const chunk = retryWords.slice(i, i + chunkSize);
        console.log(`Processing retry batch ${Math.floor(i / chunkSize) + 1}/${Math.ceil(retryWords.length / chunkSize)} (${chunk.length} words)...`);
        
        try {
            const synonymsMap = await generateBatch(chunk.map(w => ({
                word: w.word,
                meaning: w.meaning,
                partOfSpeech: w.partOfSpeech,
                exampleJa: w.exampleJa
            })));

            for (const item of chunk) {
                const generated = synonymsMap[item.word] || synonymsMap[item.word.toLowerCase()];
                if (generated && Array.isArray(generated)) {
                    const cleanSyns = [...new Set(generated.map(s => s.trim()))].filter(Boolean);
                    units[item.unitIndex].words[item.wordIndex].synonyms = cleanSyns;
                    successCount++;
                }
            }
        } catch (e) {
            console.error(`❌ Batch failed completely:`, e.message);
        }
        await delay(4000); // 4 sec delay to be super safe from 429
    }

    console.log(`\n🎉 Synonym retry complete! Successfully enriched an additional ${successCount}/${retryWords.length} words.`);
    
    // Write back to vocab_units.js
    const outputContent = `// Auto-generated Eiken 4 Vocabulary (Gemini 3.1 Pro Preview)

export const eiken4_vocab_units = ${JSON.stringify(units, null, 4)};

// Dynamically generate multiple-choice quiz questions from the units
export const eiken4_all_vocab_questions = eiken4_vocab_units.flatMap((unit) => 
    unit.words.map((w, wIdx) => {
        // Collect all possible meanings to use as distractors, ensuring uniqueness
        const allMeanings = [...new Set(eiken4_vocab_units.flatMap(u => u.words.map(xw => xw.meaning.trim())))];
        const dummies = allMeanings.filter(m => m !== w.meaning.trim()).sort(() => 0.5 - Math.random()).slice(0, 3);
        const options = [w.meaning.trim(), ...dummies].sort(() => 0.5 - Math.random());
        
        return {
            id: \`eiken4_unit\${unit.unit}_\${wIdx}\`,
            type: 'word',
            mode: 'EN_TO_JP',
            examSection: 'VOCAB',
            taskLabel: \`Unit \${unit.unit}: \${unit.theme.split(' (')[0]}\`, 
            question: w.word,
            options: options,
            correct: w.meaning,
            synonyms: w.synonyms || [],
            explanation: \`【品詞】\${w.partOfSpeech}\\n【例文】\${w.exampleEn}\\n【訳】\${w.exampleJa}\`
        };
    })
);
`;

    fs.writeFileSync(filePath, outputContent, 'utf8');
    console.log(`✅ Successfully updated ${filePath}`);
}

run();
