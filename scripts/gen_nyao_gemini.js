const fs = require('fs');
const path = require('path');

const envFile = fs.readFileSync(path.join(__dirname, '../frontend/.env'), 'utf8');
const GEMINI_KEY = envFile.match(/REACT_APP_GEMINI_API_KEY=([^\s]+)/)?.[1];
const OUT_DIR = path.join(__dirname, '../frontend/public/assets/audio');

if (!GEMINI_KEY) { console.error('Gemini API key missing!'); process.exit(1); }

const MODEL = 'gemini-2.5-flash';

async function synthesize_nyao(prompt_text, filename, voice_name="Kore") {
  let url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${GEMINI_KEY}`;
  
  const payload = {
    contents: [{
      parts: [{ 
        text: `You are an incredibly cute, energetic Japanese anime cat girl character (Nekomimi). 
Speak the following text exactly, but infuse it with maximum anime-style cuteness, high pitch, and expressive emotion.
Text: ${prompt_text}` 
      }]
    }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: voice_name } // Kore is female, Puck is male, Charon is deep. Let's use Kore or Aoede (from chirps). Gemini voices are Puck, Kore, Charon, Aoede, Fenrir
        }
      }
    }
  };

  try {
    let resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (resp.status === 404 || resp.status === 400) {
      console.log(`Model ${MODEL} might not support AUDIO or does not exist. Falling back to gemini-2.0-flash...`);
      url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_KEY}`;
      resp = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    }

    if (!resp.ok) {
      const err = await resp.text();
      throw new Error(`Gemini TTS error ${resp.status}: ${err}`);
    }

    const data = await resp.json();
    const audioPart = data.candidates?.[0]?.content?.parts?.find(
      p => p.inlineData?.mimeType?.startsWith('audio/')
    );

    if (!audioPart) throw new Error('No audio in Gemini response. It returned: ' + JSON.stringify(data));
    
    const audioData = Buffer.from(audioPart.inlineData.data, 'base64');
    const outputPath = path.join(OUT_DIR, filename);
    fs.writeFileSync(outputPath, audioData);
    console.log(`✅ Created: ${filename} using Gemini`);
    return true;
  } catch (e) {
    console.error(`❌ Error generating ${filename}:`, e.message);
    return false;
  }
}

async function run() {
  console.log("Generating Anime Cat sounds using Gemini TTS...");
  // Gemini TTS acts on the prompt instructions, so we can ask it to act like a cat!
  await synthesize_nyao("にゃお！", "meow_happy.mp3", "Kore");
  await new Promise(r => setTimeout(r, 2000));
  await synthesize_nyao("にゃおぉ〜〜ん...", "meow_sad.mp3", "Kore");
  await new Promise(r => setTimeout(r, 2000));
  await synthesize_nyao("にゃお、にゃお、にゃお♡", "neko_purr.mp3", "Kore");
}

run();
