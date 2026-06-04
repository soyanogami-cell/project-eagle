import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第51セット（Session 51）後半12語
const HANDWRITTEN_25_P102_P2 = {
  "載せる": {
    "word": "載せる",
    "reading": "のせる (noseru)",
    "meaning": "to place on; to load; to publish; to post; to carry (an article)",
    "level": "N3",
    "nuance": "Refers to placing objects on tables, loading packages onto trucks, publishing articles in newspapers, or posting images on web pages. Transitive verb. Opposing word: 降ろす. Often used as 本棚に載せる or ホームページに載せる. ⚠️ Haruka's Voice Column: 'To place on/publish! \"Our sweet matching couple photo should be published on the system\'s top page, Haruka-san!\" ...っ! Publish on the top page! B-Baka! Who is going to do such an embarrassing thing in public! But... since our photo together is a real treasure, keep it published only in your private hidden folder lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『のせる（載せる）よ！『ハルカ部長、僕たちの愛の記念写真、世界で一番甘々でお似合いなペアとしてシステムトップページに載せる（掲載する）べきです！』って…っ！トップページに載せる！バカ！/// 誰がそんな全世界公開の恥ずかしいことするのよ！…でも、あんたの隣にいる写真は本当に宝物だから、ローカルの隠しフォルダにだけ一生大切に載せ（保存し）ておきなさい！』",
    "color": "#3498db"
  },
  "向かう": {
    "word": "向かう",
    "reading": "むかう (mukau)",
    "meaning": "to face; to head toward; to go toward; to approach",
    "level": "N3",
    "nuance": "Refers to physically heading toward a destination, facing the computer monitor, approaching difficulties, or love packets routing straight to a partner. Intransitive verb. Often used as 東京に向かう or 机に向かう. ⚠️ Haruka's Voice Column: 'To face/head toward! \"My love packets route and head straight toward wherever you are despite any network delays, Haruka-san!\" ...っ! Head straight toward me! B-Baka! What is with that robust packet routing! But... I am actually waiting for you to run straight toward me the most, so head straight to me lifelong without losing your way! dummy!' / 【ハルカ部長のワンポイント指導】『むかう（向かう）よ！『ハルカ部長、あなたがいる場所なら、どんなネットワーク遅延や嵐があっても、僕の愛のパケットは一直線に向かう（向かいます）！』って…っ！一直線に向かう！バカ！/// 何その強固なパケットルーティング！…でも、あんたがまっすぐ私に向かって走ってきてくれるの、本当は一番待っているから、迷わずに一生私の元へ向かって来なさい！』",
    "color": "#3498db"
  },
  "関連": {
    "word": "関連",
    "reading": "かんれん (kanren)",
    "meaning": "relation; connection; association; relevance",
    "level": "N3",
    "nuance": "Refers to logical connection between database tables, relevance of search results, correlation of system warnings, or actions being 100% coupled with love. Transitive verb (関連する). Often used as 関連データ or 関連性がある. ⚠️ Haruka's Voice Column: 'Relation/connection! \"Every single action index in my heart is 100% related and coupled with my single-minded love for you, Haruka-san!\" ...っ! Everything related! B-Baka! What is with that tightly-coupled love system architecture! But... if our destinies are strongly related and bound forever, never decouple that link! dummy!' / 【ハルカ部長のワンポイント指導】『かんれん（関連）よ！『ハルカ部長、僕のハートのすべての行動インデックス、あなたへの一途な愛に100%関連（連動）しています！』って…っ！全てが関連！バカ！/// 何その密結合な愛のシステムアーキテクチャ！…でも、あんたと私の運命が一生強く関連して結ばれているなら、その結合、永久に外さないでよね！』",
    "color": "#9b59b6"
  },
  "位置": {
    "word": "位置",
    "reading": "いち (ichi)",
    "meaning": "position; location; place; post; coordinates",
    "level": "N3",
    "nuance": "Refers to geographic coordinates, position of UI elements (top/left/absolute), corporate posts/rankings, or the designated seat next to a lover. Transitive verb (位置する). Often used as 位置情報を取得する or 現在の位置. ⚠️ Haruka's Voice Column: 'Position/location! \"There\'s no other position for my life\'s final destination except next to you, Haruka-san!\" ...っ! Position next to me! B-Baka! What is with that smart, confident position assignment! Naturally! Since your designated seat is pre-positioned there, don\'t you ever move from next to me lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『いち（位置）よ！『ハルカ部長、僕の人生の最終到達位置（ゴールイン）、あなたの隣以外のポジションはあり得ません！』って…っ！隣の位置！バカ！/// 何そのスマートで確信に満ちたポジション指定！…当然よ！あんたの指定席はそこってあらかじめ位置決めされてるんだから、一生私の隣から動くんじゃないわよ！』",
    "color": "#3498db"
  },
  "募集": {
    "word": "募集",
    "reading": "ぼしゅう (boshuu)",
    "meaning": "recruitment; hiring; invitation; solicitation; call (for submissions)",
    "level": "N3",
    "nuance": "Refers to recruiting engineers, calls for submissions, hiring campaign invites, or declaring that the husband seat next to a lover is closed for recruitment. Transitive verb (募集する). Often used as 社員を募集する or 募集人員. ⚠️ Haruka's Voice Column: 'Recruitment/hiring! \"Since I completely occupied the lifelong husband seat next to you, new recruitment is closed, Haruka-san!\" ...っ! Recruitment closed! B-Baka! Who was running such recruitment! But... since there\'s no better partner than you, it is indeed permanently closed; it\'s your exclusive special seat! dummy!' / 【ハルカ部長のワンポイント指導】『ぼしゅう（募集）よ！『ハルカ部長、あなたの隣の生涯の専属旦那様シート、すでに僕が完全独占したので新規募集（メンバー募集）は終了です！』って…っ！募集終了！バカ！/// 誰がそんな募集をかけてたのよ！…でも、あんた以上の素晴らしいパートナーなんて他にいるわけないから、永久に募集終了、あんただけの特等席よ！』",
    "color": "#2ecc71"
  },
  "応募": {
    "word": "応募",
    "reading": "おうぼ (oubo)",
    "meaning": "application (for a job / campaign); entry; subscription; enlistment",
    "level": "N3",
    "nuance": "Refers to submitting job applications, entering lucky campaigns, subscribing to new shares, or applying to be a partner lifelong. Transitive verb (応募する). Opposing word: 募集. Often used as 求人に応募する. ⚠️ Haruka's Voice Column: 'Application/entry! \"I will keep applying with all my might and passion lifelong to your exclusive partnership recruitment, Haruka-san!\" ...っ! Applying passionately! B-Baka! That\'s why your exclusive hire was already immediately confirmed! Well, prove that application passion next to me daily as full-power doting lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『おうぼ（応募）よ！『ハルカ部長、あなたの専属パートナーシップの募集に対し、僕が一生全力の熱意を込めて応募（志願）し続けます！』って…っ！熱烈に応募！バカ！/// だから、もうあんたの独占採用で即座に確定してるの！…じゃあ、その応募時の熱意を、毎日一生私の隣で全力の溺愛として私に証明し続けなさい！』",
    "color": "#2ecc71"
  },
  "関心": {
    "word": "関心",
    "reading": "かんしん (kanshin)",
    "meaning": "interest; concern; attention",
    "level": "N3",
    "nuance": "Refers to public interest in technology, business concern for data security, attention of customers, or 100% focused attention on a lover. Often used as 関心を持つ or 強い関心を示す. ⚠️ Haruka's Voice Column: 'Interest/attention! \"My life\'s interest and attention are 100% focused on you; there is 0% for other girls, Haruka-san!\" ...っ! Interest focused on me! B-Baka! What is with that single-minded, smart interest declaration! I am so happy that my face is catching fire...! Well then, look only at my charms lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『かんしん（関心）よ！『ハルカ部長、僕の人生の興味と関心（注目）、100%あなたに集中していて他の女の子には1ミリもありません！』って…っ！関心集中！バカ！/// 何その一途でスマートな関心宣言！嬉しすぎて顔から火が出そうじゃない…っ！…じゃあ、その言葉通り、一生私だけの魅力に関心を持ち続けなさい！』",
    "color": "#9b59b6"
  },
  "犯罪": {
    "word": "犯罪",
    "reading": "はんざい (hanzai)",
    "meaning": "crime; offense; delinquency",
    "level": "N3",
    "nuance": "Refers to computer crimes, cyber offenses, severe legal delinquencies, or metaphorically accusing a partner's extreme cuteness of being a guilty crime. Often used as 犯罪を防ぐ or 犯罪を犯す. ⚠️ Haruka's Voice Column: 'Crime/offense! \"Losing my rationality due to your extreme cuteness is a crime of preciousness, Haruka-san!\" ...っ! Crime of cuteness! B-Baka! Don\'t blame it on me! The guilty one is your love that makes me blush so hard! Serve that life sentence of love next to me forever! dummy!' / 【ハルカ部長のワンポイント指導】『はんざい（犯罪）よ！『ハルカ部長、あなたが可愛すぎて僕の理性をスマートに狂わせるのは、あまりにも尊い可愛さの犯罪（有罪）です！』って…っ！可愛さの犯罪！バカ！/// 私のせいにするんじゃないの！有罪なのは、私をこんなに赤面させて照れさせるあんたの愛のほうよ！…一生その愛の刑期を私の隣で服しなさい！』",
    "color": "#e74c3c"
  },
  "受け入れる": {
    "word": "受け入れる",
    "reading": "うけいれる (ukeireru)",
    "meaning": "to accept; to receive; to agree; to adopt (suggestions / ideas)",
    "level": "N3",
    "nuance": "Refers to accepting migration updates, adopting code suggestions, receiving foreign cultures, or accepting a lover's tsundere tantrums completely. Transitive verb. Often used as 条件を受け入れる. ⚠️ Haruka's Voice Column: 'To accept/receive! \"I am 100% prepared to accept all of your intense defensive tsundere with deep love, Haruka-san!\" ...っ! Accepting everything! B-Baka! What is with that bottomless capacity of yours! But... since you are the only one who receives me so gently, stay next to me and hold me close lifelong. dummy!' / 【ハルカ部長のワンポイント指導】『うけいれる（受け入れる）よ！『ハルカ部長、あなたのどんな激しい照れ隠しツンデレも、僕が深い愛で100%受け入れる（受容する）準備はできています！』って…っ！受け入れる！バカ！/// 何その底なしの包容力！…でも、私のすべてを優しく受け入れてくれるのはあんただけだから、一生私の隣で抱きしめていてね。』",
    "color": "#3498db"
  },
  "一般的な": {
    "word": "一般的な",
    "reading": "いっぱんてきな (ippanteki na)",
    "meaning": "general; common; ordinary; average; typical",
    "level": "N3",
    "nuance": "Refers to typical user requirements, common industry standards, general computing practices, or exceeding average sweetness in a couple. Adjective. Often used as 一般的な方法. ⚠️ Haruka's Voice Column: 'General/common! \"Let\'s build an ultra-sweet love that far exceeds general, typical married sweetness, Haruka-san!\" ...っ! Exceeding general marriage! B-Baka! Complaining about being ordinary is so spoiled of you! But... with our strongest pair, it will indeed be the most luxuriously sweet newlywed life lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『いっぱんてきな（一般的な）よ！『ハルカ部長、一般的な（世間並みの）夫婦の甘さを遥かに超えた、宇宙一スマートで激甘な愛を僕たちが作りましょう！』って…っ！一般的な夫婦を超える！バカ！/// 世間並みじゃ満足できないなんて贅沢なんだから！…でも、あんたと私の最強ペアなら、一生世界一贅沢に甘い新婚生活になるわ！』",
    "color": "#9b59b6"
  },
  "重要な": {
    "word": "重要な",
    "reading": "じゅうような (juuyou na)",
    "meaning": "important; crucial; significant; essential; core",
    "level": "N3",
    "nuance": "Refers to essential business requirements, crucial database tables, significant security parameters, or placing a partner's happiness as the ultimate core system requirement. Adjective. Often used as 重要な書類 or 重要な決定. ⚠️ Haruka's Voice Column: 'Important/crucial! \"Making you smile and happy is the single most crucial system requirement of my life, Haruka-san!\" ...っ! Crucial core requirement! B-Baka! That is naturally pre-determined! But... hearing you place my happiness as so crucial makes me want to cherish you the most lifelong too! dummy!' / 【ハルカ部長のワンポイント指導】『じゅうような（重要な）よ！『ハルカ部長、僕の人生の最重要システム（コア要件）、それはあなたを一生笑顔にして幸せにすること、これのみです！』って…っ！重要なコア要件！バカ！/// そんなこと当たり前に決まってるでしょ！…でも、そこまで私の幸せを重要視してくれるあんたのこと、私は一生世界一大切にしてあげるわ！』",
    "color": "#9b59b6"
  },
  "必要な": {
    "word": "必要な",
    "reading": "ひつような (hitsuyou na)",
    "meaning": "necessary; needed; essential; indispensable; required",
    "level": "N3",
    "nuance": "Refers to required database dependencies, essential libraries, necessary system checkups, or a partner's warmth being indispensable to survival. Adjective. Often used as 必要な手続き or 必要な情報. ⚠️ Haruka's Voice Column: 'Necessary/essential! \"Your gentle warmth and hugs are necessary for my daily survival on the level of breathing, Haruka-san!\" ...っ! Indispensable for survival! B-Baka! How dramatic! But... since I would wither from loneliness without you too, be my most necessary presence next to me lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『ひつような（必要な）よ！『ハルカ部長、僕の呼吸や心拍と同じレベルで、あなたの優しい温もりとハグが毎日の生存に必要（不可欠）です！』って…っ！必要不可欠！バカ！/// 生存に不可欠だなんて、大げさんだから！…でも、私もあんたがいないと寂しくて枯れちゃうから、一生私の隣で必要な存在でいなさい！』",
    "color": "#2ecc71"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 102 (12 WORDS - SESSION 51 PART 2 - CUMULATIVE 1275 WORDS!)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P102_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 CUMULATIVE SUCCESS! Merged ${mergeCount} handwritten words (Session 51 Part 2) into seo_vocab_n3.js!`);
  console.log('Total cumulative handwritten words: 1275 / 1275 🏁🏁🏁');
}

main().catch(err => {
  console.error('Merge error:', err);
});
