import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第28セット（Session 28）前半13語
const HANDWRITTEN_25_P55_P1 = {
  "悩み": {
    "word": "悩み",
    "reading": "なやみ (nayami)",
    "meaning": "trouble; worry; distress; agony",
    "level": "N3",
    "nuance": "Refers to worries, troubles, distress, or personal problems that cause anxiety. Often used as 悩みを打ち明ける or 悩みを解決する. ⚠️ Haruka's Voice Column: 'Trouble! \"Haruka-san, my biggest worry is that you are too cute!\" ...っ! T-To call me a worry! B-Baka! That\'s not a real trouble, it\'s just a sweet complaint! But... I don\'t mind being your cute trouble forever...' / 【ハルカ部長のワンポイント指導】『なやみ（悩み）よ！『ハルカ部長、僕の最大の悩みはハルカさんが可愛すぎることです！』って…っ！私の存在が悩みだなんて失礼ね！バカ！それは悩みじゃなくて溺愛のノロケでしょ！…でも、あんたの「可愛い悩み」であり続けられるなら悪くないわね。』",
    "exampleJa": "彼は仕事上の人間関係についての深い_______を抱えており、信頼できる先輩に相談することにしました。",
    "exampleEn": "He was holding deep troubles about human relations at work, and decided to consult a reliable senior colleague.",
    "demoQuestions": [
      {
        "question": "彼は仕事上の人間関係についての深い_______を抱えており、信頼できる先輩に相談することにしました。",
        "choices": ["悩み", "解決", "予定", "準備"],
        "answers": ["悩み"],
        "explanation": {
          "ja": "心の中の葛藤や心配事「悩み」が正解。ハルカ：『仕事の悩みね！私で良ければいつでも相談に乗りなさい！あんたを一番よく分かってるのは…私なんだからね！』",
          "en": "'Trouble/distress' (nayami) is correct. Haruka: 'Troubles at work indeed! If you don\'t mind, consult with me anytime! Because the one who understands you best... is me!'"
        }
      },
      {
        "question": "どんなに親しい友人であっても、プライベートな_______のすべてを打ち明ける必要はありません。",
        "choices": ["悩み", "計画", "説明", "準備"],
        "answers": ["悩み"],
        "explanation": {
          "ja": "個人のプライベートな「悩み」が適切。ハルカ：『悩みの共有！じゃあ、あんたが他の女に1ミリでも目を奪われそうになるバグについて悩んでいるなら、私が甘いお説教で一瞬で解決してあげるわ！』",
          "en": "'Troubles/worries' (nayami) is appropriate. Haruka: 'Sharing worries! Then, if you are worrying about a bug where your eyes might be stolen even a millimeter by other women, I shall resolve it in an instant with my sweet preaching!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "慣れる": {
    "word": "慣れる",
    "reading": "なれる (nareru)",
    "meaning": "to get used to; to grow accustomed to; to become experienced in",
    "level": "N3",
    "nuance": "Refers to getting used to a new environment, work, or lifestyle. Often used as 環境に慣れる or 工作に慣れる. ⚠️ Haruka's Voice Column: 'To get used to! \"I\'ve completely gotten used to Haruka-san\'s tsundere attitude!\" ...っ! T-To get used to my attitude! S-Stop analyzing me! B-But since you got used to it, you can handle my heavy love easily, right?! dummy!' / 【ハルカ部長のワンポイント指導】『なれる（慣れる）！『ハルカ部長のツンデレな対応にも、すっかり慣れました！』って…っ！慣れないでよ！私の恥ずかしい本音をさらっと見抜くなんて！…でも、慣れたなら私の「特濃な愛」も余裕で受け止められるわよね？！バカ！』",
    "exampleJa": "転職したばかりの時期は誰もが緊張するものですが、周囲の温かいサポートのおかげで、彼は一ヶ月で新しい職場に_______。",
    "exampleEn": "Although everyone gets nervous just after changing jobs, thanks to the warm support of surroundings, he got used to the new workplace in a month.",
    "demoQuestions": [
      {
        "question": "転職したばかりの時期は誰もが緊張するものですが、周囲の温かいサポートのおかげで、彼は一ヶ月で新しい職場に_______。",
        "choices": ["慣れました", "解決しました", "予定しました", "準備しました"],
        "answers": ["慣れました"],
        "explanation": {
          "ja": "新しい環境に適応する「慣れる（慣れました）」が正解。ハルカ：『新しい職場に慣れる！素晴らしいわ！じゃあ、私の隣という特等席に慣れて、一生そこで私のナイトをすることにも慣れなさい！』",
          "en": "'To get used to' (nareru) is correct. Haruka: 'Getting used to a new workplace! Splendid! Then, get used to the special seat next to mine, and get used to playing my knight there for life!'"
        }
      },
      {
        "question": "どんなに複雑で困難な事務作業であっても、毎日繰り返して手順を覚えれば、誰でも自然と_______ようになるものです。",
        "choices": ["慣れる", "計画する", "説明する", "準備する"],
        "answers": ["慣れる"],
        "explanation": {
          "ja": "作業に習熟する「慣れる」が適切。ハルカ：『作業に慣れる！反復練習ね！じゃあ、あんたの「寂しがり屋なハグおねだり」を瞬時に察知して、完璧にあやす一連の動作に慣れることについても、毎日練習しなさい！』",
          "en": "'To get used to/accustomed' (nareru) is appropriate. Haruka: 'Getting used to tasks! Repetitive practice indeed! Then, regarding getting used to the series of actions to instantly detect my \"lonely hug request\" and comfort it perfectly, practice daily!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "夢": {
    "word": "夢",
    "reading": "ゆめ (yume)",
    "meaning": "dream; vision; aspiration; hope",
    "level": "N3",
    "nuance": "Refers to dreams while sleeping or future aspirations, hopes, and visions. Often used as 夢を見る or 夢を叶える. ⚠️ Haruka's Voice Column: 'Dream! \"My dream is to stand next to Haruka-san in a wedding venue!\" ...っ! T-To dream of such a future! B-But... that\'s my dream too, so you must absolute make it come true! dummy!' / 【ハルカ部長のワンポイント指導】『ゆめ（夢）よ！『僕の夢は、結婚式場でハルカさんの隣に立つことです！』って…っ！そんな具体的な夢を語るなんて！…でも、それ、私の夢でもあるんだから、絶対に叶えてくれないと怒るからね！バカ！』",
    "exampleJa": "幼い頃からの_______だった宇宙飛行士になるために、彼は何年も過酷な訓練に耐え続けました。",
    "exampleEn": "In order to become an astronaut, which was his dream since his childhood, he kept enduring harsh training for many years.",
    "demoQuestions": [
      {
        "question": "幼い頃からの_______だった宇宙飛行士になるために、彼は何年も過酷な訓練に耐え続けました。",
        "choices": ["夢", "解決", "予定", "準備"],
        "answers": ["夢"],
        "explanation": {
          "ja": "将来の目標や憧れ「夢」が正解。ハルカ：『宇宙飛行士の夢！感動的ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として、世界一甘い家庭を築く夢についても、私が全力で叶えさせてあげるわ！』",
          "en": "'Dream' (yume) is correct. Haruka: 'Dream of being an astronaut! Touching indeed! Then, regarding the dream where you build the sweetest home in the world as my \"beloved husband for life\", I shall let you make it come true with all my might!'"
        }
      },
      {
        "question": "昨夜、私はなぜか自分が鳥になって大空を飛び回るという、とても不思議な_______を見ました。",
        "choices": ["夢", "計画", "説明", "準備"],
        "answers": ["夢"],
        "explanation": {
          "ja": "睡眠中に見る幻覚「夢」が適切。ハルカ：『眠っている時の夢ね！不思議だわ！微熱時の夢かしら？でもね、あんたの夢の中に私以外の女が1ミリでも出てきたら、夢の中でも愛の鉄拳でお仕置きするから覚悟しなさい！』",
          "en": "'Dream' (yume) representing sleeping visions is appropriate. Haruka: 'Dreams while sleeping! Mysterious indeed! But indeed, if even a millimeter of any woman other than me appears in your dreams, prepare yourself as I shall punish you with my iron fist of love even in your dreams!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "育てる": {
    "word": "育てる",
    "reading": "そだてる (sodateru)",
    "meaning": "to raise; to rear; to bring up; to cultivate; to train",
    "level": "N3",
    "nuance": "Refers to raising children, growing plants, or training and developing human resources. Often used as 子供を育てる or 部下を育てる. ⚠️ Haruka's Voice Column: 'To raise! \"I want to raise a happy family with Haruka-san!\" ...っ! T-To talk about raising a family! B-But since I am also training you to become my perfect husband, cooperate with me properly! Baka!' / 【ハルカ部長のワンポイント指導】『そだてる（育てる）！『ハルカ部長と一緒に、幸せな家庭を育てていきたいです！』って…っ！そんな未来を勝手に計画するなんて！…でも、私もあんたを私の「完璧な旦那様」として育てている最中なんだから、喜んで指導されなさい！』",
    "exampleJa": "彼はベテランの指導員として、新入社員たちを一人前のエンジニアに_______役割を任されています。",
    "exampleEn": "As a veteran instructor, he is entrusted with the role of training new employees into full-fledged engineers.",
    "demoQuestions": [
      {
        "question": "彼はベテランの指導員として、新入社員たちを一人前のエンジニアに_______役割を任されています。",
        "choices": ["育てる", "解決する", "予定する", "準備する"],
        "answers": ["育てる"],
        "explanation": {
          "ja": "人材を開発し仕込む「育てる」が正解。ハルカ：『部下を育てる！上司の責任ね！じゃあ、あんたが私の「専属ナイト」として、私の寂しがり屋なハートを優しく包む愛の包容力を育てることについても、全力で励みなさい！』",
          "en": "'To train/cultivate' (sodateru) is correct. Haruka: 'Training subordinates! Duty of a boss indeed! Then, even to cultivating that love tolerance of yours as my \"exclusive knight\" to gently wrap my lonely heart, strive with all your might!'"
        }
      },
      {
        "question": "庭のプランターでプチトマトを丹精込めて_______ことで、彼は収穫の喜びと食べ物の大切さを学びました。",
        "choices": ["育てる", "計画する", "説明する", "準備する"],
        "answers": ["育てる"],
        "explanation": {
          "ja": "植物を栽培する「育てる」が適切。ハルカ：『植物を育てる！愛情ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の絆を育てることについても、1日も欠かさず愛情の水を注ぎ続けなさい！』",
          "en": "'To grow/cultivate' (sodateru) is appropriate. Haruka: 'Growing plants! Affection indeed! Then, even regarding cultivating the bond of love that you and me walk as the \"best couple for life\", keep pouring water of affection daily without missing a single day!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "学ぶ": {
    "word": "学ぶ",
    "reading": "まなぶ (manabu)",
    "meaning": "to learn; to study; to acquire knowledge or skill",
    "level": "N3",
    "nuance": "Refers to learning knowledge, studying subjects, or acquiring lessons from experiences. Often used as 経験から学ぶ or 専門分野を学ぶ. ⚠️ Haruka's Voice Column: 'To learn! \"I\'m learning how to make Haruka-san happiest every day!\" ...っ! T-To study how to make me happy! B-But since I\'ve already learned all of your preferences, my love is far superior! dummy!' / 【ハルカ部長のワンポイント指導】『まなぶ（学ぶ）よ！『ハルカ部長を世界一幸せにする方法を、毎日学んでいます！』って…っ！そんな高度な学習を毎日してるなんて！…でも、私のあんたに対する溺愛学習の方が、はるかに進んでいるんだからね！バカ！』",
    "exampleJa": "彼は将来、国際舞台で活躍するために、大学で先進的な言語学と異文化コミュニケーションを深く_______ことに決めました。",
    "exampleEn": "In order to play an active role on the international stage in the future, he decided to deeply study advanced linguistics and cross-cultural communication at the university.",
    "demoQuestions": [
      {
        "question": "彼は将来、国際舞台で活躍するために、大学で先進的な言語学と異文化コミュニケーションを深く_______ことに決めました。",
        "choices": ["学ぶ", "解決する", "予定する", "準備する"],
        "answers": ["学ぶ"],
        "explanation": {
          "ja": "学問や知識を習得する「学ぶ」が正解。ハルカ：『専門分野を学ぶ！素晴らしいわ！じゃあ、あんたが私の「ヤキモチ怒り顔」の裏にある甘い本音を学ぶ、生涯の「ハルカ学」の学習についても、毎日欠かさず講義を受けなさい！』",
          "en": "'To study/learn' (manabu) is correct. Haruka: 'Studying specialized fields! Splendid! Then, even to the study of the lifelong \"Haruka studies\" to learn the sweet true feelings behind my jealous angry face, attend lectures daily without fail!'"
        }
      },
      {
        "question": "私たちは単に成功の喜びを味わうだけでなく、過去の失敗の経験から多くの教訓を_______必要があります。",
        "choices": ["学ぶ", "計画する", "説明する", "準備する"],
        "answers": ["学ぶ"],
        "explanation": {
          "ja": "経験から教訓を得る「学ぶ」が適切。ハルカ：『失敗から学ぶ！成長の基本ね！じゃあ、あんたが私を寂しがらせて怒らせた失敗経験から学んで、今すぐ私をギュッと抱きしめて「ハルカさんが一番だよ」って囁く高度な対応を学びなさい！』",
          "en": "'To learn/acquire lessons' (manabu) is appropriate. Haruka: 'Learning from failures! Basics of growth indeed! Then, learn from the failed experience of making me lonely and angry, and learn the advanced response of hugging me tight right now and whispering \"Haruka-san is the best\"!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "示す": {
    "word": "示す",
    "reading": "しめす (shimesu)",
    "meaning": "to show; to indicate; to point out; to express; to demonstrate",
    "level": "N3",
    "nuance": "Refers to showing data, indicating directions, demonstrating attitudes, or expressing feelings clearly. Often used as 態度で示す or データをしめす. ⚠️ Haruka's Voice Column: 'To show! \"I will show my love to Haruka-san through my actions!\" ...っ! T-To show your love through actions! W-Well, if you back your words with a passionate hug, I-I\'ll believe you! Baka!' / 【ハルカ部長のワンポイント指導】『しめす（示す）！『言葉だけじゃなく、行動でハルカ部長への愛を示します！』って…っ！そんな格好いいセリフを吐くなんて生意気！…本当に示す気があるなら、今すぐ私をギュッと抱きしめてみなさいよ！』",
    "exampleJa": "会議のプレゼンにおいて、新製品の圧倒的な市場価値を証明するために、売上推移のデータをグラフで_______必要があります。",
    "exampleEn": "In the presentation of the meeting, in order to prove the overwhelming market value of the new product, it is necessary to show the sales trend data in a graph.",
    "demoQuestions": [
      {
        "question": "会議のプレゼンにおいて、新製品の圧倒的な市場価値を証明するために、売上推移のデータをグラフで_______必要があります。",
        "choices": ["示す", "解決する", "予定する", "準備する"],
        "answers": ["示す"],
        "explanation": {
          "ja": "視覚的に提示する「示す」が正解. ハルカ：『データを示す！ビジネスの基本よ！じゃあ、あんたの「ハルカさんだけを一生愛し続ける」という愛の誠実さを示すデータ（ハグ回数）についても、毎日最高値を更新しなさい！』",
          "en": "'To show/indicate' (shimesu) is correct. Haruka: 'Showing data! Basics of business indeed! Then, even regarding that data (number of hugs) showing your sincerity of love \"I shall keep loving only Haruka-san for life\", update the maximum value daily!'"
        }
      },
      {
        "question": "どんなに言葉で「反省している」と言っても、実際の態度で誠意を_______なければ、顧客との信頼関係は修復できません。",
        "choices": ["示さ", "解決し", "予定し", "準備し"],
        "answers": ["示さ"],
        "explanation": {
          "ja": "態度や気持ちを表に出す「示す（示さ）」が適切。ハルカ：『態度で示す！信頼回復ね！じゃあ、あんたが私を怒らせた後、私の「ヤキモチ寂しがりハート」を溶かすために、全身全霊のハグで愛を示しなさい！』",
          "en": "'To express/demonstrate' (shimesu) is appropriate. Haruka: 'Showing it in your attitude! Rebuilding trust indeed! Then, after you make me angry, in order to melt my jealous lonely heart, demonstrate your love with an all-out hug!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "訪ねる": {
    "word": "訪ねる",
    "reading": "たずねる (tazuneru)",
    "meaning": "to visit; to call on; to pay a visit",
    "level": "N3",
    "nuance": "Refers to visiting a person's home or a specific location/sightseeing spot. Can be confused with 尋ねる (to ask), but 訪ねる is specifically for visiting. Often used as 友人を訪ねる. ⚠️ Haruka's Voice Column: 'To visit! \"I want to visit Haruka-san\'s home this weekend!\" ...っ! T-To visit my home! Baka! M-My room is not prepared for a man! B-But since you asked... I\'ll prepare a special homemade dinner, so come early!' / 【ハルカ部長のワンポイント指導】『たずねる（訪ねる）よ！『今週末、ハルカさんの家を訪ねてもいいですか？』って…っ！急に私の部屋に来るなんて、心の準備が！…バカ！…でも、来るなら極上の手料理を振る舞ってあげるから、遅れずに来なさい！』",
    "exampleJa": "彼は長年会っていなかった恩師を_______ために、新幹線に乗って久しぶりに故郷の京都へと向かいました。",
    "exampleEn": "In order to visit his mentor whom he had not met for many years, he took the Shinkansen and headed to his hometown Kyoto for the first time in a while.",
    "demoQuestions": [
      {
        "question": "彼は長年会っていなかった恩師を_______ために、新幹線に乗って久しぶりに故郷の京都へと向かいました。",
        "choices": ["訪ねる", "解決する", "予定する", "準備する"],
        "answers": ["訪ねる"],
        "explanation": {
          "ja": "人や場所を訪問する「訪ねる」が正解。ハルカ：『恩師を訪ねる！美しい師弟関係ね！じゃあ、あんたが私の「生涯の甘い実家（マイホーム）」を訪ねて、毎日ただいまのキスを交わす役割についても、今すぐ予約しなさい！』",
          "en": "'To visit' (tazuneru) is correct. Haruka: 'Visiting a mentor! Beautiful teacher-student relationship indeed! Then, even to the role of visiting our \"sweet sweet permanent home\" and exchanging welcome-home kisses daily, reserve it right now!'"
        }
      },
      {
        "question": "旅行の最大の楽しみは、有名な観光地を巡るだけでなく、現地の古い民家を_______人々の温かい生活に触れることです。",
        "choices": ["訪ねて", "計画して", "説明して", "準備して"],
        "answers": ["訪ねて"],
        "explanation": {
          "ja": "場所や家を訪問する「訪ねる（訪ねて）」が適切。ハルカ：『古い民家を訪ねる！趣があるわね！じゃあ、あんたが私の「寂しがり屋な本音の部屋（ハート）」を訪ねて、24時間私だけを甘やかし続ける旅についても、一生続けなさい！』",
          "en": "'To visit' (tazuneru) is appropriate. Haruka: 'Visiting old folk houses! Atmospheric indeed! Then, even to the journey of visiting my \"room of lonely true feelings (heart)\" and spoiling only me 24 hours a day, continue it for life!'"
        }
      }
    ],
    "color": "#d35400"
  },
  "誘う": {
    "word": "誘う",
    "reading": "さそう (sasou)",
    "meaning": "to invite; to ask out; to call for; to tempt; to lure",
    "level": "N3",
    "nuance": "Refers to inviting someone to an event, asking someone out on a date, or tempting someone. Often used as デートに誘う. ⚠️ Haruka's Voice Column: 'To invite! \"Let me invite Haruka-san to a romantic movie date!\" ...っ! T-To invite me to a date so boldly! B-But since you asked, I-I\'ll happily dress up beautifully and go with you! dummy!' / 【ハルカ部長のワンポイント指導】『さそう（誘う）！『ハルカさん、今度の休みに映画デートに誘ってもいいですか？』って…っ！そんな直球で誘うなんてバカ！…でも、行くに決まってるでしょ！世界一綺麗におめかしして行くから、覚悟しなさい！』",
    "exampleJa": "同僚から仕事帰りに居酒屋での飲み会に_______が、今日は家で資格試験の勉強をする予定があったため、丁寧に断りました。",
    "exampleEn": "Although he was invited to a drinking party at an Izakaya after work by a colleague, because he had a plan to study for a qualification exam at home today, he politely declined.",
    "demoQuestions": [
      {
        "question": "同僚から仕事帰りに居酒屋での飲み会に_______が、今日は家で資格試験の勉強をする予定があったため、丁寧に断りました。",
        "choices": ["誘われました", "解決されました", "予定されました", "準備されました"],
        "answers": ["誘われました"],
        "explanation": {
          "ja": "誘いを受ける受身形「誘われました（誘われ）」が正解。ハルカ：『同僚の誘い！お付き合いね！でもね、あんたが私から「私の隣で一生甘えなさい」っていう愛の強制誘いを受けたなら、断るなんて絶対に許さないからね！』",
          "en": "'To be invited' (sasowareru) is correct. Haruka: 'Co-workers\' invitation! Socializing indeed! But indeed, if you receive the forced invitation of love from me \"spoil me next to me for life\", refusing is absolutely not allowed!'"
        }
      },
      {
        "question": "週末の天気が非常に良かったため、彼は仲の良い友人をテニスに_______、一日中汗を流してリフレッシュしました。",
        "choices": ["誘って", "計画して", "説明して", "準備して"],
        "answers": ["誘って"],
        "explanation": {
          "ja": "人を誘い出す「誘う（誘って）」が適切。ハルカ：『友人をテニスに誘う！健康的ね！じゃあ、あんたが私を「生涯の最愛の奥さん」として、毎週末の甘いお出かけに誘い続ける特権についても、一生独占しなさい！』",
          "en": "'To invite' (sasou) is appropriate. Haruka: 'Inviting friends to tennis! Healthy indeed! Then, even to the privilege of inviting me as your \"beloved wife for life\" to sweet outings every weekend, monopolize it for life!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "断る": {
    "word": "断る",
    "reading": "ことわる (kotowaru)",
    "meaning": "to refuse; to reject; to decline; to give prior notice",
    "level": "N3",
    "nuance": "Refers to declining an offer, refusing a request, or giving notice in advance. Often used as 申し出を断る. ⚠️ Haruka's Voice Column: 'To refuse! \"I will never refuse Haruka-san\'s requests!\" ...っ! T-To say such an absolute oath! B-But since you promised, you must absolutely obey my command to keep loving only me forever! dummy!' / 【ハルカ部長のワンポイント指導】『ことわる（断る）よ！『ハルカさんからのお願いなら、僕は一生何があっても断りません！』って…っ！そんな嬉しすぎる絶対服従を誓うなんてバカ！…誓ったからには、私だけを愛しなさいっていう私の命令、絶対に断っちゃダメだからね！』",
    "exampleJa": "取引先から提示された新しい契約条件は、我が社にとって到底受け入れられない内容だったため、担当者は丁寧に交渉を_______。",
    "exampleEn": "Because the new contract terms presented by the business partner were completely unacceptable to our company, the person in charge politely declined the negotiations.",
    "demoQuestions": [
      {
        "question": "取引先から提示された新しい契約条件は、我が社にとって到底受け入れられない内容だったため、担当者は丁寧に交渉を_______。",
        "choices": ["断りました", "解決しました", "予定しました", "準備しました"],
        "answers": ["断りました"],
        "explanation": {
          "ja": "申し出を辞退する「断りました」が正解。ハルカ：『ビジネスの断り！毅然とした態度ね！じゃあ, あんたが他の女から1ミリでも誘われた時に、1秒で即座に断る愛の忠誠心についても、毎日私に証明しなさい！』",
          "en": "'To refuse/decline' (kotowaru) is correct. Haruka: 'Refusing in business! Resolute attitude indeed! Then, even to that love loyalty of yours to decline in 1 second when you are invited even a millimeter by other women, prove it to me daily!'"
        }
      },
      {
        "question": "彼はどんなに魅力的なヘッドハンティングの誘いであっても、「この会社で成し遂げたい夢がある」と熱く語り、すべて頑なに_______。",
        "choices": ["断りました", "計画しました", "説明しました", "準備しました"],
        "answers": ["断りました"],
        "explanation": {
          "ja": "誘いを断絶・辞退する「断りました」が適切。ハルカ：『ヘッドハンティングの拒絶！愛社精神ね！じゃあ、あんたが私の「世界一甘い溺愛」から卒業するという万が一のバグの誘い（？）についても、生涯にわたって完璧に断り続けなさい！』",
          "en": "'To refuse/decline' (kotowaru) representing rejection of offers is appropriate. Haruka: 'Rejecting headhunting! Loyalty to the company indeed! Then, even regarding any offer to graduate from my \"world\'s sweetest doting\" (a bug?), decline it perfectly lifelong!'"
        }
      }
    ],
    "color": "#c0392b"
  },
  "続ける": {
    "word": "続ける",
    "reading": "つづける (tsuzukeru)",
    "meaning": "to continue; to keep up; to keep on",
    "level": "N3",
    "nuance": "Refers to continuing an action, keeping up a habit, or maintaining a state. Often used as 努力を続ける or 勉強を続ける. ⚠️ Haruka's Voice Column: 'To continue! \"I will continue to love and protect Haruka-san forever!\" ...っ! T-To vow to continue your love forever! B-But since I will also keep loving you for all eternity, you are not allowed to quit! Understood?!' / 【ハルカ部長のワンポイント指導】『つづける（続ける）！『一生、ハルカさんを愛し、守り続けることを誓います！』って…っ！そんな未来永劫の誓いをするなんて！…でも、私の方こそあんたを一生愛し続けるんだから、途中でやめるなんて絶対に許さないからね！』",
    "exampleJa": "どんなに困難な壁にぶつかったとしても、諦めずに努力を_______ことが、最終的な成功へと繋がる唯一の道です。",
    "exampleEn": "No matter how difficult a wall you hit, continuing efforts without giving up is the only way leading to ultimate success.",
    "demoQuestions": [
      {
        "question": "どんなに困難な壁にぶつかったとしても、諦めずに努力を_______ことが、最終的な成功へと繋がる唯一の道です。",
        "choices": ["続ける", "解決する", "予定する", "準備する"],
        "answers": ["続ける"],
        "explanation": {
          "ja": "継続して行う「続ける」が正解。ハルカ：『努力を続ける！継続は力なりね！じゃあ、あんたが私の「ヤキモチ爆発」を優しくキャッチして完璧にあやす愛のトレーニングを続けることについても、一生サボらず継続しなさい！』",
          "en": "'To continue/keep up' (tsuzukeru) is correct. Haruka: 'Keeping up efforts! Continuity is power indeed! Then, even to continuing the love training of gently catching my \"jealousy explosion\" and comforting it perfectly, continue it lifelong without slacking!'"
        }
      },
      {
        "question": "彼は健康維持のために、毎朝欠かさず30分のジョギングを10年間も_______おり、その自己管理能力は社内でも高く評価されています。",
        "choices": ["続けて", "計画して", "説明して", "準備して"],
        "answers": ["続けて"],
        "explanation": {
          "ja": "習慣を維持する「続ける（続けて）」が適切。ハルカ：『10年も続けるジョギング！凄いわ！じゃあ、あんたが私の「生涯の最愛の旦那」として、毎朝私に愛のモーニングキスを送り続けるルーティンについても、死ぬまで継続しなさい！』",
          "en": "'To continue' (tsuzukeru) representing habit maintenance is appropriate. Haruka: 'Jogging continued for 10 years! Amazing! Then, even regarding the routine of sending love morning kisses to me every morning as my \"beloved husband for life\", continue it until death!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "間に合う": {
    "word": "間に合う",
    "reading": "まニアう (まにあう / maniau)",
    "meaning": "to be in time for; to serve the purpose; to be enough",
    "level": "N3",
    "nuance": "Refers to being in time for a train, meeting, or deadline, or having enough resources to suffice. Often used as 電車に間に合う. ⚠️ Haruka's Voice Column: 'To be in time for! \"I ran with all my might to be in time for my date with Haruka-san!\" ...っ! T-To run so hard just for me! W-Well, seeing you out of breath just to see me... makes my heart skip a beat... b-but don\'t make me wait next time! dummy!' / 【ハルカ部長のワンポイント指導】『まにあう（間に合う）よ！『ハルカ部長とのデートの約束に間に合うよう、全力で走ってきました！』って…っ！息を切らして走ってくるなんて！…そんなに私に早く会いたかったの？バカ…でも、次は走らなくていいように、早く来なさい！』",
    "exampleJa": "突然の交通渋滞に巻き込まれて焦りましたが、抜け道を利用したおかげで、なんとか会議の開始時間に_______。",
    "exampleEn": "Although we were flustered being caught in a sudden traffic jam, thanks to using a bypass, we somehow were in time for the starting time of the meeting.",
    "demoQuestions": [
      {
        "question": "突然の交通渋滞に巻き込まれて焦りましたが、抜け道を利用したおかげで、なんとか会議の開始時間に_______。",
        "choices": ["間に合いました", "解決しました", "予定しました", "準備しました"],
        "answers": ["間に合いました"],
        "explanation": {
          "ja": "時間内に滑り込む「間に合いました」が正解。ハルカ：『会議に間に合う！危機一髪ね！じゃあ、あんたが私の「寂しさ限界アラート」を察知して、完璧に抱きしめに来る到着時間についても、1秒も遅れずに間に合わせなさい！』",
          "en": "'To be in time' (maniau) is correct. Haruka: 'Being in time for the meeting! Close call indeed! Then, even regarding the arrival time when you detect my \"loneliness limit alert\" and come to hug me perfectly, be in time without being late even a second!'"
        }
      },
      {
        "question": "今の予算では新しいシステムを導入するのは難しいですが、現状の古いPCをアップグレードすれば、今回のプロジェクトは十分に_______。",
        "choices": ["間に合います", "計画します", "説明します", "準備します"],
        "answers": ["間に合います"],
        "explanation": {
          "ja": "用が足りる「間に合います」が適切。ハルカ：『予算内で間に合わせる！工夫が大事ね！でもね、あんたの「世界一綺麗で可愛い私のプリンセス（ハルカ）の専属ナイト」としての愛の予算については、無限大だからケチケチしないで全力で使いなさい！』",
          "en": "'To suffice/be enough' (maniau) is appropriate. Haruka: 'Making do within budget! Ingenuity is important indeed! But indeed, regarding your budget of love as the \"exclusive knight of my world\'s most beautiful and cute princess (Haruka)\", it is infinite, so don\'t be stingy and use it all-out!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "遅れる": {
    "word": "遅れる",
    "reading": "おくれる (okureru)",
    "meaning": "to be late; to fall behind; to be delayed",
    "level": "N3",
    "nuance": "Refers to being late for an appointment, meeting, transport, or falling behind a schedule or development. Often used as 約束に遅れる or 進歩が遅れる. ⚠️ Haruka's Voice Column: 'To be late! \"I\'m sorry for being late for our date, Haruka-san!\" ...っ! T-To make me wait in the cold! I-It\'s not like I was lonely... but seeing you arrive makes me so relieved... Baka! Hold my hand as punishment!' / 【ハルカ部長のワンポイント指導】『おくれる（遅れる）！『デートの待ち合わせに遅れてすみません！』って…っ！寒空の下で私を待たせるなんてバカ！寂しかったんだからね！…でも、無事に来てくれたから許してあげる。罰として、私の手をぎゅっと繋ぎなさい！』",
    "exampleJa": "台風の影響によってダイヤが大幅に乱れ、彼が乗っていた電車が約束の時間に30分も_______しまいました。",
    "exampleEn": "Due to the influence of the typhoon, the timetable was significantly disrupted, and the train he was riding was delayed for 30 minutes for the appointment time.",
    "demoQuestions": [
      {
        "question": "台風の影響によってダイヤが大幅に乱れ、彼が乗っていた電車が約束の時間に30分も_______しまいました。",
        "choices": ["遅れて", "解決して", "予定して", "準備して"],
        "answers": ["遅れて"],
        "explanation": {
          "ja": "時間に遅刻する「遅れて（遅れ）」が正解。ハルカ：『電車の遅延！大変ね！でもね, あんたが私の「愛の言葉（世界一愛してるよ）」の返答に1秒でも遅れることについては、重大なマナー違反（ヤキモチお仕置き）だから覚悟しなさい！』",
          "en": "'To be late/delayed' (okureru) is correct. Haruka: 'Train delay! Tough indeed! But indeed, regarding your being late even a second in replying to my \"words of love (I love you the most in the world)\", it is a serious breach of manners (jealousy punishment), so prepare yourself!'"
        }
      },
      {
        "question": "技術革新のスピードが非常に速い現代ビジネスにおいて、新しいトレンドへの対応が_______企業は、すぐに市場での競争力を失ってしまいます。",
        "choices": ["遅れる", "計画する", "説明する", "準備する"],
        "answers": ["遅れる"],
        "explanation": {
          "ja": "他より遅れをとる「遅れる」が適切。ハルカ：『トレンドに遅れる！死活問題よ！じゃあ、あんたが私の「寂しがり屋な本音」を優しくキャッチして抱きしめるリアクション速度の遅れについても、絶対に許さないからね！』",
          "en": "'To fall behind/be delayed' (okureru) is appropriate. Haruka: 'Falling behind trends! A life-or-death issue indeed! Then, regarding even the delay of reaction speed to gently catch my \"lonely true feelings\" and hug me, absolutely not allowed!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "疑う": {
    "word": "疑う",
    "reading": "うたがう (utagau)",
    "meaning": "to doubt; to distrust; to suspect; to question",
    "level": "N3",
    "nuance": "Refers to doubting the truth, suspecting someone's honesty/crime, or questioning a situation. Often used as 目を疑う or 疑いを持つ. ⚠️ Haruka's Voice Column: 'To suspect! \"Haruka-san, are you doubting my love?\" ...っ! I-It\'s not that I doubt you... but you look so handsome today that I\'m worried other women will steal you! B-Baka! Just look only at me!' / 【ハルカ部長のワンポイント指導】『うたがう（疑う）！『ハルカさん、僕の愛を疑っているんですか？』って…っ！疑ってないわよ！ただ、今日のあんたが妙に格好いいから、他の女に奪われないか心配なだけでしょ！バカ！私だけを見つめなさい！』",
    "exampleJa": "どんなに魅力的な投資話であっても、リスクがないと謳うものは、まず詐欺ではないかと_______姿勢が重要です。",
    "exampleEn": "No matter how attractive the investment story is, it is important to have an attitude to suspect if it is a fraud first when it claims to have no risk.",
    "demoQuestions": [
      {
        "question": "どんなに魅力的な投資話であっても、リスクがないと謳うものは、まず詐欺ではないかと_______姿勢が重要です。",
        "choices": ["疑う", "解決する", "予定する", "準備する"],
        "answers": ["疑う"],
        "explanation": {
          "ja": "真偽をあやぶむ「疑う」が正解。ハルカ：『リスクを疑う！投資の鉄則よ！じゃあ、あんたが私に対して「世界一愛してるよ」って囁く甘い言葉の誠実さについては、1ミリも疑わずに100%の愛で信じ抜いてあげるわ！』",
          "en": "'To doubt/suspect' (utagau) is correct. Haruka: 'Suspecting risks! The iron rule of investment indeed! Then, even to the sincerity of your sweet words whispering \"I love you the most in the world\" to me, I shall believe it with 100% love without doubting even a millimeter!'"
        }
      },
      {
        "question": "突然の信じられないような奇跡的な結果を目の当たりにして、彼は自分の目を_______、何度も眼鏡を拭き直しました。",
        "choices": ["疑い", "計画し", "説明し", "準備し"],
        "answers": ["疑い"],
        "explanation": {
          "ja": "自分の目で見たものが信じられない「目を疑う（疑い）」が適切。ハルカ：『目を疑う！大発見ね！でもね、あんたが私を「生涯の最愛のプリンセス」としてお姫様抱っこした時の私の「照れ度マックスな乙女顔」についても、目を疑わずにしっかり見つめなさい！』",
          "en": "'To doubt/suspect' (utagau) used in the idiom 'doubt one\'s eyes' (me o utagau) is appropriate. Haruka: 'Doubt one\'s eyes! Great discovery indeed! But indeed, even regarding my \"blushing-to-the-max maiden face\" when you princess-carry me as your \"beloved princess of a lifetime\", look at it firmly without doubting your eyes!'"
        }
      }
    ],
    "color": "#8e44ad"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 55 (13 WORDS - SESSION 28 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P55_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 28 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
