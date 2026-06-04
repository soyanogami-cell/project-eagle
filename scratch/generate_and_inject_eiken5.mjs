import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const vocabUnitsPath = path.join(__dirname, '../frontend/src/data/courses/eiken_5/vocab_units.js');

// Initialize Gemini API
const apiKey = process.env.REACT_APP_GEMINI_API_KEY || process.env.GEMINI_RUBY_API_KEY || process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
if (!apiKey) {
    console.error("❌ GEMINI_API_KEY (or GOOGLE_API_KEY / REACT_APP_GEMINI_API_KEY) is not defined in environment variables! Please set it.");
    process.exit(1);
}
const ai = new GoogleGenerativeAI(apiKey);

async function generateUnit(unitNum, theme, existingWords, count) {
    const prompt = `You are a curriculum designer for Eiken Grade 5. We need to generate ${count} unique English vocabulary words for Eiken Grade 5.
Theme: "${theme}"
Unit number: ${unitNum}

We MUST NOT generate any words that are already in the existing word list.
Here is the list of existing words (Case-insensitive):
${Array.from(existingWords).join(', ')}

Please output exactly ${count} words in JSON array format. Each word object MUST have the following structure:
{
    "word": "English word (completely lowercase, e.g., 'cup')",
    "meaning": "Japanese meaning (clear, child-friendly, e.g., 'カップ、コップ')",
    "partOfSpeech": "noun / verb / adjective / adverb / pronoun / preposition / conjunction",
    "exampleEn": "A very simple English sentence appropriate for Eiken 5 (e.g., 'Put the cup on the table.')",
    "exampleJa": "A simple Japanese translation of the example (e.g., 'テーブルの上にカップを置いて。')"
}

Rules:
1. Every word must be extremely common and suitable for kids learning Eiken 5 (elementary school to junior high school year 1).
2. The example sentences must be very simple, using basic grammar.
3. ABSOLUTELY NO DUPLICATES with the existing word list.
4. Output raw JSON ONLY. No markdown wrappers like \`\`\`json.`;

    console.log(`🤖 Requesting Gemini to generate ${count} words for Unit ${unitNum} (${theme})...`);
    
    // Use gemini-2.5-flash for super fast generation
    const model = ai.getGenerativeModel({ model: 'gemini-2.5-flash' });
    const result = await model.generateContent(prompt);
 
    let rawText = result.response.text().trim();
    // Strip markdown code block markers if present
    if (rawText.startsWith("```")) {
        rawText = rawText.replace(/^```json\n/, '').replace(/^```\n/, '').replace(/\n```$/, '');
    }

    try {
        const parsed = JSON.parse(rawText);
        if (!Array.isArray(parsed)) {
            throw new Error("Gemini response is not a JSON array");
        }
        return parsed;
    } catch (e) {
        console.error(`💥 Failed to parse Gemini response for Unit ${unitNum}. Raw text was:`, rawText);
        throw e;
    }
}

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function main() {
    // 1. Read existing database and extract existing words
    const m = await import('file://' + vocabUnitsPath);
    const existingWords = new Set(m.eiken5_vocab_units.flatMap(u => u.words.map(w => w.word.toLowerCase().trim())));
    console.log(`📚 Existing Eiken 5 database has ${existingWords.size} unique words.`);

    // 2. Define new units to generate
    const unitsToGenerate = [
        { num: 14, theme: "Basic Verbs 3 (日常動作・対人動詞)", count: 55 },
        { num: 15, theme: "Classroom & House Objects (身の回りのモノ・文房具)", count: 55 },
        { num: 16, theme: "Days, Months & Seasons Advanced (曜日・月・季節の実践マスター)", count: 55 },
        { num: 17, theme: "Vehicles & Public Places (乗り物と街の建物)", count: 55 },
        { num: 18, theme: "Greetings & Small Talk (あいさつと日常対話表現)", count: 55 },
        { num: 19, theme: "Grammar Helpers (代名詞・所有格・目的格の応用)", count: 56 },
        { num: 20, theme: "Common Adjectives 2 (感情と状態を表す形容詞)", count: 56 }
    ];

    const generatedUnits = [];
    const allGeneratedWords = new Set();

    // 3. Generate each unit one by one using a self-healing incremental compensation loop
    for (const u of unitsToGenerate) {
        console.log(`\n🚀 Starting generation for Unit ${u.num} (${u.theme})...`);
        const words = [];
        const currentGeneratedKeys = new Set();
        let attempts = 0;

        while (words.length < u.count && attempts < 15) {
            attempts++;
            const needed = u.count - words.length;
            const combinedExisting = new Set([...existingWords, ...allGeneratedWords, ...currentGeneratedKeys]);
            
            // 🛑 RATE LIMIT THROTTLE: Sleep for 12 seconds to respect the 5 RPM rate limit of the free tier
            console.log(`⏳ Throttling: Sleeping 12s before next Gemini request (Attempt ${attempts})...`);
            await sleep(12000);
            
            try {
                // Generate only the missing count
                const batch = await generateUnit(u.num, u.theme, combinedExisting, needed);
                
                for (const w of batch) {
                    // Safety check on object structure
                    if (!w.word || !w.meaning || !w.partOfSpeech || !w.exampleEn || !w.exampleJa) {
                        console.warn("⚠️ Warning: Received incomplete word object from AI. Skipping.");
                        continue;
                    }

                    const normalized = w.word.toLowerCase().trim();
                    if (!combinedExisting.has(normalized)) {
                        words.push(w);
                        currentGeneratedKeys.add(normalized);
                        allGeneratedWords.add(normalized);
                    } else {
                        console.log(`⚠️ Blocked duplicate word from AI: "${w.word}"`);
                    }
                }
            } catch (err) {
                console.error(`⚠️ Attempt ${attempts} failed to fetch batch:`, err.message);
                
                // 🛑 BACKOFF RETRY: If we hit a rate limit (429) or temporary server error (503), sleep longer
                if (err.message.includes('429') || err.message.includes('503') || err.message.includes('quota') || err.message.includes('demand')) {
                    console.log("⏳ Backoff: Quota/Rate limit or high demand hit. Sleeping 25s before retry...");
                    await sleep(25000);
                }
            }
            
            console.log(`📈 Unit ${u.num} Progress: ${words.length}/${u.count} words collected.`);
        }

        if (words.length < u.count) {
            console.error(`💥 Failed to collect enough words for Unit ${u.num} after 15 loops. Aborting.`);
            process.exit(1);
        }

        generatedUnits.push({
            unit: u.num,
            theme: u.theme,
            words: words
        });
        console.log(`✅ Successfully completed Unit ${u.num}!`);
    }

    // 4. Double check all duplication across session and database
    console.log("🚀 Running final global duplication check...");
    const globalExisting = new Set(m.eiken5_vocab_units.flatMap(u => u.words.map(w => w.word.toLowerCase().trim())));
    let globalDuplicates = 0;
    
    for (const u of generatedUnits) {
        for (const w of u.words) {
            const norm = w.word.toLowerCase().trim();
            if (globalExisting.has(norm)) {
                console.error(`❌ Duplication detected! Word "${w.word}" in new Unit ${u.unit} already exists in database.`);
                globalDuplicates++;
            }
        }
    }

    if (globalDuplicates > 0) {
        console.error(`💥 Global duplication check failed with ${globalDuplicates} errors. Injection aborted.`);
        process.exit(1);
    }
    console.log("✅ Final duplication check passed! 0 duplicates across all 387 generated words.");

    // 5. Inject into vocab_units.js
    console.log("📝 Writing new units into vocab_units.js...");
    let content = fs.readFileSync(vocabUnitsPath, 'utf8');
    const targetSequence = "\n];\n\n\n// Dynamically generate";

    if (!content.includes(targetSequence)) {
        console.error("❌ Target sequence for injection not found in vocab_units.js!");
        process.exit(1);
    }

    let serialized = JSON.stringify(generatedUnits, null, 4);
    serialized = serialized.trim();
    if (serialized.startsWith("[") && serialized.endsWith("]")) {
        serialized = serialized.slice(1, -1).trim();
    }

    const replacement = `,\n${serialized}\n];\n\n\n// Dynamically generate`;
    const updatedContent = content.replace(targetSequence, replacement);
    fs.writeFileSync(vocabUnitsPath, updatedContent, 'utf8');
    
    console.log(`🎉 [COMPLETED] Successfully generated and injected Units 14 to 20 (${allGeneratedWords.size} words) into Eiken 5!`);
}

main().catch(err => {
    console.error("💥 Execution error:", err);
    process.exit(1);
});
