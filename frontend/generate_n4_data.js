require('dotenv').config({ path: '../.env' }); // Adjust if .env is in root
const fs = require('fs');
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const apiKey = process.env.REACT_APP_GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
if (!apiKey) {
    console.error("Error: API KEY is not set in .env");
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-pro" });

const targetPath = path.join(__dirname, 'src', 'data', 'questions_n4_listening.js');

async function callGemini(prompt) {
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    let cleanText = text.trim();
    if (cleanText.startsWith('\`\`\`json')) {
        cleanText = cleanText.substring(7, cleanText.length - 3).trim();
    } else if (cleanText.startsWith('\`\`\`')) {
        cleanText = cleanText.substring(3, cleanText.length - 3).trim();
    }
    return JSON.parse(cleanText);
}

async function generateData() {
    console.log("Generating Q1-Q30 (Task/Point Understanding)...");
    const prompt1 = `
    You are a professional JLPT N4 exam creator. Generate a JSON object containing an array called "questions" with exactly 30 listening questions. 
    These should test typical N4 grammar (causative (させる), passive (される), causative-passive (させられる), honorifics/humble (敬語/謙譲語), conditionals (ば/たら/なら), expectations (はず/つもり), etc).
    The conversations should be between 4 to 6 lines long. They MUST be harder than N5.
    
    Format of each object in "questions":
    {
      "id": "n4_l_{number from 1 to 30}",
      "type": "listening",
      "category": "jlpt_n4",
      "subCategory": "listening",
      "audioUrl": "/assets/audio/n4_l_{number}.mp3",
      "question": "The question in Japanese with English translation in brackets, e.g., '男の人はこれから何をしなければなりませんか。 [What must the man do next?]' - ALWAYS include the [English translation] at the end.",
      "script": [
         {"speaker": "A", "text": "Japanese text"},
         {"speaker": "B", "text": "Japanese text"}
      ],
      "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
      "correctAnswer": "The exact string from options that is correct",
      "hint_keyword": "A short keyword or phrase from the script that proves the answer.",
      "explanation": "A complete English translation of the script and why the answer is correct."
    }
    `;
    
    const result1 = await callGemini(prompt1);
    
    console.log("Generating Q31-Q40 (Quick Response)...");
    const prompt2 = `
    You are a professional JLPT N4 exam creator. Generate a JSON object containing an array called "questions" with exactly 10 "Quick Response (即時応答)" questions.
    In JLPT this is a format where someone says one short phrase, and you must pick the most natural reply from 3 options.
    For example: 
    Q: コーヒー、おかわりいかがですか。 
    Choices: 1. あ、いただきます。 2. いいえ、のみません。 3. ごちそうさまでした。
    
    Format of each object from 31 to 40:
    {
      "id": "n4_l_{number from 31 to 40}",
      "type": "listening",
      "category": "jlpt_n4",
      "subCategory": "listening",
      "audioUrl": "/assets/audio/n4_l_{number}.mp3",
      "question": "正しい返事を選んでください。 [Listen and choose the correct reply.]",
      "script": [
         {"speaker": "A", "text": "The short phrase someone says."}
      ],
      "options": ["Option 1", "Option 2", "Option 3"], // EXACTLY 3 OPTIONS
      "correctAnswer": "The exact string from options that is correct",
      "hint_keyword": "The short phrase someone says.",
      "explanation": "A complete English translation of the phrase and the correct reply."
    }
    `;
    
    const result2 = await callGemini(prompt2);
    
    console.log("Generating Q41-Q50 (Illustrated Expressions)...");
    const prompt3 = `
    You are a professional JLPT N4 exam creator. Generate a JSON object containing an array called "questions" with exactly 10 "Illustrated Expressions (発話表現)" questions.
    In JLPT this is a format where the test taker looks at an illustration and chooses what the person with the arrow should say to others in that situation.
    The user must pick from 3 options.
    
    Format of each object from 41 to 50:
    {
      "id": "n4_l_{number from 41 to 50}",
      "type": "listening",
      "category": "jlpt_n4",
      "subCategory": "listening",
      "audioUrl": "/assets/audio/n4_l_{number}.mp3",
      "imageUrl": "/assets/images/n4_listen_q{number}.png",
      "question": "この状況で何と言いますか。正しい表現を選んでください。 [Look at the image and choose the correct phrase.]",
      "script": [
         {"speaker": "ナレーター", "text": "A brief Japanese description of the situation (e.g. レストランで注文したいです。店の人に何と言いますか。)"}
      ],
      "options": ["Option 1", "Option 2", "Option 3"], // EXACTLY 3 OPTIONS
      "correctAnswer": "The exact string from options that is correct",
      "hint_keyword": "The core phrase that makes it correct.",
      "explanation": "A complete English translation of the situation and the correct reply. Describe the assumed illustration here as well."
    }
    `;
    
    const result3 = await callGemini(prompt3);
    
    const allQuestions = [...result1.questions, ...result2.questions, ...result3.questions];
    
    if (allQuestions.length !== 50) {
        console.error("Warning: Did not generate exactly 50 questions! Generated:", allQuestions.length);
    }
    
    const fileContent = `export const n4_listening = ${JSON.stringify(allQuestions, null, 4)};\n`;
    fs.writeFileSync(targetPath, fileContent, 'utf8');
    console.log("Done! Wrote " + allQuestions.length + " questions to " + targetPath);
}

generateData().catch(console.error);
