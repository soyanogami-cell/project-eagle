// Regenerate audio for N2 Kanji sentences that were modified during QA.
// Matches EXACTLY the original generate_n2_kanji_audio.mjs format:
//   - Voice: ja-JP-Neural2-B (Female even) / ja-JP-Neural2-C (Male odd) — alternating by index
//   - Content: <speak>{hiragana}。<break time="0.8s"/>{sentence}</speak>
//   - Speed: 0.95

require('dotenv').config();
const fs = require('fs');
const path = require('path');

const AUDIO_DIR = path.join(__dirname, 'frontend', 'public', 'assets', 'audio');

// Original voice array (same as generate_n2_kanji_audio.mjs)
const voices = [
  'ja-JP-Neural2-B', // Female (Clear Narrator) — even index
  'ja-JP-Neural2-C'  // Male (Clear Narrator)  — odd index
];

// Items to regenerate, with their ORIGINAL index in the full 400-item array
// (n2_kanji_vol1 [0..99], vol2 [100..199], vol3 [200..299], vol4 [300..399])
// IDs are 1-based in naming but 0-based in the array:
//   n2_k_079 → index 78  → 78 % 2 = 0 → Neural2-B (Female)
//   n2_k_248 → index 247 → 247 % 2 = 1 → Neural2-C (Male)
//   n2_k_249 → index 248 → 248 % 2 = 0 → Neural2-B (Female)
const fixedQuestions = [
  {
    id: 'n2_k_079',
    hiragana: 'ゆたかな',
    sentence: '豊かな自然に囲まれて暮らす。',
    originalIndex: 78,  // 0-based index in full 400-item array
  },
  {
    id: 'n2_k_248',
    hiragana: 'けんり',
    sentence: '消費者は商品を返品する権利がある。',
    originalIndex: 247,
  },
  {
    id: 'n2_k_249',
    hiragana: 'ぎむ',
    sentence: '納税は国民の義務である。',
    originalIndex: 248,
  },
];

async function regenerate() {
  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) { console.error('❌ Missing GOOGLE_API_KEY'); return; }

  const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;

  console.log('\n=== N2 Kanji 修正音声リジェネレーター (オリジナル形式) ===');
  console.log('Voice: Neural2-B / Neural2-C 交互 (0.95倍速)');
  console.log(`対象: ${fixedQuestions.length} 問 × 2 モード = ${fixedQuestions.length * 2} ファイル\n`);

  for (const q of fixedQuestions) {
    const voiceName = voices[q.originalIndex % 2];
    const gender = q.originalIndex % 2 === 0 ? '女性 (Neural2-B)' : '男性 (Neural2-C)';

    // Same SSML format as original: hiragana + break + sentence
    const ssml = `<speak>${q.hiragana}。<break time="0.8s"/>${q.sentence}</speak>`;

    console.log(`▶️ 【${q.id}】index=${q.originalIndex} → ${gender}`);
    console.log(`   SSML: ${ssml}`);

    for (const suffix of ['reading', 'meaning']) {
      const filename = `voice_${q.id}_${suffix}.mp3`;
      const outputPath = path.join(AUDIO_DIR, filename);

      // Force overwrite
      if (fs.existsSync(outputPath)) {
        fs.unlinkSync(outputPath);
        console.log(`   🗑️  ${filename} を削除`);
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
          const err = await response.text();
          throw new Error(`API ${response.status}: ${err}`);
        }

        const data = await response.json();
        fs.writeFileSync(outputPath, Buffer.from(data.audioContent, 'base64'));
        console.log(`   ✅ ${filename} 完了`);

        // Throttle (same as original: 150ms)
        await new Promise(r => setTimeout(r, 150));
      } catch (e) {
        console.error(`   ❌ ${filename} エラー:`, e.message);
      }
    }
    console.log();
  }

  console.log('🎉 修正音声の再生成が完了しました！');
}

regenerate();
