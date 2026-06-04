import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

const story21 = [
  {
    "id": "gr_n4_101",
    "type": "reading",
    "category": "graded_reader",
    "passage": "太陽(たいよう)の神様(かみさま)である天照大御神(あまてらすおおみかみ)は、弟(おとうと)の須佐之男命(すさのおのみこと)が乱暴(らんぼう)ばかりするので怒って(おこって)しまいました。彼女(かのじょ)が「天岩戸(あまのいわと)」という洞窟(どうくつ)の中に隠れる(かくれる)と、世界(せかい)は真っ暗(まっくら)になってしまいました。",
    "pronunciation": "たいよう の かみさま である あまてらすおおみかみ は、おとうと の すさのおのみこと が らんぼう ばかり する ので おこってしまいました。かのじょ が あまのいわと という どうくつ の なか に かくれる と、せかい は まっくら に なってしまいました。",
    "question": "天照大御神が天岩戸に隠れたとき、世界はどうなりましたか。",
    "answers": ["世界(せかい)が真っ暗(まっくら)になってしまった"],
    "wrong_answers": ["激しい(hageしい)雨(あめ)が降り続けた(ふりつづけた)", "大きな(おおきな)地震(じしん)が起きて(おきて)崩れた(くずれた)", "世界(せかい)中(じゅう)にお金(おかね)が溢れた(あふれた)"],
    "english": "The Sun Goddess, Amaterasu, got angry because her younger brother, Susanoo, was always behaving wildly. When she hid inside a cave called Amano Iwato, the world plunged into complete darkness.",
    "japanese": "太陽の神である天照大御神は、乱暴な弟の須佐之男命に怒って天岩戸に隠れてしまい、世界は暗闇に包まれました。",
    "explanation": {
      "en": "The passage says '世界(せかい)は真っ暗(まっくら)になってしまいました' (the world plunged into complete darkness).",
      "ja": "文章の中に「世界は真っ暗になってしまいました」とあります。"
    }
  },
  {
    "id": "gr_n4_102",
    "type": "reading",
    "category": "graded_reader",
    "passage": "困った(こまった)八百万(やおよろず)の神様(かみさま)たちは、天岩戸(あまのいわと)の前に集まり(あつまり)ました。「どうすれば彼女(かのじょ)に出て(でて)きてもらえるだろうか」と話し合い(はなしあい)、洞窟(どうくつ)の前で賑やかな(にぎやかな)お祭り(おまつり)を開く(ひらく)ことにしました。",
    "pronunciation": "こまった やおよろず の かみさまたち は、あまのいわと の まえ に あつまりました。どう すれば かのじょ に でてきてもらえる だろう か と はなしあい、どうくつ の まえ で にぎやかな おまつり を ひらく こと に しました。",
    "question": "神様たちは天照大御神に出てきてもらうために何をすることにしましたか。",
    "answers": ["洞窟(どうくつ)の前(まえ)で賑やかな(にぎやかな)お祭り(おまつり)を開く(ひらく)こと"],
    "wrong_answers": ["大男(おおおとこ)の斧(おの)で洞窟(どうくつ)を壊す(こわす)こと", "みんなで大きな(おおきな)声(こえ)で怒鳴りつける(どなりつける)こと", "琵琶湖(びわこ)の水を(みずを)洞窟(どうくつ)に入れる(いれる)こと"],
    "english": "The troubled eight million gods gathered in front of Amano Iwato. They discussed, 'How can we get her to come out?', and decided to hold a lively festival in front of the cave.",
    "japanese": "困り果てた八百万の神々は天岩戸の前に集まり、天照大御神に出てきてもらうためにお祭りを開くことにしました。",
    "explanation": {
      "en": "The passage states '洞窟(どうくつ)の前で賑やかな(にぎやかな)お祭り(おまつり)を開く(ひらく)' (hold a lively festival in front of the cave).",
      "ja": "文章の中に「洞窟の前で賑やかなお祭りを開くことにしました」とあります。"
    }
  },
  {
    "id": "gr_n4_103",
    "type": "reading",
    "category": "graded_reader",
    "passage": "天宇受売命(あめのうずめのみこと)という女神(めがみ)が、ひっくり返した(ひっくりかえした)桶(おけ)の上で面白おかしく(おもしろおかしく)踊り(おどり)始めました(はじめました)。それを見て(みて)、神様(かみさま)たちは「ワハハ！」と大声(おおごえ)で笑い(わらい)ました。",
    "pronunciation": "あめのうずめのみこと という めがみ が、ひっくりかえした おけ の うえ で おもしろおかしく おどりはじめました。それ を みて、かみさます は わはは！ と おおごえ で わらいました。",
    "question": "女神が踊るのを見て、集まった神様たちはどうしましたか。",
    "answers": ["大声(おおごえ)で大笑い(おおわらい)した"],
    "wrong_answers": ["怒って(おこって)家に(いえに)帰って(かえって)しまった", "悲しく(かなしく)なって泣き出した(なきだした)", "全員(ぜんいん)で一緒に(いっしょに)眠って(ねむって)しまった"],
    "english": "A goddess named Ame-no-Uzume began to dance humorously on top of an overturned tub. Seeing this, the gods laughed out loud, 'Wahaha!'.",
    "japanese": "アメノウズメが桶の上で面白おかしく踊ると、周囲の神々はそれを見て大声で笑いました。",
    "explanation": {
      "en": "The passage says '神様(かみさま)たちは「ワハハ！」と大声(おおごえ)で笑い(わらい)ました' (the gods laughed out loud, 'Wahaha!').",
      "ja": "文章の中に「神様たちは『ワハハ！』と大声で笑いました」とあります。"
    }
  },
  {
    "id": "gr_n4_104",
    "type": "reading",
    "category": "graded_reader",
    "passage": "外(そと)の賑やかな(にぎやかな)笑い声(わらいごえ)を聞いた(きいた)天照大御神(あまてらすおおみかみ)は、「何(なに)が起きている(おきている)のだろう」と岩(いわ)の隙間(すきま)から外(そと)を覗き(のぞき)ました。神様(かみさま)が鏡(かがみ)を差し出す(さしだす)と、彼女(かのじょ)はそこに映る(うつる)美しい(うつくしい)自分の姿(すがた)に見惚れて(みとれて)しまいました。",
    "pronunciation": "そと の にぎやかな わらいごえ を きいた あまてらすおおみかみ は、なに が おきている の だろう と いわ の すきま から そと を のぞきました。かみさま が かがみ を さしだす と、かのじょ は そこ に うつる うつくしい じぶん の すがた に みとれてしまいました。",
    "question": "天照大御神は岩の隙間から覗いたとき、何に見惚れてしまいましたか。",
    "answers": ["鏡(かがみ)に映る(うつる)自分の美しい(うつくしい)姿(すがた)"],
    "wrong_answers": ["美味しい(おいしい)お菓子(おかし)の家(いえ)", "空(そら)を飛ぶ(とぶ)美しい(うつくしい)青い(あおい)鳥(とり)", "大男(おおおとこ)の金の(きんの)卵(たまご)"],
    "english": "Hearing the lively laughter outside, Amaterasu peeked out from a gap in the rocks, wondering what was happening. When a god held out a mirror, she was captivated by her own beautiful reflection in it.",
    "japanese": "外の笑い声を聞いた天照大御神が隙間から覗くと、差し出された鏡に自らの美しい姿が映り、それに見惚れてしまいました。",
    "explanation": {
      "en": "She was captivated by her reflection in the mirror: '鏡(かがみ)に映る(うつる)自分の美しい(うつくしい)姿(すがた)に見惚れて(みとれて)しまいました'.",
      "ja": "文章の中に「鏡に映る美しい自分の姿に見惚れてしまいました」とあります。"
    }
  },
  {
    "id": "gr_n4_105",
    "type": "reading",
    "category": "graded_reader",
    "passage": "その瞬間(しゅんかん)、力持ち(ちからもち)の天手力男神(あめのたじからおのみこと)が岩の扉(いわのとびら)を力いっぱい(ちからいっぱい)開けて(あけて)、天照大御神(あまてらすおおみかみ)の手を引いて(てをひいて)外(そと)へ連れ出しました(つれだしました)。世界(せかい)は再び(ふたたび)明るく(あかるく)なり、みんな大喜び(おおよろこび)しました。",
    "pronunciation": "その しゅんかん、ちからもち の あめのたじからおのみこと が いわ の とびら を ちからいっぱい あけて、あまてらすおおみかみ の て を ひいて そと へ つれだしました。せかい は ふたたび あかるく なり、みんあ おおよろこび しました。",
    "question": "岩の扉を開けて天照大御神を外へ連れ出したのは誰ですか。",
    "answers": ["力持ち(ちからもち)の天手力男神(あめのたじからおのみこと)"],
    "wrong_answers": ["親孝行(おやこうこう)な源介(げんすけ)", "強い(つよい)武士(ぶし)の俵藤太(たわらのとうた)", "悪口(わるぐち)を言った(いった)兎(うさぎ)"],
    "english": "At that moment, the strong Tajikarao pulled the stone door open with all his might, took Amaterasu by the hand, and led her out. The world became bright once more, and everyone rejoiced greatly.",
    "japanese": "その瞬間、力持ちのタジカラオが岩の扉を開け、天照大御神の手を引いて外へ連れ出したことで、世界に再び光が戻りました。",
    "explanation": {
      "en": "The passage says '力持ち(ちからもち)の天手力男神(あめのたじからおのみこと)が岩の扉(いわのとびら)を力いっぱい(ちからいっぱい)開けて(あけて)' (the strong Tajikarao opened the stone door with all his might).",
      "ja": "文章の中に「力持ちの天手力男神が岩の扉を力いっぱい開けて...連れ出しました」とあります。"
    }
  }
];

const story22 = [
  {
    "id": "gr_n4_106",
    "type": "reading",
    "category": "graded_reader",
    "passage": "天(てん)から追放された(ついほうされた)須佐之男命(すさのおのみこと)は、出雲(いずも)の川(かわ)の近く(ちかく)で泣いて(ないて)いる老夫婦(ろうふうふ)と美しい(うつくしい)櫛名田比売(くしなだひめ)に出会い(であい)ました。「どうして泣いている(ないている)のですか」と彼は尋ねました(たずねました)。",
    "pronunciation": "てん から ついほうされた すさのおのみこと は、いずも の かわ の ちかく で ないている ろうふうふ と うつくしい くしなだひめ に であいました。どうして ないている の です か と かれ は たずねました。",
    "question": "須佐之男命は川の近くで誰に出会いましたか。",
    "answers": ["泣いて(ないて)いる老夫婦(ろうふうふ)と美しい(うつくしい)櫛名田比売(くしなだひめ)"],
    "wrong_answers": ["大きな(おおきな)百足(むかで)を倒した(たおした)俵藤太", "お酒(さけ)の匂い(におい)がする滝(たき)を見つけた(みつけた)源介", "重い(おもい)箱(はこ)を持った(もった)渡辺綱"],
    "english": "Exiled from heaven, Susanoo met an old couple and the beautiful Kushinada-hime weeping near a river in Izumo. 'Why are you weeping?', he asked.",
    "japanese": "天界を追放された須佐之男命は、出雲の国で悲しそうに泣いている老夫婦と美しいクシナダヒメに出会いました。",
    "explanation": {
      "en": "The passage says '泣いて(ないて)いる老夫婦(ろうふうふ)と美しい(うつくしい)櫛名田比売(くしなだひめ)に出会い(であい)ました' (met an old couple and the beautiful Kushinada-hime weeping).",
      "ja": "文章の中に「泣いている老夫婦と美しい櫛名田比売に出会いました」とあります。"
    }
  },
  {
    "id": "gr_n4_107",
    "type": "reading",
    "category": "graded_reader",
    "passage": "夫婦(ふうふ)は「この地(ち)には八つの(やつの)頭(あたま)を持つ(もつ)巨大な(きょだいな)怪物(かいぶつ)『八岐大蛇(ヤマタノオロチ)』がいます。毎年(まいねん)娘(むすめ)を食べに(たべに)来(き)ます。今年(ことし)はこの最後(さいご)の娘(むすめ)が食べられて(たべられて)しまいます」と悲しみ(かなしみ)ました。",
    "pronunciation": "ふうふ は この ち には やつ の あたま を もつ きょだいな かいぶつ やまたのおろち が います。まいねん むすめ を たべに きます。ことし は この さいご の むすめ が たべられてしまいます と かなしみました。",
    "question": "八岐大蛇はどのような恐ろしい怪物ですか。",
    "answers": ["八つの(やつの)頭(あたま)を持つ(もつ)巨大な(きょだいな)怪物(かいぶつ)"],
    "wrong_answers": ["トゲの山(やま)に住む(すむ)恐ろしい(おそろしい)山姥(やまうば)", "網(あみ)に引っかかった(ひっかかった)大きな(おおきな)ライオン", "お菓子(おかし)の家(いえ)に住む(すむ)悪い(わるい)魔女(まじょ)"],
    "english": "The couple lamented, 'In this land lives a giant monster with eight heads called Yamata no Orochi. Every year he comes to eat our daughters. This year, our last daughter will be eaten.'",
    "japanese": "老夫婦は、毎年現れる「八頭を持つ大蛇」に娘たちを食べられ、今年は最後に残ったクシナダヒメが犠牲になると悲しんでいました。",
    "explanation": {
      "en": "The passage describes it as '八つの(やつの)頭(あたま)を持つ(もつ)巨大な(きょだいな)怪物(かいぶつ)' (a giant monster with eight heads).",
      "ja": "文章の中に「八つの頭を持つ巨大な怪物『八岐大蛇』」とあります。"
    }
  },
  {
    "id": "gr_n4_108",
    "type": "reading",
    "category": "graded_reader",
    "passage": "頼もしい(たのもしい)須佐之男(すさのお)は「娘(むすめ)と結婚(けっこん)させてくれるなら、大蛇(おろち)を退治(たいじ)しましょう」と約束(やくそく)しました。そして、八つの(やつの)門(もん)を作り(つくり)、それぞれにとても強い(つよい)お酒(さけ)を満たした(みたした)樽(たる)を置き(おき)ました。",
    "pronunciation": "たのもしい すさのお は むすめ と けっこん させてくれる なら、おろち を たいじ しましょう と やくそく しました。こして、やつ の もん を つくり、それぞれ に とても つよい おさけ を みたした たる を おきました。",
    "question": "大蛇を待ち受けるために、須佐之男命は何を用意しましたか。",
    "answers": ["とても強い(つよい)お酒(さけ)を満たした(みたした)八つの(やつの)樽(たる)"],
    "wrong_answers": ["鋭い(するどい)トゲの山(やま)", "大男(おおおとこ)の金の(きんの)卵(たまご)を産む(うむ)ニワトリ", "大きな(おおきな)海(うみ)のサメたちの橋(はし)"],
    "english": "The reliable Susanoo promised, 'If you allow me to marry your daughter, I will defeat the serpent.' He then built eight gates, and placed a tub filled with very strong sake at each of them.",
    "japanese": "須佐之男命はクシナダヒメとの婚姻を条件に大蛇退治を約束し、八つの門に強い酒を湛えた樽を用意して大蛇を待ちました。",
    "explanation": {
      "en": "He prepared 'とても強い(つよい)お酒(さけ)を満たした(みたした)八つの(やつの)樽(たる)' (tubs filled with very strong sake at each of the eight gates).",
      "ja": "文章の中に「それぞれにとても強いお酒を満たした樽を置きました」とあります。"
    }
  },
  {
    "id": "gr_n4_109",
    "type": "reading",
    "category": "graded_reader",
    "passage": "やがて、恐ろしい(おそろしい)八岐大蛇(ヤマタノオロチ)が現れ(あらわれ)ました。大蛇(おろち)は八つの(やつの)頭(あたま)をそれぞれの樽(たる)に入れて(いれて)、強い(つよい)お酒(さけ)をゴクゴク飲みました(のみました)。そして、すっかり酔っぱらって(よっぱらって)眠って(ねむって)しまいました。",
    "pronunciation": "やがて、おそろしい やまたのおろち が あらわれました。おろち は やつ の あたま を それぞれ の たる に いれて、つよい おさけ を ごくごく のみました。そして、すっかり よっぱらって ねむってしまいました。",
    "question": "お酒をたくさん飲んだ大蛇はどうなりましたか。",
    "answers": ["すっかり酔っぱらって(よっぱらって)眠って(ねむって)しまった"],
    "wrong_answers": ["怒って(おこって)須佐之男(すさのお)を襲って(おそって)きた", "お酒(さけ)の樽(たる)をすべて壊して(こわして)逃げた(にげた)", "急に(きゅうに)大声(おおごえ)で歌い(うたい)始めた"],
    "english": "Before long, the terrifying Yamata no Orochi appeared. The serpent put its eight heads into the respective tubs and drank up the strong sake. Then, completely drunk, he fell asleep.",
    "japanese": "現れた八岐大蛇は、八つの頭をそれぞれの樽に突っ込んで酒を飲み干し、すっかり酔いつぶれて眠ってしまいました。",
    "explanation": {
      "en": "The passage says 'すっかり酔っぱらって(よっぱらって)眠って(ねむって)しまいました' (completely drunk, he fell asleep).",
      "ja": "文章の中に「すっかり酔っぱらって眠ってしまいました」とあります。"
    }
  },
  {
    "id": "gr_n4_110",
    "type": "reading",
    "category": "graded_reader",
    "passage": "須佐之男命(すさのおのみこと)は十握剣(とつかのつるぎ)を抜いて(ぬいて)、眠る(ねむる)大蛇(おろち)を切り刻みました(きりきざみました)。大蛇(おろち)の尾(お)を切る(きる)と、中からピカピカ光る(ひかる)素晴らしい(すばらしい)剣(けん)（草薙剣(くさなぎのつるぎ)）が出て(でて)来ました(きました)。彼は彼女(かのじょ)と結婚(けっこん)し、幸せ(しあわせ)になりました。",
    "pronunciation": "すさのおのみこと は とつかのつるぎ を ぬいて、ねむる おろち を きりきざみました。おろち の お を きる と、なか から ぴかぴか ひかる すばらしい けん（くさなぎのつるぎ）が でてきました。かれ は かのじょ と けっこん し、しあわせ に なりました。",
    "question": "退治した大蛇の尾の中から何が出てきましたか。",
    "answers": ["ピカピカ光る(ひかる)素晴らしい(すばらしい)剣(けん)（草薙剣(くさなぎのつるぎ)）"],
    "wrong_answers": ["金色(きんいろ)の大判(おおばん)がたくさん入った(はいった)袋", "いくら食べても(たべても)無くならない(なくならない)米俵(こめだわら)", "美しい(うつくしい)人魚(にんぎょ)の肉(にく)"],
    "english": "Susanoo drew his Totsuka sword and slashed the sleeping serpent to pieces. When he cut open the tail, a splendid, sparkling sword (Kusanagi) emerged from inside. He married her and lived happily.",
    "japanese": "須佐之男命は剣を抜いて眠る大蛇を切り刻み、その尾の中から出現した「草薙剣」を手に入れ、クシナダヒメと結婚しました。",
    "explanation": {
      "en": "The passage states '大蛇(おろち)の尾(お)を切る(きる)と、中からピカピカ光る(ひかる)素晴らしい(すばらしい)剣(けん)（草薙剣(くさなぎのつるぎ)）が出て(でて)来ました' (when he cut the tail, a splendid sparkling sword emerged).",
      "ja": "文章の中に「大蛇の尾を切ると、中からピカピカ光る素晴らしい剣（草薙剣）が出てきました」とあります。"
    }
  }
];

const story23 = [
  {
    "id": "gr_n4_111",
    "type": "reading",
    "category": "graded_reader",
    "passage": "山(やま)の神様(かみさま)の娘(むすめ)である木花咲耶姫(このはなさくやひめ)という、桜(さくら)の花(はな)のように美しい(うつくしい)女神(めがみ)がいました。ある日(ひ)、天(てん)から降りて(おりて)きた瓊瓊杵尊(ににぎのみこと)が出会い(であい)、一目惚れ(ひとめぼれ)してプロポーズしました。",
    "pronunciation": "やま の かみさま の むすめ である このはなさくやひめ という、さくら の はな の ように うつくしい めがみ が いました。あるひ、てん から おりてきた ににぎのみこと が であい、ひとめぼれ して ぷろぽーず しました。",
    "question": "瓊瓊杵尊は木花咲耶姫に出会ってどうしましたか。",
    "answers": ["あまりの美しさに一目惚れ(ひとめぼれ)してプロポーズした"],
    "wrong_answers": ["相撲(すもう)で力比べ(ちからくらべ)をしようと誘った(さそった)", "お酒(さけ)を飲む(のむ)競争(きょうそう)をしようと言った", "琵琶湖(びわこ)の橋(はし)を一緒に(いっしょに)渡ろう(わたろう)と誘った"],
    "english": "There was a goddess named Konohanasakuya-hime, the daughter of the Mountain God, who was as beautiful as cherry blossoms. One day, Ninigi, who descended from heaven, met her, fell in love at first sight, and proposed.",
    "japanese": "山の神の娘で、桜の花のように美しいコノハナサクヤヒメに、天孫のニニギノミコトが一目惚れしてプロポーズしました。",
    "explanation": {
      "en": "The passage says '瓊瓊杵尊(ににぎのみこと)が出会い(であい)、一目惚れ(ひとめぼれ)してプロポーズしました' (Ninigi met her, fell in love at first sight, and proposed).",
      "ja": "文章の中に「一目惚れしてプロポーズしました」とあります。"
    }
  },
  {
    "id": "gr_n4_112",
    "type": "reading",
    "category": "graded_reader",
    "passage": "山の神様(やまのかみさま)は大喜び(おおよろこび)して、木花咲耶姫(このはなさくやひめ)と一緒に(いっしょに)姉(あね)の石長比売(いわながひめ)も贈りました(おくりました)。姉(あね)は岩(いわ)のように不細工(ぶさいく)でしたが、とても長生き(ながいき)する命(いのち)を持って(もって)いました。",
    "pronunciation": "やま の かみさま は おおよろこび して、このはなさくやひめ と いっしょ に あね の いわながひめ も おくりました。あね は いわ の ように ぶさいく でした が、とても ながいき する いのち を もっていました。",
    "question": "山の神様が一緒に贈った姉の石長比売はどのような特徴がありましたか。",
    "answers": ["岩(いわ)のように不細工(ぶさいく)だがとても長生き(ながいき)する命(いのち)を持つ"],
    "wrong_answers": ["桜(さくら)の花(はな)のように美しく(うつくしく)料理(りょうり)が得意である", "空(そら)を飛ぶ(とぶ)ことができる魔法(まほう)の力(ちから)を持つ", "人魚(にんぎょ)の肉(にく)を持っていて(もっていて)泳ぎ(およぎ)が得意である"],
    "english": "The Mountain God was delighted and sent her older sister Iwanaga-hime along with Konohanasakuya-hime. Although the older sister was ugly like a rock, she possessed a very long life.",
    "japanese": "山の神は大喜びし、コノハナサクヤヒメと共に姉のイワナガヒメを嫁がせました。姉は容姿は劣るものの、岩のように強固で永遠に近い寿命を持っていました。",
    "explanation": {
      "en": "The passage explains '姉(あね)は岩(いわ)のように不細工(ぶさいく)でしたが、とても長生き(ながいき)する命(いのち)を持って(もって)いました' (the older sister was ugly like a rock but possessed a very long life).",
      "ja": "文章の中に「姉は岩のように不細工でしたが、とても長生きする命を持っていました」とあります。"
    }
  },
  {
    "id": "gr_n4_113",
    "type": "reading",
    "category": "graded_reader",
    "passage": "しかし、瓊瓊杵尊(ににぎのみこと)は不細工な(ぶさいくな)石長比売(いわながひめ)を嫌がって(いやがって)、実家(じっか)に送り返して(おくりかえして)しまいました。そして、美しい(うつくしい)木花咲耶姫(このはなさくやひめ)だけを妻(つま)にしました。",
    "pronunciation": "しかし、ににぎのみこと は ぶさいくな いわながひめ を いやがって、じっか に おくりかえしてしまいました。そして、うつくしい このはなさくやひめ だけ を つま に しました。",
    "question": "瓊瓊杵尊は石長比売をどうしましたか。",
    "answers": ["嫌がって(いやがって)実家(じっか)に送り返した(おくりかえした)"],
    "wrong_answers": ["重い(おもい)箱(はこ)に入れて(いれて)鍵(かぎ)をかけた", "天岩戸(あまのいわと)の洞窟(どうくつ)に閉じ込め(とじこめ)た", "鯛(たい)の喉(のど)の釣針(つりばり)を取って(とって)あげた"],
    "english": "However, Ninigi disliked the ugly Iwanaga-hime and sent her back to her parents' home. He took only the beautiful Konohanasakuya-hime as his wife.",
    "japanese": "しかしニニギノミコトは、醜いイワナガヒメを嫌って実家に送り返し、美しいコノハナサクヤヒメだけを手元に留めました。",
    "explanation": {
      "en": "The passage says '瓊瓊杵尊(ににぎのみこと)は不細工な(ぶさいくな)石長比売(いわながひめ)を嫌がって(いやがって)、実家(じっか)に送り返して(おくりかえして)しまいました' (Ninigi disliked the ugly Iwanaga-hime and sent her back).",
      "ja": "文章の中に「不細工な石長比売を嫌がって、実家に送り返してしまいました」とあります。"
    }
  },
  {
    "id": "gr_n4_114",
    "type": "reading",
    "category": "graded_reader",
    "passage": "これを知った(しった)神様(かみさま)は、「石長比売(いわながひめ)を返した(かえした)ので、人間の(にんげんの)命(いのち)は岩(いわ)のように永遠(えいえん)ではなく、桜(さくら)の花(はな)のように短く(みじかく)儚い(はかない)ものになるだろう」と悲しみ(かなしみ)ました。",
    "pronunciation": "これ を しった かみさま は、いわながひめ を かえしたので、にんげん の いのち は いわ の ように えいえん では なく、さくら の はな の ように みじかく はかない もの に なる だろう と かなしみました。",
    "question": "姉を送り返したことで、人間の命はどうなると言われましたか。",
    "answers": ["桜(さくら)の花(はな)のように短く(みじかく)儚い(はかない)ものになる"],
    "wrong_answers": ["八百年(はっぴゃくねん)経っても(たっても)若く(わかく)て美しい(うつくしい)ものになる", "いくら食べても(たべても)無くならない(なくならない)ものになる", "死ね(しね)ないため深い(ふかい)孤独(こどく)になる"],
    "english": "Upon hearing this, the Mountain God lamented, 'Because you returned Iwanaga-hime, human life will not be eternal like a rock, but will become short and transient like cherry blossoms.'",
    "japanese": "これを聞いた神は、「イワナガヒメを送り返したため、人間の寿命は不変の岩ではなく、桜の花のように短く散りやすいものになる」と悲嘆しました。",
    "explanation": {
      "en": "Because Iwanaga-hime was returned, human life became short: '人間の(にんげんの)命(いのち)は...桜(さくら)の花(はな)のように短く(みじかく)儚い(はかない)ものになるだろう'.",
      "ja": "岩の象徴たる姉を返したことで、人の寿命は短くなってしまいました。"
    }
  },
  {
    "id": "gr_n4_115",
    "type": "reading",
    "category": "graded_reader",
    "passage": "やがて姫(ひめ)は子供(こども)を産む(うむ)ことになりましたが、あまりに早かった(はやかった)ため疑われ(うたがわれ)ました。姫(ひめ)は疑い(うたがい)を晴らす(はらす)ため、扉(とびら)のない産屋(うぶや)に火(ひ)を放ち(はなち)、その火の中で(ひのなかで)無事(ぶじ)に元気な(げんきな)三人の(さんにんの)男(おとこ)の子(こ)を産み(うみ)ました。",
    "pronunciation": "やがて ひめ は こども を うむ こと に なりました が、あまりに はやかった ため うたがわれました。ひめ は うたがい を はらす ため、とびら の ない うぶや に ひ を はなち、その ひ の なか で ぶじ に げんきな さんにん の おとこのこ を うみました。",
    "question": "木花咲耶姫は疑いを晴らすために何の中で子供を産みましたか。",
    "answers": ["火(ひ)を放った(はなった)産屋(うぶや)の中(なか)"],
    "wrong_answers": ["深い(ふかい)琵琶湖(びわこ)の底(そこ)の宮殿(きゅうでん)の中", "トゲのある鋭い(するどい)木の(き)上(うえ)", "大男(おおおとこ)のお菓子の家(おかしのいえ)の中"],
    "english": "Soon, the princess was to give birth to a child, but because it was too quick, she was suspected. To clear the suspicion, she set fire to a doorless birthing chamber, and successfully gave birth to three healthy boys inside the fire.",
    "japanese": "すぐに妊娠したことで操を疑われた姫は、身の潔白を示すために出入り口のない産屋に火を放ち、その猛火の中で無事3人の男児を出産しました。",
    "explanation": {
      "en": "The passage says '扉(とびら)のない産屋(うぶや)に火(ひ)を放ち(はなち)、その火の中で(ひのなかで)無事(ぶじ)に...男(おとこ)の子(こ)を産み(うみ)ました' (set fire to a doorless birthing room and safely gave birth in the fire).",
      "ja": "文章の中に「火を放ち、その火の中で無事に元気な三人の男の子を産みました」とあります。"
    }
  }
];

const story24 = [
  {
    "id": "gr_n4_116",
    "type": "reading",
    "category": "graded_reader",
    "passage": "大国主(おおくにぬし)は、多くの(おおくの)仲間(なかま)と協力(きょうりょく)して、豊かで(ゆたかで)平和な(へいわな)地上(ちじょう)の国(くに)（日本(にほん)）を作り上げました(つくりあげました)。しかし、天(てん)の天照大御神(あまてらすおおみかみ)は「あの国(くに)は天の神様(てんのかみさま)の子孫(しそん)が治める(おさめる)べきだ」と言いました(いいました)。",
    "pronunciation": "おおくにぬし は、おおく の なかま と きょうりょく して、ゆたかで へいわな ちじょう の くに（にほん）を つくりあげました。しかし、てん の あまてらすおおみかみ は あの くに は てん の かみさま の しそん が おさめる べき だ と いいました。",
    "question": "天照大御神は地上の国についてどのように主張しましたか。",
    "answers": ["天 of 神様(てんのかみさま)の子孫(しそん)が治める(おさめる)べきだ"],
    "wrong_answers": ["巨大な(きょだいな)クモである土蜘蛛(つちぐも)に任せる(まかせる)べきだ", "山姥(やまうば)とモチを食べる(たべる)国(くに)にするべきだ", "大判(おおばん)を見つけた(みつけた)犬(いぬ)にあげるべきだ"],
    "english": "Okuninushi built a rich and peaceful earthly land (Japan) in cooperation with many companions. However, the Sun Goddess Amaterasu declared, 'That country should be ruled by the descendants of the heavenly gods.'",
    "japanese": "大国主は仲間たちと地上の日本を住みよい国に開拓しましたが、天の天照大御神はその統治権を天孫が引き継ぐべきだと考えました。",
    "explanation": {
      "en": "The passage says 'あの国(くに)は天の神様(てんのかみさま)の子孫(しそん)が治める(おさめる)べきだ' (that country should be ruled by the descendants of the heavenly gods).",
      "ja": "文章の中に「あの国は天の神様の子孫が治めるべきだと言いました」とあります。"
    }
  },
  {
    "id": "gr_n4_117",
    "type": "reading",
    "category": "graded_reader",
    "passage": "天(てん)からいくつかの使者(ししゃ)（神様(かみさま)）が送られ(おくられ)ましたが、地上(ちじょう)が気に入って(きにいって)戻らなく(もどらなく)なってしまいました。最後に、非常に(ひじょうに)強い(つよい)武神(ぶしん)の建御雷神(たけみかづちのかみ)が剣(けん)を持って(もって)地上(ちじょう)へ降りました(おりました)。",
    "pronunciation": "てん から いくつか の ししゃ（かみさま）が おくられました が、ちじょう が きにいって もどらなくなってしまいました。さいご に、ひじょう に つよい ぶしん の たけみかづちのかみ が けん を もって ちじょう へ おりました。",
    "question": "最後に天から送られた強い武神の名前は何ですか。",
    "answers": ["建御雷神(たけみかづちのかみ)"],
    "wrong_answers": ["俵藤太(たわらのとうた)", "渡辺綱(わたなべのつな)", "山幸彦(やまさちひこ)"],
    "english": "Several messengers (gods) were sent from heaven, but they grew fond of the earth and stopped returning. Finally, a very strong warrior god, Takemikazuchi, descended to the earth with a sword.",
    "japanese": "交渉役の使者がことごとく買収されたり寝返ったりしたため、最後に強力な武神タケミカヅチが遣わされました。",
    "explanation": {
      "en": "The passage states '非常に(ひじょうに)強い(つよい)武神(ぶしん)の建御雷神(たけみかづちのかみ)' (a very strong warrior god, Takemikazuchi).",
      "ja": "文章の中に「非常に強い武神の建御雷神が剣を持って地上へ降りました」とあります。"
    }
  },
  {
    "id": "gr_n4_118",
    "type": "reading",
    "category": "graded_reader",
    "passage": "建御雷神(たけみかづちのかみ)は海辺(うみべ)で大国主(おおくにぬし)の前に(まえに)剣(けん)を逆さに(さかさに)突き立て(つきたて)、「この国(くに)を天の神様(てんのかみさま)に譲る(ゆずる)か」と迫りました(せまりました)。大国主(おおくにぬし)は「二人の(ふたりの)息子(むすこ)たちに聞いて(きいて)ください」と答えました(こたえました)。",
    "pronunciation": "たけみかづちのかみ は うみべ で おおくにぬし の まえ に けん を さかさに つきたて、この くに を てん の かみさま に ゆずる か と せまりました。おおくにぬし は ふなり の むすこたち に きいて ください と こたえました。",
    "question": "建御雷神の問いかけに、大国主は何と答えましたか。",
    "answers": ["二人の(ふたりの)息子(むすこ)たちに聞いて(きいて)ほしい"],
    "wrong_answers": ["絶対に(ぜったいに)この国(くに)を譲ら(ゆずら)ない", "相撲(すもう)で力比べ(ちからくらべ)をして決めよう(きめよう)", "お酒(さけ)を飲んで(のんで)酔っぱらって(よっぱらって)しまったから分からない"],
    "english": "Takemikazuchi thrust his sword upside down in the sand on the beach in front of Okuninushi, demanding, 'Will you yield this country to the heavenly gods?' Okuninushi answered, 'Please ask my two sons.'",
    "japanese": "十握剣を波打ち際に突き立てて迫るタケミカヅチに対し、大国主は「息子どもに聞いてほしい」と答えて判断を委ねました。",
    "explanation": {
      "en": "The passage says '大国主(おおくにぬし)は「二人の(ふたりの)息子(むすこ)たちに聞いて(きいて)ください」と答えました(こたえました)' (Okuninushi answered, 'Please ask my two sons').",
      "ja": "文章の中に「大国主は『二人の息子たちに聞いてください』と答えました」とあります。"
    }
  },
  {
    "id": "gr_n4_119",
    "type": "reading",
    "category": "graded_reader",
    "passage": "一人目(ひとりめ)の息子(むすこ)は国(くに)を譲る(ゆずる)ことに同意(どうい)しましたが、二人目(ふたりめ)の建御名方神(たけみなかたのかみ)は怒って(おこって)力比べ(ちからくらべ)を挑み(いどみ)ました。しかし、建御雷神(たけみかづちのかみ)の圧倒的な(あっとうてきな)力(ちから)の前に敗れ(やぶれ)、逃げて(にげて)降伏(こうふく)しました。",
    "pronunciation": "ひとりめ の むすこ は くに を ゆずる こと に どうい しました が、ふたりめ の たけみなかたのかみ は おこって ちからくらべ を いどみました。しかし、たけみかづちのかみ の あっとうてきな ちから の まえ に やぶれ、にげて こうふく しました。",
    "question": "力比べを挑んだ二人目の息子はどうなりましたか。",
    "answers": ["圧倒的な(あっとうてきな)力(ちから)の前に敗れて(やぶれて)降伏(こうふく)した"],
    "wrong_answers": ["大蛇(おろち)に変身(へんしん)して空(そら)へ逃げて(にげて)いった", "お札(おふだ)を使って(つかって)お寺(おてら)へ逃げ込んだ(にげこんだ)", "潮(しお)を満ち引き(みちひき)させる玉(たま)で相手(あいて)を溺れ(おぼれ)させた"],
    "english": "The first son agreed to yield the country, but the second son, Takeminakata, got angry and challenged him to a trial of strength. However, he was defeated by Takemikazuchi's overwhelming power, fled, and surrendered.",
    "japanese": "長男は同意しましたが、次男のタケミナカタは武力対決を挑み、タケミカヅチの神力に圧倒され信濃国（諏訪）まで逃げて降伏しました。",
    "explanation": {
      "en": "The passage explains the second son '建御雷神(たけみかづちのかみ)の圧倒的な(あっとうてきな)力(ちから)の前に敗れ(やぶれ)、逃げて(にげて)降伏(こうふく)しました' (defeated by the overwhelming power, fled, and surrendered).",
      "ja": "文章の中に「圧倒的な力の前に敗れ、逃げて降伏しました」とあります。"
    }
  },
  {
    "id": "gr_n4_120",
    "type": "reading",
    "category": "graded_reader",
    "passage": "大国主(おおくにぬし)は地上の国(ちじょうのくに)を譲る(ゆずる)ことを決意(けつい)しました。その代わり(かわり)に、「私のために天(てん)に届く(とどく)ような大きくて(おおきくて)立派な(りっぱな)宮殿(きゅうでん)（出雲大社(いずもたいしゃ)）を建てて(たてて)ほしい」とお願い(おねがい)しました。国(くに)は平和に(へいわに)譲られました(ゆずられました)。",
    "pronunciation": "おおくにぬし は ちじょう の くに を ゆずる こと を けつい しました。その かわり に、わたし の ために てん に とどく ような おおきくて りっぱな きゅうでん（いずもたいしゃ）を たてて ほしい と おねがい しました。くに は へいわ に ゆずられました。",
    "question": "国を譲る代わりに、大国主は何を建ててほしいとお願いしましたか。",
    "answers": ["大きくて(おおきくて)立派な(りっぱな)宮殿(きゅうでん)（出雲大社(いずもたいしゃ)）"],
    "wrong_answers": ["琵琶湖(びわこ)の近く(ちかく)にある養老の滝(たき)", "いくら食べても(たべても)無くならない(なくならない)大きな米俵", "山姥(やまうば)から隠れる(かくれる)ための岩(いわ)の扉(とびら)"],
    "english": "Okuninushi resolved to yield the earthly land. In return, he requested, 'Please build a large, grand palace for me that reaches up to heaven (Izumo Taisha).' The land was peacefully yielded.",
    "japanese": "敗北を受け入れた大国主は国譲りを承諾し、その代償として自分を祀る壮大なお社「出雲大社」の造営を条件とし、平和的に委譲が行われました。",
    "explanation": {
      "en": "Okuninushi requested a grand palace: '私のために天(てん)に届く(とどく)ような大きくて(おおきくて)立派な(りっぱな)宮殿(きゅうでん)（出雲大社(いずもたいしゃ)）を建てて(たてて)ほしい'.",
      "ja": "文章の中に「私のために天に届くような大きくて立派な宮殿（出雲大社）を建ててほしいとお願いしました」とあります。"
    }
  }
];

const story25 = [
  {
    "id": "gr_n4_121",
    "type": "reading",
    "category": "graded_reader",
    "passage": "竜宮城(りゅうぐうじょう)から帰った(かえった)浦島太郎(うらしまたろう)は、絶対に(ぜったいに)開けてはならない(あけてはならない)と言われて(いわわれて)いた玉手箱(たまてばこ)を開けて(あけて)しまいました。中から白い(しろい)煙(けむり)が出て(てて)来(き)て、彼は一瞬(いっしゅん)でお爺さん(おじいさん)になってしまいました。",
    "pronunciation": "りゅうぐうじょう から かえった うらしまたろう は、ぜったいに あけてはならない と いわれていた たまてばこ を あけてしまいました。なか から しろい けむり が でてきて、かれ は いっしゅん で おじいさん に なってしまいました。",
    "question": "浦島太郎はどうして一瞬でお爺さんになってしまいましたか。",
    "answers": ["絶対に(ぜったいに)開けてはならない(あけてはならない)玉手箱(たまてばこ)を開けた(あけた)から"],
    "wrong_answers": ["海の(うみの)魔女(まじょ)の不思議な(ふしぎな)薬(くすり)を喜び(よろこび)飲んだ(のんだ)から", "百足(むかで)の恐ろしい(おそろしい)毒(どく)を体に(からだに)浴びた(あびた)から", "人魚(にんぎょ)の肉(にく)を一口(ひとくち)食べて(たべて)しまったから"],
    "english": "Urashima Taro, who returned from the Dragon Palace, ended up opening the Tamatebako (treasure box) which he had been told never to open. White smoke came out from inside, and in an instant, he became an old man.",
    "japanese": "浦島太郎は地上に戻った後、乙姫との約束を破って玉手箱を開けてしまい、吹き出た白い煙を浴びて一瞬で老人になりました。",
    "explanation": {
      "en": "The passage says '絶対に(ぜったいに)開けてはならない(あけてはならない)と言われて(いわわれて)いた玉手箱(たまてばこ)を開けて(あけて)しまいました' (ended up opening the Tamatebako which he had been told never to open).",
      "ja": "文章の中に「開けてはならないと言われていた玉手箱を開けてしまいました」とあります。"
    }
  },
  {
    "id": "gr_n4_122",
    "type": "reading",
    "category": "graded_reader",
    "passage": "お爺さん(おじいさん)になった太郎(たろう)は、知っている(しっている)人が誰も(だれも)いない世界(せかい)で一人(ひとり)ぼっちになり、深く(ふかく)悲しみ(かなしみ)ました。彼は静かな(しずかな)海辺(うみべ)を歩き(あるき)ながら、楽しかった(たのしかった)日々(ひび)を思い出し(おもいだし)て毎日(まいにち)泣いて(ないて)いました。",
    "pronunciation": "おじいさん に なった たろう は、しっている ひと が だれ も いない せかい で ひとりぼっち に なり、ふかく かなしみました。かれ は しずかな うみべ を あるき ながら、たのしかった ひび を おもいだして まいにち ないていました。",
    "question": "お爺さんになった太郎はどのような気持ちで海辺を歩いていましたか。",
    "answers": ["誰も(だれも)いない世界(せかい)で孤独(こどく)になり深く(ふかく)悲しむ(かなしむ)気持ち"],
    "wrong_answers": ["新しい(あたらしい)船(ふね)を作って(つくって)もう一度(いちど)竜宮城(りゅうぐうじょう)へ行く喜び", "金色(きんいろ)の大判(おおばん)をたくさん手に入れて(てにいれて)誇らしい(ほこらしい)気持ち", "山(やま)で木(き)をたくさん切って(きって)お酒(さけ)を買う(かう)楽しみ"],
    "english": "Yorimitsu, who became an old man, was left all alone in a world where there was no one he knew, and was deeply saddened. Walking along the quiet seashore, he recalled those happy days and wept every day.",
    "japanese": "数百年の年月が経ったため知人もおらず孤独になった太郎は、静かな浜辺を一人で歩きながら、竜宮城での日々を思い出しては泣いていました。",
    "explanation": {
      "en": "The passage states '知っている(しっている)人が誰も(だれも)いない世界(せかい)で一人(ひとり)ぼっちになり、深く(ふかく)悲しみ(かなしみ)ました' (left all alone in a world where there was no one he knew, deeply saddened).",
      "ja": "文章の中に「知っている人が誰もいない世界で一人ぼっちになり、深く悲しみました」とあります。"
    }
  },
  {
    "id": "gr_n4_123",
    "type": "reading",
    "category": "graded_reader",
    "passage": "太郎(たろう)を心配(しんぱい)していた竜宮城(りゅうぐうじょう)の乙姫(おとひめ)は、彼の悲しむ(かなしむ)姿(すがた)を見て(みて)可哀想に(かわいそうに)思いました(おもいました)。彼女(かのじょ)は魔法(まほう)を使って(つかって)、太郎(たろう)を空(そら)を高く(たかく)飛べる(とべる)美しい(うつくしい)鶴(つる)に変身(へんしん)させました。",
    "pronunciation": "たろう を しんぱい していた りゅうぐうじょう の おとひめ は、かれ の かなしむ すがた を みて かわいそう に おもいました。かのじょ は まほう を つかって、たろう を そら を たかく とべる うつくしい つる に へんしん させました。",
    "question": "乙姫は太郎を可哀想に思って何に変身させましたか。",
    "answers": ["空(そら)を高く(たかく)飛べる(とべる)美しい(うつくしい)鶴(つる)"],
    "wrong_answers": ["一匹(いっぴき)の手書きの(てがきの)小さな(ちいさな)ネズミ", "大きな(おおきな)海(うみ)のサメたちの王様(おうさま)", "桜(さくら)の花(はな)のように美しい(うつくしい)女神(めがみ)"],
    "english": "Princess Otohime of the Dragon Palace, who was worried about Taro, felt pity seeing him in sorrow. Using magic, she transformed Taro into a beautiful crane that could fly high in the sky.",
    "japanese": "太郎を案じていた乙姫は、浜辺で悲嘆する彼の姿を哀れに思い、魔法で空高く飛べる美しい「鶴」へと変身させました。",
    "explanation": {
      "en": "The passage says '太郎(たろう)を空(そら)を高く(たかく)飛べる(とべる)美しい(うつくしい)鶴(つる)に変身(へんしん)させました' (transformed Taro into a beautiful crane that could fly high in the sky).",
      "ja": "文章の中に「太郎を空を高く飛べる美しい鶴に変身させました」とあります。"
    }
  },
  {
    "id": "gr_n4_124",
    "type": "reading",
    "category": "graded_reader",
    "passage": "そして、乙姫(おとひめ)自身(じしん)も太郎(たろう)に会う(あう)ために、海(うみ)の亀(かめ)に変身(へんしん)して地上(ちじょう)へやって来ました(きました)。鶴(つる)になった太郎(たろう)は空(そら)から降り(おり)て、亀(かめ)の乙姫(おとひめ)と再会(さいかい)することができました。",
    "pronunciation": "こして、おとひめ じしん も たろう に あう ため に、うみ の かめ に へんしん して ちじょう へ やってきました。つる に なった たろう は そら から おりて、かめ の おとひめ と さいかい する こと が できました。",
    "question": "乙姫自身は太郎に会うために何に変身しましたか。",
    "answers": ["海(うみ)の亀(かめ)"],
    "wrong_answers": ["空(そら)を飛ぶ(とぶ)ツバメ", "白い(しろい)毛(け)の兎(うさぎ)", "巨大な(きょだいな)大蛇(だいじゃ)"],
    "english": "And Princess Otohime herself transformed into a sea turtle to meet Taro and came to the land. Taro, who had become a crane, descended from the sky and was able to reunite with the turtle Otohime.",
    "japanese": "さらに乙姫自身も太郎に再会するため、海の「亀」に姿を変えて地上へ行き、空から降りた鶴の太郎と再会しました。",
    "explanation": {
      "en": "Otohime transformed into a turtle: '乙姫(おとひめ)自身(じしん)も...海(うみ)の亀(かめ)に変身(へんしん)して'.",
      "ja": "文章の中に「乙姫自身も太郎に会うために、海の亀に変身して地上へやって来ました」とあります。"
    }
  },
  {
    "id": "gr_n4_125",
    "type": "reading",
    "category": "graded_reader",
    "passage": "鶴(つる)と亀(かめ)になった二人は、再び(ふたたび)巡り会い(めぐりあい)、いつまでも仲良く(なかよく)幸せ(しあわせ)に暮らしました(くらしました)。このことから、日本では「鶴(つる)は千年(せんねん)、亀(かめ)は万年(まんねん)」と言われ(いわわれ)、長生き(ながいき)のシンボルになりました。",
    "pronunciation": "つる と かめ に なった ふたり は、ふたたび めぐりあい、いつ まで も なかよく しあわせ に くらしました。この こと から、にほん では つる は せんねん、かめ は まんねん と いわられ、ながいき の しんぼる に なりました。",
    "question": "二人は再び出会ったあと、何のシンボルになりましたか。",
    "answers": ["長生き(ながいき)（長寿(ちょうじゅ)）のシンボル"],
    "wrong_answers": ["お金持ち(かねもち)のシンボル", "親孝行(おやこうこう)のシンボル", "勇敢な(ゆうかんな)武士(ぶし)のシンボル"],
    "english": "The two, who became a crane and a turtle, met again and lived happily together in harmony forever. From this, it is said in Japan 'Cranes live for a thousand years, turtles for ten thousand years,' becoming symbols of longevity.",
    "japanese": "鶴と亀になった二人は結ばれ、末長く幸せに暮らし、これが日本では「鶴は千年、亀は万年」という長寿の象徴の由来となりました。",
    "explanation": {
      "en": "The passage explains they became symbols of longevity: '長生き(ながいき)のシンボルになりました' (became symbols of longevity).",
      "ja": "文章の中に「鶴は千年、亀は万年と言われ、長生きのシンボルになりました」とあります。"
    }
  }
];

cache.n4['21'] = story21;
cache.n4['22'] = story22;
cache.n4['23'] = story23;
cache.n4['24'] = story24;
cache.n4['25'] = story25;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log("Successfully appended stories 21 to 25 for N4 to cache!");
