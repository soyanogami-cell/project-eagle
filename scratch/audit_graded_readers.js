import fs from 'fs';

const dataPath = './frontend/src/data/questions_graded_readers.js';
console.log(`Auditing compiled data pool at: ${dataPath}`);

if (!fs.existsSync(dataPath)) {
    console.error("Data file does not exist!");
    process.exit(1);
}

const content = fs.readFileSync(dataPath, 'utf8');

// Parse exports to global variables
const scriptToEval = content.replace(/export const /g, 'global.');
eval(scriptToEval);

const levels = ['n5', 'n4', 'n3', 'n2', 'n1'];
let totalErrors = 0;
let totalWarnings = 0;

levels.forEach(level => {
    const arr = global[`${level}_graded_reader`];
    if (!arr) {
        console.error(`❌ Level ${level.toUpperCase()} array is missing!`);
        totalErrors++;
        return;
    }

    console.log(`\n--- Auditing Level ${level.toUpperCase()} (${arr.length} chapters / ${arr.length / 5} stories) ---`);

    const idSet = new Set();
    
    arr.forEach((ch, idx) => {
        const prefix = `[Chapter ${idx + 1} (${ch.id || 'NO ID'})]`;
        
        // 1. Check Required Keys
        const requiredKeys = ['id', 'type', 'category', 'passage', 'pronunciation', 'question', 'answers', 'wrong_answers', 'english', 'japanese', 'explanation'];
        requiredKeys.forEach(k => {
            if (ch[k] === undefined) {
                console.error(`❌ ${prefix} Missing key: "${k}"`);
                totalErrors++;
            }
        });

        if (ch.explanation) {
            if (ch.explanation.en === undefined || ch.explanation.ja === undefined) {
                console.error(`❌ ${prefix} Malformed explanation! Must have "en" and "ja".`);
                totalErrors++;
            }
        }

        // 2. Check Answers Array Counts
        if (Array.isArray(ch.answers)) {
            if (ch.answers.length !== 1) {
                console.error(`❌ ${prefix} "answers" array must have EXACTLY 1 item. Found: ${ch.answers.length}`);
                totalErrors++;
            }
        } else {
            console.error(`❌ ${prefix} "answers" must be an array.`);
            totalErrors++;
        }

        if (Array.isArray(ch.wrong_answers)) {
            if (ch.wrong_answers.length !== 3) {
                console.error(`❌ ${prefix} "wrong_answers" array must have EXACTLY 3 items. Found: ${ch.wrong_answers.length}`);
                totalErrors++;
            }
        } else {
            console.error(`❌ ${prefix} "wrong_answers" must be an array.`);
            totalErrors++;
        }

        // 3. Check ID format and sequence
        if (ch.id) {
            if (idSet.has(ch.id)) {
                console.error(`❌ ${prefix} Duplicate ID detected: "${ch.id}"`);
                totalErrors++;
            }
            idSet.add(ch.id);

            const expectedNum = idx + 1;
            const expectedId = `gr_${level}_${String(expectedNum).padStart(2, '0')}`;
            // For N5, story ids go up to 250 (so three digits are fine, or two/three padding)
            // Let's verify standard regex format
            const match = ch.id.match(/^gr_n[1-5]_(\d+)$/);
            if (!match) {
                console.error(`❌ ${prefix} ID format is invalid! Must match gr_[level]_[number].`);
                totalErrors++;
            } else {
                const parsedNum = parseInt(match[1]);
                if (parsedNum !== expectedNum) {
                    console.error(`❌ ${prefix} ID sequence gap! Expected "${expectedId}" but got "${ch.id}"`);
                    totalErrors++;
                }
            }
        }

        // 4. Furigana Syntax Checks
        if (ch.passage) {
            // Check for Japanese full-width parentheses in furigana （ ）
            if (ch.passage.includes('（') || ch.passage.includes('）')) {
                console.warn(`⚠️ ${prefix} Contains full-width Japanese parentheses "（" or "）". Please use half-width "(" and ")".`);
                totalWarnings++;
            }
            
            // Check for empty parentheses e.g. "漢字()"
            if (ch.passage.includes('()')) {
                console.error(`❌ ${prefix} Empty parenthesized furigana detected "()" in passage.`);
                totalErrors++;
            }
        }
    });
});

console.log(`\n======================================`);
console.log(`Audit Finished.`);
console.log(`Total Errors: ${totalErrors}`);
console.log(`Total Warnings: ${totalWarnings}`);
if (totalErrors === 0) {
    console.log(`🎉 Perfect! No critical syntax or structural bugs found.`);
} else {
    console.log(`❌ Critical bugs found! Please review details above.`);
}
