// scratch/regenerate_graded_readers_audio.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { n5_graded_reader } from '../frontend/src/data/questions_graded_readers.js';

// Load env variables
dotenv.config();
const API_KEY = process.env.GOOGLE_API_KEY;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const AUDIO_DIR = path.resolve(__dirname, '../frontend/public/audio/graded_readers/n5');

function getCleanTextForTTS(passage) {
    let text = passage;
    // Specific fix for ojiisan/obaasan
    text = text.replace(/お爺\(じい\)/g, "おじい");
    text = text.replace(/お婆\(ばあ\)/g, "おばあ");
    
    // For other ruby text Kanji(kana), replace with the kana for exact phonetic match
    text = text.replace(/[\u4e00-\u9faf\u3005]+\(([\u3040-\u309f]+)\)/g, (match, kana) => {
        return kana;
    });
    // Strip other remaining parentheses
    text = text.replace(/\([^)]+\)/g, '');
    return text.trim();
}

async function run() {
    if (!API_KEY) {
        console.error("❌ GOOGLE_API_KEY is not defined in .env");
        process.exit(1);
    }

    console.log("Checking Graded Readers N5...");
    const targets = [];
    n5_graded_reader.forEach(q => {
        const pron = q.pronunciation || '';
        if (pron.includes('おじい') || pron.includes('おばあ') || pron.includes('じい') || pron.includes('ばあ')) {
            targets.push(q);
        }
    });

    console.log(`\n🎙️ Starting regeneration of ${targets.length} audio files...`);

    for (let i = 0; i < targets.length; i++) {
        const q = targets[i];
        const textToSynthesize = getCleanTextForTTS(q.passage);
        const filename = `${q.id}.mp3`;
        const outputPath = path.join(AUDIO_DIR, filename);

        console.log(`[${i+1}/${targets.length}] Regenerating ${filename}...`);
        console.log(`   Text: "${textToSynthesize}"`);

        const requestBody = {
            input: { text: textToSynthesize },
            voice: { languageCode: 'ja-JP', name: 'ja-JP-Neural2-B' }, // Pleasant male narrator
            audioConfig: { audioEncoding: 'MP3', speakingRate: 0.85 } // Pleasant slow reading pace
        };

        try {
            const response = await fetch(`https://texttospeech.googleapis.com/v1/text:synthesize?key=${API_KEY}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                const errText = await response.text();
                throw new Error(`API error: ${response.status} - ${errText}`);
            }

            const data = await response.json();
            const buffer = Buffer.from(data.audioContent, 'base64');
            fs.writeFileSync(outputPath, buffer);
            console.log(`   ✅ Success! Saved -> ${filename}`);
            
            // Wait 1.5 seconds between requests to be gentle to the quota
            await new Promise(resolve => setTimeout(resolve, 1500));
        } catch (e) {
            console.error(`   ❌ Failed to generate ${filename}:`, e.message);
        }
    }

    console.log("\n🎉 All target audio files regenerated successfully!");
}

run();
