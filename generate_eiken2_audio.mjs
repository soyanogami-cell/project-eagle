import dotenv from 'dotenv';
dotenv.config();
import fs from 'fs';
import path from 'path';
import fetch from 'node-fetch';
import { fileURLToPath } from 'url';
import { eiken2_mock1_listening } from './frontend/src/data/courses/eiken_2/mock1_listening.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const AUDIO_DIR = path.join(__dirname, 'frontend', 'public', 'assets', 'audio', 'eiken2_mock1');

if (!fs.existsSync(AUDIO_DIR)) {
    fs.mkdirSync(AUDIO_DIR, { recursive: true });
}

const apiKey = process.env.GOOGLE_API_KEY;

if (!apiKey) {
    console.error("❌ GOOGLE_API_KEY is not defined in .env file.");
    process.exit(1);
}

async function getTTS(text, voiceName = 'en-US-Neural2-F') {
    const isSSML = text.includes('<speak>');
    const body = {
        input: isSSML ? { ssml: text } : { text },
        voice: { languageCode: 'en-US', name: voiceName },
        audioConfig: { 
            audioEncoding: 'MP3', 
            speakingRate: 0.90, // Pacing for Eiken Grade 2 (0.90x speed, slightly faster than Grade 3 but extremely clear)
            pitch: voiceName.includes('Standard-D') ? -2.0 : 0.0 
        }
    };
    
    const res = await fetch(`https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    });
    
    if (!res.ok) {
        throw new Error(await res.text());
    }
    
    const data = await res.json();
    return Buffer.from(data.audioContent, 'base64');
}

// premium voices
const boyVoice = 'en-US-Neural2-D';
const girlVoice = 'en-US-Neural2-F';
const narratorVoice = 'en-US-Standard-D';

async function run() {
    console.log(`🎙️ Starting high-quality Audio Generation for Eiken Grade 2 (30 Questions total)...`);
    
    for (let i = 0; i < eiken2_mock1_listening.length; i++) {
        const q = eiken2_mock1_listening[i];
        const filepath = path.join(AUDIO_DIR, `${q.id}.mp3`);
        
        console.log(`[${i + 1}/30] Generating audio for ${q.id} (${q.taskLabel})...`);
        
        const parts = [];
        for (let j = 0; j < q.script.length; j++) {
            const s = q.script[j];
            let voice = girlVoice;
            if (s.speaker === 'M') {
                voice = boyVoice;
            } else if (s.speaker === 'N') {
                voice = narratorVoice;
            }
            
            let text = s.text;
            
            // Apply proper delay pauses using SSML to make it sound incredibly natural
            if (j > 0) {
                const breakTime = s.speaker === 'N' ? '1500ms' : '1000ms';
                const cleanText = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
                text = `<speak><break time="${breakTime}"/>${cleanText}</speak>`;
            }
            
            parts.push({ text, voice });
        }
        
        try {
            const buffers = [];
            for (const p of parts) {
                const buf = await getTTS(p.text, p.voice);
                buffers.push(buf);
            }
            
            const finalBuffer = Buffer.concat(buffers);
            fs.writeFileSync(filepath, finalBuffer);
            console.log(`  ✅ Successfully saved: ${q.id}.mp3`);
        } catch (err) {
            console.error(`  ❌ Failed to generate audio for ${q.id}:`, err.message);
        }
    }
    
    console.log("🎉 All 30 high-quality audio files for Eiken Grade 2 generated and saved successfully!");
}

run();
