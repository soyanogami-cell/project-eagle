import { n4_mock2_vocab } from './src/data/courses/jlpt_n4/mock2_vocab.js';
import { n4_mock2_grammar_reading } from './src/data/courses/jlpt_n4/mock2_grammar_reading.js';
import { n4_mock2_listening } from './src/data/courses/jlpt_n4/mock2_listening.js';

const n4_mock_no2_pool = [
    ...n4_mock2_vocab,
    ...n4_mock2_grammar_reading,
    ...n4_mock2_listening
];

const validatePool = (pool) => {
    console.log(`Starting validation for N4 Mock Exam No.2 (Total: ${pool.length} questions)...`);
    
    let errors = 0;
    let warnings = 0;
    const ids = new Set();
    
    pool.forEach((q, index) => {
        if (!q.id) {
            console.error(`[Error] Question at index ${index} is missing an ID.`);
            errors++;
            return;
        }
        
        if (ids.has(q.id)) {
            console.error(`[Error] Duplicate ID found: ${q.id}`);
            errors++;
        }
        ids.add(q.id);
        
        // Check examSection and taskLabel
        if (!q.examSection) {
            console.error(`[Error] ${q.id}: Missing examSection.`);
            errors++;
        }
        if (!q.taskLabel) {
            console.error(`[Error] ${q.id}: Missing taskLabel.`);
            errors++;
        }
        
        // Choices / Options validation
        const opts = q.choices || q.options || q.answers;
        if (!opts || !Array.isArray(opts) || opts.length < 3) {
            console.error(`[Error] ${q.id}: Missing or too few options/choices (Length: ${opts ? opts.length : 'none'})`);
            errors++;
        } else {
            // Check for duplicates
            const uniqueOpts = new Set(opts);
            if (uniqueOpts.size !== opts.length) {
                console.error(`[Error] ${q.id}: Contains duplicate options:`, opts);
                errors++;
            }
            
            // Check if correct answer is present
            const ans = q.answer || q.correct || q.correctAnswer;
            if (!ans) {
                console.error(`[Error] ${q.id}: Missing correct answer declaration.`);
                errors++;
            } else {
                // If it is in the choices
                const cleanAns = typeof ans === 'string' ? ans.trim() : ans;
                const cleanOpts = opts.map(o => typeof o === 'string' ? o.trim() : o);
                if (!cleanOpts.includes(cleanAns)) {
                    // Check if choices start with a number like "1. answer"
                    const matchesNumberPrefix = cleanOpts.some(o => {
                        const striped = o.replace(/^\d+\.\s*/, '');
                        return striped === cleanAns;
                    });
                    if (!matchesNumberPrefix) {
                        console.warn(`[Warning] ${q.id}: Correct answer '${cleanAns}' is not in options list:`, cleanOpts);
                        warnings++;
                    }
                }
            }
        }
        
        // Question text
        if (!q.question && !q.display && !q.passage && q.type !== 'listening') {
            console.error(`[Error] ${q.id}: Missing displayable question/passage text.`);
            errors++;
        }
        
        // Explanations
        if (!q.explanation || !q.explanation.en || !q.explanation.ja) {
            console.warn(`[Warning] ${q.id}: Missing complete bilingual explanation.`);
            warnings++;
        }
        
        // Special checks for specific types
        if (q.type === 'syntax') {
            if (!q.correctOrder || !Array.isArray(q.correctOrder) || q.correctOrder.length !== 4) {
                console.error(`[Error] ${q.id}: Syntax question missing correctOrder array of length 4.`);
                errors++;
            }
            if (!q.answers || q.answers.length !== 4) {
                console.error(`[Error] ${q.id}: Syntax question missing 'answers' array of length 4.`);
                errors++;
            }
        }
        
        if (q.type === 'listening') {
            if (!q.audioPath) {
                console.error(`[Error] ${q.id}: Listening question missing audioPath.`);
                errors++;
            }
            if (!q.script || !Array.isArray(q.script) || q.script.length === 0) {
                console.error(`[Error] ${q.id}: Listening question missing or empty script.`);
                errors++;
            }
        }
    });
    
    console.log(`\n==================================================`);
    if (errors === 0) {
        console.log(`✅ Validation Passed! 0 critical errors (${warnings} warnings) found in ${pool.length} questions.`);
    } else {
        console.log(`❌ Validation Failed with ${errors} critical errors and ${warnings} warnings.`);
    }
    console.log(`==================================================\n`);
    
    return errors === 0;
};

validatePool(n4_mock_no2_pool);
