require('dotenv').config();
// GEMINI_RUBY_API_KEY を最優先で使用
const geminiApiKey = process.env.GEMINI_RUBY_API_KEY;

if (!geminiApiKey) {
  console.error("❌ GEMINI_RUBY_API_KEY が見つかりません");
  process.exit(1);
}

const selectedModel = 'gemini-2.5-flash-preview-tts';
const ttsUrl = `https://generativelanguage.googleapis.com/v1beta/models/${selectedModel}:generateContent?key=${geminiApiKey}`;

const requestBody = {
  contents: [{
    parts: [{
      text: "これはテスト音声です。"
    }]
  }],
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

async function check() {
  console.log("Calling Gemini 2.5 Flash TTS API using GEMINI_RUBY_API_KEY...");
  try {
    const response = await fetch(ttsUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody)
    });

    console.log("Response Status:", response.status);
    const resText = await response.text();
    console.log("Response Body (first 300 chars):", resText.substring(0, 300));
    
    if (response.ok) {
      const resData = JSON.parse(resText);
      const audioPart = resData.candidates?.[0]?.content?.parts?.find(p => p.inlineData && p.inlineData.mimeType.startsWith('audio/'));
      if (audioPart) {
        console.log("✅ Success! Audio part found.");
      } else {
        console.log("❌ Failed. Audio part not found in response.");
      }
    }
  } catch (err) {
    console.error("❌ Error during fetch:", err);
  }
}

check();
