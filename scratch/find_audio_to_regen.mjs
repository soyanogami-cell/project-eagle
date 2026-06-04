// scratch/find_audio_to_regen.mjs
import fs from 'fs';
import { n5_graded_reader } from '../frontend/src/data/questions_graded_readers.js';

console.log("Checking Graded Readers N5...");
const toRegen = [];

n5_graded_reader.forEach(q => {
    const pron = q.pronunciation || '';
    if (pron.includes('おじい') || pron.includes('おばあ') || pron.includes('じい') || pron.includes('ばあ')) {
        toRegen.push({
            id: q.id,
            pronunciation: q.pronunciation,
            passage: q.passage
        });
    }
});

console.log(`Found ${toRegen.length} chapters to regenerate:`);
toRegen.forEach(item => {
    console.log(`- ${item.id}: ${item.passage.substring(0, 40)}...`);
});
