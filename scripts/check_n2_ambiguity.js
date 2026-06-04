/**
 * N2 意味的品質チェック — 「複数正解」検出
 * Gemini 2.5 Pro に各問題を評価させ、正解以外の選択肢も正解になり得るかを判定
 */
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const { GoogleGenerativeAI } = require("@google/generative-ai");
const apiKey = process.env.GEMINI_RUBY_API_KEY || process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

// Load all N2 data
const mono = require('../frontend/src/data/questions_jlpt_n2.js');
const { n2_business } = require('../frontend/src/data/questions_n2_business.js');
const { n2_adverbs } = require('../frontend/src/data/questions_n2_adverbs.js');
const { n2_idioms } = require('../frontend/src/data/questions_n2_idioms.js');
const { n2_kanji_traps } = require('../frontend/src/data/questions_n2_kanji_traps.js');
const { n2_context_vocab_v2 } = require('../frontend/src/data/questions_n2_context_vocab_v2.js');
const { n2_grammar_distinction_v2 } = require('../frontend/src/data/questions_n2_grammar_distinction_v2.js');

const allPools = [
    { name: 'n2_particles', data: mono.n2_particles },
    { name: 'n2_context_vocab', data: mono.n2_context_vocab },
    { name: 'n2_grammar_distinction', data: mono.n2_grammar_distinction },
    { name: 'n2_business', data: n2_business },
    { name: 'n2_adverbs', data: n2_adverbs },
    { name: 'n2_idioms', data: n2_idioms },
    { name: 'n2_kanji_traps', data: n2_kanji_traps },
    { name: 'n2_context_vocab_v2', data: n2_context_vocab_v2 },
    { name: 'n2_grammar_distinction_v2', data: n2_grammar_distinction_v2 },
];

async function evaluateQuestion(q) {
    const prompt = `You are a JLPT N2 exam quality auditor. Evaluate whether this question has EXACTLY ONE unambiguous correct answer.

Question (fill-in-the-blank):
Sentence: ${q.display}
Choices: ${JSON.stringify(q.choices)}
Designated correct answer: ${JSON.stringify(q.answers)}

TASK: Could ANY of the other choices ALSO be grammatically and contextually correct in this blank? 
Be very strict — if another choice could work even in a slightly different nuance, flag it.

Respond ONLY with valid JSON:
{
  "verdict": "OK" or "AMBIGUOUS" or "WRONG_ANSWER",
  "confidence": 1-10,
  "issue": "brief explanation if not OK, empty string if OK",
  "alternative_valid": "the other choice that could also be correct, or empty"
}`;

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
    console.log('🔍 N2 意味的品質チェック — 複数正解・曖昧問題検出');
    console.log('='.repeat(60));

    const flagged = [];
    let totalChecked = 0;

    for (const pool of allPools) {
        console.log(`\n📘 Checking ${pool.name} (${pool.data.length} items)...`);

        const CONCURRENCY = 10;
        for (let i = 0; i < pool.data.length; i += CONCURRENCY) {
            const chunk = pool.data.slice(i, i + CONCURRENCY);
            const results = await Promise.all(chunk.map(async (q) => {
                if (!q.choices || !q.answers) return null;
                totalChecked++;
                const eval_ = await evaluateQuestion(q);
                if (eval_.verdict !== 'OK') {
                    console.log(`   ⚠️ ${q.id}: ${eval_.verdict} (confidence: ${eval_.confidence}) — ${eval_.issue}`);
                    flagged.push({ pool: pool.name, id: q.id, ...eval_, display: q.display, choices: q.choices, answers: q.answers });
                }
                return eval_;
            }));
        }
        console.log(`   ✅ Done`);
    }

    console.log('\n' + '='.repeat(60));
    console.log(`📊 結果: ${totalChecked}問チェック、${flagged.length}件フラグ`);
    console.log('='.repeat(60));

    if (flagged.length > 0) {
        console.log('\n🚨 要確認リスト:');
        for (const f of flagged) {
            console.log(`\n  [${f.pool}] ${f.id}`);
            console.log(`    文: ${f.display}`);
            console.log(`    選択肢: ${JSON.stringify(f.choices)}`);
            console.log(`    正解: ${JSON.stringify(f.answers)}`);
            console.log(`    判定: ${f.verdict} (信頼度: ${f.confidence}/10)`);
            console.log(`    問題: ${f.issue}`);
            if (f.alternative_valid) console.log(`    別の正解候補: ${f.alternative_valid}`);
        }
    }

    // Save report
    fs.writeFileSync(path.join(__dirname, 'n2_ambiguity_report.json'), JSON.stringify(flagged, null, 2));
    console.log('\n📄 詳細レポート保存: scripts/n2_ambiguity_report.json');
}

main();
