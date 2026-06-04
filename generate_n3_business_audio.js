import dotenv from 'dotenv';
dotenv.config();
import fs from 'fs';
import path from 'path';
import fetch from 'node-fetch';
import { fileURLToPath } from 'url';

import { n3_business_honorifics } from './frontend/src/data/questions_n3_business_honorifics.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const AUDIO_DIR = path.join(__dirname, 'frontend', 'public', 'assets', 'audio', 'n3_business');

async function generateBusinessAudio() {
    if (!fs.existsSync(AUDIO_DIR)) fs.mkdirSync(AUDIO_DIR, { recursive: true });
    
    const apiKey = process.env.GOOGLE_API_KEY;
    if (!apiKey) {
        console.error("Missing GOOGLE_API_KEY");
        return;
    }

    const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;
    // Use a slightly more authoritative/polite voice variant for Business if desired, or stick to B
    const voiceName = 'ja-JP-Neural2-B'; 

    console.log(`💼 Starting generation for N3 Business & Honorifics (Lv 5)...`);

    for (const q of n3_business_honorifics) {
        const qFilename = path.join(AUDIO_DIR, `${q.id}_q.mp3`);
        const aFilename = path.join(AUDIO_DIR, `${q.id}_a.mp3`);

        // SSML formatting
        // q.japanese contains （　　　） and 【社内：相手は部長】
        // We probably don't want to read out "【社内：相手は部長】" exactly as is, or maybe we do?
        // Actually, reading the scenario tag sets the stage! "しゃない。あいてはぶちょう。" it might mispronounce.
        // Let's clean it up slightly or just let Google read it. Google reads 【 】 with a slight pause.
        
        let cleanJapanese = q.japanese.replace(/（/g, '(').replace(/）/g, ')');
        const blankRegex = /\([　\s]*\)/;
        
        // Remove the brackets just to make the reading smoother, e.g. "社内。相手は部長。"
        cleanJapanese = cleanJapanese.replace(/【/g, '').replace(/】/g, '。');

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
                        audioConfig: { audioEncoding: 'MP3', speakingRate: 0.90 } // SLIGHTLY slower for business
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
                        audioConfig: { audioEncoding: 'MP3', speakingRate: 0.90 }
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
        }
    }
    console.log("\n🎉 All audio for N3 Business generated!");
}

generateBusinessAudio();
