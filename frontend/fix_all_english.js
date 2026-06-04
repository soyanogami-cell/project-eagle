const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, 'src', 'data');
const filesToFix = fs.readdirSync(dataDir).filter(f => f.startsWith('questions_n4_'));

filesToFix.forEach(filename => {
    const filePath = path.join(dataDir, filename);
    let content = fs.readFileSync(filePath, 'utf-8');

    // To prevent "result, consequence" from taking up space in the UI buttons,
    // we only want ['result'] or ['consequence'].
    // The previous fix_kanji.js converted strings like 'result, consequence' to ['result', 'consequence'].
    // So the data already represents them as multiple options. 
    // Wait, the user complaint was:
    // N4 Lv6 の結果　の正解がresult, consequenceになってしまっている
    // This literally means it says "result, consequence" as a single string.
    // Let's replace any `['word, word2']` with `['word']` if there are leftover manual arrays in the files.
    // Some files like questions_n4_nouns.js were NOT touched by the original fix_all_kanji.js 
    // because they don't use 'kanji', they use 'word'. The english inside nouns might still be a string: `english: ['result, consequence']`!

    // Fix 1: If english is defined as `english: ['result, consequence']`
    content = content.replace(/english:\s*\[\s*'([^',]+)\s*,\s*([^']+)'\s*\]/g, "english: ['$1', '$2']");
    content = content.replace(/english:\s*\[\s*"([^",]+)\s*,\s*([^"]+)"\s*\]/g, "english: ['$1', '$2']");

    // Fix 2: If english is still a string: `english: 'result, consequence'`
    content = content.replace(/english:\s*'([^']+)'/g, (match, p1) => {
        const arr = p1.split(',').map(s => s.trim());
        return `english: ${JSON.stringify(arr).replace(/"/g, "'")}`;
    });

    fs.writeFileSync(filePath, content, 'utf-8');
});

console.log('Fixed English meanings array formatting across all N4 files.');
