import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const apiKey = process.env.REACT_APP_GEMINI_API_KEY || process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY || process.env.GEMINI_RUBY_API_KEY;
if (!apiKey) {
    console.error('❌ APIキーが見つかりません。(.env内の GEMINI_API_KEY または GEMINI_RUBY_API_KEY を確認してください)');
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);
// We use gemini-2.5-pro or gemini-2.5-flash. Let's use gemini-2.5-flash for speed and low cost, or gemini-2.5-pro for best logical reasoning.
// Let's use the robust gemini-2.5-pro or gemini-2.5-flash as defined in the config.
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

const mockFiles = [
    { name: 'Mock Exam No.1', path: './frontend/src/data/courses/jlpt_n1/mock_test_no1.js' },
    { name: 'Mock Exam No.2', path: './frontend/src/data/courses/jlpt_n1/mock_test_no2.js' }
];

console.log('======================================================================');
console.log('🔍 N1模擬試験 クオリティ＆難易度レベル診断 (JLPT N1 Authenticity Audit)');
console.log('======================================================================');

// Helper to load pool
function loadPool(filePath) {
    const content = fs.readFileSync(filePath, 'utf-8');
    const jsonStr = content.substring(content.indexOf('['), content.lastIndexOf(']') + 1);
    return JSON.parse(jsonStr);
}

const pool1 = loadPool(mockFiles[0].path);
const pool2 = loadPool(mockFiles[1].path);

// Select 6 representative questions from each pool covering different types
const targetTypes = ['kanji_reading', 'context_vocab', 'paraphrase', 'usage', 'grammar_distinction', 'syntax'];

function selectSamples(pool, count) {
    let samples = [];
    targetTypes.forEach(type => {
        const matching = pool.filter(q => q.type === type);
        if (matching.length > 0) {
            // Select 2 items of each type if possible
            samples.push(...matching.slice(0, 2));
        }
    });
    return samples.slice(0, count);
}

const samples = [
    ...selectSamples(pool1, 6).map(q => ({ ...q, source: 'Mock 1' })),
    ...selectSamples(pool2, 6).map(q => ({ ...q, source: 'Mock 2' }))
];

console.log(`📋 模擬試験 No.1 & No.2 から代表的な問題 ${samples.length} 問を抽出しました。`);
console.log('💬 Gemini API を使用して難易度・自然さ・選択肢の適切さを審査中...');

async function auditN1Level(q) {
    const prompt = `You are an elite Japanese language professor and a chief auditor for the JLPT N1 exam.
Examine this mock test question to see if it matches the EXACT difficulty, tone, and standard of the REAL JLPT N1 exam.

Question Information:
- Source: ${q.source}
- Type: ${q.type}
- Question Text: ${q.display || q.question}
- Choices: ${JSON.stringify(q.choices || q.options)}
- Correct Answer: ${JSON.stringify(q.answers || q.hiragana)}

Evaluation Rubric:
1. Difficulty Check (JLPT N1 match): Is the vocabulary, grammar point, or sentence structure genuinely N1 level? Or is it too easy (N2/N3) or unrealistically obscure?
2. Naturalness of Japanese: Does the sentence sound perfectly natural, sophisticated, and authentic to a highly educated native speaker?
3. Quality of Distractors (Choices): Are the wrong choices clever and plausible? Are they good "traps" that test subtle nuances, or are they too easy to eliminate?
4. Final Score: Rate from 1.0 to 5.0 (where 5.0 is a perfect replica of an actual JLPT N1 question).

Respond ONLY with valid JSON (in Japanese language for analysis fields):
{
  "difficulty_verdict": "N1相当" or "簡単すぎる(N2/N3レベル)" or "難しすぎる(奇問)",
  "difficulty_detail": "Detailed explanation in Japanese about the grammar/vocab used",
  "naturalness": "自然" or "不自然" or "やや不自然",
  "naturalness_detail": "Explanation in Japanese",
  "distractors_quality": "優れている" or "普通" or "安易",
  "distractors_detail": "Explanation in Japanese",
  "n1_score": 4.5,
  "overall_comment": "Summary of the audit in Japanese"
}`;

    try {
        const result = await model.generateContent(prompt);
        let text = result.response.text();
        if (text.includes('```json')) text = text.split('```json')[1].split('```')[0].trim();
        else if (text.includes('```')) text = text.split('```')[1].split('```')[0].trim();
        return JSON.parse(text);
    } catch (e) {
        return { error: e.message };
    }
}

async function run() {
    let scores = [];
    for (let i = 0; i < samples.length; i++) {
        const q = samples[i];
        console.log(`\n-------------------------------------------------------------`);
        console.log(`[${i+1}/${samples.length}] 🆔 ID: ${q.id} (種類: ${q.type} / 出典: ${q.source})`);
        console.log(`📝 文: ${q.display || q.question}`);
        console.log(`👉 選択肢: ${JSON.stringify(q.choices || q.options)} | ✅ 正解: ${JSON.stringify(q.answers || q.hiragana)}`);
        
        const report = await auditN1Level(q);
        if (report.error) {
            console.error(`❌ エラー: ${report.error}`);
            continue;
        }

        scores.push(report.n1_score);
        console.log(`📊 【判定結果】`);
        console.log(`   🔸 難易度レベル : ${report.difficulty_verdict} (${report.difficulty_detail})`);
        console.log(`   🔸 日本語の自然さ: ${report.naturalness} (${report.naturalness_detail})`);
        console.log(`   🔸 選択肢のひっかけ度: ${report.distractors_quality} (${report.distractors_detail})`);
        console.log(`   ⭐ N1再現度スコア : 【${report.n1_score} / 5.0】`);
        console.log(`   💬 総括コメント  : ${report.overall_comment}`);
    }

    const avgScore = scores.reduce((sum, s) => sum + s, 0) / scores.length;
    console.log('\n' + '='.repeat(70));
    console.log(`🏁 総合クオリティ診断結果`);
    console.log(`   🔹 サンプル問題数: ${samples.length} 問`);
    console.log(`   🔹 平均N1再現度スコア: 【${avgScore.toFixed(2)} / 5.0】`);
    
    if (avgScore >= 4.5) {
        console.log('   🎉 結論: 実際のJLPT N1本番に極めて近い、最高レベルの問題品質が保たれています！');
    } else if (avgScore >= 4.0) {
        console.log('   ✅ 結論: 実際のJLPT N1として十分に通用する良質な問題レベルです。');
    } else {
        console.log('   ⚠️ 結論: 一部問題の難易度の調整や不自然さの修正を推奨します。');
    }
    console.log('='.repeat(70));
}

run();
