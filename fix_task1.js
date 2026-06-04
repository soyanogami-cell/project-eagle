const fs = require('fs');
let content = fs.readFileSync('./frontend/src/data/questions_n2_kanji_vol1.js', 'utf8');

// n2_k_003 錯覚
content = content.replace(/"english": \[\s*"optical illusion",\s*"delusion",\s*"misconception"\s*\]/, '"english": ["illusion", "delusion", "misconception"]');
content = content.replace(/"meaning_options": \[\s*"optical illusion",\s*"realization",\s*"misunderstanding",\s*"hallucination"\s*\]/, '"meaning_options": ["illusion", "realization", "misunderstanding", "hallucination"]');

// n2_k_005 頻繁
content = content.replace(/"constant"/g, '"irregular"');

fs.writeFileSync('./frontend/src/data/questions_n2_kanji_vol1.js', content);
console.log("Task 1 complete");
