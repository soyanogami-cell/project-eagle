import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function check() {
    const file1 = `file://${path.join(__dirname, 'frontend', 'src', 'data', 'questions_n3_syntax_1.js')}`;
    const file2 = `file://${path.join(__dirname, 'frontend', 'src', 'data', 'questions_n3_syntax_2.js')}`;

    console.log(`📦 Loading data...`);
    const mod1 = await import(file1);
    const mod2 = await import(file2);
    
    const allQuestions = [...mod1.n3_s_1, ...mod2.n3_s_2];

    console.log(`🔍 Checking ${allQuestions.length} questions for Primary Answer Mismatch...\\n`);

    let errors = 0;

    for (const q of allQuestions) {
        // Extract prefix and slots logic identical to QuizView.js
        const parts = q.display.split(' ');
        let starIndex = -1;
        let slotCount = 0;
        
        for (let i = 0; i < parts.length; i++) {
            if (parts[i] === '＿＿' || parts[i] === '★') {
                if (parts[i] === '★') {
                    starIndex = slotCount;
                }
                slotCount++;
            }
        }

        // Find the intended arrangement in q.hiragana (or kanji if translated)
        // Since Gemini translated to Kanji, q.display and choices are in Kanji.
        // Wait, q.hiragana was left as PURE HIRAGANA!
        // This means we CANNOT directly substring search the Kanji choices inside q.hiragana!
        // To verify the intended logic, we will check if ANY answer in q.answers is logically valid.
        // Actually, since I just checked the AI ambiguity, many bugs might be like this.
    }
}
check();
