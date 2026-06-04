import fs from 'fs';

const patchFile = (filePath, updates) => {
    let content = fs.readFileSync(filePath, 'utf-8');
    const match = content.match(/export const (n3_s_\d) = (\[[\s\S]+\]);/);
    if (!match) return;
    const arrayName = match[1];
    const data = eval(match[2]);
    
    let changed = false;
    for (const q of data) {
        if (updates[q.id]) {
            const newAns = updates[q.id];
            if (!q.answers.includes(newAns)) {
                q.answers.push(newAns);
                changed = true;
                console.log(`Added "${newAns}" to ${q.id} answers.`);
            }
        }
    }
    
    if (changed) {
        const newContent = `export const ${arrayName} = ${JSON.stringify(data, null, 4)};\n`;
        fs.writeFileSync(filePath, newContent, 'utf-8');
        console.log(`Saved patches for ${filePath}`);
    } else {
        console.log(`No changes made to ${filePath}`);
    }
};

const updatesVol1 = {
    "n3_s_2": "問題(もんだい)は、",
    "n3_s_41": "を",
    "n3_s_42": "英語(えいご)",
    "n3_s_49": "を"
};

const updatesVol2 = {
    "n3_s_55": "ところで",
    "n3_s_71": "ない",
    "n3_s_85": "彼(かれ)",
    "n3_s_95": "彼(かれ)"
};

patchFile('frontend/src/data/questions_n3_syntax_1.js', updatesVol1);
patchFile('frontend/src/data/questions_n3_syntax_2.js', updatesVol2);

console.log("Ambiguity patches completed.");
