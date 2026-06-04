import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// ES Modules での __dirname の再現
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// パスの指定
const customQuickPath = path.join(__dirname, '../src/data/courses/jlpt_n2/listening_quick_response_custom.js');
const customOverviewPath = path.join(__dirname, '../src/data/courses/jlpt_n2/listening_overview_custom.js');
const mockTestPath = path.join(__dirname, '../src/data/courses/jlpt_n2/mock_test_no4.js');

// 記号やルビ括弧を除去するヘルパー
function cleanText(text) {
  if (!text) return "";
  return text
    .replace(/\([^\)]+\)/g, '') // 半角括弧ルビ (せんじつ) などの除去
    .replace(/（[^）]+）/g, '') // 全角括弧ルビの除去
    .replace(/[\[\]]/g, '')     // [部長] などの括弧の除去
    .trim();
}

async function run() {
  console.log("=== STARTING CUSTOM DATA MIGRATION SCRIPTS ===");

  // 1. カスタムデータの読み込み
  const quickDataFile = fs.readFileSync(customQuickPath, 'utf8');
  const overviewDataFile = fs.readFileSync(customOverviewPath, 'utf8');

  // eval でデータをメモリ上にロード
  const quickDataClean = quickDataFile.replace(/export const listeningQuickResponseData\s*=\s*/, '').trim().replace(/;$/, '');
  const overviewDataClean = overviewDataFile.replace(/export const listeningOverviewData\s*=\s*/, '').trim().replace(/;$/, '');

  const quickPool = eval(`(${quickDataClean})`);
  const overviewPool = eval(`(${overviewDataClean})`);

  console.log(`Loaded custom pools: Quick(${quickPool.length}), Overview(${overviewPool.length})`);

  // 2. 模擬試験 No.4 データの読み込み
  let mockTestFile = fs.readFileSync(mockTestPath, 'utf8');
  const mockTestClean = mockTestFile.replace(/export const n2_mock_no4_pool\s*=\s*/, '').trim().replace(/;$/, '');
  const mockPool = eval(`(${mockTestClean})`);

  console.log(`Loaded Mock Test No.4 pool: Total ${mockPool.length} questions`);

  // 3. 置換マッピングの作成
  const quickMap = new Map();
  quickPool.forEach(q => quickMap.set(q.id, q));

  const overviewMap = new Map();
  overviewPool.forEach(q => overviewMap.set(q.id, q));

  // 置換対象のIDマッピング
  const replyMapping = {
    "n2_m4_listening_reply_0_1": "n2_listen_quick_custom_001",
    "n2_m4_listening_reply_0_2": "n2_listen_quick_custom_002",
    "n2_m4_listening_reply_0_3": "n2_listen_quick_custom_003",
    "n2_m4_listening_reply_0_4": "n2_listen_quick_custom_004",
    "n2_m4_listening_reply_0_5": "n2_listen_quick_custom_005",
    "n2_m4_listening_reply_0_10": "n2_listen_quick_custom_007", // 006 は不自然な日本語のためスキップ
    "n2_m4_listening_reply_0_11": "n2_listen_quick_custom_008"
  };

  const integrateMapping = {
    "n2_m4_listening_integrate_0_1": "n2_listen_overview_custom_01",
    "n2_m4_listening_integrate_0_2": "n2_listen_overview_custom_02",
    "n2_m4_listening_integrate_0_3": "n2_listen_overview_custom_03",
    "n2_m4_listening_integrate_0_4": "n2_listen_overview_custom_004",
    "n2_m4_listening_integrate_0_5": "n2_listen_overview_custom_005"
  };

  // モノローグ話者の性別バランス (奇数: 女性 F, 偶数: 男性 M)
  const overviewGenders = {
    "n2_listen_overview_custom_01": "F",
    "n2_listen_overview_custom_02": "M",
    "n2_listen_overview_custom_03": "F",
    "n2_listen_overview_custom_004": "M",
    "n2_listen_overview_custom_005": "F"
  };

  // 4. 置換の適用
  const updatedPool = mockPool.map(q => {
    // A. 即時応答の置換
    if (replyMapping[q.id]) {
      const sourceId = replyMapping[q.id];
      const src = quickMap.get(sourceId);
      if (!src) {
        console.error(`❌ Source not found: ${sourceId}`);
        return q;
      }

      console.log(`🔄 Replacing ${q.id} with ${sourceId}`);

      // 問いの話者と性別の決定
      const firstLine = src.script[0];
      const isFemalePrompt = firstLine.speaker.includes("女");
      const promptSpeaker = isFemalePrompt ? "F" : "M";
      const replySpeaker = isFemalePrompt ? "M" : "F";

      // script の再構築
      const newScript = [
        {
          "speaker": "N",
          "text": `${isFemalePrompt ? "女の人が話しています。" : "男の人が話しています。"}`
        },
        {
          "speaker": promptSpeaker,
          "text": cleanText(firstLine.text)
        }
      ];

      // 選択肢の追加 (1〜3)
      for (let choiceIdx = 1; choiceIdx <= 3; choiceIdx++) {
        newScript.push({
          "speaker": "N",
          "text": `${choiceIdx}`
        });
        const choiceLine = src.script.find(s => s.speaker === `${choiceIdx}番`);
        newScript.push({
          "speaker": replySpeaker,
          "text": cleanText(choiceLine ? choiceLine.text : src.script[choiceIdx].text)
        });
      }

      // TTS 用の結合テキストの作成
      const ttsText = newScript.map(s => {
        if (s.speaker === "N") {
          return s.text.match(/^\d$/) ? `${s.text}番` : s.text;
        }
        return s.text;
      }).join("。");

      // 英語の解説と日本語解説の構築
      const jaExplanation = `問いの会話に対し、最も適切な応答を選択する問題です。\n正答は ${src.answer} 番です。`;

      return {
        ...q,
        "choices": ["1", "2", "3"],
        "answers": [src.answer],
        "script": newScript,
        "tts": ttsText,
        "audioText": "（前文と同じ）",
        "explanation": {
          "en": src.explanation || "",
          "ja": jaExplanation
        }
      };
    }

    // B. 統合理解の置換
    if (integrateMapping[q.id]) {
      const sourceId = integrateMapping[q.id];
      const src = overviewMap.get(sourceId);
      if (!src) {
        console.error(`❌ Source not found: ${sourceId}`);
        return q;
      }

      console.log(`🔄 Replacing ${q.id} with ${sourceId}`);

      const monologSpeaker = overviewGenders[sourceId] || "F";
      const monologText = src.script.find(s => s.speaker === "話者")?.text || src.script[0].text;
      const questionText = src.script.find(s => s.speaker === "質問")?.text || "話者が最も伝えたいことは何ですか。";

      // 選択肢テキストの抽出
      const rawChoices = [];
      for (let choiceIdx = 1; choiceIdx <= 4; choiceIdx++) {
        const choiceLine = src.script.find(s => s.speaker === `${choiceIdx}番`);
        rawChoices.push(cleanText(choiceLine ? choiceLine.text : ""));
      }

      // 選択肢の画面表示テキストの整形 ("1. ○○", "2. ○○" ...)
      const formattedChoices = rawChoices.map((c, idx) => `${idx + 1}. ${c}`);
      const answerText = formattedChoices[parseInt(src.answer) - 1];

      // script の再構築
      const newScript = [
        {
          "speaker": "N",
          "text": "概要理解の問題です。まず話を聞いてください。それから、質問を聞いて、１から４の中から、最もよいものを一つ選んでください。"
        },
        {
          "speaker": monologSpeaker,
          "text": cleanText(monologText)
        },
        {
          "speaker": "N",
          "text": `質問：${cleanText(questionText)}`
        }
      ];

      // 選択肢の音声発話の追加
      for (let choiceIdx = 1; choiceIdx <= 4; choiceIdx++) {
        newScript.push({
          "speaker": "N",
          "text": `${choiceIdx}番`
        });
        newScript.push({
          "speaker": "N",
          "text": rawChoices[choiceIdx - 1]
        });
      }

      // TTS 用テキスト
      const ttsText = [
        "概要理解の問題です。まず話を聞いてください。それから、質問を聞いて、１から４の中から、最もよいものを一つ選んでください。",
        cleanText(monologText),
        `質問：${cleanText(questionText)}`,
        rawChoices.map((c, idx) => `${idx + 1}番。${c}`).join("。")
      ].join("。");

      const jaExplanation = `モノローグの内容を聞き取り、質問に最も適した選択肢を選ぶ問題です。\n正答は ${src.answer} 番「${rawChoices[parseInt(src.answer) - 1]}」です。`;

      return {
        ...q,
        "choices": formattedChoices,
        "answers": [answerText],
        "script": newScript,
        "tts": ttsText,
        "audioText": "（前文と同じ）",
        "explanation": {
          "en": src.explanation || "",
          "ja": jaExplanation
        }
      };
    }

    return q;
  });

  // 5. 新しいデータを文字列に変換してファイルへ書き戻し
  const newFileContent = `// Auto-generated — JLPT N2 Mock Exam No.4 (Total: 107 Questions)\nexport const n2_mock_no4_pool = ${JSON.stringify(updatedPool, null, 4)};\n`;
  fs.writeFileSync(mockTestPath, newFileContent, 'utf8');

  console.log("✅ SUCCESS: Mock Test No.4 data updated successfully!");
}

run().catch(err => {
  console.error("❌ Fatal Error in migration script:", err);
});
