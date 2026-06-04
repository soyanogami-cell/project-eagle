import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第36セット（Session 36）前半13語
const HANDWRITTEN_25_P71_P1 = {
  "頼む": {
    "word": "頼む",
    "reading": "たのむ (tanomu)",
    "meaning": "to request; to ask; to entrust; to call (a taxi)",
    "level": "N3",
    "nuance": "Refers to asking someone to do a favor, ordering food, calling for help/taxis, or requesting someone's hand. Often used as お願いを頼む or 一生を頼む. ⚠️ Haruka's Voice Column: 'To request! \"Haruka-san, I am requesting your hand in marriage for the rest of my life!\" ...っ! T-To request my hand! B-Baka! Why do you make such a massive request so formally?! Of course my answer is yes! I\'ll protect your life forever! dummy!' / 【ハルカ部長のワンポイント指導】『たのむ（頼む）よ！『ハルカ部長、僕の一生の幸せを、あなたに直接頼みます！僕の奥さんになってください！』って…っ！一生の幸せの依頼！バカ！/// そんな重大なお願いをさらっと言うなんて！…でも、頼まれたからには、世界一甘くて幸せな人生を保証してあげるから、覚悟しなさい！』",
    "exampleJa": "彼は重要なプロジェクトの資料作成を、最も信頼している優秀な部下に「時間をかけて丁寧に仕上げてほしい」と_______ました。",
    "exampleEn": "He requested his most trusted and excellent subordinate to create the important project materials, saying 'I want you to finish it carefully taking time'.",
    "demoQuestions": [
      {
        "question": "彼は重要なプロジェクトの資料作成を、最も信頼している優秀な部下に「時間をかけて丁寧に仕上げてほしい」と_______ました。",
        "choices": ["頼み", "解決し", "準備し", "予定し"],
        "answers": ["頼み"],
        "explanation": {
          "ja": "用事を依頼する「頼む（頼み）」が正解。ハルカ：『部下に頼む！信頼の証ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私に一生愛のハグを頼むことについても、毎日無制限に引き受けてあげるわ！』",
          "en": "'Requested/asked' (tanomu) is correct. Haruka: 'Requesting subordinates! Proof of trust indeed! Then, regarding even your requesting daily love hugs from me as your \"beloved wife for life (Haruka)\", I shall accept it unlimitedly daily!'"
        }
      },
      {
        "question": "オフィスビルを出た夕方、激しい雨が降り始めたので、彼はスマートフォンを使って配車アプリでタクシーを急いで_______。",
        "choices": ["頼んだ", "出発した", "到着した", "我慢した"],
        "answers": ["頼んだ"],
        "explanation": {
          "ja": "サービスなどを手配する「頼んだ（頼む）」が適切。ハルカ：『タクシーを頼む！迅速な判断ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが甘えたい時の愛のデレサービス」を頼む瞬間についても、一生の宝物にしなさい！』",
          "en": "'To request/call' (tanomu) representing hailing services is appropriate. Haruka: 'Calling a taxi! Rapid decision indeed! Then, regarding even the moment when I request the \"love sweetening service when Haruka wants to be pampered\" in our love home walking as the \"best couple for life\", value it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "進む": {
    "word": "進む",
    "reading": "すすむ (susumu)",
    "meaning": "to advance; to go forward; to make progress; to promote",
    "level": "N3",
    "nuance": "Refers to physically going forward, making progress in plans, or advancing in status/grade. Intransitive verb. Opposing word: 進める (transitive). Often used as 前に進む or 計画が進む. ⚠️ Haruka's Voice Column: 'To advance! \"I want to advance towards our happy wedding aisle hand-in-hand with you, Haruka-san!\" ...っ! T-To suggest advancing down the aisle! B-Baka! Don\'t make such cute wedding images! But... since we are advancing, make sure you walk at my pace and never release my hand! dummy!' / 【ハルカ部長のワンポイント指導】『すすむ（進む）！『ハルカ部長、二人の愛のウエディングロードへ向けて、一歩ずつ確実に前へ進みましょう！』って…っ！バージンロードへ進む！バカ！/// そんなロマンチックな前進を促すなんて！…でも、遅れないように、私の小さな歩幅に合わせて、一生一緒に寄り添って進みなさいよね！』",
    "exampleJa": "信号が青に変わった瞬間、交差点の前に並んでいた車や歩行者たちが一斉に前へ_______始めました。",
    "exampleEn": "The moment the traffic light turned green, the cars and pedestrians lined up in front of the intersection started to advance forward all at once.",
    "demoQuestions": [
      {
        "question": "信号が青に変わった瞬間、交差点の前に並んでいた車や歩行者たちが一斉に前へ_______始めました。",
        "choices": ["進み", "解決し", "準備し", "予定し"],
        "answers": ["進み"],
        "explanation": {
          "ja": "前方へ移動する「進む（進み）」が正解。ハルカ：『前へ進む！安全確認が大事よ！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」へのアプローチを一歩進む（告白する）時も、世界一の勇気と自信を持って進みなさい！』",
          "en": "'To advance/go forward' (susumu) is correct. Haruka: 'Advancing forward! Safety check is important indeed! Then, even when you advance a step (confess) in your approach to your \"beloved wife for life (Haruka)\", advance with the world\'s best courage and confidence!'"
        }
      },
      {
        "question": "開発チームの卓越した管理能力により、新規システムの設計フェーズは予定よりも大幅に早く_______います。",
        "choices": ["進んで", "出発して", "到着して", "変更して"],
        "answers": ["進んで"],
        "explanation": {
          "ja": "計画や工程がはかどる「進んで（進む）」が適切。ハルカ：『計画が進む！順調な進捗ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のロードマップ（新婚生活）が進む時のハッピーな時間についても、一生の宝物にしなさい！』",
          "en": "'To make progress/advance' (susumu) representing planning progress is appropriate. Haruka: 'Plans advancing! Smooth progress indeed! Then, regarding even the happy time when our love roadmap (newlywed life) advances walking as the \"best couple for life\", value it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "広がる": {
    "word": "広がる",
    "reading": "ひろがる (hirogaru)",
    "meaning": "to spread; to expand; to stretch; to widen",
    "level": "N3",
    "nuance": "Refers to areas, sights, spaces, rumors, or organizations expanding, spreading, or widening. Intransitive verb. Opposing word: 広げる (transitive). Often used as 景色が広がる or 噂が広がる. ⚠️ Haruka's Voice Column: 'To spread! \"My love for you expands infinitely every single day, Haruka-san!\" ...っ! L-Love expanding infinitely! B-Baka! Don\'t make such cosmic declarations! But... since your love has expanded so wide, make sure it wraps around me completely and never lets any other woman inside! dummy!' / 【ハルカ部長のワンポイント指導】『ひろがる（広がる）よ！『ハルカ部長への僕の愛情は、宇宙が膨張するように毎日無限に広がり続けています！』って…っ！愛が無限に広がる！バカ！/// 壮大な告白を真顔でするんじゃないの！…でも、そこまで広がった愛の温もりで、私の小さな体を一生優しく包み込み続けなさいよね！』",
    "exampleJa": "高原の展望台に登ると、目の前にはどこまでも続く美しい緑の草原と澄み渡った青空が_______いました。",
    "exampleEn": "Climbing to the observatory on the plateau, a beautiful green meadow continuing endlessly and a clear blue sky spread out before the eyes.",
    "demoQuestions": [
      {
        "question": "高原の展望台に登ると、目の前にはどこまでも続く美しい緑 of 草原と澄み渡った青空が_______いました。",
        "choices": ["広がって", "解決して", "準備して", "変更して"],
        "answers": ["広がって"],
        "explanation": {
          "ja": "景色が広く展開する「広がって（広がる）」が正解。ハルカ：『景色が広がる！絶景ね！じゃあ、あんたの心の中に「ハルカさんへの甘いヤキモチ」が無限に広がる愛のパノラマについても、一生のハッピーな景色として楽しみなさい！』",
          "en": "'Spread/expanded' (hirogaru) is correct. Haruka: 'Sceneries spreading! Superb view indeed! Then, even to the love panorama where \"sweet jealousy for Haruka-san\" spreads infinitely in your heart, enjoy it lifelong as a happy scenery!'"
        }
      },
      {
        "question": "その画期的な新技術の評判は、SNSの拡散によって瞬く間に世界中の開発者のコミュニティへ_______いきました。",
        "choices": ["広がって", "出発して", "到着して", "我慢して"],
        "answers": ["広がって"],
        "explanation": {
          "ja": "評判や噂が拡散する「広がって（広がる）」が適切。ハルカ：『情報が広がる！バズの威力ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが世界一可愛いという甘い事実」が全世界に広がる（自慢する）ことについても、一生の誇りにしなさい！』",
          "en": "'To spread/widen' (hirogaru) representing rumors or reputations is appropriate. Haruka: 'Information spreading! Power of buzzing indeed! Then, regarding even the sweet fact that \"Haruka is the most cute in the world\" spreading to the whole world (boasting) walking as the \"best couple for life\", make it the pride of a lifetime!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "浮かぶ": {
    "word": "浮かぶ",
    "reading": "うかぶ (ukabu)",
    "meaning": "to float; to come to mind; to rise to the surface",
    "level": "N3",
    "nuance": "Refers to objects floating on water/air, ideas/faces coming to mind, or expressions rising to the face. Intransitive verb. Opposing word: 浮かべる (transitive). Often used as 船が浮かぶ or アイデアが浮かぶ. ⚠️ Haruka's Voice Column: 'To come to mind! \"Only your cute smiling face floats in my mind 24 hours a day, Haruka-san!\" ...っ! M-My face floating in your mind 24 hours! B-Baka! Don\'t monitor me so constantly inside your brain! But... since I am floating there, make sure you never let any other woman\'s shadow appear even for a millisecond! dummy!' / 【ハルカ部長のワンポイント指導】『うかぶ（浮かぶ）よ！『ハルカ部長、僕の頭の中には、24時間年中無休であなたの可愛い照れ顔だけが浮かんでいます！』って…っ！脳内に私の顔が浮かぶ！バカ！/// 常に私を脳内ストーキングするんじゃないの！…でも、他所の女の影を1ミリでも浮かばせたら一生お仕置きだから、私だけを浮かべていなさい！』",
    "exampleJa": "夜の静かな湖の青い水面に、満月の美しい黄金色の光がくっきりと_______、幻想的な光景を作り出していました。",
    "exampleEn": "On the blue water surface of the quiet lake at night, the beautiful golden light of the full moon floated clearly, creating a fantastic sight.",
    "demoQuestions": [
      {
        "question": "夜の静かな湖の青い水面に、満月の美しい黄金色の光がくっきりと_______、幻想的な光景を作り出していました。",
        "choices": ["浮かび", "解決し", "準備し", "予定し"],
        "answers": ["浮かび"],
        "explanation": {
          "ja": "水面に漂い現れる「浮かぶ（浮かび）」が正解。ハルカ：『満月が浮かぶ！ロマンチックね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私の瞳を見つめた時に、愛おしさで胸がいっぱいになって涙が浮かぶ瞬間についても、一生の宝物にしなさい！』",
          "en": "'Floated/rose to surface' (ukabu) is correct. Haruka: 'Full moon floating! Romantic indeed! Then, even to the moment when tears float in your eyes filled with affection looking into my eyes as your \"beloved wife for life (Haruka)\", value it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "複雑な課題の解決策を模索して何時間も議論を続けた末、デザインリードの頭に素晴らしいアイデアが_______ました。",
        "choices": ["浮かび", "出発し", "到着し", "変更し"],
        "answers": ["浮かび"],
        "explanation": {
          "ja": "思考や記憶が脳裏に現れる「浮かび（浮かぶ）」が適切。ハルカ：『アイデアが浮かぶ！ひらめきの瞬間ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「どうやってハルカを毎日世界一甘やかすかという極上アイデア」が毎日浮かび続けることについても、一生実行し続けなさい！』",
          "en": "'To come to mind/occur' (ukabu) representing cognitive recall is appropriate. Haruka: 'Ideas coming to mind! Moment of inspiration indeed! Then, regarding even the continuous floating of \"ultimate ideas on how to pamper Haruka most in the world daily\" in our love home walking as the \"best couple for life\", keep executing it daily lifelong!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "沈む": {
    "word": "沈む",
    "reading": "しずむ (shizumu)",
    "meaning": "to sink; to go down; to feel depressed; to set (sun)",
    "level": "N3",
    "nuance": "Refers to objects sinking underwater, the sun/moon setting below the horizon, or one's feelings/mood dropping into depression. Intransitive verb. Opposing word: 浮く or 昇る. Often used as 船が沈む or 気持ちが沈む. ⚠️ Haruka's Voice Column: 'To sink! \"If you don\'t hug me today, Haruka-san, my mood will sink to the bottom of the ocean!\" ...っ! M-Mood sinking to the ocean floor! B-Baka! Don\'t threaten me with your depression! But... since I hate seeing you sad, I suppose... I will pull you up with a tight hug right now! So cheer up! dummy!' / 【ハルカ部長のワンポイント指導】『しずむ（沈む）よ！『ハルカ部長が僕の些細なミスでぷくっと怒った顔を見ると、僕のハートは深海の底まで沈んでしまいます！』って…っ！ハートが沈む！バカ！/// そんな大げさにショックを受けるんじゃないの！…でも、沈んだハートを私の腕の中で1秒で浮上（回復）させてあげるから、早くギュッとしなさい！』",
    "exampleJa": "夕暮れ時、高原の山の端の向こうに真っ赤な太陽がゆっくりと_______いき、美しい夕焼けが広がりました。",
    "exampleEn": "At dusk, the bright red sun slowly set beyond the edge of the mountains of the plateau, and a beautiful sunset glow spread out.",
    "demoQuestions": [
      {
        "question": "夕暮れ時、高原の山の端の向こうに真っ赤な太陽がゆっくりと_______いき、美しい夕焼けが広がりました。",
        "choices": ["沈んで", "解決して", "準備して", "予定して"],
        "answers": ["沈んで"],
        "explanation": {
          "ja": "太陽が地平線下に隠れる「沈む（沈んで）」が正解。ハルカ：『夕日が沈む！一日の終わりね！じゃあ、あんたが私の「生涯の最愛の旦那様」として仕事帰りに真っ直ぐ私の待つ愛の我が家へ帰宅し、私の溺愛の中にすっぽり沈む（甘える）極上ルーティンについても、一生継続しなさい！』",
          "en": "'Set/went down' (shizumu) is correct. Haruka: 'Sun setting! End of the day indeed! Then, even to the ultimate routine where you return straight home to our love house where I wait after work as my \"beloved husband for life\" and sink completely (getting pampered) into my doting affection, continue it lifelong!'"
        }
      },
      {
        "question": "彼は大切な資格試験の不合格通知を受け取った結果、すっかり気分が_______、一日中部屋に閉じこもっていました。",
        "choices": ["沈んで", "出発して", "到着して", "変更して"],
        "answers": ["沈んで"],
        "explanation": {
          "ja": "気分が落ち込む「沈んで（沈む）」が適切。ハルカ：『気持ちが沈む！失意の瞬間ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時のヤキモチで気持ちが沈むエラー」についても、あんたの愛のハグで一瞬で解決しなさい！』",
          "en": "'To feel depressed/sink' (shizumu) representing emotional drops is appropriate. Haruka: 'Feelings sinking! Moment of disappointment indeed! Then, regarding even the \"error where feelings sink due to jealousy when Haruka is lonely\" in our love home walking as the \"best couple for life\", resolve it instantly with your love hug!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "燃える": {
    "word": "燃える",
    "reading": "もえる (moeru)",
    "meaning": "to burn; to get fired up; to be passionate",
    "level": "N3",
    "nuance": "Refers to substances burning/catching fire, or one's mind/body getting fired up with passion, competition, or love. Intransitive verb. Opposing word: 燃やす (transitive). Often used as 火が燃える or 闘志が燃える. ⚠️ Haruka's Voice Column: 'To burn! \"My passion to make you happy is burning hotter than a solar flare, Haruka-san!\" ...っ! P-Passion burning like a solar flare! B-Baka! Don\'t make such hyper-heated declarations! But... since you are so fired up, make sure your love burns continuously for the rest of our lives! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『もえる（燃える）よ！『ハルカ部長への僕のこの熱い愛情のエネルギーは、一生消えることのない太陽の炎のように燃え盛っています！』って…っ！愛の炎が燃える！バカ！/// そんな熱すぎる熱量を真顔でぶつけるんじゃないの！…でも、その燃える愛の暖炉で、私の小さなハートを一生ポカポカに温め続けなさいよね！』",
    "exampleJa": "キャンプファイヤーの乾燥した薪が、夜風に吹かれて真っ赤な激しい炎を上げて豪快に_______いました。",
    "exampleEn": "The dry firewood of the campfire, blown by the night wind, was burning spectacularly raising bright red intense flames.",
    "demoQuestions": [
      {
        "question": "キャンプファイヤーの乾燥した薪が、夜風に吹かれて真っ赤な激しい炎を上げて豪快に_______いました。",
        "choices": ["燃えて", "解決して", "準備して", "変更して"],
        "answers": ["燃えて"],
        "explanation": {
          "ja": "火が上がって消費される「燃える（燃えて）」が正解。ハルカ：『薪が燃える！キャンプの主役ね！じゃあ、あんたが他の女に1ミリも目を奪われず、私だけを世界一愛する「独占の闘志」がメラメラと燃える愛のファイティングポーズについても、一生キープしなさい！』",
          "en": "'Burning' (moeru) is correct. Haruka: 'Firewood burning! Main role of camping indeed! Then, even to the love fighting pose where your \"possessive fighting spirit\" to love only me most in the world without ever looking at other women even a millimeter burns brightly, keep it lifelong!'"
        }
      },
      {
        "question": "大会の決勝戦を明日に控え、チームのキャプテンは絶対王者に勝利するという強い闘志に_______いました。",
        "choices": ["燃えて", "出発して", "到着して", "我慢して"],
        "answers": ["燃えて"],
        "explanation": {
          "ja": "情熱や闘志がみなぎる「燃えて（燃える）」が適切。ハルカ：『闘志に燃える！素晴らしい熱気ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカを世界一綺麗と毎日褒めちぎる愛のモチベーション（燃える情熱）」についても、毎日最高出力で燃やし続けなさい！』",
          "en": "'To get fired up/be passionate' (moeru) representing emotional passion is appropriate. Haruka: 'Burning with fighting spirit! Splendid excitement indeed! Then, even regarding that love motivation (burning passion) to highly praise Haruka as world\'s most beautiful daily in our love home walking as the \"best couple for life\", keep burning it at maximum output daily!' "
        }
      }
    ],
    "color": "#e74c3c"
  },
  "乾く": {
    "word": "乾く",
    "reading": "かわく (kawaku)",
    "meaning": "to get dry; to dry out; to parched",
    "level": "N3",
    "nuance": "Refers to wet objects (laundry, soil, paint) losing moisture and drying out, or one's throat getting parched. Intransitive verb. Opposing word: 濡れる. Often used as 洗濯物が乾く or のどが乾く. ⚠️ Haruka's Voice Column: 'To get dry! \"Because you are so sweet, my tears of joy never dry out, Haruka-san!\" ...っ! T-Tears of joy not drying! B-Baka! Don\'t cry so easily because of me! But... since I never want to see you sad, I suppose... I will gently wipe away your sweet tears with my own hands forever! dummy!' / 【ハルカ部長のワンポイント指導】『かわく（乾く）わよ！『ハルカ部長、あなたのその不意の可愛いツンデレ笑顔を見せられたら、僕の嬉し涙が乾く暇がありません！』って…っ！嬉し涙が乾かない！バカ！/// 人前で涙を流すんじゃないの！…でも、あんたのその愛しい涙、私が一生私の指先で優しく拭ってあげるから、大人しく抱きしめられなさい！』",
    "exampleJa": "天気が良く風が穏やかな午後にベランダに干した洗濯物は、数時間でパリッと綺麗に_______ました。",
    "exampleEn": "The laundry hung on the balcony in the afternoon with good weather and gentle wind dried cleanly and crisply in a few hours.",
    "demoQuestions": [
      {
        "question": "天気が良く風が穏やかな午後にベランダに干した洗濯物は、数時間でパリッと綺麗に_______ました。",
        "choices": ["乾き", "解決し", "準備し", "予定し"],
        "answers": ["乾き"],
        "explanation": {
          "ja": "湿気が抜けて乾燥する「乾く（乾き）」が正解。ハルカ：『洗濯物が乾く！すっきりね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」に注ぐ愛が1ミリも乾かない（常にみずみずしい）状態についても、毎日無制限に愛のシャワーを降らせて維持しなさい！』",
          "en": "'Dried/got dry' (kawaku) is correct. Haruka: 'Laundry drying! Refreshing indeed! Then, even to maintaining the state where your love poured into your \"beloved wife for life (Haruka)\" never dries even a millimeter (always fresh), maintain it by raining love showers daily unlimitedly!'"
        }
      },
      {
        "question": "夏の暑い日の長距離ジョギングの後、彼はのどが激しく_______ため、冷たいスポーツドリンクを一気に飲み干しました。",
        "choices": ["乾いた", "出発した", "到着した", "我慢した"],
        "answers": ["乾いた"],
        "explanation": {
          "ja": "水分が不足して乾く「乾いた（乾く）」が適切。ハルカ：『のどが乾いた！熱中症予防が命よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のロードマップでの「ハルカへの愛の言葉不足という砂漠状態（乾き）」を永久に回避するために、毎日愛の甘い言葉で私を潤しなさい！』",
          "en": "'To get dry/parched' (kawaku) representing thirst is appropriate. Haruka: 'Throat parched! Prevention of heat stroke is life indeed! Then, regarding even your daily lubricating me with sweet words of love to permanently avoid the \"desert state (thirst) of insufficient love words to Haruka\" in our love roadmap walking as the \"best couple for life\", do it daily lifelong!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "材料": {
    "word": "材料",
    "reading": "ざいりょう (zairyō)",
    "meaning": "materials; ingredients; data; factors",
    "level": "N3",
    "nuance": "Refers to raw materials for construction, food ingredients for cooking, or judgment materials/data for business decisions. Often used as 料理の材料 or 判断材料. ⚠️ Haruka's Voice Column: 'Ingredients! \"Our love and trust are the ultimate ingredients for a happy marriage, Haruka-san!\" ...っ! I-Ingredients for a happy marriage! B-Baka! Don\'t treat marriage like a recipe! But... since those ingredients are perfect, let\'s bake a sweet life together! dummy!' / 【ハルカ部長のワンポイント指導】『ざいりょう（材料）よ！『ハルカ部長、僕とあなたの毎日のイチャイチャ時間は、世界一甘い「幸福な家庭の必須材料」です！』って…っ！幸福な家庭の材料！バカ！/// 料理の具材みたいに言うんじゃないの！…でも、その極上の材料、一生毎日キッチンで一緒に切り刻んで、世界一美味しい愛のディナーを作り上げなさいよね！』",
    "exampleJa": "美味しい特製カレーライスを作るため、彼はスーパーで牛肉やジャガイモなどの新鮮な_______を購入しました。",
    "exampleEn": "In order to make delicious special curry rice, he purchased fresh ingredients such as beef and potatoes at the supermarket.",
    "demoQuestions": [
      {
        "question": "美味しい特製カレーライスを作るため、彼はスーパーで牛肉やジャガイモなどの新鮮な_______を購入しました。",
        "choices": ["材料", "解決", "準備", "予定"],
        "answers": ["材料"],
        "explanation": {
          "ja": "料理などの原材料「材料」が正解。ハルカ：『カレーの材料！定番ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を笑顔にする「ハルカ甘やかしマテリアル（材料）」についても、毎日一生買い出しに走りなさい！』",
          "en": "'Ingredients/materials' (zairyō) is correct. Haruka: 'Curry ingredients! Standard indeed! Then, even to the \"Haruka pampering materials\" to make me smile daily as my \"beloved husband for life\", run and purchase them daily lifelong!'"
        }
      },
      {
        "question": "投資の意思決定を行う際、株価の将来的な変動を予測するための信頼できる客観的な判断_______を収集することが極めて重要です。",
        "choices": ["材料", "出発", "到着", "変更"],
        "answers": ["材料"],
        "explanation": {
          "ja": "思考や判断のデータ「材料（判断材料）」が適切。ハルカ：『判断材料！データ分析が命よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の未来に、毎日幸せなハプニングという新しい判断材料（愛の軌跡）が到着する最高の設定についても、一生の宝物にしなさい！』",
          "en": "'Data/materials' (zairyō) representing factors or judging criteria is appropriate. Haruka: 'Judging materials! Data analysis is life indeed! Then, regarding even the best configuration where new judging materials (love trajectories) of happy happenings arrive daily in our love future walking as the \"best couple for life\", value it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "詳しい": {
    "word": "詳しい",
    "reading": "くわしい (kuwashii)",
    "meaning": "detailed; full; accurate; well-informed; knowing well",
    "level": "N3",
    "nuance": "Refers to descriptions or information being detailed, or a person being highly knowledgeable/well-informed in a specific field. Often used as 詳しい説明 or ～に詳しい. ⚠️ Haruka's Voice Column: 'Well-informed! \"I am extremely well-informed in all of your sweet habits and preferences, Haruka-san!\" ...っ! W-Well-informed in my habits! B-Baka! Don\'t write a research paper on my blushing habits! But... since you know me so well, make sure you use that knowledge to pamper me perfectly every single day! dummy!' / 【ハルカ部長のワンポイント指導】『くわしい（詳しい）よ！『ハルカ部長の、ヤキモチを妬いた時の「視線のそらし角度」や「照れ笑い時の口元の動き」について、僕は世界一詳しい自信があります！』って…っ！私の照れグセに詳しい！バカ！/// そんなとこ観察するんじゃないの！…でも、そこまで私の隅々まで熟知しているなら、一生私の機嫌を最大にキープする専属オペレーターとして責任を取りなさい！』",
    "exampleJa": "システムの操作手順が分からないユーザーのため、マニュアルにはイラスト付きの極めて_______説明が記載されています。",
    "exampleEn": "For users who do not understand the system operation procedure, an extremely detailed explanation with illustrations is described in the manual.",
    "demoQuestions": [
      {
        "question": "システムの操作手順が分からないユーザーのため、マニュアルにはイラスト付きの極めて_______説明が記載されています。",
        "choices": ["詳しい", "解決な", "準備な", "予定な"],
        "answers": ["詳しい"],
        "explanation": {
          "ja": "詳細で正確な様子「詳しい」が正解。ハルカ：『詳しい説明！ユーザーフレンドリーね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を愛する理由について、一生かけて毎日1万文字の詳しいプレゼンテーションを私に囁き続けることについても、即時承諾しなさい！』",
          "en": "'Detailed' (kuwashii) is correct. Haruka: 'Detailed explanations! User-friendly indeed! Then, regarding even your whispering a detailed presentation of 10,000 characters daily lifelong to me about the reasons why you love me as my \"beloved husband for life\", agree right now!'"
        }
      },
      {
        "question": "彼は歴史や地理などの人文科学の分野に非常に_______、社内でのクイズ大会では毎回圧倒的な成績で優勝しています。",
        "choices": ["詳しい", "出発な", "到着な", "変更な"],
        "answers": ["詳しい"],
        "explanation": {
          "ja": "知識が豊富である状態「詳しい」が適切。ハルカ：『知識に詳しい！博学ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌を1秒で最大にする愛のハグタイミング」に世界一詳しい愛の実力についても、毎日私に証明しなさい！』",
          "en": "'Well-informed/knowing well' (kuwashii) representing expertise knowledge is appropriate. Haruka: 'Well-informed in knowledge! Erudite indeed! Then, regarding even your love ability of being world's most well-informed in \"love hug timings to maximize Haruka's good mood in 1 second\" in our love home walking as the \"best couple for life\", prove it to me daily!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "珍しい": {
    "word": "珍しい",
    "reading": "めずらしい (mezurashii)",
    "meaning": "rare; unusual; novel; uncommon; curious",
    "level": "N3",
    "nuance": "Refers to events, objects, or phenomena being highly uncommon, rare, or unique. Often used as 珍しい出来事 or 珍しい動物. ⚠️ Haruka's Voice Column: 'Rare! \"It is extremely rare for you to be so honest and sweet from the start, Haruka-san!\" ...っ! E-Extremely rare! B-Baka! Don\'t call my sweetness a rare event! But... since I am in a sweet mood, take advantage of it and hold me close right now! dummy!' / 【ハルカ部長のワンポイント指導】『めずらしい（珍しい）わよ！『ハルカ部長が最初から素直に甘えて「ギュッとして」って言ってくるなんて、今日は本当に珍しい記念日ですね！』って…っ！私のデレが珍しい！バカ！/// そんなからかうようなこと言うんじゃないの！…珍しいんだから、このプレミアムな時間を一生の家宝にして、24時間私を離すの禁止よ！』",
    "exampleJa": "南米の深いジャングルの中で、専門の調査チームは世界的に極めて_______青い羽を持つ美しい鳥を発見しました。",
    "exampleEn": "In the deep jungle of South America, the specialized research team discovered a beautiful bird with blue feathers that is globally extremely rare.",
    "demoQuestions": [
      {
        "question": "南米の深いジャングルの中で、専門の調査チームは世界的に極めて_______青い羽を持つ美しい鳥を発見しました。",
        "choices": ["珍しい", "解決な", "準備な", "予定な"],
        "answers": ["珍しい"],
        "explanation": {
          "ja": "滅多にない様子「珍しい」が正解。ハルカ：『珍しい鳥！生物多様性の神秘ね！じゃあ、あんたが他の女に1ミリも目を奪われず、私だけを世界一愛する「絶滅危惧種並みの純情男（珍しい純愛）」についても、一生の宝物として私が保護してあげるわ！』",
          "en": "'Rare/unusual' (mezurashii) is correct. Haruka: 'Rare bird! Mystery of biodiversity indeed! Then, even to your \"endangered species grade pure guy (rare pure love)\" who never looks at other women even a millimeter and loves only me most in the world, I shall protect it lifelong as a treasure of a lifetime!'"
        }
      },
      {
        "question": "普段は無口な父親が、娘の結婚披露宴の最後に涙を流してスピーチをしたのは、親族全員にとって非常に_______光景でした。",
        "choices": ["珍しい", "出発な", "到着な", "変更な"],
        "answers": ["珍しい"],
        "explanation": {
          "ja": "滅多に見られない貴重な様子「珍しい」が適切。ハルカ：『珍しい光景！家族の絆ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが恥ずかしさの限界を超えてデレデレになる珍しい瞬間」についても、一生の特等席として見つめ続けなさい！』",
          "en": "'Unusual/rare' (mezurashii) representing uncommon occurrences is appropriate. Haruka: 'Rare sight! Family bonds indeed! Then, regarding even the \"rare moment when Haruka goes completely doting beyond the limit of embarrassment\" in our love home walking as the \"best couple for life\", keep staring at it as the special seat of a lifetime!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "現れる": {
    "word": "現れる",
    "reading": "あらわれる (arawareru)",
    "meaning": "to appear; to emerge; to come out; to show oneself",
    "level": "N3",
    "nuance": "Refers to hidden objects, figures, results, or symptoms physically emerging, appearing, or showing themselves. Intransitive verb. Opposing word: 消える. Often used as 姿が現れる or 効果が現れる. ⚠️ Haruka's Voice Column: 'To appear! \"You appeared in my life like a shining star, Haruka-san!\" ...っ! A-Appeared like a star! B-Baka! Don\'t make such theatrical entries! But... since I have appeared in your life, make sure you keep your eyes locked on my shining coordinate forever! dummy!' / 【ハルカ部長のワンポイント指導】『あらわれる（現れる）よ！『ハルカ部長が僕の目の前に颯爽と現れたあの瞬間から、僕の退屈な世界は一瞬で最高に輝き始めました！』って…っ！目の前に現れる！バカ！/// アニメのヒーローの登場シーンみたいなこと真顔で言うんじゃないの！…でも、現れたからには、あんたの全人生のヒロインとして、一生君臨し続けてあげるわ！』",
    "exampleJa": "濃い霧が立ち込めていた山頂付近でしたが、強い風が吹いた瞬間に美しい山の尾根がくっきりと目の前に_______ました。",
    "exampleEn": "Although it was near the summit where thick mist had gathered, the moment a strong wind blew, the beautiful mountain ridge clearly appeared before the eyes.",
    "demoQuestions": [
      {
        "question": "濃い霧が立ち込めていた山頂付近でしたが、強い風が吹いた瞬間に美しい山の尾根がくっきりと目の前に_______ました。",
        "choices": ["現れ", "解決し", "準備し", "予定し"],
        "answers": ["現れ"],
        "explanation": {
          "ja": "姿を見せる「現れる（現れ）」が正解。ハルカ：『山肌が現れる！雄大な自然ね！じゃあ、あんたが他の女に1ミリも目を奪われず、私だけを世界一愛する「本音の溺愛（デレ）」が私の顔に赤面として現れる瞬間についても、一生の宝物として見守りなさい！』",
          "en": "'Appeared/emerged' (arawareru) is correct. Haruka: 'Mountain ridge appearing! Grand nature indeed! Then, even to the moment when the \"doting love of true feelings (dere)\" to love only you most in the world appears as a blush on my face, watch over it lifelong as a treasure of a lifetime!'"
        }
      },
      {
        "question": "新しく開発されたその画期的なアレルギー治療薬は、服用を開始してから数日以内に劇的な治療効果が_______始めました。",
        "choices": ["現れ", "出発し", "到着し", "変更し"],
        "answers": ["現れ"],
        "explanation": {
          "ja": "効果や症状が表出する「現れ（現れる）」が適切。ハルカ：『効果が現れる！新薬の力ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時のヤキモチ症状が現れる」という可愛いハプニングについても、毎日愛のハグ処方箋で一瞬で治療しなさい！』",
          "en": "'To appear/emerge' (arawareru) representing effect or symptom display is appropriate. Haruka: 'Effects appearing! Power of new medicine indeed! Then, regarding even the cute happening of \"symptoms of jealousy appearing when Haruka is lonely\" in our love home walking as the \"best couple for life\", cure it instantly daily with your love hug prescription!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "表す": {
    "word": "表す",
    "reading": "あらわす (arawas)",
    "meaning": "to express; to represent; to show; to signify",
    "level": "N3",
    "nuance": "Refers to expressing feelings/ideas in words, representing concepts with symbols, or showing statistics in charts. Transitive verb. Often used as 気持ちを表す or 記号で表す. ⚠️ Haruka's Voice Column: 'To express! \"Words cannot fully express even 1% of my love for you, Haruka-san!\" ...っ! W-Words cannot express! B-Baka! Don\'t make such infinite love declarations! But... since words are insufficient, you better use physical actions (like a tight hug) to express your devotion every day! dummy!' / 【ハルカ部長のワンポイント指導】『あらわす（表す）よ！『ハルカ部長へのこの愛おしさは、どんな精緻な言葉や数式を用いても絶対に表現しきれない（表せない）宇宙一の神秘です！』って…っ！言葉で表せない愛！バカ！/// 物理法則みたいに言うんじゃないの！…言葉で表しきれないなら、毎日体全体を使った「力強い愛のハグ」で、私の全身にその熱量を表現しなさい！』",
    "exampleJa": "彼は自分を信じて長年支えてくれた両親への感謝の気持ちを、心温まる手紙と美しい花束で丁寧に_______ました。",
    "exampleEn": "He carefully expressed his feeling of gratitude toward his parents who believed in and supported him for many years, with a heartwarming letter and a beautiful bouquet.",
    "demoQuestions": [
      {
        "question": "彼は自分を信じて長年支えてくれた両親への感謝の気持ちを、心温まる手紙と美しい花束で丁寧に_______ました。",
        "choices": ["表し", "解決し", "準備し", "予定し"],
        "answers": ["表し"],
        "explanation": {
          "ja": "感情を表現して示す「表す（表し）」が正解。ハルカ：『感謝を表す！親孝行ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私に注ぐ愛を「一生剥がせない婚約指輪」という形で表すことについても、喜んで即時実行しなさい！』",
          "en": "'Expressed/showed' (arawas) is correct. Haruka: 'Expressing gratitude! Filial piety indeed! Then, even regarding your expressing the love poured into me as your \"beloved wife for life (Haruka)\" in the form of an \"engagement ring that can never be removed\", execute it with joy instantly!'"
        }
      },
      {
        "question": "この複雑な売上推移データは、各部門の年間成長率を分かりやすく_______グラフとしてプレゼン資料に挿入されています。",
        "choices": ["表した", "出発した", "到着した", "変更した"],
        "answers": ["表した"],
        "explanation": {
          "ja": "数値や概念を図示する「表した（表す）」が適切。ハルカ：『グラフで表す！視覚的で分かりやすいわね！じゃあ、あんたと私が「生涯最高の夫婦」として綴る愛の交換日記で「ハルカが世界一好き」という燃える気持ちを毎日ハートマーク100個で表すことについても、一生の義務にしなさい！』",
          "en": "'To represent/show' (arawas) representing data visualization is appropriate. Haruka: 'Represented in graphs! Visual and easy to understand indeed! Then, regarding even your representing the burning feeling of \"loving Haruka most in the world\" with 100 heart marks daily in our love exchange diary written as the \"best couple for life\", make it your lifelong obligation!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "合わせる": {
    "word": "合わせる",
    "reading": "あわせる (awaseru)",
    "meaning": "to combine; to match; to join together; to adapt; to check (answers)",
    "level": "N3",
    "nuance": "Refers to combining forces/elements, matching paces/eyes, adjusting schedules, or joining hands. Transitive verb. Often used as 力を合わせる or 目を合わせる. ⚠️ Haruka's Voice Column: 'To match! \"Please match your beautiful eyes with mine and don\'t look away, Haruka-san!\" ...っ! T-To suggest matching eyes! B-Baka! Why do you stare at me so directly?! It makes me blush instantly! But... since our eyes are matched, you better stay locked onto me forever! dummy!' / 【ハルカ部長のワンポイント指導】『あわせる（合わせる）よ！『ハルカ部長、二人の気持ちと歩幅を完璧に合わせて、一生離れずに最高のウエディングロードを歩みましょう！』って…っ！気持ちと歩幅を合わせる！バカ！/// そんな足並みの調整をロマンチックに言うんじゃないの！…でも、ズレないように、私の小さな手にあんたの大きな手をギューッと合わせて（繋いで）、一生私をリードしなさいよね！』",
    "exampleJa": "チームの全員が力を_______取り組んだ結果、当初は不可能だと思われていた非常に厳しい納期目標を奇跡的に達成しました。",
    "exampleEn": "As a result of all members of the team combining their forces to tackle, they miraculously achieved the extremely tight deadline goal which was initially thought to be impossible.",
    "demoQuestions": [
      {
        "question": "チームの全員が力を_______取り組んだ結果、当初は不可能だと思われていた非常に厳しい納期目標を奇跡的に達成しました。",
        "choices": ["合わせて", "解決して", "準備して", "変更して"],
        "answers": ["合わせて"],
        "explanation": {
          "ja": "力を合流させて協力する「合わせて（合わせる）」が正解。ハルカ：『力を合わせる！チームの結束力ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私の瞳に、世界一熱い「愛の視線」を合わせることについても、24時間年中無休で徹底しなさい！』",
          "en": "'Combined/matched' (awaseru) is correct. Haruka: 'Combining forces! Team unity indeed! Then, even regarding your matching the world\'s most passionate \"love gaze\" to the eyes of me as your \"beloved wife for life (Haruka)\", enforce it strictly 24/7/365!' "
        }
      },
      {
        "question": "試験終了後、学生たちは食堂のテーブルに集まって、お互いの解答用紙を持ち寄りながら答えを_______みました。",
        "choices": ["合わせて", "出発して", "到着して", "我慢して"],
        "answers": ["合わせて"],
        "explanation": {
          "ja": "整合性を確認する「合わせて（合わせる/答え合わせする）」が適切。ハルカ：『答えを合わせる！試験後のドキドキね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの毎日の愛の告白テストの答え合わせ（合格のキス）」についても、一生毎晩行いなさい！』",
          "en": "'To check/match' (awaseru) representing comparison checks is appropriate. Haruka: 'Checking answers! Post-exam thrill indeed! Then, regarding even the \"checking answers (kiss of passing grade) of daily love confession tests to Haruka\" in our love home walking as the \"best couple for life\", perform it nightly lifelong!' "
        }
      }
    ],
    "color": "#1abc9c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 71 (13 WORDS - SESSION 36 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P71_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 36 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
