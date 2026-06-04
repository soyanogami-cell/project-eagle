// Generate TTS audio for all N1 Kanji questions
// Format matches N2: voice_n1_k_XXXX_reading.mp3 / voice_n1_k_XXXX_meaning.mp3
// Voice: ja-JP-Neural2-B (Female even) / ja-JP-Neural2-C (Male odd)
// Content: <speak>{hiragana}。<break time="0.8s"/>{sentence}</speak>
// Speed: 0.95

require('dotenv').config();
const fs = require('fs');
const path = require('path');

const AUDIO_DIR = path.join(__dirname, 'frontend', 'public', 'assets', 'audio');

// Ensure audio directory exists
if (!fs.existsSync(AUDIO_DIR)) {
    fs.mkdirSync(AUDIO_DIR, { recursive: true });
}

const voices = [
    'ja-JP-Neural2-B', // Female (even index)
    'ja-JP-Neural2-C'  // Male (odd index)
];

// Load all N1 kanji volumes
function loadAllQuestions() {
    const allQuestions = [];
    for (let v = 1; v <= 10; v++) {
        const file = path.join(__dirname, 'frontend', 'src', 'data', `questions_n1_kanji_vol${v}.js`);
        let content = fs.readFileSync(file, 'utf8');
        content = content.substring(content.indexOf('['));
        content = content.substring(0, content.lastIndexOf(']') + 1);
        try {
            const parsed = eval(content);
            allQuestions.push(...parsed);
        } catch (e) {
            console.error(`❌ Error parsing vol${v}:`, e.message);
        }
    }
    return allQuestions;
}

async function generateAudio() {
    const apiKey = process.env.GOOGLE_API_KEY;
    if (!apiKey) {
        console.error('❌ Missing GOOGLE_API_KEY in .env');
        return;
    }

    const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;
    const allQuestions = loadAllQuestions();

    console.log('\n=== N1 Kanji TTS Audio Generator ===');
    console.log(`Voices: Neural2-B / Neural2-C 交互 (0.95x speed)`);
    console.log(`Total: ${allQuestions.length} questions × 2 modes = ${allQuestions.length * 2} files\n`);

    // Check which files already exist (for resume)
    let skipped = 0;
    let generated = 0;
    let errors = 0;

    for (let i = 0; i < allQuestions.length; i++) {
        const q = allQuestions[i];
        const voiceName = voices[i % 2];
        const hiragana = Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana;
        const sentence = q.exampleSentence || '';
        
        const ssml = `<speak>${hiragana}。<break time="0.8s"/>${sentence}</speak>`;

        for (const suffix of ['reading', 'meaning']) {
            const filename = `voice_${q.id}_${suffix}.mp3`;
            const outputPath = path.join(AUDIO_DIR, filename);

            // Skip if already exists
            if (fs.existsSync(outputPath)) {
                skipped++;
                continue;
            }

            try {
                const response = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        input: { ssml },
                        voice: { languageCode: 'ja-JP', name: voiceName },
                        audioConfig: { audioEncoding: 'MP3', speakingRate: 0.95 }
                    })
                });

                if (!response.ok) {
                    const err = await response.text();
                    throw new Error(`API ${response.status}: ${err.substring(0, 200)}`);
                }

                const data = await response.json();
                fs.writeFileSync(outputPath, Buffer.from(data.audioContent, 'base64'));
                generated++;

                // Throttle to respect rate limits (150ms per request)
                await new Promise(r => setTimeout(r, 150));
            } catch (e) {
                console.error(`❌ ${filename}: ${e.message}`);
                errors++;
                // Back off on errors
                await new Promise(r => setTimeout(r, 2000));
            }
        }

        // Progress every 50 questions
        if ((i + 1) % 50 === 0) {
            console.log(`📊 Progress: ${i + 1}/${allQuestions.length} | Generated: ${generated} | Skipped: ${skipped} | Errors: ${errors}`);
        }
    }

    console.log(`\n🎉 TTS Generation Complete!`);
    console.log(`   Generated: ${generated} files`);
    console.log(`   Skipped (existing): ${skipped} files`);
    console.log(`   Errors: ${errors} files`);
}

generateAudio();
