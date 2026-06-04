import { writeFileSync } from 'fs';
import { join } from 'path';

// データを動的に import する
import { n2_mock_no3_pool } from '../src/data/courses/jlpt_n2/mock_test_no3.js';
import { n2_mock_no4_pool } from '../src/data/courses/jlpt_n2/mock_test_no4.js';

const dirPath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/jlpt_n2';

// 大問グループのキーを生成する関数
// 例: "n2_m4_reading_mid_0_1" -> "n2_m4_reading_mid_0"
function getGroupKey(id) {
    const parts = id.split('_');
    parts.pop(); // 末尾のインデックス（数字）を取り除く
    return parts.join('_');
}

function processPool(pool, testNo) {
    console.log(`\n--- Processing Mock Test No.${testNo} ---`);
    
    // 0. 前処理: 聴解問題において、audioText が "（前文と同じ）" で、かつ tts を持っている場合、tts から audioText に内容を救い上げる。
    // また、もし audioText が無い場合でも tts があればコピーしておく。
    for (const q of pool) {
        if (q.type && q.type.startsWith('listening')) {
            if ((!q.audioText || q.audioText === '（前文と同じ）') && q.tts) {
                q.audioText = q.tts;
            }
        }
    }

    // 1. 各大問グループごとの有効なテキストデータを走査・収集する
    const groupData = {};
    for (const q of pool) {
        const gKey = getGroupKey(q.id);
        if (!groupData[gKey]) {
            groupData[gKey] = {
                passage: null,
                pronunciation: null,
                audioText: null
            };
        }
        
        if (q.passage && q.passage !== '（前文と同じ）') {
            groupData[gKey].passage = q.passage;
        }
        if (q.pronunciation && q.pronunciation !== '（前文と同じ）') {
            groupData[gKey].pronunciation = q.pronunciation;
        }
        if (q.audioText && q.audioText !== '（前文と同じ）') {
            groupData[gKey].audioText = q.audioText;
        }
    }
    
    // 2. プレースホルダーを有効なデータで上書きする
    let filledPassageCount = 0;
    let filledPronCount = 0;
    let filledAudioCount = 0;
    
    for (const q of pool) {
        const gKey = getGroupKey(q.id);
        const valid = groupData[gKey];
        
        // passageの補完
        if (q.passage === '（前文と同じ）') {
            if (valid.passage) {
                q.passage = valid.passage;
                filledPassageCount++;
            } else {
                console.warn(`[WARNING] No valid passage found for group ${gKey} (id: ${q.id})`);
            }
        }
        
        // pronunciationの補完
        if (q.pronunciation === '（前文と同じ）') {
            // 有効な pronunciation があればそれを使用し、なければ passage をフォールバックとして使用する
            const replacement = valid.pronunciation || valid.passage;
            if (replacement) {
                q.pronunciation = replacement;
                filledPronCount++;
            } else {
                console.warn(`[WARNING] No valid pronunciation/passage found for group ${gKey} (id: ${q.id})`);
            }
        }
        
        // audioTextの補完
        if (q.audioText === '（前文と同じ）') {
            if (valid.audioText) {
                q.audioText = valid.audioText;
                filledAudioCount++;
            } else {
                console.warn(`[WARNING] No valid audioText found for group ${gKey} (id: ${q.id})`);
            }
        }
    }
    
    console.log(`Filled ${filledPassageCount} passages`);
    console.log(`Filled ${filledPronCount} pronunciations`);
    console.log(`Filled ${filledAudioCount} audioTexts`);
    
    return pool;
}

try {
    // No.3 の処理と保存
    const fixedPool3 = processPool(n2_mock_no3_pool, 3);
    const outputPath3 = join(dirPath, 'mock_test_no3.js');
    const outputContent3 = `// Auto-generated — JLPT N2 Mock Exam No.3 (Total: ${fixedPool3.length} Questions)\nexport const n2_mock_no3_pool = ${JSON.stringify(fixedPool3, null, 4)};\n`;
    writeFileSync(outputPath3, outputContent3, 'utf-8');
    console.log(`Successfully saved mock_test_no3.js to ${outputPath3}`);

    // No.4 の処理と保存
    const fixedPool4 = processPool(n2_mock_no4_pool, 4);
    const outputPath4 = join(dirPath, 'mock_test_no4.js');
    const outputContent4 = `// Auto-generated — JLPT N2 Mock Exam No.4 (Total: ${fixedPool4.length} Questions)\nexport const n2_mock_no4_pool = ${JSON.stringify(fixedPool4, null, 4)};\n`;
    writeFileSync(outputPath4, outputContent4, 'utf-8');
    console.log(`Successfully saved mock_test_no4.js to ${outputPath4}`);

} catch (e) {
    console.error("Error during execution:", e);
}
