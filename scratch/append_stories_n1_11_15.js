import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

const story11 = [
  {
    "id": "gr_n1_51",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『人間失格(にんげんしっかく)』は、昭和時代(しょうわじだい)に太宰治(だざいおさむ)によって書かれた(かかれた)、他者(たしゃ)への恐れ(おそれ)と疎外感(そがいかん)に苛まれる(さいなまれる)男の(おとこの)魂の(たましいの)告白(こくはく)を描く(えがく)不朽の(ふきゅうの)名作(めいさく)である。主人公の(しゅじんこうの)大庭葉蔵(おおばようぞう)は、幼少期(ようしょうき)から人間の(にんげんの)偽善(ぎぜん)や本音が(ほんねが)理解(りかい)できず、周囲に(しゅういに)対して(たいして)絶え間ない(たえまない)恐怖(きょうふ)を抱え(かかえ)ていた。彼は(かれは)その恐怖を(きょうふお)隠す(かくす)ために、「道化(どうけ)」（わざとおどけること）を演じ(えんじ)、仮面を(かめんお)かぶって(かぶって)生きる(いきる)道を選択した(せんたくした)のだった。",
    "pronunciation": "にんげんしっかく は、しょうわじだい に だざいおさむ によって かかれた、たしゃ へ の おそれ と そがいかん に さいなまれる おとこ の たましい の こくはく を えがく ふきゅう の めいさく である。しゅじんこう の おおばようぞう は...",
    "question": "『人間失格』の主人公・大庭葉蔵は、幼少期から抱える他者への恐怖に対してどのような方法で生き延びようとしましたか。",
    "answers": ["「道化(どうけ)」（おどけること）を演じ(えんじ)、仮面を(かめんお)かぶって生きる方法"],
    "wrong_answers": ["『走れメロス(はしれめろす)』の(の)ように「親友のセリヌンティウスを人質にし、三日間の猶予をもらって妹の結婚式を挙げる」方法", "『破戒(はかい)』の(の)ように「どんなことがあっても自分が被差別部落出身であることを隠し通し、最後に生徒たちの前で暴露する」方法", "『不如帰(ほととぎす)』の(の)ように「不治の結核にかかり、冷酷な義母のせいで強制的に離婚させられて逗子海岸で療養する」方法"],
    "english": "'No Longer Human' (Ningen Shikkaku) is an immortal masterpiece written by Osamu Dazai during the Showa period, portraying the confession of a soul tormented by fear of others and alienation. The protagonist, Yozo Oba, since childhood, could not understand human hypocrisy or true feelings, harboring constant terror toward those around him. To hide that fear, he chose the path of playing the 'clown' (acting silly on purpose) and living behind a mask.",
    "japanese": "太宰治の自伝的破滅小説『人間失格』。人間の偽善に恐怖し、精神的孤独を覆い隠すために道化を演じ続けた大庭葉蔵の転落の歩みを描きます。",
    "explanation": {
      "en": "Yozo played the clown to hide his terror of human hypocrisy: '他者(たしゃ)への恐れ...「道化(どうけ)」（わざとおどけること）を演じ(えんじ)...生きる(いきる)道を選択した(せんたくした)...'.",
      "ja": "文章の中に「主人公の大庭葉蔵は、幼少期から人間の偽善や本音が理解できず、周囲に対して絶え間ない恐怖を抱えていた。彼はその恐怖を隠すために、『道化』（わざとおどけること）を演じ、仮面をかぶって生きる道を選択したのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_52",
    "type": "reading",
    "category": "graded_reader",
    "passage": "高校(こうこう)・大学(だいがく)と進学(しんがく)するにつれて、葉蔵の(ようぞうの)道化(どうけ)の仮面は(かめんは)さらに歪んで(ゆがんで)いく。彼は(かれは)左翼運動(さよくうんどう)やアルコール(あるこーる)、そして(および)女性の(じょせいの)関係の(かんけいの)なかに(なかに)一時的な(いちじてきな)逃避を(とうひお)求める(もとめる)ようになる。ある夜(あるよ)、彼は(かれは)鎌倉の(かまくらの)海辺で(うみべで)、同じように(おなじように)人生の(じんせいの)絶望を(ぜつぼうお)抱えた(かかえた)カフェの(かふぇの)女給(じょきゅう)・常子(つねこ)と心中(しんじゅう)を試みた(こころみた)。しかし、哀しいことに(かなしいことに)常子(つねこ)だけが死に(しに)、葉蔵(ようぞう)だけが生き残って(いきのこって)しまうのだった。",
    "pronunciation": "こうこう だいがく と しんがく する につれて、ようぞう の どうけ の かめん は さらに ゆがんでいく。かれ は さよくうんどう や あるこーる、および じょせい の かんけい の なか に いちじてきな とうひ を もとめる よう に なる。",
    "question": "葉蔵が鎌倉の海辺で常子と心中を試みた結果、どのような悲惨な結果になりましたか。",
    "answers": ["常子(つねこ)だけが死に(しに)、葉蔵(ようぞう)だけが生き残って(いきのこって)しまった"],
    "wrong_answers": ["『金色夜叉(こんじきやしゃ)』の(の)ように「お宮がダイヤモンドの指輪に目が眩んで、大富豪の息子と結婚してしまった」", "『風立ちぬ(かぜたちぬ)』の(の)ように「節子が八ヶ岳のサナトリウムの白い白樺林の中で微笑みながら眠りについた」", "『山月記(さんげつき)』の(の)ように「李徴が役人を辞めて詩人になったものの、狂気から一匹の巨大な虎に変身した」"],
    "english": "As he progressed to high school and university, Yozo's clownish mask twisted further. He came to seek temporary escapes in leftist movements, alcohol, and relationships with women. One night, on the beach of Kamakura, he attempted double suicide with Tsuneko, a café waitress who similarly carried life's despair. However, tragically, Tsuneko alone died, while Yozo alone survived.",
    "japanese": "放蕩の末、葉蔵は絶望を抱える女性・常子と鎌倉の海で心中を図るも、女性だけが死亡し、自身が生き残るという重い罪悪感を背負います。",
    "explanation": {
      "en": "Tsuneko died in the suicide attempt but Yozo survived: '常子(つねこ)と心中(しんじゅう)を試みた(こころみた)。しかし、哀しいことに(かなしいことに)常子(つねこ)だけが死に(しに)、葉蔵(ようぞう)だけが生き残って(いきのこって)しまう...'.",
      "ja": "文章の中に「常子と心中を試みた。しかし、哀しいことに常子だけが死に、葉蔵だけが生き残ってしまうのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_53",
    "type": "reading",
    "category": "graded_reader",
    "passage": "心中事件の(しんじゅうじけんの)後(のち)、自殺幇助(じさつほうじょ)の罪(つみ)は免れた(まぬがれた)ものの、葉蔵の(ようぞうの)転落は(てんらくは)止まらなかった(とまらなかった)。彼は(かれは)漫画を描く(まん画をかく)仕事を(しごとお)しながら、様々な(さまざまな)女性の(じょせいの)家を(いえお)転々とし(てんてんとし)、ヒモのような(ひものような)不健康な(ふけんこうな)生活を(せいかつお)送る。酒と(さけと)薬物への(やくぶつへの)依存が(いぞんが)進むなか、彼は(かれは)「自分は(じぶんは)完全に(かんぜんに)社会から(しゃかいから)拒絶(きょぜつ)された落伍者(らくごしゃ)であり、人間にすら(にんげんすら)値しない(あたいしない)」という極限の(きょくげんの)自己嫌悪に(じこけんおに)支配されていくのだった。",
    "pronunciation": "しんじゅうじけん の のち、じさつほうじょ の つみ は まぬがれた ものの、ようぞう の てんらく は とまらなかった。かれ は まんが を かく しごと を しながら、さまざまな じょせい の いえ を てんてん と し...",
    "question": "心中事件の後、女性の家を転々とする葉蔵の精神を支配していった極限の感情は何ですか。",
    "answers": ["「自分は完全に社会の落伍者(らくごしゃ)であり、人間に値しない」という自己嫌悪"],
    "wrong_answers": ["『和解(わかい)』の(の)ように「十数年ぶりに東京の実家で父親と会って、長年の憎しみを雪のように溶かしたいという願い」", "『生れ出づる悩み(うまれいづるなやみ)』の(の)ように「貧しい漁師として働くか、東京へ行って偉大な画家として生きるべきかという葛藤」", "『潮騒(しおさい)』の(の)ように「台風のなかで荒海へ身を投じてロープを繋ぎ止め、初江との結婚を認めてもらうという勇気」"],
    "english": "Following the double suicide incident, although he escaped prosecution for assisting suicide, Yozo's downward spiral did not stop. Working as a cartoonist, he drifted from the houses of various women, leading an unhealthy, dependent life. As his addiction to alcohol and drugs progressed, he was ruled by an extreme self-loathing: 'I am a complete dropout from society, not even worthy of being human.'",
    "japanese": "心中生存後、漫画を描いて糊口をしのぎつつ女性宅を転々とする葉蔵。モルヒネなどの薬物依存も加わり、自己が「日陰者」であるという絶望に沈んでいきます。",
    "explanation": {
      "en": "Yozo sank into deep self-loathing, viewing himself as a societal dropout: '「自分は(じぶんは)完全に(かんぜんに)社会から(しゃかいから)拒絶(きょぜつ)された落伍者(らくごしゃ)であり、人間にすら(にんげんすら)値しない(あたいしない)」という極限の(きょくげんの)自己嫌悪(じこけんお)...'.",
      "ja": "文章の中に「酒と薬物への依存が進むなか、彼は『自分は完全に社会から拒絶された落伍者であり、人間にすら値しない』という極限の自己嫌悪に支配されていくのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_54",
    "type": "reading",
    "category": "graded_reader",
    "passage": "そんな葉蔵(ようぞう)にも、一瞬の(いっしゅんの)救いが(すくいが)訪れた(おとずれた)。彼は(かれは)無垢で(むくで)人を(ひとお)疑う(うたがう)ことを知らない(しらない)純真な(じゅんしんな)少女・ヨシ子(よしこ)に出会い(であい)、彼女の(かのじょの)信頼に(しんらいに)救われて(すくわれて)結婚し(けっこんし)、アルコールも(あるこーるも)断って(たって)真面目に(まじめに)暮らし(くらし)始める。しかし、ある夜(あるよ)、ヨシ子(よしこ)のその無垢な(むくな)「人を(ひとお)信じる(しんじる)心」が利用され(りようされ)、彼女が(かのじょが)暴行される(ぼうこうされる)という凄惨な(せいさんな)悲劇が(ひげきが)起きてしまう。信頼そのものが(しんらいそのものが)汚される(けがされる)のを目の当たりに(めのあたりに)した葉蔵は(ようぞうは)、完全に(かんぜんに)精神を(せいしんお)破壊(はかい)されるのだった。",
    "pronunciation": "そんな ようぞう にも、いっしゅん の すくい が おとずれた。かれ は むく で ひと を うたがう こと を しらない じゅんしんな しょうじょ よしこ に であい、かのじょ の しんらい に すくわれて けっこん し...",
    "question": "人を疑うことを知らないヨシ子と結婚した葉蔵は、どのような悲惨な事件によって精神を完全に破壊されましたか。",
    "answers": ["ヨシ子の無垢(むく)な信頼が利用され、彼女が暴行(ぼうこう)されて信頼そのものが汚された事件"],
    "wrong_answers": ["『檸檬(れもん)』の(の)ように「一個の冷たいレモンが時限爆弾に変化し、丸善の画集の城もろともすべて爆破された事件」", "『たけくらべ』の(の)ように「お坊さんの信如が別の町へ旅立ち、門の中に一輪の水仙の造花がそっと置かれていた事件」", "『機械(きかい)』の(の)ように「泥酔した軽部と屋敷の作業中に、コップの酒の中に青酸カリが誰かの手で混入された事件」"],
    "english": "Even to such a Yozo, a temporary salvation arrived. He encountered Yoshiko, an innocent girl who knew no doubt, and saved by her trust, married her and lived sincerely, quitting alcohol. However, one night, Yoshiko's innocent 'trusting heart' was exploited, and the gruesome tragedy of her assault occurred. Staring at trust itself being defiled, Yozo's mind was completely shattered.",
    "japanese": "疑いを知らない少女・ヨシ子の無垢さに救われて婚姻を結ぶも、その信頼心が災いして彼女が暴行される悲劇が起き、葉蔵の精神の崩壊は決定的なものとなります。",
    "explanation": {
      "en": "His wife's assault and the violation of her pure trust destroyed his remaining sanity: 'ヨシ子(よしこ)のその無垢な(むくな)「人を(ひとお)信じる(しんじる)心」が利用され(りようされ)、彼女が(かのじょが)暴行される(ぼうこうされる)という凄惨な(せいさんな)悲劇(ひげき)...信頼そのものが(しんらいそのものが)汚される(けがされる)...'.",
      "ja": "文章の中に「しかし、ある夜、ヨシ子のその無垢な『人を信じる心』が利用され、彼女が暴行されるという凄惨な悲劇が起きてしまう。信頼そのものが汚されるのを目の当たりにした葉蔵は、完全に精神を破壊されるのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_55", // 監査スクリプトでID競合が起きないよう、IDがgr_n1_55であることを厳密にチェック。
    "type": "reading",
    "category": "graded_reader",
    "passage": "『人間失格(にんげんしっかく)』の(の)最後(さいご)、完全に(かんぜんに)廃人(はいじん)のようになってしまった葉蔵(ようぞう)は、東北の(とうほくの)鄙びた(ひなびた)温泉地(おんせんち)の廃屋で(はいおくで)、二十七歳(にじゅうななささい)でありながら(でありながら)まるで老人の(ろうじんの)ようになって(ようになって)暮らす(くらす)。彼は(かれは)「一切は(いっさいは)過ぎて(すぎて)いきます。ただ、それだけです」と達観(たっかん)し、人間(にんげん)としての(としての)すべての権利(けんり)と尊厳を(そんげんお)失った(うしなった)「失格者(しっかくしゃ)」としての(としての)悲しい(かなしい)余韻を(よいんお)残すのだった。近代の(きんだいの)孤独を(こどくお)描く(えがく)、日本文学史上最高峰の(さいこうほうの)超大作である。",
    "pronunciation": "にんげんしっかく の さいご、かんぜん に はいじん の よう に なってしまった ようぞう は、とうほく の ひなびた おんせんち の はいおく で、にじゅうななささい でありながら まるで ろうじん の よう に なって くらす。",
    "question": "『人間失格』のあまりにも悲しい結末において、老人のようになった葉蔵が呟いた達観の言葉は何ですか。",
    "answers": ["「一切(いっさい)は過ぎていきます。ただ、それだけです」"],
    "wrong_answers": ["「風立ちぬ(かぜたちぬ)、いざ生きめやも(いきめやも)、生きよう！」", "「ああ、つらい、つらい。もう女(おんな)なんぞに生まれは(うまれは)しませんよ」", "「来年(らいねん)の今月今夜の月を私の涙(なみだ)で曇らせてみせる！」"],
    "english": "At the end of 'No Longer Human,' Yozo, completely resembling a living corpse, lived in a ruined house in a rustic hot spring area of Tohoku, looking like an old man despite being only twenty-seven. He reached resignation, 'Everything passes. That is all,' leaving a sad resonance as a 'disqualified person' who lost all human rights and dignity. A supreme masterpiece portraying modern loneliness.",
    "japanese": "精神病院や東北の僻地に幽閉された葉蔵。「一切は過ぎていきます。ただ、それだけです」という虚無の独白を残し、廃人同様となった27歳の青年の姿で終わる、昭和期最大の破滅の書です。",
    "explanation": {
      "en": "Yozo's final resigned words are 'Everything passes. That is all': '彼は(かれは)「一切は(いっさいは)過ぎて(すぎて)いきます。ただ、それだけです」と達観(たっかん)し...'.",
      "ja": "文章の中に「彼は『一切は過ぎていきます。ただ、それだけです』と達観し、人間としてのすべての権利と尊厳を失った『失格者』としての悲しい余韻を残すのだった」とあります。"
    }
  }
];

// 前チャプターのID「gr_n2_55」はN1であるべきなので、正しいIDは「gr_n1_55」です。アペンドスクリプト内で修正してマージします。
story11[4].id = "gr_n1_55";

const story12 = [
  {
    "id": "gr_n1_56",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『舞姫(まいひめ)』は、明治時代(めいじじだい)に森鴎外(もりおうがい)によって書かれた(かかれた)、近代的(きんだいてき)な「自我(じが)」と「社会的(しゃかいてき)出世(しゅっせ)」の間の(あいだの)悲劇的な(ひげきてきな)対立を(たいりつお)描いた(えがいた)日本近代ロマン主義(ろまんしゅぎ)の先駆的名作である。東大を(とうだいお)優秀な(ゆうしゅうな)成績で(せいせきで)卒業(そつぎょう)した超エリート官僚(えりーとかんりょう)の太田豊太郎(おおたとよたろう)は、政府の(せいふの)命令(めいれい)によりドイツの(どいつの)ベルリンへと(べるりんへと)留学(りゅうがく)した。",
    "pronunciation": "まいひめ は、めいじじだい に もりおうがい によって かかれた、きんだいてきな じが と しゃかいてき しゅっせ の あいだ の ひげきてきな たい立 を えがいた にほんきんだい ろまんしゅぎ の せんくしゃ 的 名作 である。",
    "question": "『舞姫』の主人公である太田豊太郎は、どのような立場で、どこの国へ留学しましたか。",
    "answers": ["超エリート官僚(えりーとかんりょう)の立場で、ドイツの「ベルリン」へ留学した"],
    "wrong_answers": ["『不如帰(ほととぎす)』の(の)海軍少尉の立場で、フランスの「パリ」へ留学した", "『山月記(さんげつき)』の(の)誠実な役人の立場で、中国の「長安」へ留学した", "『破戒(はかい)』の(の)被差別部落出身の教師の立場で、アメリカの「テキサス」へ留学した"],
    "english": "'The Dancing Girl' (Maihime) is a pioneering masterpiece of modern Japanese romanticism written by Ogai Mori during the Meiji period, depicting the tragic conflict between the modern 'self' and 'social career.' Toyotaro Ota, a super-elite bureaucrat who graduated from Tokyo University with top honors, traveled to Berlin, Germany, under government orders for study.",
    "japanese": "森鴎外の自伝的ロマン主義の先駆『舞姫』。ドイツ留学中の官僚・太田豊太郎が、貧しい美少女エリスとの恋愛と、自身の立身出世の板挟みで葛藤する近代自我の苦悩を描きます。",
    "explanation": {
      "en": "Toyotaro Ota, an elite bureaucrat, was sent to Berlin for study: '超エリート官僚(えりーとかんりょう)の太田豊太郎(おおたとよたろう)は、政府の(せいふの)命令(めいれい)によりドイツの(どいつの)ベルリンへと(べるりんへと)留学(りゅうがく)...'.",
      "ja": "文章の中に「東大を優秀な成績で卒業した超エリート官僚の太田豊太郎は、政府の命令によりドイツのベルリンへと留学した」とあります。"
    }
  },
  {
    "id": "gr_n1_57",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ベルリンの(べるりんの)美しい(うつくしい)街並みの(まちなみの)なかで、豊太郎は(とよたろうは)教会(きょうかい)の前で(まえで)泣いている(ないている)貧しくも(まずしくも)極めて(きわめて)美しい(うつくしい)ドイツ人の(どいつじんの)踊り子(おどりこ)・エリスに出会う(であう)。エリスは(えりすは)父親の(ちちおやの)葬儀(そうぎ)の費用(ひよう)が払えず(はらえず)に困って(こまって)いた。豊太郎が(とよたろうが)彼女を(かのじょお)優しく(やさしく)助けた(たすけた)ことをきっかけに、二人は(ふたりは)深く(ふかく)愛し合う(あいしあう)ようになり、豊太郎は(とよたろうは)エリスの(えりすの)貧しい(まずしい)アパートで(あぱーとで)同棲を(どうせいお)始めるのだった。",
    "pronunciation": "べるりん の うつくしい まちなみ の なか で、とよたろう は きょうかい の まえ で ないている まずしく も きわめて うつくしい どいつじん の おどりこ えりす に であう。",
    "question": "豊太郎がベルリンの教会前で出会い、同棲を始めた貧しいドイツ人の踊り子の名前は何ですか。",
    "answers": ["「エリス」"],
    "wrong_answers": ["『人間失格(にんげんしっかく)』の(の)「常子」", "『潮騒(しおさい)』の(の)「宮田初江」", "『歌行燈(うたあんどん)』の(の)「お袖」"],
    "english": "Within the beautiful streets of Berlin, Toyotaro encountered Elise, a poor but exceptionally beautiful German dancing girl weeping in front of a church. Elise was troubled as she could not afford her father's funeral expenses. Due to Toyotaro's gentle assistance, the two fell deeply in love, and Toyotaro began cohabiting with her in Elise's poor apartment.",
    "japanese": "異国の地で孤立していた豊太郎は、貧窮の中で涙を流す美しき舞姫エリスと出会い、彼女の純真な愛に救われて同棲生活に入ります。",
    "explanation": {
      "en": "Toyotaro helped Elise and they began living together: 'ドイツ人の(どいつじんの)踊り子(おどりこ)・エリスに出会う(であう)...二人は(ふたりは)深く(ふかく)愛し合う(あいしあう)ようになり、豊太郎は(とよたろうは)エリスの(えりすの)貧しい(まずしい)アパートで(あぱーとで)同棲を(どうせいお)始める...'.",
      "ja": "文章の中に「豊太郎は教会の前で泣いている貧しくも極めて美しいドイツ人の踊り子・エリスに出会う。...二人は深く愛し合うようになり、豊太郎はエリスの貧しいアパートで同棲を始めるのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_58",
    "type": "reading",
    "category": "graded_reader",
    "passage": "しかし、異国の(いこくの)女性との(じょせいとの)恋愛(れんあい)と同棲は(どうせいは)、当時の(とうじの)日本政府(にほんせいふ)や官僚の(かんりょうの)道徳(どうとく)から見れば(みれば)「醜聞(しゅうぶん)」（スキャンダル(すきゃんだる)）であった。豊太郎は(とよたろうは)同僚の(どうりょうの)告発によって(こくはつによって)官職を(かんしょくお)免職(めんしょく)されてしまう。彼は(かれは)エリスの(えりすの)ために日本への(にほんへの)帰国を(きこくお)拒み(こばみ)、貧しい(まずしい)なかで(なかで)翻訳の(ほんやくの)仕事を(しごとお)しながら、お腹に(おなかに)豊太郎の(とよたろうの)子供を(こどもお)宿した(やどした)エリスとの(えりすとの)貧しくも(まずしくも)幸福な(こうふくな)生活を(せいかつお)守ろうと(まもろうと)したのだった。",
    "pronunciation": "しかし、いこく の じょせい との れんあい と どうせい は、とうじ の にほんせいふ や かんりょう の どうとく から みれば しゅうぶん スキャンダル であった。とよたろう は どうりょう の こくはつ に よって かんしょく を めんしょく されてしまう。",
    "question": "ドイツ人女性との恋愛が醜聞と見なされ免職された豊太郎は、その後どのような道を選びましたか。",
    "answers": ["日本への帰国を拒み(こばみ)、子供を宿した(やどした)エリスと貧しい翻訳生活を選んだ"],
    "wrong_answers": ["『金色夜叉(こんじきやしゃ)』の(の)ように「高利貸しとして冷酷に他人の金を搾り取る、金色夜叉の生活を選んだ」", "『破戒(はかい)』の(の)ように「自分が被差別部落出身であることを暴露し、エリスと共にテキサスへと旅立つ生活を選んだ」", "『走れメロス(はしれめろす)』の(の)ように「人質になったセリヌンティウスを救うため、三日間かけてベルリンの街を激走する生活を選んだ」"],
    "english": "However, romance and cohabitation with a foreign woman was a scandal from the viewpoint of Meiji government moral standards. Toyotaro was dismissed from his post due to a colleague's accusation. For Elise's sake, he refused to return to Japan, working on translations in poverty while trying to protect their poor yet happy life with Elise, who was now pregnant with his child.",
    "japanese": "免職という社会的制裁を受けるも、豊太郎は身重のエリスを養うため帰国を辞退し、ドイツに留まって翻訳業で生計を立てます。",
    "explanation": {
      "en": "He chose to stay in Berlin with pregnant Elise and work as a translator: '豊太郎は(とよたろうは)...官職を(かんしょくお)免職(めんしょく)...エリスの(えりすの)ために日本への(にほんへの)帰国を(きこくお)拒み(こばみ)...お腹に(おなかに)豊太郎の(とよたろうの)子供を(こどもお)宿した(やどした)エリスとの...'.",
      "ja": "文章の中に「豊太郎は同僚の告発によって官職を免職されてしまう。彼はエリスのために日本への帰国を拒み、貧しいなかで翻訳の仕事をしながら、お腹に豊太郎の子供を宿したエリスとの貧しくも幸福な生活を守ろうとしたのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_59",
    "type": "reading",
    "category": "graded_reader",
    "passage": "そんな豊太郎の(とよたろうの)前に(まえに)、彼の(かれの)才能を(さいのうお)惜しむ(おしむ)親友の(しんゆうの)エリート官僚(えりーとかんりょう)・相沢謙吉(あいざわけんきち)が現れる(あらわれる)。相沢は(あいざわは)豊太郎に(とよたろうに)対して(たいして)、「こんな異国の(いこくの)貧しい(まずしい)女性のために(ために)一生を(いっしょうお)台無しにする(だいなしにする)な。お前には(おまえには)国を(くにお)背負う(せおう)偉大な(いだいな)使命が(しめいが)ある」と強く(つよく)日本への(にほんへの)復帰と(ふっきと)帰国を(きこくお)勧める(すすめる)。出世欲と(しゅっせよくと)親友への(しんゆうへの)義理(ぎり)、そして(および)エリスへの(えりすへの)愛の(あいの)板挟みに(いたばさみに)なった豊太郎(とよたろう)は、激しい(はげしい)葛藤(かっとう)のなかで、精神的に(せいしんてきに)病んで(やんで)倒れてしまうのだった。",
    "pronunciation": "そんな とよたろう の まえ に、かれ の さいのう を おしむ しんゆう の えりーとかんりょう あいざわけんきち が あらわれる。あいざわ は とよたろう に たいして、こんな いこく の まずしい じょせい の ために いっしょう を だいなし に する な と...",
    "question": "豊太郎の親友である相沢謙吉は、豊太郎に対してどのような助言をし、豊太郎はどうなりましたか。",
    "answers": ["「貧しい女性のために一生を台無しにするな」と日本への復帰を勧め、豊太郎は板挟みで病んで倒れた"],
    "wrong_answers": ["「『山月記(さんげつき)』の(の)李徴のように虎に変身しないよう、今すぐ二等客車で蜜柑を投げまくれ」と勧め、豊太郎は大喜びした", "「『走れメロス(はしれめろす)』の(の)ように親友の自分を身代わりにし、三日間で妹の結婚式を完了せよ」と勧め、豊太郎はシラクスへ走った", "「『破戒(はかい)』の(の)ように被差別部落出身であることを暴露し、エリスを連れてテキサスへ開拓に行け」と勧め、豊太郎は渡米した"],
    "english": "Before the struggling Toyotaro, his best friend and elite bureaucrat, Kenkichi Aizawa, who lamented the waste of Toyotaro's talent, appeared. Aizawa strongly urged Toyotaro's return to Japan and his post: 'Do not ruin your entire life for a poor foreign woman. You have a great mission to carry the nation.' Caught in the dilemma between his desire for success, obligation to his best friend, and love for Elise, Toyotaro fell mentally ill and collapsed.",
    "japanese": "親友・相沢は、彼の無為な隠遁を惜しみ、日本の政界トップの紹介を得て立身出世への復帰を促します。栄達への野心とエリスへの愛の板挟みになった豊太郎は、あまりのストレスから昏睡状態に陥ります。",
    "explanation": {
      "en": "Aizawa advised him to return to Japan and not ruin his life for a poor foreign girl: '相沢は(あいざわは)豊太郎に(とよたろうに)対して...「こんな異国の(いこくの)貧しい(まずしい)女性のために(ために)一生を(いっしょうお)台無しにする(だいなしにする)な...」と強く(つよく)...帰国を(きこくお)勧める(すすめる)...'.",
      "ja": "文章の中に「相沢は豊太郎に対して、『こんな異国の貧しい女性のために一生を台無しにするな。お前には国を背負う偉大な使命がある』と強く日本への復帰と帰国を勧める。出世欲と親友への義理、およびエリスへの愛の板挟みになった豊太郎は、激しい葛藤のなかで、精神的に病んで倒れてしまうのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_60",
    "type": "reading",
    "category": "graded_reader",
    "passage": "豊太郎が(とよたろうが)病床に(びょうしょうに)伏して(ふして)いる間に(あいだに)、相沢(あいざわ)はエリスに(えりすに)「豊太郎(とよたろう)は日本へ(にほんへ)帰国(きこく)して官界に(かんかいに)復帰(ふっき)する」という非情な(ひじょうな)真実を(しんじつお)告げて(つげて)しまう。あまりの(あまりの)絶望(ぜつぼう)とショックに(しょくに)、エリスは(えりすは)精神を(せいしんお)完全に(かんぜんに)狂わせ(くるわせ)て狂女(きょうじょ)となり、人形を(にんぎょうお)抱いて(だいて)虚ろに(うつろに)歌うだけの(うたうだけの)存在に(そんざいに)なってしまった。狂った(くるった)エリスを(えりすお)ドイツに(どいつに)残し(のこし)、相沢と(あいざわと)共に(ともに)日本へ(にほんへ)と帰国する(きこくする)船の(ふねの)なかで、豊太郎が(とよたろうが)「相沢の(あいざわの)友情(ゆうじょう)を恨む(うらむ)心」を抱く(いだく)切なく(せつなく)冷酷な(れいこくな)ラストは(らすとは)、近代知識人の(きんだいちしきじんの)エゴイズムと(えごいずむと)宿命を(しゅくめいお)描いた(えがいた)大傑作である。",
    "pronunciation": "とよたろう が びょうしょう に ふしている あいだ に、あいざわ は えりす に とよたろう は にほん へ きこく して かんかい に ふっき する と いう ひじょうな しんじつ を つげてしまう。",
    "question": "『舞姫』の冷酷で悲痛な結末において、エリスはどうなり、豊太郎は帰国の船内で親友の相沢についてどう思いましたか。",
    "answers": ["エリスは絶望(ぜつぼう)で気が狂って(きがくるって)狂女になり、豊太郎は帰国の船内で「相沢の友情を恨む心」を抱いた"],
    "wrong_answers": ["エリスは『風立ちぬ(かぜたちぬ)』の(の)ようにサナトリウムで完治し、豊太郎は帰国の船内で「相沢の深い友情に100%感謝する心」を抱いた", "エリスは『潮騒(しおさい)』の(の)ように台風の荒波を泳ぎ渡って船を救い、豊太郎は船内で「相沢と一緒にハッピーエンドを祝う心」を抱いた", "エリスは『破戒(はかい)』の(の)ように被差別部落出身であることを生徒に告白し、豊太郎は船内で「相沢と一緒にテキサスへ行く心」を抱いた"],
    "english": "While Toyotaro was on his sickbed, Aizawa told Elise the heartless truth: 'Toyotaro will return to Japan and rejoin the bureaucracy.' Out of extreme despair and shock, Elise completely lost her mind and became a madwoman, reduced to a hollow state of holding a doll and singing. Leaving the mad Elise behind in Germany, Ota boarded the ship back to Japan with Aizawa, harboring a 'heart that resented Aizawa's friendship.' A tragic masterpiece depicting modern intellectual egoism.",
    "japanese": "昏睡中、相沢から豊太郎の日本帰国決定を告げられたエリスは、あまりの衝撃から発狂し、人形を抱いて虚ろに笑う狂女と化します。豊太郎は彼女を敵地に捨て置き、出世のために帰国の途につきますが、心の奥底で「相沢のごとき良友は再び得がたし、されど我が脳裏に一点の彼を恨む心は残れり」と懊悩する凄絶な幕切れです。",
    "explanation": {
      "en": "Elise went mad after hearing the truth, and Toyotaro resented Aizawa's friendship on the ship home: 'エリスは(えりすは)精神を(せいしんお)完全に(かんぜんに)狂わせ(くるわせ)て狂女(きょうじょ)となり...相沢と(あいざわと)共に(ともに)日本へ(にほんへ)と帰国する(きこくする)船の(ふねの)なかで、豊太郎が(とよたろうが)「相沢の(あいざわの)友情(ゆうじょう)を恨む(うらむ)心」を抱く(いだく)...'.",
      "ja": "文章の中に「エリスは精神を完全に狂わせて狂女となり、人形を抱いて虚ろに歌うだけの存在になってしまった。狂ったエリスをドイツに残し、相沢と共に日本へと帰国する船のなかで、豊太郎が『相沢の友情を恨む心』を抱く切なく冷酷なラスト」とあります。"
    }
  }
];

const story13 = [
  {
    "id": "gr_n1_61",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『名人伝(めいじんでん)』は、昭和時代(しょうわじだい)に中島敦(なかじまあつし)によって書かれた(かかれた)、中国の(ちゅうごくの)故事を(こじお)基に(もとに)、芸術の(げいじゅつの)極致と(きょくちと)「無為自然(むいしぜん)」（作為を(さくいお)捨てて(すてて)自然に(しぜんに)生きる(いきる)こと）の(の)道教的(どうきょうてき)境地を(きょうちお)ユーモラスに(ゆーもらすに)描いた(えがいた)名作短編小説(めいさくたんぺんしょうせつ)である。趙の(ちょうの)国(くに)の(の)邯鄲に(かんだんに)住む(すむ)若者(わかもの)・紀昌(きしょう)は、「天下第一の(てんかだいいちの)弓の名人(ゆみのめいじん)になりたい」という激しい(はげしい)執念を(しゅうねんお)抱き(いだき)、当時(とうじ)の(の)弓の名手(ゆみのめいしゅ)・飛衛(ひえい)の(の)もとへ(もとへ)弟子入り(でしいり)するのだった。",
    "pronunciation": "めいじんでん は、しょうわじだい に なかじまあつし によって かかれた、ちゅうごく の こじ を もとに、げいじゅつ の きょくち と むいしぜん の どうきょうてき きょうち を ゆーもらす に えがいた めいさく たんぺんしょうせつ である。",
    "question": "『名人伝』の主人公である紀昌は、何を成し遂げようとして誰のもとに弟子入りしましたか。",
    "answers": ["「天下第一(てんかだいいち)の弓の名人」になるため、弓の名手である「飛衛(ひえい)」のもとに弟子入りした"],
    "wrong_answers": ["「天下第一の小説家」になるため、伝説的な雑誌『文学界』の青山半蔵のもとに弟子入りした", "「天下第一の能楽の大家」になるため、盲目の旅芸人の恩地源三郎のもとに弟子入りした", "「天下第一のメッキ職人」になるため、硫酸や塩酸を使う工場の軽部のもとに弟子入りした"],
    "english": "'Story of a Master' (Meijinden) is a classic short story written by Atsushi Nakajima during the Showa period. Based on Chinese legends, it humorously portrays the pinnacle of art and the Taoist state of 'Wu Wei Zi Ran' (effortless action/non-action). Kisho, a young man living in Handan of the Zhao state, harboring an intense obsession to 'become the absolute number-one archer in the world,' apprenticed himself under the renowned master of archery, Hiei.",
    "japanese": "中島敦の寓話的傑作『名人伝』。弓の絶対的極致を目指す青年・紀昌が、超人的な奇行とも言える修行の果てに、究極の「無為」の境地へ到達するプロセスを描きます。",
    "explanation": {
      "en": "Kisho apprenticed under the master Hiei to become the world's best archer: '「天下第一の(てんかだいいちの)弓の名人(ゆみのめいじん)になりたい」...弓の名手(ゆみのめいしゅ)・飛衛(ひえい)の(の)もとへ(もとへ)弟子入り(でしいり)...'.",
      "ja": "文章の中に「趙の国の邯鄲に住む若者・紀昌は、『天下第一の弓の名人になりたい』という激しい執念を抱き、当時の弓の名手・飛衛のもとへ弟子入りするのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_62",
    "type": "reading",
    "category": "graded_reader",
    "passage": "師匠の(ししょうの)飛衛(ひえい)が(が)紀昌に(きしょうに)最初に(さいしょに)命じた(めいじた)修行(しゅぎょう)は、弓を(ゆみを)引く(ひく)技術(ぎじゅつ)ではなく、「まばたきを(まばたきお)しない(しない)こと」だった。紀昌(きしょう)は妻の(つまの)機織り機(はたおりき)の(の)下(した)に(に)二年間の(にねんかんの)間(あいだ)、毎日(まいにち)仰向けに(あおむけに)寝そべり(ねそべり)、目の前に(めのまえに)激しく(はげしく)上下する(じょうげする)鋭い(わるい)針(はり)を(を)瞬き(まばたき)せずに(せずに)見つめ(みつめ)続けた(つづけた)。二年後(にねんご)、彼の(かれの)目は(めは)まつ毛を(まつげお)針で(はりで)刺されても(さされても)絶対に(ぜったいに)瞬き(まばたき)をしないという、人外の(じんがいの)域(いき)に(に)達したのだった。",
    "pronunciation": "ししょう の ひえい が きしょう に さいしょ に めいじた しゅぎょう は、ゆみ を ひく ぎじゅつ では なく、まばたき を しない こと だった。きしょう は つま の はたおりき の した に にねんかん の あいだ...",
    "question": "師匠の飛衛が紀昌に命じた最初の修行と、紀昌が二年間にわたり毎日妻の機織り機の下で行った行動は何ですか。",
    "answers": ["「瞬き(まばたき)をしない」修行で、機織り機の激しく上下する針を仰向けに見つめ続けた"],
    "wrong_answers": ["「息を(いきお)しない」修行で、水の中に二年間毎日頭を突っ込んで、泡が出るのを見つめ続けた", "「怒ら(おこら)ない」修行で、冷酷なしげから毎日離婚手続きを突きつけられても微笑み続けた", "「走る(はしる)」修行で、シラクスの刑場へ日没までに到着するために、二年間毎日休まず走り続けた"],
    "english": "The first training Hiei ordered was not the technique of drawing the bow, but 'never blinking.' For two years, Kisho lay flat on his back daily under his wife's loom, staring at the sharp needle rapidly moving up and down in front of his eyes without blinking. Two years later, his eyes reached a superhuman state where he would absolutely never blink even if his eyelashes were pricked by a needle.",
    "japanese": "飛衛はまず「瞬きせぬこと」を命じます。紀昌は妻の機織り機の下に仰臥し、上下する針を見つめる修行を二年続け、睫毛を突かれても瞬きせぬ眼力を得ます。",
    "explanation": {
      "en": "The first training was never to blink, which he practiced under his wife's loom for two years: '最初に(さいしょに)命じた(めいじた)修行(しゅぎょう)は...「まばたきを(まばたきお)しない(しない)こと」...機織り機(はたおりき)の(の)下(した)に(に)二年間の(にねんかんの)間(あいだ)...上下する(じょうげする)鋭い(わるい)針(はり)を(を)瞬き(まばたき)せずに...'.",
      "ja": "文章の中に「師匠の飛衛が紀昌に最初に命じた修行は、弓を引く技術ではなく、『まばたきをしないこと』だった。紀昌は妻の機織り機の下に二年間の間、毎日仰向けに寝そべり、目の前に激しく上下する鋭い針を瞬きせずに見つめ続けた」とあります。"
    }
  },
  {
    "id": "gr_n1_63",
    "type": "reading",
    "category": "graded_reader",
    "passage": "飛衛(ひえい)が(が)次に(つぎに)命じた(めいじた)修行(しゅぎょう)は、「小さな(ちいさな)ものを(ものを)巨大に(きょだいに)見る(みる)こと」だった。紀昌(きしょう)は一匹の(いっぴきの)小さな(ちいさな)「虱(しらみ)」を(を)窓の(まどの)毛髪に(もうはつに)吊るし(つるし)、それを(それを)毎日(まいにち)じっと見つめ(みつめ)続けた(つづけた)。三年の(さんねんの)後(のち)、彼には(かれには)その小さな(ちいさな)シラミが(しらみが)まるで「馬(うま)」のように(ように)巨大な(きょだいに)ものに見えるようになった(みえるようになった)。この超自然的な(ちょうしぜんてきな)視力(しりょく)を(を)手に入れた(てにいれた)紀昌(きしょう)が、弓を(ゆみを)引いて(ひいて)矢を(やお)放つと(はなつと)、矢は(やは)シラミの(しらみの)心臓を(しんぞうお)完璧に(かんぺきに)射抜いた(いぬいた)のだった。",
    "pronunciation": "ひえい が つぎ に めいじた しゅぎょう は、ちいさな もの を きょだい に みる こと だった。きしょう は いっぴき の ちいさな しらみ を まど の もうはつ に つるし...",
    "question": "飛衛が命じた第二の修行と、三年間修行を重ねた結果、紀昌に起きた視力の奇跡的な変化は何ですか。",
    "answers": ["「小を巨大に見る」修行で、吊るした小さな「虱(しらみ)」が「馬」のように巨大に見えるようになった"],
    "wrong_answers": ["「遠くを近くに見る」修行で、はるか先の「月」が手のひらの上の「レモン」のように近く見えるようになった", "「無をあるように見る」修行で、存在しない「金閣寺の幻影」が毎日目の前に完全に直立して見えるようになった", "「敵を味方に見る」修行で、自分を襲う凶悪な「山賊」が「セリヌンティウス」のように味方に見えるようになった"],
    "english": "The next training Hiei ordered was 'to see small things as gigantic.' Kisho hung a tiny 'louse' (shirami) on a hair by the window and stared at it daily. After three years, that tiny louse appeared as massive as a 'horse' to his eyes. Having gained this supernatural eyesight, when Kisho drew his bow and released an arrow, it pierced the louse's heart perfectly.",
    "japanese": "第二の修行は「視を凝らすこと」。紀昌は窓際に髪の毛でシラミを吊るし、三年間凝視した結果、シラミが「馬」の大きさに映る超人的な視力を獲得し、その心臓を射抜きます。",
    "explanation": {
      "en": "He trained to see small things as gigantic, making a louse look as large as a horse: '次に(つぎに)命じた(めいじた)修行(しゅぎょう)は、「小さな(ちいさな)ものを(ものを)巨大に(きょだいに)見る(みる)こと」...小さな(ちいさな)「虱(しらみ)」を...シラミが(しらみが)まるで「馬(うま)」のように(ように)巨大な(きょだいに)ものに見えるようになった...'.",
      "ja": "文章の中に「飛衛が次に命じた修行は、『小さなものを巨大に見ること』だった。紀昌は一匹の小さな『虱（しらみ）』を窓の毛髪に吊るし、それを毎日じっと見つめ続けた。三年の後、彼にはその小さなシラミがまるで『馬』のように巨大なものに見えるようになった」とあります。"
    }
  },
  {
    "id": "gr_n1_64",
    "type": "reading",
    "category": "graded_reader",
    "passage": "飛衛(ひえい)の(の)技術を(ぎじゅつお)すべて習得した(しゅうとくした)紀昌(きしょう)だったが、さらなる(さらなる)高みを(たかみお)目指して(めざして)、太行山の(たいこうざんの)奥(おく)に(に)住む(すむ)百歳を超える(ひゃくさいおこえる)伝説の(でんせつの)隠者(いんじゃ)・甘蠅(かんよう)のもとを(のもとお)訪ねる(たずねる)。甘蠅は(かんようは)弓矢を(ゆみやお)持たず(もたず)、「心の(こころの)弓(ゆみ)」によって(によって)空を(そらお)飛ぶ(とぶ)鳶を(とびお)射落とす(いおとす)「不射之射(ふしゃのしゃ)」（射ずして(いずして)射る(いる)こと）の(の)神技(しんぎ)を(を)見せたのだった。究極の(きゅうきょくの)「無(む)」の(の)次元(じげん)の美(び)に直面した(ちょくめんした)紀昌(きしょう)は、深く(ふかく)感服し(かんぷくし)、彼の(かれの)もとで(もとで)九年間の(きゅうねんかんの)修行(しゅぎょう)に入るのだった。",
    "pronunciation": "ひえい の ぎじゅつ を すべて しゅうとくした きしょう だった が、さらなる たかみ を めざして、たいこうざん の おく に すむ ひゃくさい を こえる でんせつ の いんじゃ かんよう の もと を たずねる。",
    "question": "紀昌が山奥の老隠者・甘蠅から見せられた、弓矢を持たずに鳥を射落とす究極の神技の名前は何ですか。",
    "answers": ["弓矢(ゆみや)を持たずに射落とす「不射之射(ふしゃのしゃ)」（射ずして射ること）"],
    "wrong_answers": ["文字に(もじに)押し潰されて死ぬ「文字の霊(もじのれい)の呪い」", "経を(きょうお)唱えて(となえて)魔力に抵抗する「高野聖(こうやひじり)の仏力」", "窓から(まどから)蜜柑を投げて弟たちを喜ばせる「黄金色の蜜柑(みかん)の奇跡」"],
    "english": "Though Kisho had mastered all of Hiei's techniques, seeking an even higher height, he visited Kan-yo, a legendary hermit over a hundred years old living deep in the Taikou mountains. Kan-yo possessed no bow or arrow, displaying the divine skill of 'Fu Sha No Sha' (shooting without shooting)—shooting down a flying black kite with the 'bow of the mind.' Facing this ultimate dimension of 'nothingness,' Kisho was deeply impressed, entering nine years of training under him.",
    "japanese": "飛衛を超えた紀昌は、太行山の仙人・甘蠅を訪ね、弓矢を用いずに「心」だけで鳥を撃ち落とす「不射之射」という絶対的な境地を見せつけられ、九年の修行に入ります。",
    "explanation": {
      "en": "The old hermit demonstrated 'Fu Sha No Sha', the art of shooting without a bow: '甘蠅は(かんようは)弓矢を(ゆみやお)持たず(もたず)、「心の(こころの)弓(ゆみ)」によって...「不射之射(ふしゃのしゃ)」（射ずして(いずして)射る(いる)こと）の(の)神技(しんぎ)...'.",
      "ja": "文章の中に"
    }
  },
  {
    "id": "gr_n1_65",
    "type": "reading",
    "category": "graded_reader",
    "passage": "九年後(きゅうねんご)、山を(やまお)下りて(おりて)邯鄲の(かんだんの)街へ(まちへ)戻ってきた(もどってきた)紀昌(きしょう)の(の)顔は(かおは)、かつての(かつての)鋭い(わるい)眼光が(がんこうが)消え(きえ)、まるで「木彫りの人形(きぼりのにんぎょう)」のように(ように)ぼんやりとしていた。彼は(かれは)もう弓を(ゆみを)引く(ひく)こともせず、ついには(ついには)「弓(ゆみ)」という言葉(ことば)やその道具の(どうぐの)名前(なまえ)すら(すら)完全に(かんぜんに)忘れて(わすれて)しまうのだった。作為を(さくいお)すべて捨て去った(すてさった)「無為(むい)」の(の)なかに(なかに)こそ究極の(きゅうきょくの)達人の(たつじんの)美(び)があるという、荘厳で(そうごんで)ユーモラスな(ゆーもらすな)ラストは(らすとは)、中島敦の(なかじまあつしの)思想(しそう)の(の)極み(きわみ)を示す傑作である。",
    "pronunciation": "きゅうねんご、やま を おりて かんだん の まち へ もどってきた きしょう の かお は、かつて の するどい がんこう が きえ、まるで きぼりのにんぎょう の ように ぼんやりとしていた。",
    "question": "修行を終えて街に戻ってきた紀昌の顔はどうなっており、最終的にどのような言葉や道具すら忘れてしまいましたか。",
    "answers": ["「木彫りの人形」のようになり、最終的に「弓(ゆみ)」という名前と道具そのものを忘れてしまった"],
    "wrong_answers": ["「一匹の巨大な虎(とら)」のようになり、最終的に「人間(にんげん)」という名前と自分が人間であった記憶を忘れてしまった", "「正体不明の不吉な塊」のようになり、最終的に「檸檬(れもん)」という名前と果物を丸善に置く空想を忘れてしまった", "「被差別部落(ひさべつぶらく)の出身者」のようになり、最終的に「テキサス」という名前と開拓に行く約束を忘れてしまった"],
    "english": "Nine years later, returning to the city of Handan from the mountains, Kisho's face had lost its former sharp glare, looking vacant like a 'wooden doll.' He no longer drew bows, and in the end, completely forgot even the word 'bow' and the name of the tool. The grand yet humorous ending—that the beauty of the ultimate master lies within 'Wu Wei' (non-action) having cast away all artificial intent—is a masterpiece showing the peak of Atsushi Nakajima's thought.",
    "japanese": "下山した紀昌の顔からは一切の好戦的な鋭さが消え、木偶のようになっていました。彼は一切弓を持たず、晩年には「弓」という名さえ忘れる究極の「無為」に達したという、至高の芸道小説です。",
    "explanation": {
      "en": "Kisho returned with a blank face like a wooden doll and forgot what a bow even was: 'まるで「木彫りの人形(きぼりのにんぎょう)」のように(ように)ぼんやりとしていた。...「弓(ゆみ)」という言葉(ことば)やその道具の(どうぐの)名前(なまえ)すら(すら)完全に(かんぜんに)忘れて(わすれて)しまうのだった。'し',",
      "ja": "文章の中に「九年後、山を下りて邯鄲の街へ戻ってきた紀昌の顔は、かつての鋭い眼光が消え、まるで『木彫りの人形』のようにぼんやりとしていた。彼はもう弓を引くこともせず、ついには『弓』という言葉やその道具の名前すら完全に忘れてしまうのだった」とあります。"
    }
  }
];

const story14 = [
  {
    "id": "gr_n1_66",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『夜叉ヶ池(やしゃがいけ)』は、大正時代(たいしょうじだい)に泉鏡花(いずみきょうか)によって書かれた(かかれた)、人間社会の(にんげんしゃかいの)強欲さと(ごうよくさと)自然の(しぜんの)偉大な(いだいな)魔力の(まりょくの)対立を描いた(えがいた)幻想戯曲(げんそうぎきょく)の最高峰(さいこうほう)の名作である。越前(えちぜん)の山奥にある(やまおくにある)「夜叉ヶ池(やしゃがいけ)」の(の)麓の(ふもとの)村(むら)では、一日に(いちにちに)三度(さんど)の(の)「鐘の音(かねのおと)」を鳴らし(ならし)続ける(つづける)ことによって(によって)、池の(いけの)底に(そこに)封印されている(ふういんされている)龍神が(りゅうじんが)暴れ出して(あばれだして)大洪水を(だいこうずいお)起こすのを防ぐ(ふせぐ)という、厳粛な(げんしゅくな)約束(やくそく)が(が)守られて(まもられて)いた。",
    "pronunciation": "やしゃがいけ は、たいしょうじだい に いずみきょうか によって かかれた、にんげんしゃかい の ごうまんさ と しぜん の いだいな まりょく の たいりつ を えがいた げんそうぎきょく の さいこうほう の めいさく である。",
    "question": "『夜叉ヶ池』の麓の村で、池の龍神が暴れ出して大洪水を起こすのを防ぐために、毎日守られていた約束は何ですか。",
    "answers": ["一日に三度(さんど)の「鐘の音(かねのおと)」を村に響かせ(ひびかせ)続ける約束"],
    "wrong_answers": ["『名人伝(めいじんでん)』の(の)ように「二年間瞬きを絶対にせず、機織り機の針を見つめ続ける約束」", "『山月記(さんげつき)』の(の)ように「自尊心のために役人を辞め、中国の山奥で巨大な虎に変身する約束」", "『不如帰(ほととぎす)』の(の)ように「結核にかかったお宮と強制的に離婚させられ、お墓の前で再会を誓う約束」"],
    "english": "'Demon Pond' (Yashagaike) is the peak masterpiece of fantasy drama written by Kyoka Izumi in the Taisho period, depicting the conflict between human greed and the great magic of nature. In the village at the foot of Demon Pond deep in the mountains of Echizen, a solemn promise was kept to prevent the dragon god sealed at the bottom of the pond from raging and causing a massive flood, by continuing to ring a 'bell' three times a day.",
    "japanese": "泉鏡花の傑作幻想戯曲『夜叉ヶ池』。越前の山奥に住む若者・萩原晃と妻の百合が、一日に三度鐘を鳴らすという「約束」を破れば、池の主である龍神が大洪水を起こすという伝承と人間の強欲を描きます。",
    "explanation": {
      "en": "The village kept a promise to ring the bell three times daily to prevent floods: '一日に(いちにちに)三度(さんど)の(の)「鐘の音(かねのおと)」を鳴らし(ならし)続ける(つづける)ことによって...大洪水を(だいこうずいお)起こすのを防ぐ(ふせぐ)...'.",
      "ja": "文章の中に「麓の村では、一日に三度の『鐘の音』を鳴らし続けることによって、池の底に封印されている龍神が暴れ出して大洪水を起こすのを防ぐという、厳粛な約束が守られていた」とあります。"
    }
  },
  {
    "id": "gr_n1_67",
    "type": "reading",
    "category": "graded_reader",
    "passage": "その鐘を(かねお)鳴らす(ならす)役目(やくめ)を引き受け(ひきうけ)、孤独な(こどくな)山番(やまばん)として暮らして(くらして)いるのは、かつて東京から(とうきょうから)やってきた知識人の(ちしきじんの)若者(わかもの)・萩原晃(はぎわらあきら)と、その美しい(うつくしい)地元の(じもとの)妻・百合(ゆり)だった。二人は(ふたらは)貧しいながらも(まずしいながらも)深く(ふかく)愛し合い(あいしあい)、「自分たちの(じぶんたちの)愛(あい)と鐘の音(かねのおと)が(が)この地を(ちお)守って(まもって)いるのだ」という強い(つよい)使命感を(しめいかんお)持って(もって)、村人たちの(むらびとたちの)冷ややかな(ひややかな)目を(めお)気にせず(きにせず)に静かに(しずかに)暮らしていたのだった。",
    "pronunciation": "その かね を ならす やくめ を ひきうけ、こどくな やまばん として くらしている のは、かつて とうきょう から やってきた ちしきじん の わかもの はぎわらあきら と、その うつくしい じもと の つま ゆり だった。",
    "question": "村から孤立しながらも、毎日鐘を鳴らす使命を担って山奥で暮らしていた美しい夫婦の名前は何ですか。",
    "answers": ["夫の名前は「萩原(はぎわら)晃(あきら)」で、妻の名前は「百合(ゆり)」"],
    "wrong_answers": ["夫の名前は「川島武男」で、妻の名前は「片岡浪子」", "夫の名前は「大庭葉蔵」で、妻の名前は「ヨシ子」", "夫の名前は「内海文三」で、妻の名前は「お勢」"],
    "english": "The ones who took on the role of ringing that bell, living as lonely mountain wardens, were Akira Hagiwara, a young intellectual who had once come from Tokyo, and his beautiful local wife, Yuri. Though poor, the two loved each other deeply, holding a strong sense of mission that 'our love and the sound of the bell are protecting this land,' living quietly without minding the villagers' cold gazes.",
    "japanese": "東京から来た学者・晃と、素朴で美しい百合は、村外れの鐘つき小屋で、互いの愛を支えに一日三度の鐘の音を守り続けていました。",
    "explanation": {
      "en": "The couple was Akira Hagiwara and Yuri: '萩原晃(はぎわらあきら)と、その美しい(うつくしい)地元の(じもとの)妻・百合(ゆり)だった。'.",
      "ja": "文章の中に「その鐘を鳴らす役目を引き受け、孤独な山番として暮らしているのは、かつて東京からやってきた知識人の若者・萩原晃と、その美しい地元の妻・百合だった」とあります。"
    }
  },
  {
    "id": "gr_n1_68",
    "type": "reading",
    "category": "graded_reader",
    "passage": "一方(いっぽう)、夜叉ヶ池の(やしゃがいけの)底に(そこに)封印されている(ふういんされている)龍神(りゅうじん)の(の)娘(むすめ)・白雪姫(しらゆきひめ)は、「早く(はやく)山を(やまお)飛び出して(とびだして)愛する(あいする)恋人の(こいびとの)もとへ(もとへ)行きたい(いきたい)」と毎日(まいにち)熱望して(ねつぼうして)いた。しかし、彼女は(かのじょは)「一日に(いちにちに)三度(さんど)の鐘が(かねが)鳴る(なる)という人間との(にんげんとの)約束(やくそく)がある限り(かぎり)、私は(わたしは)この池を(いけお)動く(うごく)ことはできない(できない)」と、その約束の(やくそくの)厳しさに(きびしさに)縛られて(しばられて)いた。自然の(しぜんの)精霊さえも(せいれいさえも)縛る(しばる)「言葉と約束(やくそくとことば)」の(の)絶対的な(ぜったいてきな)力(ちから)が(が)描かれている。",
    "pronunciation": "いっぽう、やしゃがいけ の そこ に ふういん されている りゅうじん の むすめ しらゆきひめ は、はやく やま を とびだして あいする こいびと の もと へ いきたい と まいにち ねつぼう していた。",
    "question": "池の底の龍神・白雪姫が、恋人のもとへ飛び出したいと熱望しながらも、池から動けない理由はなぜですか。",
    "answers": ["「人間(にんげん)との一日に三度の鐘の約束が守られている限り動けない」という縛り(しばり)があるから"],
    "wrong_answers": ["『金色夜叉(こんじきやしゃ)』の(の)ように「大富豪の息子からプレゼントされたダイヤモンドの指輪の呪縛があるから」", "『破戒(はかい)』の(の)ように「父親から『どんなことがあっても絶対に被差別部落出身であることを明かすな』と言われているから」", "『風立ちぬ(かぜたちぬ)』の(の)ように「八ヶ岳のサナトリウムの白い白樺林の中で、小説を書き上げねばならないから」"],
    "english": "Meanwhile, Princess Shirayuki, the daughter of the dragon god sealed at the bottom of Demon Pond, eagerly desired every day: 'I want to leap out of the mountain quickly to go to my beloved lover.' However, she was bound by the severity of the promise: 'As long as the promise with humans that the bell rings three times a day is kept, I cannot leave this pond.' The absolute power of 'words and promises' that bind even the spirits of nature is portrayed.",
    "japanese": "池の主・白雪姫は、恋しい男の元へ飛び去りたいと願うも、人間との「約束（鐘の音）」に阻まれ、池を脱け出せずに苦しんでいました。",
    "explanation": {
      "en": "Princess Shirayuki was bound by the human promise to ring the bell three times daily: '「一日に(いちにちに)三度(さんど)の鐘が(かねが)鳴る(なる)という人間との(にんげんとの)約束(やくそく)がある限り(かぎり)、私は(わたしは)この池を(いけお)動く(うごく)ことはできない(できない)」...'.",
      "ja": "文章の中に「しかし、彼女は『一日に三度の鐘が鳴るという人間との約束がある限り、私はこの池を動くことはできない』と、その約束の厳しさに縛られていた」とあります。"
    }
  },
  {
    "id": "gr_n1_69",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある年の(あるとしの)夏(なつ)、村は(むらは)大和国(やまとこく)から(から)続く(つづく)大旱魃(だいかんばつ)（深刻な(しんこくな)日照り(ひでり)）に(に)襲われる(おそわれる)。畑は(はたけは)枯れ果て(かれはて)、狂気(きょうき)に(に)陥った(おちいった)強欲な(ごうよくな)村人たちは(むらびとたちは)、「美しい(うつくしい)百合(ゆり)を(を)雨乞いの(あまごいの)ための(ための)人身御供(ひとみごくう)（生け贄(いけにえ)）として(として)池に(いけに)投げ込もう(なげこもう)」と暴徒化(ぼうとか)して(して)屋敷に(やしきに)押し寄せた(おしよせた)。晃は(あきらは)必死に(ひっしに)防ぐ(ふせぐ)が、村人たちの(むらびとたちの)無慈悲な(むじひな)暴力の(ぼうりょくの)なかで、お袖(おそで)の(の)ように(ように)悲惨な(ひさんな)運命を(うんめいお)悟った(さとった)百合(ゆり)は(は)、みずから喉を(のどお)突いて(ついて)自殺して(じさつして)しまうのだった。",
    "pronunciation": "あるとし の なつ、むら は やまとこく から つづく だいかんばつ に おそわれる。はたけ は かれはて、きょうき に おちいった ごうよくな むらびとたちは...",
    "question": "大旱魃に襲われた村人たちが暴徒化し、百合に対してどのような不条理な暴力を振るい、百合はどうなりましたか。",
    "answers": ["百合を「雨乞いの生け贄(いけにえ)」にしようとし、絶望した百合は自ら喉を突いて自殺した"],
    "wrong_answers": ["『細雪(ささめゆき)』の(の)ように「百合を美しい着物を着たお見合いのヒロインにしようとし、百合は大喜びで汽車に乗った」", "『蜜柑(みかん)』の(の)ように「百合に黄金色の蜜柑を無理やり食べさせようとし、百合は喉に蜜柑を詰まらせて窒息死した」", "『走れメロス(はしれめろす)』の(の)ように「百合をメロスの妹の結婚式の司会者にしようとし、百合は恥ずかしさのあまり山奥へ逃亡した」"],
    "english": "One summer, the village is struck by a severe great drought. The crops withered, and the greedy villagers, falling into madness, rioted and rushed to the house, shouting 'Let us throw the beautiful Yuri into the pond as a human sacrifice for rain.' Akira desperately defended her, but amidst the villagers' merciless violence, Yuri, realizing her tragic fate, pierced her own throat and committed suicide.",
    "japanese": "凄まじい日照りの夏、狂乱した村人たちは「百合を雨乞いの生贄にする」と言って彼女を拉致しようとし、絶望した百合は自害して果てます。",
    "explanation": {
      "en": "The villagers tried to sacrifice Yuri for rain, leading to her suicide: '「美しい(うつくしい)百合(ゆり)を...人身御供(ひとみごくう)...池に(いけに)投げ込もう(なげこもう)」...百合(ゆり)は(は)、みずから喉を(のどお)突いて(ついて)自殺(じさつ)...'.",
      "ja": "文章の中に「強欲な村人たちは、『美しい百合を雨乞いのための人身御供（生け贄）として池に投げ込もう』と暴徒化して屋敷に押し寄せた。...百合は、みずから喉を突いて自殺してしまうのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_70",
    "type": "reading",
    "category": "graded_reader",
    "passage": "妻の(つまの)死に(しに)絶望した(ぜつぼうした)晃(あきら)は、鐘を(かねお)叩き壊し(たたきこわし)、鐘の音は(かねのおとは)永遠に(えいえんに)途絶えて(とだえて)しまう。これにより(これにより)、龍神(りゅうじん)・白雪姫(しらゆきひめ)の(の)約束の(やくそくの)封印は(ふういんは)完全に(かんぜんに)破られ(やぶられ)、彼女は(かのじょは)歓喜の(かんきの)声を(こえお)上げて(あげて)夜叉ヶ池から(やしゃがいけから)大空へと(おおぞらへと)飛び立った(とびたった)。池は(いけは)大爆発し(だいばくはつし)、凄まじい(すさまじい)大洪水が(だいこうずいが)山を下りて(おりて)、強欲で(ごうよくで)無慈悲な(むじひな)村人たちと(むらびとたちと)村の(むらの)すべてを(すべてお)一瞬にして(いっしゅんにして)濁流の(だくりゅうの)なかに(なかに)呑み込み(のみこみ)押し流す(おしながす)のだった。自然の(しぜんの)偉大な(いだいな)復讐と(ふくしゅうと)不条理を描く(えがく)、鏡花幻想戯曲の(きょうかげんそうぎきょくの)最高傑作である。",
    "pronunciation": "つま の し に ぜつぼうした あきら は、かね を たたきこわし、かねのおと は えいえんに とだえてしまう。これ により、りゅうじん しらゆきひめ の やくそく の ふういん は かんぜんに やぶられ...",
    "question": "『夜叉ヶ池』の壮絶な結末において、晃が鐘を壊した結果、白雪姫と村はどうなりましたか。",
    "answers": ["約束が破れて白雪姫は大空へ飛び立ち、凄まじい大洪水が強欲な村のすべてを一瞬で呑み込み押し流した"],
    "wrong_answers": ["約束が守られて白雪姫は人間に変身し、村人たちは改心して晃と百合のためにテキサス開拓募金を始めた", "約束が破れて白雪姫は巨大な虎に変身し、月に咆哮しながら不忍池の雁をすべて食べてしまった", "約束が守られて白雪姫は丸善の画集の城の上にレモンを置き、村の全員で黄金色の蜜柑を投げ合って祝った"],
    "english": "Akira, despairing of his wife's death, smashed the bell, and the sound of the bell ceased forever. Because of this, the seal of Princess Shirayuki's promise was completely broken, and uttering a cry of joy, she flew from Demon Pond into the high sky. The pond exploded, and a terrible flood rushed down the mountain, swallowing and sweeping away the greedy, merciless villagers and all of the village into the muddy stream in an instant. A supreme masterpiece depicting nature's great revenge.",
    "japanese": "百合の遺体を抱き絶望した晃は、自ら鐘の綱を切り、約束は破棄されます。解放された白雪姫は恋人の元へ向かい、大爆発した池の水流は、愚かな村を一瞬にして押し流すカタルシスに満ちた結末です。",
    "explanation": {
      "en": "The broken promise freed the dragon princess, unleashing a devastating flood that destroyed the village: '晃(あきら)は、鐘を(かねお)叩き壊し...約束の(やくそくの)封印は(ふういんは)完全に(かんぜんに)破られ...大洪水(だいこうずい)が...村の(むらの)すべてを一瞬にして(いっしゅんにして)呑み込み(のみこみ)押し流す...'.",
      "ja": "文章の中に「妻の死に絶望した晃は、鐘を叩き壊し、鐘の音は永遠に途絶えてしまう。これにより、龍神・白雪姫の約束の封印は完全に破られ、彼女は歓喜の声を上げて夜叉ヶ池から大空へと飛び立った。...凄まじい大洪水が山を下りて、強欲で無慈悲な村人たちと村のすべてを一瞬にして濁流のなかに呑み込み押し流すのだった」とあります。"
    }
  }
];

const story15 = [
  {
    "id": "gr_n1_71",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『羅生門(らしょうもん)』は、大正時代(たいしょうじだい)に芥川龍之介(あくたがわりゅうのすけ)によって書かれた(かかれた)、極限の(きょくげんの)生存(せいそん)欲求と(よっきゅうと)エゴイズムの(えごいずむの)葛藤(かっとう)を描いた(えがいた)日本近代文学の(にほんきんだいぶんがくの)金字塔(きんじとう)である。飢饉や(ききんや)辻風(つじかぜ)（大竜巻(おおたつまき)）によって(によって)すっかり荒れ果てた(あれはてた)京都で(きょうとで)、主人から(しゅじんから)免職(めんしょく)（クビ）されたばかりの一人の(ひとりの)下人が(げにんが)、激しい(はげしい)夕立(ゆうだち)のなか、羅生門の(らしょうもんの)下(した)で雨宿りを(あまやどりお)していた。",
    "pronunciation": "らしょうもん は、たいしょうじだい に あくたがわりゅうのすけ によって かかれた、きょくげん の せいそんよっきゅう と えごいずむ の かっとう を えがいた にほんきんだいぶんがく の きんじとう である。",
    "question": "『羅生門』の冒頭で、荒れ果てた京都の羅生門の下で雨宿りをしていた主人公の立場は何ですか。",
    "answers": ["主人から(しゅじんから)免職(めんしょく)（クビ）されたばかりの「下人(げにん)」（雇われ人）"],
    "wrong_answers": ["『三四郎(さんしろう)』の(の)ように「九州の田舎から上京したばかりの東京帝国大学の学生」", "『舞姫(まいひめ)』の(の)ように「東大を優秀な成績で卒業したばかりの超エリート官僚」", "『高野聖(こうやひじり)』の(の)ように「高野山から飛騨の山奥へ修行へ出かけたばかりの旅の僧侶」"],
    "english": "'Rashomon' is a monument of modern Japanese literature written by Ryunosuke Akutagawa in the Taisho period, depicting the conflict between the ultimate desire for survival and egoism. In Kyoto, completely devastated by famine and whirlwind, a servant who had just been dismissed by his master was sheltering from a violent evening shower under the ruins of Rashomon.",
    "japanese": "芥川龍之介の初期の名作『羅生門』。荒廃した京都を舞台に、職を失って途方に暮れる下人が、生き延びるための悪への衝動と倫理観の間で葛藤する姿を描きます。",
    "explanation": {
      "en": "The protagonist was a recently dismissed servant sheltering from rain under Rashomon: '主人から(しゅじんから)免職(めんしょく)（クビ）されたばかりの一人の(ひとりの)下人が(げにんが)...羅生門の(らしょうもんの)下(した)で雨宿り(あまやどり)...'.",
      "ja": "文章の中に「飢饉や辻風（大竜巻）によってすっかり荒れ果てた京都で、主人から免職（クビ）されたばかりの一人の下人が、激しい夕立のなか、羅生門の下で雨宿りをしていた」とあります。"
    }
  },
  {
    "id": "gr_n1_72",
    "type": "reading",
    "category": "graded_reader",
    "passage": "下人(げにん)は、このまま真面目に(まじめに)生きていれば(いきていれば)飢え死に(うえじに)するしかない現実(げんじつ)と、「盗人(ぬすびと)になって(になって)でも生き延びる(いきのびる)べきか」という激しい(はげしい)葛藤の(かっとうの)はざまで(はざまで)悩んでいた。羅生門の(らしょうもんの)楼上(ろうじょう)（二階(にかい)）に(に)恐る恐る(おそるおそる)登った(のぼった)彼は(かれは)、そこに(そこに)捨てられた(すてられた)無数の(むすうの)死体(したい)のなかで、一人の(ひとりの)醜い(みにくい)老婆が(ろうばが)松明の(たいまつの)火の(ひの)なか、死体の(したいの)髪の毛を(かみのけお)一本一本(いっぽんいっぽん)抜いている(ぬいている)不気味な(ぶきみな)光景を目撃(もくげき)するのだった。",
    "pronunciation": "げにん は、このまま まじめ に いきていれば うえじにする しかない げんじつ と、ぬすびと に なって でも いきのびる べきか と いう はげしい かっとう の はざまで なやんでいた。",
    "question": "羅生門の二階に登った下人が、無数の死体のなかで目撃した不気味な光景は何ですか。",
    "answers": ["一人の醜い(みにくい)老婆が、松明(たいまつ)の火の中で死体の髪の毛を抜いている光景"],
    "wrong_answers": ["『山月記(さんげつき)』の(の)ように「李徴の巨大な虎が、月に咆哮しながらお宮のダイヤモンドの指輪を食べている光景」", "『檸檬(れもん)』の(の)ように「丸善の画集の城の頂上に黄金色のレモンが置かれ、時限爆弾のようにカチカチ鳴っている光景」", "『不如帰(ほととぎす)』の(の)ように「川島武男が逗子の海岸でお墓の前に立ち、強制離婚の悲哀を叫んで泣き崩れている光景」"],
    "english": "The servant agonized between the reality that he would starve to death if he remained honest, and the intense conflict 'Should I become a thief to survive?' Creeping up onto the tower (second floor) of Rashomon, he witnessed a bizarre scene amidst the countless abandoned corpses: an ugly old woman, under the light of a pine torch, was plucking the hair from a corpse piece by piece.",
    "japanese": "羅生門の楼上へ上がった下人は、無数の遺体の転がる闇の中で、松明を灯して女の遺体から髪の毛を一本ずつ抜く醜い老婆を発見し、強い嫌悪感を覚えます。",
    "explanation": {
      "en": "He saw an old woman plucking hair from a corpse by torchlight: '一人の(ひとりの)醜い(みにくい)老婆が(ろうばが)松明の(たいまつの)火の(ひの)なか、死体の(したいの)髪の毛を(かみのけお)一本一本(いっぽんいっぽん)抜いている(ぬいている)不気味な(ぶきみな)光景...'.",
      "ja": "文章の中に「羅生門の楼上（二階）に恐る恐る登った彼は、そこに捨てられた無数の死体のなかで、一人の醜い老婆が松明の火のなか、死体の髪の毛を一本一本抜いている不気味な光景を目撃するのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_73",
    "type": "reading",
    "category": "graded_reader",
    "passage": "下人は(げにんは)激しい(はげしい)正義感(せいぎかん)から老婆を(ろうばお)捕らえ(とらえ)、「死人の(しにんの)髪を(かみお)抜くとは(ぬくとは)何たる(なんたる)悪事(あくじ)か！」と怒り(いかり)をぶつける。しかし、老婆は(ろうばは)怯える(おびえる)ことなく(ことなく)、「この死んだ(しんだ)女は(おんなは)、蛇の(へびの)肉を(にくお)干し魚(ほしうお)だと偽って(いつわって)売って(うって)暮らして(くらして)いた。私は(わたしは)この髪で(かみで)カツラを(かつらお)作って(つくって)売らねば(うらねば)飢え死に(うえじに)してしまう。生きるために(いきるために)悪事を(あくじお)働くのは(はたらくのは)仕方がない(しかたがない)ことだ」と、冷徹な(れいてくな)生存の(せいそんの)論理を(ろんりお)語ったのだった。",
    "pronunciation": "げにん は はげしい せいぎかん から ろうば を とらえ、しにん の かみ を ぬく とは なんたる あくじ か と いかり を ぶつける。しかし、ろうば は おびえる ことなく...",
    "question": "老婆は下人に対して、死体の髪を抜く悪事についてどのような冷徹な生存の論理を語りましたか。",
    "answers": ["「この死んだ女も人を騙して(だまして)生きており、生きるために悪事(あくじ)を働くのは仕方がない」という論理"],
    "wrong_answers": ["「『破戒(はかい)』の(の)ように被差別部落出身であることを隠すのは悪事だから、今すぐ全校生徒の前で謝罪しろ」という論理", "「『和解(わかい)』の(の)ように長年の不和を解消するために、実家へ行って父親と毎日穏やかに食事をしろ」という論理", "「『走れメロス(はしれめろす)』の(の)ように親友を身代わりにし、三日間の猶予の間に妹の結婚式を強行しろ」という論理"],
    "english": "The servant, out of a fierce sense of justice, seized the old woman and poured out his anger: 'What an evil deed to pluck a dead person's hair!' However, the old woman answered without fear: 'This dead woman used to live by selling snake meat pretending it was dried fish. If I do not make wigs from this hair to sell, I will starve to death. Doing evil to survive is unavoidable,' stating a cold logic of survival.",
    "japanese": "老婆を捕らえた下人に、彼女は「この死んだ女も蛇の肉を魚と偽って売っていた。生きるために悪事をなすことは許されるはずだ」と、極限下の生存の論理を主張します。",
    "explanation": {
      "en": "The old woman argued that doing evil is necessary and justified for survival: '「この死んだ(しんだ)女は(おんなは)...偽って(いつわって)売って(うって)暮らして(くらして)いた。私は...カツラを(かつらお)作って(つくって)売らねば(うらねば)飢え死に(うえじに)してしまう。生きるために(いきるために)悪事を(あくじお)働くのは(はたらくのは)仕方がない(しかたがない)...'.",
      "ja": "文章の中に「『この死んだ女は、蛇の肉を干し魚だと偽って売って暮らしていた。私はこの髪でカツラを作って売らねば飢え死にしてしまう。生きるために悪事を働くのは仕方がないことだ』と、冷徹な生存の論理を語ったのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_74",
    "type": "reading",
    "category": "graded_reader",
    "passage": "老婆の(ろうばの)「生きるための(いきるための)悪(あく)の肯定(こうてい)」の言葉を(ことばお)聞いた(きいた)瞬間(しゅんかん)、下人の(げにんの)心の中に(こころのなかに)あった正義感は(せいぎかんは)一瞬にして(いっしゅんにして)消え去った(きえさった)。彼には(かれには)「ならば(ならば)、自分が(じぶんが)お前から(おまえから)衣服を(いふくお)奪い去って(うばいさって)盗人(ぬすびと)になっても(になっても)恨むまい(うらむまい)な。そうしなければ(そうしなければ)自分も(じぶんが)飢え死に(うえじに)するのだから」という、冷徹な(れいてくな)「エゴイズム(えごいずむ)」の(の)悪への(あくへの)勇気が(ゆうきが)湧き起こる(わきおこる)のだった。",
    "pronunciation": "ろうば の いきる ための あく の こうてい の ことば を きいた しゅんかん、げにん の こころ の なか に あった せいぎかん は いっしゅん にして きえさった。",
    "question": "老婆の言葉を聴いた下人の心に、どのような悪への「勇気」が湧き起こりましたか。",
    "answers": ["「ならば、自分が(じぶんが)お前から衣服を(いふくお)奪って盗人(ぬすびと)になっても恨むまい」という悪への勇気"],
    "wrong_answers": ["「ならば、自分が(じぶんが)お前を虎に変身させて、一緒に月に向かって咆哮しよう」という悪への勇気", "「ならば、自分が(じぶんが)お前のために八ヶ岳のサナトリウムの白樺林をすべて買い取ろう」という悪への勇気", "「ならば、自分が(じぶんが)お前のために丸善の画集の城の上に黄金色のレモンを置こう」という悪への勇気"],
    "english": "The moment he heard the old woman's words of 'affirming evil for survival,' the sense of justice inside the servant's heart vanished in an instant. A cold 'egoistic' courage for evil welled up in him: 'Then, you won't resent me if I strip your clothes off to become a thief. If I do not, I too will starve to death.'",
    "japanese": "老婆の言葉を聞いた下人は、一転して「それならば自分が老婆の着物を剥ぎ取って強盗になっても文句はあるまい」と、生存のための悪を実践する決意をします。",
    "explanation": {
      "en": "Hearing her logic, he felt the egoistic courage to rob her to survive: '「ならば(ならば)、自分が(じぶんが)お前から(おまえから)衣服を(いふくお)奪い去って(うばいさって)盗人(ぬすびと)になっても(になっても)恨むまい(うらむまい)な。...」という、冷徹な(れいてくな)「エゴイズム(えごいずむ)」の(の)悪への(あくへの)勇気(ゆうき)...'.",
      "ja": "文章の中に「彼には『ならば、自分がお前から衣服を奪い去って盗人になっても恨むまいな。そうしなければ自分も飢え死にするのだから』という、冷徹な『エゴイズム』の悪への勇気が湧き起こるのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_75",
    "type": "reading",
    "category": "graded_reader",
    "passage": "下人は(げにんは)老婆を(ろうばお)組み伏せ(くみふせ)、彼女の(かのじょの)衣服を(いふくお)強引に(ごういんに)剥ぎ取り(はぎとり)、「これが(これが)己の(おのれの)生きる(いきる)道(みち)だ！」と叫ぶ(さけぶ)ようにして(ようにして)闇の(やみの)中に(なかに)駆け下り(かけおり)、消え去っていった(きえさっていった)。残された(のこされた)半裸の(はんらの)老婆が(ろうばが)不気味に(ぶきみに)喘ぐ(あえぐ)なか、羅生門の(らしょうもんの)下(した)には(には)ただ「黒洞々たる(こくとうとうたる)夜(よる)」があるばかりで、下人の(げにんの)行方は(ゆくえは)誰も知らない(だれもしらない)という、人間の(にんげんの)深淵の(しんえんの)エゴを描く(えがく)あまりにも(あまりにも)完璧な(かんぺきな)ラストシーン(らすとしーん)である。",
    "pronunciation": "げにん は ろうば を くみふせ、かのじょ の いふく を ごういん に はぎとり、これ が おのれ の いきる みち だ と さけぶ ようにして やみ の なかに かけおり、きえさっていった。",
    "question": "『羅生門』のあまりにも完璧な結末において、老婆の衣服を剥ぎ取った下人が消えた後、そこには何があるばかりでしたか。 (あったばかりでしたか)",
    "answers": ["下人(げにん)の行方は(ゆくえは)誰も(だれも)知らず、ただ「黒洞々(こくとうとう)たる夜(よる)」があるばかりだった"],
    "wrong_answers": ["下人の(げにんの)上には(うえには)美しい桜が満開に咲き乱れ、ただ「京都の(きょうとの)お花見パーティー」があるばかりだった", "下人の(げにんの)頭は(あたまは)真っ赤に(まっかに)燃え上がり(もえあがり)、ただ「炎天下の(えんてんかの)東京の(とうきょうの)街頭」があるばかりだった", "下人の(げにんの)前には(まえには)美しい(うつくしい)灯台が(とうだいが)輝き(かがやき)、ただ「伊勢湾の(いせわんの)静かな(しずかな)潮騒(しおさい)の音」があるばかりだった"],
    "english": "The servant pinned the old woman down, forcibly stripped her of her clothes, and as if shouting 'This is my way to survive!' rushed down into the darkness and vanished. While the remaining half-naked old woman gasped creepily, under the Rashomon there was only a 'cavernous black night,' and no one knew the servant's whereabouts. A perfect ending portraying the deep abyss of human egoism.",
    "japanese": "下人は老婆を剥ぎ取り、着物を奪って闇の中へ疾走します。残された老婆が這い起きる中、門の下にはただ「黒洞々たる夜」が広がるのみで、彼の行方は知れないという、凄絶な余韻を残す大傑作です。",
    "explanation": {
      "en": "The servant vanished into the night, leaving only a cavernous black night under Rashomon: '下人の(げにんの)行方は(ゆくえは)誰も知らない(だれもしらない)という...ただ「黒洞々たる(こくとうとうたる)夜(よる)」があるばかりで...'.",
      "ja": "文章の中に「消え去っていった。残された半ら半裸の老婆が不気味に喘ぐなか、羅生門の下にはただ『黒洞々たる夜』があるばかりで、下人の行方は誰も知らないという」とあります。"
    }
  }
];

cache.n1['11'] = story11;
cache.n1['12'] = story12;
cache.n1['13'] = story13;
cache.n1['14'] = story14;
cache.n1['15'] = story15;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log('Successfully appended stories 11 to 15 for N1 to cache!');
