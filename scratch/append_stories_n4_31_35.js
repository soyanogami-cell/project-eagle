import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

const story31 = [
  {
    "id": "gr_n4_151",
    "type": "reading",
    "category": "graded_reader",
    "passage": "むかし、美濃の国(みののくに)に、源介(げんすけ)というとても親孝行な(おやこうこうな)若い(わかい)樵(きこり)が住んで(すんで)いました。彼は毎日(まいにち)山(やま)で木(き)を切り(きり)、貧しい(まずしい)暮らし(くらし)をしながらも、お酒(さけ)が大好きな(だいすきな)年老いた(としおいた)父親(ちちおや)のために一生懸命(いっしょうけんめい)働いて(はたらいて)いました。",
    "pronunciation": "むかし、みののくに に、げんすけ という とても おやこうこうな わかい きこり が すんでいました。かれ は まいにち やま で き を きり、まずしい くらし を しながら も、おさけ が だいすきな としおいた ちちおや の ために いっしょうけんめい はたらいていました。",
    "question": "源介はどのような性格の青年でしたか。",
    "answers": ["とても親孝行な(おやこうこうな)性格(せいかく)"],
    "wrong_answers": ["悪口(わるぐち)ばかり言う(いう)悪い(わるい)性格(せいかく)", "嘘(うそ)をついて人を(ひとを)騙す(だます)性格(せいかく)", "琵琶(びわ)を弾いて(ひいて)ばかりいる怠け者(なまけもの)"],
    "english": "Long ago, in the province of Mino, lived a very filial young woodcutter named Gensuke. Cutting wood in the mountains every day, despite living a poor life, he worked hard for his elderly father who loved sake.",
    "japanese": "昔、美濃の国に源介という非常に親孝行な若い樵が住んでおり、貧しいながらもお酒が大好きな年老いた父親のために毎日懸命に働いていました。",
    "explanation": {
      "en": "The passage describes Gensuke as 'とても親孝行な(おやこうこうな)' (very filial).",
      "ja": "文章の中に「源介というとても親孝行な若い樵が住んでいました」とあります。"
    }
  },
  {
    "id": "gr_n4_152",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある日(ひ)、源介(げんすけ)は山(やま)の奥(おく)で苔(こけ)の滑りやすい(すべりやすい)岩(いわ)から足(あし)を踏み外して(ふみはずして)倒れて(たおれて)しまいました。すると、近く(ちかく)から良い(よい)匂い(におい)のする水(みず)が流れる(ながれる)小さな(ちいさな)滝(たき)を見つけました。その水を(みずを)飲む(のむ)と、驚いた(おどろいた)ことに本物の(ほんものの)美味しい(おいしい)お酒(さけ)でした。",
    "pronunciation": "あるひ、げんすけ は やま の おく で こけ の すべりやすい いわ から あし を ふみはずして たおれてしまいました。すると、ちかく から よい におい の する みず が ながれる ちいさな たき を みつけました。その みず を のむ と、おどろいた こと に ほんもの の おいしい おさけ でした。",
    "question": "源介が岩から足を踏み外して倒れたとき、何を見つけましたか。",
    "answers": ["良い(よい)匂い(におい)のする水(みず)（お酒(さけ)）が流れる(ながれる)小さな(ちいさな)滝(たき)"],
    "wrong_answers": ["絶対に(ぜったいに)開けてはならない(あけてはならない)不思議な(ふしぎな)箱", "大男(おおおとこ)の金の(きんの)卵(たまご)を産む(うむ)ニワトリ", "桜(さくら)の花(はな)のように美しい(うつくしい)山の(やまの)女神"],
    "english": "One day, Gensuke slipped on a slippery, mossy rock in the deep mountains and fell down. Then, he found a small waterfall nearby with pleasant-smelling water flowing. When he drank the water, to his surprise, it was real, delicious sake.",
    "japanese": "ある日、源介が山奥の滑りやすい岩場で足を滑らせて転んだ際、芳しい香りのする水が湧き出る滝を発見し、飲むと本物の酒であることを知りました。",
    "explanation": {
      "en": "He found a waterfall flowing with sake: '良い(よい)匂い(におい)のする水(みず)（お酒(さけ)）が流れる(ながれる)小さな(ちいさな)滝(たき)を見つけました'.",
      "ja": "文章の中に「良い匂いのする水が流れる小さな滝を見つけました」とあります。"
    }
  },
  {
    "id": "gr_n4_153",
    "type": "reading",
    "category": "graded_reader",
    "passage": "源介(げんすけ)は持っていた(もっていた)瓢箪(ひょうたん)にお酒(さけ)をいっぱい詰めて(つめて)家に(いえに)帰り(かえり)、父親(ちちおや)に飲ませました(のませました)。父親(ちちおや)は「これは美味しい(おいしい)！」と大喜び(おおよろこび)して飲み(のみ)、すっかり元気(げんき)になって若返りました(わかがえりました)。",
    "pronunciation": "げんすけ は もっていた ひょうたん に おさけ を いっぱい つめて いえ に かえり、ちちおや に のませました。ちちおや は これ は おいしい！ と おおよろこび して のみ、すっかり げんき に なって わかがえりました。",
    "question": "源介からお酒をもらって飲んだ父親はどうなりましたか。",
    "answers": ["すっかり元気(げんき)になって若返った(わかがえった)"],
    "wrong_answers": ["お酒(さけ)が強すぎて(つよすぎて)倒れて(たおれて)眠って(ねむって)しまった", "怒って(おこって)瓢箪(ひょうたん)を琵琶湖(びわこ)に投げて(なげて)しまった", "美しい(うつくしい)鶴(つる)に変身(へんしん)して空(そら)へ飛んだ(とんで)"],
    "english": "Gensuke filled his gourd with the sake, returned home, and let his father drink it. His father rejoiced greatly, saying 'This is delicious!', and became completely healthy and rejuvenated.",
    "japanese": "源介がひょうたんに酒を汲んで持ち帰り与えると、父親は大変喜んで飲み、驚くほど健康になって若返りました。",
    "explanation": {
      "en": "The father became healthy and rejuvenated: 'すっかり元気(げんき)になって若返りました(わかがえりました)'.",
      "ja": "文章の中に「すっかり元気になって若返りました」とあります。"
    }
  },
  {
    "id": "gr_n4_154",
    "type": "reading",
    "category": "graded_reader",
    "passage": "この不思議な(ふしぎな)出来事(できごと)を聞いた(きいた)元正天皇(げんしょうてんのう)は、源介(げんすけ)の深い(ふかい)親孝行(おやこうこう)に感動(かんどう)しました。天皇(てんのう)は自ら(みずから)その滝(たき)を訪れ(おとずれ)、「これは神様(かみさま)が親孝行(おやこうこう)を褒める(ほめる)ために下さった(くださった)水(みず)だ」と言いました(いいました)。",
    "pronunciation": "この ふしぎな できごと を きいた げんしょうてんのう は、げんすけ の ふかい おやこうこう に かんどう しました。てんのう は みずから その たき を おとずれ、これ は かみさま が おやこうこう を ほめる ために くださった みず だ と いいました。",
    "question": "源介の親孝行に感動して滝を訪れた天皇は誰ですか。",
    "answers": ["元正天皇(げんしょうてんのう)"],
    "wrong_answers": ["天照大御神(あまてらすおおみかみ)", "瓊瓊杵尊(ににぎのみこと)", "源頼朝(みなもとのよりみと)"],
    "english": "Upon hearing of this mysterious event, Empress Gensho was deeply moved by Gensuke's profound filial piety. She visited the waterfall herself and said, 'This is water that the gods have granted to praise your filial piety.'",
    "japanese": "この奇跡を聞いた元正天皇は、源介の親孝行の美徳に感動し、自ら滝を訪れて「親孝行を褒め称える神の水である」と言いました。",
    "explanation": {
      "en": "The Empress was Empress Gensho: '元正天皇(げんしょうてんのう)は...感動(かんどう)しました'.",
      "ja": "文章の中に「元正天皇は、源介の深い親孝行に感動しました」とあります。"
    }
  },
  {
    "id": "gr_n4_155",
    "type": "reading",
    "category": "graded_reader",
    "passage": "天皇(てんのう)は源介(げんすけ)にたくさんの褒美(ほうび)を与え(あたえ)、国(くに)を治める(おさめる)役人(やくにん)にしました。そして、元号(げんごう)を「養老(ようろう)」（親(おや)を養う(やしなう)という意味(いみ)）に改めました(あらためました)。このお酒(さけ)の滝(たき)は、現在(げんざい)も岐阜県(ぎふけん)の「養老の滝(ようろうのたき)」として有名(ゆうめい)です。",
    "pronunciation": "てんのう は げんすけ に たくさん の ほうび を あたえ、くに を おさめる やくにん に しました。そして、げんごう を ようろう（おや を やしなう という いみ）に あらためました。この おさけ の たき は、げんざい も ぎふけん の ようろうのたき として ゆうめい です。",
    "question": "天皇は源介の行動を称えて、元号を何に改めましたか。",
    "answers": ["「養老(ようろう)」"],
    "wrong_answers": ["「出雲(いずも)」", "「大江山(おおえやま)」", "「羅生門(らしょうもん)」"],
    "english": "The Empress gave Gensuke many rewards and made him a government official to govern the land. She then changed the era name to 'Yoro' (meaning 'to care for one's parents'). This sake waterfall is still famous today as the 'Yoro Falls' in Gifu Prefecture.",
    "japanese": "天皇は源介に多くの褒美を与えて役人に取り立て、元号を「養老」へと改めました。この滝は今も岐阜県の「養老の滝」として親しまれています。",
    "explanation": {
      "en": "She changed the era name to Yoro: '元号(げんごう)を「養老(ようろう)」に改めました(あらためました)'.",
      "ja": "文章の中に「元号を『養老』（親を養うという意味）に改めました」とあります。"
    }
  }
];

const story32 = [
  {
    "id": "gr_n4_156",
    "type": "reading",
    "category": "graded_reader",
    "passage": "若くて(わかくて)とても美しい(うつくしい)僧(そう)の安珍(あんちん)は、和歌山(わかやま)の熊野(くまの)へ修行(しゅぎょう)に行く(いく)途中(とちゅう)、ある宿(やど)に泊まりました(とまりました)。宿(やど)の主人(しゅじん)の娘(むすめ)である清姫(きよひめ)は彼に一目惚れ(ひとめぼれ)し、安珍(あんちん)も「帰り(かえり)にまた寄って(よって)結婚(けっこん)しましょう」と嘘(うそ)の約束(やくそく)をしてしまいました。",
    "pronunciation": "わかくて とても うつくしい そう の あんちん は、わかやま の くまの へ しゅぎょう に いく とちゅう、ある やど に とまりました。やど の しゅじん の むすめ である きよひめ は かれ に ひとめぼれ し、あんちん も かえり に また よって けっこん しましょう と うそ の やくそく を してしまいました。",
    "question": "清姫は出会った安珍に対してどう思いましたか。",
    "answers": ["一目惚れ(ひとめぼれ)して深く(ふかく)愛した(あいした)"],
    "wrong_answers": ["鬼(おに)の酒呑童子の仲間(なかま)だと怪しんだ", "琵琶(びわ)の音(おと)が下手(へた)だと怒り(おこり)出した", "親孝行(おやこうこう)な樵(きこり)だと思って(おもって)感心(かんしん)した"],
    "english": "Anchin, a very handsome young Buddhist monk, stayed at an inn on his way to Kumano in Wakayama for training. Kiyohime, the innkeeper's daughter, fell in love with him at first sight, and Anchin made a false promise, saying 'I will stop by on my way back and marry you.'",
    "japanese": "若く美しい僧の安珍は修行の道中にある宿に泊まり、宿の主人の娘・清姫に一目惚れされ、「帰路にまた立ち寄って夫婦になろう」と偽りの約束をしてしまいました。",
    "explanation": {
      "en": "Kiyohime fell in love at first sight: '清姫(きよひめ)は彼に一目惚れ(ひとめぼれ)し'.",
      "ja": "文章の中に「宿の主人の娘である清姫は彼に一目惚れし」とあります。"
    }
  },
  {
    "id": "gr_n4_157",
    "type": "reading",
    "category": "graded_reader",
    "passage": "修行(しゅぎょう)を終えた(おえた)安珍(あんちん)は、約束(やくそく)を破って(やぶって)清姫(きよひめ)の宿(やど)を通り過ぎて(とおりすぎて)逃げました。騙された(だまされた)ことを知った清姫(きよひめ)は怒り(いかり)狂い(ぐるい)、裸足(はだし)で彼を追いかけました(おいかけました)。その怒り(いかり)はあまりに激しく(はげしく)、彼女の(かのじょの)姿(すがた)は巨大な(きょだいな)大蛇(だいじゃ)に変わって(かわって)いきました。",
    "pronunciation": "しゅぎょう を おえた あんちん は、やくそく を やぶって きよひめ の やど を とおりすぎて にげました。だまされた こと を しった きよひめ は いかり ぐるい、はだし で かれ を おいかけました。その いかり は あまりに はげしく、かのじょ の すがた は きょだいな だいじゃ に かわっていきました。",
    "question": "騙されたと知った清姫は、怒って何に変身しましたか。",
    "answers": ["巨大な(きょだいな)大蛇(だいじゃ)"],
    "wrong_answers": ["空(そら)を飛ぶ(とぶ)美しい(うつくしい)鶴(つる)", "海(うみ)を泳ぐ(およぐ)美しい(うつくしい)亀(かめ)", "力持ちの(ちからもちの)荒法師(あらほうし)の弁慶"],
    "english": "Having finished his training, Anchin broke his promise and fled past Kiyohime's inn. Learning she was deceived, Kiyohime flew into a mad rage and chased him barefoot. Her anger was so fierce that her form transformed into a giant serpent.",
    "japanese": "修行を終えた安珍が約束を破って素通りしたことを知った清姫は、怒り狂って裸足で追跡し、その猛烈な執念によって巨大な大蛇へと姿を変えていきました。",
    "explanation": {
      "en": "Kiyohime transformed into a giant serpent: '彼女の(かのじょの)姿(すがた)は巨大な(きょだいな)大蛇(だいじゃ)に変わって(かわって)いきました'.",
      "ja": "文章の中に「彼女の姿は巨大な大蛇に変わっていきました」とあります。"
    }
  },
  {
    "id": "gr_n4_158",
    "type": "reading",
    "category": "graded_reader",
    "passage": "安珍(あんちん)は必死に(ひっしに)逃げて(にげて)大きな(おおきな)川(かわ)（日高川(ひだかがわ)）に辿り着き(たどりつき)、船(ふね)に乗って(のって)渡りました。大蛇(だいじゃ)になった清姫(きよひめ)は、火(ひ)を吹き(ふき)ながら川(かわ)を泳いで(およいで)渡って(わたって)きました。安珍(あんちん)は道成寺(どうじょうじ)というお寺(おてら)に逃げ込み(にげこみ)ました。",
    "pronunciation": "あんちん は ひっし に にげて おおきな かわ（ひだかがわ）に たどりつき、ふね に のって わたりました。だいじゃ に なった きよひめ は、ひ を ふき ながら かわ を およいで わたって きました。あんちん は どうじょうじ という おてら に にげこみました。",
    "question": "安珍は川を渡って、何というお寺に逃げ込みましたか。",
    "answers": ["道成寺(どうじょうじ)"],
    "wrong_answers": ["阿弥陀寺(あみだじ)", "鞍馬山(くらまやま)", "衣川の館(ころもがわのやかた)"],
    "english": "Anchin fled desperately and reached a wide river (Hidaka River), crossing it by boat. Kiyohime, now a serpent, swam across the river while breathing fire. Anchin fled into a temple called Dojoji.",
    "japanese": "安珍は日高川を船で渡りきって道成寺という寺へ逃げ込みましたが、大蛇の清姫は口から炎を吐き散らしながら川を泳いで渡って追ってきました。",
    "explanation": {
      "en": "Anchin fled into Dojoji: '安珍(あんちん)は道成寺(どうじょうじ)というお寺(おてら)に逃げ込み(にげこみ)ました'.",
      "ja": "文章の中に「安珍は道成寺というお寺に逃げ込みました」とあります。"
    }
  },
  {
    "id": "gr_n4_159",
    "type": "reading",
    "category": "graded_reader",
    "passage": "お寺の(おてらの)僧(そう)たちは慌てて(あわてて)大きな(おおきな)青銅の(せいどうの)鐘(かね)を下ろし(おろし)、その中に(なかに)安珍(あんちん)を隠しました(かくしました)。やがて大蛇(だいじゃ)が現れ(あらわれ)、お寺(おてら)の中を(なかを)捜し回り(さがしまわり)、安珍(あんちん)が隠れて(かくれて)いる鐘(かね)を見つけました。",
    "pronunciation": "おてら の そうたち は あわてて おおきな せいどう の かね を おろし、その なか に あんちん を かくしました。やがて だいじゃ が あらわれ、おてら の なか を ささがしまわり、あんちん が かくれている かね を みつけました。",
    "question": "お寺の僧たちは安珍をどこに隠しましたか。",
    "answers": ["下ろした(おろした)大きな(おおきな)鐘(かね)の中(なか)"],
    "wrong_answers": ["天岩戸(あまのいわと)の洞窟(どうくつ)の隙間", "瓢箪(ひょうたん)の口(くち)の狭い(せまい)中", "琵琶湖(びわこ)の底(そこ)の砂(すな)の中"],
    "english": "The temple monks hurriedly lowered the large bronze bell and hid Anchin inside it. Before long, the serpent appeared, searched all over the temple, and found the bell where Anchin was hidden.",
    "japanese": "道成寺の僧侶たちは慌てて大きな鐘を下ろし、安珍をその内部に隠しましたが、大蛇の清姫はまもなく到着し、鐘を見つけ出しました。",
    "explanation": {
      "en": "They hid Anchin inside the lowered bell: 'そのの中に(なかに)安珍(あんちん)を隠しました(かくしました)'.",
      "ja": "文章の中に「その中に安珍を隠しました」とあります。"
    }
  },
  {
    "id": "gr_n4_160",
    "type": "reading",
    "category": "graded_reader",
    "passage": "大蛇(だいじゃ)は鐘(かね)に何重(なんじゅう)にも巻きつき(まきつき)、尾(お)で鐘(かね)を叩き(たたき)ながら、恐ろしい(おそろしい)口から(くちから)激しい(はげしく)炎(ほのお)を吹き出しました(ふきだしました)。鐘(かね)は真っ赤に(まっかに)熱くなり(あつくなり)、中の安珍(あんちん)は焼き殺されて(やきころされて)しまいました。清姫(きよひめ)もまた悲しみ(かなしみ)ながら川(かわ)へ身を投げて(みをなげて)死に(しに)ました。悲しい(かなしい)愛(あい)の伝説(でんせつ)です。",
    "pronunciation": "だいじゃ は かね に なんじゅう に も まきつき、お で かね を たたき ながら、おそろしい くち から はげしく ほのお を ふきだしました。かね は まっか に あつく なり、なか の あんちん は やきころされて しまいました。きよひめ も また かなしみ ながら かわ へ みをなげて しにました。かなしい あい の でんせつ です。",
    "question": "鐘の中にいた安珍はどうなりましたか。",
    "answers": ["大蛇(だいじゃ)の吐いた(はいた)炎(ほのお)で鐘(かね)ごと焼き殺された(やきころされた)"],
    "wrong_answers": ["鐘(かね)の隙間(すきま)から空(そら)を飛んで(とんで)逃げた", "大蛇(だいじゃ)を十握剣(とつかのつるぎ)で退治(たいじ)した", "お爺さん(おじいさん)になって海辺(うみべ)で暮らした"],
    "english": "The serpent coiled around the bell multiple times, and while striking the bell with her tail, she breathed fierce fire from her terrifying mouth. The bell became red-hot, and Anchin inside was burned to death. Kiyohime also threw herself into the river in sorrow and died. It is a sad legend of love.",
    "japanese": "大蛇は鐘に幾重にも巻きついて尾で叩き、口から猛火を吹き続けたため、鐘は赤熱し、中にいた安珍は生きたまま焼死してしまいました。清姫も川に身を投げました。",
    "explanation": {
      "en": "Anchin was burned to death inside the hot bell: '中の安珍(あんちん)は焼き殺されて(やきころされて)しまいました'.",
      "ja": "文章の中に「中の安珍は焼き殺されてしまいました」とあります。"
    }
  }
];

const story33 = [
  {
    "id": "gr_n4_161",
    "type": "reading",
    "category": "graded_reader",
    "passage": "平安時代(へいあんじだい)、俵藤太(たわらのとうた)（藤原秀郷(ふじわらのひでさと)）という非常に(ひじょうに)強い(つよい)弓(ゆみ)の達人の(たつじんの)武士(ぶし)がいました。ある日(ひ)、彼が滋賀県(しがけん)の瀬田の唐橋(せたのからはし)を渡ろう(わたろう)とすると、橋(はし)の上に(うえに)巨大な(きょだいな)大蛇(だいじゃ)が横たわって(よこたわって)いました。",
    "pronunciation": "へいあんじだい、たわらのとうた（ふじわらのひでさと）という ひじょう に つよい ゆみ の たつじん の ぶし が いました。あるひ、かれ が しがけん の せたのからはし を わたろう とする と、はし の うえ に きょだいな だいじゃ が よこたわっていました。",
    "question": "俵藤太が渡ろうとした瀬田の唐橋の上に、何が横たわっていましたか。",
    "answers": ["巨大な(きょだいな)大蛇(だいじゃ)"],
    "wrong_answers": ["体(からだ)の大きな(おおきな)荒法師(あらほうし)の弁慶", "陸(りく)に住む(すむ)荒く(あらく)賢い(かしこい)猿(さる)の使者", "絶対に(ぜったいに)開けてはならない(あけてはならない)玉手箱"],
    "english": "During the Heian period, there was a warrior named Tawara Toda (Fujiwara no Hidesato) who was an exceptionally strong master of the bow. One day, as he attempted to cross the Seta Karahashi Bridge in Shiga Prefecture, a giant serpent lay across the bridge.",
    "japanese": "平安時代、弓の達人として名高い武士・俵藤太（藤原秀郷）が、琵琶湖から流れ出る川に架かる瀬田の唐橋を渡ろうとしたところ、大きな大蛇が横たわっていました。",
    "explanation": {
      "en": "A giant serpent lay on the bridge: '橋(はし)の上に(うえに)巨大な(きょだいな)大蛇(だいじゃ)が横たわって(よこたわって)いました'.",
      "ja": "文章の中に「橋の上に巨大な大蛇が横たわっていました」とあります。"
    }
  },
  {
    "id": "gr_n4_162",
    "type": "reading",
    "category": "graded_reader",
    "passage": "他の(ほかの)人々(ひとびと)は恐れて(おそれて)逃げました(にげました)が、勇敢な(ゆうかんな)藤太(とうた)は平気で(へいきで)大蛇(だいじゃ)を踏み越えて(ふみこえて)歩いて(あるいて)いきました。すると大蛇(だいじゃ)は美しい(うつくしい)男(おとこ)（龍神(りゅうじん)の化身(けしん)）に変身(へんしん)し、「あなたのような強い(つよい)武士(ぶし)を探して(さがして)いた。お願い(おねがい)を叶えて(かなえて)ほしい」と頼みました。",
    "pronunciation": "ほか の ひとびと は おそれて にげました が、ゆうかんな とうた は へいき で だいじゃ を ふみこえて あるいて いきました。すると だいじゃ は うつくしい おとこ（りゅうじん の けしん）に へんしん し、あなた の ような つよい ぶし を さがしていた。おねがい を かなえて ほしい と たのみました。",
    "question": "藤太が大蛇を平気で踏み越えたとき、大蛇は何に変身しましたか。",
    "answers": ["美しい(うつくしい)男(おとこ)（龍神(りゅうじん)の化身(けしん)）"],
    "wrong_answers": ["三上山(みかみやま)を七巻き(ななまき)する巨大な(きょだいな)大ムカデ", "桜(さくら)の花(はな)のように美しい(うつくしい)木花咲耶姫", "盲目の(もうもくの)琵琶(びわ)の名手(めいしゅ)の芳一"],
    "english": "While other people fled in fear, the brave Toda stepped over the serpent calmly and walked on. Then, the serpent transformed into a handsome man (an incarnation of the Dragon King) and begged, 'I have been searching for a strong warrior like you. Please grant my wish.'",
    "japanese": "怯える民を尻目に、藤太が冷静に大蛇を踏みつけて渡ると、蛇は龍神の化身たる美しい男へと姿を変え、「強い武士を探していた。助けてほしい」と頼みました。",
    "explanation": {
      "en": "The serpent turned into a handsome man: '美しい(うつくしい)男(おとこ)（龍神(りゅうじん)の化身(けしん)）に変身(へんしん)し'.",
      "ja": "文章の中に「大蛇は美しい男（龍神の化身）に変身し」とあります。"
    }
  },
  {
    "id": "gr_n4_163",
    "type": "reading",
    "category": "graded_reader",
    "passage": "龍神(りゅうじん)は「三上山(みかみやま)に住む(すむ)巨大な(きょだいな)大ムカデが、琵琶湖(びわこ)の魚(さかな)や一族(いちぞく)を食べて(たべて)困って(こまって)いる。退治(たいじ)してほしい」と言いました(いいました)。その大ムカデは山(やま)を七巻き(ななまき)半(はん)もするほどの大きさで、体(からだ)が頑丈(がんじょう)でした。",
    "pronunciation": "りゅうじん は みかみやま に すむ きょだいな おおむかで が、びわこ の さかな や いちぞく を たべて こまっている。たいじ して ほしい と いいました。その おおむかで は やま を ななまき はん も する ほど の おおきさ で、からだ が がんじょう でした。",
    "question": "龍神は藤太に何を退治してほしいと頼みましたか。",
    "answers": ["三上山(みかみやま)に住む(すむ)巨大な(きょだいな)大ムカデ"],
    "wrong_answers": ["大江山(おおえやま)の鬼(おに)の酒呑童子", "天照大御神(あまてらすおおみかみ)の弟(おとうと)の須佐之男命", "宿(やど)を通り過ぎて(とおりすぎて)逃げた(にげた)僧(そう)の安珍"],
    "english": "The Dragon King said, 'A giant centipede living on Mount Mikami is eating the fish of Lake Biwa and my clan, troubling us. Please slay it.' That centipede was so huge that it coiled around the mountain seven and a half times, and its body was extremely tough.",
    "japanese": "龍神は、三上山を七巻半するほど巨大な大ムカデが琵琶湖の仲間たちを喰らい荒らしているので退治してほしいと訴えました。",
    "explanation": {
      "en": "The Dragon King requested to slay the giant centipede: '三上山(みかみやま)に住む(すむ)巨大な(きょだいな)大ムカデが...退治(たいじ)してほしい'.",
      "ja": "文章の中に「三上山に住む巨大な大ムカデ...退治してほしい」とあります。"
    }
  },
  {
    "id": "gr_n4_164",
    "type": "reading",
    "category": "graded_reader",
    "passage": "藤太(とうた)は龍神の城(りゅうじんのしろ)で待ち伏せ(まちぶせ)しました。やがて、山(やま)から目(め)を松明(たいまつ)のように光らせた(ひからせた)大ムカデが現れ(あらわれ)ました。藤太(とうた)は強い(つよい)弓(ゆみ)で二本の(にほんの)矢(や)を放ちました(はなちました)が、大ムカデの頑丈な(がんじょうな)皮膚(ひふ)に弾かれて(はじかれて)しまいました。",
    "pronunciation": "とうた は りゅうじん の しろ で まちぶせ しました。やがて、やま から め を たいまつ の ように ひからせた おおむかで が あらわれました。とうた は つよい ゆみ で にほん の や を はなちました が、おおむかで の がんじょうな ひふ に はジかれて しまいました。",
    "question": "藤太が最初に放った二本の矢はどうなりましたか。",
    "answers": ["大ムカデの頑丈な(がんじょうな)皮膚(ひふ)に弾かれた(はじかれて)しまった"],
    "wrong_answers": ["大ムカデに刺さって(ささって)一瞬(いっしゅん)で倒した", "大ムカデが口(くち)でキャッチして食べて(たべて)しまった", "矢(や)が美しい(うつくしい)桜(さくら)の花(はな)に変わって(かわって)消えた"],
    "english": "Toda lay in wait at the Dragon King's castle. Soon, the giant centipede appeared from the mountain, its eyes glowing like torches. Toda shot two arrows from his strong bow, but they were deflected by the centipede's tough skin.",
    "japanese": "藤太が待ち構えていると、二つの目が松明のように赤く光る大ムカデが現れ、放った二射の矢はムカデの頑丈な外皮に弾かれてしまいました。",
    "explanation": {
      "en": "The first two arrows were deflected: '大ムカデの頑丈な(がんじょうな)皮膚(ひふ)に弾かれて(はじかれて)しまいました'.",
      "ja": "文章の中に「大ムカデの頑丈な皮膚に弾かれてしまいました」とあります。"
    }
  },
  {
    "id": "gr_n4_165",
    "type": "reading",
    "category": "graded_reader",
    "passage": "「ムカデは人間の(にんげんの)唾(つば)に弱い(よわい)」と思い出した(おもいだした)藤太(とうた)は、最後(さいご)の三本目の(さんぼんめの)矢(や)の先(さき)に自分の唾(つば)をつけて放ちました(はなちました)。矢(や)は見事(みごと)に大ムカデの眉間(みけん)に刺さり(ささり)、大ムカデは倒れて(たおれて)死にました(しにました)。感謝(かんしゃ)した龍神(りゅうじん)から、いくら使っても(つかっても)無くならない(なくならない)「米俵(こめだわら)」をもらったことから、彼は「俵藤太(たわらのとうた)」と呼ばれる(よばれる)ようになりました。",
    "pronunciation": "むかで は にんげん の つば に よわい と おもいだした とうた は、さいご の さんぼんめ の や の さき に じぶん の つば を つけて はなちました。や は みごと に おおむかで の みけん に ささり、おおむかで は たおれて しにました。かんしゃ した りゅうじん から、いくら つかっても なくならない こめだわら を もらった こと から、かれ は たわらのとうた と よばれる ように なりました。",
    "question": "藤太は大ムカデを倒すため、三本目の矢の先に何をつけましたか。",
    "answers": ["自分の(じぶんの)唾(つば)"],
    "wrong_answers": ["鬼(おに)を眠らせる(ねむらせる)「神便鬼毒酒」", "絶対に(ぜったいに)開けてはならない(あけてはならない)白い煙", "美しい(うつくしい)笛の(ふえの)音(おと)"],
    "english": "Remembering that 'centipedes are weak to human saliva', Toda put his own saliva on the tip of the third and last arrow and shot it. The arrow successfully pierced the centipede between the eyes, and the centipede died. Since the grateful Dragon King gave him a 'rice bale' (Tawara) that never ran out no matter how much was used, he came to be called 'Tawara Toda'.",
    "japanese": "「ムカデは人の唾に弱い」と知っていた藤太は、最後の三の矢に唾を塗って放ち、見事脳天を射抜いて退治し、龍神から尽きない米俵を贈られて「俵藤太」と呼ばれました。",
    "explanation": {
      "en": "He put his saliva on the arrow tip: '最後の三本目の(さんぼんめの)矢(や)の先(さき)に自分の唾(つば)をつけて放ちました(はなちました)'.",
      "ja": "文章の中に「最後の三本目の矢の先に自分の唾をつけて放ちました」とあります。"
    }
  }
];

const story34 = [
  {
    "id": "gr_n4_166",
    "type": "reading",
    "category": "graded_reader",
    "passage": "源頼光(みなもとのよりみつ)が鬼(おに)を退治(たいじ)したあとも、都(みやこ)の羅生門(らしょうもん)には恐ろしい(おそろしい)鬼(おに)（茨木童子(いばらきどうじ)）が住み(すみ)、夜(よる)になると通りかかる(とおりかかる)人々(ひとびと)を襲って(おそって)さらっていました。そこで頼光の四天王(してんのう)の一人(ひとり)、渡辺綱(わたなべのつな)が鬼退治(おにたいじ)に行く(いく)ことになりました。",
    "pronunciation": "みなもとのよりみつ が おに を たいじ した あと も、みやこ の らしょうもん には おそろしい おに いばらきどうじ が すみ、よる に なる と とおりかかる ひとびと を おそって さらっていました。そこで よりみつ の してんのう の ひとり、わたなべのつな が おにたいじ に いく こと に なりました。",
    "question": "都の羅生門で夜な夜な人々を襲っていた鬼を退治しに行った武士は誰ですか。",
    "answers": ["渡辺綱(わたなべのつな)"],
    "wrong_answers": ["俵藤太(たわらのとうた)", "耳(みみ)なし芳一(ほういち)", "浦島太郎(うらしまたろう)"],
    "english": "Even after Minamoto no Yorimitsu defeated the ogre, a terrifying demon (Ibaraki-doji) lived at the Rashomon Gate in the capital, attacking and kidnapping passersby at night. Therefore, Watanabe no Tsuna, one of Yorimitsu's four guardians, was chosen to go and defeat the demon.",
    "japanese": "酒呑童子退治の後も羅生門には鬼の生き残りである茨木童子が居座って人々を脅かしており、頼光四天王の筆頭である渡辺綱が調査に向かいました。",
    "explanation": {
      "en": "Watanabe no Tsuna went to defeat the demon: '頼光の四天王(してんのう)の一人(ひとり)、渡辺綱(わたなべのつな)が鬼退治(おにたいじ)に行く(いく)'.",
      "ja": "文章の中に「頼光の四天王の一人、渡辺綱が鬼退治に行くことになりました」とあります。"
    }
  },
  {
    "id": "gr_n4_167",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある雨の(あめの)夜(よる)、綱(つな)が馬(うま)に乗って(のって)羅生門(らしょうもん)に近づく(ちかづく)と、背後(はいご)から突然(とつぜん)、巨大な(きょだいな)鬼の(おにの)手が伸びて(のびて)きて、彼のかぶとを掴み(つかみ)ました。綱(つな)は驚き(おどろき)ましたが、すばやく名刀(めいとう)「髭切(ひげきり)」を抜いて(ぬいて)鬼の腕(おにのうで)を力いっぱい(ちからいっぱい)切り落としました(きりおとしました)。",
    "pronunciation": "ある あめ の よる、つな が うま に のって らしょうもん に ちかづく と、はいご から とつぜん、きょだいな おに の て が のびて きて、かれ の かぶと を つかみました。つな は おどろきました が、すばやく めいとう ひげきり を ぬいて おに の うで を しからいっぱい きりおとしました。",
    "question": "綱は襲いかかってきた鬼に対し、何を切り落としましたか。",
    "answers": ["鬼の(おにの)巨大な(きょだいな)腕(うde)"],
    "wrong_answers": ["鬼の(おにの)八つの(やつの)頭(あたま)", "鬼の(おにの)頑丈な(がんじょうな)二本の角", "鬼が(おにが)持っていた(もっていた)大きな薙刀"],
    "english": "One rainy night, as Tsuna approached Rashomon on horseback, a giant demon's hand suddenly reached out from behind and grabbed his helmet. Though shocked, Tsuna quickly drew his famous sword 'Higekiri' and cut off the demon's arm with all his might.",
    "japanese": "雨の夜、綱が羅生門に差し掛かると背後から鬼が襲ってきて兜を掴みましたが、綱は名刀「髭切」で鬼の片腕を切り落としました。",
    "explanation": {
      "en": "Tsuna cut off the demon's giant arm: '鬼の腕(おにのうで)を力いっぱい(ちからいっぱい)切り落としました(きりおとしました)'.",
      "ja": "文章の中に「鬼の腕を力いっぱい切り落としました」とあります。"
    }
  },
  {
    "id": "gr_n4_168",
    "type": "reading",
    "category": "graded_reader",
    "passage": "鬼(おに)は「その腕(うて)をいつか取り返しに(とりかえしに)行く(いく)ぞ！」と叫んで(さけんで)空(そら)の黒雲(くろくも)の中(なか)へ逃げて(にげて)いきました。綱(つな)は切り落とした(きりおとした)毛深い(けぶかい)鬼の腕(おにのうで)を持ち帰り(もちかえり)、頑丈な(がんじょうな)箱(はこ)に入れて(いれて)厳重に(げんじゅうに)保管(ほかん)しました。",
    "pronunciation": "おに は その うで を いつか とりかえし に いく ぞ と さけんで そら の くろくも の なか へ にげて いきました。つな は きりおとした けぶかい おに の うで を もちかえり、がんじょうな はこ に いれて げんじゅう に ほかん しました。",
    "question": "切り落とされた鬼は、逃げるときに何と叫びましたか。",
    "answers": ["「その腕(うて)をいつか取り返しに(とりかえしに)行く(いく)ぞ！」"],
    "wrong_answers": ["「この国(くに)を天の神様(てんのかみさま)に譲る(ゆずる)ぞ！」", "「私の(わたしの)両方の(りょうほうの)耳(みみ)をちぎって(ちぎって)持ち帰る(もちかえる)ぞ！」", "「いくら食べても(たべても)無くならない(なくならない)米俵(こめだわら)をくれ！」"],
    "english": "The demon screamed, 'I will come back to take that arm one day!' and fled into the dark clouds in the sky. Tsuna brought back the hairy demon's arm, placed it in a sturdy box, and locked it away securely.",
    "japanese": "鬼は「その腕を必ず取り返しに来るぞ！」と叫んで黒雲の中に消え、綱は持ち帰った鬼の腕を重い箱に厳重に仕舞いました。",
    "explanation": {
      "en": "The demon promised to take back the arm: '「その腕(うて)をいつか取り返しに(とりかえしに)行く(いく)ぞ！」'.",
      "ja": "文章の中に「『その腕をいつか取り返しに行くぞ！』と叫んで」とあります。"
    }
  },
  {
    "id": "gr_n4_169",
    "type": "reading",
    "category": "graded_reader",
    "passage": "数日(すうじつ)後(ご)、お寺(おてら)の和尚(おしょう)から「七日間(なのかかん)は誰(だれ)も家(いえ)に入れてはならない(いれてはならない)」と言われ(いわわれ)て門(もん)を閉じて(とじて)いた綱(つな)の家に(いえに)、彼の伯母(おば)が遠くから訪ねて(たずねて)来ました(きました)。「鬼の(おにの)腕(うて)を一目(ひとめ)見せて(みせて)おくれ」と熱心に(ねっしんに)頼まれ(たのまれ)、綱(つな)は断り(ことわり)きれずに箱(はこ)を開けて(あけて)見せました。",
    "pronunciation": "すうじつご、おてら の おしょう から なのかかん は だれ も いえ に いれてはならない と いわれて もん を とじていた つな の いえ に、かれ の おば が とおく から たずねて きました。おに の うで を ひとめ みせて おくれ と ねっしん に たのまれ、つな は ことわりきれず に はこ を あけて みせました。",
    "question": "誰も家に入れないと決めていた綱の元に、誰が訪ねて来ましたか。",
    "answers": ["綱の(つなの)伯母(おば)（実は(じつは)鬼(おに)）"],
    "wrong_answers": ["美しい(うつくしい)笛の(ふえの)音(おと)を響かせる(ひびかせる)牛若丸", "大蛇(おろち)を退治(たいじ)した十握剣(とつかのつるぎ)を持つ須佐之男", "陸(りく)に住む(すむ)賢い(かしこい)猿(さる)の使者"],
    "english": "A few days later, while Tsuna kept his gates closed as advised by a priest to 'let no one in for seven days', his aunt visited from afar. Earnestly begged, 'Please let me take a look at the demon's arm', Tsuna could not refuse and opened the box to show her.",
    "japanese": "陰陽師の指示で「七日間物忌みをして誰も家に入れない」としていた綱の元へ、彼の伯母が訪ねてきて「鬼の腕を見たい」と熱心に懇願しました。",
    "explanation": {
      "en": "His aunt came to visit: '彼の伯母(おば)が遠くから訪ねて(たずねて)来ました(きました)'.",
      "ja": "文章の中に「彼の伯母が遠くから訪ねて来ました」とあります。"
    }
  },
  {
    "id": "gr_n4_170",
    "type": "reading",
    "category": "graded_reader",
    "passage": "腕(うて)を見た(みた)伯母(おば)は突然(とつぜん)笑い(わらい)声を(ごえを)上げ(あげ)、恐ろしい(おそろしい)鬼の姿(おにのすがた)に戻りました(もどりました)。鬼(おに)は切り落とされた(きりおとされた)自分の腕(うて)を掴む(つかむ)と、屋根(やね)を突き破って(つきやぶって)空(そら)高く(たかく)飛び去って(とびさって)しまいました。綱(つな)は鬼(おに)を逃した(にがした)ことを後悔(こうかい)しましたが、鬼(おに)は二度と(にどと)現れ(あらわれ)なくなりました。",
    "pronunciation": "うで を みた おば は とつぜん わらいごえ を あげ、おそろしい おに の すがた に もどりました。おに は きりおとされた じぶん の うで を つかむ と、やね を つきやぶって そら たかく とびさって しまいました。つな は おに を にがした こと を こうかい しました が、おに は にどと あらわれなくなりました。",
    "question": "腕を見た伯母はどうなりましたか。",
    "answers": ["鬼(おに)の姿(すがた)に戻り(もどり)、腕(うて)を持って(もって)屋根(やね)から飛び去った(とびさった)"],
    "wrong_answers": ["若返って(わかがえって)美しい(うつくしい)木花咲耶姫のようになった", "悲しく(かなしく)なって川(かわ)に身を投げて(みをなげて)死んだ", "お経(おきょう)を体(からだ)に書き写して(かきうつして)消えた"],
    "english": "Upon seeing the arm, the aunt suddenly burst into laughter and returned to her terrifying demon form. Grabbing her severed arm, she crashed through the roof and flew high away. Tsuna regretted letting the demon escape, but the demon never appeared again.",
    "japanese": "伯母は腕を受け取るや否や鬼の正体を表し、腕を掴んで天井を破り、空へ飛び去ってしまいました。しかし、鬼は都に二度と現れませんでした。",
    "explanation": {
      "en": "The aunt turned back into the demon and flew away with the arm: '鬼の姿(おにのすがた)に戻りました...自分の腕(うて)を掴む(つかむ)と、屋根(やね)を突き破って(つきやぶって)空(そら)高く(たかく)飛び去って(とびさって)しまいました'.",
      "ja": "文章の中に「鬼の姿に戻りました。鬼は切り落とされた自分の腕を掴むと、屋根を突き破って空高く飛び去ってしまいました」とあります。"
    }
  }
];

const story35 = [
  {
    "id": "gr_n4_171",
    "type": "reading",
    "category": "graded_reader",
    "passage": "むかし、とても裕福な(ゆうふくな)家(いえ)に、心優しく(こころやさしく)美しい(うつくしい)お姫様(おひめさま)がいました。彼女の(かのじょの)母親(ははおや)は重い(おもい)病気(びょうき)で亡くなる(なくなる)直前(ちょくぜん)、「あなたを守る(まもる)ため」と言って(いって)、娘の(むすめの)頭(あたま)に大きくて(おおきくて)頑丈な(がんじょうな)木製の(もくせいの)鉢(はち)をかぶせました。",
    "pronunciation": "むかし、とても ゆうふくな いえ に、こころやさしく うつくしい おひめさま が いました。かのじょ の ははおや は おもい びょうき で なくなる ちょくぜん、あなた を まもる ため と いって、むすめ の あたま に おおきくて がんじょうな もくせい の はち を かぶせました。",
    "question": "母親は亡くなる直前に、娘の頭に何をかぶせましたか。",
    "answers": ["大きくて(おおきくて)頑丈な(がんじょうな)木製(もくせい)の鉢(はち)"],
    "wrong_answers": ["美しい(うつくしい)鏡(かがみ)が付いた(ついた)かんざし", "絶対に(ぜったいに)開けてはならない(あけてはならない)玉手箱", "魔除けの(まよけの)お経(おきょう)が書かれた(かかれた)白い布"],
    "english": "Long ago, in a very wealthy family, there was a kind-hearted and beautiful princess. Right before passing away from a severe illness, her mother placed a large, sturdy wooden bowl on her daughter's head, saying 'This is to protect you.'",
    "japanese": "昔、裕福な家に生まれた美しい姫がおり、病床 of 母は死の直前、娘を守るためとして頭に大きな木製の鉢をかぶせました。",
    "explanation": {
      "en": "The mother placed a wooden bowl on her head: '娘の(むすめの)頭(あたま)に大きくて(おおきくて)頑丈な(がんじょうな)木製の(もくせいの)鉢(はち)をかぶせました'.",
      "ja": "文章の中に「娘の頭に大きくて頑丈な木製の鉢をかぶせました」とあります。"
    }
  },
  {
    "id": "gr_n4_172",
    "type": "reading",
    "category": "graded_reader",
    "passage": "母親(ははおや)が亡くなった(なくなった)あと、鉢(はち)は頭(あたま)にくっついて(くっついて)どうしても脱げなく(ぬげなく)なってしまいました。やがて新しい(あたらしい)義母(ぎぼ)がやって来ました(きました)が、頭(あたま)に鉢(はち)をかぶった奇妙な(きみょうな)姿(すがた)の娘(むすめ)を嫌い(きらい)、「恥ずかしい(はずかしい)から出ていけ(でていけ)！」と家(いえ)から追い出して(おいだして)しまいました。",
    "pronunciation": "ははおや が なくなった あと、はち は あたま に くっついて どうしても ぬげなくなってしまいました。やがて あたらしい ぎぼ が やってきました が、あたま に はち を かぶった きみょうな すがた の むすめ を きらい、はずかしい から でていけ！ と いえ から おいだして しまいました。",
    "question": "新しい義母は娘をどうしましたか。",
    "answers": ["鉢(はち)をかぶった姿(すがた)を嫌って(きらって)家(いえ)から追い出した(おいだした)"],
    "wrong_answers": ["お経(おきょう)を体(からだ)に書いて(かいて)魔除け(まよけ)をした", "美しい(うつくしい)お祭り(おまつり)を開いて(ひらいて)歓迎(かんげい)した", "親孝行(おやこうこう)な樵(きこり)と結婚(けっこん)させた"],
    "english": "After her mother passed away, the bowl became stuck to her head and could not be taken off by any means. Soon, a new stepmother arrived, but she disliked the daughter with the strange appearance of wearing a bowl, and drove her out of the house, shouting 'You are embarrassing, get out!'",
    "japanese": "母の死後、鉢は頭から外れなくなり、新しく迎えた継母は頭に鉢をかぶる異様な娘を嫌って家から追い出してしまいました。",
    "explanation": {
      "en": "The stepmother drove her out because of the bowl: '鉢(はち)をかぶった奇妙な(きみょうな)姿(すがた)の娘(むすめ)を嫌い...追い出して(おいだして)しまいました'.",
      "ja": "文章の中に「頭に鉢をかぶった奇妙な姿の娘を嫌い...追い出してしまいました」とあります。"
    }
  },
  {
    "id": "gr_n4_173",
    "type": "reading",
    "category": "graded_reader",
    "passage": "「鉢かづき(はちかづき)」と呼ばれる(よばれる)ようになった姫(ひめ)は、冷たい(つめたい)世間(せけん)で泣きながら(なきながら)彷徨いました(さまよいました)。ある川(かわ)で身(み)を投げよう(なげよう)としましたが、鉢(はち)が浮いて(ういて)死ぬ(しぬ)ことができませんでした。やがて、ある優しい(やさしい)貴族の(きぞくの)屋敷(やしき)で、お風呂(おふろ)を沸かす(わかす)仕事(しごと)をもらい、一生懸命(いっしょうけんめい)働きました。",
    "pronunciation": "はちかづき と よばれる ように なった ひめ は、つめたい せけん で なきながら さまよいました。ある かわ で み を なげよう と しました が、はち が ういて しぬ こと が できませんでした。やがて、ある やさしい きぞく の やしき で、おふろ を わかす しごと を もらい、いっしょうけんめい はたらきました。",
    "question": "家を追い出された姫は、優しい貴族の屋敷でどのような仕事をしましたか。",
    "answers": ["お風呂(おふろ)を沸かす(わかす)仕事(しごと)"],
    "wrong_answers": ["琵琶(びわ)を弾いて(ひいて)「平家物語」を歌う仕事", "大ムカデを退治(たいじ)する強い弓を引く仕事", "大蛇(おろち)にお酒(さけ)を飲ませて眠らせる仕事"],
    "english": "The princess, now called 'Hachikazuki' (meaning bowl-wearer), wandered crying in the cold world. She attempted to throw herself into a river, but the bowl floated, and she could not die. Eventually, she was given a job boiling bathwater at a kind nobleman's mansion and worked very hard.",
    "japanese": "鉢かづきと呼ばれた姫は、入水自殺を図るも鉢が浮いて死ねず、やがて親切な貴族の屋敷で湯沸かしの下働きとして懸命に働くようになりました。",
    "explanation": {
      "en": "She got a job boiling bathwater: 'お風呂(おふろ)を沸かす(わかす)仕事(しごと)をもらい'.",
      "ja": "文章の中に「お風呂を沸かす仕事をもらい、一生懸命働きました」とあります。"
    }
  },
  {
    "id": "gr_n4_174",
    "type": "reading",
    "category": "graded_reader",
    "passage": "屋敷の(やしきの)主人(しゅじん)の若い(わかい)四男(よんなん)の若君(わかぎみ)は、鉢(はち)の隙間(すきま)から見える(みえる)姫(ひめ)の美しい(うつくしい)瞳(ひとみ)と彼女の(かのじょの)優しい(やさしい)心(こころ)に惹かれ(ひかれ)、恋に(こいに)落ちました(おちました)。身分(みぶん)の低い(ひくい)下働き(したばたらき)との結婚(けっこん)を親(おや)は反対(はんたい)しましたが、若君(わかぎみ)は姫(ひめ)と結婚(けっこん)することを固く(かたく)決意(けつい)していました。",
    "pronunciation": "やしき の しゅじん の わかい よんなん の わかぎみ は、はち の すきま から みえる ひめ の うつくしい ひとみ と かのじょ の やさしい こころ に ひかれ、こい に おちました。みぶん の ひくい したばたらき との けっこん を おや は はんたい しました が、わかぎみ は ひめ と けっこん する こと を かたく けつい していました。",
    "question": "若君は鉢かづき姫の何に惹かれて恋に落ちましたか。",
    "answers": ["鉢(はち)の隙間(すきま)から見える(みえる)美しい(うつくしい)瞳(ひとみ)と優しい(やさしい)心(こころ)"],
    "wrong_answers": ["いくら食べても(たべても)無くならない(なくならない)米俵", "鬼の(おにの)腕(うて)を切り落とす(きりおとす)強い力", "大蛇(おろち)になって川(かわ)を火を吹きながら(ひをふきながら)渡る姿"],
    "english": "The nobleman's handsome fourth son was drawn to the princess's beautiful eyes visible through a gap in the bowl and her kind heart, falling in love. Although his parents opposed marriage with a low-status servant, the young master was firmly resolved to marry her.",
    "japanese": "屋敷の若君（四男）は、鉢の間から覗く美しい目と優しい気立てに惹かれて恋に落ち、周囲の反対を押し切って結婚を誓いました。",
    "explanation": {
      "en": "He was drawn to her beautiful eyes and kind heart: '鉢(はち)の隙間(すきま)から見える(みえる)美しい(うつくしい)瞳(ひとみ)と彼女の(かのじょの)優しい(やさしい)心(こころ)に惹かれ'.",
      "ja": "文章の中に「鉢の隙間から見える美しい瞳と彼女の優しい心に惹かれ」とあります。"
    }
  },
  {
    "id": "gr_n4_175",
    "type": "reading",
    "category": "graded_reader",
    "passage": "二人が(ふたりが)結婚(けっこん)を決めた(きめた)瞬間(しゅんかん)、不思議な(ふしぎな)ことに姫の(ひめの)頭から(あたまから)鉢(はち)がカタカタと動き(うごき)、大きな(おおきな)音(おと)を立てて(たてて)割れて(われて)脱げました(ぬげました)。鉢(はち)中(なか)からは、ピカピカ光る(ひかる)金銀(きんぎん)や宝石(ほうせき)がたくさん出て(でて)来ました。美しく(うつくしく)なった姫(ひめ)は若君(わかぎみ)と幸せに(しあわせに)暮らしました。母親(ははおや)の愛(あい)が引き起こした(ひきおこした)奇跡(きせき)でした。",
    "pronunciation": "ふたり が けっこん を きめた しゅんかん、ふしぎな こと に ひめ の あたま から はち が かたかた と うごき、おおきな おと を たてて われて ぬげました。はち の なか からは、ぴかぴか ひかる きんぎん や ほうせき が たくさん でてきました。うつくしく なった ひめ は わかぎみ と しあわせ に くらしました。ははおや の あい が ひきおこした きせき でした。",
    "question": "頭の鉢が割れて脱げたとき、中から何が出てきましたか。",
    "answers": ["ピカピカ光る(ひかる)金銀(きんぎん)やたくさんの宝石(ほうせき)"],
    "wrong_answers": ["絶対に(ぜったいに)開けてはならない(あけてはならない)白い煙", "鬼の(おにの)巨大な(きょだいな)毛深い右腕", "強い(つよい)お酒(さけ)が入った(はいった)大きな樽"],
    "english": "The moment they decided to marry, wondrously, the bowl on the princess's head rattled and broke with a loud noise, falling off. From inside the bowl, countless glittering gold, silver, and jewels emerged. The now-beautiful princess lived happily with the young master. It was a miracle brought by her mother's love.",
    "japanese": "二人が正式に婚礼を迎えた瞬間、鉢は音を立てて割れ、中から溢れんばかりの金銀財宝が飛び出し、素顔の美しい姫となって若君と永遠に幸せに暮らしました。",
    "explanation": {
      "en": "Glittering gold, silver, and jewels emerged: '鉢(はち)の中(なか)からは、ピカピカ光る(ひかる)金銀(きんぎん)や宝石(ほうせき)がたくさん出て(でて)来ました'.",
      "ja": "文章の中に「鉢の中からは、ピカピカ光る金銀や宝石がたくさん出て来ました」とあります。"
    }
  }
];

cache.n4['31'] = story31;
cache.n4['32'] = story32;
cache.n4['33'] = story33;
cache.n4['34'] = story34;
cache.n4['35'] = story35;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log("Successfully appended stories 31 to 35 for N4 to cache!");
