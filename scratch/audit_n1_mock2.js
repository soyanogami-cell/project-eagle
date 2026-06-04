import fs from 'fs';
import path from 'path';

const jsPath = './frontend/src/data/courses/jlpt_n1/mock_test_no2.js';
const content = fs.readFileSync(jsPath, 'utf-8');

const jsonStr = content.substring(content.indexOf('['), content.lastIndexOf(']') + 1);
const pool = JSON.parse(jsonStr);

// Process arguments: node scratch/audit_n1_mock2.js [start] [end]
const start = parseInt(process.argv[2] || '0', 10);
const end = parseInt(process.argv[3] || '25', 10);

const targetTypes = ['kanji_reading', 'context_vocab', 'paraphrase', 'usage', 'grammar_distinction', 'syntax'];
const filtered = pool.filter(q => targetTypes.includes(q.type) || q.examSection === 'VOCABULARY' || q.examSection === 'GRAMMAR');

console.log(`🔍 Total Vocabulary/Grammar questions: ${filtered.length}. Showing range: [${start} - ${end}]`);
console.log(`=============================================`);

filtered.slice(start, end).forEach((q, i) => {
    console.log(`[${start + i}] 🆔 ID: ${q.id} (${q.type})`);
    console.log(`📝 Display: ${q.display}`);
    if (q.pronunciation) console.log(`🗣️ Pron: ${q.pronunciation}`);
    console.log(`👉 Options/Choices: ${JSON.stringify(q.options || q.choices)}`);
    console.log(`✅ Answers: ${JSON.stringify(q.answers || q.hiragana)}`);
    if (q.explanation) {
        console.log(`ℹ️ Exp (JA): ${q.explanation.ja}`);
    }
    console.log(`---------------------------------------------`);
});
