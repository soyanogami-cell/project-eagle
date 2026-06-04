import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて手書きした極上ツンデレ175語（累計）の第7セット（Session 7）後半12語
const HANDWRITTEN_25_P14 = {
  "提案": {
    "word": "提案",
    "reading": "ていあん (teian)",
    "meaning": "proposal; suggestion",
    "level": "N3",
    "nuance": "Refers to making a proposal, suggestion, or offering an idea. Can be used with する as a verb (提案する). ⚠️ Haruka's Voice Column: 'I have a highly important proposal for you! Today after school, we are going to study together at a cozy cafe! Receive and accept this proposal immediately! No rejections allowed!' / 【ハルカ部長のワンポイント指導】『私からあんたへの超重要提案よ！今日の放課後、私と一緒にお洒落なカフェで合同勉強会をするの！即決でこの提案を受託しなさい！却下は認めないわ！』",
    "exampleJa": "会議で、新しいプロジェクトのアイデアを提案しました。",
    "exampleEn": "At the meeting, I proposed an idea for a new project.",
    "demoQuestions": [
      {
        "question": "彼の_______は非常にユニークで、採用されることになりました。",
        "choices": ["提案", "予定", "結果", "原因"],
        "answers": ["提案"],
        "explanation": {
          "ja": "画期的な発想や企画を他者に差し出す行為を指すため「提案」が正解です。ハルカ部長：『採用されたのね！でも、私に対するあんたの「告白の提案」も、いつでも採用待ちよ！早く言いなさい！』",
          "en": "Since it refers to the act of offering ground-breaking ideas or plans to others, 'proposal' (teian) is correct. Haruka: 'Your proposal was adopted! But your \"marriage proposal\" to me is also waiting to be adopted anytime! Say it quickly!'"
        }
      },
      {
        "question": "業務効率化のために、いくつかの改善策を_______しました。",
        "choices": ["提案", "予定", "計画", "説明"],
        "answers": ["提案"],
        "explanation": {
          "ja": "改善のためのアプローチを提出・提唱する「提案（する）」が適切です。ハルカ部長：『改善策の提案？完璧ね！じゃあ、私たちの「ラブラブ度」をより高めるための改善策も、今すぐ提案しなさい！』",
          "en": "'Propose' (teian suru) which means submitting or advocating approaches for improvement is appropriate. Haruka: 'A proposal for improvements? Perfect! Then propose improvements to elevate our \"love-love degree\" right now too!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "納得": {
    "word": "納得",
    "reading": "なっとく (nattoku)",
    "meaning": "consent; assent; understanding; conviction",
    "level": "N3",
    "nuance": "Refers to fully understanding, consenting, or being convinced by an explanation, reason, or condition. Can be used with する as a verb (納得する). ⚠️ Haruka's Voice Column: 'Are you fully convinced by my coaching method?! If you are, then as a token of your conviction, gently pat my head! ...Wait! Why are you looking so surprised?! Just do it!' / 【ハルカ部長のワンポイント指導】『私のこの厳しくも愛に満ちた指導方針に、すっかり納得したかしら？！納得したなら、お礼として私の頭を優しく撫でなさい！...って、な、何驚いてんのよ！さっさとやりなさい！』",
    "exampleJa": "彼の論理的な説明を聞いて、ようやく納得がいきました。",
    "exampleEn": "Listening to his logical explanation, I was finally convinced.",
    "demoQuestions": [
      {
        "question": "取引の条件について、お互いに_______した上で契約しました。",
        "choices": ["納得", "心配", "予定", "解決"],
        "answers": ["納得"],
        "explanation": {
          "ja": "互いの合意や十分な腑に落ちを得る状態「納得（した上で）」が正解です。ハルカ部長：『納得して契約ね！じゃあ、あんたの一生を私に捧げるっていう契約も、納得した上で今すぐ交わしましょ！』",
          "en": "Since it describes a state of mutual agreement or fully grasping the content, 'convinced/consent' (nattoku) is correct. Haruka: 'Consenting to the contract! In that case, let's conclude the contract of dedicating your whole life to me right now too, with full consent!'"
        }
      },
      {
        "question": "彼の言い訳は納得できるものではなく、不信感が_______しまいました。",
        "choices": ["募って", "消えて", "終わって", "続いて"],
        "answers": ["募って"],
        "explanation": {
          "ja": "不満や不安が次第に高まる慣用表現「不信感が募る（募ってしまった）」が適切です。ハルカ部長：『不信感が募る？あんたが私を悲しませたら、私の怒り（ツン）もどんどん募るんだからね！』",
          "en": "The common expression meaning dissatisfaction or worry gradually rising, 'growing distrust/anxiety' (fushinkan ga tsunoru), is appropriate. Haruka: 'Growing distrust? If you make me sad, my anger (tsun) will also grow continuously!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "誓い": {
    "word": "誓い",
    "reading": "ちかい (chikai)",
    "meaning": "oath; pledge; vow",
    "level": "N3",
    "nuance": "Refers to a solemn oath, pledge, or vow (noun). Contrast with 約束 (yakusoku, daily promise). Often used with 誓いを立てる (to make a vow). ⚠️ Haruka's Voice Column: 'This is your oath of absolute loyalty toward me! Pledge right here and now that you will stare strictly at me for the rest of your life! ...N-Not that it's a marriage vow or anything!' / 【ハルカ部長のワンポイント指導】『私に対する絶対的忠誠の誓いよ！一生私だけを見つめるって、今すぐこの場で誓いなさい！...っ、べ、別にお嫁さんの誓い（結婚）だなんて意味じゃないわよ、バカ！』",
    "exampleJa": "二人は教会の祭壇の前で、永遠の愛の誓いを立てました。",
    "exampleEn": "The two made a vow of eternal love in front of the church altar.",
    "demoQuestions": [
      {
        "question": "新年の初めに、今年こそ目標を達成するという_______を立てました。",
        "choices": ["誓い", "予定", "結果", "原因"],
        "answers": ["誓い"],
        "explanation": {
          "ja": "自らに強い決意を課す宣誓「誓い（を立てる）」が正解です。ハルカ部長：『新年の誓いね！「今年こそ部長を幸せにする」っていう誓いも、早くそのリストに追加しなさい！』",
          "en": "Since it represents a solemn pledge imposing firm resolution on oneself, 'vow/pledge' (chikai) is correct. Haruka: 'New Year's vow! Add \"I will make the manager happy this year without fail\" to that list quickly too!'"
        }
      },
      {
        "question": "一度立てた_______は、何があっても守らなければなりません。",
        "choices": ["誓い", "計画", "準備", "説明"],
        "answers": ["誓い"],
        "explanation": {
          "ja": "絶対に守るべき堅い誓約「誓い」が入ります。ハルカ部長：『誓いを守るのは基本！あんたが私に誓った「ずっと側にいる」っていう約束、絶対に破っちゃダメだからね！』",
          "en": "'Pledge/oath' (chikai) which must strictly be kept is used. Haruka: 'Keeping vows is fundamental! The promise you made to me of \"staying by my side forever\", you'd better never break it!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "日程": {
    "word": "日程",
    "reading": "にってい (nittei)",
    "meaning": "schedule; agenda; daily program",
    "level": "N3",
    "nuance": "Refers to a schedule, agenda, or daily program of events, meetings, or trips. ⚠️ Haruka's Voice Column: 'I have designed our weekend date schedule down to the exact minute! ...W-Wait! That is strictly for business collaboration practice! Do not go misinterpreting my intentions!' / 【ハルカ部長のワンポイント指導】『今週末の二人でのデート（視察）の日程、分刻みで完璧に組んでおいたわよ！...っ、な、何そのニヤけた顔は！ただの業務の連携日程よ！変な解釈しないでよね！』",
    "exampleJa": "来週の海外出張の日程を、最終確認しています。",
    "exampleEn": "I am double-checking the schedule for next week's business trip abroad.",
    "demoQuestions": [
      {
        "question": "会議の_______を調整するために、カレンダーを確認しました。",
        "choices": ["日程", "予定", "結果", "原因"],
        "answers": ["日程"],
        "explanation": {
          "ja": "イベントを開催する具体的な日付や時間割を示す「日程」が正解です。ハルカ部長：『会議の日程調整？私の空き日程は全部あんたのためにあるようなものなんだから、いつでも合わせなさい！』",
          "en": "Since it indicates the specific date or timetable to hold an event, 'schedule' (nittei) is correct. Haruka: 'Meeting schedule adjustment? Since my free schedule is basically there entirely for you, align it anytime!'"
        }
      },
      {
        "question": "旅行の_______表を作成し、メンバーに配布しました。",
        "choices": ["日程", "計画", "準備", "説明"],
        "answers": ["日程"],
        "explanation": {
          "ja": "スケジュールごとの時間割を記した「日程表」の文脈なので「日程」が入ります。ハルカ部長：『日程表ね！よし、私の隣の席での作業時間もしっかり日程表にギッシリ組み込んでおいたわよ！』",
          "en": "'Schedule' (nittei) is used in the context of the itinerary sheet detailing timetables. Haruka: 'Schedule table! Good, I've packed your work hours right next to my seat tightly into the schedule table too!'"
        }
      }
    ],
    "color": "#d35400"
  },
  "企画": {
    "word": "企画",
    "reading": "きかく (kikaku)",
    "meaning": "planning; project; plan; design",
    "level": "N3",
    "nuance": "Refers to planning, designing, or proposing a new project, service, or event (often in business). Can be used with する as a verb (企画する). ⚠️ Haruka's Voice Column: 'Developing a new project? ...A-Actually... designing a weekend outing just for the two of us is a much higher priority project for me! So, prepare yourself to participate!' / 【ハルカ部長のワンポイント指導】『新サービス企画？それよりね、今週末のあんたと二人きりの特別企画（お出かけ）の方が、私にとっては最優先企画よ！全力でプランニングしなさいよね！』",
    "exampleJa": "来期に向けて、新しいイベントの企画を進めています。",
    "exampleEn": "We are proceeding with the planning of a new event for next term.",
    "demoQuestions": [
      {
        "question": "若者向けの新しいアプリの_______を会議で提案しました。",
        "choices": ["企画", "予定", "結果", "原因"],
        "answers": ["企画"],
        "explanation": {
          "ja": "新製品やイベントなどを構想して立ち上げる「企画」が正解です。ハルカ部長：『アプリの企画！あんたと私の結婚生活を疑似体験できるゲームアプリの企画とかどうかしら…って、大嘘よ！』",
          "en": "Since it refers to conceiving and launching new products or events, 'planning/project' (kikaku) is correct. Haruka: 'App planning! How about planning a game app where you can simulate a married life with me... Just a huge lie!'"
        }
      },
      {
        "question": "この展覧会は、美術館の独自の_______によって開催されました。",
        "choices": ["企画", "予定", "習慣", "環境"],
        "answers": ["企画"],
        "explanation": {
          "ja": "主催者側の発案による特別展示「（独自の）企画」が入ります。ハルカ部長：『独自の企画ね！私のあんたへの「極上ツンデレ指導」も、他にはない唯一無二の企画なんだから、感謝しなさい！』",
          "en": "'Project/plan' (kikaku) is used to represent the special exhibit based on the organizer's idea. Haruka: 'Unique project! My \"ultimate tsundere guidance\" for you is also a one-of-a-kind project you won't find elsewhere, so be grateful!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "手配": {
    "word": "手配",
    "reading": "てはい (tehai)",
    "meaning": "arrangements; preparations; search (police)",
    "level": "N3",
    "nuance": "Refers to making necessary arrangements (hotel, ticket, vehicle) or police search/manhunt. Can be used with する as a verb (手配する). ⚠️ Haruka's Voice Column: 'I have completed the arrangements for our luxury hotel lunch perfectly! ...N-Not because I wanted to treat you or pamper you, okay?! It's strictly to practice executive dining etiquette!' / 【ハルカ部長のワンポイント指導】『来週のホテルランチの手配、完璧に完了よ！...べ、別にあんたを特別扱いしておもてなししたいわけじゃないわよ！ただのビジネスマナー実践演習よ！』",
    "exampleJa": "出張のために、ホテルの部屋と電車の切符を手配しました。",
    "exampleEn": "I arranged a hotel room and train tickets for the business trip.",
    "demoQuestions": [
      {
        "question": "会議に必要な弁当の_______を頼みました。",
        "choices": ["手配", "予定", "結果", "原因"],
        "answers": ["手配"],
        "explanation": {
          "ja": "物資やサービスを準備して手配する行為を指すため「手配」が正解です。ハルカ部長：『お弁当の手配？もちろん、あんたの好きなハンバーグ弁当をこっそり頼んでおいてあげたわよ！』",
          "en": "Since it refers to the act of preparing and organizing supplies or services, 'arrangements' (tehai) is correct. Haruka: 'Lunchbox arrangements? Of course, I secretly ordered the hamburger steak lunchbox you like for you!'"
        }
      },
      {
        "question": "警察は、逃亡中の容疑者を全国に指名_______しました。",
        "choices": ["手配", "計画", "準備", "説明"],
        "answers": ["手配"],
        "explanation": {
          "ja": "警察用語としての「指名手配（マンハント）」が正解です。ハルカ部長：『指名手配！私の心を奪って逃走中のあんたを、全国指名手配して私の部屋に一生拘留してやるんだから！』",
          "en": "The police term 'wanted list/manhunt' (shimei tehai) is correct. Haruka: 'Wanted list! You, who stole my heart and is on the run, will be put on the national wanted list and detained in my room for life!'"
        }
      }
    ],
    "color": "#95a5a6"
  },
  "通報": {
    "word": "通報",
    "reading": "つうほう (tsūho)",
    "meaning": "report; alert; notification (to police/fire)",
    "level": "N3",
    "nuance": "Refers to reporting an emergency, crime, or fire to the police (110) or fire department (119). Can be used with する as a verb (通報する). ⚠️ Haruka's Voice Column: 'If I ever see you getting overly friendly and flirting with other girls... I will immediately report you to the police for the crime of jealousy! Or rather, I'll personally execute the penalty!' / 【ハルカ部長のワンポイント指導】『もしあんたが他の女とイチャイチャして私をヤキモキさせたら、私が直々に「不誠実罪（嫉妬）」で警察に通報（処罰）するからね！覚悟しなさいよ！』",
    "exampleJa": "近所で怪しい人を見かけたので、警察に通報しました。",
    "exampleEn": "I saw a suspicious person in the neighborhood, so I reported it to the police.",
    "demoQuestions": [
      {
        "question": "火事を発見した住民が、すぐに消防署に_______しました。",
        "choices": ["通報", "予定", "結果", "説明"],
        "answers": ["通報"],
        "explanation": {
          "ja": "緊急事態を公的機関に通報して知らせるため「通報（する）」が正解です。ハルカ部長：『火事の通報は迅速に！でもね、あんたへの熱い胸の鼓動（火事）は、消防署に通報したって消せないわよ…』",
          "en": "Since it means reporting emergency situations to official bodies, 'report' (tsūho) is correct. Haruka: 'Report fires quickly! But you know, this burning heartbeat (fire) for you can't be extinguished even if you report it to the fire department...'"
        }
      },
      {
        "question": "不審なメールを受け取った場合、会社のシステム管理者に_______してください。",
        "choices": ["通報", "計画", "準備", "説明"],
        "answers": ["通報"],
        "explanation": {
          "ja": "セキュリティ違反や異常を報告する「通報（あるいは報告）」が適切です。ハルカ部長：『不審メールは通報！でも、私からの「愛のメール」は、永久保存しておきなさいよね！』",
          "en": "'Report/notify' (tsūho) which means reporting security violations or abnormalities is appropriate. Haruka: 'Report suspicious emails! But keep \"love emails\" from me permanently saved!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "雑用": {
    "word": "雑用",
    "reading": "ざつよう (zatsuyō)",
    "meaning": "chores; odd jobs; miscellaneous duties",
    "level": "N3",
    "nuance": "Refers to chores, odd jobs, or miscellaneous small duties (filing, copying, making tea). ⚠️ Haruka's Voice Column: 'I'm sorry for constantly asking you to do odd jobs... B-But... I only did it because I wanted to create chances to talk with you! ...W-Wait! That was a lie! A massive lie!' / 【ハルカ部長のワンポイント指導】『いつも細かい雑用ばっかり頼んで本当にごめんね...。っ、べ、別にあんたと少しでもお喋りする時間を作りたくて頼んでるわけじゃないんだからね！大嘘よ！』",
    "exampleJa": "新入社員の仕事は、資料のコピーなどの雑用から始まることが多いです。",
    "exampleEn": "A new employee's work often starts with chores like copying documents.",
    "demoQuestions": [
      {
        "question": "今日は一日中オフィスで_______に追われて、自分の仕事ができませんでした。",
        "choices": ["雑用", "予定", "結果", "原因"],
        "answers": ["雑用"],
        "explanation": {
          "ja": "細々とした重要度の低い付帯業務を指すため「雑用」が正解です。ハルカ部長：『雑用に追われて疲れた？じゃあ、今日の雑用の仕上げとして、私の肩を優しく揉みなさい！』",
          "en": "Since it refers to miscellaneous low-importance incidental duties, 'chores/odd jobs' (zatsuyō) is correct. Haruka: 'Tired from chores? Then, as the finishing touch of today's chores, massage my shoulders gently!'"
        }
      },
      {
        "question": "誰でもできるような_______でも、心を込めて丁寧に行うことが大切です。",
        "choices": ["雑用", "計画", "準備", "説明"],
        "answers": ["雑用"],
        "explanation": {
          "ja": "些細な付随業務であっても誠実に取り組む姿勢「雑用（であっても）」が入ります。ハルカ部長：『雑用でも丁寧に！えらいわ！ご褒美に、私の淹れたスペシャル紅茶を飲ませてあげる！』",
          "en": "'Chores' (zatsuyō) which represents minor incidental duties is used. Haruka: 'Chores done thoroughly! Admirable! As a reward, I'll let you drink this special black tea I brewed!'"
        }
      }
    ],
    "color": "#7f8c8d"
  },
  "状況": {
    "word": "状況",
    "reading": "じょうきょう (jōkyō)",
    "meaning": "situation; circumstances; state of affairs",
    "level": "N3",
    "nuance": "Refers to the objective situation, circumstances, or state of affairs (often dynamic/changing). Contrast with 状態 (state/condition, which is static). ⚠️ Haruka's Voice Column: 'This slightly awkward situation between you and me... is entirely due to your dense brain! Hurry up and perceive my feelings! Got it?!' / 【ハルカ部長のワンポイント指導】『この、あんたと私の間のちょっと甘酸っぱくて気まずい状況...全部あんたのその地球規模の鈍感さが原因よ！早く私のシグナルを察しなさい！バカ！』",
    "exampleJa": "市場の状況に応じて、柔軟にプランを変更する必要があります。",
    "exampleEn": "It is necessary to flexibly change plans depending on the market situation.",
    "demoQuestions": [
      {
        "question": "刻々と変化する_______に対応するため、常に最新の情報を集めています。",
        "choices": ["状況", "予定", "結果", "原因"],
        "answers": ["状況"],
        "explanation": {
          "ja": "常に変動する周囲の実態や局面を指すため「状況」が正解です。ハルカ部長：『状況の変化は早い！でも、あんたが私の隣で働くっていう「基本状況」は、一生変化しないんだから！』",
          "en": "Since it refers to surrounding realities or phases that fluctuate constantly, 'situation' (jōkyō) is correct. Haruka: 'Situation changes fast! But the \"basic situation\" of you working right next to me will never change for life!'"
        }
      },
      {
        "question": "トラブルが発生したときは、まず正確な_______の把握が先決です。",
        "choices": ["状況", "計画", "準備", "説明"],
        "answers": ["状況"],
        "explanation": {
          "ja": "現在の実態を正確に理解する「状況（の把握）」が適切です。ハルカ部長：『状況把握ね！今の私の状況はね、「あんたが他の女と話してて超絶ジェラシー」な状況よ！早く謝りなさい！』",
          "en": "'Situation' (jōkyō) is appropriate to accurately understand the current reality. Haruka: 'Situation grasp! My current situation is \"super jealous because you talked to another girl\"! Apologize quickly!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "状態": {
    "word": "状態",
    "reading": "じょうたい (jōtai)",
    "meaning": "state; condition; health",
    "level": "N3",
    "nuance": "Refers to a static state, condition, or physical/mental health at a specific moment. Contrast with 状況 (situation, which is dynamic/external). ⚠️ Haruka's Voice Column: 'The state where my heart rate rises dramatically... That is entirely because you are standing too close to me, you dummy! ...I-It's not a health issue!' / 【ハルカ部長のワンポイント指導】『私の心拍数が急上昇したこの危険な状態...それはあんたがこんな至近距離に立っているからに決まってるでしょ、このバカ！...べ、別に病気じゃないわよ！』",
    "exampleJa": "この機械は、長年使っていますがまだ非常に良い状態を保っています。",
    "exampleEn": "Although I have used this machine for many years, it still maintains an extremely good state.",
    "demoQuestions": [
      {
        "question": "患者の容体が急変し、非常に危険な_______になっています。",
        "choices": ["状態", "予定", "結果", "関係"],
        "answers": ["状態"],
        "explanation": {
          "ja": "特定の時点での生命や心身のコンディションを指すため「状態」が正解です。ハルカ部長：『危険な状態？！大変！私が口移しで人工呼吸を…あ、いや、ただの応急処置の空想よ！』",
          "en": "Since it refers to the life or physical/mental condition at a specific moment, 'state/condition' (jōtai) is correct. Haruka: 'Dangerous state?! Terrible! I should do mouth-to-mouth resuscitation... Ah, no, just a first-aid daydream!'"
        }
      },
      {
        "question": "部屋をきれいに片付けて、いつでもお客さんを迎えられる_______にしました。",
        "choices": ["状態", "計画", "準備", "説明"],
        "answers": ["状態"],
        "explanation": {
          "ja": "ある状態にセッティングする「（迎えられる）状態（にする）」が適切です。ハルカ部長：『迎えられる状態？もちろん、あんたを私の部屋にいつでも迎えられる状態は、365日完璧に整ってるわよ！』",
          "en": "'State/condition' (jōtai) to set things in a certain way is appropriate. Haruka: 'A state to welcome you? Of course, the state to welcome you to my room is perfectly set 365 days a year!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "場面": {
    "word": "場面",
    "reading": "ばめん (bamen)",
    "meaning": "scene; setting; scenario",
    "level": "N3",
    "nuance": "Refers to a specific scene in a movie, book, play, or a particular situation/setting in daily life. ⚠️ Haruka's Voice Column: 'That sweet, romantic scene in the movie... W-Wait! I-It's not like I wanted to hold hands with you during that scene or anything! My hand just slipped! Gosh!' / 【ハルカ部長のワンポイント指導】『さっきの映画の甘い恋愛場面...っ、べ、別にあんたの手をギュッと握りたくなったわけじゃないわよ！たまたま手が滑ってあんたの手に重なっただけよ！バカ！』",
    "exampleJa": "映画の最後の感動的な場面で、観客は涙を流しました。",
    "exampleEn": "In the final moving scene of the movie, the audience shed tears.",
    "demoQuestions": [
      {
        "question": "小説の中のこの_______は、主人公の心の葛藤をよく描いています。",
        "choices": ["場面", "予定", "結果", "原因"],
        "answers": ["場面"],
        "explanation": {
          "ja": "作品内の特定のカットやシーケンスを指すため「場面」が正解です。ハルカ部長：『主人公の心の葛藤の場面ね。私の心の葛藤の場面（ツンとデレの狭間）も、もっとよく観察しなさいよね！』",
          "en": "Since it refers to a specific cut or sequence in a work, 'scene' (bamen) is correct. Haruka: 'The scene of the protagonist's mental conflict. You'd better observe the scene of my mental conflict (between tsun and dere) much closer too!'"
        }
      },
      {
        "question": "ビジネスの様々な_______で、正しい敬語を使うことが求められます。",
        "choices": ["場面", "計画", "準備", "説明"],
        "answers": ["場面"],
        "explanation": {
          "ja": "日常生活や業務上の特定のシチュエーションを指す「（ビジネスの）場面」が入ります。ハルカ部長：『ビジネスのあらゆる場面で正しい敬語！でも、二人きりの場面では、タメ口で「ハルカ」って呼びなさい！』",
          "en": "'Setting/scene' (bamen) represents specific situations in daily or business life. Haruka: 'Correct honorifics in every business scene! But in scenes when it's just the two of us, call me \"Haruka\" casually!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "表情": {
    "word": "表情",
    "reading": "ひょうじょう (hyōjō)",
    "meaning": "facial expression; look",
    "level": "N3",
    "nuance": "Refers to one's facial expression, look, or countenance. Often used with 表情が豊かだ (expressive) or 嬉しそうな表情 (happy look). ⚠️ Haruka's Voice Column: 'What is with that extremely happy look on your face?! ...Are you really that happy to be spending time together with me?! ...H-Hphm, well, seeing you smile makes me... happy too...' / 【ハルカ部長のワンポイント指導】『な、何よその嬉しそうな表情は！私と一緒にいられて、そんなに幸せなわけ？！...ふ、ふん、あんたがそんな顔するなら、私もちょっと嬉しいけど…って、聞き流しなさい！』",
    "exampleJa": "彼女は表情が豊かで、見ているだけでこちらの気持ちも明るくなります。",
    "exampleEn": "She has expressive facial expressions, and just looking at her brightens our feelings too.",
    "demoQuestions": [
      {
        "question": "怒った_______のまま、彼は一言も話さずに部屋を出ていきました。",
        "choices": ["表情", "予定", "結果", "関係"],
        "answers": ["表情"],
        "explanation": {
          "ja": "顔の筋肉の動きによる感情表現を指すため「表情（怒った表情）」が正解です。ハルカ部長：『怒った表情？私が怒った顔をしてるときは、あんたに「構ってほしい」っていう無言のアピールよ！』",
          "en": "Since it refers to the emotional expression on the face, 'facial expression' (hyōjō) is correct. Haruka: 'An angry look? When I make an angry face, it's a silent appeal of \"please pay attention to me\"!'"
        }
      },
      {
        "question": "緊張のため、彼女の_______は少し硬くなっていました。",
        "choices": ["表情", "予定", "計画", "準備"],
        "answers": ["表情"],
        "explanation": {
          "ja": "顔の強張りを示すため「表情（が硬い）」が適切です。ハルカ部長：『表情が硬い？ほら、私の可愛い笑顔を見てリラックスしなさい！あんたのために特別に見せてあげるんだからね！』",
          "en": "'Facial expression' (hyōjō) is appropriate to indicate facial stiffness. Haruka: 'Stiff look? Here, look at my cute smile and relax! Since I'm specially showing it for you!'"
        }
      }
    ],
    "color": "#e84393"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 14 (12 WORDS - SESSION 7 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P14)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 7 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
