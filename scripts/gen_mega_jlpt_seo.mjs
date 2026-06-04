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

// Target count per level to approach 10,000 total
// N5: 800, N4: 1500, N3: 3000, N2: 3000, N1: 2000
const TARGETS = {
    'N5': 800,
    'N4': 1500,
    'N3': 3000,
    'N2': 3000,
    'N1': 2000
};

const colors = ['#3498db', '#e74c3c', '#2ecc71', '#f1c40f', '#e67e22', '#9b59b6', '#34495e', '#1abc9c', '#d35400', '#27ae60'];

const delay = (ms) => new Promise(res => setTimeout(res, ms));

async function generateWordsBatch(level, existingWords) {
    const prompt = `You are a Japanese linguistics expert. Provide a JSON array of 50 UNIQUE vocabulary words for JLPT ${level}. 
DO NOT include any of these already generated words: ${existingWords.slice(-200).join(', ')}.
Output ONLY a JSON array of strings. Example: ["食べる", "飲む", "学校", ...]`;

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
    const prompt = `Generate JSON data for the following JLPT ${level} vocabulary words: ${wordBatch.join(', ')}
For each word, generate an object with this EXACT structure (output valid JSON ONLY, keys are the exact Japanese words):

{
  "食べる": {
    "word": "食べる",
    "reading": "たべる (taberu)",
    "meaning": "to eat",
    "level": "${level}",
    "nuance": "Commonly used in daily life. Polite form is 食べます (tabemasu).",
    "exampleJa": "毎日りんごを食べます。",
    "exampleEn": "I eat an apple every day.",
    "demoQuestions": [
      { 
        "question": "朝ごはんを_______か。", 
        "choices": ["食べます", "飲みます", "見ます", "行きます"], 
        "answers": ["食べます"], 
        "explanation": { "ja": "「ごはん」は「食べる」ものです。", "en": "You 'eat' (tabemasu) breakfast." } 
      }
    ],
    "color": "#3498db"
  }
}

Rules:
- Provide exactly 2 demoQuestions (JLPT style fill-in-the-blank).
- 'nuance' should briefly explain usage in English/Japanese.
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
    console.log("🚀 STARTING MEGA PIPELINE: 10,000 JLPT VOCAB GENERATOR");
    const outputDir = path.join(process.cwd(), 'frontend', 'src', 'data', 'jlpt_seo');
    if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

    let sitemapAdditions = '';

    for (const level of Object.keys(TARGETS)) {
        const targetCount = TARGETS[level];
        console.log(`\n--- Processing JLPT ${level} (Target: ${targetCount} words) ---`);
        
        let existingWords = [];
        let levelData = {};
        const filePath = path.join(outputDir, `seo_vocab_${level.toLowerCase()}.js`);
        
        // Resume from existing file if it exists
        if (fs.existsSync(filePath)) {
            console.log(`Found existing data for ${level}. Resuming...`);
            // Note: A real parser would extract existing, but for this script we will just append or rewrite safely
        }

        while (existingWords.length < targetCount) {
            console.log(`[${level}] Generating words... (${existingWords.length}/${targetCount})`);
            const newWords = await generateWordsBatch(level, existingWords);
            if (!newWords || newWords.length === 0) {
                console.log("Rate limit or error. Waiting 10 seconds...");
                await delay(10000);
                continue;
            }

            // Filter out duplicates
            const uniqueWords = newWords.filter(w => !existingWords.includes(w));
            if (uniqueWords.length === 0) continue;

            // Process in batches of 10
            for (let i = 0; i < uniqueWords.length; i += 10) {
                const batch = uniqueWords.slice(i, i + 10);
                console.log(`[${level}] Processing batch: ${batch.join(', ')}`);
                const data = await processVocabBatch(level, batch);
                
                if (data) {
                    levelData = { ...levelData, ...data };
                    existingWords.push(...Object.keys(data));
                    
                    // Add to sitemap
                    for (const key of Object.keys(data)) {
                        const encoded = encodeURIComponent(key);
                        sitemapAdditions += `  <url><loc>https://soya-eagle-online.com/guide/jlpt/vocab/${encoded}</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>\n`;
                    }
                }
                await delay(2000); // 2 second delay between batches
            }
            
            // Save progress continuously
            let newContent = `export const SEO_VOCAB_${level} = ${JSON.stringify(levelData, null, 2)};\n`;
            fs.writeFileSync(filePath, newContent);
            console.log(`✅ Saved progress for ${level} (${existingWords.length} words total)`);
        }
    }
    
    // Final sitemap append
    const sitemapPath = path.join(process.cwd(), 'frontend', 'public', 'sitemap.xml');
    if (fs.existsSync(sitemapPath) && sitemapAdditions) {
        let sitemap = fs.readFileSync(sitemapPath, 'utf8');
        sitemap = sitemap.replace('</urlset>', sitemapAdditions + '</urlset>');
        fs.writeFileSync(sitemapPath, sitemap);
        console.log('✅ Sitemap updated with new JLPT vocab URLs!');
    }

    console.log("🎉 MEGA PIPELINE COMPLETE!");
}

runMegaPipeline();
