// generate_audio_v2.mjs
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

// 1. 環境変数の読み込み (.env ファイルから GOOGLE_API_KEY を取得)
dotenv.config();
const API_KEY = process.env.GOOGLE_API_KEY;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ==========================================
// 🦅 Project Eagle - N3 Audio Generator v2 (REST API版 + 全パース対応)
// ==========================================

const DATA_FILE_PATH = path.resolve(__dirname, './frontend/src/data/questions_n3_listening.js');
const OUTPUT_DIR = path.resolve(__dirname, './frontend/public/assets/audio');

async function ensureDirectoryExists(dir) {
  try {
    await fs.access(dir);
  } catch (e) {
    await fs.mkdir(dir, { recursive: true });
  }
}

async function generateAudio() {
  console.log('🚀 [Project Eagle] Starting Audio Generation Pipeline (REST API Mode)...');
  
  if (!API_KEY) {
      console.error('❌ [Error] GOOGLE_API_KEY が .env に設定されていません！');
      return;
  }

  await ensureDirectoryExists(OUTPUT_DIR);

  // 2. SyntaxError回避のための ESModule 動的ロード（一時ファイル戦略）
  const tempPath = path.resolve(__dirname, 'temp_data.mjs');
  let dataModule;
  try {
      let fileContent = await fs.readFile(DATA_FILE_PATH, 'utf8');
      fileContent = fileContent.replace(/export const /g, 'const ');
      await fs.writeFile(tempPath, fileContent + '\nexport { n3_listening };', 'utf8');
      
      dataModule = await import(`file://${tempPath}`);
  } catch (error) {
      console.error(`❌ [Error] データファイルのロード・パースに失敗しました`);
      console.error(error);
      return;
  } finally {
      try { await fs.unlink(tempPath); } catch(e) {}
  }

  const masterQuestions = dataModule.n3_listening;
  if (!masterQuestions || !Array.isArray(masterQuestions)) {
      console.error('❌ [Error] 配列 "n3_listening" が見つかりません。');
      return;
  }

  // 本問題と罠（distractors）の followUpQuestion を結合する再帰抽出エンジン
  const allQuestions = [];
  for (const q of masterQuestions) {
      allQuestions.push(q);
      if (q.distractors) {
          for (const key in q.distractors) {
              if (q.distractors[key].followUpQuestion) {
                  allQuestions.push(q.distractors[key].followUpQuestion);
              }
          }
      }
  }

  console.log(`✅ ${allQuestions.length}問（本問題＋罠問題）のデータをロードしました。抽出とTTS合成を開始します...\n`);

  // 3. 各問題のパースと音声生成
  for (const item of allQuestions) {
    if (!item.japanese || !item.audioKey || !item.id) continue;

    const outputPath = path.join(OUTPUT_DIR, `${item.audioKey}.mp3`);

    // [エコ対策] すでにファイルが存在する場合はスキップ
    try {
        await fs.access(outputPath);
        console.log(`⏭️ [Skip] ${item.audioKey}.mp3 は既に存在します。`);
        continue;
    } catch (e) { /* ファイルが無い場合は続行 */ }

    // a. 正規表現抽出（「」の中身だけを抜く）
    const match = item.japanese.match(/「(.*?)」/);
    if (!match || !match[1]) {
      console.warn(`⚠️ [Warning] ${item.id}: 「」で囲まれたセリフが見つかりません。スキップします。`);
      continue;
    }
    const textToSynthesize = match[1];

    // b. 決定論的（Deterministic）な配役ロジック
    const idMatch = item.id.match(/\d+$/);
    const lastDigit = idMatch ? parseInt(idMatch[0], 10) : 1; 

    // 偶数なら男声（Puck）、奇数なら女声（Aoede）
    const isEven = lastDigit % 2 === 0;
    const voiceName = isEven ? 'ja-JP-Chirp3-HD-Puck' : 'ja-JP-Chirp3-HD-Aoede';

    console.log(`🎙️ [Generating] ID: ${item.id} | Voice: ${voiceName}`);
    console.log(`   Text: "${textToSynthesize}"`);

    // c. Google Cloud TTS REST API へのリクエスト発射
    const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${API_KEY}`;
    const payload = {
      input: { text: textToSynthesize },
      voice: { languageCode: 'ja-JP', name: voiceName },
      audioConfig: { audioEncoding: 'MP3' },
    };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
          const errorData = await response.json();
          throw new Error(`API Error: ${response.status} - ${JSON.stringify(errorData)}`);
      }

      const data = await response.json();
      
      // Base64エンコードされた音声データをバイナリ（Buffer）に変換して保存
      const audioBuffer = Buffer.from(data.audioContent, 'base64');
      await fs.writeFile(outputPath, audioBuffer);
      
      console.log(`   ✅ [Success] Saved -> ${item.audioKey}.mp3\n`);
    } catch (error) {
      console.error(`   ❌ [API Error] ${item.id} の生成に失敗しました:`, error.message);
    }
  }

  console.log('🎉 ミッション完了！すべての音声ファイルが生成・配備されました！');
}

// 実行
generateAudio();
