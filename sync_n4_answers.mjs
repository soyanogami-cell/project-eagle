import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.join(__dirname, 'frontend/src/data/questions_n4_syntax.js');

async function syncAnswers() {
    let rawContent = fs.readFileSync(dataPath, 'utf8');

    // To properly process JS without eval, we'll try to find blocks of data.
    // Fortunately, we can just eval it since we're generating it locally.
    const tempFile = path.join(__dirname, 'temp_n4_data.js'); // Use .js so import() works nicely
    let modContent = rawContent; 
    fs.writeFileSync(tempFile, modContent, 'utf8');

    // Add a cache-buster query parameter to force reloading the module,
    // otherwise the module is cached in the same session.
    const moduleUrl = `file://${tempFile}?update=${Date.now()}`;
    const { n4_syntax } = await import(moduleUrl);

    for (let q of n4_syntax) {
        // Strip furigana from choices to get bare representation
        let originalChoicesBare = q.choices.map(c => c.replace(/\([^\)]+\)/g, ''));
        
        let newAnswers = [];
        for (let ans of q.answers) {
            let bareAns = ans.replace(/\([^\)]+\)/g, '');
            // Find the choice that has exactly this bare version
            let matchIdx = originalChoicesBare.indexOf(bareAns);
            if (matchIdx !== -1) {
                newAnswers.push(q.choices[matchIdx]);
            } else {
                // Sometime answers had multiple valid raw forms. Find if any choice matches.
                let matched = false;
                for (let c of q.choices) {
                    if (c.replace(/\([^\)]+\)/g, '') === bareAns || c === ans) {
                        newAnswers.push(c);
                        matched = true;
                        break;
                    }
                }
                if (!matched) {
                    newAnswers.push(ans); // Fallback
                }
            }
        }
        
        // Remove duplicates just in case
        q.answers = [...new Set(newAnswers)];
    }

    // Write back to file properly stringified
    let newJsContent = 'export const n4_syntax = [\n';
    n4_syntax.forEach((q, i) => {
        let qStr = '  {\n';
        qStr += `      id: ${JSON.stringify(q.id)}, type: ${JSON.stringify(q.type)}, english: ${JSON.stringify(q.english)},\n`;
        qStr += `      display: ${JSON.stringify(q.display)},\n`;
        qStr += `      choices: ${JSON.stringify(q.choices)},\n`;
        qStr += `      answers: ${JSON.stringify(q.answers)},\n`;
        qStr += `      hiragana: ${JSON.stringify(q.hiragana)}\n`;
        qStr += '  }' + (i < n4_syntax.length - 1 ? ',' : '') + '\n';
        newJsContent += qStr;
    });
    newJsContent += '];\n';

    fs.writeFileSync(dataPath, newJsContent, 'utf8');
    fs.unlinkSync(tempFile);
}

syncAnswers().then(() => console.log("Answers synchronized."));
