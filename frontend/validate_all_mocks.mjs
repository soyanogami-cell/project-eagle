import { readFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';
import { pathToFileURL } from 'url';

const coursesDir = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses';

// 再帰的にファイルをスキャンする関数
function walkDir(dir, callback) {
    const files = readdirSync(dir);
    for (const file of files) {
        const filePath = join(dir, file);
        const stat = statSync(filePath);
        if (stat.isDirectory()) {
            walkDir(filePath, callback);
        } else {
            callback(filePath);
        }
    }
}

// クリーニング関数（HTMLタグ除去）
function stripTags(str) {
    if (!str) return '';
    return str.replace(/<[^>]*>/g, '');
}

async function runValidation() {
    console.log("====================================================");
    console.log("🦅 Project Eagle — Universal Mock Test Validator");
    console.log("====================================================");

    const mockFiles = [];
    
    // 模擬試験ファイルを動的に検出する
    walkDir(coursesDir, (filePath) => {
        const fileName = filePath.toLowerCase();
        if (filePath.includes('node_modules') || filePath.includes('archive')) return;
        
        if (
            (filePath.endsWith('.js') || filePath.endsWith('.json')) &&
            (filePath.includes('mock_test') || filePath.includes('mock1') || filePath.includes('mock2'))
        ) {
            mockFiles.push(filePath);
        }
    });

    console.log(`Found ${mockFiles.length} mock test data files to validate.`);
    
    let totalCriticalErrors = 0;

    for (const file of mockFiles) {
        const relativePath = file.replace(coursesDir, '');
        console.log(`\n🔍 Validating file: [${relativePath}]`);
        
        try {
            // 動的インポートを使用してデータを読み込む
            const fileUrl = pathToFileURL(file).href;
            const module = await import(fileUrl);
            
            // エクスポートされている配列を探す
            let pool = null;
            for (const key of Object.keys(module)) {
                if (Array.isArray(module[key])) {
                    pool = module[key];
                    break;
                }
            }
            
            if (!pool) {
                // JSONファイルなどの場合は default エクスポートを確認
                if (module.default && Array.isArray(module.default)) {
                    pool = module.default;
                }
            }

            if (!pool) {
                console.warn(`  ⚠️  No question array found exported in ${relativePath}. Skipping.`);
                continue;
            }

            let fileCriticalErrors = 0;
            let fileWarnings = 0;
            const fileIds = new Set();

            pool.forEach((q, index) => {
                const qId = q.id || `index_${index}`;
                
                // 1. ID存在・重複チェック（クリティカル）
                if (!q.id) {
                    console.error(`  ❌ [CRITICAL] Index ${index}: Missing ID.`);
                    fileCriticalErrors++;
                } else {
                    if (fileIds.has(q.id)) {
                        console.error(`  ❌ [CRITICAL] ${q.id}: Duplicate ID found in this file.`);
                        fileCriticalErrors++;
                    }
                    fileIds.add(q.id);
                }

                // 2. プレースホルダー「（前文と同じ）」の検出（クリティカル）
                const stringified = JSON.stringify(q);
                if (stringified.includes('（前文と同じ）') || stringified.includes('前文と同じ')) {
                    console.error(`  ❌ [CRITICAL] ${qId}: Placeholder '（前文と同じ）' is still present!`);
                    fileCriticalErrors++;
                }

                // 3. 表示テキストの欠落チェック（クリティカル）
                if (!q.japanese && !q.english && !q.kanji && !q.question && !q.display && !q.passage && !q.tts && !q.script) {
                    console.error(`  ❌ [CRITICAL] ${qId}: Has no displayable question text.`);
                    fileCriticalErrors++;
                }

                // 4. 選択肢チェック（警告）
                const isMultipleChoice = ['grammar_distinction', 'kanji', 'kanji_reading', 'reading', 'listening', 'listening_task', 'listening_point', 'listening_summary', 'listening_reply', 'listening_integrate', 'particle', 'context_vocab', 'syntax'].includes(q.type);
                const isReading = q.type === 'reading';

                if (isMultipleChoice || isReading) {
                    const opts = q.options || q.choices || (isReading && q.answers && q.wrong_answers ? [...q.answers, ...q.wrong_answers] : null);
                    if (!opts || !Array.isArray(opts) || opts.length < 2) {
                        // 2択以上あれば動くクイズ形式もあるため、警告レベルとする
                        console.warn(`  ⚠️  [WARN] ${qId}: Missing or too few options/choices (Length: ${opts ? opts.length : 'none'}).`);
                        fileWarnings++;
                    }
                }

                // 5. 聴解問題の音声ソースチェック（警告）
                const isListening = q.type && q.type.startsWith('listening');
                if (isListening && !q.audio && !q.audioPath && !q.audioFile) {
                    console.warn(`  ⚠️  [WARN] ${qId}: Listening question is missing an audio path.`);
                    fileWarnings++;
                }
            });

            if (fileCriticalErrors === 0) {
                console.log(`  ✅ Passed with ${fileWarnings} warnings and 0 critical errors. (${pool.length} questions)`);
            } else {
                console.log(`  ❌ Failed with ${fileCriticalErrors} CRITICAL errors and ${fileWarnings} warnings.`);
                totalCriticalErrors += fileCriticalErrors;
            }

        } catch (err) {
            console.error(`  ❌ [CRITICAL] Failed to load/parse file ${relativePath}:`, err.message);
            totalCriticalErrors++;
        }
    }

    console.log("\n====================================================");
    if (totalCriticalErrors === 0) {
        console.log("🎉 ALL MOCK TESTS PASSED VALIDATION! 0 critical errors.");
        console.log("====================================================");
        process.exit(0);
    } else {
        console.error(`❌ VALIDATION FAILED with ${totalCriticalErrors} critical errors.`);
        console.error("Aborting deployment. Please resolve critical errors before trying again.");
        console.log("====================================================");
        process.exit(1);
    }
}

runValidation();
