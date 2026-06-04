import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { n3_grammar_v2 } from './frontend/src/data/questions_n3_grammar_v2.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const AUDIO_DIR = path.join(__dirname, 'frontend', 'public', 'assets', 'audio', 'n3_grammar_v2');

async function generateSingleAudio(id, text, type, apiKey) {
  const filename = `${id}_${type}.mp3`;
  const outputPath = path.join(AUDIO_DIR, filename);

  if (fs.existsSync(outputPath)) {
    console.log(`⏩ ${filename} は既に存在するためスキップします。`);
    return;
  }

  const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;
  const isSsml = text.includes('<speak>');
  
  const requestBody = {
    input: isSsml ? { ssml: text } : { text: text },
    // ナレーターに近い、落ち着いた日本男性音声
    voice: { languageCode: 'ja-JP', name: 'ja-JP-Neural2-B' }, 
    audioConfig: { audioEncoding: 'MP3', speakingRate: 0.9 }, 
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errBody = await response.text();
      throw new Error(`APIエラー: ${response.status} - ${errBody}`);
    }

    const data = await response.json();
    if (!data.audioContent) {
      throw new Error(`音声データがありません: ${JSON.stringify(data)}`);
    }
    fs.writeFileSync(outputPath, Buffer.from(data.audioContent, 'base64'));
    console.log(`  ✅ ${filename} の保存が完了しました！`);
  } catch (error) {
    console.error(`❌ ${filename} の生成中にエラー:`, error.message);
  }
}

function processFurigana(text) {
  // 半角カッコで囲まれたルビ（例：「新(しん)」の「(しん)」）を削除
  return text.replace(/\([^)]+\)/g, '');
}

async function processQuestion(q, apiKey) {
  console.log(`\n▶️ 【${q.id}】の処理を開始します...`);

  // 1. ルビ除去
  let cleanText = processFurigana(q.japanese);

  // 2. 出題用 (_q.mp3): SSML break
  // 問題文の（　　　）等の全角・半角スペースの入る全角カッコをブレイクに置換
  let qText = cleanText.replace(/（[　\s]*）/g, '<break time="1s"/>');
  qText = `<speak>${qText}</speak>`;
  await generateSingleAudio(q.id, qText, "q", apiKey);

  // 3. 答え合わせ用 (_a.mp3): 正解埋め込み
  let aText = cleanText.replace(/（[　\s]*）/g, q.correct);
  aText = `<speak>${aText}</speak>`; 
  await generateSingleAudio(q.id, aText, "a", apiKey);

  // 4. 再帰的パース (リカバリー問題)
  if (q.distractors) {
    for (const key in q.distractors) {
      if (q.distractors[key].followUpQuestion) {
        await processQuestion(q.distractors[key].followUpQuestion, apiKey);
      }
    }
  }
}

async function start() {
  if (!fs.existsSync(AUDIO_DIR)) fs.mkdirSync(AUDIO_DIR, { recursive: true });

  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    console.error("❌ GOOGLE_API_KEYが設定されていません。環境変数をご確認ください。");
    return;
  }

  console.log(`🤖 全 ${n3_grammar_v2.length} 問（＋リカバリー問題）の音声量産を開始します...`);
  
  for (const q of n3_grammar_v2) {
    await processQuestion(q, apiKey);
  }

  console.log('\n🎉 すべての音声の量産が完了しました！！');
}

start();
