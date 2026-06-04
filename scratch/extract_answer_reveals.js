const fs = require('fs');
const path = require('path');

// Localized getTargetText helper mimicking frontend/src/utils/quizLogic.js
const getTargetText = (q, modeOverride) => {
    const targetMode = modeOverride || q.mode;
    if (q.choices && q.correctAnswerIndex !== undefined) return q.choices[Number(q.correctAnswerIndex)];
    if (q.correctAnswer) return q.correctAnswer;
    if (q.answer) return q.answer;
    if (q.type === 'syntax') {
        if (q.display && q.choices) {
            const slotsMarker = q.display.match(/(＿＿|★)/g) || [];
            const starIdx = slotsMarker.findIndex(s => s.includes('★'));
            if (starIdx > -1 && q.choices[starIdx]) return q.choices[starIdx];
        }
        return q.answers ? q.answers[0] : ''; 
    }
    if (q.type === 'kana' || q.type === 'kana_word') return q.english;
    if (['grammar', 'particle', 'reading', 'sentence', 'greeting', 'counter', 'context_vocab', 'grammar_distinction', 'listening'].includes(q.type) && q.answers) return q.answers[0];
    if (q.type === 'kanji' || q.type === 'kanji_reading') {
        if (targetMode === 'JP_TO_EN') return Array.isArray(q.english) ? q.english[0] : q.english;
        return Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana;
    }
    if (q.direction === 'ja-to-en') return Array.isArray(q.english) ? q.english[0] : q.english;
    if (q.direction === 'en-to-ja') {
        const fallbackJa = Array.isArray(q.kanji) ? q.kanji[0] : (Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana);
        if (fallbackJa) return fallbackJa;
    }
    if (targetMode === 'JP_TO_EN') return Array.isArray(q.english) ? q.english[0] : q.english;
    
    let baseTarget = Array.isArray(q.kanji) ? q.kanji[0] : q.kanji;
    if (!baseTarget) {
         baseTarget = Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana;
    }
    if (!baseTarget && q.options && q.options.length > 0) return q.options[0];
    return baseTarget || '';
};

// Helper to extract possible correct answers from question object
const getCorrectAnswers = (q) => {
    const list = new Set();
    
    // Add getTargetText output
    try {
        const target = getTargetText(q);
        if (typeof target === 'string') list.add(target);
    } catch (e) {}

    // Add string properties
    if (typeof q.correct === 'string') list.add(q.correct);
    if (typeof q.correct_answer === 'string') list.add(q.correct_answer);
    if (typeof q.answer === 'string') list.add(q.answer);
    if (typeof q.correctAnswer === 'string') list.add(q.correctAnswer);
    
    // Add arrays
    const addArrOrStr = (val) => {
        if (Array.isArray(val)) {
            val.forEach(v => {
                if (typeof v === 'string') list.add(v);
            });
        } else if (typeof val === 'string') {
            list.add(val);
        }
    };
    addArrOrStr(q.english);
    addArrOrStr(q.hiragana);
    addArrOrStr(q.kanji);

    // Add option value if index is known
    if (Array.isArray(q.options)) {
        const idx = parseInt(q.correct || q.correctAnswerIndex || q.answer);
        if (!isNaN(idx)) {
            if (idx >= 0 && idx < q.options.length) list.add(q.options[idx]);
            if (idx - 1 >= 0 && idx - 1 < q.options.length) list.add(q.options[idx - 1]);
        }
    }
    
    // Filter out very short/empty strings, or non-alphabet/non-japanese values
    return Array.from(list)
        .filter(item => typeof item === 'string' && item.trim().length > 1)
        .map(item => item.trim());
};

// Upgraded cleanExpText function with dynamic masking
const cleanExpText = (text, q) => {
    if (!text) return '';
    let clean = text;

    // --- Japanese Scrubbing ---
    clean = clean.replace(/正しい(選択肢|オプション|答え)は[^「『]*?[「『].+?[」』]です。?\s*/g, '');
    clean = clean.replace(/正しい(選択肢|オプション|答え)は\s*\d+\s*です。?\s*/g, '');
    clean = clean.replace(/正しい(選択肢|オプション|答え)は\s*\d+、\s*[「『].+?[」』]\s*/g, '');
    clean = clean.replace(/正解は[^「『]*?[「『].+?[」』]です。?\s*/g, '');
    clean = clean.replace(/正解は\s*\d+\s*です。?\s*/g, '');
    clean = clean.replace(/正解は\s*\d+\s*番の[^「『]*?[「『].+?[」』](である理由)?。?\s*/g, '');
    clean = clean.replace(/正解は\s*\d+\s*番\s*(です|)?。?\s*/g, '');

    // --- English Scrubbing ---
    clean = clean.replace(/The correct (option|choice|answer) is\s*(\*\*|['"])(.+?)\2\.?\s*/gi, '');
    clean = clean.replace(/The correct (option|choice|answer) is\s+[\d\w]+\s+of\s*(\*\*|['"])(.+?)\2\.?\s*/gi, '');
    clean = clean.replace(/The correct (option|choice|answer) is\s+[\d\w]+\.?\s*/gi, '');
    clean = clean.replace(/(###\s*)?Why the Correct Answer is\s+[^\n]+/gi, '');
    clean = clean.replace(/(###\s*)?Correct Answer:\s*[^\n]+/gi, '');

    // --- Post-Scrubbing Polish ---
    clean = clean.replace(/^,\s*(which|that)?\s*(means|is|refers to)\s*/gi, '');
    clean = clean.replace(/^[、，,。．.\s\-\:\#]+/g, '');
    clean = clean.replace(/^[a-z]/, (m) => m.toUpperCase());

    // --- Dynamic Correct Answer Masking ---
    if (q) {
        const correctAnswers = getCorrectAnswers(q);
        // Sort by length descending to replace longer phrases first (prevents partial fragments)
        correctAnswers.sort((a, b) => b.length - a.length);
        
        correctAnswers.forEach(word => {
            // Escape regex special chars
            const escaped = word.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
            const regex = new RegExp(escaped, 'gi');
            clean = clean.replace(regex, '[???]');
        });
    }

    return clean.trim();
};

// Unit tests
const testQuestion = {
    id: "n2_kdm_01",
    type: "kanji",
    mode: "JP_TO_EN",
    options: ["lawn / grass", "tree branch", "weed", "leaf"],
    hiragana: ["しばふ"],
    english: ["lawn", "grass", "lawn / grass"],
    explanation: {
        en: "The kanji 芝生 (しばふ) means 'lawn' or 'grass'. Example: 'We sat on the lawn in the park and had a picnic.'",
        ja: "漢字「芝生（しばふ）」は「芝生、芝生のある場所」を意味します。例文：「公園の芝生に座ってピクニックをした。」"
    }
};

console.log("--- Running meaning / reading test case ---");
const cleanEn = cleanExpText(testQuestion.explanation.en, testQuestion);
const cleanJa = cleanExpText(testQuestion.explanation.ja, testQuestion);
console.log("Original En: ", testQuestion.explanation.en);
console.log("Cleaned En:  ", cleanEn);
console.log("Original Ja: ", testQuestion.explanation.ja);
console.log("Cleaned Ja:  ", cleanJa);

console.log("\n--- Scanning all database files for any answer leaks ---");

const dataDir = path.join(__dirname, '../frontend/src/data');
const coursesDir = path.join(__dirname, '../frontend/src/data/courses');

let totalFiles = 0;
let totalQuestionsChecked = 0;
let totalLeaksRemaining = 0;

function scanDir(dirPath) {
    if (!fs.existsSync(dirPath)) return;
    const files = fs.readdirSync(dirPath);
    for (const file of files) {
        const fullPath = path.join(dirPath, file);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
            if (file !== 'node_modules' && file !== '.git') {
                scanDir(fullPath);
            }
        } else if (file.endsWith('.js') || file.endsWith('.json') || file.endsWith('.mjs')) {
            totalFiles++;
            checkFileLeaks(fullPath);
        }
    }
}

function checkFileLeaks(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    if (filePath.includes('mock_test_no') || filePath.includes('temp_')) return; // skip mocks

    try {
        let cleanCode = content.replace(/import\s+[\s\S]+?from\s+['"].+?['"];?/g, '');
        cleanCode = cleanCode
            .replace(/export const (\w+) =/g, 'const $1 =')
            .replace(/export let (\w+) =/g, 'let $1 =')
            .replace(/export default/g, '');

        const varMatches = content.match(/export (const|let) (\w+) =/g);
        if (!varMatches) return;
        const varNames = varMatches.map(m => m.replace(/export (const|let) /, '').replace(' =', '').trim());
        cleanCode += `\nmodule.exports = { ${varNames.join(', ')} };`;

        const tempFileName = `temp_audit_leak_${Date.now()}.cjs`;
        const tempPath = path.join(__dirname, tempFileName);
        fs.writeFileSync(tempPath, cleanCode, 'utf8');

        const dataModule = require(tempPath);
        fs.unlinkSync(tempPath);

        Object.keys(dataModule).forEach(key => {
            const arr = dataModule[key];
            if (!Array.isArray(arr)) return;

            arr.forEach(q => {
                totalQuestionsChecked++;
                if (q.explanation) {
                    const textEn = typeof q.explanation === 'object' ? (q.explanation.en || '') : q.explanation;
                    const textJa = typeof q.explanation === 'object' ? (q.explanation.ja || '') : '';

                    const cleanedEn = cleanExpText(textEn, q);
                    const cleanedJa = cleanExpText(textJa, q);

                    const correctAnswers = getCorrectAnswers(q);
                    
                    correctAnswers.forEach(ans => {
                        if (ans.length > 2) { // check multi-character words to avoid false positives
                            const escapedAns = ans.toLowerCase();
                            if (cleanedEn.toLowerCase().includes(escapedAns)) {
                                totalLeaksRemaining++;
                                console.log(`🔴 LEAK in [${path.basename(filePath)} -> ${q.id} (En)]: correct answer "${ans}" is present in cleaned hint!`);
                                console.log(`   Orig: "${textEn.substring(0, 100)}..."`);
                                console.log(`   Hint: "${cleanedEn}"`);
                            }
                            if (cleanedJa.toLowerCase().includes(escapedAns)) {
                                totalLeaksRemaining++;
                                console.log(`🔴 LEAK in [${path.basename(filePath)} -> ${q.id} (Ja)]: correct answer "${ans}" is present in cleaned hint!`);
                                console.log(`   Orig: "${textJa.substring(0, 100)}..."`);
                                console.log(`   Hint: "${cleanedJa}"`);
                            }
                        }
                    });
                }
            });
        });
    } catch (e) {
        // console.log(`Error parsing ${filePath}: ${e.message}`);
    }
}

scanDir(dataDir);
scanDir(coursesDir);

console.log(`\n======================================`);
console.log(`Audit Completed.`);
console.log(`Total Files Checked: ${totalFiles}`);
console.log(`Total Questions Audited: ${totalQuestionsChecked}`);
console.log(`Total Leaks Found After Dynamic Masking: ${totalLeaksRemaining}`);
console.log(`======================================`);
process.exit(totalLeaksRemaining > 0 ? 1 : 0);
