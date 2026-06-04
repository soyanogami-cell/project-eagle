const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'frontend', 'src', 'data');
const FILES = [
    'questions_n3_reading.js',
    'questions_n3_reading_short.js',
    'questions_n3_reading_mid.js',
    'questions_n3_reading_long.js',
    'questions_n3_reading_info.js'
];

function loadQuestions(filename) {
    const filePath = path.join(DATA_DIR, filename);
    if (!fs.existsSync(filePath)) {
        console.error(`File not found: ${filePath}`);
        return [];
    }
    const content = fs.readFileSync(filePath, 'utf8');
    
    // Find the main array export
    const exportMatch = content.match(/export const (\w+)\s*=\s*\[/);
    if (!exportMatch) return [];
    
    let tempContent = content
        .replace(/^import\s+.*$/gm, '')
        .replace(/export const/g, 'const')
        .replace(/export default/g, 'const _default =');
        
    const tempFile = path.join(__dirname, `_temp_validator_${filename.replace('.js', '.cjs')}`);
    fs.writeFileSync(tempFile, tempContent + `\nmodule.exports = ${exportMatch[1]};`);
    
    let questions = [];
    try {
        delete require.cache[require.resolve(tempFile)];
        questions = require(tempFile);
    } catch (e) {
        console.error(`❌ Failed to parse ${filename}: ${e.message}`);
    } finally {
        if (fs.existsSync(tempFile)) {
            fs.unlinkSync(tempFile);
        }
    }
    return questions;
}

function runAudit() {
    console.log("=== RIGOROUS N3 PRONUNCIATION AUDIT STARTED ===");
    let errorsFound = 0;
    
    for (const file of FILES) {
        const questions = loadQuestions(file);
        if (questions.length === 0) continue;
        
        console.log(`\n📂 Analyzing ${file} (${questions.length} questions)...`);
        
        questions.forEach((q, idx) => {
            const label = `${file} (ID: ${q.id || 'N/A'}, Question #${idx + 1})`;
            
            // 1. Kanji check in pronunciation
            const kanjiRegex = /[\u4e00-\u9faf\u3005]/;
            
            if (q.pronunciation && kanjiRegex.test(q.pronunciation)) {
                const matchedKanji = q.pronunciation.match(/[\u4e00-\u9faf\u3005]/g).join('');
                console.error(`❌ [KANJI IN PRONUNCIATION] ${label}: Found kanji "${matchedKanji}" in pronunciation.`);
                errorsFound++;
            }
            
            if (q.q_pronunciation && kanjiRegex.test(q.q_pronunciation)) {
                const matchedKanji = q.q_pronunciation.match(/[\u4e00-\u9faf\u3005]/g).join('');
                console.error(`❌ [KANJI IN Q_PRONUNCIATION] ${label}: Found kanji "${matchedKanji}" in q_pronunciation.`);
                errorsFound++;
            }
            
            // 2. Adnominal verb + 力 (ちから vs りょく) check
            // E.g. "理解する力", "考える力", "生きる力", "書く力" etc.
            // If the passage text contains: [Verb Ending] + 力, the pronunciation must contain [Verb Ending Hiragana] + ちから, NOT りょく
            const verbChikaraPatterns = [
                { pattern: /理解する力/, expected: /りかいするちから/ },
                { pattern: /考える力/, expected: /かんがえるちから/ },
                { pattern: /書く力/, expected: /かくちから/ },
                { pattern: /読む力/, expected: /よむちから/ },
                { pattern: /生きる力/, expected: /いきるちから/ },
                { pattern: /信じる力/, expected: /しんじるちから/ },
                { pattern: /伝える力/, expected: /つたえるちから/ },
                { pattern: /働く力/, expected: /はたらくちから/ },
                { pattern: /創造する力/, expected: /そうぞうするちから/ }
            ];
            
            verbChikaraPatterns.forEach(({ pattern, expected }) => {
                if (q.passage && pattern.test(q.passage)) {
                    if (q.pronunciation && !expected.test(q.pronunciation)) {
                        console.error(`❌ [SUSPICIOUS PRONUNCIATION] ${label}: Passage has "${pattern.source}", but pronunciation does not match "${expected.source}".`);
                        errorsFound++;
                    }
                }
            });
            
            // 3. Length discrepancy check
            // If pronunciation text is too short or too long compared to the passage
            if (q.passage && q.pronunciation) {
                const pLen = q.passage.length;
                const pronLen = q.pronunciation.length;
                const ratio = pronLen / pLen;
                
                // Usually hiragana length is between 80% to 200% of Japanese passage length
                if (ratio < 0.6 || ratio > 2.5) {
                    console.warn(`⚠️ [LENGTH DISCREPANCY] ${label}: Passage length = ${pLen}, Pronunciation length = ${pronLen} (Ratio: ${ratio.toFixed(2)}).`);
                }
            }
        });
    }
    
    console.log(`\n=== AUDIT COMPLETED. Errors found: ${errorsFound} ===`);
}

runAudit();
