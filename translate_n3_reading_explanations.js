// translate_n3_reading_explanations.js
// N3 Reading の explanation フィールドを日本語→英語に一括翻訳する。
// Usage: node translate_n3_reading_explanations.js

require('dotenv').config();
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, 'frontend', 'src', 'data');
const FILES = [
  'questions_n3_reading.js',
  'questions_n3_reading_info.js',
  'questions_n3_reading_long.js',
  'questions_n3_reading_mid.js',
  'questions_n3_reading_short.js',
];

const API_KEY = process.env.GEMINI_API_KEY || process.env.REACT_APP_GEMINI_API_KEY;
if (!API_KEY) {
  console.error('❌ Missing GEMINI_API_KEY');
  process.exit(1);
}

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function translateBatch(explanations) {
  const prompt = `You are a professional Japanese-English translator specializing in JLPT reading comprehension.

Translate EACH of the following Japanese explanations into natural, concise English.
These are explanations for N3 reading comprehension questions - they explain WHY a particular answer is correct.

RULES:
1. Keep explanations concise and clear
2. Use present tense
3. Do NOT add any extra commentary
4. Return ONLY a JSON array of strings in the SAME order

Input (${explanations.length} items):
${JSON.stringify(explanations, null, 2)}

Output: Return a JSON array of ${explanations.length} English strings.`;

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.3, responseMimeType: "application/json" }
    })
  });

  if (!response.ok) throw new Error(`API Error: ${response.status}`);
  const data = await response.json();
  const text = data.candidates[0].content.parts[0].text;
  return JSON.parse(text);
}

async function main() {
  for (const filename of FILES) {
    const filePath = path.join(DATA_DIR, filename);
    let content = fs.readFileSync(filePath, 'utf8');

    // Extract all explanation values
    const regex = /explanation:\s*['"](.+?)['"]/g;
    const explanations = [];
    let match;
    while ((match = regex.exec(content)) !== null) {
      explanations.push(match[1]);
    }

    if (explanations.length === 0) {
      console.log(`⏩ ${filename}: No explanations found`);
      continue;
    }

    console.log(`\n📂 ${filename}: ${explanations.length} explanations`);

    // Translate in batches of 20
    const BATCH_SIZE = 20;
    const allTranslations = [];

    for (let i = 0; i < explanations.length; i += BATCH_SIZE) {
      const batch = explanations.slice(i, i + BATCH_SIZE);
      console.log(`  🔄 Translating batch ${Math.floor(i / BATCH_SIZE) + 1}/${Math.ceil(explanations.length / BATCH_SIZE)} (${batch.length} items)...`);
      
      let retries = 0;
      while (retries < 3) {
        try {
          const translations = await translateBatch(batch);
          if (translations.length !== batch.length) {
            throw new Error(`Expected ${batch.length} translations, got ${translations.length}`);
          }
          allTranslations.push(...translations);
          break;
        } catch (e) {
          retries++;
          console.error(`  ❌ Attempt ${retries} failed: ${e.message}`);
          if (retries >= 3) {
            console.error(`  🚨 Skipping batch after 3 failures`);
            allTranslations.push(...batch); // Keep original on failure
          }
          await sleep(5000);
        }
      }
      await sleep(3000); // Rate limit
    }

    // Replace explanations in file content
    let replaceIndex = 0;
    content = content.replace(/explanation:\s*['"](.+?)['"]/g, (fullMatch, jpText) => {
      const enText = allTranslations[replaceIndex] || jpText;
      replaceIndex++;
      // Escape single quotes in translation
      const escaped = enText.replace(/'/g, "\\'");
      return `explanation: '${escaped}'`;
    });

    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`  ✅ ${filename}: ${replaceIndex} explanations translated and saved!`);
  }

  console.log('\n🎉 All N3 Reading explanations translated to English!');
}

main();
