require('@babel/register')({
    presets: ['@babel/preset-env', ['@babel/preset-react', { runtime: 'automatic' }]],
    extensions: ['.js', '.jsx', '.mjs']
});

const { n2_mock_no1_pool } = require('./src/data/courses/jlpt_n2/mock_test_no1.js');
const { checkAnswerCore, generateChoicesHelper } = require('./src/utils/quizLogic.js');

let crashCount = 0;

for (let i = 0; i < n2_mock_no1_pool.length; i++) {
    const q = n2_mock_no1_pool[i];
    let choices;
    try {
        choices = generateChoicesHelper(q, q.mode, n2_mock_no1_pool);
    } catch (e) {
        console.error(`Crash generating choices for Q${i+1} (${q.id}):`, e.message);
        continue;
    }
    
    if (!choices) continue;

    for (const choice of choices) {
        try {
            checkAnswerCore(choice, q, null);
        } catch (e) {
            if (e.message.includes('replace is not a function')) {
                console.error(`Crash in checkAnswerCore for Q${i+1} (${q.id}) with choice:`, typeof choice === 'object' ? JSON.stringify(choice) : choice);
                console.error("Stack:", e.stack.split('\n').slice(0,3).join('\n'));
                crashCount++;
            } else {
                console.error(`Other crash for Q${i+1} (${q.id}):`, e.message);
            }
        }
    }
}

console.log(`Total crashes found: ${crashCount}`);
