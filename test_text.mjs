import fs from 'fs';
import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = fs.readFileSync('frontend/.env', 'utf8').match(/REACT_APP_GEMINI_API_KEY=([^\s]+)/)[1];
const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

async function run() {
    try {
        const result = await model.generateContent("Hello!");
        console.log("Success:", result.response.text());
    } catch(e) {
        console.log("Error:", e.message);
    }
}
run();
