import dotenv from 'dotenv';
dotenv.config();

const key = process.env.GOOGLE_API_KEY;

const testCases = [
  { model: "gemini-2.5-flash-native-audio-latest", voice: "Puck" },
  { model: "gemini-2.5-flash-native-audio-latest", voice: "Charon" },
  { model: "gemini-2.5-flash-native-audio-preview-09-2025", voice: "Puck" },
  { model: "gemini-2.5-flash-native-audio-preview-09-2025", voice: "Aoede" },
  { model: "gemini-2.5-pro", voice: "Puck" },
  { model: "gemini-2.0-flash-lite-001", voice: "Puck" }
];

async function testCase(c) {
  const { model, voice } = c;
  console.log(`Testing model ${model} with voice ${voice}...`);
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;
  const payload = {
    contents: [{ parts: [{ text: "こんにちは。テストです。" }] }],
    generationConfig: {
      responseModalities: ["AUDIO"],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: {
            voiceName: voice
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
        console.log(`✅ [SUCCESS] ${model} + ${voice}: Audio generated successfully!`);
      } else {
        console.log(`⚠️ ${model} + ${voice}: SUCCESS response but no audio part. Data: ${JSON.stringify(data)}`);
      }
    } else {
      console.log(`❌ ${model} + ${voice}: FAILED (${response.status}) - ${JSON.stringify(data.error?.message || data)}`);
    }
  } catch (e) {
    console.log(`❌ ${model} + ${voice}: ERROR - ${e.message}`);
  }
}

async function run() {
  if (!key) {
    console.error("GOOGLE_API_KEY is not defined in .env");
    return;
  }
  for (const c of testCases) {
    await testCase(c);
    await new Promise(r => setTimeout(r, 1000));
  }
}

run();
