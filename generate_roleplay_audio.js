require('dotenv').config();
const fs = require('fs');
const path = require('path');

const AUDIO_DIR = path.join(__dirname, 'frontend', 'public', 'assets', 'audio', 'roleplay');

async function generateRoleplayAudio() {
  if (!fs.existsSync(AUDIO_DIR)) fs.mkdirSync(AUDIO_DIR, { recursive: true });

  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) {
      console.error("GOOGLE_API_KEY is not set in .env!");
      process.exit(1);
  }
  
  const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;

  // Use the exact same voice as the Gemini 2.x API (Aoede equivalent)
  const voiceConfig = {
      languageCode: 'ja-JP',
      name: 'ja-JP-Chirp3-HD-Aoede'
  };

  // We must import the scenarios. Since it's an ES6 export, we'll read it directly or just duplicate the few lines for this script
  const scenarioJsonPath = path.join(__dirname, 'frontend', 'src', 'data', 'speaking_scenarios.js');
  
  // Quick and dirty extraction of the array since it's a simple JS file
  const fileData = fs.readFileSync(scenarioJsonPath, 'utf8');
  let arrString = fileData.split('export const SPEAKING_SCENARIOS = ')[1];
  arrString = arrString.trim().replace(/;$/, '');
  
  let scenarios = [];
  try {
      // Evaluate the array string to parse the objects
      // Note: This requires the file structure to be cleanly evaluable without extra imports
      scenarios = eval('(' + arrString + ')');
  } catch (e) {
      console.error("Failed to parse speaking_scenarios.js. Please verify its formatting.", e);
      process.exit(1);
  }

  console.log(`🤖 Generating static initial audio for ${scenarios.length} roleplay scenarios...`);

  for (const s of scenarios) {
    if (!s.initialPrompt || !s.initialPrompt.japanese) continue;
    
    console.log(`\n▶️ Generating: 【${s.id}】`);
    const filename = `${s.id}.mp3`;
    const outputPath = path.join(AUDIO_DIR, filename);

    if (fs.existsSync(outputPath)) {
      console.log(`⏩ ${filename} already exists. Skipping.`);
      continue;
    }

    const payload = {
      input: { text: s.initialPrompt.japanese },
      voice: voiceConfig,
      audioConfig: { audioEncoding: 'MP3', speakingRate: 0.9 }
    };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      const data = await response.json();
      if (data.error) {
        console.error(`❌ Error from TTS API:`, data.error.message);
        continue;
      }
      
      fs.writeFileSync(outputPath, Buffer.from(data.audioContent, 'base64'));
      console.log(`✅ Success! Created: ${outputPath}`);
      
    } catch (err) {
      console.error(`❌ Generation failed for ${s.id}:`, err);
    }
  }

  console.log(`\n🎉 All required static audio files are generated!`);
}

generateRoleplayAudio();
