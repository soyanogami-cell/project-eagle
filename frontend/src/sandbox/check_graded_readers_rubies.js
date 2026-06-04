import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Simple ES modules path resolution
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataFilePath = path.join(__dirname, '../data/questions_graded_readers.js');

console.log('Starting verification of Graded Readers rubies...');

// Since questions_graded_readers.js is a JS file that exports a default array,
// we can read it as text or try to parse it. Let's read it as text and parse it or use Regex.
// A simpler way is to dynamic import it or read it and eval/JSON.parse if possible.
// Because it's an ESM export, we can import it.
import(dataFilePath).then((module) => {
    const n5 = module.n5_graded_reader || [];
    const n4 = module.n4_graded_reader || [];
    const n3 = module.n3_graded_reader || [];
    const n2 = module.n2_graded_reader || [];
    const n1 = module.n1_graded_reader || [];
    const questions = [...n5, ...n4, ...n3, ...n2, ...n1];
    console.log(`Loaded ${questions.length} questions (N5: ${n5.length}, N4: ${n4.length}, N3: ${n3.length}, N2: ${n2.length}, N1: ${n1.length}).`);

    let errorsFound = 0;

    questions.forEach((q, idx) => {
        const checkText = (text, fieldName) => {
            if (!text || typeof text !== 'string') return;

            // 1. Check unbalanced parentheses
            const openCount = (text.match(/\(/g) || []).length;
            const closeCount = (text.match(/\)/g) || []).length;
            if (openCount !== closeCount) {
                console.error(`[ERR 1] Unbalanced parens in ${q.id} (${fieldName}): open=${openCount}, close=${closeCount}`);
                console.error(`  Text: "${text}"`);
                errorsFound++;
            }

            // 2. Check empty ruby brackets like ()
            if (text.includes('()')) {
                console.error(`[ERR 2] Empty ruby brackets '()' in ${q.id} (${fieldName})`);
                console.error(`  Text: "${text}"`);
                errorsFound++;
            }

            // 3. Extract all rubies and analyze the furigana part
            const rubyRegex = /([^\(]+?)\(([^)]+?)\)/g;
            let match;
            while ((match = rubyRegex.exec(text)) !== null) {
                const base = match[1];
                const ruby = match[2];

                // Suspect bugs checking:
                const isN543 = q.id.startsWith('gr_n5_') || q.id.startsWith('gr_n4_') || q.id.startsWith('gr_n3_');
                
                if (/[a-zA-Z]/.test(ruby)) {
                    if (!(ruby === 'moji ka' || ruby === 'chō' || ruby === 'kō' || ruby === 'tsū' || ruby === 'hyō')) {
                        console.error(`[ERR 3 - Latin] Latin characters inside furigana in ${q.id} (${fieldName}): base="${base}", ruby="${ruby}"`);
                        errorsFound++;
                    }
                }
                
                if (isN543 && /[\u4e00-\u9faf]/.test(ruby)) {
                    console.error(`[ERR 4 - Kanji in N5/4/3] Kanji found inside furigana brackets in ${q.id} (${fieldName}): base="${base}", ruby="${ruby}"`);
                    errorsFound++;
                }

                if (/[_@#$%\^&*+=|\\~`{}<>]/.test(ruby)) {
                    console.error(`[ERR 5 - Symbol] Strange symbols inside furigana in ${q.id} (${fieldName}): base="${base}", ruby="${ruby}"`);
                    errorsFound++;
                }

                // Check if the ruby length is abnormally long (e.g. over 15 characters, which suggests a parsing/splitting issue)
                if (ruby.length > 15) {
                    console.warn(`[WARN 4] Abnormally long ruby in ${q.id} (${fieldName}): base="${base}", ruby="${ruby}"`);
                }
            }
        };

        checkText(q.passage, 'passage');
        checkText(q.question, 'question');
        if (Array.isArray(q.answers)) {
            q.answers.forEach((a, i) => checkText(a, `answers[${i}]`));
        }
        if (Array.isArray(q.wrong_answers)) {
            q.wrong_answers.forEach((wa, i) => checkText(wa, `wrong_answers[${i}]`));
        }
    });

    console.log(`\nVerification complete. Found ${errorsFound} errors.`);
    process.exit(errorsFound > 0 ? 1 : 0);
}).catch((err) => {
    console.error('Failed to load questions:', err);
    process.exit(1);
});
