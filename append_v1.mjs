import fs from 'fs';

const p = './frontend/src/data/questions_n3_grammar_v1.js';
let content = fs.readFileSync(p, 'utf8');

const newData = fs.readFileSync('/tmp/v1_q021_q035.js', 'utf8');

// replace "];" at the end with ",\n" + newData + "\n];"
content = content.replace(/\n\];?\n?$/, ',\n' + newData + '\n];\n');

fs.writeFileSync(p, content, 'utf8');
console.log('Appended successfully.');
