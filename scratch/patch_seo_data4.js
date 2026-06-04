const fs = require('fs');

const targetFilePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/jlpt_seo/seo_vocab_n3.js';
console.log('Reading file:', targetFilePath);

let content = fs.readFileSync(targetFilePath, 'utf8');

const originalAnshinPattern = `  "安心": {
    "word": "安心",
    "reading": "あんしん (anshin)",
    "meaning": "relief, peace of mind, to be relieved",
    "level": "N3",
    "nuance": "Refers to a state of being free from worry or anxiety, often after a period of concern. Can be a noun or a verb (安心する). 心配や不安が解消され、心が落ち着いた状態を指します。名詞または「〜する」の動詞として使えます。",
    "exampleJa": "連絡が取れて安心しました。",
    "exampleEn": "I was relieved to hear from you.",
    "demoQuestions": [
      {
        "question": "彼が無事だと聞いて、とても_______しました。",
        "choices": [
          "安心",
          "緊張",
          "失敗",
          "成功"
        ],
        "answers": [
          "安心"
        ],
        "explanation": {
          "ja": "彼の身を案じていたが、無事だと分かって「心配がなくなる」ので、「安心」が適切です。",
          "en": "One was worried about him, but learning he is safe brings 'relief' (anshin)."
        }
      },
      {
        "question": "仕事が終わって_______して家に帰りました。",
        "choices": [
          "安心",
          "我慢",
          "感動",
          "想像"
        ],
        "answers": [
          "安心"
        ],
        "explanation": {
          "ja": "仕事という責任から解放され、心が「落ち着く」ので、「安心」が適切です。",
          "en": "Being freed from work responsibilities brings 'peace of mind' (anshin), allowing one to return home calmly."
        }
      }
    ],
    "color": "#27ae60"
  },`;

const newAnshin = `  "安心": {
    "word": "安心",
    "reading": "あんしん (anshin)",
    "meaning": "relief, peace of mind, to be relieved",
    "level": "N3",
    "nuance": "Refers to a state of being free from worry or anxiety, often after a period of concern. Can be a noun or a verb (安心する). ⚠️ Haruka's Voice Column: 'Hearing that you've got peace of mind makes me... I mean, it's good that you aren't stressing, okay?! It's not like I was checking my phone every five minutes to see if you got home safely! Dummy!' / 【ハルカ部長のワンポイント指導】『あんたの顔を見たら、なんだか安心（あんしん）しちゃった...。って、な、何言わせるのよバカ！単にアシスタントが倒れたら私の仕事が滞るから心配だっただけなんだからね！』",
    "exampleJa": "連絡が取れて安心しました。",
    "exampleEn": "I was relieved to hear from you.",
    "demoQuestions": [
      {
        "question": "彼が無事だと聞いて、とても_______しました。",
        "choices": [
          "安心",
          "緊張",
          "失敗",
          "成功"
        ],
        "answers": [
          "安心"
        ],
        "explanation": {
          "ja": "彼の身を案じていたが、無事だと分かって「心配がなくなる」ので、「安心」が適切です。ハルカ部長：『無事だと分かって安心（あんしん）したわ。連絡もしないで勝手に消えるなんて、心配かけるのにも程があるんだからね！』",
          "en": "One was worried about him, but learning he is safe brings 'relief' (anshin). Haruka: 'I'm relieved to know you're safe. Vanishing without contacting me... you really caused too much worry!'"
        }
      },
      {
        "question": "仕事が終わって_______して家に帰りました。",
        "choices": [
          "安心",
          "我慢",
          "感動",
          "想像"
        ],
        "answers": [
          "安心"
        ],
        "explanation": {
          "ja": "仕事という責任から解放され、心が「落ち着く」ので、「安心」が適切です。ハルカ部長：『仕事が終わって安心（あんしん）して帰る？いいわね。でも、明日の予習も忘れないでおきなさいよ！』",
          "en": "Being freed from work responsibilities brings 'peace of mind' (anshin), allowing one to return home calmly. Haruka: 'Relieved to go home after work? Must be nice. But don't forget to prepare for tomorrow, okay?!'"
        }
      }
    ],
    "color": "#27ae60"
  },`;

const originalShinpaiPattern = `  "心配": {
    "word": "心配",
    "reading": "しんぱい (shinpai)",
    "meaning": "worry, anxiety, concern",
    "level": "N3",
    "nuance": "Can be used as a noun (心配) or as a する-verb (心配する) meaning 'to worry'. Often used when expressing concern for someone or about a situation.",
    "exampleJa": "家族のことが心配です。",
    "exampleEn": "I'm worried about my family.",
    "demoQuestions": [
      {
        "question": "試験の結果が_______て、夜も眠れませんでした。",
        "choices": [
          "心配し",
          "心配で",
          "心配したく",
          "心配しすぎ"
        ],
        "answers": [
          "心配で"
        ],
        "explanation": {
          "ja": "「心配で眠れない」は、心配によって眠れない状態を表す一般的な表現です。",
          "en": "'Shinpai de nemurenai' is a common expression to indicate being unable to sleep due to worry."
        }
      },
      {
        "question": "彼はいつも小さいことを_______います。",
        "choices": [
          "心配して",
          "心配してて",
          "心配しては",
          "心配しても"
        ],
        "answers": [
          "心配して"
        ],
        "explanation": {
          "ja": "「心配しています」は、継続的な状態や習慣を表す適切な動詞の形です。",
          "en": "'Shinpai shite imasu' is the appropriate verb form to express a continuous state or habit."
        }
      }
    ],
    "color": "#e74c3c"
  },`;

const newShinpai = `  "心配": {
    "word": "心配",
    "reading": "しんぱい (shinpai)",
    "meaning": "worry, anxiety, concern",
    "level": "N3",
    "nuance": "Can be used as a noun (心配) or as a する-verb (心配する) meaning 'to worry'. Often used when expressing concern for someone or about a situation. ⚠️ Haruka's Voice Column: 'You made me worry (心配) so much! Don't you dare vanish without telling me where you're going! ...I-It's just that it would affect our project schedule, that's all!' / 【ハルカ部長のワンポイント指導】『あんたが遅刻するから、心配（しんぱい）で胃が痛くなったんだからね！別に、あんたの身を案じてるわけじゃないわ！ただ遅れて仕事を待たされたら大迷惑だって言ってるの！』",
    "exampleJa": "家族のことが心配です。",
    "exampleEn": "I'm worried about my family.",
    "demoQuestions": [
      {
        "question": "試験の結果が_______て、夜も眠れませんでした。",
        "choices": [
          "心配し",
          "心配で",
          "心配したく",
          "心配しすぎ"
        ],
        "answers": [
          "心配で"
        ],
        "explanation": {
          "ja": "「心配で眠れない」は、心配によって眠れない状態を表す一般的な表現です。ハルカ部長：『試験の結果が心配で眠れなかった？...ふ、ふん、仕方ないわね。明日、一緒に自己採点してあげるから早く寝なさい！』",
          "en": "'Shinpai de nemurenai' is a common expression to indicate being unable to sleep due to worry. Haruka: 'Worried about the exam results and couldn't sleep? ...Hmph, fine. I'll help you score it tomorrow, so just go to sleep already!'"
        }
      },
      {
        "question": "彼はいつも小さいことを_______います。",
        "choices": [
          "心配して",
          "心配してて",
          "心配しては",
          "心配しても"
        ],
        "answers": [
          "心配して"
        ],
        "explanation": {
          "ja": "「心配しています」は、継続的な状態や習慣を表す適切な動詞の形です。ハルカ部長：『彼がいつも小さいことを心配して（しんぱいして）いるって？それは慎重でいいことよ。あんたみたいにノー天気なほうがいらいらするわ！』",
          "en": "'Shinpai shite imasu' is the appropriate verb form to express a continuous state or habit. Haruka: 'He's always worrying about small things? That's just being careful, which is good. People as carefree as you make me so irritated!'"
        }
      }
    ],
    "color": "#e74c3c"
  },`;

const normalize = str => str.replace(/\r\n/g, '\n').trim();

let normContent = content.replace(/\r\n/g, '\n');
let normAnshinPattern = normalize(originalAnshinPattern);
let normShinpaiPattern = normalize(originalShinpaiPattern);

if (normContent.includes(normAnshinPattern)) {
  console.log('Found "安心" object pattern! Replacing...');
  normContent = normContent.replace(normAnshinPattern, newAnshin.trim());
} else {
  console.error('Error: "安心" pattern not matched perfectly. Trying exact fallback...');
  const anshinNuanceRegex = /"安心":\s*\{\s*"word":\s*"安心",[\s\S]*?"color":\s*"#27ae60"\s*\}/;
  if (anshinNuanceRegex.test(normContent)) {
     console.log('Regex matched "安心"! Replacing...');
     normContent = normContent.replace(anshinNuanceRegex, newAnshin.trim());
  } else {
     console.error('Regex also failed for "安心"!');
  }
}

if (normContent.includes(normShinpaiPattern)) {
  console.log('Found "心配" object pattern! Replacing...');
  normContent = normContent.replace(normShinpaiPattern, newShinpai.trim());
} else {
  console.error('Error: "心配" pattern not matched perfectly. Trying exact fallback...');
  const shinpaiNuanceRegex = /"心配":\s*\{\s*"word":\s*"心配",[\s\S]*?"color":\s*"#e74c3c"\s*\}/;
  if (shinpaiNuanceRegex.test(normContent)) {
     console.log('Regex matched "心配"! Replacing...');
     normContent = normContent.replace(shinpaiNuanceRegex, newShinpai.trim());
  } else {
     console.error('Regex also failed for "心配"!');
  }
}

fs.writeFileSync(targetFilePath, normContent, 'utf8');
console.log('Successfully patched seo_vocab_n3.js with 安心 & 心配!');
