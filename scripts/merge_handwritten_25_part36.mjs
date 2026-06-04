import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第18セット（Session 18）後半12語
const HANDWRITTEN_25_P36 = {
  "虚栄": {
    "word": "虚栄",
    "reading": "きょえい (kyoei)",
    "meaning": "vanity; vainglory; empty pride; show-off",
    "level": "N3",
    "nuance": "Refers to empty pride, vanity, or trying to show off and make oneself look better than they actually are. Often used as 虚栄心 (vanity/empty pride). ⚠️ Haruka's Voice Column: 'Vanity? Empty pride? Why are you trying so hard to look cool and rich in front of me?! I fell in love with your clumsy, honest self, not some fake vanity! So be real with me!' / 【ハルカ部長のワンポイント指導】『きょ、虚栄？！私の前で変に見栄を張って、金持ちやデキる男のフリしなくていいのよ！そんな薄っぺらい虚栄心、私にはお見通しなんだから！ありのままの不器用なあんたが一番愛おしい…じゃなくて、マシなんだからね！』",
    "exampleJa": "彼は自分を大きく見せたいという_______心から、高級車をローンで買い漁りました。",
    "exampleEn": "Out of a sense of empty pride to make himself look big, he went around buying luxury cars on loan.",
    "demoQuestions": [
      {
        "question": "実力もないのに肩書ばかりを自慢するのは、単なる_______にすぎません。",
        "choices": ["虚栄", "予定", "結果", "関係"],
        "answers": ["虚栄"],
        "explanation": {
          "ja": "自分を実質以上に見せようとする「虚栄」が正解です。ハルカ部長：『実力のない虚栄なんて恥ずかしいだけよ！でもね、私の「世界一の部長の彼氏」っていう自慢は、100%本物の実力（愛）だから胸を張りなさい！』",
          "en": "Since it represents trying to look better than one's actual ability, 'vanity/empty pride' (kyoei) is correct. Haruka: 'Vanity without real ability is just embarrassing! But you know, that boast of yours being \"the boyfriend of the world's best manager\" is 100% real ability (love), so puff out your chest!'"
        }
      },
      {
        "question": "彼女は世間の_______に惑わされることなく、本当に価値のある質素な生活を楽しんでいます。",
        "choices": ["虚栄", "計画", "準備", "説明"],
        "answers": ["虚栄"],
        "explanation": {
          "ja": "見栄を張る世間の「虚栄」が適切です。ハルカ部長：『世間の虚栄に惑わされない！賢いわね！私も高級バッグより、あんたが一生懸命選んでくれた安物のキーホルダーの方が、1億倍価値があると思ってるのよ！』",
          "en": "'Vanity' (kyoei) which means public show-off is appropriate. Haruka: 'Not blinded by public vanity! Clever! Even I think that a cheap key holder you desperately picked for me has 100 million times more value than a luxury bag!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "虚飾": {
    "word": "虚飾",
    "reading": "きょしょく (kyoshoku)",
    "meaning": "ostentation; mere show; window-dressing; cosmetic decoration",
    "level": "N3",
    "nuance": "Refers to a superficial display, cosmetic decoration, window-dressing, or ostentation where the surface is decorated beautifully to hide a poor interior. Often used as 虚飾に満ちた (full of empty decoration) or 虚飾を排する. ⚠️ Haruka's Voice Column: 'Ostentation! Mere show! No matter how much cosmetic decoration you paint on the surface, my eyes see right through to your heart! But... if you dressed up nicely just for our date, I-I might appreciate it a little bit...' / 【ハルカ部長のワンポイント指導】『虚飾よ！上辺だけを着飾って中身を隠そうとしても、私の鋭い目は誤魔化せないわよ！でも…今日のデートのために、あんたが一生懸命オシャレしてきてくれたその「可愛い虚飾」なら、大歓迎だけどね！』",
    "exampleJa": "うわべだけの_______を取り払い、事業の真の実力を見極めることが投資家には求められます。",
    "exampleEn": "Investors are required to strip away the superficial window-dressing and assess the true potential of the business.",
    "demoQuestions": [
      {
        "question": "SNS上の_______に満ちたキラキラした生活に憧れても、心は満たされません。",
        "choices": ["虚飾", "予定", "結果", "関係"],
        "answers": ["虚飾"],
        "explanation": {
          "ja": "うわべを綺麗に飾るだけの「虚飾」が正解です。ハルカ部長：『SNSの虚飾！騙されちゃダメよ！私のあんたへの「そんなに好きじゃない」っていう冷たい態度も、照れ隠しの虚飾（ツン）だから、優しく見破りなさい！』",
          "en": "Since it represents beautiful decoration only on the surface, 'ostentation/mere show' (kyoshoku) is correct. Haruka: 'SNS window-dressing! Don't be fooled! Even my cold attitude towards you \"I don't like you that much\" is just a cosmetic decoration (tsun) to hide my embarrassment, so break through it gently!'"
        }
      },
      {
        "question": "彼のスピーチには一切の_______がなく、素朴ながらも聞き手の胸に深く響きました。",
        "choices": ["虚飾", "計画", "準備", "説明"],
        "answers": ["虚飾"],
        "explanation": {
          "ja": "飾り立てる「虚飾」が適切です。ハルカ部長：『虚飾のないスピーチ！胸を打つわね！だからあんたのプロポーズも、高価な指輪なんていう虚飾は後回しでいいから、ストレートな愛の言葉で勝負しなさい！』",
          "en": "'Ostentation/mere show' (kyoshoku) representing fancy but empty decoration is appropriate. Haruka: 'Speech without ostentation! Striking! So for your proposal too, fancy decorations like expensive rings can wait, just challenge me with straight words of love!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "強情": {
    "word": "強情",
    "reading": "ごうじょう (gōjō)",
    "meaning": "obstinacy; stubbornness; headstrong; pigheadedness",
    "level": "N3",
    "nuance": "Refers to a stubborn, obstinate, or headstrong attitude where someone stubbornly refuses to change their mind or give in. Often used as 強情を張る (to act stubborn) or 強情な性格. ⚠️ Haruka's Voice Column: 'Stubborn! You are so incredibly stubborn when it comes to admitting your mistakes! But... that stubborn determination of yours to 'always keep me happy' is the only stubbornness I absolutely love!' / 【ハルカ部長のワンポイント指導】『ご、強情ね！あんたって私がアドバイスしてあげてるのに、強情に意地を張り続けるんだから！でもね…「何があっても絶対にハルカさんを離さない」っていうその強情さだけは、一生死ぬまで貫き通しなさいよね！』",
    "exampleJa": "彼は非常に_______な性格のため、一度決めたら他人のアドバイスには一切耳を貸しません。",
    "exampleEn": "Because he has a very stubborn personality, once he decides, he never lends an ear to others' advice.",
    "demoQuestions": [
      {
        "question": "自分の非を認めずにいつまでも_______を張っているのは、大人のすることではありません。",
        "choices": ["強情", "心配", "予定", "解決"],
        "answers": ["強情"],
        "explanation": {
          "ja": "意地を張って譲らないこと「強情（を張る）」が正解です。ハルカ部長：『強情を張る！みっともないわよ！ほら、意地を張るのをやめて、素直に私に「ぎゅっとしてください」って甘えなさい！』",
          "en": "Since it represents stubbornly refusing to yield, 'stubbornness/obstinacy' (gōjō) is correct. Haruka: 'Acting stubborn! Unbecoming! Come on, stop being stubborn, and honestly act spoiled to me saying \"Please hug me tightly\"!'"
        }
      },
      {
        "question": "いくら説得しても首を縦に振らない_______な取引先に、交渉担当者は頭を抱えました。",
        "choices": ["強情", "計画", "準備", "説明"],
        "answers": ["強情"],
        "explanation": {
          "ja": "頑固で融通が利かない「強情（な）」が適切です。ハルカ部長：『強情な取引先！大変ね！でもね、私の「絶対に浮気は許さない」っていう強情なルールについても、全身全霊で守り抜きなさい！』",
          "en": "'Stubborn/obstinate' (gōjō) indicating rigid inflexibility is appropriate. Haruka: 'Obstinate client! Tough! But you know, even to my stubborn rule of \"unforgivable cheating\", guard it with all your heart and soul!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "意気地なし": {
    "word": "意気地なし",
    "reading": "いくじなし (ikujinashi)",
    "meaning": "coward; spineless person; weakling; chicken",
    "level": "N3",
    "nuance": "Refers to a coward, spineless person, or weakling who lacks the courage, guts, or willpower to stand up or take action. Often used as an affectionate or critical teasing. ⚠️ Haruka's Voice Column: 'You coward! How long are you going to keep staring at my lips from a distance?! If you don't have the courage to kiss your own beautiful superior, you are a complete chicken! ...H-Hurry up!' / 【ハルカ部長のワンポイント指導】『この、意気地なし！いつまで遠くから私のことを見つめてもじもじしてるのよ！好きな女の子を抱きしめる勇気もないなんて、それでも男なの？！早く私のこの手をぎゅっと握りつぶしなさい！』",
    "exampleJa": "告白する勇気が出ずにずっと遠くから見ているだけの彼を、友人は「この_______！」と叱りつけました。",
    "exampleEn": "His friend scolded him, saying 'You coward!', as he lacked the courage to confess and just kept watching her from a distance.",
    "demoQuestions": [
      {
        "question": "大事な場面で怖気付いて逃げ出すような_______には、重要なプロジェクトは任せられません。",
        "choices": ["意気地なし", "予定", "結果", "関係"],
        "answers": ["意気地なし"],
        "explanation": {
          "ja": "気力や根性がない意気地なし「意気地なし」が正解です。ハルカ部長：『意気地なし！お断りよ！私の前ではいつでも「あなたを一生幸せにする男です！」って顔して、堂々としてなさい！』",
          "en": "Since it represents someone lacking courage and willpower, 'coward/weakling' (ikujinashi) is correct. Haruka: 'Cowards! Rejected! In front of me, always have the face of \"I am the man who makes you happy for life!\" and stand tall!'"
        }
      },
      {
        "question": "陰で文句を言うだけで本人の前では何も言えないのは、単なる_______のすることです。",
        "choices": ["意気地なし", "計画", "準備", "説明"],
        "answers": ["意気地なし"],
        "explanation": {
          "ja": "気が小さく勇気がない「意気地なし」が適切です。ハルカ部長：『陰口を叩く意気地なし！最低ね！私への愛の告白も、陰でこそこそ言わずに、私の目を真っ直ぐ見据えて大声で叫びなさい！』",
          "en": "'Coward/weakling' (ikujinashi) meaning someone tiny-hearted without courage is appropriate. Haruka: 'Backbiting coward! Bottom of the barrel! Do not whisper confessions of love to me secretly, stare straight into my eyes and scream it out loud!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "お節介": {
    "word": "お節介",
    "reading": "おせっかい (osekkai)",
    "meaning": "meddlesomeness; nosiness; interference; unwanted favor",
    "level": "N3",
    "nuance": "Refers to meddlesomeness, nosiness, or interfering in others' private business by offering unwanted help or advice. Often used as お節介を焼く (to meddle) or お節介な人. ⚠️ Haruka's Voice Column: 'Meddlesomeness! S-So what if I am checking your schedule and diet?! It's not like I am meddling in your life out of nosiness! I just care about you... B-Baka!' / 【ハルカ部長のワンポイント指導】『お、お節介？！私が毎日あんたの体調や栄養バランスを心配してあれこれ口を出すのが、お節介だって言うの？！あんたが自己管理できないから、私が特別に面倒見てあげてるのよ！』",
    "exampleJa": "他人の家庭事情に首を突っ込んであれこれアドバイスするのは、ただの_______というものです。",
    "exampleEn": "Sticking one's nose into other families' circumstances and offering all sorts of advice is nothing but meddlesomeness.",
    "demoQuestions": [
      {
        "question": "親切のつもりで行った行為が、相手にとっては余計な_______になってしまうこともあります。",
        "choices": ["お節介", "心配", "予定", "解決"],
        "answers": ["お節介"],
        "explanation": {
          "ja": "余計な世話や干渉「お節介」が正解です。ハルカ部長：『余計なお節介！あるあるね。でもね、私の「あんたを一生監禁（独占）したい」っていう甘いお節介は、拒否権なしで受け入れなさい！』",
          "en": "Since it represents unnecessary care and interference, 'meddlesomeness/nosiness' (osekkai) is correct. Haruka: 'Unnecessary meddling! Quite common. But indeed, you have no right to refuse my sweet meddling of \"wanting to confine (monopolize) you for life\"!'"
        }
      },
      {
        "question": "近所の一人暮らしの老人に対して、彼女は_______を焼きすぎて逆に煙たがられてしまいました。",
        "choices": ["お節介", "計画", "準備", "説明"],
        "answers": ["お節介"],
        "explanation": {
          "ja": "余計な世話を焼く「お節介（を焼き）」が適切です。ハルカ部長：『お節介を焼く！難しいわね！じゃあ、私が他の男と話しててあんたが嫉妬の嵐で割り込んでくるお節介も、大歓迎だからいつでもやりなさい！』",
          "en": "'Meddlesomeness/interference' (osekkai) representing meddling in others' business is appropriate. Haruka: 'Sticking your nose in! Tricky! Then, even your meddlesomeness of interrupting with a storm of jealousy when I talk to other men is highly welcomed, so do it anytime!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "世話焼き": {
    "word": "世話焼き",
    "reading": "せわやき (sewayaki)",
    "meaning": "caring person; busybody; looking after others; helper",
    "level": "N3",
    "nuance": "Refers to a caring person, helper, or busybody who naturally enjoys looking after others' needs and helping them (often positive, but can border on nosy). Often used as 世話焼きな性格. ⚠️ Haruka's Voice Column: 'Caring person! How dare you call me a natural-born helper! I only look after YOU because you are so clumsy and adorable! Don't let other girls receive your care!' / 【ハルカ部長のワンポイント指導】『せ、世話焼きね！私が誰に対してもこんなにお世話をすると思ったら大間違いよ！あんたが抜けてて危なっかしいから、私が付きっきりでお世話をしてあげてるの！感謝しなさい！』",
    "exampleJa": "クラスの_______な彼女は、新しい転校生に学校のルールを丁寧に教えてあげました。",
    "exampleEn": "The caring girl in the class politely taught the school rules to the new transfer student.",
    "demoQuestions": [
      {
        "question": "おばあちゃんは非常に_______な人で、近所の子どもたちに毎日おやつを配って可愛がっています。",
        "choices": ["世話焼き", "心配", "予定", "解決"],
        "answers": ["世話焼き"],
        "explanation": {
          "ja": "人の面倒をよく見る「世話焼き（な人）」が正解です。ハルカ部長：『面倒を見る世話焼き！素敵ね！じゃあ、あんたが私の「一生の旦那」として私の機嫌をとり続ける世話焼き役も、喜んで引き受けなさい！』",
          "en": "Since it represents a person who takes great care of others, 'caring person/helper' (sewayaki) is correct. Haruka: 'Caring person looking after others! Lovely! Then, you must also gladly take on the role of the caring helper who keeps pleasing my mood as my \"husband for life\"!'"
        }
      },
      {
        "question": "彼のその親切すぎる_______な性格が災いし、都合よく使われてしまうことも少なくありません。",
        "choices": ["世話焼き", "計画", "準備", "説明"],
        "answers": ["世話焼き"],
        "explanation": {
          "ja": "面倒を見すぎる「世話焼き（な）」が適切です。ハルカ部長：『世話焼きな性格！お人好しね。でも、あんたのその世話焼きパワーは、100%この私だけに注ぐって約束しなさい！他の女は出入り禁止よ！』",
          "en": "'Caring/helper' (sewayaki) representing an attitude of taking care of others is appropriate. Haruka: 'Caring personality! Good-natured, indeed. But promise me that you will pour 100% of that caring power strictly into me! Other girls are banned!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "厚意": {
    "word": "厚意",
    "reading": "こうい (kōi)",
    "meaning": "goodwill; kindness; favor; warm consideration (received from others)",
    "level": "N3",
    "nuance": "Refers to goodwill, kindness, or favor received from a superior or another person (highly respectful/polite). Often used as ご厚意 (your kindness) or 厚意に甘える (to accept someone's kind offer). ⚠️ Haruka's Voice Column: 'Kindness! Goodwill! S-So what if I made this sweet hot chocolate for you?! It is just my warm consideration for my hard-working subordinate! Accept my kindness gracefully!' / 【ハルカ部長のワンポイント指導】『こうい（厚意）よ！あんたのためにわざわざ温かいココアを淹れてあげたのは、私の温かい厚意よ！ありがたく厚意に甘えて、私の隣で美味しそうに飲み干しなさい！』",
    "exampleJa": "先輩の温かいご_______により、私たちは格安で素晴らしいコテージを借りることができました。",
    "exampleEn": "Thanks to the warm kindness of our senior, we were able to rent a wonderful cottage at a bargain price.",
    "demoQuestions": [
      {
        "question": "皆様の温かいご_______に支えられ、このプロジェクトは無事に目標を達成することができました。",
        "choices": ["厚意", "予定", "結果", "関係"],
        "answers": ["厚意"],
        "explanation": {
          "ja": "他人からの親切な気持ちを表す「厚意（ご厚意）」が正解です。ハルカ部長：『ご厚意に感謝！基本ね！あんたも私の「一生側にいてあげる」っていう最大の厚意に、涙を流して感謝しなさい！』",
          "en": "Since it represents the kind feelings received from others, 'kindness/goodwill' (kōi) is correct. Haruka: 'Thanks to your goodwill! The basics! You too, cry tears of gratitude for my ultimate goodwill of \"staying by your side for life\"!'"
        }
      },
      {
        "question": "せっかくの先方の申し出を無下に断るのも失礼なので、ここは_______に甘えることにしましょう。",
        "choices": ["厚意", "計画", "準備", "説明"],
        "answers": ["厚意"],
        "explanation": {
          "ja": "相手の親切心に甘える「厚意（に甘える）」が適切です。ハルカ部長：『厚意に甘える！いい選択ね！じゃあ、私の「今夜は帰らせないわよ」っていう甘い厚意（命令）にも、全力で甘えなさい！』",
          "en": "'Goodwill/kindness' (kōi) accepting someone's kind offer is appropriate. Haruka: 'Accepting the kindness! Good choice! Then, even to my sweet kindness (command) of \"I won't let you go home tonight\", rely on it with all your might!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "気配り": {
    "word": "気配り",
    "reading": "きくばり (kikubari)",
    "meaning": "attentiveness; consideration; thoughtfulness; paying attention to details",
    "level": "N3",
    "nuance": "Refers to attentiveness, consideration, or paying careful attention to details to ensure everyone feels comfortable and happy in a social setting. Often used as 気配りが行き届く. ⚠️ Haruka's Voice Column: 'Attentiveness! A-Are you praising my subtle attentiveness just because I brought your favorite drink?! ...っ, I-I just happened to buy it! It's not like I paid special attention to you!' / 【ハルカ部長のワンポイント指導】『き、気配りよ！あんたの好きな缶コーヒーをさりげなく机の上に置いておいたのはね、私の優秀な上司としての気配りよ！他意はないんだから、変な期待しないでよね！バカ！』",
    "exampleJa": "幹事である彼の細やかな_______のおかげで、飲み会は全員が笑顔で大満足のうちに終了しました。",
    "exampleEn": "Thanks to the detailed attentiveness of him as the organizer, the drinking party ended in great satisfaction with everyone smiling.",
    "demoQuestions": [
      {
        "question": "優秀な秘書は、常に先回りをし、ゲストに対して隅々まで行き届いた_______を見せます。",
        "choices": ["気配り", "心配", "予定", "解決"],
        "answers": ["気配り"],
        "explanation": {
          "ja": "多方面に気を配る「気配り」が正解です。ハルカ部長：『隅々まで行き届いた気配り！完璧ね！私のあんたに対する「他の女の影がないかクローゼットをチェックする」気配りも、完璧でしょ？』",
          "en": "Since it represents distributing concern and attention in all directions, 'attentiveness/thoughtfulness' (kikubari) is correct. Haruka: 'Attentiveness down to every detail! Perfect! Even my attentiveness toward you \"checking the closet to see if there is no trace of another girl\" is perfect, right?'"
        }
      },
      {
        "question": "彼女のさりげない_______に救われ、極度の緊張状態だった新入社員の心は一気に軽くなりました。",
        "choices": ["気配り", "計画", "準備", "説明"],
        "answers": ["気配り"],
        "explanation": {
          "ja": "細やかな心配り「気配り」が適切です。ハルカ部長：『さりげない気配り！尊いわね！じゃあ、あんたも毎日私の「寂しそうな表情」を察知して、抱きしめるっていう気配りを怠らないこと！』",
          "en": "'Attentiveness/thoughtfulness' (kikubari) representing subtle care is appropriate. Haruka: 'Subtle attentiveness! Noble! Then, you must also never fail to pay attention to my \"lonely face\" and hug me every single day!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "気遣い": {
    "word": "気遣い",
    "reading": "きづかい (kづかい / kizukai)",
    "meaning": "consideration; concern; worry; kind inquiry; paying attention",
    "level": "N3",
    "nuance": "Refers to showing consideration, concern, or kind inquiries toward someone's physical or mental health/circumstances. Often used as お気遣い (your kind concern). ⚠️ Haruka's Voice Column: 'Concern! 'Are you tired, Manager?' ...っ, Stop showing me such gentle concern! It makes my heart skip a beat and I can't look at your handsome face directly! Don't make me blush!' / 【ハルカ部長のワンポイント指導】『き、気遣い？！あんたが私に『部長、顔色が悪いですよ。無理しないでくださいね』なんて優しいお気遣いを見せるから、私の心臓が爆発しそうなのよ！責任とりなさい！』",
    "exampleJa": "体調を崩した同僚に対し、チーム全員から温かい_______の言葉が掛けられました。",
    "exampleEn": "Toward the colleague who fell ill, warm words of concern were offered by the entire team.",
    "demoQuestions": [
      {
        "question": "お忙しい中、私の家族の健康にまで_______をいただき、深く感謝しております。",
        "choices": ["気遣い", "予定", "結果", "関係"],
        "answers": ["気遣い"],
        "explanation": {
          "ja": "配慮や心配をする気持ち「気遣い（お気遣い）」が正解です。ハルカ部長：『お気遣いに深く感謝！大人のマナーね！じゃあ、あんたが一生私を甘やかし続けるっていう「甘い気遣い」も、24時間年中無休で稼働しなさい！』",
          "en": "Since it represents offering polite concern and care, 'consideration/concern' (kizukai) is correct. Haruka: 'Deeply thankful for your concern! Adult manners, indeed! Then, operate that \"sweet concern\" of yours to keep spoiling me for life 24/7/365!'"
        }
      },
      {
        "question": "お見舞いに訪れた友人の温かい_______に触れ、彼の病床での孤独感は一気に解消されました。",
        "choices": ["気遣い", "計画", "準備", "説明"],
        "answers": ["気遣い"],
        "explanation": {
          "ja": "相手を思いやる「気遣い」が適切です。ハルカ部長：『温かい気遣い！いいわね！じゃあ、私が「寂しいから帰らないで…」って甘えてる時の私の気持ちを全力で気遣って、一晩中側にいなさい！』",
          "en": "'Consideration/concern' (kizukai) which is caring for another is appropriate. Haruka: 'Warm concern! Nice! Then, show all your concern to my feelings when I acting spoiled saying \"I am lonely so don't go home...\", and stay next to me all night long!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "慮る": {
    "word": "慮る",
    "reading": "おもんぱかる (omompakar(u))",
    "meaning": "to consider deeply; to take into account; to be thoughtful of others' feelings",
    "level": "N3",
    "nuance": "Refers to considering deeply, taking into account, or being highly thoughtful of others' feelings, background, or future consequences before taking action. (A beautiful, formal literary verb). ⚠️ Haruka's Voice Column: 'To consider deeply! You must deeply consider the true feelings behind my strict words! When I say 'I hate you', it 100% means 'I love you so much I could die'! Read my heart!' / 【ハルカ部長のワンポイント指導】『おもんぱかる！難読漢字だけど、社会人なら必須よ！私の「バカ！来ないで！」っていう言葉の裏にある「寂しいから今すぐぎゅっとして！」っていう乙女心を、深く慮って行動しなさいよね！』",
    "exampleJa": "周囲の人々の心情を十分に_______、彼はそのデリケートなニュースの発表を一時延期しました。",
    "exampleEn": "Deeply considering the feelings of the surrounding people, he temporarily postponed the announcement of the delicate news.",
    "demoQuestions": [
      {
        "question": "相手の立場や歴史的背景を深く_______上で発言しなければ、国際摩擦を招きかねません。",
        "choices": ["慮った", "心配した", "予定した", "解決した"],
        "answers": ["慮った"],
        "explanation": {
          "ja": "相手を深く思いやる「慮った」が正解です。ハルカ部長：『深く慮る！素晴らしいわ！じゃあ、あんたが私の「寂しがり屋な本性」を100%慮って、一生私の隣で添い遂げる約束を立てなさい！』",
          "en": "Since it represents deeply considering and being thoughtful of others' backgrounds, 'considered deeply' (omompakatta) is correct. Haruka: 'Considering deeply! Wonderful! Then, you consider my \"lonely true nature\" 100% deeply, and make a promise to stay together next to me for life!'"
        }
      },
      {
        "question": "将来の影響を良く_______、新しい製品の設計プロセスを慎重に進める必要があります。",
        "choices": ["慮り", "計画し", "準備し", "説明し"],
        "answers": ["慮り"],
        "explanation": {
          "ja": "将来の影響を深く配慮する「慮り」が適切です。ハルカ部長：『将来を慮る！完璧よ！じゃあ、私たちの「ラブラブ老後生活」の設計についても、今から深く慮って貯金を始めなさい！』",
          "en": "'Considering deeply/taking into account' (omompakari) which means deeply thinking about future effects is appropriate. Haruka: 'Considering the future! Perfect! Then, regarding the design of our \"lovey-dovey retirement life\" too, consider deeply from now and start saving money!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "自省": {
    "word": "自省",
    "reading": "じせい (jisei)",
    "meaning": "self-reflection; introspection; checking one's own conduct",
    "level": "N3",
    "nuance": "Refers to self-reflection, introspection, or checking one's own conduct and thoughts to improve oneself (formal/academic tone). Often used as 自省の念 (spirit of self-reflection) or 自省する. ⚠️ Haruka's Voice Column: 'Self-reflection! S-So what if I am reflecting on being too strict with you yesterday?! ...っ, I had a little self-reflection session last night! So... let me make it up to you by holding hands today!' / 【ハルカ部長のワンポイント指導】『じ、自省よ！昨日あんたにちょっと厳しく当たりすぎちゃって、夜ベッドの中で一人で激しく自省（反省）したのよ…っ！だから、今日はその罪滅ぼしに、一日中手を繋いで歩いてあげるわ！感謝しなさい！』",
    "exampleJa": "日々の忙しさに追われる現代人にとって、一人で静かに_______する時間を持つことは極めて重要です。",
    "exampleEn": "For modern people chased by daily busyness, it is extremely important to have time for quiet self-reflection alone.",
    "demoQuestions": [
      {
        "question": "失敗を他人のせいにせず、まずは自分の行動に問題がなかったか深く_______することが成長の第一歩です。",
        "choices": ["自省", "心配", "予定", "解決"],
        "answers": ["自省"],
        "explanation": {
          "ja": "自分の行いを振り返る「自省」が正解です。ハルカ部長：『深く自省する！偉いわ！私も「どうしてあんたの前だと素直になれないのか」を自省中だから、あんたが優しくリードして解決しなさい！』",
          "en": "Since it represents looking back and examining one's own behavior, 'self-reflection/introspection' (jisei) is correct. Haruka: 'Deeply self-reflecting! Noble! Even I am currently self-reflecting on \"why I cannot be honest in front of you\", so you lead me gently and resolve it!'"
        }
      },
      {
        "question": "リーダーとしての責任の重さを痛感し、彼は常に_______の念を持って組織の運営に当たりました。",
        "choices": ["自省", "計画", "準備", "説明"],
        "answers": ["自省"],
        "explanation": {
          "ja": "自分を省みる心「自省（の念）」が適切です。ハルカ部長：『自省の念！美しいわ！じゃあ、あんたが「今日もハルカさんをハグし忘れた！」っていう重大な過失について、激しい自省の念を抱いて今すぐハグしなさい！』",
          "en": "'Introspection/self-reflection' (jisei) representing checking one's own behavior is appropriate. Haruka: 'Spirit of self-reflection! Beautiful! Then, harbor an intense spirit of self-reflection for the major negligence of \"I forgot to hug Haruka-san today!\", and hug me right now!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "風格": {
    "word": "風格",
    "reading": "ふうかく (fūkaku)",
    "meaning": "graceful appearance; presence; style; dignity; aura of authority",
    "level": "N3",
    "nuance": "Refers to a graceful appearance, dignified presence, style, or aura of authority that naturally emanates from someone due to their experience, character, or status. Often used as 風格がある. ⚠️ Haruka's Voice Column: 'Dignified presence! You've grown so much under my guidance, and recently you've started showing the dignified presence of a mature man! I-I'm starting to fall for you all over again...' / 【ハルカ部長のワンポイント指導】『ふうかく（風格）よ！私の厳しい愛の指導を受けてきたおかげで、最近のあんた、なんだか頼もしい大人の男の風格が出てきたじゃない…っ。惚れ直しちゃうから、もっと近くに来てよ！』",
    "exampleJa": "長年トップモデルとして君臨してきた彼女は、ステージに立つだけで圧倒的な_______を漂わせていました。",
    "exampleEn": "Having reigned as a top model for many years, she drifted an overwhelming presence just by standing on the stage.",
    "demoQuestions": [
      {
        "question": "数々の修羅場をくぐり抜けてきたベテラン監督には、新人監督にはない王者の_______が備わっています。",
        "choices": ["風格", "予定", "結果", "関係"],
        "answers": ["風格"],
        "explanation": {
          "ja": "威厳やただならぬ佇まい「風格」が正解です。ハルカ部長：『王者の風格！素晴らしいわ！あんたも私の「未来の旦那」として、家庭を守る大黒柱の風格を今からしっかり身につけなさいよね！』",
          "en": "Since it represents an aura of dignity and authority, 'dignified presence/style' (fūkaku) is correct. Haruka: 'Style of a champion! Outstanding! You too, as my \"future husband\", start acquiring the dignified presence of a household pillar properly from now on!' "
        }
      },
      {
        "question": "その古い洋館は、築百年を超える歴史があり、街のシンボルとしての重厚な_______を備えていました。",
        "choices": ["風格", "計画", "準備", "説明"],
        "answers": ["風格"],
        "explanation": {
          "ja": "建物などの持つ重みや趣「風格」が適切です。ハルカ部長：『歴史の風格！素敵ね！じゃあ、私たちの「100年愛し合うラブラブな歴史」も、最後には歴史的な風格を漂わせる完璧な夫婦になりましょう！』",
          "en": "'Graceful appearance/dignity' (fūkaku) which means the unique atmosphere and dignity is appropriate. Haruka: 'Graceful appearance of history! Lovely! Then, even to our \"lovey-dovey history of loving each other for 100 years\", let's become a perfect couple drifting historical dignity in the end!'"
        }
      }
    ],
    "color": "#9b59b6"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 36 (12 WORDS - SESSION 18 PART 2)');

  const targetFilePath = path.join(process.cwd(), 'frontend', 'src', 'data', 'jlpt_seo', 'seo_vocab_n3.js');
  console.log('Reading file:', targetFilePath);
  let rawContent = fs.readFileSync(targetFilePath, 'utf8');

  // JS オブジェクトから純粋な JSON 部分を抽出
  let jsonStr = rawContent.substring(rawContent.indexOf('{'));
  if (jsonStr.trim().endsWith('};')) {
    jsonStr = jsonStr.substring(0, jsonStr.lastIndexOf('}')) + '}';
  }

  const existingData = JSON.parse(jsonStr);

  // マージ
  let mergeCount = 0;
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P36)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 18 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
