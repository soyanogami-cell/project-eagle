const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, 'src', 'data');
const filesToFix = fs.readdirSync(dataDir).filter(f => f.startsWith('questions_'));

filesToFix.forEach(filename => {
    const filePath = path.join(dataDir, filename);
    let content = fs.readFileSync(filePath, 'utf-8');

    // Fix 1: If english is defined as `english: ['result, consequence']`
    // We only want to split the FIRST comma in simple word files, but wait, N1 syntax has long sentences with commas.
    // DANGER: We CANNOT just run this blindly on N1 and N2 grammar/reading files, because English translations of LONG sentences contain commas.
    // e.g. "Because it is a child, they probably won't understand" -> we DO NOT want to split this!
    
    // So ONLY run it on kanji, nouns, verbs, adjectives arrays (vocab)!
    if (!filename.includes('kanji') && !filename.includes('nouns') && !filename.includes('verbs') && !filename.includes('adjectives') && !filename.includes('master_final')) {
        return;
    }

    content = content.replace(/english:\s*\[\s*'([^',]+)\s*,\s*([^']+)'\s*\]/g, "english: ['$1', '$2']");
    content = content.replace(/english:\s*\[\s*"([^",]+)\s*,\s*([^"]+)"\s*\]/g, "english: ['$1', '$2']");

    // Fix 2: If english is still a string: `english: 'result, consequence'`
    content = content.replace(/english:\s*'([^']+)'/g, (match, p1) => {
        // Only if it's vocab, where strings are short.
        const arr = p1.split(',').map(s => s.trim());
        return `english: ${JSON.stringify(arr).replace(/"/g, "'")}`;
    });

    fs.writeFileSync(filePath, content, 'utf-8');
});

console.log('Safely fixed English meanings array formatting across vocab files.');
