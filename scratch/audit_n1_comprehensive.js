const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'frontend', 'src', 'data');
const coursesDir = path.join(dataDir, 'courses', 'jlpt_n1');

const filesToCheck = [
    // Under frontend/src/data
    { dir: dataDir, name: 'questions_jlpt_n1.js' },
    { dir: dataDir, name: 'questions_n1_conjugations_v2.js' },
    { dir: dataDir, name: 'questions_n1_context_adj.js' },
    { dir: dataDir, name: 'questions_n1_context_nouns.js' },
    { dir: dataDir, name: 'questions_n1_context_verbs.js' },
    { dir: dataDir, name: 'questions_n1_context_vocab_v2.js' },
    { dir: dataDir, name: 'questions_n1_grammar_dist_v2.js' },
    { dir: dataDir, name: 'questions_n1_greetings_v2.js' },
    { dir: dataDir, name: 'questions_n1_kanji_vol1.js' },
    { dir: dataDir, name: 'questions_n1_kanji_vol2.js' },
    { dir: dataDir, name: 'questions_n1_kanji_vol3.js' },
    { dir: dataDir, name: 'questions_n1_kanji_vol4.js' },
    { dir: dataDir, name: 'questions_n1_kanji_vol5.js' },
    { dir: dataDir, name: 'questions_n1_kanji_vol6.js' },
    { dir: dataDir, name: 'questions_n1_kanji_vol7.js' },
    { dir: dataDir, name: 'questions_n1_kanji_vol8.js' },
    { dir: dataDir, name: 'questions_n1_kanji_vol9.js' },
    { dir: dataDir, name: 'questions_n1_kanji_vol10.js' },
    { dir: dataDir, name: 'questions_n1_particles_v2.js' },
    { dir: dataDir, name: 'questions_n1_reading_v2.js' },
    { dir: dataDir, name: 'questions_n1_syntax_v2.js' },
    { dir: dataDir, name: 'questions_n1_yojijukugo.js' },
    { dir: dataDir, name: 'seo_kanji_n1.js' },

    // Under frontend/src/data/courses/jlpt_n1
    { dir: coursesDir, name: 'listening_integrated_custom.js' },
    { dir: coursesDir, name: 'listening_overview_custom.js' },
    { dir: coursesDir, name: 'listening_point_custom.js' },
    { dir: coursesDir, name: 'listening_quick_response_custom.js' },
    { dir: coursesDir, name: 'listening_task_custom.js' }
];

console.log("Analyzing all leaf N1 data files...");

let totalErrors = 0;
let filesWithGaps = [];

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

        const tempFileName = `temp_audit_n1_${name.replace('.js', '')}_${Date.now()}.cjs`;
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
                if (!q.explanation && !q.hint) {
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
                    console.log(`   🚨 Missing 'explanation' or 'hint': ${missingExplanation}`);
                    missingExplanationDetails.slice(0, 10).forEach(item => {
                        console.log(`     - ID: ${item.id} (${(item.question || "").substring(0, 45)}...)`);
                    });
                    if (missingExplanation > 10) {
                        console.log(`     - ... and ${missingExplanation - 10} more`);
                    }
                    totalErrors += missingExplanation;
                }
                if (listeningKeywordMismatch.length > 0) {
                    console.log(`   🚨 Listening keyword mismatch: ${listeningKeywordMismatch.length}`);
                    listeningKeywordMismatch.slice(0, 10).forEach(item => {
                        console.log(`     - ID: ${item.id}: ${item.error} (Keyword: "${item.keyword}")`);
                    });
                    if (listeningKeywordMismatch.length > 10) {
                        console.log(`     - ... and ${listeningKeywordMismatch.length - 10} more`);
                    }
                    totalErrors += listeningKeywordMismatch.length;
                }
                filesWithGaps.push({ file: name, key, missingExplanation, listeningKeywordMismatch: listeningKeywordMismatch.length });
            } else {
                console.log(`✅ File: ${name} (Array: ${key}) -> ${total} questions OK`);
            }
        });

     } catch (e) {
        console.log(`❌ Error parsing ${name}: ${e.message}`);
        totalErrors++;
     }
});

console.log(`\n======================================`);
console.log(`Audit Completed.`);
console.log(`Files with Gaps: ${filesWithGaps.length}`);
console.log(`Total errors/gaps found: ${totalErrors}`);
if (filesWithGaps.length > 0) {
    console.log(`Details:`);
    filesWithGaps.forEach(f => {
        console.log(`  - ${f.file} (${f.key}): missingExp=${f.missingExplanation}, mismatches=${f.listeningKeywordMismatch}`);
    });
}
console.log(`======================================`);
process.exit(totalErrors > 0 ? 1 : 0);
