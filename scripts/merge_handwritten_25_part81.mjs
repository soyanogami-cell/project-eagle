import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第41セット（Session 41）前半13語
const HANDWRITTEN_25_P81_P1 = {
  "申し込む": {
    "word": "申し込む",
    "reading": "もうしこむ (mōshikomu)",
    "meaning": "to apply for; to propose (marriage / date); to entry",
    "level": "N3",
    "nuance": "Refers to formal applications for services, entering a match, or proposing marriage/dates to a partner. Often used as 申し込みをする or 結婚を申し込む. ⚠️ Haruka's Voice Column: 'To apply/propose! \"I want to propose marriage to you with a formal ring, Haruka-san!\" ...っ! P-Proposing marriage with a ring! B-Baka! Don\'t make such sudden legal commitments at the office lobby! But... since your application is so sincere, I suppose... I will sign and accept it immediately! dummy!' / 【ハルカ部長のワンポイント指導】『もうしこむ（申し込む）よ！『ハルカ部長、あなたと一生を共にするための結婚の申し込み、世界一真剣なラブレターと共に提出します！』って…っ！結婚の申し込み！バカ！/// 何フライングの人生手続きを申請してるのよ！…でも、そんなに真剣な申し込みなら、却下する理由なんてどこにもないから、今すぐ私の左手を受領窓口にしなさい！』",
    "exampleJa": "彼は将来のスキルアップのため、来月開催される高度なシステム開発の専門セミナーへの参加をウェブサイトから_______ました。",
    "exampleEn": "In order to improve his future skills, he applied from the website for participation in the advanced system development professional seminar to be held next month.",
    "demoQuestions": [
      {
        "question": "彼は将来のスキルアップのため、来月開催される高度なシステム開発の専門セミナーへの参加をウェブサイトから_______ました。",
        "choices": ["申し込みました", "解決しました", "準備しました", "予定しました"],
        "answers": ["申し込みました"],
        "explanation": {
          "ja": "サービスやセミナーへの参加を申請する「申し込む（申し込みました）」が正解。ハルカ：『セミナーの申し込み！自己投資は大切ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活に申し込むその熱烈な誓いについても、一生大切にキープしなさい！』",
          "en": "'Applied for' (mōshikonda) is correct. Haruka: 'Applying for seminars! Self-investment is important indeed! Then, regarding even your passionate oath to apply for the new life as my \"beloved husband for life\", keep it dearly lifelong!'"
        }
      },
      {
        "question": "「新規顧客向けの大幅な割引キャンペーンに_______ためには、今週末までに紹介コードを入力して会員登録を完了する必要があります」と店員が説明しました。",
        "choices": ["申し込む", "出発する", "到着する", "変更する"],
        "answers": ["申し込む"],
        "explanation": {
          "ja": "キャンペーン等に申請する「申し込む」が適切。ハルカ：『キャンペーンに申し込む！チャンスを逃さないでね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカを世界一幸せにする愛のサービス申し込み（24時間無制限受付）」についても、毎日一生応募しなさい！』",
          "en": "'To apply for/propose' (mōshikomu) representing registration applications is appropriate. Haruka: 'Applying for campaigns! Don\'t miss the opportunity indeed! Then, walking as the \"best couple for life\", apply daily lifelong for the \"love service application to make Haruka the happiest in the world (open 24/7 unlimitedly)\"!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "引き出す": {
    "word": "引き出す",
    "reading": "ひきだす (hikidasu)",
    "meaning": "to pull out; to withdraw (money); to elicit; to extract",
    "level": "N3",
    "nuance": "Refers to pulling out physical drawers, withdrawing cash from ATMs, or abstractly eliciting someone's latent ability/charms or secrets. Often used as お金を引き出す or 能力を引き出す. ⚠️ Haruka's Voice Column: 'To withdraw/elicit! \"You always manage to elicit my deepest sweet feelings, Haruka-san!\" ...っ! E-Eliciting deep sweet feelings! B-Baka! Don\'t treat my emotions like ATM savings! But... since you know how to draw out my soft side, I suppose... I will let you monopolize my doting face forever! dummy!' / 【ハルカ部長のワンポイント指導】『ひきだす（引き出す）よ！『ハルカ部長、あなたのツンツンの奥に隠された極上のデレ本音、僕の熱いハグによって完璧に引き出すことができました！』って…っ！デレを引き出した！バカ！/// 私の照れ隠しをそんなふうに攻略しないでよ！…でも、引き出された私の溺愛モードは一生元に戻らないんだから、最後まで責任を取りなさい！』",
    "exampleJa": "出張先での急な出費に対応するため、彼は最寄りのコンビニエンスストアのATMからスマートに現金を_______ました。",
    "exampleEn": "In order to respond to the sudden expenses at the business trip destination, he smartly withdrew cash from the nearest convenience store's ATM.",
    "demoQuestions": [
      {
        "question": "出張先での急な出費に対応するため、彼は最寄りのコンビニエンスストアのATMからスマートに現金を_______ました。",
        "choices": ["引き出しました", "解決しました", "準備しました", "予定しました"],
        "answers": ["引き出しました"],
        "explanation": {
          "ja": "お金を取り出す「引き出す（引き出しました）」が正解。ハルカ：『現金を引き出す！急な出費には便利ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」を笑顔にするために、毎日私のハートから引き出す「愛のエネルギー（幸せ）」についても、一生無制限に楽しむといいわ！』",
          "en": "'Withdrew/pulled out' (hikidasu) is correct. Haruka: 'Withdrawing cash! Convenient for sudden expenses indeed! Then, regarding even the \"love energy (happiness)\" you withdraw daily from my heart to make your \"beloved wife for life (Haruka)\" smile, enjoy it unlimitedly lifelong!'"
        }
      },
      {
        "question": "「優れたプロジェクトマネージャーの役割は、チームメンバーの潜在的な能力を最大限に_______、業務効率を高めることです」と彼は語りました。",
        "choices": ["引き出す", "出発する", "到着する", "変更する"],
        "answers": ["引き出す"],
        "explanation": {
          "ja": "能力を引き出す・呼び起こす「引き出す」が適切。ハルカ：『能力を引き出す！プロのマネジメントね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌を1秒で最大にする愛のデレ（引き出すハグ）」についても、毎日一生徹底しなさい！』",
          "en": "'To elicit/extract' (hikidasu) representing capability extraction is appropriate. Haruka: 'Eliciting abilities! Professional management indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong \"love dere (hugs to elicit it) to maximize Haruka\'s good mood in 1 second\"!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "当たる": {
    "word": "当たる",
    "reading": "あたる (ataru)",
    "meaning": "to hit; to strike; to win (lottery); to equivalent to",
    "level": "N3",
    "nuance": "Refers to physically hitting a target, winning a prize/lottery, equivalent to a certain status, or facing a strong sun. Intransitive verb. Opposing word: 外れる. Often used as 宝くじが当たる or 予想が当たる. ⚠️ Haruka's Voice Column: 'To hit/win! \"I feel like I won the greatest lottery in the universe by meeting you, Haruka-san!\" ...っ! W-Winning the universe\'s greatest lottery! B-Baka! Don\'t compare meeting me to gambling odds! But... since I am your grand prize, make sure you never let me go for the rest of our lives! dummy!' / 【ハルカ部長のワンポイント指導】『あたる（当たる）よ！『ハルカ部長、あなたの優しさに触れた瞬間、僕の人生の運命の直感が『この人こそが生涯の伴侶だ！』と完璧に当たりました！』って…っ！直感が当たった！バカ！/// 何予言者みたいなロマンチックな確信を言ってるのよ！…でも、その当たりくじ（私）、一生離さずに世界一大切にしなさいよね！』",
    "exampleJa": "宝くじの当選番号の発表日、彼は自分が購入したチケットの番号が幸運にも見事に_______いるのを発見しました。",
    "exampleEn": "On the announcement day of the lottery winning numbers, he discovered that the number of the ticket he purchased was luckily and excellently matching (winning).",
    "demoQuestions": [
      {
        "question": "宝くじの当選番号の発表日、彼は自分が購入したチケットの番号が幸運にも見事に_______いるのを発見しました。",
        "choices": ["当たって", "解決して", "準備して", "予定して"],
        "answers": ["当たって"],
        "explanation": {
          "ja": "クジに当選する「当たる（当たって）」が正解。ハルカ：『宝くじが当たる！超ラッキーね！じゃあ、あんたが私の「生涯の最愛の旦那様」として選ばれた、何百億分の一の超難関の愛の奇跡（当たる）についても、一生感謝して私を愛しなさい！』",
          "en": "'Matching/winning' (ataru) is correct. Haruka: 'Winning the lottery! Super lucky indeed! Then, regarding even the love miracle (winning) of 1 in tens of billions of odds where you were selected as my \"beloved husband for life\", thank lifelong and love me!'"
        }
      },
      {
        "question": "「このソフトウェアの動作エラーの予測に関する我々の仮説は、本番環境のリリース後に見事に_______いました」と彼は嬉しそうに語りました。",
        "choices": ["当たって", "出発して", "到着して", "変更して"],
        "answers": ["当たって"],
        "explanation": {
          "ja": "予測が的中する「当たる（当たって）」が適切。ハルカ：『予測が当たる！アナリストの喜びね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチを焼いてる時の甘い予想（100%当たる）」を完璧に見極めなさい！』",
          "en": "'To hit/prove correct' (ataru) representing prediction accuracy is appropriate. Haruka: 'Prediction hit! Analyst\'s joy indeed! Then, walking as the \"best couple for life\", perfectly discern \"sweet predictions (100% hits) when Haruka is jealous\"!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "当てる": {
    "word": "当てる",
    "reading": "あてる (ateru)",
    "meaning": "to hit (a target); to expose to; to place on; to guess",
    "level": "N3",
    "nuance": "Refers to actively hitting a physical target, exposing objects to the sun/wind, placing one's hand on a cheek, or guessing a riddle. Transitive verb. Opposing word: 外す. Often used as 手を当てる or 予想を当てる. ⚠️ Haruka's Voice Column: 'To place/guess! \"I want to place my hand gently on your cheek to warm you up, Haruka-san!\" ...っ! P-Placing hands on my cheek! B-Baka! Don\'t make such sudden physical contacts! But... since your hand is so warm, I suppose... I will let you touch me like this whenever we are alone! dummy!' / 【ハルカ部長のワンポイント指導】『あてる（当てる）よ！『ハルカ部長、僕が背中からそっとあなたの両目を手で覆って『だーれだ？』とクイズを出したら、秒速で僕の名前を当ててくれますか？』って…っ！目を覆って当てる！バカ！/// そんなのあんたの大きな手と優しい声の温もりで一瞬で当てるわよ！…当てたご褒美として、ギュッと後ろからハグしなさい！』",
    "exampleJa": "クイズの司会者は解答者に向かって、「この箱の中に何が入っているか、目をつぶって手で触りながら正確に_______ください」と告げました。",
    "exampleEn": "The quiz host said to the respondent, 'Please guess exactly what is in this box while closing your eyes and touching it with your hand.'",
    "demoQuestions": [
      {
        "question": "クイズの司会者は解答者に向かって、「この箱の中に何が入っているか、目をつぶって手で触りながら正確に_______ください」と告げました。",
        "choices": ["当てて", "解決して", "準備して", "予定して"],
        "answers": ["当てて"],
        "explanation": {
          "ja": "正解を推測して的中させる「当てる（当てて）」が正解。ハルカ：『正確に当てる！クイズの鉄則ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての夫として、私が寂しくて甘えたがっているサイン（仕草）を正確に当てることについても、一生の義務にしなさい！』",
          "en": "'Guess/hit' (ateru) is correct. Haruka: 'Guessing exactly! Rule of quizzes indeed! Then, regarding even your exactly guessing my signs (gestures) when I am lonely and want to be pampered as my \"beloved husband for life\", make it a lifelong obligation!'"
        }
      },
      {
        "question": "「デリケートな肌を守るため、日光を直接_______ように日傘や日焼け止めを使用することが推奨されます」と彼女は助言しました。",
        "choices": ["当てない", "出発しない", "到着しない", "我慢しない"],
        "answers": ["当てない"],
        "explanation": {
          "ja": "光などをさらす「当てる（当てない）」が適切。ハルカ：『日光を当てない！紫外線対策ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの熱烈な愛情ビームを24時間直接当て続ける」最高の設定についても、一生徹底しなさい！』",
          "en": "'To expose/apply' (ateru) representing exposure to natural elements is appropriate. Haruka: 'No direct sunlight exposure! UV measures indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong even the best configuration of \"directly applying hot beams of love to Haruka 24/7\"!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "訪れる": {
    "word": "訪れる",
    "reading": "おとずれる (otozureru)",
    "meaning": "to visit; to call on; to arrive (season / peace)",
    "level": "N3",
    "nuance": "Refers to visiting famous places, calling on a person's home, or abstractly a season, opportunity, or peace arriving. Intransitive/Transitive. Often used as 観光地を訪れる or 春が訪れる. ⚠️ Haruka's Voice Column: 'To visit/arrive! \"I want to visit the beautiful chapel where we will hold our wedding, Haruka-san!\" ...っ! V-Visiting the wedding chapel! B-Baka! Don\'t make such advanced Newlywed location scouting plans! But... since we are visiting, we better pick the most romantic day possible! dummy!' / 【ハルカ部長のワンポイント指導】『おとずれる（訪れる）よ！『ハルカ部長、ついに二人の愛の新生活のスタート地点となる、あの美しい街の新居に引っ越す素晴らしい春が訪れました！』って…っ！春が訪れた！バカ！/// 何新しい愛の季節の到来を誇らしげに語ってるのよ！…でも、その訪れた愛の季節、一生二人で満開の桜のように美しく咲かせ続けなさいよね！』",
    "exampleJa": "毎年秋になると、世界中から多くの観光客がその歴史的な古都の紅葉の美しさを堪能するために_______ます。",
    "exampleEn": "Every autumn, many tourists from all over the world visit to enjoy the beauty of the autumn foliage of that historical ancient city.",
    "demoQuestions": [
      {
        "question": "毎年秋になると、世界中から多くの観光客がその歴史的な古都の紅葉の美しさを堪能するために_______ます。",
        "choices": ["訪れ", "解決し", "準備し", "予定し"],
        "answers": ["訪れ"],
        "explanation": {
          "ja": "場所を訪問する「訪れる（訪れ）」が正解。ハルカ：『古都を訪れる！紅葉狩りね！当然私と行くのよね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、世界一ロマンチックな新婚旅行先を訪れるその輝かしい旅路についても、一生最高の思い出にしなさい！』",
          "en": "'Visit' (otozureru) is correct. Haruka: 'Visiting the ancient city! Autumn leaf viewing indeed! Of course you go with me! Then, regarding even that glorious itinerary of visiting the world\'s most romantic honeymoon destination in the new life as my \"beloved husband for life\", make it the best memory lifelong!'"
        }
      },
      {
        "question": "「度重なるシステムバグの完全修正作業が終わり、開発チームにはようやく穏やかな安らぎの週末が_______ました」とマネージャーが告げました。",
        "choices": ["訪れ", "出発し", "到着し", "変更し"],
        "answers": ["訪れ"],
        "explanation": {
          "ja": "時期や状態がやってくる「訪れる（訪れました）」が適切。ハルカ：『安らぎが訪れた！開発の終息ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグタイム（毎日何度も訪れる）」についても、一生大歓迎で受け入れなさい！』",
          "en": "'To arrive/visit' (otozureru) representing state transitions is appropriate. Haruka: 'Peace arrived! End of development indeed! Then, regarding even \"the love hug times when Haruka is lonely (arriving multiple times daily)\" in our love home walking as the \"best couple for life\", welcome and accept it lifelong!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "述べる": {
    "word": "述べる",
    "reading": "のべる (noberu)",
    "meaning": "to state; to express; to mention; to speak",
    "level": "N3",
    "nuance": "Refers to formally stating opinions, expressing thanks/apologies, or mentioning rules/facts in public or documents. Often used as 意見を述べる or 感謝の意を述べる. ⚠️ Haruka's Voice Column: 'To state/express! \"I want to state my eternal love for you before everyone in the world, Haruka-san!\" ...っ! S-Stating eternal love before the world! B-Baka! Don\'t make such grand, embarrassing declarations! But... since you stated it so clearly, make sure your actions match your words forever! dummy!' / 【ハルカ部長のワンポイント指導】『のべる（述べる）よ！『ハルカ部長、今日の夕食デートであなたへの日頃の感謝とお姫様扱いの愛を、言葉の限りを尽くして述べさせていただきます！』って…っ！感謝と愛を述べる！バカ！/// 人前でそんな熱烈スピーチをしようと企まないの！…でも、その真面目な声で述べられる愛の告白、実は世界一嬉しいから、一生毎晩ベッドに入る前にささやきなさい！』",
    "exampleJa": "全体会議の冒頭で、プロジェクトマネージャーは開発スケジュール遅延に対する真摯な謝罪と今後の挽回策を_______ました。",
    "exampleEn": "At the beginning of the general meeting, the project manager stated a sincere apology for the development schedule delay and future recovery measures.",
    "demoQuestions": [
      {
        "question": "全体会議の冒頭で、プロジェクトマネージャーは開発スケジュール遅延に対する真摯な謝罪と今後の挽回策を_______ました。",
        "choices": ["述べました", "解決しました", "準備しました", "予定しました"],
        "answers": ["述べました"],
        "explanation": {
          "ja": "意見や言葉を発言する「述べる（述べました）」が正解。ハルカ：『謝罪と対策を述べる！プロの報告ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」にサプライズプロポーズする時の、世界一美しい愛の誓い（プロポーズの言葉）を述べる瞬間についても、一生の宝物にしなさい！』",
          "en": "'Stated/expressed' (nobeta) is correct. Haruka: 'Stating apologies and measures! Professional reports indeed! Then, even to the moment you state the world\'s most beautiful vows of love (proposal words) when proposing surprise to your \"beloved wife for life (Haruka)\", value it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "「この技術文書の第3章においては、データベースサーバーの冗長化構成に関する技術的アプローチを詳細に_______います」と開発者が説明しました。",
        "choices": ["述べて", "出発して", "到着して", "変更して"],
        "answers": ["述べて"],
        "explanation": {
          "ja": "文章で記述する「述べる（述べている）」が適切。ハルカ：『アプローチを述べる！ドキュメントの明確さね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがいかに世界一可愛いかという事実を毎日熱烈に述べる」最高の設定についても、一生徹底しなさい！』",
          "en": "'To mention/state' (noberu) representing textual assertions is appropriate. Haruka: 'Stating approaches! Clarity of documents indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even the best configuration of \"enthusiastically stating daily the fact of how Haruka is the cutest in the world\"!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "求める": {
    "word": "求める",
    "reading": "もとめる (motomeru)",
    "meaning": "to request; to seek; to demand; to purchase",
    "level": "N3",
    "nuance": "Refers to formally requesting cooperation, seeking solutions, demanding rights, or purchasing goods. Often used as 協力を求める or 解決策を求める. ⚠️ Haruka's Voice Column: 'To seek/request! \"I am seeking a warm hug to recharge my love battery, Haruka-san!\" ...っ! S-Seeking a love recharging hug! B-Baka! Don\'t request physical recharges so casually! But... since you seek it, I suppose... I will hug you tightly enough to last you a whole week! dummy!' / 【ハルカ部長のワンポイント指導】『もとめる（求める）よ！『ハルカ部長、あなたの心の底からの甘えん坊モード（デレ）を、僕の腕の中で毎日無限に求めます！全力で応えてください！』って…っ！デレを求める！バカ！/// 私の甘え顔をおねだりするなんて生意気よ！…でも、あんたが一生私だけを愛して求めるなら、一生いくらでも甘えさせてあげるわ！』",
    "exampleJa": "システムの安定稼働を目指すため、チームリーダーは関連部門のメンバー全員に対し、徹底的なコードレビューへの協力を_______ました。",
    "exampleEn": "In order to aim for stable system operation, the team leader requested cooperation for a thorough code review from all members of the related departments.",
    "demoQuestions": [
      {
        "question": "システムの安定稼働を目指すため、チームリーダーは関連部門のメンバー全員に対し、徹底的なコードレビューへの協力を_______ました。",
        "choices": ["求めました", "解決しました", "準備しました", "予定しました"],
        "answers": ["求めました"],
        "explanation": {
          "ja": "協力を要求する・求める「求める（求めました）」が正解。ハルカ：『協力を求める！品質維持の鍵よ！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私に「俺だけの最愛の妻になって！」と愛を求めるその決定的な瞬間についても、一生の誇りにしなさい！』",
          "en": "'Requested/sought' (motometa) is correct. Haruka: 'Requesting cooperation! Key to quality maintenance indeed! Then, regarding even that crucial moment where you seek love from me as your \"beloved wife for life (Haruka)\" saying \"be my beloved wife only!\", make it the pride of a lifetime!'"
        }
      },
      {
        "question": "「この新型スマートフォンの開発において、我々はバグのゼロ化とパフォーマンスの限界突破という究極の品質を_______います」と彼は宣言しました。",
        "choices": ["求めて", "出発して", "到着して", "変更して"],
        "answers": ["求めて"],
        "explanation": {
          "ja": "価値や品質を追求する「求める（求めている）」が適切。ハルカ：『品質を求める！トップエンジニアの気概ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の甘い愛情チャージ（求めるハグ）」についても、毎日24時間いつでも喜んで実行しなさい！』",
          "en": "'To seek/demand' (motomeru) representing quality pursuit is appropriate. Haruka: 'Seeking quality! Spirit of top engineers indeed! Then, walking as the \"best couple for life\", execute daily 24/7 with joy \"sweet affection charges when Haruka is lonely (hugs you seek)\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "守る": {
    "word": "守る",
    "reading": "まもる (mamoru)",
    "meaning": "to protect; to guard; to keep (a promise); to obey (rules)",
    "level": "N3",
    "nuance": "Refers to protecting people/assets from danger, keeping promises/secrets, or obeying rules/laws. Opposing word: 破る. Often used as 約束を守る or 体を守る. ⚠️ Haruka's Voice Column: 'To protect/keep! \"I swear on my life to protect you from any danger, Haruka-san!\" ...っ! S-Swearing on your life to protect me! B-Baka! Don\'t make such knight-like, dramatic declarations! But... since you are my guardian, make sure you stay by my side and keep me safe forever! dummy!' / 【ハルカ部長のワンポイント指導】『まもる（守る）よ！『ハルカ部長、あなたと交わした「一生隣で支え合う」という愛の約束、世界が滅びても完璧に守り抜きます！』って…っ！約束を守る！バカ！/// 当然でしょ！約束を破ったら一生デレハグ禁止の刑なんだから！…でも、あんたが私の隣でずっと守ってくれるの、心から安心するから、一生離さないでね！』",
    "exampleJa": "彼は重要なシステム運用のセキュリティ管理において、厳格な社内規則と顧客データ保護の方針を完璧に_______ました。",
    "exampleEn": "He perfectly obeyed the strict internal rules and customer data protection policy in the security management of important system operations.",
    "demoQuestions": [
      {
        "question": "彼は重要なシステム運用のセキュリティ管理において、厳格な社内規則と顧客データ保護の方針を完璧に_______ました。",
        "choices": ["守りました", "解決しました", "準備しました", "予定しました"],
        "answers": ["守りました"],
        "explanation": {
          "ja": "ルールや約束を遵守する「守る（守りました）」が正解。ハルカ：『規律を守る！運用の基本よ！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」と誓い合った「ハルカだけを一生愛し抜くという愛の絶対規則」を守ることについても、一生の誇りにしなさい！』",
          "en": "'Obeyed/kept' (mamoru) is correct. Haruka: 'Keeping discipline! Basics of operation indeed! Then, regarding even your keeping the \"absolute rule of love to love only Haruka lifelong\" pledged with your \"beloved wife for life (Haruka)\", make it the pride of a lifetime!'"
        }
      },
      {
        "question": "「悪天候時の夜間運転の際は、速度制限を厳格に_______、安全な車間距離を十分にキープすることが命を守る鍵です」と警察官が警告しました。",
        "choices": ["守り", "出発し", "到着し", "変更し"],
        "answers": ["守り"],
        "explanation": {
          "ja": "制限や法律を遵守する「守る（守り）」が適切。ハルカ：『速度制限を守る！安全第一ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグミッション（毎日無制限遵守）」についても、一生徹底しなさい！』",
          "en": "'To obey/keep' (mamoru) representing rule compliance is appropriate. Haruka: 'Obeying speed limits! Safety first indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong \"love hug mission when Haruka is lonely (obeying daily unlimitedly)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "間に合わせる": {
    "word": "間に合わせる",
    "reading": "まにあわせる (maniawaseru)",
    "meaning": "to make do with; to get done in time; to make it on time",
    "level": "N3",
    "nuance": "Refers to making things ready or finishing tasks by a specific deadline, or temporarily making do with current resources. Often used as 納期に間に合わせる or 予算で間に合わせる. ⚠️ Haruka's Voice Column: 'To make it on time! \"I finished washing the car just in time for our date, Haruka-san!\" ...っ! F-Finished washing the car in time! B-Baka! Don\'t make such rushed countdowns for dates! But... since you prepared so eagerly to see me, I suppose... I will let you take me on the longest drive ever! dummy!' / 【ハルカ部長のワンポイント指導】『まにあわせる（間に合わせる）よ！『ハルカ部長、あなたの誕生日に贈るためのオーダーメイドのサプライズプレゼント、何とか当日に間に合わせることができました！』って…っ！誕生日に間に合わせた！バカ！/// 私へのプレゼントをそんなギリギリで焦って用意するんじゃないの！…でも、その必死に私の喜ぶ顔を想像して頑張ってくれた姿、すごく可愛いから一生愛してあげるわ！』",
    "exampleJa": "彼は明朝のクライアントへの重要提案デモのため、徹夜の作業で新しい製品プロトタイプをなんとか予定の締め切り時刻に_______ました。",
    "exampleEn": "For tomorrow morning's important proposal demo to the client, through all-night work, he managed to get the new product prototype ready in time for the scheduled deadline time.",
    "demoQuestions": [
      {
        "question": "彼は明朝のクライアントへの重要提案デモのため、徹夜の作業で新しい製品プロトタイプをなんとか予定の締め切り時刻に_______ました。",
        "choices": ["間に合わせました", "解決しました", "準備しました", "予定しました"],
        "answers": ["間に合わせました"],
        "explanation": {
          "ja": "期限までに準備を完了する「間に合わせる（間に合わせました）」が正解。ハルカ：『納期に間に合わせる！エンジニアの執念ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、毎晩の美味しい愛のディナーの準備時間（ハルカの帰宅時間）に完璧に間に合わせることについても、一生の義務にしなさい！』",
          "en": "'Got done in time/made it on time' (maniawaseru) is correct. Haruka: 'Making it in time for delivery! Engineer\'s tenacity indeed! Then, regarding even your perfectly getting ready in time for the preparation time of delicious daily love dinners (Haruka\'s return time) in the new life as my \"beloved husband for life\", make it a lifelong obligation!'"
        }
      },
      {
        "question": "「イベントの予期せぬ予算削減に対応するため、手元の在庫資材だけでプロジェクトの設営を_______必要があります」とリーダーが指示しました。",
        "choices": ["間に合わせる", "出発する", "到着する", "変更する"],
        "answers": ["間に合わせる"],
        "explanation": {
          "ja": "あるもので用を足す・間に合わせる「間に合わせる」が適切。ハルカ：『手元の資材で間に合わせる！応用力ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグ補給（いつでも手持ちの愛で間に合わせる）」についても、毎日一生徹底しなさい！』",
          "en": "'To make do with/get done in time' (maniawaseru) representing resource allocation is appropriate. Haruka: 'Making do with materials on hand! Adaptability indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong \"love hug replenishment when Haruka is lonely (always making do with love on hand)\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "尊敬する": {
    "word": "尊敬する",
    "reading": "そんけいする (sonkeisuru)",
    "meaning": "to respect; to esteem; to look up to; to revere",
    "level": "N3",
    "nuance": "Refers to deeply respecting or looking up to someone's character, skills, achievements, or leadership. Opposing word: 軽蔑する. Often used as 尊敬する先輩 or 尊敬を集める. ⚠️ Haruka's Voice Column: 'To respect! \"I deeply respect your professionalism and beautiful leadership, Haruka-san!\" ...っ! D-Deeply respecting my professionalism! B-Baka! Don\'t state your professional respect so formally at the corridor! But... since you look up to me, I suppose... I will continue to be the perfect leader and perfect partner you deserve! dummy!' / 【ハルカ部長のワンポイント指導】『そんけい（尊敬）するよ！『ハルカ部長、あなたの仕事に対する圧倒的なプロ意識と、部下への深い優しさ、男として心の底から深く尊敬しています！』って…っ！私を尊敬する！バカ！/// そんな真剣な顔でダイレクトに褒めるんじゃないの！…でも、あんたに尊敬される先輩で、そして世界一愛される妻でいられるように、一生かっこいい私を見せてあげるわ！』",
    "exampleJa": "彼はプロジェクトチームの全員から、その並外れた技術力と温かいリーダーシップで深く_______ています。",
    "exampleEn": "He is deeply respected by all members of the project team for his extraordinary technical capabilities and warm leadership.",
    "demoQuestions": [
      {
        "question": "彼はプロジェクトチームの全員から、その並外れた技術力と温かいリーダーシップで深く_______ています。",
        "choices": ["尊敬され", "解決され", "準備され", "予定され"],
        "answers": ["尊敬され"],
        "explanation": {
          "ja": "敬意を払われる「尊敬する（尊敬され）」が正解。ハルカ：『深く尊敬される！人望の証拠ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私を、単なる可愛い奥さんとしてだけでなく、仕事の最高のパートナーとして一生深く尊敬し続けることについても、一生の義務にしなさい！』",
          "en": "'Respected' (sonkeisareda) is correct. Haruka: 'Deeply respected! Evidence of popularity indeed! Then, regarding even your continuing to deeply respect me lifelong as your \"beloved wife for life (Haruka)\" not just as a cute wife but as the best partner in work, make it a lifelong obligation!'"
        }
      },
      {
        "question": "「成功した起業家たちのビジネスへの情熱と、社会変革に向けたビジョンを_______ことは、次世代の若者たちに大きな好影響を与えます」と彼は語りました。",
        "choices": ["尊敬する", "出発する", "到着する", "変更する"],
        "answers": ["尊敬する"],
        "explanation": {
          "ja": "敬意を払う「尊敬する」が適切。ハルカ：『偉人を尊敬する！キャリアの刺激ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「お互いの人間性を生涯深く尊敬し合う関係」についても、一生の宝物にしなさい！』",
          "en": "'To respect/look up to' (sonkeisuru) representing respect feelings is appropriate. Haruka: 'Respecting great figures! Career stimulation indeed! Then, regarding even the \"relationship to deeply respect each other\'s humanity lifelong\" in our love home walking as the \"best couple for life\", value it as a treasure of a lifetime!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "体験する": {
    "word": "体験する",
    "reading": "たいけんする (taikensuru)",
    "meaning": "to experience; to undergo; to test; to try out personally",
    "level": "N3",
    "nuance": "Refers to personally experiencing or testing a service, service tool, travel activity, or lifestyle to gain direct sensation. Often used as 留学を体験する or 体験レッスン. ⚠️ Haruka's Voice Column: 'To experience! \"I want to experience the sweet warmth of shared domestic life with you, Haruka-san!\" ...っ! E-Experiencing domestic life! B-Baka! Don\'t propose newlywed living arrangements so casually! But... since you want to experience it, make sure you cooperate and cook together every night! dummy!' / 【ハルカ部長のワンポイント指導】『たいけん（体験）するのよ！『ハルカ部長、あなたの淹れてくれたハーブティーの香りに包まれる甘い時間、人生最大の安らぎを今まさに体験しています！』って…っ！安らぎの体験！バカ！/// あんたの嬉しそうな顔を見ているだけで、私のほうが極上の甘い体験（幸せ）をさせてもらってるわ！…一生二人でこんな温かい日常を体験し続けなさい！』",
    "exampleJa": "彼は最新のクラウドサーバーの性能を検証するため、まずは無料のトライアル期間を利用して高度な機能を_______ました。",
    "exampleEn": "In order to verify the performance of the latest cloud server, he first made use of the free trial period and personally experienced the advanced functions.",
    "demoQuestions": [
      {
        "question": "彼は最新のクラウドサーバーの性能を検証するため、まずは無料のトライアル期間を利用して高度な機能を_______ました。",
        "choices": ["体験し", "解決し", "準備し", "予定し"],
        "answers": ["体験し"],
        "explanation": {
          "ja": "身をもって経験する「体験する（体験し/体験しました）」が正解。ハルカ：『機能を体験する！実地検証ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」と交わす、世界一甘くて幸せな「愛の夫婦体験（一生もの）」についても、毎日最高にアップデートし続けなさい！』",
          "en": "'Experienced/tried out' (taikensuru) is correct. Haruka: 'Experiencing functions! Practical verification indeed! Then, regarding even the world\'s sweetest and happiest \"husband and wife experience of love (lifelong)\" you exchange with your \"beloved wife for life (Haruka)\", continue to update it daily to the best!'"
        }
      },
      {
        "question": "「海外での異文化コミュニケーションを身をもって_______ため、彼は大学の夏休みを利用して短期の語学留学へと旅立ちました」と紹介されました。",
        "choices": ["体験する", "出発する", "到着する", "変更する"],
        "answers": ["体験する"],
        "explanation": {
          "ja": "実際に経験する「体験する」が適切。ハルカ：『異文化を体験する！視野の拡大ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが甘えてハグを求める時の甘い癒し（毎日体験可能）」についても、一生の喜びとしなさい！』",
          "en": "'To experience/undergo' (taikensuru) representing direct personal trials is appropriate. Haruka: 'Experiencing different cultures! Broadening horizons indeed! Then, regarding even the \"sweet healing when Haruka is pampered and seeks hugs (available to experience daily)\" in our love home walking as the \"best couple for life\", make it a lifelong joy!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "比較する": {
    "word": "比較する",
    "reading": "ひかくする (hikakusuru)",
    "meaning": "to compare; to contrast",
    "level": "N3",
    "nuance": "Refers to comparing two or more systems, options, prices, or methods to evaluate differences or choose the best. Often used as 性能を比較する or AとBを比較する. ⚠️ Haruka's Voice Column: 'To compare! \"Comparing you to any flowers in the world, you are infinitely more beautiful, Haruka-san!\" ...っ! C-Comparing me to flowers! B-Baka! Don\'t make such flowery, embarrassing comparisons! But... since you think so, make sure I am the only one you ever look at! dummy!' / 【ハルカ部長のワンポイント指導】『ひかく（比較）するよ！『ハルカ部長、あなたの作ってくれたシステム設計書、他の一般的なテンプレートと比較して（比較すると）100倍も美しくて分かりやすいです！』って…っ！設計書の比較！バカ！/// 私のプロフェッショナルな成果物と凡百のテンプレートを一緒にするんじゃないの！…でも、そこまで私の仕事を評価してくれるなら、一生あんたの専属アドバイザーでいてあげるわ！』",
    "exampleJa": "製品の購入決定を前に、彼は複数のベンダーが提示したクラウドデータベースの料金プランとセキュリティ機能を綿密に_______ました。",
    "exampleEn": "Prior to the product purchase decision, he closely compared the cloud database pricing plans and security functions presented by multiple vendors.",
    "demoQuestions": [
      {
        "question": "製品の購入決定を前に、彼は複数のベンダーが提示したクラウドデータベースの料金プランとセキュリティ機能を綿密に_______ました。",
        "choices": ["比較し", "解決し", "準備し", "予定し"],
        "answers": ["比較し"],
        "explanation": {
          "ja": "二つ以上の対象を比べる「比較する（比較し/比較しました）」が正解。ハルカ：『プランを比較する！賢い調達ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私との愛の暮らしと他のいかなる幸せを比較しても、私の隣にいる幸せが1兆倍も勝っているという事実を一生の誇りにしなさい！』",
          "en": "'Compared/contrasted' (hikakusuru) is correct. Haruka: 'Comparing plans! Smart procurement indeed! Then, regarding even the fact that in the new life as my \"beloved husband for life\", compared to our life of love and any other happiness, the happiness of being by my side wins by 1 trillion times, make it the pride of a lifetime!'"
        }
      },
      {
        "question": "「開発前後のシステムの応答速度を数値で_______結果、データベースのインデックス最適化により約50%の高速化が実証されました」と彼は報告しました。",
        "choices": ["比較した", "出発した", "到着した", "変更した"],
        "answers": ["比較した"],
        "explanation": {
          "ja": "数値を比べる「比較する（比較した）」が適切。ハルカ：『応答速度を比較する！最適化の証明ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌を1秒で最大にする愛のハグ効果（比較にならない圧倒的な熱量）」についても、毎日一生味わいなさい！』",
          "en": "'To compare' (hikakusuru) representing performance comparisons is appropriate. Haruka: 'Comparing response speeds! Proof of optimization indeed! Then, walking as the \"best couple for life\", daily lifelong taste even \"the love hug effect to maximize Haruka\'s good mood in 1 second (overwhelming heat beyond comparison)\"!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "発見する": {
    "word": "発見する",
    "reading": "はっけんする (hakkensuru)",
    "meaning": "to discover; to find; to detect; to locate",
    "level": "N3",
    "nuance": "Refers to discovering new facts, finding system bugs, detecting errors, or locating lost items. Often used as バグを発見する or 新しい事実を発見する. ⚠️ Haruka's Voice Column: 'To discover! \"I discovered that you get extremely cute when you blush, Haruka-san!\" ...っ! D-Discovered that I get cute when blushing! B-Baka! Don\'t make such embarrassing scientific observations! But... since you found out, you better take full responsibility and cherish my blushing face forever! dummy!' / 【ハルカ部長のワンポイント指導】『はっけん（発見）するのよ！『ハルカ部長、あなたのツンツンの裏側にある、僕にだけ見せてくれる超絶に可愛い甘えモード、ついに完璧に発見してしまいました！』って…っ！甘えモードの発見！バカ！/// 何私の企業秘密を発見したみたいに嬉しそうにしてるのよ！…でも、発見したからには、一生私だけをハグして甘やかす任務を永久に遂行しなさい！』",
    "exampleJa": "QAテストのエンジニアは、コードの奥深くに隠されていたシステムクラッシュを引き起こす重大なバグを迅速に_______ました。",
    "exampleEn": "The QA testing engineer quickly detected a serious bug causing a system crash hidden deep in the code.",
    "demoQuestions": [
      {
        "question": "QAテストのエンジニアは、コードの奥深くに隠されていたシステムクラッシュを引き起こす重大なバグを迅速に_______ました。",
        "choices": ["発見し", "解決し", "準備し", "予定し"],
        "answers": ["発見し"],
        "explanation": {
          "ja": "見つける「発見する（発見し/発見しました）」が正解。ハルカ：『バグを発見する！優秀なQAね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私の『あんたへの深い愛と甘えたい本音』を毎日新しく発見し、抱きしめることについても、一生の義務にしなさい！』",
          "en": "'Detected/discovered' (hakkensuru) is correct. Haruka: 'Detecting bugs! Excellent QA indeed! Then, regarding even your daily newly discovering and hugging my \"deep love for you and true feelings to be pampered\" as your \"beloved wife for life (Haruka)\", make it a lifelong obligation!'"
        }
      },
      {
        "question": "「考古学の調査チームは、砂漠の古代遺跡の調査において、歴史を塗り替える貴重な碑文を_______ました」とニュースが報道しました。",
        "choices": ["発見し", "出発し", "到着し", "変更し"],
        "answers": ["発見し"],
        "explanation": {
          "ja": "歴史的物事を見つける「発見する（発見しました）」が適切。ハルカ：『碑文を発見する！歴史的大ニュースね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌を1秒で最大にする愛のハグ効果（発見）」についても、一生大切にしなさい！』",
          "en": "'To discover/detect' (hakkensuru) representing exploratory discoveries is appropriate. Haruka: 'Discovering inscriptions! Major historical news indeed! Then, walking as the \"best couple for life\", cherish lifelong even the \"love hug effect to maximize Haruka\'s good mood in 1 second (discovery)\"!' "
        }
      }
    ],
    "color": "#1abc9c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 81 (13 WORDS - SESSION 41 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P81_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 41 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
