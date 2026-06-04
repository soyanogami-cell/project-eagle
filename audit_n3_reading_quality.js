// audit_n3_reading_quality.js
// N3 Reading 全問品質監査スクリプト
require('dotenv').config();
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, 'frontend', 'src', 'data');
const FILES = [
  'questions_n3_reading.js',
  'questions_n3_reading_short.js',
  'questions_n3_reading_mid.js',
  'questions_n3_reading_long.js',
  'questions_n3_reading_info.js',
];

const API_KEY = process.env.GEMINI_API_KEY || process.env.REACT_APP_GEMINI_API_KEY;
if (!API_KEY) { console.error('❌ Missing GEMINI_API_KEY'); process.exit(1); }

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function auditBatch(items) {
  const prompt = `あなたはJLPT N3読解問題の品質監査の専門家です。

以下の問題を1つずつ厳密に分析してください。

【評価基準】
1. 正答はパッセージから論理的に唯一導ける答えか
2. 各誤答（wrong_answers）はパッセージの内容と明確に矛盾するか、または問題の正解として不適切か
3. 誤答の中に「正答と同等に妥当な選択肢」がないか（＝複数正解問題）
4. 質問文が曖昧で複数の解釈ができないか

【入力】
${JSON.stringify(items.map(q => ({
  id: q.id,
  passage: q.passage,
  question: q.question,
  correct_answer: q.answers[0],
  wrong_answers: q.wrong_answers
})), null, 2)}

【出力形式】JSON配列で返してください：
[{
  "id": "問題ID",
  "verdict": "GOOD" or "NEEDS_FIX" or "BAD",
  "issues": ["問題点の説明（日本語）"],
  "correct_answer_valid": true/false,
  "ambiguous_wrong_answers": ["もし正解にも見える誤答があればそのテキスト"],
  "suggested_fix": "修正案（問題がある場合のみ。日本語で）"
}]

重要：
- verdict が GOOD の場合、issues は空配列 [] にしてください
- 厳しく評価してください。少しでも疑わしい場合は NEEDS_FIX にしてください
- パッセージに書いてある情報と完全に一致するものだけを正解と認めてください`;

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.1, responseMimeType: "application/json" }
    })
  });

  if (!response.ok) throw new Error(`API Error: ${response.status} ${await response.text()}`);
  const data = await response.json();
  const text = data.candidates[0].content.parts[0].text;
  return JSON.parse(text);
}

function loadQuestions(filename) {
  const filePath = path.join(DATA_DIR, filename);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Handle multiple exports - find the main array export
  const exportMatch = content.match(/export const (\w+)\s*=\s*\[/);
  if (!exportMatch) return [];
  
  // Remove ALL export keywords and import statements
  let tempContent = content.replace(/^import\s+.*$/gm, '').replace(/export const/g, 'const').replace(/export default/g, 'const _default =');
  const tempFile = path.join(__dirname, `_temp_audit_${filename.replace('.js', '.cjs')}`);
  fs.writeFileSync(tempFile, tempContent + `\nmodule.exports = ${exportMatch[1]};`);
  
  let questions;
  try {
    delete require.cache[require.resolve(tempFile)];
    questions = require(tempFile);
  } catch (e) {
    console.error(`❌ Failed to parse ${filename}: ${e.message}`);
    fs.unlinkSync(tempFile);
    return [];
  }
  fs.unlinkSync(tempFile);
  return questions;
}

async function main() {
  const allIssues = [];
  let totalQuestions = 0;
  let totalGood = 0;
  let totalNeedsFix = 0;
  let totalBad = 0;

  for (const filename of FILES) {
    const questions = loadQuestions(filename);
    if (questions.length === 0) continue;
    
    console.log(`\n📂 ${filename}: ${questions.length} questions`);
    totalQuestions += questions.length;

    const BATCH_SIZE = 5;
    for (let i = 0; i < questions.length; i += BATCH_SIZE) {
      const batch = questions.slice(i, i + BATCH_SIZE);
      console.log(`  🔍 Batch ${Math.floor(i / BATCH_SIZE) + 1}/${Math.ceil(questions.length / BATCH_SIZE)} (${batch.length} items)...`);

      let retries = 0;
      while (retries < 3) {
        try {
          const results = await auditBatch(batch);
          for (const r of results) {
            if (r.verdict === 'GOOD') totalGood++;
            else if (r.verdict === 'NEEDS_FIX') totalNeedsFix++;
            else if (r.verdict === 'BAD') totalBad++;
            
            if (r.verdict !== 'GOOD') {
              const q = batch.find(b => b.id === r.id);
              allIssues.push({ ...r, filename, passage: q?.passage?.substring(0, 80) + '...', question: q?.question, correct: q?.answers[0], wrong: q?.wrong_answers });
            }
          }
          break;
        } catch (e) {
          retries++;
          console.error(`  ❌ Attempt ${retries}: ${e.message}`);
          if (retries >= 3) console.error(`  ⛔ Skipping batch`);
          await sleep(10000);
        }
      }
      await sleep(4000);
    }
  }

  // Generate report
  let report = `# N3 Reading 品質監査レポート\n\n`;
  report += `**監査日時**: ${new Date().toISOString()}\n\n`;
  report += `## サマリー\n\n`;
  report += `| 項目 | 数 |\n|------|----|\n`;
  report += `| 総問題数 | ${totalQuestions} |\n`;
  report += `| ✅ GOOD | ${totalGood} |\n`;
  report += `| ⚠️ NEEDS_FIX | ${totalNeedsFix} |\n`;
  report += `| ❌ BAD | ${totalBad} |\n\n`;

  if (allIssues.length > 0) {
    report += `## 問題のある問題一覧\n\n`;
    
    const byFile = {};
    for (const issue of allIssues) {
      if (!byFile[issue.filename]) byFile[issue.filename] = [];
      byFile[issue.filename].push(issue);
    }

    for (const [file, issues] of Object.entries(byFile)) {
      report += `### 📂 ${file}\n\n`;
      for (const issue of issues) {
        const icon = issue.verdict === 'BAD' ? '❌' : '⚠️';
        report += `#### ${icon} ${issue.id} — ${issue.verdict}\n\n`;
        report += `- **質問**: ${issue.question}\n`;
        report += `- **正答**: ${issue.correct}\n`;
        if (issue.wrong) report += `- **誤答**: ${issue.wrong.join(' / ')}\n`;
        report += `- **問題点**: ${issue.issues.join('; ')}\n`;
        if (issue.ambiguous_wrong_answers && issue.ambiguous_wrong_answers.length > 0) {
          report += `- **正解にも見える誤答**: ${issue.ambiguous_wrong_answers.join('; ')}\n`;
        }
        if (issue.suggested_fix) report += `- **修正案**: ${issue.suggested_fix}\n`;
        report += `\n`;
      }
    }
  } else {
    report += `✅ 全問題が品質基準を満たしています。\n`;
  }

  const reportPath = path.join(__dirname, 'n3_reading_audit_report.md');
  fs.writeFileSync(reportPath, report, 'utf8');
  console.log(`\n📊 レポート出力: ${reportPath}`);
  console.log(`✅ GOOD: ${totalGood} | ⚠️ NEEDS_FIX: ${totalNeedsFix} | ❌ BAD: ${totalBad}`);
}

main();
