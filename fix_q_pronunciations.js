// fix_q_pronunciations.js
// q_pronunciation の不正データを Gemini API で再生成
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

// Check if pronunciation matches question structure
function isValidPronunciation(question, qPron) {
  if (!question || !qPron) return false;
  
  // Strip spaces from both
  const baseClean = question.replace(/\s+/g, '');
  const kanaClean = qPron.replace(/\s+/g, '');
  
  // Extract non-kanji parts from question
  const nonKanjiParts = baseClean.split(/[\u4e00-\u9faf\u3005]+/).filter(p => p.length > 0);
  
  // Every non-kanji part in the question must appear in the pronunciation
  for (const part of nonKanjiParts) {
    const hirapart = part.replace(/[\u30a1-\u30f6]/g, m => String.fromCharCode(m.charCodeAt(0) - 0x60));
    if (!kanaClean.includes(hirapart)) {
      return false;
    }
  }
  return true;
}

async function regeneratePronunciations(items) {
  const prompt = `以下の日本語テキストの正確なふりがな（ひらがな読み）を生成してください。

重要ルール：
- 漢字以外の部分（ひらがな、カタカナ、記号、ASCII文字）はそのまま保持してください
- 漢字部分のみをひらがなに変換してください
- テキストの構造（助詞、語順）は絶対に変えないでください
- スペースを入れないでください
- ASCII文字（SNS, DVDなど）はそのまま保持してください
- カタカナ表記の外来語はひらがなに変換してください

例:
入力: "自転車通勤の課題として述べられていないのはどれか。"
出力: "じてんしゃつうきんのかだいとしてのべられていないのはどれか。"

入力: "筆者が最も言いたいことは何か。"
出力: "ひっしゃがもっともいいたいことはなにか。"

以下のテキストを処理してください。JSON配列で返してください：
${JSON.stringify(items.map(i => ({ id: i.id, text: i.question })), null, 2)}

出力形式: [{"id": "xxx", "pronunciation": "ひらがな読み"}]`;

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

async function regenerateAnswerPronunciations(items) {
  const prompt = `以下の日本語テキストの正確なふりがな（ひらがな読み）を生成してください。

重要ルール：
- 漢字以外の部分（ひらがな、カタカナ、記号、ASCII文字）はそのまま保持してください
- 漢字部分のみをひらがなに変換してください
- テキストの構造（助詞、語順）は絶対に変えないでください
- スペースを入れないでください
- ASCII文字（SNS, DVDなど）はそのまま保持してください

以下のテキストを処理してください。JSON配列で返してください：
${JSON.stringify(items, null, 2)}

出力形式: [{"id": "xxx", "index": 0, "type": "answer"|"wrong", "pronunciation": "ひらがな読み"}]`;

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

function loadQuestions(filename) {
  const filePath = path.join(DATA_DIR, filename);
  let content = fs.readFileSync(filePath, 'utf8');
  const exportMatch = content.match(/export const (\w+)\s*=\s*\[/);
  if (!exportMatch) return [];
  let tempContent = content.replace(/^import\s+.*$/gm, '').replace(/export const/g, 'const').replace(/export default/g, 'const _default =');
  const tempFile = path.join(__dirname, `_temp_fix_${filename.replace('.js', '.cjs')}`);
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
  let totalFixed = 0;

  for (const filename of FILES) {
    const questions = loadQuestions(filename);
    if (questions.length === 0) continue;
    
    // Find questions with bad q_pronunciation
    const badQPron = questions.filter(q => 
      q.q_pronunciation && q.question && !isValidPronunciation(q.question, q.q_pronunciation)
    );
    
    // Also find questions with bad answer pronunciations
    const badAnswerPron = [];
    for (const q of questions) {
      if (q.answers && q.answer_pronunciations) {
        for (let i = 0; i < q.answers.length; i++) {
          if (q.answer_pronunciations[i] && !isValidPronunciation(q.answers[i], q.answer_pronunciations[i])) {
            badAnswerPron.push({ id: q.id, index: i, type: 'answer', text: q.answers[i] });
          }
        }
      }
      if (q.wrong_answers && q.wrong_answer_pronunciations) {
        for (let i = 0; i < q.wrong_answers.length; i++) {
          if (q.wrong_answer_pronunciations[i] && !isValidPronunciation(q.wrong_answers[i], q.wrong_answer_pronunciations[i])) {
            badAnswerPron.push({ id: q.id, index: i, type: 'wrong', text: q.wrong_answers[i] });
          }
        }
      }
    }
    
    console.log(`\n📂 ${filename}: ${questions.length} questions`);
    console.log(`  ⚠️ Bad q_pronunciation: ${badQPron.length}`);
    console.log(`  ⚠️ Bad answer pronunciations: ${badAnswerPron.length}`);
    
    if (badQPron.length === 0 && badAnswerPron.length === 0) continue;

    // Fix q_pronunciation in batches
    let filePath = path.join(DATA_DIR, filename);
    let fileContent = fs.readFileSync(filePath, 'utf8');

    if (badQPron.length > 0) {
      for (let i = 0; i < badQPron.length; i += 10) {
        const batch = badQPron.slice(i, i + 10);
        console.log(`  🔧 Fixing q_pronunciation batch ${Math.floor(i/10)+1}...`);
        
        let retries = 0;
        while (retries < 3) {
          try {
            const results = await regeneratePronunciations(batch);
            for (const r of results) {
              const q = batch.find(b => b.id === r.id);
              if (!q) continue;
              const oldPron = q.q_pronunciation;
              const newPron = r.pronunciation.replace(/\s+/g, '');
              if (isValidPronunciation(q.question, newPron)) {
                fileContent = fileContent.replace(
                  `q_pronunciation: '${oldPron}'`,
                  `q_pronunciation: '${newPron}'`
                );
                console.log(`    ✅ ${r.id}: ${oldPron} → ${newPron}`);
                totalFixed++;
              } else {
                console.log(`    ⚠️ ${r.id}: Still invalid, skipping`);
              }
            }
            break;
          } catch (e) {
            retries++;
            console.error(`    ❌ Attempt ${retries}: ${e.message}`);
            await sleep(10000);
          }
        }
        await sleep(3000);
      }
    }

    if (badAnswerPron.length > 0) {
      for (let i = 0; i < badAnswerPron.length; i += 10) {
        const batch = badAnswerPron.slice(i, i + 10);
        console.log(`  🔧 Fixing answer pronunciations batch ${Math.floor(i/10)+1}...`);
        
        let retries = 0;
        while (retries < 3) {
          try {
            const results = await regenerateAnswerPronunciations(batch);
            for (const r of results) {
              const item = batch.find(b => b.id === r.id && b.index === r.index && b.type === r.type);
              if (!item) continue;
              
              // Find old pronunciation in file
              const q = questions.find(q => q.id === r.id);
              if (!q) continue;
              
              const oldPron = r.type === 'answer' ? q.answer_pronunciations[r.index] : q.wrong_answer_pronunciations[r.index];
              const newPron = r.pronunciation.replace(/\s+/g, '');
              
              if (isValidPronunciation(item.text, newPron)) {
                fileContent = fileContent.replace(oldPron, newPron);
                console.log(`    ✅ ${r.id} ${r.type}[${r.index}]: fixed`);
                totalFixed++;
              }
            }
            break;
          } catch (e) {
            retries++;
            console.error(`    ❌ Attempt ${retries}: ${e.message}`);
            await sleep(10000);
          }
        }
        await sleep(3000);
      }
    }

    fs.writeFileSync(filePath, fileContent, 'utf8');
    console.log(`  💾 Saved ${filename}`);
  }

  console.log(`\n✅ Total fixed: ${totalFixed}`);
}

main();
