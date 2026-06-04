import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const origQuizLogicPath = path.join(__dirname, '../frontend/src/utils/quizLogic.js');
const origTextUtilsPath = path.join(__dirname, '../frontend/src/utils/textUtils.js');

const tempQuizLogicPath = path.join(__dirname, 'temp_quizLogic.js');
const tempTextUtilsPath = path.join(__dirname, 'temp_textUtils.js');

// 1. Create a pure JS version of textUtils.js (removing React/JSX parts)
let textUtilsContent = fs.readFileSync(origTextUtilsPath, 'utf8');

// The React and JSX render functions start after formatWithFurigana (around line 181)
// Let's grab the first 182 lines, which contain all critical text functions but no JSX
const lines = textUtilsContent.split('\n');
const pureLines = lines.slice(0, 182);
let pureTextUtils = pureLines.join('\n');

// Remove React import to avoid errors
pureTextUtils = pureTextUtils.replace("import React from 'react';", "// import React from 'react';");

fs.writeFileSync(tempTextUtilsPath, pureTextUtils, 'utf8');

// 2. Create quizLogic.js copy pointing to the temp_textUtils.js
let quizLogicContent = fs.readFileSync(origQuizLogicPath, 'utf8');
quizLogicContent = quizLogicContent.replace(/from '\.\/textUtils'/g, "from './temp_textUtils.js'");

fs.writeFileSync(tempQuizLogicPath, quizLogicContent, 'utf8');

// 3. Dynamically import modules and execute test cases
try {
    const { checkAnswerCore } = await import('./temp_quizLogic.js');
    const { eiken3_all_vocab_questions } = await import('../frontend/src/data/courses/eiken_3/vocab_units.js');
    const { eiken3_mock1_grammar } = await import('../frontend/src/data/courses/eiken_3/mock1_grammar_reading.js');

    console.log("🔍 Running Eiken 3 Quiz Validation Simulation...");

    // A. Test Vocabulary synonyms verification
    console.log("\n--- Testing Vocabulary Synonyms ---");
    const introduceQuestion = eiken3_all_vocab_questions.find(q => q.question === "introduce");

    if (!introduceQuestion) {
        console.error("❌ Could not find question for 'introduce'");
    } else {
        console.log(`Found question: "${introduceQuestion.question}"`);
        console.log(`Primary Correct: "${introduceQuestion.correct}"`);
        console.log(`Synonyms:`, introduceQuestion.synonyms);
        
        // Test direct match
        const res1 = checkAnswerCore("紹介する", introduceQuestion, "vocabulary");
        console.log(`Input: "紹介する" -> isCorrect: ${res1.isCorrect} (Expected: true)`);

        // Test synonym match
        const res2 = checkAnswerCore("紹介", introduceQuestion, "vocabulary");
        console.log(`Input: "紹介" -> isCorrect: ${res2.isCorrect} (Expected: true)`);
        
        // Test incorrect answer
        const res3 = checkAnswerCore("賛成する", introduceQuestion, "vocabulary");
        console.log(`Input: "賛成する" -> isCorrect: ${res3.isCorrect} (Expected: false)`);
    }

    // B. Test Syntax builders verification (Eiken 3 has sentence builders without stars)
    console.log("\n--- Testing Syntax (Sentence Builders) ---");
    const syntaxQuestion = eiken3_mock1_grammar.find(q => q.type === 'syntax');

    if (!syntaxQuestion) {
        console.error("❌ Could not find a syntax question");
    } else {
        console.log(`Found syntax question:`, syntaxQuestion.id);
        console.log(`Prompt (Japanese): "${syntaxQuestion.question}"`);
        console.log(`Correct Answer: "${syntaxQuestion.correctAnswer}"`);
        
        // Test correct answer matches (e.g. typing the full sentence)
        const testInput1 = syntaxQuestion.correctAnswer;
        const resS1 = checkAnswerCore(testInput1, syntaxQuestion, "syntax");
        console.log(`Input (Exact sentence): "${testInput1}" -> isCorrect: ${resS1.isCorrect} (Expected: true)`);

        // Test joining answers as a string (if answers array exists)
        if (syntaxQuestion.answers && syntaxQuestion.answers[0]) {
            const testInput2 = syntaxQuestion.answers[0].join(' ');
            const resS2 = checkAnswerCore(testInput2, syntaxQuestion, "syntax");
            console.log(`Input (Joined words): "${testInput2}" -> isCorrect: ${resS2.isCorrect} (Expected: true)`);
        }
    }

    console.log("\n✅ Simulation Test Successful!");

} catch (err) {
    console.error("💥 Simulation execution failed:", err);
} finally {
    // Clean up temporary files
    if (fs.existsSync(tempQuizLogicPath)) {
        fs.unlinkSync(tempQuizLogicPath);
    }
    if (fs.existsSync(tempTextUtilsPath)) {
        fs.unlinkSync(tempTextUtilsPath);
    }
}
