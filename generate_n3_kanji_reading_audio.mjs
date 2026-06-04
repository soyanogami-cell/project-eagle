import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { n3_kanji_daily_basic } from './frontend/src/data/n3_kanji_daily_basic.js';
import { n3_kanji_business_basic } from './frontend/src/data/n3_kanji_business_basic.js';
import { n3_kanji_daily_advanced } from './frontend/src/data/n3_kanji_daily_advanced.js';
import { n3_kanji_business_advanced } from './frontend/src/data/n3_kanji_business_advanced.js';
import { n3_kanji_daily_master } from './frontend/src/data/n3_kanji_daily_master.js';
import { n3_kanji_business_master } from './frontend/src/data/n3_kanji_business_master.js';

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

  console.log('🎙️ Starting TTS Audio Generation for ALL N3 Kanji (Alternating Voices)...');

  const allItems = [
    ...n3_kanji_daily_basic,
    ...n3_kanji_business_basic,
    ...n3_kanji_daily_advanced,
    ...n3_kanji_business_advanced,
    ...n3_kanji_daily_master,
    ...n3_kanji_business_master
  ];

  for (let i = 0; i < allItems.length; i++) {
    const item = allItems[i];
    const voiceName = voices[i % 2]; // 50/50 alternating

    const kanjiText = item.hiragana[0]; // IMPORTANT: Read the hiragana so that it pronounces the word accurately without wrong kunyomi/onyomi guessing
    const sentence = item.exampleSentence || "";
    // 少しのポーズを入れるため SSML を使用
    const ssml = `<speak>${kanjiText}。<break time="0.8s"/>${sentence}</speak>`;

    const generateFile = async (suffix) => {
        const queryId = `${item.id}_${suffix}`; // e.g. k_dm_01_reading
        const outputPath = path.join(AUDIO_DIR, `voice_${queryId}.mp3`);
        
        console.log(`Generating [${voiceName}]: voice_${queryId}.mp3`);
        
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

        // Wait 100ms to avoid rate limits
        await new Promise(r => setTimeout(r, 100));
    };

    // Since both reading and meaning quiz modes test the same word context, we can write to both suffixes
    await generateFile('reading');
    await generateFile('meaning');
  }

  console.log('\\n🎉 N3 All Kanji Audio Generation Complete!');
}

synthesizeKanjiAudio();
