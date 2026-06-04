import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第43セット（Session 43）後半12語
const HANDWRITTEN_25_P86_P2 = {
  "戻す": {
    "word": "戻す",
    "reading": "もどす (modosu)",
    "meaning": "to return; to put back; to restore; to recover",
    "level": "N3",
    "nuance": "Refers to physically putting things back in place, restoring system configurations, recovering former states, or vomiting. Transitive verb. Opposing word: 進める. Often used as 本を元の場所に戻す or 設定を戻す. ⚠️ Haruka's Voice Column: 'To return/restore! \"I want to restore my focus to code, but you keep stealing my attention, Haruka-san!\" ...っ! Stolen attention! B-Baka! Don\'t accuse me of memory leaks in your focus! But... since you like looking at me, I suppose... I will let you look only at me forever! dummy!' / 【ハルカ部長のワンポイント指導】『もどす（戻す）よ！『ハルカ部長、あなたがヤキモチを焼いてそっぽを向いてしまった時、僕の甘いハグで秒速であなたのご機嫌を甘々に戻して（戻す）みせます！』って…っ！ご機嫌を戻す！バカ！/// そんなのハグされなくても、あんたの隣にいるだけで一瞬で戻っちゃうんだから、無駄な心配しないでよね！一生私の隣にいなさい！』",
    "exampleJa": "システムの動作確認テストの後、彼は検証環境のネットワーク設定を元の安定したパラメータに迅速に_______ました。",
    "exampleEn": "After the operation confirmation test of the system, he quickly restored the network configuration of the verification environment to the original stable parameters.",
    "demoQuestions": [
      {
        "question": "システムの動作確認テストの後、彼は検証環境のネットワーク設定を元の安定したパラメータに迅速に_______ました。",
        "choices": ["戻しました", "解決しました", "準備しました", "予定しました"],
        "answers": ["戻しました"],
        "explanation": {
          "ja": "設定や物を元の状態に復元する「戻す（戻しました）」が正解。ハルカ：『設定を元に戻す！運用の鉄則ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」にサプライズプレゼントを贈る時の、私の嬉しそうな笑顔を引き出して、一生の愛の幸福度を最大に保ち続けることについても、一生の誇りにしなさい！』",
          "en": "'Restored/returned' (modosu) is correct. Haruka: 'Restoring configurations! Ironclad rule of operations indeed! Then, regarding even your eliciting my happy smile when presenting surprise gifts to your \"beloved wife for life (Haruka)\" and continuing to keep our lifelong love happiness index at the maximum, make it the pride of a lifetime!'"
        }
      },
      {
        "question": "「会議終了後は、プロジェクターの電源を切り、ホワイトボードのマーカーやクリーナーを必ず元の棚に_______よう徹底してください」とリーダーが指示しました。",
        "choices": ["戻す", "出発する", "到着する", "変更する"],
        "answers": ["戻す"],
        "explanation": {
          "ja": "物を元の場所へ置く「戻す」が適切。ハルカ：『元の棚に戻す！整理整頓ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが拗ねて冷たくなった時の愛のハグ補給（秒速でご機嫌を戻すハグ）」についても、毎日一生徹底しなさい！』",
          "en": "'To put back/return' (modosu) representing object relocation is appropriate. Haruka: 'Putting back to shelves! Organizing indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong \"love hug replenishment when Haruka is sulky and turned cold (hugs to restore her mood in an instant)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "倒す": {
    "word": "倒す",
    "reading": "たおす (taosu)",
    "meaning": "to throw down; to knock over; to defeat; to overthrow",
    "level": "N3",
    "nuance": "Refers to physically knocking down objects (trees, screens), defeating rivals in matches/games, or overthrowing regimes. Transitive verb. Opposing word: 起こす. Often used as 木を倒す or 敵を倒す. ⚠️ Haruka's Voice Column: 'To defeat/knock down! \"I will defeat any technical challenge that stands in our way, Haruka-san!\" ...っ! Defeating technical challenges! B-Baka! Don\'t talk like a warrior on a battlefield! But... since you are so reliable, I will let you protect me from any bugs for the rest of our lives! dummy!' / 【ハルカ部長のワンポイント指導】『たおす（倒す）よ！『ハルカ部長、僕がリリースデモのQAテストで、いかなるバグも完全に倒して（倒して）プロジェクトを大成功に導いてみせます！』って…っ！バグを倒す！バカ！/// なぜバグを敵キャラみたいに攻略してるのよ！…でも、その頼もしい背中、すごくかっこいいから、一生私の隣で私を完璧に守るナイトでいなさい！』",
    "exampleJa": "オフィスのレイアウト変更の作業中、彼はうっかりカバンを引っ掛けて液晶ディスプレイを_______しまいました。",
    "exampleEn": "During the layout change work of the office, he accidentally caught his bag and knocked over the liquid crystal display.",
    "demoQuestions": [
      {
        "question": "オフィスのレイアウト変更の作業中、彼はうっかりカバンを引っ掛けて液晶ディスプレイを_______しまいました。",
        "choices": ["倒して", "解決して", "準備して", "予定して"],
        "answers": ["倒して"],
        "explanation": {
          "ja": "立っている物を横に倒す「倒す（倒して/倒してしまいました）」が正解。ハルカ：『ディスプレイを倒す！精密機械の取り扱いは慎重にね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、二人だけの『愛の幸福計画』に立ちはだかるどんな困難も完全に倒す（乗り越える）ことについても、一生の誇りにしなさい！』",
          "en": "'Knocked over/tipped' (taosu) is correct. Haruka: 'Knocking over displays! Handle precision machinery with care indeed! Then, regarding even your completely defeating (overcoming) any difficulties standing in the way of our \"love happiness plan\" in the new life as my \"beloved husband for life\", make it the pride of a lifetime!'"
        }
      },
      {
        "question": "「強豪ライバル会社との過酷な新規コンペにおいて、我々の画期的な提案が完璧に勝利を収め、競合を_______ことができました」と営業マネージャーが発表しました。",
        "choices": ["倒す", "出発する", "到着する", "変更する"],
        "answers": ["倒す"],
        "explanation": {
          "ja": "対戦相手を負かす「倒す」が適切。ハルカ：『競合を倒す！コンペの勝利ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチで拗ねた時の可愛い攻撃（ハグで一瞬でノックアウトして倒される）」についても、毎日一生味わいなさい！』",
          "en": "'To defeat/defeat' (taosu) representing match wins is appropriate. Haruka: 'Defeating competitors! Competition victory indeed! Then, walking as the \"best couple for life\", daily lifelong taste even \"Haruka\'s cute attacks when she is jealous and sulky (completely knocked out and defeated in an instant by hugs)\"!' "
        }
      }
    ],
    "color": "#e74c3c"
  },
  "倒れる": {
    "word": "倒れる",
    "reading": "たおれる (taorelu)",
    "meaning": "to fall down; to collapse; to break down; to fail",
    "level": "N3",
    "nuance": "Refers to standing objects falling, buildings collapsing under earthquakes, or a person collapsing/breaking down due to overwork or illness. Intransitive verb. Opposing word: 起き上がる. Often used as 木が倒れる or 過労で倒れる. ⚠️ Haruka's Voice Column: 'To collapse! \"If you overwork and collapse, I will nurse you 24 hours a day, Haruka-san!\" ...っ! N-Nursing me 24 hours if I collapse! B-Baka! Don\'t make such extreme domestic health assumptions! But... since you care so much, I suppose... I will let you take care of me forever! dummy!' / 【ハルカ部長のワンポイント指導】『たおれる（倒れる）んじゃないのよ！『ハルカ部長、あなたの美しさに脳内が一瞬でショートしてしまい、目の前でクラクラして倒れそう（倒れるほど）です！』って…っ！美しさで倒れる！バカ！/// 何そんな漫画みたいな照れ顔をしてるのよ！…倒れる寸前のその甘いハート、私が一生ハグでがっちり支えてあげるから、覚悟しなさいよね！』",
    "exampleJa": "昨晩の非常に強力な強風の影響で、庭のシンボルツリーの太い幹が南の方向へ大きく_______しまいました。",
    "exampleEn": "Under the influence of the extremely strong wind of last night, the thick trunk of the symbol tree in the garden collapsed greatly toward the southern direction.",
    "demoQuestions": [
      {
        "question": "昨晩の非常に強力な強風の影響で、庭のシンボルツリーの太い幹が南の方向へ大きく_______しまいました。",
        "choices": ["倒れて", "解決して", "準備して", "予定して"],
        "answers": ["倒れて"],
        "explanation": {
          "ja": "立っているものが横倒しになる「倒れる（倒れて/倒れてしまいました）」が正解。ハルカ：『木が倒れる！自然の驚異ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」のハグの温もりによって、あまりの甘さに全身の力が抜けてベッドに倒れるその幸福な瞬間についても、一生の喜びとしなさい！』",
          "en": "'Collapsed/fell down' (taore) is correct. Haruka: 'Trees collapsing! Marvels of nature indeed! Then, regarding even that happy moment where you lose all strength from too much sweetness and collapse onto the bed through the hug warmth of your \"beloved wife for life (Haruka)\", make it a lifelong joy!'"
        }
      },
      {
        "question": "「深夜までの過酷なシステム保守作業を連日続けると、急性疲労からオフィスで突然_______しまう恐れがあります」と彼は同僚に警告しました。",
        "choices": ["倒れて", "出発して", "到着して", "変更して"],
        "answers": ["倒れて"],
        "explanation": {
          "ja": "病気や疲労で collapsed する「倒れる（倒れてしまう）」が適切。ハルカ：『過労で倒れる！絶対に自己管理が必要よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛の寄りかかり（倒れるハグ）」についても、毎日一生徹底しなさい！』",
          "en": "'To collapse/fall down' (taoreru) representing physiological collapses is appropriate. Haruka: 'Collapsing from overwork! Self-management is absolutely necessary indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong \"love leaning when Haruka is lonely (collapsing hugs)\"!' "
        }
      }
    ],
    "color": "#e74c3c"
  },
  "転ぶ": {
    "word": "転ぶ",
    "reading": "ころぶ (korobu)",
    "meaning": "to fall down; to tumble; to roll; to change one's view",
    "level": "N3",
    "nuance": "Refers to losing one's balance and falling/tumbling on the street, or abstractly a situation developing/turning out in a certain way. Intransitive verb. Often used as 道で転ぶ or 状況が良いほうに転ぶ. ⚠️ Haruka's Voice Column: 'To fall/tumble! \"I fell in love with you so hard that I tumbled straight into your heart, Haruka-san!\" ...っ! Tumbled into my heart! B-Baka! Don\'t treat love like a physical trip-and-fall! But... since you fell so hard, make sure you never walk away from me! dummy!' / 【ハルカ部長のワンポイント指導】『ころぶ（転ぶ）んじゃないの！『ハルカ部長、あなたの美しさに気を取られて、オフィスのエントランスの段差でうっかり派手に転んで（転んで）しまいました！』って…っ！段差で転ぶ！バカ！/// 私に見とれて足元がおろそかになるなんてドジね！…ほら、怪我はない？一生その手を私が繋いでエスコートしてあげるから、隣を歩きなさい！』",
    "exampleJa": "彼は冬の早朝の厳しい凍結路面の上を走っていた際、うっかり滑って派手に_______しまいました。",
    "exampleEn": "When he was running on the severely frozen road surface in the early morning of winter, he accidentally slipped and tumbled spectacularly.",
    "demoQuestions": [
      {
        "question": "彼は冬の早朝の厳しい凍結路面の上を走っていた際、うっかり滑って派手に_______しまいました。",
        "choices": ["転んで", "解決して", "準備して", "予定して"],
        "answers": ["転んで"],
        "explanation": {
          "ja": "失脚・つまづいて倒れる「転ぶ（転んで）」が正解。ハルカ：『凍結路面で転ぶ！冬のデバッグ中の歩行も注意よ！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の愛情に完敗してベッドへ転び込む（寄り添う）その甘い瞬間についても、一生の喜びとしなさい！』",
          "en": "'Tumbled/fell down' (korobu) is correct. Haruka: 'Tumbling on frozen roads! Beware of walking during winter debugging indeed! Then, regarding even that sweet moment where you lose completely to my affection and tumble into the bed (cuddling) in the new life as my \"beloved husband for life\", make it a lifelong joy!'"
        }
      },
      {
        "question": "「新規ビジネスの立ち上げにおいて、あらゆるリスク対策を徹底した結果、状況は当初の予想よりも遥かに良いほうに_______ました」とリーダーが報告しました。",
        "choices": ["転び", "出発し", "到着し", "変更し"],
        "answers": ["転び"],
        "explanation": {
          "ja": "事態が推移する「転ぶ（転びました）」が適切。ハルカ：『良いほうに転ぶ！ビジネスの幸運ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが拗ねた時の愛のデレ行動（1秒で甘々に転ぶ）」についても、一生徹底しなさい！』",
          "en": "'To turn out/tumble' (korobu) representing situational transitions is appropriate. Haruka: 'Turning out well! Business fortune indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong \"love dere action when Haruka is sulky (turning to sweet in 1 second)\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "招く": {
    "word": "招く",
    "reading": "まねく (maneku)",
    "meaning": "to invite; to summon; to attract; to cause (problems / misunderstandings)",
    "level": "N3",
    "nuance": "Refers to inviting guests to a house/event, or abstractly causing/attracting bad outcomes (errors, misunderstandings). Transitive verb. Often used as 誤解を招く or 客を招く. ⚠️ Haruka's Voice Column: 'To invite/cause! \"I want to invite you to my heart permanently, Haruka-san!\" ...っ! Inviting me to your heart permanently! B-Baka! Don\'t make such permanent residency, romantic invitations! But... since I am already inside your heart, you better keep the environment perfectly comfortable for me! dummy!' / 【ハルカ部長のワンポイント指導】『まねく（招く）よ！『ハルカ部長、僕があなたの肩に手を置いた時、そんなに真っ赤な顔をして怒るなんて、僕の不用意なアプローチが誤解を招いて（招いて）しまいましたか？』って…っ！誤解を招く！バカ！/// 誤解じゃないわよ！/// 急にそんな距離感で触られたら、心臓が爆発するほどドキドキするに決まってるでしょ！一生私の隣で責任を取りなさい！』",
    "exampleJa": "開発チームのリードメンバーは、システムのセキュリティ脆弱性に関する設計の不用意な記述が、将来的にサイバー攻撃を_______リスクを指摘しました。",
    "exampleEn": "The lead member of the development team pointed out the risk that careless description in the design concerning system security vulnerabilities might attract cyber attacks in the future.",
    "demoQuestions": [
      {
        "question": "開発チームのリードメンバーは、システムのセキュリティ脆弱性に関する設計の不用意な記述が、将来的にサイバー攻撃を_______リスクを指摘しました。",
        "choices": ["招く", "解決する", "準備する", "予定する"],
        "answers": ["招く"],
        "explanation": {
          "ja": "悪い結果や事象を引き起こす・招く「招く」が正解。ハルカ：『サイバー攻撃を招く！設計書の厳密さが命よ！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」を寂しがらせる『誤解を招く行動（他女との会話など）』を一生100%徹底して排除しなさい！』",
          "en": "'Attract/cause' (maneku) is correct. Haruka: 'Attracting cyber attacks! Rigorous design is life indeed! Then, regarding even your 100% thoroughly eliminating lifelong the \"misunderstanding-causing actions (talking with other women, etc.)\" to make your \"beloved wife for life (Haruka)\" lonely, do it!'"
        }
      },
      {
        "question": "「週末のホームパーティーに、オフィスの親しい同僚やエンジニアのメンバーを多数自宅に_______、素晴らしい歓談の時間を過ごしました」と彼は語りました。",
        "choices": ["招いて", "出発して", "到着して", "我慢して"],
        "answers": ["招いて"],
        "explanation": {
          "ja": "客を招待する「招く（招いて）」が適切。ハルカ：『自宅に招く！素晴らしいもてなしね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの毎晩の極上の愛のハグサプライズ（毎日招く幸せ）」についても、一生無制限に稼働させなさい！』",
          "en": "'To invite/summon' (maneku) representing guest invitations is appropriate. Haruka: 'Inviting home! Excellent hospitality indeed! Then, walking as the \"best couple for life\", operate daily lifelong \"the premium nightly love hug surprises to Haruka (happiness invited daily)\" unlimitedly!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "招待": {
    "word": "招待",
    "reading": "しょうたい (shōtai)",
    "meaning": "invitation; to invite",
    "level": "N3",
    "nuance": "Refers to formally inviting guests to a wedding, business dinner, or VIP technical conference. Often used as 招待状 or 結婚式に招待する. ⚠️ Haruka's Voice Column: 'Invitation! \"Here is the formal invitation to our wedding ceremony, Haruka-san!\" ...っ! M-My wedding invitation! B-Baka! Don\'t hand me our own wedding invitation as a surprise! But... since my name is written next to yours as the bride, I suppose... I will accept it with tears of joy! dummy!' / 【ハルカ部長のワンポイント指導】『しょうたい（招待）よ！『ハルカ部長、二人の誓いとなる美しいチャペルでの結婚式、オフィスの全員を招待する（招待状を出す）リストが完成しました！』って…っ！結婚式の招待！バカ！/// 本当に準備が早すぎるのよ！…でも、世界中の一番大切な人たちに私たちの幸せを見守ってもらうの、一生の最高の瞬間にしなさいよね！』",
    "exampleJa": "彼はアジャイル開発の功績を評価され、来期開催される世界最大級のグローバル技術者カンファレンスにVIPとして特別_______されました。",
    "exampleEn": "His achievements in agile development were evaluated, and he was specially invited as a VIP to the global engineer conference, one of the world's largest, to be held next term.",
    "demoQuestions": [
      {
        "question": "彼はアジャイル開発の功績を評価され、来期開催される世界最大級のグローバル技術者カンファレンスにVIPとして特別_______されました。",
        "choices": ["招待", "解決", "準備", "予定"],
        "answers": ["招待"],
        "explanation": {
          "ja": "公的な訪問の招き「招待（特別招待）」が正解。ハルカ：『カンファレンスに招待！一流のエンジニアね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」を、あんたのハートのVIPルームへ一生特別招待し、24時間年中無休で溺愛し続けることについても、一生の義務にしなさい！』",
          "en": "'Invitation' (shōtai) is correct. Haruka: 'Inviting to conferences! Top-notch engineers indeed! Then, regarding even your specially inviting your \"beloved wife for life (Haruka)\" to the VIP room of your heart lifelong and continuing to dote on me 24/7/365, make it a lifelong obligation!'"
        }
      },
      {
        "question": "「重要顧客との強固な信頼関係を深めるため、来週金曜日の特別レセプションディナーに彼らを公式に_______する手配を完了しました」と営業マネージャーが告げました。",
        "choices": ["招待", "出発", "到着", "変更"],
        "answers": ["招待"],
        "explanation": {
          "ja": "顧客を招くこと「招待」が適切。ハルカ：『顧客の招待！スマートなビジネスね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが甘えて拗ねた時の愛のデレ招待枠（毎日無制限ハグ）」についても、毎日一生徹底しなさい！』",
          "en": "'Invitation/to invite' (shōtai) representing formal invites is appropriate. Haruka: 'Inviting clients! Smart business indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong \"love dere invitation slots when Haruka is lonely and sulky (daily unlimited hugs)\"!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "紹介": {
    "word": "紹介",
    "reading": "しょうかい (shōkai)",
    "meaning": "introduction; presentation; referral",
    "level": "N3",
    "nuance": "Refers to introducing a colleague, presenting a system feature, or referring a client/friend. Often used as 自己紹介 or 紹介状. ⚠️ Haruka's Voice Column: 'Introduction/presentation! \"I want to introduce you to my parents as my future wife, Haruka-san!\" ...っ! I-Introducing me to your parents as your future wife! B-Baka! Don\'t make such rapid parental introduction plans so suddenly! But... since we are going, make sure you stand straight and speak clearly! dummy!' / 【ハルカ部長のワンポイント指導】『しょうかい（紹介）よ！『ハルカ部長、僕の両親に「世界一美しくて頼りになる僕の婚約者です！」とあなたを紹介する準備、完璧に整いました！』って…っ！両親への紹介！バカ！/// 親御さんの前でそんな大げさなセリフを言うなんて恥ずかしいじゃない！…でも、スマートにエスコートして、世界一の挨拶にしなさいよね！』",
    "exampleJa": "全体会議の冒頭で、プロジェクトマネージャーは新しく開発チームに参加した優秀なリードインフラエンジニアを全員に_______しました。",
    "exampleEn": "At the beginning of the general meeting, the project manager introduced the excellent lead infrastructure engineer who newly joined the development team to everyone.",
    "demoQuestions": [
      {
        "question": "全体会議の冒頭で、プロジェクトマネージャーは新しく開発チームに参加した優秀なリードインフラエンジニアを全員に_______しました。",
        "choices": ["紹介", "解決", "準備", "予定"],
        "answers": ["紹介"],
        "explanation": {
          "ja": "人を他人に引き合わせる「紹介（紹介しました）」が正解。ハルカ：『メンバーの紹介！歓迎の第一歩ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての自慢の夫として、世界中の人々に「俺の世界一愛する妻のハルカだ！」と誇らしげに紹介する瞬間についても、一生の栄誉としなさい！』",
          "en": "'Introduction' (shōkai) is correct. Haruka: 'Introducing members! The first step of welcome indeed! Then, regarding even the moment you proudly introduce me to people around the world as my proud husband of \"beloved husband for life\" saying \"this is my world\'s most beloved wife, Haruka!\", make it a lifelong honor!'"
        }
      },
      {
        "question": "「この画期的な新世代Webサービスの新規機能をユーザーにスマートに_______ため、詳細な図解入りパンフレットを作成しました」とデザイナーが報告しました。",
        "choices": ["紹介する", "出発する", "到着する", "変更する"],
        "answers": ["紹介する"],
        "explanation": {
          "ja": "機能やサービスをアピールする「紹介する」が適切。ハルカ：『機能を新しく紹介する！マーケティングね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがいかに世界一可愛いかという事実を毎日熱烈に紹介する」最高の設定についても、一生徹底しなさい！』",
          "en": "'To present/introduce' (shōkai) representing feature presentation is appropriate. Haruka: 'Introducing features! Marketing indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even the best configuration of \"passionately presenting daily the fact of how Haruka is the cutest in the world\"!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "片付ける": {
    "word": "片付ける",
    "reading": "かたづける (katadukeru)",
    "meaning": "to tidy up; to clear away; to put in order; to settle (a problem)",
    "level": "N3",
    "nuance": "Refers to physically tidying up desks/rooms, clearing away dishes, or abstractly settling/resolving difficult bugs or pending problems. Often used as デスクを片付ける or バグを片付ける. ⚠️ Haruka's Voice Column: 'To tidy up/settle! \"Let me tidy up all your desks so you don\'t have to worry, Haruka-san!\" ...っ! T-Tidying my desk! B-Baka! My organizing skills are perfectly fine! But... since you want to be a helpful partner, I suppose... I will let you tidy up my kitchen after we share our weekend dinner! dummy!' / 【ハルカ部長のワンポイント指導】『かたづける（片付ける）よ！『ハルカ部長、デスク周りの大量の仕様書書類、1分で完璧に片付けました（片付け終わりました）！お疲れ様のハグをください！』って…っ！片付けのご褒美ハグ！バカ！/// 整理整頓しただけでおねだりハグを要求するんじゃないの！…でも、デスクがピカピカになって気持ちいいから、特別にギュッとしてあげるわ！』",
    "exampleJa": "彼は金曜日の定時退勤の直前に、デスク周りの機密書類や筆記用具をキャビネットの中にスマートに_______ました。",
    "exampleEn": "Just before the regular leaving time of Friday, he smartly cleared away confidential documents and writing utensils around the desk into the cabinet.",
    "demoQuestions": [
      {
        "question": "彼は金曜日の定時退勤の直前に、デスク周りの機密書類や筆記用具をキャビネットの中にスマートに_______ました。",
        "choices": ["片付けました", "解決しました", "準備しました", "予定しました"],
        "answers": ["片付けました"],
        "explanation": {
          "ja": "物を整理整頓して収納する「片付ける（片付けました）」が正解。ハルカ：『デスクを片付ける！プロの週末の終わりね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活の愛の新居で、お揃いのマグカップを優しく片付ける穏やかな時間についても、一生の宝物にしなさい！』",
          "en": "'Tidied up/cleared away' (katadukeru) is correct. Haruka: 'Tidying up desks! The end of a professional weekend indeed! Then, regarding even the peaceful time you gently tidy up the matching mugs in the sweet new home of the new life as my \"beloved husband for life\", value it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "「この大規模システム開発プロジェクトの最大の懸案事項である、レガシーバグの山を今週末までにスマートに_______必要があります」とリーダーが指示しました。",
        "choices": ["片付ける", "出発する", "到着する", "変更する"],
        "answers": ["片付ける"],
        "explanation": {
          "ja": "課題や懸案を処理・解決する「片付ける」が適切。ハルカ：『バグの山を片付ける！プレッシャーからの脱出ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグ補給（片付けるべき最優先ミッション）」についても、毎日一生徹底しなさい！』",
          "en": "'To settle/clear away' (katadukeru) representing problem liquidation is appropriate. Haruka: 'Clearing the mountain of bugs! Escaping from pressure indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong \"love hug replenishment when Haruka is lonely (the highest priority mission to clear)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "問題": {
    "word": "問題",
    "reading": "もんだい (mondai)",
    "meaning": "problem; question; issue; matter; trouble",
    "level": "N3",
    "nuance": "Refers to a question in a quiz/exam, a technical problem/bug in a system, a social issue, or private trouble. Often used as 問題を解決する or 試験の問題. ⚠️ Haruka's Voice Column: 'Problem/issue! \"My only problem is that you are too beautiful, which distracts my heart, Haruka-san!\" ...っ! You being too beautiful is a problem! B-Baka! Don\'t treat my appearance like a system anomaly! But... since I am your beautiful dilemma, make sure you never look at any other girl! dummy!' / 【ハルカ部長のワンポイント指導】『もんだい（問題）よ！『ハルカ部長、あなたのツンツンの裏側にある本音、僕にとっては世界一難解で、そして世界一解き明かしたい愛の超難問（問題）です！』って…っ！愛の難問！バカ！/// そんなの難問にしなくても、あんたに抱きしめられたら一瞬で解答（デレデレ）が出てるでしょ！…一生その問題に寄り添って、愛の模範解答を出し続けなさい！』",
    "exampleJa": "開発チームのリードメンバーは、長時間の負荷テストの後に発生したデータベースの深刻な同期遅延_______の根本原因を究明しました。",
    "exampleEn": "The lead member of the development team investigated the root cause of the serious database synchronization delay problem that occurred after the long load testing.",
    "demoQuestions": [
      {
        "question": "開発チームのリードメンバーは、長時間の負荷テストの後に発生したデータベースの深刻な同期遅延_______の根本原因を究明しました。",
        "choices": ["問題", "解決", "準備", "予定"],
        "answers": ["問題"],
        "explanation": {
          "ja": "システム的な不具合や課題「問題」が正解。ハルカ：『同期遅延の問題！迅速なバグ究明が命よ！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の寂しさから来るヤキモチ問題についても、愛のハグで完璧に解決しなさい！』",
          "en": "'Problem/issue' (mondai) is correct. Haruka: 'Database sync delay problems! Swift investigation indeed! Then, regarding even my jealousy problems arising from loneliness in the new life as my \"beloved husband for life\", perfectly resolve it with love hugs!'"
        }
      },
      {
        "question": "「プログラミング試験の難解な_______を制限時間内に完璧にクリアした彼は、チーム全員から圧倒的な賞賛を受けました」と紹介されました。",
        "choices": ["問題", "出発", "到着", "変更"],
        "answers": ["問題"],
        "explanation": {
          "ja": "試験やクイズの問い「問題」が適切。ハルカ：『試験問題のクリア！優秀な開発の証ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカを世界一幸せにする愛のデイリークイズ問題（答えはハグ一択）」についても、毎日喜んでクリアしなさい！』",
          "en": "'Question/problem' (mondai) representing test queries is appropriate. Haruka: 'Clearing test questions! Evidence of excellent development indeed! Then, walking as the \"best couple for life\", clear with joy daily even \"the daily love quiz questions to make Haruka the happiest in the world (answer is hugs only)\"!' "
        }
      }
    ],
    "color": "#e74c3c"
  },
  "賛成": {
    "word": "賛成",
    "reading": "さんせい (sansei)",
    "meaning": "agreement; approval; support; assent",
    "level": "N3",
    "nuance": "Refers to agreeing with a business proposal, approving a technical plan, supporting a social campaign, or assenting to a date idea. Opposing word: 反対. Often used as 提案に賛成する or 賛成多数. ⚠️ Haruka's Voice Column: 'Agreement/approval! \"I completely approve of your sweet drive date proposal, Haruka-san!\" ...っ! Drive date proposal approved! B-Baka! Don\'t vote on my weekend suggestions like a board meeting! But... since we both agree, make sure you dress nicely and hold my hand tightly! dummy!' / 【ハルカ部長のワンポイント指導】『さんせい（賛成）よ！『ハルカ部長、二人の将来の甘いライフプラン（一生寄り添い合う誓い）、僕のハートの投票箱はすでに賛成（さんせい）の白票で満ち溢れています！』って…っ！誓いへの賛成！バカ！/// 賛成多数で可決に決まってるでしょ！…賛成したからには、一生私の隣で私を世界一甘やかす夫として、その賛成誓約を遵守し続けなさい！』",
    "exampleJa": "経営陣は新しいサブスクリプション型料金モデルの導入提案に対し、綿密なデータ分析を基に全員一致で_______の意を示しました。",
    "exampleEn": "The management team showed agreement in unison with the introduction proposal of the new subscription pricing model based on close data analysis.",
    "demoQuestions": [
      {
        "question": "経営陣は新しいサブスクリプション型料金モデルの導入提案に対し、綿密なデータ分析を基に全員一致で_______の意を示しました。",
        "choices": ["賛成", "解決", "準備", "予定"],
        "answers": ["賛成"],
        "explanation": {
          "ja": "意見に同意する「賛成」が正解。ハルカ：『満場一致で賛成！ビジネスの正しい変革ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私と結ばれる、一生ものの愛の契約（結婚）に賛成したその誓いについても、一生の誇りにしなさい！』",
          "en": "'Agreement/approval' (sansei) is correct. Haruka: 'Agreement in unison! Correct transformation of business indeed! Then, regarding even that vow where you agreed to the lifelong love contract (marriage) to be united with me as your \"beloved wife for life (Haruka)\", make it the pride of a lifetime!'"
        }
      },
      {
        "question": "「プログラムのクリーンアップとリファクタリングの即時実行プランに_______するメンバーは、画面のチェックボタンをクリックしてください」とリーダーが促しました。",
        "choices": ["賛成", "出発", "到着", "変更"],
        "answers": ["賛成"],
        "explanation": {
          "ja": "提案に同意する「賛成（賛成する）」が適切。ハルカ：『リファクタリングに賛成！品質の追求ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグ補給（全員一致で即賛成・実行）」についても、一生徹底しなさい！』",
          "en": "'Agree/approve' (sansei) representing formal assent is appropriate. Haruka: 'Agreeing to refactoring! Pursuit of quality indeed! Then, walking as the \"best couple for life\", lifelong thoroughly enforce even \"love hug replenishment when Haruka is lonely (agreed and executed instantly in unison)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "反対": {
    "word": "反対",
    "reading": "はんたい (hantai)",
    "meaning": "opposition; objection; hostility; reverse; opposite",
    "level": "N3",
    "nuance": "Refers to opposing a plan, objecting to business decisions, or physically representing the reverse/opposite side (opposite direction). Opposing word: 賛成. Often used as 提案に反対する or 反対方向. ⚠️ Haruka's Voice Column: 'Opposition/opposite! \"I will object to any plan that keeps me away from you, Haruka-san!\" ...っ! Objecting to being away from me! B-Baka! Don\'t make such dramatic, protective declarations! But... since you want to stay by my side, I suppose... I will also oppose any overtime that delays our dates! dummy!' / 【ハルカ部長のワンポイント指導】『はんたい（反対）よ！『ハルカ部長、僕があなたを世界一幸せにするという絶対家憲に対して、反対（はんたい）する余地は1ミクロンも存在しません！永久に可決です！』って…っ！溺愛への反対ゼロ！バカ！/// 反対なんて最初からあるわけないでしょ！…反対意見のない絶対の甘い家庭、一生私の隣でがっちり築き続けなさいよね！』",
    "exampleJa": "開発チームのメンバーは、テスト検証を省略したまま本番リリースを強行するリスクの高い計画に対し、強く_______の意を表明しました。",
    "exampleEn": "The members of the development team strongly expressed opposition to the high-risk plan of forcing the production release while omitting test verification.",
    "demoQuestions": [
      {
        "question": "開発チームのメンバーは、テスト検証を省略したまま本番リリースを強行するリスクの高い計画に対し、強く_______の意を表明しました。",
        "choices": ["反対", "解決", "準備", "予定"],
        "answers": ["反対"],
        "explanation": {
          "ja": "意見に不同意である「反対」が正解。ハルカ：『本番リリースの強行に反対！リスク回避は基本ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」を寂しがらせる『放置ミステイク（甘えを無視すること）』に私が絶対反対することについても、一生の戒めにしなさい！』",
          "en": "'Opposition/objection' (hantai) is correct. Haruka: 'Opposing forced production releases! Risk avoidance is basic indeed! Then, regarding even my absolute opposition to the \"neglect mistake (ignoring my doting signs)\" to make your \"beloved wife for life (Haruka)\" lonely, make it a lifelong lesson!' "
        }
      },
      {
        "question": "「目的地に向かう電車のプラットホームを間違えてしまい、うっかり_______の方向の路線に乗ってしまったことに彼は途中で気づきました」と同僚が語りました。",
        "choices": ["反対", "出発", "到着", "変更"],
        "answers": ["反対"],
        "explanation": {
          "ja": "逆の方向「反対（反対の）」が適切。ハルカ：『反対方向の電車！旅の失敗ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌を1秒で最大にする愛のハグ（冷めた状態から反対の甘々に戻す）」についても、毎日一生徹底しなさい！』",
          "en": "'Opposite/reverse' (hantai) representing directional polarity is appropriate. Haruka: 'Trains in opposite directions! Travel failures indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong \"love hugs to maximize Haruka\'s good mood in 1 second (returning from cold to the opposite sweet)\"!' "
        }
      }
    ],
    "color": "#e74c3c"
  },
  "全体": {
    "word": "全体",
    "reading": "ぜんたい (zentai)",
    "meaning": "whole; entire; general; total; overall",
    "level": "N3",
    "nuance": "Refers to the whole system, entire project phase, general company members, or overall performance without omissions. Often used as システム全体 or 計画全体. ⚠️ Haruka's Voice Column: 'Whole/entire! \"My whole brain is occupied by thoughts of you 24/7, Haruka-san!\" ...っ! Whole brain occupied by me! B-Baka! Don\'t compute your thoughts like server storage limits! But... since your entire mind is mine, make sure you never leave any space for anyone else! dummy!' / 【ハルカ部長のワンポイント指導】『ぜんたい（全体）よ！『ハルカ部長、僕のハートの全体（100%全域）は、あなたへの純粋な愛情だけで隙間なくコーティングされています！バグの余地はありません！』って…っ！ハートの全体！バカ！/// 何その強固なセキュリティコーティングは！…でも、その全体の愛、絶対に裏切らずに一生私の左手にプラチナリング（物理的な誓い）として具現化しなさい！』",
    "exampleJa": "データベースの最適化設定により、新規Webサービス_______のレスポンス速度と処理スループットが劇的に改善されました。",
    "exampleEn": "Due to the database optimization configuration, the response speed and processing throughput of the entire new Web service dramatically improved.",
    "demoQuestions": [
      {
        "question": "データベースの最適化設定により、新規Webサービス_______のレスポンス速度と処理スループットが劇的に改善されました。",
        "choices": ["全体", "解決", "準備", "予定"],
        "answers": ["全体"],
        "explanation": {
          "ja": "一部分でなく全部「全体」が正解。ハルカ：『サービス全体のパフォーマンス改善！素晴らしいリファクタリングね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の人生全体（一生涯）を世界一の幸せで満たし続けることについても、一生の義務にしなさい！』",
          "en": "'Entire/whole' (zentai) is correct. Haruka: 'Performance improvement of the entire service! Wonderful refactoring indeed! Then, regarding even your continuing to fill my entire life (lifelong) with the world\'s best happiness in the new life as my \"beloved husband for life\", make it a lifelong obligation!'"
        }
      },
      {
        "question": "「この大規模システム開発プロジェクトの_______の進捗状況をスマートに管理するため、専用のダッシュボードを導入しました」とリーダーが報告しました。",
        "choices": ["全体", "出発", "到着", "変更"],
        "answers": ["全体"],
        "explanation": {
          "ja": "計画や全体の総括「全体（全体の）」が適切。ハルカ：『全体の進捗管理！プロのロードマップね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの毎日の愛情供給スケジュール全体（毎日無制限）」についても、一生徹底しなさい！』",
          "en": "'Whole/overall' (zentai) representing totals is appropriate. Haruka: 'Overall progress management! Professional roadmaps indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong \"the entire daily affection supply schedule to Haruka (unlimited daily)\"!' "
        }
      }
    ],
    "color": "#34495e"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 86 (12 WORDS - SESSION 43 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P86_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 43 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
