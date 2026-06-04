/**
 * N5 Listening Audio Generator — Hybrid TTS (All Gemini)
 * - Narrator: Gemini 3.1 Flash TTS Preview — Charon (deep/formal)
 * - 男/male dialogue: Gemini — Puck (natural male)
 * - 女/female dialogue: Gemini — Kore (natural female)
 * 
 * Output: /frontend/public/assets/audio/n5_listening_004.mp3 ~ 025.mp3
 */

const fs = require('fs');
const path = require('path');

// === Config ===
const envFile = fs.readFileSync(path.join(__dirname, '../frontend/.env'), 'utf8');
const GEMINI_KEY = envFile.match(/REACT_APP_GEMINI_API_KEY=([^\s]+)/)?.[1];
const OUT_DIR = path.join(__dirname, '../frontend/public/assets/audio');

if (!GEMINI_KEY) { console.error('Gemini API key missing!'); process.exit(1); }

// Load listening data
const listeningData = JSON.parse(fs.readFileSync(
  path.join(__dirname, '../frontend/src/data/n5_listening.json'), 'utf8'
));
// Only process new ones (004-025)
const newQuestions = listeningData.filter(q => !q.id.includes('official'));

console.log(`Found ${newQuestions.length} questions to generate audio for.`);

// === Strip ruby notation: [漢字](かな) → かな for TTS ===
function stripRuby(text) {
  return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$2');
}

// === Voice mapping ===
function getVoice(speaker) {
  const s = (speaker || '').toLowerCase();
  if (s === 'narrator' || s === 'ナレーター') return 'Charon';
  if (s === '男' || s === 'male' || s === '男の人' || s === '男の学生') return 'Puck';
  if (s === '女' || s === 'female' || s === '女の人' || s === '女の学生') return 'Kore';
  return 'Aoede'; // fallback
}

// === Strip speaker label from text: "男：おはよう" → "おはよう" ===
function stripSpeakerLabel(text) {
  return text.replace(/^(男|女|男の人|女の人|男の学生|女の学生|先生|ナレーター)\s*[:：]\s*/, '');
}

// === Gemini 3.1 Flash TTS ===
async function synthesize(text, speaker) {
  const cleanText = stripSpeakerLabel(stripRuby(text));
  const voice = getVoice(speaker);
  const model = 'gemini-3.1-flash-tts-preview';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_KEY}`;

  const payload = {
    contents: [{
      parts: [{ text: `You are a voice actor. Read the following Japanese text naturally and clearly. Do NOT read any speaker names or roles out loud. Only read the dialogue:\n\n${cleanText}` }]
    }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: voice }
        }
      }
    }
  };

  for (let attempt = 0; attempt < 5; attempt++) {
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (resp.status === 429) {
      const wait = (attempt + 1) * 15000; // 15s, 30s, 45s, 60s, 75s
      console.log(`    ⏳ Rate limited. Waiting ${wait/1000}s (attempt ${attempt+1}/5)...`);
      await new Promise(r => setTimeout(r, wait));
      continue;
    }

    if (!resp.ok) {
      const err = await resp.text();
      throw new Error(`Gemini TTS error ${resp.status}: ${err}`);
    }

    const data = await resp.json();
    const audioPart = data.candidates?.[0]?.content?.parts?.find(
      p => p.inlineData?.mimeType?.startsWith('audio/')
    );

    if (!audioPart) throw new Error('No audio in Gemini response');
    return Buffer.from(audioPart.inlineData.data, 'base64');
  }
  throw new Error('Exceeded max retries due to rate limiting');
}

// === Silence buffer (500ms of silence in MP3) ===
// Minimal valid MP3 frame (~26ms silence) repeated for ~500ms
function createSilence(ms = 500) {
  // Use a tiny silent MP3 frame and repeat it
  const silentFrame = Buffer.from(
    'fffbe0640000000000000000000000000000000000000000000000000000000000000000',
    'hex'
  );
  const count = Math.ceil(ms / 26);
  const frames = [];
  for (let i = 0; i < count; i++) frames.push(silentFrame);
  return Buffer.concat(frames);
}

// === Concatenate audio segments ===
function concatAudio(segments) {
  return Buffer.concat(segments);
}

// === Main generation ===
async function generateAll() {
  const silence = createSilence(600); // 600ms pause between lines
  const shortSilence = createSilence(300);

  let successCount = 0;
  let errorCount = 0;

  for (const question of newQuestions) {
    const outFile = path.join(OUT_DIR, `${question.id}.mp3`);

    // Skip if already exists
    if (fs.existsSync(outFile)) {
      console.log(`⏭️  ${question.id} — already exists, skipping`);
      successCount++;
      continue;
    }

    console.log(`\n🎙️  Generating: ${question.id}`);
    const segments = [];

    try {
      // 1. Generate narrator intro (the question text)
      console.log(`  📢 Narrator (Charon): ${question.question.substring(0, 40)}...`);
      const narratorAudio = await synthesize(question.question, 'narrator');
      segments.push(narratorAudio, silence);

      // 2. Generate each dialogue line
      for (const line of question.script) {
        console.log(`  💬 ${line.speaker} (${getVoice(line.speaker)}): ${line.text.substring(0, 30)}...`);
        const audio = await synthesize(line.text, line.speaker);
        segments.push(audio, shortSilence);

        // Rate limit: 10 req/min = 6s between calls
        await new Promise(r => setTimeout(r, 7000));
      }

      // 3. Repeat question at the end
      console.log(`  📢 Narrator (repeat): ${question.question.substring(0, 30)}...`);
      const repeatAudio = await synthesize(question.question, 'narrator');
      segments.push(silence, repeatAudio);

      // 4. Concatenate and save
      const finalAudio = concatAudio(segments);
      fs.writeFileSync(outFile, finalAudio);
      console.log(`  ✅ Saved: ${outFile} (${(finalAudio.length / 1024).toFixed(1)} KB)`);
      successCount++;

    } catch (e) {
      console.error(`  ❌ Error on ${question.id}: ${e.message}`);
      errorCount++;
    }

    // Rate limit between questions
    await new Promise(r => setTimeout(r, 10000));
  }

  console.log(`\n${'='.repeat(50)}`);
  console.log(`✅ Success: ${successCount}/${newQuestions.length}`);
  if (errorCount > 0) console.log(`❌ Errors: ${errorCount}`);
  console.log(`Audio files saved to: ${OUT_DIR}`);
}

generateAll().catch(e => console.error('Fatal:', e));
