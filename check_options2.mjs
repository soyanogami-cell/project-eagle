import fs from 'fs';

const Q_FILES = [
  'frontend/src/data/questions_n3_grammar_v1.js',
  'frontend/src/data/questions_n3_grammar_v1_followup.js',
  'frontend/src/data/questions_n3_grammar_v2.js',
  'frontend/src/data/questions_n3_grammar_v2_followup.js',
];

let fatalMismatches = 0;

for (const file of Q_FILES) {
  const content = fs.readFileSync(file, 'utf8');
  const blocks = content.split('id:').slice(1);
  
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const idMatch = b.match(/^\s*"([^"]+)"|^\s*'([^']+)'/);
    if (!idMatch) continue;
    const id = idMatch[1] || idMatch[2];
    
    // Check if it's actually a question block
    if (!b.includes('japanese:')) continue;
    
    const correctMatch = b.match(/correct:\s*"([^"]+)"/);
    const correct = correctMatch ? correctMatch[1] : '';

    const optsMatch = b.match(/options:\s*\[([^\]]+)\]/);
    const options = optsMatch ? optsMatch[1].split(',').map(s => s.replace(/"/g, '').trim()).filter(s => s) : [];

    const distKeys = [];
    const distMatch = b.match(/distractors:\s*\{([\s\S]*?)^\s*\}/m);
    
    const distStr = b.substring(b.indexOf('distractors:'));
    const keyMatches = distStr.matchAll(/"([^"]+)"\s*:\s*\{/g);
    for (const match of keyMatches) {
        if (!distKeys.includes(match[1])) {
            distKeys.push(match[1]);
        }
    }

    if (distKeys.length === 0) continue; 

    // We ONLY care if a distractor explicitly defined in `distractors: { "X": ... }` is NOT in the `options` array.
    // That means we defined logic for a button that doesn't exist (like Q14).
    const missingDistractors = distKeys.filter(key => key !== correct && !options.includes(key));

    // Also, if the correct answer is not in options!
    if (!options.includes(correct)) {
        console.log(`\n🔴 FATAL BUG IN: ${id} (${file})`);
        console.log(` => Correct answer '${correct}' is NOT in options array!`);
        fatalMismatches++;
    }

    if (missingDistractors.length > 0) {
        console.log(`\n🔴 MISMATCH FOUND IN: ${id} (${file})`);
        console.log(`Options Array: [${options.join(', ')}]`);
        console.log(` => Distractors IN OBJECT but NOT IN ARRAY: ${missingDistractors.join(', ')}`);
        fatalMismatches++;
    }
  }
}

console.log(`\nFound ${fatalMismatches} fatal misalignments.`);
