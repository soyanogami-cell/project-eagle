import fs from 'fs';
import path from 'path';

const mockFiles = [
    { name: 'N1 Mock Exam No.1', path: './frontend/src/data/courses/jlpt_n1/mock_test_no1.js' },
    { name: 'N1 Mock Exam No.2', path: './frontend/src/data/courses/jlpt_n1/mock_test_no2.js' }
];

console.log('='.repeat(70));
console.log('🔍 N1 本気模擬試験 ディープ悪問チェック (Deep Audit for N1 Mocks)');
console.log('='.repeat(70));

const placeholders = ['...', 'TODO', 'unknown', 'Unknown', '正解', '不自然な返答'];

mockFiles.forEach(file => {
    if (!fs.existsSync(file.path)) {
        console.error(`❌ ファイルが見つかりません: ${file.path}`);
        return;
    }

    const content = fs.readFileSync(file.path, 'utf-8');
    const jsonStr = content.substring(content.indexOf('['), content.lastIndexOf(']') + 1);
    
    let pool;
    try {
        pool = JSON.parse(jsonStr);
    } catch (e) {
        console.error(`❌ ${file.name} のJSONパースに失敗しました: ${e.message}`);
        return;
    }

    console.log(`\n📘 ${file.name} (全 ${pool.length} 問) のチェック中...`);
    let issues = [];
    const seenTexts = new Map();
    const seenIds = new Set();

    pool.forEach((q, idx) => {
        const id = q.id || `INDEX_${idx}`;

        // 1. IDの重複チェック
        if (q.id) {
            if (seenIds.has(q.id)) {
                issues.push({ id, type: 'CRITICAL', msg: `IDが重複しています: ${q.id}` });
            }
            seenIds.add(q.id);
        } else {
            issues.push({ id, type: 'CRITICAL', msg: `IDが存在しません` });
        }

        // 2. 設問テキストの重複チェック (類似問題検出)
        const textKey = q.display || q.question || q.passage || '';
        if (textKey && textKey.length > 5 && !['1番', '2番', '3番'].includes(textKey)) {
            if (seenTexts.has(textKey)) {
                issues.push({ 
                    id, 
                    type: 'WARNING', 
                    msg: `全く同じ問題文・選択肢がすでに存在します (既出ID: ${seenTexts.get(textKey)})` 
                });
            } else {
                seenTexts.set(textKey, id);
            }
        }

        // 3. 選択肢/誤答の重複チェック
        const choices = q.choices || q.options || (q.answers && q.wrong_answers ? [...q.answers, ...q.wrong_answers] : null);
        if (choices && Array.isArray(choices)) {
            const unique = new Set(choices.map(c => c.trim()));
            if (unique.size !== choices.length) {
                issues.push({ id, type: 'CRITICAL', msg: `重複した選択肢が含まれています: ${JSON.stringify(choices)}` });
            }

            // 4. 正解が選択肢に含まれているか
            const ans = q.answers ? q.answers[0] : (q.hiragana ? q.hiragana[0] : null);
            if (ans && !choices.includes(ans)) {
                issues.push({ id, type: 'CRITICAL', msg: `正解「${ans}」が選択肢に含まれていません: ${JSON.stringify(choices)}` });
            }

            // 5. プレースホルダー/手抜きの検出
            choices.forEach(choice => {
                const trimmed = choice.trim();
                if (['A', 'B', 'C'].includes(trimmed)) {
                    issues.push({ id, type: 'CRITICAL', msg: `手抜きの選択肢(プレースホルダー)を検出しました: "${trimmed}"` });
                } else {
                    const nonLetterPlaceholders = ['...', 'TODO', 'unknown', 'Unknown', '正解', '不自然な返答'];
                    if (nonLetterPlaceholders.some(p => trimmed.includes(p))) {
                        issues.push({ id, type: 'CRITICAL', msg: `手抜きの選択肢(プレースホルダー)を検出しました: "${trimmed}"` });
                    }
                }
            });
        }

        // 6. ルビ（Furigana）文法の検証 `[漢字](かんじ)`
        const fieldsToCheck = [q.display, q.question, q.passage, q.pronunciation];
        fieldsToCheck.forEach(field => {
            if (field && typeof field === 'string') {
                const openBrackets = (field.match(/\[/g) || []).length;
                const closeBrackets = (field.match(/\]/g) || []).length;
                const openParens = (field.match(/\(/g) || []).length;
                const closeParens = (field.match(/\)/g) || []).length;
                
                if (openBrackets !== closeBrackets || openParens !== closeParens) {
                    issues.push({ 
                        id, 
                        type: 'CRITICAL', 
                        msg: `ルビ(Furigana)構文のブラケット/括弧が閉じていません: "${field}"` 
                    });
                }
            }
        });

        // 7. 星印 (syntax/文の組み立て) 問題の特殊検証
        if (q.type === 'syntax') {
            const display = q.display || '';
            const blankCount = (display.match(/___/g) || []).length;
            const starCount = (display.match(/★/g) || []).length;
            if (blankCount !== 3 || starCount !== 1) {
                issues.push({ 
                    id, 
                    type: 'WARNING', 
                    msg: `並べ替え(★)問題の書式が不正です (___が ${blankCount} 個, ★が ${starCount} 個。通常は ___ ___ ★ ___ の形です): "${display}"` 
                });
            }
        }

        // 8. 英文・和文解説のプレースホルダー検証
        if (q.explanation) {
            if (q.explanation.ja && placeholders.some(p => q.explanation.ja.includes(p))) {
                issues.push({ id, type: 'WARNING', msg: `解説(和文)にプレースホルダーが含まれています: "${q.explanation.ja}"` });
            }
            if (q.explanation.en && placeholders.some(p => q.explanation.en.includes(p))) {
                issues.push({ id, type: 'WARNING', msg: `解説(英文)にプレースホルダーが含まれています: "${q.explanation.en}"` });
            }
        } else {
            issues.push({ id, type: 'WARNING', msg: `解説がありません` });
        }
    });

    // 結果表示
    if (issues.length === 0) {
        console.log(`✅ ${file.name} には「悪問」や構造的な不備は見つかりませんでした！完璧です。`);
    } else {
        console.log(`⚠️ ${file.name} に ${issues.length} 件の問題が検出されました:`);
        issues.forEach(iss => {
            const color = iss.type === 'CRITICAL' ? '🚨 [致命的]' : '⚠️ [注意]';
            console.log(`   ${color} ${iss.id}: ${iss.msg}`);
        });
    }
});
console.log('');
