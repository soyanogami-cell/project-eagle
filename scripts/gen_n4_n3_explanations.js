/**
 * N4 + N3 全問題に解説を追加
 * N4: 508問 (particles/listeningは既にあり)
 * N3: 320問 (listeningは既にあり)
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
    const patterns = [`id: '${id}'`, `id: "${id}"`];
    let idx = -1;
    for (const p of patterns) { idx = content.indexOf(p); if (idx !== -1) break; }
    if (idx === -1) continue;
    const lineEnd = content.indexOf('\n', idx);
    const line = content.substring(idx, lineEnd);
    if (line.includes('explanation')) continue;
    const closeBrace = content.lastIndexOf('}', lineEnd);
    if (closeBrace <= idx) continue;
    const enE = en.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, ' ');
    const jaE = ja.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, ' ');
    content = content.substring(0, closeBrace) + `, explanation: { en: '${enE}', ja: '${jaE}' }` + content.substring(closeBrace);
    n++;
  }
  fs.writeFileSync(filePath, content, 'utf8');
  return n;
}

function injectJSON(filePath, explanations) {
  let content = fs.readFileSync(filePath, 'utf8');
  let n = 0;
  for (const {id, en, ja} of explanations) {
    const patterns = [`"id": "${id}"`, `"id":"${id}"`];
    let idx = -1;
    for (const p of patterns) { idx = content.indexOf(p); if (idx !== -1) break; }
    if (idx === -1) continue;
    // Find closing } (go past nested {})
    let depth = 0;
    let entryStart = content.lastIndexOf('{', idx);
    let entryEnd = -1;
    for (let i = entryStart; i < content.length; i++) {
      if (content[i] === '{') depth++;
      if (content[i] === '}') { depth--; if (depth === 0) { entryEnd = i; break; } }
    }
    if (entryEnd === -1) continue;
    const region = content.substring(idx, entryEnd);
    if (region.includes('explanation')) continue;
    const enE = en.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, ' ');
    const jaE = ja.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, ' ');
    content = content.substring(0, entryEnd) + `,\n    "explanation": {\n      "en": "${enE}",\n      "ja": "${jaE}"\n    }` + content.substring(entryEnd);
    n++;
  }
  fs.writeFileSync(filePath, content, 'utf8');
  return n;
}

function makePrompt(questions, level) {
  const items = questions.map(q => {
    const display = q.display || (q.kanji ? q.kanji[0] : '') || (q.passage ? q.passage.substring(0,80) : '') || (q.japanese || '');
    const reading = q.hiragana ? (Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana) : '';
    const eng = q.english ? (Array.isArray(q.english) ? q.english.join(', ') : q.english) : '';
    const choices = q.choices ? ` | Choices: ${JSON.stringify(q.choices)}` : '';
    const answers = q.answers ? ` | Answer: ${JSON.stringify(q.answers)}` : '';
    return `- ID: ${q.id} | Type: ${q.type} | "${display}" ${reading ? '('+reading+')' : ''} = "${eng}"${choices}${answers}`;
  }).join('\n');

  const hasChoices = questions.some(q => q.choices && q.choices.length > 0);
  const wordCount = hasChoices ? '60-100' : '30-60';
  const jaCount = hasChoices ? '40-80' : '20-40';

  return `You are a JLPT ${level} tutor. Generate bilingual explanations.
${hasChoices ? 'For choice-based questions: explain why the answer is correct and why each wrong choice is wrong.' : 'For vocabulary: explain meaning, usage context, and give a simple example.'}
Questions:
${items}
Return JSON: [{"id":"...","en":"${wordCount} words","ja":"${jaCount}字"}]. No single quotes. ONLY JSON.`;
}

async function processFile(filePath, exportName, label, level, isJSON) {
  const mod = require(filePath);
  const data = mod[exportName];
  if (!data || !Array.isArray(data)) { console.log(`⚠️ ${exportName} not found`); return 0; }
  const need = data.filter(q => !q.explanation);
  if (need.length === 0) { console.log(`✅ ${label}: already done`); return 0; }
  console.log(`\n📘 ${label}: ${need.length} questions`);

  const BATCH = 20;
  const allResults = [];
  for (let i = 0; i < need.length; i += BATCH) {
    const batch = need.slice(i, i + BATCH);
    try {
      const results = await gen(makePrompt(batch, level));
      allResults.push(...results);
      console.log(`   ✅ ${Math.floor(i/BATCH)+1}/${Math.ceil(need.length/BATCH)}: ${results.length}`);
    } catch(e) {
      console.error(`   ❌ ${e.message.substring(0,60)}`);
    }
  }

  const injected = isJSON ? injectJSON(filePath, allResults) : injectJS(filePath, allResults);
  console.log(`   📝 ${injected}/${allResults.length} injected`);
  return injected;
}

async function main() {
  const BASE = path.join(__dirname, '..', 'frontend', 'src', 'data');
  let total = 0;

  console.log('='.repeat(55));
  console.log('📚 N4 解説追加 (508問)');
  console.log('='.repeat(55));

  const n4Files = [
    ['n4_nouns', 'questions_n4_nouns.js', 'N4 Nouns', false],
    ['n4_verbs', 'questions_n4_verbs.js', 'N4 Verbs', false],
    ['n4_adjectives_others', 'questions_n4_adjectives_others.js', 'N4 Adjectives', false],
    ['n4_conjugations', 'questions_n4_conjugations.js', 'N4 Conjugations', false],
    ['n4_greetings', 'questions_n4_greetings.js', 'N4 Greetings', false],
    ['n4_kanji', 'questions_n4_kanji.js', 'N4 Kanji', false],
    ['n4_syntax', 'questions_n4_syntax.js', 'N4 Syntax', false],
    ['n4_reading', 'questions_n4_reading.js', 'N4 Reading', false],
    ['n4_master_final', 'questions_n4_master_final.js', 'N4 Master Final', false],
  ];

  for (const [name, file, label, isJSON] of n4Files) {
    total += await processFile(path.join(BASE, file), name, label, 'N4', isJSON);
  }

  console.log('\n' + '='.repeat(55));
  console.log('📚 N3 解説追加 (320問)');
  console.log('='.repeat(55));

  const n3Files = [
    ['n3_adjectives_others', 'questions_n3_adjectives_others.js', 'N3 Adjectives', false],
    ['n3_business_honorifics', 'questions_n3_business_honorifics.js', 'N3 Business', false],
    ['n3_conjugations', 'questions_n3_conjugations.js', 'N3 Conjugations', false],
    ['n3_contextual_nouns', 'questions_n3_contextual_nouns.js', 'N3 Context Nouns', false],
    ['n3_grammar_v1', 'questions_n3_grammar_v1.js', 'N3 Grammar V1', false],
    ['n3_grammar_v2', 'questions_n3_grammar_v2.js', 'N3 Grammar V2', false],
    ['n3_greetings', 'questions_n3_greetings.js', 'N3 Greetings', false],
    ['n3_kanji', 'questions_n3_kanji.js', 'N3 Kanji', false],
  ];

  for (const [name, file, label, isJSON] of n3Files) {
    const filePath = path.join(BASE, file);
    // Detect format: check if file uses "id" or id:
    const content = fs.readFileSync(filePath, 'utf8');
    const useJSON = content.includes('"id":') || content.includes('"id" :');
    total += await processFile(filePath, name, label, 'N3', useJSON);
  }

  console.log('\n' + '='.repeat(55));
  console.log(`✅ N4+N3完了！合計 ${total} 問に解説を追加`);
}
main().catch(console.error);
