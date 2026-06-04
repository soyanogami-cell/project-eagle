import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config({ path: './.env' });
dotenv.config({ path: './frontend/.env' });

const API_KEY = process.env.REACT_APP_GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
if (!API_KEY) {
    console.error("No Gemini API key found");
    process.exit(1);
}

console.log("Testing Gemini 3.5 Flash...");
const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash" });

try {
    const result = await model.generateContent("Hello! Introduce yourself in Japanese.");
    console.log("Response:", result.response.text());
    console.log("✅ Success! Gemini 3.5 Flash is working on this API key!");
} catch (e) {
    console.error("❌ Failed to call Gemini 3.5 Flash:", e.message);
}
