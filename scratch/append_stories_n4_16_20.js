import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

const story16 = [
  {
    "id": "gr_n4_76",
    "type": "reading",
    "category": "graded_reader",
    "passage": "天の川(あまのがわ)の近く(ちかく)に、天の神様(てんのかみさま)の娘(むすめ)である織姫(おりひめ)という美しい(うつくしい)お姫様(おひめさま)がいました。織姫(おりひめ)は神様(かみさま)たちのために、毎日(まいにち)一生懸命(いっしょうけんめい)美しい(うつくしい)布(ぬの)を織って(おって)いました。",
    "pronunciation": "あまのがわ の ちかく に、てん の かみさま の むすめ である おりひめ という うつくしい おひめさま が いました。おりひめ は かみさまたち の ために、まいにち いっしょうけんめい うつくしい ぬの を おっていました。",
    "question": "織姫は天の川の近くで毎日何をしていましたか。",
    "answers": ["美しい(うつくしい)布(ぬの)を織る(おる)こと"],
    "wrong_answers": ["天の川(あまのがわ)で泳ぐ(およぐ)こと", "美味しい(おいしい)料理(りょうり)を作ること", "牛(うし)の世話(せわ)をすること"],
    "english": "Near the Milky Way, there was a beautiful princess named Orihime, the daughter of the Sky King. Orihime worked hard weaving beautiful cloth for the gods every day.",
    "japanese": "織姫は天の川の近くで、神々のために美しい布を織る仕事を毎日熱心に行っていました。",
    "explanation": {
      "en": "The passage says '織姫(おりひめ)は...毎日(まいにち)一生懸命(いっしょうけんめい)美しい(うつくしい)布(ぬの)を織って(おって)いました' (Orihime worked hard weaving beautiful cloth every day).",
      "ja": "文章の中に「毎日一生懸命美しい布を織っていました」とあります。"
    }
  },
  {
    "id": "gr_n4_77",
    "type": "reading",
    "category": "graded_reader",
    "passage": "織姫(おりひめ)は、牛(うし)の世話(せわ)をする働き者(はたらきもの)の彦星(ひこぼし)と出会い(であい)、二人は結婚(けっこん)しました。しかし、結婚(けっこん)したあと、二人は毎日(まいにち)遊んで(あそんで)ばかりで、全く(まったく)働かなく(はたらかなく)なってしまいました。",
    "pronunciation": "おりひめ は、うし の せわ を する はたらきもの の ひこぼし と であい、ふたり は けっこん しました。しかし、けっこん した あと、ふたり は まいにち あそんで ばかり で、まったく はたらかなく なってしまいました。",
    "question": "結婚したあとの二人はどうなりましたか。",
    "answers": ["遊んで(あそんで)ばかりで全く(まったく)働かなくなった"],
    "wrong_answers": ["もっと一生懸命(いっしょうけんめい)働く(はたらく)ようになった", "琵琶湖(びわこ)へ旅行(りょこう)に出かけた(でかけた)", "喧嘩(けんか)をして別れて(わかれて)しまった"],
    "english": "Orihime met Hikoboshi, a hard-working youth who looked after cows, and the two married. However, after getting married, they spent every day just playing and stopped working altogether.",
    "japanese": "織姫は働き者の彦星と出会って結婚しましたが、結婚後は二人とも遊んでばかりで全く働かなくなってしまいました。",
    "explanation": {
      "en": "The passage explains '二人は毎日(まいにち)遊んで(あそんで)ばかりで、全く(まったく)働かなく(はたらかなく)なってしまいました' (they spent every day just playing and stopped working altogether).",
      "ja": "文章の中に「二人は毎日遊んでばかりで、全く働かなくなってしまいました」とあります。"
    }
  },
  {
    "id": "gr_n4_78",
    "type": "reading",
    "category": "graded_reader",
    "passage": "怒った(おこった)天の神様(てんのかみさま)は、二人を天の川(あまのがわ)の東(ひがし)と西(にし)に引き離して(ひきはなして)しまいました。二人はお互い(おたがい)に会う(あう)ことができなくなり、毎日(まいにち)泣いて(ないて)暮らしました(くらしました)。",
    "pronunciation": "おこった てん の かみさま は、ふたり を あまのがわ の ひがし と にし に ひきはなしてしまいました。ふたり は おたがい に あう こと が できなく なり、まいにち ないて くらしました。",
    "question": "神様が怒って二人をどうしましたか。",
    "answers": ["天の川(あまのがわ)の東(ひがし)と西(にし)に引き離した"],
    "wrong_answers": ["人間(にんげん)の世界(せかい)に落とした(おとした)", "大きな(おおきな)カゴに閉じ込め(とじこめ)た", "モチに挟んで(はさんで)食べて(たべて)しまった"],
    "english": "The angry Sky King separated them onto the east and west sides of the Milky Way. The two were no longer able to meet and spent their days weeping.",
    "japanese": "怒った天の神様は、二人を天の川の東と西に引き離し、会えないようにしてしまいました。",
    "explanation": {
      "en": "The Sky King separated them: '二人を天の川(あまのがわ)の東(ひがし)と西(にし)に引き離して(ひきはなして)しまいました'.",
      "ja": "文章の中に「二人を天の川の東と西に引き離してしまいました」とあります。"
    }
  },
  {
    "id": "gr_n4_79",
    "type": "reading",
    "category": "graded_reader",
    "passage": "二人が悲しむ(かなしむ)のを見て(みて)、神様(かみさま)は「一生懸命(いっしょうけんめい)働く(はたらく)なら、一年に(いちねんに)一度(いちど)だけ、七月七日(しちがつなのか)の夜(よる)に会わせて(あわせて)あげよう」と約束(やくそく)しました。",
    "pronunciation": "ふたり が かなしむ の を みて、かみさま は いっしょうけんめい はたらく なら、いちねん に いちど だけ、しちがつ なのか の よる に あわせてあげよう と やくそく しました。",
    "question": "神様は二人にいつ会わせてあげると約束しましたか。",
    "answers": ["七月七日(しちがつなのか)の夜(よる)"],
    "wrong_answers": ["毎月(まいつき)最初の月曜日(げつようび)", "お正月(おしょうがつ)の朝(あさ)", "八百年(はっぴゃくねん)に一度(いちど)の夜(よる)"],
    "english": "Seeing how sad they were, the Sky King made a promise: 'If you work hard, I will let you meet just once a year, on the night of July 7th'.",
    "japanese": "二人が悲しむのを見た神様は、真面目に働くことを条件に、年に一度だけ七月七日の夜に会わせると約束しました。",
    "explanation": {
      "en": "The passage says '一年に(いちねんに)一度(いちど)だけ、七月七日(しちがつなのか)の夜(よる)に会わせて(あわせて)あげよう' (let you meet once a year, on the night of July 7th).",
      "ja": "文章の中に「一年に一度だけ、七月七日の夜に会わせてあげようと約束しました」とあります。"
    }
  },
  {
    "id": "gr_n4_80",
    "type": "reading",
    "category": "graded_reader",
    "passage": "七月七日(しちがつなのか)になると、カササギという鳥(とり)たちが天の川(あまのがわ)に羽(はね)を広げて(ひろげて)橋(はし)を作って(つくって)くれます。二人はこの橋(はし)を渡って(わたって)会う(あう)ことができますが、雨(あめ)が降る(ふる)と会えなく(あえなく)なります。",
    "pronunciation": "しちがつ なのか に なると、かささぎ という とりたち が あまのがわ に はね を ひろげて はし を つくってくれます。ふたり は この はし を わたって あう こと が できます が、あめ が ふる と あえなく なります。",
    "question": "二人が天の川を渡るために、鳥たちは何を作ってくれますか。",
    "answers": ["羽(はね)を広げた(ひろげた)橋(はし)"],
    "wrong_answers": ["空(そら)を飛ぶ(とぶ)ための魔法(まほう)のじゅうたん", "大きな(おおきな)新しい(あたらしい)船(ふね)", "光り輝く(ひかりかがやく)金の(きんの)ロープ"],
    "english": "When July 7th comes, birds called magpies spread their wings across the Milky Way to make a bridge. The two can cross this bridge to meet, but if it rains, they cannot meet.",
    "japanese": "七月七日にはカササギが羽を広げて天の川に橋を架けてくれますが、雨が降ると天の川が増水して会えなくなります。",
    "explanation": {
      "en": "The passage states 'カササギという鳥(とり)たちが天の川(あまのがわ)に羽(はね)を広げて(ひろげて)橋(はし)を作って(つくって)くれます' (birds called magpies spread wings and make a bridge).",
      "ja": "文章の中に「カササギという鳥たちが天の川に羽を広げて橋を作ってくれます」とあります。"
    }
  }
];

const story17 = [
  {
    "id": "gr_n4_81",
    "type": "reading",
    "category": "graded_reader",
    "passage": "隠岐の島(おきのしま)に住む(すむ)白い(しろい)兎(うさぎ)が、因幡(いなば)の国(くに)へ渡り(わたり)たいと思い(おもい)ました。兎(うさぎ)は海の(うみの)サメたちに「どちらの仲間(なかま)が多い(おおい)か比べ(くらべ)よう。一列(いちれつ)に並んで(ならんで)橋(はし)になってくれ」と騙し(だまし)ました。",
    "pronunciation": "おきのしま に すむ しろい うさぎ が、いなば の くに へ わたりたい と おモいました。うさぎ は うみ の さめたち に どちら の なかま が おおい か くらべよう。いちれつ に ならんで はし に なって くれ と だましました。",
    "question": "兎はサメたちを騙して何にさせましたか。",
    "answers": ["一列(いちれつ)に並んだ(ならんで)橋(はし)"],
    "wrong_answers": ["深い(ふかい)海の(うみの)底(そこ)の案内(あんない)", "美味しい(おいしい)魚(さかな)を捕る(とる)仕事(しごと)", "山(やま)での相撲(すもう)の相手(あいて)"],
    "english": "A white rabbit living on Oki Island wanted to cross over to the land of Inaba. The rabbit tricked the sharks in the sea, saying 'Let's compare which of our groups is larger. Line up in a row and become a bridge for me'.",
    "japanese": "隠岐の島にいた白兎は、海を渡るためにサメたちを騙し、並べて橋の代わりにしようと企てました。",
    "explanation": {
      "en": "The passage states '一列(いちれつ)に並んで(ならんで)橋(はし)になってくれ' (line up in a row and become a bridge).",
      "ja": "文章の中に「一列に並んで橋になってくれと騙しました」とあります。"
    }
  },
  {
    "id": "gr_n4_82",
    "type": "reading",
    "category": "graded_reader",
    "passage": "兎(うさぎ)はサメの背中(せなか)を渡り(わたり)、あと少し(すこし)で陸(りく)に着く(つく)ときに「騙された(だまされた)とも知らずに(しらずに)馬鹿な(ばかな)サメたちだ！」と言って(いって)しまいました。怒った(おこった)最後の(さいごの)サメに、兎(うさぎ)は皮(かわ)を剥ぎ取られて(はぎとられて)しまいました。",
    "pronunciation": "うさぎ は さめ の せなか を わたり、あと すこし で りく に つく とき に だまされた とも しらずに ばかな さめたち だ！ と いってしまいました。おこった さいご の さめ に、うさぎ は かわ を はぎとられてしまいました。",
    "question": "サメたちはどうして兎の皮を剥ぎ取りましたか。",
    "answers": ["兎(うさぎ)に騙された(だまされた)ことを知って(しって)怒った(おこって)から"],
    "wrong_answers": ["兎(うさぎ)の肉(にく)を食べて(たべて)みたかったから", "兎(うさぎ)が海(うみ)に落ちて(おちて)溺れそう(おぼれそう)になったから", "お腹(おなか)が空いて(すいて)我慢(がまん)できなかったから"],
    "english": "The rabbit crossed the backs of the sharks, and when he was just a little away from reaching the land, he said 'Stupid sharks, you didn't even realize you were tricked!' The last shark got angry and stripped the rabbit's skin off.",
    "japanese": "サメの上を渡りきりそうになった白兎は、サメをからかって正体を漏らしたため、激怒したサメに皮膚を剥ぎ取られました。",
    "explanation": {
      "en": "The passage explains the sharks got angry because they realized they were tricked: '騙された(だまされた)とも知らずに...怒った(おこった)最後の(さいごの)サメに、皮(かわ)を剥ぎ取られて(はぎとられて)しまいました'.",
      "ja": "嘘をついてサメを馬鹿にした結果、怒ったサメに皮を剥がされてしまいました。"
    }
  },
  {
    "id": "gr_n4_83",
    "type": "reading",
    "category": "graded_reader",
    "passage": "赤裸(あかはだか)になり泣いて(ないて)いる兎(うさぎ)に、意地悪な(いじわるな)神様(かみさま)たちが「海(うみ)の水(みず)で体を(からだを)洗い(あらい)、風(かぜ)に当たって(あたって)乾かす(かわかす)と良い(よい)」と嘘(うそ)を言いました(いいました)。兎(うさぎ)の体(からだ)はもっと痛く(いたく)なりました。",
    "pronunciation": "あかはだか に なり ないている うさぎ に、いじわるな かみさまたち が うみ の みず で からだ を あらい、かぜ に あたって かわかす と よい と うそ を いいました。うさぎ の からだ は もっと いたく なりました。",
    "question": "意地悪な神様たちに嘘を教えられた兎の体はどうなりましたか。",
    "answers": ["前(まえ)よりもっと痛く(いたく)なってしまった"],
    "wrong_answers": ["すっかり治って(なおって)元気(げんき)になった", "金色(きんいろ)に光り輝く(ひかりかがやく)ようになった", "突然(とつぜん)眠く(ねむく)なって寝て(ねて)しまった"],
    "english": "To the rabbit who was naked and crying, spiteful gods lied, 'Wash your body in the sea water and dry it in the wind.' The rabbit's body became even more painful.",
    "japanese": "痛みに苦しむ兎に対し、意地悪な神様たちが塩水で洗って風で乾かすようにと嘘の対処法を教え、症状はさらに悪化しました。",
    "explanation": {
      "en": "The passage states '兎(うさぎ)の体(からだ)はもっと痛く(いたく)なりました' (the rabbit's body became even more painful).",
      "ja": "文章の中に「兎の体はもっと痛くなりました」とあります。"
    }
  },
  {
    "id": "gr_n4_84",
    "type": "reading",
    "category": "graded_reader",
    "passage": "そこに、大きな(おおきな)袋(ふくろ)を担いだ(かついだ)優しい(やさしい)大国主(おおくにぬし)が通りかかりました(とおりかかりました)。兎(うさぎ)を可哀想に(かわいそうに)思った(おもった)彼は、「綺麗な(きれいな)川(かわ)の水(みず)で体を(からだを)洗い(あらい)、蒲(がま)の花粉(かふん)の上に寝る(ねる)と治る(なおる)」と教え(おしえ)ました。",
    "pronunciation": "そこ に、おおきな ふくろ を かついだ やさしい おおくにぬし が とおりかかりました。うさぎ を かわいそう に おおもった かれ は、きれいな かわ の みず で からだ を あらい、がま の かふん の うえ に ねる と なおる と おしえました。",
    "question": "大国主は兎にどのような治療方法を教えましたか。",
    "answers": ["川(かわ)の水(みず)で体を(からだを)洗い(あらい)蒲(がま)の花粉(かふん)の上に寝る(ねる)こと"],
    "wrong_answers": ["海(うみ)の水(みず)で体を(からだを)洗い(あらい)風(かぜ)に当てる(あてる)こと", "美味しい(おいしい)おにぎりをたくさん食べる(たべる)こと", "薬(くすり)を塗って(ぬって)モチに挟む(はさむ)こと"],
    "english": "Just then, the kind Okuninushi carrying a large sack passed by. Feeling pity for the rabbit, he taught him: 'Wash your body with clean river water, and lie down on top of the pollen of cattails (gama), and you will heal'.",
    "japanese": "大きな袋を背負って通りかかった心優しい大国主は、可哀想な白兎に真の正しい治療法（淡水で洗い蒲の穂花粉をまぶす）を教えました。",
    "explanation": {
      "en": "The passage says '綺麗な(きれいな)川(かわ)の水(みず)で体を(からだを)洗い(あらい)、蒲(がま)の花粉(かふん)の上に寝る(ねる)と治る(なおる)' (wash with clean river water, lie down on cattail pollen).",
      "ja": "文章の中に「綺麗な川の水で体を洗い、蒲の花粉の上に寝ると治る」とあります。"
    }
  },
  {
    "id": "gr_n4_85",
    "type": "reading",
    "category": "graded_reader",
    "passage": "兎(うさぎ)が言われた(いわれた)通り(とおり)にすると、傷(きず)はすっかり治り(なおり)、白い(しろい)毛(け)が戻って(もどって)きました。兎(うさぎ)は感謝(かんしゃ)し、「あなたは美しい(うつくしい)八上姫(やかみひめ)と結婚(けっこん)するでしょう」と予言(よげん)しました。",
    "pronunciation": "うさぎ が いわれた とおり に する と、きず は すっかり なおり、しろい け が もどってきました。うさぎ は かんしゃ し、あなた は うつくしい やかみひめ と けっこん する でしょう と よげん しました。",
    "question": "傷が治った兎は大国主にどのような予言をしましたか。",
    "answers": ["美しい(うつくしい)八上姫(やかみひめ)と結婚(けっこん)するということ"],
    "wrong_answers": ["あなたが日本の(にほんの)天皇(てんのう)になるということ", "大男(おおおとこ)の城(しろ)を手に入れる(てにいれる)ということ", "海(うみ)の竜王(りゅうおう)から米俵(こめだわら)を貰う(もらう)ということ"],
    "english": "When the rabbit did as he was told, his wounds completely healed and his white fur returned. Grateful, the rabbit predicted, 'You will marry the beautiful Princess Yakami'.",
    "japanese": "言われた通りにしたことで完治した白兎は、感謝を込めて、大国主が八上姫と婚姻を結ぶことを予言しました。",
    "explanation": {
      "en": "The passage explains '兎(うさぎ)は...「あなたは美しい(うつくしい)八上姫(やかみひめ)と結婚(けっこん)するでしょう」と予言(よげん)しました' (the rabbit predicted 'you will marry the beautiful Princess Yakami').",
      "ja": "文章の中に「あなたは美しい八上姫と結婚するでしょうと予言しました」とあります。"
    }
  }
];

const story18 = [
  {
    "id": "gr_n4_86",
    "type": "reading",
    "category": "graded_reader",
    "passage": "昔(むかし)、海(うみ)の猟(りょう)が得意な(とくいな)海幸彦(うみさちひこ)と、山(やま)の猟(りょう)が得意な(とくいな)山幸彦(やまさちひこ)という兄弟(きょうだい)がいました。ある日(ひ)、弟(おとうと)の山幸彦(やまさちひこ)の提案(ていあん)で、二人は道具(どうぐ)を交換(こうかん)しました。",
    "pronunciation": "むかし、うみ の りょう が とくいな うみさちひこ と、やま の りょう が とくいな やまさちひこ という きょうだい が いました。あるひ、おとうと の やまさちひこ の ていあん で、ふたり は どうぐ を こうかん しました。",
    "question": "兄弟はどうして道具を交換することになりましたか。",
    "answers": ["弟(おとうと)の山幸彦(やまさちひこ)が提案(ていあん)したから"],
    "wrong_answers": ["父親(ちちおや)に命令(めいれい)されたから", "お互い(おたがい)に仕事(しごと)が嫌に(いやに)なったから", "天皇(てんのう)にお願い(おねがい)されたから"],
    "english": "Long ago, there were brothers named Umisachihiko, who excelled at sea hunting (fishing), and Yamasachihiko, who excelled at mountain hunting. One day, at the younger brother Yamasachihiko's suggestion, the two exchanged their tools.",
    "japanese": "昔、海の得意な兄・海幸彦と山の得意な弟・山幸彦という兄弟がいましたが、弟の提案により互いの道具を交換しました。",
    "explanation": {
      "en": "The passage states '弟(おとうと)の山幸彦(やまさちひこ)の提案(ていあん)で' (at the younger brother Yamasachihiko's suggestion).",
      "ja": "文章の中に「弟の山幸彦の提案で、二人は道具を交換しました」とあります。"
    }
  },
  {
    "id": "gr_n4_87",
    "type": "reading",
    "category": "graded_reader",
    "passage": "山幸彦(やまさちひこ)は海(うみ)に行きましたが、魚(さかな)は一匹(いっぴき)も釣れず(つれず)、兄(あに)の大切な(たいせつな)釣針(つりばり)を海(うみ)に落として(おとして)無くして(なくして)しまいました。兄(あに)は大変(たいへん)怒って(おこって)、「元の(もとの)釣針(つりばり)を返せ(かえせ)」と許して(ゆるして)くれませんでした。",
    "pronunciation": "やまさちひこ は うみ に いきましたが、さかな は いっぴき も つれず、あに の たいせつな つりばり を うみ に おとして なくしてしまいました。あに は たいへん おこって、もとの つりばり を かえせ と ゆるしてくれませんでした。",
    "question": "山幸彦が海へ行ったとき、どのような失敗をしましたか。",
    "answers": ["兄(あに)の大切な(たいせつな)釣針(つりばり)を海(うみ)に落として(おとして)無くした"],
    "wrong_answers": ["サメに足を(あしを)噛まれて(かまれて)怪我(けが)をした", "自分の弓(ゆみ)を山(やま)に忘れて(わすれて)きてしまった", "新しい(あたらしい)船(ふね)を嵐(あらし)で壊して(こわして)しまった"],
    "english": "Yamasachihiko went to the sea, but could not catch a single fish, and dropped his brother's precious fishhook into the sea, losing it. His brother got very angry and would not forgive him, saying 'Give me back my original fishhook'.",
    "japanese": "海へ釣りに行った山幸彦でしたが、一匹も釣れなかっただけでなく、兄の大切な釣針を海中に紛失してしまい、兄は激怒して許しませんでした。",
    "explanation": {
      "en": "The passage states '兄(あに)の大切な(たいせつな)釣針(つりばり)を海(うみ)に落として(おとして)無くして(なくして)しまいました' (dropped his brother's precious fishhook into the sea and lost it).",
      "ja": "文章の中に「兄の大切な釣針を海に落として無くしてしまいました」とあります。"
    }
  },
  {
    "id": "gr_n4_88",
    "type": "reading",
    "category": "graded_reader",
    "passage": "困り果てた(こまりはてた)山幸彦(やまさちひこ)が海辺(うみべ)で泣いて(ないて)いると、海の神様(かみさま)の助け(たすけ)で海(うみ)の宮殿(きゅうでん)（竜宮(りゅうぐう)）へ行くことになりました。そこで美しい(うつくしい)豊玉姫(とよたまひめ)と出会い(であい)、二人は結婚(けっこん)しました。",
    "pronunciation": "こまりはてた やまさちひこ が うみべ で ないている と、うみ の かみさま の たすけ で うみ の きゅうでん（りゅうぐう）へ いく こと に なりました。そこで うつくしい とよたまひめ と であい、ふたり は けっこん しました。",
    "question": "海の宮殿に行った山幸彦はそこでどうなりましたか。",
    "answers": ["美しい(うつくしい)豊玉姫(とよたまひめ)と出会って(であって)結婚(けっこん)した"],
    "wrong_answers": ["海の(うみの)魔女(まじょ)に声(こえ)を奪われて(うばわれて)しまった", "釣針(つりばり)をすぐに見つけて(みつけて)家に(いえに)帰った", "サメたちと相撲(すもう)をして遊んだ"],
    "english": "As the utterly troubled Yamasachihiko was weeping on the shore, with the help of the sea god he was sent to the Palace of the Sea (Ryugu). There he met the beautiful Toyotama-hime, and the two married.",
    "japanese": "浜辺で途方に暮れていた山幸彦は、塩椎神の計らいで海の宮殿へと行き、そこの美しい豊玉姫と結ばれました。",
    "explanation": {
      "en": "The passage explains '美しい(うつくしい)豊玉姫(とよたまひめ)と出会い(であい)、二人は結婚(けっこん)しました' (met the beautiful Toyotama-hime and married).",
      "ja": "文章の中に「そこで美しい豊玉姫と出会い、二人は結婚しました」とあります。"
    }
  },
  {
    "id": "gr_n4_89",
    "type": "reading",
    "category": "graded_reader",
    "passage": "三年の(さんねんの)歳月(さいげつ)が流れ(ながれ)ました。竜王(りゅうおう)の力(ちから)で鯛(たい)の喉(のど)に引っかかって(ひっかかって)いた釣針(つりばり)が見つかり(みつかり)ました。竜王(りゅうおう)は釣針(つりばり)と一緒に(いっしょに)、潮(しお)を満ち引き(みちひき)させる二つの(ふたつの)不思議な(ふしぎな)玉(たま)をくれました。",
    "pronunciation": "さんねん の さいげつ が ながれました。りゅうおう の ちから で たい の のど に ひっかかっていた つりばり が みつかりました。りゅうおう は つりばり と いっしょ に、しお を みちひき させる ふたつ の ふしぎな たま を くれました。",
    "question": "釣針はどこから見つかりましたか。",
    "answers": ["鯛(たい)の喉(のど)の中(なか)"],
    "wrong_answers": ["川(かわ)の底(そこ)の砂(すな)の中(なか)", "山姥(やまうば)の家(いえ)のモチの中", "大男(おおおとこ)のお城(おしろ)の宝箱(たからばこ)"],
    "english": "Three years passed. With the Dragon King's power, the lost fishhook was found caught in the throat of a sea bream. Along with the hook, the Dragon King gave him two mysterious gems that control the tides.",
    "japanese": "海の国で3年過ごした後、竜王の計らいで鯛の喉に詰まっていた釣針が発見され、竜王は潮の満ち引きを自在にする2つの潮満玉・潮干玉をくれました。",
    "explanation": {
      "en": "The hook was found in the fish's throat: '鯛(たい)の喉(のど)に引っかかって(ひっかかって)いた釣針(つりばり)が見つかり(みつかり)ました'.",
      "ja": "文章の中に「鯛の喉に引っかかっていた釣針が見つかりました」とあります。"
    }
  },
  {
    "id": "gr_n4_90",
    "type": "reading",
    "category": "graded_reader",
    "passage": "陸(りく)に戻った(もどった)山幸彦(やまさちひこ)に兄(あに)が襲いかかりました(おそいかかりました)。しかし、山幸彦(やまさちひこ)が不思議な(ふしぎな)玉(たま)を使って(つかって)潮(しお)を満たし(みたし)て溺れさせ(おぼれさせ)そうにすると、兄(あに)は降伏(こうふく)し、弟(おとうと)を守る(まもる)と誓いました(ちかいました)。",
    "pronunciation": "りく に もどった やまさちひこ に あに が おそいかかりました。しかし、やまさちひこ が ふしぎな たま を つかって しお を みたして おぼれさせそう に する と、あに は こうふく し、おとうと を ままもる と ちかいました。",
    "question": "山幸彦はどうやって襲ってきた兄を降伏させましたか。",
    "answers": ["不思議な(ふしぎな)玉(たま)で潮(しお)を満たして(みたして)溺れ(おぼれ)そうにしたから"],
    "wrong_answers": ["強い(つよい)弓(ゆみ)を使って(つかって)矢(や)をたくさん射た(いた)から", "百足(むかで)を連れてきて(つれてきて)兄(あに)を脅かした(おどかした)から", "お米(おこめ)をたくさんあげて(あげて)許して(ゆるして)もらったから"],
    "english": "When Yamasachihiko returned to the land, his brother attacked him. However, using the mysterious gems to raise the tide and nearly drown him, Yamasachihiko forced his brother to surrender and vow to protect him.",
    "japanese": "地上に戻ってから攻撃してきた兄に対し、山幸彦が潮満玉を使って溺れさせそうにしたため、兄は降伏して忠誠を誓いました。",
    "explanation": {
      "en": "The passage explains Yamasachihiko flooded the land: '不思議な(ふしぎな)玉(たま)を使って(つかって)潮(しお)を満たし(みたし)て溺れさせ(おぼれさせ)そうにすると、兄(あに)は降伏(こうふく)し'.",
      "ja": "不思議な玉で潮を満たして溺れさせそうにしたことで、兄を降伏させました。"
    }
  }
];

const story19 = [
  {
    "id": "gr_n4_91",
    "type": "reading",
    "category": "graded_reader",
    "passage": "京都(きょうと)の羅生門(らしょうもん)という大きな(おおきな)門(もん)の近く(ちかく)に、恐ろしい(おそろしい)鬼(おに)が出る(でる)という噂(うわさ)がありました。強い(つよい)武士(ぶし)である渡辺綱(わたなべのつな)は、雨(あめ)の降る(ふる)夜(よる)に一人(ひとり)で門(もん)のパトロールに行きました。",
    "pronunciation": "きょうと の らしょうもん という おおきな もん の ちかく に、おそろしい おに が でる という うわさ が ありました。つよい ぶし である わたなべのつな は、あめ の ふる よる に ひとり で もん の ぱとろーる に いきました。",
    "question": "渡辺綱はどのような夜に羅生門のパトロールに行きましたか。",
    "answers": ["雨(あめ)の降る(ふる)夜(よる)"],
    "wrong_answers": ["風(かぜ)が強く(つよく)て寒い(さむい)朝(あさ)", "金色(きんいろ)の満月(まんげつ)が輝く(かがやく)夜(よる)", "大雪(おおゆき)が降る(ふる)昼間(ひるま)"],
    "english": "Near the huge gate of Rashomon in Kyoto, there was a rumor that a terrifying ogre appeared. A strong samurai named Watanabe no Tsuna went alone to patrol the gate on a rainy night.",
    "japanese": "鬼が出ると噂される京都の羅生門へ、武勇に優れた渡辺綱が雨の降る夜、単身パトロールへと赴きました。",
    "explanation": {
      "en": "The passage says '雨(あめ)の降る(ふる)夜(よる)に一人(ひとり)で門(もん)のパトロールに行きました' (went alone to patrol the gate on a rainy night).",
      "ja": "文章の中に「雨の降る夜に一人で門のパトロールに行きました」とあります。"
    }
  },
  {
    "id": "gr_n4_92",
    "type": "reading",
    "category": "graded_reader",
    "passage": "門(もん)に着く(つく)と、突然(とつぜん)巨大な(きょだいな)鬼(おに)が現れて(あらわれて)綱(つな)のかぶとを掴み(つかみ)ました。綱(つな)は恐れず(おそれず)に名刀(めいとう)（刀(かたな)）を抜いて(ぬいて)戦い(たたかい)、鬼(おに)の片腕(かたうで)（右腕(みぎうで)）を切り落としました(きりおとしました)。",
    "pronunciation": "もん に つく と、とつぜん きょだいな おに が あらわれて つな の かぶと を つかみました。つな は おそれずに めいとう（かたな）を ぬいて たたかい、おに の かたうで（みぎうで）を きりおとしました。",
    "question": "戦いの中で渡辺綱は鬼の何を切り落としましたか。",
    "answers": ["片腕(かたうで)（右腕(みぎうで)）"],
    "wrong_answers": ["大きな(おおきな)二本の(にほんの)ツノ", "硬い(かたい)皮膚(ひふ)の足(あし)", "かぶとを掴んで(つかんで)いた長い(ながい)首(くび)"],
    "english": "When he arrived at the gate, a giant ogre suddenly appeared and grabbed Tsuna's helmet. Courageously drawing his famous sword, Tsuna fought and cut off the ogre's arm (right arm).",
    "japanese": "急襲してきた鬼がヘルメット（兜）を掴みましたが、綱は恐れず太刀を抜いて戦い、鬼の腕を斬り落としました。",
    "explanation": {
      "en": "The passage states '鬼(おに)の片腕(かたうで)（右腕(みぎうで)）を切り落としました(きりおとしました)' (cut off the ogre's arm).",
      "ja": "文章の中に「鬼の片腕（右腕）を切り落としました」とあります。"
    }
  },
  {
    "id": "gr_n4_93",
    "type": "reading",
    "category": "graded_reader",
    "passage": "腕(うで)を切り落とされた(きりおとされた)鬼(おに)は、悲鳴(ひめい)を上げて(あげて)空(そら)へ逃げて(にげて)いきました。綱(つな)は残された(のこされた)鬼(おに)の腕(うで)を持ち帰り(もちかえり)、誰にも(だれにも)見られない(みられない)ように重い(おもい)箱(はこ)に入れて(いれて)厳重に(げんじゅうに)ロックしました。",
    "pronunciation": "うで を きりおとされた おに は、ひめい を あげて そら へ にげていきました。つな は のこされた おに の うで を もちかえり、だれ にも みられない ように おもい はこ に いれて げんじゅう に ろっく しました。",
    "question": "綱は持ち帰った鬼の腕をどうしましたか。",
    "answers": ["重い(おもい)箱(はこ)に入れて(いれて)厳重(げんじゅう)にロックした"],
    "wrong_answers": ["琵琶湖(びわこ)の底(そこ)へ投げ捨てた(なげすてた)", "お寺(おてら)の和尚さん(おしょうさん)にあげて(あげて)食べさせた", "門(もん)の前に(まえに)吊るして(つるして)みんなに見せた(みせた)"],
    "english": "The ogre, whose arm was cut off, shrieked and fled into the sky. Tsuna took the left-behind arm home and locked it securely inside a heavy chest so that nobody could see it.",
    "japanese": "腕を失った鬼は絶叫して逃走し、綱はその腕を持ち帰って重い唐櫃（箱）に入れ、厳重に保管しました。",
    "explanation": {
      "en": "The passage says '重い(おもい)箱(はこ)に入れて(いれて)厳重に(げんじゅうに)ロックしました' (placed in a heavy chest and locked securely).",
      "ja": "文章の中に「重い箱に入れて厳重にロックしました」とあります。"
    }
  },
  {
    "id": "gr_n4_94",
    "type": "reading",
    "category": "graded_reader",
    "passage": "数日(すうじつ)後(ご)、綱(つな)の優しい(やさしい)叔母(おば)（おばあさん）が家(いえ)を訪ねて(たずねて)来ました(きました)。叔母(おば)は「その鬼(おに)の腕(うで)を一口(ひとくち)見せて(みせて)おくれ」と頼み(たのみ)ました。綱(つな)が箱(はこ)を開ける(あける)と、叔母(おば)は突然(とつぜん)鬼(おに)に変身(へんしん)して腕(うで)を掴みました(つかみました)。",
    "pronunciation": "すうじつご、つな の やさしい おば（おばあさん）が いえ を たずねて きました。おば は その おに の うで を ひとくち みせて おくれ と たのみました。つな が はこ を あける と、おば は とつぜん おに に へんしん して うで を つかみました。",
    "question": "家を訪ねてきた叔母は、箱を開けさせると突然どうなりましたか。",
    "answers": ["鬼(おに)に変身(へんしん)して切り落とされた(きりおとされた)腕(うで)を掴んだ(つかんだ)"],
    "wrong_answers": ["大喜び(おおよろこび)してお爺(じい)さんの家(いえ)へ逃げ帰った", "腕(うで)をモチに挟んで(はさんで)食べて(たべて)しまった", "お札(おふだ)を使って(つかって)お寺(おてら)へ逃げ込んだ(にげこんだ)"],
    "english": "A few days later, Tsuna's gentle aunt (an old woman) visited his house. The aunt requested, 'Please let me take a quick look at the ogre's arm.' When Tsuna opened the chest, the aunt suddenly transformed into the ogre and grabbed the arm.",
    "japanese": "後日、面会に訪れた優しい叔母（実は鬼の化身）が「腕が見たい」と要求し、蓋を開けた瞬間、鬼の姿に戻って腕を掴み取りました。",
    "explanation": {
      "en": "The passage explains 'おばは突然(とつぜん)鬼(おに)に変身(へんしん)して腕(うで)を掴みました(つかみました)' (the aunt suddenly transformed into the ogre and grabbed the arm).",
      "ja": "文章の中に「叔母は突然鬼に変身して腕を掴みました」とあります。"
    }
  },
  {
    "id": "gr_n4_95",
    "type": "reading",
    "category": "graded_reader",
    "passage": "鬼(おに)は自分の腕(うで)を持って(もって)、屋根(やね)を破って(やぶって)空(そら)高く(たかく)逃げて(にげて)いきました。腕(うで)は取られて(とられて)しまいましたが、渡辺綱(わたなべのつな)の勇気(ゆうき)ある行動(こうどう)はその後も(そのごも)人々(ひとびと)に語り継がれました(かたりつがれました)。",
    "pronunciation": "おに は じぶん の うで を もって、やね を やぶって そら たかく にげていきました。うで は とられてしまいましたが、わたなべのつな の ゆうき ある こうどう は そのご も ひとびと に かたりつがれました。",
    "question": "腕を取り戻した鬼はどのようにして逃げていきましたか。",
    "answers": ["屋根(やね)を破って(やぶって)空(そら)高く(たかく)逃げ去った"],
    "wrong_answers": ["川(かわ)の中(なか)を泳いで(およいで)逃げ去った", "大きな(おおきな)馬(うま)の背中(せなか)に乗って(のって)逃げ去った", "穴(あな)を掘って(ほって)地面(じめん)の中に逃げ去った"],
    "english": "The ogre fled high into the sky, breaking through the roof with his arm in hand. Although the arm was stolen back, Watanabe no Tsuna's courageous actions were passed down by people ever after.",
    "japanese": "鬼は腕を取り戻すと、屋根を突き破って空へと飛び去りましたが、渡辺綱の武勇は後世まで語り継がれました。",
    "explanation": {
      "en": "The passage states '屋根(やね)を破って(やぶって)空(そら)高く(たかく)逃げて(にげて)いきました' (broke through the roof and fled high into the sky).",
      "ja": "文章の中に「屋根を破って空高く逃げていきました」とあります。"
    }
  }
];

const story20 = [
  {
    "id": "gr_n4_96",
    "type": "reading",
    "category": "graded_reader",
    "passage": "病気(びょうき)で寝込んで(ねこんで)いる名将(めいしょう)の源頼光(みなもとのよりみつ)がいました。どんな薬(くすり)を飲んでも(のんでも)熱(ねつ)は下がらず(さがらず)、家来(けらい)たちは大変(たいへん)心配(しんぱい)していました。",
    "pronunciation": "びょうき で ねこんでいる めいしょう の みなもとのよりみつ が いました。どんな くすり を のんでも ねつ は さがらず、けらいたち は たいへん しんぱい していました。",
    "question": "源頼光はどのような状態で寝込んでいましたか。",
    "answers": ["薬(くすり)を飲んでも(のんでも)熱(ねつ)が下がらない(さがらない)病気(びょうき)"],
    "wrong_answers": ["鬼(おに)に片腕(かたうで)を切り落とされた(きりおとされた)怪我(けが)", "美味しい(おいしい)お酒(さけ)を飲みすぎた(のみすぎた)二日酔い", "百足(むかで)の毒(どく)に当たった(あたった)状態(じょうたい)"],
    "english": "There was a famous commander named Minamoto no Yorimitsu, who was sick in bed. No matter what medicine he took, his fever did not subside, and his retainers were deeply worried.",
    "japanese": "名将である源頼光は、薬をいくら飲んでも高熱が下がらない深刻な病で病床に臥せっていました。",
    "explanation": {
      "en": "The passage states 'どんな薬(くすり)を飲んでも(のんでも)熱(ねつ)は下がらず(さがらず)' (no matter what medicine he took, his fever did not subside).",
      "ja": "文章の中に「どんな薬を飲んでも熱は下がらず」とあります。"
    }
  },
  {
    "id": "gr_n4_97",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある夜中(よなか)、頼光(よりみつ)の枕元(まくらもと)に怪しい(あやしい)大坊主(おおぼうず)（僧侶(そうりょ)）が現れました(あらわれました)。大坊主(おおぼうず)は突然(とつぜん)、千本(せんぼん)の白い(しろい)糸(いと)（クモの糸(いと)）を投げかけて(なげかけて)頼光(よりみつ)を縛ろう(しばろう)としました。",
    "pronunciation": "ある よなか、よりみつ の まくらもと に あやしい おおぼうず（そうりょ）が あらわれました。おおぼうず は とつぜん、せんぼん の しろい いと（くも の いと）を なげかけて よりみつ を しばろう と しました。",
    "question": "現れた大坊主は頼光に何を投げかけて縛ろうとしましたか。",
    "answers": ["千本(せんぼん)の白い(しろい)糸(いと)（クモの糸(いと)）"],
    "wrong_answers": ["大きな(おおきな)油(あぶら)の瓶(かめ)", "鋭い(するどい)トゲの山(やま)", "魔法(まほう)の手書き(てがき)のお札(おふだ)"],
    "english": "One midnight, a suspicious, giant priest appeared at Yorimitsu's bedside. The priest suddenly threw a thousand white threads (spider webs) to bind Yorimitsu.",
    "japanese": "深夜、頼光の枕元に怪しげな大坊主（僧侶）が出現し、無数の白い蜘蛛の糸を放って頼光を縛り上げようとしました。",
    "explanation": {
      "en": "The passage says '千本(せんぼん)の白い(しろい)糸(いと)（クモの糸(いと)）を投げかけて(なげかけて)' (threw a thousand white threads/webs).",
      "ja": "文章の中に「千本の白い糸（クモの糸）を投げかけて頼光を縛ろうとしました」とあります。"
    }
  },
  {
    "id": "gr_n4_98",
    "type": "reading",
    "category": "graded_reader",
    "passage": "頼光(よりみつ)は枕元(まくらもと)の刀(かたな)（膝丸(ひざまる)）を抜いて(ぬいて)大坊主(おおぼうず)を切りつけました(きりつけました)。大坊主(おおぼうず)は傷を負って(きずをおって)逃げて(にげて)いきましたが、床(ゆか)には赤い(あかい)血の跡(ちのあと)が残されて(のこされて)いました。",
    "pronunciation": "よりみつ は まくらもと の かたな（ひざまる）を ぬいて おおぼうず を きりつけました。おおぼうず は きず を おって にげていきました が、ゆか には あかい ち の あと が のこされていました。",
    "question": "頼光に切りつけられた大坊主はどうなりましたか。",
    "answers": ["傷(きず)を負って(おって)血(ち)を流し(ながし)ながら逃げた(にげた)"],
    "wrong_answers": ["その場で(ばで)小さな(ちいさな)豆(まめ)になって消えた(きえた)", "怒って(おこって)さらに強い(つよい)糸(いと)を投げた(なげた)", "降伏(こうふく)して頼光(よりみつ)の家来(けらい)になった"],
    "english": "Yorimitsu drew his sword (Hizamaru) from his bedside and slashed the priest. The priest fled with wounds, but left a trail of red blood on the floor.",
    "japanese": "咄嗟に名刀「膝丸」を抜いて大坊主を斬りつけた頼光。坊主は負傷して逃走したものの、床に鮮血の跡を残しました。",
    "explanation": {
      "en": "The passage indicates '大坊主(おおぼうず)は傷を負って(きずをおって)逃げて(にげて)いきましたが、床(ゆか)には赤い(あかい)血の跡(ちのあと)が' (the priest fled wounded, but on the floor a trail of blood...).",
      "ja": "文章の中に「大坊主は傷を負って逃げていきましたが、床には赤い血の跡が残されていました」とあります。"
    }
  },
  {
    "id": "gr_n4_99",
    "type": "reading",
    "category": "graded_reader",
    "passage": "渡辺綱(わたなべのつな)たち四天王(してんのう)（家来(けらい)）は血の跡(ちのあと)を追いかけ(おいかけ)ました。辿り着いた(たどりついた)のは山(やま)の中の古い(ふるい)洞窟(どうくつ)で、そこには巨大な(きょだいな)クモである「土蜘蛛(つちぐも)」が潜んで(ひそんで)いました。",
    "pronunciation": "わたなべのつな たち してんのう（けらい）は ち の あと を おいかけました。たどりついた の は やま の なか の ふるい どうくつ で、そこ には きょだいな くも である つちぐも が ひそんでいました。",
    "question": "家来たちが血の跡を追ってたどり着いた場所に何が潜んでいましたか。",
    "answers": ["巨大な(きょだいな)クモである土蜘蛛(つちぐも)"],
    "wrong_answers": ["お酒(さけ)の匂い(におい)がする養老の滝(たき)", "竜王(りゅうおう)の美しい(うつくしい)海の宮殿(きゅうでん)", "山姥(やまうば)のトゲの山(やま)"],
    "english": "Watanabe no Tsuna and the other four retainers tracked the trail of blood. They arrived at an old cave in the mountains, inside which was lurking a colossal spider called 'Tsuchigumo'.",
    "japanese": "頼光の有力な臣下（四天王）たちが血痕を追跡し、山奥の洞窟で病魔の元凶たる巨大な蜘蛛「土蜘蛛」を突き止めました。",
    "explanation": {
      "en": "The passage explains they tracked the blood to a cave where '巨大な(きょだいな)クモである「土蜘蛛(つちぐも)」が潜んで(ひそんで)いました' (a colossal spider called Tsuchigumo was lurking).",
      "ja": "文章の中に「そこには巨大なクモである『土蜘蛛』が潜んでいました」とあります。"
    }
  },
  {
    "id": "gr_n4_100",
    "type": "reading",
    "category": "graded_reader",
    "passage": "家来(けらい)たちは激しい(はげしい)戦い(たたかい)の末に(すえに)土蜘蛛(つちぐも)を退治(たいじ)しました。すると頼光(よりみつ)の病気(びょうき)はすっかり治り(なおり)、刀(かたな)の名前(なまえ)を「蜘蛛切(くもきり)」と改め(あらため)ました。",
    "pronunciation": "けらいたち は はげしい たたかい の すえ に つちぐも を たいじ しました。すると よりみつ の びょうき は すっかり なおり、かたな の なまえ を くもきり と あらためました。",
    "question": "土蜘蛛を退治したあと、頼光の病気はどうなりましたか。",
    "answers": ["すっかり治って(なおって)元気(げんき)になった"],
    "wrong_answers": ["前(まえ)より悪化して(あっかして)寝込んで(ねこんで)しまった", "お腹(おなか)を壊して(こわして)泣き出した(なきだした)", "髪の毛(かみのけ)が金色(きんいろ)に光り輝いた(ひかりかがやいた)"],
    "english": "After a fierce battle, the retainers successfully defeated the Tsuchigumo. Instantly, Yorimitsu's illness cured completely, and he renamed his sword 'Kumokiri' (Spider-Cutter).",
    "japanese": "死闘の末に土蜘蛛を打ち倒すと、頼光の病は瞬く間に完治し、名刀の名を「蜘蛛切」へと改名しました。",
    "explanation": {
      "en": "The passage says '頼光(よりみつ)の病気(びょうき)はすっかり治り(なおり)' (Yorimitsu's illness cured completely).",
      "ja": "文章の中に「頼光の病気はすっかり治り」とあります。"
    }
  }
];

cache.n4['16'] = story16;
cache.n4['17'] = story17;
cache.n4['18'] = story18;
cache.n4['19'] = story19;
cache.n4['20'] = story20;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log("Successfully appended stories 16 to 20 for N4 to cache!");
