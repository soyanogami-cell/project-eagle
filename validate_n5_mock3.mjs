import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import { n5_mock_no3_pool } from './frontend/src/data/courses/jlpt_n5/mock_test_no3.js';

let errorCount = 0;
let warningCount = 0;

console.log(`🔍 Starting validation for JLPT N5 Mock Test No.3 (Total: ${n5_mock_no3_pool.length} questions)...`);

// 1. Verify total question count
if (n5_mock_no3_pool.length !== 91) {
    console.error(`❌ [Error] Total questions count is ${n5_mock_no3_pool.length}, expected exactly 91.`);
    errorCount++;
} else {
    console.log(`✅ Total question count is exactly 91.`);
}

// Count sections
let vocabCount = 0;
let grammarReadingCount = 0;
let listeningCount = 0;

const seenIds = new Set();

n5_mock_no3_pool.forEach((q, idx) => {
    const qNum = idx + 1;
    const prefix = `[Q${qNum} - ID: ${q.id || 'NO_ID'}]`;

    // 2. Check for duplicate IDs
    if (!q.id) {
        console.error(`❌ ${prefix} Missing ID.`);
        errorCount++;
    } else {
        if (seenIds.has(q.id)) {
            console.error(`❌ ${prefix} Duplicate ID detected: '${q.id}'.`);
            errorCount++;
        }
        seenIds.add(q.id);
    }

    // 3. Check section and increment counts
    if (q.examSection === 'VOCAB') {
        vocabCount++;
    } else if (q.examSection === 'GRAMMAR_READING') {
        grammarReadingCount++;
    } else if (q.examSection === 'LISTENING') {
        listeningCount++;
    } else {
        console.error(`❌ ${prefix} Invalid examSection: '${q.examSection}'.`);
        errorCount++;
    }

    // 4. Check general fields
    if (!q.type) {
        console.error(`❌ ${prefix} Missing 'type'.`);
        errorCount++;
    }
    if (!q.taskLabel) {
        console.error(`❌ ${prefix} Missing 'taskLabel'.`);
        errorCount++;
    }
    if (!q.question || typeof q.question !== 'string') {
        console.error(`❌ ${prefix} Missing or invalid 'question'.`);
        errorCount++;
    }

    // 5. Check choices and answer
    if (!q.choices || !Array.isArray(q.choices)) {
        console.error(`❌ ${prefix} Missing or invalid 'choices' array.`);
        errorCount++;
    } else {
        const expectedChoicesLength = (q.type === 'listening_express' || q.type === 'listening_reply') ? 3 : 4;
        if (q.choices.length !== expectedChoicesLength) {
            console.error(`❌ ${prefix} 'choices' length is ${q.choices.length}, expected exactly ${expectedChoicesLength} for type '${q.type}'.`);
            errorCount++;
        }

        if (!q.answer) {
            console.error(`❌ ${prefix} Missing 'answer'.`);
            errorCount++;
        } else if (!q.choices.includes(q.answer)) {
            console.error(`❌ ${prefix} Answer '${q.answer}' is not present in choices: [${q.choices.join(', ')}].`);
            errorCount++;
        }
    }

    // 6. Check explanation
    if (!q.explanation) {
        console.error(`❌ ${prefix} Missing 'explanation'.`);
        errorCount++;
    } else {
        if (!q.explanation.en || typeof q.explanation.en !== 'string' || q.explanation.en.trim() === '') {
            console.error(`❌ ${prefix} Missing or empty English explanation.`);
            errorCount++;
        }
        if (!q.explanation.ja || typeof q.explanation.ja !== 'string' || q.explanation.ja.trim() === '') {
            console.error(`❌ ${prefix} Missing or empty Japanese explanation.`);
            errorCount++;
        }
    }

    // 7. Check listening specific fields
    if (q.examSection === 'LISTENING') {
        if (!q.audioFile) {
            console.error(`❌ ${prefix} Missing 'audioFile' for listening question.`);
            errorCount++;
        } else {
            const expectedPath = `/assets/audio/n5_mock3/${q.id}.mp3`;
            if (q.audioFile !== expectedPath) {
                console.warn(`⚠️ ${prefix} audioFile path is '${q.audioFile}', expected '${expectedPath}'.`);
                warningCount++;
            }
        }

        if (!q.script || !Array.isArray(q.script) || q.script.length === 0) {
            console.error(`❌ ${prefix} Missing or empty 'script' array for listening question.`);
            errorCount++;
        } else {
            q.script.forEach((line, lineIdx) => {
                if (!line.speaker) {
                    console.error(`❌ ${prefix} script line ${lineIdx + 1} is missing 'speaker'.`);
                    errorCount++;
                }
                if (!line.text || typeof line.text !== 'string' || line.text.trim() === '') {
                    console.error(`❌ ${prefix} script line ${lineIdx + 1} is missing or has empty 'text'.`);
                    errorCount++;
                }
            });

            // Check if Question Numbering is prepended properly
            const match = q.question.match(/^(\d+)番。/);
            if (!match) {
                console.error(`❌ ${prefix} Question prompt does not start with a question number format like 'X番。'. Found: '${q.question.substring(0, 15)}...'`);
                errorCount++;
            } else {
                const qNumStr = match[1];
                const firstLine = q.script[0];
                if (firstLine && firstLine.speaker === 'ナレーター') {
                    if (!firstLine.text.startsWith(`${qNumStr}番。`)) {
                        console.error(`❌ ${prefix} First script line of narrator does not start with '${qNumStr}番。'. Found: '${firstLine.text.substring(0, 15)}...'`);
                        errorCount++;
                    }
                } else {
                    console.error(`❌ ${prefix} First script line speaker is not 'ナレーター'.`);
                    errorCount++;
                }
            }
        }
    }
});

console.log(`\n📊 Section Distribution Breakdown:`);
console.log(`- Vocabulary: ${vocabCount} (Expected: 35)`);
console.log(`- Grammar & Reading: ${grammarReadingCount} (Expected: 32)`);
console.log(`- Listening: ${listeningCount} (Expected: 24)`);

if (vocabCount !== 35) {
    console.error(`❌ [Error] Vocabulary question count is ${vocabCount}, expected exactly 35.`);
    errorCount++;
}
if (grammarReadingCount !== 32) {
    console.error(`❌ [Error] Grammar & Reading question count is ${grammarReadingCount}, expected exactly 32.`);
    errorCount++;
}
if (listeningCount !== 24) {
    console.error(`❌ [Error] Listening question count is ${listeningCount}, expected exactly 24.`);
    errorCount++;
}

console.log(`\n🏁 Validation finished:`);
if (errorCount === 0) {
    console.log(`✅ ALL CHECKS PASSED SUCCESSFULLY! (${warningCount} warnings)`);
    process.exit(0);
} else {
    console.error(`❌ FAILED WITH ${errorCount} ERRORS!`);
    process.exit(1);
}
