require('@babel/register')({
    presets: ['@babel/preset-env', ['@babel/preset-react', { runtime: 'automatic' }]],
    extensions: ['.js', '.jsx', '.mjs']
});

const { n2_mock_no1_pool } = require('./src/data/courses/jlpt_n2/mock_test_no1.js');

const checkBadQuestions = (pool) => {
    let badQuestions = 0;
    
    pool.forEach((q, i) => {
        const id = q.id || `Question ${i}`;
        
        // Check for choices
        const choices = q.choices || q.options;
        if (choices && Array.isArray(choices)) {
            // Check for duplicates
            const uniqueChoices = new Set(choices);
            if (uniqueChoices.size !== choices.length) {
                console.log(`[Bad Question] ${id}: Has duplicate choices ->`, choices);
                badQuestions++;
            }
            
            // Check if answers exist within choices
            let answersToValidate = [];
            if (q.answers) {
                answersToValidate = Array.isArray(q.answers) ? q.answers : [q.answers];
            } else if (q.correctAnswer) {
                answersToValidate = [q.correctAnswer];
            } else if (q.correct) {
                answersToValidate = [q.correct];
            }
            
            if (answersToValidate.length > 0) {
                answersToValidate.forEach(ans => {
                    // Syntax questions might not have answers in choices exactly
                    if (q.type !== 'syntax' && !choices.includes(ans)) {
                        console.log(`[Bad Question] ${id}: Answer "${ans}" is NOT in choices ->`, choices);
                        badQuestions++;
                    }
                });
            }
        }
        
        // Check for explanation
        if (!q.explanation) {
            console.log(`[Warning] ${id}: Missing explanation.`);
        }
        
        // Syntax check
        if (q.type === 'syntax') {
            if (!q.answers || !Array.isArray(q.answers) || q.answers.length === 0) {
                console.log(`[Bad Question] ${id}: Syntax question missing valid answers array.`);
                badQuestions++;
            }
        }
    });
    
    if (badQuestions === 0) {
        console.log(`✅ Strict Validation Passed! 0 悪問 (bad questions) found.`);
    } else {
        console.log(`❌ Found ${badQuestions} potential bad questions.`);
    }
};

checkBadQuestions(n2_mock_no1_pool);
