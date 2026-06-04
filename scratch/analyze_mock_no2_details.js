import { n2_mock_no2_pool } from '../frontend/src/data/courses/jlpt_n2/mock_test_no2.js';
// import { generateChoicesHelper } from '../frontend/src/utils/quizLogic.js';

console.log("Mock serious exam load test simulation (N2, Mock No.2, Vocab Section)");

const mockSection = 'vocab';
const mockConfig = { time: 1800, count: 32, label: 'VOCAB' };

const rawPool = n2_mock_no2_pool;
console.log("1. rawPool length:", rawPool.length);

const pool = rawPool.map(q => q && q.examSection === 'VOCABULARY' ? { ...q, examSection: 'VOCAB' } : q);
console.log("2. pool length:", pool.length);

const basePool = pool;
let targetPool = basePool;
if (mockSection !== 'full') {
    targetPool = basePool.filter(q => q.examSection === mockConfig.label);
}
console.log("3. targetPool length (filtered by VOCAB):", targetPool.length);

let selected = targetPool.map(q => {
    const isListening = q.examSection === 'LISTENING' || q.type === 'listening' || (q.type && q.type.startsWith('listening_'));
    return { ...q, mode: q.mode || 'JP_TO_EN', examSection: q.examSection || 'GENERAL', examMode: q.examMode || (isListening ? 'LISTENING' : 'NORMAL') };
});
console.log("4. selected length after mapping:", selected.length);

selected = selected.filter(q => q != null && q.type != null);
console.log("5. selected length after null/type filter:", selected.length);

