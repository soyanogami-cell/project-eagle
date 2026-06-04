const fs = require('fs');

const fileContent = fs.readFileSync('frontend/src/data/courses/jlpt_n3/listening_point_custom.js', 'utf8');

// A very hacky way to extract the array, it's better to just regex or parse
const match = fileContent.match(/export const n3_listening_point = (\[[\s\S]+?\]);/);
if (!match) {
    console.log("Could not find the array");
    process.exit(1);
}

// Evaluate to get the array
let questions;
try {
    // using Function to parse the javascript object safely
    questions = new Function(`return ${match[1]}`)();
} catch (e) {
    console.log("Error evaluating js: ", e);
    process.exit(1);
}

let allValid = true;
for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    const hint = q.hint_keyword;
    
    // Check if hint is in the script
    let found = false;
    let combinedText = "";
    for (const line of q.script) {
        combinedText += line.text + "\n";
        if (line.text.includes(hint)) {
            found = true;
            break;
        }
    }
    
    if (!found) {
        // also check if the hint exists in combinedtext ignoring linebreaks (though scripts are per line)
        if (combinedText.replace(/\n/g,"").includes(hint.replace(/\s+/g,""))) {
             console.log(`[WARNING] ID: ${q.id} - Hint keyword crosses boundaries. Hint: "${hint}"`);
        } else {
             console.log(`[ERROR] ID: ${q.id} - Hint keyword not found in script! Hint: "${hint}"`);
        }
        allValid = false;
    } else {
        console.log(`[OK] ID: ${q.id}`);
    }
}

if (allValid) {
    console.log("All 40 hint_keywords are exact substrings of the script!");
}
