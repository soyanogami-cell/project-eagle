const fs = require('fs');
const path = require('path');

const filePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/jlpt_n2/mock_test_no3.js';
let content = fs.readFileSync(filePath, 'utf8');

// Strip export default / const
content = content.replace('export const n2_mock_no3_pool =', '');
content = content.replace(/;\s*$/, '');

let pool;
try {
    pool = eval(content);
} catch (e) {
    console.error('Failed to parse:', e);
    process.exit(1);
}

console.log('Total questions in generated pool:', pool.length);

const sections = {};
const types = {};

pool.forEach(q => {
    sections[q.examSection] = (sections[q.examSection] || 0) + 1;
    types[q.type] = (types[q.type] || 0) + 1;
});

console.log('\n--- BY EXAM SECTION ---');
console.log(sections);

console.log('\n--- BY TYPE ---');
console.log(types);
