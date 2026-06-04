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

const KANJI_LIST = [
    '政','議','民','連','対','部','合','市','内','相','定','回','選','米','実',
    '関','決','全','表','戦','経','最','調','化','当','約','首','法','性','要',
    '制','治','務','成','期','取','都','和','機','平','加','受','続','進','数',
    '記','初','指','権','支','産','点','報','済','活','原','共','得','解','交',
    '資','予','向','際','勝','面','告','反','判','認','参','信','案','情','局',
    '査','挙','件','企','存','保','容','確','勢','減','職','割','額','証','夢',
    '妻','夫','婚','恋','愛','娘','息','結'
]; // 98 kanji

const colors = ['#3498db', '#e74c3c', '#2ecc71', '#f1c40f', '#e67e22', '#9b59b6', '#34495e', '#1abc9c', '#d35400', '#27ae60'];

async function processBatch(kanjiBatch) {
    const prompt = `You are an expert Japanese teacher. Generate JSON data for the following JLPT N3 Kanji: ${kanjiBatch.join(', ')}
For each kanji, generate an object with this EXACT structure (output valid JSON ONLY, no markdown formatting, just a JSON object where keys are the romaji slug of the kanji, e.g. "sei" for 政, "gi" for 議):

{
  "sei": {
    "kanji": "政",
    "meaning": "Politics, Government",
    "onyomi": "セイ (sei), ショウ (shou)",
    "kunyomi": "まつりごと (matsurigoto)",
    "vocab": [
      { "word": "政治", "reading": "せいじ", "meaning": "Politics" },
      { "word": "政府", "reading": "せいふ", "meaning": "Government" },
      { "word": "家政", "reading": "かせい", "meaning": "Household management" }
    ],
    "demoQuestions": [
      { "question": "日本の ＿＿＿＿＿について 勉強します。", "choices": ["せいじ", "せいし", "しょうじ", "せいち"], "answers": ["せいじ"], "explanation": { "ja": "政治は「せいじ」と読みます。", "en": "Politics is read as 'seiji'." } },
      { "question": "新しい ＿＿＿＿＿が できました。", "choices": ["せいふ", "せいぶ", "しょうふ", "せっぷ"], "answers": ["せいふ"], "explanation": { "ja": "政府は「せいふ」と読みます。", "en": "Government is read as 'seifu'." } },
      { "question": "＿＿＿＿＿婦として 働いています。", "choices": ["かせい", "がせい", "かしょう", "けせい"], "answers": ["かせい"], "explanation": { "ja": "家政は「かせい」と読みます。", "en": "Household management is read as 'kasei'." } }
    ],
    "color": "#e74c3c"
  }
}

Rules:
- The top level MUST be a single JSON object containing keys for each kanji in the requested batch.
- Include exactly 3 vocab items and 3 demoQuestions.
- Keep explanations very concise.
- Assign a random hex color from this list to the 'color' property: ${colors.join(', ')}
- Ensure the key (e.g. "sei") is the standard romaji for the most common reading of that kanji. Do not include spaces or special characters in the key.
- OUTPUT PURE JSON. NO BACKTICKS. NO \`\`\`json. JUST THE { ... }
`;

    try {
        const result = await model.generateContent(prompt);
        let text = result.response.text().trim();
        if (text.startsWith('\`\`\`json')) {
            text = text.substring(7);
        }
        if (text.startsWith('\`\`\`')) {
            text = text.substring(3);
        }
        if (text.endsWith('\`\`\`')) {
            text = text.substring(0, text.length - 3);
        }
        return JSON.parse(text);
    } catch (e) {
        console.error("Failed to process batch", kanjiBatch, e);
        return null;
    }
}

async function run() {
    const BATCH_SIZE = 10;
    let allData = {};
    
    console.log(`Starting generation for ${KANJI_LIST.length} N3 kanji...`);
    
    for (let i = 0; i < KANJI_LIST.length; i += BATCH_SIZE) {
        const batch = KANJI_LIST.slice(i, i + BATCH_SIZE);
        console.log(`Processing batch ${Math.floor(i/BATCH_SIZE) + 1}/${Math.ceil(KANJI_LIST.length/BATCH_SIZE)}: ${batch.join(', ')}`);
        
        const data = await processBatch(batch);
        if (data) {
            allData = { ...allData, ...data };
        }
        
        // Wait a bit to avoid rate limits
        await new Promise(r => setTimeout(r, 2000));
    }
    
    // Create new file
    const seoFilePath = path.join(process.cwd(), 'frontend', 'src', 'data', 'seo_kanji_n3.js');
    let newContent = 'export const SEO_KANJI_N3 = {\n';
    
    const keys = Object.keys(allData);
    for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        newContent += `  '${key}': ${JSON.stringify(allData[key], null, 4).replace(/\n/g, '\n  ')}${i < keys.length - 1 ? ',' : ''}\n`;
    }
    newContent += '};\n';
    
    // Write
    fs.writeFileSync(seoFilePath, newContent);
    console.log(`Successfully created seo_kanji_n3.js with ${keys.length} kanji`);
    
    // Update sitemap
    const sitemapPath = path.join(process.cwd(), 'frontend', 'public', 'sitemap.xml');
    let sitemap = fs.readFileSync(sitemapPath, 'utf8');
    
    let sitemapAdditions = '';
    for (const key of keys) {
        sitemapAdditions += `  <url><loc>https://soya-eagle-online.com/guide/kanji/n3/${key}</loc><changefreq>monthly</changefreq><priority>0.9</priority></url>\n`;
        sitemapAdditions += `  <url><loc>https://soya-eagle-online.com/guide/kanji/n3/${key}-en</loc><changefreq>monthly</changefreq><priority>0.9</priority></url>\n`;
    }
    
    sitemap = sitemap.replace('</urlset>', sitemapAdditions + '</urlset>');
    fs.writeFileSync(sitemapPath, sitemap);
    console.log('Successfully updated sitemap.xml');
}

run();
