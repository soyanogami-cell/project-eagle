import { n2_mock_no1_pool } from '../src/data/courses/jlpt_n2/mock_test_no1.js';
import { n2_mock_no2_pool } from '../src/data/courses/jlpt_n2/mock_test_no2.js';
import { n2_mock_no3_pool } from '../src/data/courses/jlpt_n2/mock_test_no3.js';
import { n2_mock_no4_pool } from '../src/data/courses/jlpt_n2/mock_test_no4.js';

const getNormalizedText = (q) => {
    // 問題を代表するテキストを抽出して正規化
    let rawText = '';
    if (q.display) {
        rawText = q.display;
    } else if (q.passage) {
        rawText = q.passage;
    } else if (q.question) {
        rawText = q.question;
    } else if (q.tts) {
        rawText = q.tts;
    } else if (q.script) {
        rawText = Array.isArray(q.script) ? q.script.map(s => s.text).join('') : JSON.stringify(q.script);
    }
    
    // 全角半角スペース、改行、括弧表記、ルビ括弧を削除して正規化
    return rawText
        .replace(/[\s\r\n\t]/g, '')
        .replace(/[（）()［］[\]{}｛｝___＿]/g, '')
        .replace(/[、。！？!?]/g, '');
};

const checkDuplicates = () => {
    console.log("=== STARTING DUPLICATE QUESTION AUDIT ===");
    console.log(`Pool Sizes: No.1(${n2_mock_no1_pool.length}), No.2(${n2_mock_no2_pool.length}), No.3(${n2_mock_no3_pool.length}), No.4(${n2_mock_no4_pool.length})`);
    
    const no1Map = new Map();
    const no2Map = new Map();
    const no3Map = new Map();
    const no4Map = new Map();
    
    // 他の模擬試験をマップ化
    n2_mock_no1_pool.forEach(q => no1Map.set(getNormalizedText(q), q));
    n2_mock_no2_pool.forEach(q => no2Map.set(getNormalizedText(q), q));
    n2_mock_no3_pool.forEach(q => no3Map.set(getNormalizedText(q), q));
    
    let internalDupes = 0;
    let crossDupes = 0;
    
    // 1. No.4 内部での重複チェック
    const seenTextsInNo4 = new Map();
    n2_mock_no4_pool.forEach((q, idx) => {
        const norm = getNormalizedText(q);
        if (!norm) return;
        
        if (seenTextsInNo4.has(norm)) {
            const original = seenTextsInNo4.get(norm);
            console.error(`[INTERNAL DUPE] Question No.4 duplicate found:`);
            console.error(`  - Original: ID=${original.id}, Index=${original.index}, Type=${original.type}`);
            console.error(`  - Dupe:     ID=${q.id}, Index=${idx}, Type=${q.type}`);
            console.error(`  - Text:     "${q.display || q.passage || 'TTS/Script'}"`);
            console.error(`----------------------------------------`);
            internalDupes++;
        } else {
            seenTextsInNo4.set(norm, { id: q.id, index: idx, type: q.type });
        }
        
        // 2. 他の模擬試験との重複チェック
        if (no1Map.has(norm)) {
            const matching = no1Map.get(norm);
            console.error(`[CROSS DUPE] No.4 <-> No.1 duplicate found:`);
            console.error(`  - No.4: ID=${q.id}, Type=${q.type}`);
            console.error(`  - No.1: ID=${matching.id}, Type=${matching.type}`);
            console.error(`  - Text: "${q.display || q.passage || 'TTS/Script'}"`);
            console.error(`----------------------------------------`);
            crossDupes++;
        }
        if (no2Map.has(norm)) {
            const matching = no2Map.get(norm);
            console.error(`[CROSS DUPE] No.4 <-> No.2 duplicate found:`);
            console.error(`  - No.4: ID=${q.id}, Type=${q.type}`);
            console.error(`  - No.2: ID=${matching.id}, Type=${matching.type}`);
            console.error(`  - Text: "${q.display || q.passage || 'TTS/Script'}"`);
            console.error(`----------------------------------------`);
            crossDupes++;
        }
        if (no3Map.has(norm)) {
            const matching = no3Map.get(norm);
            console.error(`[CROSS DUPE] No.4 <-> No.3 duplicate found:`);
            console.error(`  - No.4: ID=${q.id}, Type=${q.type}`);
            console.error(`  - No.3: ID=${matching.id}, Type=${matching.type}`);
            console.error(`  - Text: "${q.display || q.passage || 'TTS/Script'}"`);
            console.error(`----------------------------------------`);
            crossDupes++;
        }
    });
    
    console.log(`=== AUDIT COMPLETE ===`);
    console.log(`- Internal duplicates in No.4: ${internalDupes}`);
    console.log(`- Cross-pool duplicates with No.4: ${crossDupes}`);
};

checkDuplicates();
