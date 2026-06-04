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
    transpileFile('src/data/courses/eiken_2/vocab_units.js', 'verify_vocab_units.tmp.js');

} catch (err) {
    console.error("❌ Transpilation failed:", err);
    process.exit(1);
}

console.log("\nRunning offline synonym validation tests for Eiken Grade 2...");

// Load the newly generated modules
const { eiken_2_vocab_questions } = require('./verify_vocab_units.tmp.js');
const { checkAnswerCore } = require('./verify_quizLogic.tmp.js');

console.log(`Total Eiken 2 questions loaded: ${eiken_2_vocab_questions.length}`);

// Find test questions
const qAchieve = eiken_2_vocab_questions.find(q => q.question === 'achieve');
const qRealize = eiken_2_vocab_questions.find(q => q.question === 'realize');
const qOpportunity = eiken_2_vocab_questions.find(q => q.question === 'opportunity');
const qComplain = eiken_2_vocab_questions.find(q => q.question === 'complain');
const qAvailable = eiken_2_vocab_questions.find(q => q.question === 'available');

if (!qAchieve || !qRealize || !qOpportunity || !qComplain || !qAvailable) {
    console.error("Failed to load test questions (achieve, realize, opportunity, complain, or available)!");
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

// Test cases for "achieve" (meaning: "達成する、成し遂げる")
console.log("\n--- Testing 'achieve' (Synonym splits & verbs) ---");
allPassed &= runTest(qAchieve, "達成する", true);
allPassed &= runTest(qAchieve, "成し遂げる", true);
allPassed &= runTest(qAchieve, "達成", true);
allPassed &= runTest(qAchieve, "成し遂げ", true);
allPassed &= runTest(qAchieve, "達成する、成し遂げる", true);
allPassed &= runTest(qAchieve, "失敗する", false);

// Test cases for "realize" (meaning: "気づく、理解する、実現する")
console.log("\n--- Testing 'realize' (Multi-meaning splits) ---");
allPassed &= runTest(qRealize, "気づく", true);
allPassed &= runTest(qRealize, "理解する", true);
allPassed &= runTest(qRealize, "実現する", true);
allPassed &= runTest(qRealize, "理解", true);
allPassed &= runTest(qRealize, "実現", true);
allPassed &= runTest(qRealize, "誤解する", false);

// Test cases for "opportunity" (meaning: "機会、好機")
console.log("\n--- Testing 'opportunity' (Nouns) ---");
allPassed &= runTest(qOpportunity, "機会", true);
allPassed &= runTest(qOpportunity, "好機", true);
allPassed &= runTest(qOpportunity, "機会、好機", true);
allPassed &= runTest(qOpportunity, "危機", false);

// Test cases for "complain" (meaning: "不平を言う、文句を言う")
console.log("\n--- Testing 'complain' ---");
allPassed &= runTest(qComplain, "不平を言う", true);
allPassed &= runTest(qComplain, "文句を言う", true);
allPassed &= runTest(qComplain, "不平", true);
allPassed &= runTest(qComplain, "文句", true);
allPassed &= runTest(qComplain, "褒める", false);

// Test cases for "available" (meaning: "利用できる、入手できる、手が空いている")
console.log("\n--- Testing 'available' (Complex adjectives) ---");
allPassed &= runTest(qAvailable, "利用できる", true);
allPassed &= runTest(qAvailable, "入手できる", true);
allPassed &= runTest(qAvailable, "手が空いている", true);
allPassed &= runTest(qAvailable, "利用", true);
allPassed &= runTest(qAvailable, "入手", true);
allPassed &= runTest(qAvailable, "利用できない", false);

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
    console.log("🎉 ALL EIKEN 2 TESTS PASSED! Offline synonym validation successful.");
    process.exit(0);
} else {
    console.error("❌ SOME EIKEN 2 TESTS FAILED! Please inspect the output above.");
    process.exit(1);
}
