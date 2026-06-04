// TOEIC 600 Part 7 Data
// Golden Combo: Idea 1 (Micro-Passage) + Idea 2 (Paraphrase Focus) + Idea 5 (Micro-Double)

export const part7_unit1 = [
    // =================================================================
    // 【フェーズ1】ミクロ長文（シングルパッセージ） P1〜P16
    // 目的：スタミナを削らずに「概要把握」と「本文からの言い換え検索」を猛反復する
    // =================================================================

    // --- Passage 1: 会議室変更のお知らせ ---
    {
        id: "toeic_600_p7_001",
        type: "toeic_part7",
        passage: "To: Sales Team\nFrom: Amanda Brooks\nDate: October 4\nSubject: Room Change\n\nPlease be aware that tomorrow's quarterly sales meeting has been moved from Room A to the Grand Boardroom on the 3rd floor. The air conditioning in Room A is currently undergoing repairs. The meeting will still begin at 10:00 A.M. sharp. Please bring your printed sales reports.",
        questions: [
            {
                q_id: "q1",
                question: "What is the main purpose of the email?",
                options: ["To announce a new product", "To change a meeting location", "To request an equipment repair", "To postpone a sales meeting"],
                correct: "To change a meeting location",
                evidence_highlight: "moved from Room A to the Grand Boardroom",
                hint: "💡 メールの件名（Subject）と本文の1文目を見ましょう。「moved」の意味は？",
                explanation: "【言い換え（パラフレーズ）に注意！】\n本文の「moved from Room A to the Grand Boardroom（Room AからGrand Boardroomへ移動した）」が、正解選択肢では「change a meeting location（会議の場所を変更する）」という一般的な表現に見事に言い換えられています！"
            },
            {
                q_id: "q2",
                question: "What is most likely true about the sales meeting?",
                options: ["It will be held on October 5.", "It is a monthly event.", "It will begin in the afternoon.", "It was originally planned for the 3rd floor."],
                correct: "It will be held on October 5.",
                evidence_highlight: "Date: October 4\n... tomorrow's quarterly sales meeting",
                hint: "💡 メールの送信日（Date）と、「tomorrow's（明日の）」という言葉を組み合わせましょう。",
                explanation: "【🌺 暗黙の推測問題 (Inference)】\n本文に「10月5日」とは直接書かれていません。しかし、メールの送信日が「October 4（10月4日）」であり、「tomorrow's... meeting（明日の会議）」と書かれていることから、情報A（10/4）＋ 情報B（明日）＝ 結論C（10/5）という推論が成り立ちます！月次（monthly）ではなく四半期ごと（quarterly）、開始は午前（10:00 A.M.）、元々は Room A（何階か不明）なので他の選択肢は不可です。"
            }
        ]
    },

    // --- Passage 2: 配送遅延のお知らせ ---
    {
        id: "toeic_600_p7_002",
        type: "toeic_part7",
        passage: "Dear Customer,\n\nThank you for shopping at Green Valley Electronics. Your order for the X-200 laptop was originally scheduled to arrive on May 12. However, due to severe weather conditions in the shipping area, your package will be delayed by two days. We apologize for this inconvenience. As an apology, we will send you a new tracking number shortly, refund your shipping fees, and include a 10% discount coupon for your next purchase.",
        questions: [
            {
                q_id: "q1",
                question: "What is NOT mentioned as a compensation for the delay?",
                options: ["A new tracking number", "A shipping fee refund", "A 10% discount coupon", "A free laptop case"],
                correct: "A free laptop case",
                evidence_highlight: "send you a new tracking number shortly, refund your shipping fees, and include a 10% discount coupon",
                hint: "💡 NOT問題（書かれていないもの探し）です。謝罪として提供される3つのものをスキャンしましょう。",
                explanation: "【🚀 NOT / TRUE 検索スキルの特訓】\n「NOT問題」は、書かれている3つを本文から素早く見つけて消去するゲームです。本文の最後に「new tracking number」「refund your shipping fees」「10% discount coupon」が密集して書かれています。これら3つはTRUE（書かれている）なので消去すると、残った「A free laptop case」が正解（書かれていない）とわかります！ハイライト部分を一気にスキャンする技術を身につけましょう。"
            },
            {
                q_id: "q2",
                question: "When is the package now expected to arrive?",
                options: ["May 10", "May 12", "May 14", "May 16"],
                correct: "May 14",
                evidence_highlight: "originally scheduled to arrive on May 12... delayed by two days",
                hint: "💡 もともと何日に到着する予定で、どれくらい遅れると書いてありますか？計算してみましょう。",
                explanation: "【暗黙の推測問題 (Inference)】\n本文には「originally scheduled ... on May 12（もともと5月12日の予定だった）」「delayed by two days（2日遅れる）」という2つの情報があります。情報A（5/12）＋ 情報B（2日遅れ）＝ 結論C（5/14）という推論から、「May 14」が正解です！文字通り数字を拾うだけでなく、足し算や引き算が求められる問題は要注意です。"
            }
        ]
    },

    // --- Passage 3: 請求書の問い合わせ ---
    {
        id: "toeic_600_p7_003",
        type: "toeic_part7",
        passage: "To: Billing Department <billing@starcom.net>\nFrom: Richard Maxwell\nDate: August 10\n\nHello, I recently received my internet bill for the month of July. I noticed a $15 charge for \"Premium Support Services.\" I did not request or use this service during July. Could you please review my account and remove this charge? I have already paid the standard monthly fee of $50.",
        questions: [
            {
                q_id: "q1",
                question: "Why did Mr. Maxwell write the email?",
                options: ["To cancel his internet service", "To dispute an extra fee", "To upgrade his current plan", "To ask for technical support"],
                correct: "To dispute an extra fee",
                evidence_highlight: "I noticed a $15 charge... I did not request... remove this charge",
                hint: "💡 彼は身に覚えのない請求について「消してほしい（remove）」と言っています。",
                explanation: "【言い換え（パラフレーズ）に注意！】\n本文の「noticed a charge... did not request... remove this charge（請求に気づいた...頼んでいない...消してほしい）」という主張が、正解の「To dispute an extra fee（追加料金に異議を唱える）」に見事に言い換えられています！"
            },
            {
                q_id: "q2",
                question: "What can be inferred about the total amount shown on Mr. Maxwell's July bill?",
                options: ["It was $15.", "It was $35.", "It was $50.", "It was $65."],
                correct: "It was $65.",
                evidence_highlight: "noticed a $15 charge... standard monthly fee of $50",
                hint: "💡 推測問題です。彼に届いた7月の請求書には、「通常の料金」と「身に覚えのない追加料金」が含まれていました。合計は？",
                explanation: "【🌺 暗黙の推測問題 (Inference)】\n本文には「65ドル」とは直接書かれていません。しかし、「standard monthly fee of $50（通常の月額料金が50ドル）」と「a $15 charge for Premium Support（プレミアムサポートの15ドルの請求）」があったと記載されています。情報A（50ドル）＋ 情報B（15ドル）＝ 結論C（請求書の合計は65ドルだったはずだ）という推論が成り立ちます！"
            }
        ]
    },

    // --- Passage 4: ソフトウェアの更新 ---
    {
        id: "toeic_600_p7_004",
        type: "toeic_part7",
        passage: "Attention Employees,\n\nOn Friday at 6:00 P.M., the IT department will perform a mandatory update to the company's accounting software. The system will be completely unavailable for three hours. Please make sure to save all your work, log out of the software, and shut down your computer before leaving the office. Do not attempt to log in while the update is in progress.",
        questions: [
            {
                q_id: "q1",
                question: "What are employees NOT instructed to do before leaving?",
                options: ["Save their work", "Log out of the software", "Shut down their computer", "Change their password"],
                correct: "Change their password",
                evidence_highlight: "save all your work, log out of the software, and shut down your computer",
                hint: "💡 NOT問題（指示されていないもの探し）です。「Please make sure to...」の直後に並んでいる3つの指示をスキャンしましょう。",
                explanation: "【🚀 NOT / TRUE 検索スキルの特訓】\nNOT問題は、本文の「並列表現」をスキャンする特訓です。本文の「save all your work（保存する）」「log out of the software（ログアウトする）」「shut down your computer（シャットダウンする）」の3つはTRUE（書かれている）なので素早く消去します。残った「Change their password（パスワードを変更する）」が指示されていない正解の選択肢となります。"
            },
            {
                q_id: "q2",
                question: "When will the accounting software most likely be available again?",
                options: ["At 6:00 P.M. on Friday", "At 9:00 P.M. on Friday", "On Saturday morning", "On Monday"],
                correct: "At 9:00 P.M. on Friday",
                evidence_highlight: "On Friday at 6:00 P.M.... completely unavailable for three hours",
                hint: "💡 推測問題です。金曜の午後6時から、どれくらいの時間使えなくなりますか？",
                explanation: "【🌺 暗黙の推測問題 (Inference)】\n本文には「午後9時」とは直接書かれていません。しかし、「On Friday at 6:00 P.M.（金曜午後6時に開始）」と「unavailable for three hours（3時間使えなくなる）」という記載があります。情報A（午後6時スタート）＋ 情報B（3時間ストップ）＝ 結論C（午後9時には再び使えるようになるはずだ）という推測が成り立ちます！"
            }
        ]
    },

    // --- Passage 5: 求人広告 ---
    {
        id: "toeic_600_p7_005",
        type: "toeic_part7",
        passage: "Job Opening: Graphic Designer\n\nCreative Solutions, a leading marketing firm in Seattle, is seeking a talented graphic designer. Candidates must have at least three years of professional experience and an *outstanding* portfolio of digital artwork. Familiarity with video editing software is a plus, but not required. We offer a competitive salary, health insurance, and flexible working hours. Please email your resume to careers@creativesolutions.com by November 30.",
        questions: [
            {
                q_id: "q1",
                question: "In the advertisement, the word \"outstanding\" is closest in meaning to:",
                options: ["necessary", "excellent", "unpaid", "recent"],
                correct: "excellent",
                evidence_highlight: "talented graphic designer... portfolio of digital artwork",
                hint: "💡 同義語推測問題です。「才能あるデザイナー」の「ポートフォリオ」を形容する言葉として最も自然なものは？",
                explanation: "【📚 同義語・文脈推測問題】\n未知の単語（または知っている単語の別の意味）を前後から推測する特訓です。直前に「talented graphic designer（才能あるデザイナー）」を求めているとあり、その人が持つべき「portfolio（作品集）」の修飾語です。「素晴らしい・優れた」という意味の「excellent」に置き換えるのが文脈上最も自然です！outstandingには「目立つ、極めて優れた」という意味があります。necessary（必要な）、unpaid（無給の）、recent（最近の）は文脈に合いません。"
            },
            {
                q_id: "q2",
                question: "What is mentioned as a benefit of working at the company?",
                options: ["Free meals", "Travel opportunities", "Flexible schedules", "A company car"],
                correct: "Flexible schedules",
                evidence_highlight: "offer a competitive salary, health insurance, and flexible working hours",
                hint: "💡 会社が提供しているもの（offer）の中に「働き方」に関するメリットがあります。",
                explanation: "【ピンポイント検索！】\n本文の「flexible working hours（柔軟な労働時間）」が、正解の「Flexible schedules（柔軟なスケジュール）」に見事にパラフレーズされています！福利厚生（benefit）を探す問題は非常によく出題されます。Free meals（無料の食事）、Travel opportunities（旅行の機会）、A company car（社用車）はいずれも会社が提供するもの（offer）として本文に一切記載されていないダミーの選択肢です。"
            }
        ]
    },

    // --- Passage 6: 社内規則の変更（駐車場） ---
    {
        id: "toeic_600_p7_006",
        type: "toeic_part7",
        passage: "To: All Staff\nFrom: Human Resources\nSubject: Parking Policy Update\n\nStarting next Monday, the company garage will *implement* a new parking policy. The first floor will be reserved exclusively for visitor parking. Employees who previously parked on the first floor must now use either the second or third floors. Please ensure your employee parking pass is clearly visible on your windshield.",
        questions: [
            {
                q_id: "q1",
                question: "In the email, the word \"implement\" is closest in meaning to:",
                options: ["cancel", "start", "discuss", "review"],
                correct: "start",
                evidence_highlight: "Starting next Monday... a new parking policy",
                hint: "💡 同義語推測問題です。単語の直前にある「Starting next Monday（来週の月曜から）」が最大のヒント！",
                explanation: "【📚 同義語・文脈推測問題】\n未知の単語を推測する特訓です！「implement」の意味を知らなくても、直前に「Starting next Monday（来週の月曜日から）」、直後に「a new parking policy（新しい駐車ルール）」とあることから、「新しいルールを（始める）」と推測できます！よって正解は「start」です。implementは「〜を実行する・導入する」というTOEIC最頻出単語の1つです。cancel（取り消す）、discuss（話し合う）、review（見直す）は文脈に合いません。"
            },
            {
                q_id: "q2",
                question: "Who can park on the first floor starting next Monday?",
                options: ["Executives", "Maintenance staff", "Guests", "All employees"],
                correct: "Guests",
                evidence_highlight: "first floor will be reserved exclusively for visitor parking",
                hint: "💡 「最初の階（first floor）」は誰のために予約される（reserved）と書かれていますか？",
                explanation: "【ピンポイント検索！】\n本文の「reserved exclusively for visitor parking（訪問者の駐車専用として確保される）」の visitor（訪問者）が、正解の「Guests（ゲスト・来客）」にパラフレーズされています！Executives（役員）や Maintenance staff（保守・清掃スタッフ）は言及がなく不可、全従業員（All employees）は「今後は2階か3階を使わなければならない（must now use either the second or third floors）」と明記されているため不可です。"
            }
        ]
    },

    // --- Passage 7: 備品の発注ミス ---
    {
        id: "toeic_600_p7_007",
        type: "toeic_part7",
        passage: "Invoice: #8092\nFrom: Office Warehouse Inc.\nTo: Nexus Marketing\n\nThank you for your order! Your supplies were shipped on Tuesday. \n- Printer Paper (10 boxes): $40.00\n- Blue Pens (5 packs): $15.00\n- Blank Envelopes (2 boxes): $20.00\n\n*Note: The red desk lamps you ordered are currently out of stock. You have not been charged for them. They will be shipped to you as soon as they become available next month.",
        questions: [
            {
                q_id: "q1",
                question: "What is the purpose of the Note at the bottom of the invoice?",
                options: ["To explain why an item is missing", "To offer a discount on future orders", "To advertise a new type of desk lamp", "To request payment for shipped items"],
                correct: "To explain why an item is missing",
                evidence_highlight: "The red desk lamps you ordered are currently out of stock.",
                hint: "💡 構造把握問題です。Noteの最初の1文（トピックセンテンス）を読んで目的を掴みましょう。",
                explanation: "【📑 段落の役割特定問題 (Paragraph Function)】\n段落（や特定のセクション）の役割を問う問題は、その最初の1文を読めばほぼ解決します！Noteの最初の文に「The red desk lamps... are currently out of stock（赤いデスクランプは現在在庫切れです）」とあります。つまり、注文されたのに同封されていない理由を説明しています。よって「To explain why an item is missing（商品が不足している理由を説明するため）」が正解です！割引の提供（offer a discount）や新商品の宣伝（advertise）は行っていません。"
            },
            {
                q_id: "q2",
                question: "How much did Nexus Marketing pay for envelopes?",
                options: ["$15.00", "$20.00", "$40.00", "$75.00"],
                correct: "$20.00",
                evidence_highlight: "Blank Envelopes (2 boxes): $20.00",
                hint: "💡 品物リストの中から「envelopes」の金額を探すだけのサービス問題です！",
                explanation: "【ピンポイント検索！】\nリストの中から envelopes（封筒）の金額を探します。「Blank Envelopes (2 boxes): $20.00」と明確に記載されているため $20.00 が正解です！$15.00はペンの値段、$40.00はコピー用紙の値段、$75.00は合計額なのですべて不正解です。表やリスト形式からピンポイントで数字を拾い上げるだけのサービス問題です。"
            }
        ]
    },

    // --- Passage 8: レストランの口コミ ---
    {
        id: "toeic_600_p7_008",
        type: "toeic_part7",
        passage: "Review of Bella's Bistro\nBy: Jonathan Crane (Posted 2 days ago)\n★★★☆☆\n\nI visited Bella's Bistro last Saturday for my wife's birthday. The seafood pasta was absolutely excellent, and the live music created a wonderful atmosphere.\n\nHowever, our waiter was extremely slow. It took nearly 45 minutes for our main courses to arrive. If the management hires more serving staff, this place could easily become the best restaurant in town.",
        questions: [
            {
                q_id: "q1",
                question: "What did Jonathan like about the restaurant?",
                options: ["The low prices", "The food and the atmosphere", "The quick service", "The location"],
                correct: "The food and the atmosphere",
                evidence_highlight: "seafood pasta was absolutely excellent, and the live music created a wonderful atmosphere",
                hint: "💡 良い評価（excellent / wonderful）をしているのは何に対してですか？",
                explanation: "【言い換え（パラフレーズ）に注意！】\n本文の「seafood pasta (シーフードパスタ) was absolutely excellent」が「The food (食事)」に、「live music created a wonderful atmosphere (ライブ音楽が素晴らしい雰囲気を生み出した)」が「the atmosphere」にそれぞれまとめられて言い換えられています！The low prices（低価格）や The location（立地）は一切言及がありません。The quick service（迅速なサービス）は、逆に「extremely slow（極めて遅い）」と酷評されているため不可です。"
            },
            {
                q_id: "q2",
                question: "What is the purpose of the second paragraph?",
                options: ["To recommend a specific dish", "To describe a negative experience", "To ask for a refund", "To praise the restaurant's atmosphere"],
                correct: "To describe a negative experience",
                evidence_highlight: "However, our waiter was extremely slow.",
                hint: "💡 構造把握問題です。第2段落の最初の1文（トピックセンテンス）を読みましょう。",
                explanation: "【📑 段落の役割特定問題 (Paragraph Function)】\n段落の役割は最初の1文で決まります！第2段落の最初で「However, our waiter was extremely slow.（しかし、私たちのウェイターは非常に遅かった）」と不満を述べています。よって、この段落の役割は「To describe a negative experience（ネガティブな体験を描写するため）」が正解です！特定の料理の推薦（recommend a specific dish）や雰囲気の称賛（praise the atmosphere）は第1段落の役割であり、返金の要求（ask for a refund）は本文に記載がありません。"
            }
        ]
    },

    // --- Passage 9: サブスクリプション更新の案内 ---
    {
        id: "toeic_600_p7_009",
        type: "toeic_part7",
        passage: "Subject: Your Subscription is Expiring Soon!\n\nDear Member,\n\nYour annual subscription to Business Daily Magazine is scheduled to expire on December 15. To ensure uninterrupted access to our exclusive articles and market analysis, please renew your account by clicking the link below. If you renew before December 1, you will receive a 15% discount on the renewal fee. Thank you for being a loyal reader.",
        questions: [
            {
                q_id: "q1",
                question: "What is the purpose of the email?",
                options: ["To advertise a new magazine", "To offer a job", "To remind a customer to renew", "To cancel an account"],
                correct: "To remind a customer to renew",
                evidence_highlight: "Your annual subscription... is scheduled to expire... please renew your account",
                hint: "💡 件名と本文の「expire（期限切れになる）」と「renew（更新する）」が最大のヒントです。",
                explanation: "【言い換え（パラフレーズ）に注意！】\n本文で「定期購読がまもなく切れるので更新してください」と伝えています。これが正解の「To remind a customer to renew（顧客に更新を思い出させる／催促する）」にパラフレーズされています！expire（期限切れ）と renew（更新）はPart7の超頻出ペアです。advertise a new magazine（新しい雑誌を宣伝する）、offer a job（仕事を提供する）、cancel an account（アカウントをキャンセルする）はいずれもこのメールの目的ではないため不可です。"
            },
            {
                q_id: "q2",
                question: "How can the customer get a lower price?",
                options: ["By paying early", "By referring a friend", "By calling customer service", "By buying a two-year plan"],
                correct: "By paying early",
                evidence_highlight: "If you renew before December 1, you will receive a 15% discount",
                hint: "💡 lower price（＝15% discount）を得るための条件（If〜）は何ですか？",
                explanation: "【ピンポイント検索！】\n割引（15% discount ＝ lower price）の条件は、期限より前の「12月1日より前に更新する（renew before December 1）」ことです。これを「早く支払うことによって（By paying early）」と見事に言い換えています！referring a friend（友達を紹介する）、calling customer service（カスタマーサービスに電話する）、buying a two-year plan（2年プランを買う）はいずれも割引条件として本文に記載がないため不可です。"
            }
        ]
    },

    // --- Passage 10: 空港の館内放送 / お知らせ ---
    {
        id: "toeic_600_p7_010",
        type: "toeic_part7",
        passage: "[Sarah] 1:15 P.M.\nAre you still waiting at the gate for Flight 882?\n\n[Mark] 1:16 P.M.\nYes, they just announced a delay. The departure is pushed back to 4:30 P.M.\n\n[Sarah] 1:18 P.M.\nOh no, what's the reason? Bad weather?\n\n[Mark] 1:19 P.M.\nNo, they said it's a mechanical issue. The staff will be handing out meal vouchers soon, so I guess I'll grab lunch.\n\n[Sarah] 1:20 P.M.\nGood idea. Let me know if anything else changes.",
        questions: [
            {
                q_id: "q1",
                question: "Why is Flight 882 delayed?",
                options: ["Because of bad weather", "Because of a mechanical problem", "Because the pilot is late", "Because of a security check"],
                correct: "Because of a mechanical problem",
                evidence_highlight: "No, they said it's a mechanical issue.",
                hint: "💡 遅延の理由（Sarahの質問に対するMarkの答え）を探しましょう。",
                explanation: "【言い換え（パラフレーズ）に注意！】\n本文の「mechanical issue（機械的な問題）」が、正解の「Because of a mechanical problem」と言い換えられています！issue = problem のパラフレーズは非常に頻出します。Sarahが「Bad weather?」と聞いていますが、Markが「No」と否定しているため不可です。"
            },
            {
                q_id: "q2",
                question: "At 1:19 P.M., what does Mark most likely mean when he writes, \"I guess I'll grab lunch\"?",
                options: ["He is going to buy food at the airport.", "He plans to use a free food ticket provided by the airline.", "He wants to eat with Sarah.", "He is leaving the airport to find a restaurant."],
                correct: "He plans to use a free food ticket provided by the airline.",
                evidence_highlight: "The staff will be handing out meal vouchers soon, so I guess I'll grab lunch.",
                hint: "💡 意図把握問題です。彼が「ランチを食べる」と言った直前の文脈（スタッフが配るもの）を確認しましょう。",
                explanation: "【💬 チャット意図把握問題 (Message Intent)】\nテキストメッセージで特定の発言の意図を問う、最近のTOEICトレンド問題です！Markが「ランチを食べる」と言った直前に、「The staff will be handing out meal vouchers soon（スタッフが食事券を配る予定だ）」と述べています。つまり、自腹で買うのではなく、「航空会社が提供する無料の食事チケットを使う予定である」という意図が読み取れます。よって「He plans to use a free food ticket provided by the airline」が正解です！"
            }
        ]
    },

    // --- Passage 11: 休業のお知らせ ---
    {
        id: "toeic_600_p7_011",
        type: "toeic_part7",
        passage: "Notice to Customers\n\nRiverside Bank will be closed on Monday, September 4, in observance of National Labor Day. Normal business hours will resume on Tuesday, September 5 at 9:00 A.M. You can still access your accounts online or use our ATMs outside the building. We apologize for any inconvenience.",
        questions: [
            {
                q_id: "q1",
                question: "Why will the bank be closed?",
                options: ["To upgrade computer systems", "To celebrate a public holiday", "To host a staff training event", "To perform building maintenance"],
                correct: "To celebrate a public holiday",
                evidence_highlight: "in observance of National Labor Day",
                hint: "💡 「in observance of (〜を祝って)」の後に何の日が書かれていますか？",
                explanation: "【言い換え（パラフレーズ）に注意！】\n本文の「National Labor Day（労働者の日）」のような国民の祝日は、正解の「a public holiday（祝祭日を祝うため）」にパラフレーズされるのが鉄則です！upgrade computer systems（システムのアップグレード）、host a staff training event（研修の開催）、perform building maintenance（建物のメンテナンス）はいずれも休業の理由として本文に記載がないダミーの選択肢です。"
            },
            {
                q_id: "q2",
                question: "What can customers still do on Monday?",
                options: ["Meet with a bank manager", "Open a new account", "Use the outdoor ATMs", "Call customer service"],
                correct: "Use the outdoor ATMs",
                evidence_highlight: "use our ATMs outside the building",
                hint: "💡 閉まっている間も「still (まだ・引き続き)」できることは何ですか？",
                explanation: "【ピンポイント検索！】\n「use our ATMs outside the building（建物の外にあるATMを使う）」が、そのまま正解の「Use the outdoor ATMs（屋外のATMを使う）」に言い換えられています（outside = outdoor）！銀行自体が閉まっているため、Meet with a bank manager（マネージャーと面会する）、Open a new account（新規口座を開設する）、Call customer service（カスタマーサービスに電話する）などの対面・電話対応はできず不可です。"
            }
        ]
    },

    // --- Passage 12: 研修の案内 ---
    {
        id: "toeic_600_p7_012",
        type: "toeic_part7",
        passage: "[Alex] 9:05 A.M.\nDid you see the email from the Training Department about next Thursday?\n\n[Brenda] 9:08 A.M.\nYes, the session at 2:00 P.M. about the new customer software. Are we required to go?\n\n[Alex] 9:10 A.M.\nIt says attendance is mandatory for all sales agents. So we can't skip it.\n\n[Brenda] 9:12 A.M.\nGot it. Do you know where it's being held?\n\n[Alex] 9:15 A.M.\nConference Room B. Also, don't forget to submit any questions to HR beforehand.",
        questions: [
            {
                q_id: "q1",
                question: "Who is required to attend the training?",
                options: ["Human resources staff", "Sales agents", "New customers", "Software developers"],
                correct: "Sales agents",
                evidence_highlight: "attendance is mandatory for all sales agents",
                hint: "💡 mandatory（必須である）の対象は誰ですか？",
                explanation: "【ピンポイント検索！】\n本文に「attendance is mandatory for all sales agents（すべての営業スタッフの参加が必須である）」と書かれているため、Sales agentsが正解です！mandatory（義務の・要求される）＝ required です。Human resources staff（人事スタッフ）は質問事項の送付先、New customers（新規顧客）や Software developers（開発者）は研修の対象者として指定されていないため不可です。"
            },
            {
                q_id: "q2",
                question: "At 9:10 A.M., what does Alex most likely mean when he writes, \"we can't skip it\"?",
                options: ["They must run to the meeting.", "They are required to attend the session.", "They cannot finish the training.", "They are not allowed to ask questions."],
                correct: "They are required to attend the session.",
                evidence_highlight: "attendance is mandatory for all sales agents. So we can't skip it.",
                hint: "💡 意図把握問題です。「skip」の意味と、直前の「mandatory」という言葉から文脈を判断しましょう。",
                explanation: "【💬 チャット意図把握問題 (Message Intent)】\nAlexが「we can't skip it（私たちはそれをスキップできない）」と言った意図を問う問題です。直前の文で「attendance is mandatory（参加は必須だ）」と述べているため、スキップできない＝参加しなければならない、つまり「They are required to attend the session（彼らはセッションに参加することが求められている）」が正解です！skipという単語は「サボる・欠席する」という意味で非常によく使われます。"
            }
        ]
    },

    // --- Passage 13: 遺失物のお知らせ ---
    {
        id: "toeic_600_p7_013",
        type: "toeic_part7",
        passage: "Lost Item Notification\n\nA black leather briefcase was found in the cafeteria yesterday afternoon. It contains several notebooks and a silver fountain pen.\n\nThe owner can claim it by visiting the security office on the ground floor before 5:00 P.M. Please bring your employee ID badge to verify your identity.",
        questions: [
            {
                q_id: "q1",
                question: "Where was the briefcase discovered?",
                options: ["In the security office", "On the ground floor", "In the cafeteria", "Outside the building"],
                correct: "In the cafeteria",
                evidence_highlight: "found in the cafeteria",
                hint: "💡 どこで「見つけられた（found = discovered）」でしょうか？",
                explanation: "【ピンポイント検索！】\n本文の「found in the cafeteria（カフェテリアで見つかった）」をそのまま拾い、In the cafeteriaが正解です！discovered = found の言い換えに気づきましょう。In the security office（警備室で）や On the ground floor（1階で）は「受け取りに行く場所（claim it by visiting the security office on the ground floor）」であって発見場所ではないため不可、Outside the building（建物の外）は記載がなく不可です。"
            },
            {
                q_id: "q2",
                question: "What is the purpose of the second paragraph?",
                options: ["To describe the lost item", "To explain how to retrieve the item", "To announce a new security rule", "To request a reward for finding the item"],
                correct: "To explain how to retrieve the item",
                evidence_highlight: "The owner can claim it by visiting the security office...",
                hint: "💡 構造把握問題です。第2段落の1文目を読みましょう。「claim」の意味は？",
                explanation: "【📑 段落の役割特定問題 (Paragraph Function)】\n段落の役割はその最初の1文で決まります！第2段落の最初に「The owner can claim it by visiting...（持ち主は〜を訪れることでそれを受け取ることができる）」とあります。つまり、遺失物の「受け取り方」を説明しています。よって「To explain how to retrieve the item（アイテムを回収する方法を説明するため）」が正解です！第1段落の役割が「To describe the lost item（紛失物を描写する）」です。"
            }
        ]
    },

    // --- Passage 14: 新入社員の歓迎 ---
    {
        id: "toeic_600_p7_014",
        type: "toeic_part7",
        passage: "Welcome to the Team!\n\nPlease join me in welcoming our new Marketing Director, Lisa Cho. Lisa comes to us with over ten years of experience in the advertising industry. She will be leading our social media campaigns starting next week. We will host a small welcome lunch for her in the break room this Friday at noon.",
        questions: [
            {
                q_id: "q1",
                question: "What is Lisa Cho's new role?",
                options: ["Advertising Executive", "Marketing Director", "Social Media Manager", "Human Resources Director"],
                correct: "Marketing Director",
                evidence_highlight: "new Marketing Director, Lisa Cho",
                hint: "💡 Lisa Choの名前の直前に役職が書かれています。",
                explanation: "【ピンポイント検索！】\n本文の「our new Marketing Director（新しいマーケティングディレクター）」からそのままMarketing Directorを拾い上げます！Advertising Executive（広告幹部）は経験業界からのひっかけ（advertising industry）、Social Media Manager（SNSマネージャー）は担当業務からのひっかけ（leading our social media campaigns）、Human Resources Director（人事部長）は記載がなく不可です。"
            },
            {
                q_id: "q2",
                question: "What is most likely true about Lisa Cho?",
                options: ["She used to work in the human resources department.", "She has worked in advertising for more than a decade.", "She will organize the welcome lunch on Friday.", "She started leading social media campaigns last month."],
                correct: "She has worked in advertising for more than a decade.",
                evidence_highlight: "over ten years of experience in the advertising industry",
                hint: "💡 推測問題（言い換え）です。「over ten years」を別の言葉で表現している選択肢はどれ？",
                explanation: "【🌺 暗黙の推測問題 (Inference)】\n本文の「over ten years（10年以上）」という表現が、正解選択肢では「more than a decade（10年(decade)以上(more than)）」に見事に言い換えられています！数字や年数の単位（10年＝a decade）をパラフレーズするパターンはTOEICで頻出します。歓迎ランチは「彼女のために開かれる（host... for her）」ため彼女が組織（organize）するわけではなく、SNSキャンペーンは「来週から（starting next week）」なので他の選択肢はすべて不可です。"
            }
        ]
    },

    // --- Passage 15: フライト日程表 ---
    {
        id: "toeic_600_p7_015",
        type: "toeic_part7",
        passage: "Passenger: David Miller\nFlight: JAL 705\nDate: March 12\n\nDeparture: Tokyo (NRT) 11:00 A.M.\nArrival: Los Angeles (LAX) 5:00 P.M. (Local Time)\n\nSeat: 14A (Window)\nBaggage: 2 checked bags included. Additional bags will incur a $50 fee per piece. Please ensure you arrive at the gate at least 45 minutes before departure.",
        questions: [
            {
                q_id: "q1",
                question: "Where is Mr. Miller flying to?",
                options: ["Tokyo", "Chicago", "Los Angeles", "New York"],
                correct: "Los Angeles",
                evidence_highlight: "Arrival: Los Angeles",
                hint: "💡 「〜へ（to）」飛ぶのだから、目的地（Arrival）を見ましょう。",
                explanation: "【ピンポイント検索！】\n目的地を探す問題です。Arrival（到着地）に「Los Angeles」とあるため、Los Angelesが正解です！Tokyo（東京）はDeparture（出発地）なのでひっかけ、Chicago（シカゴ）やNew York（ニューヨーク）は本文に一切記載がないダミーの選択肢です。"
            },
            {
                q_id: "q2",
                question: "How much would Mr. Miller pay if he brings 3 checked bags?",
                options: ["$0", "$50", "$100", "$150"],
                correct: "$50",
                evidence_highlight: "2 checked bags included. Additional bags will incur a $50 fee per piece.",
                hint: "💡 2個までは無料（included）です。3つ持っていく場合、追加（additional）は1個です。",
                explanation: "【情報照合と計算！】\n「2 checked bags included（預け荷物2個までは込み＝無料）」「Additional bags will incur a $50 fee（追加の荷物は50ドルの料金がかかる）」とあります。3個（3 checked bags）預ける場合、2個は無料、1個分だけが追加扱いになるため、払う料金は「$50」が正解です！$0は2個以下の場合、$100は追加が2個（合計4個）の場合、$150は追加が3個（合計5個）の場合の金額なので不可です。"
            }
        ]
    },

    // --- Passage 16: クリーニング店の案内 ---
    {
        id: "toeic_600_p7_016",
        type: "toeic_part7",
        passage: "Sparkle Dry Cleaners\n\nDo you have important meetings but no time to do laundry? Let us handle it! Drop off your suits or dresses by 9:00 A.M., and we will have them clean and pressed by 5:00 P.M. the exact same day. First-time customers receive a 20% discount on their first order. We are conveniently located next to the Central Subway Station.",
        questions: [
            {
                q_id: "q1",
                question: "What service does the business provide?",
                options: ["Subway transportation", "House cleaning", "Clothing repair", "Dry cleaning"],
                correct: "Dry cleaning",
                evidence_highlight: "Sparkle Dry Cleaners... Drop off your suits or dresses",
                hint: "💡 店名と「スーツやドレスを綺麗にする」から業種を推測しましょう。",
                explanation: "【言い換え（パラフレーズ）に注意！】\n本文の「Sparkle Dry Cleaners（店名）」や「have them clean and pressed（綺麗にしてアイロンがけする）」から、提供しているサービスが「Dry cleaning（ドライクリーニング）」であることがわかります！Subway transportation（地下鉄の輸送）は立地の説明（Subway Station）からのひっかけ、House cleaning（ハウスクリーニング）と Clothing repair（服の修繕）は業種が異なるため不可です。"
            },
            {
                q_id: "q2",
                question: "What is NOT true about Sparkle Dry Cleaners?",
                options: ["They offer same-day service.", "They clean suits and dresses.", "They are located near a subway station.", "They offer free delivery."],
                correct: "They offer free delivery.",
                evidence_highlight: "Drop off your suits... same day... located next to the Central Subway Station",
                hint: "💡 NOT問題です。本文に書かれている3つの事実を素早く消去しましょう。",
                explanation: "【🚀 NOT / TRUE 検索スキルの特訓】\n書かれていないものを探すNOT問題です。本文に「same day（当日仕上げ）」「suits or dresses（スーツやドレス）」「next to the Central Subway Station（地下鉄駅の隣）」と書かれています。これら3つはTRUEなので消去します。残った「They offer free delivery（無料配達を提供する）」は本文に一切記載がないため、これが正解（NOT）となります！"
            }
        ]
    },

    // =================================================================
    // 【フェーズ2】極小マルチパッセージ（ダブルパッセージ） P17〜P20
    // 目的：複数の文書を照合（クロスリファレンス）するアレルギーを取り除く
    // =================================================================

    // --- Passage 17: サポートデスクへの問い合わせ（ダブル） ---
    {
        id: "toeic_600_p7_017",
        type: "toeic_part7",
        passage: "【Email 1】\nTo: Support Desk\nFrom: Mark Davis\nI received my order (#5552) today, but the blue shirt is missing. Please assist.\n\n=================================\n\n【Email 2】\nTo: Mark Davis\nFrom: Support Desk\nWe apologize for the error with order #5552. We have shipped the missing item today via express mail.",
        questions: [
            {
                q_id: "q1",
                question: "Why did Mr. Davis write the first email?",
                options: ["To cancel an order", "To report a missing item", "To change an address", "To ask for a discount"],
                correct: "To report a missing item",
                evidence_highlight: "the blue shirt is missing",
                hint: "💡 Email 1 を読んでください。商品に何が起きていますか？",
                explanation: "【まずは1文書目のみ確認】\n1つ目のメールに「the blue shirt is missing（青いシャツが入っていない）」とあります。これが正解の「To report a missing item（不足品を報告する）」にパラフレーズされています！cancel an order（注文のキャンセル）、change an address（住所の変更）、ask for a discount（割引の要求）はいずれもこの連絡の主目的ではありません。"
            },
            {
                q_id: "q2",
                question: "What will Mr. Davis likely receive soon?",
                options: ["A refund check", "A new catalog", "A blue shirt", "A tracking number"],
                correct: "A blue shirt",
                evidence_highlight: "the missing item",
                hint: "💡 Email 2で「missing itemを発送した」とありますが、それは具体的に何でしょうか？Email 1を確認！",
                explanation: "【🌺 複数文書のクロス照合！】\n2つ目の文書でサポートデスクが「the missing item（不足品）を今日発送した」と伝えています。では不足品とは何か？1つ目の文書を確認すると、「the blue shirt is missing（青いシャツが入っていない）」とあります。2つの情報をつなぎ合わせることで、「A blue shirt（青いシャツ）」を受け取ることがわかります！A refund check（返金小切手）、A new catalog（新しいカタログ）、A tracking number（追跡番号）は発送されたものとして記載がないため不可です。ダブルパッセージ特有のクロス照合問題です！"
            }
        ]
    },

    // --- Passage 18: イベントの欠席連絡（ダブル） ---
    {
        id: "toeic_600_p7_018",
        type: "toeic_part7",
        passage: "【Schedule】\nMarketing Seminar 2024\n9:00 A.M. - Opening Remarks\n10:00 A.M. - Digital Ads (Speaker: Paul Vance)\n11:00 A.M. - SEO Strategies (Speaker: Jane Cole)\n\n=================================\n\n【Email】\nTo: Event Organizers\nFrom: Jane Cole\nI am stuck in bed with a terrible fever and will not be able to attend tomorrow's seminar. I am so sorry.",
        questions: [
            {
                q_id: "q1",
                question: "Who is Paul Vance?",
                options: ["An event organizer", "A marketing seminar speaker", "A software engineer", "A doctor"],
                correct: "A marketing seminar speaker",
                evidence_highlight: "Marketing Seminar 2024 ... Speaker: Paul Vance",
                hint: "💡 Schedule の中で Paul Vance の役職（肩書き）を探しましょう。",
                explanation: "【まずは1文書目のみ確認】\n1つ目の文書のスケジュール（Marketing Seminar 2024）を見ると、10:00 A.M. の横に「Speaker: Paul Vance」と記載されています。よって正解は「A marketing seminar speaker（マーケティングセミナーの講演者）」です！An event organizer（イベント主催者）は宛先（To: Event Organizers）からのひっかけ、A software engineer（ソフトウェアエンジニア）や A doctor（医師）は一切記載がないため不可です。"
            },
            {
                q_id: "q2",
                question: "Which topic will likely be canceled tomorrow?",
                options: ["Digital Ads", "Opening Remarks", "SEO Strategies", "Social Media"],
                correct: "SEO Strategies",
                evidence_highlight: "SEO Strategies (Speaker: Jane Cole) ... stuck in bed with a terrible fever",
                hint: "💡 Emailで欠席（not attend）を伝えているのは誰ですか？その人が担当するトピックは何ですか？",
                explanation: "【🌺 複数文書のクロス照合！】\n2つ目のメールで「Jane Cole」が熱を出して欠席（not attend）すると連絡しています。1つ目のスケジュールに戻って Jane Cole を探すと、彼女の担当は11:00 A.M.からの「SEO Strategies」です。よって、このセッションがキャンセルされると推測できます！Digital Ads は Paul Vance が担当するためキャンセルされず、Opening Remarks（開会の辞）もキャンセル理由はなく、Social Media はそもそもスケジュールにないダミーの選択肢です。"
            }
        ]
    },

    // --- Passage 19: 求人と応募メール（ダブル） ---
    {
        id: "toeic_600_p7_019",
        type: "toeic_part7",
        passage: "【Advertisement】\nBakers Wanted! \nSunny Bakery needs morning bakers. Shifts start at 4:00 A.M. You must have a food safety certificate. Send resumes to jobs@sunnybakery.com.\n\n=================================\n\n【Email】\nTo: jobs@sunnybakery.com\nFrom: Tom Hanks\nI am attaching my resume. I passed the food safety exam last week. I am an early riser and would love to join your team.",
        questions: [
            {
                q_id: "q1",
                question: "What is required for the job at Sunny Bakery?",
                options: ["A college degree", "A food safety certificate", "Night shift availability", "Five years of experience"],
                correct: "A food safety certificate",
                evidence_highlight: "must have a food safety certificate",
                hint: "💡 Advertisement の情報の「must have（絶対持たなければならない＝必須）」を読みましょう。",
                explanation: "【まずは1文書目のみ確認】\n1つ目の広告の「You must have a food safety certificate（食品衛生管理の資格が必須）」という記載と一致するため、A food safety certificateが正解です！A college degree（大卒の学位）や Five years of experience（5年間の経験）は要求されておらず不可、Night shift availability（夜勤の可否）は朝4時スタートの「morning bakers」の募集であるため不可です。"
            },
            {
                q_id: "q2",
                question: "Why does Tom Hanks mention he is an \"early riser\"?",
                options: ["Because he likes eating breakfast", "Because he wants to finish work early", "Because the shift begins at 4:00 A.M.", "Because he exercises in the morning"],
                correct: "Because the shift begins at 4:00 A.M.",
                evidence_highlight: "Shifts start at 4:00 A.M. ... I am an early riser",
                hint: "💡 Tomが「early riser（早起きな人）」だとアピールしているのは、Advertisement のどの条件に合うからでしょうか？",
                explanation: "【🌺 複数文書のクロス照合！】\n2文書目でTomがわざわざ「I am an early riser（私は早起きです）」とアピールしている理由は、1つ目の広告にあった「Shifts start at 4:00 A.M.（朝4時スタート）」というシフト条件に自分が合致していることを伝えるためです！likes eating breakfast（朝食を食べるのが好き）、wants to finish work early（仕事を早く終えたい）、exercises in the morning（朝に運動する）はいずれも早起きの理由として本文に記載がないため不可です。"
            }
        ]
    },

    // --- Passage 20: ホテルの予約確認（ダブル） ---
    {
        id: "toeic_600_p7_020",
        type: "toeic_part7",
        passage: "【Confirmation】\nOcean View Inn\nGuest: Mr. Lewis\nCheck-in: June 5\nCheck-out: June 7\nRoom: Standard Double\nPrice: $200 (Total for 2 nights)\n\n=================================\n\n【Email】\nTo: Ocean View Inn\nFrom: Mr. Lewis\nMy flight was changed, so I need to leave one day earlier than planned. Is it possible to update my reservation?",
        questions: [
            {
                q_id: "q1",
                question: "How much does the hotel charge per night?",
                options: ["$50", "$100", "$200", "$400"],
                correct: "$100",
                evidence_highlight: "Price: $200 (Total for 2 nights)",
                hint: "💡 2泊（2 nights）の合計が$200です。では「1泊（per night）」はいくら？",
                explanation: "【計算問題に注意！】\n1文書目の予約確認書（Confirmation）に「Price: $200 (Total for 2 nights)」とあるため、2泊で200ドルです。問題は「1泊あたり（per night）いくらか」を問うているため、200÷2＝「$100」が正解です！$200は2泊の合計額なのでひっかけ、$50や$400は計算が合わないダミーの数字です。軽い計算をさせるひっかけ問題は要注意です！"
            },
            {
                q_id: "q2",
                question: "When will Mr. Lewis most likely check out?",
                options: ["June 4", "June 5", "June 6", "June 7"],
                correct: "June 6",
                evidence_highlight: "Check-out: June 7 ... leave one day earlier",
                hint: "💡 予約上のCheck-outの日付と、メールの「1日早く（one day earlier）」を組み合わせましょう。",
                explanation: "【🌺 複数文書のクロス照合！】\n1つ目の文書の予約通りならチェックアウト日は「June 7」です。しかし、2つ目のメールで「I need to leave one day earlier than planned（予定より1日早く出発する必要がある）」と言っているため、7日から1日引いた「June 6」が正解です！June 5はチェックイン日、June 7は予定変更前のチェックアウト日のため不可です。2つの情報を掛け合わせる典型的なパターンです！"
            }
        ]
    }
];
