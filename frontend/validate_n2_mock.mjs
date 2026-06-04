import { n2_mock_no1_pool } from './src/data/courses/jlpt_n2/mock_test_no1.js';
import { n2_mock_no4_pool } from './src/data/courses/jlpt_n2/mock_test_no4.js';
// import { getTargetText } from './src/utils/textUtils.js'; // Might fail if it imports React, let's just write our own check.

// We will use a simplified validation since we can't easily import React-dependent textUtils
const validatePool = (pool) => {
    console.log(`Starting validation for N2 Mock Exam (Total: ${pool.length} questions)...`);
    
    let errors = 0;
    const ids = new Set();
    
    pool.forEach((q, index) => {
        if (!q.id) {
            console.error(`[Error] Question at index ${index} is missing an ID.`);
            errors++;
        } else {
            if (ids.has(q.id)) {
                console.error(`[Error] Duplicate ID found: ${q.id}`);
                errors++;
            }
            ids.add(q.id);
        }
        
        // 1. Check for options/choices for multiple-choice questions
        const isMultipleChoice = ['grammar_distinction', 'kanji', 'kanji_reading', 'listening', 'listening_task', 'listening_point', 'listening_summary', 'listening_reply', 'listening_integrate', 'particle', 'context_vocab', 'syntax'].includes(q.type);
        // Reading questions use 'answers' and 'wrong_answers' which are dynamically merged into choices.
        const isReading = q.type === 'reading';
        
        if (isMultipleChoice || isReading) {
            const opts = q.options || q.choices || (isReading && q.answers && q.wrong_answers ? [...q.answers, ...q.wrong_answers] : null);
            if (!opts || !Array.isArray(opts) || opts.length < 3) {
                console.error(`[Error] ${q.id}: Missing or too few options/choices (Length: ${opts ? opts.length : 'none'})`);
                errors++;
            } else {
                // Check for duplicate options
                const uniqueOpts = new Set(opts);
                if (uniqueOpts.size !== opts.length) {
                    console.error(`[Error] ${q.id}: Contains duplicate options:`, opts);
                    errors++;
                }
                
                // Check if the correct answer is in the options (if statically defined)
                let correctAns = q.correct || q.correctAnswer || (Array.isArray(q.answers) ? q.answers[0] : q.answers);
                if (!correctAns && q.type === 'kanji_reading') correctAns = Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana;
                if (!correctAns && q.type === 'kanji' && q.mode === 'JP_TO_EN') correctAns = Array.isArray(q.english) ? q.english[0] : q.english;
                if (!correctAns && q.type === 'kanji' && q.mode === 'EN_TO_JP') correctAns = Array.isArray(q.kanji) ? q.kanji[0] : q.kanji;
                
                if (correctAns && typeof correctAns === 'string') {
                     // Sometimes correctAnswer is an index or exact match
                     if (!opts.includes(correctAns)) {
                         // Check if any option includes it (sometimes furigana ruins exact match)
                         const hasMatch = opts.some(o => o.includes(correctAns) || correctAns.includes(o));
                         if (!hasMatch) {
                             console.warn(`[Warning] ${q.id}: Correct answer '${correctAns}' might not be in options! Options:`, opts);
                         }
                     }
                 }
            }
        }
        
        // 2. Missing Question text
        if (!q.japanese && !q.english && !q.kanji && !q.question && !q.display && !q.passage && !q.tts && !q.script) {
             console.error(`[Error] ${q.id}: Has no displayable question text (japanese/english/kanji/question/display).`);
             errors++;
        }
        
        // 3. Listening questions need audio
        const isListening = ['listening', 'listening_task', 'listening_point', 'listening_summary', 'listening_reply', 'listening_integrate'].includes(q.type);
        if (isListening && !q.audio && !q.audioPath) {
             console.error(`[Error] ${q.id}: Listening question missing audio path.`);
             errors++;
        }
    });
    
    if (errors === 0) {
        console.log(`✅ Validation Passed! 0 critical errors found in ${pool.length} questions.`);
        return true;
    } else {
        console.log(`❌ Validation Failed with ${errors} errors.`);
        return false;
    }
};

console.log("=== VALIDATING MOCK NO 1 ===");
const res1 = validatePool(n2_mock_no1_pool);

console.log("\n=== VALIDATING MOCK NO 4 ===");
const res4 = validatePool(n2_mock_no4_pool);

// Mock No.4 is the primary focus and should not contain critical errors
if (!res4) {
    console.error("\n❌ Primary validation failed for Mock No.4! Aborting deployment.");
    process.exit(1);
} else {
    console.log("\n🎉 Primary validation passed! Safe to deploy.");
}
