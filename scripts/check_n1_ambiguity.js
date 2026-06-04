/**
 * N1 意味的品質チェック — 「複数正解」＆構造バグ検出
 * Gemini 2.5 Flash で各問題を高速評価
 */
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const { GoogleGenerativeAI } = require("@google/generative-ai");
const apiKey = process.env.GEMINI_RUBY_API_KEY || process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

// Load all N1 data
const mono = require('../frontend/src/data/questions_jlpt_n1.js');
const { n1_conjugations_v2 } = require('../frontend/src/data/questions_n1_conjugations_v2.js');
const { n1_context_adj } = require('../frontend/src/data/questions_n1_context_adj.js');
const { n1_context_nouns } = require('../frontend/src/data/questions_n1_context_nouns.js');
const { n1_context_verbs } = require('../frontend/src/data/questions_n1_context_verbs.js');
const { n1_context_vocab_v2 } = require('../frontend/src/data/questions_n1_context_vocab_v2.js');
const { n1_grammar_dist_v2 } = require('../frontend/src/data/questions_n1_grammar_dist_v2.js');
const { n1_greetings_v2 } = require('../frontend/src/data/questions_n1_greetings_v2.js');
const { n1_particles_v2 } = require('../frontend/src/data/questions_n1_particles_v2.js');
const { n1_syntax_v2 } = require('../frontend/src/data/questions_n1_syntax_v2.js');
const { n1_yojijukugo } = require('../frontend/src/data/questions_n1_yojijukugo.js');

// Choice-based pools only (skip kanji, reading, listening — they use different formats)
const allPools = [
    { name: 'n1_greetings', data: mono.n1_greetings },
    { name: 'n1_nouns', data: mono.n1_nouns },
    { name: 'n1_verbs', data: mono.n1_verbs },
    { name: 'n1_adjectives_others', data: mono.n1_adjectives_others },
    { name: 'n1_particles', data: mono.n1_particles },
    { name: 'n1_conjugations', data: mono.n1_conjugations },
    { name: 'n1_context_vocab', data: mono.n1_context_vocab },
    { name: 'n1_grammar_distinction', data: mono.n1_grammar_distinction },
    { name: 'n1_master_final', data: mono.n1_master_final },
    { name: 'n1_conjugations_v2', data: n1_conjugations_v2 },
    { name: 'n1_context_adj', data: n1_context_adj },
    { name: 'n1_context_nouns', data: n1_context_nouns },
    { name: 'n1_context_verbs', data: n1_context_verbs },
    { name: 'n1_context_vocab_v2', data: n1_context_vocab_v2 },
    { name: 'n1_grammar_dist_v2', data: n1_grammar_dist_v2 },
    { name: 'n1_greetings_v2', data: n1_greetings_v2 },
    { name: 'n1_particles_v2', data: n1_particles_v2 },
    { name: 'n1_yojijukugo', data: n1_yojijukugo },
];

// --- Step 1: Structural validation ---
function structuralCheck(pools) {
    const CHOICE_TYPES = ['context_vocab', 'particle', 'grammar_distinction', 'syntax', 'greeting', 'conjugation'];
    let issues = [];
    for (const pool of pools) {
        if (!pool.data || !Array.isArray(pool.data)) continue;
        for (const q of pool.data) {
            const errs = [];
            if (!q.id) errs.push('ID欠落');
            const choices = q.choices || [];
            const answers = q.answers;
            if (choices.length > 0 && Array.isArray(answers) && answers.length > 0) {
                if (!choices.includes(answers[0])) errs.push(`正解 "${answers[0]}" が選択肢にない`);
                if (new Set(choices).size !== choices.length) errs.push(`選択肢に重複`);
            }
            if (errs.length > 0) issues.push({ pool: pool.name, id: q.id || '???', errors: errs });
        }
    }
    return issues;
}

// --- Step 2: Semantic ambiguity check ---
async function evaluateQuestion(q) {
    const isSyntax = q.type === 'syntax';
    let prompt;
    if (isSyntax) {
        prompt = `You are a JLPT N1 exam quality auditor. This is a sentence-ordering question.

Sentence template: ${q.display}
Choices (to be placed in order): ${JSON.stringify(q.choices)}
Designated correct answer (the choice that goes in the ★ position): ${JSON.stringify(q.answers)}

TASK: Is the designated ★ choice unambiguously correct? Could a different choice also validly go in the ★ position?

Respond ONLY with valid JSON:
{"verdict": "OK" or "AMBIGUOUS" or "WRONG_ANSWER", "confidence": 1-10, "issue": "brief explanation if not OK, empty if OK", "alternative_valid": "other choice or empty"}`;
    } else {
        prompt = `You are a JLPT N1 exam quality auditor. Evaluate whether this question has EXACTLY ONE unambiguous correct answer.

Question (fill-in-the-blank):
Sentence: ${q.display}
Choices: ${JSON.stringify(q.choices)}
Designated correct answer: ${JSON.stringify(q.answers)}

TASK: Could ANY of the other choices ALSO be grammatically and contextually correct in this blank?
Be strict — if another choice could work even in a slightly different nuance, flag it.

Respond ONLY with valid JSON:
{"verdict": "OK" or "AMBIGUOUS" or "WRONG_ANSWER", "confidence": 1-10, "issue": "brief explanation if not OK, empty if OK", "alternative_valid": "the other choice that could also be correct, or empty"}`;
    }

    try {
        const result = await model.generateContent(prompt);
        let text = result.response.text();
        if (text.includes('```json')) text = text.split('```json')[1].split('```')[0].trim();
        else if (text.includes('```')) text = text.split('```')[1].split('```')[0].trim();
        return JSON.parse(text);
    } catch (e) {
        return { verdict: 'ERROR', confidence: 0, issue: e.message, alternative_valid: '' };
    }
}

async function main() {
    console.log('='.repeat(60));
    console.log('🔍 N1 全問バリデーション — 構造＋意味的品質チェック');
    console.log('='.repeat(60));

    // Step 1: Structural
    console.log('\n📋 Step 1: 構造チェック...');
    const structIssues = structuralCheck(allPools);
    if (structIssues.length === 0) {
        console.log('   ✅ 構造的バグはゼロ');
    } else {
        console.log(`   ⚠️ ${structIssues.length}件の構造バグ:`);
        for (const s of structIssues) {
            console.log(`   🐛 [${s.pool}] ${s.id}: ${s.errors.join(' / ')}`);
        }
    }

    // Step 2: Semantic
    console.log('\n📋 Step 2: 意味的チェック (Gemini 2.5 Flash)...');
    const flagged = [];
    let totalChecked = 0;

    for (const pool of allPools) {
        if (!pool.data || !Array.isArray(pool.data)) continue;
        // Filter to choice-based questions only
        const choiceQs = pool.data.filter(q => q.choices && q.choices.length > 0 && q.answers && q.answers.length > 0);
        if (choiceQs.length === 0) continue;
        console.log(`\n📘 ${pool.name} (${choiceQs.length}問)...`);

        const CONCURRENCY = 10;
        for (let i = 0; i < choiceQs.length; i += CONCURRENCY) {
            const chunk = choiceQs.slice(i, i + CONCURRENCY);
            await Promise.all(chunk.map(async (q) => {
                totalChecked++;
                const eval_ = await evaluateQuestion(q);
                if (eval_.verdict !== 'OK') {
                    const label = eval_.verdict === 'WRONG_ANSWER' ? '🚨' : '⚠️';
                    console.log(`   ${label} ${q.id}: ${eval_.verdict} (${eval_.confidence}) — ${eval_.issue.substring(0, 120)}`);
                    flagged.push({ pool: pool.name, id: q.id, ...eval_, display: q.display, choices: q.choices, answers: q.answers });
                }
            }));
        }
        console.log(`   ✅ Done`);
    }

    console.log('\n' + '='.repeat(60));
    console.log(`📊 結果: ${totalChecked}問チェック`);
    console.log(`   🚨 WRONG_ANSWER: ${flagged.filter(f => f.verdict === 'WRONG_ANSWER').length}件`);
    console.log(`   ⚠️ AMBIGUOUS: ${flagged.filter(f => f.verdict === 'AMBIGUOUS').length}件`);
    console.log(`   ❌ ERROR: ${flagged.filter(f => f.verdict === 'ERROR').length}件`);
    console.log('='.repeat(60));

    if (flagged.filter(f => f.verdict === 'WRONG_ANSWER').length > 0) {
        console.log('\n🚨 WRONG_ANSWER (要即修正):');
        for (const f of flagged.filter(f => f.verdict === 'WRONG_ANSWER')) {
            console.log(`\n  [${f.pool}] ${f.id}`);
            console.log(`    文: ${f.display}`);
            console.log(`    選択肢: ${JSON.stringify(f.choices)}`);
            console.log(`    正解: ${JSON.stringify(f.answers)}`);
            console.log(`    問題: ${f.issue}`);
        }
    }

    // Save
    fs.writeFileSync(path.join(__dirname, 'n1_ambiguity_report.json'), JSON.stringify(flagged, null, 2));
    console.log('\n📄 レポート保存: scripts/n1_ambiguity_report.json');
}

main();
