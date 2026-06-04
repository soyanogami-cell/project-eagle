import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import 'dotenv/config';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const AUDIO_DIR = path.join(__dirname, 'frontend', 'public', 'assets', 'audio');
if (!fs.existsSync(AUDIO_DIR)) {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
}

const apiKey = process.env.GOOGLE_API_KEY;
if (!apiKey) {
  console.error('❌ GOOGLE_API_KEY is not set in .env');
  process.exit(1);
}

const TTS_URL = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;

// フロントエンドのJSデータを直接ダイナミックインポート
const dataPath = path.join(__dirname, 'frontend', 'src', 'data', 'questions_n3_listening.js');
const fileUrl = `file://${dataPath}`;

(async () => {
    try {
        console.log('📦 JSデータをパースしています...');
        const module = await import(fileUrl);
        
        // 取得する配列データ（配列の中に本問題と罠問題が含まれる場合があるが、一旦ルート配列を回す）
        // 罠のフォローアップ問題(followUpQuestion)に音声がある場合はそれも再帰的に取り出す必要があるかチェック
        const masterQuestions = module.n3_listening;
        
        // 抽出用リスト（本問題＋Follow-up問題）
        const queue = [];

        for (const q of masterQuestions) {
            queue.push(q);
            // 罠問題の中の followUpQuestion にも音声キーがあれば抽出
            if (q.distractors) {
                for (const key in q.distractors) {
                    if (q.distractors[key].followUpQuestion) {
                        queue.push(q.distractors[key].followUpQuestion);
                    }
                }
            }
        }

        console.log(`🤖 全 ${queue.length} 問（本問題＋リカバリー問題）の解析・生成を開始します...`);

        for (const q of queue) {
            // リスニング問題形式のみ処理（念のため audioKey があるかどうかの確認）
            if (!q.audioKey || !q.japanese) continue;

            console.log(`\n▶️ 【${q.id}】の解析と生成を開始します...`);
            
            // 🔧 調整提案2 適用: 決定論的話者割り当て (IDの末尾数字: 偶数=男、奇数=女)
            const idMatch = q.id.match(/\d+$/);
            const idNum = idMatch ? parseInt(idMatch[0], 10) : 1;
            const isMale = idNum % 2 === 0;
            
            // 🔧 調整提案1 適用: 最高峰のJourneyモデルを利用
            const voiceName = isMale ? 'ja-JP-Journey-D' : 'ja-JP-Journey-F';
            const speakerGenderLabel = isMale ? '男性 (Journey-D)' : '女性 (Journey-F)';

            // セリフのパース: （音声）「〜〜〜」 からカッコの中身を抽出
            const scriptMatch = q.japanese.match(/「(.+?)」/s);
            if (!scriptMatch) {
                console.log(`⚠️ ${q.id}: セリフ（「」）が見つからないためスキップします。`);
                continue;
            }
            const scriptText = scriptMatch[1].trim();

            const filename = `${q.audioKey}.mp3`;
            const outputPath = path.join(AUDIO_DIR, filename);

            if (fs.existsSync(outputPath)) {
                console.log(`⏩ ${filename} は既に存在するためスキップします。`);
                continue;
            }

            console.log(`   🗣️ セリフ: "${scriptText}"`);
            console.log(`   🎙️ 話者: ${speakerGenderLabel}`);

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
