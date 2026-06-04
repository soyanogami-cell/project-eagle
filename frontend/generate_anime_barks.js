require('dotenv').config({ path: '/Users/soyanogami/Desktop/project-eagle/.env' });
const fs = require('fs');
const path = require('path');

const AUDIO_DIR = path.join('/Users/soyanogami/Desktop/project-eagle/frontend/src/assets');

async function generateAnimeBarks() {
  const apiKey = process.env.GOOGLE_API_KEY || process.env.REACT_APP_GOOGLE_API_KEY;
  if (!apiKey) {
      console.error("No API key found in .env");
      return;
  }
  
  const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;

  const prompts = [
      { filename: 'bark_wan.wav', text: 'ワン！', pitch: 10.0, rate: 1.2 },
      { filename: 'bark_wawawan.wav', text: 'わわワン！', pitch: 10.0, rate: 1.3 },
      { filename: 'bark_waoooon.wav', text: 'わおーーん', pitch: 8.0, rate: 0.9 }
  ];

  for (const p of prompts) {
      console.log(`Generating ${p.filename}...`);
      const requestBody = {
        input: { text: p.text },
        voice: { languageCode: 'ja-JP', name: 'ja-JP-Standard-A' }, // Female, clear voice
        audioConfig: { 
            audioEncoding: 'LINEAR16', // WAV format
            pitch: p.pitch, // High pitch for cute mascot sound
            speakingRate: p.rate
        },
      };

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
          console.error(`Error ${response.status}:`, await response.text());
          continue;
      }

      const data = await response.json();
      const outputPath = path.join(AUDIO_DIR, p.filename);
      fs.writeFileSync(outputPath, Buffer.from(data.audioContent, 'base64'));
      console.log(`Saved ${outputPath}`);
  }
}

generateAnimeBarks();
