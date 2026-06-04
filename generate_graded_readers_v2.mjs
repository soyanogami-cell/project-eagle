import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';
import dotenv from 'dotenv';
import { GRADED_READERS_METADATA } from './frontend/src/data/graded_readers_metadata.js';

// Load environmental variables
dotenv.config({ path: './.env' });
dotenv.config({ path: './frontend/.env' });

const API_KEY = process.env.REACT_APP_GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
if (!API_KEY) {
    console.error("No Gemini API key found in .env files");
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.3,
    }
});

const delay = ms => new Promise(res => setTimeout(res, ms));

const CACHE_FILE = './graded_readers_generated_cache.json';
let cache = { n5: {}, n4: {}, n3: {}, n2: {}, n1: {} };

if (fs.existsSync(CACHE_FILE)) {
    try {
        cache = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8'));
        console.log("Loaded existing generation cache from", CACHE_FILE);
    } catch (e) {
        console.error("Failed to parse cache file. Starting fresh.");
    }
}

const saveCache = () => {
    fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2), 'utf8');
};

// Dynamically construct MASTERPIECES Stories 6 to 50 from metadata
const MASTERPIECES = { n5: [], n4: [], n3: [], n2: [], n1: [] };
for (const level of ['n5', 'n4', 'n3', 'n2', 'n1']) {
    for (let i = 6; i <= 50; i++) {
        const item = GRADED_READERS_METADATA[level][i];
        if (item) {
            MASTERPIECES[level].push({
                index: i,
                title: `${item.ja} (${item.en})`,
                name: item.en
            });
        } else {
            console.warn(`⚠️ Warning: Story index ${i} not defined in metadata for level ${level}`);
        }
    }
}

async function generateStory(level, storyInfo) {
    console.log(`\nGenerating Level ${level.toUpperCase()} Story ${storyInfo.index}: ${storyInfo.title}...`);
    
    const prompt = `
Generate EXACTLY 5 sequential chapters for the Japanese graded reader story "${storyInfo.title}" adapted for JLPT ${level.toUpperCase()} learners.
Each chapter will represent a reading passage followed by a comprehension question.

Level Requirements:
- N5: Extremely simple sentences, using basic N5 grammar (e.g. 〜ています, 〜てください, 〜から, 〜ました), basic N5 vocabulary, hiragana and simple kanji with furigana.
- N4: Simple sentences, using N4 grammar (e.g. 〜たことがあります, 〜たほうがいいです, 〜てしまいます, passive/causative, 〜ば), intermediate N4 vocabulary.
- N3: Medium complexity, using N3 grammar (e.g. 〜わけがない, 〜対して, 〜かける, 〜うちに), literary or daily N3 level expressions.
- N2: Sophisticated modern Japanese, using N2 grammar and vocabulary (e.g. 〜ざるを得ない, 〜つつある, 〜のみならず), closer to natural literary style.
- N1: Advanced, deep literary Japanese, using N1 grammar and vocabulary (e.g. 〜ずにはすまない, 〜極まりない, 〜にかかわる), authentic classical modern literature adapted for N1.

Every chapter object in the array must match this schema:
{
  "passage": "Japanese text. You MUST use parenthesized furigana syntax for EVERY kanji word like this: 漢字(かんじ). No naked kanji should be left without furigana. Spaces are NOT required between words. Ensure furigana is 100% correct.",
  "pronunciation": "Phonetic hiragana reading of the entire passage, with spaces separating major phrases for readability.",
  "question": "A multiple-choice comprehension question in Japanese.",
  "answers": ["The correct answer option string"],
  "wrong_answers": ["Incorrect option 1", "Incorrect option 2", "Incorrect option 3"],
  "english": "English translation of the passage.",
  "japanese": "A brief summary sentence of the chapter in Japanese.",
  "explanation": {
    "en": "Detailed explanation in English explaining why the correct answer is right based on the passage.",
    "ja": "Detailed explanation in Japanese."
  }
}

Return an array containing EXACTLY 5 chapter objects.
`;

    try {
        const result = await model.generateContent(prompt);
        const text = result.response.text();
        const chapters = JSON.parse(text);
        
        if (!Array.isArray(chapters) || chapters.length !== 5) {
            throw new Error("Invalid output format. Expected an array of 5 chapters.");
        }
        
        // Post-processing to add IDs and categories
        const processed = chapters.map((ch, idx) => {
            const startNum = (storyInfo.index - 1) * 5 + 1;
            const paddedId = String(startNum + idx).padStart(2, '0');
            return {
                id: `gr_${level}_${paddedId}`,
                type: "reading",
                category: "graded_reader",
                passage: ch.passage,
                pronunciation: ch.pronunciation,
                question: ch.question,
                answers: ch.answers,
                wrong_answers: ch.wrong_answers,
                english: ch.english,
                japanese: ch.japanese,
                explanation: ch.explanation
            };
        });
        
        return processed;
    } catch (e) {
        console.error(`❌ Failed to generate ${storyInfo.title}:`, e.message);
        if (e.message.includes('429') || e.message.toLowerCase().includes('quota') || e.message.toLowerCase().includes('limit')) {
            return { quotaExceeded: true };
        }
        return null;
    }
}

async function run() {
    console.log("🚀 Starting Graded Reader Catalog Expansion Generation...");
    
    for (const level of ['n5', 'n4', 'n3', 'n2', 'n1']) {
        const stories = MASTERPIECES[level];
        for (const story of stories) {
            const indexStr = String(story.index);
            if (cache[level][indexStr]) {
                console.log(`✅ Level ${level.toUpperCase()} Story ${story.index} already in cache. Skipping.`);
                continue;
            }
            
            let attempts = 0;
            let success = false;
            while (attempts < 5 && !success) {
                attempts++;
                const result = await generateStory(level, story);
                if (result && !result.quotaExceeded) {
                    cache[level][indexStr] = result;
                    saveCache();
                    console.log(`✅ Level ${level.toUpperCase()} Story ${story.index} generated successfully.`);
                    success = true;
                } else if (result && result.quotaExceeded) {
                    console.log("⏳ Quota limit hit. Waiting 65 seconds to reset free-tier requests quota...");
                    await delay(65000);
                    attempts--; // Don't consume a regular attempt for quota resets!
                } else {
                    console.warn(`⚠️ Retrying story generation (Attempt ${attempts}/5) after delay...`);
                    await delay(10000);
                }
            }
            
            if (!success) {
                console.error(`❌ Permanent failure for ${story.title}. Exiting script.`);
                process.exit(1);
            }
            
            // 6 seconds delay to respect rate limits
            await delay(6000);
        }
    }
    
    console.log("\n🎉 Generation completed successfully! Compiling master data pool...");
    
    // Load current original data file
    const originalPath = './frontend/src/data/questions_graded_readers.js';
    const originalContent = fs.readFileSync(originalPath, 'utf8');
    
    // Parse the existing objects from the file
    // We can evaluate it by replacing export const with global.
    const scriptToEval = originalContent.replace(/export const /g, 'global.');
    eval(scriptToEval);
    
    // Append the newly generated cache items to the global variables
    const appendNewStories = (level) => {
        const originalArray = global[`${level}_graded_reader`] || [];
        console.log(`Level ${level.toUpperCase()} original size: ${originalArray.length}`);
        
        // Filter out any existing items that might be duplicates or old entries above gr_level_25
        const baseArray = originalArray.filter(item => {
            const num = parseInt(item.id.substring(6));
            return num <= 25; // keep original stories 1-5 (first 25 chapters)
        });
        
        // Append new stories from cache (indexes 6 to 50)
        let merged = [...baseArray];
        for (let i = 6; i <= 50; i++) {
            const list = cache[level][String(i)];
            if (list) {
                merged = merged.concat(list);
            }
        }
        
        console.log(`Level ${level.toUpperCase()} merged size: ${merged.length}`);
        return merged;
    };
    
    const finalN5 = appendNewStories('n5');
    const finalN4 = appendNewStories('n4');
    const finalN3 = appendNewStories('n3');
    const finalN2 = appendNewStories('n2');
    const finalN1 = appendNewStories('n1');
    
    const outputContent = `// Level-Specific Japanese Graded Readers (多読・名作読書) Data Pool
// Tailored for JLPT N5 to N1 courses.
// Each story contains exactly 5 chapters, utilizing bracketed furigana syntax "漢字(かんじ)".
// Total 250 stories (1250 chapters/questions) - 50 distinct stories per JLPT level.

export const n5_graded_reader = ${JSON.stringify(finalN5, null, 2)};

export const n4_graded_reader = ${JSON.stringify(finalN4, null, 2)};

export const n3_graded_reader = ${JSON.stringify(finalN3, null, 2)};

export const n2_graded_reader = ${JSON.stringify(finalN2, null, 2)};

export const n1_graded_reader = ${JSON.stringify(finalN1, null, 2)};
`;
    
    fs.writeFileSync(originalPath, outputContent, 'utf8');
    console.log(`\n🎉 Success! Overwrote master data pool at: ${originalPath}`);
}

run();
