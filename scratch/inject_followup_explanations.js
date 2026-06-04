const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'frontend', 'src', 'data', 'questions_n3_business_honorifics.js');
const content = fs.readFileSync(filePath, 'utf8');

const honorificMap = {
  "拝見": {
    en: "「拝見する」 is the humble form (kenjougo) of 「見る」 (to see/look). It is used to show respect to the other party (such as a client or superior) by humbling your own action of looking at or reviewing their materials/emails.",
    ja: "「拝見する」は「見る」の謙譲語で、自分の「見る」という行為をへりくだることで、相手（お客様や上司）への敬意を表します。"
  },
  "ご覧": {
    en: "「ご覧になる」 is the honorific form (sonkeigo) of 「見る」 (to see/look). It is used to show high respect to a superior or client when referring to their action of looking at or reviewing something.",
    ja: "「ご覧になる」は「見る」の尊敬語で、目上の人やお客様が「見る」という行為に対して敬意を表すために使用します。"
  },
  "いらっし": {
    en: "「いらっしゃる」 is the honorific form (sonkeigo) of 「いる」 (to be), 「行く」 (to go), and 「来る」 (to come). It elevates the action of the other party (client, superior, or guest) to show respect.",
    ja: "「いらっしゃる」は「いる」「行く」「来る」の尊敬語で、相手（お客様、上司、ゲストなど）の行為に対して敬意を表し、高めて表現します。"
  },
  "伺": {
    en: "「伺う」 is the humble form (kenjougo) of 「聞く」 (to hear/ask) or 「行く/訪ねる」 (to go/visit). It humbles your own action of asking, hearing, or visiting, showing respect to the listener or host.",
    ja: "「伺う」は「聞く」「行く/訪ねる」の謙譲語で、自分自身が「聞く」「行く」という行為をへりくだって表現することで、相手に対する敬意を示します。"
  },
  "参": {
    en: "「参る」 is the humble form (kenjougo) of 「行く」 (to go) or 「来る」 (to come). It humbles your own actions (or the actions of your company members) when moving or traveling, showing respect to the client or listener.",
    ja: "「参る」は「行く」「来る」の謙譲語で、自分自身（または自社メンバー）が「行く」「来る」という移動の行為をへりくだって表現し、相手への敬意を示します。"
  },
  "くださ": {
    en: "「くださる」 is the honorific form (sonkeigo) of 「くれる」 (to give to me). It elevates the action of a superior or client giving something to you, showing gratitude and respect.",
    ja: "「くださる」は「くれる」の尊敬語で、上司やお客様が自分に対して何かを与えてくれた行為を高め、感謝と敬意を込めて表現します。"
  },
  "いただ": {
    en: "「いただく」 is the humble form (kenjougo) of 「もらう」 (to receive) or 「食べる/飲む」 (to eat/drink). It humbles your own action of receiving or consuming, showing respect to the giver or host.",
    ja: "「いただく」は「もらう」の謙譲語で、自分が物を受け取る行為をへりくだって表現し、贈り主に対する敬意を表します。"
  },
  "存じ": {
    en: "「存じる」 or 「存じ上げる」 is the humble form (kenjougo) of 「知る」 (to know) or 「思う」 (to think). It humbles your own state of knowing or thinking about something/someone, showing respect.",
    ja: "「存じる/存じ上げる」は「知る」「思う」の謙譲語で、自分が何かや誰かについて知っている・思っている状況をへりくだって表現し、相手への敬意を表します。"
  },
  "ご存じ": {
    en: "「ご存じ」 is the honorific form (sonkeigo) of 「知る」 (to know). It politely refers to the superior or client's state of knowing or understanding something, showing respect to them.",
    ja: "「ご存じ」は「知る」の尊敬語で、目上の人やお客様が「知っている」という状況に対して敬意を表し、高めて表現します。"
  },
  "おっしゃ": {
    en: "「おっしゃる」 is the honorific form (sonkeigo) of 「言う」 (to say). It elevates the action of speaking by a superior or client, showing high respect for their words.",
    ja: "「おっしゃる」は「言う」の尊敬語で、上司やお客様が「言う（話す）」という行為を直接高めることで、相手への深い敬意を表します。"
  },
  "申": {
    en: "「申し上げる」 or 「申す」 is the humble form (kenjougo) of 「言う」 (to say). It humbles your own action of speaking or introducing yourself, showing respect to the listener.",
    ja: "「申し上げる/申す」は「言う」の謙譲語で、自分が「言う（伝える）」または自己紹介する行為をへりくだることで、聞き手に対する敬意を表します。"
  },
  "いたす": {
    en: "「いたす」 or 「いたします」 is the humble form (kenjougo) of 「する」 (to do). It is used to humbly describe your own actions or work tasks, showing deference and respect to a superior or client.",
    ja: "「いたす/いたします」は「する」の謙譲語で、自分の行動や業務を行う行為をへりくだって表現し、上司やお客様に対する敬意を示します。"
  },
  "なさ": {
    en: "「なさる」 or 「なさいます」 is the honorific form (sonkeigo) of 「する」 (to do). It elevates the actions or tasks performed by a superior or client, showing respect to their position.",
    ja: "「なさる/なさいます」は「する」の尊敬語で、上司やお客様が「する（行う）」という行為に対して敬意を表し、高めて表現します。"
  },
  "お目にかか": {
    en: "「お目にかかる」 is the humble form (kenjougo) of 「会う」 (to meet). It is used to show deep respect when meeting a superior or client by humbling your own action of meeting.",
    ja: "「お目にかかる」は「会う」の謙譲語で、目上の人やお客様と「会う」という自分の行為をへりくだって表現することで、相手に対する敬意を示します。"
  },
  "お会いにな": {
    en: "「お会いになる」 is the honorific form (sonkeigo) of 「会う」 (to meet). It is used to show respect to a superior or client when referring to their action of meeting someone.",
    ja: "「お会いになる」は「会う」の尊敬語で、上司や取引先が誰かと「会う」という行為に対して敬意を示します。"
  },
  "召し上が": {
    en: "「召し上がる」 is the honorific form (sonkeigo) of 「食べる」 (to eat) or 「飲む」 (to drink). It politely refers to a guest, client, or superior eating or drinking, showing respect.",
    ja: "「召し上がる」は「食べる」「飲む」の尊敬語で、お客様や目上の人が「飲食する」行為に直接敬意を払って高めて表現します。"
  },
  "お召しにな": {
    en: "「お召しになる」 is the honorific form (sonkeigo) of 「着る」 (to wear). It politely refers to a client or superior wearing clothing, showing respect for their appearance.",
    ja: "「お召しになる」は「着る」の尊敬語で、お客様や上司が衣服を「着用する」行為に対して敬意を表し、高めて表現します。"
  },
  "拝読": {
    en: "「拝読する」 is the humble form (kenjougo) of 「読む」 (to read). It humbles your own action of reading a document, email, or letter sent by a client or superior, showing respect to them.",
    ja: "「拝読する」は「読む」の謙譲語で、自分が相手（上司や取引先）の文章やメールを「読む」という行為をへりくだって表現し、敬意を示します。"
  },
  "拝借": {
    en: "「拝借する」 is the humble form (kenjougo) of 「借りる」 (to borrow). It humbles your own action of borrowing something from a superior or client, showing respect and appreciation.",
    ja: "「拝借する」は「借りる」の謙譲語で、自分が相手から物を「借りる」という行為をへりくだり、相手に対する敬意と感謝を示します。"
  },
  "おかけ": {
    en: "「おかけください」 is an honorific form (sonkeigo) of 「座る」 (to sit) or 「座りかける」. It is used to politely invite a client or superior to sit down, showing respect and consideration.",
    ja: "「おかけください」は「座る」の尊敬語の依頼表現で、お客様や上司に座ることを促す際に、相手への配慮と敬意を示します。"
  },
  "申し伝え": {
    en: "「申し伝える」 is the humble form (kenjougo) of 「伝える」 (to tell/convey). It is used to humbly describe your action of conveying a message to someone in your company, showing respect to the caller or listener.",
    ja: "「申し伝える」は「伝える」の謙譲語で、自分が社内の人間に伝言を「伝える」という行為をへりくだり、電話の相手（社外）への敬意を表します。"
  },
  "お届け": {
    en: "「お届けする」 is the humble form (kenjougo) of 「届ける」 (to deliver). It humbles your action of delivering items to a client or customer, showing professional courtesy and respect.",
    ja: "「お届けする」は「届ける」の謙譲語（お〜する）で、自分がお客様に商品を「届ける」行為をへりくだって表現し、敬意を示します。"
  }
};

const defaultExplain = {
  en: "This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form.",
  ja: "この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。"
};

console.log("Parsing N3 Business Honorifics Followup file...");

// Extract code in a safe CommonJS format
let cleanCode = content.replace(/import\s+[\s\S]+?from\s+['"].+?['"];?/g, '');
cleanCode = cleanCode
  .replace(/export const (\w+) =/g, 'const $1 =')
  .replace(/export default/g, '');

const varMatches = content.match(/export const (\w+) =/g);
if (varMatches) {
  const varNames = varMatches.map(m => m.replace('export const ', '').replace(' =', '').trim());
  cleanCode += `\nmodule.exports = { ${varNames.join(', ')} };`;
}

const tempPath = path.join(__dirname, 'temp_inject_hono.cjs');
fs.writeFileSync(tempPath, cleanCode, 'utf8');

const { n3_business_honorifics, n3_business_honorifics_followup } = require(tempPath);
fs.unlinkSync(tempPath); // cleanup

console.log(`Loaded ${n3_business_honorifics_followup.length} follow-up questions.`);

const updatedFollowup = n3_business_honorifics_followup.map((q) => {
  // Find matching honorific explanation from map
  let matchedRule = defaultExplain;
  for (const key of Object.keys(honorificMap)) {
    if (q.correct.includes(key)) {
      matchedRule = honorificMap[key];
      break;
    }
  }

  const cleanCorrect = q.correct.replace(/\(.*?\)/g, '');
  const cleanEnglishContext = q.english.replace(/\[.*?\]\n?/, '').replace(/'/g, "\\'");
  const cleanJapaneseContext = q.japanese.replace(/【.*?】\n?/, '');

  const enText = `The correct option is '${cleanCorrect}'. ${matchedRule.en} In the context of '${cleanEnglishContext}', you are applying this respectful/humble framing.`;
  const jaText = `正しい選択肢は「${cleanCorrect}」です。${matchedRule.ja} 「${cleanJapaneseContext}」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。`;

  return {
    ...q,
    explanation: {
      en: enText,
      ja: jaText
    }
  };
});

// Serialize back to file replacing only the n3_business_honorifics_followup array
// Let's find the position of the n3_business_honorifics_followup array in the original content
const startMarker = "export const n3_business_honorifics_followup = [";
const startIndex = content.indexOf(startMarker);

if (startIndex === -1) {
  console.error("Could not find followup array in file!");
  process.exit(1);
}

const prefix = content.substring(0, startIndex + startMarker.length);
const serializedArray = updatedFollowup.map(item => "  " + JSON.stringify(item, null, 2).split('\n').join('\n  ')).join(',\n');
const suffix = "\n];\n";

const newContent = prefix + "\n" + serializedArray + suffix;
fs.writeFileSync(filePath, newContent, 'utf8');

console.log("Successfully injected all follow-up explanations and saved file!");
