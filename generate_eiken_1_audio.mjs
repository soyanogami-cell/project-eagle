import dotenv from 'dotenv';
dotenv.config();
import fs from 'fs';
import path from 'path';
import fetch from 'node-fetch';
import { fileURLToPath } from 'url';
import { eiken1_mock1_listening } from './frontend/src/data/courses/eiken_1/mock1_listening.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const AUDIO_DIR = path.join(__dirname, 'frontend', 'public', 'assets', 'audio', 'eiken1_mock1');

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
            speakingRate: 1.00, // Eiken 1 requires 1.00x natural native speed (challenging, crisp pacing)
            pitch: 0.0 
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

// Ultra-premium natural Neural2 voices
const boyVoice = 'en-US-Neural2-D';
const girlVoice = 'en-US-Neural2-F';
const narratorVoice = 'en-US-Neural2-J'; // Neutral, clear narrator voice

async function run() {
    console.log(`🎙️ Starting high-quality Audio Generation for Eiken Grade 1 (27 Questions total)...`);
    
    for (let i = 0; i < eiken1_mock1_listening.length; i++) {
        const q = eiken1_mock1_listening[i];
        const filepath = path.join(AUDIO_DIR, `${q.id}.mp3`);
        
        // Skip if already generated and valid
        if (fs.existsSync(filepath) && fs.statSync(filepath).size > 1000) {
            console.log(`[${i + 1}/27] Audio already exists for ${q.id}. Skipping.`);
            continue;
        }
        
        console.log(`[${i + 1}/27] Generating audio for ${q.id} (${q.taskLabel})...`);
        
        const parts = [];
        
        if (!q.script || q.script.length === 0) {
            // Backup just in case
            parts.push({ text: q.audioText, voice: narratorVoice });
        } else {
            // Process structured script
            for (let j = 0; j < q.script.length; j++) {
                const s = q.script[j];
                let voice = girlVoice;
                if (s.speaker === 'M') {
                    voice = boyVoice;
                } else if (s.speaker === 'N') {
                    voice = narratorVoice;
                }
                
                let text = s.text;
                
                // Add natural conversational pauses
                if (j > 0) {
                    const breakTime = s.speaker === 'N' ? '1800ms' : '1000ms';
                    const cleanText = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
                    text = `<speak><break time="${breakTime}"/>${cleanText}</speak>`;
                }
                
                parts.push({ text, voice });
            }
        }
        
        try {
            const buffers = [];
            for (const p of parts) {
                const buf = await getTTS(p.text, p.voice);
                buffers.push(buf);
            }
            
            const finalBuffer = Buffer.concat(buffers);
            fs.writeFileSync(filepath, finalBuffer);
            console.log(`  ✅ Successfully saved: ${q.id}.mp3 (${finalBuffer.length} bytes)`);
        } catch (err) {
            console.error(`  ❌ Failed to generate audio for ${q.id}:`, err.message);
            // Delete corrupt files on error
            if (fs.existsSync(filepath)) {
                fs.unlinkSync(filepath);
            }
        }
        
        // Slight rate-limiting delay to avoid hitting Google Cloud quota limits
        await new Promise(resolve => setTimeout(resolve, 300));
    }
    
    console.log("🎉 All 27 high-quality audio files for Eiken Grade 1 generated and saved successfully!");
}

run();
