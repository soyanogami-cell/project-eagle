import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 類義語を自動的に分割・クリーンアップする関数
function extractSynonyms(correct) {
    if (!correct || typeof correct !== 'string') return [];

    // 区切り文字（、, ・, /, ;, ；, \n）で分割
    const parts = correct.split(/[/；，，、・;,\n]/g);
    const synonyms = new Set();

    parts.forEach(part => {
        let clean = part.trim();
        if (!clean) return;

        // 1. 括弧およびその中身を削除（（...）, (...), ［...］, [...]）
        clean = clean.replace(/（[^）]*）|\([^)]*\)|［[^］]*］|\[[^\]]*\]/g, '').trim();

        // 2. 揺らぎを表す記号（～, ~, ー, —）を削除
        clean = clean.replace(/[～~ー—]/g, '').trim();

        if (!clean) return;

        // クリーニング後の文字列を追加
        synonyms.add(clean);

        // 3. 特殊なバリエーションの生成

        // a. 「〜をする」「〜を〜する」などの「を」を除去したバージョン
        if (clean.startsWith('を')) {
            const noWo = clean.substring(1).trim();
            if (noWo) synonyms.add(noWo);
        }

        // b. 動詞の「〜する」から名詞形への変換 (例: 達成する -> 達成)
        if (clean.endsWith('する') && clean.length > 2) {
            const nounForm = clean.substring(0, clean.length - 2).trim();
            if (nounForm) synonyms.add(nounForm);
        }

        // c. 「〜になる」から「〜」への変換 (例: 深刻になる -> 深刻)
        if (clean.endsWith('になる') && clean.length > 3) {
            const stemForm = clean.substring(0, clean.length - 3).trim();
            if (stemForm) synonyms.add(stemForm);
        }

        // d. カタカナ語の末尾の長音記号（ー）の有無に対応
        if (clean.endsWith('ー') && clean.length > 1) {
            const noChouon = clean.substring(0, clean.length - 1);
            if (noChouon) synonyms.add(noChouon);
        }
    });

    // 元の区切り文字をすべて除去した「スペース詰め」バージョンも念のため追加
    const rawNoSymbols = correct.replace(/[/；，，、・;,\n（）()［］[\]～~ー—]/g, '').trim();
    if (rawNoSymbols && rawNoSymbols !== correct) {
        synonyms.add(rawNoSymbols);
    }

    return Array.from(synonyms).filter(s => s.length > 0);
}

// ファイルの処理を行うメイン関数
function processFile(filePath) {
    console.log(`Processing file: ${filePath}`);
    if (!fs.existsSync(filePath)) {
        console.error(`❌ File not found: ${filePath}`);
        return;
    }

    let content = fs.readFileSync(filePath, 'utf8');
    let count = 0;

    // "correct": "..." パターンにマッチさせて、その直後に "synonyms" を挿入する
    const enrichedContent = content.replace(/"correct":\s*"([^"]+)"/g, (match, correctVal) => {
        // すでに synonyms が挿入されていないかチェック（念のための防御策）
        const nextLines = content.substring(content.indexOf(match), content.indexOf(match) + 150);
        if (nextLines.includes('"synonyms"')) {
            return match; // すでに存在する場合は何もしない
        }

        const synonyms = extractSynonyms(correctVal);
        // エスケープ処理
        const escapedSyns = synonyms.map(s => `"${s.replace(/"/g, '\\"')}"`);
        const synString = escapedSyns.join(", ");

        count++;
        return `"correct": "${correctVal}",\n        "synonyms": [${synString}]`;
    });

    if (count > 0) {
        fs.writeFileSync(filePath, enrichedContent, 'utf8');
        console.log(`✅ Successfully enriched ${count} questions in ${path.basename(filePath)}!`);
    } else {
        console.log(`ℹ️ No changes made to ${path.basename(filePath)} (already enriched or no matches found).`);
    }
}

// 実行処理
function run() {
    const projectRoot = path.join(__dirname, '..');
    const targetDir = path.join(projectRoot, 'frontend', 'src', 'data', 'courses', 'eiken_pre2');

    const filesToEnrich = [
        path.join(targetDir, 'vocab_units.js'),
        path.join(targetDir, 'mock1_vocab.js')
    ];

    filesToEnrich.forEach(filePath => {
        processFile(filePath);
    });
}

run();
