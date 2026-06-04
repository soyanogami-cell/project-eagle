const fs = require('fs');
const path = require('path');
const babel = require('@babel/core');

console.log("=== Setting up Babel Transpilation Environment for Eiken Pre-1 ===");

const transpileFile = (srcRelativePath, destName, customProcessor) => {
    const srcPath = path.join(__dirname, srcRelativePath);
    let code = fs.readFileSync(srcPath, 'utf8');
    
    // Transpile ESM and JSX using project's Babel core
    const result = babel.transformSync(code, {
        filename: srcPath,
        presets: [
            '@babel/preset-env',
            ['@babel/preset-react', { runtime: 'automatic' }]
        ]
    });
    
    let compiledCode = result.code;
    if (customProcessor) {
        compiledCode = customProcessor(compiledCode);
    }
    
    const destPath = path.join(__dirname, destName);
    fs.writeFileSync(destPath, compiledCode, 'utf8');
    console.log(`Transpiled ${srcRelativePath} -> ${destName}`);
    return destPath;
};

try {
    // 1. Transpile textUtils.js
    transpileFile('src/utils/textUtils.js', 'verify_textUtils.tmp.js');

    // 2. Transpile quizLogic.js (and point its textUtils import to the temp CJS one)
    transpileFile('src/utils/quizLogic.js', 'verify_quizLogic.tmp.js', (code) => {
        // Point import to our transpiled textUtils
        return code.replace(/require\(['"]\.\/textUtils['"]\)/g, `require('./verify_textUtils.tmp.js')`);
    });

    // 3. Transpile vocab_units.js for Eiken Pre-1
    transpileFile('src/data/courses/eiken_pre1/vocab_units.js', 'verify_vocab_units.tmp.js');

} catch (err) {
    console.error("❌ Transpilation failed:", err);
    process.exit(1);
}

console.log("\nRunning offline synonym validation tests for Eiken Grade Pre-1...");

// Load the newly generated modules
const { eiken_pre1_vocab_questions } = require('./verify_vocab_units.tmp.js');
const { checkAnswerCore } = require('./verify_quizLogic.tmp.js');

console.log(`Total Eiken Pre-1 questions loaded: ${eiken_pre1_vocab_questions.length}`);

// Find test questions
const qAllocate = eiken_pre1_vocab_questions.find(q => q.question === 'allocate');
const qScrutinize = eiken_pre1_vocab_questions.find(q => q.question === 'scrutinize');
const qObstacle = eiken_pre1_vocab_questions.find(q => q.question === 'obstacle');
const qDeprive = eiken_pre1_vocab_questions.find(q => q.question === 'deprive');

if (!qAllocate || !qScrutinize || !qObstacle || !qDeprive) {
    console.error("Failed to load test questions (allocate, scrutinize, obstacle, or deprive)!");
    cleanUp();
    process.exit(1);
}

const runTest = (q, input, expectedCorrect) => {
    const result = checkAnswerCore(input, q, 'vocab');
    const passed = result.isCorrect === expectedCorrect;
    console.log(`[${passed ? 'PASS' : 'FAIL'}] Word: "${q.question}" | Input: "${input}" | Expected: ${expectedCorrect} | Actual: ${result.isCorrect} (CorrectText: "${result.correctText}")`);
    return passed;
};

let allPassed = true;

// Test cases for "allocate" (meaning: "割り当てる、配分する")
console.log("\n--- Testing 'allocate' (Synonym splits & verbs) ---");
allPassed &= runTest(qAllocate, "割り当てる", true);
allPassed &= runTest(qAllocate, "配分する", true);
allPassed &= runTest(qAllocate, "割り当て", true);
allPassed &= runTest(qAllocate, "配分", true);
allPassed &= runTest(qAllocate, "割り当てる、配分する", true);
allPassed &= runTest(qAllocate, "貯める", false);

// Test cases for "scrutinize" (meaning: "注意深く観察する、詳細に調査する")
console.log("\n--- Testing 'scrutinize' ---");
allPassed &= runTest(qScrutinize, "注意深く観察する", true);
allPassed &= runTest(qScrutinize, "詳細に調査する", true);
allPassed &= runTest(qScrutinize, "注意深く観察", true);
allPassed &= runTest(qScrutinize, "詳細に調査", true);
allPassed &= runTest(qScrutinize, "無視する", false);

// Test cases for "obstacle" (meaning: "障害、邪魔もの")
console.log("\n--- Testing 'obstacle' ---");
allPassed &= runTest(qObstacle, "障害", true);
allPassed &= runTest(qObstacle, "邪魔もの", true);
allPassed &= runTest(qObstacle, "支援", false);

// Test cases for "deprive" (meaning: "奪う、剥奪する")
console.log("\n--- Testing 'deprive' ---");
allPassed &= runTest(qDeprive, "奪う", true);
allPassed &= runTest(qDeprive, "剥奪する", true);
allPassed &= runTest(qDeprive, "与える", false);

function cleanUp() {
    console.log("\nCleaning up temporary CJS files...");
    try {
        fs.unlinkSync(path.join(__dirname, 'verify_textUtils.tmp.js'));
        fs.unlinkSync(path.join(__dirname, 'verify_quizLogic.tmp.js'));
        fs.unlinkSync(path.join(__dirname, 'verify_vocab_units.tmp.js'));
    } catch (e) {
        console.error("Cleanup warning:", e.message);
    }
}

cleanUp();

console.log("\n==================================================");
if (allPassed) {
    console.log("🎉 ALL EIKEN PRE-1 TESTS PASSED! Offline synonym validation successful.");
    process.exit(0);
} else {
    console.error("❌ SOME EIKEN PRE-1 TESTS FAILED! Please inspect the output above.");
    process.exit(1);
}
