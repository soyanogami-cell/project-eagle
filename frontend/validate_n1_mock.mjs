import { n1_mock_no1_pool } from './src/data/courses/jlpt_n1/mock_test_no1.js';
import { n1_mock_no2_pool } from './src/data/courses/jlpt_n1/mock_test_no2.js';
import { n1_mock_no3_pool } from './src/data/courses/jlpt_n1/mock_test_no3.js';


const validatePool = (pool, label) => {
    console.log(`Starting validation for ${label} (Total: ${pool.length} questions)...`);
    
    let errors = 0;
    let warnings = 0;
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
        
        // Check for options/choices for multiple-choice questions
        const isMultipleChoice = ['grammar_distinction', 'kanji', 'kanji_reading', 'reading', 'listening', 'particle', 'context_vocab', 'syntax'].includes(q.type);
        if (isMultipleChoice) {
            const opts = q.options || q.choices || q.reading_options || q.meaning_options || (q.answers && q.wrong_answers ? [...q.answers, ...q.wrong_answers] : null);
            if (!opts || !Array.isArray(opts) || opts.length < 3) {
                console.error(`[Error] ${q.id} (${q.type}): Missing or too few options/choices (Length: ${opts ? opts.length : 'none'})`);
                errors++;
            } else {
                // Check for duplicate options
                const uniqueOpts = new Set(opts);
                if (uniqueOpts.size !== opts.length) {
                    console.error(`[Error] ${q.id}: Contains duplicate options:`, opts);
                    errors++;
                }
            }
        }
        
        // Missing Question text
        if (!q.japanese && !q.english && !q.kanji && !q.question && !q.display && !q.passage) {
             console.error(`[Error] ${q.id}: Has no displayable question text/passage (japanese/english/kanji/question/display/passage).`);
             errors++;
        }
        
        // Listening questions need audio
        if (q.type === 'listening' && !q.audio) {
             console.error(`[Error] ${q.id}: Listening question missing audio path.`);
             errors++;
        }
    });
    
    if (errors === 0) {
        console.log(`✅ ${label} Passed! 0 critical errors found in ${pool.length} questions.`);
    } else {
        console.log(`❌ ${label} Failed with ${errors} errors.`);
    }
    console.log('');
};

validatePool(n1_mock_no1_pool, 'N1 Mock Exam No. 1');
validatePool(n1_mock_no2_pool, 'N1 Mock Exam No. 2');
validatePool(n1_mock_no3_pool, 'N1 Mock Exam No. 3');


