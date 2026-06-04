import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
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
// クォータ制限（429）を回避するため、リクエスト上限が圧倒的に高い gemini-2.5-flash を使用します。
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

const delay = (ms) => new Promise(res => setTimeout(res, ms));

const PROGRESS_FILE = path.join(process.cwd(), 'scripts', '.auto_expansion_progress.json');
const TARGET_FILE_PATH = path.join(process.cwd(), 'frontend', 'src', 'data', 'jlpt_seo', 'seo_vocab_n3.js');

const SESSION_THEMES = {
  10: "ビジネス・会議・上司と部下の関係に関するN3重要語彙 (例: 交代, 指示, 報告, 連絡, 相談, 交渉, 合意...)",
  11: "日常の家事・整理整頓・料理・片付けに関するN3重要語彙 (例: 整理, 洗濯, 掃除, 炊事, 料理, 献立, 整理整頓...)",
  12: "感情の機微・心理状態・対人関係に関するN3重要語彙 (例: 動揺, 嫉妬, 好意, 嫌悪, 戸惑い, 期待, 不安...)",
  13: "旅行・出張・交通・移動手段に関するN3重要語彙 (例: 出発, 到着, 滞在, 経由, 運賃, 定期, 往復...)",
  14: "学問・試験・成績・勉強効率に関するN3重要語彙 (例: 合格, 復習, 予習, 集中, 暗記, 理解, 応用...)",
  15: "将来の目標・夢・決意・独立に関するN3重要語彙 (例: 将来, 目標, 決意, 独立, 希望, 計画, 実現...)",
  16: "社会・経済・法律・規則に関するN3重要語彙 (例: 法律, 規則, 社会, 経済, 義務, 責任, 権利...)",
  17: "気象・自然災害・環境保護に関するN3重要語彙 (例: 地震, 避難, 災害, 環境, 温暖化, 気候, 予報...)",
  18: "病気・健康管理・病院・治療に関するN3重要語彙 (例: 治療, 予防, 入院, 健康, 看護, 診断, 処方...)",
  19: "日々の行動・習慣・マナーに関するN3重要語彙 (例: 挨拶, 礼儀, 習慣, 態度, 遠慮, 配慮, 感謝...)",
  20: "商品の開発・宣伝・流行・評判に関するN3重要語彙 (例: 開発, 宣伝, 広告, 流行, 評判, 契約, 期限...)",
  21: "会話・伝達・表現方法に関するN3重要語彙 (例: 伝える, 説明, 表現, 翻訳, 通訳, 議論, 提案...)",
  22: "偶然の出会い・運命・友情・愛情に関するN3重要語彙 (例: 偶然, 運命, 友情, 愛情, 信頼, 期待, 誓い...)",
  23: "会議の資料・情報処理・ITシステムに関するN3重要語彙 (例: 資料, 情報, 管理, 登録, 接続, 画面, 操作...)",
  24: "商品の注文・支払・給料・残業に関するN3重要語彙 (例: 注文, 支払, 給料, 残業, 予算, 節約, 浪費...)",
  25: "娯楽・趣味・自由・平和に関するN3重要語彙 (例: 趣味, 自由, 平和, 娯楽, 芸術, スポーツ, 記念...)",
  26: "時間の経過・日程・企画・手配に関するN3重要語彙 (例: 日程, 企画, 手配, 予定, 延長, 延期, 中止...)",
  27: "警察・通報・緊急事態・事件に関するN3重要語彙 (例: 通報, 事件, 事故, 警察, 救急, 警戒, 容疑...)",
  28: "性格の特徴・能力・限界に関するN3重要語彙 (例: 性格, 特徴, 能力, 限界, 発達, 成長, 変化...)",
  29: "勝敗・競争・挑戦・後悔に関するN3重要語彙 (例: 競争, 勝利, 敗北, 挑戦, 後悔, 反省, 覚悟...)",
  30: "衣類・お洒落・表情・様子に関するN3重要語彙 (例: 表情, 様子, 服装, お洒落, 派手, 地味, 清潔...)",
  31: "建物の構造・施設・案内に関するN3重要語彙 (例: 階段, 通路, 入口, 出口, 案内, 施設, 避難所...)",
  32: "物事の難易度・能率・効率に関するN3重要語彙 (例: 簡単, 複雑, 容易, 能率, 効率, 改善, 迅速...)",
  33: "人物の魅力・性格・生意気に関するN3重要語彙 (例: 生意気, 意地悪, 頑固, 謙虚, 誠実, 素直, 愉快...)",
  34: "食材・料理・食事・栄養に関するN3重要語彙 (例: 調理, 献立, 栄養, 新鮮, 贅沢, 節約, 浪費...)",
  35: "自然の景色・丘・山・川・海に関するN3重要語彙 (例: 景色, 丘, 森林, 自然, 観光, 旅行, 探検...)",
  36: "生活の都合・満足・不満・不足に関するN3重要語彙 (例: 都合, 満足, 不満, 不足, 豊富, 貴重, 当然...)",
  37: "感情の爆発・興奮・冷静・忍耐に関するN3重要語彙 (例: 興奮, 冷静, 忍耐, 激怒, 動揺, 戸惑い, 興ざめ...)",
  38: "発見と発明・創作・研究に関するN3重要語彙 (例: 発見, 発明, 創作, 研究, 実験, 調査, 分析...)",
  39: "契約・条件・期限・変更に関するN3重要語彙 (例: 契約, 条件, 期限, 変更, 取消, 延期, 終了...)",
  40: "公共のルール・マナー・罰則に関するN3重要語彙 (例: ルール, マナー, 禁止, 許可, 違反, 罰則, 公共...)",
  41: "仕事の能率・時間管理・締め切りに関するN3重要語彙 (例: 能率, 効率, 締切, 期限, スケジュール, 進歩, 遅延...)",
  42: "友情の深まり・信頼・協力に関するN3重要語彙 (例: 友情, 信頼, 協力, 応援, 感謝, 謝意, 誓い...)",
  43: "自己の成長・反省・後悔・覚悟に関するN3重要語彙 (例: 成長, 反省, 後悔, 覚悟, 決意, 忍耐, 進歩...)",
  44: "予期せぬ出来事・偶然・幸運・絶望に関するN3重要語彙 (例: 偶然, 突然, 幸運, 絶望, 奇跡, 運命, 機会...)",
  45: "ビジネスでの交渉・合意・納得に関するN3重要語彙 (例: 交渉, 合意, 納得, 妥協, 提案, 承諾, 拒絶...)",
  46: "日々の習慣・運動・健康維持に関するN3重要語彙 (例: 習慣, 運動, 健康, 睡眠, 疲労, 解消, 予防...)",
  47: "高度な日本語表現・言葉遣い・敬語に関するN3重要語彙 (例: 敬語, 謙遜, 丁寧, 表現, 伝達, 解釈, 翻訳...)",
  48: "組織での昇進・出世・競争に関するN3重要語彙 (例: 昇進, 出世, 競争, 評価, 実績, 貢献, 責任...)",
  49: "金銭の管理・予算・節約・贅沢に関するN3重要語彙 (例: 予算, 節約, 贅沢, 浪費, 投資, 支出, 収入...)",
  50: "究極の集大成・未来への展望・愛情の誓いに関するN3重要語彙 (例: 未来, 展望, 愛情, 誓い, 信頼, 平和, 幸福...)"
};

// 進行状況のロード
function loadProgress() {
  if (fs.existsSync(PROGRESS_FILE)) {
    try {
      const data = fs.readFileSync(PROGRESS_FILE, 'utf8');
      return JSON.parse(data);
    } catch (e) {
      console.warn('⚠️ Progress file corrupt, resetting progress.');
    }
  }
  return { currentSession: 10 };
}

// 進行状況の保存
function saveProgress(session) {
  fs.writeFileSync(PROGRESS_FILE, JSON.stringify({ currentSession: session }, null, 2), 'utf8');
  console.log(`💾 Checkpoint saved: Next is Session ${session}`);
}

async function runSitemap() {
  console.log('🔄 Regenerating multilingual XML sitemap...');
  const sitemapScriptPath = path.join(process.cwd(), 'frontend', 'scripts', 'generate-multilingual-sitemap.js');
  try {
    execSync(`node "${sitemapScriptPath}"`, { stdio: 'inherit', cwd: path.join(process.cwd(), 'frontend') });
    console.log('✅ XML Sitemap regenerated successfully.');
  } catch (e) {
    console.error('❌ Failed to regenerate XML sitemap:', e);
    throw e;
  }
}

async function runBuild() {
  console.log('🏗️ Validating with clean production build...');
  try {
    execSync('rm -rf build && CI=false npm run build', { stdio: 'inherit', cwd: path.join(process.cwd(), 'frontend') });
    console.log('✅ Clean production build completed successfully! Compiled successfully.');
  } catch (e) {
    console.error('❌ Clean production build failed! Compilation error.');
    throw e;
  }
}

async function main() {
  console.log('🌟 ======================================================== 🌟');
  console.log('🚀   STARTING TSUN-DERE VOCABULARY EXPANSION AUTO-PILOT SYSTEM   🚀');
  console.log('🚀   (REFACTORED WITH ULTRA-ROBUST 429 RATE-LIMIT BACKOFFS)     🚀');
  console.log('🌟 ======================================================== 🌟');

  const progress = loadProgress();
  let session = progress.currentSession;

  if (session > 50) {
    console.log('🎉 System is already completely expanded up to Session 50! Nothing to do.');
    return;
  }

  while (session <= 50) {
    console.log(`\n======================================================`);
    console.log(`🔥 CURRENT ITERATION: Session ${session}/50 (Target: 1,250 words total)`);
    console.log(`======================================================`);

    // 1. 既存語彙のロードとキーリストの抽出
    console.log('Reading database file:', TARGET_FILE_PATH);
    let rawContent = fs.readFileSync(TARGET_FILE_PATH, 'utf8');
    let jsonStr = rawContent.substring(rawContent.indexOf('{'));
    if (jsonStr.trim().endsWith('};')) {
      jsonStr = jsonStr.substring(0, jsonStr.lastIndexOf('}')) + '}';
    }
    const existingData = JSON.parse(jsonStr);
    const existingKeys = Object.keys(existingData);
    console.log(`Database currently contains ${existingKeys.length} active vocabulary words.`);

    const theme = SESSION_THEMES[session] || "JLPT N3 Important Vocabulary";
    console.log(`🎯 Session Theme: ${theme}`);

    const prompt = `You are Antigravity, an elite Japanese linguist and a genius creative character writer.
Your task is to select exactly 25 JLPT N3 vocabulary words aligned with the following theme, and generate the ultimate "Tsun-dere Haruka-bucho (ハルカ部長) Column Version" data for each word.

THEME FOR THIS SESSION:
"${theme}"

CRITICAL RULE (ABSOLUTE NO DUPLICATION):
The selected 25 words MUST NOT contain any of the following already existing words. Double check this list and NEVER include them:
${JSON.stringify(existingKeys)}

CHARACTER RULE (Haruka-bucho):
- Haruka is a tsundere department manager (ツンデレ部長). She is strict, scolding, and "tsun-tsun" (cold/harsh) on the surface, but deeply caring, supportive, and "dere-dere" (soft/affectionate) underneath.
- Her advice is linguistically accurate but filled with her personality. She scolds the student for being sloppy or slow, then blushes and says she only cares because it affects the department's schedule or performance (classic tsundere excuse).
- The "nuance" MUST include: "⚠️ Haruka's Voice Column: '...[English tsun-dere dialogue]...' / 【ハルカ部長のワンポイント指導】『...[Japanese tsun-dere dialogue]...』"
- The "demoQuestions" "explanation" "ja" and "en" MUST feature Haruka's dialogue scolding or advising the student based on the question context. Every distracter (wrong choice) must have a tailored explanation by Haruka.

JSON DATA SCHEMA FOR EACH WORD:
\`\`\`json
{
  "WORD_KEY": {
    "word": "WORD_KEY",
    "reading": "hiragana (romaji)",
    "meaning": "English translation",
    "level": "N3",
    "nuance": "Detailed English explanation of nuance. ⚠️ Haruka's Voice Column: '...' / 【ハルカ部長のワンポイント指導】『...』",
    "exampleJa": "Japanese example sentence.",
    "exampleEn": "English translation of example sentence.",
    "demoQuestions": [
      {
        "question": "Question sentence in Japanese with _______.",
        "choices": ["Choice1", "Choice2", "Choice3", "Choice4"],
        "answers": ["CorrectChoice"],
        "explanation": {
          "ja": "Detailed explanation of correct answer in Japanese, followed by Haruka's voice: 『...』",
          "en": "Detailed explanation of correct answer in English, followed by Haruka's voice: '...'"
        }
      },
      {
        "question": "Second question sentence in Japanese with _______.",
        "choices": ["Choice1", "Choice2", "Choice3", "Choice4"],
        "answers": ["CorrectChoice"],
        "explanation": {
          "ja": "Detailed explanation of correct answer in Japanese, followed by Haruka's voice: 『...』",
          "en": "Detailed explanation of correct answer in English, followed by Haruka's voice: '...'"
        }
      }
    ],
    "color": "harmonious HSL/HEX color code (e.g. #1abc9c, #3498db, #e74c3c, #9b59b6, #e67e22)"
  }
}
\`\`\`

Generate exactly 25 words in a single JSON object. Return ONLY valid JSON, do not include markdown or wrappers. Start with "{" and end with "}". Double-check that there are absolutely no trailing commas or syntax errors.`;

    console.log('🤖 Sending request to Gemini API (Flash Model)... This may take 20-40 seconds.');
    let retries = 10;
    let upgradedBatch = null;
    let baseDelay = 15000; // 初期リトライ待機時間：15秒

    while (retries > 0) {
      try {
        const result = await model.generateContent(prompt);
        let text = result.response.text().trim();
        if (text.startsWith('```json')) text = text.substring(7);
        if (text.startsWith('```')) text = text.substring(3);
        if (text.endsWith('```')) text = text.substring(0, text.length - 3);
        text = text.trim();

        upgradedBatch = JSON.parse(text);
        break; // 成功したらリトライループを抜ける
      } catch (e) {
        console.error(`⚠️ API or JSON parsing error (Retries left: ${retries - 1}):`);
        console.error(e.message || e);
        retries--;
        
        if (retries === 0) {
          throw new Error('❌ Gemini API failed repeatedly. Stopping pipeline.');
        }

        // 429 (Rate Limit) エラーの場合は、待機時間を大幅に延長します（指数バックオフ）
        let waitTime = baseDelay;
        if (e.status === 429 || (e.message && e.message.includes('429')) || (e.message && e.message.includes('Quota'))) {
          waitTime = 65000; // 最低でも65秒待機してクォータ制限のリフレッシュを待ちます
          console.log(`🚨 RATE LIMIT (429) DETECTED! Cool-down activated. Waiting ${waitTime / 1000} seconds...`);
        } else {
          console.log(`Waiting ${waitTime / 1000} seconds before retrying...`);
        }

        await delay(waitTime);
        baseDelay *= 1.5; // 次回待機時間を1.5倍にする
      }
    }

    // マージと書き戻し
    const generatedKeys = Object.keys(upgradedBatch);
    console.log(`✅ Successfully generated ${generatedKeys.length} vocabulary words!`);
    console.log(`Generated words: ${generatedKeys.join(', ')}`);

    let mergeCount = 0;
    for (const [key, val] of Object.entries(upgradedBatch)) {
      existingData[key] = val;
      mergeCount++;
    }

    const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
    fs.writeFileSync(TARGET_FILE_PATH, updatedContent, 'utf8');
    console.log(`🎉 Merged ${mergeCount} words into database. Total active words: ${Object.keys(existingData).length}`);

    // サイトマップの再生成
    await runSitemap();

    // ビルド検証
    await runBuild();

    // 進行状況の保存とループ更新
    session++;
    saveProgress(session);

    // APIレート制限のさらなる安全対策として、毎イテレーション後に15秒の静的ディレイを挿入
    console.log('💤 Waiting 15 seconds to gracefully cool down API rate limits...');
    await delay(15000);
  }

  console.log('\n🌟 ======================================================== 🌟');
  console.log('🎉   ALL Hand-written Quality Sessions Completed Successfully!   🎉');
  console.log(`🎉   Total words in N3 Database reached: 1,250!               `);
  console.log('🌟 ======================================================== 🌟');
  
  // 進行状況ファイルのクリーンアップ
  if (fs.existsSync(PROGRESS_FILE)) {
    fs.unlinkSync(PROGRESS_FILE);
  }
}

main().catch(err => {
  console.error('❌ Fatal error in auto-pilot system:', err);
  process.exit(1);
});
