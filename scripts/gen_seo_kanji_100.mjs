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
    '二','三','四','五','六','七','八','九','十','百','千','万','円',
    '金','土','本','休','語','年','午','前','後','時','分','半','毎',
    '何','男','女','子','母','父','友','来','飲','買','書','読','話',
    '聞','立','生','出','入','校','学','高','車','駅','気','白','空',
    '天','電','名','外','国','大','小','新','古','長','多','少','上',
    '下','左','右','中','東','西','南','北','今','先','間','雨','山',
    '川','花','耳','目','手','足','口','道'
]; // 86 kanji

const colors = ['#3498db', '#e74c3c', '#2ecc71', '#f1c40f', '#e67e22', '#9b59b6', '#34495e', '#1abc9c', '#d35400', '#27ae60'];

async function processBatch(kanjiBatch) {
    const prompt = `You are an expert Japanese teacher. Generate JSON data for the following JLPT N5 Kanji: ${kanjiBatch.join(', ')}
For each kanji, generate an object with this EXACT structure (output valid JSON ONLY, no markdown formatting, just a JSON object where keys are the romaji slug of the kanji, e.g. "ni" for 二, "san" for 三):

{
  "ni": {
    "kanji": "二",
    "meaning": "Two",
    "onyomi": "ニ (ni)",
    "kunyomi": "ふた (futa)",
    "vocab": [
      { "word": "二つ", "reading": "ふたつ", "meaning": "Two things" },
      { "word": "二人", "reading": "ふたり", "meaning": "Two people" },
      { "word": "二月", "reading": "にがつ", "meaning": "February" }
    ],
    "demoQuestions": [
      { "question": "りんごを ＿＿＿＿＿ ください。", "choices": ["ふたつ", "につ", "に", "ふた"], "answers": ["ふたつ"], "explanation": { "ja": "物を数えるときの「二つ」は「ふたつ」と読みます。", "en": "When counting objects, two is read as 'futatsu'." } },
      { "question": "＿＿＿＿＿で 映画を 見ました。", "choices": ["ふたり", "ににん", "ふたにん", "にり"], "answers": ["ふたり"], "explanation": { "ja": "2人は「ふたり」と読みます。", "en": "Two people is read as 'futari'." } },
      { "question": "今は ＿＿＿＿＿です。", "choices": ["にがつ", "ふたつき", "にげつ", "ふたつき"], "answers": ["にがつ"], "explanation": { "ja": "2月は「にがつ」と読みます。", "en": "February is read as 'nigatsu'." } }
    ],
    "color": "#3498db"
  }
}

Rules:
- The top level MUST be a single JSON object containing keys for each kanji in the requested batch.
- Include exactly 3 vocab items and 3 demoQuestions.
- Keep explanations very concise.
- Assign a random hex color from this list to the 'color' property: ${colors.join(', ')}
- Ensure the key (e.g. "ni") is the standard romaji for the most common reading of that kanji. Do not include spaces.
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
    
    console.log(`Starting generation for ${KANJI_LIST.length} kanji...`);
    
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
    
    // Read existing file
    const seoFilePath = path.join(process.cwd(), 'frontend', 'src', 'data', 'seo_kanji_n5.js');
    let existingContent = fs.readFileSync(seoFilePath, 'utf8');
    
    // Remove the final "};"
    existingContent = existingContent.replace(/};\s*$/, '');
    
    // Generate new content strings
    let newContent = '';
    const keys = Object.keys(allData);
    for (const key of keys) {
        newContent += `,\n  '${key}': ${JSON.stringify(allData[key], null, 4).replace(/\n/g, '\n  ')}`;
    }
    
    // Write back
    fs.writeFileSync(seoFilePath, existingContent + newContent + '\n};\n');
    console.log(`Successfully added ${keys.length} new kanji to seo_kanji_n5.js`);
    
    // Update sitemap
    const sitemapPath = path.join(process.cwd(), 'frontend', 'public', 'sitemap.xml');
    let sitemap = fs.readFileSync(sitemapPath, 'utf8');
    
    let sitemapAdditions = '';
    for (const key of keys) {
        sitemapAdditions += `  <url><loc>https://soya-eagle-online.com/guide/kanji/n5/${key}</loc><changefreq>monthly</changefreq><priority>0.9</priority></url>\n`;
        sitemapAdditions += `  <url><loc>https://soya-eagle-online.com/guide/kanji/n5/${key}-en</loc><changefreq>monthly</changefreq><priority>0.9</priority></url>\n`;
    }
    
    sitemap = sitemap.replace('</urlset>', sitemapAdditions + '</urlset>');
    fs.writeFileSync(sitemapPath, sitemap);
    console.log('Successfully updated sitemap.xml');
}

run();
