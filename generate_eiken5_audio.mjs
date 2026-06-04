import dotenv from 'dotenv';
dotenv.config();
import fs from 'fs';
import path from 'path';
import fetch from 'node-fetch';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const AUDIO_DIR = path.join(__dirname, 'frontend', 'public', 'assets', 'audio', 'eiken5_mock1');
if (!fs.existsSync(AUDIO_DIR)) fs.mkdirSync(AUDIO_DIR, { recursive: true });

const apiKey = process.env.GOOGLE_API_KEY;

async function getTTS(text, voiceName = 'en-US-Neural2-F') {
    const isSSML = text.includes('<speak>');
    const body = {
        input: isSSML ? { ssml: text } : { text },
        voice: { languageCode: 'en-US', name: voiceName },
        audioConfig: { audioEncoding: 'MP3', speakingRate: 0.75, pitch: voiceName.includes('Standard-D') ? -2.0 : 0.0 }
    };
    const res = await fetch(`https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    });
    if (!res.ok) throw new Error(await res.text());
    const data = await res.json();
    return Buffer.from(data.audioContent, 'base64');
}

// Voices: D is Male, F is Female, Standard-D is deep narrator
const boyVoice = 'en-US-Neural2-D';
const girlVoice = 'en-US-Neural2-F';
const narratorVoice = 'en-US-Standard-D';

const tasks = [
    { id: 'eiken5_mock1_l_01', parts: [{ text: "Thank you.", voice: girlVoice }] },
    { id: 'eiken5_mock1_l_02', parts: [{ text: "How are you?", voice: boyVoice }] },
    { id: 'eiken5_mock1_l_03', parts: [{ text: "Nice to meet you.", voice: girlVoice }] },
    
    { id: 'eiken5_mock1_l_04', parts: [
        { text: "Do you like baseball?", voice: boyVoice },
        { text: "<speak><break time=\"1000ms\"/>No, I don't. I like soccer.</speak>", voice: girlVoice },
        { text: "<speak><break time=\"1500ms\"/>Question: What sport does the boy like?</speak>", voice: narratorVoice }
    ]},
    { id: 'eiken5_mock1_l_05', parts: [
        { text: "What is your favorite fruit?", voice: boyVoice },
        { text: "<speak><break time=\"1000ms\"/>I like apples best.</speak>", voice: girlVoice },
        { text: "<speak><break time=\"1500ms\"/>Question: What is the girl's favorite food?</speak>", voice: narratorVoice }
    ]},
    
    { id: 'eiken5_mock1_l_06', parts: [
        { text: "Hi, I am Ken. I have two dogs. They are very cute.", voice: boyVoice },
        { text: "<speak><break time=\"1500ms\"/>Question: How many dogs does Ken have?</speak>", voice: narratorVoice }
    ]},
    { id: 'eiken5_mock1_l_07', parts: [
        { text: "Hello, I am Mary. I get up at seven o'clock every day.", voice: girlVoice },
        { text: "<speak><break time=\"1500ms\"/>Question: What time does Mary get up?</speak>", voice: narratorVoice }
    ]}
];

async function run() {
    console.log("Generating High-Quality Eiken 5 Listening Audio...");
    for (const t of tasks) {
        const filepath = path.join(AUDIO_DIR, `${t.id}.mp3`);
        console.log(`Generating ${t.id}...`);
        const buffers = [];
        for (const p of t.parts) {
            const buf = await getTTS(p.text, p.voice);
            buffers.push(buf);
        }
        const finalBuffer = Buffer.concat(buffers);
        fs.writeFileSync(filepath, finalBuffer);
        console.log(`✅ Saved ${filepath}`);
    }
    console.log("🎉 All Eiken 5 audio files generated successfully!");
}
run();
