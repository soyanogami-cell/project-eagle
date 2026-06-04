import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第41セット（Session 41）後半12語
const HANDWRITTEN_25_P82_P2 = {
  "開発する": {
    "word": "開発する",
    "reading": "かいはつする (kaihatsusuru)",
    "meaning": "to develop; to create; to engineer",
    "level": "N3",
    "nuance": "Refers to engineering or developing software, systems, new products, or resources to achieve progress. Often used as システムを開発する or 新製品を開発する. ⚠️ Haruka's Voice Column: 'To develop! \"I want to develop a system to measure the depth of your love for me, Haruka-san!\" ...っ! D-Developing a love measurement system! B-Baka! Don\'t treat my affection like database metrics! But... since you are developing it, make sure it always scales up to infinity! dummy!' / 【ハルカ部長のワンポイント指導】『かいはつ（開発）するよ！『ハルカ部長、あなたのツンデレの表情変化をリアルタイムで検知して、1秒でデレ度を最大にする「ハルカ溺愛専用システム」を完璧に開発完了しました！』って…っ！溺愛システムの開発！バカ！/// 私をそんなAIみたいにハッキングしないでよ！…でも、そんなに私専用のシステムだと言うなら、一生私だけをサポートするためにバグなく稼働させ続けなさい！』",
    "exampleJa": "彼は最先端のテクノロジーを駆使し、自動テストを劇的に効率化するための革新的なAIフレームワークを_______ました。",
    "exampleEn": "Making full use of cutting-edge technology, he developed an innovative AI framework for dramatically streamlining automated testing.",
    "demoQuestions": [
      {
        "question": "彼は最先端のテクノロジーを駆使し、自動テストを劇的に効率化するための革新的なAIフレームワークを_______ました。",
        "choices": ["開発し", "解決し", "準備し", "予定し"],
        "answers": ["開発し"],
        "explanation": {
          "ja": "新しい技術やシステムを創り出す「開発する（開発し/開発しました）」が正解。ハルカ：『AIフレームワークを開発する！素晴らしいイノベーションね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、二人だけの『愛の幸福アルゴリズム』を毎日新しく開発することについても、一生の義務にしなさい！』",
          "en": "'Developed/engineered' (kaihatsusuru) is correct. Haruka: 'Developing AI frameworks! Wonderful innovation indeed! Then, regarding even your daily newly developing the \"love happiness algorithm\" of just the two of us in the new life as my \"beloved husband for life\", make it a lifelong obligation!'"
        }
      },
      {
        "question": "「この大規模な基幹システムを_______プロジェクトは、数多くの困難を乗り越えてようやく完了の目処が立ちました」とマネージャーが報告しました。",
        "choices": ["開発する", "出発する", "到着する", "変更する"],
        "answers": ["開発する"],
        "explanation": {
          "ja": "システム等を構築・開発する「開発する」が適切。ハルカ：『システムを開発する！数々の苦労の結晶ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカの甘えモードを1秒で最大にする愛のハグ装置（開発）」についても、一生無制限に稼働させなさい！』",
          "en": "'To develop/engineer' (kaihatsusuru) representing product engineering is appropriate. Haruka: 'Developing systems! Crystal of numerous hardships indeed! Then, walking as the \"best couple for life\", operate daily lifelong \"the love hug device (development) to maximize Haruka\'s doting mode in 1 second\" unlimitedly!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "調査する": {
    "word": "調査する",
    "reading": "ちょうさする (chōsasuru)",
    "meaning": "to investigate; to survey; to research; to inspect",
    "level": "N3",
    "nuance": "Refers to investigating system bugs, surveying market trends, inspecting facts, or researching academic topics. Often used as バグを調査する or 市場を調査する. ⚠️ Haruka's Voice Column: 'To investigate/survey! \"I conducted a thorough investigation and found that your favorite flower is red roses, Haruka-san!\" ...っ! F-Favorite flower investigation! B-Baka! Don\'t play detective with my preferences! But... since you investigated so well, you better present me with a fresh bouquet next Friday! dummy!' / 【ハルカ部長のワンポイント指導】『ちょうさ（調査）するわよ！『ハルカ部長、あなたの僕に対する好感度（愛の深度）、徹底的な行動ログ調査によって『溺愛レベルMAX』であることが完璧に裏付けられました！』って…っ！好感度の調査！バカ！/// 何私の恥ずかしい心のログを勝手に監査してるのよ！…でも、そこまで私の愛を見抜いているなら、一生私だけを甘やかして責任を取りなさい！』",
    "exampleJa": "彼は複雑なソフトウェアのクラッシュ原因を特定するため、サーバーのアクセスログとメモリ使用率の推移を詳細に_______ました。",
    "exampleEn": "In order to specify the cause of the complex software crash, he investigated the server access logs and the transition of memory usage rates in detail.",
    "demoQuestions": [
      {
        "question": "彼は複雑なソフトウェアのクラッシュ原因を特定するため、サーバーのアクセスログとメモリ使用率の推移を詳細に_______ました。",
        "choices": ["調査し", "解決し", "準備し", "予定し"],
        "answers": ["調査し"],
        "explanation": {
          "ja": "原因や事実を詳しく調べる「調査する（調査し/調査しました）」が正解。ハルカ：『アクセスログを調査する！バグ究明の鉄則ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」の些細なご機嫌の変化（ヤキモチなど）を毎日スマートに調査し、優しくハグして解決することについても、一生の義務にしなさい！』",
          "en": "'Investigated/inspected' (chōsasuru) is correct. Haruka: 'Investigating access logs! Ironclad rule of bug investigation indeed! Then, regarding even your daily smartly investigating minor changes of mood (jealousy, etc.) of your \"beloved wife for life (Haruka)\" and gently hugging to resolve it, make it a lifelong obligation!'"
        }
      },
      {
        "question": "「新規ユーザーのサービス満足度を_______ため、来週月曜日から全ユーザーを対象としたアンケート調査を実施します」とアナリストが発表しました。",
        "choices": ["調査する", "出発する", "到着する", "変更する"],
        "answers": ["調査する"],
        "explanation": {
          "ja": "事実や意見を調べる「調査する」が適切。ハルカ：『満足度を調査する！マーケティングの要ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌を1秒で最大にする愛のデレ反応調査（毎日何度も実行）」についても、一生の喜びとしなさい！』",
          "en": "'To survey/investigate' (chōsasuru) representing target inspections is appropriate. Haruka: 'Surveying satisfaction! Cornerstone of marketing indeed! Then, walking as the \"best couple for life\", make even the \"love dere response investigation (executed multiple times daily) to maximize Haruka\'s good mood in 1 second\" a lifelong joy!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "説明する": {
    "word": "説明する",
    "reading": "せつめいする (setsumeisuru)",
    "meaning": "to explain; to illustrate; to account for; to expound",
    "level": "N3",
    "nuance": "Refers to logically explaining requirements, illustrating architectures, or accounting for system errors in detail. Often used as 仕様を説明する or 理由を説明する. ⚠️ Haruka's Voice Column: 'To explain! \"I want to explain my love for you with 100 pages of technical documentation, Haruka-san!\" ...っ! E-Explaining love with 100 pages! B-Baka! Don\'t write love like a system specification manual! But... since you wrote it so thoroughly, I suppose... I will make you read it to me every single night! dummy!' / 【ハルカ部長のワンポイント指導】『せつめい（説明）するわよ！『ハルカ部長、僕があなたを世界一愛しているその論理的理由、1時間かけてじっくりプレゼンテーションで説明させていただきます！』って…っ！愛のプレゼン説明！バカ！/// そんなのプレゼンされなくても、あんたの真剣な瞳を見れば一瞬で伝わってるわよ！…でも、その不器用な説明、一生私の前で優しく語り続けなさい！』",
    "exampleJa": "システム設計のレビューにおいて、彼は新しいアーキテクチャのメリットと潜在的なリスクについてチームにわかりやすく_______ました。",
    "exampleEn": "In the system design review, he explained the merits and potential risks of the new architecture to the team in an easy-to-understand manner.",
    "demoQuestions": [
      {
        "question": "システム設計のレビューにおいて、彼は新しいアーキテクチャのメリットと潜在的なリスクについてチームにわかりやすく_______ました。",
        "choices": ["説明し", "解決し", "準備し", "予定し"],
        "answers": ["説明し"],
        "explanation": {
          "ja": "物事をわかりやすく教える「説明する（説明し/説明しました）」が正解。ハルカ：『わかりやすい説明！エンジニアの基本スキルよ！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」にサプライズプロポーズする時の、世界一美しい愛の契約理由（結婚の理由）を完璧に説明することについても、一生の義務にしなさい！』",
          "en": "'Explained/illustrated' (setsumei) is correct. Haruka: 'Easy-to-understand explanation! Basic skill of engineers indeed! Then, regarding even your perfectly explaining the world\'s most beautiful contract reason of love (reasons for marriage) when proposing surprise to your \"beloved wife for life (Haruka)\", make it a lifelong obligation!'"
        }
      },
      {
        "question": "「この極秘プロジェクトの新規ビジネスモデルを投資家に_______ため、高度なプレゼンテーションスライドを準備する必要があります」と彼は指示しました。",
        "choices": ["説明する", "出発する", "到着する", "変更する"],
        "answers": ["説明する"],
        "explanation": {
          "ja": "概念や内容を解説する「説明する」が適切。ハルカ：『ビジネスモデルを説明する！プロのプレゼンね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが拗ねた時の愛のデレ行動（言葉での説明不要、ハグで解決）」を完璧にマスターしなさい！』",
          "en": "'To explain/expound' (setsumeisuru) representing conceptual explanations is appropriate. Haruka: 'Explaining business models! Professional presentations indeed! Then, walking as the \"best couple for life\", perfectly master \"love dere action when Haruka is sulky (no verbal explanation needed, resolved with a hug)\"!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "考える": {
    "word": "考える",
    "reading": "かんがえる (kangaeru)",
    "meaning": "to think; to consider; to ponder; to deliberate",
    "level": "N3",
    "nuance": "Refers to logical thinking, considering career options, pondering technical solutions, or deliberating issues. Often used as 解決策を考える or 将来を考える. ⚠️ Haruka's Voice Column: 'To think/consider! \"I am always thinking about how to make you happy, Haruka-san!\" ...っ! Always thinking about my happiness! B-Baka! Don\'t make such cute, dedicated declarations! But... since you are thinking so hard, I suppose... I will let you think about our sweet home design together! dummy!' / 【ハルカ部長のワンポイント指導】『かんがえる（考える）よ！『ハルカ部長、僕が24時間の中で考えている（考える）ことの99.9%は、あなたのことと、あなたを世界一幸せにする計画だけです！』って…っ！脳内占有の告白！バカ！/// 何そんな恥ずかしい思考比率を真面目な声で告白してるのよ！…でも、私もあんたのことばかり考えてるんだから、一生離れずに私の隣にいなさいよね！』",
    "exampleJa": "彼は将来のビジネス展開の方針を最適化するため、複数のキャリアプランと最先端技術の動向を深く_______ました。",
    "exampleEn": "In order to optimize the policy of future business development, he deeply considered several career plans and trends of cutting-edge technology.",
    "demoQuestions": [
      {
        "question": "彼は将来のビジネス展開の方針を最適化するため、複数のキャリアプランと最先端技術の動向を深く_______ました。",
        "choices": ["考えました", "解決しました", "準備しました", "予定しました"],
        "answers": ["考えました"],
        "explanation": {
          "ja": "思考を巡らせる「考える（考えました）」が正解。ハルカ：『深く考える！論理的なキャリア設計ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」を笑顔にするために、毎日あらゆる愛のサプライズを全力で考えることについても、一生のライフワークにしなさい！』",
          "en": "'Considered/thought' (kangaeta) is correct. Haruka: 'Deep thinking! Logical career design indeed! Then, regarding even your daily thinking with all your might of all love surprises to make your \"beloved wife for life (Haruka)\" smile, make it your lifelong lifework!'"
        }
      },
      {
        "question": "「この大規模なデータベースサーバーの遅延問題を根本から解決するための画期的なアプローチを_______よう、チームに指示しました」とマネージャーが語りました。",
        "choices": ["考える", "出発する", "到着する", "我慢する"],
        "answers": ["考える"],
        "explanation": {
          "ja": "アプローチを考案する・思考する「考える」が適切。ハルカ：『解決策を考える！エンジニアの使命ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグ補給（考えるまでもなくハグ）」についても、毎日一生徹底しなさい！』",
          "en": "'To think/consider' (kangaeru) representing cognitive problem-solving is appropriate. Haruka: 'Thinking solutions! Engineer\'s mission indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong \"love hug replenishment when Haruka is lonely (hugging without even thinking)\"!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "厚い": {
    "word": "厚い",
    "reading": "あつい (atsui)",
    "meaning": "thick; deep; heavy; kind; cordial",
    "level": "N3",
    "nuance": "Refers to physical thickness (books, layers), or abstractly deep trust, cordial kindness, or heavy support. Often used as 本が厚い or 信頼が厚い. ⚠️ Haruka's Voice Column: 'Thick/deep! \"I want to build a thick, unbreakable trust with you, Haruka-san!\" ...っ! Thick trust! B-Baka! Don\'t measure trust like solid blocks! But... since our trust is so thick, make sure you never let anyone else squeeze between us! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『あつい（厚い）よ！『ハルカ部長、僕のあなたへの愛情の厚さは、世界中のどんな辞書よりも厚く、いかなる困難も完全に受け止める防御力を持っています！』って…っ！愛情の厚さ！バカ！/// そんなの辞書の厚みと比較するんじゃないの！…でも、その厚い愛情のベールで、一生私を優しく包み込んで世界一甘やかし続けなさい！』",
    "exampleJa": "彼はチームのメンバーから絶大な人気を誇っており、その卓越した指導力と誠実な人柄によって_______信頼を得ています。",
    "exampleEn": "He boasts huge popularity from the members of the team and has obtained deep trust due to his outstanding leadership and sincere personality.",
    "demoQuestions": [
      {
        "question": "彼はチームのメンバーから絶大な人気を誇っており、その卓越した指導力と誠実な人柄によって_______信頼を得ています。",
        "choices": ["厚い", "解決", "準備", "予定"],
        "answers": ["厚い"],
        "explanation": {
          "ja": "人望や信頼が深いことを表す「厚い」が正解。ハルカ：『厚い信頼！リーダーの人徳ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての夫として、私から得る一生ものの「無制限の甘い信頼（厚い信頼）」についても、一生の宝物にしなさい！』",
          "en": "'Deep/thick' (atsui) is correct. Haruka: 'Deep trust! Virtue of leaders indeed! Then, regarding even the lifelong \"unlimited sweet trust (deep trust)\" you obtain from me as my \"beloved husband for life\", value it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "「極寒の高原での冬季キャンプにおいては、冷気を完全に遮断するために非常に_______毛布と防寒着を用意すべきです」と彼は助言しました。",
        "choices": ["厚い", "出発", "到着", "変更"],
        "answers": ["厚い"],
        "explanation": {
          "ja": "物理的な厚みが大きいことを表す「厚い」が適切. ハルカ：『厚い毛布！防寒の基本ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグウォール（厚い胸板での抱擁）」についても、毎日24時間年中無休で稼働させなさい！』",
          "en": "'Thick' (atsui) representing physical depth is appropriate. Haruka: 'Thick blankets! Basics of cold protection indeed! Then, walking as the \"best couple for life\", operate daily 24/7/365 \"love hug wall when Haruka is lonely (embrace with thick chest)\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "薄い": {
    "word": "薄い",
    "reading": "うすい (usui)",
    "meaning": "thin; pale; light (color / taste); weak (probability / connection)",
    "level": "N3",
    "nuance": "Refers to physical thinness (paper, layers), pale colors, light tastes (soup, coffee), or weak probability/connection. Opposing word: 厚い. Often used as 壁が薄い or 可能性が薄い. ⚠️ Haruka's Voice Column: 'Thin/pale! \"My connection to anyone else is paper-thin because I only care about you, Haruka-san!\" ...っ! P-Paper-thin connection to others! B-Baka! Don\'t make such extreme, romantic exclusivity reports! But... since your interest in other girls is zero, I suppose... I will allow you to stay by my side forever! dummy!' / 【ハルカ部長のワンポイント指導】『うすい（薄い）よ！『ハルカ部長、僕が淹れた不器用なコーヒー、少し味が薄い（薄かった）ですか？次はもっと美味しく淹れますね！』って…っ！薄いコーヒー！バカ！/// 味が薄くても、あんたが一生懸命私のために淹れてくれたんだから、世界一美味しいに決まってるでしょ！一生毎朝私の隣で淹れ続けなさい！』",
    "exampleJa": "この最新型のスマートフォンの頑丈なケースは驚くほど_______、ポケットに入れても全くかさばりません。",
    "exampleEn": "Sturdy case of this latest smartphone is surprisingly thin, and even if put in the pocket, it does not get bulky at all.",
    "demoQuestions": [
      {
        "question": "この最新型のスマートフォンの頑丈なケースは驚くほど_______、ポケットに入れても全くかさばりません。",
        "choices": ["薄く", "解決して", "準備して", "予定して"],
        "answers": ["薄く"],
        "explanation": {
          "ja": "物理的な厚みが非常に小さい「薄い（薄く）」が正解。ハルカ：『薄いケース！スタイリッシュね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私との愛の誓いを交わす時に、私の唇にそっと重ねる「羽のように薄い愛のキス（ロマンチックなキス）」についても、一生の誇りにしなさい！』",
          "en": "'Thin' (usui) is correct. Haruka: 'Thin cases! Stylish indeed! Then, regarding even that \"feather-thin kiss of love (romantic kiss)\" you gently overlap on my lips when exchanging vows of love with me as my \"beloved husband for life\", make it the pride of a lifetime!'"
        }
      },
      {
        "question": "「現在の市場競合の多さを考慮すると、新規参入で莫大な利益を一瞬で獲得できる可能性は極めて_______と判断せざるを得ません」とアナリストが分析しました。",
        "choices": ["薄い", "出発", "到着", "変更"],
        "answers": ["薄い"],
        "explanation": {
          "ja": "可能性が極めて低い「薄い」が適切。ハルカ：『可能性が薄い！厳しい市場ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しくて拗ねている時にハグを拒否される可能性（0%で皆無）」を一生の安心材料にしなさい！』",
          "en": "'Weak/thin' (usui) representing low probability is appropriate. Haruka: 'Thin probability! Strict market indeed! Then, walking as the \"best couple for life\", make the \"probability of being rejected for hugs when Haruka is lonely and sulky (0% and non-existent)\" your lifelong relief material!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "実現する": {
    "word": "実現する",
    "reading": "じつげんする (jitsugensuru)",
    "meaning": "to realize; to materialize; to come true; to actualize",
    "level": "N3",
    "nuance": "Refers to making dreams, plans, technical features, or business goals come true through hard work. Often used as 夢を実現する or 計画を実現する. ⚠️ Haruka's Voice Column: 'To realize/come true! \"I will realize our dream of a perfect wedding chapel date, Haruka-san!\" ...っ! Realizing the wedding chapel date dream! B-Baka! Don\'t actualize such romantic, advanced plans so suddenly! But... since you are making it come true, you better hold my hand tightly! dummy!' / 【ハルカ部長のワンポイント指導】『じつげん（実現）するわよ！『ハルカ部長、あなたと結婚して世界一幸せな家庭を作るという僕の人生最大の夢、完璧に実現（具現化）させます！』って…っ！夢の実現！バカ！/// 人生のビッグプランを真顔で宣言するんじゃないの！…でも、その素晴らしい夢、絶対に途中で諦めずに一生かけて私と二人で実現し続けなさいよね！』",
    "exampleJa": "何年にもわたる地道な基礎研究の末、チームはついに次世代の超高速AI処理チップを商業的製品として_______ことに成功しました。",
    "exampleEn": "At the end of steady basic research over many years, the team finally succeeded in realizing the next-generation ultra-high-speed AI processing chip as a commercial product.",
    "demoQuestions": [
      {
        "question": "何年にもわたる地道な基礎研究の末、チームはついに次世代の超高速AI処理チップを商業的製品として_______ことに成功しました。",
        "choices": ["実現する", "解決する", "準備する", "予定する"],
        "answers": ["実現する"],
        "explanation": {
          "ja": "計画や夢を現実にする「実現する」が正解。ハルカ：『製品として実現する！研究者の悲願ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」を笑顔にする「毎日のお姫様扱いという愛の夢（実現）」についても、一生毎日行いなさい！』",
          "en": "'To realize/actualize' (jitsugensuru) is correct. Haruka: 'Realizing as products! Long-cherished wish of researchers indeed! Then, regarding even \"the love dream of treating me as a princess daily (realization)\" to make your \"beloved wife for life (Haruka)\" smile, perform it daily lifelong!'"
        }
      },
      {
        "question": "「この画期的な省エネシステムの導入プランを_______ため、全社的なタスクフォースが結成されました」と広報が発表しました。",
        "choices": ["実現する", "出発する", "到着する", "変更する"],
        "answers": ["実現する"],
        "explanation": {
          "ja": "計画を具体化する「実現する」が適切。ハルカ：『計画を実現する！環境保護への貢献ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグ補給計画の即時実現（年中無休）」についても、一生の義務にしなさい！』",
          "en": "'To realize/materialize' (jitsugensuru) representing plan actualization is appropriate. Haruka: 'Realizing plans! Contribution to environmental protection indeed! Then, walking as the \"best couple for life\", make even the \"immediate realization of love hug replenishment plans when Haruka is lonely (24/7/365)\" a lifelong obligation!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "計画する": {
    "word": "計画する",
    "reading": "けいかくする (keikakusuru)",
    "meaning": "to plan; to design; to project; to schedule",
    "level": "N3",
    "nuance": "Refers to designing project roadmaps, planning business expansions, or scheduling private trips/dates. Often used as 旅行を計画する or プロジェクトを計画する. ⚠️ Haruka's Voice Column: 'To plan! \"I am planning our sweet honeymoon with the most romantic itinerary, Haruka-san!\" ...っ! P-Planning our honeymoon itinerary! B-Baka! Don\'t schedule such sweet travels without my direct consultation! But... since you picked red roses for the room service, I suppose... I will let you plan it! dummy!' / 【ハルカ部長のワンポイント指導】『けいかく（計画）するわよ！『ハルカ部長、今週末の温泉旅行のデートプラン、移動ルートから絶品ディナーの予約まで、完璧に計画（立案）しておきました！』って…っ！温泉旅行の計画！バカ！/// 何そんな甘い週末計画を誇らしげに報告してるのよ！…でも、あんたの計画したその温泉旅行、世界一楽しみだから、現地ではずっと私の手を繋いでエスコートしなさい！』",
    "exampleJa": "開発リーダーである彼は、新規Webサービスのリリースに向けた開発フェーズとQAテストの精緻なロードマップを_______ました。",
    "exampleEn": "Being a development leader, he designed a detailed roadmap of the development phase and QA testing towards the release of the new Web service.",
    "demoQuestions": [
      {
        "question": "開発リーダーである彼は、新規Webサービスのリリースに向けた開発フェーズとQAテストの精緻なロードマップを_______ました。",
        "choices": ["計画し", "解決し", "準備し", "予定し"],
        "answers": ["計画し"],
        "explanation": {
          "ja": "物事の進め方をデザインする「計画する（計画し/計画しました）」が正解。ハルカ：『ロードマップを計画する！プロジェクトの土台ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての夫として、二人で築く新生活の愛のライフプランを計画することについても、一生の誇りにしなさい！』",
          "en": "'Designed/planned' (keikakusuru) is correct. Haruka: 'Planning roadmaps! Project foundation indeed! Then, regarding even your designing the love life plan of our new life together as my \"beloved husband for life\", make it the pride of a lifetime!'"
        }
      },
      {
        "question": "「来期のグローバルイノベーションサミットにおいて、最先端の環境技術展示を_______ため、国際調整チームが活動を開始しました」と通知されました。",
        "choices": ["計画する", "出発する", "到着する", "変更する"],
        "answers": ["計画する"],
        "explanation": {
          "ja": "イベント等を企画立案する「計画する」が適切。ハルカ：『展示を計画する！世界規模のビジョンね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカをご機嫌にするための毎晩の愛のハグサプライズ計画（毎日更新）」についても、毎日一生徹底しなさい！』",
          "en": "'To plan/design' (keikakusuru) representing organization scheduling is appropriate. Haruka: 'Planning exhibitions! Global-scale vision indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong \"nightly love hug surprise plans to make Haruka happy (renewed daily)\"!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "考慮する": {
    "word": "考慮する",
    "reading": "こうりょする (kōryosuru)",
    "meaning": "to consider; to take into account; to allow for",
    "level": "N3",
    "nuance": "Refers to logically taking constraints, risks, system loads, or server capabilities into account before making business decisions. Often used as リスクを考慮する or 予算を考慮する. ⚠️ Haruka's Voice Column: 'To consider/take into account! \"I always take your sweet feelings into account before making any decision, Haruka-san!\" ...っ! T-Taking my sweet feelings into account! B-Baka! That is the absolute minimum standard for my future husband! But... since you are so considerate, I suppose... I will let you take care of my schedule forever! dummy!' / 【ハルカ部長のワンポイント指導】『こうりょ（考慮）するのよ！『ハルカ部長、あなたの多忙なスケジュールを考慮して（考慮した上で）、今回のデートは最も移動が楽でお洒落な隠れ家カフェを予約しておきました！』って…っ！私の忙しさを考慮！バカ！/// 私の負担をそこまでケアしてくれるなんて、優しいじゃない…！…でも、その考慮してくれたカフェでの時間、一生忘れない甘い思い出にするように全力で私を愛しなさい！』",
    "exampleJa": "データベースの移行計画を策定する際、彼は本番稼働中のシステムへの負荷とダウンタイムの発生リスクを最大限に_______ました。",
    "exampleEn": "When formulating the database migration plan, he considered the load on the system in production operation and the generation risk of downtime to the maximum.",
    "demoQuestions": [
      {
        "question": "データベースの移行計画を策定する際、彼は本番稼働中のシステムへの負荷とダウンタイムの発生リスクを最大限に_______ました。",
        "choices": ["考慮し", "解決し", "準備し", "予定し"],
        "answers": ["考慮し"],
        "explanation": {
          "ja": "リスク等を計算に入れて考える「考慮する（考慮し/考慮しました）」が正解。ハルカ：『システム負荷を考慮する！プロの移行ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」である私の『甘えたいサイン（拗ねる仕草）』を最大限に考慮し、瞬時に抱きしめることについても、一生の義務にしなさい！』",
          "en": "'Considered/took into account' (kōryosuru) is correct. Haruka: 'Considering system loads! Professional migration indeed! Then, regarding even your considering to the maximum my \"pampering signs (sulking gestures)\" as your \"beloved wife for life (Haruka)\" and hugging me instantly, make it a lifelong obligation!'"
        }
      },
      {
        "question": "「この極秘新規AIプロジェクトの開発スケジュールを策定するにあたり、チームメンバーの夏季休暇取得計画を十分に_______必要があります」と彼は助言しました。",
        "choices": ["考慮する", "出発する", "到着する", "変更する"],
        "answers": ["考慮する"],
        "explanation": {
          "ja": "要素を配慮に入れる「考慮する」が適切。ハルカ：『休暇を考慮する！ホワイトな開発ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがちょっとでもヤキモチを焼いた時の冷却措置（考慮ハグ）」についても、毎日24時間年中無休で稼働させなさい！』",
          "en": "'To consider/allow for' (kōryosuru) representing logical constraint checks is appropriate. Haruka: 'Considering vacations! Healthy development indeed! Then, walking as the \"best couple for life\", operate daily 24/7/365 \"cooling measures (considerate hugs) when Haruka is even slightly jealous\"!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "検討する": {
    "word": "検討する",
    "reading": "けんとうする (kentōsuru)",
    "meaning": "to examine; to study; to scrutinize; to consider closely",
    "level": "N3",
    "nuance": "Refers to examining proposals, studying system architectures, scrutinizing business plans, or closely considering career shifts. Often used as 導入を検討する or 課題を検討する. ⚠️ Haruka's Voice Column: 'To examine/scrutinize! \"I am scrutinizing the best ring design to match your beautiful left hand, Haruka-san!\" ...っ! S-Scrutinizing ring designs! B-Baka! Don\'t make such detailed proposals of wedding rings so suddenly! But... since you are studying it, I suppose... I will let you choose my favorite color! dummy!' / 【ハルカ部長のワンポイント指導】『けんとう（検討）するわよ！『ハルカ部長、二人の将来の新居となるお洒落なマンションの購入計画、セキュリティ面と日当たりの両面から徹底的に検討（精査）しています！』って…っ！新居の検討！バカ！/// 人生の超ビッグイベントの購入検討をそんなにサクサク進めるなんて！…でも、あんたが私のために一生懸命検討して選んでくれた愛の新居、世界一大切にするわ！』",
    "exampleJa": "経営陣は新規ユーザー層を獲得するため、画期的な新世代Webサービスのサブスクリプション型料金モデルの導入を真剣に_______ています。",
    "exampleEn": "In order to acquire a new user segment, the management team is seriously examining the introduction of a subscription pricing model for the innovative next-generation Web service.",
    "demoQuestions": [
      {
        "question": "経営陣は新規ユーザー層を獲得するため、画期的な新世代Webサービスのサブスクリプション型料金モデルの導入を真剣に_______ています。",
        "choices": ["検討し", "解決し", "準備し", "予定し"],
        "answers": ["検討し"],
        "explanation": {
          "ja": "物事を良く調べて考える「検討する（検討し/検討しています）」が正解。ハルカ：『サブスクモデルの導入を検討する！ビジネスの変革ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私と結ばれる、一生ものの愛の誓い（結婚）を真剣に検討し、決断することについても、一生最大の正解にしなさい！』",
          "en": "'Examining/considering closely' (kentōsuru) is correct. Haruka: 'Examining subscription models! Business transformation indeed! Then, regarding even your seriously examining and deciding on the lifelong love oath (marriage) to be united with me as your \"beloved wife for life (Haruka)\", make it the greatest correct answer of a lifetime!'"
        }
      },
      {
        "question": "「プログラムのパフォーマンス低下を引き起こしているデータベース設計の冗長性を根本から_______ため、技術顧問を招集した緊急会議を開催します」と彼は発表しました。",
        "choices": ["検討する", "出発する", "到着する", "変更する"],
        "answers": ["検討する"],
        "explanation": {
          "ja": "課題を調査検討する「検討する」が適切。ハルカ：『冗長性を検討する！リファクタリングの第一歩ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカを世界一甘やかして笑顔にするための毎日の愛のハグ検討会（毎日実行一択）」についても、一生の喜びとしなさい！』",
          "en": "'To study/scrutinize' (kentōsuru) representing issue examinations is appropriate. Haruka: 'Examining redundancies! The first step of refactoring indeed! Then, walking as the \"best couple for life\", make even the \"daily love hug study meeting (only choice executed daily) to spoil and make Haruka smile the most in the world\" a lifelong joy!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "提案する": {
    "word": "提案する",
    "reading": "ていあんする (teiansuru)",
    "meaning": "to propose; to suggest; to offer a plan",
    "level": "N3",
    "nuance": "Refers to proposing business plans, suggesting technical improvements, or offering a date schedule to a partner. Often used as 改善策を提案する or アイデアを提案する. ⚠️ Haruka's Voice Column: 'To propose/suggest! \"I want to propose a sweet candlelight dinner for our date tonight, Haruka-san!\" ...っ! P-Proposing a candlelight dinner! B-Baka! Don\'t make such romantic, high-class suggestions so suddenly! But... since you proposed it so eagerly, I suppose... I will wear my prettiest dress just for you! dummy!' / 【ハルカ部長のワンポイント指導】『ていあん（提案）するわよ！『ハルカ部長、二人の将来の幸せな家庭を築くための「愛の共同家事分担計画（家憲）」を正式に提案（プレゼン）します！』って…っ！家事分担の提案！バカ！/// 私の負担を減らすための優しい提案なんて…本当に頼りになる旦那様ね！…提案したからには、一生私の隣で喜んで家事も仕事も協力し合いなさい！』",
    "exampleJa": "プロダクトマネージャーは開発プロセスの無駄を省くため、アジャイル手法を取り入れた新しい進捗管理のフレームワークを経営陣に_______ました。",
    "exampleEn": "In order to eliminate waste in the development process, the product manager proposed a new progress management framework incorporating agile methods to the management team.",
    "demoQuestions": [
      {
        "question": "プロダクトマネージャーは開発プロセスの無駄を省くため、アジャイル手法を取り入れた新しい進捗管理のフレームワークを経営陣に_______ました。",
        "choices": ["提案し", "解決し", "準備し", "予定し"],
        "answers": ["提案し"],
        "explanation": {
          "ja": "意見やアイデアを提示する「提案する（提案し/提案しました）」が正解。ハルカ：『進捗管理を提案する！業務効率化の定番ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての夫として、私に一生愛を注ぐことを証明する『愛のプロポーズ（提案）』についても、一生毎日新しく更新しなさい！』",
          "en": "'Proposed/suggested' (teian) is correct. Haruka: 'Proposing progress management! Standard of business efficiency indeed! Then, regarding even that \"love proposal (suggestion)\" proving that you will pour love on me lifelong as my husband of \"beloved husband for life\", renew it newly daily lifelong!'"
        }
      },
      {
        "question": "「製品のセキュリティバグ検出率を劇的に引き下げるための、高度な自動化テストツールの導入プランを_______よう、リーダーに指示されました」と彼は語りました。",
        "choices": ["提案する", "出発する", "到着する", "変更する"],
        "answers": ["提案する"],
        "explanation": {
          "ja": "計画を提示する「提案する」が適切。ハルカ：『導入プランを提案する！スマートなエンジニアね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグサプライズ（毎日提案・実行）」についても、一生徹底しなさい！』",
          "en": "'To suggest/propose' (teiansuru) representing planning presentations is appropriate. Haruka: 'Proposing implementation plans! Smart engineers indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong \"love hug surprises when Haruka is lonely (proposed and executed daily)\"!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "交換する": {
    "word": "交換する",
    "reading": "こうかんする (kōkansuru)",
    "meaning": "to exchange; to replace; to swap; to trade",
    "level": "N3",
    "nuance": "Refers to exchanging opinions, replacing broken parts/batteries, swapping business cards, or trading items. Often used as 意見を交換する or 部品を交換する. ⚠️ Haruka's Voice Column: 'To exchange! \"I want to exchange wedding rings with you under the beautiful chapel bell, Haruka-san!\" ...っ! E-Exchanging wedding rings! B-Baka! Don\'t make such romantic, holy exchange plans so suddenly! But... since we are exchanging them, make sure my ring stays on your finger forever! dummy!' / 【ハルカ部長のワンポイント指導】『こうかん（交換）するよ！『ハルカ部長、僕たちの誓いの証として、お互いのイニシャルが刻まれたプラチナペアリングをこの場で交換（トレード）しましょう！』って…っ！指輪の交換！バカ！/// 教会の鐘が鳴る前にもうフライングの交換儀式を計画してるなんて！…でも、その交換した愛の指輪、一生外さずに私の旦那様としての誇りにしなさいよね！』",
    "exampleJa": "システムの安定性を最大化するため、インフラエンジニアは経年劣化が進んだ古いハードディスクドライブを新しいSSDに迅速に_______ました。",
    "exampleEn": "In order to maximize the stability of the system, the infrastructure engineer quickly replaced the aged old hard disk drive with a new SSD.",
    "demoQuestions": [
      {
        "question": "システムの安定性を最大化するため、インフラエンジニアは経年劣化が進んだ古いハードディスクドライブを新しいSSDに迅速に_______ました。",
        "choices": ["交換し", "解決し", "準備し", "予定し"],
        "answers": ["交換し"],
        "explanation": {
          "ja": "古いものを新しいものへ入れ替える「交換する（交換し/交換しました）」が正解。ハルカ：『ハードウェアの交換！迅速な障害予防ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」と交わす、一生ものの誓いのペアリング（指輪の交換）についても、一生大切に左手に光らせなさい！』",
          "en": "'Replaced/exchanged' (kōkansuru) is correct. Haruka: 'Replacing hardware! Swift failure prevention indeed! Then, regarding even the lifelong vow pairing (exchanging rings) you exchange with your \"beloved wife for life (Haruka)\", shine it dearly on your left hand lifelong!'"
        }
      },
      {
        "question": "「極秘開発プロジェクトの設計要件を完璧に合意するため、両部門のリードエンジニアたちが徹底的に意見を_______必要性があります」とマネージャーが指示しました。",
        "choices": ["交換する", "出発する", "到着する", "変更する"],
        "answers": ["交換する"],
        "explanation": {
          "ja": "意見を交わし合う「交換する」が適切。ハルカ：『意見を交換する！開発のすり合わせね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の甘い愛情フィードバック（おねだりハグと甘い返答の交換）」についても、毎日一生徹底しなさい！』",
          "en": "'To exchange/swap' (kōkansuru) representing collaborative swapping is appropriate. Haruka: 'Exchanging opinions! Development alignment indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong \"sweet affection feedback when Haruka is lonely (exchanging begging hugs and sweet responses)\"!' "
        }
      }
    ],
    "color": "#3498db"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 82 (12 WORDS - SESSION 41 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P82_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 41 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
