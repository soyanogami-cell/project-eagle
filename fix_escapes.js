const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'frontend', 'src', 'data', 'questions_jlpt_n1.js');
let content = fs.readFileSync(file, 'utf-8');

// Replace all instances of `\\'` with `\'` to properly escape single quotes in JS string literals
content = content.replace(/\\\\'/g, "\\'");

fs.writeFileSync(file, content);
console.log('Fixed escape characters in string literals');
