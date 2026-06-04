import fs from 'fs';
import { eiken_1_vocab_questions, eiken_1_fill_in_blank_questions } from '../frontend/src/data/courses/eiken_1/vocab_units.js';

const filePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_1/vocab_units.js';

console.log("==================================================");
console.log("🧹 Fixing Vocab vs Fill-in Mixup and Duplicates");
console.log("==================================================");
console.log(`Original Vocab array length: ${eiken_1_vocab_questions.length}`);
console.log(`Original Fill-in array length: ${eiken_1_fill_in_blank_questions.length}`);

// 1. eiken_1_vocab_questions の混入排除と重複除去
const cleanVocabQuestions = [];
const vocabIdSet = new Set();

for (const q of eiken_1_vocab_questions) {
  if (!q.id) continue;
  
  // id に 'fill_in' が含まれているものは除外！
  if (q.id.includes('fill_in')) {
    console.log(`- Removing mixed-up fill_in question from Vocab array: ${q.id}`);
    continue;
  }
  
  // 重複除去
  if (vocabIdSet.has(q.id)) {
    console.log(`- Removing duplicate ID from Vocab array: ${q.id}`);
    continue;
  }
  
  vocabIdSet.add(q.id);
  cleanVocabQuestions.push(q);
}

// 2. eiken_1_fill_in_blank_questions の混入排除と重複除去
const cleanFillInQuestions = [];
const fillInIdSet = new Set();

for (const q of eiken_1_fill_in_blank_questions) {
  if (!q.id) continue;
  
  // id に 'vocab' が含まれているものは除外（念のため）
  if (q.id.includes('_vocab_')) {
    console.log(`- Removing mixed-up vocab question from Fill-in array: ${q.id}`);
    continue;
  }
  
  // wash one's hands of のバグ修正
  if (q.id === 'eiken_1_fill_in_wash_ones_hands_of_19') {
    q.correct = "wash its hands of";
  }
  
  // 重複除去
  if (fillInIdSet.has(q.id)) {
    console.log(`- Removing duplicate ID from Fill-in array: ${q.id}`);
    continue;
  }
  
  fillInIdSet.add(q.id);
  cleanFillInQuestions.push(q);
}

const cleanAllQuestions = [...cleanVocabQuestions, ...cleanFillInQuestions];

console.log("--------------------------------------------------");
console.log(`Cleaned Vocab array length: ${cleanVocabQuestions.length} (Expected: 1000)`);
console.log(`Cleaned Fill-in array length: ${cleanFillInQuestions.length} (Expected: 960)`);
console.log(`Cleaned All Questions length: ${cleanAllQuestions.length} (Expected: 1960)`);

// 3. ファイルへの書き出し
const newFileContent = `export const eiken_1_vocab_questions = ${JSON.stringify(cleanVocabQuestions, null, 4)};

export const eiken_1_fill_in_blank_questions = ${JSON.stringify(cleanFillInQuestions, null, 4)};

export const eiken_1_all_questions = ${JSON.stringify(cleanAllQuestions, null, 4)};
`;

fs.writeFileSync(filePath, newFileContent, 'utf8');
console.log("✅ Successfully resolved the mixup! File written to vocab_units.js");
console.log("==================================================");
