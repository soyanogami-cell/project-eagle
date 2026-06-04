import { n3_s_1 } from './frontend/src/data/questions_n3_syntax_1.js';
import { n3_s_2 } from './frontend/src/data/questions_n3_syntax_2.js';

function auditDataset(dataset, name) {
    let missingAnswers = 0;
    let malformedAnswers = 0;
    for (const q of dataset) {
        if (!q.answers) {
            console.error(`[${name}] Missing 'answers' array in ${q.id}`);
            missingAnswers++;
        } else if (!Array.isArray(q.answers)) {
            console.error(`[${name}] 'answers' is not an array in ${q.id}`);
            malformedAnswers++;
        } else if (q.answers.length === 0) {
            console.error(`[${name}] 'answers' is empty in ${q.id}`);
            malformedAnswers++;
        } else {
            for (const ans of q.answers) {
                if (!Array.isArray(ans)) {
                    console.error(`[${name}] Inside answers, element is not array in ${q.id}`);
                    malformedAnswers++;
                } else if (ans.length !== 4) {
                    console.error(`[${name}] Inside answers, element length is not 4 in ${q.id}`);
                    malformedAnswers++;
                }
            }
        }
    }
    console.log(`[${name}] Audit complete. Missing: ${missingAnswers}, Malformed: ${malformedAnswers}`);
}

auditDataset(n3_s_1, 'n3_s_1');
auditDataset(n3_s_2, 'n3_s_2');
