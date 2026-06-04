import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

const story21 = [
  {
    "id": "gr_n2_101", // 20作目のgr_n2_100の続きであるため、gr_n2_101から開始
    "type": "reading",
    "category": "graded_reader",
    "passage": "『金閣寺(きんかくじ)』は、昭和時代(しょうわじだい)に三島由紀夫(みしまゆきお)によって書かれた(かかれた)、美(び)への盲目的な(もうもくてきな)憧れ(あこがれ)と破滅(はめつ)を描いた(えがいた)日本近代文学(にほんきんだいぶんがく)の最高傑作(さいこうけっさく)である。主人公(しゅじんこう)の溝口(みぞぐち)は、吃音(きつおん)（言葉(ことば)がスムーズに出ない(でない)こと）という強い(つよい)劣等感(れっとうかん)を抱え(かかえ)ていたが、父(ちち)から「金閣寺(きんかくじ)はこの世で(このよで)最も(もっとも)美しい(うつくしい)」と教え(おしえ)られ、その美(び)に深く(ふかく)執着(しゅうちゃく)するようになる。",
    "pronunciation": "きんかくじ は、しょうわじだい に みしまゆきお によって かかれた、び へ の もうもくてきな あこがれ と はめつ を えがいた にほんきんだいぶんがく の さいこうけっさく である。しゅじんこう の みぞぐち は、きつおん と いう つよい れっとうかん を かかえていたが、ちち から きんかくじ は このよ で もっとも うつくしい と おしえられ、その び に ふかく しゅうちゃく する よう に なる。",
    "question": "主人公の溝口はどのような劣等感を抱えており、父から教えられた何に執着するようになりましたか。",
    "answers": ["吃音(きつおん)という劣等感(れっとうかん)を抱え(かかえ)、金閣寺の(きんかくじの)絶対的な(ぜったいてきな)美(び)に執着(しゅうちゃく)した"],
    "wrong_answers": ["肺病(はいびょう)という劣等感(れっとうかん)を抱え(かかえ)、『檸檬(れもん)』の(の)レモン爆弾に(ばくだんに)執着(しゅうちゃく)した", "のろまであるという劣等感(れっとうかん)を抱え(かかえ)、『五重塔(ごじゅうのとう)』の(の)新しい五重塔の(ごじゅうのとうの)建設(けんせつ)に執着(しゅうちゃく)した", "孤児(こじ)であるという劣等感(れっとうかん)を抱え(かかえ)、『伊豆の踊子(いずのおどりこ)』の(の)薫(かおる)の(の)美しい(うつくしい)踊り(おどり)に執着(しゅうちゃく)した"],
    "english": "'The Temple of the Golden Pavilion' (Kinkakuji) is a masterpiece of modern Japanese literature written by Yukio Mishima in the Showa period, depicting a blind longing for beauty and destruction. The protagonist, Mizoguchi, suffered a strong inferiority complex due to his stuttering, but his father taught him that 'the Golden Pavilion is the most beautiful thing in this world,' leading him to become deeply obsessed with its beauty.",
    "japanese": "三島由紀夫の美意識の頂点を示す『金閣寺』は、吃音の苦悩から内向する青年・溝口が、父より聞かされた金閣寺の幻影に支配される過程を描きます。",
    "explanation": {
      "en": "Mizoguchi stuttered and became obsessed with the absolute beauty of the Golden Pavilion: '吃音(きつおん)...という強い(つよい)劣等感(れっとうかん)...金閣寺(きんかくじ)は...最も(もっとも)美しい(うつくしい)...執着(しゅうちゃく)...'.",
      "ja": "文章の中に「主人公の溝口は、吃音（言葉がスムーズに出ないこと）という強い劣等感を抱えていたが、父から『金閣寺はこの世で最も美しい』と教えられ、その美に深く執着するようになる」とあります。"
    }
  },
  {
    "id": "gr_n2_102",
    "type": "reading",
    "category": "graded_reader",
    "passage": "やがて金閣寺(きんかくじ)の修行僧(しゅぎょうそう)となった溝口(みぞぐち)だったが、現実(げんじつ)に見た(みた)金閣(きんかく)は彼の(かれの)想像(そうぞう)よりも美しく(うつくしく)なかった。しかし、戦争(せんそう)や日々の(ひびの)孤独の(こどくの)なかで、彼(かれ)の心の中の(こころのなかの)金閣寺(きんかくじ)はますます絶対的な(ぜったいてきな)美(び)として肥大化(ひだいか)していく。現実の(げんじつの)美しい(うつくしい)女性(じょせい)や風景の(ふうけいの)前に(まえに)、常に(つねに)金閣の(きんかくの)幻影が(げんえいが)現れ(あらわれ)、彼を(かれを)現実世界(げんじつせかい)から遮断(しゃだん)してしまうのだった。",
    "pronunciation": "やがて きんかくじ の しゅぎょうそう と なった みぞぐち だったが、げんじつ に みた きんかく は かれ の そうぞう より も うつくしくなかった。しかし、せんそう や ひび の こどく の なか で、かれ の こころ の なか の きんかくじ は ますます ぜったいてきな び として ひだいか していく。",
    "question": "溝口が現実世界の美しい女性に近づこうとしたとき、どのような幻影が彼の目の前に現れましたか。",
    "answers": ["絶対的な(ぜったいてきな)美の(びの)象徴(しょうちょう)である「金閣の(きんかくの)幻影」"],
    "wrong_answers": ["『智恵子抄(ちえこしょう)』の(の)ように(ように)「安達太良山(あだたらやま)の青い空」の幻影", "『地獄変(じごくへん)』の(の)ように(ように)「炎に(ほのおに)包まれて(つつまれて)焼け死ぬ(やけしぬ)最愛の一人娘」の幻影", "『蒲団(ふとん)』の(の)ように(ように)「弟子の芳子(よしか)が残していった蒲団」の幻影"],
    "english": "Eventually, Mizoguchi became a novice monk at the Golden Pavilion, but the actual pavilion he saw was not as beautiful as his imagination. However, amidst the war and his daily loneliness, the Golden Pavilion inside his heart expanded more and more as an absolute beauty. Before any beautiful woman or scenery in reality, the illusion of the Golden Pavilion would always appear, cutting him off from the real world.",
    "japanese": "修行僧となった溝口ですが、現実の金閣に落胆しつつも、内面の妄想の中で金閣の美は神格化され、女性と愛を交わそうとする刹那にも金閣の幻影が屹立し、彼を阻みます。",
    "explanation": {
      "en": "The illusion of the Golden Pavilion always cut him off from reality: '常に(つねに)金閣の(きんかくの)幻影が(げんえいが)現れ(あらわれ)、彼を(かれを)現実世界(げんじつせかい)から遮断(しゃだん)...'.",
      "ja": "文章の中に「現実の美しい女性や風景の前に、常に金閣の幻影が現れ、彼を現実世界から遮断してしまうのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_103",
    "type": "reading",
    "category": "graded_reader",
    "passage": "大学(だいがく)に進学(しんがく)した溝口(みぞぐち)は、内反足(ないはんそく)という足(あし)の病気(びょうき)を持った(もった)ひねくれ者の(ものの)友人(ゆうじん)・柏木(かしわぎ)に出会う(であう)。柏木(かしわぎ)は、美(び)とは人を(ひとお)惑わし(まどわし)支配(しはい)する幻想(げんそう)であり、世界(せかい)を支配(しはい)するのは美の(びの)存在(そんざい)ではなく「人間の(にんげんの)認識(にんしき)」であるという屈折(くっせつ)した哲学(てつがく)を語った(かたった)。柏木(かしわぎ)の言葉(ことば)は、溝口(みぞぐち)の心の中の(こころのなかの)美(び)への執着(しゅうちゃく)をさらに歪ん(ゆがん)だ方向へと導い(みちびい)ていく。",
    "pronunciation": "だいがく に しんがく した みぞぐち は、ないはんそく と いう あし の びょうき を もった ひねくれもの の ゆうじん かしわぎ に であう。かしわぎ は、び とは ひと を まどわし しはい する げんそう であり、せかい を しはい する のは び の そんざい では なく にんげん の にんしき である と いう くっせつ した てつがく を かたった。",
    "question": "溝口が大学で出会った、足の不自由な柏木という友人は、どのような歪んだ哲学を語りましたか。",
    "answers": ["「美は人を(ひとお)惑わす(まどわす)幻想(げんそう)であり、世界(せかい)を支配(しはい)するのは人間の(にんげんの)認識(にんしき)である」という哲学"],
    "wrong_answers": ["「美は『学問のすすめ(がくもんのすすめ)』の(の)ように(ように)『独立自尊(どくりつじそん)』の(の)学問(がくもん)で生まれる」という哲学", "「美は『セロ弾きのゴーシュ(せろひきのごーしゅ)』の(の)ように(ように)動物(どうぶつ)たちと演奏を(えんそうお)重ねる(かさねる)ことで生まれる」という哲学", "「美は『土佐日記(とさにっき)』の(の)ように(ように)男が(おとこが)女のふりをして(ふりおして)ひらがなの日記を書く(かく)ことで生まれる」という哲学"],
    "english": "Enrolling in university, Mizoguchi meets Kashiwagi, a cynical friend with clubfoot. Kashiwagi spoke of a warped philosophy: beauty is an illusion that deceives and rules people, and what rules the world is not the existence of beauty but 'human perception.' Kashiwagi's words lead Mizoguchi's obsession with beauty inside his heart in an even more twisted direction.",
    "japanese": "大学で悪魔的な同級生・柏木と出会った溝口は、「世界を変えるのは美の存在ではなく認識である」という冷酷な認識論に感化され、内なる破滅衝動を増大させます。",
    "explanation": {
      "en": "Kashiwagi argued that beauty is a deceptive illusion and only human perception rules the world: '美(び)とは人を(ひとお)惑わし(まどわし)支配(しはい)する幻想(げんそう)...世界(せかい)を支配(しはい)するのは...「人間の(にんげんの)認識(にんしき)」...'.",
      "ja": "文章の中に「柏木は、美とは人を惑わし支配する幻想であり、世界を支配するのは美の存在ではなく『人間の認識』であるという屈折した哲学を語った」とあります。"
    }
  },
  {
    "id": "gr_n2_104",
    "type": "reading",
    "category": "graded_reader",
    "passage": "第二次世界大戦中(だいにじせかいたいせんちゅう)、溝口(みぞぐち)は「金閣寺(きんかくじ)が空襲(くうしゅう)で自分(じぶん)と一緒に(いっしょに)燃えて(もえて)滅びる(ほろびる)こと」を夢見(ゆめみ)ていた。滅び(ほろび)ゆく美(び)と自分(じぶん)が同調(どうちょう)できると信じ(しんじ)ていたからである。しかし、戦争(せんそう)は終わり(おわり)、金閣(きんかく)は無傷で(むきずで)残った(のこった)。現実(げんじつ)の生活(せいかつ)に絶望(ぜつぼう)した溝口(みぞぐち)は、絶対的な(ぜったいてきな)美の(びの)呪縛(じゅばく)から自由(じゆう)になるためには、「金閣寺(きんかくじ)を燃やす(もやす)しかない」という狂気の(きょうきの)決意に(けついに)達するのだった。",
    "pronunciation": "だいにじせかいたいせんちゅう、みぞぐち は きんかくじ が くうしゅう で じぶん と いっしょに もえて ほろびる こと を ゆめみていた。しかし、せんそう は おわり、きんかく は むきず で のこった。げんじつ の せいかつ に ぜつぼう した みぞぐち は、ぜったいてきな び の じゅばく から じゆう に なる ためには、きんかくじ を もやす しかない という きょうき の けついにたっする のだった。",
    "question": "戦争が終わって金閣寺が無傷で残ったとき、溝口はそこから自由になるためにどのような決意をしましたか。",
    "answers": ["「金閣寺(きんかくじ)を燃やす(もやす)しかない」という狂気(きょうき)の決意"],
    "wrong_answers": ["「『斜陽(しゃよう)』の(の)ように(ように)『恋と革命(こいとかくめい)』のために(ために)新しい(あたらしい)学校を(がっこうを)作る」という決意", "「『恩讐の彼方に(おんしゅうのかなたに)』の(の)ように(ように)耶馬渓の(やばけいの)トンネルを(とんねるを)開通させる(かいつうさせる)」という決意", "「『たけくらべ』の(の)ように(ように)信如の(しんにょの)門の(もんの)前に(まえに)水仙の(すいせんの)造花を(ぞうかお)投げる(なげる)」という決意"],
    "english": "During World War II, Mizoguchi dreamed that 'the Golden Pavilion would burn down and perish together with him in an air raid,' believing he could synchronize with a perishing beauty. However, the war ended, and the pavilion remained unscathed. Despairing of real life, Mizoguchi reached the mad resolution that to be free from the spell of absolute beauty, 'I have no choice but to burn down the Golden Pavilion.'",
    "japanese": "戦時中、空襲で金閣と無理心中をすることを願っていた溝口ですが、戦後も金閣が無傷で直立する絶望から、「金閣を焼かねばならぬ」という放火の宿命に目覚めます。",
    "explanation": {
      "en": "He resolved that he had to burn the Golden Pavilion down to be free from its spell: '絶対的な(ぜったいてきな)美の(びの)呪縛(じゅばく)から自由(じゆう)になるためには、「金閣寺(きんかくじ)を燃やす(もやす)しかない」という狂気の(きょうきの)決意(けつい)...'.",
      "ja": "文章の中に「絶対的な美の呪縛から自由になるためには、『金閣寺を燃やすしかない』という狂気の決意に達するのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_105",
    "type": "reading",
    "category": "graded_reader",
    "passage": "昭和(しょうわ)二十五年(にじゅうごねん)七月(しちがつ)二日(ふつか)の未明(みめい)、溝口(みぞぐち)は金閣寺(きんかくじ)に火を(ひお)放った(はなった)。激しく(はげしく)燃え上がる(もえあがる)炎(ほのお)を見つめ(みつめ)ながら、彼は(かれは)金閣(きんかく)と一緒に(いっしょに)死ぬ(しぬ)はずだったが、死(し)への恐怖(きょうふ)から逃げ出し(にげだし)、裏山(うらやま)で生き延びる(いきのびる)ことを選択(せんたく)した。燃え盛る(もえさかる)金閣(きんかく)を遠く(とおく)から眺め(ながめ)ながら、タバコを(たばこお)吸い(すい)、「生きよう(いきよう)」と心に(こころに)誓う(ちかう)ラスト(らすと)は、破滅(はめつ)の果て(はて)の奇妙な(きみょうな)生(せい)の肯定(こうてい)として読者に(どくしゃに)深い(ふかい)余韻を(よいんを)残す(のこす)。",
    "pronunciation": "しょうわ にじゅうごねん しちがつ ふつか の みめい、みぞぐち は きんかくじ に ひ を はなった。はげしく もえあがる ほのお を みつめながら、かれ は きんかく と いっしょに しぬ はず だったが、し へ の きょうふ から にげだし、うらやま で いきのびる こと を せんたく した。もえさかる きんかく を とおく から ながめながら、たばこ を すい、いきよう と こころ に ちかう らすと は、はめつ の はて の きみょうな せい の こうてい として どくしゃ に ふかい よいん を のこす。",
    "question": "金閣寺に火を放った溝口は、物語の最後でどのような意外な決意をして終わりましたか。",
    "answers": ["死(し)への恐怖(きょうふ)から逃げ出し(にげだし)、裏山で(うらやまで)「生きよう(いきよう)」と決意(けつい)した"],
    "wrong_answers": ["『吾輩は猫である(わがはいはねこである)』の(の)ように(ように)「ありがたい」と叫んで(さけんで)火の中に(ひのなかに)飛び込んで(とびこんで)死んだ", "『蒲団(ふとん)』の(の)ように(ように)「芳子(よしか)の蒲団(ふとん)を火の中に(ひのなかに)投げ入れて(なげいれて)泣き崩れた」", "『五重塔(ごじゅうのとう)』の(の)ように(ように)「自分が(じぶんが)大工に(だいくに)なって(なって)もう一度(もういちど)金閣寺を(きんかくじお)建て直そう」と決意した"],
    "english": "In the early morning of July 2, 1950, Mizoguchi set fire to the Golden Pavilion. Staring at the fiercely rising flames, he was supposed to die with the pavilion, but ran away out of fear of death, choosing to survive on the mountain behind. Looking at the burning pavilion from afar, puffing a cigarette and swearing in his heart to 'live,' the ending leaves a profound resonance as a strange affirmation of life at the end of destruction.",
    "japanese": "金閣に放火した溝口は、美の呪縛が炎と共に瓦解するのを見届け、死への誘惑を拒絶して「生きよう」と念じつつ煙草を吸い、破滅の果ての生を選択します。",
    "explanation": {
      "en": "Mizoguchi fled from death and resolved to live: '死(し)への恐怖(きょうふ)から逃げ出し(にげだし)...「生きよう(いきよう)」と心に(こころに)誓う(ちかう)らすと...'.",
      "ja": "文章の中に「死への恐怖から逃げ出し、裏山で生き延びることを選択した。燃え盛る金閣を遠くから眺めながら、タバコを吸い、『生きよう』と心に誓うラスト」とあります。"
    }
  }
];

const story22 = [
  {
    "id": "gr_n2_106",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『友情(ゆうじょう)』は、大正時代(たいしょうじだい)に武者小路実篤(むしゃのこうじさねあつ)によって書かれた(かかれた)、友情(ゆうじょう)と恋愛(れんあい)の葛藤(かっとう)、そして失恋(しつれん)の痛み(いたみ)を乗り越える(のりこえる)力強さ(ちからづよさ)を描いた(えがいた)青春小説(せいしゅんしょうせつ)の名作(めいさく)である。脚本家(きゃくほんか)を目指す(めざす)若者(わかもの)・野島(のじま)は、友人の(ゆうじんの)妹の(いもうとの)友人(ゆうじん)である杉子(すぎこ)に一目惚れ(ひとめぼれ)し、彼女(かのじょ)に激しい(はげしい)恋愛感情(れんあいかんじょう)を抱く(いだく)ようになる。",
    "pronunciation": "ゆうじょう は、たいしょうじだい に むしゃのこうじさねあつ によって かかれた、ゆうじょう と れんあい の かっとう、そして しつれん の いたみ を のりこえる ちからづよさ を えがいた せいしゅんしょうせつ の めいさく である。きゃくほんか を めざす わかもの のじま は、ゆうじん の いもうと の ゆうじん である すぎこ に ひとめぼれ し、かのじょ に はげしい れんあいかんじょう を いだく よう に なる。",
    "question": "主人公の野島はどのような人物で、誰に対して激しい恋愛感情を抱きましたか。",
    "answers": ["脚本家(きゃくほんか)を目指す(めざす)若者(わかもの)で、杉子(すぎこ)に対して(たいして)恋愛感情(れんあいかんじょう)を抱いた(いだいた)"],
    "wrong_answers": ["『金閣寺(きんかくじ)』の(の)修行僧(しゅぎょうそう)で、金閣の(きんかくの)幻影(げんえい)に対して(たいして)恋愛感情(れんあいかんじょう)を抱いた(いだいた)", "『たけくらべ』の(の)お坊さん(おぼうさん)で、美登利(みどり)に対して(たいして)恋愛感情(れんあいかんじょう)を抱いた(いだいた)", "『細雪(ささめゆき)』の(の)幸子(さちこ)の夫で、妹の雪子(ゆきこ)に対して(たいして)恋愛感情(れんあいかんじょう)を抱いた(いだいた)"],
    "english": "'Friendship' (Yujo) is a masterpiece of youth fiction written by Saneatsu Mushanokoji during the Taisho period, depicting the conflict between friendship and romance, and the strength to overcome the pain of heartbreak. Nojima, a young man aiming to be a playwright, falls in love at first sight with Sugiko, a friend of his friend's sister, and comes to harbor intense romantic feelings for her.",
    "japanese": "白樺派の代表作家・武者小路実篤の『友情』は、純真な脚本家志望の野島、彼の親友で文才のある大宮、そして二人が恋焦がれる杉子の三角関係を描く青春名作です。",
    "explanation": {
      "en": "Nojima, an aspiring playwright, fell in love with Sugiko: '脚本家(きゃくほんか)を目指す(めざす)若者(わかもの)・野島(のじま)は...杉子(すぎこ)に一目惚れ(ひとめぼれ)し...'.",
      "ja": "文章の中に「脚本家を目指す若者・野島は、友人の妹の友人である杉子に一目惚れし、彼女に激しい恋愛感情を抱くようになる」とあります。"
    }
  },
  {
    "id": "gr_n2_107",
    "type": "reading",
    "category": "graded_reader",
    "passage": "野島(のじま)の親友(しんゆう)であり、才能(さいのう)あふれる小説家(しょうせつか)の大宮(おおみや)は、野島(のじま)の恋(こい)の悩み(なやみ)を親身に(しんみに)聞き(きき)、彼(かれ)を全力(ぜんりょく)で応援(おうえん)していた。しかし、杉子(すぎこ)自身(じしん)は、野島(のじま)の一方的(いっぽうてき)で不器用な(ぶきような)アプローチ(あぷろーち)よりも、洗練(せんれん)されて知的(ちてき)で紳士的(しんしてき)な大宮(おおみや)に密かに(ひそかに)心惹かれて(こころひかれて)いくのだった。",
    "pronunciation": "のじま の しんゆう であり、さいのう あふれる しょうせつか の おおみや は、のじま の こい の なやみ を しんみ に きき、かれ を ぜんりょく で おうえん していた。しかし、すぎこ じしん は、のじま の いっぽうてき で ぶきような あぷろーち より も、せんれん されて ちてき で しんしてきな おおみや に ひそかに こころひかれていく のだった。",
    "question": "野島の親友である大宮は野島を応援していましたが、杉子は実際には誰に惹かれていましたか。",
    "answers": ["洗練(せんれん)されて知的(ちてき)な、野島の親友である大宮(おおみや)"],
    "wrong_answers": ["『それから(それから)』の(の)長井代助(ながいだいすけ)のように(ように)働かない(はたらかない)高等遊民", "『たけくらべ』の(の)龍華寺(りゅうげじ)の息子である内気な(うちきな)信如(しんにょ)", "『金閣寺(きんかくじ)』の(の)吃音(きつおん)を持った放火魔(ほうかま)の溝口(みぞぐち)"],
    "english": "Omiya, Nojima's best friend and a talented novelist, listened to Nojima's romantic troubles closely and cheered him on with all his might. However, Sugiko herself was secretly attracted to the sophisticated, intellectual, and gentlemanly Omiya, rather than Nojima's one-sided and clumsy approach.",
    "japanese": "大宮は親友の恋路を応援しますが、杉子自身は野島の一方的な好意に戸惑い、大宮の洗練された人格と知性に惹かれていきます。",
    "explanation": {
      "en": "Sugiko was attracted to the sophisticated and intellectual Omiya: '杉子(すぎこ)自身(じしん)は...洗練(せんれん)されて知的(ちてき)で紳士的(しんしてき)な大宮(おおみや)に密かに(ひそかに)心惹かれて(こころひかれて)...'.",
      "ja": "文章の中に「しかし、杉子自身は、野島の一方的で不器用なアプローチよりも、洗練されて知的で紳士的な大宮に密かに心惹かれていくのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_108",
    "type": "reading",
    "category": "graded_reader",
    "passage": "大宮(おおみや)もまた、自分が(じぶんが)杉子(すぎこ)を愛し(あいし)始めている(はじめている)ことに気づく(きづく)が、親友(しんゆう)・野島(のじま)への「友情(ゆうじょう)」と「義理(ぎり)」から深く(ふかく)悩む(なやむ)。彼は(かれは)親友(しんゆう)を裏切る(うらぎる)わけにはいかないと決意(けつい)し、自ら(みずから)進んで(すすんで)日本(にほん)を離れ(はなれ)、パリ(ぱり)へと留学(りゅうがく)することを選択(せんたく)した。物理的(ぶつりてき)に距離を(きょりお)置く(おく)ことで、友情(ゆうじょう)を守ろうと(まもろうと)したのである。",
    "pronunciation": "おおみや も また、じぶん が すぎこ を あいし はじめている こと に きづく が、しんゆう のじま へ の ゆうじょう と ぎり から ふかく なやむ。かれ は しんゆう を うらぎる わけ には いかない と けつい し、みずから すすんで にほん を はなれ、ぱり へ と りゅうがく する こと を せんたく した。",
    "question": "大宮は杉子への想いと野島への友情の間で悩み、どのような解決策を選択しましたか。",
    "answers": ["野島(のじま)を裏切ら(うらぎら)ないために、自ら(みずから)日本(にほん)を離れて(はなれて)パリ(ぱり)へ留学(りゅうがく)した"],
    "wrong_answers": ["『金閣寺(きんかくじ)』の(の)ように(ように)金閣(きんかく)に火を(ひお)放って(はなって)心中(しんじゅう)を試みた(こころみた)", "『蒲団(ふとん)』の(の)ように(ように)杉子(すぎこ)の父親に(ちちおやに)告げ口(つげぐち)して彼女(かのじょ)を田舎に(いなかに)帰らせた", "『恩讐の彼方に(おんしゅうのかなたに)』の(の)ように(ように)耶馬渓で(やばけいで)トンネルを(とんねるを)手で(てで)掘り始めた"],
    "english": "Omiya also notices that he is beginning to love Sugiko, but suffers deeply from his 'friendship' and 'obligation' to his best friend Nojima. Resolving that he could not betray his best friend, he voluntarily chose to leave Japan and study in Paris, attempting to protect their friendship by placing physical distance between them.",
    "japanese": "杉子への愛を自覚した大宮は、親友への義理と友情から深く苦悩し、恋心を抑圧するために自主的にパリへ留学して距離を置く決意をします。",
    "explanation": {
      "en": "Omiya chose to leave Japan and study in Paris to protect their friendship: '親友(しんゆう)・野島(のじま)への「友情(ゆうじょう)」と「義理(ぎり)」から...自ら(みずから)進んで(すすんで)日本(にほん)を離れ(はなれ)、パリ(ぱり)へと留学(りゅうがく)...'.",
      "ja": "文章の中に「大宮もまた、自分が杉子を愛し始めていることに気づくが、親友・野島への『友情』と『義理』から深く悩む。彼は親友を裏切るわけにはいかないと決意し、自ら進んで日本を離れ、パリへと留学することを選択した」とあります。"
    }
  },
  {
    "id": "gr_n2_109",
    "type": "reading",
    "category": "graded_reader",
    "passage": "しかし、大宮(おおみや)のパリ(ぱり)行き(いき)によっても野島(のじま)の恋(こい)は実ら(みのら)なかった。杉子(すぎこ)は野島(のじま)からの求婚を(きゅうこんお)はっきりと拒絶(きょぜつ)し、なんと大宮(おおみや)を追って(おって)自らも(みずからも)パリ(ぱり)へと渡って(わたって)しまう。大宮の(おおみやの)目の前(めのまえ)に現れた(あらわれた)杉子(すぎこ)は、彼(かれ)への真剣な(しんけんな)愛を(あいを)告白(こくはく)し、大宮(おおみや)もついに彼女の(かのじょの)強い(つよい)意志に(いしに)打たれ(うたれ)、友情(ゆうじょう)よりも愛(あい)を選択(せんたく)して彼女と(かのじょと)結ばれる(むすばれる)ことを決意した。",
    "pronunciation": "しかし、おおみや の ぱり いき によって も のじま の こい は みのらなかった。すぎこ は のじま からの きゅうこん を はっきり と きょぜつ し、なんと おおみや を おって みずから も ぱり へ と わたってしまう。おおみや の めのまえ に あらわれた すぎこ は、かれ へ の しんけんな あい を こくはく し、おおみや も ついに かのじょ の つよい いし に うたれ、ゆうじょう より も あい を せんたく して かのじょ と むすばれる こと を けつい した。",
    "question": "パリへ留学した大宮を追って杉子はどうし、大宮は最終的にどのような決意をしましたか。",
    "answers": ["杉子(すぎこ)もパリ(ぱり)へ渡って(わたって)告白(こくはく)し、大宮は(おおみやは)友情(ゆうじょう)よりも愛(あい)を選んで(えらんで)結ばれる(むすばれる)決意をした"],
    "wrong_answers": ["杉子(すぎこ)は『雪国(ゆきぐに)』の(の)ように(ように)火事で(かじで)亡くなり(なくなり)、大宮は(おおみやは)頭の上の天の河に(あまのがわに)絶望する決意をした", "杉子(すぎこ)は『たけくらべ』の(の)ように(ように)髪を大人のように結い(ゆい)、大宮は(おおみやは)実家で(じっかで)一輪の水仙を(すいせんを)見つめる決意をした", "杉子(すぎこ)は『それから』の(の)ように(ように)病気で(びょうきで)倒れ(たおれ)、大宮は(おおみやは)代助(だいすけ)と(だいすけと)一緒に(いっしょに)炎天下の(えんてんかの)東京(とうきょう)をさまよう決意をした"],
    "english": "However, even with Omiya going to Paris, Nojima's love did not bear fruit. Sugiko flatly rejected Nojima's proposal, and surprisingly followed Omiya, going to Paris herself. Appearing before Omiya's eyes, Sugiko confessed her earnest love to him, and Omiya, finally moved by her strong will, chose love over friendship, resolving to be united with her.",
    "japanese": "大宮の逃避も虚しく、杉子は野島の求婚を拒否し、自らパリへ渡って大宮に求愛し、大宮も友情を超えて杉子との愛の成就を受け入れます。",
    "explanation": {
      "en": "Sugiko went to Paris to confess to Omiya, who chose love over friendship: '杉子(すぎこ)は...パリ(ぱり)へと渡って(わたって)...大宮(おおみや)もついに...友情(ゆうじょう)よりも愛(あい)を選択(せんたく)して...'.",
      "ja": "文章の中に「杉子は...大宮を追って自らもパリへと渡ってしまう...大宮もついに彼女の強い意志に打たれ、友情よりも愛を選択して彼女と結ばれることを決意した」とあります。"
    }
  },
  {
    "id": "gr_n2_110",
    "type": "reading",
    "category": "graded_reader",
    "passage": "日本(にほん)に残さ(のこさ)れた野島(のじま)の元へ(もとへ)、「大宮(おおみや)と杉子(すぎこ)がパリで(ぱりで)結婚(けっこん)する」という残酷な(ざんこくな)手紙(てがみ)が届く(とどく)。信頼(しんらい)していた親友(しんゆう)の裏切り(うらぎり)に野島(のじま)は激しい(はげしい)怒り(いかり)と深い(ふかい)失恋の(しつれんの)痛みに(いたみに)泣き崩れた(なきくずれた)。しかし、彼は(かれは)絶望(ぜつぼう)のままで終わら(おわら)なかった。「彼らに(かれらに)負けない(まけない)立派な(りっぱな)芸術家(げいじゅつか)になってみせる」と誓い(ちかい)、怒り(いかり)を創作の(そうさくの)エネルギーに変えて(かえて)再び(ふたたび)力強く(ちからづよく)立ち上がる(たちあがる)のだった。青春の(せいしゅんの)挫折(ざせつ)と克服を(こくふくお)描いた(えがいた)大正文学(たいしょうぶんがく)の最高傑作である(さいこうけっさくである)。",
    "pronunciation": "にほん に のこされた のじま の もと へ、おおみや と すぎこ が ぱり で けっこん する と いう ざんこくな てがみ が とどく。しんらい していた しんゆう の うらぎり に のじま は はげしい いかり と ふかい しつれん の いたみ に なきくずれた。しかし、かれ は ぜつぼう の まま で おわらなかった。",
    "question": "大宮からの手紙を読んで絶望した野島は、最後にどのような力強い覚悟を抱いて立ち上がりましたか。",
    "answers": ["「二人(ふたり)に負けない(まけない)立派(りっぱ)な芸術家(げいじゅつか)になってみせる」と誓って(ちかって)ペンを握った(にぎった)"],
    "wrong_answers": ["『金閣寺(きんかくじ)』の(の)ように(ように)「金閣を燃やし(もやし)、裏山で煙草を(たばこお)吸いながら『生きよう』」と誓った", "『蒲団(ふとん)』の(の)ように(ように)「二人が(ふたりが)残していった蒲団に(ふとんに)顔をうずめて(かおおおずめて)一生(いっしょう)泣き崩れよう」と誓った(ちかった)", "『吾輩は猫である(わがはいはねこである)』の(の)ように(ように)「一切は(いっさいは)ビールを(びーるを)飲む(のむ)猫(ねこ)の(の)ように(ように)水瓶に(みずがめに)沈むのだ」と諦めた(あきらめた)"],
    "english": "A cruel letter arrives for Nojima, left behind in Japan: 'Omiya and Sugiko are getting married in Paris.' At the betrayal of his trusted best friend, Nojima collapsed crying in fierce anger and the deep pain of heartbreak. However, he did not end in despair. Swearing 'I will become a magnificent artist who will not lose to them,' he converted his anger into creative energy and stood up strongly once again. The highest masterpiece of Taisho literature depicting the setback and overcoming of youth.",
    "japanese": "親友からの結婚報告という絶望的な凶報に野島は絶叫し落涙しますが、「彼らに芸術で勝ってみせる」と決意し、執筆へと回帰する強きラストです。",
    "explanation": {
      "en": "Nojima resolved to become a great artist who wouldn't lose to them: '「彼らに(かれらに)負けない(まけない)立派な(りっぱな)芸術家(げいじゅつか)になってみせる」と誓い(ちかい)、...再び(ふたたび)力強く(ちからづよく)立ち上がる(たちあがる)...'.",
      "ja": "文章の中に「『彼らに負けない立派な芸術家になってみせる』と誓い、怒りを創作のエネルギーに変えて再び力強く立ち上がるのだった」とあります。"
    }
  }
];

const story23 = [
  {
    "id": "gr_n2_111",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『細雪(ささめゆき)』は、昭和時代(しょうわじだい)に谷崎潤一郎(たにざきじゅんいちろう)によって書かれた(かかれた)、戦前(せんぜん)の大阪(おおさか)・阪神間(はんしんかん)の裕福な(ゆうふくな)蒔岡家(まきおかけ)の四姉妹(よんしまい)の優雅な(ゆうがな)暮らしと(くらしと)没落の(ぼつらくの)兆し(きざし)を描いた(えがいた)日本文学史上(にほんぶんがくしじょう)最高の(さいこうの)大河小説(たいがしょうせつ)である。長女の鶴子(つるこ)、次女の幸子(さちこ)、三女の雪子(ゆきこ)、四女の妙子(たえこ)の四姉妹(よんしまい)は、美しい(うつくしい)伝統(でんとう)のなかで生きていたが、物語は(ものがたりの)おっとりとして内気な(うちきな)三女・雪子(ゆきこ)の「お見合い(おみあい)」を中心に(ちゅうしんに)進んでいく(すすんでいく)。",
    "pronunciation": "ささめゆき は、しょうわじだい に たにざきじゅんいちろう によって かかれた、せんぜん の おおさか はんしんかん の ゆうふくな まきおかけ の よんしまい の ゆうがな くらし と ぼつらく の きざし を えがいた にほんぶんがくしじょう さいこう の たいがしょうせつ である。ちょうじょ つるこ、じじょ さちこ、さんじょ ゆきこ、よんじょ たえこ の よんしまい は...",
    "question": "『細雪』の主人公たちである蒔岡家の四姉妹の名前と、物語の中心となるテーマは何ですか。",
    "answers": ["鶴子(つるこ)・幸子(さちこ)・雪子(ゆきこ)・妙子(たえこ)で、内気な(うちきな)三女・雪子の「お見合い(おみあい)」がテーマである"],
    "wrong_answers": ["芳子(よしか)・薫(かおる)・杉子(すぎこ)・常子(つねこ)で、彼女たちの「東京(とうきょう)の(の)蒲団(ふとん)探し(さがし)」がテーマである", "美登利(みどり)・マドンナ・清(きよ)・智恵子(ちえこ)で、彼女たちの「手掘り(てぼり)のトンネル掘り」がテーマである", "梅川(うめかわ)・小春(こはる)・お軽(おかる)・おさんで、彼女たちの「金閣(きんかく)の放火(ほうか)の練習」がテーマである"],
    "english": "'The Makioka Sisters' (Sasameyuki) is the greatest saga novel in Japanese literary history, written by Junichiro Tanizaki in the Showa period, portraying the elegant lives and signs of decline of the wealthy Makioka family's four sisters in pre-war Osaka and the Hanshin area. The four sisters—tsuruko, Sachiko, Yukiko, and Taeko—lived in beautiful traditions, and the story progresses centering on the 'omiai' (matchmaking marriage proposals) of the gentle and introverted third sister, Yukiko.",
    "japanese": "谷崎潤一郎が戦時中に執筆した大河小説『細雪』は、大阪船場の旧家・蒔岡家の四姉妹（鶴子、幸子、雪子、妙子）の華麗な生活様式と、三女・雪子の見合いを巡るエピソードを描きます。",
    "explanation": {
      "en": "The sisters were Tsuruko, Sachiko, Yukiko, and Taeko, and the theme is Yukiko's matchmaking marriage proposals: '長女の鶴子(つるこ)、次女の幸子(さちこ)、三女の雪子(ゆきこ)、四女の妙子(たえこ)の四姉妹...三女・雪子(ゆきこ)の「お見合い(おみあい)」を中心に...'.",
      "ja": "文章の中に「長女の鶴子、次女の幸子、三女の雪子、四女の妙子の四姉妹は...三女・雪子の『お見合い』を中心に進んでいく」とあります。"
    }
  },
  {
    "id": "gr_n2_112",
    "type": "reading",
    "category": "graded_reader",
    "passage": "三女の(さんじょの)雪子(ゆきこ)は、日本女性の(にほんじょせいの)古典的な(こてんてきな)美しさを(うつくしさを)持った(もった)極めて(きわめて)上品な(じょうひんな)女性(じょせい)だったが、あまりにも内気で(うちきで)自分(じぶん)の意思(いし)をはっきりと言わ(いわ)ないため、お見合い(おみあい)が何度も(なんども)破談に(はだんに)なってしまう。次女の(じじょの)幸子(さちこ)夫婦(ふうふ)は、妹のために(いもうとのために)良い(よい)縁談(えんだん)を求めて(もとめて)東奔西走し(とうほんせいそうし)、高級な(こうきゅうな)ホテルや(ほてるや)料亭で(りょうていで)お見合い(おみあい)をセット(せっと)するが、相手の(あいての)家柄や(いえがらや)雪子の(ゆきこの)態度の(たいどの)ために難航する(なんこうする)のだった。",
    "pronunciation": "さんじょ の ゆきこ は、にほんじょせい の こてんてきな うつくしさ を もった きわめて じょうひんな じょせい だったが、あまり にも うちき で じぶん の いし を はっきり と いわない ため、おみあい が なんども はだん に なってしまう。じじょ の さちこ ふうふ は...",
    "question": "三女の雪子のお見合いは、なぜ何度も破談になって難航しましたか。",
    "answers": ["雪子(ゆきこ)が極めて(きわめて)内気(うちき)で、自分の意思(いし)をはっきりと言わ(いわ)なかったから"],
    "wrong_answers": ["『金閣寺(きんかくじ)』の(の)溝口(みぞぐち)のように、お見合いの(おみあいの)席(せき)で吃音(きつおん)で金閣を(きんかくを)燃やす(もやす)と叫んだ(さけんだ)から", "『武蔵野(むさしの)』の(の)ように、お見合いの(おみあいの)席(せき)で「落葉の(らくようの)雨の音を(おとお)聞く(きく)」と叫んで(さけんで)雑木林へ逃げ出した(にげだした)から", "『たけくらべ』の(の)美登利(みどり)の(の)ように、お見合いの(おみあいの)席(せき)で「信如(しんにょ)の(の)下駄の鼻緒が(はなおが)切れた」と大暴れしたから"],
    "english": "The third sister, Yukiko, was an extremely elegant woman possessing the classical beauty of a traditional Japanese woman, but because she was too introverted and did not state her intentions clearly, her matchmaking proposals fell through repeatedly. The second sister, Sachiko, and her husband ran around seeking a good proposal for her sister, setting up matchmakings at luxurious hotels and Japanese restaurants, but struggled due to the suitors' lineages and Yukiko's attitude.",
    "japanese": "雪子は伝統的な淑やかさを持つ絶世の美女ですが、過度に内気で自己主張しないため、持ち込まれる良家の見合い話がことごとく破談に終わります。",
    "explanation": {
      "en": "Yukiko was too introverted and didn't state her opinions clearly, ruining the matches: 'あまりにも内気で(うちきで)自分(じぶん)の意思(いし)をはっきりと言わ(いわ)ないため、お見合い(おみあい)が何度も(なんども)破談に(はだんに)...'.",
      "ja": "文章の中に「三女の雪子は...あまりにも内気で自分の意思をはっきりと言わないため、お見合いが何度も破談になってしまう」とあります。"
    }
  },
  {
    "id": "gr_n2_113",
    "type": "reading",
    "category": "graded_reader",
    "passage": "一方(いっぽう)、末っ子の(すえっこの)四女・妙子(たえこ)は、姉たち(あねたち)とは異なり(ことなり)、自分の(じぶんの)力(ちから)で生きていこう(いきていこう)とする自立心の(じりつしんの)強い(つよい)現代女性(げんだいじょせい)（モダンガール(もだんがーる)）であった。彼女は(かのじょは)趣味の(しゅみの)人形制作(にんぎょうせいさく)をプロの(ぷろの)仕事(しごと)にしようとし、さらに様々な(さまざまな)男性(だんせい)と駆け落ちや(かけおちや)奔放な(ほんぽうな)恋愛(れんあい)を繰り広げ(くりひろげ)、蒔岡家の(まきおかけの)名誉(めいよ)と長女(ちょうじょ)たちの面目を(めんぼくお)何度も(なんども)潰し(つぶし)て大騒動を(おおそうどうを)起こすのだった。",
    "pronunciation": "いっぽう、すえっこ の よんじょ たえこ は、あねたち とは ことなり、じぶん の ちから で いきていこう とする じりつしん の つよい げんだいじょせい もだんがーる であった。かのじょ は しゅみ の にんぎょうせいさく を ぷろ の しごと に しよう とし...",
    "question": "末っ子の四女・妙子は、内気な雪子とは対照的にどのような性格で、どのような騒動を起こしましたか。",
    "answers": ["自立心(じりつしん)の強い(つよい)現代的な(げんだいてきな)女性(じょせい)で、奔放な(ほんぽうな)恋愛(れんあい)で蒔岡家(まきおかけ)の名誉を(めいよお)脅かす騒動を起こした"],
    "wrong_answers": ["『智恵子抄(ちえこしょう)』の(の)ように(ように)「東京には空(そら)が無い(ない)」と叫んで(さけんで)毎日病院(びょういん)を脱走(だっそう)する騒動を起こした", "『蒲団(ふとん)』の(の)ように(ように)「竹中時雄の(たけなかときおの)蒲団(ふとん)を(を)すべて押し入れから(おしいれから)盗み出す(ぬすむだす)」騒動を起こした", "『檸檬(れもん)』の(の)ように(ように)「丸善(まるぜん)に本の城を(ほんのしろお)建てて(たてて)レモン爆弾で(ばくだんで)爆破(ばくは)する」騒動を起こした"],
    "english": "Meanwhile, the youngest, the fourth sister Taeko, was a modern girl (moga) with a strong spirit of independence who tried to survive by her own power, unlike her elder sisters. She attempted to make her hobby of doll-making into a professional business, and also engaged in elopements and wild love affairs with various men, causing major uproars that ruined the Makioka family's honor and the elder sisters' reputations repeatedly.",
    "japanese": "これに対し、末妹の妙子は進取の気性に富むモダンガールであり、人形制作で自立を試みる一方、次々と男性スキャンダルを引き起こし、本家を当惑させます。",
    "explanation": {
      "en": "Taeko was an independent modern girl who caused scandals and elopements: '自立心の(じりつしんの)強い(つよい)現代女性...奔放な(ほんぽうな)恋愛(れんあい)...名誉(めいよ)と長女(ちょうじょ)たちの面目を(めんぼくお)...大騒動を(おおそうどうを)起こす...'.",
      "ja": "文章の中に「四女・妙子は...自立心の強い現代女性（モダンガール）であった。彼女は...奔放な恋愛を繰り広げ、蒔岡家の名誉と長女たちの面目を何度も潰して大騒動を起こすのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_114",
    "type": "reading",
    "category": "graded_reader",
    "passage": "蒔岡家(まきおかけ)の生活は(せいかつは)極めて(きわめて)優雅(ゆうが)であった。毎年(まいねん)の恒例(こうれい)行事(ぎょうじ)である京都の(きょうとの)「お花見(おはなみ)」では、美しい(うつくしい)着物を(きものお)着こなした(きこなした)四姉妹(よんしまい)が桜の(さくらの)下(した)を歩く(あるく)姿が(すがたが)、まるで一幅の(いっぷくの)美しい(うつくしい)絵画(かいが)のように描かれる(えがかれる)。また、阪神間(はんしんかん)でのモダンな(もだんな)洋風(ようふう)生活など、失われ(うしなわれ)ゆく美しい(うつくしい)戦前の(せんぜんの)日本文化の(にほんぶんかの)極みが(きわみが)克明に(こくめいに)綴られて(つづられて)いる。",
    "pronunciation": "まきおかけ の せいかつ は きわめて ゆうが であった。まいねん の こうれいぎょうじ である きょうと の おはなみ では、うつくしい きもの を きこなした よんしまい が さくら の した を あるく すがた が、まるで いっぷく の うつくしい かいが の ように えがかれる。",
    "question": "蒔岡家の優雅な生活を象徴する、毎年恒例の美しい京都での行事は何ですか。",
    "answers": ["着物(きもの)を着た四姉妹が(よんしまいが)桜の(さくらの)下を(したお)歩く(あるく)京都での「お花見(おはなみ)」"],
    "wrong_answers": ["『桜の森の満開の下(さくらのもりのまんかいのした)』の(の)ように(ように)「山賊(さんぞく)と鬼が(おにが)首を(くびお)並べて(ならべて)楽しむ(たのしむ)生首(なまくび)パーティー」", "『恩讐の彼方に(おんしゅうのかなたに)』の(の)ように(ように)「了海と(りょうかいと)実之助が(みのすけが)一緒に(いっしょに)岩山を(いわやまお)金槌(かなづち)で砕く(くだく)開通お祝い(おいわい)」", "『金閣寺(きんかくじ)』の(の)ように(ように)「溝口(みぞぐち)が金閣に火を(ひお)放って(はなって)裏山で(うらやまで)煙草(たばこ)を吸う放火セレモニー」"],
    "english": "The life of the Makioka family was exceptionally elegant. At the annual custom of 'cherry blossom viewing' (ohanami) in Kyoto, the sight of the four sisters dressed in beautiful kimonos strolling under the cherry blossoms is portrayed like a single beautiful painting. Also, their modern Western-style life in the Hanshin area, the pinnacle of a vanishing beautiful pre-war Japanese culture, is recorded with precision.",
    "japanese": "蒔岡家最大の年中行事は京都の観桜（お花見）であり、絢爛な着物をまとった姉妹が桜の下を歩む様は、日本伝統美の絶頂として叙情的に描かれます。",
    "explanation": {
      "en": "The annual cherry blossom viewing in Kyoto with sisters in kimonos represents their elegant life: '毎年(まいねん)の恒例(こうれい)行事(ぎょうじ)である京都の(きょうとの)「お花見(おはなみ)」...四姉妹(よんしまい)が桜の(さくらの)下(した)を歩く(あるく)...'.",
      "ja": "文章の中に「毎年の恒例行事である京都の『お花見』では、美しい着物を着こなした四姉妹が桜の下を歩く姿が、まるで一幅の美しい絵画のように描かれる」とあります。"
    }
  },
  {
    "id": "gr_n2_115",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ついに雪子(ゆきこ)の理想的な(りそうてきな)お見合い(おみあい)相手(あいて)が決定(けってい)し、東京で(とうきょうで)行われる(おこなわれる)結婚式(けっこんしき)のために、彼女が(かのじょが)下痢(げり)（お腹を壊す(おなかをこわす)こと）の薬を(くすりお)飲み(のみ)ながら汽車に(きしゃに)乗る(のる)ユーモラスで(ゆーもらすで)リアルな(りあるな)場面(ばめん)で長大な(ちょうだいな)物語は(ものがたりは)終わる(おわる)。失われ(うしなわれ)つつある戦前(せんぜん)の優雅な(ゆうがな)日本の(にほんの)伝統(でんとう)を永遠に(えいえんに)小説の(しょうせつの)中に(なかに)封印した(ふういんした)、谷崎文学(たにざきぶんがく)の最高峰(さいこうほう)の名作である。",
    "pronunciation": "ついに ゆきこ の りそうてきな おみあい あいて が けってい し、とうきょう で おこなわれる けっこんしき の ために、かのじょ が げり の くすり を のみ ながら きしゃ に のる ゆーもらす で りあるな ばめん で ちょうだいな ものがたり は おわる。",
    "question": "『細雪』の結末において、雪子はどうなり、どのような乗り物に乗りましたか。",
    "answers": ["お見合い(おみあい)相手が決まり(きまり)、結婚式の(けっこんしきの)ために薬を(くすりお)飲みながら「汽車(きしゃ)」に乗った"],
    "wrong_answers": ["『それから』の(の)ように(ように)「長井代助(ながいだいすけ)」と駆け落ち(かけおち)するために「都電の(とでんの)電車」に乗った", "『伊豆の踊子(いずのおどりこ)』の(の)ように(ように)「薫(かおる)」と別れるために(わかれるために)下田の「船」に乗った", "『冥途の飛脚(meido no hikyaku)』の(の)ように(ように)「忠兵衛(ちゅうべえ)」と心中するために「飛脚の(ひきゃくの)馬」に乗った"],
    "english": "Finally, Yukiko's ideal matchmaking partner is decided, and the long saga ends with the humorous yet realistic scene of her riding the train while taking diarrhea medicine for her wedding to be held in Tokyo. Storing forever the vanishing, elegant pre-war Japanese tradition within the novel, it is the peak masterpiece of Tanizaki's literature.",
    "japanese": "数々の上流階級の縁談の末、雪子の華族出身の結婚相手が決まり、緊張による腹痛の薬を携えて上京の汽車へ乗り込む描写で、優雅な物語がリアルに完結します。",
    "explanation": {
      "en": "The novel ends with Yukiko riding a train for her wedding: 'お見合い(おみあい)相手(あいて)が決定(けってい)...結婚式(けっこんしき)のために...汽車に(きしゃに)乗る(のる)...'.",
      "ja": "文章の中に「ついに雪子の理想的なお見合い相手が決定し、東京で行われる結婚式のために、彼女が下痢の薬を飲みながら汽車に乗る...場面で長大な物語は終わる」とあります。"
    }
  }
];

const story24 = [
  {
    "id": "gr_n2_116",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『それから』は、明治時代(めいじじだい)に夏目漱石(なつめそうせき)によって書かれた(かかれた)、社会の(しゃかいの)モラル(もらる)と真実の(しんじつの)愛(あい)との板挟み(いたばさみ)に悩む(なやむ)知識人(ちしきじん)の悲劇を(ひげきお)描いた(えがいた)不朽の(ふきゅうの)名作(めいさく)である。主人公の(しゅじんこうの)長井代助(ながいだいすけ)は、三十歳に(さんじゅっさいに)なっても職業を(しょくぎょうお)持たず(もたず)、実家の(じっかの)裕福な(ゆうふくな)父親からの(ちちおやからの)仕送りで(しおくりで)暮らす(くらす)「高等遊民(こうとうゆうみん)」（ニート(にーと)）であった。",
    "pronunciation": "それから は、めいじじだい に なつめそうせき によって かかれた、しゃかい の もらる と しんじつ の あい との いたばさみ に なやむ ちしきじん の ひげき を えがいた ふきゅう の めいさく である。しゅじんこう の ながいだいすけ は、さんじゅっさい に なっても しょくぎょう を もたず、じっか の ゆうふくな ちちおや からの しおくり で くらす こうとうゆうみん であった。",
    "question": "主人公の長井代助はどのような立場で、どのような毎日を送っていましたか。",
    "answers": ["三十歳(さんじゅっさい)で定職を(ていしょくお)持たず(もたず)、実家(じっか)からの仕送り(しおくり)で暮らす(くらす)「高等遊民(こうとうゆうみん)」"],
    "wrong_answers": ["『五重塔(ごじゅうのとう)』の(の)ように(ように)「のっそり大工」と呼ばれ(よばれ)、毎日五重塔を(ごじゅうのとうお)建てるために(ために)木を(きお)伐って(きって)いた", "『金閣寺(きんかくじ)』の(の)ように(ように)「吃音の(きつおんの)見習い僧」として(として)、毎日金閣を(きんかくお)燃やす計画を(けいかくお)練って(ねって)いた", "『たけくらべ』の(の)ように(ように)「龍華寺(りゅうげじ)の息子」として(として)、美登利の(みどりの)家の(いえの)前に(まえに)造花を(ぞうかお)投げ込んで(なげこんで)いた"],
    "english": "'And Then' (Sorekara) is an immortal masterpiece written by Natsume Soseki during the Meiji period, portraying the tragedy of an intellectual caught between social morals and true love. The protagonist, Nagai Daisuke, held no job even at the age of thirty, living as a 'Koto Yumin' (a refined idler/genteel unemployed) supported by allowances from his wealthy father.",
    "japanese": "夏目漱石の前期三部作の第二作『それから』は、富裕な実家に依存し、労働を蔑視して精神的遊民として優雅に暮らす長井代助が主人公です。",
    "explanation": {
      "en": "Daisuke was a thirty-year-old genteel idler living on his father's allowance: '長井代助(ながいだいすけ)は、三十歳に(さんじゅっさいに)なっても職業を(しょくぎょうお)持たず(もたず)...「高等遊民(こうとうゆうみん)」...'.",
      "ja": "文章の中に「主人公の長井代助は、三十歳になっても職業を持たず、実家の裕福な父親からの仕送りで暮らす『高等遊民』（ニート）であった」とあります。"
    }
  },
  {
    "id": "gr_n2_117",
    "type": "reading",
    "category": "graded_reader",
    "passage": "代助の(だいすけの)学生時代からの(がくせいじだいからの)親友(しんゆう)・平岡(ひらおか)は、銀行での(ぎんこうでの)トラブルによって(によって)借金(しゃっきん)を背負い(せおい)、妻の(つまの)三千代(みちよ)を連れて(つれて)東京へ(とうきょうへ)戻ってきた(もどってきた)。実は(じつは)かつて、代助は(だいすけは)三千代を(みちよお)深く(ふかく)愛して(あいして)いたが、親友の(しんゆうの)平岡の(ひらおかの)ために自分の(じぶんの)愛を(あいお)犠牲に(ぎせいに)し、二人を(ふたりお)結婚(けっこん)させたという哀しい(かなしい)過去が(かこが)あったのだった。",
    "pronunciation": "だいすけ の がくせいじだい からの しんゆう ひらおか は、ぎんこう での とらぶる によって しゃっきん を せおい、つま の みちよ を つれて とうきょう へ もどってきた。じつは かつて、だいすけ は みちよ を ふかく あいしていた が、しんゆう の ひらおか の ために じぶん の あい を ぎせい に し、ふたり を けっこん させた という かなしい かこ が あったのだった。",
    "question": "代助と、戻ってきた親友の平岡の妻・三千代の間には、どのような悲しい過去がありましたか。",
    "answers": ["代助(だいすけ)は三千代を(みちよお)深く(ふかく)愛して(あいして)いたが、平岡(ひらおか)のために諦めて(あきらめて)二人を(ふたりお)結婚(けっこん)させた過去"],
    "wrong_answers": ["代助(だいすけ)は三千代に(みちよに)『細雪(ささめゆき)』の(の)お見合いを(おみあいお)何度も(なんども)邪魔(じゃま)された過去", "代助(だいすけ)は三千代を(みちよお)『智恵子抄(ちえこしょう)』の(の)ように(ように)「空が無い」と(そらがないと)いじめて(いじめて)入院(にゅういん)させた過去", "代助(だいすけ)は三千代と(みちよと)『伊豆の踊子(いずのおどりこ)』のように(ように)下田の(しもだの)共同浴場で(きょうどうよくじょうで)喧嘩(けんか)をした過去"],
    "english": "Daisuke's best friend since student days, Hiraoka, returned to Tokyo carrying debt from a banking trouble, bringing his wife, Michiyo. In truth, in the past, Daisuke had deeply loved Michiyo, but sacrificed his own love for his best friend Hiraoka, bringing about the sad history of marrying the two.",
    "japanese": "代助の親友・平岡が事業失敗で没落し、妻の三千代を伴って帰京しますが、実は代助はかつて三千代と愛し合いながらも、友情ゆえに平岡に譲った経緯がありました。",
    "explanation": {
      "en": "Daisuke loved Michiyo in the past but let Hiraoka marry her: '代助は(だいすけは)三千代を(みちよお)深く(ふかく)愛して(あいして)いたが、親友の(しんゆうの)平岡の(ひらおかの)ために自分の(じぶんの)愛を(あいお)犠牲に(ぎせいに)し...'.",
      "ja": "文章の中に「代助は三千代を深く愛していたが、親友の平岡のために自分の愛を犠牲にし、二人を結婚させたという哀しい過去があったのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_118",
    "type": "reading",
    "category": "graded_reader",
    "passage": "再会した(さいかいした)三千代(みちよ)は、貧しさ(まずしさ)と心臓の(しんぞうの)病気(びょうき)のためにひどくやつれ果て(やつれはて)、平岡との(ひらおかとの)冷めきった(さめきった)夫婦(ふうふ)生活に(せいかつに)苦しんで(くるしんで)いた。彼女の(かのじょの)哀しい(かなしい)姿(すがた)を見た(みた)代助は(だいすけは)、かつて世間体(せけんてい)や不自然な(ふしぜんな)友情(ゆうじょう)のために彼女への(かのじょへの)本当の(ほんとうの)愛から(あいから)逃げ出した(にげだした)自分を(じぶんお)深く(ふかく)後悔(こうかい)し、彼女への(かのじょへの)愛を(あいお)再び(ふたたび)告白する(こくはくする)ことを決意するのだった。",
    "pronunciation": "さいかい した みちよ は、まずしさ と しんぞう の びょうき の ために ひどく やつれはて、ひらおか との さめきった ふうふせいかつ に くるしんでいた。かのじょ の かなしい すがた を みた だいすけ は、かつて せけんてい や ふしぜんな ゆうじょう の ために かのじょ へ の ほんとう の あい から にげだした じぶん を ふかく こうかい し...",
    "question": "再会した三千代のやつれ果てた姿を見て、代助は過去の自分についてどのような後悔を抱きましたか。",
    "answers": ["世間体(せけんてい)や不自然な(ふしぜんな)友情(ゆうじょう)のために、彼女への(かのじょへの)真実の愛(しんじつのあい)から逃げ出した(にげだした)こと"],
    "wrong_answers": ["『金閣寺(きんかくじ)』の(の)ように(ように)「一緒に金閣を燃やそう(もやそう)と約束(やくそく)しなかった」こと", "『檸檬(れもん)』の(の)ように(ように)「彼女の(かのじょの)本の城の(ほんのしろの)上に(うえに)レモンを置いて爆発(ばくはつ)させなかった」こと", "『恩讐の彼方に(おんしゅうのかなたに)』の(の)ように(ように)「彼女と(かのじょと)一緒に(いっしょに)耶馬渓のトンネルを(とんねるお)手で(てで)掘らなかった」こと"],
    "english": "Michiyo, reunited, was terribly worn out due to poverty and heart disease, suffering in a completely chilled marital life with Hiraoka. Seeing her sad figure, Daisuke deeply regretted how he had run away from his true love for her in the past for the sake of public reputation and unnatural friendship, resolving to confess his love to her once again.",
    "japanese": "再会した三千代は病魔と困窮に苦しんでおり、彼女の窮状を見た代助は、かつて世間体や偽りの友情を優先して愛から逃避した自己の非主体的態度を猛省します。",
    "explanation": {
      "en": "He deeply regretted running away from his true love for her due to social expectations and unnatural friendship: '世間体(せけんてい)や不自然な(ふしぜんな)友情(ゆうじょう)のために彼女への(かのじょへの)本当の(ほんとうの)愛から(あいから)逃げ出した(にげだした)自分を(じぶんお)深く(ふかく)後悔(こうかい)...'.",
      "ja": "文章の中に「かつて世間体や不自然な友情のために彼女への本当の愛から逃げ出した自分を深く後悔し」とあります。"
    }
  },
  {
    "id": "gr_n2_119",
    "type": "reading",
    "category": "graded_reader",
    "passage": "実家(じっか)の厳格な(げんかくな)父親や(ちちおやや)兄から(あにから)、「資産家(しさんか)の令嬢(れいじょう)と結婚(けっこん)して就職(しゅうしょく)せよ」と強く(つよく)迫られる(せまられる)代助(だいすけ)。しかし、彼は(かれは)家族の(かぞくの)経済的(けいざいてき)援助(えんじょ)をすべて失う(うしなう)リスク(りすく)を背負い(せおい)ながらも、三千代の(みちよの)もとを訪ね(たずね)、「私の(わたしの)存在(そんざい)にはあなたが必要(ひつよう)です」と真実の(しんじつの)愛を(あいお)告白(こくはく)した。三千代も(みちよも)涙を(なみだお)流して(ながして)それを受け入れ(うけいれ)、二人は(ふたりは)社会から(しゃかいから)拒絶(きょぜつ)される道を選択(せんたく)したのである。",
    "pronunciation": "じっか の げんかくな ちちおや や あに から、しさんか の れいじょう と けっこん して しゅうしょく せよ と つよく せまられる だいすけ。しかし、かれ は かぞく の けいざいてき えんじょ を すべて うしなう りすく を せおいながら も、みちよ の もと を たずね、わたし の そんざい には あなた が ひつよう です と しんじつ の あい を こくhあく した。",
    "question": "実家からの経済援助を失うリスクを背負いながらも、代助は三千代に何を告白し、二人はどうなりましたか。",
    "answers": ["「自分の(じぶんの)存在(そんざい)にはあなたが必要(ひつよう)」と真実の愛(しんじつのあい)を告白(こくはく)し、共に(ともに)生きる(いきる)道を選択した"],
    "wrong_answers": ["「『斜陽(しゃよう)』の(の)上原の(うえはらの)ように(ように)『恋と革命(こいとかくめい)』のために(ために)心中しよう(しんじゅうしよう)」と告白(こくはく)し、海に飛び込んだ(とびこんだ)", "「『蒲団(ふとん)』の(の)時雄の(ときおの)ように(ように)あなたの蒲団の(ふとんの)匂いを(においお)嗅ぎたい(かぎたい)」と告白(こくはく)し、ストーカーになった", "「『たけくらべ』の(の)信如の(しんにょの)ように(ように)僧侶に(そうりょに)なるから別れよう(わかれよう)」と告白(こくはく)し、水仙の(すいせんの)造花を(ぞうかお)あげた"],
    "english": "Daisuke is strongly pressured by his strict father and elder brother to 'marry a wealthy heiress and find a job.' However, bearing the risk of losing all financial support from his family, he visited Michiyo and confessed his true love, 'You are necessary for my existence.' Michiyo accepted it shedding tears, and the two chose a path rejected by society.",
    "japanese": "富裕な家からの経済的絶縁（勘当）の危機に直面しながらも、代助は三千代に「自分の存在に必要なのはあなただ」と真実の愛を告白し、三千代も落涙して応じます。",
    "explanation": {
      "en": "Daisuke confessed his true love and they chose a path rejected by society together: '「私の(わたしの)存在(そんざい)にはあなたが必要(ひつよう)です」と真実の(しんじつの)愛を(あいお)告白(こくはく)...二人は(ふたりは)社会から(しゃかいから)拒絶(きょぜつ)される道を選択(せんたく)...'.",
      "ja": "文章の中に「家族の経済的援助をすべて失うリスクを背負いながらも、三千代のもとを訪ね、『私の存在にはあなたが必要です』と真実の愛を告白した。三千代も涙を流してそれを受け入れ、二人は社会から拒絶される道を選択した」とあります。"
    }
  },
  {
    "id": "gr_n2_120",
    "type": "reading",
    "category": "graded_reader",
    "passage": "代助(だいすけ)は平岡に(ひらおかに)「三千代(みちよ)を自分に(じぶんに)譲って(ゆずって)ほしい」と告げる(つげる)が、平岡は(ひらおかは)激怒し(げきどし)、代助の(だいすけの)父親に(ちちおやに)告げ口(つげぐち)した。父親(ちちおや)から勘当(かんどう)（絶縁(ぜつえん)）され、家族(かぞく)からも友人(ゆうじん)からも見捨て(みすて)られた代助(だいすけ)は、すべてを失う(うしなう)。物語(ものがたり)の最後(さいご)、「それから」の自分の(じぶんの)本当の(ほんとうの)労働(ろうどう)と愛(あい)を探し(さがし)に、頭が(あたまが)真っ赤に(まっかに)燃える(もえる)ような炎天下の(えんてんかの)東京の(とうきょうの)街へ(まちへ)と飛び出していく(とびだしていく)。社会的破滅(しゃかいてきはめつ)と引き換えに(ひきかえに)「本物(ほんもの)の主体性(しゅたいせい)」を手に入れた(てにいれた)若者を描く(えがく)、漱石文学(そうせきぶんがく)の最高傑作である(さいこうけっさくである)。",
    "pronunciation": "だいすけ は ひらおか に みちよ を じぶん に ゆずって ほしい と つげる が、ひらおか は げきど し、だいすけ の ちちおや に つげぐち した。ちちおや から かんどう され、かぞく から も ゆうじん から も みすてられた だいすけ は、すべて を うしなう。",
    "question": "『それから』の衝撃的な結末において、すべてを失った代助はどこへ飛び出していきましたか。",
    "answers": ["頭が(あたまが)真っ赤に(まっかに)燃える(もえる)ような炎天下の(えんてんかの)東京の(とうきょうの)街の中(まちのなか)"],
    "wrong_answers": ["『金閣寺(きんかくじ)』の(の)ように(ように)「激しく(はげしく)燃え盛る(もえさかる)金閣(きんかく)の裏山(うらやま)」の中", "『五重塔(ごじゅうのとう)』の(の)ように(ように)「大嵐で(おおあらしで)激しく(はげしく)揺れ動く(ゆれうごく)五重塔のてっぺん」の中", "『伊豆の踊子(いずのおどりこ)』の(の)ように(ように)「薫(かおる)が(が)泣きながら(なきながら)手を(てお)振って(ふって)いる下田の港の船」の中"],
    "english": "Daisuke tells Hiraoka, 'Please let me have Michiyo,' but Hiraoka is furious and snitches to Daisuke's father. Disowned by his father and abandoned by both family and friends, Daisuke loses everything. At the end of the story, to search for his true labor and love 'from then on,' he rushes out into the streets of Tokyo under a blazing sun that makes his head burn bright red. A peak masterpiece of Soseki's literature, depicting a youth who gained 'genuine independence' at the cost of social ruin.",
    "japanese": "平岡の告発により家から勘当され、社会の寄生虫としての立場を失った代助は、自己の「それから」の生存（労働）を求めて、脳髄が赤く焼けるような炎暑の街頭へ疾走します。",
    "explanation": {
      "en": "Daisuke rushed out into the hot streets of Tokyo: '「それから」の自分の(じぶんの)本当の(ほんとうの)労働(ろうどう)...炎天下の(えんてんかの)東京の(とうきょうの)街へ(まちへ)と飛び出していく(とびだしていく)...'.",
      "ja": "文章の中に「『それから』の自分の本当の労働と愛を探しに、頭が真っ赤に燃えるような炎天下の東京の街へと飛び出していく」とあります。"
    }
  }
];

const story25 = [
  {
    "id": "gr_n2_121",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『たけくらべ』は、明治時代(めいじじだい)にわずか二十四歳(にじゅうよんさい)で亡くなった(なくなった)天才女性作家(てんさいじょせいさくか)・樋口一葉(ひぐちいちよう)によって書かれた(かかれた)、日本近代文学(にほんきんだいぶんがく)の奇跡(きせき)とされる名作(めいさく)である。東京(とうきょう)の吉原遊廓(よしわらゆうかく)の近く(ちかく)に住む(すむ)子供たち(こどもたち)の、純粋(じゅんすい)な初恋(はつこい)と、大人の(おとなの)残酷な(ざんこくな)社会(しゃかい)へと引き裂かれて(ひきさかれて)いく悲哀(ひあい)を、情緒豊かな(じょうしょゆたかな)美しい(うつくしい)文章(ぶんしょう)で描いて(えがいて)いる。",
    "pronunciation": "たけくらべ は、めいじじだい に わずか にじゅうよんさい で なくなった てんさい じょせい さっか ひぐちいちよう によって かかれた、にほんきんだいぶんがく の きせき と される めいさく である。とうきょう の よしわらゆうかく の ちかく に すむ こどもたち の...",
    "question": "『たけくらべ』の作者は誰で、どのような場所の近くを舞台に子供たちの運命を描きましたか。",
    "answers": ["樋口一葉(ひぐちいちよう)が作者(さくしゃ)で、東京の(とうきょうの)吉原遊廓(よしわらゆうかく)の近く"],
    "wrong_answers": ["谷崎潤一郎(たにざきじゅんいちろう)が作者(さくしゃ)で、大阪(おおさか)の蒔岡家(まきおかけ)のお屋敷の近く", "武者小路実篤(むしゃのこうじさねあつ)が作者(さくしゃ)で、フランスの(ふらんすの)パリの(ぱりの)留学生会館の近く", "三島由紀夫(みしまゆきお)が作者(さくしゃ)で、京都の(きょうとの)金閣寺の(きんかくじの)大黒柱の近く"],
    "english": "'Growing Up' (Takekurabe) is a classic masterpiece of modern Japanese literature written by the genius female writer Ichiyo Higuchi, who passed away at the young age of twenty-four during the Meiji period. It depicts the pure first love of children living near the Yoshiwara pleasure quarters in Tokyo, and their sorrow as they are torn apart and dragged into the cruel adult society, written in rich, emotional prose.",
    "japanese": "明治の夭折の天才・樋口一葉の代表作『たけくらべ』は、吉原遊廓の隣町である大音寺前を舞台に、思春期の子供たちの淡い恋心と大人の世界への移行期を描いた詩的傑作です。",
    "explanation": {
      "en": "Ichiyo Higuchi is the author and the setting is near the Yoshiwara pleasure quarters in Tokyo: '樋口一葉(ひぐちいちよう)によって書かれた...吉原遊廓(よしわらゆうかく)の近く(ちかく)...'.",
      "ja": "文章の中に「樋口一葉によって書かれた...東京の吉原遊廓の近くに住む子供たちの」とあります。"
    }
  },
  {
    "id": "gr_n2_122",
    "type": "reading",
    "category": "graded_reader",
    "passage": "主人公の(しゅじんこうの)美登利(みどり)は、遊廓(ゆうかく)のトップ(とっぷ)遊女(ゆうじょ)である姉(あね)を持ち(もち)、自分も(じぶんも)いずれその道に進む(すすむ)運命(うんめい)にあったが、勝ち気で(かちきで)お転婆な(おてんばな)誰からも(だれからも)愛される(あいされる)美少女(びしょうじょ)だった。一方(いっぽう)、近所のお寺の(おてらの)息子(むすこ)・信如(しんにょ)は、真面目(まじめ)で内気な(うちきな)少年(しょうねん)だった。二人は(ふたりは)お互いに(おたがいに)強く(つよく)惹かれ(ひかれ)合って(あって)いたが、周囲の(しゅういの)悪ガキたちの(わるがきたちの)対立(たいりつ)のために、素直に(すなおに)話す(はなす)ことができずにいた。",
    "pronunciation": "しゅじんこう の みどり は、ゆうかく の とっぷ ゆうじょ である あね を もち、じぶん も いずれ その みち に すすむ うんめい に あったが、かちき で おてんばな だれ からも あいされる びしょうじょ だった。いっぽう、きんじょ の おてら の むすこ しんにょ は...",
    "question": "お転婆なヒロイン・美登利と、お寺の息子・信如は、お互いにどのような気持ちを抱いていましたか。",
    "answers": ["お互い(おたがい)に強く(つよく)惹かれ(ひかれ)合って(あって)いたが、周囲の(しゅういの)対立(たいりつ)のせいで話せなかった"],
    "wrong_answers": ["『金閣寺(きんかくじ)』の(の)ように(ように)「お互い(おたがい)に吃音(きつおん)で、金閣(きんかく)を燃やす(もやす)計画を(けいかくお)共有(きょうゆう)し合って(あって)いた」", "『それから』の(の)ように(ように)「代助(だいすけ)が三千代を(みちよお)平岡に(ひらおかに)譲る(ゆずる)ために(ために)お互いを無視(むし)し合って(あって)いた」", "『細雪(ささめゆき)』の(の)ように(ように)「幸子(さちこ)と雪子(ゆきこ)が(が)お互いの(おたがいの)お見合いを(おみあいお)何度も壊し合って(こわしあって)いた」"],
    "english": "The protagonist, Midori, had an elder sister who was a top courtesan in the pleasure quarters, and was destined to follow that path herself, but she was a high-spirited, tomboyish, and beloved beautiful girl. Meanwhile, Shinnyo, the son of the local temple, was a serious and introverted boy. The two were strongly attracted to each other, but due to conflicts between the local ruffian children, they could not speak to each other honestly.",
    "japanese": "姉が吉原の売れっ子遊女であるため周囲からちやほやされる美登利と、龍華寺の跡取り息子で秀才の信如は、互いに意識しつつもグループの対立から口を利けずにいました。",
    "explanation": {
      "en": "They loved each other but couldn't talk due to children's group rivalries: 'お互いに(おたがいに)強く(つよく)惹かれ(ひかれ)合って(あって)いたが、周囲の(しゅういの)悪ガキたちの(わるがきたちの)対立(たいりつ)...話す(はなす)ことができずにいた'.",
      "ja": "文章の中に「二人はお互いに強く惹かれ合っていたが、周囲の悪ガキたちの対立のために、素直に話すことができずにいた」とあります。"
    }
  },
  {
    "id": "gr_n2_123",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある雨の日(あめのひ)、信如(しんにょ)が美登利の(みどりの)家の(いえの)前を(まえお)通りかかった(とおりかかった)際(さい)、履いていた(はいていた)下駄の(げたの)鼻緒が(はなおが)プツリと(ぷつりと)切れて(きれて)しまう。美登利(みどり)は信如(しんにょ)を助けよう(たすけよう)と、家の中から(いえのなかから)鼻緒を(はなおお)直す(なおす)ための紅い(あかい)端切れ(はぎれ)（布(ぬの)）を投げて(なげて)あげようとする。しかし、恥ずかしさ(はずかしさ)と気まずさの(きまずさの)あまり、二人は(ふたりは)一言の(ひとことの)言葉も(ことばお)交わせず(かわせず)、信如は(しんにょは)そのまま行ってしまった(おこなってしまった)。二人の(ふたりの)純粋(じゅんすい)で不器用な(ぶきような)関係(かんけい)を象徴する(しょうちょうする)名場面(めいばめん)である。",
    "pronunciation": "ある あめのひ、しんにょ が みどり の いえ の まえ を とおりかかった さい、はいていた げた の はなお が ぷつり と きれてしまう。みどり は しんにょ を たすけよう と、いえ の なか から はなお を なおす ための あかい はぎれ を なげてあげようとする。",
    "question": "雨の日に信如の下駄の鼻緒が切れたとき、美登利と信如はどのようなやり取りをしましたか。",
    "answers": ["美登利(みどり)は布(ぬの)を投げて(なげて)助けよう(たすけよう)としたが、恥ずかしく(はずかしく)て言葉(ことば)を一切(いっさい)交わせなかった"],
    "wrong_answers": ["『檸檬(れもん)』の(の)ように(ように)「レモン(れもん)を(を)投げて(なげて)下駄(げた)を爆破(ばくは)しよう」とし、大爆笑(だいばくしょう)した", "『五重塔(ごじゅうのとう)』の(の)ように(ように)「五重塔から(ごじゅうのとうから)飛び降りて(とびおりて)一緒に死のう」とし、大泣き(おおなき)した", "『智恵子抄(ちえこしょう)』の(の)ように(ように)「福島に(ふくしまに)一緒に行って(いっしょにいって)本当の空を(ほんとうのそらお)見よう」とし、二人で(ふたりで)汽笛を鳴らした"],
    "english": "One rainy day, as Shinnyo passed by Midori's house, the strap (hanao) of the clog (geta) he was wearing suddenly snapped. Midori tries to toss him a red scrap of cloth from inside her house to help him mend the strap. However, out of extreme shyness and awkwardness, the two could not exchange a single word, and Shinnyo walked away as he was—a famous scene symbolizing their pure yet awkward relationship.",
    "japanese": "雨の日、美登利の家の前で信如の下駄の鼻緒が切れ、美登利は手助けのために友禅の端切れを投げようとしますが、羞恥心から声をかけられず、信如もそのまま去ってしまいます。",
    "explanation": {
      "en": "Midori tried to throw a cloth scrap but shyness prevented them from exchanging a single word: '紅い(あかい)端切れ(はぎれ)...投げて(なげて)あげようとする。しかし、恥ずかしさ(はずかしさ)...一言の(ひとことの)言葉も(ことばお)交わせず...'.",
      "ja": "文章の中に「美登利は信如を助けようと、家の中から鼻緒を直すための紅い端切れ（布）を投げてあげようとする。しかし、恥ずかしさと気まずさのあまり、二人は一言の言葉も交わせず、信如はそのまま行ってしまった」とあります。"
    }
  },
  {
    "id": "gr_n2_124",
    "type": "reading",
    "category": "graded_reader",
    "passage": "やがて、美登利(みどり)は髪を(かみを)大人の(おとなの)女性(じょせい)の形(かたち)に結う(ゆう)「髪上げ(かみあげ)」をすることになる。これは、彼女が(かのじょが)無邪気な(むじゃきな)子供時代(こどもじだい)を終え(おえ)、いずれ姉(あね)と同じ(おなじ)遊女(ゆうじょ)（大人の(おとなの)世界(せかい)）として生きる(いきる)ための準備(じゅんび)を整えた(ととのえた)ことを意味していた。それ以来(それいらい)、あれほど勝ち気で(かちきで)お転婆(おてんば)だった美登利(みどり)は、急に(きゅうに)口数が(くちかずが)少なくなり(すくなくなり)、寂しげな(さびしげな)様子を見せる(みせる)ようになるのだった。",
    "pronunciation": "やがて、みどり は かみ を おとな の じょせい の かたち に ゆう かみあげ を する こと に なる。これ は、かのじょ が むじゃきな こどもじだい を おえ、いずれ あね と おなじ ゆうじょ として いきる ための じゅんび を ととのえた こと を いみ していた。",
    "question": "お転婆だった美登利が「髪上げ」をした後、彼女の態度にはどのような変化が起きましたか。",
    "answers": ["無邪気(むじゃき)さを失って(うしなって)急に(きゅうに)口数(くちかず)が少なくなり(すくなくなり)、寂しげ(さびしげ)になった"],
    "wrong_answers": ["『それから』の(の)ように(ように)「就職(しゅうしょく)して(して)高等遊民(こうとうゆうみん)を辞めよう(やめよう)」と決意(けつい)し、大喜び(おおよろこび)した", "『斜陽(しゃよう)』の(の)ように(ように)「『恋と革命(こいとかくめい)』のために(ために)子供を(こどもお)産んで(うんで)一人で生きる」と怒り(いかり)出した", "『細雪(ささめゆき)』の(の)ように(ように)「毎日お見合い(おみあい)をするのが楽しくて(たのしくて)たまらない」と踊り出した"],
    "english": "Eventually, Midori undergoes 'Kamiage' (hair-raising), styling her hair in an adult woman's fashion. This signified that she had ended her innocent childhood and prepared to live as a courtesan (the adult world) just like her sister. Since then, Midori, who used to be so high-spirited and tomboyish, suddenly grew quiet and showed a melancholy demeanor.",
    "japanese": "美登利が「髪上げ（大人の髪型に変える儀式）」を済ませたことは、子供時代の終わりと吉原の遊女になる宿命を受け入れることを意味し、彼女は急に憂鬱で寡黙になります。",
    "explanation": {
      "en": "She lost her innocence, became quiet and melancholy after Kamiage: 'それいらい...急に(きゅうに)口数が(くちかずが)少なくなり(すくなくなり)、寂しげな(さびしげな)様子を見せる(みせる)ようになる...'.",
      "ja": "文章の中に「それ以来、あれほど勝ち気でお転婆だった美登利は、急に口数が少なくなり、寂しげな様子を見せるようになるのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_125",
    "type": "reading",
    "category": "graded_reader",
    "passage": "信如(しんにょ)は、僧侶に(そうりょに)なるための学校(がっこう)へ進学(しんがく)するために、別の(べつの)町へ(まちへ)と旅立っていった(たびだっていった)。ある霜の(しもの)降る(ふる)朝(あさ)、美登利の(みどりの)家の(いえの)門の(もんの)中に(なかに)、一輪の(いちりんの)「水仙の(すいせんの)造花(ぞうか)」がそっと差し込まれて(さしこまれて)いた。誰が(だれが)置いた(おいた)か分からない(わからない)その水仙(すいせん)を、美登利(みどり)は信如(しんにょ)からの無言の(むごんの)別れの(わかれの)挨拶(あいさつ)だと悟り(さとり)、寂しい(さびしい)懐かしさを(なつかしさを)感じる(かんじる)のだった。明治の(めいじの)吉原(よしわら)の風景(ふうけい)のなかに、散りゆく(ちりゆく)子供時代(こどもじだい)の美しさを(うつくしさを)描いた(えがいた)不朽の名作(ふきゅうのめい作)である。",
    "pronunciation": "しんにょ は、そうりょ に なる ための がっこう へ しんがく する ために、べつ の まち へ と たびだっていった。ある しも の ふる あさ、みどり の いえ の もん の なか に、いちりん の すいせん の ぞうか が そっと さしこまれていた。",
    "question": "物語の最後、信如が旅立った日の朝、美登利の家の前に置かれていた、別れを象徴する物は何ですか。",
    "answers": ["一輪(いちりん)の「水仙の(すいせんの)造花(ぞうか)」"],
    "wrong_answers": ["『檸檬(れもん)』の(の)ような「黄色い(きいろい)レモン爆弾」", "『蒲団(ふとん)』の(の)ような「芳子の(よしかの)匂いが(においが)する蒲団」", "『金閣寺(きんかくじ)』の(の)ような「金閣の(きんかくの)設計図」"],
    "english": "Shinnyo departed for another town to enroll in a school to become a priest. On a frosty morning, a single 'artificial daffodil' (suisen no zoka) was gently inserted inside Midori's front gate. Recognizing the daffodil, left by an unknown hand, as Shinnyo's silent farewell greeting, Midori felt a lonely nostalgia. An immortal masterpiece portraying the beauty of vanishing childhood amidst the landscapes of Meiji Yoshiwara.",
    "japanese": "信如が仏門に入るための学校へ出発した朝、美登利の家の門口に一輪の「水仙の造花」が差し置かれており、美登利はそれを彼の無言の別離の挨拶と察して哀惜します。",
    "explanation": {
      "en": "An artificial daffodil was left inside her gate: '一輪の(いちりんの)「水仙の(すいせんの)造花(ぞうか)」がそっと差し込まれて(さしこまれて)いた...'.",
      "ja": "文章の中に「美登利の家の門の中に、一輪の『水仙の造花』がそっと差し込まれていた。誰が置いたか分からないその水仙を、美登利は信如からの無言の別れの挨拶だと悟り」とあります。"
    }
  }
];

cache.n2['21'] = story21;
cache.n2['22'] = story22;
cache.n2['23'] = story23;
cache.n2['24'] = story24;
cache.n2['25'] = story25;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log('Successfully appended stories 21 to 25 for N2 to cache!');
