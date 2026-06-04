const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'frontend', 'src', 'data', 'questions_jlpt_n1.js');
let content = fs.readFileSync(file, 'utf-8');

// Fix `english: ['...', answers:` -> `english: ['...'], answers:`
content = content.replace(/(english:\s*\[.*?)',\s*answers:/g, "$1'], answers:");

// Also check for `hiragana: '...'], explanation:` that might have been broken before.
content = content.replace(/(hiragana:\s*'[^']+)\],\s*explanation:/g, "$1', explanation:");

fs.writeFileSync(file, content);
console.log('Fixed english array in n1_syntax');
