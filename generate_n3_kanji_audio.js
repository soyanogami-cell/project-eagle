// generate_n3_kanji_audio.js
// N3 Kanji Reading/Meaning 用の音声ファイルを生成する。
// 各問につき reading / meaning 2つのMP3を生成（内容は同一：ひらがな読み + 例文）。
// ナレーター男女比 50:50
//
// Usage: node generate_n3_kanji_audio.js

require('dotenv').config();
const fs = require('fs');
const path = require('path');

const AUDIO_DIR = path.join(__dirname, 'frontend', 'public', 'assets', 'audio');

// ナレーター声（男女交互）
const voices = [
  'ja-JP-Neural2-B', // 女性 (even index)
  'ja-JP-Neural2-C'  // 男性 (odd index)
];

// ========================================
// データファイル読み込み（ES module → CommonJS変換）
// ========================================
function loadDataFile(filePath, exportName) {
  const raw = fs.readFileSync(filePath, 'utf8');
  // "export const XXX = [" → "module.exports = [" に変換してevalで読み込み
  const transformed = raw
    .replace(/export\s+const\s+\w+\s*=/, 'module.exports =')
    .replace(/import\s+.*?from\s+['"].*?['"]\s*;?/g, ''); // import文を除去
  const tmpPath = path.join(__dirname, `_tmp_${exportName}.cjs`);
  fs.writeFileSync(tmpPath, transformed, 'utf8');
  const data = require(tmpPath);
  fs.unlinkSync(tmpPath); // 一時ファイル削除
  return data;
}

const DATA_FILES = [
  { file: 'frontend/src/data/n3_kanji_daily_basic.js',       name: 'n3_kanji_daily_basic' },
  { file: 'frontend/src/data/n3_kanji_daily_advanced.js',     name: 'n3_kanji_daily_advanced' },
  { file: 'frontend/src/data/n3_kanji_daily_master.js',       name: 'n3_kanji_daily_master' },
  { file: 'frontend/src/data/n3_kanji_business_basic.js',     name: 'n3_kanji_business_basic' },
  { file: 'frontend/src/data/n3_kanji_business_advanced.js',  name: 'n3_kanji_business_advanced' },
  { file: 'frontend/src/data/n3_kanji_business_master.js',    name: 'n3_kanji_business_master' },
];

async function generateN3KanjiAudio() {
  if (!fs.existsSync(AUDIO_DIR)) fs.mkdirSync(AUDIO_DIR, { recursive: true });

  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    console.error('❌ Missing GOOGLE_API_KEY in .env');
    process.exit(1);
  }

  const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;

  // 全データを読み込み
  let allQuestions = [];
  for (const { file, name } of DATA_FILES) {
    const filePath = path.join(__dirname, file);
    console.log(`📂 Loading ${name}...`);
    const data = loadDataFile(filePath, name);
    console.log(`   → ${data.length} questions loaded`);
    allQuestions = allQuestions.concat(data);
  }

  console.log(`\n📊 Total: ${allQuestions.length} questions`);
  console.log(`🎙️ Files to generate: ${allQuestions.length * 2} (reading + meaning)`);
  console.log(`👫 Narrator: 50% Female (Neural2-B) / 50% Male (Neural2-C)\n`);

  let generated = 0;
  let skipped = 0;

  for (let i = 0; i < allQuestions.length; i++) {
    const q = allQuestions[i];
    const hiragana = Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana;
    const exampleSentence = q.exampleSentence || '';

    // SSML: ひらがな読み + 例文
    const ssml = exampleSentence
      ? `<speak>${hiragana}。<break time="0.8s"/>${exampleSentence}</speak>`
      : `<speak>${hiragana}。</speak>`;

    const voiceName = voices[i % 2];
    const gender = i % 2 === 0 ? '女性' : '男性';

    for (const suffix of ['reading', 'meaning']) {
      const filename = `voice_${q.id}_${suffix}.mp3`;
      const outputPath = path.join(AUDIO_DIR, filename);

      // 既存ファイルはスキップ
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
          const errText = await response.text();
          throw new Error(`API ${response.status}: ${errText}`);
        }

        const data = await response.json();
        fs.writeFileSync(outputPath, Buffer.from(data.audioContent, 'base64'));
        generated++;

        // スロットル（API制限対策）
        await new Promise(r => setTimeout(r, 150));
      } catch (e) {
        console.error(`   ❌ ${filename} エラー: ${e.message}`);
      }
    }

    // 進捗表示（10問ごと）
    if ((i + 1) % 10 === 0 || i === allQuestions.length - 1) {
      console.log(`▶️ [${i + 1}/${allQuestions.length}] ${q.id} (${gender}) | Generated: ${generated} | Skipped: ${skipped}`);
    }
  }

  console.log(`\n🎉 完了！ Generated: ${generated} / Skipped: ${skipped} / Total: ${generated + skipped}`);
}

generateN3KanjiAudio();
