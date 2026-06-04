import fs from 'fs';
import { n3_s_1 } from './frontend/src/data/questions_n3_syntax_1.js';
import { n3_s_2 } from './frontend/src/data/questions_n3_syntax_2.js';

const normalizeStr = (s) => typeof s === 'string' ? s.replace(/\(.*?\)/g, "").replace(/（.*?）/g, "").replace(/\s+/g, "").trim() : "";

function permute(arr) {
    if (arr.length === 0) return [[]];
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        const current = arr[i];
        const remaining = arr.slice(0, i).concat(arr.slice(i + 1));
        const remainingPermutations = permute(remaining);
        for (const perm of remainingPermutations) {
            result.push([current].concat(perm));
        }
    }
    return result;
}

function rebuildDataset(dataset, filePath, varName) {
    let rebuiltCount = 0;
    
    for (const q of dataset) {
        if (!q.choices || q.choices.length !== 4) continue;
        
        let prefix = "";
        let suffix = "";
        try {
            const match = q.display.match(/^(.*?)(＿＿|★)\s*(＿＿|★)\s*(＿＿|★)\s*(＿＿|★)(.*)$/);
            if (match) {
                prefix = normalizeStr(match[1]);
                suffix = normalizeStr(match[6]);
            }
        } catch(e) {}
        
        const perms = permute(q.choices);
        const target = normalizeStr(q.audio_pronunciation);
        let foundAnswers = [];
        
        for (const p of perms) {
            const assembled = prefix + normalizeStr(p[0]) + normalizeStr(p[1]) + normalizeStr(p[2]) + normalizeStr(p[3]) + suffix;
            if (assembled === target) {
                // To avoid duplicate identical sequences (if choices have duplicate strings)
                const asStr = JSON.stringify(p);
                if (!foundAnswers.some(fa => JSON.stringify(fa) === asStr)) {
                    foundAnswers.push(p);
                }
            }
        }
        
        if (foundAnswers.length > 0) {
            // Overwrite cleanly
            q.answers = foundAnswers;
            rebuiltCount++;
        } else {
            // Fallback to hiragana comparison if audio fails?
            const targetHiragana = normalizeStr(q.hiragana);
            for (const p of perms) {
               // Comparing kanji choices with hiragana is tricky without a mapping, but we can't easily do it.
               // Let's just log if it completely failed.
            }
            console.error(`ERROR: No permutations matched audio_pronunciation for ${q.id}!`);
        }
    }
    
    if (rebuiltCount > 0) {
        // preserve the export string correctly
        const out = `export const ${varName} = ${JSON.stringify(dataset, null, 4)};\n`;
        fs.writeFileSync(filePath, out, 'utf-8');
        console.log(`Rebuilt ${rebuiltCount} arrays in ${filePath}`);
    }
}

rebuildDataset(n3_s_1, './frontend/src/data/questions_n3_syntax_1.js', 'n3_s_1');
rebuildDataset(n3_s_2, './frontend/src/data/questions_n3_syntax_2.js', 'n3_s_2');
