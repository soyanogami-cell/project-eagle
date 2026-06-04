import fs from 'fs';

const files = [
    './frontend/src/data/questions_n2_kanji_vol1.js',
    './frontend/src/data/questions_n2_kanji_vol2.js',
    './frontend/src/data/questions_n2_kanji_vol3.js',
    './frontend/src/data/questions_n2_kanji_vol4.js'
];

let allQuestions = [];

for (const file of files) {
    let content = fs.readFileSync(file, 'utf8');
    // Extract the array using regex
    content = content.substring(content.indexOf('['));
    content = content.substring(0, content.lastIndexOf(']') + 1);
    
    // Evaluate the array
    let parsed;
    try {
        parsed = eval(content);
        allQuestions.push(...parsed);
    } catch (e) {
        console.error("Error parsing", file, e);
    }
}

console.log(`Loaded ${allQuestions.length} N2 Kanji questions in total.`);

const idSet = new Map();
const kanjiSet = new Map();
const meaningSet = new Map();

const idDupes = [];
const kanjiDupes = [];
const meaningDupes = [];

for (const q of allQuestions) {
    if (idSet.has(q.id)) idDupes.push({id: q.id, q1: idSet.get(q.id), q2: q});
    else idSet.set(q.id, q);

    if (kanjiSet.has(q.kanji)) kanjiDupes.push({kanji: q.kanji, q1: kanjiSet.get(q.kanji), q2: q});
    else kanjiSet.set(q.kanji, q);

    if (meaningSet.has(q.english)) meaningDupes.push({meaning: q.english, q1: meaningSet.get(q.english), q2: q});
    else meaningSet.set(q.english, q);
}

console.log(`--- Duplicate IDs found: ${idDupes.length} ---`);
idDupes.forEach(d => console.log(`ID: ${d.id}`));

console.log(`\n--- Duplicate Kanjis found: ${kanjiDupes.length} ---`);
kanjiDupes.forEach(d => console.log(`Kanji: ${d.kanji}\n  - ${d.q1.id} (vol${Math.ceil(parseInt(d.q1.id.replace('n2_k_',''))/100)})\n  - ${d.q2.id} (vol${Math.ceil(parseInt(d.q2.id.replace('n2_k_',''))/100)})`));

console.log(`\n--- Duplicate Meanings found: ${meaningDupes.length} ---`);
meaningDupes.forEach(d => console.log(`Meaning: ${d.meaning}\n  - ${d.q1.id} (${d.q1.kanji})\n  - ${d.q2.id} (${d.q2.kanji})`));

