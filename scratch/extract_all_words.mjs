import { eiken_1_vocab_questions } from '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_1/vocab_units.js';
import fs from 'fs';

console.log("=== Classifying Existing Words & Idioms ===");

const words = [];
const idioms = [];

eiken_1_vocab_questions.forEach(q => {
  const word = q.question.toLowerCase().trim();
  if (word.includes(" ")) {
    idioms.push(word);
  } else {
    words.push(word);
  }
});

// 重複を削除してソート
const uniqueWords = [...new Set(words)].sort();
const uniqueIdioms = [...new Set(idioms)].sort();

console.log(`Total Unique Words Found: ${uniqueWords.length}`);
console.log(`Total Unique Idioms Found: ${uniqueIdioms.length}`);

const report = {
  words: uniqueWords,
  idioms: uniqueIdioms
};

fs.writeFileSync('/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/scratch/existing_eiken_1_vocab.json', JSON.stringify(report, null, 2));
console.log("Saved existing vocabulary list to scratch/existing_eiken_1_vocab.json");
