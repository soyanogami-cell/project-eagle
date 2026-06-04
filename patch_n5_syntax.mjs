const fs = require('fs');
const path = require('path');

// read the updates
const updates = require('/tmp/n5_rewrites.js');

const filePath = path.join(process.cwd(), 'frontend/src/data/questions_n5_syntax.js');
let fileContent = fs.readFileSync(filePath, 'utf-8');

// Using regex or eval to load the data? Easiest is to regex replace objects by their IDs.
// Actually, I can just replace the whole objects.
for (const [id, newObj] of Object.entries(updates)) {
    // Find the block for this ID in the file
    // Example: { \s*id:\s*"syn_1",\s*type:\s*"syntax",\s*english:\s*".*?",\s*display:\s*".*?",\s*choices:\s*\[.*\],\s*answers:\s*\[.*\],\s*hiragana:\s*".*?"\s*}
    
    // Let's do a reliable replacement by parsing the JS or just doing targeted string replacements.
    // The objects look like:
    /*
    { 
        id: "syn_1", type: "syntax", english: "I will go to school by car tomorrow. [Syntax]", 
        display: "わたしは あした、＿＿ ＿＿ ★ ＿＿ いきます。", 
        choices: ["くるま", "で", "がっこう", "へ"], 
        answers: ["がっこう", "くるま"], // [くるま][で][がっこう][へ] OR [がっこう][へ][くるま][で]
        hiragana: "わたしは あした、がっこう へ くるま で いきます。" 
    },
    */
    
    const regex = new RegExp(`{\\s*id:\\s*"${id}",\\s*type:\\s*"syntax",[\\s\\S]*?hiragana:\\s*".*?"\\s*}`, 'g');
    
    const replacement = `{ 
        id: "${id}", type: "syntax", english: "${newObj.english}", 
        display: "${newObj.display}", 
        choices: ${JSON.stringify(newObj.choices)}, 
        answers: ${JSON.stringify(newObj.answers)}, 
        hiragana: "${newObj.hiragana}" 
    }`;
    
    fileContent = fileContent.replace(regex, replacement);
}

fs.writeFileSync(filePath, fileContent, 'utf-8');
console.log('Successfully patched questions_n5_syntax.js');
