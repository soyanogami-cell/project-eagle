import dotenv from 'dotenv';
dotenv.config();

const key = process.env.GOOGLE_API_KEY;

const testCases = [
  { model: "gemini-2.0-flash-exp", apiVersion: "v1beta" },
  { model: "gemini-1.5-flash", apiVersion: "v1beta" },
  { model: "gemini-1.5-pro", apiVersion: "v1beta" },
  { model: "gemini-2.0-flash", apiVersion: "v1alpha" },
  { model: "gemini-2.5-flash-native-audio-latest", apiVersion: "v1alpha" },
  { model: "gemini-2.5-flash-native-audio-preview-09-2025", apiVersion: "v1alpha" }
];

async function testCase(c) {
  const { model, apiVersion } = c;
  console.log(`Testing ${model} using ${apiVersion} API...`);
  const url = `https://generativelanguage.googleapis.com/${apiVersion}/models/${model}:generateContent?key=${key}`;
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
        console.log(`✅ [SUCCESS] ${model} (${apiVersion}): Audio generated successfully!`);
      } else {
        console.log(`⚠️ ${model} (${apiVersion}): SUCCESS response but no audio part. Data: ${JSON.stringify(data)}`);
      }
    } else {
      console.log(`❌ ${model} (${apiVersion}): FAILED (${response.status}) - ${JSON.stringify(data.error?.message || data)}`);
    }
  } catch (e) {
    console.log(`❌ ${model} (${apiVersion}): ERROR - ${e.message}`);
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
