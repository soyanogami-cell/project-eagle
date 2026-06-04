// src/data/questions_n3_listening.js
// JLPT N3 Listening / Immediate Response (Lv 8): 聴解・即時応答
// [
    {
        "id": "n3_listen_001",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "〜てあげる / 〜てもらう",
        "scenarioCategory": "office_help",
        "audioKey": "voice_n3_listen_001",
        "japanese": "（音声）「その荷物、すごく重そうだね。落とすと危ないから、ちょっと手伝おうか？」\n\n【正しい返事を選んでください】",
        "english": "(Audio) 'That baggage looks really heavy. It's dangerous if you drop it, so shall I help you a little?'\n\n[Choose the correct response]",
        "options": [
            "ありがとう、助かるよ。",
            "うん、手伝ってあげるよ。",
            "いや、手伝ってもいいよ。",
            "ありがとう、手伝わせてもらうよ。"
        ],
        "correct": "ありがとう、助かるよ。",
        "distractors": {
            "うん、手伝ってあげるよ。": {
                "nuanceExplanation": "❌ The other person says 'Shall I help you?' (offering help). If you reply with 'tetsudatte ageru' (I'll help YOU), the direction of the action is completely reversed, causing conversation breakdown.",
                "followUpQuestion": {
                    "id": "n3_listen_001_followup_ageru",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_001_followup_ageru",
                    "japanese": "（音声）「手が離せなくて困っているんだ。そこの引き出しを開けて（　　　）？」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'My hands are full and I'm in trouble. Could you open that drawer over there for me?'\n\n[Choose the correct phrase]",
                    "options": [
                        "くれない",
                        "あげない",
                        "もらおう",
                        "あげようか"
                    ],
                    "correct": "くれない",
                    "distractors": {
                        "あげない": {
                            "nuanceExplanation": "❌ Since you are asking the other person to do something for you, you must use 'kurenai' (won't you do for me), not 'agenai' (won't I do for you)."
                        }
                    }
                }
            },
            "いや、手伝ってもいいよ。": {
                "nuanceExplanation": "❌ You are the one carrying the heavy bag and receiving the offer. Saying 'tetsudatte mo ii yo' (I don't mind helping you) sounds arrogant and breaks the physical context."
            },
            "ありがとう、手伝わせてもらうよ。": {
                "nuanceExplanation": "❌ 'Tetsudawasete morau' means 'You will allow me to help you'. It is completely illogical when the other person is offering to help you."
            }
        },
        "explanation": {
            "en": "The correct option is 'ありがとう、助かるよ。'. Spoken prompt: (Audio) 'That baggage looks really heavy. It's dangerous if you drop it, so shall I help you a little?' Option 'うん、手伝ってあげるよ。' is incorrect because The other person says 'Shall I help you?' (offering help). If you reply with 'tetsudatte ageru' (I'll help YOU), the direction of the action is completely reversed, causing conversation breakdown. Option 'いや、手伝ってもいいよ。' is incorrect because You are the one carrying the heavy bag and receiving the offer. Saying 'tetsudatte mo ii yo' (I don't mind helping you) sounds arrogant and breaks the physical context. Option 'ありがとう、手伝わせてもらうよ。' is incorrect because 'Tetsudawasete morau' means 'You will allow me to help you'. It is completely illogical when the other person is offering to help you.",
            "ja": "正しい選択肢は「ありがとう、助かるよ。」です。音声プロンプト: (音声) 「その荷物はとても重そうです。落とすと危ないから、ちょっと手伝ってあげましょうか？』オプション「うん、協力してあげよ。」は間違っています。相手が「手伝いましょうか？」と言っているからです。 （助けを申し出る）。 「助けてあげる」と返すと方向性が真逆になり、会話が破綻してしまいます。選択肢「いや、行ってもいいよ。」は間違っています。なぜなら、あなたは重い荷物を持っていてオファーを受け取っているからです。 「助けてもいいよ」と言うと傲慢に聞こえ、物理的な文脈を壊します。選択肢「ありがとう、手渡せてもらえるよ。」は「手伝わせてもらえますよ」という意味なので間違っています。相手があなたを助けようと申し出るのは全く非論理的です。"
        }
    },
    {
        "id": "n3_listen_002",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "許可要求への応答",
        "scenarioCategory": "office_leave",
        "audioKey": "voice_n3_listen_002",
        "japanese": "（音声）「課長、少し熱っぽくて気分が悪いので、今日は早く帰らせていただきたいんですが…」\n\n【正しい返事を選んでください】",
        "english": "(Audio) 'Manager, I feel a bit feverish and unwell, so I would like to be allowed to go home early today...'\n\n[Choose the correct response]",
        "options": [
            "わかった。お大事に。",
            "いいえ、早く帰ってください。",
            "ええ、帰らせてあげません。",
            "はい、帰っていただきます。"
        ],
        "correct": "わかった。お大事に。",
        "distractors": {
            "いいえ、早く帰ってください。": {
                "nuanceExplanation": "❌ The subordinate is asking 'May I go home?' To this, replying with 'No (rejection)' and immediately following it with 'Please go home (my order/request)' causes a complete logical contradiction. If you refuse, you don't order them to leave.",
                "followUpQuestion": {
                    "id": "n3_listen_002_followup_kaeru",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_002_followup_kaeru",
                    "japanese": "（音声）「申し訳ありませんが、本日は閉店時間を過ぎましたので、もう（　　　）。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'I am sorry, but it is past closing time today, so...'\n\n[Choose the correct phrase]",
                    "options": [
                        "お帰りください",
                        "帰らせていただきます",
                        "帰っていただけませんか",
                        "帰ってもらいますか"
                    ],
                    "correct": "お帰りください",
                    "distractors": {
                        "帰らせていただきます": {
                            "nuanceExplanation": "❌ You are the shop clerk asking the customer to leave. 'Kaerasete itadakimasu' means 'I (the clerk) will leave', which reverses the subjects."
                        }
                    }
                }
            },
            "ええ、帰らせてあげません。": {
                "nuanceExplanation": "❌ Structurally, using 'ageru/agenai' (giving favors) upwards to a boss or in strict business contexts sounds like a childish fight. Furthermore, saying 'Yes (Eh)' and 'I won't let you' is contradictory."
            },
            "はい、帰っていただきます。": {
                "nuanceExplanation": "❌ 'Kaette itadakimasu' implies 'I will forcefully have you go home' as the manager's proactive demand, which misaligns with granting the subordinate's initial request."
            }
        },
        "explanation": {
            "en": "The correct option is 'わかった。お大事に。'. Spoken prompt: (Audio) 'Manager, I feel a bit feverish and unwell, so I would like to be allowed to go home early today...' Option 'いいえ、早く帰ってください。' is incorrect because The subordinate is asking 'May I go home?' To this, replying with 'No (rejection)' and immediately following it with 'Please go home (my order/request)' causes a complete logical contradiction. If you refuse, you don't order them to leave. Option 'ええ、帰らせてあげません。' is incorrect because Structurally, using 'ageru/agenai' (giving favors) upwards to a boss or in strict business contexts sounds like a childish fight. Furthermore, saying 'Yes (Eh)' and 'I won't let you' is contradictory. Option 'はい、帰っていただきます。' is incorrect because 'Kaette itadakimasu' implies 'I will forcefully have you go home' as the manager's proactive demand, which misaligns with granting the subordinate's initial request.",
            "ja": "正しい選択肢は「了解しました。お大事に。」です。音声プロンプト: (音声) 「マネージャー、少し熱があり、体調が悪いので、今日は早く家に帰らせていただきたいのですが...」 選択肢「いいえ、早く帰ってください。」は正しくありません。部下が「家に帰ってもいいですか?」と尋ねているためです。これに対して、「いいえ（拒否）」と返答し、その直後に「お帰りください（私の命令・要求）」と返すのは、完全な論理矛盾を引き起こします。拒否しても、立ち退きを命令することはできません。オプション「ええ、またらせてあげません。」は構造上、上司に対して上向きに、または厳密なビジネスの文脈で「あげる/あげない」（好意を与える）を使用するのは子供じみた喧嘩のように聞こえるため、間違っています。さらに言えば、「はい（えー）」と「させません」というのは矛盾しています。選択肢「はい、帰っていただきます。」は誤りです。「帰っていただきます」は上司の積極的な要求として「強制的に帰ってもらいます」を暗示しており、部下の最初の要求を受け入れることと矛盾しています。"
        }
    },
    {
        "id": "n3_listen_003",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "貸す / 借りる",
        "scenarioCategory": "school_borrow",
        "audioKey": "voice_n3_listen_003",
        "japanese": "（音声）「あ、ごめん！今日、消しゴム忘れちゃったから、ちょっと貸してくれない？」\n\n【正しい返事を選んでください】",
        "english": "(Audio) 'Ah, sorry! I forgot my eraser today, so could you lend me yours for a bit?'\n\n[Choose the correct response]",
        "options": [
            "いいよ、はい、これ。",
            "いいよ、借りてあげるよ。",
            "わかった、貸してもらおう。",
            "うん、借りてくれるよ。"
        ],
        "correct": "いいよ、はい、これ。",
        "distractors": {
            "いいよ、借りてあげるよ。": {
                "nuanceExplanation": "❌ You are the one who has the eraser. The phrase 'karite ageru' means 'I will do you a favor and borrow it from you', which completely breaks the logic since they are the one asking to borrow it.",
                "followUpQuestion": {
                    "id": "n3_listen_003_followup_kariru",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_003_followup_kariru",
                    "japanese": "（音声）「ごめん、ボールペンを忘れたから、書類を書くために一本（　　　）？」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'Sorry, I forgot my ballpoint pen, so could you ~ one for me to write the document?'\n\n[Choose the correct phrase]",
                    "options": [
                        "貸してくれない",
                        "借りてくれない",
                        "貸してあげない",
                        "借りてあげない"
                    ],
                    "correct": "貸してくれない",
                    "distractors": {
                        "借りてくれない": {
                            "nuanceExplanation": "❌ You are the one who wants the pen. Asking 'karite kurenai?' means 'Won't you borrow my pen?', which reverses the situation."
                        }
                    }
                }
            },
            "わかった、貸してもらおう。": {
                "nuanceExplanation": "❌ 'Kashite moraou' means 'I will have you lend it to me'. Since you are the owner of the eraser giving it to them, you can't have them lend it to you."
            },
            "うん、借りてくれるよ。": {
                "nuanceExplanation": "❌ Grammatically incorrect. It means 'Yes, you will borrow it for my sake', which sounds extremely unnatural in a simple request."
            }
        },
        "explanation": {
            "en": "The correct option is 'いいよ、はい、これ。'. Spoken prompt: (Audio) 'Ah, sorry! I forgot my eraser today, so could you lend me yours for a bit?' Option 'いいよ、借りてあげるよ。' is incorrect because You are the one who has the eraser. The phrase 'karite ageru' means 'I will do you a favor and borrow it from you', which completely breaks the logic since they are the one asking to borrow it. Option 'わかった、貸してもらおう。' is incorrect because 'Kashite moraou' means 'I will have you lend it to me'. Since you are the owner of the eraser giving it to them, you can't have them lend it to you. Option 'うん、借りてくれるよ。' is incorrect because Grammatically incorrect. It means 'Yes, you will borrow it for my sake', which sounds extremely unnatural in a simple request.",
            "ja": "正しい選択肢は「いいよ、はい、これ。」です。音声プロンプト: (音声) 「ああ、ごめんなさい!」今日消しゴムを忘れてしまったので、少し貸してもらえませんか？』選択肢「いいよ、借りてあげるよ。」は間違っています。消しゴムを持っているのはあなたです。 「借りてあげる」という言葉は「お願いして貸してあげる」という意味ですが、借りてもらうのは相手側なので論理が完全に破綻しています。選択肢「わかった、貸してもらおう。」は「貸してください」という意味なので誤りです。与えた消しゴムの所有者はあなたなので、貸してもらうことはできません。オプション「うん、借りてくれるよ。」は文法的に間違っているため間違っています。これは「はい、私のために貸してください」という意味ですが、単純なお願いとしては非常に不自然に聞こえます。"
        }
    },
    {
        "id": "n3_listen_004",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "過去完了と未来",
        "scenarioCategory": "office_confirm",
        "audioKey": "voice_n3_listen_004",
        "japanese": "（音声）「山田さん、昨日頼んでおいたA社の見積もり、もう作ってくれた？」\n\n【正しい返事を選んでください】",
        "english": "(Audio) 'Mr. Yamada, have you already made the quotation for Company A that I asked for yesterday?'\n\n[Choose the correct response]",
        "options": [
            "はい、先ほどメールでお送りしました。",
            "はい、明日の朝までに作ります。",
            "いいえ、昨日作っておきました。",
            "ええ、これから作ってもらいました。"
        ],
        "correct": "はい、先ほどメールでお送りしました。",
        "distractors": {
            "はい、明日の朝までに作ります。": {
                "nuanceExplanation": "❌ The question asks 'Have you ALREADY made it?' (mou tukutte kureta?). Replying 'Yes (Hai)' and then stating a FUTURE action (I will make it by tomorrow) causes a fatal logical breakdown.",
                "followUpQuestion": {
                    "id": "n3_listen_004_followup_jisei",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_004_followup_jisei",
                    "japanese": "（音声）「来週の会議で使うプレゼン資料は、これから私が（　　　）。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'As for the presentation materials for next week's meeting, I will ~ from now on.'\n\n[Choose the correct phrase]",
                    "options": [
                        "作っておきましょうか",
                        "作ってくれたでしょうか",
                        "作ってもらいました",
                        "作ってしまったでしょうか"
                    ],
                    "correct": "作っておきましょうか",
                    "distractors": {
                        "作ってくれたでしょうか": {
                            "nuanceExplanation": "❌ The speaker says 'I (watashi ga) will do it from now on (korekara)'. Therefore, asking 'Did you make it for me? (past tense, other person's action)' completely contradicts both the subject and the tense."
                        }
                    }
                }
            },
            "いいえ、昨日作っておきました。": {
                "nuanceExplanation": "❌ If you already made it yesterday, you must answer 'Yes (Hai)'. Replying with 'No (iie)' and saying you already did it is an absolute contradiction."
            },
            "ええ、これから作ってもらいました。": {
                "nuanceExplanation": "❌ Combining 'korekara' (from now on / future) with 'moraimashita' (received / past) is grammatically impossible."
            }
        },
        "explanation": {
            "en": "The correct option is 'はい、先ほどメールでお送りしました。'. Spoken prompt: (Audio) 'Mr. Yamada, have you already made the quotation for Company A that I asked for yesterday?' Option 'はい、明日の朝までに作ります。' is incorrect because The question asks 'Have you ALREADY made it?' (mou tukutte kureta?). Replying 'Yes (Hai)' and then stating a FUTURE action (I will make it by tomorrow) causes a fatal logical breakdown. Option 'いいえ、昨日作っておきました。' is incorrect because If you already made it yesterday, you must answer 'Yes (Hai)'. Replying with 'No (iie)' and saying you already did it is an absolute contradiction. Option 'ええ、これから作ってもらいました。' is incorrect because Combining 'korekara' (from now on / future) with 'moraimashita' (received / past) is grammatically impossible.",
            "ja": "正しいオプションは「はい、それでメールで送信しました。」です。音声プロンプト: (音声) 「ミスター。山田さん、昨日頼んだA社の見積書はもう作りましたか？選択肢「はい、明日の朝まで作ります。」は正しくありません。質問は「すでに作成しましたか?」と尋ねているためです。 （もうつくってくれた?）。 「はい（ハイ）」と答えてから、将来の行動（明日までに間に合います）を述べると、致命的な論理破綻が生じます。選択肢「いいえ、昨日作りました。」は間違っています。すでに昨日作った場合は、「はい」と答える必要があります。 「いいえ（いいえ）」と答えて、すでにやったと言うのは完全に矛盾です。選択肢「ええ、これから作ってもらいました。」は、「これから」（これから/未来）と「いらっしゃいました」（受け取った/過去）を組み合わせることが文法的に不可能であるため、正しくありません。"
        }
    },
    {
        "id": "n3_listen_005",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "推量と意志",
        "scenarioCategory": "weather_guess",
        "audioKey": "voice_n3_listen_005",
        "japanese": "（音声）「急に空が暗くなってきたね。これから雨が降るのかな？」\n\n【正しい返事を選んでください】",
        "english": "(Audio) 'The sky has suddenly gotten dark. I wonder if it's going to rain soon?'\n\n[Choose the correct response]",
        "options": [
            "たぶん、降るんじゃないかな。",
            "うん、絶対に降らせよう。",
            "ううん、昨日降ったそうだよ。",
            "はい、降るようにしてください。"
        ],
        "correct": "たぶん、降るんじゃないかな。",
        "distractors": {
            "うん、絶対に降らせよう。": {
                "nuanceExplanation": "❌ You cannot use verbs of direct intention ('降らせる' = 'I will make it rain') toward natural phenomena like the weather unless you are a god. It breaks Japanese logic.",
                "followUpQuestion": {
                    "id": "n3_listen_005_followup_suiryou",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_005_followup_suiryou",
                    "japanese": "（音声）「昨日買ったばかりのこのパソコン、なんだか動きがおかしいね。（　　　）のかな？」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'This computer I just bought yesterday is acting weird. I wonder if it's ~?'\n\n[Choose the correct phrase]",
                    "options": [
                        "壊れている",
                        "壊してあげよう",
                        "壊させよう",
                        "壊れてもらおう"
                    ],
                    "correct": "壊れている",
                    "distractors": {
                        "壊してあげよう": {
                            "nuanceExplanation": "❌ The question expresses a wonder/guess about a state (is it broken?). Replying with an intention to actively destroy it ('I will break it for you') is absurd."
                        }
                    }
                }
            },
            "ううん、昨日降ったそうだよ。": {
                "nuanceExplanation": "❌ The question asks about the FUTURE ('korekara... kana?'). Replying with a past hearsay ('I heard it rained yesterday') fails to answer the question."
            },
            "はい、降るようにしてください。": {
                "nuanceExplanation": "❌ You cannot command/request a human ('~te kudasai') to make the weather change like this."
            }
        },
        "explanation": {
            "en": "The correct option is 'たぶん、降るんじゃないかな。'. Spoken prompt: (Audio) 'The sky has suddenly gotten dark. I wonder if it's going to rain soon?' Option 'うん、絶対に降らせよう。' is incorrect because You cannot use verbs of direct intention ('降らせる' = 'I will make it rain') toward natural phenomena like the weather unless you are a god. It breaks Japanese logic. Option 'ううん、昨日降ったそうだよ。' is incorrect because The question asks about the FUTURE ('korekara... kana?'). Replying with a past hearsay ('I heard it rained yesterday') fails to answer the question. Option 'はい、降るようにしてください。' is incorrect because You cannot command/request a human ('~te kudasai') to make the weather change like this.",
            "ja": "正しい選択肢は「たぶん、落ちるんじゃない。」です。音声プロンプト: (音声) 「空が突然暗くなりました。もうすぐ雨が降らないかな？』オプション「うん、絶対に降らせよう。」は不正解です。神でない限り、天気などの自然現象に対して直接的な意図を表す動詞 (「降らせる」=「雨を降らせます」) を使用することはできません。それは日本の論理を破壊します。選択肢「ううん、昨日降ってきたそうだよ。」は、未来について尋ねているので間違っています (「これから... かな?」)。過去の伝聞（「昨日は雨が降ったと聞きました」）を返信しても、質問には答えられません。オプション「はい、降らせてください。」は間違っています。人間にこのように天気を変えるように命令/要求することはできません (「~てください」)。"
        }
    },
    {
        "id": "n3_listen_006",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "使役＋いただく",
        "scenarioCategory": "office_leave",
        "audioKey": "voice_n3_listen_006",
        "japanese": "（音声）「部長、申し訳ありません。明日、どうしても外せない用事がありまして、お休みを（　　　）？」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Department Manager, I am so sorry. I have an unavoidable errand tomorrow, so could I have the day off?'\n\n[Choose the correct phrase]",
        "options": [
            "休ませていただけますか",
            "休ませられますか",
            "お休みになりますか",
            "休ませてくださいますか"
        ],
        "correct": "休ませていただけますか",
        "distractors": {
            "休ませられますか": {
                "nuanceExplanation": "❌ 'Yumasera-remasu-ka' is passive-causative, meaning 'Will I be forced to take a day off?'. Asking your boss if you will be forced to rest when you actually want to ask for permission is completely illogical.",
                "followUpQuestion": {
                    "id": "n3_listen_006_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_006_followup",
                    "japanese": "（音声）「すみません、ここの写真を（　　　）？」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'Excuse me, could you let me take a picture here?'\n\n[Choose the correct phrase]",
                    "options": [
                        "撮らせていただけませんか",
                        "撮らされませんか",
                        "お撮りになりますか",
                        "撮らせてさしあげますか"
                    ],
                    "correct": "撮らせていただけませんか",
                    "distractors": {
                        "撮らされませんか": {
                            "nuanceExplanation": "❌ Again, this is passive-causative ('Will I be forced to take a picture?'). To ask for permission to do something yourself, you must use causative + receive ('-sasete itadaku')."
                        }
                    }
                }
            },
            "お休みになりますか": {
                "nuanceExplanation": "❌ 'Oyasumininaru' is sonkeigo (honorific) used ONLY for the boss's action. But YOU are the one taking the day off. Using it for your own action is a fatal polite-language error."
            },
            "休ませてくださいますか": {
                "nuanceExplanation": "❌ While 'kudasaimasu-ka' is possible, it sounds slightly less polite and more demanding ('Will you give me a day off?') compared to '-sasete itadakemasuka' ('Could I receive the privilege of taking a day off?'), and the plain causative 'yasumasete' without 'kudasai' is not an option here."
            }
        },
        "explanation": {
            "en": "The correct option is '休ませていただけますか'. Spoken prompt: (Audio) 'Department Manager, I am so sorry. I have an unavoidable errand tomorrow, so could I have the day off?' Option '休ませられますか' is incorrect because 'Yumasera-remasu-ka' is passive-causative, meaning 'Will I be forced to take a day off?'. Asking your boss if you will be forced to rest when you actually want to ask for permission is completely illogical. Option 'お休みになりますか' is incorrect because 'Oyasumininaru' is sonkeigo (honorific) used ONLY for the boss's action. But YOU are the one taking the day off. Using it for your own action is a fatal polite-language error. Option '休ませてくださいますか' is incorrect because While 'kudasaimasu-ka' is possible, it sounds slightly less polite and more demanding ('Will you give me a day off?') compared to '-sasete itadakemasuka' ('Could I receive the privilege of taking a day off?'), and the plain causative 'yasumasete' without 'kudasai' is not an option here.",
            "ja": "正しいオプションは「休ませていただけますか」です。音声プロンプト: (音声) 「部門マネージャー、申し訳ありません。明日はやむを得ない用事があるのですが、お休みいただいてもよろしいでしょうか？』選択肢「休ませられますか」は、「休ませられますか」が受動使役であり、「強制的に休むことになりますか」を意味するため、誤りです。実際に許可を求めたいときに、上司に休むことになるかどうかを尋ねるのはまったく論理的ではありません。 「お休みになりますか」は上司の行動にのみ使用される尊敬語であるため、誤りです。でも、休みを取るのはあなたです。自分の行動にそれを使用することは、致命的な丁寧語の間違いです。オプション「お休みしていただけますか」は誤りです。「くださいますか」は可能ですが、「-させていただけますか」（「一日お休みをいただく特権をいただけますか？」）に比べて、やや丁寧さが低く、要求が厳しい（「一日お休みをいただけますか？」）ように聞こえます。また、「ください」のない単純な使役の「やすませて」はここではオプションではありません。"
        }
    },
    {
        "id": "n3_listen_007",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "謙譲語の誤用",
        "scenarioCategory": "store_customer",
        "audioKey": "voice_n3_listen_007",
        "japanese": "（音声）「（店員）ただいま席が満席でございます。あちらの椅子で少々（　　　）でしょうか。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) '(Clerk) Right now, all seats are occupied. Could you please wait a little on those chairs over there?'\n\n[Choose the correct phrase]",
        "options": [
            "お待ちいただけます",
            "待たせていただきます",
            "お待ちします",
            "待っていただけます"
        ],
        "correct": "お待ちいただけます",
        "distractors": {
            "待たせていただきます": {
                "nuanceExplanation": "❌ 'Matasete-itadakimasu' means 'I (the clerk) will receive the privilege of making you wait' or 'I will wait'. But the CUSTOMER is the one who will wait. Using humble language for the customer's action is totally wrong.",
                "followUpQuestion": {
                    "id": "n3_listen_007_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_007_followup",
                    "japanese": "（音声）「（客）すみません、この書類にサインをしたいんですが、ペンを（　　　）？」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) '(Customer) Excuse me, I want to sign this document. Could I borrow a pen?'\n\n[Choose the correct phrase]",
                    "options": [
                        "お借りしてもよろしいですか",
                        "お貸ししてもよろしいですか",
                        "借りさせられますか",
                        "お借りになりますか"
                    ],
                    "correct": "お借りしてもよろしいですか",
                    "distractors": {
                        "お貸ししてもよろしいですか": {
                            "nuanceExplanation": "❌ 'Okashi-suru' is humble for LENDING. The customer wants to BORROW ('okari-suru'). This reverses who has the pen."
                        }
                    }
                }
            },
            "お待ちします": {
                "nuanceExplanation": "❌ 'Omachi-shimasu' is humble ('I will wait for you'). Again, the customer is the one who must wait, so using humble language is completely reversed."
            },
            "待っていただけます": {
                "nuanceExplanation": "❌ 'Matte-itadakemasu' is okay grammatically, but in customer service, the honorific 'O-machi itadaku' is required. Skipping the 'O' sounds unprofessional."
            }
        },
        "explanation": {
            "en": "The correct option is 'お待ちいただけます'. Spoken prompt: (Audio) '(Clerk) Right now, all seats are occupied. Could you please wait a little on those chairs over there?' Option '待たせていただきます' is incorrect because 'Matasete-itadakimasu' means 'I (the clerk) will receive the privilege of making you wait' or 'I will wait'. But the CUSTOMER is the one who will wait. Using humble language for the customer's action is totally wrong. Option 'お待ちします' is incorrect because 'Omachi-shimasu' is humble ('I will wait for you'). Again, the customer is the one who must wait, so using humble language is completely reversed. Option '待っていただけます' is incorrect because 'Matte-itadakemasu' is okay grammatically, but in customer service, the honorific 'O-machi itadaku' is required. Skipping the 'O' sounds unprofessional.",
            "ja": "正しい選択肢は「いただけます」です。音声プロンプト: (音声) '(店員) 現在、すべての席が埋まっています。そこの椅子で少し待っていただけますか？』 「お待ちしていただきます」という選択肢は、「またせていただきます」は「私（事務員）があなたを待たせる特権を受け取ります」または「お待ちします」を意味するため、間違っています。しかし、待ってくれるのは顧客です。顧客の行動に対して謙譲語を使うのは完全に間違っています。 「おまちします」は謙譲語（「お待ちいたします」）なので、選択肢「します」は誤りです。繰り返しになりますが、待たされるのはお客様なので、謙譲語を使うのは完全に逆になります。 「待っていただけます」という選択肢は、文法的には「お待ちしていただけます」は問題ありませんが、顧客サービスでは敬語の「おまちいただきます」が必要であるため、誤りです。 「O」を省略すると、プロフェッショナルらしくないと思われます。"
        }
    },
    {
        "id": "n3_listen_008",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "条件表現（ば形）の制約",
        "scenarioCategory": "friends_conditional",
        "audioKey": "voice_n3_listen_008",
        "japanese": "（音声）「明日はハイキングだね！もし明日、天気が（　　　）。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Tomorrow is our hiking trip! If the weather is ~ tomorrow...'\n\n[Choose the correct phrase]",
        "options": [
            "良かったら、早く出発しよう",
            "良ければ、早く出発しよう",
            "良いなら、早く出発しよう",
            "良いと、早く出発しよう"
        ],
        "correct": "良かったら、早く出発しよう",
        "distractors": {
            "良ければ、早く出発しよう": {
                "nuanceExplanation": "❌ You cannot use volition/intention forms ('~shiyou', '~tai', '~kudasai') after a '-ba' conditional form (yokereba) when dealing with state/adjectives unless it is a habitual case. Using 'tara' is the only safe natural way here.",
                "followUpQuestion": {
                    "id": "n3_listen_008_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_008_followup",
                    "japanese": "（音声）「この仕事が（　　　）、一緒に飲みに行かない？」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'When/If this work finishes, won't you go drinking with me?'\n\n[Choose the correct phrase]",
                    "options": [
                        "終わったら",
                        "終われば",
                        "終わると",
                        "終わるなら"
                    ],
                    "correct": "終わったら",
                    "distractors": {
                        "終われば": {
                            "nuanceExplanation": "❌ Same rule. 'Owaba' cannot be followed by an invitation ('ikana-i?'). You must use the '-tara' form."
                        }
                    }
                }
            },
            "良いと、早く出発しよう": {
                "nuanceExplanation": "❌ The '〜と' conditional is ONLY used for inevitable outcomes, general facts, or habits (like 'If you press the button, it turns on'). You cannot follow it with intention ('shiyou')."
            },
            "良いなら、早く出発しよう": {
                "nuanceExplanation": "❌ '〜なら' is used to contextualize something the speaker just heard or assumed ('If it's the case that...'). 'Tara' is simply the correct temporal/conditional 'if/when'."
            }
        },
        "explanation": {
            "en": "The correct option is '良かったら、早く出発しよう'. Spoken prompt: (Audio) 'Tomorrow is our hiking trip! If the weather is ~ tomorrow...' Option '良ければ、早く出発しよう' is incorrect because You cannot use volition/intention forms ('~shiyou', '~tai', '~kudasai') after a '-ba' conditional form (yokereba) when dealing with state/adjectives unless it is a habitual case. Using 'tara' is the only safe natural way here. Option '良いと、早く出発しよう' is incorrect because The '〜と' conditional is ONLY used for inevitable outcomes, general facts, or habits (like 'If you press the button, it turns on'). You cannot follow it with intention ('shiyou'). Option '良いなら、早く出発しよう' is incorrect because '〜なら' is used to contextualize something the speaker just heard or assumed ('If it's the case that...'). 'Tara' is simply the correct temporal/conditional 'if/when'.",
            "ja": "正しい選択肢は「先生たら、早く出発しよう」です。音声プロンプト: (音声) 「明日はハイキング旅行です!」 If the天気が〜明日...' オプション「良ければ、早く出発しよう」は間違っています。習慣的なケースでない限り、状態/形容詞を扱うときに「-ば」条件付き形式 (よけば) の後に意志/意思形式 ('~しよう'、'~たい'、'~ください') を使用することはできません。ここでの安全で自然な方法は「tara」を使用することだけです。オプション「良いと、早く出発しよう」は間違っています。条件文「〜と」は避けられない結果、一般的な事実、または習慣 (「ボタンを押すと電源が入ります」など) に対してのみ使用されます。意図して従うことはできません（「しよう」）。オプション「良いなら、早く出発しよう」は正しくありません。「〜なら」は、話者が聞いたばかりの、または想定した内容を文脈化するために使用されます（「その場合は...」）。 「Tara」は単に正しい時間的/条件的な「if/when」です。"
        }
    },
    {
        "id": "n3_listen_009",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "〜てある / 〜ておく",
        "scenarioCategory": "office_prepare",
        "audioKey": "voice_n3_listen_009",
        "japanese": "（音声）「先輩、明日の会議で使う資料は、もう準備してありますか？」\n\n【正しい返事を選んでください】",
        "english": "(Audio) 'Senior, are the materials for tomorrow's meeting already prepared?'\n\n[Choose the correct response]",
        "options": [
            "はい、机の上に置いてあります。",
            "はい、机の上に置いておきます。",
            "いいえ、机の上に置いてあります。",
            "はい、机の上が置いてあります。"
        ],
        "correct": "はい、机の上に置いてあります。",
        "distractors": {
            "はい、机の上に置いておきます。": {
                "nuanceExplanation": "❌ The question asks 'are they ALREADY prepared?' (~te arimasuka / state of completion). Replying with '~te okimasu' means 'I WILL prepare/place them from now on'. This contradicts the 'Yes' (Hai).",
                "followUpQuestion": {
                    "id": "n3_listen_009_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_009_followup",
                    "japanese": "（音声）「窓が開いているね。寒いから、私が（　　　）よ。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'The window is open. It's cold, so I will ~ it.'\n\n[Choose the correct phrase]",
                    "options": [
                        "閉めておく",
                        "閉めてある",
                        "閉まってある",
                        "閉まっておく"
                    ],
                    "correct": "閉めておく",
                    "distractors": {
                        "閉めてある": {
                            "nuanceExplanation": "❌ 'Shimete aru' means the window is currenty in a closed state (done by someone). If it's already open and you are going to close it now, you must use an action verb, not a state verb."
                        }
                    }
                }
            },
            "いいえ、机の上に置いてあります。": {
                "nuanceExplanation": "❌ Saying 'No' and then stating that it IS placed on the desk is completely contradictory."
            },
            "はい、机の上が置いてあります。": {
                "nuanceExplanation": "❌ The particle is wrong. 'Tsukue no ue ga' makes the desk itself the object being placed, which is physically impossible."
            }
        },
        "explanation": {
            "en": "The correct option is 'はい、机の上に置いてあります。'. Spoken prompt: (Audio) 'Senior, are the materials for tomorrow's meeting already prepared?' Option 'はい、机の上に置いておきます。' is incorrect because The question asks 'are they ALREADY prepared?' (~te arimasuka / state of completion). Replying with '~te okimasu' means 'I WILL prepare/place them from now on'. This contradicts the 'Yes' (Hai). Option 'いいえ、机の上に置いてあります。' is incorrect because Saying 'No' and then stating that it IS placed on the desk is completely contradictory. Option 'はい、机の上が置いてあります。' is incorrect because The particle is wrong. 'Tsukue no ue ga' makes the desk itself the object being placed, which is physically impossible.",
            "ja": "正しいオプションは「はい、机の上に置きます。」です。音声プロンプト: (音声) 「先輩、明日の会議の資料はもう準備されましたか?」オプション「はい、机の上に覚悟しておきます。」は正しくありません。質問は「準備はすでにできていますか?」と尋ねているためです。 （～てありますか／完成の様子）。 「～ておきます」と返信すると、「今から準備します/置きます」という意味になります。これは「はい」（ハイ）と矛盾します。選択肢「いいえ、机の上に置きます。」は正しくありません。「いいえ」と言いながら机の上に置いていると言うのは完全に矛盾しています。オプション「はい、机の上が置きます。」は助詞が間違っているため間違っています。 「机の上が」では物理的に不可能な、机自体が置かれる対象となる。"
        }
    },
    {
        "id": "n3_listen_010",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "おかげで / せいで",
        "scenarioCategory": "daily_apology",
        "audioKey": "voice_n3_listen_010",
        "japanese": "（音声）「ごめん、遅刻しちゃって。途中で事故渋滞があった（　　　）遅れちゃったんだ。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Sorry, I'm late. There was a traffic jam from an accident on the way, so because of that I was delayed.'\n\n[Choose the correct phrase]",
        "options": [
            "せいで",
            "おかげで",
            "ために",
            "かわりに"
        ],
        "correct": "せいで",
        "distractors": {
            "おかげで": {
                "nuanceExplanation": "❌ 'Okage-de' means 'Thanks to ~' and is ONLY used for positive, beneficial results. Using it for being late due to an accident makes you sound sarcastically happy about the accident.",
                "followUpQuestion": {
                    "id": "n3_listen_010_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_010_followup",
                    "japanese": "（音声）「田中さんが助けてくれた（　　　）、無事にプロジェクトを成功させることができた。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'Thanks to Mr. Tanaka helping us, we were able to successfully complete the project.'\n\n[Choose the correct phrase]",
                    "options": [
                        "おかげで",
                        "せいで",
                        "くせに",
                        "かわりに"
                    ],
                    "correct": "おかげで",
                    "distractors": {
                        "せいで": {
                            "nuanceExplanation": "❌ Success is a positive result. Using 'sei-de' (because of his fault) here sounds incredibly ungrateful and rude."
                        }
                    }
                }
            },
            "ために": {
                "nuanceExplanation": "❌ While 'tame-ni' can mean 'because of', in conversational Japanese, when expressing blame or a negative outcome like being late, 'sei-de' is the most natural and grammatically expected choice."
            },
            "かわりに": {
                "nuanceExplanation": "❌ 'Kawari-ni' means 'Instead of' or 'in exchange'. It has no logical place in explaining the reason for being late."
            }
        },
        "explanation": {
            "en": "The correct option is 'せいで'. Spoken prompt: (Audio) 'Sorry, I'm late. There was a traffic jam from an accident on the way, so because of that I was delayed.' Option 'おかげで' is incorrect because 'Okage-de' means 'Thanks to ~' and is ONLY used for positive, beneficial results. Using it for being late due to an accident makes you sound sarcastically happy about the accident. Option 'ために' is incorrect because While 'tame-ni' can mean 'because of', in conversational Japanese, when expressing blame or a negative outcome like being late, 'sei-de' is the most natural and grammatically expected choice. Option 'かわりに' is incorrect because 'Kawari-ni' means 'Instead of' or 'in exchange'. It has no logical place in explaining the reason for being late.",
            "ja": "正しいオプションは「せいで」です。音声プロンプト: (音声) 「申し訳ありませんが、遅れました。」途中事故による渋滞があり、そのせいで遅れてしまいました。」オプション「おかげで」は正しくありません。「おかげで」は「〜のおかげで」を意味し、肯定的で有益な結果に対してのみ使用されます。事故で遅刻したときに使うと、その事故を皮肉っぽく喜んでいるように聞こえます。オプション「ために」は正しくありません。「ために」は「～のため」という意味ですが、日本語の会話では、責任や遅刻などの否定的な結果を表現する場合、「せいで」が最も自然で文法的に期待される選択肢です。 「代わりに」は「代わりに」または「代わりに」を意味するため、選択肢「代わりに」は誤りです。遅刻の理由を説明するのに論理的な意味はありません。"
        }
    },
    {
        "id": "n3_listen_011",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "〜てもらう vs 〜てくれる",
        "scenarioCategory": "store_help",
        "audioKey": "voice_n3_listen_011",
        "japanese": "（音声）「（客）すみません、この棚の一番上の商品を取って（　　　）か？」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) '(Customer) Excuse me, could you ~ get the product on the very top of this shelf for me?'\n\n[Choose the correct phrase]",
        "options": [
            "もらえません",
            "くれません",
            "あげません",
            "もらいません"
        ],
        "correct": "もらえません",
        "distractors": {
            "くれません": {
                "nuanceExplanation": "❌ While 'Kure-masen-ka' is grammatically possible, 'Morae-masen-ka' is generally softer and more polite since it asks 'Can I receive the favor?' rather than 'Won't you give me the favor?'. But more importantly, the trap here is often confusing 'kureru' with 'morau'.",
                "followUpQuestion": {
                    "id": "n3_listen_011_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_011_followup",
                    "japanese": "（音声）「（客）あ、ありがとうございます。わざわざ取って（　　　）、助かりました。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) '(Customer) Ah, thank you. You specifically got it for me, so it was a big help.'\n\n[Choose the correct phrase]",
                    "options": [
                        "くれて",
                        "もらって",
                        "あげて",
                        "いただいて"
                    ],
                    "correct": "くれて",
                    "distractors": {
                        "もらって": {
                            "nuanceExplanation": "❌ The clerk is the subject giving the action. 'Totte kurete' (You gave me the action of getting it). If you use 'morau/itadaku', you must add 'watashi-ga' and use passive-like phrasing."
                        }
                    }
                }
            },
            "あげません": {
                "nuanceExplanation": "❌ 'Agemasen-ka' means 'Won't you give it/do it to someone else (or won't I do it for you)?' It reverses the vector of the action completely."
            },
            "もらいません": {
                "nuanceExplanation": "❌ 'Moraimasen-ka' means 'Won't you receive?'. You are asking them to DO something, not receive something."
            }
        },
        "explanation": {
            "en": "The correct option is 'もらえません'. Spoken prompt: (Audio) '(Customer) Excuse me, could you ~ get the product on the very top of this shelf for me?' Option 'くれません' is incorrect because While 'Kure-masen-ka' is grammatically possible, 'Morae-masen-ka' is generally softer and more polite since it asks 'Can I receive the favor?' rather than 'Won't you give me the favor?'. But more importantly, the trap here is often confusing 'kureru' with 'morau'. Option 'あげません' is incorrect because 'Agemasen-ka' means 'Won't you give it/do it to someone else (or won't I do it for you)?' It reverses the vector of the action completely. Option 'もらいません' is incorrect because 'Moraimasen-ka' means 'Won't you receive?'. You are asking them to DO something, not receive something.",
            "ja": "正しいオプションは「受け取らない」です。音声プロンプト: (音声) 「(顧客) すみませんが、この棚の一番上にある製品を入手してもらえますか?」オプション「くれません」は正しくありません。「くれませんか」は文法的に可能ですが、「もらえませんか」は「好意を受け取ってもいいですか？」と尋ねているため、一般的により柔らかく丁寧です。 「私に好意を寄せてくれませんか？」ではなく。しかし、もっと重要なのは、ここでの罠は「クレル」と「モラウ」を混同することが多いということです。 「あげませんか」は「他の人にあげませんか（または私があなたのためにしませんか）」という意味なので、オプション「あげません」は間違っています。行動のベクトルを完全に逆転させます。 「もらえませんか」は「もらえませんか」という意味なので、選択肢「もらいません」は誤りです。あなたは彼らに何かをするよう求めているのであって、何かを受け取るのではありません。"
        }
    },
    {
        "id": "n3_listen_012",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "はずだ / わけがない",
        "scenarioCategory": "office_guess",
        "audioKey": "voice_n3_listen_012",
        "japanese": "（音声）「山田さんは10年間もアメリカに住んでいたんだから、英語がペラペラな（　　　）よ。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Since Mr. Yamada lived in America for 10 whole years, he must be fluent in English.'\n\n[Choose the correct phrase]",
        "options": [
            "はずだ",
            "わけがない",
            "かもしれない",
            "にすぎない"
        ],
        "correct": "はずだ",
        "distractors": {
            "わけがない": {
                "nuanceExplanation": "❌ 'Wake-ga-nai' means 'There is NO WAY'. If he lived in America for 10 years, saying 'There is no way he speaks fluent English' completely defies standard logic.",
                "followUpQuestion": {
                    "id": "n3_listen_012_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_012_followup",
                    "japanese": "（音声）「あの真面目な田中さんが、テストでカンニングなんてする（　　　）よ！」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'There's no way that serious Mr. Tanaka would do something like cheat on a test!'\n\n[Choose the correct phrase]",
                    "options": [
                        "わけがない",
                        "はずだ",
                        "にきまっている",
                        "かもしれない"
                    ],
                    "correct": "わけがない",
                    "distractors": {
                        "はずだ": {
                            "nuanceExplanation": "❌ 'Hazu-da' means 'He must have cheated'. Since he is described as 'majime' (serious/honest), this breaks the logical assumption."
                        }
                    }
                }
            },
            "かもしれない": {
                "nuanceExplanation": "❌ 'Kamo-shirenai' means 'maybe'. After stating such a strong reason ('lived there for 10 years'), saying 'maybe' makes the statement incredibly weakly reasoned."
            },
            "にすぎない": {
                "nuanceExplanation": "❌ 'Ni-suginai' means 'nothing more than / merely'. Grammatically and logically it makes no sense here."
            }
        },
        "explanation": {
            "en": "The correct option is 'はずだ'. Spoken prompt: (Audio) 'Since Mr. Yamada lived in America for 10 whole years, he must be fluent in English.' Option 'わけがない' is incorrect because 'Wake-ga-nai' means 'There is NO WAY'. If he lived in America for 10 years, saying 'There is no way he speaks fluent English' completely defies standard logic. Option 'かもしれない' is incorrect because 'Kamo-shirenai' means 'maybe'. After stating such a strong reason ('lived there for 10 years'), saying 'maybe' makes the statement incredibly weakly reasoned. Option 'にすぎない' is incorrect because 'Ni-suginai' means 'nothing more than / merely'. Grammatically and logically it makes no sense here.",
            "ja": "正しい選択肢は「はずだ」です。音声プロンプト: (音声) 「山田さんは丸 10 年間アメリカに住んでいたので、英語が流暢に違いありません。」 「わけがない」という選択肢は「わけがない」という意味なので間違っています。もし彼がアメリカに10年住んでいたら、「彼が流暢な英語を話すわけがない」というのは標準的な論理に完全に反する。 「かもしれない」という選択肢は「かも知れません」は「かもしれない」という意味なので間違っています。これほど強力な理由（「10 年間そこに住んでいた」）を述べた後で、「たぶん」と言うと、その発言は信じられないほど根拠が弱くなります。 「にすぎない」という選択肢は、「にすぎない」は「以上のことは何もない/単に」という意味なので、正しくありません。文法的にも論理的にも、ここでは意味がありません。"
        }
    },
    {
        "id": "n3_listen_013",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "〜ようになりたい vs 能力形",
        "scenarioCategory": "school_language",
        "audioKey": "voice_n3_listen_013",
        "japanese": "（音声）「今はまだ漢字が少ししか読めないけど、将来は新聞が全部（　　　）。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Right now I can only read a few kanji, but in the future I want to become able to read the whole newspaper.'\n\n[Choose the correct phrase]",
        "options": [
            "読めるようになりたい",
            "読めたい",
            "読んであげたい",
            "読ませたい"
        ],
        "correct": "読めるようになりたい",
        "distractors": {
            "読めたい": {
                "nuanceExplanation": "❌ A very common N3 trap! You cannot add '-tai' (desire) directly to a potential form verb ('yome-ru'). You must use 'yomeru You-ni naritai' (I want to reach the state where I can read).",
                "followUpQuestion": {
                    "id": "n3_listen_013_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_013_followup",
                    "japanese": "（音声）「早く上手に日本語が（　　　）ね。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'I hope to quickly become able to speak Japanese skillfully.'\n\n[Choose the correct phrase]",
                    "options": [
                        "話せるようになりたい",
                        "話せたい",
                        "話しられたい",
                        "話してもらいたい"
                    ],
                    "correct": "話せるようになりたい",
                    "distractors": {
                        "話せたい": {
                            "nuanceExplanation": "❌ Again, potential form ('hanase-ru') + 'tai' is grammatically impossible in Japanese."
                        }
                    }
                }
            },
            "読んであげたい": {
                "nuanceExplanation": "❌ Meaning completely changes to: 'I want to read the newspaper FOR someone else'."
            },
            "読ませたい": {
                "nuanceExplanation": "❌ Meaning changes to: 'I want to FORCE/make someone else read the newspaper'."
            }
        },
        "explanation": {
            "en": "The correct option is '読めるようになりたい'. Spoken prompt: (Audio) 'Right now I can only read a few kanji, but in the future I want to become able to read the whole newspaper.' Option '読めたい' is incorrect because A very common N3 trap! You cannot add '-tai' (desire) directly to a potential form verb ('yome-ru'). You must use 'yomeru You-ni naritai' (I want to reach the state where I can read). Option '読んであげたい' is incorrect because Meaning completely changes to: 'I want to read the newspaper FOR someone else'. Option '読ませたい' is incorrect because Meaning changes to: 'I want to FORCE/make someone else read the newspaper'.",
            "ja": "正しいオプションは「読めるようになりたい」です。音声プロンプト: (音声) 「今は漢字が数文字しか読めませんが、将来は新聞を全部読めるようになりたいです。」オプション '読みたい' は正しくありません。非常に一般的な N3 トラップです。可能形動詞（「嫁・る」）に直接「～たい」（願望）を付けることはできません。 「読めるようになりたい」を使わなければなりません。オプション「読みであげたい」は、意味が「他の人のために新聞を読みたい」に完全に変わってしまうため、正しくありません。オプション「読ませたい」は、意味が「誰かに新聞を読ませたい/強制したい」に変わるため、正しくありません。"
        }
    },
    {
        "id": "n3_listen_014",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "〜ことにしている",
        "scenarioCategory": "daily_habit",
        "audioKey": "voice_n3_listen_014",
        "japanese": "（音声）「健康のために、毎朝30分早起きしてジョギングを（　　　）。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'For my health, I make it a rule to wake up 30 minutes early every morning and go jogging.'\n\n[Choose the correct phrase]",
        "options": [
            "することにしている",
            "することになっている",
            "したはずだ",
            "するわけだ"
        ],
        "correct": "することにしている",
        "distractors": {
            "することになっている": {
                "nuanceExplanation": "❌ '~koto ni natte-iru' means it is an external rule or decision (like a company policy). Jogging for your own health is a personal decision, which requires '~koto ni shite-iru'.",
                "followUpQuestion": {
                    "id": "n3_listen_014_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_014_followup",
                    "japanese": "（音声）「この会社では、月曜日の朝に制服を着る（　　　）。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'In this company, it is a rule to wear a uniform on Monday mornings.'\n\n[Choose the correct phrase]",
                    "options": [
                        "ことになっている",
                        "ことにしている",
                        "ことになるだろう",
                        "はずになっている"
                    ],
                    "correct": "ことになっている",
                    "distractors": {
                        "ことにしている": {
                            "nuanceExplanation": "❌ Since it's a company rule (external decision), you cannot use '~koto ni shiteiru' (which implies your personal, free choice)."
                        }
                    }
                }
            },
            "したはずだ": {
                "nuanceExplanation": "❌ Past tense and expectation ('I expect that I did'). It doesn't make sense for describing your own current ongoing habit."
            },
            "するわけだ": {
                "nuanceExplanation": "❌ Meaning: 'That's the reason why I jog.' It does not convey 'making it a habit'."
            }
        },
        "explanation": {
            "en": "The correct option is 'することにしている'. Spoken prompt: (Audio) 'For my health, I make it a rule to wake up 30 minutes early every morning and go jogging.' Option 'することになっている' is incorrect because '~koto ni natte-iru' means it is an external rule or decision (like a company policy). Jogging for your own health is a personal decision, which requires '~koto ni shite-iru'. Option 'したはずだ' is incorrect because Past tense and expectation ('I expect that I did'). It doesn't make sense for describing your own current ongoing habit. Option 'するわけだ' is incorrect because Meaning: 'That's the reason why I jog.' It does not convey 'making it a habit'.",
            "ja": "正しい選択肢は「することにしている」です。音声プロンプト: (音声) 「健康のため、毎朝 30 分早く起きてジョギングすることにしています。」選択肢「することになっている」は、「〜なことになってる」は外部の規則や決定（会社のポリシーなど）であることを意味するため、正しくありません。自分の健康のためにジョギングをするのは個人の判断であり、それには「〜ことにしている」が必要です。オプション「したはずだ」は過去形と期待（「私はやったはずだ」）であるため、間違っています。あなた自身の現在進行中の習慣を説明するのは意味がありません。オプション「するわけだ」は正しくありません。意味: 「それが私がジョギングする理由です。」 「習慣化」が伝わりません。"
        }
    },
    {
        "id": "n3_listen_015",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "〜ないほうがいい",
        "scenarioCategory": "friends_advice",
        "audioKey": "voice_n3_listen_015",
        "japanese": "（音声）「熱があるなら、今日は無理して仕事に（　　　）よ。休んだ方がいい。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'If you have a fever, you'd better not push yourself to go to work today. You should rest.'\n\n[Choose the correct phrase]",
        "options": [
            "行かないほうがいい",
            "行かなかったほうがいい",
            "行かなくないほうがいい",
            "行けないほうがいい"
        ],
        "correct": "行かないほうがいい",
        "distractors": {
            "行かなかったほうがいい": {
                "nuanceExplanation": "❌ This uses negative past form ('ikanakatta'). When giving advice NOT to do something in the future, you MUST use the plain negative form ('ikanai'). 'Ikanakatta_hō ga ii' means 'It's better that you didn't go' (referring to the past).",
                "followUpQuestion": {
                    "id": "n3_listen_015_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_015_followup",
                    "japanese": "（音声）「あのケーキ、すごく甘いから、ダイエット中なら（　　　）ね。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'That cake is super sweet, so if you're on a diet, it's better not to eat it.'\n\n[Choose the correct phrase]",
                    "options": [
                        "食べないほうがいい",
                        "食べなかったほうがいい",
                        "食べられないほうがいい",
                        "食べたくないほうがいい"
                    ],
                    "correct": "食べないほうがいい",
                    "distractors": {
                        "食べなかったほうがいい": {
                            "nuanceExplanation": "❌ Again, the person hasn't eaten it yet. You must use the present plain negative ('tabe-nai') for future advice."
                        }
                    }
                }
            },
            "行かなくないほうがいい": {
                "nuanceExplanation": "❌ Double negative distortion ('ikanaku-nai'). Grammatically broken."
            },
            "行けないほうがいい": {
                "nuanceExplanation": "❌ Potential tense ('ik-e-nai' = cannot go). Meaning: 'It's better that you don't possess the ability to go'. Doesn't make sense as advice."
            }
        },
        "explanation": {
            "en": "The correct option is '行かないほうがいい'. Spoken prompt: (Audio) 'If you have a fever, you'd better not push yourself to go to work today. You should rest.' Option '行かなかったほうがいい' is incorrect because This uses negative past form ('ikanakatta'). When giving advice NOT to do something in the future, you MUST use the plain negative form ('ikanai'). 'Ikanakatta_hō ga ii' means 'It's better that you didn't go' (referring to the past). Option '行かなくないほうがいい' is incorrect because Double negative distortion ('ikanaku-nai'). Grammatically broken. Option '行けないほうがいい' is incorrect because Potential tense ('ik-e-nai' = cannot go). Meaning: 'It's better that you don't possess the ability to go'. Doesn't make sense as advice.",
            "ja": "正しい選択肢は「行かないほうがいい」です。音声プロンプト: (音声) 「熱がある場合は、今日は無理して仕事に行かないほうがいいでしょう。休んだほうがいいよ。』オプション「行かなかったほうがいい」は否定過去形 (「いかなかった」) を使用しているため、正しくありません。将来何かをしないようにアドバイスするときは、単純な否定形 (「いかない」) を使用しなければなりません。 「いかなかったほうがいい」は「行かなかったほうが良かった」（過去のことを指します）という意味です。オプション「行かないほうがいい」は二重否定歪み (「いかなくない」) のため間違っています。文法的に壊れています。オプション「行けないほうがいい」は潜在時制 (「ik-e-nai」= 行けません) であるため、正しくありません。意味：「行く能力がないほうがいい」。アドバイスとしては意味がありません。"
        }
    },
    {
        "id": "n3_listen_016",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "させてください / してください",
        "scenarioCategory": "business_request",
        "audioKey": "voice_n3_listen_016",
        "japanese": "（音声）「（面接で）御社に入社することができましたら、ぜひ私に新しいプロジェクトのリーダーを（　　　）。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) '(At an interview) If I am able to join your company, please by all means let me be the leader of a new project.'\n\n[Choose the correct phrase]",
        "options": [
            "やらせてください",
            "やってください",
            "やられてください",
            "やらせてあげてください"
        ],
        "correct": "やらせてください",
        "distractors": {
            "やってください": {
                "nuanceExplanation": "❌ 'Yatte-kudasai' means 'Please, YOU do it'. Since YOU want to be the leader, telling the interviewer to do it is absurd. You must use causative '-sasete kudasai' (Please allow ME to do it).",
                "followUpQuestion": {
                    "id": "n3_listen_016_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_016_followup",
                    "japanese": "（音声）「（上司に）すみません、この書類のコピーですが、今日は私が（　　　）。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) '(To boss) Excuse me, regarding the copying of this document, please let me do it today.'\n\n[Choose the correct phrase]",
                    "options": [
                        "コピーさせてください",
                        "コピーしてください",
                        "コピーしてあげてください",
                        "コピーさせていただきましょうか"
                    ],
                    "correct": "コピーさせてください",
                    "distractors": {
                        "コピーしてください": {
                            "nuanceExplanation": "❌ Again, if you say 'watashi-ga' (I will do), you cannot follow it with 'kudasai' (please, YOU do). Make sure to use causative + kudasai."
                        }
                    }
                }
            },
            "やられてください": {
                "nuanceExplanation": "❌ Passive-request ('Please be done'). Makes no grammatical sense."
            },
            "やらせてあげてください": {
                "nuanceExplanation": "❌ 'Please allow (someone else) to do it for my/their sake'. Doesn't make sense since you want the role yourself."
            }
        },
        "explanation": {
            "en": "The correct option is 'やらせてください'. Spoken prompt: (Audio) '(At an interview) If I am able to join your company, please by all means let me be the leader of a new project.' Option 'やってください' is incorrect because 'Yatte-kudasai' means 'Please, YOU do it'. Since YOU want to be the leader, telling the interviewer to do it is absurd. You must use causative '-sasete kudasai' (Please allow ME to do it). Option 'やられてください' is incorrect because Passive-request ('Please be done'). Makes no grammatical sense. Option 'やらせてあげてください' is incorrect because 'Please allow (someone else) to do it for my/their sake'. Doesn't make sense since you want the role yourself.",
            "ja": "正しいオプションは「らせてください」です。音声プロンプト: (音声) 「(面接で) 御社に入社できましたら、ぜひ新しいプロジェクトのリーダーにさせてください。」 「やってください」は「やってください」という意味なので、「やってください」は間違っています。あなたはリーダーになりたいのですから、面接官にリーダーになりなさいと言うのはばかげています。使役の「～させてください」を使用する必要があります。オプション「やられてください」は受動的要求（「してください」）であるため、正しくありません。文法的に意味がありません。オプション「やらせてください」は、「私/彼らのために（他の人）にそれを許可してください」という理由で間違っています。あなた自身がその役割を望んでいるのですから、意味がありません。"
        }
    },
    {
        "id": "n3_listen_017",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "ように / ために",
        "scenarioCategory": "daily_study",
        "audioKey": "voice_n3_listen_017",
        "japanese": "（音声）「将来、日本で一人で生活（　　　）、今は一生懸命日本語を勉強しています。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'In order to be able to live alone in Japan in the future, I am studying Japanese very hard right now.'\n\n[Choose the correct phrase]",
        "options": [
            "できるように",
            "できるために",
            "するために",
            "するばかりに"
        ],
        "correct": "できるように",
        "distractors": {
            "できるために": {
                "nuanceExplanation": "❌ Absolute N3 rule: You CANNOT use 'tame-ni' (for the purpose of) after a potential verb (dekiru, wakaru, etc.) or a negative verb. You MUST use 'you-ni' with non-volitional and potential verbs.",
                "followUpQuestion": {
                    "id": "n3_listen_017_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_017_followup",
                    "japanese": "（音声）「明日の朝、絶対に寝坊（　　　）、目覚まし時計を3つもセットしました。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'In order not to oversleep tomorrow morning, I set three alarm clocks.'\n\n[Choose the correct phrase]",
                    "options": [
                        "しないように",
                        "しないために",
                        "しないせいで",
                        "しないおかげで"
                    ],
                    "correct": "しないように",
                    "distractors": {
                        "しないために": {
                            "nuanceExplanation": "❌ You cannot use 'tame-ni' after a negative verb ('shinai'). It must be 'shinai you-ni'."
                        }
                    }
                }
            },
            "するために": {
                "nuanceExplanation": "❌ Grammatically 'suru tame-ni' is correct, but 'living alone' as a future condition you want to REACH is normally expressed with the potential form ('dekiru you-ni') in this context."
            },
            "するばかりに": {
                "nuanceExplanation": "❌ 'Bakari-ni' means 'Simply because of X, a terrible result happened'. Completely wrong context."
            }
        },
        "explanation": {
            "en": "The correct option is 'できるように'. Spoken prompt: (Audio) 'In order to be able to live alone in Japan in the future, I am studying Japanese very hard right now.' Option 'できるために' is incorrect because Absolute N3 rule: You CANNOT use 'tame-ni' (for the purpose of) after a potential verb (dekiru, wakaru, etc.) or a negative verb. You MUST use 'you-ni' with non-volitional and potential verbs. Option 'するために' is incorrect because Grammatically 'suru tame-ni' is correct, but 'living alone' as a future condition you want to REACH is normally expressed with the potential form ('dekiru you-ni') in this context. Option 'するばかりに' is incorrect because 'Bakari-ni' means 'Simply because of X, a terrible result happened'. Completely wrong context.",
            "ja": "正しいオプションは「できるように」です。音声プロンプト: (音声) 「将来日本で一人暮らしできるように、私は今日本語を一生懸命勉強しています。」絶対 N3 ルール: 可能性のある動詞 (できる、わかるなど) または否定動詞の後に「ために」を使用することはできないため、オプション「できるために」は間違っています。非意志動詞および潜在動詞には「you-ni」を使用しなければなりません。 「するために」という選択肢は、文法的には「するために」が正しいのですが、到達したい将来の条件としての「一人暮らし」は、通常、この文脈では可能形（「できるあなたに」）で表現されるため、誤りです。 「ばかりに」は「単純にXのせいでひどい結果が起こった」という意味なので、選択肢「するばかりに」は誤りです。完全に間違った文脈。"
        }
    },
    {
        "id": "n3_listen_018",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "ようになる / ことになる",
        "scenarioCategory": "office_transfer",
        "audioKey": "voice_n3_listen_018",
        "japanese": "（音声）「実は来月から、会社の命令で東京の本社で働く（　　　）んです。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Actually, starting next month, it has been decided by company orders that I will work at the Tokyo headquarters.'\n\n[Choose the correct phrase]",
        "options": [
            "ことになった",
            "ようになった",
            "ことにした",
            "ようにした"
        ],
        "correct": "ことになった",
        "distractors": {
            "ようになった": {
                "nuanceExplanation": "❌ 'You-ni natta' means a natural gradual change in ABILITY or STATE ('I became able to work'). An official company transfer is a DECISION (koto-ni natta).",
                "followUpQuestion": {
                    "id": "n3_listen_018_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_018_followup",
                    "japanese": "（音声）「毎日練習したおかげで、ようやく25メートル泳げる（　　　）。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'Thanks to practicing every day, I finally became able to swim 25 meters.'\n\n[Choose the correct phrase]",
                    "options": [
                        "ようになった",
                        "ことになった",
                        "ことにした",
                        "ようにした"
                    ],
                    "correct": "ようになった",
                    "distractors": {
                        "ことになった": {
                            "nuanceExplanation": "❌ This is a change in your own personal ability, not an official external decision. You must use 'you-ni natta'."
                        }
                    }
                }
            },
            "ことにした": {
                "nuanceExplanation": "❌ 'Koto-ni shita' means 'I MYSELF decided it'. But the sentence says 'kaisha no meirei-de' (by company order), so it must be 'koto-ni natta' (it was decided)."
            },
            "ようにした": {
                "nuanceExplanation": "❌ 'You-ni shita' means 'I made an effort to do it'. Doesn't fit a company transfer."
            }
        },
        "explanation": {
            "en": "The correct option is 'ことになった'. Spoken prompt: (Audio) 'Actually, starting next month, it has been decided by company orders that I will work at the Tokyo headquarters.' Option 'ようになった' is incorrect because 'You-ni natta' means a natural gradual change in ABILITY or STATE ('I became able to work'). An official company transfer is a DECISION (koto-ni natta). Option 'ことにした' is incorrect because 'Koto-ni shita' means 'I MYSELF decided it'. But the sentence says 'kaisha no meirei-de' (by company order), so it must be 'koto-ni natta' (it was decided). Option 'ようにした' is incorrect because 'You-ni shita' means 'I made an effort to do it'. Doesn't fit a company transfer.",
            "ja": "正しい選択肢は「ことになった」です。音声プロンプト: (音声) 「実は、来月から、会社命令により東京本社で働くことが決まりました。」 「ようになった」は、能力や状態が自然に徐々に変化すること（「仕事ができるようになった」）を意味するため、選択肢「なった」は誤りです。正式な会社異動は決定（ことになった）です。選択肢「ことにした」は「私自身が決めた」という意味なので誤りです。しかし、文中には「会社の命令で」とありますから、「事になった」ということでしょう。選択肢「した」は「努力しました」という意味なので誤りです。会社の転勤には当てはまりません。"
        }
    },
    {
        "id": "n3_listen_019",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "自他動詞＋ている／てある",
        "scenarioCategory": "daily_observation",
        "audioKey": "voice_n3_listen_019",
        "japanese": "（音声）「あれ？山田さんはまだ部屋にいるはずなのに、部屋の電気が（　　　）よ。もしかして寝てるのかな？」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Huh? Mr. Yamada is supposed to still be in his room, but the room's lights are ~. Could it be he's sleeping?'\n\n[Choose the correct phrase]",
        "options": [
            "消えている",
            "消してある",
            "消している",
            "消えってある"
        ],
        "correct": "消えている",
        "distractors": {
            "消してある": {
                "nuanceExplanation": "❌ 'Keshite-aru' (Transitive + aru) implies someone intentionally left it off for a purpose you share or understand. When simply observing a current state (the lights are off), you must use 'Kiete-iru' (Intransitive + iru).",
                "followUpQuestion": {
                    "id": "n3_listen_019_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_019_followup",
                    "japanese": "（音声）「あ、強風で窓ガラスが（　　　）ね。危ないから近づかないで。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'Ah, the window glass is ~ due to the strong wind. It's dangerous, so don't get close.'\n\n[Choose the correct phrase]",
                    "options": [
                        "割れている",
                        "割ってある",
                        "割っている",
                        "割ってしまった"
                    ],
                    "correct": "割れている",
                    "distractors": {
                        "割ってある": {
                            "nuanceExplanation": "❌ 'Watte-aru' implies someone intentionally broke the glass and left it that way for a reason. Here, the strong wind broke it, so it's just a state of being broken ('warete-iru')."
                        }
                    }
                }
            },
            "消している": {
                "nuanceExplanation": "❌ 'Keshite-iru' means 'Someone is currently in the action of turning them off'. You are just observing the result."
            },
            "消えってある": {
                "nuanceExplanation": "❌ 'Kieru' is intransitive, and intransitive verbs NEVER pair with '~te aru'."
            }
        },
        "explanation": {
            "en": "The correct option is '消えている'. Spoken prompt: (Audio) 'Huh? Mr. Yamada is supposed to still be in his room, but the room's lights are ~. Could it be he's sleeping?' Option '消してある' is incorrect because 'Keshite-aru' (Transitive + aru) implies someone intentionally left it off for a purpose you share or understand. When simply observing a current state (the lights are off), you must use 'Kiete-iru' (Intransitive + iru). Option '消している' is incorrect because 'Keshite-iru' means 'Someone is currently in the action of turning them off'. You are just observing the result. Option '消えってある' is incorrect because 'Kieru' is intransitive, and intransitive verbs NEVER pair with '~te aru'.",
            "ja": "正しい選択肢は「消えている」です。音声プロンプト: (音声) 「え?」山田さんはまだ部屋にいるはずなのに、部屋の明かりが～。もしかして彼は眠っているのですか？』 「消してある」という選択肢は、「消してある」（他動詞 + ある）は、あなたが共有または理解している目的のために、誰かが意図的に削除したことを意味するため、間違っています。単に現在の状態（照明が消えている）を観察する場合は、「消えている」（自動詞＋いる）を使用する必要があります。 「消している」は「誰かが現在電源を切っている」という意味なので、選択肢「消している」は誤りです。あなたはただ結果を観察しているだけです。 「消えている」という選択肢は誤りです。「きえる」は自動詞であり、自動詞は「~てある」と決して組み合わせられません。"
        }
    },
    {
        "id": "n3_listen_020",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "そうだ / らしい",
        "scenarioCategory": "office_rumor",
        "audioKey": "voice_n3_listen_020",
        "japanese": "（音声）「さっきニュースで見たんだけど、明日の朝は電車が雪で（　　　）よ。早めに家を出たほうがいいかも。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'I saw it on the news a moment ago, but it seems trains will stop tomorrow morning due to the snow. We probably should leave home early.'\n\n[Choose the correct phrase]",
        "options": [
            "止まるそうだよ",
            "止まりそうだよ",
            "止まるはずだよ",
            "止まるかもしれないそうだよ"
        ],
        "correct": "止まるそうだよ",
        "distractors": {
            "止まりそうだよ": {
                "nuanceExplanation": "❌ 'Tomari-sou' (Root form + sou) is visual/intuitive guessing ('It looks like it will stop'). But the speaker says 'I saw it on the news', meaning they are passing on information. You MUST use 'Tomaru-sou da' (Dictionary form + sou) for hearsay.",
                "followUpQuestion": {
                    "id": "n3_listen_020_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_020_followup",
                    "japanese": "（音声）「あっ、危ない！その棚の荷物、今にも（　　　）！」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'Ah, watch out! That luggage on the shelf looks like it's going to fall at any moment!'\n\n[Choose the correct phrase]",
                    "options": [
                        "落ちそうだよ",
                        "落ちるそうだよ",
                        "落ちるらしいよ",
                        "落ちるみたいだよ"
                    ],
                    "correct": "落ちそうだよ",
                    "distractors": {
                        "落ちるそうだよ": {
                            "nuanceExplanation": "❌ 'Ochiru sou-da' refers to information you heard from someone else ('I heard it will fall'). You are visually seeing it falling right now, so you must use 'ochi-sou' (Visual guess)."
                        }
                    }
                }
            },
            "止まるはずだよ": {
                "nuanceExplanation": "❌ 'Hazu-da' means 'logic dictates it is expected to stop'. While possible, it doesn't align perfectly with relaying the direct claim from the news."
            },
            "止まるかもしれないそうだよ": {
                "nuanceExplanation": "❌ Double speculation/hearsay. Too clunky and grammatically unnatural here."
            }
        },
        "explanation": {
            "en": "The correct option is '止まるそうだよ'. Spoken prompt: (Audio) 'I saw it on the news a moment ago, but it seems trains will stop tomorrow morning due to the snow. We probably should leave home early.' Option '止まりそうだよ' is incorrect because 'Tomari-sou' (Root form + sou) is visual/intuitive guessing ('It looks like it will stop'). But the speaker says 'I saw it on the news', meaning they are passing on information. You MUST use 'Tomaru-sou da' (Dictionary form + sou) for hearsay. Option '止まるはずだよ' is incorrect because 'Hazu-da' means 'logic dictates it is expected to stop'. While possible, it doesn't align perfectly with relaying the direct claim from the news. Option '止まるかもしれないそうだよ' is incorrect because Double speculation/hearsay. Too clunky and grammatically unnatural here.",
            "ja": "正しい選択肢は「壊れそうだよ」です。音声プロンプト: (音声) 「さっきニュースで見たのですが、明日の朝、雪のせいで電車が止まるようです。」おそらく早く家を出たほうがいいでしょう。』 「泊そう」（原形 + sou）は視覚的/直感的な推測（「止まりそう」）であるため、オプション「ずっとそうだよ」は間違っています。しかし発言者は「ニュースで見た」と言っており、情報を流しているということになります。伝聞には必ず「とまるそうだ」（辞書形＋そう）を使用してください。オプション「止まるはずだよ」は、「はずだ」が「論理的に停止すると予想される」ことを意味するため、正しくありません。可能ではありますが、ニュースからの直接の主張を伝えることと完全に一致するわけではありません。オプション「止まるかもしれないそうだよ」は、憶測/伝聞が二重であるため、正しくありません。ここはあまりにも不格好で文法的に不自然です。"
        }
    },
    {
        "id": "n3_listen_021",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "第三者の感情表現",
        "scenarioCategory": "family_gift",
        "audioKey": "voice_n3_listen_021",
        "japanese": "（音声）「昨日、妹の誕生日に欲しがっていたバッグをプレゼントしたら、妹はとても（　　　）。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Yesterday, when I gifted my little sister the bag she wanted for her birthday, she was very ~.'\n\n[Choose the correct phrase]",
        "options": [
            "喜んでいたよ",
            "嬉しかったよ",
            "嬉しいよ",
            "喜ばしそうだったよ"
        ],
        "correct": "喜んでいたよ",
        "distractors": {
            "嬉しかったよ": {
                "nuanceExplanation": "❌ Pure emotion adjectives ('ureshii', 'kanashii', 'samui') can generally ONLY be used for the speaker's own internal feelings. To describe a third party's feelings, you must use the verb form ('yorokonde-iru') or add '-sō' / '-garu'.",
                "followUpQuestion": {
                    "id": "n3_listen_021_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_021_followup",
                    "japanese": "（音声）「隣の席の山田くん、テストで0点を取ってしまって、すごく（　　　）ね。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'Yamada-kun at the next desk got a zero on the test, and he ~.'\n\n[Choose the correct phrase]",
                    "options": [
                        "悲しがっている",
                        "悲しい",
                        "悲しかった",
                        "悲しくなる"
                    ],
                    "correct": "悲しがっている",
                    "distractors": {
                        "悲しい": {
                            "nuanceExplanation": "❌ You cannot definitively state 'kanashii' (He is sad) about someone else's inner feeling. You must use 'kanashi-gatte-iru' (He is showing signs of sadness)."
                        }
                    }
                }
            },
            "嬉しいよ": {
                "nuanceExplanation": "❌ Same reason. You are applying your own emotion to someone else directly."
            },
            "喜ばしそうだったよ": {
                "nuanceExplanation": "❌ Unnatural word structure. 'Yorokonde iru-sou datta' or 'Ureshi-sou datta' would be correct."
            }
        },
        "explanation": {
            "en": "The correct option is '喜んでいたよ'. Spoken prompt: (Audio) 'Yesterday, when I gifted my little sister the bag she wanted for her birthday, she was very ~.' Option '嬉しかったよ' is incorrect because Pure emotion adjectives ('ureshii', 'kanashii', 'samui') can generally ONLY be used for the speaker's own internal feelings. To describe a third party's feelings, you must use the verb form ('yorokonde-iru') or add '-sō' / '-garu'. Option '嬉しいよ' is incorrect because Same reason. You are applying your own emotion to someone else directly. Option '喜ばしそうだったよ' is incorrect because Unnatural word structure. 'Yorokonde iru-sou datta' or 'Ureshi-sou datta' would be correct.",
            "ja": "正しい選択肢は「喜んでいたよ」です。音声プロンプト: (音声) 「昨日、妹の誕生日に欲しかったバッグをプレゼントしたら、彼女はとても喜んでいました。」純粋な感情の形容詞 (「うれしい」、「かなしい」、「サムイ」) は通常、話者自身の内面の感情に対してのみ使用できるため、オプション「楽しかったよ」は不正解です。第三者の気持ちを表現するには、動詞形（「よろこんでいる」）を使用するか、「～そう」「～がる」を付ける必要があります。オプション「嬉しいよ」も同じ理由で間違っています。自分の感情を直接他人に当てはめているのです。選択肢「嬉ししそうだったよ」は単語構造が不自然なので間違っています。 「よろこんでいるそうだった」または「うれしそうだった」が正しいでしょう。"
        }
    },
    {
        "id": "n3_listen_022",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "ばかり / しか〜ない",
        "scenarioCategory": "diet_worry",
        "audioKey": "voice_n3_listen_022",
        "japanese": "（音声）「最近、うちの息子は野菜を全然食べないで、お肉（　　　）食べているので、健康が心配です。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Lately, my son doesn't eat vegetables at all and is eating ~ meat, so I'm worried about his health.'\n\n[Choose the correct phrase]",
        "options": [
            "ばかり",
            "しか",
            "だけしか",
            "のみ"
        ],
        "correct": "ばかり",
        "distractors": {
            "しか": {
                "nuanceExplanation": "❌ 'Shika' MUST be followed by a negative verb. The sentence ends with 'tabete-iru' (positive). Therefore, you cannot use 'shika'. You must use 'bakari' (only/nothing but).",
                "followUpQuestion": {
                    "id": "n3_listen_022_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_022_followup",
                    "japanese": "（音声）「ダイエット中なのに、昨日からリンゴ一つ（　　　）から、もう倒れそうだよ…。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'Even though I'm on a diet, I haven't eaten anything ~ one apple since yesterday, so I feel like collapsing.'\n\n[Choose the correct phrase]",
                    "options": [
                        "しか食べていない",
                        "ばかり食べていない",
                        "しか食べている",
                        "ばかり食べている"
                    ],
                    "correct": "しか食べていない",
                    "distractors": {
                        "ばかり食べていない": {
                            "nuanceExplanation": "❌ 'Bakari' is very rarely paired directly with a negative verb in this way. When you want to say 'nothing except X', you must use 'shika' + negative verb."
                        }
                    }
                }
            },
            "だけしか": {
                "nuanceExplanation": "❌ Same rule. 'Shika' requires a negative verb ending."
            },
            "のみ": {
                "nuanceExplanation": "❌ 'Nomi' is too formal/written for a conversation about a son's diet. 'Bakari' emphasizes the repetitive, negative habit in this context."
            }
        },
        "explanation": {
            "en": "The correct option is 'ばかり'. Spoken prompt: (Audio) 'Lately, my son doesn't eat vegetables at all and is eating ~ meat, so I'm worried about his health.' Option 'しか' is incorrect because 'Shika' MUST be followed by a negative verb. The sentence ends with 'tabete-iru' (positive). Therefore, you cannot use 'shika'. You must use 'bakari' (only/nothing but). Option 'だけしか' is incorrect because Same rule. 'Shika' requires a negative verb ending. Option 'のみ' is incorrect because 'Nomi' is too formal/written for a conversation about a son's diet. 'Bakari' emphasizes the repetitive, negative habit in this context.",
            "ja": "正しいオプションは「すべて」です。音声プロンプト: (音声) 「最近、息子は野菜をまったく食べず、〜肉を食べているので、健康が心配です。」 「しか」の後には否定動詞を続けなければならないため、オプション「しか」は間違っています。文末は「食べている」（肯定）で終わります。したがって、「しか」は使用できません。 「ばかり」（のみ/以外）を使用する必要があります。同じルールのため、オプション「だけしか」は間違っています。 「しか」には否定動詞の語尾が必要です。オプション「のみ」は、「のみ」は息子の食事に関する会話としては形式的すぎる/書かれているため、不正確です。 「バカリ」は、この文脈での反復的で否定的な習慣を強調します。"
        }
    },
    {
        "id": "n3_listen_023",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "尊敬語と謙譲語の混同表現",
        "scenarioCategory": "office_keigo",
        "audioKey": "voice_n3_listen_023",
        "japanese": "（音声）「あ、山田さん。先ほど社長が会議で（　　　）ことについて、少し質問があるんですが。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Ah, Mr. Yamada. I have a question about what the President ~ at the meeting earlier.'\n\n[Choose the correct phrase]",
        "options": [
            "おっしゃった",
            "申し上げた",
            "言われた",
            "お話しされた"
        ],
        "correct": "おっしゃった",
        "distractors": {
            "申し上げた": {
                "nuanceExplanation": "❌ FATAL KEIGO ERROR! 'Moushi-ageru' is HUMBLE language (kenjougo). You must never use it for your President's action. You are essentially lowering your President's status. The correct honorific (sonkeigo) for saying is 'ossharu'.",
                "followUpQuestion": {
                    "id": "n3_listen_023_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_023_followup",
                    "japanese": "（音声）「（客先の取引相手に）明日のご訪問の件ですが、後ほど弊社の担当者から（　　　）。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) '(To a client) Regarding tomorrow's visit, someone in charge from our company will ~ later.'\n\n[Choose the correct phrase]",
                    "options": [
                        "連絡申し上げます",
                        "連絡おっしゃいます",
                        "ご連絡くださいます",
                        "連絡なさいませ"
                    ],
                    "correct": "連絡申し上げます",
                    "distractors": {
                        "連絡おっしゃいます": {
                            "nuanceExplanation": "❌ Now you are talking about what YOUR COMPANY'S employee will do, speaking to a client. You MUST use humble language ('Moushi-ageru') to lower your company's side. 'Ossharu' elevates your own staff, which is highly insulting to the client."
                        }
                    }
                }
            },
            "言われた": {
                "nuanceExplanation": "❌ 'Iwareta' (passive honorific) is acceptable in casual business, but 'osshatta' is much more natural and properly respectful."
            },
            "お話しされた": {
                "nuanceExplanation": "❌ Somewhat weird phrasing. 'O-hanashi-ni natta' would be the correct pure honorific form."
            }
        },
        "explanation": {
            "en": "The correct option is 'おっしゃった'. Spoken prompt: (Audio) 'Ah, Mr. Yamada. I have a question about what the President ~ at the meeting earlier.' Option '申し上げた' is incorrect because FATAL KEIGO ERROR! 'Moushi-ageru' is HUMBLE language (kenjougo). You must never use it for your President's action. You are essentially lowering your President's status. The correct honorific (sonkeigo) for saying is 'ossharu'. Option '言われた' is incorrect because 'Iwareta' (passive honorific) is acceptable in casual business, but 'osshatta' is much more natural and properly respectful. Option 'お話しされた' is incorrect because Somewhat weird phrasing. 'O-hanashi-ni natta' would be the correct pure honorific form.",
            "ja": "正しいオプションは「傷つけた」です。音声プロンプト: (音声) 「ああ、山田さん。先ほどの会議での大統領の～について質問があります。』 FATAL KEIGO ERROR のため、オプション '注目した' は正しくありません。 「もうしあげる」は謙譲語（けんじょうご）です。大統領の行動のためにそれを決して使用してはなりません。あなたは本質的に大統領の地位を下げることになります。言うことの正しい敬語（尊敬語）は「おっしゃる」です。 「言われた」という選択肢は不正確です。「言われた」（受動敬語）はカジュアルなビジネスでは受け入れられますが、「おしゃった」の方がはるかに自然で、適切に敬意を表します。オプション「話された」は、表現が少し変なので正しくありません。 「おはなしになりました」が正しい純粋敬語です。"
        }
    },
    {
        "id": "n3_listen_024",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "迷惑の受身形",
        "scenarioCategory": "daily_weather",
        "audioKey": "voice_n3_listen_024",
        "japanese": "（音声）「昨日、傘を持っていなかったのに急に雨に（　　　）、服が全部濡れちゃったよ。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Yesterday, I didn't have an umbrella, but suddenly I was rained upon, and all my clothes got wet.'\n\n[Choose the correct phrase]",
        "options": [
            "降られて",
            "降らせられて",
            "降ってもらって",
            "降らさせて"
        ],
        "correct": "降られて",
        "distractors": {
            "降らせられて": {
                "nuanceExplanation": "❌ 'Furase-rarete' is causative-passive, which implies 'Someone FORCED rain to fall on me'. You cannot use causative structures for weather. The suffering passive ('Fur-areru') objectively describes being negatively affected by natural events.",
                "followUpQuestion": {
                    "id": "n3_listen_024_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_024_followup",
                    "japanese": "（音声）「電車の中で、急に隣の人が倒れてきて、足を踏んでしまったんじゃなくて、足を（　　　）んだよ。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'On the train, the person next to me suddenly collapsed. I didn't step on their foot; my foot was ~!'\n\n[Choose the correct phrase]",
                    "options": [
                        "踏まれた",
                        "踏ませられた",
                        "踏んでくれた",
                        "踏ませていただいた"
                    ],
                    "correct": "踏まれた",
                    "distractors": {
                        "踏ませられた": {
                            "nuanceExplanation": "❌ 'Fuma-se-rareta' means 'I was forced by them to step on something'. You were the victim of your foot being stepped ON, so it's the direct suffering passive 'Fum-are-ta'."
                        }
                    }
                }
            },
            "降ってもらって": {
                "nuanceExplanation": "❌ 'Futte-moratte' means 'I received the favor of the rain falling'. If your clothes got wet (negatively), you wouldn't phrase it as a favor."
            },
            "降らさせて": {
                "nuanceExplanation": "❌ Broken causative form. Grammatically non-existent."
            }
        },
        "explanation": {
            "en": "The correct option is '降られて'. Spoken prompt: (Audio) 'Yesterday, I didn't have an umbrella, but suddenly I was rained upon, and all my clothes got wet.' Option '降らせられて' is incorrect because 'Furase-rarete' is causative-passive, which implies 'Someone FORCED rain to fall on me'. You cannot use causative structures for weather. The suffering passive ('Fur-areru') objectively describes being negatively affected by natural events. Option '降ってもらって' is incorrect because 'Futte-moratte' means 'I received the favor of the rain falling'. If your clothes got wet (negatively), you wouldn't phrase it as a favor. Option '降らさせて' is incorrect because Broken causative form. Grammatically non-existent.",
            "ja": "正しい選択肢は「落ちて」です。音声プロンプト: (音声) 「昨日、傘を持っていませんでしたが、突然雨に降られて、服がすべて濡れました。」選択肢「降らせられて」は誤りです。「降らせられて」は使役受身であり、「誰かが私に雨を強制的に降らせた」という意味です。天気に対して原因構造を使用することはできません。苦しみの受動態（「振られる」）は、自然の出来事によって悪影響を受けることを客観的に表します。 「降ってもらって」という選択肢は、「ふってもらって」は「降ってきた雨の恩恵をうけた」という意味なので誤りです。服が（ネガティブに）濡れたとしても、それを好意とは言いません。オプション「降らさせて」は使役形が壊れているため正しくありません。文法的には存在しません。"
        }
    },
    {
        "id": "n3_listen_025",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "そうだ（様態 vs 伝聞）",
        "scenarioCategory": "friends_food",
        "audioKey": "voice_n3_listen_025",
        "japanese": "（音声）「うわあ、このケーキ！イチゴがたくさん乗ってて、すごく（　　　）だね！一口ちょうだい！」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Wow, this cake! It has so many strawberries on it, it looks so ~! Give me a bite!'\n\n[Choose the correct phrase]",
        "options": [
            "美味しそう",
            "美味しいそう",
            "美味しいらしい",
            "美味しくそう"
        ],
        "correct": "美味しそう",
        "distractors": {
            "美味しいそう": {
                "nuanceExplanation": "❌ Warning: 'Oishii-sou' (keeping the final 'i') means HEARSAY ('I heard it is delicious'). But you are looking right at it and asking for a bite based on visual appeal. You MUST drop the 'i' and say 'Oishi-sou' (It LOOKS delicious).",
                "followUpQuestion": {
                    "id": "n3_listen_025_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_025_followup",
                    "japanese": "（音声）「田中さんの話によると、駅前に新しくできたあのラーメン屋、すごく（　　　）よ。今度行ってみようよ。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'According to what Mr. Tanaka said, that newly opened ramen shop in front of the station is ~. Let's go try it next time.'\n\n[Choose the correct phrase]",
                    "options": [
                        "美味しいそう",
                        "美味しそう",
                        "美味しくそう",
                        "美味しいみたいどう"
                    ],
                    "correct": "美味しいそう",
                    "distractors": {
                        "美味しそう": {
                            "nuanceExplanation": "❌ This time, you have NOT seen or tasted the ramen; you are relaying Tanaka's information ('Tanaka-san no hanashi ni Yoru-to'). Thus, you MUST use the hearsay form 'Oishii-sou' (keeping the 'i')."
                        }
                    }
                }
            },
            "美味しいらしい": {
                "nuanceExplanation": "❌ 'Rashii' works for hearsay, but the speaker is reacting viscerally to the visual ('Uwaa'). 'Oishi-sou' is the only natural fit for immediate visual impression."
            },
            "美味しくそう": {
                "nuanceExplanation": "❌ Adverbial form ('oishiku') cannot connect to 'sou' here."
            }
        },
        "explanation": {
            "en": "The correct option is '美味しそう'. Spoken prompt: (Audio) 'Wow, this cake! It has so many strawberries on it, it looks so ~! Give me a bite!' Option '美味しいそう' is incorrect because Warning: 'Oishii-sou' (keeping the final 'i') means HEARSAY ('I heard it is delicious'). But you are looking right at it and asking for a bite based on visual appeal. You MUST drop the 'i' and say 'Oishi-sou' (It LOOKS delicious). Option '美味しいらしい' is incorrect because 'Rashii' works for hearsay, but the speaker is reacting viscerally to the visual ('Uwaa'). 'Oishi-sou' is the only natural fit for immediate visual impression. Option '美味しくそう' is incorrect because Adverbial form ('oishiku') cannot connect to 'sou' here.",
            "ja": "正しい選択肢は「美味しそう」です。音声プロンプト: (音声) 「わあ、このケーキ!」イチゴがたくさん乗っていて、見た目も可愛いですね～！一口ちょうだい！オプション「美味しいそう」は間違っています。警告:「おいしいそう」（最後の「i」を残す）は伝聞（「おいしいと聞いた」）を意味します。しかし、あなたはそれを正しく見て、視覚的な魅力に基づいて一口を求めています。 「い」を省略して「おいしそう」と言う必要があります。選択肢「美味しいらしい」は不正解です。「らしい」は伝聞として機能しますが、話者は視覚（「うわあ」）に本能的に反応しています。視覚的な印象としてすぐに自然に当てはまるのは「おいしいそう」だけです。副詞形 (「美味しそう」) がここで「そう」に接続できないため、オプション「美味しそう」は間違っています。"
        }
    },
    {
        "id": "n3_listen_026",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "つもり / はず",
        "scenarioCategory": "daily_habit",
        "audioKey": "voice_n3_listen_026",
        "japanese": "（音声）「鍵をカバンに入れた（　　　）なのに、見当たらない！落としたのかな…。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'I fully believed/intended that I put my keys in my bag, but I can't find them! I wonder if I dropped them...'\n\n[Choose the correct phrase]",
        "options": [
            "つもり",
            "はず",
            "わけ",
            "ところ"
        ],
        "correct": "つもり",
        "distractors": {
            "はず": {
                "nuanceExplanation": "❌ 'Hazu' is objective logic (e.g. 'He should be here by now because he left an hour ago'). When talking about your OWN subjective memory or intention that turned out to be wrong, you use 'tsumori' (I put it there, or so I intended/thought).",
                "followUpQuestion": {
                    "id": "n3_listen_026_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_026_followup",
                    "japanese": "（音声）「山田さんはさっき会社を出たから、もうすぐ駅に（　　　）です。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'Because Mr. Yamada left the office a while ago, logically he should be at the station soon.'\n\n[Choose the correct phrase]",
                    "options": [
                        "着くはず",
                        "着くつもり",
                        "着くべき",
                        "着くわけ"
                    ],
                    "correct": "着くはず",
                    "distractors": {
                        "着くつもり": {
                            "nuanceExplanation": "❌ You cannot use 'tsumori' for someone else's logical outcome or schedule; 'hazu' is correct for objective estimations."
                        }
                    }
                }
            },
            "わけ": {
                "nuanceExplanation": "❌ 'Wake-na-noni' doesn't exist natively. It would mean 'even though it's the reason', making no sense."
            },
            "ところ": {
                "nuanceExplanation": "❌ 'Tokoro-na-noni' means 'even though I was just about to'. It doesn't apply to forgetting something."
            }
        },
        "explanation": {
            "en": "The correct option is 'つもり'. Spoken prompt: (Audio) 'I fully believed/intended that I put my keys in my bag, but I can't find them! I wonder if I dropped them...' Option 'はず' is incorrect because 'Hazu' is objective logic (e.g. 'He should be here by now because he left an hour ago'). When talking about your OWN subjective memory or intention that turned out to be wrong, you use 'tsumori' (I put it there, or so I intended/thought). Option 'わけ' is incorrect because 'Wake-na-noni' doesn't exist natively. It would mean 'even though it's the reason', making no sense. Option 'ところ' is incorrect because 'Tokoro-na-noni' means 'even though I was just about to'. It doesn't apply to forgetting something.",
            "ja": "正しい選択肢は「つもり」です。音声プロンプト: (音声) 「鍵をバッグの中に入れたと完全に信じていた/そのつもりでしたが、見つかりません。 「落としてしまったのかな…」 選択肢「はず」は、「はず」が客観的な論理であるため、正しくありません（例：「彼は 1 時間前に出発したため、今頃ここにいるはずです」）。間違っていたことが判明した自分自身の主観的な記憶や意図について話すとき、「つもり」（私がそこに置いた、または私が意図した/考えた）を使います。 「わけなに」はネイティブには存在しないため、オプション「わけ」は正しくありません。それは「それが理由であるにもかかわらず」という意味になり、意味がありません。 「ところなに」は「ちょうどしようとしていたのに」という意味なので、「ところ」という選択肢は誤りです。忘れ物には当てはまりません。"
        }
    },
    {
        "id": "n3_listen_027",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "かねない / がたい",
        "scenarioCategory": "office_danger",
        "audioKey": "voice_n3_listen_027",
        "japanese": "（音声）「彼のあの適当な性格だと、大切なお客様を怒らせ（　　　）から、この仕事は任せられないよ。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'With his careless personality, he could potentially anger our important VIP clients, so we can't entrust this job to him.'\n\n[Choose the correct phrase]",
        "options": [
            "かねない",
            "かねる",
            "がたい",
            "まい"
        ],
        "correct": "かねない",
        "distractors": {
            "かねる": {
                "nuanceExplanation": "❌ 'Kaneru' means 'cannot do' (usually for polite refusal). But the context says 'he MIGHT do a bad thing'. 'Kanenai' is the double negative idiom meaning 'There is a high possibility of a bad outcome'.",
                "followUpQuestion": {
                    "id": "n3_listen_027_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_027_followup",
                    "japanese": "（音声）「誠に申し訳ございませんが、私どもではお客様のご要望にはお応え（　　　）。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'We are truly sorry, but we cannot accommodate your request.'\n\n[Choose the correct phrase]",
                    "options": [
                        "しかねます",
                        "しかねません",
                        "しがたいです",
                        "しまいです"
                    ],
                    "correct": "しかねます",
                    "distractors": {
                        "しかねません": {
                            "nuanceExplanation": "❌ This uses the negative, meaning 'There is a risk we MIGHT accommodate it'. You want to politely refuse, requiring 'shikanemasu'."
                        }
                    }
                }
            },
            "がたい": {
                "nuanceExplanation": "❌ 'Ogore-sase-gatai' means it is psychologically hard to make him angry. The sentence implies it's VERY EASY for him to make them angry."
            },
            "まい": {
                "nuanceExplanation": "❌ 'Mai' means 'will probably not'. It contradicts the statement that 'we can't trust him'."
            }
        },
        "explanation": {
            "en": "The correct option is 'かねない'. Spoken prompt: (Audio) 'With his careless personality, he could potentially anger our important VIP clients, so we can't entrust this job to him.' Option 'かねる' is incorrect because 'Kaneru' means 'cannot do' (usually for polite refusal). But the context says 'he MIGHT do a bad thing'. 'Kanenai' is the double negative idiom meaning 'There is a high possibility of a bad outcome'. Option 'がたい' is incorrect because 'Ogore-sase-gatai' means it is psychologically hard to make him angry. The sentence implies it's VERY EASY for him to make them angry. Option 'まい' is incorrect because 'Mai' means 'will probably not'. It contradicts the statement that 'we can't trust him'.",
            "ja": "正しい選択肢は「かねない」です。音声プロンプト: (音声) 「彼の軽率な性格により、当社の重要な VIP クライアントを怒らせる可能性があるため、この仕事を彼に任せることはできません。」 「かねる」は「できない」（通常は丁寧な断りを意味する）を意味するため、オプション「かねる」は誤りです。しかし、文脈は「彼は悪いことをするかもしれない」と言っています。 「かねない」は「悪い結果になる可能性が高い」という意味の二重否定の熟語です。 「おごれさせがたい」は心理的に怒らせるのが難しいという意味なので、選択肢「がたい」は不正解です。この文は、彼が彼らを怒らせるのは非常に簡単であることを示唆しています。オプション「まい」は「まい」は「おそらくそうではない」を意味するため、正しくありません。それは「彼を信頼できない」という発言と矛盾します。"
        }
    },
    {
        "id": "n3_listen_028",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "〜ことになっている vs 〜てある",
        "scenarioCategory": "daily_rules",
        "audioKey": "voice_n3_listen_028",
        "japanese": "（音声）「日本では、家の中に入るときに靴を脱ぐ（　　　）よ。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'In Japan, it is customary/rule that we take off our shoes when entering a house.'\n\n[Choose the correct phrase]",
        "options": [
            "ことになっている",
            "ことにしている",
            "ようにしている",
            "はずになっている"
        ],
        "correct": "ことになっている",
        "distractors": {
            "ことにしている": {
                "nuanceExplanation": "❌ 'Koto ni shiteiru' is a personal habit ('I myself decide to do this'). A cultural custom of a whole country is considered an external rule, requiring 'Koto ni natte-iru'.",
                "followUpQuestion": {
                    "id": "n3_listen_028_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_028_followup",
                    "japanese": "（音声）「私はダイエットのために、夜8時以降は何も食べない（　　　）。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'For my diet, I make it my personal rule not to eat anything after 8 PM.'\n\n[Choose the correct phrase]",
                    "options": [
                        "ことにしている",
                        "ことになっている",
                        "ようになる",
                        "はずになっている"
                    ],
                    "correct": "ことにしている",
                    "distractors": {
                        "ことになっている": {
                            "nuanceExplanation": "❌ Using 'natte-iru' sounds like you are being forced by an external law or organization, rather than your own diet choice."
                        }
                    }
                }
            },
            "ようにしている": {
                "nuanceExplanation": "❌ Means 'I am making an effort to'. It doesn't convey an absolute cultural rule."
            },
            "はずになっている": {
                "nuanceExplanation": "❌ Non-existent grammar trap."
            }
        },
        "explanation": {
            "en": "The correct option is 'ことになっている'. Spoken prompt: (Audio) 'In Japan, it is customary/rule that we take off our shoes when entering a house.' Option 'ことにしている' is incorrect because 'Koto ni shiteiru' is a personal habit ('I myself decide to do this'). A cultural custom of a whole country is considered an external rule, requiring 'Koto ni natte-iru'. Option 'ようにしている' is incorrect because Means 'I am making an effort to'. It doesn't convey an absolute cultural rule. Option 'はずになっている' is incorrect because Non-existent grammar trap.",
            "ja": "正しい選択肢は「ことになっている」です。音声プロンプト: (音声) 「日本では、家に入るときに靴を脱ぐのが習慣/規則です。」 「ことにしている」は個人的な習慣であるため、「ことにしている」は誤りです。国全体の文化的慣習は、「ことになっている」ことを要求する外部ルールとみなされる。選択肢「している」は「～する努力をしている」という意味なので間違っています。絶対的な文化的ルールを伝えるものではありません。存在しない文法トラップのため、オプション「はずになっている」は正しくありません。"
        }
    },
    {
        "id": "n3_listen_029",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "〜ている / 〜てある",
        "scenarioCategory": "office_prepare",
        "audioKey": "voice_n3_listen_029",
        "japanese": "（音声）「会議用のプロジェクターですが、来週また使うので片付けないで、そのままに（　　　）ください。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Regarding the projector for the meeting, we will use it again next week, so don't put it away; please leave it as it is.'\n\n[Choose the correct phrase]",
        "options": [
            "しておいて",
            "していて",
            "しあって",
            "なっておいて"
        ],
        "correct": "しておいて",
        "distractors": {
            "していて": {
                "nuanceExplanation": "❌ 'Sono mama-ni shite i-te' implies continuous action, but when instructing someone to PREPARE or LEAVE a state for future convenience, you MUST use '~te oku' (sono-mama ni shite oku -> shite-oite).",
                "followUpQuestion": {
                    "id": "n3_listen_029_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_029_followup",
                    "japanese": "（音声）「あ、電話のベルが鳴って（　　　）よ。早く出た方がいいんじゃない？」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'Ah, the phone bell is ringing. Shouldn't you answer it quickly?'\n\n[Choose the correct phrase]",
                    "options": [
                        "いる",
                        "ある",
                        "おく",
                        "みる"
                    ],
                    "correct": "いる",
                    "distractors": {
                        "おく": {
                            "nuanceExplanation": "❌ The phone ringing is a current ongoing state. It isn't 'prepared for the future'. Thus, you just use '~te iru'."
                        }
                    }
                }
            },
            "しあって": {
                "nuanceExplanation": "❌ '~te au' means to do something with someone else mutually. Makes no sense here."
            },
            "なっておいて": {
                "nuanceExplanation": "❌ Using 'naru' (to become / intransitive) instead of 'suru' (to decide/act / transitive) fails to express the listener's requested action."
            }
        },
        "explanation": {
            "en": "The correct option is 'しておいて'. Spoken prompt: (Audio) 'Regarding the projector for the meeting, we will use it again next week, so don't put it away; please leave it as it is.' Option 'していて' is incorrect because 'Sono mama-ni shite i-te' implies continuous action, but when instructing someone to PREPARE or LEAVE a state for future convenience, you MUST use '~te oku' (sono-mama ni shite oku -> shite-oite). Option 'しあって' is incorrect because '~te au' means to do something with someone else mutually. Makes no sense here. Option 'なっておいて' is incorrect because Using 'naru' (to become / intransitive) instead of 'suru' (to decide/act / transitive) fails to express the listener's requested action.",
            "ja": "正しいオプションは「待っていて」です。音声プロンプト: (音声) 「会議用のプロジェクターですが、来週また使用しますので、しまってはいけません。そのままにしておいてください。』 「そのままにしていて」は継続的な動作を意味するため、オプション「いてて」は誤りですが、将来の便宜のために誰かに状態を準備または放置するように指示するときは、「〜ておく」（そのままにしておき→しておいて）を使用しなければなりません。選択肢「しあって」は誤りです。「～てあう」は誰かと相互に何かをするという意味です。ここでは意味がありません。 「する」（決定する/行動する/他動詞）の代わりに「なる」（自動詞になる）を使用すると、リスナーの要求されたアクションを表現できないため、オプション「遂に」は正しくありません。"
        }
    },
    {
        "id": "n3_listen_030",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "〜ところだった",
        "scenarioCategory": "friends_warning",
        "audioKey": "voice_n3_listen_030",
        "japanese": "（音声）「危ない！もうちょっとで階段から（　　　）よ。気をつけて！」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Watch out! You were just about to fall down the stairs. Be careful!'\n\n[Choose the correct phrase]",
        "options": [
            "落ちるところだった",
            "落ちたところだった",
            "落ちているところだった",
            "落ちそうだったところだった"
        ],
        "correct": "落ちるところだった",
        "distractors": {
            "落ちたところだった": {
                "nuanceExplanation": "❌ 'Ochita tokoro' means 'You HAD just fallen' (the action completed). Since the speaker says 'watch out', the fall didn't happen. 'Ochiru tokoro' (Dictionary form) means 'you were ABOUT to fall'.",
                "followUpQuestion": {
                    "id": "n3_listen_030_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_030_followup",
                    "japanese": "（音声）「彼、遅いね。あ、見えた。今、改札を（　　　）みたいだよ。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'He is late. Ah, I see him. It looks like he just passed through the ticket gate right now.'\n\n[Choose the correct phrase]",
                    "options": [
                        "出たところ",
                        "出るところ",
                        "出ているところ",
                        "出そうだったところ"
                    ],
                    "correct": "出たところ",
                    "distractors": {
                        "出るところ": {
                            "nuanceExplanation": "❌ If you see him AFTER he just passed through, the action is newly completed. You use 'Deta tokoro' (Past tense). 'Deru tokoro' means he hasn't passed through yet."
                        }
                    }
                }
            },
            "落ちているところだった": {
                "nuanceExplanation": "❌ 'Ochite-iru' means you're currently in mid-air falling. Unlikely for conversation."
            },
            "落ちそうだったところだった": {
                "nuanceExplanation": "❌ Unnatural doubling of 'sou-datta' and 'tokoro-datta'."
            }
        },
        "explanation": {
            "en": "The correct option is '落ちるところだった'. Spoken prompt: (Audio) 'Watch out! You were just about to fall down the stairs. Be careful!' Option '落ちたところだった' is incorrect because 'Ochita tokoro' means 'You HAD just fallen' (the action completed). Since the speaker says 'watch out', the fall didn't happen. 'Ochiru tokoro' (Dictionary form) means 'you were ABOUT to fall'. Option '落ちているところだった' is incorrect because 'Ochite-iru' means you're currently in mid-air falling. Unlikely for conversation. Option '落ちそうだったところだった' is incorrect because Unnatural doubling of 'sou-datta' and 'tokoro-datta'.",
            "ja": "正しい選択肢は「落ちたところだった」です。音声プロンプト: (音声) 「気をつけてください!」あなたはまさに階段から落ちそうになっていました。気をつけて！' 「落ちたところだった」という選択肢は、「落ちたところ」は「ちょうど落ちたところだった」（動作が完了した）という意味なので、正しくありません。話者が「気をつけて」と言っていたので転落はしなかった。 「落ちるところ」（辞書形式）は「転落しようとしていた」という意味です。選択肢「落ちているところだった」は誤りです。「落ちている」は現在空中に落ちていることを意味します。会話にはなりそうもない。選択肢「落ちそうだったところだった」は「そうだった」と「ところだった」が不自然に重複しているため誤りです。"
        }
    },
    {
        "id": "n3_listen_031",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "召し上がる / いただく",
        "scenarioCategory": "business_eat",
        "audioKey": "voice_n3_listen_031",
        "japanese": "（音声）「部長、こちらのケーキは取引先からのいただきものです。どうぞ（　　　）。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Manager, this cake is a gift from our business partner. Please, ~.'\n\n[Choose the correct phrase]",
        "options": [
            "お召し上がりください",
            "いただいてください",
            "お食べになってください",
            "食べさせてください"
        ],
        "correct": "お召し上がりください",
        "distractors": {
            "いただいてください": {
                "nuanceExplanation": "❌ 'Itadaku' is Humble language (Kenjougo) used for YOUR OWN actions. You must NEVER tell your boss to 'itadaku'. To elevate the boss's action of eating, you must use Honorific language (Sonkeigo): 'Meshiagaru'.",
                "followUpQuestion": {
                    "id": "n3_listen_031_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_031_followup",
                    "japanese": "（音声）「（社長からお菓子をもらって）ありがとうございます。それでは、遠慮なく（　　　）。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) '(Receiving sweets from the President) Thank you very much. I will ~ without hesitation.'\n\n[Choose the correct phrase]",
                    "options": [
                        "いただきます",
                        "召し上がります",
                        "お食べします",
                        "食べさせられます"
                    ],
                    "correct": "いただきます",
                    "distractors": {
                        "召し上がります": {
                            "nuanceExplanation": "❌ Now YOU are eating. You must use Humble language ('Itadakimasu') to lower yourself. Using 'Meshiagarimasu' for yourself makes you sound like a king."
                        }
                    }
                }
            },
            "お食べになってください": {
                "nuanceExplanation": "❌ While 'O-tabeni naru' is technically an honorific pattern, 'Meshiagaru' is the absolute standard and most natural special honorific for 'eating'. 'O-tabeni naru' sounds clumsy."
            },
            "食べさせてください": {
                "nuanceExplanation": "❌ Causative. 'Please allow ME to eat it'. The speaker is offering it to the boss, not begging for it."
            }
        },
        "explanation": {
            "en": "The correct option is 'お召し上がりください'. Spoken prompt: (Audio) 'Manager, this cake is a gift from our business partner. Please, ~.' Option 'いただいてください' is incorrect because 'Itadaku' is Humble language (Kenjougo) used for YOUR OWN actions. You must NEVER tell your boss to 'itadaku'. To elevate the boss's action of eating, you must use Honorific language (Sonkeigo): 'Meshiagaru'. Option 'お食べになってください' is incorrect because While 'O-tabeni naru' is technically an honorific pattern, 'Meshiagaru' is the absolute standard and most natural special honorific for 'eating'. 'O-tabeni naru' sounds clumsy. Option '食べさせてください' is incorrect because Causative. 'Please allow ME to eat it'. The speaker is offering it to the boss, not begging for it.",
            "ja": "正しい選択肢は「お召し上がりください」です。音声プロンプト: (音声) 「マネージャー、このケーキは当社のビジネス パートナーからの贈り物です。お願いします～。』 「いただき」は自分の行動に使用される謙譲語（謙譲語）であるため、オプション「いただいてください」は誤りです。上司に「いただきます」とは絶対に言ってはいけません。上司の「食べる」という行為を高めるには、「めしあがる」という敬語を使う必要があります。オプション「お食べになってください」は正しくありません。「お食べになる」は技術的には敬語パターンですが、「めしあがる」は絶対的な標準であり、「食べる」に対する最も自然な特別敬語です。 「おたべになる」は不器用に聞こえます。オプション「食べさせてください」は使役のため間違っています。 「食べさせてください。」話し手はそれを上司に提供しているのであって、懇願しているわけではない。"
        }
    },
    {
        "id": "n3_listen_032",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "ので / ために",
        "scenarioCategory": "office_apology",
        "audioKey": "voice_n3_listen_032",
        "japanese": "（音声）「申し訳ありません。電車が遅れた（　　　）、会議に間に合いませんでした。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'I am deeply sorry. Because the train was delayed, I couldn't make it to the meeting in time.'\n\n[Choose the correct phrase]",
        "options": [
            "ため",
            "から",
            "ので",
            "おかげで"
        ],
        "correct": "ため",
        "distractors": {
            "から": {
                "nuanceExplanation": "❌ In a very formal business apology ('Moushiwake arimasen'), 'kara' sounds too subjective and childish. 'Tame' (or 'Tame-ni') is the most objective, formal, and strictly factual way to express a reason in business Japanese. 'Node' is acceptable but 'tame' is the absolute best fit here.",
                "followUpQuestion": {
                    "id": "n3_listen_032_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_032_followup",
                    "japanese": "（音声）「（友達に）ごめん！寝坊した（　　　）、ちょっと遅れる！」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) '(To a friend) Sorry! Because I overslept, I'll be a little late!'\n\n[Choose the correct phrase]",
                    "options": [
                        "から",
                        "ために",
                        "おかげで",
                        "くせに"
                    ],
                    "correct": "から",
                    "distractors": {
                        "ために": {
                            "nuanceExplanation": "❌ 'Tame-ni' is heavily formal written/business Japanese. Using it with a friend ('gomen!') sounds stiff like a robot."
                        }
                    }
                }
            },
            "ので": {
                "nuanceExplanation": "❌ 'Node' is grammatically correct and polite, but in a strict business apology context combined with 'Moushiwake arimasen', objective nouns like 'tame' are preferred in written/formal speech. However, if pushed, 'tame' is the ultimate correct choice for objective factual reporting of a train delay. (We use TAMENI here to enforce formal style)."
            },
            "おかげで": {
                "nuanceExplanation": "❌ Used only when grateful for a positive outcome."
            }
        },
        "explanation": {
            "en": "The correct option is 'ため'. Spoken prompt: (Audio) 'I am deeply sorry. Because the train was delayed, I couldn't make it to the meeting in time.' Option 'から' is incorrect because In a very formal business apology ('Moushiwake arimasen'), 'kara' sounds too subjective and childish. 'Tame' (or 'Tame-ni') is the most objective, formal, and strictly factual way to express a reason in business Japanese. 'Node' is acceptable but 'tame' is the absolute best fit here. Option 'ので' is incorrect because 'Node' is grammatically correct and polite, but in a strict business apology context combined with 'Moushiwake arimasen', objective nouns like 'tame' are preferred in written/formal speech. However, if pushed, 'tame' is the ultimate correct choice for objective factual reporting of a train delay. (We use TAMENI here to enforce formal style). Option 'おかげで' is incorrect because Used only when grateful for a positive outcome.",
            "ja": "正しい選択肢は「ため」です。音声プロンプト: (音声) 「大変申し訳ございません。電車が遅れたので、会議に間に合いませんでした。』オプション「から」は正しくありません。非常に形式的なビジネス上の謝罪 (「もうしわけありません」) では、「から」は主観的すぎて子供っぽく聞こえるためです。 「ため」（または「ために」）は、ビジネス日本語で理由を表現する最も客観的、形式的、厳密に事実に基づいた方法です。 「Node」も使用できますが、ここでは「tame」が最適です。 「ので」は文法的に正しく丁寧であるため、オプション「ので」は不正解ですが、「もうしわけありません」と組み合わせる厳密なビジネス謝罪の文脈では、書面/形式的なスピーチでは「ため」のような目的名詞が好まれます。しかし、強いて言えば、列車遅延の客観的事実を報告するには「おとなしく」が究極的に正しい選択である。 (ここではフォーマルなスタイルを強制するために TAMENI を使用します)。オプション「おかげで」は、肯定的な結果に感謝する場合にのみ使用されるため、間違っています。"
        }
    },
    {
        "id": "n3_listen_033",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "〜てはいけない / 〜ないほうがいい",
        "scenarioCategory": "hospital_advice",
        "audioKey": "voice_n3_listen_033",
        "japanese": "（音声）「（医者）風邪がまだ治っていませんね。今日は絶対に、お風呂に（　　　）。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) '(Doctor) Your cold hasn't healed yet. Absolutely do not take a bath today.'\n\n[Choose the correct phrase]",
        "options": [
            "入ってはいけません",
            "入らないほうがいいです",
            "入らなければなりません",
            "入らないでくださいね"
        ],
        "correct": "入ってはいけません",
        "distractors": {
            "入らないほうがいいです": {
                "nuanceExplanation": "❌ 'Zettai ni' (absolutely) requires a strong prohibition grammatical form. 'Nai hou ga ii' is just soft advice ('It's better not to'), which contradicts 'Absolutely'. 'Te-wa ikemasen' is the correct strong prohibition.",
                "followUpQuestion": {
                    "id": "n3_listen_033_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_033_followup",
                    "japanese": "（音声）「あの映画、あまり面白くなかったよ。時間とお金の無駄だから（　　　）よ。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'That movie wasn't very interesting. It's a waste of time and money, so you'd better not go.'\n\n[Choose the correct phrase]",
                    "options": [
                        "行かないほうがいい",
                        "行ってはいけない",
                        "行かないといけない",
                        "行かなければならない"
                    ],
                    "correct": "行かないほうがいい",
                    "distractors": {
                        "行ってはいけない": {
                            "nuanceExplanation": "❌ You have no authority to forbid ('te-wa ikenai') them from seeing a movie. You must use soft advice ('nai hou gra ii')."
                        }
                    }
                }
            },
            "入らなければなりません": {
                "nuanceExplanation": "❌ 'Must enter'. A doctor would not force you to take a bath when you have a cold."
            },
            "入らないでくださいね": {
                "nuanceExplanation": "❌ A bit too soft for 'zettai ni' (absolutely), though not 100% wrong. 'Te-wa ikemasen' perfectly pairs with strict medical prohibition."
            }
        },
        "explanation": {
            "en": "The correct option is '入ってはいけません'. Spoken prompt: (Audio) '(Doctor) Your cold hasn't healed yet. Absolutely do not take a bath today.' Option '入らないほうがいいです' is incorrect because 'Zettai ni' (absolutely) requires a strong prohibition grammatical form. 'Nai hou ga ii' is just soft advice ('It's better not to'), which contradicts 'Absolutely'. 'Te-wa ikemasen' is the correct strong prohibition. Option '入らなければなりません' is incorrect because 'Must enter'. A doctor would not force you to take a bath when you have a cold. Option '入らないでくださいね' is incorrect because A bit too soft for 'zettai ni' (absolutely), though not 100% wrong. 'Te-wa ikemasen' perfectly pairs with strict medical prohibition.",
            "ja": "正しいオプションは「入ってアクセスしません」です。音声プロンプト: (音声) 「(医師) あなたの風邪はまだ治っていません。今日は絶対にお風呂に入らないでください。』オプション「入らないほうがいいです」は、「絶対に」には強い禁止文法が必要なため、誤りです。 「ないほうがいい」は単なるソフトなアドバイス（「しないほうがいい」）であり、「絶対に」とは矛盾します。 「てーはいけません」が正しい強い禁止です。オプション「入らなければなりません」は「必ず入力してください」のため、正しくありません。医者は風邪をひいたときに無理に入浴を勧めたりはしません。オプション「入らないでくださいね」は、100% 間違っているわけではありませんが、「絶対に」には少し柔らかすぎるため、間違っています。 「てーはいけません」は、厳格な医療行為の禁止と完璧に組み合わされています。"
        }
    },
    {
        "id": "n3_listen_034",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "〜てしまう",
        "scenarioCategory": "daily_mistake",
        "audioKey": "voice_n3_listen_034",
        "japanese": "（音声）「あ！大切なデータを保存しないで、パソコンの電源を（　　　）！」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Ah! I accidentally turned off the computer without saving the important data!'\n\n[Choose the correct phrase]",
        "options": [
            "切ってしまった",
            "切ってある",
            "切っておいた",
            "切ることにした"
        ],
        "correct": "切ってしまった",
        "distractors": {
            "切っておいた": {
                "nuanceExplanation": "❌ '~te oku' implies PREPARATION (I turned it off in advance for future convenience). The speaker is panicking ('Ah!'). '~te shimatta' is required for expressing a regrettable mistake.",
                "followUpQuestion": {
                    "id": "n3_listen_034_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_034_followup",
                    "japanese": "（音声）「旅行中は冷蔵庫の中の食べ物が腐らないように、全部（　　　）よ。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'So that the food in the fridge won't rot during the trip, I ate it all in advance.'\n\n[Choose the correct phrase]",
                    "options": [
                        "食べておいた",
                        "食べてしまった",
                        "食べてある",
                        "食べている"
                    ],
                    "correct": "食べておいた",
                    "distractors": {
                        "食べてしまった": {
                            "nuanceExplanation": "❌ Here it was an INTENTIONAL action for a specific future purpose (preventing rotting). Therefore, you must use '~te oku' (preparation), NOT '~te shimatta' (regret)."
                        }
                    }
                }
            },
            "切ってある": {
                "nuanceExplanation": "❌ State resulting from an intentional action. It is totally devoid of the emotion of \"Oh no!\" required here."
            },
            "切ることにした": {
                "nuanceExplanation": "❌ 'I decided to turn it off'. Not an accident."
            }
        },
        "explanation": {
            "en": "The correct option is '切ってしまった'. Spoken prompt: (Audio) 'Ah! I accidentally turned off the computer without saving the important data!' Option '切っておいた' is incorrect because '~te oku' implies PREPARATION (I turned it off in advance for future convenience). The speaker is panicking ('Ah!'). '~te shimatta' is required for expressing a regrettable mistake. Option '切ってある' is incorrect because State resulting from an intentional action. It is totally devoid of the emotion of \"Oh no!\" required here. Option '切ることにした' is incorrect because 'I decided to turn it off'. Not an accident.",
            "ja": "正しい選択肢は「切らなかった」です。音声プロンプト: (音声) 「ああ!」重要なデータを保存せずに、誤ってコンピュータの電源を切ってしまいました!」 '~te oku' は PREPARATION を暗示しているため、オプション 'その後おいた' は正しくありません (将来の便宜のために事前にオフにしました)。話者はパニックになっています (「ああ!」)。 「～してしまいました」は残念な間違いを表現するときに必要です。オプション「その後ある」は、意図的なアクションから生じた状態であるため、正しくありません。 「しまった！」という感情がまったくない。ここでは必須です。選択肢「切ることにした」は「切ることにした」ので間違っています。事故ではありません。"
        }
    },
    {
        "id": "n3_listen_035",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "〜たら（一回限りの条件）",
        "scenarioCategory": "station_meet",
        "audioKey": "voice_n3_listen_035",
        "japanese": "（音声）「今、電車に乗ったよ。駅に着い（　　　）、電話するね！」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'I just got on the train. When I arrive at the station, I'll call you!'\n\n[Choose the correct phrase]",
        "options": [
            "たら",
            "と",
            "ば",
            "なら"
        ],
        "correct": "たら",
        "distractors": {
            "と": {
                "nuanceExplanation": "❌ '〜と' is for inevitable natural consequences ('When you press the button, the light turns on'). You CANNOT use it for a one-time specific action followed by volition ('I will call you'). You must use '〜たら'.",
                "followUpQuestion": {
                    "id": "n3_listen_035_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_035_followup",
                    "japanese": "（音声）「このボタンを押す（　　　）、ドアが自動で開きますよ。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'If you press this button, the door opens automatically.'\n\n[Choose the correct phrase]",
                    "options": [
                        "と",
                        "たら",
                        "なら",
                        "ても"
                    ],
                    "correct": "と",
                    "distractors": {
                        "なら": {
                            "nuanceExplanation": "❌ 'Nara' is contextual ('If it is the case that you press...'). For mechanical certainty and natural phenomenon, '〜と' is the most appropriate."
                        }
                    }
                }
            },
            "ば": {
                "nuanceExplanation": "❌ 'Tsuke-ba, denwa suru' - same as 'to', '-ba' struggles when followed by volition/intention unless it's a state."
            },
            "なら": {
                "nuanceExplanation": "❌ 'Tsuku nara' means 'If it's true that you will arrive'. Doesn't make sense as a temporal 'When I arrive'."
            }
        },
        "explanation": {
            "en": "The correct option is 'たら'. Spoken prompt: (Audio) 'I just got on the train. When I arrive at the station, I'll call you!' Option 'と' is incorrect because '〜と' is for inevitable natural consequences ('When you press the button, the light turns on'). You CANNOT use it for a one-time specific action followed by volition ('I will call you'). You must use '〜たら'. Option 'ば' is incorrect because 'Tsuke-ba, denwa suru' - same as 'to', '-ba' struggles when followed by volition/intention unless it's a state. Option 'なら' is incorrect because 'Tsuku nara' means 'If it's true that you will arrive'. Doesn't make sense as a temporal 'When I arrive'.",
            "ja": "正しいオプションは「たら」です。音声プロンプト: (音声) 「今電車に乗りました。駅に着いたら電話します！」選択肢「と」は不正解です。「〜と」は避けられない自然な結果（「ボタンを押すとライトが点灯します」）を表すものだからです。意志に続く 1 回限りの特定のアクション (「電話します」) には使用できません。 「〜たら」を使用する必要があります。選択肢「ば」は誤りです。「つけば、電話する」 - 「と」と同じ、「〜ば」は、状態でない限り、意志/意図が続くと困難です。 「つくなら」は「本当なら到着する」という意味なので、選択肢「なら」は誤りです。一時的な「到着したら」としては意味がありません。"
        }
    },
    {
        "id": "n3_listen_036",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "使役受身（被害）",
        "scenarioCategory": "drinking_party",
        "audioKey": "voice_n3_listen_036",
        "japanese": "（音声）「昨日の飲み会、どうだった？」「最悪だよ。先輩に無理やりお酒をたくさん（　　　）、今日は二日酔いだよ…。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'How was the drinking party yesterday?' 'It was the worst. I was forced to drink a lot of alcohol by my seniors, so I have a hangover today...'\n\n[Choose the correct phrase]",
        "options": [
            "飲まされて",
            "飲ませて",
            "飲まれて",
            "飲んでくれて"
        ],
        "correct": "飲まされて",
        "distractors": {
            "飲ませて": {
                "nuanceExplanation": "❌ 'Noma-sete' (Causative) means 'I forced the senior to drink'. The speaker is the one with the hangover, meaning THEY were forced. Causative-Passive (Noma-sa-re-te) is required.",
                "followUpQuestion": {
                    "id": "n3_listen_036_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_036_followup",
                    "japanese": "（音声）「子供が薬を嫌がるので、ジュースに混ぜて（　　　）いるんです。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'My child hates medicine, so mixed it with juice and I am making them drink it.'\n\n[Choose the correct phrase]",
                    "options": [
                        "飲ませて",
                        "飲まされて",
                        "飲まれて",
                        "飲んであげて"
                    ],
                    "correct": "飲ませて",
                    "distractors": {
                        "飲まされて": {
                            "nuanceExplanation": "❌ 'Noma-sarete' means 'I am forced to drink'. A parent is actively making the child drink, so the active Causative 'Noma-sete' is correct."
                        }
                    }
                }
            },
            "飲まれて": {
                "nuanceExplanation": "❌ Passive ('The alcohol was drunk'). You can say 'Osake wo nomareta' (My alcohol was drunk by someone), but it doesn't mean YOU were forced to drink."
            },
            "飲んでくれて": {
                "nuanceExplanation": "❌ 'They kindly drank it for me'. Contradicts feeling awful about a hangover."
            }
        },
        "explanation": {
            "en": "The correct option is '飲まされて'. Spoken prompt: (Audio) 'How was the drinking party yesterday?' 'It was the worst. I was forced to drink a lot of alcohol by my seniors, so I have a hangover today...' Option '飲ませて' is incorrect because 'Noma-sete' (Causative) means 'I forced the senior to drink'. The speaker is the one with the hangover, meaning THEY were forced. Causative-Passive (Noma-sa-re-te) is required. Option '飲まれて' is incorrect because Passive ('The alcohol was drunk'). You can say 'Osake wo nomareta' (My alcohol was drunk by someone), but it doesn't mean YOU were forced to drink. Option '飲んでくれて' is incorrect because 'They kindly drank it for me'. Contradicts feeling awful about a hangover.",
            "ja": "正しいオプションは「飲まれて」です。音声プロンプト: (音声) 「昨日の飲み会はどうでしたか?」 「最悪だったね。 「先輩にお酒をたくさん飲まされたので、今日は二日酔いです…」 選択肢「飲んで」は、「のませて」（使役）が「先輩にお酒を強要した」という意味なので誤りです。講演者は二日酔いの人であり、彼らは強制されたことを意味します。使役-受動態（のま・さ・れ・て）が必要です。オプション「飲まれて」は受動的（「アルコールは飲まれた」）ため間違っています。 「お酒を飲まれた」（私の酒は誰かに飲まれました）と言うことはできますが、それはあなたが飲酒を強制されたという意味ではありません。選択肢「飲んでくれて」は「親切に飲んでくれた」ので間違いです。二日酔いのひどい気分とは矛盾します。"
        }
    },
    {
        "id": "n3_listen_037",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "謙譲語表現の申し出",
        "scenarioCategory": "office_help",
        "audioKey": "voice_n3_listen_037",
        "japanese": "（音声）「課長、手荷物が多そうですね。一つ私が（　　　）か？」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Manager, you seem to have a lot of baggage. Shall I carry one for you?'\n\n[Choose the correct phrase]",
        "options": [
            "お持ちしましょう",
            "お持ちになりましょう",
            "持っていただきましょう",
            "持たせてくださいましょう"
        ],
        "correct": "お持ちしましょう",
        "distractors": {
            "お持ちになりましょう": {
                "nuanceExplanation": "❌ 'O-machi ni naru' is HONORIFIC (Sonkeigo) for the Boss's action. But the speaker ('Watashi ga') is doing the action. Offering help requires HUMBLE language ('O-machi shimasu').",
                "followUpQuestion": {
                    "id": "n3_listen_037_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_037_followup",
                    "japanese": "（音声）「社長、そちらのソファーに（　　　）か。すぐにお茶をお持ちしますから。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'President, won't you please sit on that sofa? I will bring tea right away.'\n\n[Choose the correct phrase]",
                    "options": [
                        "お座りになりません",
                        "お座りしません",
                        "座っていただきません",
                        "座りさせられません"
                    ],
                    "correct": "お座りになりません",
                    "distractors": {
                        "お座りしません": {
                            "nuanceExplanation": "❌ 'O-suwari shimasu' is humble. The PRESIDENT is doing the sitting, so you must elevate his action with Honorifics ('O-suwari ni naru')."
                        }
                    }
                }
            },
            "持っていただきましょう": {
                "nuanceExplanation": "❌ 'Have YOU carry it'. The boss already has too much baggage, making him carry more is the opposite of helping."
            },
            "持たせてくださいましょう": {
                "nuanceExplanation": "❌ Double honorific mess."
            }
        },
        "explanation": {
            "en": "The correct option is 'お持ちしましょう'. Spoken prompt: (Audio) 'Manager, you seem to have a lot of baggage. Shall I carry one for you?' Option 'お持ちになりましょう' is incorrect because 'O-machi ni naru' is HONORIFIC (Sonkeigo) for the Boss's action. But the speaker ('Watashi ga') is doing the action. Offering help requires HUMBLE language ('O-machi shimasu'). Option '持っていただきましょう' is incorrect because 'Have YOU carry it'. The boss already has too much baggage, making him carry more is the opposite of helping. Option '持たせてくださいましょう' is incorrect because Double honorific mess.",
            "ja": "正しい選択肢は「お持ちしましょう」です。音声プロンプト: (音声) 「マネージャー、荷物がたくさんあるようですね。一つ持って行きましょうか？』 「お持ちになりましょう」という選択肢は、「お町になる」が上司の行為に対する敬語（尊敬語）であるため、誤りです。しかし、話し手（「私が」）はアクションを行っています。助けを求めるには謙虚な言葉遣い（「おまちします」）が必要です。選択肢「持っていただきます」は「持ってもらいます」なので間違っています。上司はすでに荷物が多すぎるので、これ以上持たせるのは助けることとは逆です。選択肢「持たせてください」は二重敬語が乱雑なので間違っています。"
        }
    },
    {
        "id": "n3_listen_038",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "〜たがる",
        "scenarioCategory": "family_toy",
        "audioKey": "voice_n3_listen_038",
        "japanese": "（音声）「最近、うちの3歳の息子は、おもちゃ売り場に行くといつも新しいプラレールを（　　　）困っています。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Lately, whenever we go to the toy section, my 3-year-old son always wants me to buy him a new Plarail, and it's a problem.'\n\n[Choose the correct phrase]",
        "options": [
            "買いたがって",
            "買いたくて",
            "買ってほしくて",
            "買ってあげたがって"
        ],
        "correct": "買いたがって",
        "distractors": {
            "買いたくて": {
                "nuanceExplanation": "❌ In Japanese, you cannot definitively state what a third person privately 'wants' (using '-tai') in present objective terms. You must describe them as 'SHOWING signs of wanting it' using '-tagaru'.",
                "followUpQuestion": {
                    "id": "n3_listen_038_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_038_followup",
                    "japanese": "（音声）「来年の夏休みは、ハワイに行って海で泳ぎ（　　　）なあ。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'For next summer vacation, I really want to go to Hawaii and swim in the sea.'\n\n[Choose the correct phrase]",
                    "options": [
                        "たい",
                        "たがる",
                        "たそうだ",
                        "たいらしい"
                    ],
                    "correct": "たい",
                    "distractors": {
                        "たがる": {
                            "nuanceExplanation": "❌ 'Tai' is for the speaker's OWN feelings. Using 'Tagaru' about yourself sounds like you are observing yourself as a detached 3rd person."
                        }
                    }
                }
            },
            "買ってほしくて": {
                "nuanceExplanation": "❌ Same N3 rule. 'Hoshii' (want) is restricted to the speaker. For a 3rd person, it must be 'Hoshigaru'."
            },
            "買ってあげたがって": {
                "nuanceExplanation": "❌ 'To show signs of wanting to buy it AND give it to someone else'. The son wants it for himself."
            }
        },
        "explanation": {
            "en": "The correct option is '買いたがって'. Spoken prompt: (Audio) 'Lately, whenever we go to the toy section, my 3-year-old son always wants me to buy him a new Plarail, and it's a problem.' Option '買いたくて' is incorrect because In Japanese, you cannot definitively state what a third person privately 'wants' (using '-tai') in present objective terms. You must describe them as 'SHOWING signs of wanting it' using '-tagaru'. Option '買ってほしくて' is incorrect because Same N3 rule. 'Hoshii' (want) is restricted to the speaker. For a 3rd person, it must be 'Hoshigaru'. Option '買ってあげたがって' is incorrect because 'To show signs of wanting to buy it AND give it to someone else'. The son wants it for himself.",
            "ja": "正しい選択肢は「買ったがって」です。音声プロンプト: (音声) 「最近、おもちゃ売り場に行くと、3 歳の息子がいつも新しいプラレールを買って欲しいと言ってきて、困っています。」選択肢「買いたくて」は誤りです。日本語では、第三者が個人的に「欲しい」ものを（「～たい」を使って）現在の客観的な言葉で明確に述べることができないからです。 「～たがる」を使って「欲しがる気配を見せている」と表現しなければなりません。同じ N3 ルールのため、オプション「買ってほしくて」は間違っています。 「欲しい」は発言者に限定されます。三人称なら「ホシガル」でしょうね。選択肢「買ってくれたがって」は、「それを買いたいという兆候を示し、そして他の人に渡したい」ため、間違っています。息子は自分用に欲しいと思っています。"
        }
    },
    {
        "id": "n3_listen_039",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "について / に対して",
        "scenarioCategory": "business_complaint",
        "audioKey": "voice_n3_listen_039",
        "japanese": "（音声）「今日はお集まりいただきありがとうございます。これから、先日起きたシステムトラブル（　　　）、原因を説明いたします。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Thank you for gathering today. I will now explain the causes regarding the system trouble that occurred the other day.'\n\n[Choose the correct phrase]",
        "options": [
            "について",
            "に対して",
            "にとって",
            "において"
        ],
        "correct": "について",
        "distractors": {
            "に対して": {
                "nuanceExplanation": "❌ 'Ni taishite' means 'towards' or 'in contrast to/against' a target. You explain 'about' a topic ('ni tsuite'), not 'in opposition towards' a topic.",
                "followUpQuestion": {
                    "id": "n3_listen_039_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_039_followup",
                    "japanese": "（音声）「山田先生は、どの学生（　　　）も平等に優しく接してくれる素晴らしい先生だ。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'Professor Yamada is a wonderful teacher who treats every student equally and kindly.'\n\n[Choose the correct phrase]",
                    "options": [
                        "に対して",
                        "について",
                        "にとって",
                        "において"
                    ],
                    "correct": "に対して",
                    "distractors": {
                        "について": {
                            "nuanceExplanation": "❌ 'About every student' (ni tsuite) vs 'Towards every student' (ni taishite). He is directing his kindness AT them, so it's 'taishite'."
                        }
                    }
                }
            },
            "にとって": {
                "nuanceExplanation": "❌ 'Ni totte' means 'from the perspective/value of'. ('To me, this is important'). Incorrect here."
            },
            "において": {
                "nuanceExplanation": "❌ 'Ni oite' means 'In / At / On' (location or situation). Incorrect here."
            }
        },
        "explanation": {
            "en": "The correct option is 'について'. Spoken prompt: (Audio) 'Thank you for gathering today. I will now explain the causes regarding the system trouble that occurred the other day.' Option 'に対して' is incorrect because 'Ni taishite' means 'towards' or 'in contrast to/against' a target. You explain 'about' a topic ('ni tsuite'), not 'in opposition towards' a topic. Option 'にとって' is incorrect because 'Ni totte' means 'from the perspective/value of'. ('To me, this is important'). Incorrect here. Option 'において' is incorrect because 'Ni oite' means 'In / At / On' (location or situation). Incorrect here.",
            "ja": "正しいオプションは「について」です。音声プロンプト: (音声) 「本日はお集まりいただきありがとうございます。先日発生いたしましたシステムトラブルにつきまして、原因をご説明させていただきます。 「にたいして」は目標に「向かって」または「対照的に/対照的に」を意味するため、選択肢「に対して」は誤りです。トピックに「反対」するのではなく、トピック「について」説明します。 「にとって」は「～の視点/価値観から」を意味するため、選択肢「にとって」は誤りです。 （「私にとって、これは重要です」）。ここは間違っています。 「にを置いて」は「In / At / On」（場所または状況）を意味するため、オプション「にて」は誤りです。ここは間違っています。"
        }
    },
    {
        "id": "n3_listen_040",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "しか / だけ",
        "scenarioCategory": "daily_money",
        "audioKey": "voice_n3_listen_040",
        "japanese": "（音声）「今月の給料日まだ先なのに、財布の中にもう千円（　　　）。どうしよう！」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Payday for this month is still far away, but I ALREADY only have 1,000 yen in my wallet... What should I do!'\n\n[Choose the correct phrase]",
        "options": [
            "しかないよ",
            "だけあるよ",
            "ばかりだよ",
            "ぐらいあるよ"
        ],
        "correct": "しかないよ",
        "distractors": {
            "だけあるよ": {
                "nuanceExplanation": "❌ Sentence logic: 'Dake aru yo' means 'I proudly have exactly 1000 yen'. 'Shika nai' emphasizes the speaker's emotional distress that the amount is tragically small. Given 'Doushiyou!' (What do I do!), 'shika nai' is correct.",
                "followUpQuestion": {
                    "id": "n3_listen_040_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_040_followup",
                    "japanese": "（音声）「大丈夫だよ！まだ一万円（　　　）から、給料日まで絶対乗り切れるよ！」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'It's fine! I still have 10,000 yen, so I can definitely survive until payday!'\n\n[Choose the correct phrase]",
                    "options": [
                        "だけある",
                        "しかない",
                        "ばかりない",
                        "しかある"
                    ],
                    "correct": "だけある",
                    "distractors": {
                        "しかない": {
                            "nuanceExplanation": "❌ Here, 10,000 yen is seen as a SUFFICIENT/POSITIVE amount ('Daijoubu dayo!'). 'Shika nai' carries a negative/insufficient nuance, contradicting the positive vibe. Thus, 'dake aru' or 'mo aru' is correct."
                        }
                    }
                }
            },
            "ばかりだよ": {
                "nuanceExplanation": "❌ Means 'It's full of thousand-yen bills'. Doesn't make sense if they are panicking about having no money."
            },
            "ぐらいあるよ": {
                "nuanceExplanation": "❌ 'I have about 1000 yen (which is plenty)'. Contradicts 'Doushiyou'."
            }
        },
        "explanation": {
            "en": "The correct option is 'しかないよ'. Spoken prompt: (Audio) 'Payday for this month is still far away, but I ALREADY only have 1,000 yen in my wallet... What should I do!' Option 'だけあるよ' is incorrect because Sentence logic: 'Dake aru yo' means 'I proudly have exactly 1000 yen'. 'Shika nai' emphasizes the speaker's emotional distress that the amount is tragically small. Given 'Doushiyou!' (What do I do!), 'shika nai' is correct. Option 'ばかりだよ' is incorrect because Means 'It's full of thousand-yen bills'. Doesn't make sense if they are panicking about having no money. Option 'ぐらいあるよ' is incorrect because 'I have about 1000 yen (which is plenty)'. Contradicts 'Doushiyou'.",
            "ja": "正しい選択肢は「しかないよ」です。音声プロンプト: (音声) 「今月の給料日はまだ先ですが、財布にはすでに 1,000 円しかありません...どうしましょう!」選択肢「だけあるよ」は正しくありません。文のロジック: 「だけあるよ」は「私は誇らしげにちょうど 1000 円を持っています」を意味します。 「しかない」は、その額が悲劇的に少ないという話者の精神的苦痛を強調している。 「どうしよ！」を与えられました。 （どうしよう！）、「しかない」が正解です。選択肢「ばかりだよ」は「千円札がいっぱいだよ」という意味なので間違っています。お金がないことでパニックになっても意味がありません。選択肢「およそあるよ」は、「私は約1000円を持っています（十分です）」ので間違っています。 「同志よう」と矛盾する。"
        }
    },
    {
        "id": "n3_listen_041",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "ほど / くらい",
        "scenarioCategory": "daily_emotion",
        "audioKey": "voice_n3_listen_041",
        "japanese": "（音声）「昨日のマラソン大会、本当にきつかったよ。疲れて、もう一歩も（　　　）疲れた。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Yesterday's marathon was really tough. I was so tired that I ~ take another step.'\n\n[Choose the correct phrase]",
        "options": [
            "歩けないほど",
            "歩けないくらい",
            "歩けるほど",
            "歩くばかりに"
        ],
        "correct": "歩けないほど",
        "distractors": {
            "歩けないくらい": {
                "nuanceExplanation": "❌ 'Kurai' is usually for light estimation ('about'). For EXTREME situations comparing one extreme state to another ('to the extent that I couldn't even walk'), 'hodo' is strongly preferred and more natural in N3.",
                "followUpQuestion": {
                    "id": "n3_listen_041_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_041_followup",
                    "japanese": "（音声）「あのケーキ屋さん、いつも行列が（　　　）人気があるんだって。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'I heard that cake shop is so popular that there is always a line ~.'\n\n[Choose the correct phrase]",
                    "options": [
                        "できるほど",
                        "できるくらい",
                        "できるばかり",
                        "できるしか"
                    ],
                    "correct": "できるほど",
                    "distractors": {
                        "できるくらい": {
                            "nuanceExplanation": "❌ Again, describing an extreme example (a line forming) to show the HIGH DEGREE of popularity requires 'hodo'."
                        }
                    }
                }
            },
            "歩けるほど": {
                "nuanceExplanation": "❌ 'Tired to the extent that I CAN walk'. Contradicts being extremely tired."
            },
            "歩くばかりに": {
                "nuanceExplanation": "❌ Totally wrong grammar meaning 'simply because of walking, a terrible thing happened'."
            }
        },
        "explanation": {
            "en": "The correct option is '歩けないほど'. Spoken prompt: (Audio) 'Yesterday's marathon was really tough. I was so tired that I ~ take another step.' Option '歩けないくらい' is incorrect because 'Kurai' is usually for light estimation ('about'). For EXTREME situations comparing one extreme state to another ('to the extent that I couldn't even walk'), 'hodo' is strongly preferred and more natural in N3. Option '歩けるほど' is incorrect because 'Tired to the extent that I CAN walk'. Contradicts being extremely tired. Option '歩くばかりに' is incorrect because Totally wrong grammar meaning 'simply because of walking, a terrible thing happened'.",
            "ja": "正しい選択肢は「歩けないほど」です。音声プロンプト: (音声) 「昨日のマラソンは本当に大変でした。とても疲れていたので、もう一歩踏み出しました。」 「くらい」は通常、光の推定 (「約」) に使用されるため、オプション「歩けないくらい」は正しくありません。ある極端な状態を別の極端な状態と比較する極端な状況（「歩くことさえできないほど」）では、N3 では「ほど」が強く好まれ、より自然です。選択肢「歩けるほど」は「歩けるほど疲れた」なので間違っています。極度に疲れていることとは矛盾します。オプション「歩くばかりに」は間違っています。「ただ歩いているだけで、ひどいことが起こった」という意味の完全に間違った文法です。"
        }
    },
    {
        "id": "n3_listen_042",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "名詞修飾（の/な）",
        "scenarioCategory": "office_manner",
        "audioKey": "voice_n3_listen_042",
        "japanese": "（音声）「就職の面接の（　　　）、きちんとしたスーツを着ていかなければなりません。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) '~ a job interview, you must wear a proper suit.'\n\n[Choose the correct phrase]",
        "options": [
            "ときは",
            "なときは",
            "のときは",
            "にときは"
        ],
        "correct": "のときは",
        "distractors": {
            "ときは": {
                "nuanceExplanation": "❌ 'Toki' is a noun. When connecting a NOUN ('mensetsu') to another NOUN ('toki'), you absolutely MUST use the particle 'no'. 'Mensetsu toki' is a beginner's grammatical error.",
                "followUpQuestion": {
                    "id": "n3_listen_042_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_042_followup",
                    "japanese": "（音声）「道が（　　　）ときは、地下鉄で行ったほうが早いですよ。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'When the roads are ~, it's faster to go by subway.'\n\n[Choose the correct phrase]",
                    "options": [
                        "不便な",
                        "不便の",
                        "不便",
                        "不便だ"
                    ],
                    "correct": "不便な",
                    "distractors": {
                        "不便の": {
                            "nuanceExplanation": "❌ 'Fuben' is a NA-ADJECTIVE. When connecting a na-adjective to a noun ('toki'), you must use 'na', not 'no'."
                        }
                    }
                }
            },
            "なときは": {
                "nuanceExplanation": "❌ 'Mensetsu' is a noun, not a Na-adjective. You cannot use 'na' here."
            },
            "にときは": {
                "nuanceExplanation": "❌ Syntactically impossible."
            }
        },
        "explanation": {
            "en": "The correct option is 'のときは'. Spoken prompt: (Audio) '~ a job interview, you must wear a proper suit.' Option 'ときは' is incorrect because 'Toki' is a noun. When connecting a NOUN ('mensetsu') to another NOUN ('toki'), you absolutely MUST use the particle 'no'. 'Mensetsu toki' is a beginner's grammatical error. Option 'なときは' is incorrect because 'Mensetsu' is a noun, not a Na-adjective. You cannot use 'na' here. Option 'にときは' is incorrect because Syntactically impossible.",
            "ja": "正しい選択肢は「のときは」です。音声プロンプト: (音声) 「~ 就職面接では、適切なスーツを着なければなりません。」 「とき」は名詞なので、選択肢「ときは」は誤りです。名詞 (「めんせつ」) を別の名詞 (「とき」) に接続するときは、必ず助詞「の」を使用する必要があります。 「めんせつとき」は初心者の文法ミスです。 「めんせつ」は名詞であり、な形容詞ではないため、選択肢「なときは」は誤りです。ここでは「な」は使用できません。オプション「にときは」は構文的に不可能なので間違っています。"
        }
    },
    {
        "id": "n3_listen_043",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "お〜になる / お〜する",
        "scenarioCategory": "business_leave",
        "audioKey": "voice_n3_listen_043",
        "japanese": "（音声）「あ、鈴木部長。今日はもう（　　　）か？お疲れ様でした！」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Ah, General Manager Suzuki. Are you ~ already today? Thank you for your hard work!'\n\n[Choose the correct phrase]",
        "options": [
            "お帰りになります",
            "お帰りします",
            "帰らせられます",
            "お帰らせになります"
        ],
        "correct": "お帰りになります",
        "distractors": {
            "お帰りします": {
                "nuanceExplanation": "❌ VERY COMMON TRAP. 'O-(masu-stem)-suru' is HUMBLE language for your own actions (e.g. 'Watashi ga O-mochi shimasu'). You cannot use it for the boss. You MUST use the HONORIFIC form 'O-(masu-stem)-ni naru' -> 'O-kaeri ni narimasu'.",
                "followUpQuestion": {
                    "id": "n3_listen_043_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_043_followup",
                    "japanese": "（音声）「（社長に対し）社長、明日の会議の資料は、私が後で（　　　）。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) '(To the President) President, ~ the documents for tomorrow's meeting later.'\n\n[Choose the correct phrase]",
                    "options": [
                        "お届けします",
                        "お届けになります",
                        "お届かせになります",
                        "届けられます"
                    ],
                    "correct": "お届けします",
                    "distractors": {
                        "お届けになります": {
                            "nuanceExplanation": "❌ The action ('todokeru') is being done by YOU. You must use HUMBLE language ('O-todoke shimasu'). 'O-todoke ni narimasu' elevates yourself to the level of the President."
                        }
                    }
                }
            },
            "帰らせられます": {
                "nuanceExplanation": "❌ Causative-passive. 'Are you being forced to go home?'"
            },
            "お帰らせになります": {
                "nuanceExplanation": "❌ Broken grammar mixing honorific and causative."
            }
        },
        "explanation": {
            "en": "The correct option is 'お帰りになります'. Spoken prompt: (Audio) 'Ah, General Manager Suzuki. Are you ~ already today? Thank you for your hard work!' Option 'お帰りします' is incorrect because VERY COMMON TRAP. 'O-(masu-stem)-suru' is HUMBLE language for your own actions (e.g. 'Watashi ga O-mochi shimasu'). You cannot use it for the boss. You MUST use the HONORIFIC form 'O-(masu-stem)-ni naru' -> 'O-kaeri ni narimasu'. Option '帰らせられます' is incorrect because Causative-passive. 'Are you being forced to go home?' Option 'お帰らせになります' is incorrect because Broken grammar mixing honorific and causative.",
            "ja": "正しい選択肢は「お帰りになります」です。音声プロンプト: (音声) 「ああ、鈴木ゼネラルマネージャー。もう今日は～ですか？お疲れ様でした！』非常に一般的なトラップのため、オプション「お帰りします」は間違っています。 「お（ます幹）する」は自分自身の行動に対する謙虚な言葉です（例：「私がお持ちです」）。ボスには使えません。 「お（ます幹）になります」→「おかえりになります」の敬語を必ず使用してください。オプション「帰らせられます」は使役-受動的なため間違っています。 「強制的に家に帰らされてるんですか？」オプション「お帰らせになります」は、敬語と使役が混在している文法が壊れているため、正しくありません。"
        }
    },
    {
        "id": "n3_listen_044",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "間に / 間",
        "scenarioCategory": "daily_travel",
        "audioKey": "voice_n3_listen_044",
        "japanese": "（音声）「昨日、私がシャワーを浴びている（　　　）、田中さんから電話がかかってきていたみたい。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Yesterday, ~ I was taking a shower, it seems Mr. Tanaka called.'\n\n[Choose the correct phrase]",
        "options": [
            "間に",
            "間",
            "うちに",
            "最中に"
        ],
        "correct": "間に",
        "distractors": {
            "間": {
                "nuanceExplanation": "❌ 'Aida' implies a continuous state that lasted the ENTIRE duration of the shower. A phone call is a momentary event that happens at a SPECIFIC POINT within that duration. You must use 'Aida-NI'.",
                "followUpQuestion": {
                    "id": "n3_listen_044_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_044_followup",
                    "japanese": "（音声）「夏休みの（　　　）、ずっと実家のレストランを手伝っていました。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) '~ the summer vacation, I was helping out at my family's restaurant the whole time.'\n\n[Choose the correct phrase]",
                    "options": [
                        "間",
                        "間に",
                        "最中",
                        "ままに"
                    ],
                    "correct": "間",
                    "distractors": {
                        "間に": {
                            "nuanceExplanation": "❌ Here, 'Zutto' (continuously) indicates the action lasted the ENTIRE duration of the summer vacation. There is no specific 'point in time' interruption. Therefore, you must use 'Aida'."
                        }
                    }
                }
            },
            "うちに": {
                "nuanceExplanation": "❌ 'Uchi-ni' usually implies 'before the state changes' (e.g. before it gets cold). While similar to 'aida-ni', 'aida-ni' is grammatically more precise for a pure timeframe boundary."
            },
            "最中に": {
                "nuanceExplanation": "❌ Possible, but 'Saichu ni' strongly emphasizes the 'very middle' of a high-focus action. 'Aida ni' is the standard N3 grammar point contrasted with 'Aida'."
            }
        },
        "explanation": {
            "en": "The correct option is '間に'. Spoken prompt: (Audio) 'Yesterday, ~ I was taking a shower, it seems Mr. Tanaka called.' Option '間' is incorrect because 'Aida' implies a continuous state that lasted the ENTIRE duration of the shower. A phone call is a momentary event that happens at a SPECIFIC POINT within that duration. You must use 'Aida-NI'. Option 'うちに' is incorrect because 'Uchi-ni' usually implies 'before the state changes' (e.g. before it gets cold). While similar to 'aida-ni', 'aida-ni' is grammatically more precise for a pure timeframe boundary. Option '最中に' is incorrect because Possible, but 'Saichu ni' strongly emphasizes the 'very middle' of a high-focus action. 'Aida ni' is the standard N3 grammar point contrasted with 'Aida'.",
            "ja": "正しいオプションは「その間」です。音声プロンプト: (音声) 「昨日、〜シャワーを浴びていたら、田中さんから電話があったようです。」オプション「間」は、「アイダ」がシャワーの継続時間全体にわたって継続した状態を暗示しているため、正しくありません。電話は、その期間内の特定の時点で発生する瞬間的なイベントです。 「Aida-NI」を使用する必要があります。オプション「うちに」は、通常、「うちに」は「状態が変化する前」（例：寒くなる前）を意味するため、誤りです。 「aida-ni」と似ていますが、文法的には「aida-ni」の方が純粋な時間枠の境界としてはより正確です。選択肢「最中に」は可能であるため間違っていますが、「最高に」は集中力の高いアクションの「真ん中」を強く強調しています。 「あいだに」は、「あいだ」と対比される標準 N3 文法事項です。"
        }
    },
    {
        "id": "n3_listen_045",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "〜に / 〜ために",
        "scenarioCategory": "daily_shopping",
        "audioKey": "voice_n3_listen_045",
        "japanese": "（音声）「ちょっとコンビニまで、ジュースを（　　　）行ってくるね。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'I'm going to the convenience store for a bit ~ juice.'\n\n[Choose the correct phrase]",
        "options": [
            "買いに",
            "買うために",
            "買うのに",
            "買って"
        ],
        "correct": "買いに",
        "distractors": {
            "買うために": {
                "nuanceExplanation": "❌ With the verb 'Iku' (to go) expressing the intention of a simple daily action, using the MASU-STEM + 'NI' (Kai ni iku) is the most natural expression. Using 'Kau tame-ni' (For the grand purpose of buying) sounds exaggerated and robotic for a quick convenience store trip.",
                "followUpQuestion": {
                    "id": "n3_listen_045_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_045_followup",
                    "japanese": "（音声）「日本のアニメについて深く（　　　）、東京の大学院へ行くことにしました。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) '~ deeply study Japanese anime, I decided to go to a graduate school in Tokyo.'\n\n[Choose the correct phrase]",
                    "options": [
                        "研究するために",
                        "研究しに",
                        "研究するのに",
                        "研究して"
                    ],
                    "correct": "研究するために",
                    "distractors": {
                        "研究しに": {
                            "nuanceExplanation": "❌ For a major life decision or a highly formal/abstract goal ('Kenkyuu-suru'), 'Tame-ni' fits perfectly. 'Kenkyuu-shi-ni' sounds too casual, like popping over to a friend's house to study."
                        }
                    }
                }
            },
            "買うのに": {
                "nuanceExplanation": "❌ 'No ni' is used for utility/purpose ('This knife is used for cutting'), NOT for travel intentions."
            },
            "買って": {
                "nuanceExplanation": "❌ 'Katte iku' means 'I will buy it, AND THEN go (somewhere else)'. Usually you go first to buy it."
            }
        },
        "explanation": {
            "en": "The correct option is '買いに'. Spoken prompt: (Audio) 'I'm going to the convenience store for a bit ~ juice.' Option '買うために' is incorrect because With the verb 'Iku' (to go) expressing the intention of a simple daily action, using the MASU-STEM + 'NI' (Kai ni iku) is the most natural expression. Using 'Kau tame-ni' (For the grand purpose of buying) sounds exaggerated and robotic for a quick convenience store trip. Option '買うのに' is incorrect because 'No ni' is used for utility/purpose ('This knife is used for cutting'), NOT for travel intentions. Option '買って' is incorrect because 'Katte iku' means 'I will buy it, AND THEN go (somewhere else)'. Usually you go first to buy it.",
            "ja": "正しい選択肢は「買いに」です。音声プロンプト: (音声) 「ちょっとコンビニに行くんです～ジュース。」オプション「買うために」は正しくありません。単純な日常の行動の意図を表す動詞「行く」では、MASU-STEM + 'NI' (買に行く) を使用するのが最も自然な表現です。 「買うという壮大な目的のために」を使うと、ちょっとコンビニに行くのに大袈裟で機械的に聞こえます。オプション「買うのに」は不正確です。「いいえ」は旅行の目的ではなく実用性/目的 (「このナイフは切るために使用されます」) に使用されます。 「買って」という選択肢は、「勝手に行く」は「それを買ってから（どこかに）行く」という意味なので間違っています。通常、最初にそれを購入します。"
        }
    },
    {
        "id": "n3_listen_046",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "状態と変化の混同（なります）",
        "scenarioCategory": "restaurant_keigo",
        "audioKey": "voice_n3_listen_046",
        "japanese": "（音声）「（レストランの店員）お待たせいたしました。こちら、ご注文のハンバーグ（　　　）。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) '(Restaurant Staff) Thank you for waiting. Here ~ the hamburger you ordered.'\n\n[Choose the correct phrase]",
        "options": [
            "でございます",
            "になります",
            "にします",
            "となっております"
        ],
        "correct": "でございます",
        "distractors": {
            "になります": {
                "nuanceExplanation": "❌ 'Ni narimasu' implies a 'change of state' (e.g. The egg BECOMES a chick). A hamburger does not 'become' a hamburger on the table; it IS a hamburger. 'Ni narimasu' is famously incorrect 'baito-keigo' (part-timer Japanese). You must use 'De gozaimasu' (polite form of 'Desu').",
                "followUpQuestion": {
                    "id": "n3_listen_046_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_046_followup",
                    "japanese": "（音声）「（レストランの店員）ご注文はオムライスですね。セットのドリンクは、コーヒーと紅茶、どちら（　　　）か？」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) '(Restaurant Staff) Your order is Omurice. As for the set drink, which will you choose, coffee or tea?'\n\n[Choose the correct phrase]",
                    "options": [
                        "になさいます",
                        "でございます",
                        "におなりになります",
                        "になります"
                    ],
                    "correct": "になさいます",
                    "distractors": {
                        "でございます": {
                            "nuanceExplanation": "❌ Now you are asking the customer to CHOOSE (make a decision). You cannot use 'De gozaimasu' (status). You must use the honorific form of 'Suru' (to decide on), which is 'Nassaimasu' ('Ni nassaimasu-ka')."
                        }
                    }
                }
            },
            "にします": {
                "nuanceExplanation": "❌ 'Ni shimasu' means 'I (the speaker) will decide on this'. The waiter doesn't decide the customer's food."
            },
            "となっております": {
                "nuanceExplanation": "❌ 'To natte orimasu' implies a standing rule or systemic outcome. Very weird to present food this way."
            }
        },
        "explanation": {
            "en": "The correct option is 'でございます'. Spoken prompt: (Audio) '(Restaurant Staff) Thank you for waiting. Here ~ the hamburger you ordered.' Option 'になります' is incorrect because 'Ni narimasu' implies a 'change of state' (e.g. The egg BECOMES a chick). A hamburger does not 'become' a hamburger on the table; it IS a hamburger. 'Ni narimasu' is famously incorrect 'baito-keigo' (part-timer Japanese). You must use 'De gozaimasu' (polite form of 'Desu'). Option 'にします' is incorrect because 'Ni shimasu' means 'I (the speaker) will decide on this'. The waiter doesn't decide the customer's food. Option 'となっております' is incorrect because 'To natte orimasu' implies a standing rule or systemic outcome. Very weird to present food this way.",
            "ja": "The correct option is 'でございます'.音声プロンプト: (音声) '(レストランスタッフ) お待たせいたしました。 Here ~ the hamburger you ordered.' 「になります」は「状態の変化」を暗示しているため、「になります」は誤りです（例：卵がひよこになります）。ハンバーガーはテーブルの上でハンバーガー「になる」わけではありません。それはハンバーガーです。 「になります」は「バイト敬語」（パートタイマーの日本語）の間違いとして有名です。 「です」の丁寧語を必ず使用してください。 「にします」は「私（話者）がこれを決定します」という意味なので、選択肢「にします」は誤りです。 The waiter doesn't decide the customer's food.選択肢「となっております」は、「となっております」が永続的なルールや体系的な結果を暗示しているため、誤りです。 Very weird to present food this way."
        }
    },
    {
        "id": "n3_listen_047",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "使役＋もらう",
        "scenarioCategory": "office_permission",
        "audioKey": "voice_n3_listen_047",
        "japanese": "（音声）「部長、少し熱があるので、今日は早く（　　　）よろしいでしょうか。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Manager, I have a slight fever, so is it alright if I ~ early today?'\n\n[Choose the correct phrase]",
        "options": [
            "帰らせてもらって",
            "帰ってあげて",
            "帰られて",
            "帰ってもらって"
        ],
        "correct": "帰らせてもらって",
        "distractors": {
            "帰ってもらって": {
                "nuanceExplanation": "❌ 'Kaette-morau' means 'I receive the favor of YOU going home'. You are telling the boss to go home! You must use Causative + Morau: 'Kaer-ase-te morau' (I receive the favor of YOU ALLOWING ME to go home).",
                "followUpQuestion": {
                    "id": "n3_listen_047_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_047_followup",
                    "japanese": "（音声）「（客に）申し訳ありませんが、店内でのカメラの撮影はご遠慮（　　　）おります。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) '(To customer) We are very sorry, but we ask that you kindly refrain from taking photos inside the store.'\n\n[Choose the correct phrase]",
                    "options": [
                        "いただいて",
                        "させて",
                        "させていただいて",
                        "されて"
                    ],
                    "correct": "いただいて",
                    "distractors": {
                        "させていただいて": {
                            "nuanceExplanation": "❌ 'Sasete itadaku' means 'WE will humbly do it'. But you want the CUSTOMER to refrain ('enryo suru'). You must simply use 'Enryo shite-itadaku' (We receive the favor of YOU refraining)."
                        }
                    }
                }
            },
            "帰ってあげて": {
                "nuanceExplanation": "❌ 'Give the favor of me going home'. Sounds incredibly arrogant."
            },
            "帰られて": {
                "nuanceExplanation": "❌ Passive/Honorific. 'Boss, are you going home?' Doesn't fit asking for permission for yourself."
            }
        },
        "explanation": {
            "en": "The correct option is '帰らせてもらって'. Spoken prompt: (Audio) 'Manager, I have a slight fever, so is it alright if I ~ early today?' Option '帰ってもらって' is incorrect because 'Kaette-morau' means 'I receive the favor of YOU going home'. You are telling the boss to go home! You must use Causative + Morau: 'Kaer-ase-te morau' (I receive the favor of YOU ALLOWING ME to go home). Option '帰ってあげて' is incorrect because 'Give the favor of me going home'. Sounds incredibly arrogant. Option '帰られて' is incorrect because Passive/Honorific. 'Boss, are you going home?' Doesn't fit asking for permission for yourself.",
            "ja": "正しい選択肢は「帰らせてもらって」です。音声プロンプト: (音声) 「マネージャー、少し熱があるので、今日は早めに行っても大丈夫ですか?」 「帰ってもらって」という選択肢は、「Kaette-morau」が「家に帰るという好意を受け取ります」を意味するため、間違っています。 You are telling the boss to go home!使役 + モラウを使用する必要があります: 'Kaer-ase-te morau' (私は家に帰ることを許可してくれるあなたの好意を受けています)。選択肢「帰ってください」は「家に帰ることをよろしくお願いします」なので間違っています。 Sounds incredibly arrogant.オプション「帰られて」は受身/敬語のため正しくありません。 'Boss, are you going home?' Doesn't fit asking for permission for yourself."
        }
    },
    {
        "id": "n3_listen_048",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "受身と授受の助詞",
        "scenarioCategory": "school_praise",
        "audioKey": "voice_n3_listen_048",
        "japanese": "（音声）「（友達に）ねえ聞いて！今日、作文のコンクールで入賞して、先生『が』みんなの前ですごく（　　　）んだよ！」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) '(To a friend) Hey, listen! Today, I won a prize in the essay contest, and the teacher ~ me a lot in front of everyone!'\n\n[Choose the correct phrase]",
        "options": [
            "ほめてくれた",
            "ほめられた",
            "ほめてもらった",
            "ほめさせてくれた"
        ],
        "correct": "ほめてくれた",
        "distractors": {
            "ほめられた": {
                "nuanceExplanation": "❌ Look closely at the particle! 'Sensei GA' (The teacher is the subject). Passive ('Homerareta') requires 'Sensei NI' (BY the teacher). Since the teacher is the subject doing the action for you, you must use 'Homete-kureta' (The teacher kindly praised me).",
                "followUpQuestion": {
                    "id": "n3_listen_048_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_048_followup",
                    "japanese": "（音声）「（友達に）ねえ聞いて！今日、作文のコンクールで入賞して、先生『に』みんなの前ですごく（　　　）んだよ！」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) '(To a friend) Hey, listen! Today, I won a prize in the essay contest, and I ~ a lot in front of everyone BY the teacher!'\n\n[Choose the correct phrase]",
                    "options": [
                        "ほめられた",
                        "ほめてくれた",
                        "ほめさせてくれた",
                        "ほんであげた"
                    ],
                    "correct": "ほめられた",
                    "distractors": {
                        "ほめてくれた": {
                            "nuanceExplanation": "❌ Now the particle is 'Sensei NI' (BY the teacher). Because the teacher is the agent acting UPON you, you must use the passive voice 'Homerareta'."
                        }
                    }
                }
            },
            "ほめてもらった": {
                "nuanceExplanation": "❌ 'Homete-moratta' requires the particle 'Ni' or 'Kara' for the teacher as the giver. 'Sensei GA' makes it incorrect."
            },
            "ほめさせてくれた": {
                "nuanceExplanation": "❌ 'Allowed me to praise them'. You didn't praise the teacher."
            }
        },
        "explanation": {
            "en": "The correct option is 'ほめてくれた'. Spoken prompt: (Audio) '(To a friend) Hey, listen! Today, I won a prize in the essay contest, and the teacher ~ me a lot in front of everyone!' Option 'ほめられた' is incorrect because Look closely at the particle! 'Sensei GA' (The teacher is the subject). Passive ('Homerareta') requires 'Sensei NI' (BY the teacher). Since the teacher is the subject doing the action for you, you must use 'Homete-kureta' (The teacher kindly praised me). Option 'ほめてもらった' is incorrect because 'Homete-moratta' requires the particle 'Ni' or 'Kara' for the teacher as the giver. 'Sensei GA' makes it incorrect. Option 'ほめさせてくれた' is incorrect because 'Allowed me to praise them'. You didn't praise the teacher.",
            "ja": "正しい選択肢は「ほめられた」です。音声プロンプト: (音声) 「(友人に) ねえ、聞いて!今日は作文コンテストで賞を取って、先生がみんなの前でたくさん褒めてくれました！」選択肢「ほめられた」は正しくありません。助詞をよく見てください! 「先生が」（先生が主体）。受動態（「ほめられた」）には「先生に」（BY 先生）が必要です。先生はあなたの代わりに行動をする主体なので、必ず「ほめてくれた」（先生が優しく褒めてくれました）を使わなければなりません。選択肢「ほめてもらった」は、「ほめてモラッタ」では、贈り主として教師を表す助詞「に」または「から」が必要なので、正しくありません。 「先生が」では間違いになります。選択肢「ほめさせてくれた」は「褒めさせてもらった」なので間違っています。あなたは先生を褒めませんでした。"
        }
    },
    {
        "id": "n3_listen_049",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "はずがない / わけがない",
        "scenarioCategory": "daily_rumor",
        "audioKey": "voice_n3_listen_049",
        "japanese": "（音声）「山田さんが会社の金を盗んだって噂、聞いた？絶対に嘘だよ。あの真面目な山田さんが、そんなこと（　　　）よ！」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) 'Did you hear the rumor that Mr. Yamada stole company money? It's definitely a lie. There's no way that serious Mr. Yamada would ~!'\n\n[Choose the correct phrase]",
        "options": [
            "するわけがない",
            "しないわけがない",
            "するはずがある",
            "しないはずだ"
        ],
        "correct": "するわけがない",
        "distractors": {
            "しないわけがない": {
                "nuanceExplanation": "❌ Double negative trap. 'Shinai' (Not do) + 'Wake ga nai' (There's no reason). It translates to 'There's no reason he WOULDN'T do it' (Meaning he definitely did it). The speaker says he's serious and it's a lie. You need 'SURU wake ga nai' (There's no reason he WOULD do it).",
                "followUpQuestion": {
                    "id": "n3_listen_049_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_049_followup",
                    "japanese": "（音声）「山田くん、毎日5時間もゲームしてるから、明日のテストなんて（　　　）よ。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) 'Yamada-kun is playing video games for 5 hours every day, so there's no way he can pass tomorrow's test.'\n\n[Choose the correct phrase]",
                    "options": [
                        "合格するはずがない",
                        "合格しないはずがない",
                        "合格するわけだ",
                        "合格しないわけだ"
                    ],
                    "correct": "合格するはずがない",
                    "distractors": {
                        "合格しないはずがない": {
                            "nuanceExplanation": "❌ Another double negative ('Shinai hazu ga nai' = 'He will definitely pass'). Since he's playing games all day, there is negative expectation. 'Goukaku-suru hazu ga nai' is correct."
                        }
                    }
                }
            },
            "するはずがある": {
                "nuanceExplanation": "❌ Meaning 'There's a logical reason he did it'. Completely contradicts the speaker defending him."
            },
            "しないはずだ": {
                "nuanceExplanation": "❌ Means 'Logically he probably didn't'. Too weak compared to the strong emotional defense of 'Zettai ni uso da yo' (It's definitely a lie). 'Wake ga nai' is much stronger."
            }
        },
        "explanation": {
            "en": "The correct option is 'するわけがない'. Spoken prompt: (Audio) 'Did you hear the rumor that Mr. Yamada stole company money? It's definitely a lie. There's no way that serious Mr. Yamada would ~!' Option 'しないわけがない' is incorrect because Double negative trap. 'Shinai' (Not do) + 'Wake ga nai' (There's no reason). It translates to 'There's no reason he WOULDN'T do it' (Meaning he definitely did it). The speaker says he's serious and it's a lie. You need 'SURU wake ga nai' (There's no reason he WOULD do it). Option 'するはずがある' is incorrect because Meaning 'There's a logical reason he did it'. Completely contradicts the speaker defending him. Option 'しないはずだ' is incorrect because Means 'Logically he probably didn't'. Too weak compared to the strong emotional defense of 'Zettai ni uso da yo' (It's definitely a lie). 'Wake ga nai' is much stronger.",
            "ja": "正しい選択肢は「するわけがない」です。音声プロンプト: (音声) 「山田さんが会社のお金を盗んだという噂を聞きましたか?」それは間違いなく嘘です。そんな真面目な山田さんがそんなことするわけないよ～！』二重否定トラップのため、オプション「しないわけがない」は正しくありません。 「しない」＋「わけがない」。これは、「彼がそれをしない理由はない」（彼は間違いなくそれをしたという意味）と訳されます。発言者は本気だと言っているが、それは嘘だ。 「するわけがない」が必要です。選択肢「するはずがある」は「彼がそれをしたのには論理的な理由がある」という意味なので間違っています。彼を擁護する発言者と完全に矛盾しています。オプション「しないはずだ」は「論理的に彼はおそらくそうしなかった」という意味なので間違っています。 「絶対に嘘だよ」の強固な感情防御に比べて弱すぎる。 「わけがない」の方がずっと強いです。"
        }
    },
    {
        "id": "n3_listen_050",
        "type": "grammar_adaptive",
        "category": "listening",
        "baseGrammar": "使役受身謙譲複合",
        "scenarioCategory": "business_apology",
        "audioKey": "voice_n3_listen_050",
        "japanese": "（音声）「（取引先の社長に対して）本日は、渋滞のため予定の時刻に遅れてしまい、社長を長時間（　　　）、誠に申し訳ございませんでした。」\n\n【正しい言葉を選んでください】",
        "english": "(Audio) '(To a client company's President) Today, due to a traffic jam, I was late for the scheduled time and ~ the President wait for a long time. I am truly sorry.'\n\n[Choose the correct phrase]",
        "options": [
            "待たせてしまって",
            "待たされてしまって",
            "待たれてしまって",
            "待っていただいて"
        ],
        "correct": "待たせてしまって",
        "distractors": {
            "待たされてしまって": {
                "nuanceExplanation": "❌ 'Matasarete' (Causative-Passive) means 'I was FORCED to wait'. But YOU made the President wait! You must use Causative ('Tending to make someone do') -> 'Matasete shimatte'. It's the ultimate boss battle of N3 Japanese particle vectors.",
                "followUpQuestion": {
                    "id": "n3_listen_050_followup",
                    "type": "grammar_recovery",
                    "audioKey": "voice_n3_listen_050_followup",
                    "japanese": "（音声）「（社長が社員に対して）君たち、今日は素晴らしいプレゼンだったよ。おかげで良い契約が取れて、私にとても良い思いを（　　　）ね。ありがとう。」\n\n【正しい言葉を選んでください】",
                    "english": "(Audio) '(President to employees) You guys, today's presentation was wonderful. Thanks to you, we got a good contract, and you ~ have a very good feeling. Thank you.'\n\n[Choose the correct phrase]",
                    "options": [
                        "させてくれた",
                        "させられた",
                        "してくれた",
                        "されてくれた"
                    ],
                    "correct": "させてくれた",
                    "distractors": {
                        "させられた": {
                            "nuanceExplanation": "❌ If the President says 'Saserareta' (Causative-Passive), he means 'I was forced to feel good against my will' (annoyed). To thank someone for causing a good feeling, use 'Sasete kureta' (You allowed/made me experience it kindly)."
                        }
                    }
                }
            },
            "待たれてしまって": {
                "nuanceExplanation": "❌ 'Matarete' (Passive/Honorific) 'The president waited'. While technically honoring his action, 'matasete' takes responsibility for CAUSING him to wait, which is mandatory in a business apology."
            },
            "待っていただいて": {
                "nuanceExplanation": "❌ 'Matte itadaite moushiwake gozaimasen' translates literally to 'I am sorry that I received the favor of you waiting.' Usually, 'O-matase shite / Matasete shimatte' is the standard apology."
            }
        },
        "explanation": {
            "en": "The correct option is '待たせてしまって'. Spoken prompt: (Audio) '(To a client company's President) Today, due to a traffic jam, I was late for the scheduled time and ~ the President wait for a long time. I am truly sorry.' Option '待たされてしまって' is incorrect because 'Matasarete' (Causative-Passive) means 'I was FORCED to wait'. But YOU made the President wait! You must use Causative ('Tending to make someone do') -> 'Matasete shimatte'. It's the ultimate boss battle of N3 Japanese particle vectors. Option '待たれてしまって' is incorrect because 'Matarete' (Passive/Honorific) 'The president waited'. While technically honoring his action, 'matasete' takes responsibility for CAUSING him to wait, which is mandatory in a business apology. Option '待っていただいて' is incorrect because 'Matte itadaite moushiwake gozaimasen' translates literally to 'I am sorry that I received the favor of you waiting.' Usually, 'O-matase shite / Matasete shimatte' is the standard apology.",
            "ja": "正しいオプションは「待ってて」です。音声プロンプト: (音声) '(顧客企業の社長に) 今日は、交通渋滞のせいで、予定の時間に遅れてしまい、～社長は長い間待っています。本当にごめんなさい。』オプション「待たされてしまって」は、「またされて」（使役-受動態）が「待たされることを強いられた」という意味なので、正しくありません。しかし、あなたは大統領を待たせました！使役（「～させようとする」）→「またせてしまい」を使わなければなりません。 N3日本語粒子ベクトルの究極のボス戦です。選択肢「待ってもらって」は「またされて」（受身・尊敬語）「社長は待ってくれた」なので誤りです。形式的には彼の行動を尊重しながらも、「またせて」は彼を待たせた責任を負いますが、これはビジネス上の謝罪では必須です。 「待っていただいて」という選択肢は、「お待ちいただいておりますのでございます」は直訳すると「お待ちいただいておりますのに申し訳ありません」という意味になるため、誤りです。通常、「おまたせして/またせてしまい」が標準的な謝罪です。"
        }
    }
];
