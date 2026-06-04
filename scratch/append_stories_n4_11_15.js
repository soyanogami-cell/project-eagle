import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

const story11 = [
  {
    "id": "gr_n4_51",
    "type": "reading",
    "category": "graded_reader",
    "passage": "山(やま)の中に、若者(わかもの)の源介(げんすけ)が年老いた(としおいた)父親(ちちおや)と暮らして(くらして)いました。源介(げんすけ)はとても親孝行(おやこうこう)で、お酒(さけ)が大好きな(だいすきな)父親(ちちおや)のために、毎日(まいにち)山(やま)で一生懸命(いっしょうけんめい)木(き)を切って(きって)働いて(はたらいて)いました。",
    "pronunciation": "やま の なか に、わかもの の げんすけ が としおいた ちちおや と くらしていました。げんすけ は とても おやこうこう で、おさけ が だいすきな ちちおや の ために、まいにち やま で いっしょうけんめい き を きって はたらいていました。",
    "question": "源介は父親のために毎日どんな仕事をしていましたか。",
    "answers": ["山(やま)で木(き)を切る(きる)仕事(しごと)"],
    "wrong_answers": ["川(かわ)で魚(さかな)を釣る(つる)仕事(しごと)", "畑(はたけ)でお米(おこめ)を作る(つくる)仕事(しごと)", "町(まち)でお酒(さけ)を売る(うる)仕事(しごと)"],
    "english": "In the mountains, a young man named Kosuke lived with his elderly father. Kosuke was very filial, and for his sake-loving father, he worked hard in the mountains every day cutting wood.",
    "japanese": "親孝行な源介は、お酒が大好きな老父のために、毎日山で木を切る仕事に励んでいました。",
    "explanation": {
      "en": "The passage says '毎日(まいにち)山(やま)で一生懸命(いっしょうけんめい)木(き)を切って(きって)働いて(はたらいて)いました' (worked hard in the mountains every day cutting wood).",
      "ja": "文章の中に「毎日山で一生懸命木を切って働いていました」とあります。"
    }
  },
  {
    "id": "gr_n4_52",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある日(ひ)、源介(げんすけ)は山(やま)で足を(あしを)滑らせて(すべらせて)転んで(ころんで)しまいました。すると、近く(ちかく)から良い(よい)匂い(におい)の水(みず)が流れる(ながれる)音が(おとが)聞こえて(きこえて)きました。源介(げんすけ)がそこへ行くと、不思議な(ふしぎな)滝(たき)を見つけ(みつけ)ました。",
    "pronunciation": "あるひ、げんすけ は やま で あし を すべらせて ころんでしまいました。すると、ちかく から よい におい の みず が ながれる おと が きこえてきました。げんすけ が そこ へ いくと、ふしぎな たき を みつけました。",
    "question": "源介は足を滑らせて転んだあと、何を見つけましたか。",
    "answers": ["不思議な(ふしぎな)滝(たき)"],
    "wrong_answers": ["大きくて(おおきくて)綺麗な(きれいな)お城(おしろ)", "たくさんのお金(おかね)が入った(はいった)袋(ふくろ)", "親切な(しんせつな)お爺(じい)さん"],
    "english": "One day, Kosuke slipped his foot and fell in the mountains. Then, he heard the sound of sweet-smelling water flowing nearby. When Kosuke went there, he discovered a mysterious waterfall.",
    "japanese": "ある日山で足を滑らせて転んだ源介は、良い匂いの水が流れる音がする方向へ行き、不思議な滝を見つけました。",
    "explanation": {
      "en": "The passage states '不思議な(ふしぎな)滝(たき)を見つけ(みつけ)ました' (discovered a mysterious waterfall).",
      "ja": "文章の中に「不思議な滝を見つけました」とあります。"
    }
  },
  {
    "id": "gr_n4_53",
    "type": "reading",
    "category": "graded_reader",
    "passage": "源介(げんすけ)がその滝(たき)の水を(みずを)すくって飲んで(のんで)みると、なんと美味しい(おいしい)お酒(さけ)の味が(あじが)しました。「これはお父さん(おとうさん)が喜ぶ(よろこぶ)に違いない(ちがいない)！」源介(げんすけ)はひょうたんにそのお酒(さけ)を入れて(いれて)、急いで(いそいで)家に(いえに)帰りました(かえりました)。",
    "pronunciation": "げんすけ が その たき の みず を すくって のんでみると、なんと おいしい おさけ の あじ が しました。これ は おとうさん が よろこぶ に ちがいない！ げんすけ は ひょうたん に その おさけ を いれて、いそいで いえ に かえりました。",
    "question": "滝の水を飲んだ源介はどうして急いで帰りましたか。",
    "answers": ["水(みず)が美味しい(おいしい)お酒(さけ)だったから父親(ちちおや)に飲ませ(のませ)たくて"],
    "wrong_answers": ["お腹(おなか)が痛く(いたく)なってしまったから", "大きな(おおきな)熊(くま)に追いかけ(おいかけ)られたから", "お酒(さけ)をたくさん売って(うって)お金持ち(かねもち)になりたくて"],
    "english": "When Kosuke scooped up the water from the waterfall and drank it, to his surprise, it tasted like delicious sake! 'Father will surely be pleased!' Kosuke put the sake into his gourd and hurried home.",
    "japanese": "滝の水が美味しいお酒の味であることに気づいた源介は、父に飲ませようとひょうたんにお酒を入れて急いで帰宅しました。",
    "explanation": {
      "en": "The water tasted like delicious sake, so Kosuke wanted his father to drink it: 'これはお父さん(おとうさん)が喜ぶ(よろこぶ)に違いない(ちがいない)！'.",
      "ja": "水が美味しいお酒の味だったため、父親を喜ばせようと持ち帰りました。"
    }
  },
  {
    "id": "gr_n4_54",
    "type": "reading",
    "category": "graded_reader",
    "passage": "父親(ちちおや)はそのお酒(さけ)を飲むと(のむと)、「こんなに旨い(うまい)お酒(さけ)は飲んだ(のんだ)ことがない！」と大喜び(おおよろこび)しました。父親(ちちおや)の顔色(かおいろ)は良くなり(よくなり)、体(からだ)もすっかり元気(げんき)になりました。",
    "pronunciation": "ちちおや は その おさけ を のむと、こんな に うまい おさけ は のんだ こと が ない！ と おおよろこび しました。ちちおや の かおいろ は よく なり、からだ も すっかり げんき に なりました。",
    "question": "お酒を飲んだ父親はどうなりましたか。",
    "answers": ["すっかり元気(げんき)になり大喜び(おおよろこび)した"],
    "wrong_answers": ["酔っぱらって(よっぱらって)寝て(ねて)しまった", "お腹(おなか)を壊して(こわして)泣いた(ないた)", "怒って(おこって)お酒(さけ)を捨てて(すてて)しまった"],
    "english": "When the father drank the sake, he rejoiced greatly, saying 'I have never drunk such delicious sake!' His complexion improved and his body became completely healthy and energetic.",
    "japanese": "持ち帰ったお酒を飲むと、父親は大いに喜び、顔色が良くなって全身がすっかり元気になりました。",
    "explanation": {
      "en": "The passage says '体(からだ)もすっかり元気(げんき)になりました' (his body became completely healthy and energetic).",
      "ja": "文章の中に「体もすっかり元気になりました」とあります。"
    }
  },
  {
    "id": "gr_n4_55",
    "type": "reading",
    "category": "graded_reader",
    "passage": "この話(はなし)を聞いた(きいた)都(みやこ)の天皇(てんのう)は、源介(げんすけ)の親孝行(おやこうこう)な心(こころ)をとても褒め(ほめ)ました。そして、その滝(たき)を「養老(ようろう)の滝(たき)」と名付け(なづけ)、源介(げんすけ)にたくさんのお褒美(ほうび)をあげました。",
    "pronunciation": "この はなし を きいた みやこ の てんのう は、げんすけ の おやこうこう な こころ を とても ほめました。そして、その たき を ようろう の たき と なづけ、げんすけ に たくさん の おほうび を あげました。",
    "question": "天皇は源介のどのような心を褒めてお褒美をあげましたか。",
    "answers": ["親孝行(おやこうこう)な心(こころ)"],
    "wrong_answers": ["木(き)を早く(はやく)切る(きる)技術(ぎじゅつ)", "お酒(さけ)をたくさん飲む(のむ)力(ちから)", "山(やま)で早く(はやく)走る(はしる)力(ちから)"],
    "english": "Hearing this story, the Emperor in the capital highly praised Kosuke's filial heart. He named the waterfall 'Yoro Waterfall' and gave Kosuke many rewards.",
    "japanese": "話を聞いた天皇は源介の親孝行を褒め称え、その滝を「養老の滝」と命名し、源介に沢山のご褒美を授けました。",
    "explanation": {
      "en": "The passage says '源介(げんすけ)の親孝行(おやこうこう)な心(こころ)をとても褒め(ほめ)ました' (highly praised Kosuke's filial heart).",
      "ja": "文章の中に「源介の親孝行な心をとても褒めました」とあります。"
    }
  }
];

const story12 = [
  {
    "id": "gr_n4_56",
    "type": "reading",
    "category": "graded_reader",
    "passage": "昔(むかし)、あるところに優しい(やさしい)お爺さん(おじいさん)とお婆さん(おばあさん)がいました。二人は一匹(いっぴき)の犬(いぬ)と猫(ねこ)を飼って(かって)いました。ある日(ひ)、犬(いぬ)が畑(はたけ)で金色(きんいろ)の大判(おおばん)（コイン）を見つけ(みつけ)て、二人はお金持ち(かねもち)になりました。",
    "pronunciation": "むかし、ある ところ に やさしい おじいさん と おばあさん が いました。ふたり は いっぴき の いぬ と ねこ を かっていました。あるひ、いぬ が はたけ で きんいろ の おおばん（こいん）を みつけて、ふたり は おかねもち に なりました。",
    "question": "お爺さんとお婆さんはどうしてお金持ちになりましたか。",
    "answers": ["犬(いぬ)が金色(きんいろ)の大判(おおばん)を見つけた(みつけた)から"],
    "wrong_answers": ["畑(はたけ)の野菜(やさい)が高く(たかく)売れた(うれた)から", "猫(ねこ)が山(やま)からお宝(おたから)を拾って(ひろって)きたから", "宝くじ(たからくじ)に当たった(あたった)から"],
    "english": "Long ago, in a certain place lived a kind old man and old woman. The two kept a dog and a cat. One day, the dog found a golden coin in the field, and the two became rich.",
    "japanese": "心優しい老夫婦が犬と猫を飼っていましたが、ある日、犬が畑で金色の大判を見つけたためお金持ちになりました。",
    "explanation": {
      "en": "The passage says '犬(いぬ)が畑(はたけ)で金色(きんいろ)の大判(おおばん)...を見つけ(みつけ)て' (the dog found a golden coin in the field).",
      "ja": "文章の中に「犬が畑で金色の大判を見つけて、二人はお金持ちになりました」とあります。"
    }
  },
  {
    "id": "gr_n4_57",
    "type": "reading",
    "category": "graded_reader",
    "passage": "しかし、隣(となり)の欲張り(よくばり)な男(おとこ)がそれを知って(しって)、その大切(たいせつ)な金色(きんいろ)の大判(おおばん)を盗んで(ぬすんで)しまいました。犬(いぬ)と猫(ねこ)は「お爺さん(おじいさん)たちを助け(たすけ)よう！」と話し合い(はなしあい)、大判(おおばん)を取り戻し(とりもし)に出発(しゅっぱつ)しました。",
    "pronunciation": "しかし、となり の よくばり な おとこ が それ を しって、その たいせつ な きんいろ の おおばん を ぬすんでしまいました。いぬ と ねこ は おじいさんたち を たすけよう！ と はなしあい、おおばん を とりもどし に しゅっぱつ しました。",
    "question": "犬と猫はどうして出発しましたか。",
    "answers": ["盗まれた(ぬすまれた)金色(きんいろ)の大判(おおばん)を取り戻す(とりもどす)ため"],
    "wrong_answers": ["新しい(あたらしい)飼い主(かいぬし)を探す(さがす)ため", "森(もり)の中で美味しい(おいしい)食べ物(たべもの)を探す(さがす)ため", "隣(となり)の男(おとこ)を退治(たいじ)するため"],
    "english": "However, the greedy neighbor heard of this and stole their precious golden coin. The dog and the cat talked together, saying 'Let's help the old couple!', and set out to retrieve the coin.",
    "japanese": "欲張りな隣人に大判を盗まれたため、犬と猫は飼い主を助けようと大判を取り戻しに出発しました。",
    "explanation": {
      "en": "The passage says '大判(おおばん)を取り戻し(とりもし)に出発(しゅっぱつ)しました' (set out to retrieve the coin).",
      "ja": "文章の中に「大判を取り戻しに出発しました」とあります。"
    }
  },
  {
    "id": "gr_n4_58",
    "type": "reading",
    "category": "graded_reader",
    "passage": "二匹(にひき)は男(おとこ)の家(いえ)から大判(おおばん)を取り戻し(とりもし)、帰り(かえり)に大きな(おおきな)川(かわ)を渡りました(わたりました)。猫(ねこ)が口(くち)に大判(おおばん)をくわえて犬(いぬ)の背中(せなか)に乗って(のって)いましたが、犬(いぬ)が吠えた(ほえた)ときに驚いて(おどろいて)川(かわ)の中に落として(おとして)しまいました。",
    "pronunciation": "にひき は おとこ の いえ から おおばん を とりもどし、かえり に おおきな かわ を わたりました。ねこ が くち に おおばん を くわえて いぬ の せなか に のっていましたが、いぬ が ほえた とき に おどろいて かわ の なか に おとしてしまいました。",
    "question": "猫はどうして口にくわえていた大判を落としてしまいましたか。",
    "answers": ["犬(いぬ)が突然(とつぜん)吠えた(ほえた)ので驚いて(おどろいて)"],
    "wrong_answers": ["川(かわ)の魚(さかな)を食べ(たべ)たくなって口(くち)を開けた(あけた)から", "風(かぜ)が強く(つよく)て飛ば(とば)されてしまったから", "眠く(ねむく)なって口(くち)が緩んだ(ゆるんだ)から"],
    "english": "The two retrieved the coin from the man's house and crossed a large river on their way back. The cat was riding on the dog's back with the coin in its mouth, but when the dog barked, the cat was startled and dropped it into the river.",
    "japanese": "無事に取り戻した帰り、川を渡る際に犬の背中に乗っていた猫は、犬の鳴き声に驚いて大判を川に落としてしまいました。",
    "explanation": {
      "en": "The passage explains '犬(いぬ)が吠えた(ほえた)ときに驚いて(おどろいて)川(かわ)の中に落として(おとして)しまいました' (when the dog barked, the cat was startled and dropped it).",
      "ja": "文章の中に「犬が吠えたときに驚いて川の中に落としてしまいました」とあります。"
    }
  },
  {
    "id": "gr_n4_59",
    "type": "reading",
    "category": "graded_reader",
    "passage": "犬(いぬ)は怒って(おこって)一人(ひとり)で帰って(かえって)しまいました。猫(ねこ)は諦めず(あきらめず)に川(かわ)の近く(ちかく)で待ち(まち)、大きな(おおきな)魚(さかな)を捕まえ(つかまえ)ました。その魚(さかな)のお腹(おなか)を切って(きって)みると、中から大判(おおばん)が出て(でて)来ました(きました)！",
    "pronunciation": "いぬ は おこって ひとり で かえってしまいました。ねこ は あきらめずに かわ の ちかく で まち、おおきな さかな を つかまえました。その さかな の おなか を きってみる と、なか から おおばん が でてきました！",
    "question": "猫はどのようにして川に落とした大判を見つけましたか。",
    "answers": ["捕まえた(つかまえた)魚(さかな)のお腹(おなか)の中から見つけた"],
    "wrong_answers": ["川(かわ)の底(そこ)まで潜って(もぐって)拾った(ひろった)", "猟師(りょうし)の網(あみ)にかかっていたのを見つけた", "犬(いぬ)がもう一度(いちど)探して(さがして)くれた"],
    "english": "The dog got angry and returned home alone. The cat did not give up and waited near the river, eventually catching a large fish. When the cat cut open the fish's belly, the coin came out from inside!",
    "japanese": "犬は怒って帰ってしまいましたが、残った猫は諦めずに大きな魚を捕らえ、そのお腹の中から大判を見つけ出しました。",
    "explanation": {
      "en": "The passage states 'その魚(さかな)のお腹(おなか)を切って(きって)みると、中から大判(おおばん)が出て(でて)来ました' (cut open the fish's belly, the coin came out from inside).",
      "ja": "文章の中に「その魚のお腹を切ってみると、中から大判が出て来ました」とあります。"
    }
  },
  {
    "id": "gr_n4_60",
    "type": "reading",
    "category": "graded_reader",
    "passage": "猫(ねこ)は大判(おおばん)をお爺さん(おじいさん)たちに届け(とどけ)て、大変(たいへん)褒められ(ほめられ)ました。それから、猫(ねこ)は家(いえ)の中で大切(たいせつ)に飼われる(かわる)ようになり、犬(いぬ)は外(そと)で留守番(るすばん)をするようになったと言われています(いわれています)。",
    "pronunciation": "ねこ は おおばん を おじいさんたち に とどけ、たいへん ほめられました。それから、ねこ は いえ の なか で たいせつ に かわれる ように なり、いぬ は そと で るすばん を する ように なった と いわれています。",
    "question": "この出来事のあと、猫はどうなりましたか。",
    "answers": ["家(いえ)の中で大切(たいせつ)に飼われる(かわる)ようになった"],
    "wrong_answers": ["隣(となり)の欲張り(よくばり)な男(おとこ)のペットになった", "山(やま)へ戻って(もどって)野良猫(のらねこ)になった", "お爺(じい)さんの代わりに(かわりに)畑(はたけ)仕事(しごと)をした"],
    "english": "The cat delivered the coin to the old couple and was highly praised. Since then, it is said that cats came to be kept affectionately inside the house, while dogs came to watch the house outside.",
    "japanese": "無事に大判を届けた猫は非常に褒められ、これがきっかけで猫は室内で飼われ、犬は屋外で番をするようになったと言われています。",
    "explanation": {
      "en": "The passage states '猫(ねこ)は家(いえ)の中で大切(たいせつ)に飼われる(かわる)ようになり' (cats came to be kept inside the house).",
      "ja": "文章の中に「猫は家の中で大切に飼われるようになり」とあります。"
    }
  }
];

const story13 = [
  {
    "id": "gr_n4_61",
    "type": "reading",
    "category": "graded_reader",
    "passage": "あるお寺(おてら)の小僧(こぞう)が、栗(くり)を拾う(ひろう)ために山(やま)へ入る(はいる)ことになりました。和尚さん(おしょうさん)は「山(やま)には山姥(やまうば)という恐ろしい(おそろしい)鬼婆(おにばば)がいるから気(き)をつけろ」と言って(いって)、三枚(さんまい)の魔法(まほう)の札(ふだ)をくれました。",
    "pronunciation": "ある おてら の こぞう が、くり を ひろう ため に やま へ はいる こと に なりました。おしょうさん は やま には やまうば という おそろしい おにばば が いる から き を つけろ と いって、さんまい の まほう の ふだ を くれました。",
    "question": "和尚さんは山に入る小僧に何を渡しましたか。",
    "answers": ["三枚(さんまい)の魔法(まほう)の札(ふだ)"],
    "wrong_answers": ["美味しい(おいしい)おにぎり", "大きくて(おおきくて)鋭い(するどい)斧(おの)", "山姥(やまうば)を倒す(たおす)弓矢(ゆみや)"],
    "english": "A temple boy was to go into the mountains to pick chestnuts. The priest warned him, 'Be careful because there is a terrifying demon hag called Yama-uba in the mountains,' and gave him three magic charms.",
    "japanese": "栗拾いに山へ行く小僧に対し、和尚さんは山姥を警戒するよう促し、三枚の魔除けの札を持たせました。",
    "explanation": {
      "en": "The passage says '三枚(さんまい)の魔法(まほう)の札(ふだ)をくれました' (gave him three magic charms).",
      "ja": "文章の中に「三枚の魔法の札をくれました」とあります。"
    }
  },
  {
    "id": "gr_n4_62",
    "type": "reading",
    "category": "graded_reader",
    "passage": "山(やま)で小僧(こぞう)は優しい(やさしい)おばあさんに出会い(であい)、家(いえ)に泊めて(とめて)もらいました。しかし、夜中(よなか)に目を(めを)覚ます(さます)と、おばあさんは恐ろしい(おそろしい)姿(すがた)の山姥(やまうば)でした。驚いた(おどろいた)小僧(こぞう)は急いで(いそいで)逃げ出しました(にげだしました)。",
    "pronunciation": "やま で こぞう は やさしい おばあさん に であい、いえ に とめてもらいました。しかし、よなか に め を さます と、おばあさん は おそろしい すがた の やまうば でした。おどろいた こぞう は いそいで にげだしました。",
    "question": "小僧は夜中に目を覚まして何に気づきましたか。",
    "answers": ["おばあさんが恐ろしい(おそろしい)山姥(やまうば)だったこと"],
    "wrong_answers": ["栗(くり)が全部(ぜんぶ)盗まれて(ぬすまれて)いたこと", "お寺(おてら)が火事(かじ)になっていたこと", "お財布(おさいふ)を忘れて(わすれて)きたこと"],
    "english": "In the mountains, the boy met a kind old woman and was allowed to stay at her house. However, when he woke up in the middle of the night, the old woman was Yama-uba in a terrifying form. Startled, the boy quickly ran away.",
    "japanese": "親切そうなおばあさんの家に泊まった小僧でしたが、夜中にそれが恐ろしい山姥の正体であると気づき、脱走しました。",
    "explanation": {
      "en": "The passage explains 'おばあさんは恐ろしい(おそろしい)姿(すがた)の山姥(やまうば)でした' (the old woman was Yama-uba in a terrifying form).",
      "ja": "文章の中に「おばあさんは恐ろしい姿の山姥でした」とあります。"
    }
  },
  {
    "id": "gr_n4_63",
    "type": "reading",
    "category": "graded_reader",
    "passage": "山姥(やまうば)は凄い(すごい)速さ(はやさ)で追いかけて(おいかけて)来ました(きました)。小僧(こぞう)が最初(さいしょ)の札(ふだ)を後ろ(うしろ)に投げ(なげ)て「大きな(おおきな)川(かわ)になれ！」と叫ぶ(さけぶ)と、そこには深い(ふかい)大川(おおかわ)が現れ(あらわれ)ました。",
    "pronunciation": "やまうば は すごい はやさ で おいかけてきました。こぞう が さいしょ の ふだ を うしろ に なげて おおきな かわ に なれ！ と さけぶ と、そこ には ふかい おおかわ が あらわれました。",
    "question": "最初の一枚目の札は何に変わりましたか。",
    "answers": ["大きな(おおきな)川(かわ)"],
    "wrong_answers": ["泥(どろ)の深い(ふかい)沼(ぬま)", "とても高い(たかい)山(やま)", "激しい(はげしい)火(ひ)の海(うみ)"],
    "english": "Yama-uba came chasing with tremendous speed. The boy threw the first charm behind him and shouted 'Become a big river!', and a deep, large river appeared there.",
    "japanese": "追ってくる山姥から逃れるため、小僧が最初の一枚を投げて叫ぶと、背後に深い大川が出現しました。",
    "explanation": {
      "en": "The passage states '「大きな(おおきな)川(かわ)になれ！」と叫ぶ(さけぶ)と、そこには深い(ふかい)大川(おおかわ)が現れ(あらわれ)ました' (shouted 'Become a big river!', a deep, large river appeared).",
      "ja": "文章の中に「大川（大きな川）が現れました」とあります。"
    }
  },
  {
    "id": "gr_n4_64",
    "type": "reading",
    "category": "graded_reader",
    "passage": "山姥(やまうば)は川(かわ)の水を(みずを)全部(ぜんぶ)飲んで(のんで)追いかけて(おいかけて)来ました(きました)。小僧(こぞう)が二枚目(にまいめ)の札(ふだ)を投げ(なげ)て「トゲの山(やま)になれ！」と叫ぶ(さけぶ)と、たくさんの鋭い(するどい)トゲがある木(き)が山(やま)のように現れ(あらわれ)ました。",
    "pronunciation": "やまうば は かわ の みず を ぜんぶ のんで おいかけてきました。こぞう が にまいめ の ふだ を なげて とげ の やま に なれ！ と さけぶ と、たくさん の するどい とげ が ある き が やま の ように あらわれました。",
    "question": "二枚目の札は何に変わりましたか。",
    "answers": ["鋭い(するどい)トゲの山(やま)"],
    "wrong_answers": ["熱い(あつい)火(ひ)の海(うみ)", "底(そこ)のない深い(ふかい)穴(あな)", "大きな(おおきな)石(いし)の壁(かべ)"],
    "english": "Yama-uba drank up all the river water and resumed the chase. When the boy threw the second charm and shouted 'Become a mountain of thorns!', trees with many sharp thorns appeared like a mountain.",
    "japanese": "川を飲み干して迫る山姥に対し、小僧が二枚目の札を投げると、トゲだらけの茨の山が現れました。",
    "explanation": {
      "en": "The passage states '「トゲの山(やま)になれ！」と叫ぶ(さけぶ)と...鋭い(するどい)トゲがある木(き)が山(やま)のように現れ(あらわれ)ました' (shouted 'Become a mountain of thorns!', sharp thorn trees appeared like a mountain).",
      "ja": "文章の中に「トゲの山になれ！と叫ぶと...鋭いトゲがある木が山のように現れました」とあります。"
    }
  },
  {
    "id": "gr_n4_65",
    "type": "reading",
    "category": "graded_reader",
    "passage": "小僧(こぞう)は三枚目(さんまいめ)の札(ふだ)で火(ひ)を出し(だし)てお寺(おてら)へ逃げ込み(にげこみ)ました。和尚さん(おしょうさん)は山姥(やまうば)に「お前(おまえ)は豆(まめ)のサイズになれるか」と聞き(きき)、小さく(ちいさく)なった山姥(やまうば)をモチに挟んで(はさんで)食べて(たべて)しまいました。",
    "pronunciation": "こぞう は さんまいめ の ふだ で ひ を だして おてら へ にげこみました。おしょうさん は やまうば に おまえ は まめ の さいず に なれる か と きき、ちいさく なった やまうば を もち に はさんで たべてしまいました。",
    "question": "和尚さんは小さくなった山姥をどうやって退治しましたか。",
    "answers": ["モチに挟んで(はさんで)食べて(たべて)しまった"],
    "wrong_answers": ["大きな(おおきな)箱(hako)に閉じ込めた(とじこめた)", "井戸(いど)の中に突き落とした(つきおとした)", "お経(おきょう)を読んで(よんで)消して(けして)しまった"],
    "english": "The boy produced fire with the third charm and escaped into the temple. The priest asked Yama-uba, 'Can you make yourself the size of a bean?' and when she became small, he sandwiched her in a mochi (rice cake) and ate her up.",
    "japanese": "火を出す三枚目の札を使ってお寺に戻った小僧を、和尚さんは知恵を絞って「豆になれるか」と山姥を煽り、小さくさせてモチで食べて撃退しました。",
    "explanation": {
      "en": "The passage states '小さく(ちいさく)なった山姥(やまうば)をモチに挟んで(はさんんで)食べて(たべて)しまいました' (sandwiched the small Yama-uba in a rice cake and ate her).",
      "ja": "文章の中に「小さくなった山姥をモチに挟んで食べてしまいました」とあります。"
    }
  }
];

const story14 = [
  {
    "id": "gr_n4_66",
    "type": "reading",
    "category": "graded_reader",
    "passage": "俵藤太(たわらのとうた)という強い(つよい)武士(ぶし)がいました。ある日(ひ)、琵琶湖(びわこ)の橋(はし)の上に大きな(おおきな)大蛇(だいじゃ)（龍(りゅう)）が寝て(ねて)いました。人々(ひとびと)は恐れて(おそれて)渡れ(わたれ)ませんでしたが、藤太(とうた)は恐れず(おそれず)にその大蛇(だいじゃ)を踏んで(ふんで)渡りました(わたりました)。",
    "pronunciation": "たわらのとうた という つよい ぶし が いました。あるひ、びわこ の はし の うえ に おおきな だいじゃ（りゅう）が ねていました。ひとびと は おそれて わたれませんでした が、とうた は おそれずに その だいじゃ を ふんで わたりました。",
    "question": "俵藤太は橋の上に大蛇（龍）が寝ているのを見てどうしましたか。",
    "answers": ["恐れず(おそれず)に大蛇(だいじゃ)を踏んで(ふんで)渡った(わたった)"],
    "wrong_answers": ["驚いて(おどろいて)引き返して(ひきかえして)逃げた(にげた)", "大男(おおおとこ)を呼んで(よんで)大蛇(だいじゃ)を退治(たいじ)させた", "大蛇(だいじゃ)が起きる(おきる)までそこで待った(まった)"],
    "english": "There was a strong warrior named Tawara Toda. One day, a huge serpent (dragon) was sleeping on a bridge over Lake Biwa. People were afraid and could not cross, but Toda courageously stepped on the serpent and crossed over.",
    "japanese": "俵藤太という豪胆な武士がおり、人々が恐れて近づけない琵琶湖の橋に寝そべる巨大な大蛇を踏み越えていきました。",
    "explanation": {
      "en": "The passage states '藤太(とうた)は恐れず(おそれず)にその大蛇(だいじゃ)を踏んで(ふんで)渡りました' (Toda courageously stepped on the serpent and crossed).",
      "ja": "文章の中に「藤太は恐れずにその大蛇を踏んで渡りました」とあります。"
    }
  },
  {
    "id": "gr_n4_67",
    "type": "reading",
    "category": "graded_reader",
    "passage": "すると大蛇(だいじゃ)は美しい(うつくしい)男(おとこ)（竜王(りゅうおう)）に変身(へんしん)しました。竜王(りゅうおう)は「私(わたし)の国(くに)が三上山(みかみやま)の百足(むかで)（大きな(おおきな)虫(むし)）に襲われて(おそわれて)困って(こまって)います。どうか助けて(たすけて)ください」と頼み(たのみ)ました。",
    "pronunciation": "すると だいじゃ は うつくしい おとこ（りゅうおう）に へんしん しました。りゅうおう は わたし の くに が みかみやま の むかで（おおきな むし）に おそわれて こまっています。どうか たすけて ください と たのみました。",
    "question": "竜王は俵藤太にどのようなお願いをしましたか。",
    "answers": ["竜王(りゅうおう)の国(くに)を襲う(おそう)百足(むかで)を退治(たいじ)してほしい"],
    "wrong_answers": ["川(かわ)に落とした(おとした)金の(きんの)斧(おの)を探して(さがして)ほしい", "美しい(うつくしい)お姫様(おひめさま)と結婚(けっこん)してほしい", "琵琶湖(びわこ)の魚(さかな)をたくさん釣って(つって)ほしい"],
    "english": "Then, the serpent transformed into a handsome man (the Dragon King). The Dragon King requested, 'My country is being attacked by a giant centipede from Mount Mikami. Please save us.'",
    "japanese": "大蛇は竜王へと変身し、三上山を荒らして自らの竜宮城をも脅かす巨大な百足を退治してほしいと懇願しました。",
    "explanation": {
      "en": "The Dragon King requested '私(わたし)の国(くに)が三上山(みかみやま)の百足(むかで)...に襲われて...助けて(たすけて)ください' (My country is attacked by a centipede, please save us).",
      "ja": "文章の中に「私の国が三上山の百足に襲われて困っています。どうか助けてください」とあります。"
    }
  },
  {
    "id": "gr_n4_68",
    "type": "reading",
    "category": "graded_reader",
    "passage": "藤太(とうた)は竜王(りゅうおう)と一緒に(いっしょに)山(やま)へ行き(いき)、山(やま)を七巻き(ななまき)するほど巨大な(きょだいな)百足(むかで)を見つけ(みつけ)ました。藤太(とうた)は強い(つよい)弓(ゆみ)で矢(や)を射ました(いました)が、百足(むかで)の皮膚(ひふ)は硬く(かたく)、矢(や)は跳ね返されて(はねかえされて)しまいました。",
    "pronunciation": "とうた は りゅうおう と いっしょ に やま へ いき、やま を ななまき する ほど きょだいな むかで を みつけました。とうた は つよい ゆみ で や を いました が、むかで の ひふ は かたく、や は はねかえされてしまいました。",
    "question": "藤太が放った最初の矢はどうなりましたか。",
    "answers": ["百足(むかで)の皮膚(ひふ)が硬く(かたく)て跳ね返された(はねかえされた)"],
    "wrong_answers": ["百足(むかで)の頭(あたま)に当たって(あたって)倒した(たおした)", "風(かぜ)に流されて(ながされて)見失って(みうしなって)しまった", "百足(むかで)が空(そら)へ飛んで(とんで)逃げ(にげ)た"],
    "english": "Toda went to the mountain with the Dragon King and found a centipede so colossal that it wrapped around the mountain seven times. Toda shot an arrow with his strong bow, but the centipede's skin was so hard that the arrow bounced off.",
    "japanese": "山を七重半も取り巻く大百足に対し、強弓で矢を射た藤太でしたが、非常に硬い皮膚のせいで矢が弾かれました。",
    "explanation": {
      "en": "The passage says '百足(むかで)の皮膚(ひふ)は硬く(かたく)、矢(や)は跳ね返されて(はねかえされて)しまいました' (the skin was hard, the arrow bounced off).",
      "ja": "文章の中に「百足の皮膚は硬く、矢は跳ね返されてしまいました」とあります。"
    }
  },
  {
    "id": "gr_n4_69",
    "type": "reading",
    "category": "graded_reader",
    "passage": "藤太(とうた)は「百足(むかで)は人間の(にんげんの)唾(つば)に弱い(よわい)」という伝承(でんしょう)を思い出し(おもいだし)ました。最後(さいご)の矢(や)に自分の唾(つば)をつけ、祈り(いのり)を込めて(こめて)射る(いる)と、矢(や)は見事(みごと)に百足(むかで)の眉間(みけん)を射抜いて(いぬいて)、退治(たいじ)に成功(せいこう)しました。",
    "pronunciation": "とうた は むかで は にんげん の つば に よわい という でんしょう を おもいだしました。さいご の や に じぶん の つば を つけ、いのり を こめて いる と、や は みごと に むかで の みけん を いぬいて、たいじ に せいこう しました。",
    "question": "藤太はどうやって百足を退治しましたか。",
    "answers": ["矢(や)に自分の唾(つば)をつけて百足(むかで)に射た(いた)"],
    "wrong_answers": ["大きな(おおきな)斧(おの)で百足(むかで)を切り刻んだ(きりきざんだ)", "水を(みずを)全部(ぜんぶ)飲ませて(のませて)溺れさせた(おぼれさせた)", "山姥(やまうば)を呼んで(よんで)食べさせた(たべさせた)"],
    "english": "Toda recalled a legend that centipedes are vulnerable to human saliva. He put his own saliva on the final arrow and shot it with a prayer. The arrow brilliantly pierced right between the centipede's eyes, succeeding in defeating it.",
    "japanese": "唾が弱点であるとの言い伝えを思い出した藤太は、矢の先に自身の唾液を塗り、見事に命中させて退治を遂げました。",
    "explanation": {
      "en": "The passage says '最後(さいご)の矢(や)に自分の唾(つば)をつけ...百足(むかで)の眉間(みけん)を射抜いて(いぬいて)' (put his saliva on the final arrow and pierced between the centipede's eyes).",
      "ja": "文章の中に「最後の矢に自分の唾をつけ...百足の眉間を射抜いて、退治に成功しました」とあります。"
    }
  },
  {
    "id": "gr_n4_70",
    "type": "reading",
    "category": "graded_reader",
    "passage": "喜んだ(よろこんだ)竜王(りゅうおう)はお礼(おれい)として、いくら食べても(たべても)無くならない(なくならない)「米俵(こめだわら)」や不思議な(ふしぎな)絹(きぬ)を藤太(とうた)にあげました。藤太(とうた)は一生(いっしょう)豊かに(ゆたかに)暮らし(くらしました)。",
    "pronunciation": "よろこんだ りゅうおう は おれい とし て、いくら たべても なくならない こめだわら や ふしぎな きぬ を とうた に あげました。とうた は いっしょう ゆたかに くらしました。",
    "question": "竜王は俵藤太にどのような不思議なお礼をあげましたか。",
    "answers": ["いくら食べても(たべても)無くならない(なくならない)米俵(こめだわら)"],
    "wrong_answers": ["琵琶湖(びわこ)の底(そこ)にある金の(きんの)お城(おしろ)", "空(そら)を飛ぶ(とぶ)ことができる魔法(まほう)の靴(くつ)", "百足(むかで)を簡単に(かんたんに)倒せる(たおせる)魔法の剣"],
    "english": "The delighted Dragon King presented Toda with a 'rice straw bag' that would never run empty no matter how much was eaten, as well as mysterious silk. Toda lived in abundance for the rest of his life.",
    "japanese": "歓喜した竜王は、いくら食べても尽きることのない米俵や無限に湧き出る絹を贈り、藤太は生涯安泰に過ごしました。",
    "explanation": {
      "en": "The passage states 'いくら食べても(たべても)無くならない(なくならない)「米俵(こめだわら)」' (a rice bag that never runs empty no matter how much was eaten).",
      "ja": "文章の中に「いくら食べても無くならない『米俵』」とあります。"
    }
  }
];

const story15 = [
  {
    "id": "gr_n4_71",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある漁師(りょうし)が、村(むら)の人々(ひとびと)を集めて(あつめて)ご馳走(ごちそう)を振る舞いました(ふるまいました)。そのご馳走(ごちそう)の中(なか)には、海の(うみの)底(そこ)から捕って(とって)きた「人魚(にんぎょ)の肉(にく)」が含まれて(ふくまれて)いました。",
    "pronunciation": "ある りょうし が、むら の ひとびと を あつめて ごちそう を ふるまいました。その ごちそう の なか には、うみ の そこ から とってきた にんぎょ の にく が ふくまれていました。",
    "question": "漁師が振る舞ったご馳走の中には、何の肉が含まれていましたか。",
    "answers": ["人魚(にんぎょ)の肉(にく)"],
    "wrong_answers": ["美味しい(おいしい)イルカの肉", "巨大な(きょだいな)クジラの肉", "山(やま)で獲れた(とれた)イノシシの肉"],
    "english": "A certain fisherman gathered the villagers and treated them to a grand feast. Inside the feast was 'mermaid meat' that he had harvested from the bottom of the sea.",
    "japanese": "ある漁師が村人に振る舞った宴のご馳走に、偶然捕らえた不思議な人魚の肉が添えられていました。",
    "explanation": {
      "en": "The passage states '「人魚(にんぎょ)の肉(にく)」が含まれて(ふくまれて)いました' (mermaid meat was included).",
      "ja": "文章の中に「『人魚の肉』が含まれていました」とあります。"
    }
  },
  {
    "id": "gr_n4_72",
    "type": "reading",
    "category": "graded_reader",
    "passage": "村人(むらびと)たちは「人魚(にんぎょ)の肉(にく)を食べる(たべる)と恐ろしい(おそろしい)ことが起きる(おきる)」と噂(うわさ)して食べ(たべ)ませんでした。しかし、ある村人(むらびと)の幼い(おさない)娘(むすめ)が、知らずに(しらずに)その肉(にく)を一口(ひとくち)食べて(たべて)しまいました。",
    "pronunciation": "むらびとたち は にんぎょ の にく を たべる と おそろしい こと が おきる と うわさ して たべませんでした。しかし、ある むらびと の おさない むすめ が、しらずに その にく を ひとくち たべてしまいました。",
    "question": "どうして幼い娘は人魚の肉を食べてしまったのですか。",
    "answers": ["知らずに(しらずに)一口(ひとくち)食べて(たべて)しまったから"],
    "wrong_answers": ["とても美味しそう(おいしそう)に見えた(みえた)から", "お父さん(おとうさん)に食べるように言われた(いわれた)から", "お腹(おなか)が空いて(すいて)我慢(がまん)できなかったから"],
    "english": "The villagers rumored that 'dreadful things will happen if you eat mermaid meat' and did not eat it. However, a certain villager's young daughter unknowingly ate a bite of the meat.",
    "japanese": "不吉であると恐れた大人たちが口をつけなかった中、事情を知らない幼い娘がそれを食べてしまいました。",
    "explanation": {
      "en": "The passage says '知らずに(しらずに)その肉(にく)を一口(ひとくち)食べて(たべて)しまいました' (unknowingly ate a bite of the meat).",
      "ja": "文章の中に「知らずにその肉を一口食べてしまいました」とあります。"
    }
  },
  {
    "id": "gr_n4_73",
    "type": "reading",
    "category": "graded_reader",
    "passage": "娘(むすめ)は大きくなり(おおきくなり)、とても美しい(うつくしい)女性(じょせい)になりました。驚く(おどろく)ことに、何年(なんねん)経っても(たっても)彼女(かのじょ)の見た目(みため)は全く(まったく)変わらず(かわらず)、若く(わかく)て美しい(うつくしい)ままでした。",
    "pronunciation": "むすめ は おおきくなり、てとても うつくしい じょせい に なりました。おどろく こと に、なんねん たっても かのじょ の みため は まったく かわらず、わかくて うつくしい まま でした。",
    "question": "大人になった娘にどのような不思議なことが起きましたか。",
    "answers": ["何年(なんねん)経っても(たっても)見た目(みため)が全く(まったく)変わらず(かわらず)若かった"],
    "wrong_answers": ["突然(とつぜん)鳥(とり)のように空(そら)を飛べる(とべる)ようになった", "海(うみ)に入ると(はいると)人魚(にんぎょ)に変身(へんしん)するようになった", "言葉(ことば)が話せなく(はなせなく)なってしまった"],
    "english": "The girl grew up to become a very beautiful woman. Surprisingly, no matter how many years passed, her appearance did not change at all, remaining young and beautiful.",
    "japanese": "成長して麗しい娘となった彼女は、人魚の肉の不老不死の力により、歳月がいくら流れても年老いることがありませんでした。",
    "explanation": {
      "en": "The passage explains '何年(なんねん)経っても(たっても)彼女(かのじょ)の見た目(みため)は全く(まったく)変わらず(かわらず)、若く(わかく)て美しい(うつくしい)ままでした' (no matter how many years passed, her appearance did not change, remaining young and beautiful).",
      "ja": "文章の中に「何年経っても彼女の見た目は全く変わらず、若くて美しいままでした」とあります。"
    }
  },
  {
    "id": "gr_n4_74",
    "type": "reading",
    "category": "graded_reader",
    "passage": "彼女(かのじょ)は結婚(けっこん)しましたが、夫(おっと)も子供(こども)も友達(ともだち)もみんな老いて(おいて)死んで(しんで)いきました。彼女(かのじょ)だけが死ね(しね)ないため、とても深い(ふかい)孤独(こどく)と悲しみ(かなしみ)を経験(けいけん)しました。",
    "pronunciation": "かのじょ は けっこん しました が、おっと も こども も ともだち も みんな おいて しんでいきました。かのじょ だけ が しねない ため、てとても ふかい こどく と かなしみ を けいけん しました。",
    "question": "死ねない彼女はどのような悲しみを経験しましたか。",
    "answers": ["夫(おっと)や子供(こども)など愛する(あいする)人々(ひとびと)が老いて(おいて)先に(さきに)死んで(しんで)いく孤独(こどく)"],
    "wrong_answers": ["お金(おかね)が全く(まったく)無くなって(なくなって)生活(せいかつ)できなくなる悲しみ", "お城(しろ)に捕らえられて(とらえられて)出られなく(でられなく)なる悲しみ", "海(うみ)の魔女(まじょ)に声(こえ)を奪われる(うばわれる)悲しみ"],
    "english": "She married, but her husband, children, and friends all aged and died. Because she alone could not die, she experienced deep loneliness and sorrow.",
    "japanese": "結婚した夫も、愛する子供たちや親しい友人も、皆自分より先に老いて他界してしまい、死ねない彼女は果てしない孤独を味わいました。",
    "explanation": {
      "en": "The passage shows she faced sorrow because '夫(おっと)も子供(こども)も友達(ともだち)もみんな老いて(おいて)死んで(しんで)いきました' (husband, children, friends all aged and died).",
      "ja": "文章の中に「夫も子供も友達もみんな老いて死んでいきました。彼女だけが死ねないため...孤独と悲しみを経験しました」とあります。"
    }
  },
  {
    "id": "gr_n4_75",
    "type": "reading",
    "category": "graded_reader",
    "passage": "彼女(かのじょ)は尼(あま)（仏教(ぶっきょう)の修行者(しゅぎょうしゃ)）になり、日本中(にほんじゅう)を旅(たび)して人々(ひとびと)を助けました(たすけました)。そして八百年(はっぴゃくねん)後(ご)、静かな(しずかな)洞窟(どうくつ)に入り(はいり)、静かに(しずかに)眠り(ねむり)につきました。",
    "pronunciation": "かのじょ は あま（ぶっきょう の しゅぎょうしゃ）に なり、にほんじゅう を たび して ひとびと を たすけました。そして はっぴゃくねんご、しずかな どうくつ に はいり、しずかに ねむり に つきました。",
    "question": "彼女は最後にどうなりましたか。",
    "answers": ["八百年(はっぴゃくねん)後(ご)に洞窟(どうくつ)に入って(はいって)静かに(しずかに)眠り(ねむり)についた"],
    "wrong_answers": ["空(そら)へ飛んで(とんで)いって美しい(うつくしい)星(ほし)になった", "竜王(りゅうおう)の国(くに)へ行って(いって)人魚姫(にんぎょひめ)になった", "若者(わかもの)の源介(げんすけ)と結婚(けっこん)して幸せ(しあわせ)にくなった"],
    "english": "She became a nun (a Buddhist practitioner) and traveled all over Japan helping people. After 800 years, she entered a quiet cave and peacefully fell into eternal sleep.",
    "japanese": "尼となって全国を行脚し徳を積んだ彼女は、800年の歳月を経て静かな洞窟へと身を隠し、永きにわたる眠りにつきました。",
    "explanation": {
      "en": "The passage says '八百年(はっぴゃくねん)後(ご)...静かに(しずかに)眠り(ねむり)につきました' (after 800 years... fell into a quiet sleep).",
      "ja": "文章の中に「八百年後、静かな洞窟に入り、静かに眠りにつきました」とあります。"
    }
  }
];

cache.n4['11'] = story11;
cache.n4['12'] = story12;
cache.n4['13'] = story13;
cache.n4['14'] = story14;
cache.n4['15'] = story15;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log("Successfully appended stories 11 to 15 for N4 to cache!");
