import fs from 'fs';

const filePath = './frontend/src/data/courses/eiken_5/vocab_units.js';
const content = fs.readFileSync(filePath, 'utf8');

// The file currently exports `eiken5_vocab_units`. We will append the converter at the end.
const appendContent = `

// Dynamically generate multiple-choice quiz questions from the units
export const eiken5_all_vocab_questions = eiken5_vocab_units.flatMap((unit) => 
    unit.words.map((w, wIdx) => {
        // Collect all possible meanings to use as distractors
        const allMeanings = eiken5_vocab_units.flatMap(u => u.words.map(xw => xw.meaning));
        const dummies = allMeanings.filter(m => m !== w.meaning).sort(() => 0.5 - Math.random()).slice(0, 3);
        const options = [w.meaning, ...dummies].sort(() => 0.5 - Math.random());
        
        return {
            id: \`eiken5_unit\${unit.unit}_\${wIdx}\`,
            type: 'word',
            mode: 'EN_TO_JP',
            examSection: 'VOCAB',
            taskLabel: \`Unit \${unit.unit}: \${unit.theme.split(' (')[0]}\`, // e.g. "Unit 1: Pronouns"
            question: w.word,
            options: options,
            correct: w.meaning,
            explanation: \`【品詞】\${w.partOfSpeech}\\n【例文】\${w.exampleEn}\\n【訳】\${w.exampleJa}\`
        };
    })
);
`;

fs.appendFileSync(filePath, appendContent, 'utf8');
console.log("Appended converter to vocab_units.js");
