import fs from 'fs';

const files = ['frontend/src/data/questions_n3_syntax_1.js', 'frontend/src/data/questions_n3_syntax_2.js'];

// Regex to match hiragana field values and check if they contain Kanji
// Kanji regex range: \u4e00-\u9faf
const kanjiRegex = /[\u4e00-\u9faf]/;

files.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    const regex = /hiragana:\s*"([^"]+)"/g;
    let match;
    let failCount = 0;
    while ((match = regex.exec(content)) !== null) {
        if (kanjiRegex.test(match[1])) {
            console.log(`Kanji found in ${file}: ${match[1]}`);
            failCount++;
        }
    }
    console.log(`${file}: ${failCount} kanji issues found.`);
});
