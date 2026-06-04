import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Import the data
import { n3_syntax } from './frontend/src/data/questions_n3_syntax.js';

let errorCount = 0;

n3_syntax.forEach((q, index) => {
    // 1. Check if choices array has exactly 4 items
    if (!q.choices || q.choices.length !== 4) {
        console.error(`[Error] Q${index + 1} (${q.id}): 'choices' must contain exactly 4 items.`);
        errorCount++;
    }

    // 2. Check if answers exists and is an array
    if (!q.answers || !Array.isArray(q.answers)) {
        console.error(`[Error] Q${index + 1} (${q.id}): 'answers' must be an array.`);
        errorCount++;
    }

    // 3. Check if EVERY item in 'answers' exactly matches at least one item in 'choices'
    if (q.answers && q.choices) {
        q.answers.forEach(ans => {
            if (!q.choices.includes(ans)) {
                console.error(`[Error] Q${index + 1} (${q.id}): Answer '${ans}' is NOT found in choices [${q.choices.join(', ')}].`);
                errorCount++;
            }
        });
    }

    // 4. Validate 'display' structure exactly matches "＿＿ ＿＿ ★ ＿＿" or similar with exactly 4 slots (3 ＿＿ and 1 ★)
    const underscoreCount = (q.display.match(/＿＿/g) || []).length;
    const starCount = (q.display.match(/★/g) || []).length;
    if (underscoreCount !== 3 || starCount !== 1) {
        console.error(`[Error] Q${index + 1} (${q.id}): 'display' must have exactly 3 '＿＿' and 1 '★'. Found ${underscoreCount} underscores and ${starCount} stars.`);
        errorCount++;
    }
    
    // 5. English placeholder
    if (!q.english.includes('[Syntax]')) {
        console.warn(`[Warning] Q${index + 1} (${q.id}): 'english' is missing '[Syntax]' tag.`);
    }
});

if (errorCount === 0) {
    console.log("✅ Syntax validation passed perfectly! 0 errors.");
} else {
    console.log(`❌ Syntax validation failed with ${errorCount} errors.`);
}
