import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const files = [
    './frontend/src/data/questions_n3_syntax_1.js',
    './frontend/src/data/questions_n3_syntax_2.js'
];

const stripRuby = (text) => text.replace(/\([^)]+\)/g, '');

const run = async () => {
    for (const file of files) {
        try {
            const modulePath = path.resolve(__dirname, file);
            // Append timestamp to avoid caching issues during consecutive runs
            const module = await import(`file://${modulePath}?t=${Date.now()}`);
            const questions = module.default;

            questions.forEach((q, qIndex) => {
                if (q.type === 'syntax' && q.display && q.choices) {
                    const match = q.display.match(/^(.*?)(＿＿|★)\s*(＿＿|★)\s*(＿＿|★)\s*(＿＿|★)(.*)$/);
                    if (match) {
                        let prefix = match[1].trim();
                        let suffix = match[6].trim();
                        let suffixClean = stripRuby(suffix).replace(/[。、！？\s]/g, '');
                        let prefixClean = stripRuby(prefix).replace(/[。、！？\s]/g, '');
                        
                        let flaggedSuffix = false;
                        let flaggedPrefix = false;

                        for (let c of q.choices) {
                            const cleanC = stripRuby(c).replace(/[。、！？\s]/g, '');
                            if (cleanC.length > 0 && suffixClean.startsWith(cleanC)) {
                                console.log(`[Warning Dupe Suffix] ID: ${q.id}\nChoice: ${c}\nSuffix: ${suffix}\nDisplay: ${q.display}\nFile: ${file}\n---`);
                                flaggedSuffix = true;
                            }
                            if (cleanC.length > 0 && prefixClean.endsWith(cleanC)) {
                                console.log(`[Warning Dupe Prefix] ID: ${q.id}\nChoice: ${c}\nPrefix: ${prefix}\nDisplay: ${q.display}\nFile: ${file}\n---`);
                                flaggedPrefix = true;
                            }
                        }
                    } else {
                        console.log(`[Warning Regex Mismatch] ID: ${q.id} in ${file} - Display doesn't have 4 slots.`);
                    }
                }
            });
        } catch (e) {
            console.error("Error evaluating", file, e);
        }
    }
};

run();
