const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'frontend', 'src', 'data');
const files = [
    'n5_listening.json',
    'n5_listening_pics.json',
    'n5_listening_point.json'
];

let output = '';

files.forEach(file => {
    const filePath = path.join(dir, file);
    if (!fs.existsSync(filePath)) {
        output += `File not found: ${filePath}\n`;
        return;
    }
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    output += `\n=================== FILE: ${file} (Count: ${data.length}) ===================\n`;
    data.forEach((q, i) => {
        output += `\n[${i+1}] ID: ${q.id}\n`;
        output += `Question: ${q.question}\n`;
        output += `Options: ${JSON.stringify(q.options)}\n`;
        output += `Correct Answer: ${q.correctAnswer}\n`;
        output += `Explanation: ${q.explanation}\n`;
        output += `Script:\n`;
        q.script.forEach(line => {
            const speaker = line.speaker || line.s || '';
            const text = line.text || line.t || '';
            output += `  ${speaker}: ${text}\n`;
        });
    });
});

fs.writeFileSync(path.join(__dirname, 'n5_details.txt'), output, 'utf8');
console.log("Successfully wrote details to scratch/n5_details.txt");
