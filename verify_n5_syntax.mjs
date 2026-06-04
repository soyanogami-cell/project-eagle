import { n5_syntax } from './frontend/src/data/questions_n5_syntax.js';

console.log("=== Q91 to Q100 ===");
n5_syntax.slice(90, 100).forEach(q => {
    console.log(`\nID: ${q.id}`);
    console.log(`Eng: ${q.english.join ? q.english.join(' ') : q.english}`);
    console.log(`Disp: ${q.display}`);
    console.log(`Choices: ${JSON.stringify(q.choices)}`);
    console.log(`Hiragana: ${q.hiragana}`);
});
