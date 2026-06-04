/**
 * N5 Speaking/Counters/Master: JS形式で解説を注入
 * 生成済みデータを使って再注入
 */
const fs = require('fs');
const path = require('path');
require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');
const apiKey = process.env.GEMINI_RUBY_API_KEY || process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

async function gen(prompt) {
  const r = await model.generateContent(prompt);
  let t = r.response.text();
  if (t.includes('```json')) t = t.split('```json')[1].split('```')[0].trim();
  else if (t.includes('```')) t = t.split('```')[1].split('```')[0].trim();
  return JSON.parse(t);
}

function injectJS(filePath, explanations) {
  let content = fs.readFileSync(filePath, 'utf8');
  let n = 0;
  for (const {id, en, ja} of explanations) {
    // Try both quote styles
    const patterns = [`id: '${id}'`, `id: "${id}"`];
    let idx = -1;
    for (const p of patterns) { idx = content.indexOf(p); if (idx !== -1) break; }
    if (idx === -1) continue;

    // Find the closing } of this entry (same line for inline format)
    const lineEnd = content.indexOf('\n', idx);
    const line = content.substring(idx, lineEnd);
    if (line.includes('explanation')) continue;

    // Find the last } before lineEnd
    const closeBrace = content.lastIndexOf('}', lineEnd);
    if (closeBrace <= idx) continue;

    const enE = en.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, ' ');
    const jaE = ja.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, ' ');
    const insert = `, explanation: { en: '${enE}', ja: '${jaE}' }`;

    content = content.substring(0, closeBrace) + insert + content.substring(closeBrace);
    n++;
  }
  fs.writeFileSync(filePath, content, 'utf8');
  return n;
}

async function processBatch(data, promptFn, batchSize) {
  const all = [];
  for (let i = 0; i < data.length; i += batchSize) {
    const batch = data.slice(i, i + batchSize);
    try {
      const r = await gen(promptFn(batch));
      all.push(...r);
      console.log(`   ✅ ${Math.floor(i/batchSize)+1}/${Math.ceil(data.length/batchSize)}: ${r.length}`);
    } catch(e) { console.error(`   ❌ ${e.message.substring(0,60)}`); }
  }
  return all;
}

async function main() {
  const BASE = path.join(__dirname, '..', 'frontend', 'src', 'data');

  // Speaking (50)
  const spFile = path.join(BASE, 'questions_n5_speaking.js');
  const spData = require(spFile).questionsN5Speaking.filter(q => !q.explanation);
  console.log(`\n📘 Speaking: ${spData.length}`);
  if (spData.length > 0) {
    const results = await processBatch(spData, (batch) =>
      `Generate brief bilingual explanations for Japanese N5 speaking phrases.\n` +
      batch.map(q => `- ID: ${q.id} | "${q.japanese}" = "${q.english}"`).join('\n') +
      `\nReturn JSON: [{"id":"...","en":"30-60 words","ja":"20-40字"}]. No single quotes. ONLY JSON.`, 20);
    console.log(`   📝 ${injectJS(spFile, results)} injected`);
  }

  // Counters (808)
  const ctFile = path.join(BASE, 'questions_n5_counters.js');
  const ctData = require(ctFile).n5_counters.filter(q => !q.explanation);
  console.log(`\n📘 Counters: ${ctData.length}`);
  if (ctData.length > 0) {
    const results = await processBatch(ctData, (batch) =>
      `Generate very brief bilingual explanations for Japanese counters (N5).\n` +
      batch.map(q => `- ID: ${q.id} | ${q.kanji[0]} (${q.hiragana[0]}) | ${q.category} | ${q.english}`).join('\n') +
      `\nReturn JSON: [{"id":"...","en":"15-30 words","ja":"10-25字"}]. No single quotes. ONLY JSON.`, 30);
    console.log(`   📝 ${injectJS(ctFile, results)} injected`);
  }

  // Master Final (90)
  const mfFile = path.join(BASE, 'questions_n5_master_final.js');
  const mfData = require(mfFile).n5_master_final.filter(q => !q.explanation);
  console.log(`\n📘 Master: ${mfData.length}`);
  if (mfData.length > 0) {
    const results = await processBatch(mfData, (batch) =>
      `Generate concise bilingual explanations for N5 vocabulary.\n` +
      batch.map(q => `- ID: ${q.id} | ${q.kanji?q.kanji[0]:''} (${q.hiragana?q.hiragana[0]:''}) = ${q.english?q.english.join(', '):''}`).join('\n') +
      `\nReturn JSON: [{"id":"...","en":"30-60 words","ja":"20-40字"}]. No single quotes. ONLY JSON.`, 20);
    console.log(`   📝 ${injectJS(mfFile, results)} injected`);
  }

  console.log('\n✅ 完了！');
}
main().catch(console.error);
