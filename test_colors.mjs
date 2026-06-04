import fs from 'fs';

const ST_COLORS = ['#FF5A5A', '#3296FF', '#FFAA00', '#32C864'];

function getMatchedColors(keyword, choices) {
    if (!choices || choices.length === 0) return [];
    const parts = keyword.split(/[〜/／\s]+/).filter(Boolean);
    let matchedIndexes = new Set();
    choices.forEach((choice, index) => {
        if (!choice) return;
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

const content1 = fs.readFileSync('frontend/src/data/questions_n3_syntax_1.js', 'utf8');
const content2 = fs.readFileSync('frontend/src/data/questions_n3_syntax_2.js', 'utf8');

const regex = /"explanation":\s*"\[([^\]]+)\][^"]*",[\s\S]*?"choices":\s*\[(.*?)\]/g;
let match;
let noMatchCount = 0;
while ((match = regex.exec(content1)) !== null) {
    const keyword = match[1];
    const choicesStr = match[2];
    const choices = choicesStr.match(/"([^"]+)"/g).map(c => c.slice(1, -1));
    const colors = getMatchedColors(keyword, choices);
    if (colors.length === 0) {
        noMatchCount++;
        console.log("NO MATCH:", keyword, "| CHOICES:", choices);
    }
}
console.log("No match total for N3 Syntax 1:", noMatchCount);
