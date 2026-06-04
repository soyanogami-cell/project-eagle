require('dotenv').config();
const fs = require('fs');
const path = require('path');

const apiKey = process.env.GOOGLE_API_KEY;
if (!apiKey) {
  console.error("❌ GOOGLE_API_KEY is not defined in .env file.");
  process.exit(1);
}

const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;
const OUTPUT_DIR = path.join(__dirname, '../frontend/public/audio/graded_readers/n5');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// 1. questions_graded_readers.js のパースとロード
const jsDataPath = path.join(__dirname, '../frontend/src/data/questions_graded_readers.js');
const jsContent = fs.readFileSync(jsDataPath, 'utf8');
const scriptToEval = jsContent.replace(/export const /g, 'global.');
eval(scriptToEval);

const n5Questions = global.n5_graded_reader || [];
console.log(`Loaded ${n5Questions.length} N5 Graded Readers questions.`);

// 対象のIDリスト
const targetIds = [];
// Story 10 (46-50), Story 11 (51-55), Story 37 (181-185), Story 38 (186-190)
for (let i = 46; i <= 50; i++) targetIds.push(`gr_n5_${String(i).padStart(2, '0')}`);
for (let i = 51; i <= 55; i++) targetIds.push(`gr_n5_${String(i).padStart(2, '0')}`);
for (let i = 181; i <= 185; i++) targetIds.push(`gr_n5_${String(i).padStart(2, '0')}`);
for (let i = 186; i <= 190; i++) targetIds.push(`gr_n5_${String(i).padStart(2, '0')}`);

console.log(`Target IDs for regeneration (${targetIds.length} items):`, targetIds);

// ルビ除去とSSMLマスク化関数
function cleanTextForTTS(rawText) {
  if (!rawText) return "";
  let text = rawText;

  // 1. ルビ表記の丸かっこを除去: 漢字(るび) -> 漢字
  // 全角・半角のかっことその中身を除去
  text = text.replace(/[（\(][^）\)]+[）\)]/g, '');

  // 2. 不要な記号の削除
  text = text.replace(/「/g, "");
  text = text.replace(/」/g, "");
  text = text.replace(/『/g, "");
  text = text.replace(/』/g, "");
  text = text.replace(/・/g, "");

  return text.trim();
}

async function run() {
  let index = 1;
  for (const qId of targetIds) {
    const q = n5Questions.find(item => item.id === qId);
    if (!q) {
      console.warn(`⚠️ Warning: Question with ID ${qId} not found in master data.`);
      continue;
    }

    const filename = `${qId}.mp3`;
    const outputPath = path.join(OUTPUT_DIR, filename);

    console.log(`\n🎙️ Generating audio for [${qId}] -> ${filename}`);
    
    // テキストのクリーンアップ
    const cleanPassage = cleanTextForTTS(q.passage);
    const cleanQuestion = cleanTextForTTS(q.question);

    console.log(`   Clean Passage: "${cleanPassage.substring(0, 50)}..."`);
    console.log(`   Clean Question: "${cleanQuestion}"`);

    // 偶数IDか奇数IDかでナレーターの声を変えてバリエーションを持たせる
    // N5リスニングに合わせた設定
    const numId = parseInt(qId.substring(6));
    const isEven = numId % 2 === 0;
    const voiceName = isEven ? 'ja-JP-Neural2-B' : 'ja-JP-Neural2-C';

    // SSMLの構築 (passage -> 1.5秒ポーズ -> 「問題。」 -> 0.5秒ポーズ -> question -> 2秒ポーズ)
    const ssml = `<speak>${cleanPassage}<break time="1.5s"/>問題。<break time="0.5s"/>${cleanQuestion}<break time="2s"/></speak>`;

    const requestBody = {
      input: { ssml: ssml },
      voice: { languageCode: 'ja-JP', name: voiceName },
      audioConfig: { audioEncoding: 'MP3', speakingRate: 0.85 }, // 少しゆっくり話す (N5用)
    };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} - ${response.statusText}`);
      }

      const data = await response.json();
      const audioBuffer = Buffer.from(data.audioContent, 'base64');

      fs.writeFileSync(outputPath, audioBuffer);
      console.log(`   ✅ Success! Saved to ${outputPath} (${(audioBuffer.length / 1024).toFixed(1)} KB)`);

    } catch (e) {
      console.error(`   ❌ Failed to generate audio for ${qId}:`, e.message);
    }

    // APIレートリミットを尊重するため少し待つ (1.5秒)
    await new Promise(res => setTimeout(res, 1500));
  }

  console.log('\n🎉 N5 Graded Readers audio regeneration completed!');
}

run();
