import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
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
  const voiceName = 'ja-JP-Neural2-B'; 

  console.log('🎙️ Starting TTS Audio Generation for N3 Master Kanji...');

  const masterItems = [...n3_kanji_daily_master, ...n3_kanji_business_master];

  for (const item of masterItems) {
    // 読み上げテキストの構築: "農業。この村では多くの人が農業をしています。"
    const kanjiText = item.kanji[0];
    const sentence = item.exampleSentence || "";
    // 少しのポーズを入れるため SSML を使用
    const ssml = `<speak>${kanjiText}。<break time="0.8s"/>${sentence}</speak>`;

    const generateFile = async (suffix) => {
        const queryId = `${item.id}_${suffix}`; // e.g. k_dm_01_reading
        const outputPath = path.join(AUDIO_DIR, `voice_${queryId}.mp3`);
        
        try {
            await fs.access(outputPath);
            console.log(`⏭️ [Skip] voice_${queryId}.mp3`);
            return;
        } catch(e) {}

        console.log(`Generating: voice_${queryId}.mp3`);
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
    };

    await generateFile('reading');
    await generateFile('meaning');
  }

  console.log('\n🎉 N3 Master Kanji Audio Generation Complete!');
}

synthesizeKanjiAudio();
