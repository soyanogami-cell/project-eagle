require('dotenv').config();
const fs = require('fs');

const keys = {
  REACT_APP_GEMINI_API_KEY: process.env.REACT_APP_GEMINI_API_KEY,
  GOOGLE_API_KEY: process.env.GOOGLE_API_KEY,
  GOOGLE_CLOUD_TTS_API_KEY: process.env.GOOGLE_CLOUD_TTS_API_KEY,
  GEMINI_TTS_API_KEY: process.env.GEMINI_TTS_API_KEY,
  GEMINI_TTS_API_KEY_NEW: process.env.GEMINI_TTS_API_KEY_NEW,
  GEMINI_RUBY_API_KEY: process.env.GEMINI_RUBY_API_KEY
};

async function testKey(name, apiKey) {
  if (!apiKey) {
    console.log(`🔑 ${name}: is undefined`);
    return;
  }
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: "Hello, say 'API works!'" }] }]
      })
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log(`✅ ${name}: SUCCESS!`, data.candidates[0].content.parts[0].text.trim());
    } else {
      console.log(`❌ ${name}: FAILED with status ${response.status}`, await response.text());
    }
  } catch (e) {
    console.log(`❌ ${name}: ERROR`, e.message);
  }
}

async function run() {
  for (const [name, key] of Object.entries(keys)) {
    await testKey(name, key);
  }
}

run();
