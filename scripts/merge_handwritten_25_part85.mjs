import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第43セット（Session 43）前半13語
const HANDWRITTEN_25_P85_P1 = {
  "終える": {
    "word": "終える",
    "reading": "おえる (oeru)",
    "meaning": "to finish; to complete; to end",
    "level": "N3",
    "nuance": "Refers to actively finishing a project phase, completing code implementation, or ending a date/work day. Transitive verb. Opposing word: 始める. Often used as 仕事を終える or 開発を終える. ⚠️ Haruka's Voice Column: 'To finish! \"I want to finish my search for the perfect partner because I found you, Haruka-san!\" ...っ! Finishing the search for a partner! B-Baka! Don\'t make such dramatic, romantic exit statements! But... since you finished your search with me, make sure you never look at anyone else! dummy!' / 【ハルカ部長のワンポイント指導】『おえる（終える）よ！『ハルカ部長、今日のハードな開発残業を終えたら、駅前のイルミネーションロードを二人で手を繋いで歩いて帰りましょう！』って…っ！仕事を終えた後のデート！バカ！/// どさくさに紛れてロマンチックな帰路を提案するんじゃないの！…でも、冷たい風が吹くから、私の手を絶対に離さずに温め続けなさい！』",
    "exampleJa": "彼は徹底的なテスト検証作業を全て首尾よく_______、新規システムのデプロイ準備を完璧に整えました。",
    "exampleEn": "He successfully finished all the thorough test verification work and perfectly arranged the deployment preparation of the new system.",
    "demoQuestions": [
      {
        "question": "彼は徹底的なテスト検証作業を全て首尾よく_______、新規システムのデプロイ準備を完璧に整えました。",
        "choices": ["終え", "解決し", "準備し", "予定し"],
        "answers": ["終え"],
        "explanation": {
          "ja": "作業を完了させる「終える（終え/終えて）」が正解。ハルカ：『テストを終える！リリースの最終段階ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、毎日の仕事を早く終えて私の待つ愛の我が家へ一直線にダッシュして帰ることについても、一生の義務にしなさい！』",
          "en": "'Finished/completed' (oeru) is correct. Haruka: 'Finishing tests! The final stage of release indeed! Then, regarding even your quickly finishing daily work and dashing straight back to our love home where I wait in the new life as my \"beloved husband for life\", make it a lifelong obligation!'"
        }
      },
      {
        "question": "「この極秘開発プロジェクトの第1フェーズの要件定義を_______前に、必ずクライアントとの合意形成ドキュメントを再精査してください」とリーダーが指示しました。",
        "choices": ["終える", "出発する", "到着する", "変更する"],
        "answers": ["終える"],
        "explanation": {
          "ja": "フェーズを完了する「終える」が適切。ハルカ：『フェーズを終える！マイルストーンの達成ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカをご機嫌にするための毎日のデレハグミッション（毎日完璧に終える）」についても、一生徹底しなさい！』",
          "en": "'To finish/complete' (oeru) representing phase completion is appropriate. Haruka: 'Finishing phases! Milestone achievement indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong \"the daily love hug mission to make Haruka happy (perfectly finished daily)\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "焼く": {
    "word": "焼く",
    "reading": "やく (yaku)",
    "meaning": "to bake; to grill; to toast; to burn; to capture (on CD/DVD); to be jealous",
    "level": "N3",
    "nuance": "Refers to cooking food (baking bread, grilling meat, toasting), burning objects, capturing data on media, or abstractly being jealous (ヤキモチを焼く). Transitive verb. Opposing word: 凍らせる. Often used as パンを焼く or ヤキモチを焼く. ⚠️ Haruka's Voice Column: 'To bake/grill/jealous! \"I only want to eat the delicious cookies you bake, Haruka-san!\" ...っ! Cookies I bake! B-Baka! Don\'t make such cute Newlywed kitchen requests! But... since you like my baking, I suppose... I will bake for you every single weekend! dummy!' / 【ハルカ部長のワンポイント指導】『やく（焼く）よ！『ハルカ部長、僕が他の女子社員と仕事の話をしていただけで、そんなにわかりやすくヤキモチを焼いて（焼いて）くれるなんて、本当に愛おしすぎます！』って…っ！ヤキモチを焼く！バカ！/// べ、別にヤキモチなんて焼いてないわよ！ただあんたが他の女にヘラヘラ笑いかけてるのが気に入らないだけ！…一生私だけにデレデレしなさい！』",
    "exampleJa": "彼は週末の趣味である休日の朝食づくりのため、キッチンでお洒落なトースターを使ってアツアツの食パンを_______ました。",
    "exampleEn": "For his weekend hobby of making holiday breakfast, he toasted hot sliced bread using a stylish toaster in the kitchen.",
    "demoQuestions": [
      {
        "question": "彼は週末の趣味である休日の朝食づくりのため、キッチンでお洒落なトースターを使ってアツアツの食パンを_______ました。",
        "choices": ["焼き", "解決し", "準備し", "予定し"],
        "answers": ["焼き"],
        "explanation": {
          "ja": "パンなどを加熱調理する「焼く（焼き/焼きました）」が正解。ハルカ：『パンを焼く！香ばしい朝ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」のために、毎朝美味しいトーストを焼いてベッドまで運ぶ愛のサービスについても、一生のライフワークにしなさい！』",
          "en": "'Toasted/baked' (yaku) is correct. Haruka: 'Toasting bread! Savory mornings indeed! Then, regarding even your love service of baking delicious toast and carrying it to the bed daily for your \"beloved wife for life (Haruka)\", make it your lifelong lifework!'"
        }
      },
      {
        "question": "「彼が他の部署の女性と親しげに談笑している姿を目撃した瞬間、彼女は自分でも驚くほど激しい嫉妬（ヤキモチ）を_______しまいました」と彼は微笑んで語りました。",
        "choices": ["焼いて", "出発して", "到着して", "変更して"],
        "answers": ["焼いて"],
        "explanation": {
          "ja": "嫉妬する様子「ヤキモチを焼く（焼いて）」が適切。ハルカ：『ヤキモチを焼く！愛の深さのバロメーターね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチを焼いた時の冷却ハグ（1秒で甘々にデレるハグ）」を毎日喜んで実行しなさい！』",
          "en": "'Jealous/burning' (yaku) representing jealous feelings is appropriate. Haruka: 'Being jealous! Barometer of love depth indeed! Then, walking as the \"best couple for life\", execute daily with joy \"cooling hugs when Haruka is jealous (hugs to melt sweet in 1 second)\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "焼ける": {
    "word": "焼ける",
    "reading": "やける (yakeru)",
    "meaning": "to be baked; to be grilled; to be burned; to be sunburned; to be jealous",
    "level": "N3",
    "nuance": "Refers to food being fully baked/grilled, houses burning down, skin getting sunburned, or abstractly being jealous (ヤキモチが焼ける). Intransitive verb. Opposing word: 凍る. Often used as 肉が焼ける or ヤキモチが焼ける. ⚠️ Haruka's Voice Column: 'To be baked/jealous! \"The smell of delicious meat being grilled makes me think of our happy future dining table, Haruka-san!\" ...っ! Grill smell and dining table! B-Baka! Don\'t make such detailed domestic home plans over BBQ! But... since you like it, I will make sure our dining table is always warm! dummy!' / 【ハルカ部長のワンポイント指導】『やける（焼ける）よ！『ハルカ部長、僕がお弁当のクッキーを美味しいと褒めるたびに、あなたの照れ隠しのほっぺが真っ赤に焼ける（紅潮する）の、世界一可愛いです！』って…っ！ほっぺが焼ける！バカ！/// クッキーのオーブン熱が顔に移っただけよ！…でも、そんなに私の赤面が好きなら、一生私の隣でその可愛い照れ顔を独占して守り続けなさい！』",
    "exampleJa": "オーブンから香ばしいバターの香りが漂い始め、彼女の手作りの特製アップルパイが見事に_______のを確認しました。",
    "exampleEn": "A savory butter aroma began to drift from the oven, and she confirmed that her handmade special apple pie was excellently baked.",
    "demoQuestions": [
      {
        "question": "オーブンから香ばしいバターの香りが漂い始め、彼女の手作りの特製アップルパイが見事に_______のを確認しました。",
        "choices": ["焼けた", "解決した", "準備した", "予定した"],
        "answers": ["焼けた"],
        "explanation": {
          "ja": "食材が加熱されて完成する「焼ける（焼けた）」が正解。ハルカ：『パイが焼けた！美味しいティータイムね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私の手作りアップルパイを、世界一美味しいと大絶賛して完食することについても、一生の義務にしなさい！』",
          "en": "'Baked/grilled' (yakeru) is correct. Haruka: 'Pies baked! Delectable tea time indeed! Then, regarding even your highly praising and finishing completely my handmade apple pie as the sweetest in the world as your \"beloved wife for life (Haruka)\", make it a lifelong obligation!'"
        }
      },
      {
        "question": "「夏の強い日差しを直接浴び続けた結果、彼の両肩の肌は真っ赤に_______しまい、数日間はヒリヒリとした痛みに悩まされました」と彼は語りました。",
        "choices": ["焼けて", "出発して", "到着して", "変更して"],
        "answers": ["焼けて"],
        "explanation": {
          "ja": "皮膚が日焼けする「焼ける（焼けて）」が適切。ハルカ：『日焼けで焼ける！紫外線対策が必要ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの熱烈な愛情ビームで、あんたのハートが永久に焦げて焼ける」嬉しい設定についても、一生維持しなさい！』",
          "en": "'Sunburned/baked' (yakeru) representing physical skin heat reactions is appropriate. Haruka: 'Sunburned skin! UV protection needed indeed! Then, walking as the \"best couple for life\", maintain lifelong even the happy configuration of \"your heart being permanently scorched and burned by passionate love beams for Haruka\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "呼ぶ": {
    "word": "呼ぶ",
    "reading": "よぶ (yobu)",
    "meaning": "to call; to summon; to invite; to attract",
    "level": "N3",
    "nuance": "Refers to calling someone's name, summoning a taxi/doctor, inviting guests, or attracting attention/success. Often used as 名前を呼ぶ or タクシーを呼ぶ. ⚠️ Haruka's Voice Column: 'To call/summon! \"I want to call you 'Haruka' without any formal titles when we are alone, Haruka-san!\" ...っ! C-Calling me 'Haruka' without titles! B-Baka! Don\'t request such sweet nickname privileges so suddenly! But... since we are alone, I suppose... you can call my name as much as you want! dummy!' / 【ハルカ部長のワンポイント指導】『よぶ（呼ぶ）よ！『ハルカ部長、将来の新婚生活では、オフィスの呼び方ではなく『ハルカ』と愛を込めてファーストネームで呼ばせて（呼びたい）いただきます！』って…っ！名前で呼ぶ！バカ！/// 何フライングの甘い呼び捨て計画を提案してるのよ！…でも、あんたの優しい声で『ハルカ』って呼ばれるの、世界一幸せだから、一生の義務にしなさい！』",
    "exampleJa": "彼は重要な取引先との打ち合わせに遅れないよう、ホテルのロビーでフロントスタッフにスマートにタクシーを_______もらいました。",
    "exampleEn": "In order not to be late for the meeting with the important client, he smartly had the front staff call a taxi in the lobby of the hotel.",
    "demoQuestions": [
      {
        "question": "彼は重要な取引先との打ち合わせに遅れないよう、ホテルのロビーでフロントスタッフにスマートにタクシーを_______もらいました。",
        "choices": ["呼んで", "解決して", "準備して", "予定して"],
        "answers": ["呼んで"],
        "explanation": {
          "ja": "乗り物や人を呼び出す「呼ぶ（呼んで）」が正解。ハルカ：『タクシーを呼ぶ！ビジネスの迅速な移動ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私が寂しくて拗ねた時に、私の名前を優しく呼んで即座に抱きしめることについても、一生の義務にしなさい！』",
          "en": "'Call/summon' (yobu) is correct. Haruka: 'Calling a taxi! Swift movement of business indeed! Then, regarding even your gently calling my name and instantly hugging me when I am lonely and sulky in the new life as my \"beloved husband for life\", make it a lifelong obligation!'"
        }
      },
      {
        "question": "「この画期的な新世代Webシステムのリリースは、IT業界全体に大きな感動とイノベーションの嵐を_______ことが確実視されています」とアナリストが発表しました。",
        "choices": ["呼ぶ", "出発する", "到着する", "変更する"],
        "answers": ["呼ぶ"],
        "explanation": {
          "ja": "結果や反響を引き起こす・招く「呼ぶ（呼び起こす/呼ぶ）」が適切。ハルカ：『嵐を呼ぶイノベーション！素晴らしい反響ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカからの熱烈なハグと甘いキス（毎日何度も呼び起こす）」についても、毎日一生徹底しなさい！』",
          "en": "'To attract/call' (yobu) representing response generation is appropriate. Haruka: 'Innovation attracting storms! Wonderful responses indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong \"passionate hugs and sweet kisses from Haruka (summoned multiple times daily)\"!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "笑う": {
    "word": "笑う",
    "reading": "わらう (warau)",
    "meaning": "to laugh; to smile; to giggle; to ridicule",
    "level": "N3",
    "nuance": "Refers to laughing happily, smiling sweetly, giggling in amusement, or abstractly ridicuring. Opposing word: 泣く. Often used as 笑顔で笑う or 声を出して笑う. ⚠️ Haruka's Voice Column: 'To laugh/smile! \"Your beautiful smile is the only source of energy I need, Haruka-san!\" ...っ! My smile is your energy source! B-Baka! Don\'t make such cute, heart-melting observations! But... since my smile makes you happy, I will make sure I smile only for you every single day! dummy!' / 【ハルカ部長のワンポイント指導】『わらう（笑う）よ！『ハルカ部長、僕が冗談を言うたびに、あなたが我慢できずに『ふふっ』と可愛らしく笑う（笑ってくれる）そのお顔、世界一の宝物です！』って…っ！可愛く笑う顔！バカ！/// あんたの冗談がくだらなすぎて笑っちゃっただけよ！…でも、一生私の隣で私をこんなに笑顔で笑わせ続けること、旦那様の永久義務にしなさいよね！』",
    "exampleJa": "チームの厳しいバグ修正が完了した瞬間、メンバーの全員が安堵の表情を見せ、冗談を交わしながら大声で_______ました。",
    "exampleEn": "At the moment the strict bug correction of the team was completed, all members showed expressions of relief and laughed loudly while exchanging jokes.",
    "demoQuestions": [
      {
        "question": "チームの厳しいバグ修正が完了した瞬間、メンバーの全員が安堵の表情を見せ、冗談を交わしながら大声で_______ました。",
        "choices": ["笑い", "解決し", "準備し", "予定し"],
        "answers": ["笑い"],
        "explanation": {
          "ja": "声を出して面白がる・笑顔になる「笑う（笑い/笑いました）」が正解。ハルカ：『大声で笑う！プレッシャーからの解放ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」の毎日の幸せの笑顔を世界一輝かせるために、毎日私を全力で笑わせることについても、一生の義務にしなさい！』",
          "en": "'Laughed/smiled' (warau) is correct. Haruka: 'Laughing out loud! Release from pressure indeed! Then, regarding even your daily making me laugh with all your might to make the daily happy smile of your \"beloved wife for life (Haruka)\" shine the best in the world, make it a lifelong obligation!'"
        }
      },
      {
        "question": "「他人の失敗を決して_______ず、寄り添ってスマートにサポートを提供することが、真の優れたリーダーの資質です」と彼は指導しました。",
        "choices": ["笑わ", "出発し", "到着し", "変更し"],
        "answers": ["笑わ"],
        "explanation": {
          "ja": "嘲笑する「笑う（笑わない）」が適切。ハルカ：『失敗を笑わない！誠実なサポートね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチを焼いて拗ねて甘えた可愛い失敗（絶対に笑わずに抱きしめる）」についても、毎日一生徹底しなさい！』",
          "en": "'To ridicule/laugh at' (warau) representing mocking acts is appropriate. Haruka: 'Not laughing at failures! Sincere support indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong \"Haruka\'s sweet errors of being jealous, sulking, and pampered (hugged tightly without ever laughing at her)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "泣く": {
    "word": "泣く",
    "reading": "なく (naku)",
    "meaning": "to cry; to weep; to sob; to lament",
    "level": "N3",
    "nuance": "Refers to physically crying or weeping due to sadness, joy, frustration, or pain. Opposing word: 笑う. Often used as 嬉し涙で泣く or 悲しくて泣く. ⚠️ Haruka's Voice Column: 'To cry! \"I promise I will never let you cry sad tears, only tears of joy, Haruka-san!\" ...っ! N-Never letting me cry sad tears! B-Baka! Don\'t make such heroic, protective vows so casually! But... since you swore it so seriously, I will trust my tears only to you! dummy!' / 【ハルカ部長のワンポイント指導】『なく（泣く）んじゃないの！『ハルカ部長、プロポーズの時に僕が差し出した指輪の箱を開けた瞬間、あなたが嬉し涙で美しく泣く（泣いてくれた）姿、一生かけて世界一幸せにすると固く心に誓いました！』って…っ！プロポーズで泣く顔！バカ！/// あの瞬間は本当に嬉しすぎて涙が止まらなかったじゃないの！…泣かせた責任を取って、一生私の隣で私を溺愛し続けなさいよね！』",
    "exampleJa": "映画の感動的なラストシーンで、主人公の無罪が証明された瞬間、映画館の多くの観客が静かに_______ました。",
    "exampleEn": "At the touching final scene of the movie, at the moment the protagonist's innocence was proved, many audience in the movie theater cried quietly.",
    "demoQuestions": [
      {
        "question": "映画の感動的なラストシーンで、主人公の無罪が証明された瞬間、映画館の多くの観客が静かに_______ました。",
        "choices": ["泣き", "解決し", "準備し", "予定し"],
        "answers": ["泣き"],
        "explanation": {
          "ja": "感動して涙を流す「泣く（泣き/泣きました）」が正解。ハルカ：『静かに泣く！素晴らしい感動ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私と交わす、世界一甘くて幸せな結婚式で、二人で嬉し涙で泣くその美しい瞬間についても、一生の宝物にしなさい！』",
          "en": "'Cried/wept' (naku) is correct. Haruka: 'Crying quietly! Wonderful touching moments indeed! Then, regarding even that beautiful moment where we both cry with happy tears at the sweetest and happiest wedding ceremony you exchange with your \"beloved wife for life (Haruka)\", value it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "「デリケートなサーバー移行作業の失敗で、数日間の徹夜作業を強いられたエンジニアたちは、悔しさのあまり_______そうな表情でバグを探していました」と同僚が語りました。",
        "choices": ["泣き", "出発し", "到着し", "変更し"],
        "answers": ["泣き"],
        "explanation": {
          "ja": "悔しくて涙が出そうになる「泣く（泣きそうな）」が適切。ハルカ：『泣きそうな表情！厳しいプロジェクトね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチで泣きそうになって拗ねた時の愛のデレチャージ（ハグで解決）」についても、毎日一生徹底しなさい！』",
          "en": "'To cry/sob' (naku) representing tearful states is appropriate. Haruka: 'Tearful expressions! Strict projects indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong \"love dere charges (resolved with hugs) when Haruka is about to cry with jealousy and sulks\"!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "壊す": {
    "word": "壊す",
    "reading": "こわす (kowasu)",
    "meaning": "to break; to destroy; to ruin (health); to wreck",
    "level": "N3",
    "nuance": "Refers to physically breaking objects, destroying structures, ruining one's health (overworking), or wrecking plans/relations. Transitive verb. Opposing word: 直す. Often used as おもちゃを壊す or 体を壊す. ⚠️ Haruka's Voice Column: 'To break/ruin! \"I will never overwork myself and ruin my health, so don\'t worry, Haruka-san!\" ...っ! N-Never ruining your health! B-Baka! Of course you shouldn\'t! I would be... extremely worried if you collapsed! Make sure you rest properly! dummy!' / 【ハルカ部長のワンポイント指導】『こわす（壊す）んじゃないの！『ハルカ部長、あなたの体を温めるための生姜入り特製ハーブティー、毎晩淹れてあげますから、絶対に無理して体を壊さ（壊さない）ないでくださいね！』って…っ！無理して体を壊す！バカ！/// 私の健康をそこまで心配してくれるなんて…優しいじゃない！…でも、あんたのほうが残業で体を壊さないように、私の隣でしっかり癒されなさい！』",
    "exampleJa": "オフィスのレイアウト変更の際、彼は古いデスクの上のデリケートな精密機械の液晶ディスプレイをうっかり_______しまいました。",
    "exampleEn": "During the layout change of the office, he accidentally broke the liquid crystal display of the delicate precision machinery on the old desk.",
    "demoQuestions": [
      {
        "question": "オフィスのレイアウト変更の際、彼は古いデスクの上のデリケートな精密機械の液晶ディスプレイをうっかり_______しまいました。",
        "choices": ["壊して", "解決して", "準備して", "予定して"],
        "answers": ["壊して"],
        "explanation": {
          "ja": "物理的に破壊する「壊す（壊して/壊してしまいました）」が正解。ハルカ：『ディスプレイを壊す！機器の取り扱いは慎重にね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」との愛の強固な絆を1ミリも壊さずに、一生大切に愛し抜くことについても、一生の義務にしなさい！』",
          "en": "'Broke/destroyed' (kowasu) is correct. Haruka: 'Breaking displays! Handle equipment with care indeed! Then, regarding even your never breaking a millimeter the strong love bond with your \"beloved wife for life (Haruka)\" and loving me lifelong, make it a lifelong obligation!'"
        }
      },
      {
        "question": "「深夜までの過酷なシステム障害対応を何日も連続で行うと、自律神経の乱れから睡眠不足になり、大切な体を_______恐れがあります」と医師が警告しました。",
        "choices": ["壊す", "出発する", "到着する", "変更する"],
        "answers": ["壊す"],
        "explanation": {
          "ja": "健康を害する「壊す（体を壊す）」が適切。ハルカ：『健康を壊す！絶対無理は禁物よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカの甘いハグで、あんたの疲れを完全に吹き飛ばして健康（体）を完璧に守る」最高の設定についても、一生維持しなさい！』",
          "en": "'To ruin/break' (kowasu) representing health deterioration is appropriate. Haruka: 'Ruining health! Absolutely no overwork indeed! Then, walking as the \"best couple for life\", lifelong maintain even the best configuration of \"completely blowing away your fatigue with Haruka\'s sweet hugs and perfectly protecting your health (body)\"!' "
        }
      }
    ],
    "color": "#e74c3c"
  },
  "壊れる": {
    "word": "壊れる",
    "reading": "こわれる (kowarelu)",
    "meaning": "to break; to be broken; to break down; to collapse",
    "level": "N3",
    "nuance": "Refers to physical objects breaking, systems breaking down (crashing), or abstractly relations/dreams collapsing. Intransitive verb. Opposing word: 直る. Often used as おもちゃが壊れる or システムが壊れる. ⚠️ Haruka's Voice Column: 'To break down! \"My heart would completely break down if you ever left me, Haruka-san!\" ...っ! H-Heart breaking down! B-Baka! Don\'t make such tragic, emotional collapse hypotheses! As if... I would ever leave my future husband! dummy!' / 【ハルカ部長のワンポイント指導】『こわれる（壊れる）よ！『ハルカ部長、もし僕たちがケンカして愛の関係が壊れそうになったら（壊れたら）、秒速で僕のほうから謝って、全力のハグで修復します！』って…っ！関係が壊れる！バカ！/// 私たちの愛の絆がケンカくらいで壊れるわけないでしょ！でも、その素直な謝罪とハグの決意、一生の宝物にしてあげるわ！』",
    "exampleJa": "オフィスのエアコンが猛暑日の午後に突然_______しまい、室温が急激に上昇して全員が会議室へ避難する事態になりました。",
    "exampleEn": "The air conditioner of the office suddenly broke down on the afternoon of a extremely hot day, and the room temperature rose rapidly, resulting in a situation where all members evacuated to the meeting room.",
    "demoQuestions": [
      {
        "question": "オフィスのエアコンが猛暑日の午後に突然_______しまい、室温が急激に上昇して全員が会議室へ避難する事態になりました。",
        "choices": ["壊れて", "解決して", "準備して", "予定して"],
        "answers": ["壊れて"],
        "explanation": {
          "ja": "機械が故障する「壊れる（壊れて/壊れてしまい）」が正解。ハルカ：『エアコンが壊れる！猛暑の熱中症には注意よ！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私の『拗ねてフリーズしたハート（壊れたフリ）』を、愛のハグで1秒で復旧させることについても、一生の義務にしなさい！』",
          "en": "'Broke down/failed' (koware) is correct. Haruka: 'Air conditioners breaking down! Beware of heatstrokes indeed! Then, regarding even your recovering my \"sulking frozen heart (pretending to be broken)\" in 1 second with love hugs as your \"beloved wife for life (Haruka)\", make it a lifelong obligation!'"
        }
      },
      {
        "question": "「この頑丈な特殊強化プラスチックのケースは、高所からコンクリートの床に落下させても絶対に_______ない耐久性を誇っています」とエンジニアが解説しました。",
        "choices": ["壊れ", "出発し", "到着し", "変更し"],
        "answers": ["壊れ"],
        "explanation": {
          "ja": "物自体が物理的に破損する「壊れる（壊れない）」が適切。ハルカ：『壊れない耐久性！タフな設計ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「お互いへの絶対の愛の誓い（絶対に壊れない）」についても、一生誇らしく守り抜きなさい！』",
          "en": "'To break/be broken' (koware) representing object destruction is appropriate. Haruka: 'Unbreakable durability! Tough design indeed! Then, walking as the \"best couple for life\", proudly protect lifelong even the \"absolute vow of love for each other (never broken)\"!' "
        }
      }
    ],
    "color": "#e74c3c"
  },
  "直す": {
    "word": "直す",
    "reading": "なおす (naosu)",
    "meaning": "to fix; to repair; to correct; to alter; to translate",
    "level": "N3",
    "nuance": "Refers to actively fixing broken items, correcting mistakes in code/writing, altering bad habits, or translating languages. Transitive verb. Opposing word: 壊す. Often used as バグを直す or 姿勢を直す. ⚠️ Haruka's Voice Column: 'To fix/correct! \"Let me correct that cute, slightly askew collar of yours, Haruka-san!\" ...っ! C-Correcting my collar! B-Baka! Don\'t reach out for my neck so suddenly! But... since you fixed it so neatly, I suppose... I will let you check my appearance every single morning! dummy!' / 【ハルカ部長のワンポイント指導】『なおす（直す）よ！『ハルカ部長、あなたの作ってくれた手書き解説の英語のミス、僕の英語力で完璧に直して（直して）おきました！これで完璧です！』って…っ！英語のミスを直す！バカ！/// 私の小さなスペルミスをそんなドヤ顔で修正報告しないの！…でも、私のサポートをそうやってスマートにしてくれるの、本当は凄く頼もしいから、一生私の隣で支え続けなさい！』",
    "exampleJa": "QAテストで検出されたシステムバグを迅速に_______ため、彼は深夜までコードのリファクタリングに集中しました。",
    "exampleEn": "In order to quickly correct the system bug detected in the QA testing, he concentrated on refactoring the code until late at night.",
    "demoQuestions": [
      {
        "question": "QAテストで検出されたシステムバグを迅速に_______ため、彼は深夜までコードのリファクタリングに集中しました。",
        "choices": ["直す", "解決する", "準備する", "予定する"],
        "answers": ["直す"],
        "explanation": {
          "ja": "エラーや破損箇所を修正・修理する「直す」が正解。ハルカ：『バグを直す！迅速なデバッグね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私のちょっとしたご機嫌ナナメ（ヤキモチ等）を愛のハグで完璧に直すことについても、一生の特権にしなさい！』",
          "en": "'To correct/fix' (naosu) is correct. Haruka: 'Correcting bugs! Swift debugging indeed! Then, regarding even your perfectly fixing my slightly bad mood (jealousy, etc.) with love hugs in the new life as my \"beloved husband for life\", make it your lifelong privilege!'"
        }
      },
      {
        "question": "「この英訳されたプレゼンテーション用スライドの不自然な言い回しをスマートな表現に_______よう、翻訳スペシャリストに依頼しました」と彼は語りました。",
        "choices": ["直す", "出発する", "到着する", "変更する"],
        "answers": ["直す"],
        "explanation": {
          "ja": "文章や表現を修正する「直す」が適切。ハルカ：『表現を直す！プロのクオリティね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグ補給（ご機嫌を直すハグ）」についても、毎日一生徹底しなさい！』",
          "en": "'To alter/correct' (naosu) representing textual or behavioral corrections is appropriate. Haruka: 'Correcting expressions! Professional quality indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong \"love hug replenishment when Haruka is lonely (hugs to correct her mood)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "直る": {
    "word": "直る",
    "reading": "なおる (naoru)",
    "meaning": "to be fixed; to be repaired; to be corrected; to get better",
    "level": "N3",
    "nuance": "Refers to physical objects being repaired, code bugs getting fixed, bad habits being corrected, or bad moods getting better. Intransitive verb. Opposing word: 壊れる. Often used as バグが直る or 機嫌が直る. ⚠️ Haruka's Voice Column: 'To be fixed/get better! \"Your bad mood gets better in one second when I hug you, Haruka-san!\" ...っ! Mood getting better with a hug! B-Baka! Don\'t treat my emotions like automatic self-healing systems! But... since your hug is the only cure, make sure you hold me whenever I am sulking! dummy!' / 【ハルカ部長のワンポイント指導】『なおる（直る）よ！『ハルカ部長、あなたのツンツンのご機嫌、僕の甘いおねだりハグによって一瞬で直り（直りました）ましたね！大成功です！』って…っ！ご機嫌が直る！バカ！/// 私の拗ね顔をそんなバグみたいにデバッグ完了報告しないの！…でも、あんたの温もりで心がポカポカになってご機嫌が直るの、本当は凄く幸せだから、一生ハグし続けなさい！』",
    "exampleJa": "システムの安定性が向上し、データベースの応答遅延問題が最適化によって完璧に_______、QAテストがパスしました。",
    "exampleEn": "The stability of the system improved, and the database response delay problem was perfectly fixed by optimization, and the QA testing passed.",
    "demoQuestions": [
      {
        "question": "システムの安定性が向上し、データベースの応答遅延問題が最適化によって完璧に_______、QAテストがパスしました。",
        "choices": ["直り", "解決し", "準備し", "予定し"],
        "answers": ["直り"],
        "explanation": {
          "ja": "不具合や障害が修復される「直る（直り/直りました）」が正解。ハルカ：『バグが直る！最適化の勝利ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私の『寂しさのご機嫌ナナメ』が愛のハグで一瞬で直る嬉しい設定についても、一生の楽しみにしなさい！』",
          "en": "'Fixed/corrected' (naoru) is correct. Haruka: 'Bugs fixed! Triumph of optimization indeed! Then, regarding even the happy configuration where my \"bad mood of loneliness\" is fixed in an instant with love hugs as your \"beloved wife for life (Haruka)\", make it a lifelong joy!'"
        }
      },
      {
        "question": "「彼の姿勢の悪さは、毎日のパーソナルトレーニングによる姿勢矯正の結果、数ヶ月の努力を経て見事に_______ました」とトレーナーが報告しました。",
        "choices": ["直り", "出発し", "到着し", "変更し"],
        "answers": ["直り"],
        "explanation": {
          "ja": "癖や状態が矯正される「直る（直りました）」が適切。ハルカ：『姿勢が直る！努力の結晶ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが拗ねて冷たくなった時の愛のハグ補給（直る）」についても、毎日24時間いつでも喜んで実行しなさい！』",
          "en": "'To be corrected/get better' (naoru) representing state improvements is appropriate. Haruka: 'Posture corrected! Crystal of efforts indeed! Then, walking as the \"best couple for life\", execute daily 24/7 with joy \"love hug replenishment when Haruka is sulky and turned cold (getting better)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "治す": {
    "word": "治す",
    "reading": "なおす (naosu)",
    "meaning": "to cure; to heal; to treat (an illness / wound)",
    "level": "N3",
    "nuance": "Refers to actively curing illnesses, healing wounds, or treating a patient's physical/psychological medical conditions. Transitive verb. Opposing word: 悪化させる. Often used as 病気を治す or 風邪を治す. ⚠️ Haruka's Voice Column: 'To cure/heal! \"I want to heal all of your exhaustion and stress with my loving care, Haruka-san!\" ...っ! Healing exhaustion with care! B-Baka! Don\'t talk like a premium spa therapist! But... since your presence is indeed the best medicine, make sure you stay by my side forever! dummy!' / 【ハルカ部長のワンポイント指導】『なおす（治す）よ！『ハルカ部長、あなたがひいた少しの風邪、僕の特製生姜紅茶と愛の看病で一晩で完璧に治して（治して）みせます！』って…っ！風邪を治す！バカ！/// あんたの看病が温かすぎて風邪の熱だか照れ熱だか分からなくなっちゃうじゃないの！…でも、その不器用な愛の看病、一生私の特権として継続しなさいよね！』",
    "exampleJa": "彼は重要なリリース会議に万全の体調で出席するため、風邪薬を飲んで週末の丸二日間を休養に充て、完全に風邪を_______ました。",
    "exampleEn": "In order to attend the important release meeting in perfect physical condition, he took cold medicine, devoted two full days of the weekend to rest, and completely cured the cold.",
    "demoQuestions": [
      {
        "question": "彼は重要なリリース会議に万全の体調で出席するため、風邪薬を飲んで週末の丸二日間を休養に充て、完全に風邪を_______ました。",
        "choices": ["治し", "解決し", "準備し", "予定し"],
        "answers": ["治し"],
        "explanation": {
          "ja": "病気や怪我を治療する「治す（治し/治しました）」が正解。ハルカ：『風邪を治す！休養が最大の薬よ！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を「世界一幸せな妻」にするために、日々の疲れを愛のハグでスマートに治すことについても、一生のライフワークにしなさい！』",
          "en": "'Cured/healed' (naosu) is correct. Haruka: 'Curing colds! Rest is the best medicine indeed! Then, regarding even your smartly curing daily fatigue with love hugs to make me the \"happiest wife in the world\" as my \"beloved husband for life\", make it your lifelong lifework!'"
        }
      },
      {
        "question": "「この皮膚のデリケートな湿疹トラブルを根本から_______ためには、室内の湿度調整と専門の軟膏を毎日塗ることが推奨されます」と医師が告げました。",
        "choices": ["治す", "出発する", "到着する", "変更する"],
        "answers": ["治す"],
        "explanation": {
          "ja": "怪我や病気を治療する「治す」が適切。ハルカ：『皮膚トラブルを治す！徹底したスキンケアね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチで拗ねてヒートアップした時の愛の冷却措置（治すハグ）」についても、毎日一生徹底しなさい！』",
          "en": "'To cure/treat' (naosu) representing medical treatment acts is appropriate. Haruka: 'Curing skin troubles! Thorough skincare indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong \"love cooling measures when Haruka is jealous and sulky (healing hugs)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "治る": {
    "word": "治る",
    "reading": "なおる (naoru)",
    "meaning": "to get well; to recover; to be cured; to be healed",
    "level": "N3",
    "nuance": "Refers to a person recovering from illness, a cold getting well, or physical wounds being healed. Intransitive verb. Opposing word: 悪化する. Often used as 風邪が治る or 病気が治る. ⚠️ Haruka's Voice Column: 'To get well/recover! \"My heart feels completely healed of any stress the moment I see your face, Haruka-san!\" ...っ! Heart healed seeing my face! B-Baka! Don\'t treat my presence like a clinical healing patch! But... since I am your ultimate remedy, I suppose... I will let you see me whenever you are tired! dummy!' / 【ハルカ部長のワンポイント指導】『なおる（治る）よ！『ハルカ部長、あなたのひいていた風邪がすっかり治り（治りました）、いつもの元気で可愛い怒り顔（ツンツン）が見られて本当に安心しました！』って…っ！風邪が治る！バカ！/// 私の風邪をそこまで心配してたなんて！…心配かけて悪かったわね。でも、治ったからには、また一生全力であんたを甘やかして溺愛してあげるわ！』",
    "exampleJa": "何日もの十分な睡眠と栄養バランスの取れた手作りの食事のおかげで、彼のひどかった風邪の症状は完全に_______ました。",
    "exampleEn": "Thanks to several days of sufficient sleep and nutrition-balanced handmade meals, the symptoms of his severe cold completely got well.",
    "demoQuestions": [
      {
        "question": "何日もの十分な睡眠と栄養バランスの取れた手作りの食事のおかげで、彼のひどかった風邪の症状は完全に_______ました。",
        "choices": ["治り", "解決し", "準備し", "予定し"],
        "answers": ["治り"],
        "explanation": {
          "ja": "病気や怪我が回復する「治る（治り/治りました）」が正解。ハルカ：『風邪が治る！自己管理の勝利ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私のハグによって日々のストレスや疲れが一瞬で治る嬉しい設定についても、一生の楽しみにしなさい！』",
          "en": "'Got well/recovered' (naoru) is correct. Haruka: 'Colds getting well! Triumph of self-management indeed! Then, regarding even the happy configuration where your daily stress and fatigue get well in an instant through my hugs in the new life as my \"beloved husband for life\", make it a lifelong joy!'"
        }
      },
      {
        "question": "「ランニング中に痛めた彼の右足首の怪我は、専門の整形外科での物理療法と適切なリハビリを経て完璧に_______ました」とトレーナーが報告しました。",
        "choices": ["治り", "出発し", "到着し", "変更し"],
        "answers": ["治り"],
        "explanation": {
          "ja": "怪我が完治する「治る（治りました）」が適切。ハルカ：『怪我が治る！忍耐強いリハビリの成果ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグ補給（心が完璧に治る）」についても、毎日一生徹底しなさい！』",
          "en": "'To be cured/healed' (naoru) representing physical healing transitions is appropriate. Haruka: 'Injuries got well! Results of patient rehabilitation indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong \"love hug replenishment when Haruka is lonely (heart perfectly healed)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "戻る": {
    "word": "戻る",
    "reading": "もどる (modoru)",
    "meaning": "to return; to go back; to revert; to recover",
    "level": "N3",
    "nuance": "Refers to physically returning to a location (office/home), reverting system states to a previous commit, or recovering one's normal physical condition. Intransitive verb. Opposing word: 進む. Often used as 会社に戻る or 元に戻る. ⚠️ Haruka's Voice Column: 'To return! \"I will always return straight to your side, no matter where my business takes me, Haruka-san!\" ...っ! Returning straight to my side! B-Baka! Don\'t make such cute, loyal newlywed return declarations! But... since you are coming back, make sure you bring my favorite desserts! dummy!' / 【ハルカ部長のワンポイント指導】『もどる（戻る）よ！『ハルカ部長、急なクライアント訪問を終えて今からオフィスに戻り（戻ります）ます！あなたの可愛い笑顔に早く会いたいです！』って…っ！オフィスに戻る！バカ！/// 外回りから帰ってくるだけでそんなに嬉しそうにチャットを送らないの！…でも、オフィスに戻ってきたら、給湯室でこっそり愛のハグを補充してあげるわ！』",
    "exampleJa": "彼は午後からの急な重要クライアントへの対面訪問を無事に終え、夕方の午後5時頃にスマートにオフィスへ_______ました。",
    "exampleEn": "He successfully finished the sudden face-to-face visit to the important client from the afternoon and returned to the office smartly around 5 p.m. in the evening.",
    "demoQuestions": [
      {
        "question": "彼は午後からの急な重要クライアントへの対面訪問を無事に終え、夕方の午後5時頃にスマートにオフィスへ_______ました。",
        "choices": ["戻り", "解決し", "準備し", "予定し"],
        "answers": ["戻り"],
        "explanation": {
          "ja": "元の場所へ帰る「戻る（戻り/戻りました）」が正解。ハルカ：『オフィスに戻る！直行直帰じゃないのね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私の待つ新居の甘いリビングへ、毎日寄り道せずに真っ直ぐ戻ることについても、一生の義務にしなさい！』",
          "en": "'Returned/went back' (modoru) is correct. Haruka: 'Returning to the office! Not going straight home indeed! Then, regarding even your returning straight to the sweet living room of our new home where I wait as your \"beloved wife for life (Haruka)\" daily without detours, make it a lifelong obligation!'"
        }
      },
      {
        "question": "「データベースのインデックス最適化設定の検証結果が不良であったため、システム管理者は即座に構成パラメーターを前回の安定バージョンに_______ことに決定しました」と報告されました。",
        "choices": ["戻る", "出発する", "到着する", "変更する"],
        "answers": ["戻る"],
        "explanation": {
          "ja": "以前の状態に復元する「戻る（戻す/戻る）」が適切。ハルカ：『安定バージョンに戻る！迅速なフォールバックね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しくて拗ねて冷たくなった時の愛のご機嫌復旧（秒速で甘々に戻る）」についても、一生の宝物にしなさい！』",
          "en": "'To return/revert' (modoru) representing status regression is appropriate. Haruka: 'Reverting to stable versions! Swift fallback indeed! Then, walking as the \"best couple for life\", value lifelong even \"love mood recovery when Haruka is lonely, sulky, and turned cold (returning to sweet in an instant)\"!' "
        }
      }
    ],
    "color": "#3498db"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 85 (13 WORDS - SESSION 43 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P85_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 43 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
