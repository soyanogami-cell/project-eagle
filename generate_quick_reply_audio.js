require('dotenv').config();
const fs = require('fs');
const path = require('path');
const ffmpeg = require('fluent-ffmpeg');
const ffmpegPath = require('ffmpeg-static');
const ffprobePath = require('ffprobe-static').path;

ffmpeg.setFfmpegPath(ffmpegPath);
ffmpeg.setFfprobePath(ffprobePath);

const AUDIO_DIR = path.join(__dirname, 'frontend', 'public', 'assets', 'audio');
const TEMP_DIR = path.join(__dirname, 'frontend', 'public', 'assets', 'audio', 'temp_qr');

async function generateAudio() {
  if (!fs.existsSync(AUDIO_DIR)) fs.mkdirSync(AUDIO_DIR, { recursive: true });
  if (!fs.existsSync(TEMP_DIR)) fs.mkdirSync(TEMP_DIR, { recursive: true });

  const apiKey = process.env.GOOGLE_API_KEY;
  const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;

  // 🎙️ 配役リスト
  const voiceMap = {
    'ナレーター': 'ja-JP-Neural2-B',
    '発話者': 'ja-JP-Chirp3-HD-Aoede'
  };

  const jsonPath = path.join(__dirname, 'n5_quick_reply.json');
  const questions = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

  console.log(`🤖 全 ${questions.length} 問の即答問題音声量産を開始します...`);

  for (const q of questions) {
    console.log(`\n▶️ 【${q.id}】の生成を開始します...`);
    const filename = `${q.id}.mp3`;
    const outputPath = path.join(AUDIO_DIR, filename);

    if (fs.existsSync(outputPath)) {
      console.log(`⏩ ${filename} は既に存在するためスキップします。`);
      continue;
    }

    const ttsScript = [];
    
    // 1. 問題文（ナレーター）+ ポーズ
    ttsScript.push({
      speaker: 'ナレーター',
      input: { ssml: `<speak>${q.audioText}<break time="2s"/></speak>` }
    });

    // 2. 選択肢ループ
    for (let i = 0; i < q.choices.length; i++) {
        const choiceText = q.choices[i].replace(/^[①②③]\s*/, '');
        // 番号読み上げ（ナレーター）
        ttsScript.push({
            speaker: 'ナレーター',
            input: { text: `${i + 1}番。` }
        });
        // 選択肢読み上げ（発話者）+ ポーズ（発話者はssml非対応の場合があるためナレーターでポーズ）
        ttsScript.push({
            speaker: '発話者',
            input: { text: choiceText }
        });
        ttsScript.push({
            speaker: 'ナレーター',
            input: { ssml: `<speak><break time="1.5s"/></speak>` }
        });
    }

    let tempFiles = [];
    try {
      for (let i = 0; i < ttsScript.length; i++) {
        const line = ttsScript[i];
        console.log(`  🎙️ 録音中 (${i+1}/${ttsScript.length}): ${line.speaker} 役`);

        const requestBody = {
          input: line.input,
          voice: { languageCode: 'ja-JP', name: voiceMap[line.speaker] },
          audioConfig: { audioEncoding: 'MP3' },
        };

        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(requestBody)
        });

        if (!response.ok) throw new Error(`APIエラー: ${response.status} - ${await response.text()}`);

        const data = await response.json();
        const tempPath = path.join(TEMP_DIR, `temp_${q.id}_${i}.mp3`);
        fs.writeFileSync(tempPath, Buffer.from(data.audioContent, 'base64'));
        tempFiles.push(tempPath);
        
        // Rate limit対策のスリープ
        await new Promise(r => setTimeout(r, 200));
      }

      console.log(`  ✂️ ${q.id} の音声を結合中...`);
      await new Promise((resolve, reject) => {
        const command = ffmpeg();
        tempFiles.forEach(file => command.input(file));
        command
          .on('error', (err) => reject(err))
          .on('end', () => {
            tempFiles.forEach(file => fs.unlinkSync(file));
            resolve();
          })
          .mergeToFile(outputPath, TEMP_DIR);
      });
      console.log(`  ✅ ${filename} の保存が完了しました！`);

    } catch (error) {
      console.error(`❌ ${q.id} の生成中にエラー:`, error.message);
    }
  }

  if (fs.existsSync(TEMP_DIR)) fs.rmdirSync(TEMP_DIR);
  console.log('\n🎉 すべての音声の量産が完了しました！！');
}

generateAudio();
