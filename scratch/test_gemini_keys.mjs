import dotenv from 'dotenv';
dotenv.config();

const keys = {
  GEMINI_TTS_API_KEY_NEW: process.env.GEMINI_TTS_API_KEY_NEW,
  GEMINI_TTS_API_KEY: process.env.GEMINI_TTS_API_KEY,
  GOOGLE_API_KEY: process.env.GOOGLE_API_KEY,
  GEMINI_RUBY_API_KEY: process.env.GEMINI_RUBY_API_KEY,
  REACT_APP_GEMINI_API_KEY: process.env.REACT_APP_GEMINI_API_KEY
};

async function testKey(name, key) {
  if (!key) {
    console.log(`🔑 ${name}: (Not defined in .env)`);
    return;
  }

  const model = "gemini-3.1-flash-tts-preview";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;

  const payload = {
    contents: [{ parts: [{ text: "テスト" }] }],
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
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      console.log(`✅ ${name}: WORKING!`);
    } else {
      const err = await response.json();
      console.log(`❌ ${name}: FAILED (${response.status}) - ${JSON.stringify(err.error?.message || err)}`);
    }
  } catch (e) {
    console.log(`❌ ${name}: ERROR - ${e.message}`);
  }
}

async function run() {
  console.log("🔍 Testing Gemini TTS API Keys...");
  for (const [name, key] of Object.entries(keys)) {
    await testKey(name, key);
  }
}

run();
