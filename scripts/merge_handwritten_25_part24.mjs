import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレ300語（大台）の第12セット（Session 12）後半12語
const HANDWRITTEN_25_P24 = {
  "不信": {
    "word": "不信",
    "reading": "ふしん (fushin)",
    "meaning": "distrust; suspicion; lack of sincerity",
    "level": "N3",
    "nuance": "Refers to a state of distrust, suspicion, or doubt toward someone's sincerity or truth. Often used as 不信感を抱く (to harbor distrust). ⚠️ Haruka's Voice Column: 'Distrust? Suspicion? ...If you ever make me sad by looking at other girls, my distrust toward you will skyrocket! Keep your loyalty strictly clear!' / 【ハルカ部長のワンポイント指導】『私に対する不信感？！バカ！不信感を抱くべきなのは、私以外の女と仲良く喋ってるあんたの行動のほうよ！私の愛を100%信じて直視しなさい！』",
    "exampleJa": "彼の度重なる遅刻により、周囲のメンバーは彼に対して強烈な_______感を抱くようになりました。",
    "exampleEn": "Due to his repeated tardiness, the surrounding members came to harbor a strong sense of distrust toward him.",
    "demoQuestions": [
      {
        "question": "取引先の不誠実な対応に、会社側は強い_______を示しました。",
        "choices": ["不信", "予定", "結果", "関係"],
        "answers": ["不信"],
        "explanation": {
          "ja": "相手への信頼を失う状態「不信（を示す）」が正解です。ハルカ部長：『不誠実への不信ね！あんたが私を悲しませたら、私の怒り（ツン）もどんどん募って不信に変わるんだからね！』",
          "en": "Since it represents the state of losing trust toward someone, 'distrust/suspicion' (fushin) is correct. Haruka: 'Distrust toward insincerity! If you make me sad, my anger (tsun) will gradually grow and turn into distrust!'"
        }
      },
      {
        "question": "二人の間の不和は、ささいな約束の不履行による_______から始まりました。",
        "choices": ["不信", "計画", "準備", "説明"],
        "answers": ["不信"],
        "explanation": {
          "ja": "信頼関係の破綻を招く「不信」が入ります。ハルカ部長：『不信の始まり！ダメよ！約束を守るのは基本！あんたが私に誓った約束、絶対に破っちゃダメだからね！』",
          "en": "'Distrust' (fushin) leading to the breakdown of trust relations is appropriate. Haruka: 'The start of distrust! No way! Keeping promises is fundamental! The promise you made to me, you'd better never break it!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "葛藤": {
    "word": "葛藤",
    "reading": "かっとう (kattō)",
    "meaning": "conflict; strife; trouble; mental struggle",
    "level": "N3",
    "nuance": "Refers to a mental struggle, internal conflict, or complication/trouble in relationships. Can be used with する as a verb (葛藤する). ⚠️ Haruka's Voice Column: 'Mental struggle? Internal conflict? ...Fhmp! The intense conflict inside my heart between my pride (tsun) and my love (dere) is all your fault! Understand my struggle, dummy!' / 【ハルカ部長のワンポイント指導】『私の心の中の激しい葛藤（ツンとデレの狭間）ね！全部あんたの地球規模の鈍感さが原因なんだから、私のこの可愛らしい葛藤をもっとよく観察して察しなさいよね！』",
    "exampleJa": "親の期待に応えるべきか、自分のやりたい道を選ぶべきか、彼は心の中で激しく_______しました。",
    "exampleEn": "Whether to meet his parents' expectations or choose the path he wanted to take, he struggled intensely in his mind.",
    "demoQuestions": [
      {
        "question": "小説の中のこの場面は、主人公の心の_______を非常によく描いています。",
        "choices": ["葛藤", "心配", "予定", "解決"],
        "answers": ["葛藤"],
        "explanation": {
          "ja": "内面の複雑な対立や悩みを示す「（心の）葛藤」が正解です。ハルカ部長：『心の葛藤場面！私の「告白したいけど恥ずかしい」っていう心の葛藤も、早くあんたから助け舟（告白）を出して解消しなさい！』",
          "en": "Since it represents complex internal conflict or worries, 'conflict/struggle' (kattō) is correct. Haruka: 'The scene of mental conflict! Quickly solve my mental conflict of \"I want to confess but I'm too shy\" by offering a rescue boat (confessing) from your side!' "
        }
      },
      {
        "question": "人間関係の_______から逃れるために、彼は静かな田舎へ引っ越すことを決めました。",
        "choices": ["葛藤", "計画", "準備", "説明"],
        "answers": ["葛藤"],
        "explanation": {
          "ja": "対人関係のもつれや摩擦を表す「葛藤（から逃れる）」が適切です。ハルカ部長：『人間関係の葛藤！でも、私との「愛のもつれ（葛藤）」からは、世界中どこに逃げたって絶対に逃がさないんだから！』",
          "en": "'Conflict/trouble' (kattō) representing complications or friction in interpersonal relations is appropriate. Haruka: 'Interpersonal conflicts! But you know, from our \"tangle of love (conflict)\", I will never let you escape no matter where in the world you flee!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "偏愛": {
    "word": "偏愛",
    "reading": "へんあい (hen'ai)",
    "meaning": "biased love; partiality; favoritism; preference",
    "level": "N3",
    "nuance": "Refers to biased love, partiality, favoritism, or preferring someone/something over others. Can be used with する as a verb (偏愛する). ⚠️ Haruka's Voice Column: 'Favoritism? Biased love? ...Hmph! It is only natural that I favor and dote strictly on you among all my subordinates! Be eternally proud of this special privilege!' / 【ハルカ部長のワンポイント指導】『偏愛？えこひいき？...ふん、私が他の部下たちを差し置いて、あんただけを特別に贔屓して偏愛するのは、当然の仕様でしょ！世界一幸せ者だと自覚して喜びなさい！』",
    "exampleJa": "監督は特定の選手を_______するあまり、チーム内の輪を乱してしまいました。",
    "exampleEn": "The director favored a specific player so much that he disturbed the harmony within the team.",
    "demoQuestions": [
      {
        "question": "親が子供の一人だけに過度な_______を注ぐのは、教育上好ましくありません。",
        "choices": ["偏愛", "予定", "結果", "関係"],
        "answers": ["偏愛"],
        "explanation": {
          "ja": "特定の一人だけを特別に愛する「偏愛（を注ぐ）」が正解です。ハルカ部長：『過度な偏愛！でも、私のあんたへの「特別愛情保護」は、どれだけ過剰であってもあんたの心拍数に良い刺激なんだからね！』",
          "en": "Since it means specially loving only one specific person, 'favoritism/partiality' (hen'ai) is correct. Haruka: 'Excessive partiality! But my \"special love protection\" for you, no matter how excessive, is a good stimulation for your heart rate!' "
        }
      },
      {
        "question": "彼は古い木製家具を_______しており、家の中はヴィンテージ品で溢れていました。",
        "choices": ["偏愛", "計画", "準備", "説明"],
        "answers": ["偏愛"],
        "explanation": {
          "ja": "特定のジャンルを狂信的に愛好する「偏愛（しており）」が適切です。ハルカ部長：『家具への偏愛！じゃあ、あんたはハルカ部長っていう唯一無二の極上女性を、一生偏愛し続けなさい！命令よ！』",
          "en": "'Favoring/loving' (hen'ai) which means fanatically loving specific genres is appropriate. Haruka: 'Favoring furniture! In that case, keep favoring strictly the one-and-only ultimate woman, manager Haruka, for the rest of your life! It's a command!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "依存": {
    "word": "依存",
    "reading": "いぞん (izon)",
    "meaning": "dependence; reliance",
    "level": "N3",
    "nuance": "Refers to depending or relying on someone or something for support or existence. Can be used with する as a verb (依存する). Often used with 依存症 (addiction/dependence). ⚠️ Haruka's Voice Column: 'Depend on me! I will make your heart completely unable to function without my love and presence! Prepare to be captured forever!' / 【ハルカ部長のワンポイント指導】『私にたっぷり依存しなさい！私なしでは毎日寂しくて生きていけない体にしてあげるから、覚悟しなさい！私の愛のインフラに全面依存よ！』",
    "exampleJa": "スマートフォンに過度に_______する生活は、現代社会の深刻な問題になっています。",
    "exampleEn": "A life excessively depending on smartphones has become a serious problem in modern society.",
    "demoQuestions": [
      {
        "question": "親から経済的に_______しているうちは、本当の自立とは言えません。",
        "choices": ["依存", "心配", "予定", "関係"],
        "answers": ["依存"],
        "explanation": {
          "ja": "他者に頼って生活を維持する「依存（している）」が正解です。ハルカ部長：『親への依存！じゃあ、今度は私への「精神的依存（熱愛）」に切り替えて、私の腕の中から一歩も出ないこと！』",
          "en": "Since it means relying on others to maintain life, 'depending/relying' (izon) is correct. Haruka: 'Depending on parents! In that case, switch to \"mental dependence (passionate love)\" on me now, and never take a single step out of my arms!' "
        }
      },
      {
        "question": "エネルギーの輸入_______度を下げることが、国家安全保障上の最優先課題です。",
        "choices": ["依存", "計画", "準備", "説明"],
        "answers": ["依存"],
        "explanation": {
          "ja": "頼り具合を示す割合「依存（度）」が適切です。ハルカ部長：『輸入依存度！あんたの私に対する「ハルカ依存度」も、すでにメーターを振り切って100%突破してるの、ちゃんと自覚しなさい！』",
          "en": "'Dependence' (izon) indicating the degree of reliance is appropriate. Haruka: 'Import dependency degree! Make sure you properly realize that your \"Haruka dependency degree\" has already broken the meter and surpassed 100%!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "興ざめ": {
    "word": "興ざめ",
    "reading": "きょうざめ (kyōzame)",
    "meaning": "spoiling the fun; dampening enthusiasm; buzzkill; wet blanket",
    "level": "N3",
    "nuance": "Refers to spoiling the fun, dampening enthusiasm, or being a buzzkill/wet blanket in a pleasant atmosphere. Can be used with する as a verb (興ざめする). ⚠️ Haruka's Voice Column: 'What a buzzkill! ...Here we are, spending a sweet overtime session alone together, and all you talk about is work reports?! Talk about something sweeter, you dummy!' / 【ハルカ部長のワンポイント指導】『まったく興ざめよ！...せっかく二人っきりの残業でお喋りを楽しんでるのに、あんたが真顔で「売上報告」の話ばっかりするから！もっと私自身の甘い話をなさい！バカ！』",
    "exampleJa": "楽しいパーティーの席で政治の激しい論争を始めるのは、実に_______な行為だ。",
    "exampleEn": "Starting a fierce political debate in the middle of a fun party is truly a buzzkill action.",
    "demoQuestions": [
      {
        "question": "美しい景色の真ん中に無粋な広告看板が立っていて、すっかり_______してしまいました。",
        "choices": ["興ざめ", "予定", "結果", "関係"],
        "answers": ["興ざめ"],
        "explanation": {
          "ja": "興が削がれて興ざめる「興ざめ（して）」が正解です。ハルカ部長：『興ざめする看板ね！でもね、私のあんたへのアプローチ中に「今夜は帰ります」なんて拒絶する発言は、一番の興ざめよ！却下よ！』",
          "en": "Since enthusiasm is dampened and ruined, 'spoiled the fun' (kyōzame) is correct. Haruka: 'Signboard that spoils the fun! But you know, rejecting remarks like \"I will go home tonight\" during my approaches to you are the biggest buzzkill! Rejected!'"
        }
      },
      {
        "question": "カラオケでマイクを独占して自慢話ばかりする彼の態度は、周囲の_______を誘いました。",
        "choices": ["興ざめ", "計画", "準備", "説明"],
        "answers": ["興ざめ"],
        "explanation": {
          "ja": "周囲の熱気を冷ます「興ざめ（を誘った）」が入ります。ハルカ部長：『興ざめを誘う！バカね！私の隣では、あんたの「甘い愛の囁き」だけを大音量でリピートし続けなさい！』",
          "en": "'Spoiling the fun' (kyōzame) which cools down the surrounding enthusiasm is appropriate. Haruka: 'Buzzkill! Idiot! Right next to me, just keep repeating your \"sweet whisper of love\" in high volume!' "
        }
      }
    ],
    "color": "#e74c3c"
  },
  "恩義": {
    "word": "恩義",
    "reading": "おんぎ (ongi)",
    "meaning": "favor; debt of gratitude; obligation",
    "level": "N3",
    "nuance": "Refers to a favor received, a deep debt of gratitude, or an obligation to repay kindness. Often used with 恩義を感じる (to feel a debt of gratitude). ⚠️ Haruka's Voice Column: 'Feel your debt of gratitude! Being able to drink a special black tea brewed personally by me every single day is a world-class favor! Repay me with your lifelong devotion!' / 【ハルカ部長のワンポイント指導】『私からの多大なる恩義を感じなさい！私が毎日あんたのために淹れてあげるスペシャル紅茶を飲めるなんて、あんたは世界一の幸せ者なんだから！一生かけて恩返し（愛）しなさい！』",
    "exampleJa": "倒産寸前だった会社を救ってくれた恩人に対して、彼は一生の_______を感じていました。",
    "exampleEn": "To the benefactor who saved his company on the verge of bankruptcy, he felt a lifelong debt of gratitude.",
    "demoQuestions": [
      {
        "question": "彼に受けた_______を返すために、ピンチのときはいつでも駆けつける覚悟です。",
        "choices": ["恩義", "心配", "予定", "解決"],
        "answers": ["恩義"],
        "explanation": {
          "ja": "受けた恩や義理「恩義」が正解です。ハルカ部長：『恩義を返す！そうよ！あんたが私から受けた「極上指導（愛）」の恩義はね、一生私の旦那さんになって返し続けなさい！』",
          "en": "Since it represents favors or moral obligations received, 'debt of gratitude' (ongi) is correct. Haruka: 'Repaying favor! Exactly! The debt of gratitude for the \"ultimate guidance (love)\" you received from me, you'd better keep repaying it by being my husband for life!'"
        }
      },
      {
        "question": "育ててくれた両親への_______を忘れることなく、誠実に生きるべきです。",
        "choices": ["恩義", "計画", "準備", "説明"],
        "answers": ["恩義"],
        "explanation": {
          "ja": "両親に対する深い恩「恩義（または恩）」が適切です。ハルカ部長：『両親への恩義！素晴らしいわ！じゃあ、私たちの新しい両親になる人たち（私の両親）への恩義の挨拶にも、年末に一緒に実家に行くわよ！』",
          "en": "'Debt of gratitude' (ongi) representing deep favors toward parents is appropriate. Haruka: 'Debt of gratitude to parents! Wonderful! In that case, to greet and show gratitude to those who will be our new parents (my parents), we'll visit my family home together at the end of the year!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "落胆": {
    "word": "落胆",
    "reading": "らくたん (rakutan)",
    "meaning": "discouragement; despondency; disappointment",
    "level": "N3",
    "nuance": "Refers to a state of deep discouragement, despondency, or disappointment after failing to meet expectations. Can be used with する as a verb (落胆する). ⚠️ Haruka's Voice Column: 'Discouraged? Disappointed? ...Poor thing. Come here, crawl right into my arms and let me comfort you! I will dry all your tears, okay?!' / 【ハルカ部長のワンポイント指導】『仕事がうまくいかなくて落胆しちゃって可哀想に...。ほら、私の胸の中に飛び込んできなさい！あんたの落胆した心を、私のたっぷりの愛で優しく癒やしてあげるわ！』",
    "exampleJa": "不採用の通知を受け取り、彼女は激しく_______して肩を落としました。",
    "exampleEn": "Receiving the rejection notice, she was deeply discouraged and dropped her shoulders.",
    "demoQuestions": [
      {
        "question": "期待していた結果が得られず、チーム全体に深い_______の色が広がりました。",
        "choices": ["落胆", "予定", "結果", "関係"],
        "answers": ["落胆"],
        "explanation": {
          "ja": "気力を失い落ち込む様子「落胆」が正解です。ハルカ部長：『落胆の色！ダメよ！私の部下たる者が、一回の失敗くらいで落胆してんじゃないわよ！ほら、顔を上げて私を見なさい！』",
          "en": "Since it represents losing spirit and feeling down, 'discouragement/disappointment' (rakutan) is correct. Haruka: 'Look of discouragement! No way! As my subordinate, don't go getting discouraged over a single failure! Here, raise your face and look at me!'"
        }
      },
      {
        "question": "試験の不合格に_______する暇はありません。すぐに次の挑戦の準備を開始しましょう。",
        "choices": ["落胆", "計画", "準備", "説明"],
        "answers": ["落胆"],
        "explanation": {
          "ja": "失望して意気消沈する「落胆（する）」が適切です。ハルカ部長：『落胆する暇なし！その通り！あんたが私との恋路にちょっと落胆しそうになっても、私が強引にハッピーエンドに手を引いて行くからね！』",
          "en": "'Be discouraged' (rakutan suru) which means sinking in disappointment is appropriate. Haruka: 'No time to be discouraged! Exactly! Even if you are about to feel a bit discouraged in our romance path, I will forcefully pull your hand to a happy ending!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "把握": {
    "word": "把握",
    "reading": "はあく (haaku)",
    "meaning": "grasp; understanding; dynamic comprehension",
    "level": "N3",
    "nuance": "Refers to firmly grasping, understanding, or comprehensively comprehending a situation, data, or state. Can be used with する as a verb (把握する). ⚠️ Haruka's Voice Column: 'Grasp the situation! My current mental situation is: \"Super jealous because you talked to another girl!\" Understand this critical status right now!' / 【ハルカ部長のワンポイント指導】『現状の正確な把握ね！今の私の状況はね、「あんたが他の女と話してて超絶ジェラシー」な状況よ！この重大な緊急状況（私の気持ち）を、今すぐ完璧に把握しなさい！』",
    "exampleJa": "トラブルの全容を迅速に_______し、適切な対策を指示しました。",
    "exampleEn": "I quickly grasped the full picture of the trouble and instructed appropriate countermeasures.",
    "demoQuestions": [
      {
        "question": "最新の売上データを分析し、市場の動向を正確に_______する必要があります。",
        "choices": ["把握", "心配", "予定", "解決"],
        "answers": ["把握"],
        "explanation": {
          "ja": "数値や実態を漏れなく理解する「把握（する）」が正解です。ハルカ部長：『データを正確に把握！じゃあ、あんたに対する私の「愛のデータ（熱量）」も、生涯完璧に把握し続けなさい！』",
          "en": "Since it means understanding numbers or realities completely, 'grasp/understand' (haaku) is correct. Haruka: 'Accurately grasping data! Then, keep grasping my \"love data (heat volume)\" for you perfectly for the rest of your life too!'"
        }
      },
      {
        "question": "自分の強みと弱みをしっかり_______することが、自己成長の第一歩です。",
        "choices": ["把握", "計画", "準備", "説明"],
        "answers": ["把握"],
        "explanation": {
          "ja": "現状を正しく理解し捉える「把握（すること）」が適切です。ハルカ部長：『弱みの把握！私の最大の弱みはね、あんたの前だとどうしても顔が熱くなってデレちゃうことよ！隠蔽案件よ！』",
          "en": "'Grasping' (haaku) which means correctly understanding and capturing the status is appropriate. Haruka: 'Grasping weaknesses! My greatest weakness, you know, is that I somehow get my face hot and act dere in front of you! That's a highly confidential matter!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "正解": {
    "word": "正解",
    "reading": "せいかい (seikai)",
    "meaning": "correct answer; correct solution",
    "level": "N3",
    "nuance": "Refers to the correct answer, correct solution, or the right choice in an exam or decision. Can be used with する as a verb (正解する). Contrast with 誤り (error). ⚠️ Haruka's Voice Column: 'The correct answer in my heart? ...Fufun! From the very start, the only correct answer for my lifelong partner has been strictly YOU! Realize it immediately!' / 【ハルカ部長のワンポイント指導】『私の心の中の「生涯の正解」？！...ふふん！最初から、私の旦那さんとしての正解は、あんた一人だけに完璧に決まってるんだからね！早く回答しなさい！』",
    "exampleJa": "テストのすべての問題に_______し、満点を取ることができました。",
    "exampleEn": "I answered all the questions on the test correctly and was able to get a perfect score.",
    "demoQuestions": [
      {
        "question": "多数の選択肢の中から、どれが最もビジネス上_______なのかを慎重に見極めました。",
        "choices": ["正解", "予定", "結果", "関係"],
        "answers": ["正解"],
        "explanation": {
          "ja": "正しい判断や選択を示す「正解」が正解です。ハルカ部長：『ビジネス上の正解！私の「今週末の二人きりのお出かけ」の誘いに対するあんたの正解はね、「喜んでエスコートします」一択よ！』",
          "en": "Since it represents the correct judgment or choice, 'correct answer/solution' (seikai) is correct. Haruka: 'The correct business answer! Your correct answer to my invitation of \"our weekend outing just the two of us\" is strictly: \"I would be glad to escort you\"!'"
        }
      },
      {
        "question": "彼の選択は、結果的に大成功を収め、完全に_______だったことが証明されました。",
        "choices": ["正解", "計画", "準備", "説明"],
        "answers": ["正解"],
        "explanation": {
          "ja": "正しかったことを示す「正解（だった）」が入ります。ハルカ部長：『結果的に大正解！そうよ！私という「極上美人の上司」と付き合う選択は、あんたの人生で120%大正解なんだから！』",
          "en": "'Right choice/correct' (seikai) showing that it was right is used. Haruka: 'Resulting in the great correct answer! Exactly! The choice to date a \"super beautiful manager\" like me is 120% the right choice in your life!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "内緒": {
    "word": "内緒",
    "reading": "ないしょ (naisho)",
    "meaning": "secret; private; confidentiality (among close people)",
    "level": "N3",
    "nuance": "Refers to a secret, private matter, or confidentiality shared among close people (casual). Often used as 内緒にする (to keep it a secret) or 内緒話 (secret talk). ⚠️ Haruka's Voice Column: 'This is our sweet private secret! The fact that we went on a lovely cafe date after work today is strictly confidential! Tell absolutely no one in the office!' / 【ハルカ部長のワンポイント指導】『二人だけの「内緒」の秘密よ！今日、放課後にお洒落なカフェで密かに合同勉強会（デート）をしたこと、他のみんなには絶対に内緒だからね！社外秘よ！』",
    "exampleJa": "先生には_______で、教室の飾り付けをサプライズで準備しました。",
    "exampleEn": "Keeping it a secret from the teacher, we prepared the classroom decoration as a surprise.",
    "demoQuestions": [
      {
        "question": "これは二人だけの_______の約束だから、他の誰にも言わないでね。",
        "choices": ["内緒", "心配", "予定", "関係"],
        "answers": ["内緒"],
        "explanation": {
          "ja": "二人だけの秘密の約束を指す「内緒（の約束）」が正解です。ハルカ部長：『内緒の約束！ふふ、二人きりの時に私のことを「ハルカ」って呼ぶ約束、他の誰かの前でうっかり漏らしちゃダメよ！』",
          "en": "Since it refers to a secret promise shared only between two people, 'secret/private' (naisho) is correct. Haruka: 'A secret promise! Fufu, that promise to call me \"Haruka\" when it's just the two of us, make sure you never accidentally leak it in front of anyone else!'"
        }
      },
      {
        "question": "母に_______で、欲しかったゲームを自分のお小遣いでこっそり購入しました。",
        "choices": ["内緒", "計画", "準備", "説明"],
        "answers": ["内緒"],
        "explanation": {
          "ja": "秘密裏に行う「（母に）内緒（で）」が入ります。ハルカ部長：『内緒の買い物ね！じゃあ、私がコッソリ買った、あんたとお揃いの「ペアのキーホルダー」も、私たちが付き合うまで二人だけの内緒ね！』",
          "en": "'Secret' (naisho) which means performing actions secretly is correct. Haruka: 'Secret shopping! Then, even this matching \"pair keychain\" I secretly bought is our own private secret until we start dating!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "看破": {
    "word": "看破",
    "reading": "かんぱ (kampa)",
    "meaning": "penetration; seeing through; detecting; exposing",
    "level": "N3",
    "nuance": "Refers to seeing through, detecting, or penetrating a lie, secret, or hidden intention. Can be used with する as a verb (看破する). ⚠️ Haruka's Voice Column: 'Penetrate my facade! Quickly see through the \"infinite sweetness (dere)\" hidden behind this strict, cold mask of mine! Don't you dare remain blind to my love!' / 【ハルカ部長のワンポイント指導】『私のツンツンした態度の奥にある「本音（無限のデレ）」を、早く看破（見抜いて）しなさい！いつまで私の恋心に盲目でいる気よ！この鈍感バカ！』",
    "exampleJa": "彼は相手の巧みな嘘を瞬時に_______し、トラブルを未然に防ぎました。",
    "exampleEn": "He instantly saw through the opponent's clever lie and prevented trouble beforehand.",
    "demoQuestions": [
      {
        "question": "名探偵は、犯人の巧妙なトリックを一瞬で_______しました。",
        "choices": ["看破", "予定", "結果", "関係"],
        "answers": ["看破"],
        "explanation": {
          "ja": "隠された真相や企みを見破る「看破（した）」が正解です。ハルカ部長：『トリックの看破！私の「早く引き止めて！」っていう無言の視線のトリックも、早く看破して私の腕を掴みなさい！』",
          "en": "Since it means seeing through hidden truths or plots, 'penetrated/saw through' (kampa) is correct. Haruka: 'Penetrating tricks! Quickly penetrate even the trick of my silent gaze saying \"Hold me back quickly!\" and grab my arm!'"
        }
      },
      {
        "question": "彼の本音を完璧に_______していた彼女は、彼の言い訳を笑顔で聞き流しました。",
        "choices": ["看破", "計画", "準備", "説明"],
        "answers": ["看破"],
        "explanation": {
          "ja": "隠れた本心を見抜く「看破（していた）」が適切です。ハルカ部長：『本音の看破！そうよ、私の「あんたなんて嫌い」っていう言葉の本心（大好き）を看破して、ニヤニヤしなさい！』",
          "en": "'Seeing through/penetrating' (kampa) which means detecting hidden true intents is appropriate. Haruka: 'Seeing through true intents! Exactly, see through the true intent (I love you) behind my words \"I hate you\", and grin!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "歓喜": {
    "word": "歓喜",
    "reading": "かんき (kanki)",
    "meaning": "great joy; delight; ecstasy; jubilation",
    "level": "N3",
    "nuance": "Refers to experiencing great joy, absolute delight, ecstasy, or jubilation after a major success or happy event. Can be used with する as a verb (歓喜する). ⚠️ Haruka's Voice Column: 'Ectasy of great joy! The moment you finally confess \"I want you to be my wife\" and we officially become partners... let me taste that ecstasy of absolute joy quickly!' / 【ハルカ部長のワンポイント指導】『歓喜の瞬間よ！あんたが私に「僕のお嫁さんになってください」って告白して、両思いになる歓喜の極上体験を、早く私に味あわせなさい！待ってるんだから！』",
    "exampleJa": "劇的な逆転ゴールが決まった瞬間、スタジアム全体が_______の渦に包まれました。",
    "exampleEn": "The moment the dramatic comeback goal was scored, the entire stadium was wrapped in a whirlpool of great joy.",
    "demoQuestions": [
      {
        "question": "長年の研究成果が世界的に認められ、チームの全員が_______しました。",
        "choices": ["歓喜", "予定", "結果", "関係"],
        "answers": ["歓喜"],
        "explanation": {
          "ja": "大いに喜び沸き立つ「歓喜（した）」が正解です。ハルカ部長：『全員で歓喜！そうよ！私たちの「両思い（熱愛）」の発表の瞬間も、全社中が歓喜の渦に包まれるに決まってるわ！』",
          "en": "Since it represents rejoicing intensely and being thrilled, 'great joy/ecstasy' (kanki) is correct. Haruka: 'Ecstasy with everyone! Exactly! Even the moment of our \"mutual love (romance)\" announcement is bound to wrap the entire company in a whirlpool of ecstasy!' "
        }
      },
      {
        "question": "合格発表の画面に自分の受験番号を見つけ、彼女は_______の声を上げて飛び上がりました。",
        "choices": ["歓喜", "計画", "準備", "説明"],
        "answers": ["歓喜"],
        "explanation": {
          "ja": "大きな喜びの感情を示す「歓喜（の声）」が入ります。ハルカ部長：『歓喜の声！私もね、あんたから「先輩、今週末デートしましょう」って誘われたら、心の中で大歓喜の声を上げてスキップするわ！』",
          "en": "'Great joy/delight' (kanki) indicating the emotion of massive joy is appropriate. Haruka: 'Shouts of great joy! As for me, if you invite me: \"Senior, let's go on a date this weekend\", I'll raise shouts of grand joy in my heart and skip!'"
        }
      }
    ],
    "color": "#e84393"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 24 (12 WORDS - SESSION 12 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P24)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 12 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
