import { n2_mock_no4_pool } from '../src/data/courses/jlpt_n2/mock_test_no4.js';
import { n2_mock_no3_pool } from '../src/data/courses/jlpt_n2/mock_test_no3.js';

console.log("no4 pool size:", n2_mock_no4_pool.length);
console.log("no3 pool size:", n2_mock_no3_pool.length);

const placeholderQs4 = n2_mock_no4_pool.filter(q => q.passage === '（前文と同じ）' || q.pronunciation === '（前文と同じ）' || q.audioText === '（前文と同じ）');
console.log("no4 placeholder questions:", placeholderQs4.map(q => q.id));

const placeholderQs3 = n2_mock_no3_pool.filter(q => q.passage === '（前文と同じ）' || q.pronunciation === '（前文と同じ）' || q.audioText === '（前文と同じ）');
console.log("no3 placeholder questions:", placeholderQs3.map(q => q.id));
