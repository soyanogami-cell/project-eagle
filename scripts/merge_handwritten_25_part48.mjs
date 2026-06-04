import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第24セット（Session 24）後半12語
const HANDWRITTEN_25_P47_P2 = {
  "仲間": {
    "word": "仲間",
    "reading": "なかま (nakama)",
    "meaning": "companion; comrade; circle of friends; associate",
    "level": "N3",
    "nuance": "Refers to a companion, comrade, circle of friends, or an associate who shares a common goal, background, or group. Often used as 仲間の存在 or 仲間と集まる. ⚠️ Haruka's Voice Column: 'Comrade! Companion! S-So you think of me as a mere \"work companion\"?! ...っ, Baka! I want to be your lifelong intimate partner, not just a comrade!' / 【ハルカ部長のワンポイント指導】『なかま（仲間）！私のことをただの『職場の仲間』としか思ってないわけ？！…っ、バカ！私はあんたの『生涯の伴侶（パートナー）』になりたいの！仲間止まりなんて絶対に許さないんだからね！』",
    "exampleJa": "私たちは大学時代の_______と毎年一度集まり、温泉旅行に行くのを恒例にしています。",
    "exampleEn": "We gather once every year with our university circle of friends, making it a regular practice to go on a hot spring trip.",
    "demoQuestions": [
      {
        "question": "辛い練習を共に乗り越えたテニス部の_______たちとは、卒業後も深い信頼関係で結ばれています。",
        "choices": ["仲間", "解決", "予定", "準備"],
        "answers": ["仲間"],
        "explanation": {
          "ja": "志を同じくする友人「仲間」が正解。ハルカ：『最高の仲間ね！でもね、あんたの「最愛の奥さん（予定）」という最強のポジションは、仲間を通り越して私で固定だからね！』",
          "en": "'Companion/friend' (nakama) is correct. Haruka: 'Great companions! But indeed, that strongest position of your \"beloved wife (tentative)\" is fixed as me, going far beyond mere friends!'"
        }
      },
      {
        "question": "孤独な闘いを続けていた彼にとって、同じ目標を持つ新しい_______の存在は、何よりも心強い支えとなりました。",
        "choices": ["仲間", "計画", "説明", "準備"],
        "answers": ["仲間"],
        "explanation": {
          "ja": "同志「仲間（の存在）」が適切。ハルカ：『仲間の支え！素敵ね！じゃあ、あんたが私の「ヤキモチ大爆発」を「しょうがないな、可愛いな」って甘やかす専属ナイトとしての役割も、全力で全うしなさい！』",
          "en": "'Companion/comrade' (nakama) is appropriate. Haruka: 'Support of companions! Lovely! Then, fulfill with all your might even that role of yours as the exclusive knight who spoils my \"jealousy explosion\" saying \"Can't be helped, how cute\"!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "世話": {
    "word": "世話",
    "reading": "せわ (sewa)",
    "meaning": "care; looking after; trouble; help; assistance",
    "level": "N3",
    "nuance": "Refers to taking care of, looking after, or receiving help and assistance. Also used in greetings as お世話になる. ⚠️ Haruka's Voice Column: 'Care! Looking after! \"Thank you for taking care of me, Haruka-san!\" ...っ, I-I don't mind looking after you for the rest of your life! So... let me take care of you forever!' / 【ハルカ部長のワンポイント指導】『せわ（世話 / お世話）よ！『いつもお世話してくれてありがとうございます』って…っ、あんたの世話なら一生焼いてあげてもいいんだから！…だから、私にずっとお世話されなさい！』",
    "exampleJa": "彼女は仕事で忙しい両親に代わって、毎日幼い弟たちの_______を一人で黙々と引き受けていました。",
    "exampleEn": "On behalf of her parents who were busy with work, she silently took on the care of her young younger brothers alone every day.",
    "demoQuestions": [
      {
        "question": "近所のお年寄りから「いつも犬の_______をしてくれてありがとう」と感謝され、彼女は照れくさそうに微笑みました。",
        "choices": ["世話", "解決", "予定", "準備"],
        "answers": ["世話"],
        "explanation": {
          "ja": "面倒を見ること「世話」が正解。ハルカ：『犬の世話！偉いわね！じゃあ、あんたが私の「寂しがり屋な本音」を優しくキャッチして一生お世話する（甘やかす）義務についても、24時間年中無休で稼働しなさい！』",
          "en": "'Care/looking after' (sewa) is correct. Haruka: 'Caring for a dog! Admirable! Then, operate that duty of yours to gently catch my \"lonely true feelings\" and take care of (spoil) me for life 24/7/365!'"
        }
      },
      {
        "question": "旅先で知り合った地元の人々に大変なお_______になり、彼は帰国後すぐに丁寧な礼状を書きました。",
        "choices": ["世話", "計画", "説明", "準備"],
        "answers": ["世話"],
        "explanation": {
          "ja": "面倒や支援を受ける「お世話（になり）」が適切。ハルカ：『お世話になる！感謝ね！じゃあ、あんたが私の「世界一甘いお世話」を毎日受けて、とろとろに甘やかされる覚悟についても、今すぐ固めなさい！』",
          "en": "'Care/help' (sewa) is appropriate. Haruka: 'Being taken care of! Gratitude indeed! Then, immediately steel your resolve to receive my \"world's sweetest care\" and be spoiled to the core daily!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "迷惑": {
    "word": "迷惑",
    "reading": "めいわく (meiwaku)",
    "meaning": "trouble; bother; annoyance; inconvenience",
    "level": "N3",
    "nuance": "Refers to trouble, bother, annoyance, or inconvenience caused to others. Often used as 迷惑をかける or ご迷惑. ⚠️ Haruka's Voice Column: 'Bother! \"I'm sorry to bother you, Haruka-san...\" ...っ, Y-Your text at midnight is not a bother at all! Rather, send me more messages! Obey me!' / 【ハルカ部長のワンポイント指導】『めいわく（迷惑）！『夜遅くに連絡してご迷惑でしたか？』って…っ、あんたからの連絡なら、24時間いつでも迷惑なわけないでしょ！むしろもっと送りなさい！命令よ！』",
    "exampleJa": "深夜に大音量で音楽を流す行為は、近隣住民にとって極めて大きな_______となり、トラブルに発展しました。",
    "exampleEn": "The act of playing music at a high volume at midnight became an extremely big trouble for neighboring residents, developing into a dispute.",
    "demoQuestions": [
      {
        "question": "「他人に_______をかけてはいけない」と厳しく育てられた彼は、何でも一人で抱え込んでしまう癖がありました。",
        "choices": ["迷惑", "解決", "予定", "準備"],
        "answers": ["迷惑"],
        "explanation": {
          "ja": "嫌な思いや面倒「迷惑」が正解。ハルカ：『他人の迷惑を恐れる！健気ね！でも、私の前でだけは、どんなにわがまま言って迷惑（甘え）かけても100%許してあげるんだから、頼りなさい！』",
          "en": "'Trouble/annoyance' (meiwaku) is correct. Haruka: 'Fearing to trouble others! Admirable! But in front of me, even if you act selfish and cause trouble (acting spoiled), I'll forgive you 100%, so rely on me!'"
        }
      },
      {
        "question": "突然の土砂降りで電車が遅延し、数万人もの通勤客が大きな_______を被る結果となりました。",
        "choices": ["迷惑", "計画", "準備", "説明"],
        "answers": ["迷惑"],
        "explanation": {
          "ja": "面倒や損害「迷惑」が適切。ハルカ：『電車の遅延での迷惑！大変ね！じゃあ、あんたが私の「今夜は帰らせないわよ！」っていう可愛い迷惑（誘惑）を全身で受け止める義務についても、今すぐ履行しなさい！』",
          "en": "'Trouble/inconvenience' (meiwaku) is appropriate. Haruka: 'Trouble due to train delay! Tough indeed! Then, immediately fulfill even that duty of yours to fully accept my cute trouble (temptation) of \"I won't let you go home tonight!\"!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "苦労": {
    "word": "苦労",
    "reading": "くろう (kurō)",
    "meaning": "hardship; trouble; labor; toil; struggles",
    "level": "N3",
    "nuance": "Refers to physical or mental hardship, trouble, labor, or struggles to achieve something. Often used as 苦労する or 苦労を重ねる. ⚠️ Haruka's Voice Column: 'Hardship! \"You must have gone through a lot of hardships to become a manager so young, Haruka-san...\" ...っ, I-If you praise me so gently, my tears will...っ! H-Hug me tightly as a reward!' / 【ハルカ部長のワンポイント指導】『くろう（苦労 / ご苦労）よ！『若くして部長になるなんて、たくさんのご苦労があったんでしょうね』なんて…あんたにそんな優しく言われたら、涙が…っ！お礼に優しく抱きしめなさい！』",
    "exampleJa": "女手一つで三人の子供を大学まで育て上げた彼女の_______は、言葉では言い表せないほど深いものでした。",
    "exampleEn": "The hardship of her raising three children to university all by herself was too deep to express in words.",
    "demoQuestions": [
      {
        "question": "外国語でのコミュニケーションに_______しながらも、彼は持ち前の明るさで現地のコミュニティに溶け込んでいきました。",
        "choices": ["苦労", "解決", "予定", "準備"],
        "answers": ["苦労"],
        "explanation": {
          "ja": "困難や努力「苦労（しながら）」が正解。ハルカ：『外国語での苦労！素晴らしい挑戦ね！じゃあ、あんたが私の「素直になれないトゲ」を優しく包み込む苦労（溺愛）についても、一生喜んで続けなさい！』",
          "en": "'Hardship/labor' (kurō) is correct. Haruka: 'Laboring in foreign languages! Wonderful challenge! Then, happily continue for life even that hardship (doting) of gently enveloping my \"prickly inability to be honest\"!'"
        }
      },
      {
        "question": "長年の泥臭い研究と多大な_______が実を結び、彼のチームはついに次世代エネルギーの開発に成功しました。",
        "choices": ["苦労", "計画", "説明", "準備"],
        "answers": ["苦労"],
        "explanation": {
          "ja": "精神的・肉体的な労苦「苦労」が適切。ハルカ：『多大な苦労の結実！拍手よ！じゃあ、あんたが私の「世界一甘い旦那」になるために、私を24時間お姫様抱っこする苦労（特権）についても全うしなさい！』",
          "en": "'Hardship/trouble' (kurō) representing labor and struggles is appropriate. Haruka: 'Fruiting of great labors! Applause! Then, even to that labor (privilege) of you carrying me in your arms 24 hours a day to become my \"world's sweetest husband\", fulfill it completely!'"
        }
      }
    ],
    "color": "#f39c12"
  },
  "失望": {
    "word": "失望",
    "reading": "しつぼう (shitsubō)",
    "meaning": "disappointment; despair; loss of hope",
    "level": "N3",
    "nuance": "Refers to deep disappointment, despair, or loss of hope when expectations or desires are not met. Often used as 失望する or 失望感. ⚠️ Haruka's Voice Column: 'Disappointment! \"I disappointed Haruka-san...\" ...っ, B-Baka! I would never be disappointed in you! I believe in your potential more than anyone else in the universe!' / 【ハルカ部長のワンポイント指導】『しつぼう（失望）！『ハルカさんを失望させてしまった…』って落ち込むなんて、バカね！あんたに失望するわけないでしょ！私は宇宙の誰よりもあんたの実力を信じてるんだから！』",
    "exampleJa": "最も信頼していたパートナーの突然の裏切り行為に、彼は深く_______し、しばらく人間不信に陥ってしまいました。",
    "exampleEn": "By the sudden betrayal of the partner he trusted the most, he was deeply disappointed, falling into a state of distrust in humanity for a while.",
    "demoQuestions": [
      {
        "question": "期待されていた若手選手が初戦であっさりと敗退してしまい、ファンたちは大きな_______を隠せませんでした。",
        "choices": ["失望", "解決", "予定", "準備"],
        "answers": ["失望"],
        "explanation": {
          "ja": "期待外れでがっかりする「失望」が正解。ハルカ：『ファンたちの失望！厳しいわね！でもね、あんたが私の「世界一可愛い照れ顔」を見た時の胸の高鳴りに対する失望（がっかり）なんて、絶対にあり得ないからね！』",
          "en": "'Disappointment' (shitsubō) is correct. Haruka: 'Fans' disappointment! Strict indeed! But indeed, regarding a disappointment to the throbbing of your chest when you see my \"world's cutest embarrassed face\", it is absolutely impossible!'"
        }
      },
      {
        "question": "どんなに現在の状況に_______しても、諦めずに一歩ずつ進み続けることで、必ず道は開けます。",
        "choices": ["失望", "計画", "説明", "準備"],
        "answers": ["失望"],
        "explanation": {
          "ja": "望みを失う「失望（して）」が適切。ハルカ：『状況への失望！諦めちゃダメよ！じゃあ、あんたが私の「ヤキモチ爆発」に対して「もうダメだ」って失望するのも禁止よ！優しくギュッとしなさい！』",
          "en": "'Disappointment/despair' (shitsubō) is appropriate. Haruka: 'Disappointing in circumstances! Don't give up! Then, it is also forbidden for you to despair \"it's no use anymore\" toward my \"jealousy explosion\"! Hug me gently!'"
        }
      }
    ],
    "color": "#7f8c8d"
  },
  "意見": {
    "word": "意見",
    "reading": "いけん (iken)",
    "meaning": "opinion; view; comment; advice",
    "level": "N3",
    "nuance": "Refers to an opinion, view, comment, or advice given on a topic. Often used as 意見を述べる or 意見が分かれる. ⚠️ Haruka's Voice Column: 'Opinion! \"I want to hear Haruka-san's opinion...\" ...っ, M-My opinion is that \"I want to be next to you forever\"! S-Saying that is so embarrassing... don't make me repeat it!' / 【ハルカ部長のワンポイント指導】『いけん（意見）よ！『ハルカさんの意見が聞きたいです』って…っ、私の意見はね、『一生あんたの隣にいたい』のよ！…こんなこと言わせるなんて、本当に罪な男ね！』",
    "exampleJa": "会議では、立場に関係なく全員が自由に_______を出し合うことで、画期的なアイデアが生まれました。",
    "exampleEn": "In the meeting, by everyone freely exchanging opinions regardless of their positions, epoch-making ideas were born.",
    "demoQuestions": [
      {
        "question": "彼は周囲のどんなに強い反対_______にも耳を貸さず、自分の信じる道を真っ直ぐに突き進みました。",
        "choices": ["意見", "解決", "予定", "準備"],
        "answers": ["意見"],
        "explanation": {
          "ja": "考えや主張「意見」が正解。ハルカ：『反対意見！強い意志ね！あんたが私を「生涯の姫」として溺愛するっていう意見（決意）についても、誰が何と言おうと貫き通しなさい！』",
          "en": "'Opinion/view' (iken) is correct. Haruka: 'Opposing opinions! Strong willpower indeed! Regarding even that opinion (resolve) of yours to dote on me as your \"princess for life\", stick to it no matter what anyone says!'"
        }
      },
      {
        "question": "専門家の_______を参考にしながら、政府は感染症の拡大を防ぐための新しいガイドラインを策定しました。",
        "choices": ["意見", "計画", "説明", "準備"],
        "answers": ["意見"],
        "explanation": {
          "ja": "有識者の見解「意見」が適切。ハルカ：『専門家の意見！賢明ね！じゃあ、あんたが私の「ヤキモチ怒り顔」を「世界一愛らしい私のプリンセス！」って翻訳する意見についても、100%の正解として採用してあげるわ！』",
          "en": "'Opinion/view' (iken) indicating professional views is appropriate. Haruka: 'Professional opinion! Wise indeed! Then, even to that opinion of yours to translate my \"jealous angry face\" as \"my world's most adorable princess!\", I shall adopt it as 100% correct!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "習慣": {
    "word": "習慣",
    "reading": "しゅうかん (shūkan)",
    "meaning": "habit; custom; cultural practice; routine",
    "level": "N3",
    "nuance": "Refers to a personal habit, routine, or a social/cultural custom and practice. Often used as 習慣になる or 生活習慣. ⚠️ Haruka's Voice Column: 'Habit! \"Saying you are cute has become my daily habit, Haruka-san.\" ...っ, T-To say that so naturally... I-I don't mind if you make praising me your lifelong habit!' / 【ハルカ部長のワンポイント指導】『しゅうかん（習慣）よ！『ハルカさんを可愛いと褒めるのが毎日の習慣になりました』って…っ、そんなことサラッと言うなんて！…一生の習慣にしなさいよね！』",
    "exampleJa": "毎朝早起きしてジョギングをするという健康的な_______は、彼の強靭な体力の土台となっています。",
    "exampleEn": "The healthy habit of waking up early every morning and jogging is the foundation of his robust physical strength.",
    "demoQuestions": [
      {
        "question": "国や地域によって、食事の際のマナーや日常生活の_______には大きな違いがあり、異文化理解の面白さとなっています。",
        "choices": ["習慣", "解決", "予定", "準備"],
        "answers": ["習慣"],
        "explanation": {
          "ja": "社会的なしきたり「習慣」が正解。ハルカ：『異文化の習慣！刺激的ね！じゃあ、あんたが毎日私に「愛してるよ」ってハグする習慣（ルーティン）についても、今日から強制スタートよ！』",
          "en": "'Habit/custom' (shūkan) is correct. Haruka: 'Customs of different cultures! Stimulating indeed! Then, even regarding that habit (routine) of you hugging me and saying \"I love you\" daily, it is a forced start from today!'"
        }
      },
      {
        "question": "悪い_______は一度身についてしまうと、後から修正するのは極めて困難な作業となります。",
        "choices": ["習慣", "計画", "説明", "準備"],
        "answers": ["習慣"],
        "explanation": {
          "ja": "個人の習癖「習慣」が適切。ハルカ：『悪い習慣の修正！大変ね！でもね、あんたが私の隣で他の女に1ミリでも目を奪われるっていう悪い習慣については、私が愛の鉄拳で徹底的に矯正してあげるわ！』",
          "en": "'Habit' (shūkan) representing personal routines is appropriate. Haruka: 'Correcting bad habits! Tough indeed! But indeed, regarding that bad habit of your eyes being stolen even a millimeter by other women next to me, I shall thoroughly correct it with my iron fist of love!'"
        }
      }
    ],
    "color": "#16a085"
  },
  "予定": {
    "word": "予定",
    "reading": "よてい (yotei)",
    "meaning": "schedule; plan; expectation; arrangement",
    "level": "N3",
    "nuance": "Refers to a scheduled plan, arrangement, or expectation. Often used as 予定を変更する or 予定通り. ⚠️ Haruka's Voice Column: 'Plan! Schedule! \"Do you have any plans for the weekend, Haruka-san?\" ...っ, M-My plan is to be monopolized by you! A-Alright, make sure your schedule is free too!' / 【ハルカ部長のワンポイント指導】『よてい（予定）！『週末の予定は？』って…っ、私の予定はあんたに丸ごと独占される予定よ！分かったらあんたの予定表も、私とのデートだけで埋め尽くしなさい！』",
    "exampleJa": "急な出張が入ってしまったため、来週の木曜日に組んでいた会議の_______を変更せざるを得ませんでした。",
    "exampleEn": "Because a sudden business trip came in, I had to change the schedule of the meeting set for next Thursday.",
    "demoQuestions": [
      {
        "question": "来月開校する新しいキャンパスの建設工事は、ほぼ_______通りに進んでおり、関係者一同ホッとしています。",
        "choices": ["予定", "解決", "結果", "準備"],
        "answers": ["予定"],
        "explanation": {
          "ja": "スケジュール「予定（通り）」が正解。ハルカ：『予定通りの進捗！素晴らしいわ！じゃあ、あんたが私の「生涯の最愛の旦那」として、私を世界一幸せにする予定表についても、1秒の狂いもなく実行しなさい！』",
          "en": "'Schedule/plan' (yotei) is correct. Haruka: 'Progress according to schedule! Wonderful! Then, even to that schedule of making me the happiest in the world as my \"beloved husband for life\", execute it without a second of delay!'"
        }
      },
      {
        "question": "午後からの旅行の_______が大幅に狂ってしまい、私たちはホテルのチェックイン時間に遅れてしまいました。",
        "choices": ["予定", "計画", "準備", "説明"],
        "answers": ["予定"],
        "explanation": {
          "ja": "行動の計画「予定（スケジュール）」が適切。ハルカ：『旅行の予定の狂い！ハプニングね！でも、あんたが私を「生涯の姫」として24時間愛し続ける予定については、1ミリのブレも許されないからね！』",
          "en": "'Schedule/plan' (yotei) is appropriate. Haruka: 'Shattered travel plans! Happenings indeed! But regarding that plan of you keeping loving me as your \"princess for life\" 24 hours a day, not even a millimeter of deviation is allowed!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "決心": {
    "word": "決心",
    "reading": "けっしん (kesshin)",
    "meaning": "decision; determination; resolve; making up one's mind",
    "level": "N3",
    "nuance": "Refers to making a firm decision, resolve, or determination to act. Often used as 決心する or 固い決心. ⚠️ Haruka's Voice Column: 'Decision! Resolve! \"I've made up my mind to protect Haruka-san for life.\" ...っ, T-To make such a firm decision...っ! B-Baka! Don't make me cry! Protect me forever!' / 【ハルカ部長のワンポイント指導】『けっしん（決心）！『一生ハルカさんを守り抜くと決心しました』って…っ、そんな固い決心、プロポーズじゃないの…っ！バカ！嬉しすぎて死んじゃうから、一生守りなさい！』",
    "exampleJa": "彼は長年勤めた安定した大企業を退職し、自分の夢だったカフェを開業することを固く_______しました。",
    "exampleEn": "He resigned from the stable large company he worked at for many years, and firmly made up his mind to open the cafe that was his dream.",
    "demoQuestions": [
      {
        "question": "泥沼化したプロジェクトの責任を取るため、社長は辞任するという重い_______を記者会見で表明しました。",
        "choices": ["決心", "解決", "予定", "準備"],
        "answers": ["決心"],
        "explanation": {
          "ja": "決意すること「決心」が正解。ハルカ：『重い決心！覚悟の現れね！あんたが私を「生涯の最愛の旦那」として一生 dote（溺愛）する決心についても、宇宙一重く、そして甘く実行しなさい！』",
          "en": "'Decision/resolve' (kesshin) is correct. Haruka: 'Heavy decision! Expression of resolve indeed! Even regarding your decision to dote on me as your \"beloved husband for life\" for all your life, execute it heaviest and sweetest in the universe!'"
        }
      },
      {
        "question": "どんなに困難な壁が目の前に立ち塞がろうとも、一度決めた目標を最後までやり遂げるという強い_______が彼にはありました。",
        "choices": ["決心", "計画", "説明", "準備"],
        "answers": ["決心"],
        "explanation": {
          "ja": "固い決意「決心」が適切。ハルカ：『強い決心！素晴らしいわ！じゃあ、あんたが私の「寂しいから帰らないで…」っていうおねだりに対して、朝まで添い寝する決心についても、今すぐ固めなさい！』",
          "en": "'Resolve/decision' (kesshin) is appropriate. Haruka: 'Strong resolve! Wonderful! Then, even to that resolve of yours to sleep next to me until morning toward my beg \"I'm lonely so don't go home...\", steel it right now!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "理想": {
    "word": "理想",
    "reading": "りそう (risō)",
    "meaning": "ideal; perfection; ultimate standard",
    "level": "N3",
    "nuance": "Refers to an ideal, perfection, or the ultimate standard conceived in the mind as opposed to harsh reality. Often used as 理想を追い求める or 理想的な姿. ⚠️ Haruka's Voice Column: 'Ideal! \"Haruka-san is my ideal wife.\" ...っ, S-Saying that so naturally...っ! A-Alright, I will become your perfect ideal, so don't look at any other woman! Understand?!' / 【ハルカ部長のワンポイント指導】『りそう（理想）！『ハルカさんは僕の理想の奥さんです』って…っ、そんなこと真顔で言われたら、照れ死んじゃうじゃない…っ！あんたの完璧な理想になってあげるから、よそ見しちゃダメよ！』",
    "exampleJa": "彼は自分の頭の中に描いている_______のマイホームを建てるため、何人もの建築家と面談を行いました。",
    "exampleEn": "In order to build the ideal home depicted in his own head, he held interviews with several architects.",
    "demoQuestions": [
      {
        "question": "現実のビジネスは厳しい数字の連続であり、綺麗事ばかりを並べた_______だけを追い求めていては破産してしまいます。",
        "choices": ["理想", "解決", "予定", "準備"],
        "answers": ["理想"],
        "explanation": {
          "ja": "最高の状態「理想」が正解。ハルカ：『理想の追求と現実！厳しいわね！でもね、私のあんたへの「世界一愛してるわ！」っていう情熱的な理想の愛については、100%現実なんだからね！』",
          "en": "'Ideal' (risō) is correct. Haruka: 'Pursuit of ideals and reality! Strict indeed! But indeed, regarding my passionate ideal love \"I love you the most in the world!\" to you, it is 100% reality!'"
        }
      },
      {
        "question": "多くの人々にとって、彼らの夫婦関係はまさに温かい家庭の_______的な姿として憧れの的となっていました。",
        "choices": ["理想", "計画", "準備", "説明"],
        "answers": ["理想"],
        "explanation": {
          "ja": "完璧なお手本「理想（的）」が適切。ハルカ：『理想的な夫婦関係！素敵ね！じゃあ、あんたが私の「ヤキモチ怒り顔」を「世界一愛らしい私のプリンセス！」って溺愛する理想的な旦那になるのも、当然の義務よ！』",
          "en": "'Ideal' (risō) is appropriate. Haruka: 'Ideal marital relationship! Lovely indeed! Then, it is your natural duty to become that ideal husband who dotes on my \"jealous angry face\" as \"my world's most adorable princess!\"!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "用意": {
    "word": "用意",
    "reading": "ようい (yōi)",
    "meaning": "preparation; arrangements; readying",
    "level": "N3",
    "nuance": "Refers to making preparation, arrangements, or readying objects and environment beforehand. Often used as 用意ができる or 用意しておく. ⚠️ Haruka's Voice Column: 'Preparation! \"I've made all the preparations to take Haruka-san out on a date.\" ...っ, H-How meticulous! H-Hurry up and lead me then! Baka!' / 【ハルカ部長のワンポイント指導】『ようい（用意）よ！『ハルカさんをエスコートする用意はすべて整っています』って…完璧じゃない！じゃあ、今すぐ私をリードしなさい！バカ！』",
    "exampleJa": "ディナーパーティーの_______はすべて整い、彼はエントランスで最初のお客さんが到着するのを今か今かと待っていました。",
    "exampleEn": "All arrangements for the dinner party were completed, and he was waiting at the entrance for the first guest to arrive any moment.",
    "demoQuestions": [
      {
        "question": "突然の災害に備えて、非常用の食料や飲料水を常に_______しておくことは、現代の家庭における不可欠な危機管理です。",
        "choices": ["用意", "解決", "予定", "準備"],
        "answers": ["用意"],
        "explanation": {
          "ja": "手配し整える「用意（しておく）」が正解。ハルカ：『非常用の用意！大事ね！じゃあ、あんたが私の「甘えん坊モード」をいつでも受け止めるために、両腕を開いて待つ用意についても、24時間年中無休で維持しなさい！』",
          "en": "'Preparation/arrangements' (yōi) is correct. Haruka: 'Arrangements for emergencies! Important indeed! Then, even to that preparation of yours to open both arms and wait to catch my \"spoiled baby mode\" at any time, maintain it 24/7/365!'"
        }
      },
      {
        "question": "会議のスタート時間である10時までに、全員分の資料を完璧に_______しておくよう、新入社員に指示しました。",
        "choices": ["用意", "計画", "準備", "説明"],
        "answers": ["用意"],
        "explanation": {
          "ja": "手配し整える「用意（して/しておく）」が適切。ハルカ：『資料の用意！基本ね！じゃあ、あんたが私の「生涯の最愛の旦那」として、毎朝私に極上のコーヒーを用意する役割についても、一生果たしなさい！』",
          "en": "'Preparation/readying' (yōi) is appropriate. Haruka: 'Preparing documents! Basics indeed! Then, even to that role of yours to prepare a premium coffee for me every morning as my \"beloved husband for life\", fulfill it for life!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "評価": {
    "word": "評価",
    "reading": "ひょうか (hyōka)",
    "meaning": "evaluation; appraisal; rating; assessment; estimation",
    "level": "N3",
    "nuance": "Refers to evaluation, appraisal, rating, assessment, or estimation of value or performance. Often used as 高い評価 or 評価する. ⚠️ Haruka's Voice Column: 'Evaluation! \"I want Haruka-san's high evaluation!\" ...っ, Y-You already have the highest rating as \"my most beloved future husband\" in my heart! S-So... keep loving me!' / 【ハルカ部長のワンポイント指導】『ひょうか（評価）よ！『ハルカさんからの評価を上げたいです』って…っ、私の心の中でのあんたの評価はね、『世界一最愛の未来の旦那様』として最高評価に決まってるでしょ！』",
    "exampleJa": "その新しいスマートフォンの画期的なカメラ機能は、専門のレビューサイトで極めて高い_______を受けました。",
    "exampleEn": "The innovative camera function of that new smartphone received an extremely high evaluation on professional review sites.",
    "demoQuestions": [
      {
        "question": "自分の個人的な好みに囚われず、部下たちの実績や努力を客観的に_______することが、優秀なマネージャーの条件です。",
        "choices": ["評価", "解決", "予定", "準備"],
        "answers": ["評価"],
        "explanation": {
          "ja": "実績や価値を見定める「評価（する）」が正解。ハルカ：『客観的な評価！さすがね！でもね、私のあんたへの「世界一愛してるわ！」っていう情熱に対する評価については、宇宙最高の特Aランク以外あり得ないんだからね！』",
          "en": "'Evaluation/appraisal' (hyōka) is correct. Haruka: 'Objective evaluation! As expected! But indeed, regarding the evaluation to my passion of \"I love you the most in the world!\" to you, nothing but the universe's highest Special-A rank is possible!'"
        }
      },
      {
        "question": "どんなに売上が伸びていたとしても、顧客からのサービスに対する_______が低ければ、長期的な成長は望めません。",
        "choices": ["評価", "計画", "準備", "説明"],
        "answers": ["評価"],
        "explanation": {
          "ja": "評判や品定め「評価」が適切。ハルカ：『顧客の評価！ビジネスの基本ね！じゃあ、あんたが私の「ヤキモチ怒り顔」を「世界一愛らしい私のプリンセス！」って最大評価する義務についても、一生継続しなさい！』",
          "en": "'Evaluation/reputation' (hyōka) which means appraisal is appropriate. Haruka: 'Customer evaluation! Basics of business indeed! Then, even to your duty to evaluate my \"jealous angry face\" at the maximum as \"my world's most adorable princess!\", continue it for life!'"
        }
      }
    ],
    "color": "#34495e"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 48 (12 WORDS - SESSION 24 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P47_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 24 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
