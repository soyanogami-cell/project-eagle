/**
 * Gemini クロスバリデーション: 全選択式問題をAIに解かせて正解を検証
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

const BASE = path.join(__dirname, '..', 'frontend', 'src', 'data');
const files = [
  ['N5 Syntax', path.join(BASE, 'questions_n5_syntax.js'), 'n5_syntax'],
  ['N4 Syntax', path.join(BASE, 'questions_n4_syntax.js'), 'n4_syntax'],
  ['N4 Conj', path.join(BASE, 'questions_n4_conjugations.js'), 'n4_conjugations'],
  ['N4 Reading', path.join(BASE, 'questions_n4_reading.js'), 'n4_reading'],
  ['N3 Business', path.join(BASE, 'questions_n3_business_honorifics.js'), 'n3_business_honorifics'],
  ['N3 CtxNouns', path.join(BASE, 'questions_n3_contextual_nouns.js'), 'n3_contextual_nouns'],
  ['N3 GramV1', path.join(BASE, 'questions_n3_grammar_v1.js'), 'n3_grammar_v1'],
  ['N3 GramV2', path.join(BASE, 'questions_n3_grammar_v2.js'), 'n3_grammar_v2'],
  ['N2 Grammar', path.join(BASE, 'questions_jlpt_n2.js'), 'n2_grammar_distinction'],
  ['N2 Syntax', path.join(BASE, 'questions_jlpt_n2.js'), 'n2_syntax'],
  ['N2 Idioms', path.join(BASE, 'questions_n2_idioms.js'), 'n2_idioms'],
  ['N1 Particles', path.join(BASE, 'questions_jlpt_n1.js'), 'n1_particles'],
  ['N1 Syntax', path.join(BASE, 'questions_jlpt_n1.js'), 'n1_syntax'],
  ['N1 SyntaxV2', path.join(BASE, 'questions_jlpt_n1.js'), 'n1_syntax_v2'],
];

async function main() {
  // Gather all choice questions (handle both formats)
  const allQuestions = [];
  for (const [label, file, name] of files) {
    try {
      const data = require(file)[name];
      if (!data) continue;
      for (const q of data) {
        // Format 1: choices + answers (N5/N4/N2/N1)
        if (q.choices && q.choices.length >= 3 && q.answers && q.answers.length > 0) {
          // Skip ordering questions (answers has 3+ items = reorder task)
          if (q.answers.length >= 3) continue;
          allQuestions.push({ ...q, _label: label, _choices: q.choices, _answer: q.answers[0] });
        }
        // Format 2: options + correct (N3)
        else if (q.options && q.options.length >= 3 && q.correct) {
          allQuestions.push({ ...q, _label: label, _choices: q.options, _answer: q.correct, display: q.japanese || q.display || '' });
        }
      }
    } catch(e) {}
  }

  console.log(`📊 全選択式問題: ${allQuestions.length} 問`);
  console.log('='.repeat(55));

  const mismatches = [];
  const BATCH = 15;

  for (let i = 0; i < allQuestions.length; i += BATCH) {
    const batch = allQuestions.slice(i, i + BATCH);
    const items = batch.map(q => {
      const display = q.display || q.passage || q.japanese || '';
      return `- ID: ${q.id}\n  Question: "${display}"\n  Choices: ${JSON.stringify(q._choices)}\n  (Pick the single best answer)`;
    }).join('\n\n');

    const prompt = `You are a JLPT expert. For each question, select the correct answer from the choices.
Think carefully about grammar, nuance, and context.

${items}

Return ONLY JSON: [{"id":"...","answer":"the correct choice","confidence":"high/medium/low","reason":"brief reason"}]
ONLY JSON, no other text.`;

    try {
      const results = await gen(prompt);
      for (const r of results) {
        const q = batch.find(q => q.id === r.id);
        if (!q) continue;
        const geminiAnswer = r.answer;
        const dataAnswer = q._answer;
        
        // Check match (handle multiple accepted answers)
        const acceptedAnswers = q.answers ? q.answers : [q.correct];
        const matches = acceptedAnswers.some(a => 
          a === geminiAnswer || 
          geminiAnswer.includes(a) || 
          a.includes(geminiAnswer)
        );
        
        if (!matches && r.confidence !== 'low') {
          mismatches.push({
            id: q.id,
            label: q._label,
            display: (q.display || q.japanese || q.passage || '').substring(0, 60),
            dataAnswer,
            geminiAnswer,
            confidence: r.confidence,
            reason: r.reason
          });
        }
      }
      console.log(`✅ ${Math.floor(i/BATCH)+1}/${Math.ceil(allQuestions.length/BATCH)}: ${results.length} checked`);
    } catch(e) {
      console.error(`❌ Batch ${Math.floor(i/BATCH)+1}: ${e.message.substring(0, 60)}`);
    }
  }

  console.log('\n' + '='.repeat(55));
  console.log(`📊 結果: ${allQuestions.length} 問中 ${mismatches.length} 問で不一致`);
  console.log('='.repeat(55));

  if (mismatches.length > 0) {
    console.log('\n⚠️ 不一致の詳細:');
    for (const m of mismatches) {
      console.log(`\n  ${m.id} (${m.label}) [信頼度: ${m.confidence}]`);
      console.log(`    問題: ${m.display}`);
      console.log(`    データ正解: ${m.dataAnswer}`);
      console.log(`    Gemini回答: ${m.geminiAnswer}`);
      console.log(`    理由: ${m.reason}`);
    }
  } else {
    console.log('\n✅ 全問題の正解がGeminiの判定と一致！');
  }

  // Save results
  fs.writeFileSync(
    path.join(__dirname, 'validation_results.json'),
    JSON.stringify({ total: allQuestions.length, mismatches, timestamp: new Date().toISOString() }, null, 2)
  );
  console.log('\n💾 結果を scripts/validation_results.json に保存');
}

main().catch(console.error);
