import fs from 'fs';

const p = './frontend/src/data/questions_n3_grammar_v1_followup.js';
let content = fs.readFileSync(p, 'utf8');

const newData = fs.readFileSync('/tmp/v1_followups_part2.js', 'utf8');

content = content.replace(/\n\];?\n?$/, ',\n' + newData + '\n];\n');

fs.writeFileSync(p, content, 'utf8');
console.log('Appended 20 Followups (Part 2) successfully.');
