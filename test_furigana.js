import fs from 'fs';
import { n3_reading_long } from './frontend/src/data/questions_n3_reading_long.js';
import { n3_reading_info } from './frontend/src/data/questions_n3_reading_info.js';

const toHira = (str) => {
    return str.replace(/[\u30a1-\u30f6]/g, function(match) {
        var chr = match.charCodeAt(0) - 0x60;
        return String.fromCharCode(chr);
    });
};

function check(item) {
    let pStr = item.passage || '';
    let kStr = item.pronunciation || '';
    
    if (!kStr && pStr) {
        console.log(`[NO PRONUNCIATION AT ALL] ID: ${item.id}`);
        return;
    }
    
    // Exact tokenization logic from QuizView / textUtils
    const pWords = pStr.split(/([。、！？!?\n\s]+)/).filter(Boolean);
    const kWords = kStr.split(/([。、！？!?\n\s]+)/).filter(Boolean);
    
    if (pWords.length !== kWords.length) {
        console.log(`[MISMATCH LENGTH] ID: ${item.id} -> P:${pWords.length} vs K:${kWords.length}`);
        return;
    }
    
    for (let i = 0; i < pWords.length; i++) {
        const bWord = pWords[i];
        const kWord = kWords[i];
        
        if (bWord === kWord) continue;
        if (bWord.includes(kWord)) continue;
        if (!/[\u4e00-\u9faf\u3005]/.test(bWord)) continue;
        
        try {
            const escapeRegExp = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const nonKanjiParts = bWord.split(/[\u4e00-\u9faf\u3005]+/);
            const kanjiParts = bWord.match(/[\u4e00-\u9faf\u3005]+/g);
            if (kanjiParts && nonKanjiParts.length === kanjiParts.length + 1) {
                const regexStr = '^' + nonKanjiParts.map(p => escapeRegExp(toHira(p))).join('(.+?)') + '$';
                const match = toHira(kWord).match(new RegExp(regexStr));
                if (!match) {
                    console.log(`[REGEX FAIL] ID: ${item.id} -> "${bWord}" vs "${kWord}" (regex: ${regexStr})`);
                }
            }
        } catch(e) {}
    }
}

console.log('--- LONG ---');
n3_reading_long.forEach(check);
console.log('--- INFO ---');
n3_reading_info.forEach(check);

