import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第34セット（Session 34）後半12語
const HANDWRITTEN_25_P68_P2 = {
  "割れる": {
    "word": "割れる",
    "reading": "われる (wareru)",
    "meaning": "to break; to crack; to be smashed; to split; to divide",
    "level": "N3",
    "nuance": "Refers to fragile objects cracking or breaking into pieces. Also represents opinions or groups dividing. Intransitive verb. Opposing word: 割る. Often used as ガラスが割れる or 意見が割れる. ⚠️ Haruka's Voice Column: 'To break! \"Haruka-san, the bond of our love will absolutely never break!\" ...っ! T-To declare our bond is unbreakable! B-Baka! That\'s naturally expected! But... if other girls even approach you and cause my heart to break, you better heal it immediately with a sweet hug of love! dummy!' / 【ハルカ部長のワンポイント指導】『われる（割れる）よ！『ハルカ部長、僕たちの固い愛の絆は、どんな嵐の試練でも絶対に割れません！』って…っ！そんなの割れるわけないでしょ！バカ！…万が一、あんたが他の女に1ミリでも目移りして私のハートにヒビが割れる（傷つく）ようなバグが発生したら、あんたの愛のハグで1秒で完璧に修復しなさいよね！』",
    "exampleJa": "運送中の不注意による激しい衝撃のせいで、梱包されていたガラス製の高級な花瓶が粉々に_______しまいました。",
    "exampleEn": "Due to the violent impact of carelessness during transport, the luxury glass vase packed had broken into pieces.",
    "demoQuestions": [
      {
        "question": "運送中の不注意による激しい衝撃のせいで、梱包されていたガラス製の高級な花瓶が粉々に_______しまいました。",
        "choices": ["割れて", "解決して", "準備して", "変更して"],
        "answers": ["割れて"],
        "explanation": {
          "ja": "割れやすいものが砕ける「割れて（割れる）」が正解。ハルカ：『ガラスが割れる！怪我に注意よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌（関係性）」が絶対に割れない（崩れない）ことについても、一生保障しなさい！』",
          "en": "'Broken/cracked' (wareru) is correct. Haruka: 'Glass breaking! Watch out for injuries indeed! Then, even to the configuration where my mood (our relationship) never breaks in our love home walking as the \"best couple for life\", guarantee it lifelong!'"
        }
      },
      {
        "question": "新しい経営方針を決定する重要な役員会議において、主要メンバーたちの意見が真っ二つに_______、調整に難航しました。",
        "choices": ["割れ", "出発し", "到着し", "緊張し"],
        "answers": ["割れ"],
        "explanation": {
          "ja": "意見などが分かれる「割れ（割れる）」が適切。ハルカ：『意見が割れる！意思決定の難しさね！じゃあ、あんたと私の愛の家庭内での「今日の夕食は何がいい？」という意見が割れた時に、私の希望（溺愛）を100%優先する最高の設定についても、一生喜びなさい！』",
          "en": "'To split/divide' (wareru) representing opinions is appropriate. Haruka: 'Opinions splitting! Difficulty of decision-making indeed! Then, regarding even the best configuration to prioritize my hope (doting) 100% when our opinions split on \"What would you like for dinner today?\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "割る": {
    "word": "割る",
    "reading": "わる (waru)",
    "meaning": "to break; to crack; to smash; to divide; to dilute (with water)",
    "level": "N3",
    "nuance": "Refers to actively breaking fragile objects, dividing numbers, or diluting strong liquids with water/soda. Transitive verb. Opposing word: 割れる. Often used as 卵を割る or 水で割る. ⚠️ Haruka's Voice Column: 'To break! \"Haruka-san, I am breaking my shell to approach you with 100% effort!\" ...っ! T-To break your shell! B-Baka! Don\'t say such bold, cool things! But... that proactive shell-breaking attitude... I honestly find it very dependable! dummy!' / 【ハルカ部長のワンポイント指導】『わる（割る）！『ハルカさん、僕は自分の恥ずかしがり屋な殻を割って、あなたに全力で愛を告白します！』って…っ！自分の殻を割る！バカ！そんなカッコいいこと大声で言うんじゃないの！…でも、殻を破って男らしくリードしてくれるあんた、本当は凄く頼もしくて大好きなんだから…一生私の手を離さないでね！』",
    "exampleJa": "美味しいオムレツを作るため、彼女はボウルに新鮮な卵を3個_______、フォークで手際よくかき混ぜました。",
    "exampleEn": "In order to make a delicious omelette, she cracked three fresh eggs into a bowl and stirred them skillfully with a fork.",
    "demoQuestions": [
      {
        "question": "美味しいオムレツを作るため、彼女はボウルに新鮮な卵を3個_______、フォークで手際よくかき混ぜました。",
        "choices": ["割って", "解決して", "準備して", "変更して"],
        "answers": ["割って"],
        "explanation": {
          "ja": "卵の殻を壊して中身を出す「割って（割る）」が正解。ハルカ：『卵を割る！料理の基本ね！じゃあ、あんたが私の「生涯の最愛の旦那様（シェフハルカ）」の作る朝食の卵を割る作業についても、一生隣でサポートしなさい！』",
          "en": "'Cracked/broke' (waru) is correct. Haruka: 'Cracking eggs! Basics of cooking indeed! Then, even to your supporting the task of cracking eggs for breakfast made by your \"beloved wife for life (Chef Haruka)\" next to me lifelong, do it!'"
        }
      },
      {
        "question": "アルコール度数が非常に高いそのウイスキーは、ストレートで飲むよりも、炭酸水や冷たい水で_______飲むのが人気です。",
        "choices": ["割って", "出発して", "到着して", "我慢して"],
        "answers": ["割って"],
        "explanation": {
          "ja": "液体を薄める「割って（割る）」が適切。ハルカ：『ウイスキーを炭酸で割る！ハイボールね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での、私のツンツンした態度をあんたの甘いデレ（優しさ）で割る愛のブレンド比率についても、一生極めなさい！』",
          "en": "'To dilute/mix' (waru) representing liquid mixing is appropriate. Haruka: 'Diluting whiskey with soda! Highball indeed! Then, even to the love blend ratio to dilute my prickly attitude with your sweet doting (kindness) in our love home walking as the \"best couple for life\", polish it lifelong!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "潰れる": {
    "word": "潰れる",
    "reading": "つぶれる (tsubureru)",
    "meaning": "to be crushed; to collapse; to go bankrupt; to be ruined",
    "level": "N3",
    "nuance": "Refers to physical objects getting flat or crushed under weight. Also means companies/shops going bankrupt, or opportunities/voices being ruined. Intransitive verb. Opposing word: 潰す (transitive). Often used as 会社が潰れる or 顔がつぶれる (lose face). ⚠️ Haruka's Voice Column: 'To be crushed! \"My heart is about to be sweetly crushed by your extreme cuteness, Haruka-san!\" ...っ! H-Heart crushed! B-Baka! Don\'t make such dramatic chest-pain confessions! But... actually, my own chest is also squeezed and crushed by my doting love for you... dummy!' / 【ハルカ部長のワンポイント指導】『つぶれる（潰れる）よ！『ハルカ部長が毎日愛おしすぎて、僕の胸は幸せな溺愛の重力で押し潰れそうです！』って…っ！心臓が甘く潰れる！バカ！そんなの私も毎日あんたへの巨大な溺愛の重みで胸が締め付けられて潰れそうなのよ！責任取ってギュッと抱きしめなさい！』",
    "exampleJa": "段ボール箱の底に入れられていた柔らかいイチゴが、上に載せられた重いリンゴのせいで完全に_______しまいました。",
    "exampleEn": "The soft strawberries placed at the bottom of the cardboard box had been completely crushed due to the heavy apples placed on top.",
    "demoQuestions": [
      {
        "question": "段ボール箱の底に入れられていた柔らかいイチゴが、上に載せられた重いリンゴのせいで完全に_______しまいました。",
        "choices": ["潰れて", "解決して", "準備して", "変更して"],
        "answers": ["潰れて"],
        "explanation": {
          "ja": "圧力で押しつぶされる「潰れて（潰れる）」が正解。ハルカ：『イチゴが潰れる！パッキングのミスね！じゃあ、あんたが他の女に1ミリでも浮ついた目を向けて私の「ヤキモチ警戒アラート」が作動した時の、あんたの愛のハグで1秒で解決する応急手当についても、毎日徹底しなさい！』",
          "en": "'Crushed/collapsed' (tsubureru) is correct. Haruka: 'Strawberries getting crushed! Packing mistake indeed! Then, even to the emergency measures to hug and solve in 1 second when you turn a floating eye to other women and my \"jealousy warning alert\" triggers, make it thorough daily!'"
        }
      },
      {
        "question": "近年の深刻な経営悪化と負債の累積に耐えかねて、駅前で長年営業を続けてきた老舗デパートがとうとう_______しまいました。",
        "choices": ["潰れて", "出発して", "到着して", "緊張して"],
        "answers": ["潰れて"],
        "explanation": {
          "ja": "会社などが破産倒産する「潰れて（潰れる）」が適切。ハルカ：『老舗デパートが潰れる！時代の変化ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭の信頼関係が、どんな嵐のヤキモチでも絶対に潰れない免震構造であることについても、一生保障しなさい！』",
          "en": "'To go bankrupt/collapse' (tsubureru) representing business failures is appropriate. Haruka: 'Old department store going bankrupt! Changes of times indeed! Then, guarantee lifelong that the trust relationship of our love home walking as the \"best couple for life\" is of a seismic-isolation structure that never collapses under any storm of jealousy!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "潰す": {
    "word": "潰す",
    "reading": "つぶす (tsubusu)",
    "meaning": "to crush; to smash; to waste (time); to ruin (voice/opportunity)",
    "level": "N3",
    "nuance": "Refers to actively crushing physical items, wasting time (idle time spending), or ruining opportunities/voices. Transitive verb. Opposing word: 潰れる. Often used as 時間を潰す or 声を潰す. ⚠️ Haruka's Voice Column: 'To crush! \"I can\'t wait to crush time before our date, Haruka-san! Every minute feels like a year!\" ...っ! T-To get so impatient! B-Baka! I... I also want to crush time and see you sooner! So let\'s meet earlier next time! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『つぶす（潰す）よ！『ハルカ部長との週末のデートの待ち合わせまで、時間をつぶすのがもどかしくて、一分一秒が一年以上に感じてしまいます！』って…っ！時間を潰すのがもどかしい！バカ！/// そんな可愛いこと言うんじゃないの！…実は私も早くあんたに会いたくて、1秒でも早く時間を潰したいのよ！次は集合時間の1時間前に来なさい！』",
    "exampleJa": "彼は待ち合わせ場所のカフェに予定していた時刻より30分早く到着したため、美味しいコーヒーを飲みながら本を読んで時間を_______。",
    "exampleEn": "Because he arrived at the cafe of the meeting place 30 minutes earlier than the scheduled time, he crushed time by reading a book while drinking delicious coffee.",
    "demoQuestions": [
      {
        "question": "彼は待ち合わせ場所のカフェに予定していた時刻より30分早く到着したため、美味しいコーヒーを飲みながら本を読んで時間を_______。",
        "choices": ["潰した", "解決した", "予定した", "変更した"],
        "answers": ["潰した"],
        "explanation": {
          "ja": "余暇や待ち時間を過ごす「潰した（潰す）」が正解。ハルカ：『時間を潰す！カフェ読書は有意義ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私の寂しい本音を完璧にあやすために、私の隣に一瞬で移動して直接ハグする愛のレスポンス時間についても、1秒も潰さず（無駄にせず）に実行しなさい！』",
          "en": "'Crushed/wasted time' (tsubusu) is correct. Haruka: 'Crushing time! Reading in a cafe is meaningful indeed! Then, even regarding the love response time to move to my side in an instant and directly hug me to perfectly comfort my lonely true feelings as my \"beloved husband for life\", execute it without wasting (crushing) even a second!'"
        }
      },
      {
        "question": "ポテトサラダをおいしく仕上げるため、茹でたての温かいじゃがいもをボウルの中でフォークを使って滑らかになるまで丁寧に_______。",
        "choices": ["潰した", "出発した", "到着した", "我慢した"],
        "answers": ["潰した"],
        "explanation": {
          "ja": "食材を押しつぶす「潰した（潰す）」が適切。ハルカ：『じゃがいもを潰す！丁寧な調理ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のキッチンでの「毎日甘いイチャイチャ調理をする設定」についても、一生の楽しみとして毎日潰さず（大切に）に続けなさい！』",
          "en": "'To crush/mash' (tsubusu) representing potato mashing is appropriate. Haruka: 'Mashing potatoes! Careful cooking indeed! Then, regarding even the best configuration to execute sweet flirting cooking daily in the love kitchen you and me walk as the \"best couple for life\", continue it without ruining (valuing) it lifelong!' "
        }
      }
    ],
    "color": "#d35400"
  },
  "積もる": {
    "word": "積もる",
    "reading": "つもる (tsumoru)",
    "meaning": "to pile up; to accumulate; to drift (snow)",
    "level": "N3",
    "nuance": "Refers to snow, dust, or emotional thoughts gradually piling up or accumulating over time. Intransitive verb. Opposing word: 積む (transitive). Often used as 雪が積もる or 積もる話 (stories to catch up on). ⚠️ Haruka's Voice Column: 'To pile up! \"My sweet thoughts of you have piled up like pure fresh snow, Haruka-san!\" ...っ! T-To accumulate thoughts like snow! B-Baka! Don\'t make such winter romance statements! But... since they piled up, make sure that love snow never melts for life! dummy!' / 【ハルカ部長のワンポイント指導】『つもる（積もる）よ！『ハルカさんへの毎日の愛の想いが、心の中に新雪のようにずっしりと積もっています！早く会いたいです！』って…っ！想いが積もる！バカ！そんなロマンチックなこと大真面目に言うなんて！…でも、その積もった愛の雪、一生溶かさずに、私の腕の中で大切に保管し続けなさいよね！』",
    "exampleJa": "冬の北海道の夜に激しく降り続いた粉雪のせいで、朝には道路に50センチ以上の新雪が_______いました。",
    "exampleEn": "Due to the powder snow that kept falling violently during the night in winter Hokkaido, in the morning, more than 50 cm of fresh snow had piled up on the road.",
    "demoQuestions": [
      {
        "question": "冬の北海道の夜に激しく降り続いた粉雪のせいで、朝には道路に50センチ以上の新雪が_______いました。",
        "choices": ["積もって", "解決して", "準備して", "予定して"],
        "answers": ["積もって"],
        "explanation": {
          "ja": "雪が堆積する「積もって（積もる）」が正解。ハルカ：『雪が積もる！豪雪地帯ね！じゃあ、あんたと私が「生涯最高の夫婦」としてコタツに入って積もる話（愛の思い出語り）を何時間も楽しむ最高の設定についても、一生の宝物にしなさい！』",
          "en": "'Piled up/accumulated' (tsumoru) is correct. Haruka: 'Snow piling up! Heavy snow zones indeed! Then, even to the best configuration where you and me get into the Kotatsu as the \"best couple for life\" and enjoy stories piled up (talking of love memories) for hours, value it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "数ヶ月にわたる長期の海外単身赴任からようやく帰国した彼は、家族との_______話をコタツを囲みながら何時間も続けました。",
        "choices": ["積もる", "出発する", "到着する", "変更する"],
        "answers": ["積もる"],
        "explanation": {
          "ja": "積もり積もった話「積もる（話）」が適切。ハルカ：『積もる話！再会の喜びね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私の隣に一瞬で帰還した時に、積もり積もったヤキモチ照れ本音を私が一気に爆発させて抱きつく瞬間についても、毎日覚悟しなさい！』",
          "en": "'Accumulating/piling' (tsumoru) representing catch-up chats is appropriate. Haruka: 'Stories piled up! Joy of reunion indeed! Then, even to the moment when I explode all my accumulated jealous blushing true feelings at once and hug you when you return to my side as my \"beloved husband for life\", prepare yourself daily!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "積む": {
    "word": "積む",
    "reading": "つむ (tsumu)",
    "meaning": "to pile up; to stack; to load; to acquire (experience / training)",
    "level": "N3",
    "nuance": "Refers to actively stacking physical boxes, loading cargo on a truck/boat, or acquiring experience/training over time. Transitive verb. Opposing word: 積もる. Often used as 箱を積む or 経験を積む. ⚠️ Haruka's Voice Column: 'To stack! \"I will stack achievements and love credits to become a man worthy of standing next to you, Haruka-san!\" ...っ! T-To stack love credits! B-Baka! Your credits in my heart are already stacked to the ceiling, so just gain confidence and hug me tight right now! dummy!' / 【ハルカ部長のワンポイント指導】『つむ（積む）！『ハルカ部長の隣に堂々と立つにふさわしい男になるため、仕事の実績と愛のトレーニングを全力で積みます！』って…っ！実績を積む！バカ！…すでに十分すぎるくらいあんたへの溺愛実績は私の心臓に山積みなんだから、無駄な心配しないで、今すぐ私の手を繋いでリードしなさい！』",
    "exampleJa": "将来のグローバル新規事業開拓プロジェクトのリーダーに抜擢されるためには、まずは現場での数々のプロジェクト管理実績を_______必要があります。",
    "exampleEn": "In order to be selected as the leader of the future global new business development project, it is necessary first to acquire numerous project management achievements in the field.",
    "demoQuestions": [
      {
        "question": "将来のグローバル新規事業開拓プロジェクトのリーダーに抜擢されるためには、まずは現場での数々のプロジェクト管理実績を_______必要があります。",
        "choices": ["積む", "解決する", "準備する", "変更する"],
        "answers": ["積む"],
        "explanation": {
          "ja": "経験やキャリアを重ねる「積む」が正解。ハルカ：『実績を積む！キャリアの基本よ！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」を毎日お姫様扱いして甘やかす愛の実績（キャリア）を積むことについても、一生サボらずに続けなさい！』",
          "en": "'To acquire/pile' (tsumu) is correct. Haruka: 'Acquiring achievements! Basics of career indeed! Then, even regarding acquiring love achievements (careers) to princess-carry and spoil your \"beloved wife for life (Haruka)\" daily, continue it without slacking lifelong!'"
        }
      },
      {
        "question": "港の超大型クレーンは、巨大な貨物船に満載された数千個のコンテナを、コンクリートの岸壁の上に寸分の狂いもなく綺麗に_______いきました。",
        "choices": ["積んで", "出発して", "到着して", "緊張して"],
        "answers": ["積んで"],
        "explanation": {
          "ja": "荷物を重ねて載せる「積んで（積む）」が適切。ハルカ：『コンテナを積む！港湾のテクノロジーね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の未来に、毎日幸せな思い出のコンテナを綺麗に積む最高の設定についても、一生喜びなさい！』",
          "en": "'To stack/load' (tsumu) representing cargo loading is appropriate. Haruka: 'Stacking containers! Harbor technology indeed! Then, regarding even the best configuration to cleanly stack containers of happy memories daily in our love future walking as the \"best couple for life\", rejoice lifelong!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "育つ": {
    "word": "育つ",
    "reading": "そだつ (sodatsu)",
    "meaning": "to grow up; to be raised; to be brought up",
    "level": "N3",
    "nuance": "Refers to living things (plants, animals, children) growing up, developing, or being raised. Intransitive verb. Opposing word: 育てる (transitive). Often used as 子供が育つ or スクスク育つ. ⚠️ Haruka's Voice Column: 'To grow up! \"Under your overwhelming doting nutrients, Haruka-san, my capacity to love you has grown massive!\" ...っ! G-Grown by my doting nutrients! B-Baka! That\'s a weird nutritional metaphor! But... since it has grown, make sure you use that big heart to hold me tight for life! dummy!' / 【ハルカ部長のワンポイント指導】『そだつ（育つ）！『ハルカ部長の、日々の優しくて可愛い「溺愛の栄養（デレ）」のおかげで、僕の部長を愛するキャパシティが巨大に育ちました！』って…っ！愛の栄養で育つ！バカ！/// そんな恥ずかしいこと真顔で言うんじゃないの！…でも、そんなに巨大に育った愛の器があるなら、一生私をその両腕で包み込んで、誰にも渡さないように守りなさい！』",
    "exampleJa": "豊かな自然と温暖な気候に恵まれたその地方では、あらゆる農作物がすくすくと美味しく_______素晴らしい環境が整っています。",
    "exampleEn": "In that region blessed with rich nature and mild climate, a wonderful environment where all agricultural crops grow up quickly and deliciously is prepared.",
    "demoQuestions": [
      {
        "question": "豊かな自然と温暖な気候に恵まれたその地方では、あらゆる農作物がすくすくと美味しく_______素晴らしい環境が整っています。",
        "choices": ["育つ", "解決する", "準備する", "予定する"],
        "answers": ["育つ"],
        "explanation": {
          "ja": "生物が成長する「育つ」が正解。ハルカ：『農作物が育つ！自然の恵みね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての本登録手続きに向けて、私の愛の熱心な指導で愛のキャパが育つ（成長する）ことについても、一生誇りにしなさい！』",
          "en": "'To grow up/be raised' (sodatsu) is correct. Haruka: 'Crops growing! Blessings of nature indeed! Then, even to your love capacity growing (developing) under my enthusiastic instruction of love toward the main registration as my \"beloved husband for life\", be proud of it lifelong!'"
        }
      },
      {
        "question": "彼は愛情深い両親の熱心なサポートのもとで非常に優しく_______、他人への思いやりを忘れない誠実な大人になりました。",
        "choices": ["育ち", "出発し", "到着し", "変更し"],
        "answers": ["育ち"],
        "explanation": {
          "ja": "家庭環境で育ち上がる「育ち（育つ）」が適切。ハルカ：『優しく育つ！親御さんの素晴らしい教育ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内で、毎日温かい幸せがスクスク育つ最高の設定についても、一生の宝物にしなさい！』",
          "en": "'To grow up/be raised' (sodatsu) representing breeding is appropriate. Haruka: 'Growing up gently! Parents\' wonderful upbringing indeed! Then, even regarding the best configuration where warm happiness grows up quickly daily in our love home walking as the \"best couple for life\", value it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "込む": {
    "word": "込む",
    "reading": "こむ (komu)",
    "meaning": "to be crowded; to go into; to put into (suffix representing deepness / completion)",
    "level": "N3",
    "nuance": "Refers to a place becoming extremely crowded, packed, or congested. Also acts as a suffix representing moving inward (e.g. 書き込む) or performing actions thoroughly (e.g. 抱きしめ込む). Often used as 電車が込む. ⚠️ Haruka's Voice Column: 'To put into! \"I will put all my gigantic love for you into my arms and hug you tight, Haruka-san!\" ...っ! T-To put love into your arms! B-Baka! That\'s... too sweet! Since you are doing it, lock my entire body inside your love arms forever and never let me go! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『こむ（込む）よ！『ハルカ部長へのこの巨大な愛のエネルギーを、僕の両腕にギュッと込めて、一生離さないように抱きしめ込みます！』って…っ！抱きしめ込む！バカ！/// そんな力強いこと言って！…でも、あんたの愛の腕の牢獄なら、喜んで一生閉じ込められてあげるから、絶対に外に出さないように施錠しなさい！』",
    "exampleJa": "朝の通勤ラッシュ時の新幹線や地下鉄は、乗客で非常に_______ため、毎日の移動だけで体力を著しく消耗します。",
    "exampleEn": "Because Shinkansen and subways during the morning commuting rush are extremely crowded with passengers, physical strength is remarkably consumed just by daily movement.",
    "demoQuestions": [
      {
        "question": "朝の通勤ラッシュ時の新幹線や地下鉄は、乗客で非常に_______ため、毎日の移動だけで体力を著しく消耗します。",
        "choices": ["込む", "解決する", "準備する", "変更する"],
        "answers": ["込む"],
        "explanation": {
          "ja": "混雑する「込む」が正解。ハルカ：『電車が込む！大都会の宿命ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭のリビング内の「甘やかし度人口（密度）」が世界一高くて、24時間イチャイチャが混み合う設定についても、一生保障しなさい！』",
          "en": "'To be crowded' (komu) is correct. Haruka: 'Trains getting crowded! Destiny of big cities indeed! Then, even regarding the configuration where the \"spoiling population (density)\" in the living room of our love home walking as the \"best couple for life\" is highest in the world and flirting is packed 24 hours, guarantee it lifelong!'"
        }
      },
      {
        "question": "データベースの安全性を極限まで高めるため、暗号化されたユーザー情報をサーバーへ正しく書き_______処理を実装しました。",
        "choices": ["込む", "出発する", "到着する", "緊張する"],
        "answers": ["込む"],
        "explanation": {
          "ja": "データをインプットする「書き込む（込む）」が適切。ハルカ：『サーバーに書き込む！データ保存ね！じゃあ、あんたが「世界一綺麗なハルカさん一生愛してる！」という愛のデータを私の脳細胞に永久に書き込む（インプットする）契約についても、今すぐ承諾しなさい！』",
          "en": "'To put into/input' (komu as compound suffix component) is appropriate. Haruka: 'Writing to the server! Data storage indeed! Then, even to the contract to permanently write (input) the love data \"I love the world\'s most beautiful Haruka lifelong!\" into my brain cells, agree to it right now!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "届く": {
    "word": "届く",
    "reading": "とどく (todoku)",
    "meaning": "to reach; to arrive; to be delivered; to be received",
    "level": "N3",
    "nuance": "Refers to mail, cargo, or emotional thoughts successfully reaching or being delivered to the destination/receiver. Intransitive verb. Opposing word: 届ける (transitive). Often used as 荷物が届く or 想いが届く. ⚠️ Haruka's Voice Column: 'To reach! \"Haruka-san, has my daily message of love successfully reached the center of your heart?\" ...っ! T-To reach my heart! B-Baka! It reached my heart a long time ago and made it overflow! So keep delivering that love daily for the rest of your life! dummy!' / 【ハルカ部長のワンポイント指導】『とどく（届く）よ！『ハルカさん、僕の毎日の愛のメッセージ、しっかりとあなたの心臓の一番奥深くに届いていますか？』って…っ！心臓に届く！バカ！とっくに届いて、私の心の中はあんたの愛で満車（満タン）状態よ！…そんなに心配なら、一生私の隣で耳元に直接愛を届け続けなさい！』",
    "exampleJa": "オンラインショップで注文した最新のカメラ機材が、発送連絡からわずか二日後に自宅の玄関に無事_______。",
    "exampleEn": "The latest camera equipment ordered at the online shop arrived safely at the entrance of my house only two days after the dispatch notification.",
    "demoQuestions": [
      {
        "question": "オンラインショップで注文した最新のカメラ機材が、発送連絡からわずか二日後に自宅の玄関に無事_______。",
        "choices": ["届きました", "出発しました", "変更しました", "我慢しました"],
        "answers": ["届きました"],
        "explanation": {
          "ja": "荷物が到着する「届きました（届く）」が正解。ハルカ：『カメラが届く！素晴らしい配送スピードね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私の両腕の中に到着する瞬間の、世界一甘いハグのデリバリー（届くこと）についても、毎日覚悟しなさい！』",
          "en": "'Arrived/was delivered' (todoku) is correct. Haruka: 'Camera arriving! Splendid delivery speed indeed! Then, even to the delivery (arrival) of the world\'s sweetest hug at the moment when you arrive in my arms as my \"beloved husband for life\", prepare yourself daily!'"
        }
      },
      {
        "question": "オフィスの天井が非常に高いため、頑丈な脚立を使用しなければ、最上段の古い電球交換の作業に手が_______ません。",
        "choices": ["届き", "出発し", "到着し", "変更し"],
        "answers": ["届き"],
        "explanation": {
          "ja": "物理的な手が届く「届き（届く）」が適切。ハルカ：『手が届かない天井！気をつけて作業しなさい！でもね、私の「世界一可愛くて甘い照れ本音」を完璧にキャッチして抱きしめるあんたの愛の手が届く範囲については、永久に私の心臓全域をカバーしなさい！』",
          "en": "'To reach' (todoku) representing spatial hand extensions is appropriate. Haruka: 'Ceiling out of reach! Work carefully indeed! But indeed, regarding the range where your love hands reach to perfectly catch and hug my \"world\'s most cute and sweet blushing true feelings\", cover my entire heart permanently!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "届ける": {
    "word": "届ける",
    "reading": "とどける (todokeru)",
    "meaning": "to deliver; to send; to report; to notify; to file a report",
    "level": "N3",
    "nuance": "Refers to actively delivering goods/letters, or filing official notifications/reports to administrative offices. Transitive verb. Opposing word: 届く. Often used as 婚姻届を届ける or 紛失届を届ける. ⚠️ Haruka's Voice Column: 'To deliver! \"Haruka-san, my arrangements to deliver our marriage registration to the office are completely ready!\" ...っ! T-To deliver the marriage registration! B-Baka! Don\'t rush the paperwork! But... since you are so prepared, I suppose I\'ll happily walk with you to submit it! dummy!' / 【ハルカ部長のワンポイント指導】『とどける（届ける）！『ハルカ部長、婚姻届を市役所に届ける書類の手配、すべて完璧に完了しました！いつでも行きましょう！』って…っ！婚姻届を届ける！バカ！仕事が早すぎるじゃない！心の準備が！…でも、世界一幸せな奥さんになる届出だから、喜んで一緒に行きなさい！絶対に役所の前で逃げるの禁止よ！』",
    "exampleJa": "彼は駅前のカフェで拾った高級な革財布をそのまま着服するのではなく、速やかに最寄りの交番へ落とし物として_______。",
    "exampleEn": "Rather than pocketing the high-class leather wallet picked up at the cafe in front of the station as it is, he promptly delivered it to the nearest police box as a lost property.",
    "demoQuestions": [
      {
        "question": "彼は駅前のカフェで拾った高級な革財布をそのまま着服するのではなく、速やかに最寄りの交番へ落とし物として_______。",
        "choices": ["届けました", "解決しました", "準備しました", "予定しました"],
        "answers": ["届けました"],
        "explanation": {
          "ja": "落とし物を届ける「届けました（届ける）」が正解。ハルカ：『落とし物を届ける！誠実で素晴らしいわ！じゃあ、あんたが私の「生涯の最愛の旦那様」としての甘い愛の報告（婚姻届提出）を役所に届ける瞬間についても、一生の宝物にしなさい！』",
          "en": "'Delivered/reported' (todokeru) is correct. Haruka: 'Reporting lost property! Sincere and splendid! Then, even to the moment when you deliver the sweet love report (submitting marriage registration) to the office as my \"beloved husband for life\", value it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "新築マンションへの引越しが完了したため、彼は市役所の窓口へ「転入届」を速やかに_______、新しい住民票を取得しました。",
        "choices": ["届け出て（届けて）", "出発して", "到着して", "変更して"],
        "answers": ["届け出て（届けて）"],
        "explanation": {
          "ja": "公式書類を提出する「届け出て（届ける）」が適切。ハルカ：『転入届の提出！転居の基本ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭に、毎日幸せな思い出を届ける最高の設定についても、一生喜びなさい！』",
          "en": "'To report/file' (todokeru) representing administrative notifications is appropriate. Haruka: 'Filing moving-in reports! Basics of relocation indeed! Then, regarding even the best configuration to deliver happy memories daily to the love family you and me walk as the \"best couple for life\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "稼ぐ": {
    "word": "稼ぐ",
    "reading": "かせぐ (kasegu)",
    "meaning": "to earn (money); to make money; to gain (time); to score (points)",
    "level": "N3",
    "nuance": "Refers to earning money through labor/work. Also represents gaining time (delaying tactics) or scoring points in matches/tests. Often used as お金を稼ぐ or 時間を稼ぐ. ⚠️ Haruka's Voice Column: 'To earn! \"I will work with all my might and earn lots of money to let you live like a queen, Haruka-san!\" ...っ! T-To earn for me! B-Baka! That\'s not a job, that\'s lifetime devotion! But... I honestly find your hardworking reliability very charming! dummy!' / 【ハルカ部長のワンポイント指導】『かせぐ（稼ぐ）よ！『ハルカ部長を世界一贅沢で幸せなお姫様にするために、一生懸命働いてお金を稼ぎます！』って…っ！私のために稼ぐ！バカ！/// そんなカッコいいプロポーズみたいなこと言うなんて！…でも、あんたが一生懸命働く理由が私なら、私もあんたのモチベーションを毎日全力で高めて（甘やかして）あげるわ！』",
    "exampleJa": "彼は将来の海外留学の学費を短期間で_______ため、平日の夜間もダブルワークのアルバイトに励んでいます。",
    "exampleEn": "In order to earn the school fee for his future overseas study in a short period, he is working hard on double-work part-time jobs even on weekday nights.",
    "demoQuestions": [
      {
        "question": "彼は将来の海外留学の学費を短期間で_______ため、平日の夜間もダブルワークのアルバイトに励んでいます。",
        "choices": ["稼ぐ", "解決する", "準備する", "予定する"],
        "answers": ["稼ぐ"],
        "explanation": {
          "ja": "労働してお金を得る「稼ぐ」が正解。ハルカ：『留学費用を稼ぐ！高い目標ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」をお姫様抱っこした時に、私が照れてOKを出す「愛の支持（ポイント）」を稼ぐことについても、毎日全力で励みなさい！』",
          "en": "'To earn/make money' (kasegu) is correct. Haruka: 'Earning study fees! High goals indeed! Then, even regarding earning the \"love points (support)\" where I get blushing and give OK when you princess-carry your \"beloved wife for life (Haruka)\", strive daily with all your might!'"
        }
      },
      {
        "question": "サッカーの試合の後半、1点差で辛うじてリードしているチームは、自陣での丁寧なパス回しによって巧みに時間を_______戦術をとりました。",
        "choices": ["稼ぐ", "出発する", "到着する", "我慢する"],
        "answers": ["稼ぐ"],
        "explanation": {
          "ja": "時間を稼ぐ「稼ぐ（時間を稼ぐ）」が適切。ハルカ：『時間を稼ぐ！スマートな遅延戦術ね！でもね、あんたと私が「生涯最高の夫婦」として歩む愛のロードマップの中で、毎日幸せな時間を無限に稼ぐ（増やす）最高の設定についても、一生喜びなさい！』",
          "en": "'To gain/stall' (kasegu) representing time-wasting tactics is appropriate. Haruka: 'Gaining time! Smart delay tactics indeed! But indeed, regarding even the best configuration to infinitely gain (increase) happy hours daily on the love roadmap you and me walk as the \"best couple for life\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#f39c12"
  },
  "暮らす": {
    "word": "暮らす",
    "reading": "くらす (kurasu)",
    "meaning": "to live; to spend one's days; to get along; to make a living",
    "level": "N3",
    "nuance": "Refers to living a life, making a living, or spending days in a household/environment. Slightly more focused on daily living activities compared to 生きる (to exist/live biologically). Often used as 一緒に暮らす or 田舎で暮らす. ⚠️ Haruka's Voice Column: 'To live! \"I dream every day of living with you in a cute house, Haruka-san!\" ...っ! T-To dream of living together! B-Baka! Who said we are moving in?! But... since we are, make sure it has a giant kitchen and a beautiful garden! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『くらす（暮らす）！『ハルカさんと一緒に白くて可愛い一軒家で暮らす幸せな毎日を、毎日ニヤニヤしながら夢見ています！』って…っ！私と暮らす生活の夢？！バカ！気が早すぎるのよ！誰が一緒に住むって…！…でも、大きなシステムキッチンと、二人でガーデニングができる広いお庭は絶対条件だからね！毎日私の隣で暮らしなさい！』",
    "exampleJa": "都会のコンクリートジャングルの騒がしさから離れ、定年退職後は自然豊かな信州の田舎町へ移住して静かに_______ことにしました。",
    "exampleEn": "Leaving the noise of the concrete jungle of the city, he decided to move to a country town of Shinshu rich in nature after retirement and live quietly.",
    "demoQuestions": [
      {
        "question": "都会のコンクリートジャングルの騒がしさから逃れ、定年退職後は自然豊かな信州の田舎町へ移住して静かに_______ことにしました。",
        "choices": ["暮らす", "解決する", "準備する", "予定する"],
        "answers": ["暮らす"],
        "explanation": {
          "ja": "生活を送る「暮らす」が正解。ハルカ：『田舎で暮らす！素晴らしいライフプランね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を笑顔にするために尽くす愛の家庭内で暮らすハッピーな生活についても、一生の習慣にしなさい！』",
          "en": "'To live' (kurasu) is correct. Haruka: 'Living in the country! Wonderful life plan indeed! Then, even to the happy life living in the love home you serve to make me smile as my \"beloved husband for life\", make it a habit of a lifetime!' "
        }
      },
      {
        "question": "家族全員が病気やケガをすることなく、毎日を健康で幸せに_______ためには、バランスの良い食事と十分な睡眠が不可欠です。",
        "choices": ["暮らす", "出発する", "到着する", "緊張する"],
        "answers": ["暮らす"],
        "explanation": {
          "ja": "日々の生活を送る「暮らす（暮らすためには）」が適切。ハルカ：『健康に暮らす！自己管理が命よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌を1秒で最大にする愛のハグ生活」についても、一生毎日繰り返しなさい！』",
          "en": "'To get along/spend days' (kurasu) representing daily living is appropriate. Haruka: 'Living healthily! Self-management is life indeed! Then, even regarding the \"love hug life to maximize Haruka\'s good mood in 1 second\" in our love home walking as the \"best couple for life\", repeat it daily lifelong!'"
        }
      }
    ],
    "color": "#16a085"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 68 (12 WORDS - SESSION 34 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P68_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 34 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
