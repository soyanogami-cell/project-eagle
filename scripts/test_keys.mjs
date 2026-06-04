import { GoogleGenerativeAI } from '@google/generative-ai';

const keys = {
  GOOGLE_API_KEY: 'AIzaSyDEQGzV5ufv4_CVCtRkQIkqYxyBMyGpPcs',
  GEMINI_TTS_API_KEY: 'AIzaSyDUegZ_5ZPhVzazLYWjqlKobF7sKv1WRwE',
  GEMINI_TTS_API_KEY_NEW: 'AIzaSyD7LFoRDvhWcKn3ry8HoWop4ltf3dEx0a4',
  KEY_MOCK_2_3: 'AIzaSyA0pJnm-ybnVdUr-vw6ni0RN0oVhbRPd8w',
  KEY_MOCK_N1_1: 'AIzaSyBQXlm6Msv-bABjwxOKj4yrjqtmhO9nRTM',
  KEY_MOCK_N1_2: 'AIzaSyCZ7BhiR9wA4XgHZlqcVnpuxa8KGrcnSg4',
  KEY_MOCK_N2_1: 'AIzaSyCOvdmQGDuz3IDW5xjQubnkNiOxYnCSS4I'
};

async function testKey(name, key) {
  try {
    const genAI = new GoogleGenerativeAI(key);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent("Hello, respond in one word.");
    console.log(`🔑 ${name}: SUCCESS -> "${result.response.text().trim()}"`);
    return true;
  } catch (err) {
    console.log(`❌ ${name}: FAILED ->`, err.message);
    return false;
  }
}

async function main() {
  for (const [name, key] of Object.entries(keys)) {
    await testKey(name, key);
  }
}

main();
