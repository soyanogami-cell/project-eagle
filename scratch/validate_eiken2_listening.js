import { eiken2_mock1_listening } from '../frontend/src/data/courses/eiken_2/mock1_listening.js';

console.log("=== 英検2級 リスニング模試データ品質検証 ===");

let errors = [];
let ids = new Set();

if (eiken2_mock1_listening.length !== 30) {
    errors.push(`問題数が30問ではありません。現在: ${eiken2_mock1_listening.length}問`);
}

eiken2_mock1_listening.forEach((q, idx) => {
    const qNum = idx + 1;
    const prefix = `[問${qNum} / ID: ${q.id || 'N/A'}]`;

    // 1. IDのチェック
    if (!q.id) {
        errors.push(`${prefix} IDがありません。`);
    } else {
        if (ids.has(q.id)) {
            errors.push(`${prefix} 重複したIDです。`);
        }
        ids.add(q.id);
    }

    // 2. 必須フィールドのチェック
    const requiredFields = ['examSection', 'type', 'taskLabel', 'audioText', 'script', 'question', 'options', 'correct', 'explanation'];
    requiredFields.forEach(field => {
        if (q[field] === undefined || q[field] === null || q[field] === '') {
            errors.push(`${prefix} 必須フィールド ${field} が欠落しています。`);
        }
    });

    // 3. 選択肢数のチェック
    if (q.options) {
        if (!Array.isArray(q.options)) {
            errors.push(`${prefix} optionsが配列ではありません。`);
        } else if (q.options.length !== 4) {
            errors.push(`${prefix} 選択肢が4つではありません。現在: ${q.options.length}個`);
        }
    }

    // 4. 正解と選択肢の一致チェック
    if (q.options && q.correct) {
        if (!q.options.includes(q.correct)) {
            errors.push(`${prefix} 正解 '${q.correct}' が選択肢リストに含まれていません。選択肢: [${q.options.join(', ')}]`);
        }
    }

    // 5. 質問文の明示チェック
    if (q.audioText) {
        if (!q.audioText.includes("Question:")) {
            errors.push(`${prefix} audioTextに 'Question:' が含まれていません。`);
        }
    }
    if (q.script) {
        if (!Array.isArray(q.script)) {
            errors.push(`${prefix} scriptが配列ではありません。`);
        } else {
            const hasQuestionInScript = q.script.some(s => s.text && s.text.includes("Question:"));
            if (!hasQuestionInScript) {
                errors.push(`${prefix} scriptのテキストに 'Question:' が含まれていません。`);
            }
        }
    }
});

if (errors.length === 0) {
    console.log("✅ 品質検査クリア！すべての質問は適切にフォーマットされ、不整合はありません。");
} else {
    console.error(`❌ エラーが ${errors.length} 個検出されました:`);
    errors.forEach(err => console.error(`  - ${err}`));
}
