const { n2_mock_no1_pool } = require('./dist_mockTest.js');
const { checkAnswerCore, generateChoicesHelper } = require('./dist_quizLogic.js');

try {
  const q = n2_mock_no1_pool.find(q => q.id === 'n2_m1_listening_quick_9_1');
  console.log("Found question:", q.id);
  
  const choices = generateChoicesHelper(q, null, n2_mock_no1_pool);
  console.log("Generated choices:", choices);
  
  const result1 = checkAnswerCore("ええ、いいですよ。今夜見ておきます。", q, null);
  console.log("Result 1 (correct):", result1);
  
  const result2 = checkAnswerCore("ええ、いいですよ。今夜やっておきます。", q, null);
  console.log("Result 2 (old option):", result2);
  
} catch (e) {
  console.error("CRASH:", e);
}
