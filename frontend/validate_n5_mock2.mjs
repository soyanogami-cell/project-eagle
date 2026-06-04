import { n5_mock_no2_pool } from './src/data/courses/jlpt_n5/mock_test_no2.js';

console.log("========================================");
console.log("Starting validation for N5 Mock Test No.2");
console.log("========================================");

let errors = [];
let totalQuestions = n5_mock_no2_pool.length;
console.log(`Total questions loaded: ${totalQuestions}`);

if (totalQuestions !== 91) {
    errors.push(`Total questions should be 91, but got ${totalQuestions}`);
}

// Count sections
let vocabCount = 0;
let grammarReadingCount = 0;
let listeningCount = 0;

n5_mock_no2_pool.forEach((q, idx) => {
    let questionRef = `Question #${idx + 1} (ID: ${q.id || 'N/A'})`;

    // 1. Check ID existence
    if (!q.id) {
        errors.push(`${questionRef} is missing 'id'`);
    }

    // 2. Check examSection
    if (!q.examSection) {
        errors.push(`${questionRef} is missing 'examSection'`);
    } else {
        if (q.examSection === 'VOCAB') vocabCount++;
        else if (q.examSection === 'GRAMMAR_READING') grammarReadingCount++;
        else if (q.examSection === 'LISTENING') listeningCount++;
        else {
            errors.push(`${questionRef} has unknown 'examSection': ${q.examSection}`);
        }
    }

    // 3. Check question or passage
    if (!q.question && !q.passage) {
        errors.push(`${questionRef} has neither 'question' nor 'passage'`);
    }

    // 4. Check choices and answers
    if (q.type === 'syntax') {
        if (!q.display) {
            errors.push(`${questionRef} (type syntax) is missing 'display'`);
        }
        if (!Array.isArray(q.answers) || q.answers.length === 0) {
            errors.push(`${questionRef} (type syntax) is missing or has empty 'answers' array`);
        }
        if (!Array.isArray(q.correctOrder)) {
            errors.push(`${questionRef} (type syntax) is missing 'correctOrder'`);
        }
    } else {
        if (!Array.isArray(q.choices) || q.choices.length === 0) {
            errors.push(`${questionRef} is missing or has empty 'choices'`);
        }
        if (q.answer === undefined || q.answer === null || q.answer === "") {
            errors.push(`${questionRef} is missing 'answer'`);
        } else if (Array.isArray(q.choices) && !q.choices.includes(q.answer)) {
            errors.push(`${questionRef} has 'answer' "${q.answer}" which is not in its 'choices' array: [${q.choices.join(', ')}]`);
        }
    }

    // 5. Check explanation
    if (!q.explanation) {
        errors.push(`${questionRef} is missing 'explanation'`);
    } else {
        if (!q.explanation.en) {
            errors.push(`${questionRef} is missing English ('en') explanation`);
        }
        if (!q.explanation.ja) {
            errors.push(`${questionRef} is missing Japanese ('ja') explanation`);
        }
    }

    // 6. Check listening fields
    if (q.examSection === 'LISTENING') {
        if (!q.audioFile) {
            errors.push(`${questionRef} (LISTENING) is missing 'audioFile'`);
        }
        if (!q.script || !Array.isArray(q.script)) {
            errors.push(`${questionRef} (LISTENING) is missing or has invalid 'script'`);
        }
    }
});

console.log("\nSection Breakdown:");
console.log(`- Vocabulary: ${vocabCount} (Target: 35)`);
console.log(`- Grammar & Reading: ${grammarReadingCount} (Target: 32)`);
console.log(`- Listening: ${listeningCount} (Target: 24)`);

if (vocabCount !== 35) errors.push(`Vocabulary count is ${vocabCount}, should be 35`);
if (grammarReadingCount !== 32) errors.push(`Grammar & Reading count is ${grammarReadingCount}, should be 32`);
if (listeningCount !== 24) errors.push(`Listening count is ${listeningCount}, should be 24`);

console.log("\n========================================");
if (errors.length === 0) {
    console.log("🟢 VALIDATION SUCCESSFUL! All checks passed!");
} else {
    console.log(`🔴 VALIDATION FAILED! Found ${errors.length} error(s):`);
    errors.forEach(e => console.log(`  - ${e}`));
}
console.log("========================================");

if (errors.length > 0) {
    process.exit(1);
} else {
    process.exit(0);
}
