import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

const story31 = [
  {
    "id": "gr_n1_151",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『注文の多い料理店(ちゅうもんのおおいりょうりてん)』は、大正時代(たいしょうじだい)に宮沢賢治(みやざわけんじ)によって書かれた(かかれた)、文明社会の(ぶんめいしゃかいの)傲慢さと(ごうまんさと)大自然の(だいしぜんの)不気味な(ぶきみな)逆襲を(ぎゃくしゅうお)ブラックユーモアを(ぶらっくゆーもあお)交えて(まじえて)描いた(えがいた)短編童話(たんぺんどうわ)の傑作(けっさく)である。イギリスの兵隊の(へいたいの)格好をした(かっこうをした)二人の(ふたりの)若い(わかい)東京の(とうきょうの)紳士が(しんしが)、山奥で(やまおくで)猟犬を(りょうけんお)連れて(つれて)狩りを(かりお)していたが、山が(やまが)荒れて(あれて)犬が突然(とつぜん)死に(しに)、道に迷って(みちにまよって)飢えと(うえと)寒さに(さむさに)震えていた(ふるえていた)。その時(そのとき)、二人は(ふたりは)鬱蒼とした(うっそうとした)森のなかに(森のなかに)「西洋料理店(せいようりょうりてん)・山猫軒(やまねこけん)」と書かれた(かかれた)立派な(りっぱな)洋館を(ようかんお)発見する(はっけんする)のだった。",
    "pronunciation": "ちゅうもん の おおい りょうりてん は、たいしょうじだい に みやざわけんじ によって かかれた、ぶんめい しゃかい の...",
    "question": "『注文の多い料理店』の冒頭において、二人の若い紳士が山奥で途方に暮れていた理由は何でしたか。",
    "answers": ["山が荒れて連れていた猟犬が死に、道に迷って飢えと寒さに震えていたため"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』の(の)ようにお初の足を床下から喉に押し当てて心中する約束を交わしていたため", "『放浪記(ほうろうき)』の(の)ように女給や工場労働の職を転々としながら、一日数銭のパンすら買えなかったため", "『更級日記(さらしなにっき)』の(の)ように源支物語の五十余巻を昼夜問わずに耽読し、光源氏と結婚する夢を見ていたため"],
    "english": "'The Restaurant of Many Orders' is a masterpiece of short fairy tales written by Kenji Miyazawa in the Taisho period, depicting the arrogance of civilized society and the eerie counterattack of nature with black humor. Two young gentlemen from Tokyo, dressed like British soldiers, were hunting with their hounds deep in the mountains, but they got lost, shivering with hunger and cold as the mountain turned wild and their dogs suddenly died. At that moment, they discovered a grand Western-style mansion with a sign saying 'Western Restaurant: Wildcat House' (Yamaneko-ken) deep in the dense forest.",
    "japanese": "宮沢賢治の最高傑作童話『注文の多い料理店』。イギリス兵のコスチュームに身を包んだ東京の傲慢なジェントルマン二人が、山奥の不気味なレストラン「山猫軒」に迷い込みます。",
    "explanation": {
      "en": "The passage details the gentlemen's desperate situation prior to finding the house: '山が(やまが)荒れて(あれて)犬が突然(とつぜん)死に(しに)、道に迷って(みちにまよって)飢えと(うえと)寒さに(さむさに)震えていた...'.",
      "ja": "文章の中に「山奥で猟犬を連れて狩りをしていたが、山が荒れて犬が突然死に、道に迷って飢えと寒さに震えていた」とあります。"
    }
  },
  {
    "id": "gr_n1_152",
    "type": "reading",
    "category": "graded_reader",
    "passage": "二人が(ふたりが)「お腹が(おなかが)空いた(すいた)から、ここで(ここで)ごちそうを(ごちそうお)食べよう(たべよう)」と玄関を(げんかんお)くぐると(くぐると)、扉の(とびらの)裏に(うらに)「当軒は(とうけんは)注文の(ちゅうもんの)多い(おおい)料理店(りょうりてん)ですから(ですから)どうか(どうか)そこは(そこは)ご承知(ごしょうち)ください」という不思議な(ふしぎな)注意書きが(ちゅういがきが)あった。二人は(ふたりは)自分たちの(じぶんたちの)都会的な(とかいてきな)常識で(じょうしきで)要領よく(ようりょうよく)解釈し(かいしゃくし)、「ここは(ここは)大変(たいへん)人気が(にんきが)あって、客からの(きゃくからの)料理の(りょうりの)注文が(ちゅうもんが)多い(おおい)流行りの(はやりの)店なのだ(みせなのだ)」と大喜びして(おおよろこびして)奥へ(おくへ)と進んでいく(すすんでいく)のだった。",
    "pronunciation": "ふたり が おなかがすいた から ここで ごちそう を たべよう と げんかん を くぐると、とびら の うら に...",
    "question": "扉の裏にあった「注文の多い料理店」という注意書きを見て、二人の紳士はどのように都合よく解釈しましたか。",
    "answers": ["「客からの料理の注文が非常に多くて、大人気で流行っている店だ」と解釈した"],
    "wrong_answers": ["『痴人の愛(ちじんのあい)』の(の)「ナオミ」のように「ダンスや英語のレッスンをたくさん注文され、家計が破綻する店だ」と解釈した", "『外科室(げかしつ)』の(の)「高峰医師」のように「全身麻酔の使用を拒絶され、麻酔なしでメスを突き刺して執刀する店だ」と解釈した", "『風土(ふうど)』の(の)「和辻哲郎」のように「モンスーン型、砂漠型、牧場型の三つの気候がブレンドされた珍しいカレーの店だ」と解釈した"],
    "english": "As the two went through the entrance thinking 'We are hungry, let's have a feast here,' they found a strange notice on the back of the door: 'Our restaurant has many orders, so please be aware of that.' The two shrewdly interpreted this using their urban common sense, thinking 'This place must be very popular, a trendy restaurant with many food orders from customers,' and joyfully proceeded inside.",
    "japanese": "玄関にあった「当軒は注文の多い料理店…」の文字を、紳士たちは「注文（客のオーダー）が多い流行りの店だ」と極めて利己的に解釈して歓喜します。",
    "explanation": {
      "en": "The gentlemen mistakenly assumed the restaurant was popular with customers: '「ここは(ここは)大変(たいへん)人気が(にんきが)あって、客からの(きゃくからの)料理の(りょうりの)注文が(ちゅうもんが)多い(おおい)...」と大喜びして...'.",
      "ja": "文章の中に「二人は自分たちの都会的な常識で要領よく解釈し、『ここは大変人気があって、客からの料理の注文が多い流行りの店なのだ』と大喜びして奥へと進んでいく」とあります。"
    }
  },
  {
    "id": "gr_n1_153",
    "type": "reading",
    "category": "graded_reader",
    "passage": "廊下を(ろうかお)奥へと(おくへと)進む(すすむ)たびに(たびに)立派な(りっぱな)扉が現れ(あらわれ)、そこには(そこには)「ネクタイピンを(ねくたいぴんお)外してください(はずしてください)」「ネクタイを(ねくたいお)外して(はずして)ください」「金属の(きんぞくの)身の回り品を(みのまわりひんお)すべて(すべて)置いて(おいて)ください」と次々に(つぎつぎに)「注文(ちゅうもん)」が書かれて(かかれて)いた。紳士たちは(しんしたちは)、「高貴な(こうきな)お方たちが(おかたちがあ)いらっしゃるから、マナーが(まなーが)非常に(ひじょうに)厳しいのだ(きびしいのだ)」とどこまでも(どこまでも)自分たちに(じぶんたちに)都合のよい(つごうのよい)解釈を(かいしゃくお)重ね(かさね)、ナイフや(ないふや)ピストル(ぴすとる)までも(までも)置いていって(おいていって)しまうのだった。",
    "pronunciation": "ろうか を おく へと すすむ たびに りっぱな とびら が あらわれ、そこ には ねくたいぴん を はずしてください...",
    "question": "廊下を進むにつれて指示された、金属品やピストルまで置かせる「注文」に対し、紳士たちはどのような解釈をして従いましたか。",
    "answers": ["「高貴なお方たちが来店するから、マナーや身だしなみが非常に厳しいのだ」と解釈して従った"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』の(の)ように「九平次から偽の借用書で金を騙し取られた汚名を晴らすための儀式だ」と解釈して従った", "『耳なし芳一(みみなしほういち)』の(の)ように「全身に般若心経を書き写し、両耳だけをちぎり取られないための防壁だ」と解釈して従った", "『山椒魚(さんしょううお)』の(の)ように「岩屋の出入り口に蛙を何年間も強制的に閉じ込め、衰弱させるための監禁だ」と解釈して従った"],
    "english": "Every time they walked deeper down the hallway, grand doors appeared, with 'orders' written on them one after another: 'Remove your tiepin,' 'Remove your tie,' 'Leave all metal belongings here.' The gentlemen accumulated self-serving interpretations, thinking 'Because noble people come here, the manners are extremely strict,' and left behind even their knives and pistols.",
    "japanese": "扉の「注文」はエスカレートし、財布やナイフ、銃まで置いていくよう指示されます。紳士たちは「高貴なサロンだからマナーが厳しい」と騙され続け、丸腰になっていきます。",
    "explanation": {
      "en": "They rationalized the demands as signs of an upscale establishment: '「高貴な(こうきな)お方たちが(おかたちがあ)いらっしゃるから、マナーが(まなーが)非常に(ひじょうに)厳しいのだ(きびしいのだ)」とどこまでも...'.",
      "ja": "文章の中に「紳士たちは、『高貴なお方たちがいらっしゃるから、マナーが非常に厳しいのだ』とどこまでも自分たち都合のよい解釈を重ね、ナイフやピストルまでも置いていってしまうのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_154",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ついに(ついに)最後の(さいごの)扉の前で(とびらのまえで)、「壺の(つぼの)なかの(なかの)塩や(しおや)酢を(すお)体に(からだに)よく(よく)塗り込んで(ぬりこんで)ください」「頭に(あたまに)クリームを(くりーむお)たっぷり(たっぷり)塗ってください(ぬってください)」というあまりにも奇妙な(きみょうな)注文(ちゅうもん)に直面した(ちょくめんした)。二人は(ふたりは)ここで(ここで)ようやく(ようやく)、「自分たちが(じぶんたちが)西洋料理の(せいようりょうりの)肉として(にくとして)食べられ(たべられ)、山猫たちに(やまねこたちに)調理されようと(ちょうりされようと)している(している)」という恐ろしい(おそろしい)真実(しんじつ)に気づき(きづき)、あまりの(あまりの)恐怖に(きょうふに)顔が(かおが)くしゃくしゃに(くしゃくしゃに)なり(なり)、ガタガタと(がたがたと)震え出す(ふるえだす)のだった。",
    "pronunciation": "ついに さいご の とびら の まえ で、つぼ の なかの しお や す を からだ に よく ぬりこんでください...",
    "question": "塩や酢を体に塗り、頭にクリームを塗る注文に直面した二人が、ついに気づいたあまりにも恐ろしい真実とは何でしたか。",
    "answers": ["自分たちが西洋料理の肉として、山猫たちに調理されて食べられようとしているという真実"],
    "wrong_answers": ["『放浪記(ほうろうき)』の(の)ように「石川啄木の短歌の悲しいメッセージに従い、深夜にろうそくの火で詩を書き殴らねばならないという真実」", "『草枕(くさまくら)』の(の)ように「那美の表情に憐れみが浮かんだため、直ちに非人情の芸術を完成させて都電に乗らねばならないという真実」", "『風土(ふうど)』の(の)ように「自分たちの性格がモンスーン型、砂漠型、牧場型のどれであるかを和辻哲郎に分析されるという真実」"],
    "english": "At last, before the final door, they confronted the extremely bizarre order: 'Rub the salt and vinegar inside the jar well onto your body,' 'Apply plenty of cream onto your head.' Here, the two finally realized the terrifying truth—'we are about to be eaten as meat for Western cuisine and cooked by wildcats'—their faces crumpling in extreme terror and starting to shiver violently.",
    "japanese": "「塩や酢を体に塗りこめ」という怪しすぎる指示に至り、二人はようやく「自分たちが料理（食材）として食われようとしている」事実に気づき、恐怖のあまり顔面蒼白となります。",
    "explanation": {
      "en": "They realized they were the ingredients, not the customers: '「自分たちが(じぶんたちが)西洋料理の(せいようりょうりの)肉として(にくとして)食べられ(たべられ)、山猫たちに(やまねこたちに)調理されようと(ちょうりされようと)している(している)」...'.",
      "ja": "文章の中に「二人はここでようやく、『自分たちが西洋料理の肉として食べられ、山猫たちに調理されようとしている』という恐ろしい真実に気づき、あまりの恐怖に顔がくしゃくしゃになり、ガタガタと震え出すのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_155",
    "type": "reading",
    "category": "graded_reader",
    "passage": "扉の(とびらの)奥から(おくから)「早く(はやく)お入り(おはいり)、お皿も(おさらも)箸も(はしも)用意して(よういして)待っているよ(まっているよ)」と山猫の(やまねこの)声が(こえが)し、絶体絶命と(ぜったいぜつめいと)なった二人の(ふたりの)もとへ(もとへ)、残された(のこされた)猟犬たちが(りょうけんたちが)突如(とつじょ)飛び込んできて(とびこんできて)山猫たちを(やまねこたちお)激しく(はげしく)撃退した(げきたいした)。紳士たちは(しんしたちは)九死に一生を得て(きゅうしにいっしょうをえて)助かった(たすかった)ものの、恐怖で(きょうふで)「引き裂かれた(ひきさかれた)紙くずの(かみくずの)ようになった(ようになった)二人の(ふたりの)くしゃくしゃの(くしゃくしゃの)顔(かお)」は、東京へ(とうきょうへ)戻っても(もどっても)二度と(にどと)元には(もとには)戻らなかった(もどらなかった)。賢治の(けんじの)風刺精神が(ふうしせいしんが)光る(ひかる)傑作の(けっさくの)結末である。",
    "pronunciation": "とびら の おく から はやく おはいり おさら も はし も ようい して まっているよ と やまねこ の こえ が し...",
    "question": "九死に一生を得て東京に戻った二人の紳士の「顔」は、最終的にどうなりましたか。",
    "answers": ["恐怖のあまり紙くずのようにくしゃくしゃになった顔は、二度と元には戻らなかった"],
    "wrong_answers": ["『痴人の愛(ちじんのあい)』の(の)「譲治」のように「ナオミの足に踏まれて、この上ない恍惚とした美しい顔になった」", "『外科室(げかしつ)』の(の)「雅子夫人」のように「高峰医師の麻酔なしのメスにより、微笑みながら安らかに眠る顔になった」", "『曾根崎心中(そねざきしんじゅう)』の(の)ように「お初と抱き合って曾根崎の森の松の木の下で、喉を突いて血だらけの顔になった」"],
    "english": "While a voice from behind the door said 'Come in quickly, we've prepared plates and chopsticks and are waiting,' their abandoned hounds suddenly burst in and fiercely drove the wildcats away. Although the gentlemen narrowly escaped with their lives, their crumpled faces, which had become 'like torn scraps of paper' from terror, never returned to normal even after they returned to Tokyo. The brilliant conclusion of Kenji's satiric spirit.",
    "japanese": "間一髪、生還した猟犬たちが山猫を撃退し命拾いします。しかし極限の恐怖によってクシャクシャに縮んだ二人の顔は、東京へ戻っても二度と復元しませんでした。",
    "explanation": {
      "en": "Their faces remained permanently crumpled from shock: '「引き裂かれた(ひきさかれた)紙くずの(かみくずの)ようになった(ようになった)二人の(ふたりの)くしゃくしゃの(くしゃくしゃの)顔(かお)」は...二度と(にどと)元には(もとには)戻らなかった(もどらなかった)...'.",
      "ja": "文章の中に「九死に一生を得て助かったものの、恐怖で『引き裂かれた紙くずのようになった二人のくしゃくしゃの顔』は、東京へ戻っても二度と元には戻らなかった」とあります。"
    }
  }
];

const story32 = [
  {
    "id": "gr_n1_156",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『更級日記(さらしなにっき)』は、平安時代(へいあんじだい)の中期(ちゅうき)に菅原孝標女(すがわらのたかすえのむすめ)によって書かれた(かかれた)、少女時代の(しょうじょじだいの)ファンタジー(ふぁんたじー)への(への)憧れと(あこがれと)、過酷な(かこくな)現実の(げんじつの)人生の(じんせいの)哀愁を(あいしゅうお)綴った(つづった)かな日記文学(にっきぶんがく)の(の)最高峰(さいこうほう)である。東国の(とうごくの)果てである(はてである)上総国(かずさのくに)（現在の(げんざいの)千葉県(ちばけん)）で(で)育った(そだった)幼い(おさない)著者は(ちょしゃは)、「早く(はやく)都の(みやこの)京都へ(きょうとへ)行って(いって)、そこにある(そこにある)無数の(むすうの)物語を(ものがたりお)すべて(すべて)読み耽りたい(よみふけりたい)」と、等身大の(とうしんだいの)仏像に(ぶつぞうに)毎日(まいにち)お祈りして(おいのりして)いたのだった。",
    "pronunciation": "さらしなにっき は、へいあんじだい の ちゅうき に すがわらのたかすえのむすめ によって かかれた、しょうじょじだい の...",
    "question": "『更級日記』の著者である菅原孝標女は、幼少期に東国の果てで、等身大の仏像に毎日どのような熱いお祈りをしていましたか。",
    "answers": ["都（京都）へ行って、そこにあるたくさんの「物語」をすべて読み耽りたいというお祈り"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』の(の)ように「お初の足を床下から喉に押し当てて、曾根崎の森の松の木の下で心中したいというお祈り」", "『蟹工船(かにこうせん)』の(の)ように「博光丸の船底の糞壺から脱出し、浅川監督に対して激しいストライキを率いたいというお祈り」", "『注文の多い料理店(ちゅうもんのおおいりょうりてん)』の(の)ように「山奥の山猫軒に入って、体に塩や酢を塗り込んで食べられたいというお祈り」"],
    "english": "'Sarashina Diary' (Sarashina Nikki) is a peak of kana diary literature written by the daughter of Sugawara no Takasue in the mid-Edo (actually mid-Heian) period, chronicling her childhood longing for fantasy and the sorrow of her harsh real life. Raised in the remote eastern province of Kazusa (modern Chiba Prefecture), the young author prayed daily to a life-sized Buddhist statue: 'I want to go to the capital, Kyoto, quickly, and lose myself reading all the countless stories there.'",
    "japanese": "菅原孝標女による平安女流日記の傑作『更級日記』。上総国（千葉）の田舎で育った少女が、「都へ行って『源氏物語』などのロマンスを読み漁りたい」と仏像に祈る場面から始まります。",
    "explanation": {
      "en": "She prayed to go to Kyoto and read all the stories: '「早く(はやく)都の(みやこの)京都へ(きょうとへ)行って(いって)...無数の(むすうの)物語を(ものがたりお)すべて(すべて)読み耽りたい(よみふけりたい)」と...'.",
      "ja": "文章の中に「東国の果てである上総国（現在の千葉県）で育った幼い著者は、『早く都の京都へ行って、そこにある無数の物語をすべて読み耽りたい』と、等身大の仏像に毎日お祈りしていたのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_157",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ついに(ついに)父親の(ちちおやの)任期が(にんきが)終了し(しゅうりょうし)、著者は(ちょしゃは)憧れの(あこがれの)都へ(みやこへ)と家族と(かぞくと)共に(ともに)旅立つ(たびだつ)ことができた。東海道を(とうかいどうお)何日も(なんにちも)かけて(かけて)上る(のぼる)長い(ながい)旅路の(たびじの)なかで(なかで)、十四歳(じゅうよんさい)の少女は(しょうじょは)、駿河の国で(するがのくにで)見上げた(みあげた)「富士山(ふじさん)」の(の)雪を(ゆきお)冠した(かんした)神聖な(しんせいな)姿と(すがたと)、「根元から(ねもとから)細く(ほそく)立ち上る(たちのぼる)紫色の(むらさきいろの)煙の(けむりの)美しさ(うつくしさ)」に深く(ふかく)感動し(かんどうし)、その詩的な(してきな)感動を(かんどうお)日記に(にっきに)美しく(うつくしく)書き留める(かきとめる)のだった。",
    "pronunciation": "ついに ちちおや の にんき が しゅうりょう し、ちょしゃ は あこがれ の みやこ へ と かぞく と ともに たびだつ...",
    "question": "上京する長い旅路の途中で、駿河の国を通った著者が深く感動して日記に書き留めた自然の光景は何でしたか。",
    "answers": ["富士山の雪を冠した神聖な姿と、その根元から立ち上る紫色の煙の美しさ"],
    "wrong_answers": ["『雪国(ゆきぐに)』の(の)ように「国境の長いトンネルを抜けた先の夜の底が白くなった温泉街の光景」", "『暗夜行路(あんやこうろ)』の(の)ように「鳥取県の大山(だいせん)の頂上付近で大自然と一体になり超脱に達する光景」", "『放浪記(ほうろうき)』の(の)ように「女給として働く深夜の東京の路地裏で、ろうそくの火で詩を書きなぐる光景」"],
    "english": "Finally, her father's term of office ended, and the author was able to set out for the longed-for capital with her family. During the long journey up the Tokaido road over many days, the 14-year-old girl was deeply moved in Suruga Province by the sacred snow-capped figure of Mount Fuji and the beauty of the purple smoke rising slenderly from its base, beautifully writing down her poetic impressions in her diary.",
    "japanese": "念願の上京の旅が実現。東海道を上る途中で目撃した富士山の偉容、そしてたなびく煙の美しさを瑞々しい感性で描写します。",
    "explanation": {
      "en": "She recorded the sacred beauty of Mount Fuji and its rising smoke: '駿河の国で(するがのくにで)見上げた(みあげた)「富士山(ふじさん)」の...「根元から(ねもとから)細く(ほそく)立ち上る(たちのぼる)紫色の(むらさきいろの)煙の(けむりの)美しさ(うつくしさ)」...'.",
      "ja": "文章の中に「駿河の国で見上げた『富士山』の雪を冠した神聖な姿と、『根元から細く立ち上る紫色の煙の美しさ』に深く感動し、その詩的な感動を日記に美しく書き留めるのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_158",
    "type": "reading",
    "category": "graded_reader",
    "passage": "都に(みやこに)到着した(とうちゃくした)著者は(ちょしゃは)、叔母から(おばから)「源氏物語の(げんじものがたりの)五十余巻(ごじゅうよかん)すべて」を(お)プレゼント(ぷぜんと)され、狂喜乱舞した(きょうきらんぶした)。彼女は(かのじょは)昼も(ひるも)夜も(よるも)帳の(とばりの)なかに(なかに)引きこもり(ひきこもり)、「私が(わたしが)光源氏に(ひかるげんじに)深く(ふかく)愛される(あいされる)美しい(うつくしい)夕顔の(ゆうがおの)姫君や(ひめぎみや)、浮舟の(うきふねの)君(きみ)のようになれたら(のようになれたら)どんなに(どんなに)幸せだろう(しあわせだろう)」と妄想し(もうそうし)、現実の(げんじつの)信仰や(しんこうや)将来の(しょうらいの)準備を(じゅんびお)一切(いっさい)忘れ去って(わすれさって)、物語の(ものがたりの)ファンタジーの(ふぁんたじーの)世界へ(せかいへ)と完全に(かんぜんに)耽溺していった(たんできしていった)。",
    "pronunciation": "みやこ に とうちゃく した ちょしゃ は、おば から げんじものがたり の ごじゅうよかん すべて を ぷれぜんと され...",
    "question": "叔母から『源氏物語』の五十余巻すべてを贈られた著者は、どのような精神状態になって物語の世界へ耽溺していきましたか。",
    "answers": ["光源氏に愛される姫君になりきる妄想をし、現実の信仰などをすべて忘れ去って耽溺した"],
    "wrong_answers": ["『痴人の愛(ちじんのあい)』の(の)「譲治」のように「ナオミの社交ダンスと英語のレッスン代を稼ぐために、電気技師として従順な奴隷になった」", "『耳なし芳一(みみなしほういち)』の(の)ように「安徳天皇の墓の前で般若心経を全身に書き、耳だけをむしり取られる妄想に怯えた」", "『蟹工船(かにこうせん)』の(の)ように「無法地帯の博光丸で浅川監督に対して大規模なストライキを実行する妄想に耽溺した」"],
    "english": "Arriving at the capital, the author was gifted the entire 'Tale of Genji' in over fifty volumes by her aunt, dancing with joy. Day and night, she withdrew inside the curtains, fantasizing 'How happy I would be if I could become the beautiful Yugao princess or Lady Ukifune, deeply loved by Hikaru Genji,' completely indulging in the fantasy world of stories, forgetting all real faith and preparation for the future.",
    "japanese": "都で叔母から『源氏物語』全巻を贈られ、「光源氏に愛されるヒロイン」になりきる妄想にふけり、現実を忘れて物語の世界へと耽溺します。",
    "explanation": {
      "en": "She was lost in romantic fantasy, ignoring the real world: '「私が(わたしが)光源氏に(ひかるげんじに)深く(ふかく)愛される...姫君...のようになれたら...」と妄想(もうそう)し、現実(げんじつ)の信仰(しんこう)や将来(しょうらい)の準備(じゅんび)を一切(いっさい)忘れ去って...'.",
      "ja": "文章の中に「彼女は昼も夜も帳のなかに引きこもり、『私が光源氏に深く愛される美しい夕顔の姫君や、浮舟の君のようになれたらどんなに幸せだろう』と妄想し、現実の信仰や将来の準備を一切忘れ去って、物語のファンタジーの世界へと完全に耽溺していった」とあります。"
    }
  },
  {
    "id": "gr_n1_159",
    "type": "reading",
    "category": "graded_reader",
    "passage": "しかし、年齢を(ねんれいお)重ねる(かさねる)につれて(につれて)、著者の(ちょしゃの)前に(まえに)過酷な(かこくな)現実の(げんじつの)人生が(じんせいが)次々に(つぎつぎに)立ち塞がった(たちふさがった)。愛する(あいする)姉や(あねや)母親の(ははおやの)死、遅すぎた(おそすぎた)宮仕えでの(みやづかえでの)孤独と(こどくと)気まずさ(きまずさ)、そして(および)ようやく(ようやく)結婚した(けっこんした)夫の(おっとの)突然の(とつぜんの)病死(びょうし)。現実の(げんじつの)人生における(じんせいにおける)これらの(これらの)深い(ふかい)悲哀と(ひあいて)喪失の(そうしつの)なかで(なかで)、著者は(ちょしゃは)自分が(じぶんが)かつて(かつて)物語の(ものがたりの)虚構の(きょこうの)美しさばかり(うつくしさばかり)を追い求めていた(おいもとめていた)ことの(ことの)「迷い(まよい)」に(に)気づき(きづき)始める(はじめる)のだった。",
    "pronunciation": "しかし、ねんれい を かさねる につれて、ちょしゃ の まえ に かこくな げんじつ の じんせい が つぎつぎに...",
    "question": "都での華やかな物語の世界から、著者が現実の「迷い」に気づき始めるきっかけとなった、彼女を襲った過酷な出来事は何でしたか。",
    "answers": ["姉や母親の死、宮仕えでの孤独、そして結婚した夫の突然の病死などの深い悲哀と喪失"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』の(の)ように「親友の九平次から金を騙し取られ、詐欺師として衆人の前で殴り倒されたこと」", "『注文の多い料理店(ちゅうもんのおおいりょうりてん)』の(の)ように「山奥の山猫軒で、体に塩や酢を塗ってクリームを塗る注文を強要されたこと」", "『外科室(げかしつ)』の(の)ように「高峰医師の手による麻酔なしの手術を受け、その日のうちに絶命したこと」"],
    "english": "However, as she grew older, the harsh realities of life stood in her way one after another: the deaths of her beloved sister and mother, the loneliness and awkwardness of her late service at court, and the sudden illness and death of the husband she finally married. Amidst these deep sorrows and losses in real life, she began to realize the 'delusion' of her past pursuit of only the fictitious beauty of stories.",
    "japanese": "しかし、姉や母の死、宮仕えの孤独、そして遅く結婚した夫との死別など、過酷な現実が襲い、彼女は「物語への耽溺」が甘い迷妄であったと悟らされます。",
    "explanation": {
      "en": "Sorrow and loss forced her to wake up from her romantic fantasies: '愛する(あいする)姉や(あねや)母親の(ははおやの)死、遅すぎた(おそすぎた)宮仕えでの(みやづかえでの)孤独...夫の(おっとの)突然の(とつぜんの)病死(びょうし)...「迷い(まよい)」に(に)気づき(きづき)始める...'.",
      "ja": "文章の中に「愛する姉や母親の死、遅すぎた宮仕えでの孤独と気まずさ、そしてようやく結婚した夫の突然の病死。現実の人生におけるこれらの深い悲哀と喪失のなかで、著者は自分がかつて物語の虚構の美しさばかりを追い求めていたことの『迷い』に気づき始めるのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_160",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『更級日記(さらしなにっき)』の(の)結末において(けつまつにおいて)、夫を(おっとお)失い(うしない)孤独な(こどくな)晩年を(ばんねんお)送る(おくる)著者は(ちょしゃは)、仏教への(ぶっきょうへの)信仰に(しんこうに)心の(こころの)平穏を(へいおんお)求め(もとめ)ながら、「なぜ私は(わたしは)若い頃(わかいころ)、あんなに(あんなに)実体のない(じったいのない)物語の(ものがたりの)世界ばかりを(せかいばかりを)愛して(あいして)生きてしまったのだろう(いきてしまったのだろう)」と深い(ふかい)後悔と(こうかいと)哀愁を(あいしゅうお)持って(もって)振り返る(ふりかえる)。しかしその「美しき(うつくしき)迷い(まよい)」の軌跡こそが(きせきこそが)、千年の(せんねんの)時を超えて(ときおこえて)人々の(ひとびとの)共感を(きょうかんお)呼び(よび)続ける(つづける)傑作日記(けっさくにっき)となった理由(りゆう)なのである。",
    "pronunciation": "さらしなにっき の けつまつ において、おっと を うしない こどくな ばんねん を おくる ちょしゃ は...",
    "question": "『更級日記』の晩年の結末において、著者が若い頃の自分を振り返って抱いた、この日記のテーマを象徴する感慨は何ですか。",
    "answers": ["「なぜ実体のない物語の世界ばかりを愛して生きてしまったのだろう」という深い後悔と哀愁の感慨"],
    "wrong_answers": ["「やはり人生で最も幸福なのは、博光丸の船底でカニの缶詰を作ってストライキをすることだ」という闘争の感慨", "「来年の今月今夜の月を、私の涙で曇らせて見せるという復讐こそが真実の愛だ」という憎悪の感慨", "「那美と一緒に曾根崎の森の松の木の下で、喉を突いて心中することこそが究極の非人情だ」という芸術の感慨"],
    "english": "In the conclusion of 'Sarashina Diary,' the author, living a lonely old age after losing her husband, seeks peace of mind in Buddhist faith, reflecting with deep regret and sorrow: 'Why did I live my youth loving only that unsubstantial world of stories?' Yet, this very trajectory of 'beautiful delusion' is the reason this masterpiece diary continues to draw empathy across a thousand years.",
    "japanese": "晩年、夫に先立たれ孤独の中に生きる彼女は、仏教の祈りに平穏を求めつつ、物語に明け暮れた若い日を「儚い迷い」と静かに振り返り、日記を閉じます。",
    "explanation": {
      "en": "She reflected on her youth with sorrow, realizing the vanity of her fantasy obsession: '「なぜ私は(わたしは)若い頃(わかいころ)、あんなに(あんなに)実体のない(じったいのない)物語の(ものがたりの)世界ばかりを(せかいばかりを)愛して(あいして)生きてしまったのだろう」と深い(ふかい)後悔(こうかい)と哀愁(あいしゅう)...'.",
      "ja": "文章の中に「夫を失い孤独な晩年を送る著者は、仏教への信仰に心の平穏を求めながら、『なぜ私は若い頃、あんなに実体のない物語の世界ばかりを愛して生きてしまったのだろう』と深い後悔と哀愁を持って振り返る」とあります。"
    }
  }
];

const story33 = [
  {
    "id": "gr_n1_161",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『若菜集(わかなしゅう)』は、明治時代(めいじじだい)に島崎藤村(しまざきとうそん)によって書かれた(かかれた)、日本の(にほんの)近代浪漫主義詩歌(きんだいろまんしゅぎしいか)の(の)輝かしい(かがやかしい)幕開けを(まくあけお)告げた(つげた)不朽の(ふきゅうの)処女詩集(しょじょししゅう)である。特に(とくに)その中の(なかの)「初恋(はつこい)」は、「まだあげ初めし(あげそめし)前髪の(まえがみの) 林檎の(りんごの)もとに(もとに)見えしとき(みえしとき) 前にさしたる(まえにさしたる)花櫛の(はなぐしの) 花ある君と(はなあるきみと)思ひけり(おもいけり)」というあまりにも美しく(うつくしく)清らかな(きよらかな)文語体の(ぶんごたいの)詩で(しで)始まる(はじまる)、日本で(にほんの)最も(もっとも)愛され続けている(あいされつづけている)初恋の(はつこいの)バイブルである。",
    "pronunciation": "わかなしゅう は、めいじじだい に しまざきとうそん によって かかれた、にほん の きんだい ろまんしゅぎ しいか の...",
    "question": "島崎藤村の『若菜集』に収録されているあまりにも有名な詩「初恋」は、どのような非常に美しい書き出しで始まりますか。",
    "answers": ["「まだあげ初めし前髪の 林檎のもとに見えしとき」という文語体の詩"],
    "wrong_answers": ["「智に働けば角が立つ、情に棹させば流される、意地を通せば窮屈だ」という詩", "「この世の名残り、夜も旅、行く野辺の秋の露の消え去る運命」という心中前の道行の詩", "「はたらけどはたらけど猶わが生活楽にならざり、ぢっと手を見る」という放浪生活の悲しい詩"],
    "english": "'Seedlings' (Wakana-shu) is an immortal debut poetry collection written by Toson Shimazaki in the Meiji period, announcing the brilliant dawn of modern Japanese romantic poetry. In particular, 'First Love' (Hatsukoi) within it is the most continuously beloved bible of first love in Japan, beginning with the extremely beautiful and pure literary style verse: 'When you, with your hair just newly swept up, appeared beneath the apple tree, I thought of you, with the flower-adorned comb in your hair, as a flower itself.'",
    "japanese": "島崎藤村の処女詩集『若菜集』。その中の白眉「初恋」は、「まだあげ初めし前髪の…」という清純で音楽的な調べに満ちた、日本近代ロマン主義文学の不滅の記念碑的抒情詩です。",
    "explanation": {
      "en": "The passage cites the famous starting verse of the poem Hatsukoi: '「まだあげ初めし(あげそめし)前髪の(まえがみの) 林檎の(りんごの)もとに(もとに)見えしとき(みえしとき)...」...'.",
      "ja": "文章の中に「特にその中の『初恋』は、『まだあげ初めし前髪の 林檎のもとに見えしとき 前にさしたる花櫛の 花ある君と思ひけり』というあまりにも美しく清らかな文語体の詩で始まる」とあります。"
    }
  },
  {
    "id": "gr_n1_162",
    "type": "reading",
    "category": "graded_reader",
    "passage": "詩の(しの)なかで(なかで)描かれる(えがかれる)「林檎(りんご)」は(は)、少年の(しょうねんの)目から(めから)見た(みた)少女の(しょうじょの)瑞々しい(みずみずしい)若さと(わかさと)美しさ(うつくしさ)、そして(および)目覚めかけた(めざめかけた)「愛の(あいの)甘美さ(かんびさ)」を象徴して(しょうちょうして)いる。まだ大人に(おとなに)なりきらない(なりきらない)前髪の(まえがみの)少女が(しょうじょが)、林檎の(りんごの)木の下で(このしたで)差し出した(さしだした)白い(しろい)手と(てと)、そこに実る(みのる)薄紅の(うすべにの)秋の(あきの)果実(かじつ)は、言葉にできない(ことばにできない)少年の(しょうねんの)魂の(たましいの)ときめきを(ときめきお)見事に(みごとに)表現して(ひょうげんして)いるのだった。",
    "pronunciation": "し の なか で えがかれる りんご は、しょうねん の め から みた しょうじょ の みずみずしい...",
    "question": "藤村の「初恋」において、林檎の木の下で差し出されたリンゴの果実と白い手は何を象徴し表現していますか。",
    "answers": ["少女の瑞々しい若さと美しさ、および言葉にできない少年の魂のときめき"],
    "wrong_answers": ["『痴人の愛(ちじんのあい)』の(の)「ナオミ」のように「社交ダンスと英語を習って、譲治の家計を徹底的に浪費するモダンガールの肉体支配」", "『蟹工船(かにこうせん)』の(の)ように「極寒のカムチャツカの海で、浅川監督が労働者の命よりも優先して製造したカニの缶詰」", "『耳なし芳一(みみなしほういち)』の(の)ように「般若心経を書き忘れたため、怨霊の武士によって引きちぎられる盲目法師の両耳」"],
    "english": "The 'apple' depicted in the poem symbolizes the fresh youth and beauty of the girl seen from the boy's eyes, and the awakening 'sweetness of love.' The white hand stretched out by the young girl under the apple tree, and the pale red autumn fruit ripening there, beautifully expressed the indescribable fluttering of the boy's soul.",
    "japanese": "薄紅のリンゴの果実は、少年の前に現れた少女のピュアな魅力と、初めて目覚めた「性愛（エロス）の目覚め」を瑞々しく象徴するシンボルです。",
    "explanation": {
      "en": "The apple symbolizes the boy's fluttering heart and the girl's youth: '少女の(しょうじょの)瑞々しい(みずみずしい)若さと(わかさと)美しさ(うつくしさ)...言葉にできない(ことばにできない)少年の(しょうねんの)魂の(たましいの)ときめきを...'.",
      "ja": "文章の中に「少年の目から見た少女の瑞々しい若さと美しさ、そして目覚めかけた『愛の甘美さ』を象徴している。…言葉にできない少年の魂のときめきを見事に表現しているのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_163",
    "type": "reading",
    "category": "graded_reader",
    "passage": "続く(つづく)第二連(だいにれん)と第三連において(だいさんれんにおいて)、「やさしく(やさしく)白き(しろき)手を(てお)のべて(のべて) 薄紅の(うすべにの)秋の(あきの)実に(みに)人(ひと)に(に)わたせし(わたせし)」「わがこころなきためいきの その髪の毛にかかるとき たのしき恋の盃を 君が情に酌みしかな」とうたわれる。少年の(しょうねんの)無意識の(むいしきの)ため息が(ためいきが)少女の(しょうじょの)黒髪に(くろかみに)触れた(ふれた)瞬間(しゅんかん)、二人の(ふたりの)あいだには(あいだには)「たのしき(たのしき)恋の(こいの)盃を(さかずきお)酌み交わす(くみかわす)」ような(ような)深い精神の(せいしんの)交流と(こうりゅうと)ロマンチックな(ろまんちっくな)陶酔が(とうすいが)もたらされたのだった。",
    "pronunciation": "つづく だいにれん と だいさんれん において、やさしく しろき て を のべて うすべに の あき の み に...",
    "question": "少年のため息が少女の髪に触れた瞬間、二人の間にもたらされたロマンチックな陶酔はどのようにうたわれていますか。",
    "answers": ["「たのしき恋の盃を 君が情に酌みしかな」という深い精神の交流と陶酔"],
    "wrong_answers": ["「この蜘蛛の糸は俺のものだ！降りろと叫び、その瞬間に地獄の血の池へ落ちていく」という冷酷な陶酔", "「全身に般若心経を隙間なく書き写したが、耳だけをちぎり取られて天下に名声が広まる」という怪奇な陶酔", "「麻酔なしでメスを胸部に突き刺して手術を行い、私はあなたを愛して死にますと微笑む」という凄惨な陶酔"],
    "english": "In the following second and third stanzas, it is sung: 'Gently stretching out a white hand, delivering the pale red autumn fruit to another,' and 'When my involuntary sigh brushed against your hair, I drank the cup of delightful love poured by your affection.' The moment the boy's unconscious sigh touched the girl's black hair, a deep spiritual communion and romantic intoxication were brought between them, as if 'sharing a delightful cup of love.'",
    "japanese": "少年の吐息が少女の黒髪にふれあう一瞬、二人の魂は「恋の盃」を交わすような至高の精神の交感に浸されます。",
    "explanation": {
      "en": "The poem expresses their spiritual connection through romantic metaphors: '「わがこころなきためいきの その髪の毛にかかるとき たのしき恋の盃を 君が情に酌みしかな」...'.",
      "ja": "文章の中に「『わがこころなきためいきの その髪の毛にかかるとき たのしき恋の盃を 君が情に酌みしかな』とうたわれる。…二人のあいだには『たのしき恋の盃を酌み交わす』ような深い精神の交流とロマンチックな陶酔がもたらされたのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_164",
    "type": "reading",
    "category": "graded_reader",
    "passage": "そして(そして)第四連(だいよんれん)において(において)、「林檎の(りんごの)畑の(はたけの)樹のしたに(このしたに) おのづから(おのづから)なる(なる)細道は(ほそみちは) 誰が踏みそめしかたみぞと(たがふみそめしかたみぞと) 問ふ(とう)こそこなたの(こそこなたの)恋しけれ(こいしけれ)」と締めくくられる(しめくくられる)。林檎の(りんごの)木の下に(このしたに)自然と(しぜんと)できた(できた)細い(ほそい)道(みち)のように、二人の(ふたりの)心の中に(こころのなかに)自然と(しぜんと)通じ合った(つうじあった)「恋の(こいの)軌跡(きせき)」を(を)「誰が(だれが)最初に(さいしょに)踏んで(ふんで)作った(つくった)のだろう(のだろう)」と恥じらいながら(はじらいながら)問いかける(といかける)少女の(しょうじょの)姿は(すがたは)、極限の(きょくげんの)抒情性を(じょじょうせいお)誇っている(ほこっている)。",
    "pronunciation": "そして だいよんれん において、りんご の はたけ の このしたに おのずから なる ほそみち は...",
    "question": "詩の最後の第四連において、林檎の木の下に自然にできた「細道」を何に例えて問いかける少女の姿がうたわれていますか。",
    "answers": ["二人の心の中に自然と通じ合った「恋の軌跡」"],
    "wrong_answers": ["『無法地帯(むほうちたい)』の(の)「博光丸」のように、カニの缶詰加工工場の労働者がストライキを決意して逃げ出す「脱出の経路」", "『曾根崎心中(そねざきしんじゅう)』の(の)「お初と徳兵衛」のように、曾根崎の天神の森で割腹自殺をするために歩く「心中への道行」", "『更級日記(さらしなにっき)』の(の)「菅原孝標女」のように、東国の果てから都へ物語を読みに行くために通る「富士山を望む東海道」"],
    "english": "And in the final fourth stanza, it concludes: 'The narrow path naturally formed beneath the trees of the apple orchard—asking whose first steps left this keepsake, that inquiry itself makes you so dear.' Like the narrow path naturally worn under the apple trees, the figure of the girl shyly asking 'Who first stepped here to make this?' about the 'locus of love' naturally connected in their hearts boasts the ultimate lyricism.",
    "japanese": "リンゴの木の下に自然とできた「細道」。それをお互いの心に通じた「恋路」に重ね、「誰が最初に踏みそめたのかしら」と恥じらう少女の姿で締めくくられます。",
    "explanation": {
      "en": "The pathway beneath the trees represents the naturally formed path of their love: '二人の(ふたりの)心の中に(こころのなかに)自然と(しぜんと)通じ合った(つうじあった)「恋の(こいの)軌跡(きせき)」...'.",
      "ja": "文章の中に「林檎の木の下に自然とできた細い道のように、二人の心の中に自然と通じ合った『恋の軌跡』を『誰が最初に踏んで作ったのだろう』と恥じらいながら問いかける少女の姿は、極限の抒情性を誇っている」とあります。"
    }
  },
  {
    "id": "gr_n1_165",
    "type": "reading",
    "category": "graded_reader",
    "passage": "島崎藤村が(しまざきとうそんが)『若菜集(わかなしゅう)』を通じて(つうじて)提示した(ていじした)この「初恋(はつこい)」の(の)世界は(せかいは)、それまでの(それまでの)江戸時代的な(えどじだいてきな)「個人の(こじんの)恋愛や(れんあいや)感情の(かんじょうの)抑圧(よくあつ)」を打ち破り(うちやぶり)、近代日本において(において)「自分自身の(じぶんじしんの)感情(かんじょう)を美しく(うつくしく)肯定し(こうていし)、表現する(ひょうげんする)」という「自我の(じごの)覚醒(かくせい)」をもたらした(もたらした)歴史的(れきしてき)大傑作(だいけっさく)である。その格調(かくちょう)高く(たかく)美しい(うつくしい)日本語の(にほんごの)響きは(ひびきは)、今なお現代の(げんだいの)国語教育の(こくごきょういくの)なかでも(なかでも)燦然と(さんぜんと)輝き続けている(かがやきつづけている)。",
    "pronunciation": "しまざきとうそん が わかなしゅう を つうじて ていじ した この はつこい の せかい は...",
    "question": "島崎藤村の「初恋」が、日本近代文学史において果たした、最も偉大な歴史的役割は何でしたか。",
    "answers": ["江戸時代的な感情の抑圧を破り、個人の自由な感情の肯定と「自我の覚醒」をもたらしたこと"],
    "wrong_answers": ["『放浪記(ほうろうき)』の(の)ように「石川啄木の短歌を想起しつつ、男に依存せずに自分のペン一本で大金を手に入れる自立を示したこと」", "『風土(ふうど)』の(の)ように「人間の主観的・歴史的関係の表現としての風土を、モンスーン、砂漠、牧場の三つに分類したこと」", "『草枕(くさまくら)』の(の)ように「智に働けば角が立つ世の中を逃れ、那美の表情に憐れみが浮かぶのを待って非人情の画を描くこと」"],
    "english": "The world of 'First Love' presented by Toson Shimazaki through 'Seedlings' shattered the Edo-period 'suppression of personal romance and emotions,' bringing about the 'awakening of the self'—beautifully affirming and expressing one's own feelings in modern Japan. The highly dignified and beautiful resonance of its Japanese language still shines brilliantly in modern national language education.",
    "japanese": "それまでの儒教的な封建的感情の抑圧を打破し、自由な個人の恋愛感情を最も清純な形と言葉で肯定した、「自我の誕生」を示す日本近代文学史上の金字塔です。",
    "explanation": {
      "en": "Toson's Hatsukoi broke traditional moral suppression to champion individual emotional awakening: '江戸時代的な(えどじだいてきな)「個人の(こじんの)恋愛や(れんあいや)感情の(かんじょうの)抑圧(よくあつ)」を打ち破り(うちやぶり)...「自我の(じごの)覚醒(かくせい)」をもたらした...'.",
      "ja": "文章の中に「それまでの江戸時代的な『個人の恋愛や感情の抑圧』を打ち破り、近代日本において『自分自身の感情を美しく肯定し、表現する』という『自我の覚醒』をもたらした歴史的大傑作である」とあります。"
    }
  }
];

const story34 = [
  {
    "id": "gr_n1_166",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『富嶽百景(ふがくひゃっけい)』は、昭和時代(しょうわじだい)に太宰治(だざいおさむ)によって書かれた(かかれた)、自身の(じしんの)精神的(せいしんてき)低迷からの(ていめいからの)再生の(さいせいの)軌跡(きせき)と、富士山(ふじさん)との(との)ユーモラス(ゆーもらす)で(で)哀愁に(あいしゅうに)満ちた(みちた)交感を(こうかんお)瑞々しく(みずみずしく)描いた(えがいた)日本随筆文学の(にほんずいひつぶんがくの)最高峰の(さいこうほうの)名作(めいさく)である。太宰は(だざいは)、生活の(せいかつの)荒廃から(こうはいから)逃れ(のがれ)、精神の(せいしんの)平穏を(へいおんお)取り戻す(とりもどす)ために、山梨県の(やまなしけんの)御坂峠にある(みさかとうげにある)静かな(しずかな)宿・「天下茶屋(てんかちゃや)」へと(へと)長期の(ちょうきの)滞在に(たいざいに)出かける(でかける)のだった。",
    "pronunciation": "ふがくひゃっけい は、しょうわじだい に だざいおさむ によって かかれた、じしん の せいしんてき ていめい からの...",
    "question": "『富嶽百景』において、太宰治が生活の荒廃から逃れ、精神の再生を図るために長期滞在した山梨県の宿の名前は何ですか。",
    "answers": ["天下茶屋(てんかちゃや)"],
    "wrong_answers": ["那古井(なごい)温泉宿", "天満屋(てんまや)", "阿弥陀寺(あみだじ)"],
    "english": "'One Hundred Views of Mount Fuji' (Fugaku Hyakkei) is a masterpiece of Japanese essay literature written by Osamu Dazai in the Showa period, vividly depicting the locus of his recovery from mental depression and his humorous, sorrowful communion with Mount Fuji. To escape his ruined lifestyle and regain mental peace, Dazai went for a long stay at a quiet inn called 'Tenkachaya' on the Misaka Pass in Yamanashi Prefecture.",
    "japanese": "太宰治の昭和期の代表的随筆『富嶽百景』。私生活の破綻と精神の危機に瀕した太宰が、師の井伏鱒二の紹介で山梨の御坂峠の宿「天下茶屋」にこもり、再生を図ります。",
    "explanation": {
      "en": "The passage names the inn where Dazai stayed: '山梨県の(やまなしけんの)御坂峠にある(みさかとうげにある)静かな(しずかな)宿・「天下茶屋(てんかちゃや)」...'.",
      "ja": "文章の中に「精神の平穏を取り戻すために、山梨県の御坂峠にある静かな宿・『天下茶屋』へと長期の滞在に出かけるのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_167",
    "type": "reading",
    "category": "graded_reader",
    "passage": "天下茶屋(てんかちゃや)の二階から(にかいから)見上げる(みあげる)富士山(ふじさん)は(は)あまりにも巨大(きょだい)だったが、世間が(せけんが)「美しい(うつくしい)、神聖だ(しんせいだ)」と一律に(いちりつに)大絶賛する(だいぜっさんする)態度に(たいどに)対し(たいし)、あまのじゃくな太宰は(だざいは)「まるで風呂屋の(ふろやの)ペンキ画の(ぺんきがの)ようだ」「俗で(ぞくで)間が抜けている(まがぬけている)」と悪口を(わるくちお)叩いた(たたいた)。しかし(しかし)、どんなに(どんなに)毒舌を(どくぜつお)吐いても(はいても)、部屋を(へやお)開ける(あける)と眼前に(がんぜんに)圧倒的な(あっとうてきな)存在感で(そんざいかんで)そびえ立つ(そびえたつ)富士山から(ふじさんから)は、どうしても(どうしても)目を(めお)そらす(そらす)ことができないのだった。",
    "pronunciation": "てんかちゃや の にかい から みあげる ふじさん は あまりにも きょだい だった が、せけん が うつくしい...",
    "question": "天下茶屋から見える巨大な富士山に対し、あまのじゃくな太宰はどのような特徴的な毒舌を吐いて悪口を言いましたか。",
    "answers": ["「まるで風呂屋のペンキ画のようだ」「俗で間が抜けている」という悪口"],
    "wrong_answers": ["『注文の多い料理店(ちゅうもんのおおいりょうりてん)』の(の)ように「体に塩や酢を塗り、頭にクリームを塗らねば食い殺される不気味な山猫軒のようだ」という悪口", "『痴人の愛(ちじんのあい)』の(の)ように「社交ダンスや英語を習って家計を徹底的に浪費する、悪魔的なナオミの肉体のようだ」という悪口", "『曾根崎心中(そねざきしんじゅう)』の(の)ように「お初の足を床下から喉に押し当てて、曾根崎の森で剃刀で心中する徳兵衛のようだ」という悪口"],
    "english": "The view of Mount Fuji from the second floor of Tenkachaya was immense, but Dazai, contrarian as ever, criticized the public's uniform adoration of it as 'beautiful' and 'sacred,' complaining that it was 'just like a public bathhouse paint-job' and 'vulgar and spacing out.' However, no matter how much sarcasm he spat, he could not avert his eyes from Mount Fuji, which towered with an overwhelming presence right before his eyes whenever he opened the room.",
    "japanese": "宿の二階から堂々と見える富士に対し、へそ曲がりの太宰は「風呂屋のペンキ画だ」「俗で、間が抜けている」と悪態をつきますが、その存在感に圧倒されます。",
    "explanation": {
      "en": "Dazai dismissively described Mount Fuji as a cheap bathhouse painting: 'あまのじゃくな太宰は(だざいは)「まるで風呂屋の(ふろやの)ペンキ画の(ぺんきがの)ようだ」「俗で(ぞくで)間が抜けている(まがぬけている)」と悪口を(わるくちお)叩いた(たたいた)...'.",
      "ja": "文章の中に「あまのじゃくな太宰は『まるで風呂屋のペンキ画のようだ』『俗で間が抜けている』と悪口を叩いた」とあります。"
    }
  },
  {
    "id": "gr_n1_168",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある霧の(きりの)深い日(ふかいひ)、宿の(やどの)娘の(むすめの)お見合いの(おみあいの)付き添いとして(つきそいとして)、太宰は(だざいは)師である(しである)井伏鱒二と(いぶしますじと)共に(ともに)近くの(ちかくの)山に(やまに)登った(のぼった)。濃霧の(のうむの)なかで(なかで)山頂に(さんちょうに)立った(たった)瞬間(しゅんかん)、突如(とつじょ)霧が(きりが)一気に(いっきに)晴れ(はれ)、眼前に(がんぜんに)神聖な(しんせいな)富士山が(ふじさんが)その全貌を(ぜんぼうお)現した(あらわした)。それを見た(みた)井伏と(いぶしと)太宰は(だざいは)、言葉を(ことばお)失って(うしなって)ただ無言で(むごんで)立ち尽くし(たちつくし)、自然の(しぜんの)偉大さと(いだいさと)自分たちの(じぶんたちの)存在の(そんざいの)小ささを(ちいささお)深く(ふかく)噛みしめる(かみしめる)のだった。二人の(ふたりの)友情と(ゆうじょうと)富士が(ふじが)交錯する(こうさくする)美しい(うつくしい)場面(ばめん)である。",
    "pronunciation": "ある きり の ふかいひ、やど の むすめ の おみあい の つきそい として、だざい は し である いぶしますじ と...",
    "question": "お見合いの付き添いで井伏鱒二と共に山へ登った太宰が、山頂で突然霧が晴れて富士山が現れた際に、とった行動は何でしたか。",
    "answers": ["言葉を失って、ただ無言で富士山を見つめて立ち尽くした"],
    "wrong_answers": ["『放浪記(ほうろうき)』の(の)ように「石川啄木の短歌を大声で吟じ、深夜のろうそくの火で詩を書きなぐり始めた」", "『耳なし芳一(みみなしほういち)』の(の)ように「全身に般若心経を書き写し、両耳だけをちぎり取って富士山に投げつけた」", "『外科室(げかしつ)』の(の)ように「全身麻酔の使用を拒絶した伯爵夫人のために、麻酔なしでメスを突き刺して執刀した」"],
    "english": "On a very foggy day, as an escort for the inn girl's matchmaking meeting, Dazai climbed a nearby mountain with his mentor, Masuji Ibuse. The moment they stood on the peak in dense fog, the mist suddenly cleared all at once, revealing the sacred Mount Fuji in its entirety right before their eyes. Seeing this, Ibuse and Dazai lost their words, simply standing in silence, chewing deeply on the greatness of nature and the smallness of their own existence.",
    "japanese": "井伏と太宰が峠でお見合いの付き添いとして山に登った際、霧が一瞬で晴れて富士が神々しく現れ、二人は圧倒されて無言で立ち尽くす、ユーモラスで美しい名シーンです。",
    "explanation": {
      "en": "They stood in wordless awe as the fog cleared to reveal the mountain: '井伏と(いぶしと)太宰は(だざいは)、言葉を(ことばお)失って(うしなって)ただ無言で(むごんで)立ち尽くし(たちつくし)...'.",
      "ja": "文章の中に「それを見た井伏と太宰は、言葉を失ってただ無言で立ち尽くし、自然の偉大さと自分たちの存在の小ささを深く噛みしめるのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_169",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある夕方(ゆうがた)、峠から(とうげから)バスに(ばすに)乗った(のった)太宰は(だざいは)、一緒に(いっしょに)乗っていた(のっていた)貧しい(まずしい)身なりの(みなりの)母娘(おやこ)の(の)幼い(おさない)少女が(しょうじょが)、「あ、富士山(ふじさん)が見える(みえる)！」と歓喜して(かんきして)窓を(まどお)指さす(ゆびさす)姿を(すがたお)目にした(めにした)。少女の(しょうじょの)無邪気で(むじゃきで)純粋な(じゅんすいな)喜びに(よろこびに)触れた(ふれた)瞬間(しゅんかん)、太宰の(だざいの)心の中に(こころのなかに)あった(あった)ねじくれた(ねじくれた)あまのじゃくな精神は(せいしんは)消え去り(きえさり)、彼は(かれは)「富士には(ふじには)月見草が(つきみそうが)よく(よく)似合う(にあう)」という、日本随筆文学史上に(にほんずいひつぶんがくしじょうに)残る(のこる)あまりにも美しい(うつくしい)不朽の(ふきゅうの)名文を(めいぶんお)心に(こころに)刻む(きざむ)のだった。",
    "pronunciation": "ある ゆうがた、とうげ から ばす に のった だざい は、いっしょ に のっていた まずしい みなり の おやこ...",
    "question": "バスに乗った太宰が、貧しい少女が富士山を見つけて喜ぶ姿を見て、心に刻んだあまりにも美しい不朽の名フレーズは何ですか。",
    "answers": ["「富士には月見草がよく似合う」というフレーズ"],
    "wrong_answers": ["「智に働けば角が立つ、情に棹させば流される、意地を通せば窮屈だ」というフレーズ", "「この蜘蛛の糸は俺のものだ！降りろ！と叫び、その瞬間に糸が切れて地獄に落ちる」というフレーズ", "「お前はさっきから何を考えているのかと問い、今でもお前を怒ってはいないさと答える」というフレーズ"],
    "english": "One evening, taking a bus from the pass, Dazai witnessed a young girl from a poorly-dressed mother-daughter duo shouting with joy, 'Ah, I can see Mount Fuji!' pointing out the window. The moment he touched the girl's innocent and pure joy, the twisted, contrary spirit inside Dazai's heart vanished, and he engraved on his mind the extremely beautiful, immortal line in the history of Japanese essay literature: 'To Mount Fuji, the evening primrose is well suited.'",
    "japanese": "バスで乗り合わせた貧しい少女が、車窓から富士を発見して歓喜する清らかな姿を見て、太宰の心の屈折は消滅。「富士には月見草がよく似合う」という不朽の金言が誕生します。",
    "explanation": {
      "en": "The sight of the girl's pure joy inspired Dazai's most famous line: '彼は(かれは)「富士には(ふじには)月見草が(つきみそうが)よく(よく)似合う(にあう)」という...不朽の(ふきゅうの)名文(めいぶん)...'.",
      "ja": "文章の中に「少女の無邪気で純粋な喜びに触れた瞬間、太宰の心の中にあったねじくれたあまのじゃくな精神は消え去り、彼は『富士には月見草がよく似合う』という、日本随筆文学史上に残るあまりにも美しい不朽の名文を心に刻むのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_170",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『富嶽百景(ふがくひゃっけい)』の(の)結末において(けつまつにおいて)、太宰は(だざいは)富士山という(ふじさんという)偉大で(いだいな)動じない(どうじない)自然環境(しぜんかんきょう)と(と)、自分自身の(じぶんじしんの)弱く(よわく)滑稽だが(こっけいだが)愛おしい(いとおしい)人生(じんせい)を優しく(やさしく)調和(ちょうわ)させ、再び(ふたたび)前を向いて(まえをむいて)東京へ(とうきょうへ)戻る(もどる)決意(けつい)を固める(かためる)のだった。自嘲と(じちょうと)ユーモア(ゆーもあ)、そして(および)人間への(にんげんへの)深い(ふかい)愛を(あいを)格調高い(かくちょうたかい)文体で(ぶんたいで)描いた(えがいた)この随筆は(ずいひつは)、太宰文学の(だざいぶんがくの)真骨頂として(しんこっちょうとして)今なお何万回も(なんまんかいも)読み継がれている(よみつがれている)。",
    "pronunciation": "ふがくひゃっけい の けつまつ において、だざい は ふじさん という いだい で どうじない しぜんかんきょう と...",
    "question": "『富嶽百景』の結末において、富士山との交感を経た太宰が下した、彼の再生を示す決意は何でしたか。",
    "answers": ["自分自身の弱い人生を自然と調和させ、再び前を向いて東京へ戻るという決意"],
    "wrong_answers": ["『痴人の愛(ちじんのあい)』の(の)「譲治」のように「ナオミの忠実な奴隷となり、東京へ戻って正式に結婚して足蹴にされる」という決意", "『曾根崎心中(そねざきしんじゅう)』の(の)お初のように「徳兵衛と抱き合って曾根崎の森の松の木の下で、剃刀で心中して絶命する」という決意", "『無法地帯(むほうちたい)』の(の)労働者のように「博光丸の船底で浅川監督に対して再びストライキを敢行し、軍隊に逮捕される」という決意"],
    "english": "In the conclusion of 'One Hundred Views of Mount Fuji,' Dazai gently harmonized the grand, unmoving natural environment of Mount Fuji with his own weak, comical, yet beloved life, reinforcing his resolve to look forward and return to Tokyo. This essay, depicting self-deprecation, humor, and deep love for humanity in a highly dignified style, is read over and over again as the true essence of Dazai's literature.",
    "japanese": "堂々とそびえる富士に生を肯定された太宰は、自らの滑稽で愛おしい生の歩みを愛し、再び筆をとって前進する再生の意思を固めて東京へ帰還します。",
    "explanation": {
      "en": "Dazai reconciled with his fragile life and resolved to return to Tokyo: '自分自身の(じぶんじしんの)弱く(よわく)滑稽だが(こっけいだが)愛おしい(いとおしい)人生(じんせい)を優しく(やさしく)調和(ちょうわ)させ、再び(ふたたび)前を向いて(まえをむいて)東京へ(とうきょうへ)戻る(もどる)決意(けつい)...'.",
      "ja": "文章の中に「太宰は富士山という偉大で動じない自然環境と、自分自身の弱く滑稽だが愛おしい人生を優しく調和させ、再び前を向いて東京へ戻る決意を固めるのだった」とあります。"
    }
  }
];

const story35 = [
  {
    "id": "gr_n1_171",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『濹東綺譚(ぼくとうきたん)』は、昭和初期(しょうわしょき)に永井荷風(ながいかふう)によって書かれた(かかれた)、日本耽美主義文学の(にほんたんびしゅぎぶんがくの)極致にして(きょくちにして)、失われゆく(うしなわれゆく)江戸の(えどの)下町情緒を(したまちじょじょうお)美しく(うつくしく)描いた(えがいた)自伝的(じでんてき)傑作小説(けっさくしょうせつ)である。荷風の(かふうの)分身である(ぶんしんである)老作家・大江拓は(おおえたくは)、濹東の(ぼくとうの)私娼街・玉の井の(たまのいの)迷路のような(めいろのような)路地を(ろじお)散策していた(さんさくしていた)。そこで(そこで)突如(とつじょ)激しい(はげしい)夕立に(ゆうだちに)見舞われた(みまわれた)拓は(たくは)、見知らぬ(みしらぬ)若い(わかい)娼婦・お雪から(おゆきから)一本の(いっぽんの)傘を(かさお)差し掛けられる(さしかけられる)のだった。これが、二人の(ふたりの)運命的な(うんめいてきな)出会い(であい)だった。",
    "pronunciation": "ぼくとうきたん は、しょうわしょき に ながいかふう によって かかれた、にほん たんびしゅぎ ぶんがく の...",
    "question": "『濹東綺譚』の冒頭において、老作家の大江拓と、娼婦のお雪はどのような劇的状況で出会いましたか。",
    "answers": ["玉の井の迷路のような路地で、突如激しい夕立に見舞われて傘を差し掛けられた状況"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』の(の)ように「お初のいる天満屋の床下に忍び込み、足先で心中を約束した状況」", "『蟹工船(かにこうせん)』の(の)ように「博光丸の船底の糞壺と呼ばれる部屋で、浅川監督から鞭で殴打された状況」", "『注文の多い料理店(ちゅうもんのおおいりょうりてん)』の(の)ように「山奥の西洋料理店・山猫軒で、体に塩や酢を塗り込むよう指示された状況」"],
    "english": "'A Strange Tale from East of the River' (Bokuto Kitan) is a peak of Japanese aesthetic literature and an autobiographical masterpiece novel written by Kafu Nagai in the early Showa period, beautifully depicting the vanishing Edo downtown atmosphere. The elderly writer Taku Oe, Kafu's alter ego, was strolling through the maze-like alleys of Tamanoi, a red-light district east of the Sumida River. Suddenly caught in a violent evening shower, Taku was offered an umbrella by a young courtesan, Oyuki. This was their fateful encounter.",
    "japanese": "永井荷風の晩年の代表作『濹東綺譚』。下町の裏通り「玉の井」をさまよう老作家の大江拓が、突然の夕立の中、若い娼婦・お雪に一本の傘を差し掛けられた出会いから物語が紡がれます。",
    "explanation": {
      "en": "Taku Oe met Oyuki when she shared her umbrella during a sudden shower in Tamanoi: '濹東の(ぼくとうの)私娼街・玉の井...激しい(はげしい)夕立(ゆうだち)...お雪から(おゆきから)一本の(いっぽんの)傘を(かさお)差し掛けられる...'.",
      "ja": "文章の中に「老作家・大江拓は、濹東の私娼街・玉の井の迷路のような路地を散策していた。そこで突如激しい夕立に見舞われた拓は、見知らぬ若い娼婦・お雪から一本の傘を差し掛けられるのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_172",
    "type": "reading",
    "category": "graded_reader",
    "passage": "お雪は(おゆきは)拓を(たくお)同じ(おなじ)下町の(したまちの)平凡な(へいぼんな)商人だと(しょうにんだと)信じ込み(しんじこみ)、彼に(かれに)対して(たいして)飾り気のない(かざりきのない)無邪気で(むじゃきで)純粋な(じゅんすいな)親しみと(したしみと)愛を(あいお)寄せた(よせた)。拓もまた(たくもまた)、お雪の(おゆきの)住む(すむ)質素な(しっそな)二階の(にかいの)部屋に(へやに)通い(かよい)、彼女の(かのじょの)古風な(こふうな)優しさと(やさしさと)、近代化の(きんだいかの)波のなかで(なみのなかで)急速に(きゅうそくに)消え去ろうと(きえさろうと)している(している)古き良き(ふるきよき)「江戸情緒(えどじょうじょ)」の(の)面影に(おもかげに)深く(ふかく)癒されていく(いやされていく)のだった。",
    "pronunciation": "おゆき は たく を おなじ したまち の へいぼんな しょうにん だと しんじこみ、かれ に たいして...",
    "question": "お雪から平凡な商人だと思われていた大江拓は、お雪の部屋に通いながら、彼女の中にどのような美を見出して癒されていましたか。",
    "answers": ["急速に消え去ろうとしている古き良き「江戸情緒」の面影と優しさ"],
    "wrong_answers": ["『痴人の愛(ちじんのあい)』の(の)「ナオミ」のような、社交ダンスや英語を習って家計を徹底的に浪費するモダンガールの肉体支配", "『更級日記(さらしなにっき)』の(の)「菅原孝標女」のように、光源氏に愛されるために昼夜物語を耽読する少女の妄想", "『耳なし芳一(みみなしほういち)』の(の)ように、平家物語を歌う安徳天皇の墓の前で般若心経を書くためのオカルト幻想"],
    "english": "Oyuki believed Taku was a simple merchant from the same downtown, showing him an unadorned, innocent, and pure familiarity and love. Taku, too, visited her simple second-floor room, deeply healed by her old-fashioned kindness and the shadow of the good old 'Edo atmosphere' that was rapidly vanishing amidst the wave of modernization.",
    "japanese": "お雪は拓をただの商人だと思い、純情な親しみを注ぎます。拓もお雪の住処に通い、激変する東京から失われつつある江戸情緒の美に心酔します。",
    "explanation": {
      "en": "Taku found solace in the remnants of the Edo era preserved in Oyuki's nature: '彼女の(かのじょの)古風な(こふうな)優しさと(やさしさと)...消え去ろうと(きえさろうと)している...「江戸情緒(えどじょうじょ)」の(の)面影...'.",
      "ja": "文章の中に「拓もまた、お雪の住む質素な二階の部屋に通い、彼女の古風な優しさと、近代化の波のなかで急速に消え去ろうとしている古き良き『江戸情緒』の面影に深く癒されていくのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_173",
    "type": "reading",
    "category": "graded_reader",
    "passage": "お雪は(おゆきは)拓を(たくお)深く(ふかく)愛する(あいする)ようになり、「お前さんの(おまえさんの)本当の(ほんとうの)妻に(つまに)なりたい。商売を(しょうばいお)辞めて(やめて)一緒に(いっしょに)暮らしたい(くらしたい)」と健気な(けなげな)愛を(あいお)告白した(こくはくした)。しかし、拓は(たくは)自分が(じぶが)すでに(すでに)老い先短い(おいさきみじかい)孤独な(こどくな)作家であり(さっかであり)、若く(わかく)貧しい(まずしい)彼女の(かのじょの)人生を(じんせいお)本当に(ほんとうに)引き受ける(ひきうける)ことはできないと自責した(じせきした)。二人の(ふたりの)あいだには(あいだには)、社会的な(しゃかいてきな)境界と(きょうかいと)世代の(せだいの)壁による(かべによる)哀しい(かなしい)沈黙が(ちんもくが)流れる(ながれる)のだった。",
    "pronunciation": "おゆき は たく を ふかく あいする ように なり、おまえさん の ほんとう の つま に なりたい...",
    "question": "お雪から「本当の妻になりたい」と愛を告白された大江拓が、その愛を本当に引き受けることができないと自責した理由は何ですか。",
    "answers": ["自分がすでに老い先短い孤独な作家であり、若い彼女の人生を背負えないため"],
    "wrong_answers": ["『放浪記(ほうろうき)』の(の)ように「石川啄木の短歌の教えに従い、深夜にろうそくの火で詩を書き殴る放浪生活に戻らねばならないため」", "『草枕(くさまくら)』の(の)ように「那美の表情に憐れみが浮かんだため、直ちに非人情の芸術を完成させて都電に乗らねばならないため」", "『無法地帯(むほうちたい)』の(の)ように「博光丸の船底で浅川監督に対して再びストライキを敢行し、軍隊に逮捕される運命にあるため」"],
    "english": "Oyuki grew to love Taku deeply, bravely confessing, 'I want to be your real wife. I want to quit this trade and live with you.' However, Taku reproached himself, knowing that he was already an elderly, solitary writer with not much time left, and could not truly take responsibility for her young, poor life. A sorrowful silence flowed between the two due to social boundaries and the wall of generations.",
    "japanese": "「あなたの妻になりたい」と健気に誓うお雪に対し、拓は自らが老いた作家であり、彼女の未来を背負えないことを痛感し、苦悩します。",
    "explanation": {
      "en": "Taku felt too old and isolated to accept responsibility for Oyuki's future: '自分が(じぶが)すでに(すでに)老い先短い(おいさきみじかい)孤独な(こどくの)作家であり(さっかであり)、若く(わかく)貧しい(まずしい)彼女の(かのじょの)人生を(じんせいお)本当に(ほんとうに)引き受ける(ひきうける)ことはできないと自責した...'.",
      "ja": "文章の中に「しかし、拓は自分がすでに老い先短い孤独な作家であり、若く貧しい彼女の人生を本当に引き受けることはできないと自責した」とあります。"
    }
  },
  {
    "id": "gr_n1_174",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『濹東綺譚(ぼくとうきたん)』の(の)最大の特徴は(とくちょうは)、蚊帳の(かやの)吊られた(つられた)お雪の(おゆきの)部屋の(へやの)情緒や(じょうちょや)、路地裏の(ろじうらの)ドブ川(どぶがわ)、夕暮れの(ゆうぐれの)路地に(ろじに)漂う(ただよう)蚊取り線香の(かとりせんこうの)煙などの(けむりなどの)美的な(びてきな)自然・風俗描写にある(ふうぞくびょうしゃにある)。荷風は(かふうは)、失われゆく(うしなわれゆく)大正・明治の(たいしょうめいじの)東京の(とうきょうの)「日陰の(ひかげの)美(び)」を(を)哀切な(あいせつな)筆致で(ひっちで)描き(えがき)、そこに(そこに)生きる(いきる)社会的に(しゃかいてきに)疎外された(そがいされた)弱き(よわき)女たちの(おんなたちの)優しさを(やさしさお)永遠に(えいえんに)文学の中に(ぶんがくのなかに)刻み込んだ(きざみこんだ)のだった。",
    "pronunciation": "ぼくとうきたん の さいだい の とくちょう は、かや の つられた おゆき の へや の じょうちょ や...",
    "question": "荷風が『濹東綺譚』を通じて、哀切な筆致で文学の中に永遠に刻み込もうとした「美」の対象は何でしたか。",
    "answers": ["失われゆく東京の「日陰の美」と、そこに生きる社会的弱者である女たちの優しさ"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』の(の)ように「お初の足を喉に押し当てて、曾根崎の森の松の木の下で剃刀で喉を突く凄惨な心中美」", "『耳なし芳一(みみなしほういち)』の(の)ように「平家一門の安徳天皇の墓の前で、鬼火に囲まれて般若心経を書き忘れた耳をちぎられる怪奇美」", "『外科室(げかしつ)』の(の)ように「全身麻酔を拒絶した伯爵夫人が、高峰医師のメスで胸を裂かれながら愛を叫んで死ぬ猟奇美」"],
    "english": "The most significant feature of 'A Strange Tale from East of the River' lies in its aesthetic descriptions of nature and customs—the atmosphere of Oyuki's room where a mosquito net hangs, the ditch river in the alleys, the smoke of mosquito coils drifting in the dusk. Kafu drew the vanishing 'beauty of the shade' of Taisho and Meiji Tokyo with a sorrowful touch, eternally engraving in literature the kindness of those socially marginalized, weak women.",
    "japanese": "蚊帳の吊られた部屋、蚊取り線香、夕立。荷風の耽美的で優雅な散文は、近代化の中で消えゆく東京の「日陰の美学」と哀愁を見事に捉えています。",
    "explanation": {
      "en": "Kafu immortalized the marginalized beauty and warmth of the red-light district: '失われゆく(うしなわれゆく)大正・明治の(たいしょうめいじの)東京の(とうきょうの)「日陰の(ひかげの)美(び)」...弱き(よわき)女たちの(おんなたちの)優しさ...'.",
      "ja": "文章の中に「荷風は、失われゆく大正・明治の東京の『日陰の美』を哀切な筆致で描き、そこに生きる社会的に疎外された弱き女たちの優しさを永遠に文学の中に刻み込んだのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_175",
    "type": "reading",
    "category": "graded_reader",
    "passage": "物語の(ものがたりの)悲しい(かなしい)結末において(けつまつにおいて)、大江拓は(おおえたくは)自分の(じぶんの)本当の(ほんとうの)名前や(なまえお)身分を(みぶんお)お雪に(おゆきに)一切(いっさい)明かさない(あかさない)まま、静かに(しずかに)玉の井の(たまのいの)街から(まちから)姿を(すがたお)消し(けし)、二度と(にどと)彼女の(かのじょの)前に(まえに)現れる(あらわれる)ことはなかった。お雪が(おゆきが)彼を(かれお)いつまでも(いつまでも)路地裏で(ろじうらで)待ち続ける(まちつづける)であろう(であろう)哀切な(あいせつな)余韻と(よいんと)、やがて(やがて)戦争の(せんそうの)空襲で(くうしゅうで)完全に(かんぜんに)灰に(はいに)なる玉の井の(たまのいの)運命を(うんめいお)予感させる(よかんさせる)、日本文学史上(にほんぶんがくしじょう)最高の(さいこうの)ノスタルジーと(のすたるじーと)哀愁に(あいしゅうに)満ちた(みちた)結末である。",
    "pronunciation": "ものがたり の かなしい けつまつ において、おおえたく は じぶん の ほんとう の なまえ や...",
    "question": "『濹東綺譚』の悲しくも美しい結末において、大江拓がお雪に対してとった最期の行動と、物語が残す余韻は何ですか。",
    "answers": ["本当の身分を明かさないまま静かに姿を消し、お雪が待ち続ける哀切な余韻とノスタルジーを残した"],
    "wrong_answers": ["『痴人の愛(ちじんのあい)』の(の)「譲治」のように「ナオミと正式に結婚し、彼女の愛人たちと同居して足蹴にされる生活を始めた」", "『山椒魚(さんしょううお)』の(の)ように「お雪を岩屋の出入り口に閉じ込め、今でも怒ってはいないという和解の言葉を聞いた」", "『無法地帯(むほうちたい)』の(の)ように「博光丸の船底でストライキを率い、海軍の駆逐艦に逮捕されてシベリアへ流された」"],
    "english": "In the story's sad conclusion, Taku Oe quietly vanished from the streets of Tamanoi without ever revealing his true name or identity to Oyuki, never to appear before her again. Accompanied by the sorrowful resonance of Oyuki waiting for him endlessly in the alleyways, and hinting at the fate of Tamanoi to be completely turned to ashes by wartime air raids, it is a conclusion filled with the highest nostalgia and sorrow in the history of Japanese literature.",
    "japanese": "正体を伏せたまま、お雪の前から静かに消えていく拓。お雪が待ち続けるであろう切なさと、やがて戦争で灰塵に帰す玉の井の宿命を予感させる、ノスタルジーの極致です。",
    "explanation": {
      "en": "Taku disappeared without revealing his true self, leaving her waiting: '自分の(じぶんの)本当の(ほんとうの)名前や(なまえお)身分を(みぶんお)お雪に(おゆきに)一切(いっさい)明かさない(あかさない)まま、静かに...姿を(すがたお)消し(けし)...'.",
      "ja": "文章の中に「大江拓は自分の本当の名前や身分をお雪に一切明かさないまま、静かに玉の井の街から姿を消し、二度と彼女の前に現れることはなかった。お雪が彼をいつまでも路地裏で待ち続けるであろう哀切な余韻と...」とあります。"
    }
  }
];

// Append them to the cache object under n1
cache.n1['31'] = story31;
cache.n1['32'] = story32;
cache.n1['33'] = story33;
cache.n1['34'] = story34;
cache.n1['35'] = story35;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log("Successfully appended stories 31 to 35 for N1 to cache!");
