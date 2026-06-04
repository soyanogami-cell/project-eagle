import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

const story35 = [
  {
    "id": "gr_n5_171",
    "type": "reading",
    "category": "graded_reader",
    "passage": "正直(しょうじき)な木こり(きこり)がいました。ある日(ひ)、川(かわ)の近く(ちかく)で木(き)を切って(きって)いました。でも、手(て)が滑って(すべって)大切な(たいせつな)鉄(てつ)の斧(おの)を川(かわ)に落として(おとして)しまいました。木こり(きこり)は「どうしよう」と泣き(なき)ました。",
    "pronunciation": "しょうじき な きこり が いました。あるひ、かわ の ちかく で き を きっていました。でも、て が すべって たいせつな てつ の おの を かわ に おとして しまいました。きこり は どうしよう と なきました。",
    "question": "木こりは川に何を落としましたか。",
    "answers": ["鉄の斧(おの)"],
    "wrong_answers": ["金の斧(おの)", "銀の斧(おの)", "おにぎり"],
    "english": "There was an honest woodcutter. One day, he was cutting wood near the river. However, his hand slipped and he dropped his precious iron axe into the river. The woodcutter cried, saying 'What should I do?'",
    "japanese": "正直な木こりは、仕事中に大切な鉄の斧を川に落としてしまい、泣いてしまいました。",
    "explanation": {
      "en": "The passage says '大切な(たいせつな)鉄(てつ)の斧(おの)を川(かわ)に落として(おとして)しまいました' (dropped his precious iron axe into the river).",
      "ja": "文章に「大切な鉄の斧を川に落としてしまいました」とあります。"
    }
  },
  {
    "id": "gr_n5_172",
    "type": "reading",
    "category": "graded_reader",
    "passage": "すると、川(かわ)の中から美しい(うつくしい)神様(かみさま)が現れ(あらわれ)ました。神様(かみさま)はピカピカ光る(ひかる)金の斧(おの)を持って(もって)いました。「あなたが落とした(おとした)のは、この金の斧(おの)ですか。」正直(しょうじき)な木こり(きこり)は「いいえ、違います(ちがいます)」と答え(こたえ)ました。",
    "pronunciation": "すると、かわ の なか から うつくしい かみさま が あらわれました。かみさま は ぴかぴか ひかる きん の おの を もっていました。あなた が おとした の は、この きん の おの です か。しょうじき な きこり は いいえ、ちがいます と こたえました。",
    "question": "神様が最初に持って現れたのは何ですか。",
    "answers": ["金の斧(おの)"],
    "wrong_answers": ["銀の斧(おの)", "鉄の斧(おの)", "美味しいご飯"],
    "english": "Then, a beautiful Spirit appeared from inside the river. The Spirit held a sparkling golden axe. 'Is the one you dropped this golden axe?' The honest woodcutter answered, 'No, it is not.'",
    "japanese": "川から現れた神様は最初に金の斧を見せましたが、正直な木こりは自分の物ではないと答えました。",
    "explanation": {
      "en": "The passage states '神様(かみさま)はピカピカ光る(ひかる)金の斧(おの)を持って(もって)いました' (The Spirit held a sparkling golden axe).",
      "ja": "文章に「神様はピカピカ光る金の斧を持っていました」とあります。"
    }
  },
  {
    "id": "gr_n5_173",
    "type": "reading",
    "category": "graded_reader",
    "passage": "次に(つぎに)神様(かみさま)はピカピカ光る(ひかる)銀の斧(おの)を持って(もって)来(き)ました。「では、この銀の斧(おの)ですか。」木こり(きこり)は「いいえ、これも違います(ちがいます)」と言(い)いました。最後(さいご)に神様(かみさま)は鉄(てつ)の斧(おの)を見せ(みせ)ました。木こり(きこり)は「はい、それが私(わたし)の斧(おの)です！」と喜び(よろこび)ました。",
    "pronunciation": "つぎ に かみさま は ぴかぴか ひかる ぎん の おの を もって きました。では、この ぎん の おの です か。きこり は いいえ、これ も ちがいます と いいました。さいご に かみさま は てつ の おの を みせました。きこり は はい、それ が わたし の おの です！ と よろこびました。",
    "question": "木こりはどの斧を見て「私の斧です」と言いましたか。",
    "answers": ["鉄の斧(おの)"],
    "wrong_answers": ["金の斧(おの)", "銀の斧(おの)", "全部(ぜんぶ)自分の斧だと言った"],
    "english": "Next, the Spirit brought a sparkling silver axe. 'Then, is it this silver axe?' The woodcutter said, 'No, this is not either.' Finally, the Spirit showed the iron axe. The woodcutter rejoiced, 'Yes, that is my axe!'",
    "japanese": "神様が次に見せた銀の斧も違うと言い、最後に鉄の斧を見て「私の斧です」と喜びました。",
    "explanation": {
      "en": "The passage says '最後(さいご)に神様(かみさま)は鉄(てつ)の斧(おの)を見せ(みせ)ました。木こり(きこり)は「はい、それが私(わたし)の斧(おの)です！」と喜び(よろこび)ました' (Finally, the Spirit showed the iron axe. The woodcutter rejoiced, 'Yes, that is my axe!').",
      "ja": "文章に「最後に神様は鉄の斧を見せました。木こりは「はい、それが私の斧です！」と喜びました」とあります。"
    }
  },
  {
    "id": "gr_n5_174",
    "type": "reading",
    "category": "graded_reader",
    "passage": "神様(かみさま)は木こり(きこり)の正直(しょうじき)な心(こころ)を大変(たいへん)褒め(ほめ)ました。そして、金の斧(おの)も銀の斧(おの)も鉄(てつ)の斧(おの)も、全部(ぜんぶ)木こり(きこり)にあげました。木こり(きこり)はお金持ち(かねもち)になりました。",
    "pronunciation": "かみさま は きこり の しょうじき な こころ を たいへん ほめました。そして、きん の おの も ぎん の おの も てつ の おの も、ぜんぶ きこり に あげました。きこり は おかねもち に なりました。",
    "question": "神様は木こりの正直な心に感心してどうしましたか。",
    "answers": ["金の斧、銀の斧、鉄の斧を全部(ぜんぶ)あげた"],
    "wrong_answers": ["鉄の斧だけ返(かえ)した", "斧を全部川(かわ)に捨てた", "木こりを神様(かみさま)にした"],
    "english": "The Spirit highly praised the woodcutter's honest heart. And she gave the golden axe, the silver axe, and the iron axe all to the woodcutter. The woodcutter became rich.",
    "japanese": "神様は木こりの正直な心を褒め、金の斧、銀の斧、鉄の斧のすべてを木こりに与えました。",
    "explanation": {
      "en": "The passage says '金の斧(おの)も銀の斧(おの)も鉄(てつ)の斧(おの)も、全部(ぜんぶ)木こり(きこり)にあげました' (she gave the golden axe, the silver axe, and the iron axe all to the woodcutter).",
      "ja": "文章に「金の斧も銀の斧も鉄の斧も、全部木こりにあげました」とあります。"
    }
  },
  {
    "id": "gr_n5_175",
    "type": "reading",
    "category": "graded_reader",
    "passage": "隣(となり)の欲張り(よくばり)な男(おとこ)がそれを聞いて(きいて)、わざと斧(おの)を川(かわ)に落とし(おとし)ました。神様(かみさま)が金の斧(おの)を見せる(みせる)と、男(おとこ)は「それは私(わたし)の斧(おの)です！」と嘘(うそ)をつきました。神様(かみさま)は怒って(おこって)消え(きえ)ました。男(おとこ)は自分の斧(おの)も失い(うしない)ました。",
    "pronunciation": "となり の よくばり な おとこ が それ を きいて、わざと おの を かわ に おとしました。かみさま が きん の おの を みせる と、おとこ は それ は わたし の おの です！ と うそ を つきました。かみさま は おこって きえました。おとこ は じぶん の おの も うしないました。",
    "question": "隣の欲張りな男はどうして自分の斧も失いましたか。",
    "answers": ["金の斧を見て「私の斧だ」と嘘(うそ)をついたから"],
    "wrong_answers": ["川に落ちて(おちて)溺れたから", "神様に斧を全部盗まれたから", "仕事をしなかったから"],
    "english": "Hearing about this, the greedy neighbor deliberately dropped his axe into the river. When the Spirit showed the golden axe, the man lied, 'That is my axe!' The Spirit got angry and vanished. The man lost his own axe as well.",
    "japanese": "隣の欲張りな男は、神様に「金の斧は私の物だ」と嘘をついたため、神様を怒らせて自分の斧も失いました。",
    "explanation": {
      "en": "The passage states '「それは私(わたし)の斧(おの)です！」と嘘(うそ)をつきました。神様(かみさま)は怒って(おこって)消え(きえ)ました' (the man lied, 'That is my axe!' The Spirit got angry and vanished).",
      "ja": "文章に「男は「それは私の斧です！」と嘘をつきました。神様は怒って消えました」とあります。"
    }
  }
];

const story36 = [
  {
    "id": "gr_n5_176",
    "type": "reading",
    "category": "graded_reader",
    "passage": "新しい(あたらしい)服(ふく)が大好(だいす)きな王様(おうさま)がいました。ある日(ひ)、二(ふた)人のずるい仕立て屋(したてや)（詐欺師(さぎし)）が来(き)ました。彼ら(かれら)は「頭(あたま)の悪い(わるい)人(ひと)には見え(みえ)ない不思議(ふしぎ)な布(ぬの)」を作(つく)ると言(い)いました。王様(おうさま)は彼ら(かれら)にたくさんのお金(おかね)をあげました。",
    "pronunciation": "あたらしい ふく が だいすき な おうさま が いました。あるひ、ふたり の ずるい したてや（さぎし） が きました。かれら は あたま の わるい ひと には みえない ふしぎな ぬの を つくる と いいました。おうさま は かれら に たくさん の おかね を あげました。",
    "question": "仕立て屋（詐欺師）たちはどんな布を作ると言いましたか。",
    "answers": ["頭の悪い(わるい)人(ひと)には見え(みえ)ない布"],
    "wrong_answers": ["空(そら)を飛(と)べる布", "ピカピカ光る(ひかる)金の布", "とても重い(おもい)布"],
    "english": "There was an Emperor who loved new clothes very much. One day, two cunning tailors (swindlers) came. They said they would make a mysterious cloth invisible to stupid people. The Emperor gave them a lot of money.",
    "japanese": "新しい服が大好きな王様に、仕立て屋（詐欺師）たちは「頭の悪い人には見えない不思議な布」を作ると持ちかけました。",
    "explanation": {
      "en": "The passage says '彼ら(かれら)は「頭(あたま)の悪い(わるい)人(ひと)には見え(みえ)ない不思議(ふしぎ)な布(ぬの)」を作(つく)ると言(い)いました' (They said they would make a mysterious cloth invisible to stupid people).",
      "ja": "文章に「頭の悪い人には見えない不思議な布を作ると言いました」とあります。"
    }
  },
  {
    "id": "gr_n5_177",
    "type": "reading",
    "category": "graded_reader",
    "passage": "仕立て屋(したてや)たちは何も(なにも)ない織機(しょっき)で糸(いと)を織る(おる)真似(まね)をしました。家来(けらい)たちは見に行(い)きましたが、何も(なにも)見え(みえ)ませんでした。でも、「見え(みえ)ない」と言う(いう)と頭(あたま)が悪い(わるい)と思われる(おもわれる)ので、「とても綺麗(きれい)な布(ぬの)です」と嘘(うそ)をつきました。",
    "pronunciation": "したてやたちは なにも ない しょっき で いと を おる まね を しました。けらいたち は みに いきました が、なにも みえませんでした。でも、みえない と いう と あたま が わるい と おもわれる ので、とても きれいな ぬの です と うそ を つきました。",
    "question": "見に行った家来たちはどうして嘘をつきましたか。",
    "answers": ["「見えない」と言うと頭が悪いと思われるのが怖かったから"],
    "wrong_answers": ["本当に綺麗な布が見えたから", "王様を驚かせたかったから", "仕立て屋たちが怖かったから"],
    "english": "The tailors pretended to weave threads on an empty loom. The ministers went to see it, but they could see nothing. However, because saying 'I cannot see' would make people think they were stupid, they lied, 'It is a very beautiful cloth.'",
    "japanese": "家来たちは何も見えませんでしたが、頭が悪いと思われるのを恐れて「とても綺麗な布だ」と嘘をつきました。",
    "explanation": {
      "en": "The passage explains '「見え(みえ)ない」と言う(いう)と頭(あたま)が悪い(わるい)と思われる(おもわれる)ので、「とても綺麗(きれい)な布(ぬの)です」と嘘(うそ)をつきました' (because saying 'I cannot see' would make people think they were stupid, they lied, 'It is a very beautiful cloth').",
      "ja": "文章に「「見えない」と言うと頭が悪いと思われるので...嘘をつきました」とあります。"
    }
  },
  {
    "id": "gr_n5_178",
    "type": "reading",
    "category": "graded_reader",
    "passage": "王様(おうさま)も自分(じぶん)で見に行(い)きました。王様(おうさま)にも何も(なにも)見え(みえ)ませんでした。でも、王様(おうさま)も「見え(みえ)ない」と言う(いう)のが恥ずかしく(はずかしく)て、「素晴らしい(すばらしい)布(ぬの)だ！」と嘘(うそ)をつきました。仕立て屋(したてや)たちは王様(おうさま)に服(ふく)を着せる(きせる)真似(まね)をしました。",
    "pronunciation": "おうさま も じぶん で みに いきました。おうさま にも なにも みえませんでした。でも、おうさま も みえない と いう の が はずかしくて、すばらしい ぬの だ！ と うそ を つきました。したてやたちは おうさま に ふく を きせる まね を しました。",
    "question": "王様は布が見えましたか。",
    "answers": ["見えなかったが、恥ずかしいので嘘をついた"],
    "wrong_answers": ["本当に見えたので喜んだ", "仕立て屋たちをすぐに逮捕した", "寒かったのでマフラーを巻いた"],
    "english": "The Emperor went to see it himself. The Emperor also could see nothing. However, the Emperor was also embarrassed to say 'I cannot see,' so he lied, 'It is a wonderful cloth!' The tailors pretended to dress the Emperor in the clothes.",
    "japanese": "王様自身も何も見えませんでしたが、恥ずかしくて「素晴らしい布だ」と嘘をつき、服を着る真似をされました。",
    "explanation": {
      "en": "The passage says '王様(おうさま)にも何も(なにも)見え(みえ)ませんでした。でも...「素晴らしい(すばらしい)布(ぬの)だ！」と嘘(うそ)をつきました' (The Emperor also could see nothing. However... he lied, 'It is a wonderful cloth!').",
      "ja": "文章に「王様にも何も見えませんでした。でも、王様も「見えない」というのが恥ずかしくて...嘘をつきました」とあります。"
    }
  },
  {
    "id": "gr_n5_179",
    "type": "reading",
    "category": "graded_reader",
    "passage": "王様(おうさま)は裸(はだか)のまま、街(まち)でパレードをしました。街(まち)の人々(ひとびと)もみんな嘘(うそ)をついて、「王様(おうさま)の新しい(あたらしい)服(ふく)はとても美しい(うつくしい)ですね！」と大声(おおごえ)で叫び(さけび)ました。王様(おうさま)は得意(とくい)そうに歩(ある)きました。",
    "pronunciation": "おうさま は はだか の まま、まち で ぱれーど を しました。まち の ひとびと も みんな うそ を ついて、おうさま の あたらしい ふく は とても うつくしい です ね！ と おおごえ で さけびました。おうさま は とくいそう に あるきました。",
    "question": "王様はどのような格好で街を歩きましたか。",
    "answers": ["裸(はだか)のまま"],
    "wrong_answers": ["金の鎧(よろい)を着て", "パジャマを着て", "綺麗なドレスを着て"],
    "english": "The Emperor paraded through the town completely naked. The townspeople also lied and shouted in loud voices, 'The Emperor's new clothes are so beautiful!' The Emperor walked proudly.",
    "japanese": "王様は裸のまま街を行進し、人々も頭が悪いと思われないように「とても美しい服だ」と叫びました。",
    "explanation": {
      "en": "The passage says '王様(おうさま)は裸(はだか)のまま、街(まち)でパレードをしました' (The Emperor paraded through the town completely naked).",
      "ja": "文章に「王様は裸のまま、街でパレードをしました」とあります。"
    }
  },
  {
    "id": "gr_n5_180",
    "type": "reading",
    "category": "graded_reader",
    "passage": "その時(とき)、一人の小さな子供(こども)が叫び(さけび)ました。「王様(おうさま)は裸(はだか)だよ！ 何も(なにも)着て(きて)いないよ！」人々(ひとびと)はみんな「そうだ、本当に(ほんとうに)裸(はだか)だ！」と笑い(わらい)出(だ)しました。王様(おうさま)は恥ずかしく(はずかしく)て真っ赤(まっか)になりましたが、パレードを続け(つづけ)ました。",
    "pronunciation": "そのとき、ひとり の ちいさな こども が さけびました。おうさま は はだか だ よ！ なにも きていない よ！ ひとびと は みんな そうだ、ほんとう に はだか だ！ と わらいだしました。おうさま は はずかしくて まっか に なりました が、ぱれーど を つづけました。",
    "question": "王様が何も着ていないことを最初に大声で言ったのは誰ですか。",
    "answers": ["一人の小さな子供(こども)"],
    "wrong_answers": ["賢い家来(けらい)", "隣の国の王様", "仕立て屋(したてや)"],
    "english": "At that moment, a small child shouted, 'The Emperor is naked! He isn't wearing anything at all!' The people all started to laugh, saying 'That's right, he really is naked!' The Emperor turned bright red with embarrassment but continued the parade.",
    "japanese": "一人の小さな子供が「王様は裸だよ」と叫んだことで、人々は笑い出し、王様は恥ずかしく思いながらもパレードを続けました。",
    "explanation": {
      "en": "The passage says 'その時(とき)、一人の小さな子供(こども)が叫び(さけび)ました。「王様(おうさま)は裸(はだか)だよ！」' (At that moment, a small child shouted, 'The Emperor is naked!').",
      "ja": "文章に「その時、一人の小さな子供が叫びました。「王様は裸だよ！何も着ていないよ！」」とあります。"
    }
  }
];

cache.n5['35'] = story35;
cache.n5['36'] = story36;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log("Successfully appended stories 35 and 36 to cache!");
