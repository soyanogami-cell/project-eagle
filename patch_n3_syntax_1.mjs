import fs from 'fs';

const filePath = './frontend/src/data/questions_n3_syntax_1.js';
let content = fs.readFileSync(filePath, 'utf8');

function patchQuestion(content, id, newDisplay, newChoices) {
    const regex = new RegExp(`("id":\\s*"${id}"[\\s\\S]*?"display":\\s*")[^"]+("\\s*,\\s*"choices":\\s*\\[)[^\\]]+(\\])`);
    const formattedChoices = newChoices.map(c => `\n            "${c}"`).join(',') + '\n        ';
    return content.replace(regex, `$1${newDisplay}$2${formattedChoices}$3`);
}

// 1. n3_s_11
content = patchQuestion(content, "n3_s_11", "彼(かれ)が 今(いま) ＿＿ ＿＿ ★ ＿＿ 訳(わけ)だ。", ["あんなに", "ひどく", "怒(おこ)って", "いる"]);

// 2. n3_s_12
content = patchQuestion(content, "n3_s_12", "私(わたし)は 来年(らいねん) ＿＿ ＿＿ ★ ＿＿ ことにした。", ["アメリカ", "に", "留学(りゅうがく)する", "という"]);

// 3. n3_s_17
content = patchQuestion(content, "n3_s_17", "人(ひと)は 毎日(まいにち) ＿＿ ＿＿ ★ ＿＿ 生(い)きている。", ["ご飯(はん)を", "食(た)べる", "ため", "に、"]);

// 4. n3_s_19
content = patchQuestion(content, "n3_s_19", "子供(こども)に ＿＿ ＿＿ ★ ＿＿ 全(すべ)てだ。", ["とって、", "彼(かれ)ら", "の", "親(おや)は"]);

// 5. n3_s_21
content = patchQuestion(content, "n3_s_21", "彼(かれ)は ＿＿ ＿＿ ★ ＿＿ 日本(にほん)へ 来(き)た。", ["特別(とくべつ)", "な", "留学生(りゅうがくせい)と", "して、"]);

// 6. n3_s_23
content = patchQuestion(content, "n3_s_23", "明日(あした)は 絶対(ぜったい)に ＿＿ ＿＿ ★ ＿＿ いかない。", ["大切(たいせつ)な", "仕事(しごと)を", "休(やす)む", "わけには"]);

// 7. n3_s_24
content = patchQuestion(content, "n3_s_24", "先生(せんせい)は 今日(きょう)、 ＿＿ ＿＿ ★ ＿＿ そうだ。", ["風邪(かぜ)", "で", "お休(やす)みだ", "と"]);

// 8. n3_s_26
content = patchQuestion(content, "n3_s_26", "今日(きょう)は ＿＿ ＿＿ ★ ＿＿ 家(いえ)にいた。", ["外(そと)へと", "出(で)かける", "代(か)わり", "に、"]);

// 9. n3_s_27
content = patchQuestion(content, "n3_s_27", "私(わたし)は ＿＿ ＿＿ ★ ＿＿ 悲(かな)しい。", ["声(こえ)を", "出(だ)して", "泣(な)きたく", "なるほど"]);

// 10. n3_s_28
content = patchQuestion(content, "n3_s_28", "彼(かれ)が 社長(しゃちょう) ＿＿ ＿＿ ★ ＿＿ 出席(しゅっせき)した。", ["に", "代(か)わって、", "今回(こんかい)の", "会議(かいぎ)に"]);

// 11. n3_s_34
content = patchQuestion(content, "n3_s_34", "この町(まち)の 人口(じんこう)は 今(いま)も ＿＿ ＿＿ ★ ＿＿ あります。", ["少(すこ)し", "ずつ", "減(へ)り", "つつ"]);

// 12. n3_s_37
content = patchQuestion(content, "n3_s_37", "私(わたし)は 絶対(ぜったい)に ＿＿ ＿＿ ★ ＿＿ 信(しん)じられない。", ["こわい", "お化(ば)け", "の", "話(はなし)なんか"]);

// 13. n3_s_43
content = patchQuestion(content, "n3_s_43", "ここには 大雨(おおあめ)の ＿＿ ＿＿ ★ ＿＿ ある。", ["強(つよ)い", "影響(えいきょう)で、", "土砂崩(どしゃくず)れの", "恐(おそ)れが"]);

fs.writeFileSync(filePath, content, 'utf8');
console.log("Successfully patched questions_n3_syntax_1.js");
