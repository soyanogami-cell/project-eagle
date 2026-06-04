import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectRoot = path.join(__dirname, '..');
const quizLogicPath = path.join(projectRoot, 'frontend', 'src', 'utils', 'quizLogic.js');
const textUtilsPath = path.join(projectRoot, 'frontend', 'src', 'utils', 'textUtils.js');

async function runTests() {
    console.log('🧪 Starting Offline Eiken Pre-2 Synonym Validation Tests...\n');
    
    let quizLogicCode = fs.readFileSync(quizLogicPath, 'utf8');
    let textUtilsCode = fs.readFileSync(textUtilsPath, 'utf8');

    // Node.jsで動作させるために、ES Moduleのインポート/エクスポート記述を動的にクリーンアップ・結合
    quizLogicCode = quizLogicCode.replace(/import\s+\{[^}]+\}\s+from\s+'\.\/textUtils';/g, '');
    textUtilsCode = textUtilsCode.replace(/import\s+React\s+from\s+'react';/g, 'const React = {};');

    // getTargetText の重複エラーを防ぐため、textUtils.js側を動的にリネーム
    textUtilsCode = textUtilsCode.replace(/const getTargetText =/g, 'const getTargetTextOld =');
    textUtilsCode = textUtilsCode.replace(/export const getTargetText =/g, 'const getTargetTextOld =');

    // JSX（React要素）を含む表示用・着色用関数をモック化して構文エラーを回避
    textUtilsCode = textUtilsCode.replace(/export\s+const\s+renderGrammarColoredText\s*=[\s\S]*?^\};/m, 'export const renderGrammarColoredText = () => {};');
    textUtilsCode = textUtilsCode.replace(/export\s+const\s+renderSyntaxExplanation\s*=[\s\S]*?^\};/m, 'export const renderSyntaxExplanation = () => {};');

    // export const または export default をローカル変数に変換
    let combinedCode = `${textUtilsCode}\n${quizLogicCode}`
        .replace(/export\s+const\s+/g, 'const ')
        .replace(/export\s+default\s+/g, '');

    // 結合コードを実行して checkAnswerCore 関数を取得
    const runner = new Function('', combinedCode + '\nreturn checkAnswerCore;');
    const checkAnswerCore = runner();

    // テスト用の疑似問題オブジェクト1（平仮名シノニムなし）
    const sampleQuestionNoHira = {
        "id": "eiken_pre2_vocab_achieve",
        "type": "word",
        "mode": "EN_TO_JP",
        "correct": "達成する",
        "options": ["達成する", "同意する", "土地", "普段着の"],
        "synonyms": ["達成", "達成する"] // 漢字シノニムのみ
    };

    // テスト用の疑似問題オブジェクト2（平仮名シノニムあり）
    const sampleQuestionWithHira = {
        "id": "eiken_pre2_vocab_achieve_hira",
        "type": "word",
        "mode": "EN_TO_JP",
        "correct": "達成する",
        "options": ["達成する", "同意する", "土地", "普段着の"],
        "synonyms": ["達成", "達成する", "たっせい", "たっせいする"] // 平仮名シノニムあり
    };

    const sampleQuestion2 = {
        "id": "eiken_pre2_vocab_advice",
        "type": "word",
        "mode": "EN_TO_JP",
        "correct": "助言、忠告",
        "options": ["助言、忠告", "驚き", "車両", "バンド"],
        "synonyms": ["助言", "忠告", "じょげん", "ちゅうこく"] // 平仮名シノニムあり
    };

    const tests = [
        // 漢字シノニムのみのテスト
        { q: sampleQuestionNoHira, input: '達成する', expected: true, desc: '[漢字のみ] 完全一致' },
        { q: sampleQuestionNoHira, input: '達成', expected: true, desc: '[漢字のみ] 類義語名詞形' },
        { q: sampleQuestionNoHira, input: 'たっせいする', expected: false, desc: '[漢字のみ] 平仮名入力（辞書なしのため不一致）' },
        { q: sampleQuestionNoHira, input: '同意する', expected: false, desc: '[漢字のみ] 誤答' },

        // 平仮名シノニムありのテスト
        { q: sampleQuestionWithHira, input: '達成する', expected: true, desc: '[平仮名あり] 完全一致' },
        { q: sampleQuestionWithHira, input: '達成', expected: true, desc: '[平仮名あり] 類義語名詞形' },
        { q: sampleQuestionWithHira, input: 'たっせいする', expected: true, desc: '[平仮名あり] 平仮名完全一致' },
        { q: sampleQuestionWithHira, input: 'たっせい', expected: true, desc: '[平仮名あり] 平仮名類義語' },

        // 複数類義語＆平仮名ありのテスト
        { q: sampleQuestion2, input: '助言', expected: true, desc: '[複数類義語] 個別入力（助言）' },
        { q: sampleQuestion2, input: '忠告', expected: true, desc: '[複数類義語] 個別入力（忠告）' },
        { q: sampleQuestion2, input: 'じょげん', expected: true, desc: '[複数類義語] 平仮名個別入力' }
    ];

    let passed = 0;
    let failed = 0;

    tests.forEach((t, i) => {
        const result = checkAnswerCore(t.input, t.q, 'vocab');
        const isPassed = result.isCorrect === t.expected;

        if (isPassed) {
            console.log(`✅ [Test ${i + 1}] PASSED: ${t.desc} (Input: "${t.input}" -> Expected: ${t.expected})`);
            passed++;
        } else {
            console.error(`❌ [Test ${i + 1}] FAILED: ${t.desc} (Input: "${t.input}" -> Expected: ${t.expected}, Got: ${result.isCorrect})`);
            failed++;
        }
    });

    console.log(`\n🎉 Test Summary: ${passed} passed, ${failed} failed.`);
    if (failed > 0) {
        process.exit(1);
    } else {
        console.log('🌟 All offline synonym tests passed successfully!');
    }
}

runTests().catch(err => {
    console.error('❌ Error running tests:', err);
    process.exit(1);
});
