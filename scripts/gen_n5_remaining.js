/**
 * N5残り: Speaking(50) + Counters(808) + Master(90) + Mono(30)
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

function inject(filePath, explanations) {
  let content = fs.readFileSync(filePath, 'utf8');
  let n = 0;
  for (const {id, en, ja} of explanations) {
    const patterns = [`"id": "${id}"`, `"id":"${id}"`];
    let idx = -1;
    for (const p of patterns) { idx = content.indexOf(p); if (idx!==-1) break; }
    if (idx === -1) continue;
    const next = content.indexOf('}', idx);
    if (next === -1) continue;
    const region = content.substring(idx, next);
    if (region.includes('explanation')) continue;
    const enE = en.replace(/\\/g,'\\\\').replace(/"/g,'\\"').replace(/\n/g,' ');
    const jaE = ja.replace(/\\/g,'\\\\').replace(/"/g,'\\"').replace(/\n/g,' ');
    const ins = `,\n    "explanation": {\n      "en": "${enE}",\n      "ja": "${jaE}"\n    }`;
    content = content.substring(0, next) + ins + content.substring(next);
    n++;
  }
  fs.writeFileSync(filePath, content, 'utf8');
  return n;
}

async function processBatch(data, promptFn, label, batchSize) {
  console.log(`\n📘 ${label}: ${data.length} questions`);
  const all = [];
  for (let i = 0; i < data.length; i += batchSize) {
    const batch = data.slice(i, i + batchSize);
    try {
      const r = await gen(promptFn(batch));
      all.push(...r);
      console.log(`   ✅ Batch ${Math.floor(i/batchSize)+1}/${Math.ceil(data.length/batchSize)}: ${r.length}`);
    } catch(e) {
      console.error(`   ❌ ${e.message.substring(0,60)}`);
    }
  }
  return all;
}

async function main() {
  const BASE = path.join(__dirname, '..', 'frontend', 'src', 'data');

  // Speaking
  const spFile = path.join(BASE, 'questions_n5_speaking.js');
  const spData = require(spFile).questionsN5Speaking.filter(q => !q.explanation);
  const spResults = await processBatch(spData, (batch) =>
    `Generate brief bilingual explanations for Japanese phrases (N5 speaking).
${batch.map(q => `- ID: ${q.id} | "${q.japanese}" = "${q.english}"`).join('\n')}
Return JSON: [{"id":"...","en":"30-60 words","ja":"20-40字"}]. No single quotes. ONLY JSON.`, 'N5 Speaking', 20);
  console.log(`   📝 ${inject(spFile, spResults)} injected`);

  // Counters
  const ctFile = path.join(BASE, 'questions_n5_counters.js');
  const ctData = require(ctFile).n5_counters.filter(q => !q.explanation);
  const ctResults = await processBatch(ctData, (batch) =>
    `Generate very brief bilingual explanations for Japanese counters (N5).
${batch.map(q => `- ID: ${q.id} | ${q.kanji[0]} (${q.hiragana[0]}) | ${q.category} | ${q.english}`).join('\n')}
Return JSON: [{"id":"...","en":"15-30 words","ja":"10-25字"}]. No single quotes. ONLY JSON.`, 'N5 Counters', 30);
  console.log(`   📝 ${inject(ctFile, ctResults)} injected`);

  // Master Final
  const mfFile = path.join(BASE, 'questions_n5_master_final.js');
  const mfData = require(mfFile).n5_master_final.filter(q => !q.explanation);
  const mfResults = await processBatch(mfData, (batch) =>
    `Generate concise bilingual explanations for N5 vocabulary.
${batch.map(q => `- ID: ${q.id} | ${q.kanji?q.kanji[0]:''} (${q.hiragana?q.hiragana[0]:''}) = ${q.english?q.english.join(', '):''}`).join('\n')}
Return JSON: [{"id":"...","en":"30-60 words","ja":"20-40字"}]. No single quotes. ONLY JSON.`, 'N5 Master Final', 20);
  console.log(`   📝 ${inject(mfFile, mfResults)} injected`);

  // Mono (JS format, not JSON)
  const moFile = path.join(BASE, 'questions_jlpt_n5.js');
  const moData = require(moFile).questionsJLPT5.filter(q => !q.explanation);
  const moResults = await processBatch(moData, (batch) =>
    `Generate concise bilingual explanations for N5 vocabulary.
${batch.map(q => `- ID: ${q.id} | ${q.kanji?q.kanji[0]:''} (${q.hiragana?q.hiragana[0]:''}) = ${q.english?q.english.join(', '):''}`).join('\n')}
Return JSON: [{"id":"...","en":"30-60 words","ja":"20-40字"}]. No single quotes. ONLY JSON.`, 'N5 Core', 15);
  
  // Inject into JS format
  let moContent = fs.readFileSync(moFile, 'utf8');
  let moInj = 0;
  for (const {id, en, ja} of moResults) {
    const p = `id: '${id}'`;
    const idx = moContent.indexOf(p);
    if (idx === -1) continue;
    const lineEnd = moContent.indexOf('\n', idx);
    const line = moContent.substring(idx, lineEnd);
    if (line.includes('explanation')) continue;
    const closeBrace = moContent.lastIndexOf('}', lineEnd);
    if (closeBrace <= idx) continue;
    const enE = en.replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/\n/g,' ');
    const jaE = ja.replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/\n/g,' ');
    moContent = moContent.substring(0, closeBrace) + `, explanation: { en: '${enE}', ja: '${jaE}' }` + moContent.substring(closeBrace);
    moInj++;
  }
  fs.writeFileSync(moFile, moContent, 'utf8');
  console.log(`   📝 ${moInj} injected`);

  console.log('\n✅ N5残り全完了！');
}
main().catch(console.error);
