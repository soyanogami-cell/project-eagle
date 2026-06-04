const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'frontend', 'src', 'data', 'questions_jlpt_n1.js');
let content = fs.readFileSync(file, 'utf-8');

// Revert `'], answers:` to `', answers:`
content = content.replace(/'],\s*answers:/g, "', answers:");

// Revert `'] },` to `'} },` (at the end of explanations)
// Wait, my previous replace was `fixed.replace(/',\s*\}\s*\},/g, "'] },");`
content = content.replace(/']\s*},\s*$/gm, "'} },");
content = content.replace(/']\s*}\s*},/g, "'} },");
content = content.replace(/']\s*}\s*}/g, "'} }");

// Revert english arrays that got messed up.
// In line 224: english: [''Setting aside the taste','that restaurant\\\'s service is the worst.'],
// Let's just fix any `english: [''` to `english: ['`
content = content.replace(/english:\s*\[''/g, "english: ['");

// Also, let's fix any `\\'` inside english arrays where it should just be `'` or `\'`.
// Because my previous regex did `\\'`.
// Actually, `that restaurant\\\'s` means `that restaurant\\\'s`. Let's replace `\\\'` with `\'`
content = content.replace(/\\\\'/g, "\\'");

fs.writeFileSync(file, content);
console.log('Reverted damage in questions_jlpt_n1.js');
