import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function check() {
    const p1 = path.join(__dirname, 'frontend', 'src', 'data', 'questions_n3_syntax_1.js');
    const p2 = path.join(__dirname, 'frontend', 'src', 'data', 'questions_n3_syntax_2.js');

    const m1 = await import(`file://${p1}`);
    const m2 = await import(`file://${p2}`);
    
    const k1 = Object.keys(m1)[0];
    const k2 = Object.keys(m2)[0];
    const allQuestions = [...m1[k1], ...m2[k2]];

    console.log(`🔍 Checking ${allQuestions.length} Ruby questions for Logic Consistency...`);
    let errors = 0;

    for (const q of allQuestions) {
        // Evaluate answers vs choices
        for (const ans of q.answers) {
            if (!q.choices.includes(ans)) {
                console.error(`❌ BAD RUBY MISMATCH in ID: ${q.id}`);
                console.error(`   Choice array: ${JSON.stringify(q.choices)}`);
                console.error(`   Answer missing: ${ans}`);
                errors++;
            }
        }

        // Verify the number of slots in 'display' matches exactly the length of 'choices'
        const parts = q.display.split(' ');
        let blanksCount = 0;
        for (const p of parts) {
            if (p === '＿＿' || p === '★') blanksCount++;
        }
        if (blanksCount !== q.choices.length) {
            console.error(`❌ STRUCTURE ERROR in ID: ${q.id}. Slots: ${blanksCount}, Choices: ${q.choices.length}`);
            errors++;
        }
    }
    
    if (errors === 0) {
        console.log(`✅ PERFECT INTGRITY! All choices match answers exactly and slots are correct.`);
    } else {
        console.error(`⚠️ Found ${errors} critical data structural errors!`);
    }
}

check();
