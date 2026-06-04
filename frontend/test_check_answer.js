const { n2_mock_no1_pool } = require('./dist_mockTest.js');
const { checkAnswerCore } = require('./dist_quizLogic.js');
const q = n2_mock_no1_pool.find(q => q.id === 'n2_m1_listening_quick_9_1');
console.log(checkAnswerCore("ええ、いいですよ。今夜見ておきます。", q, null));
