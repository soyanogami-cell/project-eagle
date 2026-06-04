import fs from 'fs';
import path from 'path';
import fetch from 'node-fetch';
import 'dotenv/config';

// Load questions via dynamic imports
const Q_FILES = [
  'frontend/src/data/questions_n3_grammar_v1.js',
  'frontend/src/data/questions_n3_grammar_v1_followup.js',
  'frontend/src/data/questions_n3_grammar_v2.js',
  'frontend/src/data/questions_n3_grammar_v2_followup.js',
];

const API_KEY = process.env.GOOGLE_API_KEY;

if (!API_KEY) {
  console.error("❌ GOOGLE_API_KEY is not set in .env!");
  process.exit(1);
}

const OUTPUT_BASE = 'frontend/public/assets/audio';

const cleanTextForTTS = (text) => {
  if (!text) return "";
  // Drop ruby e.g. 田(た)中(なか) -> 田中
  let cleaned = text.replace(/([一-龯々]+)\(([ぁ-んァ-ヶ]+)\)/g, '$1');
  return cleaned;
};

const generateTTS = async (text, filepath, isMale, isQuestionMode) => {
  const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${API_KEY}`;
  
  let payloadText = text;
  if (isQuestionMode) {
      // Replace the blank with SSML 1.5 second break
      payloadText = text.replace(/（.*?）/g, '<break time="1500ms"/>');
      payloadText = `<speak>${payloadText}</speak>`;
  } else {
      // It's the Answer mode. The text should already have the blank replaced with correct answer!
      // But just in case any weird stuff is left:
      payloadText = `<speak>${text}</speak>`;
  }

  const voiceName = isMale ? 'ja-JP-Neural2-C' : 'ja-JP-Neural2-B';

  const requestBody = {
    input: { ssml: payloadText },
    voice: { languageCode: 'ja-JP', name: voiceName },
    audioConfig: { audioEncoding: 'MP3', speakingRate: 0.95 },
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(requestBody)
  });

  if (!response.ok) {
     const textBody = await response.text();
     throw new Error(`API Error: ${response.status} - ${textBody}\nPayload: ${payloadText}`);
  }

  const data = await response.json();
  fs.writeFileSync(filepath, Buffer.from(data.audioContent, 'base64'));
};

const run = async () => {
    let generatedCount = 0;
    let skippedCount = 0;
    let globalIndex = 0;

    for (const file of Q_FILES) {
        console.log(`\n--- Loading ${file} ---`);
        let content = fs.readFileSync(file, 'utf8');
        
        const blocks = content.split('id:').slice(1);
        for (let i = 0; i < blocks.length; i++) {
            const block = blocks[i];
            const idMatch = block.match(/^\s*"([^"]+)"|^\s*'([^']+)'/);
            const jMatch = block.match(/japanese:\s*"([^"]+)"/);
            const cMatch = block.match(/correct:\s*"([^"]+)"/);

            if (!idMatch || !jMatch || !cMatch) continue;

            const qId = idMatch[1] || idMatch[2];
            const japaneseRaw = jMatch[1];
            const correctText = cMatch[1];
            
            // Determine sub-folder
            const isV1 = qId.startsWith('n3_g1_');
            const targetDir = path.join(OUTPUT_BASE, isV1 ? 'n3_grammar_v1' : 'n3_grammar_v2');
            if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });

            const qPath = path.join(targetDir, `${qId}_q.mp3`);
            const aPath = path.join(targetDir, `${qId}_a.mp3`);

            if (fs.existsSync(qPath) && fs.existsSync(aPath)) {
                skippedCount++;
                globalIndex++;
                continue;
            }

            console.log(`\nGenerating audio for ${qId}...`);
            const isMale = globalIndex % 2 === 1; // Alternating

            const cleanedBase = cleanTextForTTS(japaneseRaw);
            
            // Generate _q (Question mode with blank)
            if (!fs.existsSync(qPath)) {
                console.log(`  -> Creating _q.mp3...`);
                await generateTTS(cleanedBase, qPath, isMale, true);
                generatedCount++;
            }

            // Generate _a (Answer mode filled with correct answer)
            if (!fs.existsSync(aPath)) {
                console.log(`  -> Creating _a.mp3...`);
                // Wait, if correct text is "はずだ", and blank is "（　　　）", we replace it.
                // NOTE: sometimes the sentence punctuation needs a slight pause for natural flow if not handled perfectly.
                const answerText = cleanedBase.replace(/（.*?）/g, correctText);
                await generateTTS(answerText, aPath, isMale, false);
                generatedCount++;
            }

            globalIndex++;
            // Rate limit safety
            await new Promise(r => setTimeout(r, 600)); 
        }
    }
    
    console.log(`\n🎉 Done! Generated ${generatedCount} files. Skipped ${skippedCount} existing question sets.`);
};

run().catch(console.error);
