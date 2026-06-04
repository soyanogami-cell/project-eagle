import { eiken_pre1_vocab_questions } from '../frontend/src/data/courses/eiken_pre1/vocab_units.js';

console.log('Total vocab questions:', eiken_pre1_vocab_questions.length);
if (eiken_pre1_vocab_questions.length > 200) {
    const newlyAdded = eiken_pre1_vocab_questions.slice(200);
    console.log('Newly added vocab count:', newlyAdded.length);
    newlyAdded.forEach((q, idx) => {
        console.log(`${idx + 201}: ID=${q.id}, Question=${q.question}`);
    });
} else {
    console.log('No new questions added yet (length <= 200)');
}
