const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'frontend', 'src', 'data');

const files = [
    'n5_listening.json',
    'n5_listening_pics.json',
    'n5_listening_point.json'
];

files.forEach(file => {
    const filePath = path.join(dir, file);
    if (!fs.existsSync(filePath)) {
        console.log(`File not found: ${filePath}`);
        return;
    }
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    console.log(`\n=================== FILE: ${file} (Count: ${data.length}) ===================`);
    data.forEach((q, i) => {
        console.log(`\n[${i+1}] ID: ${q.id}`);
        console.log(`Question: ${q.question}`);
        console.log(`Correct Answer: ${q.correctAnswer}`);
        console.log(`Script:`);
        q.script.forEach(line => {
            const speaker = line.speaker || line.s;
            const text = line.text || line.t;
            console.log(`  ${speaker}: ${text}`);
        });
    });
});
