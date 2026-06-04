/**
 * 全レベル残課題一括修正: 1621問の解説追加
 * 統一注入ロジック: ファイルフォーマットを自動検出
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

/**
 * Universal injection: auto-detects file format
 */
function inject(filePath, explanations) {
  let content = fs.readFileSync(filePath, 'utf8');
  let n = 0;

  for (const { id, en, ja } of explanations) {
    // Try all possible ID patterns
    const patterns = [
      `id: '${id}'`, `id: "${id}"`,
      `"id": "${id}"`, `"id":"${id}"`,
    ];

    let idx = -1;
    let usedPattern = '';
    for (const p of patterns) {
      idx = content.indexOf(p);
      if (idx !== -1) { usedPattern = p; break; }
    }
    if (idx === -1) continue;

    // Check if already has explanation
    const lineEnd = content.indexOf('\n', idx);
    const nextEntry = content.indexOf(usedPattern.startsWith('"') ? '"id"' : 'id:', idx + 10);
    const searchEnd = nextEntry !== -1 ? nextEntry : Math.min(idx + 3000, content.length);
    if (content.substring(idx, searchEnd).includes('explanation')) continue;

    // Find the closing } of this entry
    // For inline entries (single line), use lastIndexOf before lineEnd
    const line = content.substring(idx, lineEnd);
    const isInline = line.includes('}');

    if (isInline) {
      // Single-line entry: find last } before line end
      const closeBrace = content.lastIndexOf('}', lineEnd);
      if (closeBrace <= idx) continue;

      const enE = en.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '\\"').replace(/\n/g, ' ');
      const jaE = ja.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '\\"').replace(/\n/g, ' ');

      // Detect quote style from surrounding code
      const useDouble = usedPattern.includes('"');
      let insert;
      if (useDouble) {
        insert = `, "explanation": { "en": "${enE}", "ja": "${jaE}" }`;
      } else {
        insert = `, explanation: { en: '${enE}', ja: '${jaE}' }`;
      }
      content = content.substring(0, closeBrace) + insert + content.substring(closeBrace);
      n++;
    } else {
      // Multi-line entry: find closing } via depth tracking
      let depth = 0;
      let entryStart = content.lastIndexOf('{', idx);
      let entryEnd = -1;
      for (let i = entryStart; i < content.length; i++) {
        if (content[i] === '{') depth++;
        if (content[i] === '}') { depth--; if (depth === 0) { entryEnd = i; break; } }
      }
      if (entryEnd === -1) continue;

      const enE = en.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '\\"').replace(/\n/g, ' ');
      const jaE = ja.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '\\"').replace(/\n/g, ' ');

      const useDouble = usedPattern.includes('"');
      let insert;
      if (useDouble) {
        insert = `,\n    "explanation": {\n      "en": "${enE}",\n      "ja": "${jaE}"\n    }`;
      } else {
        insert = `,\n      explanation: { en: '${enE}', ja: '${jaE}' }`;
      }
      content = content.substring(0, entryEnd) + insert + content.substring(entryEnd);
      n++;
    }
  }

  fs.writeFileSync(filePath, content, 'utf8');
  return n;
}

function makePrompt(questions, level) {
  const items = questions.map(q => {
    const display = q.display || (q.kanji ? q.kanji[0] : '') || (q.passage ? q.passage.substring(0, 80) : '') || (q.japanese || '');
    const reading = q.hiragana ? (Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana) : (q.romaji || '');
    const eng = q.english ? (Array.isArray(q.english) ? q.english.join(', ') : q.english) : '';
    const choices = q.choices ? ` | Choices: ${JSON.stringify(q.choices)}` : '';
    const answers = q.answers ? ` | Answer: ${JSON.stringify(q.answers)}` : '';
    return `- ID: ${q.id} | "${display}" ${reading ? '(' + reading + ')' : ''} = "${eng}"${choices}${answers}`;
  }).join('\n');

  const hasChoices = questions.some(q => q.choices && q.choices.length > 0);
  const wc = hasChoices ? '60-100' : '30-60';
  const jc = hasChoices ? '40-80' : '20-40';

  return `You are a JLPT ${level} tutor. Generate bilingual explanations.
${hasChoices ? 'For choice questions: explain why the answer is correct and why each wrong choice is wrong.' : 'For vocabulary: explain meaning, usage, and give a simple example.'}
Questions:
${items}
Return JSON: [{"id":"...","en":"${wc} words","ja":"${jc}字"}]. No single quotes. ONLY JSON.`;
}

function counterPrompt(questions) {
  const items = questions.map(q =>
    `- ID: ${q.id} | ${q.kanji[0]} (${q.hiragana[0]}) | ${q.category} | ${q.english}`
  ).join('\n');
  return `Generate very brief bilingual explanations for Japanese counters (N5).
${items}
Return JSON: [{"id":"...","en":"15-30 words","ja":"10-25字"}]. No single quotes. ONLY JSON.`;
}

async function processPool(filePath, exportName, label, level, batchSize = 20) {
  const mod = require(filePath);
  const data = mod[exportName];
  if (!data || !Array.isArray(data)) { console.log(`⚠️ ${label}: export "${exportName}" not found`); return 0; }
  const need = data.filter(q => !q.explanation);
  if (need.length === 0) { console.log(`✅ ${label}: done`); return 0; }
  console.log(`\n📘 ${label}: ${need.length}/${data.length}`);

  const isCounter = need[0] && need[0].type === 'counter';
  const allResults = [];
  for (let i = 0; i < need.length; i += batchSize) {
    const batch = need.slice(i, i + batchSize);
    try {
      const prompt = isCounter ? counterPrompt(batch) : makePrompt(batch, level);
      const results = await gen(prompt);
      allResults.push(...results);
      console.log(`   ✅ ${Math.floor(i / batchSize) + 1}/${Math.ceil(need.length / batchSize)}: ${results.length}`);
    } catch (e) {
      console.error(`   ❌ ${e.message.substring(0, 60)}`);
    }
  }

  const injected = inject(filePath, allResults);
  console.log(`   📝 ${injected}/${allResults.length} injected`);
  return injected;
}

async function main() {
  const BASE = path.join(__dirname, '..', 'frontend', 'src', 'data');
  let total = 0;

  console.log('='.repeat(55));
  console.log('🔧 残課題一括修正: 全未対応問題に解説追加');
  console.log('='.repeat(55));

  const pools = [
    // N5
    ['n5_nouns', 'questions_n5_nouns.js', 'N5 Nouns', 'N5'],
    ['n5_verbs', 'questions_n5_verbs.js', 'N5 Verbs', 'N5'],
    ['n5_adjectives_others', 'questions_n5_adjectives_others.js', 'N5 Adj', 'N5'],
    ['n5_conjugations', 'questions_n5_conjugations.js', 'N5 Conj', 'N5'],
    ['n5_greetings', 'questions_n5_greetings.js', 'N5 Greet', 'N5'],
    ['n5_kanji', 'questions_n5_kanji.js', 'N5 Kanji', 'N5'],
    ['n5_particles', 'questions_n5_particles.js', 'N5 Particles', 'N5'],
    ['n5_reading', 'questions_n5_reading.js', 'N5 Reading', 'N5'],
    ['n5_counters', 'questions_n5_counters.js', 'N5 Counters', 'N5', 30],
    // N4
    ['n4_nouns', 'questions_n4_nouns.js', 'N4 Nouns', 'N4'],
    ['n4_conjugations', 'questions_n4_conjugations.js', 'N4 Conj', 'N4'],
    ['n4_kanji', 'questions_n4_kanji.js', 'N4 Kanji', 'N4'],
    ['n4_syntax', 'questions_n4_syntax.js', 'N4 Syntax', 'N4'],
    ['n4_reading', 'questions_n4_reading.js', 'N4 Reading', 'N4'],
    // N3
    ['n3_business_honorifics', 'questions_n3_business_honorifics.js', 'N3 Business', 'N3'],
    ['n3_conjugations', 'questions_n3_conjugations.js', 'N3 Conj', 'N3'],
    ['n3_contextual_nouns', 'questions_n3_contextual_nouns.js', 'N3 CtxNouns', 'N3'],
    ['n3_grammar_v1', 'questions_n3_grammar_v1.js', 'N3 GramV1', 'N3'],
    ['n3_grammar_v2', 'questions_n3_grammar_v2.js', 'N3 GramV2', 'N3'],
  ];

  for (const [exportName, file, label, level, bs] of pools) {
    total += await processPool(path.join(BASE, file), exportName, label, level, bs || 20);
  }

  console.log('\n' + '='.repeat(55));
  console.log(`✅ 完了！合計 ${total} 問に解説を追加`);
}
main().catch(console.error);
