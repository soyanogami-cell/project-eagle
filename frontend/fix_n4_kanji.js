const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'data', 'questions_n4_kanji.js');
let content = fs.readFileSync(filePath, 'utf-8');

// Replace string kanji with array kanji
// kanji: '親切' -> kanji: ['親切']
content = content.replace(/kanji:\s*'([^']+)'/g, "kanji: ['$1']");

// Replace string english with array english, splitting by comma
// english: 'kindness, gentle' -> english: ['kindness', 'gentle']
content = content.replace(/english:\s*'([^']+)'/g, (match, p1) => {
    const arr = p1.split(',').map(s => s.trim());
    return `english: ${JSON.stringify(arr).replace(/"/g, "'")}`;
});

fs.writeFileSync(filePath, content, 'utf-8');
console.log('Fixed n4_kanji to use arrays instead of strings.');
