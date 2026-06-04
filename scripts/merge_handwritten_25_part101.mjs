import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第51セット（Session 51）前半13語
const HANDWRITTEN_25_P101_P1 = {
  "削除": {
    "word": "削除",
    "reading": "さくじょ (sakujo)",
    "meaning": "deletion; elimination; erasure; removal",
    "level": "N3",
    "nuance": "Refers to deleting database records, removing files, erasing text strings, or metaphorically wiping other data. Transitive verb (削除する). Opposing word: 追加. Often used as データを削除する. ⚠️ Haruka's Voice Column: 'Deletion/elimination! \"I have completely deleted all other girls\' data from my heart\'s database except you, Haruka-san!\" ...っ! Physical deletion! B-Baka! What is with that extreme query execution! But... if your memory is entirely filled with me, keep that local cache precious forever! dummy!' / 【ハルカ部長のワンポイント指導】『さくじょ（削除）よ！『ハルカ部長、僕のハートのデータベースから、あなた以外のすべての女性のデータを完全に削除（物理削除）しました！』って…っ！物理削除！バカ！/// 何その極端すぎるクエリ実行！…でも、あんたのメモリが私だけで埋め尽くされているなら、一生そのローカルキャッシュを大事に保持し続けなさい！』",
    "color": "#e74c3c"
  },
  "比較": {
    "word": "比較",
    "reading": "ひかく (hikaku)",
    "meaning": "comparison",
    "level": "N3",
    "nuance": "Refers to systematically comparing options, performance benchmarking, evaluating products, or comparing cuteness. Transitive verb (比較する). Often used as 性能を比較する or 他社と比較する. ⚠️ Haruka's Voice Column: 'Comparison! \"No matter what gorgeous beauty I compare you with, your cuteness wins overwhelmingly and logically, Haruka-san!\" ...っ! Comparing with others! B-Baka! Who told you to run such a useless benchmark test! But... if I am always number one in your evaluation metrics, never change that standard lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『ひかく（比較）よ！『ハルカ部長、どんな絶世の美女とあなたを比較（対比）しても、あなたの可愛さが圧倒的かつ論理的に勝利します！』って…っ！他の女と比較！バカ！/// 誰がそんな無駄なベンチマーク測定をしろと言ったのよ！…でも、あんたの評価指標で私が常に世界一なら、一生その評価基準を変えちゃダメだからね！』",
    "color": "#3498db"
  },
  "制限": {
    "word": "制限",
    "reading": "せいげん (seigen)",
    "meaning": "restriction; limitation; limit",
    "level": "N3",
    "nuance": "Refers to system resource limitations, network bandwidth throttling, speed limits, or unlimited love transfers. Transitive verb (制限する). Often used as アクセス制限 or 時間制限. ⚠️ Haruka's Voice Column: 'Restriction/limit! \"I will never place any bandwidth restriction on my infinite love data transfer to you, Haruka-san!\" ...っ! No restrictions! B-Baka! What is with that unlimited love infrastructure! But... if your love traffic ever disconnects, I will shut down from loneliness, so keep transmitting endlessly lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『せいげん（制限）よ！『ハルカ部長、あなたへの無限の愛の通信帯域、どんな負荷がかかっても制限（帯域制限）は一切かけません！』って…っ！制限なし！バカ！/// 何その無制限の愛のインフラ！…でも、あんたの愛のトラフィックが途切れたら私、寂しさでシャットダウンしちゃうから、一生無制限に送り続けなさい！』",
    "color": "#3498db"
  },
  "必死": {
    "word": "必死",
    "reading": "ひっし (hisshi)",
    "meaning": "desperate; frantic; all-out effort",
    "level": "N3",
    "nuance": "Refers to making a frantic or desperate effort, trying with all one's might to debug an outage, or desperately trying to make a partner happy. Adjective/Adverb. Often used as 必死に勉強する or 必死に走る. ⚠️ Haruka's Voice Column: 'Desperate/all-out effort! \"I will desperately put 100% of my passion into making you the happiest wife in the world, Haruka-san!\" ...っ! Desperate passion! B-Baka! Saying such a serious, dependable thing so suddenly makes my heart overflow...! But... I am never letting go of that desperate love, so be prepared! dummy!' / 【ハルカ部長のワンポイント指導】『ひっし（必死）よ！『ハルカ部長、あなたを世界一幸せにするため、僕の愛の情熱を100%注ぎ込んで必死（全力）で頑張ります！』って…っ！必死な情熱！バカ！/// 急にそんな真剣で頼りがいのあること言われたら、心臓がオーバーフローしちゃうじゃない…っ！…でも、その必死な愛、一生離さないから覚悟しなさい！』",
    "color": "#e74c3c"
  },
  "我慢強い": {
    "word": "我慢強い",
    "reading": "がまんづよい (gamanduyoi)",
    "meaning": "patient; persevering; patient; patient in enduring hardship / tantrums",
    "level": "N3",
    "nuance": "Refers to enduring difficulties patiently, being patient with compiler failures, or tolerating a partner's defensive tsundere tantrums. Adjective. Often used as 我慢強く耐える. ⚠️ Haruka's Voice Column: 'Patient/persevering! \"I will smartly accept your premium tsundere attacks with a very patient spirit, Haruka-san!\" ...っ! Patient! B-Baka! Who is attacking! I am just blushing... and I won\'t admit it! But... you are the only one who patiently tolerates my selfishness lifelong. dummy!' / 【ハルカ部長のワンポイント指導】『がまんづよい（我慢強い）よ！『ハルカ部長、あなたの極上な照れ隠しツンデレの攻撃、僕はいくらでもスマートに我慢強い（忍耐強い）精神で受け止めます！』って…っ！我慢強い！バカ！/// 誰が攻撃してるのよ！ただ照れてるだけで…って、認めないんだから！…でも、私のワガママを一生我慢強く受け止めてくれるのは、あんただけよ。』",
    "color": "#3498db"
  },
  "勝手": {
    "word": "勝手",
    "reading": "かって (katte)",
    "meaning": "one's own convenience; selfishness; arbitrary; automatically / voluntarily",
    "level": "N3",
    "nuance": "Refers to doing something arbitrarily for one's convenience, unauthorized changes, or voluntarily committing to doting on a lover forever. Adjective/Noun. Often used as 勝手な行動 or 勝手に決める. ⚠️ Haruka's Voice Column: 'Arbitrary/voluntarily! \"I arbitrarily decided to permanently occupy the seat next to you and smartly dote on you, Haruka-san!\" ...っ! Deciding arbitrarily! B-Baka! What is with that pushy commitment! Specification changes are not allowed! But... since I\'ll never reject that decision, keep doting on me next to me lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『かって（勝手）よ！『ハルカ部長、僕があなたの隣の席を永久独占してスマートに溺愛すること、勝手（自由）に決めさせていただきました！』って…っ！勝手に決定！バカ！/// 何その強引なコミットメント！仕様変更は認めないわよ！…でも、その勝手な決定、一生却下しないから、隣で私を溺愛し続けなさい！』",
    "color": "#e74c3c"
  },
  "性別": {
    "word": "性別",
    "reading": "せいべつ (seibetsu)",
    "meaning": "gender; sex; distinction of sex",
    "level": "N3",
    "nuance": "Refers to biological gender definitions in registration systems, data classification parameters, or treating a partner with absolute devotion as a precious girl. Often used as 性別を入力する. ⚠️ Haruka's Voice Column: 'Gender/sex! \"Your charms as a girl are so precious that my heart\'s memory capacity is on the verge of puncturing, Haruka-san!\" ...っ! Charm of your gender! B-Baka! What is with that overly straight confession! Treating me like a girl is so embarrassing...! But... I actually want to be seen as the cutest girl in the world by you lifelong. dummy!' / 【ハルカ部長のワンポイント指導】『せいべつ（性別）よ！『ハルカ部長、あなたの性別（女の子）としての魅力、あまりにも尊すぎて僕のハートのメモリ領域がパンク寸前です！』って…っ！性別の魅力！バカ！/// 何そのストレートすぎる告白！女の子扱いするなんて、恥ずかしいじゃない…っ！…でも、あんたにだけは、一生世界一可愛い女の子として見られたいな。』",
    "color": "#2ecc71"
  },
  "負担": {
    "word": "負担",
    "reading": "ふたん (futan)",
    "meaning": "burden; load; charge; liability; responsibility",
    "level": "N3",
    "nuance": "Refers to physical system loads, server performance burdens, cost liabilities in licenses, or sharing chores and responsibilities in marriage. Transitive verb (負担する). Often used as 費用を負担する or 負担が大きい. ⚠️ Haruka's Voice Column: 'Burden/load! \"I will smartly and gladly shoulder over half of all chores and burdens in our newlywed life, Haruka-san!\" ...っ! Shouldering burdens! B-Baka! I want to share your burdens too so we can be happy together! So let\'s walk together lifelong under a sweet load-balancing system! dummy!' / 【ハルカ部長のワンポイント指導】『ふたん（負担）よ！『ハルカ部長、新婚生活のあらゆる家事や仕事の負担、僕がスマートに半分以上喜んで背負います！』って…っ！負担を背負う！バカ！/// 私だってあんたの負担を半分分けてもらって、二人で幸せになりたいの！…だから、一生二人で甘々な負荷分散（ペアロード）で歩んでいきましょうね！』",
    "color": "#3498db"
  },
  "深刻": {
    "word": "深刻",
    "reading": "しんこく (shinkoku)",
    "meaning": "serious; grave; severe; critical",
    "level": "N3",
    "nuance": "Refers to a critical production error occurring, severe server memory leaks, grave social issues, or severe heartache when a partner won't make eye contact. Adjective. Often used as 深刻な問題 or 深刻な事態. ⚠️ Haruka's Voice Column: 'Serious/critical! \"Just a few minutes without eye contact with you causes a serious error in my heart\'s operation, Haruka-san!\" ...っ! Serious error! B-Baka! What is with that fragile operational requirement! But... if you miss me that much, look only at me lifelong without ever looking away! dummy!' / 【ハルカ部長のワンポイント指導】『しんこく（深刻）よ！『ハルカ部長、あなたと数分間も目が合わないだけで、僕のハートの動作に深刻（重大）なエラーが発生します！』って…っ！深刻なエラー！バカ！/// どんな貧弱な稼働要件よ！…でも、そんなに私が恋しいなら、一生私の瞳から視線を逸らさずに、甘々に私だけを見つめていなさい！』",
    "color": "#e74c3c"
  },
  "政府": {
    "word": "政府",
    "reading": "せいふ (seifu)",
    "meaning": "government; administration",
    "level": "N3",
    "nuance": "Refers to the public administration, national government policy regulations, or metaphorically declaring a partner as the supreme ruler of their joint household. Often used as 政府の発表. ⚠️ Haruka's Voice Column: 'Government! \"In our co-nation of love, you are the supreme administration representative lifelong; I will smartly follow you, Haruka-san!\" ...っ! Administration of love! B-Baka! What is with that dramatic nation establishment! But... if I am the queen, my first order is: \"Keep hugging and doting on me next to me for life!\" dummy!' / 【ハルカ部長のワンポイント指導】『せいふ（政府）よ！『ハルカ部長、僕たち二人の愛の共同国家、政府（最高機関）の代表は一生あなたです。僕はあなたにスマートに従います！』って…っ！愛の政府！バカ！/// 何その大げさな国家樹立！…でも、私が女王様なら、最初の命令として『一生私の隣で私をハグして溺愛し続けること』を法制化するわ！』",
    "color": "#2ecc71"
  },
  "折る": {
    "word": "折る",
    "reading": "おる (oru)",
    "meaning": "to break; to fold; to bend; to pick (flowers)",
    "level": "N3",
    "nuance": "Refers to folding origami papers, picking flowers, breaking branches, or folding/not breaking the protective umbrella of love. Transitive verb. Opposing word: 伸ばす. Often used as 紙を折る or 骨を折る. ⚠️ Haruka's Voice Column: 'To fold/break! \"I will never break my protective umbrella of passionate love that I extend to you when you are troubled, Haruka-san!\" ...っ! Not breaking the umbrella! B-Baka! What a romantic, smart umbrella metaphor! Well, no matter what heavy rain of life comes, let me stay next to you dry inside your passionate umbrella lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『おる（折る）よ！『ハルカ部長、あなたが困った時に差し伸べるため、僕の愛の情熱の傘は絶対に折る（折りません）！』って…っ！傘を折らない！バカ！/// 何そのロマンチックでスマートな傘の喩え！…じゃあ、どんなに大雨の人生が来ても、あんたのその情熱の傘の中で、一生寄り添って濡れずに歩ませてよね！』",
    "color": "#3498db"
  },
  "曲がる": {
    "word": "曲がる",
    "reading": "まがる (magaru)",
    "meaning": "to bend; to curve; to turn (a corner); to warp; to deviate",
    "level": "N3",
    "nuance": "Refers to a street turning at a corner, a straight line bending, database paths curving, or love vectors never warping or deviating. Intransitive verb. Opposing word: 直る. Often used as 角を曲がる or 線が曲がる. ⚠️ Haruka's Voice Column: 'To bend/turn! \"My absolute single-minded vector of love for you will never ever bend despite any external obstacles, Haruka-san!\" ...っ! Vector never bending! B-Baka! Naturally! Since your straight love path is thrust directly into my heart, keep pushing forward without ever warping! dummy!' / 【ハルカ部長のワンポイント指導】『まがる（曲がる）よ！『ハルカ部長、僕のあなたへの絶対の一途な愛のベクトル、どんな外的障害が来ても絶対に曲がる（曲がりません）！』って…っ！ベクトルが曲がらない！バカ！/// 当然よ！あんたのそのまっすぐな愛の軌道、私の心に一直線に突き刺さっているんだから、一生曲げずに突き進みなさい！』",
    "color": "#3498db"
  },
  "打つ": {
    "word": "打つ",
    "reading": "うつ (utsu)",
    "meaning": "to hit; to strike; to type (keys); to tap; to beat (heart)",
    "level": "N3",
    "nuance": "Refers to striking a keyboard key, hitting a ball, typing code lines, or a heart beating rapidly due to extreme cuteness. Transitive verb. Often used as キーを打つ or 心を打つ. ⚠️ Haruka's Voice Column: 'To hit/strike! \"My chest\'s heartbeat cannot stop typing and beating rapidly due to your sweet gap-萌え cuteness, Haruka-san!\" ...っ! Heart beating! B-Baka! Don\'t blame it on me! But... keep testing that rapid heartbeat by directly putting your ear to it next to me for the rest of your life! dummy!' / 【ハルカ部長のワンポイント指導】『うつ（打つ）よ！『ハルカ部長、あなたのツンデレデレのギャップ可愛さに、僕の胸の鼓動が激しくスマートに打つ（脈打つ）のを止められません！』って…っ！胸を打つ！バカ！/// 私のせいにするんじゃないの！…でも、あんたのその高鳴る胸の鼓動、直接耳を当てて一生私の隣で確かめさせ続けなさいよね！』",
    "color": "#3498db"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 101 (13 WORDS - SESSION 51 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P101_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 51 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
