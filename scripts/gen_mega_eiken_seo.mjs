import fs from 'fs';
import path from 'path';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Load .env
const envPath = path.join(process.cwd(), '.env');
const envStr = fs.readFileSync(envPath, 'utf8');
const lines = envStr.split('\n');
let apiKey = '';
for (const line of lines) {
    if (line.startsWith('GOOGLE_API_KEY=')) {
        apiKey = line.split('=')[1].trim();
    }
}

const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

// Target count per level to approach 10,000+ total
// 5級: 600, 4級: 1000, 3級: 1500, 準2級: 2000, 2級: 2500, 準1級: 3000
const TARGETS = {
    'Grade5': 600,
    'Grade4': 1000,
    'Grade3': 1500,
    'Pre2': 2000,
    'Grade2': 2500,
    'Pre1': 3000
};

const delay = (ms) => new Promise(res => setTimeout(res, ms));

async function generateWordsBatch(level, existingWords) {
    const prompt = `You are an expert English teacher for Japanese students preparing for the Eiken (英検) exam. 
Provide a JSON array of 50 UNIQUE vocabulary words for Eiken ${level}. 
DO NOT include any of these already generated words: ${existingWords.slice(-200).join(', ')}.
Output ONLY a JSON array of strings (English words). Example: ["apple", "dog", "run", ...]`;

    try {
        const result = await model.generateContent(prompt);
        let text = result.response.text().trim();
        if (text.startsWith('\`\`\`json')) text = text.substring(7);
        if (text.startsWith('\`\`\`')) text = text.substring(3);
        if (text.endsWith('\`\`\`')) text = text.substring(0, text.length - 3);
        
        return JSON.parse(text);
    } catch (e) {
        console.error(`Failed to generate word list for ${level}`, e);
        return [];
    }
}

async function processVocabBatch(level, wordBatch) {
    const prompt = `Generate JSON data for the following Eiken ${level} vocabulary words: ${wordBatch.join(', ')}
For each word, generate an object with this EXACT structure (output valid JSON ONLY, keys are the exact English words):

{
  "apple": {
    "word": "apple",
    "partOfSpeech": "noun (名詞)",
    "meaning": "りんご",
    "level": "${level}",
    "nuance": "日常会話でも試験でも超頻出の基本単語です。",
    "exampleEn": "I eat an apple every day.",
    "exampleJa": "私は毎日りんごを食べます。",
    "demoQuestions": [
      { 
        "question": "I bought a red _______ at the supermarket.", 
        "choices": ["apple", "water", "car", "book"], 
        "answers": ["apple"], 
        "explanation": { "ja": "red（赤い）ものでスーパーで買うものなので、appleが正解です。", "en": "Apples are red and sold at supermarkets." } 
      }
    ],
    "color": "#e74c3c"
  }
}

Rules:
- Provide exactly 2 demoQuestions (Eiken style fill-in-the-blank).
- 'nuance' should be in Japanese, briefly explaining usage for Eiken.
- Output ONLY JSON.
`;

    try {
        const result = await model.generateContent(prompt);
        let text = result.response.text().trim();
        if (text.startsWith('\`\`\`json')) text = text.substring(7);
        if (text.startsWith('\`\`\`')) text = text.substring(3);
        if (text.endsWith('\`\`\`')) text = text.substring(0, text.length - 3);
        
        return JSON.parse(text);
    } catch (e) {
        console.error("Failed to process vocab batch", e);
        return null;
    }
}

async function runMegaPipeline() {
    console.log("🚀 STARTING MEGA PIPELINE: 10,000 EIKEN VOCAB GENERATOR");
    const outputDir = path.join(process.cwd(), 'frontend', 'src', 'data', 'eiken_seo');
    if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

    let sitemapAdditions = '';

    for (const level of Object.keys(TARGETS)) {
        const targetCount = TARGETS[level];
        console.log(`\n--- Processing Eiken ${level} (Target: ${targetCount} words) ---`);
        
        let existingWords = [];
        let levelData = {};
        const filePath = path.join(outputDir, `seo_vocab_eiken_${level.toLowerCase()}.js`);

        while (existingWords.length < targetCount) {
            console.log(`[${level}] Generating words... (${existingWords.length}/${targetCount})`);
            const newWords = await generateWordsBatch(level, existingWords);
            if (!newWords || newWords.length === 0) {
                console.log("Rate limit or error. Waiting 10 seconds...");
                await delay(10000);
                continue;
            }

            const uniqueWords = newWords.filter(w => !existingWords.includes(w));
            if (uniqueWords.length === 0) continue;

            for (let i = 0; i < uniqueWords.length; i += 10) {
                const batch = uniqueWords.slice(i, i + 10);
                console.log(`[${level}] Processing batch: ${batch.join(', ')}`);
                const data = await processVocabBatch(level, batch);
                
                if (data) {
                    levelData = { ...levelData, ...data };
                    existingWords.push(...Object.keys(data));
                    
                    for (const key of Object.keys(data)) {
                        const encoded = encodeURIComponent(key);
                        sitemapAdditions += `  <url><loc>https://soya-eagle-online.com/guide/eiken/vocab/${encoded}</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>\n`;
                    }
                }
                await delay(2000); 
            }
            
            let newContent = `export const SEO_VOCAB_EIKEN_${level.toUpperCase()} = ${JSON.stringify(levelData, null, 2)};\n`;
            fs.writeFileSync(filePath, newContent);
            console.log(`✅ Saved progress for ${level} (${existingWords.length} words total)`);
        }
    }
    
    const sitemapPath = path.join(process.cwd(), 'frontend', 'public', 'sitemap.xml');
    if (fs.existsSync(sitemapPath) && sitemapAdditions) {
        let sitemap = fs.readFileSync(sitemapPath, 'utf8');
        sitemap = sitemap.replace('</urlset>', sitemapAdditions + '</urlset>');
        fs.writeFileSync(sitemapPath, sitemap);
        console.log('✅ Sitemap updated with new Eiken vocab URLs!');
    }

    console.log("🎉 MEGA PIPELINE COMPLETE!");
}

runMegaPipeline();
