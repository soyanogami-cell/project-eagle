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
        temperature: 0.3,
    }
});

const delay = ms => new Promise(res => setTimeout(res, ms));

const LISTENING_CATEGORIES = [
    { 
        part: 1, 
        theme: "Conversational Responses", 
        desc: "英検3級リスニング 第1部形式。Aさんが短い発言をし、Bさんの適切な応答を3つの選択肢(音声のみ)から選ぶ問題。問題文に印刷される選択肢はなく、すべて音声で読み上げられる体裁です。5問生成してください。" 
    },
    { 
        part: 2, 
        theme: "Conversations", 
        desc: "英検3級リスニング 第2部形式。AとBが2往復程度の会話をし、その内容について質問が1つ出題されます。選択肢は4つ（印刷される想定のテキスト）です。5問生成してください。" 
    },
    { 
        part: 3, 
        theme: "Short Passages", 
        desc: "英検3級リスニング 第3部形式。短い説明文や物語が読まれ、その内容について質問が1つ出題されます。選択肢は4つ（印刷される想定のテキスト）です。5問生成してください。" 
    }
];

async function generateListeningUnit(category) {
    console.log(`Generating Listening Part ${category.part}: ${category.theme}...`);
    
    let schemaDescription = "";
    if (category.part === 1) {
        schemaDescription = `
{
  "questions": [
    {
      "lines": [
        {"speaker": "Man", "text": "Are you going to the party tonight?"}
      ],
      "spoken_options": [
        "1. Yes, I am.",
        "2. No, I wasn't.",
        "3. It is tomorrow."
      ],
      "correct": "1. Yes, I am.",
      "explanation": "日本語での文法・文脈の解説（なぜそれが正解か）。"
    }
  ]
}`;
    } else {
        schemaDescription = `
{
  "questions": [
    {
      "lines": [
        {"speaker": "Woman", "text": "Did you finish your homework, Tom?"},
        {"speaker": "Man (Tom)", "text": "Not yet. I'll do it after dinner."},
        {"speaker": "Woman", "text": "Don't forget. Your math test is tomorrow."},
        {"speaker": "Man", "text": "I know, Mom."}
      ],
      "question": "What will Tom do after dinner?",
      "options": ["Take a bath.", "Do his homework.", "Take a math test.", "Eat dinner."],
      "correct": "Do his homework.",
      "explanation": "日本語での文脈・正解の根拠の解説。"
    }
  ]
}`;
    }

    const prompt = `
Generate EXACTLY 5 English listening questions for Eiken Grade 3 (英検3級レベル) focusing on: "${category.theme}" (${category.desc}).

Output a JSON object exactly matching this schema:
${schemaDescription}
`;

    try {
        const result = await model.generateContent(prompt);
        const text = result.response.text();
        const item = JSON.parse(text);
        return {
            part: category.part,
            theme: category.theme,
            data: item
        };
    } catch (e) {
        console.error(`❌ Failed on Listening Part ${category.part}:`, e.message);
        return null;
    }
}

async function run() {
    let allQuestions = [];
    
    for (const category of LISTENING_CATEGORIES) {
        const unitData = await generateListeningUnit(category);
        if (unitData && unitData.data && unitData.data.questions) {
            unitData.data.questions.forEach((q, idx) => {
                if (category.part === 1) {
                    allQuestions.push({
                        id: `eiken3_listening_p${category.part}_${idx}`,
                        type: 'listening_quick',
                        examSection: 'LISTENING',
                        taskLabel: `Part 1: ${category.theme}`,
                        lines: q.lines.map(l => ({ speaker: l.speaker, text: l.text })).concat(
                            q.spoken_options.map((opt, oIdx) => ({ speaker: `Option ${oIdx+1}`, text: opt }))
                        ),
                        // For Quick Response (Part 1), the options UI shows button 1, 2, 3 instead of text
                        options: q.spoken_options,
                        correct: q.correct,
                        explanation: q.explanation
                    });
                } else {
                    allQuestions.push({
                        id: `eiken3_listening_p${category.part}_${idx}`,
                        type: 'listening_task',
                        examSection: 'LISTENING',
                        taskLabel: `Part ${category.part}: ${category.theme}`,
                        lines: q.lines,
                        question: q.question,
                        options: q.options,
                        correct: q.correct,
                        explanation: q.explanation
                    });
                }
            });
            console.log(`✅ Part ${category.part} completed.`);
        }
        await delay(5000);
    }

    const outputPath = './frontend/src/data/courses/eiken_3/mock1_listening.js';
    
    const fileContent = `// ============================================================
// Eiken 3 Listening Comprehension Mock Data
// Generated by Gemini API
// ============================================================

export const eiken3_mock1_listening = ${JSON.stringify(allQuestions, null, 4)};
`;

    fs.writeFileSync(outputPath, fileContent, 'utf8');
    console.log(`\n🎉 All done! Saved ${allQuestions.length} listening questions to ${outputPath}`);
}

run();
