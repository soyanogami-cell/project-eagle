import { n2_mock_no2_pool } from '../frontend/src/data/courses/jlpt_n2/mock_test_no2.js';

console.log("Total questions:", n2_mock_no2_pool.length);
if (n2_mock_no2_pool.length > 0) {
    console.log("Sample question 0:", JSON.stringify(n2_mock_no2_pool[0], null, 2));
    
    // Count exam sections
    const sections = {};
    n2_mock_no2_pool.forEach(q => {
        if (!q) {
            sections['undefined/null'] = (sections['undefined/null'] || 0) + 1;
            return;
        }
        const sec = q.examSection || 'missing';
        sections[sec] = (sections[sec] || 0) + 1;
    });
    console.log("Sections count:", sections);
}
