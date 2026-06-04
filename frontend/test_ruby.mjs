import { formatWithFurigana, renderGrammarColoredText } from './src/utils/textUtils.js';

const q1_jp = "このプロジェクトが大成功したのは、チームの皆様の協力の（　　　）。";
const q1_hi = "このプロジェクトがだいせいこうしたのは、チームのみなさまのきょうりょくの（　　　）。";

console.log("Q1 formatWithFurigana Output:");
console.log(formatWithFurigana(q1_jp, q1_hi, true));

const q2_jp = "昨日、冷たいジュースをたくさん飲んだ（　　　）、今日はお腹が痛い。";
const q2_hi = "きのう、つめたいジュースをたくさんのんだ（　　　）、きょうはおなかがいたい。";

console.log("\nQ2 formatWithFurigana Output:");
console.log(formatWithFurigana(q2_jp, q2_hi, true));

const q3_jp = "昨日買ったばかりの自転車が、もう壊れる（　　　）。信じられない！";
const q3_hi = "きのうかったばかりのじてんしゃが、もうこわれる（　　　）。しんじられない！";

console.log("\nQ3 formatWithFurigana Output:");
console.log(formatWithFurigana(q3_jp, q3_hi, true));
