import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';
import dotenv from 'dotenv';
dotenv.config();

const API_KEY = process.env.GOOGLE_API_KEY;
if (!API_KEY) {
    console.error("No GOOGLE_API_KEY found in .env");
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({
    model: "gemini-3.1-pro-preview",
    generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.2,
    }
});

const delay = ms => new Promise(res => setTimeout(res, ms));

const GRAMMAR_CATEGORIES = [
    { unit: 1, theme: "To-Infinitive & Gerunds", desc: "It is ~ for 人 to ~ 構文、動名詞、不定詞の名詞・形容詞・副詞的用法" },
    { unit: 2, theme: "Sentence Patterns (SVOC, SVOO)", desc: "第4文型(SVOO: give, show, teach)、第5文型(SVOC: make, call, name)" },
    { unit: 3, theme: "Relative Pronouns", desc: "関係代名詞の主格 (who, which, that) と目的格の省略" },
    { unit: 4, theme: "Passive Voice & Comparisons", desc: "受動態(be + 過去分詞)、比較級・最上級・原級(as ~ as)" },
    { unit: 5, theme: "Important Idioms", desc: "look forward to, be going to, have to, be able to などの頻出熟語を使った整序" }
];

async function generateSyntaxUnit(category) {
    console.log(`Generating Syntax Unit ${category.unit}: ${category.theme}...`);
    const prompt = `
Generate EXACTLY 10 English word-ordering (syntax/grammar) questions for Eiken Grade 3 (英検3級レベル) focusing on the category: "${category.theme}" (${category.desc}).
These are "Sentence Builder" questions where learners must put the words in the correct order to form a sentence.

To achieve world-class pedagogical quality, you must provide a "syntaxPattern" breakdown of the correct sentence to visually explain the grammatical roles (Subject, Verb, Object, Complement, Modifier).
Also provide a "pedagogicalExplanation" that explains WHY this order is correct, focusing on the grammar rules tested in Eiken 3.

Output a JSON array of objects with the following schema:
[
  {
    "japanese": "The Japanese meaning of the sentence",
    "english": "The full correct English sentence",
    "display": "The display text showing the Japanese meaning and the English sentence with blanks (e.g., 'I am ＿＿ ＿＿ ＿＿ ＿＿ you.')",
    "choices": ["array", "of", "shuffled", "words"],
    "answers": [["array", "of", "words", "in", "correct", "order"]],
    "correctAnswer": "the correct ordered string",
    "pedagogicalExplanation": "A helpful grammar explanation for Japanese learners.",
    "syntaxPattern": [
        { "text": "Subject text", "role": "S" },
        { "text": "Verb text", "role": "V" },
        { "text": "Object text", "role": "O" },
        { "text": "Complement text", "role": "C" },
        { "text": "Modifier/Prepositional phrase text", "role": "M" },
        { "text": "Conjunction text", "role": "Conj" }
    ]
  }
]

Notes:
- 'choices' should contain the parts that go into the blanks.
- 'answers' is an array containing an array of strings in the correct sequence.
- 'correctAnswer' is the joined string of the correct sequence.
- 'syntaxPattern' must cover the entire correct english sentence in order. Use the roles: "S", "V", "O", "C", "M", "Conj". If a word doesn't perfectly fit, use "M" or group it intelligently.
`;

    try {
        const result = await model.generateContent(prompt);
        const text = result.response.text();
        const items = JSON.parse(text);
        return {
            unit: category.unit,
            theme: category.theme,
            questions: items
        };
    } catch (e) {
        console.error(`❌ Failed on Syntax Unit ${category.unit}:`, e.message);
        return null;
    }
}

async function run() {
    let allQuestions = [];
    
    for (const category of GRAMMAR_CATEGORIES) {
        const unitData = await generateSyntaxUnit(category);
        if (unitData) {
            const formattedQuestions = unitData.questions.map((q, idx) => ({
                id: `eiken3_syntax_u${unitData.unit}_${idx}`,
                type: 'syntax',
                examSection: 'SYNTAX',
                taskLabel: `Unit ${unitData.unit}: ${unitData.theme}`,
                display: q.display,
                choices: q.choices,
                answers: q.answers,
                correctAnswer: q.correctAnswer,
                english: q.english,
                explanation: q.pedagogicalExplanation,
                syntaxPattern: q.syntaxPattern
            }));
            allQuestions = allQuestions.concat(formattedQuestions);
            console.log(`✅ Unit ${category.unit} completed (${unitData.questions.length} questions).`);
        }
        await delay(5000); // Prevent rate limiting
    }

    const outputPath = './frontend/src/data/courses/eiken_3/mock1_grammar_reading.js';
    
    // Read the existing file to not overwrite completely, or just overwrite since it's only mock data right now.
    // The user previously put 3 manual examples in mock1_grammar_reading.js. Let's append or replace. We'll replace with this generated data.
    
    const fileContent = `// ============================================================
// Eiken 3 Syntax (Sentence Builder) Units
// Generated by Gemini API with Pedagogical Explanations & Syntax Patterns
// ============================================================

export const eiken3_mock1_grammar = ${JSON.stringify(allQuestions, null, 4)};
`;

    fs.writeFileSync(outputPath, fileContent, 'utf8');
    console.log(`\n🎉 All done! Saved ${allQuestions.length} syntax questions to ${outputPath}`);
}

run();
