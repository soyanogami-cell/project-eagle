const fs = require('fs');
const file = '/Users/soyanogami/Desktop/project-eagle/frontend/src/utils/textUtils.js';
let content = fs.readFileSync(file, 'utf8');

const newFunc = `
export const getEncyclopediaText = (q) => {
    if (!q) return "";
    if (q.display) return q.display;
    if (q.type === 'counter') return q.emoji;
    
    // Always prioritize original Japanese text regardless of 'mode'
    if (q.kanji && q.kanji.length > 0 && q.kanji[0] !== '') {
        return Array.isArray(q.kanji) ? q.kanji[0] : q.kanji;
    }
    if (q.hiragana && q.hiragana.length > 0 && q.hiragana[0] !== '') {
        return Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana;
    }
    
    // Fallback
    return Array.isArray(q.english) ? q.english[0] : q.english;
};
`;

content += newFunc;

fs.writeFileSync(file, content);
console.log('Added getEncyclopediaText');
