// generate_evidence_highlights.js
// 各 reading 問題に evidence_highlight フィールドを追加
require('dotenv').config();
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, 'frontend', 'src', 'data');
const FILES = [
  'questions_n3_reading_short.js',
  'questions_n3_reading_mid.js',
  'questions_n3_reading_long.js',
  'questions_n3_reading_info.js',
];

const API_KEY = process.env.GEMINI_API_KEY || process.env.REACT_APP_GEMINI_API_KEY;
if (!API_KEY) { console.error('❌ Missing GEMINI_API_KEY'); process.exit(1); }

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

function loadQuestions(filename) {
  const filePath = path.join(DATA_DIR, filename);
  let content = fs.readFileSync(filePath, 'utf8');
  const exportMatch = content.match(/export const (\w+)\s*=\s*\[/);
  if (!exportMatch) return { questions: [], varName: '' };
  let tempContent = content
    .replace(/^import\s+.*$/gm, '')
    .replace(/export const/g, 'const')
    .replace(/export default/g, 'const _default =');
  const tempFile = path.join(__dirname, `_temp_ev_${filename.replace('.js', '.cjs')}`);
  fs.writeFileSync(tempFile, tempContent + `\nmodule.exports = ${exportMatch[1]};`);
  let questions;
  try {
    delete require.cache[require.resolve(tempFile)];
    questions = require(tempFile);
  } catch (e) {
    console.error(`❌ Failed to parse ${filename}: ${e.message}`);
    fs.unlinkSync(tempFile);
    return { questions: [], varName: exportMatch[1] };
  }
  fs.unlinkSync(tempFile);
  return { questions, varName: exportMatch[1] };
}

async function generateEvidence(batch) {
  const prompt = `あなたはJLPT N3の読解問題の専門家です。

以下の各問題について、パッセージ内から**正解の根拠となる箇所**を正確に抽出してください。

重要ルール：
1. パッセージ内に実際に存在するテキストを**そのまま**抽出してください（書き換えNG）
2. 根拠箇所は**最小限の範囲**で、正解を導くのに必要十分な部分だけを含めてください
3. 通常は1〜2文程度の抽出が適切です
4. 「述べられていないのはどれか」のような否定形の質問の場合、根拠箇所は「パッセージに書かれている課題/理由の一覧部分」です（正解は「その中にない選択肢」）

JSON配列で返してください。

入力データ:
${JSON.stringify(batch.map(q => ({
  id: q.id,
  passage: q.passage,
  question: q.question,
  correct_answer: q.answers[0]
})), null, 2)}

出力形式: [{"id": "xxx", "evidence": "パッセージ内のそのままのテキスト"}]`;

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.1, responseMimeType: "application/json" }
    })
  });

  if (!response.ok) throw new Error(`API Error: ${response.status}`);
  const data = await response.json();
  const text = data.candidates[0].content.parts[0].text;
  return JSON.parse(text);
}

async function main() {
  let totalAdded = 0;

  for (const filename of FILES) {
    const { questions } = loadQuestions(filename);
    if (questions.length === 0) continue;

    // Filter questions that don't already have evidence_highlight
    const needsEvidence = questions.filter(q => !q.evidence_highlight && q.passage && q.question && q.answers);
    
    console.log(`\n📂 ${filename}: ${questions.length} questions, ${needsEvidence.length} need evidence`);
    if (needsEvidence.length === 0) continue;

    let filePath = path.join(DATA_DIR, filename);
    let fileContent = fs.readFileSync(filePath, 'utf8');

    // Process in batches of 5
    for (let i = 0; i < needsEvidence.length; i += 5) {
      const batch = needsEvidence.slice(i, i + 5);
      console.log(`  🔍 Batch ${Math.floor(i/5)+1}/${Math.ceil(needsEvidence.length/5)} (${batch.length} items)...`);

      let retries = 0;
      while (retries < 3) {
        try {
          const results = await generateEvidence(batch);

          for (const r of results) {
            const q = batch.find(b => b.id === r.id);
            if (!q || !r.evidence) continue;

            // Verify evidence exists in passage
            if (!q.passage.includes(r.evidence)) {
              // Try partial match - take first sentence
              const sentences = r.evidence.split('。');
              const firstSentence = sentences[0] + '。';
              if (q.passage.includes(firstSentence)) {
                r.evidence = firstSentence;
              } else {
                console.log(`    ⚠️ ${r.id}: Evidence not found in passage, skipping`);
                continue;
              }
            }

            // Escape single quotes in the evidence for JS string
            const escapedEvidence = r.evidence.replace(/'/g, "\\'");

            // Insert evidence_highlight after the explanation line
            const explanationPattern = new RegExp(
              `(id: '${r.id}'[\\s\\S]*?explanation: '[^']*')`,
            );
            const match = fileContent.match(explanationPattern);
            if (match) {
              fileContent = fileContent.replace(
                match[1],
                `${match[1]},\n    evidence_highlight: '${escapedEvidence}'`
              );
              console.log(`    ✅ ${r.id}: Added evidence (${r.evidence.substring(0, 40)}...)`);
              totalAdded++;
            } else {
              // Try with escaped quotes in explanation
              const explanationPattern2 = new RegExp(
                `(id: '${r.id}'[\\s\\S]*?explanation: "[^"]*")`,
              );
              const match2 = fileContent.match(explanationPattern2);
              if (match2) {
                fileContent = fileContent.replace(
                  match2[1],
                  `${match2[1]},\n    evidence_highlight: '${escapedEvidence}'`
                );
                console.log(`    ✅ ${r.id}: Added evidence (${r.evidence.substring(0, 40)}...)`);
                totalAdded++;
              } else {
                console.log(`    ⚠️ ${r.id}: Could not find insertion point`);
              }
            }
          }
          break; // Success
        } catch (e) {
          retries++;
          console.error(`    ❌ Attempt ${retries}: ${e.message}`);
          await sleep(10000);
        }
      }
      await sleep(3000);
    }

    fs.writeFileSync(filePath, fileContent, 'utf8');
    console.log(`  💾 Saved ${filename}`);
  }

  console.log(`\n✅ Total evidence highlights added: ${totalAdded}`);
}

main();
