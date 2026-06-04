import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import { n2_mock_no4_pool } from './frontend/src/data/courses/jlpt_n2/mock_test_no4.js';

let errorCount = 0;
let warningCount = 0;

console.log(`🔍 Starting validation for JLPT N2 Mock Test No.4 (Total: ${n2_mock_no4_pool.length} questions)...`);

// 1. Verify total question count
const expectedTotal = 107;
if (n2_mock_no4_pool.length !== expectedTotal) {
    console.error(`❌ [Error] Total questions count is ${n2_mock_no4_pool.length}, expected exactly ${expectedTotal}.`);
    errorCount++;
} else {
    console.log(`✅ Total question count is exactly ${expectedTotal}.`);
}

// Count sections
let vocabCount = 0;
let grammarCount = 0;
let readingCount = 0;
let listeningCount = 0;

const seenIds = new Set();

n2_mock_no4_pool.forEach((q, idx) => {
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
    if (q.examSection === 'VOCABULARY') {
        vocabCount++;
    } else if (q.examSection === 'GRAMMAR') {
        grammarCount++;
    } else if (q.examSection === 'READING') {
        readingCount++;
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

    // Check display/passage according to section
    if (q.examSection === 'READING') {
        if (!q.passage) {
            console.error(`❌ ${prefix} Reading question missing 'passage'.`);
            errorCount++;
        }
        if (!q.question) {
            console.error(`❌ ${prefix} Reading question missing 'question'.`);
            errorCount++;
        }
    } else if (q.examSection === 'LISTENING') {
        // Listening questions do not need 'display' or 'passage'
    } else {
        // VOCABULARY and GRAMMAR need 'display'
        if (!q.display) {
            console.error(`❌ ${prefix} Missing 'display' for VOCABULARY/GRAMMAR question.`);
            errorCount++;
        }
    }

    // 5. Check choices/options and answers according to section
    if (q.examSection === 'READING') {
        // Reading questions use answers & wrong_answers structure
        if (!q.answers || !Array.isArray(q.answers) || q.answers.length === 0) {
            console.error(`❌ ${prefix} Reading question missing or empty 'answers' array.`);
            errorCount++;
        }
        if (!q.wrong_answers || !Array.isArray(q.wrong_answers)) {
            console.error(`❌ ${prefix} Reading question missing or invalid 'wrong_answers' array.`);
            errorCount++;
        } else {
            const expectedWrongCount = 3;
            if (q.wrong_answers.length !== expectedWrongCount) {
                console.error(`❌ ${prefix} Reading question 'wrong_answers' length is ${q.wrong_answers.length}, expected exactly ${expectedWrongCount}.`);
                errorCount++;
            }
        }
    } else {
        // VOCABULARY, GRAMMAR, and LISTENING use choices or options
        const choices = q.choices || q.options;
        if (!choices || !Array.isArray(choices)) {
            console.error(`❌ ${prefix} Missing or invalid choices/options array.`);
            errorCount++;
        } else {
            const expectedChoicesLength = (q.type === 'listening_express' || q.type === 'listening_reply') ? 3 : 4;
            if (choices.length !== expectedChoicesLength) {
                console.error(`❌ ${prefix} choices length is ${choices.length}, expected exactly ${expectedChoicesLength} for type '${q.type}'.`);
                errorCount++;
            }

            // Detect correct answer
            let answerStr = null;
            if (q.answers && Array.isArray(q.answers) && q.answers.length > 0) {
                answerStr = q.answers[0];
            } else if (q.hiragana && Array.isArray(q.hiragana) && q.hiragana.length > 0) {
                answerStr = q.hiragana[0];
            } else if (q.kanji && Array.isArray(q.kanji) && q.kanji.length > 0) {
                answerStr = q.kanji[0];
            } else if (typeof q.hiragana === 'string') {
                answerStr = q.hiragana;
            } else if (typeof q.kanji === 'string') {
                answerStr = q.kanji;
            }

            if (!answerStr) {
                console.error(`❌ ${prefix} Missing correct answer identifier (answers, hiragana, or kanji).`);
                errorCount++;
            } else {
                if (!choices.includes(answerStr)) {
                    console.error(`❌ ${prefix} Answer '${answerStr}' is not present in choices: [${choices.join(', ')}].`);
                    errorCount++;
                }
            }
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
        if (!q.audioPath) {
            console.error(`❌ ${prefix} Missing 'audioPath' for listening question.`);
            errorCount++;
        } else {
            const expectedPath = `n2_mock4/${q.id}.mp3`;
            if (q.audioPath !== expectedPath) {
                console.warn(`⚠️ ${prefix} audioPath is '${q.audioPath}', expected '${expectedPath}'.`);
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
        }
    }
});

console.log(`\n📊 Section Distribution Breakdown:`);
console.log(`- Vocabulary (VOCABULARY): ${vocabCount} (Expected: 32)`);
console.log(`- Grammar (GRAMMAR): ${grammarCount} (Expected: 22)`);
console.log(`- Reading (READING): ${readingCount} (Expected: 21)`);
console.log(`- Listening (LISTENING): ${listeningCount} (Expected: 32)`);

if (vocabCount !== 32) {
    console.error(`❌ [Error] Vocabulary question count is ${vocabCount}, expected exactly 32.`);
    errorCount++;
}
if (grammarCount !== 22) {
    console.error(`❌ [Error] Grammar question count is ${grammarCount}, expected exactly 22.`);
    errorCount++;
}
if (readingCount !== 21) {
    console.error(`❌ [Error] Reading question count is ${readingCount}, expected exactly 21.`);
    errorCount++;
}
if (listeningCount !== 32) {
    console.error(`❌ [Error] Listening question count is ${listeningCount}, expected exactly 32.`);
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
