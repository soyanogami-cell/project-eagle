require('dotenv').config();
const fs = require('fs');
const path = require('path');
const os = require('os');
const ffmpeg = require('fluent-ffmpeg');
const ffmpegPath = require('ffmpeg-static');
const ffprobePath = require('ffprobe-static').path;

ffmpeg.setFfmpegPath(ffmpegPath);
ffmpeg.setFfprobePath(ffprobePath);

// APIキーの取得
const googleApiKey = process.env.GOOGLE_API_KEY || process.env.GOOGLE_CLOUD_TTS_API_KEY;
const geminiApiKey = process.env.GEMINI_API_KEY || process.env.REACT_APP_GEMINI_API_KEY;

if (!googleApiKey) {
  console.error("❌ GOOGLE_API_KEY または GOOGLE_CLOUD_TTS_API_KEY が .env に設定されていません！ (Cloud TTS用)");
  process.exit(1);
}
if (!geminiApiKey) {
  console.error("❌ GEMINI_API_KEY または REACT_APP_GEMINI_API_KEY が .env に設定されていません！ (Gemini TTS用)");
  process.exit(1);
}

const CLOUD_TTS_URL = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${googleApiKey}`;

const AUDIO_DIR = path.join(__dirname, 'frontend', 'public', 'assets', 'audio');
const N2_MOCK4_DIR = path.join(AUDIO_DIR, 'n2_mock4');

// 🚨 特殊文字「(メイン)」による ffprobe の SIGKILL / パースエラーを100%回避するため、
// 一時ファイルと結合処理のディレクトリを OS の標準テンポラリ (/tmp など) に逃がします
const TEMP_DIR = path.join(os.tmpdir(), 'temp_n2_mock4');

// Helper to pause execution
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// 🎙️ 配役リスト (ナレーターは Neural2-B、会話は Gemini 2.5 Pro TTS [Aoede, Puck] のハイブリッド構成)
// N: 落ち着いたナレーター声 (Neural2-B 男声) -> Cloud TTS
// M: 若々しく聞き取りやすい男声 (Puck) -> Gemini TTS
// F: ハキハキと明瞭な女声 (Aoede) -> Gemini TTS
let voiceMap = {
  'N': { type: 'cloud_tts', voice: 'ja-JP-Neural2-B', rate: 0.90 },
  'ナレーター': { type: 'cloud_tts', voice: 'ja-JP-Neural2-B', rate: 0.90 },
  'F': { type: 'gemini_tts', voice: 'Aoede', rate: 0.95 },
  '女': { type: 'gemini_tts', voice: 'Aoede', rate: 0.95 },
  'M': { type: 'gemini_tts', voice: 'Puck', rate: 0.95 },
  '男': { type: 'gemini_tts', voice: 'Puck', rate: 0.95 }
};

function getVoiceConfig(speaker) {
  if (voiceMap[speaker]) return voiceMap[speaker];
  if (speaker.startsWith('M') || speaker.startsWith('男')) return voiceMap['M'] || { type: 'gemini_tts', voice: 'Puck', rate: 0.95 };
  if (speaker.startsWith('F') || speaker.startsWith('女')) return voiceMap['F'] || { type: 'gemini_tts', voice: 'Aoede', rate: 0.95 };
  return { type: 'cloud_tts', voice: 'ja-JP-Neural2-B', rate: 0.90 }; // デフォルトはナレーター
}

// 不要な記号のクレンジング ＆ （　　　）の無音マスク化
function formatAndMaskText(rawText) {
  if (!rawText) return "";
  let text = rawText;
  
  // ガイド文字削除
  text = text.replace(/（音声）/g, "");
  text = text.replace(/「/g, "");
  text = text.replace(/」/g, "");
  
  // 🚀 (1) や (1番) などの選択肢ガイド文言を完全に除去 (音声の自然さ向上 ＆ Gemini TTSのハルシネーション防止)
  text = text.replace(/[（\(][0-9０-９a-zA-Z]+(?:番)?[）\)]/g, "");
  
  // セリフプレフィックス (M： や F：, 男：, 女：) を除去
  text = text.replace(/^[MF男女ナレーター]\s*：\s*/g, "");
  text = text.replace(/([。？?！!])\s*[MF男女ナレーター]\s*：\s*/g, "$1");
  
  // （　　　）等のブランクを <break time="1.5s"/> に置換 (SSML用)
  text = text.replace(/[（\(][　\s_]*[）\)]/g, '<break time="1.5s"/>');
  
  return text.trim();
}

/**
 * Call API with exponential backoff on 429 Rate Limits
 */
async function callTtsApiWithRetry(url, requestBody, apiType, maxRetries = 8) {
  let attempt = 0;
  while (true) {
    attempt++;
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
      });

      if (response.ok) {
        // 🚀 APIクォータ制限 (특히 Gemini無料枠のRPM制限) を回避するため、リクエスト成功直後にクールダウンウェイトを挟む
        const cooldownMs = 2500;
        await sleep(cooldownMs);
        return await response.json();
      }

      const errText = await response.text();
      const isRateLimit = response.status === 429;

      if (isRateLimit) {
        if (attempt >= maxRetries) {
          throw new Error(`${apiType} API 429 Rate Limit exceeded after ${maxRetries} attempts. Details: ${errText}`);
        }
        // Rolling 60s Quotaの回復を確実にするため、プログレッシブバックオフをより強固（15秒刻み）にする
        let delayMs = 15000 * attempt;
        if (delayMs > 60000) delayMs = 60000; // 最大60秒待機
        console.log(`⚠️  [429 Rate Limit] ${apiType} exceeded. Waiting ${Math.ceil(delayMs/1000)}s before retry (Attempt ${attempt}/${maxRetries})...`);
        await sleep(delayMs);
      } else {
        // その他のエラー
        console.error(`❌ [API Error Details] ${apiType} response:`, errText);
        if (attempt >= maxRetries) {
          throw new Error(`${apiType} API Error (${response.status}) after ${maxRetries} attempts: ${errText}`);
        }
        console.log(`⚠️  [API Error ${response.status}] ${apiType} failed. Waiting 5s before retry (Attempt ${attempt}/${maxRetries})...`);
        await sleep(5000);
      }
    } catch (err) {
      if (attempt >= maxRetries) {
        throw err;
      }
      console.log(`⚠️  [Connection Error] ${apiType} call failed: ${err.message}. Waiting 5s before retry (Attempt ${attempt}/${maxRetries})...`);
      await sleep(5000);
    }
  }
}

async function run() {
  // ディレクトリ確認・作成
  if (!fs.existsSync(AUDIO_DIR)) fs.mkdirSync(AUDIO_DIR, { recursive: true });
  if (!fs.existsSync(N2_MOCK4_DIR)) fs.mkdirSync(N2_MOCK4_DIR, { recursive: true });
  if (!fs.existsSync(TEMP_DIR)) fs.mkdirSync(TEMP_DIR, { recursive: true });

  // 🚀 Gemini TTS API のクォータ制限を診断し、枯渇時は高品質な Google Cloud TTS (Chirp3-HD) に自動フォールバック
  let useCloudFallback = false;
  console.log("🔍 Gemini TTS API の利用可能性を診断中...");
  try {
    const testUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${geminiApiKey}`;
    const testRes = await fetch(testUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: "テスト" }] }],
        generationConfig: { responseModalities: ["AUDIO"] }
      })
    });
    
    if (!testRes.ok) {
      console.log(`⚠️  Gemini API テスト失敗 (Status: ${testRes.status})。1日の無料枠上限（100回）またはキー制限に達しています。`);
      useCloudFallback = true;
    } else {
      console.log("✅ Gemini TTS API は正常に利用可能です。Gemini高音質モードで生成を開始します。");
    }
  } catch (e) {
    console.log("⚠️  Gemini API への接続に失敗しました。Cloud TTS フォールバックを使用します:", e.message);
    useCloudFallback = true;
  }
  
  if (useCloudFallback) {
    console.log("🚀 [Fallback Mode] Google Cloud TTS (Chirp3-HD) への話者マッピング自動切り替えを適用します。");
    // 配役マップを Google Cloud TTS の高品質 Chirp3 音声に動的切り替え
    voiceMap['F'] = { type: 'cloud_tts', voice: 'ja-JP-Chirp3-HD-Aoede', rate: 0.95 };
    voiceMap['女'] = { type: 'cloud_tts', voice: 'ja-JP-Chirp3-HD-Aoede', rate: 0.95 };
    voiceMap['M'] = { type: 'cloud_tts', voice: 'ja-JP-Chirp3-HD-Puck', rate: 0.95 };
    voiceMap['男'] = { type: 'cloud_tts', voice: 'ja-JP-Chirp3-HD-Puck', rate: 0.95 };
  }

  // データファイル読み込みとパース
  const dataPath = path.join(__dirname, 'frontend', 'src', 'data', 'courses', 'jlpt_n2', 'mock_test_no4.js');
  if (!fs.existsSync(dataPath)) {
    console.error(`❌ データファイルが見つかりません: ${dataPath}`);
    process.exit(1);
  }

  console.log(`📖 N2 Mock 4 データをロード中...`);
  let dataStr = fs.readFileSync(dataPath, 'utf8');
  
  // export const n2_mock_no4_pool = [...] を eval 用に変換
  dataStr = dataStr.replace(/export const n2_mock_no4_pool\s*=\s*/, '').trim();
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
  console.log(`Target: 聴解問題 ${listeningQuestions.length} 件を抽出しました。音声生成を開始します...\n`);

  for (let i = 0; i < listeningQuestions.length; i++) {
    const q = listeningQuestions[i];
    
    // 出力ファイル名とパス (audioPath: "n2_mock4/n2_m4_listening_task_0_1.mp3")
    const audioPathStr = q.audioPath;
    if (!audioPathStr) {
      console.warn(`⚠️ [Skip] ID: ${q.id} には audioPath が設定されていません。`);
      continue;
    }
    
    const filename = path.basename(audioPathStr);
    const outputPath = path.join(N2_MOCK4_DIR, filename);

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
      
      const config = getVoiceConfig(line.speaker);
      ttsScript.push({
        speaker: line.speaker,
        config: config,
        text: cleanText
      });
    }

    if (ttsScript.length === 0) {
      console.warn(`⚠️ [Warning] ID: ${q.id} の有効なスクリプトテキストが空です。スキップします。`);
      continue;
    }

    let selectedModel = 'gemini-2.5-pro-preview-tts';
    let questionGeneratedSuccessfully = false;
    let tempFiles = [];

    try {
      while (!questionGeneratedSuccessfully) {
        tempFiles = []; // 各試行で一時ファイルリストをリセット
        try {
          // 1. 各パートの音声を TTS 生成
          for (let sIdx = 0; sIdx < ttsScript.length; sIdx++) {
            const item = ttsScript[sIdx];
            const tempPath = path.join(TEMP_DIR, `temp_${q.id}_${sIdx}.mp3`);
            const isSsml = item.text.includes('<break');

            if (item.config.type === 'cloud_tts') {
              // Google Cloud TTS の呼び出し (Neural2 用)
              const requestBody = {
                input: isSsml ? { ssml: `<speak>${item.text}</speak>` } : { text: item.text },
                voice: { languageCode: 'ja-JP', name: item.config.voice },
                audioConfig: { audioEncoding: 'MP3', speakingRate: item.config.rate }
              };

              const resData = await callTtsApiWithRetry(CLOUD_TTS_URL, requestBody, 'Cloud TTS');
              fs.writeFileSync(tempPath, Buffer.from(resData.audioContent, 'base64'));
              tempFiles.push(tempPath);
            } else {
              // Gemini TTS の呼び出し (会話用)
              const textToSend = isSsml ? `<speak>${item.text}</speak>` : item.text;
              const requestBody = {
                contents: [{
                  parts: [{
                    text: textToSend
                  }]
                }],
                generationConfig: {
                  responseModalities: ["AUDIO"],
                  speechConfig: {
                    voiceConfig: {
                      prebuiltVoiceConfig: {
                        voiceName: item.config.voice
                      }
                    }
                  }
                },
                safetySettings: [
                  {
                    category: "HARM_CATEGORY_HARASSMENT",
                    threshold: "BLOCK_NONE"
                  },
                  {
                    category: "HARM_CATEGORY_HATE_SPEECH",
                    threshold: "BLOCK_NONE"
                  },
                  {
                    category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
                    threshold: "BLOCK_NONE"
                  },
                  {
                    category: "HARM_CATEGORY_DANGEROUS_CONTENT",
                    threshold: "BLOCK_NONE"
                  }
                ]
              };

              // 選択された同一モデルで全ダイアログパートを生成
              const ttsUrl = `https://generativelanguage.googleapis.com/v1beta/models/${selectedModel}:generateContent?key=${geminiApiKey}`;
              
              let resData;
              try {
                const isPro = selectedModel === 'gemini-2.5-pro-preview-tts';
                resData = await callTtsApiWithRetry(ttsUrl, requestBody, isPro ? 'Gemini Pro TTS' : 'Gemini 2.5 Flash TTS', isPro ? 2 : 8);
              } catch (apiErr) {
                // もし Pro モデルでの生成中に Quota 等で失敗した場合、同じ会話内でモデルが混ざるのを防ぐため、
                // 生成中の一時ファイルを全て削除し、モデルを Flash に切り替えて【問題の最初から】完全に再生成する
                if (selectedModel === 'gemini-2.5-pro-preview-tts') {
                  console.log(`⚠️  [Model Switch Action] Gemini Pro failed for ID: ${q.id}. Restarting the ENTIRE question from scratch using Gemini 2.5 Flash TTS to keep voice models consistent...`);
                  selectedModel = 'gemini-2.5-flash-preview-tts';
                  
                  // 作成済みの本設問の一時ファイルをクリーンアップ
                  tempFiles.forEach(file => {
                    try { if (fs.existsSync(file)) fs.unlinkSync(file); } catch (e) {}
                  });
                  
                  throw new Error('TRIGGER_MODEL_SWITCH');
                } else {
                  throw apiErr;
                }
              }
              
              const audioPart = resData.candidates?.[0]?.content?.parts?.find(p => p.inlineData && p.inlineData.mimeType.startsWith('audio/'));
              if (!audioPart) {
                throw new Error(`Gemini TTS response did not contain audio part. Response: ${JSON.stringify(resData)}`);
              }

              const base64Data = audioPart.inlineData.data;
              const tempPcmPath = path.join(TEMP_DIR, `temp_${q.id}_${sIdx}.pcm`);
              
              // 一旦 RAW PCM として書き出す
              fs.writeFileSync(tempPcmPath, Buffer.from(base64Data, 'base64'));

              // FFmpeg を使って 44.1kHz, 2ch MP3 に超クリーン変換
              await new Promise((resolve, reject) => {
                ffmpeg(tempPcmPath)
                  .inputFormat('s16le')
                  .inputOptions(['-ar 24000', '-ac 1'])
                  .audioCodec('libmp3lame')
                  .audioFrequency(44100)
                  .audioChannels(2)
                  .on('error', (err) => reject(err))
                  .on('end', () => resolve())
                  .save(tempPath);
              });

              // 一時PCMファイルを削除
              try { fs.unlinkSync(tempPcmPath); } catch (e) {}
              tempFiles.push(tempPath);
            }
          }
          
          // 全パートが無事に同じモデルで生成完了した
          questionGeneratedSuccessfully = true;

        } catch (loopErr) {
          if (loopErr.message === 'TRIGGER_MODEL_SWITCH') {
            continue; // whileループの先頭に戻り、Flashモデルで最初から生成し直す
          } else {
            throw loopErr; // 致命的エラーは外側の catch へ
          }
        }
      }

      // 完成品の結合MP3の書き出し
      const tempMergedPath = path.join(TEMP_DIR, `merged_${filename}`);

      // 2. FFmpeg で一時音声を結合
      if (tempFiles.length === 1) {
        fs.copyFileSync(tempFiles[0], outputPath);
        try { fs.unlinkSync(tempFiles[0]); } catch (e) {}
        console.log(`  ✅ [Saved] ${filename} (単一パート、直コピー保存)`);
      } else {
        console.log(`  ✂️ 音声を結合中 (${tempFiles.length} パート)...`);
        await new Promise((resolve, reject) => {
          const command = ffmpeg();
          tempFiles.forEach(file => command.input(file));
          
          // 強制再エンコード結合
          command
             .audioCodec('libmp3lame')
             .audioFrequency(44100)
             .audioChannels(2)
             .on('error', (err) => reject(err))
             .on('end', () => {
                // 一時ファイルの削除
                tempFiles.forEach(file => {
                  try { fs.unlinkSync(file); } catch (e) {}
                });
                resolve();
             })
             .mergeToFile(tempMergedPath, TEMP_DIR);
        });

        // コピー
        fs.copyFileSync(tempMergedPath, outputPath);
        try { fs.unlinkSync(tempMergedPath); } catch (e) {}
        console.log(`  ✅ [Saved] ${filename} (再エンコード結合完了)`);
      }

      // 🚀 設問が正常に完了した後に、APIクォータの回復を促すために長めのクールダウン（3.5秒）を挟む
      const questionCooldownMs = 3500;
      await sleep(questionCooldownMs);

    } catch (err) {
      console.error(`❌ [Error] ID: ${q.id} の生成中に致命的なエラーが発生しました:`, err.message);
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
      files.forEach(f => {
         try { fs.unlinkSync(path.join(TEMP_DIR, f)); } catch (e) {}
      });
      fs.rmdirSync(TEMP_DIR);
    }
  } catch (e) {}

  console.log(`\n🎉 音声生成処理がすべて終了しました！`);
}

run();
