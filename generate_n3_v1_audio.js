import dotenv from 'dotenv';
dotenv.config();
import fs from 'fs';
import path from 'path';
import fetch from 'node-fetch';
import { fileURLToPath } from 'url';

import { n3_grammar_v1 } from './frontend/src/data/questions_n3_grammar_v1.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const AUDIO_DIR = path.join(__dirname, 'frontend', 'public', 'assets', 'audio', 'n3_grammar_v1');

async function generateGrammarAudio() {
    if (!fs.existsSync(AUDIO_DIR)) fs.mkdirSync(AUDIO_DIR, { recursive: true });
    
    // We expect the user's process.env to have GOOGLE_API_KEY
    const apiKey = process.env.GOOGLE_API_KEY;
    if (!apiKey) {
        console.error("Missing GOOGLE_API_KEY");
        return;
    }

    const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;
    const voiceName = 'ja-JP-Neural2-B'; 

    console.log(`🤖 Starting generation for N3 Grammar Vol.1...`);

    for (const q of n3_grammar_v1) {
        const qFilename = path.join(AUDIO_DIR, `${q.id}_q.mp3`);
        const aFilename = path.join(AUDIO_DIR, `${q.id}_a.mp3`);

        // SSML formatting
        // q.japanese contains （　　　）
        // Clean full-width characters if any
        let cleanJapanese = q.japanese.replace(/（/g, '(').replace(/）/g, ')');
        const blankRegex = /\([　\s]*\)/;
        
        const textQ = `<speak>${cleanJapanese.replace(blankRegex, '<break time="1s"/>')}</speak>`;
        const textA = cleanJapanese.replace(blankRegex, q.correct);

        if (!fs.existsSync(qFilename)) {
            console.log(`Generating: ${q.id}_q.mp3`);
            try {
                const resQ = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        input: { ssml: textQ },
                        voice: { languageCode: 'ja-JP', name: voiceName },
                        audioConfig: { audioEncoding: 'MP3', speakingRate: 0.95 }
                    })
                });
                if (!resQ.ok) {
                    console.error(`Error ${resQ.status} on ${q.id}_q: ${await resQ.text()}`);
                    return;
                }
                const dataQ = await resQ.json();
                fs.writeFileSync(qFilename, Buffer.from(dataQ.audioContent, 'base64'));
            } catch (e) {
               console.error(e);
            }
        } else {
             console.log(`⏩ ${q.id}_q.mp3 already exists`);
        }

        if (!fs.existsSync(aFilename)) {
            console.log(`Generating: ${q.id}_a.mp3`);
            try {
                const resA = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        input: { text: textA },
                        voice: { languageCode: 'ja-JP', name: voiceName },
                        audioConfig: { audioEncoding: 'MP3', speakingRate: 0.95 }
                    })
                });
                if (!resA.ok) {
                    console.error(`Error ${resA.status} on ${q.id}_a: ${await resA.text()}`);
                    return;
                }
                const dataA = await resA.json();
                fs.writeFileSync(aFilename, Buffer.from(dataA.audioContent, 'base64'));
            } catch (e) {
                console.error(e);
            }
        } else {
            console.log(`⏩ ${q.id}_a.mp3 already exists`);
        }
    }
    console.log("\n🎉 All audio for N3 Grammar Vol.1 generated!");
}

generateGrammarAudio();
