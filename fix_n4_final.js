const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, 'frontend', 'src', 'data');
const filesToFix = ['questions_n4_syntax.js', 'questions_n4_particles.js', 'questions_n4_reading.js'];

filesToFix.forEach(fileName => {
    const file = path.join(dataDir, fileName);
    let content = fs.readFileSync(file, 'utf-8');

    // 1) Fix `question: '...'], answers:` -> `question: '...', answers:`
    content = content.replace(/question:\s*'([^']+)'\],\s*answers:/g, "question: '$1', answers:");
    
    // 2) Fix `english: ['...' },` -> `english: ['...'] },`
    // The previous script replaced `', } },` with `'] },`. Sometimes it left `' },`.
    // We just want to ensure english array closes properly.
    content = content.replace(/english:\s*\[([^\]]+)'\s*\},/g, "english: [$1'] },");

    // Also look for `hiragana: '...'],` that is wrong.
    content = content.replace(/(hiragana:\s*'[^']+)\],\s*(explanation|question):/g, "$1', $2:");
    
    fs.writeFileSync(file, content);
});
console.log('Fixed final corruptions');
