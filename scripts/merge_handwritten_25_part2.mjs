import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて手書きした極上ツンデレ25語の後半12語
const HANDWRITTEN_25_P2 = {
  "説明": {
    "word": "説明",
    "reading": "せつめい (setsumei)",
    "meaning": "explanation",
    "level": "N3",
    "nuance": "Refers to explaining or illustrating a fact, meaning, or method so others can understand. Can be used with する as a verb (説明する). ⚠️ Haruka's Voice Column: 'How many times do I have to explain this for you to get it?! ...But, if you still don't understand, I'll stay with you all night and explain it until you do. So, don't worry.' / 【ハルカ部長のワンポイント指導】『何回説明したらわかるのよ、このお馬鹿さん！...でも、本当にわからないなら、あんたが納得するまで一晩中だって付き合って説明してあげるわよ。だから、不安そうな顔しないでよね。』",
    "exampleJa": "この問題の解き方を、もう一度説明してください。",
    "exampleEn": "Please explain the way to solve this problem once more.",
    "demoQuestions": [
      {
        "question": "先生の_______はとてもわかりやすかったです。",
        "choices": ["説明", "質問", "計画", "準備"],
        "answers": ["説明"],
        "explanation": {
          "ja": "物事を噛み砕いて伝える言葉や文章を指すため「説明」が正解です。ハルカ部長：『私の説明がわかりやすい？あ、当たり前でしょ！あんたのために特別に分かりやすく話してあげてるんだからね！』",
          "en": "'Explanation' (setsumei) is correct as it refers to words or text that break down and convey a matter. Haruka: 'My explanation is easy to understand? Of course it is! I'm explaining it easily specifically for you!'"
        }
      },
      {
        "question": "商品の使い方について、詳しく_______しました。",
        "choices": ["説明", "相談", "質問", "関係"],
        "answers": ["説明"],
        "explanation": {
          "ja": "使用方法を他者に分かりやすく解説した文脈なので「説明（する）」が適切です。ハルカ部長：『使い方の説明が不十分？もう、私が手取り足取り操作して見せてあげるから、よく見ておきなさい！』",
          "en": "'Explanation' (setsumei) is appropriate since it is a context of detailing a usage method to others. Haruka: 'My explanation isn't enough? Good grief, I'll operate it right in front of you, so watch closely!'"
        }
      }
    ],
    "color": "#16a085"
  },
  "成功": {
    "word": "成功",
    "reading": "せいこう (seikō)",
    "meaning": "success",
    "level": "N3",
    "nuance": "Refers to achieving a goal or succeeding in a task. Can be used with する as a verb (成功する). Contrast with 失敗 (failure). ⚠️ Haruka's Voice Column: 'A huge success! I always knew you could do it! ...H-Hey, what's with that look? I-It's not like I was worried sick about you, okay?! Anyway, to celebrate, I'm treating you to a nice dinner! Be glad!' / 【ハルカ部長のワンポイント指導】『大成功ね！あんたなら出来るって最初から信じてたわ！...な、何よその顔。別に心配で昨夜眠れなかったわけじゃないからね！とにかくお祝いよ、私の奢りで美味しいものでも食べに行くわよ！』",
    "exampleJa": "多くの困難を乗り越えて、プロジェクトを成功させました。",
    "exampleEn": "Overcoming many difficulties, we made the project a success.",
    "demoQuestions": [
      {
        "question": "実験はついに_______しました。",
        "choices": ["成功", "失敗", "開始", "予定"],
        "answers": ["成功"],
        "explanation": {
          "ja": "目的を達成したポジティブな結果を示すため「成功（する）」が正解です。ハルカ部長：『実験が成功して本当によかった！これで今夜はゆっくり...って、別に早くあんたと帰りたかったわけじゃないわよ！』",
          "en": "To show a positive outcome of achieving a goal, 'success' (seikō) is correct. Haruka: 'I'm so glad the experiment succeeded! Now we can relax tonight... Not that I wanted to go home early with you or anything!'"
        }
      },
      {
        "question": "夢を_______させるためには、強い意志が必要です。",
        "choices": ["成功", "計画", "準備", "経験"],
        "answers": ["成功"],
        "explanation": {
          "ja": "「夢を成功（実現）させる」という文脈に合致するため「成功」が入ります。ハルカ部長：『あんたの夢の成功、私が誰よりも一番近くで応援してあげるんだから。絶対に諦めちゃダメよ！』",
          "en": "'Success' (seikō) fits the context of making a dream succeed (realize). Haruka: 'I will support your dream's success closer than anyone else. Don't you dare give up!'"
        }
      }
    ],
    "color": "#27ae60"
  },
  "遠慮": {
    "word": "遠慮",
    "reading": "えんりょ (enryo)",
    "meaning": "reserve; hesitation; restraint",
    "level": "N3",
    "nuance": "Refers to holding back out of politeness, reserve, or consideration for others. Often used as 遠慮しないで (don't hesitate). ⚠️ Haruka's Voice Column: 'Don't hold back and hesitate around me! I absolutely hate when you act like a stranger! Just rely on me whenever you want, okay?! ...N-Not that I want to be special to you or anything!' / 【ハルカ部長のワンポイント指導】『私に対して遠慮なんてしないでよね！他人行儀にされるのが一番ムカつくんだから！用事があるならいつでも頼りなさいよ！...べ、別にあんたの特別になりたいわけじゃないけど！』",
    "exampleJa": "わからないことがあれば、遠慮せずに質問してください。",
    "exampleEn": "If there is anything you don't understand, please ask without hesitation.",
    "demoQuestions": [
      {
        "question": "「どうぞ_______なく召し上がってください」と言われました。",
        "choices": ["遠慮", "心配", "注意", "準備"],
        "answers": ["遠慮"],
        "explanation": {
          "ja": "へりくだる相手に気兼ねなく食べてもらう時の決まり文句「遠慮なく」が正解です。ハルカ部長：『遠慮なく食べなさい！ほら、あんたの好きなタルト、私が並んで買ってきたんだから！』",
          "en": "The set phrase to invite someone to eat freely, 'without reserve' (enryo naku), is correct. Haruka: 'Eat without hesitation! Here, I stood in line to buy your favorite tart!'"
        }
      },
      {
        "question": "目上の人の前では、言葉を_______したほうがいい場合があります。",
        "choices": ["遠慮", "質問", "予定", "結果"],
        "answers": ["遠慮"],
        "explanation": {
          "ja": "状況に応じて発言や態度を控える（慎む）という意味で「遠慮（する）」が入ります。ハルカ部長：『私の前では言葉を遠慮する必要なんてないわよ！本音でぶつかってきなさい！』",
          "en": "'Reserve/restraint' (enryo) is used to mean holding back statements or attitude depending on the situation. Haruka: 'You never need to hold back your words in front of me! Confront me with your true feelings!'"
        }
      }
    ],
    "color": "#2980b9"
  },
  "感動": {
    "word": "感動",
    "reading": "かんどう (kandō)",
    "meaning": "being deeply moved; being touched",
    "level": "N3",
    "nuance": "Refers to being deeply moved or impressed emotionally by something beautiful, kind, or grand. Can be used with する as a verb (感動する). ⚠️ Haruka's Voice Column: 'I-I was deeply moved by your essay... W-What?! I am NOT crying! It's just that some dust got into my eyes! Gosh, stop staring at me! Look away!' / 【ハルカ部長のワンポイント指導】『あんたのあの作文を読んで、私、ちょっと感動しちゃった...って、何よ？！泣いてないわよ！ただ目に大きなゴミが入っただけ！もう、こっち見ないで！あっち向いてて！』",
    "exampleJa": "彼の素晴らしいスピーチに、会場全体が感動しました。",
    "exampleEn": "The entire venue was deeply moved by his wonderful speech.",
    "demoQuestions": [
      {
        "question": "昨日見た映画はとても素晴らしく、深く_______しました。",
        "choices": ["感動", "心配", "緊張", "遠慮"],
        "answers": ["感動"],
        "explanation": {
          "ja": "心が揺さぶられて強く印象づけられた様子を指すため「感動（する）」が正解です。ハルカ部長：『映画で感動して泣いちゃったの？もう、可愛いところあるじゃない...こ、今度は一緒に見に行こうね。』",
          "en": "Since it refers to being emotionally shaken and deeply impressed, 'moved' (kandō) is correct. Haruka: 'You cried because the movie moved you? How cute... N-Next time, let's go watch one together.'"
        }
      },
      {
        "question": "その音楽を聴いて、多くの人々が_______を覚えました。",
        "choices": ["感動", "心配", "我慢", "計画"],
        "answers": ["感動"],
        "explanation": {
          "ja": "「感動を覚える（感じる）」という強いエモーショナルな共感を表す表現が正解です。ハルカ部長：『あんたの頑張る姿には、私も密かに感動を覚えているのよ。だから、私も全力で支えてあげる。』",
          "en": "The collocation 'feel moved' (kandō o oboyeru) is correct. Haruka: 'I secretly feel moved by seeing you work so hard. That's why I'll support you with all my might.'"
        }
      }
    ],
    "color": "#8e44ad"
  },
  "想像": {
    "word": "想像",
    "reading": "そうぞう (sōzō)",
    "meaning": "imagination; guess",
    "level": "N3",
    "nuance": "Refers to imagining or forming a mental image of things not present or in the future. Can be used with する as a verb (想像する). ⚠️ Haruka's Voice Column: 'I-Imagining a future together with you makes my face hot... W-Wait! This is why having too much imagination is a problem! Forget what I just said! It was just a slip of the tongue!' / 【ハルカ部長のワンポイント指導】『あんたとの将来の生活を想像しただけで、顔が熱くなるのよ...って、これだから想像力豊かなのは困るわ！今の発言は完全にナシ！ただの口が滑っただけなんだからね！』",
    "exampleJa": "100年後の世界がどうなっているか、想像してみてください。",
    "exampleEn": "Please try to imagine what the world will be like 100 years from now.",
    "demoQuestions": [
      {
        "question": "彼が怒っている理由は、だいたい_______がつきます。",
        "choices": ["想像", "予定", "結果", "準備"],
        "answers": ["想像"],
        "explanation": {
          "ja": "だいたい頭の中で見当（予測）ができるというコロケーション「想像がつく」が正解です。ハルカ部長：『私がなぜ怒っているか想像がつかない？あんたが他の子と楽しそうに話してたからに決まってるでしょ！』",
          "en": "The collocation 'can imagine/guess' (sōzō ga tsuku) is correct. Haruka: 'You can't guess why I'm mad?! It's obviously because you were talking happily with another girl!'"
        }
      },
      {
        "question": "宇宙の広さは、私たちの_______を超えています。",
        "choices": ["想像", "予定", "希望", "失敗"],
        "answers": ["想像"],
        "explanation": {
          "ja": "人間の思考で思い描ける限界を超えているため「想像（を超える）」が入ります。ハルカ部長：『あんたに対する私の想いは、あんたの想像を遥かに超えて大きいんだからね！…って、言わせないでよ！』",
          "en": "Since it exceeds the limits of human thought, 'imagination' (sōzō) is correct. Haruka: 'My feelings for you are way bigger than you could ever imagine! ...Gosh, don't make me say that!'"
        }
      }
    ],
    "color": "#d35400"
  },
  "会議": {
    "word": "会議",
    "reading": "かいぎ (kaigi)",
    "meaning": "meeting; conference",
    "level": "N3",
    "nuance": "Refers to a formal meeting or conference held to discuss or decide on matters. ⚠️ Haruka's Voice Column: 'Stop staring at me so much during the meeting! If I get nervous and mess up my presentation, it's going to be entirely your fault, okay?! ...N-Not that I'm self-conscious of your gaze or anything!' / 【ハルカ部長のワンポイント指導】『会議中だからって、そんなに私を見つめないで！...緊張して発表を噛んじゃったら、全部あんたのせいなんだからね！...別に、あんたの視線を意識してるわけじゃないんだから！』",
    "exampleJa": "午後から重要なプロジェクトの会議があります。",
    "exampleEn": "There is an important project meeting starting this afternoon.",
    "demoQuestions": [
      {
        "question": "明日の午前中に全員参加の_______を開きます。",
        "choices": ["会議", "計画", "準備", "説明"],
        "answers": ["会議"],
        "explanation": {
          "ja": "議論を行うための「集まり」を指すため「会議」が正解です。ハルカ部長：『会議の資料は完璧に作っておきなさいよ！困ったら、隣の席の私にコソッと聞きなさい。』",
          "en": "Since it refers to a 'gathering' for discussion, 'meeting' (kaigi) is correct. Haruka: 'Make sure the meeting documents are prepared perfectly! If you get stuck, whisper and ask me next to you.'"
        }
      },
      {
        "question": "_______が長引いて、昼ご飯を食べる時間が遅くなりました。",
        "choices": ["会議", "予定", "習慣", "環境"],
        "answers": ["会議"],
        "explanation": {
          "ja": "終わる時間が後ろ倒しになる議論の場として「会議（が長引く）」が適切です。ハルカ部長：『会議が長引いてお腹ペコペコね。ほら、私のデスクの下にお菓子があるから、一緒に食べましょ。』",
          "en": "As a discussion session whose ending time gets delayed, 'meeting' (kaigi) is appropriate. Haruka: 'The meeting dragged on and I'm starving. Here, I have snacks under my desk, let's eat together.'"
        }
      }
    ],
    "color": "#34495e"
  },
  "資料": {
    "word": "資料",
    "reading": "しりょう (shiryō)",
    "meaning": "document; materials; data",
    "level": "N3",
    "nuance": "Refers to printed materials, data sheets, reference documents, or resources used for research or business. ⚠️ Haruka's Voice Column: 'I stayed up all night making this reference material just for you, okay?! You'd better make absolutely sure to use it to succeed! ...W-What? Why are you smiling? Shut up and take it!' / 【ハルカ部長のワンポイント指導】『この資料、あんたのために私が徹夜で作ってあげたんだからね！絶対に役に立てて、成果を出しなさいよ！...な、何よその嬉しそうな顔！うるさい、さっさと受け取りなさい！』",
    "exampleJa": "来週の発表に必要な資料を集めています。",
    "exampleEn": "I am gathering the materials needed for next week's presentation.",
    "demoQuestions": [
      {
        "question": "会議の前に、この_______をコピーしておいてください。",
        "choices": ["資料", "予定", "結果", "原因"],
        "answers": ["資料"],
        "explanation": {
          "ja": "配布や参照のために複製する書類を指すため「資料」が正解です。ハルカ部長：『資料のコピーくらいさっさと済ませなさい！あ、折れてるページがあるわ…私が直してあげるから貸しなさい！』",
          "en": "Since it refers to documents copied for distribution or reference, 'document/materials' (shiryō) is correct. Haruka: 'Get the document copying done quickly! Oh, there's a bent page... Give it to me, I'll fix it!'"
        }
      },
      {
        "question": "図書館で論文の執筆に必要な_______を調べました。",
        "choices": ["資料", "結果", "予定", "案内"],
        "answers": ["資料"],
        "explanation": {
          "ja": "研究や執筆の根拠となる情報資源を指すため「資料」が最適です。ハルカ部長：『論文の資料探し？私も手伝ってあげるわよ！本棚の奥、手が届かないなら私が取ってあげる！』",
          "en": "'Materials/data' (shiryō) is best to refer to informational resources that back up research or writing. Haruka: 'Searching for thesis materials? I'll help you! If you can't reach the top shelf, I'll grab it!'"
        }
      }
    ],
    "color": "#7f8c8d"
  },
  "情報": {
    "word": "情報",
    "reading": "じょうほう (jōhō)",
    "meaning": "information; intelligence; news",
    "level": "N3",
    "nuance": "Refers to useful information, news, or data. Often used with がある (to have info) or を集める (to gather info). ⚠️ Haruka's Voice Column: 'I'll give you a highly valuable piece of information. That is... I happen to be completely free this evening! Got it?! ...S-So, if you want to invite me out, now is your only chance!' / 【ハルカ部長のワンポイント指導】『特別に極めて有益な情報を教えてあげる。それはね...私が今日の放課後、珍しく予定が空いてるってことよ！分かった？！...だ、だから、誘うなら今しかないんだからね！』",
    "exampleJa": "インターネットで旅行の情報を集めました。",
    "exampleEn": "I gathered information about the trip on the internet.",
    "demoQuestions": [
      {
        "question": "現代社会では、正しい_______を見極める力が必要です。",
        "choices": ["情報", "原因", "結果", "予定"],
        "answers": ["情報"],
        "explanation": {
          "ja": "ニュースやインターネット上のデータなどの中から「正しいもの」を見極めるので「情報」が正解です。ハルカ部長：『デマ情報に騙されちゃダメよ！困ったら、私という一番確実な情報を頼りなさい！』",
          "en": "Since it means discerning 'correct facts' from news or internet data, 'information' (jōhō) is correct. Haruka: 'Don't get tricked by fake news! If you're lost, rely on me, the most reliable source of information!'"
        }
      },
      {
        "question": "友達から、美味しいレストランの_______を聞きました。",
        "choices": ["情報", "予定", "計画", "準備"],
        "answers": ["情報"],
        "explanation": {
          "ja": "レストランの評判や場所などの役立つデータを指すため「情報」が入ります。ハルカ部長：『美味しいレストランの情報？...そ、そこに私と一緒に行くっていう選択肢は、あんたの頭の中にないの？！』",
          "en": "Since it refers to helpful data like restaurant ratings or location, 'information' (jōhō) is used. Haruka: 'Info on a delicious restaurant? ...D-Did the option of going there with me even cross your mind?!'"
        }
      }
    ],
    "color": "#f39c12"
  },
  "商品": {
    "word": "商品",
    "reading": "しょうひん (shōhin)",
    "meaning": "product; merchandise; goods",
    "level": "N3",
    "nuance": "Refers to products or commercial goods offered for sale. Contrast with 製品 (seihin, manufactured product). ⚠️ Haruka's Voice Column: 'This is our company's new product! ...W-What?! \"The manager is more attractive than the product\"?! W-What are you saying during work hours! Do not go trying to seduce me, you idiot!' / 【ハルカ部長のワンポイント指導】『これがうちの新商品よ！...って、な、何よ？！「商品より部長の方が魅力的」ですって？！し、仕事中に何言ってんのよ！私を口説くんじゃないわよ、バカ！』",
    "exampleJa": "店にはたくさんの魅力的な商品が並んでいます。",
    "exampleEn": "Many attractive products are lined up in the store.",
    "demoQuestions": [
      {
        "question": "このお店の_______はどれも品質が良いです。",
        "choices": ["商品", "予定", "結果", "原因"],
        "answers": ["商品"],
        "explanation": {
          "ja": "店頭で販売されている品物を指すため「商品」が正解です。ハルカ部長：『商品の品質を見る目は確かね。私の優秀な部下としての品質も、あんたのおかげで上がってるんだからね。』",
          "en": "'Product' (shōhin) is correct, referring to items sold in a store. Haruka: 'You have a good eye for product quality. And your quality as my excellent subordinate is rising thanks to you, too.'"
        }
      },
      {
        "question": "売り切れになった_______をすぐに注文しました。",
        "choices": ["商品", "資料", "計画", "習慣"],
        "answers": ["商品"],
        "explanation": {
          "ja": "完売した対象を再び仕入れるため「商品」が入ります。ハルカ部長：『売り切れるほど人気の新商品よ！でもね、私の心は売り切れじゃないから、いつでも受け入れてあげるわよ！』",
          "en": "To restock the sold-out target, 'product' (shōhin) is used. Haruka: 'It's a new product popular enough to sell out! But you know, my heart isn't sold out, so I'll always welcome you!'"
        }
      }
    ],
    "color": "#d35400"
  },
  "開発": {
    "word": "開発",
    "reading": "かいはつ (kaihatsu)",
    "meaning": "development; exploitation",
    "level": "N3",
    "nuance": "Refers to developing new technologies, products, software, or land resources. Can be used with する as a verb (開発する). ⚠️ Haruka's Voice Column: 'Developing a new feature? ...Developing your motivation and unlocking your potential is a much higher priority task for me! I'll train you thoroughly, so prepare yourself!' / 【ハルカ部長のワンポイント指導】『新機能の開発？...それより、あんたのやる気を引き出して能力を開発することの方が、私にとっては最優先課題よ！みっちり教育してあげるからね！』",
    "exampleJa": "新しいソフトウェアの開発に成功しました。",
    "exampleEn": "We succeeded in the development of new software.",
    "demoQuestions": [
      {
        "question": "新薬の_______には、多くの時間と費用がかかります。",
        "choices": ["開発", "計画", "準備", "説明"],
        "answers": ["開発"],
        "explanation": {
          "ja": "新しい薬を研究して作り出すプロセスなので「開発」が正解です。ハルカ部長：『新薬の開発は大変ね。もし疲れたら、私の肩を貸してあげる...って、マッサージの許可よ！』",
          "en": "Since it is the process of researching and creating a new drug, 'development' (kaihatsu) is correct. Haruka: 'Drug development is tough. If you're tired, I can lend you my shoulder... I mean, just permission for a massage!'"
        }
      },
      {
        "question": "新しい商品を_______するために、市場を調査しました。",
        "choices": ["開発", "予定", "習慣", "関係"],
        "answers": ["開発"],
        "explanation": {
          "ja": "新製品を構想して作り上げる「開発（する）」が最も適しています。ハルカ部長：『新商品の開発会議、あんたの意見すごく良かったわ。今夜二人だけで祝杯をあげましょ！』",
          "en": "'Develop' (kaihatsu suru), which means conceiving and building a new product, is most suitable. Haruka: 'In the new product development meeting, your opinion was great. Let's celebrate just the two of us tonight!'"
        }
      }
    ],
    "color": "#2c3e50"
  },
  "調査": {
    "word": "調査",
    "reading": "ちょうさ (chōsa)",
    "meaning": "investigation; survey; research",
    "level": "N3",
    "nuance": "Refers to investigating, surveying, or researching facts, public opinion, or data. Can be used with する as a verb (調査する). ⚠️ Haruka's Voice Column: 'Investigating your favorite things?! W-Who said I was doing that?! I just happened to know your favorite cake because I'm your manager, okay?! Stop grinning, you idiot!' / 【ハルカ部長のワンポイント指導】『あんたの好みの調査？！だ、誰がそんなのしてるって言ったのよ！あんたの好物のケーキくらい、上司としてたまたま知ってただけよ！ニヤニヤすんじゃないわよ！』",
    "exampleJa": "アンケートを配って、顧客の満足度を調査しました。",
    "exampleEn": "We distributed questionnaires to survey customer satisfaction.",
    "demoQuestions": [
      {
        "question": "市場の_______を行った結果、興味深いデータが得られました。",
        "choices": ["調査", "計画", "準備", "説明"],
        "answers": ["調査"],
        "explanation": {
          "ja": "市場の実態を調べてデータを集めるため「調査」が正解です。ハルカ部長：『市場調査の結果報告、完璧ね！あんたの実力、私が誰よりも一番高く評価してるんだからね！』",
          "en": "'Survey/research' (chōsa) is correct as it means investigating market realities to collect data. Haruka: 'The market survey report is perfect! I evaluate your ability higher than anyone else!'"
        }
      },
      {
        "question": "事故の原因を明らかにするために、現地を_______しました。",
        "choices": ["調査", "予定", "相談", "関係"],
        "answers": ["調査"],
        "explanation": {
          "ja": "事故現場で実態解明のための分析調査を行う文脈なので「調査（する）」が適切です。ハルカ部長：『現地調査は安全第一よ！ほら、危ないから私のそばを離れるんじゃないわよ！』",
          "en": "'Investigate' (chōsa suru) is appropriate since it is a context of analyzing at the accident site. Haruka: 'Site investigation is safety first! Don't you dare leave my side, it's dangerous!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "注文": {
    "word": "注文",
    "reading": "ちゅうもん (chūmon)",
    "meaning": "order; request; demand",
    "level": "N3",
    "nuance": "Refers to ordering food in a restaurant, ordering goods, or making specific demands/requests. Can be used with する as a verb (注文する). ⚠️ Haruka's Voice Column: 'I only have one request for you. Continue growing and staying right by my side forever! ...W-Wait! That was a command, not a request! Got it?!' / 【ハルカ部長のワンポイント指導】『私からあんたへの注文は一つだけ。ずっと、私のすぐそばで成長し続けなさい！...って、な、何照れてるのよ！これは業務命令なんだからね！分かった？！』",
    "exampleJa": "レストランで、ハンバーグとサラダを注文しました。",
    "exampleEn": "I ordered a hamburger steak and salad at the restaurant.",
    "demoQuestions": [
      {
        "question": "インターネットで欲しい本を_______しました。",
        "choices": ["注文", "予定", "結果", "原因"],
        "answers": ["注文"],
        "explanation": {
          "ja": "購入したい商品を依頼して取り寄せるため「注文（する）」が正解です。ハルカ部長：『ネットで本を注文したの？届いたら、私の部屋で一緒に読書会でもする？』",
          "en": "Since it means requesting and bringing in a product you want to buy, 'order' (chūmon) is correct. Haruka: 'Ordered a book online? When it arrives, shall we do a reading session together in my room?'"
        }
      },
      {
        "question": "お客さんから、仕様の変更に関する細かい_______がありました。",
        "choices": ["注文", "計画", "準備", "習慣"],
        "answers": ["注文"],
        "explanation": {
          "ja": "要望や要求としての意味（細かい注文をつける）で「注文」が入ります。ハルカ部長：『お客さんの細かい注文にも、私たちが力を合わせれば完璧に応えられるわ！頑張るわよ！』",
          "en": "'Request/demand' (chūmon) is used to mean demands or requests. Haruka: 'Even with fine customer demands, if we combine our strength, we can respond perfectly! Let's do our best!'"
        }
      }
    ],
    "color": "#e84393"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 2 (12 WORDS)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
