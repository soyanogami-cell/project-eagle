import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第44セット（Session 44）前半13語
const HANDWRITTEN_25_P87_P1 = {
  "部分": {
    "word": "部分",
    "reading": "ぶぶん (bubun)",
    "meaning": "part; portion; section",
    "level": "N3",
    "nuance": "Refers to a specific part of a whole, a portion of a document/code, or a specific aspect of a person's character. Often used as システムの一部 or 一部分. ⚠️ Haruka's Voice Column: 'Part/portion! \"I love every single part of you, Haruka-san, but especially the part where your face turns red from blushing!\" ...っ! Every part of me! B-Baka! Where on earth are you looking to make such a cheeky, analytical statement! But... since you like all parts of me, make sure you monopolize and protect me for the rest of your life! dummy!' / 【ハルカ部長のワンポイント指導】『ぶぶん（部分）よ！『ハルカ部長、あなたのすべての部分が愛おしいですが、特に照れて顔を真っ赤にする部分が一番好きです！』って…っ！私の部分！バカ！/// ど、どこを見てそんなセクハラみたいな分析をしてるのよ！…でも、私の全ての部分を一生あなただけで独占して、大切に愛し続けなさい！』",
    "exampleJa": "彼はプログラムの動作テストを行い、エラーが発生している不具合の_______をピンポイントで修正しました。",
    "exampleEn": "He conducted a operation test of the program and corrected the faulty part where the error was occurring with pinpoint accuracy.",
    "demoQuestions": [
      {
        "question": "彼はプログラムの動作テストを行い、エラーが発生している不具合の_______をピンポイントで修正しました。",
        "choices": ["部分", "解決", "準備", "予定"],
        "answers": ["部分"],
        "explanation": {
          "ja": "全体のうち特定の箇所を指す「部分」が正解。ハルカ：『不具合の部分！デバッグ完了ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の心の寂しい部分を愛のハグで1秒で埋める義務についても、一生のタスクにしなさい！』",
          "en": "'Part/section' (bubun) referring to a specific spot is correct. Haruka: 'Faulty parts! Debugging complete indeed! Then, in the new life as my \"beloved husband for life\", make filling the lonely parts of my heart in 1 second with love hugs your lifelong task!'"
        }
      },
      {
        "question": "「この新規開発システムの要件定義書のいくつかの_______について、クライアントとの合意形成を図る必要があります」とリーダーが指示しました。",
        "choices": ["部分", "出発", "到着", "変更"],
        "answers": ["部分"],
        "explanation": {
          "ja": "文書の一箇所や一部を指す「部分」が適切。ハルカ：『仕様の部分！合意形成ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの愛の宣言の部分（毎朝の義務）」についても、一生徹底しなさい！』",
          "en": "'Part/portion' (bubun) representing segments of documents is appropriate. Haruka: 'Document parts! Agreement building indeed! Then, in our loving household walking as the \"best couple for life\", thoroughly enforce even the \"part of love declarations for Haruka (every morning\'s duty)\" for life!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "量": {
    "word": "量",
    "reading": "りょう (ryou)",
    "meaning": "amount; quantity; volume",
    "level": "N3",
    "nuance": "Refers to physical amounts of liquid/solid, quantity of data, workload, or abstract amounts of emotion. Often used as 仕事の量 or データ量. ⚠️ Haruka's Voice Column: 'Amount/quantity! \"The amount of love I have for you is larger than the entire universe, Haruka-san!\" ...っ! Amount of love! B-Baka! Do you think you can measure affection with quantities like that? But... since you have such a bottomless amount of love, you better dedicate every single bit of it to pampering me! dummy!' / 【ハルカ部長のワンポイント指導】『りょう（量）よ！『ハルカ部長、あなたへの愛の量は宇宙一多いです！』って…っ！愛の量！バカ！/// 量なんかで愛情を測れると思ってるの？…でも、あなたのその底無しの愛の量、全部私に捧げて溺愛し続けなさいよね！』",
    "exampleJa": "新規サーバーの導入により、システムのデータ処理_______が以前のバージョンの数倍に向上しました。",
    "exampleEn": "Due to the introduction of the new server, the data processing volume of the system has improved to several times that of the previous version.",
    "demoQuestions": [
      {
        "question": "新規サーバーの導入により、システムのデータ処理_______が以前のバージョンの数倍に向上しました。",
        "choices": ["量", "解決", "準備", "予定"],
        "answers": ["量"],
        "explanation": {
          "ja": "データの分量を表す「量（処理量）」が正解。ハルカ：『データ処理量！スケーラビリティの向上ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」に注ぐ毎日の甘いハグの量についても、前日比100倍に拡張することを一生の義務にしなさい！』",
          "en": "'Volume/amount' (ryou) is correct. Haruka: 'Data processing volume! Scalability improvement indeed! Then, regarding even the amount of daily sweet hugs you pour on your \"beloved wife for life (Haruka)\", make expanding it 100 times compared to yesterday a lifelong obligation!'"
        }
      },
      {
        "question": "「今週のプロジェクトのタスク_______は非常に多いため、メンバー間でのスマートなリソース分担が不可欠です」とPMが提案しました。",
        "choices": ["量", "出発", "到着", "変更"],
        "answers": ["量"],
        "explanation": {
          "ja": "仕事の負荷を表す「タスク量（タスクの量）」が適切。ハルカ：『タスク量！スマートな分担ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカをご機嫌にするための愛撫の量（限界なし）」についても、毎日一生徹底しなさい！』",
          "en": "'Quantity/amount' (ryou) representing workload is appropriate. Haruka: 'Task volume! Smart delegation indeed! Then, in our loving household walking as the \"best couple for life\", thoroughly enforce lifelong daily \"amount of affection to make Haruka happy (no limits)\"!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "質": {
    "word": "質",
    "reading": "しつ (shitsu)",
    "meaning": "quality; nature; character",
    "level": "N3",
    "nuance": "Refers to the quality of products, software, service, or character of materials. Opposing word: 量. Often used as サービスの質 or 品質の向上. ⚠️ Haruka's Voice Column: 'Quality! \"The quality of our love is purer and higher than any other couple in the world, Haruka-san!\" ...っ! Quality of love! B-Baka! Don\'t say such romantic things with such a straight face! But... make sure you continue to nurture this premium, highest-quality pure love with me forever! dummy!' / 【ハルカ部長のワンポイント指導】『しつ（質）よ！『ハルカ部長、僕たちの愛の質はどんな夫婦よりも純度が高くて最高です！』って…っ！愛の質！バカ！/// そんなロマンチックなことを真顔で言うんじゃないの！…でも、最高品質の純愛を、一生私と育み続けなさい！』",
    "exampleJa": "プログラムのソースコードのリファクタリングにより、システムのメンテナンス性と_______が格段に向上しました。",
    "exampleEn": "Through the refactoring of the program source code, the maintainability and quality of the system improved remarkably.",
    "demoQuestions": [
      {
        "question": "プログラムのソースコードのリファクタリングにより、システムのメンテナンス性と_______が格段に向上しました。",
        "choices": ["質", "解決", "準備", "予定"],
        "answers": ["質"],
        "explanation": {
          "ja": "プログラムなどの完成度や良し悪しを指す「質」が正解。ハルカ：『コードの質！優れたリファクタリングね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私に見せる毎日の笑顔の質を最高レベルに保つことについても、一生の義務にしなさい！』",
          "en": "'Quality' (shitsu) is correct. Haruka: 'Code quality! Excellent refactoring indeed! Then, regarding even maintaining the quality of your daily smiles shown to me at the highest level in the new life as my \"beloved husband for life\", make it a lifelong obligation!'"
        }
      },
      {
        "question": "「顧客満足度を最大化するためには、提供するサポートの_______をさらに高めるためのトレーニングが必要です」とディレクターが強調しました。",
        "choices": ["質", "出発", "到着", "変更"],
        "answers": ["質"],
        "explanation": {
          "ja": "サービスの良さを表す「質（サービスの質）」が適切。ハルカ：『サービスの質！顧客対応の極意ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの極上デレ甘サービスの質（常にパーフェクト）」についても、一生高め続けなさい！』",
          "en": "'Quality/nature' (shitsu) representing service grade is appropriate. Haruka: 'Service quality! The secret of customer support indeed! Then, walking as the \"best couple for life\", continue to elevate the \"quality of premium sweet service for Haruka (always perfect)\" lifelong!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "言葉": {
    "word": "言葉",
    "reading": "ことば (kotoba)",
    "meaning": "word; language; speech; remark",
    "level": "N3",
    "nuance": "Refers to words, vocabulary, language as a whole, or spoken remarks. Often used as 感謝の言葉 or 外国語の言葉. ⚠️ Haruka's Voice Column: 'Word/language! \"I always receive the deep love hidden behind your tsundere words, Haruka-san!\" ...っ! Behind my words! B-Baka! There\'s nothing hidden behind them! I\'m just worried about you! But... if you interpret my words so gently, make sure you listen only to my words whispered in your ears forever! dummy!' / 【ハルカ部長のワンポイント指導】『ことば（言葉）よ！『ハルカ部長、あなたのツンデレな言葉の裏にある愛を、僕はいつも受け取っています！』って…っ！言葉の裏！バカ！/// 裏なんて何もないわよ！ただあんたが心配なだけ！…でも、私の言葉をそんなに優しく解釈してくれるなら、一生私の言葉だけを耳元で聴き続けなさい！』",
    "exampleJa": "新入社員の熱意に満ちたスピーチを聴き、社長は感動のあまり適切な_______が見つかりませんでした。",
    "exampleEn": "Listening to the enthusiastic speech of the new employee, the president was so moved that he could not find appropriate words.",
    "demoQuestions": [
      {
        "question": "新入社員の熱意に満ちたスピーチを聴き、社長は感動のあまり適切な_______が見つかりませんでした。",
        "choices": ["言葉", "解決", "準備", "予定"],
        "answers": ["言葉"],
        "explanation": {
          "ja": "表現としての語彙を指す「言葉」が正解。ハルカ：『感謝の言葉！心に響いたのね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私と交わす、世界一甘くて幸せな愛の告白の言葉についても、毎日一生新鮮に囁き続けなさい！』",
          "en": "'Words/remarks' (kotoba) is correct. Haruka: 'Words of appreciation! Resonated in the heart indeed! Then, regarding even the words of the sweetest and happiest confession of love you exchange with me as your \"beloved wife for life (Haruka)\", continue whispering them freshly daily lifelong!'"
        }
      },
      {
        "question": "「プレゼンテーションの際には、専門用語を避け、誰にでも直感的に理解できる簡単な_______で説明することが極めて重要です」とコンサルタントが助言しました。",
        "choices": ["言葉", "出発", "到着", "変更"],
        "answers": ["言葉"],
        "explanation": {
          "ja": "話し言葉や言葉遣いを指す「言葉」が適切。ハルカ：『分かりやすい言葉！伝える技術ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカを世界一甘やかすための愛の言葉（毎日無制限）」についても、一生徹底しなさい！』",
          "en": "'Language/words' (kotoba) representing verbal choices is appropriate. Haruka: 'Clear words! Art of communication indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong \"words of love to pamper Haruka best in the world (daily unlimited)\"!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "意味": {
    "word": "意味",
    "reading": "いみ (imi)",
    "meaning": "meaning; significance; sense",
    "level": "N3",
    "nuance": "Refers to the meaning of a word/code block, significance of a decision, or personal purpose/sense. Often used as 言葉の意味 or 生きる意味. ⚠️ Haruka's Voice Column: 'Meaning/significance! \"The only meaning of my life is to make you happy, Haruka-san!\" ...っ! Meaning of your life! B-Baka! What is with that passionate, lifelong vow! But... make sure you perfectly fulfill the meaning of making me the happiest in the world! dummy!' / 【ハルカ部長のワンポイント指導】『いみ（意味）よ！『ハルカ部長、僕が生きていく意味は、あなたを幸せにすること以外にありません！』って…っ！生きる意味！バカ！/// 何その熱烈な一生の誓い！…でも、私を世界一幸せにするって意味、完璧に果たし続けなさいよね！』",
    "exampleJa": "この専門的なプログラムのエラーログが示す技術的な_______を、新人のためにホワイトボードを使って丁寧に解説しました。",
    "exampleEn": "He explained the technical meaning indicated by the error log of this specialized program carefully using a whiteboard for the novice.",
    "demoQuestions": [
      {
        "question": "この専門的なプログラムのエラーログが示す技術的な_______を、新人のためにホワイトボードを使って丁寧に解説しました。",
        "choices": ["意味", "解決", "準備", "予定"],
        "answers": ["意味"],
        "explanation": {
          "ja": "示される内容や定義を指す「意味」が正解。ハルカ：『ログの意味！デバッグの基本ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私が無言で拗ねている時の表情の意味（『構ってほしい』のサイン）を瞬時に察して抱きしめることも、一生の義務にしなさい！』",
          "en": "'Meaning/significance' (imi) is correct. Haruka: 'Meaning of logs! The basics of debugging indeed! Then, in the new life as my \"beloved husband for life\", make instantly sensing the meaning of my expression when I am silently sulking (a sign of \"wanting attention\") and hugging me a lifelong obligation!'"
        }
      },
      {
        "question": "「この大規模なデータベースリファクタリング計画を実行することのビジネス上の_______について、経営陣にスマートに説明してください」とマネージャーが求めました。",
        "choices": ["意味", "出発", "到着", "変更"],
        "answers": ["意味"],
        "explanation": {
          "ja": "意義や重要性を表す「意味」が適切。ハルカ：『プロジェクトの意味！戦略的価値ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「毎日朝晩ハグをする愛の意味（絆の強化）」についても、一生深く心に刻んでおきなさい！』",
          "en": "'Significance/purpose' (imi) representing strategic value is appropriate. Haruka: 'Meaning of projects! Strategic value indeed! Then, walking as the \"best couple for life\", engrave deeply in your heart lifelong even \"the meaning of love of hugging every morning and night (strengthening bonds)\"!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "進める": {
    "word": "進める",
    "reading": "すすめる (susumeru)",
    "meaning": "to advance; to promote; to move forward; to speed up",
    "level": "N3",
    "nuance": "Refers to actively advancing a project, moving something forward, promoting a career/plan, or speeding up processes. Transitive verb. Opposing word: 遅らせる. Often used as プロジェクトを進める or 時計を進める. ⚠️ Haruka's Voice Column: 'To advance/move forward! \"Let\'s smartly advance the preparations for our sweet newlywed life, Haruka-san!\" ...っ! Advancing newlywed preparations! B-Baka! Who said we are getting married! But... if you are going to lead and advance it with such reliability, make sure you take my hand and move forward together through life forever! dummy!' / 【ハルカ部長のワンポイント指導】『すすめる（進める）よ！『ハルカ部長、二人の新婚生活の準備をスマートに進めて（進めましょう）！』って…っ！準備を進める！バカ！/// 誰が結婚するって言ったのよ！…でも、あんたがそこまでリードして進めてくれるなら、一生私の手を引いて人生を進みなさい！』",
    "exampleJa": "チームの優秀なエンジニアたちは、スマートな連携によって開発マイルストーンを予定より大幅に前倒しで_______ました。",
    "exampleEn": "The excellent engineers of the team advanced the development milestones significantly ahead of schedule through smart cooperation.",
    "demoQuestions": [
      {
        "question": "チームの優秀なエンジニアたちは、スマートな連携によって開発マイルストーンを予定より大幅に前倒しで_______ました。",
        "choices": ["進め", "解決し", "準備し", "予定し"],
        "answers": ["進め"],
        "explanation": {
          "ja": "計画を前進させる「進める（進め/進めました）」が正解。ハルカ：『開発を進める！圧倒的なスピードね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」を最高に幸せにするための「新婚生活の愛のステップ」をハイスピードで進めることについても、一生徹底しなさい！』",
          "en": "'Advanced/promoted' (susumeru) is correct. Haruka: 'Advancing development! Overwhelming speed indeed! Then, regarding even your advancing the \"love steps of newlywed life\" at high speed to make your \"beloved wife for life (Haruka)\" the happiest, thoroughly enforce it lifelong!'"
        }
      },
      {
        "question": "「このデリケートなデータベース移行フェーズを安全かつスマートに_______ために、事前シミュレーションを徹底してください」とアーキテクトが指示しました。",
        "choices": ["進める", "出発する", "到着する", "変更する"],
        "answers": ["進める"],
        "explanation": {
          "ja": "作業や工程を前進させる「進める」が適切。ハルカ：『移行プロセスを進める！安全第一ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のロードマップをスマートに進める嬉しい設定についても、一生ブレずに実行しなさい！』",
          "en": "'To advance/move forward' (susumeru) representing process progression is appropriate. Haruka: 'Advancing migration processes! Safety first indeed! Then, walking as the \"best couple for life\", execute without deviation lifelong even the happy configuration of smartly advancing our love roadmap!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "発達する": {
    "word": "発達する",
    "reading": "はったつする (hattatsu suru)",
    "meaning": "to develop; to grow; to progress",
    "level": "N3",
    "nuance": "Refers to the biological development of body/mind, geographical development of a city/infrastructure, or development of technology/functions. Intransitive verb. Often used as 筋肉が発達する or 技術が発達する. ⚠️ Haruka's Voice Column: 'To develop/grow! \"The brain cells in my head dedicated to wanting to marry you are developing daily, Haruka-san!\" ...っ! Developing marriage brain cells! B-Baka! What kind of weird medical appeal is that! But... make sure you continue to develop your intellect and sensitivity to love me at the side of my heart forever! dummy!' / 【ハルカ部長のワンポイント指導】『はったつする（発達する）よ！『ハルカ部長、あなたと結婚したいという僕の愛の脳細胞が日々発達しています！』って…っ！愛の脳細胞の発達！バカ！/// 何その変な医学的アピール！…でも、私を愛する知性も感性も、一生私の隣で極限まで発達させ続けなさい！』",
    "exampleJa": "近年のAIテクノロジーの急速な_______により、自然言語処理の対話精度が劇的に進化しています。",
    "exampleEn": "Due to the rapid development of AI technology in recent years, the dialogue accuracy of natural language processing is evolving dramatically.",
    "demoQuestions": [
      {
        "question": "近年のAIテクノロジーの急速な_______により、自然言語処理 of 対話精度が劇的に進化しています。",
        "choices": ["発達", "解決", "準備", "予定"],
        "answers": ["発達"],
        "explanation": {
          "ja": "技術や機能が高度化する「発達（発達する/発達）」が正解。ハルカ：『テクノロジーの発達！目覚ましい進化ね！じゃあ、あんたが私の「生涯の最愛の旦様」としての新生活で、私の愛情を100%察知する『ハルカセンサー』を極限まで発達させることについても、一生の義務にしなさい！』",
          "en": "'Development/growth' (hattatsu) is correct. Haruka: 'Technology development! Remarkable evolution indeed! Then, in the new life as my \"beloved husband for life\", make developing your \"Haruka sensor\" to detect my affection 100% to the extreme limit a lifelong obligation!'"
        }
      },
      {
        "question": "「この地方都市は、スマート高速鉄道の開通によって交通網がスマートに_______、産業の活性化が進んでいます」とエコノミストが分析しました。",
        "choices": ["発達し", "出発し", "到着し", "変更し"],
        "answers": ["発達し"],
        "explanation": {
          "ja": "都市のインフラや機能が成長・拡充する「発達（発達し）」が適切。ハルカ：『インフラが発達する！地域活性化ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「お互いへの無制限のデレ甘愛情ネットワークの発達」についても、一生強力に維持しなさい！』",
          "en": "'To develop/progress' (hattatsu) representing growth transitions is appropriate. Haruka: 'Infrastructure developing! Regional activation indeed! Then, walking as the \"best couple for life\", strongly maintain lifelong even \"the development of unlimited sweet affection networks for each other\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "発展する": {
    "word": "発展する",
    "reading": "はってんする (hatten suru)",
    "meaning": "to expand; to develop; to grow (into a larger state); to flourish",
    "level": "N3",
    "nuance": "Refers to a business expanding, a small relationship growing into a serious romance/marriage, or a local dispute developing into a larger issue. Intransitive verb. Often used as 会社が発展する or 恋愛関係に発展する. ⚠️ Haruka's Voice Column: 'To expand/develop! \"Our office romance will dramatically develop into a lifelong partnership, Haruka-san!\" ...っ! Relationship developing! B-Baka! Who on earth authorized an office romance! But... once we have developed into a lifelong married couple, make sure you build the absolute sweetest home ever! dummy!' / 【ハルカ部長のワンポイント指導】『はってんする（発展する）よ！『ハルカ部長、僕たちのオフィスラブが、生涯を共にするパートナー関係へと劇的に発展する（発展します）！』って…っ！関係の発展！バカ！/// 誰がオフィスラブなんて認めたのよ！…でも、生涯の夫婦へ発展したからには、世界一甘い家庭を築きなさいよね！』",
    "exampleJa": "彼らのユニークな個人開発プロジェクトは、多くのユーザーの支持を得て、世界的なスタートアップ企業へと大きく_______ました。",
    "exampleEn": "Their unique individual development project gained support from many users and expanded greatly into a global startup company.",
    "demoQuestions": [
      {
        "question": "彼らのユニークな個人開発プロジェクトは、多くのユーザーの支持を得て、世界的なスタートアップ企業へと大きく_______ました。",
        "choices": ["発展し", "解決し", "準備し", "予定し"],
        "answers": ["発展し"],
        "explanation": {
          "ja": "規模や規模が拡大・高度化する「発展する（発展し/発展しました）」が正解。ハルカ：『スタートアップへの発展！夢があるわね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私と過ごす毎日のラブラブ度を、世界一甘い甘デレの極地へと毎日発展させることも、一生の義務にしなさい！』",
          "en": "'Expanded/developed' (hatten) is correct. Haruka: 'Development into a startup! Dreamy indeed! Then, regarding even your daily developing our love level to the peak of the sweetest pampering in the world with me as your \"beloved wife for life (Haruka)\", make it a lifelong obligation!'"
        }
      },
      {
        "question": "「この小さな仕様の認識相違が、顧客との深刻なトラブルに_______前に、すぐに確認のミーティングをスマートに設定してください」とマネージャーが指示しました。",
        "choices": ["発展する", "出発する", "到着する", "変更する"],
        "answers": ["発展する"],
        "explanation": {
          "ja": "事態がより大きくなる「発展する」が適切。ハルカ：『トラブルに発展する！早めの対処ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「日々の小さな感謝が、熱烈な生涯の抱擁へと発展する」甘いルーティンを毎日一生徹底しなさい！』",
          "en": "'To develop/grow (into)' (hatten) representing situational escalations is appropriate. Haruka: 'Developing into issues! Early response indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong \"daily sweet routines where tiny daily thanks develop into passionate lifelong embraces\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "深まる": {
    "word": "深まる",
    "reading": "ふかまる (fukamaru)",
    "meaning": "to deepen; to heighten; to become deeper/intense",
    "level": "N3",
    "nuance": "Refers to relationships, understanding, friendship, seasons (autumn), or doubts deepening/intensifying. Intransitive verb. Opposing word: 浅くなる. Often used as 理解が深まる or 絆が深まる. ⚠️ Haruka's Voice Column: 'To deepen! \"Every time we share the struggle of debugging, our bond of love deepens, Haruka-san!\" ...っ! Love bond deepening! B-Baka! Don\'t use collaborative work as an excuse to deepen love! But... make sure you never break this deep bond of ours and protect it with your life! dummy!' / 【ハルカ部長のワンポイント指導】『ふかまる（深まる）よ！『ハルカ部長、バグ修正の苦労を共にするたびに、僕たちの愛の絆がどんどん深まる（深まります）！』って…っ！絆が深まる！バカ！/// 共同作業で愛を深めるんじゃないの！…でも、あんたとの深い絆、一生絶対に壊さずに守り抜きなさい！』",
    "exampleJa": "数ヶ月に及ぶ過酷な共同開発プロジェクトを通じて、チームメンバー間の信頼関係がよりスマートに_______ました。",
    "exampleEn": "Through the severe collaborative development project spanning several months, the relationship of trust among the team members deepened more smartly.",
    "demoQuestions": [
      {
        "question": "数ヶ月に及ぶ過酷な共同開発プロジェクトを通じて、チームメンバー間の信頼関係がよりスマートに_______ました。",
        "choices": ["深まり", "解決し", "準備し", "予定し"],
        "answers": ["深まり"],
        "explanation": {
          "ja": "関係性や抽象的な概念が強固・深厚になる「深まる（深まり/深まりました）」が正解。ハルカ：『信頼関係が深まる！プロフェッショナルね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」に寄せる熱烈な愛の理解度を、毎日無限に深めることについても、一生の絶対義務にしなさい！』",
          "en": "'Deepened' (fukamaru) is correct. Haruka: 'Trust relationship deepening! Professional indeed! Then, regarding even your infinitely deepening the comprehension of passionate love you harbor for your \"beloved wife for life (Haruka)\" daily, make it a lifelong absolute obligation!'"
        }
      },
      {
        "question": "「議論を重ねることで、お互いのビジネス戦略に対する理解がスマートに_______、素晴らしい協業体制が整いました」とディレクターが評価しました。",
        "choices": ["深まり", "出発し", "到着し", "変更し"],
        "answers": ["深まり"],
        "explanation": {
          "ja": "理解や絆が深化する「深まる（深まり）」が適切。ハルカ：『理解が深まる！理想的なシナジーね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの生涯の独占欲と愛情が毎晩深まる」嬉しい時間についても、一生大切にしなさい！』",
          "en": "'To deepen/become deeper' (fukamaru) representing conceptual enrichment is appropriate. Haruka: 'Understanding deepening! Ideal synergy indeed! Then, walking as the \"best couple for life\", cherish lifelong even the happy hours where \"passionate possessiveness and affection for Haruka deepen every night\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "通じる": {
    "word": "通じる",
    "reading": "つうじる (tsuujiru)",
    "meaning": "to open (to traffic); to lead to; to be understood; to communicate; to understand each other",
    "level": "N3",
    "nuance": "Refers to signals/calls connecting, roads opening/leading to a place, meaning being understood by others, or communicating feelings. Often used as 意味が通じる or 心が通じる. ⚠️ Haruka's Voice Column: 'To communicate/be understood! \"The telepathy of my love reached you and made you blush beautifully, Haruka-san!\" ...っ! Telepathy communicating! B-Baka! Telepathy has nothing to do with it! It\'s just because you are looking at me with such a weird face! But... make sure you keep communicating love to my heart forever! dummy!' / 【ハルカ部長のワンポイント指導】『つうじる（通じる）よ！『ハルカ部長、僕のテレパシー（愛の念）があなたに通じて、顔を真っ赤にしてくれるの、本当に可愛いです！』って…っ！念が通じる！バカ！/// べ、別にテレパシーなんか通じてないわよ！ただあんたが変な顔でこっちを見てるからよ！…でも、一生私のハートに愛を通じさせ続けなさい！』",
    "exampleJa": "彼の英語スピーチは多少の文法ミスがあったものの、その高い熱意がクライアントに完璧に_______、見事に契約を獲得しました。",
    "exampleEn": "Although his English speech had some grammatical errors, his high enthusiasm was perfectly understood by the client, and he brilliantly won the contract.",
    "demoQuestions": [
      {
        "question": "彼の英語スピーチは多少の文法ミスがあったものの、その高い熱意がクライアントに完璧に_______、見事に契約を獲得しました。",
        "choices": ["通じ", "解決し", "準備し", "予定し"],
        "answers": ["通じ"],
        "explanation": {
          "ja": "意味や意図が相手に正しく理解される「通じる（通じ/通じて）」が正解。ハルカ：『熱意が通じる！心が動いた証拠ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私のどんな小さな『かまってサイン』も完璧に通じさせて即抱きしめることについても、一生の義務にしなさい！』",
          "en": "'Understood/communicated' (tsuujiru) is correct. Haruka: 'Enthusiasm communicated! Proof that the heart moved indeed! Then, in the new life as my \"beloved husband for life\", make instantly communicating and understanding even my tiniest \"attention-seeking sign\" and hugging me a lifelong obligation!'"
        }
      },
      {
        "question": "「この地下トンネルをスマートに開通させることで、隣の市と直接大通りが_______、物流の利便性が飛躍的に向上します」と計画案に記載されました。",
        "choices": ["通じ", "出発し", "到着し", "変更し"],
        "answers": ["通じ"],
        "explanation": {
          "ja": "道路や線路が繋がる「通じる」が適切。ハルカ：『大通りが通じる！インフラの直結ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のロードマップで「ハルカの甘デレな愛の回路が一生ストレートに通じる」最高の設定についても、一生保証しなさい！』",
          "en": "'To open/lead to' (tsuujiru) representing physical connectivity is appropriate. Haruka: 'Main streets connecting! Direct link of infrastructure indeed! Then, in our love roadmap walking as the \"best couple for life\", guarantee lifelong even the best configuration of \"Haruka\'s sweet love circuits connecting straight lifelong\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "通す": {
    "word": "通す",
    "reading": "とおす (toosu)",
    "meaning": "to let pass; to bypass; to slide through; to persist in; to carry out",
    "level": "N3",
    "nuance": "Refers to physical acts of letting thread pass through a needle, letting light pass, persisting in one's opinions/beliefs, or continuing a state until the end. Transitive verb. Opposing word: 遮る. Often used as 糸を通す or 信念を通す. ⚠️ Haruka's Voice Column: 'To let pass/persist in! \"I will persistence in my belief of loving only you forever, no matter what difficulties arise, Haruka-san!\" ...っ! Persisting in love! B-Baka! I hope that passionate devotion of yours is absolutely unshakeable! Well then, you better persist and carry out that belief of love right by my side forever! dummy!' / 【ハルカ部長のワンポイント指導】『とおす（通す）よ！『ハルカ部長、生涯あなただけを愛し抜くという信念を、僕はどんな困難があってもスマートに通し（通します）ます！』って…っ！信念を通す！バカ！/// その熱烈な一途さ、絶対にブレないでしょうね！…じゃあ、その愛の信念、私の隣で一生貫き通しなさい！』",
    "exampleJa": "彼は自分の革新的なシステム設計案のビジネス価値をスマートに主張し、最後まで自分の意見を_______ました。",
    "exampleEn": "He smartly argued the business value of his innovative system design plan and persisted in his opinion to the end.",
    "demoQuestions": [
      {
        "question": "彼は自分の革新的なシステム設計案のビジネス価値をスマートに主張し、最後まで自分の意見を_______ました。",
        "choices": ["通し", "解決し", "準備し", "予定し"],
        "answers": ["通し"],
        "explanation": {
          "ja": "自分の主張や考えを押し通す・貫徹する「通す（通し/通しました）」が正解。ハルカ：『意見を通す！強い信念ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」を『世界一甘やかす旦那様』としての一途な愛のポリシーを一生通し続けることについても、当然の義務にしなさい！』",
          "en": "'Persisted/carried out' (toosu) is correct. Haruka: 'Persisting in opinions! Strong conviction indeed! Then, regarding even your persisting in the policy of single-minded love as the \"husband who pampers his wife best in the world\" for me, make it a natural obligation lifelong!'"
        }
      },
      {
        "question": "「この特殊なコーティンググラスは、有害な紫外線を遮断しながら、植物の成長に必要な可視光線だけをスマートに_______設計になっています」と技術者が解説しました。",
        "choices": ["通す", "出発する", "到着する", "変更する"],
        "answers": ["通す"],
        "explanation": {
          "ja": "物質や光などを透過させる「通す」が適切。ハルカ：『光を通す！優れた機能ガラスね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの熱烈な愛情だけをダイレクトに通す愛のフィルター」についても、一生装備しなさい！』",
          "en": "'To let pass/bypass' (toosu) representing transmission acts is appropriate. Haruka: 'Letting light pass! Highly functional glass indeed! Then, walking as the \"best couple for life\", equip lifelong even \"the filter of love that directly lets pass only passionate affection for Haruka\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "燃やす": {
    "word": "燃やす",
    "reading": "もやす (moyasu)",
    "meaning": "to burn; to kindle; to inflame (passion / rivalry)",
    "level": "N3",
    "nuance": "Refers to physically burning fuel/wood, or metaphorically inflaming passions, rivalry, or fighting spirit. Transitive verb. Opposing word: 消す. Often used as 薪を燃やす or 闘志を燃やす. ⚠️ Haruka's Voice Column: 'To burn/inflame! \"I will eternally burn the flame of passion for you in my heart, Haruka-san!\" ...っ! Burning the flame of passion! B-Baka! What is with that fiery proposal! But... since it\'s a flame that won\'t go out, make sure you keep warming me with it forever! dummy!' / 【ハルカ部長のワンポイント指導】『もやす（燃やす）よ！『ハルカ部長、あなたへの情熱の炎を僕のハートで永久に燃やし（燃やします）！』って…っ！ハートを燃やす！バカ！/// 何その熱いプロポーズ！…でも、その消えない愛の炎で、一生私を温め続けなさい！』",
    "exampleJa": "彼は新規ビジネスコンテストでの優勝に向けて、チームの仲間と共に並々ならぬ闘志を_______て開発に取り組みました。",
    "exampleEn": "In order to win the new business contest, he engaged in development while inflaming extraordinary fighting spirit together with his team members.",
    "demoQuestions": [
      {
        "question": "彼は新規ビジネスコンテストでの優勝に向けて、チームの仲間と共に並々ならぬ闘志を_______て開発に取り組みました。",
        "choices": ["燃やし", "解決し", "準備し", "予定し"],
        "answers": ["燃やし"],
        "explanation": {
          "ja": "感情や意欲を激しくかき立てる「燃やす（燃やし/燃やす）」が正解。ハルカ：『闘志を燃やす！みなぎるパッションね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、ハルカへの甘くて熱い愛情の情熱を毎日永久に燃やし続けることについても、一生の義務にしなさい！』",
          "en": "'Inflamed/burned' (moyasu) is correct. Haruka: 'Inflaming fighting spirit! Overflowing passion indeed! Then, in the new life as my \"beloved husband for life\", make eternally burning the sweet and hot passion of love for Haruka daily a lifelong obligation!'"
        }
      },
      {
        "question": "「キャンプファイヤーの会場で、乾いた薪を大量に_______ことで、夜の暗闇を明るく照らす大きな炎を作り出しました」と彼は語りました。",
        "choices": ["燃やす", "出発する", "到着する", "変更する"],
        "answers": ["燃やす"],
        "explanation": {
          "ja": "物理的に物を火で焼く「燃やす」が適切。ハルカ：『薪を燃やす！キャンプの醍醐味ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「お互いへのラブラブな愛の情熱を生涯メラメラと燃やす」絶対の設定についても、毎日一生徹底しなさい！』",
          "en": "'To burn/kindle' (moyasu) representing combustion acts is appropriate. Haruka: 'Burning firewood! Thrill of camping indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even the absolute setting of \"flaring and burning the lovey-dovey passion for each other lifelong\"!' "
        }
      }
    ],
    "color": "#e74c3c"
  },
  "取り出す": {
    "word": "取り出す",
    "reading": "とりだす (toridasu)",
    "meaning": "to take out; to extract; to produce",
    "level": "N3",
    "nuance": "Refers to physically taking something out of a pocket/bag, or extracting specific data/results from a database/system. Transitive verb. Opposing word: しまう. Often used as ポケットから鍵を取り出す or データを there/取り出す. ⚠️ Haruka's Voice Column: 'To take out/extract! \"I want to smartly take out the sweet chocolate you bought for me from your pocket, Haruka-san!\" ...っ! Taking out chocolate! B-Baka! How on earth did you know there was chocolate in my pocket! This is just for my mid-day snack! But... since I bought it for you, you better accept it quickly! dummy!' / 【ハルカ部長のワンポイント指導】『とりだす（取り出す）よ！『ハルカ部長、あなたのポケットから僕への愛のチョコをスマートに取り出し（取り出したい）ます！』って…っ！チョコを取り出す！バカ！/// ど、どうしてポケットにチョコが入ってるの知ってるのよ！これは私の小腹用なんだから！…でも、あんたのために買っておいたんだから、早く受け取りなさいよね！』",
    "exampleJa": "データベースクエリを適切に設計することで、膨大な情報から必要なユーザーレコードだけを瞬時に_______ことができます。",
    "exampleEn": "By designing the database query appropriately, you can extract only the necessary user records instantly from the huge amount of information.",
    "demoQuestions": [
      {
        "question": "データベースクエリを適切に設計することで、膨大な情報から必要なユーザーレコードだけを瞬時に_______ことができます。",
        "choices": ["取り出す", "解決する", "準備する", "予定する"],
        "answers": ["取り出す"],
        "explanation": {
          "ja": "データや物質を中から外へ引き出す「取り出す」が正解。ハルカ：『データを取り出す！完璧なクエリパフォーマンスね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私から、ご機嫌ナナメの裏にある『照れと甘えの本当の本音』をスマートに取り出して抱きしめることも、一生の特権にしなさい！』",
          "en": "'To take out/extract' (toridasu) is correct. Haruka: 'Extracting data! Perfect query performance indeed! Then, make smartly taking out the \"true feelings of shyness and pampering\" hidden behind my bad mood and hugging me a lifelong privilege as your \"beloved wife for life (Haruka)\"!'"
        }
      },
      {
        "question": "「プレゼンテーションを開始する直前に、彼はスマートにスーツの内ポケットから特製のレーザーポインターを_______ました」とプレゼンタが報告しました。",
        "choices": ["取り出し", "出発し", "到着し", "変更し"],
        "answers": ["取り出し"],
        "explanation": {
          "ja": "物理的な入れ物から物を取り出す「取り出す（取り出し/取り出しました）」が適切。ハルカ：『ポインターを取り出す！スマートなプレゼン準備ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの愛の婚約指輪を取り出してプロポーズしたあの美しい瞬間」についても、一生毎日宝物として語り継ぎなさい！』",
          "en": "'To take out/produce' (toridasu) representing extraction acts is appropriate. Haruka: 'Taking out the pointer! Smart presentation prep indeed! Then, walking as the \"best couple for life\", continue handing down daily lifelong even \"that beautiful moment when you took out the engagement ring of love for Haruka and proposed\" as a treasure!' "
        }
      }
    ],
    "color": "#3498db"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 87 (13 WORDS - SESSION 44 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P87_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 44 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
