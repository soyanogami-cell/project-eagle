import { eiken2_mock1_vocab } from '../frontend/src/data/courses/eiken_2/mock1_vocab.js';
import { eiken2_mock1_grammar_reading } from '../frontend/src/data/courses/eiken_2/mock1_grammar_reading.js';

console.log("=== 英検2級 リーディング（語彙・文法・長文）模試データ品質検証 ===");

let errors = [];
let ids = new Set();

// 1. 語彙問題の検証 (20問)
if (eiken2_mock1_vocab.length !== 20) {
    errors.push(`大問1（語彙）の問題数が20問ではありません。現在: ${eiken2_mock1_vocab.length}問`);
}

eiken2_mock1_vocab.forEach((q, idx) => {
    const qNum = idx + 1;
    const prefix = `[大問1-問${qNum} / ID: ${q.id || 'N/A'}]`;

    if (!q.id) {
        errors.push(`${prefix} IDがありません。`);
    } else {
        if (ids.has(q.id)) {
            errors.push(`${prefix} 重複したIDです。`);
        }
        ids.add(q.id);
    }

    const requiredFields = ['examSection', 'type', 'taskLabel', 'question', 'options', 'correct', 'explanation'];
    requiredFields.forEach(field => {
        if (q[field] === undefined || q[field] === null || q[field] === '') {
            errors.push(`${prefix} 必須フィールド ${field} が欠落しています。`);
        }
    });

    if (q.options) {
        if (!Array.isArray(q.options) || q.options.length !== 4) {
            errors.push(`${prefix} 選択肢が4つではありません。`);
        } else if (!q.options.includes(q.correct)) {
            errors.push(`${prefix} 正解 '${q.correct}' が選択肢リストに含まれていません。`);
        }
    }
});

// 2. 文法・長文読解問題の検証 (18問)
if (eiken2_mock1_grammar_reading.length !== 18) {
    errors.push(`大問2・大問3（文法・長文）の問題数が18問ではありません。現在: ${eiken2_mock1_grammar_reading.length}問`);
}

eiken2_mock1_grammar_reading.forEach((q, idx) => {
    const qNum = idx + 1;
    const prefix = `[長文-問${qNum} / ID: ${q.id || 'N/A'}]`;

    if (!q.id) {
        errors.push(`${prefix} IDがありません。`);
    } else {
        if (ids.has(q.id)) {
            errors.push(`${prefix} 重複したIDです。`);
        }
        ids.add(q.id);
    }

    const requiredFields = ['examSection', 'type', 'taskLabel', 'passage', 'question', 'options', 'correct', 'explanation'];
    requiredFields.forEach(field => {
        if (q[field] === undefined || q[field] === null || q[field] === '') {
            errors.push(`${prefix} 必須フィールド ${field} が欠落しています。`);
        }
    });

    if (q.options) {
        if (!Array.isArray(q.options) || q.options.length !== 4) {
            errors.push(`${prefix} 選択肢が4つではありません。`);
        } else if (!q.options.includes(q.correct)) {
            errors.push(`${prefix} 正解 '${q.correct}' が選択肢リストに含まれていません。`);
        }
    }
});

if (errors.length === 0) {
    console.log("✅ 品質検査クリア！語彙・文法・長文のすべてのデータが適切にフォーマットされています。");
} else {
    console.error(`❌ エラーが ${errors.length} 個検出されました:`);
    errors.forEach(err => console.error(`  - ${err}`));
}
