import fs from 'fs';

const readJSArray = (filePath, arrayName) => {
    let content = fs.readFileSync(filePath, 'utf-8');
    content = content.replace(new RegExp(`export\\s+const\\s+${arrayName}\\s*=\\s*`), '');
    content = content.replace(/;\s*$/, '');
    return eval(content);
};

const n3_s_1 = readJSArray('frontend/src/data/questions_n3_syntax_1.js', 'n3_s_1');
const n3_s_2 = readJSArray('frontend/src/data/questions_n3_syntax_2.js', 'n3_s_2');
const all_n3 = [...n3_s_1, ...n3_s_2];

let suspectCount = 0;

for (const q of all_n3) {
    if (q.type !== 'syntax') continue;
    if (!q.hiragana) continue;
    if (q.audio_pronunciation) continue; // already fixed
    
    // Quick heuristic: checks if 'は' or 'へ' is present
    if (q.hiragana.includes('は') || q.hiragana.includes('へ')) {
         console.log(`[ID] ${q.id}: ${q.hiragana}`);
         suspectCount++;
    }
}

console.log(`Total suspects: ${suspectCount}`);
