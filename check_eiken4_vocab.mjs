import fs from 'fs';

const dataPath = './frontend/src/data/courses/eiken_4/vocab_units.js';
const content = fs.readFileSync(dataPath, 'utf8');

// Quick hack to extract the JSON array without executing the whole file
const jsonMatch = content.match(/export const eiken4_vocab_units = (\[[\s\S]+?\]);\n\n\/\//);
if (!jsonMatch) {
    console.error("Could not parse JSON from vocab_units.js");
    process.exit(1);
}

const units = JSON.parse(jsonMatch[1]);
const wordMap = new Map();
let duplicateCount = 0;
let validWords = 0;

units.forEach(u => {
    u.words.forEach(w => {
        const lowerWord = w.word.toLowerCase().trim();
        if (wordMap.has(lowerWord)) {
            duplicateCount++;
        } else {
            wordMap.set(lowerWord, true);
            validWords++;
        }
    });
});

console.log(`Total words: ${validWords + duplicateCount}`);
console.log(`Unique words: ${validWords}`);
console.log(`Duplicates: ${duplicateCount}`);
