import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

const keys = {
  GOOGLE_API_KEY: process.env.GOOGLE_API_KEY,
  GEMINI_TTS_API_KEY_NEW: process.env.GEMINI_TTS_API_KEY_NEW,
};

async function test(keyName, keyVal, modelName) {
  if (!keyVal) return;
  console.log(`--- Testing ${keyName} with ${modelName} ---`);
  try {
    const genAI = new GoogleGenerativeAI(keyVal);
    const model = genAI.getGenerativeModel({
      model: modelName,
      generationConfig: { responseMimeType: "application/json" }
    });
    const result = await model.generateContent("Respond with JSON: {\"success\": true}");
    console.log(`✅ [SUCCESS]! Response:`, result.response.text());
  } catch (e) {
    console.log(`❌ [ERROR] Message:`, e.message);
    if (e.status) console.log(`   Status Code:`, e.status);
    // Print whole error object properties
    console.log(`   Details:`, JSON.stringify(e, null, 2));
  }
}

async function run() {
  await test('GOOGLE_API_KEY', keys.GOOGLE_API_KEY, 'gemini-2.0-flash');
  await test('GOOGLE_API_KEY', keys.GOOGLE_API_KEY, 'gemini-2.5-pro');
  await test('GEMINI_TTS_API_KEY_NEW', keys.GEMINI_TTS_API_KEY_NEW, 'gemini-2.0-flash');
}

run();
