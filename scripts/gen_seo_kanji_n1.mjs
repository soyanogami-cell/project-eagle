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
    '憲','廃','僚','塁','踏','償','逮','企','賠','祉','盟','摘','陥','岐','覇',
    '詐','索','犠','邸','拘','懲','賄','糾','罷','璽','脅','逝','奔','妥','窮',
    '頻','譲','縛','偏','誇','誘','歓','催','輝','躍','驚','響','魅','避','挑',
    '臨','奪','崩','撃','渋','浸','伴','滞','阻','拒','排','劣','鈍','鋭','陰',
    '覆','濁','紛','憂','慕','憤','憾','泣','涙','嘆','恐','猛','威'
]; // 73 kanji

const colors = ['#3498db', '#e74c3c', '#2ecc71', '#f1c40f', '#e67e22', '#9b59b6', '#34495e', '#1abc9c', '#d35400', '#27ae60'];

async function processBatch(kanjiBatch) {
    const prompt = `You are an expert Japanese teacher. Generate JSON data for the following JLPT N1 Kanji: ${kanjiBatch.join(', ')}
For each kanji, generate an object with this EXACT structure (output valid JSON ONLY, no markdown formatting, just a JSON object where keys are the romaji slug of the kanji, e.g. "ken" for 憲):

{
  "ken": {
    "kanji": "憲",
    "meaning": "Constitution, Law",
    "onyomi": "ケン (ken)",
    "kunyomi": "なし",
    "vocab": [
      { "word": "憲法", "reading": "けんぽう", "meaning": "Constitution" },
      { "word": "違憲", "reading": "いけん", "meaning": "Unconstitutional" },
      { "word": "改憲", "reading": "かいけん", "meaning": "Constitutional amendment" }
    ],
    "demoQuestions": [
      { "question": "日本の ＿＿＿＿＿を 改正する 議論がある。", "choices": ["けんぽう", "げんぼう", "かんぽう", "かんぼう"], "answers": ["けんぽう"], "explanation": { "ja": "憲法は「けんぽう」と読みます。", "en": "Constitution is read as 'kenpou'." } },
      { "question": "その 法律は ＿＿＿＿＿だと 判断された。", "choices": ["いけん", "いげん", "ちけん", "ちげん"], "answers": ["いけん"], "explanation": { "ja": "違憲（憲法違反）は「いけん」と読みます。", "en": "Unconstitutional is read as 'iken'." } },
      { "question": "＿＿＿＿＿の 是非を 問う 選挙。", "choices": ["かいけん", "かいげん", "がいけん", "がいげん"], "answers": ["かいけん"], "explanation": { "ja": "改憲は「かいけん」と読みます。", "en": "Constitutional amendment is read as 'kaiken'." } }
    ],
    "color": "#3498db"
  }
}

Rules:
- The top level MUST be a single JSON object containing keys for each kanji in the requested batch.
- Include exactly 3 vocab items and 3 demoQuestions.
- Keep explanations very concise.
- Assign a random hex color from this list to the 'color' property: ${colors.join(', ')}
- Ensure the key (e.g. "ken") is the standard romaji for the most common reading of that kanji. Do not include spaces or special characters in the key.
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
    
    console.log(`Starting generation for ${KANJI_LIST.length} N1 kanji...`);
    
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
    const seoFilePath = path.join(process.cwd(), 'frontend', 'src', 'data', 'seo_kanji_n1.js');
    let newContent = 'export const SEO_KANJI_N1 = {\n';
    
    const keys = Object.keys(allData);
    for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        newContent += `  '${key}': ${JSON.stringify(allData[key], null, 4).replace(/\n/g, '\n  ')}${i < keys.length - 1 ? ',' : ''}\n`;
    }
    newContent += '};\n';
    
    // Write
    fs.writeFileSync(seoFilePath, newContent);
    console.log(`Successfully created seo_kanji_n1.js with ${keys.length} kanji`);
    
    // Update sitemap
    const sitemapPath = path.join(process.cwd(), 'frontend', 'public', 'sitemap.xml');
    let sitemap = fs.readFileSync(sitemapPath, 'utf8');
    
    let sitemapAdditions = '';
    for (const key of keys) {
        sitemapAdditions += `  <url><loc>https://soya-eagle-online.com/guide/kanji/n1/${key}</loc><changefreq>monthly</changefreq><priority>0.9</priority></url>\n`;
        sitemapAdditions += `  <url><loc>https://soya-eagle-online.com/guide/kanji/n1/${key}-en</loc><changefreq>monthly</changefreq><priority>0.9</priority></url>\n`;
    }
    
    sitemap = sitemap.replace('</urlset>', sitemapAdditions + '</urlset>');
    fs.writeFileSync(sitemapPath, sitemap);
    console.log('Successfully updated sitemap.xml');
}

run();
