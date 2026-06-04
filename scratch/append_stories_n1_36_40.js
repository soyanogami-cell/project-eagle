import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

if (!cache.n1) {
  cache.n1 = {};
}

// ----------------------------------------------------
// Story 36: おくのほそ道 (松尾芭蕉)
// gr_n1_176 to gr_n1_180
// ----------------------------------------------------
const story36 = [
  {
    "id": "gr_n1_176",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『おくのほそ道(おくのほそみち)』は、元禄時代(げんろくじだい)に松尾芭蕉(まつおばしょう)によって書かれた(かかれた)、日本の(にほんの)紀行文学(きこうぶんがく)の(の)最高峰(さいこうほう)である。芭蕉は(ばしょうは)「月日は(つきひは)百代の(はくたいの)過客にして(かかくにして)、行きかふ(いきかふ)年も(としも)また(また)旅人なり(たびびとなり)」という余りにも(あまりにも)有名な(ゆうめいな)序文(じょぶん)を(を)生み出し(うみだし)、所有していた(しょゆうしていた)深川の(ふかがわの)草庵を(そうあんお)他人に(たにんに)譲って(ゆずって)まで、人生そのものを(じんせいそのものを)旅のなかに(たびのなかに)見出そうと(みいだそうと)門人の(もんじんの)曾良と(そらと)共に(ともに)みちのくへ(みちのくへ)旅立った(たびだった)。",
    "pronunciation": "おくのほそみち は、げんろくじだい に まつおばしょう によって かかれた、にほん の きこうぶんがく の さいこうほう である。ばしょう は...",
    "question": "『おくのほそ道』の有名な序文において、芭蕉は「月日」や「行く年」を何に例えて表現していますか。",
    "answers": ["永遠に旅を続ける旅人（百代の過客）"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』の(の)お初のように、愛のために死の森へ向かう悲劇の恋人", "『放浪記(ほうろうき)』の(の)林芙美子のように、一日数銭の宿を転々とする困窮した漂流者", "『痴人の愛(ちじんのあい)』の(の)ナオミのように、モダンな西洋文化に溺れて男を支配する魔性の少女"],
    "english": "'The Narrow Road to the Deep North' (Oku no Hosomichi) is the pinnacle of Japanese travel literature, written by Matsuo Basho during the Genroku era. Creating the extremely famous preface, 'The days and months are travelers of a hundred generations, and the years that come and go are also travelers,' Basho set out for the northern provinces with his disciple Sora, seeking to find life itself within travel, even giving away his own thatched hut in Fukagawa to someone else.",
    "japanese": "松尾芭蕉の不朽の名作紀行『おくのほそ道』。「月日は百代の過客にして…」という深遠な序文から、芭蕉は衣食住を捨ててみちのくの過酷な旅へと踏み出します。",
    "explanation": {
      "en": "The passage highlights the famous opening line: '「月日は(つきひは)百代の(はくたいの)過客にして(かかくにして)、行きかふ(いきかふ)年も(としも)また(また)旅人なり(たびびとなり)」' indicating days and years are eternal travelers.",
      "ja": "文章の中に「芭蕉は『月日は百代の過客にして、行きかふ年もまた旅人なり』という余りにも有名な序文を生み出し」とあります。"
    }
  },
  {
    "id": "gr_n1_177",
    "type": "reading",
    "category": "graded_reader",
    "passage": "旅の(たびの)途上(とじょう)、芭蕉は(ばしょうは)かつて(かつて)藤原三代が(ふじわらさんだいが)栄華を(えいがお)誇った(ほこった)奥州平泉の(おうしゅうひらいずみの)地を(ちお)訪れた(おとずれた)。戦火によって(せんかによって)跡形もなく(あとかたもなく)滅び去った(ほろびさった)義経らの(よしつねらの)跡を(あとお)見つめ(みつめ)、芭蕉は(ばしょうは)「夏草や(なつくさや)兵どもが(つわものどもが)夢の(ゆめの)跡(あと)」というあまりにも(あまりにも)哀切な(あいせつな)俳句を(はいくお)詠んだ(よんだ)。どれほど(どれほど)栄華を(えいがお)極めても(きわめても)、一瞬の(いっしゅんの)夢のように(ゆめのように)消え去り(きえさり)、ただ(ただ)青々と(あおあおと)茂る(しげる)夏草だけが(なつくさだけが)風に(かぜに)揺れている(ゆれている)無常観を(むじょうかんお)見事に(みごとに)切り取った(きりとった)のである。",
    "pronunciation": "たび の とじょう、ばしょう は かつて ふじわらさんだい が えいが を ほこった おうしゅうひらいずみ の ち を おとずれた...",
    "question": "奥州平泉の遺跡を訪れた芭蕉が、かつての英雄たちの栄華がすべて消え去った無常の風景を詠んだ有名な俳句は何ですか。",
    "answers": ["「夏草や 兵どもが 夢の 跡」"],
    "wrong_answers": ["「五月雨を集めて早し最上川」", "「閑さや岩にしみ入る蝉の声」", "「蛤のふたみにわかれ行く秋ぞ」"],
    "english": "During the journey, Basho visited Hiraizumi in Mutsu Province, where the three generations of the northern Fujiwara clan had once boasted great prosperity. Looking at the ruins of Yoshitsune and his loyal retainers, which were completely destroyed by war, Basho composed the deeply sorrowful haiku: 'Summer grasses—all that remains of brave warriors' dreams.' It beautifully captured the sense of impermanence, showing that no matter how much glory they achieved, it vanished like a fleeting dream, leaving only the lush green summer grasses rustling in the wind.",
    "japanese": "平泉の地で奥州藤原氏の栄華と源義経の非業の最期をしのび、「夏草や兵どもが夢の跡」の句を詠みます。歴史の儚さと大自然の対比が無常観を醸し出します。",
    "explanation": {
      "en": "The passage explicitly mentions the haiku written at Hiraizumi: '芭蕉は(ばしょうは)「夏草や(なつくさや)兵どもが(つわものどもが)夢の(ゆめの)跡(あと)」というあまりにも(あまりにも)哀切な(あいせつな)俳句を(はいくお)詠んだ(よんだ)'.",
      "ja": "文章の中に「芭蕉は『夏草や 兵どもが 夢の 跡』というあまりにも哀切な俳句を詠んだ」とあります。"
    }
  },
  {
    "id": "gr_n1_178",
    "type": "reading",
    "category": "graded_reader",
    "passage": "出羽の国(でわのくに)へと(へと)入った(はいった)芭蕉は(ばしょうは)、生い茂る(おいしげる)木々に(きぎに)覆われた(おおわれた)険しい(けわしい)山寺である(やまでらである)立石寺を(りっしゃくじお)参詣した(さんけいした)。夕暮れの(ゆうぐれの)なかで(なかで)静寂が(せいじゃくが)山全体を(やまぜんたいお)支配する(しはいする)なか(なか)、芭蕉は(ばしょうは)「閑さや(しずかさや)岩に(いわに)しみ入る(しみいる)蝉の声(せみのこえ)」と詠み上げた(よみあげた)。けたたましく(けたたましく)鳴く(なく)蝉の(せみの)声が(こえが)、むしろ(むしろ)山寺の(やまでらの)圧倒的な(あっとうてきな)静けさを(しずけさお)際立たせ(きわだたせ)、その声が(そのこえが)岩壁の(がんぺきの)奥深くに(おくふかくに)染み込んで(しみこんで)いくような(ような)神秘的な(しんぴてきな)感覚(かんかく)を表現した(ひょうげんした)のである。",
    "pronunciation": "でわのくに へと はいった ばしょう は、おいしげる きぎ に おおわれた けわしい やまでら である りっしゃくじ を さんけいした...",
    "question": "立石寺を訪れた芭蕉が、セミの鳴き声を通じて山寺の圧倒的な静寂と神秘性を巧みに表現した俳句は何ですか。",
    "answers": ["「閑さや岩にしみ入る蝉の声」"],
    "wrong_answers": ["「夏草や兵どもが夢の跡」", "「荒海や佐渡によこたふ天河」", "「行く春や鳥啼き魚の目は泪」"],
    "english": "Entering Dewa Province, Basho visited Ryushakuji (Yamadera), a steep mountain temple covered in lush trees. In the dusk, while stillness dominated the entire mountain, Basho composed: 'Ah, the stillness—sinking into the rocks, the voice of the cicadas.' The loud chirping of the cicadas actually highlighted the overwhelming quietness of the mountain temple, expressing a mystical sensation where the sound seemed to seep deep into the rocky cliffs.",
    "japanese": "出羽の国の名刹・立石寺（山寺）にて。深山幽谷の静寂の中、蝉の声が岩にしみ込んでいくような深遠なる感覚を「閑さや…」と表現しました。",
    "explanation": {
      "en": "The passage states that at Ryushakuji temple, Basho composed the cicada haiku: '芭蕉は(ばしょうは)「閑さや(しずかさや)岩に(いわに)しみ入る(しみいる)蝉の声(せみのこえ)」と詠み上げた(よみあげた)'.",
      "ja": "文章の中に「芭蕉は『閑さや岩にしみ入る蝉の声』と詠み上げた。けたたましく鳴く蝉の声が、むしろ山寺の圧倒的な静けさを際立たせ…」とあります。"
    }
  },
  {
    "id": "gr_n1_179",
    "type": "reading",
    "category": "graded_reader",
    "passage": "さらに(さらに)旅路を(たびじお)進めた(すすめた)芭蕉は(ばしょうは)、日本屈指の(にほんくっしの)急流である(きゅうりゅうである)最上川を(もがみがわお)舟で(ふねで)下った(くだった)。降り続く(ふりつづく)五月雨で(さみだれで)激しく(はげしく)増水した(ぞうすいした)川の(かわの)流れに(ながれに)身を(みを)任せながら(ませながら)、芭蕉は(ばしょうは)「五月雨を(さみだれお)集めて(あつめて)早し(はやし)最上川(もがみがわ)」と豪快な(ごうかいな)句を(くお)詠んだ(よんだ)。降り注ぐ(ふりそそぐ)無数の(むすうの)雨粒を(あまつぶお)その身に(そのみに)集めて(あつめて)、うねりを(うねりお)上げて(あげて)凄まじい(すさまじい)スピードで(すぴーどで)流れる(ながれる)大河の(たいがの)ダイナミックな(だいなみっくな)生命力を(せいめいりょくお)活写した(かっしゃした)ものである。",
    "pronunciation": "さらに たびじ を すすめた ばしょう は、にほんくっし の きゅうりゅう である もがみがわ を ふね で くだった...",
    "question": "最上川を舟で下った芭蕉が、梅雨の増水によって凄まじい勢いで流れる大河の生命力を詠んだ俳句は何ですか。",
    "answers": ["「五月雨を集めて早し最上川」"],
    "wrong_answers": ["「閑さや岩にしみ入る蝉の声」", "「夏草や兵どもが夢の跡」", "「蛤のふたみにわかれ行く秋ぞ」"],
    "english": "Proceeding further on his journey, Basho went down the Mogami River, one of Japan's swiftest currents, by boat. Entrusting himself to the flow of the river, which had risen fiercely from the continuous early summer rain (samidare), Basho composed the dynamic haiku: 'Gathering the rains of May, how swift it flows—Mogami River.' It captured the dynamic vitality of the great river, which collected countless falling raindrops and flowed at a terrifying speed with massive swells.",
    "japanese": "山形の急流・最上川。五月雨の水を一身に集め、うねりながら怒涛の勢いで流れる大河の豪快な生命力を「五月雨を集めて…」と活写します。",
    "explanation": {
      "en": "The passage describes the creation of the Mogami River haiku: '芭蕉は(ばしょうは)「五月雨を(さみだれお)集めて(あつめて)早し(はやし)最上川(もがみがわ)」と豪快な(ごうかいな)句を(くお)詠んだ(よんだ)'.",
      "ja": "文章の中に「芭蕉は『五月雨を集めて早し最上川』と豪快な句を詠んだ。…大河のダイナミックな生命力を活写したものである」とあります。"
    }
  },
  {
    "id": "gr_n1_180",
    "type": "reading",
    "category": "graded_reader",
    "passage": "約(やく)五ヶ月間(ごかげつかん)に(に)及ぶ(およぶ)長い(ながい)みちのくの(みちのくの)旅路は(たびじは)、美濃の国(みののくに)・大垣で(おおがきで)ついに(ついに)終わりを(おわりお)迎えた(むかえた)。芭蕉は(ばしょうは)そこで(そこで)旅の(たびの)無事を(ぶじお)祝って(いわって)くれた(くれた)人々との(ひとびととの)別れを(わかれお)惜しみ(おしみ)、「蛤の(はまぐりの)ふたみに(ふたみに)わかれ行く(わかれゆく)秋ぞ(あきぞ)」という哀愁あふれる(あいしゅうあふれる)結びの(むすびの)句を(くお)残して(のこして)、伊勢の(いせの)二見浦へと(ふたみのうらへと)再び(ふたたび)舟で(ふねで)去っていった(さっていった)。蛤の(はまぐりの)貝殻と(かいがらと)身が(みが)引き裂かれる(ひきさかれる)ように、名残惜しい(なごりおしい)別れと(わかれと)行く秋の(ゆくあきの)寂しさを(さびしさお)重ね合わせた(かさねあわせた)極上の(ごくじょうの)結びである。",
    "pronunciation": "やく ごかげつかん に およぶ ながい みちのく の たびじ は、みののくに おおがき で ついに おわり を むかえた...",
    "question": "『おくのほそ道』の結びにおいて、芭蕉が人々との名残惜しい別れと深まる秋の寂しさを蛤に例えて詠んだ最後の句は何ですか。",
    "answers": ["「蛤のふたみにわかれ行く秋ぞ」"],
    "wrong_answers": ["「行く春や鳥啼き魚の目は泪」", "「夏草や兵どもが夢の跡」", "「閑さや岩にしみ入る蝉の声」"],
    "english": "The long journey of the Deep North, lasting about five months, finally came to an end in Ogaki, Mino Province. Reluctant to part with the people who celebrated his safe return, Basho left the melancholy concluding haiku: 'Reluctant to part, like a clam shell torn from its meat, I set out for Futami as autumn fades.' He then set off by boat again toward Futamiura in Ise. It is an exquisite conclusion overlapping the reluctant farewell and the loneliness of passing autumn with the separation of a clam shell and its meat.",
    "japanese": "約5か月、2400キロに及ぶ東北・北陸の旅は大垣で完結。人々との引き裂かれるような別れを「蛤のふたみにわかれ行く秋ぞ」と詠み、伊勢へと旅立ちます。",
    "explanation": {
      "en": "The passage identifies the final concluding haiku: '芭蕉は(ばしょうは)...「蛤の(はまぐりの)ふたみに(ふたみに)わかれ行く(わかれゆく)秋ぞ(あきぞ)」という哀愁あふれる(あいしゅうあふれる)結びの(むすびの)句を(くお)残して...'.",
      "ja": "文章の中に「『蛤のふたみにわかれ行く秋ぞ』という哀愁あふれる結びの句を残して、伊勢の二見浦へと再び舟で去っていった」とあります。"
    }
  }
];

// ----------------------------------------------------
// Story 37: ごん狐 (新美南吉)
// gr_n1_181 to gr_n1_185
// ----------------------------------------------------
const story37 = [
  {
    "id": "gr_n1_181",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『ごん狐(ごんぎつね)』は、昭和時代(しょうわじだい)に新美南吉(にいみなんきち)によって書かれた(かかれた)、日本の(にほんの)児童文学の(じどうぶんがくの)金字塔である(きんじとうである)。いたずら好きの(いたずらずきの)小狐(こぎつね)・ごんは(ごんは)、人里へ(ひとざとへ)下りては(おりては)悪戯ばかり(いたずらばかり)をして(をして)暮らしていた(くらしていた)。ある秋の(あるあきの)日(ひ)、ごんは(ごんは)村の(むらの)若者である(わかものである)兵十が(ひょうじゅうが)川のなかで(かわのなかで)投網を(とあみお)使って(つかって)一生懸命に(いっしょうけんめいに)魚や(さかなや)大きな(おおきな)鰻を(うなぎお)捕っている(とっている)のを(お)見つけ(みつけ)、からかって(からかって)やろうと(やろうと)捕れた(とれた)獲物を(えものを)すべて(すべて)川へ(かわへ)逃がして(にがして)しまうのだった。",
    "pronunciation": "ごんぎつね は、しょうわじだい に にいみなんきち によって かかれた、にほん の じどうぶんがく の きんじとう である。いたずらずき の...",
    "question": "物語の冒頭において、悪戯好きの小狐ごんが、川で漁をしていた兵十に対して行った身勝手な悪戯は何でしたか。",
    "answers": ["兵十が一生懸命に捕った魚や大きな鰻を、すべて川へ逃がしてしまったこと"],
    "wrong_answers": ["『注文の多い料理店(ちゅうもんのおおいりょうりてん)』の(の)ように、兵十の猟犬を罠にかけて殺し、冷たい山奥で凍えさせたこと", "『ごん狐』の(の)兵十の家に侵入し、火縄銃を盗み出して加助に向けて発砲したこと", "『放浪記(ほうろうき)』の(の)ように、兵十の財布から数銭を盗んでモダンな女給とのデート代に消費したこと"],
    "english": "'Gongitsune' (Gon, the Little Fox) is a monumental work of Japanese children's literature written by Nankichi Niimi in the Showa era. A mischievous little fox named Gon lived making trouble in the village. One autumn day, Gon found a village youth named Hyoju working hard in the river catching fish and a large eel with a cast net, and to tease him, Gon released all the caught prey back into the river.",
    "japanese": "新美南吉の涙なしには読めない傑作童話『ごん狐』。一人ぼっちの悪戯キツネ「ごん」が、川で魚を捕る青年「兵十」の獲物を逃がしてしまう悪戯から物語は動き出します。",
    "explanation": {
      "en": "The passage explains Gon's initial prank: '兵十が(ひょうじゅうが)...捕っている(とっている)のを(お)見つけ(みつけ)、からかって(からかって)やろうと(やろうと)捕れた(とれた)獲物を(えものを)すべて(すべて)川へ(かわへ)逃がして(にがして)しまうのだった'.",
      "ja": "文章の中に「兵十が川のなかで投網を使って一生懸命に魚や大きな鰻を捕っているのを見つけ、からかってやろうと捕れた獲物をすべて川へ逃がしてしまうのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_182",
    "type": "reading",
    "category": "graded_reader",
    "passage": "数日後(すうじつご)、ごんは(ごんは)兵十の(ひょうじゅうの)母親の(ははおやの)葬式を(そうしきお)目撃する(もくげきする)。兵十には(ひょうじゅうには)年老いた(としおいた)母親しか(ははおやしか)おらず、あの(あの)川での(かわでの)鰻は(うなぎは)、病気で(びょうきで)死にかけていた(しかけていた)母親に(ははおやに)食べさせて(たべさせて)精を(せいを)つけさせようと(つけさせようと)必死で(ひっしで)捕ったものだった(とったものだった)のだ。ごんは(ごんは)自分が(じぶんが)しでかした(しでかした)悪戯の(いたずらの)重大さに(じゅうだいさに)気づき(きづき)、「俺は(おれは)なんて(なんて)ひどい(ひどい)ことを(ことを)してしまったんだ(してしまったんだ)」と激しい(はげしい)後悔と(こうかいと)良心の(りょうしんの)呵責に(かしゃくに)打ちのめされる(うちのめされる)のだった。",
    "pronunciation": "すうじつご、ごん は ひょうじゅう の ははおや の そうしき を もくげきする。ひょうじゅう には としおいた...",
    "question": "兵十の母親の葬式を見たごんが、激しい後悔と良心の呵責に打ちのめされた理由は何でしたか。",
    "answers": ["あの時の鰻が、兵十が病気の母親に食べさせようと必死に捕ったものだったと知ったため"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』の(の)お初のように、兵十の母親が心中を遂げて川へ身を投げたと聞いたため", "『耳なし芳一(みみなしほういち)』の(の)ように、母親の幽霊が兵十の耳をちぎり取る場面を目撃したため", "『武士道(ぶしどう)』の(の)教えに背いて、年長者を敬う儀式を徹底的に侮辱してしまったと反省したため"],
    "english": "A few days later, Gon witnessed the funeral of Hyoju's mother. Hyoju had only his elderly mother, and that eel caught in the river had been desperately caught to feed his dying mother to give her strength. Realizing the gravity of his prank, Gon was devastated by intense regret and a guilty conscience, thinking, 'What a terrible thing I have done.'",
    "japanese": "数日後、兵十の母親の葬列を見たごんは、川の鰻が「病気の母に食べさせようとしたもの」だったと知り、取り返しのつかない大罪に激しい良心の呵責を覚えます。",
    "explanation": {
      "en": "Gon realized the tragic consequences of his actions: 'あの(あの)川での(かわでの)鰻は(うなぎは)、病気で(びょうきで)死にかけていた(しかけていた)母親に(ははおやに)食べさせて...捕ったものだった...良心の(りょうしんの)呵責に(かしゃくに)打ちのめされる...'.",
      "ja": "文章の中に「あの川での鰻は、病気で死にかけていた母親に食べさせて精をつけさせようと必死で捕ったものだったのだ。ごんは自分がしでかした悪戯の重大さに気づき…激しい後悔と良心の呵責に打ちのめされるのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_183",
    "type": "reading",
    "category": "graded_reader",
    "passage": "孤独に(こどくに)なった(なった)兵十への(ひょうじゅうへの)せめてもの(せめてもの)償いとして(つぐないとして)、ごんは(ごんは)毎日(まいにち)山奥で(やまおくで)自分で(じぶんで)拾った(ひろった)栗や(くりや)、川で(かわで)捕った(とった)新鮮な(しんせんな)魚(さかな)、そして(および)貴重な(きちょうな)松茸を(まつたけお)抱えて(かかえて)、兵十が(ひょうじゅうが)留守の(るすの)隙に(すきに)こっそりと(こっそりと)家の中に(いえのなかに)投げ入れて(なげいれて)置く(おく)ようになった。ごんは(ごんは)自分の(じぶんの)正体を(しょうたいお)隠した(かくした)まま(まま)、兵十を(ひょうじゅうお)物質的にも(ぶっしつてきにも)精神的にも(せいしんてきにも)支援しようと(しえんしようと)健気に(けなげに)活動を(かつどうお)継続する(けいぞくする)のだった。",
    "pronunciation": "こどく に なった ひょうじゅう へ の せめてもの つぐない として、ごん は まいにち やまおく で じぶん で ひろった くり や...",
    "question": "母親を失い孤独になった兵十に対し、ごんはどのような方法で「せめてもの償い」を毎日続けましたか。",
    "answers": ["兵十の留守の隙に、自分で拾った栗や松茸、新鮮な魚をこっそり家の中に投げ入れた"],
    "wrong_answers": ["『痴人の愛(ちじんのあい)』の(の)譲治のように、毎月の生活費を全て兵十の口座に振り込んで従属した", "『更級日記(さらしなにっき)』の(の)ように、源氏物語の五十余巻を兵十の枕元に匿名でそっと置いた", "『おくのほそ道(おくのほそみち)』の(の)ように、芭蕉の直筆の俳句色紙を兵十の玄関に貼り付けた"],
    "english": "As a small atonement for the now-lonely Hyoju, Gon began to carry chestnuts he gathered deep in the mountains, fresh fish caught in the river, and precious matsutake mushrooms every day, secretly tossing them into Hyoju's house while he was away. Keeping his identity hidden, Gon bravely continued his activities to support Hyoju both materially and spiritually.",
    "japanese": "一人ぼっちの兵十のため、ごんは毎日、山で拾った栗や高級な松茸、川の魚を、兵十が留守の隙を狙ってこっそり家の中に投げ入れてプレゼントし始めます。",
    "explanation": {
      "en": "Gon privately brought supplies to atone: '兵十が(ひょうじゅうが)留守の(るすの)隙に(すきに)こっそりと(こっそりと)家の中に(いえのなかに)投げ入れて(なげいれて)置く(おく)ようになった...'.",
      "ja": "文章の中に「兵十が留守の隙にこっそりと家の中に投げ入れて置くようになった」とあります。"
    }
  },
  {
    "id": "gr_n1_184",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある(ある)日(ひ)、ごんは(ごんは)兵十と(ひょうじゅうと)村の(むらの)男・加助が(かすけが)「毎日(まいにち)誰かが(だれかが)栗や(くりや)松茸を(まつたけお)届けて(とどけて)くれる(くれる)」と話して(はなして)いるのを(お)立ち聞きした(たちぎきした)。加助が(かすけが)「それは(それは)神様の(かみさまの)仕業に(しわざに)違いない(ちがいない)、神様に(かみさまに)感謝(かんしゃ)しなさい」と勧め(すすめ)、兵十が(ひょうじゅうが)「神様(かみさま)、ありがとうございます(ありがとうございます)」と天に(てんに)祈る(いのる)のを(お)見て(みて)、ごんは(ごんは)「俺が(おれが)こんなに(こんなに)苦労して(くろうして)届けている(とどけている)のに、神様ばかり(かみさまばかり)感謝されて(かんしゃされて)つまらないな(つまらないな)」と一抹の(いちまつの)寂しさを(さびしさお)覚える(おぼえる)のだった。",
    "pronunciation": "ある ひ、ごん は ひょうじゅう と むらの おとこ かすけ が まいにち だれかが くり や まつたけ を とどけてくれる...",
    "question": "兵十が加助の勧めに従って「神様、ありがとうございます」と感謝して祈る姿を見て、ごんはどのような気持ちになりましたか。",
    "answers": ["「自分がこんなに苦労して届けているのに、神様ばかり感謝されてつまらない」という一抹の寂しさ"],
    "wrong_answers": ["『外科室(げかしつ)』の(の)雅子夫人のように「麻酔なしでメスを胸に突き刺され、心臓が停止するような絶望感」", "『よだかの星(よだかのほし)』の(の)ように「自分も空へ昇って、青く輝くオリオン座の神様になりたいという強い憧れ」", "『蟹工船(かにこうせん)』の(の)ように「浅川監督の冷酷な資本主義的搾取に対して、加助と共にストライキを企てる闘志」"],
    "english": "One day, Gon overheard Hyoju and a villager named Kasuke talking: 'Someone delivers chestnuts and matsutake mushrooms every day.' When Kasuke suggested, 'That must be the work of God; you must thank God,' and Gon saw Hyoju pray to heaven saying, 'Thank you, God,' Gon felt a touch of loneliness, thinking, 'Even though I am the one taking all this trouble to deliver them, only God gets thanked, which is quite disappointing.'",
    "japanese": "「毎日誰かが栗や松茸をくれる」と話す兵十と友人・加助。加助が「それは神様の仕業だから神に感謝しろ」と言い、兵十が神に祈る姿を見て、ごんは「俺が届けているのにつまらないな」と寂しさを感じます。",
    "explanation": {
      "en": "Gon felt unappreciated when his efforts were attributed to God: '「俺が(おれが)こんなに(こんなに)苦労して(くろうして)届けている(とどけている)のに、神様ばかり(かみさまばかり)感謝されて(かんしゃされて)つまらないな(つまらないな)」...'.",
      "ja": "文章の中に「ごんは『俺がこんなに苦労して届けているのに、神様ばかり感謝されてつまらないな』と一抹の寂しさを覚えるのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_185",
    "type": "reading",
    "category": "graded_reader",
    "passage": "翌日(よくじつ)、ごんが(ごんが)再び(ふたたび)栗を持って(もって)兵十の(ひょうじゅうの)家に(いえに)忍び込もうと(しのびこもうと)したとき(したとき)、気配に(けはいに)気づいた(きづいた)兵十は(ひょうじゅうは)「また(また)キツネが(きつねが)悪戯に(いたずらに)来た(きた)」と勘違いし(かんちがいし)、壁にかかった(かかった)火縄銃で(ひなわじゅうで)ごんを(ごんお)撃ち抜いて(うちぬいて)しまう。倒れた(たおれた)ごんの(ごんの)手元に(てもとに)こぼれた(こぼれた)栗を(くりお)見て(みて)、兵十は(ひょうじゅうは)初めて(はじめて)真実に(しんじつに)気づく(きづく)。「ごん、お前だったのか、いつも(いつも)栗を(くりお)くれたのは(くれたのは)」と泣き崩れる(なきくずれる)兵十に(ひょうじゅうに)、ぐったりした(ぐったりした)ごんは(ごんは)ただ(ただ)目を閉じて(めをとじて)うなずく(うなずく)のだった。日本中で(にほんじゅうで)涙を(なみだお)誘う(さそう)あまりにも(あまりにも)悲劇的な(ひげきてきな)幕切れ(まくぎれ)である。",
    "pronunciation": "よくじつ、ごん が ふたたび くり を もって ひょうじゅう の いえ に しのびこもう と したとき、けはい に きづいた...",
    "question": "兵十が「また悪戯に来た」と勘違いしてごんを撃ち抜いた後、倒れたごんの手元の栗を見て兵十が叫んだ涙を誘うセリフは何ですか。",
    "answers": ["「ごん、お前だったのか、いつも栗をくれたのは」"],
    "wrong_answers": ["「蛤のふたみにわかれ行く秋ぞ」", "「私は麻酔なしでメスを突き刺されても、決してあなたの名前は言いません」", "「ナオミ、君の社交ダンスのドレス代のために、俺は一生奴隷として生きていくよ」"],
    "english": "The next day, when Gon tried to sneak into Hyoju's house again with chestnuts, Hyoju, noticing his presence, mistakenly thought, 'The fox has come to play a prank again,' and shot Gon with the matchlock gun hanging on the wall. Seeing the chestnuts spilled by the fallen Gon, Hyoju finally realized the truth. As Hyoju collapsed in tears, crying, 'Gon, was it you who brought the chestnuts all this time?', the limp Gon just closed his eyes and nodded. An extremely tragic ending that draws tears all over Japan.",
    "japanese": "翌日、再び栗を持って忍び込んだごん。兵十は「また悪戯をしにきた」と勘違いし、火縄銃でごんを撃ち抜きます。倒れたごんの傍らに散らばる栗を見て、兵十は悲しすぎる真実を知り、「ごん、お前だったのか…」と慟哭します。",
    "explanation": {
      "en": "The passage details the famous tragic final dialogue: '「ごん、お前だったのか、いつも(いつも)栗を(くりお)くれたのは(くれたのは)」と泣き崩れる(なきくずれる)兵十に、ぐったりした(ぐったりした)ごんはただ目を閉じてうなずく...'.",
      "ja": "文章の中に「『ごん、お前だったのか、いつも栗をくれたのは』と泣き崩れる兵十に、ぐったりしたごんはただ目を閉じてうなずくのだった」とあります。"
    }
  }
];

// ----------------------------------------------------
// Story 38: 武士道 (新渡戸稲造)
// gr_n1_186 to gr_n1_190
// ----------------------------------------------------
const story38 = [
  {
    "id": "gr_n1_186",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『武士道(ぶしどう)』は、明治時代(めいじじだい)に新渡戸稲造(にとべいなぞう)によって英語で(えいごで)書かれ(かかれ)、世界中で(せかいじゅうで)ベストセラーと(べすとせらーと)なった(なった)日本の(にほんの)思想史の(しそうしの)名著である(めいちょである)。新渡戸は(にとべは)、西洋における(せいようにおける)倫理観や(りんりかんや)道徳の(どうとくの)源泉が(げんせんが)キリスト教(きりすときょう)にある(ある)ならば(ならば)、日本人の(にほんじんの)道徳心の(どうとくしんの)土台は(どだいは)何世紀にも(なんせいきにも)わたって(わたって)受け継がれてきた(うけつがれてきた)「武士道(ぶしどう)」という精神規範(せいしんきはん)にあると(あると)主張し(しゅちょうし)、封建制度が(ほうけんせいどが)消滅した(しょうめつした)現代でも(げんだいでも)なお(なお)日本人の(にほんじんの)潜在意識の(せんざいいしきの)なかに(なかに)息づいている(いきづいている)美徳を(びとくお)克明に(こくめいに)解説した(かいせつした)のである。",
    "pronunciation": "ぶしどう は、めいじじだい に にとべいなぞう によって えいご で かかれ、せかいじゅう で べすとせらー と なった...",
    "question": "新渡戸稲造が『武士道』を執筆した背景において、西洋のキリスト教に対し、日本人の道徳心を支える根源として提示した精神規範は何ですか。",
    "answers": ["何世紀にもわたって受け継がれてきた「武士道」の精神規範"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』の(の)ように、現世の不義理を来世の仏教寺院で心中して解決する悲劇的倫理", "『おくのほそ道(おくのほそみち)』の(の)ように、草庵を他人に売り払って一切の所有を放棄する風雅な旅人精神", "『痴人の愛(ちじんのあい)』の(の)ように、大正モダニズムにおける個人の肉体的快楽と自由奔放な西洋化志向"],
    "english": "'Bushido: The Soul of Japan' is a famous book in Japanese intellectual history, written in English by Inazo Nitobe during the Meiji era and becoming a bestseller worldwide. Nitobe argued that if the source of ethics and morality in the West lies in Christianity, the foundation of Japanese morality lies in the spiritual code of 'Bushido,' which has been handed down over centuries. He systematically explained the virtues that still live in the subconscious of Japanese people today, even after the feudal system has vanished.",
    "japanese": "新渡戸稲造が国際平和のために英語で執筆した『武士道』。西洋の道徳観の源泉がキリスト教であるなら、日本人の倫理的源泉は武士の精神である「武士道」にあると説き明かします。",
    "explanation": {
      "en": "The passage outlines Nitobe's comparison between Western Christianity and Japanese Bushido: '日本人の(にほんじんの)道徳心の(どうとくしんの)土台は...「武士道(ぶしどう)」という精神規範(せいしんきはん)にあると(あると)主張し...'.",
      "ja": "文章の中に「西洋における倫理観や道徳の源泉がキリスト教にあるならば、日本人の道徳心の土台は何世紀にもわたって受け継がれてきた『武士道』という精神規範にあると主張し」とあります。"
    }
  },
  {
    "id": "gr_n1_187",
    "type": "reading",
    "category": "graded_reader",
    "passage": "新渡戸は(にとべは)、武士道の(ぶしどうの)なかで(なかで)最も(もっとも)厳格な(げんかくな)掟である(おきてである)「義(ぎ)（正義・道直(どうちょく)）」と、それを(それを)実行する(じっこうする)勇気である(ゆうきである)「勇(ゆう)」の(の)重要性を(じゅうようせいお)説いた(といた)。「義(ぎ)」とは(とは)、卑怯な(ひきょうな)振る舞いを(ふるまいお)嫌い(きらい)、人間として(にんげんとして)正しい(ただしい)道を(みちお)揺るぎなく(ゆるぎなく)貫く(つらぬく)「骨格(こっかく)」であり(であり)、また(また)「勇(ゆう)」とは(とは)ただ(ただ)暴力を(ぼうりょくお)振るう(ふるう)ことではなく(ことではなく)、「義(ぎ)を(お)貫く(つらぬく)ために(ために)正しい(正しい)行動を(こうどうお)果敢に(かかんに)とる(とる)精神(せいしん)」であり(であり)、「義(ぎ)を見て(みて)なさざるは(なさざるは)勇なきなり(ゆうなきなり)」という論語の(ろんごの)教えに(おしえに)通じる(つうじる)ものである。",
    "pronunciation": "にとべ は、ぶしどう の なか で もっとも げんかくな おきて である ぎ と、それ を じっこうする ゆうき である ゆう...",
    "question": "武士道において、人間として正しい道を揺るぎなく貫く「骨格」とされる美徳と、それを正しく実行する「勇」の定義は何ですか。",
    "answers": ["「義」は正しい道を貫く骨格であり、「勇」は義を貫くために果敢に正しい行動をとる精神である"],
    "wrong_answers": ["『放浪記(ほうろうき)』の(の)ように「義」は一日数銭のパンを盗むことであり、「勇」は夜の工場で賃金闘争を率いること", "『外科室(げかしつ)』の(の)ように「義」は患者に麻酔なしでメスを入れることであり、「勇」は執刀医が術後に即座に自決すること", "『注文の多い料理店(ちゅうもんのおおいりょうりてん)』の(の)ように「義」は塩と酢を体に塗ることであり、「勇」は山猫軒の奥の部屋に丸腰で入ること"],
    "english": "Nitobe preached the importance of 'Rectitude or Justice' (Gi), which is the most strict code in Bushido, and 'Courage' (Yu), the bravery to execute it. 'Rectitude' is the 'backbone' of the warrior, hating cowardly behavior and resolutely following the right path, while 'Courage' is not about mere violence but 'the spirit to boldly take right action to uphold justice,' aligning with the Confucian saying: 'To see what is right and not to do it is want of courage.'",
    "japanese": "武士道の骨格である「義（Justice）」。ずる賢さを排し正しさを貫く意志と、その「義」を正しく成し遂げるための真の勇気「勇（Courage）」の関係性を定義します。",
    "explanation": {
      "en": "The passage defines Gi and Yu: '「義(ぎ)」とは...人間として(にんげんとして)正しい(ただしい)道を(みちお)揺るぎなく(ゆるぎなく)貫く(つらぬく)「骨格」...「勇(ゆう)」とは...「義(ぎ)を(お)貫く(つらぬく)ために(ために)正しい(正しい)行動を(こうどうお)果敢に(かかんに)とる(とる)精神(せいしん)」...'.",
      "ja": "文章の中に「『義』とは、卑怯な振る舞いを嫌い、人間として正しい道を揺るぎなく貫く『骨格』であり、また『勇』とはただ暴力を振るうことではなく、『義を貫くために正しい行動を果敢にとる精神』」とあります。"
    }
  },
  {
    "id": "gr_n1_188",
    "type": "reading",
    "category": "graded_reader",
    "passage": "さらに(さらに)新渡戸は(にとべは)、強者に(きょうしゃに)求められる(もとめられる)究極の(きゅうきょくの)優しさである(やさしさである)「仁(じん)（慈悲・憐れみの心(あわれみのこころ)）」と、他者への(たしゃへの)深い(ふかい)敬意から(けいいから)生じる(しょうじる)「礼(れい)（礼儀(れいぎ)）」を(お)解説した(かいせつした)。「仁(じん)」は(は)絶対的な(ぜったいてきな)権力を(けんりょくお)持つ(もつ)武士が(ぶしが)社会的弱者を(しゃかいてきじゃくしゃお)保護する(ほごする)ための(ための)最高の(さいこうの)美徳であり(びとくであり)、「武士の(ぶしの)情け(なさけ)」という言葉に(ことばに)象徴される(しょうちょうされる)。また(また)「礼(れい)」とは(とは)、単なる(たんなる)形式的な(けいしきてきな)マナーではなく(まなーではなく)、「相手への(あいてへの)思いやりを(おもいやりお)極限まで(きょくげんまで)洗練された(せんれんされた)行動として(こうどうとして)表現する(ひょうげんする)もの」なのである。",
    "pronunciation": "さらに にとべ は、きょうしゃ に もとめられる きゅうきょく の やさしさ である じん と、たしゃ へ の...",
    "question": "武士道において、強者に求められる最高の美徳「仁」と、単なる形式ではない「礼」の本質的な意味は何ですか。",
    "answers": ["「仁」は弱者を守る最高の美徳（武士の情け）であり、「礼」は他者への思いやりを洗練された行動で表すものである"],
    "wrong_answers": ["『痴人の愛(ちじんのあい)』の(の)ナオミのように「仁」は男を誘惑する魔性であり、「礼」は贅沢な洋服のフィッティングマナー", "『おくのほそ道(おくのほそみち)』の(の)ように「仁」は道端の蝉の声を鑑賞することであり、「礼」は別れの挨拶に蛤を贈ること", "『ごん狐(ごんぎつね)』の(の)ように「仁」は兵十の留守に栗を投げ入れることであり、「礼」は火縄銃を撃たれたら目を閉じてうなずくこと"],
    "english": "Furthermore, Nitobe explained 'Benevolence' (Jin), the ultimate kindness required of the strong, and 'Politeness' (Rei), which arises from deep respect for others. 'Benevolence' is the highest virtue for samurai with absolute power to protect the vulnerable, symbolized by the phrase 'samurai's mercy' (bushi no nasake). And 'Politeness' is not mere formal manners, but 'the expression of consideration for others refined into the highest standard of conduct.'",
    "japanese": "強者に課せられた義務としての慈悲「仁（Benevolence）」と、うわべだけの形式ではない、相手への極上の敬意と思いやりを具現化した「礼（Politeness）」を解説します。",
    "explanation": {
      "en": "The passage defines Benevolence and Politeness: '「仁(じん)」は...弱者を(じゃくしゃお)保護する(ほごする)ための(ための)最高の(さいこうの)美徳...「礼(れい)」とは...「相手への(あいてへの)思いやりを(おもいやりお)極限まで(きょくげんまで)洗練された(せんれんされた)行動として(こうどうとして)表現する(ひょうげんする)もの」...'.",
      "ja": "文章の中に「『仁』は絶対的な権力を持つ武士が社会的弱者を保護するための最高の美徳であり、…『礼』とは、単なる形式的なマナーではなく、『相手への思いやりを極限まで洗練された行動として表現するもの』」とあります。"
    }
  },
  {
    "id": "gr_n1_189",
    "type": "reading",
    "category": "graded_reader",
    "passage": "武士道において(ぶしどうにおいて)、命以上に(いのち以上に)価値が(かちが)置かれたのは(おかれたのは)「名誉(めいよ)（自己の尊厳(じこのそんげん)）」と「忠義(ちゅうぎ)（主君への絶対的義務(しゅくんへのぜったいてきぎむ)）」である。武士にとって(ぶしにとって)「不名誉(ふめいよ)」とは(とは)、肉体的な(にくたいてきな)死よりも(しよりも)恐ろしい(おそろしい)精神的破滅であり(せいしんてきはめつであり)、恥を(はじお)知る(しる)心が(こころが)すべての(すべての)善徳の(ぜんとくの)基礎と(きそと)された。また(また)「忠義(ちゅうぎ)」は(は)、個人の(こじんの)利益や(りえきや)感情を(かんじょうお)完全に(かんぜんに)滅し(めし)てでも、国家や(こっかや)主君という(しゅくんという)大義のために(たいぎのために)自己を(じこお)捧げる(ささげる)という、崇高な(すうこうな)克己心(こっきしん)の(の)表現であった(ひょうげんであった)。",
    "pronunciation": "ぶしどう において、いのち いじょう に かち が おかれた のは めいよ と ちゅうぎ である。ぶし にとって...",
    "question": "武士道において、死よりも恐ろしい精神的破滅とされた「不名誉」に対する捉え方と、「忠義」の本来の意味は何ですか。",
    "answers": ["不名誉は恥を知る心に反する精神的破滅であり、忠義は大義のために自己を捧げる崇高な克己心である"],
    "wrong_answers": ["『放浪記(ほう浪記)』のように「不名誉」は工場を解雇されることであり、「忠義」はカフェの主人に借金を返すこと", "『曾根崎心中(そねざきしんじゅう)』のように「不名誉」は偽の借用書で騙されることであり、「忠義」は心中相手と一緒に川に飛び込むこと", "『注文の多い料理店(ちゅうもんのおおいりょうりてん)』のように「不名誉」は帽子を忘れることであり、「忠義」は山猫の命令通りに塩を体に塗ること"],
    "english": "In Bushido, value was placed on 'Honor' (Meiyo) and 'Loyalty' (Chugi) far above physical life. For a samurai, 'dishonor' was a spiritual destruction more terrifying than physical death, and a sense of shame was considered the foundation of all virtues. Also, 'Loyalty' was the expression of a noble self-control, sacrificing personal interests and emotions to dedicate oneself to a greater cause such as the state or the lord.",
    "japanese": "名誉を命よりも重んじる「名誉（Honor）」の美徳と、恥を知る潔さ。そして、利己心を克服し、主君や大義のために自己を捧げる絶対的な義務である「忠義（Loyalty）」の本質を考察します。",
    "explanation": {
      "en": "The passage details the Concepts of Honor and Loyalty: '「不名誉」とは、肉体的な死よりも恐ろしい精神的破滅であり...「忠義」は、個人の利益や感情を完全に滅してでも、大義のために自己を捧げる...崇高な克己心の表現...'.",
      "ja": "文章の中に「『不名誉』とは、肉体的な死よりも恐ろしい精神的破滅であり、恥を知る心がすべての善徳の基礎とされた。また『忠義』は、個人の利益や感情を完全に滅してでも、国家や主君という大義のために自己を捧げるという、崇高な克己心の表現であった」とあります。"
    }
  },
  {
    "id": "gr_n1_190",
    "type": "reading",
    "category": "graded_reader",
    "passage": "最後に(さいごに)新渡戸は(にとべは)、武士道の(ぶしどうの)象徴的(しょうちょうてき)実践である(じっせんである)「切腹(せっぷく)」と、武士の(ぶしの)「教育(きょういく)」を(お)語り(かたり)結んだ(むすんだ)。「切腹(せっぷく)」は(は)、単なる(たんなる)野蛮な(やばんな)自殺ではなく(じさつではなく)、「自己の(じこの)尊厳を(そんげんお)守り(まもり)、魂が(たましいが)宿る(やどる)とされる(とされる)腹を(はらを)切り開いて(きりひらいて)無実や(むじつや)誠意を(せいいお)証明する(しょうめいする)究極の(きゅうきょくの)厳粛な(げんしゅくな)儀式」であった。武士道は(ぶしどうは)消滅した(しょうめつした)が、その(その)高潔な(こうけつな)精神は(せいしんは)「大和魂(やまとだましい)」として(として)永続し(えいぞくし)、世界に(せかいに)誇るべき(ほこるべき)道徳的(どうとくてき)遺産(いさん)なのである。",
    "pronunciation": "さいご に にとべ は、ぶしどう の しょうちょうてき じっせん である せっぷく と、ぶし の きょういく を...",
    "question": "新渡戸稲造が『武士道』の結びにおいて語った、「切腹」という行為が持つ本来の精神的意味は何ですか。",
    "answers": ["自己の尊厳を守り、腹を切り開くことで自己の無実や誠意を証明する究極の厳粛な儀式"],
    "wrong_answers": ["『耳なし芳一(みみなしほういち)』のように、怨霊の武士に両耳を引きちぎられた痛みを忘れるための自己破壊行為", "『おくのほそ道(おくのほそみち)』のように、旅先で病気になりこれ以上歩けなくなった時に行う野宿の代わりの行為", "『女生徒(じょせいと)』のように、朝の目覚めの憂鬱から逃れて美しいロマンスの妄想のまま眠り続けるための自傷行為"],
    "english": "Finally, Nitobe concluded by discussing 'Seppuku' (harakiri), the symbolic practice of Bushido, and the education of samurai. 'Seppuku' was not mere barbaric suicide but an extremely solemn ceremony to protect one's honor and prove innocence or sincerity by cutting open the abdomen, where the soul was believed to reside. Although the samurai class has vanished, its noble spirit lives on as 'Yamato-damashii,' remaining a moral heritage that Japan should present proudly to the world.",
    "japanese": "自ら魂が宿る「腹」を割り、至高の誠意と身の潔白を示す儀式としての「切腹（Seppuku）」。武士道が消え去った現代の日本社会にも、その道徳的DNAは「大和魂」として静かに息づいていると結論づけます。",
    "explanation": {
      "en": "The passage details the solemn spiritual meaning behind Seppuku: '「自己の(じこの)尊厳を(そんげんお)守り、魂が(たましいが)宿るとされる腹を切り開いて無実や誠意を証明する究極の厳粛な儀式」...'.",
      "ja": "文章の中に「『切腹』は、単なる野蛮な自殺ではなく、『自己の尊厳を守り、魂が宿るとされる腹を切り開いて無実や誠意を証明する究極の厳粛な儀式』であった」とあります。"
    }
  }
];

// ----------------------------------------------------
// Story 39: よだかの星 (宮沢賢治)
// gr_n1_191 to gr_n1_195
// ----------------------------------------------------
const story39 = [
  {
    "id": "gr_n1_191",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『よだかの星(よだかのほし)』は、大正時代(たいしょうじだい)に宮沢賢治(みやざわけんじ)によって書かれた(かかれた)、他者への(たしゃへの)自己犠牲(じこぎせい)と(と)魂の(たましいの)救済を(きゅうさいお)描いた(えがいた)極めて(きわめて)象徴的な(しょうちょうてきな)童話の(どうわの)名作である(めいさくである)。「よだか」は(は)、顔が(かおが)味噌を(みそお)つけた(つけた)ように(ように)斑で(まだらで)、平べったくて(ひらべったくて)不細工な(ぶさいくな)ため、美しい(うつくしい)カワセミや(かわせみや)ハチドリといった(はちどりといった)他の(ほかの)鳥たちから(とりたちから)「こんなに(こんなに)醜い(みにくい)鳥は(とりは)いない」と(と)蔑まれ(さげすまれ)、激しい(はげしい)いじめと(いじめと)孤独の(こどくの)なかで(なかで)暮らして(くらして)いた。",
    "pronunciation": "よだかのほし は、たいしょうじだい に みやざわけんじ によって かかれた、たしゃ へ の じこぎせい と...",
    "question": "物語の冒頭において、「よだか」が他の鳥たち（カワセミやハチドリなど）から激しく蔑まれ、いじめられていた理由は何でしたか。",
    "answers": ["顔が味噌をつけたように斑で、平べったくて容姿が醜かったため"],
    "wrong_answers": ["『注文の多い料理店(ちゅうもんのおおいりょうりてん)』のように、西洋料理店に入って他人の注文を全て勝手に食べてしまったため", "『武士道(ぶしどう)』の(の)教えに反して、卑怯な戦い方で主君を騙し不名誉な精神的破滅を招いたため", "『痴人の愛(ちじんのあい)』の(の)ナオミのように、ダンスホールで他の鳥たちを誘惑し、家計を破綻させたため"],
    "english": "'The Nighthawk Star' (Yodaka no Hoshi) is a highly symbolic masterpiece of fairy tales written by Kenji Miyazawa during the Taisho period, depicting self-sacrifice and spiritual salvation. The nighthawk (Yodaka) had a flat, ugly face, mottled as if smeared with miso, and because of this, he was despised by other beautiful birds like the kingfisher and the hummingbird, who said, 'There is no bird as ugly as this,' leaving him to live in severe bullying and loneliness.",
    "japanese": "宮沢賢治による魂の感動作『よだかの星』。顔が平べったく斑で醜い「よだか」は、その容姿のせいで美しいハチドリやカワセミらからいじめられ、深い孤独の中にいました。",
    "explanation": {
      "en": "The passage describes the physical appearance and social exclusion of Yodaka: '顔が(かおが)味噌を(みそお)つけた(つけた)ように(ように)斑で(まだらで)...他の(ほかの)鳥たちから(とりたちから)...蔑まれ...'.",
      "ja": "文章の中に「『よだか』は、顔が味噌をつけたように斑で、平べったくて不細工なため、美しいカワセミやハチドリといった他の鳥たちから『こんなに醜い鳥はいない』と蔑まれ」とあります。"
    }
  },
  {
    "id": "gr_n1_192",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある(ある)日(ひ)、鳥たちの(とりたちの)王様(おうさま)を(お)自負する(じふする)乱暴な(らんぼうな)「鷹(たか)」が(が)よだかのもとへ(もとへ)やってきて(やってきて)、「お前の(おまえの)名前は(なまえは)『よだか（夜の鷹）』となって(となって)いるが、俺の(おれの)『鷹(たか)』の(の)名前を(なまえお)盗む(ぬすむ)とは(とは)生意気だ(なまいきだ)。明日の(あすの)朝までに(あさまでに)『市蔵(いちぞう)』という(という)名前に(なまえに)改名(かいめい)し、首から(くびから)名札を(なふだお)下げて(さげて)村を(むらを)回らなければ(まわらなければ)爪で(つめで)引き裂いて(ひきさいて)殺す(ころす)」と恐ろしい(おそろしい)脅迫を(きょうはくお)受ける(うける)のだった。",
    "pronunciation": "ある ひ、とりたち の おうさま を じふする らんぼうな たか が よだか の もと へ やってきて...",
    "question": "乱暴な鷹がよだかのもとに現れ、自分の「鷹」という名前を盗んでいる生意気な態度に対する罰として要求した恐ろしい脅迫内容は何でしたか。",
    "answers": ["「市蔵」という名前に改名し、名札を首から下げて回らなければ引き裂いて殺すという要求"],
    "wrong_answers": ["「ナオミ」という名前に改名し、譲治の家で毎日英語と社交ダンスのレッスンを受けろという要求", "「兵十」という名前に改名し、毎日川で投網を使って大きな鰻を捕って母親に食べさせろという要求", "「松尾芭蕉」と名乗り、深川の草庵を他人に譲って直ちにみちのくへ徒歩で旅立てという要求"],
    "english": "One day, a violent hawk who prided himself as the king of birds came to Yodaka and threatened him: 'Your name is 'Yodaka' (Night Hawk), but it is insolent of you to steal my 'Hawk' name. If you do not rename yourself 'Ichizo' by tomorrow morning and walk around the village hanging a name tag from your neck, I will rip you apart with my claws and kill you.'",
    "japanese": "乱暴な鳥の王者「鷹」から、「鷹のネームバリューを汚すな」と因縁をつけられたよだか。「『市蔵』という名前に改名し、首に看板をかけて練り歩け。さもなくば殺す」と強要されます。",
    "explanation": {
      "en": "The hawk delivered a brutal ultimatum to change Yodaka's name: '「明日の(あすの)朝までに(あさまでに)『市蔵(いちぞう)』という(という)名前に(なまえに)改名(かいめい)し...まわらなければ爪で引き裂いて殺す」...'.",
      "ja": "文章の中に「『市蔵』という名前に改名し、首から名札を下げて村を回らなければ爪で引き裂いて殺す』という恐ろしい脅迫を受けるのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_193",
    "type": "reading",
    "category": "graded_reader",
    "passage": "逃げ場を(にげばお)失った(うしなった)よだかは(よだかは)、夜空を(よぞらお)飛びながら(とびながら)自分が(じぶんが)生きる(いきる)ために(ために)毎晩(まいばん)無数の(むすうの)羽虫を(はむしお)口に(くちに)入れて(いれて)殺して(ころして)いる(いる)事実に(じじつに)突然(とつぜん)気づき(きづき)、「俺は(おれは)鷹から(たかから)いじめられて(いじめられて)辛い(つらい)のに、自分も(じぶんも)虫たちを(むしたちお)殺して(ころして)生きている(いきている)。なんて(なんて)悲しく(かなしく)醜い(みにくい)ことだろう(ことだろう)」と、他者の(たしゃの)命を(いのちお)搾取する(さくしゅする)生物としての(せいぶつとしての)絶対的な(ぜったいてきな)罪悪感(ざいあくかん)に(に)胸を(むねお)締め付けられ(しめつけられ)、生きる(いきる)気力を(きりょくお)完全に(かんぜんに)失ってしまう(うしなってしまう)のだった。",
    "pronunciation": "にげば を うしなった よだか は、よぞら を とびながら じぶん が いきる ために まいばん...",
    "question": "生きる気力を失ったよだかが、鷹からのいじめを契機に気づいた、他者の命を搾取して生きる生物としての「罪悪感」とは何でしたか。",
    "answers": ["自分がいじめられて辛いと言いながら、毎晩無数の羽虫を殺して食べて生きているという事実"],
    "wrong_answers": ["自分が曾根崎の森でお初を騙し、九平次から奪った金で贅沢に暮らしているという事実", "自分が西洋料理の山猫軒を経営し、紳士たちを肉として調理して食べようとしているという事実", "自分が名誉ある武士道の掟を破り、主君への忠義を忘れて切腹すら恐れて逃げ回っているという事実"],
    "english": "Left with no place to run, Yodaka, while flying in the night sky, suddenly realized the fact that he killed countless tiny winged insects every night in order to survive: 'Even though I am suffering from being bullied by the hawk, I too am killing insects to live. How sad and ugly this is!' Oppressed by the absolute guilt of being a creature that exploits the lives of others, he completely lost the will to live.",
    "japanese": "追いつめられたよだかは、夜空で虫を食べている最中、「自分はいじめられて苦しんでいるのに、自分自身も毎晩たくさんの虫を殺して生きている」という生物的罪悪感に直面し、絶望します。",
    "explanation": {
      "en": "Yodaka felt deep existential guilt over eating insects: '「俺は(おれは)鷹から(たかから)いじめられて(いじめられて)辛い(つらい)のに、自分も(じぶんも)虫たちを(むしたちお)殺して(ころして)生きている...」...'.",
      "ja": "文章の中に「自分が生きるために毎晩無数の羽虫を口に入れて殺している事実に突然気づき、『俺は鷹からいじめられて辛いのに、自分も虫たちを殺して生きている。なんて悲しく醜いことだろう』と、他者の命を搾取する生物としての絶対的な罪悪感に胸を締め付けられ」とあります。"
    }
  },
  {
    "id": "gr_n1_194",
    "type": "reading",
    "category": "graded_reader",
    "passage": "よだかは(よだかは)「もう(もう)生き物の(いきものの)命を(いのちお)奪いたくない(うばいたくない)。星になって(ほしになって)夜空を(よぞらお)照らそう(てらそう)」と決意し(けついし)、高く(たかく)空へと(そらへと)舞い上がった(まいあがった)。彼は(かれは)太陽や(たいようや)、夜空の(よぞらの)美しい(うつくしい)星々である(ほしぼしである)「オリオン座(おりおんざ)」や(や)「大犬座(おおいぬざ)の(の)シリウス(しりうす)」などに(などに)「どうか(どうか)私を(わたしを)あなたの(あなたの)ところへ(ところへ)連れて行って(つれていって)ください」と(と)涙ながらに(なみだながらに)懇願した(こんがんした)が、星たちは(ほしたちは)「お前のような(おまえのような)醜い(みにくい)鳥が(とりが)来る(くる)場所ではない(ばしょではない)」と、冷酷に(れいこくに)拒絶する(きょぜつする)のだった。",
    "pronunciation": "よだか は もう いきもの の いのち を うばいたくない。ほし に なって よぞら を てらそう と...",
    "question": "よだかが「星になって夜空を照らそう」と夜空に舞い上がり、オリオン座やシリウスに涙ながらにお願いしたことと、それに対する星たちの返答は何でしたか。",
    "answers": ["「自分を星々の場所へ連れて行ってほしい」と頼んだが、醜い鳥が来る場所ではないと冷酷に拒絶された"],
    "wrong_answers": ["「自分をみちのくの旅人にしてほしい」と頼んだが、蛤の殻がないと旅立てないと拒絶された", "「自分に武士道の名誉を与えてほしい」と頼んだが、切腹の儀式を行わなければ認められないと拒絶された", "「自分をナオミのようなモダンガールの美貌にしてほしい」と頼んだが、英語のレッスンが足りないと拒絶された"],
    "english": "Yodaka resolved, 'I don't want to take the lives of living creatures anymore. I will become a star and light up the night sky,' and soared high into the sky. He tearfully begged the sun and the beautiful stars of the night sky, like Orion and Sirius of the Great Dog: 'Please take me to your place.' However, the stars coldly rejected him, saying, 'This is not a place for an ugly bird like you to come.'",
    "japanese": "「もう虫を殺したくない。星になって夜空を照らそう」と上空へ飛び立つよだか。太陽やオリオン、シリウスなどの星たちに「自分を連れて行って」と懇願しますが、冷たく拒絶されます。",
    "explanation": {
      "en": "The stars refused Yodaka's tearful request: '「どうか(どうか)私を(わたしを)あなたの(あなたの)ところへ(ところへ)連れて行って(つれていって)ください」...星たちは(ほしたちは)「お前のような(おまえのような)醜い(みにくい)鳥が(とりが)来る(くる)場所ではない(ばしょではない)」と...'.",
      "ja": "文章の中に「星々に『どうか私をあなたのところへ連れて行ってください』と涙ながらに懇願したが、星たちは『お前のような醜い鳥が来る場所ではない』と、冷酷に拒絶するのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_195",
    "type": "reading",
    "category": "graded_reader",
    "passage": "絶望した(ぜつぼうした)よだかは(よだかは)、自分の(じぶんの)力で(ちからで)どこまでも(どこまでも)天高く(てんたかく)上り続け(のぼりつづけ)、やがて(やがて)全身が(ぜんしんが)凍りつき(こおりつき)、激しい(はげしい)上昇の(じょうしょうの)果てに(はてに)燐の(りんの)火となって(ひとなって)燃え上がった(もえあがった)。そして(そして)彼は(かれは)カシオペア座の(かしおぺあざの)隣で(となりで)、青く(あおく)美しく(うつくしく)輝き続ける(かがやきつづける)「よだかの星(よだかのほし)」となり(となり)、永遠に(えいえんに)夜空を(よぞらお)優しく(やさしく)照らす(てらす)存在(そんざい)へと(へと)昇華した(しょうかした)のである。賢治が(けんじが)描く(えがく)、最も(もっとも)崇高で(すうこうで)悲しくも(かなしくも)美しい(うつくしい)魂の(たましいの)救済である。",
    "pronunciation": "ぜつぼう した よだか は、じぶん の ちから で どこまでも てんたかく のぼりつづけ、やがて ぜんしん が...",
    "question": "極限まで天高く上り続けたよだかが、全身が凍りついた上昇の果てに到達した、物語の感動的な結末は何ですか。",
    "answers": ["全身が燃え上がり、カシオペア座の隣で青く美しく輝き続ける「よだかの星」になった"],
    "wrong_answers": ["『ごん狐(ごんぎつね)』のように、兵十の火縄銃で撃たれてぐったりと目を閉じるキツネになった", "『更級日記(さらしなにっき)』のように、等身大の仏像の前で物語ばかり読んで後悔する晩年を送る少女になった", "『おくのほそ道(おくのほそみち)』のように、美濃の大垣で人々と蛤を引き裂いて別れを惜しむ旅人になった"],
    "english": "The despondent Yodaka continued to rise high into the heavens on his own, his entire body eventually freezing, and at the end of his intense ascent, he burst into a flame of phosphorus. He became 'the Nighthawk Star,' shining beautifully and blue next to Cassiopeia, sublimated into an existence that gently illuminates the night sky forever. It is the most noble, sad, and beautiful salvation of the soul depicted by Kenji.",
    "japanese": "どこまでも上昇し続け、限界を迎えたよだかは、ついに燐の火となって静かに燃え上がります。そしてカシオペア座の隣で青く輝く「よだかの星」となり、永遠に夜空を照らし続けます。",
    "explanation": {
      "en": "Yodaka combusted and transformed into a beautiful star: '燐の(りんの)火となって(ひとなって)燃え上がった(もえあがった)。そして...青く(あおく)美しく(うつくしく)輝き続ける(かがやきつづける)「よだかの星(よだかのほし)」となり...'.",
      "ja": "文章の中に「燐の火となって燃え上がった。そして彼はカシオペア座の隣で、青く美しく輝き続ける『よだかの星』となり、永遠に夜空を優しく照らす存在へと昇華したのである」とあります。"
    }
  }
];

// ----------------------------------------------------
// Story 40: 女生徒 (太宰治)
// gr_n1_196 to gr_n1_200
// ----------------------------------------------------
const story40 = [
  {
    "id": "gr_n1_196",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『女生徒(じょせいと)』は、昭和時代(しょうわじだい)に太宰治(だざいおさむ)によって書かれた(かかれた)、思春期の(ししゅんきの)少女の(しょうじょの)一日を(いちにちお)一人称の(いちにんしょうの)意識の流れ(いしきのながれ)で描いた(えがいた)近代日本文学の(きんだいにほんぶんがくの)傑作である(けっさくである)。「朝(あさ)、目を(めを)覚ます(さます)ときの(ときの)気持ちは(きもちは)、やっぱり(やっぱり)面白い(おもしろい)」という書き出しで(かきだしで)始まる(はじまる)この小説(しょうせつ)は、目覚めと(めざめと)同時に(どうじに)襲いかかる(おそいかかる)何とも言えない(なんともいえない)憂鬱と(ゆううつと)、現実を(げんじつお)直視する(ちょくしする)ことの(ことの)「自己嫌悪(じこけんお)」や(や)「虚無感(きょむかん)」を、少女特有の(しょうじょとくゆうの)瑞々しい(みずみずしい)感性で(かんせいで)極めて(きわめて)リアルに(りあるに)表現して(ひょうげんして)いる。",
    "pronunciation": "じょせいと は、しょうわじだい に だざいおさむ によって かかれた、ししゅんき の しょうじょ の いちにち を...",
    "question": "『女生徒』の物語の始まりにおいて、朝目覚めた瞬間に少女の心を襲う、太宰治がリアルに活写した感情は何ですか。",
    "answers": ["現実を直視することの自己嫌悪や、何とも言えない憂鬱と虚無感"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』のように、曾根崎の森の松の木の下でお初と一緒に喉を突いて心中したいという強い愛着", "『武士道(ぶしどう)』のように、恥を知る心がすべての善徳の基礎であり、主君に忠義を尽くして切腹せねばならないという義務感", "『ごん狐(ごんぎつね)』のように、兵十の留守に栗や松茸をこっそり投げ入れる悪戯への興奮と楽しさ"],
    "english": "'Schoolgirl' (Joseito) is a masterpiece of modern Japanese literature written by Osamu Dazai during the Showa era, depicting a single day of an adolescent girl using a first-person stream of consciousness. Starting with 'The feeling of waking up in the morning is, after all, interesting,' this novel extremely realistically expresses the indescribable melancholy, self-hatred, and emptiness of facing reality through the fresh sensitivity unique to a young girl.",
    "japanese": "太宰治が女子学生の日記をもとに、思春期特有の揺れ動く少女の心理を一人称で描いた『女生徒』。朝起きた瞬間のアンニュイな憂鬱と、現実を前にした自己嫌悪の描写で幕を開けます。",
    "explanation": {
      "en": "The passage details the complex emotions experienced by the girl upon waking: '目覚めと(めざめと)同時に(どうじに)襲いかかる(おそいかかる)何とも言えない(なんともいえない)憂鬱と...「自己嫌悪(じこけんお)」や「虚無感(きょむかん)」...'.",
      "ja": "文章の中に「目覚めと同時に襲いかかる何とも言えない憂鬱と、現実を直視することの『自己嫌悪』や『虚無感』を、少女特有の瑞々しい感性で極めてリアルに表現している」とあります。"
    }
  },
  {
    "id": "gr_n1_197",
    "type": "reading",
    "category": "graded_reader",
    "passage": "通学の(つうがくの)電車の中で(でんしゃのなかで)、少女は(しょうじょは)乗客たちの(じょうきゃくたちの)服装や(ふくそうや)表情を(ひょうじょうお)観察(かんさつ)し、世間の(せけんの)大人たちの(おとなたちの)「虚栄心(きょえいしん)」や(や)「醜さ(みにくさ)」に対して(たいして)辛辣な(しんらつな)批判を(ひはんお)心の中で(こころのなかで)展開する(てんかいする)。しかし、同時に(どうじに)自分自身も(じぶんじしんも)その(その)世俗的な(せぞくてきな)醜さから(みにくさから)逃れられない(のがれられない)ことを(ことを)知って(しって)おり、美しいもの(うつくしいもの)や(や)理想的な(りそうてきな)気高さへ(けだかさへ)の(の)強い(つよい)憧れと(ああこがれと)、自分の(じぶんの)矮小さに(わいしょうさに)苦しむ(くるしむ)という、二面性の(にめんせいの)葛藤が(かっとうが)描かれる(えがかれる)。",
    "pronunciation": "つうがく の でんしゃ の なか で、しょうじょ は じょうきゃく たち の ふくそう や ひょうじょう を かんさつ し...",
    "question": "通学電車の中で周囲の大人たちを観察した少女が、心の中で展開した辛辣な批判と、彼女自身が抱えた葛藤は何でしたか。",
    "answers": ["大人たちの虚栄心を批判しつつ、自分もその世俗的な醜さから逃れられず理想との間で葛藤すること"],
    "wrong_answers": ["『おくのほそ道(おくのほそみち)』の芭蕉のように「最上川の急流に比べて大人の歩みが遅すぎる」という批判と葛藤", "『よだかの星(よだかのほし)』のように「大人たちは毎晩無数の羽虫を殺して食べているのに罪悪感がない」という批判と葛藤", "『痴人の愛(ちじんのあい)』の譲治のように「大人たちがナオミに社交ダンスの代金を支払うべきだ」という要求と葛藤"],
    "english": "Inside the commuter train, the girl observes the passengers' clothing and expressions, launching a bitter mental critique against the 'vanity' and 'ugliness' of societal adults. However, at the same time, she knows that she herself cannot escape that mundane ugliness, depicting the conflict of two-sidedness: a strong longing for beautiful things and ideal nobility, paired with suffering from her own smallness.",
    "japanese": "通学電車の中で、周囲の大人たちの「虚栄心」や「妥協」を冷ややかに観察する少女。しかし自身もまたその世俗的な醜さから逃れられないというジレンマに葛藤します。",
    "explanation": {
      "en": "The passage details the inner conflict between her high ideals and reality: '世間の(せけんの)大人たちの(おとなたちの)「虚栄心」や「醜さ」に対して(たいして)辛辣な(しんらつな)批判...自分自身も(じぶんじしんも)その世俗的な醜さから逃れられない...'.",
      "ja": "文章の中に「世間の大人たちの『虚栄心』や『醜さ』に対して辛辣な批判を心の中で展開する。しかし、同時に自分自身もその世俗的な醜さから逃れられないことを知っており…」とあります。"
    }
  },
  {
    "id": "gr_n1_198",
    "type": "reading",
    "category": "graded_reader",
    "passage": "家に(いえに)戻った(もどった)少女は(しょうじょは)、父親を(ちちおやお)亡くして(なくして)から(から)どこか(どこか)弱々しく(よわよわしく)なり(なり)、世間体を(せけんていお)気にするようになった(きにするようになった)母親の(ははおやの)態度に(たいどに)対して(たいして)、複雑な(ふくざつな)愛情と(あいじょうと)苛立ちを(いらだちお)抱く(いだく)。母の(ははの)俗っぽさが(ぞくっぽさが)嫌いでありながら(きらいでありながら)も、その(その)母親を(ははおやお)深く(ふかく)愛して(あいして)おり、自分が(じぶんが)大人に(おとなに)なることで(なることで)この(この)壊れかけた(こわれかけた)家庭の(かていの)静かな(しずかな)日常を(にちじょうお)壊したくない(こわしたくない)という、思春期ならではの(ししゅんきならではの)家庭内の(かていないの)繊細な(せんさいな)観察が(かんさつが)綴られる(つづられる)。",
    "pronunciation": "いえ に もどった しょうじょ は、ちちおや を なくしてから どこか よわよわしく なり...",
    "question": "父親を亡くした後の家庭において、少女が母親に対して抱いていた「複雑な感情」の具体的な中身は何ですか。",
    "answers": ["母の世俗的な態度に苛立ちを覚えつつも、深く愛しており家庭の日常を壊したくないという繊細な想い"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』のように、母を騙した九平次を一緒に曾根崎の森へ連れて行って喉を突かせたいという復讐心", "『ごん狐(ごんぎつね)』のように、母の病気に精をつけさせるために川で大きな鰻を盗んで毎日食べさせたいという義務感", "『更級日記(さらしなにっき)』のように、等身大の仏像を売って源氏物語の五十余巻を母にプレゼントしたいという熱意"],
    "english": "Returning home, the girl harbors a complex mix of affection and irritation toward her mother, who has become somewhat weak and overly concerned with social appearance since losing the father. Although she dislikes her mother's mundane nature, she deeply loves her and does not want to disrupt the quiet daily life of this fragile family by growing up, chronicling the delicate observation within the family unique to adolescence.",
    "japanese": "父親亡き後の家庭。世間を気にして卑屈になりつつある母親に対し、その俗っぽさに苛立ちながらも、崩れそうな平穏を優しく守りたいという深い愛情を抱く様子を描きます。",
    "explanation": {
      "en": "The passage details the girl's mixed feelings toward her mother: '母の(ははの)俗っぽさが(ぞくっぽさが)嫌いでありながら(きらいでありながら)も、その(その)母親を(ははおやお)深く(ふかく)愛して(あいして)おり...家庭の(かていの)静かな(しずかな)日常を(にちじょうお)壊したくない...'.",
      "ja": "文章の中に「母の俗っぽさが嫌いでありながらも、その母親を深く愛しており、自分が大人になることでこの壊れかけた家庭の静かな日常を壊したくないという…」とあります。"
    }
  },
  {
    "id": "gr_n1_199",
    "type": "reading",
    "category": "graded_reader",
    "passage": "夕暮れ時(ゆうぐれどき)、庭を(にわお)見つめながら(みつめながら)少女は(しょうじょは)「私たちは(わたしたちは)ただ(ただ)美しい(うつくしい)理想の(りそうの)幸福だけを(こうふくだけお)求めて(もとめて)いるのに、大人は(おとなは)それを(それを)『わがまま(わがまま)』と笑い(わらい)、妥協の(だきょうの)人生を(じんせいお)押し付けてくる(おしつけてくる)」と(と)感傷的に(かんしょうてきに)考える(かんがえる)。いつかは(いつかは)自分も(じぶんも)夢を(ゆめお)失い(うしない)、退屈で(たいくつで)世俗的な(せぞくてきな)大人に(おとなに)なってしまうの(なってしまうの)だろうかという(だろうかという)底知れない(そこしれない)恐怖と(きょうふと)諦念が(ていねんが)、美しい(うつくしい)夕闇の(ゆうやみの)グラデーションの(ぐらでーしょんの)なかに(なかに)溶けていく(とけていく)のだった。",
    "pronunciation": "ゆうぐれどき、にわ を みつめながら しょうじょ は わたしたち は ただ うつくしい りそう の...",
    "question": "夕暮れ時に少女が抱いた、大人たちから「わがまま」と笑われる美しい理想と、自分自身の将来に対する底知れない恐怖は何ですか。",
    "answers": ["理想の幸福を求めているのに笑われ、いつか自分も夢を失った退屈な大人になるのではないかという恐怖"],
    "wrong_answers": ["『武士道(ぶしどう)』の掟に従って切腹をしなければ、世界中から野蛮な人種とみなされてしまうのではないかという恐怖", "『おくのほそ道(おくのほそみち)』のように、旅先で五月雨に打たれ最上川で舟から転落して水死するのではないかという恐怖", "『ごん狐(ごんぎつね)』のように、兵十に悪戯狐と誤解されて火縄銃で撃ち抜かれてしまうのではないかという恐怖"],
    "english": "At dusk, looking at the garden, the girl thinks sentimentally, 'We are only seeking beautiful, ideal happiness, but adults laugh at it as 'selfishness' and force a life of compromise upon us.' A bottomless fear and resignation that she too might eventually lose her dreams and become a boring, mundane adult melt into the beautiful gradation of the twilight.",
    "japanese": "「私たちは美しい理想の幸福がほしいだけなのに、大人はそれを『わがまま』と呼ぶ」。やがて自分も世俗に妥協したつまらない大人になってしまうのかという恐怖が、美しい黄昏の景色に重なります。",
    "explanation": {
      "en": "The passage details the girl's melancholy reflections on growing up and losing her ideals: '「私たちは(わたしたちは)ただ(ただ)美しい理想の幸福だけを求めているのに...いつかは自分も夢を失い、退屈で世俗的な大人になってしまうのではないかという...底知れない恐怖...'.",
      "ja": "文章の中に「『私たちはただ美しい理想の幸福だけを求めているのに、大人はそれをわがままと笑い、妥協の人生を押し付けてくる』と感傷的に考える。いつかは自分も夢を失い、退屈で世俗的な大人になってしまうのだろうかという底知れない恐怖…」とあります。"
    }
  },
  {
    "id": "gr_n1_200",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ベッドに(べっどに)入り(はいり)、眠りに(ねむりに)就く(つく)直前(ちょくぜん)に(に)、少女は(しょうじょは)「明日も(あしたも)また(また)同じような(おなじような)一日が(いちにちが)始まる(はじまる)のだろう」と(と)静かに(しずかに)諦め(あきらめ)ながらも、「それでも(それでも)どうか(どうか)良い(よい)明日であって(あしたであって)ほしい(ほしい)」と祈るように(いのるように)目を閉じる(めをとじる)。「おやすみなさい。私は(わたしは)王子さまの(おうじさまの)いない(いない)シンデレラ(しんでれら)。東京の(とうきょうの)どこに(どこに)いるか(いるか)ご存じですか(ごぞんじですか)。もう(もう)二度と(にどと)お目にかかりません(おめにかかりません)」というあまりにも(あまりにも)ロマンチックで(ろまんちっくで)切ない(せつない)独白で(どくはくで)幕を閉じる(まくおとじる)傑作である。",
    "pronunciation": "べっど に はいり、ねむり に つく ちょくぜん に、しょうじょ は あした も また おなじような...",
    "question": "『女生徒』の結びにおいて、ベッドの中で目を閉じた少女が静かに諦めつつも祈ったことと、小説を締めくくるあまりにも有名な独白は何ですか。",
    "answers": ["「良い明日であってほしい」と祈り、「おやすみなさい。私は王子さまのいないシンデレラ…」と独白した"],
    "wrong_answers": ["「どうか蛤のふたみにわかれ行く秋が来ないように」と祈り、「私はみちのくの旅人…」と独白した", "「どうか兵十が私の栗に気づいてくれますように」と祈り、「私はぐったりと目を閉じるごん狐…」と独白した", "「どうか高峰医師の麻酔なしの手術が成功しますように」と祈り、「私は彼を愛して死にます…」と独白した"],
    "english": "Just before falling asleep in bed, the girl quietly resigns, 'Tomorrow, another similar day will probably begin,' yet closes her eyes as if praying, 'Still, please let it be a good tomorrow.' The masterpiece closes with the extremely romantic and painful monologue: 'Good night. I am Cinderella without a prince. Do you know where I am in Tokyo? We shall never meet again.'",
    "japanese": "夜、ベッドの中で「明日もまた同じ日が始まる」と諦めつつ、「それでも良い明日であってほしい」と願う少女。「おやすみなさい。私は王子さまのいないシンデレラ…」という哀愁漂う名独白で物語は完結します。",
    "explanation": {
      "en": "The novel closes with the girl's quiet prayer and romantic final monologue: '「おやすみなさい。私は(わたしは)王子さまの(おうじさまの)いない(いない)シンデレラ...もう二度とお目にかかりません」というあまりにもロマンチックで切ない独白...'.",
      "ja": "文章の中に「『それでもどうか良い明日であってほしい』と祈るように目を閉じる。『おやすみなさい。私は王子さまのいないシンデレラ。…もう二度とお目にかかりません』というあまりにもロマンチックで切ない独白で幕を閉じる」とあります。"
    }
  }
];

// Append stories to N1 cache
cache.n1["36"] = story36;
cache.n1["37"] = story37;
cache.n1["38"] = story38;
cache.n1["39"] = story39;
cache.n1["40"] = story40;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log("🎉 Successfully appended stories 36-40 (Oku no Hosomichi, Gongitsune, Bushido, Yodaka no Hoshi, Joseito) to N1 generation cache!");
