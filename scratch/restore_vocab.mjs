import fs from 'fs';

const filePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_1/vocab_units.js';

console.log("=== Restoring vocab_units.js ===");
const content = fs.readFileSync(filePath, 'utf8');

// 1. eiken_1_vocab_questions 配列の終了を 'eiken_1_vocab_comply_with_15' の直後にする
const vocabEndToken = `"id": "eiken_1_vocab_comply_with_15"`;
const vocabEndIndex = content.indexOf(vocabEndToken);
if (vocabEndIndex === -1) {
  console.error("Could not find vocab comply_with_15 token!");
  process.exit(1);
}

// 該当 token の直後にある閉じる中括弧 '}' の位置
const vocabCloseBracketIndex = content.indexOf('}', vocabEndIndex);
const cleanVocabPart = content.slice(0, vocabCloseBracketIndex + 1);

// 2. eiken_1_fill_in_blank_questions 配列の開始から末尾までを切り抜く
const fillInStartToken = 'export const eiken_1_fill_in_blank_questions = [';
const fillInStartIndex = content.indexOf(fillInStartToken);
if (fillInStartIndex === -1) {
  console.error("Could not find fill-in start token!");
  process.exit(1);
}

// eiken_1_fill_in_blank_questions 配列の終了を 'eiken_1_fill_in_comply_with_15' の直後にする
const fillInEndToken = `"id": "eiken_1_fill_in_comply_with_15"`;
const fillInEndIndex = content.indexOf(fillInEndToken, fillInStartIndex);
if (fillInEndIndex === -1) {
  console.error("Could not find fill-in comply_with_15 token!");
  process.exit(1);
}

const fillInCloseBracketIndex = content.indexOf('}', fillInEndIndex);

const cleanFillInPart = content.slice(fillInStartIndex, fillInCloseBracketIndex + 1);

// 統合して元のファイルに復元
const originalContent = cleanVocabPart + '\n];\n\n' + cleanFillInPart + '\n];\n\nexport const eiken_1_all_questions = [\n    ...eiken_1_vocab_questions\n];\n';

fs.writeFileSync(filePath, originalContent, 'utf8');
console.log("✅ Successfully restored vocab_units.js to pristine original clean state!");
