import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

const story16 = [
  {
    "id": "gr_n1_76",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『蜘蛛の糸(くものいと)』は、大正時代(たいしょうじだい)に芥川龍之介(あくたがわりゅうのすけ)によって書かれた(かかれた)、極楽と(ごくらくと)地獄の(じごくの)対比を(たいひお)通して(とおして)人間の(にんげんの)エゴイズムと(えごいずむと)救済を(きゅうさいお)描いた(えがいた)不朽の(ふきゅうの)名作(めいさく)である。ある朝(あるあさ)、極楽の(ごくらくの)蓮池の(はすいけの)ふちを(ふちお)歩いて(あるいて)いたお釈迦様は(おしゃかさまは)、池の(いけの)底に(そこに)広がる(ひろがる)地獄の(じごくの)血の池で(ちのいけで)もがいて(もがいて)いる一人の(ひとりの)大泥棒(おおどろぼう)・犍陀多(かんだた)の(の)姿を(すがたお)目にとめられた(めにとめられた)。",
    "pronunciation": "くものいと は、たいしょうじだい に あくたがわりゅうのすけ によって かかれた、ごくらく と じごく の たいひ を とおして にんげん の えごいずむ と きゅうさい を えがいた ふきゅう の めいさく である。",
    "question": "『蜘蛛の糸』の冒頭において、お釈迦様が極楽の蓮池の底に見つけられた、地獄で苦しむ大泥棒の名前は何ですか。",
    "answers": ["「犍陀多(かんだた)」"],
    "wrong_answers": ["『人間失格(にんげんしっかく)』の(の)「大庭葉蔵」", "『舞姫(まいひめ)』の(の)「太太田豊太郎」", "『名人伝(めいじんでん)』の(の)「紀昌」"],
    "english": "'The Spider's Thread' (Kumo no Ito) is an immortal masterpiece written by Ryunosuke Akutagawa during the Taisho period, depicting human egoism and salvation through the contrast between heaven and hell. One morning, the Buddha, strolling by the edge of the lotus pond in heaven, caught sight of Kandata, a notorious robber struggling in the Pool of Blood at the bottom of hell below the pond.",
    "japanese": "芥川龍之介の極めて高名な児童向け短編童話『蜘蛛の糸』。地獄の底で喘ぐ大泥棒・犍陀多が、お釈迦様の慈悲によって極楽から垂らされた蜘蛛の糸に縋るも、利己心から転落する哀史です。",
    "explanation": {
      "en": "The Buddha spotted the notorious robber Kandata in hell: '地獄の(じごくの)血の池で(ちのいけで)もがいて(もがいて)いる一人の(ひとりの)大泥棒(おおどろぼう)・犍陀多(かんだた)...'.",
      "ja": "文章の中に「ある朝、極楽の蓮池のふちを歩いていたお釈迦様は、池の底に広がる地獄の血の池でもがいている一人の大泥棒・犍陀多の姿を目にとめられた」とあります。"
    }
  },
  {
    "id": "gr_n1_77",
    "type": "reading",
    "category": "graded_reader",
    "passage": "犍陀多(かんだた)は、かつて多くの(おおくの)悪事を(あくじお)働いた(はたらいた)冷酷な(れいこくな)悪党(あくとう)だったが、一生のうちに(いっしょうのうちに)ただ一つ(ひとつ)の善行を(ぜんこうお)行っていた(おこなっていた)。それは(それは)、森を(もりお)歩いて(あるいて)いたときに(ときに)、踏み殺しそうになった(ふみころしそうになった)一匹の(いっぴきの)小さな(ちいさな)「蜘蛛(くも)」を(を)「これも(これも)命ある(いのちある)ものだ」と憐れんで(あわれんで)、踏まずに(ふまずに)命を(いのちお)助けて(たすけて)あげたことだった。お釈迦様は(おしゃかさまは)、この善行を(ぜんこうお)思い出され(おもいだされ)、彼を(かれお)地獄から(じごくから)救い出して(すくいだして)やろうと(やろうと)お考えになった(おかんがえになった)のだった。",
    "pronunciation": "かんだた は、かつて おおく の あくじ を はたらいた れいこくな あくとう だった が、いっしょう の うち に ただ ひとつ の ぜんこう を おこなっていた。それは、もり を あるいていた とき に、ふみころしそうになった いっぴき の ちいさな くも を...",
    "question": "冷酷な悪党である犍陀多が、一生のうちにただ一つだけ行った美しい善行とは何でしたか。",
    "answers": ["踏み殺しそうになった一匹の小さな「蜘蛛(くも)」の命を助けたこと"],
    "wrong_answers": ["『羅生門(らしょうもん)』の(の)ように「死体の髪を抜く老婆から衣服を剥ぎ取って、貧しい子供たちに分け与えたこと」", "『夜叉ヶ池(やしゃがいけ)』の(の)ように「大旱魃に苦しむ村のために、一日に三度の鐘を鳴らし続ける契約を一生守り抜いたこと」", "『名人伝(めいじんでん)』の(の)ように「九年間の激しい修行の末に、弓矢を持たずに空を飛ぶ鳥を射落としたこと」"],
    "english": "Kandata was a ruthless villain who had committed many evils, but he had performed just one good deed in his lifetime. It was that when he walked through a forest, he spared the life of a tiny spider he was about to step on, pitying it, 'This too is a living thing.' Recalling this good deed, the Buddha thought to rescue him from hell.",
    "japanese": "極悪非道の犍陀多ですが、過去に一度だけ、足元の小さなクモの命を助けるというささやかな善行を働いていました。お釈迦様はその慈悲の心に応えようとされます。",
    "explanation": {
      "en": "Kandata's sole good deed was sparing a tiny spider's life: '踏み殺しそうになった(ふみころしそうになった)一匹の(いっぴきの)小さな(ちいさな)「蜘蛛(くも)」を...命を(いのちお)助けて(たすけて)あげたことだった...'.",
      "ja": "文章の中に「それは、森を歩いていたときに、踏み殺しそうになった一匹の小さな『蜘蛛』を『これも命あるものだ』と憐れんで、踏まずに命を助けてあげたことだった」とあります。"
    }
  },
  {
    "id": "gr_n1_78",
    "type": "reading",
    "category": "graded_reader",
    "passage": "お釈迦様は(おしゃかさまは)、極楽の(ごくらくの)美しい(うつくしい)蜘蛛の(くもの)糸を(いとお)手に(てに)取り(とり)、それを(それを)蓮池の(はすいけの)底に(そこに)向けて(むけて)静かに(しずかに)垂らされた(たらされた)。蜘蛛の(くもの)糸は(いとは)、暗い(くらい)地獄の(じごくの)天井を(てんじょうお)突き抜けて(つきぬけて)、血の池で(ちのいけで)もがく(もがく)犍陀多の(かんだたの)頭上へ(ずじょうへ)とまっすぐに(まっすぐに)降りていった(おりていった)。ふと見上げた(みあげた)犍陀多は(かんだたは)、暗闇の(くらやみの)なかに(なかに)一筋の(ひとすじの)銀色の(ぎんいろの)糸が(いとが)輝いて(かがやいて)いるのを見つけ(みつけ)、「これで(これで)地獄から(じごくから)脱出できる(だっしゅできる)！」と狂喜して(きょうきして)糸に(いとに)しがみつき(しがみつき)、必死に(ひっしに)登り始めた(のぼりはじめた)。",
    "pronunciation": "おしゃかさま は、ごくらく の うつくしい くも の いと を て に とり、それを はすいけ の そこ に むけて しずかに たらされた。くも の いと は、くらい じごく の てんじょう を つきぬけて...",
    "question": "お釈迦様が垂らした蜘蛛の糸を見つけた犍陀多は、どのような行動をとり始めましたか。",
    "answers": ["地獄から脱出できると狂喜して糸にしがみつき、必死に登り始めた"],
    "wrong_answers": ["『羅生門(らしょうもん)』の(の)ように「糸が邪魔だと怒り狂い、お釈迦様に向かって死体の衣服を投げつけた」", "『歌行燈(うたあんどん)』の(の)ように「糸の美しい揺れに合わせて、三味線を引きながら夜通し謡を歌い続けた」", "『山月記(さんげつき)』の(の)ように「自分は虎になってしまったから、この糸を噛みちぎって月に咆哮しようと決意した」"],
    "english": "Taking the beautiful spider's thread of heaven in hand, the Buddha gently lowered it toward the bottom of the lotus pond. The spider's thread pierced the ceiling of dark hell, descending straight above the head of Kandata struggling in the Pool of Blood. Looking up, Kandata found a single silver thread shining in the darkness, and overjoyed, 'I can escape hell with this!' clung to the thread and began climbing desperately.",
    "japanese": "お釈迦様は極楽の蜘蛛の糸を地獄へと垂らします。血の池で喘ぐ犍陀多は、頭上に降りてきた一筋の銀糸を発見し、天国への脱出をかけて必死に登り始めます。",
    "explanation": {
      "en": "Kandata clung to the silver thread and climbed to escape hell: '銀色の(ぎんいろの)糸が(いとが)輝いて(かがやいて)いるのを見つけ(みつけ)...糸に(いとに)しがみつき(しがみつき)、必死に(ひっしに)登り始めた(のぼりはじめた)'.",
      "ja": "文章の中に「ふと見上げた犍陀多は、暗闇のなかに一筋の銀色の糸が輝いているのを見つけ、『これで地獄から脱出できる！』と狂喜して糸にしがみつき、必死に登り始めた」とあります。"
    }
  },
  {
    "id": "gr_n1_79",
    "type": "reading",
    "category": "graded_reader",
    "passage": "極限の(きょくげんの)疲労の(ひろうの)なかで、途中で(とちゅうで)一休みした(ひとやすみした)犍陀多(かんだた)は、ふと下を(したお)見下ろした(みおろした)。すると(すると)、自分の(じぶんの)下から(したから)何百何千の(なんびゃくなんぜんの)地獄の(じごくの)罪人たちが(つみびとたちが)、この細い(ほそい)蜘蛛の(くもの)糸に(いとに)しがみついて(しがみついて)、蟻の行列のように(ありのぎょうれつのように)登って(のぼって)くるのが見えた(みえた)。「この細い(ほそい)糸が(いとが)、こんなに(こんなに)多くの(おおくの)人間の(にんげんの)重さに(おもさに)耐えられる(たえられる)わけがない、切れてしまう(きれてしまう)！」と、犍陀多(かんだた)は激しい(はげしい)恐怖に(きょうふに)襲われた(おそわれた)のだった。",
    "pronunciation": "きょくげん の ひろう の なか で、とちゅう で ひとやすみ した かんだた は、ふと した を みおろした。すると、じぶん の した から なんびゃくなんぜん の じごく の つみびとたちが...",
    "question": "途中で下を見下ろした犍陀多が目撃した、彼を激しい恐怖に陥れた光景は何でしたか。",
    "answers": ["何百何千もの地獄の罪人(つみびと)たちが、細い糸にしがみついて登ってくる光景"],
    "wrong_answers": ["『走れメロス(はしれめろす)』の(の)ように「川の氾濫で流された橋の下から、無数の山賊たちがメロスを襲おうと登ってくる光景」", "『高野聖(こうやひじり)』の(の)ように「飛騨の山奥の女女主人の庭で、男たちが変えられた無数の馬や豚が群がっている光景」", "『機械(きかい)』の(の)ように「メッキ工場のなかで、硫酸や猛毒の青酸カリの煙が煙突から大量に立ち上ってくる光景」"],
    "english": "Midway, resting from extreme exhaustion, Kandata happened to look down. There, he saw hundreds and thousands of sinners of hell clinging to this slender spider's thread, climbing up like a column of ants below him. 'There is no way this thin thread can bear the weight of so many people, it will snap!' Kandata was seized by a fierce terror.",
    "japanese": "休息の最中、下を見下ろした犍陀多は、無数の罪人たちが一本の細い糸に群がって蟻の行列のように登ってくるのを見て、「糸が切れる」と恐怖します。",
    "explanation": {
      "en": "Kandata panicked seeing thousands of sinners climbing up the single thin thread: '自分の(じぶんの)下から(したから)何百何千の(なんびゃくなんぜんの)地獄の(じごくの)罪人たちが(つみびとたちが)、この細い(ほそい)蜘蛛の(くもの)糸に(いとに)しがみついて(しがみついて)...'.",
      "ja": "文章の中に「すると、自分の下から何百何千の地獄の罪人たちが、この細い蜘蛛の糸にしがみついて、蟻の行列のように登ってくるのが見えた」とあります。"
    }
  },
  {
    "id": "gr_n1_80",
    "type": "reading",
    "category": "graded_reader",
    "passage": "利己心に(りこしんに)駆られた(かられた)犍陀多は(かんだたは)、「こら、罪人ども(つみびとども)！ この蜘蛛の(くもの)糸は(いとは)俺の(おれの)ものだ！ 降りろ(おりろ)！」と激しく(はげしく)怒鳴り散らした(どなりちらした)。その言葉が(ことばが)終わるか(おわるか)終わらないかの(おわらないかの)うちに(うちに)、糸は(いとは)犍陀多の(かんだたの)手の上で(てのうえで)プツリと(ぷつりと)切れ(きれ)、彼は(かれは)再び(ふたび)地獄の(じごくの)暗闇へと(くらやみへと)真っ逆さまに(まっさかさまに)落ちていった(おちていった)。自分だけの(じぶんだけの)救済を(きゅうさいお)求めた(もとめた)エゴイズムが(えごいずむが)破滅を(はめつお)もたらした(もたらした)瞬間だった。極楽の(ごくらくの)蓮は(はすは)ただ静かに(しずかに)香り(かおり)続けるという、無情で(むじょうで)美しい(うつくしい)ラストは(らすとは)、今なお高い(たかい)評価を(ひょうかお)受け続けている(うけつづけている)。",
    "pronunciation": "りこしん に かられた かんだた は、こら つみびとども この くも の いと は おれ の もの だ おりろ と はげしく どなりちらした。その ことば が おわるか おわらないか の うちに、いと は かんだた の てのうえ で...",
    "question": "『蜘蛛の糸』の悲劇的な結末において、犍陀多が叫んだ利己的な言葉と、その直後に起きた出来事は何ですか。",
    "answers": ["「この糸は俺のものだ！」と叫び、その瞬間に糸が切れて地獄の底へと真っ逆さまに落ちた"],
    "wrong_answers": ["「一切は過ぎていきます！」と叫び、その瞬間にお釈迦様が微笑みながら極楽の門を閉めた", "「女なんぞに生まれはしませんよ！」と叫び、その瞬間にお袖の三味線の糸がプツリと切れた", "「風立ちぬ、いざ生きめやも！」と叫び、その瞬間に白樺林が木っ端微塵に吹き飛んだ"],
    "english": "Driven by selfishness, Kandata shouted fiercely: 'Hey, you sinners! This spider's thread is mine! Get off!' Before those words even finished, the thread snapped with a click right above Kandata's hands, and he fell headfirst back into the darkness of hell. It was the moment his egoism, seeking salvation only for himself, brought destruction. The heartless yet beautiful ending, where the lotus flowers in heaven simply continue to smell sweet, remains highly acclaimed.",
    "japanese": "「こら、この蜘蛛の糸は己（おれ）のものだぞ」と利己的な喚き声をあげた瞬間、糸は切断され、彼は血の池へ逆戻りします。極楽の蓮池は何事もなかったように香る、仏教的諦観の美学を示す傑作です。",
    "explanation": {
      "en": "His selfishness caused the thread to snap, sending him back to hell: '「こら、罪人ども(つみびとども)！ この蜘蛛の(くもの)糸は(いとは)俺の(おれの)ものだ！ 降りろ(おりろ)！」...糸は(いとは)犍陀多の(かんだたの)手の上で(てのうえで)プツリと(ぷつりと)切れ(きれ)...'.",
      "ja": "文章の中に「利己心に駆られた犍陀多は、『こら、罪人ども！ この蜘蛛の糸は俺のものだ！ 降りろ！』と激しく怒鳴り散らした。その言葉が終わるか終わらないかのうちに、糸は犍陀多の手の上でプツリと切れ、彼は再び地獄の暗闇へと真っ逆さまに落ちていった」とあります。"
    }
  }
];

const story17 = [
  {
    "id": "gr_n1_81",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『こころ(kokoro)』は、大正時代(たいしょうじだい)に夏目漱石(なつめそうせき)によって書かれた(かかれた)、人間の(にんげんの)エゴイズムと(えごいずむと)倫理的(りんりてき)罪悪感(ざいあくかん)、そして(および)近代の(きんだいの)孤独を(こどくお)解剖(かいぼう)した日本近代文学(にほんきんだいぶんがく)最高峰の(さいこうほうの)絶対的傑作である(ぜったいてきけっさくである)。物語は(ものは)「私(わたし)」が鎌倉の(かまくらの)海岸で(かいがんで)、どこか(どこか)世間を(せけんお)避けて(さけて)孤独に(こどくに)生きる(いきる)不思議な(ふしぎな)知識人(ちしきじん)の男性・「先生(せんせい)」に出会う(であう)ところから始まる(はじまる)。",
    "pronunciation": "こころ は、たいしょうじだい に なつめそうせき によって かかれた、にんげん の えごいずむ と りんりてき ざいあくかん、および きんだい の こどく を かいぼう した にほんきんだいぶんがく さいこうほう の ぜったいてき けっさく である。",
    "question": "『こころ』の冒頭において、「私」はどのような場所で、謎めいた知識人である「先生」に出会いましたか。",
    "answers": ["鎌倉(かまくら)の海岸(かいがん)"],
    "wrong_answers": ["城崎温泉(きのさきおんせん)の小川", "飛騨の(ひだの)険しい山奥の渓谷", "吉原(よしわら)の遊廓の門の近く"],
    "english": "'Kokoro' is the absolute masterpiece of modern Japanese literature written by Natsume Soseki in the Taisho period, dissecting human egoism, ethical guilt, and modern loneliness. The story begins when 'I' encounters a mysterious intellectual called 'Sensei' (Teacher) on the beach of Kamakura, who lived in isolation, avoiding society.",
    "japanese": "夏目漱石の後期三部作の終結点にして、日本近代文学史上最も読まれている大傑作『こころ』。前半は「先生」を慕う学生の視点から描かれ、後半は先生の衝撃的な自伝遺書が明かされます。",
    "explanation": {
      "en": "The narrator met 'Sensei' on the beach of Kamakura: '「私(わたし)」が鎌倉の(かまくらの)海岸で(かいがんで)...「先生(せんせい)」に出会う(であう)...'.",
      "ja": "文章の中に「物語は『私』が鎌倉の海岸で、どこか世間を避けて孤独に生きる不思議な知識人の男性・『先生』に出会うところから始まる」とあります。"
    }
  },
  {
    "id": "gr_n1_82",
    "type": "reading",
    "category": "graded_reader",
    "passage": "三部構成の(さんぶこうせいの)最終章である(さいしゅうしょうである)「先生の遺書(せんせいのいしょ)」において、先生の(せんせいの)過去の(かこの)恐ろしい(おそろしい)秘密が(ひみつが)明かされる(あかされる)。学生時代(がくせいじだい)、先生は(せんせいは)下宿先の(げしゅくさきの)未亡人の(みぼうじんの)娘(むすめ)・お嬢さん(おじょうさん)に深く(ふかく)恋を(こいお)していた。しかし、同じ(おなじ)下宿に(げしゅくに)連れてきた(つれてきた)無二の(むにの)親友であり(しんゆうであり)、頑なな(かたくなな)求道者である(きゅうどうしゃである)「K(けー)」もまた、お嬢さんを(おじょうさんお)愛して(あいして)いることを先生に(せんせいに)告白する(こくはくする)のだった。",
    "pronunciation": "さんぶ こうせい の さいしゅうしょう である せんせい の いしょ において、せんせい の かこ の おそろしい ひみつ が あかされる。がくせいじだい、せんせい は げしゅくさき の みぼうじん の むすめ おじょうさん に...",
    "question": "先生の遺書によって明かされた、先生と親友のK、そしてお嬢さんの間の関係とは何でしたか。",
    "answers": ["先生と親友の(しんゆうの)Kが、同じ下宿先の「お嬢さん(おじょうさん)」を愛し合って(あいあって)いた関係"],
    "wrong_answers": ["『細雪(ささめゆき)』の(の)ように「お嬢さんのお見合いが何度も破談になり、三人で京都へお花見に行った関係」", "『舞姫(まいひめ)』の(の)ように「エリスをベルリンのサナトリウムに残して、三人で新天地へ開拓へ旅立った関係」", "『金色夜叉(こんじきやしゃ)』の(の)ように「お嬢さんがダイヤモンドの指輪に目が眩んで、三人で高利貸しを始めた関係」"],
    "english": "In the final section of the three-part structure, 'Sensei's Testament,' the terrifying secret of Sensei's past is revealed. During his student days, Sensei was deeply in love with 'Ojosan' (the young lady), the daughter of the widow at his boarding house. However, his dearest friend and stubborn seeker of truth, 'K,' whom Sensei brought to board in the same house, also confessed to Sensei that he loved Ojosan.",
    "japanese": "「先生と遺書」の章において、学生時代の先生が、同居していた親友・Kから「お嬢さん」への恋心を打ち明けられた過去が語られます。",
    "explanation": {
      "en": "Both Sensei and his friend K loved the same woman, Ojosan: '未亡人の(みぼうじんの)娘(むすめ)・お嬢さん(おじょうさん)に深く(ふかく)恋を(こいお)...「K(けー)」もまた、お嬢さんを(おじょうさんお)愛して(あいして)いることを先生に(せんせいに)告白(こくはく)...'.",
      "ja": "文章の中に「学生時代、先生は下宿先の未亡人の娘・お嬢さんに深く恋をしていた。しかし、同じ下宿に連れてきた無二の親友であり、頑なな求道者である『K』もまた、お嬢さんを愛していることを先生に告白するのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_83",
    "type": "reading",
    "category": "graded_reader",
    "passage": "Kの(けーの)告白に(こくはくに)焦った(あせった)先生は(せんせいは)、彼を(かれお)裏切る(うらぎる)道を選択した(せんたくした)。かつてKが(けーが)「精神的に(せいしんてきに)向上心のないものは(こうじょうしんのないものは)馬鹿だ(ばかだ)」と語った(かたった)言葉を(ことばお)逆手に取り(さかてにとり)、「お嬢さん(おじょうさん)への愛(あい)は精神的(せいしんてき)向上心と(こうじょうしんと)矛盾(むじゅん)する」と冷酷に(れいこくに)Kを(けーお)非難(ひなん)した。そしてKが(けーが)悩んでいる(なやんでいる)隙に(すきに)、先生は(せんせいは)未亡人に(みぼうじんに)対して(たいして)お嬢さんとの(おじょうさんとの)結婚の(けっこんの)許しを(ゆるしお)直接(ちょくせつ)願い出て(ねがいでて)、裏で(うらで)婚約(こんやく)を成立(せいりつ)させてしまうのだった。",
    "pronunciation": "けー の こくはく に あせった せんせい は、かれ を うらぎる みち を せんたくした。かつて けー が せいしんてき に こうじょうしん の ない もの は ばか だ と かたった ことば を さかて に とり...",
    "question": "親友のKを出し抜こうとした先生が、Kの過去のセリフを逆手にとって放った、Kを深く追い詰めた冷酷な言葉は何ですか。",
    "answers": ["「精神的(せいしんてき)に向上心(こうじょうしん)のないものは馬鹿(ばか)だ」という言葉"],
    "wrong_answers": ["「ああ、つらい、つらい。もう女(おんな)なんぞに生まれは(うまれは)しませんよ」という言葉", "「風立ちぬ(かぜたちぬ)、いざ生きめやも(いきめやも)、さあ生きよう！」という言葉", "「来年(らいねん)の今月今夜の月を私の涙(なみだ)で曇らせてみせる！」という言葉"],
    "english": "Panicked by K's confession, Sensei chose the path of betraying him. Taking advantage of K's own past words, 'One who has no spiritual desire for improvement is a fool,' Sensei coldly criticized K, asserting that his love for Ojosan contradicted his spiritual path. Then, while K was agonizing, Sensei directly requested the widow's permission to marry Ojosan, establishing their engagement behind K's back.",
    "japanese": "焦った先生は、Kのかつてのストイックな信条「精神的に向上心のないものは馬鹿だ」を逆手にとってKの恋心を論破し、その裏で抜け駆けしてお嬢さんとの婚約を取り付けます。",
    "explanation": {
      "en": "Sensei used K's own words against him to block his love: 'かつてKが(けーが)「精神的に(せいしんてきに)向上心のないものは(こうじょうしんのないものは)馬鹿だ(ばかだ)」と語った(かたった)言葉を(ことばお)逆手に取り(さかてにとり)...'.",
      "ja": "文章の中に「かつてKが『精神的に向上心のないものは馬鹿だ』と語った言葉を逆手に取り、『お嬢さんへの愛は精神的向上心と矛盾する』と冷酷にKを非難した」とあります。"
    }
  },
  {
    "id": "gr_n1_84",
    "type": "reading",
    "category": "graded_reader",
    "passage": "先生と(せんせいと)お嬢さんの(おじょうさんの)婚約を(こんやくお)知った(しった)Kは(けーは)、恨み言を(うらみごとお)一切(いっさい)言わずに(いわずに)、「覚悟(かくご)はあるか(あるか)といった(いった)かつての(かつての)言葉が(ことばが)思い出される(おもいだされる)」と静かに(しずかに)告げた(つげた)。そしてその翌々日の(よくよくじつの)夜(よる)、Kは(けーは)自室で(じしつで)頸動脈を(けいどうみゃくお)剃刀で(かみそりで)切り(きり)、凄惨な(せいさんな)自殺を(じさつお)遂げる(とげる)のだった。信頼していた(しんらいしていた)親友の(しんゆうの)裏切り(うらぎり)に絶望し(ぜつぼうし)、「覚悟(かくご)を持って(もって)死を(しお)選択した(せんたくした)」Kの(けーの)死体(したい)を見た(みた)先生は(せんせいは)、激しい(はげしい)罪悪感に(ざいあくかんに)全身を(ぜんしんお)貫かれる(つらぬかれる)のだった。",
    "pronunciation": "せんせい と おじょうさん の こんやく を しった けー は、うらみごと を いっさい いわずに、かくご は あるか と いった かつて の ことば が おもいだされる と しずかに つげた。",
    "question": "先生の裏切りを知ったKは、一切の恨み言を言わずに自室でどのような最期を遂げましたか。",
    "answers": ["剃刀(かみそり)で頸動脈を切り、凄惨(せいさん)な自殺を遂げた"],
    "wrong_answers": ["『山月記(さんげつき)』の(の)ように「巨大な虎に変身し、月に咆哮しながら闇の山奥へ消え去った」", "『蜘蛛の糸(くものいと)』の(の)ように「お釈迦様の蜘蛛の糸にしがみついて登ろうとしたが、途中で切れて血の池へ落ちた」", "『不如帰(ほととぎす)』の(の)ように「結核が悪化し、お墓の前で武男の名前を叫びながら息を引き取った」"],
    "english": "Learning of the engagement between Sensei and Ojosan, K without uttering a single complaint, quietly said, 'I remember my past words, asking if you have resolve.' Two nights later, K committed a gruesome suicide in his room, cutting his carotid artery with a razor. Despairing at the betrayal of his trusted best friend, and having chosen death with 'resolve,' Sensei was pierced by intense guilt upon seeing K's corpse.",
    "japanese": "抜け駆けを知ったKは、静かに「覚悟」を呟いた二日後、自室で剃刀を用いて凄惨に自決します。裏切られた親友の静かな自殺は、先生の魂に一生消えない地獄の烙印を押しました。",
    "explanation": {
      "en": "K committed a painful suicide with a razor without blaming Sensei: 'Kは(けーは)自室で(じしつで)頸動脈を(けいどうみゃくお)剃刀で(かみそりで)切り(きり)、凄惨な(せいさんな)自殺(じさつ)を遂げる(とげる)...'.",
      "ja": "文章の中に「Kは自室で頸動脈を剃刀で切り、凄惨な自殺を遂げるのだった。信頼していた親友の裏切りに絶望し、『覚悟を持って死を選択した』Kの死体を見た先生は、激しい罪悪感に全身を貫かれるのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_85",
    "type": "reading",
    "category": "graded_reader",
    "passage": "Kの(けーの)死後(しご)、先生はお嬢さんと(おじょうさんと)結婚(けっこん)したものの、お嬢さんの(おじょうさんの)無垢な(むくな)信頼の(しんらいの)前に(まえに)立つ(たつ)たびに(たびに)、Kへの(けーへの)罪悪感に(ざいあくかんに)苦しみ(くるしみ)続けた。彼は(かれは)「自分は(じぶんは)人間を(にんげんお)裏切った(うらぎった)悪党(あくとう)だ」と自責し(じせきし)、一生(いっしょう)労働も(ろうどうも)せず孤独に(こどくに)生きる(いきる)。そして(および)明治天皇の(めいじてんのうの)崩壊と(ほうかいと)乃木将軍の(のぎしょうぐんの)殉死を(じゅんしお)きっかけに、先生もまた(せんせいもまた)「明治の(めいじの)精神(せいしん)に(に)殉じる(じゅんじる)」と決意(けつい)し、「私(わたし)」に自伝(じでん)の(の)遺書を(いしょお)残して(のこして)自殺する(じさつする)のだった。極限の(きょくげんの)こころの(こころの)闇を(やみお)描く(えがく)最高傑作である。",
    "pronunciation": "けー の しご、せんせい は おじょうさん と けっこん したものの、おじょうさん の むくな しんらい の まえ に たつ たびに、けー へ の ざいあくかん に くるしみつづけた。",
    "question": "『こころ』の衝撃的な結末において、一生罪悪感に苦しんだ先生は、乃木将軍の殉死を機にどのような決意をして最期を遂げましたか。",
    "answers": ["「明治の精神(せいしん)に殉じる(じゅんじる)」と決意し、自伝の遺書を(いしょお)残して自殺(じさつ)した"],
    "wrong_answers": ["『人間失格(にんげんしっかく)』の(の)ように「一切は過ぎていきますと達観し、東北の鄙びた温泉地の廃屋で静かに老衰死した」", "『破戒(はかい)』の(の)ように「自分が被差別部落出身であることを暴露し、お嬢さんと共にテキサスへと開拓に旅立った」", "『走れメロス(はしれめろす)』の(の)ように「ギリシャの王とセリヌンティウスとの約束を果たし、改心した王の仲間として生きる決意をした」"],
    "english": "After K's death, although Sensei married Ojosan, whenever he stood before her innocent trust, he continued to suffer from guilt toward K. Accusing himself of betraying humanity, he lived without work in loneliness for life. Prompted by the Emperor Meiji's demise and General Nogi's suicide, Sensei also resolved to 'die in the spirit of Meiji,' leaving his autobiographical testament for 'I' before committing suicide. A supreme masterpiece depicting the extreme darkness of the heart.",
    "japanese": "お嬢さんと結婚後も罪悪感の地獄で苦しんだ先生は、明治の終焉（乃木希典の殉死）を機に、自らの命を絶ち、そのすべてを遺書として託す悲劇的完結です。",
    "explanation": {
      "en": "Sensei resolved to die in the spirit of Meiji and committed suicide, leaving his testament: '「明治の(めいじの)精神(せいしん)に(に)殉じる(じゅんじる)」と決意(けつい)し、「私(わたし)」に自伝(じでん)の(の)遺書を(いしょお)残して(のこして)自殺する(じさつする)のだった...'.",
      "ja": "文章の中に「明治天皇の崩壊と乃木将軍の殉死をきっかけに、先生もまた『明治の精神に殉じる』と決意し、『私』に自伝の遺書を残して自殺するのだった」とあります。"
    }
  }
];

const story18 = [
  {
    "id": "gr_n1_86",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『暗夜行路(あんやこうろ)』は、大正から(たいしょうから)昭和初期(しょうわしょき)にかけて志賀直哉(しがなおや)によって書かれた(かかれた)、日本近代文学の(にほんきんだいぶんがくの)「私小説(ししょうせつ)」の(の)最高峰の(さいこうほうの)大作(たいさく)である。主人公の(しゅじんこうの)時任謙作(ときとうけんさく)は、自分が(じぶんが)「実の(じつの)母親(ははおや)と、祖父との(そふとの)不倫の(ふりんの)関係によって(によって)生まれた(うまれた)子供(こども)」であるという過酷な(かこくな)出生の(しゅっしょうの)秘密を(ひみつお)知り(しり)、激しい(はげしい)精神的(せいしんてき)苦悩と(くのうと)人間不信を(にんげんふしんお)抱え(かかえ)ていた。",
    "pronunciation": "あんやこうろ は、たいしょう から しょうわしょき に かけて しがなおや によって かかれた、にほんきんだいぶんがく の ししょうせつ の さいこうほう の たいさく である。しゅじんこう の ときとうけんさく は...",
    "question": "『暗夜行路』の主人公・時任謙作は、どのような過酷な出生の秘密を知って苦悩していましたか。",
    "answers": ["自分が「実の(じつの)母親と祖父との不倫(ふりん)の関係で生まれた子供」であるという秘密"],
    "wrong_answers": ["自分が「被差別部落出身であることを隠すために、父親から厳しい戒めを与えられた子供」であるという秘密", "自分が「能楽の名門の跡取りでありながら、他人の下手な謡を批判して義父から勘当された子供」であるという秘密", "自分が「心中事件の生き残りであり、人間にすら値しないと自己嫌悪する大庭葉蔵の子供」であるという秘密"],
    "english": "'A Dark Night's Passing' (Anya Koro) is a monumental masterpiece of Japanese 'I-novels' written by Naoya Shiga from the Taisho to the early Showa period. The protagonist, Kensaku Tokito, discovered the harsh secret of his birth—that he was 'a child born of an illicit relationship between his biological mother and his grandfather'—harboring intense spiritual suffering and distrust toward humans.",
    "japanese": "志賀直哉が生涯で唯一遺した長編にして日本私小説の記念碑『暗夜行路』。忌まわしい出生の秘密（祖父と母の不倫の子）を持つ時任謙作が、精神の地獄から自己救済へ至る長い旅路を描きます。",
    "explanation": {
      "en": "Kensaku suffered knowing he was the child of his mother and grandfather's illicit affair: '自分が(じぶんが)「実の(じつの)母親(ははおや)と、祖父との(そふとの)不倫の(ふりんの)関係によって(によって)生まれた(うまれた)子供(こども)」であるという過酷な(かこくな)出生の(しゅっしょうの)秘密(ひみつ)...'.",
      "ja": "文章の中に「主人公の時任謙作は、自分が『実の母親と、祖父との不倫の関係によって生まれた子供』であるという過酷な出生の秘密を知り、激しい精神的苦悩と人間不信を抱えていた」とあります。"
    }
  },
  {
    "id": "gr_n1_87",
    "type": "reading",
    "category": "graded_reader",
    "passage": "謙作は(けんさくは)心の(こころの)傷を(きずお)癒す(いやす)ために、京都や(きょうとや)尾道などの(おのみちなどの)美しい(うつくしい)自然の(しぜんの)なかで(なかで)一人(ひとり)暮らし(くらし)を送り(おくり)、少しずつ(すこしずつ)平穏を(へいおんお)取り戻そうと(とりもどそうと)した。その後(そのご)、彼は(かれは)純真で(じゅんしんで)美しい(うつくしい)女性・直子(なおこ)に出会い(であい)、深く(ふかく)愛して(あいして)結婚(けっこん)する。ついに(ついに)幸せな(しあわせな)家庭(かてい)を築き(きずき)、過酷な(かこくな)運命から(うんめいから)救われた(すくわれた)かに見えた(みえた)謙作(けんさく)だったが、さらなる(さらなる)恐ろしい(おそろしい)試練が(しれんが)彼を(かれお)待ち受けていた(まちうけていた)。",
    "pronunciation": "けんさく は こころ の きず を いやす ために、きょうと や おのみち などの うつくしい しぜん の なか で ひとりぐらし を おくり、すこしずつ へいおん を とりもどそうとした。",
    "question": "尾道などの美しい自然のなかで過ごした後、謙作はどのような女性に出会い結婚しましたか。",
    "answers": ["純真で(じゅんしんで)美しい女性・直子(なおこ)"],
    "wrong_answers": ["『舞姫(まいひめ)』の(の)「エリス」", "『夜叉ヶ池(やしゃがいけ)』の(の)「百合」", "『金色夜叉(こんじきやしゃ)』の(の)「お宮」"],
    "english": "To heal his emotional wounds, Kensaku lived alone amidst the beautiful nature of Kyoto and Onomichi, trying to regain his peace little by little. Later, he encountered Naoko, a pure and beautiful woman, fell deeply in love, and married her. Although Kensaku seemed to have established a happy family and escaped his harsh fate, a further terrifying trial was waiting for him.",
    "japanese": "京都や尾道の静かな風土の中で過ごした謙作は、清純な娘・直子と結ばれ、一時的な安息と幸福を手にします。",
    "explanation": {
      "en": "Kensaku married a pure and beautiful woman named Naoko: '純真で(じゅんしんで)美しい(うつくしい)女性・直子(なおこ)に出会い(であい)、深く(ふかく)愛して(あいして)結婚(けっこん)する...'.",
      "ja": "文章の中に「その後、彼は純真で美しい女性・直子に出会い、深く愛して結婚する」とあります。"
    }
  },
  {
    "id": "gr_n1_88",
    "type": "reading",
    "category": "graded_reader",
    "passage": "謙作の(けんさくの)留守中に(るすちゅうに)、妻の(つまの)直子(なおこ)が(が)彼の(かれの)従兄(いとこ)と(と)不本意な(ふほんいな)過ち(あやまち)（不倫の関係(ふりんのかんけい)）を犯して(おかして)しまうのだった。最も(もっとも)信頼していた(しんらいしていた)妻の(つまの)裏切り(うらぎり)に、謙作の(けんさくの)かつての(かつての)人間不信と(にんげんふしんと)精神の(せいしんの)暗闇が(くらやみが)再び(ふたび)激しく(はげしく)暴れ出す(あばれだす)。彼は(かれは)直子を(なおこお)許そう(ゆるそう)と必死に(ひっしに)もがく(もがく)が、二人の(ふたりの)間には(あいだには)冷たい(つめたい)沈黙と(ちんもくと)気まずさが(きまずさが)流れ(ながれ)、謙作の(けんさくの)心は(こころは)限界に(げんかいに)達するのだった。",
    "pronunciation": "けんさく の るすちゅう に、つま の なおこ が かれ の いとこ と ふほんいな あやまち を おかしてしまうのだった。もっとも しんらい していた つま の うらぎり に...",
    "question": "留守中に直子が犯してしまった過ちと、それによって謙作の心はどうなりましたか。",
    "answers": ["従兄との不本意な過ち(あやまち)を犯し、謙作はかつての人間不信と暗闇に再び苦しんだ"],
    "wrong_answers": ["『金色夜叉(こんじきやしゃ)』の(の)ように「ダイヤモンドの指輪に目が眩み、間貫一を足蹴にして富豪のもとへ逃亡した」", "『破戒(はかい)』の(の)ように「小学校の生徒たちの前で、自分が被差別部落出身であることを涙ながらに暴露してしまった」", "『蜜柑(みかん)』の(の)ように「二等客車の重い窓を開けて、線路沿いでお見送りする幼い弟たちに蜜柑を投げまくった」"],
    "english": "During Kensaku's absence, his wife, Naoko, committed an involuntary mistake (an illicit relationship) with his cousin. At the betrayal of the wife he trusted most, Kensaku's past distrust of humanity and darkness of spirit raged fiercely once again. Although he struggled desperately to forgive Naoko, a cold silence and awkwardness flowed between the two, pushing Kensaku's mind to its limit.",
    "japanese": "しかし、彼の留守中に妻の直子が親族と過ちを犯すという過酷な悲劇に遭遇。出生の呪いに加え、最愛の妻の不貞に直面した謙作の精神は限界まで追いつめられます。",
    "explanation": {
      "en": "His wife committed an mistake with his cousin, reviving Kensaku's deep distrust and darkness: '妻の(つまの)直子(なおこ)が(が)彼の(かれの)従兄(いとこ)と(と)不本意な(ふほんいな)過ち(あやまち)...人間不信と(にんげんふしんと)精神の(せいしんの)暗闇(くらやみ)が再び(ふたび)...'.",
      "ja": "文章の中に「謙作の留守中に、妻の直子が彼の従兄と不本意な過ち（不倫の関係）を犯してしまうのだった。最も信頼していた妻の裏切りに、謙作のかつての人間不信と精神の暗闇が再び激しく暴れ出す」とあります。"
    }
  },
  {
    "id": "gr_n1_89",
    "type": "reading",
    "category": "graded_reader",
    "passage": "謙作は(けんさくは)一人で(ひとりで)精神の(せいしんの)救済を(きゅうさいお)求め(もとめ)、鳥取県の(とっとりけんの)霊峰(れいほう)・大山(だいせん)にある(ある)静かな(しずかな)寺(てら)へと(へと)長期の(ちょうきの)療養に(りょうように)出かける(でかける)。大山の(だいせんの)険しくも(けわしくも)神聖な(しんせいな)大自然の(だいしぜんの)なかで、彼は(かれは)毎日(まいにち)静かに(しずかに)自分自身の(じぶんじしんの)心と(こころと)向き合い(むきあい)続けた。ある夜(あるよ)、彼は(かれは)大山の(だいせんの)頂上付近で(ちょうじょうふきんで)「落葉の(らくようの)雨の音(あめのおと)」や風の息吹を(いぶきお)感じながら(かんじながら)、自分が(じぶんが)大宇宙の(だいうちゅうの)自然と(しぜんと)完全に(かんぜんに)一体(いったい)になるという、言葉にできない(ことばにできない)神秘的な(しんぴてきな)超脱(ちょうだつ)の(の)境地を(きょうちお)体験(たいけん)するのだった。",
    "pronunciation": "けんさく は ひとり で せいしん の きゅうさい を もとめ、とっとりけん の れいほう だいせん に ある しずかな てら へと ちょうき の りょうよう に でかける。",
    "question": "精神の救済を求めた謙作が訪れた場所と、そこで体験した神秘的な境地は何ですか。",
    "answers": ["鳥取県の大山(だいせん)の寺を訪れ、大自然と完全に一体になる「超脱(ちょうだつ)の境地」を体験した"],
    "wrong_answers": ["兵庫県の城崎温泉(きのさきおんせん)を訪れ、死んだイモリや鼠を見て「生と死は紙一重」と悟る境地", "八ヶ岳の高原にあるサナトリウムを訪れ、節子を看病しながら「いざ生きめやも」と誓う境地", "京都の二条の駄菓子屋を訪れ、一個の冷たいレモンを画集の城の上に置いて「痛快な爆破」を夢見る境地"],
    "english": "Seeking spiritual salvation alone, Kensaku departed for a long recuperation at a quiet temple on Mount Daisen, a sacred mountain in Tottori Prefecture. Within the harsh yet sacred nature of Daisen, he quietly confronted his own heart daily. One night, near the summit of Daisen, feeling the rustle of wind and leaves, he experienced an indescribable, mysterious state of transcendence, completely unifying with the vast universe and nature.",
    "japanese": "謙作は精神の再生を願い、鳥取の大山の寺へ登ります。そこで大山から望む荘厳な夜明けの風景と交感し、大宇宙との完全な調和・超脱の恍惚を体験します。",
    "explanation": {
      "en": "Kensaku climbed Mount Daisen and attained a state of natural transcendence: '鳥取県の(とっとりけんの)霊峰(れいほう)・大山(だいせん)...神秘的な(しんぴてきな)超脱(ちょうだつ)の(の)境地を(きょうちお)体験(たいけん)...'.",
      "ja": "文章の中に「謙作は一人で精神の救済を求め、鳥取県の霊峰・大山にある静かな寺へと長期の療養に出かける。...自分が大宇宙の自然と完全に一体になるという、言葉にできない神秘的な超脱の境地を体験するのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_90",
    "type": "reading",
    "category": "graded_reader",
    "passage": "神秘的な(しんぴてきな)体験の(たいけんの)直後(ちょくご)、謙作は(けんさくは)山の上で(やまのうえで)激しい(はげしい)腹膜炎(ふくまくえん)を起こして(おこして)倒れ(たおれ)、危篤状態に(きとくじょうたいに)陥る(おちいる)。知らせを(しらせお)聞いて(きいて)必死に(ひっしに)山へ(やまへ)駆けつけた(かけつけた)妻の(つまの)直子(なおこ)。瀕死の(ひんしの)謙作の(けんさくの)手を(てお)握り(にぎり)ながら、直子(なおこ)は「この人は(このひとは)すべてを(すべてお)許して(ゆるして)くれたのだ」と直感(ちょっかん)し、深い(ふかい)愛と(あいと)和解(わかい)のなかで、謙作が(けんさくが)静かに(しずかに)目を閉じる(めをとじる)場面で(ばめんで)終わる。生(せい)と死(し)を包み込む(つつみこむ)東洋的(とうようてき)な自然観と(しぜんかんと)魂の(たましいの)救済を(きゅうさいお)描く、志賀文学の(しがぶんがくの)金字塔である(きんじとうである)。",
    "pronunciation": "しんぴてきな たいけん の ちょくご、けんさく は やまのうえ で はげしい ふくまくえん を おこして たおれ、きとくじょうたい に おちいる。しらせ を きいて ひっし に やま へ かけつけた つま の なおこ。",
    "question": "『暗夜行路』の厳粛な結末において、倒れた謙作のもとへ駆けつけた直子はどのような直感を得て、どのような余韻を残しましたか。",
    "answers": ["「謙作はすべてを許して(ゆるして)くれた」と直感し、深い愛と和解(わかい)のなかに浸る余韻"],
    "wrong_answers": ["「謙作はKの裏切りをまだ恨んでいる」と直感し、剃刀を持って心中する余韻", "「謙作は被差別部落の出身であることを暴露した」と直感し、二人でテキサスへと旅立つ余韻", "「謙作はお宮のダイヤモンドの指輪を盗んだ」と直感し、高利貸しとして生きる余韻"],
    "english": "Immediately after his mystical experience, Kensaku collapses with severe peritonitis on the mountain, falling into a critical condition. Hearing the news, his wife Naoko rushes desperately up the mountain. Holding the dying Kensaku's hand, Naoko intuitively feels: 'He has forgiven everything,' and amidst a deep love and reconciliation, the story ends as Kensaku quietly closes his eyes. Engaging the Eastern view of nature and spiritual salvation encompassing life and death, it stands as the monument of Shiga's literature.",
    "japanese": "下山中に発病し昏睡する謙作。駆けつけた直子が彼の手を握り、「生きていても死んでしまっても、この人はもう許してくれている」と深い一体感の中で愛と和解に満ちる、厳粛なる大団円です。",
    "explanation": {
      "en": "Naoko sensed that Kensaku had forgiven everything as he drifted off peacefully: '直子(なおこ)は「この人は(このひとは)すべてを(すべてお)許して(ゆるして)くれたのだ」と直感(ちょっかん)し、深い(ふかい)愛と(あいと)和解(わかい)のなかで、謙作が(けんさが)静かに(しずかに)目を閉じる(めをとじる)場面...'.",
      "ja": "文章の中に「瀕死の謙作の手を握りながら、直子は『この人はすべてを許してくれたのだ』と直感し、深い愛と和解のなかで、謙作が静かに目を閉じる場面で終わる」とあります。"
    }
  }
];

const story19 = [
  {
    "id": "gr_n1_91",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『斜陽(しゃよう)』は、昭和時代(しょうわじだい)に太宰治(だざいおさむ)によって書かれた(かかれた)、第二次世界大戦後の(だいにじせかいたいせんごの)没落する(ぼつらくする)華族の(かぞくの)悲哀と(ひあいと)、「恋と革命(こいとかくめい)」のために強く(つよく)美しく(うつくしく)生きる(いきる)女性の(じょせいの)力強さを(ちからづよさを)描いた(えがいた)不朽の(ふきゅうの)名作である。主人公の(しゅじんこうの)かず子は、かつて貴族だった(きぞくだった)美しい(うつくしい)母親と(ははおやと)共に(ともに)、東京の(とうきょうの)お屋敷を(おやしきお)手放し(てばなし)、伊豆の(いずの)山荘で(さんそうで)貧しい(まずしい)暮らしを(くらしお)送り始めた。",
    "pronunciation": "しゃよう は、しょうわじだい に だざいおさむ によって かかれた、だいにじせかいたいせんご の ぼつらく する かぞく の ひあい と、こい と かくめい の ために つよく うつくしく いきる じょせい の ちからづよさ を えがいた ふきゅう の めいさく である。",
    "question": "『斜陽』のヒロイン・かず子と母親は、華族の没落によって東京のお屋敷を手放し、どこで暮らし始めましたか。",
    "answers": ["伊豆(いず)の山荘(さんそう)"],
    "wrong_answers": ["城崎温泉(きのさきおんせん)の温泉街", "八ヶ岳高原の(やつがたけこうげんの)サナトリウム", "吉原(よしわら)の遊廓の近く"],
    "english": "'The Setting Sun' (Shayo) is an immortal masterpiece written by Osamu Dazai during the Showa period, portraying the sorrow of a declining aristocratic family after World War II, and the strength of a woman living strongly and beautifully for the sake of 'love and revolution.' The protagonist, Kazuko, together with her beautiful mother who was once a noble, relinquished their Tokyo mansion and began leading a poor life at a villa in Isu.",
    "japanese": "太宰治の戦後デカダンス文学の金字塔『斜陽』。戦後の農地改革等で没落した上流階級「斜陽族」の悲哀と、その中で主体的に「恋と革命」の生き方を選び取るヒロイン・かず子の闘いを描きます。",
    "explanation": {
      "en": "They moved to a villa in Izu after losing their Tokyo home: 'かず子は、かつて貴族だった(きぞくだった)美しい(うつくしい)母親と(ははおやと)共に(ともに)...伊豆の(いずの)山荘で(さんそうで)貧しい(まずしい)暮らし(くらし)...'.",
      "ja": "文章の中に「主人公のかず子は、かつて貴族だった美しい母親と共に、東京のお屋敷を手放し、伊豆の山荘で貧しい暮らしを送り始めた」とあります。"
    }
  },
  {
    "id": "gr_n1_92",
    "type": "reading",
    "category": "graded_reader",
    "passage": "そこへ、日中戦争の(にっちゅうせんそうの)戦地から(せんちから)復員した(ふくいんした)かず子の(かずこの)弟・直治(なおじ)が戻ってくる(もどってくる)。直治は(なおじは)戦地の(せんちの)凄惨な(せいさんな)体験から(たいけんから)深く(ふかく)精神を(せいしんお)病んで(やんで)おり、東京の(とうきょうの)無頼派の(ぶらいはの)退廃的な(たいはいてきな)作家(さっか)・上原の(うえはらの)もとへ(もとへ)出入り(でいり)し、酒と(さけと)薬物(やくぶつ)に溺れる(おぼれる)「デカダン(でかだん)」な荒れた(あれた)生活を(せいかつお)送るようになる。直治(なおじ)は「自分は(じぶんは)貴族という(きぞくという)古い(ふるい)身分の(みぶんの)牢獄から(ろうごくから)逃れられない(のがれられない)」という絶望に(ぜつぼうに)苛まれていた。 (さいなまれていた)",
    "pronunciation": "そこ へ、にっちゅうせんそう の せんち から ふくいん した かずこ の おとうと なおじ が もどってくる。なおじ は せんち の せいさんな たいけん から ふかく せいしん を やんでおり...",
    "question": "復員したかず子の弟・直治は、戦地の過酷なトラウマから東京でどのような生活を送るようになりましたか。",
    "answers": ["無頼派作家・上原のもとで酒と薬物に溺れる、デカダン（退廃的）な荒れた生活"],
    "wrong_answers": ["『名人伝(めいじんでん)』の(の)ように「飛衛のもとへ弟子入りし、二年間瞬きを絶対にしない厳しい弓の修行に励む生活」", "『破戒(はかい)』の(の)ように「瀬川丑松に弟子入りし、自分が被差別部落出身であることを隠して小学校で働く生活」", "『風立ちぬ(かぜたちぬ)』の(の)ように「八ヶ岳のサナトリウムへ入所し、美しい白樺林の中で毎日小説を執筆する健康的な生活」"],
    "english": "There, Kazuko's younger brother Naoji returned, demobilized from the battlefields of the Sino-Japanese War. Suffering deeply in mind from his gruesome battlefield experiences, Naoji began frequenting the circle of Uehara, a decadent and bohemian writer in Tokyo, leading a chaotic 'decadent' life drowned in alcohol and drugs. Naoji was tormented by the despair: 'I cannot escape the prison of my old noble status.'",
    "japanese": "戦地から帰還した弟の直治は、過酷な軍隊体験のトラウマから虚無主義に陥り、退廃作家・上原に傾倒して麻薬と酒に溺れる放蕩生活を送ります。",
    "explanation": {
      "en": "Naoji led a decadent lifestyle, sinking into alcohol and drugs under Uehara's influence: '弟・直治(なおじ)が...退廃的な(たいはいてきな)作家(さっか)・上原の(うえはらの)もとへ(もとへ)出入り(でいり)し、酒と(さけと)薬物(やくぶつ)に溺れる(おぼれる)「デカダン(でかだん)」...'.",
      "ja": "文章の中に「直治は戦地の凄惨な体験から深く精神を病んでおり、東京の無頼派の退廃的な作家・上原のもとへ出入りし、酒と薬物に溺れる『デカダン』な荒れた生活を送るようになる」とあります。"
    }
  },
  {
    "id": "gr_n1_93",
    "type": "reading",
    "category": "graded_reader",
    "passage": "やがて、かず子たちの(かずこたちの)精神的(せいしんてき)支柱(しちゅう)であった美しい(うつくしい)「本物の(ほんものの)貴族」の母親が(ははおやが)、伊豆の(いずの)山荘で(さんそうで)結核のために(ために)静かに(しずかに)亡くなって(なくなって)しまう。母の(ははの)死により(しにより)、古い(ふるい)美しい(うつくしい)貴族の(きぞくの)時代は(じだいは)完全に(かんぜんに)滅び去った(ほろびさった)。かず子は(かずこは)深い(ふかい)悲しみの(かなしみの)なかで、「私は(わたしは)ただ滅び去る(ほろびさる)のを待つ(まつ)だけではない。古い(ふるい)モラル(もらる)を壊し(こわし)、自分の(じぶんの)手で(てで)新しい(あたらしい)生き方を(いきかたお)勝ち取る(かちとる)のだ」と、「恋と革命(こいとかくめい)」の戦いを(たたかいお)決意するのだった。",
    "pronunciation": "やがて、かずこたちの せいしんてき しちゅう であった うつくしい ほんもの の きぞく の ははおや が、いず の さんそう で けっかく の ために しずかに なくなってしまう。",
    "question": "母親の死によって古い貴族の時代が滅び去ったとき、かず子が深く決意した戦いのスローガンは何ですか。",
    "answers": ["「古い(ふるい)モラルを壊し(こわし)、自分の手で生き方を勝ち取る」ための「恋と革命(こいとかくめい)」の戦い"],
    "wrong_answers": ["「『山月記(さんげつき)』の(の)李徴のように、臆病な自尊心のために月に咆哮する虎になる」戦い", "「『蜘蛛の糸(くものいと)』の(の)カンダタのように、おれのものだと叫んで他人を蹴落として蜘蛛の糸を登りきる」戦い", "「『こころ』の(の)先生のように、親友を裏切ってお嬢さんと結婚し、乃木将軍の殉死に殉じる」戦い"],
    "english": "Eventually, the beautiful mother, the 'true aristocrat' who had been the spiritual pillar for Kazuko and Naoji, quietly passed away in the Izu villa due to tuberculosis. With the mother's death, the beautiful old era of the aristocracy perished completely. Amidst her deep grief, Kazuko resolved on her battle of 'love and revolution': 'I will not just wait to perish. I will break the old morals and win a new way of living by my own hands.'",
    "japanese": "美しい「最後の貴族」であった母が結核で病死し、旧時代の崩壊が決定的になります。かず子は滅亡を待つ身を拒絶し、自己の力で「恋と革命」の戦いへ赴く覚悟を決めます。",
    "explanation": {
      "en": "Kazuko resolved to fight her own battle of 'love and revolution': '「私は(わたしは)ただ滅び去る(ほろびさる)のを待つ(まつ)だけではない。古い(ふるい)モラル(もらる)を壊し(こわし)、自分の(じぶんの)手で(てで)新しい(あたらしい)生き方を(いきかたお)勝ち取る(かちとる)のだ」と、「恋と革命(こいとかくめい)」の戦い(たたかい)...'.",
      "ja": "文章の中に「母の死により、古い美しい貴族の時代は完全に滅び去った。かず子は深い悲しみのなかで、『私はただ滅び去るのを待つだけではない。古いモラルを壊し、自分の手で新しい生き方を勝ち取るのだ』と、『恋と革命』の戦いを決意するのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_94",
    "type": "reading",
    "category": "graded_reader",
    "passage": "かず子は(かずこは)以前から(いぜんから)憧れていた(あこがれていた)作家・上原に(うえはらに)対して(たいして)、「私は(わたしは)あなたの子が(こが)欲しい(ほしい)」と情熱的な(じょうねつてきな)手紙を(てがみお)送り(おくり)、東京の(とうきょうの)彼のもとへ(のもとへ)押し寄せる(おしよせる)。上原は(うえはらは)すっかり退廃し(たいはいし)、肉体的にも(にくたいてきにも)衰弱(すいじゃく)していたが、かず子は(かずこは)彼との(かれとの)一夜を(いちやお)共にし(ともにし)、彼の子を(こお)妊娠する(にんしんする)。一方(いっぽう)、姉の(あねの)情熱的な(じょうねつてきな)生き方に(いきかたに)対して(たいして)、自分の(じぶんの)弱さに(よわさに)絶望した(ぜつぼうした)弟の(おとうとの)直治(なおじ)は、「姉さん(ねえさん)、僕は(ぼくは)貴族です(きぞくです)」という悲痛な(ひつうな)遺書を(いしょお)残して(のこして)自殺してしまうのだった。",
    "pronunciation": "かずこ は いぜん から あこがれていた さっか うえはら に たいして、わたし は あなた の こ が ほしい と じょうねつてきな てがみ を おくり...",
    "question": "上原の子を宿したかず子の生き方とは対照的に、弟の直治はどのような悲痛な遺書を残して自殺しましたか。",
    "answers": ["「姉さん(ねえさん)、僕は(ぼくは)貴族(きぞく)です」という遺書"],
    "wrong_answers": ["「一切(いっさい)は過ぎていきます。ただ、それだけです」という遺書", "「来年(らいねん)の今月今夜の月を私の涙(なみだ)で曇らせてみせる！」という遺書", "「ああ、つらい、つらい。もう女(おんな)なんぞに生まれは(うまれは)しませんよ」という遺書"],
    "english": "Kazuko sent passionate letters to the writer Uehara, whom she had long admired, 'I want your child,' and rushed to him in Tokyo. Although Uehara was utterly decadent and physically weakened, Kazuko spent a night with him, becoming pregnant with his child. Meanwhile, in contrast to his sister's passionate way of living, the younger brother Naoji, despairing over his own weakness, committed suicide leaving behind the painful testament: 'Sister, I am an aristocrat.'",
    "japanese": "かず子は上原に「私を生んでください」と求愛し、彼の退廃を受け入れて身ごもります。逆に、貴族という呪縛を越えられなかった弟の直治は、「姉さん、僕は貴族です」という遺書を残して自決します。",
    "explanation": {
      "en": "Naoji committed suicide leaving behind the tragic note 'Sister, I am an aristocrat': '弟の(おとうとの)直治(なおじ)は、「姉さん(ねえさん)、僕は(ぼくは)貴族です(きぞくです)」という悲痛な(ひつうな)遺書(いしょ)を残して(のこして)自殺(じさつ)...'.",
      "ja": "文章の中に「一方、姉の情熱的な生き方に対して、自分の弱さに絶望した弟の直治は、『姉さん、僕は貴族です』という悲痛な遺書を残して自殺してしまうのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_95",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『斜陽(しゃよう)』の(の)ラスト(らすと)において、直治の(なおじの)死と(しと)母親の(ははおやの)死を(しお)乗り越えた(のりこえた)かず子は(かずこは)、上原に(うえはらに)対して(たいして)最後の手紙を(さいごのてがみお)書く(かく)。彼女は(かのじょは)「古い(ふるい)モラル(もらる)のなかで(なかで)日陰者(ひかげもの)として蔑まれようとも(さげすまれようとも)、私は(わたしは)あなたの子を(こお)一人で(ひとりで)産み(うみ)、育てて(そだてて)生きていきます。私と(わたしと)その子供は(そのこどもは)、古い(ふるい)道徳と(どうとくと)戦う(たたかう)革命の(かくめいの)犠牲者(ぎせいしゃ)なのです」と力強く(ちからづよく)宣言するのだった。滅び(ほろび)ゆく美しさの(うつくしさの)なかに(なかに)輝く(かがやく)闘争的な(とうそうてきな)生の(せいの)美を(びお)描く、太宰文学の(だざいぶんがくの)記念碑的(きねんひてき)最高傑作である。",
    "pronunciation": "しゃよう の らすと において、なおじ の し と ははおや の し を のりこえた かずこ は、うえはら に たいして さいご の てがみ を かく。",
    "question": "『斜陽』の力強い結末において、かず子が上原へ宛てた最後の手紙で力強く宣言した覚悟は何ですか。",
    "answers": ["「日陰者(ひかげもの)として蔑まれようとも、あなたの子を一人で産み育て、古い道徳と戦い抜く」という覚悟"],
    "wrong_answers": ["「あなたを(あなたお)金色夜叉(こんじきやしゃ)と呼んで激しく憎み、来年の今月今夜の月を私の涙で曇らせてみせる」という覚悟", "「どんなことがあっても自分が被差別部落出身であることを隠し通し、テキサスへと旅立つ」という覚悟", "「Kの(けーの)死を一生背負い、乃木将軍の殉死に倣って明治の精神に殉じるために心中する」という覚悟"],
    "english": "In the ending of 'The Setting Sun,' Kazuko, having overcome the deaths of Naoji and her mother, wrote a final letter to Uehara. She declared strongly: 'Even if I am despised as a social outcast under the old morals, I will give birth to and raise your child alone. My child and I are victims of the revolution fighting against the old morality.' Portraying the combative beauty of life shining within perishing beauty, it stands as the monumental masterpiece of Dazai's literature.",
    "japanese": "母と弟を失ったかず子は、シングルマザーとして生きる決意を上原に手紙で伝えます。「古い道徳とどこまでも戦う」という力強い生の勝利を宣言する、戦後最大のベストセラーです。",
    "explanation": {
      "en": "Kazuko declared her resolve to raise Uehara's child alone and fight against outdated morals: '「古い(ふるい)モラル(もらる)のなかで(なかで)日陰者(ひかげもの)として蔑まれようとも(さげすまれようとも)、私は(わたしは)あなたの子を(こお)一人で(ひとりで)産み(うみ)、育てて(そだてて)生きていきます。私と(わたしと)その子供は(そのこどもは)、古い(ふるい)道徳と(どうとくと)戦う(たたかう)...'.",
      "ja": "文章の中に「彼女は『古いモラルのなかで日陰者として蔑まれようとも、私はあなたの子を一人で産み、育てて生きていきます。私とその子供は、古い道徳と戦う革命の犠牲者なのです』と力強く宣言するのだった」とあります。"
    }
  }
];

const story20 = [
  {
    "id": "gr_n1_96",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『銀河鉄道の夜(ぎんがてつどうのよる)』は、昭和時代(しょうわじだい)に宮沢賢治(みやざわけんじ)によって書かれた(かかれた)、宇宙的な(うちゅうてきな)大自然の(だいしぜんの)なかで「本当の(ほんとうの)幸い(さいわい)」を求める(もとめる)魂の(たましいの)旅を描いた(えがいた)日本児童文学史上(にほんじどうぶんがくしじょう)最高の(さいこうの)絶対的名作(ぜったいてきめいさく)である。孤独な(こどくな)少年(しょうねん)ジョバンニは、病気の(びょうきの)母親を(ははおやお)看病(かんぼう)しながら、周囲の(しゅういの)悪ガキたちから(わるがきたちから)「お父さんは(おとうさんは)監獄に(かんごくに)入って(はいって)いる」と嘘の(うその)悪評で(あくひょうで)いじめられ、孤独な(こどくに)毎日を(まいにちお)送っていた。",
    "pronunciation": "ぎんがてつどうのよる は、しょうわじだい に みやざわけんじ によって かかれた、うちゅうてきな だいしぜん の なか で ほんとう の さいわい を もとめる たましい の たび を えがいた にほんじどうぶんがくしじょう さいこう の ぜったいてき めいさく である。",
    "question": "『銀河鉄道の夜』の主人公である、いじめられて孤独な毎日を送っていた少年の名前は何ですか。",
    "answers": ["「ジョバンニ」"],
    "wrong_answers": ["『山月記(さんげつき)』の(の)「李徴」", "『破戒(はかい)』の(の)「瀬川丑松」", "『こころ』の(の)「K(けー)」"],
    "english": "'Night on the Galactic Railroad' (Ginga Tetsudo no Yoru) is the supreme masterpiece of Japanese children's literature written by Kenji Miyazawa during the Showa period, portraying a soul's journey seeking 'true happiness' within the cosmic universe. The lonely boy Giovanni, while caring for his sick mother, led a lonely life, bullied by local ruffians with the false rumor that 'your father is in prison.'",
    "japanese": "宮沢賢治の生涯の決定作『銀河鉄道の夜』。貧しい孤独な少年ジョバンニが、ケンタウル祭の夜、親友カムパネルラと共に天上を走る「銀河鉄道」の夢幻の旅路へと出発します。",
    "explanation": {
      "en": "The lonely protagonist is named Giovanni: '孤独な(こどくな)少年(しょうねん)ジョバンニは、病気の(びょうきの)母親を(ははおやお)看病(かんぼう)しながら...'.",
      "ja": "文章の中に「孤独な少年ジョバンニは、病気の母親を看病しながら、周囲の悪ガキたちから『お父さんは監獄に入っている』と嘘の悪評でいじめられ、孤独な毎日を送っていた」とあります。"
    }
  },
  {
    "id": "gr_n1_97",
    "type": "reading",
    "category": "graded_reader",
    "passage": "星祭りの夜(ほしまつりのよる)（ケンタウル祭(けんたうるまつり)）、ジョバンニは(じょばんには)丘の(おかの)上で(うえで)一人(ひとり)冷たい(つめたい)草の(くさの)上に(うえに)寝そべり(ねそべり)、星空を(ほしぞらお)見上げて(みあげて)いた。すると突然(とつぜん)、「銀河ステーション(ぎんがすてーしょん)……」という不思議な(ふしぎな)大声が(おおごえが)響き(ひびき)、彼は(かれは)まばゆい(まばゆい)天の川の(あまのがわの)光の(ひかりの)なかに(なかに)現れた(あらわれた)「銀河鉄道の(ぎんがてつどうの)客車(きゃくしゃ)」に乗り込んで(のりこんで)いた。そしてその隣の(となりの)席(せき)には、彼を(かれお)いじめなかった(いじめなかった)唯一の(ゆいいつの)無二の(むにの)親友(しんゆう)・カムパネルラが(が)濡れた(ぬれた)上着を(うわぎお)着て(きて)座って(すわって)いるのだった。",
    "pronunciation": "ほしまつり の よる けんたうるまつり、じょばんに は おか の うえ で ひとり つめたい くさ の うえ に ねそべり、ほしぞら を みあげていた。すると とつぜん ぎんがすてーしょん と いう ふしぎな おおごえ が ひびき...",
    "question": "丘の上で星を見上げていたジョバンニが乗り込んだ列車と、隣の席に座っていた親友の名前は何ですか。",
    "answers": ["列車は「銀河鉄道(ぎんがてつどう)」で、親友の名前は「カムパネルラ」"],
    "wrong_answers": ["列車は「横須賀行きの二等客車」で、親友の名前は「恩地喜多八」", "列車は「東京へ行く結婚式の汽車」で、親友の名前は「片岡浪子」", "列車は「テキサスへ行く開拓の馬車」で、親友の名前は「瀬川丑松」"],
    "english": "On the night of the Star Festival (Centaurus Festival), Giovanni lay alone on the cold grass on top of a hill, staring up at the starry sky. Suddenly, a mysterious, loud voice echoed: 'Galaxy Station...' and he found himself boarded on a 'Galactic Railroad carriage' that appeared within the dazzling light of the Milky Way. In the seat next to him, his sole dearest friend Campanella, who had never bullied him, was sitting, wearing a wet coat.",
    "japanese": "丘の上で銀河のコールを耳にしたジョバンニ。気づくと彼は銀河鉄道のシートにおり、隣にはずぶ濡れの上着を着た親友カムパネルラが座っていました。",
    "explanation": {
      "en": "Giovanni boarded the Galactic Railroad and found his best friend Campanella next to him: '「銀河鉄道の(ぎんがてつどうの)客車(きゃくしゃ)」に乗り込んで(のりこんで)いた。そしてその隣の(となりの)席(せき)には...親友(しんゆう)・カムパネルラが(が)...'.",
      "ja": "文章の中に「すると突然、『銀河ステーション……』という不思議な大声が響き、彼はまばゆい天の川の光のなかに現れた『銀河鉄道の客車』に乗り込んでいた。そしてその隣の席には、彼をいじめなかった唯一の無二の親友・カムパネルラが...座っているのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_98",
    "type": "reading",
    "category": "graded_reader",
    "passage": "二人は(ふたりは)美しく(うつくしく)輝く(かがやく)銀河の(ぎんがの)なかを(なかお)走る(はしる)列車の(れっしゃの)なかで(なかで)楽しい(たのしい)対話を(たいわお)交わし(かわし)、様々な(さまざまな)不思議な(ふしぎな)乗客たちと(じょうきゃくたちと)出会う(であう)。化石を(かせきお)掘る(ほる)学者や(がくしゃや)、鳥を(とりお)捕まえて(つかまえて)お菓子にして(おかしにして)売る(うる)鳥捕り(とりとり)、そして(および)氷山に(ひょうざんに)衝突して(しょうとつして)沈没した(ちんぼつした)タイタニック号の(たいたにっくごうの)乗客である(じょうきゃくである)美しい(うつくしい)姉弟(きょうだい)たち。彼らは(かれらは)皆(みな)、「天の川の(あまのがわの)終点である(しゅうてんである)天上(てんじょう)の(の)世界(せかい)」へ向かう(むかう)死者たちの(ししゃたちの)魂(たましい)であった。",
    "pronunciation": "ふたり は うつくしく かがやく ぎんが の なか を はしる れっしゃ の なか で たのしい たいわ を かわし、さまざまな ふしぎな じょうきゃくたち と であう。",
    "question": "銀河鉄道に乗ってきた、タイタニック号の沈没で亡くなった美しい姉弟などの乗客たちの正体は何でしたか。",
    "answers": ["天の川の終点(しゅうてん)である天上の世界へ向かう「死者たちの魂(たましい)」"],
    "wrong_answers": ["『蜘蛛の糸(くものいと)』の(の)ように「お釈迦様の垂らした細い蜘蛛の糸にしがみついて、血の池へ落ちていく罪人たちの魂」", "『機械(きかい)』の(の)ように「メッキ工場で硫酸や青酸カリを使って働き、誰かを毒殺しようと疑い合う職人たちの魂」", "『破戒(はかい)』の(の)ように「被差別部落出身であることを隠しながら小学校で働き、暗殺された猪子蓮太郎たちの魂」"],
    "english": "The two exchanged joyful dialogues inside the train running through the beautifully shining galaxy, encountering various mysterious passengers. A scholar excavating fossils, a bird-catcher who caught birds to sell as sweets, and a beautiful sister and brother who were passengers of the Titanic which struck an iceberg and sank. They were all the souls of the deceased heading toward the heavenly world at the terminal of the Milky Way.",
    "japanese": "車内では、考古学者や鳥捕り、そして氷山にぶつかって難破した船から乗ってきた姉弟など、他者の幸福のために命を捧げた死者の魂と巡り会います。",
    "explanation": {
      "en": "The passengers were the souls of the deceased traveling to heaven: '彼らは(かれらは)皆(みな)、「天の川の(あまのがわの)終点である(しゅうてんである)天上(てんじょう)の(の)世界(せかい)」へ向かう(むかう)死者たちの(ししゃたちの)魂(たましい)であった。'.",
      "ja": "文章の中に「彼らは皆、『天の川の終点である天上の世界』へ向かう死者たちの魂であった」とあります。"
    }
  },
  {
    "id": "gr_n1_99",
    "type": "reading",
    "category": "graded_reader",
    "passage": "旅の(たびの)途中に(とちゅうに)、有名な(ゆうめいな)「サソリの(さそりの)火(ひ)」のエピソードが(えぴそーどが)語られる(かたられる)。いたずらに(いたずらに)他の(ほかの)虫を(むしお)殺して(ころして)生きてきた(いきてきた)サソリが(さそりが)、イタチに(いたちに)追われて(おわれて)井戸に(いどに)落ちた(おちた)とき、「どうせ死ぬなら(しぬなら)、私の(わたしの)体を(からだお)イタチの(いたちの)命を(いのちお)救う(すくう)食べ物にして(たべものにして)ほしかった」と激しく(はげしく)神に(かみに)祈り(いのり)、その心が(こころが)美しい(うつくしい)赤い星の(あかいほしの)火(ひ)となって夜空を(よぞらお)照らし(てらし)続けた。「他人の(たにんの)幸いの(さいわいの)ために(ために)自分の(じぶんの)体を(からだお)捧げる(ささげる)」ことこそが(ことこそが)本当の(ほんとうの)幸い(さいわい)であると、二人は(ふたりは)深く(ふかく)感動し(かんどうし)、「僕たち(ぼくたち)はどこまでも(どこまでも)一緒に行こう(いっしょにいこう)」と誓い合う(ちかいあう)のだった。",
    "pronunciation": "たび の とちゅう に、ゆうめいな さそり の ひ の えぴそーど が かたられる。いたずらに ほかの むし を ころして いきてきた さそり が、いたち に おわれて いど に おちた とき...",
    "question": "サソリの火のエピソードが二人に教えた、人間にとっての「本当の幸い」とは何ですか。",
    "answers": ["「他人(たにん)の幸い（幸せ）のために、自分の体を捧げて役立てる」こと"],
    "wrong_answers": ["「『金色夜叉(こんじきやしゃ)』の(の)ように、他人の愛を裏切ってもダイヤモンドの指輪を手に入れて富豪になる」こと", "「『人間失格(にんげんしっかく)』の(の)ように、他人の恐怖から仮面をかぶって道化を演じ、酒と薬物に溺れて破滅する」こと", "「『浮雲(うきぐも)』の(の)ように、失業して従姉妹のお勢の心が本田昇へ移るのを部屋のなかで悶々と悩み続ける」こと"],
    "english": "During the journey, the famous episode of 'Scorpion's Fire' is narrated. A scorpion, which had lived by killing other insects in vain, fell into a well while chased by a weasel, praying intensely: 'If I must die anyway, I wish my body had been food to save the weasel's life,' and its heart became a beautiful red star fire, illuminating the night sky forever. Deeply moved that 'sacrificing one's body for another's happiness' is the true happiness, the two promised 'Let us go together forever.'",
    "japanese": "自らを省みて「他者の生命を救うための生贄になりたかった」と願い燃え続ける蠍の火。二人は深く感銘を受け、「僕たちはみんなの本当の幸いのためにどこまでも一緒に行こう」と誓います。",
    "explanation": {
      "en": "True happiness is sacrificing oneself for the happiness of others: '「他人の(たにんの)幸いの(さいわいの)ために(ために)自分の(じぶんの)体を(からだお)捧げる(ささげる)」ことこそが(ことこそが)本当の(ほんとうの)幸い(さいわい)である...'.",
      "ja": "文章の中に「『他人の幸いのために自分の体を捧げる』ことこそが本当の幸いであると、二人は深く感動し、『僕たちはどこまでも一緒に行こう』と誓い合うのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_100",
    "type": "reading",
    "category": "graded_reader",
    "passage": "しかし、銀河の(ぎんがの)終点である(しゅうてんである)「サウザンクロス(さうざんくろす)」（サザンクロス(さざんくろす)）が(が)見えた(みえた)瞬間(しゅんかん)、カムパネルラは(かむぱねるらは)「あそこに(あそこに)僕の(ぼくの)お母さんが(おかあさんが)いる」と叫び(さけび)、突然(とつぜん)消え去って(きえさって)しまうのだった。丘の上で(うえで)目を覚ました(めおさました)ジョバンニは(じょばんには)、川で(かわんで)溺れた(おぼれた)子供を(こどもお)助けよう(たすけよう)としてカムパネルラが(かむぱねるらが)溺死して(できしして)しまった悲惨な(ひさんな)現実(げんじつ)を知る(しる)。親友の(しんゆうの)死(し)を深く(ふかく)悲しみ(かなしみ)ながらも、彼の(かれの)「他人の(たにんの)ために(ために)命を(いのちお)捧げた(ささげた)美しい(うつくしい)魂(たましい)」を胸に(むねに)、ジョバンニは(じょばんには)「みんなの(みんなの)本当の(ほんとうの)幸いの(さいわいの)ために(ために)強く(つよく)生きていこう(いきていこう)」と心に(こころに)固く(かたく)誓う(ちかう)のだった。賢治の(けんじの)崇高な(すうこうな)精神の(せいしんの)最高傑作である。",
    "pronunciation": "しかし、ぎんが の しゅうてん である さうざんくろす さざんくろす が みえた しゅんかん、かむぱねるら は あそこ に ぼく の おかあさん が いる と さけび、とつぜん きえさってしまうのだった。",
    "question": "『銀河鉄道の夜』の悲痛で厳粛な結末において、ジョバンニが現実世界で知った親友カムパネルラのあまりにも悲しい最期は何でしたか。",
    "answers": ["川で(かわんで)溺れた(おぼれた)別の子供を(こどもお)助けよう(たすけよう)として、身代わりとなって溺死(できし)した最期"],
    "wrong_answers": ["『不如帰(ほととぎす)』の(の)ように「不治の結核にかかり、逗子の海岸でお墓の前で武男の名前を叫びながら病死した最期」", "『山月記(さんげつき)』の(の)ように「自尊心の強さのために狂気になり、一匹の巨大な猛虎に変身して闇に消えた最期」", "『和解(わかい)』の(の)ように「長女の慧子が生まれてすぐに死んでしまったことを悲しみ、実家へ行って自殺した最期」"],
    "english": "However, the moment 'Southern Cross' (Sanzan Cross), the terminal of the galaxy, became visible, Campanella cried 'My mother is over there!' and suddenly vanished. Waking up on the hill, Giovanni learned the tragic reality that Campanella had drowned while trying to save another child in the river. Deeply mourning his best friend's death, but carrying his 'beautiful soul that sacrificed life for others' in his chest, Giovanni firmly resolved to live strongly for everyone's true happiness. The supreme masterpiece of Kenji's noble spirit.",
    "japanese": "サザンクロスでお母さんを見つけて消失したカムパネルラ。ジョバンニが丘で目覚めると、親友が川に落ちた友達を救って犠牲になった悲報が届きます。親友の「本当の幸い」の行為を胸に、強く生きる決意をする聖なる結末です。",
    "explanation": {
      "en": "Campanella sacrificed his life to save a drowning child, which motivated Giovanni to live for others' true happiness: '川で(かわんで)溺れた(おぼれた)子供を(こどもお)助けよう(たすけよう)としてカムパネルラが(かむぱねるらが)溺死して(できしして)しまった悲惨な(ひさんな)現実...「みんなの(みんなの)本当の(ほんとうの)幸いの(さいわいの)ために(ために)強く(つよく)生きていこう(いきていこう)」...'.",
      "ja": "文章の中に「丘の上で目を覚ましたジョバンニは、川で溺れた子供を助けようとしてカムパネルラが溺死してしまった悲惨な現実を知る。親友の死を深く悲しみながらも...ジョバンニは『みんなの本当の幸いのために強く生きていこう』と心に固く誓うのだった」とあります。"
    }
  }
];

cache.n1['16'] = story16;
cache.n1['17'] = story17;
cache.n1['18'] = story18;
cache.n1['19'] = story19;
cache.n1['20'] = story20;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log('Successfully appended stories 16 to 20 for N1 to cache!');
