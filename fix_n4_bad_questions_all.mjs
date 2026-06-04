import fs from 'fs';
import path from 'path';

const file = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/questions_n4_syntax.js';
let content = fs.readFileSync(file, 'utf8');

const replacements = {
  n4_s_2: {
    english: ["He took a day off from the company because he was sick. [Syntax]"],
    display: "彼(かれ)は 会社(かいしゃ)を ＿＿ ＿＿ ★ ＿＿ 休(やす)みました。",
    choices: ["ひどい", "病気(びょうき)", "な", "ので、"],
    answers: ["な"],
    hiragana: "彼(かれ)は 会社(かいしゃ)を ひどい 病気(びょうき) な ので、 休(やす)みました。"
  },
  n4_s_6: {
    english: ["On my days off, I do things like read books and listen to music. [Syntax]"],
    display: "休(やす)みの日(ひ)は、音楽(おんがく)を聞(き)いたり ＿＿ ＿＿ ★ ＿＿ します。",
    choices: ["好(す)きな", "本(ほん)", "を", "読(よ)んだり"],
    answers: ["を"],
    hiragana: "休(やす)みの日(ひ)は、音楽(おんがく)を聞(き)いたり 好(す)きな 本(ほん) を 読(よ)んだり します。"
  },
  n4_s_7: {
    english: ["I heard that he is busy. [Syntax]"],
    display: "彼(かれ)は ＿＿ ＿＿ ★ ＿＿ そうです。",
    choices: ["仕事(しごと)", "が", "とても", "忙(いそが)しい"],
    answers: ["とても"],
    hiragana: "彼(かれ)は 仕事(しごと) が とても 忙(いそが)しい そうです。"
  },
  n4_s_8: {
    english: ["I have become able to speak Japanese by practicing every day. [Syntax]"],
    display: "毎日(まいにち) 練習(れんしゅう)して、＿＿ ＿＿ ★ ＿＿ ようになりました。",
    choices: ["すこし", "日本語(にほんご)", "が", "話(はな)せる"],
    answers: ["が"],
    hiragana: "毎日(まいにち) 練習(れんしゅう)して、すこし 日本語(にほんご) が 話(はな)せる ようになりました。"
  },
  n4_s_9: {
    english: ["The window is left open. [Syntax]"],
    display: "窓(まど)が ＿＿ ＿＿ ★ ＿＿ あります。",
    choices: ["まだ", "少(すこ)し", "だけ", "開(あ)けて"],
    answers: ["だけ"],
    hiragana: "窓(まど)が まだ 少(すこ)し だけ 開(あ)けて あります。"
  },
  n4_s_14: {
    english: ["I will take the medicine after eating the meal. [Syntax]"],
    display: "ご飯(はん)を 食(た)べた 後(あと)で、＿＿ ＿＿ ★ ＿＿ 飲(の)みます。",
    choices: ["この", "白(しろ)い", "薬(くすり)", "を"],
    answers: ["薬(くすり)"],
    hiragana: "ご飯(はん)を 食(た)べた 後(あと)で、この 白(しろ)い 薬(くすり) を 飲(の)みます。"
  },
  n4_s_17: {
    english: ["It looks like it will rain. [Syntax]"],
    display: "午後(ごご)からは ＿＿ ＿＿ ★ ＿＿ みたいです。",
    choices: ["強(つよ)い", "雨(あめ)", "が", "降(ふ)る"],
    answers: ["が"],
    hiragana: "午後(ごご)からは 強(つよ)い 雨(あめ) が 降(ふ)る みたいです。"
  },
  n4_s_21: {
    english: ["I drank too much today. [Syntax]"],
    display: "今日(きょう)は お酒(さけ)を ＿＿ ＿＿ ★ ＿＿ すぎました。",
    choices: ["いつも", "より", "たくさん", "のみ"],
    answers: ["たくさん"],
    hiragana: "今日(きょう)は お酒(さけ)を いつも より たくさん のみ すぎました。"
  },
  n4_s_22: {
    english: ["The door has been closed (state). [Syntax]"],
    display: "この ドアは ＿＿ ＿＿ ★ ＿＿ 。",
    choices: ["ちゃんと", "しめて", "あり", "ます"],
    answers: ["あり"],
    hiragana: "この ドアは ちゃんと しめて あり ます。"
  },
  n4_s_23: {
    english: ["I finished doing my homework completely. [Syntax]"],
    display: "宿題(しゅくだい)を ＿＿ ＿＿ ★ ＿＿ 。",
    choices: ["全部(ぜんぶ)", "して", "しまい", "ました"],
    answers: ["しまい"],
    hiragana: "宿題(しゅくだい)を 全部(ぜんぶ) して しまい ました。"
  },
  n4_s_25: {
    english: ["I was scolded by my mother. [Syntax]"],
    display: "昨日(きのう) 私(わたし)は 母(はは)に、＿＿ ＿＿ ★ ＿＿ 怒(おこ)られました。",
    choices: ["ものすごく", "大(おお)きい", "声(こえ)", "で"],
    answers: ["声(こえ)"],
    hiragana: "昨日(きのう) 私(わたし)は 母(はは)に、ものすごく 大(おお)きい 声(こえ) で 怒(おこ)られました。"
  },
  n4_s_26: {
    english: ["I was praised by the teacher. [Syntax]"],
    display: "きょう 私(わたし)は 先生(せんせい)に、＿＿ ＿＿ ★ ＿＿ ほめられました。",
    choices: ["とても", "すばらしい", "絵(え)", "を"],
    answers: ["絵(え)"],
    hiragana: "きょう 私(わたし)は 先生(せんせい)に、とても すばらしい 絵(え) を ほめられました。"
  },
  n4_s_29: {
    english: ["I practice so that I will become able to speak Japanese. [Syntax]"],
    display: "日本語(にほんご)が 話(はな)せるように、＿＿ ＿＿ ★ ＿＿ 練習(れんしゅう)します。",
    choices: ["わたし", "は", "毎日(まいにち)", "たくさん"],
    answers: ["毎日(まいにち)"],
    hiragana: "日本語(にほんご)が 話(はな)せるように、わたし は 毎日(まいにち) たくさん 練習(れんしゅう)します。"
  },
  n4_s_37: {
    english: ["According to the news, it will be cold tomorrow. [Syntax]"],
    display: "ニュースによると 明日(あした)は、＿＿ ＿＿ ★ ＿＿ そうです。",
    choices: ["今日(きょう)", "より", "ずっと", "寒(さむ)くなる"],
    answers: ["ずっと"],
    hiragana: "ニュースによると 明日(あした)は、今日(きょう) より ずっと 寒(さむ)くなる そうです。"
  },
  n4_s_38: {
    english: ["He can swim correctly. [Syntax]"],
    display: "彼(かれ)は とても 正(ただ)しく、＿＿ ＿＿ ★ ＿＿ できます。",
    choices: ["クロール", "で", "泳(およ)ぐ", "ことが"],
    answers: ["泳(およ)ぐ"],
    hiragana: "彼(かれ)は とても 正(ただ)しく、クロール で 泳(およ)ぐ ことが できます。"
  },
  n4_s_39: {
    english: ["In order to get better at Japanese, I read books every day. [Syntax]"],
    display: "日本語(にほんご)が 上手(じょうず)に ＿＿ ＿＿ ★ ＿＿ 。",
    choices: ["話(はな)せる", "よう", "に", "なりたいです"],
    answers: ["に"],
    hiragana: "日本語(にほんご)が 上手(じょうず)に 話(はな)せる よう に なりたいです。"
  },
  n4_s_44: {
    english: ["I should have studied more. [Syntax]"],
    display: "もっと 勉強(べんきょう)して ＿＿ ＿＿ ★ ＿＿ よかったです。",
    choices: ["おけ", "ば", "本当(ほんとう)", "に"],
    answers: ["本当(ほんとう)"],
    hiragana: "もっと 勉強(べんきょう)して おけ ば 本当(ほんとう) に よかったです。"
  },
  n4_s_45: {
    english: ["The teacher praised the student. [Syntax]"],
    display: "先生(せんせい)は 学生(がくせい)を ＿＿ ＿＿ ★ ＿＿ ほめました。",
    choices: ["みんな", "の", "前(まえ)", "で"],
    answers: ["前(まえ)"],
    hiragana: "先生(せんせい)は 学生(がくせい)を みんな の 前(まえ) で ほめました。"
  },
  n4_s_48: {
    english: ["The cake looks delicious. [Syntax]"],
    display: "これは ＿＿ ＿＿ ★ ＿＿ ケーキですね。",
    choices: ["とても", "高(たか)くて", "おいし", "そうな"],
    answers: ["おいし"],
    hiragana: "これは とても 高(たか)くて おいし そうな ケーキですね。"
  },
  n4_s_49: {
    english: ["I am planning to read a book. [Syntax]"],
    display: "私(わたし)は 明日(あした)の 午後(ごご)、＿＿ ＿＿ ★ ＿＿ 予定(よてい)です。",
    choices: ["あの", "長(なが)い", "本(ほん)", "を読(よ)む"],
    answers: ["本(ほん)"],
    hiragana: "私(わたし)は 明日(あした)の 午後(ごご)、あの 長(なが)い 本(ほん) を読(よ)む 予定(よてい)です。"
  }
};

let data = eval('(' + content.replace('export const n4_syntax =', '').replace(/;\s*$/, '') + ')');

for (let item of data) {
  if (replacements[item.id]) {
    const rep = replacements[item.id];
    item.english = rep.english;
    item.display = rep.display;
    item.choices = rep.choices;
    item.answers = rep.answers;
    item.hiragana = rep.hiragana;
  }
}

let newContent = 'export const n4_syntax = ' + JSON.stringify(data, null, 4) + ';\n';
fs.writeFileSync(file, newContent, 'utf8');
console.log('Fixed ' + Object.keys(replacements).length + ' ambiguous questions in n4_syntax.');
