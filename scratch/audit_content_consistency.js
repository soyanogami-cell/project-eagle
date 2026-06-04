import fs from 'fs';
import { GRADED_READERS_METADATA } from '../frontend/src/data/graded_readers_metadata.js';

const dataPath = './frontend/src/data/questions_graded_readers.js';
console.log(`Auditing content consistency at: ${dataPath}`);

if (!fs.existsSync(dataPath)) {
    console.error("Data file does not exist!");
    process.exit(1);
}

const content = fs.readFileSync(dataPath, 'utf8');
const scriptToEval = content.replace(/export const /g, 'global.');
eval(scriptToEval);

const levels = ['n5', 'n4', 'n3', 'n2', 'n1'];
let totalErrors = 0;
let totalWarnings = 0;

let report = [];
function log(msg) {
    console.log(msg);
    report.push(msg);
}
function logError(msg) {
    console.error(msg);
    report.push('ERROR: ' + msg);
}
function logWarn(msg) {
    console.warn(msg);
    report.push('WARNING: ' + msg);
}

levels.forEach(level => {
    const arr = global[`${level}_graded_reader`];
    if (!arr) {
        logError(`Level ${level.toUpperCase()} array is missing!`);
        totalErrors++;
        return;
    }

    log(`\n--- Auditing Content Consistency for Level ${level.toUpperCase()} (${arr.length} chapters) ---`);

    // Group by 5 chapters (1 story = 5 chapters)
    for (let i = 0; i < arr.length; i += 5) {
        const storyIndex = (i / 5) + 1;
        const storyChapters = arr.slice(i, i + 5);
        
        const metadata = GRADED_READERS_METADATA[level][storyIndex];
        const storyTitleJa = metadata ? metadata.ja : 'Unknown';
        const storyTitleEn = metadata ? metadata.en : 'Unknown';

        log(`Story ${storyIndex}: ID ${storyChapters[0].id} to ${storyChapters[4].id} - "${storyTitleJa} (${storyTitleEn})"`);

        storyChapters.forEach((ch, idx) => {
            const english = ch.english || '';
            const passage = ch.passage || '';
            const japanese = ch.japanese || '';
            const explanationJa = (ch.explanation && ch.explanation.ja) || '';

            // 1. Verify there is no repetitive prefix "Title - Chapter X: ..." inside the english description
            const prefixMatch = english.match(/^(.*?)\s*-\s*Chapter\s*\d+\s*:\s*(.*?)\./i);
            if (prefixMatch) {
                logError(`Chapter ${idx + 1} (${ch.id}): Still contains redundant title prefix: "${prefixMatch[0]}"`);
                totalErrors++;
            }

            // 2. Perform cross-story contamination checks
            // E.g., Urashima Taro story shouldn't mention "Issun-boshi" or "magic mallet"
            if (storyTitleJa === '浦島太郎') {
                if (passage.includes('一寸法師') || english.toLowerCase().includes('issun') || japanese.includes('一寸法師')) {
                    logError(`Chapter ${idx + 1} (${ch.id}): Cross-pollution! Urashima Taro mentions "一寸法師 / Issun-boshi"`);
                    totalErrors++;
                }
                if (passage.includes('小槌') || english.toLowerCase().includes('mallet') || japanese.includes('小槌')) {
                    logError(`Chapter ${idx + 1} (${ch.id}): Cross-pollution! Urashima Taro mentions "小槌 / mallet"`);
                    totalErrors++;
                }
            }

            if (storyTitleJa === '一寸法師') {
                if (passage.includes('浦島') || english.toLowerCase().includes('urashima') || japanese.includes('浦島')) {
                    logError(`Chapter ${idx + 1} (${ch.id}): Cross-pollution! Issun-boshi mentions "浦島 / Urashima"`);
                    totalErrors++;
                }
            }

            if (storyTitleJa === '桃太郎') {
                if (passage.includes('浦島') || english.toLowerCase().includes('urashima') || japanese.includes('浦島')) {
                    logError(`Chapter ${idx + 1} (${ch.id}): Cross-pollution! Momotaro mentions "浦島 / Urashima"`);
                    totalErrors++;
                }
            }
        });
    }
});

log(`\n======================================`);
log(`Consistency Audit Finished.`);
log(`Total Errors: ${totalErrors}`);
log(`Total Warnings: ${totalWarnings}`);

fs.writeFileSync('./scratch/consistency_audit_report.txt', report.join('\n'), 'utf8');
console.log('Report saved to ./scratch/consistency_audit_report.txt');
