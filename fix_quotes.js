const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'frontend', 'src', 'data', 'questions_jlpt_n1.js');
let content = fs.readFileSync(file, 'utf-8');

// Replace `english: ['...\']...` situations
content = content.replace(/english:\s*\[([^\]\n]+)\\?']([^,]+)?',\s*answers:/g, (match, prefix, suffix) => {
    return `english: ['${prefix}\\'${suffix || ''}'], answers:`;
});

content = content.replace(/english:\s*\[([^\]\n]+)\\?']([^,]+)?',\s*explanation:/g, (match, prefix, suffix) => {
    return `english: ['${prefix}\\'${suffix || ''}'], explanation:`;
});

content = content.replace(/english:\s*\[([^\]\n]+)\\?']([^,]+)?',\s*choices:/g, (match, prefix, suffix) => {
    return `english: ['${prefix}\\'${suffix || ''}'], choices:`;
});

const lines = content.split('\n');
for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes("english: ['") && lines[i].includes("\\']")) {
        let fixed = lines[i].replace(/\\'\]/g, "\\'");
        fixed = fixed.replace(/',\s*answers:/g, "'], answers:");
        fixed = fixed.replace(/',\s*choices:/g, "'], choices:");
        fixed = fixed.replace(/',\s*explanation:/g, "'], explanation:");
        
        fixed = fixed.replace(/',\s*\}\s*\},/g, "'] },");
        fixed = fixed.replace(/',\s*\}\s*\}/g, "'] }");
        
        lines[i] = fixed;
    }
}

fs.writeFileSync(file, lines.join('\n'));
console.log('Fixed questions_jlpt_n1.js');
