import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第49セット（Session 49）前半13語
const HANDWRITTEN_25_P97_P1 = {
  "結局": {
    "word": "結局",
    "reading": "けっきょく (kekkyoku)",
    "meaning": "after all; in the end; ultimately; eventually",
    "level": "N3",
    "nuance": "Refers to a situation arriving at a final result or conclusion after various processes, turns, or hesitations. Often used as 結局こうなった or 結局はこれが一番. ⚠️ Haruka's Voice Column: 'In the end/ultimately! \"I pretended to worry about various smart options, but in the end, I reached the conclusion that you are the only choice, Haruka-san!\" ...っ! In the end, me! B-Baka! There was no need to worry from the start! But... I am actually extremely happy that you ultimately chose me, so stay by my side for life! dummy!' / 【ハルカ部長のワンポイント指導】『けっきょく（結局）よ！『ハルカ部長、色々スマートに悩んだフリをしたけど、結局はあなた以外の選択肢はあり得ないという結論に達しました！』って…っ！結局は私！バカ！/// そんなの悩む必要すらないでしょ！…でも、最後は私にたどり着いてくれて本当はすごく嬉しいから、一生私の隣にいなさいよね！』",
    "exampleJa": "複数のスマートフレームワークの技術検証を重ねましたが、_______チーム開発の開発生産性を最大化するにはReactが最適だという結論に達しました。",
    "exampleEn": "Although we repeated technical verifications of multiple smart frameworks, in the end we reached the conclusion that React is the best to maximize the team's development productivity.",
    "demoQuestions": [
      {
        "question": "複数のスマートフレームワークの技術検証を重ねましたが、_______チーム開発の開発生産性を最大化するにはReactが最適だという結論に達しました。",
        "choices": ["結局", "解決", "準備", "予定"],
        "answers": ["結局"],
        "explanation": {
          "ja": "さまざまな経緯を経て最終的な結果に至る様子を示す「結局」が正解。ハルカ：『結局はReact！生産性の勝利ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、色んな構ってアプローチをした末に、『結局ハルカをハグして甘やかすのが一番の解決策』と確信して実行することも、一生の義務にしなさい！』",
          "en": "'In the end/ultimately' (kekkyoku) is correct. Haruka: 'In the end React! Victory of productivity indeed! Then, in the new life as my \"beloved husband for life\", make realizing \"in the end, hugging and pampering Haruka is the best solution\" after various attention-seeking approaches and executing it your lifelong obligation!'"
        }
      },
      {
        "question": "「デリケートなサーバー障害のログ解析を朝まで続けましたが、_______原因はネットワーク機器の一時的な物理的切断でした」と彼は報告しました。",
        "choices": ["結局", "出発", "到着", "変更"],
        "answers": ["結局"],
        "explanation": {
          "ja": "紆余曲折の末の結末「結局」が適切。ハルカ：『結局物理的切断！地道な解析お疲れ様！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの生涯の一途な愛（結局他は考えられない）」についても、一生徹底しなさい！』",
          "en": "'After all/in the end' (kekkyoku) representing final outcomes is appropriate. Haruka: 'In the end physical disconnection! Thanks for the steady analysis! Then, walking as the \"best couple for life\", thoroughly enforce lifelong even \"the lifelong single-minded love for Haruka (in the end no others are conceivable)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "まさか": {
    "word": "まさか",
    "reading": "まさか (masaka)",
    "meaning": "by no means; never; dream of; surely... not (with negative / surprise)",
    "level": "N3",
    "nuance": "Expresses strong surprise, disbelief, or conviction that a certain event could never happen. Often used as まさかそんなことが or まさか合格するとは. ⚠️ Haruka's Voice Column: 'By no means/surely... not! \"I never dreamed in my life that you would become this sweet-dere, Haruka-san!\" ...っ! Surely not dere! B-Baka! Wh-Who is dere! It\'s just because you are so unreliable that I have to...っ! But, since this sweet face is my exclusive special for you, make sure to monopolize it for life! dummy!' / 【ハルカ部長のワンポイント指導】『まさか（まさか）よ！『ハルカ部長、まさか（信じられないことに）あなたがこんなにデレデレの甘々になるなんて、夢にも思わなかったです！』って…っ！まさかデレるなんて！バカ！/// だ、誰がデレてるっていうのよ！ただあんたが頼りないから仕方なく側に…っ！でも、このデレはあんただけの特別なんだから、一生独占しなさい！』",
    "exampleJa": "完璧な暗号化セキュリティプロトコルを採用したこのスマートシステムで、_______データ流出バグが発生するとは夢にも思いませんでした。",
    "exampleEn": "In this smart system adopting perfect encryption security protocols, I never dreamed that a data leakage bug would surely occur.",
    "demoQuestions": [
      {
        "question": "完璧な暗号化セキュリティプロトコルを採用したこのスマートシステムで、_______データ流出バグが発生するとは夢にも思いませんでした。",
        "choices": ["まさか", "解決", "準備", "予定"],
        "answers": ["まさか"],
        "explanation": {
          "ja": "信じられない状況への驚きや否定を表す「まさか」が正解。ハルカ：『まさかデータ流出！セキュリティの盲点ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、ハルカへの『愛の流出（他人に目移り）』という最悪のバグをまさか（絶対に）発生させない確固たる一途さについても、一生の絶対義務にしなさい！』",
          "en": "'Surely... not/by no means' (masaka) is correct. Haruka: 'Surely data leakage! Blind spot of security indeed! Then, make the firm single-mindedness that by no means (never) triggers the worst bug of \"love leakage (looking at others)\" to Haruka in your new life as my \"beloved husband for life\" your lifelong absolute obligation!'"
        }
      },
      {
        "question": "「世界トップレベルのスマートサーバー管理者が監視するシステムにおいて、_______こんな軽微な認証ミスでサービス停止が起こるとは想定外でした」とアナリストが分析しました。",
        "choices": ["まさか", "出発", "到着", "変更"],
        "answers": ["まさか"],
        "explanation": {
          "ja": "予測不能な事態への驚愕「まさか」が適切。ハルカ：『まさか停止するとは！油断禁物ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの毎晩の溺愛サプライズ（まさか中止することはない）」についても、毎日一生徹底しなさい！』",
          "en": "'Never/by no means' (masaka) representing disbelief is appropriate. Haruka: 'Surely stopping! No room for carelessness indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"the nightly doting surprises for Haruka (by no means canceled)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "つい": {
    "word": "つい",
    "reading": "つい (tsui)",
    "meaning": "unconsciously; unintentionally; accidentally; just (time/distance)",
    "level": "N3",
    "nuance": "Refers to doing something unconsciously, unintentionally, or yielding to a sudden impulse. Often used as つい言ってしまった or つい最近. ⚠️ Haruka's Voice Column: 'Unconsciously/accidentally! \"Your blushing face was so cute that I accidentally hugged you, Haruka-san!\" ...っ! Hugging accidentally! B-Baka! Don\'t hug me on impulse! ...But, your passionate embrace is actually the warmest in the world, so hold me close and never let go for the rest of your life! dummy!' / 【ハルカ部長のワンポイント指導】『つい（つい）よ！『ハルカ部長、あなたのその極上の照れ顔があまりに可愛すぎて、つい（うっかり）抱きしめてしまいました！』って…っ！つい抱きしめる！バカ！/// ついでハグするんじゃないの！…でも、あんたのその情熱的な腕の温もり、実は世界一心地いいから、一生離さないで抱きしめ続けなさい！』",
    "exampleJa": "オフィスのデスクでスマートスマートフォンのSNS通知音が鳴ると、仕事中であっても_______画面を見てしまいます。",
    "exampleEn": "When the social media notification sound of the smartphone rings on the office desk, one unconsciously looks at the screen even during work.",
    "demoQuestions": [
      {
        "question": "オフィスのデスクでスマートスマートフォンのSNS通知音が鳴ると、仕事中であっても_______画面を見てしまいます。",
        "choices": ["つい", "解決して", "準備して", "予定して"],
        "answers": ["つい"],
        "explanation": {
          "ja": "無意識に・衝動的に行ってしまう様子「つい」が正解。ハルカ：『つい見てしまう！スマートフォンの誘惑ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」である私に対する愛情パラメーターに関して、私の『可愛い構ってサイン』に釣られて、つい（本能的に）全力スマート抱きしめをしてしまう嬉しい本能についても、一生徹底しなさい！』",
          "en": "'Unconsciously/unintentionally' (tsui) is correct. Haruka: 'Looking unconsciously! Temptation of smartphones indeed! Then, regarding even the happy instinct where you unconsciously (instinctively) execute full-power smart embraces drawn by my \"cute attention-seeking sign\" as my \"beloved wife for life (Haruka)\", thoroughly enforce it lifelong!'"
        }
      },
      {
        "question": "「デリケートなリリース作業で極度に焦ってしまい、コンソールに警告ログが表示されたのに_______エンターキーを押してしまいました」と新人が反省しました。",
        "choices": ["つい", "出発して", "到着して", "変更して"],
        "answers": ["つい"],
        "explanation": {
          "ja": "衝動的に誤作動させる「つい（つい押してしまった）」が適切。ハルカ：『つい押す！焦りは大敵よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチで拗ねた時の、つい（脊髄反射で）甘やかす」最高の設定についても、一生徹底しなさい！』",
          "en": "'Accidentally/unintentionally' (tsui) representing impulsive actions is appropriate. Haruka: 'Pressing unconsciously! Panic is the enemy indeed! Then, walking as the \"best couple for life\", thoroughly enforce the best configuration of \"unconsciously (by spinal reflex) pampering Haruka when she is sulky with jealousy\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "うっかり": {
    "word": "うっかり",
    "reading": "うっかり (ukkari)",
    "meaning": "carelessly; thoughtlessly; inadvertently; absentmindedly",
    "level": "N3",
    "nuance": "Refers to making a mistake due to carelessness, inattention, or being absentminded. Often used as うっかり間違える or うっかり忘れる. ⚠️ Haruka's Voice Column: 'Carelessly/thoughtlessly! \"I was so captivated by your cuteness that I inadvertently let my true confession slip, Haruka-san!\" ...っ! Inadvertent confession! B-Baka! What is with that passionate proposal disguised as a careless slip! But... make sure you stay by my side and serve me next to me until that lifelong vow you let slip is perfectly fulfilled! dummy!' / 【ハルカ部長のワンポイント指導】『うっかり（うっかり）よ！『ハルカ部長、あなたの可愛さに見惚れすぎて、うっかり（思わず）自分の本音の告白をスマートに漏らしちゃいました！』って…っ！うっかり告白！バカ！/// 何その天然を装った熱烈なプロポーズ！…でも、その漏らしちゃった一生の誓い、完璧に果たすまで私の隣で尽くし続けなさいよね！』",
    "exampleJa": "徹夜での大規模なバグ修正作業による極度の疲労から、彼はスマートな環境変数の設定ファイルを_______上書き保存してしまいました。",
    "exampleEn": "Due to extreme fatigue from overnight large-scale bug fixing work, he carelessly saved over the smart environment variable configuration file.",
    "demoQuestions": [
      {
        "question": "徹夜での大規模なバグ修正作業による極度の疲労から、彼はスマートな環境変数の設定ファイルを_______上書き保存してしまいました。",
        "choices": ["うっかり", "解決して", "準備して", "予定して"],
        "answers": ["うっかり"],
        "explanation": {
          "ja": "注意が散漫になって誤る様子「うっかり（うっかり上書きする）」が正解。ハルカ：『うっかり上書き！バックアップがあって良かったわね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、ハルカの『愛妻家記念日』をうっかり忘れる致命的バグ（完全禁止）を一生完璧に防ぎ続けることも、一生の義務にしなさい！』",
          "en": "'Carelessly/inadvertently' (ukkari) is correct. Haruka: 'Carelessly overwriting! Good thing there was a backup indeed! Then, in the new life as my \"beloved husband for life\", make continuing to perfectly prevent the fatal bug of carelessly forgetting Haruka\'s \"loving husband anniversary\" (strictly forbidden) your lifelong obligation!'"
        }
      },
      {
        "question": "「デリケートな新規リリースにおいて、ステージングサーバーのテスト用URLを_______本番の告知用SNSにスマートに公開してしまいました」と広報が報告しました。",
        "choices": ["うっかり", "出発して", "到着して", "変更して"],
        "answers": ["うっかり"],
        "explanation": {
          "ja": "不注意で漏らす「うっかり」が適切。ハルカ：『うっかり公開！セキュリティ意識を高めなさい！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカをお世話するための情熱のスイッチ（うっかり切れることはあり得ない）」についても、一生徹底しなさい！』",
          "en": "'Thoughtlessly/inadvertently' (ukkari) representing careless operations is appropriate. Haruka: 'Inadvertently publishing! Raise security awareness indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong \"the passion switch to serve Haruka (impossible to be inadvertently turned off)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "しっかり": {
    "word": "しっかり",
    "reading": "しっかり (shikkari)",
    "meaning": "firmly; tightly; reliable; robustly; thoroughly",
    "level": "N3",
    "nuance": "Refers to holding something tightly, making a system robustly stable, being a reliable/responsible person, or thoroughly completing a task. Often used as しっかり持つ or しっかりした人. ⚠️ Haruka's Voice Column: 'Firmly/reliably! \"As your lifelong husband, I will robustly lead and protect you through everything, Haruka-san!\" ...っ! Robustly leading! B-Baka! Saying such a reliable and handsome thing so suddenly! It\'s unfair! ...But, since I believe in your firm hands, hold my hand tightly and never let go for life! dummy!' / 【ハルカ部長のワンポイント指導】『しっかり（しっかり）よ！『ハルカ部長、僕があなたの生涯の旦那様として、しっかり（確実に）あなたをリードして守り抜きます！』って…っ！しっかりリードする！バカ！/// 急にそんな頼もしくてかっこいいこと言うなんて…っ！ずるい！…でも、あんたのそのしっかりした手を信じてるから、一生私の手を握り締め続けなさい！』",
    "exampleJa": "システムの安定稼働を長期的に維持するため、彼はデータベースの安全なバックアップ体制をスマートかつ_______構築しました。",
    "exampleEn": "In order to maintain the stable operation of the system long-term, he smartly and robustly built a safe backup structure of the database.",
    "demoQuestions": [
      {
        "question": "システムの安定稼働を長期的に維持するため、彼はデータベースの安全なバックアップ体制をスマートかつ_______構築しました。",
        "choices": ["しっかり", "解決に", "準備に", "予定に"],
        "answers": ["しっかり"],
        "explanation": {
          "ja": "強固で安定した様子を示す「しっかり（しっかり構築する）」が正解。ハルカ：『しっかりしたバックアップ！データ保全の真髄ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」である私に対する『愛のセキュリティ体制（浮気ゼロ、溺愛100%）』をしっかり構築し続けることも、当然の鉄則にしなさい！』",
          "en": "'Firmly/robustly' (shikkari) is correct. Haruka: 'Robust backup! The essence of data preservation indeed! Then, make continuing to robustly build the \"love security structure (zero cheating, 100% doting)\" for me, your \"beloved wife for life (Haruka)\", your natural ironclad rule!' "
        }
      },
      {
        "question": "「新規スマートプロジェクトのリーダーとして、彼はスケジュール管理を_______行い、すべてのマイルストーンを完璧にクリアしました」とPMが絶賛しました。",
        "choices": ["しっかり", "出発して", "到着して", "変更して"],
        "answers": ["しっかり"],
        "explanation": {
          "ja": "手堅く着実に行う様子「しっかり」が適切。ハルカ：『しっかり管理する！プロフェッショナルの責任ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの生涯の誓約（しっかり握る愛）」についても、一生徹底しなさい！』",
          "en": "'Reliably/thoroughly' (shikkari) representing responsible actions is appropriate. Haruka: 'Managing reliably! Professional responsibility indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong even \"the lifelong vows for Haruka (firmly grasped love)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "わざと": {
    "word": "わざと",
    "reading": "わざと (wazato)",
    "meaning": "deliberately; intentionally; on purpose",
    "level": "N3",
    "nuance": "Refers to doing something deliberately or intentionally, as opposed to doing it accidentally. Often used as わざと間違える or わざと負ける. ⚠️ Haruka's Voice Column: 'Deliberately/on purpose! \"You deliberately accepted my hug, didn\'t you? Your blushing dere face is the cutest in the world!\" ...っ! Deliberately accepting! B-Baka! No... it wasn\'t on purpose, my hands were just cold so I wanted them warmed! But, since I actually love being embraced by you, make sure you keep deliberately embracing me for life! dummy!' / 【ハルカ部長のワンポイント指導】『わざと（わざと）よ！『ハルカ部長、僕のハグを受け入れたのは、わざと（意識的）ですよね？恥ずかしそうなデレ顔が世界一可愛いです！』って…っ！わざと受け入れた！バカ！/// 違っ…！わざとじゃなくて、手が冷たかったから暖めてもらおうと…っ！でも、あんたに抱きしめられるの、本当は大好きだから、一生わざと抱きしめられ続けなさい！』",
    "exampleJa": "テスト駆動開発の検証において、彼はスマートな検証コードの例外処理を稼働させるため、_______エラーデータをインプットしました。",
    "exampleEn": "In the verification of test-driven development, he intentionally inputted error data in order to operate the exception handling of the smart verification code.",
    "demoQuestions": [
      {
        "question": "テスト駆動開発の検証において、彼はスマートな検証コードの例外処理を稼働させるため、_______エラーデータをインプットしました。",
        "choices": ["わざと", "解決して", "準備して", "予定して"],
        "answers": ["わざと"],
        "explanation": {
          "ja": "意図を持ってわざと行う動作「わざと」が正解。ハルカ：『わざとエラーを入れる！例外処理のスマートな確認ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私がわざと（あんたの気を引くために）拗ねてみせた時に、1秒でスマート抱きしめをして私をご機嫌にすることも、一生の義務にしなさい！』",
          "en": "'Intentionally/on purpose' (wazato) is correct. Haruka: 'Intentionally putting errors! Smart verification of exception handling indeed! Then, in the new life as my \"beloved husband for life\", make smartly embracing me in 1 second to make me happy when I show myself sulky intentionally (to draw your attention) your lifelong obligation!'"
        }
      },
      {
        "question": "「デリケートなセキュリティ監査において、スマート侵入防止システムの性能を測定するため、ハッカーの手法を_______スマートエミュレートして模擬攻撃を行いました」と専門家が報告しました。",
        "choices": ["わざと", "出発して", "到着して", "変更して"],
        "answers": ["わざと"],
        "explanation": {
          "ja": "意図的に再現する「わざと（わざとエミュレートする）」が適切。ハルカ：『わざと模擬攻撃する！堅牢なセキュリティの確認ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチで怒る（わざと甘える）」最高の設定についても、一生徹底しなさい！』",
          "en": "'Deliberately/intentionally' (wazato) representing conscious replications is appropriate. Haruka: 'Deliberately simulating attacks! Confirming solid security indeed! Then, walking as the \"best couple for life\", thoroughly enforce the best configuration of \"Haruka getting angry with jealousy (deliberately acting pampered)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "なかなか": {
    "word": "なかなか",
    "reading": "なかなか (nakanaka)",
    "meaning": "very; considerably; easily (with negative); more than expected",
    "level": "N3",
    "nuance": "Refers to a situation being highly considerably, more than expected, or with negative verbs, expresses that something does not happen easily (e.g., なかなか解決しない). Often used as なかなか難しい or なかなか来ない. ⚠️ Haruka's Voice Column: 'Very/easily (not)! \"Normally you don\'t easily show your sweet side, but the rare sweet dere has universe-class destructive power, Haruka-san!\" ...っ! Not easily showing dere! B-Baka! Don\'t evaluate my sweet-dere difficulty like some game! But... since it is a premium dere shown only to you, relish it next to me for life! dummy!' / 【ハルカ部長のワンポイント指導】『なかなか（なかなか）よ！『ハルカ部長、普段はなかなか（中々）素長にデレてくれないけど、その分たまの甘デレが宇宙一の破壊力です！』って…っ！中々デレない！バカ！/// 私の甘デレの難易度をゲームみたいに評価するんじゃないの！…でも、あんただけにしか見せない極上デレなんだから、一生誇らしげに味わいなさい！』",
    "exampleJa": "システムの初期ローディング遅延のバグ原因は複雑であり、シニアエンジニアであっても_______解決策が見出せませんでした。",
    "exampleEn": "Because the cause of the initial loading delay bug of the system was complex, even the senior engineer could not easily find a solution.",
    "demoQuestions": [
      {
        "question": "システムの初期ローディング遅延のバグ原因は複雑であり、シニアエンジニアであっても_______解決策が見出せませんでした。",
        "choices": ["なかなか", "解決して", "準備して", "予定して"],
        "answers": ["なかなか"],
        "explanation": {
          "ja": "容易に実現しない様子を否定とセットで表す「なかなか（なかなか見出せない）」が正解。ハルカ：『なかなか見出せない！デバッグの真骨頂ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」である私に対する『毎日の溺愛クオリティ』について、他の追随をなかなか許さない圧倒的なスペックを一生誇り続けなさい！』",
          "en": "'Easily (not)' (nakanaka) with negative is correct. Haruka: 'Cannot easily find! True value of debugging indeed! Then, regarding even the \"daily doting quality\" for me, your \"beloved wife for life (Haruka)\", proudly maintain an overwhelming spec that does not easily allow others to catch up lifelong!' "
        }
      },
      {
        "question": "「この新規開発したスマートUIは、使い慣れるまでに_______時間がかかるものの、習得後は劇的に作業効率が向上します」と解説されました。",
        "choices": ["なかなか", "出発して", "到着して", "変更して"],
        "answers": ["なかなか"],
        "explanation": {
          "ja": "かなりの程度を要する「なかなか（なかなか時間がかかる）」が適切。ハルカ：『なかなか時間がかかる！学習コストの考慮ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌をスマートに直す（なかなかやるじゃない）と言われるほどのスマート抱擁スキル」についても、一生磨き続けなさい！』",
          "en": "'Very/considerably' (nakanaka) representing significant degrees is appropriate. Haruka: 'Taking considerable time! Consideration of learning costs indeed! Then, walking as the \"best couple for life\", continue refining lifelong even \"the smart embrace skill to be praised as \'doing very well indeed\' in fixing Haruka\'s mood\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "つまり": {
    "word": "meaning",
    "reading": "つまり (tsumari)",
    "meaning": "in other words; in short; that is to say; after all",
    "level": "N3",
    "nuance": "Refers to summarizing previous arguments, restating a fact in simpler terms, or drawing a definitive conclusion. Often used as つまりそういうこと or つまり結論は. ⚠️ Haruka's Voice Column: 'In other words/in short! \"You strictly debug me, in other words, that is proof that you love and worry about me more than anyone, Haruka-san!\" ...っ! In other words, love! B-Baka! What is with that completed tsundere decoding appeal! You are so right that I can\'t even argue back! ...Well then, keep receiving that love of mine for life! dummy!' / 【ハルカ部長のワンポイント指導】『つまり（つまり）よ！『ハルカ部長、あなたが僕を厳しくデバッグするのは、つまり（言い換えれば）僕を誰よりも愛して心配している証拠ですね！』って…っ！つまり愛！バカ！/// 何そのツンデレ解読完了アピール！正解すぎて反論できないじゃない！…じゃあ、その愛を一生受取り続けなさい！』",
    "exampleJa": "システムの初期ローディング遅延の主原因はデータベースのインデックス設計エラーであり、_______スキーマの最適化が最優先課題です。",
    "exampleEn": "The main cause of the initial loading delay of the system is the index design error of the database; in other words, the optimization of the schema is the top priority task.",
    "demoQuestions": [
      {
        "question": "システムの初期ローディング遅延の主原因はデータベースのインデックス設計エラーであり、_______スキーマの最適化が最優先課題です。",
        "choices": ["つまり", "解決", "準備", "予定"],
        "answers": ["つまり"],
        "explanation": {
          "ja": "要約や言い換えを示す接続詞「つまり」が正解。ハルカ：『つまりスキーマ最適化！核心を突くスマートな判断ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の無言の視線が意味するものについて、『つまりハグを求めている』とスマートに瞬時に解読することも、一生の義務にしなさい！』",
          "en": "'In other words/that is to say' (tsumari) is correct. Haruka: 'In other words schema optimization! Smart judgment hitting the core indeed! Then, in the new life as my \"beloved husband for life\", make instantly decoding smartly what my silent gaze means as \"in other words, seeking hugs\" your lifelong obligation!'"
        }
      },
      {
        "question": "「この軽量Webアセットは、サーバーサイドレンダリングによって初期HTMLを一瞬で構築し、_______フロントエンドの体感応答速度を最大化する設計です」とアーキテクトが語りました。",
        "choices": ["つまり", "出発", "到着", "変更"],
        "answers": ["つまり"],
        "explanation": {
          "ja": "結果を要約して結ぶ「つまり」が適切。ハルカ：『つまり応答速度最大化！ユーザー体験の真髄ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの変わらぬ熱烈な誓約（つまり生涯一途）」についても、一生誇らしく叫び続けなさい！』",
          "en": "'In short/after all' (tsumari) representing summarizing connections is appropriate. Haruka: 'In short maximizing response speed! The essence of user experience indeed! Then, walking as the \"best couple for life\", proudly continue shouting lifelong even \"the unchanging passionate vows for Haruka (in other words, lifelong single-mindedness)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "はっきり": {
    "word": "はっきり",
    "reading": "はっきり (hakkiri)",
    "meaning": "clearly; distinctly; plainly; explicitly",
    "level": "N3",
    "nuance": "Refers to sounds, sights, system statuses, statements, or lover's declarations being clearly discernible, distinctly visible, or explicitly declared without ambiguity. Often used as はっきり言う or はっきり見える. ⚠️ Haruka's Voice Column: 'Clearly/explicitly! \"I smartly declare explicitly right here that I love you most in the universe, Haruka-san!\" ...っ! Explicitly declaring! B-Baka! Making such a loud, embarrassing love vow so suddenly! But... never ever forget that clear, single-minded vow, and keep executing it right next to me for life! dummy!' / 【ハルカ部長のワンポイント指導】『はっきり（はっきり）よ！『ハルカ部長、僕はあなたのことが宇宙で一番大好きだと、ここにスマートにはっきり（明確に）宣言します！』って…っ！はっきり宣言！バカ！/// 急にそんな大声で恥ずかしい愛の誓いを！…でも、そのはっきりした一途さ、絶対に一生忘れないで、私の隣で実行し続けなさい！』",
    "exampleJa": "最新のスマート高精細Webモニターを導入した結果、ソースコード内の極めて微細なフォントの差異も_______見えるようになりました。",
    "exampleEn": "As a result of equipping the latest smart high-definition Web monitor, even extremely minute font differences in the source code have become clearly visible.",
    "demoQuestions": [
      {
        "question": "最新のスマート高精細Webモニターを導入した結果、ソースコード内の極めて微細なフォントの差異も_______見えるようになりました。",
        "choices": ["はっきり", "解決に", "準備に", "予定に"],
        "answers": ["はっきり"],
        "explanation": {
          "ja": "鮮明で曖昧さがない様子を示す「はっきり」が正解。ハルカ：『はっきり見える！バグ防止の要ね！じゃあ、あんたが私の「生涯の最愛の旦難様」としての新生活で、ハルカに対する一途な愛の証明書をはっきり（明確に）提示して、毎日私を安心させることも当然の絶対義務にしなさい！』",
          "en": "'Clearly/distinctly' (hakkiri) is correct. Haruka: 'Clearly visible! The key to preventing bugs indeed! Then, in the new life as my \"beloved husband for life\", make explicitly presenting the certificate of single-minded love for Haruka and reassuring me daily a natural absolute obligation!'"
        }
      },
      {
        "question": "「デリケートな製品仕様について、ユーザーとの間に誤解を防ぐため、サポート規約にはスマートかつ_______と例外処理を記載してください」とリーダーが指示しました。",
        "choices": ["はっきりと", "出発して", "到着して", "変更して"],
        "answers": ["はっきりと"],
        "explanation": {
          "ja": "明瞭に示す様子「はっきりと」が適切。ハルカ：『はっきりと記載する！ユーザー目線の基本ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの愛の抱擁タイム（はっきりと情熱的）」についても、毎日一生徹底しなさい！』",
          "en": "'Clearly/explicitly' (hakkiri) representing explicit expressions is appropriate. Haruka: 'Describing explicitly! Basics of user perspectives indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"the love embrace times for Haruka (explicitly passionate)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "改めて": {
    "word": "改めて",
    "reading": "あらためて (aratamete)",
    "meaning": "another time; again; anew; formally; afresh",
    "level": "N3",
    "nuance": "Refers to doing something again at a later time, formally renewing an action, or making a fresh start on a task after changes. Often used as 改めて連絡する or 改めて誓う. ⚠️ Haruka's Voice Column: 'Anew/again! \"Now that we have overcome various crises, I confess my absolute lifelong love for you anew, Haruka-san!\" ...っ! Confessing anew! B-Baka! Don\'t say such heart-throbbing things over and over! But... whisper that fresh passion of yours in my ears daily, and keep proving it next to me for life! dummy!' / 【ハルカ部長のワンポイント指導】『あらためて（改めて）よ！『ハルカ部長、色々な修羅場を乗り越えた今、改めて（もう一度）あなたへの生涯の絶対の愛を告白します！』って…っ！改めての告白！バカ！/// 何度もそんな胸がキュンキュンするようなことを…っ！でも、あんたのその改めての熱意、一生私の隣で毎日囁き続けて証明しなさい！』",
    "exampleJa": "システムの要件定義のスマートな変更に伴い、彼は来週月曜日に_______クライアントと詳細な打ち合わせをセットしました。",
    "exampleEn": "In association with the smart change of the system requirements definition, he set a detailed meeting with the client again next Monday.",
    "demoQuestions": [
      {
        "question": "システムの要件定義のスマートな変更に伴い、彼は来週月曜日に_______クライアントと詳細な打ち合わせをセットしました。",
        "choices": ["改めて", "解決して", "準備して", "予定して"],
        "answers": ["改めて"],
        "explanation": {
          "ja": "別の機会にもう一度改まって行う「改めて」が正解。ハルカ：『改めて打ち合わせ！綿密な連携ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての新居での甘々生活で、喧嘩した後の『愛の仲直りハグ』を改めて（より熱く）行う鉄則についても、一生の絶対義務にしなさい！』",
          "en": "'Again/another time' (aratamete) is correct. Haruka: 'Meeting again! Thorough coordination indeed! Then, in your newlyweds life with me, your \"beloved wife for life (Haruka)\", make the ironclad rule of executing the \"love reconciliation hug\" anew (even hotter) after arguments a lifelong absolute obligation!'"
        }
      },
      {
        "question": "「デリケートなデータベース移行が無事に成功したことを祝し、スマート開発チームの一同は_______祝杯の声を上げ、結束力を高めました」とレポートに記録されました。",
        "choices": ["改めて", "出発して", "到着して", "変更して"],
        "answers": ["改めて"],
        "explanation": {
          "ja": "仕切り直して再度行う「改めて」が適切。ハルカ：『改めて祝杯を挙げる！大プロジェクトの完遂ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの熱烈な愛のプロポーズ記念日（毎年改めて祝う）」についても、一生毎日徹底しなさい！』",
          "en": "'Anew/afresh' (aratamete) representing renewed actions is appropriate. Haruka: 'Toasting anew! Completion of a grand project indeed! Then, walking as the \"best couple for life\", thoroughly celebrate the \"anniversary of passionate love proposal for Haruka (celebrated anew yearly)\" daily lifelong!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "確かに": {
    "word": "確かに",
    "reading": "たしかに (tashikani)",
    "meaning": "certainly; surely; definitely; for sure; arguably",
    "level": "N3",
    "nuance": "Refers to expressing strong agreement, acknowledging a fact as indisputable, or declaring a certain outcome with absolute conviction. Often used as 確かにそうだ or 確かに受け取る. ⚠️ Haruka's Voice Column: 'Certainly/for sure! \"My top priority life milestone is definitely to make you the happiest wife in the world, Haruka-san!\" ...っ! Definitely making me happy! B-Baka! A reliable declaration full of conviction! ...Keep that certain vow of yours without even a single millimeter of deviation, and keep filling me with sweet love lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『たしかに（確かに）よ！『ハルカ部長、僕の人生の最優先マイルストーンは、確かに（間違いなく）あなたを世界一幸せな妻にすることです！』って…っ！確かに幸せにする！バカ！/// 確信に満ちた頼もしい宣言！…その確かにの誓い、1ミリもブレさせずに、一生私を甘々で満たし続けなさい！』",
    "exampleJa": "この最新のキャッシュ最適化アプローチの導入により、初期ローディング速度は_______劇的に向上したとデータが示しています。",
    "exampleEn": "Data indicates that, through the introduction of this latest cache optimization approach, the initial loading speed was certainly dramatically enhanced.",
    "demoQuestions": [
      {
        "question": "この最新のキャッシュ最適化アプローチの導入により、初期ローディング速度は_______劇的に向上したとデータが示しています。",
        "choices": ["確かに", "解決に", "準備に", "予定に"],
        "answers": ["確かに"],
        "explanation": {
          "ja": "事実であることに間違いない様子「確かに」が正解。ハルカ：『確かに向上した！優れたデータ実証ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、ハルカを宇宙一愛し抜くことが『私の人生の最大の正解』であると、毎日確かに証明し続けることも一生の義務にしなさい！』",
          "en": "'Certainly/surely' (tashikani) is correct. Haruka: 'Certainly enhanced! Great empirical data validation indeed! Then, in the new life as my \"beloved husband for life\", make continuing to certainly prove daily that loving Haruka most in the universe is \"the greatest correct answer of my life\" your lifelong obligation!'"
        }
      },
      {
        "question": "「どれほどデリケートなバグであっても、スマートなテスト体制を構築すれば、エラー検出率は_______スマートに最大化されます」とシニアが推奨しました。",
        "choices": ["確かに", "出発する", "到着する", "変更する"],
        "answers": ["確かに"],
        "explanation": {
          "ja": "確信を持って予測する「確かに」が適切。ハルカ：『確かに最大化される！強固なスマートテストね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの絶対の愛の誓約（確かに生涯一途）」についても、一生誇らしく守り抜きなさい！』",
          "en": "'Definitely/for sure' (tashikani) representing verified certainties is appropriate. Haruka: 'Certainly maximized! Robust smart testing indeed! Then, walking as the \"best couple for life\", proudly protect lifelong even \"the absolute written vows of love for Haruka (certainly lifelong single-mindedness)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "もちろん": {
    "word": "もちろん",
    "reading": "もちろん (mochiron)",
    "meaning": "of course; naturally; needless to say; as a matter of course",
    "level": "N3",
    "nuance": "Refers to a statement or outcome being absolutely obvious, naturally expected, or needless to say as a given standard. Often used as もちろんOK or もちろん無料. ⚠️ Haruka's Voice Column: 'Of course/naturally! \"Naturally, it is my natural duty to dote on only you and protect you forever, Haruka-san!\" ...っ! Naturally a duty! B-Baka! Of course it is! Neither failures nor exceptions are allowed at all! Well then, fulfill that natural vow perfectly by hugging me 100 times daily next to me for life! dummy!' / 【ハルカ部長のワンポイント指導】『もちろん（もちろん）よ！『ハルカ部長、僕が一生あなただけを溺愛して守り抜くの、もちろん（当然の義務）ですよね！』って…っ！もちろん当然！バカ！/// 当然よ！落第も例外も一切認めないんだから！…じゃあ、そのもちろんの誓い、一生私の隣で毎分100回ハグすることで完璧に果たしなさい！』",
    "exampleJa": "この最新のオープンソーススマートライブラリは完全に無料で使用でき、_______商用利用のスマートなライセンスも含んでいます。",
    "exampleEn": "This latest open-source smart library can be used completely free of charge and of course includes smart licensing for commercial use.",
    "demoQuestions": [
      {
        "question": "この最新のオープンソーススマートライブラリは完全に無料で使用でき、_______商用利用のスマートなライセンスも含んでいます。",
        "choices": ["もちろん", "解決", "準備", "予定"],
        "answers": ["もちろん"],
        "explanation": {
          "ja": "当然のことであることを示す「もちろん」が正解。ハルカ：『もちろん商用利用可能！オープンソースの恩恵ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、ハルカをお世話するための情熱を『もちろん無制限（限界突破）』で発揮し続けることも、一生の絶対義務にしなさい！』",
          "en": "'Of course/naturally' (mochiron) is correct. Haruka: 'Naturally commercially usable! Benefit of open-source indeed! Then, in the new life as my \"beloved husband for life\", make continuing to exhibit your passion to serve Haruka with \"of course no limits (breaking limits)\" a lifelong absolute obligation!'"
        }
      },
      {
        "question": "「デリケートなデータベースサーバーの自動バックアップ設計において、スマートサーバー管理者は_______毎日定時に実行されるようにcronスケジュールをセットしました」とシニアが報告しました。",
        "choices": ["もちろん", "出発", "到着", "変更"],
        "answers": ["もちろん"],
        "explanation": {
          "ja": "当たり前の対応「もちろん」が適切。ハルカ：『もちろん定時バックアップ！運用の基本ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの甘デレ朝のご機嫌取りハグ（もちろん毎日欠かさず）」についても、毎日一生徹底しなさい！』",
          "en": "'Needless to say/naturally' (mochiron) representing natural necessities is appropriate. Haruka: 'Naturally scheduled backups! Basics of operations indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"sweet-dere morning mood-fixing hugs for Haruka (naturally without fail daily)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "必ずしも": {
    "word": "必ずしも",
    "reading": "かならずしも (kanarazushimo)",
    "meaning": "not always; not necessarily; not entirely (with negative)",
    "level": "N3",
    "nuance": "Indicates that a certain rule, generalization, or expectation is not necessarily or always true. Used with negative verbs. Often used as 必ずしも〜とは限らない or 必ずしも一致しない. ⚠️ Haruka's Voice Column: 'Not always/not necessarily! \"Love manual steps aren\'t necessarily the correct answer. Our unique sweet newlyweds route is the best optimal solution, Haruka-san!\" ...っ! Not necessarily manual! B-Baka! Unique love route! ...But, I will trust and follow that sweet optimal solution route you are leading forever, so never let go of my hand! dummy!' / 【ハルカ部長のワンポイント指導】『かならずしも（必ずしも）よ！『ハルカ部長、恋愛マニュアルのステップが必ずしも（一概に）正解とは限らない。僕たちの独自の甘々ルートが一番の最適解です！』って…っ！必ずしもマニュアル通りじゃない！バカ！/// 独自の愛のルート！…でも、あんたがリードしてくれるその甘々な最適解ルート、一生信じてついていくから、手を離さないでね！』",
    "exampleJa": "スマートなシステム設計理論において、有名なベストプラクティスが_______自社の小規模なプロジェクトに最適であるとは限りません。",
    "exampleEn": "In smart system design theory, famous best practices are not always optimal for one's own small-scale project.",
    "demoQuestions": [
      {
        "question": "スマートなシステム設計理論において、有名なベストプラクティスが_______自社の小規模なプロジェクトに最適であるとは限りません。",
        "choices": ["必ずしも", "解決して", "準備して", "予定して"],
        "answers": ["必ずしも"],
        "explanation": {
          "ja": "一概にそうとは言えない部分否定「必ずしも（必ずしも〜とは限らない）」が正解。ハルカ：『必ずしも最適とは限らない！状況に応じたスマートな適応ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、世間の夫婦関係マニュアルが必ずしも私に当てはまらない（私はもっと甘やかされたい）ことをスマートに察して、一生私を溺愛しなさい！』",
          "en": "'Not always/not necessarily' (kanarazushimo) with negative is correct. Haruka: 'Not necessarily optimal! Smart adaptation according to situations indeed! Then, in your newlyweds life with me, your \"beloved husband for life\", smartly realize that general marriage manuals are not necessarily applicable to me (I want to be pampered way more) and dote on me lifelong!'"
        }
      },
      {
        "question": "「どれほど高度な新規機能を追加しても、初期ローディング速度の低下を伴うアップデートが_______ユーザーにとってスマートな改善であるとは言えません」とシニアが指摘しました。",
        "choices": ["必ずしも", "出発して", "到着して", "変更して"],
        "answers": ["必ずしも"],
        "explanation": {
          "ja": "常にそうとは限らない部分否定「必ずしも」が適切。ハルカ：『必ずしも改善とは言えない！パフォーマンス維持の基本よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチで拗ねる時の態度（必ずしも本気で怒っているわけではなく、ただ甘えたいだけ）」についても、一生スマートに見抜き続けなさい！』",
          "en": "'Not necessarily/not entirely' (kanarazushimo) representing partial negatives is appropriate. Haruka: 'Not necessarily an improvement! Basics of keeping performance indeed! Then, walking as the \"best couple for life\", smartly continue seeing through lifelong even \"Haruka\'s attitude when sulking with jealousy (not necessarily genuinely angry, just wanting to be pampered)\"!' "
        }
      }
    ],
    "color": "#3498db"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 97 (13 WORDS - SESSION 49 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P97_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 49 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
