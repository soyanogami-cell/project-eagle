import fs from 'fs';
import { n3_s_1 } from './frontend/src/data/questions_n3_syntax_1.js';
import { n3_s_2 } from './frontend/src/data/questions_n3_syntax_2.js';

function fixDataset(dataset, filePath, varName) {
    let fixedAny = false;
    for (const q of dataset) {
        if (q.answers && Array.isArray(q.answers)) {
            // Check if it's a 1D array of strings
            if (q.answers.length > 0 && typeof q.answers[0] === 'string') {
                q.answers = [q.answers];
                fixedAny = true;
            }
        }
    }
    
    if (fixedAny) {
        const out = `export const ${varName} = ${JSON.stringify(dataset, null, 4)};\n`;
        fs.writeFileSync(filePath, out, 'utf-8');
        console.log(`Fixed ${filePath}`);
    } else {
        console.log(`No fixes needed for ${filePath}`);
    }
}

fixDataset(n3_s_1, './frontend/src/data/questions_n3_syntax_1.js', 'n3_s_1');
fixDataset(n3_s_2, './frontend/src/data/questions_n3_syntax_2.js', 'n3_s_2');
