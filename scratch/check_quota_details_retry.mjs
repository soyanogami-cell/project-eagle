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
    return true;
  } catch (e) {
    console.log(`❌ [ERROR] Message:`, e.message);
    if (e.status) console.log(`   Status Code:`, e.status);
    console.log(`   Quota Violations:`, JSON.stringify(e.errorDetails || e, null, 2));
    return false;
  }
}

async function run() {
  console.log("Waiting for 45 seconds to let the per-minute quota reset...");
  await new Promise(r => setTimeout(r, 45000));
  
  console.log("\nTesting GOOGLE_API_KEY with gemini-2.0-flash...");
  const success1 = await test('GOOGLE_API_KEY', keys.GOOGLE_API_KEY, 'gemini-2.0-flash');
  
  console.log("\nTesting GEMINI_TTS_API_KEY_NEW with gemini-2.0-flash...");
  const success2 = await test('GEMINI_TTS_API_KEY_NEW', keys.GEMINI_TTS_API_KEY_NEW, 'gemini-2.0-flash');
  
  if (success1) {
    console.log("\n🎉 GOOGLE_API_KEY with gemini-2.0-flash is WORKING!");
  } else if (success2) {
    console.log("\n🎉 GEMINI_TTS_API_KEY_NEW with gemini-2.0-flash is WORKING!");
  } else {
    console.log("\n❌ Both keys still blocked.");
  }
}

run();
