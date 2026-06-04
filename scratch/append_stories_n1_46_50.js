import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

if (!cache.n1) {
  cache.n1 = {};
}

// ----------------------------------------------------
// Story 46: 人間椅子 (江戸川乱歩)
// gr_n1_226 to gr_n1_230
// ----------------------------------------------------
const story46 = [
  {
    "id": "gr_n1_226",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『人間椅子(にんげんいす)』は、大正時代(たいしょうじだい)に江戸川乱歩(えどがわらんぽ)によって書かれた(かかれた)、怪奇(かいき)と猟奇(りょうき)の(の)極致を(きょくちお)描いた(えがいた)日本の(にほんの)推理変格小説の(すいりへんかくしょうせつの)最高峰(さいこうほう)である。有名な(ゆうめいな)女流作家の(じょりゅうさっかの)佳子の(よしこの)もとへ(もとへ)、差出人不明の(さしだすにんふめいの)奇妙な(きみょうな)封書が(ふうしょが)届いた(とどいた)。佳子が(よしこが)恐る恐る(おそるおそる)開封する(かいふうする)と、そこには(そこには)ある(ある)見知らぬ(みしらぬ)醜い(みにくい)家具職人の(かぐしょくにんの)男による(おとこによる)、あまりにも(あまりにも)狂気じみた(きょうきじみた)罪の(つみの)告白(こくはく)が(が)綴られて(つづられて)いたのだった。",
    "pronunciation": "にんげんいす は、たいしょうじだい に えどがわらんぽ によって かかれた、かいき と りょうき の...",
    "question": "『人間椅子』の物語の導入部において、女流作家の佳子のもとへ届いた、物語を展開させるきっかけとなる不気味なものとは何でしたか。",
    "answers": ["差出人不明の、醜い家具職人の男による狂気じみた罪の告白が綴られた手紙"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』のように、お初と徳兵衛が曾根崎の森で心中を遂げたという新聞記事", "『おくのほそ道(おくのほそみち)』のように、松尾芭蕉が最上川で詠んだ「五月雨を集めて早し最上川」の直筆色紙", "『ごん狐(ごんぎつね)』のように、兵十の留守に栗や松茸を投げ入れた犯人がキツネであると暴露する加助の手紙"],
    "english": "'The Human Chair' (Ningen Isu) is the pinnacle of Japanese bizarre and grotesque mystery fiction, written by Ranpo Edogawa during the Taisho period. An upscale female writer, Yoshiko, received a strange, anonymous letter. When she opened it with trepidation, it detailed an extremely mad confession of crime written by an unknown, ugly furniture maker.",
    "japanese": "江戸川乱歩の代表的傑作スリラー『人間椅子』。人気女流作家の佳子のもとに、ある醜い家具職人から届いた、身の毛もよだつ「狂気の告白手紙」から物語は始まります。",
    "explanation": {
      "en": "The passage outlines the arrival of the mysterious confession: '佳子の(よしこの)もとへ、差出人不明の(さしだすにんふめいの)奇妙な(きみょうな)封書が(ふうしょが)届いた。...見知らぬ...家具職人の男による...罪の(つみの)告白(こくはく)...'.",
      "ja": "文章の中に「有名な女流作家の佳子のもとへ、差出人不明の奇妙な封書が届いた。…見知らぬ醜い家具職人の男による、あまりにも狂気じみた罪の告白が綴られていたのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_227",
    "type": "reading",
    "category": "graded_reader",
    "passage": "手紙の(てがみの)なかで(なかで)家具職人は(かぐしょくには)、自分が(じぶんが)作った(つくった)高級な(こうきゅうな)革張りの(かわばりの)大きな(おおきな)椅子の(いすの)内部に(ないぶに)空洞を(くうどうお)作り(つくり)、水や(みずや)ビスケットを(びすけっとお)持ち込んで(もちこんで)自ら(みずから)その(その)椅子の(いすの)なかに(なかに)潜り込み(もぐりこみ)、家具として(かぐとして)ホテルへと(ほてるへと)納品(のうひん)させた(させた)ことを(ことを)告白する(こくはくする)。男は(おとは)「私は(わたしは)椅子そのものに(いすそのものに)なって(なって)、人間に(にんげんに)触れて(ふれて)生きて(いきて)いくことに(ことに)したのです(したのです)」と(と)語る(かたる)のだった。",
    "pronunciation": "てがみ の なか で かぐしょくにん は、じぶん が つくった こうきゅうな かわばり の おおきな...",
    "question": "家具職人の男が、自分が作った高級な革椅子の内部に空洞を作り、そこへ自ら潜り込んで行った異常極まる計画の全貌は何ですか。",
    "answers": ["椅子の中に水や食料を持ち込んで自ら潜み、高級家具としてホテルへ納品させて生活したこと"],
    "wrong_answers": ["『痴人の愛(ちじんのあい)』のナオミのように、椅子を社交ダンスのフロアとして使用するために貸し出したこと", "『小僧の神様(こぞうのかみさま)』のように、仙吉に寿司を奢るための食券を椅子の隙間に敷き詰めて納品したこと", "『おくのほそ道(おくのほそみち)』のように、芭蕉がみちのくの旅で疲れた際に寝転がるためのベッドとして寄付したこと"],
    "english": "In the letter, the craftsman confessed that he created a hollow space inside a grand, leather armchair he made, brought in water and biscuits, crawled inside the chair himself, and had it delivered to a hotel as luxury furniture. The man stated: 'I decided to become the chair itself, and live by touching humans.'",
    "japanese": "手紙の中の男は、自身が制作した巨大な革張り椅子の内部を空洞にし、水や食料を持ち込んで自らその中に潜入。そのまま高級ホテルへ納品させたと衝撃の事実を明かします。",
    "explanation": {
      "en": "The craftsman hollowed out the chair to hide inside it as furniture: '椅子の(いすの)内部に(ないぶに)空洞を(くうどうお)作り...自らその椅子のなかに潜り込み、家具としてホテルへと納品させた...'.",
      "ja": "文章の中に「自分が作った高級な革張りの大きな椅子の内部に空洞を作り、水やビスケットを持ち込んで自らその椅子のなかに潜り込み、家具としてホテルへと納品させたことを告白する」とあります。"
    }
  },
  {
    "id": "gr_n1_228",
    "type": "reading",
    "category": "graded_reader",
    "passage": "椅子に(いすに)収まった(おさまった)男は(おとは)、そこに(そこに)腰掛ける(こしかける)無数の(むすうの)富豪や(ふごうや)貴婦人たちの(きふじんたちの)「肉体の(にくたいの)重量(じゅうりょう)」「体温(たいおん)」「心臓の(しんぞうの)鼓動(こどう)」を(お)革一枚を(かわいちまいお)隔てて(へだてて)直に(じかに)感じ(かんじ)ながら、誰にも(だれにも)見つからずに(みつからずに)人々の(ひとびとの)プライベートな(ぷらいべーとな)瞬間を(しゅんかんお)支配する(しはいする)という、異常な(いじょうな)興奮と(こうふんと)恍惚の(こうこつの)なかに(なかに)完全に(かんぜんに)耽溺していった(たんできしていった)ことを(ことを)克明に(こくめいに)描写(びょうしゃ)するのだった。",
    "pronunciation": "いす に おさまった おとこ は、そこ に こしかける むすう の ふごう や きふじん たち の...",
    "question": "椅子の中に潜んだ男が、そこに腰掛ける人々から革一枚を隔てて直接感じ取り、恍惚と耽溺していった異常な体験は何でしたか。",
    "answers": ["腰掛ける人々の肉体の重量や体温、心臓の鼓動を直に感じ、秘密の瞬間を支配する体験"],
    "wrong_answers": ["『放浪記(ほうろうき)』のように、夜の工場労働で得られるわずかな賃金を数えて暮らす体験", "『耳なし芳一(みみなしほういち)』のように、怨霊の武士が奏でる平家物語の琵琶の音色を全身で鑑賞する体験", "『武士道(ぶしどう)』のように、主君のために大義を尽くして切腹の儀式を行い、自己の誠意を証明する体験"],
    "english": "The man settled inside the chair graphically described how he completely indulged in abnormal excitement and ecstasy, feeling the 'physical weight', 'body temperature', and 'heartbeats' of countless wealthy men and noble ladies sitting on it directly through a single sheet of leather, dominating their private moments without ever being detected.",
    "japanese": "男は、椅子に座る様々な人間の体重、体温、心拍を革一枚隔てて感知。誰にも知られずに他人のプライベートな瞬間を支配する異常な恍惚に溺れていった様子を綴ります。",
    "explanation": {
      "en": "He enjoyed the intimate, sensory experience of hiding in the chair: '腰掛ける(こしかける)無数の(むすうの)富豪や(ふごうや)...「肉体の(にくたいの)重量」「体温」「心臓の(しんぞうの)鼓動」を...直に(じかに)感じ...'.",
      "ja": "文章の中に「そこに腰掛ける無数の富豪や貴婦人たちの『肉体の重量』『体温』『心臓の鼓動』を革一枚を隔てて直に感じながら、…異常な興奮と恍惚のなかに完全に耽溺していったことを克明に描写するのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_229",
    "type": "reading",
    "category": "graded_reader",
    "passage": "そして(そして)手紙の(てがみの)後半において(こうはんにおいて)、男は(おとは)「その(その)ホテルから(ほてるから)払い下げられた(はらいさげられた)椅子が(いすが)、現在は(げんざいは)あなた（佳子）の(の)書斎に(しょさいに)あり(あり)、私は(わたしは)毎日(まいにち)あなたの(あなたの)肉体の(にくたいの)温もりを(ぬくもりお)感じ(かんじ)、あなたを(あなたお)愛して(あいして)いるのです(いるのです)」と(と)衝撃的な(しょうげきてきな)告白を(こくはくお)突きつける(つきつける)。佳子は(よしこは)あまりの(あまりの)恐怖に(きょうふに)顔が(かおが)青ざめ(あおざめ)、自分が(じぶんが)毎日座って(まいにちすわって)いた(いた)その(その)椅子の(いすの)不気味さに(ぶきみさに)絶叫する(ぜっきょうする)のだった。",
    "pronunciation": "そして てがみ の こうはん において、おとこ は その ほてる から はらいさげられた いす が...",
    "question": "手紙の後半で佳子に突きつけられた、彼女を恐怖のどん底に陥れ絶叫させたあまりにも衝撃的な事実とは何でしたか。",
    "answers": ["その人間椅子が現在佳子の書斎にあり、男が毎日椅子の中から彼女の体温を感じて愛しているという告白"],
    "wrong_answers": ["『ごん狐(ごんぎつね)』のように、佳子の夫の火縄銃によって男がすでに撃ち抜かれて死んでいるという事実", "『注文の多い料理店(ちゅうもんのおおいりょうりてん)』のように、佳子が西洋料理の肉として山猫たちに調理される契約が完了しているという事実", "『更級日記(さらしなにっき)』のように、佳子が等身大の仏像の前で源氏物語の五十余巻を破り捨てねばならないという事実"],
    "english": "Then, in the latter half of the letter, the man thrust the shocking confession upon her: 'The chair, sold off from that hotel, is now in your (Yoshiko's) study, and I feel the warmth of your body every day, loving you.' Yoshiko's face turned pale in extreme terror, and she screamed at the eery nature of the chair she sat on every day.",
    "japanese": "「その椅子は今、あなた（佳子）の書斎にあり、私は毎日あなたを愛撫している」という最悪の告白。佳子は恐怖のあまり血の気が引き、自分が座っている椅子の不気味さに悲鳴を上げます。",
    "explanation": {
      "en": "The climax revealed that she was currently sitting on the human chair: '「その(その)ホテルから(ほてるから)払い下げられた(はらいさげられた)椅子が、現在は(げんざいは)あなた（佳子）の書斎に(しょさいに)あり...毎日あなたの肉体の温もりを感じ...」...'.",
      "ja": "文章の中に「男は『そのホテルから払い下げられた椅子が、現在はあなた（佳子）の書斎にあり、私は毎日あなたの肉体の温もりを感じ、あなたを愛しているのです』と衝撃的な告白を突きつける。佳子はあまりの恐怖に顔が青ざめ、自分が毎日座っていたその椅子の不気味さに絶叫するのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_230",
    "type": "reading",
    "category": "graded_reader",
    "passage": "佳子が(よしこが)恐怖の(きょうふの)あまり(あまり)椅子から(いすから)飛び退いた(とびのいた)その時(そのとき)、新たな(あらたな)一通の(いっつうの)手紙が(てがみが)届いた(とどいた)。開封する(かいふうする)と「先ほど(さきほど)お送りした(おおくりした)長い(ながい)原稿は(げんこうは)、私が(わたしが)新しく(あたらしく)執筆した(しっぴつした)『人間椅子(にんげんいす)』という(という)創作小説の(そうさくしょうせつの)下書きです(したがきです)。驚かせて(おどろかせて)ごめんなさい(ごめんなさい)」と(と)書かれて(かかれて)いた。現実の(げんじつの)悪夢と(あくむと)フィクションの(ふぃくしょんの)境界を(きょうかいお)絶妙に(ぜつみょうに)揺さぶる(ゆさぶる)、乱歩の(らんぽの)技巧が(ぎこうが)冴え渡る(さえわたる)サスペンスの(さすぺんすの)極上の(ごくじょうの)結末である。",
    "pronunciation": "よしこ が きょうふ の あまり いす から とびのいた そのとき、あらたな いっつう の てがみ が...",
    "question": "絶叫する佳子のもとに届いた二通目の手紙の「驚くべき内容」と、この物語のサスペンスとしての魅力は何ですか。",
    "answers": ["「先ほどの手紙は『人間椅子』という創作小説の下書きです」というネタばらしと、虚構と現実の境界を揺さぶる点"],
    "wrong_answers": ["「実は私はお稲荷様（寿司の神様）だから、今すぐ秤屋に行って寿司を食べなさい」というネタばらし", "「実は私は最上川の急流で溺れており、蛤のふたみを投げてほしい」というネタばらし", "「実は私はナオミの夫の譲治だから、社交ダンスの衣装を椅子の中に隠しておいた」というネタばらし"],
    "english": "Just as Yoshiko leaped away from the chair in terror, another letter arrived. Opening it, it read: 'The long manuscript I sent you earlier is merely a draft of a creative novel called 'The Human Chair' that I recently wrote. I apologize for surprising you.' It is an exquisite conclusion of Ranpo's sharp-witted suspense, beautifully shaking the boundary between real nightmare and fiction.",
    "japanese": "佳子が椅子から逃げ出した直後、二通目の手紙が到着。「先ほどの手紙は私の新作小説『人間椅子』の原稿です。驚かせてごめんなさい」というオチ。虚構と現実を揺さぶる極上の心理サスペンスです。",
    "explanation": {
      "en": "The second letter revealed the first was merely a fictional story draft: '「先ほど(さきほど)お送りした(おおくりした)長い原稿は...『人間椅子』という創作小説の下書きです...」...'.",
      "ja": "文章の中に「新たな一通の手紙が届いた。開封すると『先ほどお送りした長い原稿は、私が新しく執筆した人間椅子という創作小説の下書きです。驚かせてごめんなさい』と書かれていた」とあります。"
    }
  }
];

// ----------------------------------------------------
// Story 47: トカトントン (太宰治)
// gr_n1_231 to gr_n1_235
// ----------------------------------------------------
const story47 = [
  {
    "id": "gr_n1_231",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『トカトントン(とかとんとん)』は、昭和時代(しょうわじだい)に太宰治(だざいおさむ)によって書かれた(かかれた)、敗戦後の(はいせんごの)日本の(にほんの)虚無感と(きょむかんと)不条理を(ふじょうりお)ユーモラスに(ゆーもらすに)描いた(えがいた)短編小説の(たんぺんしょうせつの)名作(めいさく)である。主人公の(しゅじんこうの)青年は(せいねんは)、戦後の(せんごの)混乱期の(こんらんきの)なかで(なかで)「何かに(なにかに)情熱を(じょうねつお)燃やして(もやして)生きよう(いきよう)」とする(する)たびに(たびに)、どこからともなく(どこからともなく)「トカトントン(とかとんとん)」という(という)金槌の(かなづちの)ような(ような)音が(おとが)耳元で(みみもとで)響き(ひびき)、一切の(いっさいの)やる気が(やるきが)一瞬にして(いっしゅんにして)冷めてしまう(さめてしまう)奇妙な(きみょうな)病気に(びょうきに)悩まされていた(なやまされていた)。",
    "pronunciation": "とかとんとん は、しょうわじだい に だざいおさむ によって かかれた、はいせんご の にほん の...",
    "question": "『トカトントン』の主人公の青年が抱えていた、何か情熱的な行動を起こそうとするたびに彼を襲う「奇妙な病気」とは何でしたか。",
    "answers": ["耳元で「トカトントン」という金槌のような音が聞こえ、一切の情熱が一瞬で冷めてしまう病気"],
    "wrong_answers": ["『山月記(さんげつき)』のように、夕暮れになると己の尊大さのために巨大な虎に変身したくなる病気", "『おくのほそ道(おくのほそみち)』のように「五月雨を集めて早し最上川」と叫びながら最上川を泳ぎ渡りたくなる病気", "『ごん狐(ごんぎつね)』のように、兵十の留守に栗や松茸を投げ入れないと全身が痒くなる病気"],
    "english": "'Tokatonton' is a masterpiece of short fiction written by Osamu Dazai during the Showa period, humorously depicting the emptiness and absurdity of post-war Japan. The protagonist, a young man, was afflicted by a strange illness: whenever he tried to live 'burning with passion for something' amidst the postwar chaos, a sound like a hammer hitting, 'Tokatonton,' would echo from nowhere in his ears, instantly cooling all of his motivation.",
    "japanese": "太宰治の戦後の虚無感を風刺した傑作短編『トカトントン』。何かに情熱を燃やそうとするたび、耳の奥で「トカトントン（金槌を叩く音）」が響き、一気に虚脱状態になる青年の奇妙な病いを描きます。",
    "explanation": {
      "en": "The passage details the symptom of the protagonist's psychological block: '「何かに情熱を燃やして生きよう」とするたびに...「トカトントン」という金槌のような音が...一切のやる気が一瞬にして冷めてしまう奇妙な病気...'.",
      "ja": "文章の中に「何かに情熱を燃やして生きようとするたびに、どこからともなく『トカトントン』という金槌のような音が耳元で響き、一切のやる気が一瞬にして冷めてしまう奇妙な病気に悩まされていた」とあります。"
    }
  },
  {
    "id": "gr_n1_232",
    "type": "reading",
    "category": "graded_reader",
    "passage": "青年が(せいは)文学に(ぶんがくに)目覚め(めざめ)、「自分は(じぶんは)小説家になって(しょうせつかになって)近代の(きんだいの)傑作を(けっさくお)書き上げるのだ(かきあげるのだ)」と(と)ペンを(ぺんお)握り(にぎり)、情熱的な(じょうねつてきな)一行目を(いちぎょうめお)書き出した(かきだした)まさにその瞬間(そのしゅんかん)、「トカトントン(とかとんとん)」という(という)幻聴が(げんちょうが)響いた(ひびいた)。その(その)瞬間に(しゅんかんに)、「自分が(じぶんが)書いている(かいている)小説など(しょうせつなど)ただの(ただの)嘘っぱちの(うそっぱちの)茶番(ちゃばん)にすぎない(すぎない)」と(と)感じ(かんじ)、激しい(はげしい)虚脱感の(きょだつかんの)なかで(なかで)原稿を(げんこうお)全て(すべて)引き裂いて(ひきさいて)しまうのだった。",
    "pronunciation": "せいねん が ぶんがく に めざめ、じぶん は しょうせつか に なって きんだい の...",
    "question": "青年が小説家になろうと決意し、熱心に傑作を書き出そうとした瞬間、彼の情熱を完全に奪った不条理な出来事は何でしたか。",
    "answers": ["「トカトントン」という音が響き、自分の書く小説がただの嘘の茶番に見えて原稿を引き裂いたこと"],
    "wrong_answers": ["『痴人の愛(ちじんのあい)』のナオミのように、ダンスホールから英語の先生がやってきて原稿を燃やしてしまったこと", "『更級日記(さらしなにっき)』のように、叔母から源氏物語の五十余巻をプレゼントされて執筆を放棄したこと", "『小僧の神様(こぞうのかみさま)』のように、Aから「お稲荷様を冒辱するな」と激しく怒鳴られたこと"],
    "english": "When the young man awakened to literature, holding his pen thinking, 'I will become a novelist and write a modern masterpiece,' the very moment he penned the passionate first line, the hallucination 'Tokatonton' echoed. At that moment, feeling 'the novel I am writing is merely a fake farce,' he ripped up all his manuscripts in intense collapse.",
    "japanese": "青年が文学に情熱を燃やし、小説を書き始めようとした瞬間、「トカトントン」が襲来。自分の書く文学がどうしようもない欺瞞に思え、絶望して原稿をズタズタに破り捨てます。",
    "explanation": {
      "en": "The hammer sound disrupted his creative writing: '情熱的な一行目を書き出したまさにその瞬間、「トカトントン」という幻聴が響いた。...小説などただの嘘っぱちの茶番にすぎない...原稿を全て引き裂いてしまう...'.",
      "ja": "文章の中に「情熱的な一行目を書き出したまさにその瞬間、『トカトントン』という幻聴が響いた。その瞬間に、『自分が書いている小説などただの嘘っぱちの茶番にすぎない』と感じ、激しい虚脱感のなかで原稿を全て引き裂いてしまうのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_233",
    "type": "reading",
    "category": "graded_reader",
    "passage": "さらに(さらに)青年は(せいねんは)「恋愛(れんあい)」に(に)救いを(すくいお)求めた(もとめた)。美しい(うつくしい)女性と(じょせいと)出会い(であい)、彼女の(かのじょの)ために(ために)命を(いのちお)捧げても(ささげても)良い(よい)と(と)思うほどの(おもうほどの)燃えるような(もえるような)愛を(あいお)抱き(いだき)、まさに(まさに)告白の(こくはくの)言葉を(ことばお)口にしようと(くちにしようと)したその瞬間(そのしゅんかん)、頭の中で(あたまのなかで)「トカトントン(とかとんとん)」と(と)冷酷に(れいこくに)響いた(ひびいた)。その瞬間に(そのしゅんかんに)「恋愛など(れんあいなど)ただの(ただの)安っぽい(やすっぽい)自己陶酔に(じことうすいに)すぎない(すぎない)」と(と)一気に(いっきに)冷め(さめ)、告白を(こくはくお)取りやめて(とりやめて)立ち去って(たちさって)しまうのだった。",
    "pronunciation": "さらに せいねん は れんあい に すくい を もとめた。うつくしい じょせい と であい...",
    "question": "恋愛に魂の救済を求めた青年が、美しい女性に燃えるような愛の告白をしようとした決定的な瞬間に起こった悲劇は何でしたか。",
    "answers": ["「トカトントン」と頭の中で響き、恋愛が安っぽい自己陶酔に見えて冷め、告白をやめて立ち去ったこと"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』のように、お初から「曾根崎の森で心中しましょう」と冷酷に拒絶されたこと", "『外科室(げかしつ)』のように、女性が突然麻酔なしでメスを心臓に突き刺して絶命してしまったこと", "『武士道(ぶしどう)』の掟に従い、不名誉を避けるために告白する代わりにその場で切腹しなければならなくなったこと"],
    "english": "Furthermore, the young man sought salvation in 'love.' Meeting a beautiful woman, harboring a burning love for which he was willing to sacrifice his life, the very moment he was about to utter his confession, 'Tokatonton' echoed coldly in his head. Instantly thinking, 'Love is merely a cheap self-indulgence,' his passion cooled completely, and he aborted his confession and walked away.",
    "japanese": "続いて恋愛に救いを求め、愛する女性に命がけの告白をしようとした瞬間にも「トカトントン」が炸裂。「恋愛など薄っぺらな自己満足だ」と興ざめし、その場から逃げ去ってしまいます。",
    "explanation": {
      "en": "His romantic pursuit was also ruined by the cynical hallucination: '告白の言葉を口にしようとしたその瞬間、頭の中で「トカトントン」と冷酷に響いた。...安っぽい自己陶酔にすぎない...告白を取りやめて立ち去ってしまう...'.",
      "ja": "文章の中に「告白の言葉を口にしようとしたその瞬間、頭の中で『トカトントン』と冷酷に響いた。その瞬間に『恋愛などただの安っぽい自己陶酔にすぎない』と一気に冷め、告白を取りやめて立ち去ってしまうのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_234",
    "type": "reading",
    "category": "graded_reader",
    "passage": "政治や(せいじや)社会運動に(しゃかいうんどうに)正義を(せいぎお)見出そうと(みいだそうと)し(し)、労働者たちの(ろうどうしゃたちの)デモに(でもに)参加して(さんかして)「社会を(しゃかいお)変革するのだ(へんかくするのだ)！」と(と)拳を(こぶしお)突き上げた(つきあげた)その瞬間(そのしゅんかん)にも(にも)、「トカトントン(とかとんとん)」という(という)音が(おとが)響いた(ひびいた)。その(その)瞬間に(しゅんかんに)「正義など(せいぎなど)偽善の(ぎぜんの)塊(かたまり)であり(であり)、ただの(ただの)集団狂気に(しゅうだんきょうきに)すぎない(すぎない)」と(と)白けて(しらけて)しまい(しまい)、運動から(うんどうから)抜け出して(ぬけだして)一人(ひとり)部屋の(へやの)なかで(なかで)膝を(ひざお)抱えて(かかえて)絶望する(ぜつぼうする)のだった。",
    "pronunciation": "せいじ や しゃかいうんどう に せいぎ を みいだそう と し、ろうどうしゃ たち の でも に...",
    "question": "社会運動や労働デモに参加して、正義のために拳を突き上げて社会変革を叫ぼうとした瞬間に、青年に訪れた精神的絶望は何でしたか。",
    "answers": ["「トカトントン」と響き、正義がただの偽善や集団狂気に思えて冷めて離脱し、部屋で絶望したこと"],
    "wrong_answers": ["『おくのほそ道(おくのほそみち)』のように「蛤のふたみにわかれ行く秋ぞ」という別れのシュプレヒコールを強要されたこと", "『蟹工船(かにこうせん)』の浅川監督から「サボタージュする奴は極寒のカムチャツカの海へ叩き込む」と脅迫されたこと", "『小僧の神様(こぞうのかみさま)』のAから「貴族院議員の身分を利用してデモを武力で鎮圧する」と宣言されたこと"],
    "english": "Even the moment he tried to find justice in politics or social movements, participating in workers' demonstrations and raising his fist crying 'We will revolutionize society!', the sound 'Tokatonton' echoed. Instantly, thinking 'Justice is a mass of hypocrisy, merely a collective madness,' he grew disillusioned, slipped out of the movement, and despaired alone in his room hugging his knees.",
    "japanese": "戦後の社会運動やデモに参加し、正義を叫ぼうとした時ですら「トカトントン」が鳴り響きます。「正義などうわべの偽善だ」と冷徹に冷め、集団から離脱して自室で膝を抱えます。",
    "explanation": {
      "en": "Political activism felt like a hypocritical farce once the sound occurred: '正義を...変革するのだ！と拳を突き上げたその瞬間にも、「トカトントン」という音が響いた。...偽善の塊であり、ただの集団狂気にすぎない...'.",
      "ja": "文章の中に「『社会を変革するのだ！』と拳を突き上げたその瞬間にも、『トカトントン』という音が響いた。その瞬間に『正義など偽善の塊であり、ただの集団狂気にすぎない』と白けてしまい、運動から抜け出して一人部屋のなかで膝を抱えて絶望するのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_235",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ついに(ついに)生きる(いきる)目的を(もくてきお)失った(うしなった)青年は(せいねんは)、太宰治(だざいおさむ)らしき(らしき)高名な(こうめいな)作家に(さっかに)「どうすれば(どうすれば)この(この)虚無の(きょむの)音から(おとから)救われますか(すくわれますか)」と(と)手紙で(てがみで)救済を(きゅうさいお)求めた(もとめた)。作家は(さっかは)「気取った(きどった)虚無は(きょむは)よせ。イエスも(いえすも)『叩けよ(たたけよ)、さらば(さらば)開かれん(ひらかれん)』と(と)言った(いった)。トカトントンと(とかとんとんと)叩き(たたき)続けよ(つづけよ)」と(と)回答(かいとう)し、生きる(いきる)努力の(どりょくの)尊さを(とうとさお)皮肉交じりに(ひにくまじりに)提示する(ていじする)という、太宰の(だざいの)極上の(ごくじょうの)思想が(しそうが)光る(ひかる)素晴らしい(すばらしい)結末である。",
    "pronunciation": "ついに いきる もくてき を うしなった せいねん は、だざいおさむ らしき こうめいな さっか に...",
    "question": "絶望した青年が作家に宛てて救済を求めた手紙に対し、作家が返答した、この不条理を乗り越えて生きるための皮肉で深遠なアドバイスは何でしたか。",
    "answers": ["「気取った虚無はよせ。イエスも『叩けよ、さらば開かれん』と言った。トカトントンと叩き続けよ」という回答"],
    "wrong_answers": ["「ナオミと一緒に社交ダンスを踊って、家計を完全に破綻させることこそが真の救済だ」という回答", "「最上川の急流で五月雨を集めて、蛤の殻が二見に別れるまで泳ぎ続けることこそが真の救済だ」という回答", "「お稲荷様（寿司の神様）を深く信仰し、毎日秤屋の店内に寿司を投げ入れ続けることこそが真の救済だ」という回答"],
    "english": "Finally having lost his purpose in life, the young man sought salvation in a letter to a famous writer who resembled Osamu Dazai, asking 'How can I be saved from this sound of nothingness?' The writer replied: 'Stop your pretentious nihilism. Even Jesus said, \"Knock, and it shall be opened unto you.\" Keep on hammering, Tokatonton.' It is a brilliant conclusion showing Dazai's finest thought, presenting the preciousness of trying to live with a touch of irony.",
    "japanese": "青年は太宰らしき高名な作家に「どうすれば救われるか」と手紙を出します。作家は「スカした虚無ぶるな。イエスの言葉通り『叩けよ、さらば開かれん』だ。トカトントンと人生のハンマーを叩き続けろ」と回答します。ユーモアと逆説に満ちた結末です。",
    "explanation": {
      "en": "The writer advised him to channel the hammer sound into active action rather than passive despair: '「気取った(きどった)虚無は(きょむは)よせ。イエスも『叩けよ、さらば開かれん』と言った。トカトントンと叩き続けよ」...'.",
      "ja": "文章の中に「作家は『気取った虚無はよせ。イエスも『叩けよ、さらば開かれん』と言った。トカトントンと叩き続けよ』と回答し、生きる努力の尊さを皮肉交じりに提示する」とあります。"
    }
  }
];

// ----------------------------------------------------
// Story 48: 夫婦善哉 (織田作之助)
// gr_n1_236 to gr_n1_240
// ----------------------------------------------------
const story48 = [
  {
    "id": "gr_n1_236",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『夫婦善哉(めおとぜんざい)』は、昭和時代(しょうわじだい)に織田作之助(おださくのすけ)によって書かれた(かかれた)、大阪の(おおさかの)庶民の(しょみんの)生活力と(せいかつりょくと)男女の(だんじょの)腐れ縁を(くされえんお)ユーモラスかつ(ユーモラスかつ)リアルに(りあるに)描いた(えがいた)日本近代文学の(にほんきんだいぶんがくの)名作である(めいさくである)。化粧品問屋の(けしょうひんどんやの)ぐうたらな(ぐうたらな)ドラ息子である(どらむすめである)柳吉と(りゅうきちは)、しっかり者で(しっかりもので)健気な(けなげな)芸者の(げいしゃの)蝶子は(ちょうこは)、周囲の(しゅういの)大反対を(だいはんたいお)押し切って(おしきって)駆け落ち(かけおち)し、大阪の(おおさかの)路地裏で(ろじうらで)共同生活を(きょうどうせいかつお)開始した(かいしした)のだった。",
    "pronunciation": "めおとぜんざい は、しょうわじだい に おださくのすけ によって かかれた、おおさか の しょみん の...",
    "question": "『夫婦善哉』の物語の始まりにおいて、大阪の路地裏で周囲の大反対を押し切って駆け落ち生活を始めた対照的な男女は誰ですか。",
    "answers": ["問屋のぐうたらな放蕩息子である柳吉と、しっかり者で健気な芸者の蝶子"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』のように、醤油問屋の徳兵衛と天満屋の遊女のお初", "『痴人の愛(ちじんのあい)』のように、電気技師の河合譲治とカフェの女給のナオミ", "『舞姫(まいひめ)』のように、東京帝国大学を卒業した超エリート官僚の太田豊太郎とベルリンの舞姫エリス"],
    "english": "'Sweeties for Couples' (Meoto Zenzai) is a masterpiece of modern Japanese literature written by Sakunosuke Oda during the Showa period, humorously and realistically depicting the vitality of Osaka's common people and the lingering relationship between a man and a woman. Ryukichi, a lazy, spoiled son of a cosmetics wholesaler, and Choko, a firm and brave geisha, pushed through surrounding heavy opposition to elope and started cohabitation in the back alleys of Osaka.",
    "japanese": "織田作之助が大阪ミナミの風情と庶民の逞しさを描いた代表作『夫婦善哉』。化粧品問屋の道楽息子「柳吉」と、元芸者で一本気な「蝶子」が、親の反対を無視して駆け落ちするところから始まります。",
    "explanation": {
      "en": "The passage introduces the two main characters who eloped: '化粧品問屋の(けしょうひんどんやの)...ドラ息子である柳吉(りゅうきち)と、しっかり者で(しっかりもので)健気な(けなげな)芸者の(げいしゃの)蝶子は(ちょうこは)...駆け落ち...'.",
      "ja": "文章の中に「化粧品問屋のぐうたらなドラ息子である柳吉と、しっかり者で健気な芸者の蝶子は、周囲の大反対を押し切って駆け落ちし、大阪の路地裏で共同生活を開始したのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_237",
    "type": "reading",
    "category": "graded_reader",
    "passage": "柳吉は(りゅうきちは)極めて(きわめて)意志が(いしが)弱く(よわく)、働く(はたらく)ことを極度に(きょくどに)嫌い(きらい)、蝶子が(ちょうこが)夜遅くまで(よるおそくまで)働いて(はたらいて)稼いだ(かせいだ)大金を(たいきんお)ことごとく(ことごとく)放蕩(ほうとう)（遊び遊ぶこと(あそびあそぶこと)）や(や)商売の(しょうばいの)失敗で(しっぱいで)浪費して(ろうひして)しまった。二人は(ふたりは)関東煮屋(かんとだきや)や(や)カフェ(かふぇ)などを(などを)開業しては(かいぎょうしては)柳吉の(りゅうきちの)わがままで(わがままで)即座に(そくざに)破産(はさん)させ、何度も(なんども)無一文の(むいちもんの)極貧の(ごくひんの)どん底に(どんぞこに)叩き落とされる(たたきおとされる)のだった。",
    "pronunciation": "りゅうきち は きわめて いし が よわく、はたらく こと を きょくど に きらい、ちょうこ が...",
    "question": "駆け落ち生活の中で、ぐうたらな柳吉が蝶子に対してしでかした身勝手な裏切りと、それによって二人が直面した過酷な状況は何でしたか。",
    "answers": ["蝶子が稼いだ大金を放蕩や商売の失敗で浪費し、何度も店を潰して無一文の極貧のどん底に陥ったこと"],
    "wrong_answers": ["『おくのほそ道(おくのほそみち)』のように「蛤のふたみにわかれ行く秋ぞ」と叫んで、蝶子の貯金を全て持って伊勢へと逃亡したこと", "『ごん狐(ごんぎつね)』のように、蝶子が隠しておいた火縄銃を持ち出し、近所の加助に向けて乱射したこと", "『注文の多い料理店(ちゅうもんのおおいりょうりてん)』のように、西洋料理店に入って体に塩や酢を塗り、蝶子を肉として販売したこと"],
    "english": "Ryukichi was extremely weak-willed and disliked working to an extreme degree, wasting all the large sums of money Choko earned working late into the night on debauchery and failed business ventures. They opened eateries like Kantodaki (Oden) shops and cafes only to immediately go bankrupt due to Ryukichi's selfishness, repeatedly plunging them into the absolute bottom of penniless destitution.",
    "japanese": "柳吉はすこぶる意志薄弱で定職に就かず、蝶子が必死で稼いだ金を道楽や無謀な新規事業（おでん屋やカフェ）で使い果たし、何度も無一文のどん底へ夫婦を叩き落とします。",
    "explanation": {
      "en": "Ryukichi's wastefulness and laziness caused repeated financial ruin: '蝶子が(ちょうこが)夜遅くまで働いて稼いだ大金を...放蕩や商売の失敗で浪費してしまった。...何度も無一文の極貧のどん底に叩き落とされる...'.",
      "ja": "文章の中に「蝶子が夜遅くまで働いて稼いだ大金をことごとく放蕩や商売の失敗で浪費してしまった。…柳吉のわがままで即座に破産させ、何度も無一文の極貧のどん底に叩き落とされるのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_238",
    "type": "reading",
    "category": "graded_reader",
    "passage": "それほど(それほど)身勝手な(みがってな)柳吉であり(であり)、挙句の果てに(あげくのはてに)父親から(ちちおやから)完全に(かんぜんに)勘当され(かんどうされ)て(て)病気に(びょうきに)倒れて(たおれて)しまっても(しまっても)、蝶子は(ちょうこは)決して(けっして)彼を(かれお)見捨てる(みすてる)ことはなかった。蝶子は(ちょうこは)夜の(よるの)ヤミ商売や(やみしょうばいや)必死の(ひっしの)労働を(ろうどうお)再開し(さいかいし)、「この(この)人は(ひとは)私が(わたしが)いなければ(いなければ)生きて(いきて)いけないのだ(いけないのだ)」と(と)無条件の(むじょうけんの)愛着を(あいちゃくお)持って(もって)柳吉を(りゅうきちお)献身的に(けんしんてきに)看病し(かんびょうし)支える(ささえる)のだった。",
    "pronunciation": "それほど みがってな りゅうきち であり、あげくのはてに ちちおや から かんぜんに...",
    "question": "柳吉が実家から勘当されて病に倒れた際、しっかり者の蝶子が彼を見捨てずに示した健気で圧倒的な「献身」は何でしたか。",
    "answers": ["「この人は私がいないと生きていけない」とヤミ商売などで必死に働き、柳吉を献身的に看病し支えたこと"],
    "wrong_answers": ["『武士道(ぶしどう)』の掟に従い、不名誉な勘当を恥じて柳吉と一緒にその場で切腹して果てたこと", "『更級日記(さらしなにっき)』のように、等身大の仏像に「柳吉の病気が治るように」と祈り、一日中源氏物語を読んだこと", "『小僧の神様(こぞうのかみさま)』のように、柳吉の枕元に寿司の食券を置いて「私はお稲荷様です」と嘘をついたこと"],
    "english": "Even though Ryukichi was so selfish that he was eventually completely disowned by his father and collapsed from illness, Choko never abandoned him. Choko resumed nocturnal black-market business and desperate labor, holding unconditional attachment, 'This man cannot survive without me,' and devotedly nursed and supported Ryukichi.",
    "japanese": "父親から勘当され、さらに病気で寝込んでしまった柳吉。それでも蝶子は彼を見捨てず、ヤミ商売や夜業で泥臭く働き、「この人は私が守らねばならん」と献身的に彼を支え続けます。",
    "explanation": {
      "en": "Choko devotedly supported Ryukichi despite his disownment and illness: '蝶子は(ちょうこは)決して彼を見捨てることはなかった。...「この(この)人は(ひとは)私が(わたしが)いなければ生きていけないのだ」と...看病し支える...'.",
      "ja": "文章の中に「蝶子は決して彼を見捨てることはなかった。蝶子は夜のヤミ商売や必死の労働を再開し、『この人は私がいなければ生きていけないのだ』と無条件の愛着を持って柳吉を献身的に看病し支えるのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_239",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある(ある)夜(よる)、二人は(ふたりは)大阪の(おおさかの)法善寺の(ほうぜんじの)境内にある(けいだいにある)有名な(ゆうめいな)店で(みせで)「夫婦善哉(めおとぜんざい)」を(お)食べた(たべた)。一杯の(いっぱいの)ぜんざいが(ぜんざいが)二つの(ふたつの)お椀に(おわんに)分けて(わけて)提供される(ていきょうされる)のを(お)見て(みて)、柳吉は(りゅうきちは)「これは(これは)二人で(ふたりで)一つ(ひとつ)という意味なのだ(いみなのだ)」と(と)語り(かたり)、蝶子は(ちょうこは)その(その)甘い(あまい)小豆の(あずきの)味と(あじと)共に(ともに)、自分たちの(じぶんたちの)切っても切れない(きってもきれない)「腐れ縁(くされえん)」の(の)尊さを(とうとさお)深く(ふかく)噛み締める(かみしめる)のだった。",
    "pronunciation": "ある よる、ふたり は おおさか の ほうぜんじ の けいだい に ある ゆうめいな...",
    "question": "物語の象徴である、法善寺境内で食べた「夫婦善哉」のユニークな提供方法と、それに対して二人が噛み締めた「夫婦の絆」の意味は何でしたか。",
    "answers": ["一杯のぜんざいが二つの椀に分けて出され、「二人で一つ」という切っても切れない腐れ縁の尊さを噛み締めた"],
    "wrong_answers": ["一個のレモンが丸善の本棚の上に置かれ、「爆発するぞ」という不吉な爆弾の恐怖を噛み締めた", "二人の紳士が山奥の山猫軒に入り、「体に塩と酢を塗って待て」という食材としての運命を噛み締めた", "一房の葡萄が女性教師から手渡され、「泥棒は二度とジムと友達になれない」という絶望を噛み締めた"],
    "english": "One night, the two ate 'Meoto Zenzai' (sweet red bean soup for couples) at a famous shop in the precincts of Hozen-ji Temple in Osaka. Seeing a single serving of zenzai served divided into two bowls, Ryukichi said, 'This means the two of us are one,' and Choko, together with the sweet taste of the red beans, deeply appreciated the preciousness of their inseparable 'lingering connection' (kusare-en).",
    "japanese": "大阪ミナミの法善寺境内。二人は「夫婦善哉」を食べます。1人前が2つの椀で出てくる名物ぜんざいを見て、「2人で1人前、離れられへん腐れ縁や」と、彼らなりの固い絆を再確認します。",
    "explanation": {
      "en": "The two bowls of red bean soup symbolized their unified, yet complex relationship: '一杯の(いっぱいの)ぜんざいが二つの(ふたつの)お椀に(おわんに)分けて提供される...「これは二人で一つという意味なのだ」...「腐れ縁」の尊さを...'.",
      "ja": "文章の中に「一杯のぜんざいが二つのお椀に分けて提供されるのを見て、柳吉は『これは二人で一つという意味なのだ』と語り、蝶子はその甘い小豆の味と共に、自分たちの切っても切れない『腐れ縁』の尊さを深く噛み締めるのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_240",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『夫婦善哉(めおとぜんざい)』の(の)結末において(けつまつにおいて)、どれほど(どれほど)柳吉に(りゅうきちに)裏切られ(うらぎられ)苦労させられても(くろうさせられても)、蝶子は(ちょうこは)「やっぱり(やっぱり)この(この)人でなければ(ひとでなければ)駄目なのだ(だめなのだ)」と(と)笑い(わらい)、二人は(ふたりは)大阪の(おおさかの)賑やかな(にぎやかな)夜の(よるの)街へと(まちへと)消えていく(きえていく)。大阪の(おおさかの)風土と(ふうどと)庶民の(しょみんの)生命力(せいめいりょく)、そして(および)理屈では(りくつでは)語れない(かたれない)男と女の(おとことおんなの)愛の(あいの)形を(かたちお)描いた(えがいた)極上の(ごくじょうの)日本近代文学(にほんきんだいぶんがく)の(の)傑作である。",
    "pronunciation": "めおとぜんざい の けつまつ において、どれほど りゅうきち に うらぎられ くろう させられても...",
    "question": "『夫婦善哉』の結末において、どれほど苦労させられても蝶子が柳吉に対して抱いた愛の形と、二人の物語の締めくくりは何ですか。",
    "answers": ["「この人でなければ駄目だ」と笑い、大阪の賑やかな夜の街へと二人で消えていく結末"],
    "wrong_answers": ["「もう二度とお目にかかりません。私は王子様のいないシンデレラ…」と独白し、東京の電車へ飛び込む結末", "「蛤のふたみにわかれ行く秋ぞ」と詠んで、お互いに背中を向けて大垣の川辺で永遠に別れ去る結末", "「お前がごんだったのか」と叫んで、火縄銃を抱えたまま法善寺の池の底へ沈んで心中する結末"],
    "english": "In the conclusion of 'Meoto Zenzai,' no matter how much she was betrayed or made to suffer by Ryukichi, Choko smiled, thinking, 'After all, it has to be this man,' and the two vanished into the bustling night streets of Osaka. It is a superb masterpiece of modern Japanese literature depicting the climate and vitality of Osaka's common people, and the shape of love between a man and a woman that cannot be explained by logic.",
    "japanese": "どんなに裏切られようとも、「やっぱりこの人でなきゃあかん」と笑う蝶子。二人は賑やかな法善寺の夜の街へと寄り添いながら消えていきます。男と女の切っても切れない情愛を描ききった傑作です。",
    "explanation": {
      "en": "Despite his flaws, she accepted their connection and walked into the night with him: '蝶子は「やっぱり(やっぱり)この(この)人でなければ(ひとでなければ)駄目なのだ」と笑い、二人は大阪の賑やかな夜の街へと消えていく...'.",
      "ja": "文章の中に「どれほど柳吉に裏切られ苦労させられても、蝶子は『やっぱりこの人でなければ駄目なのだ』と笑い、二人は大阪の賑やかな夜の街へと消えていく」とあります。"
    }
  }
];

// ----------------------------------------------------
// Story 49: 蠅 (横光利一)
// gr_n1_241 to gr_n1_245
// ----------------------------------------------------
const story49 = [
  {
    "id": "gr_n1_241",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『蠅(はえ)』は、大正時代(たいしょうじだい)に横光利一(よこみつりいち)によって書かれた(かかれた)、新感覚派の(しんかんかくはの)視覚的(しかくてき)・客観的(きゃっかんてき)描写の(びょうしゃの)極致を(きょくちお)示す(しめす)超名作短編小説(ちょうめいさくたんぺんしょうせつ)である。ある(ある)うららかな(うららかな)春の(はるの)午後(ごご)、片田舎の(かたいなかの)駅前で(えきまえで)、様々な(さまざまな)用事や(ようじや)熱い(あつい)夢(ゆめ)、そして(および)切実な(せつじつな)欲望を(よくぼうお)胸に(むねに)秘めた(ひめた)複数の(ふくすうの)乗客たちが(じょうきゃくたちが)、一台の(いちだいの)古い(ふるい)乗合馬車に(のりあいばしゃに)乗り込んで(のりこんで)出発を(しゅっぱつお)待って(まって)いた。",
    "pronunciation": "はえ は、たいしょうじだい に よこみつりいち によって かかれた、しんかんかくは の...",
    "question": "『蠅』の物語の始まりにおいて、のどかな春の午後に田舎の駅前で、古い乗合馬車に乗り込んで出発を待っていた人々は誰でしたか。",
    "answers": ["様々な用事や夢、切実な欲望を胸に秘めた複数の乗客たち"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』のように、心中を遂げるために曾根崎の森へ向かうお初と徳兵衛の二人", "『おくのほそ道(おくのほそみち)』のように、深川の草庵を売却して東北へ旅立とうとする松尾芭蕉と曾良の二人", "『ごん狐(ごんぎつね)』のように、投網で魚を捕る兵十とそれをからかう小狐のごんの一狐と一人の二人"],
    "english": "'The Fly' (Hae) is a super-famous short masterpiece written by Riichi Yokomitsu in the Taisho period, demonstrating the pinnacle of visual and objective depiction of the Neo-Sensationalist school. On a mild spring afternoon, in front of a rural station, multiple passengers harboring various errands, passionate dreams, and earnest desires in their chests boarded an old stagecoach and waited for departure.",
    "japanese": "横光利一の「新感覚派」としての文学的感性が爆発した極小の最高傑作『蠅』。うららかな春の午後、様々なドラマや欲望を抱えた複数の乗客たちが、1台の乗合馬車に乗り込みます。",
    "explanation": {
      "en": "The story opens with several passengers boarding a carriage with different motives: '様々な(さまざまな)用事や(ようじや)熱い(あつい)夢、そして(および)切実な(せつじつな)欲望を(よくぼうお)胸に(むねに)秘めた(ひめた)複数の(ふくすうの)乗客たちが...'.",
      "ja": "文章の中に「あるうららかな春の午後、片田舎の駅前で、様々な用事や熱い夢、および切実な欲望を胸に秘めた複数の乗客たちが、一台の古い乗合馬車に乗り込んで出発を待っていた」とあります。"
    }
  },
  {
    "id": "gr_n1_242",
    "type": "reading",
    "category": "graded_reader",
    "passage": "馬車に(ばしゃに)乗り合わせた(のりあわせた)乗客たちの(じょうきゃくたちの)事情は(じじょうは)それぞれ(それぞれ)異なって(ことなって)いた。母親が(ははおやが)危篤で(きとくで)今にも(いまにも)死にそうだという(しにそうだという)報せを(しらせお)受けて(うけて)先を急ぐ(さきおいそぐ)農婦の(のうふの)若者(わかもの)、市場の(いちばの)相場で(そうばで)大金を(たいきんお)儲けようと(もうけようと)野心に(やしんに)燃える(もえる)商人(しょうにん)、そして(および)愛し合う(あいしあう)若い(わかい)男女など(だんじょなど)、それぞれの(それぞれの)人生の(じんせいの)縮図が(しゅくずが)狭い(せまい)車内の(しゃないの)なかに(なかに)ひしめき合って(ひしめきあって)いた。",
    "pronunciation": "ばしゃ に のりあわせた じょうきゃく たち の じじょう は それぞれ ことなって いた...",
    "question": "馬車の中にひしめき合っていた乗客たちの、それぞれの「切実な人生の事情」の具体的な例は何でしたか。",
    "answers": ["死にそうな母親のもとへ急ぐ若者、相場で大儲けを狙う商人、愛し合う若い男女などの事情"],
    "wrong_answers": ["『痴人の愛(ちじんのあい)』の譲治のように、ナオミの社交ダンスと英語のレッスン代を支払うための金策の事情", "『小僧の神様(こぞうのかみさま)』のように、秤屋の仙吉に寿司を奢るための食券を印刷する事情", "『更級日記(さらしなにっき)』のように、等身大の仏像を売って源氏物語の五十余巻を購入するための金策の事情"],
    "english": "The circumstances of the passengers sharing the coach were diverse: a young peasant rushing ahead upon receiving news that his mother was critical and close to death; a merchant burning with ambition to make massive profits in market speculation; and young men and women in love—a microcosm of their respective lives crowded together inside the cramped vehicle.",
    "japanese": "馬車の車内は人生の縮図。危篤の母のもとへ急ぐ息子、株の相場で大儲けを企む商人、甘い愛に酔う恋人たちなど、利己的で切実な目的がひしめき合っています。",
    "explanation": {
      "en": "The passage details the various personal goals of the travelers: '母親が(ははおやが)危篤で...急ぐ農婦の若者(わかもの)、市場の(いちばの)相場で大金を儲けようと...商人、そして(および)愛し合う(あいしあう)若い男女...'.",
      "ja": "文章の中に「母親が危篤で今にも死にそうだという報せを受けて先を急ぐ農婦の若者、市場の相場で大金を儲けようと野心に燃える商人、および愛し合う若い男女など、それぞれの人生の縮図が狭い車内のなかにひしめき合っていた」とあります。"
    }
  },
  {
    "id": "gr_n1_243",
    "type": "reading",
    "category": "graded_reader",
    "passage": "しかし、乗客たちの(じょうきゃくたちの)運命を(うんめいお)握る(にぎる)馬車の(ばしゃの)御者は(ぎょしゃは)、前日の(ぜんじつの)深刻な(しんこくな)睡眠不足(すいみんぶそく)と(と)、うららかな(うららかな)春の(はるの)午後の(ごごの)あまりの(あまりの)暖かさの(あたたかさの)ために(ために)、手綱を(たづなお)握った(にぎった)まま(まま)激しい(はげしい)居眠り運転に(いねむりうんてんに)陥って(おちいって)しまう。馬車が(ばしゃが)うねうねとした(うねうねとした)危険な(きけんな)峠道へ(とうげみちへ)と差し掛かって(さしかかって)も、御者は(ぎょしゃは)全く(まったく)目を覚ます(めをさます)ことはなかった。",
    "pronunciation": "しかし、じょうきゃく たち の うんめい を にぎる ばしゃ の ぎょしゃ は、ぜんじつ の しんこくな...",
    "question": "乗客たちの命運を握る馬車の御者が、走行中に陥ってしまった致命的な過失とその原因は何でしたか。",
    "answers": ["深刻な睡眠不足と春の暖かさのために、手綱を握ったまま激しい居眠り運転に陥ったこと"],
    "wrong_answers": ["『おくのほそ道(おくのほそみち)』のように「蛤のふたみにわかれ行く秋ぞ」と詠んで、手綱を川に投げ捨てたこと", "『ごん狐(ごんぎつね)』のように、悪戯キツネのごんを追いかけるために火縄銃を持って馬車から飛び降りたこと", "『注文の多い料理店(ちゅうもんのおおいりょうりてん)』のように、西洋料理店に入って体に塩や酢を塗る作業に没頭したこと"],
    "english": "However, the driver of the stagecoach, who held the fate of the passengers, fell into a heavy sleep while holding the reins due to a severe lack of sleep from the previous day and the extreme warmth of the mild spring afternoon. Even as the carriage approached a dangerous, winding mountain pass, the driver did not wake up at all.",
    "japanese": "しかし、彼らの命を乗せた馬車の「御者（馬の運転手）」は、ひどい寝不足と春のポカポカした陽気のせいで、手綱を握ったまま激しい居眠り運転に落ちてしまいます。峠の崖道に入っても彼は眠ったままです。",
    "explanation": {
      "en": "The driver fell asleep due to sleep deprivation and warm weather: '御者は(ぎょしゃは)、前日の(ぜんじつの)深刻な(しんこくな)睡眠不足...暖かさのために...激しい居眠り運転に陥って(おちいって)しまう...'.",
      "ja": "文章の中に「乗客たちの運命を握る馬車の御者は、前日の深刻な睡眠不足と、うららかな春の午後のあまりの暖かさのために、手綱を握ったまま激しい居眠り運転に陥ってしまう」とあります。"
    }
  },
  {
    "id": "gr_n1_244",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ついに(ついに)手綱を(たづなお)失った(うしなった)馬たちは(うまたちは)、うねうねとした(うねうねとした)峠道の(とうげみちの)カーブで(かーぶで)曲がりきれず(まがりきれず)、凄まじい(すさまじい)スピードで(すぴーどで)崖から(がけから)真っ逆さまに(まっさかさまに)転落して(てんらくして)しまう。激しい(はげしい)クラッシュの(くらっしゅの)衝撃で(しょうげきで)、馬車は(ばしゃは)木っ端微塵に(こっぱみじんに)大破し(たいはし)、それぞれの(それぞれの)夢や(ゆめや)愛を(あいお)抱えていた(かかえていた)乗客たちは(じょうきゃくたちは)、御者と(ぎょしゃと)共に(ともに)一人残らず(ひとりのこらず)即死して(そくしして)しまうのだった。",
    "pronunciation": "ついに たづな を うしなった うまたち は、うねうね と した とうげみち の かーぶ で...",
    "question": "崖のカーブを曲がりきれずに馬車が転落した結果、乗客たちと御者に訪れた凄惨極まる結末は何でしたか。",
    "answers": ["馬車が崖から真っ逆さまに転落して木っ端微塵に大破し、乗客も御者も一人残らず全員が即死した"],
    "wrong_answers": ["『ごん狐(ごんぎつね)』のように、全員がキツネに変身して「お前だったのか」と叫びながら逃げ去った", "『小僧の神様(こぞうのかみさま)』のように、全員がお稲荷様（寿司の神様）になって天へ昇り、寿司を奢り合った", "『更級日記(さらしなにっき)』のように、全員が等身大の仏像に姿を変え、源氏物語を読んだ"],
    "english": "Finally, the horses, having lost control of the reins, could not clear a curve on the winding mountain pass and plunged headlong down the cliff at a terrifying speed. Due to the impact of the violent crash, the stagecoach was smashed to smithereens, and all the passengers harboring their respective dreams and love died instantly along with the driver, without a single survivor.",
    "japanese": "制御を失った馬は、急カーブを曲がりきれず、猛スピードで崖下へと真っ逆さまに転落。凄まじい大破の衝撃により、夢や愛を抱いていた乗客たちも御者も、一瞬で全員即死します。",
    "explanation": {
      "en": "The carriage plunged off the cliff, killing everyone instantly: '崖から(がけから)真っ逆さまに(まっさかさまに)転落して(てんらくして)しまう。...乗客たちは(じょうきゃくたちは)、御者と(ぎょしゃと)共に(ともに)一人残らず即死して...'.",
      "ja": "文章の中に「ついに手綱を失った馬たちは、うねうねとした峠道のカーブで曲がりきれず、凄まじいスピードで崖から真っ逆さまに転落してしまう。激しいクラッシュの衝撃で、馬車は木っ端微塵に大破し、それぞれの夢や愛を抱えていた乗客たちは、御者と共に一人残らず即死してしまうのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_245",
    "type": "reading",
    "category": "graded_reader",
    "passage": "凄まじい(すさまじい)クラッシュと(くらっしゅと)人間の(にんげんの)死の(しの)直後(ちょくご)、馬の(うまの)背中に(せなかに)止まって(とまって)いた(いた)「一匹の(いっぴきの)小さな(ちいさな)蠅(はえ)」だけは(だけは)、人間の(にんげんの)すべての(すべての)生老病死や(せいろうびょうしや)世俗的な(せぞくてきな)欲望を(よくぼうお)嘲笑う(あざわらう)かのように(かのように)、何事も(なにごとも)なかったかのように(なかったかのように)ふわりと(ふわりと)飛び立ち(とびたち)、どこまでも(どこまでも)青い(あおい)大空へと(おおぞらへと)優雅に(ゆうがに)舞い上がって(まいあがって)いくのだった。人間の(にんげんの)営みの(いとなみの)儚さと(はかなさと)大自然の(だいしぜんの)圧倒的な(あっとうてきな)無関心を(むかんしんお)冷徹に(れいてつに)対比させた(たいひさせた)極上の(ごくじょうの)結末である。",
    "pronunciation": "すさまじい くらっしゅ と にんげん の し の ちょくご、うま の せなか に とまって いた...",
    "question": "大惨劇の直後、馬の背に止まっていた「一匹の蠅」がとった、この小説のテーマを象徴する驚くべき対照的な行動は何ですか。",
    "answers": ["人間の生老病死や欲望を嘲笑うかのように何事もなくふわりと飛び立ち、青い大空へ優雅に舞い上がった"],
    "wrong_answers": ["『よだかの星(よだかのほし)』のように、燐の火となってカシオペア座の隣で青く輝く「はえの星」になった", "『武士道(ぶしどう)』の精神に感動し、崖の上の御者の死体の傍らで厳粛に自決（切腹）を試みた", "『一房の葡萄(ひとふさのぶどう)』のように、一房の葡萄を抱えて崖の下へ降り、死んだジムの死体に謝罪した"],
    "english": "Immediately after the terrifying crash and human deaths, only 'a single tiny fly' that had been resting on the horse's back flew up lightly, as if mocking all of human life, death, and mundane desires, and soared gracefully into the endless blue sky as if nothing had happened. It is an exquisite conclusion coldly contrasting the transience of human endeavors with the overwhelming indifference of nature.",
    "japanese": "凄惨な死の直後、馬の背中に止まっていた「1匹の蠅」だけが、人間の欲望や死など全く意に介さず、何事もなかったかのようにフワリと飛び立ち、青い大空へと優雅に舞い上がっていきます。冷徹極まる神の視点の結末です。",
    "explanation": {
      "en": "The fly escaped untouched, highlighting the indifference of the universe to human tragedy: '「一匹の(いっぴきの)小さな(ちいさな)蠅(はえ)」だけは...何事もなかったかのようにふわりと飛び立ち、どこまでも青い大空へと優雅に舞い上がっていく...'.",
      "ja": "文章の中に「馬の背中に止まっていた『一匹の小さな蠅』だけは、人間のすべての生老病死や世俗的な欲望を嘲笑うかのように、何事もなかったかのようにふわりと飛び立ち、どこまでも青い大空へと優雅に舞い上がっていくのだった」とあります。"
    }
  }
];

// ----------------------------------------------------
// Story 50: 宇治拾遺物語・絵仏師良秀 (古典)
// gr_n1_246 to gr_n1_250
// ----------------------------------------------------
const story50 = [
  {
    "id": "gr_n1_246",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『絵仏師良秀(えぶっしりょうしゅう)』は、鎌倉時代(かまくらじだい)に編纂された(へんさんされた)説話文学の(せつわぶんがくの)傑作である(けっさくである)『宇治拾遺物語(うじしゅういものがたり)』に(に)収録された(しゅうろくされた)、極限状態における(きょくげんじょうたいにおける)芸術家の(げいじゅつかの)執念と(しゅうねんと)狂気を(きょうきお)描いた(えがいた)古典の(こてんの)最高峰(さいこうほう)の名作である。平安時代の(へいあんじだいの)京都(きょうと)に住む(すむ)優れた(すぐれた)絵仏師である(えぶっしである)良秀の(りょうしゅうの)家から(いえから)突然(とつぜん)火災が(かさいが)発生し(はっせいし)、家が(いえが)凄まじい(すさまじい)勢いで(いきおいで)燃え上がった(もえあがった)のだった。",
    "pronunciation": "えぶっしりょうしゅう は、かまくらじだい に へんさんされた せつわぶんがく の けっさく である...",
    "question": "『宇治拾遺物語』に収録された『絵仏師良秀』の冒頭において、京都の優れた絵仏師である良秀の身に起こった大災害は何でしたか。",
    "answers": ["良秀の自宅から突然火災が発生し、凄まじい勢いで燃え上がったこと"],
    "wrong_answers": ["『おくのほそ道(おくのほそみち)』のように、大雨（五月雨）で最上川が氾濫し、良秀の家が全て水没したこと", "『ごん狐(ごんぎつね)』のように、悪戯キツネが良秀の家に忍び込んで、仏像の絵の具を全て川に投げ捨てたこと", "『人間椅子(にんげんいす)』のように、良秀が作った高級な仏壇の中に醜い家具職人が潜り込んで生活したこと"],
    "english": "'The Buddhist Painter Yoshihide' (Ebusshi Yoshihide) is a peak classical masterpiece recorded in the 'Tales of Uji Collection' (Uji Shui Monogatari), a collection of tale literature compiled during the Kamakura period, depicting the obsession and madness of an artist under extreme conditions. A sudden fire broke out from the house of Yoshihide, an excellent Buddhist painter living in Kyoto during the Heian period, and the house burned up with terrifying force.",
    "japanese": "鎌倉時代の説話文学『宇治拾遺物語』に収められた、芸術家小説の元祖とも言える『絵仏師良秀』。良秀の家から突然出火し、自宅がすさまじい炎に包まれる場面から始まります。",
    "explanation": {
      "en": "The story begins with a disastrous house fire: '良秀の(りょうしゅうの)家から(いえから)突然(とつぜん)火災が(かさいが)発生し(はっせいし)、家が凄まじい勢いで燃え上がった...'.",
      "ja": "文章の中に「優れた絵仏師である良秀の家から突然火災が発生し、家が凄まじい勢いで燃え上がったのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_247",
    "type": "reading",
    "category": "graded_reader",
    "passage": "家が(いえが)炎に(ほのおに)包まれる(つつまれる)中(なか)、良秀は(りょうしゅうは)家の中に(いえのなかに)取り残されて(とりのこされて)いる(いる)最愛の(さいあいの)妻子や(さいしや)、貴重な(きちょうな)衣類(いるい)などの(などの)家財道具を(かざいどうぐお)一切(いっさい)救出しよう(きゅうしゅつしよう)とは(とは)しなかった。彼は(かれは)ただ(ただ)一人(ひとり)外へと(そとへと)逃げ出し(にげだし)、ただ(ただ)燃え盛る(もえさかる)自宅の(じたくの)凄まじい(すさまじい)炎を(ほのおお)道路の(どうろの)向かい側から(むかいがわから)じっと(じっと)見つめ続けて(みつめつづけて)いたのだった。",
    "pronunciation": "いえ が ほのお に つつまれる なか、りょうしゅう は いえ の なか に とりのこされて いる...",
    "question": "自宅が激しく炎に包まれる緊急事態において、外へ避難した良秀がとった、周囲から見れば信じがたい冷酷な行動は何でしたか。",
    "answers": ["家の中にいる妻子や家財道具を一切救出しようとせず、ただ外から燃え盛る炎を見つめ続けたこと"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』のように、妻子と一緒に曾根崎の森の松の木の下で喉を突いて心中したこと", "『一房の葡萄(ひとふさのぶどう)』のように、ジムの家へ行って「絵の具を盗んでごめんなさい」と泣きながら謝罪したこと", "『小僧の神様(こぞうのかみさま)』のように、奉公人の仙吉に寿司を奢るための食券を炎の中に投げ入れ続けたこと"],
    "english": "While the house was engulfed in flames, Yoshihide made no attempt to rescue his beloved wife and children trapped inside, nor any of his valuable clothing or household goods. He escaped outside all by himself and just stood across the street, staring intently at the terrifying fire consuming his home.",
    "japanese": "火事の最中、家の中には最愛の妻子が取り残されていましたが、良秀は家族も財産も一切助けようとしません。ただ1人外へ這い出て、燃え盛る自宅をじっと凝視し続けます。",
    "explanation": {
      "en": "Yoshihide prioritized watching the fire over saving his family: '妻子や(さいしや)...家財道具を(かざいどうぐお)一切(いっさい)救出しようとはしなかった。彼はただ一人外へと逃げだし...見つめ続けていた...'.",
      "ja": "文章の中に「良秀は家の中に取り残されている最愛の妻子や、貴重な衣類などの家財道具を一切救出しようとはしなかった。彼はただ一人外へと逃げだし、ただ燃え盛る自宅の凄まじい炎を道路の向かい側からじっと見つめ続けていたのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_248",
    "type": "reading",
    "category": "graded_reader",
    "passage": "近所の人々が(きんじょのひとびとが)「妻子が(さいしが)中に(なかに)いるのに(いるのに)何と(なんと)いうことだ(いうことだ)！」と(と)大騒ぎして(おおさわぎして)責め立てる(せめたてる)中(なか)、良秀は(りょうしゅうは)「あはは(あはは)、なんと(なんと)素晴らしい(すばらしい)！不動明王の(ふどうみょうおうの)後ろの(うしろの)炎の(ほのおの)描き方は(かきかたは)、これまで(これまで)私が(わたしが)描いて(えがいて)いた(いた)ものとは(ものとは)まったく(まったく)違う(ちがう)。本物の(ほんものの)炎の(ほのおの)揺らぎと(ゆらぎと)崩れゆく(くずれゆく)色彩の(しきさいの)真実を(しんじつお)、ついに(ついに)理解できた(りかいできた)！」と(と)狂喜乱舞して(きょうきらんぶして)笑い出す(わらいだす)のだった。",
    "pronunciation": "きんじょ の ひとびと が さいし が なか に いる のに なんという ことだ と...",
    "question": "責め立てる近所の人々をよそに、自分の家と妻子が燃える光景を見つめていた良秀が、狂喜乱舞して叫んだ信じがたいセリフは何でしたか。",
    "answers": ["「不動明王の後ろの炎の描き方の真実を、ついに理解できた！」と喜んで笑ったこと"],
    "wrong_answers": ["「トカトントンと金槌の音が響くから、私の家は燃える必要があったのだ！」と喜んで笑ったこと", "「これでお雪が雪女であることを暴露した誓いの祟りが完了した！」と喜んで笑ったこと", "「人間は形（猩々緋の兜）を失えば、ただの雑魚として無数の槍に貫かれるのだ！」と喜んで笑ったこと"],
    "english": "While neighbors made a great uproar and accused him, crying 'How can you do this when your wife and children are inside!', Yoshihide burst into a mad, joyful laugh: 'Aha, how magnificent! The way of painting the flames behind the Fudo Myo-o (Acala) is completely different from what I used to paint. At last, I have understood the truth of real flames and crumbling colors!'",
    "japanese": "非難する人々に対し、良秀は「なんという素晴らしさだ！不動明王の背後の炎は、こうやって燃えるのだ。ついに本物の火の色彩の真実が理解できた！」と、大火災の前で狂喜乱舞します。",
    "explanation": {
      "en": "Yoshihide was ecstatic about learning to paint fire realistically: '「あはは、なんと素晴らしい！不動明王の後ろの炎の描き方は...真実を、ついに理解できた！」と狂喜乱舞して笑い出す...'.",
      "ja": "文章の中に「良秀は『あはは、なんと素晴らしい！不動明王の後ろの炎の描き方は、これまで私が描いていたものとはまったく違う。本物の炎の揺らぎと崩れゆく色彩の真実を、ついに理解できた！』と狂喜乱舞して笑い出すのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_249",
    "type": "reading",
    "category": "graded_reader",
    "passage": "良秀にとっては(りょうしゅうにとっては)、家族の(かぞくの)命や(いのちや)自分の(じぶんの)全財産が(ぜんざいさんが)燃え尽きる(もえつきる)ことの(ことの)悲しみよりも(かなしみよりも)、自分が(じぶんが)一生を(いっしょうお)捧げて(ささげて)追求して(ついきゅうして)きた(きた)「芸術(げいじゅつ)の(の)極致(きょくち)」を(お)自らの(みずからの)目で(めで)見て(みて)極める(きわめる)ことこそが、至高の(しこうの)幸福であり(こうふくであり)絶対的な(ぜったいてきな)価値(かち)だったのだ。人間の(にんげんの)世俗的な(せぞくてきな)倫理(りんり)を(お)遥かに(はるかに)超越した(ちょうえつした)「芸術至上主義(げいじゅつしじょうしゅぎ)」の(の)極限の(きょくげんの)狂気が(きょうきが)活写されて(かっしゃされて)いる。",
    "pronunciation": "りょうしゅう にとっては、かぞく の いのち や じぶん の ぜんざいさん が もえつきる こと の...",
    "question": "自宅の火災の前で狂喜した良秀の行動が体現している、世俗の倫理や家族の命すら遥かに超越した「絶対的価値観」とは何ですか。",
    "answers": ["芸術の極致を自らの目で見て極めることを至高とする「芸術至上主義」の狂気的な価値観"],
    "wrong_answers": ["『武士道(ぶしどう)』に従って忠義を尽くし、主君のために大義を成し遂げて切腹する「名誉」の価値観", "『おくのほそ道(おくのほそみち)』のように、草庵を他人に売り払って一切の所有を排する「風雅」の価値観", "『夫婦善哉(めおとぜんざい)』のように、何があっても柳吉を見捨てずに大阪の味を二人で噛み締める「腐れ縁」の価値観"],
    "english": "For Yoshihide, rather than the grief of losing his family's lives or his entire fortune, observing and perfecting the 'pinnacle of art' to which he dedicated his life with his own eyes was his supreme happiness and absolute value. It vividly depicts the extreme madness of 'aestheticism' (art for art's sake), which far transcends human mundane ethics.",
    "japanese": "彼にとっては家族の命も全財産も、一生をかけた「芸術の極致」の理解に比べれば塵に等しかったのです。倫理を軽々と超え、絵画の真実を掴む「芸術至上主義」の極限の狂気が描かれます。",
    "explanation": {
      "en": "Yoshihide valued the perfection of his art above all worldly ethics: '「芸術の極致」を自らの目で見て極めることこそが、至高の幸福であり絶対的な価値だったのだ。...芸術至上主義の...狂気が活写されている...'.",
      "ja": "文章の中に「良秀にとっては、家族の命や自分の全財産が燃え尽きることの悲しみよりも、自分が一生を捧げて追求してきた『芸術の極致』を自らの目で見て極めることこそが、至高の幸福であり絶対的な価値だったのだ」とあります。"
    }
  },
  {
    "id": "gr_n1_250",
    "type": "reading",
    "category": "graded_reader",
    "passage": "火事の(かじの)後(のち)、良秀が(りょうしゅうが)自宅の(じたくの)炎を(ほのおお)基に(もとに)描き上げた(かきあげた)「不動明王(ふどうみょうおう)」の(の)絵は(えは)、観る(みる)者すべてが(すべてが)あまりの(あまりの)リアリズムに(りありずむに)平伏する(へいふくする)空前の(くうぜんの)傑作(けっさく)となった。人々は(ひとびとは)良秀を(りょうしゅうお)「稀代の(きたいの)天才(てんさい)」と(と)称え(たたえ)、彼を(かれを)非難する(ひなんする)者は(ものは)誰も(だれも)いなくなった。250作品に(にじゅうごじゅっさくひんに)及ぶ(およぶ)多読(たどく)ライブラリの(らいぶらりの)グランドフィナーレを(ぐらんどふぃなーれお)飾る(かざる)、壮絶な(そうぜつな)芸術の(げいじゅつの)勝利(しょうり)の結末である。",
    "pronunciation": "かじ の のち、りょうしゅう が じたく の ほのお を もと に かきあげた ふどうみょうおう の...",
    "question": "『絵仏師良秀』の結末において、良秀が命がけで描き上げた不動明王の絵に対する人々の評価と、この説話の結末は何ですか。",
    "answers": ["あまりのリアリズムに人々は平伏して「稀代の天才」と称え、彼を非難する者は誰もいなくなったという結末"],
    "wrong_answers": ["『蠅(はえ)』のように、不動明王の背中に一匹のハエが止まり、そのまま青空へと優雅に飛び去って終わったという結末", "『トカトントン(とかとんとん)』のように、絵の具を塗るたびに金槌の音が響き、不動明王の絵を全て引き裂いて終わったという結末", "『赤い蝋燭と人魚(あかいろうそくとにんぎょ)』のように、不動明王が巨大な津波を呼び起こし、京都の街を一晩で海の底へ沈めて終わったという結末"],
    "english": "After the fire, the painting of 'Fudo Myo-o' that Yoshihide completed based on the flames of his burning home became an unprecedented masterpiece of realism before which all viewers prostrated themselves. People praised Yoshihide as 'a genius of the age,' and no one accused him anymore. A magnificent conclusion of the victory of art, decorating the grand finale of the 250-story library.",
    "japanese": "火事の後、良秀が描き上げた「不動明王」の画は、火の鳥がのたうつような空前の大傑作となり、人々は彼の狂気的芸術を「稀代の天才」と絶賛します。多読ライブラリ250作品を締めくくる芸術の勝利です。",
    "explanation": {
      "en": "The painting was hailed as an unparalleled masterpiece, silencing all critics: '「不動明王」の絵は、観る者すべてがあまりのリアリズムに平伏する空前の傑作となった。人々は良秀を「稀代の天才」と称え...'.",
      "ja": "文章の中に「火事の後、良秀が自宅の炎を基に描き上げた『不動明王』の絵は、観る者すべてがあまりのリアリズムに平伏する空前の傑作となった。人々は良秀を『稀代の天才』と称え、彼を非難する者は誰もいなくなった」とあります。"
    }
  }
];

// Append stories to N1 cache
cache.n1["46"] = story46;
cache.n1["47"] = story47;
cache.n1["48"] = story48;
cache.n1["49"] = story49;
cache.n1["50"] = story50;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log("🎉 Successfully appended stories 46-50 (Ningen Isu, Tokatonton, Meoto Zenzai, Hae, Ebusshi Yoshihide) to N1 generation cache!");
