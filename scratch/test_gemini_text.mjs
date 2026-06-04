import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

const keys = {
  GOOGLE_API_KEY: process.env.GOOGLE_API_KEY,
  GEMINI_TTS_API_KEY: process.env.GEMINI_TTS_API_KEY,
  GEMINI_TTS_API_KEY_NEW: process.env.GEMINI_TTS_API_KEY_NEW,
  GEMINI_RUBY_API_KEY: process.env.GEMINI_RUBY_API_KEY,
  REACT_APP_GEMINI_API_KEY: process.env.REACT_APP_GEMINI_API_KEY
};

const testModels = [
  "gemini-2.5-flash",
  "gemini-2.5-pro",
  "gemini-2.0-flash",
  "gemini-1.5-flash",
  "gemini-1.5-pro",
  "gemini-3.5-flash",
  "gemini-3.1-flash-lite"
];

async function test(keyName, keyVal, modelName) {
  if (!keyVal) return;
  try {
    const genAI = new GoogleGenerativeAI(keyVal);
    const model = genAI.getGenerativeModel({
      model: modelName,
      generationConfig: { responseMimeType: "application/json" }
    });
    const result = await model.generateContent("Respond with a simple JSON object: {\"success\": true}");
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
  console.log("🔍 Running multi-key, multi-model diagnostics...");
  for (const [keyName, keyVal] of Object.entries(keys)) {
    if (!keyVal) {
      console.log(`🔑 ${keyName}: NOT DEFINED`);
      continue;
    }
    console.log(`🔑 Testing Key: ${keyName}...`);
    for (const m of testModels) {
      const success = await test(keyName, keyVal, m);
      if (success) {
        console.log(`🌟 FOUND WORKING COMBINATION: Key: ${keyName}, Model: ${m}`);
      }
      await new Promise(r => setTimeout(r, 800));
    }
  }
}

run();
