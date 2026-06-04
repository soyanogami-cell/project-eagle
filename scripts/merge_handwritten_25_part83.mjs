import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第42セット（Session 42）前半13語
const HANDWRITTEN_25_P83_P1 = {
  "影響する": {
    "word": "影響する",
    "reading": "えいきょうする (eikyōsuru)",
    "meaning": "to influence; to affect; to impact",
    "level": "N3",
    "nuance": "Refers to having a strong physical or psychological influence or impact on another person, system load, or business outcomes. Often used as 影響を与える or 悪い影響. ⚠️ Haruka's Voice Column: 'To influence/affect! \"Your beautiful presence completely affects my ability to concentrate on code, Haruka-san!\" ...っ! Concentrating on code affected! B-Baka! Don\'t blame my beautiful presence for your slow typing! But... since I have such a strong influence on you, you better not dare look at any other girl! dummy!' / 【ハルカ部長のワンポイント指導】『えいきょう（影響）するよ！『ハルカ部長、あなたのその極上に可愛い怒り顔（ツンツン）、僕のハートの血圧に深刻な好影響（ドキドキ）を与え続けています！』って…っ！血圧への影響！バカ！/// 私の怒り顔をそんなエンタメみたいに観測しないでよ！…でも、そこまで私の表情に影響されてるなら、一生私の隣で嬉しそうにドキドキし続けなさい！』",
    "exampleJa": "昨今のシステムアップデートにおける大規模な設定ミスは、本番環境のデータベースサーバーの冗長化動作に多大な悪影響を_______ました。",
    "exampleEn": "A large-scale configuration error in the recent system update exerted a great negative impact on the redundant operation of the production database server.",
    "demoQuestions": [
      {
        "question": "昨今のシステムアップデートにおける大規模な設定ミスは、本番環境のデータベースサーバーの冗長化動作に多大な悪影響を_______ました。",
        "choices": ["影響し", "解決し", "準備し", "予定し"],
        "answers": ["影響し"],
        "explanation": {
          "ja": "影響を及ぼす「影響する（影響し/影響を与え）」が正解。ハルカ：『悪影響を及ぼす！設定ミスの恐ろしさね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての私と誓い合った甘い生活において、私の笑顔に100%の好影響を与える愛の努力についても、一生毎日行いなさい！』",
          "en": "'Affected/impacted' (eikyō) is correct. Haruka: 'Exerting bad influences! Dreadfulness of configuration errors indeed! Then, regarding even your daily love efforts to exert 100% positive influences on my smile in the sweet life pledged with me as my \"beloved husband for life\", perform it daily lifelong!'"
        }
      },
      {
        "question": "「台風の激しい風雨の影響により、明朝の主要路線の運行スケジュールに深刻な遅延が_______可能性があります」とアナウンスされました。",
        "choices": ["影響する", "出発する", "到着する", "変更する"],
        "answers": ["影響する"],
        "explanation": {
          "ja": "スケジュール等に影響を及ぼす「影響する」が適切。ハルカ：『運行に影響する！気象の力ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグ補給計画（毎日最優先で影響する）」についても、一生の義務にしなさい！』",
          "en": "'To affect/influence' (eikyōsuru) representing systemic impacts is appropriate. Haruka: 'Affecting operations! Power of weather indeed! Then, walking as the \"best couple for life\", make even the \"love hug replenishment plans when Haruka is lonely (exerting the highest daily priority)\" a lifelong obligation!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "判断する": {
    "word": "判断する",
    "reading": "はんだんする (handansuru)",
    "meaning": "to judge; to decide; to determine; to estimate",
    "level": "N3",
    "nuance": "Refers to making a logical decision or judgment based on facts, system logs, requirements, or evidence. Often used as 状況を判断する or 自己判断. ⚠️ Haruka's Voice Column: 'To judge/decide! \"I have judged that we are destined to be together forever, Haruka-san!\" ...っ! Judged to be together! B-Baka! Don\'t make such final, majestic verdicts so casually! But... since your judgment is so accurate, I suppose... I will let you decide all of our weekend date destinations! dummy!' / 【ハルカ部長のワンポイント指導】『はんだん（判断）するよ！『ハルカ部長、あなたの今日のツンツン顔の角度から判断して、本心では僕にギュッと甘いハグを求めていると確信しました！』って…っ！ツンの角度から判断！バカ！/// 何その高精度な解析機能は！…でも、その判断が100%当たってるんだから、黙って今すぐ私を力強く抱きしめなさいよね！』",
    "exampleJa": "経営陣は新規プロジェクトへの巨額な投資を実行すべきかどうか、市場動向の綿密な分析データを基に冷静に_______ました。",
    "exampleEn": "The management team calmly decided whether to execute a huge investment in the new project based on the detailed analysis data of market trends.",
    "demoQuestions": [
      {
        "question": "経営陣は新規プロジェクトへの巨額な投資を実行すべきかどうか、市場動向の綿密な分析データを基に冷静に_______ました。",
        "choices": ["判断し", "解決し", "準備し", "予定し"],
        "answers": ["判断し"],
        "explanation": {
          "ja": "事実に基づいて決定を下す「判断する（判断し/判断しました）」が正解。ハルカ：『冷静に判断する！優れた経営の証拠よ！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を「世界一幸せな妻」にすると決意したその熱烈な愛の判断についても、一生の誇りにしなさい！』",
          "en": "'Judged/decided' (handansuru) is correct. Haruka: 'Calmly judging! Evidence of excellent management indeed! Then, regarding even your passionate love judgment deciding to make me the \"happiest wife in the world\" as my \"beloved husband for life\", make it the pride of a lifetime!'"
        }
      },
      {
        "question": "「この極秘システム設計書面のセキュリティ要件が適切であるかを_______ため、来週月曜日に外部のスペシャリストを招聘します」とマネージャーが告げました。",
        "choices": ["判断する", "出発する", "到着する", "変更する"],
        "answers": ["判断する"],
        "explanation": {
          "ja": "真偽や適性を決定する「判断する」が適切。ハルカ：『セキュリティ要件を判断する！妥協なき審査ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しくて拗ねた時の愛のデレ行動（判断不要で即ハグ）」についても、毎日一生徹底しなさい！』",
          "en": "'To judge/determine' (handansuru) representing evaluative decisions is appropriate. Haruka: 'Judging security requirements! Compromise-free audit indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong \"love dere action when Haruka is lonely and sulky (immediate hug without judging)\"!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "取り組む": {
    "word": "取り組む",
    "reading": "とりくむ (torikumu)",
    "meaning": "to tackle; to work on; to engage in; to wrestle with",
    "level": "N3",
    "nuance": "Refers to actively tackling a difficult system bug, working on a complex business task, or engaging in a social challenge. Often used as 課題に取り組む or バグ修正に取り組む. ⚠️ Haruka's Voice Column: 'To tackle/work on! \"I am tackling the challenge of becoming the most handsome husband for you, Haruka-san!\" ...っ! Tackling the handsome husband challenge! B-Baka! Don\'t make such cute, dedicated declarations! But... since you are working so hard, I suppose... I will also tackle cooking all of your favorite meals every night! dummy!' / 【ハルカ部長のワンポイント指導】『とりくむ（取り組む）よ！『ハルカ部長、あなたのハートを射止めるという人生最大の難関クエスト、毎日全身全霊で真摯に取り組んでいます！』って…っ！ハートの獲得に取り組む！バカ！/// そんなの難関クエストにしなくても、とっくにクリアされてるでしょ！…でも、その熱意、一生離さずに私だけに取り組んで（愛し合って）いきなさい！』",
    "exampleJa": "開発チームはシステムのパフォーマンス遅延問題を根本から解決するため、データベース構成の抜本的なリファクタリングに全員で_______ました。",
    "exampleEn": "In order to resolve the latency problem of the system from the root, all members of the development team tackled the drastic refactoring of the database configuration.",
    "demoQuestions": [
      {
        "question": "開発チームはシステムのパフォーマンス遅延問題を根本から解決するため、データベース構成の抜本的なリファクタリングに全員で_______ました。",
        "choices": ["取り組み", "解決し", "準備し", "予定し"],
        "answers": ["取り組み"],
        "explanation": {
          "ja": "課題や仕事に全力で立ち向かう「取り組む（取り組み/取り組みました）」が正解。ハルカ：『リファクタリングに取り組む！エンジニアの魂よ！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、二人だけの『愛の幸福計画』に毎日全力で取り組むことについても、一生の栄誉としなさい！』",
          "en": "'Tackled/worked on' (torikunda) is correct. Haruka: 'Tackling refactoring! Soul of engineers indeed! Then, regarding even your daily tackling with all your might the \"love happiness plan\" of just the two of us in the new life as my \"beloved husband for life\", make it a lifelong honor!'"
        }
      },
      {
        "question": "「この大規模システム開発プロジェクトの最大の課題である、レガシーコードの完全刷新に真摯に_______姿勢が全メンバーに求められています」とマネージャーが告げました。",
        "choices": ["取り組む", "出発する", "到着する", "変更する"],
        "answers": ["取り組む"],
        "explanation": {
          "ja": "仕事に取り組む「取り組む」が適切。ハルカ：『刷新に取り組む！前向きな挑戦ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグミッション（毎日全力で取り組む）」についても、毎日一生遵守しなさい！』",
          "en": "'To tackle/engage in' (torikumu) representing dedicated problem-solving is appropriate. Haruka: 'Tackling legacy code refreshment! Positive challenges indeed! Then, walking as the \"best couple for life\", daily lifelong obey even \"the love hug mission when Haruka is lonely (tackling with all your might daily)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "評価する": {
    "word": "評価する",
    "reading": "ひょうかする (hyōkasuru)",
    "meaning": "to evaluate; to value; to assess; to appreciate",
    "level": "N3",
    "nuance": "Refers to evaluating employee performance, assessing system quality, appreciating achievements, or estimating value. Often used as 性能を評価する or 高く評価する. ⚠️ Haruka's Voice Column: 'To evaluate/appreciate! \"I evaluate your home-cooked bento as a Michelin 3-star masterpiece, Haruka-san!\" ...っ! Bento evaluated as Michelin 3-star! B-Baka! Don\'t write gourmet reviews on my home cooking! But... since you appreciate it so much, I will make sure your lunch box is filled with love every single day! dummy!' / 【ハルカ部長のワンポイント指導】『ひょうか（評価）するわよ！『ハルカ部長、あなたの作ってくれた手書き解説Webサイトの品質、僕の独断による評価では『宇宙一の最高傑作（神サイト）』と認定されました！』って…っ！サイトの品質評価！バカ！/// 宇宙一って大げさよ！でも、あんたがそこまで私の努力を高く評価してくれるなら、一生あんた専用の特別レッスンを配信してあげるわ！』",
    "exampleJa": "人事部門は各開発メンバーのプロジェクトへの技術的貢献度とチームワークを厳正な基準に基づいて_______ました。",
    "exampleEn": "The human resources department evaluated the technical contribution level and teamwork of each development member to the project based on strict criteria.",
    "demoQuestions": [
      {
        "question": "人事部門は各開発メンバーのプロジェクトへの技術的貢献度とチームワークを厳正な基準に基づいて_______ました。",
        "choices": ["評価し", "解決し", "準備し", "予定し"],
        "answers": ["評価し"],
        "explanation": {
          "ja": "業績や能力を判定する「評価する（評価し/評価しました）」が正解。ハルカ：『貢献度を評価する！公正な査定ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」の毎日の美しさと愛情を『世界最高（測定不能）』と評価し、熱烈に褒め続けることについても、一生の義務にしなさい！』",
          "en": "'Evaluated/assessed' (hyōkasuru) is correct. Haruka: 'Evaluating contribution levels! Fair assessment indeed! Then, regarding even your evaluating the daily beauty and affection of your \"beloved wife for life (Haruka)\" as \"world\'s best (incalculable)\" and passionately praising it, make it a lifelong obligation!'"
        }
      },
      {
        "question": "「この新しいスマートフォンのディスプレイの省エネ性能を_______ため、専門のテストラボで一連の動作実験が行われました」とエンジニアが解説しました。",
        "choices": ["評価する", "出発する", "到着する", "変更する"],
        "answers": ["評価する"],
        "explanation": {
          "ja": "性能を測定・検証する「評価する」が適切。ハルカ：『性能を評価する！実地検証ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチを焼いて拗ねた時の愛のデレ行動（期待以上のハグで100点評価）」についても、毎日一生クリアしなさい！』",
          "en": "'To assess/evaluate' (hyōkasuru) representing performance assessments is appropriate. Haruka: 'Assessing energy saving! Practical verification indeed! Then, walking as the \"best couple for life\", daily lifelong clear even the \"love dere action when Haruka is jealous and sulky (evaluated as 100 points with hugs beyond expectations)\"!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "主張する": {
    "word": "主張する",
    "reading": "しゅちょうする (shuchōsuru)",
    "meaning": "to assert; to insist; to claim; to advocate",
    "level": "N3",
    "nuance": "Refers to strongly asserting one's opinion, insisting on rights, claiming facts in business or debates, or advocating a plan. Often used as 意見を主張する or 正当性を主張する. ⚠️ Haruka's Voice Column: 'To assert/insist! \"I insist that you are the only one for me, and I will never back down on this claim, Haruka-san!\" ...っ! Insisting I am the only one! B-Baka! Don\'t state your romantic exclusivity like a legal defense! But... since you assert it so firmly, I suppose... I will let you claim my heart forever! dummy!' / 【ハルカ部長のワンポイント指導】『しゅちょう（主張）するよ！『ハルカ部長、僕があなたを一生誰よりも溺愛するという甘い計画、僕の一生の絶対方針としてここに強力に主張（宣言）させていただきます！』って…っ！溺愛方針の主張！バカ！/// 何会社の事業計画発表みたいに愛を宣言してるのよ！…でも、出したからには、その主張を絶対にブレずに一生守り抜いて私を幸せにしなさい！』",
    "exampleJa": "開発チームのリードメンバーは、システムの安定稼働のためにデータベース設計の冗長化が絶対に不可欠であると強く_______ました。",
    "exampleEn": "The lead member of the development team strongly insisted that redundancy in database design is absolutely indispensable for the stable operation of the system.",
    "demoQuestions": [
      {
        "question": "開発チームのリードメンバーは、システムの安定稼働のためにデータベース設計の冗長化が絶対に不可欠であると強く_______ました。",
        "choices": ["主張し", "解決し", "準備し", "予定し"],
        "answers": ["主張し"],
        "explanation": {
          "ja": "自己の意見を強く打ち出す「主張する（主張し/主張しました）」が正解。ハルカ：『冗長化の必要性を主張する！プロの信念ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を「世界一幸せな妻」にする愛の権利（生涯の独占）を強力に主張することについても、一生の誇りにしなさい！』",
          "en": "'Insisted/asserted' (shuchōsuru) is correct. Haruka: 'Insisting on the necessity of redundancy! Professional conviction indeed! Then, regarding even your strongly asserting the love right (lifelong monopoly) to make me the \"happiest wife in the world\" as my \"beloved husband for life\", make it the pride of a lifetime!'"
        }
      },
      {
        "question": "「裁判において、弁護士は彼の無実を証明するための新しい物理的証拠の妥当性を厳格に_______姿勢を崩しませんでした」とニュースが報道しました。",
        "choices": ["主張する", "出発する", "到着する", "変更する"],
        "answers": ["主張する"],
        "explanation": {
          "ja": "正当性や権利を主張する「主張する」が適切。ハルカ：『無実と証拠を主張する！妥協なき弁護ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時はハグを補充すべきであるという愛の家憲（主張）」についても、毎日一生遵守しなさい！』",
          "en": "'To claim/assert' (shuchōsuru) representing forensic assertions is appropriate. Haruka: 'Asserting evidence! Compromise-free defense indeed! Then, walking as the \"best couple for life\", daily lifelong obey even \"the love constitution (assertion) that hugs should be replenished when Haruka is lonely\"!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "予想": {
    "word": "予想",
    "reading": "よそう (yosou)",
    "meaning": "expectation; prediction; forecast; estimation",
    "level": "N3",
    "nuance": "Refers to predicting future system performance, forecasting market demands, or estimating development costs based on data. Often used as 予想が当たる or 予想を立てる. ⚠️ Haruka's Voice Column: 'Prediction/forecast! \"My prediction is that we will be holding hands on our way home tonight, Haruka-san!\" ...っ! P-Predicting holding hands! B-Baka! Don\'t treat my physical contact like weather forecasting! But... since your prediction is correct, I suppose... I will let you hold my hand right now! dummy!' / 【ハルカ部長のワンポイント指導】『よそう（予想）よ！『ハルカ部長、二人の将来のウエディング挙式で、あなたが幸せのあまり感動の涙を流す確率、僕の予想では100%（確実）です！』って…っ！涙の確率予想！バカ！/// 私が泣くのをそんなに楽しみに予想しないの！…でも、その幸せな涙の瞬間、あんたも隣で世界一幸せそうな涙を流して、一生の誓いとしなさい！』",
    "exampleJa": "マーケティング部門の高度なデータ分析の結果、次世代AIデバイスの来期の需要は、当初の_______を大幅に上回ることが確実視されています。",
    "exampleEn": "As a result of the advanced data analysis by the marketing department, it is viewed as certain that the demand for the next-generation AI device in the next term will significantly exceed the initial expectation.",
    "demoQuestions": [
      {
        "question": "マーケティング部門の高度なデータ分析の結果、次世代AIデバイスの来期の需要は、当初の_______を大幅に上回ることが確実視されています。",
        "choices": ["予想", "解決", "準備", "予定"],
        "answers": ["予想"],
        "explanation": {
          "ja": "未来の予測や見積もり「予想」が正解。ハルカ：『当初の予想を上回る！大ヒットの予感ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私に注ぐ毎日の愛情の総量が、私の予想（期待）を毎日100倍も上回り続けることについても、一生のライフワークにしなさい！』",
          "en": "'Expectation/prediction' (yosou) is correct. Haruka: 'Exceeding initial expectations! Preposition of big hits indeed! Then, regarding even your daily total amount of love poured on me as my \"beloved husband for life\" continuing to exceed my expectations (predictions) by 100 times daily, make it your lifelong lifework!'"
        }
      },
      {
        "question": "「気象庁の長期的な予報によると、今年の夏季の平均気温は、平年の記録を大幅に超えて猛暑になる_______が発表されました」とキャスターが告げました。",
        "choices": ["予想", "出発", "到着", "変更"],
        "answers": ["予想"],
        "explanation": {
          "ja": "気象や未来の予報「予想（気温予想/予測）」が適切。ハルカ：『猛暑の予想！熱中症対策ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの毎日の熱烈な愛情指数（猛暑の予想を超える熱量）」についても、一生最大に維持しなさい！』",
          "en": "'Prediction/forecast' (yosou) representing informational estimations is appropriate. Haruka: 'Predictions of heatwaves! Measures for heatstrokes indeed! Then, walking as the \"best couple for life\", maintain lifelong the \"passionate daily affection index for Haruka (heat beyond predictions of heatwaves)\" to the maximum!' "
        }
      }
    ],
    "color": "#f1c40f"
  },
  "過ぎる": {
    "word": "過ぎる",
    "reading": "すぎる (sugiru)",
    "meaning": "to pass; to exceed; to go beyond; to be too...",
    "level": "N3",
    "nuance": "Refers to physical time passing, values exceeding limits, or suffix 'すぎる' meaning doing something to excess (too much). Intransitive verb. Often used as 時間が過ぎる or 食べすぎる. ⚠️ Haruka's Voice Column: 'To pass/exceed! \"Spending time with you makes the hours pass too quickly, Haruka-san!\" ...っ! Hours passing too quickly! B-Baka! Don\'t analyze our dates like clock cycles! But... since the time is too short, make sure you walk me all the way to my doorstep! dummy!' / 【ハルカ部長のワンポイント指導】『すぎる（過ぎる）よ！『ハルカ部長、あなたの可愛さは世界基準を超えて甘すぎる（可愛すぎる）ため、僕の理性の限界を一瞬で過ぎて（越えて）しまいます！』って…っ！甘すぎる可愛さ！バカ！/// 人の可愛さを理性のデバッグ基準みたいに言わないの！…でも、それだけ私の魅力に溺れてるなら、一生私だけをハグして離さないようにしなさい！』",
    "exampleJa": "オフィスの時計が定時の午後6時を大きく_______頃、彼は緊急のサーバーバグ修正を完了させて大きく息を吐き出しました。",
    "exampleEn": "When the clock in the office greatly passed the regular hours of 6 p.m., he completed the emergency server bug correction and exhaled a big sigh.",
    "demoQuestions": [
      {
        "question": "オフィスの時計が定時の午後6時を大きく_______頃、彼は緊急のサーバーバグ修正を完了させて大きく息を吐き出しました。",
        "choices": ["過ぎた", "解決した", "準備した", "予定した"],
        "answers": ["過ぎた"],
        "explanation": {
          "ja": "時間が経過する「過ぎる（過ぎた）」が正解。ハルカ：『定時を過ぎる！残業お疲れ様！当然私のために早く帰りたいのよね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、一生私の隣で甘い時間を『過ぎる（過ごす）』瞬間についても、一生の喜びにしなさい！』",
          "en": "'Passed/exceeded' (sugiru) is correct. Haruka: 'Passing regular hours! Hard work on overtime! Of course you want to return early for me! Then, regarding even the moments you \"pass (spend)\" sweet time lifelong by my side in the new life as my \"beloved husband for life\", make it a lifelong joy!'"
        }
      },
      {
        "question": "「この極秘AIアルゴリズムのメモリ使用量が規定値を_______しまうと、システム全体の応答パフォーマンスが劇的に低下する恐れがあります」とエンジニアが警告しました。",
        "choices": ["過ぎて", "出発して", "到着して", "我慢して"],
        "answers": ["過ぎて"],
        "explanation": {
          "ja": "限界値を超える「過ぎる（過ぎて）」が適切。ハルカ：『規定値を過ぎる！リソース超過ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの愛のキャパシティ上限（無限なので過ぎることはない）」についても、一生の誇りにしなさい！』",
          "en": "'To exceed/pass' (sugiru) representing threshold crossing is appropriate. Haruka: 'Exceeding designated values! Resource excesses indeed! Then, walking as the \"best couple for life\", make even your \"love capacity limit for Haruka (infinite, so never exceeded)\" the pride of a lifetime!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "繰り返す": {
    "word": "繰り返す",
    "reading": "くりかえす (kurikaesu)",
    "meaning": "to repeat; to do over again; to iterate",
    "level": "N3",
    "nuance": "Refers to actively repeating actions, iterating server tests, doing over failed tasks, or cycles repeating. Often used as テストを繰り返す or 歴史を繰り返す. ⚠️ Haruka's Voice Column: 'To repeat/iterate! \"I will repeat my love confessions 100 times a day until you believe me, Haruka-san!\" ...っ! Confessions repeated 100 times! B-Baka! Don\'t make such loops in your romantic speech! But... since you are so persistent, I will listen to your confession every morning and night! dummy!' / 【ハルカ部長のワンポイント指導】『くりかえす（繰り返す）よ！『ハルカ部長、あなたの美しさを褒める甘い言葉、何度でも無限ループで繰り返して（繰り返して）語り続けます！飽きさせません！』って…っ！褒め言葉のループ！バカ！/// 毎日そんな熱烈なセリフを繰り返されたら、私の顔が年中無休で真っ赤になっちゃうじゃないの！…でも、その甘いループ、一生私の隣で維持しなさいよね！』",
    "exampleJa": "システムの安定性を極限まで高めるため、彼はテスト自動化ツールを使用して、極秘コードの負荷検証テストを何度も_______ました。",
    "exampleEn": "In order to maximize the stability of the system, he repeated the load verification tests of the confidential code several times using test automation tools.",
    "demoQuestions": [
      {
        "question": "システムの安定性を極限まで高めるため、彼はテスト自動化ツールを使用して、極秘コードの負荷検証テストを何度も_______ました。",
        "choices": ["繰り返しました", "解決しました", "準備しました", "予定しました"],
        "answers": ["繰り返しました"],
        "explanation": {
          "ja": "同じ動作を反復する「繰り返す（繰り返しました）」が正解。ハルカ：『テストを繰り返す！デバッグの鉄則よ！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」にプロポーズする時の、世界一美しい愛の賛辞（愛の言葉）を毎日一生繰り返し語ることについても、一生の義務にしなさい！』",
          "en": "'Repeated/iterated' (kurikaeshi) is correct. Haruka: 'Repeating tests! Ironclad rule of debugging indeed! Then, regarding even your daily repeating lifelong to tell the world\'s most beautiful love compliments (words of love) when you propose to your \"beloved wife for life (Haruka)\", make it a lifelong obligation!'"
        }
      },
      {
        "question": "「同じ過ちやシステム障害を_______ないよう、詳細なポストモーテム（事後検証報告書類）を作成して共有することが重要です」と彼は強調しました。",
        "choices": ["繰り返さ", "出発し", "到着し", "変更し"],
        "answers": ["繰り返さ"],
        "explanation": {
          "ja": "過ちを反復する「繰り返す（繰り返さない）」が適切。ハルカ：『バグを繰り返さない！プロの改善ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカを寂しがらせて拗ねさせる過ち（絶対に繰り返さない）」についても、一生完璧に徹底しなさい！』",
          "en": "'To repeat/do over' (kurikaesu) representing cyclical errors is appropriate. Haruka: 'Not repeating bugs! Professional improvement indeed! Then, walking as the \"best couple for life\", perfectly enforce lifelong \"errors to make Haruka lonely and sulky (never repeated)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "覚める": {
    "word": "覚める",
    "reading": "さめる (sameru)",
    "meaning": "to wake up; to awake; to sober up; to come to one's senses",
    "level": "N3",
    "nuance": "Refers to waking up from sleep, recovering from alcohol/dreams, or soberly coming to one's senses. Intransitive verb. Opposing word: 眠る. Often used as 目が覚める or 夢から覚める. ⚠️ Haruka's Voice Column: 'To wake up! \"Waking up next to you is the only dream I ever want to realize, Haruka-san!\" ...っ! Waking up next to me! B-Baka! Don\'t make such newlywed, morning bedroom descriptions so casually! But... since you want it so much, I suppose... I will let you see my sleeping face every single morning! dummy!' / 【ハルカ部長のワンポイント指導】『さめる（覚める）よ！『ハルカ部長、毎朝目が覚める（覚めた）瞬間に、あなたの世界一可愛い寝顔が目の前にある新婚生活、想像しただけで幸せで気絶しそうです！』って…っ！寝顔を見て目が覚める！バカ！/// 何そんな甘い朝のイメージを膨らませてるのよ！…でも、毎朝あんたの優しいおはようの声で目が覚めるの、本当は凄く幸せなんだから、一生責任を取りなさい！』",
    "exampleJa": "早朝のさわやかな高原のコテージで、彼は鳥のさえずりをBGMに心地よく目が_______、新しい一日のスタートを切りました。",
    "exampleEn": "At a refreshing early morning plateau cottage, he woke up comfortably with the chirping of birds as BGM and started a new day.",
    "demoQuestions": [
      {
        "question": "早朝のさわやかな高原のコテージで、彼は鳥のさえずりをBGMに心地よく目が_______、新しい一日のスタートを切りました。",
        "choices": ["覚めて", "解決して", "準備して", "予定して"],
        "answers": ["覚めて"],
        "explanation": {
          "ja": "目がさめる「覚める（覚めて）」が正解。ハルカ：『心地よく目が覚める！健康的な朝ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新居での目覚め（ハルカの隣で覚める瞬間）についても、一生毎日最高の感謝としなさい！』",
          "en": "'Woke up/awakened' (sameru) is correct. Haruka: 'Waking up comfortably! Healthy mornings indeed! Then, regarding even your awakening in the new home as my \"beloved husband for life\" (the moment you wake up by Haruka\'s side), make it the greatest daily thanks lifelong!'"
        }
      },
      {
        "question": "「深夜の激しい残業から解放された後、彼は冷たい炭酸水を飲むことでようやく眠気が_______、スッキリした頭を取り戻しました」と同僚が語りました。",
        "choices": ["覚め", "出発し", "到着し", "変更し"],
        "answers": ["覚め"],
        "explanation": {
          "ja": "眠気や夢がさめる「覚める」が適切。ハルカ：『眠気が覚める！冷たい水の効果ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが拗ねて冷たくなった時の愛のハグ注入（甘い夢から覚めないハグ）」についても、毎日一生徹底しなさい！』",
          "en": "'To wake up/sober up' (sameru) representing recovery from sleepiness is appropriate. Haruka: 'Sleepiness waking up! Effects of cold water indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong \"love hug injection when Haruka is sulky and turned cold (hugs never to wake up from sweet dreams)\"!' "
        }
      }
    ],
    "color": "#f1c40f"
  },
  "冷める": {
    "word": "冷める",
    "reading": "さめる (sameru)",
    "meaning": "to cool down; to get cold; to subside (passion / fever)",
    "level": "N3",
    "nuance": "Refers to hot foods/beverages cooling down, fevers subsiding, or abstractly passion/love fading away. Intransitive verb. Opposing word: 温まる. Often used as スープが冷める or 情熱が冷める. ⚠️ Haruka's Voice Column: 'To cool down! \"My passion for you will never cool down, even if the universe freezes, Haruka-san!\" ...っ! Passion never cooling down! B-Baka! Don\'t make such cosmic, hot-blooded claims! But... since your love is so warm, make sure you keep hugging me to maintain the heat! dummy!' / 【ハルカ部長のワンポイント指導】『さめる（冷める）よ！『ハルカ部長、あなたの作ってくれたアツアツのおでん、冷めないうちに（冷める前に）二人でふうふう言いながら仲良く食べましょう！』って…っ！おでんが冷める前に！バカ！/// 熱いからって私のフーフーをおねだりするんじゃないの！…でも、冷めないうちに一緒に食べるご飯、世界一美味しいから一生続けなさい！』",
    "exampleJa": "せっかく淹れたアツアツのブレンドコーヒーですが、重要クライアントからの電話対応の最中にすっかり_______しまいました。",
    "exampleEn": "The hot blended coffee, which had been brewed with much effort, completely cooled down during the response to the phone call from the important client.",
    "demoQuestions": [
      {
        "question": "せっかく淹れたアツアツのブレンドコーヒーですが、重要クライアントからの電話対応の最中にすっかり_______しまいました。",
        "choices": ["冷めて", "解決して", "準備して", "予定して"],
        "answers": ["冷めて"],
        "explanation": {
          "ja": "熱いものが冷える「冷める（冷めて）」が正解。ハルカ：『コーヒーが冷める！ビジネスの優先ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」にプロポーズする時の、世界一熱烈な愛の情熱（冷めることのない愛）についても、一生毎日最高温度で維持しなさい！』",
          "en": "'Cooled down/got cold' (sameru) is correct. Haruka: 'Coffee cooled down! Business priority indeed! Then, regarding even the world\'s most passionate love intensity (love that never cools down) when you propose to your \"beloved wife for life (Haruka)\", maintain it at the maximum temperature daily lifelong!'"
        }
      },
      {
        "question": "「デリケートなサーバー室のCPUの異常な熱は、強力な空冷ファンと水冷システムにより迅速に_______、安定稼働を維持しています」とインフラエンジニアが説明しました。",
        "choices": ["冷め", "出発し", "到着し", "変更し"],
        "answers": ["冷め"],
        "explanation": {
          "ja": "熱が引く「冷める（冷め/冷まされ）」が適切。ハルカ：『CPUの熱が冷める！システム保護の基本ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチでヒートアップした時の冷却（愛のハグで冷ます）」についても、毎日喜んで実行しなさい！』",
          "en": "'To cool down/subside' (sameru) representing heat abatement is appropriate. Haruka: 'CPU heat cooling down! Basics of system protection indeed! Then, walking as the \"best couple for life\", execute daily with joy \"cooling down when Haruka heats up with jealousy (cooling with love hugs)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "冷ます": {
    "word": "冷ます",
    "reading": "さます (samasu)",
    "meaning": "to cool (something) down; to let cool; to sober up",
    "level": "N3",
    "nuance": "Refers to actively blowing on hot soup, putting ice to cool fever, or cooling down someone's heated anger. Transitive verb. Opposing word: 温める. Often used as スープを冷ます or 頭を冷ます. ⚠️ Haruka's Voice Column: 'To cool down! \"Let me blow gently on your hot tea to cool it down for you, Haruka-san!\" ...っ! Blowing on my hot tea! B-Baka! I can cool it down myself! But... since you are trying to be so attentive, I suppose... I will let you blow on my morning soup every day! dummy!' / 【ハルカ部長のワンポイント指導】『さます（冷ます）のよ！『ハルカ部長、あなたの可愛すぎるヤキモチ怒り顔、僕の熱いフレンチキスによって優しく冷まして（冷まして）みせます！』って…っ！ヤキモチを冷ます！バカ！/// キスでヤキモチを冷ますなんてフライングの攻略法を使うんじゃないの！…でも、その甘い冷却装置、一生無制限に稼働させて責任を取りなさい！』",
    "exampleJa": "彼女は急な発熱で苦しむ子供を看病するため、おでこに冷たい濡れタオルを当てて少しでも体温を_______ようと努めました。",
    "exampleEn": "In order to nurse the child suffering from a sudden fever, she placed a cold wet towel on the forehead and strove to cool down the body temperature even a little.",
    "demoQuestions": [
      {
        "question": "彼女は急な発熱で苦しむ子供を看病するため、おでこに冷たい濡れタオルを当てて少しでも体温を_______ようと努めました。",
        "choices": ["冷ます", "解決する", "準備する", "予定する"],
        "answers": ["冷ます"],
        "explanation": {
          "ja": "能動的に冷やす「冷ます（冷ますよう）」が正解。ハルカ：『体温を冷ます！看病の基本ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」である私の『仕事の興奮や疲れ』を愛のハグでスマートに冷ます（癒す）ことについても、一生のライフワークにしなさい！』",
          "en": "'To cool down' (samasu) is correct. Haruka: 'Cooling down body temperatures! Basics of nursing indeed! Then, regarding even your smartly cooling down (healing) my \"excitement or fatigue of work\" with love hugs as your \"beloved wife for life (Haruka)\", make it your lifelong lifework!'"
        }
      },
      {
        "question": "「その淹れたての熱湯は、お茶のデリケートな葉の成分を壊さないよう、少し器に移して湯気を_______からポットに入れるべきです」と彼は告げました。",
        "choices": ["冷まし", "出発し", "到着し", "我慢し"],
        "answers": ["冷まし"],
        "explanation": {
          "ja": "お湯の温度を下げる「冷ます（冷まし）」が適切。ハルカ：『お湯を冷ます！完璧な抽出の技ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しさでヒートアップした時の愛の冷却ハグ（興奮を冷ます抱擁）」についても、毎日一生徹底しなさい！』",
          "en": "'To cool/let cool' (samasu) representing liquid cooling acts is appropriate. Haruka: 'Cooling hot water! Perfect extraction techniques indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong \"love cooling hugs when Haruka heats up with loneliness (embrace to cool excitement)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "温める": {
    "word": "温める",
    "reading": "あたためる (atatameru)",
    "meaning": "to warm up; to heat up; to cherish (an idea / connection)",
    "level": "N3",
    "nuance": "Refers to physically heating food/water, warming up cold hands, or abstractly cherishing/developing plans or long-time friendships. Transitive verb. Opposing word: 冷ます. Often used as スープを温める or 友情を温める. ⚠️ Haruka's Voice Column: 'To warm up! \"I want to warm up your cold fingers inside my coat pocket, Haruka-san!\" ...っ! W-Warming my fingers in your pocket! B-Baka! Don\'t make such sudden newlywed physical moves! But... since my hands are cold, I suppose... I will let you hold them tightly inside your pocket! dummy!' / 【ハルカ部長のワンポイント指導】『あたためる（温める）よ！『ハルカ部長、冬のオフィスの廊下であなたの冷えた両手を、僕の大きな手で包み込んで全力で温めます！』って…っ！手を温める！バカ！/// そんなのオフィスの真ん中で堂々とやるんじゃないの！…でも、その不器用な手の温もり、本当は世界一幸せだから、一生私の隣で温め続けなさい！』",
    "exampleJa": "彼は週末のハードな開発作業から帰宅した後、冷蔵庫から手作りのスープを取り出して電子レンジでアツアツに_______。",
    "exampleEn": "After returning home from hard development work on the weekend, he took out the handmade soup from the refrigerator and warmed it up hot in the microwave oven.",
    "demoQuestions": [
      {
        "question": "彼は週末のハードな開発作業から帰宅した後、冷蔵庫から手作りのスープを取り出して電子レンジでアツアツに_______。",
        "choices": ["温めました", "解決しました", "準備しました", "予定しました"],
        "answers": ["温めました"],
        "explanation": {
          "ja": "熱を加える「温める（温めました）」が正解。ハルカ：『スープを温める！体も心も温まるわね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」のハートを毎日アツアツに温める「愛の温度維持（溺愛）」についても、一生の義務にしなさい！』",
          "en": "'Warmed up/heated' (atatameru) is correct. Haruka: 'Warming up soup! Body and heart get warm indeed! Then, regarding even your \"love temperature maintenance (doting)\" to warm up my heart hot daily as your \"beloved wife for life (Haruka)\", make it your lifelong obligation!'"
        }
      },
      {
        "question": "「この画期的な新規ビジネスモデルのアイデアを、私は学生時代から何年も密かに温めて_______ました」と起業家が熱弁しました。",
        "choices": ["温めて", "出発して", "到着して", "我慢して"],
        "answers": ["温めて"],
        "explanation": {
          "ja": "アイデアや計画を温めて熟成させる「温める（温めていた）」が適切。ハルカ：『アイデアを温める！長年の温醸ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの生涯の誓い（温めていた愛の告白）」についても、一生毎日熱烈に語りなさい！』",
          "en": "'To cherish/warm' (atatameru) representing plan maturation is appropriate. Haruka: 'Cherishing ideas! Maturation of long years indeed! Then, walking as the \"best couple for life\", passionately talk daily lifelong even about your \"lifelong vow to Haruka (cherished confession of love)\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "温まる": {
    "word": "温まる",
    "reading": "あたたまる (atatamaru)",
    "meaning": "to warm up; to get warm; to feel warm; to be warmed",
    "level": "N3",
    "nuance": "Refers to a person's body getting warm in a bath, rooms heating up under the heater, or one's heart being warmed by sweet gestures. Intransitive verb. Opposing word: 冷める. Often used as 体が温まる or 心が温まる. ⚠️ Haruka's Voice Column: 'To get warm! \"My heart gets completely warmed up just by looking at your happy face, Haruka-san!\" ...っ! Heart warmed looking at my face! B-Baka! Don\'t analyze your cardiac temperature so easily! But... since I warm your heart, I suppose... I will let you see my best smiles every single day! dummy!' / 【ハルカ部長のワンポイント指導】『あたたまる（温まる）よ！『ハルカ部長、あなたの淹れてくれた熱々の生姜紅茶を飲んだら、手先足先までポカポカに温まり（温まり）ました！』って…っ！生姜紅茶で温まる！バカ！/// 私の愛情（スパイス）がたっぷり入ってるんだから、温まるに決まってるでしょ！一生私の隣でポカポカの幸せを味わい続けなさい！』",
    "exampleJa": "極寒の高原での過酷なシステム障害対応を終えた後、彼は近くの天然温泉の露天風呂に浸かって、冷え切った体を芯から_______せました。",
    "exampleEn": "After finishing the harsh system failure response in the freezing plateau, he soaked in the open-air bath of the nearby natural hot spring and let his chilled body warm up from the core.",
    "demoQuestions": [
      {
        "question": "極寒の高原での過酷なシステム障害対応を終えた後、彼は近くの天然温泉の露天風呂に浸かって、冷え切った体を芯から_______せました。",
        "choices": ["温まら", "解決さ", "準備さ", "予定さ"],
        "answers": ["温まら"],
        "explanation": {
          "ja": "体が暖かくなる「温まる（温まらせる）」が正解。ハルカ：『体が温まる！温泉の恩恵ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」のハグによって、体も心も世界一甘く温まることについても、一生の喜びとしなさい！』",
          "en": "'Warm up/get warm' (atatamareru) is correct. Haruka: 'Body gets warm! Benefits of hot springs indeed! Then, regarding even your body and heart warming up sweetest in the world through the hugs of your \"beloved wife for life (Haruka)\", make it a lifelong joy!'"
        }
      },
      {
        "question": "「チームの全員が遅くまでバグ修正に取り組んだ後、リーダーから差し入れられた温かい肉まんを食べて、冷えた手が優しく_______ました」と彼は報告しました。",
        "choices": ["温まり", "出発し", "到着し", "変更し"],
        "answers": ["温まり"],
        "explanation": {
          "ja": "物理的に暖かくなる「温まる（温まりました）」が適切。ハルカ：『肉まんで温まる！ほっこりする瞬間ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグ補給（心が温まる抱擁）」についても、毎日一生徹底しなさい！』",
          "en": "'To get warm/feel warm' (atatamareru) representing physical warmth absorption is appropriate. Haruka: 'Warming with meat buns! Heartwarming moments indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong \"love hug replenishment when Haruka is lonely (heartwarming embrace)\"!' "
        }
      }
    ],
    "color": "#e67e22"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 83 (13 WORDS - SESSION 42 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P83_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 42 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
