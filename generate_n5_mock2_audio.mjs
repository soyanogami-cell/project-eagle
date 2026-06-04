// generate_n5_mock2_audio.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import 'dotenv/config';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const AUDIO_DIR = path.join(__dirname, 'frontend', 'public', 'assets', 'audio', 'n5_mock2');

if (!fs.existsSync(AUDIO_DIR)) fs.mkdirSync(AUDIO_DIR, { recursive: true });

const apiKey = process.env.GOOGLE_API_KEY;
if (!apiKey) {
  console.error('❌ GOOGLE_API_KEY is not set in .env');
  process.exit(1);
}

const TTS_URL = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;

// 🎙️ 配役リスト（ハイブリッド構成）
// ナレーター -> ja-JP-Neural2-B
// 会話 -> Gemini 3.1 Flash TTS プレビュー相当 (ja-JP-Chirp3-HD-Aoede/Puck)
const voiceMap = {
  'ナレーター': 'ja-JP-Neural2-B',
  '女の人': 'ja-JP-Chirp3-HD-Aoede',
  '女の先生': 'ja-JP-Chirp3-HD-Aoede',
  '女の学生': 'ja-JP-Chirp3-HD-Aoede',
  '男の人': 'ja-JP-Chirp3-HD-Puck',
  '男の先生': 'ja-JP-Chirp3-HD-Puck',
  '男の学生': 'ja-JP-Chirp3-HD-Puck',
  '男の子': 'ja-JP-Chirp3-HD-Puck',
};

function getVoiceName(speaker) {
  return voiceMap[speaker] || 'ja-JP-Neural2-B';
}

function formatAndMaskText(rawText) {
  if (!rawText) return "";
  let text = rawText;
  
  // ガイド文字削除
  text = text.replace(/（音声）/g, "");
  text = text.replace(/「/g, "");
  text = text.replace(/」/g, "");
  
  // （　　　）等のブランクを <break time="1.5s"/> に置換
  text = text.replace(/[（\(][　\s_]*[）\)]/g, '<break time="1.5s"/>');
  
  return text.trim();
}

const dataPath = path.join(__dirname, 'frontend', 'src', 'data', 'courses', 'jlpt_n5', 'mock2_listening.js');
const fileUrl = `file://${dataPath}`;

(async () => {
  try {
    console.log('📦 N5 Mock 2 Listening データをインポート中...');
    const module = await import(fileUrl);
    const questions = module.n5_mock2_listening;

    console.log(`🤖 全 ${questions.length} 問のスマート音声生成（FFmpeg不要・Buffer結合モード）を開始します...`);

    for (const q of questions) {
      const filename = `${q.id}.mp3`;
      const outputPath = path.join(AUDIO_DIR, filename);

      console.log(`\n▶️ 【${q.id}】の生成を開始します...`);

      if (fs.existsSync(outputPath)) {
        console.log(`⏩ ${filename} は既に存在するためスキップします。`);
        continue;
      }

      // 🎬 TTS台本の構築
      const ttsScript = [];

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

      let audioBuffers = [];
      let success = true;

      try {
        for (let i = 0; i < ttsScript.length; i++) {
          const line = ttsScript[i];
          const voiceName = getVoiceName(line.speaker);
          console.log(`  🎙️ 録音中 (${i+1}/${ttsScript.length}): ${line.speaker} 役 (${voiceName})`);

          const requestBody = {
            input: { ssml: line.text },
            voice: { languageCode: 'ja-JP', name: voiceName },
            audioConfig: { audioEncoding: 'MP3', speakingRate: line.rate },
          };

          const response = await fetch(TTS_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(requestBody)
          });

          if (!response.ok) {
            const errorMsg = await response.text();
            throw new Error(`APIエラー: ${response.status} - ${errorMsg}`);
          }

          const data = await response.json();
          const partBuffer = Buffer.from(data.audioContent, 'base64');
          audioBuffers.push(partBuffer);
        }

        if (success && audioBuffers.length > 0) {
          console.log(`  💾 音声パーツを結合して保存中... (${q.id}.mp3)`);
          const finalBuffer = Buffer.concat(audioBuffers);
          fs.writeFileSync(outputPath, finalBuffer);
          console.log(`  ✅ ${filename} の保存が完了しました！`);
        }

      } catch (error) {
        console.error(`❌ ${q.id} の生成中にエラー:`, error.message);
      }
    }

    console.log('\n🎉 N5 Mock 2 リスニング音声ファイルの生成がすべて完了しました！！');

  } catch (e) {
    console.error('❌ 処理中にエラーが発生しました:', e);
  }
})();
