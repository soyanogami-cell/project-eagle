import fs from 'fs';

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

let content = fs.readFileSync('frontend/src/data/questions_n3_syntax_1.js', 'utf8');

// The file contents: export const n3_s_1 = [ { ... }, { ... } ];
// Evaluate the JS array directly
const mod = {};
// Quick eval hack since it's ES module syntax
const jsCode = content.replace(/export const (n3_s_\w+)/g, 'mod.$1');
eval(jsCode);

let total = 0;
let matched = 0;

for (const key in mod) {
    const list = mod[key];
    for (const q of list) {
        if (!q.explanation) continue;
        const match = q.explanation.match(/\[([^\]]+)\]/);
        if (match) {
            total++;
            const keyword = match[1];
            const colors = getMatchedColors(keyword, q.choices);
            if (colors.length > 0) {
                matched++;
            } else {
                console.log("NO MATCH -> keyword: " + keyword + " | choices: " + JSON.stringify(q.choices));
            }
        }
    }
}
console.log(`Matched ${matched} out of ${total}`);

