import fs from 'fs';

const files = [
    './frontend/src/data/questions_n3_syntax.js',
    './frontend/src/data/questions_n3_syntax_1.js',
    './frontend/src/data/questions_n3_syntax_2.js'
];

files.forEach(file => {
    if (!fs.existsSync(file)) {
        console.log(`File not found: ${file}`);
        return;
    }
    const content = fs.readFileSync(file, 'utf8');
    
    // Attempt absolute basic matching of questions inside export const
    const regex = /"id":\s*"[^"]+",[\s\S]*?"choices":\s*\[[^\]]+\]/g;
    let match;
    let count = 0;
    while ((match = regex.exec(content)) !== null) {
        count++;
        // Parse the raw JSON-like chunk loosely to display it
        // We'll just print the match block
        console.log(`\n--- Match ${count} from ${file} ---`);
        console.log(match[0].trim());
    }
});
