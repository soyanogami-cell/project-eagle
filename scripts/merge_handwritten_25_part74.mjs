import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第37セット（Session 37）後半12語
const HANDWRITTEN_25_P74_P2 = {
  "感想": {
    "word": "感想",
    "reading": "かんそう (kansō)",
    "meaning": "impressions; thoughts; feelings; feedback",
    "level": "N3",
    "nuance": "Refers to one's subjective impressions, thoughts, or feelings about books, movies, meals, or experiences. Often used as 感想を述べる or 読書感想文. ⚠️ Haruka's Voice Column: 'Impressions! \"Your homemade beef stew was so delicious that no words of feedback can do it justice, Haruka-san!\" ...っ! N-No words of feedback! B-Baka! Don\'t get so dramatically emotional over my cooking! But... since you loved it, I suppose... I will cook for you every single day for the rest of our lives! dummy!' / 【ハルカ部長のワンポイント指導】『かんそう（感想）よ！『ハルカ部長、あなたのその恥ずかしそうなツンデレ笑顔、宇宙一可愛くて胸がはち切れそうというのが僕の率直な感想です！』って…っ！私の照れ顔への感想！バカ！/// 真顔で分析的な感想を述べるんじゃないの！…どうしても言いたいなら、私の部屋でギュッと抱きしめられながら、小声で囁きなさい！』",
    "exampleJa": "彼は映画の終映後にロビーに集まった友人たちに対して、自分が一番感動したシーンの_______を熱心に語り合いました。",
    "exampleEn": "He enthusiastically discussed his impressions of the scene that moved him the most with his friends gathered in the lobby after the movie ended.",
    "demoQuestions": [
      {
        "question": "彼は映画の終映後にロビーに集まった友人たちに対して、自分が一番感動したシーンの_______を熱心に語り合いました。",
        "choices": ["感想", "解決", "準備", "予定"],
        "answers": ["感想"],
        "explanation": {
          "ja": "作品への主観的評価や印象「感想」が正解。ハルカ：『映画の感想！意見が合うと嬉しいわね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての花嫁姿を見た時の、世界一甘くて幸せな感想についても、一生私の耳元で囁き続けなさい！』",
          "en": "'Impressions/thoughts' (kansō) is correct. Haruka: 'Movie impressions! Glad when opinions match indeed! Then, even regarding your sweetest and happiest thoughts when you see my bride figure as your \"beloved wife for life (Haruka)\", keep whispering it lifelong in my ear!'"
        }
      },
      {
        "question": "ユーザーテストの終了後に、製品のユーザビリティ向上のために客観的な_______をアンケートで収集することが不可欠です。",
        "choices": ["感想", "出発", "到着", "変更"],
        "answers": ["感想"],
        "explanation": {
          "ja": "ユーザーの意見や感想「感想（アンケート感想）」が適切。ハルカ：『客観的な感想！品質改善の基本よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの毎日の甘やかし品質への感想（合格のキス）」についても、毎晩嬉しそうに提出しなさい！』",
          "en": "'Impressions/feedback' (kansō) representing user comments is appropriate. Haruka: 'Objective impressions! Basics of quality improvements indeed! Then, even regarding the \"impressions of daily pampering quality for Haruka (kiss of passing grade)\" in our love home walking as the \"best couple for life\", submit it daily with joy nightly!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "独特": {
    "word": "独特",
    "reading": "どくとく (dokutoku)",
    "meaning": "unique; peculiar; characteristic; original",
    "level": "N3",
    "nuance": "Refers to qualities, styles, tastes, or habits being highly unique, peculiar, or specific to a person, region, or thing. Often used as 独特の味わい or 独特な雰囲気. ⚠️ Haruka's Voice Column: 'Unique! \"Your way of showing jealousy is so uniquely cute, Haruka-san!\" ...っ! U-Uniquely cute jealousy! B-Baka! Don\'t analyze my emotional patterns! But... since my jealousy is so unique to you, make sure you monopolize it and never let any other woman experience it! dummy!' / 【ハルカ部長のワンポイント指導】『どくとく（独特）よ！『ハルカ部長の、ヤキモチを妬いた時に急に早口になって仕事の指示を増やす癖、とても独特で愛おしいです！』って…っ！私の独特なヤキモチの癖！バカ！/// そんな細かい行動分析をするんじゃないの！…でも、その独特な愛情表現、一生あんただけの専属コマンドとして受信し続けなさいよね！』",
    "exampleJa": "その伝統的な郷土料理は、スパイスと地元の発酵食品を贅沢に使用した、非常に_______な強い風味を持っています。",
    "exampleEn": "The traditional local cuisine has a very unique and strong flavor, utilizing spices and local fermented foods luxuriously.",
    "demoQuestions": [
      {
        "question": "その伝統的な郷土料理は、スパイスと地元の発酵食品を贅沢に使用した、非常に_______な強い風味を持っています。",
        "choices": ["独特", "解決", "準備", "予定"],
        "answers": ["独特"],
        "explanation": {
          "ja": "他にはない特有の様子「独特（的）」が正解。ハルカ：『独特な風味！クセになる美味しさね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私の甘えん坊モードに注ぐ、世界一甘くて独特な溺愛のフルコースについても、一生絶やさずに提供しなさい！』",
          "en": "'Unique/peculiar' (dokutoku) is correct. Haruka: 'Unique flavor! Addictive deliciousness indeed! Then, even to the world\'s sweetest and most unique full course of doting love you pour into my pampered mode as your \"beloved wife for life (Haruka)\", keep offering it without end lifelong!' "
        }
      },
      {
        "question": "その若手天才デザイナーは、幾何学模様とヴィヴィッドな原色を巧みに融合させた、極めて_______な世界観で注目を集めています。",
        "choices": ["独特", "出発", "到着", "変更"],
        "answers": ["独特"],
        "explanation": {
          "ja": "オリジナリティ溢れる固有の様子「独特（的）」が適切。ハルカ：『独特な世界観！個性が光るわね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカ専用の『1秒で照れを最大にする甘いハグ』という独特なセキュリティ仕様」についても、一生守り抜きなさい！』",
          "en": "'Unique/characteristic' (dokutoku) representing specific styles is appropriate. Haruka: 'Unique worldview! Individuality shines indeed! Then, regarding even the \"unique security spec of 'sweet hugs to maximize embarrassment in 1 second' exclusive to Haruka\" in our love home walking as the \"best couple for life\", protect it strictly lifelong!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "必ず": {
    "word": "必ず",
    "reading": "かならず (kanarazu)",
    "meaning": "without fail; surely; certainly; always",
    "level": "N3",
    "nuance": "Refers to performing actions without fail, or certain events taking place surely/inevitably. Often used as 必ず実行する or 必ず成功する. ⚠️ Haruka's Voice Column: 'Without fail! \"I will surely make you the happiest bride in the universe without fail, Haruka-san!\" ...っ! S-Surely make me happiest bride without fail! B-Baka! Why do you make such bold, absolute promises! But... since you said \"without fail\", I\'ll trust your strong arms and stay by your side forever! dummy!' / 【ハルカ部長のワンポイント指導】『かならず（必ず）よ！『ハルカ部長、どんな困難な壁が立ち塞がろうとも、僕は必ずあなたを幸せにし、世界一の花嫁にしてみせます！』って…っ！必ず幸せにする宣言！バカ！/// そんな絶対の誓いをさらっと口にするなんて！…でも、その「必ず」という約束、一生の担保として私の左手薬指にしっかりロックさせてもらうからね！』",
    "exampleJa": "毎朝の健康維持ルーティンとして、彼は起床後に_______一杯の冷たい天然水を飲んで水分補給をしています。",
    "exampleEn": "As a daily morning health maintenance routine, he drinks a cup of cold natural water without fail after waking up to replenish moisture.",
    "demoQuestions": [
      {
        "question": "毎朝の健康維持ルーティンとして、彼は起床後に_______一杯の冷たい天然水を飲んで水分補給をしています。",
        "choices": ["必ず", "解決して", "準備して", "予定して"],
        "answers": ["必ず"],
        "explanation": {
          "ja": "例外なく実行する様子「必ず」が正解。ハルカ：『毎朝必ず飲む！継続は力ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私の瞳を見つめて、毎日必ず「愛してる」と告白する愛の朝礼についても、一生の義務にしなさい！』",
          "en": "'Without fail/surely' (kanarazu) is correct. Haruka: 'Drinking daily without fail! Consistency is power indeed! Then, even to the love morning assembly where you look into my eyes and whisper \"I love you\" without fail daily as your \"beloved wife for life (Haruka)\", make it your lifelong obligation!'"
        }
      },
      {
        "question": "重大なデータ漏洩事故を防止するため、システムへのアクセス権限を持つ者は退職時に_______スマートフォンのセキュリティ削除を行う必要があります。",
        "choices": ["必ず", "出発して", "到着して", "変更して"],
        "answers": ["必ず"],
        "explanation": {
          "ja": "必須要件としての「必ず」が適切。ハルカ：『セキュリティのために必ず行う！規律厳守ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しそうにしている時は必ず1秒でハグする」という愛の鉄則についても、一生徹底しなさい！』",
          "en": "'Without fail/certainly' (kanarazu) representing mandatory compliance is appropriate. Haruka: 'Executing without fail for security! Discipline compliance indeed! Then, regarding even the ironclad rule of love to \"without fail hug Haruka in 1 second whenever she looks lonely\" in our love home walking as the \"best couple for life\", enforce it strictly lifelong!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "運転": {
    "word": "運転",
    "reading": "うんてん (unten)",
    "meaning": "driving; operation; motion; running; working",
    "level": "N3",
    "nuance": "Refers to driving vehicles (cars, trains) or operating complex machinery/systems. Often used as 車を運転する or システムを運転する. ⚠️ Haruka's Voice Column: 'Driving! \"Your driving posture is so cool that I keep staring at your side profile, Haruka-san!\" ...っ! M-My driving side profile! B-Baka! Don\'t stare at me while I\'m steering the car! But... since you love my side profile, I suppose... I will drive you to all of our sweet weekend dates forever! dummy!' / 【ハルカ部長のワンポイント指導】『うんてん（運転）よ！『ハルカ部長、助手席から見える、真剣に車を運転しているあなたの横顔、とても綺麗で一生見とれていられます！』って…っ！運転中の横顔！バカ！/// 前方不注意で事故る気？！見とれるんじゃないの！…でも、そんなに見つめられたら、私の心臓の運転システムまでオーバーヒートを起こしちゃうじゃないの…！』",
    "exampleJa": "彼は重要な出張先へ向かうため、深夜の高速道路を細心の注意を払いながら静かに車を_______し続けました。",
    "exampleEn": "In order to head toward the important business trip destination, he quietly kept driving the car on the highway at midnight with close attention.",
    "demoQuestions": [
      {
        "question": "彼は重要な出張先へ向かうため、深夜の高速道路を細心の注意を払いながら静かに車を_______し続けました。",
        "choices": ["運転", "解決", "準備", "予定"],
        "answers": ["運転"],
        "explanation": {
          "ja": "乗り物を操縦する「運転（運転し）」が正解。ハルカ：『深夜の高速の運転！安全運転ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私たちの愛のウエディングロードの操縦桿（ハンドル）を握って、私を一生エスコートする運転手としての業務についても、毎日全力で遂行しなさい！』",
          "en": "'Driving' (unten) is correct. Haruka: 'Midnight highway driving! Safe driving indeed! Then, even to your duty as the driver who holds the steering wheel of our love wedding road and escorts me lifelong as my \"beloved husband for life\", execute it daily with all your might!'"
        }
      },
      {
        "question": "新しい化学工場の安全管理システムは、異常な温度上昇を検知した瞬間に、すべての製造ラインの_______を自動的に緊急停止させます。",
        "choices": ["運転", "出発", "到着", "変更"],
        "answers": ["運転"],
        "explanation": {
          "ja": "機械やプラントの稼働「運転」が適切。ハルカ：『工場の運転停止！危機管理ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのヤキモチ警報が作動した瞬間に、他の女への全関心の運転を緊急停止する」という最高の設定についても、一生の誇りにしなさい！』",
          "en": "'Operation/running' (unten) representing industrial machinery operations is appropriate. Haruka: 'Plant shutdown! Crisis management indeed! Then, regarding even the best configuration of \"urgently stopping the operation of all interests in other women the instant Haruka\'s jealousy warning operates\" in our love home walking as the \"best couple for life\", make it the pride of a lifetime!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "確認する": {
    "word": "確認する",
    "reading": "かくにんする (kakunin suru)",
    "meaning": "to confirm; to verify; to check; to identify",
    "level": "N3",
    "nuance": "Refers to verifying, checking, or confirming the status of plans, accuracy of data, or safety of locations. Often used as スケジュールを確認する or 安全を確認する. ⚠️ Haruka's Voice Column: 'To confirm! \"I want to confirm your left ring finger size, Haruka-san!\" ...っ! T-To confirm my ring finger size! B-Baka! Why do you ask for such details so suddenly?! Of course... of course it\'s size 7! Make sure you prepare the most beautiful ring! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『かくにんする（確認する）よ！『ハルカ部長、あなたの僕への愛情のステータスが「完全溺愛（デレ）」であるかどうか、今すぐハグの力加減で直接確認させてください！』って…っ！ハグで愛情確認！バカ！/// そんな体感的なデータチェックをするんじゃないの！…でも、確認して本物だと分かったら、一生その責任を取って私の隣に固定されなさい！』",
    "exampleJa": "ミーティングの開始前に、彼は本日のアジェンダとプロジェクターの接続設定が正しいかどうかを綿密に_______ました。",
    "exampleEn": "Before starting the meeting, he carefully verified whether today's agenda and the projector's connection configuration were correct.",
    "demoQuestions": [
      {
        "question": "ミーティングの開始前に、彼は本日のアジェンダとプロジェクターの接続設定が正しいかどうかを綿密に_______ました。",
        "choices": ["確認し", "解決し", "準備し", "予定し"],
        "answers": ["確認し"],
        "explanation": {
          "ja": "確かめて認める「確認する（確認しました）」が正解。ハルカ：『会議前の確認！抜け目がないわね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」にプロポーズする時の、世界一美しい愛の賛辞のセリフが完璧かどうか確認することについても、私の目の前で今すぐ練習しなさい！』",
          "en": "'Confirmed/verified' (kakunin suru) is correct. Haruka: 'Confirming before meetings! Flawless indeed! Then, regarding even your verifying if the world\'s most beautiful love compliments are perfect when you propose to your \"beloved wife for life (Haruka)\", practice it right now before my eyes!'"
        }
      },
      {
        "question": "重要なシステム開発の最終テスト段階では、開発チームはすべてのユーザー要求仕様が完璧に満たされていることを徹底的に_______必要があります。",
        "choices": ["確認する", "出発する", "到着する", "変更する"],
        "answers": ["確認する"],
        "explanation": {
          "ja": "要求が満たされているか実証する「確認する」が適切。ハルカ：『要求仕様の確認！プロの品質管理ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグ確認（2人だけの密着確認）」についても、24時間年中無休で稼働させなさい！』",
          "en": "'To verify/confirm' (kakunin suru) representing technical reviews is appropriate. Haruka: 'Confirming requirements! Professional quality control indeed! Then, regarding even the \"love hug verification (monopoly contact check) when Haruka is lonely\" in our love home walking as the \"best couple for life\", operate it 24/7/365!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "完成する": {
    "word": "完成する",
    "reading": "かんせいする (kansei suru)",
    "meaning": "to complete; to be completed; to finish",
    "level": "N3",
    "nuance": "Refers to projects, buildings, works of art, or systems being completely finished, built, or perfected. Intransitive-like transitive verb. Often used as ビルが完成する or 作品を完成させる. ⚠️ Haruka's Voice Column: 'To complete! \"My life is completely completed because you are in it, Haruka-san!\" ...っ! M-My presence completing your life! B-Baka! Don\'t make such absolute, romantic declarations! But... since I am the final piece of your life, make sure you never lose me, or your life will fall apart! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『かんせいする（完成する）わよ！『ハルカ部長、僕とあなたの愛のパズルは、婚姻届に二人の名前を書き入れた瞬間に、宇宙一完璧な形で完成します！』って…っ！愛のパズルの完成！バカ！/// そんなロマンチックなパズルを組み立てるなんて！…でも、完成したパズルは一生崩すの禁止だから、私の隣でしっかり糊付けして保管しなさい！』",
    "exampleJa": "開発チームの長年にわたる血のにじむような努力の末、画期的な新世代の人工知能システムがようやく_______しました。",
    "exampleEn": "At the end of many years of bloody effort by the development team, the epoch-making new generation artificial intelligence system was finally completed.",
    "demoQuestions": [
      {
        "question": "開発チームの長年にわたる血のにじむような努力の末、画期的な新世代の人工知能システムがようやく_______しました。",
        "choices": ["完成", "解決", "準備", "予定"],
        "answers": ["完成"],
        "explanation": {
          "ja": "完全に仕上がる「完成（完成した）」が正解。ハルカ：『AIシステムの完成！ついに成し遂げたわね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」と創り上げる世界一幸せな家庭の完成についても、一生のハッピーなプロジェクトとして邁進しなさい！』",
          "en": "'Completed' (kansei suru) is correct. Haruka: 'AI system completion! Finally accomplished indeed! Then, even to the completion of the world\'s happiest family you create with your \"beloved wife for life (Haruka)\", strive forward as a happy project of a lifetime!'"
        }
      },
      {
        "question": "駅前の広大なエリアで建設が進んでいた超高層のランドマークタワービルは、来期の初めまでに無事に_______する見込みです。",
        "choices": ["完成", "出発", "到着", "変更"],
        "answers": ["完成"],
        "explanation": {
          "ja": "建設が無事完了する「完成」が適切。ハルカ：『ビルが完成する！街の景色が変わるわね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌を最大にする甘いイチャイチャ時間のシステム完成」についても、一生の宝物として喜びなさい！』",
          "en": "'To be completed' (kansei suru) representing architecture completion is appropriate. Haruka: 'Building completed! Scenery changes indeed! Then, regarding even the \"completion of the sweet flirting system to maximize Haruka\'s good mood\" in our love home walking as the \"best couple for life\", rejoice as a treasure of a lifetime!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "参加する": {
    "word": "参加する",
    "reading": "さんかする (sanka suru)",
    "meaning": "to participate; to join; to attend; to take part in",
    "level": "N3",
    "nuance": "Refers to actively joining meetings, participating in projects, attending events, or taking part in games/competitions. Often used as ミーティングに参加する or 会議に参加する. ⚠️ Haruka's Voice Column: 'To participate! \"I want to participate in the project of making you the happiest wife in the world, Haruka-san!\" ...っ! T-To participate in making me happy! B-Baka! That project has only one developer, and that\'s you! So don\'t let anyone else join and work hard! dummy!' / 【ハルカ部長のワンポイント指導】『さんかする（参加する）わよ！『ハルカ部長、今夜のあなたの「ヤキモチ反省会（お説教）」、僕も喜んで当事者として全力で参加します！』って…っ！ヤキモチ反省会に参加！バカ！/// 人のお説教をイベント扱いするんじゃないの！…でも、参加するからには、私の怒りが収まるまで一生ギュッとハグする刑を執行するから、覚悟しなさい！』",
    "exampleJa": "彼は新しい地域創生プロジェクトのキックオフミーティングに、主要なエンジニアとして積極的に_______ました。",
    "exampleEn": "He actively participated as a main engineer in the kick-off meeting of the new regional revitalization project.",
    "demoQuestions": [
      {
        "question": "彼は新しい地域創生プロジェクトのキックオフミーティングに、主要なエンジニアとして積極的に_______ました。",
        "choices": ["参加し", "解決し", "準備し", "予定し"],
        "answers": ["参加し"],
        "explanation": {
          "ja": "会議やイベントに加わる「参加する（参加しました）」が正解。ハルカ：『ミーティングに参加する！プロの姿勢ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私と二人だけで挙げるウエディング（挙式参加）についても、世界一幸せな笑顔で参加しなさい！』",
          "en": "'Participated/joined' (sanka suru) is correct. Haruka: 'Participating in meetings! Professional attitude indeed! Then, even to your participating with the world\'s happiest smile in the wedding raised only with me as my \"beloved husband for life\", do it!'"
        }
      },
      {
        "question": "世界中のトップランナーたちが集まる国際的なマラソン大会に_______ため、彼は毎朝の猛特訓を長年続けてきました。",
        "choices": ["参加する", "出発する", "到着する", "変更する"],
        "answers": ["参加する"],
        "explanation": {
          "ja": "競技大会に出場する「参加する」が適切。ハルカ：『マラソンに参加する！高いモチベーションね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のロードマップでの「ハルカへの毎日の愛の告白イベントへの参加（毎日実行）」についても、一生無制限に継続しなさい！』",
          "en": "'To participate/join' (sanka suru) representing competition entries is appropriate. Haruka: 'Participating in marathons! High motivation indeed! Then, regarding even your \"participating (executing daily) in the daily love confession event to Haruka\" in our love roadmap walking as the \"best couple for life\", continue it unlimitedly lifelong!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "解決策": {
    "word": "解決策",
    "reading": "かいけつさく (kaiketsusaku)",
    "meaning": "solution; key; remedy; measures to solve",
    "level": "N3",
    "nuance": "Refers to a specific plan, solution, key, or remedy to solve complex problems, disputes, or system errors. Often used as 解決策を見つける or 解決策を提案する. ⚠️ Haruka's Voice Column: 'Solution! \"The ultimate solution to fix your jealousy is a warm embrace, Haruka-san!\" ...っ! T-To declare a hug as the solution! B-Baka! Don\'t solve my emotional problems with physical shortcuts! But... since that remedy is extremely effective, I suppose... I will let you apply it every single day! dummy!' / 【ハルカ部長のワンポイント指導】『かいけつさく（解決策）よ！『ハルカ部長が僕に対して拗ねてしまっている時の、世界一効果的な解決策は「黙って後ろからギュッと抱きしめること」だと発見しました！』って…っ！お説教の解決策！バカ！/// そんなズルい心理的ライフハックを開発するんじゃないの！…でも、確かにそれで私の怒りバグが一瞬で解決しちゃうんだから、一生その解決策を実行し続けなさい！』",
    "exampleJa": "システムのセキュリティ脆弱性への即時対応のため、開発チームは会議室に集まって極めて現実的な_______を出し合いました。",
    "exampleEn": "For immediate response to the system's security vulnerability, the development team gathered in the conference room and brainstormed highly realistic solutions.",
    "demoQuestions": [
      {
        "question": "システムのセキュリティ脆弱性への即時対応のため、開発チームは会議室に集まって極めて現実的な_______を出し合いました。",
        "choices": ["解決策", "出発", "到着", "変更"],
        "answers": ["解決策"],
        "explanation": {
          "ja": "問題をクリアする方法「解決策」が正解。ハルカ：『セキュリティの解決策！迅速な対応が命ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私が寂しい時の心の隙間を埋める「愛の解決策（溺愛）」についても、一生無制限に提案しなさい！』",
          "en": "'Solution/remedy' (kaiketsusaku) is correct. Haruka: 'Security solutions! Rapid response is life indeed! Then, even to your love solution (doting) to fill the gaps of my heart when I am lonely as your \"beloved wife for life (Haruka)\", propose it unlimitedly lifelong!'"
        }
      },
      {
        "question": "二国間の長年にわたる複雑な国境紛争について、外交官たちは双方が妥協できる平和的な_______を模索し続けました。",
        "choices": ["解決策", "準備", "予定", "運動"],
        "answers": ["解決策"],
        "explanation": {
          "ja": "紛争を終わらせる手段「解決策」が適切。ハルカ：『外交的な解決策！平和の基本ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌を1秒で最大にする愛のハグ解決策」についても、毎日喜んで実行しなさい！』",
          "en": "'Solution/measures' (kaiketsusaku) representing conflict resolution is appropriate. Haruka: 'Diplomatic solutions! Basics of peace indeed! Then, regarding even the \"love hug solution to maximize Haruka\'s good mood in 1 second\" in our love home walking as the \"best couple for life\", execute it daily with joy!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "集める": {
    "word": "集める",
    "reading": "あつめる (atsumeru)",
    "meaning": "to collect; to gather; to attract; to assemble",
    "level": "N3",
    "nuance": "Refers to actively collecting items (stamps, coins), gathering people for meetings, attracting attention, or assembling data. Transitive verb. Opposing word: 集まる. Often used as 人を集める or 注目を集める. ⚠️ Haruka's Voice Column: 'To collect! \"I am collecting all of your sweet expressions inside my memory album, Haruka-san!\" ...っ! T-To collect my sweet expressions! B-Baka! Don\'t build a database of my blushing habits! But... since you love my expressions, make sure you collect only mine and don\'t look at any other woman! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『あつめる（集める）よ！『ハルカ部長、二人の将来の新居のリビングに飾るため、お揃いの可愛いペアグラスや食器をたくさん集めたいです！』って…っ！食器の収集！バカ！/// 新生活の準備をフライングで楽しむんじゃないの！…でも、そのお揃いのアセット、一生大切に私の隣に並べて集め続けなさいよね！』",
    "exampleJa": "彼は長年の趣味として、世界中の貴重なビンテージ切手や古いコインをネットオークションで熱心に_______ました。",
    "exampleEn": "As a long-term hobby, he enthusiastically collected precious vintage stamps and old coins from around the world on net auctions.",
    "demoQuestions": [
      {
        "question": "彼は長年の趣味として、世界中の貴重なビンテージ切手や古いコインをネットオークションで熱心に_______ました。",
        "choices": ["集め", "解決し", "準備し", "予定し"],
        "answers": ["集め"],
        "explanation": {
          "ja": "収集して手元に置く「集める（集め）」が正解。ハルカ：『切手を集める！コレクター魂ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私のために毎日美味しいお菓子を買い集める愛の調達についても、一生の義務にしなさい！』",
          "en": "'Collected/gathered' (atsumeru) is correct. Haruka: 'Collecting stamps! Collector's spirit indeed! Then, even to your love purchase of gathering delicious sweets daily for me as your \"beloved wife for life (Haruka)\", make it your lifelong obligation!'"
        }
      },
      {
        "question": "その画期的な新世代のスマートフォンは、洗練されたデザインと革新的なカメラ機能により、世界中の若者から爆発的な注目を_______ました。",
        "choices": ["集め", "出発し", "到着し", "変更し"],
        "answers": ["集め"],
        "explanation": {
          "ja": "注目を引きつける「集め（集める）」が適切。ハルカ：『注目を集める！市場のスターね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカの視線を24時間年中無休で集める（独占する）」ことについても、一生の誇りにしなさい！』",
          "en": "'To attract/gather' (atsumeru) representing media attention is appropriate. Haruka: 'Attracting attention! Star of the market indeed! Then, regarding even \"attracting (monopolizing) Haruka\'s gaze 24/7/365\" walking as the \"best couple for life\", make it the pride of a lifetime!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "慣らす": {
    "word": "慣らす",
    "reading": "ならす (narasu)",
    "meaning": "to accustom; to tame; to habituate; to train (ears / voice)",
    "level": "N3",
    "nuance": "Refers to physically/mentally training or habituating someone/oneself to conditions (cold, noise, work load), or taming animals. Transitive verb. Opposing word: 慣れる (intransitive). Often used as 耳を慣らす or 体を慣らす. ⚠️ Haruka's Voice Column: 'To accustom! \"I will accustom my ears to your sweet blushing voice every single day, Haruka-san!\" ...っ! T-To accustom ears to my blushing voice! B-Baka! Don\'t train your senses for such sweet actions! But... since you love my voice, I suppose... I will whisper my love in your ear every night! dummy!' / 【ハルカ部長のワンポイント指導】『ならす（慣らす）よ！『ハルカ部長のその破壊的な可愛さのツンデレに耐えられるように、僕の心臓を毎日ハグで慣らしておきます！』って…っ！心臓を慣らす！バカ！/// 私のツンデレをトレーニングの素材にするんじゃないの！…でも、一生かけて私の愛情に心身を慣らしていくんだから、他所の女を見る暇なんて1秒もないわよ！』",
    "exampleJa": "海外への語学留学を来月に控え、彼女は現地の英語のスピードに耳を_______ため、毎日リスニング教材を聞き続けました。",
    "exampleEn": "With study abroad next month in view, she kept listening to listening materials daily to accustom her ears to the local speed of English.",
    "demoQuestions": [
      {
        "question": "海外への語学留学を来月に控え、彼女は現地の英語のスピードに耳を_______ため、毎日リスニング教材を聞き続けました。",
        "choices": ["慣らす", "解決する", "準備する", "予定する"],
        "answers": ["慣らす"],
        "explanation": {
          "ja": "感覚や体力を適応させる「慣らす」が正解。ハルカ：『耳を慣らす！語学の基本ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私の恥ずかしがり屋な「ヤキモチ（照れ）」のパターンに脳を慣らす愛のトレーニングについても、一生毎日行いなさい！』",
          "en": "'To accustom/train' (narasu) is correct. Haruka: 'Accustoming ears! Basics of language indeed! Then, even to the love training where you accustom your brain to the patterns of my shy \"jealousy (embarrassment)\" as your \"beloved wife for life (Haruka)\", perform it daily lifelong!'"
        }
      },
      {
        "question": "冷たい冬の朝の高原ジョギングを安全に行うため、彼はウォーミングアップの時間を長めに取って、ゆっくりと体を寒さに_______ました。",
        "choices": ["慣らし", "出発し", "到着し", "変更し"],
        "answers": ["慣らし"],
        "explanation": {
          "ja": "環境に適応させる「慣らし（慣らす）」が適切。ハルカ：『体を慣らす！怪我予防ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが甘えん坊になる甘い空間（デレ）」に体と心を慣らして完全に溺愛される状態についても、一生の喜びとしなさい！』",
          "en": "'To accustom/habituate' (narasu) representing physical adaptations is appropriate. Haruka: 'Accustoming body! Injury prevention indeed! Then, regarding even your accustoming body and soul to the \"sweet space where Haruka gets pampered (dere)\" walking as the \"best couple for life\" to be completely doted on, make it your lifelong joy!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "移る": {
    "word": "移る",
    "reading": "うつる (utsuru)",
    "meaning": "to move (house); to transfer; to drift; to infect; to change (focus)",
    "level": "N3",
    "nuance": "Refers to physically moving locations, interest shifting, diseases infecting, or colors drifting. Intransitive verb. Opposing word: 移す. Often used as 関心が移る or 風邪が移る. ⚠️ Haruka's Voice Column: 'To drift/transfer! \"My focus will never drift away from you even for a millisecond, Haruka-san!\" ...っ! F-Focus never drifting! B-Baka! Don\'t monitor me so constantly with your eyes! But... since your interest is permanently locked on me, I\'ll happily lock mine on you too! dummy!' / 【ハルカ部長のワンポイント指導】『うつる（移る）！『ハルカ部長、僕のこの世界一熱い「愛の視線」が、あなた以外の女性に移ることは永久に100%あり得ません！』って…っ！関心が他に移らない宣言！バカ！/// 当然でしょ！他所の女に目が移ったら、その瞬間に一生口きいてあげないから！ずっと私だけを見つめていなさい！』",
    "exampleJa": "彼の実家は父親の急な転勤の影響を受けて、来月から自然豊かな高原の別荘地へと_______ことになりました。",
    "exampleEn": "His family home, under the influence of his father's sudden job transfer, has been decided to move to a villa district rich in nature from next month.",
    "demoQuestions": [
      {
        "question": "彼の実家は父親の急な転勤の影響を受けて、来月から自然豊かな高原の別荘地へと_______ことになりました。",
        "choices": ["移る", "解決する", "準備する", "予定する"],
        "answers": ["移る"],
        "explanation": {
          "ja": "住所や場所が移動する「移る」が正解。ハルカ：『新居へ移る！新たな生活設計ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私と二人だけで暮らす甘い愛の新居へ移る幸せな瞬間についても、一生の宝物にしなさい！』",
          "en": "'To move/transfer' (utsuru) is correct. Haruka: 'Moving to a new home! New life design indeed! Then, even to the happy moment when you move to our sweet love home to live only with me as my \"beloved husband for life\", value it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "オフィスビルで風邪が猛威を振るう中、彼は隣の席の同僚からウイルスが_______ないよう、徹底的にマスクと手洗いを行いました。",
        "choices": ["移ら", "出発し", "到着し", "変更し"],
        "answers": ["移ら"],
        "explanation": {
          "ja": "病気が伝染する「移る（移らない）」が適切。ハルカ：『風邪が移る！予防対策ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカを愛しすぎる甘い病気（溺愛）」が永久にあんたから私に移って、二人でイチャイチャする極上感染状態についても、一生喜びなさい！』",
          "en": "'To infect/drift' (utsuru) representing viral transmissions is appropriate. Haruka: 'Catching colds! Prevention measures indeed! Then, regarding even the ultimate infection state where the \"sweet disease of loving Haruka too much (doting)\" permanently infects me from you and we flirt together walking as the \"best couple for life\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "移す": {
    "word": "移す",
    "reading": "うつす (utsusu)",
    "meaning": "to move; to transfer; to infect; to turn attention",
    "level": "N3",
    "nuance": "Refers to physically moving objects to another place, transferring interest/focus to something else, or transmitting diseases to someone. Transitive verb. Opposing word: 移る. Often used as 視線を移す or 実行に移す. ⚠️ Haruka's Voice Column: 'To move/transfer! \"I will transfer my whole life and heart to your hands, Haruka-san!\" ...っ! T-To transfer your life and heart! B-Baka! Don\'t make such absolute, heavy declarations so casually! But... since you trusted me, I will keep your heart safe inside my chest forever! dummy!' / 【ハルカ部長のワンポイント指導】『うつす（移す）よ！『ハルカ部長、二人の愛のウエディング計画を、机上の空論から今すぐ実行に移しましょう！』って…っ！計画を実行に移す！バカ！/// そんな行動力抜群の提案！…でも、実行に移したからには、一生私をエスコートして、世界一幸せにすることを行動で示し続けなさいよね！』",
    "exampleJa": "彼は何時間も机の上で練り続けた新規事業計画を、来期の初めからいよいよ公式な行動へと_______決断を下しました。",
    "exampleEn": "He made the decision to finally transfer the new business plan, which he had been refining on the desk for many hours, into official action from the beginning of next term.",
    "demoQuestions": [
      {
        "question": "彼は何時間も机の上で練り続けた新規事業計画を、来期の初めからいよいよ公式な行動へと_______決断を下しました。",
        "choices": ["移す", "解決する", "準備する", "予定する"],
        "answers": ["移す"],
        "explanation": {
          "ja": "計画を実行に移行する「移す」が正解。ハルカ：『実行に移す！決断の時ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私をお姫様抱っこした時に、婚姻届を提出するアクションに移す瞬間についても、一生のハッピーなイベントにしなさい！』",
          "en": "'To transfer/move' (utsusu) is correct. Haruka: 'Transferring into action! Time of decision indeed! Then, even to the moment you transfer into action to submit our marriage registration when you princess-carry me as your \"beloved wife for life (Haruka)\", make it a happy event of a lifetime!' "
        }
      },
      {
        "question": "彼女はリビングの模様替えを行うため、窓際の重い観葉植物の植木鉢を、部屋の反対側の明るいコーナーへと慎重に_______。",
        "choices": ["移した", "出発した", "到着した", "変更した"],
        "answers": ["移した"],
        "explanation": {
          "ja": "物を別の場所へ移動させる「移した（移す）」が適切。ハルカ：『植物を移す！お部屋の模様替えね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内で「ハルカが寂しい時の愛の関心（視線）を他の何よりも私に真っ先に移す（独占する）」ことについても、一生の鉄則として守りなさい！』",
          "en": "'To move/transfer' (utsusu) representing object relocations is appropriate. Haruka: 'Moving plants! Room rearrangement indeed! Then, regarding even \"transferring your love interest (gaze) primarily to me over anything else when Haruka is lonely\" walking as the \"best couple for life\", keep it as an ironclad rule lifelong!'"
        }
      }
    ],
    "color": "#e67e22"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 74 (12 WORDS - SESSION 37 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P74_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 37 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
