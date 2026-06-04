import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function listMulti() {
    const p1 = path.join(__dirname, 'frontend', 'src', 'data', 'questions_n3_syntax_1.js');
    const p2 = path.join(__dirname, 'frontend', 'src', 'data', 'questions_n3_syntax_2.js');

    const m1 = await import(`file://${p1}?update=${Date.now()}`);
    const m2 = await import(`file://${p2}?update=${Date.now()}`);
    
    const k1 = Object.keys(m1)[0];
    const k2 = Object.keys(m2)[0];
    const allQs = [...m1[k1], ...m2[k2]];

    console.log("=== Questions with Multiple Valid Answers ===");
    for (const q of allQs) {
        if (q.answers.length > 1) {
            console.log(`- ID: ${q.id}`);
            console.log(`  Display: ${q.display}`);
            console.log(`  Choices: ${JSON.stringify(q.choices)}`);
            console.log(`  Valid Answers: ${JSON.stringify(q.answers)}\n`);
        }
    }
}

listMulti();
