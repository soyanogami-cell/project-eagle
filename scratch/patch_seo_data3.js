const fs = require('fs');

const targetFilePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/jlpt_seo/seo_vocab_n3.js';
console.log('Reading file:', targetFilePath);

let content = fs.readFileSync(targetFilePath, 'utf8');

const originalSanseiPattern = `  "賛成": {
    "word": "賛成",
    "reading": "さんせい (sansei)",
    "meaning": "agreement, approval",
    "level": "N3",
    "nuance": "Typically used as a noun or with する (suru) verb to mean 'to agree' or 'to approve'. Often used when expressing an opinion in a discussion or vote. Opposite of 反対 (hantai).",
    "exampleJa": "彼の意見に賛成します。",
    "exampleEn": "I agree with his opinion.",
    "demoQuestions": [
      {
        "question": "私たちはその計画に_______しました。",
        "choices": [
          "反対",
          "旅行",
          "賛成",
          "運転"
        ],
        "answers": [
          "賛成"
        ],
        "explanation": {
          "ja": "計画を受け入れることは「賛成」すると言います。",
          "en": "To accept a plan means 'to agree' (sansei suru)."
        }
      },
      {
        "question": "全員の_______が得られました。",
        "choices": [
          "名前",
          "質問",
          "賛成",
          "辞書"
        ],
        "answers": [
          "賛成"
        ],
        "explanation": {
          "ja": "みんなが同じ意見であることを「賛成」と言います。",
          "en": "When everyone has the same opinion, it's 'agreement' (sansei)."
        }
      }
    ],
    "color": "#2ecc71"
  },`;

const newSansei = `  "賛成": {
    "word": "賛成",
    "reading": "さんせい (sansei)",
    "meaning": "agreement, approval",
    "level": "N3",
    "nuance": "Typically used as a noun or with する (suru) verb to mean 'to agree' or 'to approve'. Often used when expressing an opinion in a discussion or vote. Opposite of 反対 (hantai). ⚠️ Haruka's Voice Column: 'Your proposal... well, it makes sense, so I guess I can agree (賛成) with it. But don't let it go to your head!' / 【ハルカ部長のワンポイント指導】『あんたの提案、まあ筋は通ってるから賛成（さんせい）してあげなくもないわ。でも、調子に乗るんじゃないわよ！』",
    "exampleJa": "彼の意見に賛成します。",
    "exampleEn": "I agree with his opinion.",
    "demoQuestions": [
      {
        "question": "私たちはその計画に_______しました。",
        "choices": [
          "反対",
          "旅行",
          "賛成",
          "運転"
        ],
        "answers": [
          "賛成"
        ],
        "explanation": {
          "ja": "計画を受け入れることは「賛成」すると言います。ハルカ部長：『新しい計画に賛成（さんせい）した以上、途中で投げ出すのは許さないわよ！』",
          "en": "To accept a plan means 'to agree' (sansei suru). Haruka: 'Now that you've agreed to the new plan, I won't allow you to abandon it halfway!'"
        }
      },
      {
        "question": "全員の_______が得られました。",
        "choices": [
          "名前",
          "質問",
          "賛成",
          "辞書"
        ],
        "answers": [
          "賛成"
        ],
        "explanation": {
          "ja": "みんなが同じ意見であることを「賛成」と言います。ハルカ部長：『全員の賛成（さんせい）が得られたのは、あんたが一生懸命説明したからよ...。ま、少しは見直してあげてもいいわ。』",
          "en": "When everyone has the same opinion, it's 'agreement' (sansei). Haruka: 'The reason we got everyone's approval is because you explained it so passionately... Well, I guess I can respect you a little bit.'"
        }
      }
    ],
    "color": "#2ecc71"
  },`;

const originalHantaiPattern = `  "反対": {
    "word": "反対",
    "reading": "はんたい (hantai)",
    "meaning": "opposition, disagreement; opposite",
    "level": "N3",
    "nuance": "Can mean 'opposition/disagreement' (opposite of 賛成) or 'opposite direction/side'. Often used with する (suru) verb to mean 'to oppose'.",
    "exampleJa": "私はその提案に反対です。",
    "exampleEn": "I am against that proposal.",
    "demoQuestions": [
      {
        "question": "彼女は私の意見にいつも_______します。",
        "choices": [
          "賛成",
          "説明",
          "反対",
          "理解"
        ],
        "answers": [
          "反対"
        ],
        "explanation": {
          "ja": "意見が違う場合は「反対」します。",
          "en": "If opinions differ, one 'opposes' (hantai suru)."
        }
      },
      {
        "question": "この道の_______側には公園があります。",
        "choices": [
          "前",
          "反対",
          "上",
          "中"
        ],
        "answers": [
          "反対"
        ],
        "explanation": {
          "ja": "道を挟んで向かい側を「反対側」と言います。",
          "en": "The side across the road is called the 'opposite side' (hantai-gawa)."
        }
      }
    ],
    "color": "#e74c3c"
  },`;

const newHantai = `  "反対": {
    "word": "反対",
    "reading": "はんたい (hantai)",
    "meaning": "opposition, disagreement; opposite",
    "level": "N3",
    "nuance": "Can mean 'opposition/disagreement' (opposite of 賛成) or 'opposite direction/side'. Often used with する (suru) verb to mean 'to oppose'. ⚠️ Haruka's Voice Column: 'What? Are you opposing (反対) my decision? ...Hmph, you've got some nerve. If you're going that far, let's hear your alternative plan!' / 【ハルカ部長のワンポイント指導】『何よ、私の決定に反対（はんたい）するわけ？...ふん、いい度胸じゃない。そこまで言うなら、あんたの代わりの案を聞かせてみなさいよ！』",
    "exampleJa": "私はその提案に反対です。",
    "exampleEn": "I am against that proposal.",
    "demoQuestions": [
      {
        "question": "彼女は私の意見にいつも_______します。",
        "choices": [
          "賛成",
          "説明",
          "反対",
          "理解"
        ],
        "answers": [
          "反対"
        ],
        "explanation": {
          "ja": "意見が違う場合は「反対」します。ハルカ部長：『私がいつもあんたの意見に反対（はんたい）ばかりするって？...ち、違うわよ！あんたの意見が未熟だから、ツッコミを入れてあげてるだけなんだからね！』",
          "en": "If opinions differ, one 'opposes' (hantai suru). Haruka: 'You think I always oppose your opinions?! T-That's not true! I'm just pointing out the flaws because your ideas are still immature!'"
        }
      },
      {
        "question": "この道の_______側には公園があります。",
        "choices": [
          "前",
          "反対",
          "上",
          "中"
        ],
        "answers": [
          "反対"
        ],
        "explanation": {
          "ja": "道を挟んで向かい側を「反対側」と言います。ハルカ部長：『道の反対側（はんたいがわ）にある公園？...べ、別にあんたと散歩したいわけじゃないわ！風にあたりたいだけ！』",
          "en": "The side across the road is called the 'opposite side' (hantai-gawa). Haruka: 'The park on the opposite side of the road? ...I-It's not like I want to take a walk with you! I just want to get some fresh air!'"
        }
      }
    ],
    "color": "#e74c3c"
  },`;

const normalize = str => str.replace(/\r\n/g, '\n').trim();

let normContent = content.replace(/\r\n/g, '\n');
let normSanseiPattern = normalize(originalSanseiPattern);
let normHantaiPattern = normalize(originalHantaiPattern);

if (normContent.includes(normSanseiPattern)) {
  console.log('Found "賛成" object pattern! Replacing...');
  normContent = normContent.replace(normSanseiPattern, newSansei.trim());
} else {
  console.error('Error: "賛成" pattern not matched perfectly. Trying exact fallback...');
  const sanseiNuanceRegex = /"賛成":\s*\{\s*"word":\s*"賛成",[\s\S]*?"color":\s*"#2ecc71"\s*\}/;
  if (sanseiNuanceRegex.test(normContent)) {
     console.log('Regex matched "賛成"! Replacing...');
     normContent = normContent.replace(sanseiNuanceRegex, newSansei.trim());
  } else {
     console.error('Regex also failed for "賛成"!');
  }
}

if (normContent.includes(normHantaiPattern)) {
  console.log('Found "反対" object pattern! Replacing...');
  normContent = normContent.replace(normHantaiPattern, newHantai.trim());
} else {
  console.error('Error: "反対" pattern not matched perfectly. Trying exact fallback...');
  const hantaiNuanceRegex = /"反対":\s*\{\s*"word":\s*"反対",[\s\S]*?"color":\s*"#e74c3c"\s*\}/;
  if (hantaiNuanceRegex.test(normContent)) {
     console.log('Regex matched "反対"! Replacing...');
     normContent = normContent.replace(hantaiNuanceRegex, newHantai.trim());
  } else {
     console.error('Regex also failed for "反対"!');
  }
}

fs.writeFileSync(targetFilePath, normContent, 'utf8');
console.log('Successfully patched seo_vocab_n3.js with 賛成 & 反対!');
