import fs from 'fs';

const readJSArray = (filePath, arrayName) => {
    let content = fs.readFileSync(filePath, 'utf-8');
    content = content.replace(new RegExp(`export\\s+const\\s+${arrayName}\\s*=\\s*`), '');
    content = content.replace(/;\s*$/, '');
    return eval(content);
};

const getSyntaxCorrectSentence = (q) => {
    let combined = q.display.replace(/★/g, '＿＿').replace(/\s+/g, ' ');
    q.choices.forEach(choice => {
        combined = combined.replace('＿＿', choice);
    });
    return combined.trim();
};

const stripFurigana = (text) => {
    // text looks like: 私(わたし)は 今回(こんかい)の
    // regex replaces (kana) with empty string.
    let t = text.replace(/\([\u3040-\u309F]+\)/g, '');
    // sometimes we have weird spaces depending on choices joining correctly
    // Since TTS is okay with spaces, we can leave them or just remove all spaces.
    // Generally, Google TTS reads natural Kanji/Kana strings perfectly regardless of spaces.
    return t;
};

const patchFile = (filePath, updates) => {
    let content = fs.readFileSync(filePath, 'utf-8');
    const match = content.match(/export const (n3_s_\d) = (\[[\s\S]+\]);/);
    if (!match) return;
    const arrayName = match[1];
    const data = eval(match[2]);
    
    let changed = false;
    for (const q of data) {
        if (updates[q.id]) {
            q.audio_pronunciation = updates[q.id];
            changed = true;
        }
    }
    
    if (changed) {
        const newContent = `export const ${arrayName} = ${JSON.stringify(data, null, 4)};\n`;
        fs.writeFileSync(filePath, newContent, 'utf-8');
        console.log(`Saved ${Object.keys(updates).length} patches over ${filePath}`);
    }
};

const n3_s_1 = readJSArray('frontend/src/data/questions_n3_syntax_1.js', 'n3_s_1');
const n3_s_2 = readJSArray('frontend/src/data/questions_n3_syntax_2.js', 'n3_s_2');

const updatesVol1 = {};
const updatesVol2 = {};

for (const q of n3_s_1) {
    updatesVol1[q.id] = stripFurigana(getSyntaxCorrectSentence(q));
}
for (const q of n3_s_2) {
    updatesVol2[q.id] = stripFurigana(getSyntaxCorrectSentence(q));
}

patchFile('frontend/src/data/questions_n3_syntax_1.js', updatesVol1);
patchFile('frontend/src/data/questions_n3_syntax_2.js', updatesVol2);
