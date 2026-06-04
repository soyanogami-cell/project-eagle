import { eiken_pre1_vocab_questions, eiken_pre1_fill_in_blank_questions } from '../frontend/src/data/courses/eiken_pre1/vocab_units.js';

console.log('--- Eiken Pre-1 Verification ---');
console.log('Total vocab questions count:', eiken_pre1_vocab_questions.length);
console.log('Total fill-in-blank questions count:', eiken_pre1_fill_in_blank_questions.length);

if (eiken_pre1_vocab_questions.length === 300 && eiken_pre1_fill_in_blank_questions.length === 300) {
    console.log('✅ PERFECT! Eiken Pre-1 now has exactly 600 questions across 30 units!');
    
    // 最初の追加分と最後の追加分をサンプル確認
    console.log('Sample newly added vocab (first added):', eiken_pre1_vocab_questions[250]);
    console.log('Sample newly added fill (first added):', eiken_pre1_fill_in_blank_questions[250]);
    console.log('Sample newly added vocab (last added):', eiken_pre1_vocab_questions[299]);
    console.log('Sample newly added fill (last added):', eiken_pre1_fill_in_blank_questions[299]);
} else {
    console.error('❌ FAILED: Unexpected question counts. Pls check!');
}
