import fs from 'fs';

const pattern = /"explanation":\s*"\[([^[\]]+)\][^"]*",[\s\S]*?"choices":\s*\[\s*"([^"]+)",\s*"([^"]+)",\s*"([^"]+)",\s*"([^"]+)"\s*\]/g;
const content = fs.readFileSync('frontend/src/data/questions_n3_syntax_1.js', 'utf8');

const ST_COLORS = ['#FF5A5A', '#3296FF', '#FFAA00', '#32C864'];

function getMatchedColors(keyword, choices) {
    const parts = keyword.split(/[〜/／\s]+/).filter(Boolean);
    let matchedIndexes = new Set();
    choices.forEach((choice, index) => {
        const rawChoice = choice.replace(/\([^)]+\)/g, '').replace(/[、。]/g, '');
        const readingChoice = choice.replace(/([一-龯]+)\(([^)]+)\)/g, "$2").replace(/[、。]/g, '');
        
        parts.forEach(part => {
             if (part.length === 1) {
                 if (rawChoice === part || readingChoice === part || rawChoice.endsWith(part) || readingChoice.endsWith(part)) {
                     matchedIndexes.add(index);
                 }
             } else {
                 if (rawChoice.includes(part) || readingChoice.includes(part) || part.includes(rawChoice) || part.includes(readingChoice)) {
                     matchedIndexes.add(index);
                 }
             }
        });
    });
    return Array.from(matchedIndexes)
        .sort((a, b) => a - b)
        .map(idx => ST_COLORS[idx % ST_COLORS.length]);
}

let match;
let noMatch = 0;
let matchCount = 0;
while ((match = pattern.exec(content)) !== null) {
     const keyword = match[1];
     const choices = [match[2], match[3], match[4], match[5]];
     const colors = getMatchedColors(keyword, choices);
     if (colors.length === 0) {
         noMatch++;
         console.log("FAIL: ", keyword, " IN ", choices);
     } else {
         matchCount++;
     }
}
console.log(`Matched: ${matchCount}, Failed: ${noMatch}`);
