import fs from 'fs';
import { eiken3_mock1_grammar } from './frontend/src/data/courses/eiken_3/mock1_grammar_reading.js';
import { eiken3_mock1_reading } from './frontend/src/data/courses/eiken_3/mock1_reading.js';
import { eiken3_mock1_listening } from './frontend/src/data/courses/eiken_3/mock1_listening.js';

let errorCount = 0;

console.log('--- Checking Syntax Questions ---');
eiken3_mock1_grammar.forEach((q, idx) => {
    // Check if answers array exists and correctAnswer matches
    if (!q.answers || !q.answers[0]) {
        console.log(`❌ [Syntax] ID ${q.id} missing answers array`);
        errorCount++;
    } else {
        const joinedAnswer = q.answers[0].join(' ');
        if (joinedAnswer !== q.correctAnswer && joinedAnswer.replace(/[.,!?]/g, '') !== q.correctAnswer.replace(/[.,!?]/g, '')) {
            console.log(`❌ [Syntax] ID ${q.id} correctAnswer mismatch. Joined: '${joinedAnswer}' vs Correct: '${q.correctAnswer}'`);
            errorCount++;
        }
    }

    // Check if choices contain everything in answers
    if (q.choices && q.answers && q.answers[0]) {
        const choiceCopy = [...q.choices];
        for (let word of q.answers[0]) {
            const idx = choiceCopy.indexOf(word);
            if (idx === -1) {
                console.log(`❌ [Syntax] ID ${q.id} word '${word}' in answer but not in choices! Choices: ${q.choices.join(', ')}`);
                errorCount++;
            } else {
                choiceCopy.splice(idx, 1);
            }
        }
    }
});

console.log('--- Checking Reading Questions ---');
eiken3_mock1_reading.forEach((q, idx) => {
    if (!q.options || q.options.length !== 4) {
        console.log(`❌ [Reading] ID ${q.id} does not have exactly 4 options`);
        errorCount++;
    }
    if (!q.correct) {
        console.log(`❌ [Reading] ID ${q.id} missing correct answer`);
        errorCount++;
    } else if (q.options && !q.options.includes(q.correct)) {
        console.log(`❌ [Reading] ID ${q.id} correct answer '${q.correct}' not found in options!`);
        errorCount++;
    }
    if (!q.passage || q.passage.trim() === '') {
        console.log(`❌ [Reading] ID ${q.id} missing passage text`);
        errorCount++;
    }
});

console.log('--- Checking Listening Questions ---');
eiken3_mock1_listening.forEach((q, idx) => {
    if (q.type === 'listening_quick') {
        if (!q.options || q.options.length !== 3) {
            console.log(`❌ [Listening Quick] ID ${q.id} does not have exactly 3 options`);
            errorCount++;
        }
    } else {
        if (!q.options || q.options.length !== 4) {
            console.log(`❌ [Listening Task] ID ${q.id} does not have exactly 4 options`);
            errorCount++;
        }
    }
    if (!q.correct) {
        console.log(`❌ [Listening] ID ${q.id} missing correct answer`);
        errorCount++;
    } else if (q.options && !q.options.includes(q.correct)) {
        console.log(`❌ [Listening] ID ${q.id} correct answer '${q.correct}' not found in options!`);
        errorCount++;
    }
});

console.log(`\n=== Validation Complete: ${errorCount} errors found ===`);
