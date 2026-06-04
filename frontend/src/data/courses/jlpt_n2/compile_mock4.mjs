// compile_mock4.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const targetDir = __dirname;
const part1Path = path.join(targetDir, 'mock_test_no4_part1.js');
const part2Path = path.join(targetDir, 'mock_test_no4_part2.js');
const part3Path = path.join(targetDir, 'mock_test_no4_part3.js');
const part4Path = path.join(targetDir, 'mock_test_no4_part4.js');
const outputPath = path.join(targetDir, 'mock_test_no4.js');

async function compile() {
    console.log('📦 模擬試験 No.4 のコンパイルマージ処理を開始します...');

    // パスを安全なファイルURLオブジェクトの文字列表現に変換してインポート
    const { mock4_vocab } = await import(pathToFileURL(part1Path).href);
    const { mock4_grammar } = await import(pathToFileURL(part2Path).href);
    const { mock4_reading } = await import(pathToFileURL(part3Path).href);
    const { mock4_listening } = await import(pathToFileURL(part4Path).href);

    const combinedPool = [
        ...mock4_vocab,
        ...mock4_grammar,
        ...mock4_reading,
        ...mock4_listening
    ];

    console.log(`  - 文字・語彙: ${mock4_vocab.length}問`);
    console.log(`  - 文法・整序: ${mock4_grammar.length}問`);
    console.log(`  - 読解セクション: ${mock4_reading.length}問`);
    console.log(`  - 聴解セクション: ${mock4_listening.length}問`);
    console.log(`  - 合計: ${combinedPool.length}問`);

    const outputContent = `// Auto-generated — JLPT N2 Mock Exam No.4 (Total: ${combinedPool.length} Questions)
export const n2_mock_no4_pool = ${JSON.stringify(combinedPool, null, 4)};
`;

    // 結合ファイルの書き出し
    fs.writeFileSync(outputPath, outputContent, 'utf8');
    console.log(`✅ 結合完了! -> mock_test_no4.js に保存しました。`);

    // 中間ファイルのクリーンアップ（削除）
    try {
        fs.unlinkSync(part1Path);
        fs.unlinkSync(part2Path);
        fs.unlinkSync(part3Path);
        fs.unlinkSync(part4Path);
        console.log('🧹 中間ファイルをきれいに削除しました。');
    } catch (e) {
        console.warn('⚠️ 一部の中間ファイルのクリーンアップに失敗しました:', e.message);
    }
}

compile().catch(console.error);
