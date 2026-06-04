import fs from 'fs';

const p = './frontend/src/data/questions_n3_grammar_v2.js';
let content = fs.readFileSync(p, 'utf8');

const newData = fs.readFileSync('/tmp/v2_q036_q050.js', 'utf8');

content = content.replace(/\n\];?\n?$/, ',\n' + newData + '\n];\n');

fs.writeFileSync(p, content, 'utf8');
console.log('Appended Q036-Q050 Base to Vol.2 successfully.');
