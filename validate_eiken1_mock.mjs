import { eiken1_mock1_vocab } from './frontend/src/data/courses/eiken_1/mock1_vocab.js';
import { eiken1_mock1_grammar_reading } from './frontend/src/data/courses/eiken_1/mock1_grammar_reading.js';
import { eiken1_mock1_listening } from './frontend/src/data/courses/eiken_1/mock1_listening.js';

let errorCount = 0;
let warningCount = 0;
const seenIds = new Set();

function validateQuestion(q, idx, sectionName) {
    // 1. Check ID uniqueness
    if (!q.id) {
        console.error(`❌ [${sectionName}] Index ${idx} is missing an 'id'.`);
        errorCount++;
    } else if (seenIds.has(q.id)) {
        console.error(`❌ [${sectionName}] Duplicate 'id' detected: ${q.id}`);
        errorCount++;
    } else {
        seenIds.add(q.id);
    }

    // 2. Check examSection
    if (!q.examSection) {
        console.error(`❌ [${sectionName}] ID ${q.id} is missing 'examSection'.`);
        errorCount++;
    }

    // 3. Check taskLabel
    if (!q.taskLabel) {
        console.error(`❌ [${sectionName}] ID ${q.id} is missing 'taskLabel'.`);
        errorCount++;
    }

    // 4. Check question text
    if (!q.question || q.question.trim() === '') {
        console.error(`❌ [${sectionName}] ID ${q.id} has an empty 'question'.`);
        errorCount++;
    }

    // 5. Check options length (must be exactly 4)
    if (!q.options || q.options.length !== 4) {
        console.error(`❌ [${sectionName}] ID ${q.id} must have exactly 4 options. Found: ${q.options ? q.options.length : 0}`);
        errorCount++;
    }

    // 6. Check correct answer existence in options
    if (!q.correct) {
        console.error(`❌ [${sectionName}] ID ${q.id} is missing a 'correct' answer.`);
        errorCount++;
    } else if (q.options && !q.options.includes(q.correct)) {
        console.error(`❌ [${sectionName}] ID ${q.id}: correct answer '${q.correct}' is not found in options: [${q.options.join(', ')}]`);
        errorCount++;
    }

    // 7. Check explanation
    if (!q.explanation || q.explanation.trim() === '') {
        console.error(`❌ [${sectionName}] ID ${q.id} is missing an 'explanation'.`);
        errorCount++;
    }

    // 8. Check hint
    if (!q.hint || q.hint.trim() === '') {
        console.warn(`⚠️ [${sectionName}] ID ${q.id} is missing a 'hint'.`);
        warningCount++;
    }
}

console.log('🏁 Starting Eiken Grade 1 Mock Exam Validation...');

// --- Validate Vocab (25 questions) ---
console.log('\n--- Checking Vocab Questions (大問1) ---');
eiken1_mock1_vocab.forEach((q, idx) => {
    validateQuestion(q, idx, 'VOCAB');
    if (q.type !== 'word') {
        console.error(`❌ [VOCAB] ID ${q.id} type should be 'word'. Found: ${q.type}`);
        errorCount++;
    }
});

// --- Validate Reading (16 questions) ---
console.log('\n--- Checking Reading Questions (大問2・3) ---');
eiken1_mock1_grammar_reading.forEach((q, idx) => {
    validateQuestion(q, idx, 'READING');
    if (!q.passage || q.passage.trim() === '') {
        console.error(`❌ [READING] ID ${q.id} is missing 'passage' text.`);
        errorCount++;
    }
    if (!q.passage_id) {
        console.error(`❌ [READING] ID ${q.id} is missing 'passage_id'.`);
        errorCount++;
    }
    if (q.passage_order === undefined) {
        console.error(`❌ [READING] ID ${q.id} is missing 'passage_order'.`);
        errorCount++;
    }
});

// --- Validate Listening (27 questions) ---
console.log('\n--- Checking Listening Questions (第1〜4部) ---');
eiken1_mock1_listening.forEach((q, idx) => {
    validateQuestion(q, idx, 'LISTENING');
    if (!q.audioFile || q.audioFile.trim() === '') {
        console.error(`❌ [LISTENING] ID ${q.id} is missing 'audioFile'.`);
        errorCount++;
    }
    if (!q.audioText || q.audioText.trim() === '') {
        console.error(`❌ [LISTENING] ID ${q.id} is missing 'audioText'.`);
        errorCount++;
    }
    if (!q.script || q.script.length === 0) {
        console.error(`❌ [LISTENING] ID ${q.id} is missing 'script' array.`);
        errorCount++;
    }
});

// --- Summary stats ---
const totalQuestions = eiken1_mock1_vocab.length + eiken1_mock1_grammar_reading.length + eiken1_mock1_listening.length;
console.log('\n=========================================');
console.log(`📊 Total questions validated: ${totalQuestions}`);
console.log(`   - Vocab: ${eiken1_mock1_vocab.length} (Expected: 25)`);
console.log(`   - Reading: ${eiken1_mock1_grammar_reading.length} (Expected: 16)`);
console.log(`   - Listening: ${eiken1_mock1_listening.length} (Expected: 27)`);
console.log(`❌ Errors: ${errorCount}`);
console.log(`⚠️ Warnings: ${warningCount}`);
console.log('=========================================');

if (totalQuestions !== 68) {
    console.error(`❌ ERROR: Eiken 1 Mock Exam must have exactly 68 questions! Current total: ${totalQuestions}`);
    errorCount++;
}

if (errorCount === 0) {
    console.log('✨ All Eiken Grade 1 mock test data files are 100% syntactically and structurally correct! Brilliant work!');
} else {
    console.error(`🚨 Validation failed with ${errorCount} errors. Please fix all errors before running audio generator or deploying.`);
    process.exit(1);
}
