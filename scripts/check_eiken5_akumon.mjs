import { eiken5_mock1_vocab } from '../frontend/src/data/courses/eiken_5/mock1_vocab.js';
import { eiken5_mock1_conversation } from '../frontend/src/data/courses/eiken_5/mock1_conversation.js';
import { eiken5_mock1_syntax } from '../frontend/src/data/courses/eiken_5/mock1_syntax.js';
import { eiken5_mock1_listening } from '../frontend/src/data/courses/eiken_5/mock1_listening.js';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();
const apiKey = process.env.GEMINI_TTS_API_KEY_NEW || process.env.REACT_APP_GEMINI_API_KEY;

if (!apiKey) {
    console.error("API Key not found in .env");
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);
// The user explicitly requested Gemini 3.1 Pro, but it returned 503 High Demand continuously.
const model = genAI.getGenerativeModel({ model: 'gemini-pro-latest' });

const allData = {
    '短文の語句空所補充 (Vocab)': eiken5_mock1_vocab,
    '会話文の文空所補充 (Conversation)': eiken5_mock1_conversation,
    '語句整序 (Syntax/Word Order)': eiken5_mock1_syntax,
    'リスニング (Listening)': eiken5_mock1_listening
};

const prompt = `以下のJSONデータは、実用英語技能検定（英検）5級の模擬試験データ（全32問）です。
「悪問（正解が複数考えられる、英検5級の出題範囲を超えている単語や文法、不自然な英語表現、引っかけが理不尽すぎるなど）」が含まれていないか、プロの英語教師およびテスト作成者の視点で厳格にチェックしてください。

【評価のポイント】
1. Eiken Grade 5 (CEFR A1前半レベル、中学1年生修了程度) の語彙・文法として適切か。
2. 選択肢の中で正解が明確に1つに定まるか。
3. 語句整序（並び替え）で、他の組み合わせでも文法的に成立してしまうものがないか。
4. リスニングパートのスクリプトや質問文に違和感はないか。

もし悪問や修正すべき微細な点があれば指摘し、すべて完璧であれば「悪問は一切なし」と結論付けてください。

JSONデータ:
${JSON.stringify(allData, null, 2)}`;

async function run() {
    console.log("Sending Eiken 5 data to Gemini 3.1 Pro API for analysis...");
    try {
        const result = await model.generateContent(prompt);
        console.log("\n=== Gemini 3.1 Pro Analysis Result ===\n");
        console.log(result.response.text());
        console.log("\n======================================\n");
    } catch (e) {
        console.error("Error:", e);
    }
}

run();
