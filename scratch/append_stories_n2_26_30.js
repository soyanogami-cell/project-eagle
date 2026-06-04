import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

const story26 = [
  {
    "id": "gr_n2_126",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『武蔵野(むさしの)』は、明治時代(めいじじだい)に国木田独歩(くにきだどっぽ)によって書かれた(かかれた)、自然主義文学(しぜんしゅぎぶんがく)の先駆者(せんくしゃ)としての名作(めいさく)である。独歩(どっぽ)は、かつて多くの(おおくの)人々(ひとびと)がただの荒野(こうや)と見なして(みなして)いた武蔵野の(むさしのの)雑木林に(ぞうきばやしに)、西洋的な(せいようてきな)自然観察(しぜんかんさつ)の目(め)を通して(とおして)比類なき(ひるいないき)美(び)を見出し(みいだし)、それを瑞々しい(みずみずしい)詩的な(してきな)散文で(さんぶんで)描き出した(えがきだした)。",
    "pronunciation": "むさしの は、めいじじだい に くねきだどっぽ によって かかれた、しぜんしゅぎぶんがく の せんくしゃ としての めいさく である。どっぽ は、かつて おおく の ひとびと が ただ の こうや と みなしていた むさしの の ぞうきばやし に、せいようてきな しぜんかんさつ の め を とおして ひるいない び を みいだし、それを みずみずしい してきな さんぶん で えがきだした。",
    "question": "国木田独歩は、かつて荒野と見なされていた武蔵野の何に美を見出しましたか。",
    "answers": ["武蔵野の(むさしのの)雑木林(ぞうきばやし)に、比類なき(ひるいないき)美(び)を見出した"],
    "wrong_answers": ["『金閣寺(きんかくじ)』の(の)ように(ように)炎に(ほのおに)包まれる(つつまれる)お寺に、比類なき(ひるいないき)美(び)を見出した", "『不如帰(ほととぎす)』の(の)ように(ように)肺病で(はいびょうで)苦しむ(くるしむ)浪子の(なみこの)姿に、比類なき(ひるいないき)美(び)を見出した", "『たけくらべ』の(の)ように(ように)吉原の(よしわらの)遊廓で(ゆうかくで)髪上げを(かみあげお)する美登利に、比類なき(ひるいないき)美(び)を見出した"],
    "english": "'Musashino' is a masterpiece of modern Japanese literature written by Doppo Kunikida during the Meiji period, serving as a pioneer of naturalism. Through a Western eye of natural observation, Doppo found an incomparable beauty in the deciduous forests of Musashino, which many people previously regarded merely as a wasteland, and portrayed it in fresh, poetic prose.",
    "japanese": "国木田独歩の『武蔵野』は、それまで見過ごされていた武蔵野の雑木林の自然美に光を当て、叙情的な文体で描いた日本の自然描写文学の金字塔です。",
    "explanation": {
      "en": "Doppo discovered extraordinary beauty in the deciduous forests of Musashino: '武蔵野の(むさしのの)雑木林に(ぞうきばやしに)...比類なき(ひるいないき)美(び)を見出し(みいだし)...'.",
      "ja": "文章の中に「独歩は、かつて多くの人々がただの荒野と見なしていた武蔵野の雑木林に、西洋的な自然観察の目を通して比類なき美を見出し」とあります。"
    }
  },
  {
    "id": "gr_n2_127",
    "type": "reading",
    "category": "graded_reader",
    "passage": "独歩(どっぽ)が絶賛(ぜっさん)するのは、武蔵野の(むさしのの)あちこちを流れる(ながれる)清水や(しみずや)小さな(ちいさな)川の(かわの)美しさ(うつくしさ)である。林の(はやしの)奥から(おくから)湧き出る(わきでる)冷たい(つめたい)水は(みずは)、木々の(きぎの)影を(かげお)映し(うつし)ながら静かに(しずかに)流れ(ながれ)、周囲の(しゅういの)野草や(やそうや)農家を(のうかお)潤して(うるおして)いる。人工的な(じんこうてきな)庭園の(ていえんの)美(び)とは異なり(ことなり)、自然が(しぜんが)そのまま作り出した(つくりだした)流れる(ながれる)水(みず)と緑の(みどりの)調和が(ちょうわが)、訪れる(おとずれる)者の(ものの)心を(こころお)穏やかに(おだやかに)癒す(いやす)のだった。",
    "pronunciation": "どっぽ が ぜっさん するのは、むさしの の あちこち を ながれる しみず や ちいさな かわ の うつくしさ である。はやし の おく から わきでる つめたい みず は、きぎ の かげ を うつし ながら しずかに ながれ、しゅうい の やそう や のうか を うるおして いる。",
    "question": "武蔵野のあちこちを流れる清水や小さな川は、どのような美しさを持っていますか。",
    "answers": ["自然が(しぜんが)そのまま作り出した(つくりだした)、流れる(ながれる)水と緑の(みどりの)穏やかな(おだやかな)調和の美"],
    "wrong_answers": ["『金閣寺(きんかくじ)』の(の)ように(ように)「人間が(にんげんが)造った(つくった)完璧な(かんぺきな)金色の(きんいろの)建築の美」", "『それから』の(の)ように(ように)「炎天下の(えんてんかの)東京の(とうきょうの)アスファルトに(あすふぁるとに)照り返す熱気の美」", "『蜜柑(みかん)』の(の)ように(ように)「トンネルの(とんねるの)中で(なかで)汽車の(きしゃの)窓から(まどから)吹き抜ける黒い煙の美」"],
    "english": "Doppo highly praises the beauty of the spring water and small streams flowing throughout Musashino. The cold water gushing from deep within the forest flows quietly, reflecting the shadows of the trees, moistening surrounding wild herbs and farmhouses. Unlike artificial garden beauty, the harmony of flowing water and greenery directly created by nature gently healed the hearts of visitors.",
    "japanese": "独歩は、雑木林の奥から湧き出て林の中を縫うように流れる清水や小川の素朴な美しさを賛美し、それが人工庭園にはない自然本来の癒やしであると説きます。",
    "explanation": {
      "en": "The streams present a harmonious beauty of natural water and greenery: '自然が(しぜんが)そのまま作り出した(つくりだした)流れる(ながれる)水(みず)と緑の(みどりの)調和(ちょうわ)...'.",
      "ja": "文章の中に「人工的な庭園の美とは異なり、自然がそのまま作り出した流れる水と緑の調和が、訪れる者の心を穏やかに癒すのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_128",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『武蔵野(むさしの)』のなかで最も(もっとも)有名な(ゆうめいな)描写は(びょうしゃは)、秋(あき)から冬(ふゆ)にかけて林(はやし)を彩る(いろどる)「落葉(らくよう)の雨(あめ)」と、風の音(かぜのおと)である。風が(かぜが)雑木林を(ぞうきばやしお)吹き抜ける(ふきぬける)とき、無数の(むすうの)木の葉が(このはが)一斉に(いっせいに)擦れ合い(すれあい)、まるで本物の(ほんものの)雨が(あめが)降って(ふって)いるかのような不思議な(ふしぎな)音(おと)を響かせる(ひびかせる)。この「落葉の(らくようの)雨の音(あめのおと)」に耳を(みみを)澄ませ(すませ)ながら林を(はやしお)歩く(あるく)ことは、独歩にとって(どっぽにとって)至高の(しこうの)喜び(よろこび)であった。",
    "pronunciation": "むさしの の なか で もっとも ゆうめいな びょうしゃ は、あき から ふゆ に かけて はやし を いろどる らくよう の あめ と、かぜ の おと である。かぜ が ぞうきばやし を ふきぬける とき、むすう の このは が いっせい に すれあい、まるで ほんもの の あめ が ふっている かのような ふしぎな おと を ひびかせる。",
    "question": "秋から冬にかけて、風が雑木林を吹き抜けるとき、どのような不思議な音が響きますか。",
    "answers": ["無数の(むすうの)木の葉が(このはが)擦れ合って(すれあって)響く(ひびく)「落葉の(らくようの)雨の音(あめのおと)」"],
    "wrong_answers": ["『走れメロス(はしれめろす)』の(の)ように(ように)「川の(かわの)氾濫で(はんらんで)激流が(げきりゅうが)うなりを(うなりお)上げる太鼓の音」", "『李陵(りりょう)』の(の)ように(ように)「匈奴の(きょうどの)大軍が(たいぐんが)放つ(はなつ)無数の(むすうの)矢が(やが)空を(そらお)引き裂く音」", "『不如帰(ほととぎす)』の(の)ように(ように)「逗子の(ずしの)海岸で(かいがんで)打ち寄せる(うちよせる)冷たい(つめたい)冬の波の音」"],
    "english": "The most famous description in 'Musashino' is the sound of the wind and the 'rain of falling leaves' that colors the woods from autumn to winter. When the wind blows through the deciduous forests, countless leaves rustle all at once, echoing a mysterious sound that sounds as if real rain were falling. Strolling through the forest while listening to this 'rain of falling leaves' was the supreme pleasure for Doppo.",
    "japanese": "林に風が通る際、枯れ葉が一斉に擦れ合って鳴らす「落葉の雨」の音の描写は極めて有名であり、独歩が最も愛した自然の音楽です。",
    "explanation": {
      "en": "The rustling leaves sound like rain: '風が(かぜが)雑木林を(ぞうきばやしお)吹き抜ける(ふきぬける)とき...まるで本物の(ほんものの)雨が(あめが)降って(ふって)いるかのような不思議な(ふしぎな)音(おと)...'.",
      "ja": "文章の中に「風が雑木林を吹き抜けるとき、無数の木の葉が一斉に擦れ合い、まるで本物の雨が降っているかのような不思議な音を響かせる。この『落葉の雨の音』に耳を澄ませ」とあります。"
    }
  },
  {
    "id": "gr_n2_129",
    "type": "reading",
    "category": "graded_reader",
    "passage": "独歩(どっぽ)は、月光(げっこう)に照らされた(てらされた)夜の(よるの)武蔵野や(むさしのや)、夕暮れ時の(ゆうぐれどきの)幻想的な(げんそうてきな)美しさも(うつくしさも)描いている(えがいている)。夕日が(ゆうひが)雑木林の(ぞうきばやしの)枝の(えだの)隙間から(すきまから)差し込み(さしこみ)、空が(そらが)茜色から(あかねいろから)深い(ふかい)紫へと(むらさきへと)変化(へんか)していく時間(じかん)、林は(はやしは)静寂に(せいじゃくに)包まれる(つつまれる)。そして月が(つきが)昇る(のぼる)と、木々の(きぎの)影が(かげが)地面に(じめんに)美しい(うつくしい)レースのような(れーそのような)模様を(もようお)描きだし(えがきだし)、まるで別世界(べつせかい)に迷い込んだ(まよいこんだ)ような感覚(かんかく)を抱かせるのだった。",
    "pronunciation": "どっぽ は、げっこう に てらされた よる の むさしの や、ゆうぐれどき の げんそうてきな うつくしさ も えがいている。ゆうひ が ぞうきばやし の えだ の すきま から さしこみ、そら が あかねいろ から ふかい むらさき へ と へんか していく じかん、はやし は せいじゃく に つつまれる。",
    "question": "夜になり月が昇ったとき、武蔵野の林の地面にはどのような景色が現れますか。",
    "answers": ["木々の(きぎの)影が(かげが)地面に(じめんに)美しい(うつくしい)レースのような(れーそのような)模様(もよう)を描きだす景色"],
    "wrong_answers": ["『金閣寺(きんかくじ)』の(の)ように(ように)「激しい(はげしく)燃え盛る(もえさかる)炎が(ほのおが)あたり一面を(いちめんお)真っ赤に(まっかに)染め上げる景色」", "『蜜柑(みかん)』の(の)ように(ように)「汽車の(きしゃの)窓から(まどから)投げられた(なげられた)オレンジ色の(おれんじいろの)蜜柑が(みかんが)転がる景色」", "『たけくらべ』の(の)ように(ように)「霜の(しもの)降る(ふる)朝の(あさの)冷たい(つめたい)門の(もんの)前に(まえに)一輪の水仙が(すいせんが)落ちている景色」"],
    "english": "Doppo also depicts the fantastical beauty of Musashino at dusk and during the night illuminated by moonlight. When the setting sun shines through the branches of the deciduous trees, and the sky changes from madder red to deep purple, the forest is wrapped in silence. As the moon rises, the shadows of the trees cast beautiful lace-like patterns on the ground, making one feel as if they have wandered into another world.",
    "japanese": "夕暮れから月夜へと移り変わる武蔵野の光と影のコントラストを捉え、月光が木々の枝を通して地面に投射する精緻な影の美を描写しています。",
    "explanation": {
      "en": "The shadows of the trees cast a beautiful lace-like pattern on the ground: '月が(つきが)昇る(のぼる)と、木々の(きぎの)影が(かげが)地面に(じめんに)美しい(うつくしい)レースのような(れーそのような)模様を(もようお)描きだし(えがきだし)...'.",
      "ja": "文章の中に「そして月が昇ると、木々の影が地面に美しいレースのような模様を描きだし、まるで別世界に迷い込んだような感覚を抱かせるのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_130",
    "type": "reading",
    "category": "graded_reader",
    "passage": "独歩(どっぽ)が『武蔵野(むさしの)』を通じて(つうじて)人々に(ひとびとに)伝えたかった(つたえたかった)のは、近代化(きんだいか)のなかで失われ(うしなわれ)ゆく「ありのままの自然(しぜん)の美しさ(うつくしさ)」への賛歌(さんか)である。都会の(とかいの)喧騒から(けんそうから)離れ(はなれ)、自然と(しぜんと)一体に(いったいに)なってその息吹を(いぶきお)感じる(かんじる)ことこそが、人間に(にんげんに)とって本当の(ほんとうの)豊かさ(ゆたかさ)であると彼は(かれは)語りかけた(かたりかけた)。明治(めいじ)の自然(しぜん)の美(び)を瑞々しく(みずみずしく)捉えた(とらえた)この作品は(さくひんは)、今なお多くの(おおくの)読者に(どくしゃに)深い(ふかい)感動を(かんどうお)与え続けている(あたえつづけている)。",
    "pronunciation": "どっぽ が むさしの を つうじて ひとびと に つたえたかった のは、きんだいか の なか で うしなわれゆく ありのまま の しぜん の うつくしさ へ の さんか である。とかい の けんそう から はなれ、しぜん と いったい に なって その いぶき を かんじる こと こそ が、にんげん に とって ほんとう の ゆたかさ である と かれ は かたりかけた。",
    "question": "国木田独歩が『武蔵野』を通じて読者に語りかけた、人間にとって本当の豊かさとは何ですか。",
    "answers": ["都会の(とかいの)喧騒(けんそう)から離れ(はなれ)、ありのままの自然と(しぜんと)一体に(いったいに)なってその息吹を(いぶきお)感じる(かんじる)こと"],
    "wrong_answers": ["『それから』の(の)ように(ように)「三十歳(さんじゅっさい)になっても定職を(ていしょくお)持たず(もたず)、実家の(じっかの)金で(かねで)高等遊民(こうとうゆうみん)として暮らす(くらす)こと」", "『金閣寺(きんかくじ)』の(の)ように(ように)「絶対的な(ぜったいてきな)美の(びの)象徴である(しょうちょうである)お寺を燃やして(もやして)、裏山で(うらやまで)生き延びる(いきのびる)こと」", "『不如帰(ほととぎす)』の(の)ように(ように)「厳しい(きびしい)義母の(ぎぼの)陰謀に(いんぼうに)耐えかねて(たえかねて)、逗子の(ずしの)海で(うみで)泣き崩れる(なきくずれる)こと」"],
    "english": "What Doppo wished to convey through 'Musashino' was a hymn to the 'beauty of nature as it is,' which was being lost amidst modernization. He addressed that separating oneself from the city's bustle, uniting with nature, and feeling its breath is the true richness for humans. This work, capturing Meiji's natural beauty freshly, continues to deeply move many readers even today.",
    "japanese": "独歩は、文明化の中で急速に失われつつあるありのままの自然を愛おしみ、自然との交感こそが人間精神の救済と本当の充足をもたらすと熱く語りかけています。",
    "explanation": {
      "en": "True richness lies in escaping the city and feeling the breath of nature: 'ありのままの自然(しぜん)の美しさ(うつくしさ)」への賛歌(さんか)...自然と(しぜんと)一体に(いったいに)なってその息吹を(いぶきお)感じる(かんじる)ことこそが...本当の(ほんとうの)豊かさ(ゆたかさ)...'.",
      "ja": "文章の中に「都会の喧騒から離れ、自然と一体になってその息吹を感じることこそが、人間にとって本当の豊かさであると彼は語りかけた」とあります。"
    }
  }
];

const story27 = [
  {
    "id": "gr_n2_131",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『蜜柑(みかん)』は、大正時代(たいしょうじだい)に芥川龍之介(あくたがわりゅうのすけ)によって書かれた(かかれた)、日常の(にちじょうの)陰鬱な(いんうつな)気分(きぶん)が一瞬の(いっしゅんの)美しい(うつくしい)出来事によって(できごとによって)救われる(すくわれる)様を描いた(えがいた)珠玉の(しゅぎょくの)短編小説(たんぺんしょうせつ)である。主人公の(しゅじんこうの)「私(わたし)」は、不可解な(ふかかいな)人生の(じんせいの)疲れ(つかれ)と退屈さを(たいくつさを)抱え(かかえ)ながら、どんよりとした曇り空の(くもりぞらの)日(ひ)に、横須賀から(よこすかから)出発する(しゅっぱつする)汽車の(きしゃの)二等客車に(にとうきゃくしゃに)乗り込んだ(のりこんだ)。",
    "pronunciation": "みかん は、たいしょうじだい に あくたがわりゅうのすけ によって かかれた、にちじょう の いんうつな きぶん が いっしゅん の うつくしい できごと によって すくわれる さま を えがいた しゅぎょく の たんぺんしょうせつ である。しゅじんこう の わたし は...",
    "question": "『蜜柑』の主人公の「私」は、どのような気分を抱えながら汽車の客車に乗り込みましたか。",
    "answers": ["不可解(ふかかい)な人生(じんせい)の疲れ(つかれ)と、陰鬱(いんうつ)な退屈さ(たいくつさ)を抱えながら"],
    "wrong_answers": ["『走れメロス(はしれめろす)』の(の)ように(ように)「親友を(しんゆうお)裏切って(うらぎって)しまったという激しい(はげしい)後悔(こうかい)」を抱えながら", "『李陵(りりょう)』の(の)ように(ように)「武帝の(ぶていの)命令で(めいれいで)宮刑に(きゅうけいに)処される(しょされる)という恐ろしい(おそろしい)恐怖(きょうふ)」を抱えながら", "『不如帰(ほととぎす)』の(の)ように(ように)「冷酷な(れいこくな)義母によって(によって)無理やり(むりやり)離婚(りこん)させられるという悲哀(ひあい)」を抱えながら"],
    "english": "'Mandarin Oranges' (Mikan) is a gem of a short story written by Ryunosuke Akutagawa during the Taisho period, depicting how a daily gloomy mood is rescued by a single moment of a beautiful event. The protagonist, 'I,' carrying an inexplicable fatigue of life and tediousness, boarded a second-class carriage of a train departing from Yokosuka on a dull, overcast day.",
    "japanese": "芥川龍之介の傑作短編『蜜柑』は、人生の倦怠と陰鬱に沈む語り手が、汽車の客車で乗り合わせた貧しい少女の意外な行動によって、精神の救済を得る瞬間を切り取った作品です。",
    "explanation": {
      "en": "The narrator boarded the train carrying an inexplicable fatigue and gloominess: '不可解な(ふかかいな)人生の(じんせいの)疲れ(つかれ)と退屈さを(たいくつさを)抱え(かかえ)ながら...'.",
      "ja": "文章の中に「主人公の『私』は、不可解な人生の疲れと退屈さを抱えながら、どんよりとした曇り空の日に、横須賀から出発する汽車の二等客車に乗り込んだ」とあります。"
    }
  },
  {
    "id": "gr_n2_132",
    "type": "reading",
    "category": "graded_reader",
    "passage": "汽車の(きしゃの)発車間際に(はっしゃまぎわに)、一人の(ひとりの)貧しい(まずしい)田舎の(いなかの)少女が(しょうじょが)駆け込んできた(かけこんできた)。少女の(しょうじょの)肌は(はだは)あかぎれで(あかぎれで)荒れ(あれ)、薄汚れた(うすぎたない)衣服を(いふくお)着ており(きており)、品のない(しなのない)様子だった。不機嫌な(ふきげんな)「私(わたし)」は、この泥臭い(どろくさい)少女が(しょうじょが)同じ(おなじ)二等客車に(にとうきゃくしゃに)乗ってきた(のってきた)ことに強い(つよい)不快感を(ふかいかんお)抱き(いだき)、彼女を(かのじょお)冷ややかな(ひややかな)目(め)で見つめ(みつめ)ながら、新聞を(しんぶんお)広げて(ひろげて)再び(ふたたび)退屈な(たいくつな)思考に(しこうに)沈むのだった。",
    "pronunciation": "きしゃ の はっしゃまぎわ に、ひとり の まずしい いなか の しょうじょ が かけこんできた。しょうじょ の はだ は あかぎれ で あれ、うすぎたない いふく を きており、しなのない ようす だった。ふきげんな わたし は、この どろくさい しょうじょ が...",
    "question": "客車に駆け込んできた少女はどのような様子で、「私」は彼女に対してどのような感情を抱きましたか。",
    "answers": ["あかぎれで荒れた肌(はだ)と薄汚れた衣服(いふく)の少女で、「私」は強い不快感(ふかいかん)を抱いた"],
    "wrong_answers": ["『細雪(ささめゆき)』の(の)ように(ように)豪華な(ごうかな)振袖を(ふりそでお)着た上品な(じょうひんな)美女で、「私」は一目惚れ(ひとめぼれ)した", "『たけくらべ』の(の)ように(ように)勝ち気で(かちきで)美しい(うつくしい)髪型を(かみがたお)した少女で、「私」は懐かしさを(なつかしさを)抱いた", "『友情(ゆうじょう)』の(の)ように(ように)大宮を(おおみやお)追いかけて(おいかけて)パリへ(ぱりへ)留学(りゅうがく)する情熱的な(じょうねつてきな)女性で、「私」は敬意を(けいいお)抱いた"],
    "english": "Just before the train started, a poor country girl rushed in. The girl's skin was chapped and rough, and she wore dirty clothes, looking rather vulgar. The grumpy 'I' felt strong displeasure that this rustic girl boarded the same second-class carriage, staring coldly at her, then spread the newspaper and sank back into boring thoughts.",
    "japanese": "発車直前に乗り込んできたのは、赤切れの手と煤けた着物を持つ見窄らしい田舎の娘であり、語り手は彼女の野暮ったさに露骨な嫌悪と軽蔑を覚えます。",
    "explanation": {
      "en": "The girl had rough skin and dirty clothes, causing displeasure in the narrator: '少女の(しょうじょの)肌は(はだは)あかぎれで(あかぎれで)荒れ(あれ)、薄汚れた(うすぎたない)衣服を(いふくお)着ており...強い(つよい)不快感を(ふかいかんお)抱き(いだき)...'.",
      "ja": "文章の中に「少女の肌はあかぎれで荒れ、薄汚れた衣服を着ており、品のない様子だった。不機嫌な『私』は、この泥臭い少女が同じ二等客車に乗ってきたことに強い不快感を抱き」とあります。"
    }
  },
  {
    "id": "gr_n2_133",
    "type": "reading",
    "category": "graded_reader",
    "passage": "汽車(きしゃ)がいくつもの(いくつもの)暗い(くらい)トンネルに(とんねるに)差し掛かった(さしかかった)とき、客車(きゃくしゃ)の中には(なかには)煤煙(ばいえん)（石炭の(せきたんの)黒い(くろい)煙(けむり)）が流れ込み(ながれこみ)、「私(わたし)」は息苦しさを(いきぐるしさを)感じて(かんじて)咳き込んだ(せきこんだ)。そのとき、少女は(しょうじょは)「私(わたし)」の視線を(しせんお)気にすることなく(きにすることなく)、必死の(ひっしの)形相で(ぎょうそうで)重たい(おもたい)汽車の(きしゃの)窓を開けようと(まどおあけようと)格闘し(かくとうし)始めた。なぜこんな煤煙の(ばいえんの)中で(なかで)窓を開ける(まどおあける)のか、「私(わたし)」は彼女の(かのじょの)行動が(こうどうが)まったく理解(りかい)できず、ますます腹を立てる(はらをたてる)のだった。",
    "pronunciation": "きしゃ が いくつも の くらい とんねる に さしかかった とき、きゃくしゃ の なか には ばいえん が ながれこみ、わたし は いきぐるしさ を かんじて せきこんだ。そのとき、しょうじょ は わたし の しせん を きにすることなく、ひっし の ぎょうそう で おもたい きしゃ の まど を あけようと かくとう しはじめた。",
    "question": "トンネルの中で煤煙が流れ込む中、少女が必死に始めた行動は何ですか。",
    "answers": ["「私」の(の)不快感(ふかいかん)を気にせず、必死(ひっし)に重たい汽車の窓を開けよう(まどおあけよう)とした"],
    "wrong_answers": ["『金閣寺(きんかくじ)』の(の)ように(ように)「マッチで(まっちで)汽車に(きしゃに)火を(ひお)放とう」とした", "『武蔵野(むさしの)』の(の)ように(ように)「落葉の(らくようの)雨の音を(おとお)聞くために(ために)客車を(きゃくしゃお)飛び降りよう」とした", "『たけくらべ』の(の)ように(ように)「信如の(しんにょの)ために(ために)紅い(あかい)端切れを(はぎれお)窓から(まどから)投げ捨てよう」とした"],
    "english": "When the train entered one of many dark tunnels, soot and smoke (coal smoke) flowed into the carriage, making 'I' feel choked and cough. At that moment, the girl, paying no attention to 'I's gaze, began struggling with all her might to open the heavy window of the carriage. 'I' could not understand at all why she would open the window in such heavy smoke, growing even more irritated.",
    "japanese": "汽車が煤煙の立ち込めるトンネルに入った際、少女が遮二無二窓を開けようとし、煤だらけの不快な空気が入ることに語り手はさらに憤慨します。",
    "explanation": {
      "en": "The girl ignored his annoyance and struggled to open the heavy train window: '少女は(しょうじょは)...必死の(ひっしの)形相で(ぎょうそうで)重たい(おもたい)汽車の(きしゃの)窓を開けようと(まどおあけようと)格闘し(かくとうし)始めた...'.",
      "ja": "文章の中に「少女は『私』の視線を気にすることなく、必死の形相で重たい汽車の窓を開けようと格闘し始めた」とあります。"
    }
  },
  {
    "id": "gr_n2_134",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ついに窓が(まどが)開いた(あいた)瞬間(しゅんかん)、汽車は(きしゃは)トンネルを(とんねるお)抜け出た(ぬけでた)。眩しい(まぶしい)日光の(にっこうの)なか、踏切の(ふみきりの)柵の(さくの)向こう(むこう)に、見送りに(みおくりに)来た(きた)三人の(さんにんの)幼い(おさない)弟たちが(おとうとたちが)立って(たって)いるのが見えた(みえた)。彼らは(かれらは)姉を(あねお)呼んで(よんで)歓声を(かんせいお)上げた(あげた)。そのとき、少女は(しょうじょは)窓から(まどから)身を(みを)乗り出し(のりだし)、暖かな(あたたかな)日の光を(ひのひかりお)浴びて(あびて)輝く(かがやく)五つ六つの(いつつむっつの)鮮やかな(あざやかな)黄金色の(こがねいろの)「蜜柑(みかん)」を、弟たちに(おとうとたちに)向けて(むけて)一斉に(いっせいに)投げた(なげた)のである。",
    "pronunciation": "ついに まど が あいた しゅんかん、きしゃ は とんねる を ぬけでた。まぶしい にっこう の なか、ふみきり の さく の むこう に、みおくり に きた さんにん の おさない おとうとたち が たっている のが みえた。そのとき、しょうじょ は まど から み を のりだし...",
    "question": "トンネルを抜けた瞬間、窓から身を乗り出した少女が、見送りに来た弟たちに投げた物は何ですか。",
    "answers": ["暖かな日の光を(ひのひかりお)浴びて(あびて)輝く(かがやく)黄金色(こがねいろ)の「蜜柑(みかん)」"],
    "wrong_answers": ["『檸檬(れもん)』の(の)ような「冷たく(つめたく)て丸い(まるい)爆弾としての(ばくだんとしての)レモン」", "『たけくらべ』の(の)ような「信如が(しんにょが)落とした(おとした)一輪の(いちりんの)水仙の(すいせんの)造花」", "『友情(ゆうじょう)』の(の)ような「大宮が(おおみやが)パリから(ぱりから)野島に(のじまに)宛てて(あてて)書いた(かいた)残酷な(ざんこくな)結婚報告の手紙」"],
    "english": "The moment the window finally opened, the train exited the tunnel. In the dazzling sunlight, three young brothers who had come to see her off were visible standing beyond the railroad crossing fence. They cheered, calling their sister. At that moment, the girl leaned out of the window and threw five or six brilliant golden 'mandarin oranges,' glowing under the warm sun, all at once toward her brothers.",
    "japanese": "トンネルを脱けた眩しい陽光の踏切前、見送りに立つ幼い弟たちへ向け、少女は窓からあかぎれの手で、光り輝く黄金色の「蜜柑」を惜しげもなく放り投げます。",
    "explanation": {
      "en": "The girl threw bright golden mandarin oranges to her brothers: '五つ六つの(いつつむっつの)鮮やかな(あざやかな)黄金色の(こがねいろの)「蜜柑(みかん)」を、弟たちに(おとうとたちに)向けて(むけて)一斉に(いっせいに)投げた(なげた)...'.",
      "ja": "文章の中に「少女は窓から身を乗り出し、暖かな日の光を浴びて輝く五つ六つの鮮やかな黄金色の『蜜柑』を、弟たちに向けて一斉に投げたのである」とあります。"
    }
  },
  {
    "id": "gr_n2_135",
    "type": "reading",
    "category": "graded_reader",
    "passage": "日の光を(ひのひかりお)受けて(うけて)宙を(ちゅうお)舞う(まう)黄金色の(こがねいろの)蜜柑(みかん)の美しさと(うつくしさと)、これから奉公(ほうこう)（働きに(はたらきに)行く(いく)こと）に出る(でる)姉の(あねの)健気な(けなげな)弟への(おとうとへの)愛情(あいじょう)に触れた(ふれた)とき、「私(わたし)」の心の中の(こころのなかの)陰鬱さは(いんうつさは)一瞬にして(いっしゅんにして)吹き飛んだ(ふきとんだ)。不可解な(ふかかいな)人生の(じんせいの)疲れ(つかれ)を忘れ(わすれ)、心から(こころから)感動(かんどう)した「私(わたし)」は、少女への(しょうじょへの)不快感を(ふかいかんお)恥じる(はじる)とともに、温かい(あたたかい)人間味(にんげんみ)を取り戻す(とりもどす)のだった。大正散文の(たいしょうさんぶんの)極致(きょくち)を示す名作である。",
    "pronunciation": "ひのひかり を うけて ちゅう を まう こがねいろ の みかん の うつくしさ と、これから ほうこう に でる あね の けなげな おとうと へ の あいじょう に ふれた とき、わたし の こころ の なか の いんうつさ は いっしゅん にして ふきとんだ。",
    "question": "黄金色の蜜柑の美しさと姉の健気な愛情に触れたとき、「私」の心にはどのような変化が起きましたか。",
    "answers": ["心の中(こころのなか)の陰鬱(いんうつ)さが一瞬(いっしゅん)で吹き飛び(ふきとび)、温かい(あたたかい)人間味(にんげんみ)を取り戻した"],
    "wrong_answers": ["『それから』の(の)ように(ように)「頭が(あたまが)真っ赤に(まっかに)燃える(もえる)ような狂気(きょうき)に襲われ(おそわれ)、東京の(とうきょうの)街頭へ(がいとうへ)走り出した」", "『金閣寺(きんかくじ)』の(の)ように(ように)「美への(びへの)執着が(しゅうちゃくが)ますます肥大化(ひだいか)し、この汽車を(きしゃお)燃やそうと(もやそうと)決意した」", "『不如帰(ほととぎす)』の(の)ように(ように)「もはや女には(おんなには)生まれまいと(うまれまいと)絶望し(ぜつぼうし)、逗子の(ずしの)波の(なみの)中に(なかに)身を投げた」"],
    "english": "Upon seeing the beauty of the golden oranges dancing in the air under the sun, and touching the sister's touching affection for her brothers as she left for domestic service, the gloominess in 'I's heart blew away in an instant. Forgetting the inexplicable fatigue of life and deeply moved, 'I' felt ashamed of the past displeasure toward the girl, regaining a warm humanity. A masterpiece showing the pinnacle of Taisho prose.",
    "japanese": "蜜柑の色彩の鮮やかさと、奉公へ行く姉の清らかな家族愛に打たれた語り手は、自らの狭量さを恥じ、人生の倦怠を忘れ、精神の蘇生を経験します。",
    "explanation": {
      "en": "The beautiful scene of oranges and the sister's love instantly cleared his gloomy mood: '「私(わたし)」の心の中の(こころのなかの)陰鬱さは(いんうつさは)一瞬にして(いっしゅんにして)吹き飛んだ...温かい(あたたかい)人間味(にんげんみ)を取り戻す(とりもどす)...'.",
      "ja": "文章の中に「『私』の心の中の陰鬱さは一瞬にして吹き飛んだ。不可解な人生の疲れを忘れ、心から感動した『私』は、少女への不快感を恥じるとともに、温かい人間味を取り戻すのだった」とあります。"
    }
  }
];

const story28 = [
  {
    "id": "gr_n2_136",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『不如帰(ほととぎす)』は、明治時代(めいじじだい)に徳冨蘆花(とくとみろか)によって書かれた(かかれた)、家制度の(いえせいどの)犠牲(ぎせい)となった女性の(じょせいの)悲恋(ひれん)と運命を描いた(えがいた)大ベストセラー(おおべすとせらー)小説(しょうせつ)である。美しい(うつくしい)陸軍少将の(りくぐんしょうしょうの)娘(むすめ)・浪子(なみこ)は、海軍少尉(かいぐんしょうい)の川島武男(かわしまたけお)と深く(ふかく)愛し合い(あいしあい)、めでたく結婚(けっこん)した。二人は(ふたりは)誰もが(だれもが)羨む(うらやむ)幸せな(しあわせな)新婚生活を(しんこんせいかつお)送って(おくって)いたが、過酷な(かこくな)運命の(うんめいの)影が(かげが)彼らに(かれらに)忍び寄って(しのびよって)いた。",
    "pronunciation": "ほととぎす は、めいじじだい に とくとみろか によって かかれた、いえせいど の ぎせい と なった じょせい の ひれん と うんめい を えがいた おおべすとせらー しょうせつ である。うつくしい りくぐんしょうしょう の むすめ なみこ は...",
    "question": "『不如帰』のヒロイン・浪子は、誰と結婚して幸せな新婚生活を送り始めましたか。",
    "answers": ["海軍少尉(かいぐんしょうい)の川島武男(かわしまたけお)"],
    "wrong_answers": ["『それから』の(の)定職を(ていしょくお)持たない(もたない)長井代助(ながいだいすけ)", "『友情(ゆうじょう)』の(の)脚本家を(きゃくほんかお)目指す(めざす)不器用な(ぶきような)野島(のじま)", "『金閣寺(きんかくじ)』の(の)吃音を(きつおんお)抱える(かかえる)修行僧の(しゅぎょうそうの)溝口(みぞぐち)"],
    "english": "'The Cuckoo' (Hototogisu) is a major best-selling novel written by Roka Tokutomi during the Meiji period, depicting the tragic love and fate of a woman victimized by the traditional family system. The beautiful Namiko, daughter of an army major general, fell deeply in love with Navy Sublieutenant Takeo Kawashima and happily married him. While they enjoyed a newlywed life envied by all, the shadow of a harsh fate was creeping up on them.",
    "japanese": "徳冨蘆花の『不如帰』は、明治期に社会現象を起こした悲恋小説であり、相思相愛で結ばれた川島武男と片岡浪子の若い夫婦が、封建的な「家」の論理によって引き裂かれる悲劇を描きます。",
    "explanation": {
      "en": "Namiko married Takeo Kawashima, a navy sublieutenant: '娘(むすめ)・浪子(なみこ)は、海軍少尉(かいぐんしょうい)の川島武男(かわしまたけお)と深く(ふかく)愛し合い(あいしあい)、めでたく結婚(けっこん)...'.",
      "ja": "文章の中に「美しい陸軍少将の娘・浪子は、海軍少尉の川島武男と深く愛し合い、めでたく結婚した」とあります。"
    }
  },
  {
    "id": "gr_n2_137",
    "type": "reading",
    "category": "graded_reader",
    "passage": "結婚後(けっこんご)しばらくして、浪子(なみこ)は当時(とうじ)の「不治の病(ふじのやまい)」とされた結核(けっかく)（肺病(はいびょう)）を患って(わずらって)しまう。夫の(おっとの)武男(たけお)は彼女を(かのじょお)深く(ふかく)気遣い(きづかい)、優しく(やさしく)看病(かんぼう)していた。しかし、日清戦争(にっしんせんそう)が勃発し(ぼっぱつし)、海軍の(かいぐんの)武男(たけお)は軍艦(ぐんかん)に乗って(のって)遠い(とおい)戦地へ(せんちへ)と出征する(しゅっせいする)ことになる。夫が(おっとが)不在の(ふざいの)なか、武男の(たけおの)母(はは)（浪子にとっての(なみこにとっての)義母(ぎぼ)）である冷酷な(れいこくな)しげは、病気の(びょうきの)浪子(なみこ)を激しく(はげしく)嫌悪し(けんおし)始めるのだった。",
    "pronunciation": "けっこんご しばらく して、なみこ は とうじ の ふじのやまい と された けっかく はいびょう を わずらってしまう。おっと の たけお は かのじょ を ふかく きづかい、やさしく かんぼう していた。しかし、にっしんせんそう が ぼっぱつ し...",
    "question": "浪子が結核を患った後、夫の武男が戦地へ出征した隙に、義母のしげは浪子に対してどうし始めましたか。",
    "answers": ["病気(びょうき)の浪子(なみこ)を激しく(はげしく)嫌悪(けんお)し、嫌がらせを始め出した"],
    "wrong_answers": ["『細雪(ささめゆき)』の(の)ように(ように)「京都の(きょうとの)美しい桜の(さくらの)お花見に連れて行こう」と優しく(やさしく)誘い出した", "『たけくらべ』の(の)ように(ように)「下駄の(げたの)鼻緒を(はなおお)直すための(なおすための)紅い(あかい)端切れを(はぎれお)投げてあげよう」と親切に接した", "『蜜柑(みかん)』の(の)ように(ように)「喉の(のどの)渇きを(かわきお)癒すために(ために)五つ六つの(いつつむっつの)黄金色の(こがねいろの)蜜柑を(みかんお)剥いてあげよう」と看病した"],
    "english": "Sometime after the marriage, Namiko fell ill with tuberculosis (lung disease), which was considered an 'incurable illness' at that time. Her husband, Takeo, cared for her deeply and nursed her gently. However, with the outbreak of the First Sino-Japanese War, Takeo, as a navy officer, had to deploy on a warship to a distant battlefield. In the husband's absence, Takeo's cold mother (Namiko's mother-in-law), Shige, began to intensely loathe the sick Namiko.",
    "japanese": "浪子は当時死病とされた結核に侵されます。夫の武男は優しく看病しますが、日清戦争で武男が戦地へ征った隙に、封建的な義母・しげは「家」の血統が汚れることを恐れ、浪子への排斥を開始します。",
    "explanation": {
      "en": "In Takeo's absence at war, his mother Shige began to loathe Namiko due to her illness: '海軍の(かいぐんの)武男(たけお)は...出征(しゅっせい)...武男の(たけおの)母(はは)...冷酷な(れいこくな)しげは、病気の(びょうきの)浪子(なみこ)を激しく(はげしく)嫌悪(けんお)し始める...'.",
      "ja": "文章の中に「夫が不在のなか、武男の母（浪子にとっての義母）である冷酷なしげは、病気の浪子を激しく嫌悪し始めるのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_138",
    "type": "reading",
    "category": "graded_reader",
    "passage": "義母の(ぎぼの)しげは、「病弱な(びょうじゃくな)嫁は(よめは)川島家(かわしまけ)の恥(はじ)であり、跡継ぎを(あとつぎお)産めない(うめない)」と主張(しゅちょう)し、浪子(なみこ)の実家に(じっかに)対して(たいして)一方的に(いっぽうてきに)離婚を(りこんお)突きつけた(つきつけた)。戦地で(せんちで)戦う(たたかう)武男の(たけおの)「浪子(なみこ)と離婚(りこん)したくない」という強い(つよい)願いは(ねがいは)完全に(かんぜんに)無視(むし)され、親族たちの(しんぞくたちの)家制度の(いえせいどの)論理(ろんり)によって、二人は(ふたりは)強制的に(きょうせいてきに)離婚(りこん)させられてしまう。浪子(なみこ)は泣く泣く(なくなく)実家(じっか)に引き取られ(ひきとられ)、逗子の(ずしの)海辺で(うみべで)療養生活を(りょうようせいかつお)送ることになった。",
    "pronunciation": "ぎぼ の しげ は、びょうじゃくな よめ は かわしまけ の はじ であり、あとつぎ を うめない と しゅちょう し、なみこ の じっか に たいして いっぽうてきに りこん を つきつけた。せんち で たたかう たけお の なみこ と りこん したくない と いう つよい ねがい は かんぜん に むし され...",
    "question": "義母のしげが一方的に離婚を突きつけた結果、浪子と武男はどうなりましたか。",
    "answers": ["武男(たけお)の反対(はんたい)は完全に(かんぜんに)無視され、強制的に(きょうせいてきに)離婚(りこん)させられた"],
    "wrong_answers": ["『友情(ゆうじょう)』の(の)ように(ように)「大宮(おおみや)が仲を取り持ち(なとりもち)、三人で(さんにんで)フランスの(ふらんすの)パリで(ぱりで)共同生活(きょうどうせいかつ)を始めた」", "『細雪(ささめゆき)』の(の)ように(ように)「お見合い(おみあい)が成立し(せいりつし)、東京の(とうきょうの)ホテルで(ほてるで)豪華な(ごうかな)第二の(だいにの)結婚式を(けっこんしきお)挙げた」", "『それから』の(の)ように(ように)「平岡が(ひらおかが)自分の(じぶんの)財産を(ざいさんお)すべて二人に(ふたりに)譲り(ゆずり)、借金を(しゃっきんお)帳消しに(ちょうけしに)してくれた」"],
    "english": "Namiko's mother-in-law, Shige, claimed that 'a sickly bride is a disgrace to the Kawashima family and cannot bear an heir,' flatly demanding a divorce from Namiko's family. Takeo's strong wish from the battlefield that 'I do not want to divorce Namiko' was entirely ignored, and the two were forcibly divorced by the relatives' logic of the family system. Namiko, weeping bitterly, was taken back by her family to spend her recuperation by the beach in Zushi.",
    "japanese": "義母は「嫁の肺病は家の恥」と断じて浪子の実家に勝手に離縁を告げます。戦地の武男の抗議も虚しく、封建的な家制度の絶対権力により二人は引き裂かれ、浪子は逗子の別荘へ移されます。",
    "explanation": {
      "en": "Takeo's opposition was ignored and they were forcibly divorced under the family system: '武男(たけお)の「浪子(なみこ)と離婚(りこん)したくない」という強い(つよく)願いは(ねがいは)完全に(かんぜんに)無視(むし)され...強制的に(きょうせいてきに)離婚(りこん)させられてしまう...'.",
      "ja": "文章の中に「戦地で戦う武男の『浪子と離婚したくない』という強い願いは完全に無視され、親族たちの家制度の論理によって、二人は強制的に離婚させられてしまう」とあります。"
    }
  },
  {
    "id": "gr_n2_139",
    "type": "reading",
    "category": "graded_reader",
    "passage": "逗子(ずし)の海岸で(かいがんで)衰弱(すいじゃく)していく浪子(なみこ)は、引き裂かれた(ひきさかれた)愛(あい)と病気の(びょうきの)苦しみの(くるしみの)なかで深く(ふかく)絶望(ぜつぼう)していた。ある日(あるひ)、彼女は(かのじょは)病床で(びょうしょうで)血の混じった(ちのまじった)痰を(たんお)吐き(はき)ながら、「ああ、つらい、つらい。もう女(おんな)なんぞに生まれは(うまれは)しませんよ」と激しい(はげしい)涙を(なみだお)流して(ながして)嘆く(なげく)のだった。このセリフは(せりふは)、家制度の(いえせいどの)圧迫に(あっぱくに)泣く(なく)当時の(とうじの)日本女性の(にほんじょせいの)叫び(さけび)として、世間の(せけんの)人々の(ひとびとの)涙を(なみだお)誘い(さそい)、広く(ひろく)知られる(しられる)ようになった。",
    "pronunciation": "ずし の かいがん で すいじゃく していく なみこ は、ひきさかれた あい と びょうき の くるしみ の なか で ふかく ぜつぼう していた。あるひ、かのじょ は びょうしょう で ち の まじった たん を はきながら、ああ、つらい、つらい。もう おんな なんぞ に うまれは しません よ と...",
    "question": "病床の浪子が涙を流しながら嘆いた、当時の日本女性の悲痛な叫びを象徴する有名な言葉は何ですか。",
    "answers": ["「ああ、つらい、つらい。もう女(おんな)なんぞに生まれは(うまれは)しませんよ」"],
    "wrong_answers": ["「『武蔵野(むさしの)』の(の)雑木林の(ぞうきばやしの)中で(なかで)落葉の(らくようの)雨の音を(おとお)死ぬまで(しぬまで)聞いていたい」", "「『蜜柑(みかん)』の(の)ように(ように)黄金色の(こがねいろの)蜜柑を(みかんお)弟たちに(おとうとたちに)投げたい(なげたい)」", "「『走れメロス(はしれめろす)』の(の)ように(ように)親友を(しんゆうお)信じて(しんじて)日の沈む前に(ひのしずむまえに)走り抜けたい」"],
    "english": "Wasting away by the beach in Zushi, Namiko fell into deep despair amidst her torn love and the pain of her illness. One day, spitting bloody phlegm on her sickbed, she lamented with bitter tears, 'Oh, it is painful, painful. I will never be born as a woman again.' This line, as the cry of Japanese women of that era weeping under the oppression of the family system, touched the hearts of the public and became widely known.",
    "japanese": "病状が悪化する中、浪子が呟いた「ああ、つらい、つらい。もう女なんぞに生まれはしませんよ」という名台詞は、男性優位の社会構造に虐げられた近代女性の絶望の呻きとして全日本を震撼させました。",
    "explanation": {
      "en": "Namiko lamented that she would never want to be born as a woman again due to the pain: '「ああ、つらい、つらい。もう女(おんな)なんぞに生まれは(うまれは)しませんよ」と激しい(はげしい)涙を(なみだお)流して(ながして)嘆く(なげく)...'.",
      "ja": "文章の中に「ある日、彼女は病床で血の混じった痰を吐きながら、『ああ、つらい、つらい。もう女なんぞに生まれはしませんよ』と激しい涙を流して嘆くのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_140",
    "type": "reading",
    "category": "graded_reader",
    "passage": "日清戦争(にっしんせんそう)の戦地から(せんちから)奇跡的に(きせきてきに)帰国した(きこくした)武男(たけお)は、浪子(なみこ)が逗子で(ずしで)危篤状態に(きとくじょうたいに)あることを知る(しる)。彼は(かれは)すべてを投げ出して(なげだして)彼女の(かのじょの)元へ(もとへ)と急行する(きゅうこうする)が、無情にも(むじょうにも)二人は(ふたりは)再会(さいかい)を果たす(はたす)ことなく、浪子(なみこ)は息を(いきお)引き取って(ひきとって)しまう。悲しみに(かなしみに)打ちひしがれた(うちひしがれた)武男(たけお)が、彼女の(かのじょの)墓の前で(はかのまえで)再会を(さいかいお)誓う(ちかう)ラストシーンは(らすとしーんは)、明治の(めいじの)読者の(どくしゃの)涙腺を(るいせんお)崩壊(ほうかい)させた。封建的な(ほうけんてきな)家族制度への(かぞくせいどへの)批判(ひはん)を込めた(こめた)不朽の名作(ふきゅうのめいさく)である。",
    "pronunciation": "にっしんせんそう の せんち から きせきてきに きこくした たけお は、なみこ が ずし で きとくじょうたい に ある こと を しる。かれ は すべて を なげだして かのじょ の もと へ と きゅうこう する が、むじょう にも ふたり は さいかい を はたす ことなく...",
    "question": "『不如帰』の結末において、戦地から帰国した武男と浪子の運命はどうなりましたか。",
    "answers": ["再会(さいかい)を果たす(はたす)ことなく浪子は他界し、武男は(たけおは)彼女の(かのじょの)墓の前で(はかのまえで)涙を流した"],
    "wrong_answers": ["浪子は(なみこは)奇跡的に(きせきてきに)病気が(びょうきが)完治し(かんちし)、再び(ふたび)武男と(たけおと)川島家で(かわしまけで)義母と(ぎぼと)仲良く暮らした", "二人は(ふたりは)『金閣寺(きんかくじ)』の(の)ように(ように)金閣を(きんかくお)燃やして(もやして)裏山へ(うらやまへ)逃げ込み(にげこみ)、タバコを(たばこお)吸いながら生き延びた", "二人は(ふたりは)『それから』の(の)ように(ように)炎天下の(えんてんかの)東京を(とうきょうお)手をつないで(ておつないで)幸せそうに歩き続けた"],
    "english": "Takeo, miraculously returning from the battlefield of the First Sino-Japanese War, learns that Namiko is in critical condition in Zushi. He throws everything aside and rushes to her, but mercilessly, the two fail to reunite before Namiko passes away. The last scene where Takeo, devastated by grief, swears to reunite at her grave, broke Meiji readers' hearts. An immortal masterpiece criticizing the feudal family system.",
    "japanese": "武男は急行するも間に合わず、浪子は孤独の内にこの世を去ります。武男が彼女の墓前で慟哭し、来世での再会を誓う結末は、古い封建社会の暴力性を告発する永遠の哀史です。",
    "explanation": {
      "en": "Namiko died before Takeo could reach her, and Takeo mourned at her grave: '二人は(ふたりは)再会(さいかい)を果たす(はたす)ことなく、浪子(なみこ)は息を(いきお)引き取って(ひきとって)しまう...墓の前で(はかのまえで)再会を(さいかいお)誓う...'.",
      "ja": "文章の中に「無情にも二人は再会を果たすことなく、浪子は息を引き取ってしまう。悲しみに打ちひしがれた武男が、彼女の墓の前で再会を誓うラストシーン」とあります。"
    }
  }
];

const story29 = [
  {
    "id": "gr_n2_141",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『李陵(りりょう)』は、昭和時代(しょうわじだい)に中島敦(なかじまあつし)によって書かれた(かかれた)、古代中国の(こだいちゅうごくの)漢の(かんの)時代(じだい)を舞台に(ぶたいに)、過酷な(かこくな)運命に(うんめいに)翻弄される(ほんろうされる)実在の(じつざいの)歴史上の(れきしじょうの)人物たちの(じんぶつたちの)生き様を描いた(えがいた)歴史小説(れきししょうせつ)の名作(めいさく)である。漢の(かんの)名将である(めいしょうである)李陵(りりょう)は、わずか五千の(ごせんの)歩兵を(ほへいお)率いて(ひきいて)、八万の(はちまんの)騎兵を(きへいお)擁する(ようする)強大な(きょうだいな)北方民族(ほっぽうみんぞく)・匈奴の(きょうどの)大軍と(たいぐんと)果敢に(かかんに)戦った(たたかった)。",
    "pronunciation": "りりょう は、しょうわじだい に なかじまあつし によって かかれた、こだいちゅうごく の かん の じだい を ぶたい に、かこくな うんめい に ほんろう される じつざい の れきしじょう の じんぶつたち の いきざま を えがいた れきししょうせつ の めいさく である。",
    "question": "『李陵』の主人公の一人である李陵は、少数の兵を率いてどこの大軍と戦いましたか。",
    "answers": ["強大(きょうだい)な北方民族である「匈奴(きょうど)」の大軍"],
    "wrong_answers": ["『走れメロス(はしれめろす)』の(の)暴君ディオニスが率いるシラクスの近衛兵の大軍", "『不如帰(ほととぎす)』の(の)日清戦争で戦った清国の近代海軍の大軍", "『金閣寺(きんかくじ)』の(の)空襲のなかで京都を襲った米軍の爆撃機の大軍"],
    "english": "'Li Ling' (Riryo) is a classic historical novel written by Atsushi Nakajima during the Showa period, portraying the lives of real historical figures tossed by a harsh fate in the Han dynasty of ancient China. Li Ling, a renowned general of Han, valiantly fought with only five thousand infantrymen against the army of Xiongnu (Huns), a powerful northern nomadic tribe possessing eighty thousand cavalrymen.",
    "japanese": "中島敦の『李陵』は、古代中国の漢代を舞台に、匈奴との戦いで捕虜となった将軍・李陵、彼を弁護して宮刑に処された司馬遷、そして匈奴の地で忠節を貫いた蘇武の三人の生き様を冷徹な筆致で描きます。",
    "explanation": {
      "en": "Li Ling fought against the powerful northern tribe Xiongnu: '李陵(りりょう)は、わずか五千の(ごせんの)歩兵を(ほへいお)率いて...強大な(きょうだいな)北方民族(ほっぽうみんぞく)・匈奴の(きょうどの)大軍と(たいぐんと)果敢に(かかんに)戦った(たたかった)'.",
      "ja": "文章の中に「李陵は、わずか五千の歩兵を率いて、八万の騎兵を擁する強大な北方民族・匈奴の大軍と果敢に戦った」とあります。"
    }
  },
  {
    "id": "gr_n2_142",
    "type": "reading",
    "category": "graded_reader",
    "passage": "李陵(りりょう)は圧倒的な(あっとうてきな)敵の(てきの)包囲の(ほういの)なかで孤軍奮闘し(こぐんふんとうし)、多くの(おおくの)敵兵を(てきへいお)倒した(たおした)。しかし、漢の(かんの)援軍は(えんぐんは)来ず(こず)、矢も(やも)食糧も(しょくりょうも)完全に(かんぜんに)尽き果て(つきはて)、最後は(さいごは)敵に(てきに)捕らえられて(とらえられて)降伏(こうふく)せざるを得なかった(えなかった)。この敗報を(はいほうお)聞いた(きいた)漢の(かんの)武帝は(ぶていは)激怒し(げきどし)、李陵が(りりょうが)祖国(そこく)を裏切った(うらぎった)と断じて(だんじて)、首都の(しゅとの)長安に(ちょうあんに)いた李陵の(りりょうの)最愛の(さいあいの)家族を(かぞくお)全員(ぜんいん)処刑する(しょけいする)という非情な(ひじょうな)命令を(めいれいお)下した(くだした)。",
    "pronunciation": "りりょう は あっとうてきな てき の ほうい の なか で こぐんふんとう し、おおく の てきへい を たおした。しかし、かん の えんぐん は こず、や も しょくりょう も かんぜん に つきはて、さいご は てき に とらえられて こうふく せざるをえなかった。",
    "question": "矢が尽きて李陵が降伏したと聞いた漢の武帝は、長安にいた李陵の家族に対してどうしましたか。",
    "answers": ["李陵(りりょう)が裏切った(うらぎった)と見なして、最愛の家族(かぞく)を全員処刑した"],
    "wrong_answers": ["『友情(ゆうじょう)』の(の)ように(ように)「大宮と(おおみやと)杉子の(すぎこの)結婚祝いのために(ために)パリへ(ぱりへ)ファーストクラスで(ふぁーすとくらすで)送り出した」", "『細雪(ささめゆき)』の(の)ように(ように)「お見合い(おみあい)相手を(あいてお)見つけて(みつけて)あげるために高級な(こうきゅうな)ホテルを(ほてるお)手配して(てはいして)あげた」", "『たけくらべ』の(の)ように(ように)「霜の(しもの)降る(ふる)朝に(あさに)美登利の(みどりの)家の(いえの)門に(もんに)水仙の(すいせんの)造花を(ぞうかお)置いてあげた」"],
    "english": "Li Ling fought isolated and valiantly within the overwhelming siege of the enemy, killing many. However, Han's reinforcements never arrived, and with arrows and food completely exhausted, he was finally captured and forced to surrender. Upon hearing this report of defeat, the Han Emperor Wu was furious, declaring that Li Ling had betrayed his country, and issued a heartless order to execute all of Li Ling's beloved family members in the capital of Chang'an.",
    "japanese": "圧倒的な匈奴の軍勢に囲まれ、矢尽き刀折れて降伏した李陵に対し、漢の武帝は激怒して李陵の一族を皆殺しにするという残酷な処置を命じます。",
    "explanation": {
      "en": "Emperor Wu deemed Li Ling a traitor and executed his family: '李陵が(りりょうが)祖国(そこく)を裏切った(うらぎった)と断じて...家族を(かぞくお)全員(ぜんいん)処刑する(しょけいする)...'.",
      "ja": "文章の中に「この敗報を聞いた漢の武帝は激怒し、李陵が祖国を裏切ったと断じて、首都の長安にいた李陵の家族を全員処刑するという非情な命令を下した」とあります。"
    }
  },
  {
    "id": "gr_n2_143",
    "type": "reading",
    "category": "graded_reader",
    "passage": "朝廷の(ちょうていの)すべての家臣たちが(かしんたちが)武帝の(ぶていの)怒りを(いかりお)恐れて(おそれて)李陵を(りりょうお)非難(ひなん)するなか、ただ一人(ただひとり)の歴史家(れきしか)・司馬遷(しばせん)だけは、李陵が(りりょうが)最後まで(さいごまで)漢のために(かんのために)尽くした(つくした)忠臣(ちゅうしん)であることを決死の(けっしの)覚悟で(かくごで)弁護(べんご)した。しかし、この弁護(べんご)が武帝の(ぶていの)さらなる怒りを(いかりお)買い(かい)、司馬遷(しばせん)は男としての(おとことしての)尊厳を(そんげんお)完全に(かんぜんに)奪い去る(うばいさる)最も(もっとも)恥ずべき(はずべき)宮刑(きゅうけい)（去勢の(きょせいの)刑(けい)）に処されて(しょされて)しまうのだった。",
    "pronunciation": "ちょうてい の すべて の かしんたち が ぶてい の いかり を おそれて りりょう を ひなん する なか、ただ ひとり の れきしか しばせん だけ は、りりょう が さいご まで かん の ために つくした ちゅうしん である こと を...",
    "question": "臣下たちが李陵を非難する中で、司馬遷だけは彼をどうし、どのような過酷な結果になりましたか。",
    "answers": ["李陵の(りりょうの)忠義を(ちゅうぎお)一人で弁護(べんご)したが、武帝の(ぶていの)怒りを(いかりお)買って宮刑(きゅうけい)に処された"],
    "wrong_answers": ["『それから』の(の)ように(ように)「代助に(だいすけに)三千代を(みちよお)譲る(ゆずる)ように(ように)勧め(すすめ)、一緒に(いっしょに)勘当(かんどう)された」", "『不如帰(ほととぎす)』の(の)ように(ように)「浪子に(なみこに)離婚を(りこんお)勧め(すすめ)、義母の(ぎぼの)しげと(しげと)大喧嘩をして(おおげんかおして)逮捕された」", "『蜜柑(みかん)』の(の)ように(ように)「客車の(きゃくしゃの)重い窓を開け(あけ)、二等客車の(にとうきゃくしゃの)乗客たちに(じょうきゃくたちに)蜜柑を(みかんお)投げつけた」"],
    "english": "While all the courtiers, fearing the Emperor's wrath, condemned Li Ling, the sole historian Sima Qian defended Li Ling with life-or-death resolve, asserting he was a loyal subject who served Han to the very end. However, this defense incurred Emperor Wu's further anger, and Sima Qian was sentenced to castration (castration penalty), the most shameful punishment that completely stripped away a man's dignity.",
    "japanese": "百官が李陵を罵る中、太史令・司馬遷だけが李陵の孤軍奮闘を称え彼を擁護します。しかしその率直な弁護は武帝の逆鱗に触れ、司馬遷は男性の尊厳を破壊する宮刑に処されます。",
    "explanation": {
      "en": "Sima Qian defended Li Ling's loyalty, but the emperor had him castrated: '歴史家(れきしか)・司馬遷(しばせん)だけは...弁護(べんご)した。しかし...司馬遷(しばせん)は...宮刑(きゅうけい)...に処されて(しょされて)しまう...'.",
      "ja": "文章の中に「歴史家・司馬遷だけは、李陵が最後まで漢のために尽くした忠臣であることを決死の覚悟で弁護した。しかし、この弁護が武帝のさらなる怒りを買い、司馬遷は...宮刑（去勢の刑）に処されてしまうのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_144",
    "type": "reading",
    "category": "graded_reader",
    "passage": "宮刑(きゅうけい)による極限の(きょくげんの)肉体的(にくたいてき)・精神的(せいしんてき)苦痛(くつう)と恥辱の(ちじょくの)なかで、司馬遷(しばせん)は自殺すら(じさつすら)考える(かんがえる)が、執念で(しゅうねんで)生き延びた(いきのびた)。不朽の(ふきゅうの)大歴史書(だいれきししょ)『史記(しき)』を完成(かんせい)させるという偉大な(いだいな)使命が(しめいが)あったからである。一方(いっぽう)、匈奴の(きょうどの)地に(ちに)留まる(とどまる)李陵(りりょう)は、家族が(かぞくが)殺された(ころされた)絶望(ぜつぼう)と、異民族の(いみんぞくの)将軍(しょうぐん)として厚遇(こうぐう)されることへの自己嫌悪の(じこけんおの)はざまで、深く(ふかく)精神を(せいしんお)病んで(やんで)いくのだった。",
    "pronunciation": "きゅうけい による きょくげん の にくたいてき せいしんてき くつう と ちじょく の なか で、しばせん は じさつ すら かんがえる が、しゅうねん で いきのびた。ふきゅう の だいれきししょ しき を かんせい させる と いう いだいな しめい が あった から である。",
    "question": "司馬遷が恥辱に耐えて生き延びた目的と、一方の李陵が抱いていた苦悩は何ですか。",
    "answers": ["司馬遷は(しばせんは)『史記(しき)』を完成(かんせい)させるためであり、李陵は(りりょうは)家族の(かぞくの)死と(しと)異民族の(いみんぞくの)将軍となる自己嫌悪(じこけんお)に悩んだ"],
    "wrong_answers": ["司馬遷は(しばせんは)『武蔵野(むさしの)』の(の)落葉の(らくようの)雨の音を(おとお)録音(ろくおん)するためであり、李陵は(りりょうは)金閣寺を(きんかくじお)再建(さいけん)する資金集め(しきんあつめ)に悩んだ", "司馬遷は(しばせんは)『細雪(ささめゆき)』の(の)雪子と(ゆきこと)お見合い(おみあい)をするためであり、李陵は(りりょうは)下駄の(げたの)鼻緒が(はなおが)切れて(きれて)歩けない(あるけない)ことに悩んだ", "司馬遷は(しばせんは)『蜜柑(みかん)』の(の)ように(ように)弟たちに(おとうとたちに)蜜柑を(みかんお)投げるためであり、李陵は(りりょうは)友情のために(ために)大宮を(おおみやお)裏切った(うらぎった)ことに悩んだ"],
    "english": "Amidst the extreme physical and mental pain and humiliation of castration, Sima Qian even contemplated suicide, but survived through sheer tenacity. This was because he had the great mission to complete the immortal great historical record 'Shiki' (Records of the Grand Historian). Meanwhile, Li Ling, remaining in the land of Xiongnu, was deeply mentally afflicted between his despair over his family's execution and self-loathing for being treated warmly as a general of a foreign tribe.",
    "japanese": "凄絶な恥辱の中で、司馬遷は歴史書『史記』の執筆という執念によって命を繋ぎます。一方、匈奴に留まる李陵は、一族誅殺の恨みと、裏切り者として敵地に優遇される罪悪感に苛まれます。",
    "explanation": {
      "en": "Sima Qian survived to complete 'Shiki' while Li Ling suffered self-loathing in Xiongnu: '『史記(しき)』を完成(かんせい)させるという偉大な(いだいな)使命が...李陵(りりょう)は...異民族の(いみんぞくの)将軍(しょうぐん)として厚遇(こうぐう)されることへの自己嫌悪(じこけんお)...'.",
      "ja": "文章の中に「大歴史書『史記』を完成させるという偉大な使命があったからである。一方...李陵は、家族が殺された絶望と、異民族の将軍として厚遇されることへの自己嫌悪のはざまで、深く精神を病んでいくのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_145",
    "type": "reading",
    "category": "graded_reader",
    "passage": "匈奴の(きょうどの)極寒の(ごっかんの)砂漠で(さばくで)、19年間(じゅうきゅうねんかん)も漢への(かんへの)忠節(ちゅうせつ)を守り(まもり)、羊を(ひつじお)飼い(かい)ながら生きた(いきた)もう一人の(もうひとりの)漢の(かんの)使者(ししゃ)・蘇武(そぶ)。李陵(りりょう)は蘇武(そぶ)を訪ね(たずね)、「すでに漢は(かんは)我々を(われわれお)忘れて(わすれて)いる。匈奴に(きょうどに)降伏(こうふく)して(して)生きよう(いきよう)」と勧める(すすめる)が、蘇武は(そぶは)拒絶(きょぜつ)した。後に(のちに)蘇武が(そぶが)釈放(しゃくほう)されて(されて)帰国する(きこくする)際(さい)、匈奴の(きょうどの)将軍と(しょうぐんと)なった李陵が(りりょうが)涙を(なみだお)流して(ながして)彼を(かれお)見送る(みおくる)場面は(ばめんは)、相容れない(あいいれない)二人の(ふたりの)運命と(うんめいと)哀哀たる(あいあいたる)情の(じょうの)極み(きわみ)を描き(えがき)、読者に(どくしゃに)深い(ふかい)感銘を(かんめいお)与える。漢代の(かんだいの)歴史の(れきしの)光と(ひかりと)影を(かげお)見事に(みごとに)描いた(えがいた)大傑作である。",
    "pronunciation": "きょうど の ごっかん の さばく で、じゅうきゅうねんかん も かん へ の ちゅうせつ を まもり、ひつじ を かいながら いきた もう ひとり の かん の ししゃ そぶ。りりょう は そぶ を たずね...",
    "question": "19年間忠節を守り抜いた蘇武が帰国する際、匈奴の将軍となった李陵はどのような態度で見送りましたか。",
    "answers": ["二人の(ふたりの)相容れない(あいいれない)運命(うんめい)を感じ(かんじ)ながら、涙を(なみだお)流して(ながして)見送った"],
    "wrong_answers": ["『走れメロス(はしれめろす)』の(の)ように(ように)「約束(やくそく)を守った(まもった)メロスと(めろすと)抱き合い(だきあい)、共に(ともに)大笑い(おおわらい)して見送った」", "『金閣寺(きんかくじ)』の(の)ように(ように)「蘇武に(そぶに)マッチを(まっちお)手渡し(てわたし)し、漢の(かんの)宮殿を(きゅうでんお)燃やす(もやす)ように(ように)指示して(しじして)見送った」", "『細雪(ささめゆき)』の(の)ように(ように)「お腹の(おなかの)薬を(くすりお)手渡し(てわたし)し、下痢を(げりを)しないように(ように)祈りながら(いのりながら)汽車を(きしゃお)見送った」"],
    "english": "In the freezing desert of Xiongnu, another Han envoy, Su Wu, lived for 19 years tending sheep while keeping his loyalty to Han. Li Ling visited Su Wu and advised, 'Han has already forgotten us. Surrender to Xiongnu and live,' but Su Wu refused. Later, when Su Wu was released and returned home, the scene of Li Ling, now a Xiongnu general, weeping as he saw him off, portrays the incompatible destinies of the two and the peak of sorrow, deeply impressing readers. A grand masterpiece depicting the light and shadow of Han dynasty history.",
    "japanese": "極寒の地で羊を飼いながら19年間漢への絶対的忠節を守り抜いた蘇武。裏切り者として生きる李陵が、帰国する蘇武を涙ながらに見送る別離の場面は、人間の宿命の相克を浮き彫りにする名場面です。",
    "explanation": {
      "en": "Li Ling wept as he saw off Su Wu, realizing their incompatible destinies: '蘇武が(そぶが)釈放(しゃくほう)されて(されて)帰国する(きこくする)際...李陵が(りりょうが)涙を(なみだお)流して(ながして)彼を(かれお)見送る(みおくる)場面...'.",
      "ja": "文章の中に「蘇武が釈放されて帰国する際、匈奴の将軍となった李陵が涙を流して彼を見送る場面は、相容れない二人の運命と哀哀たる情の極みを描き」とあります。"
    }
  }
];

const story30 = [
  {
    "id": "gr_n2_146",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『走れメロス(はしれめろす)』は、昭和時代(しょうわじだい)に太宰治(だざいおさむ)によって書かれた(かかれた)、友情(ゆうじょう)と信頼(しんらい)の絶対的な(ぜったいてきな)尊さを(とうとさお)描いた(えがいた)日本近代文学(にほんきんだいぶんがく)の最高傑作(さいこうけっさく)である。素朴な(そぼくな)牧人(ぼくじん)であるメロスは、妹の(いもうとの)結婚式の(けっこんしきの)ためにシラクスの(しらくすの)街を(まちお)訪れた(おとずれた)際(さい)、人間不信(にんげんふしん)のために多くの(おおくの)罪なき(つみなき)人々を(ひとびとお)処刑して(しょけいして)いる残酷な(ざんこくな)暴君(ぼうくん)ディオニス王の(おうの)悪政を(あくせいお)知り(しり)、激しい(はげしい)憤怒(ふんど)を抱いた(いだいた)。",
    "pronunciation": "はしれめろす は、しょうわじだい に だざいおさむ によって かかれた、ゆうじょう と しんらい の ぜったいてきな とうとさ を えがいた にほんきんだいぶんがく の さいこうけっさく である。そぼくな ぼくじん である めろす は...",
    "question": "『走れメロス』の主人公メロスは、シラクスの街で何を知り、激しい憤怒を抱きましたか。",
    "answers": ["人間不信(にんげんふしん)のために(ために)多くの罪なき人を処刑する暴君(ぼうくん)の悪政"],
    "wrong_answers": ["『金閣寺(きんかくじ)』の(の)ように(ように)「吃音を(きつおんお)持った(もった)修行僧が(しゅぎょうそうが)金閣に火を(ひお)放って(はなって)逃げ出した」こと", "『不如帰(ほととぎす)』の(の)ように(ように)「不治の病の(ふじのやまいの)浪子が(なみこが)義母の(ぎぼの)陰謀で(いんぼうで)無理やり(むりやり)離婚させられた」こと", "『李陵(りりょう)』の(の)ように(ように)「李陵の(りりょうの)家族が(かぞくが)全員(ぜんいん)処刑され(しょけいされ)、司馬遷が(しばせんが)宮刑に(きゅうけいに)処された(しょされた)」こと"],
    "english": "'Run, Melos!' is a masterpiece of modern Japanese literature written by Osamu Dazai in the Showa period, depicting the absolute preciousness of friendship and trust. Melos, a simple shepherd, visited the city of Syracuse for his sister's wedding, where he learned of the misrule of the cruel tyrant Dionysius, who executed many innocent people out of deep distrust of humans, filling Melos with fierce rage.",
    "japanese": "太宰治の極めて高名な短編『走れメロス』は、ギリシャ神話とシラーの詩を原案に、邪悪な王への怒りから暗殺を企て捕らえられた牧人メロスが、無二の友を人質に差し出し、約束の期限までに激走する友情小説です。",
    "explanation": {
      "en": "Melos grew furious at the tyrant's cruel execution of innocent people due to his paranoia: '人間不信(にんげんふしん)のために多くの(おおくの)罪なき(つみなき)人々を(ひとびとお)処刑して(しょけいして)いる残酷な(ざんこくな)暴君(ぼうくん)...'.",
      "ja": "文章の中に「素朴な牧人であるメロスは...人間不信のために多くの罪なき人々を処刑している残酷な暴君ディオニス王の悪政を知り、激しい憤怒を抱いた」とあります。"
    }
  },
  {
    "id": "gr_n2_147",
    "type": "reading",
    "category": "graded_reader",
    "passage": "王を(おうお)暗殺しよう(あんさつしよう)として捕らえられ(とらえられ)、死刑(しけい)を宣告(せんこく)されたメロス。しかし彼は(かれは)、「妹の(いもうとの)結婚式を(けっこんしきお)挙げる(あげる)ために、三日間の(みっかかんの)猶予を(ゆうよお)ほしい」と王に(おうに)懇願(こんがん)した。王は(おうは)「もし戻らなければ(もどらなければ)代わりに(かわりに)親友を(しんゆうお)殺す(ころす)」という過酷な(かこくな)条件を(じょうけんお)突きつける(つきつける)。メロスは(めろすは)、シラクスに(しらくすに)住む(すむ)無二の(むにの)親友(しんゆう)・セリヌンティウスを(せりぬんてぃうすお)人質として(ひとじちとして)王宮に(おうきゅうに)残し(のこし)、約束を(やくそくお)誓って(ちかって)故郷へ(こきょうへ)と急いだ(いそいだ)。",
    "pronunciation": "おう を あんさつ しよう として とらえられ、しけい を せんこく された めろす。しかし かれ は、いもうと の けっこんしき を あげる ために、みっかかん の ゆうよ を ほしい と おう に こんがん した。おう は もし もどらなければ かわりに しんゆう を ころす という...",
    "question": "王に死刑を宣告されたメロスは、どのような約束を立てて人質を王宮に残しましたか。",
    "answers": ["妹の結婚式(けっこんしき)のために三日間の(みっかかんの)猶予(ゆうよ)をもらい、代わりに親友(しんゆう)を人質として残した"],
    "wrong_answers": ["『細雪(ささめゆき)』の(の)ように(ように)「三女の(さんじょの)雪子の(ゆきこの)お見合い(おみあい)相手を(あいてお)見つける(みつける)まで、四姉妹を(よんしまいお)人質として残した」", "『たけくらべ』の(の)ように(ように)「信如の(しんにょの)下駄を(げたお)直す(なおす)まで、美登利を(みどりお)遊廓に(ゆうかくに)人質として残した」", "『友情(ゆうじょう)』の(の)ように(ように)「大宮が(おおみやが)パリから(ぱりから)帰ってくる(かえってくる)まで、杉子を(すぎこお)野島の(のじまの)家(いえ)に人質として残した」"],
    "english": "Captured trying to assassinate the king, Melos was sentenced to death. However, he begged the king, 'Please grant me three days' grace to hold my sister's wedding.' The king imposes the harsh condition: 'If you do not return, I will execute your best friend in your place.' Melos left his dearest friend Selinuntius behind in the palace as a hostage in Syracuse, promising his return, and rushed to his hometown.",
    "japanese": "メロスは王に「三日間の猶予」を求め、その身代わりに親友セリヌンティウスを人質として差し出すという、絶対の信頼関係に基づく約定を王と結びます。",
    "explanation": {
      "en": "Melos requested a three-day grace period for his sister's wedding and left his best friend Selinuntius as a hostage: '「妹の(いもうとの)結婚式を(けっこんしきお)挙げる(あげる)ために、三日間の(みっかかんの)猶予を(ゆうよお)ほしい」...親友(しんゆう)・セリヌンティウスを(せりぬんてぃうすお)人質として(ひとじちとして)...'.",
      "ja": "文章の中に「『妹の結婚式を挙げるために、三日間の猶予をほしい』と王に懇願した。王は『もし戻らなければ代わりに親友を殺す』という過酷な条件を突きつける。メロスは、シラクスに住む無二の親友・セリヌンティウスを人質として王宮に残し」とあります。"
    }
  },
  {
    "id": "gr_n2_148",
    "type": "reading",
    "category": "graded_reader",
    "passage": "故郷で(こきょうで)妹の(いもうとの)結婚式を(けっこんしきお)無事に(ぶじに)終えた(おえた)メロスは、三日目の(みっかめの)早朝(そうちょう)、約束の(やくそくの)期限内に(きげんないに)シラクスへ(しらくすへ)戻る(もどる)ために走り出した(はしりだした)。しかし、彼の(かれの)前に(まえに)数々の(かずかずの)困難が(こんなんが)立ちはだかる(たちはだかる)。前日の(ぜんじつの)豪雨で(ごううで)川が(かわが)氾濫し(はんらんし)、橋が(はしが)流されて(ながされて)いたのである。濁流の(だくりゅうの)なかに身を(みを)投じて(とうじて)川を(かわお)泳ぎ渡った(およぎわたった)メロスだったが、今度は(こんどは)森の(もりの)中で(なかで)凶悪な(きょうあくな)山賊の(さんぞくの)襲撃に(しゅうげきに)遭うのだった。",
    "pronunciation": "こきょう で いもうと の けっこんしき を ぶじ に おえた めろす は、みっかめ の そうちょう、やくそく の きげんない に しらくす へ もどる ために はしりだした。しかし、かれ の まえ に かずかず の こんなん が たちはだかる。",
    "question": "結婚式を終えてシラクスへ走り出したメロスの前に、どのような困難が立ちはだかりましたか。",
    "answers": ["豪雨(ごうう)による川の氾濫(はんらん)と橋(はし)の流失、そして森(もり)での山賊の襲撃"],
    "wrong_answers": ["『李陵(りりょう)』の(の)ように(ように)「匈奴の(きょうどの)八万の(はちまんの)大軍が(たいぐんが)無数の(むすうの)矢を(やお)降らせて(ふらせて)くる」困難", "『武蔵野(むさしの)』の(の)ように(ように)「無数の(むすうの)落葉の(らくようの)雨の音に(おとに)見惚れて(みとれて)道に(みちに)迷って(まよって)しまう」困難", "『蜜柑(みかん)』の(の)ように(ように)「トンネルの(とんねるの)煤煙で(ばいえんで)視界が(しかいが)遮られ(さえぎられ)、汽車が(きしゃが)急停車(きゅうていしゃ)してしまう」困難"],
    "english": "After safely finishing his sister's wedding in his hometown, Melos started running early on the third morning to return to Syracuse within the promised deadline. However, numerous obstacles stood in his path. The river was flooded due to torrential rains from the previous day, washing away the bridge. Throwing himself into the muddy stream and swimming across, Melos was then attacked by vicious bandits in the forest.",
    "japanese": "妹の婚姻を済ませて疾走するメロスですが、豪雨による河川の氾濫・架橋の崩壊、さらに王が放った山賊の襲撃という過酷な試練が彼を苦しめます。",
    "explanation": {
      "en": "Melos faced a flooded river with a washed-away bridge and an attack by bandits: '豪雨(ごうう)で川が(かわが)氾濫(はんらん)し、橋が(はしが)流されて(ながされて)...森の(もりの)中で(なかで)凶悪な(きょうあくな)山賊の(さんぞくの)襲撃(しゅうげき)...'.",
      "ja": "文章の中に「前日の豪雨で川が氾濫し、橋が流されていたのである。濁流のなかに身を投じて川を泳ぎ渡ったメロスだったが、今度は森の中で凶悪な山賊の襲撃に遭うのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_149",
    "type": "reading",
    "category": "graded_reader",
    "passage": "山賊を(さんぞくお)撃退し(げきたいし)、激しい(はげしい)猛暑の(もうしょの)なかを走り続ける(はしりつづける)メロス。しかし、肉体は(にくたいは)極限まで(きょくげんまで)疲労し(ひろうし)、ついに一歩も(いっぽも)動けなくなって(うごけなくなって)地面に(じめんに)倒れ込んで(たおれこんで)しまう。渇きと(かわきと)疲労の(ひろうの)なかで、「もう間に合わない(まにあわない)、親友を(しんゆうお)裏切る(うらぎる)しかない」と一時は(いちじは)絶望(ぜつぼう)の闇に(やみのなかに)落ちかける(おちかける)メロス。だが、近くの(ちかくの)岩の(いわの)隙間から(すきまから)清水が(しみずが)湧き出ている(わきでている)のを見つけ(みつけ)、それを飲み(のみ)干した(ほした)とき、彼の(かれの)心に(こころに)再び(ふたび)友情と(ゆうじょうと)信頼の(しんらいの)火が(ひが)激しく(はげしく)燃え上がる(もえあがる)のだった。",
    "pronunciation": "さんぞく を げきたい し、はげしい もうしょ の なか を はしりつづける めろす。しかし、にくたい は きょくげん まで ひろう し、ついに いっぽ も うごけなくなって じめん に たおれこんで しまう。",
    "question": "極限の疲労で地面に倒れ、一時は絶望しかけたメロスは、何によって再び奮起しましたか。",
    "answers": ["岩の(いわの)隙間から(すきまから)湧き出る(わきでる)清水を(しみずお)飲み(のみ)干し(ほし)、友情の(ゆうじょうの)火を燃え上がらせた"],
    "wrong_answers": ["『金閣寺(きんかくじ)』の(の)ように(ように)「遠くの(とおくの)空に(そらに)金閣寺の(きんかくじの)美しい(うつくしい)幻影が(げんえいが)現れて(あらわれて)自分を(じぶんお)叱咤(しった)した」こと", "『不如帰(ほととぎす)』の(の)ように(ように)「逗子の(ずしの)海から(うみから)浪子の(なみこの)『女には生まれまい』という叫び声が(さけびごえが)聞こえた」こと", "『蜜柑(みかん)』の(の)ように(ように)「通りかかった(とおりかかった)汽車から(きしゃから)黄金色の(こがねいろの)蜜柑が(みかんが)顔に(かおに)当たって(あたって)目が覚めた」こと"],
    "english": "Defeating the bandits and continuing to run through the intense heat, Melos's body finally reaches its limit, and he collapses on the ground unable to take another step. In his thirst and exhaustion, he briefly falls into the darkness of despair, thinking 'I won't make it, I must betray my friend.' However, finding clear water gushing from a nearby rock crevice and drinking it dry, the fire of friendship and trust burned fiercely in his heart once again.",
    "japanese": "炎天下の疾走でメロスは極限の疲労に達し、脱水症状で倒れ、自己の裏切りを合理化しようとする精神的虚無に陥りますが、岩間から湧き出た清水を得て、再び熱い情熱をみなぎらせて立ち上がります。",
    "explanation": {
      "en": "Drinking clear water from a rock crevice revived his heart: '岩の(いわの)隙間から(すきまから)清水が(しみずが)湧き出ている(わきでている)...飲み(のみ)干した(ほした)とき、彼の(かれの)心に(こころに)再び(ふたび)友情と(ゆうじょうと)信頼の(しんらいの)火が(ひが)...'.",
      "ja": "文章の中に「渇きと疲労のなかで、一時は絶望の闇に落ちかけるメロス。だが、近くの岩の隙間から清水が湧き出ているのを見つけ、それを飲み干したとき、彼の心に再び友情と信頼の火が激しく燃え上がるのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_150",
    "type": "reading",
    "category": "graded_reader",
    "passage": "日没直前(にちぼつちょくぜん)、メロスは(めろすは)まさに刑場に(けいじょうに)滑り込み(すべりこみ)、親友の(しんゆうの)セリヌンティウスを(せりぬんてぃうすお)救い出した(すくいだした)。二人は(ふたりは)お互いの(おたがいの)心の中の(こころのなかの)一瞬の(いっしゅんの)疑いを(うたがいお)許し合う(ゆるしあう)ために、互いを(たがいお)力強く(ちからづよく)殴り合い(なぐりあい)、そして(そして)熱く(あつく)抱き合った(だきあった)。この絶対的な(ぜったいてきな)信頼の(しんらいの)美しさに(うつくしさに)王は(おうは)深く(ふかく)心を(こころお)打たれ(うたれ)、「私も(わたしも)仲間に入れて(なかまにいれて)くれ」と改心(かいしん)した。読者の(どくしゃの)胸を(むねお)熱くする(あつくする)、感動的な(かんどうてきな)大団円の(だいだんえんの)傑作である。",
    "pronunciation": "にちぼつ ちょくぜん、めろす は まさに けいじょう に すべりこみ、しんゆう の せりぬんてぃうす を すくいだした。ふたり は おたがい の こころ の なか の いっしゅん の うたがい を ゆるしあう ために、たがい を ちからづよく なぐりあい、そして あつく だきあった。",
    "question": "『走れメロス』の感動的な結末において、メロスと親友はお互いにどうし、それを見た王はどうなりましたか。",
    "answers": ["互いに(たがいに)力強く(ちからづよく)殴り合って(なぐりあって)許し合い(ゆるしあい)、抱き合い(だきあい)、王は(おうは)深く(ふかく)打たれて(うたれて)改心(かいしん)した"],
    "wrong_answers": ["『それから』の(の)ように(ように)「平岡が(ひらおかが)代助を(だいすけお)父親に(ちちおやに)告げ口(つげぐち)し、代助(だいすけ)は勘当(かんどう)されて炎天下へ飛び出した」", "『李陵(りりょう)』の(の)ように(ように)「蘇武が(そぶが)帰国し(きこくし)、李陵は(りりょうは)異民族の(いみんぞくの)将軍として(として)涙を(なみだお)流しながら見送った」", "『不如帰(ほととぎす)』の(の)ように(ように)「浪子が(なみこが)『女には生まれまい』と叫びながら他界し、武男は(たけおは)お墓の前で(はかのまえで)泣き崩れた」"],
    "english": "Just before sunset, Melos literally slid into the execution ground, rescuing his best friend Selinuntius. To forgive each other for the brief moments of doubt inside their hearts, they struck each other with all their might, and then embraced warmly. Deeply moved by this beauty of absolute trust, the king reformed and begged, 'Let me be one of your friends too.' A moving masterpiece of a grand happy ending that warms the readers' hearts.",
    "japanese": "日没の間際、メロスは刑場へ到達し、身代わりの友を救います。心の中の微かな不信を清算するために二人は頬を殴り合い、固く抱擁し合います。これに感涙した王は改心し、信義の尊さを認めます。",
    "explanation": {
      "en": "They struck each other to forgive their doubts, embraced, and the moved king repented: '互いを(たがいお)力強く(ちからづよく)殴り合い(なぐりあい)...熱く(あつく)抱き合った(だきあった)...王は(おうは)...改心(かいしん)した...'.",
      "ja": "文章の中に「二人はお互いの心の中の一瞬の疑いを許し合うために、互いを力強く殴り合い、そして熱く抱き合った。この絶対的な信頼の美しさに王は深く心を打たれ、『私も仲間に入れてくれ』と改心した」とあります。"
    }
  }
];

cache.n2['26'] = story26;
cache.n2['27'] = story27;
cache.n2['28'] = story28;
cache.n2['29'] = story29;
cache.n2['30'] = story30;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log('Successfully appended stories 26 to 30 for N2 to cache!');
