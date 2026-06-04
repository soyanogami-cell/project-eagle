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
  if (!apiKey) {
      console.error("エラー: GOOGLE_API_KEY が .env に設定されていません。");
      return;
  }
  const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;

  // 🎙️ 配役リスト
  const voiceMap = {
    'ナレーター': 'ja-JP-Neural2-B',
    'A': 'ja-JP-Chirp3-HD-Aoede',
    'B': 'ja-JP-Chirp3-HD-Puck',
    '女': 'ja-JP-Chirp3-HD-Aoede',
    '男': 'ja-JP-Chirp3-HD-Puck'
  };

  // N4 JSON reading
  const dataPath = path.join(__dirname, 'frontend', 'src', 'data', 'questions_n4_listening.js');
  let dataContent = fs.readFileSync(dataPath, 'utf8');
  // extract array content
  const match = dataContent.match(/export const n4_listening = (\[[\s\S]*\]);/);
  if (!match) {
      console.error("エラー: questions_n4_listening.js のパースに失敗しました。");
      return;
  }
  
  const questions = eval(match[1]);

  console.log(`🤖 全 ${questions.length} 問のスマート音声量産を開始します... (N4)`);

  let modifiedDataContent = dataContent;

  for (const q of questions) {
    if (q.question.includes("Placeholder Dialogue") || (q.script && q.script.length > 0 && q.script[0].text && q.script[0].text.includes("Placeholder Dialogue"))) {
        console.log(`⏩ ${q.id} はプレースホルダーデータのままのためスキップします。`);
        continue;
    }

    // Numbering to match N5 style or just use ID
    const filename = `${q.id}.mp3`;
    const outputPath = path.join(AUDIO_DIR, filename);

    // If it exists and isn't the dummy file (142988 bytes)
    if (fs.existsSync(outputPath)) {
        const stats = fs.statSync(outputPath);
        if (stats.size !== 142988) {
            console.log(`⏩ ${filename} は既に本物（ダミー以外）が存在するためスキップします。`);
            // Still ensure JS is updated:
            modifiedDataContent = modifiedDataContent.replace(
                new RegExp(`"audioUrl":\\s*".*n4_listening_placeholder.*?\\.mp3"`, 'g'),
                (matchStr) => {
                    if(matchStr.includes(q.id)) return `"audioUrl": "/assets/audio/${filename}"`; 
                    // Better wait to replace exactly for this ID later.
                    return matchStr;
                }
            );
            continue;
        }
    }

    console.log(`\n▶️ 【${q.id}】の生成を開始します...`);

    // 🎬 フロントエンド用JSONから、TTS用の「裏・台本」を自動構築！
    const ttsScript = [];
    
    // 1. 冒頭のナレーター（問題文を読んで2秒待つ）
    ttsScript.push({
      speaker: 'ナレーター',
      text: `<speak><break time="2s"/>${q.question.replace(/\s*\[.*?\]/g, '')}<break time="2s"/></speak>`,
      rate: 0.8
    });

    // 2. 会話パート（男と女を0.9倍速で自然に）
    for (const line of q.script) {
      const speakerVoice = voiceMap[line.speaker] || voiceMap['ナレーター'];
      ttsScript.push({
        speaker: line.speaker,
        voiceName: speakerVoice,
        text: line.text,
        rate: 0.9
      });
    }

    // 3. 締めのナレーター（もう一度問題文を読む、31-50の場合は選択肢を読む）
    if (q.id.match(/^n4_l_(3[0-9]|4[0-9]|50)$/) && parseInt(q.id.split('_')[2]) >= 31) {
        let optionsSsml = `<speak><break time="2s"/>`;
        for (let idx = 0; idx < q.options.length; idx++) {
            optionsSsml += `${idx + 1}番。<break time="1s"/>${q.options[idx].replace(/。$/, '')}。<break time="2s"/>`;
        }
        optionsSsml += `</speak>`;
        ttsScript.push({
            speaker: 'ナレーター',
            text: optionsSsml,
            rate: 0.8
        });
    } else {
        ttsScript.push({
          speaker: 'ナレーター',
          text: `<speak><break time="2s"/>${q.question.replace(/\\s*\\[.*?\\]/g, '')}</speak>`,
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
          voice: { languageCode: 'ja-JP', name: line.voiceName || voiceMap['ナレーター'] },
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

      // Modify the URL in the data string replacing strictly for this question's block
      const questionBlockRegex = new RegExp(`("id":\\s*"${q.id}"[\\s\\S]*?)"audioUrl":\\s*".*?"`);
      modifiedDataContent = modifiedDataContent.replace(
        questionBlockRegex, 
        `$1"audioUrl": "/assets/audio/${filename}"`
      );

    } catch (error) {
      console.error(`❌ ${q.id} の生成中にエラー:`, error.message);
    }
  }

  if (fs.existsSync(TEMP_DIR)) fs.rmdirSync(TEMP_DIR);
  
  // Save updated references to JS file
  fs.writeFileSync(dataPath, modifiedDataContent, 'utf8');
  console.log('\n🎉 すべての音声の量産が完了し、JSファイルも更新しました！！');
}

generateAudio();
