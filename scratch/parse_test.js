const fs = require('fs');
const path = require('path');

const content = fs.readFileSync('/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/coursesData.js', 'utf8');

// Try to find a parser
let parser;
try {
    parser = require('/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/node_modules/@babel/parser');
} catch (e) {
    try {
        parser = require('acorn');
    } catch (e2) {
        console.log("No parser found in node_modules. Trying to eval with dynamic import or VM...");
    }
}

if (parser) {
    try {
        console.log("Parsing with Babel parser...");
        parser.parse(content, {
            sourceType: 'module',
            plugins: ['jsx', 'objectRestSpread', 'classProperties', 'dynamicImport']
        });
        console.log("Parsed successfully!");
    } catch (err) {
        console.error("Parse Error:", err);
    }
} else {
    // Try VM
    const vm = require('vm');
    try {
        const script = new vm.Script(content, { filename: 'coursesData.js' });
        console.log("Parsed with VM successfully!");
    } catch (err) {
        console.error("VM Parse Error:", err);
    }
}
