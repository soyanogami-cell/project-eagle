import fs from 'fs';

const Q_FILES = [
  'frontend/src/data/questions_n3_grammar_v1.js',
  'frontend/src/data/questions_n3_grammar_v1_followup.js',
  'frontend/src/data/questions_n3_grammar_v2.js',
  'frontend/src/data/questions_n3_grammar_v2_followup.js',
];

let totalMismatches = 0;

for (const file of Q_FILES) {
  const content = fs.readFileSync(file, 'utf8');
  const blocks = content.split('id:').slice(1);
  
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const idMatch = b.match(/^\s*"([^"]+)"|^\s*'([^']+)'/);
    if (!idMatch) continue;
    const id = idMatch[1] || idMatch[2];
    
    const jMatch = b.match(/japanese:\s*"([^"]+)"/);
    if (!jMatch) continue;
    
    const correctMatch = b.match(/correct:\s*"([^"]+)"/);
    const correct = correctMatch ? correctMatch[1] : '';

    const optsMatch = b.match(/options:\s*\[([^\]]+)\]/);
    const options = optsMatch ? optsMatch[1].split(',').map(s => s.replace(/"/g, '').trim()).filter(s => s) : [];

    const distKeys = [];
    const distMatch = b.match(/distractors:\s*\{([\s\S]*?)^\s*\}/m);
    
    // Quick and dirty parser for distractor keys: look for "xxx": {
    const distStr = b.substring(b.indexOf('distractors:'));
    const keyMatches = distStr.matchAll(/"([^"]+)"\s*:\s*\{/g);
    for (const match of keyMatches) {
        if (!distKeys.includes(match[1])) {
            distKeys.push(match[1]);
        }
    }

    if (distKeys.length === 0) continue; // no distractors parsed

    // 1. Check if every option is in (correct OR distKeys)
    const invalidOptions = options.filter(opt => opt !== correct && !distKeys.includes(opt));
    
    // 2. Check if every distKey is actually in options
    const missingDistractors = distKeys.filter(key => key !== correct && !options.includes(key));

    if (invalidOptions.length > 0 || missingDistractors.length > 0) {
        console.log(`\n🔴 MISMATCH FOUND IN: ${id} (${file})`);
        console.log(`Target Correct: [${correct}]`);
        console.log(`Options Array: [${options.join(', ')}]`);
        console.log(`Distractor Keys Found: [${distKeys.join(', ')}]`);
        if (invalidOptions.length > 0) console.log(` => Options IN ARRAY but NOT IN DISTRACTORS: ${invalidOptions.join(', ')}`);
        if (missingDistractors.length > 0) console.log(` => Distractors IN OBJECT but NOT IN ARRAY: ${missingDistractors.join(', ')}`);
        totalMismatches++;
    }
  }
}

if (totalMismatches === 0) {
    console.log("✅ All options are perfectly aligned with distractors!");
} else {
    console.log(`\n❌ Found ${totalMismatches} questions with mismatches.`);
}
