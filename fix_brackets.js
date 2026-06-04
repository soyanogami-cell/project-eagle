const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'frontend', 'src', 'data', 'questions_jlpt_n1.js');
let content = fs.readFileSync(file, 'utf-8');

// Fix messed up arrays like `['...'}` -> `['...']`
// This happened because `'] },` became `'} },` globally.
// We look for arrays: `['...'} },` and change to `['...'] },`
// We will match cases where right before `'} },` is a quote that should close an array item.
content = content.replace(/(\[[^\]]+)'\}\s*\},/g, "$1'] },");
content = content.replace(/(\[[^\]]+)'\}\s*\}/g, "$1'] }");

// Let's also be specific about `english:`
content = content.replace(/english:\s*\[([^}]+)'\}\s*\}/g, "english: [$1'] }");
content = content.replace(/english:\s*\[([^}]+)'\}\s*\},/g, "english: [$1'] },");


// Any other arrays that might have been broken?
// `answers: ['...'} },` etc.
content = content.replace(/answers:\s*\[([^}]+)'\}\s*\}/g, "answers: [$1'] }");
content = content.replace(/answers:\s*\[([^}]+)'\}\s*\},/g, "answers: [$1'] },");

content = content.replace(/choices:\s*\[([^}]+)'\}\s*\}/g, "choices: [$1'] }");
content = content.replace(/choices:\s*\[([^}]+)'\}\s*\},/g, "choices: [$1'] },");

// Wait, `['concept', 'general idea'} },`
// The regex `(\[[^\]]+)'\}\s*\},` will match `['concept', 'general idea` + `'` + `} },` 
// Which correctly outputs `['concept', 'general idea'] },`.

// Write back
fs.writeFileSync(file, content);
console.log('Fixed object endings');
