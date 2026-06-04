import fs from 'fs';
import path from 'path';
import { GoogleGenerativeAI } from '@google/generative-ai';

// 1. .env から API キーをロード
const envPath = path.join(process.cwd(), '.env');
const envStr = fs.readFileSync(envPath, 'utf8');
const lines = envStr.split('\n');
let apiKey = '';
for (const line of lines) {
    if (line.startsWith('GOOGLE_API_KEY=')) {
        apiKey = line.split('=')[1].trim();
    }
}

if (!apiKey) {
    console.error('Error: GOOGLE_API_KEY not found in .env!');
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

const delay = (ms) => new Promise(res => setTimeout(res, ms));

async function main() {
    console.log('🚀 STARTING HIGH-QUALITY TSUNDERE SEO 100 UPGRADER');

    const targetFilePath = path.join(process.cwd(), 'frontend', 'src', 'data', 'jlpt_seo', 'seo_vocab_n3.js');
    console.log('Reading existing file:', targetFilePath);
    let rawContent = fs.readFileSync(targetFilePath, 'utf8');

    // JS オブジェクトから純粋な JSON 部分を抽出
    let jsonStr = rawContent.substring(rawContent.indexOf('{'));
    if (jsonStr.trim().endsWith('};')) {
        jsonStr = jsonStr.substring(0, jsonStr.lastIndexOf('}')) + '}';
    }
    const existingData = JSON.parse(jsonStr);
    const allKeys = Object.keys(existingData);
    console.log(`Successfully loaded ${allKeys.length} vocabulary words.`);

    // ハルカ部長のツンデレコラムがまだ入っていない語彙を特定
    const nonTsundereKeys = [];
    for (const [key, val] of Object.entries(existingData)) {
        if (!val.nuance.includes("Haruka's Voice Column") && !val.nuance.includes("ハルカ部長")) {
            nonTsundereKeys.push(key);
        }
    }
    console.log(`Found ${nonTsundereKeys.length} non-tsundere vocabulary words.`);

    // 100語を選定
    const targetKeys = nonTsundereKeys.slice(0, 100);
    console.log(`Selected 100 target words to upgrade to Tsundere quality:\n`, targetKeys.join(', '));

    const batchSize = 10;
    let successCount = 0;

    for (let i = 0; i < targetKeys.length; i += batchSize) {
        const batch = targetKeys.slice(i, i + batchSize);
        console.log(`\n--- Processing Batch ${i / batchSize + 1}/10: ${batch.join(', ')} ---`);

        // それぞれの元の語彙データを Few-Shot と一緒に API へ投げる
        const batchOriginalData = {};
        for (const key of batch) {
            batchOriginalData[key] = existingData[key];
        }

        const prompt = `You are an elite Japanese linguistics expert and a master of creative character writing.
Your task is to upgrade the following ${batchSize} vocabulary words into "Ultimate Tsun-dere Haruka-bucho (ハルカ部長) Column Version" data.

CHARACTER RULE (Haruka-bucho):
- Haruka is a tsundere department manager (ツンデレ部長). She is extremely strict, scolding, and "tsun-tsun" (cold/harsh) on the surface, but deeply caring, supportive, and "dere-dere" (soft/affectionate) underneath.
- Her advice is linguistically accurate but filled with her personality. She scolds the student for being sloppy or slow, then blushes and says she only cares because it affects the schedule (a classic tsundere excuse).
- The "nuance" MUST include "⚠️ Haruka's Voice Column: '...[English tsun-dere dialogue]...' / 【ハルカ部長のワンポイント指導】『...[Japanese tsun-dere dialogue]...』"
- The "demoQuestions" "explanation" "ja" and "en" MUST feature Haruka's dialogue scolding or advising the student based on the question context.

GOLDEN FEW-SHOT EXAMPLES:
\`\`\`json
{
  "準備": {
    "word": "準備",
    "reading": "じゅんび (junbi)",
    "meaning": "preparation",
    "level": "N3",
    "nuance": "Often used for preparing for events, tests, travel, etc. Can be used with する as a verb (準備する). ⚠️ Haruka's Voice Column: 'Listen up! Whether it's preparation for a trip or a test, waiting until the last minute is strictly NOT allowed! ...N-Not that I care if you fail or anything, okay?!' / 【ハルカ部長のワンポイント指導】『いい？旅行の準備でも、テストの準備でも、直前になって慌てるのは一番ダメなんだから！...べ、別にあんたが本番で失敗したって、私はどうでもいいんだけどね！』",
    "exampleJa": "明日の旅行の準備をしました。",
    "exampleEn": "I prepared for tomorrow's trip.",
    "demoQuestions": [
      {
        "question": "試験の_______は大変です。",
        "choices": ["準備", "授業", "運動", "勉強"],
        "answers": ["準備"],
        "explanation": {
          "ja": "「試験」には「準備」が必要です。ハルカ部長：『試験の直前に焦らないように、日頃から完璧に準備しておきなさいよね！』",
          "en": "For 'exams' (shiken), 'preparation' (junbi) is necessary. Haruka: 'Make sure you prepare perfectly every day so you don't panic right before the exam!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "残念": {
    "word": "残念",
    "reading": "ざんねん (zannen)",
    "meaning": "regrettable; too bad; disappointment",
    "level": "N3",
    "nuance": "Used to express regret, disappointment, or pity when things do not go as hoped. Can be used as a な-adjective (残念な). ⚠️ Haruka's Voice Column: 'What? You couldn't make it to the study session? T-That's really a shame... I mean, it's just unfortunate, okay?! It's not like I prepared extra tea and sweets or wanted to spend time with you or anything! Don't get the wrong idea!' / 【ハルカ部長のワンポイント指導】『え？今日の勉強会、来られないの？そ、それは残念ね...。って、ただの言葉通りの意味よ！別に、あんたのために特別なお茶や余分なお菓子を用意してたわけじゃないし、一緒にいたかったわけでもないんだから！勘違いしないでよね！』",
    "exampleJa": "パーティーに行けなくて残念です。",
    "exampleEn": "It's a shame I can't go to the party.",
    "demoQuestions": [
      {
        "question": "雨でピクニックが中止になり、とても_______だった。",
        "choices": ["嬉しい", "楽しい", "寂しい", "残念"],
        "answers": ["残念"],
        "explanation": {
          "ja": "楽しみにしていたことが中止になった際の気持ちは「残念」です。ハルカ部長：『ピクニックが中止で残念ね。でも...雨なら仕方ないじゃない。どうしてもって言うなら、私の部屋で一緒に勉強でもする？』",
          "en": "The feeling when something you were looking forward to is canceled is 'disappointment' (zannen). Haruka: 'It's a shame the picnic was canceled. But... it can't be helped if it rains. If you insist, we could study together in my room?'"
        }
      }
    ],
    "color": "#95a5a6"
  }
}
\`\`\`

Here is the original data for the ${batchSize} words to upgrade. Preserve their "word", "reading", "meaning", "level", "exampleJa", "exampleEn", "demoQuestions[0].question", "demoQuestions[0].choices", "demoQuestions[0].answers", "demoQuestions[1].question", "demoQuestions[1].choices", "demoQuestions[1].answers", and "color" completely, but UPGRADE the "nuance", "demoQuestions[0].explanation", and "demoQuestions[1].explanation" fields to Tsun-dere Haruka-bucho style:

Original JSON:
${JSON.stringify(batchOriginalData, null, 2)}

Provide the upgraded JSON object. Return ONLY valid JSON, do not include markdown or wrappers. Start with "{" and end with "}".`;

        try {
            const result = await model.generateContent(prompt);
            let text = result.response.text().trim();
            if (text.startsWith('```json')) text = text.substring(7);
            if (text.startsWith('```')) text = text.substring(3);
            if (text.endsWith('```')) text = text.substring(0, text.length - 3);
            text = text.trim();

            const upgradedBatch = JSON.parse(text);

            // マージ処理
            for (const key of Object.keys(upgradedBatch)) {
                if (existingData[key]) {
                    existingData[key] = upgradedBatch[key];
                    successCount++;
                }
            }
            console.log(`✅ Successfully upgraded batch! (${successCount}/100 words processed)`);

            // 途中経過を毎バッチ保存して安全性を確保
            const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
            fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

            await delay(3000); // 3秒待機してレート制限を回避
        } catch (e) {
            console.error(`❌ Failed to process batch at index ${i}`, e);
            console.log("Waiting 15 seconds before retrying...");
            await delay(15000);
            i -= batchSize; // 同じバッチをリトライ
        }
    }

    console.log(`\n🎉 TSUNDERE MEGA SEO UPGRADE PIPELINE COMPLETE! upgraded ${successCount} words.`);
}

main().catch(err => {
    console.error('Fatal pipeline error:', err);
});
