import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

const keys = {
  GOOGLE_API_KEY: process.env.GOOGLE_API_KEY,
  GEMINI_TTS_API_KEY_NEW: process.env.GEMINI_TTS_API_KEY_NEW,
};

const modelsToTest = [
  'gemini-1.5-flash-latest',
  'gemini-1.5-flash-8b',
  'gemini-1.5-pro-latest',
  'gemini-2.0-flash-lite-preview-02-05',
  'gemini-2.0-pro-exp-02-05',
  'gemini-2.0-flash-thinking-exp-01-21',
  'gemini-1.5-flash-002',
  'gemini-1.5-pro-002',
];

async function test(keyName, keyVal, modelName) {
  if (!keyVal) return false;
  try {
    const genAI = new GoogleGenerativeAI(keyVal);
    const model = genAI.getGenerativeModel({
      model: modelName,
      generationConfig: { responseMimeType: "application/json" }
    });
    const result = await model.generateContent("Respond with JSON: {\"success\": true}");
    console.log(`✅ [SUCCESS] Key: ${keyName} | Model: ${modelName} | Response:`, result.response.text().trim());
    return true;
  } catch (e) {
    if (e.message.includes('429') || e.message.includes('Quota')) {
      console.log(`❌ [QUOTA EXCEEDED] Key: ${keyName} | Model: ${modelName}`);
    } else {
      console.log(`❌ [FAILED] Key: ${keyName} | Model: ${modelName} | Error:`, e.message.substring(0, 150));
    }
    return false;
  }
}

async function run() {
  console.log("🔍 Running alternative models quota diagnostics...");
  for (const [keyName, keyVal] of Object.entries(keys)) {
    console.log(`\n🔑 Testing Key: ${keyName}...`);
    for (const m of modelsToTest) {
      const success = await test(keyName, keyVal, m);
      if (success) {
        console.log(`🌟 WORKING COMBINATION FOUND: Key: ${keyName}, Model: ${m}`);
      }
      await new Promise(r => setTimeout(r, 1000));
    }
  }
}

run();
