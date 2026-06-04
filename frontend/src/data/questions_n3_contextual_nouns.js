// src/data/questions_n3_contextual_nouns.js
// JLPT N3 Contextual Nouns (Lv 1): 文脈名詞とコロケーション
// [The Ultimate Adaptive Structure] - ニュアンス解説・リカバリー罠問題・シナリオ属性・4択データ付き
// 25 Master Patterns + 25 Follow-ups (Total 50 highly rigorous questions - All explanations in English)

export const n3_contextual_nouns = [
    // --- 1. 日程 vs 日付 ---
    {
        id: "n3_noun_001", type: "grammar_adaptive", baseGrammar: "日程 / 日付", scenarioCategory: "business_planning", audioKey: "voice_n3_noun_001",
        japanese: "来週(らいしゅう)までに、海外(かいがい)出張(しゅっちょう)の（　　　）を組(く)んで、私(わたし)に提出(ていしゅつ)してください。",
        english: "Please put together the schedule for the overseas business trip by next week and submit it to me.",
        options: ["日程", "日付", "期間", "時間割"], ruby_options: ["日(にっ)程(てい)", "日(ひ)付(づけ)", "期(き)間(かん)", "時(じ)間(かん)割(わり)"], correct: "日程",
        distractors: {
            "日付": {
                nuanceExplanation: "❌ 'Hizuke' simply refers to the 'date' (the number on a calendar, like mm/dd). You cannot use the verb 'kumu' (to put together/organize) with 'hizuke'. When organizing an entire itinerary or plan, you must use the collocation 'nittei (schedule) o kumu'.",
                followUpQuestion: {
                    id: "n3_noun_001_followup_hizuke", type: "grammar_recovery",
                    japanese: "申込書(もうしこみしょ)の右(みぎ)上(うえ)に、今日(きょう)の（　　　）を忘(わす)れずに入(にゅう)力(りょく)してください。",
                    english: "Please do not forget to fill in today's date in the upper right corner of the application form.",
                    options: ["日付", "日程", "期間", "カレンダー"], ruby_options: ["日(ひ)付(づけ)", "日(にっ)程(てい)", "期(き)間(かん)", "カレンダー"], correct: "日付",
                    distractors: { "日程": { nuanceExplanation: "❌ What you 'write down' (kinyuu suru) on a document is the calendar number, so 'hizuke' (date) is the absolute correct answer, not an entire 'schedule' (nittei)." } }
                }
            },
            "期間": { nuanceExplanation: "❌ 'Kikan' refers to 'period/duration'. While you can say 'extend a period' (noba-su), you do not 'kumu' (organize) a duration." },
            "時間割": { nuanceExplanation: "❌ 'Jikan-wari' is only used for school class schedules or exam timetables, never for business trips." }
        }
    ,
        "explanation": { "en": "「スケジュール」 (sukejūru) means a plan that lists events and the times at which they are expected to happen. It\'s essentially a timetable or itinerary. You often use it with verbs like 「組む (kumu)」 to create a schedule, or 「変更する (henkō suru)」 to change one. This word is commonly used in business and daily life for planning various activities and appointments.", "ja": "「スケジュール」は、予定や行動の時間を具体的に決めた計画のことです。「組む」や「立てる」と一緒によく使われ、仕事やプライベートの予定を管理する際に便利です。" }},
    // --- 2. 物価 vs 値段 ---
    {
        id: "n3_noun_002", type: "grammar_adaptive", baseGrammar: "値段 / 物価", scenarioCategory: "daily_economy", audioKey: "voice_n3_noun_002",
        japanese: "最近(さいきん)は世(よ)の中(なか)の（　　　）がどんどん上(あ)がって、同(おな)じ給料(きゅうりょう)では生活(せいかつ)が大変(たいへん)になってきた。",
        english: "Recently, prices in the world generally have been rising steadily, making it difficult to live on the same salary.",
        options: ["物価", "値段", "料金", "金額"], ruby_options: ["物(ぶっ)価(か)", "値(ね)段(だん)", "料(りょう)金(きん)", "金(きん)額(がく)"], correct: "物価",
        distractors: {
            "値段": {
                nuanceExplanation: "❌ 'Nedan' is used for the price of 'a specific, individual item' (like an apple at the supermarket). When talking about inflation or the general cost of living in society ('yononaka no...'), you must strictly use 'bukka' (commodity prices).",
                followUpQuestion: {
                    id: "n3_noun_002_followup_nedan", type: "grammar_recovery",
                    japanese: "このカバン、すごく高(たか)そうに見(み)えるけど、本当(ほんとう)の（　　　）はいくらなの？",
                    english: "This bag looks really expensive, but what is its actual price?",
                    options: ["値段", "物価", "料金", "金額"], ruby_options: ["値(ね)段(だん)", "物(ぶっ)価(か)", "料(りょう)金(きん)", "金(きん)額(がく)"], correct: "値段",
                    distractors: { "物価": { nuanceExplanation: "❌ You are asking about the cost of a specific physical item (the bag), so 'bukka' (general societal prices) is incorrect." } }
                }
            },
            "料金": { nuanceExplanation: "❌ 'Ryoukin' refers to fees or charges you pay 'for a service received' (like electricity bills or taxi fares)." },
            "金額": { nuanceExplanation: "❌ 'Kingaku' simply refers to the 'numerical amount of money' (e.g., total sum)." }
        }
    ,
        "explanation": { "en": "「物価」 (bukka) refers to the general level of prices for goods and services in an economy, or the cost of living. When 「物価が上がる (bukka ga agaru)」, it means prices are increasing, and 「物価が下がる (bukka ga sagaru)」 means prices are decreasing. This term is crucial for understanding economic conditions and how they affect daily life and purchasing power.", "ja": "「物価」は、世の中の商品やサービスの一般的な値段のことです。「物価が上がる」「物価が下がる」のように使われ、経済状況や生活費について話す際によく登場します。" }},
    // --- 3. きっかけ vs 原因 ---
    {
        id: "n3_noun_003", type: "grammar_adaptive", baseGrammar: "きっかけ / 原因", scenarioCategory: "friends_invitation", audioKey: "voice_n3_noun_003",
        japanese: "私(わたし)たちが仲良(なかよ)くなった（　　　）は、飛行機(ひこうき)で隣(となり)の席(せき)に座(すわ)ったことです。",
        english: "The trigger (how it started) for us becoming good friends was sitting next to each other on an airplane.",
        options: ["きっかけ", "原因", "理由", "最初"], ruby_options: ["きっかけ", "原(げん)因(いん)", "理(り)由(ゆう)", "最(さい)初(しょ)"], correct: "きっかけ",
        distractors: {
            "原因": {
                nuanceExplanation: "❌ 'Gen-in' acts as 'cause' and is fundamentally used for the source of negative results or problems (like accidents or failures). For the start of something positive, like becoming friends, you must use 'kikkake' (trigger/opportunity).",
                followUpQuestion: {
                    id: "n3_noun_003_followup_genin", type: "grammar_recovery",
                    japanese: "昨日(きのう)発生(はっせい)した交通(こうつう)事故(じこ)の（　　　）は、運転手(うんてんしゅ)の居眠(いねむ)りだったそうだ。",
                    english: "I heard that the cause of the traffic accident that occurred yesterday was the driver falling asleep.",
                    options: ["原因", "きっかけ", "理由", "最初"], ruby_options: ["原(げん)因(いん)", "きっかけ", "理(り)由(ゆう)", "最(さい)初(しょ)"], correct: "原因",
                    distractors: { "きっかけ": { nuanceExplanation: "❌ Since this deals with the source of a negative result (a car accident), 'gen-in' is the correct and natural word." } }
                }
            },
            "理由": { nuanceExplanation: "❌ 'Riyuu' (reason) would require a motive, such as 'because he was kind'. 'Just sitting next to someone' is primarily an opportunity/trigger." },
            "最初": { nuanceExplanation: "❌ Using the phrase '〜shita saisho wa' (the first time doing ~) does not structurally or logically fit here." }
        }
    ,
        "explanation": { "en": "「きっかけ」 (kikkake) means a trigger, a cause, or an opportunity that starts something new or leads to a change. It\'s the event or reason that initiates an action, a relationship, or a development. You might say 「〜がきっかけで (〜 ga kikkake de)」 to indicate that something was the starting point for a subsequent event or outcome.", "ja": "「きっかけ」は、何か新しいことを始めたり、変化が起きたりする直接的な原因や機会のことです。「〜がきっかけで」のように使われ、物事の始まりや理由を説明する際に便利な言葉です。" }},
    // --- 4. 注文 vs 予約 ---
    {
        id: "n3_noun_004", type: "grammar_adaptive", baseGrammar: "注文 / 予約", scenarioCategory: "restaurant_ordering", audioKey: "voice_n3_noun_004",
        japanese: "レストランの席(せき)に座(すわ)ってメニューを確(たし)かめ、すぐにウェイターに料理(りょうり)の（　　　）をした。",
        english: "I sat down at the restaurant, checked the menu, and immediately placed an order for food with the waiter.",
        options: ["注文", "予約", "お願い", "計画"], ruby_options: ["注(ちゅう)文(もん)", "予(よ)約(やく)", "お願(ねが)い", "計(けい)画(かく)"], correct: "注文",
        distractors: {
            "予約": {
                nuanceExplanation: "❌ 'Yoyaku' (reservation) means securing something 'in advance for the future'. Since you are already sitting at the table in the restaurant and speaking directly to the waiter in front of you, you must use 'chuumon' (order).",
                followUpQuestion: {
                    id: "n3_noun_004_followup_yoyaku", type: "grammar_recovery",
                    japanese: "明日(あした)は彼女(かのじょ)の誕生日(たんじょうび)だから、景色(けしき)のいいレストランを（　　　）しておこう。",
                    english: "Tomorrow is my girlfriend's birthday, so I should book a restaurant with a nice view.",
                    options: ["予約", "注文", "お願い", "計画"], ruby_options: ["予(よ)約(やく)", "注(ちゅう)文(もん)", "お願(ねが)い", "計(けい)画(かく)"], correct: "予約",
                    distractors: { "注文": { nuanceExplanation: "❌ Securing a spot at a restaurant beforehand for an event in the future is always a 'yoyaku' (reservation), not an order." } }
                }
            },
            "お願い": { nuanceExplanation: "❌ In Japanese collocations, the noun phrase 'ryouri no onegai o shita' (literally: made a food's favor) is highly unnatural. Instead, 'chuumon o onegai shita' is correct." },
            "計画": { nuanceExplanation: "❌ 'Planning a meal' while sitting at a table with a waiter right in front of you breaks logical context." }
        }
    ,
        "explanation": { "en": "「注文」 (chūmon) refers to the act of ordering goods or services. This term is commonly used in restaurants, online shopping, or when requesting a custom-made item. You typically use it with 「する (suru)」, as in 「料理を注文する (ryōri o chūmon suru)」 (to order food), or 「〜を注文してください (〜 o chūmon shite kudasai)」 (please order ~).", "ja": "「注文」は、商品やサービスを依頼することです。レストランで料理を頼んだり、ネットで買い物をしたりする時によく使われます。「注文する」という形で使うのが一般的です。" }},
    // --- 5. 発見 vs 発明 ---
    {
        id: "n3_noun_005", type: "grammar_adaptive", baseGrammar: "発見 / 発明", scenarioCategory: "science_history", audioKey: "voice_n3_noun_005",
        japanese: "人間(にんげん)が初(はじ)めて電気(でんき)を（　　　）したおかげで、今(いま)の便利(べんり)な生活(せいかつ)がある。",
        english: "Thanks to humans inventing electricity for the first time, we have the convenient life we do today.",
        options: ["発明", "発見", "発展", "発生"], ruby_options: ["発(はつ)明(めい)", "発(はっ)見(けん)", "発(はっ)展(てん)", "発(はっ)生(せい)"], correct: "発明",
        distractors: {
            "発見": {
                nuanceExplanation: "❌ [発見] (hakken) is discovering something that already exists in nature (like a star or an island). [発明] (hatsumei) is inventing a new machine or system that did not exist before from zero.",
                followUpQuestion: {
                    id: "n3_noun_005_followup_hakken", type: "grammar_recovery",
                    japanese: "宇宙(うちゅう)の遠(とお)くにある、地球(ちきゅう)とよく似(に)た新(あたら)しい星(ほし)が（　　　）された。",
                    english: "A new planet very similar to Earth has been discovered far away in the universe.",
                    options: ["発見", "発明", "発展", "発生"], ruby_options: ["発(はっ)見(けん)", "発(はつ)明(めい)", "発(はっ)展(てん)", "発(はっ)生(せい)"], correct: "発見",
                    distractors: { "発明": { nuanceExplanation: "❌ Since the star already existed and was simply found by people, you use 'hakken' (discovery), not 'hatsumei' (invention)." } }
                }
            },
            "発展": { nuanceExplanation: "❌ 'Hatten' means to develop or grow (like an economy or city). Humans did not 'develop' electricity into existence." },
            "発生": { nuanceExplanation: "❌ 'Hassei' means for something to occur or arise naturally (like a typhoon or a problem). Humans do not intentionally 'hassei' electricity as an achievement." }
        }
    ,
        "explanation": { "en": "「発明」 (hatsumei) means an invention or the act of inventing something entirely new and useful that did not exist before. It typically refers to a scientific or technological creation. You often use it with 「する (suru)」, as in 「電気を発明する (denki o hatsumei suru)」 (to invent electricity), highlighting the creation of groundbreaking innovations.", "ja": "「発明」は、今までなかった新しい技術や物を生み出すこと、またはその物のことです。「〜を発明する」のように使われ、画期的な発見や創造を表現する際に使います。" }},
    // --- 6. 修理 vs 修正 ---
    {
        id: "n3_noun_006", type: "grammar_adaptive", baseGrammar: "修理 / 修正", scenarioCategory: "fixing_things", audioKey: "voice_n3_noun_006",
        japanese: "電源(でんげん)が入(はい)らなくなったので、パソコンを（　　　）に出(だ)す予定(よてい)だ。",
        english: "Since the power won't turn on, I plan to send my computer for repair.",
        options: ["修理", "修正", "休養", "修復"], ruby_options: ["修(しゅう)理(り)", "修(しゅう)正(せい)", "休(きゅう)養(よう)", "修(しゅう)復(ふく)"], correct: "修理",
        distractors: {
            "修正": {
                nuanceExplanation: "❌ [修理] (shuuri) is used for fixing physical objects or machines that are broken. [修正] (shuusei) is used for correcting mistakes in documents, data, or plans.",
                followUpQuestion: {
                    id: "n3_noun_006_followup_shuusei", type: "grammar_recovery",
                    japanese: "提出(ていしゅつ)する前(まえ)に、レポートの誤字(ごじ)や脱字(だつじ)がないか（　　　）してください。",
                    english: "Before submitting, please correct any typos or omitted characters in the report.",
                    options: ["修正", "修理", "休養", "修復"], ruby_options: ["修(しゅう)正(せい)", "修(しゅう)理(り)", "休(きゅう)養(よう)", "修(しゅう)復(ふく)"], correct: "修正",
                    distractors: { "修理": { nuanceExplanation: "❌ Since you are fixing text/data in a document, you must use 'shuusei' (correction), not 'shuuri' (repair)." } }
                }
            },
            "休養": { nuanceExplanation: "❌ 'Kyuuyou' means rest or recuperation for a human body. Computers do not take rests." },
            "修復": { nuanceExplanation: "❌ 'Shuufuku' is used for restoring art, ancient ruins, or damaged relationships, but 'shuuri' is the absolute standard for everyday machines like computers." }
        }
    ,
        "explanation": { "en": "「修理」 (shūri) means to repair or mend something that is broken, damaged, or not functioning correctly. It involves fixing items like electronics, cars, or household appliances. You use it with 「する (suru)」, as in 「パソコンを修理する (pasokon o shūri suru)」 (to repair a computer), or 「修理に出す (shūri ni dasu)」 (to send for repair).", "ja": "「修理」は、壊れたものや動かなくなったものを直すことです。パソコンや電化製品、車などを直す時によく使います。「修理する」や「修理に出す」という形で使います。" }},
    // --- 7. 被害 vs 損害 ---
    {
        id: "n3_noun_007", type: "grammar_adaptive", baseGrammar: "被害 / 損害", scenarioCategory: "news_disaster", audioKey: "voice_n3_noun_007",
        japanese: "昨日(きのう)の大雨(おおあめ)で、多(おお)くの家(いえ)が浸水(しんすい)するという甚大(じんだい)な（　　　）を受(う)けた。",
        english: "Due to yesterday's heavy rain, many houses suffered tremendous damage by being flooded.",
        options: ["被害", "損害", "公害", "災害"], ruby_options: ["被(ひ)害(がい)", "損(そん)害(がい)", "公(こう)害(がい)", "災(さい)害(がい)"], correct: "被害",
        distractors: {
            "損害": {
                nuanceExplanation: "❌ 'Songai' focuses on 'a large financial or business loss'. When describing direct physical pain or structural damage suffered due to natural disasters, 'higai' (damage/harm suffered) is the most appropriate and strictly used term.",
                followUpQuestion: {
                    id: "n3_noun_007_followup_songai", type: "grammar_recovery",
                    japanese: "あのIT企業(きぎょう)はシステム（　　　）の不具合(ふぐあい)により、数十(すうじゅう)億円(おくえん)の（　　　）を出(だ)した。",
                    english: "That IT company caused billions of yen in losses due to a system malfunction.",
                    options: ["損害", "被害", "公害", "災害"], ruby_options: ["損(そん)害(がい)", "被(ひ)害(がい)", "公(こう)害(がい)", "災(さい)害(がい)"], correct: "損害",
                    distractors: { "被害": { nuanceExplanation: "❌ Since this represents a massive monetary and business loss resulting from an error, 'songai' is the most natural term." } }
                }
            },
            "公害": { nuanceExplanation: "❌ 'Kougai' signifies 'public pollution' caused by corporate activities, not sudden rain damage." },
            "災害": { nuanceExplanation: "❌ The disaster ('saigai') is the event itself that happened. You do not say 'received a disaster' ('saigai o uketa'); you say 'received damage from it'." }
        }
    ,
        "explanation": { "en": "「被害」 (higai) refers to damage or harm inflicted upon something or someone, often as a result of a disaster, accident, or malicious act. It can be physical damage to property or emotional/financial harm. It is frequently used with 「〜を受ける (〜 o ukeru)」, meaning \"to suffer damage,\" or 「〜を与える (〜 o ataeru)」, meaning \"to inflict damage.\"", "ja": "「被害」は、災害や事故、犯罪などによって人や物に与えられた損害や損なわれた状態のことです。「被害を受ける」や「被害を与える」という形でよく使われます。" }},
    // --- 8. 不満 vs 不足 ---
    {
        id: "n3_noun_008", type: "grammar_adaptive", baseGrammar: "往復 / 片道", scenarioCategory: "travel_transportation", audioKey: "voice_n3_noun_008",
        japanese: "帰(かえ)りは友達(ともだち)の車(くるま)に乗(の)せてもらう予定(よてい)なので、新幹線(しんかんせん)のチケットは（　　　）だけ買(か)いました。",
        english: "I plan to get a ride in my friend's car on the way back, so I only bought a one-way Shinkansen ticket.",
        options: ["片道", "往復", "指定", "自由"], ruby_options: ["片(かた)道(みち)", "往(おう)復(ふく)", "指(し)定(てい)", "自(じ)由(ゆう)"], correct: "片道",
        distractors: {
            "往復": {
                nuanceExplanation: "❌ The context explicitly states 'I'll get a ride on the way back' (kaeri wa). Since you don't need a return ticket, you only buy 'katamichi' (one-way), not 'oufuku' (round-trip).",
                followUpQuestion: {
                    id: "n3_noun_008_followup_oufuku", type: "grammar_recovery",
                    japanese: "大阪(おおさか)での会議(かいぎ)が終わ(おわ)ったらその日(ひ)のうちに東京(とうきょう)に帰(かえ)るので、（　　　）のチケットをお願(ねが)いします。",
                    english: "I will return to Tokyo on the same day after the meeting in Osaka, so please get me a round-trip ticket.",
                    options: ["往復", "片道", "指定", "自由"], ruby_options: ["往(おう)復(ふく)", "片(かた)道(みち)", "指(し)定(てい)", "自(じ)由(ゆう)"], correct: "往復",
                    distractors: { "片道": { nuanceExplanation: "❌ The sentence states you are going to Osaka and returning to Tokyo, which means you need a 'oufuku' (round-trip) ticket." } }
                }
            },
            "指定": { nuanceExplanation: "❌ 'Shitei' (reserved) doesn't contrast logically with 'only going one way'." },
            "自由": { nuanceExplanation: "❌ 'Jiyuu' (unreserved) does not match the reason provided in the first clause." }
        }
    ,
        "explanation": { "en": "「片道」 (katamichi) means one-way or single trip. It describes a journey or ticket that goes only in one direction, without returning to the starting point. This term is often used when purchasing transportation tickets, like a 「片道切符 (katamichi kippu)」 (one-way ticket), as opposed to 「往復 (ōfuku)」 for a round trip.", "ja": "「片道」は、目的地までの一方向だけの道のりや、そのチケットのことです。交通機関の切符を買うときによく使い、「片道切符」のように使われます。反対は「往復」です。" }},
    // --- 9. 違反 vs 犯罪 ---
    {
        id: "n3_noun_009", type: "grammar_adaptive", baseGrammar: "違反 / 犯罪", scenarioCategory: "breaking_rules", audioKey: "voice_n3_noun_009",
        japanese: "銀行(ぎんこう)の強盗(ごうとう)や人(ひと)を傷(きず)つけるような行為(こうい)は、絶対(ぜったい)に許(ゆる)されない（　　　）だ。",
        english: "Acts like bank robbery or hurting people are absolute crimes that cannot be forgiven.",
        options: ["犯罪", "違反", "反省", "反対"], ruby_options: ["犯(はん)罪(ざい)", "違(い)反(はん)", "反(はん)省(せい)", "反(はん)対(たい)"], correct: "犯罪",
        distractors: {
            "違反": {
                nuanceExplanation: "❌ [違反] (ihan) is breaking a rule, regulation, or a minor law (like a parking violation). [犯罪] (hanzai) refers to a severe, serious crime against the law (like robbery or murder) that gets you arrested by police.",
                followUpQuestion: {
                    id: "n3_noun_009_followup_ihan", type: "grammar_recovery",
                    japanese: "ここ(ここ)に車(くるま)を止(と)めると、駐車(ちゅうしゃ)（　　　）の切符(きっぷ)を切(き)られて罰金(ばっきん)を払(はら)うことになる。",
                    english: "If you park your car here, you will get a parking violation ticket and have to pay a fine.",
                    options: ["違反", "犯罪", "反省", "反対"], ruby_options: ["違(い)反(はん)", "犯(はん)罪(ざい)", "反(はん)省(せい)", "反(はん)対(たい)"], correct: "違反",
                    distractors: { "犯罪": { nuanceExplanation: "❌ Parking in the wrong spot is breaking a traffic rule (ihan), but you don't usually call it a heavy 'hanzai' (crime)." } }
                }
            },
            "反省": { nuanceExplanation: "❌ 'Hansei' means self-reflection or regret. It doesn't mean a criminal act." },
            "反対": { nuanceExplanation: "❌ 'Hantai' means opposite or objection." }
        }
    ,
        "explanation": { "en": "「犯罪」 (hanzai) refers to a crime or an illegal act that is punishable by law. It encompasses a wide range of unlawful activities, from minor offenses to serious felonies. You can use it with 「〜を犯す (〜 o okasu)」 to mean \"to commit a crime,\" or simply when discussing criminal acts and their legal consequences.", "ja": "「犯罪」は、法律で禁止されている行為や、罰せられるべき行為のことです。強盗や窃盗、暴行など、様々な違法行為全般を指します。「犯罪を犯す」のように使います。" }},
    // --- 10. 現金 vs 貯金 ---
    {
        id: "n3_noun_010", type: "grammar_adaptive", baseGrammar: "現金 / 貯金", scenarioCategory: "shopping_money", audioKey: "voice_n3_noun_010",
        japanese: "この店(みせ)はクレジットカードが使(つか)えないので、支払(しはら)いは（　　　）でお願(ねが)いします。",
        english: "This store does not accept credit cards, so please pay in cash.",
        options: ["現金", "貯金", "代金", "賞金"], ruby_options: ["現(げん)金(きん)", "貯(ちょ)金(きん)", "代(だい)金(きん)", "賞(しょう)金(きん)"], correct: "現金",
        distractors: {
            "貯金": {
                nuanceExplanation: "❌ 'Chokin' means savings (money kept in a bank). You don't use the 'savings' itself directly for an immediate physical payment method; you use 'genkin' (cash).",
                followUpQuestion: {
                    id: "n3_noun_010_followup_chokin", type: "grammar_recovery",
                    japanese: "将来(しょうらい)、家(いえ)を建(た)てるために少(すこ)しずつ銀行(ぎんこう)に（　　　）をしている。",
                    english: "I am slowly saving money in the bank to build a house in the future.",
                    options: ["貯金", "現金", "代金", "賞金"], ruby_options: ["貯(ちょ)金(きん)", "現(げん)金(きん)", "代(だい)金(きん)", "賞(しょう)金(きん)"], correct: "貯金",
                    distractors: { "現金": { nuanceExplanation: "❌ For the act of setting aside money in a bank account, 'chokin' (saving money) is the absolute correct action." } }
                }
            },
            "代金": { nuanceExplanation: "❌ 'Daikin' means 'the price to be paid', but 'pay BY price' doesn't fit the sentence 'X de onegaishimasu', which demands a payment method like cash/genkin." },
            "賞金": { nuanceExplanation: "❌ 'Shoukin' refers to prize money from a contest." }
        }
    ,
        "explanation": { "en": "「現金」 (genkin) refers to cash, meaning money in the form of banknotes and coins. It\'s used for direct payment, in contrast to credit cards, digital payments, or checks. You often hear phrases like 「現金で支払う (genkin de shiharau)」 (to pay in cash) or 「現金を持っている (genkin o motte iru)」 (to have cash on hand).", "ja": "「現金」は、紙幣や硬貨など、手元にあるお金のことです。クレジットカードや電子マネーなどではない、直接的な支払いに使います。「現金で払う」という形で使います。" }},
    // --- 11. 入場 vs 出席 ---
    {
        id: "n3_noun_011", type: "grammar_adaptive", baseGrammar: "入場 / 出席", scenarioCategory: "events", audioKey: "voice_n3_noun_011",
        japanese: "あの遊園地(ゆうえんち)は、週末(しゅうまつ)になると（　　　）するための券(けん)を買(か)う人(ひと)で大行列(だいぎょうれつ)ができる。",
        english: "On weekends, that amusement park has a huge line of people buying tickets to enter.",
        options: ["入場", "出席", "入学", "入国"], ruby_options: ["入(にゅう)場(じょう)", "出(しゅっ)席(せき)", "入(にゅう)学(がく)", "入(にゅう)国(こく)"], correct: "入場",
        distractors: {
            "出席": {
                nuanceExplanation: "❌ 'Shusseki' means attendance at an event or meeting. You do not 'attend' a physical place like an amusement park; you physically 'enter' it (nyuujou).",
                followUpQuestion: {
                    id: "n3_noun_011_followup_shusseki", type: "grammar_recovery",
                    japanese: "明日(あした)の午後(ごご)、重要(じゅうよう)な会議(かいぎ)があるので、必(かなら)ず（　　　）してください。",
                    english: "There is an important meeting tomorrow afternoon, so please be sure to attend.",
                    options: ["出席", "入場", "入学", "入国"], ruby_options: ["出(しゅっ)席(せき)", "入(にゅう)場(じょう)", "入(にゅう)学(がく)", "入(にゅう)国(こく)"], correct: "出席",
                    distractors: { "入場": { nuanceExplanation: "❌ A meeting is not a facility. You 'attend' (shusseki) a meeting, rather than just 'entering' (nyuujou) it." } }
                }
            },
            "入学": { nuanceExplanation: "❌ 'Nyuugaku' means entering a school." },
            "入国": { nuanceExplanation: "❌ 'Nyuukoku' means entering a country." }
        }
    ,
        "explanation": { "en": "「入場」 (nyūjō) means entry or admission into a venue or event. It is often used in contexts where a ticket or fee is required to enter, such as an amusement park, concert, or exhibition. You use it with 「する (suru)」, as in 「入場する (nyūjō suru)」 (to enter), or combined with 「券 (ken)」 for 「入場券 (nyūjōken)」 (admission ticket).", "ja": "「入場」は、施設や会場、イベントなどに入ることです。チケットや料金が必要な場所でよく使われます。「入場する」や「入場券」のように使って表現します。" }},
    // --- 12. 実物 vs 本物 ---
    {
        id: "n3_noun_012", type: "grammar_adaptive", baseGrammar: "実物 / 本物", scenarioCategory: "online_shopping", audioKey: "voice_n3_noun_012",
        japanese: "ネットの通信(つうしん)販売(はんばい)は、届(とど)いた（　　　）を見(み)ると写真(しゃしん)で見(み)た色(いろ)よりも少(すこ)し暗(くら)いことがある。",
        english: "In online shopping, when you look at the actual item that arrives, the color might be a little darker than what you saw in the photo.",
        options: ["実物", "本物", "人物", "真実"], ruby_options: ["実(じつ)物(ぶつ)", "本(ほん)物(もの)", "人(じん)物(ぶつ)", "真(しん)実(じつ)"], correct: "実物",
        distractors: {
            "本物": {
                nuanceExplanation: "❌ 'Honmono' means 'genuine or authentic' (as opposed to a fake/knockoff). When comparing a picture in a catalog to the 'actual physical item you can hold', you must use 'jitsubutsu' (the real item).",
                followUpQuestion: {
                    id: "n3_noun_012_followup_honmono", type: "grammar_recovery",
                    japanese: "このカバンはブランド品(ひん)の（　　　）ではなく、非常(ひじょう)によくできた偽物(にせもの)（コピー品(ひん)）だ。",
                    english: "This bag is not a real brand-name product, but a very well-made fake (copy).",
                    options: ["本物", "実物", "人物", "真実"], ruby_options: ["本(ほん)物(もの)", "実(じつ)物(ぶつ)", "人(じん)物(ぶつ)", "真(しん)実(じつ)"], correct: "本物",
                    distractors: { "実物": { nuanceExplanation: "❌ This is a direct contrast against 'nisemono' (fake), so 'honmono' (genuine) is the absolute correct answer." } }
                }
            },
            "人物": { nuanceExplanation: "❌ 'Jinbutsu' means 'person'. It cannot be used when talking about an internet shopping product." },
            "真実": { nuanceExplanation: "❌ 'Shinjitsu' refers to 'the truth of a story/fact', never a physical object like clothing." }
        }
    ,
        "explanation": { "en": "「実物」 (jitsubutsu) refers to the actual item or the real thing itself, as opposed to a picture, model, or description. It\'s used when you want to emphasize seeing or experiencing the object in person. For example, 「実物を見る (jitsubutsu o miru)」 means \"to see the actual item,\" highlighting the difference from a mere image.", "ja": "「実物」は、写真や模型などではなく、本物の品物や実際のもののことです。写真と色が違うなど、見た目と現実の違いを話すときによく使われます。" }},
    // --- 13. 返品 vs 返却 vs 返金 vs 交換 ---
    {
        id: "n3_noun_013", type: "grammar_adaptive", baseGrammar: "返品 / 返却", scenarioCategory: "shopping_claims", audioKey: "voice_n3_noun_013",
        japanese: "買(か)ったシャツのサイズが合(あ)わなかったので、商品(しょうひん)をお店(みせ)に（　　　）した。",
        english: "The shirt I bought didn't fit, so I returned the product to the store.",
        options: ["返品", "返却", "返金", "交換"], ruby_options: ["返(へん)品(ぴん)", "返(へん)却(きゃく)", "返(へん)金(きん)", "交(こう)換(かん)"], correct: "返品",
        distractors: {
            "返却": {
                nuanceExplanation: "❌ 'Henkyaku' is returning borrowed items (e.g., DVDs, library books). For items you bought, use 'Henpin' (return goods).",
                followUpQuestion: {
                    id: "n3_noun_013_followup_henkyaku", type: "grammar_recovery",
                    japanese: "図書館(としょかん)で借(か)りた本(ほん)を、明日(あした)までに（　　　）しなければならない。",
                    english: "I have to return the book I borrowed from the library by tomorrow.",
                    options: ["返却", "返品", "返金", "交換"], ruby_options: ["返(へん)却(きゃく)", "返(へん)品(ぴん)", "返(へん)金(きん)", "交(こう)換(かん)"], correct: "返却",
                    distractors: { "返品": { nuanceExplanation: "❌ 'Henpin' is returning purchased goods. You borrowed the book, so 'henkyaku' is the correct term." } }
                }
            },
            "返金": {
                nuanceExplanation: "❌ 'Henkin' means refunding money. The object here is 'product' (goods), so you cannot 'refund' it.",
                followUpQuestion: {
                    id: "n3_noun_013_followup_henkin", type: "grammar_recovery",
                    japanese: "コンサートが台風(たいふう)で中止(ちゅうし)になったため、チケット代(だい)が全額(ぜんがく)（　　　）された。",
                    english: "Because the concert was canceled due to a typhoon, the ticket price was fully refunded.",
                    options: ["返金", "返品", "返却", "交換"], ruby_options: ["返(へん)金(きん)", "返(へん)品(ぴん)", "返(へん)却(きゃく)", "交(こう)換(かん)"], correct: "返金",
                    distractors: { "返品": { nuanceExplanation: "❌ Money is being returned here, not physical goods you bought. Therefore, 'henkin' (refund) is absolutely correct." } }
                }
            },
            "交換": { nuanceExplanation: "❌ 'Koukan' means exchange. If you use it here, the particle should be 'お店で交換した' or '別のサイズと交換した', not 'お店に交換した'." }
        }
    ,
        "explanation": { "en": "「返品」 (henpin) means the return of goods or merchandise. This occurs when a purchased item is sent back to the store, usually because it\'s faulty, the wrong size, or not what the customer wanted. You use it with 「する (suru)」, as in 「商品を返品する (shōhin o henpin suru)」 (to return a product), or 「返品を受け付ける (henpin o uketsukeru)」 (to accept returns).", "ja": "「返品」は、買った商品を店に返すことです。サイズが合わない、不良品だったなどの理由で商品を返却する時に使います。「返品する」や「返品を受け付ける」のように使います。" }},
    // --- 14. 乾燥 vs 湿気 ---
    {
        id: "n3_noun_014", type: "grammar_adaptive", baseGrammar: "乾燥 / 湿気", scenarioCategory: "weather_health", audioKey: "voice_n3_noun_014",
        japanese: "冬(ふゆ)は空気(くうき)が激(はげ)しく（　　　）するので、喉(のど)が痛(いた)くなりやすい。",
        english: "In winter, the air gets severely dry, so it's easy to get a sore throat.",
        options: ["乾燥", "湿気", "水蒸気", "気候"], ruby_options: ["乾(かん)燥(そう)", "湿(しっ)気(け)", "水(すい)蒸(じょう)気(き)", "気(き)候(こう)"], correct: "乾燥",
        distractors: {
            "湿気": {
                nuanceExplanation: "❌ 'Shikke' means moisture or humidity. A sore throat from the physical air state in winter means there is a lack of water, which is 'kansou' (dryness).",
                followUpQuestion: {
                    id: "n3_noun_014_followup_shikke", type: "grammar_recovery",
                    japanese: "日本(にほん)の夏(なつ)は、雨(あめ)が多(おお)くて（　　　）が高(たか)いので、食(た)べ物(もの)が腐(くさ)りやすい。",
                    english: "Summer in Japan has a lot of rain and high humidity, so food spoils easily.",
                    options: ["湿気", "乾燥", "水蒸気", "気候"], ruby_options: ["湿(しっ)気(け)", "乾(かん)燥(そう)", "水(すい)蒸(じょう)気(き)", "気(き)候(こう)"], correct: "湿気",
                    distractors: { "乾燥": { nuanceExplanation: "❌ This describes the exact opposite condition; a lot of moisture in the air is 'shikke'." } }
                }
            },
            "水蒸気": { nuanceExplanation: "❌ 'Suijouki' means water vapor. We don't say the air 'suijouki suru' (vaporizes)." },
            "気候": { nuanceExplanation: "❌ 'Kikou' is the general word for climate." }
        }
    ,
        "explanation": { "en": "「乾燥」 (kansō) means dryness or dehydration. It refers to the state of being dry, lacking moisture, or the process of becoming dry. This term is used for weather conditions, skin, or food. You often use it with 「する (suru)」, as in 「空気が乾燥する (kūki ga kansō suru)」 (the air gets dry), or 「乾燥肌 (kansōhada)」 (dry skin).", "ja": "「乾燥」は、水分がなくて乾いている状態や、乾かすことです。冬の空気や肌、洗濯物などが乾く状態を指します。「乾燥する」や「空気が乾燥する」のように使います。" }},
    // --- 15. 自信 vs 自慢 ---
    {
        id: "n3_noun_015", type: "grammar_adaptive", baseGrammar: "自信 / 自慢", scenarioCategory: "personal_feelings", audioKey: "voice_n3_noun_015",
        japanese: "毎日(まいにち)必死(ひっし)に勉強(べんきょう)したので、明日(あした)の試験(しけん)には絶対(ぜったい)に合格(ごうかく)する（　　　）がある。",
        english: "I studied desperately every day, so I have the confidence that I will absolutely pass tomorrow's exam.",
        options: ["自信", "自慢", "自己", "自覚"], ruby_options: ["自(じ)信(しん)", "自(じ)慢(まん)", "自(じ)己(こ)", "自(じ)覚(かく)"], correct: "自信",
        distractors: {
            "自慢": {
                nuanceExplanation: "❌ [自信] (jishin) is having self-belief or confidence that you can do something. [自慢] (jiman) is bragging or boasting to others about how great you are.",
                followUpQuestion: {
                    id: "n3_noun_015_followup_jiman", type: "grammar_recovery",
                    japanese: "彼(かれ)は買(か)ったばかりの高級(こうきゅう)な時計(とけい)を、みんなに見(み)せて（　　　）ばかりしている。",
                    english: "He constantly shows off the expensive watch he just bought to everyone and brags about it.",
                    options: ["自慢", "自信", "自己", "自覚"], ruby_options: ["自(じ)慢(まん)", "自(じ)信(しん)", "自(じ)己(こ)", "自(じ)覚(かく)"], correct: "自慢",
                    distractors: { "自信": { nuanceExplanation: "❌ You don't 'have confidence' about a watch to others; you 'brag' (jiman) about it to show off." } }
                }
            },
            "自己": { nuanceExplanation: "❌ 'Jiko' simply means 'self' (as in jiko-shoukai for self-introduction), it doesn't mean confidence." },
            "自覚": { nuanceExplanation: "❌ 'Jikaku' means self-awareness or realization of one's own position/faults." }
        }
    ,
        "explanation": { "en": "「自信」 (jishin) means confidence or self-confidence. It\'s a feeling of trust in one\'s own abilities, qualities, or judgment, or in the ability of something to succeed. You often use it with 「がある (ga aru)」, as in 「自信がある (jishin ga aru)」 (to have confidence), or 「〜に自信を持つ (〜 ni jishin o motsu)」 (to have confidence in ~).", "ja": "「自信」は、自分の能力や行い、成功を信じる気持ちのことです。「自信がある」や「自信を持つ」のように使われ、物事をやり遂げるための肯定的な気持ちを表現します。" }},
    // --- 16. 順番 vs 順調 ---
    {
        id: "n3_noun_016", type: "grammar_adaptive", baseGrammar: "順番 / 順調", scenarioCategory: "waiting_line", audioKey: "voice_n3_noun_016",
        japanese: "お名前(なまえ)を呼(よ)ばれるまで、（　　　）に並(なら)んで静(しず)かにお待(ま)ちください。",
        english: "Please line up in order and wait quietly until your name is called.",
        options: ["順番", "順調", "順序", "次第"], ruby_options: ["順(じゅん)番(ばん)", "順(じゅん)調(ちょう)", "順(じゅん)序(じょ)", "次(し)第(だい)"], correct: "順番",
        distractors: {
            "順調": {
                nuanceExplanation: "❌ 'Junchou' means 'going smoothly without trouble'. The collocation 'junchou ni narabu' (lining up smoothly) does not exist in Japanese. The only correct answer is 'junban ni' (in sequential order).",
                followUpQuestion: {
                    id: "n3_noun_016_followup_junchou", type: "grammar_recovery",
                    japanese: "雨(あめ)の中(なか)で始(はじ)まった工事(こうじ)でしたが、トラブルもなく（　　　）に進(すす)んでいます。",
                    english: "The construction started in the rain, but it is progressing smoothly without any trouble.",
                    options: ["順調", "順番", "順序", "次第"], ruby_options: ["順(じゅん)調(ちょう)", "順(じゅん)番(ばん)", "順(じゅん)序(じょ)", "次(し)第(だい)"], correct: "順調",
                    distractors: { "順番": { nuanceExplanation: "❌ The context is that a project is progressing well without trouble, so 'junchou' is correct." } }
                }
            },
            "順序": { nuanceExplanation: "❌ While you can say 'junjo yoku narabu', using 'junjo ni narabu' with the particle 'ni' is unnatural." },
            "次第": { nuanceExplanation: "❌ 'Shidai ni' means 'gradually', which makes no sense with lining up." }
        }
    ,
        "explanation": { "en": "順番 (じゅんばん) means \"order,\" \"sequence,\" or \"turn.\" It refers to the specific arrangement in which things or people should be placed or acted upon. It\'s frequently used with に to indicate \"in order\" (順番に), or to talk about whose turn it is (私の番). Example: バスに乗るために、みんなが順番に並んでいます。 (Everyone is lining up in order to get on the bus.)", "ja": "順番は、物事が起こる特定の並び方や、人の行動の順番を指します。「順番に」として使われることが多いです。" }},
    // --- 17. 余裕 vs 隙間 ---
    {
        id: "n3_noun_017", type: "grammar_adaptive", baseGrammar: "余裕 / 隙間", scenarioCategory: "travel_time", audioKey: "voice_n3_noun_017",
        japanese: "飛行機(ひこうき)の出発(しゅっぱつ)までまだ3時間(じかん)もあるので、時間(じかん)にかなり（　　　）がある。",
        english: "There are still 3 hours until the flight departs, so we have plenty of time.",
        options: ["余裕", "隙間", "都合", "状態"], ruby_options: ["余(よ)裕(ゆう)", "隙(すき)間(ま)", "都(つ)合(ごう)", "状(じょう)態(たい)"], correct: "余裕",
        distractors: {
            "隙間": {
                nuanceExplanation: "❌ 'Sukima' refers to 'a physical gap/space' (like a gap between walls). To express 'having plenty of room/allowance' in a mental or temporal sense, you strictly use the phrase 'yoyuu ga aru'. 'Jikan ni sukima ga aru' is incorrect.",
                followUpQuestion: {
                    id: "n3_noun_017_followup_sukima", type: "grammar_recovery",
                    japanese: "冷(つめ)たい風(かぜ)が入(はい)ってくるので、窓(まど)の（　　　）をテープでしっかりと塞(ふさ)いだ。",
                    english: "I sealed the gap in the window tightly with tape because cold wind was coming in.",
                    options: ["隙間", "余裕", "都合", "状態"], ruby_options: ["隙(すき)間(ま)", "余(よ)裕(ゆう)", "都(つ)合(ごう)", "状(じょう)態(たい)"], correct: "隙間",
                    distractors: { "余裕": { nuanceExplanation: "❌ Because this refers to a physical opening where wind enters, 'sukima' (gap) is the absolutely correct choice." } }
                }
            },
            "都合": { nuanceExplanation: "❌ 'Tsugou' means convenience/schedule. The phrase 'jikan ni tsugou ga aru' does not naturally convey having plenty of time." },
            "状態": { nuanceExplanation: "❌ Saying 'jikan ni joutai ga aru' makes zero grammatical sense." }
        }
    ,
        "explanation": { "en": "余裕 (よゆう) refers to having \"leeway,\" \"spare time,\" \"room,\" \"margin,\" or even \"composure.\" It implies having enough of something, often time, space, or emotional capacity, to not be rushed or stressed. Common phrases include 時間に余裕がある (to have plenty of time) or 気持ちに余裕がない (to feel stressed/have no mental room). Example: 試験までまだ時間があるので、準備に余裕がある。 (There\'s still time until the exam, so I have plenty of time to prepare.)", "ja": "余裕は、時間や空間、精神的なゆとりがある状態を指します。「時間に余裕がある」のようによく使われます。" }},
    // --- 18. 睡眠 vs 休憩 ---
    {
        id: "n3_noun_018", type: "grammar_adaptive", baseGrammar: "睡眠 / 休憩", scenarioCategory: "health_rest", audioKey: "voice_n3_noun_018",
        japanese: "最近(さいきん)忙(いそが)しくて、毎日(まいにち)ベッドで3時間(じかん)しか（　　　）をとっていないので体(からだ)がだるい。",
        english: "I've been so busy lately that I only get 3 hours of sleep in bed a day, so I feel sluggish.",
        options: ["睡眠", "休憩", "休養", "昼寝"], ruby_options: ["睡(すい)眠(みん)", "休(きゅう)憩(けい)", "休(きゅう)養(よう)", "昼(ひる)寝(ね)"], correct: "睡眠",
        distractors: {
            "休憩": {
                nuanceExplanation: "❌ 'Kyuukei' means a short break during work or an activity. When talking about resting in bed for several hours at night to recover physically, 'suimin' (sleep) is the strictly correct word.",
                followUpQuestion: {
                    id: "n3_noun_018_followup_kyuukei", type: "grammar_recovery",
                    japanese: "会議(かいぎ)が長引(ながび)いて疲(つか)れたので、コーヒーを飲(の)んで10分間(じゅっぷんかん)の（　　　）にしましょう。",
                    english: "The meeting has dragged on and we're tired, so let's have coffee and take a 10-minute break.",
                    options: ["休憩", "睡眠", "休養", "昼寝"], ruby_options: ["休(きゅう)憩(けい)", "睡(すい)眠(みん)", "休(きゅう)養(よう)", "昼(ひる)寝(ね)"], correct: "休憩",
                    distractors: { "睡眠": { nuanceExplanation: "❌ A short pause during an activity is a 'kyuukei' (break), not 'suimin' (sleep)." } }
                }
            },
            "休養": { nuanceExplanation: "❌ 'Kyuuyou' is a longer period of rest or recuperation from illness." },
            "昼寝": { nuanceExplanation: "❌ 'Hirune' means a midday nap, which doesn't fit the context of overall daily sleep." }
        }
    ,
        "explanation": { "en": "睡眠 (すいみん) means \"sleep\" or \"slumber.\" It refers to the natural state of rest for the body and mind, during which consciousness is partially or completely suspended. It\'s commonly used with 動詞をとる to mean \"to get sleep\" (睡眠をとる). Other related terms are 睡眠時間 (sleeping hours) and 睡眠不足 (lack of sleep). Example: 健康のためには十分な睡眠が必要です。 (Enough sleep is necessary for one\'s health.)", "ja": "睡眠は、身体と心の休息状態である「眠り」を意味します。「睡眠をとる」や「睡眠時間」のようによく使われます。" }},
    // --- 19. 文句 vs 陰口 ---
    {
        id: "n3_noun_019", type: "grammar_adaptive", baseGrammar: "注文 / 会計", scenarioCategory: "restaurant", audioKey: "voice_n3_noun_019",
        japanese: "美味(おい)しい料理(りょうり)を全部(ぜんぶ)食(た)べ終(お)わったので、レジに向(む)かって（　　　）を済(す)ませた。",
        english: "Since we finished eating all the delicious food, we headed to the register and finished the payment.",
        options: ["会計", "注文", "予約", "配達"], ruby_options: ["会(かい)計(けい)", "注(ちゅう)文(もん)", "予(よ)約(やく)", "配(はい)達(たつ)"], correct: "会計",
        distractors: {
            "注文": {
                nuanceExplanation: "❌ You have 'already finished eating' (tabeowatta) and are 'heading to the register' (reji ni mukatte). At the register, you do 'kaikei' (payment/checkout), not 'chuumon' (order).",
                followUpQuestion: {
                    id: "n3_noun_019_followup_chuumon", type: "grammar_recovery",
                    japanese: "レストランに入(はい)って席(せき)に座(すわ)り、メニューを見(み)ながら店員(てんいん)に（　　　）をした。",
                    english: "We entered the restaurant, sat down, looked at the menu, and placed an order with the clerk.",
                    options: ["注文", "会計", "予約", "配達"], ruby_options: ["注(ちゅう)文(もん)", "会(かい)計(けい)", "予(よ)約(やく)", "配(はい)達(たつ)"], correct: "注文",
                    distractors: { "会計": { nuanceExplanation: "❌ Since you just sat down and are looking at the menu, you make a 'chuumon' (order), not a payment." } }
                }
            },
            "予約": { nuanceExplanation: "❌ 'Yoyaku' is making a reservation before arriving." },
            "配達": { nuanceExplanation: "❌ 'Haitatsu' is delivery." }
        }
    ,
        "explanation": { "en": "会計 (かいけい) means \"accounting,\" \"finance,\" or \"bill/payment.\" In daily life, it often refers to the act of paying the bill, especially at a restaurant or shop. You\'ll frequently hear \"お会計お願いします\" (The bill, please) or use it with を済ませる (to settle the bill) after a meal. Example: 食事を終えたら、レジで会計を済ませてください。 (When you finish your meal, please pay the bill at the register.)", "ja": "会計は、お金の計算や支払い、特に店での支払いを指します。「お会計」として日常的によく使われます。" }},
    // --- 20. 応募 vs 募集 ---
    {
        id: "n3_noun_020", type: "grammar_adaptive", baseGrammar: "応募 / 募集", scenarioCategory: "job_hunting", audioKey: "voice_n3_noun_020",
        japanese: "カフェの入(い)り口(ぐち)のポスターを見(み)て、アルバイトの店員(てんいん)に（　　　）することに決(き)めた。",
        english: "After seeing the poster at the entrance of the cafe, I decided to apply for the part-time clerk position.",
        options: ["応募", "募集", "応援", "応答"], ruby_options: ["応(おう)募(ぼ)", "募(ぼ)集(しゅう)", "応(おう)援(えん)", "応(おう)答(とう)"], correct: "応募",
        distractors: {
            "募集": {
                nuanceExplanation: "❌ [応募] (oubo) is what YOU do to apply for a job or contest. [募集] (boshuu) is what the COMPANY does to seek or recruit people. Since 'I decided to...' is the action, you must use oubo.",
                followUpQuestion: {
                    id: "n3_noun_020_followup_boshuu", type: "grammar_recovery",
                    japanese: "うちの会社(かいしゃ)では、新(あたら)しくオープンする店舗(てんぽ)のためのスタッフを（　　　）している。",
                    english: "Our company is recruiting staff for the newly opening store.",
                    options: ["募集", "応募", "応援", "応答"], ruby_options: ["募(ぼ)集(しゅう)", "応(おう)募(ぼ)", "応(おう)援(えん)", "応(おう)答(とう)"], correct: "募集",
                    distractors: { "応募": { nuanceExplanation: "❌ Since the company is taking the action of 'looking for people', you must use 'boshuu' (recruiting), not 'oubo' (applying)." } }
                }
            },
            "応援": { nuanceExplanation: "❌ 'Ouen' means cheering or supporting someone (like a sports team)." },
            "応答": { nuanceExplanation: "❌ 'Outou' means replying or responding to a call or signal." }
        }
    ,
        "explanation": { "en": "応募 (おうぼ) means \"application\" or \"entry.\" It refers to the act of applying for a job, participating in a contest, or responding to a recruitment call. It\'s often used with する as a verb (応募する, to apply) and can refer to the application itself (応募書類, application documents) or the person applying (応募者, applicant). Example: 新しいプロジェクトのメンバーを募集しているので、ぜひ応募してください。 (We are looking for members for a new project, so please apply.)", "ja": "応募は、職務やコンテストなどに申し込むことを意味します。「応募する」という動詞としてよく使われます。" }},
    // --- 21. 共通点 vs 共通 ---
    {
        id: "n3_noun_021", type: "grammar_adaptive", baseGrammar: "共通点 / 共通", scenarioCategory: "friends_similarity", audioKey: "voice_n3_noun_021",
        japanese: "私(わたし)と彼(かれ)の唯一(ゆいいつ)の（　　　）は、偶然(ぐうぜん)にも出身(しゅっしん)の高校(こうこう)が同(おな)じだということだ。",
        english: "The only commonality between him and me is that, coincidentally, we are from the same high school.",
        options: ["共通点", "共通", "共有点", "同じ点"], ruby_options: ["共(きょう)通(つう)点(てん)", "共(きょう)通(つう)", "共(きょう)有(ゆう)点(てん)", "同(おな)じ点(てん)"], correct: "共通点",
        distractors: {
            "共通": {
                nuanceExplanation: "❌ Using 'kyoutsuu' as a standalone noun like 'yuuitsu no kyoutsuu wa...' sounds unnatural. When discussing a 'specific point or aspect shared', the exact noun 'kyoutsuu-ten' must be used.",
                followUpQuestion: {
                    id: "n3_noun_021_followup_kyoutsuu", type: "grammar_recovery",
                    japanese: "英語(えいご)は世界中(せかいじゅう)で話(はな)されている、最(もっと)も（　　　）の言語(げんご)と言(い)えるだろう。",
                    english: "English can be said to be the most common language spoken all over the world.",
                    options: ["共通", "共通点", "共有点", "同じ点"], ruby_options: ["共(きょう)通(つう)", "共(きょう)通(つう)点(てん)", "共(きょう)有(ゆう)点(てん)", "同(おな)じ点(てん)"], correct: "共通",
                    distractors: { "共通点": { nuanceExplanation: "❌ Because it describes something 'shared in common' as a descriptor (kyoutsuu no), 'kyoutsuu-ten' (points of similarity) is incorrect." } }
                }
            },
            "共有点": { nuanceExplanation: "❌ 'Kyouyuuten' exists in Japanese geometry, but it implies 'shared ownership' or math coordinates. It is not used for human similarities." },
            "同じ点": { nuanceExplanation: "❌ While the meaning conveys smoothly, 'kyoutsuu-ten' acts as the standardized professional collocation required here." }
        }
    ,
        "explanation": { "en": "共通点 (きょうつうてん) means \"common point,\" \"commonality,\" or \"shared characteristic.\" It refers to aspects, traits, or elements that two or more people or things have in common. This word is used when comparing or discussing similarities between different entities. For example, \"二人の共通点が多い\" (The two have many things in common). Example: 彼と私は趣味が全く違うが、音楽という共通点がある。 (He and I have completely different hobbies, but we have music in common.)", "ja": "共通点は、二つ以上のものや人に共通する特徴や点のことです。「共通点がある」として使われます。" }},
    // --- 22. 標識 vs 看板 ---
    {
        id: "n3_noun_022", type: "grammar_adaptive", baseGrammar: "標識 / 看板", scenarioCategory: "driving_traffic", audioKey: "voice_n3_noun_022",
        japanese: "交差点(こうさてん)にある一時停止(いちじていし)の（　　　）を見落(みお)としてそのまま進(すす)み、警察(けいさつ)に止(と)められた。",
        english: "I missed the stop sign at the intersection, kept going, and was stopped by the police.",
        options: ["標識", "看板", "案内", "目印"], ruby_options: ["標(ひょう)識(しき)", "看(かん)板(ばん)", "案(あん)内(ない)", "目(め)印(じるし)"], correct: "標識",
        distractors: {
            "看板": {
                nuanceExplanation: "❌ 'Kanban' refers to a store's commercial signboard used for advertising. Official plates displaying traffic rules established by the police are called 'hyoushiki'.",
                followUpQuestion: {
                    id: "n3_noun_022_followup_kanban", type: "grammar_recovery",
                    japanese: "あのレストランは、入(い)り口(ぐち)にある大(おお)きな豚(ぶた)の（　　　）が目印(めじるし)です。",
                    english: "That restaurant is marked by a big pig sign at the entrance.",
                    options: ["看板", "標識", "案内", "目印"], ruby_options: ["看(かん)板(ばん)", "標(ひょう)識(しき)", "案(あん)内(ない)", "目(め)印(じるし)"], correct: "看板",
                    distractors: { "標識": { nuanceExplanation: "❌ This is a commercial display for a restaurant, so 'kanban' is the only correct answer." } }
                }
            },
            "案内": { nuanceExplanation: "❌ While 'annai-ban' (guideboard) exists, a 'stop sign' dictating traffic law is strictly a 'hyoushiki'." },
            "目印": { nuanceExplanation: "❌ A 'mejirushi' (landmark/marker) is something you personally pick to find your way. It does not apply to a legally mandated sign that police enforce." }
        }
    ,
        "explanation": { "en": "標識 (ひょうしき) means \"sign,\" \"marker,\" or \"signal.\" It typically refers to official signs, such as traffic signs (交通標識) or road signs (道路標識), that provide information or instructions. It\'s used for physical markers or signs, especially those with rules or guidance. Not for abstract signs like a \"sign of change.\" Example: この道路には速度制限の標識がたくさんある。 (There are many speed limit signs on this road.)", "ja": "標識は、道路や場所に設置され、情報や指示を示す看板やマークを指します。「交通標識」などが例です。" }},
    // --- 23. 欠点 vs 不足 ---
    {
        id: "n3_noun_023", type: "grammar_adaptive", baseGrammar: "欠点 / 不足", scenarioCategory: "personality_friends", audioKey: "voice_n3_noun_023",
        japanese: "彼(かれ)には、自分(じぶん)に都合(つごう)が悪(わる)くなるとすぐに嘘(うそ)をつくという致命的(ちめいてき)な（　　　）がある。",
        english: "He has a fatal flaw: he quickly tells lies when things become inconvenient for him.",
        options: ["欠点", "不足", "邪魔", "損害"], ruby_options: ["欠(けっ)点(てん)", "不(ふ)足(そく)", "邪(じゃ)魔(ま)", "損(そん)害(がい)"], correct: "欠点",
        distractors: {
            "不足": {
                nuanceExplanation: "❌ Asserting that someone has a 'fusoku (shortage) of telling lies' is grammatically incorrect. To directly describe a bad trait, flaw, or weak point in one's personality, the noun 'ketten' is utilized.",
                followUpQuestion: {
                    id: "n3_noun_023_followup_fusoku", type: "grammar_recovery",
                    japanese: "この地域(ちいき)の病院(びょういん)はどこも深刻(しんこく)な医者(いしゃ)（　　　）に悩(なや)まされている。",
                    english: "All hospitals in this region are suffering from a serious shortage of doctors.",
                    options: ["不足", "欠点", "邪魔", "損害"], ruby_options: ["不(ふ)足(そく)", "欠(けっ)点(てん)", "邪(じゃ)魔(ま)", "損(そん)害(がい)"], correct: "不足",
                    distractors: { "欠点": { nuanceExplanation: "❌ The problem is not that the doctors have 'flaws' (ketten); it's that there is a severe shortage of them, correctly becoming 'isha-busoku'." } }
                }
            },
            "邪魔": { nuanceExplanation: "❌ You don't 'have an interference/obstacle (jama)' to describe a character flaw." },
            "損害": { nuanceExplanation: "❌ This applies only to business or financial damages, not personal flaws." }
        }
    ,
        "explanation": { "en": "欠点 (けってん) means \"flaw,\" \"defect,\" \"weakness,\" or \"fault.\" It describes a negative aspect or undesirable characteristic of a person, object, or system. It is used to point out imperfections or areas for improvement. You might say \"彼の欠点は忘れっぽいことだ\" (His flaw is being forgetful). Example: どんな人にも長所と短所、つまり良い点と欠点があります。 (Everyone has strengths and weaknesses, in other words, good points and flaws.)", "ja": "欠点は、人や物事の短所や悪い点、不完全な部分を指します。「欠点がある」として使われます。" }},
    // --- 24. 行方 vs 住所 ---
    {
        id: "n3_noun_024", type: "grammar_adaptive", baseGrammar: "行方 / 住所", scenarioCategory: "news_incident", audioKey: "voice_n3_noun_024",
        japanese: "森(もり)の中(なか)で迷子(まいご)になった3歳(さい)の子供(こども)の（　　　）が、昨日(きのう)の夜(よる)からずっとわからないままだ。",
        english: "The whereabouts of the 3-year-old child who got lost in the forest have remained completely unknown since last night.",
        options: ["行方", "住所", "予定", "状態"], ruby_options: ["行(ゆく)方(え)", "住(じゅう)所(しょ)", "予(よ)定(てい)", "状(じょう)態(たい)"], correct: "行方",
        distractors: {
            "住所": {
                nuanceExplanation: "❌ 'Juusho' indicates a registered home address. Since they are searching for the physical whereabouts/direction of a child lost in a forest, 'juusho' is logically impossible. You must use 'yukue' (whereabouts).",
                followUpQuestion: {
                    id: "n3_noun_024_followup_juusho", type: "grammar_recovery",
                    japanese: "荷物(にもつ)を送(おく)りたいので、引(ひ)っ越(こ)したあなたの新(あたら)しい（　　　）をLINEで教(おし)えてください。",
                    english: "I want to send you a package, so please tell me your new address that you moved to on LINE.",
                    options: ["住所", "行方", "予定", "状態"], ruby_options: ["住(じゅう)所(しょ)", "行(ゆく)方(え)", "予(よ)定(てい)", "状(じょう)態(たい)"], correct: "住所",
                    distractors: { "行方": { nuanceExplanation: "❌ They need location info to ship a package to a house, so 'juusho' is the correct answer." } }
                }
            },
            "予定": { nuanceExplanation: "❌ 'Yotei' (schedule). Searching for a missing person's schedule makes no sense." },
            "状態": { nuanceExplanation: "❌ 'Joutai' means state/condition. What remains unknown is strictly 'where they went'." }
        }
    ,
        "explanation": { "en": "行方 (ゆくえ) means \"whereabouts,\" \"destination,\" or \"course.\" It specifically refers to the current location or the direction someone or something is heading, often when it is unknown or sought after. It\'s very common in phrases like 行方がわからない (whereabouts are unknown) or 行方不明 (missing). It carries a sense of uncertainty. Example: 警察は事故を起こした車の行方を捜査している。 (The police are investigating the whereabouts of the car that caused the accident.)", "ja": "行方は、人や物の現在地や向かう先を指し、特にそれが不明な場合に使われます。「行方がわからない」と使われることが多いです。" }},
    // --- 25. 基準 vs 規則 ---
    {
        id: "n3_noun_025", type: "grammar_adaptive", baseGrammar: "基準 / 規則", scenarioCategory: "competition_rules", audioKey: "voice_n3_noun_025",
        japanese: "このコンテストで優勝者(ゆうしょうしゃ)を決(き)めるための、審査(しんさ)の（　　　）を詳(くわ)しく教(おし)えてください。",
        english: "Please tell me in detail the judging criteria for determining the winner of this contest.",
        options: ["基準", "規則", "約束", "制限"], ruby_options: ["基(き)準(じゅん)", "規(き)則(そく)", "約(やく)束(そく)", "制(せい)限(げん)"], correct: "基準",
        distractors: {
            "規則": {
                nuanceExplanation: "❌ 'Kisoku' refers to 'rules that everyone must strictly obey'. When judging a competition to determine scores or a winner by comparing quality to a standard line, 'kijun' (criteria/standard) is the absolute collocation required.",
                followUpQuestion: {
                    id: "n3_noun_025_followup_kisoku", type: "grammar_recovery",
                    japanese: "この会社(かいしゃ)の（　　　）では、副業(ふくぎょう)をすることは禁止(きんし)されています。",
                    english: "According to the rules of this company, having a side job is prohibited.",
                    options: ["規則", "基準", "約束", "制限"], ruby_options: ["規(き)則(そく)", "基(き)準(じゅん)", "約(やく)束(そく)", "制(せい)限(げん)"], correct: "規則",
                    distractors: { "基準": { nuanceExplanation: "❌ This is not a standard for comparison but a strict rule you must obey, making 'kisoku' correct." } }
                }
            },
            "約束": { nuanceExplanation: "❌ It is absurd to decide a contest winner based on a 'promise'." },
            "制限": { nuanceExplanation: "❌ 'Seigen' (restriction/limit) does not establish a scoring baseline for a contest." }
        }
    ,
        "explanation": { "en": "基準 (きじゅん) means \"standard,\" \"basis,\" or \"criterion.\" It refers to the established level, rule, or principle against which something is measured, judged, or compared. This word is used when setting or referring to specific requirements or benchmarks. For example, \"合格基準\" (passing criteria) or \"安全基準\" (safety standards). Example: この製品は厳しい品質基準を満たしているので安心です。 (This product meets strict quality standards, so it is safe to use.)", "ja": "基準は、物事を評価したり判断したりするための、目安や標準となるものを指します。「評価基準」のようによく使われます。" }}
,

    {
        "id": "n3_noun_026",
        "type": "grammar_adaptive",
        "baseGrammar": "期限 / 期間",
        "scenarioCategory": "submission_rules",
        "audioKey": "voice_n3_noun_026",
        "japanese": "レポートの提(てい)出(しゅつ)（　　　）は、明(あす)の午(ご)後(ご)5時(じ)までとなっています。遅(おく)れないようにしてください。",
        "english": "The deadline for submitting the report is until 5 PM tomorrow. Please do not be late.",
        "options": [
            "期限",
            "期間",
            "日時",
            "時間"
        ],
        "ruby_options": [
            "期(き)限(げん)",
            "期(き)間(かん)",
            "日(にち)時(じ)",
            "時(じ)間(かん)"
        ],
        "correct": "期限",
        "distractors": {
            "期間": {
                "nuanceExplanation": "❌ 'Kikan' refers to 'the length of time' (duration). When specifying an exact cut-off point or deadline by which something must be submitted, you must use 'kigen'.",
                "followUpQuestion": {
                    "id": "n3_noun_026_followup",
                    "type": "grammar_recovery",
                    "japanese": "夏(なつ)休(やす)みの（　　　）は、8月(がつ)1日(ついたち)から31日(にち)までの約(やく)1ヶ(か)月(げつ)間(かん)です。",
                    "english": "The duration of the summer vacation is about one month, from August 1st to the 31st.",
                    "options": [
                        "期間",
                        "期限",
                        "日時",
                        "時間"
                    ],
        "ruby_options": [
            "期(き)間(かん)",
            "期(き)限(げん)",
            "日(にち)時(じ)",
            "時(じ)間(かん)"
        ],
                    "correct": "期間",
                    "distractors": {
                        "期限": {
                            "nuanceExplanation": "❌ Here we are talking about a continuous length of time ('from A to B'), so 'kikan' (duration) is the correct choice, not a single deadline."
                        }
                    }
                }
            },
            "日時": {
                "nuanceExplanation": "❌ 'Nichiji' simply means 'date and time'. It doesn't carry the strict nuance of a 'deadline' (must do by X) that fits the verb 'tonatte imasu'."
            },
            "時間": {
                "nuanceExplanation": "❌ 'Jikan' just means 'time'. Deadline is strictly 'kigen'."
            }
        }
    ,
    "explanation": {
      "en": "A deadline or time limit by which something must be completed or submitted. It marks the final date or time for an action.",
      "ja": "物事を終えるべき、または提出すべき期日や時間の限界。締め切りです。"
    }},
    {
        "id": "n3_noun_027",
        "type": "grammar_adaptive",
        "baseGrammar": "経費 / 費用",
        "scenarioCategory": "business_money",
        "audioKey": "voice_n3_noun_027",
        "japanese": "出(しゅっ)張(ちょう)の際(さい)にかかった新(しん)幹(かん)線(せん)やホテルの代(だい)金(きん)は、あとで会(かい)社(しゃ)の（　　　）で落(お)とすことができます。",
        "english": "The cost of the Shinkansen and hotel incurred during the business trip can be claimed as company expenses later.",
        "options": [
            "経費",
            "費用",
            "料金",
            "金額"
        ],
        "ruby_options": [
            "経(けい)費(ひ)",
            "費(ひ)用(よう)",
            "料(りょう)金(きん)",
            "金(きん)額(がく)"
        ],
        "correct": "経費",
        "distractors": {
            "費用": {
                "nuanceExplanation": "❌ While 'hiyou' means general expenses/costs, the idiom '___ de otosu' (to claim/write off as an expense) is strongly collocated with 'keihi' (company/business expenses).",
                "followUpQuestion": {
                    "id": "n3_noun_027_followup",
                    "type": "grammar_recovery",
                    "japanese": "新(あたら)しいシステムを導(どう)入(にゅう)するには、かなりの（　　　）がかかるので社(しゃ)長(ちょう)の許(きょ)可(か)が必(ひつ)要(よう)です。",
                    "english": "Introducing calculating the new system will incur considerable costs, so the president's permission is required.",
                    "options": [
                        "費用",
                        "経費",
                        "料金",
                        "金額"
                    ],
        "ruby_options": [
            "費(ひ)用(よう)",
            "経(けい)費(ひ)",
            "料(りょう)金(きん)",
            "金(きん)額(がく)"
        ],
                    "correct": "費用",
                    "distractors": {
                        "経費": {
                            "nuanceExplanation": "❌ When talking generally about exactly how much money a project 'requires' or 'costs' (kakaru), 'hiyou' is the natural, broad term for 'cost/expense'."
                        }
                    }
                }
            },
            "料金": {
                "nuanceExplanation": "❌ 'Ryoukin' is for a specific service fee, like an electric bill, not internal business expenses."
            },
            "金額": {
                "nuanceExplanation": "❌ 'Kingaku' means 'amount of money' mathematically."
            }
        }
    ,
    "explanation": {
      "en": "Expenses incurred in the course of business or work. It refers to costs like travel or supplies that can be claimed by a company or individual.",
      "ja": "仕事やビジネスを行う上でかかる費用。会社から支払われる費用などを指します。"
    }},
    {
        "id": "n3_noun_028",
        "type": "grammar_adaptive",
        "baseGrammar": "募集 / 応募",
        "scenarioCategory": "job_hunting",
        "audioKey": "voice_n3_noun_028",
        "japanese": "このレストランでは、週(しゅう)末(まつ)に働(はたら)けるアルバイトスタッフを（　　　）しています。",
        "english": "This restaurant is recruiting part-time staff who can work on weekends.",
        "options": [
            "募集",
            "応募",
            "採用",
            "就職"
        ],
        "ruby_options": [
            "募(ぼ)集(しゅう)",
            "応(おう)募(ぼ)",
            "採(さい)用(よう)",
            "就(しゅう)職(しょく)"
        ],
        "correct": "募集",
        "distractors": {
            "応募": {
                "nuanceExplanation": "❌ 'Oubo' means 'to apply' (done by the job seeker). The subject here is the restaurant ('Kono resutoran de wa'), meaning they are doing the 'recruiting/hiring'. Therefore, 'boshuu' is absolute.",
                "followUpQuestion": {
                    "id": "n3_noun_028_followup",
                    "type": "grammar_recovery",
                    "japanese": "雑(ざっ)誌(し)に載(の)っていたカメラマンの求(きゅう)人(じん)を見(み)て、すぐに電(でん)話(わ)で（　　　）をした。",
                    "english": "I saw the job opening for a photographer in a magazine and immediately applied by phone.",
                    "options": [
                        "応募",
                        "募集",
                        "採用",
                        "就職"
                    ],
        "ruby_options": [
            "応(おう)募(ぼ)",
            "募(ぼ)集(しゅう)",
            "採(さい)用(よう)",
            "就(しゅう)職(しょく)"
        ],
                    "correct": "応募",
                    "distractors": {
                        "募集": {
                            "nuanceExplanation": "❌ The subject is YOU (I), putting yourself forward for the job. Therefore, you are 'applying' (oubo), not 'recruiting' (boshuu)."
                        }
                    }
                }
            },
            "採用": {
                "nuanceExplanation": "❌ 'Saiyou' means to officially 'hire' or 'accept'. You don't 'saiyou' general strangers who might want to work; you recruit (boshuu) them first."
            },
            "就職": {
                "nuanceExplanation": "❌ 'Shuushoku' means to 'get a full-time job' for yourself."
            }
        }
    ,
    "explanation": {
      "en": "Recruitment; the act of inviting applications or gathering people/things. It's used when seeking employees, participants for an event, or donations.",
      "ja": "従業員や参加者などを広く呼びかけて集めること。求人広告などで使われます。"
    }},
    {
        "id": "n3_noun_029",
        "type": "grammar_adaptive",
        "baseGrammar": "修理 / 故障",
        "scenarioCategory": "electronics_machine",
        "audioKey": "voice_n3_noun_029",
        "japanese": "買(か)ってからまだ1年(ねん)も経(た)っていないのに、冷(れい)蔵(ぞう)庫(こ)が（　　　）して動(うご)かなくなった。",
        "english": "Even though it hasn't even been a year since I bought it, the refrigerator broke down and stopped working.",
        "options": [
            "故障",
            "修理",
            "失敗",
            "事故"
        ],
        "ruby_options": [
            "故(こ)障(しょう)",
            "修(しゅう)理(り)",
            "失(しっ)敗(ぱい)",
            "事(じ)故(こ)"
        ],
        "correct": "故障",
        "distractors": {
            "修理": {
                "nuanceExplanation": "❌ Because the result is 'stopped working', the cause must be 'koshou' (breakdown/failure). 'Shuuri' means repairing or fixing it, which would make it work again.",
                "followUpQuestion": {
                    "id": "n3_noun_029_followup",
                    "type": "grammar_recovery",
                    "japanese": "パソコンの画(が)面(めん)が割(わ)れてしまったので、メーカーに送(おく)って（　　　）してもらった。",
                    "english": "Because the computer screen cracked, I sent it to the manufacturer and had them repair it.",
                    "options": [
                        "修理",
                        "故障",
                        "失敗",
                        "事故"
                    ],
        "ruby_options": [
            "修(しゅう)理(り)",
            "故(こ)障(しょう)",
            "失(しっ)敗(ぱい)",
            "事(じ)故(こ)"
        ],
                    "correct": "修理",
                    "distractors": {
                        "故障": {
                            "nuanceExplanation": "❌ You don't ask the manufacturer to 'break down' the computer ('koshou shite morau'). You send it for a 'shuuri' (repair)."
                        }
                    }
                }
            },
            "失敗": {
                "nuanceExplanation": "❌ 'Shippai' means a human mistake or failing at a task, not an appliance breaking."
            },
            "事故": {
                "nuanceExplanation": "❌ 'Jiko' means an accident (like a car crash). Machines 'break down' (koshou)."
            }
        }
    ,
    "explanation": {
      "en": "A breakdown or malfunction of machinery, equipment, or a device. It describes when something stops working correctly due to a technical issue.",
      "ja": "機械や電化製品などが正常に動かなくなること。トラブルや不具合を指します。"
    }},
    {
        "id": "n3_noun_030",
        "type": "grammar_adaptive",
        "baseGrammar": "普段 / 普通",
        "scenarioCategory": "daily_habits",
        "audioKey": "voice_n3_noun_030",
        "japanese": "休(やす)みの日(ひ)はスーツではなく、動(うご)きやすい（　　　）着(ぎ)でリラックスして過(す)ごします。",
        "english": "On my days off, I relax in casual everyday clothes (that are easy to move in), rather than a suit.",
        "options": [
            "普段",
            "普通",
            "日常",
            "毎日"
        ],
        "ruby_options": [
            "普(ふ)段(だん)",
            "普(ふ)通(つう)",
            "日(にち)常(じょう)",
            "毎(まい)日(にち)"
        ],
        "correct": "普段",
        "distractors": {
            "普通": {
                "nuanceExplanation": "❌ 'Futsuu-gi' sounds like 'mediocre clothes'. 'Fudan-gi' is a strong, set collocation referring to 'casual, everyday clothing' you usually wear as opposed to formal wear.",
                "followUpQuestion": {
                    "id": "n3_noun_030_followup",
                    "type": "grammar_recovery",
                    "japanese": "このレストランの料(りょう)理(り)は、特(とく)別(べつ)に美(おい)しくもなく、かといってまずくもなく、（　　　）の味(あじ)だね。",
                    "english": "The food at this restaurant isn't exceptionally delicious, nor is it bad; it just has an average taste.",
                    "options": [
                        "普通",
                        "普段",
                        "日常",
                        "毎日"
                    ],
        "ruby_options": [
            "普(ふ)通(つう)",
            "普(ふ)段(だん)",
            "日(にち)常(じょう)",
            "毎(まい)日(にち)"
        ],
                    "correct": "普通",
                    "distractors": {
                        "普段": {
                            "nuanceExplanation": "❌ 'Fudan' means 'usually/habitually'. Here, you are describing the quality/level as 'average/normal', so 'futsuu' (ordinary) is required."
                        }
                    }
                }
            },
            "日常": {
                "nuanceExplanation": "❌ 'Nichijou' means 'daily life'. We don't say 'nichijou-gi'."
            },
            "毎日": {
                "nuanceExplanation": "❌ 'Mainichi' means 'every day'. It's an adverb/noun, but the compound for daily clothes is strictly 'fudan-gi'."
            }
        }
    ,
    "explanation": {
      "en": "Everyday clothes; casual wear. It refers to clothing worn for daily activities, not for special occasions or formal settings.",
      "ja": "特別な日ではなく、普段の生活で着る服。カジュアルな服装を指します。"
    }},
    {
        "id": "n3_noun_031",
        "type": "grammar_adaptive",
        "baseGrammar": "収入 / 給料",
        "scenarioCategory": "finance_salary",
        "audioKey": "voice_n3_noun_031",
        "japanese": "副(ふく)業(ぎょう)を始(はじ)めたおかげで、毎(まい)月(つき)会(かい)社(しゃ)からもらうお金(かね)とは別(べつ)に、個(こ)人(じん)の（　　　）が増(ふ)えた。",
        "english": "Thanks to starting a side job, my personal income has increased, separate from the money I receive every month from the company.",
        "options": [
            "収入",
            "給料",
            "利益",
            "時給"
        ],
        "ruby_options": [
            "収(しゅう)入(にゅう)",
            "給(きゅう)料(りょう)",
            "利(り)益(えき)",
            "時(じ)給(きゅう)"
        ],
        "correct": "収入",
        "distractors": {
            "給料": {
                "nuanceExplanation": "❌ 'Kyuuryou' strictly refers to the fixed salary/wage paid by an employer. When talking about total money coming in, including side jobs or investments, you must use the broader term 'shuunyuu' (income).",
                "followUpQuestion": {
                    "id": "n3_noun_031_followup",
                    "type": "grammar_recovery",
                    "japanese": "私(わたし)の今(いま)の（　　　）は手(て)取(ど)りで月(つき)に20万(まん)円(えん)なので、家(や)賃(ちん)を払(はら)うとあまり貯(ちょ)金(きん)ができない。",
                    "english": "My current salary is 200,000 yen a month after taxes, so after paying rent, I can't save much.",
                    "options": [
                        "給料",
                        "収入",
                        "利益",
                        "時給"
                    ],
        "ruby_options": [
            "給(きゅう)料(りょう)",
            "収(しゅう)入(にゅう)",
            "利(り)益(えき)",
            "時(じ)給(きゅう)"
        ],
                    "correct": "給料",
                    "distractors": {
                        "収入": {
                            "nuanceExplanation": "❌ While 'shuunyuu' works loosely, 'kyuuryou' is perfectly collocated with fixed monthly wages (tedori) paid by employers."
                        }
                    }
                }
            },
            "利益": {
                "nuanceExplanation": "❌ 'Rieki' means 'profit' (revenue minus expenses), usually for corporate/business context, not personal salary."
            },
            "時給": {
                "nuanceExplanation": "❌ 'Jikyuu' is 'hourly wage', not general income."
            }
        }
    ,
    "explanation": {
      "en": "Income; money received from work, investments, or other sources. It refers to total earnings before deductions, often on a regular basis.",
      "ja": "仕事や投資などによって得られるお金。手取りの金額や総収益を指します。"
    }},
    {
        "id": "n3_noun_032",
        "type": "grammar_adaptive",
        "baseGrammar": "お礼 / 感謝",
        "scenarioCategory": "social_manners",
        "audioKey": "voice_n3_noun_032",
        "japanese": "手(て)伝(つだ)ってくれた友(ゆう)人(じん)へ、言(こと)葉(ば)だけでなく、何(なに)か（　　　）の品(しな)を渡(わた)したいと想(おも)っている。",
        "english": "I want to give my friend who helped me not just words, but some sort of gift of gratitude.",
        "options": [
            "お礼",
            "感謝",
            "お祝い",
            "お詫び"
        ],
        "ruby_options": [
            "お礼(れい)",
            "感(かん)謝(しゃ)",
            "お祝(いわ)い",
            "お詫(わ)び"
        ],
        "correct": "お礼",
        "distractors": {
            "感謝": {
                "nuanceExplanation": "❌ 'Kansha' refers to the abstract feeling of gratitude. When giving a physical gift to show appreciation, the absolute collocation is 'Orei no shina'. You cannot hand someone 'kansha no shina'.",
                "followUpQuestion": {
                    "id": "n3_noun_032_followup",
                    "type": "grammar_recovery",
                    "japanese": "プロジェクトが成(せい)功(こう)したのは、皆(みな)さんのおかげです。（　　　）の気(き)持(も)ちでいっぱいです。",
                    "english": "The fast success of the project is thanks to everyone. I am full of feelings of gratitude.",
                    "options": [
                        "感謝",
                        "お礼",
                        "お祝い",
                        "お詫び"
                    ],
        "ruby_options": [
            "感(かん)謝(しゃ)",
            "お礼(れい)",
            "お祝(いわ)い",
            "お詫(わ)び"
        ],
                    "correct": "感謝",
                    "distractors": {
                        "お礼": {
                            "nuanceExplanation": "❌ When expressing internal 'feelings' (kimochi) of deep appreciation, 'kansha no kimochi' is the standard, natural phrasing."
                        }
                    }
                }
            },
            "お祝い": {
                "nuanceExplanation": "❌ 'Oiwai' is a 'celebration' gift (like for a birthday), not for thanking someone for help."
            },
            "お詫び": {
                "nuanceExplanation": "❌ 'Owabi' is an 'apology'. They helped you, so you don't apologize."
            }
        }
    ,
    "explanation": {
      "en": "Gratitude, appreciation, or thankfulness. It refers to the feeling of being grateful and is often expressed verbally or through actions.",
      "ja": "ありがたいと思う気持ち。人からの親切や援助に対するお礼の心です。"
    }},
    {
        "id": "n3_noun_033",
        "type": "grammar_adaptive",
        "baseGrammar": "輸入 / 輸出",
        "scenarioCategory": "global_trade",
        "audioKey": "voice_n3_noun_033",
        "japanese": "日(にほん)本(ほん)は資(し)源(げん)が少(すく)ないため、石(せき)油(ゆ)や天(てん)然(ねん)ガスなどのエネルギーの多(おお)くを海(かい)外(がい)からの（　　　）に頼(たよ)っている。",
        "english": "Because Japan has few natural resources, it relies on imports from overseas for much of its energy, such as oil and natural gas.",
        "options": [
            "輸入",
            "輸出",
            "移動",
            "運送"
        ],
        "ruby_options": [
            "輸(ゆ)入(にゅう)",
            "輸(ゆ)出(しゅつ)",
            "移(い)動(どう)",
            "運(うん)送(そう)"
        ],
        "correct": "輸入",
        "distractors": {
            "輸出": {
                "nuanceExplanation": "❌ The particle is '海外から' (from overseas), meaning goods are entering the country. Therefore, it must be 'yunyuu' (import). 'Yushutsu' (export) means sending things out.",
                "followUpQuestion": {
                    "id": "n3_noun_033_followup",
                    "type": "grammar_recovery",
                    "japanese": "この工(こう)場(じょう)で作(つく)られた最(さい)新(しん)型(がた)の自(じ)動(どう)車(しゃ)は、世(せ)界(かい)中(じゅう)の国(くに)々(ぐに)へ（　　　）されている。",
                    "english": "The latest model cars made in this factory are being exported to countries all over the world.",
                    "options": [
                        "輸出",
                        "輸入",
                        "移動",
                        "運送"
                    ],
        "ruby_options": [
            "輸(ゆ)出(しゅつ)",
            "輸(ゆ)入(にゅう)",
            "移(い)動(どう)",
            "運(うん)送(そう)"
        ],
                    "correct": "輸出",
                    "distractors": {
                        "輸入": {
                            "nuanceExplanation": "❌ The particle is '国々へ' (to countries), indicating goods are going OUT to the world. Therefore, it is 'yushutsu' (export)."
                        }
                    }
                }
            },
            "移動": {
                "nuanceExplanation": "❌ 'Idou' is just moving from one place to another. For national trade, 'import/export' must be used."
            },
            "運送": {
                "nuanceExplanation": "❌ 'Unsou' means transportation or shipping. It doesn't capture the economic dependency referred to in the sentence."
            }
        }
    ,
    "explanation": {
      "en": "Import; the act of bringing goods or services into a country from abroad. It is the opposite of export and is common in discussions about international trade.",
      "ja": "外国の品物やサービスを国内に入れること。貿易に関する言葉です。"
    }},
    {
        "id": "n3_noun_034",
        "type": "grammar_adaptive",
        "baseGrammar": "周り / 辺り",
        "scenarioCategory": "location_surroundings",
        "audioKey": "voice_n3_noun_034",
        "japanese": "会(かい)議(ぎ)室(しつ)のテーブルの（　　　）に椅(い)子(す)を並(なら)べておいてください。",
        "english": "Please line up the chairs around the conference room table.",
        "options": [
            "周り",
            "辺り",
            "そば",
            "横"
        ],
        "ruby_options": [
            "周(まわ)り",
            "辺(あた)り",
            "そば",
            "横(よこ)"
        ],
        "correct": "周り",
        "distractors": {
            "辺り": {
                "nuanceExplanation": "❌ 'Atari' means 'the general vicinity/area' (e.g., somewhere in this neighborhood). When referring to placing things 'encircling the perimeter' of an object (like a table), 'mawari' (around/circumference) is the absolute correct word.",
                "followUpQuestion": {
                    "id": "n3_noun_034_followup",
                    "type": "grammar_recovery",
                    "japanese": "道(みち)に迷(まよ)ってしまった。この（　　　）に、コンビニか交(こう)番(ばん)はないかな。",
                    "english": "I am lost. Is there a convenience store or a police box somewhere in this vicinity?",
                    "options": [
                        "辺り",
                        "周り",
                        "そば",
                        "横"
                    ],
        "ruby_options": [
            "辺(あた)り",
            "周(まわ)り",
            "そば",
            "横(よこ)"
        ],
                    "correct": "辺り",
                    "distractors": {
                        "周り": {
                            "nuanceExplanation": "❌ 'Mawari' would imply you are looking literally 'encircling' you. You are looking for something in the 'general area' near where you stand, making 'atari' perfect."
                        }
                    }
                }
            },
            "そば": {
                "nuanceExplanation": "❌ 'Soba' means 'next to / right beside'. The chairs go 'around' the table, not just next to one side."
            },
            "横": {
                "nuanceExplanation": "❌ 'Yoko' means 'side'. Setting chairs on only one side is not proper for a conference."
            }
        }
    ,
    "explanation": {
      "en": "Around, surroundings, or vicinity. It describes the area encompassing a person, object, or place, indicating proximity or position relative to something else.",
      "ja": "ある物や人の周辺の空間。場所や状況を表すのに使われます。"
    }},
    {
        "id": "n3_noun_035",
        "type": "grammar_adaptive",
        "baseGrammar": "郊外 / 田舎",
        "scenarioCategory": "housing_lifestyle",
        "audioKey": "voice_n3_noun_035",
        "japanese": "家(や)賃(ちん)が高(たか)い都(と)心(しん)を離(はな)れて、通(つう)勤(きん)には少(すこ)し時(じ)間(かん)がかかる東(とう)京(きょう)の（　　　）に家(いえ)を買(か)った。",
        "english": "Leaving the expensive city center, I bought a house in the suburbs of Tokyo, where commuting takes a bit of time.",
        "options": [
            "郊外",
            "田舎",
            "地方",
            "外側"
        ],
        "ruby_options": [
            "郊(こう)外(がい)",
            "田(いな)舎(か)",
            "地(ち)方(ほう)",
            "外(そと)側(がわ)"
        ],
        "correct": "郊外",
        "distractors": {
            "田舎": {
                "nuanceExplanation": "❌ 'Inaka' refers to the deep 'countryside' or rural hometowns with lots of nature. If you are still close enough to commute to Tokyo, it is not 'inaka', but 'kougai' (the suburbs/outskirts).",
                "followUpQuestion": {
                    "id": "n3_noun_035_followup",
                    "type": "grammar_recovery",
                    "japanese": "夏(なつ)休(やす)みは、祖(そ)父(ふ)母(ぼ)が住(す)んでいる空(くう)気(き)がきれいな（　　　）に帰(かえ)って、川(かわ)で遊(あそ)ぶつもりだ。",
                    "english": "For summer vacation, I plan to return to the countryside where my grandparents live, where the air is clean, and play in the river.",
                    "options": [
                        "田舎",
                        "郊外",
                        "地方",
                        "外側"
                    ],
        "ruby_options": [
            "田(いな)舎(か)",
            "郊(こう)外(がい)",
            "地(ち)方(ほう)",
            "外(そと)側(がわ)"
        ],
                    "correct": "田舎",
                    "distractors": {
                        "郊外": {
                            "nuanceExplanation": "❌ Rivers, clean air, and returning to grandparents' hometowns strongly suggest deep rural 'countryside' (inaka), not just a residential suburb."
                        }
                    }
                }
            },
            "地方": {
                "nuanceExplanation": "❌ 'Chihou' means 'region/province' away from the capital, but usually refers to a broad geographic area."
            },
            "外側": {
                "nuanceExplanation": "❌ 'Sotogawa' just means 'the physical outside' (like the outside of a box)."
            }
        }
    ,
    "explanation": {
      "en": "Suburbs or the outskirts of a city. It refers to residential areas located just outside the main urban center, offering a balance between city and country life.",
      "ja": "都市の中心部から少し離れた住宅地。都会と田舎の中間のような場所です。"
    }},
    {
        "id": "n3_noun_036",
        "type": "grammar_adaptive",
        "baseGrammar": "表面 / 正面",
        "scenarioCategory": "objects_surfaces",
        "audioKey": "voice_n3_noun_036",
        "japanese": "このスマートフォンは、落(お)としても画(が)面(めん)の（　　　）が傷(きず)つきにくい特(とく)別(べつ)なガラスを使(つか)っています。",
        "english": "This smartphone uses a special glass so the surface of the screen won't scratch easily even if dropped.",
        "options": [
            "表面",
            "正面",
            "全体",
            "上着"
        ],
        "ruby_options": [
            "表(ひょう)面(めん)",
            "正(しょう)面(めん)",
            "全(ぜん)体(たい)",
            "上(うわ)着(ぎ)"
        ],
        "correct": "表面",
        "distractors": {
            "正面": {
                "nuanceExplanation": "❌ 'Shoumen' means 'the front face/façade' (like the main entrance of a building). When talking about scratching the outer layer of a material (glass/screen), 'hyoumen' (surface) is required.",
                "followUpQuestion": {
                    "id": "n3_noun_036_followup",
                    "type": "grammar_recovery",
                    "japanese": "駅(えき)を出(で)て、まっすぐ歩(ある)くと、建(たて)物(もの)の（　　　）に大(おお)きな時(と)計(けい)があるデパートが見(み)えます。",
                    "english": "Exit the station and walk straight, and you will see a department store with a large clock on the front of the building.",
                    "options": [
                        "正面",
                        "表面",
                        "全体",
                        "上着"
                    ],
        "ruby_options": [
            "正(しょう)面(めん)",
            "表(ひょう)面(めん)",
            "全(ぜん)体(たい)",
            "上(うわ)着(ぎ)"
        ],
                    "correct": "正面",
                    "distractors": {
                        "表面": {
                            "nuanceExplanation": "❌ You are looking at the main architectural facade of a building facing you, making 'shoumen' (front face) correct."
                        }
                    }
                }
            },
            "全体": {
                "nuanceExplanation": "❌ 'Zentai' means 'the whole', but screens get scratched on the 'surface'."
            },
            "上着": {
                "nuanceExplanation": "❌ 'Uwagi' means 'jacket/outerwear'."
            }
        }
    ,
    "explanation": {
      "en": "Surface; the outer layer or face of something. It refers to the visible or exterior part of an object, often describing its texture or appearance.",
      "ja": "物の外側、一番上の部分。見た目や目に見える部分を指します。"
    }},
    {
        "id": "n3_noun_037",
        "type": "grammar_adaptive",
        "baseGrammar": "効率 / 効果",
        "scenarioCategory": "business_productivity",
        "audioKey": "voice_n3_noun_037",
        "japanese": "新(あたら)しいパソコンを使(つか)ってから、仕(し)事(ごと)の（　　　）が上(あ)がり、早(はや)く帰(かえ)れるようになった。",
        "english": "Since using the new computer, my work efficiency has increased, and I can go home early.",
        "options": [
            "効率",
            "効果",
            "順番",
            "都合"
        ],
        "ruby_options": [
            "効(こう)率(りつ)",
            "効(こう)果(か)",
            "順(じゅん)番(ばん)",
            "都(つ)合(ごう)"
        ],
        "correct": "効率",
        "distractors": {
            "効果": {
                "nuanceExplanation": "❌ 'Kouka' means 'effect/effectiveness' (producing a result, like medicine). When talking about speeding up the process of doing work, the absolute collocation is 'kouritsu ga agaru' (efficiency improves).",
                "followUpQuestion": {
                    "id": "n3_noun_037_followup",
                    "type": "grammar_recovery",
                    "japanese": "昨(さく)夜(や)飲(の)んだ風(かぜ)邪(ぐすり)薬(の)の（　　　）が出(で)て、今(きょう)日(は)熱(ねつ)が下(さ)がってすっかり元(げん)気(き)になった。",
                    "english": "The effect of the cold medicine I took last night kicked in, so today my fever has gone down and I'm totally fine.",
                    "options": [
                        "効果",
                        "効率",
                        "順番",
                        "都合"
                    ],
        "ruby_options": [
            "効(こう)果(か)",
            "効(こう)率(りつ)",
            "順(じゅん)番(ばん)",
            "都(つ)合(ごう)"
        ],
                    "correct": "効果",
                    "distractors": {
                        "効率": {
                            "nuanceExplanation": "❌ Medicine does not have 'efficiency', it has an 'effect/result', making 'kouka' correct."
                        }
                    }
                }
            },
            "順番": {
                "nuanceExplanation": "❌ 'Junban' means 'order/turn'."
            },
            "都合": {
                "nuanceExplanation": "❌ 'Tsugou' means 'convenience/circumstances', not speed of work."
            }
        }
    ,
    "explanation": {
      "en": "Efficiency; the rate at which something is done or produced, especially without wasted effort. It measures how effectively resources are used to achieve a desired outcome.",
      "ja": "少ない労力や時間で、良い結果を出す度合い。作業の能率を指します。"
    }},
    {
        "id": "n3_noun_038",
        "type": "grammar_adaptive",
        "baseGrammar": "賛成 / 反対",
        "scenarioCategory": "debate_opinion",
        "audioKey": "voice_n3_noun_038",
        "japanese": "その計(けい)画(かく)には莫(ばく)大(だい)なお金(かね)がかかるし成(せい)功(こう)・失(しっ)敗(ぱい)のリスクも高(たか)いので、私(わたし)は（　　　）です。",
        "english": "Since the plan takes a massive amount of money and has a high risk of failure, I am against it.",
        "options": [
            "反対",
            "賛成",
            "同意",
            "応援"
        ],
        "ruby_options": [
            "反(はん)対(たい)",
            "賛(さん)成(せい)",
            "同(どう)意(い)",
            "応(おう)援(えん)"
        ],
        "correct": "反対",
        "distractors": {
            "賛成": {
                "nuanceExplanation": "❌ The sentence clearly states negative reasons ('costs massive money', 'high risk'). Therefore, logically, your stance must be 'hantai' (opposition/against), not 'sansei' (agreement/for).",
                "followUpQuestion": {
                    "id": "n3_noun_038_followup",
                    "type": "grammar_recovery",
                    "japanese": "環(かん)境(きょう)を守(まも)るための新(あたら)しいルールを作(つく)るという彼(かれ)の素(す)晴(ば)らしい提(てい)案(あん)に、私(わたし)たちは全(ぜん)員(いん)（　　　）した。",
                    "english": "We all agreed with his wonderful proposal to make new rules to protect the environment.",
                    "options": [
                        "賛成",
                        "反対",
                        "同意",
                        "応援"
                    ],
        "ruby_options": [
            "賛(さん)成(せい)",
            "反(はん)対(たい)",
            "同(どう)意(い)",
            "応(おう)援(えん)"
        ],
                    "correct": "賛成",
                    "distractors": {
                        "反対": {
                            "nuanceExplanation": "❌ The proposal is described as 'subarashii' (wonderful/excellent), meaning everyone favored it, so the action is 'sansei' (agreed)."
                        }
                    }
                }
            },
            "同意": {
                "nuanceExplanation": "❌ 'Doui' means 'consent/agree', which logically clashes with the negative reasons provided."
            },
            "応援": {
                "nuanceExplanation": "❌ 'Ouen' means 'cheering/supporting'. Again, it mismatches the negative reasoning."
            }
        }
    ,
    "explanation": {
      "en": "Opposition; being against something, or the opposite side. It's used when expressing disagreement with a proposal, idea, or action.",
      "ja": "ある意見や計画に賛成しないこと。逆の立場や意見を指すこともあります。"
    }},
    {
        "id": "n3_noun_039",
        "type": "grammar_adaptive",
        "baseGrammar": "制限 / 限界",
        "scenarioCategory": "rules_limits",
        "audioKey": "voice_n3_noun_039",
        "japanese": "この遊(ゆう)園(えん)地(ち)のジェットコースターには、安(あん)全(ぜん)のための身(しん)長(ちょう)（　　　）があります。",
        "english": "There is a height restriction for safety on this amusement park roller coaster.",
        "options": [
            "制限",
            "限界",
            "我慢",
            "禁止"
        ],
        "ruby_options": [
            "制(せい)限(げん)",
            "限(げん)界(かい)",
            "我(が)慢(まん)",
            "禁(きん)止(し)"
        ],
        "correct": "制限",
        "distractors": {
            "限界": {
                "nuanceExplanation": "❌ 'Genkai' means 'absolute physical breaking point/limit' (e.g., pushing your body beyond its limit). For an artificial rule or condition imposed by a system (like height or speed limits), 'seigen' (restriction/limit) is correct.",
                "followUpQuestion": {
                    "id": "n3_noun_039_followup",
                    "type": "grammar_recovery",
                    "japanese": "これ以(い)上(じょう)徹(てつ)夜(や)で仕(し)事(ごと)を続(つづ)けるのは、もう体(たい)力(りょく)の（　　　）だ。倒(たお)れてしまう。",
                    "english": "Continuing to work all night any longer is at the absolute limit of my physical strength. I will collapse.",
                    "options": [
                        "限界",
                        "制限",
                        "我慢",
                        "禁止"
                    ],
        "ruby_options": [
            "限(げん)界(かい)",
            "制(せい)限(げん)",
            "我(が)慢(まん)",
            "禁(きん)止(し)"
        ],
                    "correct": "限界",
                    "distractors": {
                        "制限": {
                            "nuanceExplanation": "❌ Physical endurance has a breaking point, not an artificial rule. Therefore, 'genkai' is absolute."
                        }
                    }
                }
            },
            "我慢": {
                "nuanceExplanation": "❌ 'Gaman' means 'patience/endurance'."
            },
            "禁止": {
                "nuanceExplanation": "❌ 'Kinshi' means 'prohibition'. Height 'prohibition' doesn't collocate; the phrase is height 'restriction' (shinchou-seigen)."
            }
        }
    ,
    "explanation": {
      "en": "Restriction, limitation, or control. It's used when there's a limit on quantity, time, age, or size, preventing something from exceeding a certain point.",
      "ja": "ある範囲や量、時間を超えないようにすること。上限や限界を設けることです。"
    }},
    {
        "id": "n3_noun_040",
        "type": "grammar_adaptive",
        "baseGrammar": "表情 / 感情",
        "scenarioCategory": "human_feelings",
        "audioKey": "voice_n3_noun_040",
        "japanese": "彼(かの)女(じょ)はとても素(す)直(なお)な人(ひと)で、嬉(うれ)しいときも悲(かな)しいときも、すぐに顔(かお)の（　　　）に出(で)る。",
        "english": "She is a very honest person; whether she is happy or sad, it immediately shows on her facial expression.",
        "options": [
            "表情",
            "感情",
            "性格",
            "気分"
        ],
        "ruby_options": [
            "表(ひょう)情(じょう)",
            "感(かん)情(じょう)",
            "性(せい)格(かく)",
            "気(き)分(ぶん)"
        ],
        "correct": "表情",
        "distractors": {
            "感情": {
                "nuanceExplanation": "❌ 'Kanjou' refers to the invisible 'emotion' inside the heart. When specifying the visible look appearing on a 'face' (kao no...), you must use 'hyoujou' (facial expression).",
                "followUpQuestion": {
                    "id": "n3_noun_040_followup",
                    "type": "grammar_recovery",
                    "japanese": "プロの俳(はい)優(ゆう)は、悲(かな)しみや怒(いか)りなどの複(ふく)雑(ざつ)な（　　　）をコントロールするのが上(じょう)手(ず)だ。",
                    "english": "Professional actors are good at controlling complex emotions such as sadness and anger.",
                    "options": [
                        "感情",
                        "表情",
                        "性格",
                        "気分"
                    ],
        "ruby_options": [
            "感(かん)情(じょう)",
            "表(ひょう)情(じょう)",
            "性(せい)格(かく)",
            "気(き)分(ぶん)"
        ],
                    "correct": "感情",
                    "distractors": {
                        "表情": {
                            "nuanceExplanation": "❌ Here it discusses the internal psychological states to control (sadness, anger), so the abstract concept of 'kanjou' (emotions) is more encompassing and correct than just the face."
                        }
                    }
                }
            },
            "性格": {
                "nuanceExplanation": "❌ 'Seikaku' means 'personality'. It does not 'immediately appear' transiently on a face."
            },
            "気分": {
                "nuanceExplanation": "❌ 'Kibun' means 'mood', but 'kao no kibun' is incorrect Japanese collocation."
            }
        }
    ,
    "explanation": {
      "en": "Facial expression; the look on one's face that conveys emotion. It describes how feelings like happiness, sadness, or anger are shown on the face.",
      "ja": "感情が顔に表れた様子。嬉しい、悲しいなどの気持ちを顔で示すことです。"
    }},
    {
        "id": "n3_noun_041",
        "type": "grammar_adaptive",
        "baseGrammar": "愛情 / 友情",
        "scenarioCategory": "relationships",
        "audioKey": "voice_n3_noun_041",
        "japanese": "親(おや)が子(こ)供(ども)に注(そそ)ぐ深(ふか)い（　　　）は、何(なに)があっても決(けっ)して変(か)わることはありません。",
        "english": "The deep love that parents pour into their children will never change, no matter what happens.",
        "options": [
            "愛情",
            "友情",
            "同情",
            "親切"
        ],
        "ruby_options": [
            "愛(あい)情(じょう)",
            "友(ゆう)情(じょう)",
            "同(どう)情(じょう)",
            "親(しん)切(せつ)"
        ],
        "correct": "愛情",
        "distractors": {
            "友情": {
                "nuanceExplanation": "❌ 'Yuujou' strictly means 'friendship'. The bond between parents and children is 'aijou' (love/affection).",
                "followUpQuestion": {
                    "id": "n3_noun_041_followup",
                    "type": "grammar_recovery",
                    "japanese": "彼(かれ)とは喧(けん)嘩(か)もたくさんしたけれど、それによって二(ふた)人(り)の（　　　）はさらに深(ふか)まった。",
                    "english": "We had a lot of fights, but through them, our friendship deepened even more.",
                    "options": [
                        "友情",
                        "愛情",
                        "同情",
                        "親切"
                    ],
        "ruby_options": [
            "友(ゆう)情(じょう)",
            "愛(あい)情(じょう)",
            "同(どう)情(じょう)",
            "親(しん)切(せつ)"
        ],
                    "correct": "友情",
                    "distractors": {
                        "愛情": {
                            "nuanceExplanation": "❌ Since they are 'two guys/friends' (implied by 'kare to...'), the bond they deepened is 'yuujou' (friendship)."
                        }
                    }
                }
            },
            "同情": {
                "nuanceExplanation": "❌ 'Doujou' means 'sympathy/pity'."
            },
            "親切": {
                "nuanceExplanation": "❌ 'Shinsetsu' means 'kindness'. It does not logically fit 'sosogu' (pour into someone)."
            }
        }
    ,
    "explanation": {
      "en": "愛 (ai) means \"love\" or \"affection.\" It expresses a deep emotional connection and care towards people, things, or concepts, encompassing romantic, familial, and platonic relationships, as well as passion for hobbies. Example: 家族の愛は温かいです。(Family love is warm.)",
      "ja": "「愛(あい)」は、人や物、概念に対する深い感情やつながりを表します。家族や恋人への気持ち、趣味への情熱など様々な「愛」があります。例：家族の愛は温かいです。"
    }},
    {
        "id": "n3_noun_042",
        "type": "grammar_adaptive",
        "baseGrammar": "興味 / 趣味",
        "scenarioCategory": "hobbies_interests",
        "audioKey": "voice_n3_noun_042",
        "japanese": "私(わたし)は最(さい)近(きん)、日(にほん)本(ほん)の古(ふる)い歴(れき)史(し)についてとても（　　　）を持(も)っています。もっと詳(くわ)しく知(し)りたいです。",
        "english": "I've recently taken a strong interest in ancient Japanese history. I want to know more in detail.",
        "options": [
            "興味",
            "趣味",
            "関心",
            "習慣"
        ],
        "ruby_options": [
            "興(きょう)味(み)",
            "趣(しゅ)味(み)",
            "関(かん)心(しん)",
            "習(しゅう)慣(かん)"
        ],
        "correct": "興味",
        "distractors": {
            "趣味": {
                "nuanceExplanation": "❌ 'Shumi' means a 'hobby'—an activity you actively do. The idiom '〜 ni [noun] o motsu' (to hold an [interest] in something) requires 'kyoumi' (interest/curiosity). You cannot 'hold a hobby' in history.",
                "followUpQuestion": {
                    "id": "n3_noun_042_followup",
                    "type": "grammar_recovery",
                    "japanese": "休(やす)みの日(ひ)の私(わたし)の（　　　）は、海(うみ)でサーフィンをすることです。",
                    "english": "My hobby on days off is surfing in the ocean.",
                    "options": [
                        "趣味",
                        "興味",
                        "関心",
                        "習慣"
                    ],
        "ruby_options": [
            "趣(しゅ)味(み)",
            "興(きょう)味(み)",
            "関(かん)心(しん)",
            "習(しゅう)慣(かん)"
        ],
                    "correct": "趣味",
                    "distractors": {
                        "興味": {
                            "nuanceExplanation": "❌ You are describing an activity you do, so 'shumi' (hobby) is correct."
                        }
                    }
                }
            },
            "関心": {
                "nuanceExplanation": "❌ While 'kanshin' is close, 'kyoumi o motsu' is the standard, strongest conversational collocation for feeling curiosity."
            },
            "習慣": {
                "nuanceExplanation": "❌ 'Shuukan' means 'custom/habit'. Learning history is not a reflex habit."
            }
        }
    ,
    "explanation": {
      "en": "興味 (kyoumi) means \"interest\" or \"curiosity.\" It's used when you have a desire to know or learn about something. You often say 「興味を持つ (kyoumi o motsu)」 or 「興味がある (kyoumi ga aru)」. Example: 彼は科学に興味があります。(He has an interest in science.)",
      "ja": "「興味(きょうみ)」は、ある物事について知りたい、面白いと感じる気持ちです。「興味を持つ」「興味がある」と使われます。例：彼は科学に興味があります。"
    }},
    {
        "id": "n3_noun_043",
        "type": "grammar_adaptive",
        "baseGrammar": "機会 / 偶然",
        "scenarioCategory": "life_events",
        "audioKey": "voice_n3_noun_043",
        "japanese": "もし海(かい)外(がい)で働(はたら)く（　　　）があれば、絶(ぜっ)対(たい)に一(いち)度(ど)は挑(ちょう)戦(せん)してみたいです。",
        "english": "If there is an opportunity to work overseas, I definitely want to try it out at least once.",
        "options": [
            "機会",
            "偶然",
            "都合",
            "場合"
        ],
        "ruby_options": [
            "機(き)会(かい)",
            "偶(ぐう)然(ぜん)",
            "都(つ)合(ごう)",
            "場(ば)合(あい)"
        ],
        "correct": "機会",
        "distractors": {
            "偶然": {
                "nuanceExplanation": "❌ 'Guuzen' means 'coincidence' (something happening by chance). When referring to a 'chance or opportunity to do something' (a positive opening), 'kikai' is the correct term.",
                "followUpQuestion": {
                    "id": "n3_noun_043_followup",
                    "type": "grammar_recovery",
                    "japanese": "今(きょう)日(じつ)、渋(しぶ)谷(や)の駅(えき)前(まえ)で（　　　）、高(こう)校(こう)時(じ)代(だい)の昔(むかし)の友(とも)達(だち)にばったり会(あ)った。",
                    "english": "Today, completely by coincidence, I ran into an old friend from high school in front of Shibuya station.",
                    "options": [
                        "偶然",
                        "機会",
                        "都合",
                        "場合"
                    ],
        "ruby_options": [
            "偶(ぐう)然(ぜん)",
            "機(き)会(かい)",
            "都(つ)合(ごう)",
            "場(ば)合(あい)"
        ],
                    "correct": "偶然",
                    "distractors": {
                        "機会": {
                            "nuanceExplanation": "❌ Running into someone unexpectedly is a 'coincidence', not an organized 'opportunity', so 'guuzen' is the required answer."
                        }
                    }
                }
            },
            "都合": {
                "nuanceExplanation": "❌ 'Tsugou' refers to scheduling convenience."
            },
            "場合": {
                "nuanceExplanation": "❌ 'Baai' means 'case/situation', but it doesn't convey the positive excitement of a 'chance' (kikai)."
            }
        }
    ,
    "explanation": {
      "en": "機会 (kikai) means \"opportunity\" or \"chance.\" It refers to a suitable time or situation to do something or for something to happen. It's often used with 「機会がある (kikai ga aru)」 or 「機会を与える (kikai o ataeru)」. Example: 旅行する機会があれば嬉しいです。(I'd be happy if there's an opportunity to travel.)",
      "ja": "「機会(きかい)」は、何かをするのにちょうど良い時や状況のことです。「機会がある」「機会を与える」のように使います。例：旅行する機会があれば嬉しいです。"
    }},
    {
        "id": "n3_noun_044",
        "type": "grammar_adaptive",
        "baseGrammar": "想像 / 予想",
        "scenarioCategory": "thinking_future",
        "audioKey": "voice_n3_noun_044",
        "japanese": "100年(ねん)後(ご)の未(み)来(らい)の世(せ)界(かい)がどうなっているか、いくら頭(あたま)の中(なか)で（　　　）してもわからない。",
        "english": "No matter how much I imagine it in my head, I cannot know what the future world 100 years from now will be like.",
        "options": [
            "想像",
            "予想",
            "計画",
            "思考"
        ],
        "ruby_options": [
            "想(そう)像(ぞう)",
            "予(よ)想(そう)",
            "計(けい)画(かく)",
            "思(し)考(こう)"
        ],
        "correct": "想像",
        "distractors": {
            "予想": {
                "nuanceExplanation": "❌ 'Yosou' is 'predicting/forecasting' an outcome based on data or logic (like an election or horse race). Creating an image of an unknown sci-fi future in your head is strictly 'souzou' (imagination).",
                "followUpQuestion": {
                    "id": "n3_noun_044_followup",
                    "type": "grammar_recovery",
                    "japanese": "今(きょう)日(じつ)のサッカーの試(し)合(あい)はどちらのチームが勝(か)つか、（　　　）するのは難(むずか)しい。",
                    "english": "It's difficult to predict which team will win in today's soccer match.",
                    "options": [
                        "予想",
                        "想像",
                        "計画",
                        "思考"
                    ],
        "ruby_options": [
            "予(よ)想(そう)",
            "想(そう)像(ぞう)",
            "計(けい)画(かく)",
            "思(し)考(こう)"
        ],
                    "correct": "予想",
                    "distractors": {
                        "想像": {
                            "nuanceExplanation": "❌ Trying to figure out the actual outcome of a real game is 'forecasting/predicting' (yosou), not mere fantasy."
                        }
                    }
                }
            },
            "計画": {
                "nuanceExplanation": "❌ 'Keikaku' means 'planning'. You cannot plan 100 years ahead for humanity."
            },
            "思考": {
                "nuanceExplanation": "❌ 'Shikou' means purely 'thinking/thought process'."
            }
        }
    ,
    "explanation": {
      "en": "想像 (souzou) means \"imagination\" or \"conception.\" As a verb, 想像する (souzou suru) means to \"imagine\" or \"guess.\" It's used when you form a mental picture or idea of something not present or real, or predict future events. Example: 彼女は未来を想像しました。(She imagined the future.)",
      "ja": "「想像(そうぞう)」は、実際にはないことを心の中で思い描くこと、未来を予測することです。「想像する」と動詞でも使われます。例：彼女は未来を想像しました。"
    }},
    {
        "id": "n3_noun_045",
        "type": "grammar_adaptive",
        "baseGrammar": "記録 / 記憶",
        "scenarioCategory": "data_memory",
        "audioKey": "voice_n3_noun_045",
        "japanese": "オリンピックの男(だん)子(し)100メートル走(そう)で、新(あたら)しい世(せ)界(かい)（　　　）が出(で)たそうだ。",
        "english": "I heard that a new world record was set in the men's 100-meter dash at the Olympics.",
        "options": [
            "記録",
            "記憶",
            "記念",
            "歴史"
        ],
        "ruby_options": [
            "記(き)録(ろく)",
            "記(き)憶(おく)",
            "記(き)念(ねん)",
            "歴(れき)史(し)"
        ],
        "correct": "記録",
        "distractors": {
            "記憶": {
                "nuanceExplanation": "❌ 'Kioku' relates to 'memory' inside the human brain. For physical data, scores, or milestones set in sports, 'kiroku' (record) is the absolute correct word.",
                "followUpQuestion": {
                    "id": "n3_noun_045_followup",
                    "type": "grammar_recovery",
                    "japanese": "幼(おさな)い頃(ころ)に少(すこ)しだけ住(す)んでいたこの町(まち)の風(ふう)景(けい)は、今(いま)でも私(わたし)の（　　　）に残(のこ)っている。",
                    "english": "The scenery of this town, where I lived for a little while when I was very young, still remains in my memory.",
                    "options": [
                        "記憶",
                        "記録",
                        "記念",
                        "歴史"
                    ],
        "ruby_options": [
            "記(き)憶(おく)",
            "記(き)録(ろく)",
            "記(き)念(ねん)",
            "歴(れき)史(し)"
        ],
                    "correct": "記憶",
                    "distractors": {
                        "記録": {
                            "nuanceExplanation": "❌ Images remaining inside someone's mind/heart represent 'kioku' (memory), not written data."
                        }
                    }
                }
            },
            "記念": {
                "nuanceExplanation": "❌ 'Kinen' means 'commemoration'. We don't say 'sekai kinen'."
            },
            "歴史": {
                "nuanceExplanation": "❌ 'Rekishi' means 'history'."
            }
        }
    ,
    "explanation": {
      "en": "記録 (kiroku) means \"record,\" referring to a written account or a performance achievement. It's used for documenting information or setting a best performance, especially in sports. Common phrases are 「記録を出す」 and 「記録を破る」. Example: 彼は新しい世界記録を打ち立てた。(He set a new world record.)",
      "ja": "「記録(きろく)」は、情報を書き残すこと、またはスポーツなどで達成された最高の結果を指します。「記録を出す」「記録を破る」と使います。例：彼は新しい世界記録を打ち立てた。"
    }},
    {
        "id": "n3_noun_046",
        "type": "grammar_adaptive",
        "baseGrammar": "結論 / 結果",
        "scenarioCategory": "business_meetings",
        "audioKey": "voice_n3_noun_046",
        "japanese": "昨(きのう)日(　)3時(じ)間(かん)も会(かい)議(ぎ)で話(はな)し合(あ)ったのに、結(けっ)局(きょく)何(なに)も（　　　）が出(で)ず、また明(あした)日(　)話(はな)し合(あ)うことになった。",
        "english": "Even though we discussed it in the meeting for 3 hours yesterday, ultimately no conclusion was reached, and we decided to discuss it again tomorrow.",
        "options": [
            "結論",
            "結果",
            "決心",
            "成功"
        ],
        "ruby_options": [
            "結(けっ)論(ろん)",
            "結(けっ)果(か)",
            "決(けっ)心(しん)",
            "成(せい)功(こう)"
        ],
        "correct": "結論",
        "distractors": {
            "結果": {
                "nuanceExplanation": "❌ While 'kekka' (result) sounds okay, the specific outcome of a 'discussion/meeting' where people must decide on a logical path forward is highly collocated as 'ketsuron' (conclusion).",
                "followUpQuestion": {
                    "id": "n3_noun_046_followup",
                    "type": "grammar_recovery",
                    "japanese": "毎(まい)日(にち)頑(がん)張(ば)って勉(べん)強(きょう)したおかげで、テストで満(まん)点(てん)を取(と)るという素(す)晴(ば)らしい（　　　）を出(だ)せた。",
                    "english": "Thanks to studying hard every day, I was able to produce a wonderful result of getting a perfect score on the test.",
                    "options": [
                        "結果",
                        "結論",
                        "決心",
                        "成功"
                    ],
        "ruby_options": [
            "結(けっ)果(か)",
            "結(けっ)論(ろん)",
            "決(けっ)心(しん)",
            "成(せい)功(こう)"
        ],
                    "correct": "結果",
                    "distractors": {
                        "結論": {
                            "nuanceExplanation": "❌ A test score is an objective 'result' (kekka) of an action, not a logical 'conclusion' reached by argument."
                        }
                    }
                }
            },
            "決心": {
                "nuanceExplanation": "❌ 'Kesshin' means 'resolve/determination'. A meeting produces a conclusion, not 'kesshin ga deru'."
            },
            "成功": {
                "nuanceExplanation": "❌ 'Seikou' means 'success'."
            }
        }
    ,
    "explanation": {
      "en": "結論 (ketsuron) means \"conclusion.\" It is the final judgment, decision, or summary reached after a discussion, investigation, or process of reasoning. It is often used with phrases like 「結論が出る (ketsuron ga deru)」 or 「結論を出す (ketsuron o dasu)」. Example: 会議で結論が出た。(A conclusion was reached at the meeting.)",
      "ja": "「結論(けつろん)」は、議論や検討の末に到達する最終的な判断や結果です。「結論が出る」「結論を出す」のように使われます。例：会議で結論が出た。"
    }},
    {
        "id": "n3_noun_047",
        "type": "grammar_adaptive",
        "baseGrammar": "手術 / 治療",
        "scenarioCategory": "medical",
        "audioKey": "voice_n3_noun_047",
        "japanese": "私(わたし)の胃(い)の病(びょう)気(き)は、薬(くすり)を飲(の)むだけの（　　　）では治(なお)らないらしく、お腹(なか)を切(き)らなければならない。",
        "english": "It seems my stomach illness cannot be cured just by the treatment of taking medicine; I have to cut open my stomach.",
        "options": [
            "治療",
            "手術",
            "入院",
            "看病"
        ],
        "ruby_options": [
            "治(ち)療(りょう)",
            "手(しゅ)術(じゅつ)",
            "入(にゅう)院(いん)",
            "看(かん)病(びょう)"
        ],
        "correct": "治療",
        "distractors": {
            "手術": {
                "nuanceExplanation": "❌ 'Shujutsu' specifically refers to 'surgery' (cutting the body open). The sentence states 'medicinal _____', so the broad term 'chiryou' (medical treatment) is absolutely required before contrasting it with cutting open the stomach.",
                "followUpQuestion": {
                    "id": "n3_noun_047_followup",
                    "type": "grammar_recovery",
                    "japanese": "私(わたし)は明(あした)日(　)、お腹(なか)の悪(わる)い部(ぶ)分(ん)を切(き)り取(と)るための（　　　）を受(う)けるのでとても緊(きん)張(ちょう)している。",
                    "english": "I am having surgery tomorrow to cut out the bad part of my stomach, so I am very nervous.",
                    "options": [
                        "手術",
                        "治療",
                        "入院",
                        "看病"
                    ],
        "ruby_options": [
            "手(しゅ)術(じゅつ)",
            "治(ち)療(りょう)",
            "入(にゅう)院(いん)",
            "看(かん)病(びょう)"
        ],
                    "correct": "手術",
                    "distractors": {
                        "治療": {
                            "nuanceExplanation": "❌ Since the sentence specifically mentions 'cutting out the bad part', the term 'shujutsu' (surgery) is the most exact and correct answer."
                        }
                    }
                }
            },
            "入院": {
                "nuanceExplanation": "❌ 'Nyuuin' means 'hospitalization'."
            },
            "看病": {
                "nuanceExplanation": "❌ 'Kanbyou' means 'nursing/taking care of a patient'."
            }
        }
    ,
    "explanation": {
      "en": "治療 (chiryou) means \"medical treatment\" or \"therapy.\" It describes the process of managing an illness or injury to relieve symptoms, improve health, or cure the condition, typically through medical intervention. Example: 癌の治療は長期間にわたります。(Cancer treatment spans a long period.)",
      "ja": "「治療(ちりょう)」は、病気や怪我を治すために行う医療的な処置や手当てのことです。病院や医者が行う行為を指します。例：癌の治療は長期間にわたります。"
    }},
    {
        "id": "n3_noun_048",
        "type": "grammar_adaptive",
        "baseGrammar": "才能 / 努力",
        "scenarioCategory": "personal_growth",
        "audioKey": "voice_n3_noun_048",
        "japanese": "彼(かれ)は生(う)まれつき特(とく)別(べつ)な（　　　）があるわけではないが、毎(まい)日(にち)10時(じ)間(かん)の練(れん)習(しゅう)をしている天(てん)才(さい)だ。",
        "english": "He doesn't have any special innate talent, but he is a genius who practices 10 hours every day.",
        "options": [
            "才能",
            "努力",
            "我慢",
            "能力"
        ],
        "ruby_options": [
            "才(さい)能(のう)",
            "努(ど)力(りょく)",
            "我(が)慢(まん)",
            "能(のう)力(りょく)"
        ],
        "correct": "才能",
        "distractors": {
            "努力": {
                "nuanceExplanation": "❌ 'Doryoku' means 'effort'. The phrase 'umaretsuki' (innately / by birth) perfectly collocates with 'sainou' (natural talent), as you cannot be born with 'effort'.",
                "followUpQuestion": {
                    "id": "n3_noun_048_followup",
                    "type": "grammar_recovery",
                    "japanese": "誰(だれ)かに負(ま)けても諦(あきら)めずに、最(さい)後(ご)まで（　　　）を続(つづ)ける人(ひと)が最(さい)後(ご)に勝(か)つ。",
                    "english": "The person who doesn't give up even if they lose to someone, and continues making an effort until the end, wins in the end.",
                    "options": [
                        "努力",
                        "才能",
                        "我慢",
                        "能力"
                    ],
        "ruby_options": [
            "努(ど)力(りょく)",
            "才(さい)能(のう)",
            "我(が)慢(まん)",
            "能(のう)力(りょく)"
        ],
                    "correct": "努力",
                    "distractors": {
                        "才能": {
                            "nuanceExplanation": "❌ 'Continuing' to push hard despite losing is an action of 'doryoku' (effort), not innate talent."
                        }
                    }
                }
            },
            "我慢": {
                "nuanceExplanation": "❌ 'Gaman' means 'endurance'. While close, it doesn't fit the 'special gift you are born with' context."
            },
            "能力": {
                "nuanceExplanation": "❌ 'Nouryoku' means 'ability', but 'sainou' is the poetic/standard contrast to hard work."
            }
        }
    ,
    "explanation": {
      "en": "才能 (sainou) means \"talent\" or \"ability.\" It refers to a natural aptitude or inherent skill for a particular activity or area. It often implies a special gift that makes someone proficient or excellent at something. Example: 彼女には音楽の才能があります。(She has a talent for music.)",
      "ja": "「才能(さいのう)」は、ある分野で人より優れた、生まれつきの能力や素質を指します。「才能がある」のように使います。例：彼女には音楽の才能があります。"
    }},
    {
        "id": "n3_noun_049",
        "type": "grammar_adaptive",
        "baseGrammar": "利益 / 損失",
        "scenarioCategory": "business_profit",
        "audioKey": "voice_n3_noun_049",
        "japanese": "新(あたら)しい商(しょう)品(ひん)の大(だい)ヒットのおかげで、今(こん)年(とし)の会(かい)社(しゃ)は過(か)去(こ)最(さい)高(こう)の（　　　）を出(だ)すことができた。",
        "english": "Thanks to the massive hit of the new product, the company was able to produce its highest profit ever this year.",
        "options": [
            "利益",
            "損失",
            "損害",
            "不足"
        ],
        "ruby_options": [
            "利(り)益(えき)",
            "損(そん)失(しつ)",
            "損(そん)害(がい)",
            "不(ふ)足(そく)"
        ],
        "correct": "利益",
        "distractors": {
            "損失": {
                "nuanceExplanation": "❌ Because the context mentions 'Thanks to a massive hit', the company made money. Therefore, 'rieki' (profit) is the only logical choice, not 'sonshitsu' (financial loss).",
                "followUpQuestion": {
                    "id": "n3_noun_049_followup",
                    "type": "grammar_recovery",
                    "japanese": "台(たい)風(ふう)で工(こう)場(ば)がストップしてしまったため、会(かい)社(しゃ)は約(やく)1億(おく)円(えん)の（　　　）を出(だ)してしまった。",
                    "english": "Because the factory was stopped by the typhoon, the company suffered a loss of about 100 million yen.",
                    "options": [
                        "損失",
                        "利益",
                        "損害",
                        "不足"
                    ],
        "ruby_options": [
            "損(そん)失(しつ)",
            "利(り)益(えき)",
            "損(そん)害(がい)",
            "不(ふ)足(そく)"
        ],
                    "correct": "損失",
                    "distractors": {
                        "利益": {
                            "nuanceExplanation": "❌ The factory stopped due to a disaster, resulting in a negative outcome of 100 million yen, which means 'sonshitsu' (loss), not 'rieki' (profit)."
                        }
                    }
                }
            },
            "損害": {
                "nuanceExplanation": "❌ 'Songai' usually refers to physical damage or injury claims. When talking about a pure mathematical/business outcome (deficit vs surplus), 'sonshitsu' (and 'rieki') are the exact financial terms."
            },
            "不足": {
                "nuanceExplanation": "❌ 'Fusoku' means 'shortage' (like a lack of water or staff), not financial profit/loss totals."
            }
        }
    ,
    "explanation": {
      "en": "利益 (rieki) means \"profit,\" \"gain,\" or \"benefit.\" It typically refers to financial gain in business, where revenue exceeds costs. It can also broadly mean an advantage derived from something. It's often used with 「利益を出す (rieki o dasu)」. Example: その投資は大きな利益を生んだ。(That investment generated a large profit.)",
      "ja": "「利益(りえき)」は、事業などにおいて、収入から費用を引いた残りの儲け（もうけ）のことです。また、得られる利点も意味します。例：その投資は大きな利益を生んだ。"
    }},
    {
        "id": "n3_noun_050",
        "type": "grammar_adaptive",
        "baseGrammar": "舞台 / 客席",
        "scenarioCategory": "theater_space",
        "audioKey": "voice_n3_noun_050",
        "japanese": "コンサートが終(お)わり、アイドルたちが奥(おく)の（　　　）に隠(かく)れると、ファンたちは拍(はく)手(しゅ)をした。",
        "english": "When the concert ended and the idols hid in the back of the stage, the fans applauded.",
        "options": [
            "舞台",
            "客席",
            "劇場",
            "看板"
        ],
        "ruby_options": [
            "舞(ぶ)台(たい)",
            "客(きゃく)席(せき)",
            "劇(げき)場(じょう)",
            "看(かん)板(ばん)"
        ],
        "correct": "舞台",
        "distractors": {
            "客席": {
                "nuanceExplanation": "❌ 'Kyakuseki' refers to the audience seats. Since the performers/idols are the ones leaving, they go to the back of the 'butai' (stage), not into the audience seats.",
                "followUpQuestion": {
                    "id": "n3_noun_050_followup",
                    "type": "grammar_recovery",
                    "japanese": "映(えい)画(が)館(かん)の（　　　）は満(まん)員(いん)で、空(あ)いている座(ざ)席(せき)は一(ひと)つもありませんでした。",
                    "english": "The audience seats in the movie theater were completely full, and there was not a single empty seat.",
                    "options": [
                        "客席",
                        "舞台",
                        "劇場",
                        "看板"
                    ],
        "ruby_options": [
            "客(きゃく)席(せき)",
            "舞(ぶ)台(たい)",
            "劇(げき)場(じょう)",
            "看(かん)板(ばん)"
        ],
                    "correct": "客席",
                    "distractors": {
                        "舞台": {
                            "nuanceExplanation": "❌ The sentence talks about 'empty seats' measuring capacity, which physically describes the 'kyakuseki' (audience seating area)."
                        }
                    }
                }
            },
            "劇場": {
                "nuanceExplanation": "❌ 'Gekijou' means the theater building itself. The idols hide behind the 'stage' inside the theater."
            },
            "看板": {
                "nuanceExplanation": "❌ 'Kanban' means a signboard."
            }
        }
    ,
    "explanation": {
      "en": "舞台 (butai) means \"stage\" in a theater or performance venue, or a \"scene.\" It refers to the raised platform where performers act, sing, or dance for an audience. It can also metaphorically represent a setting or a specific scene. Example: 彼は舞台で素晴らしい演技を見せた。(He showed a wonderful performance on stage.)",
      "ja": "「舞台(ぶたい)」は、劇場などで演劇やダンスなどを行うための台のことです。また、活動の場所や場面を指すこともあります。例：彼は舞台で素晴らしい演技を見せた。"
    }}

];
