import fs from 'fs';

const filePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_1/vocab_units.js';

console.log("=== Loading vocab_units.js ===");
let content = fs.readFileSync(filePath, 'utf8');

// 第18サイクル Part 2: 難関熟語25選 (語彙25問 + 空所補充25問 = 計50問)
const newVocabQuestions = [
  {
    "id": "eiken_1_vocab_call_it_a_day_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "call it a day",
    "options": ["call it a day", "cut corners", "get out of hand", "hit the nail on the head"],
    "correct": "call it a day",
    "meaning": "（仕事を）切り上げる、終わりにする、お開きにする",
    "sentences": [
      {
        "en": "After coding for eight consecutive hours without a break, the team decided to call it a day.",
        "ja": "休憩なしで8時間連続でコードを書いた後、チームは作業を切り上げる（終わりにする）ことに決定した。"
      }
    ],
    "hint": {
      "en": "Stop working on something, especially for the rest of the day.",
      "ja": "何かを行うのをやめること。特にその日の残りの時間を休むために。"
    },
    "explanation": "【正解】call it a day\n\n【日本語解説】\n「call it a day」は「（その日の仕事を）切り上げる、お開きにする、終了にする」という非常に一般的な熟語です。十分な作業を行ったので、本日は終了にしようという意思決定を表します。\n\n【英語解説】\n'Call it a day' is a widely used idiom meaning to stop working or doing an activity for the remainder of the day.",
    "advice": {
      "mika": {
        "en": "Hi! This is the perfect phrase for when you are exhausted from studying or working. Just say 'Let's call it a day!' and get some rest!",
        "ja": "こんにちは！勉強や仕事でクタクタになった時にぴったりのフレーズね。「Let's call it a day!（今日はここまでにしよう！）」と言って休みましょう！"
      },
      "haruka": {
        "en": "Hello everyone. In professional environments, determining when to call it a day ensures sustainable productivity, preventing employee burnout. It represents active boundary management.",
        "ja": "皆さんこんにちは。職場環境において、いつ仕事を切り上げるかを決めることは持続可能な生産性を保ち、燃え尽き症候群を防ぎます。境界線管理の表現です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_cut_corners_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "cut corners",
    "options": ["cut corners", "get out of hand", "hit the nail on the head", "let the cat out of the bag"],
    "correct": "cut corners",
    "meaning": "手抜きをする、ショートカットする、妥協する",
    "sentences": [
      {
        "en": "The construction company tried to cut corners by using cheap materials, which led to safety violations.",
        "ja": "その建設会社は安価な素材を使うことで手抜き（コスト削減のためのショートカット）をしようとしたが、それが安全基準違反につながった。"
      }
    ],
    "hint": {
      "en": "Do something perfunctorily or incompletely in order to save time or money.",
      "ja": "時間やお金を節約するために、物事をいい加減に、または不十分にこなすこと。"
    },
    "explanation": "【正解】cut corners\n\n【日本語解説】\n「cut corners」は「手抜きをする、ショートカットする、（質を犠牲にして）費用や時間を節約する」という意味のイディオムです。定められた手順を守らず、安易な道を選ぶ批判的な文脈で多用されます。\n\n【英語解説】\n'Cut corners' means to bypass rules, quality standards, or procedures to complete a task faster or more cheaply.",
    "advice": {
      "mika": {
        "en": "Hi! Imagine cutting across the grass corners instead of staying on the path! It saves a second, but it ruins the lawn! That's exactly 'cutting corners'!",
        "ja": "こんにちは！遊歩道を歩かずに、芝生の角（コーナー）をショートカットして踏み荒らすイメージ！時間は省けるけど質はガタ落ちになる手抜き行為よ！"
      },
      "haruka": {
        "en": "Hello. In operational management, cutting corners is highly discouraged as it introduces latent risks and potential liabilities, compromising systemic integrity.",
        "ja": "皆さんこんにちは。業務管理において、手抜き（cutting corners）は潜在的リスクや法的責任を誘発し、システムの完全性を損なうため厳しく戒められます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_get_out_of_hand_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "get out of hand",
    "options": ["get out of hand", "hit the nail on the head", "let the cat out of the bag", "miss the boat"],
    "correct": "get out of hand",
    "meaning": "手に負えなくなる、暴走する、収拾がつかなくなる",
    "sentences": [
      {
        "en": "The peaceful protest began to get out of hand when a small group of activists started throwing rocks.",
        "ja": "少数の活動家グループが石を投げ始めたとき、平和的な抗議デモは手に負えなく（収拾がつかなく）なり始めた。"
      }
    ],
    "hint": {
      "en": "Become uncontrollable or chaotic.",
      "ja": "コントロール不能、または混沌とした状態になること。"
    },
    "explanation": "【正解】get out of hand\n\n【日本語解説】\n「get out of hand」は「手に負えなくなる、コントロール不能になる、暴走する」という意味のイディオムです。状況や群衆が手に負えないカオス状態に発展するのを描写します。\n\n【英語解説】\n'Get out of hand' means to lose control or become wild and unmanageable.",
    "advice": {
      "mika": {
        "en": "Hi! Think of a wild horse slipping its reins out of your hands! Once it's out of your hands, you can't control it anymore!",
        "ja": "こんにちは！手綱が手からすり抜けていって暴走する野生の馬を想像して！手から離れて（out of hand）しまったら、もう制御できないわよね！"
      },
      "haruka": {
        "en": "Hello everyone. In conflict resolution, early intervention is critical before small workplace disagreements get out of hand and escalate into systemic disputes.",
        "ja": "皆さんこんにちは。紛争解決において、職場の小さな意見の不一致が「手に負えない状態（get out of hand）」にエスカレートする前に、早期介入することが極めて重要です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_hit_the_nail_on_the_head_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "hit the nail on the head",
    "options": ["hit the nail on the head", "let the cat out of the bag", "miss the boat", "on the ball"],
    "correct": "hit the nail on the head",
    "meaning": "核心を突く、的を射る、的確に説明する",
    "sentences": [
      {
        "en": "With her analysis of the market's decline, she hit the nail on the head regarding consumer anxiety.",
        "ja": "市場下落に対する分析によって、彼女は消費者の不安に関して核心を突いた（的確に説明した）。"
      }
    ],
    "hint": {
      "en": "Find the exact answer or define a situation perfectly.",
      "ja": "正確な答えを見つけること、あるいは状況を完璧に定義すること。"
    },
    "explanation": "【正解】hit the nail on the head\n\n【日本語解説】\n「hit the nail on the head」は「核心を突く、的を射る、まさにその通りに説明する」という意味のイディオムです。ハンマーで釘の頭部（中心）を正確に叩き当てるイメージから来ています。\n\n【英語解説】\n'Hit the nail on the head' means to describe exactly what is causing a situation or problem.",
    "advice": {
      "mika": {
        "en": "Hi! This is such a cool idiom! It's like swinging a hammer and hitting the tiny nail head perfectly! You are 100% correct!",
        "ja": "こんにちは！これはすごくかっこいい表現ね！ハンマーを振って、釘の頭の真ん中を完璧に捉えるイメージ！「100%的を射ている」ということよ！"
      },
      "haruka": {
        "en": "Hello. In consulting and diagnostic analysis, hitting the nail on the head regarding the root cause of an issue is the first step toward effective strategy formulation.",
        "ja": "皆さんこんにちは。コンサルティングや診断分析において、問題の根本原因について「的を射る（hit the nail on the head）」ことは、効果的な戦略構築への第一歩です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_let_the_cat_out_of_the_bag_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "let the cat out of the bag",
    "options": ["let the cat out of the bag", "miss the boat", "on the ball", "pull someone's leg"],
    "correct": "let the cat out of the bag",
    "meaning": "秘密を漏らす、うっかりバラす",
    "sentences": [
      {
        "en": "We wanted to keep the retirement party a surprise, but Sarah let the cat out of the bag.",
        "ja": "私たちは退職祝いのパーティーをサプライズにしたかったのだが、サラがうっかり秘密を漏らして（バラして）しまった。"
      }
    ],
    "hint": {
      "en": "Reveal a secret, especially carelessly or unintentionally.",
      "ja": "秘密を明らかにすること。特にうっかり、または意図せず漏らすこと。"
    },
    "explanation": "【正解】let the cat out of the bag\n\n【日本語解説】\n「let the cat out of the bag」は「（うっかり）秘密を漏らす、バラす」という意味の有名な口語イディオムです。サプライズ計画などの機密事項を、不注意によって公にしてしまうニュアンスです。\n\n【英語解説】\n'Let the cat out of the bag' means to mistakenly disclose a secret or private information.",
    "advice": {
      "mika": {
        "en": "Hi! Once you open the bag and the cat jumps out, there is no way to catch it and put it back in easily! The secret is gone!",
        "ja": "こんにちは！一度バッグを開けて猫が飛び出して（let the cat out of the bag）しまったら、もう元に戻すのは不可能！秘密がバレちゃった状態よ！"
      },
      "haruka": {
        "en": "Hello everyone. Historically, this idiom allegedly originates from fraudulent marketplace practices where pigs were swapped with cats. Today, it describes an accidental breach of confidentiality.",
        "ja": "皆さんこんにちは。歴史的には、市場で豚の代わりに猫を袋に入れる詐欺行為に由来すると言われています。今日では、うっかり秘密保持に違反した状況を表します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_miss_the_boat_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "miss the boat",
    "options": ["miss the boat", "on the ball", "pull someone's leg", "take with a grain of salt"],
    "correct": "miss the boat",
    "meaning": "好機を逃す、遅れをとる、バスに乗り遅れる",
    "sentences": [
      {
        "en": "If you don't buy the stocks before the price rises, you will miss the boat on this profitable venture.",
        "ja": "株価が上がる前に買っておかなければ、この利益の出るベンチャーの好機を逃す（バスに乗り遅れる）ことになる。"
      }
    ],
    "hint": {
      "en": "Fail to take advantage of an opportunity.",
      "ja": "チャンスを利用することに失敗すること。"
    },
    "explanation": "【正解】miss the boat\n\n【日本語解説】\n「miss the boat」は「好機を逃す、チャンスを逃して遅れをとる」という意味の一般的なイディオムです。船が出港する時間に遅れて乗れない様子から派生しています。\n\n【英語解説】\n'Miss the boat' means to lose an opportunity by being slow to act or respond.",
    "advice": {
      "mika": {
        "en": "Hi! You are standing on the pier watching the ship sail away without you! Don't hesitate for too long, or you'll miss the boat!",
        "ja": "こんにちは！自分が乗るはずだった船が岸壁から離れていくのを見送るイメージ！ためらいすぎると、チャンスという「船（boat）」を逃しちゃうわよ！"
      },
      "haruka": {
        "en": "Hello. In dynamic markets, delayed product launches mean missing the boat of consumer trends, allowing competitors to capture market share.",
        "ja": "皆さんこんにちは。動きの速い市場では、製品開発の遅れはトレンドの「好機を逃す（miss the boat）」ことを意味し、ライバルにシェアを奪われます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_on_the_ball_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "on the ball",
    "options": ["on the ball", "pull someone's leg", "take with a grain of salt", "through thick and thin"],
    "correct": "on the ball",
    "meaning": "有能な、状況を把握している、てきぱき動く",
    "sentences": [
      {
        "en": "The new administrative assistant is extremely on the ball, handling complex schedules with ease.",
        "ja": "新しい管理アシスタントは極めて有能（てきぱき動く）で、複雑なスケジュールを軽々と処理している。"
      }
    ],
    "hint": {
      "en": "Alert, knowledgeable, or active; quick to understand and react.",
      "ja": "油断がない、知識がある、または活発であること。理解や反応が速いこと。"
    },
    "explanation": "【正解】on the ball\n\n【日本語解説】\n「on the ball」は「有能な、機転が利く、てきぱき動く、状況を完璧に把握している」という意味のイディオムです。スポーツでボールから目を離さずに的確にプレーするイメージが語源です。\n\n【英語解説】\n'On the ball' describes someone who is alert, efficient, quick to react, and highly competent.",
    "advice": {
      "mika": {
        "en": "Hi! Think of an athlete keeping their eye completely on the ball! They are super sharp, focused, and ready to make a great play anytime!",
        "ja": "こんにちは！アスリートがボールを片時も離さず集中して見つめているイメージ！頭がキレて、いつでも的確に動ける有能な状態よ！"
      },
      "haruka": {
        "en": "Hello everyone. Being on the ball in project management ensures that potential hurdles are identified early, keeping deliverables on schedule.",
        "ja": "皆さんこんにちは。プロジェクト管理において有能かつ機敏（on the ball）であることは、潜在的な障害の早期発見につながり、スケジュールを守る上で不可欠です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_pull_someones_leg_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "pull someone's leg",
    "options": ["pull someone's leg", "take with a grain of salt", "through thick and thin", "up in the air"],
    "correct": "pull someone's leg",
    "meaning": "からかう、嘘を教えて冗談を言う",
    "sentences": [
      {
        "en": "You didn't really win the lottery, did you? You're just pulling my leg!",
        "ja": "本当に宝くじに当たったわけじゃないんでしょう？ただ私をからかっている（冗談を言っている）だけよね！"
      }
    ],
    "hint": {
      "en": "Deceive someone playfully; tease.",
      "ja": "遊び半分で誰かを騙すこと。からかうこと。"
    },
    "explanation": "【正解】pull someone's leg\n\n【日本語解説】\n「pull someone's leg」は「（冗談半分で嘘を教えて）からかう、かつぐ」という口語熟語です。悪意のない冗談で誰かを一時的に騙す際に使われます。\n\n【英語解説】\n'Pull someone's leg' is an informal idiom meaning to tease or trick someone in a lighthearted, harmless way.",
    "advice": {
      "mika": {
        "en": "Hi! Don't worry, nobody is actually grabbing your leg! It just means they are telling you a funny, fake story to see your reaction!",
        "ja": "こんにちは！本当に足を引っ張っているわけじゃないから安心して！反応を楽しむために、面白い嘘の話を教えて「からかっている（pulling your leg）」のよ！"
      },
      "haruka": {
        "en": "Hello. While highly informal, this idiom is widely understood across all English-speaking countries. In literary analysis, characters pulling each other's legs denotes trust.",
        "ja": "皆さんこんにちは。非常にカジュアルな熟語ですが、全英語圏で広く理解されています。文学分析において、登場人物同士のからかい合い（pulling legs）は信頼関係を示します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_take_with_a_grain_of_salt_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "take with a grain of salt",
    "options": ["take with a grain of salt", "through thick and thin", "up in the air", "face the music"],
    "correct": "take with a grain of salt",
    "meaning": "割り引いて聞く、半信半疑で受け取る",
    "sentences": [
      {
        "en": "You should take his wild political predictions with a grain of salt.",
        "ja": "彼の突飛な政治予測は、割り引いて（半信半疑で）受け取るべきである。"
      }
    ],
    "hint": {
      "en": "View something with skepticism or not interpret it literally.",
      "ja": "疑いを持って物事を見ること、または文字通りに解釈しないこと。"
    },
    "explanation": "【正解】take with a grain of salt\n\n【日本語解説】\n「take with a grain of salt」は「（話を）割り引いて聞く、鵜呑みにせず半信半疑で受け取る」という意味のイディオムです。情報を少し客観的に疑う健全なアプローチを指します。\n\n【英語解説】\n'Take with a grain of salt' means to accept a claim or story skeptically, without believing it fully.",
    "advice": {
      "mika": {
        "en": "Hi! Think of adding a tiny grain of salt to a strange meal to swallow it better! You don't swallow the story whole—you add some skeptic 'salt' to it!",
        "ja": "こんにちは！怪しげな食事を飲み込みやすくするために、チョッピリ塩（salt）を加えるイメージ！話をそのまま鵜呑みにせず、少し疑いをかけて受け取るのよ！"
      },
      "haruka": {
        "en": "Hello everyone. In digital media analysis, taking clickbait headlines with a grain of salt is an essential habit to prevent the spread of misinformation.",
        "ja": "皆さんこんにちは。デジタルメディアの分析において、クリックベイト（釣り記事）のヘッドラインを「割り引いて受け取る」ことは、誤情報の拡散を防ぐ必須の習慣です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_through_thick_and_thin_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "through thick and thin",
    "options": ["through thick and thin", "up in the air", "face the music", "bark up the wrong tree"],
    "correct": "through thick and thin",
    "meaning": "万難を排して、良い時も悪い時も常に変わらず",
    "sentences": [
      {
        "en": "The two childhood friends supported each other through thick and thin, surviving financial hardships.",
        "ja": "その2人の幼馴染は、金銭的な困難を乗り越え、良い時も悪い時も（万難を排して）互いに支え合った。"
      }
    ],
    "hint": {
      "en": "Under all circumstances, no matter how difficult or severe.",
      "ja": "どんなに困難で過酷であっても、あらゆる状況の下で。"
    },
    "explanation": "【正解】through thick and thin\n\n【日本語解説】\n「through thick and thin」は「万難を排して、良い時も悪い時も、どんな障害があっても一貫して」という意味のイディオムです。友情や忠誠を誓う際に使われる定番表現です。\n\n【英語解説】\n'Through thick and thin' means supporting someone or staying loyal through all difficulties and good times.",
    "advice": {
      "mika": {
        "en": "Hi! 'Thick' means thick forests (difficult times) and 'thin' means thin brush (easy path)! It means standing together on both smooth and rough roads!",
        "ja": "こんにちは！'thick' は深い森林（困難な障害）で、'thin' は開けた平地（イージーな道）！つまり、どんなに荒れた道でも平坦な道でも、一貫して寄り添うということよ！"
      },
      "haruka": {
        "en": "Hello. In organizational commitment literature, employees who stick with a firm through thick and thin (financial crises and booms) form the core culture.",
        "ja": "皆さんこんにちは。組織コミットメントの文献において、会社の「良い時も悪い時も（through thick and thin）」忠実であり続ける従業員が、コアな社風を築きます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_up_in_the_air_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "up in the air",
    "options": ["up in the air", "face the music", "bark up the wrong tree", "beat around the bush"],
    "correct": "up in the air",
    "meaning": "未決定の、あやふやな、宙に浮いた",
    "sentences": [
      {
        "en": "The travel plans are still up in the air because we haven't booked our flights yet.",
        "ja": "フライトをまだ予約していないため、旅行の計画はまだ未決定（あやふやで宙に浮いた状態）である。"
      }
    ],
    "hint": {
      "en": "Uncertain or undecided.",
      "ja": "不確実であること、または未決定であること。"
    },
    "explanation": "【正解】up in the air\n\n【日本語解説】\n「up in the air」は「未決定の、あやふやな、宙に浮いた状態の」という意味のイディオムです。決定や計画がしっかりと着地しておらず、空中に浮かんだ不確実な段階を表します。\n\n【英語解説】\n'Up in the air' means that plans or decisions are unresolved, uncertain, or undecided.",
    "advice": {
      "mika": {
        "en": "Hi! Picture a ball tossed high up in the air! Nobody knows where it will land yet! That is exactly what an undecided plan feels like!",
        "ja": "こんにちは！空中に高く放り投げられたボールを想像してみて！どこに着地するかまだ誰も分からないわよね。その不確実な状況が 'up in the air' よ！"
      },
      "haruka": {
        "en": "Hello everyone. In project risk assessment, leaving key resource allocations up in the air poses a threat to meeting the critical path milestones on schedule.",
        "ja": "皆さんこんにちは。プロジェクトのリスク評価において、重要なリソース配分を「未決定のまま（up in the air）」にしておくことは、マイルストーン遅延の脅威となります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_face_the_music_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "face the music",
    "options": ["face the music", "bark up the wrong tree", "beat around the bush", "cry over spilled milk"],
    "correct": "face the music",
    "meaning": "（自分の悪行の）報いを受ける、批判を潔く受け入れる",
    "sentences": [
      {
        "en": "After cheating on the final exam, he knew he would have to face the music once the principal called his parents.",
        "ja": "期末試験で不正行為を行った後、彼は校長が両親に電話をかけたら、自分が報いを受ける（批判を潔く受け入れる）ことになるだろうと分かっていた。"
      }
    ],
    "hint": {
      "en": "Accept the unpleasant consequences of one's actions.",
      "ja": "自らの行動の不快な結果（報い）を受け入れること。"
    },
    "explanation": "【正解】face the music\n\n【日本語解説】\n「face the music」は「（自分の悪事の）報いを受ける、お仕置きを受ける、非難に潔く直面する」という意味のイディオムです。言い逃れをせず、自業自得の結果に向き合う時に使われます。\n\n【英語解説】\n'Face the music' is a widely understood idiom meaning to accept critical judgment or punishment for your mistakes.",
    "advice": {
      "mika": {
        "en": "Hi! This is like stepping onto the stage after a terrible performance and hearing the audience boo you! You have to stand there and take it!",
        "ja": "こんにちは！ひどい演奏をした後にステージに立ち、観客のブーイング（批判の音楽）を真っ向から浴びるイメージ！逃げずに向き合うことよ！"
      },
      "haruka": {
        "en": "Hello everyone. In ethical governance, executives who take responsibility and face the music during regulatory audits help preserve institutional trust rather than resorting to cover-ups.",
        "ja": "皆さんこんにちは。倫理的ガバナンスにおいて、規制監査の最中に責任逃れせず報いを受ける（face the music）指導者は、隠蔽に走るよりも組織の信頼維持に貢献します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_bark_up_the_wrong_tree_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "bark up the wrong tree",
    "options": ["bark up the wrong tree", "beat around the bush", "cry over spilled milk", "hit the sack"],
    "correct": "bark up the wrong tree",
    "meaning": "見当違いをする、お門違いの難癖をつける",
    "sentences": [
      {
        "en": "If you think I'm the one who leaked the company secrets, you're barking up the wrong tree.",
        "ja": "もし私が会社の秘密をリークした人物だと思っているなら、あなたは見当違いをしている（お門違いの難癖をつけている）。"
      }
    ],
    "hint": {
      "en": "Pursue a line of thought or course of action that is misguided or incorrect.",
      "ja": "誤った、または正しくない考え方や行動方針を追求すること。"
    },
    "explanation": "【正解】bark up the wrong tree\n\n【日本語解説】\n「bark up the wrong tree」は「見当違いをする、お門違いの非難をする」という意味のイディオムです。猟犬が、獲物のいない別の木の下で吠え立てる（bark）様子に由来します。\n\n【英語解説】\n'Bark up the wrong tree' means to make a wrong assumption or accuse the wrong person during an inquiry.",
    "advice": {
      "mika": {
        "en": "Hi! The cute hunting dog is barking like crazy at an empty tree, while the raccoon is sitting safely on a completely different tree! Total mistake!",
        "ja": "こんにちは！可愛い猟犬が空っぽの木に向かってワンワン吠えているけれど、アライグマは全く違う木の上で安全に座っているイメージ！大いなる見当違いよ！"
      },
      "haruka": {
        "en": "Hello. In police investigations and business audits, wasting resources barking up the wrong tree leads to cold cases and operational deficits. Objective evidence is critical.",
        "ja": "皆さんこんにちは。警察の捜査や企業の内部監査において、見当違いの捜査（barking up the wrong tree）にリソースを浪費することは、未解決事件や業務赤字を誘発します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_beat_around_the_bush_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "beat around the bush",
    "options": ["beat around the bush", "cry over spilled milk", "hit the sack", "keep one's chin up"],
    "correct": "beat around the bush",
    "meaning": "遠回しに言う、言葉を濁す、核心を避ける",
    "sentences": [
      {
        "en": "Stop beating around the bush and just tell me if I got the promotion or not.",
        "ja": "遠回しに言う（言葉を濁す）のはやめて、私が昇進したのかどうかをただ教えてください。"
      }
    ],
    "hint": {
      "en": "Discuss a matter without coming to the point; avoid talking directly about the subject.",
      "ja": "核心に入らずに物事を議論すること。本題について直接話すのを避けること。"
    },
    "explanation": "【正解】beat around the bush\n\n【日本語解説】\n「beat around the bush」は「遠回しに言う、言葉を濁す、本題を避ける」という意味の超重要イディオムです。藪（bush）の周りを叩いて鳥を脅し出すだけで、藪の中に入ろうとしない様子が語源です。\n\n【英語解説】\n'Beat around the bush' means to avoid speaking directly about a difficult or sensitive topic, stalling for time.",
    "advice": {
      "mika": {
        "en": "Hi! When someone is nervous and gives you a super long story instead of just saying 'Yes' or 'No', you tell them: 'Stop beating around the bush!'",
        "ja": "こんにちは！相手が緊張していて、イエスかノーかを言わずに長々とどうでもいい話をしている時に「遠回しに言うのはやめて！（Stop beating around the bush!）」と使うのよ！"
      },
      "haruka": {
        "en": "Hello everyone. In professional negotiations, beating around the bush signals a lack of confidence or evasiveness. Articulating precise, direct objectives is key to building business trust.",
        "ja": "皆さんこんにちは。ビジネス交渉において、言葉を濁す（beating around the bush）行為は自信の欠如や責任回避を暗示します。明確でダイレクトな目的提示が信頼獲得の要です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_cry_over_spilled_milk_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "cry over spilled milk",
    "options": ["cry over spilled milk", "hit the sack", "keep one's chin up", "let sleeping dogs lie"],
    "correct": "cry over spilled milk",
    "meaning": "覆水盆に返らず、後悔先に立たず",
    "sentences": [
      {
        "en": "Yes, we lost the contract, but there's no use crying over spilled milk; we must focus on the next bid.",
        "ja": "確かに契約は逃したが、覆水盆に返らず（後悔先に立たず）だ。私たちは次の入札に集中しなければならない。"
      }
    ],
    "hint": {
      "en": "Lament or complain about a past mistake or misfortune that cannot be undone.",
      "ja": "取り返しのつかない、過去の過ちや不運について嘆いたり不満を言ったりすること。"
    },
    "explanation": "【正解】cry over spilled milk\n\n【日本語解説】\n「cry over spilled milk」は「覆水盆に返らず、済んだことを悔やんでも始まらない」という意味のイディオムです。こぼれたミルク（spilled milk）を嘆いても元に戻らないことから来ており、通常 `no use crying over...` の形で使われます。\n\n【英語解説】\n'Cry over spilled milk' means to regret or waste time grieving over past events that are completely unchangeable.",
    "advice": {
      "mika": {
        "en": "Hi! The milk is on the floor, and crying won't suck it back into the bottle! Just wipe it up and move on with a smile!",
        "ja": "こんにちは！床にこぼれたミルクの前で泣いても、ボトルには戻らないわ！サッと拭き取って、笑顔で前進あるのみよ！"
      },
      "haruka": {
        "en": "Hello. In entrepreneurial resilience training, acknowledging that there is no use crying over spilled milk allows startup founders to rapidly pivot after a market failure.",
        "ja": "皆さんこんにちは。起業家精神のレジリエンスにおいて、「済んだことを悔やんでも始まらない（no use crying over spilled milk）」と割り切ることで、失敗直後の素早い方向転換（ピボット）が可能になります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_hit_the_sack_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "hit the sack",
    "options": ["hit the sack", "keep one's chin up", "let sleeping dogs lie", "once in a blue moon"],
    "correct": "hit the sack",
    "meaning": "寝る、就寝する、床につく",
    "sentences": [
      {
        "en": "I have to wake up at 5 a.m. tomorrow, so I'm going to hit the sack early tonight.",
        "ja": "明日は朝5時に起きなければならないので、今夜は早く寝る（床につく）つもりだ。"
      }
    ],
    "hint": {
      "en": "Go to bed to sleep.",
      "ja": "眠るためにベッドに入ること。"
    },
    "explanation": "【正解】hit the sack\n\n【日本語解説】\n「hit the sack」は「寝る、ベッドに入る、床につく」という親しみやすい口語熟語です。「hit the hay」も同様の意味を持ち、昔のマットレスが干し草（hay）や袋（sack）で作られていたことに由来します。\n\n【英語解説】\n'Hit the sack' is an informal, widely used phrase meaning to go to sleep or go to bed.",
    "advice": {
      "mika": {
        "en": "Hi! When your eyes are super heavy and you just want to collapse onto your soft pillow, just yawn and tell everyone: 'I'm hitting the sack!'",
        "ja": "こんにちは！目がすごく重くなって、今すぐ柔らかい枕に倒れ込みたい時、あくびをしながら「I'm hitting the sack!（もう寝るね！）」と言ってみて！"
      },
      "haruka": {
        "en": "Hello everyone. Sleep hygiene research indicates that establishing a strict time to hit the sack optimizes circadian rhythms, drastically enhancing cognitive functions.",
        "ja": "皆さんこんにちは。睡眠衛生の研究は、毎日決まった時間に就寝する（hit the sack）ことが概日リズムを最適化し、認知機能を劇的に高めることを示しています。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_keep_ones_chin_up_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "keep one's chin up",
    "options": ["keep one's chin up", "let sleeping dogs lie", "once in a blue moon", "piece of cake"],
    "correct": "keep one's chin up",
    "meaning": "うつむかない、元気を出す、絶望しない",
    "sentences": [
      {
        "en": "Even though you didn't pass the first interview, keep your chin up; there are many other companies hiring.",
        "ja": "最初の面接には受からなかったけれど、元気を出しなさい（うつむかないで）。採用を行っている会社は他にもたくさんある。"
      }
    ],
    "hint": {
      "en": "Remain cheerful and courageous in a difficult situation.",
      "ja": "困難な状況においても、元気に、そして勇気を持ってあり続けること。"
    },
    "explanation": "【正解】keep one's chin up\n\n【日本語解説】\n「keep one's chin up」は「（困難な時に）元気を出す、うつむかないでいる、絶望しない」という意味の励ましのイディオムです。悲しみでうつむく（顎を下げる）のではなく、前を向く（顎を上げる）動作から来ています。\n\n【英語解説】\n'Keep one's chin up' is an encouraging idiom meaning to stay hopeful, resilient, and positive during hard times.",
    "advice": {
      "mika": {
        "en": "Hi! Don't look down at the floor when you're sad! Lift your face up and keep your chin high! You can do it!",
        "ja": "こんにちは！悲しい時に床を見つめないで！顔を上げて、顎を高くキープ（keep your chin up）して！あなたなら絶対に乗り越えられるわ！"
      },
      "haruka": {
        "en": "Hello. Psychological resilience is heavily linked to cognitive reframing. Telling someone to keep their chin up is a colloquial way to foster emotional fortitude in adversity.",
        "ja": "皆さんこんにちは。心理的レジリエンスは認知の再構成と深く結びついています。誰かに「元気を出しなさい」と励ますことは、逆境下の感情的強さを育む口語的アプローチです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_let_sleeping_dogs_lie_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "let sleeping dogs lie",
    "options": ["let sleeping dogs lie", "once in a blue moon", "piece of cake", "run out of steam"],
    "correct": "let sleeping dogs lie",
    "meaning": "寝た子を起こすな、波風を立てるな、そっとしておく",
    "sentences": [
      {
        "en": "The manager decided not to reopen the closed dispute between the departments, preferring to let sleeping dogs lie.",
        "ja": "マネージャーは部門間の解決済みの紛争を再燃させないことを決定した。波風を立てない（寝た子を起こさない）ことを好んだのだ。"
      }
    ],
    "hint": {
      "en": "Avoid interfering in a situation that is currently causing no problems but might lead to trouble if disturbed.",
      "ja": "現在は問題を起こしていない状況に干渉するのを避けること。かき乱すとトラブルになる可能性があるため。"
    },
    "explanation": "【正解】let sleeping dogs lie\n\n【日本語解説】\n「let sleeping dogs lie」は「寝た子を起こすな、波風を立てるな、触らぬ神に祟りなし」という意味の格言的イディオムです。気持ちよく眠っている犬（sleeping dogs）を起こすと噛みつかれる危険があることに由来します。\n\n【英語解説】\n'Let sleeping dogs lie' means to leave a past dispute or delicate situation alone to avoid causing new troubles.",
    "advice": {
      "mika": {
        "en": "Hi! The dog is sleeping peacefully. If you poke it, it will growl and bite you! So just walk away and let it sleep! Don't restart old fights!",
        "ja": "こんにちは！犬が平和に眠っているわ。つついたら、唸って噛みついてくるかも！だからそっとしておいて眠らせておきなさい。古い喧嘩を掘り返しちゃダメ！"
      },
      "haruka": {
        "en": "Hello everyone. In corporate crisis diplomacy, knowing when to let sleeping dogs lie prevents minor historical friction from escalating into active public relations disasters.",
        "ja": "皆さんこんにちは。企業の危機管理において、いつ「寝た子を起こさない（let sleeping dogs lie）」べきかを知ることは、些細な過去の摩擦が大きなPR大惨事になるのを防ぎます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_once_in_a_blue_moon_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "once in a blue moon",
    "options": ["once in a blue moon", "piece of cake", "run out of steam", "see eye to eye"],
    "correct": "once in a blue moon",
    "meaning": "極めて稀に、滅多に〜ない、ごくたまに",
    "sentences": [
      {
        "en": "My brother lives in London, so we only see each other once in a blue moon.",
        "ja": "私の兄はロンドンに住んでいるので、私たちは滅多に（極めて稀にしか）会うことがない。"
      }
    ],
    "hint": {
      "en": "Very rarely; almost never.",
      "ja": "非常に稀に。ほとんど決して〜ないこと。"
    },
    "explanation": "【正解】once in a blue moon\n\n【日本語解説】\n「once in a blue moon」は「極めて稀に、滅多にないこと」を意味する有名なイディオムです。カレンダー上で1ヶ月の間に満月が2回発生する際の「2回目の満月（ブルームーン）」が非常に珍しい現象であることに由来します。\n\n【英語解説】\n'Once in a blue moon' is a metaphorical expression meaning extremely rarely or on very scarce occasions.",
    "advice": {
      "mika": {
        "en": "Hi! A blue moon is super rare to see in the night sky! So if something only happens once in a blue moon, it's a majorly rare event!",
        "ja": "こんにちは！夜空で「青い月（blue moon）」を見るのは信じられないほど珍しいこと！だから、この表現は「滅多にない激レアな出来事」を指すのよ！"
      },
      "haruka": {
        "en": "Hello. This idiom relies on astronomical rarity. In statistical discourse, events that happen once in a blue moon are classified as black swan events or extreme outliers.",
        "ja": "皆さんこんにちは。この熟語は天文学的な珍しさに由来します。統計学において、極めて稀に（once in a blue moon）起きる出来事は、外れ値や予測不能な事態と分類されます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_piece_of_cake_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "piece of cake",
    "options": ["piece of cake", "run out of steam", "see eye to eye", "skate on thin ice"],
    "correct": "piece of cake",
    "meaning": "朝飯前、非常に簡単なこと、お安い御用",
    "sentences": [
      {
        "en": "Don't worry about the math test; if you studied the formulas, it will be a piece of cake.",
        "ja": "数学のテストについては心配しないで。公式を勉強したなら、非常に簡単なこと（朝飯前）のはずだよ。"
      }
    ],
    "hint": {
      "en": "Something that is very easy to do.",
      "ja": "行うのが非常に簡単なこと。"
    },
    "explanation": "【正解】piece of cake\n\n【日本語解説】\n「piece of cake」は「朝飯前、非常にたやすいこと」を意味するおなじみの口語イディオムです。一切れのケーキを食べるのが非常に簡単で楽しい動作であることから来ています。\n\n【英語解説】\n'Piece of cake' is a highly common colloquial idiom used to describe a task that requires absolute minimal effort.",
    "advice": {
      "mika": {
        "en": "Hi! Eating a delicious piece of chocolate cake is so easy and wonderful, right? That is why a super easy exam or job is just a piece of cake!",
        "ja": "こんにちは！美味しいケーキをパクリと一口食べるのはすごく簡単で幸せよね！だから、超イージーなテストや仕事のことを「お安い御用（piece of cake）」と呼ぶの！"
      },
      "haruka": {
        "en": "Hello everyone. While highly informal, 'piece of cake' highlights the psychological confidence of a skilled actor facing a routine task. It denotes absolute mastery.",
        "ja": "皆さんこんにちは。極めてカジュアルな表現ですが、'piece of cake' はルーティンワークに臨む熟練者の心理的余裕を浮き彫りにし、完璧な習得状態を示します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_run_out_of_steam_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "run out of steam",
    "options": ["run out of steam", "see eye to eye", "skate on thin ice", "steal someone's thunder"],
    "correct": "run out of steam",
    "meaning": "息切れする、急に勢いを失う、やる気をなくす",
    "sentences": [
      {
        "en": "The economy started to run out of steam in the fourth quarter after a brief surge in consumer spending.",
        "ja": "消費支出の短い急増の後、第4四半期に経済は急に勢いを失い（息切れし）始めた。"
      }
    ],
    "hint": {
      "en": "Lose momentum, energy, or enthusiasm to continue an activity.",
      "ja": "活動を継続するための勢い、エネルギー、または熱意を失うこと。"
    },
    "explanation": "【正解】run out of steam\n\n【日本語解説】\n「run out of steam」は「（急に）勢いを失う、息切れする、エネルギー切れになる」という意味のイディオムです。19世紀の蒸気機関車（steam engine）が、蒸気（steam）を失って停止してしまう様子から来ています。\n\n【英語解説】\n'Run out of steam' means to lose the energy, driving force, or excitement that was previously pushing a project or person forward.",
    "advice": {
      "mika": {
        "en": "Hi! Think of a retro steam train running out of coal! The white steam stops blowing, and the train slowly grinds to a complete halt! No more power!",
        "ja": "こんにちは！レトロな蒸気機関車が石炭切れになった状態を想像して！白い蒸気が出なくなって、ゆっくり停止しちゃう。エネルギー切れの状態ね！"
      },
      "haruka": {
        "en": "Hello. In macroeconomics and market reviews, 'the market rally is running out of steam' is a standard description of declining buyer interest before a correction.",
        "ja": "皆さんこんにちは。マクロ経済や株式市場の概況において、「市場ラリーが勢いを失っている（running out of steam）」という表現は、下落調整前の購入意欲低下を指す標準表現です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_see_eye_to_eye_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "see eye to eye",
    "options": ["see eye to eye", "skate on thin ice", "steal someone's thunder", "take the plunge"],
    "correct": "see eye to eye",
    "meaning": "意見が完全に一致する、同意する",
    "sentences": [
      {
        "en": "Although they are business partners, they rarely see eye to eye on marketing strategies.",
        "ja": "彼らはビジネスパートナーであるにもかかわらず、マーケティング戦略に関して意見が一致する（完全に同意する）ことは滅多にない。"
      }
    ],
    "hint": {
      "en": "Have the same opinion; agree completely with someone.",
      "ja": "同じ意見を持つこと。誰かと完全に同意すること。"
    },
    "explanation": "【正解】see eye to eye\n\n【日本語解説】\n「see eye to eye」は「意見が完全に一致する、同じ視座で合意する」という意味のイディオムです。お互いの目を同じ高さで見つめ合える（対等に合意できる）様子を示し、通常は否定形や譲歩文でよく使われます。\n\n【英語解説】\n'See eye to eye' means to agree completely with another person on a specific issue, sharing the same view.",
    "advice": {
      "mika": {
        "en": "Hi! Notice that it is usually used in negative sentences like 'they don't see eye to eye'. It's a very polite way to say they completely disagree!",
        "ja": "こんにちは！「they don't see eye to eye（彼らは意見が合わない）」のように、否定形で使われることが多いわ！不一致をオブラートに包んで言うのに便利ね！"
      },
      "haruka": {
        "en": "Hello everyone. In conflict mediation, guiding disputing departments to see eye to eye on corporate values is the prerequisite for establishing long-term organizational harmony.",
        "ja": "皆さんこんにちは。紛争解決において、対立する部門が企業理念について「意見を一致させる（see eye to eye）」よう導くことは、組織の調和を築く大前提です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_skate_on_thin_ice_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "skate on thin ice",
    "options": ["skate on thin ice", "steal someone's thunder", "take the plunge", "call it a day"],
    "correct": "skate on thin ice",
    "meaning": "危険を冒す、薄氷を踏む、きわどい橋を渡る",
    "sentences": [
      {
        "en": "By constantly arriving late to board meetings, the manager is skating on thin ice regarding his employment.",
        "ja": "役員会に絶えず遅刻することで、そのマネージャーは自身の雇用に関して危険を冒している（きわどい橋を渡っている）。"
      }
    ],
    "hint": {
      "en": "Be in a risky, precarious, or dangerous situation where a mistake can cause a disaster.",
      "ja": "ミスを犯すと重大な被害をもたらすような、リスクのある、不安定な、または危険な状況にあること。"
    },
    "explanation": "【正解】skate on thin ice\n\n【日本語解説】\n「skate on thin ice」は「危険を冒す、薄氷を履（ふ）む、綱渡りをする」という意味のイディオムです。割れそうな薄い氷（thin ice）の上でスケートをする非常に危険なスリルに由来します。\n\n【英語解説】\n'Skate on thin ice' means to take severe risks, placing oneself in a highly vulnerable and dangerous position.",
    "advice": {
      "mika": {
        "en": "Hi! Imagine skating on a lake where the ice is super thin! If you stop or make one wrong turn, SPLASH! You fall into the freezing water! So dangerous!",
        "ja": "こんにちは！氷がすごく薄い湖の上でスケートをするスリルを想像してみて！一歩間違えたら、バシャーン！と氷点下の水に落ちちゃう。超絶危険な綱渡りよ！"
      },
      "haruka": {
        "en": "Hello. In corporate compliance studies, companies that bypass international regulations to maximize profit are described as skating on thin ice, risking massive legal prosecution.",
        "ja": "皆さんこんにちは。企業のコンプライアンスにおいて、利益最大化のために国際規制をくぐり抜ける行為は「危険極まりない（skating on thin ice）」と評され、巨額の告発リスクを負います。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_steal_someones_thunder_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "steal someone's thunder",
    "options": ["steal someone's thunder", "take the plunge", "call it a day", "cut corners"],
    "correct": "steal someone's thunder",
    "meaning": "（人のお株を奪って）出し抜く、手柄を横取りする、主役の座を奪う",
    "sentences": [
      {
        "en": "I was about to announce my engagement, but my sister stole my thunder by announcing her pregnancy first.",
        "ja": "私が婚約を発表しようとしていたのだが、妹が先に妊娠を発表したことで私を出し抜いた（お株を奪って注目を横取りした）。"
      }
    ],
    "hint": {
      "en": "Win praise or blow for oneself by preempting someone else's attempt to do so.",
      "ja": "他人が称賛を得ようとする試みを先制することで、自らが称賛や注目を勝ち取ること。"
    },
    "explanation": "【正解】steal someone's thunder\n\n【日本語解説】\n「steal someone's thunder」は「（人を）出し抜く、手柄を横取りする、先に発表して相手の注目を奪う」という意味のイディオムです。劇作家が考案した「雷の効果音（thunder）」の装置を、別の劇団に盗まれて先に使われてしまった歴史的エピソードが語源です。\n\n【英語解説】\n'Steal someone's thunder' means to lessen another person's authority or glory by doing or saying what they had planned first.",
    "advice": {
      "mika": {
        "en": "Hi! You are getting ready to step into the spotlight, but someone jumps out right before you and does something even bigger! They took all your claps!",
        "ja": "こんにちは！あなたがスポットライトを浴びようとしたまさにその瞬間、他の誰かが先に出てきてより大きな発表をしちゃうこと！拍手を横取りされる悔しい状態ね！"
      },
      "haruka": {
        "en": "Hello everyone. In marketing case studies, tech giants often steal a small startup's thunder by releasing a copycat product hours before the startup's official press launch.",
        "ja": "皆さんこんにちは。マーケティング分析において、テック大企業が、中小スタートアップの公式発表の数時間前に模倣機能（コピー）を出し抜いて発表する「手柄横取り（stealing thunder）」は頻出する戦術です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_take_the_plunge_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "take the plunge",
    "options": ["take the plunge", "call it a day", "cut corners", "get out of hand"],
    "correct": "take the plunge",
    "meaning": "思い切って踏み切る、決断を下す、勝負に出る",
    "sentences": [
      {
        "en": "After months of hesitation, the young developer finally decided to take the plunge and start his own software company.",
        "ja": "何ヶ月もためらった後、その若い開発者はついに思い切って踏み切り（決断を下し）、自身のソフトウェア会社を立ち上げることに決定した。"
      }
    ],
    "hint": {
      "en": "Decide to do something difficult, risky, or dramatic after thinking about it for a long time.",
      "ja": "長い間考えた末に、困難なこと、リスクのあること、または劇的なことを行う決断を下すこと。"
    },
    "explanation": "【正解】take the plunge\n\n【日本語解説】\n「take the plunge」は「思い切って踏み切る、腹を決めて実行する、一大決心をする」という意味のイディオムです。水の中に勢いよく飛び込む（plunge）動作に由来し、結婚、起業、転職など人生の重大な決断に対して好んで使われます。\n\n【英語解説】\n'Take the plunge' is a widely used idiom describing making a bold, final, and courageous decision to start a major life change.",
    "advice": {
      "mika": {
        "en": "Hi! Think of standing on a high diving board, looking at the water! You are scared, but you close your eyes and jump! That brave leap is 'taking the plunge'!",
        "ja": "こんにちは！高い飛び込み台の上に立って水面を見つめているイメージ！怖いけれど、目を閉じて思い切って飛び込む（take the plunge）一大決心よ！"
      },
      "haruka": {
        "en": "Hello. 'Take the plunge' indicates a transition from analysis paralysis to active market risk-taking. In business narratives, it highlights the critical inflection point of startup creation.",
        "ja": "皆さんこんにちは。'take the plunge' は「考えすぎて動けない状態（分析麻痺）」から能動的なリスク挑戦への転換を意味し、スタートアップ設立の決定的な瞬間を描写します。"
      }
    }
  }
];

const newFillInQuestions = [
  {
    "id": "eiken_1_fill_in_call_it_a_day_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "After hiking up the steep mountain in heavy rain for six hours, we decided to _______ and set up camp.",
    "options": ["call it a day", "cut corners", "get out of hand", "hit the nail on the head"],
    "correct": "call it a day",
    "meaning": "切り上げる、終わりにする",
    "sentences": [
      {
        "en": "After hiking up the steep mountain in heavy rain for six hours, we decided to call it a day and set up camp.",
        "ja": "大雨の中、急な山道を6時間登った後、私たちはその日の登山を切り上げて（終わりにして）キャンプを設営することに決定した。"
      }
    ],
    "hint": {
      "en": "The hikers decided to 'stop their active journey' and rest for the night.",
      "ja": "悪天候の中、長時間の登山で疲労したため、これ以上の前進を「今日はお開きにする（ストップする）」ことを決定した状況です。"
    },
    "explanation": "【正解】call it a day\n\n【日本語解説】\n「悪天候の過酷な登山を経て、本日の活動を『切り上げて（call it a day）』テントを張ることにした」という、アウトドアや旅行ナラティブにおける完璧な文脈です。\n\n【英語解説】\n'Call it a day' is the correct idiom to express stopping an exhausting activity for the rest of the day.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'for six hours, we decided to... and set up camp'. When you decide to stop going forward and rest, you 'call it a day'!",
        "ja": "こんにちは！ヒントは「6時間歩いた後、〜してキャンプを張ることにした」。活動をその時点で切り上げることを 'call it a day' と言うのよ！"
      },
      "haruka": {
        "en": "Hello. 'Call it a day' is highly useful in narratives describing endurance and physical challenges, highlighting the pragmatic decision to prioritize safety over complete exhaustion.",
        "ja": "皆さんこんにちは。'call it a day' は、持久力や身体的挑戦を描写するナラティブにおいて、極限の疲労の前に安全を最優先する現実的な意思決定を表すのに最適です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_cut_corners_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "If you _______ during the software development phase, you will end up spending more time fixing bugs later.",
    "options": ["cut corners", "get out of hand", "hit the nail on the head", "let the cat out of the bag"],
    "correct": "cut corners",
    "meaning": "手抜きをする、妥協する",
    "sentences": [
      {
        "en": "If you cut corners during the software development phase, you will end up spending more time fixing bugs later.",
        "ja": "ソフトウェア開発フェーズで手抜きをする（ショートカットする）と、後でバグを修正するためにより多くの時間を費やすことになる。"
      }
    ],
    "hint": {
      "en": "If you 'bypass quality rules or take easy shortcuts' during development, it will cause problems later.",
      "ja": "開発プロセスで「手抜きをしたり、品質基準を妥協したりする」と、最終的により多くのデバッグコストがかかってしまうという警告です。"
    },
    "explanation": "【正解】cut corners\n\n【日本語解説】\n「開発段階で『手抜き・妥協（cut corners）』をしてしまうと、後からバグの修正に余計な時間がかかる」という、IT開発や業務品質管理における完璧な警告の文脈です。\n\n【英語解説】\n'Cut corners' is the correct idiom here, meaning to do something perfunctorily or cheaply, which leads to long-term flaws.",
    "advice": {
      "mika": {
        "en": "Hi! Think of software bugs! Bypassing strict code tests to save a day is 'cutting corners', and it always backfires later!",
        "ja": "こんにちは！ソフトウェア開発あるあるね！テスト工程を省いて「手抜き（cut corners）」をすると、後から絶対にバグという形でしっぺ返しが来るわよ！"
      },
      "haruka": {
        "en": "Hello everyone. In technological risk management, 'cutting corners' is identified as the root cause of systemic software vulnerabilities and massive data breaches. Diligence is key.",
        "ja": "皆さんこんにちは。リスク管理において、開発プロセスの妥協（cutting corners）は、システムの脆弱性やデータ漏洩を引き起こす根本原因として指摘されます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_get_out_of_hand_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The classroom began to _______ as soon as the teacher stepped out for a moment.",
    "options": ["get out of hand", "hit the nail on the head", "let the cat out of the bag", "miss the boat"],
    "correct": "get out of hand",
    "meaning": "収拾がつかなくなる、手に負えなくなる",
    "sentences": [
      {
        "en": "The classroom began to get out of hand as soon as the teacher stepped out for a moment.",
        "ja": "先生が一瞬席を外した途端、教室はすぐに収拾がつかなく（手に負えない騒ぎに）なり始めた。"
      }
    ],
    "hint": {
      "en": "The students became 'wild, noisy, and completely uncontrollable' without the teacher's presence.",
      "ja": "先生の監視がなくなった瞬間、生徒たちが大騒ぎし始めて「コントロール不能のカオス状態」になったことを描写します。"
    },
    "explanation": "【正解】get out of hand\n\n【日本語解説】\n「教師が少し教室を離れたすきに、生徒たちが騒ぎ出してすぐに『収拾がつかなくなった（get out of hand）』」という、日常および教育現場における完璧に自然な文脈です。\n\n【英語解説】\n'Get out of hand' is the correct idiom to express a situation that quickly becomes chaotic and uncontrollable.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'as soon as the teacher stepped out'. When the authority leaves, children start running wild—that is 'getting out of hand'!",
        "ja": "こんにちは！手がかりは「先生が外に出た途端（as soon as the teacher stepped out）」。カオスで手に負えない状態になることを 'get out of hand' で表現するの！"
      },
      "haruka": {
        "en": "Hello. In classroom psychology and behavior management, preventing minor disruptions from getting out of hand is essential to maintain an effective learning environment.",
        "ja": "皆さんこんにちは。学級心理学や行動管理において、軽微な騒ぎが「収拾がつかなくなる（get out of hand）」のを未然に防ぐことは、効果的な学習環境維持に不可欠です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_hit_the_nail_on_the_head_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "You _______ when you identified lack of communication as the primary reason for the project's failure.",
    "options": ["hit the nail on the head", "let the cat out of the bag", "miss the boat", "on the ball"],
    "correct": "hit the nail on the head",
    "meaning": "核心を突く",
    "sentences": [
      {
        "en": "You hit the nail on the head when you identified lack of communication as the primary reason for the project's failure.",
        "ja": "プロジェクト失敗の主要原因としてコミュニケーション不足を挙げた時、あなたはまさに核心を突いた（的確に説明した）。"
      }
    ],
    "hint": {
      "en": "Your diagnostic comment was '100% correct and perfectly captured' the true root cause.",
      "ja": "失敗の最大の要因が「コミュニケーション不足」であると見抜いた発言が、極めて的確で「まさに核心を射ていた」状態を示します。"
    },
    "explanation": "【正解】hit the nail on the head\n\n【日本語解説】\n「失敗の根本的な要因として対話不足を指摘した際、あなたが『まさに核心を突いた（hit the nail on the head）』」という、プロジェクトの事後評価（ポストモーテム）における完璧な文脈です。\n\n【英語解説】\n'Hit the nail on the head' is the perfect idiom to describe diagnosing the exact cause of a problem or situation.",
    "advice": {
      "mika": {
        "en": "Hi! When someone explains a complicated failure in just one sentence perfectly, you tell them: 'You hit the nail on the head!' It's the ultimate agreement!",
        "ja": "こんにちは！複雑な失敗の原因を、一言でズバリと完璧に言い当てた相手に対して「まさに核心を突いているね！」と称賛する表現よ！"
      },
      "haruka": {
        "en": "Hello everyone. In corporate strategy debates, the ability to hit the nail on the head during systemic evaluations saves teams from wasting resources on superficial solutions.",
        "ja": "皆さんこんにちは。戦略論争において、本質を突く（hit the nail on the head）発言は、チームが表面的な解決策にリソースを無駄遣いするのを防ぎます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_let_the_cat_out_of_the_bag_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The company's stock price plummeted after a reckless intern accidentally _______ about the upcoming merger on social media.",
    "options": ["let the cat out of the bag", "miss the boat", "on the ball", "pull someone's leg"],
    "correct": "let the cat out of the bag",
    "meaning": "秘密を漏らす",
    "sentences": [
      {
        "en": "The company's stock price plummeted after a reckless intern accidentally let the cat out of the bag about the upcoming merger on social media.",
        "ja": "不注意なインターンがSNS上で近々の合併についてうっかり秘密を漏らした（バラした）後、その会社の株価は急落した。"
      }
    ],
    "hint": {
      "en": "The intern 'carelessly leaked the confidential merger plan' to the public beforehand.",
      "ja": "企業の最重要機密である「合併計画」を、インターンが不注意にも事前にネットに書き込んで「バラしてしまった」ことを意味します。"
    },
    "explanation": "【正解】let the cat out of the bag\n\n【日本語解説】\n「インサイダー情報になり得る合併（merger）計画を、インターンがSNSでうっかり『漏洩した・バラした（let the cat out of the bag）』結果、株価が暴落した」という、現代の企業セキュリティやコンプライアンスにおける完璧な文脈です。\n\n【英語解説】\n'Let the cat out of the bag' is the correct idiom to describe revealing confidential information unintentionally.",
    "advice": {
      "mika": {
        "en": "Hi! A huge corporate merger is a top secret! Posting it on social media is the worst way to let the cat out of the bag—an instant fireable offense!",
        "ja": "こんにちは！企業合併は超トップシークレット！それをSNSに書いちゃうなんて、最悪の形で「秘密を漏らす（let the cat out of the bag）」大失態ね！"
      },
      "haruka": {
        "en": "Hello. In corporate finance and security protocols, accidental leaks (letting the cat out of the bag) regarding material non-public information lead to immediate SEC investigations and legal prosecution.",
        "ja": "皆さんこんにちは。コーポレートファイナンスやセキュリティ規制において、未公開株価影響情報のごまかし（情報漏洩）は、直ちに当局の捜査と法的処罰の対象となります。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_miss_the_boat_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "If you don't invest in clean energy start-ups now, you will _______ on the next industrial revolution.",
    "options": ["miss the boat", "on the ball", "pull someone's leg", "take with a grain of salt"],
    "correct": "miss the boat",
    "meaning": "好機を逃す",
    "sentences": [
      {
        "en": "If you don't invest in clean energy start-ups now, you will miss the boat on the next industrial revolution.",
        "ja": "今クリーンエネルギーのスタートアップに投資しなければ、次の産業革命の好機を逃す（バスに乗り遅れる）ことになる。"
      }
    ],
    "hint": {
      "en": "You will 'fail to capture the profitable opportunity' of the upcoming industrial boom by waiting too long.",
      "ja": "行動を起こすのが遅れたため、次世代のクリーン産業革命の恩恵を受ける「絶好のチャンスを逃してしまう」状態を表します。"
    },
    "explanation": "【正解】miss the boat\n\n【日本語解説】\n「今すぐに新産業に投資をしなければ、歴史的な『好機を逃す（miss the boat）』ことになる」という、ベンチャー投資や技術イノベーション解説における完璧な文脈です。\n\n【英語解説】\n'Miss the boat' is the ideal idiom describing a failure to take timely action to secure a massive commercial opportunity.",
    "advice": {
      "mika": {
        "en": "Hi! The technology train is leaving the station right now! If you don't jump on the train or boat immediately, you'll be left behind at the harbor!",
        "ja": "こんにちは！次世代テクノロジーの波は今まさに押し寄せているわ！すぐに船に乗らなければ、港に取り残されてチャンスを逃しちゃう（miss the boat）わよ！"
      },
      "haruka": {
        "en": "Hello everyone. In dynamic market analysis, 'missing the boat' is evaluated as a structural strategic failure caused by extreme aversion to risk, locking legacy firms out of high-growth sectors.",
        "ja": "皆さんこんにちは。市場分析において、好機を逃す（miss the boat）ことは、リスクへの極度の過敏症が生む構造的な戦略的失敗と評価されます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_on_the_ball_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "We need a team leader who is highly _______ to navigate the rapid market shifts in our sector.",
    "options": ["on the ball", "pull someone's leg", "take with a grain of salt", "through thick and thin"],
    "correct": "on the ball",
    "meaning": "有能な、てきぱき動く",
    "sentences": [
      {
        "en": "We need a team leader who is highly on the ball to navigate the rapid market shifts in our sector.",
        "ja": "私たちのセクターにおける急速な市場の変化に対応するために、私たちは極めて有能（てきぱき動いて状況を把握している）なチームリーダーを必要としている。"
      }
    ],
    "hint": {
      "en": "We need a leader who is 'constantly alert, quick to react, and highly competent' under high pressure.",
      "ja": "激動する市場環境において、常にアンテナを張り「瞬時に適切な判断をしててきぱき動ける」有能な人材を求めていることを表します。"
    },
    "explanation": "【正解】on the ball\n\n【日本語解説】\n「激変する市場トレンドに対応するため、極めて『有能で状況把握に長けた（on the ball）』リーダーが必要とされる」という、企業マネジメントやHR採用における完璧な文脈です。\n\n【英語解説】\n'On the ball' is the correct adjectival idiom to describe someone who is highly alert, capable, and efficient.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'to navigate the rapid market shifts'. In a fast-moving market, a sluggish leader is useless. We need someone completely on the ball!",
        "ja": "こんにちは！ヒントは「市場の急激な変化に対応する（to navigate the rapid shifts）」。鈍いリーダーじゃダメ、てきぱき動ける 'on the ball' が必須よ！"
      },
      "haruka": {
        "en": "Hello. 'Being on the ball' signifies proactive operational vigilance. In commercial management texts, it represents a manager's agility in preventing unexpected supply disruptions.",
        "ja": "皆さんこんにちは。「機敏であること（on the ball）」は、能動的な危機監視能力を象徴します。想定外の供給遮断を防ぐ機敏な経営力を表す定番語です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_pull_someones_leg_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "When he told me he was moving to Antarctica, I thought he was just _______.",
    "options": ["pull someone's leg", "take with a grain of salt", "through thick and thin", "up in the air"],
    "correct": "pull someone's leg",
    "meaning": "からかう、冗談を言う",
    "sentences": [
      {
        "en": "When he told me he was moving to Antarctica, I thought he was just pulling my leg.",
        "ja": "彼が南極に移住すると言ったとき、私は彼がただ自分をからかっている（かついでいる）だけだと思った。"
      }
    ],
    "hint": {
      "en": "The speaker assumed the listener was 'telling a crazy, fake story to tease' them.",
      "ja": "「南極へ行く」というあまりにも突飛な計画を聞かされた話し手が、相手が「嘘をついてからかっている」だけだと思った状況を描写しています（※ 文脈上、現在分詞 `pulling my leg` に変化しています）。"
    },
    "explanation": "【正解】pull someone's leg\n\n【日本語解説】\n「南極へ引っ越すという突飛な話を聞き、単に『冗談半分でからかっている（pulling my leg）』のだと思った」という、カジュアルな会話ナラティブにおける完璧な文脈です。\n\n【英語解説】\n'Pull someone's leg' is the correct idiom to describe playfully deceiving or teasing someone with a fake claim.",
    "advice": {
      "mika": {
        "en": "Hi! Moving to Antarctica is such a wild, cold idea! It sounds so fake, no wonder the speaker thought: 'He's just pulling my leg!'",
        "ja": "こんにちは！南極へ移住なんてあまりに突飛で寒いアイデアよね！絶対にジョークだと思って「からかっている（pulling my leg）」と疑うのも無理ないわ！"
      },
      "haruka": {
        "en": "Hello everyone. The participle form 'pulling my leg' is common in dialogic passages to demonstrate interpersonal warmth and informal teasing, contrasting with deceit or malicious fraud.",
        "ja": "皆さんこんにちは。現在分詞形 'pulling my leg' は、対話文で親しみのあるからかいを描写するのに多用され、悪意のある詐欺とは明確に区別されます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_take_with_a_grain_of_salt_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Since anonymous online reviews can be bought, you should _______ them _______.",
    "options": ["take with a grain of salt", "through thick and thin", "up in the air", "face the music"],
    "correct": "take with a grain of salt",
    "meaning": "割り引いて聞く、半信半疑で受け取る",
    "sentences": [
      {
        "en": "Since anonymous online reviews can be bought, you should take them with a grain of salt.",
        "ja": "匿名のネットレビューはサクラ（買収）が可能であるため、それらは割り引いて（半信半疑で）受け取るべきである。"
      }
    ],
    "hint": {
      "en": "The reviews are unreliable, so you must 'read them with skepticism and doubt'.",
      "ja": "サクラレビューが横行しているため、ネット上の匿名の評価を「鵜呑みにせず、半信半疑で疑って読む」べきであるという忠告です。"
    },
    "explanation": "【正解】take with a grain of salt\n\n【日本語解説】\n「匿名のオンライン評価はサクラで偽装可能であるため、それらの情報を『割り引いて・鵜呑みにせず（take them with a grain of salt）』受け止めるべきだ」という、現代のデジタル消費者保護に関する完璧な文脈です。\n\n【英語解説】\n'Take with a grain of salt' is the ideal idiom here, separated in grammar as 'take them with a grain of salt', meaning to evaluate with skepticism.",
    "advice": {
      "mika": {
        "en": "Hi! Notice the split grammar: 'take them with a grain of salt'. The pronoun 'them' is placed inside the idiom. It's the standard way to apply skepticism to online ratings!",
        "ja": "こんにちは！「take them with a grain of salt（それらを割り引いて聞く）」という風に、代名詞が挟まる形に注目してね。ネットレビューを読む時の鉄則よ！"
      },
      "haruka": {
        "en": "Hello. In consumer science essays, empirical studies show that users who do not take user-generated content with a grain of salt frequently suffer from buyers' remorse, highlighting the necessity of digital media literacy.",
        "ja": "皆さんこんにちは。消費者科学において、ネットのレビューを鵜呑みにしてしまう（割り引いて受け取らない）ユーザーほど、購入後に後悔しやすいことが実証されており、ネットリテラシーの重要性を裏付けています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_through_thick_and_thin_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "A truly dedicated partner will support the company's founders _______.",
    "options": ["through thick and thin", "up in the air", "face the music", "bark up the wrong tree"],
    "correct": "through thick and thin",
    "meaning": "万難を排して、良い時も悪い時も",
    "sentences": [
      {
        "en": "A truly dedicated partner will support the company's founders through thick and thin.",
        "ja": "本当に献身的なパートナーは、会社の創設者たちを良い時も悪い時も（万難を排して）サポートするだろう。"
      }
    ],
    "hint": {
      "en": "The partner will stay loyal 'during both prosperous booms and dangerous recessions'.",
      "ja": "景気の良い時だけでなく、倒産危機のような過酷な「悪い時も一貫して」創業者を全力で支える忠誠心を示します。"
    },
    "explanation": "【正解】through thick and thin\n\n【日本語解説】\n「本当に信頼できるビジネスパートナーは、創業期の苦楽（booms and busts）を問わず、『良い時も悪い時も一貫して（through thick and thin）』創業者を支え続ける」という、起業論における完璧に自然な文脈です。\n\n【英語解説】\n'Through thick and thin' is the perfect adverbial idiom to express unwavering loyalty under all circumstances.",
    "advice": {
      "mika": {
        "en": "Hi! In business and marriage, loyalty is everything! A partner who leaves when things get tough is useless. We need someone who stays through thick and thin!",
        "ja": "こんにちは！ビジネスでも結婚生活でも、忠誠心こそが全てよね！逆境で逃げ出す人じゃなく、どんな嵐（悪い時）でも支えてくれるパートナーが必要なのよ！"
      },
      "haruka": {
        "en": "Hello everyone. The idiom 'through thick and thin' denotes the highest level of strategic alignment and relational durability. In corporate history, alliances that endure through thick and thin form massive monopoly systems.",
        "ja": "皆さんこんにちは。'through thick and thin' は極めて強固な関係耐久性を意味します。企業史において、苦楽を共にして生き残った同盟こそが、後の強固な独占体制を形成します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_up_in_the_air_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Until the new funding is officially approved, our expansion plans remain completely _______.",
    "options": ["up in the air", "face the music", "bark up the wrong tree", "beat around the bush"],
    "correct": "up in the air",
    "meaning": "未決定の、あやふやな",
    "sentences": [
      {
        "en": "Until the new funding is officially approved, our expansion plans remain completely up in the air.",
        "ja": "新しい資金調達が公式に承認されるまでは、私たちの事業拡大計画は完全に未決定（あやふやで宙に浮いた状態）のままである。"
      }
    ],
    "hint": {
      "en": "The plans are 'undecided and uncertain' because the money is not secured yet.",
      "ja": "予算調達の目処が公式に立っていないため、オフィスの拡大や人員増強計画がまだ決定できず「宙に浮いている」状態を意味します。"
    },
    "explanation": "【正解】up in the air\n\n【日本語解説】\n「新たな資金調達（funding）が下りるまでは、新規事業の拡大（expansion）計画は完全に『未決定・宙に浮いた（up in the air）』状態にとどまる」という、コーポレートファイナンス・スタートアップ経営における完璧な文脈です。\n\n【英語解説】\n'Up in the air' is the most suitable idiom here to describe an unresolved and uncertain state of planning.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'Until funding is approved...'. Without cash, you can't build or expand! So all plans must remain hanging up in the air (undecided)!",
        "ja": "こんにちは！手がかりは「資金調達が承認されるまでは（Until funding is approved）」。お金がないと実行できないから、全ての計画は「宙ぶらりん（up in the air）」のままね！"
      },
      "haruka": {
        "en": "Hello. In corporate operational structures, leaving strategic roadmaps up in the air due to capital delay is a common vulnerability. It freezes recruitment and compromises competitive advantages.",
        "ja": "皆さんこんにちは。戦略的ロードマップを資金の遅れによって「未決定（up in the air）」にしておくことは脆弱性となります。採用活動を凍結させ、競争力を低下させるからです。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_face_the_music_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Once the audit report exposes the embezzlement, the corrupt executive will have to _______ in court.",
    "options": ["face the music", "bark up the wrong tree", "beat around the bush", "cry over spilled milk"],
    "correct": "face the music",
    "meaning": "報いを受ける、罪に向き合う",
    "sentences": [
      {
        "en": "Once the audit report exposes the embezzlement, the corrupt executive will have to face the music in court.",
        "ja": "監査報告書が横領行為を暴露したら、その汚職役員は法廷で報いを受ける（罪に向き合う）ことになるだろう。"
      }
    ],
    "hint": {
      "en": "The executive will 'face the legal judgment and severe punishment' for his white-collar crime.",
      "ja": "隠し持っていた横領データが暴かれた結果、逃げ場がなくなり法廷で「罪の審判を受け入れ、応分の報いを受ける」運命にあることを示します。"
    },
    "explanation": "【正解】face the music\n\n【日本語解説】\n「監査報告書によって横領罪（embezzlement）が暴かれたため、汚職幹部が法廷で『報い・刑罰を受ける（face the music）』ことになる」という、ホワイトカラー犯罪やビジネス倫理における完璧に整合する文脈です。\n\n【英語解説】\n'Face the music' is the ideal idiom describing facing critical consequences or prosecution for illegal acts.",
    "advice": {
      "mika": {
        "en": "Hi! Corporate fraud is a huge deal! Once the auditors catch you, no more expensive dinners—you have to go to court and face the music!",
        "ja": "こんにちは！横領罪なんて大スキャンダルよ！監査に見つかったらもう言い逃れはできないわ、大人しく法廷に行って「罰（face the music）」を受けなさい！"
      },
      "haruka": {
        "en": "Hello everyone. The legal narrative of white-collar crime emphasizes the inevitability of facing the music. In corporate law, it serves as a deterrent warning to executives regarding audit transparency.",
        "ja": "皆さんこんにちは。ホワイトカラー犯罪の判例において、最終的に「刑罰・報いを受ける（face the music）」ことの必然性は強調されます。監査透明性の重要性を示す警告です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_bark_up_the_wrong_tree_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "If you think targeting low-income markets will save our premium brand, you are _______.",
    "options": ["bark up the wrong tree", "beat around the bush", "cry over spilled milk", "hit the sack"],
    "correct": "bark up the wrong tree",
    "meaning": "見当違いをしている",
    "sentences": [
      {
        "en": "If you think targeting low-income markets will save our premium brand, you are barking up the wrong tree.",
        "ja": "低所得市場をターゲットにすることが私たちの高級ブランドを救うと考えているなら、あなたは大いなる見当違いをしている。"
      }
    ],
    "hint": {
      "en": "You are 'pursuing an entirely incorrect and failed marketing strategy' that will destroy the brand.",
      "ja": "高級ブランドの救済策として、薄利多売の低価格市場を攻めるというのは「全くの的外れで根本的な間違い（見当違い）」であると指摘する厳しい文脈です（※ 現在分詞 `barking up the wrong tree` に変化しています）。"
    },
    "explanation": "【正解】bark up the wrong tree\n\n【日本語解説】\n「高級ブランド（premium brand）の再建策として低所得市場を狙うのは、大いなる『見当違い（barking up the wrong tree）』に他ならない」という、ブランドマーケティングや企業戦略における完璧な文脈です。\n\n【英語解説】\n'Bark up the wrong tree' is the correct idiom to describe pursuing a fundamentally flawed logic or course of action.",
    "advice": {
      "mika": {
        "en": "Hi! Premium brands survive on luxury and high price points! Trying to sell cheap items to save it is definitely barking up the wrong tree—it will ruin the brand's cool factor!",
        "ja": "こんにちは！高級ブランドの命はステータスと高価格よ！安売り市場に手を出して救おうなんて、完全に「お門違い（barking up the wrong tree）」な間違い戦略ね！"
      },
      "haruka": {
        "en": "Hello. In business strategy reviews, brand dilution is identified as the inevitable consequence of barking up the wrong tree during market distress. Maintaining consistency of pricing power is paramount.",
        "ja": "皆さんこんにちは。ブランド危機において、見当違いの戦略（barking up the wrong tree）をとることは、ブランド希薄化という致命的結果を招きます。価格維持こそが王道です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_beat_around_the_bush_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "We have no time for slide presentations; please stop _______ and give us the sales deficit figures.",
    "options": ["beating around the bush", "crying over spilled milk", "hitting the sack", "keeping one's chin up"],
    "correct": "beat around the bush",
    "meaning": "遠回しに言うこと、言葉を濁すこと",
    "sentences": [
      {
        "en": "We have no time for slide presentations; please stop beating around the bush and give us the sales deficit figures.",
        "ja": "スライドを使ったプレゼンを行っている時間はありません。遠回しに言う（言葉を濁す）のはやめて、売上赤字の数字を私たちに教えてください。"
      }
    ],
    "hint": {
      "en": "The speaker wants the presenter to 'stop stalling and avoid talking around' the negative deficit numbers.",
      "ja": "会議で猶予がないため、プレゼンターに対して「無駄な前置きやオブラートに包んだ説明をやめて、早く本題（赤字データ）を言え」と求めている状況です（※ 現在分詞 `beating around the bush` に変化しています）。"
    },
    "explanation": "【正解】beat around the bush\n\n【日本語解説】\n「プレゼンスライドでごまかす時間はない。早く『言葉を濁す・遠回しな言い訳をする（beating around the bush）』のをやめて、赤字金額（deficit figures）を出せ」という、冷徹な経営意思決定・取締役会における完璧な文脈です。\n\n【英語解説】\n'Beat around the bush' is the correct idiom to express avoiding a direct and frank discussion about a negative reality.",
    "advice": {
      "mika": {
        "en": "Hi! When the board is angry about lost money, they don't want beautiful slides! They want direct numbers! Stalling is 'beating around the bush'!",
        "ja": "こんにちは！会社が赤字で経営陣がカンカンな時、きれいなスライドなんて見たくないわよね！ごまかして「言葉を濁す（beating...）」のは即座に禁止よ！"
      },
      "haruka": {
        "en": "Hello everyone. In corporate communication efficiency studies, 'beating around the bush' during emergency meetings is highlighted as an operational delay risk. Transparency must override defensive evasion.",
        "ja": "皆さんこんにちは。緊急会議において「遠回しに弁明すること（beating around the bush）」は時間の浪費です。自己保身の言い逃れよりも、即時的な透明性が求められます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_cry_over_spilled_milk_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The budget cuts are final, so there is no point in _______; we must adapt.",
    "options": ["crying over spilled milk", "hitting the sack", "keeping one's chin up", "letting sleeping dogs lie"],
    "correct": "cry over spilled milk",
    "meaning": "後悔すること、済んだことを嘆くこと",
    "sentences": [
      {
        "en": "The budget cuts are final, so there is no point in crying over spilled milk; we must adapt.",
        "ja": "予算削減は最終決定された。だから覆水盆に返らず（済んだことを悔やんでも始まらない）だ。私たちは適応しなければならない。"
      }
    ],
    "hint": {
      "en": "The decision cannot be reversed, so 'lamenting or complaining about it' is a complete waste of time.",
      "ja": "予算削減という「すでに確定した過去の決定」に対して、いつまでも不平不満を言って「後悔し嘆く」ことの無意味さを指摘し、前進を促しています（※ 動名詞 `crying over spilled milk` に変化しています）。"
    },
    "explanation": "【正解】cry over spilled milk\n\n【日本語解説】\n「予算カットはもはや決定事項（final）なので、今さら『済んだことを悔やみ嘆く（crying over spilled milk）』意味はない。新しい状況に適応すべきだ」という、組織再編や業務改革における完璧な文脈です。\n\n【英語解説】\n'Cry over spilled milk' is the correct idiom to describe regretting or complaining about an unchangeable past event.",
    "advice": {
      "mika": {
        "en": "Hi! The boss has signed the budget cuts, so complaining won't bring the money back! Stop crying over spilled milk and find a creative, cheap solution!",
        "ja": "こんにちは！役員会が予算削減を決めちゃった以上、不満を叫んでもお金は戻ってこないわ！「後悔先に立たず（crying over spilled milk）」よ、低予算で頑張りましょう！"
      },
      "haruka": {
        "en": "Hello. In economic psychology, 'sunk cost fallacy' is closely related to crying over spilled milk. Rational actors immediately ignore unrecoverable losses to allocate resources to future optimizations.",
        "ja": "皆さんこんにちは。経済心理学において「サンクコスト効果（埋没費用効果）」は、済んだことを悔やむ（crying over spilled milk）心理と密接です。合理的な経営者は、回収不能な損失を無視して未来へ投資します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_hit_the_sack_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "After finishing the grueling midnight shift, the tired nurses were ready to _______.",
    "options": ["hit the sack", "keep one's chin up", "let sleeping dogs lie", "once in a blue moon"],
    "correct": "hit the sack",
    "meaning": "寝る、床につく",
    "sentences": [
      {
        "en": "After finishing the grueling midnight shift, the tired nurses were ready to hit the sack.",
        "ja": "過酷な深夜シフトを終えた後、疲労困憊した看護師たちはすぐに寝る（床につく）準備ができていた。"
      }
    ],
    "hint": {
      "en": "The exhausted staff were eager to 'finally go to bed and sleep' after working all night.",
      "ja": "深夜の病院での過酷な連続勤務を終え、疲れ切った看護師たちが「這うようにしてベッドに入って眠る」様子を描写しています。"
    },
    "explanation": "【正解】hit the sack\n\n【日本語解説】\n「過酷な深夜勤務（grueling midnight shift）をやり遂げ、疲弊した看護師たちがようやく『ベッドに入る・眠る（hit the sack）』」という、日常の労務や医療従事者のリアルな生活描写における完璧な文脈です。\n\n【英語解説】\n'Hit the sack' is the correct colloquial idiom meaning to go to bed to sleep, especially after intense fatigue.",
    "advice": {
      "mika": {
        "en": "Hi! Midnight shifts in a busy hospital are incredibly tiring! Those nurses worked so hard, they deserve to go home and hit the sack immediately!",
        "ja": "こんにちは！深夜勤務明けの病院って本当に戦場よね！看護師さんたち、一刻も早く家に帰って「爆睡（hit the sack）」する権利があるわ！"
      },
      "haruka": {
        "en": "Hello everyone. Occupational health research emphasizes that post-shift fatigue among healthcare workers must be addressed by immediate rest. Delaying hitting the sack compromises cognitive recovery.",
        "ja": "皆さんこんにちは。産業保健の研究は、医療従事者のシフト勤務後の疲労は即時の休息で解消すべきだと警告します。就寝（hitting the sack）が遅れると認知回復が遅れます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_keep_ones_chin_up_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The coach urged the players to _______ despite their disappointing defeat in the semi-finals.",
    "options": ["keep their chin up", "let sleeping dogs lie", "once in a blue moon", "piece of cake"],
    "correct": "keep one's chin up",
    "meaning": "元気を出す、うつむかない",
    "sentences": [
      {
        "en": "The coach urged the players to keep their chin up despite their disappointing defeat in the semi-finals.",
        "ja": "準決勝での失望的な敗北にもかかわらず、コーチは選手たちに元気を出す（うつむかない）よう促した。"
      }
    ],
    "hint": {
      "en": "The coach is telling the sad team to 'stay hopeful, proud, and not lose courage' after losing the game.",
      "ja": "準決勝で惜しくも敗れ、泣いてうつむいている選手たちに対して、コーチが「胸を張り、顔を上げて元気を出せ」と鼓舞している場面です（※ 複数形主語に合わせて `keep their chin up` に変化しています）。"
    },
    "explanation": "【正解】keep one's chin up\n\n【日本語解説】\n「準決勝での惜敗（disappointing defeat）に対し、コーチが選手たちへ『胸を張って元気を出す（keep their chin up）』よう激励した」という、スポーツやチームビルディングにおける完璧な文脈です。\n\n【英語解説】\n'Keep one's chin up' is the correct idiom to express maintaining courage, hope, and pride during failure or adversity.",
    "advice": {
      "mika": {
        "en": "Hi! Notice the slight change to match the team: 'keep their chin up'. It means even in defeat, don't look down at your sneakers in shame! Be proud of your fight!",
        "ja": "こんにちは！主語に合わせて「keep their chin up（彼らのあごを上げる）」になってるわね！負けたからって下を向いてちゃダメ、胸を張って元気を出しなさいという熱い指導よ！"
      },
      "haruka": {
        "en": "Hello. In sports psychology, positive reinforcement post-defeat is highly effective. Directing athletes to keep their chins up prevents temporary failures from developing into long-term defeatism.",
        "ja": "皆さんこんにちは。スポーツ心理学において、敗北直後のポジティブな声かけは有効です。「元気を出す（keep chin up）」よう促すことで、敗北主義が定着するのを防ぎます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_let_sleeping_dogs_lie_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Instead of arguing about who made the mistake last year, it's better to _______.",
    "options": ["let sleeping dogs lie", "once in a blue moon", "piece of cake", "run out of steam"],
    "correct": "let sleeping dogs lie",
    "meaning": "寝た子を起こすな、波風を立てない",
    "sentences": [
      {
        "en": "Instead of arguing about who made the mistake last year, it's better to let sleeping dogs lie.",
        "ja": "去年のミスについて誰が犯人かを議論する代わりに、波風を立てない（寝た子を起こさない）方が良い。"
      }
    ],
    "hint": {
      "en": "It is much wiser to 'leave the old, resolved dispute alone' to prevent new anger.",
      "ja": "すでに終わった去年のミスについて誰の責任かを蒸し返して口論するより、これ以上「波風を立てず、そっとしておく」のが賢明であると説いています。"
    },
    "explanation": "【正解】let sleeping dogs lie\n\n【日本語解説】\n「去年の過失の犯人探し（arguing about last year's mistake）をして人間関係を悪化させるより、過去の問題は『そっとしておく・寝た子を起こさない（let sleeping dogs lie）』のが最善だ」という、組織の健全性や人間関係論における完璧な文脈です。\n\n【英語解説】\n'Let sleeping dogs lie' is the ideal proverb/idiom describing the wisdom of leaving resolved or past friction undisturbed.",
    "advice": {
      "mika": {
        "en": "Hi! Reopening old arguments from last year will only cause new anger! It's much smarter to let sleeping dogs lie and focus on this year's tasks!",
        "ja": "こんにちは！去年の古い話を蒸し返すのはトラブルの元！「寝た子を起こさず（let sleeping dogs lie）」、今年の新しい仕事に集中する方がずっと大人な対応よ！"
      },
      "haruka": {
        "en": "Hello everyone. In conflict mediation, the policy of letting sleeping dogs lie is applied when the parties have reached a stable, albeit imperfect, equilibrium, avoiding destructive retrospection.",
        "ja": "皆さんこんにちは。紛争仲裁において、不完全ながらも現在のバランスが安定している場合、過去を掘り返して破壊的な口論になるのを防ぐために「寝た子を起こさない（let sleeping dogs lie）」方針がとられます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_once_in_a_blue_moon_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "We only eat at expensive French restaurants _______, usually to celebrate a major wedding anniversary.",
    "options": ["once in a blue moon", "piece of cake", "run out of steam", "see eye to eye"],
    "correct": "once in a blue moon",
    "meaning": "極めて稀に、滅多に〜ない",
    "sentences": [
      {
        "en": "We only eat at expensive French restaurants once in a blue moon, usually to celebrate a major wedding anniversary.",
        "ja": "私たちは高級フランス料理店で食事をすることは滅多になく（極めて稀にしかなく）、通常は節目の結婚記念日を祝うためである。"
      }
    ],
    "hint": {
      "en": "The speaker dines at high-end restaurants 'very rarely, almost never' on ordinary days.",
      "ja": "庶民が特別な結婚記念日でもない限り、価格の高いフレンチレストランには「滅多に行かない」という極めて低い頻度を表します。"
    },
    "explanation": "【正解】once in a blue moon\n\n【日本語解説】\n「金銭的ハードルの高い高級フレンチでの食事は、節目の記念日でもない限り、生活の中で『極めて稀である（once in a blue moon）』」という、ライフスタイル・日常会話における完璧に自然な文脈です。\n\n【英語解説】\n'Once in a blue moon' is the perfect adverbial idiom to describe an event that happens with absolute rarity.",
    "advice": {
      "mika": {
        "en": "Hi! Going to a super expensive French restaurant is a huge treat! Since it's so pricey, ordinary people only go once in a blue moon (rarely)!",
        "ja": "こんにちは！超高級フレンチなんて特別なご褒美よね！お財布にも大きな出費だから、一般家庭ならまさに「ごくごくたまに（once in a blue moon）」の激レアイベントよ！"
      },
      "haruka": {
        "en": "Hello. Consumer habits show that high-end luxury services survive by marketing themselves precisely as 'once in a blue moon' experiences, relying on sentimental value rather than daily high volume.",
        "ja": "皆さんこんにちは。消費者の購買行動分析において、高級ラグジュアリー店は、日常使いではなく「滅多にない贅沢（once in a blue moon）」としてブランド構築を行い、高いマージンを確保します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_piece_of_cake_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "For the veteran software engineer, setting up the cloud database was a _______.",
    "options": ["piece of cake", "run out of steam", "see eye to eye", "skate on thin ice"],
    "correct": "piece of cake",
    "meaning": "朝飯前、非常に簡単なこと",
    "sentences": [
      {
        "en": "For the veteran software engineer, setting up the cloud database was a piece of cake.",
        "ja": "ベテランのソフトウェアエンジニアにとって、クラウドデータベースのセットアップは朝飯前（非常に簡単なこと）だった。"
      }
    ],
    "hint": {
      "en": "The experienced professional found the tech task 'incredibly easy to complete' without effort.",
      "ja": "熟練のプロフェッショナルにとって、一般人が難しく感じるクラウドサーバーの設定など「目をつぶってもできるほど超簡単なこと」だった状態を形容します。"
    },
    "explanation": "【正解】piece of cake\n\n【日本語解説】\n「ベテランのエンジニア（veteran engineer）にとって、クラウドの設定（setting up cloud database）など『朝飯前・きわめて簡単（piece of cake）』であった」という、IT開発や実務スキルの比較における完璧な文脈です。\n\n【英語解説】\n'Piece of cake' serves as the singular noun phrase meaning an extremely simple task for a skilled person.",
    "advice": {
      "mika": {
        "en": "Hi! If you have coded for ten years, a simple server setup is as easy as eating cake! It takes zero sweat! A total piece of cake!",
        "ja": "こんにちは！10年もコードを書いているベテランにとって、サーバーの初期設定なんてケーキを食べるより簡単！まさに「朝飯前（piece of cake）」よ！"
      },
      "haruka": {
        "en": "Hello everyone. The idiom 'piece of cake' highlights how years of rigorous training transform highly complex procedures into basic muscle memory, enabling high operational efficiency.",
        "ja": "皆さんこんにちは。この表現は、長年の厳しい自己研鑽によって、高度に複雑な手順がルーティン化し、本能的に「超簡単（piece of cake）」に処理できる実力レベルを示します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_run_out_of_steam_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The marathon runner began to _______ around the 35-kilometer mark, struggling to keep her pace.",
    "options": ["run out of steam", "see eye to eye", "skate on thin ice", "steal someone's thunder"],
    "correct": "run out of steam",
    "meaning": "息切れする、急に勢いを失う",
    "sentences": [
      {
        "en": "The marathon runner began to run out of steam around the 35-kilometer mark, struggling to keep her pace.",
        "ja": "そのマラソンランナーは35キロメートル地点付近で息切れし（急に勢いを失い）始め、ペースを維持するのに苦労した。"
      }
    ],
    "hint": {
      "en": "The athlete 'lost all her physical energy and stamina' at the hardest part of the race.",
      "ja": "フルマラソンの最も過酷な35キロ付近で、心肺や筋肉が「スタミナ切れ・息切れ」を起こして失速し始めた状況を指します。"
    },
    "explanation": "【正解】run out of steam\n\n【日本語解説】\n「マラソンで最も過酷な35キロ付近（35-kilometer mark）に達し、ランナーが『スタミナ切れ・失速（run out of steam）』し始めた」という、スポーツドキュメンタリーや持久力競技における完璧な文脈です。\n\n【英語解説】\n'Run out of steam' is the correct phrasal verb to express running completely out of energy or physical stamina.",
    "advice": {
      "mika": {
        "en": "Hi! Running 35 kilometers is insane! It's completely natural for the body's battery to empty out—running out of steam at the very end is the ultimate test!",
        "ja": "こんにちは！35キロも走るなんて超人技よ！最後の過酷な地点でエネルギーの限界（run out of steam）を迎え、這うように走るランナーの死闘が伝わってくるわね！"
      },
      "haruka": {
        "en": "Hello. In sports physiology, the 'wall' at 35km is caused by glycogen depletion. It is the precise physical equivalent of running out of steam, requiring strict carbohydrate management.",
        "ja": "皆さんこんにちは。スポーツ生理学において、35km地点の「壁」はグリコーゲンの枯渇が原因です。まさに物理的に「ガス欠（run out of steam）」を起こしている状態です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_see_eye_to_eye_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The two co-founders eventually split because they could not _______ on the long-term vision of the company.",
    "options": ["see eye to eye", "skate on thin ice", "steal someone's thunder", "take the plunge"],
    "correct": "see eye to eye",
    "meaning": "意見が一致する",
    "sentences": [
      {
        "en": "The two co-founders eventually split because they could not see eye to eye on the long-term vision of the company.",
        "ja": "2人の共同創設者は、会社の長期的なビジョンについて意見を一致させる（完全に同意する）ことができなかったため、最終的に分裂（解散）した。"
      }
    ],
    "hint": {
      "en": "The co-founders 'failed to agree or share the same perspective' about the company's future.",
      "ja": "創業者の間で、会社の将来の経営方針をめぐって「合意に達すること、視座を一致させること」ができなかった悲劇の決別を描いています。"
    },
    "explanation": "【正解】see eye to eye\n\n【日本語解説】\n「共同創業者（co-founders）たちが、会社の長期ビジョン（long-term vision）に関して『意見の一致（see eye to eye）』を見出せず、決裂（split）に至った」という、起業論やベンチャー失敗分析における完璧な文脈です。\n\n【英語解説】\n'See eye to eye' is the correct idiom, heavily used in negative constructions, meaning to agree or share the same view.",
    "advice": {
      "mika": {
        "en": "Hi! Split co-founders are so common! When they want different things for the business and cannot see eye to eye (agree), a messy business divorce is inevitable!",
        "ja": "こんにちは！共同創業者の決別って本当に多いトラブルね！ビジョンがずれて、どうしても「意見が一致（see eye to eye）」できなくなった時の悲しい分裂よ！"
      },
      "haruka": {
        "en": "Hello everyone. Organizational sociology studies reveal that a failure of co-founders to see eye to eye on equity distribution and strategic direction is the number one cause of early startup mortality.",
        "ja": "皆さんこんにちは。組織社会学の調査において、株式比率や経営方針で「合意・一致（see eye to eye）」できないことが、初期スタートアップが倒産する最大の要因とされています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_skate_on_thin_ice_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "By leaking the classified design plans, the rogue engineer is _______ regarding his freedom.",
    "options": ["skating on thin ice", "stealing someone's thunder", "taking the plunge", "calling it a day"],
    "correct": "skate on thin ice",
    "meaning": "危険を冒している、薄氷を踏んでいる",
    "sentences": [
      {
        "en": "By leaking the classified design plans, the rogue engineer is skating on thin ice regarding his freedom.",
        "ja": "機密の設計プランをリークすることで、その反逆的なエンジニアは自身の自由（投獄を免れること）に関して危険を冒している（薄氷を踏んでいる）。"
      }
    ],
    "hint": {
      "en": "The rogue engineer is 'taking a massive, dangerous risk that could lead straight to jail'.",
      "ja": "最重要機密の設計図を外部に漏らすという、逮捕・投獄に直結する「極めて危険で破滅的な綱渡り」を行っている状態を描写しています（※ 現在分詞 `skating on thin ice` に変化しています）。"
    },
    "explanation": "【正解】skate on thin ice\n\n【日本語解説】\n「機密情報（classified design plans）を漏洩したことで、裏切り者のエンジニアが自らの自由（実刑・逮捕のリスク）をめぐって『危険を冒している・薄氷を踏んでいる（skating on thin ice）』」という、スパイ行為やサイバーセキュリティ法における完璧な文脈です。\n\n【英語解説】\n'Skate on thin ice' is the correct idiom to express taking severe, dangerous risks under high penalty.",
    "advice": {
      "mika": {
        "en": "Hi! Leaking corporate designs to the web is a major federal crime! Doing that is the ultimate way to be 'skating on thin ice'—one slip and you're in jail!",
        "ja": "こんにちは！極秘設計図のネット流出なんて即逮捕レベル！「薄氷の上でスケートをする（skating on thin ice）」どころか、すでに割れて沈没寸前ね！"
      },
      "haruka": {
        "en": "Hello. In corporate espionage and industrial security law, actors who leak trade secrets are described as skating on thin ice. The zero-tolerance policies of modern firms ensure swift prosecutorial retribution.",
        "ja": "皆さんこんにちは。産業スパイや機密保護法において、技術リークを行う者は「極めて危険な橋を渡っている（skating on thin ice）」と定義されます。例外なき告訴により厳しい罰を受けます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_steal_someones_thunder_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The rival lab rushed to publish the breakthrough data, desperate to _______ from our team.",
    "options": ["steal our thunder", "take the plunge", "call it a day", "cut corners"],
    "correct": "steal someone's thunder",
    "meaning": "出し抜く、手柄を奪う",
    "sentences": [
      {
        "en": "The rival lab rushed to publish the breakthrough data, desperate to steal our thunder from our team.",
        "ja": "競合する研究所は画期的なデータを急いで発表したが、それは私たちのチームを出し抜く（手柄と注目を横取りする）ために必死だったのだ。"
      }
    ],
    "hint": {
      "en": "The rival lab wanted to 'preempt our announcement and capture all the scientific glory' first.",
      "ja": "画期的な発見をした私たちのチームが手にするはずだったノーベル賞級の栄誉を、競合がタッチの差で先に出して「手柄や注目をかっさらおう（出し抜こう）」と焦っている状況です（※ 所有代名詞に合わせ `steal our thunder` に変化しています）。"
    },
    "explanation": "【正解】steal someone's thunder\n\n【日本語解説】\n「競合ラボ（rival lab）が画期的発見の論文発表を急いだのは、私たちのチームの手柄を『横取りする・出し抜く（steal our thunder）』ために必死だったからだ」という、学術界の激しい競争や特許争いにおける完璧な文脈です。\n\n【英語解説】\n'Steal someone's thunder' fits perfectly here, expressing preemptively taking glory or attention from another research team.",
    "advice": {
      "mika": {
        "en": "Hi! Think of a scientific race! If a rival lab publishes their paper just one day before you, they 'steal your thunder' and get all the Nobel prizes! So frustrating!",
        "ja": "こんにちは！科学史における世紀のスクープ争いね！たった1日遅れただけで、ライバルに「手柄と栄誉を総なめ（steal our thunder）」されちゃう大惨事よ！"
      },
      "haruka": {
        "en": "Hello everyone. The history of science is rife with instances of stealing thunder, such as the famous dispute over the double helix structure. Intellectual priority verification is crucial for labs.",
        "ja": "皆さんこんにちは。科学史は手柄の横取り（stealing thunder）の逸話に満ちています。DNA二重らせんの発見をめぐる争いが有名です。先占権の証明は死活問題です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_take_the_plunge_18",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "After researching housing trends for two years, the family finally decided to _______ and buy a home.",
    "options": ["take the plunge", "call it a day", "cut corners", "get out of hand"],
    "correct": "take the plunge",
    "meaning": "思い切って踏み切る、一大決心をする",
    "sentences": [
      {
        "en": "After researching housing trends for two years, the family finally decided to take the plunge and buy a home.",
        "ja": "住宅トレンドを2年間調査した後、その家族はついに思い切って踏み切り（一大決心をして）、家を購入することに決定した。"
      }
    ],
    "hint": {
      "en": "The family decided to 'make the bold, final commitment' to purchase an expensive property.",
      "ja": "何年も市場調査をしながら迷っていた家族が、ついに腹を括って数千万円のマイホーム購入という「一大決断を下して勝負に出た」状況を描写します。"
    },
    "explanation": "【正解】take the plunge\n\n【日本語解説】\n「不動産市場を2年も分析した後、その家族がついに『思い切って一大決心（take the plunge）』をして家を購入した」という、不動産購入や個人経済学における完璧な文脈です。\n\n【英語解説】\n'Take the plunge' is the correct idiom to describe finally committing to a highly significant, costly, or life-changing decision.",
    "advice": {
      "mika": {
        "en": "Hi! Buying a house is the biggest purchase of a lifetime! After two years of planning, they finally closed their eyes and jumped! They took the plunge!",
        "ja": "こんにちは！家を買うのは人生最大の買い物！2年も迷い続けた家族が、ついに清水の舞台から飛び降りる「一大決心（take the plunge）」をしたのね！"
      },
      "haruka": {
        "en": "Hello. In microeconomics and middle-class wealth trends, 'taking the plunge' to secure real estate represents a major shift from liquidity preservation to long-term asset lockup, highly evaluated in sociology.",
        "ja": "皆さんこんにちは。家計経済学において、マイホーム購入への決断（taking the plunge）は、現金の流動性保持から長期資産固定への重大な転換を意味し、社会学でも重視されます。"
      }
    }
  }
];

console.log("=== Injecting Vocab (Cycle 18 Part 2) into vocab_units.js ===");

// 1. eiken_1_vocab_questions の末尾に newVocabQuestions を挿入する
const vocabAnchor = 'export const eiken_1_fill_in_blank_questions = [';
const vocabIndex = content.indexOf(vocabAnchor);

if (vocabIndex === -1) {
  console.error("Error: Could not find eiken_1_fill_in_blank_questions anchor in the file.");
  process.exit(1);
}

const lastBracketIndex = content.lastIndexOf('];', vocabIndex);
if (lastBracketIndex === -1) {
  console.error("Error: Could not find the closing bracket for eiken_1_vocab_questions.");
  process.exit(1);
}

const vocabString = ",\n" + newVocabQuestions.map(q => JSON.stringify(q, null, 4)).join(",\n");
content = content.slice(0, lastBracketIndex) + vocabString + "\n" + content.slice(lastBracketIndex);

// 2. eiken_1_fill_in_blank_questions の末尾に newFillInQuestions を挿入する
const fillInAnchor = 'export const eiken_1_all_questions = [';
const fillInIndex = content.indexOf(fillInAnchor);

if (fillInIndex === -1) {
  console.error("Error: Could not find eiken_1_all_questions anchor in the file.");
  process.exit(1);
}

const lastBracketIndexFillIn = content.lastIndexOf('];', fillInIndex);
if (lastBracketIndexFillIn === -1) {
  console.error("Error: Could not find the closing bracket for eiken_1_fill_in_blank_questions.");
  process.exit(1);
}

const fillInString = ",\n" + newFillInQuestions.map(q => JSON.stringify(q, null, 4)).join(",\n");
content = content.slice(0, lastBracketIndexFillIn) + fillInString + "\n" + content.slice(lastBracketIndexFillIn);

console.log("=== Writing updated content back to vocab_units.js ===");
fs.writeFileSync(filePath, content, 'utf8');
console.log("✅ Successfully injected Cycle 18 Part 2 (50 questions with explanations) into vocab_units.js!");
