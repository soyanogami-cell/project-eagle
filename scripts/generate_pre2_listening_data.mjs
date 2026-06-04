import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
dotenv.config();

const API_KEY = process.env.GEMINI_TTS_API_KEY;
if (!API_KEY) {
    console.error("❌ No GEMINI_TTS_API_KEY found in .env");
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.3,
    }
});

const delay = ms => new Promise(res => setTimeout(res, ms));

const CATEGORIES = [
    {
        part: 1,
        name: "第1部: 応答文選択",
        desc: "英検準2級リスニング第1部形式。Aさんが1回発言し、それに対するBさんの適切な応答を3つの選択肢（音声のみ）から選ぶ問題。問題冊子に印刷される選択肢はなく、すべて音声で読み上げられる体裁です。",
        schema: `
{
  "questions": [
    {
      "audioText": "Excuse me, does this train stop at Green Park Station?",
      "script": [
        {"speaker": "F", "text": "Excuse me, does this train stop at Green Park Station?"}
      ],
      "options": [
        "No, you should take the local train on track 3.",
        "Yes, I will buy a ticket later.",
        "It takes about twenty minutes."
      ],
      "correct": "No, you should take the local train on track 3.",
      "explanation": "「すみません、この電車はグリーンパーク駅に停まりますか？」という質問に対し、「いいえ、3番線の普通電車に乗る必要があります。」と正しく案内している選択肢が正解です。"
    }
  ]
}`
    },
    {
        part: 2,
        name: "第2部: 会話の質問選択",
        desc: "英検準2級リスニング第2部形式。男女が2往復（計4セリフ）の対話を行い、その内容についてナレーター(N)が質問を1つ出題します。問題冊子には4つの英語の選択肢が印刷されています。",
        schema: `
{
  "questions": [
    {
      "audioText": "A: Did you clean your room, Ken? B: No, Mom. I was studying for my English exam all morning. A: Well, dinner will be ready soon. Clean it before we eat. B: OK, I'll do it right now. Question: What will Ken do before dinner?",
      "script": [
        {"speaker": "F", "text": "Did you clean your room, Ken?"},
        {"speaker": "M", "text": "No, Mom. I was studying for my English exam all morning."},
        {"speaker": "F", "text": "Well, dinner will be ready soon. Clean it before we eat."},
        {"speaker": "M", "text": "OK, I'll do it right now."},
        {"speaker": "N", "text": "Question. What will Ken do before dinner?"}
      ],
      "question": "What will Ken do before dinner?",
      "options": [
        "Study for his exam.",
        "Clean his room.",
        "Eat dinner.",
        "Help his mother cook."
      ],
      "correct": "Clean his room.",
      "explanation": "母親(F)が「夕食前に部屋を掃除しなさい」と言い、ケン(M)が「今すぐやるよ」と応じているため、「部屋を掃除する」が正解です。"
    }
  ]
}`
    },
    {
        part: 3,
        name: "第3部: 英文の質問選択",
        desc: "英検準2級リスニング第3部形式。1人のスピーカー（ナレーターN）が約30〜40語程度の短い説明文・物語文を読み上げ、その内容について質問を1つ出題します。問題冊子には4つの英語の選択肢が印刷されています。",
        schema: `
{
  "questions": [
    {
      "audioText": "Yesterday, Judy went to the library to borrow some books for her science project. She found three useful books, but she realized she forgot her library card. She had to go back home to get it before borrowing the books. Question: Why did Judy go back home?",
      "script": [
        {"speaker": "N", "text": "Yesterday, Judy went to the library to borrow some books for her science project. She found three useful books, but she realized she forgot her library card. She had to go back home to get it before borrowing the books. Question. Why did Judy go back home?"}
      ],
      "question": "Why did Judy go back home?",
      "options": [
        "To get her library card.",
        "To do her science project.",
        "To buy three books.",
        "To meet her friend."
      ],
      "correct": "To get her library card.",
      "explanation": "ジュディは図書カードを忘れたため、本を借りる前にカードを取りに家に帰らなければならなかったとあるため、「図書カードを取りに行くため」が正解です。"
    }
  ]
}`
    }
];

// 多彩なシチュエーション群
const SITUATIONS = [
    ["家庭・家事", "学校生活・クラブ活動", "デパート・買い物", "レストランでの注文", "友達との週末の予定"],
    ["旅行・空港での手続き", "病院・健康相談", "駅・電車での乗り換え", "オフィスでの業務連絡", "近所の公園・自然"],
    ["ペットの世話・動物", "図書館での相談", "趣味・習い事", "天気・季節の行事", "カフェでの雑談"],
    ["ホテルのチェックイン", "郵便局・銀行", "映画館・美術館", "道案内・迷子", "インターネット・テクノロジー"],
    ["誕生日パーティー", "新しい家具の組み立て", "ボランティア活動", "スポーツ観戦・試合", "仕事の面接・キャリア"]
];

async function generateChunk(category, chunkIndex, startNum) {
    console.log(`\n🤖 [Part ${category.part} - Chunk ${chunkIndex + 1}/5] Generating questions ${startNum} to ${startNum + 4}...`);
    
    const situations = SITUATIONS[chunkIndex];
    const prompt = `
Generate EXACTLY 5 high-quality, completely unique English listening questions for Eiken Grade Pre-2 (英検準2級レベル) Part ${category.part}.
Focus: "${category.name}" (${category.desc}).

Each of the 5 questions MUST target one of these specific situations respectively:
1. ${situations[0]}
2. ${situations[1]}
3. ${situations[2]}
4. ${situations[3]}
5. ${situations[4]}

### IMPORTANT CONSTRAINTS:
1. Use language and vocabulary perfectly suited for Eiken Grade Pre-2 (approx. 3000 words level, including intermediate vocabulary like 'expectations', 'supportive', 'delay', 'recommend', 'introduce' etc.).
2. The options MUST contain exactly one correct answer and others as highly plausible distractor options.
3. The 'correct' field MUST EXACTLY MATCH one of the strings inside 'options' array.
4. Provide a detailed, professional, and clear Japanese explanation ('explanation') for each question explaining why it is correct.
5. In the 'script' array:
   - For Part 1: Only A's spoken line is in the script. Do NOT include the options or the reply in the script (since options are separate). The speaker should be 'F' or 'M'.
   - For Part 2: Include the 4 lines of dialogue (speakers alternate between 'F' and 'M') and the 5th line as the question by speaker 'N'.
   - For Part 3: The script has exactly 1 entry with speaker 'N' containing the entire monologue and the question.
6. The 'audioText' field should represent the FULL audio read-out:
   - For Part 1: Just A's statement/question.
   - For Part 2 & 3: The script texts concatenated into a single flowing narrative (use space or triple dots '...' to separate).

Output a JSON object exactly matching this schema:
${category.schema}
`;

    try {
        const result = await model.generateContent(prompt);
        const text = result.response.text();
        const json = JSON.parse(text);
        
        if (!json.questions || json.questions.length !== 5) {
            throw new Error(`Expected 5 questions, but got ${json.questions ? json.questions.length : 0}`);
        }
        return json.questions;
    } catch (err) {
        console.error(`❌ Error in chunk generation:`, err.message);
        return null;
    }
}

async function main() {
    console.log("🚀 Starting Eiken Pre-2 Listening Question Generation (75 Questions Total)...");
    const allQuestions = [];

    for (const category of CATEGORIES) {
        console.log(`\n============================================================`);
        console.log(`📌 Starting Generation for Part ${category.part}: ${category.name}`);
        console.log(`============================================================`);
        
        let partQuestionsCount = 0;
        for (let i = 0; i < 5; i++) {
            const startNum = (category.part - 1) * 25 + partQuestionsCount + 1;
            let questions = null;
            let retry = 0;
            
            while (!questions && retry < 3) {
                if (retry > 0) {
                    console.log(`⚠️ Retrying chunk ${i + 1} for Part ${category.part} (Attempt ${retry + 1}/3)...`);
                    await delay(3000);
                }
                questions = await generateChunk(category, i, startNum);
                retry++;
            }
            
            if (questions) {
                questions.forEach((q, idx) => {
                    const qIndex = startNum + idx;
                    const idStr = String(qIndex).padStart(2, '0');
                    
                    // Format standard objects for our application
                    let formattedQ = {
                        id: `eikenpre2_mock1_l_${idStr}`,
                        examSection: "LISTENING",
                        type: "listening",
                        taskLabel: category.name,
                        audioFile: `/assets/audio/eiken_pre2_mock1/eikenpre2_mock1_l_${idStr}.mp3`,
                        image: category.part === 1
                            ? `/assets/images/eiken_pre2_mock1/eikenpre2_mock1_l_${idStr}.png`
                            : getGenericImageForSituation(SITUATIONS[i][idx]),
                        audioText: q.audioText || "",
                        script: q.script || [],
                        question: q.question || "",
                        options: q.options || [],
                        correct: q.correct || "",
                        explanation: q.explanation || ""
                    };
                    
                    allQuestions.push(formattedQ);
                    partQuestionsCount++;
                });
                console.log(`✅ Progress: Part ${category.part} has ${partQuestionsCount}/25 questions generated.`);
            } else {
                console.error(`❌ FAILED to generate chunk ${i + 1} after retries. Exiting to avoid corruption.`);
                process.exit(1);
            }
            await delay(4000); // Prevent API rate limit
        }
    }

    // Save final output
    const outputDir = path.join(process.cwd(), 'frontend', 'src', 'data', 'courses', 'eiken_pre2');
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }
    
    const outputPath = path.join(outputDir, 'mock1_listening.js');
    const fileContent = `// ============================================================
// Eiken Pre-2 Listening Comprehension Mock Data
// Perfect 75 Questions (Part 1: 25, Part 2: 25, Part 3: 25)
// Generated automatically via Gemini Pro & Advanced Agent logic
// ============================================================

export const eiken_pre2_mock1_listening = ${JSON.stringify(allQuestions, null, 4)};
`;

    fs.writeFileSync(outputPath, fileContent, 'utf8');
    console.log(`\n\n🎉 SUCCESS! Generated exactly ${allQuestions.length} Eiken Pre-2 listening questions.`);
    console.log(`💾 Saved to: ${outputPath}`);
}

function getGenericImageForSituation(situation) {
    const sit = situation.toLowerCase();
    if (sit.includes("家庭") || sit.includes("家事") || sit.includes("組み立て") || sit.includes("ペット")) {
        return "/assets/images/eiken_pre2_mock1/eikenpre2_l_generic_room.png";
    }
    if (sit.includes("買い物") || sit.includes("デパート") || sit.includes("郵便局") || sit.includes("銀行")) {
        return "/assets/images/eiken_pre2_mock1/eikenpre2_l_generic_shop.png";
    }
    if (sit.includes("レストラン") || sit.includes("注文") || sit.includes("カフェ") || sit.includes("食事")) {
        return "/assets/images/eiken_pre2_mock1/eikenpre2_l_generic_food.png";
    }
    if (sit.includes("学校") || sit.includes("クラブ") || sit.includes("図書館") || sit.includes("面接") || sit.includes("ボランティア")) {
        return "/assets/images/eiken_pre2_mock1/eikenpre2_l_generic_school.png";
    }
    if (sit.includes("旅行") || sit.includes("空港") || sit.includes("駅") || sit.includes("電車") || sit.includes("ホテル") || sit.includes("道案内")) {
        return "/assets/images/eiken_pre2_mock1/eikenpre2_l_generic_town.png";
    }
    if (sit.includes("スポーツ") || sit.includes("公園") || sit.includes("自然")) {
        return "/assets/images/eiken_pre2_mock1/eikenpre2_l_generic_sports.png";
    }
    return "/assets/images/eiken_pre2_mock1/eikenpre2_l_generic_room.png";
}

main();
