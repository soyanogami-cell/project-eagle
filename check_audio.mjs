import { n3_s_1 } from './frontend/src/data/questions_n3_syntax_1.js';
import { n3_s_2 } from './frontend/src/data/questions_n3_syntax_2.js';

const allQuestions = [...n3_s_1, ...n3_s_2];
let missingAudioCount = 0;
for (const q of allQuestions) {
    if (!q.audio_pronunciation) {
        console.log(`Missing audio_pronunciation in ${q.id}`);
        missingAudioCount++;
    }
}
console.log(`Total missing: ${missingAudioCount}`);
