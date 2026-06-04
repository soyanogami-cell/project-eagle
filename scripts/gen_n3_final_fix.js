/**
 * N3残り + N4残り 修正版
 * N5 Countersは動的生成のため除外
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
  for (const { id, en, ja } of explanations) {
    if (!en || !ja) continue; // skip undefined
    const patterns = [`id: '${id}'`, `id: "${id}"`, `"id": "${id}"`, `"id":"${id}"`];
    let idx = -1, usedP = '';
    for (const p of patterns) { idx = content.indexOf(p); if (idx !== -1) { usedP = p; break; } }
    if (idx === -1) continue;

    // Check existing explanation
    const nextId = content.indexOf(usedP.substring(0, 3), idx + 10);
    const searchEnd = nextId !== -1 ? nextId : Math.min(idx + 5000, content.length);
    if (content.substring(idx, searchEnd).includes('explanation')) continue;

    // Find the closing } via depth
    let entryStart = content.lastIndexOf('{', idx);
    let depth = 0, entryEnd = -1;
    for (let i = entryStart; i < content.length; i++) {
      if (content[i] === '{') depth++;
      if (content[i] === '}') { depth--; if (depth === 0) { entryEnd = i; break; } }
    }
    if (entryEnd === -1) continue;

    const enE = en.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '\\"').replace(/\n/g, ' ');
    const jaE = ja.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '\\"').replace(/\n/g, ' ');
    const useDouble = usedP.includes('"');
    const insert = useDouble
      ? `,\n        "explanation": { "en": "${enE}", "ja": "${jaE}" }`
      : `,\n        explanation: { en: '${enE}', ja: '${jaE}' }`;
    content = content.substring(0, entryEnd) + insert + content.substring(entryEnd);
    n++;
  }
  fs.writeFileSync(filePath, content, 'utf8');
  return n;
}

function makePrompt(questions, level) {
  const items = questions.map(q => {
    const display = q.display || (q.kanji ? (Array.isArray(q.kanji) ? q.kanji[0] : q.kanji) : '') || q.japanese || '';
    const reading = q.hiragana ? (Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana) : '';
    const eng = q.english ? (Array.isArray(q.english) ? q.english.join(', ') : q.english) : '';
    const choices = q.choices ? ` | Choices: ${JSON.stringify(q.choices)}` : '';
    const answers = q.answers ? ` | Answer: ${JSON.stringify(q.answers)}` : '';
    return `- ID: ${q.id} | "${display}" ${reading ? '(' + reading + ')' : ''} = "${eng}"${choices}${answers}`;
  }).join('\n');
  const hasChoices = questions.some(q => q.choices && q.choices.length > 0);
  return `You are a JLPT ${level} tutor. Generate bilingual explanations.
${hasChoices ? 'Explain why the answer is correct and each wrong choice is wrong.' : 'Explain meaning, usage, and give an example.'}
${items}
Return JSON: [{"id":"...","en":"40-80 words","ja":"30-60字"}]. No single quotes. ONLY JSON.`;
}

async function processPool(filePath, exportName, label, level) {
  const mod = require(filePath);
  const data = mod[exportName];
  if (!data || !Array.isArray(data)) return 0;
  const need = data.filter(q => !q.explanation);
  if (need.length === 0) { console.log(`✅ ${label}: done`); return 0; }
  console.log(`\n📘 ${label}: ${need.length}/${data.length}`);

  const all = [];
  for (let i = 0; i < need.length; i += 15) {
    const batch = need.slice(i, i + 15);
    try {
      const r = await gen(makePrompt(batch, level));
      all.push(...r);
      console.log(`   ✅ ${Math.floor(i/15)+1}/${Math.ceil(need.length/15)}: ${r.length}`);
    } catch(e) { console.error(`   ❌ ${e.message.substring(0,60)}`); }
  }
  const injected = inject(filePath, all);
  console.log(`   📝 ${injected}/${all.length} injected`);
  return injected;
}

async function main() {
  const BASE = path.join(__dirname, '..', 'frontend', 'src', 'data');
  let total = 0;

  const pools = [
    ['n3_business_honorifics', 'questions_n3_business_honorifics.js', 'N3 Business', 'N3'],
    ['n3_conjugations', 'questions_n3_conjugations.js', 'N3 Conj', 'N3'],
    ['n3_contextual_nouns', 'questions_n3_contextual_nouns.js', 'N3 CtxNouns', 'N3'],
    ['n3_grammar_v1', 'questions_n3_grammar_v1.js', 'N3 GramV1', 'N3'],
    ['n3_grammar_v2', 'questions_n3_grammar_v2.js', 'N3 GramV2', 'N3'],
  ];

  for (const [name, file, label, level] of pools) {
    total += await processPool(path.join(BASE, file), name, label, level);
  }
  console.log(`\n✅ 完了: ${total} 問注入`);
}
main().catch(console.error);
