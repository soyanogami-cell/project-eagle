const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'frontend', 'src', 'data');
const files = fs.readdirSync(dir).filter(f => f.startsWith('questions_n5_') && f.endsWith('.js'));
files.push('questions_jlpt_n5.js');

console.log("Analyzing N5 data files for missing explanations/hints...");

files.forEach(file => {
    const filePath = path.join(dir, file);
    const content = fs.readFileSync(filePath, 'utf8');
    
    // We want to load the module or parse the array to inspect the objects.
    // Let's do a simple regex search or require if possible.
    // Since these are ES modules (export const ...), we can't easily require them directly in raw node.
    // Let's parse them using regexes or eval by converting export to module.exports.
    try {
        let jsCode = content
            .replace(/export const (\w+) =/g, 'const $1 =')
            .replace(/export default/g, '');
        
        // Append module.exports at the end to get all defined constants
        const varMatches = content.match(/export const (\w+) =/g);
        if (varMatches) {
            const varNames = varMatches.map(m => m.replace('export const ', '').replace(' =', ''));
            jsCode += `\nmodule.exports = { ${varNames.join(', ')} };`;
        }

        // Write a temp cjs file to require it
        const tempPath = path.join(__dirname, `temp_${file.replace('.js', '.cjs')}`);
        fs.writeFileSync(tempPath, jsCode, 'utf8');
        
        const dataModule = require(tempPath);
        fs.unlinkSync(tempPath); // cleanup

        Object.keys(dataModule).forEach(key => {
            const arr = dataModule[key];
            if (!Array.isArray(arr)) return;

            let missingExplanation = 0;
            let missingHint = 0;
            let total = arr.length;

            arr.forEach(q => {
                if (!q.explanation) {
                    missingExplanation++;
                }
                if (!q.hint && !q.hint_keyword) {
                    missingHint++;
                }
            });

            console.log(`- File: ${file} (Array: ${key})`);
            console.log(`  Total Questions: ${total}`);
            console.log(`  Missing 'explanation': ${missingExplanation}`);
            console.log(`  Missing 'hint/hint_keyword': ${missingHint}`);
        });

    } catch (e) {
        console.log(`Error parsing ${file}: ${e.message}`);
    }
});
