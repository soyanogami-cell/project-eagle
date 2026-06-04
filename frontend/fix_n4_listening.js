const fs = require('fs');
const path = require('path');

// 1. Read the original JS file
const filePath = path.join(__dirname, 'src', 'data', 'questions_n4_listening.js');
let fileContent = fs.readFileSync(filePath, 'utf-8');

// Temporary evaluate it to get the array (hacky but it's just this one file)
fileContent = fileContent.replace('export const n4_listening = ', 'global.n4_listening = ');
eval(fileContent);

const n4_listening = global.n4_listening;

const updated = n4_listening.map((item, index) => {
    // Parse script string into array of {speaker, text}
    const lines = item.script.split('\n');
    const parsedScript = lines.map(line => {
        const parts = line.split(': ');
        if (parts.length >= 2) {
            return { speaker: parts[0].trim(), text: parts.slice(1).join(': ').trim() };
        }
        return { speaker: '', text: line.trim() };
    });

    const indexStr = String(index + 1).padStart(3, '0');
    
    return {
        id: item.id,
        type: "listening",
        category: "jlpt_n4",
        subCategory: "listening",
        audioUrl: `/assets/audio/n4_listening_placeholder_${indexStr}.mp3`,
        question: item.english,
        script: parsedScript,
        options: item.choices,
        correctAnswer: item.answers[0],
        explanation: item.translation
    };
});

const newFileContent = `export const n4_listening = ${JSON.stringify(updated, null, 4)};\n`;
fs.writeFileSync(filePath, newFileContent, 'utf-8');
console.log('Successfully updated questions_n4_listening.js to match N5 schema.');

// 2. Generate placeholders
const srcAudio = path.join(__dirname, 'public', 'assets', 'audio', 'n5_listening_official_001.mp3');
for (let i = 1; i <= 50; i++) {
    const indexStr = String(i).padStart(3, '0');
    const destAudio = path.join(__dirname, 'public', 'assets', 'audio', `n4_listening_placeholder_${indexStr}.mp3`);
    if (fs.existsSync(srcAudio)) {
        fs.copyFileSync(srcAudio, destAudio);
    }
}
console.log('Generated placeholder audio files successfully.');
