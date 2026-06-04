import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

const story26 = [
  {
    "id": "gr_n4_126",
    "type": "reading",
    "category": "graded_reader",
    "passage": "阿弥陀寺(あみだじ)というお寺(おてら)に、芳一(ほういち)という琵琶(びわ)の名手(めいしゅ)の盲目(もうもく)の僧(そう)が住んで(すんで)いました。彼は特に(とくに)「平家物語(へいけものがたり)」を歌う(うたう)のが得意(とくい)で、それを聞く(きく)人はみんな涙(なみだ)を流しました(ながしました)。",
    "pronunciation": "あみだじ という おてら に、ほういち という びわ の めいしゅ の もうもく の そう が すんでいました。かれ は とくに へいけものがたり を うたう の が とくい で、それ を きく ひと は みんな なみだ を ながしました。",
    "question": "芳一は何を歌うのが特に得意でしたか。",
    "answers": ["「平家物語(へいけものがたり)」を歌う(うたう)こと"],
    "wrong_answers": ["「竹取物語(たかとりものがたり)」を歌う(うたう)こと", "「源氏物語(げんじものがたり)」を歌う(うたう)こと", "外国(がいこく)の陽気な(ようきな)歌(うた)を歌う(うたう)こと"],
    "english": "A blind Buddhist monk named Hoichi, who was a master of the biwa, lived at a temple called Amidaji. He was especially good at singing 'The Tale of the Heike', and everyone who heard it shed tears.",
    "japanese": "阿弥陀寺に芳一という琵琶の名手である目の不自由な僧が住んでおり、特に「平家物語」の弾き語りが得意で、聴く人々を涙させました。",
    "explanation": {
      "en": "The passage states '彼は特に「平家物語」を歌うのが得意で' (He was especially good at singing 'The Tale of the Heike').",
      "ja": "文章の中に「彼は特に『平家物語』を歌うのが得意で」とあります。"
    }
  },
  {
    "id": "gr_n4_127",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある夜(よる)、芳一(ほういち)が一人(ひとり)で琵琶(びわ)を弾いて(ひいて)いると、一人の(ひとりの)武士(ぶし)が現れ(あらわれ)ました。「高貴な(こうきな)お方(おかた)があなたの琵琶(びわ)を聞きたがって(ききたがって)いる。一緒(いっしょ)に来なさい(きなさい)」と言われ(いわわれ)、芳一(ほういち)は連れて(つれて)行かれました(いかれました)。",
    "pronunciation": "ある よる、ほういち が ひとり で びわ を ひいて いる と、ひとり の ぶし が あらわれました。こうきな おかた が あなた の びわ を ききたがっている。いっしょ に きなさい と いわれ、ほういち は つれて いかれました。",
    "question": "夜に現れた武士は芳一に何と言いましたか。",
    "answers": ["「高貴な(こうきな)お方(おかた)があなたの琵琶(びわ)を聞きたがって(ききたがって)いる」"],
    "wrong_answers": ["「お寺(おてら)の庭(にわ)の掃除(そうじ)を手伝って(てつだって)ほしい」", "「川(かわ)で大きな(おおきな)魚(さかな)が釣れた(つれた)から見に来い(みにこい)」", "「琵琶(びわ)を壊した(こわした)から新しい(あたらしい)のを買って(かって)くれ」"],
    "english": "One night, while Hoichi was playing the biwa alone, a samurai appeared. He was told, 'A noble person wants to hear your biwa. Come with me,' and Hoichi was led away.",
    "japanese": "ある夜、芳一が一人で琵琶を弾いていると一人の武士が現れ、「高貴なお方が琵琶を聴きたがっている」と言って芳一を連れ去りました。",
    "explanation": {
      "en": "The passage says '「高貴なお方があなたの琵琶を聞きたがっている。一緒に行きなさい」と言われ' (He was told, 'A noble person wants to hear your biwa. Come with me').",
      "ja": "文章の中に「高貴なお方があなたの琵琶を聞きたがっている」とあります。"
    }
  },
  {
    "id": "gr_n4_128",
    "type": "reading",
    "category": "graded_reader",
    "passage": "芳一(ほういち)が案内(あんない)されたのは、とても広い(ひろい)屋敷(やしき)でした。そこで彼が「平家の(へいけの)滅亡(めつぼう)」の悲しい(かなしい)場面(ばめん)を歌う(うたう)と、周り(まわり)からすすり泣く(すすりなく)声(こえ)がたくさん聞こえて(きこえて)きました。武士(ぶし)は「毎晩(まいばん)来て(きて)歌って(うたって)くれ」と頼みました(たのみました)。",
    "pronunciation": "ほういち が あんない された の は、とても ひろい やしき でした。そこで かれ が へいけ の めつぼう の かなしい ばめん を うたう と、まわり から すすりなく こえ が たくさん きこえて きました。ぶし は まいばん きて うたって くれ と たのみました。",
    "question": "芳一が平家の滅亡の場面を歌ったとき、周りから何が聞こえてきましたか。",
    "answers": ["悲しい(かなしい)すすり泣く(すすりなく)声(こえ)"],
    "wrong_answers": ["怒った(おこった)神様(かみさま)たちの怒鳴り声(どなりごえ)", "大蛇(おろち)のゴクゴクとお酒(さけ)を飲む(のむ)音(おと)", "みんなが「ワハハ！」と大声(おおごえ)で笑う(わらう)声(こえ)"],
    "english": "Hoichi was guided to a very spacious mansion. When he sang the sad scene of the destruction of the Heike clan there, many sobbing voices were heard around him. The samurai asked him, 'Come and sing every night.'",
    "japanese": "案内された広い屋敷で芳一が平家滅亡の悲しい場面を弾き語ると、周囲から多くのすすり泣きが聞こえ、毎晩来て歌うよう頼まれました。",
    "explanation": {
      "en": "The passage states '周り(まわり)からすすり泣く(すすりなく)声(こえ)がたくさん聞こえて(きこえて)きました' (many sobbing voices were heard around him).",
      "ja": "文章の中に「周りからすすり泣く声がたくさん聞こえてきました」とあります。"
    }
  },
  {
    "id": "gr_n4_129",
    "type": "reading",
    "category": "graded_reader",
    "passage": "しかし、お寺(おてら)の和尚(おしょう)さんは不審(ふしん)に思い(おもい)、若い(わかい)僧(そう)たちに芳一(ほういち)の後(あと)を追わせました(おわせました)。すると、芳一(ほういち)は夜の(よるの)墓地(ぼち)の中で(なかで)、平家(へいけ)の墓(はか)の前(まえ)で亡霊(ぼうれい)たちに囲まれて(かこまれて)琵琶(びわ)を弾いて(ひいて)いたのです。和尚(おしょう)さんは「このままでは命(いのち)を取られて(とられて)しまう」と驚きました(おどろきました)。",
    "pronunciation": "しかし、おてら の おしょうさん は ふしん に おもい、わかい そうたち に ほういち の あと を おわせました。すると、ほういち は よる の ぼち の なか で、へいけ の はか の まえ で ぼうれいたち に かこまれて びわ を ひいていた の です。おしょうさん は このままでは いのち を とられて しまう と おどろきました。",
    "question": "和尚さんが追わせた若い僧たちは、芳一がどこで琵琶を弾いているのを見つけましたか。",
    "answers": ["夜(よる)の墓地(ぼち)の中(なか)の平家(へいけ)の墓(はか)の前(まえ)"],
    "wrong_answers": ["琵琶湖(びわこ)の浮かぶ(うかぶ)美しい(うつくしい)木(き)の上(うえ)", "竜宮城(りゅうぐうじょう)の乙姫(おとひめ)の宮殿(きゅうでん)の中(なか)", "大きな(おおきな)お菓子(おかし)の家(いえ)の庭(にわ)の中(なか)"],
    "english": "However, the head priest of the temple grew suspicious and had young monks follow Hoichi. They found Hoichi playing the biwa inside a graveyard at night, surrounded by ghosts in front of the Heike tombs. The priest was shocked, thinking 'At this rate, his life will be taken.'",
    "japanese": "心配した和尚が若い僧たちに後を追わせると、芳一は夜の墓地で平家一門の墓の前に座り、亡霊たちに囲まれて琵琶を弾いていたのでした。",
    "explanation": {
      "en": "The monks found him in the graveyard: '夜の(よるの)墓地(ぼち)の中で(なかで)、平家(へいけ)の墓(はか)の前(まえ)で亡霊(ぼうれい)たちに囲まれて(かこまれて)'.",
      "ja": "文章の中に「夜の墓地の中で、平家の墓の前で亡霊たちに囲まれて琵琶を弾いていた」とあります。"
    }
  },
  {
    "id": "gr_n4_130",
    "type": "reading",
    "category": "graded_reader",
    "passage": "和尚(おしょう)さんは芳一(ほういち)の体(からだ)に魔除け(まよけ)の経文(きょうもん)を書き写しました(かきうつしました)。しかし、耳(みみ)にだけ書き忘れて(かきわすれて)しまいました。夜(よる)、亡霊(ぼうれい)が来(き)たとき、経文(きょうもん)の力(ちから)で芳一(ほういち)の体(からだ)は見え(みえ)省かれましたが、耳(みみ)だけが見えて(みえて)いました。亡霊(ぼうれい)は耳(みみ)だけをちぎって(ちぎって)持ち帰りました(もちかえりました)。それから彼は「耳(みみ)なし芳一(ほういち)」と呼ばれる(よばれる)ようになりました。",
    "pronunciation": "おしょうさん は ほういち の からだ に まよけ の きょうもん を かきうつしました。しかし、みみ に だけ かきわすれて しまいました。よる、ぼうれい が きた とき、きょうもん の ちから で ほういち の からだ は みえませんでした が、みみ だけ が みえていました。ぼうれい は みみ だけ を ちぎって もちかえりました。それから かれ は みみなしほういち と よばれる ように なりました。",
    "question": "和尚さんは芳一の体のどこにお経を書き忘れてしまいましたか。",
    "answers": ["両方の(りょうほうの)耳(みみ)"],
    "wrong_answers": ["両方の(りょうほうの)手のひら(てのひら)", "おでこと鼻(はな)の先(さき)", "背中(せなか)とお腹(おなか)"],
    "english": "The head priest wrote protective sutras all over Hoichi's body. However, he forgot to write them on his ears. At night, when the ghost came, Hoichi's body was invisible due to the sutra's power, but only his ears were visible. The ghost ripped his ears off and carried them away. Since then, he came to be called 'Hoichi the Earless'.",
    "japanese": "和尚は芳一の全身に魔除けのお経を書きましたが、耳にだけ書き忘れてしまい、夜現れた亡霊に両耳をもぎ取られてしまいました。以降、彼は「耳なし芳一」と呼ばれました。",
    "explanation": {
      "en": "The passage says 'しかし、耳(みみ)にだけ書き忘れて(かきわすれて)しまいました' (However, he forgot to write them only on his ears).",
      "ja": "文章の中に「耳にだけ書き忘れてしまいました」とあります。"
    }
  }
];

const story27 = [
  {
    "id": "gr_n4_131",
    "type": "reading",
    "category": "graded_reader",
    "passage": "都(みやこ)では、大江山(おおえやま)に住む(すむ)悪名高い(あくみょうたかい)鬼(おに)「酒呑童子(しゅてんどうじ)」が、人々(ひとびと)を襲って(おそって)食べたり(たべたり)宝物(たからもの)を盗んだり(ぬすんだり)していました。困った(こまった)天皇(てんのう)は、勇敢な(ゆうかんな)武士(ぶし)の源頼光(みなもとのよりみつ)に鬼退治(おにたいじ)を命じました(めいじました)。",
    "pronunciation": "みやこ では、おおえやま に すむ あくみょうたかい おに しゅてんどうじ が、ひとびと を おそって たべたり たからもの を ぬすんだり していました。こまった てんのう は、ゆうかんな ぶし の みなもとのよりみつ に おにたいじ を めいじました。",
    "question": "天皇は誰に大江山の鬼退治を命じましたか。",
    "answers": ["勇敢な(ゆうかんな)武士(ぶし)の源頼光(みなもとのよりみつ)"],
    "wrong_answers": ["琵琶(びわ)の名手(めいしゅ)の耳(みみ)なし芳一", "親孝行(おやこうこう)な樵(きこり)の源介", "お爺さん(おじいさん)になった浦島太郎"],
    "english": "In the capital, a notorious ogre named Shuten-doji, who lived on Mount Oeyama, was attacking and eating people and stealing treasures. The troubled emperor ordered the brave warrior Minamoto no Yorimitsu to slay the ogre.",
    "japanese": "京都の都では、大江山に棲む恐ろしい鬼の首領「酒呑童子」が人々を襲って略奪を行っており、帝は勇敢な武士である源頼光に鬼退治を命じました。",
    "explanation": {
      "en": "The Emperor ordered Minamoto no Yorimitsu: '勇敢な(ゆうかんな)武士(ぶし)の源頼光(みなもとのよりみつ)に鬼退治(おにたいじ)を命じました'.",
      "ja": "文章の中に「勇敢な武士の源頼光に鬼退治を命じました」とあります。"
    }
  },
  {
    "id": "gr_n4_132",
    "type": "reading",
    "category": "graded_reader",
    "passage": "源頼光(みなもとのよりみつ)は、渡辺綱(わたなべのつな)などの強い(つよい)四天王(してんのう)を連れて(つれて)大江山(おおえやま)へ向かい(むかい)ました。途中(とちゅう)、神様(かみさま)の化身(けしん)である老人(ろうじん)たちから、鬼(おに)を眠らせる(ねむらせる)不思議な(ふしぎな)お酒(さけ)「神便鬼毒酒(しんぺんきどくしゅ)」をもらいました。",
    "pronunciation": "みなもとのよりみつ は、わたなべのつな など の つよい してんのう を つれて おおえやま へ むかいました。とちゅう、かみさま の けしん である ろうじんたち から、おに を ねむらせる ふしぎな おさけ しんぺんきどくしゅ を もらいました。",
    "question": "源頼光は山へ向かう途中で老人たちから何をもらいましたか。",
    "answers": ["鬼(おに)を眠らせる(ねむらせる)不思議な(ふしぎな)お酒(さけ)「神便鬼毒酒(しんぺんきどくしゅ)」"],
    "wrong_answers": ["竜宮城(りゅうぐうじょう)の乙姫(おとひめ)の絶対に(ぜったいに)開けてはならない(あけてはならない)箱", "桜(さくら)の花(はな)のように美しい(うつくしい)女神(めがみ)の鏡", "大男(おおおとこ)の金の(きんの)卵(たまご)を産む(うむ)ニワトリ"],
    "english": "Minamoto no Yorimitsu headed to Mount Oeyama with his strong three guardians, including Watanabe no Tsuna. On the way, they received a mysterious sake called 'Shinpen Kidokushu' that could make ogres sleep, from old men who were incarnations of gods.",
    "japanese": "頼光は頼もしい渡辺綱ら四天王を引き連れて大江山へ入り、道中で神仏の化身である老人から、鬼を眠らせる効能を持つ秘酒「神便鬼毒酒」を授かりました。",
    "explanation": {
      "en": "He received a mysterious sake: '鬼(おに)を眠らせる(ねむらせる)不思議な(ふしぎな)お酒(さけ)「神便鬼毒酒(しんぺんきどくしゅ)」をもらいました'.",
      "ja": "文章の中に「鬼を眠らせる不思議なお酒『神便鬼毒酒』をもらいました」とあります。"
    }
  },
  {
    "id": "gr_n4_133",
    "type": "reading",
    "category": "graded_reader",
    "passage": "頼光(よりみつ)たちは修験者(しゅげんじゃ)（旅の(たびの)僧(そう)）の姿(すがた)に変装(へんそう)して、鬼(おに)の城(しろ)に忍び込み(しのびこみ)ました。「都(みやこ)から迷い込み(まよいこみ)ました。一晩(ひとばん)泊めて(とめて)ください」と頼む(たのむ)と、酒呑童子(しゅてんどうじ)は彼らを怪しまず(あやしまず)に歓迎(かんげい)しました。",
    "pronunciation": "よりみつたち は しゅげんじゃ（たびのそう）の すがた に へん装 して、おに の しろ に しのびこみました。みやこ から まよいこみました。ひとばん とめて ください と たのむ と、しゅてんどうじ は かれら を あやしまず に かんげい しました。",
    "question": "頼光たちはどのような姿に変装して鬼 of 城に入りましたか。",
    "answers": ["旅(たび)の僧(そう)（修験者(しゅげんじゃ)）の姿(すがた)"],
    "wrong_answers": ["美しい(うつくしい)踊り子(おどりこ)の衣装(いしょう)", "大蛇(おろち)の八つの(やつの)頭(あたま)の着ぐるみ", "竜宮城(りゅうぐうじょう)の乙姫(おとひめ)と美しい(うつくしい)亀(かめ)の姿"],
    "english": "Yorimitsu and his men disguised themselves as mountain priests (traveling monks) and sneaked into the ogre's castle. When they requested, 'We wandered in from the capital. Please let us stay for a night,' Shuten-doji welcomed them without suspicion.",
    "japanese": "一行は旅の修行僧（修験者）の姿に変装して鬼の城を訪れ、「都から迷い込んだ」と偽ることで、酒呑童子に怪しまれることなく迎え入れられました。",
    "explanation": {
      "en": "The passage states '修験者(しゅげんじゃ)（旅の(たびの)僧(そう)）の姿(すがた)に変装(へんそう)して' (disguised themselves as mountain priests / traveling monks).",
      "ja": "文章の中に「修験者（旅の僧）の姿に変装して、鬼の城に忍び込みました」とあります。"
    }
  },
  {
    "id": "gr_n4_134",
    "type": "reading",
    "category": "graded_reader",
    "passage": "宴会(えんかい)が始まり(はじまり)、頼光(よりみつ)は酒呑童子(しゅてんどうじ)に「都の(みやこの)美味しい(おいしい)お酒(さけ)です」と言って(いって)、「神便鬼毒酒(しんぺんきどくしゅ)」を勧めました(すすめました)。鬼(おに)たちはその美味しさ(おいしさ)に大喜び(おおよろこび)して、お酒(さけ)をガブガブ飲んで(のんで)酔いつぶれ(よいつぶれ)、眠って(ねむって)しまいました。",
    "pronunciation": "えんかい が はじまり、よりみつ は しゅてんどうじ に みやこ の おいしい おさけ です と いって、しんぺんきどくしゅ を すすめました。おにたち は その おいしさ に おおよろこび して、おさけ を がぶがぶ のんで よいつぶれ、ねむってしまいました。",
    "question": "鬼たちはお酒をたくさん飲んだあと、どうなりましたか。",
    "answers": ["酔いつぶれて(よいつぶれて)深く(ふかく)眠って(ねむって)しまった"],
    "wrong_answers": ["嘘(うそ)を見破って(みやぶって)頼光(よりみつ)を襲って(おそって)きた", "お酒(さけ)の樽(たる)をすべて壊して(こわして)空(そら)へ逃げた(にげた)", "みんなで一緒に(いっしょに)琵琶(びわ)を弾き(ひき)始めた"],
    "english": "The feast began, and Yorimitsu offered 'Shinpen Kidokushu' to Shuten-doji, saying 'This is a delicious sake from the capital.' The ogres were delighted by its taste, drank it down greedily, got completely drunk, and fell asleep.",
    "japanese": "酒宴が始まると頼光は「都の銘酒」と言って毒酒を勧め、鬼たちはその美味さに喜んでガブガブと飲み干し、深い眠りに落ちてしまいました。",
    "explanation": {
      "en": "The ogres got completely drunk and fell asleep: 'お酒(さけ)をガブガブ飲んで(のんで)酔いつぶれ(よいつぶれ)、眠って(ねむって)しまいました'.",
      "ja": "文章の中に「お酒をガブガブ飲んで酔いつぶれ、眠ってしまいました」とあります。"
    }
  },
  {
    "id": "gr_n4_135",
    "type": "reading",
    "category": "graded_reader",
    "passage": "その瞬間(しゅんかん)、頼光(よりみつ)たちは鎧(よろい)を着けて(つけて)剣(けん)を抜き(ぬき)、酒呑童子(しゅてんどうじ)に襲いかかりました(おそいかかりました)。頼光(よりみつ)が鬼の(おにの)頭(あたま)を切り落とす(きりおとす)と、首(くび)は宙(ちゅう)を舞って(まいって)頼光(よりみつ)のかぶとに噛みつき(かみつき)ました。しかし、頼光(よりみつ)は無事(ぶじ)に鬼(おに)を退治(たいじ)し、都(みやこ)に平和(へいわ)を取り戻しました(とりもどしました)。",
    "pronunciation": "その しゅんかん、よりみつたち は よろい を つけて けん を ぬき、しゅてんどうじ に おそいかかりました。よりみつ が おに の あたま を きりおとす と、くび は ちゅう を まって よりみつ の かぶと に かみつきました。しかし、よりみつ は ぶじ に おに を たいじ し、みやこ に へいわ を とりもどしました。",
    "question": "頼光が切り落とした鬼の頭はどうしましたか。",
    "answers": ["宙(ちゅう)を舞って(まいって)頼光(よりみつ)のかぶとに噛みついた(かみついた)"],
    "wrong_answers": ["美しい(うつくしい)桜(さくら)の花(はな)に変身(へんしん)した", "大きな(おおきな)金の(きんの)卵(たまご)を産んで(うんで)消えた", "琵琶(びわ)の音(おと)を鳴らし(ならし)ながら空(そら)へ逃げた(にげた)"],
    "english": "At that moment, Yorimitsu and his men put on their armor, drew their swords, and attacked Shuten-doji. When Yorimitsu cut off the ogre's head, the head flew through the air and bit into Yorimitsu's helmet. However, Yorimitsu successfully defeated the ogre and restored peace to the capital.",
    "japanese": "頼光らが鎧をまとって襲いかかり鬼の首を切り落とすと、首は宙を舞って頼光の兜に噛みつきましたが、兜の頑丈さで守られ、見事鬼退治を果たしました。",
    "explanation": {
      "en": "The head flew in the air and bit the helmet: '首(くび)は宙(ちゅう)を舞って(まいって)頼光(よりみつ)のかぶとに噛みつき(かみつき)ました'.",
      "ja": "文章の中に「首は宙を舞って頼光のかぶとに噛みつきました」とあります。"
    }
  }
];

const story28 = [
  {
    "id": "gr_n4_136",
    "type": "reading",
    "category": "graded_reader",
    "passage": "平安時代(へいあんじだい)の末期(まっき)、京都(きょうと)の五条の大橋(ごじょうのおおはし)に、弁慶(べんけい)という非常に(ひじょうに)体(からだ)が大きく(おおきく)力持ちの(ちからもちの)荒法師(あらほうし)がいました。彼は通行人(つうこうにん)から刀(かたな)を奪う(うばう)ことを決め(きめ)、あと一本(いっぽん)で千本(せんぼん)になるという目標(もくひょう)を持って(もって)いました。",
    "pronunciation": "へいあんじだい の まっき、きょうと の ごじょうのおおはし に、べんけい という ひじょう に からだ が おおきく ちからもち の あらほうし が いました。かれ は つつこうにん から かたな を うばう こと を きめ、あと いっぽん で せんぼん に なる という もくひょう を もっていました。",
    "question": "弁慶は何本目の刀を奪おうとして五条の大橋に立っていましたか。",
    "answers": ["千本目(せんぼんめ)の刀(かたな)"],
    "wrong_answers": ["百本目(ひゃっぽんめ)の刀(かたな)", "五百本目(ごひゃっぽんめ)の刀(かたな)", "一万本目(いちまんぼんめ)の刀(かたな)"],
    "english": "At the end of the Heian period, there was a very large and strong warrior monk named Benkei at the Gojo Bridge in Kyoto. He decided to seize swords from passersby, with a goal of reaching his one-thousandth sword with just one more to go.",
    "japanese": "平安末期の京都の五条大橋に、刀を奪うために通行人を襲う大男の武蔵坊弁慶がおり、千本目の刀を求めて大橋に立っていました。",
    "explanation": {
      "en": "He needed one more for 1,000 swords: 'あと一本(いっぽん)で千本(せんぼん)になるという目標(もくひょう)を持って(もって)いました'.",
      "ja": "文章の中に「あと一本で千本になるという目標を持っていました」とあります。"
    }
  },
  {
    "id": "gr_n4_137",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある夜(よる)、美しい(うつくしい)笛の(ふえの)音(おと)を響かせ(ひびかせ)ながら、牛若丸(うしわかまる)（のちの源義経(みなもとのよしつね)）という小柄な(こがらな)少年(しょうねん)が通りかかりました(とおりかかりました)。彼は顔(かお)を白い(しろい)布(ぬの)で隠し(かくし)、腰(こし)に素晴らしい(すばらしい)刀(かたな)を差して(さして)いました。",
    "pronunciation": "ある よる、うつくしい ふえ の おと を ひびかせ ながら、うしわかまる（のちのみなもとのよしつね）という こがらな しょうねん が とおりかかりました。かれ は かお を しろい ぬの で かくし、こし に すばらしい かたな を さしていました。",
    "question": "牛若丸はどのような音を響かせながら大橋を通りかかりましたか。",
    "answers": ["美しい(うつくしい)笛の(ふえの)音(おと)"],
    "wrong_answers": ["恐ろしい(おそろしい)鬼(おに)の叫び声(さけびごえ)", "悲しい(かなしい)琵琶(びわ)の音(おと)", "大声(おおごえ)で歌う(うたう)歌(うた)"],
    "english": "One night, a small boy named Ushiwakamaru (later Minamoto no Yoshitsune) passed by, making a beautiful flute melody echo. He had his face covered with a white cloth and wore a splendid sword at his waist.",
    "japanese": "ある夜、顔を白い布で覆い、美しい笛の音を奏でながら、腰に素晴らしい刀を帯びた小柄な少年、牛若丸が五条大橋を通りかかりました。",
    "explanation": {
      "en": "The passage states '美しい(うつくしい)笛の(ふえの)音(おと)を響かせ(ひびかせ)ながら' (making a beautiful flute melody echo).",
      "ja": "文章の中に「美しい笛の音を響かせながら...通りかかりました」とあります。"
    }
  },
  {
    "id": "gr_n4_138",
    "type": "reading",
    "category": "graded_reader",
    "passage": "弁慶(べんけい)は「その刀(かたな)を置いて(おいて)行け(いけ)！」と大きな(おおきな)薙刀(なぎなた)を振り回して(ふりまわして)襲いかかりました(おそいかかりました)。しかし、牛若丸(うしわかまる)は身軽に(みがるに)ひらりと飛び(とび)、橋(はし)の欄干(らんかん)の上に(うえに)立って(たって)弁慶(べんけい)をひらりとかわしました。",
    "pronunciation": "べんけい は その かたな を おいて いけ！ と おおきな なぎなた を ふりまわして おそいかかりました。しかし、うしわかまる は みがる に ひらり と とび、はし の らんかん の うえ に たって べんけい を ひらり と かわしました。",
    "question": "薙刀で襲いかかった弁慶に対し、牛若丸はどこに飛び乗ってかわしましたか。",
    "answers": ["橋(はし)の欄干(らんかん)の上(うえ)"],
    "wrong_answers": ["琵琶湖(びわこ)の底(そこ)の宮殿(きゅうでん)", "大男(おおおとこ)の金の(きんの)卵(たまご)の巣", "岩の扉(いわのとびら)の隙間(すきま)"],
    "english": "Benkei attacked him by swinging a huge naginata, shouting, 'Leave that sword and go!' However, Ushiwakamaru leaped lightly and stood on top of the bridge railing, dodging Benkei easily.",
    "japanese": "弁慶が薙刀を振り回して襲いかかると、牛若丸は鳥のように身軽に飛び上がり、五条大橋の欄干の上に立って攻撃をひらひらとかわしました。",
    "explanation": {
      "en": "He leaped to the bridge railing: '橋(はし)の欄干(らんかん)の上に(うえに)立って(たって)'.",
      "ja": "文章の中に「橋の欄干の上に立って弁慶をひらりとかわしました」とあります。"
    }
  },
  {
    "id": "gr_n4_139",
    "type": "reading",
    "category": "graded_reader",
    "passage": "弁慶(べんけい)は怒って(おこって)何度も(なんども)斬りかかりました(きりかかりました)が、鞍馬山(くらまやま)で天狗(てんぐ)から修行(しゅぎょう)を受けた(うけた)牛若丸(うしわかまる)は、まるで木の葉(このは)のように舞って(まいって)翻弄(ほんろう)しました。ついに弁慶(べんけい)は体力を(たいりょくを)失って(うしなって)倒れて(たおれて)しまいました。",
    "pronunciation": "べんけい は おこって なんども きりかかりました が、くらまやま で てんぐ から しゅぎょう を うけた うしわかまる は、まるで このは の ように まって ほんろう しました。ついに べんけい は たいりょく を うしなって たおれてしまいました。",
    "question": "牛若丸はどこで天狗から武術の修行を受けていましたか。",
    "answers": ["鞍馬山(くらまやま)"],
    "wrong_answers": ["大江山(おおえやま)", "阿弥陀寺(あみだじ)", "竜宮城(りゅうぐうじょう)"],
    "english": "Benkei grew angry and slashed at him repeatedly, but Ushiwakamaru, who had received training from a tengu (crow goblin) on Mount Kurama, danced like a falling leaf and toyed with him. Finally, Benkei lost his strength and fell.",
    "japanese": "弁慶は怒り猛って攻撃を続けましたが、鞍馬山で天狗から修行を受けた牛若丸は木の葉のように宙を舞い、ついに弁慶は疲れ果てて降参しました。",
    "explanation": {
      "en": "The passage mentions: '鞍馬山(くらまやま)で天狗(てんぐ)から修行(しゅぎょう)を受けた' (received training from a tengu on Mount Kurama).",
      "ja": "文章の中に「鞍馬山で天狗から修行を受けた牛若丸」とあります。"
    }
  },
  {
    "id": "gr_n4_140",
    "type": "reading",
    "category": "graded_reader",
    "passage": "自慢の(じまんの)力(ちから)が全く(まったく)通じず(つうじず)敗れた(やぶれた)弁慶(べんけい)は、牛若丸(うしわかまる)の優れた(すぐれた)才能(さいのう)に感動(かんどう)しました。彼はその場で(そのばで)義経(よしつね)の家来(けらい)になり、「一生(いっしょう)あなたをお守り(おまもり)します」と忠誠(ちゅうせい)を誓いました(ちかいました)。",
    "pronunciation": "じまん の ちから が まったく つうじず やぶれた べんけい は、うしわかまる の すぐれた さいのう に かんどう しました。かれ は そのば で よしつね の けらい に なり、いっしょう あなた を おまもり します と ちゅうせい を ちかいました。",
    "question": "敗れた弁慶は、牛若丸に対してどうすることにしましたか。",
    "answers": ["彼の家来(けらい)になり、一生(いっしょう)お守り(おまもり)することを誓った(ちかった)"],
    "wrong_answers": ["仕返し(しかえし)をするために大蛇(おろち)の樽(たる)にお酒(さけ)を入れた", "悔しくて(くやしくて)刀(かたな)を琵琶湖(びわこ)の底(そこ)に投げ捨てた", "お爺さん(おじいさん)になって海辺(うみべ)で毎日(まいにち)泣いた"],
    "english": "Defeated without his proud strength working at all, Benkei was deeply moved by Ushiwakamaru's outstanding talent. He became Yoshitsune's vassal on the spot and swore loyalty, saying 'I will protect you for the rest of my life.'",
    "japanese": "力及ばず完敗した弁慶は牛若丸の器量に感服し、その場で臣下となることを志願し、一生涯付き従う忠誠を誓いました。",
    "explanation": {
      "en": "He became his vassal: '彼の家来(けらい)になり、「一生(いっしょう)あなたをお守り(おまもり)します」と忠誠(ちゅうせい)を誓いました(ちかいました)'.",
      "ja": "文章の中に「彼はその場で義経の家来になり、『一生あなたをお守りします』と忠誠を誓いました」とあります。"
    }
  }
];

const story29 = [
  {
    "id": "gr_n4_141",
    "type": "reading",
    "category": "graded_reader",
    "passage": "源義経(みなもとのよしつね)は戦い(たたかい)で活躍(かつやく)しましたが、のちに兄(あに)の頼朝(よりとも)と対立(たいりつ)し、追われる(おわれる)身(み)になりました。弁慶(べんけい)は義経(よしつね)に従い(したがい)、東北(とうほく)の衣川(ころもがわ)の館(やかた)へ逃げ延びました(にげのびました)。",
    "pronunciation": "みなもとのよしつね は たたかい で かつやく しました が、のちに あに の よりとも と たいりつ し、おわれる み に なりました。べんけい は よしつね に したがい、とうほく の ころもがわ の やかた へ にげのびました。",
    "question": "義経と弁慶は、誰と対立して追われる身になりましたか。",
    "answers": ["義経の兄(あに)の源頼朝(みなもとのよりとも)"],
    "wrong_answers": ["山の(やまの)神様の(かみさまの)娘(むすめ)", "大江山(おおえやま)の鬼(おに)の酒呑童子", "力持ち(ちからもち)の天手力男神"],
    "english": "Minamoto no Yoshitsune played an active role in battles, but later clashed with his older brother Yoritomo and became a wanted man. Benkei followed Yoshitsune and fled to the Koromogawa mansion in the Northeast.",
    "japanese": "源平合戦で大活躍した源義経でしたが、後に兄の頼朝と反目して朝敵とされ、弁慶らと共に奥州の衣川館へと落ち延びました。",
    "explanation": {
      "en": "He clashed with Yoritomo: 'のちに兄(あね)の頼朝(よりとも)と対立(たいりつ)し' (later clashed with Yoritomo).",
      "ja": "文章の中に「のちに兄の頼朝と対立し、追われる身になりました」とあります。"
    }
  },
  {
    "id": "gr_n4_142",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ついに、敵の(てきの)大軍(たいぐん)が衣川の館(ころもがわのやかた)を包囲(ほうい)して襲いかかって(おそいかかって)きました。義経(よしつね)を館(やかた)の奥(おく)で休ませる(やすませる)ため、弁慶(べんけい)は一人(ひとり)で正面(しょうめん)の門(もん)の前に立ち(たち)はだかり、敵(てき)を防ぎました(ふせぎました)。",
    "pronunciation": "ついに、てき の たいぐん が ころもがわ の やかた を ほうい して おそいかかって きました。よしつね を やかた の おく で やすませる ため、べんけい は ひとり で しょうめん の もん の まえ に たちはだかり、てき を ふせぎました。",
    "question": "義経を守るため、弁慶はどこに立ちはだかりましたか。",
    "answers": ["正面(しょうめん)の門(もん)の前(まえ)"],
    "wrong_answers": ["五条の大橋(ごじょうのおおはし)の上(うえ)", "天岩戸(あまのいわと)の洞窟(どうくつ)の中(なか)", "琵琶湖(びわこ)の底(そこ)の宮殿(きゅうでん)"],
    "english": "Finally, a massive enemy army surrounded and attacked the Koromogawa mansion. To let Yoshitsune rest in the back of the mansion, Benkei stood alone in front of the main gate and blocked the enemies.",
    "japanese": "ついに頼朝に呼応した藤原氏の大軍が衣川館を包囲して襲撃し、弁慶は義経を守るため、一人で正面の門前に立ちはだかりました。",
    "explanation": {
      "en": "He stood in front of the front gate: '正面(しょうめん)の門(もん)の前に立ち(たち)はだかり'.",
      "ja": "文章の中に「弁慶は一人で正面の門の前に立ちはだかり、敵を防ぎました」とあります。"
    }
  },
  {
    "id": "gr_n4_143",
    "type": "reading",
    "category": "graded_reader",
    "passage": "弁慶(べんけい)は大きな(おおきな)薙刀(なぎなた)を力いっぱい(ちからいっぱい)振り回し(ふりまわし)、襲いかかる(おそいかかる)敵兵(てきへい)を次々と(つぎつぎと)なぎ倒しました(なぎたおしました)。彼の圧倒的な(あっとうてきな)強さ(つよさ)の前に、敵(てき)は誰も(だれも)近づく(ちかづく)ことができませんでした。",
    "pronunciation": "べんけい は おおきな なぎなた を ちからいっぱい ふりまわし、おそいかかる てきへい を つぎつぎ と なぎたおしました。かれ の あっとうてきな つよさ の まえ に、てき は だれ も ちかづく こと が できませんでした。",
    "question": "近づけない敵兵に対し、弁慶は何を使って戦いましたか。",
    "answers": ["大きな(おおきな)薙刀(なぎなた)"],
    "wrong_answers": ["ピカピカ光る(ひかる)鏡(かがみ)", "強い(つよい)お酒(さけ)を入れた(いれた)八つの樽(たる)", "美しい(うつくしい)音(おと)が鳴る(なる)笛(ふえ)"],
    "english": "Benkei swung his huge naginata with all his might, cutting down the attacking enemy soldiers one after another. Before his overwhelming strength, no enemy dared to approach him.",
    "japanese": "弁慶は巨大な薙刀を振るって迫る敵兵を次々と倒し、その鬼神のごとき強さに敵兵は恐れて近づけなくなりました。",
    "explanation": {
      "en": "He used a huge naginata: '大きな(おおきな)薙刀(なぎなた)を力いっぱい(ちからいっぱい)振り回し(ふりまわし)'.",
      "ja": "文章の中に「弁慶は大きな薙刀を力いっぱい振り回し」とあります。"
    }
  },
  {
    "id": "gr_n4_144",
    "type": "reading",
    "category": "graded_reader",
    "passage": "近づけない敵兵(てきへい)たちは、遠く(とおく)から無数(むすう)の矢(や)を放ちました(はなちました)。弁慶(べんけい)の体(からだ)には無数(むすう)の矢(や)が刺さり(ささり)、まるで針ネズミ(はりねずみ)のようになりましたが、彼は決して(けっして)倒れ(たおれ)ず、目(め)をカッと見開いて(みひらいて)敵(てき)を睨み続けました(にらみつづけました)。",
    "pronunciation": "ちかづけない てきへいたち は、とおく から むすう の や を はなちました。べんけい の からだ には むすう の や が ささり、まるで はりねずみ の ように なりました が、かれ は けっして たおれず、め を かっと みひらいて てき を にらみつづけました。",
    "question": "近づけない敵兵たちは遠くから何を放ちましたか。",
    "answers": ["無数(むすう)の矢(や)"],
    "wrong_answers": ["大きくて(おおきくて)重い(おもい)石(いし)", "不思議な(ふしぎな)白い(しろい)煙(けむり)", "燃える(もえる)火(ひ)の玉(たま)"],
    "english": "The enemy soldiers, unable to get close, shot countless arrows from a distance. Countless arrows pierced Benkei's body, making him look like a porcupine, but he never fell, keeping his eyes wide open and staring at the enemies.",
    "japanese": "接近できない敵兵は遠巻きに無数の矢を放ち、弁慶の全身に矢が突き刺さりましたが、それでも彼は立ち続けました。",
    "explanation": {
      "en": "The enemy shot arrows: '遠く(とおく)から無数(むすう)の矢(や)を放ちました(はなちました)'.",
      "ja": "文章の中に「遠くから無数の矢を放ちました」とあります。"
    }
  },
  {
    "id": "gr_n4_145",
    "type": "reading",
    "category": "graded_reader",
    "passage": "やがて敵兵(てきへい)が恐る恐る(おそるおそる)近づく(ちかづく)と、弁慶(べんけい)はすでに立った(たった)まま息(いき)を引き取って(ひきとって)いました。命(いのち)が尽きても(つきても)義経(よしつね)を守り(まもり)抜いた(ぬいた)この姿(すがた)は「弁慶の立ち往生(べんけいのたちおうじょう)」と呼ばれ(よばれ)、後世(こうせい)まで語り継がれました(かたりつがれました)。",
    "pronunciation": "やがて てきへい が おそるおそる ちかづく と、べんけい は すでに たった まま いき を ひきとっていました。いのち が つきても よしつね を まもりぬいた この すがた は べんけいのたちおうじょう と よばれ、こうせい まで かたりつがれました。",
    "question": "敵兵が近づいたとき、弁慶はどうなっていましたか。",
    "answers": ["立った(たった)まま息(いき)を引き取って(ひきとって)いた"],
    "wrong_answers": ["鶴(つる)に変身(へんしん)して空(そら)へ飛んで(とんで)いった", "お酒(さけ)を飲んで(のんで)酔っぱらって(よっぱらって)寝て(ねて)いた", "鏡(かがみ)の中(なか)に入り込んで(はいりこんで)隠れて(かくれて)いた"],
    "english": "When the enemy soldiers timidly approached at last, Benkei had already passed away while standing. This heroic figure, who protected Yoshitsune even after his life ended, is called 'Benkei's Last Stand' and has been passed down through generations.",
    "japanese": "敵兵が恐る恐る近づくと、弁慶は立ったまま絶命しており、身を挺して義経を守り抜いたこの最期は「弁慶の立ち往生」として語り継がれています。",
    "explanation": {
      "en": "Benkei died standing up: '弁慶(べんけい)はすでに立った(たった)まま息(いき)を引き取って(ひきとって)いました'.",
      "ja": "文章の中に「弁慶はすでに立ったまま息を引き取っていました」とあります。"
    }
  }
];

const story30 = [
  {
    "id": "gr_n4_146",
    "type": "reading",
    "category": "graded_reader",
    "passage": "竜宮城(りゅうぐうじょう)の乙姫(おとひめ)が重い(おもい)病気(びょうき)にかかってしまいました。医者(いしゃ)は「陸(りく)に住む(すむ)猿(さる)の生肝(いきぎも)（心臓(しんぞう)）を飲めば(のめば)治る(なおる)」と言いました(いいました)。そこで、亀(かめ)の使者(ししゃ)が猿(さる)を探しに(さがしに)陸(りく)へ行く(いく)ことになりました。",
    "pronunciation": "りゅうぐうじょう の おとひめ が おもい びょうき に かかってしまいました。いしゃ は りく に すむ さる の いきぎも を のめば なおる と いいました。そこで、かめ の ししゃ が さる を ささがしに りく へ いく こと に なりました。",
    "question": "乙姫の病気を治すために、何の生肝が必要だと言われましたか。",
    "answers": ["陸(りく)に住む(すむ)猿(さる)の生肝(いきぎも)"],
    "wrong_answers": ["海(うみ)を泳ぐ(およぐ)美しい(うつくしい)鯛(たい)の生肝", "空(そら)を飛ぶ(とぶ)美しい(うつくしい)鶴(つる)の生肝", "巨大な(きょだいな)鬼(おに)の酒呑童子の生肝"],
    "english": "Princess Otohime of the Dragon Palace fell gravely ill. The doctor said, 'She will recover if she drinks the raw liver of a monkey living on land.' Therefore, a turtle messenger was decided to go to the land to search for a monkey.",
    "japanese": "竜宮城の乙姫が重病を患い、医師が「陸の猿の生肝を飲めば治る」と言ったため、亀が使者として陸へ猿を探しに行くことになりました。",
    "explanation": {
      "en": "They needed the liver of a monkey: '陸(りく)に住む(すむ)猿(さる)の生肝(いきぎも)' (the raw liver of a monkey living on land).",
      "ja": "文章の中に「陸に住む猿の生肝を飲めば治る」とあります。"
    }
  },
  {
    "id": "gr_n4_147",
    "type": "reading",
    "category": "graded_reader",
    "passage": "陸(りく)に着いた(ついた)亀(かめ)は、木(き)の上(うえ)にいる猿(さる)を見つけました(みつけました)。亀(かめ)は「竜宮城(りゅうぐうじょう)には美味しい(おいしい)ごちそうや美しい(うつくしい)景色(けしき)がたくさんありますよ。一緒(いっしょ)に行きませんか(いきませんか)」と誘いました(さそいました)。猿(さる)は喜んで(よろこんで)亀(かめ)の背中(せなか)に乗りました(のりました)。",
    "pronunciation": "りく に ついた かめ は、き の うえ に いる さる を みつけました。かめ は りゅうぐうじょう には おいしい ごちそう や うつくしい けしき が たくさん あります よ。いっしょ に いきませんか と さそいました。さる は よろこんで かめ の せなか に のりました。",
    "question": "亀は猿を竜宮城へ誘うために、何があると話しましたか。",
    "answers": ["美味しい(おいしい)ごちそうや美しい(うつくしい)景色(けしき)"],
    "wrong_answers": ["とても強い(つよい)お酒(さけ)が入った(はいった)八つの樽", "天狗(てんぐ)が修行(しゅぎょう)をするための鞍馬山", "絶対に(ぜったいに)開けてはならない(あけてはならない)玉手箱"],
    "english": "Reaching the land, the turtle found a monkey on a tree. The turtle invited him, saying 'There are many delicious feasts and beautiful sceneries in the Dragon Palace. Won't you come with me?' The monkey gladly rode on the turtle's back.",
    "japanese": "陸で猿を見つけた亀は、「竜宮城には美味しい馳走や美しい景色がある」と騙して誘い、猿は喜んで亀の甲羅に乗りました。",
    "explanation": {
      "en": "The turtle enticed the monkey with feasts and scenery: '美味しい(おいしい)ごちそうや美しい(うつくしい)景色(けしき)がたくさんありますよ'.",
      "ja": "文章の中に「美味しいごちそうや美しい景色がたくさんありますよ」とあります。"
    }
  },
  {
    "id": "gr_n4_148",
    "type": "reading",
    "category": "graded_reader",
    "passage": "海(うみ)を渡って(わたって)いる途中(とちゅう)、亀(かめ)はうっかり「本当(ほんとう)は乙姫(おとひめ)様の(さまの)病気(びょうき)を治す(なおす)ために、あなたの生肝(いきぎも)が必要(ひつよう)なのです」と話して(はなして)しまいました。猿(さる)は非常に(ひじょうに)驚き(おどろき)ましたが、賢く(かしこく)頭(あたま)を働かせました(はたらかせました)。",
    "pronunciation": "うみ を わたって いる とちゅう、かめ は うっかり ほんとう は おとひめさま の びょうき を なおす ため に、あなた の いきぎも が ひつよう なの です と はなして しまいました。さる は ひじょう に おどろき ました が、かしこく あたま を はたらかせました。",
    "question": "海を渡る途中で、亀はうっかり猿に何を話してしまいましたか。",
    "answers": ["本当(ほんとう)は乙姫(おとひめ)様の(さまの)病気(びょうき)を治す(なおす)ために猿(さる)の生肝(いきぎも)が必要(ひつよう)であること"],
    "wrong_answers": ["五条の大橋(ごじょうのおおはし)で弁慶(べんけい)に勝利(しょうり)したこと", "天照大御神(あまてらすおおみかみ)が天岩戸(あまのいわと)に隠れて(かくれて)世界(せかい)が暗い(くらい)こと", "鬼の(おにの)首領(しゅりょう)である酒呑童子(しゅてんどうじ)を毒酒(どくしゅ)で退治(たいじ)したこと"],
    "english": "While crossing the sea, the turtle accidentally let slip, 'Actually, we need your liver to cure Princess Otohime's illness.' The monkey was extremely shocked, but used his wits smartly.",
    "japanese": "海を泳ぐ途中、亀はうっかり「本当は乙姫の病気を治すために君の生肝が必要なんだ」と本音を漏らしてしまいました。",
    "explanation": {
      "en": "The turtle confessed they needed the liver: '本当(ほんとう)は乙姫(おとひめ)様の(さまの)病気(びょうき)を治す(なおす)ために、あなたの生肝(いきぎも)が必要(ひつよう)なのです'.",
      "ja": "文章の中に「本当は乙姫様の病気のために、あなたの生肝が必要なのです」とあります。"
    }
  },
  {
    "id": "gr_n4_149",
    "type": "reading",
    "category": "graded_reader",
    "passage": "猿(さる)は「それは大変だ(たいへんだ)！でも、私(わたし)は今日(きょう)は生肝(いきぎも)を木(き)の上に(うえに)干して(ほして)忘れて(わすれて)来て(きて)しまいました。陸(りく)に戻って(もどって)取って(とって)きましょう」と嘘(うそ)を言いました(いいました)。信じた(しんじた)亀(かめ)は、猿(さる)を乗せて(のせて)再び(ふたたび)陸(りく)へ戻りました(もどりました)。",
    "pronunciation": "さる は それ は たいへん だ！ でも、わたし は きょう は いきぎも を き の うえ に ほして わすれて きてしまいました。りく に もどって とって きましょう と うそ を いいました。しんじた かめ は、さる を のせて ふたたび りく へ もどりました。",
    "question": "猿は生肝について、亀にどのような嘘を言いましたか。",
    "answers": ["生肝(いきぎも)を木(き)の上に(うえに)干して(ほして)忘れて(わすれて)来て(きて)しまった"],
    "wrong_answers": ["生肝(いきぎも)を琵琶湖(びわこ)の底(そこ)の宮殿(きゅうでん)に寄付(きふ)してしまった", "生肝(いきぎも)を大江山(おおえやま)の鬼(おに)に食べられて(たべられて)しまった", "生肝(いきぎも)は絶対(ぜったい)に開けてはならない(あけてはならない)箱(はこ)に入れた(いれた)"],
    "english": "The monkey lied, 'That's a big deal! But today, I left my liver hanging on the tree to dry. Let's return to the land to get it.' Believing him, the turtle carried the monkey back to the land.",
    "japanese": "猿は「それは大変だ！でも今日は生肝を木の枝に干したまま忘れてきてしまったから、取りに戻ろう」と機転を利かせた嘘をつきました。",
    "explanation": {
      "en": "The monkey lied that he left the liver on the tree to dry: '生肝(いきぎも)を木(き)の上に(うえに)干して(ほして)忘れて(わすれて)来て(きて)しまった'.",
      "ja": "文章の中に「私は今日は生肝を木の上に干して忘れて来てしまいました」とあります。"
    }
  },
  {
    "id": "gr_n4_150",
    "type": "reading",
    "category": "graded_reader",
    "passage": "陸(りく)に着く(つく)と、猿(さる)はすばやく木(き)の上(うえ)に逃げ登り(にげのぼり)、「生肝(いきぎも)を体(からだ)から外せる(はずせる)わけがないだろう！」と亀(かめ)を笑いました(わらいました)。亀(かめ)は騙された(だまされた)ことに気づき(きづき)、泣きながら(なきながら)海(うみ)へ帰りました(かえりました)。このお話(おはなし)は、猿(さる)の賢さ(かしこさ)を伝える(つたえる)有名な(ゆうめいな)寓話(ぐうわ)です。",
    "pronunciation": "りく に つく と、さる は すばやく き の うえ に にげのぼり、いきぎも を からだ から はずせる わけ が ない だろう と かめ を わらいました。かめ は だまされた こと に きづき、なきながら うみ へ かえりました。この おはなし は、さる の かしこさ を つたえる ゆうめいな ぐうわ です。",
    "question": "陸に着いた猿は、亀に対して何と言いましたか。",
    "answers": ["「生肝(いきぎも)を体(からだ)から外せる(はずせる)わけがない」と笑った(わらった)"],
    "wrong_answers": ["「お酒(さけ)をたくさん飲んで(のんで)酔っぱらって(よっぱらって)しまった」と怒った(おこった)", "「一緒に(いっしょに)天岩戸(あまのいわと)の前に(まえに)お祭り(おまつり)を開こう(ひらこう)」と喜んだ(よろこんだ)", "「これからは義経(よしつね)の家来(けらい)になり一生(いっしょう)お守り(おまもり)します」と誓った(ちかった)"],
    "english": "Upon reaching the land, the monkey quickly scrambled up a tree and laughed at the turtle, saying 'There is no way anyone can take their liver out of their body!' The turtle realized he was tricked and returned to the sea weeping. This story is a famous fable teaching the monkey's cleverness.",
    "japanese": "陸地に到着するやいなや、猿は木の上に駆け登り「生肝を体から取り外せるわけがないだろう！」と亀を嘲笑い、騙された亀は涙を流して海へと帰っていきました。",
    "explanation": {
      "en": "The monkey laughed, saying one cannot remove their liver: '「生肝(いきぎも)を体(からだ)から外せる(はずせる)わけがないだろう！」と亀(かめ)を笑いました(わらいました)'.",
      "ja": "文章の中に「生肝を体から外せるわけがないだろう！と亀を笑いました」とあります。"
    }
  }
];

cache.n4['26'] = story26;
cache.n4['27'] = story27;
cache.n4['28'] = story28;
cache.n4['29'] = story29;
cache.n4['30'] = story30;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log("Successfully appended stories 26 to 30 for N4 to cache!");
