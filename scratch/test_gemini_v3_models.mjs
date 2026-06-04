import dotenv from 'dotenv';
dotenv.config();

const key = process.env.GOOGLE_API_KEY;

const models = [
  "gemini-3.5-flash",
  "gemini-3.1-flash-lite",
  "gemini-3-flash-preview",
  "gemini-3.1-pro-preview"
];

async function testModel(model) {
  console.log(`Testing model ${model} with GOOGLE_API_KEY...`);
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;
  const payload = {
    contents: [{ parts: [{ text: "こんにちは。テストです。" }] }],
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
        console.log(`✅ [SUCCESS] ${model}: Audio generated successfully!`);
      } else {
        console.log(`⚠️ ${model}: SUCCESS response but no audio part. Data: ${JSON.stringify(data)}`);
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
    console.error("GOOGLE_API_KEY is not defined in .env");
    return;
  }
  for (const model of models) {
    await testModel(model);
    await new Promise(r => setTimeout(r, 1000));
  }
}

run();
