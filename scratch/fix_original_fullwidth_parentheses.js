import fs from 'fs';

const dataPath = './frontend/src/data/questions_graded_readers.js';
console.log(`Fixing full-width parentheses in original compiled file: ${dataPath}`);

if (!fs.existsSync(dataPath)) {
    console.error("Compiled file does not exist!");
    process.exit(1);
}

let contentStr = fs.readFileSync(dataPath, 'utf8');

// Perform replacement globally in the compiled JS file
const countOpen = (contentStr.match(/（/g) || []).length;
const countClose = (contentStr.match(/）/g) || []).length;
console.log(`Found ${countOpen} opening and ${countClose} closing full-width parentheses in compiled file.`);

if (countOpen > 0 || countClose > 0) {
    contentStr = contentStr.replace(/（/g, '(').replace(/）/g, ')');
    fs.writeFileSync(dataPath, contentStr, 'utf8');
    console.log("Successfully replaced all remaining full-width parentheses in compiled questions_graded_readers.js!");
} else {
    console.log("No full-width parentheses found.");
}
