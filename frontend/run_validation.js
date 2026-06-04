require('@babel/register')({
    presets: ['@babel/preset-env', ['@babel/preset-react', { runtime: 'automatic' }]],
    extensions: ['.js', '.jsx', '.mjs']
});

const { n2_mock_no1_pool } = require('./src/data/courses/jlpt_n2/mock_test_no1.js');

const validatePool = (pool) => {
    console.log(`Starting validation for N2 Mock Exam (Total: ${pool.length} questions)...`);
    let errors = 0;
    
    pool.forEach((q, index) => {
        if (!q.id) {
            console.error(`[Error] Question at index ${index} is missing an ID.`);
            errors++;
        }
        
        const isMultipleChoice = ['grammar_distinction', 'kanji', 'kanji_reading', 'particle', 'context_vocab'].includes(q.type);
        if (isMultipleChoice) {
            const opts = q.options || q.choices;
            if (!opts || !Array.isArray(opts) || opts.length < 3) {
                console.error(`[Error] ${q.id}: Missing or too few options/choices (Length: ${opts ? opts.length : 'none'})`);
                errors++;
            }
            
            let correctAns = q.correct || q.correctAnswer;
            if (!correctAns && q.type === 'kanji_reading') correctAns = Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana;
            if (!correctAns && q.type === 'kanji' && q.mode === 'JP_TO_EN') correctAns = Array.isArray(q.english) ? q.english[0] : q.english;
            if (!correctAns && q.type === 'kanji' && q.mode === 'EN_TO_JP') correctAns = Array.isArray(q.kanji) ? q.kanji[0] : q.kanji;
            if (!correctAns && q.type === 'syntax') correctAns = q.answers ? q.answers[0] : null;
            
            if (!correctAns && !q.answers && !q.english && !q.japanese) {
                console.error(`[Error] ${q.id}: No correct answer field could be identified.`);
                errors++;
            }
        }
        
        if (q.type === 'reading' || q.type === 'listening') {
             if (!q.answers || q.answers.length === 0) {
                 console.error(`[Error] ${q.id}: Reading/Listening missing answers.`);
                 errors++;
             }
        }
        
        if (!q.japanese && !q.english && !q.kanji && !q.question && !q.display && !q.passage) {
             console.error(`[Error] ${q.id}: Has no displayable question text.`);
             errors++;
        }
        
        // Listening uses TTS if audio is missing, so it's fine.
    });
    
    if (errors === 0) {
        console.log(`✅ Validation Passed! 0 critical errors found in ${pool.length} questions.`);
    } else {
        console.log(`❌ Validation Failed with ${errors} errors.`);
    }
};

validatePool(n2_mock_no1_pool);
