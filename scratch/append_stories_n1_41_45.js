import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

if (!cache.n1) {
  cache.n1 = {};
}

// ----------------------------------------------------
// Story 41: 小僧の神様 (志賀直哉)
// gr_n1_201 to gr_n1_205
// ----------------------------------------------------
const story41 = [
  {
    "id": "gr_n1_201",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『小僧の神様(こぞうのかみさま)』は、大正時代(たいしょうじだい)に志賀直哉(しがなおや)によって書かれた(かかれた)、他者への(たしゃへの)ささやかな(ささやかな)慈悲と(じへと)人間の(にんげんの)偽善の(ぎぜんの)葛藤を(かっとうお)静かに(しずかに)描いた(えがいた)「心境小説(しんきょうしょうせつ)」の名作(めいさく)である。秤屋の(はかりやの)奉公人である(ほうこうにんである)幼い(おさない)小僧の(こぞうの)仙吉は(せんきちは)、寿司を(すしお)食べてみたい(たべてみたい)という強い(つよい)憧れを(あこがれお)抱いて(いだいて)いたが、貧しいために(まずしいために)寿司屋の(すしやの)屋台の(やたいの)前で(まえで)立ち尽くし(たちつくし)、値段の(ねだんの)高さに(たかさに)諦めて(あきらめて)寂しく(さびしく)去る(さる)しかなかった。",
    "pronunciation": "こぞうのかみさま は、たいしょうじだい に しがなおや によって かかれた、たしゃ へ の ささやかな...",
    "question": "物語の冒頭において、貧しい秤屋の奉公人である小僧の仙吉が心に抱いていた強い憧れと、彼の悲しい現実は何でしたか。",
    "answers": ["寿司を食べたいと強く願っていたが、貧しいために値段の高さに諦めて去るしかなかったこと"],
    "wrong_answers": ["『おくのほそ道(おくのほそみち)』のように、草庵を他人に譲って直ちにみちのくへ旅立ちたいと願ったこと", "『ごん狐(ごんぎつね)』のように、川で兵十が捕った大きな鰻を盗み出してすべて逃がしてやりたいと願ったこと", "『痴人の愛(ちじんのあい)』のように、ナオミと一緒に社交ダンスや英語のプライベートレッスンを受けたいと願ったこと"],
    "english": "'The Patron Saint of a Schoolboy' (Kozo no Kamisama) is a masterpiece of 'shinkyo-shosetsu' (state-of-mind novel) written by Naoya Shiga during the Taisho period, quietly depicting minor benevolence toward others and the inner conflict of human hypocrisy. Senkichi, a young apprentice at a scale shop, harbored a strong longing to eat sushi, but because of his poverty, he could only stand before a sushi stall, give up due to the high price, and walk away sadly.",
    "japanese": "志賀直哉のヒューマニズムあふれる代表作『小僧の神様』。貧しい秤屋の丁稚（小僧）である仙吉は、寿司が食べたくてたまらないものの、屋台の寿司の高さに手が出せず涙をのみます。",
    "explanation": {
      "en": "The passage details Senkichi's desire and poverty: '仙吉は(せんきちは)...寿司を(すしお)食べてみたい(たべてみたい)...貧しいために...値段の(ねだんの)高さに(たかさに)諦めて(あきらめて)去る(さる)...'.",
      "ja": "文章の中に「秤屋の奉公人である幼い小僧の仙吉は、寿司を食べてみたいという強い憧れを抱いていたが、貧しいために寿司屋の屋台の前で立ち尽くし、値段の高さに諦めて寂しく去るしかなかった」とあります。"
    }
  },
  {
    "id": "gr_n1_202",
    "type": "reading",
    "category": "graded_reader",
    "passage": "仙吉が(せんきちが)寿司を(すしお)諦めた(あきらめた)惨めな(みじめな)様子を(ようすお)、偶然(ぐうぜん)その場に(そのばに)居合わせた(いあわせた)若い(わかい)貴族院議員の(きぞくいんぎいんの)「A」は(は)目撃して(もくげきして)いた。Aは(えーは)「あの子に(あのこに)寿司を(すしお)お腹いっぱい(おなかいっぱい)食べさせて(たべさせて)やりたい」と(と)強く(つよく)思った(おもった)が、「自分が(じぶんが)施しを(ほどこしお)する(する)姿が(すがたが)、周囲から(しゅういから)『偽善(ぎぜん)』や(や)『自己満足(じこまんぞく)』と見られる(みられる)のではないか」という自意識に(じいしきに)苛まれ(さいなまれ)、その場では(そのばでは)声を(こえお)かけられなかった。",
    "pronunciation": "せんきち が すし を あきらめた みじめな ようす を、ぐうぜん その ば に いあわせた わかい...",
    "question": "仙吉の姿を偶然目撃した若い貴族院議員のAが、彼に寿司を奢りたいと思いながらも、その場で声をかけられなかった理由は何ですか。",
    "answers": ["「自分の施しが、周囲から偽善や自己満足と見られるのではないか」という自意識に苛まれたため"],
    "wrong_answers": ["『武士道(ぶしどう)』の教えに従い、身分の卑しい者に施しを与えることは名誉に関わると判断したため", "『女生徒(じょせいと)』のように、朝一番の目覚めの憂鬱によって会話する気力が完全に失われていたため", "『おくのほそ道(おくのほそみち)』のように、大垣で蛤を引き裂いて別れるような悲しい別れを恐れたため"],
    "english": "A young member of the House of Peers, 'A', who happened to be there, witnessed Senkichi's miserable resignation. A strongly thought, 'I want to let that boy eat his fill of sushi,' but tortured by his self-consciousness that 'my giving alms might be seen by others as hypocrisy or self-satisfaction,' he could not bring himself to speak to him at that moment.",
    "japanese": "その場に居合わせた若い貴族院議員のAは、仙吉を哀れに思い「奢ってやりたい」と願うものの、「自分の善行は単なる自己満足や偽善ではないか」という強い自意識に葛藤し、躊躇します。",
    "explanation": {
      "en": "The politician struggled with his own self-consciousness and fear of looking hypocritical: '「自分が(じぶんが)施しを(ほどこしお)する(する)姿が...『偽善』や『自己満足』と見られるのではないか」...'.",
      "ja": "文章の中に「『自分が施しをする姿が、周囲から偽善や自己満足と見られるのではないか』という自意識に苛まれ、その場では声をかけられなかった」とあります。"
    }
  },
  {
    "id": "gr_n1_203",
    "type": "reading",
    "category": "graded_reader",
    "passage": "数日後(すうじつご)、どうしても(どうしても)諦めきれない(あきらめきれない)Aは(えーは)、仙吉の(せんきちの)働く(はたらく)秤屋を(はかりやお)特定し(とくていし)、身分を(みぶんお)隠した(かくした)まま(まま)「この(この)切符で(きっぷで)寿司を(すしお)食べてきなさい(たべてきなさい)」と、事前に(じぜんに)自分で(じぶんで)お金を(おかねお)支払って(しはらって)おいた(おいた)個別の(こべつの)寿司屋の(すしやの)食券を(しょっけんお)渡した(わたした)。仙吉は(せんきちは)驚き(おどろき)ながらも(ながらも)寿司屋へ(すしやへ)走り(はしり)、そこで(そこで)人生で(じんせいで)初めて(はじめて)新鮮で(しんせんで)極上の(ごくじょうの)寿司を(すしお)限界まで(げんかいまで)満喫する(まんきつする)のだった。",
    "pronunciation": "すうじつご、どうしても あきらめきれない えー は、せんきち の はたらく はかりや を とくてい し...",
    "question": "Aが葛藤の末に実行した、仙吉にプライドを傷つけずに寿司をお腹いっぱい食べさせるための工夫は何でしたか。",
    "answers": ["身分を隠して、事前に料金を支払っておいた個別の寿司屋の食券を仙吉に手渡したこと"],
    "wrong_answers": ["『ごん狐(ごんぎつね)』のように、兵十の留守に栗や松茸を投げ入れるのと同じ方法で、寿司を秤屋の店内に投げ入れたこと", "『更級日記(さらしなにっき)』のように、等身大の仏像の口の中に寿司を詰め込んでおき、仙吉がお祈りした時に開くようにしたこと", "『注文の多い料理店(ちゅうもんのおおいりょうりてん)』のように、塩や酢を体に塗らせた上で、お皿に載せた寿司を奥の部屋で提供したこと"],
    "english": "A few days later, unable to give up, A identified the scale shop where Senkichi worked and, keeping his identity hidden, handed him a food ticket for a specific sushi restaurant for which he had paid in advance, saying, 'Go eat sushi with this ticket.' Although surprised, Senkichi ran to the sushi restaurant and, for the first time in his life, enjoyed fresh and exquisite sushi to his heart's content.",
    "japanese": "後日、Aは仙吉の店を調べ上げ、正体を隠して「この切符で寿司を食べなさい」と、前払いで手配した寿司の食券を仙吉に手渡します。仙吉は夢のような極上の寿司を限界まで堪能します。",
    "explanation": {
      "en": "A successfully bought the sushi for Senkichi anonymously via a prepaid ticket: '身分を(みぶんお)隠した(かくした)まま...事前に(じぜんに)自分で(じぶんで)お金を(おかねお)支払って(しはらって)おいた...食券を(しょっけんお)渡した...'.",
      "ja": "文章の中に「身分を隠したまま『この切符で寿司を食べてきなさい』と、事前に自分でお金を支払っておいた個別の寿司屋の食券を渡した」とあります。"
    }
  },
  {
    "id": "gr_n1_204",
    "type": "reading",
    "category": "graded_reader",
    "passage": "極上の(ごくじょうの)寿司を(すしお)満腹に(まんぷくに)食べた(たべた)仙吉は(せんきちは)、「あの(あの)親切な(しんせつな)お方は(おかたは)、人間ではなく(にんげんではなく)自分を(じぶんお)哀れんで(あわれんで)天から(てんから)下りてきて(おりてきて)くれた(くれた)『お稲荷様(おいなりさま)（寿司の神様(すしのかみさま)）』に(に)違いない(ちがいない)」と(と)信じ込む(しんじこむ)ようになった。仙吉は(せんきちは)日々の(ひびの)過酷な(かこくな)奉公の(ほうこうの)なかで(なかで)、「自分には(じぶんには)神様が(かみさまが)ついていて(ついていて)くれる(くれる)」という精神的な(せいしんてきな)救済を(きゅうさいお)得て(えて)、生き生きと(いきいきと)働き出す(はたらきだす)のだった。",
    "pronunciation": "ごくじょう の すし を まんぷく に たべた せんきち は、あの しんせつな おかた は にんげん ではなく...",
    "question": "寿司を奢ってもらった仙吉は、自分に親切にしてくれたAの正体をどのように解釈し、それが彼にどのような好影響を与えましたか。",
    "answers": ["「自分を哀れんで天から下りてきた寿司の神様（お稲荷様）」と信じ、神が守ってくれるという希望を得て働きだした"],
    "wrong_answers": ["「自分を騙して金を引き裂こうとする詐欺師の九平次」と疑い、二度と秤屋の仕事を信じられなくなった", "「自分を捕食しようとする山奥の西洋料理店の山猫」と理解し、夜になると顔が恐怖でくしゃくしゃになった", "「自分が将来『源氏物語』の光源氏になることを予言した叔母」と信じ、現実の仕事を辞めてファンタジーに耽溺した"],
    "english": "Having eaten his fill of exquisite sushi, Senkichi came to believe: 'That kind gentleman must not be a human, but 'Oinari-sama' (the Patron Saint of Sushi) who took pity on me and came down from heaven.' Amidst his harsh daily apprenticeship, Senkichi obtained spiritual salvation, thinking, 'God is watching over me,' and began to work with lively energy.",
    "japanese": "大満足の仙吉は、身分を隠して去ったAの正体を、天から舞い降りた「お稲荷様（寿司の神様）」に違いないと狂信。神が自分を見てくれているという確信から、奉公に励む希望を得ます。",
    "explanation": {
      "en": "Senkichi interpreted A as a deity, giving him spiritual strength: '「あの(あの)親切な(しんせつな)お方は...自分を(じぶんお)哀れんで...下りてきてくれた『お稲荷様』に違いない」...救済を(きゅうさいお)得て...'.",
      "ja": "文章の中に「『あの親切なお方は、人間ではなく自分を哀れんで天から下りてきてくれたお稲荷様（寿司の神様）に違いない』と信じ込むようになった。…『自分には神様がついていてくれる』という精神的な救済を得て、生き生きと働き出すのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_205",
    "type": "reading",
    "category": "graded_reader",
    "passage": "一方(いっぽう)、Aは(えーは)仙吉が(せんきちが)「神様(かみさま)」を(お)信仰して(しんこうして)感謝している(かんしゃしている)事実を(じじつお)風の噂で(かぜのうわさで)知り(しり)、「自分は(じぶんは)ただの(ただの)偽善的な(ぎぜんてきな)人間に(にんげんに)すぎないのに(すぎないのに)、あの子の(あのこの)美しい(うつくしい)純真な(じゅんしんな)心に(こころに)対して(たいして)嘘を(うそお)ついてしまった(ついてしまった)」という深い(ふかい)哀愁と(あいしゅうと)寂しさを(さびしさお)抱く(いだく)のだった。他者へ(たしゃへ)の(の)慈悲が(じひが)もたらす(もたらす)救い(すくい)と、自己の(じこの)偽善への(ぎぜんへの)静かな(しずかに)苦悩が(くのうが)交錯する(こうさくする)、極上の(ごくじょうの)近代日本文学(きんだいにほんぶんがく)の結末である。",
    "pronunciation": "いっぽう、えー は せんきち が かみさま を しんこう して かんしゃ している じじつ を かぜのうわさ で しり...",
    "question": "仙吉が自分を「神様」と信じて感謝していると知ったAが、心の中に抱いた静かな苦悩と哀愁は何でしたか。",
    "answers": ["「自分はただの偽善的な人間にすぎないのに、子供の美しい純真な心に嘘をついてしまった」という寂しさと苦悩"],
    "wrong_answers": ["「なぜ自分はもっと早く切腹して、武士道としての完璧な名誉を証明しなかったのだろう」という武士としての後悔", "「なぜ自分は最上川の激流の中で、彼に蛤のふたみを投げて一緒に別れを惜しまなかったのだろう」という旅先での後悔", "「あの子が寿司の代金を支払わずに、自分の議員としての財産を全て社交ダンス代に消費したこと」に対する怒り"],
    "english": "Meanwhile, A learned through rumors that Senkichi was practicing faith and thanking 'God,' and felt a deep melancholy and loneliness: 'Even though I am just a hypocritical human, I have lied to that child's beautiful, pure heart.' It is an exquisite conclusion of modern Japanese literature, where the salvation brought by benevolence toward others and quiet suffering over one's own hypocrisy intersect.",
    "japanese": "Aは仙吉が自分を神として信仰していると知り、「自分はただの俗な人間に過ぎないのに、少年の純真な魂を欺いてしまった」と自嘲。善行の裏にある偽善への静かな苦悩を抱いて物語は終わります。",
    "explanation": {
      "en": "A was burdened by the purity of Senkichi's belief compared to his own human limitations: '「自分は(じぶんは)ただの(ただの)偽善的な(ぎぜんてきな)人間に(にんげんに)すぎないのに...嘘を(うそお)ついてしまった」という深い(ふかい)哀愁...'.",
      "ja": "文章の中に「Aは仙吉が『神様』を信仰して感謝している事実を風の噂で知り、『自分はただの偽善的な人間にすぎないのに、あの子の美しい純真な心に対して嘘をついてしまった』という深い哀愁と寂しさを抱くのだった」とあります。"
    }
  }
];

// ----------------------------------------------------
// Story 42: 一房の葡萄 (有島武郎)
// gr_n1_206 to gr_n1_210
// ----------------------------------------------------
const story42 = [
  {
    "id": "gr_n1_206",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『一房の葡萄(ひとふさのぶどう)』は、大正時代(たいしょうじだい)に有島武郎(ありしまたけお)によって書かれた(かかれた)、幼少期の(ようしょうきの)過ちの(あやまちの)葛藤と(かっとうと)、大人の(おとなの)無条件の(むじょうけんの)愛による(あいによる)救済を(きゅうさいお)描いた(えがいた)児童文学の(じどうぶんがくの)傑作である(けっさくである)。絵を描く(えをかく)ことが大好きな(だいすきな)主人公の(しゅじんこうの)「私(わたし)」は(は)、同級生で(どうきゅうせいで)あるハーフの(はーふの)美しい(うつくしい)少年ジムが(じむが)持っている(もっている)非常に(ひじょうに)鮮やかで(あざやかで)高価な(こうかな)外国製の(がいこくせいの)絵の具に(えのぐに)対して(たいして)、激しい(はげしい)羨望(せんぼう)と(と)物欲を(ぶつよくお)抑えきれなく(おさえきれなく)なって(なって)しまうのだった。",
    "pronunciation": "ひとふさのぶどう は、たいしょうじだい に ありしまたけお によって かかれた、ようしょうき の あやまち の...",
    "question": "『一房の葡萄』の冒頭において、絵を描くことが大好きだった主人公の少年が抱いた、抑えきれない強い羨望と物欲の対象は何でしたか。",
    "answers": ["同級生のジムが持っている、鮮やかで高価な外国製の絵の具"],
    "wrong_answers": ["『おくのほそ道(おくのほそみち)』のように、芭蕉が最上川で川下りをするために使用した頑丈な木製の舟", "『ごん狐(ごんぎつね)』のように、兵十が病気の母親のために川で捕った大きな新鮮な鰻", "『注文の多い料理店(ちゅうもんのおおいりょうりてん)』のように、西洋料理店の壁にかけられた金ピカのピストル"],
    "english": "'A Bunch of Grapes' (Hitofusa no Budo) is a masterpiece of children's literature written by Takeo Arishima during the Taisho period, depicting the conflicts of childhood mistakes and salvation through the unconditional love of an adult. The protagonist 'I', who loved drawing, became unable to suppress his intense envy and desire for the extremely vibrant and expensive foreign-made paints owned by his classmate Jim, a handsome biracial boy.",
    "japanese": "有島武郎によるヒューマニズムに満ちた児童名作『一房の葡萄』。絵を描くのが好きな少年「私」は、同級生のジムが持つ美しい外国製絵の具に激しい憧れと物欲を抱きます。",
    "explanation": {
      "en": "The passage states that the protagonist coveted Jim's paints: '同級生で(どうきゅうせいで)ある...ジムが持っている(もっている)非常に(ひじょうに)鮮やかで(あざやかで)高価な(こうかな)外国製の(がいこくせいの)絵の具...'.",
      "ja": "文章の中に「同級生であるハーフの美しい少年ジムが持っている非常に鮮やかで高価な外国製の絵の具に対して、激しい羨望と物欲を抑えきれなくなってしまうのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_207",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある(ある)日(ひ)の放課後(ほうかご)、誰も(だれも)いない(いない)教室で(きょうしつで)、私は(わたしは)誘惑に(ゆうわくに)負けて(まけて)ジムの(じむの)引き出しから(ひきだしから)青と(あおと)黄色の(きいろの)絵の具を(えのぐお)盗み(ぬすみ)、ポケットに(ぽけっとに)入れて(いれて)しまう。しかし、その(その)直後に(ちょくごに)ジムに(じむに)発見され(はっけんされ)、「泥棒(どろぼう)」として(として)先生の(せんせいの)もとへ(もとへ)連れて行かれて(つれていかれて)しまう。私は(わたしは)自分が(じぶんが)しでかした(しでかした)卑怯な(ひきょうな)行為に対する(こういにたいする)激しい(はげしい)羞恥心(しゅうちしん)と、友達を(ともだちお)裏切った(うらぎった)罪悪感で(ざいあくかんで)頭が(あたまが)真っ白になり(まっしろになり)、ただ(ただ)涙を(なみだお)流して(ながして)震える(ふるえる)しかなかった。",
    "pronunciation": "ある ひ の ほうかご、だれ も いない きょうしつ で、わたし は ゆうわく に まけて じむ の...",
    "question": "誰もいない教室で誘惑に負けてジムの絵の具を盗んだ結果、それが発覚した際に少年が陥った精神状態は何でしたか。",
    "answers": ["卑怯な行為に対する激しい羞恥心と友達を裏切った罪悪感で頭が真っ白になり、ただ涙を流して震えた"],
    "wrong_answers": ["『武士道(ぶしどう)』の掟に従って、名誉を守るために即座にポケットの絵の具で切腹しようと計画した", "『女生徒(じょせいと)』のように、大人の虚栄心を辛辣に批判し、「私は王子様のいないシンデレラだ」と独白して笑った", "『おくのほそ道(おくのほそみち)』の芭蕉のように、「五月雨を集めて早し最上川」と叫んで教室を飛び出した"],
    "english": "One day after school, in an empty classroom, I yielded to temptation, stole the blue and yellow paints from Jim's drawer, and put them in my pocket. However, immediately afterward, I was discovered by Jim and taken to the teacher as a 'thief.' With intense shame for the cowardly act I committed and guilt for betraying my friend, my mind went completely blank, and I could only weep and shiver.",
    "japanese": "放課後、ついに誘惑に負けて絵の具を盗み出してしまった少年。しかし現場をジムに見つかり、先生の前へと突き出されます。少年は極限の羞恥と罪悪感から、涙を流してパニックになります。",
    "explanation": {
      "en": "The protagonist was overwhelmed by guilt and fear upon being caught: '卑怯な(ひきょうな)行為に対する(こういにたいする)激しい(はげしい)羞恥心(しゅうちしん)と、友達を(ともだちお)裏切った(うらぎった)罪悪感で...ただ涙を流して震える...'.",
      "ja": "文章の中に「私は自分がしでかした卑怯な行為に対する激しい羞恥心と、友達を裏切った罪悪感で頭が真っ白になり、ただ涙を流して震えるしかなかった」とあります。"
    }
  },
  {
    "id": "gr_n1_208",
    "type": "reading",
    "category": "graded_reader",
    "passage": "私を(わたしを)迎えた(むかえた)担任の(たんにんの)女性教師は(じょせいきょうしは)、激しく(はげしく)怒ったり(おこったり)罰を(ばつお)与えたり(あたえたり)する(する)のではなく(のではなく)、震える(ふるえる)私の(わたしの)肩を(かたお)やさしく(やさしく)抱きしめ(だきしめ)てくれた。そして(そして)彼女は(かのじょは)「もう(もう)泣かなくて(なかなくて)いいよ(いいよ)」と(と)言い(いい)、庭から(にわから)採ってきた(とってきた)ばかりの(ばかりの)「一房の(ひとふさの)紫色の(むらさきいろの)美しい(うつくしい)葡萄(ぶどう)」を(お)私に(わたしに)手渡し(てわたし)、「これを(これを)食べて(たべて)心を(こころお)落ち着かせ(おちつかせ)なさい」と無条件の(むじょうけんの)愛で(あいで)包み込んで(つつみこんで)くれたのだった。",
    "pronunciation": "わたし を むかえた たんにん の じょせいきょうし は、はげしく おこったり ばつ を あたえたり する のではなく...",
    "question": "絵の具を盗んで泣き震える少年に対し、担任の女性教師が示した、この物語のテーマである驚くべき対応は何でしたか。",
    "answers": ["怒ったり罰を与えたりせず、やさしく抱きしめて「一房の美しい葡萄」を手渡し心を落ち着かせたこと"],
    "wrong_answers": ["『ごん狐(ごんぎつね)』のように、火縄銃を持ち出して「また盗みに来たか」と叫んで少年の足を撃ち抜いたこと", "『外科室(げかしつ)』のように、麻酔を一切使用せずにメスで少年のポケットを切り裂き、絵の具を強制的に奪回したこと", "『更級日記(さらしなにっき)』のように、等身大の仏像の前で「なぜ実体のない絵の具ばかり愛したのだ」と後悔させたこと"],
    "english": "The female teacher who received me did not get angry or punish me; instead, she gently embraced my trembling shoulders. Saying 'You don't have to cry anymore,' she handed me 'a beautiful bunch of purple grapes' freshly picked from the garden and wrapped me in unconditional love, saying, 'Eat this and calm your mind.'",
    "japanese": "しかし、女の先生は少年を怒鳴りつけるのではなく、優しく抱きしめ、「もう泣かなくていい」と、採れたての美しい「一房の葡萄」を渡して少年の深く傷ついた心を慰めます。",
    "explanation": {
      "en": "The teacher comforted the boy with mercy and grapes: '激しく怒ったり罰を与えたりするのではなく、震える私の肩をやさしく抱きしめて...「一房の紫色の美しい葡萄」を私に手渡し...'.",
      "ja": "文章の中に「激しく怒ったり罰を与えたりするのではなく、震える私の肩をやさしく抱きしめてくれた。そして彼女は『もう泣かなくていいよ』と言い、庭から採ってきたばかりの『一房の紫色の美しい葡萄』を私に手渡し」とあります。"
    }
  },
  {
    "id": "gr_n1_209",
    "type": "reading",
    "category": "graded_reader",
    "passage": "先生の(せんせいの)無条件の(むじょうけんの)慈愛に(じあいに)深く(ふかく)心を(こころお)打たれた(うたれた)私は(わたしは)、その(その)葡萄の(ぶどうの)甘美な(かんびな)味を(あじお)生涯(しょうがい)忘れない(わすれない)と(と)誓った(ちかった)。翌日(よくじつ)、私は(わたしは)勇気を(ゆうきお)出して(だして)ジムの(じむの)もとへ(もとへ)行き(いき)、「昨日は(きのうは)本当に(ほんとうに)ごめんなさい(ごめんなさい)」と(と)涙ながらに(なみだながらに)謝罪した(しゃざいした)。ジムは(じむは)笑顔で(えがおで)私の(わたしの)手を(てお)握りしめ(にぎりしめ)、二人は(ふたりは)以前よりも(いぜんよりも)さらに(さらに)深い(ふかい)友情で(ゆうじょうで)結ばれる(むすばれる)のだった。",
    "pronunciation": "せんせい の むじょうけん の じあい に ふかく こころ を うたれた わたし は、その ぶどう の...",
    "question": "葡萄の甘美な味を通じて先生の慈愛を感じた少年が、翌日勇気を出して実行したことと、その後の友情の結末は何でしたか。",
    "answers": ["ジムのもとへ行って涙ながらに謝罪し、ジムも笑顔で手を握り返して深い友情で結ばれた"],
    "wrong_answers": ["『痴人の愛(ちじんのあい)』の譲治のように、ジムの社交ダンスのドレス代を支払うために自分の小遣いを全て渡した", "『おくのほそ道(おくのほそみち)』のように、ジムと一緒に「夏草や兵どもが夢の跡」と俳句を競い合って別れた", "『小僧の神様(こぞうのかみさま)』のように、ジムの靴の中にこっそり秤屋の食券を入れて神様と思わせた"],
    "english": "Deeply moved by the teacher's unconditional affection, I vowed never to forget the sweet taste of the grapes. The next day, gathering my courage, I went to Jim and tearfully apologized: 'I am truly sorry about yesterday.' Jim shook my hand with a smile, and the two of us were bound by a friendship even deeper than before.",
    "japanese": "先生の愛に救われた少年は、翌日、勇気を出してジムに直接謝罪します。ジムは笑顔で少年の手を握り、二人の間には以前にも増して真実の友情が芽生えました。",
    "explanation": {
      "en": "The boy apologized to Jim, who accepted it with a handshake: 'ジムのもとへ行き、「昨日は本当にごめんなさい」と涙ながらに謝罪した。ジムは笑顔で私の手を握りしめ...'.",
      "ja": "文章の中に「翌日、私は勇気を出してジムのもとへ行き、『昨日は本当にごめんなさい』と涙ながらに謝罪した。ジムは笑顔で私の手を握りしめ、二人は以前よりもさらに深い友情で結ばれるのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_210",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『一房の葡萄(ひとふさのぶどう)』の(の)結末において(けつまつにおいて)、大人に(おとなに)なった(なった)主人公は(しゅじんこうは)、今でも(いまでも)葡萄の(ぶどうの)季節が(きせつが)来ると(くると)、「あの時の(あのときの)先生の(せんせいの)美しい(うつくしい)白い(しろい)手(て)」と(と)「温かい(あたたかい)葡萄の(ぶどうの)一房(ひとふさ)」を(お)鮮やかに(あざやかに)思い出す(おもいだす)。過ちを(あやまちお)犯した(おかした)子供を(こどもお)頭ごなしに(あたまごなしに)否定せず(ひていせず)、慈悲によって(じひによって)正しい(正しい)道へ(みちへ)と導いた(みちびいた)教育の(きょういくの)理想が(りそうが)、千年の(せんねんの)美徳として(びとくとして)光り輝く(ひかりかがやく)名作である。",
    "pronunciation": "ひとふさのぶどう の けつまつ において、おとな に なった しゅじんこう は、いまでも ぶどう の...",
    "question": "大人になった主人公が、今でも葡萄の季節が訪れるたびに鮮やかに思い出す、彼の人生の道標となった思い出は何ですか。",
    "answers": ["あの時の先生の美しい白い手と、温かい一房の葡萄の思い出"],
    "wrong_answers": ["『ごん狐(ごんぎつね)』のように、兵十が自分をごん狐と勘違いして火縄銃で撃ち抜いた悲惨な思い出", "『耳なし芳一(みみなしほういち)』のように、全身に般若心経を書き忘れたため怨霊に両耳をむしり取られた怪奇の思い出", "『注文の多い料理店(ちゅうもんのおおいりょうりてん)』のように、山猫の西洋料理店で体に塩や酢を塗られた恐怖の思い出"],
    "english": "In the conclusion of 'A Bunch of Grapes,' the grown-up protagonist still vividly recalls 'the teacher's beautiful white hands back then' and 'that warm bunch of grapes' whenever the grape season arrives. It is a masterpiece where the ideal of education—guiding a child who made a mistake onto the right path through mercy instead of flat rejection—shines as a timeless virtue.",
    "japanese": "大人になった主人公は、秋になり葡萄の実る季節が来るたび、あの時の先生の美しい手と、自分を救ってくれた「一房の葡萄」の温もりを思い出し、感謝を捧げます。",
    "explanation": {
      "en": "The memory of the teacher's hands and the grapes remained a lifelong inspiration: '「あの時の(あのときの)先生の(せんせいの)美しい(うつくしい)白い(しろい)手(て)」と「温かい(あたたかい)葡萄の(ぶどうの)一房(ひとふさ)」を鮮やかに思い出す...'.",
      "ja": "文章の中に「大人になった主人公は、今でも葡萄の季節が来ると、『あの時の先生の美しい白い手』と『温かい葡萄の一房』を鮮やかに思い出す」とあります。"
    }
  }
];

// ----------------------------------------------------
// Story 43: 幸福 (中島敦)
// gr_n1_211 to gr_n1_215
// ----------------------------------------------------
const story43 = [
  {
    "id": "gr_n1_211",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『幸福(こうふく)』は、昭和時代(しょうわじだい)に中島敦(なかじまあつし)によって書かれた(かかれた)、夢と(ゆめと)現実の(げんじつの)逆転を通じて(ぎゃくてんをつうじて)人間の(にんげんの)幸福の本質を(こうふくのほんしつお)鋭く(わるく)風刺した(ふうした)歴史哲学小説の(れきしてつがくしょうせつの)名作である(めいさくである)。古代アッシリアの(こだいあっしりあの)過酷な(かこくな)境遇に(きょうぐうに)ある(ある)老奴隷は(ろうどれいは)、昼間は(ひるまは)酷使されて(こくしされて)死ぬような(しぬような)労働に(ろうどうに)喘いでいた(あえいでいた)が、毎晩(まいばん)眠りにつくと(ねむりにつくと)「自分が(じぶんは)偉大な(いだいな)王様になって(おうさまになって)豪奢な(ごうしゃな)宮廷で(きゅうていで)美食と(びしょくと)権力を(けんりょくお)満喫している(まんきつしている)夢」を(お)見て(みて)いたのだった。",
    "pronunciation": "こうふく は、しょうわじだい に なかじまあつし によって かかれた、ゆめ と げんじつ の ぎゃくてん を...",
    "question": "『幸福』の主人公である古代アッシリアの老奴隷は、昼間の過酷な奴隷労働に対し、夜眠るとどのような信じられない夢を毎晩見ていましたか。",
    "answers": ["自分が偉大な王様になって、豪華な宮廷で美食と権力を満喫している夢"],
    "wrong_answers": ["『山月記(さんげつき)』のように、自分が狂気によって巨大な虎に変身し、月に吠えながら羊を襲う夢", "『文字禍(moji ka)』のように、自分が刻んだ粘土板の文字の精霊に襲われ、数万枚の粘土板の下敷きになる夢", "『名人伝(めいじんでん)』のように、修行の末に弓矢という言葉すら完全に忘れてぼんやり立ち尽くす夢"],
    "english": "'Happiness' (Kofu) is a masterpiece of philosophical fiction written by Atsushi Nakajima in the Showa period, sharply satirizing the essence of human happiness through the inversion of dream and reality. An old slave in a harsh situation in ancient Assyria suffered during the day from exhausting, deadly labor, but every night when he fell asleep, he dreamed of 'himself becoming a great king and enjoying gastronomy and power in a luxurious palace.'",
    "japanese": "中島敦の寓話的な名作『幸福』。アッシリアの悲惨な老奴隷は、昼間は死ぬような労働を強いられていますが、夜眠ると「自分が豪奢な王様になって美食を堪能する夢」を毎晩見ます。",
    "explanation": {
      "en": "The passage states that the slave dreamed of being a king every night: '毎晩(まいばん)眠りにつくと「自分が(じぶんは)偉大な(いだいな)王様になって...美食と権力を満喫している夢」...'.",
      "ja": "文章の中に「毎晩眠りにつくと『自分が偉大な王様になって豪奢な宮廷で美食と権力を満喫している夢』を見ていたのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_212",
    "type": "reading",
    "category": "graded_reader",
    "passage": "対照的に(たいしょうてきに)、本物の(ほんものの)アッシリアの(あっしりあの)王様は(おうさまは)、昼間は(ひるまは)絶対的な(ぜったいてきな)権力と(けんりょくと)贅沢を(ぜいたくお)享受して(きょうじゅして)いるものの、毎晩(まいばん)眠る(ねむる)たびに(たびに)「自分が(じぶんは)卑しい(いやしい)奴隷になって(どれいになって)酷い(ひどい)鞭打ちを(むちうちお)受け(うけ)、重い(おもい)石を(いしお)運ばされて(はこばされて)泣いている(ないている)夢」に(に)苛まれていた(さいなまれていた)。王様は(おうさまは)毎晩の(まいばんの)悪夢への(あくむへの)極度の(きょくどの)恐怖から(きょうふから)不眠症に(ふみんしょうに)なり(なり)、心身ともに(しんしんともに)著しく(いちじるしく)衰弱していった(すいじゃくしていった)のである。",
    "pronunciation": "たいしょうてき に、ほんもの の あっしりあ の おうさま は、ひるま は ぜったいてきな...",
    "question": "老奴隷と対照的に、本物のアッシリアの王様が毎晩見る悪夢の内容と、それが王様にもたらした深刻な健康被害は何でしたか。",
    "answers": ["「自分が卑しい奴隷になって鞭打たれて石を運ぶ夢」を見て、不眠症になり心身ともに衰弱した"],
    "wrong_answers": ["『おくのほそ道(おくのほそみち)』のように「自分が蛤の二見になって引き裂かれ、最上川に落とされる夢」を見てノイローゼになった", "『ごん狐(ごんぎつね)』のように「自分が悪戯キツネのごんになって、兵十の火縄銃で毎日撃ち抜かれる夢」を見て失明した", "『女生徒(じょせいと)』のように「自分が王子様のいないシンデレラになって、東京の路地裏でカフェの女給になる夢」を見て吐血した"],
    "english": "In contrast, the actual King of Assyria, while enjoying absolute power and luxury during the day, was tormented every night by a dream where 'he became a lowly slave, receiving terrible lashings, carrying heavy stones, and weeping.' The King developed insomnia from extreme fear of his nightly nightmares, and became severely weakened both physically and mentally.",
    "japanese": "逆に、本物のアッシリアの王様は、昼間は権力と富を誇るものの、夜眠ると「自分が卑しい奴隷になって鞭で打たれ、泣き叫ぶ夢」に苛まれ、恐怖から重度の不眠症に陥り衰弱していきます。",
    "explanation": {
      "en": "Tormented by slave dreams, the King suffered physically: '毎晩眠るたびに「自分が卑しい奴隷になって...夢」に苛まれていた...不眠症になり、心身ともに著しく衰弱していった...'.",
      "ja": "文章の中に「毎晩眠るたびに『自分が卑しい奴隷になって酷い鞭打ちを受け、重い石を運ばされて泣いている夢』に苛まれていた。王様は毎晩の悪夢への極度の恐怖から不眠症になり、心身ともに著しく衰弱していったのである」とあります。"
    }
  },
  {
    "id": "gr_n1_213",
    "type": "reading",
    "category": "graded_reader",
    "passage": "この(この)不思議な(ふしぎな)現象により(げんしょうにより)、老奴隷は(ろうどれいは)「一日の(いちにちの)半分は(はんぶんは)王様(おうさま)なのだから(のだから)、自分は(じぶんは)最高に(さいこうに)幸福だ(こうふくだ)」と(と)達観し(たっかんし)、昼間の(ひるまの)労働の(ろうどうの)痛みすら(いたみすら)超越して(ちょうえつして)幸福に(こうふくに)満ちて(みちて)いた。一方で(いっぽうで)王様は(おうさまは)「一日の(いちにちの)半分は(はんぶんは)奴隷なのだから(のだから)、自分は(じぶんは)世界で(せかいで)最も(もっとも)不幸な(ふこうな)人間だ(にんげんだ)」と(と)絶望していた(ぜつぼうしていた)。現実と(げんじつと)夢の(ゆめの)境界が(きょうかいが)崩れ(くずれ)、「人間にとって(にんげんにとって)真の(しんの)人生とは(じんせいとは)どちらなのか(どちらなのか)」という深遠な(しんえんな)問いが(といが)提示される(ていじされる)。",
    "pronunciation": "この ふしぎな げんしょう により、ろうどれい は いちにち の はんぶん は おうさま なのだから...",
    "question": "夢と現実の逆転現象に対し、老奴隷と王様はそれぞれ自分の「幸福度」についてどのように達観・絶望していましたか。",
    "answers": ["奴隷は「一日の半分は王様だから最高に幸福だ」と達観し、王は「半分は奴隷だから最も不幸だ」と絶望した"],
    "wrong_answers": ["奴隷は「半分はキツネだから栗が拾えて幸福だ」と達観し、王は「半分はカニだから缶詰にされて不幸だ」と絶望した", "奴隷は「半分は武士だから切腹できて幸福だ」と達観し、王は「半分は女給だから一日数銭しか稼げず不幸だ」と絶望した", "奴隷は「半分は物理学者だから幸福だ」と達観し、王は「半分はストレイ・シープだから迷子になって不幸だ」と絶望した"],
    "english": "Due to this strange phenomenon, the old slave transcended the pain of his daytime labor, feeling full of happiness with the philosophical outlook: 'Since half of my day is spent as a king, I am extremely happy.' On the other hand, the King despaired, 'Since half of my day is spent as a slave, I am the most unhappy man in the world.' The boundary between reality and dream collapsed, presenting a profound question: 'Which is the true life for a human?'",
    "japanese": "老奴隷は「人生の半分は王様だから私は最高にハッピーだ」と達観し、肉体の苦痛を克服します。逆に王様は「半分は悲惨な奴隷だから自分は不幸のどん底だ」と絶望。何が「真実の生」なのかという哲学が展開されます。",
    "explanation": {
      "en": "The characters evaluated their happiness based on their dreams: '老奴隷は「一日の(いちにちの)半分は(はんぶんは)王様...幸福だ」と達観...王様は「一日の半分は奴隷...不幸な人間だ」と絶望...'.",
      "ja": "文章の中に「老奴隷は『一日の半分は王様なのだから、自分は最高に幸福だ』と達観し、…一方で王様は『一日の半分は奴隷なのだから、自分は世界で最も不幸な人間だ』と絶望していた」とあります。"
    }
  },
  {
    "id": "gr_n1_214",
    "type": "reading",
    "category": "graded_reader",
    "passage": "過酷な(かこくな)現実の(げんじつの)なかで(なかで)、老奴隷の(ろうどれいの)肉体は(にくたいは)ついに(ついに)限界を(げんかいを)迎え(むかえ)、ある(ある)朝(あさ)の(の)労働中に(ろうどうちゅうに)倒れて(たおれて)そのまま(そのまま)息を引き取った(いきをひきとった)。しかし、その(その)死に顔は(しにがおは)、冷酷な(れいこくな)鞭の(むちの)痕を(あとお)背中に(せなかに)残しながら(のこしながら)も、まるで(まるで)栄華を(えいがお)極めた(きわめた)偉大な(いだいな)王者が(おうじゃが)極上の(ごくじょうの)夢の中で(ゆめのなかで)微笑んでいる(ほほえんでいる)かのように(かのように)美しく(うつくしく)安らかであった(やすらかであった)という。",
    "pronunciation": "かこくな げんじつ の なか で、ろうどれい の にくたい は ついに げんかい を むかえ、ある あさ の...",
    "question": "過酷な現実の中でついに死を迎えた老奴隷の「死に顔」は、どのような対照的かつ象徴的な様子をしていましたか。",
    "answers": ["背中に惨めな鞭の痕を残しながらも、偉大な王者が夢の中で微笑んでいるかのように安らかだった"],
    "wrong_answers": ["『ごん狐(ごんぎつね)』のように、兵十に対して「お前だったのか」と叫ぶための悔しそうな形相だった", "『外科室(げかしつ)』のように、麻酔なしの手術の痛みに耐えかねて、胸から大量の鮮血を吹き出していた", "『小僧の神様(こぞうのかみさま)』のように、寿司を食べ損ねた恨みから、口の周りがお稲荷様の形になっていた"],
    "english": "Amidst his harsh reality, the old slave's physical body finally reached its limit, and he collapsed and died one morning during labor. However, his dead face, despite leaving miserable lash marks on his back, was reportedly beautiful and peaceful, as if a great king who had achieved peak glory was smiling inside an exquisite dream.",
    "japanese": "過酷な現実の中でついに限界を迎え、死亡した老奴隷。しかし彼の遺体は、背中に惨めな鞭の痕を刻まれつつも、王者の如き気高き微笑と極限の安らぎを浮かべていました。",
    "explanation": {
      "en": "Though marked by abuse, the slave died with a peaceful, regal expression: 'その(その)死に顔は、冷酷な(れいこくな)鞭の(むちの)痕を(あとお)背中に(せなかに)残しながらも...偉大な(いだいな)王者が...微笑んでいるかのように...安らかであった...'.",
      "ja": "文章の中に「その死に顔は、冷酷な鞭の痕を背中に残しながらも、まるで栄華を極めた偉大な王者が極上の夢の中で微笑んでいるかのように美しく安らかであったという」とあります。"
    }
  },
  {
    "id": "gr_n1_215",
    "type": "reading",
    "category": "graded_reader",
    "passage": "老奴隷が(ろうどれいが)この世を(このよお)去った(さった)後も(あとも)、残された(のこされた)本物の(ほんものの)アッシリアの(あっしりあの)王様は(おうさまは)、なおも(なおも)毎晩の(まいばんの)「自分が(じぶんは)奴隷として(どれいとして)鞭打たれて(むちうたれて)苦しむ(くるしむ)悪夢(あくむ)」に(に)怯え(おびえ)続け(つづけ)、孤独な(こどくな)絶望の(ぜつぼうの)なかで(なかで)生きる(いきる)のだった。主観的な(しゅかんてきな)意識こそが(いしきこそが)現実を(げんじつお)規定する(きていする)という、中島敦の(なかじまあつしの)卓越した(たくえつした)懐疑精神が(かいぎせいしんが)光る(ひかる)不条理寓話(ふじょうりぐうわ)の(の)傑作である。",
    "pronunciation": "ろうどれい が このよ を さった あと も、のこされた ほんもの の あっしりあ の おうさま は...",
    "question": "老奴隷が死んでこの世を去った後も、生き残った本物のアッシリアの王様を待ち受けていた不条理な運命は何でしたか。",
    "answers": ["なおも毎晩自分が奴隷として鞭打たれる悪夢に怯え続け、絶望の中で生きる運命"],
    "wrong_answers": ["『山月記(さんげつき)』のように、自分がついに本当の巨大な虎に変身し、王宮から山奥へ逃亡する運命", "『文字禍(moji ka)』のように、アッシリアの書庫に眠る数万枚の粘土板をすべて食べることを強制される運命", "『おくのほそ道(おくのほそみち)』のように、門人の曾良と一緒に大垣から伊勢へ向けて徒歩で再び旅立つ運命"],
    "english": "Even after the old slave left this world, the remaining real King of Assyria continued to cower every night in fear of the nightmare where 'he suffered being whipped as a slave,' living inside a lonely despair. It is a masterpiece of absurd fable showing Atsushi Nakajima's outstanding skeptical spirit: that subjective consciousness itself defines reality.",
    "japanese": "老奴隷が救われて死んだ後も、生き残った本物の王は「毎晩奴隷として生きる悪夢」から逃れられず、地獄の如き不眠に絶望し続けます。「主観の認識こそが現実を決定する」という懐疑の傑作です。",
    "explanation": {
      "en": "The King remained trapped in his nightly torment even after the slave died: 'なおも(なおも)毎晩の(まいばんの)「自分が(じぶんは)奴隷として(どれいとして)鞭打たれて(むちうたれて)苦しむ(くるしむ)悪夢(あくむ)」に(に)怯え(おびえ)続け(つづけ)...'.",
      "ja": "文章の中に「老奴隷がこの世を去った後も、残された本物のアッシリアの王様は、なおも毎晩の『自分が奴隷として鞭打たれて苦しむ悪夢』に怯え続け、孤独な絶望のなかで生きるのだった」とあります。"
    }
  }
];

// ----------------------------------------------------
// Story 44: 形 (菊池寛)
// gr_n1_216 to gr_n1_220
// ----------------------------------------------------
const story44 = [
  {
    "id": "gr_n1_216",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『形(かたち)』は、大正時代(たいしょうじだい)に菊池寛(きくちかん)によって書かれた(かかれた)、人間の(にんげんの)外見が(がいけんが)持つ(もつ)威光と(いこうと)内面の(ないめんの)実質(じっしつ)の(の)不条理な(ふじょうりな)乖離を(かいりお)描いた(えがいた)短編小説の(たんぺんしょうせつの)名作である(めいさくである)。戦場で(せんじょうで)無敵の(むてきの)勇名を(ゆうめいお)馳せる(はせる)武士(ぶし)・中村新兵衛は(なかむらしんべえは)、「猩々緋の(しょうじょうひの)兜(かぶと)」と「黒糸威の(くろいとおどしの)鎧(よろい)」を(お)着用して(ちゃくようして)いることで(ことで)あまりにも(あまりにも)有名(ゆうめい)であり、敵は(てきは)その姿を(そのすがたお)見た(みた)だけで(だけで)「新兵衛だ(しんべえだ)！」と恐れて(おそれて)戦わずして(たたかわずして)逃げ出す(にげだす)のだった。",
    "pronunciation": "かたち は、たいしょうじだい に きくちかん によって かかれた、にんげん の がいけん が もつ...",
    "question": "武士・中村新兵衛が戦場で無敵の勇名を馳せ、敵がその姿を見ただけで恐れて逃げ出す象徴となっていた彼の「外見の特徴（形）」は何でしたか。",
    "answers": ["「猩々緋の兜」と「黒糸威の鎧」"],
    "wrong_answers": ["『おくのほそ道(おくのほそみち)』の芭蕉のように、頭に被ったみちのくの旅人のための破れた笠と草鞋", "『ごん狐(ごんぎつね)』のように、兵十の獲物を逃がすために首から下げた泥だらけの大きな鰻", "『注文の多い料理店(ちゅうもんのおおいりょうりてん)』のように、西洋料理店に入るためのイギリスの兵隊の格好とネクタイピン"],
    "english": "'The Image' (Katachi) is a masterpiece of short fiction written by Kan Kikuchi in the Taisho period, depicting the absurd divergence between the authority of human appearance and inner substance. Nakamura Shinbei, a samurai who boasted invincible fame on the battlefield, was extremely famous for wearing 'a scarlet helmet' (shojohi no kabuto) and 'black-threaded armor' (kuroito-odoshi no yoroi), and enemies fled without fighting just seeing that figure, crying 'It's Shinbei!'",
    "japanese": "菊池寛の極めて鋭い短編『形』。戦場で無敵と恐れられる豪傑・中村新兵衛は、彼のトレードマークである「猩々緋（真っ赤）の兜」と「黒糸威の鎧」で敵を震え上がらせていました。",
    "explanation": {
      "en": "The passage describes Shinbei's famous armor: '「猩々緋の(しょうじょうひの)兜(かぶと)」と「黒糸威の(くろいとおどしの)鎧(よろい)」を(お)着用して(ちゃくようして)いることで...'.",
      "ja": "文章の中に「武士・中村新兵衛は、『猩々緋の兜』と『黒糸威の鎧』を着用していることであまりにも有名であり、敵はその姿を見ただけで『新兵衛だ！』と恐れて」とあります。"
    }
  },
  {
    "id": "gr_n1_217",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある(ある)日(ひ)、新兵衛が(しんべえが)可愛がって(かわいがって)いた(いた)初陣を(ういじんお)控えた(ひかえた)主君の(しゅくんの)若侍が(わかざむらいが)やってきて(やってきて)、「新兵衛殿(しんべえどの)の(の)あの(あの)有名な(ゆうめいな)『猩々緋の(しょうじょうひの)兜(かぶと)』と『黒糸威の(くろいとおどしの)鎧(よろい)』を(お)どうか(どうか)明日の(あすの)戦いの(たたかいの)ために(ために)自分に(じぶんに)貸して(かして)ほしい(ほしい)。敵を(てきお)恐怖させ(きょうふさせ)、華々しい(はなばなしい)手柄を(てがらお)立てたい(たてたい)のだ」と(と)熱望(ねつぼう)したのだった。",
    "pronunciation": "ある ひ、しんべえ が かわいがって いた ういじん を ひかえた しゅくん の わかざむらい が...",
    "question": "初陣を控えた若侍が、新兵衛のもとを訪れて涙ながらに熱望した「無謀な願い」は何でしたか。",
    "answers": ["明日の戦いのために、新兵衛の有名な「猩々緋の兜」と「黒糸威の鎧」を貸してほしいという願い"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』のように、お初と一緒に曾根崎の森の松の木の下で喉を突いて心中してほしいという願い", "『耳なし芳一(みみなしほういち)』のように、自分の全身に般若心経の文字を隙間なく書き写してほしいという願い", "『小僧の神様(こぞうのかみさま)』のように、秤屋の仙吉に自分が神様であると信じ込ませるための演技をしてほしいという願い"],
    "english": "One day, a young samurai of his lord, who was favored by Shinbei and preparing for his first battle, came and passionately requested: 'Please lend me your famous 'scarlet helmet' and 'black-threaded armor' for tomorrow's battle. I want to terrify the enemy and achieve glorious deeds.'",
    "japanese": "ある日、新兵衛が可愛がっていた主君の若侍が初陣を前にして、「新兵衛様のあの有名な兜と鎧を貸してください。敵を怯えさせ、大金星を挙げたいのです」と頼み込みます。",
    "explanation": {
      "en": "The young samurai begged to borrow Shinbei's identity-defining armor: '「猩々緋の(しょうじょうひの)兜(かぶと)』と『黒糸威の(くろいとおどしの)鎧(よろい)』をどうか明日の戦いのために自分に貸してほしい...」'.",
      "ja": "文章の中に「新兵衛殿のあの有名な『猩々緋の兜』と『黒糸威の鎧』をどうか明日の戦いのために自分に貸してほしい。敵を恐怖させ、華々しい手柄を立てたいのだと熱望した」とあります。"
    }
  },
  {
    "id": "gr_n1_218",
    "type": "reading",
    "category": "graded_reader",
    "passage": "新兵衛は(しんべえは)若者の(わかものの)健気な(けなげな)心意気に(こころいきに)感じ入り(かんじいり)、義理を(ぎりお)欠く(かく)ことを知り(しり)ながらも(ながらも)快く(こころよく)自分の(じぶんの)象徴である(しょうちょうである)武具を(ぶぐお)すべて(すべて)貸し与えた(かしあたえた)。そして(そして)新兵衛(しんべえ)自身は(じしんは)、誰の(だれの)目にも(めにも)留まらない(とまらない)ような(ような)、錆びた(さびた)平凡な(へいぼんな)鎧(よろい)と(と)無地の(むじの)地味な(じみな)兜を(かぶとお)着用して(ちゃくようして)明日の(あすの)戦場へと(せんじょうへと)赴く(おもむく)ことに(ことに)したのだった。",
    "pronunciation": "しんべえ は わかもの の けなげな こころいき に かんじいり、ぎり を かく こと を...",
    "question": "若侍の心意気に感じ入った新兵衛がとった対応と、彼自身が戦場へ行くために着用した防具は何でしたか。",
    "answers": ["快く有名な武具をすべて貸し、自分は錆びた平凡な鎧と無地の地味な兜を着用した"],
    "wrong_answers": ["「形など関係ない」と一蹴し、若侍の首をその場で斬り落として武士道の厳しさを教えた", "『おくのほそ道(おくのほそみち)』のように「蛤のふたみにわかれ行く秋ぞ」と詠んで戦場から伊勢へと逃亡した", "『痴人の愛(ちじんのあい)』のように、若侍に社交ダンスの衣装を着せて西洋の舞踏会へ送り出した"],
    "english": "Shinbei, moved by the youth's brave spirit, willingly lent all of his symbolic weapons and armor despite knowing he might be compromising himself. And Shinbei himself decided to head to the battlefield the next day wearing a rusted, ordinary suit of armor and a plain, inconspicuous helmet that caught no one's eye.",
    "japanese": "若者の健気さに免じ、新兵衛は自慢の兜と鎧を貸し出します。そして自分は、誰の目にも留まらないような、錆びたボロ鎧と地味な兜を身につけて戦場へと向かいました。",
    "explanation": {
      "en": "Shinbei lent his armor and wore cheap alternatives: '快く(こころよく)自分の(じぶんの)象徴である(しょうちょうである)武具を(ぶぐお)すべて貸し与えた。...新兵衛自身は...錆びた(さびた)平凡な(へいぼんな)鎧(よろい)と無地の地味な兜を着用して...'.",
      "ja": "文章の中に「快く自分の象徴である武具をすべて貸し与えた。そして新兵衛自身は、誰の目にも留まらないような、錆びた平凡な鎧と無地の地味な兜を着用して明日の戦場へと赴くことにしたのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_219",
    "type": "reading",
    "category": "graded_reader",
    "passage": "翌日の(よくじつの)戦場で(せんじょうで)、新兵衛の(しんべえの)猩々緋の(しょうじょうひの)兜を(かぶとお)被った(かぶった)若侍は(わかざむらいは)、その(その)姿の(すがたの)威光により(いこうにより)敵を(てきお)パニックに(ぱにっくに)陥れ(おとしいれ)、大活躍を(だいかつやくお)収めた(おさめた)。敵は(てきは)偽物と(にせものと)知らずに(しらずに)「新兵衛が(しんべえが)来た(きた)！」と怯え(おびえ)て逃げ惑う(にげまどう)。一方で(いっぽうで)、地味な(じみな)ボロ鎧を(よろいお)着た(きた)本物の(ほんものの)新兵衛に(しんべえに)対しては(たいしては)、敵は(てきは)全く(まったく)恐怖を(きょうふお)感じず(かんじず)、「手頃な(てごろな)雑魚が(ざこが)いる(いる)」と(と)甘く見て(あまくみて)四方から(しほうから)果敢に(かかんに)襲いかかってきた(おそいかかってきた)。",
    "pronunciation": "よくじつ の せんじょう で、しんべえ の しょうじょうひ の かぶと を かぶった わかざむらい は...",
    "question": "戦場において、新兵衛の兜を被った若侍に対する敵の反応と、本物の新兵衛に対する敵の対照的な態度は何でしたか。",
    "answers": ["若侍を本物の新兵衛と恐れて敵は逃げ惑い、地味な鎧の本物の新兵衛には「雑魚だ」と侮って襲いかかった"],
    "wrong_answers": ["若侍が味方を攻撃し始めたため逃げ惑い、本物の新兵衛には「神様だ」と感謝して寿司を提供した", "若侍の首から鰻がぶら下がっているのを見て爆笑し、本物の新兵衛には「最上川の急流だ」と恐れて泳ぎ渡った", "若侍が王子様のいないシンデレラのように泣き、本物の新兵衛には「武士道は死んだ」と叫んで切腹を強要した"],
    "english": "On the battlefield the next day, the young samurai wearing Shinbei's scarlet helmet threw the enemy into a panic due to the authority of that figure, achieving great success. The enemy, not knowing it was a fake, fled in terror crying 'Shinbei is here!' Meanwhile, toward the real Shinbei in the plain, worn-out armor, the enemy felt no fear at all, underestimating him as 'an easy small fry' and boldly attacking him from all directions.",
    "japanese": "戦場では、赤い兜の若侍を見た敵が「新兵衛だ！」とパニックになって敗走。逆に、地味な鎧を着た本物の新兵衛に対しては、敵は全く恐れず「雑魚がいるぞ」と舐めてかかり、包囲して襲ってきます。",
    "explanation": {
      "en": "The appearance of the armor dictated the enemies' fear levels: '敵は偽物と知らずに「新兵衛が来た！」と怯えて逃げ惑う。一方で...本物の新兵衛に対しては...「手頃な雑魚がいる」と甘く見て...'.",
      "ja": "文章の中に「敵は偽物と知らずに『新兵衛が来た！』と怯えて逃げ惑う。一方で、地味なボロ鎧を着た本物の新兵衛に対しては、敵はまったく恐怖を感じず、『手頃な雑魚がいる』と甘く見て四方から果敢に襲いかかってきた」とあります。"
    }
  },
  {
    "id": "gr_n1_220",
    "type": "reading",
    "category": "graded_reader",
    "passage": "本物の(ほんものの)新兵衛は(しんべえは)いつも通り(いつもどおり)無敵の(むてきの)武技を(ぶぎお)振るおうと(ふるおうと)したが、敵が(てきが)自分を(じぶんお)全く(まったく)恐れずに(おそれずに)執拗に(しつように)槍を(やりお)突き出して(つきだして)くる(くる)不気味な(ぶきみな)心理的(しんりてき)圧力に(あつりょくに)直面し(ちょくめんし)、初めて(はじめて)「自分を(じぶんお)守っていたのは(まもっていたのは)実力ではなく(じつりょくではなく)、猩々緋の(しょうじょうひの)兜という『形(かたち)』だったのだ」と(と)愕然と(がくぜんと)した。動揺した(どうようした)新兵衛は(しんべえは)防戦一方となり(ぼうせんいっぽうとなり)、ついに(ついに)無数の(むすうの)槍に(やりに)貫かれて(つらぬかれて)あっけなく(あっけなく)討ち死にして(うちじにして)しまう。外見の(がいけんの)持つ(もつ)恐ろしい(おそろしい)魔力を(まりょくお)描いた(えがいた)大正文学の(たいしょうぶんがくの)不朽の(ふきゅうの)傑作結末である。",
    "pronunciation": "ほんもの の しんべえ は いつもどおり むてき の ぶぎ を ふるおう と したが、てき が じぶん を...",
    "question": "本物の新兵衛が敵の容赦ない攻撃の中で気づいた衝撃的な真実と、中村新兵衛の悲しすぎる結末は何でしたか。",
    "answers": ["自分を守っていたのが実力ではなく「形（外見）」だったと気づき、動揺して無数の槍に貫かれ討ち死にした"],
    "wrong_answers": ["自分を守っていたのがお稲荷様だったと気づき、寿司を喉に詰まらせて屋台の前で病死した", "自分を殺しに来たのが兵十のごん狐だと気づき、火縄銃を奪い取って自分で自分の腹を切り開いた", "自分はただのストレイ・シープだったと気づき、里見美禰子の絵の前で「おやすみなさい」と独白して眠った"],
    "english": "The real Shinbei tried to wield his invincible martial arts as usual, but confronting the eerie psychological pressure of the enemy who felt no fear of him at all and relentlessly thrust spears at him, he was shocked to realize for the first time: 'It was not my true ability that protected me, but the 'image' (katachi) of the scarlet helmet.' Shaken, Shinbei fell entirely on the defensive, and was finally pierced by countless spears, dying a sudden death. It is an immortal masterpiece ending of Taisho literature, depicting the terrifying magic of appearances.",
    "japanese": "戦う中、敵が自分を全く恐れない異様な心理的圧力に、新兵衛は「自分を無敵にしていたのは実力ではなく、赤い兜という『形』だったのだ」と衝撃を受けます。動揺した新兵衛は防戦一方となり、槍に突かれてあっけなく戦死します。",
    "explanation": {
      "en": "Shinbei realized his reputation relied on his signature armor, leading to his demise: '「自分を守っていたのは実力ではなく、猩々緋の兜という『形』だったのだ」と愕然とした。動揺した新兵衛は...討ち死にしてしまう...'.",
      "ja": "文章の中に「初めて『自分を守っていたのは実力ではなく、猩々緋の兜という形だったのだ』と愕然とした。動揺した新兵衛は防戦一方となり、ついに無数の槍に貫かれてあっけなく討ち死にしてしまう」とあります。"
    }
  }
];

// ----------------------------------------------------
// Story 45: 赤い蝋燭と人魚 (小川未明)
// gr_n1_221 to gr_n1_225
// ----------------------------------------------------
const story45 = [
  {
    "id": "gr_n1_221",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『赤い蝋燭と人魚(あかいろうそくとにんぎょ)』は、大正時代(たいしょうじだい)に小川未明(おがわみめい)によって書かれた(かかれた)、日本の(にほんの)アンデルセンと(あんでるせんと)称される(しょうされる)著者の(ちょしゃの)最高峰の(さいこうほうの)悲劇的(ひげきてき)童話(どうわ)である。北の(きたの)冷たく(つめたく)暗い(くらい)海に(うみに)住む(すむ)人魚の(にんぎょの)母親は(はははおやは)、「人間は(にんげんは)世界で(せかいで)最も(もっとも)優しく(やさしく)心温かい(こころあたたかい)生き物だ(いきものだ)」と(と)信じ(しんじ)、生まれてくる(うまれてくる)我が娘には(わがむすめには)陸の上で(おのうえで)幸福に(こうふくに)暮らして(くらして)ほしい(ほしい)と願って(ねがって)、夜の(よるの)神社の(じんじゃの)境内に(けいだいに)娘を(むすめお)産み落とした(うみおとした)のだった。",
    "pronunciation": "あかいろうそくとにんぎょ は、たいしょうじだい に おがわみめい によって かかれた、にほん の...",
    "question": "人魚の母親が、冷たい北の海からわざわざ陸の上の神社の境内に我が娘を産み落とした理由は何でしたか。",
    "answers": ["「人間は世界で最も優しく心温かい生き物だ」と信じ、娘に陸の上で幸福に暮らしてほしかったため"],
    "wrong_answers": ["『おくのほそ道(おくのほそみち)』の芭蕉のように、娘をみちのくの長い旅に出発させるための儀式を行うため", "『ごん狐(ごんぎつね)』のように、兵十の家に毎日栗や松茸を投げ入れさせるためのキツネの修行をさせるため", "『注文の多い料理店(ちゅうもんのおおいりょうりてん)』のように、体に塩や酢を塗って西洋料理の肉として調理させるため"],
    "english": "'The Red Candles and the Mermaid' (Akai Rosoku to Ningyo) is a tragic masterpiece of children's literature written by Mimei Ogawa, known as the Andersen of Japan, during the Taisho period. A mermaid mother living in the cold, dark northern sea believed, 'Humans are the kindest and warmest creatures in the world,' and wishing for her unborn daughter to live happily on land, she gave birth to her in the precincts of a shrine at night.",
    "japanese": "日本児童文学の父・小川未明の最高傑作『赤い蝋燭と人魚』。北の暗い海に住む人魚の母が、「人間は心優しい」と信じ、我が子を幸福にするため陸の神社に産み落とします。",
    "explanation": {
      "en": "The mermaid mother trusted humanity to raise her child: '「人間は(にんげんは)世界で(せかいで)最も(もっとも)優しく(やさしく)心温かい(こころあたたかい)生き物だ(いきものだ)」と信じ...娘を産み落とした...'.",
      "ja": "文章の中に「人魚の母親は、『人間は世界で最も優しく心温かい生き物だ』と信じ、生まれてくる我が娘には陸の上で幸福に暮らしてほしいと願って、夜の神社の境内に娘を産み落としたのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_222",
    "type": "reading",
    "category": "graded_reader",
    "passage": "神社の(じんじゃの)ふもとで(ふもとで)蝋燭屋を(ろうそくやお)営む(いとなむ)心優しい(こころやさしい)老夫婦が(ろうふうふが)その(その)人魚の(にんぎょの)赤ん坊を(あかんぼうお)拾い(ひらい)、我が子のように(わがこのように)大切に(たいせつに)育てた(そだてた)。娘は(むすめは)美しく(うつくしく)成長し(せいちょうし)、老夫婦への(ろうふうふへの)恩返しのために(おんがえしのために)白い(しろい)手で(てで)赤い(あかい)蝋燭に(ろうそくに)美しい(うつくしい)魚や(さかなや)貝の(かいの)絵を(えお)描き(かき)始めた(はじめした)。その(その)赤い(あかい)蝋燭は(ろうそくは)「魔除けに(まよけに)なる(なる)」と(と)瞬く間に(またたくまに)大評判に(だいひょうばんに)なり(なり)、老夫婦の(ろうふうふの)店は(みせは)莫大な(ばくだいな)富を(とみお)得る(える)ようになった。",
    "pronunciation": "じんじゃ の ふもと で ろうそくや を いとなむ こころやさしい ろうふうふ が その にんぎょ の...",
    "question": "拾われた人魚の娘が老夫婦への恩返しのために行ったことと、それによって老夫婦の蝋燭店にもたらされた大変化は何ですか。",
    "answers": ["赤い蝋燭に美しい魚や貝の絵を描き、それが魔除けとして大評判になり店が莫大な富を得たこと"],
    "wrong_answers": ["『痴人の愛(ちじんのあい)』のナオミのように、毎日社交ダンスを踊り狂って老夫婦の老後の財産を破綻させたこと", "『小僧の神様(こぞうのかみさま)』のように、老夫婦を「寿司の神様」と呼んで毎日秤屋から食券を盗み出したこと", "『おくのほそ道(おくのほそみち)』のように「五月雨を集めて早し最上川」と蝋燭の芯に書き込んで爆発させたこと"],
    "english": "A kind elderly couple who ran a candle shop at the foot of the shrine found the mermaid baby and raised her as their own child. The girl grew up beautifully and, to repay the couple, began painting beautiful fish and shells on red candles with her white hands. These red candles quickly became famous as 'amulets against disaster,' bringing massive wealth to the couple's shop.",
    "japanese": "蝋燭屋の老夫婦に拾われ、大切に育てられた人魚の娘。彼女は感謝を込めて、白い手で赤い蝋燭に貝や魚の美しい絵を描きます。これが魔除けとして大ヒットし、夫婦は富豪になります。",
    "explanation": {
      "en": "Repaying the couple's kindness, the mermaid's painted candles made them rich: '赤い(あかい)蝋燭に(ろうそくに)美しい(うつくしい)魚や(さかなや)貝の(かいの)絵を(えお)描き...「魔除けになる」と...大評判になり...莫大な富を得るようになった...'.",
      "ja": "文章の中に「老夫婦への恩返しのために白い手で赤い蝋燭に美しい魚や貝の絵を描き始めた。その赤い蝋燭は『魔除けになる』と瞬く間に大評判になり、老夫婦の店は莫大な富を得るようになった」とあります。"
    }
  },
  {
    "id": "gr_n1_223",
    "type": "reading",
    "category": "graded_reader",
    "passage": "しかし、ある(ある)日(ひ)南の(みなみの)国から(くにから)やってきた(やってきた)強欲な(ごうよくな)「香具師(やし)（商人(しょうにん)）」が(が)老夫婦の(ろうふうふの)もとへ(もとへ)現れ(あらわれ)、「人魚は(にんぎょは)古来より(こらいより)不吉な(ふきつな)魔物だ(まものだ)。手元に(てもとに)置いておけば(おいておけば)恐ろしい(おそろしい)祟りが(たたりが)ある(ある)。今すぐ(いますぐ)自分に(じぶんに)高値で(たかねで)売り払うべきだ(うりはらうべきだ)」と(と)大金を(たいきんお)積んで(つんで)老夫婦を(ろうふうふお)執拗に(しつように)そそのかした(そそのかした)のだった。",
    "pronunciation": "しかし、ある ひ みなみ の くに から やってきた ごうよくな やし が ろうふうふ の もと へ...",
    "question": "南の国から現れた強欲な香具師（商人）が、老夫婦をそそのかして人魚の娘を奪おうとした言葉の言い分は何でしたか。",
    "answers": ["「人魚は不吉な魔物であり祟りがあるから、今すぐ大金で売り払うべきだ」というそそのかし"],
    "wrong_answers": ["「人魚は武士道の精神がないため切腹させて名誉を守らせるべきだ」というそそのかし", "「人魚に『源氏物語』の五十余巻を全て読ませて、現実の信仰を忘れさせるべきだ」というそそのかし", "「人魚は王子様のいないシンデレラだから、東京の銀座の路地裏で女給として働かせるべきだ」というそそのかし"],
    "english": "However, one day a greedy 'yashi' (merchant) from the southern country appeared before the elderly couple and persistently tempted them, piling up a large amount of money: 'Mermaids have been ominous monsters since ancient times. If you keep her, there will be a terrifying curse. You should sell her to me at a high price right now.'",
    "japanese": "しかし、南から来た強欲な商人が老夫婦に大金を提示し、「人魚は不吉な獣だから手放さねば祟りがある。大金と引き換えに私に売りなさい」としつこく誘惑します。",
    "explanation": {
      "en": "The merchant used superstition and greed to pressure the couple: '「人魚は(にんぎょは)古来より(こらいより)不吉な(ふきつな)魔物だ。...祟りが(たたりが)ある。今すぐ(いますぐ)...売り払うべきだ」と...'.",
      "ja": "文章の中に「南の国からやってきた強欲な『香具師』が老夫婦のもとへ現れ、『人魚は古来より不吉な魔物だ。手元に置いておけば恐ろしい祟りがある。今すぐ自分に高値で売り払うべきだ』と大金を積んで老夫婦を執拗にそそのかした」とあります。"
    }
  },
  {
    "id": "gr_n1_224",
    "type": "reading",
    "category": "graded_reader",
    "passage": "かつては(かつては)心優しかった(こころやさしかった)老夫婦だったが(ろうふうふだったが)、大金の(たいきんの)誘惑と(ゆうわくと)物欲に(ぶつよくに)魂を(たましいお)奪われ(うばわれ)、泣き叫び(なきさけび)命乞いする(いのちごいする)人魚の(にんぎょの)娘を(むすめお)冷酷に(れいこくに)鉄の(てつの)檻に(おりに)閉じ込め(とじこめ)、香具師へと(やしへと)売り渡して(うりわたして)しまった。人魚の(にんぎょの)娘は(むすめは)悲しみの(かなしみの)あまり(あまり)、最後に(さいごに)手元に残った(のこった)白い(しろい)蝋燭を(ろうそくお)自分の(じぶんの)指先から(ゆびさきから)流れる(ながれる)血で(ちで)赤く(あかく)染め上げて(そめあげて)去っていった(さっていった)。",
    "pronunciation": "かつて は こころやさしかった ろうふうふ だった が、たいきん の ゆうわく と ぶつよく に...",
    "question": "物欲に負けた老夫婦が、泣き叫び拒絶する人魚の娘に対して行った冷酷な裏切りと、去り際の人魚の悲しい行為は何でしたか。",
    "answers": ["人魚を鉄の檻に閉じ込めて商人に売り渡し、人魚は最後の蝋燭を自らの血で赤く染め上げて去った"],
    "wrong_answers": ["人魚に麻酔なしでメスを突き刺して執刀し、人魚は「夏草や兵どもが夢の跡」と叫んで去った", "人魚を最上川の急流に投げ込んで溺れさせ、人魚は蛤の殻を二見に別れさせて去った", "人魚を西洋料理店の山猫軒の奥の部屋に閉じ込め、人魚は頭にクリームをたっぷり塗って去った"],
    "english": "Although they had once been kind-hearted, the elderly couple's souls were stolen by the temptation of large money and greed, and they coldly locked the screaming and begging mermaid girl in an iron cage, selling her to the merchant. In her extreme grief, the mermaid girl stained the last remaining white candle red with blood flowing from her own fingertips before she was taken away.",
    "japanese": "物欲に目がくらんだ夫婦は、泣き叫ぶ娘を鉄の檻に入れ、無慈悲にも商人に引き渡します。娘は絶望の涙を流し、白い蝋燭を自らの血で真っ赤に染め残して連れ去られました。",
    "explanation": {
      "en": "The couple betrayed the mermaid for money, and she left a bloody red candle as her final mark: '人魚の(にんぎょの)娘を(むすめお)冷酷に(れいこくに)鉄の(てつの)檻に(おりに)閉じ込め...売り渡して...最後の(さいごの)蝋燭を(ろうそくお)自分の(じぶんの)指先から(ゆびさきから)流れる(ながれる)血で(ちで)赤く(あかく)染め上げて...'.",
      "ja": "文章の中に「人魚の娘を冷酷に鉄の檻に閉じ込め、香具師へと売り渡してしまった。人魚の娘は悲しみのあまり、最後に手元に残った白い蝋燭を自分の指先から流れる血で赤く染め上げて去っていった」とあります。"
    }
  },
  {
    "id": "gr_n1_225",
    "type": "reading",
    "category": "graded_reader",
    "passage": "その(その)夜(よる)、真っ黒な(まっくろな)大嵐が(おおあらしが)海から(うみから)押し寄せ(おしよせ)、血で(ちで)染まった(そまった)赤い(あかい)蝋燭が(ろうそくが)神社の(じんじゃの)山頂で(さんちょうで)妖しく(あやしく)灯る(ともる)なか(なか)、大津波が(おおつなみが)老夫婦の(ろうふうふの)街を(まちお)襲った(おそった)。街は(まちは)一晩の(ひとばんの)うちに(うちに)完全に(かんぜんに)海の底へと(うみのそこへと)沈み(しずみ)、老夫婦も(ろうふうふも)強欲な(ごうよくな)香具師も(やしも)全員が(ぜんいんが)滅び去った(ほろびさった)という。人間の(にんげんの)強欲さと(ごうよくさと)裏切りが(うらぎりが)もたらす(もたらす)悲痛で(ひつうで)恐ろしい(おそろしい)呪いを(のろいお)描いた(えがいた)、小川未明の(おがわみめいの)魂を(たましいお)揺さぶる(ゆさぶる)最高傑作(さいこうけっさく)である。",
    "pronunciation": "その よる、まっくろな おおあらし が うみ から おしよせ、ち で そまった あかい ろうそく が...",
    "question": "人魚の娘が売り去られた夜、赤い蝋燭が妖しく灯る中で老夫婦の街を襲った凄まじい呪いの結末は何でしたか。",
    "answers": ["大津波が街を襲って一晩のうちに完全に海の底へ沈め、老夫婦も商人も全員が滅び去った"],
    "wrong_answers": ["『山月記(さんげつき)』のように、巨大な虎に変身した人魚が街の人々を全員食べて山奥へ消え去った", "『小僧の神様(こぞうのかみさま)』のように、お稲荷様が怒って街中の寿司をすべて消し去り、全員が餓死した", "『武士道(ぶしどう)』の掟に従い、生き残った人々が全員で厳粛な切腹の儀式を行い、お互いの誠意を証明した"],
    "english": "That night, while a pitch-black storm rushed in from the sea and the blood-stained red candle glowed eerily on the shrine's summit, a massive tsunami struck the elderly couple's town. The town sank completely to the bottom of the sea overnight, and it is said that the couple, the greedy merchant, and everyone else perished. It is Mimei Ogawa's soul-stirring masterpiece, depicting the painful and terrifying curse brought by human greed and betrayal.",
    "japanese": "その夜、海から怒涛の黒雲と嵐が襲来。山頂の神社に血塗られた赤い蝋燭が不気味に灯る中、巨大な津波が街を襲い、一晩で海の底へと呑み込み、強欲な夫婦も商人も全員が滅亡します。人間の罪を描いた頂点的傑作です。",
    "explanation": {
      "en": "A tsunami wiped out the town as a curse for their greed: '大津波が(おおつなみが)老夫婦の(ろうふうふの)街を(まちお)襲った。街は一晩のうちに完全に海の底へと沈み、老夫婦も強欲な香具師も全員が滅び去った...'.",
      "ja": "文章の中に「大津波が老夫婦の街を襲った。街は一晩のうちに完全に海の底へと沈み、老夫婦も強欲な香具師も全員が滅び去ったという」とあります。"
    }
  }
];

// Append stories to N1 cache
cache.n1["41"] = story41;
cache.n1["42"] = story42;
cache.n1["43"] = story43;
cache.n1["44"] = story44;
cache.n1["45"] = story45;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log("🎉 Successfully appended stories 41-45 (Kozo no Kamisama, Hitofusa no Budo, Kofu, Katachi, Akai Rosoku to Ningyo) to N1 generation cache!");
