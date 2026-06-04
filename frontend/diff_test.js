const { n2_mock_no1_pool } = require('./src/data/courses/jlpt_n2/mock_test_no1.js');
const q1 = n2_mock_no1_pool.find(q => q.id === 'n2_m1_listening_quick_9_1');
const q2 = n2_mock_no1_pool.find(q => q.id === 'n2_m1_listening_quick_6_3');
console.log(Object.keys(q1));
console.log(Object.keys(q2));
for (let k of Object.keys(q1)) {
  if (typeof q1[k] !== typeof q2[k]) {
    console.log("Difference in type for", k, typeof q1[k], typeof q2[k]);
  }
}
