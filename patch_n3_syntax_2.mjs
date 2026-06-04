import fs from 'fs';

const filePath = './frontend/src/data/questions_n3_syntax_2.js';
let content = fs.readFileSync(filePath, 'utf8');

function patchQuestion(content, id, newDisplay, newChoices) {
    const regex = new RegExp(`("id":\\s*"${id}"[\\s\\S]*?"display":\\s*")[^"]+("\\s*,\\s*"choices":\\s*\\[)[^\\]]+(\\])`);
    const formattedChoices = newChoices.map(c => `\n            "${c}"`).join(',') + '\n        ';
    return content.replace(regex, `$1${newDisplay}$2${formattedChoices}$3`);
}

// 1. n3_s_58
content = patchQuestion(content, "n3_s_58", "私(わたし)は ＿＿ ＿＿ ★ ＿＿ うれしかった。", ["やさしい", "先生(せんせい)", "に", "ほめられて"]);

// 2. n3_s_62
content = patchQuestion(content, "n3_s_62", "彼(かれ)は ＿＿ ＿＿ ★ ＿＿ いる。", ["新(あたら)しい", "ゲーム", "を", "楽(たの)しんで"]);

// 3. n3_s_66
content = patchQuestion(content, "n3_s_66", "今年(ことし)は ＿＿ ＿＿ ★ ＿＿ 暑(あつ)い。", ["去年(きょねん)", "の", "夏(なつ)に", "比(くら)べて、"]);

// 4. n3_s_68
content = patchQuestion(content, "n3_s_68", "明日(あした) ＿＿ ＿＿ ★ ＿＿ はずだ。", ["にも", "私(わたし)の", "荷物(にもつ)が", "届(とど)く"]);

// 5. n3_s_79
content = patchQuestion(content, "n3_s_79", "今回(こんかい) ＿＿ ＿＿ ★ ＿＿ かわりに、 彼女(かのじょ)が 参加(さんか)する。", ["は", "私(わたし)", "が", "行(い)く"]);

// 6. n3_s_91
content = patchQuestion(content, "n3_s_91", "私(わたし)は ＿＿ ＿＿ ★ ＿＿ いる。", ["毎朝(まいあさ)", "子供(こども)に", "牛乳(ぎゅうにゅう)を", "飲(の)ませて"]);

// 7. n3_s_92
content = patchQuestion(content, "n3_s_92", "台風(たいふう)の ＿＿ ＿＿ ★ ＿＿ なった。", ["強(つよ)い", "影響(えいきょう)で、", "飛行機(ひこうき)が", "欠航(けっこう)に"]);

// 8. n3_s_96
content = patchQuestion(content, "n3_s_96", "私(わたし)は 君(きみ)が ＿＿ ＿＿ ★ ＿＿ 許(ゆる)す。", ["謝(あやま)り", "さえ", "すれば、", "いつでも"]);

// 9. n3_s_97
content = patchQuestion(content, "n3_s_97", "これは ＿＿ ＿＿ ★ ＿＿ 難(むずか)しいだろう。", ["あの", "プロ", "で", "さえ、"]);

// 10. n3_s_98
content = patchQuestion(content, "n3_s_98", "靴(くつ)が ＿＿ ＿＿ ★ ＿＿ 状態(じょうたい)で 出(で)かけた。", ["すっかり", "汚(よご)れた", "まま", "の"]);

// 11. n3_s_99
content = patchQuestion(content, "n3_s_99", "ここでは ＿＿ ＿＿ ★ ＿＿ なっている。", ["明日(あす)の", "８時(じ)に", "集(あつ)まる", "ことに"]);

// 12. n3_s_100
content = patchQuestion(content, "n3_s_100", "一度(いちど) 約束(やくそく) ＿＿ ＿＿ ★ ＿＿ ならない。", ["した", "から", "には、", "絶対(ぜったい)に守(まも)らなければ"]);

fs.writeFileSync(filePath, content, 'utf8');
console.log("Successfully patched questions_n3_syntax_2.js");
