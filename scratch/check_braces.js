const fs = require('fs');
const content = fs.readFileSync('/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/coursesData.js', 'utf8');

let stack = [];
let inSingleComment = false;
let inMultiComment = false;
let stringChar = null; // '"', "'", or '`'
let lineNum = 1;
let colNum = 0;

for (let i = 0; i < content.length; i++) {
    let char = content[i];
    let nextChar = content[i + 1] || '';
    
    if (char === '\n') {
        lineNum++;
        colNum = 0;
        inSingleComment = false;
        if (stringChar === '`') {
            // backticks can span lines, that's fine
        }
    } else {
        colNum++;
    }
    
    // Handle comments and strings
    if (inSingleComment) {
        continue;
    }
    if (inMultiComment) {
        if (char === '*' && nextChar === '/') {
            inMultiComment = false;
            i++; // skip /
            colNum++;
        }
        continue;
    }
    if (stringChar) {
        if (char === '\\') {
            i++; // skip next char (escaped)
            colNum++;
        } else if (char === stringChar) {
            stringChar = null;
        }
        continue;
    }
    
    // Not in comment or string
    if (char === '/' && nextChar === '/') {
        inSingleComment = true;
        i++;
        colNum++;
        continue;
    }
    if (char === '/' && nextChar === '*') {
        inMultiComment = true;
        i++;
        colNum++;
        continue;
    }
    if (char === "'" || char === '"' || char === '`') {
        stringChar = char;
        continue;
    }
    
    // Brackets
    if (char === '{' || char === '(' || char === '[') {
        stack.push({ char, line: lineNum, col: colNum });
    } else if (char === '}' || char === ')' || char === ']') {
        if (stack.length === 0) {
            console.log(`Unmatched closing ${char} at line ${lineNum}, col ${colNum}`);
            break;
        }
        let top = stack.pop();
        let expected = { '}': '{', ')': '(', ']': '[' }[char];
        if (top.char !== expected) {
            console.log(`Mismatch: found ${char} at line ${lineNum}, col ${colNum} closing ${top.char} from line ${top.line}, col ${top.col}`);
            break;
        }
    }
}

if (stack.length > 0) {
    console.log(`Unclosed brackets at end of file:`);
    for (let item of stack.slice(-5)) {
        console.log(`  Unclosed ${item.char} at line ${item.line}, col ${item.col}`);
    }
} else {
    console.log(`Perfect match! Stack is empty.`);
}
