import dotenv from 'dotenv';
dotenv.config();

const key = process.env.GOOGLE_API_KEY;

const models = [
  "gemini-2.0-flash",
  "gemini-2.5-flash",
  "gemini-2.5-flash-preview-tts",
  "gemini-3.1-flash-tts-preview"
];

async function testModel(model) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;
  const payload = {
    contents: [{ parts: [{ text: "こんにちは。音声テストです。" }] }],
    generationConfig: {
      responseModalities: ["AUDIO"],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: {
            voiceName: "Aoede" // Try with Aoede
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
        console.log(`✅ ${model}: SUCCESS (Generated audio! mimeType: ${audioPart.inlineData.mimeType})`);
      } else {
        console.log(`⚠️ ${model}: SUCCESS Response but no audio part found. Data: ${JSON.stringify(data)}`);
      }
    } else {
      console.log(`❌ ${model}: FAILED (${response.status}) - ${JSON.stringify(data.error?.message || data)}`);
    }
  } catch (e) {
    console.log(`❌ ${model}: ERROR - ${e.message}`);
  }
}

async function run() {
  console.log("🔍 Testing Gemini Audio Generation with GOOGLE_API_KEY...");
  if (!key) {
    console.error("GOOGLE_API_KEY is not defined in .env");
    return;
  }
  for (const model of models) {
    await testModel(model);
  }
}

run();
