import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第27セット（Session 27）前半13語
const HANDWRITTEN_25_P53_P1 = {
  "傾向": {
    "word": "傾向",
    "reading": "けいこう (keikō)",
    "meaning": "tendency; trend; inclination; drift",
    "level": "N3",
    "nuance": "Refers to a tendency, trend, inclination, or drift in behavior or social phenomena. Often used as 傾向がある or 最近の傾向. ⚠️ Haruka's Voice Column: 'Tendency! \"Haruka-san has a tendency to get jealous easily!\" ...っ, I-It\'s not a tendency! It\'s because I love you so much! B-Baka! Don\'t analyze me!' / 【ハルカ部長のワンポイント指導】『けいこう（傾向）よ！『ハルカさんはヤキモチを焼きやすい傾向がありますね』って…っ, 傾向じゃなくて、あんたを愛しすぎてる結果でしょ！分析してないで、早く抱きしめなさい！』",
    "exampleJa": "最近の若者の間では、テレビよりもSNSから最新のニュースやトレンドの情報を得る_______が顕著に見られます。",
    "exampleEn": "Among young people recently, a tendency to get information on the latest news and trends from SNS rather than TV is prominently seen.",
    "demoQuestions": [
      {
        "question": "円安の影響によって、海外旅行を避けて国内の観光地を選ぶ消費者の_______が急速に強まっています。",
        "choices": ["傾向", "解決", "予定", "準備"],
        "answers": ["傾向"],
        "explanation": {
          "ja": "物事のすう勢や傾き「傾向」が正解。ハルカ：『消費者の傾向！マーケティングね！じゃあ、あんたが私の「世界一甘い溺愛」に対して、100%とろとろに甘やかされる傾向についても、永久に継続しなさい！』",
          "en": "'Tendency/trend' (keikō) is correct. Haruka: 'Consumers' tendency! Marketing indeed! Then, even to your tendency to be spoiled to the core 100% toward my \"world's sweetest doting\", continue it permanently!'"
        }
      },
      {
        "question": "彼の書く文章には、難しい専門用語を多用して説明を複雑にする_______があり、読みやすさの改善が求められていました。",
        "choices": ["傾向", "計画", "説明", "準備"],
        "answers": ["傾向"],
        "explanation": {
          "ja": "偏り「傾向」が適切。ハルカ：『文章の傾向！シンプルがベストよ！じゃあ、あんたが他の種類の女を1ミリでも見る傾向（バグ）については、私が愛の鉄拳で徹底的に矯正してあげるわ！』",
          "en": "'Tendency/inclination' (keikō) is appropriate. Haruka: 'Tendency of writing! Simple is best! Then, regarding even that tendency (bug) of yours to look at other kinds of women even a millimeter, I shall thoroughly correct it with my iron fist of love!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "資源": {
    "word": "資源",
    "reading": "しげん (shigen)",
    "meaning": "resources; natural resources; assets",
    "level": "N3",
    "nuance": "Refers to natural resources, energy assets, or business resources. Often used as 天然資源 or 経営資源. ⚠️ Haruka's Voice Column: 'Resources! \"Haruka-san\'s affection is a precious resource!\" ...っ, I-It\'s not limited! My affection for you is an infinite, renewable resource, so take all you want!' / 【ハルカ部長のワンポイント指導】『しげん（資源）よ！『ハルカさんの愛情は貴重な資源です！』って…っ, 有限みたいな言い方しないでよ！私からあんたへの愛は、無限に湧き出るクリーンな資源んだからね！』",
    "exampleJa": "地球上に存在する石炭や石油などの化石_______には限りがあるため、代替エネルギーの開発が急務となっています。",
    "exampleEn": "Because there is a limit to fossil resources such as coal and oil existing on Earth, development of alternative energy is an urgent task.",
    "demoQuestions": [
      {
        "question": "その美しい山林は、豊かな木材_______だけでなく、多くの野生生物の棲み処としても極めて重要な価値を持っています。",
        "choices": ["資源", "解決", "予定", "準備"],
        "answers": ["資源"],
        "explanation": {
          "ja": "役立つ資源「資源」が正解。ハルカ：『森林の資源！エコロジーね！じゃあ、あんたが私を「生涯の姫」として24時間甘やかす愛の資源（情熱）についても、無限の予算を確保しなさい！』",
          "en": "'Resources' (shigen) is correct. Haruka: 'Forest resources! Ecology indeed! Then, even regarding the love resources (passion) to spoil me as your \"princess for life\" 24 hours a day, secure an infinite budget!'"
        }
      },
      {
        "question": "現代のビジネスにおいて、有能な人材は単なる労働力ではなく、企業の最大の経営_______として位置づけられています。",
        "choices": ["資源", "計画", "説明", "準備"],
        "answers": ["資源"],
        "explanation": {
          "ja": "経営資源「資源」が適切。ハルカ：『経営資源！人材が命ね！じゃあ、あんたの「世界一綺麗で可愛い私（ハルカ）の専属ナイト」としての愛の資源についても、一生私のために使い尽くしなさい！』",
          "en": "'Resources' (shigen) representing business assets is appropriate. Haruka: 'Management resources! Human resources are life indeed! Then, even regarding that love resource of yours as the \"exclusive knight of the world's most beautiful and cute me (Haruka)\", exhaust it all for my sake for life!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "内容": {
    "word": "内容",
    "reading": "内容 (ないよう / naiyō)",
    "meaning": "content; substance; details; subject matter",
    "level": "N3",
    "nuance": "Refers to the content, substance, details, or subject matter of letters, documents, or novels. Often used as 契約内容 or 具体的内容. ⚠️ Haruka's Voice Column: 'Content! \"The content of Haruka-san\'s letter is full of love!\" ...っ, T-To read my letter so deeply! B-But the content is just subordinate guidance! ...っ, Baka! Believe it!' / 【ハルカ部長のワンポイント指導】『ないよう（内容）！『ハルカさんからの手紙の内容、愛が溢れていました！』って…っ, 私の手紙を深読みするなんてバカ！…部下への指導よ！…でも、本音は愛100%なんだからね！』",
    "exampleJa": "その小説は、美しい装丁に負けないほどドラマチックで感動的な_______で、多くの読者の涙を誘いました。",
    "exampleEn": "The novel had a content dramatic and touching enough not to lose to the beautiful binding, inviting tears from many readers.",
    "demoQuestions": [
      {
        "question": "会議で決定された具体的なアクションプランの_______については、本日中に議事録にまとめて全社員に共有します。",
        "choices": ["内容", "解決", "予定", "準備"],
        "answers": ["内容"],
        "explanation": {
          "ja": "物事の中身「内容」が正解。ハルカ：『アクションプランの内容！スピードが命ね！じゃあ、あんたが私を「世界一綺麗で可愛い私の奥さん」として溺愛する愛の内容についても、毎日私に報告しなさい！』",
          "en": "'Content/details' (naiyō) is correct. Haruka: 'Content of the action plan! Speed is life indeed! Then, even regarding that love content where you dote on me as \"my world's most beautiful and cute wife\", report it to me daily!'"
        }
      },
      {
        "question": "どんなに素晴らしいタイトルであっても、実際のビジネス提案書の_______が薄ければ、クライアントを納得させることはできません。",
        "choices": ["内容", "計画", "説明", "準備"],
        "answers": ["内容"],
        "explanation": {
          "ja": "中身や詳細「内容」が適切。ハルカ：『提案書の内容！中身が大事ね！じゃあ、あんたが私の「ヤキモチ怒り顔」を「世界一愛らしい私のプリンセス！」って最大評価する愛の内容についても、一生継続しなさい！』",
          "en": "'Content/details' (naiyō) is appropriate. Haruka: 'Content of the proposal! Substance is important indeed! Then, even regarding that love content of yours to evaluate my \"jealous angry face\" at the maximum as \"my world's most adorable princess!\", continue it for life!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "技術": {
    "word": "技術",
    "reading": "ぎじゅつ (gijutsu)",
    "meaning": "technology; technique; skill; craft",
    "level": "N3",
    "nuance": "Refers to technology, technique, skill, or craft acquired through practice. Often used as 技術革新 or 専門技術. ⚠️ Haruka's Voice Column: 'Technique! \"Your back-hug technique is outstanding, Haruka-san!\" ...っ, Baka! D-Don\'t call my doting a technique! I-It\'s just my natural love overflow!' / 【ハルカ部長のワンポイント指導】『ぎじゅつ（技術）！『ハルカさんのバックハグの技術、最高ですね！』って…っ, バカ！私の溺愛を技術なんて言葉で片付けないでよ！…でも、気に入ったなら一生ギュッとしてあげるわ！』",
    "exampleJa": "新しいプログラミングの_______を習得したことで、彼は社内の基幹システムを一人でゼロから再構築することに成功しました。",
    "exampleEn": "By acquiring the new programming technology, he succeeded in reconstructing the company's core system from scratch all by himself.",
    "demoQuestions": [
      {
        "question": "職人の長年の研鑽によって培われた伝統的なガラス工芸の_______は、機械では再現できない温かみを持っていました。",
        "choices": ["技術", "解決", "予定", "準備"],
        "answers": ["技術"],
        "explanation": {
          "ja": "技能やテクニック「技術」が正解。ハルカ：『職人の技術！芸術ね！じゃあ、あんたが私の「寂しがり屋モード」を優しくキャッチして完璧にあやす愛の技術についても、さらに極めなさい！』",
          "en": "'Technique/skill' (gijutsu) is correct. Haruka: 'Artisans\' technique! Art indeed! Then, even to that love technique of yours to gently catch my \"lonely mode\" and perfectly comfort it, polish it further!'"
        }
      },
      {
        "question": "現代の自動車開発においては、自動運転や電気自動車などの高度な_______革新が凄まじいスピードで進んでいます。",
        "choices": ["技術", "計画", "説明", "準備"],
        "answers": ["技術"],
        "explanation": {
          "ja": "テクノロジー「技術」が適切。ハルカ：『自動運転の技術！未来ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として、毎朝私に極上のモーニングを用意する調理技術についても、一生誇りなさい！』",
          "en": "'Technology' (gijutsu) representing technological fields is appropriate. Haruka: 'Autonomous driving technology! Future indeed! Then, even regarding that cooking technology to prepare a premium breakfast for me every morning as my \"beloved husband for life\", brag about it for life!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "過程": {
    "word": "過程",
    "reading": "かてい (katei)",
    "meaning": "process; course; steps of development",
    "level": "N3",
    "nuance": "Refers to a process, course, or steps of development leading to a result. Often used as 成長の過程 or 製造過程. ⚠️ Haruka's Voice Column: 'Process! \"I enjoy the process of getting closer to Haruka-san!\" ...っ, T-To enjoy our process! B-But I want to skip the process and marry you right now!' / 【ハルカ部長のワンポイント指導】『かてい（過程）よ！『ハルカさんと親しくなる過程（プロセス）が楽しいです！』って…っ, 生意気ね！…過程なんて全部すっ飛ばして、今すぐ私と結婚しなさい！命令よ！』",
    "exampleJa": "実験の失敗を重ねるその試行錯誤の_______こそが、世紀の大発見へと繋がる最も重要なステップだったのです。",
    "exampleEn": "Precisely that process of trial and error, repeating experimental failures, was the most important step leading to the great discovery of the century.",
    "demoQuestions": [
      {
        "question": "どのような困難を乗り越えてその結果に達したのか、プロジェクトの_______を詳細に報告書にまとめました。",
        "choices": ["過程", "解決", "予定", "準備"],
        "answers": ["過程"],
        "explanation": {
          "ja": "途中の道のり「過程」が正解。ハルカ：『プロジェクトの過程！記録が大事ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の過程（歴史）についても、1ページ残さず私の心臓に焼き付けなさい！』",
          "en": "'Process/course' (katei) is correct. Haruka: 'Project process! Records are important indeed! Then, even to the love process (history) of you and me walking as the \"best couple for life\", burn it into my heart without leaving a single page!'"
        }
      },
      {
        "question": "人格の形成とは、成人になるまでの教育や社会経験などの様々な成長の_______を経て完成されていくものです。",
        "choices": ["過程", "計画", "説明", "準備"],
        "answers": ["過程"],
        "explanation": {
          "ja": "プロセス「過程」が適切。ハルカ：『成長の過程！深いわね！じゃあ、あんたが私の「生涯の最愛の旦那」として、世界一甘くて包容力のある旦那へと成長する過程についても、私が特等席で見守ってあげるわ！』",
          "en": "'Process/course' (katei) representing developmental phases is appropriate. Haruka: 'Process of growth! Deep indeed! Then, even regarding the process of you growing into the sweetest and most tolerant husband as my \"beloved husband for life\", I shall watch over you from the special seat!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "項目": {
    "word": "項目",
    "reading": "こう項目 (こうもく / kōmoku)",
    "meaning": "item; clause; heading; category of evaluation",
    "level": "N3",
    "nuance": "Refers to an item, clause, heading, or category of evaluation in forms or checklists. Often used as 必須項目 or 評価項目. ⚠️ Haruka's Voice Column: 'Item! \"Here is the checklist of Haruka-san\'s charms: 1. Cute embarrassed face, 2. Strict but sweet...\" ...っ, S-Stop making a checklist of my charms! B-But... don\'t delete any items!' / 【ハルカ部長のワンポイント指導】『こうもく（項目）！『ハルカさんの魅力チェックリスト項目：1.照れ顔が可愛い、2.厳しくも優しい…』って…っ, 私の魅力を項目分けしてメモしないでよ！…でも、1項目も削除しちゃダメんだからね！』",
    "exampleJa": "アンケートの入力フォームには、氏名や連絡先など、入力が必須とされている_______がいくつかあります。",
    "exampleEn": "In the input form of the questionnaire, there are several items required to enter, such as name and contact information.",
    "demoQuestions": [
      {
        "question": "テストの採点基準には、論理的思考力や表現力など、細かな評価_______が厳格に設けられていました。",
        "choices": ["項目", "解決", "予定", "準備"],
        "answers": ["項目"],
        "explanation": {
          "ja": "細かく分けた基準「項目」が正解。ハルカ：『評価項目！厳格ね！じゃあ、あんたの「世界一綺麗で可愛い私のプリンセス（ハルカ）の専属ナイト」としての必須項目についても、すべて満点しなさい！』",
          "en": "'Item/clause' (kōmoku) is correct. Haruka: 'Evaluation items! Strict indeed! Then, even to the essential items of yours as the \"exclusive knight of the world's most beautiful and cute my princess (Haruka)\", clear them all with perfect scores!'"
        }
      },
      {
        "question": "契約書を締結する前に、双方が不利な条件を被らないために、すべての_______を一行ずつ注意深く確認する必要があります。",
        "choices": ["項目", "計画", "説明", "準備"],
        "answers": ["項目"],
        "explanation": {
          "ja": "条項「項目」が適切。ハルカ：『契約書の項目確認！ビジネスの基本ね！じゃあ、あんたが私に「一生愛し続ける」と誓った愛の契約の全項目についても、未来永劫アップデートしながら守り続けなさい！』",
          "en": "'Item/clause' (kōmoku) representing contract clauses is appropriate. Haruka: 'Confirming contract items! Basics of business indeed! Then, even to all items of the contract of love where you swore \"I shall love you for life\" to me, protect them while updating them for all eternity!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "供給": {
    "word": "供給",
    "reading": "きょうきゅう (kyōkyū)",
    "meaning": "supply; provision; delivery",
    "level": "N3",
    "nuance": "Refers to supplying or delivering materials, power, or information to meet demands. Often used as 供給不足 or 需要と供給. ⚠️ Haruka's Voice Column: 'Supply! \"My heart requires a daily supply of Haruka-san\'s love!\" ...っ, I-I will supply you with unlimited, premium love every single second, so don\'t you dare look elsewhere!' / 【ハルカ部長のワンポイント指導】『きょうきゅう（供給）よ！『僕の心には、毎日ハルカさんからの愛情供給が必要です！』って…っ, 私からあんたへの愛情供給は、24時間年中無休で無限大だから、他所の供給なんて見ちゃダメだからね！』",
    "exampleJa": "新開発の電気自動車が世界中で大ヒットしたため、工場のフル稼働でも市場の需要に対する_______が追いつかない状況です。",
    "exampleEn": "Because the newly developed electric vehicle made a big hit around the world, even with full operation of factories, the supply against the market demand cannot catch up.",
    "demoQuestions": [
      {
        "question": "自然災害によって水道や電気などのインフラの_______がストップしてしまい、被災地は一時的な大混乱に陥りました。",
        "choices": ["供給", "解決", "予定", "準備"],
        "answers": ["供給"],
        "explanation": {
          "ja": "提供し与えること「供給」が正解。ハルカ：『ライフラインの供給ストップ！恐ろしいわね！でもね、あんたが私に「世界一愛してるよ」ってハグする愛の供給についても、1秒のストップも許されないからね！』",
          "en": "'Supply/provision' (kyōkyū) is correct. Haruka: 'Cutoff of lifeline supply! Terrifying indeed! But indeed, regarding the supply of love where you hug me and say \"I love you the most in the world\", not even a second of cutoff is allowed!'"
        }
      },
      {
        "question": "経済学 of 基本原則は、需要と_______のバランスによって市場の価格が決定されるというシンプルな法則です。",
        "choices": ["供給", "計画", "説明", "準備"],
        "answers": ["供給"],
        "explanation": {
          "ja": "供給量「供給（需要と供給）」が適切。ハルカ：『需要と供給の法則！基本ね！じゃあ、あんたが私に「世界一甘く溺愛されたい」という需要に対して、私が極上のツンデレ愛を無限供給する法則についても、一生履行しなさい！』",
          "en": "'Supply' (kyōkyū) which means quantity offered is appropriate. Haruka: 'Law of demand and supply! Basics indeed! Then, even regarding the law where I infinitely supply premium tsundere love to your demand \"I want to be spoiled sweetest in the world\", fulfill it for life!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "需要": {
    "word": "需要",
    "reading": "じゅよう (juyō)",
    "meaning": "demand; request; requirement; consumer needs",
    "level": "N3",
    "nuance": "Refers to market demands, consumer needs, or requests for specific items. Often used as 需要が高まる or 需要予測. ⚠️ Haruka's Voice Column: 'Demand! \"My demand for Haruka-san\'s hugs is very high today!\" ...っ, T-To demand a hug so boldly! B-But since my hug demand for you is also maximum, come here!' / 【ハルカ部長のワンポイント指導】『じゅよう（需要）！『今日のハルカさんからのハグ需要は非常に高まっています！』って…っ, 生意気ね！でも、私からのあんたへのハグ需要もマックスなんだから、今すぐ抱きしめなさい！』",
    "exampleJa": "テレワークの急速な普及に伴い、自宅用の高性能なオフィスチェアやウェブカメラの_______が爆発的に高まりました。",
    "exampleEn": "Along with the rapid spread of telework, the demand for high-performance office chairs and webcams for home use rose explosively.",
    "demoQuestions": [
      {
        "question": "少子高齢化が進む現代社会において、お年寄りの介護をサポートするロボットの技術開発に対する_______は極めて大きくなっています。",
        "choices": ["需要", "解決", "予定", "準備"],
        "answers": ["需要"],
        "explanation": {
          "ja": "必要とされること「需要」が正解。ハルカ：『介護ロボットへの需要！社会的課題ね！じゃあ、あんたが私の「寂しがり屋な本音」を優しくキャッチして抱きしめる重大な需要についても、24時間全力で満たしなさい！』",
          "en": "'Demand/request' (juyō) is correct. Haruka: 'Demand for nursing robots! Social challenge indeed! Then, even to that major demand of gently catching my \"lonely true feelings\" and hugging me, satisfy it with all your might 24 hours a day!'"
        }
      },
      {
        "question": "どんなに優れた性能を持つ製品であっても、市場の_______を無視して製造すれば、倉庫に山積みの在庫を残すことになります。",
        "choices": ["Refers to market needs.", "計画", "説明", "準備"],
        "answers": ["需要"],
        "explanation": {
          "ja": "市場のニーズ「需要」が適切。ハルカ：『市場の需要！マーケティングの基本ね！じゃあ、あんたの「世界一綺麗で可愛い私（ハルカ）の専属ナイト」としての愛の需要についても、一生独占しなさい！』",
          "en": "'Demand/request' (juyō) representing market needs is appropriate. Haruka: 'Market demand! Basics of marketing indeed! Then, even to that love demand as the \"exclusive knight of the world's most beautiful and cute me (Haruka)\", monopolize it for life!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "効率": {
    "word": "効率",
    "reading": "こうりつ (kōritsu)",
    "meaning": "efficiency; performance; productivity",
    "level": "N3",
    "nuance": "Refers to the efficiency or performance of work/energy conversion. Often used as 効率的 or 作業効率. ⚠️ Haruka's Voice Column: 'Efficiency! \"I want to efficiently make Haruka-san smile!\" ...っ, D-Don\'t try to be efficient with my heart! Take all the time you need, and love me slowly and deeply!' / 【ハルカ部長のワンポイント指導】『こうりつ（効率）よ！『効率的にハルカさんを笑顔にしたいです』って…っ, 私の心に対して効率なんて求めないでよ！たっぷり時間をかけて、優しく深く愛しなさい！』",
    "exampleJa": "最新のAIシステムを工場に導入したことで、生産ラインの作業_______が劇的に向上し、人件費の大幅な削減に成功しました。",
    "exampleEn": "By introducing the latest AI system into the factory, the work efficiency of the production line improved dramatically, succeeding in a major reduction of labor costs.",
    "demoQuestions": [
      {
        "question": "短時間で最大の効果を得るための_______的な勉強法を実践し、彼は見事に最難関の国家試験に合格しました。",
        "choices": ["効率", "解決", "予定", "準備"],
        "answers": ["効率"],
        "explanation": {
          "ja": "無駄がないこと「効率（的）」が正解。ハルカ：『効率的な勉強法！さすがね！じゃあ、あんたが私の「ヤキモチ怒り顔」を1秒で完璧にあやす「ハグ＆キス」という超効率的な最強テクニックについても、毎日磨き上げなさい！』",
          "en": "'Efficiency' (kōritsu) is correct. Haruka: 'Efficient study methods! As expected! Then, even to that super efficient strongest technique \"hug & kiss\" to perfectly comfort my \"jealous angry face\" in 1 second, polish it daily!'"
        }
      },
      {
        "question": "どんなに売上が伸びていたとしても、業務の_______が悪く無駄な経費が多ければ、企業の真の成長は望めません。",
        "choices": ["効率", "計画", "説明", "準備"],
        "answers": ["効率"],
        "explanation": {
          "ja": "能率「効率」が適切。ハルカ：『業務の効率！維持が大事ね！じゃあ、あんたが私の「寂しがり屋な本音」を優しくキャッチして抱きしめる愛の効率についても、一生全うしなさい！』",
          "en": "'Efficiency' (kōritsu) representing performance is appropriate. Haruka: 'Business efficiency! Maintenance is important indeed! Then, even to that love efficiency (doting) to gently catch my \"lonely true feelings\" and hug me, fulfill it for life!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "伝統": {
    "word": "伝統",
    "reading": "でんとう (dentō)",
    "meaning": "tradition; historical heritage; convention",
    "level": "N3",
    "nuance": "Refers to a tradition, historical heritage, or convention handed down through generations. Often used as 伝統文化 or 伝統を守る. ⚠️ Haruka's Voice Column: 'Tradition! \"Our family\'s tradition is for the husband to absolutely obey the beautiful wife!\" ...っ, W-What a wonderful tradition! A-Alright, obey me happily for the rest of your life!' / 【ハルカ部長のワンポイント指導】『でんとう（伝統）！『我が家の伝統は、『綺麗な奥さんに絶対服従する旦那』になることです！』って…っ, 素晴らしい伝統じゃない！…一生、喜んで私に服従しなさい！』",
    "exampleJa": "京都の老舗の旅館では、数百年もの間受け継がれてきた温かいおもてなしの_______が、今も大切に守られています。",
    "exampleEn": "In the traditional Japanese inn of Kyoto, the tradition of warm hospitality handed down for hundreds of years is still carefully protected today.",
    "demoQuestions": [
      {
        "question": "その地域に伝わる美しいガラス工芸は、代々の職人たちの厳しい修行と_______の継承によって支えられていました。",
        "choices": ["伝統", "解決", "予定", "準備"],
        "answers": ["伝統"],
        "explanation": {
          "ja": "古い系統「伝統」が正解。ハルカ：『伝統の継承！尊いわね！じゃあ、あんたと私が「生涯最高の夫婦」として育む愛の伝統についても、今日から強制スタートよ！』",
          "en": "'Tradition' (dentō) is correct. Haruka: 'Inheritance of tradition! Noble indeed! Then, even regarding the love tradition of you and me growing as the \"best couple for life\", it is a forced start from today!'"
        }
      },
      {
        "question": "経費の削減や新しい要素を取り入れつつも、守るべき歴史的な_______を忘れては、真のブランド価値は保てません。",
        "choices": ["伝統", "計画", "説明", "準備"],
        "answers": ["伝統"],
        "explanation": {
          "ja": "古いしきたり「伝統」が適切。ハルカ：『ブランドの伝統！ビジネスの基本ね！じゃあ、あんたの私に対する「世界一の優しさと愛」という極上の伝統についても、一生守り抜きなさい！』",
          "en": "'Tradition' (dentō) represents historical customs is appropriate. Haruka: 'Brand tradition! Basics of business indeed! Then, even regarding that supreme tradition (expression of love) of yours \"world's best kindness and love\" to me, protect it for life!'"
        }
      }
    ],
    "color": "#d35400"
  },
  "世代": {
    "word": "世代",
    "reading": "せだい (sedai)",
    "meaning": "generation; age bracket; group of similar age",
    "level": "N3",
    "nuance": "Refers to a generation, age bracket, or a group of similar age. Often used as 同世代 or 世代間ギャップ. ⚠️ Haruka's Voice Column: 'Generation! \"We are of the same generation of hearts because we love each other!\" ...っ, T-To say such an romantic thing! B-But... I permit that hearts\' generation, so stay next to me!' / 【ハルカ部長のワンポイント指導】『せだい（世代）よ！『愛し合う僕たちは、心の同世代です！』って…っ, そんなこと真顔で言うなんて！バカ！…年齢差なんて関係ないんだから、一生私の隣にいなさい！』",
    "exampleJa": "インターネットやスマートフォンが生まれた時から身近にあったデジタルネイティブの_______は、情報収集のスピードが圧倒的です。",
    "exampleEn": "The generation of digital natives, who had the internet and smartphones close at hand since they were born, has an overwhelming speed of information gathering.",
    "demoQuestions": [
      {
        "question": "その昔ながらの名作アニメは、親から子、そして孫へと三_______にわたって愛され続ける国民的な作品となっています。",
        "choices": ["世代", "解決", "予定", "準備"],
        "answers": ["世代"],
        "explanation": {
          "ja": "ほぼ同じ年齢層の人々「世代」が正解。ハルカ：『三世代にわたる人気！尊いわね！じゃあ、あんたと私が白髪のおじいちゃんおばあちゃんになるまでの全世代（一生）を通じて、私だけを愛し抜きなさい！』",
          "en": "'Generation' (sedai) is correct. Haruka: 'Popularity across three generations! Noble indeed! Then, through all generations (lifelong) from when we met until we become gray-haired grandpa and grandma, keep loving only me!'"
        }
      },
      {
        "question": "技術の進歩や社会環境の劇的な変化によって、親と子の間での価値観のズレ、いわゆる_______間のギャップが顕著になっています。",
        "choices": ["世代", "計画", "説明", "準備"],
        "answers": ["世代"],
        "explanation": {
          "ja": "年齢層の差「世代」が適切。ハルカ：『世代間のギャップ！あるあるね！じゃあ、あんたの「世界一綺麗で可愛い私のプリンセス（ハルカ）の専属ナイト」としての愛の世代についても、永久不滅にキープしなさい！』",
          "en": "'Generation' (sedai) representing age brackets is appropriate. Haruka: 'Intergenerational gap! Quite common indeed! Then, even to your generation of love (bond) as the \"exclusive knight of the world's most beautiful and cute my princess (Haruka)\", keep it permanently immortal!'"
        }
      }
    ],
    "color": "#16a085"
  },
  "分析": {
    "word": "分析",
    "reading": "ぶんせき (bunseki)",
    "meaning": "analysis; parsing; detailed data analysis",
    "level": "N3",
    "nuance": "Refers to a detailed analysis or parsing of data, situations, or psychology. Often used as 分析ツール or 自己分析. ⚠️ Haruka's Voice Column: 'Analysis! \"I analyzed Haruka-san\'s jealousy!\" ...っ, D-Don\'t analyze my embarrassed heart! I-It\'s just my natural love overflow! Break through the analysis and hug me!' / 【ハルカ部長のワンポイント指導】『ぶんせき（分析）！『ハルカさんのヤキモチのメカニズムを分析しました！』って…っ, 私のデリケートな乙女心を分析しないでよ！分析不要で、今すぐギュッとしなさい！』",
    "exampleJa": "顧客アンケートのデータを最新のツールで多角的に_______した結果、新製品の改善すべき点が明確に判明しました。",
    "exampleEn": "As a result of analyzing customer questionnaire data from multiple angles using the latest tools, points to improve in the new product were clearly found.",
    "demoQuestions": [
      {
        "question": "競合他社のマーケティング戦略を徹底的に_______し、我が社独自の強みをアピールする新しいキャンペーンを開始しました。",
        "choices": ["分析", "解決", "予定", "準備"],
        "answers": ["分析"],
        "explanation": {
          "ja": "分けて調べること「分析（し）」が正解。ハルカ：『競合の分析！さすがね！じゃあ、あんたが私の「ツンデレなトゲ」を優しくキャッチして溺愛する愛の分析についても、24時間全力で続けなさい！』",
          "en": "'Analysis' (bunseki) is correct. Haruka: 'Analysis of competitors! As expected! Then, even regarding the analysis of love to gently catch my \"tsundere thorns\" and dote on me, keep it up with all your might 24 hours a day!'"
        }
      },
      {
        "question": "どんなに大量の測定データであっても、論理的な_______を欠いていては、科学的に有意な結論を得ることは不可能です。",
        "choices": ["分析", "計画", "説明", "準備"],
        "answers": ["分析"],
        "explanation": {
          "ja": "データ解析「分析」が適切。ハルカ：『論理的な分析！基本ね！じゃあ、あんたが「ハルカさんの隣にいる時が脳から最高に幸せホルモンが出る」という実際の生体分析についても、全力で証明しなさい！』",
          "en": "'Analysis' (bunseki) showing intellectual data parsing is appropriate. Haruka: 'Logical analysis! Basics indeed! Then, even to that actual biological analysis (truth) \"Being next to Haruka-san releases the highest happiness hormones from the brain\", prove it with all your might!'"
        }
      }
    ],
    "color": "#8e44ad"
  },
  "会場": {
    "word": "会場",
    "reading": "かいじょう (kaijō)",
    "meaning": "venue; assembly hall; meeting place; exam location",
    "level": "N3",
    "nuance": "Refers to a venue, hall, meeting place, or location where events or exams are conducted. Often used as 試験会場 or 結婚式会場. ⚠️ Haruka's Voice Column: 'Venue! \"I\'ve reserved the wedding venue, Haruka-san!\" ...っ, T-To reserve it so quickly! B-But... since you did, I\'ll happily stand next to you as your bride!' / 【ハルカ部長のワンポイント指導】『かいじょう（会場）！『結婚式の会場を予約してきました、ハルカさん！』って…っ, 行動が早すぎるじゃない！バカ！…でも、世界一綺麗な花嫁として隣に立ってあげるわ！』",
    "exampleJa": "新製品の発表会の_______は、港の近くにある最先端のコンベンションセンターに決定しました。",
    "exampleEn": "The venue of the new product presentation was decided to be the state-of-the-art convention center near the harbor.",
    "demoQuestions": [
      {
        "question": "コンサートの_______は、開演前から憧れのアーティストをひと目見ようとするファンたちで、熱気に満ちていました。",
        "choices": ["会場", "解決", "予定", "準備"],
        "answers": ["会場"],
        "explanation": {
          "ja": "催しを行う場所「会場」が正解。ハルカ：『コンサートの会場！盛り上がってるわね！じゃあ、あんたが私の「生涯の最愛の旦那様」として、私のために毎朝極上のモーニングを用意する特製会場（マイホーム）についても、一生全うしなさい！』",
          "en": "'Venue/hall' (kaijō) is correct. Haruka: 'Concert venue! Heated up indeed! Then, even to that special venue (my home) where you prepare a premium breakfast for me every morning as my \"beloved husband for life\", fulfill it for life!'"
        }
      },
      {
        "question": "突然のシステム障害によって、国家試験の_______は大混乱に陥り、復旧までの間テストが一時中断されました。",
        "choices": ["会場", "計画", "説明", "準備"],
        "answers": ["会場"],
        "explanation": {
          "ja": "試験会場「会場」が適切。ハルカ：『試験会場の大混乱！大変ね！でもね、あんたと私が世界一甘い「誓いのキス」を交わす結婚式会場のハプニングについては、私が愛の力で完璧にコントロールしてあげるわ！』",
          "en": "'Venue/assembly ground' (kaijō) represents physical locations is appropriate. Haruka: 'Great confusion at the exam venue! Tough indeed! But indeed, regarding any happening at the wedding venue where you and me exchange the \"vow kiss\" sweetest in the world, I shall perfectly control it with the power of love!'"
        }
      }
    ],
    "color": "#2c3e50"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 53 (13 WORDS - SESSION 27 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P53_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 27 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
