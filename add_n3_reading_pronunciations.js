// add_n3_reading_pronunciations.js
// N3 Reading の question, answers, wrong_answers に pronunciation データを追加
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
if (!API_KEY) { console.error('❌ Missing GEMINI_API_KEY'); process.exit(1); }

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function getPronunciations(items) {
  // items = [{ question, answers, wrong_answers }, ...]
  const prompt = `You are a Japanese reading pronunciation expert.
For each question object below, provide FULL HIRAGANA pronunciations for:
1. "question" field
2. Each item in "answers" array
3. Each item in "wrong_answers" array

RULES:
- Convert ALL kanji to hiragana
- Keep hiragana/katakana as-is (katakana stays as katakana)
- Keep punctuation marks
- Be precise with readings
- Return a JSON array matching the input order

Input (${items.length} items):
${JSON.stringify(items.map(q => ({
  question: q.question,
  answers: q.answers,
  wrong_answers: q.wrong_answers
})), null, 2)}

Output format: JSON array of objects:
[{ "question_pronunciation": "...", "answer_pronunciations": ["..."], "wrong_answer_pronunciations": ["...", "...", "..."] }]`;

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
  for (const filename of FILES) {
    const filePath = path.join(DATA_DIR, filename);
    let content = fs.readFileSync(filePath, 'utf8');

    // Dynamically import the data
    // We'll parse the JS file to extract question objects
    // Use a simple regex-based approach to find each question block

    // Find the export variable name
    const exportMatch = content.match(/export const (\w+)/);
    if (!exportMatch) { console.log(`⏩ ${filename}: No export found`); continue; }

    // Instead of parsing, we'll eval the module
    const tempContent = content.replace(/^export const/m, 'const').replace(/export default/g, 'const _default =');
    const tempFile = path.join(__dirname, `_temp_${filename.replace('.js', '.cjs')}`);
    fs.writeFileSync(tempFile, tempContent + `\nmodule.exports = ${exportMatch[1]};`);
    
    let questions;
    try {
      delete require.cache[require.resolve(tempFile)];
      questions = require(tempFile);
    } catch (e) {
      console.error(`❌ Failed to parse ${filename}: ${e.message}`);
      fs.unlinkSync(tempFile);
      continue;
    }
    fs.unlinkSync(tempFile);

    console.log(`\n📂 ${filename}: ${questions.length} questions`);

    // Process in batches of 10
    const BATCH_SIZE = 10;
    const allPronunciations = [];

    for (let i = 0; i < questions.length; i += BATCH_SIZE) {
      const batch = questions.slice(i, i + BATCH_SIZE);
      console.log(`  🔄 Batch ${Math.floor(i / BATCH_SIZE) + 1}/${Math.ceil(questions.length / BATCH_SIZE)} (${batch.length} items)...`);

      let retries = 0;
      while (retries < 3) {
        try {
          const results = await getPronunciations(batch);
          if (results.length !== batch.length) throw new Error(`Expected ${batch.length}, got ${results.length}`);
          allPronunciations.push(...results);
          break;
        } catch (e) {
          retries++;
          console.error(`  ❌ Attempt ${retries}: ${e.message}`);
          if (retries >= 3) {
            // Fill with nulls on failure 
            for (const q of batch) allPronunciations.push(null);
          }
          await sleep(5000);
        }
      }
      await sleep(3000);
    }

    // Now inject pronunciation fields into the file content
    for (let i = 0; i < questions.length; i++) {
      const pron = allPronunciations[i];
      if (!pron) continue;
      const q = questions[i];

      // Find the question block and add pronunciation fields after wrong_answers
      const questionEsc = q.question.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      
      // Add question_pronunciation after wrong_answers line
      const wrongAnswersLine = q.wrong_answers.map(a => `'${a.replace(/'/g, "\\'")}'`).join(', ');
      
      // Build new fields
      const qp = pron.question_pronunciation.replace(/'/g, "\\'");
      const ap = pron.answer_pronunciations.map(a => `'${a.replace(/'/g, "\\'")}'`).join(', ');
      const wap = pron.wrong_answer_pronunciations.map(a => `'${a.replace(/'/g, "\\'")}'`).join(', ');

      // Find the line with this question's wrong_answers and add after it
      const idPattern = `id: '${q.id}'`;
      const idIdx = content.indexOf(idPattern);
      if (idIdx === -1) { console.log(`  ⚠️ Could not find ${q.id}`); continue; }

      // Find the wrong_answers line after this id
      const searchStart = idIdx;
      const waIdx = content.indexOf('wrong_answers:', searchStart);
      if (waIdx === -1) continue;

      // Find end of wrong_answers array (closing bracket)
      const waEnd = content.indexOf('],', waIdx);
      if (waEnd === -1) continue;

      // Check if pronunciation fields already exist
      const nextChunk = content.substring(waEnd, waEnd + 200);
      if (nextChunk.includes('question_pronunciation')) continue;

      // Insert new fields after wrong_answers line
      const insertPoint = waEnd + 2; // after '],'
      const newFields = `\n    question_pronunciation: '${qp}',\n    answer_pronunciations: [${ap}],\n    wrong_answer_pronunciations: [${wap}],`;
      
      content = content.substring(0, insertPoint) + newFields + content.substring(insertPoint);
    }

    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`  ✅ ${filename}: Pronunciation data added!`);
  }
  console.log('\n🎉 All pronunciations added!');
}

main();
