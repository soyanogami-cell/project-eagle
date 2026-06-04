const fs = require('fs');

const appJsPath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/App.js';

try {
    const content = fs.readFileSync(appJsPath, 'utf8');
    const lines = content.split('\n');
    
    // Validate line 66 (index 65) and line 1311 (index 1310) to be absolutely sure
    const line66 = lines[65];
    const line1311 = lines[1310];
    
    console.log('Validating boundary lines in App.js:');
    console.log('Line 66:', JSON.stringify(line66));
    console.log('Line 1311:', JSON.stringify(line1311));
    
    if (!line66.includes('// Kana Course Data')) {
        console.error('Validation failed: Line 66 does not contain expected comment!');
        process.exit(1);
    }
    
    if (line1311 !== '') {
        console.warn('Warning: Line 1311 is not empty, but we will proceed if it is empty/whitespace.', JSON.stringify(line1311));
    }
    
    // Remove lines index 65 to 1310 (inclusive)
    // Slice: keep 0 to 65 (exclusive), and 1311 to end
    const part1 = lines.slice(0, 65);
    const part2 = lines.slice(1311);
    
    const updatedLines = [
        ...part1,
        "import { COURSES } from './coursesData';",
        ...part2
    ];
    
    fs.writeFileSync(appJsPath, updatedLines.join('\n'), 'utf8');
    console.log('Successfully updated App.js!');
} catch (err) {
    console.error('Error updating App.js:', err);
    process.exit(1);
}
