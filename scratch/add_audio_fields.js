import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// mock1_listening.js is at: ../frontend/src/data/courses/eiken_2/mock1_listening.js
const filePath = path.join(__dirname, '..', 'frontend', 'src', 'data', 'courses', 'eiken_2', 'mock1_listening.js');

console.log('Reading file from:', filePath);

let content = fs.readFileSync(filePath, 'utf8');

// Parse the content by extracting the array
// But mock1_listening.js is a ES module: "export const eiken2_mock1_listening = [ ... ]"
// Let's modify the text directly or load it.
// To modify it safely via regex or structured mapping, let's load the data module dynamically.

import { eiken2_mock1_listening } from '../frontend/src/data/courses/eiken_2/mock1_listening.js';

console.log('Successfully loaded eiken2_mock1_listening. Count:', eiken2_mock1_listening.length);

const updatedQuestions = eiken2_mock1_listening.map(q => {
    return {
        id: q.id,
        examSection: q.examSection,
        type: q.type,
        taskLabel: q.taskLabel,
        audioFile: `/assets/audio/eiken2_mock1/${q.id}.mp3`,
        audioText: q.audioText,
        script: q.script,
        question: q.question,
        options: q.options,
        correct: q.correct,
        explanation: q.explanation
    };
});

const newFileContent = `// ============================================================
// Eiken 2 Mock Test No.1 — Listening Section (計30問)
// 第1部：会話の内容一致選択 (15問)、第2部：文の内容一致選択 (15問)
// ============================================================

export const eiken2_mock1_listening = ${JSON.stringify(updatedQuestions, null, 2)};
`;

fs.writeFileSync(filePath, newFileContent, 'utf8');
console.log('Successfully added audioFile property and saved the file.');
