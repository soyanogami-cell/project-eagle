import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

const story36 = [
  {
    "id": "gr_n4_176",
    "type": "reading",
    "category": "graded_reader",
    "passage": "むかし、足柄山(あしがらやま)に、赤くて(あかくて)丸々とした(まるまるとした)健康な(けんこうな)男の子(おとcoords)「金太郎(きんたろう)」が住んで(すんで)いました。彼はとても力持ちで(ちからもちで)、お母さん(おかあさん)が作った(つくった)赤い(あかい)腹掛け(はらがけ)をつけ、大きな(おおきな)鉞(まさかり)を担いで(かついで)いました。",
    "pronunciation": "むかし、あしがらやま に、あかくて まるまるとした けんこうな おとこのこ きんたろう が すんでいました。かれ は とても ちからもち で、おかあさん が つくった あかい はらがけ を つけ、おおきな まさかり を かついんでいました。",
    "question": "金太郎は頭に鉞を担いで、どのような腹掛けをつけていましたか。",
    "answers": ["お母さん(おかあさん)が作った(つくった)赤い(あかい)腹掛け(はらがけ)"],
    "wrong_answers": ["お寺の(おてらの)和尚(おしょう)が書いた(かいた)白い(しろい)布", "絶対に(ぜったいに)開けてはならない(あけてはならない)美しい(うつくしい)箱", "大男(おおおとこ)の金の(きんの)卵(たまご)の殻"],
    "english": "Long ago, on Mount Ashigara, lived a plump, healthy red boy named Kintaro. He was extremely strong, wore a red apron made by his mother, and carried a large broadaxe on his shoulder.",
    "japanese": "昔、足柄山に金太郎という非常に力持ちで丸々とした健康な男児が住んでおり、母の作った赤い腹掛けを身に着け、鉞を担いでいました。",
    "explanation": {
      "en": "The passage states 'お母さん(おかあさん)が作った(つくった)赤い(あかい)腹掛け(はらがけ)' (a red apron made by his mother).",
      "ja": "文章の中に「お母さんが作った赤い腹掛けをつけ」とあります。"
    }
  },
  {
    "id": "gr_n4_177",
    "type": "reading",
    "category": "graded_reader",
    "passage": "山に(やまに)住む(すむ)兎(うさぎ)や猿(さる)、鹿(しか)などの動物(どうぶつ)たちはみんな金太郎(きんたろう)の友達(ともだち)でした。彼は毎日(まいにち)、動物(どうぶつ)たちと相撲を(すもうを)とって遊び(あそび)ました。特に(とくに)体が(からだが)大きく(おおきく)強い(つよい)熊(くま)との相撲(すもう)でも、金太郎(きんたろう)はいつも勝ちました(かちました)。",
    "pronunciation": "やま に すむ うさぎ や さる、しか など の どうぶつたち は みんな きんたろう の ともだち でした。かれ は まいにち、どうぶつたち と すもう を とって あそびました。とくに からだ が おおきく つよい くま との すもう でも、きんたろう は いつも かちました。",
    "question": "金太郎は山の動物たちと何をして遊んでいましたか。",
    "answers": ["相撲(すもう)をとって遊ぶ(あそぶ)こと"],
    "wrong_answers": ["美しい(うつくしい)笛の(ふえの)音(おと)を響かせる(ひびかせる)こと", "琵琶(びわ)を弾いて(ひいて)「平家物語」を歌う(うたう)こと", "瓢箪(ひょうたん)にお酒(さけ)をいっぱい詰めて(つめて)飲む(のむ)こと"],
    "english": "The rabbits, monkeys, deer, and other animals living in the mountains were all Kintaro's friends. He wrestled sumo with the animals every day. Even in sumo against the especially big and strong bear, Kintaro always won.",
    "japanese": "山の動物たちはみんな彼の友だちで、毎日相撲をとって遊んでおり、体が大きくて力強い熊が相手でも金太郎は負けませんでした。",
    "explanation": {
      "en": "He played by wrestling sumo: '毎日(まいにち)、動物(どうぶつ)たちと相撲を(すもうを)とって遊び(あそび)ました'.",
      "ja": "文章の中に「動物たちと相撲をとって遊びました」とあります。"
    }
  },
  {
    "id": "gr_n4_178",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある日(ひ)、谷(たに)の川(かわ)に橋(はし)がなくて、動物(どうぶつ)たちは渡れず(わたれず)困って(こまって)いました。金太郎(きんたろう)は近くの(ちかくの)大きな(おおきな)大木(たいぼく)を「よいしょ！」と両手で(りょうてで)根こそぎ(ねこそぎ)引き抜き(ひきぬき)、川に(かわに)架けて(かけて)立派な(りっぱな)橋(はし)を作って(つくって)あげました。動物(どうぶつ)たちは大喜び(おおよろこび)しました。",
    "pronunciation": "あるひ、たに の かわ に はし が なくて、どうぶつたち が わたれず こまっていました。きんたろう は ちかく の おおきな たいぼく を よいしょ！ と りょうて で ねこそぎ ひきぬき、かわ に かけて りっぱな はし を つくって あげました。どうぶつたち は おおよろこび しました。",
    "question": "川を渡れず困っている動物たちのために、金太郎はどうしましたか。",
    "answers": ["大きな(おおきな)大木(たいぼく)を根こそぎ(ねこそぎ)引き抜いて(ひきぬいて)橋(はし)を作った(つくった)"],
    "wrong_answers": ["絶対に(ぜったいに)開けてはならない(あけてはならない)箱(はこ)を川(かわ)に投げた", "海の(うみの)亀(かめ)に変身(へんしん)して背中(せなか)に乗せて(のせて)渡した", "大ムカデを退治(たいじ)して三上山(みかみやま)の石(いし)で橋(はし)を作った"],
    "english": "One day, there was no bridge over the valley river, and the animals were troubled as they couldn't cross. Kintaro pulled a large tree near them out by the roots with both hands, 'Yoisho!', and laid it across the river to make a splendid bridge. The animals were overjoyed.",
    "japanese": "ある日、谷川に橋がなくて困っている動物たちのために、金太郎は近くの巨木を力任せに引き抜いて川に架け、見事な橋を作ってあげました。",
    "explanation": {
      "en": "He pulled out a tree and made a bridge: '大きな(おおきな)大木(たいぼく)を「よいしょ！」と両手で(りょうてで)根こそぎ(ねこそぎ)引き抜き(ひきぬき)、川に(かわに)架けて(かけて)'.",
      "ja": "文章の中に「大きな大木を...引き抜き、川に架けて立派な橋を作ってあげました」とあります。"
    }
  },
  {
    "id": "gr_n4_179",
    "type": "reading",
    "category": "graded_reader",
    "passage": "この様子(ようす)を偶然(ぐうぜん)見ていた(みていた)武士(ぶし)の源頼光(みなもとのよりみつ)は、金太郎(きんたろう)の並外れた(なみはずれた)力(ちから)に非常に(ひじょうに)驚きました(おどろきました)。「この子は将来(しょうらい)素晴らしい(すばらしい)武士(ぶし)になる」と考え(かんがえ)、金太郎(きんたろう)をお母さん(おかあさん)から預かって(あずかって)都(みやこ)へ連れて行く(つれていく)ことにしました。",
    "pronunciation": "this ようす を ぐうぜん みていた ぶし の みなもとのよりみつ は、きんたろう の なみはずれた ちから に ひじょう に おどろきました。この こ は しょうらい すばらしい ぶし に なる と かんがえ、きんたろう を おかあさん から あずかって みやこ へ つれていく こと に しました。",
    "question": "金太郎の並外れた力を見て驚き、彼を都へ連れて行った武士は誰ですか。",
    "answers": ["源頼光(みなもとのよりみつ)"],
    "wrong_answers": ["源義経(みなもとのよしつね)", "俵藤太(たわらのとうた)", "渡辺綱(わたなべのつな)"],
    "english": "The warrior Minamoto no Yorimitsu, who happened to witness this, was extremely surprised by Kintaro's extraordinary strength. Thinking 'This boy will become a splendid warrior in the future,' he took Kintaro from his mother and decided to lead him to the capital.",
    "japanese": "この様子をたまたま見ていた武士の源頼光は、金太郎の常人離れした怪力に驚嘆し、「将来有望な武士になる」と母親から預かって都へ連れて行きました。",
    "explanation": {
      "en": "Minamoto no Yorimitsu took Kintaro to the capital: '武士(ぶし)の源頼光(みなもとのよりみつ)は...都(みやこ)へ連れて行く(つれていく)'.",
      "ja": "文章の中に「武士の源頼光は...金太郎をお母さんから預かって都へ連れて行くことにしました」とあります。"
    }
  },
  {
    "id": "gr_n4_180",
    "type": "reading",
    "category": "graded_reader",
    "passage": "都(みやこ)へ行った金太郎(きんたろう)は、「坂田金時(さかたのきんとき)」という名前(なまえ)をもらい、頼光の四天王(してんのう)の一人(ひとり)になりました。彼は渡辺綱(わたなべのつな)らと一緒に(いっしょに)、大江山(おおえやま)の鬼退治(おにたいじ)などで大活躍(だいかつやく)し、日本中(にほんじゅう)にその名(な)を知られる(しられる)強い(つよい)武士(ぶし)になりました。",
    "pronunciation": "みやこ へ いった きんたろう は、さかたのきんとき という なまえ を もらい、よりみつ の してんのう の ひとり に なりました。かれ は わたべのつな ら と いっしょ に、おおえやま の おにたいじ など で だいかつやく し、にほんじゅう に その な を しられる つよい ぶし に なりました。",
    "question": "都へ行って武士になった金太郎は、何という名前をもらいましたか。",
    "answers": ["「坂田金時(さかたのきんとき)」"],
    "wrong_answers": ["「武蔵坊弁慶(むさしぼうべんけい)」", "「藤原秀郷(ふじわらのひでさと)」", "「浦島太郎(うらしまたろう)」"],
    "english": "Upon going to the capital, Kintaro was given the name 'Sakata no Kintoki' and became one of Yorimitsu's four guardians. Alongside Watanabe no Tsuna and others, he played an active role in slaying the ogres of Mount Oeyama, becoming a famous strong warrior known throughout Japan.",
    "japanese": "都で「坂田金時」と名乗った金太郎は頼光四天王の一人に列せられ、大江山の鬼退治などで大活躍し、天下にその名を轟かせる勇士となりました。",
    "explanation": {
      "en": "He was named Sakata no Kintoki: '「坂田金時(さかたのきんとき)」という名前(なまえ)をもらい'.",
      "ja": "文章の中に「『坂田金時』という名前をもらい」とあります。"
    }
  }
];

const story37 = [
  {
    "id": "gr_n4_181",
    "type": "reading",
    "category": "graded_reader",
    "passage": "むかし、佐野(さの)という地(ち)に、佐野源左衛門常世(さのげんざえもんつねよ)というかつては豊か(ゆたか)だったが、親戚(しんせき)に領地(りょうち)を奪われて(うばわれて)貧しく(まずしく)暮らして(くらして)いる武士(ぶし)がいました。彼はみすぼらしい(みすぼらしい)家(いえ)に住み(すみ)ながらも、武士の心(ぶしのこころ)とプライドを失って(うしなって)いませんでした。",
    "pronunciation": "むかし、さの という ち に、さのげんざえもんつねよ という かつて は ゆたか だった が、しんせき に りょうち を うばわれて まずしく くらして いる ぶし が いました。かれ は みすぼらしい いえ に すみ ながら も、ぶし の こころ と ぷらいど を うしなって いませんでした。",
    "question": "佐野源左衛門常世はどのような状態で暮らしていましたか。",
    "answers": ["領地(りょうち)を奪われて(うばわれて)貧しく(まずしく)みすぼらしい(みすぼらしい)暮らし(くらし)"],
    "wrong_answers": ["琵琶(びわ)の名手(めいしゅ)として天皇(てんのう)からたくさんの褒美(ほうび)をもらう暮らし", "竜宮城(りゅうぐうじょう)の乙姫(おとひめ)の家来(けらい)として幸せな(しあわせな)暮らし", "大ムカデを退治(たいじ)して「米俵(こめだわら)」に囲まれた(かこまれた)暮らし"],
    "english": "Long ago, in a place called Sano, there was a warrior named Sano Genzaemon Tsuneyo who was once wealthy but lived in poverty after his relatives seized his estate. Although living in a shabby house, he never lost his warrior spirit and pride.",
    "japanese": "昔、佐野の地に佐野源左衛門常世という貧しい武士が住んでおり、親族に領地を奪われて零落しながらも、武士の誇りと精神は失っていませんでした。",
    "explanation": {
      "en": "He lived in poverty after losing his estate: '親戚(しんせき)に領地(りょうち)を奪われて(うばわれて)貧しく(まずしく)暮らして(くらして)いる'.",
      "ja": "文章の中に「親戚に領地を奪われて貧しく暮らしている武士がいました」とあります。"
    }
  },
  {
    "id": "gr_n4_182",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある大雪の(おおゆきの)夜(よる)、一人の(ひとりの)旅の(たびの)僧(そう)が寒さ(さむさ)に震え(ふるえ)ながら彼の家(いえ)を訪ね(たずね)、「一晩(ひとばん)泊めて(とめて)ほしい」と頼みました(たのみました)。貧しい(まずしい)源左衛門(げんざえもん)は、暖房(だんぼう)の薪(まき)もなくて困りました(こまりました)が、快く(こころよく)僧(そう)を招き入れました(まねきいれました)。",
    "pronunciation": "ある おおゆき の よる、ひとり の たび の そう が さむさ に ふるえ ながら かれ の いえ を たずね、ひとばん とめて ほしい と たのみました。まずしい げんざえもん は、だんぼう の まき も なくて こまりました が、こころよく そう を まねきいれました。",
    "question": "大雪の夜、源左衛門の家を訪ねて一晩泊めてほしいと頼んだのは誰ですか。",
    "answers": ["一人の(ひとりの)旅の(たびの)僧(そう)"],
    "wrong_answers": ["顔(かお)を白い(しろい)布(ぬの)で隠した(かくした)牛若丸", "頭(あたま)に大きくて(おおきくて)頑丈な(がんじょうな)鉢(はち)をかぶった姫", "大江山(おおえやま)の鬼(おに)の酒呑童子"],
    "english": "One night of heavy snow, a traveling monk shivering with cold visited his house and requested, 'Please let me stay for a night.' The poor Genzaemon was troubled because he had no firewood for heating, but he warmly welcomed the monk inside.",
    "japanese": "大雪が降る厳しい寒さの夜、一人の修行僧が訪ねてきて一夜の宿を求め、薪すら持たないほど貧しい源左衛門でしたが、快く僧を招き入れました。",
    "explanation": {
      "en": "A traveling monk visited: '一人の(ひとりの)旅の(たびの)僧(そう)が寒さ(さむさ)に震え(ふるえ)ながら彼の家(いえ)を訪ね'.",
      "ja": "文章の中に「一人の旅の僧が寒さに震えながら彼の家を訪ね」とあります。"
    }
  },
  {
    "id": "gr_n4_183",
    "type": "reading",
    "category": "graded_reader",
    "passage": "寒がる(さむがる)僧(そう)を温める(あたためる)ため、源左衛門(げんざえもん)は、かつて大切に(たいせつに)していた「梅(うめ)」「松(まつ)」「桜(さくら)」の三つの(みっつの)立派な(りっぱな)鉢植え(はちうえ)（鉢の木(はちのき)）を持って(もって)きました。彼は「武士(ぶし)のプライドだったが、お客様(おきゃくさま)の命(いのち)には代えられない(かえられない)」と、それを斧(おの)で叩き割り(たたきわり)、暖炉(だんろ)にくべて火(ひ)を燃やしました(もやしました)。",
    "pronunciation": "さむがる そう を あたためる ため、げんざえもん は、かつて たいせつ に していた うめ、まつ、さくら の みっつ の りっぱな はちうえ（はちのき）を もってきました。かれ は ぶし の ぷらいど だった が、おきゃくさま の いのち には かえられない と、それ を おの で たたきわり、だんろ に くべて ひ を もやしました。",
    "question": "源左衛門は僧を温めるため、何を薪として火を燃やしましたか。",
    "answers": ["大切に(たいせつに)していた「梅(うめ)」「松(まつ)」「桜(さくら)」の鉢の木(はちのき)"],
    "wrong_answers": ["大蛇(おろち)が眠っていた(ねむっていた)八つの(やつの)お酒の樽", "絶対に(ぜったいに)開けてはならない(あけてはならない)玉手箱", "いくら使っても(つかっても)無くならない(なくならない)米俵"],
    "english": "To warm the freezing monk, Genzaemon brought out three splendid potted trees (plum, pine, and cherry) which he had once treasured. Saying 'These were my pride as a warrior, but they are nothing compared to a guest's life,' he chopped them down with an axe and threw them into the hearth to light a fire.",
    "japanese": "源左衛門は客人をもてなすため、かつて秘蔵していた「梅・松・桜」の盆栽（鉢の木）を「客人の命には代えられぬ」と鉞で叩き割り、薪としてくべて暖をとらせました。",
    "explanation": {
      "en": "He burned his treasured potted trees: '大切に(たいせつに)していた「梅(うめ)」「松(まつ)」「桜(さくら)」の三つの(みっつの)立派な(りっぱな)鉢植え(はちうえ)'.",
      "ja": "文章の中に「大切にしていた『梅』『松』『桜』の三つの立派な鉢植え（鉢の木）を持ってきました」とあります。"
    }
  },
  {
    "id": "gr_n4_184",
    "type": "reading",
    "category": "graded_reader",
    "passage": "翌朝(よくあさ)、僧(そう)は深く(ふかく)感謝(かんしゃ)し、「都(みやこ)に一大事(いちだいじ)があれば、あなたはどうしますか」と尋ねました(たずねました)。源左衛門(げんざえもん)は「どんなに貧しく(まずしく)ても、鎧(よろい)を着て(きて)馬(うま)に乗り(のり)、真っ先に(まっさきに)鎌倉(かまくら)へ駆けつけて(かけつけて)命(いのち)をかけて戦います(たたかいます)」と力強く(ちからづよく)答えました。",
    "pronunciation": "よくあさ、そう は ふかく かんしゃ し、みやこ に いちだいじ が あれ ば、あなた は どうします か と たずねました。げんざえもん は どんなに まずしくても、よろい を きて うま に のり、まっさき に かまくら へ かけつけて いのち を かけて たたかいます と ちからづよく こたえました。",
    "question": "源左衛門は都に一大事があったらどうすると答えましたか。",
    "answers": ["どんなに貧しく(まずしく)ても真っ先に(まっさきに)鎌倉(かまくら)へ駆けつけて(かけつけて)戦う(たたかう)"],
    "wrong_answers": ["親戚(しんせき)から領地(りょうち)を奪い返す(うばいかえす)ために卑怯な(ひきょうな)罠(わな)を仕掛ける", "お酒(さけ)の滝(たき)に行って(いって)お酒(さけ)をガブガブ飲んで(のんで)酔いつぶれる", "琵琶湖(びわこ)の底(そこ)の竜宮城(りゅうぐうじょう)へ行って(いって)乙姫(おとひめ)に相談(そうだん)する"],
    "english": "The next morning, the monk thanked him deeply and asked, 'If a great emergency occurs in the capital, what will you do?' Genzaemon answered strongly, 'No matter how poor I am, I will put on my armor, ride my horse, and rush to Kamakura ahead of everyone else to fight with my life.'",
    "japanese": "翌朝、僧は深く感謝し、「鎌倉に一大事があればどうするか」と問うと、源左衛門は「たとえ貧窮の極みであっても、真っ先に駆けつけて命を賭して戦う」と答えました。",
    "explanation": {
      "en": "He promised to rush to Kamakura in an emergency: 'どんなに貧しく(まずしく)ても、鎧(よろい)を着て(きて)馬(うま)に乗り(nori)、真っ先に(まっさきに)鎌倉(かまくら)へ駆けつけて(かけつけて)戦います(たたかいます)'.",
      "ja": "文章の中に「どんなに貧しくても、鎧を着て馬に乗り、真っ先に鎌倉へ駆けつけて命をかけて戦います」とあります。"
    }
  },
  {
    "id": "gr_n4_185",
    "type": "reading",
    "category": "graded_reader",
    "passage": "その後(ご)、鎌倉(かまくら)から緊急の(きんきゅうの)招集(しょうしゅう)がかかりました。源左衛門(げんざえもん)がボロボロの鎧(よろい)と痩せた(やせた)馬(うま)で駆けつける(かけつける)と、待っていたのはあの旅の(たびの)僧(そう)（実は(じつは)鎌倉幕府の(かまくらばくふの)最高権力者(さいこうけんりょくしゃ)・北条時頼(ほうじょうときより)）でした。時頼(ときより)は源左衛門(げんざえもん)の忠誠心(ちゅうせいしん)と「鉢の木(はちのき)」の恩(おん)を称え(たたえ)、かつての領地(りょうち)に加え(くわえ)、「梅(うめ)」「松(まつ)」「桜(さくら)」という名(な)のつく三つの(みっつの)新しい(あたらしい)領地(りょうち)を与えました(あたえました)。",
    "pronunciation": "そのご、かまくら から きんきゅう の しょうしゅう が かかりました。げんざえもん が ぼろぼろ の よろい と やせた うま で かけつける と、まっていた の は あの たび の そう（じつ は かまくらばくふ の さいこうけんりょくしゃ ほうじょうときより）でした。ときより は げんざえもん の ちゅうせいしん と はちのき の おん を たたえ、かつて の りょうち に くわえ、うめ、まつ、さくら という な の つく みっつ の あたらしい りょうち を あたえました。",
    "question": "北条時頼は、鉢の木の恩と源左衛門の忠誠心を称えて何を与えましたか。",
    "answers": ["かつての領地(りょうち)と「梅(うめ)」「松(まつ)」「桜(さくら)」の名(な)がついた三つの(みっつの)領地(りょうち)"],
    "wrong_answers": ["絶対に(ぜったいに)開けてはならない(あけてはならない)不思議な(ふしぎな)玉手箱", "大ムカデを退治(たいじ)するための素晴らしい(すばらしい)十握剣", "いくら食べても(たべても)無くならない(なくならない)大きな米俵"],
    "english": "Later, an emergency summons was issued from Kamakura. When Genzaemon rushed there in tattered armor and a thin horse, waiting for him was that traveling monk—who was actually Hojo Tokiyori, the highest authority of the Kamakura Shogunate. Praising Genzaemon's loyalty and his favor of the 'potted trees', Tokiyori restored his former estate and granted him three new estates named 'Plum', 'Pine', and 'Cherry'.",
    "japanese": "その後、実際に鎌倉から招集命令が出た際、源左衛門がぼろぼろの装備で駆けつけると、あの僧が執権・北条時頼その人であり、彼の忠誠を賞して「梅・松・桜」にちなんだ三箇所の庄を与えました。",
    "explanation": {
      "en": "Tokiyori gave him his old estate and three new estates: 'かつての領地(りょうち)に加え(くわえ)、「梅(うめ)」「松(まつ)」「桜(さくら)」という名(な)のつく三つの(みっつの)新しい(あたらしい)領地(りょうち)を与えました(あたえました)'.",
      "ja": "文章の中に「かつての領地に加え、『梅』『松』『桜』という名のつく三つの新しい領地を与えました」とあります。"
    }
  }
];

const story38 = [
  {
    "id": "gr_n4_186",
    "type": "reading",
    "category": "graded_reader",
    "passage": "むかし、ある貧しい(まずしい)農村(のうそん)に、「寝太郎(ねたろう)」という若者(わかもの)がいました。彼は文字通り(もじどおり)「三年と三月(さんねんとみつき)」の間(あいだ)、全く(まったく)働かずに(はたらかずに)ゴロゴロと眠って(ねむって)ばかりいました。村人(むらびと)たちは「なんて怠け者(なまけもの)だ」とあきれて笑っていました。",
    "pronunciation": "むかし、ある まずしい のうそん に、ねたろう という わかもの が いました。かれ は もじどおり さんねん と みつき の あいだ、まったく はたらかずに ごろごろ と ねむって ばかり いました。むらびとたち は なんて なまけもの だ と あきれて わらっていました。",
    "question": "寝太郎は何の間ずっと眠ってばかりいましたか。",
    "answers": ["「三年と三月(さんねんとみつき)」の間(あいだ)"],
    "wrong_answers": ["「七日と七夜(なのかとななよ)」の間(あいだ)", "「八百年(はっぴゃくねん)」の間(あいだ)", "「千日(ぜんにち)」の間(あいだ)"],
    "english": "Long ago, in a poor farming village, lived a young man named 'Netaro' (Sleeping Taro). He literally did nothing but roll around and sleep for 'three years and three months'. The villagers were exasperated and laughed at him, calling him a lazybones.",
    "japanese": "昔、ある貧しい農村に寝太郎という若者がおり、彼は「三年三月」の間、全く仕事をせずにゴロゴロと眠ってばかりいるため、村人から呆れられていました。",
    "explanation": {
      "en": "Netaro slept for three years and three months: '「三年と三月(さんねんとみつき)」の間(あいだ)' (for three years and three months).",
      "ja": "文章の中に「『三年と三月』の間、まったく働かずにゴロゴロと眠ってばかりいました」とあります。"
    }
  },
  {
    "id": "gr_n4_187",
    "type": "reading",
    "category": "graded_reader",
    "passage": "その農村(のうそん)は、毎年(まいねん)水不足(みずぶそく)に苦しんで(くるしんで)いました。雨が(あめが)降らない(ふらない)と畑(はたけ)が枯れて(かれて)しまい、お米(おこめ)が作れなく(つくれなく)なってしまうのです。みんなが「どうすればいいのだろう」と頭を抱えて(あたまをかかえて)悲しんで(かなしんで)いました。",
    "pronunciation": "その のうそん は、まいねん みずぶそく に くるしんでいました。あめ が ふらない と はたけ が かれて しまい、おこめ が つくれなくなってしまう の です。みんな が どう すれば いい の だろう と あたま を かかえて かなしんでいました。",
    "question": "寝太郎の住む村の人々は、毎年何に苦しんでいましたか。",
    "answers": ["畑(はたけ)が枯れて(かれて)しまう激しい(はげしい)水不足(みずぶそく)"],
    "wrong_answers": ["大江山(おおえやま)から鬼(おに)が襲って(おそって)くること", "羅生門(らしょうもん)の鬼(おに)に腕(うて)を掴まれる(つかまれる)こと", "海(うみ)の亀(かめ)が猿(さる)の生肝(いきぎも)を奪いに(うばいに)来ること"],
    "english": "That farming village suffered from water shortages every year. Without rain, fields withered and rice could not be grown. Everyone held their heads in sorrow, wondering 'What should we do?'",
    "japanese": "この村は毎年ひどい水不足に悩まされており、雨が降らないと作物が枯れ果ててしまい、お米が収穫できなくなるため、村人は悲嘆に暮れていました。",
    "explanation": {
      "en": "They suffered from water shortages: '毎年(まいねん)水不足(みずぶそく)に苦しんで(くるしんで)いました'.",
      "ja": "文章の中に「その農村は、毎年水不足に苦しんでいました」とあります。"
    }
  },
  {
    "id": "gr_n4_188",
    "type": "reading",
    "category": "graded_reader",
    "passage": "三年と三月(さんねんとみつき)が過ぎた(すぎた)ある朝(あさ)、寝太郎(ねたろう)は突然(とつぜん)ガバッと起き上がりました(おきあがりました)。彼は「そろそろ働く(はたらく)か」と言って(いって)大きな(おおきな)シャベルを持ち(もち)、山(やま)に向かって(むかって)歩き始めました(あるきはじめました)。村人(むらびと)たちは驚いて(おどろいて)彼を追いかけました。",
    "pronunciation": "さんねん と みつき が すぎた ある あさ、ねたろう は とつぜん がばっ と おきあがりました。かれ は そろそろ はたらく か と いって おおきな しゃべる を もち、やま に むかって あるきはじめました。むらびとたち は おどろいて かれ を おいかけました。",
    "question": "三年と三月が過ぎたある朝、起きた寝太郎は何と言いましたか。",
    "answers": ["「そろそろ働く(はたらく)か」"],
    "wrong_answers": ["「お酒(さけ)の美味しい(おいしい)滝(たき)はどこだ」", "「私の(わたしの)両耳(りょうみみ)はどこにいった」", "「大ムカデを退治(たいじ)するための弓(ゆみ)をくれ」"],
    "english": "One morning after three years and three months passed, Netaro suddenly jumped up. Saying 'I suppose it's time to work,' he grabbed a large shovel (hoe) and started walking toward the mountain. The surprised villagers followed him.",
    "japanese": "三年三月が経過したある日、寝太郎は突然跳ね起きて「そろそろ働くか」と言い、鍬を手にして山へと歩き始め、驚いた村人たちが後に続きました。",
    "explanation": {
      "en": "He said it was time to work: '「そろそろ働く(はたらく)か」と言って(いって)'.",
      "ja": "文章の中に「彼は『そろそろ働くか』と言って大きなシャベルを持ち」とあります。"
    }
  },
  {
    "id": "gr_n4_189",
    "type": "reading",
    "category": "graded_reader",
    "passage": "寝太郎(ねたろう)は山(やま)の大きな(おおきな)岩(いわ)を砕き(くだき)、地面(じめん)を力強く(ちからづよく)掘り進めました(ほりすすめました)。彼は眠って(ねむって)いる間(あいだ)、実は(じつは)頭(あたま)の中で(なかで)「どうすれば遠くの(とおくの)大きな(おおきな)川(かわ)から村(むら)へ水(みず)を引いて(ひいて)こられるか」を真剣に(しんけんに)考えて(かんがえて)いたのです。",
    "pronunciation": "ねたろう は やま の おおきな いわ を くだき、じめん を ちからづよく ほりすすめました。かれ は ねむっている あいだ、じつは あたま の なか で どう すれば とおく の おおきな かわ から むら へ みず を ひいて こられる か を しんけん に かんがえていた の です。",
    "question": "寝太郎は眠っている間、実は頭の中で何を考えていましたか。",
    "answers": ["遠くの(とおくの)川(かわ)から村(むら)へ水(みず)を引く(ひく)方法(ほうほう)"],
    "wrong_answers": ["乙姫(おとひめ)と竜宮城(りゅうぐうじょう)で結婚(けっこん)する方法", "大江山(おおえやま)の鬼(おに)を毒酒(どくしゅ)で眠らせる方法", "羅生門(らしょうもん)の鬼の(おにの)腕を(うてを)切り落とす(きりおとす)方法"],
    "english": "Netaro crushed big rocks in the mountain and dug through the ground with great strength. While sleeping, he had actually been thinking seriously in his head, 'How can we channel water to the village from the distant large river?'",
    "japanese": "寝太郎は山の岩を砕いて大地を掘り進めました。実は寝ていた間、頭の中で「どうすれば川の水を村まで引いてこられるか」を設計し、計算し尽くしていたのです。",
    "explanation": {
      "en": "He was planning how to channel water: '「どうすれば遠くの(とおくの)大きな(おおきな)川(かわ)から村(むら)へ水(みず)を引いて(ひいて)こられるか」'.",
      "ja": "文章の中に「遠くの大きな川から村へ水を引いてこられるかを真剣に考えていた」とあります。"
    }
  },
  {
    "id": "gr_n4_190",
    "type": "reading",
    "category": "graded_reader",
    "passage": "彼が(かれが)山(やま)を切り開いて(きりひらいて)作った(つくった)立派な(りっぱな)水路(すいろ)を通って(とおって)、川の(かわの)豊かな(ゆたかな)水(みず)がゴーゴーと村の(むらの)田んぼ(たんぼ)へ流れ込みました(ながれこみました)。水不足(みずぶそく)は完全に(かんぜんに)解決(かいけつ)し、村(むら)は大豊作(だいほうさく)になりました。村人(むらびと)たちは「寝太郎(ねたろう)はただの怠け者(なまけもの)ではなく、村(むら)を救う(すくう)素晴らしい(すばらしい)英雄(えいゆう)だった」と彼を称えました(たたえました)。",
    "pronunciation": "かれ が やま を きりひらいて つくった りっぱな すいろ を とおって、かわ の ゆたかな みず が ごーごー と むら の たんぼ へ ながれこみました。みずぶそく は かんぜん に かいけつ し、むら は だいほうさく に なりました。むらびとたち は ねたろう は ただ の なまけもの では なく、むら を すくう すばらしい えいゆう だった と かれ を たたえました。",
    "question": "寝太郎が水路を作った結果、村はどうなりましたか。",
    "answers": ["水不足(みずぶそく)が完全に(かんぜんに)解決(かいけつ)して大豊作(だいほうさく)になった"],
    "wrong_answers": ["大雨(おおあめ)で家(いえ)が流されて(ながされて)みんな泣いた", "大ムカデが怒って(おこって)川の(かわの)水を(みずを)すべて飲んだ", "全員(ぜんいん)がお爺さん(おじいさん)になって海辺(うみべ)を歩いた"],
    "english": "Through the splendid canal he carved out of the mountain, the abundant water of the river flowed roaringly into the village's rice paddies. The water shortage was completely resolved, leading to a great harvest. The villagers praised him, saying 'Netaro was not a mere lazybones, but a wonderful hero who saved the village.'",
    "japanese": "彼が山を掘って造り上げた水路により、豊かな水が勢いよく村の田畑へ流れ込み、長年の水不足は解消して大豊作となり、寝太郎は英雄として称賛されました。",
    "explanation": {
      "en": "The water shortage was solved, and a great harvest resulted: '水不足(みずぶそく)は完全に(かんぜんに)解決(かいけつ)し、村(むら)は大豊作(だいほうさく)になりました'.",
      "ja": "文章の中に「水不足は完全に解決し、村は大豊作になりました」とあります。"
    }
  }
];

const story39 = [
  {
    "id": "gr_n4_191",
    "type": "reading",
    "category": "graded_reader",
    "passage": "むかし、隠岐の島(おきのしま)に、賢い(かしこい)けれど少し(すこし)悪知恵の働く(わるぢえのはたらく)「白い(しろい)兎(うさぎ)」が住んで(すんで)いました。彼は陸(りく)（因幡の国(いなばのくに)）へ渡りたかった(わたりたかった)のですが、泳げない(およげない)ため、海(うみ)に住む(すむ)たくさんの鮫(さめ)（ワニ）たちを「どちらの仲間(なかま)が多いか(おおいか)数えて(かぞえて)あげる」と騙しました(だましました)。",
    "pronunciation": "むかし、おきのしま に、かしこい けれど すこし わるぢえ の はたらく しろい うさぎ が すんでいました。かれ は りく（いなばのくに）へ わたりたかった の です が、およげない ため、うみ に すむ たくさん の さめ たち を どちら の なかま が おおい か かぞえて あげる と だましました。",
    "question": "兎は陸へ渡るために、海に住む何を騙しましたか。",
    "answers": ["海(うみ)に住む(すむ)たくさんの鮫(さめ)（ワニ）"],
    "wrong_answers": ["大江山(おおえやま)に住む(すむ)鬼(おに)の酒呑童子", "三上山(みかみやま)に住む(すむ)巨大な(きょだいな)大ムカデ", "阿弥陀寺(あみだじ)に住む(すむ)琵琶(びわ)の名手(めいしゅ)の芳一"],
    "english": "Long ago, on the island of Oki, lived a clever but somewhat cunning 'white hare'. He wanted to cross over to the mainland (province of Inaba), but since he couldn't swim, he deceived the many sharks (referred to as crocodiles) living in the sea, saying 'I will count whose clan is larger.'",
    "japanese": "昔、隠岐の島に少し知恵の働く白兎がおり、対岸の因幡へ渡るために、海の鮫たちに「どちらの一族が多いか数えよう」と嘘をついて騙しました。",
    "explanation": {
      "en": "He deceived the sharks: '海(うみ)に住む(すむ)たくさんの鮫(さめ)（ワニ）たちを...騙しました(だましました)'.",
      "ja": "文章の中に「海に住むたくさんの鮫たちを『どちらの仲間が多いか数えてあげる』と騙しました」とあります。"
    }
  },
  {
    "id": "gr_n4_192",
    "type": "reading",
    "category": "graded_reader",
    "passage": "鮫(さめ)たちは言われた(いわれた)通り(とおり)に一列に(いちれつに)並び(ならび)、陸(りく)までの橋(はし)を作りました(つくりました)。兎(うさぎ)は「一つ(ひとつ)、二つ(ふたつ)！」と数えながら(かぞえながら)彼らの背中(せなか)をぴょんぴょん踏んで(ふんで)渡りました。しかし、陸(りく)に着く(つく)直前(ちょくぜん)、「君たちは騙された(だまされた)んだよ！」と口を滑らせて(くちをすべらせて)しまいました。怒った(おこった)最後の(さいごの)鮫(さめ)に、兎(うさぎ)は捕まって(つかまって)皮を(かわを)全部(ぜんぶ)剥ぎ取られて(はぎとられて)しまいました。",
    "pronunciation": "さめたち は いわれた とおり に いちれつ に ならび、りく まで の はし を つくりました。うさぎ は ひとつ、ふたつ と かぞえながら かれら の せなか を ぴょんぴょん ふんで わたりました。しかし、りく に つく ちょくぜん、きみたち は だまされた ん だ よ と くち を すべらせて しまいました。おこった さいご の さめ に、うさぎ は つかまって かわ を ぜんぶ はぎとられて しまいました。",
    "question": "騙されたことに気づいて怒った最後の鮫は、兎をどうしましたか。",
    "answers": ["兎(うさぎ)の体(からだ)の皮(かわ)を全部(ぜんぶ)剥ぎ取った(はぎとった)"],
    "wrong_answers": ["絶対に(ぜったいに)開けてはならない(あけてはならない)箱(はこ)をくれた", "美味しい(おいしい)ごちそうと美しい(うつくしい)お酒(さけ)をくれた", "両方の(りょうほうの)耳(みみ)をちぎって(ちぎって)海(うみ)の底(そこ)へ持っていった"],
    "english": "The sharks lined up in a row as instructed, creating a bridge to the mainland. The hare hopped across their backs, counting 'One, two!'. However, right before reaching land, he let slip, 'You guys were tricked!'. The angry last shark caught the hare and stripped off all his fur.",
    "japanese": "鮫たちは並んで橋を作り、兎は背を踏んで渡りきりそうになりましたが、直前に「騙した」と口走ったため、激怒した鮫に全身の毛皮を剥ぎ取られてしまいました。",
    "explanation": {
      "en": "The shark stripped off all the hare's fur: '兎(うさぎ)は捕まって(つかまって)皮を(かわを)全部(ぜんぶ)剥ぎ取られて(はぎとられて)しまいました'.",
      "ja": "文章の中に「怒った最後の鮫に、兎は捕まって皮を全部剥ぎ取られてしまいました」とあります。"
    }
  },
  {
    "id": "gr_n4_193",
    "type": "reading",
    "category": "graded_reader",
    "passage": "皮(かわ)を剥がれて(はがされて)痛みに(いたみに)泣いている(ないている)兎(うさぎ)の前に、大国主命(おおくにぬしのみこと)の意地悪な(いじわるな)兄弟(きょうだい)の神様(かみさま)たちが通りかかりました(とおりかかりました)。彼らは「海水を(かいすいを)浴びて(あびて)、風(かぜ)の吹く(ふく)高い(たかい)山(やま)の上に(うえに)いれば治る(なおる)」と嘘(うそ)を教えました(おしえました)。信じた(しんじた)兎(うさぎ)がそうすると、塩(しお)が乾いて(かわいて)皮膚(ひふ)がヒビ割れ(ひびわれ)、さらに激しい(はげしい)痛みに(いたみに)襲われました。",
    "pronunciation": "かわ を はがされて いたみ に ないている うさぎ の まえ に、おおくにぬしのみこと の いじわるな きょうだい の かみさまたち が とおりかかりました。かれら は かいすい を あびて、かぜ の ふく たかい やま の うえ に いれば なおる と うそ を おしえました。しんじた うさぎ が そう する と、しお が かわいて ひふ が ひびわれ、さらに はげしい いたみ に おそわれました。",
    "question": "意地悪な兄弟の神様たちに騙された兎は、どうなりましたか。",
    "answers": ["海水(かいすい)の塩(しお)で皮膚(ひふ)がヒビ割れて(ひびわれて)痛みが(いたみが)ひどくなった"],
    "wrong_answers": ["一瞬(いっしゅん)でお爺さん(おじいさん)になって海辺(うみべ)で泣いた", "鉢(はち)が頭にくっついて(くっついて)脱げなくなった", "体が(からだが)美しい(うつくしい)鶴(つる)に変身(へんしん)して空(そら)へ飛んだ"],
    "english": "In front of the hare weeping in pain with no skin, the mean brother gods of Okuninushi passed by. They taught him a lie: 'It will heal if you bathe in seawater and stay on a high hill where the wind blows.' The believing hare did so, and as the salt dried, his skin cracked, plunging him into even greater pain.",
    "japanese": "泣いている兎の元へ大国主の意地悪な兄神たちが通りかかり、「海水で洗い、風に当たれば治る」という嘘を教えたため、信じた兎の傷口はヒビ割れてさらに悪化しました。",
    "explanation": {
      "en": "The seawater made the wounds crack and hurt more: '塩(しお)が乾いて(かわいて)皮膚(ひふ)がヒビ割れ(ひびわれ)、さらに激しい(はげしい)痛みに(いたみに)襲われました'.",
      "ja": "文章の中に「塩が乾いて皮膚がヒビ割れ、さらに激しい痛みに襲われました」とあります。"
    }
  },
  {
    "id": "gr_n4_194",
    "type": "reading",
    "category": "graded_reader",
    "passage": "そこへ、大きな(おおきな)袋(ふくろ)を担いだ(かついだ)心優しい(こころやさしい)大国主命(おおくにぬしのみこと)が遅れて(おくれて)やって来ました(きました)。「なんて可哀想に(かわいそうに)」と兎(うさぎ)を気の毒に(きのどくに)思った大国主(おおくにぬし)は、「急いで(いそいで)川の(かわの)きれいな真水で(まみずで)体を(からだを)洗い(あらい)、湿地(しっち)に生える(はえる)『蒲(がま)の穂(ほ)』の綿(わた)の上に(うえに)寝そべりなさい(ねそべりなさい)」と教えました。",
    "pronunciation": "そこ へ、おおきな ふくろ を かついだ こころやさしい おおくにぬしのみこと が おくれて やってきました。なんて かわいそう に と うさぎ を きのどく に おモった おおくにぬし は、いそいで かわ の きれいな まみず で からだ を あらい、しっち に はえる がまのほ の わた の うえ に ねそべりなさい と おしえました。",
    "question": "心優しい大国主は、兎を治療するために何を教えましたか。",
    "answers": ["きれいな真水(まみず)で体を(からだを)洗い(あらい)、蒲(がま)の穂(ほ)の綿(わた)の上に(うえに)寝そべる(ねそべる)こと"],
    "wrong_answers": ["鬼の(おにの)眠る(ねむる)不思議な(ふしぎな)「神便鬼毒酒」を傷口に(きずぐちに)塗る(ぬる)こと", "絶対に(ぜったいに)開けてはならない(あけてはならない)白い(しろい)煙(けむり)を体(からだ)に浴びせる(あびせる)こと", "お経(おきょう)を全身(ぜんしん)に書いて(かいて)耳(みみ)だけ書き忘れる(かきわすれる)こと"],
    "english": "There, the kind-hearted Okuninushi, carrying a large bag, arrived late. Feeling deep pity for the hare, Okuninushi instructed him: 'Hurry to wash your body with the clean fresh water of the river, and lie down on the soft fluff of the cattail plants (gama no ho) growing in the marsh.'",
    "japanese": "遅れて到着した優しい大国主は、兎を哀れに思い、「川の真水で洗い、蒲の穂の綿の上に寝そべりなさい」と正しい治療法を教えました。",
    "explanation": {
      "en": "Okuninushi instructed him to wash with fresh water and lie on cattail down: '川の(かわの)きれいな真水で(まみずで)体を(からだを)洗い(あらい)、湿地(しっち)に生える(はえる)『蒲(がま)の穂(ほ)』の綿(わた)の上に(うえに)寝そべりなさい(ねそべりなさい)'.",
      "ja": "文章の中に「川のきれいな真水で体を洗い、湿地に生える『蒲の穂』の綿の上に寝そべりなさい」とあります。"
    }
  },
  {
    "id": "gr_n4_195",
    "type": "reading",
    "category": "graded_reader",
    "passage": "兎(うさぎ)が大国主(おおくにぬし)の言った(いった)通りに(とおりに)すると、痛み(いたみ)はすっかり消え(きえ)、白い(しろい)ふわふわの毛(け)が元通りに(もとどおりに)生えて(はえて)きました。喜んだ(よろこんで)兎(うさぎ)は「兄弟(きょうだい)ではなく、あなた様が(あなたさまが)美しい(うつくしい)八上比売(やかみひめ)と結婚(けっこん)するでしょう」と予言(よげん)しました。この予言(よげん)は当たり(あたり)、大国主(おおくにぬし)は幸せ(しあわせ)になりました。",
    "pronunciation": "うさぎ が おおくにぬし の いった とおり に する と、いたみ は すっかり きえ、しろい ふわふわ の け が もとどおり に はえてきました。よろこんだ うさぎ は きょうだい では なく、あなたさま が うつくしい やかみひめ と けっこん する だろう と よげん しました。この よげん は あたり、おおくにぬし は しあわせ に になりました。",
    "question": "治療を受けて回復した兎は、大国主に対してどのような予言をしましたか。",
    "answers": ["大国主(おおくにぬし)が美しい(うつくしい)八上比売(やかみひめ)と結婚(けっこん)すること"],
    "wrong_answers": ["大蛇(おろち)の尾(お)からピカピカ光る(ひかる)剣(けん)が出てくる(でてくる)こと", "頭の(あたまの)鉢(はち)が割れて(われて)金銀(きんぎん)や宝石(ほうせき)がたくさん出てくる(でてくる)こと", "羅生門(らしょうもん)の鬼が(おにが)腕を(うてを)取り返しに(とりかえしに)家(いえ)へ訪ねて(たずねて)くること"],
    "english": "When the hare did exactly as Okuninushi said, the pain completely vanished, and his soft white fur grew back as before. The delighted hare predicted, 'It is not your brothers, but you who will marry the beautiful Yakami-hime.' This prophecy came true, and Okuninushi found happiness.",
    "japanese": "兎がその通りにすると傷は治り、元の白い毛皮が蘇りました。感謝した兎は「あなたが美しい八上姫と結ばれるでしょう」と予言し、その通りになりました。",
    "explanation": {
      "en": "The hare predicted Okuninushi would marry Yakami-hime: 'あなた様が(あなたさまが)美しい(うつくしい)八上比売(やかみひめ)と結婚(けっこん)するでしょう'.",
      "ja": "文章の中に「あなた様が美しい八上比売と結婚するでしょうと予言しました」とあります。"
    }
  }
];

const story40 = [
  {
    "id": "gr_n4_196",
    "type": "reading",
    "category": "graded_reader",
    "passage": "むかし、海(うみ)の魚(さかな)を釣る(つる)のが得意な(とくいな)兄(あに)の「海幸彦(うみさちひこ)」と、山の(やまの)動物(どうぶつ)を狩る(かる)のが得意な(とくいな)弟(おとうと)の「山幸彦(やまさちひこ)」という二人の(ふたりの)神様(かみさま)の兄弟(きょうだい)がいました。ある日(ひ)、山幸彦(やまさちひこ)は「お互いの(おたがいの)道具(どうぐ)を交換(こうかん)して遊ぼう(あそぼう)」と兄(あに)に提案しました。",
    "pronunciation": "むかし、うみ の さかな を つる の が とくいな あに の うみさちひこ と、やま の どうぶつ を かる の が とくいな おとうと の やまさちひこ という ふたり の かみさま の きょうだい が いました。あるひ、やまさちひこ は おたがい の どうぐ を こうかん して あそぼう と あに に ていあん しました。",
    "question": "弟の山幸彦は、兄の海幸彦にどのような提案をしましたか。",
    "answers": ["「お互いの(おたがいの)道具(どうぐ)を交換(こうかん)して遊ぼう(あそぼう)」という提案(ていあん)"],
    "wrong_answers": ["「三上山(みかみやま)の大ムカデを一緒に(いっしょに)弓で(ゆみで)退治(たいじ)しよう」", "「大江山(おおえやま)の鬼(おに)に強い(つよい)お酒(さけ)を飲ませて(のませて)眠らせよう」", "「羅生門(らしょうもん)の鬼の(おにの)腕を(うてを)切り落として(きりおとして)箱に(はこに)隠そう」"],
    "english": "Long ago, there were two god brothers: the older brother 'Umisachihiko' who was good at fishing sea fish, and the younger brother 'Yamasachihiko' who was good at hunting mountain animals. One day, Yamasachihiko proposed to his brother, 'Let's exchange our tools and play.'",
    "japanese": "昔、海釣りが得意な兄の海幸彦と、山狩りが得意な弟の山幸彦という神の兄弟がおり、ある日山幸彦が「互いの道具を交換して遊ぼう」と提案しました。",
    "explanation": {
      "en": "He proposed to exchange tools: '「お互いの(おたがいの)道具(どうぐ)を交換(こうかん)して遊ぼう(あそぼう)」と兄(あに)に提案しました'.",
      "ja": "文章の中に「お互いの道具を交換して遊ぼうと兄に提案しました」とあります。"
    }
  },
  {
    "id": "gr_n4_197",
    "type": "reading",
    "category": "graded_reader",
    "passage": "しぶしぶ交換(こうかん)した海幸彦(うみさちひこ)の釣り針(つりばり)を使って(つかって)海で(うみで)魚を(さかなを)釣ろう(つろう)とした山幸彦(やまさちひこ)でしたが、全く(まったく)釣れず(つれず)、おまけに大切な(たいせつな)釣り針(つりばり)を海に(うみに)落として(おとして)無くして(なくして)しまいました。怒った(おこった)海幸彦(うみさちひこ)は「同じ(おなじ)釣り針(つりばり)でなければ許さ(ゆるさ)ない！」と激しく(はげしく)責め立てました。",
    "pronunciation": "しぶしぶ こうかん した うみさちひこ の つりばり を つかって うみ で さかな を つろう と した やまさちひこ でした が、まったく つれず、おまけ に たいせつな つりばり を うみ に おとして なくしてしまいました。おこった うみさちひこ は おなじ つりばり で なければ ゆるさない と はげしく せめたてました。",
    "question": "海幸彦の道具を使って釣りをした山幸彦は、どうして責め立てられましたか。",
    "answers": ["大切な(たいせつな)釣り針(つりばり)を海(うみ)に落として(おとして)無くして(なくして)しまったから"],
    "wrong_answers": ["釣り針(つりばり)を木に(きに)干した(ほした)まま忘れて(わすれて)帰った(かえった)から", "釣り(つり)をせずに瓢箪(ひょうたん)のお酒(さけ)ばかり飲んで(のんで)いたから", "大蛇(おろち)に襲われて(おそわれて)釣り針(つりばり)を奪われて(うばわれて)しまったから"],
    "english": "Yamasachihiko, who tried to fish in the sea using Umisachihiko's reluctantly exchanged fishhook, caught absolutely nothing, and to make matters worse, dropped the precious fishhook into the sea and lost it. The angry Umisachihiko blamed him fiercely, saying 'I will not forgive you unless it is the exact same fishhook!'",
    "japanese": "道具を交換した山幸彦は、兄の釣り針を海に落として紛失してしまい、怒った海幸彦から「同じ釣り針を返せ」と激しく責められました。",
    "explanation": {
      "en": "He lost the hook in the sea: '大切な(たいせつな)釣り針(つりばり)を海に(うみに)落として(おとして)無くして(なくして)しまいました'.",
      "ja": "文章の中に「大切な釣り針を海に落として無くしてしまいました」とあります。"
    }
  },
  {
    "id": "gr_n4_198",
    "type": "reading",
    "category": "graded_reader",
    "passage": "困り果てた(こまりはてた)山幸彦(やまさちひこ)が海辺で(うみべで)泣いている(ないている)と、潮の(しおの)神様(かみさま)に助けられ(たすけられ)、竹で(たけで)作った(つくった)船(ふね)に乗って(のって)海の底の(うみの底の)竜宮城(りゅうぐうじょう)へ行く(いく)ことになりました。そこで彼は、海の神様(うみのかみさま)の娘(むすめ)である美しい(うつくしい)豊玉姫(とよたまひめ)に出会い(であい)、一目惚れ(ひとめぼれ)して結婚(けっこん)し、幸せに(しあわせに)暮らしました。",
    "pronunciation": "こまりはてた やまさちひこ が うみべ で ないている と、しお の かみさま に たすけられ、たけ で つくった ふね に のって うみ の そこ の りゅうぐうじょう へ いく こと に なりました。そこで かれ は、うみ の かみさま の むすめ である うつくしい とよたまひめ に であい、ひとめぼれ して けっこん し、しあわせ に くらしまた。",
    "question": "海の底の竜宮城へ行った山幸彦は、誰と出会って結婚しましたか。",
    "answers": ["海の神様の(うみのかみさまの)娘(むすめ)の美しい(うつくしい)豊玉姫(とよたまひめ)"],
    "wrong_answers": ["桜(さくら)の花(はな)のように美しい(うつくしい)木花咲耶姫", "頭(あたま)に大きくて(おおきくて)頑丈な(がんじょうな)鉢(はち)をかぶった姫", "大江山(おおえやま)の鬼の(おにの)首領(しゅりょう)である酒呑童子"],
    "english": "While the deeply troubled Yamasachihiko wept at the seashore, he was helped by the Tide God and decided to go to the Dragon Palace at the bottom of the sea in a boat made of bamboo. There, he met the beautiful Toyotama-hime, the daughter of the Sea God, fell in love at first sight, married her, and lived happily.",
    "japanese": "浜辺で泣いていた山幸彦は、塩椎神に諭されて竹の籠船で海底の海神の宮（竜宮）へと赴き、そこで出会った美しい豊玉姫と一目惚れして結婚しました。",
    "explanation": {
      "en": "He married the Sea God's daughter, Toyotama-hime: '海の神様(うみのかみさま)の娘(むすめ)である美しい(うつくしい)豊玉姫(とよたまひめ)に出会い(であい)、一目惚れ(ひとめぼれ)して結婚(けっこん)し'.",
      "ja": "文章の中に「海の神様の娘である美しい豊玉姫に出会い、一目惚れして結婚し」とあります。"
    }
  },
  {
    "id": "gr_n4_199",
    "type": "reading",
    "category": "graded_reader",
    "passage": "三年の(さんねんの)歳月(さいげつ)が過ぎ(すぎ)、山幸彦(やまさちひこ)は釣り針(つりばり)のことを思い出して(おもいだして)ため息を(ためいきを)つきました。事情(じじょう)を知った海の神様(うみのかみさま)は、魚(さかな)たちを集めて(あつめて)探し出し(さがしだし)、鯛の(たいの)喉(のど)に引っかかって(ひっかかって)いた海幸彦(うみさちひこ)の釣り針(つりばり)を見つけ出しました(みつけだしました)。さらに、潮を(しおを)満ち引き(みちひき)させる不思議な(ふしぎな)「潮満珠(しおみつたま)」と「潮干珠(しおひるたま)」をくれました。",
    "pronunciation": "さんねん の さいげつ が すぎ、やまさちひこ は つりばり の こと を おもいだして ためいき を つきました。じじょう を しった うみ の かみさま は、さかなたち を あつめて さがしだし、たい の のど に ひっかかっていた うみさちひこ の つりばり を みつけだしました。さらに、しお を みちひき させる ふしぎな しおみつたま と しおひるたま を くれました。",
    "question": "海の神様が見つけ出した海幸彦の釣り針は、どこにありましたか。",
    "answers": ["鯛(たい)の喉(のど)に引っかかって(ひっかかって)いた"],
    "wrong_answers": ["三上山(みかみやま)の大ムカデの(おおむかで)眉間(みけん)に刺さって(ささって)いた", "羅生門(らしょうもん)の鬼が(おにが)持っていた(もっていた)頑丈な(がんじょうな)箱(はこ)の中", "大蛇(おろち)の尾(お)を切った(きった)中(なか)に埋まって(うまって)いた"],
    "english": "Three years passed, and Yamasachihiko recalled the fishhook and sighed. Learning the circumstances, the Sea God gathered the fish to search and found Umisachihiko's fishhook caught in the throat of a sea bream. Additionally, he gifted him the mysterious 'Shiomitsutama' (tide-flowing jewel) and 'Shiohirutama' (tide-ebbing jewel) that control the tides.",
    "japanese": "3年後、針の紛失を思い出して嘆く山幸彦のため、海神が魚たちを集めて捜索させたところ、鯛の喉に引っかかっていた針が見つかり、さらに「潮満珠」「潮干珠」を授かりました。",
    "explanation": {
      "en": "The fishhook was stuck in the sea bream's throat: '鯛の(たいの)喉(のど)に引っかかって(ひっかかって)いた海幸彦(うみさちひこ)の釣り針(つりばり)を見つけ出しました(みつけだしました)'.",
      "ja": "文章の中に「鯛の喉に引っかかっていた海幸彦の釣り針を見つけ出しました」とあります。"
    }
  },
  {
    "id": "gr_n4_200",
    "type": "reading",
    "category": "graded_reader",
    "passage": "地上(ちじょう)に戻った山幸彦(やまさちひこ)は、釣り針(つりばり)を兄(あね)に返しました(かえしました)。しかし、海幸彦(うみさちひこ)がなおも怒って(おこって)攻めて(せめて)きたため、山幸彦(やまさちひこ)は「潮満珠(しおみつたま)」を投げて(なげて)潮(しお)を満ちさせ(みちさせ), 兄(あね)を溺れさせました(おぼれさせました)。降参(こうさん)した兄(あね)が許しを(ゆるしを)請う(こう)と、「潮干珠(しおひるたま)」を投げて(なげて)潮を(しおを)引かせ(ひかせ)ました。海幸彦(うみさちひこ)は弟(おとうと)の家来(けらい)になり、二人は和解(わかい)しました。",
    "pronunciation": "ちじょう に もどった やまさちひこ は、つりばり を あに に かえしました。しかし、うみさちひこ が なおも おこって せめてきた ため、やまさちひこ は しおみつたま を なげて しオ を みちさせ、あに を おぼれさせました。こうさん した あに が ゆるし を こう と、しおひるたま を なげて しお を ひかせました。うみさちひこ は おとうと の けらい に なり、ふたり は わかい しました。",
    "question": "海幸彦が溺れて降参したとき、山幸彦は潮を引かせるために何を投げましたか。",
    "answers": ["「潮干珠(しおひるたま)」"],
    "wrong_answers": ["「潮満珠(しおみつたま)」", "「神便鬼毒酒(しんぺんきどくしゅ)」", "「絶対に(ぜったいに)開けてはならない(あけてはならない)玉手箱(たまてばこ)」"],
    "english": "Upon returning to the land, Yamasachihiko returned the fishhook to his brother. However, because Umisachihiko still attacked him in anger, Yamasachihiko threw 'Shiomitsutama' to raise the tide, drowning his brother. When the surrendered brother begged for mercy, he threw 'Shiohirutama' to lower the tide. Umisachihiko became his younger brother's vassal, and the two reconciled.",
    "japanese": "地上に戻って針を返したものの、なお攻め立てる海幸彦に対し、山幸彦は「潮満珠」で溺れさせ、降伏したところで「潮干珠」を投げて助け、海幸彦は服属して和解しました。",
    "explanation": {
      "en": "He threw Shiohirutama to ebb the tide: '「潮干珠(しおひるたま)」を投げて(なげて)潮を(しおを)引かせ(ひかせ)ました'.",
      "ja": "文章の中に「『潮干珠』を投げて潮を引かせました」とあります。"
    }
  }
];

cache.n4['36'] = story36;
cache.n4['37'] = story37;
cache.n4['38'] = story38;
cache.n4['39'] = story39;
cache.n4['40'] = story40;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log("Successfully appended stories 36 to 40 for N4 to cache!");
