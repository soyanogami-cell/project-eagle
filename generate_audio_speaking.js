require('dotenv').config();
const fs = require('fs');
const path = require('path');

const AUDIO_DIR = path.join(__dirname, 'frontend', 'public', 'audio', 'speaking');

async function generateAudio() {
  if (!fs.existsSync(AUDIO_DIR)) fs.mkdirSync(AUDIO_DIR, { recursive: true });

  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) {
      console.error("❌ GOOGLE_API_KEY is not defined in .env");
      process.exit(1);
  }
  const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;

  // Read data from questions_n5_speaking.js
  const dataPath = path.join(__dirname, 'frontend', 'src', 'data', 'questions_n5_speaking.js');
  let dataStr = fs.readFileSync(dataPath, 'utf8');
  
  // Strip export to parse as JS object
  dataStr = dataStr.replace('export const questionsN5Speaking = ', '').trim();
  if (dataStr.endsWith(';')) dataStr = dataStr.slice(0, -1);
  
  let questions;
  try {
      questions = eval(dataStr);
  } catch (e) {
      console.error("❌ JS Parsing Error:", e);
      return;
  }

  console.log(`🤖 全 ${questions.length} 問の「お手本音声」量産を開始します...`);

  for (const q of questions) {
    const filename = `${q.id}.mp3`;
    const outputPath = path.join(AUDIO_DIR, filename);

    if (fs.existsSync(outputPath)) {
      console.log(`⏩ ${filename} は既に存在するためスキップします。`);
      continue;
    }
    
    // Remove furigana parentheses for clean TTS. e.g. 毎日(まいにち) -> 毎日
    let ttsText = q.japanese.replace(/\([^)]+\)/g, '');
    
    console.log(`▶️ 【${q.id}】生成中: ${ttsText}`);

    const requestBody = {
      input: { text: ttsText },
      voice: { languageCode: 'ja-JP', name: 'ja-JP-Neural2-B' }, // Professional narrator voice
      audioConfig: { audioEncoding: 'MP3', speakingRate: 0.9 }, // Slowed down slightly for learning
    };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
          const text = await response.text();
          throw new Error(`APIエラー: ${response.status} ${text}`);
      }

      const data = await response.json();
      fs.writeFileSync(outputPath, Buffer.from(data.audioContent, 'base64'));
      console.log(`  ✅ ${filename} の保存が完了しました！`);
    } catch (error) {
      console.error(`❌ ${q.id} の生成中にエラー:`, error.message);
    }
  }

  console.log('\n🎉 すべてのお手本音声の量産が完了しました！！');
}

generateAudio();
