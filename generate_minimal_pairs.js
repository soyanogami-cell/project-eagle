require('dotenv').config();
const fs = require('fs');
const path = require('path');

const AUDIO_DIR = path.join(__dirname, 'frontend', 'public', 'assets', 'audio');

async function generateAudio() {
  if (!fs.existsSync(AUDIO_DIR)) fs.mkdirSync(AUDIO_DIR, { recursive: true });

  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) {
      console.error("GOOGLE_API_KEY is missing in .env");
      return;
  }
  const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;

  const pairs = [
      { id: 'eng_l1_u1_mp1', text: "Right" },
      { id: 'eng_l1_u1_mp2', text: "Light" },
      { id: 'eng_l1_u1_mp3', text: "Berry" },
      { id: 'eng_l1_u1_mp4', text: "Very" },
      { id: 'eng_l1_u1_mp5', text: "Think" },
      { id: 'eng_l1_u1_mp6', text: "Sink" },
      { id: 'eng_l1_u1_mp7', text: "Play" },
      { id: 'eng_l1_u1_mp8', text: "Pray" },
      { id: 'eng_l1_u1_mp9', text: "Vote" },
  ];

  console.log(`🤖 Generating MP3s for ${pairs.length} minimal pair words...`);

  for (const q of pairs) {
    const filename = `${q.id}.mp3`;
    const outputPath = path.join(AUDIO_DIR, filename);

    try {
        console.log(`  🎙️ Requesting TTS for [${q.text}.] -> ${filename}`);
        const requestBody = {
          input: { text: q.text + "." },
          // Use high quality Journey or Standard Studio voice for English
          voice: { languageCode: 'en-US', name: 'en-US-Journey-F' },
          audioConfig: { audioEncoding: 'MP3', speakingRate: 0.9 },
        };

        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            console.error(`API Error: ${response.status}`, await response.text());
            continue;
        }

        const data = await response.json();
        fs.writeFileSync(outputPath, Buffer.from(data.audioContent, 'base64'));
        console.log(`  ✅ Saved ${filename}`);

    } catch (error) {
      console.error(`❌ Error generating ${q.id}:`, error.message);
    }
  }

  console.log('\n🎉 Finished generating minimal pairs audio!');
}

generateAudio();
