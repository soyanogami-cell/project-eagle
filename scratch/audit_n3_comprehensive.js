const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'frontend', 'src', 'data');
const coursesDir = path.join(dataDir, 'courses', 'jlpt_n3');

const filesToCheck = [
    // Under frontend/src/data
    { dir: dataDir, name: 'questions_n3_adjectives_others.js' },
    { dir: dataDir, name: 'questions_n3_business_honorifics.js' },
    { dir: dataDir, name: 'questions_n3_conjugations.js' },
    { dir: dataDir, name: 'questions_n3_contextual_nouns.js' },
    { dir: dataDir, name: 'questions_n3_grammar_v1.js' },
    { dir: dataDir, name: 'questions_n3_grammar_v1_followup.js' },
    { dir: dataDir, name: 'questions_n3_grammar_v2.js' },
    { dir: dataDir, name: 'questions_n3_grammar_v2_followup.js' },
    { dir: dataDir, name: 'questions_n3_greetings.js' },
    { dir: dataDir, name: 'questions_n3_kanji.js' },
    { dir: dataDir, name: 'questions_n3_master_final.js' },
    { dir: dataDir, name: 'questions_n3_nouns.js' },
    { dir: dataDir, name: 'questions_n3_particles.js' },
    { dir: dataDir, name: 'questions_n3_reading.js' },
    { dir: dataDir, name: 'questions_n3_reading_info.js' },
    { dir: dataDir, name: 'questions_n3_reading_long.js' },
    { dir: dataDir, name: 'questions_n3_reading_mid.js' },
    { dir: dataDir, name: 'questions_n3_reading_short.js' },
    { dir: dataDir, name: 'questions_n3_syntax_1.js' },
    { dir: dataDir, name: 'questions_n3_syntax_2.js' },
    { dir: dataDir, name: 'questions_n3_verbs.js' },
    { dir: dataDir, name: 'n3_kanji_business_advanced.js' },
    { dir: dataDir, name: 'n3_kanji_business_basic.js' },
    { dir: dataDir, name: 'n3_kanji_business_master.js' },
    { dir: dataDir, name: 'n3_kanji_daily_advanced.js' },
    { dir: dataDir, name: 'n3_kanji_daily_basic.js' },
    { dir: dataDir, name: 'n3_kanji_daily_master.js' },

    // Under frontend/src/data/courses/jlpt_n3
    { dir: coursesDir, name: 'listening_expression_custom.js' },
    { dir: coursesDir, name: 'listening_overview_custom.js' },
    { dir: coursesDir, name: 'listening_point_custom.js' },
    { dir: coursesDir, name: 'listening_quick_response_custom.js' },
    { dir: coursesDir, name: 'listening_task_custom.js' }
];

console.log("Analyzing all leaf N3 data files...");

let totalErrors = 0;

filesToCheck.forEach(({ dir, name }) => {
    const filePath = path.join(dir, name);
    if (!fs.existsSync(filePath)) {
        console.log(`[WARNING] File does not exist: ${name}`);
        return;
    }

    const content = fs.readFileSync(filePath, 'utf8');

    try {
        // Strip imports (since we are executing leaf files that don't need imports for local structure)
        let cleanCode = content.replace(/import\s+[\s\S]+?from\s+['"].+?['"];?/g, '');

        // Convert export const/let to standard vars
        cleanCode = cleanCode
            .replace(/export const (\w+) =/g, 'const $1 =')
            .replace(/export let (\w+) =/g, 'let $1 =')
            .replace(/export default/g, '');

        const varMatches = content.match(/export (const|let) (\w+) =/g);
        if (varMatches) {
            const varNames = varMatches.map(m => m.replace(/export (const|let) /, '').replace(' =', '').trim());
            cleanCode += `\nmodule.exports = { ${varNames.join(', ')} };`;
        }

        const tempFileName = `temp_${name.replace('.js', '')}_${Date.now()}.cjs`;
        const tempPath = path.join(__dirname, tempFileName);
        fs.writeFileSync(tempPath, cleanCode, 'utf8');

        const dataModule = require(tempPath);
        fs.unlinkSync(tempPath); // cleanup

        Object.keys(dataModule).forEach(key => {
            const arr = dataModule[key];
            if (!Array.isArray(arr)) return;

            let missingExplanation = 0;
            let missingHint = 0;
            let total = arr.length;
            let missingExplanationDetails = [];
            let listeningKeywordMismatch = [];

            arr.forEach((q, idx) => {
                if (!q.explanation) {
                    missingExplanation++;
                    missingExplanationDetails.push({ id: q.id || `idx_${idx}`, question: q.japanese || q.question });
                }

                // If listening question, check hint_keyword matches script
                if (q.type === 'listening' || q.script) {
                    if (!q.hint_keyword && !q.hint) {
                        missingHint++;
                    } else if (q.hint_keyword) {
                        // verify hint_keyword matches something in the script
                        if (!q.script || !Array.isArray(q.script)) {
                            listeningKeywordMismatch.push({ id: q.id, error: "Listening question has no script array" });
                        } else {
                            let found = false;
                            let combinedText = "";
                            q.script.forEach(line => {
                                const plainText = (line.text || "").replace(/\[(.*?)\]\((.*?)\)/g, '$1');
                                combinedText += plainText + " ";
                                if (plainText.includes(q.hint_keyword)) {
                                    found = true;
                                }
                            });
                            if (!found) {
                                // check normalized match by stripping spaces and symbols
                                const normScript = combinedText.replace(/[\s\n\[\]()（）.,?!。、！？]/g, "");
                                const normKeyword = q.hint_keyword.replace(/[\s\n\[\]()（）.,?!。、！？]/g, "");
                                if (!normScript.includes(normKeyword)) {
                                    listeningKeywordMismatch.push({
                                        id: q.id,
                                        keyword: q.hint_keyword,
                                        error: "hint_keyword not found in script lines"
                                    });
                                }
                            }
                        }
                    }
                } else {
                    // For non-listening, check hint fallback
                    if (!q.hint && !q.explanation) {
                        missingHint++;
                    }
                }
            });

            if (missingExplanation > 0 || listeningKeywordMismatch.length > 0) {
                console.log(`\n❌ File: ${name} (Array: ${key})`);
                console.log(`   Total Questions: ${total}`);
                if (missingExplanation > 0) {
                    console.log(`   🚨 Missing 'explanation': ${missingExplanation}`);
                    missingExplanationDetails.forEach(item => {
                        console.log(`     - ID: ${item.id} (${(item.question || "").substring(0, 40)}...)`);
                    });
                    totalErrors += missingExplanation;
                }
                if (listeningKeywordMismatch.length > 0) {
                    console.log(`   🚨 Listening keyword mismatch: ${listeningKeywordMismatch.length}`);
                    listeningKeywordMismatch.forEach(item => {
                        console.log(`     - ID: ${item.id}: ${item.error} (Keyword: "${item.keyword}")`);
                    });
                    totalErrors += listeningKeywordMismatch.length;
                }
            } else {
                console.log(`✅ File: ${name} (Array: ${key}) -> ${total} questions OK`);
            }
        });

    } catch (e) {
        console.log(`❌ Error parsing ${name}: ${e.message}`);
        totalErrors++;
    }
});

console.log(`\nAudit Completed. Total errors/gaps found: ${totalErrors}`);
process.exit(totalErrors > 0 ? 1 : 0);
