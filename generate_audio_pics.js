require('dotenv').config();
const fs = require('fs');
const path = require('path');
const ffmpeg = require('fluent-ffmpeg');
const ffmpegPath = require('ffmpeg-static');
const ffprobePath = require('ffprobe-static').path;

ffmpeg.setFfmpegPath(ffmpegPath);
ffmpeg.setFfprobePath(ffprobePath);

const AUDIO_DIR = path.join(__dirname, 'frontend', 'public', 'assets', 'audio', 'n5_listening_pics');
const TEMP_DIR = path.join(__dirname, 'frontend', 'public', 'assets', 'audio', 'temp');

async function generateAudio() {
  if (!fs.existsSync(AUDIO_DIR)) fs.mkdirSync(AUDIO_DIR, { recursive: true });
  if (!fs.existsSync(TEMP_DIR)) fs.mkdirSync(TEMP_DIR, { recursive: true });

  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) {
      console.error("❌ GOOGLE_API_KEY is not defined in .env file.");
      process.exit(1);
  }
  const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;

  // 🎙️ 配役リスト
  const voiceMap = {
    'ナレーター': 'ja-JP-Neural2-B',
    '女': 'ja-JP-Chirp3-HD-Aoede',
    '男': 'ja-JP-Chirp3-HD-Puck',
    '先生': 'ja-JP-Chirp3-HD-Aoede',
    '学生': 'ja-JP-Chirp3-HD-Puck',
    '母': 'ja-JP-Chirp3-HD-Aoede',
    '男の子': 'ja-JP-Chirp3-HD-Puck',
    '店員': 'ja-JP-Chirp3-HD-Puck',
    '駅員': 'ja-JP-Chirp3-HD-Puck'
  };

  const jsonPath = path.join(__dirname, 'frontend', 'src', 'data', 'n5_listening_pics.json');
  const questions = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

  console.log(`🤖 全 ${questions.length} 問のスマート音声量産を開始します... (N5 Listening Pics)`);

  for (const q of questions) {
    console.log(`\n▶️ 【${q.id}】の生成を開始します...`);
    const filename = `${q.id}.mp3`;
    const outputPath = path.join(AUDIO_DIR, filename);

    if (fs.existsSync(outputPath)) {
      console.log(`⏩ ${filename} は既に存在するためスキップします。`);
      continue;
    }

    const ttsScript = [];
    ttsScript.push({
      speaker: 'ナレーター',
      text: `<speak><break time="2s"/>${q.question}<break time="2s"/></speak>`,
      rate: 0.8
    });

    for (const line of q.script) {
      ttsScript.push({
        speaker: line.speaker,
        text: line.text,
        rate: 0.9
      });
    }

    ttsScript.push({
      speaker: 'ナレーター',
      text: `<speak><break time="2s"/>${q.question}</speak>`,
      rate: 0.8
    });

    let tempFiles = [];
    try {
      for (let i = 0; i < ttsScript.length; i++) {
        const line = ttsScript[i];
        console.log(`  🎙️ 録音中 (${i+1}/${ttsScript.length}): ${line.speaker} 役`);

        const requestBody = {
          input: line.text.includes('<speak>') ? { ssml: line.text } : { text: line.text },
          voice: { languageCode: 'ja-JP', name: voiceMap[line.speaker] },
          audioConfig: { audioEncoding: 'MP3', speakingRate: line.rate },
        };

        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(requestBody)
        });

        if (!response.ok) throw new Error(`APIエラー: ${response.status} - ${response.statusText}`);

        const data = await response.json();
        const tempPath = path.join(TEMP_DIR, `temp_${q.id}_${i}.mp3`);
        fs.writeFileSync(tempPath, Buffer.from(data.audioContent, 'base64'));
        tempFiles.push(tempPath);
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

  if (fs.existsSync(TEMP_DIR)) {
      try {
        fs.rmdirSync(TEMP_DIR);
      } catch (e) {
          console.warn("Could not remove TEMP_DIR, files may still exist.");
      }
  }
  console.log('\n🎉 すべての音声の量産が完了しました！！');
}

generateAudio();
