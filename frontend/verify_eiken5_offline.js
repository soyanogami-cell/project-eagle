const fs = require('fs');
const path = require('path');
const babel = require('@babel/core');

console.log("=== Setting up Babel Transpilation Environment ===");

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

    // 3. Transpile vocab_units.js
    transpileFile('src/data/courses/eiken_5/vocab_units.js', 'verify_vocab_units.tmp.js');

} catch (err) {
    console.error("❌ Transpilation failed:", err);
    process.exit(1);
}

console.log("\nRunning offline synonym validation tests...");

// Load the newly generated modules
const { eiken5_all_vocab_questions } = require('./verify_vocab_units.tmp.js');
const { checkAnswerCore } = require('./verify_quizLogic.tmp.js');

console.log(`Total questions loaded: ${eiken5_all_vocab_questions.length}`);

// Find test questions
const qI = eiken5_all_vocab_questions.find(q => q.question === 'I');
const qWet = eiken5_all_vocab_questions.find(q => q.question === 'wet');
const qDisagree = eiken5_all_vocab_questions.find(q => q.question === 'disagree');

if (!qI || !qWet || !qDisagree) {
    console.error("Failed to load test questions (I, wet, or disagree)!");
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

// Test cases for "I" (meaning: "私は、私が")
console.log("\n--- Testing 'I' (Vocab synonyms) ---");
allPassed &= runTest(qI, "わたし", true);
allPassed &= runTest(qI, "私", true);
allPassed &= runTest(qI, "私は", true);
allPassed &= runTest(qI, "私が", true);
allPassed &= runTest(qI, "ぼく", true);
allPassed &= runTest(qI, "僕", true);
allPassed &= runTest(qI, "俺", true);
allPassed &= runTest(qI, "watashi", true);
allPassed &= runTest(qI, "boku", true);
allPassed &= runTest(qI, "orega", true);
allPassed &= runTest(qI, "彼女", false);
allPassed &= runTest(qI, "kanojo", false);

// Test cases for "wet" (meaning: "濡れた、しめった")
console.log("\n--- Testing 'wet' (Enriched regex/synonym splits) ---");
allPassed &= runTest(qWet, "濡れた", true);
allPassed &= runTest(qWet, "しめった", true);
allPassed &= runTest(qWet, "ぬれた", true);
allPassed &= runTest(qWet, "湿った", true); 
allPassed &= runTest(qWet, "nureta", true);
allPassed &= runTest(qWet, "乾いた", false);

// Test cases for "disagree" (meaning: "意見が合わない、反対する")
console.log("\n--- Testing 'disagree' (Multi-meaning splits) ---");
allPassed &= runTest(qDisagree, "意見が合わない", true);
allPassed &= runTest(qDisagree, "反対する", true);
allPassed &= runTest(qDisagree, "hantaisuru", true);
allPassed &= runTest(qDisagree, "iken ga awanai", true);
allPassed &= runTest(qDisagree, "同意する", false);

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
    console.log("🎉 ALL TESTS PASSED! Offline synonym validation successful.");
    process.exit(0);
} else {
    console.error("❌ SOME TESTS FAILED! Please inspect the output above.");
    process.exit(1);
}
