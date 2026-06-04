import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

const story41 = [
  {
    "id": "gr_n5_201",
    "type": "reading",
    "category": "graded_reader",
    "passage": "貧しい(まずしい)ジャックは、お母さん(おかあさん)と二人(ふたり)で暮(く)らしていました。ある日(ひ)、大切な(たいせつな)牛(うし)と不思議な(ふしぎな)豆(まめ)を交換(こうかん)しました。",
    "pronunciation": "まずしい じゃっく は、おかあさん と ふたり で くらしていました。あるひ、たいせつな うし と ふしぎな まめ を こうかん しました。",
    "question": "ジャックは牛と何を交換しましたか。",
    "answers": ["不思議な(ふしぎな)豆(まめ)"],
    "wrong_answers": ["たくさんのお金(おかね)", "美味しい(おいしい)お米(おこめ)", "新しい(あたらしい)服(ふく)"],
    "english": "Poor Jack lived with his mother. One day, he traded their precious cow for mysterious beans.",
    "japanese": "貧しいジャックは母と暮らしており、大切な牛を不思議な豆と交換しました。",
    "explanation": {
      "en": "The passage says '不思議な(ふしぎな)豆(まめ)を交換(こうかん)しました' (exchanged it for mysterious beans).",
      "ja": "文章の中に「不思議な豆を交換しました」とあります。"
    }
  },
  {
    "id": "gr_n5_202",
    "type": "reading",
    "category": "graded_reader",
    "passage": "怒った(おこった)お母さん(おかあさん)は、豆(まめ)を窓(まど)から捨て(すて)ました。次の(つぎの)朝(あさ)、豆(まめ)の木(き)は空(そら)まで高く(たかく)伸びて(のびて)いました。",
    "pronunciation": "おこった おかあさん は、まめ を まど から すてました。つぎ の あさ、まめ の き は そら まで たかく のびていました。",
    "question": "次の日の朝、豆の木はどうなっていましたか。",
    "answers": ["空(そら)まで高く(たかく)伸びて(のびて)いた"],
    "wrong_answers": ["枯れて(かれて)なくなっていた", "赤い(あかい)花(はな)が咲いて(さいて)いた", "小さな(ちいさな)虫(むし)が食べて(たべて)いた"],
    "english": "His angry mother threw the beans out the window. The next morning, the beanstalk had grown high up into the sky.",
    "japanese": "怒った母が豆を外へ捨てると、翌朝、豆の木は空高くにまで伸びていました。",
    "explanation": {
      "en": "The passage says '空(そら)まで高く(たかく)伸びて(のびて)いました' (had grown high up into the sky).",
      "ja": "文章の中に「空まで高く伸びていました」とあります。"
    }
  },
  {
    "id": "gr_n5_203",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ジャックが木(き)を登る(のぼる)と、空(そら)の上(うえ)に大男(おおおとこ)の城(しろ)がありました。城(しろ)には金の(きんの)卵(たまご)を産む(うむ)ニワトリがいました。",
    "pronunciation": "じゃっく が き を のぼる と、そら の うえ に おおおとこ の しろ が ありました。しろ には きん の たまご を うむ にわとり が いました。",
    "question": "お城にいたニワトリはどんな卵を産みましたか。",
    "answers": ["金の(きんの)卵(たまご)"],
    "wrong_answers": ["銀の(ぎんの)卵(たまご)", "カラフルな卵(たまご)", "美味しい(おいしい)卵(たまご)"],
    "english": "When Jack climbed the tree, he found a giant's castle up in the sky. In the castle was a hen that laid golden eggs.",
    "japanese": "ジャックが木を登ると、空の上に大男の城があり、そこには金の卵を産むニワトリがいました。",
    "explanation": {
      "en": "The passage states '金の(きんの)卵(たまご)を産む(うむ)ニワトリ' (a hen that lays golden eggs).",
      "ja": "文章の中に「金の卵を産むニワトリがいました」とあります。"
    }
  },
  {
    "id": "gr_n5_204",
    "type": "reading",
    "category": "graded_reader",
    "passage": "大男(おおおとこ)が追いかけて(おいかけて)来(き)ました。ジャックは急いで(いそいで)木(き)を降り(おり)て、斧(おの)で豆(まめ)の木(き)を切り倒し(きりたおし)ました。",
    "pronunciation": "おおおとこ が おいかけて きました。じゃっく は いそいで き を おりて、おの で まめ の き を きりたおしました。",
    "question": "ジャックは何を使って豆の木を切り倒しましたか。",
    "answers": ["斧(おの)"],
    "wrong_answers": ["ハサミ", "大きな(おおきな)石(いし)", "シャベル"],
    "english": "The giant came chasing after him. Jack rushed down the tree and chopped the beanstalk down with an axe.",
    "japanese": "追いかけてくる大男から逃げるため、ジャックは急いで木を降り、斧で木を切り倒しました。",
    "explanation": {
      "en": "The passage says '斧(おの)で豆(まめ)の木(き)を切り倒し(きりたおし)ました' (chopped down the beanstalk with an axe).",
      "ja": "文章の中に「斧で豆の木を切り倒しました」とあります。"
    }
  },
  {
    "id": "gr_n5_205",
    "type": "reading",
    "category": "graded_reader",
    "passage": "大男(おおおとこ)は落ちて(おちて)逃げ(にげ)ていきました。ジャックとお母さん(おかあさん)はお金持ち(かねもち)になり、幸せ(しあわせ)に暮(く)らしました。",
    "pronunciation": "おおおとこ は おちて にげていきました。じゃっく と おかあさん は おかねもち に なり、しあわせ に くらしました。",
    "question": "最後にジャックとお母さんはどうなりましたか。",
    "answers": ["お金持ち(かねもち)になって幸せ(しあわせ)に暮(く)らした"],
    "wrong_answers": ["また貧しく(まずしく)なった", "大男(おおおとこ)と友達(ともだち)になった", "お城(しろ)に引っ越し(ひっこし)た"],
    "english": "The giant fell and ran away. Jack and his mother became wealthy and lived happily.",
    "japanese": "大男は地面へ落ちて逃げていき、ジャックと母はお金持ちになり幸せに暮らしました。",
    "explanation": {
      "en": "The passage says 'お金持ち(かねもち)になり、幸せ(しあわせ)に暮(く)らしました' (became rich and lived happily).",
      "ja": "文章の中に「お金持ちになり、幸せに暮らしました」とあります。"
    }
  }
];

const story42 = [
  {
    "id": "gr_n5_206",
    "type": "reading",
    "category": "graded_reader",
    "passage": "貧しい(まずしい)チルチルとミチルという兄妹(きょうだい)がいました。ある夜(よる)、魔法使い(まほうつかい)から「幸せ(しあわせ)の青い(あおい)鳥(とり)」を探して(さがして)ほしいと頼まれ(たのまれ)ました。",
    "pronunciation": "まずしい ちるちる と みちる という きょうだい が いました。あるよる、まほうつかい から しあわせ の あおい とり を さがして ほしい と たのまれました。",
    "question": "チルチルとミチルは何を探すことになりましたか。",
    "answers": ["幸せ(しあわせ)の青い(あおい)鳥(とり)"],
    "wrong_answers": ["金の(きんの)コイン", "不思議な(ふしぎな)魔法(まほう)の犬(いぬ)", "お母さん(おかあさん)の指輪(ゆびわ)"],
    "english": "There was a poor brother and sister named Tyltyl and Mytyl. One night, a fairy asked them to find the 'Blue Bird of Happiness'.",
    "japanese": "貧しい兄妹のチルチルとミチルは、魔法使いから「幸せの青い鳥」を探しに行くように頼まれました。",
    "explanation": {
      "en": "The passage states '幸せ(しあわせ)の青い(あおい)鳥(とり)を探して' (find the Blue Bird of Happiness).",
      "ja": "文章の中に「幸せの青い鳥を探してほしいと頼まれました」とあります。"
    }
  },
  {
    "id": "gr_n5_207",
    "type": "reading",
    "category": "graded_reader",
    "passage": "二(ふた)人は「思い出(おもいで)の国(くに)」へ行き(いき)ました。そこで青い(あおい)鳥(とり)を見つけ(みつけ)てカゴに入れ(いれ)ましたが、鳥(とり)は黒く(くろく)変わって(かわって)しまいました。",
    "pronunciation": "ふたり は おもいで の くに へ いきました。そこで あおい とり を みつけて かご に いれました が、とり は くろく かわって しまいました。",
    "question": "カゴに入れた鳥はどうなりましたか。",
    "answers": ["黒く(くろく)変わって(かわって)しまった"],
    "wrong_answers": ["逃げて(にげて)しまった", "赤く(あかく)なった", "歌を(うたを)歌い(うたい)始めた"],
    "english": "The two went to the 'Land of Memory'. They found a blue bird there and put it in a cage, but the bird turned black.",
    "japanese": "二人は「思い出の国」で青い鳥を見つけてカゴに入れましたが、鳥は黒く変わってしまいました。",
    "explanation": {
      "en": "The passage states '鳥(とり)は黒く(くろく)変わって(かわって)しまいました' (the bird turned black).",
      "ja": "文章の中に「鳥は黒く変わってしまいました」とあります。"
    }
  },
  {
    "id": "gr_n5_208",
    "type": "reading",
    "category": "graded_reader",
    "passage": "次に(つぎに)二(ふた)人は「夜(よる)の御殿(ごてん)」に行き(いき)ました。たくさんの青い(あおい)鳥(とり)を捕まえ(つかまえ)ましたが、光(ひかり)の下(した)に出る(でる)とみんな死んで(しんで)しまいました。",
    "pronunciation": "つぎ に ふたり は よる の ごてん に いきました。たくさん の あおい とり を つかまえました が、ひかり の した に でる と みんな しんで しまいました。",
    "question": "夜の御殿で捕まえた鳥は光の下でどうなりましたか。",
    "answers": ["みんな死んで(しんで)しまった"],
    "wrong_answers": ["大きく(おおきく)なった", "青い(あおい)光(ひかり)を放った", "ニワトリになった"],
    "english": "Next, the two went to the 'Palace of Night'. They caught many blue birds, but when they brought them out into the light, they all died.",
    "japanese": "次に「夜の御殿」でたくさんの青い鳥を捕まえたものの、光の下へ出すとみんな死んでしまいました。",
    "explanation": {
      "en": "The passage says '光(ひかり)の下(した)に出る(でる)とみんな死んで(しんで)しまいました' (when they came out into the light, they all died).",
      "ja": "文章の中に「光の下に出るとみんな死んでしまいました」とあります。"
    }
  },
  {
    "id": "gr_n5_209",
    "type": "reading",
    "category": "graded_reader",
    "passage": "二(ふた)人は様々な(さまざまな)国(くに)を旅(たび)しましたが、青い(あおい)鳥(とり)は見つかり(みつかり)ませんでした。朝(あさ)、目を(めを)覚ます(さます)と自分(じぶん)のベッドの上(うえ)でした。",
    "pronunciation": "ふたり は さまざまな くに を たび しました が、あおい とり は みつかりませんでした。あさ、め を さます と じぶん の べっど の うえ でした。",
    "question": "朝、目を覚ますと二人はどこにいましたか。",
    "answers": ["自分(じぶん)のベッドの上(うえ)"],
    "wrong_answers": ["お城(しろ)の中(なか)", "森(もり)の入り口(いりぐち)", "雲(くも)の上(うえ)"],
    "english": "The two traveled to various lands, but they could not find the blue bird. In the morning, when they woke up, they were in their own beds.",
    "japanese": "様々な旅の末、青い鳥は見つかりませんでしたが、目が覚めると自分たちのベッドの上にいました。",
    "explanation": {
      "en": "The passage states '朝(朝)、目を(めを)覚ます(さます)と自分(じぶん)のベッドの上(うえ)でした' (in the morning, when they woke up, they were in their own beds).",
      "ja": "文章の中に「朝、目を覚ますと自分のベッドの上でした」とあります。"
    }
  },
  {
    "id": "gr_n5_210",
    "type": "reading",
    "category": "graded_reader",
    "passage": "部屋(へや)の鳥カゴ(とりかご)を見ると、飼って(かって)いた鳥(とり)が綺麗(きれい)な青色(あおいろ)になっていました。幸せ(しあわせ)は遠く(とおく)ではなく、身近(みぢか)にあると気づき(きづき)ました。",
    "pronunciation": "へや の とりかご を みる と、かって いた とり が きれいな あおいろ に なっていました。しあわせ は とおく では なく、みぢか に ある と きづきました。",
    "question": "二人は幸せの青い鳥がどこにいると気づきましたか。",
    "answers": ["自分(じぶん)の部屋(へや)の鳥カゴ(とりかご)の中(なか)"],
    "wrong_answers": ["思い出(おもいで)の国(くに)の中(なか)", "夜(よる)の御殿(ごてん)の奥(おく)", "宇宙(うちゅう)の彼方(かなた)"],
    "english": "When they looked at the birdcage in their room, the bird they were keeping had turned a beautiful blue. They realized that happiness is not far away, but close by.",
    "japanese": "部屋の鳥カゴを見ると、飼っていた鳥が青くなっており、幸せはすぐ近くにあるのだと悟りました。",
    "explanation": {
      "en": "The passage shows they found the bird '部屋(へや)の鳥カゴ(とりかご)を見ると' (looking at the birdcage in the room).",
      "ja": "文章の中に「部屋の鳥カゴを見ると...綺麗な青色になっていました」とあります。"
    }
  }
];

const story43 = [
  {
    "id": "gr_n5_211",
    "type": "reading",
    "category": "graded_reader",
    "passage": "船乗り(ふなのり)のガリバーは、強い(つよい)風(かぜ)で船(ふね)が壊れて(こわれて)しまいました。泳いで(およいで)島(しま)に着く(つく)と、疲れて(つかれて)眠って(ねむって)しまいました。",
    "pronunciation": "ふなのり の がりばー は、つよい かぜ で ふね が こわれて しまいました。およいで しま に つく と、つかれて ねむって しまいました。",
    "question": "ガリバーはどうして島で眠ってしまいましたか。",
    "answers": ["泳いで(およいで)島(しま)に着き(つき)、疲れて(つかれて)いたから"],
    "wrong_answers": ["夜(よる)だったから", "お酒(さけ)を飲んだ(のんだ)から", "病気(びょうき)になったから"],
    "english": "Gulliver, a sailor, had his ship destroyed by a strong wind. After swimming to an island, he fell asleep from exhaustion.",
    "japanese": "船乗りのガリバーは嵐で船が壊れ、島まで泳ぎ着いたところで疲れて眠ってしまいました。",
    "explanation": {
      "en": "The passage says '泳いで(およいで)島(しま)に着く(つく)と、疲れて(つかれて)' (swimming to the island, tired).",
      "ja": "文章の中に「泳いで島に着くと、疲れて眠ってしまいました」とあります。"
    }
  },
  {
    "id": "gr_n5_212",
    "type": "reading",
    "category": "graded_reader",
    "passage": "目を(めを)覚ます(さまし)と、ガリバーはたくさんの細い(ほそい)紐(ひも)で地面(じめん)に縛られて(しばられて)いました。周り(まわり)にはとても小さな(ちいさな)小人(こびと)たちが立って(たって)いました。",
    "pronunciation": "め を さます と、がりばー は たくさん の ほそい ひも で じめん に しばられて いました。まわり には とても ちいさな こびとたち が たっていました。",
    "question": "目を覚ましたガリバーはどうなっていましたか。",
    "answers": ["細い(ほそい)紐(ひも)で地面(じめん)に縛られて(しばられて)いた"],
    "wrong_answers": ["空(そら)を飛んで(とんで)いた", "木(き)の上(うえ)にいた", "海(うみ)の中(なか)にいた"],
    "english": "When he woke up, Gulliver was tied to the ground with many thin strings. Extremely small dwarfs were standing all around him.",
    "japanese": "目を覚ますと、ガリバーは細い紐で地面に縛られており、周囲には小さな小人たちが立っていました。",
    "explanation": {
      "en": "The passage says '細い(ほそい)紐(ひも)で地面(じめん)に縛られて(しばられて)いました' (tied to the ground with thin strings).",
      "ja": "文章の中に「たくさんの細い紐で地面に縛られていました」とあります。"
    }
  },
  {
    "id": "gr_n5_213",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ガリバーは優しく(やさしく)話し(はなし)ました。小人(こびと)の王様(おうさま)は安心(あんしん)して、ガリバーの紐(ひも)を解く(とく)ように命令(めいれい)しました。ガリバーは自由(じゆう)になりました。",
    "pronunciation": "がりばー は やさしく はなしました。こびと の おうさま は あんしん して、がりばー の ひも の とく ように めいれい しました。がりばー は じゆう に なりました。",
    "question": "小人の王様はどうしてガリバーの紐を解くように言いましたか。",
    "answers": ["ガリバーが優しく(やさしく)話して(はなして)安心(あんしん)したから"],
    "wrong_answers": ["ガリバーが怒って(おこって)暴れた(あばれた)から", "ガリバーにお金(おかね)を貰った(もらった)から", "夜(よる)になったから"],
    "english": "Gulliver spoke gently. The King of the dwarfs was relieved and ordered Gulliver's strings to be untied. Gulliver became free.",
    "japanese": "ガリバーが優しく話しかけると、小人の王様は安心し、彼の紐を解くように命じて自由にしてあげました。",
    "explanation": {
      "en": "The passage indicates the King '安心(あんしん)して' (was reassured) because Gulliver spoke gently.",
      "ja": "文章の中に「優しく話しました」「王様は安心して...解くように命令しました」とあります。"
    }
  },
  {
    "id": "gr_n5_214",
    "type": "reading",
    "category": "graded_reader",
    "passage": "敵(てき)の国(くに)の大きな(おおきな)船(ふね)がたくさん襲って(おそって)来(き)ました。ガリバーは海(うみ)に入り(はいり)、敵(てき)の船(ふね)を全部(ぜんぶ)引っ張って(ひっぱって)小人(こびと)たちの国(くに)を守り(まもり)ました。",
    "pronunciation": "てき の くに の おおきな ふね が たくさん おそって きました。がりばー は うみ に はいり、てき の ふね を ぜんぶ ひっぱって こびとたち の くに を ままもりました。",
    "question": "ガリバーは敵の船をどうやって退治しましたか。",
    "answers": ["海(うみ)に入って(はいって)船(ふね)を全部(ぜんぶ)引っ張った(ひっぱった)"],
    "wrong_answers": ["大きな(おおきな)大砲(たいほう)を撃った(うった)", "息(いき)を吹いて(ふいて)船(ふね)を沈めた(しずめた)", "石(いし)をたくさん投げた(なげた)"],
    "english": "Many large ships from an enemy nation came to attack. Gulliver entered the sea, pulled all the enemy ships away, and protected the dwarf country.",
    "japanese": "敵国の大きな船が襲撃してきた際、ガリバーは海に入ってそれらの船を引っ張り、国を救いました。",
    "explanation": {
      "en": "The passage states 'ガリバーは海(うみ)に入り(はいり)、敵(てき)の船(ふね)を全部(ぜんぶ)引っ張って(ひっぱって)' (Gulliver entered the sea and pulled all enemy ships).",
      "ja": "文章の中に「海に入り、敵の船を全部引っ張って」とあります。"
    }
  },
  {
    "id": "gr_n5_215",
    "type": "reading",
    "category": "graded_reader",
    "passage": "小人(こびと)たちは大変(たいへん)喜び(よろこび)ました。ガリバーは新しい(あたらしい)船(ふね)を作って(つくって)もらい、自分の国(くに)へ無事(ぶじ)に帰り(かえり)ました。",
    "pronunciation": "こびとたち は たいへん よろこびました。がりばー は あたらしい ふね を つくって もらい、じぶん の くに へ ぶじ に かえりました。",
    "question": "ガリバーはどうやって自分の国へ帰りましたか。",
    "answers": ["新しい(あたらしい)船(ふね)を作って(つくって)もらった"],
    "wrong_answers": ["鳥(とり)の背中(せなか)に乗った(のった)", "泳いで(およいで)帰った(かえった)", "歩いて(あるいて)海(うみ)を渡った(わたった)"],
    "english": "The dwarfs rejoiced greatly. They made a new ship for Gulliver, and he safely returned to his own country.",
    "japanese": "小人たちは喜び、ガリバーのために新しい船を作り、ガリバーは無事にイギリスへ帰国しました。",
    "explanation": {
      "en": "The passage says '新しい(あたらしい)船(ふね)を作って(つくって)もらい、自分の国(くに)へ無事(ぶじ)に帰り(かえり)ました' (had a new ship built for him and returned home).",
      "ja": "文章の中に「新しい船を作ってもらい、自分の国へ無事に帰りました」とあります。"
    }
  }
];

const story44 = [
  {
    "id": "gr_n5_216",
    "type": "reading",
    "category": "graded_reader",
    "passage": "年老いた(としおいた)ロバがいました。仕事(しごと)ができなくなったので、音楽隊(おんがくたい)に入る(はいる)ためにブレーメンという町(まち)へ出発(しゅっぱつ)しました。",
    "pronunciation": "としおいた ろば が いました。しごと が できなくなった ので、おんがくたい に はいる ため に ぶれーめん という まち へ しゅっぱつ しました。",
    "question": "ロバはどうしてブレーメンへ出発しましたか。",
    "answers": ["音楽隊(おんがくたい)に入る(はいる)ため"],
    "wrong_answers": ["美味しい(おいしい)草(くさ)を食べる(たべる)ため", "新しい(あたらしい)主人(しゅじん)を探す(さがす)ため", "パレードを見る(みる)ため"],
    "english": "There was an old donkey. Since he could no longer work, he departed for the town of Bremen to join a band.",
    "japanese": "年をとって働けなくなったロバは、音楽隊に加わるためブレーメンの街へと出発しました。",
    "explanation": {
      "en": "The passage states '音楽隊(おんがくたい)に入る(はいる)ために' (in order to join the band).",
      "ja": "文章の中に「音楽隊に入るためにブレーメンという町へ出発しました」とあります。"
    }
  },
  {
    "id": "gr_n5_217",
    "type": "reading",
    "category": "graded_reader",
    "passage": "途中(とちゅう)で、元気がない(げんきがない)犬(いぬ)、悲しそうな(かなしそうな)猫(ねこ)、そしてニワトリに出会い(であい)ました。みんなで一緒に(いっしょに)音楽隊(おんがくたい)を目指す(めざす)ことになりました。",
    "pronunciation": "とちゅう で、げんきがない いぬ、かなしそうな ねこ、そして にわとり に であいました。みんな で いっしょ に おんがくたい を めざす こと に なりました。",
    "question": "ロバは途中で誰に会いましたか。",
    "answers": ["犬、猫、ニワトリ(いぬ、ねこ、にわとり)"],
    "wrong_answers": ["熊、狼、ウサギ(くま、おおかみ、うさぎ)", "ライオンとネズミ", "お父さん(おとうさん)と子供(こども)"],
    "english": "On the way, he met a lifeless dog, a sad-looking cat, and a rooster. They all decided to head for the band together.",
    "japanese": "道中で犬、猫、ニワトリに出会い、同じ境遇の彼らと共にブレーメンを目指すことにしました。",
    "explanation": {
      "en": "The passage says '犬(いぬ)、悲しそうな(かなしそうな)猫(ねこ)、そしてニワトリに出会い(であい)ました' (met a dog, sad cat, and a rooster).",
      "ja": "文章の中に「元気がない犬、悲しそうな猫、そしてニワトリに出会いました」とあります。"
    }
  },
  {
    "id": "gr_n5_218",
    "type": "reading",
    "category": "graded_reader",
    "passage": "夜(よる)になり、森(もり)の中に明かり(あかり)が見える(みえる)家(いえ)を見つけ(みつけ)ました。中(なか)を覗く(のぞく)と、泥棒(どろぼう)たちが美味しい(おいしい)ご飯(ごはん)を食べて(たべて)いました。",
    "pronunciation": "よる に なり、もり の なか に あかり が みえる いえ を みつけました。なか を のぞく と、どろぼうたち が おいしい ごはん を たべていました。",
    "question": "森の中の家には誰がいましたか。",
    "answers": ["泥棒(どろぼう)たち"],
    "wrong_answers": ["優しい(やさしい)おばあさん", "美しい(うつくしい)神様(かみさま)", "たくさんの小人(こびと)"],
    "english": "Night fell, and they found a house with a visible light in the forest. Peeking inside, they saw robbers eating delicious food.",
    "japanese": "夜、森の中に明かりの灯る一軒家を発見し、覗くと泥棒たちが食事をしていました。",
    "explanation": {
      "en": "The passage states '泥棒(どろぼう)たちが美味しい(おいしい)ご飯(ごはん)を食べて(たべて)いました' (robbers were eating delicious food).",
      "ja": "文章の中に「泥棒たちが美味しいご飯を食べていました」とあります。"
    }
  },
  {
    "id": "gr_n5_219",
    "type": "reading",
    "category": "graded_reader",
    "passage": "動物(どうぶつ)たちは泥棒(どろぼう)を驚かせる(おどろかせる)ために、重なって(かさなって)大きな(おおきな)声(こえ)で叫び(さけび)ました。「ヒヒーン！ワン！ニャー！コケコッコー！」泥棒(どろぼう)たちは幽霊(ゆうれい)だと思って(おもって)逃げ(にげ)ました。",
    "pronunciation": "どうぶつたち は どろぼう を おどろかせる ため に、かさなって おおきな こえ で さけびました。ひひーん！わん！にゃー！こけこっこー！どろぼうたち は ゆうれい だ と おおもって にげました。",
    "question": "泥棒たちは動物たちの声を何だと思いましたか。",
    "answers": ["幽霊(ゆうれい)"],
    "wrong_answers": ["音楽(おんがく)", "大きな(おおきな)風(かぜ)", "警察(けいさつ)の車(くるま)"],
    "english": "To scare the robbers, the animals stacked on top of each other and roared in loud voices. 'Hee-haw! Woof! Meow! Cock-a-doodle-doo!' The robbers thought it was a ghost and fled.",
    "japanese": "泥棒を驚かせるため、動物たちは縦に重なって大声を上げ、泥棒は幽霊が出たと勘違いして逃げ去りました。",
    "explanation": {
      "en": "The passage says '泥棒(どろぼう)たちは幽霊(ゆうれい)だと思って(おもって)逃げ(にげ)ました' (the robbers thought it was a ghost and fled).",
      "ja": "文章の中に「泥棒たちは幽霊だと思って逃げました」とあります。"
    }
  },
  {
    "id": "gr_n5_220",
    "type": "reading",
    "category": "graded_reader",
    "passage": "動物(どうぶつ)たちは家(いえ)に入り(はいり)、美味しい(おいしい)ご飯(ごはん)をお腹いっぱい(おなかいっぱい)食べ(たべ)ました。そして、ブレーメンには行かず(いかず)、その家(いえ)で幸せ(しあわせ)に暮(く)らしました。",
    "pronunciation": "どうぶつたち は いえ に はいり、おいしい ごはん を おなか いっぱい たべました。そして、ぶれーめん には いかず、その いえ で しあわせ に くらしました。",
    "question": "動物たちは最後にどうしましたか。",
    "answers": ["その家(いえ)に住んで(すんで)幸せ(しあわせ)に暮(く)らした"],
    "wrong_answers": ["泥棒(どろぼう)を捕まえて(つかまえて)警察(けいさつ)に渡した", "ブレーメンへ行って(いって)大スターになった", "それぞれの家に帰った"],
    "english": "The animals entered the house and ate their fill of the delicious food. They did not go to Bremen, but lived happily in that house.",
    "japanese": "家に入った動物たちは食事を満喫し、ブレーメンへは行かずにその家で幸せに暮らすことにしました。",
    "explanation": {
      "en": "The passage explains 'ブレーメンには行かず(いかず)、その家(いえ)で幸せ(しあわせ)に暮(く)らしました' (they did not go to Bremen but lived happily in that house).",
      "ja": "文章の中に「ブレーメンには行かず、その家で幸せに暮らしました」とあります。"
    }
  }
];

const story45 = [
  {
    "id": "gr_n5_221",
    "type": "reading",
    "category": "graded_reader",
    "passage": "まずしい若者(わかもの)がいました。お父さん(おとうさん)が死んで(しんで)、若者(わかもの)が一匹(いっぴき)の猫(ねこ)だけを貰い(もらいい)ました。若者(わかもの)は「どうしよう」と困り(こまり)ました。",
    "pronunciation": "まずしい わかもの が いました。おとうさん が しんで、わかもの が いっぴき の ねこ だけ を もらいました。わかもの は どうしよう と こまりました。",
    "question": "若者はお父さんが死んだとき、何を貰いましたか。",
    "answers": ["一匹(いっぴき)の猫(ねこ)"],
    "wrong_answers": ["たくさんのお金(おかね)", "大きな(おおきな)お家(うち)", "不思議な(ふしぎな)豆(まめ)"],
    "english": "There was a poor young man. When his father died, he inherited only a single cat. The young man was troubled, wondering what to do.",
    "japanese": "父親を亡くした貧しい若者は、遺産として一匹の猫だけを受け取り、これからどうすべきか途方に暮れました。",
    "explanation": {
      "en": "The passage says '一匹(いっぴき)の猫(ねこ)だけを貰い(もらいい)ました' (received only one cat).",
      "ja": "文章の中に「一匹の猫だけを貰いました」とあります。"
    }
  },
  {
    "id": "gr_n5_222",
    "type": "reading",
    "category": "graded_reader",
    "passage": "猫(ねこ)は「長靴(ながぐつ)と袋(ふくろ)をください。あなたを幸せ(しあわせ)にします」と言(い)いました。猫(ねこ)は長靴(ながぐつ)をはいて森(もり)へ行き(いき)、捕まえた(つかまえた)獲物(えもの)を王様(おうさま)にプレゼントしました。",
    "pronunciation": "ねこ は ながぐつ と ふくろ を ください。あなた を しあわせ に します と いいました。ねこ は ながぐつ を はいて もり へ いき、つかまえた えもの を おうさま に ぷれぜんと しました。",
    "question": "猫は王様に何をプレゼントしましたか。",
    "answers": ["森(もり)で捕まえた(つかまえた)獲物(えもの)"],
    "wrong_answers": ["金の(きんの)指輪(ゆびわ)", "ピカピカ光る(ひかる)長靴(ながぐつ)", "美味しい(おいしい)おにぎり"],
    "english": "The cat said, 'Please give me boots and a bag. I will make you happy.' The cat put on the boots, went to the forest, and presented the caught prey to the King.",
    "japanese": "猫は若者に長靴と袋を要求し、それを使って森で捕らえた獲物を王様へ献上しました。",
    "explanation": {
      "en": "The passage states '捕まえた(つかまえた)獲物(えもの)を王様(おうさま)にプレゼントしました' (presented the caught prey to the King).",
      "ja": "文章の中に「捕まえた獲物を王様にプレゼントしました」とあります。"
    }
  },
  {
    "id": "gr_n5_223",
    "type": "reading",
    "category": "graded_reader",
    "passage": "猫(ねこ)は王様(おうさま)に「これは主人(しゅじん)のカラバ侯爵(こうしゃく)からです」と嘘(うそ)をつきました。王様(おうさま)は「カラバ侯爵(こうしゃく)は素晴らしい(すばらしい)人(ひと)だね」と信じ(しんじ)ました。",
    "pronunciation": "ねこ は おうさま に これ は しゅじん の からばこうしゃく から です と うそ を つきました。おうさま は からばこうしゃく は すばらしい ひと だ ね と しんじました。",
    "question": "猫は自分の主人の名前を何と紹介しましたか。",
    "answers": ["カラバ侯爵(こうしゃく)"],
    "wrong_answers": ["金太郎(きんたろう)", "ガリバー", "一休さん"],
    "english": "The cat lied to the King, saying 'This is from my master, the Marquis of Carabas.' The King believed it, saying 'The Marquis of Carabas is a wonderful man.'",
    "japanese": "猫は「主人のカラバ侯爵からの贈り物だ」と嘘をつき、王様はそれを信じて感心しました。",
    "explanation": {
      "en": "The passage says 'カラバ侯爵(こうしゃく)からです' (from the Marquis of Carabas).",
      "ja": "文章の中に「これは主人のカラバ侯爵からです」とあります。"
    }
  },
  {
    "id": "gr_n5_224",
    "type": "reading",
    "category": "graded_reader",
    "passage": "猫(ねこ)は悪い(わるい)大男(おおおとこ)の城(しろ)へ行き(いき)ました。「あなたはネズミに変身(へんしん)できますか」と聞く(きく)と、大男(おおおとこ)はネズミに変身(へんしん)しました。猫(ねこ)はすぐにそれを食べ(たべ)ました。",
    "pronunciation": "ねこ は わるい おおおとこ の しろ へ いきました。あなた は ねずみ に へんしん できます か と きく と、おおおとこ は ねずみ に へんしん しました。ねこ は すぐ に それ を たべました。",
    "question": "大男は何に変身したとき、猫に食べられましたか。",
    "answers": ["ネズミ(ねずみ)"],
    "wrong_answers": ["ライオン", "熊(くま)", "可愛い小鳥"],
    "english": "The cat went to the castle of an evil ogre. When asked 'Can you transform into a mouse?', the ogre transformed into a mouse. The cat ate it immediately.",
    "japanese": "知恵を絞った猫は大男の城へ行き、彼をネズミに変身させて素早く捕らえて食べてしまいました。",
    "explanation": {
      "en": "The passage states '大男(おおおとこ)はネズミに変身(へんしん)しました。猫(ねこ)はすぐにそれを食べ(たべ)ました' (the ogre transformed into a mouse, the cat ate it immediately).",
      "ja": "文章の中に「大男はネズミに変身しました。猫はすぐにそれを食べました」とあります。"
    }
  },
  {
    "id": "gr_n5_225",
    "type": "reading",
    "category": "graded_reader",
    "passage": "猫(ねこ)は大男(おおおとこ)のお城(しろ)を主人のものにしました。若者(わかもの)は王様(おうさま)の娘(むすめ)（お姫様(おひめさま)）と結婚(けっこん)し、お城(しろ)で幸せ(しあわせ)に暮らし(くらし)ました。",
    "pronunciation": "ねこ は おおおとこ の おしろ を しゅじん の もの に しました。わかもの は おうさま の むすめ（おひめさま） と けっこん し、おしろ で しあわせ に くらしました。",
    "question": "若者は誰と結婚しましたか。",
    "answers": ["王様(おうさま)の娘(むすめ)（お姫様(おひめさま)）"],
    "wrong_answers": ["優しい(やさしい)ベル", "親指姫(おゆびひめ)", "魔法使い(まほうつかい)"],
    "english": "The cat claimed the ogre's castle as his master's. The young man married the King's daughter (the Princess) and lived happily in the castle.",
    "japanese": "大男の城を手に入れた若者は、王様のお姫様と結婚し、お城で幸せに満ちた生活を送りました。",
    "explanation": {
      "en": "The passage says '王様(おうさま)の娘(むすめ)（お姫様(おひめさま)）と結婚(けっこん)し' (married the King's daughter/Princess).",
      "ja": "文章の中に「若者は王様の娘（お姫様）と結婚し」とあります。"
    }
  }
];

const story46 = [
  {
    "id": "gr_n5_226",
    "type": "reading",
    "category": "graded_reader",
    "passage": "チューリップの花(はな)から、とても小さな(ちいさな)女の子(おんなのこ)が生まれ(うまれ)ました。親指(おやゆび)くらい小さな(ちいさな)体(からだ)なので、「親指姫(おやゆびひめ)」と呼ばれ(よばれ)ました。",
    "pronunciation": "ちゅーりっぷ の はな から、とても ちいさな おんなのこ が うまれました。おやゆび くらい ちいさな からだ なので、おやゆびひめ と よばれました。",
    "question": "親指姫はどこから生まれましたか。",
    "answers": ["チューリップの花(はな)"],
    "wrong_answers": ["桃(もも)の中(なか)", "竹(たけ)の中(なか)", "海(うみ)の泡(あわ)"],
    "english": "A very tiny girl was born from a tulip flower. Since her body was as small as a thumb, she was called 'Thumbelina'.",
    "japanese": "チューリップの花から生まれた、親指ほどの非常に小さな少女は「親指姫」と名付けられました。",
    "explanation": {
      "en": "The passage states 'チューリップの花(はな)から...生まれ(うまれ)ました' (born from a tulip flower).",
      "ja": "文章の中に「チューリップの花から、とても小さな女の子が生まれました」とあります。"
    }
  },
  {
    "id": "gr_n5_227",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある夜(よる)、悪い(わるい)ヒキガエルが来て(きて)、親指姫(おやゆびひめ)を盗み(ぬすみ)ました。川(かわ)の魚(さかな)たちが助けて(たすけて)くれて、親指姫(おやゆびひめ)は逃げる(にげる)ことができました。",
    "pronunciation": "あるよる、わるい ひきがえる が きて、おやゆびひめ を ぬすみました。かわ の さかなたち が たすけて くれて、おやゆびひめ は にげる こと が できました。",
    "question": "誰が親指姫をカエルから助けてくれましたか。",
    "answers": ["川(かわ)の魚(さかな)たち"],
    "wrong_answers": ["森(もり)の熊(くま)", "小さな(ちいさな)ネズミ", "お姫様(おひめさま)"],
    "english": "One night, an evil toad came and kidnapped Thumbelina. But the fish in the river helped her, allowing Thumbelina to escape.",
    "japanese": "ある夜、ヒキガエルに連れ去られてしまった親指姫でしたが、川の魚たちが協力して助けてくれました。",
    "explanation": {
      "en": "The passage explains '川(かわ)の魚(さかな)たちが助けて(たすけて)くれて' (the river fish helped her).",
      "ja": "文章の中に「川の魚たちが助けてくれて」とあります。"
    }
  },
  {
    "id": "gr_n5_228",
    "type": "reading",
    "category": "graded_reader",
    "passage": "冬(ふゆ)になり、親指姫(おやゆびひめ)は野ねずみ(のねずみ)の家(いえ)で暮(く)らしました。隣(となり)のモグラが「私(わたし)と結婚(けっこん)してください」と言(い)いました。親指姫(おやゆびひめ)は悲しみ(かなしみ)ました。",
    "pronunciation": "ふゆ に なり、おやゆびひめ は のねずみ の いえ で くらしました。となり の もぐら が わたし と けっこん してください と いいました。おやゆびひめ は かなしみました。",
    "question": "誰が親指姫と結婚したいと言いましたか。",
    "answers": ["モグラ"],
    "wrong_answers": ["ヒキガエル", "野ねずみ", "王子様"],
    "english": "When winter arrived, Thumbelina lived in a field mouse's house. A neighboring mole said, 'Please marry me.' Thumbelina was very sad.",
    "japanese": "冬の間、野ねずみの家でお世話になった親指姫でしたが、モグラからプロポーズされて悲しみました。",
    "explanation": {
      "en": "The passage says '隣(となり)のモグラが「私(わたし)と結婚(けっこん)してください」と言(い)いました' (the neighboring mole said 'Please marry me').",
      "ja": "文章の中に「隣のモグラが私と結婚してくださいと言いました」とあります。"
    }
  },
  {
    "id": "gr_n5_229",
    "type": "reading",
    "category": "graded_reader",
    "passage": "親指姫(おやゆびひめ)は、怪我(けが)をしたツバメを優しく(やさしく)看病(かんびょう)しました。ツバメは元気(げんき)になり、「ありがとう」と言って(いって)空(そら)へ飛んで(とんで)いきました。",
    "pronunciation": "おやゆびひめ は、けが を した つばめ を やさしく かんびょう しました。つばめ は げんき に なり、ありがとう と いって そら へ とんでいきました。",
    "question": "親指姫はどんな動物を看病しましたか。",
    "answers": ["ツバメ"],
    "wrong_answers": ["ネズミ", "魚(さかな)", "スズメ"],
    "english": "Thumbelina gently nursed an injured swallow back to health. The swallow recovered and flew away into the sky, saying 'Thank you'.",
    "japanese": "親指姫は怪我をしたツバメを熱心に看病し、元気を取り戻したツバメは空へ帰っていきました。",
    "explanation": {
      "en": "The passage says '怪我(けが)をしたツバメを優しく(やさしく)看病(かんびょう)しました' (gently nursed an injured swallow).",
      "ja": "文章の中に「怪我をしたツバメを優しく看病しました」とあります。"
    }
  },
  {
    "id": "gr_n5_230",
    "type": "reading",
    "category": "graded_reader",
    "passage": "モグラの結婚(けっこん)の前(まえ)の日(ひ)、ツバメが戻って(もどって)来(き)ました。親指姫(おやゆびひめ)はツバメの背中(せなか)に乗って(のって)、花の(はなの)国(くに)へ行き(いき)、花の(はなの)王子様(おうじさま)と結婚(けっこん)しました。",
    "pronunciation": "もぐら の けっこん の まえ の ひ、つばめ が もどって きました。おやゆびひめ は つばめ の せなか に のって、はな の くに へ いき、はな の おうじさま と けっこん しました。",
    "question": "親指姫は最後に誰と結婚しましたか。",
    "answers": ["花の(はなの)王子様(おうじさま)"],
    "wrong_answers": ["モグラ", "ツバメ", "カラバ侯爵(こうしゃく)"],
    "english": "On the day before the wedding to the mole, the swallow returned. Riding on the swallow's back, Thumbelina traveled to the Land of Flowers and married the Flower Prince.",
    "japanese": "挙式前夜、戻ってきたツバメの背中に乗って花の国へと飛び立ち、そこの王子様と結婚しました。",
    "explanation": {
      "en": "The passage explains '花の(はなの)王子様(おうじさま)と結婚(けっこん)しました' (married the Flower Prince).",
      "ja": "文章の中に「花の王子様と結婚しました」とあります。"
    }
  }
];

const story47 = [
  {
    "id": "gr_n5_231",
    "type": "reading",
    "category": "graded_reader",
    "passage": "美しい(うつくしい)海(うみ)の底(そこ)に人魚姫(にんぎょひめ)がいました。ある日(ひ)、嵐(あらし)で溺れた(おぼれた)人間の(にんげんの)王子様(おうじさま)を助け(たすけ)て、王子様(おうじさま)のことが大好き(だいすき)になりました。",
    "pronunciation": "うつくしい うみ の そこ に にんぎょひめ が いました。あるひ、あらし で おぼれた にんげん の おうじさま を たすけて、おうじさま の こと が だいすき に なりました。",
    "question": "人魚姫は誰を助けましたか。",
    "answers": ["人間の(にんげんの)王子様(おうじさま)"],
    "wrong_answers": ["美しい(うつくしい)人魚の王様", "小さな(ちいさな)魚(さかな)", "海の(うみの)魔女(まじょ)"],
    "english": "At the bottom of the beautiful sea lived the Little Mermaid. One day, she rescued a human Prince drowning in a storm, and fell deeply in love with him.",
    "japanese": "美しい海の底に住む人魚姫は、嵐で遭難した人間の王子様を救い、彼のことが大好きになりました。",
    "explanation": {
      "en": "The passage states '溺れた(おぼれた)人間の(にんげんの)王子様(おうじさま)を助け(たすけ)て' (rescued a human Prince drowning).",
      "ja": "文章の中に「溺れた人間の王子様を助けて」とあります。"
    }
  },
  {
    "id": "gr_n5_232",
    "type": "reading",
    "category": "graded_reader",
    "passage": "王子様(おうじさま)に会う(あう)ために、人魚姫(にんぎょひめ)は魔女(まじょ)の薬(くすり)を喜び(よろこび)飲み(のみ)ました。魔女(まじょ)に美しい(うつくしい)声(こえ)をあげる代わりに(かわりに)、人間の(にんげんの)足(あし)を貰い(もらいい)ました。",
    "pronunciation": "おうじさま に あう ため に、にんぎょひめ は まじょ の くすり を のみました。まじょ に うつくしい こえ を あげる かわり に、にんげん の あし を もらいました。",
    "question": "人魚姫は人間の足を貰うために、魔女に何をあげましたか。",
    "answers": ["美しい(うつくしい)声(こえ)"],
    "wrong_answers": ["海の(うみの)宝物(たからもの)", "お父さん(おとうさん)の指輪(ゆびわ)", "長い(ながい)髪の毛"],
    "english": "To meet the Prince, the Little Mermaid drank the witch's potion. In exchange for giving her beautiful voice to the witch, she received human legs.",
    "japanese": "王子様に会いに行くため、人魚姫は自分の美しい声と引き換えに魔女から人間の足を貰いました。",
    "explanation": {
      "en": "The passage says '美しい(うつくしい)声(こえ)をあげる代わりに(かわりに)' (in exchange for giving her beautiful voice).",
      "ja": "文章の中に「美しい声をあげる代わりに、人間の足を貰いました」とあります。"
    }
  },
  {
    "id": "gr_n5_233",
    "type": "reading",
    "category": "graded_reader",
    "passage": "人間の(にんげんの)姿(すがた)になった人魚姫(にんぎょひめ)はお城(しろ)へ行きました。王子様(おうじさま)は彼女(かのじょ)を優しく(やさしく)しましたが、人魚姫(にんぎょひめ)は声(こえ)が出ない(でない)ので話せ(はなせ)ませんでした。",
    "pronunciation": "にんげん の すがた に なった にんぎょひめ は おしろ へ いきました。おうじさま は かのじょ を やさしく しました が、にんぎょひめ は こえ が でない ので はなせませんでした。",
    "question": "お城へ行った人魚姫はどうして話せませんでしたか。",
    "answers": ["魔女(まじょ)に声(こえ)をあげたので出ない(でない)から"],
    "wrong_answers": ["王子様(おうじさま)が怖かった(こわかった)から", "病気(びょうき)になったから", "日本語(にほんご)が話せなかったから"],
    "english": "Now in human form, the Little Mermaid went to the castle. The Prince treated her kindly, but she could not speak because she had no voice.",
    "japanese": "人間になった人魚姫は王子様のお城に迎えられましたが、声を失っているために気持ちを伝えることができませんでした。",
    "explanation": {
      "en": "Because she had given her voice to the witch, she could not speak: '声(こえ)が出ない(でない)ので話せ(はなせ)ませんでした'.",
      "ja": "魔女に声を与えたために「声が出ないので話せませんでした」とあります。"
    }
  },
  {
    "id": "gr_n5_234",
    "type": "reading",
    "category": "graded_reader",
    "passage": "王子様(おうじさま)は別(べつ)の国(くに)のお姫様(おひめさま)を助け(たすけ)てくれた人(ひと)だと思い込み(おもいこみ)、そのお姫様(おひめさま)と結婚(けっこん)することになりました。人魚姫(にんぎょひめ)は悲しみ(かなしみ)ました。",
    "pronunciation": "おうじさま は べつ の くに の おひめさま を たすけて くれた ひと だ と おもいこみ、その おひめさま と けっこん する こと に なりました。にんぎょひめ は かなしみました。",
    "question": "王子様は誰と結婚することになりましたか。",
    "answers": ["別(べつ)の国(くに)のお姫様(おひめさま)"],
    "wrong_answers": ["人魚姫(にんぎょひめ)", "海の(うみの)魔女(まじょ)", "親指姫(おゆびひめ)"],
    "english": "The Prince mistakenly believed that a Princess from another land was the one who rescued him, and decided to marry her. The Little Mermaid was heartbroken.",
    "japanese": "王子様は他国のお姫様が命の恩人だと勘違いし、その人と結婚することになってしまい、人魚姫は深く悲しみました。",
    "explanation": {
      "en": "The passage says 'そのお姫様(おひめさま)と結婚(けっこん)することになりました' (decided to marry that princess).",
      "ja": "文章の中に「別の国のお姫様...と結婚することになりました」とあります。"
    }
  },
  {
    "id": "gr_n5_235",
    "type": "reading",
    "category": "graded_reader",
    "passage": "お姉さん(おねえさん)たちが「王子(おうじ)を刺せば(させば)人魚(にんぎょ)に戻れる(もどれる)」と短剣(たんけん)をくれましたが、人魚姫(にんぎょひめ)は王子(おうじ)を愛して(あいして)いたので海(うみ)に身(み)を投げ(なげ)ました。そして、美しい(うつくしい)泡(あわ)になりました。",
    "pronunciation": "おねえさんたち が おうじ を させば にんぎょ に もどれる と たんけん を くれました が、にんぎょひめ は おうじ を あいしていた ので うみ に み を なげました。そして、うつくしい あわ に なりました。",
    "question": "人魚姫は最後にどうなりましたか。",
    "answers": ["海(うみ)に身(み)を投げて(なげて)美しい(うつくしい)泡(あわ)になった"],
    "wrong_answers": ["王子様(おうじさま)を刺して(さして)人魚(にんぎょ)に戻った", "魔女(まじょ)と戦って(たたかって)勝った", "自分の国へ泳いで帰った"],
    "english": "Her sisters gave her a dagger, saying 'If you stab the Prince, you can become a mermaid again.' However, because she loved the Prince, she threw herself into the sea and turned into beautiful foam.",
    "japanese": "王子を手に掛ければ人魚に戻れると姉から短剣を渡されましたが、王子を愛する人魚姫は彼を害することなく海に身を投げて泡となりました。",
    "explanation": {
      "en": "The passage explains '海(うみ)に身(み)を投げ(なげ)ました。そして、美しい(うつくしい)泡(あわ)になりました' (threw herself into the sea and became beautiful foam).",
      "ja": "文章の中に「海に身を投げました。そして、美しい泡になりました」とあります。"
    }
  }
];

const story48 = [
  {
    "id": "gr_n5_236",
    "type": "reading",
    "category": "graded_reader",
    "passage": "貧しい(まずしい)若者(わかもの)のアラジンがいました。ある日(ひ)、悪い(わるい)魔法使い(まほうつかい)に騙されて(だまされて)、暗い(くらい)洞窟(どうくつ)から魔法(まほう)のランプを取って(とって)くるように言われ(いわれ)ました。",
    "pronunciation": "まずしい わかもの の あらじん が いました。あるひ、わるい まほうつかい に だまされて、くらい どうくつ から まほう の らんぷ を とって くる ように いわれました。",
    "question": "アラジンは魔法使いに何を頼まれましたか。",
    "answers": ["暗い(くらい)洞窟(どうくつ)から魔法(まほう)のランプを取る(とる)こと"],
    "wrong_answers": ["金の(きんの)指輪(ゆびわ)を探す(さがす)こと", "大き(おおき)な木(き)を切り倒す(きりたおす)こと", "美味しい(おいしい)おおにぎりを作ること"],
    "english": "There was a poor young man named Aladdin. One day, he was tricked by an evil sorcerer into entering a dark cave to fetch a magic lamp.",
    "japanese": "貧しいアラジンは、邪悪な魔法使いにだまされ、暗い洞窟から魔法のランプを持ち帰るよう命じられました。",
    "explanation": {
      "en": "The passage says '暗い(くらい)洞窟(どうくつ)から魔法(まほう)のランプを取って(とって)くる' (to fetch a magic lamp from a dark cave).",
      "ja": "文章の中に「暗い洞窟から魔法のランプを取ってくるように言われました」とあります。"
    }
  },
  {
    "id": "gr_n5_237",
    "type": "reading",
    "category": "graded_reader",
    "passage": "アラジンが洞窟(どうくつ)でランプをこすると、煙(けむり)の中から大きな(おおきな)魔神(まじん)が現れ(あらわれ)ました。「私はランプの魔神(まじん)です。何(なに)か願い(ねがい)はありますか。」",
    "pronunciation": "あらじん が どうくつ で らんぷ を こする と、けむり の なか から おおきな まじん が あらわれました。わたし は らんぷ の まじん です。なにか ねがい は あります か。",
    "question": "ランプをこすると何が現れましたか。",
    "answers": ["大きな(おおきな)魔神(まじん)"],
    "wrong_answers": ["小さな(ちいさな)ネズミ", "可愛い(かわいい)ツバメ", "お父さん(おとうさん)の幽霊(ゆうれい)"],
    "english": "When Aladdin rubbed the lamp inside the cave, a giant genie appeared from the smoke. 'I am the Genie of the lamp. Do you have any wishes?'",
    "japanese": "アラジンが洞窟でランプをこすると、煙の中から大きな魔神が現れ、願いを叶えてくれると言いました。",
    "explanation": {
      "en": "The passage states '大きな(おおきな)魔神(まじん)が現れ(あらわれ)ました' (a giant genie appeared).",
      "ja": "文章の中に「煙の中から大きな魔神が現れました」とあります。"
    }
  },
  {
    "id": "gr_n5_238",
    "type": "reading",
    "category": "graded_reader",
    "passage": "アラジンは「ここから出し(だし)てください」と願い(ねがい)ました。魔神(まじん)はすぐにアラジンを洞窟(どうくつ)の外(そと)へ出しました。アラジンはお金持ち(かねもち)になりました。",
    "pronunciation": "あらじん は ここ から だしてください と ねがいました。まじん は すぐに あらじん を どうくつ の そと へ だしました。あらじん は おかねもち に なりました。",
    "question": "アラジンの最初の願いは何でしたか。",
    "answers": ["洞窟(どうくつ)から外(そと)へ出してもらうこと"],
    "wrong_answers": ["金の(きんの)お城(しろ)を作ってもらうこと", "お姫様(おひめさま)と結婚(けっこん)すること", "ごちそうを食べる(たべる)こと"],
    "english": "Aladdin wished, 'Please take me out of here.' The Genie instantly took Aladdin out of the cave. Aladdin became very rich.",
    "japanese": "アラジンの最初の願いは洞窟から脱出することであり、その後魔神の力で大金持ちになりました。",
    "explanation": {
      "en": "The passage shows his wish was '「ここから出し(だし)てください」' (Please take me out of here).",
      "ja": "文章の中に「ここから出してくださいと願いました」とあります。"
    }
  },
  {
    "id": "gr_n5_239",
    "type": "reading",
    "category": "graded_reader",
    "passage": "悪い(わるい)魔法使い(まほうつかい)がランプを盗み(ぬすみ)ました。アラジンは空(そら)を飛ぶ(とぶ)魔法(まほう)のじゅうたんに乗って(のって)、知恵(ちえ)を使って(つかって)ランプを取り戻し(とりもし)ました。",
    "pronunciation": "わるい まほうつかい が らんぷ を ぬすみました。あらじん は そら を とぶ まほう の じゅうたん に のって、ちえ を つかって らんぷ を とりもどしました。",
    "question": "アラジンは何に乗って魔法使いのところへ行きましたか。",
    "answers": ["魔法(まほう)のじゅうたん"],
    "wrong_answers": ["大きな(おおきな)鳥(とり)", "黒い(くろい)熊(くま)", "新しい(あたらしい)船(ふね)"],
    "english": "The evil sorcerer stole the lamp. Aladdin rode a flying magic carpet and used his wisdom to retrieve the lamp.",
    "japanese": "魔法使いにランプを奪われてしまいましたが、アラジンは魔法の空飛ぶ絨毯に乗り、知恵を働かせて奪還しました。",
    "explanation": {
      "en": "The passage says '空(そら)を飛ぶ(とぶ)魔法(まほう)のじゅうたんに乗って(のって)' (riding a flying magic carpet).",
      "ja": "文章の中に「魔法のじゅうたんに乗って...取り戻しました」とあります。"
    }
  },
  {
    "id": "gr_n5_240",
    "type": "reading",
    "category": "graded_reader",
    "passage": "アラジンはお姫様(おひめさま)と結婚(けっこん)しました。魔神(まじん)と一緒(いっしょ)に、大きくて(おおきくて)美しい(うつくしい)お城(しろ)で幸せ(しあわせ)に暮らし(くらし)ました。",
    "pronunciation": "あらじん は おひめさま と けっこん しました。まじん と いっしょ に、おおきくて うつくしい おしろ で しあわせ に くらしました。",
    "question": "アラジンは最後に誰と幸せに暮らしましたか。",
    "answers": ["お姫様(おひめさま)と魔神(まじん)"],
    "wrong_answers": ["お母さん(おかあさん)と猫(ねこ)", "魔法使い(まほうつかい)とモグラ", "小人(こびと)たちの王様"],
    "english": "Aladdin married the Princess. Together with the Genie, they lived happily in a massive, beautiful castle.",
    "japanese": "アラジンは国の美しいお姫様と結婚し、魔神と共に巨大なお城で幸せに暮らしました。",
    "explanation": {
      "en": "The passage says 'お姫様(おひめさま)と結婚(けっこん)しました。魔神(まじん)と一緒(いっしょ)に' (married the Princess, and together with the Genie...).",
      "ja": "文章の中に「アラジンはお姫様と結婚しました。魔神と一緒に...幸せに暮らしました」とあります。"
    }
  }
];

const story49 = [
  {
    "id": "gr_n5_241",
    "type": "reading",
    "category": "graded_reader",
    "passage": "貧しい(まずしい)アリババは、森(もり)で泥棒(どろぼう)たちの会話(かいわ)を聞きました。「開け(ひらけ)、ゴマ！」と言う(いう)と、大きな(おおきな)岩(いわ)が動い(うごい)て洞窟(どうくつ)が開く(ひらく)のを見(み)ました。",
    "pronunciation": "まずしい ありばば は、もり で どろぼうたち の かいわ を ききました。ひらけ、ごま！ と いう と、おおきな いわ が うごいて どうくつ が ひらく の を みました。",
    "question": "洞窟を開けるための魔法の言葉は何ですか。",
    "answers": ["「開け(ひらけ)、ゴマ！」"],
    "wrong_answers": ["「はっけよい、のこった！」", "「助けて(たすけて)くれ！」", "「お腹(おなか)が空いた(すいた)！」"],
    "english": "Poor Ali Baba overheard the conversation of robbers in the forest. He saw that saying 'Open Sesame!' caused a massive boulder to move and open a cave.",
    "japanese": "貧しいアリババは森で泥棒たちが「開け、ゴマ！」という呪文で隠し洞窟を開くのを目撃しました。",
    "explanation": {
      "en": "The passage states '「開け(ひらけ)、ゴマ！」と言う(いう)と' (saying 'Open Sesame').",
      "ja": "文章の中に「開け、ゴマ！と言うと、大きな岩が動いて洞窟が開くのを見ました」とあります。"
    }
  },
  {
    "id": "gr_n5_242",
    "type": "reading",
    "category": "graded_reader",
    "passage": "泥棒(どろぼう)たちがいなくなった後(あと)、アリババも「開け(ひらけ)、ゴマ！」と言(い)いました。中(なか)に入ると、たくさんの金銀(きんぎん)財宝(ざいほう)があり、アリババは少し(すこし)持って(もって)帰り(かえり)ました。",
    "pronunciation": "どろぼうたち が いなくなった あと、ありばば も ひらけ、ごま！ と いいました。なか に はいる と、たくさん の きんぎんざいほう が あり、ありばば は すこし もって かえりました。",
    "question": "洞窟の中には何がありましたか。",
    "answers": ["金銀(きんぎん)財宝(ざいほう)"],
    "wrong_answers": ["たくさんの羊(ひつじ)", "鋭い(するどい)歯(は)のネズミ", "不思議な(ふしぎな)豆(まめ)の木"],
    "english": "After the robbers left, Ali Baba also said 'Open Sesame!' Upon entering, he found vast amounts of gold and silver treasures and took a little back home.",
    "japanese": "彼らが去った後、アリババも同じように呪文を唱えて中に入り、そこにあった財宝の一部を持ち帰りました。",
    "explanation": {
      "en": "The passage states 'たくさんの金銀(きんぎん)財宝(ざいほう)があり' (found vast amounts of gold and silver treasure).",
      "ja": "文章の中に「たくさんの金銀財宝があり」とあります。"
    }
  },
  {
    "id": "gr_n5_243",
    "type": "reading",
    "category": "graded_reader",
    "passage": "欲張り(よくばり)な兄(あに)のカシムが洞窟(どうくつ)へ行き(いき)ました。しかし、帰り(かえり)の呪文(じゅもん)を忘れて(わすれて)出られ(でられ)なくなり、戻って(もどって)きた泥棒(どろぼう)たちに捕まり(つかまり)ました。",
    "pronunciation": "よくばり な あに の かしむ が どうくつ へ いきました。しかし、かえり の じゅもん を わすれて でられなく なり、もどってきた どろぼうたち に つつかまりました。",
    "question": "お兄さんはどうして洞窟から出られなくなりましたか。",
    "answers": ["帰りの呪文(じゅもん)を忘れた(わすれた)から"],
    "wrong_answers": ["扉(とびら)が壊れて(こわれて)いたから", "罠(わな)に引っかかった(ひっかかった)から", "お腹が痛く(いたく)なったから"],
    "english": "His greedy brother Cassim went to the cave. However, he forgot the spell to exit and became trapped, getting captured by the returning robbers.",
    "japanese": "欲張りなアリババの兄カシムも洞窟へ忍び込みましたが、脱出するための呪文を忘れて泥棒に捕らえられてしまいました。",
    "explanation": {
      "en": "The passage states '帰り(かえり)の呪文(じゅもん)を忘れて(わすれて)出られ(でられ)なくなり' (forgot the return spell and couldn't leave).",
      "ja": "文章の中に「帰りの呪文を忘れて出られなくなり」とあります。"
    }
  },
  {
    "id": "gr_n5_244",
    "type": "reading",
    "category": "graded_reader",
    "passage": "泥棒(どろぼう)たちはアリババを殺そう(ころそう)と、油(あぶら)の瓶(かめ)に隠れて(かくれて)家(いえ)に来(き)ました。賢い(かしこい)小使い(こづかい)のモルジアナがそれに気づき(きづき)ました。",
    "pronunciation": "どろぼうたち は ありばば を ころそう と、あぶら の かめ に かくれて いえ に きました。かしこい こづかい の もるじあな が それ に きづきました。",
    "question": "泥棒たちはどこに隠れて家に来ましたか。",
    "answers": ["油(あぶら)の瓶(かめ)の中(なか)"],
    "wrong_answers": ["ベッドの下(した)", "お庭(おにわ)の木(き)の上(うえ)", "羊(ひつじ)の毛(け)の中(なか)"],
    "english": "The robbers came to his house hiding inside oil jars to kill Ali Baba. The clever servant Morgiana noticed them.",
    "japanese": "泥棒たちはアリババの命を狙い、油の大きな瓶の中に隠れて家へ来ましたが、賢いメイドのモルジアナがそれに気づきました。",
    "explanation": {
      "en": "The passage says '油(あぶら)の瓶(かめ)に隠れて(かくれて)家(いえ)に来(き)ました' (came to the house hiding inside oil jars).",
      "ja": "文章の中に「油の瓶に隠れて家に来ました」とあります。"
    }
  },
  {
    "id": "gr_n5_245",
    "type": "reading",
    "category": "graded_reader",
    "passage": "モルジアナは熱い(あつい)油(あぶら)を使って(つかって)泥棒(どろぼう)たちを退治(たいじ)しました。アリババはモルジアナに感謝(かんしゃ)し、みんなで幸せ(しあわせ)に暮らし(くらし)ました。",
    "pronunciation": "もるじあな は あつい あぶら を つかって どろぼうたち を たいじ しました。ありばば は もるじあな に かんしゃ し、みんな で しあわせ に くらしました。",
    "question": "モルジアナは何を使って泥棒たちを退治しましたか。",
    "answers": ["熱い(あつい)油(あぶら)"],
    "wrong_answers": ["鋭い(するどい)短剣(たんけん)", "大きな(おおきな)大砲(たいほう)", "大男(おおおとこ)の斧(おの)"],
    "english": "Morgiana used boiling oil to defeat the robbers. Ali Baba thanked Morgiana, and they all lived together in happiness.",
    "japanese": "モルジアナは熱した油を注ぎ込んで泥棒たちを撃退し、アリババは彼女に大いに感謝して共に幸せに暮らしました。",
    "explanation": {
      "en": "The passage shows Morgiana used '熱い(あつい)油(あぶら)' (hot/boiling oil) to defeat the thieves.",
      "ja": "文章の中に「モルジアナは熱い油を使って泥棒たちを退治しました」とあります。"
    }
  }
];

const story50 = [
  {
    "id": "gr_n5_246",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ヘンゼルとグレーテルという優しい(やさしい)兄妹(きょうだい)がいました。貧しい(まずしい)家(いえ)だったので、ある日(ひ)お父さん(おとうさん)たちに深い(ふかい)森(もり)の中に置いて(おいて)いかれました。",
    "pronunciation": "へんぜる と ぐれーてる という やさしい きょうだい が いました。まずしい いえ だったので、あるひ おとうさんたち に ふかい もり の なか に おいていかれました。",
    "question": "二人はどこに置いていかれましたか。",
    "answers": ["深い(ふかい)森(もり)の中(なか)"],
    "wrong_answers": ["海(うみ)の近く(ちかく)", "大きくて(おおきくて)綺麗な城", "おじいさんの家"],
    "english": "There was a kind brother and sister named Hansel and Gretel. Because their family was poor, one day their parents left them deep inside the forest.",
    "japanese": "優しい兄妹ヘンゼルとグレーテルは、貧しい暮らしゆえにある日、親によって深い森の中に置き去りにされました。",
    "explanation": {
      "en": "The passage says '深い(ふかい)森(もり)の中に置いて(おいて)いかれました' (left deep inside the forest).",
      "ja": "文章の中に「深い森の中に置いていかれました」とあります。"
    }
  },
  {
    "id": "gr_n5_247",
    "type": "reading",
    "category": "graded_reader",
    "passage": "森(もり)を歩く(あるく)と、お菓子(おかし)で作られた(つくられた)不思議な(ふしぎな)家(いえ)を見つけ(みつけ)ました。二(ふた)人は大喜び(おおよろこび)でお菓子(おかし)を食べ(たべ)始め(はじめ)ました。",
    "pronunciation": "もり を あるく と、おかし で つくられた ふしぎな いえ を みつけました。ふたり は おおよろこび で おかし を たべはじめました。",
    "question": "見つけた不思議な家は何で作られていましたか。",
    "answers": ["お菓子(おかし)"],
    "wrong_answers": ["木の枝(きのえだ)", "大きな(おおきな)石(いし)", "金の(きんの)レンガ"],
    "english": "As they walked through the forest, they found a mysterious house made of sweets. The two joyfully began to eat the sweets.",
    "japanese": "森をさまよう中、二人はまるごとお菓子で作られた家を発見し、お腹が空いていたため大喜びで食べ始めました。",
    "explanation": {
      "en": "The passage states 'お菓子(おかし)で作られた(つくられた)不思議な(ふしぎな)家(いえ)' (a mysterious house made of sweets).",
      "ja": "文章の中に「お菓子で作られた不思議な家を見つけました」とあります。"
    }
  },
  {
    "id": "gr_n5_248",
    "type": "reading",
    "category": "graded_reader",
    "passage": "中(なか)から悪い(わるい)魔女(まじょ)が出て(でて)来(き)ました。魔女(まじょ)はヘンゼルをカゴに閉じ込め(とじこめ)て、たくさんご飯(ごはん)を食べさせて(たべさせて)太らせ(ふとらせ)ようとしました。",
    "pronunciation": "なか から わるい まじょ が でて きました。まじょ は へんぜる を かご に とじこめて、たくさん ごはん を たべさせて ふとらせよう と しました。",
    "question": "魔女はヘンゼルをどうしましたか。",
    "answers": ["カゴに閉じ込めた(とじこめた)"],
    "wrong_answers": ["森(もり)へ逃がした(にがした)", "美しい(うつくしい)服(ふく)を着せた", "相撲(すもう)の練習をさせた"],
    "english": "An evil witch came out from inside. The witch locked Hansel in a cage and fed him lots of food to fatten him up.",
    "japanese": "お菓子の家から出てきた悪い魔女は、ヘンゼルをカゴに閉じ込め、太らせて食べようと過食させました。",
    "explanation": {
      "en": "The passage says '魔女(まじょ)はヘンゼルをカゴに閉じ込め(とじこめ)て' (the witch locked Hansel in a cage).",
      "ja": "文章の中に「魔女はヘンゼルをカゴに閉じ込めて」とあります。"
    }
  },
  {
    "id": "gr_n5_249",
    "type": "reading",
    "category": "graded_reader",
    "passage": "魔女(まじょ)がオーブンを温めて(あためて)ヘンゼルを食べよう(たべよう)とした時(とき)、グレーテルが後ろ(うしろ)から魔女(まじょ)をオーブンに押し入れ(おしいれ)ました。",
    "pronunciation": "まじょ が おーぶん を あたためて へんぜる を たべよう と した とき、ぐれーてる が うしろ から まじょ を おーぶん に おしいれました。",
    "question": "グレーテルは魔女をどこに押し入れましたか。",
    "answers": ["オーブンの中(なか)"],
    "wrong_answers": ["川(かわ)の中(なか)", "大きな(おおきな)カゴの中(なか)", "暗い(くらい)洞窟(どうくつ)"],
    "english": "When the witch warmed the oven to eat Hansel, Gretel pushed the witch into the oven from behind.",
    "japanese": "魔女がヘンゼルを焼くためにオーブンを温めた隙に、グレーテルは背後から魔女をその中へと突き落としました。",
    "explanation": {
      "en": "The passage states 'グレーテルが後ろ(うしろ)から魔女(まじょ)をオーブンに押し入れ(おしいれ)ました' (Gretel pushed the witch into the oven from behind).",
      "ja": "文章の中に「グレーテルが後ろから魔女をオーブンに押し入れました」とあります。"
    }
  },
  {
    "id": "gr_n5_250",
    "type": "reading",
    "category": "graded_reader",
    "passage": "二(ふた)人は魔女(まじょ)の宝石(ほうせき)をたくさん持って(もって)家(いえ)に帰り(かえり)ました。お父さん(おとうさん)と再会(さいかい)し、みんなで幸せ(しあわせ)に暮らし(くらし)ました。",
    "pronunciation": "ふたり は まじょ の ほうせき を たくさん もって いえ に かえりました。おとうさん と さいかい し、みんな で しあわせ に くらしました。",
    "question": "二人は魔女の家から何をたくさん持って帰りましたか。",
    "answers": ["宝石(ほうせき)"],
    "wrong_answers": ["お菓子(おかし)", "魔法(まほう)のランプ", "長靴(ながぐつ)"],
    "english": "The two returned home carrying many of the witch's jewels. They reunited with their father and lived happily together.",
    "japanese": "二人は魔女の宝石をたくさん手に入れて森から脱出し、お父さんと無事再会して幸せになりました。",
    "explanation": {
      "en": "The passage states '魔女(まじょ)の宝石(ほうせき)をたくさん持って(もって)家(いえ)に帰り(かえり)ました' (returned home carrying many of the witch's jewels).",
      "ja": "文章の中に「二人は魔女の宝石をたくさん持って家に帰りました」とあります。"
    }
  }
];

cache.n5['41'] = story41;
cache.n5['42'] = story42;
cache.n5['43'] = story43;
cache.n5['44'] = story44;
cache.n5['45'] = story45;
cache.n5['46'] = story46;
cache.n5['47'] = story47;
cache.n5['48'] = story48;
cache.n5['49'] = story49;
cache.n5['50'] = story50;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log("Successfully appended stories 41 to 50 to cache!");
