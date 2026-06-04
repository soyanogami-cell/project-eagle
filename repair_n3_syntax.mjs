import fs from 'fs';
import { n3_s_1 } from './frontend/src/data/questions_n3_syntax_1.js';
import { n3_s_2 } from './frontend/src/data/questions_n3_syntax_2.js';

function repairDataset(dataset, filePath, varName) {
    let repairedCount = 0;
    for (const q of dataset) {
        if (!q.answers || q.answers.length === 0) {
            // Replace with choices
            q.answers = [[...q.choices]];
            repairedCount++;
        } else {
            // If the first answers array has length < 4, it means it's a legacy star-slot answer like [["せざる"]]
            // We must replace it with [q.choices] because choices was the canonical correct sequence!
            if (Array.isArray(q.answers[0]) && q.answers[0].length < (q.choices.length || 4)) {
                q.answers = [[...q.choices]];
                repairedCount++;
            } else if (typeof q.answers[0] === 'string') {
                // If it's a 1D array from old legacy
                if (q.answers.length < (q.choices.length || 4)) {
                   q.answers = [[...q.choices]];
                   repairedCount++;
                } else {
                   q.answers = [[...q.answers]];
                   repairedCount++;
                }
            }
        }
    }
    
    if (repairedCount > 0) {
        // preserve the export string correctly
        const out = `export const ${varName} = ${JSON.stringify(dataset, null, 4)};\n`;
        fs.writeFileSync(filePath, out, 'utf-8');
        console.log(`Repaired ${repairedCount} entries in ${filePath}`);
    } else {
        console.log(`No repairs needed for ${filePath}`);
    }
}

repairDataset(n3_s_1, './frontend/src/data/questions_n3_syntax_1.js', 'n3_s_1');
repairDataset(n3_s_2, './frontend/src/data/questions_n3_syntax_2.js', 'n3_s_2');
