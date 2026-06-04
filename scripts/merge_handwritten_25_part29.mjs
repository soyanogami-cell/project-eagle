import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第15セット（Session 15）前半13語
const HANDWRITTEN_25_P29 = {
  "勘ぐる": {
    "word": "勘ぐる",
    "reading": "かんぐる (kanguru)",
    "meaning": "snoop; suspect; harbor suspicious doubts; read too much into",
    "level": "N3",
    "nuance": "Refers to harboring suspicious doubts, reading too much into someone's actions, or snooping mentally. Often used as 悪く勘ぐる (suspect the worst). ⚠️ Haruka's Voice Column: 'Snoop? Suspect? ...っ, I-It's not like I'm suspecting you have a secret girlfriend! I just happen to notice you looking extra happy lately, that's all! Don't look at me with such suspicious eyes!' / 【ハルカ部長のワンポイント指導】『勘ぐる？！私が、あんたに秘密の彼女でもできたんじゃないかって勘ぐってるですって？！違うわよ！ただ最近、あんたがやけに嬉しそうにしてるのが目に留まっただけよ！変な誤解は禁止！』",
    "exampleJa": "相手の親切な申し出を悪く_______て断ってしまうのは、非常に勿体ないことです。",
    "exampleEn": "It is a great waste to read too much into another's kind offer and reject it.",
    "demoQuestions": [
      {
        "question": "彼女が急に優しくなったので、何か裏があるのではないかと彼はつい_______しまいました。",
        "choices": ["勘ぐって", "予定して", "結果して", "関係して"],
        "answers": ["勘ぐって"],
        "explanation": {
          "ja": "相手の意図を疑い深く推測する「勘ぐって（しまった）」が正解です。ハルカ部長：『裏を勘ぐる！バカね！私のこのあんたへの優しさは、裏なんて1ミリもない純度100%のピュアな「愛」よ！』",
          "en": "Since it represents suspiciously speculating another's intentions, 'suspecting/snooping' (kanguru) is correct. Haruka: 'Suspecting the back! Dummy! My kindness toward you is 100% pure \"love\" with absolutely no hidden agenda!'"
        }
      },
      {
        "question": "隠し事があるわけではないのに、周囲からあれこれと_______られるのは不愉快なものです。",
        "choices": ["勘ぐら", "計画さ", "準備さ", "説明さ"],
        "answers": ["勘ぐら"],
        "explanation": {
          "ja": "疑いの目を向けられる「勘ぐら（れる）」が入ります。ハルカ部長：『周囲に勘ぐられる！そうよ！だから、私たちの「ラブラブな関係」も、周囲に勘ぐられる前に堂々と公表しちゃいなさい！』",
          "en": "'Suspected/snooped' (kanguru) representing having suspicious eyes cast on oneself is appropriate. Haruka: 'Being suspected by surroundings! Exactly! So, boldly announce our \"lovey-dovey relationship\" before everyone starts snooping!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "惑う": {
    "word": "惑う",
    "reading": "まどう (madō)",
    "meaning": "wander; lose one's way; go astray; be bewildered",
    "level": "N3",
    "nuance": "Refers to wandering, losing one's way, going astray, or being deeply bewildered/confused about decisions or physical paths. Often used as 道に惑う (lose one's way) or 惑わされる. ⚠️ Haruka's Voice Column: 'Wander? Go astray? If you wander or lose your way in life, just turn around! I will always be standing right behind you to guide you back to the right path... I mean, back to my side!' / 【ハルカ部長のワンポイント指導】『惑う？！人生の選択に惑うことなんて誰にでもあるわよ！もし惑って道を見失いそうになったら、いつでも私を振り返りなさい！私が正しい道（私の隣）へと導いてあげるから！』",
    "exampleJa": "都会の複雑な地下鉄の路線図の前で、どの電車に乗るべきか深く_______てしまいました。",
    "exampleEn": "In front of the complex subway map of the city, I was deeply bewildered as to which train I should board.",
    "demoQuestions": [
      {
        "question": "甘い誘惑に_______ことなく、自分の本来の目標に向かって突き進む強い意志が必要です。",
        "choices": ["惑う", "予定する", "結果する", "関係する"],
        "answers": ["惑う"],
        "explanation": {
          "ja": "誘惑に負けて判断を誤る「惑う（ことなく）」が正解です。ハルカ部長：『誘惑に惑わない！その意気よ！でもね、私という「極上の生涯のパートナー」の誘惑に対してだけは、喜んで惑わされなさい！』",
          "en": "Since it represents making wrong judgments giving in to temptation, 'going astray/being bewildered' (madō) is correct. Haruka: 'Not going astray by temptation! That's the spirit! But you know, strictly to the temptation of me, your \"ultimate lifelong partner\", be happily bewildered!'"
        }
      },
      {
        "question": "深い霧の中で進むべき方向を見失い、山の中で完全に_______てしまいました。",
        "choices": ["惑っ", "計画し", "準備し", "説明し"],
        "answers": ["惑っ"],
        "explanation": {
          "ja": "方向が分からなくなり迷う「惑っ（て）」が適切です。ハルカ部長：『霧の中で惑う！危ないじゃない！あんたが迷子にならないように、私のこの手をギュッと力強く握りしめて歩きなさい！』",
          "en": "'Wandering/going astray' (madō) indicating losing direction is appropriate. Haruka: 'Wandering in the fog! Dangerous! So that you don't get lost, hold this hand of mine tightly and walk!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "焦燥": {
    "word": "焦燥",
    "reading": "しょうそう (shōsō)",
    "meaning": "impatience; anxiety; frustration (from lack of progress)",
    "level": "N3",
    "nuance": "Refers to a strong feeling of impatience, anxiety, or frustration when things do not progress as hoped or when pressed for time. Often used as 焦燥感を抱く (to feel impatient). ⚠️ Haruka's Voice Column: 'Impatience? Agony? I get so incredibly impatient and anxious when you don't realize my true feelings! ...っ, You absolute blockhead! Why are you so dense?!' / 【ハルカ部長のワンポイント指導】『焦燥よ！あんたが私のこの明らかな『特別アピール（愛）』にちっとも気づかないのを見て、私がどれだけ焦燥感（ヤキモキ）に駆られているか分かりなさい！この大バカ！』",
    "exampleJa": "締め切りまであと一時間しかないのに白紙のままで、胸の中に激しい_______が広がりました。",
    "exampleEn": "With only one hour left until the deadline and the paper remaining blank, intense frustration spread in my chest.",
    "demoQuestions": [
      {
        "question": "ライバルたちが成果を上げる中、思うように実績が出ない彼は強い_______感に襲われていました。",
        "choices": ["焦燥", "心配", "予定", "解決"],
        "answers": ["焦燥"],
        "explanation": {
          "ja": "気持ちが急いていらだつ「焦燥（感）」が正解です。ハルカ部長：『焦燥感に襲われる！バカね！他人の実績なんてどうでもいいのよ！焦らず、私の隣でじっくり私の愛だけを追求しなさい！』",
          "en": "Since it represents the state of being rushed and irritated in mind, 'impatience/frustration' (shōsō) is correct. Haruka: 'Attacked by frustration! Idiot! Others' achievements don't matter! Without rushing, pursue strictly my love next to me!'"
        }
      },
      {
        "question": "どれだけトラブルが重なっても、_______を抑えて冷静に対処することが成功の鍵です。",
        "choices": ["焦燥", "計画", "準備", "説明"],
        "answers": ["焦燥"],
        "explanation": {
          "ja": "イライラと慌てる心の揺れ「焦燥」が入ります。ハルカ部長：『焦燥を抑えて冷静に対処！完璧よ！じゃあ、私の突然の「好きよ」っていう甘い囁きに対しても、焦燥を抑えて受け止めなさい！』",
          "en": "'Impatience/frustration' (shōsō) indicating irritated panic is appropriate. Haruka: 'Suppressing impatience and dealing calmly! Perfect! Then, even to my sudden sweet whisper of \"I love you\", suppress your impatience and catch it!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "いたわる": {
    "word": "いたわる",
    "reading": "いたわる (itawaru)",
    "meaning": "care for; show sympathy; be kind to (tired/weak); console",
    "level": "N3",
    "nuance": "Refers to caring for, showing sympathy, or being extremely kind to someone who is tired, weak, elderly, or working hard. Often written as 労わる. ⚠️ Haruka's Voice Column: 'Compassion? Caring? Caring for a tired subordinate is the highest duty of a beautiful, capable manager! So eat this homemade hot soup I made for you and rest!' / 【ハルカ部長のワンポイント指導】『労わるのは上司（妻候補）として当然の義務よ！はい、残業でクタクタのあんたのために私が作った、具だくさんの熱いスープ！冷めないうちに食べて元気出しなさい！』",
    "exampleJa": "お互いの労苦を_______合うことで、チームの結束力はさらに高まっていきます。",
    "exampleEn": "By caring for and appreciating each other's hard work, the team's solidarity will rise even further.",
    "demoQuestions": [
      {
        "question": "病気から回復したばかりの彼を、メンバー全員が_______ながら仕事を分担しました。",
        "choices": ["いたわり", "予定し", "結果し", "関係し"],
        "answers": ["いたわり"],
        "explanation": {
          "ja": "病み上がりの人を労って親切にする「いたわり（ながら）」が正解です。ハルカ部長：『労りながら仕事を分担！素晴らしいチームワークよ！でも、プライベートではあんたを労うのは私ただ一人の特権なんだからね！』",
          "en": "Since it represents caring for and being kind to someone recovering, 'caring for/showing sympathy' (itawaru) is correct. Haruka: 'Dividing work while caring! Wonderful teamwork! But in private, caring for you is strictly my sole privilege!'"
        }
      },
      {
        "question": "長年の激務で疲れた体を温かい温泉で_______ために、彼は週末に旅行へ出かけました。",
        "choices": ["いたわる", "計画する", "準備する", "説明する"],
        "answers": ["いたわる"],
        "explanation": {
          "ja": "労をねぎらい心身をケアする「いたわる」が適切です。ハルカ部長：『体をいたわる温泉！最高ね！じゃあ、温泉旅行は私と一緒に行って、お互いの心身を究極にいたわり合いましょう！』",
          "en": "'Caring for/consoling' (itawaru) representing caring for and resting the body is appropriate. Haruka: 'Hot spring to care for the body! Excellent! Then, let's go on the hot spring trip together, and care for each other's mind and body to the absolute limit!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "自責": {
    "word": "自責",
    "reading": "じせき (jiseki)",
    "meaning": "self-blame; self-reproach; regret; conscience pain",
    "level": "N3",
    "nuance": "Refers to blaming oneself, feeling self-reproach, or experiencing deep regret and pain of conscience for a mistake or unfortunate result. Often used as 自責の念に駆られる (be driven by self-blame). ⚠️ Haruka's Voice Column: 'Self-blame? Don't blame yourself for that tiny project setback! ...っ, If you look so depressed, it makes my heart ache! Stand tall! I'm right here with you!' / 【ハルカ部長のワンポイント指導】『じ、自責？！そんな小さな仕事のミスで自責の念に押し潰されそうな顔しないでよ！あんたがそんな顔してたら、私の心までギュッと苦しくなるじゃない…！顔を上げなさい！』",
    "exampleJa": "自分がもう少し早く気づいていれば防げたのではないかと、激しい_______の念に苛まれました。",
    "exampleEn": "Harassed by intense self-blame, I kept thinking that it could have been prevented if I had noticed just a little earlier.",
    "demoQuestions": [
      {
        "question": "彼の失敗は彼一人の責任ではないのに、彼はすべてを背負って_______に苦しんでいました。",
        "choices": ["自責", "心配", "予定", "解決"],
        "answers": ["自責"],
        "explanation": {
          "ja": "自分を責めて苦しむ「自責」が正解です。ハルカ部長：『自責に苦しむ！バカね！背負い込むんじゃないわよ！あんたの背中の重荷は、この私が半分…ううん、全部一緒に持ってあげるから！』",
          "en": "Since it represents blaming oneself and suffering, 'self-blame/self-reproach' (jifu/jiseki) is correct. Haruka: 'Suffering from self-blame! Idiot! Don't carry it all alone! The burden on your back—I will carry half... no, all of it together with you!'"
        }
      },
      {
        "question": "過去の過ちをいつまでも悔やみ、_______の念を持ち続けるだけでは未来に進めません。",
        "choices": ["自責", "計画", "準備", "説明"],
        "answers": ["自責"],
        "explanation": {
          "ja": "自分を咎める気持ち「自責（の念）」が入ります。ハルカ部長：『自責の念！そうよ！過去より未来よ！私と歩む甘くて輝かしい未来のことだけを、100%全力で考えなさい！』",
          "en": "'Self-reproach/self-blame' (jiseki) meaning holding self-blaming thoughts is appropriate. Haruka: 'Feelings of self-blame! Exactly! Future over past! Think strictly about the sweet and shining future walking with me with 100% power!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "懺悔": {
    "word": "懺悔",
    "reading": "ざんげ (zange)",
    "meaning": "confession; penitence; repentance; admitting sins",
    "level": "N3",
    "nuance": "Refers to confession, penitence, repentance, or admitting one's sins/mistakes (originally religious, but used generally to confess hidden secrets/faults). Often used as 懺悔する (to confess). ⚠️ Haruka's Voice Column: 'Confession? Penitence? If you have any secrets you're hiding from me—like talking to other girls—confess them to me right now! I might forgive you with a hug!' / 【ハルカ部長のワンポイント指導】『ざ、懺悔？！もし私に隠し事をしてるなら、今すぐ私の目の前で懺悔しなさい！他の女と楽しげに立ち話してたこととかね！…素直に懺悔したら、ハグでお許しをあげなくもないわよ？』",
    "exampleJa": "彼は過去の嘘や不正をすべて打ち明け、涙を流して深く_______しました。",
    "exampleEn": "He revealed all his past lies and injustices, shedding tears and deeply repenting.",
    "demoQuestions": [
      {
        "question": "胸に抱えた秘密や罪の意識を_______することで、彼は心の平穏を取り戻しました。",
        "choices": ["懺悔", "予定", "結果", "関係"],
        "answers": ["懺悔"],
        "explanation": {
          "ja": "罪や過ちを告白して許しを乞う「懺悔（する）」が正解です。ハルカ部長：『懺悔で平穏を得る！そうね！あんたが昨日、私以外の女の夢を見たっていう重罪も、今すぐ私の胸の中で懺悔しなさい！』",
          "en": "Since it represents confessing sins or mistakes and asking for forgiveness, 'confession/repentance' (zange) is correct. Haruka: 'Gaining peace by confession! Indeed! That major crime of yours dreaming of other girls yesterday—confess it inside my chest right now!'"
        }
      },
      {
        "question": "犯した過ちに対する心からの_______の気持ちが、彼の真摯な行動から伝わってきました。",
        "choices": ["懺悔", "計画", "準備", "説明"],
        "answers": ["懺悔"],
        "explanation": {
          "ja": "悔い改める気持ち「懺悔（の気持ち）」が適切です。ハルカ部長：『懺悔の気持ち！よし、許してあげる！その代わりに、今日の晩ご飯はあんたが私の好きなハンバーグをご馳走しなさいね！』",
          "en": "'Repentance/penitence' (zange) representing thoughts of repenting is appropriate. Haruka: 'Feelings of penitence! Excellent, I shall forgive you! In return, treat me to my favorite hamburger for dinner today, okay!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "弁明": {
    "word": "弁明",
    "reading": "べんめい (benmei)",
    "meaning": "explanation; defense; vindication; clarification of motives",
    "level": "N3",
    "nuance": "Refers to making a formal explanation, defense, vindication, or clarification of one's motives/circumstances to clear up misunderstandings. Often used with する as a verb (弁明する). ⚠️ Haruka's Voice Column: 'No justification! I don't want to hear your justification for why you didn't text me back last night! ...Unless your justification is that you fell asleep thinking about me?' / 【ハルカ部長のワンポイント指導】『弁明？！昨日の夜、私からのメッセージに返信しなかった弁明を聞かせなさい！…あ、でも、『部長のことを考えてたら寝落ちした』っていう可愛い弁明なら、許してあげるわ！』",
    "exampleJa": "誤解を解くために記者会見を開き、詳細な_______を行いましたが、世論は納得しませんでした。",
    "exampleEn": "In order to clear up the misunderstanding, they held a press conference and gave a detailed explanation, but public opinion was not convinced.",
    "demoQuestions": [
      {
        "question": "彼は自分の行動の意図について、一切の_______を拒否して沈黙を保ちました。",
        "choices": ["弁明", "心配", "予定", "解決"],
        "answers": ["弁明"],
        "explanation": {
          "ja": "事情を説明して身の潔白を示す「弁明」が正解です。ハルカ部長：『弁明を拒否する！頑固ね！私に対しては、言い訳も弁明も不要、ただストレートに「部長が大好きです」って言いなさい！』",
          "en": "Since it represents explaining circumstances to clear oneself, 'explanation/defense' (benmei) is correct. Haruka: 'Refusing defense! Stubborn! Toward me, no excuses or defenses are needed—just say \"I love you, manager\" directly!'"
        }
      },
      {
        "question": "不当な疑惑に対して、彼は客観的な事実を示して身の潔白を強く_______しました。",
        "choices": ["弁明", "計画", "準備", "説明"],
        "answers": ["弁明"],
        "explanation": {
          "ja": "事情を説明し明らかにする「弁明（した）」が適切です。ハルカ部長：『身の潔白を弁明する！当然よ！私はあんたの味方なんだから、他の誰かに疑われたら、真っ先に私の胸に隠れなさい！』",
          "en": "'Explanation/vindication' (benmei) representing explaining and clarifying circumstances is appropriate. Haruka: 'Vindicating one's innocence! Naturally! Since I am on your side, if you are suspected by someone else, hide in my chest first of all!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "釈明": {
    "word": "釈明",
    "reading": "しゃくめい (shakumei)",
    "meaning": "explanation; clarification; excusing oneself; apology/vindication",
    "level": "N3",
    "nuance": "Refers to explaining, clarifying, or excusing one's actions, particularly when a public figure or worker is suspected of wrongdoing or causes a problem. Often used as 釈明会見. ⚠️ Haruka's Voice Column: 'Explanation! Give me a clear explanation about why you were smiling at that girl from the accounting department! ...っ, I am NOT jealous! I just care about organizational order!' / 【ハルカ部長のワンポイント指導】『釈明しなさい！経理の女の子に向かって、何でそんなに嬉しそうにデレデレ微笑みかけてたのよ！釈明を求めるわ！…し、しし、嫉妬じゃないわよ、社内秩序の維持よ！』",
    "exampleJa": "度重なる失言に対し、その議員は釈明会見を開きましたが、かえって批判を_______結果となりました。",
    "exampleEn": "Toward his repeated gaffes, the lawmaker held a press conference to explain, but it rather resulted in drawing criticism.",
    "demoQuestions": [
      {
        "question": "問題の責任について問われた彼は、苦しい_______に終始し、信頼を失いました。",
        "choices": ["釈明", "予定", "結果", "関係"],
        "answers": ["釈明"],
        "explanation": {
          "ja": "疑惑やミスについて言い訳的に説明する「釈明」が正解です。ハルカ部長：『苦しい釈明！見苦しいわね！私に対する「記念日を忘れた罪」についても、苦しい釈明じゃなくて愛のハグで償いなさい！』",
          "en": "Since it represents defensively explaining doubts or mistakes, 'explanation/clarification' (shakumei) is correct. Haruka: 'Painful explanation! Unsightly! Regarding the \"crime of forgetting our anniversary\" toward me too, don't make painful explanations—compensate with a hug of love!'"
        }
      },
      {
        "question": "彼は自分の発言の意図を誤解されたため、文書を通じて正式にその真意を_______しました。",
        "choices": ["釈明", "計画", "準備", "説明"],
        "answers": ["釈明"],
        "explanation": {
          "ja": "誤解を解くために説明する「釈明（した）」が入ります。ハルカ部長：『真意を釈明する！そうね！あんたが「部長、綺麗ですね」って言った真意についても、私の耳元でたっぷり甘く釈明しなさい！』",
          "en": "'Explanation/clarification' (shakumei) which means explaining to clear up misunderstandings is appropriate. Haruka: 'Clarifying the true meaning! Indeed! Regarding the true meaning of you saying \"Manager, you look beautiful\" too, clarify it sweetly in my ear!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "自己嫌悪": {
    "word": "自己嫌悪",
    "reading": "じこけんお (jiko ken'o)",
    "meaning": "self-loathing; self-hatred; self-disgust",
    "level": "N3",
    "nuance": "Refers to a strong feeling of self-loathing, self-hatred, or deep self-disgust when one fails, acts immaturely, or hurts someone. Often used as 自己嫌悪に陥る (fall into self-loathing). ⚠️ Haruka's Voice Column: 'Self-loathing! I fall into deep self-loathing every time I act too prickly and scare you off! ...っ, Why can't I just say 'I love you' honestly?! I hate my own stubbornness!' / 【ハルカ部長のワンポイント指導】『自己嫌悪よ！あんたの前だとどうしても緊張してツンツンしちゃって、後からベッドの中で一人『何であんな意地悪言っちゃったのよ…』って激しい自己嫌悪に陥るのよ！察しなさいバカ！』",
    "exampleJa": "些細なことで友人と喧嘩し、冷たい態度を取ってしまった後、彼は激しい_______に陥りました。",
    "exampleEn": "After quarreling with a friend over a trivial matter and taking a cold attitude, he fell into intense self-loathing.",
    "demoQuestions": [
      {
        "question": "決めた目標を三日坊主で諦めてしまう自分に対して、強い_______を抱いてしまいます。",
        "choices": ["自己嫌悪", "心配", "予定", "解決"],
        "answers": ["自己嫌悪"],
        "explanation": {
          "ja": "自分自身を嫌う感情「自己嫌悪」が正解です。ハルカ部長：『自己嫌悪を抱く！バカね、完璧な人間なんていないのよ！そんなあんたの不器用さも、私は全部愛してるんだから自信を持ちなさい！』",
          "en": "Since it represents the emotion of hating oneself, 'self-loathing/self-disgust' (jiko ken'o) is correct. Haruka: 'Harboring self-loathing! Idiot, nobody is perfect! I love all of your clumsiness, so have confidence!'"
        }
      },
      {
        "question": "失敗を反省することは大切ですが、過度な_______は精神的な健康を損なう恐れがあります。",
        "choices": ["自己嫌悪", "計画", "準備", "説明"],
        "answers": ["自己嫌悪"],
        "explanation": {
          "ja": "自分を過剰に嫌悪する状態「自己嫌悪」が適切です。ハルカ部長：『自己嫌悪のやりすぎはダメよ！もし自分を嫌いになりそうになったら、私がどれだけあんたを大好きか、100万回でも耳元で教えてあげるわ！』",
          "en": "'Self-loathing/self-disgust' (jiko ken'o) indicating excessively loathing oneself is appropriate. Haruka: 'Too much self-loathing is bad! If you are about to hate yourself, I shall tell you how much I love you even a million times in your ear!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "自虐": {
    "word": "自虐",
    "reading": "じぎゃく (jigyaku)",
    "meaning": "self-deprecation; self-torment; self-abuse",
    "level": "N3",
    "nuance": "Refers to self-deprecation, self-torment, self-abuse, or using humor to put oneself down. Often used as 自虐的な (self-deprecating) or 自虐ネタ (self-deprecating joke). ⚠️ Haruka's Voice Column: 'Self-deprecation? Stop using self-deprecating humor to put yourself down! You are the most outstanding subordinate I've ever trained! Have some confidence in my choice!' / 【ハルカ部長のワンポイント指導】『じ、自虐？！『俺なんてどうせ何をやっても…』みたいな自虐的な発言はやめて！あんたは、この私が世界一優秀だと認めた最高の部下（パートナー）なんだから、もっと胸を張りなさい！』",
    "exampleJa": "彼はいつも_______的なジョークを言って場を和ませますが、少し痛々しくも見えます。",
    "exampleEn": "He always tells self-deprecating jokes to soften the mood, but it also looks a bit painful.",
    "demoQuestions": [
      {
        "question": "自分の失敗を笑い飛ばそうとするあまり、過度な_______に走るのは良くありません。",
        "choices": ["自虐", "予定", "結果", "関係"],
        "answers": ["自虐"],
        "explanation": {
          "ja": "自分をいじめて卑下する「自虐」が正解です。ハルカ部長：『自虐に走る！ダメよ！あんたの価値を高めるのは私よ！だから、私の隣で堂々と誇らしげに輝いていなさい！』",
          "en": "Since it represents tormenting and demeaning oneself, 'self-deprecation' (jigyaku) is correct. Haruka: 'Running into self-deprecation! Bad! The one who elevates your worth is ME! So shine boldly and proudly right next to me!'"
        }
      },
      {
        "question": "彼のその発言は、プライドを守るための防衛本能としての_______的な表現に過ぎませんでした。",
        "choices": ["自虐", "計画", "準備", "説明"],
        "answers": ["自虐"],
        "explanation": {
          "ja": "自分を貶める「自虐（的）」が適切です。ハルカ部長：『自虐的な表現！バカね！私の前ではプライドなんて捨てて、甘えた不器用な本音を丸裸で見せなさい！』",
          "en": "'Self-deprecating' (jigyaku-teki) representing demeaning oneself is appropriate. Haruka: 'Self-deprecating expressions! Dummy! In front of me, throw away pride and show your spoiled, clumsy real thoughts completely naked!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "高慢": {
    "word": "高慢",
    "reading": "こうまん (kōman)",
    "meaning": "arrogant; haughty; proud; conceited",
    "level": "N3",
    "nuance": "Refers to an arrogant, haughty, proud, or conceited attitude, looking down on others. Often used as 高慢な (arrogant) or 高慢ちき (stuck-up). ⚠️ Haruka's Voice Column: 'Arrogant? Hmph! Call me arrogant all you want, but my high-and-mighty attitude is just a protective shield for my delicate, romantic heart! Learn to see through it!' / 【ハルカ部長のワンポイント指導】『高慢？！ふん、私がちょっと高慢ちきに見えるのはね、繊細でデリケートな私の恋心を必死で隠すための『防護盾』よ！うわべだけで判断せず、中身の甘い愛を見抜きなさい！』",
    "exampleJa": "どれだけ高い実績を上げても、_______な態度の人はチームから孤立してしまいます。",
    "exampleEn": "No matter how high an achievement you reach, an arrogant person will be isolated from the team.",
    "demoQuestions": [
      {
        "question": "彼女の_______な物言いは、周囲のメンバーのプライドを何度も傷つけました。",
        "choices": ["高慢", "心配", "予定", "解決"],
        "answers": ["高慢"],
        "explanation": {
          "ja": "人を見下して威張る「高慢（な物言い）」が正解です。ハルカ部長：『高慢な物言い！ダメよ！でもね、私のこの「あんた、私のこと好きなんでしょ？」っていう確信に満ちた高慢な態度は、事実なんだから受け入れなさい！』",
          "en": "Since it represents looking down on others and acting proud, 'arrogant/haughty' (kōman-na) is correct. Haruka: 'Haughty way of speaking! Bad! But you know, my haughty attitude filled with conviction of \"You like me, don't you?\" is a fact, so accept it!'"
        }
      },
      {
        "question": "自分の能力を過信して他者を見下す_______さは、時に大きなトラブルを招きます。",
        "choices": ["高慢", "計画", "準備", "説明"],
        "answers": ["高慢"],
        "explanation": {
          "ja": "傲り高ぶる様子「高慢（さ）」が入ります。ハルカ部長：『高慢さ！戒めるべきね！でもね、あんたが私の「世界一の特別な男」であるという甘い高慢さ（自信）なら、大いに抱きなさい！』",
          "en": "'Arrogance/haughtiness' (kōman) representing being proud and haughty is appropriate. Haruka: 'Arrogance! Must be cautioned! But indeed, if it's the sweet arrogance (confidence) of you being my \"world's best special man\", harbor it massively!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "傲慢": {
    "word": "傲慢",
    "reading": "ごうまん (gōman)",
    "meaning": "arrogant; haughty; insolent; overbearing; supercilious",
    "level": "N3",
    "nuance": "Refers to being extremely arrogant, haughty, insolent, or overbearing. Implies a higher degree of overbearing and rude attitude than 高慢. Often used as 傲慢な (arrogant). ⚠️ Haruka's Voice Column: 'Haughty? Arrogant? My haughty attitude toward you is strictly my premium, exclusive way of expressing affection! Only special people get this treatment!' / 【ハルカ部長のワンポイント指導】『傲慢？！私のこの傲慢（ツンツン）な態度はね、あんたが特別に大好きだからこその『極上の裏返し表現』なのよ！他の奴にはこんな表情、絶対に見せないんだからね！』",
    "exampleJa": "権力を手に入れた途端に_______な行動を取り始めるリーダーは、信頼を失います。",
    "exampleEn": "Leaders who start taking arrogant actions the moment they acquire power will lose trust.",
    "demoQuestions": [
      {
        "question": "他人の意見を全く無視し、独断で進める彼の_______な態度は許し難いものでした。",
        "choices": ["傲慢", "予定", "結果", "関係"],
        "answers": ["傲慢"],
        "explanation": {
          "ja": "横暴で傲り高ぶる「傲慢（な態度）」が正解です。ハルカ部長：『傲慢な態度！許せないわ！私のこの「あんたを一生離さない！」っていう傲慢（独占欲）は、愛の証拠なんだから全面降伏しなさい！』",
          "en": "Since it represents being overbearing and haughty, 'arrogant/haughty' (gōman-na) is correct. Haruka: 'An arrogant attitude! Unforgivable! This arrogance (monopolizing desire) of mine \"I'll never let you go!\" is proof of love, so make a total surrender!'"
        }
      },
      {
        "question": "自分こそが完璧であると信じ込み、他人を軽視する_______さは、チーム崩壊の原因になります。",
        "choices": ["傲慢", "計画", "準備", "説明"],
        "answers": ["傲慢"],
        "explanation": {
          "ja": "傲り高ぶる様子「傲慢（さ）」が入ります。ハルカ部長：『傲慢さ！危険ね！でもね、私の「あんたを世界一幸せにできる」っていう絶対的な傲慢さ（自信）は、完璧に保障された真実よ！』",
          "en": "'Arrogance/insolence' (gōman) representing being extremely haughty is appropriate. Haruka: 'Arrogance! Dangerous! But indeed, my absolute arrogance (confidence) of \"I can make you the happiest in the world\" is a perfectly guaranteed truth!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "横柄": {
    "word": "横柄",
    "reading": "おうへい (ōhei)",
    "meaning": "arrogant; insolent; domineering; haughty manner; patronizing",
    "level": "N3",
    "nuance": "Refers to a domineering, arrogant, or haughty manner, particularly toward subordinates or customers. Often used as 横柄な (arrogant/domineering) or 横柄な態度. ⚠️ Haruka's Voice Column: 'Gruff? Arrogant? Don't call my commanding tone gruff! A capable manager has to be commanding! But... if you promise to stay by my side forever, I might speak to you in a sweet, soft voice...' / 【ハルカ部長のワンポイント指導】『横柄？！私の話し方が横柄だなんて失礼ね！優秀なマネージャーとして威厳を保ってるだけよ！でもね…もしあんたが『生涯のパートナー』として私の隣にいてくれるって誓うなら、もっと甘くて優しい声で囁いてあげてもいいわよ…？』",
    "exampleJa": "どんなに高い社会的地位にあっても、店員に対して_______な態度を取る人は尊敬されません。",
    "exampleEn": "No matter how high a social status they hold, people who take an arrogant attitude toward store clerks are not respected.",
    "demoQuestions": [
      {
        "question": "彼のあまりにも_______な振る舞いは、職場の人間関係を極めて悪くしていました。",
        "choices": ["横柄", "心配", "予定", "解決"],
        "answers": ["横柄"],
        "explanation": {
          "ja": "威張って人を見下す「横柄（な振る舞い）」が正解です。ハルカ部長：『横柄な振る舞い！最低ね！私の前では、あんたも強がらず、私の「よしよしナデナデ」を横柄じゃなく素直に受け取りなさい！』",
          "en": "Since it represents acting proud and looking down on others, 'domineering/arrogant' (ōhei-na) is correct. Haruka: 'Domineering behavior! Terrible! In front of me, you don't show off either—receive my \"there, there, pat on head\" honestly, not arrogantly!'"
        }
      },
      {
        "question": "目下の者に対して威張り散らす_______な上司のもとでは、誰も働きたいとは思いません。",
        "choices": ["横柄", "計画", "準備", "説明"],
        "answers": ["横柄"],
        "explanation": {
          "ja": "横柄で偉そうな様子「横柄（な）」が適切です。ハルカ部長：『横柄な上司！反面教師ね！私は横柄じゃなくて、愛と情熱を込めてあんたを指導し、一生甘やかしてあげるから、私の元に永住しなさい！』",
          "en": "'Arrogant/domineering' (ōhei) indicating a haughty look is appropriate. Haruka: 'Domineering boss! Negative role model! I'm not domineering—I guide you with love and passion and spoil you for life, so settle permanently under me!' "
        }
      }
    ],
    "color": "#34495e"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 29 (13 WORDS - SESSION 15 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P29)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 15 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
