import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

const keyVal = process.env.GOOGLE_CLOUD_TTS_API_KEY;

async function test(modelName) {
  if (!keyVal) {
    console.error("GOOGLE_CLOUD_TTS_API_KEY is not defined in .env");
    return;
  }
  console.log(`--- Testing GOOGLE_CLOUD_TTS_API_KEY with ${modelName} ---`);
  try {
    const genAI = new GoogleGenerativeAI(keyVal);
    const model = genAI.getGenerativeModel({
      model: modelName,
      generationConfig: { responseMimeType: "application/json" }
    });
    const result = await model.generateContent("Respond with JSON: {\"success\": true}");
    console.log(`✅ [SUCCESS]! Response:`, result.response.text().trim());
    return true;
  } catch (e) {
    console.log(`❌ [ERROR] Message:`, e.message);
    if (e.status) console.log(`   Status Code:`, e.status);
    return false;
  }
}

async function run() {
  const success1 = await test('gemini-2.0-flash');
  const success2 = await test('gemini-2.5-pro');
  
  if (success1 || success2) {
    console.log("\n🎉 GOOGLE_CLOUD_TTS_API_KEY is WORKING for Gemini API! We can use this key!");
  } else {
    console.log("\n❌ GOOGLE_CLOUD_TTS_API_KEY did not work for Gemini.");
  }
}

run();
