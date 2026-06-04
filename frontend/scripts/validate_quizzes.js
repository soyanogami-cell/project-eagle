const fs = require('fs');
const path = require('path');
const vm = require('vm');

const DATA_DIR = path.join(__dirname, '..', 'src', 'data');

// ANSI Terminal Colors
const RESET = '\x1b[0m';
const RED = '\x1b[31m';
const GREEN = '\x1b[32m';
const YELLOW = '\x1b[33m';
const BLUE = '\x1b[34m';
const MAGENTA = '\x1b[35m';
const CYAN = '\x1b[36m';
const BOLD = '\x1b[1m';

console.log(`${BOLD}${BLUE}🦅 Project Eagle — クイズデータ＆悪問自動検証エンジン起動${RESET}\n`);

// Helper to sanitize for strict logical comparison
function cleanForCompare(val) {
    if (val == null) return '';
    return String(val).trim().toLowerCase()
        .replace(/[、。！？!?]/g, '')
        .replace(/\s+/g, '');
}

// Custom ESM to CommonJS Sandbox Loader
function loadESMFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Strip out all ESM imports to prevent sandbox resolution crashes
    content = content.replace(/import\s+[\s\S]*?\s+from\s+['"].*?['"];?/g, '');
    
    const exportsCollected = [];
    
    // Replace "export const NAME =" with "const NAME =" and track export
    content = content.replace(/export\s+const\s+(\w+)\s*=/g, (m, name) => {
        exportsCollected.push(name);
        return `const ${name} =`;
    });
    
    // Support default export
    content = content.replace(/export\s+default/g, 'const __default_export__ =');
    
    // Construct dynamic export glue returning an object of all exported constants
    let exportGlue = '\n;({';
    for (const name of exportsCollected) {
        exportGlue += `"${name}": typeof ${name} !== 'undefined' ? ${name} : undefined,`;
    }
    if (content.includes('__default_export__')) {
        exportGlue += `default: __default_export__,`;
    }
    exportGlue += '});';
    
    const fullCode = content + exportGlue;
    
    try {
        const sandbox = { console };
        const result = vm.runInNewContext(fullCode, sandbox);
        return result;
    } catch (e) {
        throw new Error(`Execution error inside Sandbox context: ${e.message}`);
    }
}

// Find all JS/JSON files recursively
function getFilesRecursively(dir, fileList = []) {
    if (!fs.existsSync(dir)) return fileList;
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const filePath = path.join(dir, file);
        if (fs.statSync(filePath).isDirectory()) {
            const relDir = path.relative(DATA_DIR, filePath).replace(/\\/g, '/'); // normalize windows paths
            // Skip known asset/seo subdirectories, typer and kana to save time
            if (['seo', 'courses/kana', 'typer', 'eiken_seo', 'jlpt_seo', 'toeic_seo'].includes(relDir)) continue;
            getFilesRecursively(filePath, fileList);
        } else {
            if (file.endsWith('.js') || file.endsWith('.json')) {
                // Skip SEO/raw HTML asset files, mock tests, and archive files to avoid false positives/load errors
                if (
                    file.startsWith('seo_') || 
                    file.includes('seo') || 
                    file === 'stroke_data.js' || 
                    file === 'hiragana_basic.js' || 
                    file === 'katakana_basic.js' ||
                    file === 'speaking_scenarios.js' ||
                    file === 'questions_n3_kanji_pool.js' ||
                    file === 'questions_n3_listening.js' ||
                    file === 'questions_n3_listening_grammar_old.js' ||
                    file === 'questions_n3_syntax.js' ||
                    file === 'questions_n5_listening_pics.js' ||
                    file.includes('vocab_units') ||
                    file.includes('mock_test') ||
                    file.includes('archive')
                ) continue;
                fileList.push(filePath);
            }
        }
    }
    return fileList;
}

function validateQuestion(q, fileRelativePath) {
    const errors = [];
    const warnings = [];

    // Rule 1: Missing ID
    if (!q.id) {
        errors.push(`[FATAL] IDが無定義です。`);
        return { errors, warnings }; // Can't proceed safely without ID
    }

    // Rule 2: Type checking
    let qType = q.type;
    if (!qType) {
        if (q.kanji && q.hiragana) {
            qType = 'kanji';
        } else if (q.subCategory === 'listening' || q.audioUrl) {
            qType = 'listening';
        } else {
            errors.push(`[FATAL] typeが指定されていません。`);
        }
    }

    // Rule 3: Missing essential text fields
    if (!q.japanese && !q.question && !q.display && !q.english && !q.prompt && !q.scenario) {
        warnings.push(`表示用テキストフィールド（japanese, question, display, englishなど）がすべて空です。`);
    }

    // Rule 4: Choices / Options Integrity
    const hasChoices = q.choices !== undefined;
    const hasOptions = q.options !== undefined;

    if (hasOptions) {
        if (!Array.isArray(q.options)) {
            errors.push(`'options' は配列で定義する必要があります。`);
        } else {
            // Check option duplicates
            const duplicates = q.options.filter((item, index) => q.options.indexOf(item) !== index);
            if (duplicates.length > 0) {
                warnings.push(`options内に重複する選択肢が存在します: ${JSON.stringify(duplicates)}`);
            }

            // Check correct/answer target exists verbatim in options
            if (q.correct !== undefined) {
                const cleanCorrect = cleanForCompare(q.correct);
                const hasCorrect = q.options.some(opt => cleanForCompare(opt) === cleanCorrect);
                if (!hasCorrect) {
                    errors.push(`[悪問] 指定された正解 'correct' ("${q.correct}") が、選択肢 'options' ${JSON.stringify(q.options)} の中に存在しません。`);
                }
            }
            if (q.answer !== undefined && qType !== 'syntax') {
                const cleanAnswer = cleanForCompare(q.answer);
                const hasAnswer = q.options.some(opt => cleanForCompare(opt) === cleanAnswer);
                if (!hasAnswer) {
                    errors.push(`[悪問] 指定された解答 'answer' ("${q.answer}") が、選択肢 'options' ${JSON.stringify(q.options)} の中に存在しません。`);
                }
            }
        }
    }

    if (hasChoices) {
        if (!Array.isArray(q.choices)) {
            errors.push(`'choices' は配列で定義する必要があります。`);
        } else {
            // Check choice duplicates
            const duplicates = q.choices.filter((item, index) => q.choices.indexOf(item) !== index);
            if (duplicates.length > 0) {
                warnings.push(`choices内に重複する選択肢が存在します: ${JSON.stringify(duplicates)}`);
            }

            // Check correct/answer target exists in choices
            if (q.correct !== undefined) {
                const cleanCorrect = cleanForCompare(q.correct);
                const hasCorrect = q.choices.some(opt => cleanForCompare(opt) === cleanCorrect);
                if (!hasCorrect) {
                    errors.push(`[悪問] 指定された正解 'correct' ("${q.correct}") が、選択肢 'choices' ${JSON.stringify(q.choices)} の中に存在しません。`);
                }
            }
            if (q.answer !== undefined && qType !== 'syntax') {
                const cleanAnswer = cleanForCompare(q.answer);
                const hasAnswer = q.choices.some(opt => cleanForCompare(opt) === cleanAnswer);
                if (!hasAnswer) {
                    errors.push(`[悪問] 指定された解答 'answer' ("${q.answer}") が、選択肢 'choices' ${JSON.stringify(q.choices)} の中に存在しません。`);
                }
            }

            // Check correctAnswerIndex bounds
            if (q.correctAnswerIndex !== undefined) {
                const idx = Number(q.correctAnswerIndex);
                if (isNaN(idx) || idx < 0 || idx >= q.choices.length) {
                    errors.push(`correctAnswerIndex (${q.correctAnswerIndex}) が範囲外です（choices配列の長さ: ${q.choices.length}）。`);
                }
            }
        }
    }

    // Rule 5: Distractors matching (Advanced Adaptive grammar)
    if (q.distractors && (hasOptions || hasChoices)) {
        const opts = q.options || q.choices;
        const correctVal = q.correct || q.answer;
        const keys = Object.keys(q.distractors);

        for (const distractorKey of keys) {
            const hasDistractor = opts.some(opt => cleanForCompare(opt) === cleanForCompare(distractorKey));
            if (!hasDistractor) {
                warnings.push(`distractorsの解説キー "${distractorKey}" が、選択肢配列 ${JSON.stringify(opts)} の中に含まれていません。`);
            }
            if (correctVal && cleanForCompare(distractorKey) === cleanForCompare(correctVal)) {
                errors.push(`[悪問/致命的] 誤答解説 'distractors' 内のキー "${distractorKey}" が、正解値 "${correctVal}" と重複しています！ユーザーが正解を選んだ際、誤答解説が表示されるバグになります。`);
            }
        }
    }

    // Rule 6: Syntax specific slot count alignment
    if (qType === 'syntax') {
        if (q.display && q.choices) {
            const slotsMarker = q.display.match(/(＿＿|★)/g) || [];
            if (slotsMarker.length > 0 && slotsMarker.length !== q.choices.length) {
                warnings.push(`構文スロット数 (${slotsMarker.length}) が、選択肢数 (${q.choices.length}) と一致していません。 display: "${q.display}"`);
            }
        }
    }

    return { errors, warnings };
}

// Main Execution
const allFiles = getFilesRecursively(DATA_DIR);
console.log(`${CYAN}🔍 合計 ${allFiles.length} 個のデータファイルをスキャン中...${RESET}\n`);

let globalErrorsCount = 0;
let globalWarningsCount = 0;
let globalCheckedCount = 0;
let failedFilesCount = 0;

const idMap = new Map(); // id -> fileRelativePath

for (const filePath of allFiles) {
    const relativePath = path.relative(DATA_DIR, filePath);
    let exportsObj;
    
    try {
        if (filePath.endsWith('.json')) {
            const raw = fs.readFileSync(filePath, 'utf8');
            exportsObj = { default: JSON.parse(raw) };
        } else {
            exportsObj = loadESMFile(filePath);
        }
    } catch (e) {
        console.log(`${RED}❌ ファイル読み込み失敗: [${relativePath}]${RESET}`);
        console.log(`   エラー理由: ${e.message}\n`);
        failedFilesCount++;
        continue;
    }

    // Extract arrays from exports
    let questionPools = [];
    for (const key of Object.keys(exportsObj)) {
        const val = exportsObj[key];
        if (Array.isArray(val)) {
            questionPools.push({ name: key, data: val });
        } else if (val && typeof val === 'object' && Array.isArray(val.default)) {
            // JSON fallback structure
            questionPools.push({ name: 'default', data: val.default });
        } else if (key === 'default' && Array.isArray(val)) {
            questionPools.push({ name: 'default', data: val });
        }
    }

    let fileHasIssue = false;
    const fileReport = [];
    const processedIdsInFile = new Set();

    for (const pool of questionPools) {
        let index = 0;
        for (const q of pool.data) {
            index++;
            globalCheckedCount++;
            
            // Check for cross-file duplicate ID
            if (q.id) {
                if (processedIdsInFile.has(q.id)) {
                    continue;
                }
                processedIdsInFile.add(q.id);

                if (idMap.has(q.id)) {
                    const prevFile = idMap.get(q.id);
                    globalErrorsCount++;
                    fileHasIssue = true;
                    fileReport.push(`${RED}  [ERROR] Q${index} (ID: ${q.id}): ID重複バグ！ (既に ${prevFile} に登録されています)${RESET}`);
                } else {
                    idMap.set(q.id, relativePath);
                }
            }

            const { errors, warnings } = validateQuestion(q, relativePath);

            if (errors.length > 0) {
                fileHasIssue = true;
                for (const err of errors) {
                    globalErrorsCount++;
                    fileReport.push(`${RED}  [ERROR] Q${index} (ID: ${q.id || 'N/A'}): ${err}${RESET}`);
                }
            }

            if (warnings.length > 0) {
                fileHasIssue = true;
                for (const wrn of warnings) {
                    globalWarningsCount++;
                    fileReport.push(`${YELLOW}  [WARN]  Q${index} (ID: ${q.id || 'N/A'}): ${wrn}${RESET}`);
                }
            }
        }
    }

    if (fileHasIssue) {
        console.log(`${BOLD}${YELLOW}⚠️  問題検出: [${relativePath}]${RESET}`);
        for (const line of fileReport) {
            console.log(line);
        }
        console.log('');
    }
}

// Generate JSON report for truncated output inspection
const reportPath = path.join(__dirname, '..', 'validation_report.json');
const reportData = {
    summary: {
        totalFilesScanned: allFiles.length,
        totalFailedToLoad: failedFilesCount,
        totalQuestionsChecked: globalCheckedCount,
        totalErrors: globalErrorsCount,
        totalWarnings: globalWarningsCount
    },
    issues: []
};

// We will also rebuild issues for the JSON file to check programmatically
for (const filePath of allFiles) {
    const relativePath = path.relative(DATA_DIR, filePath);
    let exportsObj;
    try {
        if (filePath.endsWith('.json')) {
            exportsObj = { default: JSON.parse(fs.readFileSync(filePath, 'utf8')) };
        } else {
            exportsObj = loadESMFile(filePath);
        }
    } catch (e) {
        reportData.issues.push({ file: relativePath, qIndex: null, id: null, type: 'LOAD_ERROR', message: e.message });
        continue;
    }

    let questionPools = [];
    for (const key of Object.keys(exportsObj)) {
        const val = exportsObj[key];
        if (Array.isArray(val)) {
            questionPools.push({ name: key, data: val });
        } else if (val && typeof val === 'object' && Array.isArray(val.default)) {
            questionPools.push({ name: 'default', data: val.default });
        } else if (key === 'default' && Array.isArray(val)) {
            questionPools.push({ name: 'default', data: val });
        }
    }

    const fileIds = new Set();
    for (const pool of questionPools) {
        let index = 0;
        for (const q of pool.data) {
            index++;
            if (q.id) {
                // local duplicate check in report
                if (fileIds.has(q.id)) {
                    continue;
                }
                fileIds.add(q.id);
            }
            const { errors, warnings } = validateQuestion(q, relativePath);
            for (const err of errors) {
                reportData.issues.push({ file: relativePath, qIndex: index, id: q.id || null, type: 'ERROR', message: err });
            }
            for (const wrn of warnings) {
                reportData.issues.push({ file: relativePath, qIndex: index, id: q.id || null, type: 'WARNING', message: wrn });
            }
        }
    }
}

fs.writeFileSync(reportPath, JSON.stringify(reportData, null, 2), 'utf8');

console.log(`======================================`);
console.log(`${BOLD}${BLUE}📊 検証完了サマリー:${RESET}`);
console.log(`  - スキャン完了ファイル数: ${allFiles.length}`);
console.log(`  - 読み込み失敗ファイル数: ${failedFilesCount}`);
console.log(`  - スキャンした総問題数:   ${globalCheckedCount}`);
console.log(`  - ${RED}検出した重大エラー数: ${globalErrorsCount}${RESET}`);
console.log(`  - ${YELLOW}検出した軽微な警告数: ${globalWarningsCount}${RESET}`);
console.log(`  - レポート保存先: frontend/validation_report.json`);
console.log(`======================================`);

if (globalErrorsCount > 0) {
    console.log(`\n${RED}${BOLD}❌ 整合性エラーが検出されました。これらのバグ・悪問は修正が必要です。${RESET}`);
    process.exit(1);
} else {
    console.log(`\n${GREEN}${BOLD}✅ 完璧です！すべてのクイズデータが整合性テストをパスしました！${RESET}`);
    process.exit(0);
}

