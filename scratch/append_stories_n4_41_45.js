import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

const story41 = [
  {
    "id": "gr_n4_201",
    "type": "reading",
    "category": "graded_reader",
    "passage": "むかし、お爺さん(おじいさん)とお婆さん(おばあさん)が「指(ゆび)の先(さき)のように小さな(ちいさな)子供(こども)でもいいから授けて(さずけて)ください」と神様(かみさま)にお願い(おねがい)すると、本当に(ほんとうに)とても小さな(ちいさな)男の子(おとこのこ)が生まれました(うまれました)。彼が(かれが)「一寸法師(いっすんぼうし)」と名付けられました(なづけられました)。",
    "pronunciation": "むかし、おじいさん と おばあさん が ゆび の さき の ように ちいさな こども でも いい から さずけて ください と かみさま に おねがい する と、ほんとう に とても ちいさな おおとこのこ が うまれました。かれ が いっすんぼうし と なづけられました。",
    "question": "一寸法師はどのような姿で生まれましたか。",
    "answers": ["指(ゆび)の先(さき)のようにとても小さな(ちいさな)姿(すがた)"],
    "wrong_answers": ["赤くて(あかくて)丸々とした(まるまるとした)健康な(けんこうな)姿", "大きな(おおきな)鉞(まさかり)を担いだ(かついだ)力持ちな(ちからもちな)姿", "大蛇(おろち)のように八つの(やつの)頭(あたま)を持つ(もつ)恐ろしい(おそろしい)姿"],
    "english": "Long ago, when an old man and an old woman prayed to the gods, 'Please grant us a child, even if he is as small as a fingertip,' a very tiny boy was truly born. He was named 'Issun-boshi' (the One-Inch Boy).",
    "japanese": "昔、老夫婦が「指の先ほど小さな子でもよいから授けてほしい」と祈ると、本当に極小の男児が生まれ、一寸法師と名付けられました。",
    "explanation": {
      "en": "The passage states '指(ゆび)の先(さき)のように小さな(ちいさな)子供(こども)' (a child as small as a fingertip).",
      "ja": "文章の中に「指の先のように小さな子供でもいいから」とあります。"
    }
  },
  {
    "id": "gr_n4_202",
    "type": "reading",
    "category": "graded_reader",
    "passage": "一寸法師(いっすんぼうし)は大きくなりませんでしたが、武士(ぶし)になる夢を(ゆめを)持って(もって)いました。彼は、お椀(おわん)の船(ふね)に乗り(のり)、お箸の(おはしの)オールで川を(かわを)漕いで(こいで)、賑やかな(にぎやかな)京都(きょうと)の都(みやこ)へ旅立ちました(たびだちました)。",
    "pronunciation": "いっすんぼうし は おおきく なりませんでした が、ぶし に なる ゆめ を もっていました。かれ は おわん の ふね に のり、おはし の おーる で かわ を こいで、にぎやかな きょうと の みやこ へ たびだちました。",
    "question": "一寸法師は何を船とオールにして京都へ旅立ちましたか。",
    "answers": ["お椀(おわん)の船(ふね)とお箸(おはし)のオール"],
    "wrong_answers": ["竹の(たけの)船(ふね)と薙刀の(なぎなたの)オール", "瓢箪の(ひょうたんの)船(ふね)と金の(きんの)卵(たまご)のオール", "大蛇の(だいじゃの)船(ふね)と美しい(うつくしい)笛の(ふえの)オール"],
    "english": "Issun-boshi did not grow big, but he had a dream of becoming a warrior. Riding in a soup bowl boat and paddling down the river with chopstick oars, he departed for the bustling capital of Kyoto.",
    "japanese": "一寸法師は成長しても大きさは変わりませんでしたが、武士になる夢を抱き、お椀の船と箸の櫂で川を漕いで京都へ旅立ちました。",
    "explanation": {
      "en": "He used a bowl as a boat and chopsticks as oars: 'お椀(おわん)の船(ふね)に乗り(のり)、お箸の(おはしの)オールで'.",
      "ja": "文章の中に「お椀の船に乗り、お箸のオールで川を漕いで」とあります。"
    }
  },
  {
    "id": "gr_n4_203",
    "type": "reading",
    "category": "graded_reader",
    "passage": "都(みやこ)に着いた(ついた)一寸法師(いっすんぼうし)は、立派な(りっぱな)大臣の(だいじんの)家(いえ)で働く(はたらく)ことになり、美しい(うつくしい)お姫様(おひめさま)のお守り(おまもり)を任されました(まかされました)。お姫様(おひめさま)は彼の小さくて(ちいさくて)勇敢な(ゆうかんな)姿(すがた)を気に入り(きにいり)、てと可愛がりました(かわいがりました)。",
    "pronunciation": "みやこ に ついた いっすんぼうし は、りっぱな だいじん の いえ で はたらく こと に なり、うつくしい おひめさま の おまもり を まかされました。おひめさま は かれ の ちいさくて ゆうかんな すがた の のぞみ、とても かわいぎりました。",
    "question": "一寸法師は大臣の家でどのような仕事を任されましたか。",
    "answers": ["美しい(うつくしい)お姫様(おひめさま)のお守り(おまもり)をする仕事(しごと)"],
    "wrong_answers": ["お風呂を(おふろを)沸かす(わかす)下働き(したばたらき)の仕事", "山で(やまで)木を(きを)切って(きって)お酒の(おさけの)滝(たき)を探す(さがす)仕事", "大ムカデを退治(たいじ)する強い(つよい)弓の(ゆみの)修行"],
    "english": "Reaching the capital, Issun-boshi got a job at a grand minister's house and was assigned to protect the beautiful princess. The princess took a liking to his small, brave figure and cherished him greatly.",
    "japanese": "都で大臣の家に奉公した一寸法師は、美しいお姫様のお供を任され、姫は小さくも勇敢な彼を大変お気に入りになりました。",
    "explanation": {
      "en": "He was tasked with protecting the princess: '美しい(うつくしい)お姫様(おひめさま)のお守り(おまもり)を任されました(まかされました)'.",
      "ja": "文章の中に「美しいお姫様のお守りを任されました」とあります。"
    }
  },
  {
    "id": "gr_n4_204",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある日(ひ)、お姫様(おひめさま)と一緒に(いっしょに)お寺(おてら)に参拝(さんpai)に行く(いく)途中(とちゅう)、恐ろしい(おそろしい)赤鬼(あかおに)が現れて(あらわれて)お姫様(おひめさま)を襲いました(おそいました)。一寸法師(いっすんぼうし)は小さな(ちいさな)針の(はりの)剣(けん)を抜いて(ぬいて)戦いましたが(たたかいましたが)、鬼(おに)に一瞬(いっしゅん)で飲み込まれて(のみこまれて)しまいました。",
    "pronunciation": "あるひ、おひめさま と いっしょ に おてら に さんぱい に いく とちゅう、おそろしい あかおに が あらわれて おひめさま を おそいました。いっすんぼうし は ちいさな はり の けん を ぬいて たたかいました が、おに に いっしゅん で のみこまれてしまいました。",
    "question": "お姫様を襲った鬼に対し、針の剣で戦った一寸法師はどうなりましたか。",
    "answers": ["鬼(おに)に一瞬(いっしゅん)で丸呑み(まるのみ)にされてしまった"],
    "wrong_answers": ["大蛇(おろち)に変身(へんしん)して鬼(おに)と相撲を(すもうを)とった", "お椀の(おわんの)船(ふね)に乗り(nori)川(かわ)へ逃げ去った", "お経(おきょう)を体(からだ)に書いて(かいて)姿を(すがたを)消した"],
    "english": "One day, on their way to worship at a temple, a terrifying red demon appeared and attacked the princess. Issun-boshi drew his small needle sword and fought, but was swallowed whole by the demon in an instant.",
    "japanese": "ある日、お寺参りの途中で現れた赤鬼がお姫様を襲い、一寸法師は針の刀を抜いて戦いましたが、鬼に一瞬で飲み込まれてしまいました。",
    "explanation": {
      "en": "He was swallowed by the demon: '鬼(おに)に一瞬(いっしゅん)で飲み込まれて(のみこまれて)しまいました'.",
      "ja": "文章の中に「鬼に一瞬で飲み込まれてしまいました」とあります。"
    }
  },
  {
    "id": "gr_n4_205",
    "type": "reading",
    "category": "graded_reader",
    "passage": "しかし、一寸法師(いっすんぼうし)は鬼の(おにの)お腹(おなか)の中で(なかで)針の(はりの)剣(けん)をチクチクと突き刺しました(つきさしました)。痛がった(いたがった)鬼(おに)は一寸法師(いっすんぼうし)を吐き出し(はきだし)、不思議な(ふしぎな)「打ち出の小槌(うちでのこづち)」を落として(おとして)逃げました。お姫様(おひめさま)がその小槌(こづち)を振る(ふる)と、一寸法師(いっすんぼうし)は背の(せの)高い(たかい)立派な(りっぱな)大武士(おおぶし)になり、二人は結婚(けっこん)して幸せ(しあわせ)になりました。",
    "pronunciation": "しかし、いっすんぼうし は おに の おなか の なか で はり の けん を ちくちく と つきさしました。いたがった おに は いっすんぼうし を はきだし、ふしぎな うちでのこづち を おとして にげました。おひめさま が その こづち を ふる と、いっすんぼうし は せ の たかい りっぱな おおぶし に なり、ふたり は けっこん して しあわせ に なりました。",
    "question": "鬼が逃げるときに落とした小槌をお姫様が振ると、一寸法師はどうなりましたか。",
    "answers": ["背(せ)の高い(たかい)立派な(りっぱな)美しい(うつくしい)武士(ぶし)になった"],
    "wrong_answers": ["空(そら)を高く(たかく)飛べる(とべる)美しい(うつくしい)鶴(つる)に変身(へんしん)した", "お爺さん(おじいさん)になって海辺(うみべ)で泣き続けた", "大ムカデを退治(たいじ)する薙刀を(なぎなたを)手に入れた"],
    "english": "However, inside the demon's stomach, Issun-boshi pricked him repeatedly with his needle sword. The painful demon spat Issun-boshi out, dropped a mysterious 'magic mallet' (Uchide no Kozuchi), and fled. When the princess shook the mallet, Issun-boshi grew into a tall, splendid warrior, and the two married and lived happily.",
    "japanese": "しかし法師は腹の中から針でチクチクと刺し、痛みに耐えかねた鬼は彼を吐き出して「打ち出の小槌」を落とし逃亡しました。小槌を振ると彼は立派な若者になり、二人は結ばれました。",
    "explanation": {
      "en": "He became a tall, handsome warrior: '一寸法師(いっすんぼうし)は背の(せの)高い(たかい)立派な(りっぱな)大武士(おおぶし)になり'.",
      "ja": "文章の中に「一寸法師は背の高い立派な大武士になり」とあります。"
    }
  }
];

const story42 = [
  {
    "id": "gr_n4_206",
    "type": "reading",
    "category": "graded_reader",
    "passage": "むかし、信濃の国(しなののくに)に、「七十歳(ななじゅっさい)になった年寄り(としより)は山(やま)に捨てなければならない(すてなければならない)」という厳しい(きびしい)掟(おきて)を持つ(もつ)国(くに)がありました。親孝行な(おやこうこうな)若者(わかもの)は、自分の(じぶんの)お母さん(おかあさん)が七十歳(ななじゅっさい)になったとき、悲しみ(かなしみ)ながらお母さん(おかあさん)を背負って(せおって)山(やま)へ登りました。",
    "pronunciation": "むかし、しなののくに に、ななじゅっさい に なった としより は やま に すてなければならない という きびしい おきて を もつ くに が いました。おやこうこうな わかもの は、じぶん の おかあさん が ななじゅっさい に なった とき、かなしみ ながら おかあさん を せおって やま へ のぼりました。",
    "question": "その国では、何歳になった年寄りを山に捨てなければならない掟がありましたか。",
    "answers": ["七十歳(ななじゅっさい)"],
    "wrong_answers": ["六十歳(ろくじゅっさい)", "八十歳(はちじゅっさい)", "百歳(ひゃくさい)"],
    "english": "Long ago, in the province of Shinano, there was a land with a cruel law: 'Old people who reach seventy years of age must be abandoned in the mountains.' A filial young man, when his mother turned seventy, carried her on his back up the mountain with deep sorrow.",
    "japanese": "昔、信濃の国に「70歳になった老人は山に捨てねばならない」という厳しい掟を持つ国があり、親孝行な若者も高齢の母を背負って山を登りました。",
    "explanation": {
      "en": "The law applied to those who reached seventy: '「七十歳(ななじゅっさい)になった年寄り(としより)...」'.",
      "ja": "文章の中に「七十歳になった年寄りは山に捨てなければならないという厳しい掟」とあります。"
    }
  },
  {
    "id": "gr_n4_207",
    "type": "reading",
    "category": "graded_reader",
    "passage": "山頂(さんちょう)に着く(つく)と、お母さん(おかあさん)は「息子(むすこ)が帰り道(かえりみち)で迷わぬ(まよわぬ)ように」と、登る(のぼる)途中(とちゅう)で木(き)の枝(えだ)を折って(おって)道しるべ(みちしるべ)を作って(つくって)くれていました。その無償の(むしょうの)愛(あい)に感動(かんどう)した若者(わかもの)は、「お母さん(おかあさん)を捨てる(すてる)ことなどできない」と決意(けつい)し、夜に(よるに)こっそり連れて(つれて)帰り(かえり)、床下(ゆかした)の秘密の(ひみつの)部屋(へや)に隠しました。",
    "pronunciation": "さんちょう に つく と、おかあさん は むすめ が かえりみち で まよわぬ ように と、のぼる とちゅう で き の えだ を おって みちしるべ を つくって くれていました。その むしょう の あい に かんどう した わかもの は、おかあさん を すてる こと など できない と けつい し、よる に こっそり つれて かえり、ゆかした の ひみつ の へや に かくしました。",
    "question": "山頂に着いた若者は、お母さんのどのような行動に感動して連れ帰る決意をしましたか。",
    "answers": ["帰り道(かえりみち)で息子(むすこ)が迷わぬ(まよわぬ)ようにと枝(えだ)を折って(おって)道しるべ(みちしるべ)を作った(つくった)こと"],
    "wrong_answers": ["大ムカデを退治(たいじ)するために強い(つよい)唾の(つばの)矢(や)を用意したこと", "絶対に(ぜったいに)開けてはならない(あけてはならない)箱(はこ)を開けたこと", "お酒(さけ)の美味しい(おいしい)養老の(ようろうの)滝(たき)を教えて(おしえて)くれたこと"],
    "english": "Reaching the summit, the mother had broken tree branches on the way up to make trail markers so 'my son won't get lost on his way back.' Deeply moved by this selfless love, the young man resolved, 'I cannot abandon my mother,' and secretly carried her back at night, hiding her in a secret room beneath the floorboards.",
    "japanese": "山頂に着くと、母が息子の帰り道を案じて登り道で枝を折って目印を作っていたことを知り、感極まった若者は連れ戻して自宅の床下に匿いました。",
    "explanation": {
      "en": "The mother broke branches to make trail markers: '息子(むすこ)が帰り道(かえりみち)で迷わぬ(まよわぬ)ようにと...木の枝(えだ)を折って(おって)道しるべ(みちしるべ)を作って(つくって)くれていました'.",
      "ja": "文章の中に「息子が帰り道で迷わぬようにと、登る途中で木の枝を折って道しるべを作ってくれていました」とあります。"
    }
  },
  {
    "id": "gr_n4_208",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある日(ひ)、隣の(となりの)強い(つよい)国(くに)の殿様(とのさま)が、「三つの(みっつの)難しい(むずかしい)謎(なぞ)を解かなければ(とかなければ)、この国(くに)を滅ぼす(ほろぼす)」と脅して(おどして)きました。最初の(さいしょの)謎(なぞ)は「一本の(いっぽんの)複雑な(ふくざつな)曲がった(まがった)木の(きの)穴(あな)に、どうやって糸を(いとを)通す(とおす)か」というものでした。",
    "pronunciation": "あるひ、となり の つよい くに の とのさま が、みっつ の むずかしい なぞ を とかなければ、この くに を ほろぼす と おどして きました。さいしょ の なぞ は いっぽん の ふくざつな まがった き の あな に、どうやって いと を とおす か という もの でした。",
    "question": "隣国の殿様が出した最初の難しい謎は何でしたか。",
    "answers": ["曲がった(まがった)複雑な(ふくざつな)木の(きの)穴(あな)に糸(いと)を通す(とおす)方法(ほうほう)"],
    "wrong_answers": ["大蛇(おろち)の尾(お)からピカピカ光る(ひかる)美しい(うつくしい)剣(けん)を取り出す方法", "大ムカデの(おおむかで)眉間(みけん)に強い(つよい)唾の(つばの)矢(や)を放つ(はなつ)方法", "お経(おきょう)を体(からだ)に書き写す(かきうつす)方法"],
    "english": "One day, the lord of a powerful neighboring country threatened, 'If you do not solve three difficult riddles, I will destroy this country.' The first riddle was 'How do you thread a cord through the hole of a complex, crooked piece of wood?'",
    "japanese": "ある日、隣の大国の殿様が「3つの難題を解かねば国を滅ぼす」と脅し、第一の謎は「複雑に曲がった木の穴にどうやって糸を通すか」というものでした。",
    "explanation": {
      "en": "The first riddle was how to thread a crooked wood: '曲がった(まがった)複雑な(ふくざつな)木の(きの)穴(あな)に、どうやって糸を(いとを)通す(とおす)か'.",
      "ja": "文章の中に「曲がった木の穴に、どうやって糸を通すかというものでした」とあります。"
    }
  },
  {
    "id": "gr_n4_209",
    "type": "reading",
    "category": "graded_reader",
    "passage": "若者(わかもの)が床下の(ゆかしたの)お母さん(おかあさん)に相談(そうだん)すると、お母さん(おかあさん)は微笑んで(ほほえんで)言いました(いいました)。「簡単(かんたん)ですよ。蟻の(ありの)腰(こし)に糸(いと)を結び(むすび)、穴の(あなの)一方(いっぽう)から入れて(いれて)、もう一方(いっぽう)の出口(でぐち)に蜂蜜(はちみつ)を塗る(ぬる)のです。蜂蜜の(はちみつの)匂い(におい)に惹かれて(ひかれて)、蟻(あり)は糸(いと)を引いて(ひいて)通り抜けます(とおりぬけます)。」",
    "pronunciation": "わかもの が ゆかした の おかあさん に そうだん する と、おかあさん は ほほえんで いいました。かんたん です よ。あり の こし に いと を むすび、あな の いっぽう から いれて、もういっぽう の でぐち に はちみつ を ぬる の です。はちみつ の におい に ひかれて、あり は いと を ひいて とおりぬけます。",
    "question": "お母さんが教えた、曲がった木の穴に糸を通す方法で使った昆虫は何ですか。",
    "answers": ["糸(いと)を結んだ(むすんだ)蟻(あり)"],
    "wrong_answers": ["美しい(うつくしい)蜘蛛(くも)", "大ムカデ(おおむかで)", "蜂蜜(はちみつ)を食べる(たべる)蜂(はち)"],
    "english": "When the young man consulted his mother under the floor, she smiled and said, 'That is simple. Tie a thread around the waist of an ant, put it in through one end of the hole, and smear honey on the exit at the other end. Attracted by the smell of honey, the ant will pull the thread through.'",
    "japanese": "若者が母に相談すると、「蟻の腰に糸を結び、穴の反対側の出口に蜂蜜を塗っておびき寄せれば通る」と知恵を授けてくれました。",
    "explanation": {
      "en": "She suggested using an ant: '蟻の(ありの)腰(こし)に糸(いと)を結び(むすび)...通り抜けさせます'.",
      "ja": "文章の中に「蟻の腰に糸を結び...蟻は糸を引いて通り抜けます」とあります。"
    }
  },
  {
    "id": "gr_n4_210",
    "type": "reading",
    "category": "graded_reader",
    "passage": "若者(わかもの)はお母さん(おかあさん)の知恵(ちえ)を借りて(かりて)、他の(ほかの)謎(なぞ)（灰で(はいで)作った(つくった)縄(なわ)など）もすべて解決(かいけつ)しました。隣国の(りんごくの)殿様(とのさま)は「この国(くに)には素晴らしい(すばらしい)知者(ちしゃ)がいる」と驚き(おどろき)、攻撃(こうげき)を諦めました(あきらめました)。若者(わかもの)が「これはお母さん(おかあさん)の知恵(ちえ)です」と真実を(しんじつを)話す(はなす)と、殿様(とのさま)は老人(ろうじん)の知恵(ちえ)の価値(かち)を認め(みとめ)、厳しい(きびしい)「うばすて」の掟(おきて)を廃止しました(はいししました)。",
    "pronunciation": "わかもの は おかあさん の ちえ を かりて、ほか の なぞ も すべて かいけつ しました。りんごく の とのさま は この くに には すばらしい ちしゃ が いる と おどろき、こうげき を あきらめました。わかもの が これ は おかあさん の ちえ です と しんじつ を はなす と、とのさま は ろうじん の ちえ の かち を みとめ、きびしい うばすて の おきて を はいししました。",
    "question": "老人の知恵の価値を認めた殿様は、その後どうしましたか。",
    "answers": ["厳しい(きびしい)「うばすて」の掟(おきて)を完全に(かんぜんに)廃止(はいし)した"],
    "wrong_answers": ["若者(わかもの)を大江山(おおえやま)の鬼(おに)の城(しろ)に追放(ついほう)した", "お母さん(おかあさん)を美しい(うつくしい)鶴(つる)に変身(へんしん)させて(させて)空(そら)へ帰した", "お経(おきょう)を全身(ぜんしん)に書いて(かいて)耳(みみ)だけ切り落とさせた"],
    "english": "With his mother's wisdom, the young man solved all the other riddles (such as making a rope of ash). The neighboring lord was amazed, saying 'This country has a brilliant wise person,' and gave up his attack. When the young man revealed the truth, 'This is my mother's wisdom,' the lord recognized the value of the elders' wisdom and abolished the cruel law of abandoning parents.",
    "japanese": "若者は母の知恵で「灰の縄」などの他の難題も解決し、隣国の殿様は感服して撤退しました。真実を知った殿様は老人の知恵の重要性を認め、即座に姨捨の掟を廃止しました。",
    "explanation": {
      "en": "The lord abolished the cruel law: '厳しい(きびしい)「うばすて」の掟(おきて)を廃止しました(はいししました)'.",
      "ja": "文章の中に「厳しい『うばすて』の掟を廃止しました」とあります。"
    }
  }
];

const story43 = [
  {
    "id": "gr_n4_211",
    "type": "reading",
    "category": "graded_reader",
    "passage": "むかし、ある村(むら)に、とても働き者(はたらきもの)だけれど、なぜか全く(まったく)お金(おかね)が貯まらない(たまらない)貧しい(まずしい)夫婦(ふうふ)が住んで(すんで)いました。彼らは文句(もんく)も言わず(いわず)に毎日(まいにち)ニコニコと仲良く(なかよく)暮らして(くらして)いました。実は(じつは)、彼らの古い(ふるい)家(いえ)の屋根裏(やねうら)には、青白く(あおじろく)て痩せた(やせた)「貧乏神(びんぼうがみ)」が住み着いて(すみついて)いたのです。",
    "pronunciation": "むかし、ある むら に、てと はたらきもの だけれど、なぜか まったく おかね が たまらない まずしい ふうふ が すんでいました。かれら は もんく も いわず に まいにち にこにこ と なかよく くらしていました。じつは、かれらの ふるい いえ の やねうら には、あおじろく て やせた びんぼうがみ が すみついていた の です。",
    "question": "夫婦の古い家の屋根裏には、どのような神様が住み着いていましたか。",
    "answers": ["青白く(あおじろく)て痩せた(やせた)「貧乏神(びんぼうがみ)」"],
    "wrong_answers": ["桜(さくら)の花(はな)のように美しい(うつくしい)「木花咲耶姫」", "いくら食べても(たべても)無くならない(なくならない)「米俵の神」", "お経(おきょう)を体(からだ)に書き写した(かきうつした)「芳一の神」"],
    "english": "Long ago, in a certain village, lived a very hardworking couple who, for some reason, could never save any money and remained poor. They lived in harmony and smiled every day without complaining. Actually, in the attic of their old house, a pale and skinny 'God of Poverty' had settled in.",
    "japanese": "昔、非常に働き者で仲が良いものの、なぜか極度に貧しい夫婦がおり、彼らの古い家の屋根裏には痩せこけた「貧乏神」が居座っていました。",
    "explanation": {
      "en": "A pale, skinny God of Poverty lived in the attic: '青白く(あおじろく)て痩せた(やせた)「貧乏神(びんぼうがみ)」が住み着いて(すみついて)いた'.",
      "ja": "文章の中に「青白くて痩せた『貧乏神』が住み着いていたのです」とあります。"
    }
  },
  {
    "id": "gr_n4_212",
    "type": "reading",
    "category": "graded_reader",
    "passage": "普通の(ふつうの)家(いえ)では貧乏神(びんぼうがみ)は嫌われます(きらわれます)が、この夫婦(ふうふ)は「いつも我が家(わがや)を守って(まもって)くれてありがとう」と、お正月(おしょうがつ)に貧乏神(びんぼうがみ)のために温かい(あたたかい)お粥(おかゆ)を用意(ようい)して感謝(かんしゃ)しました。貧乏神(びんぼうがみ)は夫婦の(ふうふの)優しい(やさしい)心(こころ)に感動(かんどう)し、「こんなに良い(よい)夫婦(ふうふ)はいない」と涙(なみだ)を流しました。",
    "pronunciation": "ふつう の いえ では びんぼうがみ は きらわれます が、この ふうふ は いつも わがや を まもってくれて ありがとう と、おしょうがつ に びんぼうがみ の ために あたたかい おかゆ を ようい して かんしゃ しました。びんぼうがみ は ふうふ の やさしい こころ に かんどう し、こんなに よい ふうふ は いない と なみだ を ながしました。",
    "question": "夫婦はお正月に貧乏神のために何を用意して感謝しましたか。",
    "answers": ["温かい(あたたかい)お粥(おかゆ)"],
    "wrong_answers": ["鬼の(おにの)眠る(ねむる)不思議な(ふしぎな)「神便鬼毒酒」", "絶対に(ぜったいに)開けてはならない(あけてはならない)玉手箱", "大ムカデの(おおむかで)眉間(みけん)に刺さった(ささった)強い矢"],
    "english": "Cheerfully accepted in this house though the God of Poverty is usually hated in normal homes, this couple thanked him, saying 'Thank you for always protecting our home,' and prepared warm rice porridge for him on New Year's. Deeply moved by the couple's kind hearts, the God of Poverty shed tears, saying 'There is no other couple as good as them.'",
    "japanese": "普通の家では嫌われる貧乏神ですが、夫婦は「家を守ってくれて感謝している」とお正月に温かいお粥を供え、貧乏神は涙を流して喜びました。",
    "explanation": {
      "en": "They prepared warm rice porridge: '貧乏神(びんぼうがみ)のために温かい(あたたかい)お粥(おかゆ)を用意(ようい)'.",
      "ja": "文章の中に「貧乏神のために温かいお粥を用意して感謝しました」とあります。"
    }
  },
  {
    "id": "gr_n4_213",
    "type": "reading",
    "category": "graded_reader",
    "passage": "大晦日の(おおみそかの)夜(よる)、「福の神(ふくのかみ)」が賑やかな(にぎやかな)笑い声(わらいごえ)と共に(ともに)やって来ました(きました)。「今日(きょう)からこの家(いえ)を大金持ち(おおがねもち)にしてやろう！」と、福の神(ふくのかみ)は貧乏神(びんぼうがみ)を家から(いえから)力ずく(ちからずく)で押し出そう(おしだそう)としました。貧乏神(びんぼうがみ)は必死に(ひっしに)踏ん張りました(ふんばりました)が、力(ちから)が弱くて(よわくて)負けそうになりました。",
    "pronunciation": "おおみそか の よる、ふくのかみ が にぎやかな わらいごえ と ともに やってきました。きょう から この いえ を おおがねもち に して やろう と、ふくのかみ は びんぼうがみ を いえ から ちからずく で おしだそう と しました。びんぼうがみ は ひっし に ふんばりました が、ちから が よわくて まけそう に なりました。",
    "question": "大晦日にやってきた福の神は、貧乏神に対して何をしようとしましたか。",
    "answers": ["家(いえ)から力ずく(ちからずく)で押し出そう(おしだそう)とした"],
    "wrong_answers": ["一緒に(いっしょに)お粥(おかゆ)を食べて(たべて)若返ろう(わかがえろう)とした", "大ムカデを(おおむかで)退治(たいじ)するために手伝う", "お経(おきょう)を体(からだ)に書き写す(かきうつす)手伝い(てつだい)をした"],
    "english": "On New Year's Eve, the 'God of Fortune' (Fuku no Kami) arrived with lively laughter. Saying 'I shall make this house wealthy from today!', the God of Fortune tried to push the God of Poverty out of the house by force. The God of Poverty held on desperately, but was about to lose due to his weak strength.",
    "japanese": "大晦日の夜、福の神が「この家を大金持ちにしてやる」と現れ、貧乏神を力尽くで家から追い出そうと押し合いを始めました。",
    "explanation": {
      "en": "The God of Fortune tried to push the God of Poverty out: '福の神(ふくのかみ)は貧乏神(びんぼうがみ)を家から(いえから)力ずく(ちからずく)で押し出そう(おしだそう)としました'.",
      "ja": "文章の中に「福の神は貧乏神を家から力ずくで押し出そうとしました」とあります。"
    }
  },
  {
    "id": "gr_n4_214",
    "type": "reading",
    "category": "graded_reader",
    "passage": "その様子(ようす)を見た夫婦(ふうふ)は、「長年(ながねん)一緒に(いっしょに)暮らした(くらした)貧乏神(びんぼうがみ)がいなくなるのは寂しい(さびしい)」と叫び(さけび)、なんと貧乏神(びんぼうがみ)の背中(せなか)を「がんばれ！負けるな(まけるな)！」と力いっぱい(ちからいっぱい)押して(おして)応援しました(おうえんしました)。これを見た福の神(ふくのかみ)は驚きました(おどろきました)。",
    "pronunciation": "その ようす を みた ふうふ は、ながねん いっしょ に くらした びんぼうがみ が いなくなる の は さびしい と さけび、なんと びんぼうがみ の せなか を がんばれ！まけるな！ と ちからいっぱい おして おうえん しました。これ を みた ふくのかみ は おどろきました。",
    "question": "押し合いをしている神様たちを見た夫婦は、どちらを応援しましたか。",
    "answers": ["長年(ながねん)一緒に(いっしょに)暮らした(くらした)「貧乏神(びんぼうがみ)」"],
    "wrong_answers": ["新しく(あたらしく)やってきた「福の神(ふくのかみ)」", "大江山(おおえやま)の鬼(おに)の「酒呑童子」", "五条の大橋(ごじょうのおおはし)の「弁慶」"],
    "english": "Cheering for their longtime companion, the couple cried, 'It would be lonely to lose the God of Poverty who lived with us for many years!', and pushed the God of Poverty's back with all their might, cheering 'Cheer up! Don't lose!'. The God of Fortune was astonished to see this.",
    "japanese": "格闘を見た夫婦は「長年連れ添った貧乏神が消えるのは悲しい」と、なんと貧乏神の背中を押して「負けるな！」と応援し、福の神は驚嘆しました。",
    "explanation": {
      "en": "Cheered for the God of Poverty: 'なんと貧乏神(びんぼうがみ)の背中(せなか)を...応援しました(おうえんしました)'.",
      "ja": "文章の中に「なんと貧乏神の背中を『がんばれ！負けるな！』と力いっぱい押して応援しました」とあります。"
    }
  },
  {
    "id": "gr_n4_215",
    "type": "reading",
    "category": "graded_reader",
    "passage": "夫婦の(ふうふの)無欲さ(むよくさ)と優しさ(やさしさ)に打たれた(うたれた)福の神(ふくのかみ)は、「こんな素晴らしい(すばらしい)家(いえ)なら、私も(わたしも)一緒に(いっしょに)住もう(すもう)」と言いました(いいました)。こうして、貧乏神(びんぼうがみ)と福の神(ふくのかみ)が仲良く(なかよく)同じ(おなじ)家(いえ)に住む(すむ)ことになり、夫婦(ふうふ)は貧しく(まずしく)もお金(おかね)に困らなく(こまらなく)なり、いつまでも幸せに(しあわせに)暮らしました。",
    "pronunciation": "ふうふ の むよくさ と やさしさ に うたれた ふくのかみ は、こんな すばらしい いえ なら、わたし も いっしょ に すもう と いいました。こうして、びんぼうがみ と ふくのかみ が なかよく おなじ いえ に すむ こと に なり、ふうふ は まずしく も おかね に こまらなく なり、いつ まで も しあわせ に くらしました。",
    "question": "福の神と貧乏神が同じ家に住むようになった結果、夫婦はどうなりましたか。",
    "answers": ["貧しく(まずしく)もお金(おかね)に一生(いっしょう)困らず(こまらず)幸せに(しあわせに)暮らした"],
    "wrong_answers": ["一瞬(いっしゅん)でお爺さん(おじいさん)になって海辺(うみべ)を彷徨った", "大ムカデに(おおむかで)襲われて(おそわれて)家を(いえを)壊されて(こわされて)しまった", "頭の(あたまの)鉢が(はちが)割れて(われて)金銀(きんぎん)や宝石(ほうせき)が全部消えた"],
    "english": "Touched by the couple's selflessness and kindness, the God of Fortune said, 'If it's such a wonderful house, I shall live here too.' Thus, the God of Poverty and the God of Fortune lived in harmony in the same house. The couple, though simple, never struggled with money and lived happily ever after.",
    "japanese": "欲のない優しい心に感銘を受けた福の神は、「私もこの家に住む」と提案し、二体の神が同居することになり、夫婦は一生お金に困らず幸福に過ごしました。",
    "explanation": {
      "en": "The two gods coexisted and the couple never lacked money: '夫婦(ふうふ)は貧しく(まずしく)もお金(おかね)に困らなく(こまらなく)なり、いつまでも幸せに(しあわせに)暮らしました'.",
      "ja": "文章の中に「夫婦は貧しくもお金に困らなくなり、いつまでも幸せに暮らしました」とあります。"
    }
  }
];

const story44 = [
  {
    "id": "gr_n4_216",
    "type": "reading",
    "category": "graded_reader",
    "passage": "むかし、京都(きょうと)のお寺(おてら)に、「一休(いっきゅう)さん」という非常に(ひじょうに)頭の良い(あたまのよい)賢い(かしこい)小僧(こぞう)が住んで(すんで)いました。彼はどんな難しい(むずかしい)問題(もんだい)や嫌がらせ(いやがらせ)でも、面白い(おもしろい)とんち（知恵(ちえ)）を使って(つかって)解決(かいけつ)することで有名(ゆうめい)でした。",
    "pronunciation": "むかし、きょうと の おてら に、いっきゅうさん という ひじょう に あたま の よい かしこい こぞう が すんでいました。かれ は どんな むずかしい もんだい や いやがらせ でも、おもしろい とんち を つかって かいけつ する こと で ゆうめい でした。",
    "question": "一休さんはお寺でどのような特徴を持つ子供として知られていましたか。",
    "answers": ["とんち（知恵(ちえ)）を使って(つかって)難しい(むずかしい)問題を(もんだいを)解決(かいけつ)する賢い(かしこい)小僧"],
    "wrong_answers": ["薙刀を(なぎなたを)振り回して(ふりまわして)千本目の(せんぼんめの)刀(かたな)を奪う(うばう)荒法師", "指の(ゆびの)先のように(さきのように)小さな(ちいさな)鉞を(まさかりを)担ぐ(かつぐ)子供", "毎日(まいにち)山で(やまで)木を(きを)切る(きる)とても親孝行な(おやこうこうな)樵"],
    "english": "Long ago, at a temple in Kyoto, lived a very smart and clever young acolyte named 'Ikkyu-san'. He was famous for solving any difficult problem or harassment using his amusing wit (tonchi).",
    "japanese": "昔、京都のお寺に一休さんという非常に頭が良い頓知で有名な小僧がおり、どんな難題も知恵を使って見事に解決していました。",
    "explanation": {
      "en": "Ikkyu-san solved problems with wit (tonchi): 'とんち（知恵(ちえ)）を使って(つかって)解決(かいけつ)することで有名(ゆうめい)でした'.",
      "ja": "文章の中に「面白いとんち（知恵）を使って解決することで有名でした」とあります。"
    }
  },
  {
    "id": "gr_n4_217",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある日(ひ)、意地悪な(いじわるな)将軍(しょうぐん)様(さま)が一休(いっきゅう)さんをお城(おしろ)に呼びました(よびました)。将軍(しょうぐん)様(さま)は「この屏風に(びょうぶに)描かれた(かかれた)虎(とら)が、夜になると(よるになると)絵から(えから)抜け出して(ぬけだして)暴れて(あばれて)困る(こまる)。今すぐ(いますぐ)この虎(とら)を捕まえて(つかまえて)みせよ」と無理な(むりな)要求(ようきゅう)をしました。",
    "pronunciation": "あるひ、いじわるな しょうぐんさま が いっきゅうさん を おしろ に よびました。しょうぐんさま は この びょうぶ に かかれた とら が、よる に なる と え から ぬけだして あばれて こまる。いますぐ この とら を つかまえて みせよ と むりな ようきゅう を しました。",
    "question": "将軍様は一休さんに、屏風に描かれた何を捕まえるよう要求しましたか。",
    "answers": ["絵(え)から抜け出して(ぬけだして)暴れる(あばれる)という「虎(とら)」"],
    "wrong_answers": ["山(やま)を七巻き(ななまき)半(はん)する巨大な(きょだいな)「大ムカデ」", "川(かわ)を泳いで(およいで)火(ひ)を吹く(ふく)巨大な(きょだいな)「大蛇」", "お椀の(おわんの)船(ふね)に乗って(のって)現れた(あらわれた)「一寸法師」"],
    "english": "One day, the mischievous Shogun called Ikkyu-san to the castle. The Shogun made an impossible demand: 'The tiger painted on this folding screen sneaks out at night and rampages, causing trouble. Bind this tiger immediately for me.'",
    "japanese": "ある日、将軍が一休さんを城へ招き、「この屏風絵の虎が夜な夜な抜け出して暴れるので、今すぐ縛り上げて見せよ」と無理難題を突きつけました。",
    "explanation": {
      "en": "The Shogun demanded him to catch the tiger on the screen: 'この屏風に(びょうぶに)描かれた(かかれた)虎(とら)...捕まえて(つかまえて)みせよ'.",
      "ja": "文章の中に「この屏風に描かれた虎が...今すぐこの虎を捕まえてみせよと無理な要求をしました」とあります。"
    }
  },
  {
    "id": "gr_n4_218",
    "type": "reading",
    "category": "graded_reader",
    "passage": "周りの(まわりの)大人(おとな)たちは「いくら一休(いっきゅう)さんでも、絵の中の(えのなかの)虎(とら)を捕まえる(つかまえる)ことなどできない」と彼が(かれが)困る(こまる)のを楽しみに(たのしみに)見ていました。しかし、一休(いっきゅう)さんは少し(すこし)も慌てず(あわてず)、「承知(しょうち)いたしました。すぐに捕まえます(つかまえます)ので、縄を(なわを)用意(ようい)してください」と答えました。",
    "pronunciation": "まわり の おとなたち は いくら いっきゅうさん でも、え の なか の とら を つかまえる こと など できない と かれ が こまる の を たのしみ に みていました。しかし、いっきゅうさん は すこし も あわてず、しょうち いたしました。すぐに つかまえます ので、なわ を ようい してください と こたえました。",
    "question": "無理難題を言われた一休さんは、慌てずに何を用意してほしいと頼みましたか。",
    "answers": ["虎(とら)を捕まえる(つかまえる)ための「縄(なわ)」"],
    "wrong_answers": ["鬼(おに)を眠らせる(ねむらせる)不思議な(ふしぎな)「神便鬼毒酒」", "絶対に(ぜったいに)開けてはならない(あけてはならない)「玉手箱」", "大ムカデを(おおむかで)退治(たいじ)する「強い弓」"],
    "english": "The adults around him thought, 'No matter how smart Ikkyu-san is, he cannot capture a tiger inside a painting,' and watched expectantly to see him fail. However, Ikkyu-san was not flustered at all and answered, 'Understood. I will bind him immediately, so please prepare a rope.'",
    "japanese": "周囲の大人たちは一休さんが困り果てるのを期待して見守りましたが、一休さんは冷静に「かしこまりました。すぐに捕まえますので縄を用意してください」と言いました。",
    "explanation": {
      "en": "Ikkyu-san asked for a rope: '「すぐに捕まえます(つかまえます)ので、縄を(なわを)用意(ようい)してください」'.",
      "ja": "文章の中に「すぐに捕まえますので、縄を用意してくださいと答えました」とあります。"
    }
  },
  {
    "id": "gr_n4_219",
    "type": "reading",
    "category": "graded_reader",
    "passage": "一休(いっきゅう)さんは縄を(なわを)持って(もって)屏風の(びょうぶの)前に(まえに)立ち(たち)、体を(からだを)低く(ひくく)して身構えました(みがまえました)。Locking eyes with the Shogun, 将軍(しょうぐん)様(さま)に向かって(むかって)大声で(おおごえで)言いました(いいました)。「さあ、将軍(しょうぐん)様(さま)！私が(わたしが)ここで縄を(なわを)持って(もって)待って(まって)います。早く(はやく)屏風の(びょうぶの)中から(なかから)虎を(とらを)追い出して(おいだして)ください！」",
    "pronunciation": "いっきゅうさん は なわ を もって びょうぶ の まえ に たち、からだ を ひくく して みがまえました。そして、しょうぐんさま に むかって おおごえ で いいました。さあ、しょうぐんさま！わたし が ここ で なわ を もって まっています。はやく びょうぶ の なか から とら を おいだしてください！",
    "question": "一休さんは屏風の前に立ち、将軍様に何をしてほしいと大声で叫びましたか。",
    "answers": ["「早く(はやく)屏風(びょうぶ)の中から(なかから)虎を(とらを)追い出して(おいだして)ほしい」ということ"],
    "wrong_answers": ["「早く(はやく)お酒の(おさけの)美味しい(おいしい)滝を(たきを)教えて(おしえて)ほしい」ということ", "「絶対に(ぜったいに)開けてはならない(あけてはならない)箱を(はこを)持ってきて(もってきて)ほしい」ということ", "「大ムカデを(おおむかで)退治(たいじ)するために唾を(つばを)吐いて(はいて)ほしい」ということ"],
    "english": "Taking the rope, Ikkyu-san stood in front of the screen, lowering his posture in stance. He then shouted toward the Shogun, 'Now, my Lord! I am waiting here with the rope. Quickly, drive the tiger out of the screen for me!'",
    "japanese": "一休さんは縄を構え、将軍へ「さあ将軍様！私はここで待ち構えておりますので、早く屏風の中から虎を追い出してください！」と大声で迫りました。",
    "explanation": {
      "en": "He asked the Shogun to drive the tiger out of the screen: '早く(はやく)屏風の(びょうぶの)中から(なかから)虎を(とらを)追い出して(おいだして)ください！'.",
      "ja": "文章の中に「早く屏風の中から虎を追い出してください！と大声で言いました」とあります。"
    }
  },
  {
    "id": "gr_n4_220",
    "type": "reading",
    "category": "graded_reader",
    "passage": "将軍(しょうぐん)様(さま)は「絵の中の(えのなかの)虎を(とらを)追い出せる(おいだせる)わけがないだろう」と言いました(いいました)。すると一休(いっきゅう)さんはニコッと笑って(わらって)「その通り(とおり)です。追い出せない(おいだせない)なら、暴れる(あばれる)こともありませんね」と答えました。将軍(しょうぐん)様(さま)は一本(いっぽん)取られて(とられて)大笑い(おおわらい)し、一休(いっきゅう)さんの賢さ(かしこさ)を大いに(おおいに)褒め称えました(ほめたたえました)。",
    "pronunciation": "しょうぐんさま は え の なか の とら を おいだせる わけ が ない だろう と いいました。すると いっきゅうさん は にこっ と わらって そのとおり です。いだせない なら、あばれる こと も ありません ね と こたえました。しょうぐんさま は いっぽん とられて おおわらい し、いっきゅうさん の かしこさ を おおいに ほめたたえました。",
    "question": "一休さんのとんちの答えを聞いた将軍様はどうしましたか。",
    "answers": ["一本(いっぽん)取られた(とられた)と大笑い(おおわらい)し、一休(いっきゅう)さんを褒め称えた(ほめたたえた)"],
    "wrong_answers": ["怒って(おこって)一休(いっきゅう)さんを大江山(おおえやま)へ追放(ついほう)した", "お経(おきょう)を一休(いっきゅう)さんの体(からだ)に書き写させた", "美しい(うつくしい)鶴(つる)に変身(へんしん)して空(そら)へ逃げた"],
    "english": "The Shogun said, 'There is no way anyone can drive a tiger out of a painting.' Then Ikkyu-san smiled and replied, 'Exactly. If it cannot be driven out, it cannot rampage, can it?' The Shogun, thoroughly bested, laughed out loud and highly praised Ikkyu-san's cleverness.",
    "japanese": "将軍が「絵の虎を追い出せるわけがない」と答えると、一休さんは「その通りです。出せないなら暴れもしませんね」と返し、将軍は感服して大笑いし、彼を称賛しました。",
    "explanation": {
      "en": "The Shogun laughed and praised him: '将軍(しょうぐん)様(さま)は一本(いっぽん)取られて(とられて)大笑い(おおわらい)し、一休(いっきゅう)さんの賢さ(かしこさ)を大いに(おおいに)褒め称えました(ほめたたえました)'.",
      "ja": "文章の中に「将軍様は一本取られて大笑いし、一休さんの賢さを大いに褒め称えました」とあります。"
    }
  }
];

const story45 = [
  {
    "id": "gr_n4_221",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある朝(あさ)、極楽(ごくらく)の蓮池(はすいけ)のふちを歩いて(あるいて)いたお釈迦様(おしゃかさま)は、池の(いけの)底(そこ)にある暗い(くらい)「地獄(じごく)」を覗き込みました(のぞきこみました)。そこでは、悪事(あくじ)ばかり働いて(はたらいて)地獄(じごく)に落ちた(おちた)大泥棒の(おおどろぼうの)カンダタという男(おとこ)が、他の(ほかの)罪人たちと(ざいにんたちと)一緒に(いっしょに)苦しんで(くるしんで)いました。",
    "pronunciation": "ある あさ、ごくらく の はすいけ の ふち を あるいていた おしゃかさま は、いけ の そこ に ある くらい じごく を のぞきこみました。そこ では、あくじ ばかり はたらいて じごく に おちた おおどろぼう の かんだた という おとこ が、ほか の ざいにんたち と いっしょ に くるしんでいました。",
    "question": "極楽のお釈迦様が蓮池の底を覗いたとき、地獄で苦しんでいた大泥棒の名前は何ですか。",
    "answers": ["カンダタ"],
    "wrong_answers": ["一休(いっきゅう)さん", "源左衛門(げんざえもん)", "俵藤太(たわらのとうた)"],
    "english": "One morning, the Buddha, who was walking along the edge of the lotus pond of Paradise, peeked down into the dark 'Hell' at the bottom of the pond. There, a man named Kandata, a notorious thief who had fallen into Hell after committing only evil deeds, was suffering alongside other sinners.",
    "japanese": "ある朝、極楽の蓮池を歩いていたお釈迦様が地獄を覗くと、生前悪事ばかり働いて地獄に落ちた大泥棒のカンダタという男が苦しんでいました。",
    "explanation": {
      "en": "The thief's name was Kandata: '大泥棒の(おおどろぼうの)カンダタという男(おとこ)'.",
      "ja": "文章の中に「大泥棒のカンダタという男が、他の罪人たちと一緒に苦しんでいました」とあります。"
    }
  },
  {
    "id": "gr_n4_222",
    "type": "reading",
    "category": "graded_reader",
    "passage": "お釈迦様(おしゃかさま)は、カンダタが一生(いっしょう)の中で(なかで)一度(いちど)だけ、森で(もりで)小さな(ちいさな)「蜘蛛(くも)」を踏み潰さず(ふみつぶさず)に助けて(たすけて)あげた善い行い(よいおこない)を思い出しました(おもいだしました)。お釈迦様(おしゃかさま)は彼を(かれを)地獄から(じごくから)救い出して(すくいだして)あげようと考え(かんがえ)、極楽の(ごくらくの)美しい(うつくしい)蜘蛛の糸(くものいと)を一本(いっぽん)、地獄の(じごくの)底へ(そこへ)するすると下ろしました。",
    "pronunciation": "おしゃかさま は、かんだた が いっしょう の なか で いちど だけ、もり で ちいさな くも を ふみつぶさずに たすけて あげた よい おこない を おもいだしました。おしゃかさま は かれ を じごく から すくいだして あげよう と かんがえ、ごくらく の うつくしい くものいと を いっぽん、じごく の そこ へ するすると おろしました。",
    "question": "お釈迦様はカンダタが過去に一度だけ行ったどのような善い行いを思い出しましたか。",
    "answers": ["森(もり)で小さな(ちいさな)蜘蛛(くも)を踏み潰さず(ふみつぶさず)に助けた(たすけた)こと"],
    "wrong_answers": ["お正月(おしょうがつ)に貧乏神(びんぼうがみ)のために温かい(あたたかい)お粥(おかゆ)を用意したこと", "大切に(たいせつに)していた「梅(うめ)」「松(まつ)」「桜(さくら)」の鉢の木(はちのき)を燃やしたこと", "川を(かわを)渡れない(わたれない)動物の(どうぶつの)ために巨木を(きょぼくを)抜いて(ぬいて)橋を(はしを)作ったこと"],
    "english": "The Buddha recalled the single good deed Kandata had performed in his life: saving a tiny 'spider' in the forest instead of stepping on it. Thinking to rescue him from Hell, the Buddha lowered a single thread of Paradise's beautiful spider's web, sliding it down into the depths of Hell.",
    "japanese": "お釈迦様は、カンダタが生前一度だけ蜘蛛を踏まずに助けた善行を思い出し、救い出してやろうと一本の極楽の蜘蛛の糸を暗い地獄の底へと下ろしました。",
    "explanation": {
      "en": "He saved a spider in the forest: '森で(もりで)小さな(ちいさな)「蜘蛛(くも)」を踏み潰さず(ふみつぶさず)に助けて(たすけて)あげた善い行い(よいおこない)'.",
      "ja": "文章の中に「森で小さな『蜘蛛』を踏み潰さずに助けてあげた善い行いを思い出しました」とあります。"
    }
  },
  {
    "id": "gr_n4_223",
    "type": "reading",
    "category": "graded_reader",
    "passage": "暗闇の(くらやみの)中で(なかで)上から(うえから)光る(ひかる)一本の(いっぽんの)蜘蛛の糸(くものいと)を見つけたカンダタは、「これで極楽へ(ごくらくへ)行ける(いける)！」と大喜び(おおよろこび)しました。彼は糸(いと)を両手で(りょうてで)しっかりと掴み(つかみ)、一生懸命(いっしょうけんめい)に上へ上へと(うえへうえへと)登り始めました(のぼりはじめました)。",
    "pronunciation": "くらやみ の なか で うえ から ひかる いっぽん の くものいと を みつけた かんだた は、これ で ごくらく へ いける と おおよろこび しました。かれ は いと を りょうて で しっかり と つかみ、いっしょうけんめい に うえ へ うえ へ と のぼりはじめました。",
    "question": "地獄の底で蜘蛛の糸を見つけたカンダタはどうしましたか。",
    "answers": ["糸(いと)をしっかり掴んで(つかんで)一生懸命(いっしょうけんめい)上(うえ)へ登り(のぼり)始めた"],
    "wrong_answers": ["糸(いと)を引っ張って(ひっぱって)千切って(ちぎって)しまい泣き崩れた", "糸(いと)に巻きついて(まきついて)火(ひ)を吹き(ふき)ながら川(かわ)を泳いだ", "糸(いと)を針(はり)に通して(とおして)蟻の(ありの)腰に(こしに)結んだ"],
    "english": "Finding the single shining spider's thread coming from above in the darkness, Kandata rejoiced greatly, thinking 'With this, I can go to Paradise!'. Grabbing the thread firmly with both hands, he began to climb up and up with all his might.",
    "japanese": "暗闇で頭上から光る糸を見つけたカンダタは「極楽へ行ける」と喜び、糸を両手で掴んで上へ上へと必死に登り始めました。",
    "explanation": {
      "en": "He grabbed the thread and climbed up: '糸(いと)を両手で(りょうてで)しっかりと掴み(つかみ)、一生懸命(いっしょうけんめい)に上へ上へと(うえへうえへと)登り始めました(のぼりはじめました)'.",
      "ja": "文章の中に「彼は糸を両手でしっかりと掴み、一生懸命に上へ上へと登り始めました」とあります。"
    }
  },
  {
    "id": "gr_n4_224",
    "type": "reading",
    "category": "graded_reader",
    "passage": "途中で(とちゅうで)ふと下を(したを)見下ろすと(みおろすと)、自分の(じぶんの)後ろ(うしろ)から何百人(なんびゃくにん)、何千人(なんぜんにん)もの地獄の(じごくの)罪人たちが(ざいにんたちが)アリの行列(ぎょうれつ)のように必死に(ひっしに)蜘蛛の糸(くものいと)を登って(のぼって)きているのが見えました。カンダタは「この細い(ほそい)糸(いと)では切れて(きれて)しまう」と恐ろしく(おろしく)なりました。",
    "pronunciation": "とちゅう で ふと した を みおろす と、じぶん の うしろ から なんびゃくにん、なんぜんにん の じごく の ざいにんたち が あり の ぎょうれつ の ように ひっし に くものいと を のぼってきている の が みえました。かんだた は この ほそい いと では きれて しまう と おそろしく なりました。",
    "question": "カンダタが途中で下を見下ろしたとき、何が見えましたか。",
    "answers": ["何千人(なんぜんにん)もの他の(ほかの)罪人たち(ざいにんたち)が必死に(ひっしに)糸(いと)を登って(のぼって)くる姿(すがた)"],
    "wrong_answers": ["大蛇(おろち)が八つの(やつの)頭(あたま)でお酒(さけ)をゴクゴク飲んでいる(のんでいる)姿", "一寸法師が(いっすんぼうしが)お椀の(おわんの)船に(ふねに)乗って(のって)川を(かわを)漕いでいる(こいでいる)姿", "羅生門の(らしょうもんの)鬼が(おにが)屋根を(やねを)突き破って(つきやぶって)飛び去る(とびさる)姿"],
    "english": "Glancing down along the way, he saw that hundreds, thousands of other sinners of Hell were desperately climbing up the spider's thread behind him like a column of ants. Kandata grew terrified, thinking 'This thin thread will snap under our weight!'",
    "japanese": "途中で下を見下ろすと、自分の後ろから数千人もの罪人たちが蟻の行列のように糸を登ってきており、カンダタは「糸が切れてしまう」と恐怖しました。",
    "explanation": {
      "en": "He saw thousands of other sinners climbing: '何百人(なんびゃくにん)、何千人(なんぜんにん)もの地獄の(じごくの)罪人たちが(ざいにんたちが)...登って(のぼって)きている'.",
      "ja": "文章の中に「何百人、何千人もの地獄の罪人たちがアリの行列のように必死に蜘蛛の糸を登ってきている」とあります。"
    }
  },
  {
    "id": "gr_n4_225",
    "type": "reading",
    "category": "graded_reader",
    "passage": "カンダタは「こら、罪人たち(ざいにんたち)！この蜘蛛の糸(くものいと)は俺のものだ(おれのものだ)！降りろ(おりろ)！」と大声で(おおごえで)怒鳴りつけました(どなりつけました)。その瞬間(しゅんかん)、糸(いと)がカンダタのいる場所(ばしょ)からブツリと切れ(きれ)、彼は悲鳴を(ひめいを)上げながら(あげながら)再び(ふたたび)真っ逆さまに(まっさかさまに)地獄の(じごくの)底へ(そこへ)落ちて(おちて)しまいました。お釈迦様(おしゃかさま)はカンダタの自分勝手な(じぶんかってな)心を(こころを)悲しみ(かなしみ)、極楽の(ごくらくの)蓮池(はすいけ)から立ち去りました(たちさりました)。",
    "pronunciation": "かんだた は こら、ざいにんたち！この くものいと は おれ の もの だ！おりろ と おおごえ で どなりつけました。その しゅんかん、いと が かんだた の いる ばしょ から ぶつり と きれ、かれ は ひめい を あげながら ふたたび まっさかさま に じじく の そこ へ おちてしまいました。おしゃかさま は かんだた の じぶんかってな こころ を かなしみ、ごくらく の はすいけ から たちさりました。",
    "question": "カンダタが「俺のものだ！」と怒鳴りつけた瞬間、蜘蛛の糸はどうなりましたか。",
    "answers": ["カンダタのいる場所(ばしょ)からブツリと切れて(きれて)しまった"],
    "wrong_answers": ["糸(いと)がピカピカ光る(ひかる)美しい(うつくしい)十握剣(とつかのつるぎ)に変わった", "糸(いと)が太く(ふとく)頑丈な(がんじょうな)橋(はし)になって(なって)全員(ぜんいん)が救われた", "糸(いと)が美味しい(おいしい)お酒の(おさけの)滝に(たきに)変わって(かわって)流れ落ちた"],
    "english": "Kandata screamed out, 'Hey, you sinners! This spider's thread is mine! Get off!'. At that very moment, the thread snapped with a click right where Kandata was, and he fell headfirst back into the depths of Hell, screaming. The Buddha was saddened by Kandata's selfish heart and walked away from the lotus pond of Paradise.",
    "japanese": "カンダタが「この糸は俺のものだ！降りろ！」と怒鳴り散らした瞬間、糸は彼の頭上でぷつりと切れ、カンダタは再び地獄の底へと真っ逆さまに落ちていきました。",
    "explanation": {
      "en": "The thread snapped when he shouted: '糸(いと)がカンダタのいる場所(ばしょ)からブツリと切れ(きれ)'.",
      "ja": "文章の中に「糸がカンダタのいる場所からブツリと切れ、彼は悲鳴を上げながら再び真っ逆さまに地獄の底へ落ちてしまいました」とあります。"
    }
  }
];

cache.n4['41'] = story41;
cache.n4['42'] = story42;
cache.n4['43'] = story43;
cache.n4['44'] = story44;
cache.n4['45'] = story45;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log("Successfully appended stories 41 to 45 for N4 to cache!");
