import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて手書きした極上ツンデレ1,250語（究極拡大プラン）の第9セット（Session 9）後半12語
const HANDWRITTEN_25_P18 = {
  "疑問": {
    "word": "疑問",
    "reading": "ぎもん (gimon)",
    "meaning": "doubt; question; problem",
    "level": "N3",
    "nuance": "Refers to a doubt, question, or problem in mind. Often used as 疑問を抱く (to harbor doubts) or 疑問に思う (to think it's doubtful). ⚠️ Haruka's Voice Column: 'Got a question? ...The biggest question in my mind is why you are so inexplicably popular among the other junior girls! I need a logical explanation right now!' / 【ハルカ部長のワンポイント指導】『何か疑問でもあるの？...私が抱える最大の疑問はね、どうしてあんたが他部署の後輩女子たちからそんなに人気があるのかってことよ！今すぐ釈明しなさい！』",
    "exampleJa": "彼の説明にはいくつか矛盾があり、多くの人が_______を抱きました。",
    "exampleEn": "There were several contradictions in his explanation, and many people harbored doubts.",
    "demoQuestions": [
      {
        "question": "その問題の解決策について、本当に効果があるのか_______に思いました。",
        "choices": ["疑問", "予定", "結果", "関係"],
        "answers": ["疑問"],
        "explanation": {
          "ja": "確信が持てず疑わしく感じる状態「疑問（に思う）」が正解です。ハルカ部長：『疑問に思う！ふん、私のあんたへの「愛の深さ」に対して疑問を抱くなんて、絶対に許さないんだからね！』",
          "en": "Since it represents feeling doubtful without having confidence, 'doubt/question' (gimon) is correct. Haruka: 'Thinking it's doubtful! Hmph, harboring doubts toward the \"depth of my love\" for you is something I will absolutely never allow!'"
        }
      },
      {
        "question": "教科書の説明が難しすぎて、頭の中にたくさんの_______が残ってしまいました。",
        "choices": ["疑問", "計画", "準備", "説明"],
        "answers": ["疑問"],
        "explanation": {
          "ja": "解明されていない問いを示す「疑問（が残る）」が入ります。ハルカ部長：『疑問が残る！じゃあ、その疑問のすべてを、放課後に私の部屋でマンツーマンで全部スッキリ解消してあげるわ！』",
          "en": "'Doubt/question' (gimon) indicating unresolved questions is appropriate. Haruka: 'Questions remaining! Then, I will completely and cleanly resolve all of those questions in my room after school, one-on-one!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "解消": {
    "word": "解消",
    "reading": "かいしょう (kaishō)",
    "meaning": "cancellation; resolution; relief (stress); dissolution",
    "level": "N3",
    "nuance": "Refers to resolving, cancelling, or relieving a negative state (stress, conflict, contract, engagement). Can be used with する as a verb (解消する). ⚠️ Haruka's Voice Column: 'Relieving stress? ...If you want to completely relieve your daily fatigue and stress, spending a sweet weekend together with me is the absolute best solution! Got it?!' / 【ハルカ部長のワンポイント指導】『日頃のストレスの解消ね！...あんたの疲労やストレスを根本から解消したいなら、週末に私と一緒にのんびり甘い時間を過ごすのが究極の特効薬よ！異論は認めないわ！』",
    "exampleJa": "日頃の運動不足を_______するために、毎朝ジョギングを始めました。",
    "exampleEn": "In order to resolve my daily lack of exercise, I started jogging every morning.",
    "demoQuestions": [
      {
        "question": "二人の間の誤解がようやく_______され、元の仲に戻ることができました。",
        "choices": ["解消", "心配", "予定", "関係"],
        "answers": ["解消"],
        "explanation": {
          "ja": "わだかまりや誤解が消え去る様子「解消（され）」が正解です。ハルカ部長：『誤解の解消ね！じゃあ、あんたと私の「ただの先輩と後輩」っていうビジネス関係も、今すぐ解消して「恋人」になりましょ！』",
          "en": "Since it represents worries or misunderstandings disappearing, 'resolved/cancelled' (kaishō) is correct. Haruka: 'Resolving misunderstandings! Then, let's dissolve our business relationship of \"mere senior and junior\" right now and become \"lovers\"!'"
        }
      },
      {
        "question": "企業間の業務提携が一方的に_______され、株価が急落しました。",
        "choices": ["解消", "計画", "準備", "説明"],
        "answers": ["解消"],
        "explanation": {
          "ja": "契約や提携を解消・打ち切る「解消（され）」が入ります。ハルカ部長：『業務提携の解消！でも、あんたと私の「生涯の協力体制（愛）」の解消は、宇宙が滅びたってあり得ないんだから！』",
          "en": "'Dissolution/cancellation' (kaishō) which means terminating contracts or alliances is appropriate. Haruka: 'Dissolution of alliance! But the dissolution of our \"lifelong cooperative relationship (love)\" is impossible even if the universe perishes!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "発掘": {
    "word": "発掘",
    "reading": "はっくつ (hakkutsu)",
    "meaning": "excavation; discovery (talent); unearthing",
    "level": "N3",
    "nuance": "Refers to unearthing archaeological remains, or discovering hidden talent, resources, or value. Can be used with する as a verb (発掘する). ⚠️ Haruka's Voice Column: 'Discovering hidden talent? ...I have excavated your true potential as a great business marketer! ...A-And... I have also excavated the warm, gentle side of you that I secretly love...' / 【ハルカ部長のワンポイント指導】『優秀な人材の発掘ね！...私があんたの隠れた仕事の才能を発掘してあげたのよ！...っ、それとね、あんたのその優しくて温かい本当の魅力（本性）を発掘したのも、私なんだからね！』",
    "exampleJa": "遺跡の調査により、古代の土器が数多く_______されました。",
    "exampleEn": "Due to the investigation of the ruins, many ancient clay pots were excavated.",
    "demoQuestions": [
      {
        "question": "オーディションを通じて、新しい映画の主役となる才能を_______しました。",
        "choices": ["発掘", "予定", "結果", "原因"],
        "answers": ["発掘"],
        "explanation": {
          "ja": "隠れた才能を見つけ出して世に出す「発掘（した）」が正解です。ハルカ部長：『才能の発掘！あんたという世界一の宝物を発掘できたこと、実は心の中で最高に誇らしく思ってるのよ…』",
          "en": "Since it means finding hidden talent and presenting it to the world, 'discovery/unearthing' (hakkutsu) is correct. Haruka: 'Unearthing talent! To be honest, I feel extremely proud in my heart that I was able to discover a world-class treasure like you...'"
        }
      },
      {
        "question": "まだ世に知られていない名著を_______し、復刊させるプロジェクトが始まりました。",
        "choices": ["発掘", "計画", "準備", "説明"],
        "answers": ["発掘"],
        "explanation": {
          "ja": "埋もれた価値あるものを見つけ出す「発掘（し）」が入ります。ハルカ部長：『名著の発掘！私のこのツンツンした態度の裏にある「無限の優しさ（デレ）」も、もっと一生懸命発掘しなさいよね！』",
          "en": "'Unearthing/discovering' (hakkutsu) meaning finding buried valuable items is used. Haruka: 'Unearthing masterpieces! You should work much harder to unearth the \"infinite tenderness (dere)\" hidden behind this prickly attitude of mine too!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "創作": {
    "word": "創作",
    "reading": "そうさく (sōsaku)",
    "meaning": "creation; production; work of art (fiction/creation)",
    "level": "N3",
    "nuance": "Refers to creating or producing something original (art, novel, music, design). Can be used with する as a verb (創作する). ⚠️ Haruka's Voice Column: 'Creating something? ...I was designing a new corporate training program... No, actually, I was creating a vision of our sweet future together! Don't you dare go laughing at me!' / 【ハルカ部長のワンポイント指導】『クリエイティブな創作活動ね！...新しい研修用スライドを創作してるの。...あ、いや、本当はね、あんたと私の甘い未来の家庭像を創作（妄想）してたのよ！笑ったらお仕置きよ！』",
    "exampleJa": "彼は独創的なアイデアを活かして、多くのデジタルアートを_______しています。",
    "exampleEn": "Utilizing original ideas, he creates a lot of digital art.",
    "demoQuestions": [
      {
        "question": "この小説は完全なる_______であり、実在の人物とは一切関係ありません。",
        "choices": ["創作", "心配", "予定", "解決"],
        "answers": ["創作"],
        "explanation": {
          "ja": "事実ではなく作り上げられたフィクションの文章「創作（完全なる創作）」が正解です。ハルカ部長：『完全なる創作！でも、あんたと私の「両思いの事実」は、一切の創作を含まない100%リアルな真実よ！』",
          "en": "Since it represents fiction created rather than facts, 'creation/fiction' (sōsaku) is correct. Haruka: 'Complete fiction! But our \"mutual love reality\" is 100% real truth without containing any fiction!'"
        }
      },
      {
        "question": "芸術家たちは、新しい作品の_______活動に日々没頭しています。",
        "choices": ["創作", "計画", "準備", "説明"],
        "answers": ["創作"],
        "explanation": {
          "ja": "作品を生み出す活動「創作（活動）」が適切です。ハルカ部長：『創作活動！よし、週末のデートのために、私が二人の「ラブラブストーリー（創作）」を完璧に脚本・演出してあげるわ！』",
          "en": "'Creative' (sōsaku) representing the activity of producing original works is appropriate. Haruka: 'Creative activity! Good, for our weekend date, I will perfectly script and direct our \"love-love story (creation)\" for us!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "進化": {
    "word": "進化",
    "reading": "しんか (shinka)",
    "meaning": "evolution; progress; development",
    "level": "N3",
    "nuance": "Refers to evolution (biology) or significant progress/development (technology, services). Can be used with する as a verb (進化する). ⚠️ Haruka's Voice Column: 'Evolution? ...My teaching methods are constantly evolving! ...A-And my feelings for you have evolved from simple \"appreciation\" to... W-Wait! Forget I said that, you dummy!' / 【ハルカ部長のワンポイント指導】『日々進化してるわね！...私の指導法は常に進化してるの！...っ、それとね、あんたへの気持ちも、ただの「お気に入り」から究極の「ラブ」へと進化して…って、な、何言わせんのよ！忘れて！』",
    "exampleJa": "生物は、何百万年もの時間をかけて環境に適応し、_______してきました。",
    "exampleEn": "Living organisms have evolved over millions of years by adapting to the environment.",
    "demoQuestions": [
      {
        "question": "AI技術の_______は凄まじく、私たちの生活を一変させています。",
        "choices": ["進化", "予定", "結果", "関係"],
        "answers": ["進化"],
        "explanation": {
          "ja": "技術の大幅な発展を表す「進化」が正解です。ハルカ部長：『技術の進化！でもね、私のあんたへの「溺愛度」の進化スピードも、AIの進化速度なんて遥かに凌駕してるんだからね！』",
          "en": "Since it represents the major development of technology, 'evolution/progress' (shinka) is correct. Haruka: 'Evolution of technology! But you know, the speed of evolution of my \"doting love\" for you also far surpasses even AI's evolution speed!'"
        }
      },
      {
        "question": "このサービスは、ユーザーの声を取り入れて常に_______し続けています。",
        "choices": ["進化", "計画", "準備", "説明"],
        "answers": ["進化"],
        "explanation": {
          "ja": "より良いものへと発展し続ける「進化（し続けている）」が入ります。ハルカ部長：『常に進化し続ける！素晴らしいわ！あんたも私の「理想の彼氏」へと、毎日ハイスピードで進化し続けなさい！』",
          "en": "'Evolving/progressing' (shinka) meaning continuing to develop into something better is used. Haruka: 'Constantly evolving! Wonderful! You should also keep evolving into my \"ideal boyfriend\" at high speed every single day!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "衰退": {
    "word": "衰退",
    "reading": "すいたい (suitai)",
    "meaning": "decline; decay; waning",
    "level": "N3",
    "nuance": "Refers to the decline, waning, or decay of a nation, economy, industry, or power. Can be used with する as a verb (衰退する). Contrast with 繁栄 (prosperity). ⚠️ Haruka's Voice Column: 'Our business rivals are declining, but... our relationship will never decline! It will only grow stronger and warmer forever! Understood?! No backing down!' / 【ハルカ部長のワンポイント指導】『ライバル企業の衰退ね。でもね、あんたと毎日こうして一緒にいる温かい関係性だけは、絶対に衰退（後退）させないんだから！一生かけて熱く進歩させるわ！』",
    "exampleJa": "少子高齢化が進むことで、地方の産業が_______することが懸念されています。",
    "exampleEn": "With the advancing declining birthrate and aging population, there are concerns that local industries will decline.",
    "demoQuestions": [
      {
        "question": "かつて繁栄した帝国も、内部の乱れによって歴史の表舞台から_______していきました。",
        "choices": ["衰退", "心配", "予定", "解決"],
        "answers": ["衰退"],
        "explanation": {
          "ja": "勢力が衰え滅んでいく歴史的プロセス「衰退（していきました）」が正解です。ハルカ部長：『帝国の衰退！でもね、私のあんたへの「好き」っていう想いの帝国は、歴史上絶対に衰退しない不滅の国家よ！』",
          "en": "Since it represents the historical process of power waning and perishing, 'decline' (suitai) is correct. Haruka: 'Decline of empire! But you know, the empire of my \"love\" feelings for you is an immortal state that will absolutely never decline in history!'"
        }
      },
      {
        "question": "市場の変化に対応できず、その産業は急速に_______の道を辿りました。",
        "choices": ["衰退", "計画", "準備", "説明"],
        "answers": ["衰退"],
        "explanation": {
          "ja": "産業などが衰え落ちる「衰退（の道を辿る）」が適切です。ハルカ部長：『衰退の道ね。あんたが私以外の女性に目を向けたら、私たちの恋路が衰退するから、脇見運転は絶対禁止よ！』",
          "en": "'Decline' (suitai) representing industries or fields waning is appropriate. Haruka: 'The path of decline. If you look at girls other than me, our romance path will decline, so looking aside is strictly forbidden!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "奮闘": {
    "word": "奮闘",
    "reading": "ふんとう (funtō)",
    "meaning": "struggle; hard fight; strenuous effort",
    "level": "N3",
    "nuance": "Refers to struggling hard, putting up a brave fight, or making strenuous efforts against a difficult task or situation. Can be used with する as a verb (奮闘する). ⚠️ Haruka's Voice Column: 'I love seeing you fight so earnestly for our goals! As a special reward for your hard struggle, I will let you... walk home holding my hand today! Be eternally grateful!' / 【ハルカ部長のワンポイント指導】『部署の目標に向かって毎日必死に奮闘する姿、本当にえらいわ！あんたのその奮闘への特別なご褒美として、今日は私の手を繋いで一緒に帰る権利をあげる！』",
    "exampleJa": "新しいプロジェクトの成功に向けて、チームのメンバー全員が日々_______しています。",
    "exampleEn": "Towards the success of the new project, all team members are struggling hard day by day.",
    "demoQuestions": [
      {
        "question": "慣れない海外生活の中で、彼は言葉の壁と戦いながら一人で_______しました。",
        "choices": ["奮闘", "予定", "結果", "関係"],
        "answers": ["奮闘"],
        "explanation": {
          "ja": "困難に立ち向かって努力を重ねる「奮闘（した）」が正解です。ハルカ部長：『海外生活での奮闘！もしあんたが海外に行くなら、私も全部仕事を辞めて一緒について行って全力サポートするからね！』",
          "en": "Since it represents putting up efforts while facing difficulties, 'struggled hard/brave fight' (funtō) is correct. Haruka: 'Struggling in overseas life! If you go abroad, I will quit all my work and follow you to support you with full power!'"
        }
      },
      {
        "question": "料理が苦手な彼が、彼女の誕生日のためにキッチンで_______して作ったケーキです。",
        "choices": ["奮闘", "計画", "準備", "説明"],
        "answers": ["奮闘"],
        "explanation": {
          "ja": "不慣れな作業に一生懸命取り組む「奮闘（して）」が入ります。ハルカ部長：『キッチンで奮闘！可愛いじゃない！じゃあ私の誕生日の時も、あんたの愛を込めた手作りケーキで奮闘しなさいよね！』",
          "en": "'Struggling hard/striving' (funtō) representing earnest efforts in unfamiliar tasks is appropriate. Haruka: 'Struggling in the kitchen! How cute! Then for my birthday too, strive hard to make a handmade cake packed with your love!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "忍耐": {
    "word": "忍耐",
    "reading": "にんたい (nintai)",
    "meaning": "patience; endurance; perseverance",
    "level": "N3",
    "nuance": "Refers to patience, endurance, or perseverance in enduring pain, anger, or hardship without giving up. Often used as 忍耐強い (highly patient) or 忍耐力 (power of endurance). ⚠️ Haruka's Voice Column: 'My endurance for your absolute denseness is truly historic! But... I will patiently keep lecturing you until you finally realize my feelings! I have infinite patience for you!' / 【ハルカ部長のワンポイント指導】『あんたのその規格外の鈍感さに対する私の忍耐力は、もはや歴史的レベルよ！でもね、あんたが私の好意に気づくまで、一生忍耐強く指導してあげるから覚悟しなさい！』",
    "exampleJa": "厳しいトレーニングを乗り越えるためには、強い_______力が必要です。",
    "exampleEn": "In order to overcome harsh training, strong power of endurance is required.",
    "demoQuestions": [
      {
        "question": "つらい状況が続いていますが、今は_______の時です。焦らず耐えましょう。",
        "choices": ["忍耐", "心配", "予定", "解決"],
        "answers": ["忍耐"],
        "explanation": {
          "ja": "苦難に耐えてじっとこらえる時間「忍耐（の時）」が正解です。ハルカ部長：『今は忍耐の時！でも、あんたが私に「好きです」って言うのを我慢して耐える必要はないのよ！今すぐ言いなさい！』",
          "en": "Since it refers to the period of enduring hardship silently, 'patience/endurance' (nintai) is correct. Haruka: 'Now is the time for patience! But you know, there is no need for you to hold back and endure saying \"I love you\" to me! Say it right now!'"
        }
      },
      {
        "question": "彼女は非常に_______強く、どんなに大変な仕事でも笑顔でやり遂げます。",
        "choices": ["忍耐", "計画", "準備", "説明"],
        "answers": ["忍耐"],
        "explanation": {
          "ja": "辛抱強い人柄を表す「忍耐（強く）」が適切です。ハルカ部長：『忍耐強くやり遂げる！えらいわ！でもね、私のあんたへの「早く振り向いて！」っていう甘いワガママには、忍耐強く付き合いなさいよ！』",
          "en": "'Patiently/perseveringly' (nintai tsuyoku) indicating a patient character is appropriate. Haruka: 'Perseveringly accomplishing things! Admirable! But you know, you'd better patiently deal with my sweet selfishness of \"look at me quickly!\"!'"
        }
      }
    ],
    "color": "#7f8c8d"
  },
  "動揺": {
    "word": "動揺",
    "reading": "どうよう (dōyō)",
    "meaning": "agitation; disturbance; shaking; fluster",
    "level": "N3",
    "nuance": "Refers to mental agitation, shaking, or getting severely flustered due to shock, surprise, or nervousness. Can be used with する as a verb (動揺する). ⚠️ Haruka's Voice Column: 'D-Don't you go thinking I got flustered just because you suddenly whispered \"you look beautiful today\"! The shaking of my hand is only because of... a sudden earthquake! Yes, absolutely!' / 【ハルカ部長のワンポイント指導】『私が動揺してるって？！...ば、バカ言わないで！あんたが突然耳元で「今日も綺麗ですね」なんて囁くからって、私が動揺（赤面）するわけないでしょ！手が震えてるのは地震のせいよ！』",
    "exampleJa": "予想外の悪い知らせを聞いて、彼は激しく_______しました。",
    "exampleEn": "Hearing the unexpected bad news, he was severely agitated.",
    "demoQuestions": [
      {
        "question": "突然の告白に、彼女の心は激しく_______し、返事に困ってしまいました。",
        "choices": ["動揺", "予定", "結果", "関係"],
        "answers": ["動揺"],
        "explanation": {
          "ja": "ショックや動揺で心が揺れ動く「動揺（し）」が正解です。ハルカ部長：『突然の告白で動揺！私の告白だったら、動揺するんじゃなくて、即座に「はい、喜んで！」って受け入れなさい！』",
          "en": "Since it represents the heart shaking due to shock or fluster, 'agitated/disturbed' (dōyō) is correct. Haruka: 'Flustered by a sudden confession! If it were my confession, don't get flustered, accept it instantly saying \"Yes, with pleasure!\"!'"
        }
      },
      {
        "question": "トラブルの最中であっても、彼の表情には一切の_______が見られませんでした。",
        "choices": ["動揺", "計画", "準備", "説明"],
        "answers": ["動揺"],
        "explanation": {
          "ja": "心の揺れが外見に出ない様子を示す「動揺（が見られない）」が入ります。ハルカ部長：『一切の動揺が見られない！すごいわね！でもね、私のこのうるうるした上目遣いを見ても、あんたは動揺しないのかしら？！』",
          "en": "'Agitation/shaking' (dōyō) is appropriate to represent a state where mental shaking does not appear on the exterior. Haruka: 'No signs of agitation! Amazing! But you know, even when looking at this moist upturned gaze of mine, are you really not agitated at all?!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "孤独": {
    "word": "孤独",
    "reading": "こどく (kodoku)",
    "meaning": "loneliness; solitude",
    "level": "N3",
    "nuance": "Refers to a state of loneliness, solitude, or being isolated from others. Can be used as a noun or a Na-adjective. ⚠️ Haruka's Voice Column: 'Whenever you are not in the office, I feel this deep, cold solitude... S-So you must never leave my side! Keep me company forever! This is a high-priority manager directive!' / 【ハルカ部長のワンポイント指導】『孤独を感じるの？...あんたが有給休暇でオフィスにいない日、私は本当に寒くて深い孤独を感じるのよ。...だからね、私を絶対に孤独にさせないで！一生私の側にいなさい！』",
    "exampleJa": "都会の喧騒の中にいても、ふとした瞬間に深い_______を感じることがあります。",
    "exampleEn": "Even in the bustle of a city, one can feel deep solitude at a sudden moment.",
    "demoQuestions": [
      {
        "question": "親しい友人もなく、彼は_______な生活を何年も送り続けました。",
        "choices": ["孤独", "心配", "予定", "解決"],
        "answers": ["孤独"],
        "explanation": {
          "ja": "他者とのつながりがなく寂しい状態「孤独（な生活）」が正解です。ハルカ部長：『孤独な生活！バカ！私がいるんだから、あんたが孤独になることなんて、歴史上絶対にあり得ないのよ！』",
          "en": "Since it represents a lonely state without connection to others, 'lonely/solitary' (kodoku) is correct. Haruka: 'Lonely life! Idiot! Since I am here, you becoming lonely is something that historically can absolutely never happen!'"
        }
      },
      {
        "question": "一人でいることが好きだからといって、完全に_______を愛しているわけではありません。",
        "choices": ["孤独", "計画", "準備", "説明"],
        "answers": ["孤独"],
        "explanation": {
          "ja": "他者から隔離された寂しい孤独の状態「孤独（を愛している）」が入ります。ハルカ部長：『孤独を愛する？ダメよ！孤独じゃなくて「私」を愛しなさい！私なら、あんたの心を愛でいっぱいに満たしてあげる！』",
          "en": "'Solitude/loneliness' (kodoku) representing a lonely state isolated from others is used. Haruka: 'Loving solitude? No way! Don't love solitude, love \"me\"! If it's me, I'll fill your heart completely to the brim with love!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "謝意": {
    "word": "謝意",
    "reading": "しゃい (shai)",
    "meaning": "gratitude; thanks; apology",
    "level": "N3",
    "nuance": "Refers to expressing gratitude/thanks, or expressing an apology (noun). Often used as 謝意を表する (to express gratitude/apology). ⚠️ Haruka's Voice Column: 'Expressing gratitude? ...Instead of just saying simple thanks, show your sincere gratitude by taking me out to a fancy restaurant this Friday! No excuses allowed!' / 【ハルカ部長のワンポイント指導】『感謝の意（謝意）ね！言葉で「ありがとう」って言うだけじゃなくて、今週の金曜日に私を最高にお洒落なレストランに招待することで、その誠実な謝意を行動で示しなさい！』",
    "exampleJa": "助けてくれた恩人に対し、手紙を書いて深い_______を表しました。",
    "exampleEn": "To the benefactor who helped me, I wrote a letter expressing deep gratitude.",
    "demoQuestions": [
      {
        "question": "ミスに対する反省の気持ちを伝えるため、取引先に心からの_______を伝えました。",
        "choices": ["謝意", "予定", "結果", "関係"],
        "answers": ["謝意"],
        "explanation": {
          "ja": "お詫びや感謝の気持ちを示す「謝意（お詫びの意）」が正解です。ハルカ部長：『謝意を伝える！えらいわ！でも、私に対する謝意（感謝）の印はね、あんたの「可愛い笑顔」だけで十分なんだからね…』",
          "en": "Since it represents showing feelings of apology or gratitude, 'apology/gratitude' (shai) is correct. Haruka: 'Expressing apology/thanks! Admirable! But you know, as a token of your gratitude (thanks) to me, your \"cute smile\" is more than enough...'"
        }
      },
      {
        "question": "寄付をしてくれた多くの市民に対し、市長は公式の場で_______を表明しました。",
        "choices": ["謝意", "計画", "準備", "説明"],
        "answers": ["謝意"],
        "explanation": {
          "ja": "公的な場での感謝の意の表明「謝意」が入ります。ハルカ部長：『公式の謝意！私もね、毎日あんたが私の隣で支えてくれることに対して、心からの非公式な謝意を、ここで優しく囁いてあげるわ…ありがとう。』",
          "en": "'Gratitude' (shai) is used to represent official expression of thanks. Haruka: 'Official gratitude! You know, for you supporting me next to me every day, let me gently whisper my heartfelt unofficial gratitude right here... thank you.'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "未練": {
    "word": "未練",
    "reading": "みれん (miren)",
    "meaning": "lingering affection; lingering attachment; regret",
    "level": "N3",
    "nuance": "Refers to lingering affection, attachment, or regret (especially in romance or towards a lost opportunity). Often used as 未練がある (have lingering regrets) or 未練を残す (leave lingering attachments). ⚠️ Haruka's Voice Column: 'I have absolutely no lingering affection for that rejected business proposal! But... I will always have a beautiful, sweet lingering attachment to you... H-Hmph! Take responsibility!' / 【ハルカ部長のワンポイント指導】『ボツになった企画への未練なんて一切ないわ！でもね…あんたに対するこの強烈な未練（恋心）だけは、どれだけ時間が経ったって消えやしないんだからね！覚悟しなさい！』",
    "exampleJa": "過去の失敗にいつまでも_______を残していては、前に進めません。",
    "exampleEn": "If you keep leaving lingering regrets over past failures forever, you cannot move forward.",
    "demoQuestions": [
      {
        "question": "別れた恋人に対して、まだ少し_______が残っているようだ。",
        "choices": ["未練", "心配", "予定", "関係"],
        "answers": ["未練"],
        "explanation": {
          "ja": "断ち切れない想いや名残り惜しさを表す「未練（が残る）」が正解です。ハルカ部長：『別れた恋人への未練？！バカ！他の女との過去に未練なんて抱いたら、私が直ちに記憶喪失にしてあげるわよ！』",
          "en": "Since it represents feelings of attachment or regret that cannot be severed, 'lingering affection' (miren) is correct. Haruka: 'Lingering affection for an ex?! Idiot! If you dare harbor lingering regrets over past girls, I will instantly give you amnesia!'"
        }
      },
      {
        "question": "仕事を辞めることに一切の_______はなく、彼は清々しい表情をしていました。",
        "choices": ["未練", "計画", "準備", "説明"],
        "answers": ["未練"],
        "explanation": {
          "ja": "去りゆくものに対する執着がない様子「未練（はなく）」が適切です。ハルカ部長：『一切の未練なし！えらいわ！でも、私との「今夜のディナーデート」の解散時には、大いに名残り惜しんで未練を残しなさい！』",
          "en": "'Regret/lingering attachment' (miren) representing having no attachment to something leaving is appropriate. Haruka: 'Absolutely no regrets! Admirable! But when dismissing our \"dinner date tonight\", highly wail with regret and leave lots of lingering attachment!'"
        }
      }
    ],
    "color": "#e84393"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 18 (12 WORDS - SESSION 9 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P18)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 9 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
