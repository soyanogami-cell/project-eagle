import fs from 'fs';

const ambiguities = JSON.parse(fs.readFileSync('./n3_syntax_ambiguities.json', 'utf8'));

// Inject the missed N3_S_57 exception
ambiguities.push({
    "id": "n3_s_57",
    "alternate_valid_sequences": [
      [
        "とても",
        "頭(あたま)が",
        "いい",
        "だけでなく、"
      ]
    ]
});

// We need to write a script that opens both files, looks for "id": "n3_s_X", 
// and replaces the "answers" array with the alternate_valid_sequences array!

function patchFile(filename) {
    let content = fs.readFileSync(filename, 'utf8');
    let patchedCount = 0;

    for (const amb of ambiguities) {
        if (!content.includes(`"id": "${amb.id}"`)) continue;

        // Find the block of the question
        const regex = new RegExp(`(\\"id\\": \\"${amb.id}\\"[\\s\\S]*?\\"answers\\"\\:\\s*\\[)([\\s\\S]*?)(\\][\\s\\S]*?\\"hiragana\\")`, 'g');
        const match = regex.exec(content);
        if (match) {
            // we will replace the block between [ and ] with the JSON stringified arrays
            // But we must format it nicely
            const altStrings = amb.alternate_valid_sequences.map(seq => JSON.stringify(seq, null, 12).replace(/\\n/g, '\n').replace(/\\"/g, '"'));
            
            // Format arrays properly
            const replacementArrays = amb.alternate_valid_sequences.map(arr => {
                const items = arr.map(a => `\\n            "${a}"`).join(',');
                return `\\n        [${items}\\n        ]`;
            }).join(',');

            // Using string replacement on the whole file
            const oldAnswersObjLength = match[2].length;
            
            content = content.replace(regex, `$1${replacementArrays}\\n    $3`);
            patchedCount++;
        }
    }
    
    // Quick fix for the escaping issue that replace might cause if not careful
    fs.writeFileSync(filename, content, 'utf8');
    console.log(`Patched ${patchedCount} questions in ${filename}`);
}

patchFile('./frontend/src/data/questions_n3_syntax_1.js');
patchFile('./frontend/src/data/questions_n3_syntax_2.js');
