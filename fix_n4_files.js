const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, 'frontend', 'src', 'data');
const filesToFix = ['questions_n4_syntax.js', 'questions_n4_particles.js', 'questions_n4_reading.js'];

filesToFix.forEach(fileName => {
    const file = path.join(dataDir, fileName);
    let content = fs.readFileSync(file, 'utf-8');

    // 1) Replace `english: ['...\']...` situations where `\']` is unclosed
    content = content.replace(/english:\s*\[([^\]\n]+)\\?']([^,]+)?',\s*explanation:/g, (match, prefix, suffix) => {
        return `english: ['${prefix}\\'${suffix || ''}'], explanation:`;
    });

    // A broader catch for sentences that have `\']` and no closing `']` before next property
    let lines = content.split('\n');
    for (let i = 0; i < lines.length; i++) {
        if (lines[i].includes("english: ['") && lines[i].includes("\\']")) {
            let fixed = lines[i].replace(/\\'\]/g, "\\'");
            // find the end of the string
            fixed = fixed.replace(/',\s*answers:/g, "'], answers:");
            fixed = fixed.replace(/',\s*choices:/g, "'], choices:");
            fixed = fixed.replace(/',\s*explanation:/g, "'], explanation:");
            
            lines[i] = fixed;
        }
    }
    content = lines.join('\n');

    // Apply the fix for bad brackets on `hiragana` or `pronunciation`
    content = content.replace(/pronunciation:\s*'([^']+)'\],\s*([a-zA-Z0-9_]+):/g, "pronunciation: '$1', $2:");
    content = content.replace(/hiragana:\s*'([^']+)'\],\s*explanation:/g, "hiragana: '$1', explanation:");
    
    // Fix `\\\\'`
    content = content.replace(/\\\\'/g, "\\'");

    // Check for `english: ['...', answers:` missing brackets
    content = content.replace(/(english:\s*\[.*?)',\s*answers:/g, "$1'], answers:");

    fs.writeFileSync(file, content);
    console.log(`Fixed ${fileName}`);
});
