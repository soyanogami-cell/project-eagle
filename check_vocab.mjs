import fs from 'fs';

const content = fs.readFileSync('./frontend/src/data/courses/eiken_5/vocab_units.js', 'utf8');
const jsonStr = content.substring(content.indexOf('['), content.lastIndexOf(']') + 1);
const units = JSON.parse(jsonStr);

let totalWords = 0;
const wordSet = new Map();
const duplicates = [];
const suspiciousSentences = [];
const hardWords = [];

const complexKeywords = ['which', 'who', 'that', 'because', 'although', 'if', 'have been', 'had been', 'will be', 'would', 'could', 'should'];

for (const unit of units) {
    for (const item of unit.words) {
        totalWords++;
        const word = item.word.toLowerCase().trim();
        
        // 1. Check duplicates
        if (wordSet.has(word)) {
            duplicates.push(`'${word}' in Unit ${unit.unit} (already in Unit ${wordSet.get(word)})`);
        } else {
            wordSet.set(word, unit.unit);
        }
        
        // 2. Check word difficulty/length
        if (word.length > 12) {
            hardWords.push(`'${word}' (${item.meaning}) is very long for Eiken 5.`);
        }
        
        // 3. Check sentence difficulty
        const exampleLower = item.exampleEn.toLowerCase();
        for (const kw of complexKeywords) {
            // regex to match whole word
            const regex = new RegExp(`\\b${kw}\\b`);
            if (regex.test(exampleLower) && kw !== 'who' && kw !== 'what') { // who/what can be interrogatives
                suspiciousSentences.push(`'${word}': "${item.exampleEn}" (Contains complex word '${kw}')`);
                break;
            }
        }
        
        // Check for missing data
        if (!item.word || !item.meaning || !item.exampleEn || !item.exampleJa) {
            console.log(`Missing data for word: ${JSON.stringify(item)}`);
        }
    }
}

console.log(`Total words generated: ${totalWords}`);
console.log(`\n--- Duplicates (${duplicates.length}) ---`);
console.log(duplicates.slice(0, 10).join('\n') + (duplicates.length > 10 ? `\n...and ${duplicates.length - 10} more` : ''));

console.log(`\n--- Potentially Hard Words (${hardWords.length}) ---`);
console.log(hardWords.join('\n'));

console.log(`\n--- Potentially Complex Sentences (${suspiciousSentences.length}) ---`);
console.log(suspiciousSentences.slice(0, 10).join('\n') + (suspiciousSentences.length > 10 ? `\n...and ${suspiciousSentences.length - 10} more` : ''));
