import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

const story46 = [
  {
    "id": "gr_n2_226",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『潮騒(しおさい)』は、昭和時代(しょうわじだい)に三島由紀夫(みしまゆきお)によって書かれた(かかれた)、大自然の(だいしぜんの)なかで育まれる(はぐくまれる)純朴な(じゅんぼくな)男女の(だんじょの)美しい(うつくしい)恋を(こいお)描いた(えがいた)不朽の名作(ふきゅうのめいさく)である。三重県(みえけん)の伊勢湾に(いせわんに)浮かぶ(うかぶ)小さな(ちいさな)孤島(ことう)・歌島(うたじま)で、貧しいが(まずいすが)健康で(けんこうで)誠実な(せいじつな)若い(わかい)漁師(りょうし)・久保新治(くぼしんじ)は、ある夕暮れ(ゆうぐれ)、波打ち際で(なみうちぎわで)見慣れない(みなれない)美しい(うつくしい)少女に出会う(であう)のだった。",
    "pronunciation": "しおさい は、しょうわじだい に みしまゆきお によって かかれた、だいしぜん の なか で はぐくまれる じゅんぼくな だんじょ の うつくしい こい を えがいた ふきゅう の めいさく である。みえけん の いせわん に うかぶ...",
    "question": "『潮騒』の舞台となった三重県の孤島の名前と、主人公の若い漁師の名前は何ですか。",
    "answers": ["孤島は「歌島(うたじま)」で、漁師の名前は「久保新治(くぼしんじ)」"],
    "wrong_answers": ["孤島は「逗子海岸」で、漁師の名前は「川島武男」", "孤島は「八ヶ岳高原」で、漁師の名前は「恩地喜多八」", "孤島は「中国の山奥」で、漁師の名前は「内海文三」"],
    "english": "'The Sound of Waves' (Shiosai) is an immortal masterpiece written by Yukio Mishima in the Showa period, depicting the beautiful love of a pure young man and woman nurtured within great nature. On Utajima, a tiny isolated island floating in Ise Bay of Mie Prefecture, a poor but healthy and sincere young fisherman, Shinji Kubo, encountered an unfamiliar beautiful girl by the shore one evening.",
    "japanese": "三島由紀夫がギリシャ古典『ダフニスとクロエ』に想いを得て執筆した『潮騒』。伊勢湾の歌島を舞台に、若き漁師・新治と、島の実力者の娘・初江の健やかで純真な愛を描きます。",
    "explanation": {
      "en": "The setting is Utajima and the protagonist is Shinji Kubo: '孤島(ことう)・歌島(うたじま)で...若い(わかい)漁師(りょうし)・久保新治(くぼしんじ)は...'.",
      "ja": "文章の中に「三重県の伊勢湾に浮かぶ小さな孤島・歌島で、貧しいが健康で誠実な若い漁師・久保新治は」とあります。"
    }
  },
  {
    "id": "gr_n2_227",
    "type": "reading",
    "category": "graded_reader",
    "passage": "その少女は(しょうじょは)、島一番の(しまいちばんの)富豪である(ふごうである)宮田照吉の(みやたてるきちの)娘(むすめ)・初江(はつえ)だった。初江(はつえ)は本土から(ほんどから)呼び戻された(よびもどされた)ばかりの(ばかりの)美しい(うつくしい)海女(あま)（海に潜って貝を採る女性）だった。新治と(しんじと)初江は(はつえは)すぐに(すぐに)惹かれ(ひかれ)合い(あい)、島の(しまの)美しい(うつくしい)灯台や(とうだいや)嵐の(あらしの)なかの(なかの)観測所で(かんそくじょで)秘密の(ひみつの)デート(でーと)を重ねる(かさねる)。嵐の(あらしの)廃墟で(はいきょで)焚き火を(たきびお)挟んで(はさんで)二人が(ふたりが)裸で(はだかで)向き合い(むきあい)、「私の(わたしの)火を(ひお)飛び越えて(とびこえて)来い(こい)」と叫ぶ(さけぶ)場面は(ばめんは)、官能的で(かんのうてきで)ありながら(でありながら)極めて(きわめて)純潔な(じゅんけつな)名場面(めいばめん)である。",
    "pronunciation": "その しょうじょ は、しまいちばん の ふごう である みやたてるきち の むすめ はつえ だった。はつえ は ほんど から よびもどされた ばかり の うつくしい あま であった。",
    "question": "嵐の日の観測所で、裸で向き合った新治に向けて、初江が叫んだ極めて純潔で有名なセリフは何ですか。",
    "answers": ["「私の(わたしの)火を(ひお)飛び越えて(とびこえて)来い(こい)！」"],
    "wrong_answers": ["「来年(らいねん)の今月今夜の月を私の涙(なみだ)で曇らせてみせる！」", "「ああ、つらい、つらい。もう女(おんな)なんぞに生まれは(うまれは)しませんよ」", "「風立ちぬ(かぜたちぬ)、いざ生きめやも(いきめやも)、さあサナトリウムへ行こう！」"],
    "english": "The girl was Hatsue, the daughter of Terukichi Miyata, the richest man on the island. Hatsue was a beautiful ama (a female free diver collecting shells) who had just been recalled from the mainland. Shinji and Hatsue were instantly attracted to each other, meeting secretly at the island's beautiful lighthouse and a ruined observation tower during a storm. The scene where they face each other naked across a bonfire in the ruins, shouting 'Jump over my fire!' is a sensual yet extremely pure, famous scene.",
    "japanese": "初江は島の財産家の娘であり、伝統的な海女として働く健やかな少女でした。嵐の観測所で新治と初江が焚き火を挟んで対峙し、愛を証明する場面はあまりにも高名です。",
    "explanation": {
      "en": "Hatsue shouted 'Jump over my fire!' to Shinji in the storm: '嵐の(あらしの)廃墟で(はいきょで)焚き火を(たきびお)挟んで(はさんで)...「私の(わたしの)火を(ひお)飛び越えて(とびこえて)来い(こい)」と叫ぶ(さけぶ)場面...'.",
      "ja": "文章の中に「嵐の廃墟で焚き火を挟んで二人が裸で向き合い、『私の火を飛び越えて来い』と叫ぶ場面は、官能的でありながら極めて純潔な名場面である」とあります。"
    }
  },
  {
    "id": "gr_n2_228",
    "type": "reading",
    "category": "graded_reader",
    "passage": "しかし、二人の(ふたりの)純実な(じゅんじつな)関係は(かんけいは)、島に(しまに)流れた(ながれた)卑劣な(ひれつな)「悪い噂(わるいうわさ)」によって(によって)危機に(ききに)直面する(ちょくめんする)。初江に(はつえに)片思い(かたおもい)する世渡り上手な(よわたりじょうずな)青年(せいねん)・安田千代助(やすだちよすけ)や、他の(ほかの)人々の(ひとびとの)嫉妬(しっと)によって(によって)、初江の(はつえの)父親(ちちおや)である照吉(てるきち)は激怒(げきど)し、新治と(しんじと)初江の(はつえの)交際を(こうさいお)完全に(かんぜんに)禁止(きんし)して、初江を(はつえお)家に(いえに)監禁(かんきん)してしまうのだった。",
    "pronunciation": "しかし、ふたり の じゅんじつな かんけい は、しま に ながれた ひれつな わるいうわさ に よって きき に ちょくめん する。はつえ に かたおもい する よわたりじょうずな せいねん やすだちよすけ や...",
    "question": "新治と初江の交際を禁止し、初江を自宅に監禁した彼女の父親の名前は何ですか。",
    "answers": ["島一番(しまいちばん)の富豪である「宮田(みやた)照吉(てるきち)」"],
    "wrong_answers": ["『破戒(はかい)』の(の)ように「瀬川丑松に『絶対に出自を明かすな』と命じた父親」", "『和解(わかい)』の(の)ように「文学の道を認めず十数年間息子と絶縁していた直温」", "『金色夜叉(こんじきやしゃ)』の(の)ように「お宮にダイヤモンドの指輪を手渡しした荒尾譲の父親」"],
    "english": "However, their pure relationship faced a crisis due to mean 'bad rumors' spread on the island. Due to the jealousy of Chiyosuke Yasuda, a tactful youth with an unrequited love for Hatsue, and other islanders, Hatsue's father Terukichi was enraged, entirely banning Shinji and Hatsue's relationship and confining Hatsue inside the house.",
    "japanese": "島内の嫉妬深い若者・千代助らによって二人の密会が歪んで噂され、激怒した初江の父・照吉によって新治との面会が固く禁じられてしまいます。",
    "explanation": {
      "en": "Hatsue's father Terukichi banned their meetings: '初江の(はつえの)父親(ちちおや)である照吉(てるきち)は激怒(げきど)し、新治と(しんじと)初江の(はつえの)交際を(こうさいお)完全に(かんぜんに)禁止(きんし)...'.",
      "ja": "文章の中に「初江の父親である照吉は激怒し、新治と初江の交際を完全に禁止して、初江を家に監禁してしまうのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_229",
    "type": "reading",
    "category": "graded_reader",
    "passage": "新治と(しんじと)千代助(ちよすけ)は、照吉が(てるきちが)所有する(しょゆうする)貨物船(かもつせん)「歌島丸(うたじままる)」に(に)乗り込んで(のりこんで)荒海で(あらうみで)働く(はたらく)テスト(てすと)を受ける(うける)ことになる。ある日(あるひ)、太平洋(たいへいよう)で激しい(はげしい)台風が(たいふうが)船を(ふねお)襲い(おそい)、係留ロープが(けいりゅーろーぷが)切れて(きれて)船が(ふねが)沈没の(ちんぼつの)危機に(ききに)瀕した(ひんした)。誰もが(だれもが)死の(しの)恐怖で(きょうふで)動けない(うごけない)なか、新治は(しんじは)荒れ狂う(あれくるう)荒波の(あらなみの)なかに身を(みを)投じ(とうじ)、泳いで(およいで)ロープを(ろーぷお)繋ぎ止め(つなぎとめ)、船と(ふねと)全員の(ぜんいんの)命を(いのちお)救うという偉大な(いだいな)勇敢さを(ゆうかんさお)見せたのだった。",
    "pronunciation": "しんじ と ちよすけ は、てるきち が しょゆう する かもつせん うたじままる に のりこんで あらうみ で はたらく てすと を うける こと に なる。あるひ、たいへいよう で はげしい たいふう が ふね を おそい...",
    "question": "台風のなかの船で、新治はどのような勇敢な行動をとって船全員の命を救いましたか。",
    "answers": ["荒れ狂う(あれくるう)荒波に(あらなみに)身を投じて(みのとうじて)泳ぎ(およぎ)、切れたロープを繋ぎ止めた"],
    "wrong_answers": ["『走れメロス(はしれめろす)』の(の)ように「川の氾濫で橋が流されたため、濁流を泳ぎ渡って山賊と戦った」", "『高野聖(こうやひじり)』の(の)ように「夜通し一生懸命経を唱え続けて、船長が巨大な虎に変身するのを防いだ」", "『機械(きかい)』の(の)ように「硫酸や猛毒の青酸カリなどの化学薬品をコップの酒の中にわざと混入させた」"],
    "english": "Shinji and Chiyosuke were put onto the cargo ship 'Utajimamaru' owned by Terukichi for a test of working in the rough seas. One day, a violent typhoon struck the ship in the Pacific Ocean, snapping the mooring ropes and threatening to sink the vessel. While everyone else was paralyzed by fear of death, Shinji threw himself into the wild waves, swimming to secure the rope, showing great bravery and saving the ship and all lives on board.",
    "japanese": "新治は照吉の貨物船「歌島丸」の甲板員として乗船。暴風雨の太平洋上で船の危機を救うため、激浪の海に飛び込んで命綱を結び直すという抜群の勇気を示します。",
    "explanation": {
      "en": "Shinji swam into the violent waves to tie the broken mooring rope, saving the ship: '新治は(しんじは)荒れ狂う(あれくるう)荒波の(あらなみの)なかに身を(みを)投じ(とうじ)、泳いで(およいで)ロープを(ろーぷお)繋ぎ止め(つなぎとめ)...'.",
      "ja": "文章の中に「誰もが死の恐怖で動けないなか、新治は荒れ狂う荒波のなかに身を投じ、泳いでロープを繋ぎ止め、船と全員の命を救うという偉大な勇敢さを見せたのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_230",
    "type": "reading",
    "category": "graded_reader",
    "passage": "新治の(しんじの)この偉大な(いだいな)勇敢さと(ゆうかんさと)誠実さを(せいじつさを)耳にした(みにした)照吉(てるきち)は、「男にとって(おとこにとって)最も(もっとも)重要なのは(じゅうようなのは)家柄や(いえがらや)お金(おかね)ではなく、その誠実な(せいじつな)心と(こころと)勇気だ(ゆうきだ)」と深く(ふかく)感服し(かんぷくし)、喜んで(よろこんで)二人の(ふたりの)結婚を(けっこんお)認める(みとめる)のだった。伊勢湾の(いせわんの)潮騒の(しおさいの)音(おと)に祝福されながら(しゅくふくされながら)、二人が(ふたりが)結ばれる(むすばれる)美しい(うつくしい)ハッピーエンドは(はっぴーえんどは)、三島文学の(みしまぶんがくの)なかで最も(もっとも)明るく(あかるく)健康的な(けんこうてきな)最高傑作として(さいこうけっさくとして)、世界中で(せかいじゅうで)今なお熱く(あつく)愛されている(あいされている)。",
    "pronunciation": "しんじ の この いだいな ゆうかんさ と せいじつさ を みにした てるきち は、おとこ に とって もっとも じゅうようなのは いえがら や おかね では なく、その せいじつな こころ と ゆうき だ と...",
    "question": "『潮騒』の結末において、新治の勇敢さに感服した照吉はどうし、二人はどうなりましたか。",
    "answers": ["照吉が二人の(ふたりの)結婚を(けっこんお)喜び(よろこび)認め、潮騒に祝福されるハッピーエンドとなった"],
    "wrong_answers": ["『不如帰(ほととぎす)』の(の)ように「照吉は初江を強制的に離婚させてお墓を作り、新治はお墓の前で泣き崩れた」", "『破戒(はかい)』の(の)ように「照吉は新治が被差別部落の出身であることを暴露し、二人はテキサスへと逃亡した」", "『浮雲(うきぐも)』の(の)ように「照吉は二人を無視し続け、二人は部屋の中で悶々と悩み続けるまま唐突に終わった」"],
    "english": "Hearing of Shinji's great bravery and sincerity, Terukichi was deeply impressed, concluding: 'What is most important for a man is not family lineage or money, but his sincere heart and courage,' gladly approving their marriage. Blessed by the sound of the waves of Ise Bay, their beautiful happy ending stands as the brightest and healthiest masterpiece in Mishima's literature, warmly loved worldwide even today.",
    "japanese": "新治の挺身に感銘を受けた照吉は、「男に必要なのは根性だ」と認めて二人の結婚を許し、海鳴りに包まれて純潔な二人が幸福に結ばれる大団円となります。",
    "explanation": {
      "en": "Terukichi approved their marriage, resulting in a beautiful happy ending: '照吉(てるきち)は...喜んで(よろこんで)二人の(ふたりの)結婚を(けっこんお)認める(みとめる)のだった。...美しい(うつくしい)ハッピーエンド(はっぴーえんど)...'.",
      "ja": "文章の中に「新治のこの偉大な勇敢さと誠実さを耳にした照吉は...喜んで二人の結婚を認めるのだった。伊勢湾の潮騒の音に祝福されながら、二人が結ばれる美しいハッピーエンドは」とあります。"
    }
  }
];

const story47 = [
  {
    "id": "gr_n2_231",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『風の又三郎(かぜのまたさぶろう)』は、昭和時代(しょうわじだい)に宮沢賢治(みやざわけんじ)によって書かれた(かかれた)、大自然の(だいしぜんの)なかで子供たちの(こどもたちの)友情(ゆうじょう)と不思議な(ふしぎな)出来事を(できごとお)描いた(えがいた)日本児童文学の(にほんじどうぶんがくの)不朽の名作(ふきゅうのめい作)である。九月の(くがつの)初め(はじめ)、東北の(とうほくの)山奥の(やまおくの)小さな(ちいさな)小学校(しょうがっこう)に、強い(つよい)風が(かぜが)吹く(ふく)日(ひ)、赤髪の(あかがみの)不思議な(ふしぎな)少年(しょうねん)・高田三郎(たかださぶろう)が転校して(てんこうして)きた。",
    "pronunciation": "かぜのまたさぶろう は、しょうわじだい に みやざわけんじ によって かかれた、だいしぜん の なか で こどもたち の ゆうじょう と ふしぎな できごと を えがいた にほんじどうぶんがく の ふきゅう の めいさく である。",
    "question": "『風の又三郎』の物語の冒頭で、強い風が吹く日に東北の小学校へ転校してきた少年の名前は何ですか。",
    "answers": ["赤髪(あかがみ)の不思議な少年である「高田(たかだ)三郎(さぶろう)」"],
    "wrong_answers": ["『潮騒(しおさい)』の(の)ように「歌島の一番の富豪である宮田照吉の娘の初江」", "『歌行燈(うたあんどん)』の(の)ように「他人の謡を批判して義父から勘当された恩地喜多八」", "『機械(きかい)』の(の)ように「町工場のメッキ工場で、硫酸や塩酸を使って働く技術屋の屋敷」"],
    "english": "'Matasaburo the Wind Imp' (Kaze no Matasaburo) is an immortal masterpiece of Japanese children's literature written by Kenji Miyazawa during the Showa period, portraying children's friendship and mysterious events within great nature. At the beginning of September, on a day when a strong wind blew, a mysterious red-haired boy named Saburo Takada transferred to a small primary school deep in the mountains of Tohoku.",
    "japanese": "宮沢賢治の詩的な名作童話『風の又三郎』。強い風が吹く新学期の日、東北の過疎の分校に転校してきた不思議な赤髪の少年・高田三郎と、地元の子供たちとの交流を描きます。",
    "explanation": {
      "en": "The mysterious red-haired Saburo Takada transferred to the school on a windy day: '赤髪の(あかがみの)不思議な(ふしぎな)少年(しょうねん)・高田三郎(たかださぶろう)が転校して(てんこうして)きた'.",
      "ja": "文章の中に「九月の初め、東北の山奥の小さな小学校に、強い風が吹く日、赤髪の不思議な少年・高田三郎が転校してきた」とあります。"
    }
  },
  {
    "id": "gr_n2_232",
    "type": "reading",
    "category": "graded_reader",
    "passage": "地元の(じもとの)子供たちは(こどもたちは)、風の(かぜの)神様(かみさま)の「風の(かぜの)又三郎(またさぶろう)」が(が)三郎に(さぶろうに)化けて(ばけて)やってきたのではないか(やってきたのではないか)と噂し(うわさし)、彼を(かれお)半分(はんぶん)恐れ(おそれ)、半分(はんぶん)憧れ(あこがれ)ながら見つめる(みつめる)のだった。三郎は(さぶろうは)最初は(さいしょは)周囲と(しゅういと)馴染めなかったが(なじめなかったが)、一緒に(いっしょに)山で(やまんで)遊んだり(あそんだり)牧場で(ぼくじょうで)馬を(うまお)追ったり(おったり)するうちに(うちに)、子供たちと(こどもたちと)深く(ふかく)純真な(じゅんしんな)友情を(ゆうじょうお)築いて(きずいて)いく。",
    "pronunciation": "じもと の こどもたちは、かぜ の かみさま の かぜのまたさぶろう が さぶろう に ばけて やってきたのではないか と うわさ し、かれ を はんぶん おそれ、はんぶん あこがれながら みつめるのだった。",
    "question": "地元の子供たちは、転校生の三郎が誰の化身ではないかと噂して憧れましたか。",
    "answers": ["風の(かぜの)神様である「風の又三郎(かぜのまたさぶろう)」"],
    "wrong_answers": ["『不如帰(ほととぎす)』の(の)浪子に離婚を突きつけた「冷酷な義母のしげ」", "『山月記(さんげつき)』の(の)自尊心の強さから変身した「月に吠える一匹の巨大な虎」", "『金色夜叉(こんじきやしゃ)』の(の)お宮を裏切らせた「高利貸しの金色夜叉の悪魔」"],
    "english": "The local children rumored that 'Matasaburo the Wind Imp,' the god of the wind, had disguised himself as Saburo to visit them, staring at him half in fear and half in admiration. Although Saburo did not fit in at first, as they played together in the mountains and chased horses on the pastures, he built a deep and innocent friendship with the children.",
    "japanese": "三郎の奇妙な言動や髪の色から、子供たちは彼を風の神の化身「風の又三郎」と呼び、畏敬と親しみを持って迎え入れます。",
    "explanation": {
      "en": "The children rumored he was the god of wind, Matasaburo: '風の(かぜの)神様(かみさま)の「風の(かぜの)又三郎(またさぶろう)」が(が)三郎に(さぶろうに)化けて(ばけて)やってきたのではないか(やってきたのではないか)と噂し(うわさし)...'.",
      "ja": "文章の中に「地元の子供たちは、風の神様の『風の又三郎』が三郎に化けてやってきたのではないかと噂し、彼を半分恐れ、半分憧れながら見つめるのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_233",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある日(あるひ)、みんなで(みんなで)山に(やまに)登った(のぼった)際(さい)、突然(とつぜん)激しい(はげしい)嵐が(あらしが)山を(やまお)襲い(おそい)、空が(そらが)真っ黒な(まっくろな)雲に(くもに)覆われた(おおわれた)。強い(つよい)突風が(とっぷうが)木々を(きぎお)激しく(はげしく)揺らす(ゆらす)なか、三郎は(さぶろうは)まるで風を(かぜお)喜ぶ(よろこぶ)かのように(ように)笑い(わらい)、「どっどど(どっどど) どどうど(どどうど) どどう(どどう) どどう(どどう)」と不思議な(ふしぎな)風の(かぜの)歌を(うたお)口ずさみ(くちずさみ)ながら、風の(かぜの)なかを(なかお)軽快に(けいかいに)走り回る(はしりまわる)のだった。その人並み外れた(ひとなみはずれた)様子に(ようすに)、子供たちは(こどもたちは)ますます彼が(かれが)「風の(かぜの)又三郎(またさぶろう)」であると確信する(かくしんする)のだった。",
    "pronunciation": "あるひ、みんな で やま に のぼった さい、とつぜん はげしい あらし が やま を おそい、そら が まっくろな くも に おおわれた。つよい とっぷう が きぎ を はげしく ゆらす なか...",
    "question": "嵐のなかで三郎が口ずさんだ、宮沢賢治の文学史上極めて高名な風のオノマトペ（擬音語）の歌は何ですか。",
    "answers": ["「どっどど(どっどど) どどうど(どどうど) どどう(どどう) どどう(どどう)」という歌"],
    "wrong_answers": ["「風立ちぬ(かぜたちぬ)、いざ生きめやも(いきめやも)、生きよう！」という歌", "「ああ、つらい、つらい。もう女(おんな)なんぞに生まれは(うまれは)しませんよ」という歌", "「来年(らいねん)の今月今夜の月を私の涙(なみだ)で曇らせてみせる！」という歌"],
    "english": "One day, while they climbed the mountain, a violent storm suddenly struck, and the sky was covered in jet-black clouds. As strong gusts shook the trees fiercely, Saburo, as if rejoicing in the wind, laughed and jogged lightly through the wind while humming a mysterious song of the wind: 'Doddodo dodoudo dodou dodou.' At this extraordinary sight, the children grew even more convinced that he was Matasaburo.",
    "japanese": "嵐が吹き荒れる山の上で、三郎が風と一体になったように走り回り、賢治独特のオノマトペ「どっどど どどうど どどう どどう」の歌のメロディが響き渡ります。",
    "explanation": {
      "en": "Saburo sang the wind song 'Doddodo dodoudo dodou dodou': '三郎は...「どっどど(どっどど) どどうど(どどうど) どどう(どどう) どどう(どどう)」と不思議な(ふしぎな)風の(かぜの)歌を(うたお)口ずさみ(くちずさみ)...'.",
      "ja": "文章の中に「強い突風が木々を激しく揺らすなか、三郎はまるで風を喜ぶかのように笑い、『どっどど どどうど どどう どどう』と不思議な風の歌を口ずさみながら、風のなかを軽快に走り回るのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_234",
    "type": "reading",
    "category": "graded_reader",
    "passage": "短い(みじかい)九月の(くがつの)日々の(ひびの)なかで、子供たちは(こどもたちは)三郎(さぶろう)の不思議な(ふしぎな)魅力に(みりょくに)惹きつけられ(ひきつけられ)、彼との(かれとの)遊びの(あそびの)なかに(なかに)大自然の(だいしぜんの)豊かさと(ゆたかさと)スリルを(すりるお)体感(たいかん)していた。三郎の(さぶろうの)存在は(そんざいは)、閉ざされた(とざされた)山村の(さんそんの)子供たちにとって(こどもたちにとって)、外の(そとの)広い(ひろい)世界(せかい)と自然の(しぜんの)神秘(しんぴ)を運んで(はこんで)きてくれた「爽やかな(さわやかな)秋風(あきかぜ)」そのものであったのだった。",
    "pronunciation": "みじかい くがつ の ひび の なか で、こどもたちは さぶろう の ふしぎな みりょく に ひきつけられ、かれ との あそび の なか に だしぜん の ゆたかさ と すりる を たいかん していた。",
    "question": "閉ざされた山村の子供たちにとって、三郎の存在はどのようなものでしたか。",
    "answers": ["外の(そとの)広い(ひろい)世界(せかい)と自然(しぜん)の神秘を運んでくれる「爽やかな(さわやかな)秋風」のようなもの"],
    "wrong_answers": ["『破戒(はかい)』の(の)ように「自分が被差別部落出身であることを隠して生きる、絶え間ない不安と孤独」のようなもの", "『檸檬(れもん)』の(の)ように「画集の城の上に置かれた、丸善を木っ端微塵に吹き飛ばす冷たい時限爆弾」のようなもの", "『不如帰(ほととぎす)』の(の)ように「不治の結核にかかり、愛する夫と強制的に引き裂かれる冷酷な家制度の犠牲」のようなもの"],
    "english": "During the short days of September, the children were drawn to Saburo's mysterious charm, experiencing the richness and thrill of great nature within their play with him. To the children of the secluded mountain village, Saburo's presence was the very 'refreshing autumn breeze' that brought them the vast outer world and nature's mysteries.",
    "japanese": "退屈な山村の日常に風のごとく現れた三郎は、子供たちの感性を刺激し、外の未知の世界や宇宙的な自然の広がりを感じさせる触媒となっていました。",
    "explanation": {
      "en": "Saburo's presence brought the vast outer world to the mountain village children: '外の(そとの)広い(ひろい)世界(せかい)と自然の(しぜんの)神秘(しんぴ)を運んで(はこんで)きてくれた「爽やかな(さわやかな)秋風(あきかぜ)」...'.",
      "ja": "文章の中に「三郎の存在は、閉ざされた山村の子供たちにとって、外の広い世界と自然の神秘を運んできてくれた『爽やかな秋風』そのものであったのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_235",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある月曜日(げつようび)の朝(あさ)、激しい(はげしい)台風が(たいふうが)過ぎ去った(すぎさった)後(のち)、学校へ(がっこうへ)行くと(行くと)、三郎の(さぶろうの)机が(つくえが)片付けられて(かたづけられて)いた。三郎の(さぶろうの)父親の(ちちおやの)仕事の(しごとの)都合で(つごうで)、日曜日の(にちようびの)うちに(うちに)急に(きゅうに)別の(べつの)町へ(まちへ)と転校して(てんこうして)しまったのだった。子供たちは(こどもたちは)「やっぱり彼は(かれは)風の(かぜの)又三郎(またさぶろう)だったのだ、風が(かぜが)止んだ(やんだ)から行ってしまったのだ(おこなってしまったのだ)」と空を(そらお)見上げ(みあげ)ながら寂しい(さびしい)余韻に(よいんに)浸る(ひたる)のだった。賢治の(けんじの)美しい(うつくしい)詩的世界の(してきせかいの)代表作である。",
    "pronunciation": "ある げつようび の あさ、はげしい たいふう が すぎさった のち、がっこう へ いくと、さぶろう の つくえ が かたづけられていた。さぶろう の ちちおや の しごと の つごう で...",
    "question": "『風の又三郎』の結末において、三郎はなぜ突然学校からいなくなり、子供たちはどう悟りましたか。",
    "answers": ["父親の(ちちおやの)仕事の(しごとの)都合で急に(きゅうに)転校(てんこう)し、子供たちは「風が止んだから去った又三郎」と悟った"],
    "wrong_answers": ["『金色夜叉(こんじきやしゃ)』の(の)ように「お宮と熱海で足蹴にして別れたため、高利貸しになるために東京へ引っ越した」と悟った", "『山月記(さんげつき)』の(の)ように「自尊心のために一匹の巨大な虎に変身し、月に咆哮して闇へ消え去ってしまった」と悟った", "『破戒(はかい)』の(の)ように「被差別部落の出身であることがバレたため、同僚と共にテキサスへと開拓に旅立った」と悟った"],
    "english": "One Monday morning, after a violent typhoon had passed, the children went to school only to find Saburo's desk cleared away. Due to his father's work circumstances, he had suddenly transferred to another town on Sunday. The children, staring up at the sky, fell into a lonely resonance: 'Indeed, he was Matasaburo the Wind Imp. Since the wind stopped, he has gone away.' A masterpiece representing Kenji's beautiful poetic world.",
    "japanese": "台風の去った月曜の朝、三郎は父親の鉱山勤務の都合で慌ただしく去っており、子供たちは「彼はやはり風の又三郎だったのだ」と空を仰いで彼の面影を噛み締めます。",
    "explanation": {
      "en": "Saburo transferred due to his father's job, leaving the children to believe he returned with the wind: '三郎の(さぶろうの)父親の(ちちおやの)仕事の(しごとの)都合で...転校(てんこう)...「やっぱり彼は(かれは)風の(かぜの)又三郎(またさぶろう)だったのだ、風が(かぜが)止んだ(やんだ)から行ってしまったのだ(おこなってしまったのだ)」...'.",
      "ja": "文章の中に「三郎の父親の仕事の都合で、日曜日のうちに急に別の町へと転校してしまったのだった。子供たちは『やっぱり彼は風の又三郎だったのだ、風が止んだから行ってしまったのだ』と空を見上げながら寂しい余韻に浸るのだった」とあります。"
    }
  }
];

const story48 = [
  {
    "id": "gr_n2_236",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『文字禍(moji ka)』は、昭和時代(しょうわじだい)に中島敦(なかじまあつし)によって書かれた(かかれた)、文字の(もじの)持つ(もつ)恐ろしい(おそろしい)魔力と(まりょくと)不条理を(ふじょうりお)描いた(えがいた)歴史幻想小説の(れきしげんそうしょうせつの)名作である。古代アッシリアの(こだいあっしりあの)首都(しゅと)ニネヴェ(にねゔぇ)の宮廷で(きゅうていで)、文字や(もじや)歴史の(れきしの)研究を(けんきゅうお)重ねる(かさねる)老学者(ろうがくしゃ)ナブー・アヘ・エルバは、王の(おうの)命令(めいれい)により、「文字というものが(ものが)人間に(にんげんに)どのような影響を(えいきょうお)与えて(あたえて)いるか」という不思議な(ふしぎな)研究を(けんきゅうお)命じられた(めいじられた)。",
    "pronunciation": "もじか は、しょうわじだい に なかじまあつし によって かかれた、もじ の もつ おそろしい まりょく と ふじょうり を えがいた れきしげんそうしょうせつ の めいさく である。",
    "question": "『文字禍』の主人公である老学者ナブー・アヘ・エルバは、アッシリアの王からどのような研究を命じられましたか。",
    "answers": ["「文字(もじ)というものが人間にどのような影響(えいきょう)を与えているか」という研究"],
    "wrong_answers": ["『不如帰(ほととぎす)』の(の)ように「結核にかかったお宮と強制的に離婚させるための家制度の法律に関する研究」", "『風立ちぬ(かぜたちぬ)』の(の)ように「八ヶ岳のサナトリウムの白樺林の中で、小説を執筆して生きるための精神医学の研究」", "『走れメロス(はしれめろす)』の(の)ように「人間不信の王を説得して、三日間の猶予の間に妹の結婚式を挙げるためのギリシャ哲学の研究」"],
    "english": "'The Curse of Characters' (Moji-ka) is a classic historical fantasy novel written by Atsushi Nakajima during the Showa period, portraying the terrifying power and absurdity of written letters. In the court of Nineveh, the capital of ancient Assyria, the old scholar Nabu-ahe-erba, who conducted research on letters and history, was ordered by the King to study: 'What kind of influence do written characters exert on humans?'",
    "japanese": "中島敦の博識と独創性が冴え渡る『文字禍』。古代メソポタミアの学者が、粘土板に刻まれた「文字」の持つ怪異な魔力「文字の霊」に魅入られ、狂気と死へ向かう不条理な歴史幻想小説です。",
    "explanation": {
      "en": "The scholar was ordered to study the impact of written letters on humans: '老学者(ろうがくしゃ)ナブー・アヘ・エルバは...「文字というものが(ものが)人間に(にんげんに)どのような影響を(えいきょうお)与えて(あたえて)いるか」という...研究(けんきゅう)...'.",
      "ja": "文章の中に「老学者ナブー・アヘ・エルバは、王の命令により、『文字というものが人間にどのような影響を与えているか』という不思議な研究を命じられた」とあります。"
    }
  },
  {
    "id": "gr_n2_237",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ナブー・アヘ・エルバが(が)膨大な(ぼうだいな)歴史の(れきしの)記録である(きろくである)「粘土板(ねんどばん)」の文字を(もじお)調べる(しらべる)うちに(うちに)、彼は(かれは)「文字の精霊(せいれい)（文字の霊(もじのれい)）」の存在を(そんざいお)感じる(かんじる)ようになる。文字は(もじは)最初は(さいしょは)事実を(じじつお)記録する(きろくする)道具(どうぐ)だったが、文字の(もじの)精霊は(せいれいは)、人間の(にんげんの)心の中に(こころのなかに)入り込み(はいりこみ)、「言葉や(ことばや)文字を(もじお)知る(しる)前(まえ)の(の)ありのままの自然な(しぜんな)感覚(かんかく)」を奪い去り(うばいさり)、人間を(にんげんお)文字の(もじの)奴隷(どれい)に変えて(かえて)しまうのだと気づいた(きづいた)。",
    "pronunciation": "なぶーあへえるば が ぼうだいな れきし の きろく である ねんどばん の もじ を しらべる うちに、かれ は もじ の せいれい もじのれい の そんざい を かんじる よう に なる。",
    "question": "老学者が感じた、文字の精霊が人間に及ぼす最も恐ろしい害悪とは何ですか。",
    "answers": ["言葉や文字を(もじお)知る前の「ありのままの自然な感覚(かんかく)」を奪い、奴隷(どれい)にすること"],
    "wrong_answers": ["『山月記(さんげつき)』の(の)ように「過剰な自尊心を煽り立てて、体毛が伸びて巨大な人喰い虎に変身させること」", "『檸檬(れもん)』の(の)ように「一個の黄金色のレモンを画集の城の上に置かせ、それを爆弾だと空想させること」", "『金色夜叉(こんじきやしゃ)』の(の)ように「大富豪の息子のダイヤモンドの指輪を見せて、恋人を足蹴にする裏切りをさせること」"],
    "english": "As Nabu-ahe-erba investigated characters on the 'clay tablets,' which were vast records of history, he began to sense the presence of the 'Spirit of Characters.' He realized that although characters were initially tools to record facts, the Spirit of Characters infiltrated human minds, stripping away the 'natural sensations as they are, before knowing words and characters,' turning humans into slaves of characters.",
    "japanese": "研究を進める中で、彼は文字が単なる記号ではなく、「文字の霊」という魔物であり、それが一度人間の頭脳に宿ると、事物を直接感じる素朴な野生の感覚を麻痺させてしまうと看破します。",
    "explanation": {
      "en": "He realized the Spirit of Characters strips away raw human perception of reality: '文字の(もじの)精霊は(せいれいは)...「言葉や(ことばや)文字を(もじお)知る(しる)前(まえ)の(の)ありのままの自然な(しぜんな)感覚(かんかく)」を奪い去り(うばいさり)、人間を(にんげんお)文字の(もじの)奴隷(どれい)に変えて(かえて)しまう...'.",
      "ja": "文章の中に「文字の精霊は、人間の心の中に入り込み、『言葉や文字を知る前のありのままの自然な感覚』を奪い去り、人間を文字の奴隷に変えてしまうのだと気づいた」とあります。"
    }
  },
  {
    "id": "gr_n2_238",
    "type": "reading",
    "category": "graded_reader",
    "passage": "文字の(もじの)魔力は(まりょくは)、現実を(げんじつお)歪める(ゆがめる)。例えば(たとえば)、「空(そら)の青さ(あおさ)」を文字で(もじで)読んだ(よんだ)者は(ものは)、現実の(げんじつの)美しい(うつくしい)青空の(あおぞらの)前に(まえに)立っても(たっても)、空を(そらお)見ずに(みずに)「頭の(あたまの)なかの『青(あお)』という文字」だけを思い浮かべる(おもいうかべる)ようになる。これにより(これにより)、人間は(にんげんは)現実世界の(げんじつせかいの)本物の(ほんものの)美しさを(うつくしさを)体験(たいけん)できなくなり、すべてを文字という媒介を(ばいかいお)通して(とおして)しか認識(にんしき)できない「病気(びょうき)」にかかってしまうのだとナブーは(なぶーは)警告(けいこく)したのだった。",
    "pronunciation": "もじ の まりょく は、げんじつ を ゆがめる。たとえば、そら の あおさ を もじ で よんだ もの は、げんじつ の うつくしい あおぞら の まえ に たっても、そら を みずに...",
    "question": "ナブーが警告した、文字の魔力によって現実を直接体験できなくなる具体的な「病気」の例は何ですか。",
    "answers": ["美しい(うつくしい)青空(あおぞら)を見ても、現実の空を見ずに頭の中の「青(あお)」という文字だけを浮かべる病気"],
    "wrong_answers": ["『不如帰(ほととぎす)』の(の)ように「血の混じった痰を吐きながら『もう女には生まれまい』と泣き叫ぶ肺病」", "『城の崎にて(きのさきにて)』の(の)ように「山手線の電車に撥ねられて大怪我をし、城崎温泉で養生せねばならない怪我」", "『風立ちぬ(かぜたちぬ)』の(の)ように「八ヶ岳のサナトリウムの白い白樺林の中で、小説をひたすら書き続ける熱病」"],
    "english": "The magic of characters warps reality. For example, a person who read of the 'blueness of the sky' through characters will, even when standing before the beautiful real blue sky, not look at the sky but only recall the character 'blue' inside their head. Through this, humans become unable to experience the genuine beauty of the real world, afflicted with a 'disease' where they can only recognize everything through the medium of characters, Nabu warned.",
    "japanese": "文字によって「知識」を得た人間は、例えば本物の「青空」を見ても、空そのものの瑞々しさを感じず、「青空」という言葉の定義だけで納得して思考を停止する病にかかるのだと説明します。",
    "explanation": {
      "en": "People learn to perceive concepts like 'blue sky' only through semantic tokens rather than reality: '現実の(げんじつの)美しい(うつくしい)青空の(あおぞらの)前に(まえに)立っても(たっても)、空を(そらお)見ずに(みずに)「頭の(あたまの)なかの『青(あお)』という文字」だけを思い浮かべる...'.",
      "ja": "文章の中に「例えば、『空の青さ』を文字で読んだ者は、現実の美しい青空の前に立っても、空を見ずに『頭のなかの『青』という文字』だけを思い浮かべるようになる。...すべてを文字という媒介を通してしか認識できない『病気』にかかってしまうのだとナブーは警告した」とあります。"
    }
  },
  {
    "id": "gr_n2_239",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ナブー・アヘ・エルバの(の)研究は(けんきゅうは)ますます狂気(きょうき)を帯びて(おびて)いく。彼は(かれは)夜な夜な(よなよな)書庫に(しょこに)こもり、「文字の(もじの)精霊たちが(せいれいたちが)粘土板の(ねんどばんの)文字の(もじの)中から(なかから)這い出して(はいだして)きて、自分の(じぶんの)耳や(みみや)口の(くちの)中に入って(はいって)くる」という激しい(はげしい)幻覚に(げんかくに)襲われる(おそわれる)。文字を(もじお)極め(きわめ)すぎた(きわめすぎた)結果(けっか)、彼の(かれの)精神は(せいしんは)現実世界の(げんじつせかいの)境界を(きょうかいお)失い(うしない)、完全に(かんぜんに)文字の(もじの)呪縛(じゅばく)の中に(なかに)閉じ込められて(とじこめられて)しまったのだった。",
    "pronunciation": "なぶーあへえるば の けんきゅう は ますます きょうき を おびていく。かれ は よなよな しょこ に こもり、もじ の せいれいたちが ねんどばん の もじ の なか から はいだしてきて...",
    "question": "書庫にこもる老学者ナブーを毎夜襲うようになった、文字の呪縛を示す恐ろしい幻覚は何ですか。",
    "answers": ["粘土板(ねんどばん)の文字の中から精霊たちが這い出して、自分の耳や口の中に入り込む幻覚"],
    "wrong_answers": ["『高野聖(こうやひじり)』の(の)ように「飛騨の山奥の妖艶な女女主人が、自分を馬や豚に変えてしまう幻覚」", "『蜜柑(みかん)』の(の)ように「汽車の窓から黄金色の蜜柑が大量に投げ出され、客車の中が蜜柑でいっぱいになる幻覚」", "『走れメロス(はしれめろす)』の(の)ように「セリヌンティウスがシラクスの刑場で、日没までに到着しない自分を呪って笑う幻覚」"],
    "english": "Nabu-ahe-erba's research grew increasingly mad. He shut himself in the archives night after night, assaulted by intense hallucinations: 'The Spirits of Characters crawl out from the characters on the clay tablets, entering inside my ears and mouth.' As a result of mastering characters too deeply, his mind lost the boundaries of the real world, completely trapped within the spell of characters.",
    "japanese": "「文字の精霊が耳から這入って脳を蝕む」という凄まじい強迫観念に囚われた彼は、現実とテキストの区別がつかなくなり、狂気へと引きずり込まれます。",
    "explanation": {
      "en": "He hallucinated that characters were crawling out of clay tablets to occupy his mouth and ears: '「文字の(もじの)精霊たちが(せいれいたちが)粘土板の(ねんどばんの)文字の(もじの)中から(なかから)這い出して(はいだして)きて、自分の(じぶんの)耳や(みみや)口の(くちの)中に入って(はいって)くる」という激しい(はげしい)幻覚(げんかく)...'.",
      "ja": "文章の中に「彼は夜な夜な書庫にこもり、『文字の精霊たちが粘土板の文字の中から這い出してきて、自分の耳や口の中に入ってくる』という激しい幻覚に襲われる」とあります。"
    }
  },
  {
    "id": "gr_n2_240",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある日(あるひ)、大地震が(おおじしんが)首都(しゅと)ニネヴェ(にねゔぇ)を襲う(おそう)。書庫の(しょこの)なかにいたナブー・アヘ・エルバは、揺れによって(ゆれによって)棚から(たなから)崩れ落ちた(くずれおちた)数万枚の(すうまんまいの)「文字が(もじが)刻まれた(きざまれた)重い(おもい)粘土板(ねんどばん)」の(の)下敷きになって(したじきになって)しまうのだった。自分が(じぶんが)一生を(いっしょうお)捧げて(ささげて)研究した(けんきゅうした)文字(もじ)そのものによって、文字通り(もじどおり)「文字に(もじに)押し潰されて(おしつぶされて)死ぬ(しぬ)」という、アイロニカルで(あいろにかるで)不条理な(ふじょうりな)ラストは(らすとは)、中島敦の(なかじまあつしの)深い(ふかい)知識と(ちしきと)ユーモアを(ゆーもあお)示す最高峰の(さいこうほうの)傑作である。",
    "pronunciation": "あるひ、おおじしん が しゅと にねゔぇ を おそう。しょこ の なかに いた なぶーあへえるば は、ゆれ に よって たな から くずれおちた すうまんまい の もじ が きざまれた おもい ねんどばん の...",
    "question": "『文字禍』の皮肉で不条理な結末において、老学者ナブーはどのような最期を遂げましたか。",
    "answers": ["大地震で崩れた、数万枚の「文字が(もじが)刻まれた(きざまれた)重い(おもい)粘土板(ねんどばん)」に押し潰されて死んだ"],
    "wrong_answers": ["『機械(きかい)』の(の)ように「コップの酒の中に誰かの手によって青酸カリを混入され、突然毒死した」", "『不如帰(ほととぎす)』の(の)ように「逗子の海岸で血の混じった痰を吐きながら『もう女には生まれまい』と叫んで他界した」", "『山月記(さんげつき)』の(の)ように「一匹の巨大な虎に変身し、月に吠えながら闇の砂漠へと走り去っていった」"],
    "english": "One day, a massive earthquake strikes the capital, Nineveh. Trapped inside the library, Nabu-ahe-erba was crushed under tens of thousands of 'heavy clay tablets engraved with characters' that collapsed from the shelves due to the shaking. Literally 'crushed to death by characters,' the very thing he spent his life researching, the ironic and absurd ending stands as a top masterpiece showing Atsushi Nakajima's deep erudition and humor.",
    "japanese": "ニネヴェを大地震が襲った際、彼は書庫で倒壊した数万枚の粘土板の下敷きとなり、文字通り「文字（粘土板）に物理的に圧死させられる」という強烈なアイロニーに満ちた結末を迎えます。",
    "explanation": {
      "en": "The scholar was physically crushed to death by the clay tablets he studied: '揺れによって(ゆれによって)棚から(たなから)崩れ落ちた(くずれおちた)数万枚の(すうまんまいの)「文字が(もじが)刻まれた(きざまれた)重い(おもい)粘土板(ねんどばん)」の(の)下敷きになって(したじきになって)しまうのだった...「文字に(もじに)押し潰されて(おしつぶされて)死ぬ(しぬ)」...'.",
      "ja": "文章の中に「書庫のなかにいたナブー・アヘ・エルバは、揺れによって棚から崩れ落ちた数万枚の『文字が刻まれた重い粘土板』の下敷きになってしまうのだった。自分が一生を捧げて研究した文字そのものによって、文字通り『文字に押し潰されて死ぬ』という、アイロニカルで不条理なラスト」とあります。"
    }
  }
];

const story49 = [
  {
    "id": "gr_n2_241",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『杏っ子(あんずっこ)』は、昭和時代(しょうわじだい)に室生犀星(むろうさいせい)によって書かれた(かかれた)、愛娘(まなむすめ)の(の)波乱の(はらんの)生涯と(しょうがいと)父と(ちちと)娘の(むすめの)強い(つよい)絆を描いた(えがいた)青春自伝小説の(せいしゅんじでんしょうせつの)名作(めいさく)である。作家である(さっかである)平山平四郎(ひらやまへいしろう)（犀星自身が(さいせいじしんが)モデル）は、杏の(あんずの)実に(じに)似て(にて)小さく(ちいさく)て愛らしい(あいらしい)娘・杏子(あんずこ)を、深い(ふかい)慈愛を(じあいお)持って(もって)育てて(そだてて)いた。",
    "pronunciation": "あんずっこ は、しょうわじだい に むろうさいせい によって かかれた、まなむすめ の はらん の しょうがい と ちち と むすめ の つよい きずな を えがいた せいしゅんじでんしょうせつ の めいさく である。さっか である ひらやまへいしろう は...",
    "question": "『杏っ子』のヒロイン杏子の名前の由来と、彼女の父親である作家の名前は何ですか。",
    "answers": ["名前は「杏(あんず)」の実に似て小さいことに由来し、父親は「平山(ひらやま)平四郎(へいしろう)」"],
    "wrong_answers": ["名前は「蜜柑(みかん)」のように黄金色に輝くことに由来し、父親は「川島武男」", "名前は「白樺(しらかば)」のように美しい白い木肌に由来し、父親は「恩地喜多八」", "名前は「水仙(すいせん)」の一輪の造花に由来し、父親は「瀬川丑松」"],
    "english": "'Anzuko' is a classic autobiographical youth novel written by Saisei Muro during the Showa period, portraying his beloved daughter's turbulent life and the strong bond between father and daughter. The writer Heishiro Hirayama (modeled after Saisei himself) raised his daughter Anzuko, who was small and lovely like an apricot (anzu) fruit, with deep affection.",
    "japanese": "室生犀星が愛娘・朝子をモデルに執筆した自伝的小説『杏っ子』。詩人・作家である平四郎と、お転婆で繊細な娘・杏子（あんずこ）の、幸福な家庭生活とやがて訪れる結婚の苦難を描きます。",
    "explanation": {
      "en": "Her name comes from apricot and her father is Heishiro Hirayama: '杏の(あんずの)実に(じに)似て(にて)小さく(ちいさく)て愛らしい(あいらしい)娘・杏子(あんずこ)...平山(ひらやま)平四郎(へいしろう)...'.",
      "ja": "文章の中に「平山平四郎（犀星自身がモデル）は、杏の実に似て小さくて愛らしい娘・杏子を、深い慈愛を持って育てていた」とあります。"
    }
  },
  {
    "id": "gr_n2_242",
    "type": "reading",
    "category": "graded_reader",
    "passage": "杏子(あんずこ)は成長(せいちょう)し、美しく(うつくしく)も多感で(たかんで)勝ち気な(かちきな)女性(じょせい)となった。彼女は(かのじょは)父親の(ちちおやの)文学的(ぶんがくてき)センスを(せんすお)受け継ぎ(うけつぎ)、豊かな(ゆたかな)感受性を(かんじゅせいお)持っていた。しかし、平穏な(へいおんな)家庭の(かていの)なかに(なかに)いながらも、彼女は(かのじょは)「いつまでも(いつまでも)父の(ちちの)影の(かげの)なかに(なかに)いてはいけない(いけない)、自分の(じぶんの)本当の(ほんとうの)人生を(じんせいお)見つけなければ(みつけなければ)」と、自立への(じりつへの)焦りを(あせりお)密かに(ひそかに)抱き(いだき)始めるのだった。",
    "pronunciation": "あんずっこ は せいちょう し、うつくしく も たかん で かちきな じょせい と なった。かのじょ は ちちおや の ぶんがくてき せんす を うけつぎ、ゆたかな かんじゅせい を もっていた。",
    "question": "成長した杏子が、父親の平穏な家庭の中で密かに抱き始めた自立への焦りとは何ですか。",
    "answers": ["「いつまでも父親(ちちおや)の影のなかにいてはいけない、自分の人生を見つけねば」という焦り"],
    "wrong_answers": ["『細雪(ささめゆき)』の(の)ように「お見合いが何度も破談になっているから、早く上品な結婚相手を見つけて上京せねば」という焦り", "『破戒(はかい)』の(の)ように「被差別部落の出身であることが同僚の小学校教師にバレてしまう前に、出自を暴露せねば」という焦り", "『走れメロス(はしれめろす)』の(の)ように「日没までにシラクスの刑場に到着しないと、セリヌンティウスが殺されてしまう」という焦り"],
    "english": "Anzuko grew up into a beautiful, sensitive, and high-spirited woman. She inherited her father's literary sense and possessed a rich sensitivity. However, despite being within a peaceful household, she secretly began to harbor an impatience for independence: 'I must not remain in my father's shadow forever; I must find my own true life.'",
    "japanese": "平四郎の深い庇護の下で美しく育った杏子ですが、父親の絶対的な芸術世界に息苦しさを覚え、一人の女性としての独立を渇望するようになります。",
    "explanation": {
      "en": "Anzuko felt she had to step out of her father's shadow to find her own path: '「いつまでも(いつまでも)父の(ちちの)影の(かげの)なかに(なかに)いてはいけない(いけない)、自分の(じぶんの)本当の(ほんとうの)人生を(じんせいお)見つけなければ(みつけなければ)」...'.",
      "ja": "文章の中に「平穏な家庭のなかにいながらも、彼女は『いつまでも父の影のなかにいてはいけない、自分の本当の人生を見つけなければ』と、自立への焦りを密かに抱き始めるのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_243",
    "type": "reading",
    "category": "graded_reader",
    "passage": "やがて杏子(あんずこ)は、売れない(うれない)気難しい(きむずかしい)若手(わかて)作家(さっか)・山海(やまみ)と出会い(であい)、周囲の(しゅういの)反対(はんたい)を押し切って(おしきって)彼と(かれと)結婚(けっこん)する。しかし、山海(やまみ)は極めて(きわめて)身勝手で(みがってで)プライドが(ぷらいどが)高く(たかく)、自分の(じぶんの)才能の(さいのうの)無さへの(なさへの)苛立ちから(いらだちから)、新婚生活の(しんこんせいかつの)当初から(とうしょから)杏子に(あんずこに)対して(たいして)冷酷な(れいこくな)言葉の(ことばの)暴力や(ぼうりょくや)嫌がらせを(いやがらせお)繰り返す(くりかえす)のだった。杏子の(あんずこの)純粋な(じゅんすいな)愛は(あいは)、結婚(けっこん)と同時に(どうじに)悲惨な(ひさんな)試練に(しれんに)直面するのだった。",
    "pronunciation": "やがて あんずっこ は、うれない きむずかしい わかて さっか やまみ と であい、しゅうい の はんたい を おしきって かれ と けっこん する。しかし、やまみ は きわめて みがって で ぷらいど が たかく...",
    "question": "杏子が周囲の反対を押し切って結婚した山海という男は、どのような人物で、新婚生活はどうなりましたか。",
    "answers": ["身勝手(みがって)でプライドが高い売れない作家で、杏子に対して冷酷な暴力を繰り返した"],
    "wrong_answers": ["『金色夜叉(こんじきやしゃ)』の(の)ように「高利貸しとして大金持ちになり、杏子に豪華なダイヤモンドの指輪をはめてくれた」", "『走れメロス(はしれめろす)』の(の)ように「約束を命がけで守る誠実な石工で、杏子のために毎日シラクスの刑場へ走ってくれた」", "『和解(わかい)』の(の)ように「長年の不和を解消して直温と和解し、家族全員で毎日穏やかに食事をしてくれた」"],
    "english": "Eventually, Anzuko met Yamami, an unsuccessful and temperamental young writer, and married him over the objections of those around her. However, Yamami was extremely selfish and proud, and out of frustration over his lack of talent, repeated cold verbal violence and harassment toward Anzuko from the very start of their marriage. Anzuko's pure love faced a tragic trial immediately upon marriage.",
    "japanese": "杏子は才能のない傲慢な売れない作家・山海と結婚しますが、山海は自暴自棄から酒に溺れ、杏子に暴力と暴言を浴びせる極めて荒廃した生活が始まります。",
    "explanation": {
      "en": "Anzuko married a selfish, failed writer who abused her: '売れない(うれない)気難しい(きむずかしい)若手(わかて)作家(さっか)・山海(やまみ)と出会い...山海(やまみ)は極めて(きわめて)身勝手で(みがってで)プライドが(ぷらいどが)高く(たかく)...冷酷な(れいこくな)言葉の(ことばの)暴力や(ぼうりょくや)嫌がらせを(いやがらせお)繰り返す(くりかえす)...'.",
      "ja": "文章の中に「やがて杏子は、売れない気難しい若手作家・山海と出会い、周囲の反対を押し切って彼と結婚する。しかし、山海は極めて身勝手でプライドが高く、自分の才能の無さへの苛立ちから...冷酷な言葉の暴力や嫌がらせを繰り返すのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_244",
    "type": "reading",
    "category": "graded_reader",
    "passage": "山海(やまみ)の(の)暴力と(ぼうりょくと)借金(しゃっきん)に苦しむ(くるしむ)杏子(あんずこ)を、父親の(ちちおやの)平四郎(へいしろう)は(は)ただ黙って(だまって)見守る(みまもる)しかなかった。彼は(かれは)「娘の(むすめの)人生は(じんせいは)娘自身が(むすめじしんが)決める(きめる)べきだ」と信じて(しんじて)口出しを(くちだしお)避けて(さけて)いたが、傷ついて(きずついて)実家に(じっかに)戻って(もどって)くる杏子(あんずこ)を、いつも(いつも)深い(ふかい)優しさと(やさしさと)温かい(あたたかい)スープで(すーぷで)迎え入れる(むかえいる)のだった。この言葉(ことば)にしなくても(しなくても)お互いを(おたがいお)理解し合う(りかいしあう)父と(ちちと)娘の(むすめの)強い(つよい)絆(きずな)の描写は(びょうしゃは)、読者の(どくしゃの)涙を(なみだお)誘うのだった。",
    "pronunciation": "やまみ の ぼうりょく と しゃっきん に くるしむ あんずっこ を、ちちおや の へいしろう は ただ だまって みまもる しかなかった。かれ は むすめ の じんせい は むすめじしん が きめる べきだ と しんじて...",
    "question": "夫の暴力に苦しむ杏子を、父親の平四郎はどのようにして精神的に支え続けましたか。",
    "answers": ["過度な(かどな)口出しを(くちだしお)避けつつ、実家(じっか)に戻る彼女を常に温かい優しさで迎え入れた"],
    "wrong_answers": ["『破戒(はかい)』の(の)ように「お前が被差別部落の出身であることを夫の山海にすぐに暴露し、二人をテキサスへ追放した」", "『不如帰(ほととぎす)』の(の)ように「病気の嫁は川島家の恥だと叫び、山海に対して強制的に離婚手続きを一方的に送りつけた」", "『山月記(さんげつき)』の(の)ように「お前は臆病な自尊心のせいで虎になりかけているから、今すぐ山奥で羊を飼って生きろと命じた」"],
    "english": "Her father, Heishiro, could only watch silently as Anzuko suffered from Yamami's violence and debt. Believing 'A daughter's life should be decided by the daughter herself,' he avoided meddling, but always welcomed the hurt Anzuko back to the family home with deep kindness and warm soup. This depiction of the strong bond between father and daughter, understanding each other without words, invited readers' tears.",
    "japanese": "平四郎は介入を控えつつも、夫の暴力に傷つき逃れ戻ってくる娘を、常に変わらぬ温情と深い慈愛で無言で匿い、支え続けます。",
    "explanation": {
      "en": "Her father quietly watched but always welcomed her back with warmth and kindness: '傷ついて(きずついて)実家に(じっかに)戻って(もどって)くる杏子(あんずこ)を、いつも(いつも)深い(ふかい)優しさと(やさしさと)温かい(あたたかい)スープで(すーぷで)迎え入れる(むかえいる)...父と(ちちと)娘の(むすめの)強い(つよい)絆(きずな)...'.",
      "ja": "文章の中に「傷ついて実家に戻ってくる杏子を、いつも深い優しさと温かいスープで迎え入れるのだった。この言葉にしなくてもお互いを理解し合う父と娘の強い絆の描写は、読者の涙を誘うのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_245",
    "type": "reading",
    "category": "graded_reader",
    "passage": "最後は(さいごは)、山海(やまみ)との(との)苦しい(くるしい)離婚(りこん)と破局を(はきょくお)経て(へて)、再び(ふたび)父親の(ちちおやの)平四郎の(へいしろうの)元で(もとで)杏子(あんずこ)が(が)新しい(あらたな)一歩を(いっぽお)踏み出す(ふみだす)場面で(ばめんで)物語は(ものは)終わる。挫折の(ざせつの)果てに(はてに)得られた(えられた)静かな(しずかな)生の(せいの)肯定(こうてい)と、室生(むろう)犀星(さいせい)独自の(どくとくの)哀愁(あいしゅう)あふれる美しい(うつくしい)日本語の(にほんごの)文体は(ぶんたいは)、近代(きんだい)日本の(にほんの)家族小説の(かぞくしょうせつの)金字塔として(きんじとうとして)、今なお高く(たかく)評価されている(ひょうかされている)。",
    "pronunciation": "さいご は、やまみ との くるしい りこん と はきょく を へて、ふたたび ちちおや の へいしろう の もと で あんずっこ が あらたな いっぽ を ふみだす ばめん で ものがたり は おわる。",
    "question": "『杏っ子』の結末において、杏子はどのような試練を経て、最終的にどこで再起を誓いましたか。",
    "answers": ["山海との(やまみとの)離婚(りこん)と破局を経て、再び父親の平四郎の元で(もとで)新たな一歩を踏み出した"],
    "wrong_answers": ["『細雪(ささめゆき)』の(の)ように「山海との豪華な第二のお見合いに大成功し、京都の美しい桜の下でお花見をした」", "『走れメロス(はしれめろす)』の(の)ように「山賊を撃退してシラクスの刑場へ滑り込み、改心した王と共に総理大臣になった」", "『風立ちぬ(かぜたちぬ)』の(の)ように「八ヶ岳のサナトリウムの白い白樺林の中で、節子が眠るお墓の前に家を建てて住んだ」"],
    "english": "In the end, following the painful divorce and breakup with Yamami, the story concludes with Anzuko taking a new step forward once again by her father Heishiro's side. The quiet affirmation of life gained after setbacks, and Saisei Muro's uniquely melancholy and beautiful Japanese style, are highly acclaimed to this day as a monument of modern Japanese family fiction.",
    "japanese": "泥沼の離婚を経て、杏子は再び平四郎の元へと戻り、傷ついた翼を休めつつも自立した女性として新たな歩みを始める静かなる大団円です。",
    "explanation": {
      "en": "Anzuko returned to her father's side after a painful divorce to start anew: '山海(やまみ)との(との)苦しい(くるしい)離婚(りこん)と破局を(はきょくお)経て(へて)、再び(ふたび)父親の(ちちおやの)平四郎の(へいしろうの)元で(もとで)杏子(あんずこ)が(が)新しい(あらたな)一歩を(いっぽお)踏み出す(ふみだす)...'.",
      "ja": "文章の中に「最後は、山海との苦しい離婚と破局を経て、再び父親の平四郎の元で杏子が新しい一歩を踏み出す場面で物語は終わる」とあります。"
    }
  }
];

const story50 = [
  {
    "id": "gr_n2_246",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『三四郎(さんしろう)』は、明治時代(めいじじだい)に夏目漱石(なつめそうせき)によって書かれた(かかれた)、近代化(きんだいか)する東京の(とうきょうの)なかで若者の(わかものの)青春の(せいしゅんの)憧れと(あこがれと)戸惑いを(とまどいお)描いた(えがいた)不朽の名作(ふきゅうのめいさく)である。九州の(きゅうしゅうの)田舎から(いなかから)上京した(じょうきょうした)純朴な(じゅんぼくな)青年(せいねん)・小川三四郎(おがわさんしろう)は、東京帝国大学(とうきょうていこくだいがく)に入学(にゅうがく)し、それまでの(それまでの)田舎(いなか)とは(とは)まったく異なる(ことなる)洗練(せんれん)された「都会の(とかいの)新世界(しんせかい)」に深い(ふかい)カルチャーショックを(かるちゃーしょっくお)受けるのだった。",
    "pronunciation": "さんしろう は、めいじじだい に なつめそうせき によって かかれた、きんだいか する とうきょう の なか で わかもの の せいしゅん の あこがれ と とまどい を えがいた ふきゅう の めいさく である。きゅうしゅう の いなか から じょうきょう した じゅんぼくな せいねん おがわさんしろう は...",
    "question": "『三四郎』の主人公である純朴な青年の名前と、彼が上京して入学した大学の名前は何ですか。",
    "answers": ["青年の名前は「小川(おがわ)三四郎(さんしろう)」で、大学は「東京帝国大学(とうきょうていこくだいがく)」"],
    "wrong_answers": ["青年の名前は「長井代助」で、大学は「テキサス開拓学校」", "青年の名前は「恩地喜多八」で、大学は「八ヶ岳サナトリウム」", "青年の名前は「ナブー・アヘ・エルバ」で、大学は「アッシリア書庫学校」"],
    "english": "'Sanshiro' is an immortal masterpiece written by Natsume Soseki during the Meiji period, portraying the yearning and bewilderment of youth in a modernizing Tokyo. Sanshiro Ogawa, a naive young man who came up to Tokyo from the countryside of Kyushu, enrolled in Tokyo Imperial University, receiving a deep culture shock at the sophisticated 'new world of the city' entirely different from his rural home.",
    "japanese": "夏目漱石の前期三部作の第一作『三四郎』。九州から上京した純朴な学生・小川三四郎が、東京という巨大な知的都会空間と、出会う様々な人々の思想に揺れ動く青春小説です。",
    "explanation": {
      "en": "Sanshiro Ogawa enrolled in Tokyo Imperial University: '純朴な(じゅんぼくな)青年(せいねん)・小川三四郎(おがわさんしろう)は、東京帝国大学(とうきょうていこくだいがく)に入学(にゅうがく)...'.",
      "ja": "文章の中に「九州の田舎から上京した純朴な青年・小川三四郎は、東京帝国大学に入学し」とあります。"
    }
  },
  {
    "id": "gr_n2_247",
    "type": "reading",
    "category": "graded_reader",
    "passage": "大学で(だいがくで)三四郎(さんしろう)は、世渡り上手で(よわたりじょうずで)皮肉屋の(ひにくやの)友人(ゆうじん)・与次郎(よじろう)や、独自の研究を(けんきゅうお)続ける(つづける)風変わりな(ふうがわりな)理科の(りかの)研究者(けんきゅうしゃ)・野々宮(ののみや)、そして(および)西洋の(せいようの)自由な(じゆうな)個人主義思想を(しそうお)語る(かたる)偉大な(いだいな)思想家(しそうか)・広田先生に(ひろたせんせいに)出会う(であう)。彼らの(かれらの)語る(かたる)新しい(あたらしい)思想や(しそうや)学問(がくもん)は、田舎(いなか)の(の)古い(ふるい)モラル(もらる)のなかで育った(そだった)三四郎(さんしろう)に、世界は(せかいは)自分の(じぶんの)想像(そうぞう)よりもはるかに(はるかに)広く(ひろく)複雑(ふくざつ)であるという事実(じじつ)を教えてくれる(おしえてくれる)のだった。",
    "pronunciation": "だいがく で さんしろう は、よわたりじょうず で ひにくや の ゆうじん よじろう や、どくじ の けんきゅう を つづける ふうがわりな りか の けんきゅうしゃ ののみや、および せいよう の じゆうな こじんしゅぎ しそう を かたる いだいな しそうか ひろたせんせい に であう。",
    "question": "大学のなかで三四郎が出会った、自由な個人主義を語る偉大な先生の名前は何ですか。",
    "answers": ["「広田(ひろた)先生(せんせい)」"],
    "wrong_answers": ["『破戒(はかい)』の(の)「猪子蓮太郎先生」", "『生れ出づる悩み(うまれいづるなやみ)』の(の)「木本先生」", "『高野聖(こうやひじり)』の(の)「宗朝先生」"],
    "english": "At the university, Sanshiro encounters Yojiro, a cynical yet tactful friend; Nonomiya, an eccentric science researcher conducting unique studies; and Professor Hirota, a grand intellectual who speaks of Western free individualism. The new thoughts and studies they discussed taught Sanshiro, raised within old rural morals, that the world is far broader and more complex than his imagination.",
    "japanese": "三四郎は、皮肉屋の同級生・与次郎、科学者の野々宮、そして冷徹な知性で近代日本を冷評する哲人・広田先生らの思想に知的な刺激を受けます。",
    "explanation": {
      "en": "Professor Hirota taught him Western individualism: '西洋の(せいようの)自由な(じゆうな)個人主義思想を(しそうお)語る(かたる)偉大な(いだいな)思想家(しそうか)・広田先生(ひろたせんせいに)出会う(であう)...'.",
      "ja": "文章の中に「および西洋の自由な個人主義思想を語る偉大な思想家・広田先生に出会う」とあります。"
    }
  },
  {
    "id": "gr_n2_248",
    "type": "reading",
    "category": "graded_reader",
    "passage": "そんな三四郎(さんしろう)の(の)前に(まえに)、大学の(だいがくの)池の(いけの)ほとりで(ほとりで)、一人の(ひとりの)美しく(うつくしく)謎めいた(なぞめいた)若い(わかい)女性が(じょせいが)現れる(あらわれる)。彼女の(かのじょの)名前は(なまえは)里見美禰子(さとみみねこ)だった。美禰子(みねこ)は、田舎者の(いなかものの)三四郎(さんしろう)を(を)時に(ときに)からかい(からかい)、時に(ときに)優しく(やさしく)接する(せっする)など、翻弄する(ほんろうする)。三四郎(さんしろう)は彼女の(かのじょの)洗練(せんれん)された都会的な(とかいてきな)美しさに(うつくしさに)一瞬にして(いっしゅんにして)一目惚れ(ひとめぼれ)し、彼女への(かのじょへの)淡い(あわい)初恋(はつこい)を心に(こころに)抱くのだった。",
    "pronunciation": "そんな さんしろう の まえ に、だいがく の いけ の ほとり で、ひとり の うつくしく なぞめいた わかい じょせい が あらわれる。かのじょ の なまえ は さとみみねこ だった。みねこ は、いなかもの の さんしろう を...",
    "question": "三四郎が大学の池のほとりで出会い、一瞬にして一目惚れした美しいヒロインの名前は何ですか。",
    "answers": ["「里見(さとみ)美禰子(みねこ)」"],
    "wrong_answers": ["『潮騒(しおさい)』の(の)「宮田初江」", "『不如帰(ほととぎす)』の(の)「片岡浪子」", "『歌行燈(うたあんどん)』の(の)「お袖」"],
    "english": "Before such a Sanshiro, at the edge of the university pond, a beautiful and mysterious young woman appeared. Her name was Mineko Satomi. Mineko teased the country-bumpkin Sanshiro at times, and treated him gently at others, playing with him. Sanshiro fell in love with her sophisticated, urban beauty at first sight, harboring a faint first love in his heart.",
    "japanese": "東大の池（現在の「三四郎池」）のほとりで出会った里見美禰子。彼女の知的な色香と謎めいた言動に、三四郎は激しく魅了されていきます。",
    "explanation": {
      "en": "Ushimatsu met and fell in love with Mineko Satomi: '彼女の(かのじょの)名前は(なまえは)里見美禰子(さとみみねこ)だった。...三四郎(さんしろう)は彼女の(かのじょの)洗練(せんれん)された都会的な(とかいてきな)美しさに(うつくしさに)一瞬にして(いっしゅんにして)一目惚れ(ひとめぼれ)...'.",
      "ja": "文章の中に「彼女の名前は里見美禰子だった。...三四郎は彼女の洗練された都会的な美しさに一瞬にして一目惚れし、彼女への淡い初恋を心に抱くのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_249",
    "type": "reading",
    "category": "graded_reader",
    "passage": "美禰子(みねこ)は、三四郎に(さんしろうに)対して(たいして)、「ストレイ・シープ(すとれいしーぷ)」（迷える羊(まよえるひつじ)）という不思議な(ふしぎな)言葉を(ことばお)囁く(ささやく)。これは、急激な(きゅうげきな)西洋化(せいようか)のなかで、古い(ふるい)モラル(もらる)を失い(うしない)ながらも新しい(あたらしい)生き方を(いきかたお)見つけられず(みつけられず)に迷って(まよって)いる、自分自身や(じぶんじしんや)三四郎(さんしろう)などの(などの)近代の(きんだいの)若者たちを(わかものたちお)象徴(しょうちょう)していた。この「ストレイ・シープ(すとれいしーぷ)」というキーワードは(きーわーどは)、日本近代文学の(にほんきんだいぶんがくの)なかで最も(もっとも)高名な(こうめいな)比喩の(ひゆの)一つである。",
    "pronunciation": "みねこ は、さんしろう に たいして、すとれいしーぷ まよえるひつじ と いう ふしぎな ことば を ささやく。これ は、きゅうげきな せいようか の なか で、ふるい もらる を うしないながら も あたらしい いきかた を...",
    "question": "美禰子が三四郎に囁いた、近代化のなかで迷う若者たちを象徴する有名な言葉は何ですか。",
    "answers": ["「ストレイ・シープ(すとれいしーぷ)」（迷える羊(まよえるひつじ)）"],
    "wrong_answers": ["「風立ちぬ(かぜたちぬ)、いざ生きめやも(いきめやも)」", "「ああ、つらい、つらい。もう女(おんな)なんぞに生まれは(うまれは)しませんよ」", "「どっどど(どっどど) どどうど(どどうど) どどう(どどう)」"],
    "english": "Mineko whispers the mysterious words 'Stray Sheep' (mayoeruhitsuji) to Sanshiro. This symbolized modern youths like herself and Sanshiro, who had lost their old morals in the rapid Westernization but could not find a new way of living, wandering lost. This keyword 'Stray Sheep' is one of the most famous metaphors in modern Japanese literature.",
    "japanese": "美禰子が三四郎の耳元で囁く「ストレイ・シープ（迷える羊）」。封建社会と近代西洋化の過渡期の中で、自己のアイデンティティを見失う近代知識人の宿命を象徴するキーワードです。",
    "explanation": {
      "en": "She whispered 'Stray Sheep' to symbolize youth wandering in modern times: '美禰子(みねこ)は、三四郎に(さんしろうに)対して(たいして)、「ストレイ・シープ(すとれいしーぷ)」（迷える羊(まよえるひつじ)）という不思議な(ふしぎな)言葉を(ことばお)囁く(ささやく)...'.",
      "ja": "文章の中に「美禰子は、三四郎に対して、『ストレイ・シープ』（迷える羊）という不思議な言葉を囁く。これは、急激な西洋化のなかで、古いモラルを失いながらも新しい生き方を見つけられずに迷っている、自分自身や三四郎などの近代の若者たちを象徴していた」とあります。"
    }
  },
  {
    "id": "gr_n2_250",
    "type": "reading",
    "category": "graded_reader",
    "passage": "しかし、純朴な(じゅんぼくな)三四郎(さんしろう)は(は)美禰子の(みねこの)心を(こころお)つかむ(つかむ)ことができず、彼女は(かのじょは)家柄の(いえがらの)良い(よい)別の(べつの)男性と(だんせいと)結婚を(けっこんお)決めて(きめて)しまう。彼女が(かのじょが)別の(べつの)男性のもとへ(のもとへ)嫁ぐ(とつぐ)日(ひ)、「私(わたし)」が描いた(えがいた)美禰子の(みねこの)絵の(えの)前で(まえで)、三四郎(さんしろう)が「ストレイ・シープ(すとれいしーぷ)……」と一人で(ひとりで)呟く(つぶやく)切ない(せつない)ラストは(らすとは)、青春の(せいしゅんの)甘く(あまく)切ない(せつない)敗北として(はいぼくとして)読者に(どくしゃに)深い(ふかい)余韻(よいん)を残す。漱石の(そうせきの)青春三部作の(せいしゅんさんぶさくの)不朽の第一作として(だいいっさくとして)、今なお最も多くの(もっともおおくの)読者に(どくしゃに)愛され続けている(あいされつづけている)。",
    "pronunciation": "しかし、じゅんぼくな さんしろう は みねこ の こころ を つかむ こと が できず、かのじょ は いえがら の よい べつ の だんせい と けっこん を きめてしまう。",
    "question": "『三四郎』の切ない結末において、美禰子は最終的にどうなり、三四郎は一人で何と呟きましたか。",
    "answers": ["美禰子(みねこ)は別の男性と結婚し、三四郎は「ストレイ・シープ(すとれいしーぷ)……」と呟いた"],
    "wrong_answers": ["美禰子は(みねこは)激しい台風で川に落とされて水死し、三四郎は「どっどど どどうど」と呟いた", "美禰子は(みねこは)結核のため逗子の海岸で急死し、三四郎は「女には生まれまい」と呟いた", "美禰子は(みねこは)文字の粘土板に押し潰されて死に、三四郎は「文字の精霊め！」と呟いた"],
    "english": "However, the naive Sanshiro could not win Mineko's heart, and she decided to marry another man of good family lineage. On the day she married the other man, before a painting of Mineko drawn by 'I,' Sanshiro's sad ending of whispering 'Stray Sheep...' alone leaves a deep, sweet yet painful resonance of youth's defeat. As Soseki's immortal first work of his youth trilogy, it remains most beloved by many readers even today.",
    "japanese": "三四郎の消極性ゆえに恋は成就せず、美禰子は兄の友人である紳士と結婚してしまいます。彼女の描かれた絵の前で、三四郎が「ストレイ・シープ、ストレイ・シープ」と呟き失恋を噛み締める、青春の敗北を切り取った不朽の名作です。",
    "explanation": {
      "en": "Mineko married another man, and Sanshiro was left whispering 'Stray Sheep...': '彼女は(かのじょは)家柄の(いえがらの)良い(よい)別の(べつの)男性と(だんせいと)結婚を(けっこんお)決めて(きめて)しまう。...三四郎(さんしろう)が「ストレイ・シープ(すとれいしーぷ)……」と一人で(ひとりで)呟く(つぶやく)切ない(せつない)ラスト...'.",
      "ja": "文章の中に「しかし、純朴な三四郎は美禰子の心をつかむことができず、彼女は家柄の良い別の男性と結婚を決めてしまう。...三四郎が『ストレイ・シープ……』と一人で呟く切ないラスト」とあります。"
    }
  }
];

cache.n2['46'] = story46;
cache.n2['47'] = story47;
cache.n2['48'] = story48;
cache.n2['49'] = story49;
cache.n2['50'] = story50;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log('Successfully appended stories 46 to 50 for N2 to cache!');
