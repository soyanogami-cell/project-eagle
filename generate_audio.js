require('dotenv').config();
const fs = require('fs');
const path = require('path');
const ffmpeg = require('fluent-ffmpeg');
const ffmpegPath = require('ffmpeg-static');
const ffprobePath = require('ffprobe-static').path;

ffmpeg.setFfmpegPath(ffmpegPath);
ffmpeg.setFfprobePath(ffprobePath);

const AUDIO_DIR = path.join(__dirname, 'frontend', 'public', 'assets', 'audio');
const TEMP_DIR = path.join(__dirname, 'frontend', 'public', 'assets', 'audio', 'temp');

async function generateAudio() {
  if (!fs.existsSync(AUDIO_DIR)) fs.mkdirSync(AUDIO_DIR, { recursive: true });
  if (!fs.existsSync(TEMP_DIR)) fs.mkdirSync(TEMP_DIR, { recursive: true });

  const apiKey = process.env.GOOGLE_API_KEY;
  const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;

  // 🎙️ 配役リスト
  const voiceMap = {
    'ナレーター': 'ja-JP-Neural2-B',
    '女': 'ja-JP-Chirp3-HD-Aoede',
    '男': 'ja-JP-Chirp3-HD-Puck'
  };

  // 🌟 引数から対象ファイルを取得 (デフォルトは n5_listening.json)
  const inputFile = process.argv[2] || 'n5_listening.json';
  const jsonPath = path.join(__dirname, inputFile);
  const questions = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

  console.log(`🤖 全 ${questions.length} 問のスマート音声量産を開始します... (対象: ${inputFile})`);

  // テキストの不要なガイド文字の削除 ＆ （　　　）の無音マスク化
  function formatAndMaskText(rawText) {
    if (!rawText) return "";
    let text = rawText;
    
    // ガイド文字削除
    text = text.replace(/（音声）/g, "");
    text = text.replace(/【正しい言葉を?[選えら]んでください】/g, "");
    text = text.replace(/【正しい返事を?[選えら]んでください】/g, "");
    text = text.replace(/「/g, "");
    text = text.replace(/」/g, "");
    
    // （　　　）等のブランクを <break time="1.5s"/> に置換
    text = text.replace(/[（\(][　\s_]*[）\)]/g, '<break time="1.5s"/>');
    
    return text.trim();
  }

  let questionIndex = 1;
  for (const q of questions) {
    console.log(`\n▶️ 【${q.id}】の生成を開始します...`);
    // id（n5_listening_official_001）からファイル名を自動生成
    const filename = `${q.id}.mp3`;
    const outputPath = path.join(AUDIO_DIR, filename);

    if (fs.existsSync(outputPath)) {
      console.log(`⏩ ${filename} は既に存在するためスキップします。`);
      questionIndex++;
      continue;
    }

    // 🎬 フロントエンド用JSONから、TTS用の「裏・台本」を自動構築！
    const ttsScript = [];
    
    // 偶数の問題の場合は「女」の声にする設定
    const isEven = (questionIndex % 2 === 0);
    const assignedReadingNarrator = isEven ? '女' : 'ナレーター';
    const assignedListeningSpeaker = isEven ? '女' : '男';

    // 読解問題フォーマット（q.passage と q.question が存在する場合）
    if (q.passage && q.question) {
      const maskedPassage = formatAndMaskText(q.passage);
      // N3読解の設問番号（例：[1/3]）は読み上げると邪魔なので除去
      const cleanQuestion = q.question.replace(/\[\d+\/\d+\]\s*/g, "");
      const maskedQuestion = formatAndMaskText(cleanQuestion);
      ttsScript.push({
        speaker: assignedReadingNarrator,
        text: `<speak>${maskedPassage}<break time="1s"/>問題。<break time="0.5s"/>${maskedQuestion}<break time="2s"/></speak>`,
        rate: 0.85
      });
    } 
    // N3などの一問一答フォーマット（q.japaneseが存在し、q.scriptがない場合）
    else if (q.japanese && (!q.script || q.script.length === 0)) {
      const maskedQuestion = formatAndMaskText(q.japanese);
      ttsScript.push({
        speaker: assignedListeningSpeaker,
        text: `<speak>${maskedQuestion}<break time="2s"/></speak>`,
        rate: 0.9
      });
    } else {
      // 従来のN5対話型フォーマット
      // 1. 冒頭のナレーター（問題文を読んで2秒待つ）
      const maskedQuestion = formatAndMaskText(q.question);
      ttsScript.push({
        speaker: 'ナレーター',
        text: `<speak><break time="2s"/>${maskedQuestion}<break time="2s"/></speak>`,
        rate: 0.8
      });

      // 2. 会話パート（男と女を0.9倍速で自然に）
      if (q.script) {
        for (const line of q.script) {
          ttsScript.push({
            speaker: line.speaker,
            text: `<speak>${formatAndMaskText(line.text)}</speak>`,
            rate: 0.9
          });
        }
      }

      // 3. 締めのナレーター（もう一度問題文を読む）
      ttsScript.push({
        speaker: 'ナレーター',
        text: `<speak><break time="2s"/>${maskedQuestion}</speak>`,
        rate: 0.8
      });
    }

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

        if (!response.ok) throw new Error(`APIエラー: ${response.status}`);

        const data = await response.json();
        const tempPath = path.join(TEMP_DIR, `temp_${q.id}_${i}.mp3`);
        fs.writeFileSync(tempPath, Buffer.from(data.audioContent, 'base64'));
        tempFiles.push(tempPath);
      }

      if (tempFiles.length === 1) {
        console.log(`  ⏩ 1ファイルのみのためFFmpegでの結合をスキップし、そのまま保存します...`);
        fs.renameSync(tempFiles[0], outputPath);
        console.log(`  ✅ ${filename} の保存が完了しました！`);
      } else {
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
      }

    } catch (error) {
      console.error(`❌ ${q.id} の生成中にエラー:`, error.message);
    }
    
    questionIndex++;
  }

  if (fs.existsSync(TEMP_DIR)) fs.rmdirSync(TEMP_DIR);
  console.log('\n🎉 すべての音声の量産が完了しました！！');
}

generateAudio();