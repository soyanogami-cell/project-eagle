require('dotenv').config({ path: '/Users/soyanogami/Desktop/project-eagle/.env' });
const fs = require('fs');
const path = require('path');

const AUDIO_DIR = path.join(__dirname, 'src', 'assets');

async function generateAnimeBarksV2() {
  const apiKey = process.env.GOOGLE_API_KEY || process.env.REACT_APP_GOOGLE_API_KEY;
  if (!apiKey) {
      console.error("No API key found in .env");
      return;
  }
  
  const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;

  // Using ja-JP-Neural2-B (younger, cute female voice)
  // Moderate pitch (+5.0) avoids glitching, speakingRate (1.3-1.6) adds energy
  const prompts = [
      { filename: 'bark_wan.wav', text: 'ワン！', pitch: 5.0, rate: 1.4 },
      { filename: 'bark_wawawan.wav', text: 'わわワンッ！', pitch: 5.0, rate: 1.6 },
      { filename: 'bark_waoooon.wav', text: 'わおーーんっ', pitch: 4.0, rate: 1.3 }
  ];

  for (const p of prompts) {
      console.log(`Generating ${p.filename} using ja-JP-Neural2-B...`);
      const requestBody = {
        input: { text: p.text },
        voice: { languageCode: 'ja-JP', name: 'ja-JP-Neural2-B' }, 
        audioConfig: { 
            audioEncoding: 'LINEAR16', 
            pitch: p.pitch,
            speakingRate: p.rate
        },
      };

      try {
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
      } catch (e) {
          console.error(`Fetch failed for ${p.filename}:`, e);
      }
  }
}

generateAnimeBarksV2();
