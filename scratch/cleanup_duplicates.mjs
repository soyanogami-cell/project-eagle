import fs from 'fs';
import { eiken_1_vocab_questions, eiken_1_fill_in_blank_questions } from '../frontend/src/data/courses/eiken_1/vocab_units.js';

const filePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_1/vocab_units.js';

console.log(`Original vocab count: ${eiken_1_vocab_questions.length}`);
console.log(`Original fill-in count: ${eiken_1_fill_in_blank_questions.length}`);

// 1. eiken_1_vocab_questions の重複除去 (id をキーにする)
const uniqueVocabMap = new Map();
for (const q of eiken_1_vocab_questions) {
  uniqueVocabMap.set(q.id, q);
}
const cleanVocabQuestions = Array.from(uniqueVocabMap.values());

// 2. eiken_1_fill_in_blank_questions の重複除去 (id をキーにする)
const uniqueFillInMap = new Map();
for (const q of eiken_1_fill_in_blank_questions) {
  // wash one's hands of のバグをこのタイミングで修正
  if (q.id === 'eiken_1_fill_in_wash_ones_hands_of_19') {
    q.correct = "wash its hands of";
  }
  uniqueFillInMap.set(q.id, q);
}
const cleanFillInQuestions = Array.from(uniqueFillInMap.values());

console.log(`Cleaned vocab count: ${cleanVocabQuestions.length}`);
console.log(`Cleaned fill-in count: ${cleanFillInQuestions.length}`);

// 3. eiken_1_all_questions の再生成
const cleanAllQuestions = [...cleanVocabQuestions, ...cleanFillInQuestions];
console.log(`Cleaned all count: ${cleanAllQuestions.length}`);

// 4. 書き出し文字列の生成
const newFileContent = `export const eiken_1_vocab_questions = ${JSON.stringify(cleanVocabQuestions, null, 4)};

export const eiken_1_fill_in_blank_questions = ${JSON.stringify(cleanFillInQuestions, null, 4)};

export const eiken_1_all_questions = ${JSON.stringify(cleanAllQuestions, null, 4)};
`;

console.log("=== Overwriting clean content back to vocab_units.js ===");
fs.writeFileSync(filePath, newFileContent, 'utf8');
console.log("✅ Successfully cleaned up duplicates and resolved wash_ones_hands_of option mismatch using ESM import!");
