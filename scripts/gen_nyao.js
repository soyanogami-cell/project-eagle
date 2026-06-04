const fs = require('fs');
const path = require('path');

const envFile = fs.readFileSync(path.join(__dirname, '../frontend/.env'), 'utf8');
const GEMINI_KEY = envFile.match(/REACT_APP_GEMINI_API_KEY=([^\s]+)/)?.[1];

async function synthesize_nyao(text, outFile, voice = 'Aoede') {
  const model = 'gemini-3.1-flash-tts-preview';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_KEY}`;

  const payload = {
    contents: [{
      parts: [{ text: `You are a very cute anime cat girl character. Say the following line with lots of emotion and energy: "${text}"` }]
    }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: voice }
        }
      }
    }
  };

  try {
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    
    if (!resp.ok) {
      console.log(`Error: ${await resp.text()}`);
      return;
    }
    const data = await resp.json();
    const audioPart = data.candidates?.[0]?.content?.parts?.find(p => p.inlineData?.mimeType?.startsWith('audio/'));
    
    if (audioPart) {
      const buf = Buffer.from(audioPart.inlineData.data, 'base64');
      fs.writeFileSync(outFile, buf);
      console.log(`✅ Created: ${outFile}`);
    }
  } catch (e) {
    console.log(`Fetch error: ${e}`);
  }
}

async function run() {
  await synthesize_nyao("にゃおっ！", "../frontend/public/assets/audio/meow_happy.mp3", "Kore");
  await synthesize_nyao("にゃ〜〜ん...", "../frontend/public/assets/audio/meow_sad.mp3", "Kore");
  await synthesize_nyao("ごろごろごろごろ…", "../frontend/public/assets/audio/neko_purr.mp3", "Kore");
}

run();
