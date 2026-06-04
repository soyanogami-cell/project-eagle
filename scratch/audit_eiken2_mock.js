import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Data files paths
const rootDir = path.join(__dirname, '..');
const vocabPath = path.join(rootDir, 'frontend', 'src', 'data', 'courses', 'eiken_2', 'mock1_vocab.js');
const readingPath = path.join(rootDir, 'frontend', 'src', 'data', 'courses', 'eiken_2', 'mock1_grammar_reading.js');
const listeningPath = path.join(rootDir, 'frontend', 'src', 'data', 'courses', 'eiken_2', 'mock1_listening.js');

async function run() {
    console.log('🔍 Starting Rigorous Quality Audit for Eiken Grade 2 Mock Test...');

    // Dynamic imports
    const { eiken2_mock1_vocab } = await import(vocabPath);
    const { eiken2_mock1_grammar_reading } = await import(readingPath);
    const { eiken2_mock1_listening } = await import(listeningPath);

    const allQuestions = [
        ...eiken2_mock1_vocab,
        ...eiken2_mock1_grammar_reading,
        ...eiken2_mock1_listening
    ];

    console.log(`📊 Loaded total: ${allQuestions.length} questions.`);
    console.log(`   - Vocab (大問1): ${eiken2_mock1_vocab.length} questions`);
    console.log(`   - Cloze & Reading (大問2-3): ${eiken2_mock1_grammar_reading.length} questions`);
    console.log(`   - Listening (第1-2部): ${eiken2_mock1_listening.length} questions`);

    let errors = [];
    let warnings = [];
    const idSet = new Set();

    allQuestions.forEach((q, idx) => {
        const qLabel = `[ID: ${q.id || 'NO_ID'} at index ${idx}]`;

        // 1. ID Check
        if (!q.id) {
            errors.push(`${qLabel} Missing ID.`);
        } else if (idSet.has(q.id)) {
            errors.push(`${qLabel} Duplicate ID: ${q.id}`);
        } else {
            idSet.add(q.id);
        }

        // 2. Section & Type Check
        if (!q.type) {
            errors.push(`${qLabel} Missing type.`);
        }
        if (!q.examSection) {
            errors.push(`${qLabel} Missing examSection.`);
        }

        // 3. Options Validation
        if (!q.options || !Array.isArray(q.options)) {
            errors.push(`${qLabel} Missing or invalid options array.`);
        } else {
            if (q.options.length !== 4) {
                errors.push(`${qLabel} Has ${q.options.length} options (Expected exactly 4 for Eiken Grade 2).`);
            }
            
            // Check for empty options
            q.options.forEach((opt, optIdx) => {
                if (!opt || typeof opt !== 'string' || opt.trim() === '') {
                    errors.push(`${qLabel} Option at index ${optIdx} is empty or not a string.`);
                }
            });

            // Check for duplicate options
            const uniqueOpts = new Set(q.options.map(o => o.trim()));
            if (uniqueOpts.size !== q.options.length) {
                errors.push(`${qLabel} Contains duplicate options.`);
            }
        }

        // 4. Correct Answer Validation
        if (q.correct === undefined || q.correct === null) {
            errors.push(`${qLabel} Missing correct answer.`);
        } else {
            if (!q.options.includes(q.correct)) {
                errors.push(`${qLabel} Correct answer "${q.correct}" does not exactly match any of the choices: [${q.options.join(', ')}]`);
            }
        }

        // 5. Question Text Check
        if (!q.question || typeof q.question !== 'string' || q.question.trim() === '') {
            errors.push(`${qLabel} Missing or empty question text.`);
        }

        // 6. Explanation Check (Must be pedagogy and Japanese)
        if (!q.explanation || typeof q.explanation !== 'string' || q.explanation.trim() === '') {
            errors.push(`${qLabel} Missing explanation.`);
        } else {
            // Check if it has Japanese characters
            const hasJapanese = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/;
            if (!hasJapanese.test(q.explanation)) {
                warnings.push(`${qLabel} Explanation is not written in Japanese: "${q.explanation.slice(0, 30)}..."`);
            }
        }

        // 7. Hint Check (Ensure hint exists and does not reveal correct answer)
        if (!q.hint || typeof q.hint !== 'string' || q.hint.trim() === '') {
            errors.push(`${qLabel} Missing hint property.`);
        } else {
            // Check if correct answer (if longer than 2 chars) is contained in the hint (revealing answer)
            const cleanCorrect = q.correct.trim().toLowerCase();
            const cleanHint = q.hint.toLowerCase();
            if (cleanCorrect.length > 2 && cleanHint.includes(cleanCorrect)) {
                errors.push(`${qLabel} Hint reveals correct answer: "${q.hint}" (Answer: "${q.correct}")`);
            }
        }

        // 8. Listening specific checks
        if (q.type === 'listening') {
            if (!q.audioFile) {
                errors.push(`${qLabel} Listening question is missing audioFile property.`);
            }
            if (!q.audioText || typeof q.audioText !== 'string' || q.audioText.trim() === '') {
                errors.push(`${qLabel} Listening question is missing audioText.`);
            }
            if (!q.script || !Array.isArray(q.script) || q.script.length === 0) {
                errors.push(`${qLabel} Listening question is missing a script array.`);
            }
        }
    });

    console.log('\n--- 📝 Audit Summary ---');
    console.log(`❌ Errors found: ${errors.length}`);
    console.log(`⚠️ Warnings found: ${warnings.length}`);

    if (errors.length > 0) {
        console.log('\n🔴 Errors List:');
        errors.forEach(e => console.log('   -', e));
    } else {
        console.log('\n🟢 Zero Structural Errors found! Data integrity is 100% solid.');
    }

    if (warnings.length > 0) {
        console.log('\n🟡 Warnings List:');
        warnings.forEach(w => console.log('   -', w));
    }

    console.log('\n🎉 Audit Complete!');
}

run().catch(err => {
    console.error('Fatal Error during audit:', err);
});
