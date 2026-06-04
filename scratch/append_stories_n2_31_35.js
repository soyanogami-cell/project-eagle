import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

const story31 = [
  {
    "id": "gr_n2_151",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『風立ちぬ(かぜたちぬ)』は、昭和時代(しょうわじだい)に堀辰雄(ほりたつお)によって書かれた(かかれた)、生(せい)と死(し)、そして美しい(うつくしい)愛の(あいの)極限状態を(きょくげんじょうたいお)描いた(えがいた)日本近代散文(にほんきんだいさんぶん)の傑作(けっさく)である。物語の(ものがたりの)冒頭(ぼとう)、「風立ちぬ(かぜたちぬ)、いざ生きめやも(いきめやも)」という詩の一節が(しいのいっせつが)提示(ていじ)される。これは「風が(かぜが)吹いた(ふいた)、さあ生きよう(いきよう)としなければならない」という意味であり、全編を(ぜんぺんお)貫く(つらぬく)強い(つよい)生への(せいへの)意志を(いしお)象徴している(しょうちょうしている)。",
    "pronunciation": "かぜたちぬ は、しょうわじだい に ほりたつお によって かかれた、せい と し、そして うつくしい あい の きょくげんじょうたい を えがいた にほんきんだいさんぶん の けっさく である。ものがたり の ぼとう、かぜたちぬ いざいきめやも と いう しいのいっせつ が ていじ される。",
    "question": "物語の冒頭で提示される、全編のテーマとなる有名な詩の一節と、その意味は何ですか。",
    "answers": ["「風立ちぬ(かぜたちぬ)、いざ生きめやも(いきめやも)」で、「風が吹いた、さあ生きようとしなければならない」という意味"],
    "wrong_answers": ["「女(おんな)なんぞに生まれは(うまれは)しませんよ」で、「女性として生まれた過酷な運命を呪う」という意味", "「金閣寺は(きんかくじは)美しい(うつくしい)」で、「絶対的な美の呪縛から逃れるために放火する」という意味", "「美(び)とは人間の(にんげんの)認識(にんしき)である」で、「世界を変えるのは美の存在ではなく主観である」という意味"],
    "english": "'The Wind Has Risen' (Kaze Tachi nu) is a masterpiece of modern Japanese prose written by Tatsuo Hori during the Showa period, depicting the extreme state of life, death, and beautiful love. At the beginning of the story, a line of poetry, 'The wind has risen, we must try to live!' is presented. This symbolizes the strong will to live that runs through the entire book.",
    "japanese": "堀辰雄の代表作『風立ちぬ』は、ポール・ヴァレリーの詩の一節をモチーフに、重い結核を病む婚約者・節子（後に菜穂子）と「私」の、高原のサナトリウムにおける生と死を見つめた魂の交感を綴った自伝的小説です。",
    "explanation": {
      "en": "The famous opening line is 'The wind has risen, we must try to live': '「風立ちぬ(かぜたちぬ)、いざ生きめやも(いきめやも)」...「風が(かぜが)吹いた(ふいた)、さあ生きよう(いきよう)としなければならない」...'.",
      "ja": "文章の中に「物語の冒頭、『風立ちぬ、いざ生きめやも』という詩の一節が提示される。これは『風が吹いた、さあ生きようとしなければならない』という意味であり」とあります。"
    }
  },
  {
    "id": "gr_n2_152",
    "type": "reading",
    "category": "graded_reader",
    "passage": "主人公の(しゅじんこうの)「私(わたし)」と、婚約者である(こんやくしゃである)美しい(うつくしい)節子(せつこ)は、お互いに(おたがいに)深く(ふかく)愛し合って(あいあって)いた。しかし、節子(せつこ)は当時(とうじ)の「死病(しびょう)」であった重い(おもい)肺結核に(はいけっかくに)冒されて(おかされて)しまう。彼女の(かのじょの)病気は(びょうきは)次第に(しだいに)悪化(あっか)していったが、「私(わたし)」は彼女と(かのじょと)共に(ともに)生きる(いきる)ことを誓い(ちかい)、八ヶ岳の(やつがたけの)美しい(うつくしい)高原に(こうげんに)あるサナトリウム(さなとりうむ)（長期(ちょうき)の療養所(りょうようじょ)）へと二人で(ふたりで)向かう(むかう)のだった。",
    "pronunciation": "しゅじんこう の わたし と、こんやくしゃ である うつくしい せつこ は、おたがい に ふかく あいしあっていた。しかし、せつこ は とうじ の しびょう であった おもい はいけっかく に おかされてしまう。",
    "question": "婚約者の節子が重い病気を患ったとき、「私」は彼女と共に生きるためにどこへ向かいましたか。",
    "answers": ["八ヶ岳(やつがたけ)の美しい高原にある「サナトリウム」（長期療養所）"],
    "wrong_answers": ["『不如帰(ほととぎす)』の(の)ように(ように)「厳しい義母のいる川島家の実家」", "『たけくらべ』の(の)ように(ように)「大人の残酷な世界が待っている吉原の遊廓」", "『山月記(さんげつき)』の(の)ように(ように)「飢えた虎になって彷徨うための中国の深い山奥」"],
    "english": "The protagonist, 'I,' and his beautiful fiancée, Setsuko, were deeply in love. However, Setsuko was afflicted with severe pulmonary tuberculosis, an incurable deadly disease of that era. Although her illness gradually worsened, 'I' swore to live together with her, and the two headed for a sanatorium (a long-term medical treatment facility) located on the beautiful highlands of Mount Yatsugatake.",
    "japanese": "婚約者の節子が不治の病である結核を発症したため、二人は病気と闘いながら最後の生を美しく燃焼させるため、八ヶ岳の高原療養所に入所します。",
    "explanation": {
      "en": "They headed for a sanatorium on the highlands of Mount Yatsugatake: '八ヶ岳の(やつがたけの)美しい(うつくしい)高原に(こうげんに)あるサナトリウム(さなとりうむ)...へと二人で(ふたりで)向かう(むかう)...'.",
      "ja": "文章の中に「彼女の病気は次第に悪化していったが、『私』は彼女と共に生きることを誓い、八ヶ岳の美しい高原にあるサナトリウム（長期の療養所）へと二人で向かうのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_153",
    "type": "reading",
    "category": "graded_reader",
    "passage": "高原の(こうげんの)サナトリウム(さなとりうむ)での日々は(ひびは)、死の(しの)影が(かげが)常に(つねに)寄り添う(よりそう)静かな(しずかな)時間だった。「私(わたし)」は病床の(びょうしょうの)節子(せつこ)に付き添い(つきそい)、彼女を(かのじょお)優しく(やさしく)看病(かんぼう)しながら、小説を(しょうせつお)執筆する(しっぴつする)。窓の(まどの)外に(そとに)広がる(ひろがる)美しい(うつくしい)白樺の(しらかばの)林や(はやしや)、吹き抜ける(ふきぬける)高原の(こうげんの)冷たい(つめたい)風が(かぜが)、二人の(ふたりの)悲しくも(かなしくも)透き通った(すきとおった)愛を(あいお)静かに(しずかに)包み込んで(つつみこんで)いるようであった。",
    "pronunciation": "こうげん の さなとりうむ での ひび は、し の かげ が つねに よりそう しずかな じかん だった。わたし は びょうしょう の せつこ に つきそい、かのじょ を やさしく かんぼう しながら、しょうせつ を しっぴつ する。",
    "question": "サナトリウムで節子を優しく看病する「私」の周囲には、どのような自然の風景が広がっていましたか。",
    "answers": ["窓の外に(そとに)広がる美しい白樺の(しらかばの)林と、吹き抜ける冷たい風"],
    "wrong_answers": ["『武蔵野(むさしの)』の(の)ように(ように)「無数の落葉が雨のように音を立てて降り積もる雑木林」", "『蜜柑(みかん)』の(の)ように(ように)「暗いトンネルを抜けた瞬間に広がるまばゆい日光と黄金色の蜜柑」", "『不如帰(ほととぎす)』の(の)ように(ように)「激しい冬の波が打ち寄せる逗子の冷たい海岸」"],
    "english": "The days at the mountain sanatorium were quiet times with the shadow of death always hovering close. 'I' stayed by the sick Setsuko's side, writing a novel while nursing her gently. The beautiful white birch forest spreading outside the window and the cold highland wind blowing through seemed to quietly wrap the sad yet transparent love of the two.",
    "japanese": "死の影に脅かされつつも、澄み切った高原の気候と白樺林という詩的な自然の中で、二人は残された時間に感謝するように穏やかに暮らします。",
    "explanation": {
      "en": "A beautiful white birch forest and cold wind surrounded the sanatorium: '窓の(まどの)外に(そとに)広がる(ひろがる)美しい(うつくしい)白樺の(しらかばの)林や(はやしや)、吹き抜ける(ふきぬける)高原の(こうげんの)冷たい(つめたい)風(かぜ)...'.",
      "ja": "文章の中に「窓の外に広がる美しい白樺の林や、吹き抜ける高原の冷たい風が、二人の悲しくも透き通った愛を静かに包み込んでいるようであった」とあります。"
    }
  },
  {
    "id": "gr_n2_154",
    "type": "reading",
    "category": "graded_reader",
    "passage": "節子(せつこ)は、自分の(じぶんの)命が(いのちが)長く(ながく)ないことを静かに(しずかに)悟って(さとって)いたが、不安や(ふあんや)恐怖を(きょうふお)表に出さず(おもてにださず)、常に(つねに)「私(わたし)」に対して(たいして)美しい(うつくしい)微笑みを(ほほえみを)見せ続けた(みせつづけた)。彼女の(かのじょの)その気高さと(けだかさと)優しさが(やさしさが)、「私(わたし)」をどれほど救った(すくった)か分からない(わからない)。死に(しに)向かう(むかう)者と(ものと)、それを見送る(みおくる)者との(ものとの)間に(あいだに)流れる(ながれる)純粋な(じゅんすいな)愛は(あいは)、この地上で(ちじょうで)最も(もっとも)神聖な(しんせいな)光景(こうけい)として描かれている(えがかれている)。",
    "pronunciation": "せつこ は、じぶん の いのち が ながくない こと を しずかに さとっていた が、ふあん や きょうふ を おもて に ださず、つねに わたし に たいして うつくしい ほほえみ を みせつづけた。",
    "question": "自分の命が短いと悟った節子は、「私」に対してどのような態度をとり続けましたか。",
    "answers": ["不安(ふあん)や恐怖(きょうふ)を表に出さず、常に美しい微笑み(ほほえみ)を見せ続けた"],
    "wrong_answers": ["『不如帰(ほととぎす)』の(の)ように(ように)「ああ、つらい、つらい。もう女には生まれまいと毎日泣き叫んだ」", "『山月記(さんげつき)』の(の)ように(ように)「己の尊大な自尊心のために、夜になると凶暴な虎に変身した」", "『友情(ゆうじょう)』の(の)ように(ように)「『私』を裏切ってパリにいる別の大工と結婚する手紙を書いた」"],
    "english": "Setsuko quietly understood that her life was not long, but without showing anxiety or fear, she constantly showed 'I' her beautiful smile. How much her nobility and kindness saved 'I' is immeasurable. The pure love flowing between the person heading toward death and the one seeing her off is portrayed as the most sacred sight on this earth.",
    "japanese": "死を目前にしつつも決して取り乱さず、「私」のために微笑み続ける節子の気高さは、過酷な宿命を超える人間の精神の美しさを示します。",
    "explanation": {
      "en": "She never showed fear and kept smiling: '節子(せつこ)は...不安や(ふあんや)恐怖を(きょうふお)表に出さず(おもてにださず)、常に(つねに)「私(わたし)」に対して(たいして)美しい(うつくしい)微笑みを(ほほえみを)見せ続けた(みせつづけた)...'.",
      "ja": "文章の中に「節子は、自分の命が長くないことを静かに悟っていたが、不安や恐怖を表に出さず、常に『私』に対して美しい微笑みを見せ続けた」とあります。"
    }
  },
  {
    "id": "gr_n2_155",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ついに節子(せつこ)は永遠の(えいえんの)眠りに(ねむりに)つく。しかし、「私(わたし)」は深い(ふかい)悲しみ(かなしみ)のなかでも決して(けっして)絶望(ぜつぼう)しなかった。彼女との(かのじょとの)美しい(うつくしい)思い出(おもいで)と、かつて高原の(こうげんの)サナトリウム(さなとりうむ)で共に(ともに)戦い(たたかい)生きた(いきた)という事実が(じじつが)、彼の(かれの)心に(こころに)永遠の(えいえんの)光(ひかり)を与えて(あたえて)いるからである。死(し)を超えて(こえて)生き続ける(いきつづける)愛の(あいの)形を描く(えがく)本作は(ほんさくは)、美しく(うつくしく)清らかな(きよらかな)文体(ぶんたい)とともに、今も多くの(おおくの)人々に(ひとびとに)愛されている(あいされている)。",
    "pronunciation": "ついに せつこ は えいえん の ねむり に つく。しかし、わたし は ふかい かなしみ の なか でも けっして ぜつぼう しなかった。かのじょ との うつくしい おもいで と、かつて こうげん の さなとりうむ で ともに たたかい いきた という じじつ が...",
    "question": "節子の死後、「私」が深い悲しみの中でも決して絶望しなかったのはなぜですか。",
    "answers": ["節子との(せつことの)美しい思い出(おもいで)と、高原で共に(ともに)生きた事実(じじつ)が永遠の光(ひかり)をくれたから"],
    "wrong_answers": ["『それから』の(の)ように(ように)「炎天下の東京へ飛び出して、自分の本当の労働を見つけたから」", "『金閣寺(きんかくじ)』の(の)ように(ように)「ついに邪魔な節子がいなくなり、心おきなく金閣を放火できるから」", "『走れメロス(はしれめろす)』の(の)ように(ように)「セリヌンティウスとの約束を果たし、王様が改心して仲間になってくれたから」"],
    "english": "Eventually, Setsuko falls into an eternal sleep. However, even in deep sorrow, 'I' never despaired. This was because the beautiful memories with her and the fact that they fought and lived together at the highland sanatorium bestowed an eternal light upon his heart. Depicting a form of love that continues to live beyond death, this work remains loved by many today for its beautiful and pure prose.",
    "japanese": "節子の死を見届けた後も、「私」は絶望に屈せず、彼女と生を共有した思い出を胸に「いざ生きめやも」と誓い直し、前へと歩み続けます。",
    "explanation": {
      "en": "His memories and the fact they lived together gave him eternal light: '彼女との(かのじょとの)美しい(うつくしい)思い出(おもいで)と、かつて高原の(こうげんの)サナトリウム(さなとりうむ)で共に(ともに)戦い(たたかい)生きた(いきた)という事実が(じじつが)、彼の(かれの)心に(こころに)永遠の(えいえんの)光(ひかり)を与えて(あたえて)いる...'.",
      "ja": "文章の中に「彼女との美しい思い出と、かつて高原のサナトリウムで共に戦い生きたという事実が、彼の心に永遠の光を与えているからである」とあります。"
    }
  }
];

const story32 = [
  {
    "id": "gr_n2_156",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『山月記(さんげつき)』は、昭和時代(しょうわじだい)に中島敦(なかじまあつし)によって書かれた(かかれた)、人間の(にんげんの)傲慢さ(ごうまんさ)と弱さ(よわさ)がもたらす(もたらす)悲劇を(ひげきお)描いた(えがいた)短編小説(たんぺんしょうせつ)の不朽の名作(ふきゅうのめいさく)である。中国の(ちゅうごくの)唐の(とうの)時代(じだい)、若くして(わかくして)秀才(しゅうさい)と謳われた(うたわれた)李徴(りちょう)は、プライド(ぷらいど)が極めて(きわめて)高く(たかく)、役人の(やくにんの)仕事に(しごとに)満足(まんぞく)できずに(できずに)詩人(しじん)として名を(なを)残そう(のこそう)とした。しかし、詩人(しじん)としても成功(せいこう)できず、貧しさと(まずしさと)焦りの(あせりの)なかで徐々に(じょじょに)精神を(せいしんお)狂わせて(くるわせて)いくのだった。",
    "pronunciation": "さんげつき は、しょうわじだい に なかじまあつし によって かかれた、にんげん の ごうまんさ と よわさ が もたらす ひげき を えがいた たんぺんしょうせつ の ふきゅう の めいさく である。ちゅうごく の とう の じだい、わかくして しゅうさい と うたわれた りちょう は...",
    "question": "『山月記』の主人公である李徴は、どのような性格で、何を成し遂げようとしましたか。",
    "answers": ["プライドが極めて(きわめて)高く(たかく)、役人を辞めて詩人(しじん)として名を残そうとした"],
    "wrong_answers": ["『走れメロス(はしれめろす)』の(の)ように(ように)「素朴な牧人で、妹の結婚式を三日間で成功させようとした」", "『不如帰(ほととぎす)』の(の)ように(ように)「海軍少尉で、結核の妻である浪子と幸せな新婚生活を守ろうとした」", "『たけくらべ』の(の)ように(ように)「吉原遊廓の近くの子供で、お寺の息子として仏教の修行に励もうとした」"],
    "english": "'Tiger Poet' (Sangetsuki) is an immortal masterpiece of short fiction written by Atsushi Nakajima during the Showa period, portraying the tragedy brought by human arrogance and weakness. In the Tang dynasty of China, Li Zhao, lauded as a prodigy in his youth, was extremely proud, dissatisfied with his job as a government official, and sought to leave his name as a poet. However, failing to succeed as a poet, he gradually lost his mind amidst poverty and impatience.",
    "japanese": "中島敦の不朽の傑作『山月記』は、中国の伝奇小説『人虎伝』を基に、過剰な自尊心ゆえに詩人になり損ね、やがて本物の「虎」に変身してしまった男・李徴の悲哀と告白を描きます。",
    "explanation": {
      "en": "Li Zhao was extremely proud and attempted to become a poet: '李徴(りちょう)は、プライド(ぷらいど)が極めて(きわめて)高く(たかく)...詩人(しじん)として名を(なを)残そう(のこそう)とした...'.",
      "ja": "文章の中に「李徴は、プライドが極めて高く、役人の仕事に満足できずに詩人として名を残そうとした」とあります。"
    }
  },
  {
    "id": "gr_n2_157",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある夜(あるよ)、ついに狂気が(きょうきが)極まった(きわまった)李徴(りちょう)は、叫び声を(さけびごえお)上げて(あげて)闇の中へ(やみのなかへ)と走り去り(はしりさり)、行方不明に(ゆくえふめいに)なってしまう。それから一年後(いちねんご)、李徴の(りちょうの)数少ない(かずすくない)親友(しんゆう)であり、誠実な(せいじつな)役人(やくにん)となった袁嵚(えんさん)が、任務の(にんむの)途中に(とちゅうに)猛獣が(もうじゅうが)出るという山道(やまみち)を通る(とおる)。すると突然(とつぜん)、草むらから(くさむらから)一匹の(いっぴきの)巨大な(きょだいな)虎が(とらが)袁嵚(えんさん)の前に(まえに)躍り出た(おどりでた)が、その虎は(とらは)袁嵚の(えんさんの)顔を(かおお)見て(みて)涙を(なみだお)流し(ながし)、草むらに(くさむらに)隠れて(かくれて)人間の(にんげんの)声(こえ)で語りかけてきた(かたりかけてきた)のである。",
    "pronunciation": "あるよ、ついに きょうき が きわまった りちょう は、さけびごえ を あげて やみのなか へ と はしりさり、ゆくえふめい に なってしまう。それから いちねんご、りちょう の かずすくない しんゆう えんさん が...",
    "question": "山道を通る袁嵚の前に現れた巨大な虎は、どのような驚くべき行動をとりましたか。",
    "answers": ["袁嵚(えんさん)の顔を見て涙(なみだ)を流し、草むらに隠れて人間の声(こえ)で語りかけた"],
    "wrong_answers": ["『走れメロス(はしれめろす)』の(の)ように(ように)「セリヌンティウスを殺せと大声で叫び、そのまま王宮へ走り去った」", "『金閣寺(きんかくじ)』の(の)ように(ように)「金閣は美しいと吃音で叫び、手にマッチを持って火を放とうとした」", "『蜜柑(みかん)』の(の)ように(ように)「汽車の窓から黄金色の蜜柑を五つ六つ投げて、袁嵚の顔に命中させた」"],
    "english": "One night, Li Zhao, his madness finally peaking, uttered a roar and ran off into the darkness, vanishing. A year later, Yuan Can, Li Zhao's few friends and now an honest official, passed a mountain pass rumored to have wild beasts during his mission. Suddenly, a massive tiger leaped out of the grass before Yuan Can, but seeing Yuan Can's face, the tiger shed tears, hid in the brush, and began speaking in a human voice.",
    "japanese": "旅の途中の親友・袁嵚の前に立ちはだかった猛虎は、かつての友・李徴の人間としての声を発し、人喰い虎に成り下がった己の運命を嘆き始めます。",
    "explanation": {
      "en": "The tiger shed tears and spoke in a human voice upon seeing Yuan Can: 'その虎は(とらは)袁嵚の(えんさんの)顔を(かおお)見て(みて)涙を(なみだお)流し(ながし)、草むらに(くさむらに)隠れて(かくれて)人間の(にんげんの)声(こえ)で語りかけてきた...'.",
      "ja": "文章の中に「すると突然、草むらから一匹の巨大な虎が袁嵚の前に躍り出たが、その虎は袁嵚の顔を見て涙を流し、草むらに隠れて人間の声で語りかけてきたのである」とあります。"
    }
  },
  {
    "id": "gr_n2_158",
    "type": "reading",
    "category": "graded_reader",
    "passage": "虎の(とらの)正体は(しょうたいは)、やはり李徴(りちょう)だった。彼は(かれは)袁嵚に(えんさんに)向けて(むけて)、「私は(わたしは)自分の(じぶんの)心の(こころの)醜さ(みにくさ)と傲慢さ(ごうまんさ)のために、恐ろしい(おそろしい)虎の(とらの)姿に(すがたに)変わって(かわって)しまったのだ」と身の上話を(みのうえばなしお)始めた。時が(ときが)経つ(たつ)につれて、心の中から(こころのなかから)人間の(にんげんの)記憶や(きおくや)意識が(いしきが)消え去り(きえさり)、完全に(かんぜんに)獣の(けものの)心に(こころに)支配(しはい)される時間が(じかんが)長くなって(ながくなって)いく恐怖と(きょうふと)悲哀を(ひあいお)告白する(こくはくする)李徴の(りちょうの)言葉は(ことばは)、袁嵚の(えんさんの)涙を(なみだお)誘うのだった。",
    "pronunciation": "とら の しょうたい は、やはり りちょう だった。かれ は えんさん に むけて、わたし は じぶん の こころ の みにくさ と ごうまんさ の ために、おそろしい とら の すがた に かわって しまったのだ と みのうえばなし を はじめた。",
    "question": "虎になった李徴が告白した、時間が経つにつれて自分に起きている最も恐ろしい変化は何ですか。",
    "answers": ["人間の記憶や意識(いしき)が消え去り、完全に獣(けもの)の心に支配される時間が長くなること"],
    "wrong_answers": ["『金閣寺(きんかくじ)』の(の)ように(ように)「自分の吃音が完治し、誰に対しても饒舌に金閣の美を語れるようになること」", "『不如帰(ほととぎす)』の(の)ように(ように)「肺病がどんどん悪化し、逗子の海岸で血の混じった痰を吐くようになること」", "『それから』の(の)ように(ように)「父親から勘当されて、頭が真っ赤に燃えるような炎天下の東京で労働したくなること」"],
    "english": "The tiger's identity was indeed Li Zhao. He began explaining his story to Yuan Can: 'Due to the ugliness and arrogance of my own heart, I have transformed into the shape of a terrifying tiger.' As time passed, the human memories and consciousness faded inside his mind, and his confession of the fear and sorrow of the increasing hours dominated entirely by a beast's mind invited Yuan Can's tears.",
    "japanese": "李徴は、自己の獰猛な野獣としての本能が日増しに強くなり、かつての人間としての思考や理性が消え失せていくことへの筆舌に尽くしがたい絶望を吐露します。",
    "explanation": {
      "en": "Li Zhao feared losing his human mind and memories: '時が(ときが)経つ(たつ)につれて、心の中から(こころのなかから)人間の(にんげんの)記憶や(きおくや)意識が(いしきが)消え去り(きえさり)...獣の(けものの)心に(こころに)支配(しはい)される時間が(じかんが)長くなって(ながくなって)いく恐怖...'.",
      "ja": "文章の中に「時が経つにつれて、心の中から人間の記憶や意識が消え去り、完全に獣の心に支配される時間が長くなっていく恐怖と悲哀を告白する李徴の言葉は、袁嵚の涙を誘うのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_159",
    "type": "reading",
    "category": "graded_reader",
    "passage": "李徴(りちょう)は、なぜ自分が(じぶんが)虎になった(とらになった)のか、その理由を(りゆうお)「臆病な(おくびょうな)自尊心(じそんしん)」と「尊大な(そんだいな)羞恥心(しゅうちしん)」という言葉で(ことばで)明かした(あかした)。彼は(かれは)「自分に(じぶんに)詩の(しの)才能が(さいのうが)無い(ない)ことを知る(しる)のが怖く(こわく)、かといって(かといって)凡人と(ぼんじんと)切磋琢磨する(せっさたくまする)プライド(ぷらいど)もなかった。他人と(たにんと)交わらず(まじわらず)、自分を(じぶんお)孤立させた(こりつさせた)結果(けっか)、自分の(じぶんの)心の中の(こころのなかの)獣が(けものが)ついに体を(からだお)虎に(とらに)変えたのだ」と、自己の(じこの)内面を(ないめんお)厳しく(きびしく)分析(ぶんせき)した。",
    "pronunciation": "りちょう は、なぜ じぶん が とら に なった のか、その りゆう を おくびょうな じそんしん と そんだいな しゅうちしん と いう ことば で あかした。かれ は じぶん に し の さいおのう が ない こと を しる のが こわく...",
    "question": "李徴が語った、自分が人間から虎になってしまった真の精神的理由は何ですか。",
    "answers": ["「臆病(おくびょう)な自尊心(じそんしん)」と「尊大(そんだい)な羞恥心(しゅうちしん)」により、自分を孤立させたため"],
    "wrong_answers": ["『走れメロス(はしれめろす)』の(の)ように(ように)「親友を人質にして、約束の期限を完全に破って逃げ出そうとしたため」", "『蜜柑(みかん)』の(の)ように(ように)「あかぎれで荒れた肌の少女を見て、強い不快感を抱いて新聞紙で顔を覆ったため」", "『細雪(ささめゆき)』の(の)ように(ように)「お見合い相手の家柄があまりに高すぎて、自分の意思をはっきりと言えなかったため」"],
    "english": "Li Zhao revealed the reason why he became a tiger through the terms 'timid self-esteem' and 'arrogant shame.' He analyzed his inner self severely: 'I was afraid of finding out I lacked poetic talent, yet too proud to polish my craft with ordinary men. As a result of isolating myself from others, the beast inside my heart finally transformed my body into a tiger.'",
    "japanese": "李徴は、自らが虎になった原因を「臆病な自尊心」と「尊大な羞恥心」の二語に凝縮し、周囲を見下して研鑽を怠った我が傲慢さを骨身に染みて悔恨します。",
    "explanation": {
      "en": "His timid self-esteem and arrogant shame isolated him, turning him into a tiger: '「臆病な(おくびょうな)自尊心(じそんしん)」と「尊大な(そんだいな)羞恥心(しゅうちしん)」...他人と(たにんと)交わらず(まじわらず)、自分を(じぶんお)孤立させた(こりつさせた)結果(けっか)...'.",
      "ja": "文章の中に「李徴は、なぜ自分が虎になったのか、その理由を『臆病な自尊心』と『尊大な羞恥心』という言葉で明かした。彼は『...他人と交わらず、自分を孤立させた結果、自分の心の中の獣がついに体を虎に変えたのだ』と」とあります。"
    }
  },
  {
    "id": "gr_n2_160",
    "type": "reading",
    "category": "graded_reader",
    "passage": "人間としての(にんげんとしての)心が(こころが)完全に(かんぜんに)消える(きえる)前に(まえに)、李徴(りちょう)は袁嵚に(えんさんに)自分の(じぶんの)自作の(じさくの)詩を(しお)書き留めて(かきとめて)ほしいと頼み(たのみ)、さらに長安に(ちょうあんに)残した(のこした)妻子を(さいしお)助けて(たすけて)ほしいと懇願した(こんがんした)。別れの(わかれの)とき、李徴(りちょう)は袁嵚たち(えんさんたち)に向けて(むけて)、「もう二度と(にどと)この道を通らないで(とおらないで)くれ、そのとき私は(わたしは)君を(きみを)食べて(たべて)しまうかもしれない」と告げ(つげ)、最後は(さいごは)一匹の(いっぴきの)虎として(とらとして)月に(つきに)向かって(むかって)激しく(はげしく)咆哮し(ほうこうし)、闇の中へ(やみのなかへ)消え去った(きえさった)。自己(じこ)の反省(はんせい)と人間の(にんげんの)尊厳を(そんげんお)問いかける(といかける)最高傑作である。",
    "pronunciation": "にんげん としての こころ が かんぜん に きえる まえ に、りちょう は えんさん に じぶん の じさく の し を かきとめて ほしい と たのみ、さらに ちょうあん に のこした さいし を たすけて ほしい と こんがん した。",
    "question": "袁嵚と別れる際、李徴の虎は最後に月に向かってどうし、闇の中へ消えていきましたか。",
    "answers": ["一匹の虎として月に(つきに)向かって(むかって)激しく(はげしく)咆哮（吠えること）した"],
    "wrong_answers": ["『不如帰(ほととぎす)』の(の)ように(ように)「海に向かって『女には生まれまい』と激しい涙を流して泣き崩れた」", "『走れメロス(はしれめろす)』の(の)ように(ように)「刑場に滑り込んでセリヌンティウスの頬を力強く殴り飛ばした」", "『蜜柑(みかん)』の(の)ように(ように)「線路沿いで見送る弟たちに向かって黄金色の蜜柑を投げ続けた」"],
    "english": "Before his human mind completely vanished, Li Zhao asked Yuan Can to transcribe his self-composed poems, and implored him to support his wife and children left in Chang'an. At the time of departure, Li Zhao told Yuan Can, 'Never pass this road again, as I might devour you next time.' Finally, as a tiger, he roared fiercely at the moon and vanished into the darkness. A masterpiece questioning self-reflection and human dignity.",
    "japanese": "李徴は友に妻子への言づてと自作の詩の記録を託した後、丘の上で月に吠え猛る猛虎の姿を晒し、深い闇へと姿を消す悲劇的余韻に満ちた結末です。",
    "explanation": {
      "en": "The tiger roared at the moon and vanished: '最後は(さいごは)一匹の(いっぴきの)虎として(とらとして)月に(つきに)向かって(むかって)激しく(はげしく)咆哮し(ほうこうし)、闇の中へ(やみのなかへ)消え去った(きえさった)'.",
      "ja": "文章の中に「最後は一匹の虎として月に向かって激しく咆哮し、闇の中へ消え去った。自己の反省と人間の尊厳を問いかける最高傑作である」とあります。"
    }
  }
];

const story33 = [
  {
    "id": "gr_n2_161",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『檸檬(れもん)』は、大正から(たいしょうから)昭和初期(しょうわしょき)にかけて梶井基次郎(かじいもとじろう)によって書かれた(かかれた)、原因不明の(げんいんふめいの)憂鬱と(ゆううつと)心の(こころの)揺れ(ゆれ)を、一個の(いっこの)果物の(くだものの)色彩と(しきさいと)感覚を通じて(かんかつをつうじて)美しく(うつくしく)描いた(えがいた)短編小説(たんぺんしょうせつ)の金字塔(きんじとう)である。主人公の(しゅじんこうの)「私(わたし)」は、肺病(はいびょう)と貧しさに(まずしさに)苛まれ(さいなまれ)、さらに心に(こころに)重く(おもく)のしかかる(のしかかる)「正体不明の(しょうたいふめいの)不吉な(ふきつな)塊(かたまり)」としての(としての)憂鬱に(ゆううつに)苦しんでいた。",
    "pronunciation": "れもん は、たいしょう から しょうわしょき に かけて かじいもとじろう によって かかれた、げんいんふめい の ゆううつ と こころ の ゆれ を、いっこ の くだもの の しきさい と かんかつ を つうじて うつくしく えがいた たんぺんしょうせつ の きんじとう である。",
    "question": "『檸檬』の主人公の「私」は、どのような苦しみを心に抱えて毎日を過ごしていましたか。",
    "answers": ["肺病(はいびょう)と貧しさ(まずしさ)に加え、「正体不明(しょうたいふめい)の不吉な塊」としての重い憂鬱"],
    "wrong_answers": ["『山月記(さんげつき)』の(の)ように(ように)「役人を辞めて詩人になったものの、自尊心が肥大化して虎に変身する」苦しみ", "『走れメロス(はしれめろす)』の(の)ように(ように)「人間不信の王から死刑宣告を受け、約束期限までに走り抜けねばならない」苦しみ", "『不如帰(ほととぎす)』の(の)ように(ように)「結核を患い、夫の不在のなかしつこい義母から強制的に離婚を宣告される」苦しみ"],
    "english": "'Lemon' is a monumental short story written by Motojiro Kajii from the Taisho to the early Showa period, beautifully depicting an unexplained melancholy and the heart's wavering through the color and sensation of a single fruit. The protagonist, 'I,' suffered from tuberculosis and poverty, and was afflicted by a heavy melancholy like an 'unidentified ominous lump.'",
    "japanese": "梶井基次郎の『檸檬』は、肺病による衰弱と貧困からくる得体の知れない精神の病・鬱屈に囚われた青年が、一個の冷たいレモンと出会い、その感覚美に救われる心象スケッチです。",
    "explanation": {
      "en": "The narrator suffered from tuberculosis, poverty, and an ominous melancholy: '主人公の(しゅじんこうの)「私(わたし)」は、肺病(はいびょう)と貧しさに(まずしさに)苛まれ(さいなまれ)、さらに心に(こころに)重く(おもく)のしかかる(のしかかる)「正体不明の(しょうたいふめいの)不吉な(ふきつな)塊(かたまり)」としての(としての)憂鬱に(ゆううつに)苦しんでいた...'.",
      "ja": "文章の中に「主人公の『私』は、肺病と貧しさに苛まれ、さらに心に重くのしかかる『正体不明の不吉な塊』としての憂鬱に苦しんでいた」とあります。"
    }
  },
  {
    "id": "gr_n2_162",
    "type": "reading",
    "category": "graded_reader",
    "passage": "かつて「私(わたし)」が愛して(あいして)やまなかった(やまなかった)丸善(まるぜん)（有名な(ゆうめいな)洋書や(ようしょや)高級文房具の(こうきゅうぶんぼうぐの)店(みせ)）や音楽(おんがく)も、今の(いまの)彼にとっては(かれにとっては)苦痛と(くつうと)退屈の(たいくつの)原因(げんいん)でしかなかった。彼は(かれは)あてもなく(あてもなく)京都の(きょうとの)二条(にじょう)の街を(まちお)彷徨い(さまよい)、かつては見向きもしなかった(みむきもしなかった)安っぽい(やすっぽい)駄菓子屋や(だがしやや)花火屋(はなびや)などの「美(び)」に奇妙な(きみょうな)親しみと(したしみと)慰めを(なぐさめお)見出す(みいだす)のだった。心境の(しんきょうの)変化を(へんかお)感覚的(かんかくてき)に描く(えがく)描写が(びょうしゃが)素晴らしい(すばらしい)。",
    "pronunciation": "かつて わたし が あいして やまなかった まるぜん ようしょ や こうきゅうぶんぼうぐ の みせ や おんがく も、いま の かれ にとっては くつう と たいくつ の げんいん でしかなかった。かれ は あてもなく きょうと の にじょう の まち を さまよい...",
    "question": "憂鬱に苛まれる主人公が、かつて愛した丸善の代わりに、京都の街で親しみを見出した場所はどこですか。",
    "answers": ["京都の(きょうとの)二条の(にじょうの)街にある、安っぽい(やすっぽい)駄菓子屋や(だがしやや)花火屋などの場所"],
    "wrong_answers": ["『細雪(ささめゆき)』の(の)ように(ように)「蒔岡家の優雅なお見合いを何度も手配した高級な料亭やホテル」", "『風立ちぬ(かぜたちぬ)』の(の)ように(ように)「八ヶ岳の美しい高原にある結核患者のための清潔なサナトリウム」", "『李陵(りりょう)』の(の)ように(ように)「匈奴の極寒の砂漠で、羊を飼いながら漢への忠節を守るためのテント」"],
    "english": "Even Maruzen (a famous shop for imported books and luxury stationery) and music, which 'I' once deeply loved, were now only causes of pain and boredom for him. He wandered aimlessly through the streets of Nijo in Kyoto, finding a strange familiarity and consolation in 'beauty' of cheap sweet shops and firework stores that he had never looked at before.",
    "japanese": "かつて高雅な丸善の書籍や美術品に惹かれていた「私」ですが、鬱病のためにそこが重苦しくなり、京都の猥雑な小路の駄菓子屋の色彩に愛着を移します。",
    "explanation": {
      "en": "He found comfort in cheap candy and firework shops: '京都の(きょうとの)二条(にじょう)の街を(まちお)彷徨い(さまよい)...安っぽい(やすっぽい)駄菓子屋や(だがしやや)花火屋(はなびや)などの「美(び)」に奇妙な(きみょうな)親しみと(したしみと)慰めを(なぐさめお)見出す(みいだす)...'.",
      "ja": "文章の中に「彼はあてもなく京都の二条の街を彷徨い、かつては見向きもしなかった安っぽい駄菓子屋や花火屋などの『美』に奇妙な親しみと慰めを見出すのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_163",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある夕暮れ時(ゆうぐれどき)、「私(わたし)」は八百屋(やおや)（果物屋(くだものや)の「寺三(てらさん)」）に立ち寄る(たちよる)。そこで、その店(みせ)の主人が(しゅじんが)並べた(ならべた)ばかりの(ばかりの)美しい(うつくしい)「檸檬(れもん)」に出会った(であった)。日の光を(ひのひかりお)受けて(うけて)レモンイエローに(れもんいえろーに)輝く(かがやく)一個の(いっこの)レモン(れもん)。「私(わたし)」がそのレモンを(れもんお)手に(てに)取った(とった)瞬間(しゅんかん)、その心地よい(ここちよい)冷たさと(つめたさと)、手のひらに(てのひらに)ぴったりと(ぴったりと)収まる(おさまる)重さ(おもさ)に、彼は(かれは)言葉にできない(ことばにできない)奇妙な(きみょうな)興奮と(こうふんと)幸福感を(こうふくかんお)覚える(おぼえる)のだった。",
    "pronunciation": "ある ゆうぐれどき、わたし は やおや くだものや の てらさん に たちよる。そこで、その みせ の しゅじん が ならべた ばかり の うつくしい れもん に であった。ひのひかり を うけて れもんいえろー に かがやく いっこ の れもん。",
    "question": "主人公が果物屋で「檸檬」を手に取った瞬間、どのような心地よさを感じて幸福感を得ましたか。",
    "answers": ["レモンの(れもんの)心地よい冷たさと、手のひらに(てのひらに)収まる(おさまる)ぴったりとした重さ"],
    "wrong_answers": ["『蜜柑(みかん)』の(の)ように(ように)「踏切の向こうで待っている幼い弟たちの呼び声と、黄金色の暖かさ」", "『走れメロス(はしれめろす)』の(の)ように(ように)「岩の隙間から湧き出て乾いた体を潤してくれる冷たい清水の冷たさ」", "『武蔵野(むさしの)』の(の)ように(ように)「吹き抜ける高原の風に乗って聞こえてくる落葉の雨の音の心地よさ」"],
    "english": "One evening, 'I' stopped by a greengrocer ('Terasan'). There, he encountered a beautiful 'lemon' that the shop owner had just lined up. A single lemon glowing in lemon-yellow under the sunlight. The moment 'I' picked up the lemon, he felt an indescribable, strange excitement and sense of happiness at its pleasant coldness and its weight that fitted perfectly into his palm.",
    "japanese": "果物屋の店先で出会った一個のレモン。その涼やかな香気、冷涼な触感、手にぴったり馴染む重さに、「私」の沈鬱な精神は劇的にリフレッシュされます。",
    "explanation": {
      "en": "The coldness and perfect palm-fit weight of the lemon gave him joy: 'そのレモンを(れもんお)手に(てに)取った(とった)瞬間(しゅんかん)、その心地よい(ここちよい)冷たさと(つめたさと)、手のひらに(てのひらに)ぴったりと(ぴったりと)収まる(おさまる)重さ(おもさ)に...幸福感を(こうふくかんお)覚える(おぼえる)...'.",
      "ja": "文章の中に「私がそのレモンを手に取った瞬間、その心地よい冷たさと、手のひらにぴったりと収まる重さに、彼は言葉にできない奇妙な興奮と幸福感を覚えるのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_164",
    "type": "reading",
    "category": "graded_reader",
    "passage": "檸檬(れもん)の(の)心地よい(ここちよい)香りと(かおりと)冷たさを(つめたさを)身体(しんたい)に吸収(きゅうしゅう)しながら、「私(わたし)」は久々に(ひさびさに)軽快な(けいかいな)足取り(あしどり)で、かつて苦痛の(くつうの)場所(ばしょ)だった丸善(まるぜん)へと入っていく(はいっていく)。彼は(かれは)美術書の(びじゅつしょの)棚から(たなから)何冊もの(なんさつのもの)重い(おもい)画集を(がしゅうお)引っ張り出し(ひっぱりだし)、それを積み重ねて(つみかさねて)「奇妙な(きみょうな)本の大城(ほんのおおしろ)」を組み立てる(くみたてる)。そして、その大城の(おおしろの)頂上(ちょうじょう)に、自分の(じぶんの)持っていた(もっていた)あの黄金色の(こがねいろの)レモンを(れもんお)そっと置く(おく)のだった。",
    "pronunciation": "れもん の ここちよい かおり と つめたさ を しんたい に きゅうしゅう しながら、わたし は ひさびさ に けいかいな あしどり で、かつて くつう の ばしょ だった まるぜん へと はいっていく。",
    "question": "丸善に入った主人公は、画集を使って何を作り、その頂上に何を置きましたか。",
    "answers": ["画集を(がしゅうお)積み重ねて「本の大城(おおしろ)」を作り、その頂上に「檸檬(れもん)」を置いた"],
    "wrong_answers": ["『不如帰(ほととぎす)』の(の)ように(ように)「浪子の墓」を作り、その頂上に「川島武男の海軍帽」を置いた", "『たけくらべ』の(の)ように(ように)「美登利の家の門」を作り、その頂上に「一輪の水仙の造花」を置いた", "『走れメロス(はしれめろす)』の(の)ように(ように)「シラクスの王宮の刑場」を作り、その頂上に「セリヌンティウスの人形」を置いた"],
    "english": "Absorbing the pleasant scent and coldness of the lemon into his body, 'I' stepped into Maruzen, which was previously a place of pain, with a light step after a long time. He pulled down many heavy art books from the shelves, piling them up to construct a 'strange great castle of books.' Then, on the peak of that great castle, he softly placed that golden lemon he held.",
    "japanese": "レモンを懐に忍ばせて元気を取り戻した「私」は丸善に入り、重厚な画集をうず高く積み上げて奇妙な「城」を築き、その頂に冷たいレモンを据え置きます。",
    "explanation": {
      "en": "He piled up art books to make a castle and placed the lemon on top: '何冊もの(なんさつのもの)重い(おもい)画集を(がしゅうお)引っ張り出し(ひっぱりだし)、それを積み重ねて(つみかさねて)「奇妙な(きみょうな)本の大城(ほんのおおしろ)」を組み立てる(くみたてる)。そして、その大城の(おおしろの)頂上(ちょうじょう)に...レモンを(れもんお)そっと置く(おく)...'.",
      "ja": "文章の中に「彼は美術書の棚から何冊もの重い画集を引っ張り出し、それを積み重ねて『奇妙な本の大城』を組み立てる。そして、その大城の頂上に、自分の持っていたあの黄金色のレモンをそっと置くのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_165",
    "type": "reading",
    "category": "graded_reader",
    "passage": "レモン(れもん)を置いた(おいた)「私(わたし)」は、まるでいたずらっ子(いたずらっこ)のような愉快な(ゆかいな)気分(きぶん)のなかで、そのまま丸善の(まるぜんの)店を(みせお)立ち去る(たちさる)。彼の(かれの)想像の(そうぞうの)中(なか)では、あの黄金色の(こがねいろの)レモンは(れもんは)、時限爆弾(じげんばくだん)へと変化(へんか)していた。もしあの丸善(まるぜん)が、自分の(じぶんの)レモン爆弾(れもんばくだん)の爆発によって(ばくはつによって)美術書もろとも(がしゅうもろとも)木っ端微塵に(こっぱみじんに)吹き飛んだら(ふきとんだら)どれほど痛快だろう(つうかいだろう)と想像(そうぞう)し、彼は(かれは)闇の(やみの)京都の(きょうとの)街(まち)へと軽快に(けいかいに)消えていく。退屈な(たいくつの)現実を(げんじつお)アート(あーと)の力で(ちからで)変革する(へんかくする)名作である。",
    "pronunciation": "れもん を おいた わたし は、まるで いたずらっこ のような ゆかいな きぶん の なか で、そのまま まるぜん の みせ を たちさる。かれ の そうぞう の なか では、あの こがねいろ の れもん は、じげんばくだん へと へんか していた。",
    "question": "丸善を立ち去った主人公は、あの黄金色のレモンが何に変化し、丸善がどうなると想像して痛快さを感じましたか。",
    "answers": ["レモンが「時限爆弾(じげんばくだん)」に変化し、丸善(まるぜん)が木っ端微塵(こっぱみじん)に吹き飛ぶ想像"],
    "wrong_answers": ["レモンが「黄金色の蜜柑(みかん)」に変化し、丸善の店員たちがそれを弟たちに投げまくる想像", "レモンが「一匹の巨大な虎(とら)」に変化し、丸善の中で月に吠えながら漢の詩を朗読する想像", "レモンが「清水の湧き出る岩(いわ)」に変化し、丸善が八ヶ岳のサナトリウムになる想像"],
    "english": "Leaving Maruzen behind, 'I,' in a jolly mood like a mischievous child, strolled out. In his imagination, that golden lemon had transformed into a time bomb. Imagining how thrilling it would be if that Maruzen blew to smithereens along with the art books by the explosion of his lemon bomb, he vanished lightly into the dark streets of Kyoto. A masterpiece transforming boring reality through the power of art.",
    "japanese": "「私」は、そのレモンを美術書を瓦解させる「時限爆弾」に見立て、丸善が美術書もろとも粉々に爆破されるスリリングな空想に胸を躍らせながら、夜の街へ軽やかに歩み去ります。",
    "explanation": {
      "en": "He imagined the lemon as a time bomb blowing Maruzen to pieces: 'あの黄金色の(こがねいろの)レモンは(れもんは)、時限爆弾(じげんばくだん)へと変化(へんか)していた。もしあの丸善(まるぜん)が、自分の(じぶんの)レモン爆弾(れもんばくだん)の爆発によって...木っ端微塵に(こっぱみじんに)吹き飛んだら(ふきとんだら)どれほど痛快だろう(つうかいだろう)...'.",
      "ja": "文章の中に「彼の想像の中では、あの黄金色のレモンは、時限爆弾へと変化していた。もしあの丸善が、自分のレモン爆弾の爆発によって美術書もろとも木っ端微塵に吹き飛んだらどれほど痛快だろうと想像し」とあります。"
    }
  }
];

const story34 = [
  {
    "id": "gr_n2_166",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『生れ出づる悩み(うまれいづるなやみ)』は、大正時代(たいしょうじだい)に有島武郎(ありしまたけお)によって書かれた(かかれた)、極限の(きょくげんの)貧しさと(まずしさと)労働の(ろうどうの)なかで、芸術(げいじゅつ)への激しい(はげしい)衝動に(しょうどうに)苦悩する(くのうする)若き(わかき)画家の(がかの)魂を(たましいお)描いた(えがいた)自伝的名作(じでんてきめいさく)である。「私(わたし)」のもとに(のもとに)、かつて知り合った(しりあった)北海道の(ほっかいどうの)貧しい(まずしい)漁師の(りょうしの)青年(せいねん)・木本(きもと)から、自分が(じぶんが)描き溜めた(かきためた)スケッチブック(すけっちぶっく)が届く(とどく)ところから物語は(ものがたりは)始まる(はじまる)。",
    "pronunciation": "うまれいづるなやみ は、たいしょうじだい に ありしまたけお によって かかれた、きょくげん の まずしさ と ろうどう の なか で、げいじゅつ へ の はげしい しょうどう に くのう する わかき がか の たましい を えがいた じでんてき めい作 である。",
    "question": "『生れ出づる悩み』の物語は、「私」の元に北海道の漁師である木本から何が届くところから始まりますか。",
    "answers": ["木本(きもと)が過酷な(かこくな)生活の(せいかつの)なかで描き溜めた(かきためた)「スケッチブック」"],
    "wrong_answers": ["『不如帰(ほととぎす)』の(の)ように(ように)「川島武男が戦地から浪子に宛てて書いた、強制離婚に反対する手紙」", "『蜜柑(みかん)』の(の)ように(ように)「汽車の窓から弟たちへ向けて投げられた黄金色の蜜柑の入った箱」", "『山月記(さんげつき)』の(の)ように(ように)「李徴が袁嵚に書き残した、人間から虎に変身した顛末を書いた木札」"],
    "english": "'The Agony of Coming into Being' (Umareizuru Nayami) is an autobiographical masterpiece written by Takeo Arishima during the Taisho period, portraying the soul of a young painter struggling with a fierce artistic impulse amidst extreme poverty and labor. The story begins when 'I' receives a collection of sketchbooks sent by Kimoto, a poor young fisherman in Hokkaido whom 'I' once knew.",
    "japanese": "有島武郎の代表作『生れ出づる悩み』は、北海道の極寒の海で漁師として働きつつ、絵を描くという抗いがたい芸術的本能と生計の板挟みに苦悶する青年・木本（モデルは画家・木田金次郎）の芸術的葛藤を描きます。",
    "explanation": {
      "en": "The story starts when the narrator receives Kimoto's sketchbooks: '北海道の(ほっかいどうの)貧しい(まずしい)漁師の(りょうしの)青年(せいねん)・木本(きもと)から、自分が(じぶんが)描き溜めた(かきためた)スケッチブック(すけっちぶっく)が届く(とどく)...'.",
      "ja": "文章の中に「『私』のもとに、かつて知り合った北海道の貧しい漁師の青年・木本から、自分が描き溜めたスケッチブックが届くところから物語は始まる」とあります。"
    }
  },
  {
    "id": "gr_n2_167",
    "type": "reading",
    "category": "graded_reader",
    "passage": "木本(きもと)は、北海道の(ほっかいどうの)厳しい(きびしい)大自然と(だいしぜんと)荒れ狂う(あれくるう)海(うみ)のなかで、毎日(まいにち)命がけで(いのちがけで)網を(あみを)引く(ひく)貧しい(まずしい)漁師(りょうし)だった。彼の(かれの)周囲の(しゅういの)漁師たちは(りょうしたちは)、ただ生きる(いきる)ための労働に(ろうどうに)追われ(おわれ)、絵を描く(えをかく)ことなど「金にならない(かねにならない)役立たずの(やくたたずの)道楽(どうらく)」としか思って(おもって)いなかった。そのような(そのような)孤独と(こどくと)無理解の(むりかいの)なかで、木本(きもと)はただ一人(ただひとり)、激しい(はげしい)絵への(えへの)情熱を(じょうねつお)胸に(むねに)秘めて(ひめて)いた。",
    "pronunciation": "きもと は、ほっかいどう の きびしい だいしぜん と あれくるう うみ の なか で、まいにち いのちがけ で あみ を ひく まずしい りょうし だった。かれ の しゅうい の りょうしたちは、ただ いきる ための ろうどう に おわれ...",
    "question": "厳しい漁師の生活のなかで、周囲の漁師たちは木本が絵を描くことについてどう思っていましたか。",
    "answers": ["「金にならない(かねにならない)役立たず(やくたたず)の道楽(どうらく)」と見なし、まったく理解しなかった"],
    "wrong_answers": ["『細雪(ささめゆき)』の(の)ように(ように)「とても優雅で高貴な趣味だから、ぜひ個展を開いてお見合い相手にアピールすべきだ」と勧めた", "『走れメロス(はしれめろす)』の(の)ように(ように)「命がけで走って王宮の刑場に届けば、王様も感動して一緒に芸術仲間になってくれる」と応援した", "『風立ちぬ(かぜたちぬ)』の(の)ように(ように)「八ヶ岳のサナトリウムの白い白樺林の中で、毎日絵を描いて過ごすのが一番の看病だ」と絶賛した"],
    "english": "Kimoto was a poor fisherman who risked his life daily pulling nets in the harsh nature and wild seas of Hokkaido. The fishermen around him were chased by labor just to survive, viewing drawing merely as 'a useless, unprofitable pastime.' Amidst such loneliness and lack of understanding, Kimoto alone harbored a fierce passion for painting in his chest.",
    "japanese": "荒くれ者の漁師たちに囲まれ、生活のための過酷な肉体労働に従事する木本にとって、絵画制作は周囲の冷笑と無理解に晒される孤独極まる行為でした。",
    "explanation": {
      "en": "The surrounding fishermen deemed drawing a useless, unprofitable hobby: '周囲の(しゅういの)漁師たちは(りょうしたちは)...絵を描く(えをかく)ことなど「金にならない(かねにならない)役立たずの(やくたたずの)道楽(どうらく)」としか思って(おもって)いなかった...'.",
      "ja": "文章の中に「彼の周囲の漁師たちは、ただ生きるための労働に追われ、絵を描くことなど『金にならない役立たずの道楽』としか思っていなかった」とあります。"
    }
  },
  {
    "id": "gr_n2_168",
    "type": "reading",
    "category": "graded_reader",
    "passage": "木本(きもと)が送ってきた(おくってきた)スケッチ(すけっち)の数々(かずかず)は、どれも(どれも)洗練(せんれん)された技術は(ぎじゅつは)ないものの、北海道の(ほっかいどうの)荒々しい(あらあらしい)波(なみ)や、労働者の(ろうどうしゃの)険しい(けわしい)表情(ひょうじょう)が、キャンバスから(きゃんばすから)飛び出して(とびだして)くるかのような圧倒的な(あっとうてきな)生命力(せいめいりょく)に満ちて(みちて)いた。「私(わたし)」は、彼の(かれの)絵(え)の中に(なかに)、単なる(たんなる)趣味(しゅみ)を超えた(こえた)、表現(ひょうげん)せざるを得ない(えない)魂の(たましいの)叫び(さけび)（生れ出づる悩み(うまれいづるなやみ)）を感じ取り(かんじとり)、深い(ふかい)衝撃と(しょうげきと)感動を(かんどうお)受ける(うける)のだった。",
    "pronunciation": "きもと が おくってきた すけっち の かずかず は、どれ も せんれん された ぎじゅつ は ないものの、ほっかいどう の あらあらしい なみ や、ろうどうしゃ の けわしい ひょうじょう が、きゃんばす から とびだしてくるかのような...",
    "question": "木本のスケッチを見た「私」は、彼の絵からどのような価値を感じ取って衝撃を受けましたか。",
    "answers": ["洗練された技術はないものの、キャンバスから(きゃんばすから)飛び出すような圧倒的(あっとうてき)な生命力(せいめいりょく)"],
    "wrong_answers": ["『蜜柑(みかん)』の(の)ように(ように)「黄金色の蜜柑が宙を舞う、極めて計算し尽くされた完璧なデッサン」", "『金閣寺(きんかくじ)』の(の)ように(ように)「三島由紀夫が絶賛した、吃音の修行僧が組み立てた金閣寺の完璧な建築設計図」", "『山月記(さんげつき)』の(の)ように(ように)「月に吠える一匹の巨大な猛虎が、漢の時代に詠んだ自作の詩のカリグラフィー」"],
    "english": "The sketches Kimoto sent, though lacking in refined technique, were filled with an overwhelming vitality, as if Hokkaido's rough waves and the workers' grim expressions would leap off the canvas. In his paintings, 'I' sensed a cry of the soul (the agony of coming into being) that simply had to express itself beyond a mere hobby, receiving a deep shock and moved.",
    "japanese": "素人離れした木本の絵は、技術的には拙くとも、漁師の生の現場の凄まじいダイナミズムと生命力、内に秘めた精神の叫びが強烈に刻印されていました。",
    "explanation": {
      "en": "The drawings possessed raw and overwhelming vitality reflecting the soul's cry: 'どれも(どれも)洗練(せんれん)された技術は(ぎじゅつは)ないものの...圧倒的な(あっとうてきな)生命力(せいめいりょく)に満ちて(みちて)いた...魂の(たましいの)叫び(さけび)...'.",
      "ja": "文章の中に「木本が送ってきたスケッチの数々は、どれも洗練された技術はないものの、北海道の荒々しい波や、労働者の険しい表情が、キャンバスから飛び出してくるかのような圧倒的な生命力に満ちていた」とあります。"
    }
  },
  {
    "id": "gr_n2_169",
    "type": "reading",
    "category": "graded_reader",
    "passage": "木本(きもと)は「私(わたし)」に対して(たいして)、「このまま漁師として(りょうしとして)貧しく(まずしく)肉体労働(にくたいろうどう)をして(して)家族を(かぞくお)支える(ささえる)べきか、それとも(それとも)すべてを捨てて(すてて)東京へ(とうきょうへ)行き(いき)画家(がか)として生きる(いきる)べきか」という苦しい(くるしい)問いを(といお)投げかける(なげかける)。これは、ただ肉体(にくたい)を維持(いじ)して生きる(いきる)ことと、精神の(せいしんの)真実(しんじつ)を表現(ひょうげん)することとの(こととの)、人間が(にんげんが)生きるうえでの(いきるうえでの)根源的な(こんげんてきな)葛藤(かっとう)（生れ出づる悩み(うまれいづるなやみ)）の表明(ひょうめい)であった。",
    "pronunciation": "きもと は わたし に たいして、このまま りょうし として まずしく にくたいろうどう を して かぞく を ささえる べきか、それとも すべて を すてて とうきょう へ いき がか として いきる べきか と いう くるしい とい を なげかける。",
    "question": "木本が「私」に投げかけた、人間が生きていく上での根源的な葛藤とは何ですか。",
    "answers": ["「貧しい漁師(りょうし)として家族を支えるべきか、すべてを捨てて画家(がか)として生きるべきか」という葛藤"],
    "wrong_answers": ["「『それから』の(の)長井代助のように一生働かずに実家からの仕送りで高等遊民として生きるべきか」という葛藤", "「『不如帰(ほととぎす)』の(の)浪子のように義母のしげに対して毎日土下座をして離婚を取り消してもらうべきか」という葛藤", "「『走れメロス(はしれめろす)』の(の)メロスのように親友を身代わりにして、一生故郷で妹と羊を飼うべきか」という葛藤"],
    "english": "Kimoto poses a painful question to 'I': 'Should I remain poor as a fisherman, doing physical labor to support my family, or should I abandon everything and go to Tokyo to live as a painter?' This was the expression of the fundamental conflict of human existence between simply maintaining the body and expressing the truth of the spirit.",
    "japanese": "生活のために網を曳く現実と、すべてを犠牲にしてでも絵筆を握りたいという芸術的野心の間で、引き裂かれる青年の苦悩を「生れ出づる悩み」と呼びます。",
    "explanation": {
      "en": "The conflict lies in choosing between supporting his family as a poor fisherman or pursuing art: 'このまま漁師として(りょうしとして)貧しく(まずしく)肉体労働(にくたいろうどう)をして(して)家族を(かぞくお)支える(ささえる)べきか、それとも(それとも)すべてを捨てて(すてて)東京へ(とうきょうへ)行き(いき)画家(がか)として生きる(いきる)べきか...'.",
      "ja": "文章の中に「木本は『私』に対して、『このまま漁師として貧しく肉体労働をして家族を支えるべきか、それともすべてを捨てて東京へ行き画家として生きるべきか』という苦しい問いを投げかける」とあります。"
    }
  },
  {
    "id": "gr_n2_170",
    "type": "reading",
    "category": "graded_reader",
    "passage": "「私(わたし)」は、木本(きもと)のあまりにも(あまりにも)純粋で(じゅんすいで)悲痛な(ひつうな)悩みに(なやみに)対して(たいして)、簡単に(かんたんに)「東京へ(とうきょうへ)来い(こい)」とも「絵を(えお)諦めろ(あきらめろ)」とも答える(こたえる)ことができなかった。ただ、過酷な(かこくな)北の大地で(きたのだいちで)もがき(もがき)ながら、それでも(それでも)絵を描き(えをかき)続ける(つづける)彼の(かれの)尊い(とうとい)魂(たましい)を信じ(しんじ)、彼が(かれが)いつか「自分だけの(じぶんだけの)本物の(ほんものの)光(ひかり)」を見つけ出す(みつけだす)ことを心から(こころから)祈る(いのる)のだった。労働(ろうどう)とアートの(あーとの)狭間で(はざまで)苦しむ(くるしむ)すべての人に(ひとに)捧げられた(ささげられた)名作である。",
    "pronunciation": "わたし は、きもと の あまりにも じゅんすい で ひつうな なやみ に たいして、かんたん に とうきょう へ こい とも え を あきらめろ とも こたえる こと が できなかった。",
    "question": "「私」は木本に対してどのような答えを出し、最終的に彼の何のために祈りましたか。",
    "answers": ["安易な(あんいな)アドバイス(あどばいす)を避け(さけ)、彼がいつか「自分だけの本物の光」を見つけることを心から祈った"],
    "wrong_answers": ["『山月記(さんげつき)』の(の)ように(ように)「お前はもう虎になりかけているから、今すぐ漁師を辞めて中国の山奥へ引っ越せ」とアドバイスした", "『檸檬(れもん)』の(の)ように(ように)「重い鬱病を治すために、今すぐ丸善へ行って画集の上にレモンを置いて爆破しろ」とアドバイスした", "『細雪(ささめゆき)』の(の)ように(ように)「とにかく早くお見合いをして、大阪の蒔岡家のような裕福な本家と結婚して漁師を辞めろ」とアドバイスした"],
    "english": "Confronting Kimoto's incredibly pure and painful troubles, 'I' could not easily answer either 'Come to Tokyo' or 'Give up painting.' Instead, 'I' believed in his noble soul struggling in the harsh northern land yet continuing to draw, praying from the heart that he would someday discover 'his own true light.' A masterpiece dedicated to all who suffer between labor and art.",
    "japanese": "語り手の「私」は、彼の葛藤の絶対的な重さを前に安易な助言を拒絶し、ただ苦闘する魂の無垢さを信じ、彼が真の自己救済に達することを祈ります。",
    "explanation": {
      "en": "The narrator avoided easy answers and prayed that Kimoto would find his own light: '簡単に(かんたんに)「東京へ(とうきょうへ)来い(こい)」とも「絵を(えお)諦めろ(あきらめろ)」とも答える(こたえる)ことができなかった...「自分だけの(じぶんだけの)本物の(ほんものの)光(ひかり)」を見つけ出す(みつけだす)ことを心から(こころから)祈る(いのる)...'.",
      "ja": "文章の中に「『私』は、木本のあまりにも純粋で悲痛な悩みに対して、簡単に『東京へ来い』とも『絵を諦めろ』とも答えることができなかった。ただ...『自分だけの本物の光』を見つけ出すことを心から祈るのだった」とあります。"
    }
  }
];

const story35 = [
  {
    "id": "gr_n2_171",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『破戒(はかい)』は、明治時代(めいじじだい)に島崎藤村(しまざきとうそん)によって書かれた(かかれた)、社会的な(しゃかいてきな)差別と(さべつと)戦う(たたかう)若者の(わかものの)苦悩と(くのうと)自己(じこ)の解放(かいほう)を描いた(えがいた)日本近代文学(にほんきんだいぶんがく)の不朽の名作(ふきゅうのめいさく)である。信州(しんしゅう)の小学校(しょうがっこう)教師(きょうし)である瀬川丑松(せがわうしまつ)は、被差別部落(ひさべつぶらく)の出身(しゅっしん)であった。彼の(かれの)父親(ちちおや)は、丑松が(うしまつが)社会で(しゃかいで)生きていく(いきていく)ために、「どんなことがあっても(あっても)絶対に出自を(ぜったいにしゅつじお)明かすな(あかすな)」という厳しい(きびしい)戒めを(いましめお)与えて(あたえて)いた。",
    "pronunciation": "はかい は、めいじじだい に しまざきとうそん によって かかれた、しゃかいてきな さべつ と たたかう わかもの の くのう と じこ の かいほう を えがいた にほんきんだいぶんがく の ふきゅう の めいさく である。しんしゅう の しょうがっこう きょうし せがわうしまつ は...",
    "question": "『破戒』の主人公・瀬川丑松に対して、彼の父親が与えた厳しい「戒め」とは何でしたか。",
    "answers": ["「社会(しゃかい)で生きていくために、どんなことがあっても絶対に出自(しゅつじ)を明かすな」という戒め"],
    "wrong_answers": ["「『山月記(さんげつき)』の(の)ように(ように)プライドが高すぎると虎になるから、今すぐ小学校の教師を辞めて詩人になれ」という戒め", "「『不如帰(ほととぎす)』の(の)ように(ように)不治の病の嫁は家の恥だから、強制的に離婚を突きつけて逗子の海へ追い出せ」という戒め", "「『走れメロス(はしれめろす)』の(の)ように(ように)王様暗殺を計画し、三日間の猶予をもらって妹の結婚式を挙げろ」という戒め"],
    "english": "'The Broken Commandment' (Hakai) is an immortal masterpiece of modern Japanese literature written by Toson Shimazaki during the Meiji period, depicting a youth's agony and self-liberation as he fights social discrimination. Segawa Ushimatsu, a primary school teacher in Shinshu, was born into a discriminated-against Buraku community. To survive in society, his father had given him the strict commandment: 'No matter what happens, never reveal your origin.'",
    "japanese": "島崎藤村の『破戒』は、明治の日本に強固に存在した身分差別の下で、己の出自を生涯隠し通すよう父から命じられた小学校教師・瀬川丑松の自己葛藤を描く社会派名作です。",
    "explanation": {
      "en": "Ushimatsu's father commanded him never to reveal his discriminated background: '「どんなことがあっても(あっても)絶対に出自を(ぜったいにしゅつじお)明かすな(あかすな)」という厳しい(きびしい)戒め(いましめ)...'.",
      "ja": "文章の中に「瀬川丑松は、被差別部落の出身であった。彼の父親は、丑松が社会で生きていくために、『どんなことがあっても絶対に出自を明かすな』という厳しい戒めを与えていた」とあります。"
    }
  },
  {
    "id": "gr_n2_172",
    "type": "reading",
    "category": "graded_reader",
    "passage": "丑松(うしまつ)は、父の(ちちの)戒めを(いましめお)守って(まもって)身分を(みぶんお)隠し(かくし)、真面目に(まじめに)教師の(きょうしの)仕事を(しごとお)続けていた(つづけていた)。同僚や(どうりょうや)子供たちから(こどもたちから)も慕われて(したわれて)いたが、彼の(かれの)心は(こころは)「いつか出自が(しゅつじが)バレる(ばれる)のではないか」という絶え間ない(たえまない)不安と(ふあんと)孤独に(こどくに)苛まれていた(さいなまれていた)。社会の(しゃかいの)冷酷な(れいこくな)差別の(さべつの)現実(げんじつ)を知る(しる)丑松(うしまつ)にとって、それは(それは)心臓を(しんぞうお)握りつぶされる(にぎりつぶされる)ような毎日の(まいにちの)苦痛(くつう)であった。",
    "pronunciation": "うしまつ は、ちち の いましめ を まもって みぶん を かくし、まじめ に きょうし の しごと を つづけていた。どうりょう や こどもたち から も したわれていた が、かれ の こころ は...",
    "question": "身分を隠して小学校で働く丑松の心は、毎日どのような苦痛に苛まれていましたか。",
    "answers": ["「いつか出自が(しゅつじが)バレる(ばれる)のではないか」という絶え間ない(たえまない)不安と孤独"],
    "wrong_answers": ["『細雪(ささめゆき)』の(の)ように(ように)「お見合いが何度も破談になり、東京の結婚式へ行く汽車でお腹を壊すのではないか」という不安", "『生れ出づる悩み(うまれいづるなやみ)』の(の)ように(ように)「北海道の厳しい大自然の海で、漁師として網を引く際に溺れるのではないか」という不安", "『蜜柑(みかん)』の(の)ように(ように)「客車の中の黒い煤煙のせいで咳き込んでしまい、新聞を読めなくなるのではないか」という不安"],
    "english": "Ushimatsu kept his background hidden and sincerely continued his teaching job, following his father's commandment. While beloved by his colleagues and children, his heart was constantly tormented by an unceasing anxiety and loneliness, fearing 'Will my origin be exposed someday?' Knowing the reality of society's cruel discrimination, it was a daily torment like having his heart crushed.",
    "japanese": "教師として生徒や同僚に愛されつつも、丑松は「もし自分の秘密が露見すれば即座に社会から葬り去られる」という恐怖の檻の中で、極限の孤独に喘ぎます。",
    "explanation": {
      "en": "Ushimatsu was constantly terrified that his background would be revealed: '彼の(かれの)心は(こころは)「いつか出自が(しゅつじが)バレる(ばれる)のではないか」という絶え間ない(たえまない)不安と(ふあんと)孤独に(こどくに)苛まれていた(さいなまれていた)...'.",
      "ja": "文章の中に「同僚や子供たちからも慕われていたが、彼の心は『いつか出自がバレるのではないか』という絶え間ない不安と孤独に苛まれていた」とあります。"
    }
  },
  {
    "id": "gr_n2_173",
    "type": "reading",
    "category": "graded_reader",
    "passage": "そんななか、丑松(うしまつ)は同じ(おなじ)出身(しゅっしん)でありながら(でありながら)出自を(しゅつじお)堂々と(どうどうと)公表し(こうひょうし)、差別と(さべつと)戦う(たたかう)偉大な(いだいな)思想家(しそうか)・猪子蓮太郎(いのこれんたろう)に出会う(であう)。蓮太郎の(れんたろうの)高潔な(こうけつな)生き様と(いきざまと)著作(ちょさく)に、丑松(うしまつ)は深く(ふかく)感銘を(かんめいお)受け(うけ)、彼を(かれお)心から(こころから)師と(しと)仰ぐ(あおぐ)ようになった。しかし、それは(それは)同時に(どうじに)、「自分も(じぶんも)真実を(しんじつお)叫び(さけび)、父の(ちちの)戒めを(いましめお)破る(やぶる)べきか」という激しい(はげしい)葛藤(かっとう)の始まり(はじまり)でもあった。",
    "pronunciation": "そんななか、うしまつ は おなじ しゅっしん でありながら しゅつじ を どうどう と こうひょう し、さべつ と たたかう いだいな しそうか いのこれんたろう に であう。",
    "question": "丑松が出会った、出自を堂々と公表して差別と戦う偉大な思想家は誰ですか。",
    "answers": ["猪子(いのこ)蓮太郎(れんたろう)"],
    "wrong_answers": ["『山月記(さんげつき)』の(の)李徴の(りちょうの)親友である誠実な役人の袁嵚(えんさん)", "『走れメロス(はしれめろす)』の(の)メロスの無二の親友である石工のセリヌンティウス", "『生れ出づる悩み(うまれいづるなやみ)』の(の)北海道の荒々しい海で網を引く漁師の木本(きもと)"],
    "english": "Meanwhile, Ushimatsu meets Rentaro Inoko, a great intellectual who, despite sharing the same background, boldly published his origin and fought against discrimination. Inspired by Rentaro's noble life and writings, Ushimatsu came to look up to him as a master. However, this simultaneously marked the beginning of a fierce conflict: 'Should I also cry out the truth and break my father's commandment?'",
    "japanese": "丑松は、同郷の出身を隠さず、果敢に被差別者の人権を訴える社会運動家・猪子蓮太郎と遭遇し、その無私で堂々たる姿に救いと憧れを見出します。",
    "explanation": {
      "en": "Ushimatsu met Rentaro Inoko, who openly declared his origin to fight discrimination: '出自を(しゅつじお)堂々と(どうどうと)公表し(こうひょうし)...思想家(しそうか)・猪子蓮太郎(いのこれんたろう)に出会う(であう)...'.",
      "ja": "文章の中に「丑松は同じ出身でありながら出自を堂々と公表し、差別と戦う偉大な思想家・猪子蓮太郎に出会う」とあります。"
    }
  },
  {
    "id": "gr_n2_174",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある日(あるひ)、師である(しである)猪子蓮太郎(いのこれんたろう)が、政敵の(せいてきの)卑劣な(ひれつな)策略(さくりゃく)によって(によって)暗殺(あんさつ)されてしまう。師の(しの)死に(しに)直面した(ちょくめんした)丑松は(うしまつは)、激しい(はげしい)衝撃と(しょうげきと)悲しみの(かなしみの)なかで、ついに「もう嘘を(うそお)ついて(ついて)生きる(いきる)ことはできない(できない)」と決意する(けついする)。彼は(かれは)自分を(じぶんお)偽り(いつわり)続ける(つづける)卑怯(ひきょう)さを捨て(すて)、父の(ちちの)「戒め(いましめ)」を破る(やぶる)（破戒(はかい)する）覚悟を(かくごお)固めた(かためた)のだった。",
    "pronunciation": "あるひ、し である いのこれんたろう が、せいてき の ひれつな さくりゃく によって あんさつ されてしまう。し の し に ちょくめんした うしまつ は、はげしい しょうげき と かなしみ の なか で...",
    "question": "師である猪子蓮太郎が暗殺されたことをきっかけに、丑松はどのような覚悟を固めましたか。",
    "answers": ["「もう嘘を(うそお)ついて生きることはできない」と決意(けつい)し、父の「戒め」を破る覚悟"],
    "wrong_answers": ["「丸善(まるぜん)に本の城を建てて、レモン爆弾で丸善を爆破しよう」という覚悟", "「大宮の(おおみやの)ように(ように)友情よりも愛を選び、杉子と一緒にパリへ駆け落ちしよう」という覚悟", "「国木田独歩の(くにきだどっぽの)ように(ように)武蔵野の雑木林で落葉の雨の音を聞いて一生を終えよう」という覚悟"],
    "english": "One day, his master Rentaro Inoko was assassinated due to a political enemy's cowardly plot. Faced with his master's death, Ushimatsu, amidst intense shock and grief, finally resolved 'I cannot live telling lies anymore.' Casting away the cowardice of constantly deceiving himself, he solidified his resolution to break his father's 'commandment' (hakai).",
    "japanese": "蓮太郎が政敵の放った刺客に暗殺される悲劇が起き、丑松は魂の師の殉教を前に、「自己の真実から逃げ続けることは死に等しい」と悟り、父の戒律を破る決意を固めます。",
    "explanation": {
      "en": "Ushimatsu resolved to break his father's commandment and stop living a lie: '「もう嘘を(うそお)ついて(ついて)生きる(いきる)ことはできない(できない)」と決意する(けついする)...父の(ちちの)「戒め(いましめ)」を破る(やぶる)（破戒(はかい)する）覚悟(かくご)...'.",
      "ja": "文章の中に「師の死に直面した丑松は、激しい衝撃と悲しみのなかで、ついに『もう嘘をついて生きることはできない』と決意する。彼は自分を偽り続ける卑怯さを捨て、父の『戒め』を破る（破戒する）覚悟を固めたのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_175",
    "type": "reading",
    "category": "graded_reader",
    "passage": "翌日(よくじつ)、丑松は(うしまつは)教室で(きょうしつで)生徒たちの(せいとたちの)前に(まえに)立ち(たち)、自分が(じぶんが)被差別部落(ひさべつぶらく)の出身(しゅっしん)であることを涙ながらに(なみだながらに)告白(こくはく)し、土下座(どげざ)をして(して)「今まで(いままで)騙して(だまして)いて申し訳ない(もうしわけない)」と謝罪(しゃざい)した。生徒(せいと)たちも(たちも)泣き(なき)ながら彼を(かれお)引き止めた(ひきとめた)が、丑松(うしまつ)は学校(がっこう)を去り(さり)、同じ(おなじ)志を(こころざしお)持つ(もつ)仲間たち(なかまたち)と共に(ともに)テキサス(てきさす)へと旅立って(たびだって)いくのだった。社会的(しゃかいてき)差別の(さべつの)不条理(ふじょうり)と、魂の(たましいの)自由を(じゆうお)勝ち取る(かちとる)近代文学(きんだいぶんがく)の最高峰(さいこうほう)の名作である。",
    "pronunciation": "よくじつ、うしまつ は きょうしつ で せいとたち の まえ に たち、じぶん が ひさべつぶらく の しゅっしん である こと を なみだながら に こくはく し、どげざ を して いまま で だまして いて もうしわけない と しゃざい した。",
    "question": "『破戒』の結末において、丑松は生徒たちの前でどのような告白をし、その後どこへ旅立ちましたか。",
    "answers": ["被差別部落(ひさべつぶらく)の出身であることを涙ながらに告白(こくはく)し、仲間と共に「テキサス」へ旅立った"],
    "wrong_answers": ["虎(とら)に変身してしまったことを咆哮しながら告白し、袁嵚と共に中国の「山奥」へ旅立った", "結核(けっかく)を患ってしまったことを嘆きながら告白し、川島武男と共に「逗子の海岸」へ旅立った", "画集の上に「檸檬(れもん)」を置いた犯人であることを告白し、丸善の店員と共に「二条の駄菓子屋」へ旅立った"],
    "english": "The next day, Ushimatsu stood before his students in the classroom, tearfully confessing that he was born into the Buraku community, bowing to the floor to apologize for deceiving them. Although the students also wept and tried to stop him, Ushimatsu left the school and departed for Texas with comrades sharing the same aspiration. A peak masterpiece of modern literature depicting the absurdity of social discrimination and winning the spirit's freedom.",
    "japanese": "翌日、丑松は教壇から涙ながらに自身の秘密を告白し、子供たちに土下座して謝罪します。免職となった後、丑松は新天地を求めてテキサスの日本人開拓地へと再起をかけて出立します。",
    "explanation": {
      "en": "Ushimatsu confessed his background to his students and traveled to Texas: '被差別部落(ひさべつぶらく)の出身(しゅっしん)であることを涙ながらに(なみだながらに)告白(こくはく)し...仲間たち(なかまたち)と共に(ともに)テキサス(てきさす)へと旅立って(たびだって)いく...'.",
      "ja": "文章の中に「翌日、丑松は教室で生徒たちの前に立ち、自分が被差別部落の出身であることを涙ながらに告白し、土下座をして『今まで騙していて申し訳ない』と謝罪した...同じ志を持つ仲間たちと共にテキサスへと旅立っていくのだった」とあります。"
    }
  }
];

cache.n2['31'] = story31;
cache.n2['32'] = story32;
cache.n2['33'] = story33;
cache.n2['34'] = story34;
cache.n2['35'] = story35;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log('Successfully appended stories 31 to 35 for N2 to cache!');
