require('dotenv').config();
const fs = require('fs');
const path = require('path');
const ffmpeg = require('fluent-ffmpeg');
const ffmpegPath = require('ffmpeg-static');
const ffprobePath = require('ffprobe-static').path;

ffmpeg.setFfmpegPath(ffmpegPath);
ffmpeg.setFfprobePath(ffprobePath);

// 環境変数からAPIキーを読み込む。優先的に GOOGLE_CLOUD_TTS_API_KEY を使用、なければ GOOGLE_API_KEY
const apiKey = process.env.GOOGLE_CLOUD_TTS_API_KEY || process.env.GOOGLE_API_KEY;
if (!apiKey) {
  console.error("❌ GOOGLE_CLOUD_TTS_API_KEY または GOOGLE_API_KEY が .env に設定されていません！");
  process.exit(1);
}

const TTS_URL = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;

const AUDIO_DIR = path.join(__dirname, 'frontend', 'public', 'assets', 'audio');
const N2_MOCK3_DIR = path.join(AUDIO_DIR, 'n2_mock3');
const TEMP_DIR = path.join(N2_MOCK3_DIR, 'temp');

// 🎙️ 配役リスト (Chirp3-HD と Neural2-B を使用)
const voiceMap = {
  'N': 'ja-JP-Neural2-B',
  'ナレーター': 'ja-JP-Neural2-B',
  'F': 'ja-JP-Chirp3-HD-Aoede',
  '女': 'ja-JP-Chirp3-HD-Aoede',
  'M': 'ja-JP-Chirp3-HD-Puck',
  '男': 'ja-JP-Chirp3-HD-Puck'
};

function getVoice(speaker) {
  if (voiceMap[speaker]) return voiceMap[speaker];
  if (speaker.startsWith('M') || speaker.startsWith('男')) return 'ja-JP-Chirp3-HD-Puck';
  if (speaker.startsWith('F') || speaker.startsWith('女')) return 'ja-JP-Chirp3-HD-Aoede';
  return 'ja-JP-Neural2-B'; // デフォルトはナレーター
}

// 不要な記号のクレンジング ＆ （　　　）の無音マスク化
function formatAndMaskText(rawText) {
  if (!rawText) return "";
  let text = rawText;
  
  // ガイド文字削除
  text = text.replace(/（音声）/g, "");
  text = text.replace(/「/g, "");
  text = text.replace(/」/g, "");
  
  // セリフプレフィックス (M： や F：, 男：, 女：) を除去
  text = text.replace(/^[MF男女ナレーター]\s*：\s*/g, "");
  // テキストの途中にある M： や F： も除去 (例: ...ですか。M：あ、すいません...)
  text = text.replace(/([。？?！!])\s*[MF男女ナレーター]\s*：\s*/g, "$1");
  
  // （　　　）等のブランクを <break time="1.5s"/> に置換
  text = text.replace(/[（\(][　\s_]*[）\)]/g, '<break time="1.5s"/>');
  
  return text.trim();
}

async function run() {
  // ディレクトリ確認
  if (!fs.existsSync(AUDIO_DIR)) fs.mkdirSync(AUDIO_DIR, { recursive: true });
  if (!fs.existsSync(N2_MOCK3_DIR)) fs.mkdirSync(N2_MOCK3_DIR, { recursive: true });
  if (!fs.existsSync(TEMP_DIR)) fs.mkdirSync(TEMP_DIR, { recursive: true });

  // データファイル読み込みとパース
  const dataPath = path.join(__dirname, 'frontend', 'src', 'data', 'courses', 'jlpt_n2', 'mock_test_no3.js');
  if (!fs.existsSync(dataPath)) {
    console.error(`❌ データファイルが見つかりません: ${dataPath}`);
    process.exit(1);
  }

  console.log(`📖 N2 Mock 3 データをロード中...`);
  let dataStr = fs.readFileSync(dataPath, 'utf8');
  // export const n2_mock_no3_pool = [...] を eval 用に変換
  dataStr = dataStr.replace(/export const n2_mock_no3_pool\s*=\s*/, '').trim();
  if (dataStr.endsWith(';')) dataStr = dataStr.slice(0, -1);

  let pool;
  try {
    pool = eval(dataStr);
  } catch (e) {
    console.error("❌ JS Parsing Error (eval):", e);
    process.exit(1);
  }

  // LISTENING 問題のみフィルタリング
  const listeningQuestions = pool.filter(q => q.examSection === 'LISTENING');
  console.log(`🎯 聴解問題 ${listeningQuestions.length} 件を抽出しました。音声生成を開始します...\n`);

  for (let i = 0; i < listeningQuestions.length; i++) {
    const q = listeningQuestions[i];
    
    // 出力ファイル名とパス (audioPath: "n2_mock3/n2_m3_listening_task_0_1.mp3")
    const audioPathStr = q.audioPath;
    if (!audioPathStr) {
      console.warn(`⚠️ [Skip] ID: ${q.id} には audioPath が設定されていません。`);
      continue;
    }
    
    const filename = path.basename(audioPathStr);
    const outputPath = path.join(N2_MOCK3_DIR, filename);

    if (fs.existsSync(outputPath)) {
      console.log(`⏭️ [Skip] (${i+1}/${listeningQuestions.length}) ${filename} は既に存在します。`);
      continue;
    }

    if (!q.script || q.script.length === 0) {
      console.warn(`⚠️ [Warning] ID: ${q.id} に会話 script がありません。スキップします。`);
      continue;
    }

    console.log(`▶️ [Generating] (${i+1}/${listeningQuestions.length}) ID: ${q.id} -> ${filename}`);

    const ttsScript = [];
    for (const line of q.script) {
      const cleanText = formatAndMaskText(line.text);
      if (!cleanText) continue;
      
      const speakerVoice = getVoice(line.speaker);
      const isNarrator = speakerVoice.includes('Neural2');
      
      // 話速: N2のためナレーターは0.9、会話は0.95 (聞き取りやすくかつ自然なN2のテンポ)
      const speakingRate = isNarrator ? 0.9 : 0.95;

      ttsScript.push({
        speaker: line.speaker,
        voice: speakerVoice,
        text: cleanText.includes('<break') ? `<speak>${cleanText}</speak>` : cleanText,
        rate: speakingRate
      });
    }

    if (ttsScript.length === 0) {
      console.warn(`⚠️ [Warning] ID: ${q.id} の有効なスクリプトテキストが空です。スキップします。`);
      continue;
    }

    const tempFiles = [];
    try {
      // 1. 各パートの音声を TTS 生成
      for (let sIdx = 0; sIdx < ttsScript.length; sIdx++) {
        const item = ttsScript[sIdx];
        const isSsml = item.text.includes('<speak>');
        
        const requestBody = {
          input: isSsml ? { ssml: item.text } : { text: item.text },
          voice: { languageCode: 'ja-JP', name: item.voice },
          audioConfig: { audioEncoding: 'MP3', speakingRate: item.rate }
        };

        const response = await fetch(TTS_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
          const errMsg = await response.text();
          throw new Error(`Google Cloud TTS API Error (${response.status}): ${errMsg}`);
        }

        const resData = await response.json();
        const tempPath = path.join(TEMP_DIR, `temp_${q.id}_${sIdx}.mp3`);
        fs.writeFileSync(tempPath, Buffer.from(resData.audioContent, 'base64'));
        tempFiles.push(tempPath);
      }

      // 2. FFmpeg で一時音声を結合
      if (tempFiles.length === 1) {
        fs.renameSync(tempFiles[0], outputPath);
        console.log(`  ✅ [Saved] ${filename} (単一パート、直保存)`);
      } else {
        console.log(`  ✂️ 音声を結合中 (${tempFiles.length} パート)...`);
        await new Promise((resolve, reject) => {
          const command = ffmpeg();
          tempFiles.forEach(file => command.input(file));
          command
            .on('error', (err) => reject(err))
            .on('end', () => {
              // 一時ファイルの削除
              tempFiles.forEach(file => {
                try { fs.unlinkSync(file); } catch (e) {}
              });
              resolve();
            })
            .mergeToFile(outputPath, TEMP_DIR);
        });
        console.log(`  ✅ [Saved] ${filename} (結合完了)`);
      }

    } catch (err) {
      console.error(`❌ [Error] ID: ${q.id} の生成中にエラーが発生しました:`, err.message);
      // エラー時に残った一時ファイルをクリーンアップ
      tempFiles.forEach(file => {
        try { if (fs.existsSync(file)) fs.unlinkSync(file); } catch (e) {}
      });
    }
  }

  // 一時ディレクトリのクリーンアップ
  try {
    if (fs.existsSync(TEMP_DIR)) {
      const files = fs.readdirSync(TEMP_DIR);
      if (files.length === 0) {
        fs.rmdirSync(TEMP_DIR);
      }
    }
  } catch (e) {}

  console.log(`\n🎉 音声生成処理がすべて終了しました！`);
}

run();
