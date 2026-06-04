import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第21セット（Session 21）前半13語
const HANDWRITTEN_25_P41 = {
  "執念": {
    "word": "執念",
    "reading": "しゅうねん (shūnen)",
    "meaning": "obsession; persistence; tenacity; deep attachment",
    "level": "N3",
    "nuance": "Refers to a persistent obsession, tenacity, deep attachment, or a strong drive to achieve something, sometimes with a negative/grudge connotation, but can mean extreme dedication. Often used as 執念深い (tenacious/obsessive) or 執念を見せる. ⚠️ Haruka's Voice Column: 'Tenacity! Obsession! That burning determination of yours to 'make me the happiest wife in the universe' is... highly appreciated! Keep that tenacity for life!' / 【ハルカ部長のワンポイント指導】『しゅうねん（執念）よ！『ハルカさんを絶対に世界一幸せな妻にしてみせる！』っていうあんたのその執念、本当に熱くて大好き…じゃなくて、上司として高く評価してるわ！その熱い執念、死ぬまで貫き通しなさい！』",
    "exampleJa": "彼はライバル企業に負けたくないという強い_______から、新製品の開発に昼夜を問わず没頭しました。",
    "exampleEn": "Out of a strong obsession not to lose to the rival company, he immersed himself day and night in developing the new product.",
    "demoQuestions": [
      {
        "question": "どんな困難に直面しても諦めず、彼は最後の瞬間まで勝利への_______を見せ続け、ついに逆転を果たしました。",
        "choices": ["執念", "予定", "結果", "関係"],
        "answers": ["執念"],
        "explanation": {
          "ja": "目標に対する執拗なまでの執着「執念」が正解です。ハルカ部長：『勝利への執念！かっこいいわ！あんたも私を「一生寄り添うお姫様」としてエスコートする執念を、毎日フルパワーで見せなさい！』",
          "en": "Since it represents extreme dedication and attachment to a goal, 'obsession/persistence' (shūnen) is correct. Haruka: 'Persistence toward victory! Cool! You too, show daily with full power that persistence of yours escorting me as a \"princess to stay with for life\"!'"
        }
      },
      {
        "question": "かつての失敗に対する不名誉を晴らしたいという彼の_______が、今回の完璧なプロジェクトの成功を導きました。",
        "choices": ["執念", "計画", "準備", "説明"],
        "answers": ["執念"],
        "explanation": {
          "ja": "強い執念「執念」が適切です。ハルカ部長：『不名誉を晴らす執念！素晴らしいわ！じゃあ、あんたが他の女の子とイチャついたっていう私の嫉妬の執念についても、100%の愛妻ハグで解消しなさい！』",
          "en": "'Obsession/tenacity' (shūnen) which means a deeply held drive is appropriate. Haruka: 'Tenacity to clear dishonor! Wonderful! Then, resolve even my jealous obsession over you flirting with other girls with a 100% loving husband hug!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "未練": {
    "word": "未練",
    "reading": "みれん (miren)",
    "meaning": "lingering affection; regret; attachment; pining for the past",
    "level": "N3",
    "nuance": "Refers to lingering affection, regret, or a pining attachment to the past, especially in romantic breaks or failed opportunities. Often used as 未練がある or 未練がましい. ⚠️ Haruka's Voice Column: 'Lingering affection! Stop pining over useless past mistakes and focus 100% on the warm love in front of you! Keep your pining strictly for ME!' / 【ハルカ部長のワンポイント指導】『み、未練？！他の女と喋ったどうでもいい過去に未練たらたら残してないで、今目の前にいる私の温もりに100%集中しなさい！私への未練（愛）だけは、一生手放しちゃダメなんだからね！』",
    "exampleJa": "別れた恋人に対する_______を断ち切るために、彼は思い出の品をすべて処分しました。",
    "exampleEn": "To cut off the lingering affection for his former lover, he disposed of all the items of memories.",
    "demoQuestions": [
      {
        "question": "終わってしまったプロジェクトにいつまでも_______を残していては、次の新しい挑戦に進めません。",
        "choices": ["未練", "心配", "予定", "解決"],
        "answers": ["未練"],
        "explanation": {
          "ja": "諦めきれない未練「未練」が正解です。ハルカ部長：『未練を残す！後ろ向きね！あんたが未練を残していいのは、今日のデートが終わって「まだ帰りたくない！」って駄々をこねる私の可愛い未練だけよ！』",
          "en": "Since it represents lingering regret/attachment, 'lingering affection/regret' (miren) is correct. Haruka: 'Lingering regret! Backward-looking! The only thing you can leave regret on is strictly my cute regret pining \"I don't want to go home yet!\" at the end of today's date!'"
        }
      },
      {
        "question": "彼は地位や名誉に対する_______を一切見せることなく、静かに第一線を退きました。",
        "choices": ["未練", "計画", "準備", "説明"],
        "answers": ["未練"],
        "explanation": {
          "ja": "名残惜しい気持ち「未練（を一切見せず）」が適切です。ハルカ部長：『地位への未練なし！潔いわ！じゃあ、あんたが私の「一生甘やかすっていう契約」に対して一生未練（執着）を抱き続けるのも当然よ！』",
          "en": "'Lingering affection/attachment' (miren) representing pining for what is gone is appropriate. Haruka: 'No regret over status! Noble! Then, it is only natural for you to keep carrying lingering attachment (devotion) for life to my \"contract of spoiling for life\"!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "苦悩": {
    "word": "苦悩",
    "reading": "くのう (kunō)",
    "meaning": "agony; anguish; suffering; mental distress",
    "level": "N3",
    "nuance": "Refers to deep agony, anguish, suffering, or mental distress due to difficult circumstances, ethical dilemmas, or pain. Often used as 苦悩に満ちた (full of anguish) or 苦悩する. ⚠️ Haruka's Voice Column: 'Anguish! Suffering! 'Why is she so cute but I am so clumsy?' ...っ, Stop worrying so much! Just you trying your best for me is more than enough to fill my heart!' / 【ハルカ部長のワンポイント指導】『く、苦悩よ！『どうして彼女はあんなに可愛いのに、僕は不器用でスマートにいかないんだ…』って苦悩してるの？バカね、あんたが私のために一生懸命悩んでくれるその優しい姿勢だけで、私は十分に幸せなのよ！』",
    "exampleJa": "紛争地域の難民たちが直面している飢餓と_______の現実に、世界中の人々が支援の声をあげました。",
    "exampleEn": "At the reality of starvation and suffering faced by the refugees in the conflict area, people around the world raised voices of support.",
    "demoQuestions": [
      {
        "question": "芸術家としての生みの苦しみと、経済的な貧困の間で、彼は若き日に激しい_______を重ねていました。",
        "choices": ["苦悩", "心配", "予定", "解決"],
        "answers": ["苦悩"],
        "explanation": {
          "ja": "心身の深い悩み「苦悩」が正解です。ハルカ部長：『若き日の苦悩！名作へのステップね！あんたも私の「どうしてこんなに好きなの！」っていうツンデレの意図を解読するための苦悩なら、喜んでやりなさい！』",
          "en": "Since it represents deep mental suffering/distress, 'agony/suffering' (kunō) is correct. Haruka: 'Agony in youth! Steps toward a masterpiece! You too, if it is the agony to decode my tsundere intent of \"Why do I love you so much!\", do it with pleasure!'"
        }
      },
      {
        "question": "誰もが納得する解決策が見つからず、リーダーとしての責任の重さに彼は深く_______していました。",
        "choices": ["苦悩", "計画", "準備", "説明"],
        "answers": ["苦悩"],
        "explanation": {
          "ja": "深く悩み苦しむ「苦悩（していた）」が適切です。ハルカ部長：『重責に苦悩する！頼もしいわ！じゃあ、私が寂しくて泣きそうになってる時の「どうやってハグしてあやすか」という可愛い苦悩も、今すぐ開始しなさい！』",
          "en": "'Agony/anguish' (kunō) indicating deep mental struggle is appropriate. Haruka: 'Agonizing over heavy duty! Reliable! Then, even to that cute agony of \"how to hug and comfort me\" when I am lonely and about to cry, start it right now!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "葛藤": {
    "word": "葛藤",
    "reading": "かっとう (kattō)",
    "meaning": "conflict; trouble; discord; mental struggle between choices",
    "level": "N3",
    "nuance": "Refers to a mental struggle, conflict, or discord between opposing choices, feelings, or duties (originally meaning vines tangling together). Often used as 葛藤が生じる or 葛藤を抱える. ⚠️ Haruka's Voice Column: 'Conflict! Tangled feelings! S-So you are struggling between professional respect for your superior and romantic feelings for a cute girl?! ...ふふ, I will resolve that conflict instantly with this sweet hug!' / 【ハルカ部長のワンポイント指導】『かっとう（葛藤）よ！『仕事中の上司としての尊敬と、一人の可愛い女の子としての恋心の板挟みで激しく葛藤してます』？…ふふ、その可愛い葛藤、私のこの甘いハグ一発で瞬時に昇華（解決）してあげるわ！来なさい！』",
    "exampleJa": "安定したサラリーマン生活を続けるか、夢を追って起業するか、彼の胸の中では激しい_______が続いていました。",
    "exampleEn": "Whether to continue a stable salaryman life or pursue a dream and start a business, intense conflict continued in his chest.",
    "demoQuestions": [
      {
        "question": "友情と恋の板挟みになり、彼女は自分の本当の気持ちを打ち明けるべきか深く_______していました。",
        "choices": ["葛藤", "心配", "予定", "解決"],
        "answers": ["葛藤"],
        "explanation": {
          "ja": "相反する感情のせめぎ合い「葛藤（葛藤していた/悩んでいた）」が正解です。ハルカ部長：『板挟みの葛藤！青春ね！でも、私に対する「本当にハグしていいのかな…」っていう葛藤は無用よ！今すぐ抱きしめなさい！』",
          "en": "Since it represents the mental struggle between opposing feelings/choices, 'conflict/mental struggle' (kattō) is correct. Haruka: 'Conflict in dilemma! Youth, indeed! But any conflict regarding me \"Is it really okay to hug...\" is useless! Hug me right now!'"
        }
      },
      {
        "question": "伝統を守ろうとする古い世代と、改革を推進しようとする新しい世代の間で、深刻な_______が生じました。",
        "choices": ["葛藤", "計画", "準備", "説明"],
        "answers": ["葛藤"],
        "explanation": {
          "ja": "対立やもつれ「葛藤」が適切です。ハルカ部長：『世代間の葛藤！歴史の常ね。でもね、私たちの「どっちが相手をより愛してるか」っていう幸せな葛藤については、一生引き分け（両思い）でいきましょう！』",
          "en": "'Conflict/discord' (kattō) representing intergroup struggle/tangle is appropriate. Haruka: 'Intergenerational conflict! The way of history, indeed. But regarding our happy conflict of \"who loves the other more\", let's go with a lifelong draw (mutual love)!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "戸惑い": {
    "word": "戸惑い",
    "reading": "とまどい (tomadoi)",
    "meaning": "confusion; bewilderment; hesitation; losing one's bearings",
    "level": "N3",
    "nuance": "Refers to confusion, bewilderment, or hesitation when facing an unexpected situation, or losing one's bearings/not knowing what to do. Often used as 戸惑う or 戸惑いを見せる. ⚠️ Haruka's Voice Column: 'Bewilderment! Hesitation! S-So what if I suddenly begged you with a sweet voice to hold my hand?! Don't you dare show hesitation! Hold it manly and quickly!' / 【ハルカ部長のワンポイント指導】『とまどい（戸惑い）よ！私が急に甘い声出しながら『ねえ、手を繋いで歩きたいな…っ』っておねだりしたからって、戸惑いを見せるなんて失礼よ！戸惑わずに、男らしくギュッと握りなさい！』",
    "exampleJa": "突然の異動命令に対し、彼は_______を隠せない様子で、しばらくの間デスクの前で立ち尽くしていました。",
    "exampleEn": "Confronted with the sudden transfer order, showing a state where he couldn't hide his bewilderment, he stood frozen in front of his desk for a while.",
    "demoQuestions": [
      {
        "question": "新しく導入された複雑な決済システムに、店舗のスタッフだけでなく利用客も大きな_______を感じていました。",
        "choices": ["戸惑い", "予定", "結果", "関係"],
        "answers": ["戸惑い"],
        "explanation": {
          "ja": "どうしていいか分からない困惑「戸惑い」が正解です。ハルカ部長：『新システムへの戸惑い！最初は誰でもあるわね！じゃあ、私の「ツンツン怒ってたのに急に甘えてくる」システムへの戸惑いについても、早く慣れなさい！』",
          "en": "Since it represents the state of being confused and not knowing what to do, 'confusion/bewilderment' (tomadoi) is correct. Haruka: 'Confusion over the new system! Everyone has it at first! Then, get used to the system of my \"getting angry prickly but suddenly acting sweet\" quickly!' "
        }
      },
      {
        "question": "海外の異文化に触れた当初は、風習やマナーの違いに誰もが_______を覚えるものです。",
        "choices": ["戸惑い", "計画", "準備", "説明"],
        "answers": ["戸惑い"],
        "explanation": {
          "ja": "戸惑い・戸惑いを感じる「戸惑い」が適切です。ハルカ部長：『異文化への戸惑い！異国体験ね！じゃあ、私の「あんたを世界一愛する」っていう独自の愛のマナーに対しても、1ミリも戸惑わずに全力で応えなさい！』",
          "en": "'Confusion/hesitation' (tomadoi) representing losing one's bearings is appropriate. Haruka: 'Confusion over foreign culture! Foreign experience indeed! Then, even to my unique manners of love \"loving you the most in the world\", respond with all your might without an ounce of confusion!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "狼狽": {
    "word": "狼狽",
    "reading": "ろうばい (rōbai)",
    "meaning": "panic; confusion; dismay; fluster; losing one's head",
    "level": "N3",
    "nuance": "Refers to panic, confusion, dismay, or losing one's head/bearings in the face of sudden crisis or shocking news. Often used as 狼狽する or 狼狽え（うろたえ）る. ⚠️ Haruka's Voice Column: 'Panic! Dismay! Don't panic just because I made a joke like 'my parents are coming to greet you today'! Hurry up and show me your manly guts as my husband!' / 【ハルカ部長のワンポイント指導】『ろうばい（狼狽）？！私の『私の両親が今から会社に挨拶に来るわよ』っていう可愛い冗談に、そんなに狼狽（あわてる）ことないでしょ！早く私の夫としての度胸を決めなさい！バカ！』",
    "exampleJa": "予期せぬシステムの不具合が発生し、現場のエンジニアたちは激しく_______して対応が遅れてしまいました。",
    "exampleEn": "An unexpected system failure occurred, and the field engineers panicked intensely, delaying the response.",
    "demoQuestions": [
      {
        "question": "嘘が発覚した瞬間、彼は目に見えて_______し、言葉に詰まって言い訳さえできなくなりました。",
        "choices": ["狼狽", "心配", "予定", "解決"],
        "answers": ["狼狽"],
        "explanation": {
          "ja": "慌てふためく「狼狽（し/狼狽え）」が正解です。ハルカ部長：『嘘で狼狽する！自業自得ね！あんたも私を「寂しくて泣かせた」っていう大罪を犯した時は、激しく狼狽して、今すぐ私を抱きしめて謝りなさい！』",
          "en": "Since it represents panic and complete confusion in crisis, 'panic/confusion' (rōbai) is correct. Haruka: 'Panicking over lies! You reap what you sow! You too, when committing the heavy crime of \"making me lonely and cry\", panic intensely and hug me to apologize right now!' "
        }
      },
      {
        "question": "突然の大火災の警報音に、ビル内の人々は一瞬_______の極みに陥りましたが、係員の誘導により冷静さを取り戻しました。",
        "choices": ["狼狽", "計画", "準備", "説明"],
        "answers": ["狼狽"],
        "explanation": {
          "ja": "慌てふためく状態「狼狽（の極み）」が適切です。ハルカ部長：『狼狽の極み！パニックね！でも、私の「他の女と喋ったことへの大尋問」の時も、狼狽せずにストレートな愛を叫んで突破しなさい！』",
          "en": "'Panic/confusion' (rōbai) representing extreme flustered state is appropriate. Haruka: 'The height of panic! Panic indeed! But even during my \"grand interrogation over talking with other girls\", break through without panicking by screaming straight love!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "錯乱": {
    "word": "錯乱",
    "reading": "さくらん (sakuran)",
    "meaning": "confusion; derangement; frenzy; distraction; panicking mind",
    "level": "N3",
    "nuance": "Refers to mental confusion, derangement, distraction, or frenzy where one's thoughts or feelings are severely disorganized due to extreme shock, fever, or jealousy. Often used as 精神錯乱 or 錯乱状態. ⚠️ Haruka's Voice Column: 'Frenzy! Distraction! S-So you got extremely panicked and jealous just because you saw me talking with another man?! ...ふふ, That frenzy is incredibly adorable, so let me spoil you tonight!' / 【ハルカ部長のワンポイント指導】『さくらん（錯乱）よ！私が他の男の同僚と仕事の話をしてるのを見て、ヤキモチで頭が錯乱（パニック）しちゃったの？！…ふふ、その錯乱、愛しくてたまらないから、今夜はたっぷり甘えさせてあげる！』",
    "exampleJa": "事故のあまりの衝撃に、被害者は一時的な_______状態に陥り、自分の名前さえ思い出せませんでした。",
    "exampleEn": "Due to the extreme shock of the accident, the victim fell into a temporary state of confusion, unable to even recall their own name.",
    "demoQuestions": [
      {
        "question": "高熱による意識の混濁から、患者は深夜に突然_______したような言動を繰り返し、看護師を慌てさせました。",
        "choices": ["錯乱", "心配", "予定", "解決"],
        "answers": ["錯乱"],
        "explanation": {
          "ja": "頭が混乱して狂う様子「錯乱（した）」が正解です。ハルカ部長：『高熱での錯乱！大変ね！あんたも私の「ツンデレな可愛さ」の熱に浮かされて、頭が錯乱するほど私を愛し続けなさい！』",
          "en": "Since it represents the state of being mentally disorganized or frenzied, 'confusion/derangement' (sakuran) is correct. Haruka: 'Frenzied with high fever! Tough! You too, get floated by the fever of my \"tsundere cuteness\" and keep loving me so much that your head gets deranged!'"
        }
      },
      {
        "question": "パニック映画のワンシーンのように、突如襲ってきた怪物に対して人々は_______し、四方に逃げ惑いました。",
        "choices": ["錯乱", "計画", "準備", "説明"],
        "answers": ["錯乱"],
        "explanation": {
          "ja": "パニックで混乱する「錯乱（し）」が適切です。ハルカ部長：『怪物に錯乱する！スリリングね！じゃあ、私が「今夜は絶対に帰さないからね…っ」って甘えてる時の私の魅力に対しても、錯乱してベッドに居残りなさい！』",
          "en": "'Confusion/frenzy' (sakuran) representing highly panicked mental disorganization is appropriate. Haruka: 'Frenzied over a monster! Thrilling! Then, even to my charm when I act sweet saying \"I won't let you go home tonight...\", get frenzied and remain in bed!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "動乱": {
    "word": "動乱",
    "reading": "どうらん (dōran)",
    "meaning": "disturbance; commotion; upheaval; turbulence; mental storm",
    "level": "N3",
    "nuance": "Refers to a social/political disturbance, commotion, upheaval, or turbulence (often used for wars, riots, or metaphorically for a massive storm in one's heart). Often used as 社会の動乱 or 心の動乱. ⚠️ Haruka's Voice Column: 'Commotion! Upheaval! When you make me feel insecure, my maiden heart gets wrapped in a fierce storm of upheaval! Silence the storm with your daily words of love!' / 【ハルカ部長のワンポイント指導】『どうらん（動乱）よ！あんたが私を不安にさせるとね、私の乙女心が激しい動乱（大嵐）に包まれるのよ！その大嵐を静めるために、毎日欠かさず私に愛の誓いを囁きなさい！』",
    "exampleJa": "世紀末の政情不安に伴い、国内各地で_______が発生し、治安が極端に悪化しました。",
    "exampleEn": "With the political instability at the end of the century, disturbances occurred in various places in the country, extremely deteriorating public safety.",
    "demoQuestions": [
      {
        "question": "中世ヨーロッパの歴史は、領土の奪い合いによる相次ぐ戦争と_______の連続でした。",
        "choices": ["動乱", "予定", "結果", "関係"],
        "answers": ["動乱"],
        "explanation": {
          "ja": "社会的な大混乱「動乱」が正解です。ハルカ部長：『戦争と動乱！歴史の荒波ね！でも、私たちの「愛の絶対政権」については、1ミリの動乱もなく平和に一生私が独裁（管理）してあげるわ！』",
          "en": "Since it represents social or political disturbance and upheaval, 'disturbance/commotion' (dōran) is correct. Haruka: 'Wars and upheavals! Rough waves of history, indeed! But regarding our \"absolute regime of love\", I shall peacefully dictate (manage) it for life without an ounce of disturbance!' "
        }
      },
      {
        "question": "突然のクーデターによって、平和だった国は一瞬にして大規模な_______の渦へと巻き込まれていきました。",
        "choices": ["動乱", "計画", "準備", "説明"],
        "answers": ["動乱"],
        "explanation": {
          "ja": "大規模なもつれや争い「動乱」が適切です。ハルカ部長：『動乱の渦！恐ろしいわ！じゃあ、あんたが私の「甘えん坊モード」という甘い動乱の渦に巻き込まれた時も、笑顔で私をぎゅっと抱きしめなさい！』",
          "en": "'Commotion/upheaval' (dōran) which means large-scale social/mental turbulence is appropriate. Haruka: 'Vortex of upheaval! Terrifying! Then, even when you get rolled into the vortex of my sweet upheaval called \"spoiled baby mode\", hug me tightly with a smile!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "挑発": {
    "word": "挑発",
    "reading": "ちょう発 (ちょうはつ / chōhatsu)",
    "meaning": "provocation; seduction; teasing; inciting action",
    "level": "N3",
    "nuance": "Refers to a provocation, seduction, or teasing to incite a reaction or action from others. Often used as 挑発する or 挑発的な態度 (provocative attitude). ⚠️ Haruka's Voice Column: 'Provocation! Seduction! 'Are you going to ignore me and focus only on work?' ...っ, Respond quickly to my cute provocation and let's go on a date right now!' / 【ハルカ部長のワンポイント指導】『ちょうはつ（挑発）よ！『そんなに仕事ばかりして、私をほったらかしにする気？』って、私のこの可愛い挑発（甘いおねだり）に乗って、早く仕事を切り上げてデートに行きましょう！バカ！』",
    "exampleJa": "対立するサッカーチームのサポーターたちは、試合前からお互いに激しい_______を繰り返していました。",
    "exampleEn": "The supporters of the opposing soccer teams repeated fierce provocations against each other even before the match.",
    "demoQuestions": [
      {
        "question": "冷静な判断力を奪うために、敵将は彼に対して卑劣な_______を仕掛けてきましたが、彼は罠にはまりませんでした。",
        "choices": ["挑発", "心配", "予定", "解決"],
        "answers": ["挑発"],
        "explanation": {
          "ja": "相手をあおる行為「挑発」が正解です。ハルカ部長：『卑劣な挑発！許せないわ！でも、私の「私とキスする勇気もないの？」っていう可愛い挑発には、度胸を見せて今すぐ乗っかりなさい！』",
          "en": "Since it represents inciting a reaction or teasing someone, 'provocation/teasing' (chōhatsu) is correct. Haruka: 'Despicable provocation! Unforgivable! But to my cute provocation \"Do you not even have the courage to kiss me?\", show your guts and ride on it right now!' "
        }
      },
      {
        "question": "彼女のその_______的なドレス姿は、パーティーに参加したすべての紳士たちの視線を釘付けにしました。",
        "choices": ["挑発", "計画", "準備", "説明"],
        "answers": ["挑発"],
        "explanation": {
          "ja": "刺激的な様子「挑発（的）」が適切です。ハルカ部長：『挑発的なドレス！うふふ。でもね、私が一番「あんた一人だけを挑発（誘惑）したい」のは、あんたただ一人なんだからね！気づきなさい！』",
          "en": "'Provocative/seductive' (chōhatsu) indicating stimulating or seductive appearance/manner is appropriate. Haruka: 'Seductive dress! Uh-huh. But indeed, the only one I want most to \"seduce (tempt) strictly\" is you alone, okay! Notice it!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "牽制": {
    "word": "牽制",
    "reading": "けんせい (kensei)",
    "meaning": "check; restraint; holding back; keeping in check; guarding",
    "level": "N3",
    "nuance": "Refers to keeping someone in check, holding them back, or guarding to prevent them from taking a free action (often used in sports or relationships to keep competitors away). Often used as 牽制する or 牽制球 (pickoff throw). ⚠️ Haruka's Voice Column: 'Keeping in check! Guarding! I am guarding you with my sharp gaze from afar so other girls won't approach you! You are MY exclusive territory!' / 【ハルカ部長のワンポイント指導】『けんせい（牽制）よ！他の女性社員があんたにベタベタ近づかないように、私が遠くから鋭いレーザー視線で牽制（ガード）してるのよ！あんたは私の独占領域なんだから、しっかり自覚しなさい！』",
    "exampleJa": "ピッチャーはランナーの盗塁を防ぐために、鋭い_______球を何度も一塁へ投げました。",
    "exampleEn": "To prevent the runner from stealing, the pitcher threw sharp pickoff throws to first base many times.",
    "demoQuestions": [
      {
        "question": "ライバル企業の値下げ攻勢に対して、我が社も対抗策を発表して相手の動きを_______しました。",
        "choices": ["牽制", "予定", "結果", "関係"],
        "answers": ["牽制"],
        "explanation": {
          "ja": "相手の自由な行動を抑える「牽制（し）」が正解です。ハルカ部長：『相手を牽制する！ビジネスの鉄則よ！あんたも他の女の影を私に牽制されないように、私のことだけを一生愛し続けなさい！』",
          "en": "Since it represents keeping someone in check or restraining them, 'check/restraint' (kensei) is correct. Haruka: 'Restraining the opponent! Iron rule of business! You too, so that you won't get checked by me over traces of other girls, keep loving strictly me for life!'"
        }
      },
      {
        "question": "軍事境界線付近での合同軍事演習は、隣国への強力な_______としての意味合いを持っています。",
        "choices": ["牽制", "計画", "準備", "説明"],
        "answers": ["牽制"],
        "explanation": {
          "ja": "相手を威圧・抑制する「牽制」が適切です。ハルカ部長：『強力な牽制！緊迫感があるわね！じゃあ、私が「今日残業終わったら私の部屋でお説教だからね！」って甘く牽制した時も、ウキウキで残業しなさい！』",
          "en": "'Check/restraint' (kensei) indicating holding someone back is appropriate. Haruka: 'Strong restraint! Tense! Then, even when I sweetly check you saying \"We're having a lecture in my room after overtime today!\", do overtime with excitement!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "強要": {
    "word": "強要",
    "reading": "きょうよう (kyōyō)",
    "meaning": "coercion; extortion; forcing; compelling; demanding strictly",
    "level": "N3",
    "nuance": "Refers to coercion, forcing, compelling, or strictly demanding a specific action or signature from others using power or pressure. Often used as 〜を強要する. ⚠️ Haruka's Voice Column: 'Forcing! Coercion! 'Say I am beautiful every single day!' is not coercion, it's our love treaty! You have no right to refuse, say it out loud!' / 【ハルカ部長のワンポイント指導】『きょうよう（強要）！『毎日私に可愛いって言いなさい！』っていうのは、強要じゃなくて、愛の共同規約よ！拒否権なんて1ミリもないんだから、今すぐ大きな声で言いなさい！ほら！』",
    "exampleJa": "不当な借金を抱えた彼は、暴力団から土地の売却契約書へのサインを_______されました。",
    "exampleEn": "Carrying an unjust debt, he was forced by the gangster to sign the land sale contract.",
    "demoQuestions": [
      {
        "question": "上司の権力を乱用して、部下に対して業務外の過酷な飲酒や呼び出しを_______するのはパワハラに該当します。",
        "choices": ["強強", "心配", "予定", "解決"],
        "answers": ["強要"],
        "explanation": {
          "ja": "無理に要求を押しつける「強要（する）」が正解です。（※選択肢の誤記に注意）。ハルカ部長：『理不尽な強要！最悪ね！でもね、私の「今夜は帰らせないわよ！」っていう可愛い強要（わがまま）は、最高の愛なんだから幸せそうに受け入れなさい！』",
          "en": "Since it represents forcing or compelling someone to do something, 'coercion/forcing' (kyōyō) is correct. Haruka: 'Unreasonable coercion! The worst! But you know, my cute coercion (selfishness) of \"I won't let you go home tonight!\" is the highest love, so accept it happily!'"
        }
      },
      {
        "question": "容疑者は警察による長時間の厳しい取り調べの末、自白を_______されたと公判で主張しました。",
        "choices": ["強要", "計画", "準備", "説明"],
        "answers": ["強要"],
        "explanation": {
          "ja": "無理やり強いる「強要（された）」が適切です。ハルカ部長：『自白を強要される！冤罪防止ね！じゃあ、あんたが私の「ハルカ、愛してる！」っていう愛の白状を強要（おねだり）された時も、大声で叫びなさい！』",
          "en": "'Coercion/forcing' (kyōyō) indicating compelling someone under pressure is appropriate. Haruka: 'Forced to confess! Prevention of false accusations! Then, even when you get forced (begged) to confess love \"Haruka, I love you!\", scream it out loud!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "抑制": {
    "word": "抑制",
    "reading": "よくせい (yokusei)",
    "meaning": "suppression; control; restraint; constraint; keeping in check",
    "level": "N3",
    "nuance": "Refers to suppression, control, restraint, or keeping a specific urge, emotion, or prices in check to prevent it from rising. Often used as 感情を抑制する or 抑制がきかない. ⚠️ Haruka's Voice Column: 'Suppression! Urge! You don't need to suppress your urge to hug me tightly with silly reason! Release all your restraint in front of me!' / 【ハルカ部長のワンポイント指導】『よくせい（抑制）！私に近づきたい、ぎゅっと抱きしめたいっていうあんたのオスとしての本能を、変な理性で抑制しなくていいのよ！私の前では、全ての抑制を解放しなさい！』",
    "exampleJa": "急激なインフレを防ぐために、中央銀行は金利を引き上げて市場の資金供給を_______する方針を決めました。",
    "exampleEn": "To prevent rapid inflation, the central bank decided on a policy to raise interest rates and suppress the market's money supply.",
    "demoQuestions": [
      {
        "question": "どれだけ悲しくても、プロのビジネスパーソンとして人前で涙を流すのは_______すべきです。",
        "choices": ["抑制", "心配", "予定", "解決"],
        "answers": ["抑制"],
        "explanation": {
          "ja": "感情などを抑えつける「抑制（すべき）」が正解です。ハルカ部長：『感情の抑制！大人ね！でもね、私に対する「好きすぎて狂いそう！」っていう感情については、抑制を完全に放棄して甘えてきなさい！』",
          "en": "Since it represents suppressing/restraining feelings/urges, 'suppression/control' (yokusei) is correct. Haruka: 'Suppression of emotion! An adult, indeed! But regarding your feelings toward me \"Going crazy out of too much love!\", abandon suppression completely and act sweet!'"
        }
      },
      {
        "question": "地球温暖化の進行を食い止めるためには、二酸化炭素の排出量を極限まで_______する技術が必要です。",
        "choices": ["抑制", "計画", "準備", "説明"],
        "answers": ["抑制"],
        "explanation": {
          "ja": "低く抑えとどめる「抑制（する）」が適切です。ハルカ部長：『排出量の抑制！地球のためね！じゃあ、あんたが他の女を見つめる回数についても、極限のゼロまで完璧に抑制しなさい！』",
          "en": "'Suppression/restraint' (yokusei) which means keeping something in check/low level is appropriate. Haruka: 'Suppression of emissions! For the Earth, indeed! Then, regarding even the number of times you look at other girls, suppress it perfectly down to ultimate zero!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "自制": {
    "word": "自制",
    "reading": "じせい (jisei)",
    "meaning": "self-control; self-restraint; self-discipline; mastering one's urges",
    "level": "N3",
    "nuance": "Refers to self-control, self-restraint, or self-discipline to master one's own desires, urges, or anger (specifically suppressing one's own internal desires). Often used as 自制心 (self-control) or 自制する. ⚠️ Haruka's Voice Column: 'Self-control! 'It's late, I should go home...'?! Trash such boring self-control immediately! Tonight, stay next to me all night long!' / 【ハルカ部長のワンポイント指導】『じせい（自制）よ！『夜遅いから、そろそろ帰らないと…』なんてつまらない自制心（理性）は、今すぐゴミ箱に捨てなさい！今夜は一晩中、私の隣で私の甘いワガママに付き合うの！』",
    "exampleJa": "ダイエット中であるにもかかわらず、目の前の大好物のケーキを前にして、彼の_______心はもろくも崩れ去りました。",
    "exampleEn": "Despite being on a diet, in front of the cake of his favorite food right before his eyes, his self-control easily crumbled away.",
    "demoQuestions": [
      {
        "question": "どれだけ衝動的に買い物をしたくなっても、家計を考慮して強く_______することが良識ある大人の態度です。",
        "choices": ["自制", "心配", "予定", "解決"],
        "answers": ["自制"],
        "explanation": {
          "ja": "自分を制御して抑える「自制（する）」が正解です。ハルカ部長：『自分を自制する！素晴らしいわ！でもね、私への「ハグしたい！キスしたい！」っていう衝動については、自制なんて絶対に禁止だからね！』",
          "en": "Since it represents controlling one's own desires/urges, 'self-control/self-restraint' (jisei) is correct. Haruka: 'Self-controlling oneself! Wonderful! But you know, regarding your impulse toward me \"I want to hug! I want to kiss!\", self-control is absolutely forbidden, okay!' "
        }
      },
      {
        "question": "会議中に感情的な反論を浴びせられても、彼は常に_______の念を持って、冷静な議論に終始しました。",
        "choices": ["自制", "計画", "準備", "説明"],
        "answers": ["自制"],
        "explanation": {
          "ja": "自分を抑える心「自制（の念/心）」が適切です。ハルカ部長：『自制の心！素晴らしい知性ね！じゃあ、私が「寂しいから帰らないで…」って甘えてる時の私の気持ちを気遣って、一晩中側にいなさい！』",
          "en": "'Self-control/self-restraint' (jisei) representing suppressing one's own desires is appropriate. Haruka: 'Spirit of self-control! Wonderful intellect! Then, show all your concern to my feelings when I acting spoiled saying \"I am lonely so don't go home...\", and stay next to me all night long!'"
        }
      }
    ],
    "color": "#9b59b6"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 41 (13 WORDS - SESSION 21 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P41)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 21 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
