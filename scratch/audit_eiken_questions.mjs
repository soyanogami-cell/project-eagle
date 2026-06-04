import fs from 'fs';
import path from 'path';

// すべての英検コースのファイルパス定義
const paths = {
    eiken_5: '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_5/vocab_units.js',
    eiken_4: '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_4/vocab_units.js',
    eiken_3: '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_3/vocab_units.js',
    eiken_pre2: '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_pre2/vocab_units.js',
    eiken_2: '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_2/vocab_units.js',
    eiken_pre1: '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_pre1/vocab_units.js',
    eiken_1: '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_1/vocab_units.js'
};

async function auditCourse(courseName, filePath) {
    if (!fs.existsSync(filePath)) {
        console.error(`[${courseName}] File not found: ${filePath}`);
        return { success: false, errors: [] };
    }

    console.log(`\n=== Auditing ${courseName} from ${filePath} ===`);
    const module = await import(`file://${filePath}`);
    
    // それぞれのコースのプールを構築
    const pools = {};
    if (courseName === 'eiken_5') {
        pools.vocab = module.eiken5_all_vocab_questions;
    } else if (courseName === 'eiken_4') {
        pools.vocab = module.eiken4_all_vocab_questions;
    } else if (courseName === 'eiken_3') {
        pools.vocab = module.eiken3_all_vocab_questions;
    } else if (courseName === 'eiken_pre2') {
        pools.vocab = module.eiken_pre2_vocab_questions;
        pools.fill_in = module.eiken_pre2_fill_in_blank_questions;
    } else if (courseName === 'eiken_2') {
        pools.vocab = module.eiken_2_vocab_questions;
        pools.fill_in = module.eiken_2_fill_in_blank_questions;
    } else if (courseName === 'eiken_pre1') {
        pools.vocab = module.eiken_pre1_vocab_questions;
        pools.fill_in = module.eiken_pre1_fill_in_blank_questions;
    } else if (courseName === 'eiken_1') {
        pools.vocab = module.eiken_1_vocab_questions;
        pools.fill_in = module.eiken_1_fill_in_blank_questions;
    }

    let totalChecked = 0;
    const errors = [];

    // 日本語（ひらがな、カタカナ、漢字）の判定用正規表現
    const japaneseRegex = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/;

    for (const [poolName, questions] of Object.entries(pools)) {
        if (!questions || !Array.isArray(questions)) {
            console.warn(`[${courseName}] Pool ${poolName} is missing or not an array. Skipping.`);
            continue;
        }

        console.log(`Checking ${poolName} pool (${questions.length} questions)...`);
        
        questions.forEach((q, idx) => {
            totalChecked++;
            const ref = `[${courseName}][${poolName}][Index ${idx}][ID: ${q.id || 'N/A'}]`;

            // 1. 必須フィールドの存在チェック
            // Note: 3, 4, 5級にはまだ `hint` プロパティが含まれていない場合があるため、ヒント以外の必須フィールドを検証
            const requiredFields = ['id', 'type', 'question', 'options', 'correct', 'explanation'];
            requiredFields.forEach(field => {
                if (q[field] === undefined || q[field] === null || q[field] === '') {
                    errors.push({
                        ref,
                        error: `Missing or empty field: '${field}'`
                    });
                }
            });

            // 2. 選択肢（options）の構造と要素数チェック
            if (Array.isArray(q.options)) {
                if (q.options.length !== 4) {
                    errors.push({
                        ref,
                        error: `options does not have exactly 4 items (has ${q.options.length})`,
                        details: q.options
                    });
                }

                // 3. 選択肢に重複がないかチェック
                const uniqueOptions = new Set(q.options);
                if (uniqueOptions.size !== q.options.length) {
                    errors.push({
                        ref,
                        error: `Duplicate options found`,
                        details: q.options
                    });
                }

                // 4. 正解（correct）が選択肢に含まれているかチェック
                if (q.correct && !q.options.includes(q.correct)) {
                    errors.push({
                        ref,
                        error: `correct answer '${q.correct}' is not included in options`,
                        details: q.options
                    });
                }
            }

            // 5. 空所補充問題に特化したチェック (Pre-2, 2級用)
            if (poolName === 'fill_in') {
                if (typeof q.question === 'string') {
                    const hasBlank = q.question.includes('___') || q.question.includes('_______');
                    if (!hasBlank) {
                        errors.push({
                            ref,
                            error: `Fill-in-the-blank question is missing blank placeholder (___ or _______)`,
                            details: q.question
                        });
                    }
                }
            }

            // 6. 解説（explanation）の日本語および適切性チェック
            if (typeof q.explanation === 'string') {
                const exp = q.explanation.trim();

                // 日本語文字が1文字も含まれていないかチェック
                if (!japaneseRegex.test(exp)) {
                    errors.push({
                        ref,
                        error: `Explanation has no Japanese characters (pure English or empty)`,
                        details: exp.substring(0, 100) + '...'
                    });
                }

                // 文字数が極端に短いかチェック (解説としての適切性)
                if (exp.length < 15) {
                    errors.push({
                        ref,
                        error: `Explanation is too short (${exp.length} chars)`,
                        details: exp
                    });
                }

                // 不適切なプレースホルダや未翻訳表示がないかチェック
                const badRegexes = [
                    /\bpending\b/i,
                    /\btranslation\b/i,
                    /\bnull\b/i,
                    /\bundefined\b/i,
                    /\bTODO\b/i,
                    /翻訳待ち/,
                    /訳なし/
                ];
                badRegexes.forEach(regex => {
                    if (regex.test(exp)) {
                        errors.push({
                            ref,
                            error: `Explanation contains suspicious pattern: ${regex.toString()}`,
                            details: exp
                        });
                    }
                });
            }
        });
    }

    console.log(`Audit complete for ${courseName}. Checked ${totalChecked} questions.`);
    if (errors.length === 0) {
        console.log(`✅ [${courseName}] 100% PERFECT! No errors found.`);
        return { success: true, errors: [] };
    } else {
        console.error(`❌ [${courseName}] Found ${errors.length} errors:`);
        errors.slice(0, 10).forEach(e => {
            console.error(`- ${e.ref}: ${e.error}`);
            if (e.details) {
                console.error(`  Details: ${JSON.stringify(e.details)}`);
            }
        });
        if (errors.length > 10) {
            console.error(`... and ${errors.length - 10} more errors.`);
        }
        return { success: false, errors };
    }
}

async function run() {
    let hasError = false;
    for (const [courseName, filePath] of Object.entries(paths)) {
        const result = await auditCourse(courseName, filePath);
        if (!result.success) {
            hasError = true;
        }
    }
    if (hasError) {
        process.exit(1);
    } else {
        console.log("\n🎉 ALL EIKEN COURSES AUDITED SUCCESSFULLY WITH ZERO ERRORS!");
        process.exit(0);
    }
}

run().catch(err => {
    console.error("Audit script failed to run:", err);
    process.exit(1);
});
