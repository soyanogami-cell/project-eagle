import fs from 'fs';

const filePath = './frontend/src/data/questions_n3_reading.js';
const data = fs.readFileSync(filePath, 'utf8');

let errors = [];
let totalQuestions = 0;
let phase4Count = 0;

// () が残っていないかチェック
const lines = data.split('\n');
lines.forEach((line, i) => {
  if (line.includes('passage: ') && (line.includes('(') || line.includes(')'))) {
    // 括弧が含まれている場合、ハイブリッド形式の [1/3] などは許可するが、文中の (単語) はエラーとする。
    // しかし id: 'n3_r_p4_xx' のようなものは question の先頭に [1/3] とつくのであって passage ではない。
    // passage に （）がついているかどうか。読解文に丸括弧が使われる通常のケースもあるので慎重に。
    if (line.match(/\([^)]+\)/) && !line.match(/（[^）]+）/) && line.includes('type: \'reading\'')) {
      // ユーザーのフォーマットの丸括弧 (単語) かどうか
      const match = line.match(/\([ぁ-んァ-ン一-龥]+\)/g);
      if(match) {
        errors.push(`Line ${i + 1}: Suspicious parenthesis in passage: ${match}`);
      }
    }
  }
});

// IDの抽出とフォーマット簡易チェック
const idsMatch = data.match(/id:\s*'([^']+)'/g);
if (idsMatch) {
  totalQuestions = idsMatch.length;
}

const explMatches = data.match(/explanation:/g);
const missingExpl = totalQuestions - (explMatches ? explMatches.length : 0);

console.log('--- N3 Reading Validation Report ---');
console.log(`Total questions detected by ID: ${totalQuestions} (should be 100)`);
console.log(`Total explanation fields: ${explMatches ? explMatches.length : 0} (missing ${missingExpl})`);
if (errors.length > 0) {
  console.log('Errors found:');
  errors.forEach(e => console.log(e));
} else {
  console.log('No suspicious () markers found in passages.');
}

