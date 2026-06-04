import { n3_s_1 } from './frontend/src/data/questions_n3_syntax_1.js';
import { n3_s_2 } from './frontend/src/data/questions_n3_syntax_2.js';

const all_n3 = [...n3_s_1, ...n3_s_2];

let ghostCount = 0;
for (const q of all_n3) {
    if (q.type !== 'syntax') continue;
    
    // Check if the answer exists in choices
    const answerMatch = q.answers.every(a => q.choices.includes(a));
    if (!answerMatch) {
         console.log(`[GHOST DATA] ID: ${q.id}`);
         console.log(`Choices: ${JSON.stringify(q.choices)}`);
         console.log(`Answers: ${JSON.stringify(q.answers)}`);
         console.log('---');
         ghostCount++;
    }
}
console.log(`Total Ghost Data Count: ${ghostCount}`);
