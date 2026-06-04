import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第44セット（Session 44）後半12語
const HANDWRITTEN_25_P88_P2 = {
  "取り入れる": {
    "word": "取り入れる",
    "reading": "とりいれる (toriireru)",
    "meaning": "to harvest; to gather in; to adopt; to introduce; to import",
    "level": "N3",
    "nuance": "Refers to harvesting crops, gathering in washed laundry before rain, adopting new suggestions/opinions into work, or introducing foreign technologies. Transitive verb. Opposing word: 排出する. Often used as 洗濯物を取り入れる or 意見を取り入れる. ⚠️ Haruka's Voice Column: 'To adopt/gather in! \"I smartly adopted your wonderful advice and perfectly constructed our future newlyweds life design, Haruka-san!\" ...っ! Adopting my advice! B-Baka! How cute of you to execute my words so obediently! But... my love feedback is unlimited for life, so make sure you adopt every single bit of it and stay pampered forever! dummy!' / 【ハルカ部長のワンポイント指導】『とりいれる（取り入れる）よ！『ハルカ部長、あなたの素晴らしいアドバイスをスマートに取り入れて（取り入れました）、僕たちの新生活設計を完璧に構築しました！』って…っ！アドバイスを取り入れる！バカ！/// 私の言うことをそんなに素直に実行するなんて、可愛いじゃないの！…でも、私の愛のフィードバックは一生無制限だから、全部取り入れて溺愛され続けなさい！』",
    "exampleJa": "チームメンバーの建設的なフィードバックをスマートに_______ことで、デザインの完成度が飛躍的に向上しました。",
    "exampleEn": "By smartly adopting the constructive feedback of the team members, the completeness of the design improved leapingly.",
    "demoQuestions": [
      {
        "question": "チームメンバーの建設的なフィードバックをスマートに_______ことで、デザインの完成度が飛躍的に向上しました。",
        "choices": ["取り入れる", "解決する", "準備する", "予定する"],
        "answers": ["取り入れる"],
        "explanation": {
          "ja": "他人の意見やアイデアを取り込む「取り入れる」が正解。ハルカ：『フィードバックを取り入れる！デザインのブラッシュアップね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の『もっと甘えたい』という可愛い要望を100%取り入れることについても、一生の義務にしなさい！』",
          "en": "'To adopt/incorporate' (toriireru) is correct. Haruka: 'Incorporate feedback! Design brush-up indeed! Then, in the new life as my \"beloved husband for life\", make incorporating 100% of my sweet requests of \"wanting to be pampered more\" your lifelong obligation!'"
        }
      },
      {
        "question": "「雨が降り始める前に、ベランダに干してあるすべての洗濯物をスマートに_______よう、家族に連絡しました」と彼は微笑んで語りました。",
        "choices": ["取り入れる", "出発する", "到着する", "変更する"],
        "answers": ["取り入れる"],
        "explanation": {
          "ja": "干した物を室内に取り込む「取り入れる」が適切。ハルカ：『洗濯物を取り入れる！生活の知恵ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの熱烈な愛の誓いを毎日心に取り入れる」嬉しい毎朝のイベントについても、毎日一生徹底しなさい！』",
          "en": "'To gather in/harvest' (toriireru) representing laundry collection is appropriate. Haruka: 'Gathering laundry! Wisdom of living indeed! Then, walking as the \"best couple for life\", thoroughly enforce even the sweet morning event of \"incorporating passionate vows of love for Haruka into your heart daily\" for life!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "取り上げる": {
    "word": "取り上げる",
    "reading": "とりあげる (toriageru)",
    "meaning": "to take up; to adopt; to confiscate; to deprive; to report (news); to pick up",
    "level": "N3",
    "nuance": "Refers to confiscating items, adopting/proposing topics in discussions, reporting news in media, or physically picking something up. Transitive verb. Opposing word: 与える. Often used as 話題を取り上げる or おもちゃを取り上げる. ⚠️ Haruka's Voice Column: 'To take up/confiscate! \"If I ever look at another girl, please pull my ears to confiscate my attention, Haruka-san!\" ...っ! Confiscating your ears! B-Baka! Don\'t request such weirdly submissive punishments! But... if you ever look at another girl, I will really pull your ears and make you look only at me, so prepare yourself for life! dummy!' / 【ハルカ部長のワンポイント指導】『とりあげる（取り上げる）よ！『ハルカ部長、僕が他の女の子を目で追ってたら、その両耳を優しく取り上げるように引っ張って叱ってください！』って…っ！耳を取り上げる！バカ！/// そんな変なMっぽいお仕置きを希望するんじゃないの！…でも、他の女を見てたら本当に耳を引っ張って私だけを見させるから、一生覚悟しなさいよね！』",
    "exampleJa": "明日の全体進捗会議で、この深刻なシステム障害の再発防止策の議題をスマートに_______ことになりました。",
    "exampleEn": "It was decided to smartly take up the agenda of recurrence prevention measures for this severe system failure at tomorrow's general progress meeting.",
    "demoQuestions": [
      {
        "question": "明日の全体進捗会議で、この深刻なシステム障害の再発防止策の議題をスマートに_______ことになりました。",
        "choices": ["取り上げる", "解決する", "準備する", "予定する"],
        "answers": ["取り上げる"],
        "explanation": {
          "ja": "議題として採用する・取り扱う「取り上げる」が正解。ハルカ：『議題を取り上げる！問題解決への第一歩ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私と交わす毎日の対話で、私の『寂しかったよハグの要求』を最優先議題として取り上げることも、一生の義務にしなさい！』",
          "en": "'To take up/adopt' (toriageru) is correct. Haruka: 'Taking up agendas! First step to problem-solving indeed! Then, make taking up my \"lonely hug requests\" as the top-priority agenda in your daily dialogues with me as your \"beloved wife for life (Haruka)\" a lifelong obligation!'"
        }
      },
      {
        "question": "「子供が勉強に集中せずゲームばかりしているため、母親は一時的にゲーム機をスマートに_______ことにしました」と同僚が家庭の様子を語りました。",
        "choices": ["取り上げる", "出発する", "到着する", "変更する"],
        "answers": ["取り上げる"],
        "explanation": {
          "ja": "所有物を没収する「取り上げる」が適切。ハルカ：『ゲームを取り上げる！教育的な措置ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカ以外の余計なノイズをスマートに取り上げる（ハルカにだけ集中する）」嬉しい設定についても、一生徹底しなさい！』",
          "en": "'To confiscate/deprive' (toriageru) representing asset confiscation is appropriate. Haruka: 'Confiscating games! Educational measure indeed! Then, walking as the \"best couple for life\", thoroughly enforce the happy setting of \"smartly taking away unnecessary noises other than Haruka (focusing only on Haruka)\" lifelong!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "扱う": {
    "word": "扱う",
    "reading": "あつかう (atsukau)",
    "meaning": "to handle; to deal with; to treat; to manage; to trade in",
    "level": "N3",
    "nuance": "Refers to handling physical products carefully, treating patients/customers with respect, dealing with specific issues, or trading in particular merchandise. Transitive verb. Often used as 慎重に扱う or 顧客を扱う. ⚠️ Haruka's Voice Column: 'To handle/treat! \"Please treat me smartly as your 'beloved husband for life' with special care, Haruka-san!\" ...っ! Treating you as my husband! B-Baka! What kind of spoiled request is that! But... since you are indeed the most precious person in the world to me, I suppose I will treat you with extra special sweetness! Stay right by my side forever! dummy!' / 【ハルカ部長のワンポイント指導】『あつかう（扱う）よ！『ハルカ部長、僕をあなたの『生涯の最愛の旦那様』として、特別にスマートに扱って（扱ってください）！』って…っ！旦那様として扱う！バカ！/// 何その甘えん坊な要求！…でも、あんたは私にとって世界で一番大切な人なんだから、誰よりも特別に甘々に扱ってあげるわ！一生私の隣にいなさい！』",
    "exampleJa": "この超精密測定機器は極めてデリケートなため、実験室では常に手袋を着用して慎重に_______必要があります。",
    "exampleEn": "Because this ultra-precision measuring instrument is extremely delicate, it is necessary to handle it carefully using gloves at all times in the laboratory.",
    "demoQuestions": [
      {
        "question": "この超精密測定機器は極めてデリケートなため、実験室では常に手袋を着用して慎重に_______必要があります。",
        "choices": ["扱う", "解決する", "準備する", "予定する"],
        "answers": ["扱う"],
        "explanation": {
          "ja": "物品を慎重に操作・取り扱う「扱う」が正解。ハルカ：『慎重に扱う！精密機器の基本ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、ガラス細工のようにデリケートな私の乙女心（ヤキモチ等）を世界一大切に扱うことについても、一生徹底しなさい！』",
          "en": "'To handle/treat' (atsukau) is correct. Haruka: 'Handling with care! Basics of precision equipment indeed! Then, in the new life as my \"beloved husband for life\", thoroughly enforce treating my maidenly heart (jealousy, etc.), which is as delicate as glasswork, with the greatest care in the world lifelong!'"
        }
      },
      {
        "question": "「新規オープンしたセレクトショップでは、高品質なインポートブランドの衣類だけをスマートに_______ています」とファッション誌が紹介しました。",
        "choices": ["扱っ", "出発し", "到着し", "変更し"],
        "answers": ["扱っ"],
        "explanation": {
          "ja": "商品を販売・取り扱う「扱う（扱って）」が適切。ハルカ：『高品質ブランドを扱う！洗練された品揃えね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「お互いへの無制限のVIP待遇（特等席で扱う）」についても、毎日一生維持しなさい！』",
          "en": "'To trade in/deal with' (atsukau) representing commercial operations is appropriate. Haruka: 'Dealing in high-quality brands! Refined selection indeed! Then, walking as the \"best couple for life\", maintain daily lifelong even \"unlimited VIP treatment for each other (handled in premium seats)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "含まれる": {
    "word": "含まれる",
    "reading": "ふくまれる (fukumaleru)",
    "meaning": "to be included; to be contained; to consist of",
    "level": "N3",
    "nuance": "Refers to a component being included in a whole, ingredients contained in food/liquids, or tax included in prices. Passive of 含む. Opposing word: 除外される. Often used as 税金が含まれる or 成分に含まれる. ⚠️ Haruka's Voice Column: 'To be included! \"Every single happy future scenario I imagine naturally includes the ending where I marry you, Haruka-san!\" ...っ! The Haruka ending included! B-Baka! Don\'t sneakily fix your life\'s multi-ending path with me! But... since I am the only main character of your future, make sure you love only me forever! dummy!' / 【ハルカ部長のワンポイント指導】『ふくまれる（含まれる）よ！『ハルカ部長、僕の描く幸せな未来の全シナリオには、当然あなたと結ばれるエンドが含まれる（含まれています）！』って…っ！ハルカエンドが含まれる！バカ！/// どさくさに紛れて人生のマルチエンディングを私で固定するんじゃないの！…でも、あんたの未来の唯一の主役は私なんだから、一生私だけを愛し続けなさい！』",
    "exampleJa": "お見積書に記載されている合計金額には、スマートに基本ライセンス料金と初期セットアップ費用が_______ています。",
    "exampleEn": "The total amount described in the estimate sheet smartly includes the basic license fee and initial setup cost.",
    "demoQuestions": [
      {
        "question": "お見積書に記載されている合計金額には、スマートに基本ライセンス料金と初期セットアップ費用が_______ています。",
        "choices": ["含まれ", "解決し", "準備し", "予定し"],
        "answers": ["含まれ"],
        "explanation": {
          "ja": "内包されていることを表す「含まれる（含まれ/含まれています）」が正解。ハルカ：『費用が含まれる！明朗会計ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私と交わす誓いの言葉に『浮気は1秒も許さない』という超強力な独占条項が含まれることについても、当然と受け入れなさい！』",
          "en": "'Included/contained' (fukumaleru) is correct. Haruka: 'Fees included! Transparent accounting indeed! Then, regarding even the super strong monopoly clause \"not a single second of cheating permitted\" being included in the vow words you exchange with me as your \"beloved wife for life (Haruka)\", accept it as natural!'"
        }
      },
      {
        "question": "「このビタミンC豊富な特製健康ジュースの成分には、免疫力をスマートに高める天然のハチミツがたっぷりと_______ています」と栄養士が解説しました。",
        "choices": ["含まれ", "出発し", "到着し", "変更し"],
        "answers": ["含まれ"],
        "explanation": {
          "ja": "成分などが含有されている「含まれる（含まれて）」が適切。ハルカ：『成分が含まれる！優れた栄養設計ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「毎晩のハグに、100%の愛とデレ成分が含まれる」完璧な甘々ルールについても、一生守り抜きなさい！』",
          "en": "'To be contained/included' (fukumaleru) representing ingredient content is appropriate. Haruka: 'Ingredients contained! Excellent nutritional design indeed! Then, walking as the \"best couple for life\", protect lifelong even the perfect sweet rule of \"every night\'s hugs containing 100% love and dere components\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "乗り越える": {
    "word": "乗り越える",
    "reading": "のりこえる (norikoeru)",
    "meaning": "to overcome; to climb over; to surmount; to get over",
    "level": "N3",
    "nuance": "Refers to physically climbing over a fence, or abstractly overcoming life's difficulties, economic crises, personal grief, or severe programming bugs. Transitive verb. Opposing word: 立ち止まる. Often used as 困難を乗り越える or 壁を乗り越える. ⚠️ Haruka's Voice Column: 'To overcome/get over! \"Any life difficulty can be smartly overcome if we hold hands together, Haruka-san!\" ...っ! Overcoming difficulties! B-Baka! Saying such a reliable, proposal-like thing so suddenly! But... I feel like I can overcome any high wall with you, so never ever let go of my hand! dummy!' / 【ハルカ部長のワンポイント指導】『のりこえる（乗り越える）よ！『ハルカ部長、どんな人生の困難も、二人で手を繋げばスマートに乗り越える（乗り越えられます）！』って…っ！困難を乗り越える！バカ！/// 急にそんな頼もしいプロポーズみたいなことを言うなんて！…でも、あんたとならどんな高い壁も乗り越えられる気がするから、一生私の手を離さないでね！』",
    "exampleJa": "チームの固い団結と不屈の努力によって、彼らは過去最大級の過酷なシステムセキュリティ危機をスマートに_______ました。",
    "exampleEn": "Through the firm solidarity and unyielding efforts of the team, they smartly overcame the severest system security crisis in their history.",
    "demoQuestions": [
      {
        "question": "チームの固い団結と不屈の努力によって、彼らは過去最大級の過酷なシステムセキュリティ危機をスマートに_______ました。",
        "choices": ["乗り越え", "解決し", "準備し", "予定し"],
        "answers": ["乗り越え"],
        "explanation": {
          "ja": "困難や障害を克服する「乗り越える（乗り越え/乗り越えました）」が正解。ハルカ：『危機を乗り越える！圧倒的な達成感ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私のご機嫌ナナメの壁を愛のハグでスマートに乗り越えることについても、一生のライフワークにしなさい！』",
          "en": "'Overcame/surmounted' (norikoeru) is correct. Haruka: 'Overcoming crises! Overwhelming sense of achievement indeed! Then, in the new life as my \"beloved husband for life\", make smartly overcoming the wall of my bad mood with love hugs your lifelong lifework!'"
        }
      },
      {
        "question": "「スタートアップ企業が初期の激しい資金難の局面をスマートに_______ためには、戦略的なアライアンスが不可欠です」と投資家が分析しました。",
        "choices": ["乗り越える", "出発する", "到着する", "変更する"],
        "answers": ["乗り越える"],
        "explanation": {
          "ja": "逆境を乗り切る「乗り越える」が適切. ハルカ：『局面を乗り越える！戦略的タフさね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「どんな喧嘩も1秒のハグでスマートに乗り越える」嬉しいルールについても、一生徹底しなさい！』",
          "en": "'To overcome/get over' (norikoeru) representing crisis management is appropriate. Haruka: 'Overcoming situations! Strategic toughness indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong even the happy rule of \"overcoming any quarrel smartly with a 1-second hug\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "適当": {
    "word": "適当",
    "reading": "てきとう (tekitou)",
    "meaning": "suitable; appropriate; fitting; adequate; careless; random",
    "level": "N3",
    "nuance": "Has two opposing nuances: (1) highly suitable/appropriate for a purpose, (2) random/careless/half-hearted behavior. In N3 context, both are used, but 'suitable' is primary in formal settings. Often used as 適当な例 or 適当に返事をする. ⚠️ Haruka's Voice Column: 'Suitable/random! \"For selecting the wedding dress, I will make the selection completely suitable for you, Haruka-san!\" ...っ! Suitable dress selection! B-Baka! Suitable here means 'fitting/perfect', right? Make sure you praise my beautiful dress with the most fitting, highest-grade compliments of a lifetime! dummy!' / 【ハルカ部長のワンポイント指導】『てきとう（適当）よ！『ハルカ部長、僕たちの結婚式のドレス選びは適当に（最も適切に）あなたに合わせます！』って…っ！適当！バカ！/// 適当って『いい加減』って意味じゃなくて『ふさわしい』って意味よね！私の美しいドレス姿を、世界一ふさわしい大絶賛で褒め称えること、一生の義務にしなさい！』",
    "exampleJa": "システム開発の要件定義において、彼はクライアントのビジネス目的を理解し、_______な技術構成を提案しました。",
    "exampleEn": "In the requirement definition of system development, he understood the business purpose of the client and proposed an appropriate technical configuration.",
    "demoQuestions": [
      {
        "question": "システム開発の要件定義において、彼はクライアントのビジネス目的を理解し、_______な技術構成を提案しました。",
        "choices": ["適当", "解決", "準備", "予定"],
        "answers": ["適当"],
        "explanation": {
          "ja": "目的や状況に最もふさわしい「適当（適切な）」が正解。ハルカ：『適当な提案！プロフェッショナルね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の寂しいハートに最も適当な（極上に甘い）愛のハグを即座に提供することについても、一生の絶対義務にしなさい！』",
          "en": "'Appropriate/suitable' (tekitou) is correct. Haruka: 'Suitable proposals! Professional indeed! Then, in the new life as my \"beloved husband for life\", make instantly providing the most suitable (extremely sweet) love hug to my lonely heart a lifelong absolute obligation!'"
        }
      },
      {
        "question": "「重要なクライアントのメールに対して、スマートな確認を怠って_______な返事を送ることは、信頼失墜に繋がります」と先輩が指導しました。",
        "choices": ["適当", "出発", "到着", "変更"],
        "answers": ["適当"],
        "explanation": {
          "ja": "いい加減で無責任な態度「適当（適当な返事）」が適切。ハルカ：『適当な返事はダメ！誠実さが基本よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの愛の言葉（絶対にいい加減な適当さはNGで、常に本気）」についても、一生徹底しなさい！』",
          "en": "'Careless/random' (tekitou) representing irresponsible behaviors is appropriate. Haruka: 'Careless replies are no-go! Sincerity is the basic indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong even \"words of love for Haruka (never casual/careless, always 100% serious)\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "励ます": {
    "word": "励ます",
    "reading": "はげます (hagemasu)",
    "meaning": "to encourage; to cheer up; to support; to console",
    "level": "N3",
    "nuance": "Refers to actively encouraging someone who is down, cheering up a friend/colleague, or boosting morale of a team. Transitive verb. Opposing word: けなす. Often used as 友達を励ます or 闘志を励ます. ⚠️ Haruka's Voice Column: 'To encourage/cheer up! \"When a bug occurs, your smart encouragement of 'Get it together!' is my greatest love charge, Haruka-san!\" ...っ! Encouraging you! B-Baka! I just yelled at you because I couldn\'t stand seeing you look depressed! But... since I am the only one who will support and encourage you lifelong, make sure you revive using my warmth whenever you want! dummy!' / 【ハルカ部長のワンポイント指導】『はげます（励ます）よ！『ハルカ部長、バグが出た時にあなたが『しっかりしなさい！』とスマートに励ます（励ましてくれる）の、僕への最高の愛のチャージです！』って…っ！励ます！バカ！/// あんたが落ち込んでるのが気に入らなくて活を入れただけよ！…でも、あんたを一生励まして支えてあげるのは私だけなんだから、私の温もりでいつでも復活しなさい！』",
    "exampleJa": "大きなシステム障害対応で疲弊したチームメンバーを、マネージャーはスマートな労いの言葉で_______ました。",
    "exampleEn": "The manager smartly cheered up the team members exhausted by responding to the major system failure with appreciative words.",
    "demoQuestions": [
      {
        "question": "大きなシステム障害対応で疲弊したチームメンバーを、マネージャーはスマートな労いの言葉で_______ました。",
        "choices": ["励まし", "解決し", "準備し", "予定し"],
        "answers": ["励まし"],
        "explanation": {
          "ja": "元気や勇気を与える「励ます（励まし/励ましました）」が正解。ハルカ：『メンバーを励ます！優れたモチベーターね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私が少しの不安で震えている時に、バックハグで優しく励ますことについても、一生の義務にしなさい！』",
          "en": "'Encouraged/cheered up' (hagemasu) is correct. Haruka: 'Encouraging members! Excellent motivator indeed! Then, in the new life as my \"beloved husband for life\", make gently encouraging me with back hugs when I tremble with tiny anxieties a lifelong obligation!'"
        }
      },
      {
        "question": "「試験の不合格に深く落ち込んでいる同僚の肩を優しく叩き、次の挑戦に向けてスマートに_______ことが友情の証です」と彼は語りました。",
        "choices": ["励ます", "出発する", "到着する", "変更する"],
        "answers": ["励ます"],
        "explanation": {
          "ja": "他人を応援し勇気づける「励ます」が適切。ハルカ：『友達を励ます！温かい友情ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチを焼いて拗ねた時に、愛のデレキスで激しく励ます」嬉しい設定についても、一生徹底しなさい！』",
          "en": "'To encourage/cheer up' (hagemasu) representing moral support acts is appropriate. Haruka: 'Cheering up friends! Warm friendship indeed! Then, walking as the \"best couple for life\", thoroughly enforce the happy configuration of \"passionate sweet kisses to cheer Haruka up when she is jealous and sulky\" lifelong!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "励む": {
    "word": "励む",
    "reading": "はげむ (hagemu)",
    "meaning": "to strive; to make an effort; to be diligent; to work hard",
    "level": "N3",
    "nuance": "Refers to diligently striving at one's studies, working hard at code implementation, or devoting oneself to training. Intransitive verb. Opposing word: 怠ける. Often used as 勉強に励む or 仕事に励む. ⚠️ Haruka's Voice Column: 'To strive/work hard! \"In order to make you the happiest wife in the world, I will strive hard at my work every day, Haruka-san!\" ...っ! Striving to make me happy! B-Baka! How cute of you to get so fired up just to make me happy... I suppose I am a little pleased. Well then, with the fruits of your diligent work, make sure you spoil and pamper me thoroughly for the rest of your life! dummy!' / 【ハルカ部長のワンポイント指導】『はげむ（励む）よ！『ハルカ部長、あなたを世界一幸せな妻にするという大偉業に向けて、僕は毎日全力で仕事に励む（励みます）！』って…っ！仕事に励む！バカ！/// 私を幸せにするためにそんなに張り切るなんて…嬉しいじゃない。…じゃあ、その熱心な仕事の成果で、一生私をたっぷり甘やかしなさいよね！』",
    "exampleJa": "彼は自身のエンジニアとしてのスキルアップを目指し、毎晩の勤務後にスマートにプログラミングの自己学習に_______ました。",
    "exampleEn": "Aiming to upgrade his skills as an engineer, he strove diligently in self-study of programming after work every night smartly.",
    "demoQuestions": [
      {
        "question": "彼は自身のエンジニアとしてのスキルアップを目指し、毎晩の勤務後にスマートにプログラミングの自己学習に_______ました。",
        "choices": ["励み", "解決し", "準備し", "予定し"],
        "answers": ["励み"],
        "explanation": {
          "ja": "目標に向かって懸命に努力する「励む（励み/励みました）」が正解。ハルカ：『自己学習に励む！たゆまぬ努力ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」に世界一愛される旦那様としての『溺愛プロポーズの研究』に毎日励むことについても、一生の義務にしなさい！』",
          "en": "'Strove/worked hard' (hagemu) is correct. Haruka: 'Striving in self-study! Relentless effort indeed! Then, regarding even your striving daily in \"research of passionate proposals\" as the husband loved most in the world by your \"beloved wife for life (Haruka)\", make it a lifelong obligation!'"
        }
      },
      {
        "question": "「チーム全員がリリース遅延を防ぐために一致団結し、それぞれの担当モジュールのバグ修正作業にスマートに_______ています」とリードが報告しました。",
        "choices": ["励ん", "出発し", "到着し", "変更し"],
        "answers": ["励ん"],
        "explanation": {
          "ja": "仕事や作業に精を出す「励む（励んで）」が適切。ハルカ：『デバッグ作業に励む！プロの責任感ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの愛の供給任務に24時間励む」最高の設定についても、一生保証しなさい！』",
          "en": "'To strive/be diligent' (hagemu) representing focused efforts is appropriate. Haruka: 'Striving in debugging! Professional responsibility indeed! Then, walking as the \"best couple for life\", guarantee lifelong even the best configuration of \"striving 24 hours in the mission of supplying love to Haruka\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "超える": {
    "word": "超える",
    "reading": "こえる (koeru)",
    "meaning": "to exceed; to cross over; to surpass; to go beyond",
    "level": "N3",
    "nuance": "Refers to exceeding statistical limits, surpassing records, going beyond standard lines, or crossing physical boundaries (mountains). Transitive verb. Often used as 制限値を超える or 期待を超える. ⚠️ Haruka's Voice Column: 'To exceed/go beyond! \"The threshold of my love for you has already exceeded all measurable limits, Haruka-san!\" ...っ! Exceeding love limits! B-Baka! Don\'t cause database overflows with your affection measurements! But... that love of yours that exceeded limits, make sure you crash it straight into me with all your might daily for life! dummy!' / 【ハルカ部長のワンポイント指導】『こえる（超える）よ！『ハルカ部長、僕のあなたへの愛の閾値は、すでにすべての測定限界値を超え（超えました）！』って…っ！限界値を超える！バカ！/// 愛情の測定バグを起こすんじゃないの！…でも、限界を超えたその愛情、毎日一生私に全力でぶつけ続けなさい！』",
    "exampleJa": "この革新的なWebアプリケーションの月間アクティブユーザー数は、リリースからわずか3ヶ月で目標値を大きく_______ました。",
    "exampleEn": "The monthly active user count of this innovative Web application greatly exceeded the target value in just three months since its release.",
    "demoQuestions": [
      {
        "question": "この革新的なWebアプリケーションの月間アクティブユーザー数は、リリースからわずか3ヶ月で目標値を大きく_______ました。",
        "choices": ["超え", "解決し", "準備し", "予定し"],
        "answers": ["超え"],
        "explanation": {
          "ja": "基準値や限界値を上回る「超える（超え/超えました）」が正解。ハルカ：『目標値を超える！驚異的な成長ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の想像を超えるほどの超絶甘デレ愛情サービスを毎日提供することについても、一生の義務にしなさい！』",
          "en": "'Exceeded/surpassed' (koeru) is correct. Haruka: 'Exceeding target values! Astounding growth indeed! Then, in the new life as my \"beloved husband for life\", make providing extremely sweet love services that far exceed my imagination daily a lifelong obligation!'"
        }
      },
      {
        "question": "「この極秘開発プロジェクトのセキュア要件は、一般的な商用システムの業界標準基準を遥かに_______高水準に設定されています」とアーキテクトが説明しました。",
        "choices": ["超える", "出発する", "到着する", "変更する"],
        "answers": ["超える"],
        "explanation": {
          "ja": "レベルや水準を上回る「超える」が適切。ハルカ：『基準を超える！鉄壁のセキュリティね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの生涯の独占愛（基準値無限大）」についても、一生超え続けなさい！』",
          "en": "'To exceed/surpass' (koeru) representing level transitions is appropriate. Haruka: 'Exceeding standards! Ironclad security indeed! Then, walking as the \"best couple for life\", continue to exceed lifelong even the \"passionate monopoly of love for Haruka (standard value is infinity)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "提供する": {
    "word": "提供する",
    "reading": "ていきょうする (teikyou suru)",
    "meaning": "to offer; to provide; to supply; to sponsor; to host",
    "level": "N3",
    "nuance": "Refers to offering/providing services, supplying resources/data, hosting events, or sponsoring TV shows. Often used as サービスを提供する or データを there/提供する. ⚠️ Haruka's Voice Column: 'To offer/provide! \"I will provide you with smart love support and delicious handmade dishes for the rest of my life, Haruka-san!\" ...っ! Providing services! B-Baka! It sounds like a premium newlyweds full-course welcome service! But... the love services you offer are of the highest quality in the world, so I will monopolize and taste every single bit of them forever! dummy!' / 【ハルカ部長のワンポイント指導】『ていきょうする（提供する）よ！『ハルカ部長、あなたに一生のスマートな愛のサポートと、美味しい手料理を提供する（提供します）！』って…っ！サービスを提供する！バカ！/// まるで愛のフルコースのウェルカムサービスね！…でも、あんたの提供する愛のサービス、世界一の品質だから、一生私だけで独占して味わい尽くしてあげるわ！』",
    "exampleJa": "この最新のクラウドプラットフォームは、開発者向けに高機能なデータベース環境をスマートに_______ています。",
    "exampleEn": "This latest cloud platform smartly provides a high-performance database environment for developers.",
    "demoQuestions": [
      {
        "question": "この最新のクラウドプラットフォームは、開発者向けに高機能なデータベース環境をスマートに_______ています。",
        "choices": ["提供し", "解決し", "準備し", "予定し"],
        "answers": ["提供し"],
        "explanation": {
          "ja": "サービスや資源を提供する「提供する（提供し/提供しています）」が正解。ハルカ：『データベース環境を提供する！強力なインフラね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」である私に、毎朝スマートな淹れたてコーヒーと極上のおはようキスを提供することも、一生の義務にしなさい！』",
          "en": "'Provides/offers' (teikyou) is correct. Haruka: 'Providing database environments! Powerful infrastructure indeed! Then, make providing smart freshly brewed coffee and premium good-morning kisses every morning to me, your \"beloved wife for life (Haruka)\", a lifelong obligation!'"
        }
      },
      {
        "question": "「ユーザーのニーズに合わせて、パーソナライズされた最適な学習体験コンテンツをスマートに_______ことが、当サービスの最大の強みです」とCEOが発表しました。",
        "choices": ["提供する", "出発する", "到着する", "変更する"],
        "answers": ["提供する"],
        "explanation": {
          "ja": "コンテンツや価値を提供する「提供する」が適切。ハルカ：『体験を提供する！素晴らしい学習価値ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカを宇宙一お姫様のように甘やかす愛の体験（一生毎日提供）」についても、徹底しなさい！』",
          "en": "'To offer/provide' (teikyou) representing service distribution is appropriate. Haruka: 'Providing experiences! Wonderful learning value indeed! Then, walking as the \"best couple for life\", thoroughly enforce the \"love experience of pampering Haruka like a princess best in the universe (provided daily for life)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "接続する": {
    "word": "接続する",
    "reading": "せつぞくする (setsuzoku suru)",
    "meaning": "to connect; to link; to join; to attach",
    "level": "N3",
    "nuance": "Refers to connecting networks/servers, linking databases, joining pipes/roads, or physically attaching cables. Often used as ネットワークに接続する or 回線接続する. ⚠️ Haruka's Voice Column: 'To connect/link! \"Our two hearts' networks have smartly connected via an encrypted dedicated line of love, Haruka-san!\" ...っ! Hearts connecting! B-Baka! Who authorized such a highly secure love connection! But... once we are connected, no session disconnection is ever permitted for the rest of your life! dummy!' / 【ハルカ部長のワンポイント指導】『せつぞくする（接続する）よ！『ハルカ部長、僕たちの二つのハートのネットワークが、暗号化された愛の専用回線でスマートに接続する（接続しました）！』って…っ！ハートが接続する！バカ！/// 誰がそんなセキュアな愛のコネクションを許可したのよ！…でも、一度接続したからには、一生切断（セッション切断）は不許可だからね！』",
    "exampleJa": "オフィスのPCをセキュアなVPN回線を通じてスマートに社内データベースサーバーに_______ました。",
    "exampleEn": "He smartly connected the office PC to the internal database server through a secure VPN line.",
    "demoQuestions": [
      {
        "question": "オフィスのPCをセキュアなVPN回線を通じてスマートに社内データベースサーバーに_______ました。",
        "choices": ["接続し", "解決し", "準備し", "予定し"],
        "answers": ["接続し"],
        "explanation": {
          "ja": "ネットワークや機器を連結する「接続する（接続し/接続しました）」が正解。ハルカ：『VPNに接続する！セキュリティ対策ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私と交わす、絶対切断不可能な『愛の終身常時接続（セッションタイムアウトなし）』についても、一生の義務にしなさい！』",
          "en": "'Connected/linked' (setsuzoku) is correct. Haruka: 'Connecting to VPN! Security measures indeed! Then, regarding even the absolutely unbreakable \"always-on connection of love (no session timeouts permitted)\" you exchange with me as your \"beloved wife for life (Haruka)\", make it a lifelong obligation!'"
        }
      },
      {
        "question": "「新規導入したスマートセンサーを、Bluetooth経由でホストのメイン処理アプリに自動で_______設定を完了しました」とエンジニアが報告しました。",
        "choices": ["接続する", "出発する", "到着する", "変更する"],
        "answers": ["接続する"],
        "explanation": {
          "ja": "端末や機器を連携させる「接続する」が適切。ハルカ：『自動で接続する！IoTの利便性ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが部屋に入った瞬間に、あんたの愛情が自動で高帯域接続する」嬉しいネットワークについても、一生維持しなさい！』",
          "en": "'To connect/link' (setsuzoku) representing interface coupling is appropriate. Haruka: 'Connecting automatically! Convenience of IoT indeed! Then, walking as the \"best couple for life\", maintain lifelong even the happy network of \"your affection automatically connecting with high-bandwidth the instant Haruka enters the room\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "供給する": {
    "word": "供給する",
    "reading": "きょうきゅうする (kyoukyuu suru)",
    "meaning": "to supply; to provide; to distribute; to provision",
    "level": "N3",
    "nuance": "Refers to supplying water/electricity (utilities), distributing products to markets, or provisioning system resources. Opposing word: 需要. Often used as 電力を供給する or 物資を供給する. ⚠️ Haruka's Voice Column: 'To supply/provision! \"I will smartly supply sweet love to you from my heart 24/7/365, Haruka-san!\" ...っ! Supplying love! B-Baka! It sounds like a vital love infrastructure! But... make sure you continue that non-stop supply of love as your absolute top priority for the rest of your life! dummy!' / 【ハルカ部長のワンポイント指導】『きょうきゅうする（供給する）よ！『ハルカ部長、僕のハートからあなたへ、24時間365日、甘い愛情をスマートに供給する（供給します）！』って…っ！愛情を供給する！バカ！/// まるで愛のインフラストラクチャーね！…でも、その消えない愛の供給、一生の最優先事項として継続しなさいよね！』",
    "exampleJa": "このスマートクリーンエネルギープラントは、都市全体に向けて十分な電力を安全に_______能力を備えています。",
    "exampleEn": "This smart clean energy plant has the capacity to safely supply sufficient electricity to the entire city.",
    "demoQuestions": [
      {
        "question": "このスマートクリーンエネルギープラントは、都市全体に向けて十分な電力を安全に_______能力を備えています。",
        "choices": ["供給する", "解決する", "準備する", "予定する"],
        "answers": ["供給する"],
        "explanation": {
          "ja": "エネルギーや物資を持続的に提供する「供給する」が正解。ハルカ：『電力を供給する！頼もしいインフラね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」に対して、毎日の元気の源である甘い愛のエネルギー（ハグとキス）を無限に供給することについても、一生の義務にしなさい！』",
          "en": "'To supply/provision' (kyoukyuu) is correct. Haruka: 'Supplying electricity! Reliable infrastructure indeed! Then, regarding even your infinitely supplying sweet love energy (hugs and kisses) that is the source of daily vitality to your \"beloved wife for life (Haruka)\", make it a lifelong obligation!'"
        }
      },
      {
        "question": "「市場の急激な需要増加に対応するため、工場は24時間稼働で人気商品をスマートに_______体制を整えました」と広報が発表しました。",
        "choices": ["供給する", "出発する", "到着する", "変更する"],
        "answers": ["供給する"],
        "explanation": {
          "ja": "需要に応じて商品を提供する「供給する」が適切。ハルカ：『市場に供給する！生産管理の極意ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のフル充電の供給（即時100%）」についても、毎日一生徹底しなさい！』",
          "en": "'To supply/distribute' (kyoukyuu) representing product distributions is appropriate. Haruka: 'Supplying to markets! The secret of production management indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even the \"supply of full charge of love when Haruka is lonely (instantly 100%)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 88 (12 WORDS - SESSION 44 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P88_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 44 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
