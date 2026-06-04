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

const getSyntaxCorrectSentence = (q) => {
    let combined = q.display.replace(/★/g, '＿＿').replace(/\s+/g, ' ');
    q.choices.forEach(choice => {
        combined = combined.replace('＿＿', choice);
    });
    return combined.trim();
};

const toPureHiragana = (text) => {
    // text resembles: 彼(かれ)が 社長(しゃちょう) に 代(か)わって、 今回(こんかい)の
    let t = text;
    // Replace "Kanji(hiragana)" with just "hiragana"
    // Kanji can be one or more kanji characters. Sometimes katakana or other mix.
    // The easiest way is to match anything before a parenthesis that isn't a space, but wait, usually it's just kanji.
    t = t.replace(/[^\s\(\)]+\(([^)]+)\)/g, "$1"); 
    
    // remove spaces, punctuation
    t = t.replace(/[\s、。！？「」]/g, '');
    return t;
};

const discrepancies = [];

for (const q of all_n3) {
    const assembled = getSyntaxCorrectSentence(q);
    const assembledHira = toPureHiragana(assembled);
    
    const truthHira = q.hiragana ? toPureHiragana(q.hiragana) : '';
    
    if (assembledHira !== truthHira) {
        discrepancies.push({
            id: q.id,
            assembled: assembled,
            assembledHira: assembledHira,
            truthHira: truthHira
        });
    }
}

console.log(`Found ${discrepancies.length} discrepancies:`);
for (const d of discrepancies) {
    console.log(`\n--- ${d.id} ---`);
    console.log(`Display : ${d.assembled}`);
    console.log(`Extracted: ${d.assembledHira}`);
    console.log(`Hiragana : ${d.truthHira}`);
}
