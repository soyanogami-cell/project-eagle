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
    '会','同','事','自','社','発','者','地','業','方','場','員','開','力','問',
    '代','明','動','京','目','通','言','理','体','田','主','題','意','不','作',
    '用','度','強','公','持','野','以','思','家','世','多','正','安','院','心',
    '界','教','文','元','重','近','考','画','海','売','知','道','集','別','物',
    '使','品','計','死','特','私','始','朝','運','終','台','広','住','無','真',
    '町','急','送','転','研','足','究','楽','起','着','店','病','質','待','試',
    '族','銀','早','映','親','験','英','医','仕','去','味','写','字','答','夜',
    '音','注','帰','古','歌','買','悪','図','週','室','歩','風','紙','黒','赤',
    '色','夏','冬','春','秋','昼','牛','魚','犬','鳥','弟','妹','兄','姉','服',
    '漢','勉','走'
]; // 132 kanji

const colors = ['#3498db', '#e74c3c', '#2ecc71', '#f1c40f', '#e67e22', '#9b59b6', '#34495e', '#1abc9c', '#d35400', '#27ae60'];

async function processBatch(kanjiBatch) {
    const prompt = `You are an expert Japanese teacher. Generate JSON data for the following JLPT N4 Kanji: ${kanjiBatch.join(', ')}
For each kanji, generate an object with this EXACT structure (output valid JSON ONLY, no markdown formatting, just a JSON object where keys are the romaji slug of the kanji, e.g. "kai" for 会, "dou" for 同):

{
  "kai": {
    "kanji": "会",
    "meaning": "Meet, Society",
    "onyomi": "カイ (kai)",
    "kunyomi": "あ・う (a-u)",
    "vocab": [
      { "word": "会社", "reading": "かいしゃ", "meaning": "Company" },
      { "word": "会話", "reading": "かいわ", "meaning": "Conversation" },
      { "word": "会う", "reading": "あう", "meaning": "To meet" }
    ],
    "demoQuestions": [
      { "question": "明日、友達に ＿＿＿＿＿。", "choices": ["あう", "かう", "こういう", "はなす"], "answers": ["あう"], "explanation": { "ja": "「会」の訓読みは「会う（あう）」です。", "en": "The kunyomi for to meet is 'au'." } },
      { "question": "彼は ＿＿＿＿＿の 社長です。", "choices": ["かいしゃ", "がいしゃ", "かいじゃ", "かいしゃく"], "answers": ["かいしゃ"], "explanation": { "ja": "会社は「かいしゃ」と読みます。", "en": "Company is read as 'kaisha'." } },
      { "question": "日本語で ＿＿＿＿＿を します。", "choices": ["かいわ", "あいわ", "かいば", "かいは"], "answers": ["かいわ"], "explanation": { "ja": "会話は「かいわ」と読みます。", "en": "Conversation is read as 'kaiwa'." } }
    ],
    "color": "#3498db"
  }
}

Rules:
- The top level MUST be a single JSON object containing keys for each kanji in the requested batch.
- Include exactly 3 vocab items and 3 demoQuestions.
- Keep explanations very concise.
- Assign a random hex color from this list to the 'color' property: ${colors.join(', ')}
- Ensure the key (e.g. "kai") is the standard romaji for the most common reading of that kanji. Do not include spaces or special characters in the key.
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
    
    console.log(`Starting generation for ${KANJI_LIST.length} N4 kanji...`);
    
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
    const seoFilePath = path.join(process.cwd(), 'frontend', 'src', 'data', 'seo_kanji_n4.js');
    let newContent = 'export const SEO_KANJI_N4 = {\n';
    
    const keys = Object.keys(allData);
    for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        newContent += `  '${key}': ${JSON.stringify(allData[key], null, 4).replace(/\n/g, '\n  ')}${i < keys.length - 1 ? ',' : ''}\n`;
    }
    newContent += '};\n';
    
    // Write
    fs.writeFileSync(seoFilePath, newContent);
    console.log(`Successfully created seo_kanji_n4.js with ${keys.length} kanji`);
    
    // Update sitemap
    const sitemapPath = path.join(process.cwd(), 'frontend', 'public', 'sitemap.xml');
    let sitemap = fs.readFileSync(sitemapPath, 'utf8');
    
    let sitemapAdditions = '';
    for (const key of keys) {
        sitemapAdditions += `  <url><loc>https://soya-eagle-online.com/guide/kanji/n4/${key}</loc><changefreq>monthly</changefreq><priority>0.9</priority></url>\n`;
        sitemapAdditions += `  <url><loc>https://soya-eagle-online.com/guide/kanji/n4/${key}-en</loc><changefreq>monthly</changefreq><priority>0.9</priority></url>\n`;
    }
    
    sitemap = sitemap.replace('</urlset>', sitemapAdditions + '</urlset>');
    fs.writeFileSync(sitemapPath, sitemap);
    console.log('Successfully updated sitemap.xml');
}

run();
