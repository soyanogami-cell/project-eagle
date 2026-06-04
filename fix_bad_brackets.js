const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'frontend', 'src', 'data', 'questions_jlpt_n1.js');
let content = fs.readFileSync(file, 'utf-8');

// Fix string fields that accidentally acquired an array closing bracket `]`

// 1. `pronunciation: '...'], ...:` -> `pronunciation: '...', ...:`
content = content.replace(/pronunciation:\s*'([^']+)'\],\s*([a-zA-Z0-9_]+):/g, "pronunciation: '$1', $2:");

// 2. `hiragana: '...'], explanation:` -> `hiragana: '...', explanation:`
// Note that sometimes hiragana is an array `hiragana: ['...']`, we ONLY want to fix the string ones.
content = content.replace(/hiragana:\s*'([^']+)'\],\s*explanation:/g, "hiragana: '$1', explanation:");

fs.writeFileSync(file, content);
console.log('Fixed bad brackets on string properties');
