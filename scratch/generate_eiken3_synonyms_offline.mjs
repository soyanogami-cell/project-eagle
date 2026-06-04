import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const vocabUnitsPath = path.join(__dirname, '../frontend/src/data/courses/eiken_3/vocab_units.js');

// 拡張された programmatic 類義語生成器
function getExpandedProgrammaticSynonyms(meaning) {
    const syns = new Set();
    
    // 元の意味をそのまま追加
    syns.add(meaning.trim());

    // 1. セパレータで分割
    const parts = meaning.split(/[、・,/;]/);
    for (let part of parts) {
        let clean = part.trim();
        if (!clean) continue;
        
        // 2. 丸括弧を取り除く e.g. 「（無料で）借りる」 -> 「借りる」
        let strippedParens = clean.replace(/（[^）]*）|\([^)]*\)/g, '').trim();
        if (strippedParens) {
            syns.add(strippedParens);
            processSynonymCore(strippedParens, syns);
        }

        // 丸括弧の中身だけを抽出して追加することも考慮
        const match = clean.match(/[（(]([^）)]+)[）)]/);
        if (match && match[1]) {
            const inner = match[1].trim();
            if (inner && inner.length > 1 && !inner.includes('する') && !inner.includes('の')) {
                syns.add(inner);
            }
        }
        
        processSynonymCore(clean, syns);
    }
    
    return Array.from(syns).filter(s => s && s.trim());
}

function processSynonymCore(text, syns) {
    // 〜 や … などのプレースホルダーをトリミングしたバージョン
    let t = text.replace(/[〜…~...]*/g, '').trim();
    if (t) {
        syns.add(t);
        // 「を心配する」 -> 「心配する」のような助詞のプレースホルダーを除去
        let strippedParticles = t.replace(/^[をにがとへでから]/, '').trim();
        if (strippedParticles) {
            syns.add(strippedParticles);
            // する動詞の対応
            if (strippedParticles.endsWith('する') && strippedParticles.length > 2) {
                syns.add(strippedParticles.slice(0, -2));
            }
        }
        
        // する動詞の対応
        if (t.endsWith('する') && t.length > 2) {
            syns.add(t.slice(0, -2));
        }
    }
}

async function main() {
    console.log("📚 Eiken 3 Vocabulary Units を読み込んでいます...");
    
    let fileContent = fs.readFileSync(vocabUnitsPath, 'utf8');
    
    // 動的インポート
    const { eiken3_vocab_units } = await import('file://' + vocabUnitsPath);
    const allWords = eiken3_vocab_units.flatMap(u => u.words);
    console.log(`データベースから ${allWords.length} 語を読み込みました。`);

    const synonymsMap = {};
    for (const w of allWords) {
        synonymsMap[w.word] = getExpandedProgrammaticSynonyms(w.meaning);
    }
    
    console.log("\n📝 vocab_units.js に類義語を注入しています...");
    
    // すでに注入された synonyms フィールドがある場合は一旦削除するか上書きする
    // 今回は安全に、すべての "word": "..." のブロックに対して "synonyms": [...] を新規挿入または更新します
    let updatedContent = fileContent;
    let totalInjected = 0;
    
    for (const wordObj of allWords) {
        const synList = synonymsMap[wordObj.word] || [wordObj.meaning];
        const synsStr = synList.map(s => `"${s.replace(/"/g, '\\"')}"`).join(', ');
        
        const escapedWord = wordObj.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        
        // 既存の "synonyms" フィールドが存在する場合は置換、存在しない場合は pedagogicalExplanation の後ろに挿入
        const existingSynonymsPattern = new RegExp(`("word"\\s*:\\s*"${escapedWord}"\\s*,[^}]*?"meaning"\\s*:\\s*"(?:[^"\\\\]|\\\\.)*?"\\s*,[^}]*?"pedagogicalExplanation"\\s*:\\s*"(?:[^"\\\\]|\\\\.)*?"\\s*,\\s*)"synonyms"\\s*:\\s*\\[[^\\]]*?\\]`, 's');
        const normalPattern = new RegExp(`("word"\\s*:\\s*"${escapedWord}"\\s*,[^}]*?"meaning"\\s*:\\s*"(?:[^"\\\\]|\\\\.)*?"\\s*,[^}]*?"pedagogicalExplanation"\\s*:\\s*"(?:[^"\\\\]|\\\\.)*?")`, 's');
        
        if (existingSynonymsPattern.test(updatedContent)) {
            updatedContent = updatedContent.replace(existingSynonymsPattern, `$1"synonyms": [${synsStr}]`);
            totalInjected++;
        } else if (normalPattern.test(updatedContent)) {
            updatedContent = updatedContent.replace(normalPattern, `$1,\n                "synonyms": [${synsStr}]`);
            totalInjected++;
        } else {
            console.warn(`⚠️ 警告: 単語 "${wordObj.word}" のブロックが見つかりませんでした。`);
        }
    }
    
    fs.writeFileSync(vocabUnitsPath, updatedContent, 'utf8');
    console.log(`\n🎉 vocab_units.js 内の ${totalInjected}/${allWords.length} 語に類義語を注入しました！`);
}

main().catch(err => {
    console.error("💥 実行失敗:", err);
    process.exit(1);
});
