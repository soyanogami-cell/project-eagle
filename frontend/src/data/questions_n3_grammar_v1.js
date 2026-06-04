// src/data/questions_n3_grammar_v1.js
// JLPT N3 Grammar Clusters Vol.1: 意味別文法（原因・推量・可能性の表現）
// [The Ultimate Adaptive Structure] - ニュアンス解説・リカバリー罠問題・シナリオ属性・4択データ付き

export const n3_grammar_v1 = [
    // --- 1. 良い結果の原因：「おかげで」 ---
    {
        id: "n3_g1_001",
        type: "grammar_adaptive",
        baseGrammar: "〜おかげで",
        scenarioCategory: "business_thanks",
        audioKey: "voice_n3_thanks_01",
        japanese: "このプロジェクトが大成功したのは、チームの皆様の協力の（　　　）。",
        hiragana: "このプロジェクトがだいせいこうしたのは、チームのみなさまのきょうりょくの（　　　）。",
        english: "The reason this project was a huge success is thanks to the cooperation of everyone on the team.",
        options: ["おかげです", "せいです", "からには", "はずです"], // UI表示用の4択
        correct: "おかげです", // UI判定用の正解
        distractors: {
            "せいです": {
                followUpQuestionId: "n3_g1_001_followup_seide",

                nuanceExplanation: "💡 'せいです' can also express a reason, but it's actually only used for [bad results]! Since this is a great result ('huge success'), choosing 'おかげです' will perfectly convey your positive feelings!",
            },
            "からには": {
                nuanceExplanation: "💡 'からには' means 'Now that...'. You can't end a sentence with '協力のからには'! It is grammatically incorrect."
            },
            "はずです": {
                nuanceExplanation: "💡 Close! '〜はずです' expresses a strong guess ('must be'), so it doesn't quite work when explaining the reason for something that has already happened."
            }
        }
    ,
        "explanation": { "en": "The grammar pattern \"～おかげで\" (okage de) expresses gratitude or attributes a positive outcome to a specific cause, person, or fortunate circumstance. It means \"thanks to\" or \"because of\" (in a good way), indicating that the preceding action or condition led to a favorable result. It often carries a nuance of appreciation for the good consequence.", "ja": "良い結果になった原因を表します。前の事柄のおかげで、良い結果が得られたという感謝の気持ちを含みます。「～のおかげで～になった」という構造です。" }},

    // --- 2. 悪い結果の原因：「せいで」 ---
    {
        id: "n3_g1_002",
        type: "grammar_adaptive",
        baseGrammar: "〜せいで",
        scenarioCategory: "daily_trouble",
        audioKey: "voice_n3_trouble_01",
        japanese: "昨日、冷たいジュースをたくさん飲んだ（　　　）、今日はお腹が痛い。",
        hiragana: "きのう、つめたいジュースをたくさんのんだ（　　　）、きょうはおなかがいたい。",
        english: "Because I drank a lot of cold juice yesterday, my stomach aches today.",
        options: ["せいで", "おかげで", "からには", "ままに"],
        correct: "せいで",
        distractors: {
            "おかげで": {
                followUpQuestionId: "n3_g1_002_followup_seide",

                nuanceExplanation: "💡 You got the opposite meaning, but great observation! 'おかげで' is used for [good results], so when dealing with a negative situation like a 'stomachache', we should use 'せいで'."
            },
            "からには": {
                nuanceExplanation: "💡 If you use 'からには', it sounds like a weird determination: 'Since I drank cold juice, I'll see this through to the end!' haha. For physiological results like a stomachache, 'せいで' is a perfect fit!"
            },
            "ままに": {
                nuanceExplanation: "💡 This means 'to leave it as it is', so it doesn't really connect as the reason for getting a stomachache."
            }
        }
    ,
        "explanation": { "en": "The grammar pattern \"～せいで\" (sei de) is used to indicate that a specific cause or action led to an undesirable or negative result. It means \"because of\" or \"due to,\" often implying blame or regret for the unfortunate outcome. It\'s typically used when expressing a negative consequence caused by an external factor or someone\'s mistake.", "ja": "悪い結果になった原因を表します。前の事柄が原因で、望ましくない結果になったことを示し、不満や非難のニュアンスを含みます。「～のせいで～になった」という構造です。" }},

    // --- 3. 強い推量・確信：「に違いない」 ---
    {
        id: "n3_g1_003",
        type: "grammar_adaptive",
        baseGrammar: "〜に違いない",
        scenarioCategory: "office_detective",
        audioKey: "voice_n3_detective_01",
        japanese: "机の上に山田さんのカバンが置かれたままになっている。彼はまだ会社にいる（　　　）。",
        hiragana: "つくえのうえにやまださんのカバンがおかれたままになっている。かれはまだかいしゃにいる（　　　）。",
        english: "Yamada's bag is still on his desk. He must definitely still be in the office.",
        options: ["に違いない", "わけがない", "べきだ", "のはずだ"],
        correct: "に違いない",
        distractors: {
            "わけがない": {
                followUpQuestionId: "n3_g1_003_followup_wake",

                nuanceExplanation: "💡 This is a strong denial meaning 'there is no way'. It's a bit contradictory to say 'there is no way he's here' when his bag is right there on the desk!",
            },
            "べきだ": {
                nuanceExplanation: "💡 This expresses an obligation (should/must). Let's deduce his location like a detective using 'に違いない' (must be) based on the clue of his bag, instead of giving him an obligation!"
            },
            "のはずだ": {
                nuanceExplanation: "💡 The meaning is perfect! But there's a strict Japanese rule: verbs (いる) connect directly to 'はずだ' without 'の'. If it were just 'いるはずだ', you would be totally right!"
            }
        }
    ,
        "explanation": { "en": "The pattern \"～はずだ\" (hazu da) expresses a strong expectation or assumption based on logical reasoning, information, or common sense. It means \"must be\" or \"should be,\" indicating a high probability that something is true or will happen. The speaker has confidence in their deduction, often due to available evidence.", "ja": "根拠や情報に基づいて、高い確率でそうだろうと推測する時に使います。客観的な状況や常識から考えて、当然そうなるはずだという確信を表します。" }},

    // --- 4. 客観的推測・予定：「はずだ」 ---
    {
        id: "n3_g1_004",
        type: "grammar_adaptive",
        baseGrammar: "〜はずだ",
        scenarioCategory: "travel_schedule",
        audioKey: "voice_n3_travel_01",
        japanese: "時刻表によると、次の電車は15時30分に到着する（　　　）。",
        hiragana: "じこくひょうによると、つぎのでんしゃは15じ30ぷんにとうちゃくする（　　　）。",
        english: "According to the timetable, the next train is supposed to arrive at 15:30.",
        options: ["はずだ", "くせに", "べきだ", "たびに"],
        correct: "はずだ",
        distractors: {
            "くせに": {
                followUpQuestionId: "n3_g1_004_followup_hazuda",

                nuanceExplanation: "💡 '到着するくせに' (Even though it arrives...) implies you are angry at the train for arriving! haha."
            },
            "べきだ": {
                nuanceExplanation: "💡 If you use 'べきだ' (obligation) for a train schedule, it sounds like you're scolding the train haha. For objective schedules, 'はずだ' is the most natural choice."
            },
            "たびに": {
                nuanceExplanation: "💡 '到着するたびに' means 'Every time it arrives'. The sentence specifies ONE upcoming train at 15:30, not a recurring event."
            }
        }
    ,
        "explanation": { "en": "The grammar pattern \"～ことになっている\" (koto ni natte iru) indicates that something is decided, arranged, or an established rule or custom. It means \"it has been decided that,\" \"it is supposed to be,\" or \"it is a rule that.\" This pattern refers to external arrangements, schedules, or decisions made by others, rather than the speaker\'s personal intentions.", "ja": "規則、習慣、予定、決定などによって「～することになっている」状態を表します。個人的な意志ではなく、外部によって決められた事柄について使われます。" }},

    // --- 5. 目的：「〜ために」vs 意志を伴わない「〜ように」 ---
    {
        id: "n3_g1_005",
        type: "grammar_adaptive",
        baseGrammar: "〜ために/〜ように",
        scenarioCategory: "personal_goal",
        audioKey: "voice_n3_goal_01",
        japanese: "将来、自分の会社を（　　　）、毎日経営についての勉強をしています。",
        hiragana: "しょうらい、じぶんのかいしゃを（　　　）、まいにちけいえいについてのべんきょうをしています。",
        english: "I am studying business management every day in order to start my own company in the future.",
        options: ["作るために", "作るように", "作るからには", "作るおかげで"],
        correct: "作るために",
        distractors: {
            "作るように": {
                followUpQuestionId: "n3_g1_005_followup_youni",

                nuanceExplanation: "💡 So close! '〜ように' is used for things you can't control with your own will (like 'so that I can hear'). For a strong personal determination like 'I want to start a company!', use '〜ために'.",
            },
            "作るからには": {
                nuanceExplanation: "💡 This is used when making a firm resolution, like 'Since I'm starting a company, I'll work hard until the end!'. When stating an action taken for a future goal, '〜ために' sounds much cleaner."
            },
            "作るおかげで": {
                nuanceExplanation: "💡 Since you haven't started the company yet, you can't use 'おかげで', which implies a good result has already happened. Keep working hard toward your future dream!"
            }
        }
    ,
        "explanation": { "en": "The grammar pattern \"～ために\" (tame ni) is used to express the purpose or goal of an action. It means \"in order to\" or \"for the purpose of.\" The action described in the main clause is performed with the aim of achieving what is stated before \"ために.\" It clarifies the reason for an action.", "ja": "目的や目標を達成するために、その行為を行うことを表します。前の動詞の目的を達成するための手段や努力であることを示します。" }},

    // --- 6. 後悔の原因：「〜ばかりに」 ---
    {
        id: "n3_g1_006",
        type: "grammar_adaptive",
        baseGrammar: "〜ばかりに",
        scenarioCategory: "daily_trouble",
        audioKey: "voice_n3_trouble_02",
        japanese: "パスポートを家に忘れた（　　　）、飛行機に乗れなかった。",
        hiragana: "パスポートをいえにわすれた（　　　）、ひこうきにのれなかった。",
        english: "Simply because I forgot my passport at home, I couldn't board the flight.",
        options: ["ばかりに", "おかげで", "からには", "ことだから"],
        correct: "ばかりに",
        distractors: {
            "おかげで": {
                followUpQuestionId: "n3_g1_006_followup_kotodakara",

                nuanceExplanation: "💡 Missing your flight because you forgot your passport is a huge emergency! 'おかげで' is used for positive results (like being lucky), so it's inappropriate here."
            },
            "からには": {
                nuanceExplanation: "💡 If you use this, it sounds like a weird determination: 'Since I forgot it, I'm never flying again!' haha. Remember to use '〜ばかりに' when expressing strong regret!"
            },
            "ことだから": {
                nuanceExplanation: "💡 This is used when guessing based on someone else's personality ('Knowing him...'). For your own mistakes, '〜ばかりに' perfectly captures that feeling of regret!",
                followUpQuestionId: "n3_g1_006_followup_kotodakara"
            }
        }
    ,
        "explanation": { "en": "The grammar pattern \"～ばかりに\" (bakari ni) emphasizes that a certain action or situation, often a trivial one, led to an undesirable or unfortunate outcome. It means \"simply because\" or \"precisely because,\" highlighting the direct and often unexpected negative consequence of a specific cause. It often implies regret or surprise regarding the result.", "ja": "ある原因のせいで、予想外の悪い結果になってしまったことを強調します。後悔や残念な気持ちを表すことが多いです。意外な結果の原因を述べます。" }},

    // --- 7. 性格や傾向からの推測：「〜ことだから」 ---
    {
        id: "n3_g1_007",
        type: "grammar_adaptive",
        baseGrammar: "〜ことだから",
        scenarioCategory: "office_friends",
        audioKey: "voice_n3_friends_01",
        japanese: "真面目な山田さんの（　　　）、どんな仕事でもきちんとやり遂げるでしょう。",
        hiragana: "まじめなやまださんの（　　　）、どんなしごとでもきちんとやりとげるでしょう。",
        english: "Knowing how serious Yamada is, he will surely get any job done properly.",
        options: ["ことだから", "からには", "だけあって", "せいで"],
        correct: "ことだから",
        distractors: {
            "からには": {
                followUpQuestionId: "n3_g1_007_followup_karaniwa",

                nuanceExplanation: "💡 This makes perfect sense if you want to say, 'Since it's Yamada, he will probably get it done.' However, there is a tricky rule: you cannot connect this to Noun + 'の' (山田さんの)! The correct answer is '〜のことだから'.",
            },
            "だけあって": {
                nuanceExplanation: "💡 This is used to evaluate something that has already happened (e.g., 'As expected of a high-class restaurant, it's delicious'). It cannot be used for a future guess like '〜でしょう'."
            },
            "せいで": {
                nuanceExplanation: "💡 'せいで' is only used for BAD outcomes! 'Getting the job done properly' is a purely good thing, so if you use 'せいで', it sounds like you hate the fact that he's doing a good job! haha."
            }
        }
    ,
        "explanation": { "en": "The grammar pattern \"～ことだから\" (koto dakara) is used to make a prediction or an assumption about a person\'s actions or behavior, based on their known character or typical traits. It means \"knowing (someone\'s personality)\" or \"because it\'s (someone like that),\" implying that the outcome is natural given their nature.", "ja": "その人の性格や特徴から考えて、当然そうなるだろうと推測する時に使います。その人ならきっとこうするだろう、という予測を立てる表現です。" }},

    // --- 8. 評価の理由：「〜だけあって」 ---
    {
        id: "n3_g1_008",
        type: "grammar_adaptive",
        baseGrammar: "〜だけあって",
        scenarioCategory: "daily_praise",
        audioKey: "voice_n3_praise_01",
        japanese: "このレストランは高級店な（　　　）、料理の味もサービスも素晴らしい。",
        hiragana: "このレストランはこうきゅうてんな（　　　）、りょうりのあじもサービスもすばらしい。",
        english: "As expected of a high-class restaurant, both the taste of the food and the service are wonderful.",
        options: ["だけあって", "からには", "ことだから", "せいで"],
        correct: "だけあって",
        distractors: {
            "からには": {
                followUpQuestionId: "n3_g1_008_followup_dakeatte",

                nuanceExplanation: "💡 This connects to determination ('I intend to do~'), so it doesn't quite fit the evaluation that 'the food is wonderful'."
            },
            "ことだから": {
                nuanceExplanation: "💡 This connects to Noun + 'の' (e.g., 'あの人のことだから'). It cannot connect to a Na-adjective like '高級店な'. Great thought process though!"
            },
            "せいで": {
                nuanceExplanation: "💡 'せいで' is only used for bad outcomes, so it's a bit of a waste to use it for such a wonderful evaluation!"
            }
        }
    ,
        "explanation": { "en": "The grammar pattern \"～だけあって\" (dake atte) means \"as expected of\" or \"precisely because.\" It is used to express that a certain outcome, quality, or result is natural and justified given a particular condition, qualification, or reputation. It often conveys a sense of confirmation or satisfaction, acknowledging that something lives up to its name.", "ja": "前の事柄が理由であるから、当然の結果だ、期待通りだ、と評価する時に使います。評判や期待に相応しい結果であることを表す表現です。" }},

    // --- 9. 決意・義務の理由：「〜からには」 ---
    {
        id: "n3_g1_009",
        type: "grammar_adaptive",
        baseGrammar: "〜からには",
        scenarioCategory: "personal_goal",
        audioKey: "voice_n3_goal_02",
        japanese: "プロジェクトのリーダーを引き受けた（　　　）、最後まで責任を持って頑張るつもりだ。",
        hiragana: "プロジェクトのリーダーをひきうけた（　　　）、さいごまでせきにんをもってがんばるつもりだ。",
        english: "Now that I have accepted the position of project leader, I intend to take responsibility and do my best until the end.",
        options: ["からには", "おかげで", "ばかりに", "ことだから"],
        correct: "からには",
        distractors: {
            "おかげで": {
                followUpQuestionId: "n3_g1_009_followup_karaniwa",

                nuanceExplanation: "💡 'おかげで' is an expression of gratitude, so it doesn't really fit when trying to show off your own passionate determination of 'I will do my best until the end!'."
            },
            "ばかりに": {
                nuanceExplanation: "💡 This expresses strong regret for a bad outcome, so it has poor compatibility with positive, forward-looking words like '頑張るつもりだ' (I intend to do my best)."
            },
            "ことだから": {
                nuanceExplanation: "💡 This is used when guessing based on someone else's personality. You can't use it for a determination where you are the subject!"
            }
        }
    ,
        "explanation": { "en": "The grammar pattern \"～からには\" (kara ni wa) means \"now that,\" \"since,\" or \"as long as.\" It expresses a strong sense of determination, obligation, or responsibility once a certain condition or situation has been established. It implies that a logical consequence or a firm commitment must follow, given the initial premise.", "ja": "「～という条件が成立した以上、当然～する」という強い決意や義務を表します。ある状況になったからには、それに伴う責任や覚悟を示す表現です。" }},

    // --- 10. 硬い原因・理由：「〜につき」 ---
    {
        id: "n3_g1_010",
        type: "grammar_adaptive",
        baseGrammar: "〜につき",
        scenarioCategory: "public_notice",
        audioKey: "voice_n3_notice_01",
        japanese: "【張り紙】店内改装（　　　）、本日は休業とさせていただきます。",
        hiragana: "【はりがみ】てんないかいそう（　　　）、ほんじつはきゅうぎょうとさせていただきます。",
        english: "[Notice] Due to interior renovations, we will be closed today.",
        options: ["につき", "ために", "せいで", "からには"],
        correct: "につき",
        distractors: {
            "ために": {
                followUpQuestionId: "n3_g1_010_followup_nitsuki",

                nuanceExplanation: "💡 Close! But to use 'ために' with a Noun, you need 'の' (店内改装のために). Since 'の' isn't there, we use 'につき' which connects directly to the noun!"
            },
            "せいで": {
                nuanceExplanation: "💡 If you use 'せいで', it sounds like the store owner is complaining about their own renovations! 'につき' is the polite business term used here."
            },
            "からには": {
                nuanceExplanation: "💡 This implies determination ('Since we are renovating, we will absolutely close!'). It's too dramatic for a calm signboard announcement haha."
            }
        }
    ,
        "explanation": { "en": "The grammar pattern \"～につき\" (ni tsuki) is a formal expression meaning \"due to\" or \"because of.\" It is commonly used in written notices, announcements, and official documents to state a reason for an action, closure, or change. It\'s more formal than \"～ので\" or \"～ため,\" often found in public information.", "ja": "フォーマルな場面で、理由や原因を表します。主に張り紙や通知などの文書で使われ、「～のために」という意味合いで使われます。" }},

    // --- 11. ネガティブな可能性：「〜恐れがある/かねない」 ---
    {
        id: "n3_g1_011",
        type: "grammar_adaptive",
        baseGrammar: "〜恐れがある",
        scenarioCategory: "news_weather",
        audioKey: "voice_n3_news_01",
        japanese: "台風が近づいているため、明日の朝は電車が止まる（　　　）。",
        hiragana: "たいふうがちかづいているため、あしたのあさはでんしゃがとまる（　　　）。",
        english: "Because a typhoon is approaching, there is a fear/risk that the trains will stop tomorrow morning.",
        options: ["恐れがある", "っぱなしで", "はずがない", "かねない"],
        correct: "恐れがある",
        distractors: {
            "かねない": {
                followUpQuestionId: "n3_g1_011_followup_kanenai",

                nuanceExplanation: "💡 You've perfectly understood that it's a negative prediction! However, 'かねない' connects to the [V-masu stem] (止まりかねない), while '恐れがある' connects to the [dictionary form] (止まる恐れがある). It's a tricky grammar rule!",
            },
            "っぱなしで": {
                nuanceExplanation: "💡 '止まるっぱなしで' is grammatically incorrect! 'っぱなし' connects to the masu-stem (止まりっぱなし). Also, it doesn't fit the predictive nature of the sentence."
            },
            "はずがない": {
                nuanceExplanation: "💡 This means 'There's no way it will stop'. If a typhoon is coming, you definitely wouldn't say that!"
            }
        }
    ,
        "explanation": { "en": "The grammar pattern \"～おそれがある\" (osore ga aru) means \"there is a fear/risk that\" or \"there is a danger of.\" It expresses concern or warning about a potential negative outcome or undesirable situation. It is commonly used in news reports, warnings, or formal contexts to indicate a possible future problem.", "ja": "悪い事態になる可能性があり、心配だという時に使います。ニュースや警告などで、ある行動や状況が引き起こすかもしれない危険性を示します。" }},

    // --- 12. 個人の悪習慣からのネガティブ予測：「〜かねない」 ---
    {
        id: "n3_g1_012",
        type: "grammar_adaptive",
        baseGrammar: "〜かねない",
        scenarioCategory: "daily_warning",
        audioKey: "voice_n3_warning_01",
        japanese: "毎日カップラーメンばかり食べていたら、いつか病気になり（　　　）。",
        hiragana: "まいにちカップラーメンばかりたべていたら、いつかびょうきになり（　　　）。",
        english: "If you keep eating nothing but cup ramen every day, you might end up getting sick someday.",
        options: ["かねない", "恐れがある", "っこない", "はずだ"],
        correct: "かねない",
        distractors: {
            "恐れがある": {
                followUpQuestionId: "n3_g1_012_followup_kanenai",

                nuanceExplanation: "💡 '恐れがある' is a formal term used in news and public warnings. When you are warning a friend casually about their bad habits, '〜かねない' is the perfect fit!"
            },
            "っこない": {
                nuanceExplanation: "💡 'っこない' means 'There is absolutely no way'. So '病気になりっこない' would mean 'You will never get sick!' - which is the opposite of a warning!"
            },
            "はずだ": {
                nuanceExplanation: "💡 Using 'はずだ' sounds like you are objectively predicting 'You are definitely going to get sick based on my deduction'. 'かねない' carries more of a worried 'might happen' nuance."
            }
        }
    ,
        "explanation": { "en": "The grammar pattern \"～かねない\" (kane nai) expresses a negative possibility or risk, meaning \"might end up\" or \"could possibly.\" It suggests that an undesirable outcome is likely to happen if a certain action or situation continues. It often conveys a warning or concern about potential harmful consequences.", "ja": "悪い結果になる可能性がある、～するかもしれない、と危惧を表す時に使います。その行動を続けると、良くない結果を招くかもしれないという警告です。" }},

    // --- 13. 強い否定と疑念：「〜はずがない/わけがない」 ---
    {
        id: "n3_g1_013",
        type: "grammar_adaptive",
        baseGrammar: "〜はずがない",
        scenarioCategory: "daily_doubt",
        audioKey: "voice_n3_doubt_01",
        japanese: "あんなに真面目な彼が、嘘をつく（　　　）。何かの間違いだ。",
        hiragana: "あんなにまじめなかれが、うそをつく（　　　）。なにかのまちがいだ。",
        english: "There is no way that such a serious person like him would lie. Must be some mistake.",
        options: ["はずがない", "に決まっている", "恐れがある", "わけだ"],
        correct: "はずがない",
        distractors: {
            "に決まっている": {
                followUpQuestionId: "n3_g1_013_followup_nikimatteiru",

                nuanceExplanation: "💡 This means 'he is definitely lying' (strong conviction). But the speaker says 'He is so serious', so they believe he is NOT lying. Let's use 'はずがない' (there is no way).",
            },
            "恐れがある": {
                nuanceExplanation: "💡 This is a formal news term. You wouldn't use it casually to defend a friend!"
            },
            "わけだ": {
                nuanceExplanation: "💡 '嘘をつくわけだ' means 'No wonder he is lying'. If you say this, you are agreeing that he is a liar!"
            }
        }
    ,
        "explanation": { "en": "The grammar pattern \"～わけがない\" (wake ga nai) expresses a strong denial or conviction that something is impossible or cannot be true, based on common sense, known facts, or logical reasoning. It means \"there\'s no way that\" or \"it\'s impossible that.\" It indicates the speaker\'s firm belief against a possibility.", "ja": "常識的に考えて、絶対にありえないことを強く否定する時に使います。根拠に基づいて、その可能性はゼロであるという確信を表します。" }},

    // --- 14. 話者の強い確信：「〜に決まっている」 ---
    {
        id: "n3_g1_014",
        type: "grammar_adaptive",
        baseGrammar: "〜に決まっている",
        scenarioCategory: "friends_chat",
        audioKey: "voice_n3_friends_02",
        japanese: "あんなに高そうな指輪をもらったんだから、彼女は喜ぶ（　　　）よ。",
        hiragana: "あんなにたかそうなゆびわをもらったんだから、かのじょはよろこぶ（　　　）よ。",
        english: "Because she got such an expensive-looking ring, she's definitely going to be happy.",
        options: ["に決まっている", "だけあって", "からには", "かねない"],
        correct: "に決まっている",
        distractors: {
            "だけあって": {
                followUpQuestionId: "n3_g1_014_followup_nikimatteiru",

                nuanceExplanation: "💡 You use 'だけあって' to say something makes sense AFTER seeing it (e.g., 'As expected, she is happy'). If you are just guessing her reaction beforehand, 'に決まっている' works best."
            },
            "からには": {
                nuanceExplanation: "💡 This expresses a strong determination ('Since I gave her a ring, I will make her happy!'). It doesn't connect well to predicting HER reaction."
            },
            "かねない": {
                nuanceExplanation: "💡 Oh no! 'かねない' is only used for BAD possibilities ('She might get angry'). Giving someone an expensive ring should result in happiness, so use 'に決まっている'!"
            }
        }
    ,
        "explanation": { "en": "The grammar pattern \"～に決まっている\" (ni kimatte iru) expresses a very strong conviction or certainty about something. It means \"it\'s absolutely certain that,\" \"it must be,\" or \"there\'s no doubt that.\" It indicates the speaker\'s firm belief based on some evidence or logic, implying that the conclusion is obvious.", "ja": "根拠に基づいて、間違いなくそうだろうと確信している時に使います。客観的な状況や事実から考えて、当然そうなるという強い断定を表します。" }},

    // --- 15. 「絶対に〜ない」口語の強い否定：「〜っこない」 ---
    {
        id: "n3_g1_015",
        type: "grammar_adaptive",
        baseGrammar: "〜っこない",
        scenarioCategory: "daily_complaint",
        audioKey: "voice_n3_complaint_01",
        japanese: "こんなに大量のレポート、今日中に書き終わり（　　　）よ！",
        hiragana: "こんなにたいりょうのレポート、きょうじゅうにかきおわり（　　　）よ！",
        english: "There is absolutely no way I can finish writing this massive amount of reports by today!",
        options: ["っこない", "かねない", "はずがない", "わけがない"],
        correct: "っこない",
        distractors: {
            "はずがない": {
                followUpQuestionId: "n3_g1_015_followup_hazuganai",

                nuanceExplanation: "💡 You got the core meaning exactly right! However, there is a strict grammar rule: 'はずがない' connects to the dictionary form (終わるはずがない). '〜っこない' connects cleanly to the masu-stem (終わり)!",
            },
            "わけがない": {
                nuanceExplanation: "💡 The meaning makes sense, but just like 'はずがない', 'わけがない' connects to the dictionary form (終わるわけがない). 'っこない' rules the masu-stem!"
            },
            "かねない": {
                nuanceExplanation: "💡 This means 'It might happen (bad result)'. So '書き終わりかねない' means 'Oh no, I might accidentally finish this report!' - which sounds completely crazy! haha."
            }
        }
    ,
        "explanation": { "en": "The grammar pattern \"～ものか\" (mono ka) or \"～もんか\" (mon ka) in casual speech, expresses a strong, emphatic denial or refusal, meaning \"there\'s no way that\" or \"absolutely not.\" It conveys the speaker\'s strong conviction that something is impossible or that they will never do something, often with an emotional tone of indignation or defiance.", "ja": "強い否定や反発の気持ちを表します。「～ない」という強い意志を示す表現です。話し言葉では「～もんか」とも言われ、感情を込めて否定する時に使われます。" }},

    // --- 16. 当然のこと・推測：「〜わけだ/はずだ」 ---
    {
        id: "n3_g1_016",
        type: "grammar_adaptive",
        baseGrammar: "〜わけだ",
        scenarioCategory: "daily_discovery",
        audioKey: "voice_n3_discovery_01",
        japanese: "暖房がついていないんだから、部屋が寒い（　　　）ね。",
        hiragana: "だんぼうがついていないんだから、へやがさむい（　　　）ね。",
        english: "Since the heater isn't on, no wonder the room is cold.",
        options: ["わけだ", "ところだ", "べきだ", "はずがない"],
        correct: "わけだ",
        distractors: {
            "はずがない": {
                followUpQuestionId: "n3_g1_016_followup_wakeda",

                nuanceExplanation: "💡 Wait, if the heater is off, the room WILL be cold. 'はずがない' means 'There's no way it is cold'. That directly contradicts the situation!"
            },
            "ところだ": {
                nuanceExplanation: "💡 This means 'I am just about to to~'. It doesn't connect to adjectives like 'cold' to explain a situation."
            },
            "べきだ": {
                nuanceExplanation: "💡 This means 'should/must'. Using this makes it sound like you are angrily declaring: 'The heater is off, so this room SHOULD be cold!' Use 'わけだ' to say 'Ah, that makes sense'."
            }
        }
    ,
        "explanation": { "en": "「はずだ」 indicates a reasonable expectation or conclusion based on existing information or common sense. It translates to \"it should be,\" \"it must be,\" or \"no wonder.\" Use it when you are confident about a situation\'s outcome because there\'s clear evidence or logic supporting it. It attaches to plain forms of verbs/adjectives or Noun+の.", "ja": "「はずだ」は、状況や常識から考えて当然そうなるだろうという推測や確信を表します。「〜に違いない」に近い意味です。動詞や形容詞の普通形、名詞+の に接続します。" }},

    // --- 17. どうしても〜したい（強い気持ち）：「〜てたまらない / 〜てしかたがない」 ---
    {
        id: "n3_g1_017",
        type: "grammar_adaptive",
        baseGrammar: "〜てたまらない",
        scenarioCategory: "personal_feeling",
        audioKey: "voice_n3_feeling_01",
        japanese: "明日のデートが楽しみで（　　　）。",
        hiragana: "あしたのデートがたのしみで（　　　）。",
        english: "I am so looking forward to my date tomorrow that I can't stand it.",
        options: ["たまらない", "わけがない", "かねない", "ほかない"],
        correct: "たまらない",
        distractors: {
            "わけがない": {
                followUpQuestionId: "n3_g1_017_followup_tetamaranai",

                nuanceExplanation: "💡 If you use 'わけがない', you are saying 'There is no way I'm looking forward to the date.' That's so sad for your partner! Use 'たまらない' (I can't contain my excitement)."
            },
            "かねない": {
                nuanceExplanation: "💡 This means 'might do something bad'. So '楽しみでかねない' is both grammatically incorrect and makes it sound like looking forward to a date is a terrible mistake!"
            },
            "ほかない": {
                nuanceExplanation: "💡 '〜ほかない' means 'I have no other choice but to...'. It only connects to verbs (e.g., 楽しむほかない). '楽しみでほかない' is a grammar error, and saying 'I have no choice but to enjoy it' sounds super reluctant! Just have fun with 'たまらない'!"
            }
        }
    ,
        "explanation": { "en": "「〜てたまらない」 expresses an uncontrollable or unbearable feeling or sensation. It means \"cannot help but feel,\" \"extremely,\" or \"so... that I can\'t stand it.\" It\'s often used with emotions or physical states that are difficult to manage. It connects to the て-form of verbs/adjectives.", "ja": "「〜てたまらない」は、抑えきれないほど強い感情や感覚を表します。「我慢できない」「非常に〜だ」という意味です。動詞や形容詞のて形に接続します。" }},

    // --- 18. 〜ないで済む・問題ない：「〜ずに済む / 〜ないで済む」 ---
    {
        id: "n3_g1_018",
        type: "grammar_adaptive",
        baseGrammar: "〜ずに済む",
        scenarioCategory: "office_relief",
        audioKey: "voice_n3_relief_01",
        japanese: "先輩が仕事を手伝ってくれたおかげで、今日は残業（　　　）そうです。",
        hiragana: "せんぱいがしごとをてつだってくれたおかげで、きょうはざんぎょう（　　　）そうです。",
        english: "Thanks to my senior helping me with my work, it looks like I'll get by without working overtime today.",
        options: ["せずに済み", "せざるをえない", "するばかり", "するわけがない"],
        correct: "せずに済み",
        distractors: {
            "せざるをえない": {
                followUpQuestionId: "n3_g1_018_followup_sezaruwoenai",

                nuanceExplanation: "💡 This means 'I have no choice but to do it' (very formal). So, 'I have no choice but to work overtime' contradicts the 'おかげで' (thanks to you) part!",
            },
            "するばかり": {
                nuanceExplanation: "💡 'ばかり' means 'only' or 'just keeps doing'. If you say '残業するばかりだ', it means your overtime is only getting worse despite your senior's help! Poor senior!"
            },
            "するわけがない": {
                nuanceExplanation: "💡 The meaning makes sense ('there's no way I'll work overtime'), but grammatically it clashes with '〜そうです' at the end of the sentence."
            }
        }
    ,
        "explanation": { "en": "「〜なくて済む」 means \"to get by without doing something\" or \"to not have to do something.\" It indicates that an action or situation that might have been necessary was avoided or became unnecessary, often thanks to some help or a fortunate circumstance. It connects to the negative て-form of a verb.", "ja": "「〜なくて済む」は、本来必要だった行動や状況が、あるおかげで避けられたり、不必要になったりすることを表します。動詞の「ない」形に接続します。" }},

    // --- 19. 他に選択肢がない：「〜しかない / 〜ほかない」 ---
    {
        id: "n3_g1_019",
        type: "grammar_adaptive",
        baseGrammar: "〜しかない",
        scenarioCategory: "daily_trouble",
        audioKey: "voice_n3_trouble_04",
        japanese: "終電が行ってしまった。タクシー代もないし、歩いて帰る（　　　）。",
        hiragana: "しゅうでんがいってしまった。タクシーだいもないし、あるいてかえる（　　　）。",
        english: "The last train is gone. I don't have money for a taxi, so I have no choice but to walk home.",
        options: ["しかない", "わけではない", "はずだ", "まい"],
        correct: "しかない",
        distractors: {
            "わけではない": {
                followUpQuestionId: "n3_g1_019_followup_shikanai",

                nuanceExplanation: "💡 This means 'It doesn't necessarily mean that...'. Are you trying to say 'It doesn't mean I'll walk home'? Then how are you going to get back? You literally described a situation with no other options!"
            },
            "はずだ": {
                nuanceExplanation: "💡 'はずだ' is a deduction. 'Therefore, I will definitely walk home' sounds like you are coldly deducing your own future. For 'I have no choice!', use 'しかない'."
            },
            "まい": {
                nuanceExplanation: "💡 'まい' means 'I will NOT' or 'probably not'. If you don't walk home, you are sleeping on the street tonight!"
            }
        }
    ,
        "explanation": { "en": "「〜しかない」 means \"have no choice but to,\" \"can only,\" or \"there is nothing else to do but.\" It expresses that there are no other options available, and the speaker is compelled to do a certain action. It attaches to the plain form of a verb.", "ja": "「〜しかない」は、他に選択肢がなく、それをするより他に方法がないという状況を表します。「〜するだけだ」と同じ意味で、動詞の普通形に接続します。" }},

    // --- 20. 〜ないだろうという推測（書き言葉）：「〜まい / 〜ではあるまいか」 ---
    {
        id: "n3_g1_020",
        type: "grammar_adaptive",
        baseGrammar: "〜まい",
        scenarioCategory: "news_sports",
        audioKey: "voice_n3_sports_01",
        japanese: "どんなに苦しくても、彼は最後までスポーツを諦めることはある（　　　）。",
        hiragana: "どんなにくるしくても、かれはさいごまでスポーツをあきらめることはある（　　　）。",
        english: "No matter how tough it gets, there is probably no way he will give up on sports until the very end.",
        options: ["まい", "かねない", "べきだ", "わけだ"],
        correct: "まい",
        distractors: {
            "わけだ": {
                followUpQuestionId: "n3_g1_020_followup_mai",

                nuanceExplanation: "💡 'わけだ' means 'that makes sense / no wonder'. If you use this, it means he WILL give up, which completely contradicts the 'no matter how tough it gets' setup!"
            },
            "かねない": {
                nuanceExplanation: "💡 If you use this, it means 'He might give up!' It completely destroys the dramatic 'No matter how tough it gets' setup!"
            },
            "べきだ": {
                nuanceExplanation: "💡 '諦めることはあるべきだ' means 'He absolutely SHOULD have moments where he gives up'. You are telling him to quit! 'まい' expresses a strong belief that he won't give up."
            }
        }
    ,
        "explanation": { "en": "「〜ことはあるまい」 expresses a strong negative conjecture or a firm resolution that something will probably not happen or certainly won\'t happen. It\'s a slightly formal and emphatic way of saying \"probably not\" or \"there\'s no way.\" It attaches to the plain form of a verb.", "ja": "「〜ことはあるまい」は、強い否定の推量や、絶対にそうはしないという決意を表します。「〜ことはないだろう」という堅い表現です。動詞の普通形に接続します。" }},
    // --- 21. 言い訳・個人的な理由（話し言葉）：「〜ものだから」 ---
    {
        id: "n3_g1_021",
        type: "grammar_adaptive",
        baseGrammar: "〜ものだから",
        scenarioCategory: "daily_excuse",
        audioKey: "voice_n3_excuse_01",
        japanese: "すみません、道がすごく（　　　）、遅刻してしまいました。",
        hiragana: "すみません、みちがすごく（　　　）、ちこくしてしまいました。",
        english: "I'm sorry, the roads were so crowded, so I ended up being late.",
        options: ["混んでいたものだから", "混んでいただけで", "混んでいたことだから", "混んでいたからには"],
        correct: "混んでいたものだから",
        distractors: {
            "混んでいただけで": {
                followUpQuestionId: "n3_g1_021_followup_monodakara",

                nuanceExplanation: "💡 '〜だけで' means 'just by being ~'. It sounds like you are saying 'Just by the road being crowded, I was late (but nothing else happened)'. '〜ものだから' softens the excuse!"
            },
            "混んでいたことだから": {
                nuanceExplanation: "💡 '〜ことだから' is used to guess something based on someone's personality ('Knowing him...'). You can't use it for the objective state of a road!"
            },
            "混んでいたからには": {
                nuanceExplanation: "💡 '〜からには' expresses strong determination ('Since the road is crowded, I will definitely conquer it!'). You are just apologizing for being late, so soften it with '〜ものだから'."
            }
        }
    ,
        "explanation": { "en": "「〜ていて」 is the て-form of a verb or adjective, and in this context, it indicates a reason or cause for the subsequent action or state. Here, 「混んでいて」 means \"because it was crowded\" or \"being crowded.\" It smoothly connects the cause (crowded roads) to the effect (being late).", "ja": "「〜ていて」は動詞や形容詞のて形です。ここでは、前の文が後の文の理由・原因であることを表します。「道が混んでいたので」と同じ意味で使われます。" }},

    // --- 22. 極端な感情・行動の原因：「〜あまり」 ---
    {
        id: "n3_g1_022",
        type: "grammar_adaptive",
        baseGrammar: "〜あまり",
        scenarioCategory: "personal_feeling",
        audioKey: "voice_n3_feeling_02",
        japanese: "彼女は愛犬が死んでしまった悲しみの（　　　）、病気になってしまった。",
        hiragana: "かのじょはあいけんがしんでしまったかなしみの（　　　）、びょうきになってしまった。",
        english: "Because of the extreme sadness of her pet dog dying, she ended up getting sick.",
        options: ["あまり", "おかげで", "せいで", "結果"],
        correct: "あまり",
        distractors: {
            "おかげで": {
                followUpQuestionId: "n3_g1_022_followup_amari",

                nuanceExplanation: "💡 Oh no! 'おかげで' is used for positive, happy results. Getting sick from a dog dying is terrible, so you absolutely cannot use 'おかげで' here!"
            },
            "せいで": {
                nuanceExplanation: "💡 'せいで' can be used for bad results, but the sentence says '悲しみの' (of sadness). To express an extreme emotion causing an unusual state, '悲しみのあまり' is the ultimate dramatic grammar!"
            },
            "結果": {
                nuanceExplanation: "💡 '悲しみの結果' (as a result of sadness) is grammatically possible, but it lacks emotional depth. '〜あまり' specifically highlights the 'overflowing extreme emotion'."
            }
        }
    ,
        "explanation": { "en": "「〜のあまり」 means \"too much,\" \"excessive,\" or \"as a result of excessive...\" It indicates that an extreme emotional state or action leads to an undesirable or unexpected outcome. It\'s used to show that something happened because the feeling or state was overwhelmingly strong. It attaches to nouns or verb plain forms.", "ja": "「〜のあまり」は、ある感情や状態が度を超えて、その結果として望ましくない事態が起きたことを表します。名詞や動詞の普通形に接続します。" }},

    // --- 23. 複数の理由の一つを軽く挙げる：「〜ことだし」 ---
    {
        id: "n3_g1_023",
        type: "grammar_adaptive",
        baseGrammar: "〜ことだし",
        scenarioCategory: "friends_chat",
        audioKey: "voice_n3_friends_03",
        japanese: "雨も（　　　）、今日は家で映画でも見ようよ。",
        hiragana: "あめも（　　　）、きょうはいえでえいがでもみようよ。",
        english: "It's started raining (among other reasons), so let's just watch a movie at home today.",
        options: ["降ってきたことだし", "降ってきたからには", "降ってきたあまり", "降ってきただけあって"],
        correct: "降ってきたことだし",
        distractors: {
            "降ってきたからには": {
                followUpQuestionId: "n3_g1_023_followup_kotodashi",

                nuanceExplanation: "💡 'からには' sounds like a fierce vow: 'Since it has rained, I shall watch a movie at all costs!!' '〜ことだし' is much softer and perfect for a casual suggestion."
            },
            "降ってきたあまり": {
                nuanceExplanation: "💡 'あまり' means doing something to an extreme degree resulting in a negative outcome. Watching a movie is just a chill suggestion!"
            },
            "降ってきただけあって": {
                nuanceExplanation: "💡 'だけあって' expresses awe ('As expected of the rain!'). It doesn't connect to a suggestion like 'Let's watch a movie'."
            }
        }
    ,
        "explanation": { "en": "「〜ことだし」 expresses a reason or justification for a suggestion, decision, or action, often implying that there might be other reasons as well, or that the reason is commonly known. It means \"since... (and other things)\" or \"as it is the case that...\" It attaches to the plain form of verbs, adjectives, or nouns + な.", "ja": "「〜ことだし」は、提案や決断の理由を述べる際に使います。その理由以外にもいくつか理由があることを示唆する表現です。動詞や形容詞の普通形、名詞+な に接続します。" }},

    // --- 24. 覚悟を伴う強い理由：「〜以上（は）」 ---
    {
        id: "n3_g1_024",
        type: "grammar_adaptive",
        baseGrammar: "〜以上（は）",
        scenarioCategory: "business_promise",
        audioKey: "voice_n3_promise_01",
        japanese: "私がスケジュールを決めると約束した（　　　）、必ず期日までに終わらせます。",
        hiragana: "わたしがスケジュールをきめるとやくそくした（　　　）、かならずきじつまでにおわらせます。",
        english: "Now that I have promised to set the schedule, I will definitely finish it by the deadline.",
        options: ["以上は", "おかげで", "ことに", "ばかりに"],
        correct: "以上は",
        distractors: {
            "おかげで": {
                followUpQuestionId: "n3_g1_024_followup_ijouwa",

                nuanceExplanation: "💡 'おかげで' is for thanking someone for a good result. Here, the speaker is expressing strong personal determination, not giving thanks!"
            },
            "ことに": {
                nuanceExplanation: "💡 '約束したことに' doesn't form a complete grammar point here. If you want to say 'Because I promised, I MUST...', use '〜以上（は）'."
            },
            "ばかりに": {
                nuanceExplanation: "💡 'ばかりに' expresses regret ('Because I foolishly promised...'). But the speaker ends with 'I will definitely finish it' which is highly positive!"
            }
        }
    ,
        "explanation": { "en": "「〜以上は」 means \"now that,\" \"as long as,\" or \"since X is the case.\" It expresses that once a certain condition or action is established, a corresponding obligation, strong determination, or logical consequence must follow. It emphasizes the speaker\'s resolve or commitment. It attaches to the plain form of verbs or nouns + である.", "ja": "「〜以上は」は、「〜のだから当然」という意味で、ある状況や条件が成立した以上は、それに伴う義務や覚悟があることを表します。動詞の普通形や名詞+である に接続します。" }},

    // --- 25. 硬い原因・理由：「〜ゆえに」 ---
    {
        id: "n3_g1_025",
        type: "grammar_adaptive",
        baseGrammar: "〜ゆえ（に）",
        scenarioCategory: "news_report",
        audioKey: "voice_n3_news_02",
        japanese: "その事故は、運転手の不注意（　　　）起こってしまった。",
        hiragana: "そのじこは、うんてんしゅのふちゅうい（　　　）おこってしまった。",
        english: "That accident happened as a result of the driver's carelessness.",
        options: ["ゆえに", "のおかげで", "につき", "だけあって"],
        correct: "ゆえに",
        distractors: {
            "のおかげで": {
                followUpQuestionId: "n3_g1_025_followup_yueni",

                nuanceExplanation: "💡 'おかげで' means 'Thanks to'. If you say 'Thanks to the driver's carelessness, the accident happened', you sound like an absolute villain!"
            },
            "につき": {
                nuanceExplanation: "💡 'につき' is also formal, but it's used for announcements and signs (e.g., 'Due to cleaning...'). 'ゆえに' is perfect for explaining the logical cause of a tragedy."
            },
            "だけあって": {
                nuanceExplanation: "💡 'だけあって' expresses admiration. You cannot admire someone's carelessness causing an accident!"
            }
        }
    ,
        "explanation": { "en": "「〜のせいで」 means \"because of\" or \"due to,\" specifically indicating a negative cause or reason. It implies that the cause led to an undesirable outcome, and often carries a nuance of blame or regret. It attaches to nouns, or the plain form of verbs/adjectives + せいで.", "ja": "「〜のせいで」は、悪い結果の原因となるものを表します。「〜が原因で」とほぼ同じ意味で、多くは良くないことに対して使われます。名詞や動詞の普通形に接続します。" }},

    // --- 26. 良くない傾向：「〜がち」 ---
    {
        id: "n3_g1_026",
        type: "grammar_adaptive",
        baseGrammar: "〜がち",
        scenarioCategory: "daily_complaint",
        audioKey: "voice_n3_complaint_02",
        japanese: "最近は仕事が忙しくて、どうしても睡眠不足になり（　　　）だ。",
        hiragana: "さいきんはしごとがいそがしくて、どうしてもすいみんぶそくになり（　　　）だ。",
        english: "Lately, I've been busy with work, so I tend to easily become sleep-deprived.",
        options: ["がち", "だらけ", "っぽい", "かねない"],
        correct: "がち",
        distractors: {
            "だらけ": {
                followUpQuestionId: "n3_g1_026_followup_darake",

                nuanceExplanation: "💡 'だらけ' (full of) is a great grammar point, but it only attaches directly to Nouns (e.g., '泥だらけ' = covered in mud). You cannot attach it to the verb stem 'なり'!"
            },
            "っぽい": {
                nuanceExplanation: "💡 'っぽい' means 'has the characteristics of' (like 'childish' = 子供っぽい). You cannot be 'sleep-deprived-ish'!"
            },
            "かねない": {
                nuanceExplanation: "💡 'なりかねない' means 'might forcefully become (bad result)'. While possible for predicting the future, the sentence says '最近は' (lately), so it describes an ongoing bad trend, making 'がち' perfect."
            }
        }
    ,
        "explanation": { "en": "「〜がちだ」 expresses that something happens frequently or easily, or that someone tends to do something. It often implies a negative or undesirable tendency, such as being prone to sickness or making mistakes. It attaches to the masu-stem of verbs (without ます) or nouns.", "ja": "「〜がちだ」は、ある状態や行動がよく起こること、またはその傾向があることを表します。多くの場合、望ましくない事柄について使われます。動詞のます形、または名詞に接続します。" }},

    // --- 27. ちょっと〜な状態（ネガティブ）：「〜気味」 ---
    {
        id: "n3_g1_027",
        type: "grammar_adaptive",
        baseGrammar: "〜気味",
        scenarioCategory: "office_health",
        audioKey: "voice_n3_health_01",
        japanese: "昨日から少し熱があって、風邪（　　　）なので早く帰ります。",
        hiragana: "きのうからすこしねつがあって、かぜ（　　　）なのではやくかえります。",
        english: "I've had a slight fever since yesterday and feel a bit like I'm catching a cold, so I will go home early.",
        options: ["気味", "がち", "だらけ", "ばかりに"],
        correct: "気味",
        distractors: {
            "がち": {
                followUpQuestionId: "n3_g1_027_followup_gimi",

                nuanceExplanation: "💡 'がち' means 'tends to happen often'. If you say '風邪がち', it means you catch colds all the time! Here, the speaker is talking about their body changing *right now*, so '風邪気味' (feeling a bit cold-ish) is perfect."
            },
            "だらけ": {
                nuanceExplanation: "💡 'だらけ' means 'covered in'. '風邪だらけ' means you are literally covered in colds, which is grammatically and biologically impossible!"
            },
            "ばかりに": {
                nuanceExplanation: "💡 '風邪ばかりに' implies 'Simply because it is a cold'. It doesn't connect logically with 'I have a slight fever so...'. '気味' expresses the feeling accurately."
            }
        }
    ,
        "explanation": { "en": "「〜っぽい」 indicates that something strongly resembles or has the characteristics of something else, often with a slightly subjective or negative nuance. It means \"-ish,\" \"-like,\" or \"tends to be.\" For example, 「風邪っぽい」 means \"feeling like I have a cold.\" It attaches to nouns, verb masu-stems, or adjective roots.", "ja": "「〜っぽい」は、そのものの性質を強く持っている、あるいは〜のように見えることを表します。しばしば少し否定的なニュアンスを伴います。「風邪っぽい」は「風邪のような感じがする」という意味です。名詞などに接続します。" }},

    // --- 28. 〜のような性質がある：「〜っぽい」 ---
    {
        id: "n3_g1_028",
        type: "grammar_adaptive",
        baseGrammar: "〜っぽい",
        scenarioCategory: "daily_observation",
        audioKey: "voice_n3_observation_01",
        japanese: "あの人はもう30歳なのに、言うことが本当に子供（　　　）ね。",
        hiragana: "あのひとはもう30さいなのに、いうことがほんとうにこども（　　　）ね。",
        english: "Even though that person is already 30 years old, the things they say are really childish.",
        options: ["っぽい", "がち", "気味", "らしい"],
        correct: "っぽい",
        distractors: {
            "らしい": {
                followUpQuestionId: "n3_g1_028_followup_ppoi",

                nuanceExplanation: "💡 'らしい' is used when someone acts exactly like what they actually ARE. Since a 30-year-old is an adult, you can't say they are '子供らしい' (like a typical good kid)! To criticize them for acting immature, use '〜っぽい'."
            },
            "がち": {
                nuanceExplanation: "💡 'がち' implies a frequency ('often does X'). You cannot say 'often child'! "
            },
            "気味": {
                nuanceExplanation: "💡 '気味' means 'feeling slightly like'. Being childish isn't a slight sickness you catch! Use 'っぽい' for deep characteristics."
            }
        }
    ,
        "explanation": { "en": "「〜っぽい」 indicates that something strongly resembles or has the characteristics of something else, often with a slightly subjective or negative nuance. It means \"-ish,\" \"-like,\" or \"tends to be.\" For example, 「子供っぽい」 means \"childish.\" It attaches to nouns, verb masu-stems, or adjective roots.", "ja": "「〜っぽい」は、そのものの性質を強く持っている、あるいは〜のように見えることを表します。しばしば少し否定的なニュアンスを伴います。「子供っぽい」は「子供のような」という意味です。名詞などに接続します。" }},

    // --- 29. 心理的な不可能：「〜がたい」 ---
    {
        id: "n3_g1_029",
        type: "grammar_adaptive",
        baseGrammar: "〜がたい",
        scenarioCategory: "business_shock",
        audioKey: "voice_n3_shock_01",
        japanese: "あんなに大企業の社長が逮捕されるなんて、全く信じ（　　　）ニュースだ。",
        hiragana: "あんなにだいきぎょうのしゃちょうがたいほされるなんて、まったくしんじ（　　　）ニュースだ。",
        english: "A president of such a large company being arrested is truly a hard-to-believe piece of news.",
        options: ["がたい", "にくい", "づらい", "かねる"],
        correct: "がたい",
        distractors: {
            "にくい": {
                followUpQuestionId: "n3_g1_029_followup_gatai",

                nuanceExplanation: "💡 'にくい' means 'physically difficult to do'. Believing a news story is a psychological process! For things that are hard to process emotionally, use '〜がたい'."
            },
            "づらい": {
                nuanceExplanation: "💡 'づらい' means 'painful/stressful to do' physically or mentally. For purely 'unable to accept' scenarios like a massive shock, '〜がたい' (信じがたい) is the legendary set phrase."
            },
            "かねる": {
                nuanceExplanation: "💡 'かねる' is used for polite refusal ('I cannot do that'). A news anchor wouldn't say 'I politely refuse to believe it'."
            }
        }
    ,
        "explanation": { "en": "「〜られない」 is the negative potential form of a verb. It means \"cannot (do something)\" or \"it\'s impossible to (do something).\" In this context, 「信じられない」 means \"unbelievable\" or \"cannot believe,\" expressing a strong sense of disbelief or astonishment at an unexpected event.", "ja": "「〜られない」は動詞の不可能形（可能動詞の否定形）です。「〜することができない」という意味を表します。「信じられない」は「とても信じることができない」という驚きの気持ちを表します。" }},

    // --- 30. 物理・肉体的な不可能：「〜づらい/にくい」 ---
    {
        id: "n3_g1_030",
        type: "grammar_adaptive",
        baseGrammar: "〜づらい",
        scenarioCategory: "daily_trouble",
        audioKey: "voice_n3_trouble_05",
        japanese: "この新しい靴はデザインはいいけれど、硬くてとても歩き（　　　）。",
        hiragana: "このあたらしいくつはデザインはいいけれど、かたくてとてもあるき（　　　）。",
        english: "These new shoes have a good design, but they are stiff and very painful/difficult to walk in.",
        options: ["づらい", "がたい", "かねない", "えない"],
        correct: "づらい",
        distractors: {
            "がたい": {
                followUpQuestionId: "n3_g1_030_followup_zurai",

                nuanceExplanation: "💡 'がたい' is for psychological impossibility ('hard to forgive'). Walking in stiff shoes causes physical pain, so '歩きづらい' is the perfect fit!"
            },
            "かねない": {
                nuanceExplanation: "💡 'かねない' means 'might cause a bad result' (e.g., '歩きかねない' = you might accidentally walk!). Doesn't make sense!"
            },
            "えない": {
                nuanceExplanation: "💡 'ありえない' means 'impossible to exist'. You cannot say '歩きえない' to mean 'bad shoes'!"
            }
        }
    ,
        "explanation": { "en": "「〜にくい」 means \"difficult to do\" or \"hard to do.\" It expresses that an action is challenging, unpleasant, or inconvenient to perform. It often implies a physical or practical difficulty. It attaches to the masu-stem of a verb (without ます).", "ja": "「〜にくい」は、その動作をすることが難しい、またはしづらい、不快であるといった状況を表します。動詞のます形（「ます」を取った形）に接続します。「歩きにくい」は「歩くのが難しい」という意味です。" }},

    // --- 31. 可能性がある：「〜うる/える」 ---
    {
        id: "n3_g1_031",
        type: "grammar_adaptive",
        baseGrammar: "〜うる / 〜える",
        scenarioCategory: "news_report",
        audioKey: "voice_n3_news_03",
        japanese: "どんなに安全なシステムでも、絶対にエラーが起きないとは言い切れない。事故は起こり（　　　）ものだ。",
        hiragana: "どんなにあんぜんなシステムでも、ぜったいにエラーがおきないとはいいきれない。じこはおこり（　　　）ものだ。",
        english: "No matter how safe a system is, you can't definitively say errors won't happen. Accidents are things that can possibly occur.",
        options: ["うる", "かねる", "っこない", "はずだ"],
        correct: "うる",
        distractors: {
            "かねる": {
                followUpQuestionId: "n3_g1_031_followup_uru",

                nuanceExplanation: "💡 '起こりかねる' means 'hesitates to happen' or 'cannot politely happen'. Accidents don't have polite hesitations! '起こりうる' correctly states the possibility of existence."
            },
            "っこない": {
                nuanceExplanation: "💡 This means 'Definitely won't happen'. We just said 'You can't say it won't happen', so '起こりっこない' contradicts the rule!"
            },
            "はずだ": {
                nuanceExplanation: "💡 '起こるはずだ' means 'They are definitely meant to happen!' Systems aren't designed to fail on purpose!"
            }
        }
    ,
        "explanation": { "en": "The phrase 「～得る」(うる/える) means \"can happen\" or \"is possible to occur.\" It expresses the potential for an event to take place, even if it\'s undesirable. You attach it to the masu-stem of a verb (連用形). 「うる」 is common for most verbs, while 「える」 is for a few specific ones. It\'s often used in formal or objective statements to acknowledge possibilities. Example: どんなに安全なシステムでも、絶対にエラーが起きないとは言い切れない。事故は起こり**得る**ものだ。", "ja": "ある事態が起こる可能性があることを表します。動詞のマス形に「得る（うる/える）」をつけます。客観的な状況説明で使われます。" }},

    // --- 32. 可能性がない：「〜えない」 ---
    {
        id: "n3_g1_032",
        type: "grammar_adaptive",
        baseGrammar: "〜えない",
        scenarioCategory: "office_shock",
        audioKey: "voice_n3_shock_02",
        japanese: "いつも真面目な山田さんが会社のパソコンを盗むなんて、絶対にあり（　　　）話だ。",
        hiragana: "いつもまじめなやまださんがかいしゃのパソコンをぬすむなんて、ぜったいにあり（　　　）はなしだ。",
        english: "The always-serious Yamada stealing a company computer is a story that is absolutely impossible/inconceivable.",
        options: ["えない", "がたい", "づらい", "まい"],
        correct: "えない",
        distractors: {
            "がたい": {
                followUpQuestionId: "n3_g1_032_followup_enai",

                nuanceExplanation: "💡 While '信じがたい' is normal, you cannot pair 'あり（ある）' with 'がたい' to mean impossible. The ultimate phrase for 'impossible to exist' is 'ありえない'!"
            },
            "づらい": {
                nuanceExplanation: "💡 'ありづらい' would mean 'it causes me physical pain to exist'. Not what you mean at all!"
            },
            "まい": {
                nuanceExplanation: "💡 'まい' means 'I bet it isn't'. If you attach it to 'あり' (ありまい) it completely breaks Japanese grammar rules."
            }
        }
    ,
        "explanation": { "en": "The phrase 「～得ない」(えない) means \"impossible\" or \"inconceivable.\" It expresses a strong denial of possibility, indicating that something absolutely cannot happen or be true. You attach it to the masu-stem of a verb (連用形). 「あり得ない」is a very common fixed expression meaning \"impossible\" or \"unbelievable.\" Example: いつも真面目な山田さんが会社のパソコンを盗むなんて、絶対にあり**得ない**話だ。", "ja": "ある事態が起こる可能性が全くない、信じられないことを表します。動詞のマス形に「得ない（えない）」をつけます。" }},

    // --- 33. 丁寧に断る（ビジネス）：「〜かねる」 ---
    {
        id: "n3_g1_033",
        type: "grammar_adaptive",
        baseGrammar: "〜かねる",
        scenarioCategory: "business_apology",
        audioKey: "voice_n3_apology_01",
        japanese: "誠に申し訳ございませんが、私個人の判断ではお答えし（　　　）ので、上司に確認いたします。",
        hiragana: "まことにもうしわけございませんが、わたしたこじんのはんだんではおこたえし（　　　）ので、じょうしにかくにんいたします。",
        english: "I am truly sorry, but I cannot give you an answer based on my personal judgment, so I will check with my boss.",
        options: ["かねます", "かねません", "ざるをえません", "がたいです"],
        correct: "かねます",
        distractors: {
            "かねません": {
                followUpQuestionId: "n3_g1_033_followup_kaneru",

                nuanceExplanation: "💡 Wait! '〜かねる' ALREADY contains a negative meaning ('cannot'). If you say 'かねません', you are doing a confusing double-negative. Just say 'お答えしかねます'!"
            },
            "ざるをえません": {
                nuanceExplanation: "💡 'ざるをえない' means 'I am forced to do it'. You just said you need to ask your boss, so you are NOT forced to answer them right now!"
            },
            "がたいです": {
                nuanceExplanation: "💡 'がたい' is for things that are psychologically hard to accept. When you want to politely refuse a customer's request in business, '〜かねます' is the ultimate shield!"
            }
        }
    ,
        "explanation": { "en": "The phrase 「～かねる」 means \"cannot do\" or \"it is difficult to do,\" expressing polite inability or reluctance. You attach it to the masu-stem of a verb. It suggests that while one might want to help, circumstances prevent it, conveying a subtle apology or regret. It\'s frequently used in customer service or formal apologies. Example: 誠に申し訳ございませんが、私個人の判断ではお答えし**かねる**ので、上司に確認いたします。", "ja": "丁寧な表現で、何かが「難しい」または「できない」ことを表します。動詞マス形につけ、申し訳ない気持ちを伝えます。" }},

    // --- 34. 手段がなくて不可能：「〜ようがない」 ---
    {
        id: "n3_g1_034",
        type: "grammar_adaptive",
        baseGrammar: "〜ようがない",
        scenarioCategory: "daily_trouble",
        audioKey: "voice_n3_trouble_06",
        japanese: "スマートフォンが壊れて連絡先がすべて消えてしまったため、彼に連絡し（　　　）。",
        hiragana: "スマートフォンがこわれてれんらくさきがすべてきえてしまったため、かれにれんらくし（　　　）。",
        english: "My smartphone broke and all my contacts disappeared, so there is no way for me to contact him.",
        options: ["ようがない", "かねない", "っこない", "はずがない"],
        correct: "ようがない",
        distractors: {
            "かねない": {
                followUpQuestionId: "n3_g1_034_followup_youganai",

                nuanceExplanation: "💡 'かねない' means 'might accidentally do something bad'. If your phone is broken, you couldn't contact him even if you tried!"
            },
            "っこない": {
                nuanceExplanation: "💡 '連絡しっこない' emphasizes 'I definitely wouldn't contact him!'. Here the problem isn't your willpower, it's the fact that you LACK THE MEANS. Thus, 'ようがない' (no method to do it)."
            },
            "はずがない": {
                nuanceExplanation: "💡 'はずがない' connects to the dictionary form ('連絡するはずがない' = there's no way I will contact him). Same issue—this implies a lack of intention, not a lack of method."
            }
        }
    ,
        "explanation": { "en": "The phrase 「～ようがない」 means \"there is no way to do X\" or \"it\'s impossible to do X\" because the necessary means or method is absent. You attach it to the volitional form of a verb (e.g., 行こう、話そう). It highlights a complete lack of options or methods for carrying out a specific action, making it impossible. Example: スマートフォンが壊れて連絡先がすべて消えてしまったため、彼に連絡し**ようがない**。", "ja": "ある行動をする手段や方法が全くなく、不可能であることを表します。動詞の意向形に「ようがない」をつけます。" }},

    // --- 35. 状況が悪くてそれどころじゃない：「〜どころではない」 ---
    {
        id: "n3_g1_035",
        type: "grammar_adaptive",
        baseGrammar: "〜どころではない",
        scenarioCategory: "office_busy",
        audioKey: "voice_n3_busy_01",
        japanese: "明日までに大きな会議の資料を作成しなければならないので、今日は飲みに行く（　　　）んです。",
        hiragana: "あしたまでにおおきなかいぎのしりょうをさくせいしなければならないので、きょうはのみにいく（　　　）んです。",
        english: "I have to create materials for a big conference by tomorrow, so I am in no condition/situation to go drinking today.",
        options: ["どころではない", "わけだ", "はずではない", "ずにはいられない"],
        correct: "どころではない",
        distractors: {
            "わけだ": {
                followUpQuestionId: "n3_g1_035_followup_dokorodehanai",

                nuanceExplanation: "💡 '飲みに行くわけだ' means 'So naturally, I am going drinking!'. That completely contradicts the fact that you have a massive amount of work due tomorrow!"
            },
            "はずではない": {
                nuanceExplanation: "💡 The grammar doesn't really exist! We say 'はずがない'. "
            },
            "ずにはいられない": {
                nuanceExplanation: "💡 '〜ずにはいられない' means 'I can't help but do it'. If you say 'I have so much work, I can't help but go drinking!', you're basically giving up on your job! Use 'どころではない' to say 'This is no time for drinks!'."
            }
        }
    ,
        "explanation": { "en": "The phrase 「～どころではない」 means \"this is not the time/situation for X\" or \"I am in no condition to do X.\" It indicates that one is far from being in a suitable state or situation for something, usually due to more pressing or serious matters at hand. It attaches to nouns, plain form verbs, or な-adjective stems. Example: 明日までに大きな会議の資料を作成しなければならないので、今日は飲みに行く**どころではない**んです。", "ja": "あることをする状況や余裕がないことを表します。他に重要な事情がある時に使います。名詞、動詞普通形などにつけます。" }}
,
    // --- 36. 比較：「〜に比べて」 ---
    {
        id: "n3_g1_036",
        type: "grammar_adaptive",
        baseGrammar: "〜に比べて",
        scenarioCategory: "daily_observation",
        audioKey: "voice_n3_obs_02",
        japanese: "今年は昨年に（　　　）、雪が降る日が少ないですね。",
        hiragana: "ことしはさくねんに（　　　）、ゆきがふるひがすくないですね。",
        english: "Compared to last year, there are fewer days with snow this year, aren't there?",
        options: ["比べて", "対して", "反面", "沿って"],
        correct: "比べて",
        distractors: {
            "対して": {
                followUpQuestionId: "n3_g1_036_followup_nikurabete",

                nuanceExplanation: "💡 '〜に対して' means 'in contrast to' and is used when comparing two completely opposite/different things (like 'My brother is quiet, in contrast to my loud sister'). For a simple comparison of degrees over time, '〜に比べて' is best!"
            },
            "反面": {
                nuanceExplanation: "💡 '反面' means 'on the other hand' but is typically used to show two contrasting sides of the SAME thing (e.g., 'Medicine is effective, but on the other hand, it has side effects')."
            },
            "沿って": {
                nuanceExplanation: "💡 '沿って' means 'along with' (like following a river or a manual). You cannot 'go along with' last year!"
            }
        }
    ,
        "explanation": { "en": "The phrase 「～に比べて」(にくらべて) means \"compared to\" or \"in comparison with.\" It is used to draw a direct comparison between two entities, often emphasizing a difference in quantity, quality, or state. You attach it directly to a noun. This is a fundamental and straightforward expression for comparative statements. Example: 今年は昨年に**比べて**、雪が降る日が少ないですね。", "ja": "二つのものを比較して、その違いを述べるときに使います。名詞に接続します。" }},

    // --- 37. 正反対の対比：「〜に対して」 ---
    {
        id: "n3_g1_037",
        type: "grammar_adaptive",
        baseGrammar: "〜に対して",
        scenarioCategory: "friends_chat",
        audioKey: "voice_n3_friends_04",
        japanese: "兄がスポーツが得意なの（　　　）、私は運動が全くダメだ。",
        hiragana: "あにがスポーツがとくいなの（　　　）、わたしはうんどうがまったくダメだ。",
        english: "In contrast to my older brother who is good at sports, I am completely terrible at exercise.",
        options: ["に対して", "にともなって", "というより", "に基づいて"],
        correct: "に対して",
        distractors: {
            "にともなって": {
                followUpQuestionId: "n3_g1_037_followup_nitaishite",

                nuanceExplanation: "💡 '〜に伴って' means 'along with the development of X'. You cannot say 'Along with my brother being good at sports, I am terrible'! Use '〜に対して' for a sharp contrast."
            },
            "というより": {
                nuanceExplanation: "💡 'というより' means 'rather than'. It would mean 'I am terrible at exercise RATHER THAN my brother being good at sports'. That doesn't make sense!"
            },
            "に基づいて": {
                nuanceExplanation: "💡 This means 'based on' (like data). You are not terrible at exercise 'based on' your brother's skills!"
            }
        }
    ,
        "explanation": { "en": "The phrase 「～のに対して」(のにたいして) means \"in contrast to\" or \"whereas.\" It is used to clearly contrast two different subjects, situations, or aspects, emphasizing their opposing characteristics or conditions. It attaches to nouns (with 「なの」), な-adjectives (with 「なの」), い-adjectives (plain form), or verbs (plain form). Example: 兄がスポーツが得意な**のに対して**、私は運動が全くダメだ。", "ja": "二つの事柄を対比させ、その違いを述べる時に使います。名詞、動詞、形容詞普通形につきます。" }},

    // --- 38. 同一対象の二面性：「〜反面」 ---
    {
        id: "n3_g1_038",
        type: "grammar_adaptive",
        baseGrammar: "〜反面",
        scenarioCategory: "news_report",
        audioKey: "voice_n3_news_04",
        japanese: "この薬はよく効く（　　　）、副作用も強いので注意が必要だ。",
        hiragana: "このくすりはよくきく（　　　）、ふくさようもつよいのでちゅういがひつようだ。",
        english: "While this medicine is very effective, on the other hand, its side effects are also strong, so caution is needed.",
        options: ["反面", "に対して", "に比べて", "ばかりか"],
        correct: "反面",
        distractors: {
            "に対して": {
                followUpQuestionId: "n3_g1_038_followup_hanmen",

                nuanceExplanation: "💡 We use 'に対して' for contrasting TWO DIFFERENT subjects (e.g., dogs vs. cats). Since we are talking about the pros and cons of the EXACT SAME medicine, '反面' is correct!"
            },
            "に比べて": {
                nuanceExplanation: "💡 You can't compare the medicine's effectiveness... to itself! Use '反面' to show its two faces."
            },
            "ばかりか": {
                nuanceExplanation: "💡 'ばかりか' means 'not only A, but also B'. However, it usually connects things of the SAME polarity (two good things, or two bad things). Since 'highly effective' (Good) and 'strong side effects' (Bad) are opposites, use '反面'!"
            }
        }
    ,
        "explanation": { "en": "The phrase 「～反面」(はんめん) means \"on the other hand\" or \"while.\" It is used to present a contrasting or opposite aspect of the same thing or situation that was just mentioned. It attaches to nouns (with 「である」), な-adjectives (with 「な/である」), い-adjectives (plain form), or verbs (plain form). It\'s often used for objective descriptions of a single subject with different attributes. Example: この薬はよく効く**反面**、副作用も強いので注意が必要だ。", "ja": "一つの物事が持つ二つの異なる側面を述べるときに使います。動詞、形容詞普通形、名詞などにつけます。" }},

    // --- 39. 同時進行／二面性：「〜一方で」 ---
    {
        id: "n3_g1_039",
        type: "grammar_adaptive",
        baseGrammar: "〜一方で（は）",
        scenarioCategory: "office_meeting",
        audioKey: "voice_n3_meeting_01",
        japanese: "社長は新しい事業を進める（　　　）、社員の働く環境も改善しようとしている。",
        hiragana: "しゃちょうはあたらしいじぎょうをすすめる（　　　）、しゃいんのはたらくかんきょうもかいぜんしようとしている。",
        english: "While advancing new businesses, the president is at the same time trying to improve the employees' working environment.",
        options: ["一方で", "反面", "に比べて", "からいうと"],
        correct: "一方で",
        distractors: {
            "反面": {
                followUpQuestionId: "n3_g1_039_followup_ippoude",

                nuanceExplanation: "💡 '反面' is used for exact OPPOSITES (good vs bad). Advancing business and improving the environment are both positive actions! Use '一方で' to mean 'doing this, while simultaneously doing that'."
            },
            "に比べて": {
                nuanceExplanation: "💡 We aren't comparing the new business to the environment; the president is doing BOTH."
            },
            "からいうと": {
                nuanceExplanation: "💡 'からいうと' means 'judging from'. The sentence is describing two simultaneous actions, not making a judgment."
            }
        }
    ,
        "explanation": { "en": "The phrase 「～一方で」(いっぽうで) means \"while\" or \"at the same time.\" It indicates that two actions or states are happening concurrently, or it presents two different aspects. It attaches to nouns (with 「である」), な-adjectives (with 「な/である」), い-adjectives (plain form), or verbs (plain form). It can also connect two independent clauses, showing parallel developments. Example: 社長は新しい事業を進める**一方で**、社員の働く環境も改善しようとしている。", "ja": "二つの事柄が同時に進行する、または物事の異なる側面を述べるときに使います。動詞、形容詞普通形につきます。" }},

    // --- 40. 表現の訂正：「〜というより」 ---
    {
        id: "n3_g1_040",
        type: "grammar_adaptive",
        baseGrammar: "〜というより",
        scenarioCategory: "friends_chat",
        audioKey: "voice_n3_friends_05",
        japanese: "彼女のその服は、可愛い（　　　）派手なだけだ。",
        hiragana: "かのじょのそのふくは、かわいい（　　　）はでなだけだ。",
        english: "Her clothes are just flashy, rather than being cute.",
        options: ["というより", "に対して", "反面", "に比べて"],
        correct: "というより",
        distractors: {
            "に対して": {
                followUpQuestionId: "n3_g1_040_followup_toiuyori",

                nuanceExplanation: "💡 'に対して' contrasts two things (e.g., Her clothes vs My clothes). Here, the speaker is correcting someone's description of HER clothes. 'というより' is perfect for 'I wouldn't call it cute, I'd say it's flashy!'"
            },
            "反面": {
                nuanceExplanation: "💡 '反面' shows two opposing facts. But the speaker is completely denying the 'cute' part!"
            },
            "に比べて": {
                nuanceExplanation: "💡 You can't compare 'cute' and 'flashy' as if they are separate objects. You are correcting the adjective used to describe the single object (the clothes)."
            }
        }
    ,
        "explanation": { "en": "The phrase 「～というより」 means \"rather than saying X, it\'s more like Y.\" It is used to correct or refine a description, suggesting that the second part of the statement is a more accurate or fitting characterization than the first. You attach it to nouns, plain form verbs, or plain form adjectives. 「むしろ」 can be added for emphasis. Example: 彼女のその服は、可愛い**というより**派手なだけだ。", "ja": "ある事柄の表現で、AよりもBがより適切だと訂正する際に使います。名詞、動詞普通形につきます。" }},

    // --- 41. 交換・代償：「〜かわりに」 ---
    {
        id: "n3_g1_041",
        type: "grammar_adaptive",
        baseGrammar: "〜かわりに",
        scenarioCategory: "daily_favor",
        audioKey: "voice_n3_favor_01",
        japanese: "私が料理を作る（　　　）、あなたが部屋の掃除をしてくださいね。",
        hiragana: "わたしがりょうりをつくる（　　　）、あなたがへやのそうじをしてくださいね。",
        english: "In exchange for me cooking, please clean the room.",
        options: ["かわりに", "反面", "に対して", "一方で"],
        correct: "かわりに",
        distractors: {
            "反面": {
                followUpQuestionId: "n3_g1_041_followup_kawarini",

                nuanceExplanation: "💡 '反面' describes two sides of ONE subject. But there are TWO subjects here (Me and You) making a trade!"
            },
            "に対して": {
                nuanceExplanation: "💡 '私が料理を作るのに対して' sounds like an objective reporter narrating a documentary about you two! To establish a fair trade/exchange, use 'かわりに'."
            },
            "一方で": {
                nuanceExplanation: "💡 This means 'While doing X, I am also doing Y'. You are trying to make the OTHER person clean the room, not simultaneously clean it yourself!"
            }
        }
    ,
        "explanation": { "en": "The phrase 「～かわりに」(かわりに) means \"in exchange for\" or \"instead of.\" It indicates that one action or item is done or provided in return for, or as a substitute for, another. It attaches to nouns (with 「の」) or plain form verbs. It implies a direct trade-off or substitution between two things or actions. Example: 私が料理を作る**かわりに**、あなたが部屋の掃除をしてくださいね。", "ja": "ある行為や物事の代わりに行われること、または交換条件を表します。名詞や動詞の普通形に接続します。" }},

    // --- 42. 特定の分野での評価：「〜にかけては」 ---
    {
        id: "n3_g1_042",
        type: "grammar_adaptive",
        baseGrammar: "〜にかけては",
        scenarioCategory: "office_praise",
        audioKey: "voice_n3_praise_02",
        japanese: "パソコンの知識（　　　）、山田さんに勝てる人はこの会社にいない。",
        hiragana: "パソコンのちしき（　　　）、やまださんにかてるひとはこのかいしゃにいない。",
        english: "When it comes to computer knowledge, there is no one in this company who can beat Yamada.",
        options: ["にかけては", "からいうと", "をもとにして", "に沿って"],
        correct: "にかけては",
        distractors: {
            "からいうと": {
                followUpQuestionId: "n3_g1_042_followup_nikaketeha",

                nuanceExplanation: "💡 'からいうと' means 'Judging from the perspective of X'. But 'にかけては' specifically means 'When it comes to this specific skill/field' and is ALWAYS followed by a positive evaluation or boast!"
            },
            "をもとにして": {
                nuanceExplanation: "💡 We don't base 'beating someone' on computer knowledge. We are declaring Yamada the champion OF that specific category."
            },
            "に沿って": {
                nuanceExplanation: "💡 'に沿って' means 'acting in accordance with (rules)'. You can't say 'Acting in accordance with computer knowledge, Yamada is unbeatable'."
            }
        }
    ,
        "explanation": { "en": "The phrase 「～に関しては」(にかんしては) means \"regarding,\" \"concerning,\" or \"when it comes to.\" It introduces the specific topic or area that the following statement pertains to. You attach it directly to a noun. Attaching 「は」 emphasizes this particular topic. It\'s more formal than 「～について」, often used for detailed discussions or highlighting an exceptional case. Example: パソコンの知識**に関して**は、山田さんに勝てる人はこの会社にいない。", "ja": "特定の事柄について述べる際に使います。名詞に接続し、その話題を強調します。丁寧な言い方です。" }},

    // --- 43. 期待などの要求に応じる：「〜にこたえて」 ---
    {
        id: "n3_g1_043",
        type: "grammar_adaptive",
        baseGrammar: "〜にこたえて",
        scenarioCategory: "public_event",
        audioKey: "voice_n3_event_01",
        japanese: "ファンの皆さんの期待（　　　）、ついに新しいアルバムが発売されます！",
        hiragana: "ファンのみなさんのきたい（　　　）、ついにあたらしいアルバムがはつばいされます！",
        english: "In response to the expectations of all our fans, the new album will finally be released!",
        options: ["にこたえて", "に基づいて", "に沿って", "に対して"],
        correct: "にこたえて",
        distractors: {
            "に基づいて": {
                followUpQuestionId: "n3_g1_043_followup_nikotaete",

                nuanceExplanation: "💡 'に基づいて' is heavily formal and used for hard things like 'based on data' or 'based on the law'. For emotional things like 'expectations' (期待) or 'requests' (要望), we cheerfully use 'にこたえて' (in response to)!"
            },
            "に沿って": {
                nuanceExplanation: "💡 'に沿って' implies following a pre-existing path, manual, or policy. 'Expectations' are desires, not strict paths to walk along."
            },
            "に対して": {
                nuanceExplanation: "💡 '期待に対して' (towards expectations) sounds a bit cold and objective. '期待にこたえて' gives that warm feeling of 'fulfilling your wishes'!"
            }
        }
    ,
        "explanation": { "en": "The phrase 「～にこたえて」(にこたえて) means \"in response to\" or \"meeting X\'s expectations/requests.\" It indicates an action taken specifically to satisfy, fulfill, or live up to someone\'s requests, expectations, or hopes. It attaches directly to a noun. This phrase is often used in formal or public statements, expressing active effort to meet certain demands. Example: ファンの皆さんの期待**にこたえて**、ついに新しいアルバムが発売されます！", "ja": "ある人々の期待や要望に応えるために行動することを表します。名詞に接続し、積極的な対応を示します。" }},

    // --- 44. 素材や基礎：「〜をもとに（して）」 ---
    {
        id: "n3_g1_044",
        type: "grammar_adaptive",
        baseGrammar: "〜をもとに（して）",
        scenarioCategory: "daily_discovery",
        audioKey: "voice_n3_discovery_02",
        japanese: "この映画は、実際にあった事件（　　　）作られています。",
        hiragana: "このえいがは、じっさいにあったじけん（　　　）つくられています。",
        english: "This movie is made based on an incident that actually happened.",
        options: ["をもとにして", "を通じて", "に沿って", "からして"],
        correct: "をもとにして",
        distractors: {
            "を通じて": {
                followUpQuestionId: "n3_g1_044_followup_womotonishite",

                nuanceExplanation: "💡 '〜を通じて' means 'via the medium of'. While close, when talking about creating a story from source material, '〜をもとにして' (based upon) is the required grammar."
            },
            "に沿って": {
                nuanceExplanation: "💡 A movie isn't made 'along the incident'. It uses the incident as its creative BASE."
            },
            "からして": {
                nuanceExplanation: "💡 'からして' means 'judging from even just this minor detail'. Doesn't fit here!"
            }
        }
    ,
        "explanation": { "en": "The phrase 「～に基づいて」(にもとづいて) means \"based on\" or \"founded on.\" It indicates that something is created, decided, or performed with a particular fact, principle, rule, or data as its fundamental source or basis. It attaches directly to a noun. This expression is commonly used in formal or objective explanations, especially for works, decisions, or theories. Example: この映画は、実際にあった事件**に基づいて**作られています。", "ja": "事実や規則などを根拠や基準とし、物事が作られたり判断されたりすることを表します。名詞につきます。" }},

    // --- 45. 基準にする抽象的なもの：「〜に基づいて」 ---
    {
        id: "n3_g1_045",
        type: "grammar_adaptive",
        baseGrammar: "〜に基づいて",
        scenarioCategory: "business_formal",
        audioKey: "voice_n3_formal_01",
        japanese: "当社の新しいサービスは、長年の調査データ（　　　）開発されました。",
        hiragana: "とうしゃのあたらしいサービスは、ながねんのちょうさデータ（　　　）かいはつされました。",
        english: "Our company's new service was developed based on years of research data.",
        options: ["に基づいて", "のわりに", "に沿って", "にかけては"],
        correct: "に基づいて",
        distractors: {
            "のわりに": {
                followUpQuestionId: "n3_g1_045_followup_nimotozuite",

                nuanceExplanation: "💡 'データのわりに' would mean 'Despite being data (unexpectedly)'. It makes absolutely no sense here!"
            },
            "に沿って": {
                nuanceExplanation: "💡 While you can act 'in accordance with' a manual, you develop things 'based on' the structural foundation of data."
            },
            "にかけては": {
                nuanceExplanation: "💡 'データにかけては' would mean 'When it comes to data, our company is the best'. That doesn't connect to 'was developed'!"
            }
        }
    ,
        "explanation": { "en": "The phrase 「～に基づいて」(にもとづいて) means \"based on\" or \"founded on.\" It indicates that something is created, decided, or performed with a particular fact, principle, rule, or data as its fundamental source or basis. It attaches directly to a noun. This expression is commonly used in formal or objective explanations, especially for works, decisions, or theories. Example: 当社の新しいサービスは、長年の調査データ**に基づいて**開発されました。", "ja": "事実や規則などを根拠や基準とし、物事が作られたり判断されたりすることを表します。名詞につきます。" }},

    // --- 46. 規則や方針に従う：「〜に沿って」 ---
    {
        id: "n3_g1_046",
        type: "grammar_adaptive",
        baseGrammar: "〜に沿って",
        scenarioCategory: "office_meeting",
        audioKey: "voice_n3_meeting_02",
        japanese: "皆様にお配りしたマニュアル（　　　）作業を進めてください。",
        hiragana: "みなさまにおくばりしたマニュアル（　　　）さぎょうをすすめてください。",
        english: "Please proceed with the work along with (in accordance with) the manual distributed to everyone.",
        options: ["に沿って", "に先立って", "にこたえて", "からいうと"],
        correct: "に沿って",
        distractors: {
            "に先立って": {
                followUpQuestionId: "n3_g1_046_followup_nisotte",

                nuanceExplanation: "💡 'マニュアルに先立って' means 'Prior to the manual'. You can't proceed with the work before the manual exists! You must work 'along with' (に沿って) the manual."
            },
            "にこたえて": {
                nuanceExplanation: "💡 This means 'in response to expectations'. A manual does not have feelings for you to fulfill!"
            },
            "からいうと": {
                nuanceExplanation: "💡 This means 'judging from'. You don't judge from a manual, you follow its instructions."
            }
        }
    ,
        "explanation": { "en": "This phrase, \"に沿って\" (ni sotte), means \"along with,\" \"in accordance with,\" or \"following.\" It indicates proceeding or acting according to a specific line, rule, plan, or set of instructions. It\'s used when you must stick closely to something, like a manual or a policy.", "ja": "この表現は「〜に従って」という意味です。決まった規則や計画、指示などに沿って進むことを示します。" }},

    // --- 47. 視点・立場からの判断：「〜からいうと」 ---
    {
        id: "n3_g1_047",
        type: "grammar_adaptive",
        baseGrammar: "〜からいうと",
        scenarioCategory: "business_meeting",
        audioKey: "voice_n3_meeting_03",
        japanese: "現在の売り上げ状況（　　　）、今年の目標達成は難しいと予想されます。",
        hiragana: "げんざいのうりあげじょうきょう（　　　）、ことしのもくひょうたっせいはむずかしいとよそうされます。",
        english: "Judging from the current sales situation, it is predicted that achieving this year's goal will be difficult.",
        options: ["からいうと", "にかけては", "に比べて", "を問わず"],
        correct: "からいうと",
        distractors: {
            "にかけては": {
                followUpQuestionId: "n3_g1_047_followup_nikaketeha",

                nuanceExplanation: "💡 '〜にかけては' means 'when it comes to [skill]...' and is ALWAYS followed by a positive evaluation, like 'He is the best!' You can't use it for a harsh prediction like 'it will be difficult'!"
            },
            "に比べて": {
                nuanceExplanation: "💡 To use 'に比べて', there must be two things being compared (e.g., 'Compared to LAST year'). We only have the 'current situation' here!"
            },
            "を問わず": {
                nuanceExplanation: "💡 '状況を問わず' means 'Regardless of the situation'. This completely contradicts the fact that the speaker is strictly using the situation to make their harsh prediction!"
            }
        }
    ,
        "explanation": { "en": "This phrase, \"からすると\" (kara suru to) or \"から見ると\" (kara miru to), means \"judging from\" or \"seeing from.\" You use it to express a judgment or draw a conclusion based on certain facts, conditions, or a particular viewpoint. It implies an inference made from available information.", "ja": "これは「〜から判断すると」という意味で、ある事実や状況、観点に基づいて判断や結論を述べる際に使われます。" }},

    // --- 48. 一部を挙げて全体の判断を強調：「〜からして」 ---
    {
        id: "n3_g1_048",
        type: "grammar_adaptive",
        baseGrammar: "〜からして",
        scenarioCategory: "daily_complaint",
        audioKey: "voice_n3_complaint_03",
        japanese: "あのレストランはダメだよ。まず、店員の態度（　　　）なってないもの。",
        hiragana: "あのレストランはダメだよ。まず、てんいんのたいど（　　　）なってないもの。",
        english: "That restaurant is no good. First of all, judging even just from the staff's attitude, it's unacceptable.",
        options: ["からして", "からいうと", "にかけては", "に沿って"],
        correct: "からして",
        distractors: {
            "からいうと": {
                followUpQuestionId: "n3_g1_048_followup_karashite",

                nuanceExplanation: "💡 'からいうと' is used for a broad, objective standpoint. When you want to passionately complain, 'Judging EVEN JUST by the first detail (their attitude) everything else must suck!', '〜からして' is the dramatic choice!"
            },
            "にかけては": {
                nuanceExplanation: "💡 'にかけては' is for praising someone's specific skill! You definitely aren't praising the bad staff!"
            },
            "に沿って": {
                nuanceExplanation: "💡 '態度に沿って' would mean 'following along the path of their attitude'. Nonsense!"
            }
        }
    ,
        "explanation": { "en": "This phrase, \"からして\" (kara shite), means \"judging even just from\" or \"starting with.\" It\'s used to provide an obvious, often negative, example that implies if even this basic aspect is bad, then everything else must be worse. It often conveys strong criticism or disappointment.", "ja": "「〜からして」は「〜から判断しても」という意味。一番分かりやすい例を挙げ、それだけでもダメだと否定的に評価します。" }},

    // --- 49. 仮定の条件：「〜としたら/とすれば」 ---
    {
        id: "n3_g1_049",
        type: "grammar_adaptive",
        baseGrammar: "〜としたら",
        scenarioCategory: "friends_chat",
        audioKey: "voice_n3_friends_06",
        japanese: "もし今、100万円をもらえる（　　　）、何に使いたいですか。",
        hiragana: "もしいま、100まんえんをもらえる（　　　）、なににつかいたいですか。",
        english: "If we temporarily assume that you could get 1 million yen right now, what would you want to use it on?",
        options: ["としたら", "からには", "以上は", "からいうと"],
        correct: "としたら",
        distractors: {
            "からには": {
                followUpQuestionId: "n3_g1_049_followup_toshitara",

                nuanceExplanation: "💡 'からには' means 'Now that it is decidedly true...'. You haven't received the 1 million yen yet, it's just a fantasy! Use 'としたら' ('If we assume...')."
            },
            "以上は": {
                nuanceExplanation: "💡 Just like 'からには', this means 'Since it is a solid fact'. We are speaking purely hypothetically here!"
            },
            "からいうと": {
                nuanceExplanation: "💡 'もらえるからいうと' makes no grammatical sense. It means 'Judging from the standpoint of being able to receive it'."
            }
        }
    ,
        "explanation": { "en": "These phrases, \"としたら\" (to shitara) or \"とすれば\" (to sureba), mean \"if (we assume that),\" \"supposing that,\" or \"in the case that.\" They are used to present a hypothetical situation or an assumption, often to consider its implications or to ask what would happen in that scenario.", "ja": "これは「もし〜だと仮定するなら」という意味。仮定の状況を提示し、その場合どうなるかを考えたり尋ねたりします。" }},

    // --- 50. 他人の視点からの判断：「〜から見ると/見れば/見て」 ---
    {
        id: "n3_g1_050",
        type: "grammar_adaptive",
        baseGrammar: "〜から見ると",
        scenarioCategory: "business_meeting",
        audioKey: "voice_n3_meeting_04",
        japanese: "社長の立場（　　　）、この新プロジェクトはリスクが大きすぎるだろう。",
        hiragana: "しゃちょうのたちば（　　　）、このしんプロジェクトはリスクがおおきすぎるだろう。",
        english: "Viewed from the president's perspective, this new project is probably too risky.",
        options: ["から見ると", "にかけては", "にこたえて", "反面"],
        correct: "から見ると",
        distractors: {
            "にかけては": {
                followUpQuestionId: "n3_g1_050_followup_karamiruto",

                nuanceExplanation: "💡 '立場にかけては' would mean 'When it comes to the skill of being in a position'. That makes no sense! We are adopting his perspective."
            },
            "にこたえて": {
                nuanceExplanation: "💡 '立場にこたえて' (in response to his position). You don't respond to a position, you respond to 'expectations' (期待)."
            },
            "反面": {
                nuanceExplanation: "💡 '社長の立場反面' is not a valid grammatical structure. You want to express 'From his view', so use 'から見ると'!"
            }
        }
    ,
        "explanation": { "en": "This phrase, \"からすると\" (kara suru to), \"から見ると\" (kara miru to), or \"から言えば\" (kara ieba), means \"from the perspective of\" or \"viewed from.\" It\'s used to express a judgment or opinion that is based on a specific role, position, or viewpoint. It emphasizes the standpoint from which a statement is made.", "ja": "これは「〜の視点から考えると」という意味で、特定の立場や役割に基づいて判断や意見を述べる際に使われます。" }},

    // --- 51. 性格や傾向：「〜がち」 [手動執筆・ツンデレ特別解説版] ---
    {
        id: "n3_g1_051",
        type: "grammar_adaptive",
        baseGrammar: "〜がち",
        scenarioCategory: "daily_trouble",
        japanese: "ハルカ部長は、好きな人の前では照れてしまい、ツンツンした態度をとり（　　　）。",
        hiragana: "ハルカぶちょうは、すきなひとのまえではてれてしまい、ツンツンしたたいどをとり（　　　）。",
        english: "Haruka-bucho tends to take a cold attitude because she gets shy in front of the person she likes.",
        options: ["がちだ", "だらけだ", "っぽいだ", "がちの"],
        correct: "がちだ",
        distractors: {
            "だらけだ": {
                followUpQuestionId: "n3_g1_051_followup_gachi",
                nuanceExplanation: "💡 'だらけ' means 'full of' (e.g. covered in mud '泥だらけ'). You can't connect it to the verb 'とり'! It's grammatically wrong."
            },
            "っぽいだ": {
                nuanceExplanation: "💡 'っぽい' means '-ish' or 'seems like' (e.g. cheap '安っぽい'). It connects to nouns or verb stems, but we say 'ツンツンしがち' to describe a recurring tendency to act cold!"
            },
            "がちの": {
                nuanceExplanation: "💡 Great eye! 'がちの' is grammatically correct when connecting to a noun (e.g. '病気がちの人'). But since this sentence ends, we must use the ending form 'がちだ'!"
            }
        },
        "explanation": {
            "en": "The grammar pattern '〜がち' (gachi) indicates a frequent tendency to do something, or a state that occurs often, usually in a negative or undesirable context (e.g., forgetting things, getting sick, or acting cold). 💖 Haruka's Secret: 'Who is taking a cold attitude?! I-I am just naturally strict! It's not a tendency or a habit, got it?!'",
            "ja": "「〜がち」は、好ましくない状態や行動になりやすい傾向（〜することが多い）を表します。接続は『動詞のます形 / 名詞 + がち』です。💖ハルカ部長の秘密：『誰がツンツンした態度をとりがちよ！？私は生まれつき厳格なだけ！ただの傾向なんかじゃないんだからね！』"
        }
    },
    // --- 52. 良くないもので満ちている：「〜だらけ」 [手動執筆・ツンデレ特別解説版] ---
    {
        id: "n3_g1_052",
        type: "grammar_adaptive",
        baseGrammar: "〜だらけ",
        scenarioCategory: "daily_trouble",
        japanese: "そんなだらしない態度（　　　）で仕事をするなんて、ハルカ部長が見たら絶対に怒るぞ。",
        hiragana: "そんなだらしないたいど（　　　）でしごとをするなんて、ハルカぶちょうがみたらぜったいにおこるぞ。",
        english: "Working with such a messy attitude... if Haruka-bucho saw you, she would definitely be furious.",
        options: ["だらけ", "がち", "っぽい", "気味"],
        correct: "だらけ",
        distractors: {
            "がち": {
                followUpQuestionId: "n3_g1_052_followup_darake",
                nuanceExplanation: "💡 'がち' attaches to verb stems or certain nouns to show a negative tendency. But when describing a surface or state covered completely in negative things (like a messy attitude), 'だらけ' is the perfect match!"
            },
            "っぽい": {
                nuanceExplanation: "💡 'っぽい' means '-ish' or 'seems like' (e.g. childish '子供っぽい'). Saying '態度っぽい' means 'seems like an attitude', which doesn't capture the state of being filled with messiness!"
            },
            "気味": {
                nuanceExplanation: "💡 '気味' expresses a slight feeling of a state (like feeling a bit cold '風邪気味'). 'だらけ' describes being completely filled/covered with a negative state."
            }
        },
        "explanation": {
            "en": "The grammar pattern '〜だらけ' (darake) means 'full of' or 'covered with,' used when a surface or state is covered in something negative (e.g., mud, dust, mistakes, or messy attitudes). 💖 Haruka's Voice: 'What do you mean, you are covered in mistakes?! Check your work three... no, ten times before showing it to me! I'm not doing this because I care about your progress, okay?!'",
            "ja": "「〜だらけ」は、「良くないものや汚いものがたくさんある、そればかりである」状態を表します。名詞に直接接続します（例：泥だらけ、間違いだらけ）。💖ハルカ部長の怒声：『何よ、間違いだらけの報告書を出して！私に見せる前に3回...ううん、10回は見直しなさい！べ、別にあんたの成長が楽しみだから言ってるんじゃないんだからね！』"
        }
    },
    // --- 53. 〜のような性質が強い：「〜っぽい」 [手動執筆・ツンデレ特別解説版] ---
    {
        id: "n3_g1_053",
        type: "grammar_adaptive",
        baseGrammar: "〜っぽい",
        scenarioCategory: "daily_observation",
        japanese: "ハルカ部長は『子ども（　　　）言い訳はよしなさい！』と叱るが、時々見せる笑顔はとても可愛い。",
        hiragana: "ハルカぶちょうは『こども（　　　）いいわけはよしなさい！』としかるが、ときどきみせるえがおはとてもかわいい。",
        english: "Haruka-bucho scolds, 'Stop making childish excuses!', but the smile she occasionally shows is very cute.",
        options: ["っぽい", "らしい", "がちの", "気味の"],
        correct: "っぽい",
        distractors: {
            "らしい": {
                followUpQuestionId: "n3_g1_053_followup_ppoi",
                nuanceExplanation: "💡 'らしい' is for positive or typical qualities of a role (e.g. 'child-like' in a healthy, innocent way). For immaturity or negative/criticizing contexts, 'っぽい' (childish) is the absolute best choice!"
            },
            "がちの": {
                followUpQuestionId: "n3_g1_053_followup_ppoi",
                nuanceExplanation: "💡 'がち' indicates a tendency, but '子どもがち' is not a valid phrase in Japanese grammar. Nice try though!"
            },
            "気味の": {
                nuanceExplanation: "💡 '気味' means a slight physical/mental state (like catching a cold '風邪気味'). You can't have a 'child-sensation'!"
            }
        },
        "explanation": {
            "en": "The grammar pattern '〜っぽい' (ppoi) means '-ish' or 'like,' describing that something strongly resembles or has the characteristics of something else. It often carries a slightly negative or subjective nuance when criticizing behavior (e.g., childish, cheap-ish). 💖 Haruka's Correction: 'Who is childish?! I am a perfectly mature, responsible department head! ...W-Why are you looking at me with that gentle smile?! Stop it!'",
            "ja": "「〜っぽい」は、そのものの性質や傾向を強く持っていること（〜のように見える、〜の感じが強い）を表します。名詞や動詞のます形に接続し、批判的・否定的な文脈でよく使われます（例：子どもっぽい、黒っぽい）。💖ハルカ部長の弁明：『誰が子どもっぽいって！？私は完璧に成熟した、責任ある部長よ！...っ、何よその温かい目は！変な風に微笑むのはやめなさい！』"
        }
    },
    // --- 54. 少しそのような状態にある：「〜気味」 [手動執筆・ツンデレ特別解説版] ---
    {
        id: "n3_g1_054",
        type: "grammar_adaptive",
        baseGrammar: "〜気味",
        scenarioCategory: "office_health",
        japanese: "ハルカ部長は『昨日から少し風邪（　　　）だからって、無理して出勤しなくていいのよ！』と怒る。",
        hiragana: "ハルカぶちょうは『きのうからすこしかぜ（　　　）だからって、むりしてしゅっきんしなくていいのよ！』とおこる。",
        english: "Haruka-bucho scolds, 'Just because you've been feeling slightly like you have a cold since yesterday, you don't have to force yourself to come to work!'",
        options: ["気味", "がち", "だらけ", "っぽい"],
        correct: "気味",
        distractors: {
            "がち": {
                followUpQuestionId: "n3_g1_054_followup_gimi",
                nuanceExplanation: "💡 'がち' implies a high frequency over time (e.g. 'prone to catching colds all the time'). But here, the speaker is talking about a temporary, slight physical change happening *right now*, making '気味' perfect!"
            },
            "だらけ": {
                nuanceExplanation: "💡 'だらけ' means 'covered with negative physical things' (like mud). You can't be covered in a cold physically!"
            },
            "っぽい": {
                nuanceExplanation: "💡 'っぽい' means '-ish' (resembling something deeply). '風邪っぽい' is used for subjective feelings, but when expressing a slight, objective change in state or body condition, '風邪気味' is the classic, elite choice!"
            }
        },
        "explanation": {
            "en": "The grammar pattern '〜気味' (gimi) means 'feeling slightly...' or 'showing signs of a state.' It is used for physical or mental changes that are starting to happen (e.g., catching a cold, feeling tired, or being nervous). 💖 Haruka's Logic: 'Who is worried about your health?! I just don't want you spreading germs in my department, okay?! So go home and rest already!'",
            "ja": "「〜気味（ぎみ）」は、「少し〜の傾向がある、〜の感じがする」という、現在の身体的・精神的な好ましくない状態の変化を表します。名詞や動詞のます形に接続します（例：風邪気味、緊張気味）。💖ハルカ部長の論理：『誰が健康状態を心配してるって！？私の部署で風邪のウイルスをまき散らされたら大迷惑だから言ってるの！だから早く帰って寝なさい！』"
        }
    },
    // --- 55. 良くない結果の強い原因・理由：「〜ばかりに」 [手動執筆・ツンデレ特別解説版] ---
    {
        id: "n3_g1_055",
        type: "grammar_adaptive",
        baseGrammar: "〜ばかりに",
        scenarioCategory: "daily_complaint",
        japanese: "ハルカ部長の優しい笑顔を少し見てしまった（　　　）、一日中ドキドキして仕事に集中できなかった。",
        hiragana: "ハルカぶちょうのやさしいえがおをすこしみてしまった（　　　）、いちにちじゅうドキドキしてしごとにしゅうちゅうできなかった。",
        english: "Just because I saw Haruka-bucho's gentle smile for a brief moment, I was nervous all day and couldn't concentrate on my work.",
        options: ["ばかりに", "おかげで", "ことに", "からには"],
        correct: "ばかりに",
        distractors: {
            "おかげで": {
                followUpQuestionId: "n3_g1_055_followup_bakarini",
                nuanceExplanation: "💡 'おかげで' is for thanking someone for a positive result (e.g., 'Thanks to you, I succeeded'). Here, the speaker is complaining about being unable to concentrate, so 'おかげで' sounds a bit too sarcastic or weird!"
            },
            "ことに": {
                nuanceExplanation: "💡 '〜ことに' emphasizes the speaker's emotion first (e.g., 'To my surprise...'). It doesn't connect to show a strong 'bad cause' like 'just because of X'."
            },
            "からには": {
                nuanceExplanation: "💡 'からには' sounds like a vow or determination ('Since I have seen it, I MUST do Y'). It doesn't fit the 'unfortunate result of a single small action' context."
            }
        },
        "explanation": {
            "en": "The grammar pattern '〜ばかりに' (bakari ni) means 'just because of' or 'solely due to.' It is used when a single minor action or cause leads to a disproportionately negative, regrettable, or embarrassing result. 💖 Haruka's Reply: 'W-What are you saying?! You couldn't concentrate on work because of MY smile?! That's... that's just a lack of your professional focus! Don't blame me, you dummy!'",
            "ja": "「〜ばかりに」は、「ただ〜したことだけが原因で、大変悪い結果になってしまった」という強い後悔や恨みの気持ちを表します。動詞の普通形に接続します。💖ハルカ部長の反論：『な、何言ってるのよあんた！私の笑顔のせいで仕事に集中できなかったって！？それは...それはあんたの集中力が足りないだけじゃない！私のせいにしないでよね、バカ！』"
        }
    },
    // --- 56. 精神的な不可能：「〜がたい」 [手動執筆・ツンデレ特別解説版] ---
    {
        id: "n3_g1_056",
        type: "grammar_adaptive",
        baseGrammar: "〜がたい",
        scenarioCategory: "daily_observation",
        japanese: "ハルカ部長は『あんたみたいな不器用な人を嫌うなんて、私には全くし（　　　）ことよ。』とそっぽを向いた。",
        hiragana: "ハルカぶちょうは『あんたみたいなぶきようなひとをきらうなんて、わたしにはまったくし（　　　）ことよ。』とそっぽをむいた。",
        english: "Haruka-bucho looked away and mumbled, 'Disliking a clumsy person like you... that is something truly hard for me to do.'",
        options: ["がたい", "にくい", "かねない", "づらい"],
        correct: "がたい",
        distractors: {
            "にくい": {
                followUpQuestionId: "n3_g1_056_followup_gatai",
                nuanceExplanation: "💡 'にくい' describes a physical difficulty (e.g. 'hard to walk'). Disliking or loving someone is a deep psychological/emotional process! For things that are psychologically impossible to perform, '〜がたい' is the legendary choice."
            },
            "かねない": {
                nuanceExplanation: "💡 'かねない' means 'might accidentally do something bad'. Saying 'disliking you is something I might accidentally do' doesn't fit her subtle confession at all!"
            },
            "づらい": {
                nuanceExplanation: "💡 'づらい' implies pain or discomfort while performing a physical/mental action. 'しがたい' emphasizes a total psychological block ('it is impossible for my heart to do X')."
            }
        },
        "explanation": {
            "en": "The grammar pattern '〜...がたい' (gatai) means 'difficult to do' or 'impossible to do' in a purely psychological, emotional, or acceptance-based context (e.g., hard to forgive, hard to believe, hard to do). 💖 Haruka's Whisper: 'I... I didn't mean anything weird! Clumsy assistants are troublesome, but... disliking someone who works so hard is just... logically and emotionally impossible for me, that's all!'",
            "ja": "「〜がちだ」や他の不可能と違い、「〜がたい」は精神的・心理的に「そうすることが極めて困難である、不可能である」という強い主観的感情を表します。動詞のます形に接続します（例：信じがたい、許しがたい、受け入れがたい）。💖ハルカ部長のつぶやき：『変な意味で言ったんじゃないわよ！不器用な助手は手がかかるけど...あんなに一生懸命な人を嫌いになるなんて、私の心には絶対に無理なことなんだからね！』"
        }
    }

];
