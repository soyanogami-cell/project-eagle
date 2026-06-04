import fs from 'fs';

const Q_FILES = [
  'frontend/src/data/questions_n3_grammar_v1.js',
  'frontend/src/data/questions_n3_grammar_v1_followup.js',
  'frontend/src/data/questions_n3_grammar_v2.js',
  'frontend/src/data/questions_n3_grammar_v2_followup.js',
];

const KANJI_REGEX = /[\u4e00-\u9faf\u3400-\u4dbf]/;

for (const file of Q_FILES) {
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split('\n');
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.includes('hiragana:')) {
      const match = line.match(/hiragana:\s*"([^"]+)"/);
      if (match) {
        const hiraString = match[1];
        if (KANJI_REGEX.test(hiraString)) {
           console.log(`Kanji found in ${file} line ${i+1}:`);
           console.log(`  --> ${hiraString}`);
        }
      }
    }
  }
}
