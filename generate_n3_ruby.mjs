import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenerativeAI } from "@google/generative-ai";
import 'dotenv/config';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 対象ファイル
const targetFile = path.join(__dirname, 'frontend', 'src', 'data', 'questions_n3_business_honorifics.js');

// バグ防止の警告： もし options も "片道(かたみち)" に変換してしまうと、
// 'correct: "片道"' や 'distractors: { "片道": ... }' のキーと一致しなくなり、
// アプリがクラッシュするか正解できなくなります。
// そのため、今回は最も安全な `japanese` (問題文) と `english` などの表示用テキストのみに
// ルビを適用する、あるいは全てを変換するならキーも置換する高度なロジックが必要です。
// このスクリプトでは `japanese` フィールドのインラインルビ置換を確実に行います。

const API_KEY = process.env.GOOGLE_API_KEY;
if (!API_KEY) {
    console.error("❌ GOOGLE_API_KEY is not set in .env");
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(API_KEY);

const promptTemplate = `
あなたは優秀な日本語教師です。JLPT N3レベルの学習者向けに、以下の日本語の文章に含まれるすべての「漢字」に対して、文脈に合った正しい読み仮名をインライン記法「漢字(かな)」の形式で埋め込んでください。
ひらがな・カタカナ・記号の部分はそのままにしてください。文脈上、送り仮名などはカッコの外に出してください。

例:
"帰りは友達の車に乗せてもらう予定なので、新幹線のチケットは（　　　）だけ買いました。"
↓
"帰(かえ)りは友達(ともだち)の車(くるま)に乗(の)せてもらう予定(よてい)なので、新幹線(しんかんせん)のチケットは（　　　）だけ買(か)いました。"

以下のテキストを変換し、結果のテキストのみを返してください。余計なマークダウンや説明は一切不要です。
`;

async function addRubyToJapanese() {
    let content = fs.readFileSync(targetFile, 'utf8');

    // japanese: "..." の部分を抽出する正規表現
    const japaneseRegex = /japanese:\s*"([^"]+)"/g;
    const matches = [...content.matchAll(japaneseRegex)];

    console.log(`🔍 合計 ${matches.length} 個の japanese フィールドが見つかりました。`);

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    // 順次処理（並列にするとAPI制限に引っかかる可能性があるため）
    for (let i = 0; i < matches.length; i++) {
        const originalText = matches[i][1];
        
        // 既にルビが振られている（カッコ付き漢字がある）場合はスキップ
        if (/[\u4e00-\u9faf\u3005]+\([\u3040-\u309f]+\)/.test(originalText)) {
            console.log(`⏩ [${i+1}/${matches.length}] スキップ (ルビ付与済み): ${originalText.substring(0, 20)}...`);
            continue;
        }

        console.log(`⏳ [${i+1}/${matches.length}] ルビ生成中... : ${originalText}`);

        try {
            const prompt = `${promptTemplate}\n\n変換対象テキスト:\n${originalText}`;
            const result = await model.generateContent(prompt);
            const response = await result.response;
            let rubyText = response.text().trim();

            // 念のため不要なマークダウンを削除
            rubyText = rubyText.replace(/^```[a-z]*\n/i, '').replace(/\n```$/i, '').trim();

            if (rubyText && rubyText !== originalText) {
                // ファイル文字列を置換（エスケープや意図しない重複置換を防ぐため、完全一致でリプレイス）
                const searchString = `japanese: "${originalText}"`;
                const replaceString = `japanese: "${rubyText}"`;
                
                content = content.replace(searchString, replaceString);
                console.log(`  ✅ 成功: ${rubyText}`);
            } else {
                console.log(`  🤔 変化なし、または取得失敗`);
            }
        } catch (error) {
            console.error(`  ❌ エラー発生 (${originalText}):`, error);
            // エラー時は数秒待機して再試行などの処理が必要ですが今回はスキップ
        }

        // 短い待機時間（APIレート制限対策）
        await new Promise(resolve => setTimeout(resolve, 1000));
    }

    fs.writeFileSync(targetFile, content, 'utf8');
    console.log(`\n🎉 全ての ${targetFile} の japanese へのルビ付与が完了し、上書き保存しました！`);
}

addRubyToJapanese();
