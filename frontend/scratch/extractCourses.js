const fs = require('fs');
const path = require('path');

const srcPath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/App.js';
const destPath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/coursesData.js';

try {
    const content = fs.readFileSync(srcPath, 'utf8');
    const lines = content.split('\n');
    
    // Line 66 is index 65, line 1310 is index 1309.
    // Let's slice them. Slice is end-exclusive, so we use 1310.
    const extractedLines = lines.slice(65, 1310);
    
    const outputContent = [
        "import React from 'react';",
        ...extractedLines,
        "",
        "export { COURSES };"
    ].join('\n');
    
    fs.writeFileSync(destPath, outputContent, 'utf8');
    console.log('Successfully extracted course data to coursesData.js!');
} catch (err) {
    console.error('Error during extraction:', err);
    process.exit(1);
}
