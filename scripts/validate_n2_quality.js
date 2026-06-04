/**
 * N2 全問バリデーション — 悪問チェック
 * 
 * チェック項目:
 * 1. 正解が選択肢に含まれているか
 * 2. 選択肢に重複がないか
 * 3. 選択肢が4つあるか (context_vocab, particle, grammar_distinction, syntax)
 * 4. display / passage が空でないか
 * 5. explanation が存在するか
 * 6. answers が配列であるか
 * 7. english が文字列/配列であるか (objectでないか)
 */

const path = require('path');

// Load all N2 data
const mono = require('../frontend/src/data/questions_jlpt_n2.js');
const { n2_business } = require('../frontend/src/data/questions_n2_business.js');
const { n2_adverbs } = require('../frontend/src/data/questions_n2_adverbs.js');
const { n2_idioms } = require('../frontend/src/data/questions_n2_idioms.js');
const { n2_kanji_traps } = require('../frontend/src/data/questions_n2_kanji_traps.js');
const { n2_context_vocab_v2 } = require('../frontend/src/data/questions_n2_context_vocab_v2.js');
const { n2_grammar_distinction_v2 } = require('../frontend/src/data/questions_n2_grammar_distinction_v2.js');
const { n2_reading_short } = require('../frontend/src/data/questions_n2_reading_short.js');
const { n2_reading_mid } = require('../frontend/src/data/questions_n2_reading_mid.js');
const { n2_reading_long } = require('../frontend/src/data/questions_n2_reading_long.js');
const { n2_reading_info } = require('../frontend/src/data/questions_n2_reading_info.js');
const { n2_kanji_vol1 } = require('../frontend/src/data/questions_n2_kanji_vol1.js');
const { n2_kanji_vol2 } = require('../frontend/src/data/questions_n2_kanji_vol2.js');
const { n2_kanji_vol3 } = require('../frontend/src/data/questions_n2_kanji_vol3.js');
const { n2_kanji_vol4 } = require('../frontend/src/data/questions_n2_kanji_vol4.js');

const allPools = [
    { name: 'n2_greetings', data: mono.n2_greetings },
    { name: 'n2_nouns', data: mono.n2_nouns },
    { name: 'n2_verbs', data: mono.n2_verbs },
    { name: 'n2_adjectives_others', data: mono.n2_adjectives_others },
    { name: 'n2_particles', data: mono.n2_particles },
    { name: 'n2_conjugations', data: mono.n2_conjugations },
    { name: 'n2_syntax', data: mono.n2_syntax },
    { name: 'n2_context_vocab', data: mono.n2_context_vocab },
    { name: 'n2_grammar_distinction', data: mono.n2_grammar_distinction },
    { name: 'n2_listening', data: mono.n2_listening },
    { name: 'n2_business', data: n2_business },
    { name: 'n2_adverbs', data: n2_adverbs },
    { name: 'n2_idioms', data: n2_idioms },
    { name: 'n2_kanji_traps', data: n2_kanji_traps },
    { name: 'n2_context_vocab_v2', data: n2_context_vocab_v2 },
    { name: 'n2_grammar_distinction_v2', data: n2_grammar_distinction_v2 },
    { name: 'n2_reading_short', data: n2_reading_short },
    { name: 'n2_reading_mid', data: n2_reading_mid },
    { name: 'n2_reading_long', data: n2_reading_long },
    { name: 'n2_reading_info', data: n2_reading_info },
    { name: 'n2_kanji_vol1', data: n2_kanji_vol1 },
    { name: 'n2_kanji_vol2', data: n2_kanji_vol2 },
    { name: 'n2_kanji_vol3', data: n2_kanji_vol3 },
    { name: 'n2_kanji_vol4', data: n2_kanji_vol4 },
];

const CHOICE_TYPES = ['context_vocab', 'particle', 'grammar_distinction', 'syntax'];
let totalQ = 0, totalIssues = 0;

console.log('=' .repeat(60));
console.log('🔍 N2 全問バリデーション — 悪問チェック');
console.log('='.repeat(60));

for (const pool of allPools) {
    if (!pool.data || !Array.isArray(pool.data)) {
        console.log(`❌ ${pool.name}: データが読み込めません`);
        continue;
    }

    const issues = [];
    
    for (const q of pool.data) {
        const qid = q.id || '???';
        const errs = [];

        // 1. ID exists
        if (!q.id) errs.push('ID欠落');

        // 2. Type exists
        if (!q.type) errs.push('type欠落');

        // Skip kanji for choice-based checks
        const isKanji = q.type === 'kanji' || q.type === 'kanji_reading';

        // 3. For choice-based types
        if (CHOICE_TYPES.includes(q.type)) {
            const choices = q.choices || [];
            const answers = q.answers;

            // choices count
            if (choices.length !== 4) errs.push(`選択肢が${choices.length}個（4個であるべき）`);

            // duplicate choices
            if (new Set(choices).size !== choices.length) errs.push(`選択肢に重複あり: [${choices.join(', ')}]`);

            // answers is array
            if (!Array.isArray(answers)) {
                errs.push(`answersが配列でない (type: ${typeof answers})`);
            } else if (answers.length === 0) {
                errs.push('answers が空');
            } else if (!choices.includes(answers[0])) {
                errs.push(`正解 "${answers[0]}" が選択肢に含まれていない`);
            }

            // display exists
            if (!q.display) errs.push('display欠落');
        }

        // 4. For syntax
        if (q.type === 'syntax') {
            if (!q.display) errs.push('syntax: display欠落');
        }

        // 5. For reading
        if (q.type === 'reading') {
            if (!q.passage) errs.push('passage欠落');
            if (!q.question) errs.push('question欠落');
            const wa = q.wrong_answers || [];
            if (wa.length !== 3) errs.push(`wrong_answers が${wa.length}個（3個であるべき）`);
        }

        // 6. Explanation check (skip kanji, they get it dynamically)
        if (!isKanji && q.type !== 'ad') {
            if (!q.explanation) {
                errs.push('解説なし');
            }
        }

        // 7. english is not an object
        if (q.english && typeof q.english === 'object' && !Array.isArray(q.english)) {
            errs.push(`english がオブジェクト {${Object.keys(q.english).join(',')}}`);
        }

        if (errs.length > 0) {
            issues.push({ id: qid, errors: errs });
        }
    }

    totalQ += pool.data.length;
    totalIssues += issues.length;

    const status = issues.length === 0 ? '✅' : '⚠️';
    console.log(`\n${status} ${pool.name}: ${pool.data.length}問 | 問題: ${issues.length}件`);
    
    if (issues.length > 0) {
        for (const issue of issues) {
            console.log(`   🐛 ${issue.id}: ${issue.errors.join(' / ')}`);
        }
    }
}

console.log('\n' + '='.repeat(60));
console.log(`📊 最終結果: ${totalQ}問中 ${totalIssues}件の問題を検出`);
if (totalIssues === 0) {
    console.log('✅ 悪問はゼロです！全問クリーンです。');
} else {
    console.log(`⚠️ ${totalIssues}件の問題を修正する必要があります。`);
}
console.log('='.repeat(60));
