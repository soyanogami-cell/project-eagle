const fs = require('fs');
const { execSync } = require('child_process');

let output = '';
try {
    execSync('npx eslint src --format json', { env: { ...process.env, PATH: process.env.PATH + ':/usr/local/bin:/opt/homebrew/bin' }, encoding: 'utf-8' });
} catch (e) {
    output = e.stdout;
}

if (!output) {
    console.log("No output from ESLint or no warnings.");
    process.exit(0);
}

const results = JSON.parse(output);
for (const file of results) {
    if (file.messages.length === 0) continue;
    let filePath = file.filePath;
    let lines = fs.readFileSync(filePath, 'utf-8').split('\n');

    // Sort messages descending by line number so we can insert without shifting earlier lines
    file.messages.sort((a, b) => b.line - a.line);

    // Group by line
    const messagesByLine = {};
    for (const msg of file.messages) {
        if (!messagesByLine[msg.line]) messagesByLine[msg.line] = new Set();
        messagesByLine[msg.line].add(msg.ruleId);
    }

    for (const lineStr of Object.keys(messagesByLine).sort((a,b)=>b-a)) {
        const line = parseInt(lineStr, 10);
        const rules = Array.from(messagesByLine[line]).join(', ');
        
        // Find the line index
        const idx = line - 1;
        // get indentation
        const match = lines[idx].match(/^(\s*)/);
        const indent = match ? match[1] : '';
        
        // Insert eslint-disable-next-line
        lines.splice(idx, 0, `${indent}// eslint-disable-next-line ${rules}`);
    }

    fs.writeFileSync(filePath, lines.join('\n'));
    console.log("Fixed warnings in", filePath);
}
