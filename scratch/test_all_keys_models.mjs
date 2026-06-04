import dotenv from 'dotenv';
dotenv.config();

const keys = {
  GOOGLE_API_KEY: process.env.GOOGLE_API_KEY,
  GEMINI_TTS_API_KEY_NEW: process.env.GEMINI_TTS_API_KEY_NEW
};

const models = [
  "gemini-2.5-flash-preview-tts",
  "gemini-2.5-pro-preview-tts",
  "gemini-3.1-flash-tts-preview",
  "gemini-2.0-flash",
  "gemini-2.5-flash"
];

async function testCombination(keyName, key, model) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;
  const payload = {
    contents: [{ parts: [{ text: "テストです。" }] }],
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

    const data = await response.json();
    if (response.ok) {
      const audioPart = data.candidates?.[0]?.content?.parts?.find(p => p.inlineData && p.inlineData.mimeType.startsWith('audio/'));
      if (audioPart) {
        console.log(`✅ [${keyName}] + [${model}]: SUCCESS! (Mime: ${audioPart.inlineData.mimeType})`);
      } else {
        console.log(`⚠️ [${keyName}] + [${model}]: SUCCESS Response but no audio part. Data: ${JSON.stringify(data)}`);
      }
    } else {
      console.log(`❌ [${keyName}] + [${model}]: FAILED (${response.status}) - ${JSON.stringify(data.error?.message || data)}`);
    }
  } catch (e) {
    console.log(`❌ [${keyName}] + [${model}]: ERROR - ${e.message}`);
  }
}

async function run() {
  console.log("🔍 Running matrix test for keys and models...");
  for (const [keyName, key] of Object.entries(keys)) {
    if (!key) {
      console.log(`🔑 ${keyName} is missing in .env`);
      continue;
    }
    for (const model of models) {
      await testCombination(keyName, key, model);
      await new Promise(r => setTimeout(r, 500)); // Rate limit buffer
    }
  }
}

run();
