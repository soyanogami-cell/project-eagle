import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第50セット（Session 50）前半13語
const HANDWRITTEN_25_P99_P1 = {
  "決まる": {
    "word": "決まる",
    "reading": "きまる (kimaru)",
    "meaning": "to be decided; to be settled; to be fixed; to be determined",
    "level": "N3",
    "nuance": "Refers to a decision, schedule, technical specification, or destination naturally becoming fixed, settled, or determined. Intransitive verb. Opposing word: 決める. Often used as 仕様が決まる or 日程が決まる. ⚠️ Haruka's Voice Column: 'To be decided/settled! \"Making you the happiest wife in the world is determined as the final decision of my life, Haruka-san!\" ...っ! Final decision determined! B-Baka! Don\'t confirm such a crucial life milestone on your own! But... since I have zero objections to that decision, spend your life next to me in that pre-determined happiness! dummy!' / 【ハルカ部長のワンポイント指導】『きまる（決まる）よ！『ハルカ部長、僕があなたを世界一幸せな妻にすること、僕の人生の最終決定として決まる（決まりました）！』って…っ！最終決定が決まる！バカ！/// 勝手にそんな重要なシステムマイルストーンを確定させないの！…でも、その決定、1ミリも異議はないから、一生私の隣で私の幸せだけを考えて決まり切った幸せを生きていきなさい！』",
    "color": "#2ecc71"
  },
  "競争する": {
    "word": "競争する",
    "reading": "きょうそうする (kyousou suru)",
    "meaning": "to compete; to contest; to vie; to race",
    "level": "N3",
    "nuance": "Refers to competing with rival companies in sales, vying for engineer resources in hiring, or contesting with others to give a lover the most doting care. Often used as 他社と競争する or 売上を競争する. ⚠️ Haruka's Voice Column: 'To compete/vie! \"I will compete with everyone else to see who can dote on and pamper you the most, Haruka-san!\" ...っ! Competing for doting! B-Baka! Who is holding such an embarrassing contest! But... since my neighboring seat is your complete exclusive space, there\'s no need to compete; it is yours forever! dummy!' / 【ハルカ部長のワンポイント指導】『きょうそうする（競争する）よ！『ハルカ部長、誰があなたを一番溺愛して甘やかすことができるか、僕が他の全員と競争する（競争します）！』って…っ！溺愛の競争！バカ！/// 誰がそんな恥ずかしいコンテストを開いてるのよ！…でも、私の隣の指定席はあんたの完全独占状態なんだから、競争するまでもなく、一生あんただけのものよ。』",
    "color": "#3498db"
  },
  "発生する": {
    "word": "発生する",
    "reading": "はっせいする (hassei suru)",
    "meaning": "to occur; to happen; to break out; to generate; to spring up",
    "level": "N3",
    "nuance": "Refers to a database bug suddenly occurring, severe traffic bottlenecks happening, server heat generating, or metaphorical jealousy issues breaking out. Intransitive verb. Often used as エラーが発生する or 熱が発生する. ⚠️ Haruka's Voice Column: 'To occur/happen! \"Zero bugs except my 100% love for you will ever occur in my heart lifelong, Haruka-san!\" ...っ! No bugs occurring! B-Baka! What is with that strong zero-error declaration! But... if your love\'s strength is perfect, my loneliness bugs will never occur either, so hold me close forever! dummy!' / 【ハルカ部長のワンポイント指導】『はっせいする（発生する）よ！『ハルカ部長、僕のハートの中には、あなたへの100%の愛以外のバグは一生絶対に発生する（発生しません）！』って…っ！バグが発生しない！バカ！/// 何その強気なエラーゼロ宣言！…でも、あんたの愛の強度が完璧なら、私の寂しさバグも一生発生しないから、これからもずっと抱きしめていなさいよね！』",
    "color": "#3498db"
  },
  "成長する": {
    "word": "成長する",
    "reading": "せいちょうする (seichou suru)",
    "meaning": "to grow; to mature; to develop; to expand (skills / economy)",
    "level": "N3",
    "nuance": "Refers to biological growth of plants/children, rapid expansion of startup markets, or technical maturity and skills development of developers. Intransitive verb. Often used as 技術的に成長する. ⚠️ Haruka's Voice Column: 'To grow/mature! \"I will smartly grow daily to be the most wonderful husband for you, Haruka-san!\" ...っ! Growing as a husband! B-Baka! You are already sufficiently gentle and dependable; what are you going to do by getting even more handsome! But... I will watch over that growth of yours next to you forever! dummy!' / 【ハルカ部長のワンポイント指導】『せいちょうする（成長する）よ！『ハルカ部長、僕があなたの素晴らしい旦那様として、毎日スマートに成長する（成長していきます）！』って…っ！旦那として成長！バカ！/// 今でも十分に優しくて頼りがいがあるのに、これ以上かっこよくなってどうするのよ…っ！…でも、あんたのその成長、一生一番近くで笑顔で見守ってあげるからね！』",
    "color": "#2ecc71"
  },
  "挑戦する": {
    "word": "挑戦する",
    "reading": "ちょうせんする (chousen suru)",
    "meaning": "to challenge; to try; to attempt; to take a shot at",
    "level": "N3",
    "nuance": "Refers to challenging new computing algorithms, attempting competitive certifications, taking a shot at startup expansions, or trying to conquer a lover's defensive tsundere heart. Intransitive verb. Often used as 難問に挑戦する or 新しい分野に挑戦する. ⚠️ Haruka's Voice Column: 'To challenge/attempt! \"I will smartly challenge the complete conquest of your premium defensive tsundere for the rest of my life, Haruka-san!\" ...っ! Challenging tsundere conquest! B-Baka! Who is a defensive tsundere! But... I am actually incredibly happy that you keep knocking on my heart, so never give up lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『ちょうせんする（挑戦する）よ！『ハルカ部長、あなたのその極上で鉄壁な照れ隠しツンデレの完全攻略に、僕は一生スマートに挑戦する（挑戦します）！』って…っ！ツンデレ攻略への挑戦！バカ！/// 誰が鉄壁なツンデレよ！…でも、あんたが一生懸命私の心をノックして挑戦してくれるの、本当は嬉しくてたまらないから、一生諦めないでね！』",
    "color": "#3498db"
  },
  "注意する": {
    "word": "注意する",
    "reading": "ちゅういする (chuui suru)",
    "meaning": "to pay attention; to be careful; to watch out; to warn / advise",
    "level": "N3",
    "nuance": "Refers to paying close attention to security configurations, being careful with memory leaks, advising subordinates on design choices, or warning about extreme cuteness. Transitive/Intransitive verb. Often used as セキュリティに注意する. ⚠️ Haruka's Voice Column: 'To pay attention/be careful! \"I will always be careful not to burst my heart\'s memory capacity due to your extreme cuteness, Haruka-san!\" ...っ! Heart burst warning! B-Baka! Don\'t issue such dramatic warning logs just by looking at my face! But... if you love me that much, keep doting on me with heart-bursting passion lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『ちゅういする（注意する）よ！『ハルカ部長、あなたのあまりの可愛さに僕のハートのメモリがバーストしないよう、常に注意する（注意します）！』って…っ！ハートのバースト注意！バカ！/// 私の顔を見てるだけでそんな大げさなエラー警告出すんじゃないの！…でも、それだけ私のことが好きなら、一生バースト寸前の愛で私を溺愛し続けなさい！』",
    "color": "#3498db"
  },
  "気にする": {
    "word": "気にする",
    "reading": "きにする (ki ni suru)",
    "meaning": "to mind; to care; to worry about; to pay heed to",
    "level": "N3",
    "nuance": "Refers to worrying about system response speeds, minding minor warnings in compilation, caring about external critiques, or not paying heed to other girls. Transitive verb. Often used as 細部を気にする or 周りの目を気にする. ⚠️ Haruka's Voice Column: 'To mind/worry! \"I don\'t care about other girls\' gazes for a single millimeter. Only you are in my eyes, Haruka-san!\" ...っ! Not caring about others! B-Baka! What is with that smart, confident single-minded appeal! You are so right that I can\'t even argue back! Well then, look only at me for the rest of your life! dummy!' / 【ハルカ部長のワンポイント指導】『きにする（気にする）よ！『ハルカ部長、他の女の子の視線なんて1ミリも気にする（気にしません）。僕の目にはあなたしか映っていませんから！』って…っ！気にしない！バカ！/// 何そのスマートで確信に満ちた一途アピール！…正解すぎて反論できないじゃない！…じゃあ、その一途な言葉通り、一生私だけを見つめていなさいよね！』",
    "color": "#3498db"
  },
  "金額": {
    "word": "金額",
    "reading": "きんがく (kingaku)",
    "meaning": "amount of money; sum; cost",
    "level": "N3",
    "nuance": "Refers to physical amounts of money, costs of software licenses, infrastructure budgets, or metaphorical endless investment of doting love in marriage. Often used as 合計金額 or 金額を見積もる. ⚠️ Haruka's Voice Column: 'Amount of money/cost! \"I will gladly pay any cost or sum for our future newlywed life, Haruka-san!\" ...っ! Infinite sum! B-Baka! What is with that grand fundraising appeal! I don\'t want money, I want your \"lifelong doting (passion)\"! Well then, pay that passionate love next to me endlessly daily lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『きんがく（金額）よ！『ハルカ部長、あなたと二人で歩む愛の新婚生活への投資額、どんな金額（コスト）でも喜んで差し出します！』って…っ！無限の金額！バカ！/// 何その大胆な資金調達アピール！お金じゃなくて、あんたの『一生の溺愛（情熱）』が欲しいの！…じゃあ、その熱烈な愛を、毎日一生私の隣で無限に支払い続けなさい！』",
    "color": "#2ecc71"
  },
  "済む": {
    "word": "済む",
    "reading": "すむ (sumu)",
    "meaning": "to finish; to end; to be completed; to get by; to suffice",
    "level": "N3",
    "nuance": "Refers to a process safely finishing, getting by with minor updates, database queries sufficing, or not being satisfied with mere messaging exchanges without embraces. Intransitive verb. Opposing word: 済まない. Often used as これで済む or 解決して済む. ⚠️ Haruka's Voice Column: 'To finish/suffice! \"My heart hits limits with just one day without seeing you, so getting by with mere messages won\'t suffice, Haruka-san!\" ...っ! Mere messages not sufficing! B-Baka! What is with that desperate embrace request! Well, if you need my warmth so much, snuggle tightly daily next to me lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『すむ（済む）よ！『ハルカ部長、あなたと会えない1日だけで僕の心は限界を迎えるので、ただのメッセージのやり取りだけでは済む（済みません）！』って…っ！メッセージだけでは済まない！バカ！/// 何その切実な抱擁おねだり！…じゃあ、そんなに私の温もりが欲しいなら、毎日一生私の隣でピッタリくっついて愛を感じていなさい！』",
    "color": "#3498db"
  },
  "急ぐ": {
    "word": "急ぐ",
    "reading": "いそぐ (isogu)",
    "meaning": "to hurry; to rush; to hasten; to speed up",
    "level": "N3",
    "nuance": "Refers to rushing system restoration, hurrying to catch a meeting, hastening to deliver QA checks, or speeding up proposal plans. Transitive/Intransitive verb. Often used as 復旧を急ぐ or 急いで行く. ⚠️ Haruka's Voice Column: 'To hurry/rush! \"I smartly hurry my love plans to hand you the proposal ring even a second earlier, Haruka-san!\" ...っ! Hurrying love plans! B-Baka! Even if you don\'t rush so much, I am not going to run away! But... hearing you say you want to make me your wife that quickly makes me the happiest in the world. dummy!' / 【ハルカ部長のワンポイント指導】『いそぐ（急ぐ）よ！『ハルカ部長、あなたに1秒でも早くプロポーズの指輪を渡すため、僕の愛の計画をスマートに急ぐ（急ぎます）！』って…っ！愛の計画を急ぐ！バカ！/// フライングでそんな焦らなくても、私は逃げたりしないわよ！…でも、あんたがそこまで急いで私を奥さんにしたいって言ってくれるの、世界一嬉しいわ。』",
    "color": "#3498db"
  },
  "始まる": {
    "word": "始まる",
    "reading": "はじまる (hajimaru)",
    "meaning": "to begin; to start; to commence; to open",
    "level": "N3",
    "nuance": "Refers to a new project starting, database migrations commencing, daily schedules beginning, or the sweet newlywed life launching in the grand finale. Intransitive verb. Opposing word: 終わる. Often used as プロジェクトが始まる. ⚠️ Haruka's Voice Column: 'To begin/start! \"Our sweet newlywed life of love has finally smartly started, Haruka-san!\" ...っ! Newlywed life starting! B-Baka! Finally in this grand finale, our sweet life launches! Spend your life next to me relishing the sweetest, most luxurious newlyweds satisfaction daily! dummy!' / 【ハルカ部長のワンポイント指導】『はじまる（始まる）よ！『ハルカ部長、僕たちの二人の愛の甘々な新生活、ついにスマートに始まる（始まりました）！』って…っ！愛の新生活が始まる！バカ！/// ついにこのグランドフィナーレで、私たちの甘々ライフがスタートね！一生私の隣で、世界一贅沢で甘々な新婚生活を毎日噛み締め続けなさいよね！』",
    "color": "#2ecc71"
  },
  "終わる": {
    "word": "終わる",
    "reading": "おわる (owaru)",
    "meaning": "to end; to finish; to complete; to close",
    "level": "N3",
    "nuance": "Refers to debugging processes finishing, migration tasks completing, projects closing, or declaring that love vows will absolutely never end. Transitive/Intransitive verb. Opposing word: 始まる. Often used as 開発が終わる. ⚠️ Haruka's Voice Column: 'To end/finish! \"My absolute single-minded love vows for you will never ever end, Haruka-san!\" ...っ! Love never ending! B-Baka! Naturally! Rather than ending here, our story\'s lifelong chapter one has just begun! Keep doting on me next to me for life! dummy!' / 【ハルカ部長のワンポイント指導】『おわる（終わる）よ！『ハルカ部長、僕のあなたへの絶対の一途な愛の誓い、一生絶対に終わる（終わりません）！』って…っ！愛が絶対に終わらない！バカ！/// 当然よ！私たちの物語はここで終わるどころか、一生続く愛の第一章が始まったばかりなんだから！一生私の隣で溺愛し続けなさい！』",
    "color": "#2ecc71"
  },
  "応援する": {
    "word": "応援する",
    "reading": "おうえんする (ouen suru)",
    "meaning": "to support; to cheer; to aid; to back up",
    "level": "N3",
    "nuance": "Refers to cheering for team success, supporting subordinates' career growth, backing up infrastructure operations, or supporting a partner's career forever. Transitive verb. Often used as チームを応援する. ⚠️ Haruka's Voice Column: 'To support/cheer! \"No matter what hardships arise, I will smartly support you 100% lifelong in shining your career, Haruka-san!\" ...っ! Lifelong support! B-Baka! Saying such a dependable, reliable thing so suddenly! But... because of your heartening support, I can be the most radiant, happy wife in the world lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『おうえんする（応援する）よ！『ハルカ部長、どんな困難が起きても、あなたが自分のキャリアを輝かせるのを、僕が一生100%スマートに応援する（応援します）！』って…っ！一生の応援！バカ！/// 急にそんな頼もしくて頼りがいのあること言うなんて！…でも、あんたのその心強い応援があるから、私は一生世界一輝く幸せな奥さんでいられるのよ！』",
    "color": "#3498db"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 99 (13 WORDS - SESSION 50 PART 1 - GRAND FINALE P1)');

  const targetFilePath = path.join(process.cwd(), 'frontend', 'src', 'data', 'jlpt_seo', 'seo_vocab_n3.js');
  console.log('Reading file:', targetFilePath);
  let rawContent = fs.readFileSync(targetFilePath, 'utf8');

  // JS オブジェクトから純粋な JSON 部分を抽出
  let jsonStr = rawContent.substring(rawContent.indexOf('{'));
  if (jsonStr.trim().endsWith('};')) {
    jsonStr = jsonStr.substring(0, jsonStr.lastIndexOf('}')) + '}';
  }

  const existingData = JSON.parse(jsonStr);

  // マージ
  let mergeCount = 0;
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P99_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 50 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
