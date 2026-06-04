import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

const story46 = [
  {
    "id": "gr_n4_226",
    "type": "reading",
    "category": "graded_reader",
    "passage": "むかし、とても貧しい(まずしい)けれど心優しい(こころやさしい)若者(わかもの)が住んで(すんで)いました。ある雪の(ゆきの)日(ひ)、彼は山(やま)で罠に(わなに)かかって苦しんで(くるしんで)いる一羽の(いちわの)美しい(うつくしい)「鶴(つる)」を見つけました。若者(わかもの)は可哀想に(かわいそうに)思い(おもい)、罠(わな)を外して(はずして)鶴(つる)を空へ(そらへ)逃がして(にがして)あげました。",
    "pronunciation": "むかし、てと まずしい けれど こころやさしい わかもの が すんでいました。ある ゆき の ひ、かれ は やま で わな に かかって くるしんでいる いちわ の うつくしい つる を みつけました。わかもの は かわいそ に おもい、わな を はずして つる を そら へ にがして あげました。",
    "question": "若者は雪の日に山で何を見つけましたか。",
    "answers": ["罠(わな)にかかって苦しんで(くるしんで)いる一羽の(いちわの)美しい(うつくしい)鶴(つる)"],
    "wrong_answers": ["お椀の(おわんの)船(ふね)に乗って(のって)川(かわ)を漕ぐ(こぐ)小さな(ちいさな)男の子", "大ムカデを(おおむかで)退治(たいじ)するための三本目の(さんぼんめの)矢", "絶対に(ぜったいに)開けてはならない(あけてはならない)不思議な(ふしぎな)玉手箱"],
    "english": "Long ago, lived a very poor but kind-hearted young man. One snowy day, he found a single beautiful 'crane' struggling in a trap in the mountains. Feeling pity, the young man released the trap and let the crane fly away into the sky.",
    "japanese": "昔、貧しいけれど心優しい若者が住んでおり、ある雪の日に罠にかかって苦しんでいる美しい鶴を助けて逃がしてあげました。",
    "explanation": {
      "en": "He found a crane caught in a trap: '罠に(わなに)かかって苦しんで(くるしんで)いる一羽の(いちわの)美しい(うつくしい)「鶴(つる)」'.",
      "ja": "文章の中に「罠にかかって苦しんでいる一羽の美しい『鶴』を見つけました」とあります。"
    }
  },
  {
    "id": "gr_n4_227",
    "type": "reading",
    "category": "graded_reader",
    "passage": "その夜(よる)、若者(わかもの)のボロボロの家(いえ)に、とても美しい(うつくしい)娘(むすめ)が訪ねて(たずねて)来ました(きました)。「道(みち)に迷いました(まよいました)。一晩(ひとばん)泊めて(とめて)ください」と頼む(たのむ)彼女(かのじょ)を、若者(わかもの)は快く(こころよく)泊めました(とめました)。娘(むすめ)はそのまま家(いえ)に残り(のこり)、若者(わかもの)の妻(つま)になりました。",
    "pronunciation": "その よる、わかもの の ぼろぼろ の いえ に、てと うつくしい むすめ が たずねて きました。みち に まよいました。ひとばん とめて ください と たのむ かのじょ を、わかもの は こころよく とめました。むすめ は そのまま いえ に のこり、わかもの の つま に なりました。",
    "question": "その日の夜、若者の家に誰が訪ねて来ましたか。",
    "answers": ["とても美しい(うつくしい)娘(むすめ)（実は(じつは)助けられた(たすけられた)鶴(つる)）"],
    "wrong_answers": ["顔(かお)を白い(しろい)布(ぬの)で隠した(かくした)強い(つよい)牛若丸", "お経(おきょう)を体(からだ)に書いた(かいた)盲目の(もうもくの)芳一", "頭(あたま)に大きくて(おおきくて)頑丈な(がんじょうな)鉢(はち)をかぶったお姫様"],
    "english": "That night, a very beautiful young woman visited the young man's tattered house. Saying 'I lost my way. Please let me stay for the night,' the young man warmly sheltered her. The woman remained in the house and became his wife.",
    "japanese": "その夜、若者の家に美しい娘が訪ねてきて一晩の宿を求め、そのまま若者の妻となりました。",
    "explanation": {
      "en": "A beautiful young woman visited him: 'とても美しい(うつくしい)娘(むすめ)が訪ねて(たずねて)来ました(きました)'.",
      "ja": "文章の中に「とても美しい娘が訪ねて来ました」とあります。"
    }
  },
  {
    "id": "gr_n4_228",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある日(ひ)、妻(つま)は「これから部屋で(へやで)布を(ぬのを)織り(おり)ます。織り終わる(おりおわる)まで、絶対に(ぜったいに)中を(なかを)覗かないで(のぞかないで)ください」と若者(わかもの)に強く(つよく)約束(やくそく)させました。彼女(かのじょ)は部屋(へや)に閉じこもり(とじこもり)、三日三晩(みっかみばん)休まずに(やすまずに)布を(ぬのを)織り続けました(おりつづけました)。",
    "pronunciation": "あるひ、つま は これから へや で ぬの を おります。おりおわる まで、ぜったいに なか を のぞかないで ください と わかもの に つよく やくそく させました。かのじょ は へや に とじこもり、みっかみばん やすまずに ぬの を おりつづけました。",
    "question": "妻は部屋で布を織り始める際、若者にどのような約束をさせましたか。",
    "answers": ["「織り終わる(おりおわる)まで絶対に(ぜったいに)部屋の中(へやのなか)を覗かないで(のぞかないで)ほしい」"],
    "wrong_answers": ["「お酒(さけ)の美味しい(おいしい)養老の滝(ようろうのたき)を探して(さがして)ほしい」", "「大ムカデを(おおむかで)退治(たいじ)するために三本目の(さんぼんめの)矢(や)を放って(はなって)ほしい」", "「頭(あたま)の鉢(はち)を脱ぐ(ぬぐ)ために金銀(きんぎん)や宝石(ほうせき)を寄付(きふ)してほしい」"],
    "english": "One day, the wife made the young man promise firmly, 'I am going to weave cloth in this room. Please never peek inside until I finish.' She shut herself in the room and continued weaving for three days and three nights without resting.",
    "japanese": "妻は「織り終わるまで絶対に中を覗かないで」と約束させ、部屋に閉じこもって三日三晩布を織り続けました。",
    "explanation": {
      "en": "She made him promise not to peek: '絶対に(ぜったいに)中を(なかを)覗かないで(のぞかないで)ください'.",
      "ja": "文章の中に「織り終わるまで、絶対に中を覗かないでくださいと若者に強く約束させました」とあります。"
    }
  },
  {
    "id": "gr_n4_229",
    "type": "reading",
    "category": "graded_reader",
    "passage": "部屋(へや)から出てきた(でてきた)妻(つま)が持っていた(もっていた)のは、光り輝く(ひかりかがやく)非常に(ひじょうに)美しい(うつくしい)見事な(みごとな)布(ぬの)でした。都(みやこ)でそれがとても高い(たかい)値段(ねだん)で売れた(うれた)ため、若者(わかもの)は喜びました(よろこびました)が、「どうやってあの美しい(うつくしい)布を(ぬのを)織って(おって)いるのだろう」と好奇心(こうきしん)に耐えられなく(たえられなく)なり、二度目の(にどめの)約束(やくそく)を破って(やぶって)部屋を(へやを)覗いて(のぞいて)しまいました。",
    "pronunciation": "へや から でてきた つま が もっていた の は、ひかりかがやく ひじょう に うつくしい みごとな ぬの でした。みやこ で それ が とても たかい ねだん で うれた ため、わかもの は よろこびました が、どうやって あの うつくしい ぬの を おっている の だろう と こうきしん に たえられなく なり、にどめ の やくそく を やぶって へや を のぞいてしまいました。",
    "question": "若者はなぜ約束を破って部屋を覗いてしまいましたか。",
    "answers": ["どうやって美しい(うつくしい)布(ぬの)を織って(おって)いるのか知りたい(しりたい)好奇心(こうきしん)に耐えられなかった(たえられなかった)から"],
    "wrong_answers": ["部屋(へや)の中で(なかで)大ムカデの(おおむかで)叫び声(さけびごえ)が聞こえた(きこえた)から", "部屋(へや)の中に(なかに)大蛇(おろち)の樽(たる)のお酒(さけ)を運びたかった(はこびたかった)から", "部屋(へや)の中に(なかに)誰(だれ)もいない世界(せかい)の孤独(こどく)を感じた(かんじた)から"],
    "english": "The wife emerged from the room holding an exceptionally beautiful, glowing cloth. Since it sold for a very high price in the capital, the young man was glad, but his curiosity overcame him, wondering 'How does she weave such beautiful cloth?' Breaking his second promise, he peeked into the room.",
    "japanese": "織り上がった布は非常に美しく都で高値で売れましたが、若者はどうやって織っているのか好奇心に耐えかね、約束を破って部屋を覗いてしまいました。",
    "explanation": {
      "en": "He couldn't resist his curiosity: '「どうやってあの美しい(うつくしい)布を(ぬのを)織って(おって)いるのだろう」と好奇心(こうきしん)に耐えられなく(たえられなく)なり'.",
      "ja": "文章の中に「『どうやってあの美しい布を織っているのだろう』と好奇心に耐えられなくなり」とあります。"
    }
  },
  {
    "id": "gr_n4_230",
    "type": "reading",
    "category": "graded_reader",
    "passage": "若者(わかもの)が見たのは、娘(むすめ)ではなく、自分の(じぶんの)羽を(はねを)一本ずつ(いっぽんずつ)抜いて(ぬいて)糸に(いとに)織り込んで(おりこんで)いる「鶴(つる)」の姿(すがた)でした。正体(しょうたい)を見られた(みられた)鶴(つる)は、「私は助けられた(たすけられた)鶴(つる)です。お礼(おれい)に布(ぬの)を織りましたが、見られた(みられた)以上(いじょう)は帰らなければ(かえらなければ)なりません」と悲しそうに(かなしそうに)言い(いい)、空高く(そらたかく)飛び去って(とびさって)いきました。若者(わかもの)は深く(ふかく)後悔(こうかい)しました。",
    "pronunciation": "わかもの が みた の は、むすめ では なく、じぶん の はね を いっぽんずつ ぬいて いと に おりこんでいる つる の すがた でした。しょうたい を みられた つる は、わたし は たすけられた つる です。おれい に ぬの を おりました が、みられた いじょう は かえらなければ なりません と かなしそう に いい、そらたかく とびさっていきました。わかもの は ふかく こうかい しました。",
    "question": "若者が覗いたとき、部屋の中では鶴が何をしていましたか。",
    "answers": ["自分の(じぶんの)羽(はね)を一本ずつ(いっぽんずつ)抜いて(ぬいて)糸(いと)に織り込んで(おりこんで)いた"],
    "wrong_answers": ["鬼の(おにの)巨大な(きょだいな)腕(うで)を箱から(はこから)取り出して(とりだして)いた", "お椀の(おわんの)船(ふね)にお箸の(おはしの)オールを飾って(かざって)いた", "お粥を(おかゆを)熱い(あつい)鍋で(なべで)沸かして(わかして)食べて(たべて)いた"],
    "english": "What the young man saw was not a woman, but a 'crane' plucking its own feathers one by one to weave them into the cloth. Having her identity discovered, the crane said sadly, 'I am the crane you saved. I wove this cloth to thank you, but now that I have been seen, I must depart,' and flew away high into the sky. The young man regretted deeply.",
    "japanese": "若者が見たのは、自らの羽を抜いて糸に織り込んでいる鶴 of 姿でした。正体を知られた鶴は「お礼に織りましたが、見られた以上は去らねばなりません」と去っていきました。",
    "explanation": {
      "en": "The crane plucked its feathers to weave the cloth: '自分の(じぶんの)羽を(はねを)一本ずつ(いっぽんずつ)抜いて(ぬいて)糸に(いとに)織り込んで(おりこんで)いる「鶴(つる)」の姿(すがた)'.",
      "ja": "文章の中に「自分の羽を一本ずつ抜いて糸に織り込んでいる『鶴』の姿でした」とあります。"
    }
  }
];

const story47 = [
  {
    "id": "gr_n4_231",
    "type": "reading",
    "category": "graded_reader",
    "passage": "むかし、ある村(むら)に、とても正直者(しょうじきもの)で働き者(はたらきもの)の男(おとこ)「万作(まんさく)」がいました。ある日(ひ)、彼が(かれが)山(やま)で昼寝を(ひるねを)していると、隣の(となりの)怠け者の(なまけものの)男「長松(ちょうまつ)」が「面白い(おもしろい)夢(ゆめ)を見た(みた)」と言い(いい)ながら近づいて(ちかづいて)来ました(きました)。",
    "pronunciation": "むかし、ある むら に、てと しょうじきもの で はたらきもの の おとこ まんさく が いました。あるひ、かれ が やま で ひるね を している と、となり の なまけもの の おとこ ちょうまつ が おもしろい ゆめ を みた と いい ながら ちかづいて きました。",
    "question": "万作が山で昼寝をしているとき、誰が近づいて来ましたか。",
    "answers": ["隣の(となりの)怠け者(なまけもの)の長松(ちょうまつ)"],
    "wrong_answers": ["心優しい(こころやさしい)大国主命(おおくにぬしのみこと)", "大江山(おおえやま)の鬼(おに)の酒呑童子", "五条の大橋(ごじょうのおおはし)の弁慶"],
    "english": "Long ago, in a certain village, lived a very honest and hardworking man named 'Mansaku'. One day, while he was napping in the mountains, his lazy neighbor 'Chomatsu' approached him, saying 'I saw an interesting dream.'",
    "japanese": "昔、ある村に正直者の万作という男がおり、彼が山で昼寝をしていると、隣の怠け者の長松が「面白い夢を見た」と言って近づいてきました。",
    "explanation": {
      "en": "His lazy neighbor Chomatsu approached him: '隣の(となりの)怠け者の(なまけものの)男「長松(ちょうまつ)」'.",
      "ja": "文章の中に「隣の怠け者の男『長松』が『面白い夢を見た』と言いながら近づいて来ました」とあります。"
    }
  },
  {
    "id": "gr_n4_232",
    "type": "reading",
    "category": "graded_reader",
    "passage": "長松(ちょうまつ)は「夢の中で(ゆめのなかで)、自分の(じぶんの)頭から(あたまから)一匹の(いっぴきの)小さな(ちいさな)『金の(きんの)蜂(はち)』が飛んで(とんで)いき、都(みやこ)の広い(ひろい)お屋敷の(おやしきの)庭(にわ)の大きな(おおきな)木の下(きのした)を三回(さんかい)回って(まわって)地面(じめん)に消えた(きえた)」と楽しそうに(たのしそうに)話しました。",
    "pronunciation": "ちょうまつ は ゆめ の なか で、じぶん の あたま から いっぴき の ちいさな きん の はち が とんで いき、みやこ の ひろい おやしき の にわ の おおきな き の した を さんかい まわって じめん に きえた と たのしそう に はなしました。",
    "question": "長松が夢の中で、自分の頭から飛んでいくのを見た虫は何ですか。",
    "answers": ["一匹の(いっぴきの)小さな(ちいさな)「金の(きんの)蜂(はち)」"],
    "wrong_answers": ["一匹の(いっぴきの)小さな(ちいさな)「蜘蛛(くも)」", "山を(やまを)七巻き(ななまき)半する(はんする)「大ムカデ」", "川を(かわを)泳ぐ(およぐ)美しい(うつくしい)「鮫(さめ)」"],
    "english": "Chomatsu explained happily, 'In my dream, a single tiny 'golden bee' flew out of my head, flew into the garden of a grand mansion in the capital, circled around a large tree three times, and disappeared into the ground.'",
    "japanese": "長松は「夢で自分の頭から金の蜂が飛び去り、都の大きな屋敷の庭の木の下を三周して地面に消えた」と楽しそうに語りました。",
    "explanation": {
      "en": "He saw a small golden bee: '一匹の(いっぴきの)小さな(ちいさな)「金の(きんの)蜂(はち)」が飛んで(とんで)いき'.",
      "ja": "文章の中に「自分の頭から一匹の小さな『金の蜂』が飛んでいき」とあります。"
    }
  },
  {
    "id": "gr_n4_233",
    "type": "reading",
    "category": "graded_reader",
    "passage": "万作(まんさく)は「これは素晴らしい(すばらしい)宝の(たからの)夢だ(ゆめだ)」と確信(かくしん)しました。彼は「長松(ちょうまつ)さん、その夢を(ゆめを)私に(わたしに)売って(うって)ください」と頼みました(たのみました)。長松(ちょうまつ)は「夢なんか売れる(うれる)わけがない」と笑いました(わらいました)が、万作(まんさく)がお金を(おかねを)払う(はらう)と、大喜び(おおよろこび)して夢を(ゆめを)売る(うる)約束(やくそく)をしました。",
    "pronunciation": "まんさく は これ は すばらしい たから の ゆめ だ と かくしん しました。かれ は ちょうまつ さん、その ゆめ を わたし に うってください と たのみました。ちょうまつ は ゆめ なんか うれる わけ が ない と わらいました が、まんさく が おかね を はらう と、おおよろこび して ゆめ を うる やくそく を しました。",
    "question": "万作はお金を出して長松に何をするよう頼みましたか。",
    "answers": ["見た(みた)「夢(ゆめ)」を自分に(じぶんに)売る(うる)こと"],
    "wrong_answers": ["三本目の(さんぼんめの)矢の(やの)先(さき)に自分の(じぶんの)唾(つば)をつけること", "絶対に(ぜったいに)開けてはならない(あけてはならない)箱を(はこを)開けること", "お椀の(おわんの)船に(ふねに)乗って(のって)お姫様を(おひめさまを)守ること"],
    "english": "Mansaku was convinced, 'This is a splendid dream of treasure.' He requested, 'Chomatsu-san, please sell that dream to me.' Although Chomatsu laughed, saying 'There is no way anyone can sell a dream,' when Mansaku paid him money, he joyfully agreed to sell the dream.",
    "japanese": "万作は宝の夢だと確信し、「その夢を売ってほしい」と頼み、長松は夢が売れるわけがないと笑いつつも、お金を受け取って喜んで夢を譲りました。",
    "explanation": {
      "en": "Mansaku bought the dream from Chomatsu: '「その夢を(ゆめを)私に(わたしに)売って(うって)ください」'.",
      "ja": "文章の中に「長松さん、その夢を私に売ってくださいと頼みました」とあります。"
    }
  },
  {
    "id": "gr_n4_234",
    "type": "reading",
    "category": "graded_reader",
    "passage": "夢を買った(かった)万作(まんさく)は、急いで(いそいで)京都(きょうと)の都(みやこ)へ行きました。彼は長松(ちょうまつ)の夢の(ゆめの)通りに(とおりに)、都の(みやこの)広い(ひろい)お屋敷の(おやしきの)庭(にわ)の大きな(おおきな)木(き)を捜し出し(さがしだし), 夜に(よるに)なってこっそりその大木(たいぼく)の下(した)の地面(じめん)をシャベルで掘り始めました(ほりはじめました)。",
    "pronunciation": "ゆめ を かった まんさく は、いそいで きょうと の みやこ へ いきました。かれ は ちょうまつ の ゆめ の とおり に、みやこ の ひろい おやしき の にわ の おおきな き を さがしだし、よる に なって こっそり その たいぼく の した の じめん を しゃべる で ほりはじめました。",
    "question": "京都へ行った万作は、夜になって大きな木の下のどこを掘り始めましたか。",
    "answers": ["長松(ちょうまつ)の夢の(ゆめの)通りの(とおりの)場所の(ばしょの)地面(じめん)"],
    "wrong_answers": ["隠岐の島(おきのしま)の鮫(さめ)たちが一列に(いちれつに)並んだ(ならんだ)海辺", "山頂で(さんちょうで)木花咲耶姫が(このはなさくやひめが)火を放った(はなった)産屋の(うぶやの)中", "瀬田の唐橋の(せたのからはしの)大蛇が(だいじゃが)横たわって(よこたわって)いた場所"],
    "english": "Having bought the dream, Mansaku hurriedly traveled to the capital of Kyoto. Just as in Chomatsu's dream, he sought out the large tree in the garden of the spacious mansion in the capital, and when night fell, he secretly began digging the ground beneath the giant tree with a shovel.",
    "japanese": "夢を買った万作は京都へ赴き、夢の通りの広い屋敷の大きな木を探し当て、夜陰に乗じてその大木の下を鍬で掘り進めました。",
    "explanation": {
      "en": "He dug the ground in the exact spot: '夢の(ゆめの)通りに(とおりに)...その大木(たいぼく)の下(した)の地面(じめん)をシャベルで掘り始めました(ほりはじめました)'.",
      "ja": "文章の中に「長松の夢の通りに...その大木の下の地面をシャベルで掘り始めました」とあります。"
    }
  },
  {
    "id": "gr_n4_235",
    "type": "reading",
    "category": "graded_reader",
    "passage": "すると、地面(じめん)の中から(なかから)大きな(おおきな)カメが出て(てて)来ました(きました)。その蓋(ふた)を開ける(あける)と、なんとピカピカ光る(ひかる)金色の(きんいろの)小判(こばん)がギッシリと詰まって(つまって)いました。万作(まんさく)は大金持ちに(おおがねもちに)なり、村の(むらの)人々(ひとびと)のために良い(よい)仕事を(しごとを)して幸せに(しあわせに)暮らしました。夢を(ゆめを)簡単に(かんたんに)売って(うって)しまった長松(ちょうまつ)は、深く(ふかく)後悔(こうかい)しました。",
    "pronunciation": "すると、じめん の なか から おおきな かめ が でてきました。その ふた を あける と、なんと ぴかぴか ひかる きんいろ の こばん が ぎっしり と つまっていました。まんさく は おおがねもち に なり、むら の ひとびと の ために よい しごと を して しあわせ に くらしまた。ゆめ を かんたん に うってしまった ちょうまつ は、ふかく こうかい しました。",
    "question": "万作が掘り起こした地面の容器の中から何が出てきましたか。",
    "answers": ["ピカピカ光る(ひかる)金色の(きんいろの)小判(こばん)がギッシリ詰まった(つまった)もの"],
    "wrong_answers": ["絶対に(ぜったいに)開けてはならない(あけてはならない)白い(しろい)煙(けむり)", "鬼の(おにの)巨大な(きょだいな)毛深い右腕(みぎうて)", "いくら食べても(たべても)無くならない(なくならない)米俵(こめだわら)"],
    "english": "Then, a large urn emerged from inside the ground. When he opened the lid, to his surprise, it was packed to the brim with glittering golden Koban coins. Mansaku became very wealthy, did good deeds for the villagers, and lived happily. Chomatsu, who had easily sold his dream, regretted deeply.",
    "japanese": "すると地面から大きな甕が出土し、開けると中には金色の小判がぎっしりと詰まっており、万作は大金持ちになりましたが、長松は手放したことを深く悔やみました。",
    "explanation": {
      "en": "Glittering golden Koban coins emerged: 'ピカピカ光る(ひかる)金色の(きんいろの)小判(こばん)がギッシリと詰まって(つまって)いました'.",
      "ja": "文章の中に「ピカピカ光る金色の小判がギッシリと詰まっていました」とあります。"
    }
  }
];

const story48 = [
  {
    "id": "gr_n4_236",
    "type": "reading",
    "category": "graded_reader",
    "passage": "渡辺綱(わたなべのつな)の家(いえ)から自分の(じぶんの)腕を(うてを)取り戻した(とりもどした)鬼(おに)「茨木童子(いばらきどうじ)」は、大江山(おおえやま)の古い(ふるい)城(しろ)へ逃げ帰り(にげかえり)ました。鬼は(おには)腕(うで)が元通りに(もとどおりに)くっついた(くっついた)喜び(よろこび)を噛み締め(かみしめ)ながら、人間(にんげん)の武士(ぶし)の本当の(ほんとうの)強さ(つよさ)に畏敬(いけい)の念(ねん)を抱いて(いだいて)いました。",
    "pronunciation": "わたなべのつな の いえ から じぶん の うで を とりもどした おに いばらきどうじ は、おおえやま の ふるい しろ へ にげかえりました。おに は うで が もとどおり に くっついた よろこび を かみしめながら、にんげん の ぶし の ほんとう の つよさ に いけい の ねん を いだいていました。",
    "question": "腕を取り戻した鬼は、何という山へ逃げ帰りましたか。",
    "answers": ["大江山(おおえやま)"],
    "wrong_answers": ["鞍馬山(くらまやま)", "足柄山(あしがらやま)", "三上山(みかみやま)"],
    "english": "The demon Ibaraki-doji, who recovered his arm from Watanabe no Tsuna's house, fled back to the old castle on Mount Oeyama. While cherishing the joy of having his arm reattached, he felt awe toward the true strength of human warriors.",
    "japanese": "渡辺綱の館から腕を奪還した茨木童子は大江山へ逃げ帰り、腕が接合した喜びを感じつつ、人間の真の武勇に畏怖の念を覚えるようになりました。",
    "explanation": {
      "en": "The demon fled back to Mount Oeyama: '大江山(おおえやま)の古い(ふるい)城(しろ)へ逃げ帰り(にげかえり)ました'.",
      "ja": "文章の中に「大江山の古い城へ逃げ帰りました」とあります。"
    }
  },
  {
    "id": "gr_n4_237",
    "type": "reading",
    "category": "graded_reader",
    "passage": "鬼(おに)は「都(みやこ)にはあの渡辺綱(わたなべのつな)のような強い(つよい)武士(ぶし)がいる。もう二度と(にどと)人間(にんげん)を襲って(おそって)喰らう(くらう)ような悪事(あくじ)をしてはならない」と深く(ふかく)決意(けつい)しました。彼は大江山(おおえやま)の奥(おく)で、他の(ほかの)生き残った(いきのかった)鬼たちに(おにたちに)静かに(しずかに)暮らす(くらす)よう説得(せっとく)しました。",
    "pronunciation": "おに は みやこ には あの わたなべのつな の ような つよい ぶし が いる。もう にどと にんげん を おそって くらう ような あくじ を してはならない と ふかく けつい しました。かれ は おおえやま の おく で、ほか の いきのこった おにたち に しずか に くらす よう せっとく しました。",
    "question": "鬼は大江山の奥で、他の生き残った鬼たちに何をするよう説得しましたか。",
    "answers": ["人間(にんげん)を襲う(おそう)のをやめて静かに(しずかに)暮らす(くらす)こと"],
    "wrong_answers": ["絶対に(ぜったいに)開けてはならない(あけてはならない)箱(はこ)を開けて(あけて)お爺さん(おじいさん)になること", "お経(おきょう)を体(からだ)に書き写す(かきうつす)こと", "お椀の(おわんの)船に(ふねに)乗って(のって)京都(きょうと)へ行くこと"],
    "english": "The demon resolved deeply, 'In the capital, there are strong warriors like Watanabe no Tsuna. I must never commit evil deeds like attacking and devouring humans again.' Deep inside Mount Oeyama, he persuaded the other surviving demons to live quietly.",
    "japanese": "鬼は「都の武士は強大だ。二度と人を襲ってはならぬ」と決意し、大江山の残党たちに人間への襲撃をやめて静かに暮らすよう説得しました。",
    "explanation": {
      "en": "He persuaded the other demons to live quietly: '他の(ほかの)生き残った(いきのかった)鬼たちに(おにたちに)静かに(しずかに)暮らす(くらす)よう説得(せっとく)しました'.",
      "ja": "文章の中に「他の生き残った鬼たちに静かに暮らすよう説得しました」とあります。"
    }
  },
  {
    "id": "gr_n4_238",
    "type": "reading",
    "category": "graded_reader",
    "passage": "一方(いっぽう)、都の(みやかの)渡辺綱(わたなべのつな)は、叔母(おば)に化けた(ばけた)鬼(おに)に自分の(じぶんの)油断(ゆだん)から腕(うて)を奪い返された(うばいかえされた)ことを深く(ふかく)恥じて(はじて)いました。「私は武士(ぶし)としてまだまだ未熟(みじゅく)だ」と考え(かんがえ)、彼は毎日(まいにち)厳しい(きびしい)剣の(けんの)修行に(しゅぎょうに)打ち込みました。",
    "pronunciation": "いっぽう、みやこ の わたなべのつな は、おば に ばけた おに に じぶん の ゆだん から うで を うばいかえされた こと を ふかく はじていました。わたし は ぶし として まだまだ みじゅく だ と かんがえ、かれ は まいにち きびしい けん の しゅぎょう に うちこみました。",
    "question": "渡辺綱は鬼に腕を奪い返されたことに対し、どう感じていましたか。",
    "answers": ["自分の(じぶんの)油断(ゆだん)を深く(ふかく)恥じ(はじ)、修行不足(しゅぎょうぶそく)を痛感(つうかん)した"],
    "wrong_answers": ["一寸法師が(いっすんぼうしが)鬼を(おにを)退治(たいじ)したと聞いて(きいて)喜んだ", "絶対に(ぜったいに)開けてはならない(あけてはならない)箱(はこ)を開けて(あけて)しまおうとした", "瓢箪(ひょうたん)にお酒(さけ)をいっぱい詰めて(つめて)飲む(のむ)のを楽しんだ"],
    "english": "Meanwhile, Watanabe no Tsuna in the capital was deeply ashamed that his own carelessness allowed the demon disguised as his aunt to take back the arm. Thinking 'I am still immature as a warrior,' he devoted himself to rigorous sword training every day.",
    "japanese": "一方、渡辺綱は自らの油断によって鬼に腕を奪還されたことを深く恥じ、「武士として未熟である」と毎日厳しい鍛錬に没頭しました。",
    "explanation": {
      "en": "He felt ashamed and practiced rigorously: '自分の(じぶんの)油断(ゆだん)から腕(うて)を奪い返された(うばいかえされた)ことを深く(ふかく)恥じて(はじて)いました'.",
      "ja": "文章の中に「自分の油断から腕を奪い返されたことを深く恥じていました」とあります。"
    }
  },
  {
    "id": "gr_n4_239",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある日(ひ)、頼光四天王の(らいこうしてんのうの)仲間たち(なかまたち)が「羅生門(らしょうもん)に再び(ふたたび)鬼が(おにが)現れた(あらわれた)という噂(うわさ)がある。退治(たいじ)に行く(いく)ぞ」と言いました(いいました)。綱(つな)は「今度(こんど)こそ逃さ(にがさ)ない」と誓って(ちかって)、再び(ふたたび)羅生門(らしょうもん)へと向かいました(むかいました)。しかし、そこには鬼(おに)はおらず、ただ静かな(しずかな)風が(かぜが)吹いて(ふいて)いるだけでした。",
    "pronunciation": "あるひ、らいこうしてんのう の なかまたち が らしょうもん に ふたたび おに が あらわれた という うわさ が ある。たいじ に いく ぞ と いいました。つな は こんどこそ にがさない と ちかって、ふたたび らしょうもん へ と むかいました。しかし、そこ には おに は おらず、ただ しずかな かぜ が ふいている だけ でした。",
    "question": "綱が再び羅生門へ向かったとき、羅生門の様子はどうでしたか。",
    "answers": ["鬼(おに)はおらず、ただ静かな(しずかな)風(かぜ)が吹いて(ふいて)いるだけだった"],
    "wrong_answers": ["巨大な(きょだいな)大ムカデが三上山(みかみやま)を七巻き(ななまき)半(はん)していた", "大蛇に(だいじゃに)変身(へんしん)した清姫が(きよひめが)火を吹きながら(ひをふきながら)待っていた", "お椀の(おわんの)船に(ふねに)乗った(のって)一寸法師が(いっすんぼうしが)倒れて(たおれて)いた"],
    "english": "One day, his fellow guardians said, 'There is a rumor that the demon has appeared at Rashomon again. Let's go slay him.' Swearing 'I will not let him escape this time,' Tsuna headed to Rashomon again. However, no demon was there; only a quiet wind was blowing.",
    "japanese": "ある日、羅生門に再び鬼が出没するという噂が流れ、綱は今度こそ退治しようと門へ急行しましたが、鬼の姿はなく、ただ静かな風が吹いているのみでした。",
    "explanation": {
      "en": "No demon was there; only the wind was blowing: 'そこには鬼(おに)はおらず、ただ静かな(しずかな)風が(かぜが)吹いて(ふいて)いるだけでした'.",
      "ja": "文章の中に「そこには鬼はおらず、ただ静かな風が吹いているだけでした」とあります。"
    }
  },
  {
    "id": "gr_n4_240",
    "type": "reading",
    "category": "graded_reader",
    "passage": "実は(じつは)、茨木童子(いばらきどうじ)は約束(やくそく)を守り(まもり)、完全に(かんぜんに)人間(にんげん)を襲う(おそう)のをやめていたのです。これを知った綱(つな)は、「武力(ぶりょく)で鬼(おに)を倒す(たおす)ことだけが本当の(ほんとうの)勝利(しょうり)ではない。相手の(あいての)心を(こころを)変えた(かえた)ことこそが尊い(とうとい)」と悟り(さとる)、心身(しんしん)ともに真の(しんの)偉大な(いだいな)武士(ぶし)へと成長(せちょう)しました。都(みやこ)は永久に(えいきゅうに)平和に(へいわに)なりました。",
    "pronunciation": "じつは、いばらきどうじ は やくそく を まもり、かんぜん に にんげん を おそう の を やめていた の です。これ を しった つな は、ぶりょく で おに を たおす こと だけ が ほんとう の しょうり では ない。あいて の こころ を かえた こと こそ が とうとい と さとり、しんしん ともに しん の いだいな ぶし へ と せいちょう しました。みやこ は えいきゅう に へいわ に なりました。",
    "question": "鬼が完全に襲うのをやめたことを知った渡辺綱は、何を悟りましたか。",
    "answers": ["武力(ぶりょく)で倒す(たおす)だけでなく、相手(あいて)の心(こころ)を変える(かえる)ことの尊さ(とうとさ)"],
    "wrong_answers": ["絶対に(ぜったいに)開けてはならない(あけてはならない)箱(はこ)を開けて(あけて)お爺さん(おじいさん)になることの寂しさ", "両方の(りょうほうの)耳(みみ)をちぎられて(ちぎられて)「耳(みみ)なし」と呼ばれる(よばれる)辛さ", "大ムカデを(おおむかで)退治(たいじ)して「米俵(こめだわら)」をたくさん手に入れる(てにいれる)嬉しさ"],
    "english": "Actually, Ibaraki-doji had kept his promise and completely stopped attacking humans. Knowing this, Tsuna realized, 'Defeating a demon with force alone is not true victory. Changing the opponent's heart is what is truly noble,' and grew both mentally and physically into a truly great warrior. The capital became peaceful forever.",
    "japanese": "実は茨木童子は誓いを守って改心しており、これを知った綱は「ただ力で鬼をねじ伏せるだけでなく、心の和解こそが真の平穏をもたらす」と悟り、真の偉大な武士へ成長しました。",
    "explanation": {
      "en": "Tsuna realized that changing the opponent's heart is true victory: '武力(ぶりょく)で鬼(おに)を倒す(たおす)ことだけが本当の(ほんとうの)勝利(しょうり)ではない。相手の(あいての)心を(こころを)変えた(かえた)ことこそが尊い(とうとい)'.",
      "ja": "文章の中に「武力で鬼を倒すことだけが本当の勝利ではない。相手の心を変えたことこそが尊いと悟り」とあります。"
    }
  }
];

const story49 = [
  {
    "id": "gr_n4_241",
    "type": "reading",
    "category": "graded_reader",
    "passage": "源介(げんすけ)の深い(ふかい)親孝行(おやこうこう)と、「お酒(さけ)の流れる(ながれる)滝(たき)」の奇跡(きせき)から数年(すうねん)が経ちました(たちました)。村号(そんごう)が「養老(ようろう)」に改められた(あらためられた)その村(むら)では、人々(ひとびと)が源介(げんすけ)の立派な(りっぱな)姿(すがた)を見習い(みならい)、親(おや)をとても大切に(たいせつに)する風習(ふうしゅう)が根付いて(ねづいて)いました。",
    "pronunciation": "げんすけ の ふかい おやこうこう と、おさけ の ながれる たき の きせき から すうねん が たちました。そんごう が ようろう に あらためられた その むら では、ひとびと が げんすけ の りっぱな すがた を みならい、おや を とても たいせつ に する ふうしゅう が ねづいていました。",
    "question": "源介の奇跡のあと、村ではどのような風習が根付きましたか。",
    "answers": ["源介(げんすけ)を見習い(みならい)、自分の(じぶんの)親(おや)をとても大切に(たいせつに)する風習(ふうしゅう)"],
    "wrong_answers": ["罠(わな)にかかった鶴(つる)を助けて(たすけて)絶対に(ぜったいに)部屋(へや)を覗かない(のぞかない)風習", "金の(きんの)蜂の(はちの)夢(ゆめ)を簡単(かんたん)に人(ひと)に売る(うる)風習", "指の(ゆびの)先のように(さきのように)小さな(ちいさな)男の子(おとこのこ)を川(かわ)に漕ぎ出す(こぎだす)風習"],
    "english": "Several years passed since Gensuke's deep filial piety and the miracle of the 'sake-flowing waterfall.' In the village whose name was changed to 'Yoro', the custom of taking great care of one's parents took root as the people emulated Gensuke's splendid example.",
    "japanese": "昔、親孝行な源介と酒の滝の奇跡から数年、村の名前が「養老」となった地では、村人たちが源介を見習い、親を極めて大切にする心温まる風習が定着していました。",
    "explanation": {
      "en": "Taking care of one's parents became a common custom: '親(おや)をとても大切に(たいせつに)する風習(ふうしゅう)が根付いて(ねづいて)いました'.",
      "ja": "文章の中に「親をとても大切にする風習が根付いていました」とあります。"
    }
  },
  {
    "id": "gr_n4_242",
    "type": "reading",
    "category": "graded_reader",
    "passage": "源介(げんすけ)は今では(いまでは)国(くに)の立派な(りっぱな)役人(やくにん)として働き(はたらき)ながら、お爺さん(おじいさん)になった父親(ちちおや)を我が家で(わがやで)大切に(たいせつに)養って(やしなって)いました。あの不思議な(ふしぎな)滝の(たきの)水(みず)は、今も(いまも)親孝行な(おやこうこうな)者(もの)が瓢箪(ひょうたん)に汲む(くむ)と、芳しい(かんばしい)美味しい(おいしい)お酒(さけ)に変わる(かわる)と言われていました。",
    "pronunciation": "げんすけ は いま では くに の りっぱな やくにん として はたらき ながら、おじいさん に なった ちちおや を わがや で たいせつ に やしなっていました。あの ふしぎな たき の みず は、いま も おやこうこうな ほの が ひょうたん に くむ と、かんばしい おいしい おさけ に かわると いわれていました。",
    "question": "不思議な滝の水は、どのような者が瓢箪に汲むとお酒に変わると言われていましたか。",
    "answers": ["心(こころ)から親孝行(おやこうこう)をする正直な(しょうじきな)者(もの)"],
    "wrong_answers": ["他人の(たにんの)見た(みた)夢(ゆめ)をお金(おかね)で買う(かう)怠け者", "大ムカデを(おおむかで)退治(たいじ)して「米俵(こめだわら)」に喜ぶ(よろこぶ)武士", "絶対に(ぜったいに)部屋(へや)を覗いて(のぞいて)約束(やくそく)を破る(やぶる)若者"],
    "english": "Gensuke, now working as a splendid government official of the province, cared for his elderly father at home with great devotion. It was said that if a truly filial person scooped the water of that mysterious waterfall into a gourd, it would still turn into fragrant, delicious sake.",
    "japanese": "国の立派な役人となった源介は、老いた父親を家で手手厚く介護しており、あの不思議な滝の水は、親孝行な者が汲めば芳しい銘酒に変わると語り継がれました。",
    "explanation": {
      "en": "A filial person's scoop would turn water to sake: '親孝行な(おやこうこうな)者(もの)が瓢箪(ひょうたん)に汲む(くむ)と'.",
      "ja": "文章の中に「親孝行な者が瓢箪に汲むと、芳しい美味しいお酒に変わる」とあります。"
    }
  },
  {
    "id": "gr_n4_243",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある時(とき)、隣の(となりの)村(むら)の意地悪で(いじわるで)欲張りな(よくばりな)男(おとこ)が、「私も(わたしも)お酒(さけ)を手に入れて(てにいれて)大金持ちに(おおがねもちに)なろう」と考え(かんがえ)、大きな(おおきな)木桶(きおけ)を持って(もって)その滝(たき)へ行きました。彼は親(おや)を大切に(たいせつに)したことなど一度(いちど)もありませんでした。",
    "pronunciation": "ある とき、となり の むら の いじわる で よくばりな おとこ が、わたし も おさけ を てにいれて おおがねもち に なろう と かんがえ、おおきな きおけ を もって その たき へ いきました。かれ は おや を たいせつ に した こと など いちど も ありませんでした。",
    "question": "隣の村の欲張りな男は、どのような気持ちで滝へ向かいましたか。",
    "answers": ["「お酒(さけ)を手に入れて(てにいれて)大金持ち(おおがねもち)になろう」という欲張りな(よくばりな)気持ち"],
    "wrong_answers": ["「親孝行(おやこうこう)な源介(げんすけ)を助けて(たすけて)一緒に(いっしょに)働こう(はたらこう)」という気持ち", "「大ムカデを(おおむかで)退治(たいじ)して龍神(りゅうじん)を喜ばせよう(よろこばせよう)」という気持ち", "「罠(わな)にかかった鶴(つる)を助けて(たすけて)空(そら)へ帰そう」という気持ち"],
    "english": "Once, a mean and greedy man from the neighboring village thought, 'I shall obtain that sake and become rich too,' and went to the waterfall carrying a large wooden tub. He had never once cared for his parents.",
    "japanese": "あるとき、隣の村の欲深い男が、酒を手に入れて大金持ちになろうと考え、大きな木桶を持って滝へ行き、彼は一度も親孝行をしたことがありませんでした。",
    "explanation": {
      "en": "The greedy man went to get rich: '「私も(わたしも)お酒(さけ)を手に入れて(てにいれて)大金持ちに(おおがねもちに)なろう」という欲張りな(よくばりな)気持ち'.",
      "ja": "文章の中に「お酒を手に入れて大金持ちになろうと考え、大きな木桶を持ってその滝へ行きました」とあります。"
    }
  },
  {
    "id": "gr_n4_244",
    "type": "reading",
    "category": "graded_reader",
    "passage": "男(おとこ)が滝(たき)の水を(みずを)汲んで(くんで)飲んで(のんで)みると、ただの冷たい(つめたい)泥水(どろみず)（または苦い(にがい)水(みず)）でした。怒った(おこった)男(おとこ)は「源介(げんすけ)は嘘つき(うそつき)だ！」と殿様(とのさま)に訴えました(うったえました)。殿様(とのさま)は源介(げんすけ)を呼び出し(よびだし)て、「本当に(ほんとうに)お酒(さけ)なのか」と尋ねました(たずねました)。",
    "pronunciation": "おとこ が たき の みず を くんで のんで みる と、ただ の つめたい どろみず でした。おこった おとこ は げんすけ は うそつき だ と とのさま に うったえました。とのさま は げんすけ を よびだして、ほんとう に おさけ なのか と たずねました。",
    "question": "欲張りな男が滝の水を汲んで飲んだとき、どのような味がしましたか。",
    "answers": ["ただの冷たい(つめたい)不味い(まずい)泥水(どろみず)"],
    "wrong_answers": ["ピカピカ光る(ひかる)金銀(きんぎん)や宝石(ほうせき)の味", "甘くて(あまくて)美味しい(おいしい)お粥の(おかゆの)味", "鬼(おに)を眠らせる(ねむらせる)強い(つよい)お酒の(おさけの)味"],
    "english": "When the man scooped the waterfall's water and drank it, it was nothing but cold, dirty muddy water (or bitter water). The angry man complained to the lord, 'Gensuke is a liar!' The lord summoned Gensuke and asked, 'Is it truly sake?'",
    "japanese": "しかし、欲深い男が汲んで飲むとただの不味い泥水でしかなく、男は激怒して「源介は詐欺師だ」と殿様に訴え出ました。",
    "explanation": {
      "en": "The water tasted like cold muddy water: 'ただの冷たい(つめたい)泥水(どろみず)...'.",
      "ja": "文章の中に「ただの冷たい泥水（または苦い水）でした」とあります。"
    }
  },
  {
    "id": "gr_n4_245",
    "type": "reading",
    "category": "graded_reader",
    "passage": "殿様(とのさま)の前で(まえで)、源介(げんすけ)が瓢箪(ひょうたん)に滝の(たきの)水を(みずを)汲んで(くんで)差し出す(さしだす)と、水(みず)は極上の(ごくじょうの)素晴らしい(すばらしい)お酒(さけ)に変わりました(かわりました)。殿様(とのさま)は「やはり、親(おや)を大切にする(たいせつにする)清らかな(きよらかな)心(こころ)にだけ、神様(かみさま)はお酒(さけ)を下さる(くださる)のだ」と深く(ふかく)感銘(かんめい)を受け(うけ)、欲張りな(よくばりな)男(おとこ)を厳しく(きびしく)罰し(ばっし)ました。村(むら)はいつまでも「養老(ようろう)」の精神(せいしん)を守り(まもり)、平和(へいわ)が続きました。",
    "pronunciation": "とのさま の まえ で、げんすけ が ひょうたん に たき の みず を くんで さしだす と、みず は ごくじょう の すばらしい おさけ に かわりました。とのさま は やはり、おや を たいせつにする きよらかな こころ に だけ、かみさま は おさけ を くださる の だ と ふかく かんめい を うけ、よくばりな おとこ を きびしく ばっしました。むら は いつまでも ようろう の せいしん を まもり、へいわ が つづきました。",
    "question": "源介が殿様の前で滝の水を汲むと、水はどうなりましたか。",
    "answers": ["極上(ごくじょう)の素晴らしい(すばらしい)お酒(さけ)に変わった(かわった)"],
    "wrong_answers": ["絶対に(ぜったいに)開けてはならない(あけてはならない)白い(しろい)煙(けむり)に変わった", "鬼の(おにの)巨大な(きょだいな)毛深い右腕(みぎうて)に変わった", "三上山(みかみやま)を七巻き(ななまき)する大ムカデに変わった"],
    "english": "In front of the lord, when Gensuke scooped the water into his gourd and offered it, the water turned into premium, splendid sake. The lord was deeply impressed, saying 'Indeed, only to a pure heart that cares for parents do the gods grant sake,' and severely punished the greedy man. The village preserved the spirit of 'Yoro' forever, and peace continued.",
    "japanese": "殿様の前で源介が汲むと、水は芳醇な極上の酒へと変わり、殿様は「やはり親孝行の心にのみ神は酒を与える」と深く感銘を受け、強欲な男を処罰しました。",
    "explanation": {
      "en": "It turned into premium sake again: '水(みず)は極上の(ごくじょうの)素晴らしい(すばらしい)お酒(さけ)に変わりました(かわりました)'.",
      "ja": "文章の中に「水は極上の素晴らしいお酒に変わりました」とあります。"
    }
  }
];

const story50 = [
  {
    "id": "gr_n4_246",
    "type": "reading",
    "category": "graded_reader",
    "passage": "むかし、一休(いっきゅう)さんの住む(すむ)お寺(おてら)の和尚(おしょう)さんは、檀家(だんか)さんからいただいたとても甘くて(あまくて)美味しい(おいしい)「水飴(みずあめ)」を、自分(じぶん)だけでこっそり食べて(たべて)いました。小僧(こぞう)たちが「それは何ですか(なんですか)」と尋ねる(たずねる)と、和尚(おしょう)さんは「これは大人が(おとなが)なめると薬(くすり)だが、子供が(こどもが)なめると一瞬(いっしゅん)で死んでしまう(しんでしまう)恐ろしい(おそろしい)毒(どく)だ」と嘘(うそ)をつきました。",
    "pronunciation": "むかし、いっきゅうさん の すむ おてら の おしょうさん は、だんかさん から いただいた とても あまくて おいしい みずあめ を、じぶん だけ で こっそり たべていました。こぞうたち が それ は なん です か と たずねる と、おしょうさん は これ は おとな が なめると くすり だ が、こども が なめると いっしゅん で しんでしまう おそろしい どく だ と うそ を つきました。",
    "question": "和尚さんは子供たちに水飴を食べられないようにするため、どのような嘘をつきましたか。",
    "answers": ["「子供(こども)がなめると一瞬(いっしゅん)で死んでしまう(しんでしまう)恐ろしい(おそろしい)毒(どく)だ」"],
    "wrong_answers": ["「三上山(みかみやま)を七巻き(ななまき)する大ムカデの(おおむかで)唾(つば)だ」", "「絶対に(ぜったいに)開けてはならない(あけてはならない)箱の中の(はこのなかの)煙(けむり)だ」", "「大江山(おおえやま)の鬼(おに)が作った(つくった)毒酒(どくしゅ)だ」"],
    "english": "Long ago, the head priest of the temple where Ikkyu-san lived secretly ate delicious, sweet 'mizuame' (starch syrup) given by parishioners all by himself. When the acolytes asked 'What is that?', the priest lied, 'This is medicine for adults, but for children, it is a terrifying poison that causes instant death.'",
    "japanese": "昔、一休さんが住む寺の和尚が、戴き物の美味しい水飴を独り占めするため、「子供が舐めると即死する毒だ」と嘘をついて隠していました。",
    "explanation": {
      "en": "The priest lied that children would die if they ate it: '「これは子供がなめると一瞬で死んでしまう恐ろしい毒だ」'.",
      "ja": "文章の中に「子供がなめると一瞬で死んでしまう恐ろしい毒だ」とあります。"
    }
  },
  {
    "id": "gr_n4_247",
    "type": "reading",
    "category": "graded_reader",
    "passage": "和尚(おしょう)さんが用事(ようじ)でお寺(おてら)を留守(るす)にしたある日(ひ)、一休(いっきゅう)さんは「みんな、あの『毒(どく)』をなめてみよう」と提案しました(ていあんしました)。小僧(こぞう)たちは怖がり(こわがり)ましたが、一休(いっきゅう)さんが一口(ひとくち)なめて「甘くて(あまくて)とても美味しい(おいしい)水飴(みずあめ)」と言う(いう)と、みんなで壺(つぼ)の中の(なかの)水飴(みずあめ)を全部(ぜんぶ)ペロリと食べて(たべて)しまいました。",
    "pronunciation": "おしょうさん が ようじ で おてら を るす に した あるひ、いっきゅうさん は みんな、あの どく を なめてみよう と ていあん しました。こぞうたち は こわがりました が、いっきゅうさん が ひとくち なめて あまくて とても おいしい みずあめ だ と いう と、みんな で つぼ の なか の みずあめ を ぜんぶ ぺろり と たべてしまいました。",
    "question": "和尚さんが留守の間に、一休さんたちは壺の中の水飴をどうしましたか。",
    "answers": ["みんなでペロリと全部(ぜんぶ)食べて(たべて)しまった"],
    "wrong_answers": ["琵琶湖(びわこ)の底(そこ)の宮殿(きゅうでん)に投げ捨てて(なげすてて)しまった", "大ムカデを(おおむかで)退治(たいじ)するために手伝う", "絶対に(ぜったいに)開けてはならない(あけてはならない)箱に(はこに)隠した"],
    "english": "One day, when the priest left the temple for business, Ikkyu-san suggested, 'Everyone, let's lick that 'poison'.' The acolytes were scared, but when Ikkyu-san took a lick and said, 'It's very sweet and delicious mizuame!', they ate up all the mizuame inside the jar.",
    "japanese": "和尚が外出して留守にした際、一休さんはみんなを誘い、和尚が「毒」と称していた水飴を全員で残らずペロリと食べてしまいました。",
    "explanation": {
      "en": "They ate all of the mizuame: 'みんなで壺(つぼ)の中の(なかの)水飴(みずあめ)を全部(ぜんぶ)ペロリと食べて(たべて)しまいました'.",
      "ja": "文章の中に「みんなで壺の中の水飴を全部ペロリと食べてしまいました」とあります。"
    }
  },
  {
    "id": "gr_n4_248",
    "type": "reading",
    "category": "graded_reader",
    "passage": "水飴(みずあめ)を全部(ぜんぶ)食べた(たべた)あと、小僧(こぞう)たちは「和尚(おしょう)さんに叱られる(しかられる)」と泣き出しました(なきだしました)。一休(いっきゅう)さんは「大丈夫(だいじょうぶ)だ。私に(わたしに)良い(よい)とんちがある」と言い(いい)、和尚(おしょう)さんがとても大切に(たいせつに)していた高級な(こうきゅうな)お皿(おさら)を持って(もって)きて、わざと地面(じめん)に落として(おとして)ガシャンと割って(わって)しまいました。",
    "pronunciation": "みずあめ を ぜんぶ たべた あと、こぞうたち は おしょうさん に しかられる と なきだしました。いっきゅうさん は だいじょうぶ だ。わたし に よい とんち が ある と いい、おしょうさん が とても たいせつ に していた こうきゅうな おさら を もってきて、わざと じめん に おとして がしゃん と わってしまいました。",
    "question": "一休さんは言い訳を考えるために、和尚さんが大切にしていた何をわざと割りましたか。",
    "answers": ["高級(こうきゅう)で大切(たいせつ)なお皿(おさら)"],
    "wrong_answers": ["お酒(さけ)の美味しい(おいしい)養老の瓢箪(ひょうたん)", "一寸法師が(いっすんぼうしが)乗って(のって)いたお椀", "羅生門の(らしょうもんの)鬼の(おにの)腕を(うてを)入れていた箱"],
    "english": "After eating all the mizuame, the acolytes began to cry, saying 'The priest will scold us.' Ikkyu-san said, 'Don't worry. I have a good plan,' and brought out the expensive plate that the priest treasured highly, intentionally dropping it to smash it to pieces.",
    "japanese": "食べ終えた後に皆が「叱られる」と怯えると、一休さんは「大丈夫、良い頓知がある」と言い、和尚が大切にしていた高価なお皿をわざと床に落として割ってしまいました。",
    "explanation": {
      "en": "He broke an expensive plate: '大切に(たいせつに)していた高級な(こうきゅうな)お皿(おさら)を持って(もって)きて...割って(わって)しまいました'.",
      "ja": "文章の中に「大切にしていた高級なお皿を持ってきて、わざと地面に落としてガシャンと割ってしまいました」とあります。"
    }
  },
  {
    "id": "gr_n4_249",
    "type": "reading",
    "category": "graded_reader",
    "passage": "やがて和尚(おしょう)さんがお寺(おてら)に帰って(かえって)来ました(きました)。一休(いっきゅう)さんたちはわざとワンワンと大声で(おおごえで)泣いて(ないて)いました。和尚(おしょう)さんが「どうして泣いている(ないている)のか」と尋ねる(たずねる)と、一休(いっきゅう)さんは「和尚(おしょう)さんの大切なお皿(おさら)を、掃除の(そうじの)途中に(とちゅうに)うっかり割って(わって)しまいました」と答えました。",
    "pronunciation": "やがて おしょうさん が おてら に かえって きました。いっきゅうさん たち は わざと わんわん と おおごえ で ないていました。おしょうさん が どうして ないている の か と たずねる と、いっきゅうさん は おしょうさん の たいせつな おさら を、そうじ の とちゅう に うっかり わってしまいました と こたえました。",
    "question": "帰ってきた和尚さんに、一休さんたちは泣きながら何と言い訳をしましたか。",
    "answers": ["「掃除(そうじ)の途中(とちゅう)に、大切(たいせつ)なお皿(おさら)をうっかり割って(わって)しまった」"],
    "wrong_answers": ["「大ムカデが(おおむかで)現れて(あらわれて)お皿を(おさらを)全部(ぜんぶ)食べて(たべて)しまった」", "「絶対に(ぜったいに)開けてはならない(あけてはならない)箱を(はこを)泥棒に(どろぼうに)盗まれた」", "「お粥を(おかゆを)全部(ぜんぶ)食べて(たべて)お爺さん(おじいさん)になってしまった」"],
    "english": "Soon, the priest returned to the temple. Ikkyu-san and the others were intentionally crying out loud, 'Wanwan!'. When the priest asked, 'Why are you crying?', Ikkyu-san answered, 'We accidentally broke your precious plate during cleaning.'",
    "japanese": "和尚が帰宅すると、一休さんたちはわざと大声で泣き真似をし、「和尚様の大切なお皿を掃除中にうっかり割ってしまいました」と釈明しました。",
    "explanation": {
      "en": "They claimed they accidentally broke the plate while cleaning: '「大切なお皿(おさら)を、掃除の(そうじの)途中に(とちゅうに)うっかり割って(わって)しまいました」'.",
      "ja": "文章の中に「大切なお皿を、掃除の途中にうっかり割ってしまいましたと答えました」とあります。"
    }
  },
  {
    "id": "gr_n4_250",
    "type": "reading",
    "category": "graded_reader",
    "passage": "一休(いっきゅう)さんはさらに泣きながら(なきながら)言いました(いいました)。「お詫び(おわび)に死んで(しんで)お詫び(おわび)をしようと、壺の中の(つぼのなかの)『毒(どく)』をみんなで全部(ぜんぶ)なめ尽くしました(なめつくしました)が、どうしても死ぬ(しぬ)ことができません。どうしてでしょう」ととんちを使いました。嘘(うそ)を見破られた(みやぶられた)和尚(おしょう)さんは、一本(いっぽん)取られて(とられて)怒る(おこる)こともできず、「もう嘘(うそ)はつかないから許して(ゆるして)おくれ」と謝り(あやまり)、小僧(こぞう)たちを許しました(ゆるしました)。",
    "pronunciation": "いっきゅうさん は さらに なきながら いいました。おわび に しんで おわび を しよう と、つぼ の なか の どく を みんな で ぜんぶ なめつくしました が、どうしても しぬ こと が できません。どうして でしょう と とんち を つかいまた。うそ を みやぶられた おしょうさん は、いっぽん とられて おこる こと も できず、もう うそ は つかない から ゆるしておくれ と あやまり、こぞうたち を ゆるしました。",
    "question": "一休さんのとんちの言い訳を聞いた和尚さんは、その後どうしましたか。",
    "answers": ["一本(いっぽん)取られた(とられた)怒る(おこる)こともできず、自分の(じぶんの)嘘(うそ)を謝って(あやまって)小僧(こぞう)たちを許した(ゆるした)"],
    "wrong_answers": ["一寸法師の(いっすんぼうしの)ように小さな(ちいさな)お椀に(おわんに)乗せて(のせて)川へ(かわへ)流した", "大ムカデを(おおむかで)退治(たいじ)させるために三上山(みかみやま)へ追放(ついほう)した", "羅生門の(らしょうもんの)鬼の(おにの)腕を(うてを)探して(さがして)くるよう命令(めいれい)した"],
    "english": "Ikkyu-san continued crying, 'To apologize by dying, we licked clean all the 'poison' inside the jar, but we just cannot seem to die. Why is that?' using his wit. The priest, whose lie was completely exposed, was bested and couldn't even get angry. He apologized, 'I won't lie anymore, so please forgive me,' and forgave the acolytes.",
    "japanese": "さらに一休さんが「お詫びに死のうと、あの『毒』を全員でなめ尽くしましたが、どうしても死ねません」と頓知で返すと、嘘がばれた和尚は怒ることもできず、非を認めて皆を許しました。",
    "explanation": {
      "en": "The priest realized his lie was exposed, apologized, and forgave them: '嘘(うそ)を見破られた(みやぶられた)和尚(おしょう)さんは、一本(いっぽん)取られて(とられた)怒る(おこる)こともできず...小僧(こぞう)たちを許しました(ゆるしました)'.",
      "ja": "文章の中に「嘘を見破られた和尚さんは、一本取られて怒ることもできず、もう嘘はつかないから許しておくれと謝り、小僧たちを許しました」とあります。"
    }
  }
];

cache.n4['46'] = story46;
cache.n4['47'] = story47;
cache.n4['48'] = story48;
cache.n4['49'] = story49;
cache.n4['50'] = story50;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log("Successfully appended stories 46 to 50 for N4 to cache!");
