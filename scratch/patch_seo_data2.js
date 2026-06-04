const fs = require('fs');
const path = require('path');

const targetFilePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/jlpt_seo/seo_vocab_n3.js';
console.log('Reading file:', targetFilePath);

let content = fs.readFileSync(targetFilePath, 'utf8');

// 1. 「不便」の置換
const originalFubenPattern = `  "不便": {
    "word": "不便",
    "reading": "ふべん (fuben)",
    "meaning": "inconvenient",
    "level": "N3",
    "nuance": "Opposite of 便利 (benri). Describes something that makes life difficult or is disadvantageous. Often used as a な-adjective (不便な).",
    "exampleJa": "この地域は交通が不便です。",
    "exampleEn": "Transportation is inconvenient in this area.",
    "demoQuestions": [
      {
        "question": "車がないと、買い物に行くのが少し_______だ。",
        "choices": [
          "難しい",
          "不便",
          "遠い",
          "面倒"
        ],
        "answers": [
          "不便"
        ],
        "explanation": {
          "ja": "車がないことで、買い物に行く際に何かと「不便」を感じることがあります。",
          "en": "Without a car, you might feel 'inconvenienced' (fuben) when going shopping."
        }
      },
      {
        "question": "エレベーターが故障しているので、階段を使うのは_______だ。",
        "choices": [
          "大変",
          "不便",
          "疲れる",
          "遅い"
        ],
        "answers": [
          "不便"
        ],
        "explanation": {
          "ja": "エレベーターが使えない状況で階段を使うことは「不便」だと感じられます。",
          "en": "Using the stairs when the elevator is broken is considered 'inconvenient' (fuben)."
        }
      }
    ],
    "color": "#e74c3c"
  },`;

const newFuben = `  "不便": {
    "word": "不便",
    "reading": "ふべん (fuben)",
    "meaning": "inconvenient",
    "level": "N3",
    "nuance": "Opposite of 便利 (benri). Describes something that makes life difficult, impractical, or lacking comfort. Often used as a な-adjective (不便な). ⚠️ Haruka's Voice Column: 'Living far from the station must be really inconvenient. ...I-If you really have no choice, I guess you could move closer to my place... Wait! What did I just say?! I just meant it's easier to check your homework, that's all!' / 【ハルカ部長のワンポイント指導】『駅から遠い家に住むなんて、本当に不便そうね。...も、もしどうしてもって言うなら、私の家の近くに引っ越してきてもいいけど...。な、何言ってるのよ私は！ただ宿題のチェックがしやすくなるだけなんだからね！』",
    "exampleJa": "この地域は交通が不便です。",
    "exampleEn": "Transportation is inconvenient in this area.",
    "demoQuestions": [
      {
        "question": "車がないと、買い物に行くのが少し_______だ。",
        "choices": [
          "難しい",
          "不便",
          "遠い",
          "面倒"
        ],
        "answers": [
          "不便"
        ],
        "explanation": {
          "ja": "車がないことで、買い物に行く際に何かと「不便」を感じることがあります。ハルカ部長：『買い物に行くのが不便なら、週末に私と一緒に車で連れて行って...な、何でもないわ！忘れなさい！』",
          "en": "Without a car, you might feel 'inconvenienced' (fuben) when going shopping. Haruka: 'If it's inconvenient to go shopping, I could drive us together on the weekend... N-Nevermind! Forget it!'"
        }
      },
      {
        "question": "エレベーターが故障しているので、階段を使うのは_______だ。",
        "choices": [
          "大変",
          "不便",
          "疲れる",
          "遅い"
        ],
        "answers": [
          "不便"
        ],
        "explanation": {
          "ja": "エレベーターが使えない状況で階段を使うことは「不便」だと感じられます。ハルカ部長：『階段を使うのが不便？だらしがないわね！...ほら、荷物が多いなら、私が半分持ってあげるから早く上りなさい！』",
          "en": "Using the stairs when the elevator is broken is considered 'inconvenient' (fuben). Haruka: 'Is it inconvenient to use the stairs? How lazy! ...Here, if you have lots of bags, I'll carry half of them, so start climbing quickly!'"
        }
      }
    ],
    "color": "#e74c3c"
  },`;

// 2. 「残念」の置換
const originalZannenPattern = `  "残念": {
    "word": "残念",
    "reading": "ざんねん (zannen)",
    "meaning": "regrettable; too bad; disappointment",
    "level": "N3",
    "nuance": "Expresses regret, disappointment, or pity. Can be used as a な-adjective (残念な) or as an interjection.",
    "exampleJa": "パーティーに行けなくて残念です。",
    "exampleEn": "It's a shame I can't go to the party.",
    "demoQuestions": [
      {
        "question": "雨でピクニックが中止になり、とても_______だった。",
        "choices": [
          "嬉しい",
          "楽しい",
          "寂しい",
          "残念"
        ],
        "answers": [
          "残念"
        ],
        "explanation": {
          "ja": "楽しみにしていたことが中止になった際の気持ちは「残念」です。",
          "en": "The feeling when something you were looking forward to is canceled is 'disappointment' (zannen)."
        }
      },
      {
        "question": "試合に負けてしまって、_______ですが、次の試合を頑張ります。",
        "choices": [
          "嬉しい",
          "悔しい",
          "残念",
          "強い"
        ],
        "answers": [
          "残念"
        ],
        "explanation": {
          "ja": "試合に負けたことに対する気持ちを表すときに「残念」がよく使われます。",
          "en": "When expressing feelings about losing a match, 'zannen' (disappointment) is often used."
        }
      }
    ],
    "color": "#95a5a6"
  },`;

const newZannen = `  "残念": {
    "word": "残念",
    "reading": "ざんねん (zannen)",
    "meaning": "regrettable; too bad; disappointment",
    "level": "N3",
    "nuance": "Used to express regret, disappointment, or pity when things do not go as hoped. Can be used as a な-adjective (残念な). ⚠️ Haruka's Voice Column: 'What? You couldn't make it to the study session? T-That's really a shame... I mean, it's just unfortunate, okay?! It's not like I prepared extra tea and sweets or wanted to spend time with you or anything! Don't get the wrong idea!' / 【ハルカ部長のワンポイント指導】『え？今日の勉強会、来られないの？そ、それは残念ね...。って、ただの言葉通りの意味よ！別に、あんたのために特別なお茶や余分なお菓子を用意してたわけじゃないし、一緒にいたかったわけでもないんだから！勘違いしないでよね！』",
    "exampleJa": "パーティーに行けなくて残念です。",
    "exampleEn": "It's a shame I can't go to the party.",
    "demoQuestions": [
      {
        "question": "雨でピクニックが中止になり、とても_______だった。",
        "choices": [
          "嬉しい",
          "楽しい",
          "寂しい",
          "残念"
        ],
        "answers": [
          "残念"
        ],
        "explanation": {
          "ja": "楽しみにしていたことが中止になった際の気持ちは「残念」です。ハルカ部長：『ピクニックが中止で残念ね。でも...雨なら仕方ないじゃない。どうしてもって言うなら、私の部屋で一緒に勉強でもする？』",
          "en": "The feeling when something you were looking forward to is canceled is 'disappointment' (zannen). Haruka: 'It's a shame the picnic was canceled. But... it can't be helped if it rains. If you insist, we could study together in my room?'"
        }
      },
      {
        "question": "試合に負けてしまって、_______ですが、次の試合を頑張ります。",
        "choices": [
          "嬉しい",
          "悔しい",
          "残念",
          "強い"
        ],
        "answers": [
          "残念"
        ],
        "explanation": {
          "ja": "試合に負けたことに対する気持ちを表すときに「残念」がよく使われます。ハルカ部長：『負けたのは残念だけど、クヨクヨしてんじゃないわよ！次は絶対勝つために、特訓開始んだから！』",
          "en": "When expressing feelings about losing a match, 'zannen' (disappointment) is often used. Haruka: 'It's a shame you lost, but don't mope around! We are starting special training to make sure you win next time!'"
        }
      }
    ],
    "color": "#95a5a6"
  },`;

// 単純な置換だと改行コードの違いやインデントの違いでマッチしない可能性があるため、
// より柔軟な置換を実装します。もしくは、改行文字を正規化してから置換します。

const normalize = str => str.replace(/\r\n/g, '\n').trim();

let normContent = content.replace(/\r\n/g, '\n');
let normFubenPattern = normalize(originalFubenPattern);
let normZannenPattern = normalize(originalZannenPattern);

if (normContent.includes(normFubenPattern)) {
  console.log('Found "不便" object pattern! Replacing...');
  normContent = normContent.replace(normFubenPattern, newFuben.trim());
} else {
  console.error('Error: "不便" pattern not matched perfectly. Trying exact fallback...');
  // フォールバック: より単純な正規表現による置換
  const fubenNuanceRegex = /"不便":\s*\{\s*"word":\s*"不便",[\s\S]*?"color":\s*"#e74c3c"\s*\}/;
  if (fubenNuanceRegex.test(normContent)) {
     console.log('Regex matched "不便"! Replacing...');
     normContent = normContent.replace(fubenNuanceRegex, newFuben.trim());
  } else {
     console.error('Regex also failed for "不便"!');
  }
}

if (normContent.includes(normZannenPattern)) {
  console.log('Found "残念" object pattern! Replacing...');
  normContent = normContent.replace(normZannenPattern, newZannen.trim());
} else {
  console.error('Error: "残念" pattern not matched perfectly. Trying exact fallback...');
  const zannenNuanceRegex = /"残念":\s*\{\s*"word":\s*"残念",[\s\S]*?"color":\s*"#95a5a6"\s*\}/;
  if (zannenNuanceRegex.test(normContent)) {
     console.log('Regex matched "残念"! Replacing...');
     normContent = normContent.replace(zannenNuanceRegex, newZannen.trim());
  } else {
     console.error('Regex also failed for "残念"!');
  }
}

fs.writeFileSync(targetFilePath, normContent, 'utf8');
console.log('Successfully patched seo_vocab_n3.js!');
