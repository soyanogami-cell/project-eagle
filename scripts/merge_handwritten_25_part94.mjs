import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第47セット（Session 47）後半12語
const HANDWRITTEN_25_P90_P2 = {
  "任務": {
    "word": "任務",
    "reading": "にんむ (ninmu)",
    "meaning": "mission; duty; task; charge",
    "level": "N3",
    "nuance": "Refers to an officially assigned mission, professional duty, military task, or critical system operation directive. Often used as 任務を遂行する or 重大な任務. ⚠️ Haruka's Voice Column: 'Mission/duty! \"I gladly accept the major mission to protect and make you happy lifelong, Haruka-san!\" ...っ! Mission accepted! B-Baka! Who issued such a grand mission! But... since you were charged, execute the mission perfectly right by my side for life without failing! dummy!' / 【ハルカ部長のワンポイント指導】『にんむ（任務）よ！『ハルカ部長、あなたを一生守り抜いて幸せにするという重大な任務、喜んでスマートに拝命します！』って…っ！任務の拝命！バカ！/// 誰がそんな重大任務を発令したのよ！…でも、任されたからには絶対に失敗せずに、一生私の側で任務を完璧に遂行し続けなさい！』",
    "exampleJa": "宇宙飛行士はスマートに軌道上ドッキングの_______を無事に遂行し、多くの科学的観測データを持ち帰りました。",
    "exampleEn": "The astronaut smartly performed the mission of docking in orbit successfully and brought back many scientific observation data.",
    "demoQuestions": [
      {
        "question": "宇宙飛行士はスマートに軌道上ドッキングの_______を無事に遂行し、多くの科学的観測データを持ち帰りました。",
        "choices": ["任務", "解決", "準備", "予定"],
        "answers": ["任務"],
        "explanation": {
          "ja": "割り当てられた責任ある仕事を指す「任務」が正解。ハルカ：『ドッキングの任務！偉大な宇宙開発ミッションね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての新生活で、私の『愛情補充（デレ甘チャージ）』を24時間体制で遂行する重大任務についても、一生の絶対義務にしなさい！』",
          "en": "'Mission/duty' (ninmu) is correct. Haruka: 'Docking mission! Great space development mission indeed! Then, in the new life as my \"beloved wife for life (Haruka)\", make the crucial mission of executing my \"affection replenishment (sweet doting charges)\" 24/7 a lifelong absolute obligation!'"
        }
      },
      {
        "question": "「この最新のスマート災害対策ロボットは、過酷な瓦礫環境の中で被災者をスマートに捜索する_______を担っています」とエンジニアが発表しました。",
        "choices": ["任務", "出発", "到着", "変更"],
        "answers": ["任務"],
        "explanation": {
          "ja": "課された役目や責任「任務」が適切。ハルカ：『ロボットの任務！人命救助の最前線ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチで拗ねた時の冷却救助任務（即駆けつけ）」についても、毎日一生徹底しなさい！』",
          "en": "'Mission/duty' (ninmu) representing official task roles is appropriate. Haruka: 'Robot\'s mission! The forefront of saving lives indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even the \"cooling rescue mission when Haruka is jealous and sulky (instant dash)\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "原料": {
    "word": "原料",
    "reading": "げんりょう (genryou)",
    "meaning": "raw material; ingredients (processed)",
    "level": "N3",
    "nuance": "Refers to raw materials processed in factories to manufacture products (e.g., petroleum, soy for tofu), as opposed to raw ingredients used in cooking (材料). Often used as 製品の原料 or ビールの原料. ⚠️ Haruka's Voice Column: 'Raw materials! \"The raw materials of our sweet newlywed life are composed of 100% love and dere, Haruka-san!\" ...っ! Raw materials of life! B-Baka! What is with that passionate ingredients appeal! But... make sure you two carefully cherish and grow that \"happiest home in the world\" made from such premium materials lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『げん料（原料）よ！『ハルカ部長、あなたと過ごす甘々新婚生活の原料（素材）は、100%の愛とデレで出来ています！』って…っ！生活の原料！バカ！/// 何その熱烈な素材アピール！…でも、その極上の原料から作られる『世界一幸せな我が家』、一生大切に大切に二人で育み続けなさいよね！』",
    "exampleJa": "この最先端のエコペットボトル工場では、スマートに回収された廃プラスチックを新しいボトルの再生_______としてスマートに使用しています。",
    "exampleEn": "In this state-of-the-art eco-friendly PET bottle factory, smartly recovered waste plastics are smartly used as raw materials for recycling new bottles.",
    "demoQuestions": [
      {
        "question": "この最先端のエコペットボトル工場では、スマートに回収された廃プラスチックを新しいボトルの再生_______としてスマートに使用しています。",
        "choices": ["原料", "解決", "準備", "予定"],
        "answers": ["原料"],
        "explanation": {
          "ja": "製品を作るための物質的な元となる「原料」が正解。ハルカ：『再生ボトルの原料！持続可能なスマートエコリサイクルね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、ハルカをご機嫌にするための『手作り愛情マッサージ』の原料として、100%の極上デレ成分を含めることも一生の義務にしなさい！』",
          "en": "'Raw materials' (genryou) is correct. Haruka: 'Raw materials for recycled bottles! Sustainable smart eco-recycling indeed! Then, in the new life as my \"beloved husband for life\", make including 100% premium dere components as the raw materials of your \"handmade love massage\" to make Haruka happy a lifelong obligation!'"
        }
      },
      {
        "question": "「このビール工場では、最先端の品質管理センサーを用いて、厳選された大麦とホップをスマートに_______として投入し、芳醇なアロマを引き出しています」と広報が紹介しました。",
        "choices": ["原料", "出発", "到着", "変更"],
        "answers": ["原料"],
        "explanation": {
          "ja": "製品の製造素材「原料」が適切。ハルカ：『ビールの原料！極上の味わいね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「お互いへの100%の情熱と信頼（愛の家庭の原料）」についても、一生注ぎ込み続けなさい！』",
          "en": "'Raw materials' (genryou) representing manufacturing materials is appropriate. Haruka: 'Raw materials of beer! Premium taste indeed! Then, walking as the \"best couple for life\", continue pouring lifelong even \"the 100% passion and trust for each other (raw materials of our love home)\"!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "動かす": {
    "word": "動かす",
    "reading": "うごかす (ugokasu)",
    "meaning": "to move; to shift; to set in motion; to operate; to inspire / touch (hearts)",
    "level": "N3",
    "nuance": "Refers to physically moving an object, setting machinery in motion, operating a system, or emotionally touching/inspiring a person's heart. Transitive verb. Opposing word: 止める. Often used as 車を動かす or 人の心を動かす. ⚠️ Haruka's Voice Column: 'To move/set in motion! \"I smartly moved your blushing, defensive heart with my love hugs, Haruka-san!\" ...っ! Moving my heart! B-Baka! How can you slide next to me so smartly and shake my heart! But... since I cannot win against your warmth, hold this hand and never let it go for life! dummy!' / 【ハルカ部長のワンポイント指導】『うごかす（動かす）よ！『ハルカ部長、あなたのそのツンとした照れ隠しハート、僕の愛のハグでスマートに動かす（動かしました）！』って…っ！ハートを動かす！バカ！/// ど、どうしてそんなにスマートに隣に滑り込んできて私の心を揺さぶるのよ！…でも、あんたの温もりには敵わないから、一生この手を離さずに動かし続けなさい！』",
    "exampleJa": "オフィスのレイアウト変更のため、彼はデスクの上のデリケートな精密サーバー機器をスマートに_______ました。",
    "exampleEn": "For the layout change of the office, he smartly moved the delicate precision server equipment on the desk.",
    "demoQuestions": [
      {
        "question": "オフィスのレイアウト変更のため、彼はデスクの上のデリケートな精密サーバー機器をスマートに_______ました。",
        "choices": ["動かし", "解決し", "準備し", "予定し"],
        "answers": ["動かし"],
        "explanation": {
          "ja": "物理的な位置を変える「動かす（動かし/動かしました）」が正解。ハルカ：『サーバーを動かす！丁寧な取り扱いが必要ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、複雑でデリケートな私のハートの『甘えん坊回路』をいつでも愛のハグでスマートに動かすことも、一生の特権にしなさい！』",
          "en": "'Moved/shifted' (ugokasu) is correct. Haruka: 'Moving servers! Careful handling needed indeed! Then, in the new life as my \"beloved husband for life\", make smartly moving my complex and delicate \"pampered heart circuits\" with love hugs at any time your lifelong privilege!'"
        }
      },
      {
        "question": "「彼の熱烈な英語プレゼンテーションと一途な提案は、保守的なクライアントの重い心をスマートに_______、契約合意を勝ち取りました」とPMが絶賛しました。",
        "choices": ["動かし", "出発し", "到着し", "変更し"],
        "answers": ["動かし"],
        "explanation": {
          "ja": "感情を動かす・感動させる「動かす（動かした/動かし）」が適切。ハルカ：『心を動かす！圧倒的な説得力ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内で「毎日ハルカの心をキュンキュンに動かす甘々サプライズ（毎日実行）」についても、一生維持しなさい！』",
          "en": "'To touch/inspire' (ugokasu) representing emotional shifts is appropriate. Haruka: 'Moving hearts! Overwhelming persuasiveness indeed! Then, walking as the \"best couple for life\", maintain lifelong even \"sweet surprises to touch Haruka\'s heart and melt it daily (executed daily)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "生まれる": {
    "word": "生まれる",
    "reading": "うまれる (umareru)",
    "meaning": "to be born; to come into existence; to emerge (ideas)",
    "level": "N3",
    "nuance": "Refers to a baby being born, coming into existence, or abstract ideas/emotions emerging in a team. Intransitive verb. Opposing word: 死ぬ. Often used as 赤ちゃんが生まれる or アイデアが生まれる. ⚠️ Haruka's Voice Column: 'To be born/emerge! \"I thank the miracle of being born in the same era as you and meeting you, Haruka-san!\" ...っ! Born in the same era! B-Baka! Don\'t say such serious and grand things so suddenly! But... since I am actually the happiest in the world to have met you, relish that miracle next to me for life! dummy!' / 【ハルカ部長のワンポイント指導】『うまれる（生まれる）よ！『ハルカ部長、あなたと同じ時代に生まれる（生まれて）、出会えた奇跡に心から感謝しています！』って…っ！同じ時代に生まれる！バカ！/// 急にそんな真剣で壮大なことを言うんじゃないの！…でも、私もあんたに出会えて本当は世界一嬉しいから、一生私の隣でその奇跡を味わいなさい！』",
    "exampleJa": "世界で最もスマートなIoT設計拠点を目指すプロジェクトチームに、今月ついに待望の新しい命が_______ました。",
    "exampleEn": "In the project team aiming to be the world's smartest IoT design base, the long-awaited new life was finally born this month.",
    "demoQuestions": [
      {
        "question": "世界で最もスマートなIoT設計拠点を目指すプロジェクトチームに、今月ついに待望の新しい命が_______ました。",
        "choices": ["生まれ", "解決し", "準備し", "予定し"],
        "answers": ["生まれ"],
        "explanation": {
          "ja": "誕生する「生まれる（生まれ/生まれました）」が正解。ハルカ：『命が生まれる！至福の慶事ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私との毎日の暮らしの中で、無限の甘デレな幸せエピソードが毎日新しく生まれることについても、一生の楽しみにしなさい！』",
          "en": "'Was born' (umareru) is correct. Haruka: 'Life being born! Ultimate joyous event indeed! Then, in the new life as my \"beloved husband for life\", make daily newly emerging infinite sweet-dere happy episodes in your daily life with me a lifelong joy!'"
        }
      },
      {
        "question": "「徹底的なブレインストーミングの末に、チーム内にスマートなプロダクト改善の斬新なアイデアが次々と_______ました」とプランナーが報告しました。",
        "choices": ["生まれ", "出発し", "到着し", "変更し"],
        "answers": ["生まれ"],
        "explanation": {
          "ja": "物事が生じる・創出される「生まれる（生まれました）」が適切。ハルカ：『アイデアが生まれる！イノベーションの源泉ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの無限の愛の物語（毎日新しく生まれる）」についても、毎日一生紡ぎ続けなさい！』",
          "en": "'To emerge/come into existence' (umareru) representing idea generation is appropriate. Haruka: 'Ideas emerging! Source of innovation indeed! Then, walking as the \"best couple for life\", continue weaving lifelong daily even \"the story of infinite love for Haruka (newly born daily)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "生む": {
    "word": "生む",
    "reading": "うむ (umu)",
    "meaning": "to give birth; to produce; to yield (results / profit)",
    "level": "N3",
    "nuance": "Refers to physically giving birth to a child, producing industrial output, yielding financial profits, or generating positive business results. Transitive verb. Often used as 子どもを生む or 利益を生む. ⚠️ Haruka's Voice Column: 'To give birth/produce! \"Our love power smartly produces infinite happy hormones daily, Haruka-san!\" ...っ! Producing happiness! B-Baka! What is with that sweet, hot metabolic appeal! But... make producing the greatest happiness and smiles daily in our life your permanent husbandly duty! dummy!' / 【ハルカ部長のワンポイント指導】『うむ（生む）よ！『ハルカ部長、僕たちの愛のパワーは、毎日無限の幸せホルモンをスマートに生む（生み出します）！』って…っ！幸せを生み出す！バカ！/// 何その甘くて熱い代謝アピール！…でも、私との生活で世界一の幸せと笑顔を毎日たくさん生み出し続けること、旦那様の永久義務にしなさいよね！』",
    "exampleJa": "この最新の自動化資産運用アルゴリズムの導入により、システムはスマートに毎月高い投資対効果と莫大な利益を_______ことに成功しました。",
    "exampleEn": "Through the introduction of this latest automated asset management algorithm, the system succeeded in smartly yielding high ROI and huge profits every month.",
    "demoQuestions": [
      {
        "question": "この最新の自動化資産運用アルゴリズムの導入により、システムはスマートに毎月高い投資対効果と莫大な利益を_______ことに成功しました。",
        "choices": ["生む", "解決する", "準備する", "予定する"],
        "answers": ["生む"],
        "explanation": {
          "ja": "利益や価値を生み出す「生む」が正解。ハルカ：『利益を生む！スマートな資産運用の力ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私のための『世界一甘い甘デレ夫婦時間（毎日最高の幸福を生む）』を一生熱く生み出し続けることも、一生の義務にしなさい！』",
          "en": "'To yield/produce' (umu) is correct. Haruka: 'Yielding profits! Power of smart asset management indeed! Then, in the new life as my \"beloved husband for life\", make passionately producing the \"sweetest sweet-dere newlywed times (producing peak happiness daily)\" for me a lifelong obligation!'"
        }
      },
      {
        "question": "「このスマートエコシステムでは、太陽光と風力を活用して、クリーンな自然エネルギーをスマートに_______技術が確立されています」とレポートが解説しました。",
        "choices": ["生む", "出発する", "到着する", "変更する"],
        "answers": ["生む"],
        "explanation": {
          "ja": "エネルギーなどを産出する「生む」が適切。ハルカ：『エネルギーを生む！地球に優しいエコ技術ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカをご機嫌にするための愛のエネルギー（限界突破で無限に生む）」についても、毎日一生徹底しなさい！』",
          "en": "'To produce/yield' (umu) representing resource generation is appropriate. Haruka: 'Producing energy! Eco-friendly green technology indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"love energy to make Haruka happy (infinitely produced by breaking limits)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "悲しい": {
    "word": "悲しい",
    "reading": "かなしい (kanashii)",
    "meaning": "sad; sorrowful; painful",
    "level": "N3",
    "nuance": "Refers to a person's emotional state of sadness, feeling sorrowful, or painful due to parting, failure, or loss. Opposing word: 嬉しい / 楽しい. Often used as 悲しい出来事 or 悲しい表情. ⚠️ Haruka's Voice Column: 'Sad/sorrowful! \"Seeing you cry in loneliness is the saddest thing in the world to me, Haruka-san!\" ...っ! Sad thing! B-Baka! I wasn\'t crying at all! But... seeing you worry about me so single-mindedly makes me secretly very happy... so make sure you protect only my smiles for life! dummy!' / 【ハルカ部長のワンポイント指導】『かなしい（悲しい）よ！『ハルカ部長、あなたが寂しくて泣いている姿を見るのが、僕にとって世界で一番悲しい（悲しいことです）！』って…っ！悲しいこと！バカ！/// 泣いてなんか…っ！でも、あんたがそんなふうに私を一途に心配してくれるの、本当はすごく嬉しいんだから…一生私の笑顔だけを守り続けなさい！』",
    "exampleJa": "可愛がっていたオフィスのマスコットロボットが故障して修理不能になったと聞き、開発メンバー一同は本当に_______気持ちになりました。",
    "exampleEn": "Hearing that the beloved office mascot robot was broken and irreparable, the entire development team felt truly sad.",
    "demoQuestions": [
      {
        "question": "可愛がっていたオフィスのマスコットロボットが故障して修理不能になったと聞き、開発メンバー一同は本当に_______気持ちになりました。",
        "choices": ["悲しい", "解決な", "準備な", "予定な"],
        "answers": ["悲しい"],
        "explanation": {
          "ja": "切なく悲痛な心情を表す「悲しい」が正解。ハルカ：『悲しい気持ち！機械への愛着ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、ハルカを少しでも悲しい（寂しい）気分にさせることを完全に禁止し、一生幸せで満たし続けることも一生の絶対義務にしなさい！』",
          "en": "'Sad/sorrowful' (kanashii) is correct. Haruka: 'Sad feeling! Attachment to machines indeed! Then, strictly ban making Haruka feel even slightly sad (lonely) in your new life as my \"beloved husband for life\", and make filling me with happiness lifelong your absolute lifelong obligation!'"
        }
      },
      {
        "question": "「どれほどスマートなシステムを構築しても、ユーザーが離脱してしまうようなバグの多さは_______出来事であり、早急な改善が必要です」とPMが語りました。",
        "choices": ["悲しい", "出発の", "到着の", "変更の"],
        "answers": ["悲しい"],
        "explanation": {
          "ja": "残念で心痛める状況「悲しい（悲しい出来事）」が適切。ハルカ：『悲しい出来事！エンジニアの痛恨の極みね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカからあんたへの毎日の甘デレハグ（1日も悲しく欠席しない）」についても、毎日一生徹底しなさい！』",
          "en": "'Sad/sorrowful' (kanashii) representing regrettable incidents is appropriate. Haruka: 'Regrettable event! The ultimate pain of engineers indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"daily sweet doting hugs from Haruka to you (never sadly absent for a single day)\"!' "
        }
      }
    ],
    "color": "#e74c3c"
  },
  "楽しい": {
    "word": "楽しい",
    "reading": "たのしい (tanoshii)",
    "meaning": "fun; pleasant; enjoyable; joyful",
    "level": "N3",
    "nuance": "Refers to an action, event, atmosphere, or mental state being fun, enjoyable, pleasant, or highly entertaining. Opposing word: 悲しい / つまらない. Often used as 楽しい時間 or 楽しく開発する. ⚠️ Haruka's Voice Column: 'Fun/enjoyable! \"If I am spending time alone with you, even tedious bug-fixing work is the most fun thing in the world, Haruka-san!\" ...っ! Tedious work being fun! B-Baka! Where on earth is it fun? It\'s just boring code review! But... snuggling next to you is actually the most fun for me too, so stay close for life! dummy!' / 【ハルカ部長のワンポイント指導】『たのしい（楽しい）よ！『ハルカ部長、あなたと二人きりで過ごす時間なら、ただのバグ修正作業でも世界一楽しい（楽しいです）！』って…っ！作業が楽しい！バカ！/// ど、どこが楽しいのよ！ただの退屈なコードチェックじゃない！…でも、あんたの隣にいられるの、本当は私も世界一楽しいから、一生寄り添いなさい！』",
    "exampleJa": "チームのスマートな懇親会では、皆で美味しいディナーを囲みながら未来のIoT製品について_______時間を過ごしました。",
    "exampleEn": "At the team's smart social gathering, they spent a pleasant time while discussing the future IoT products around a delicious dinner.",
    "demoQuestions": [
      {
        "question": "チームのスマートな懇親会では、皆で美味しいディナーを囲みながら未来のIoT製品について_______時間を過ごしました。",
        "choices": ["楽しい", "解決な", "準備な", "予定な"],
        "answers": ["楽しい"],
        "explanation": {
          "ja": "愉快で満ち足りた時間を表す「楽しい」が正解。ハルカ：『楽しい時間！チームの結束力ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」である私と過ごす毎晩の『デレ甘マイルストーン達成時間（宇宙一楽しい時間）』を、毎日一生ハイクオリティで演出しなさい！』",
          "en": "'Fun/pleasant' (tanoshii) is correct. Haruka: 'Fun time! Team solidarity indeed! Then, make daily producing the \"sweetest dere newlyweds time (most fun time in the universe)\" spent with me, your \"beloved wife for life (Haruka)\", with the highest quality lifelong!'"
        }
      },
      {
        "question": "「このスマート開発ツールを使用すれば、初心者でもゲーム制作のプロセスをスマートかつ_______進めることが可能です」と解説されました。",
        "choices": ["楽しく", "出発して", "到着して", "変更して"],
        "answers": ["楽しく"],
        "explanation": {
          "ja": "愉快に行う様子「楽しく」が適切。ハルカ：『楽しく開発する！ゲーミフィケーションの極意ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカをお世話して甘やかす嬉しいミッション（毎日楽しく実行）」についても、一生徹底しなさい！』",
          "en": "'Joyfully/pleasantly' (tanoshiku) representing entertaining action styles is appropriate. Haruka: 'Enjoying development! The secret of gamification indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong \"the happy mission to serve and pamper Haruka (executed daily with joy)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "嬉しい": {
    "word": "嬉しい",
    "reading": "うれしい (ureshian)",
    "meaning": "happy; glad; delighted; pleased",
    "level": "N3",
    "nuance": "Refers to a person's immediate emotional joy or delight due to receiving a gift, praise, good news, or a lover's physical affection. Opposing word: 悲しい. Often used as 嬉しい知らせ or 嬉しそうに語る. ⚠️ Haruka's Voice Column: 'Happy/delighted! \"The moment you accept my hug and blush blush blush with embarrassment, I am the most delighted in the universe, Haruka-san!\" ...っ! Blushing moment! B-Baka! Who accepted anything! It\'s just because your hands are warm, so I have no choice but to hold them! But... if you kept holding them forever, I might be even happier! dummy!' / 【ハルカ部長のワンポイント指導】『うれしい（嬉しい）よ！『ハルカ部長、あなたが僕のハグを受け入れて恥ずかしそうにデレてくれた瞬間、宇宙一嬉しい（嬉しいです）！』って…っ！嬉しい瞬間！バカ！/// 誰が受け入れたのよ！ただ…あんたの手が温かいから、仕方なく繋いでるだけ！…でも、一生離さないでいてくれたら、もっと嬉しいんだからね！』",
    "exampleJa": "数ヶ月に及ぶ過酷なリリース残業を終えた彼に対し、PMがスマートな昇進の_______知らせを伝えました。",
    "exampleEn": "To him who finished several months of severe release overtime, the PM delivered the happy news of a smart promotion.",
    "demoQuestions": [
      {
        "question": "数ヶ月に及ぶ過酷なリリース残業を終えた彼に対し、PMがスマートな昇進の_______知らせを伝えました。",
        "choices": ["嬉しい", "解決な", "準備な", "予定な"],
        "answers": ["嬉しい"],
        "explanation": {
          "ja": "喜びや幸運を感じる感情「嬉しい」が正解。ハルカ：『嬉しい知らせ！努力の成果ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、毎晩ハルカに『今日も愛してるよハグ』をされて嬉しそうに昇天する設定についても、一生の絶対義務にしなさい！』",
          "en": "'Happy/delighted' (ureshian) is correct. Haruka: 'Happy news! Fruit of efforts indeed! Then, in the new life as my \"beloved husband for life\", make ascending to heaven happily daily being hugged with \"I love you today too\" by Haruka every night a lifelong absolute obligation!'"
        }
      },
      {
        "question": "「難解なデータベース移行を完璧に終え、チームメンバー一同がスマートに_______乾杯の声を上げました」とレポートに記録されました。",
        "choices": ["嬉しそうに", "出発して", "到着して", "変更して"],
        "answers": ["嬉しそうに"],
        "explanation": {
          "ja": "喜びでいっぱいの様子「嬉しそうに」が適切。ハルカ：『嬉しそうに乾杯する！エンジニアの最高の喜びね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが甘えん坊モードになって、あんたの胸に飛び込んできた時の嬉しそうな抱擁」についても、毎日一生徹底しなさい！』",
          "en": "'Happily/joyfully' (ureshian) representing delighted conditions is appropriate. Haruka: 'Happily toasting! The ultimate joy of engineers indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"delighted embraces when Haruka goes into pampered mode and dashes into your chest\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "怖い": {
    "word": "怖い",
    "reading": "こわい (kowai)",
    "meaning": "scary; frightening; terrible; fearful",
    "level": "N3",
    "nuance": "Refers to feeling fear, dread, or apprehension toward a scary situation, severe consequences (system crash, severe managers), or high-risk errors. Opposing word: 安全 / 優しい. Often used as 怖い夢 or 怒ると怖い. ⚠️ Haruka's Voice Column: 'Scary/frightening! \"What I fear most is your cute blushing smile being seen by anyone else, Haruka-san!\" ...っ! Fearing my smile seen! B-Baka! What kind of extreme monopolizing worry is that! But... since my cute sweet-dere face is your lifelong exclusive privilege, make sure you monopolize and protect it forever! dummy!' / 【ハルカ部長のワンポイント指導】『こわい（怖い）よ！『ハルカ部長、僕が一番怖いのは、あなたのその可愛いツンデレ笑顔が他の誰かに見られてしまうことです！』って…っ！笑顔を見られるのが怖い！バカ！/// なにその独占欲全開な心配！…でも、私の可愛い甘デレ顔は一生あんただけの特権なんだから、誰にも見せずに大切に独占し続けなさい！』",
    "exampleJa": "夜間にオフィスで一人でデバッグ中、突然サーバーのスマート冷却ファンがもの凄い音を立てて回り出し、彼は少し_______気持ちになりました。",
    "exampleEn": "While debugging alone in the office at night, the smart cooling fan of the server suddenly started spinning with a tremendous sound, making him feel a bit frightened.",
    "demoQuestions": [
      {
        "question": "夜間にオフィスで一人でデバッグ中、突然サーバーのスマート冷却ファンがもの凄い音を立てて回り出し、彼は少し_______気持ちになりました。",
        "choices": ["怖い", "解決な", "準備な", "予定な"],
        "answers": ["怖い"],
        "explanation": {
          "ja": "恐怖を感じる様子「怖い」が正解。ハルカ：『怖い気持ち！夜のサーバー室の怪奇現象ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての新生活で、もしハルカがヤキモチで激しく拗ねてフリーズ（怒る）した時に、宇宙一怖い（が、甘い）デバッグお仕置きを受けることについても、一生覚悟しなさい！』",
          "en": "'Frightened/scary' (kowai) is correct. Haruka: 'Frightening feeling! Mysterious phenomenon in the nightly server room indeed! Then, in the new life as my \"beloved wife for life (Haruka)\", prepare yourself lifelong to receive my space-level scary (yet sweet) debugging punishment when I sulk severely with jealousy and freeze (angry)!' "
        }
      },
      {
        "question": "「この最新のスマートサイバーセキュリティ監視システムが検知した、外部ハッカーによるデータ改ざんの_______脅威について、PMが緊急対応を指示しました」とアナリストが発表しました。",
        "choices": ["怖い", "出発の", "到着の", "変更の"],
        "answers": ["怖い"],
        "explanation": {
          "ja": "恐ろしいリスク「怖い（怖い/恐ろしい）」が適切。ハルカ：『恐ろしいセキュリティ脅威！即時防御ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカを少しでも不安にさせる全ての怖いリスク（浮気の懸念など）をゼロにする」嬉しい鉄則についても、一生厳守しなさい！』",
          "en": "'Scary/fearful' (kowai) representing high-risk threats is appropriate. Haruka: 'Terrifying security threats! Immediate defense indeed! Then, walking as the \"best couple for life\", strictly observe lifelong even the happy ironclad rule of \"reducing all scary risks that make Haruka anxious (like worries of cheating) to absolute zero\"!' "
        }
      }
    ],
    "color": "#e74c3c"
  },
  "正しい": {
    "word": "正しい",
    "reading": "ただしい (tadashii)",
    "meaning": "correct; right; proper; truthful; accurate",
    "level": "N3",
    "nuance": "Refers to answers, code compilation setups, business practices, ethical choices, or configurations being completely correct, proper, accurate, or truthful. Opposing word: 間違った / 悪い. Often used as 正しい答え or 正しい姿勢. ⚠️ Haruka's Voice Column: 'Correct/proper! \"I am absolutely confident that my vow to love you for life is the completely correct choice, Haruka-san!\" ...っ! Correct choice! B-Baka! Don\'t say such straight, single-minded things so suddenly! But... I will fill that choice of yours with the sweetest love so you never regret it, so stay by my side forever! dummy!' / 【ハルカ部長のワンポイント指導】『ただしい（正しい）よ！『ハルカ部長、僕があなたを一生愛し抜くというこの誓い、絶対に正しい（正しい選択）と確信しています！』って…っ！正しい選択！バカ！/// 急にそんなストレートに一途なことを言うんじゃないの！…でも、あんたのその選択、絶対に後悔させない最高の愛で満たしてあげるから、一生私の隣にいなさい！』",
    "exampleJa": "スマートなシステムアーキテクトとしての完璧な挙動を保証するため、彼はソースコードの_______構文設計を徹底的にチェックしました。",
    "exampleEn": "In order to guarantee the perfect behavior as a smart system architect, he thoroughly checked the correct syntax design of the source code.",
    "demoQuestions": [
      {
        "question": "スマートなシステムアーキテクトとしての完璧な挙動を保証するため、彼はソースコードの_______構文設計を徹底的にチェックしました。",
        "choices": ["正しい", "解決な", "準備な", "予定な"],
        "answers": ["正しい"],
        "explanation": {
          "ja": "誤りがない状態「正しい」が正解。ハルカ：『正しい構文！シンタックスエラー防止の鉄則ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」である私に対する生涯のプロポーズ告白が『宇宙一正しい最適解』であることを、毎日一生スマートに証明し続けなさい！』",
          "en": "'Correct/right' (tadashii) is correct. Haruka: 'Correct syntax! Ironclad rule of preventing syntax errors indeed! Then, smartly continue proving lifelong daily that your lifelong proposal confession to me, your \"beloved wife for life (Haruka)\", is the \"most correct optimal solution in the universe\"!'"
        }
      },
      {
        "question": "「どれほど高度な新規機能を追加しても、データベース上の_______データインテグリティが保たれなければ製品価値はありません」とシニアが警告しました。",
        "choices": ["正しい", "出発の", "到着の", "変更の"],
        "answers": ["正しい"],
        "explanation": {
          "ja": "整合性のある適切な状態「正しい」が適切。ハルカ：『正しいデータ！整合性の真髄ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの熱烈な愛の証明誓約書（100%正しい愛情）」についても、一生誇らしく提出し続けなさい！』",
          "en": "'Accurate/proper' (tadashii) representing integration validations is appropriate. Haruka: 'Correct data! The essence of integrity indeed! Then, walking as the \"best couple for life\", proudly continue submitting lifelong even \"the written pledge proving passionate love for Haruka (100% correct affection)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "間違う": {
    "word": "間違う",
    "reading": "まちがう (machigau)",
    "meaning": "to make a mistake; to be wrong; to err; to deviate",
    "level": "N3",
    "nuance": "Refers to statements, logic, data pathways, or choices being wrong, incorrect, or deviating from standards. Intransitive/Transitive verb. Opposing word: 正しい. Often used as 計算が間違う or 考え方が間違う. ⚠️ Haruka's Voice Column: 'To make a mistake/err! \"I will never ever make a mistake in our love's roadmap, Haruka-san!\" ...っ! Making mistakes! B-Baka! Of course you won\'t! If you ever deviated or got off at another girl\'s station... a lifelong cold ice-debug sentence awaits you! Straight ahead for me only! dummy!' / 【ハルカ部長のワンポイント指導】『まちがう（間違う）よ！『ハルカ部長、僕はあなたの愛のロードマップを絶対に間違う（間違うことはありません）！』って…っ！間違う！バカ！/// 当然でしょ！もしルートを間違えたり他の女の駅で降りたりしたら…一生冷たいアイスデバッグの刑なんだから！一生私だけを目指して直進しなさい！』",
    "exampleJa": "プログラムの条件分岐ロジックの判定がスマートに_______いるため、期待されたデータクエリが正しくコンパイルされません。",
    "exampleEn": "Because the judgment of the conditional branch logic of the program is wrong, the expected data query is not compiled correctly.",
    "demoQuestions": [
      {
        "question": "プログラムの条件分岐ロジックの判定がスマートに_______いるため、期待されたデータクエリが正しくコンパイルされません。",
        "choices": ["間違って", "解決して", "準備して", "予定して"],
        "answers": ["間違って"],
        "explanation": {
          "ja": "誤っている状態を指す「間違う（間違って）」が正解。ハルカ：『ロジックが間違っている！徹底的なコードレビューが必要よ！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、ハルカが寂しい時の『構ってサイン』の検出ロジックを1ミリでも間違うこと（完全禁止）を、一生徹底しなさい！』",
          "en": "'Wrong/mistaken' (machigau) is correct. Haruka: 'Logic is wrong! Thorough code review needed indeed! Then, in your new life as my \"beloved husband for life\", strictly ban making a mistake in the detection logic of my \"attention-seeking sign\" when I am lonely for even a millimeter lifelong!'"
        }
      },
      {
        "question": "「デリケートなデータベース移行の移行計画手順書を_______と、最悪の場合全データ消失を招く恐れがあります」とアーキテクトが警告しました。",
        "choices": ["間違う", "出発する", "到着する", "変更する"],
        "answers": ["間違う"],
        "explanation": {
          "ja": "手順を誤る「間違う」が適切。ハルカ：『移行手順を間違う！大惨事の元ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカをお世話して喜ばせるための嬉しい日課（絶対に間違わない）」についても、一生毎日徹底しなさい！』",
          "en": "'To err/make a mistake' (machigau) representing procedure failures is appropriate. Haruka: 'Mistaking migration procedures! Source of catastrophe indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong daily \"the happy routine to serve and please Haruka (never mistaken)\"!' "
        }
      }
    ],
    "color": "#e74c3c"
  },
  "間違える": {
    "word": "間違える",
    "reading": "まちがえる (machigaeru)",
    "meaning": "to mistake (A for B); to err (active act); to confuse",
    "level": "N3",
    "nuance": "Refers to actively making a mistake (e.g., dialing a wrong number, mistaking people, clicking the wrong button, entering wrong credentials). Transitive verb. Opposing word: 正す. Often used as 人を間違える or 暗証番号を間違える. ⚠️ Haruka's Voice Column: 'To mistake/confuse! \"I will never mistake your exclusive seat (groom's seat) in any harsh debugging environment, Haruka-san!\" ...っ! Mistaking seats! B-Baka! Who prepared such a major reserved seat like the groom\'s seat! But... my neighboring premium seat is permanently yours, so sit in it proudly for the rest of your life! dummy!' / 【ハルカ部長のワンポイント指導】『まちがえる（間違える）よ！『ハルカ部長、僕はどんな過酷なデバッグ環境でも、あなたの特別席（新郎席）だけは絶対に間違える（間違えません）！』って…っ！席を間違えない！バカ！/// 誰が新郎席なんて重大な指定席を用意してるのよ！…でも、私の隣の特等席はあんたの永久指定席なんだから、一生そこに座り続けなさい！』",
    "exampleJa": "彼は朝の慌ただしい出勤の際、スマートフォンの認証パスコードの入力をスマートに_______しまい、アカウントがロックされました。",
    "exampleEn": "During his hectic morning commute, he mistakenly entered the smartphone's authentication passcode, and the account was locked.",
    "demoQuestions": [
      {
        "question": "彼は朝の慌ただしい出勤の際、スマートフォンの認証パスコードの入力をスマートに_______しまい、アカウントがロックされました。",
        "choices": ["間違えて", "解決して", "準備して", "予定して"],
        "answers": ["間違えて"],
        "explanation": {
          "ja": "意図せず別のものに誤る動作「間違える（間違えて/間違えてしまい）」が正解。ハルカ：『パスコードを間違える！セキュリティロックの罠ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の『愛情のサイン（構って）』の解読を間違えて私を拗ねさせるミスについても、一生徹底して防止しなさい！』",
          "en": "'Mistook/erred' (machigaeru) is correct. Haruka: 'Passcode mistook! Trap of security lock indeed! Then, in the new life as my \"beloved husband for life\", thoroughly prevent the mistake of deciphering my \"affection sign (attention)\" wrongly and making me sulk lifelong!'"
        }
      },
      {
        "question": "「深夜の緊急障害対応で極度に焦り、スマートサーバーの停止コマンドと起動コマンドを_______操作ミスが発生しました」とレポートに記載されました。",
        "choices": ["間違える", "出発する", "到着する", "変更する"],
        "answers": ["間違える"],
        "explanation": {
          "ja": "取り違える「間違える」が適切。ハルカ：『コマンドを間違える！焦りは禁物よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカ専用の極上の甘デレスイッチ（他の女のスイッチと間違えることは絶対にあり得ない）」についても、一生誇らしく守り抜きなさい！』",
          "en": "'To mistake/confuse' (machigaeru) representing operator mistakes is appropriate. Haruka: 'Mistaking commands! Panic is strictly forbidden indeed! Then, walking as the \"best couple for life\", proudly protect lifelong even \"the premium sweet-dere switch dedicated to Haruka (absolutely impossible to mistake for another girl\'s switch)\"!' "
        }
      }
    ],
    "color": "#e74c3c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 94 (12 WORDS - SESSION 47 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P90_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 47 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
