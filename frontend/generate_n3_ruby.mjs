import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenerativeAI } from "@google/generative-ai";
import 'dotenv/config';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const targetFile = path.join(__dirname, 'src', 'data', 'questions_n3_contextual_nouns.js');

const API_KEY = process.env.GOOGLE_API_KEY || process.env.REACT_APP_GEMINI_API_KEY;
if (!API_KEY) {
    console.error("❌ GOOGLE_API_KEY is not set in .env");
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(API_KEY);

const promptTemplate = `
あなたは優秀な日本語教師です。以下の「漢字の選択肢配列」のすべての「漢字」に対して、正しい読み仮名をインライン記法「漢字(かな)」の形式で埋め込んだ、同じフォーマットの配列だけを返答してください。
ひらがな・カタカナ・記号の部分はそのままにしてください。マークダウン等の不要な文字は一切含めず、純粋なJSの配列文字列として返してください。

例:
["日程", "日付", "期間", "時間割"]
↓
["日(にっ)程(てい)", "日(ひ)付(づけ)", "期(き)間(かん)", "時(じ)間(かん)割(わり)"]

以下の配列を変換し、結果のテキストのみを返してください。
`;

async function addRubyOptions() {
    let content = fs.readFileSync(targetFile, 'utf8');

    // options: ["...", ...] の部分を抽出し、その行全体をトラッキング
    const optionsRegex = /options:\s*(\[[^\]]+\])/g;
    const matches = [...content.matchAll(optionsRegex)];

    console.log(`🔍 合計 ${matches.length} 個の options フィールドが見つかりました。`);

    const model = genAI.getGenerativeModel({ model: "gemini-3.1-flash-lite-preview" });
    let replaceCount = 0;

    for (let i = 0; i < matches.length; i++) {
        const fullMatch = matches[i][0]; // "options: [...]"
        const arrayText = matches[i][1]; // "[...]"
        
        // すでにファイルの該当部分の直後に ruby_options: が存在するか確認する簡易チェック
        const searchIndex = content.indexOf(fullMatch);
        const nextContent = content.slice(searchIndex, searchIndex + 150);
        if (nextContent.includes('ruby_options:')) {
            console.log(`⏩ [${i+1}/${matches.length}] スキップ (ruby_options 追加済み): ${arrayText}`);
            continue;
        }

        console.log(`⏳ [${i+1}/${matches.length}] ルビ生成中... : ${arrayText}`);

        try {
            const prompt = `${promptTemplate}\n\n変換対象テキスト:\n${arrayText}`;
            const result = await model.generateContent(prompt);
            const response = await result.response;
            let rubyText = response.text().trim();
            rubyText = rubyText.replace(/^```[a-z]*\n/i, '').replace(/\n```$/i, '').trim();

            if (rubyText && rubyText.startsWith('[') && rubyText.endsWith(']')) {
                // 置換: 元の `options: [...],` に続けて `ruby_options: [...],` を入れる
                // fullMatch が `options: ["A", "B"]` だとすると
                const searchString = fullMatch;
                const replaceString = `${fullMatch}, ruby_options: ${rubyText}`;
                
                content = content.replace(searchString, replaceString);
                console.log(`  ✅ 成功: ${rubyText}`);
                replaceCount++;
            } else {
                console.log(`  🤔 形式異常、または取得失敗: ${rubyText}`);
            }
        } catch (error) {
            console.error(`  ❌ エラー発生 (${arrayText}):`, error.message);
        }

        // 短い待機時間
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // 開発環境用に10件ごとにSAVE
        if (replaceCount > 0 && replaceCount % 10 === 0) {
            fs.writeFileSync(targetFile, content, 'utf8');
        }
    }

    fs.writeFileSync(targetFile, content, 'utf8');
    console.log(`\n🎉 全ての ${targetFile} への \`ruby_options\` 追加が完了し、上書き保存しました！`);
}

addRubyOptions();
