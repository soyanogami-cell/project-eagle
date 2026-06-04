const fs = require('fs');

const files = [
    './frontend/src/data/questions_n2_kanji_vol1.js',
    './frontend/src/data/questions_n2_kanji_vol2.js',
    './frontend/src/data/questions_n2_kanji_vol3.js',
    './frontend/src/data/questions_n2_kanji_vol4.js'
];

for (let file of files) {
    let content = fs.readFileSync(file, 'utf8');

    // Remove paren explanations from strings to make them typed easily
    // e.g. "riding (a train/bus)" -> "riding"
    // We only do this if it has parentheticals
    content = content.replace(/\s*\([^)]+\)/g, '');

    // Specific manual override for the highly suspicious ones
    content = content.replace(/"to be involved in"/g, '"engage"');
    content = content.replace(/"focus attention on"/g, '"focus"');
    content = content.replace(/"being in charge"/g, '"responsibility"');
    content = content.replace(/"commuting to work"/g, '"commuting"');
    content = content.replace(/"getting off"/g, '"disembarking"');
    
    // For 賛否, "pros and cons" is okay but maybe it's fine.
    
    fs.writeFileSync(file, content, 'utf8');
}
console.log("All tasks applied");
