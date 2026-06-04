import dotenv from 'dotenv';
dotenv.config();

const keys = {
  GEMINI_TTS_API_KEY_NEW: process.env.GEMINI_TTS_API_KEY_NEW,
  GEMINI_TTS_API_KEY: process.env.GEMINI_TTS_API_KEY,
  REACT_APP_GEMINI_API_KEY: process.env.REACT_APP_GEMINI_API_KEY,
  GEMINI_RUBY_API_KEY: process.env.GEMINI_RUBY_API_KEY
};

async function testKey(name, key) {
  if (!key) {
    console.log(`🔑 ${name}: Missing`);
    return;
  }
  const modelName = 'gemini-3.1-flash-tts-preview';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${key}`;
  const payload = {
    contents: [{ parts: [{ text: "こんにちは" }] }],
    generationConfig: {
      responseModalities: ["AUDIO"],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: {
            voiceName: "Aoede"
          }
        }
      }
    }
  };

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      console.log(`✅ ${name}: SUCCESS!`);
    } else {
      const err = await res.json();
      console.log(`❌ ${name}: Failed with status ${res.status} - ${JSON.stringify(err.error?.message)}`);
    }
  } catch (e) {
    console.log(`❌ ${name}: Network/Fetch error - ${e.message}`);
  }
}

async function run() {
  for (const [name, key] of Object.entries(keys)) {
    await testKey(name, key);
  }
}

run();
