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

// Target count per TOEIC score level to reach 10,000 total
const TARGETS = {
    'Level500': 2000,
    'Level600': 2000,
    'Level700': 2000,
    'Level800': 2000,
    'Level900': 2000
};

const delay = (ms) => new Promise(res => setTimeout(res, ms));

async function generateWordsBatch(level, existingWords) {
    const prompt = `You are an expert TOEIC English teacher. 
Provide a JSON array of 50 UNIQUE English vocabulary words (nouns, verbs, adjectives, adverbs) essential for achieving a TOEIC score of ${level.replace('Level', '')}.
DO NOT include any of these already generated words: ${existingWords.slice(-200).join(', ')}.
Output ONLY a JSON array of strings (English words). Example: ["accommodate", "revenue", "implement", ...]`;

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
    const prompt = `Generate JSON data for the following TOEIC vocabulary words: ${wordBatch.join(', ')}
For each word, generate an object with this EXACT structure (output valid JSON ONLY, keys are the exact English words):

{
  "revenue": {
    "word": "revenue",
    "partOfSpeech": "noun (名詞)",
    "meaning": "収入、収益",
    "level": "${level}",
    "nuance": "TOEICでは企業の売上や利益の話（Part 7の社内報など）で超頻出です。",
    "synonyms": ["income", "earnings", "profit"],
    "exampleEn": "The company's annual revenue increased by 15%.",
    "exampleJa": "その会社の年間収益は15％増加した。",
    "demoQuestions": [
      { 
        "question": "The new marketing strategy helped increase the company's total _______.", 
        "choices": ["revenue", "expense", "debt", "tax"], 
        "answers": ["revenue"], 
        "explanation": { "ja": "文脈的に「総収益を増やす」が自然です。", "en": "Context requires a positive financial metric." } 
      }
    ],
    "color": "#3498db"
  }
}

Rules:
- Provide EXACTLY 2 demoQuestions (TOEIC Part 5 style fill-in-the-blank).
- 'nuance' should be in Japanese, briefly explaining how it appears in TOEIC.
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
    console.log("🚀 STARTING MEGA PIPELINE: 10,000 TOEIC VOCAB GENERATOR");
    const outputDir = path.join(process.cwd(), 'frontend', 'src', 'data', 'toeic_seo');
    if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

    let sitemapAdditions = '';

    for (const level of Object.keys(TARGETS)) {
        const targetCount = TARGETS[level];
        console.log(`\n--- Processing TOEIC ${level} (Target: ${targetCount} words) ---`);
        
        let existingWords = [];
        let levelData = {};
        const filePath = path.join(outputDir, `seo_vocab_toeic_${level.toLowerCase()}.js`);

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
                        sitemapAdditions += `  <url><loc>https://soya-eagle-online.com/guide/toeic/vocab/${encoded}</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>\n`;
                    }
                }
                await delay(2000); 
            }
            
            let newContent = `export const SEO_VOCAB_TOEIC_${level.toUpperCase()} = ${JSON.stringify(levelData, null, 2)};\n`;
            fs.writeFileSync(filePath, newContent);
            console.log(`✅ Saved progress for ${level} (${existingWords.length} words total)`);
        }
    }
    
    const sitemapPath = path.join(process.cwd(), 'frontend', 'public', 'sitemap.xml');
    if (fs.existsSync(sitemapPath) && sitemapAdditions) {
        let sitemap = fs.readFileSync(sitemapPath, 'utf8');
        sitemap = sitemap.replace('</urlset>', sitemapAdditions + '</urlset>');
        fs.writeFileSync(sitemapPath, sitemap);
        console.log('✅ Sitemap updated with new TOEIC vocab URLs!');
    }

    console.log("🎉 MEGA PIPELINE COMPLETE!");
}

runMegaPipeline();
