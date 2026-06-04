import { n2_mock_no1_pool } from '../frontend/src/data/courses/jlpt_n2/mock_test_no1.js';
import { n2_mock_no2_pool } from '../frontend/src/data/courses/jlpt_n2/mock_test_no2.js';
import { n2_mock_no3_pool } from '../frontend/src/data/courses/jlpt_n2/mock_test_no3.js';
import { n1_mock_no1_pool } from '../frontend/src/data/courses/jlpt_n1/mock_test_no1.js';
import { n1_mock_no2_pool } from '../frontend/src/data/courses/jlpt_n1/mock_test_no2.js';

const pools = {
    "N2 Mock Test No.1": n2_mock_no1_pool,
    "N2 Mock Test No.2": n2_mock_no2_pool,
    "N2 Mock Test No.3": n2_mock_no3_pool,
    "N1 Mock Test No.1": n1_mock_no1_pool,
    "N1 Mock Test No.2": n1_mock_no2_pool
};


for (const [name, pool] of Object.entries(pools)) {
    console.log(`\n=============================================`);
    console.log(`🔍 Checking ${name} (Total: ${pool.length} questions)...`);
    console.log(`=============================================`);
    
    let criticalErrors = 0;
    let warnings = 0;
    
    pool.forEach((q, idx) => {
        const idStr = q.id || `Index ${idx}`;
        
        // 1. 基本的なフィールド存在チェック
        if (!q.id) {
            console.error(`❌ [Critical] ${idStr}: ID is missing`);
            criticalErrors++;
        }
        
        if (!q.type) {
            console.error(`❌ [Critical] ${idStr}: Type is missing`);
            criticalErrors++;
        }
        
        // 2. 選択式問題における選択肢・正解の整合性
        const choices = q.choices || q.options;
        
        // データの形式に応じて正解(answer)を特定する
        let answers = q.answers;
        if (!answers) {
            if (q.type === 'kanji_reading' && q.hiragana) {
                answers = Array.isArray(q.hiragana) ? q.hiragana : [q.hiragana];
            } else if (q.type === 'kanji' && q.kanji) {
                answers = Array.isArray(q.kanji) ? q.kanji : [q.kanji];
            } else if (q.correctAnswer) {
                answers = [q.correctAnswer];
            } else if (q.correct) {
                answers = [q.correct];
            }
        }
        
        if (choices) {
            if (!Array.isArray(choices)) {
                console.error(`❌ [Critical] ${idStr}: 'choices' is not an array`);
                criticalErrors++;
            } else if (choices.length < 2) {
                console.error(`❌ [Critical] ${idStr}: 'choices' has too few items (${choices.length})`);
                criticalErrors++;
            } else {
                // 重複選択肢のチェック
                const uniqueChoices = new Set(choices);
                if (uniqueChoices.size !== choices.length) {
                    console.error(`❌ [Critical] ${idStr}: Duplicate choices found -> ${JSON.stringify(choices)}`);
                    criticalErrors++;
                }
            }
        }
        
        if (answers) {
            if (!Array.isArray(answers)) {
                console.error(`❌ [Critical] ${idStr}: 'answers' is not an array`);
                criticalErrors++;
            } else if (answers.length === 0) {
                console.error(`❌ [Critical] ${idStr}: 'answers' is empty`);
                criticalErrors++;
            } else {
                // 正解が選択肢に含まれているか
                if (choices) {
                    answers.forEach(ans => {
                        if (!choices.includes(ans)) {
                            console.error(`❌ [Critical] ${idStr}: Correct answer '${ans}' is NOT in choices ${JSON.stringify(choices)}`);
                            criticalErrors++;
                        }
                    });
                }
            }
        } else {
            // 選択肢があるのに正解がないのは致命的
            if (choices) {
                console.error(`❌ [Critical] ${idStr}: Has choices but no 'answers' or 'correct' defined`);
                criticalErrors++;
            }
        }
        
        // 3. 問題文の整合性
        const isListening = q.type && (q.type.startsWith('listening') || q.examSection === 'LISTENING');
        const questionText = q.question || q.japanese || q.kanji || q.display || (isListening && q.script && q.script[0]?.text);
        
        if (!questionText) {
            console.error(`❌ [Critical] ${idStr}: Missing question text`);
            criticalErrors++;
        } else {
            // ___ や （　）のチェック (語彙/文法問題などで空白がない場合)
            if (['context_vocab', 'grammar', 'grammar_distinction'].includes(q.type)) {
                const isUsageQuestion = questionText.includes('使い方') || questionText.includes('最も正しいもの');
                if (!isUsageQuestion && !questionText.includes('___') && !questionText.includes('＿') && !questionText.includes('（　）') && !questionText.includes('（ ）')) {
                    console.warn(`⚠️ [Warning] ${idStr} (${q.type}): Vocab/Grammar question might be missing a blank space (___) -> "${questionText}"`);
                    warnings++;
                }
            }
        }
        
        // 4. 音声問題の整合性
        if (isListening) {
            if (!q.audioFile && !q.audio) {
                console.error(`❌ [Critical] ${idStr}: Listening question is missing audioFile / audio path`);
                criticalErrors++;
            }
        }
    });
    
    console.log(`\n📊 Summary for ${name}:`);
    console.log(`   - Critical Errors: ${criticalErrors}`);
    console.log(`   - Warnings: ${warnings}`);
    if (criticalErrors === 0) {
        console.log(`   ✅ No critical database/structure errors found!`);
    } else {
        console.log(`   ❌ Found ${criticalErrors} critical errors that need immediate fix!`);
    }
}
