const fs = require('fs');
const path = require('path');

const filePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/jlpt_n2/mock_test_no3.js';

if (!fs.existsSync(filePath)) {
    console.error('File not found:', filePath);
    process.exit(1);
}

let content = fs.readFileSync(filePath, 'utf8');
content = content.replace('export const n2_mock_no3_pool =', '');
content = content.replace(/;\s*$/, '');

let pool;
try {
    pool = eval(content);
} catch (e) {
    console.error('Failed to parse JS content:', e);
    process.exit(1);
}

console.log(`Checking ${pool.length} questions...\n`);

let errors = 0;
let warnings = 0;

const idSet = new Set();

pool.forEach((q, index) => {
    const loc = `Index ${index} (ID: ${q.id || 'MISSING'})`;
    
    // 1. Basic properties
    if (!q.id) {
        console.error(`[ERROR] ${loc}: Missing 'id'`);
        errors++;
    } else {
        if (idSet.has(q.id)) {
            console.error(`[ERROR] ${loc}: Duplicate ID '${q.id}'`);
            errors++;
        }
        idSet.add(q.id);
    }
    
    if (!q.type) {
        console.error(`[ERROR] ${loc}: Missing 'type'`);
        errors++;
    }
    
    if (!q.examSection) {
        console.error(`[ERROR] ${loc}: Missing 'examSection'`);
        errors++;
    }
    
    // 2. Options and answers based on type
    const isReading = q.examSection === 'READING' || q.type === 'reading';
    
    if (isReading) {
        // Reading questions should have 'answers' and 'wrong_answers'
        if (!q.answers || !Array.isArray(q.answers) || q.answers.length === 0) {
            console.error(`[ERROR] ${loc}: Reading question missing 'answers' array`);
            errors++;
        }
        if (!q.wrong_answers || !Array.isArray(q.wrong_answers)) {
            console.error(`[ERROR] ${loc}: Reading question missing 'wrong_answers' array`);
            errors++;
        } else {
            if (q.wrong_answers.length !== 3) {
                console.error(`[ERROR] ${loc}: Reading question expected exactly 3 'wrong_answers', got ${q.wrong_answers.length}`);
                errors++;
            }
            
            // Check for duplicates in wrong_answers
            const uniqueWrongs = new Set(q.wrong_answers);
            if (uniqueWrongs.size !== q.wrong_answers.length) {
                console.error(`[ERROR] ${loc}: Duplicate wrong_answers found: [${q.wrong_answers.join(', ')}]`);
                errors++;
            }
            
            // Check if correct answer is in wrong_answers
            if (q.answers && q.wrong_answers.includes(q.answers[0])) {
                console.error(`[ERROR] ${loc}: Correct answer '${q.answers[0]}' is also in 'wrong_answers'`);
                errors++;
            }
        }
    } else {
        // Non-reading questions: should have 'options' or 'choices'
        const options = q.options || q.choices;
        
        if (!options) {
            console.error(`[ERROR] ${loc}: Missing both 'options' and 'choices'`);
            errors++;
        } else if (!Array.isArray(options)) {
            console.error(`[ERROR] ${loc}: 'options' or 'choices' is not an array`);
            errors++;
        } else {
            // Check for duplicates in options
            const uniqueOpts = new Set(options);
            if (uniqueOpts.size !== options.length) {
                console.error(`[ERROR] ${loc}: Duplicate options found: [${options.join(', ')}]`);
                errors++;
            }
            
            // Ensure options have exactly 4 items (except listening might vary but usually 4 or 3)
            if (options.length !== 4 && q.examSection !== 'LISTENING') {
                console.warn(`[WARNING] ${loc}: Non-listening question has ${options.length} options (expected 4): [${options.join(', ')}]`);
                warnings++;
            }
        }
        
        // Check answers
        let correctAnswers = [];
        if (q.type === 'kanji') {
            // Kanji spelling: correct answer is inside 'kanji' array (e.g. q.kanji = ["雇う"])
            if (!q.kanji || !Array.isArray(q.kanji) || q.kanji.length === 0) {
                console.error(`[ERROR] ${loc}: Kanji spelling question missing 'kanji' array`);
                errors++;
            } else {
                correctAnswers = q.kanji;
            }
        } else {
            // General question: correct answer is q.answers (array) or q.hiragana (array) or q.choices[0] (or similar)
            const answers = q.answers || q.hiragana;
            if (!answers) {
                console.error(`[ERROR] ${loc}: Missing answers/hiragana`);
                errors++;
            } else {
                correctAnswers = Array.isArray(answers) ? answers : [answers];
            }
        }
        
        if (options && correctAnswers.length > 0) {
            correctAnswers.forEach(ans => {
                if (!options.includes(ans)) {
                    console.error(`[ERROR] ${loc}: Answer '${ans}' is not in options list [${options.join(', ')}]`);
                    errors++;
                }
            });
        }
    }
    
    // 3. Explanations
    if (!q.explanation) {
        console.error(`[ERROR] ${loc}: Missing 'explanation'`);
        errors++;
    } else {
        if (!q.explanation.en || q.explanation.en.trim() === '') {
            console.error(`[ERROR] ${loc}: Missing or empty English explanation`);
            errors++;
        }
        if (!q.explanation.ja || q.explanation.ja.trim() === '') {
            console.error(`[ERROR] ${loc}: Missing or empty Japanese explanation`);
            errors++;
        }
    }
    
    // 4. Texts
    if (isReading) {
        if (!q.passage || q.passage.trim() === '') {
            console.error(`[ERROR] ${loc}: Reading question has empty or missing 'passage'`);
            errors++;
        }
    }
    
    // 5. English translation
    if (!q.english || q.english.trim() === '') {
        console.warn(`[WARNING] ${loc}: Missing or empty 'english' translation of question`);
        warnings++;
    }
});

console.log(`\nValidation complete.`);
console.log(`Total Errors: ${errors}`);
console.log(`Total Warnings: ${warnings}`);
if (errors > 0) {
    process.exit(1);
} else {
    process.exit(0);
}
