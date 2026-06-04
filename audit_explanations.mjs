import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import { n2_mock_no4_pool } from './frontend/src/data/courses/jlpt_n2/mock_test_no4.js';

let errorCount = 0;
let warningCount = 0;

console.log(`🔎 Starting auditing explanations for JLPT N2 Mock Test No.4 (Total: ${n2_mock_no4_pool.length} questions)...`);

n2_mock_no4_pool.forEach((q, idx) => {
    const qNum = idx + 1;
    const prefix = `[Q${qNum} - ID: ${q.id || 'NO_ID'}]`;

    const explanation = q.explanation;
    if (!explanation) {
        console.error(`❌ ${prefix} Explanation object is missing entirely.`);
        errorCount++;
        return;
    }

    const ja = explanation.ja || '';
    const en = explanation.en || '';

    // 1. Basic length and emptiness check
    if (ja.trim().length < 15) {
        console.error(`❌ ${prefix} Japanese explanation is too short or empty (${ja.trim().length} chars). Content: "${ja}"`);
        errorCount++;
      }
      if (en.trim().length < 25) {
        console.error(`❌ ${prefix} English explanation is too short or empty (${en.trim().length} chars). Content: "${en}"`);
        errorCount++;
      }

    // 2. Placeholder check (AI residue)
    const placeholders = ['TODO', 'placeholder', 'insert here', '翻訳', 'undefined', 'null', '[正解]'];
    placeholders.forEach(ph => {
        if (ja.toLowerCase().includes(ph) || en.toLowerCase().includes(ph)) {
            console.error(`❌ ${prefix} Detected potential placeholder '${ph}' in explanation.`);
            errorCount++;
        }
    });

    // 3. Match answer word check
    // Get the correct answer string
    let answerStr = null;
    if (q.answers && Array.isArray(q.answers) && q.answers.length > 0) {
        answerStr = q.answers[0];
    } else if (q.hiragana && Array.isArray(q.hiragana) && q.hiragana.length > 0) {
        answerStr = q.hiragana[0];
    } else if (q.kanji && Array.isArray(q.kanji) && q.kanji.length > 0) {
        answerStr = q.kanji[0];
    } else if (typeof q.hiragana === 'string') {
        answerStr = q.hiragana;
    } else if (typeof q.kanji === 'string') {
        answerStr = q.kanji;
    }

    if (answerStr) {
        // Strip out question numbering (e.g. "1. 対向式" -> "対向式")
        const cleanAnswer = answerStr.replace(/^\d+[\.\s]*/, '').trim();

        // Check if the cleaned answer word exists in Japanese explanation
        if (q.examSection !== 'LISTENING' && !ja.includes(cleanAnswer)) {
            console.warn(`⚠️ ${prefix} Correct answer '${cleanAnswer}' is NOT explicitly mentioned in the Japanese explanation.`);
            warningCount++;
        }

        // For Listening, check if the choice number (e.g. "1") is mentioned in the Japanese explanation
        if (q.examSection === 'LISTENING') {
            const numMatch = answerStr.match(/^(\d+)/);
            if (numMatch) {
                const choiceNum = numMatch[1];
                if (!ja.includes(choiceNum) && !ja.includes(convertToKanjiNum(choiceNum))) {
                    console.warn(`⚠️ ${prefix} Listening answer number '${choiceNum}' is NOT explicitly mentioned in the Japanese explanation.`);
                    warningCount++;
                }
            }
        }
    }

    // 4. Inconsistency check (e.g., mismatch of referenced choices)
    // Check if one language mentions "Choice 1" or "1番" while the other mentions another number
    const jaNumbers = ja.match(/\d/g) || [];
    const enNumbers = en.match(/\d/g) || [];
    // Just a soft check to see if they might be talking about completely different choices
    if (jaNumbers.length > 0 && enNumbers.length > 0) {
        // Find if the correct choice number is at least consistent
        if (answerStr && q.examSection === 'LISTENING') {
            const numMatch = answerStr.match(/^(\d+)/);
            if (numMatch) {
                const num = numMatch[1];
                const jaHasNum = ja.includes(num) || ja.includes(convertToKanjiNum(num));
                const enHasNum = en.includes(num);
                if (jaHasNum !== enHasNum) {
                    console.warn(`⚠️ ${prefix} Potential choice inconsistency. Japanese mentions correct choice number: ${jaHasNum}, English: ${enHasNum}`);
                    warningCount++;
                }
            }
        }
    }
});

function convertToKanjiNum(numStr) {
    const map = { '1': '一', '2': '二', '3': '三', '4': '四' };
    return map[numStr] || numStr;
}

console.log(`\n🏁 Auditing finished:`);
console.log(`- Total Checked: ${n2_mock_no4_pool.length} explanations`);
console.log(`- Errors (Blockers): ${errorCount}`);
console.log(`- Warnings (Suggestions): ${warningCount}`);

if (errorCount === 0) {
    console.log(`✅ All explanations are robust and structurally valid!`);
    process.exit(0);
} else {
    console.error(`❌ Found ${errorCount} blocker errors in explanations.`);
    process.exit(1);
}
