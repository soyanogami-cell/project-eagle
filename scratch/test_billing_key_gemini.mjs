import dotenv from 'dotenv';
dotenv.config();

const key = process.env.GOOGLE_CLOUD_TTS_API_KEY;

const models = [
  "gemini-2.5-flash-preview-tts",
  "gemini-2.5-pro-preview-tts",
  "gemini-3.1-flash-tts-preview",
  "gemini-2.5-flash-native-audio-latest"
];

async function testModel(model) {
  console.log(`Testing model ${model} with GOOGLE_CLOUD_TTS_API_KEY...`);
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;
  const payload = {
    contents: [{ parts: [{ text: "こんにちは。テストです。" }] }],
    generationConfig: {
      responseModalities: ["AUDIO"],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: {
            voiceName: "Aoede" // Try with Aoede for TTS models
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
        console.log(`✅ ${model}: SUCCESS! Audio generated successfully.`);
      } else {
        console.log(`⚠️ ${model}: SUCCESS response but no audio part found. Data: ${JSON.stringify(data)}`);
      }
    } else {
      console.log(`❌ ${model}: FAILED (${response.status}) - ${JSON.stringify(data.error?.message || data)}`);
    }
  } catch (e) {
    console.log(`❌ ${model}: ERROR - ${e.message}`);
  }
}

async function run() {
  if (!key) {
    console.error("GOOGLE_CLOUD_TTS_API_KEY is not defined in .env");
    return;
  }
  for (const model of models) {
    await testModel(model);
    await new Promise(r => setTimeout(r, 1000));
  }
}

run();
