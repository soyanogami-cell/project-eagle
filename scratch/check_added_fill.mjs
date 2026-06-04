import { eiken_pre1_fill_in_blank_questions } from '../frontend/src/data/courses/eiken_pre1/vocab_units.js';

console.log('Total fill-in-blank questions:', eiken_pre1_fill_in_blank_questions.length);
if (eiken_pre1_fill_in_blank_questions.length > 200) {
    const newlyAdded = eiken_pre1_fill_in_blank_questions.slice(200);
    console.log('Newly added fill-in-blank count:', newlyAdded.length);
    newlyAdded.forEach((q, idx) => {
        console.log(`${idx + 201}: ID=${q.id}, Question=${q.question.substring(0, 40)}...`);
    });
} else {
    console.log('No new questions added yet (length <= 200)');
}
