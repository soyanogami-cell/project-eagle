import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import 'dotenv/config';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const AUDIO_DIR = path.join(__dirname, 'frontend', 'public', 'sounds', 'n3');
if (!fs.existsSync(AUDIO_DIR)) {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
}

const apiKey = process.env.GOOGLE_API_KEY;
if (!apiKey) {
  console.error('❌ GOOGLE_API_KEY is not set in .env');
  process.exit(1);
}

const TTS_URL = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;

const fileUrl1 = `file://${path.join(__dirname, 'frontend', 'src', 'data', 'questions_n3_syntax_1.js')}`;
const fileUrl2 = `file://${path.join(__dirname, 'frontend', 'src', 'data', 'questions_n3_syntax_2.js')}`;

(async () => {
    try {
        console.log('📦 JSデータをパースしています...');
        const module1 = await import(fileUrl1);
        const module2 = await import(fileUrl2);
        const masterQuestions = [...(module1.n3_s_1 || []), ...(module2.n3_s_2 || [])];
        
        console.log(`🤖 全 ${masterQuestions.length} 問の構文フルセンテンス音声生成を開始します... (強制上書き)`);

        for (const q of masterQuestions) {
            if (!q.hiragana) continue;

            const filename = `${q.id}_q.mp3`;
            const outputPath = path.join(AUDIO_DIR, filename);

            const sourceText = q.audio_pronunciation || q.hiragana;
            // The renderer removes spaces from Japanese TTS so it flows naturally
            const scriptText = sourceText.replace(/\s+/g, '');

            console.log(`\n▶️ 【${q.id}】の生成: "${scriptText}"`);
            
            const idMatch = q.id.match(/\d+$/);
            const idNum = idMatch ? parseInt(idMatch[0], 10) : 1;
            const isMale = idNum % 2 === 0;
            
            const voiceName = isMale ? 'ja-JP-Neural2-C' : 'ja-JP-Neural2-B';

            const requestBody = {
                input: { text: scriptText },
                voice: { languageCode: 'ja-JP', name: voiceName },
                audioConfig: { audioEncoding: 'MP3' } 
            };

            const response = await fetch(TTS_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                const errorData = await response.text();
                throw new Error(`APIエラー: ${response.status} - ${errorData}`);
            }

            const data = await response.json();
            fs.writeFileSync(outputPath, Buffer.from(data.audioContent, 'base64'));
            
            console.log(`   ✅ ${filename} の保存が完了しました！`);
        }
        
        console.log('\n🎉 すべての自動オーディオパース＆生成が完了しました！！');

    } catch (e) {
        console.error('❌ 処理中にエラーが発生しました:', e);
    }
})();
