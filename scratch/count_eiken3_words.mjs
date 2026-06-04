import { eiken3_vocab_units } from '../frontend/src/data/courses/eiken_3/vocab_units.js';

const totalWords = eiken3_vocab_units.flatMap(u => u.words).length;
console.log(`Total Eiken 3 Words: ${totalWords}`);

const sampleWords = eiken3_vocab_units.flatMap(u => u.words).slice(0, 10).map(w => w.word);
console.log(`Sample Words:`, sampleWords);
