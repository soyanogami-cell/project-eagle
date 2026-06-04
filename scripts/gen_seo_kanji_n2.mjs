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
    '党','協','総','区','領','県','設','改','府','査','委','軍','団','各','島',
    '革','村','勢','減','状','態','営','武','象','域','略','益','派','述','史',
    '再','処','属','復','効','価','呼','規','術','防','賛','供','判','展','貿',
    '絶','授','観','訴','移','働','限','追','評','富','退','責','税','探','逃',
    '就','善','超','迎','抜','逆','快','吸','香','抱','燃','祈','震','捕','触',
    '恐','荒','残','破','遅'
]; // 80 kanji

const colors = ['#3498db', '#e74c3c', '#2ecc71', '#f1c40f', '#e67e22', '#9b59b6', '#34495e', '#1abc9c', '#d35400', '#27ae60'];

async function processBatch(kanjiBatch) {
    const prompt = `You are an expert Japanese teacher. Generate JSON data for the following JLPT N2 Kanji: ${kanjiBatch.join(', ')}
For each kanji, generate an object with this EXACT structure (output valid JSON ONLY, no markdown formatting, just a JSON object where keys are the romaji slug of the kanji, e.g. "tou" for 党, "kyou" for 協):

{
  "tou": {
    "kanji": "党",
    "meaning": "Party, Faction",
    "onyomi": "トウ (tou)",
    "kunyomi": "なかま (nakama)",
    "vocab": [
      { "word": "政党", "reading": "せいとう", "meaning": "Political party" },
      { "word": "野党", "reading": "やとう", "meaning": "Opposition party" },
      { "word": "悪党", "reading": "あくとう", "meaning": "Scoundrel / Villain" }
    ],
    "demoQuestions": [
      { "question": "新しい ＿＿＿＿＿が 結成されました。", "choices": ["せいとう", "せいどう", "しょうとう", "せどう"], "answers": ["せいとう"], "explanation": { "ja": "政党は「せいとう」と読みます。", "en": "Political party is read as 'seitou'." } },
      { "question": "＿＿＿＿＿の 意見を 聞く。", "choices": ["やとう", "のとう", "やどう", "のどう"], "answers": ["やとう"], "explanation": { "ja": "野党は「やとう」と読みます。", "en": "Opposition party is read as 'yatou'." } },
      { "question": "彼は まるで ＿＿＿＿＿の ようだ。", "choices": ["あくとう", "あくどう", "わるとう", "わるどう"], "answers": ["あくとう"], "explanation": { "ja": "悪党は「あくとう」と読みます。", "en": "Villain is read as 'akutou'." } }
    ],
    "color": "#3498db"
  }
}

Rules:
- The top level MUST be a single JSON object containing keys for each kanji in the requested batch.
- Include exactly 3 vocab items and 3 demoQuestions.
- Keep explanations very concise.
- Assign a random hex color from this list to the 'color' property: ${colors.join(', ')}
- Ensure the key (e.g. "tou") is the standard romaji for the most common reading of that kanji. Do not include spaces or special characters in the key.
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
    
    console.log(`Starting generation for ${KANJI_LIST.length} N2 kanji...`);
    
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
    const seoFilePath = path.join(process.cwd(), 'frontend', 'src', 'data', 'seo_kanji_n2.js');
    let newContent = 'export const SEO_KANJI_N2 = {\n';
    
    const keys = Object.keys(allData);
    for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        newContent += `  '${key}': ${JSON.stringify(allData[key], null, 4).replace(/\n/g, '\n  ')}${i < keys.length - 1 ? ',' : ''}\n`;
    }
    newContent += '};\n';
    
    // Write
    fs.writeFileSync(seoFilePath, newContent);
    console.log(`Successfully created seo_kanji_n2.js with ${keys.length} kanji`);
    
    // Update sitemap
    const sitemapPath = path.join(process.cwd(), 'frontend', 'public', 'sitemap.xml');
    let sitemap = fs.readFileSync(sitemapPath, 'utf8');
    
    let sitemapAdditions = '';
    for (const key of keys) {
        sitemapAdditions += `  <url><loc>https://soya-eagle-online.com/guide/kanji/n2/${key}</loc><changefreq>monthly</changefreq><priority>0.9</priority></url>\n`;
        sitemapAdditions += `  <url><loc>https://soya-eagle-online.com/guide/kanji/n2/${key}-en</loc><changefreq>monthly</changefreq><priority>0.9</priority></url>\n`;
    }
    
    sitemap = sitemap.replace('</urlset>', sitemapAdditions + '</urlset>');
    fs.writeFileSync(sitemapPath, sitemap);
    console.log('Successfully updated sitemap.xml');
}

run();
