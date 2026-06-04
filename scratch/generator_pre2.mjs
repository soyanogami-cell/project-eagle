import fs from 'fs';
import path from 'path';

// Load the huge SEO vocabulary data file
const seoFilePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/eiken_seo/seo_vocab_eiken_pre2.js';
const outputDir = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_pre2';
const outputFilePath = path.join(outputDir, 'vocab_units.js');

if (!fs.existsSync(seoFilePath)) {
    console.error(`SEO data file not found: ${seoFilePath}`);
    process.exit(1);
}

console.log("Loading SEO vocabulary data...");
const module = await import(`file://${seoFilePath}`);
const SEO_VOCAB_EIKEN_PRE2 = module.SEO_VOCAB_EIKEN_PRE2;

const wordsKeys = Object.keys(SEO_VOCAB_EIKEN_PRE2);
console.log(`Successfully loaded ${wordsKeys.length} vocabulary words!`);

// Extract all unique meanings and words for dummy pooling
const allMeanings = [...new Set(wordsKeys.map(k => SEO_VOCAB_EIKEN_PRE2[k].meaning.trim()))];
const allWords = wordsKeys.map(k => SEO_VOCAB_EIKEN_PRE2[k].word.trim());

// 1. Generate basic vocabulary questions (word quiz)
console.log("Generating vocabulary quizzes...");
const eiken_pre2_vocab_questions = wordsKeys.map((key, idx) => {
    const item = SEO_VOCAB_EIKEN_PRE2[key];
    
    // Select 3 random unique meanings as distractors
    const distractors = allMeanings
        .filter(m => m !== item.meaning.trim())
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);
        
    // Combine correct answer and distractors, shuffle
    const options = [item.meaning.trim(), ...distractors].sort(() => 0.5 - Math.random());
    
    return {
        id: `eiken_pre2_vocab_${key}`,
        type: 'word',
        mode: 'EN_TO_JP',
        examSection: 'VOCAB',
        taskLabel: '準2級 必須単語',
        question: item.word,
        options: options,
        correct: item.meaning.trim(),
        hint: `💡 品詞: ${item.partOfSpeech} / 頭文字: ${item.word.charAt(0)}で始まる${item.word.length}文字の単語`,
        explanation: `【品詞】${item.partOfSpeech}\n【意味】${item.meaning}\n【例文】${item.exampleEn}\n【訳】${item.exampleJa}\n\n💡【プロのアドバイス】\n${item.nuance}`
    };
});

// 2. Generate fill-in-the-blank questions (cloze tests) from demoQuestions
console.log("Generating fill-in-the-blank questions with auto-healing...");
const eiken_pre2_fill_in_blank_questions = [];

wordsKeys.forEach((key) => {
    const item = SEO_VOCAB_EIKEN_PRE2[key];
    if (item.demoQuestions && Array.isArray(item.demoQuestions)) {
        item.demoQuestions.forEach((q, qIdx) => {
            let correct = q.answers && q.answers[0] ? q.answers[0].trim() : '';
            if (!correct) return; // Skip if no correct answer is defined

            // Extract choices and heal flat list (split on comma if there is a comma in a single choice string)
            let rawChoices = [];
            if (Array.isArray(q.choices)) {
                q.choices.forEach(choice => {
                    if (typeof choice === 'string') {
                        // Split on comma only if it's a grouped choice (e.g. "a, b, c") and does not contain the answer as a whole comma-separated phrase
                        if (choice.includes(',') && !choice.trim().includes(correct)) {
                            choice.split(',').forEach(sub => rawChoices.push(sub.trim()));
                        } else {
                            rawChoices.push(choice.trim());
                        }
                    }
                });
            }

            // Remove duplicates and empty options
            let cleanChoices = [...new Set(rawChoices)].filter(c => c !== '');

            // Case-insensitive match for the correct answer in choices
            let foundCorrect = cleanChoices.find(c => c.toLowerCase() === correct.toLowerCase());
            if (foundCorrect) {
                correct = foundCorrect; // Align correct casing with choice list
            } else {
                cleanChoices.push(correct); // Push if not found
            }

            cleanChoices = [...new Set(cleanChoices)];

            // If cleanChoices exceeds 4, keep correct and randomly select 3 distractors
            if (cleanChoices.length > 4) {
                const distractors = cleanChoices.filter(c => c !== correct);
                cleanChoices = [correct, ...distractors.sort(() => 0.5 - Math.random()).slice(0, 3)];
            }

            // If cleanChoices is less than 4, fill with dummy English words from vocabulary pool
            if (cleanChoices.length < 4) {
                const needed = 4 - cleanChoices.length;
                const dummyPool = allWords.filter(w => 
                    !cleanChoices.map(c => c.toLowerCase()).includes(w.toLowerCase()) && 
                    w.toLowerCase() !== correct.toLowerCase()
                );
                const selectedDummies = dummyPool.sort(() => 0.5 - Math.random()).slice(0, needed);
                cleanChoices.push(...selectedDummies);
            }

            const finalOptions = cleanChoices.sort(() => 0.5 - Math.random());

            eiken_pre2_fill_in_blank_questions.push({
                id: `eiken_pre2_fill_in_${key}_${qIdx}`,
                type: 'word',
                mode: 'EN_TO_JP',
                examSection: 'VOCAB',
                taskLabel: '準2級 短文空所補充',
                question: q.question,
                options: finalOptions,
                correct: correct,
                hint: `💡 ニュアンスヒント:\n${item.nuance}`,
                explanation: `【正解】${correct}\n\n【日本語解説】\n${q.explanation?.ja || ''}\n\n【英語解説】\n${q.explanation?.en || ''}`
            });
        });
    }
});

console.log(`Generated ${eiken_pre2_vocab_questions.length} vocab quizzes.`);
console.log(`Generated ${eiken_pre2_fill_in_blank_questions.length} fill-in-the-blank questions.`);

// Create output directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

// Write arrays to output file
const codeContent = `// Auto-generated Eiken Grade Pre-2 question pools
// Generated from Eiken Pre-2 SEO Vocabulary Dataset

export const eiken_pre2_vocab_questions = ${JSON.stringify(eiken_pre2_vocab_questions, null, 4)};

export const eiken_pre2_fill_in_blank_questions = ${JSON.stringify(eiken_pre2_fill_in_blank_questions, null, 4)};

export const eiken_pre2_all_questions = [
    ...eiken_pre2_vocab_questions,
    ...eiken_pre2_fill_in_blank_questions
];
`;

fs.writeFileSync(outputFilePath, codeContent, 'utf8');
console.log(`Successfully wrote production-ready question pool to: ${outputFilePath}`);
