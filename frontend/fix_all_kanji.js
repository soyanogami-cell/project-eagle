const fs = require('fs');
const path = require('path');

const filesToFix = [
    'questions_n4_master_final.js',
    'questions_n3_kanji.js',
    'questions_n3_master_final.js',
    'questions_jlpt_n1.js'
];

filesToFix.forEach(filename => {
    const filePath = path.join(__dirname, 'src', 'data', filename);
    if (!fs.existsSync(filePath)) return;
    
    let content = fs.readFileSync(filePath, 'utf-8');

    // Replace string kanji with array kanji
    // kanji: '親切' -> kanji: ['親切']
    content = content.replace(/kanji:\s*'([^']+)'/g, "kanji: ['$1']");

    // Replace string english with array english, splitting by comma
    // english: 'kindness, gentle' -> english: ['kindness', 'gentle']
    // Note: n1 files might have string english too, but let's be careful. Let's just fix kanji to stop the breaking error.
    content = content.replace(/english:\s*'([^']+)'/g, (match, p1) => {
        const arr = p1.split(',').map(s => s.trim());
        return `english: ${JSON.stringify(arr).replace(/"/g, "'")}`;
    });

    fs.writeFileSync(filePath, content, 'utf-8');
});
console.log('Fixed all remaining files.');
