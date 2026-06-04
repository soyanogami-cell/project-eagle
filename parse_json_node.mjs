import { n3_s_1 } from './frontend/src/data/questions_n3_syntax_1.js';
import { n3_s_2 } from './frontend/src/data/questions_n3_syntax_2.js';

const ST_COLORS = ['#FF5A5A', '#3296FF', '#FFAA00', '#32C864'];

function getMatchedColors(keyword, choices) {
    if (!choices || choices.length === 0) return [];
    
    // Extract pieces of the keyword split by / or 〜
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

let fails = 0;
let passes = 0;
for (const list of [n3_s_1, n3_s_2]) {
    for (const q of list) {
        if (!q.explanation) continue;
        const match = q.explanation.match(/\[([^\]]+)\]/);
        if (match) {
            const keyword = match[1];
            const colors = getMatchedColors(keyword, q.choices);
            if (colors.length === 0) {
                fails++;
                console.log(`Failed: [${keyword}] inside ${JSON.stringify(q.choices)} // ${q.english}`);
            } else {
                passes++;
            }
        }
    }
}
console.log(`Passes: ${passes}, Fails: ${fails}`);

