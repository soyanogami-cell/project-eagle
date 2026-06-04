const fs = require('fs');
const path = require('path');
const babel = require('@babel/core');

console.log("=== Setting up Babel Transpilation Environment for Eiken Grade 1 ===");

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

    // 3. Transpile vocab_units.js for Eiken 1
    transpileFile('src/data/courses/eiken_1/vocab_units.js', 'verify_vocab_units.tmp.js');

} catch (err) {
    console.error("❌ Transpilation failed:", err);
    process.exit(1);
}

console.log("\nRunning offline synonym validation tests for Eiken Grade 1...");

// Load the newly generated modules
const { eiken_1_vocab_questions } = require('./verify_vocab_units.tmp.js');
const { checkAnswerCore } = require('./verify_quizLogic.tmp.js');

console.log(`Total Eiken 1 questions loaded: ${eiken_1_vocab_questions.length}`);

// Find test questions
const qAlleviate = eiken_1_vocab_questions.find(q => q.question === 'alleviate');
const qDemise = eiken_1_vocab_questions.find(q => q.question === 'demise');
const qHinder = eiken_1_vocab_questions.find(q => q.question === 'hinder');
const qTactful = eiken_1_vocab_questions.find(q => q.question === 'tactful');

if (!qAlleviate || !qDemise || !qHinder || !qTactful) {
    console.error("Failed to load test questions (alleviate, demise, hinder, or tactful)!");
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

// Test cases for "alleviate" (meaning: "〜を和らげる、緩和する")
console.log("\n--- Testing 'alleviate' (Leading particle strip & split) ---");
allPassed &= runTest(qAlleviate, "〜を和らげる、緩和する", true);
allPassed &= runTest(qAlleviate, "和らげる", true);
allPassed &= runTest(qAlleviate, "緩和する", true);
allPassed &= runTest(qAlleviate, "和らげ", true);
allPassed &= runTest(qAlleviate, "緩和", true);
allPassed &= runTest(qAlleviate, "悪化させる", false);

// Test cases for "demise" (meaning: "消滅、終焉、急逝、死去")
console.log("\n--- Testing 'demise' ---");
allPassed &= runTest(qDemise, "消滅", true);
allPassed &= runTest(qDemise, "終焉", true);
allPassed &= runTest(qDemise, "急逝", true);
allPassed &= runTest(qDemise, "死去", true);
allPassed &= runTest(qDemise, "誕生", false);

// Test cases for "hinder" (meaning: "〜を妨げる、邪魔する、遅らせる")
console.log("\n--- Testing 'hinder' ---");
allPassed &= runTest(qHinder, "妨げる", true);
allPassed &= runTest(qHinder, "邪魔する", true);
allPassed &= runTest(qHinder, "遅らせる", true);
allPassed &= runTest(qHinder, "妨げ", true);
allPassed &= runTest(qHinder, "邪魔", true);
allPassed &= runTest(qHinder, "遅ら", true);
allPassed &= runTest(qHinder, "助ける", false);

// Test cases for "tactful" (meaning: "機転のきく、配慮のある、抜け目のない")
console.log("\n--- Testing 'tactful' ---");
allPassed &= runTest(qTactful, "機転のきく", true);
allPassed &= runTest(qTactful, "配慮のある", true);
allPassed &= runTest(qTactful, "抜け目のない", true);
allPassed &= runTest(qTactful, "無礼な", false);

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
    console.log("🎉 ALL EIKEN 1 TESTS PASSED! Offline synonym validation successful.");
    process.exit(0);
} else {
    console.error("❌ SOME EIKEN 1 TESTS FAILED! Please inspect the output above.");
    process.exit(1);
}
