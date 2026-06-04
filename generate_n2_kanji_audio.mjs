import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { n2_kanji_vol1 } from './frontend/src/data/questions_n2_kanji_vol1.js';
import { n2_kanji_vol2 } from './frontend/src/data/questions_n2_kanji_vol2.js';
import { n2_kanji_vol3 } from './frontend/src/data/questions_n2_kanji_vol3.js';
import { n2_kanji_vol4 } from './frontend/src/data/questions_n2_kanji_vol4.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const AUDIO_DIR = path.join(__dirname, 'frontend', 'public', 'assets', 'audio');

async function synthesizeKanjiAudio() {
  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    console.error("Missing GOOGLE_API_KEY");
    return;
  }

  const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;
  
  const voices = [
    'ja-JP-Neural2-B', // Female (Clear Narrator)
    'ja-JP-Neural2-C'  // Male (Clear Narrator)
  ];

  console.log('🎙️ Starting TTS Audio Generation for ALL N2 Kanji (Alternating Voices)...');

  const allItems = [
    ...n2_kanji_vol1,
    ...n2_kanji_vol2,
    ...n2_kanji_vol3,
    ...n2_kanji_vol4
  ];

  for (let i = 0; i < allItems.length; i++) {
    const item = allItems[i];
    const voiceName = voices[i % 2]; // 50/50 alternating

    const kanjiText = item.hiragana[0]; // Read the hiragana
    const sentence = item.exampleSentence || "";
    const ssml = `<speak>${kanjiText}。<break time="0.8s"/>${sentence}</speak>`;

    const generateFile = async (suffix) => {
        const queryId = `${item.id}_${suffix}`; // e.g. n2_k_001_reading
        const outputPath = path.join(AUDIO_DIR, `voice_${queryId}.mp3`);
        
        console.log(`Generating [${voiceName}]: voice_${queryId}.mp3 (${i + 1}/${allItems.length})`);
        
        try {
            const res = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    input: { ssml: ssml },
                    voice: { languageCode: 'ja-JP', name: voiceName },
                    audioConfig: { audioEncoding: 'MP3', speakingRate: 0.95 }
                })
            });

            if (!res.ok) {
                console.error(`Error ${res.status}: ${await res.text()}`);
                return;
            }
            const data = await res.json();
            await fs.writeFile(outputPath, Buffer.from(data.audioContent, 'base64'));
        } catch(e) {
            console.error('Error fetching TTS:', e);
        }

        // Wait 150ms to avoid rate limits
        await new Promise(r => setTimeout(r, 150));
    };

    // Both reading and meaning quiz modes test the same word context
    await generateFile('reading');
    await generateFile('meaning');
  }

  console.log('\n🎉 N2 All Kanji Audio Generation Complete!');
}

synthesizeKanjiAudio();
