// TOEIC Target 500 Part 7 Data (Enriched Edition)
// 5 passages × 1 question = 5 questions with high-quality adaptive follow-ups

export const part7_unit1 = [
    {
        id: 'toeic_500_p7_001',
        type: 'toeic_part7',
        passage: 'To: All Staff\nFrom: Building Management\nSubject: Water Shut-off\n\nPlease be advised that the water supply in the building will be temporarily shut off tomorrow morning from 9:00 AM to 11:00 AM. This is necessary to repair a leaking pipe on the second floor. The restrooms will not be available during this time. We apologize for the inconvenience and appreciate your cooperation.',
        questions: [
            {
                q_id: 'q1',
                question: 'Why will the water be shut off?',
                options: ['To clean the restrooms', 'To fix a leaking pipe', 'To upgrade the system', 'To reduce water costs'],
                correct: 'To fix a leaking pipe',
                evidence_highlight: 'repair a leaking pipe',
                hint: '💡 「This is necessary to (これは〜のために必要です)」の後ろの理由を探しましょう。',
                explanation: '「This is necessary to...（これは〜するために必要です）」の後に注目します！「2階の水漏れしているパイプを修理するため（to repair a leaking pipe）」と書いてありますね。',
                distractors: {
                    'To clean the restrooms': {
                        customMessage: "🚨 誤答です！レストルーム（お手洗い）は今回の断水中に「利用できなくなる（will not be available）」と記載されていますが、断水の「理由」ではありません。断水の理由は pipe の修理です。",
                        followUpQuestion: {
                            id: "toeic_500_p7_f_001_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The technician arrived early ------- the broken air conditioner in the main lobby.",
                            options: ["repair", "repairs", "to repair", "repairing"],
                            correct: "to repair",
                            translation: "技術者はメインロビーの壊れたエアコンを修理するために早く到着しました。",
                            explanation: "「〜するために（目的）」を表すには、不定詞の to + 動詞の原形 (to repair) を使うのが適切です！",
                            hint: {
                                focus: "👀 着眼点: 文全体の意味（〜するために到着した）に注目！",
                                rule: "📚 ルール: 『to + 動詞の原形』で「〜するために」という目的を表す副詞的用法を作ることができます。"
                            }
                        }
                    },
                    'To upgrade the system': {
                        customMessage: "🚨 誤答です！本文には「システムをアップグレードするため（To upgrade the system）」という記述はありません。「漏れているパイプの修理（repair a leaking pipe）」が明確な理由です。",
                        followUpQuestion: {
                            id: "toeic_500_p7_f_001_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "It is necessary ------- the security software regularly to protect corporate data.",
                            options: ["update", "updates", "to update", "updating"],
                            correct: "to update",
                            translation: "企業のデータを保護するためには、セキュリティソフトウェアを定期的にアップデートすることが必要です。",
                            explanation: "「It is necessary to + 動詞の原形（〜することが必要だ）」という形式主語の構文です。したがって to update が正解です！",
                            hint: {
                                focus: "👀 着眼点: 文頭の『It is necessary』に注目！",
                                rule: "📚 ルール: 『It is necessary to do』で「〜することが必要である」という頻出構文になります。"
                            }
                        }
                    }
                }
            }
        ]
    },
    {
        id: 'toeic_500_p7_002',
        type: 'toeic_part7',
        passage: 'Chat Message\n\nSarah [8:45 AM]: Hi Mark, I missed my usual bus and am going to be about 20 minutes late for the morning meeting. \nMark [8:47 AM]: No problem. I’ll let the team know. By the way, did you finish the sales report?\nSarah [8:50 AM]: Yes, I emailed it to you last night. \nMark [8:52 AM]: Got it. Thanks!',
        questions: [
            {
                q_id: 'q1',
                question: 'Why is Sarah going to be late?',
                options: ['She is sick.', 'She is finishing a report.', 'She missed her bus.', 'She has another meeting.'],
                correct: 'She missed her bus.',
                evidence_highlight: 'I missed my usual bus',
                hint: '💡 Sarahが一番最初のメッセージ（8:45 AM）で「遅れる理由」をどう説明しているか探しましょう。',
                explanation: '8:45 AM の最初のメッセージで、Sarahは「いつものバスに乗り遅れちゃった（I missed my usual bus）」と遅刻する理由を伝えていますね！',
                distractors: {
                    'She is finishing a report.': {
                        customMessage: "🚨 誤答です！レポート（sales report）については、Markから「終わった？」と聞かれ、Sarahは「昨晩メールした（emailed it to you last night）」と答えています。すでに終わっているため、これが遅刻の理由ではありません。",
                        followUpQuestion: {
                            id: "toeic_500_p7_f_002_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Mr. Jones requested that we finish ------- the financial statements by tomorrow afternoon.",
                            options: ["prepare", "to prepare", "preparing", "prepared"],
                            correct: "preparing",
                            translation: "ジョーンズ氏は、私たちが明日の午後までに財務諸表の作成を終えるよう求めました。",
                            explanation: "動詞 finish の後ろには、目的語として動名詞（-ing形）を置く必要があります！したがって preparing が正解です。",
                            hint: {
                                focus: "👀 着眼点: 動詞『finish』に注目！",
                                rule: "📚 ルール: 動詞 finish は、後ろに動名詞（-ing）のみを目的語として取る動詞（メガフェプス/MEGAPEPS）の1つです。"
                            }
                        }
                    },
                    'She is sick.': {
                        customMessage: "🚨 誤答です！本文にSarahが体調不良（sick）であるという記述はありません。バスに乗り遅れた（missed her bus）ことが遅刻の原因です。",
                        followUpQuestion: {
                            id: "toeic_500_p7_f_002_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Because Ms. Gable was ------- yesterday, Mr. Smith conducted the orientation in her place.",
                            options: ["illness", "ill", "illly", "illnesses"],
                            correct: "ill",
                            translation: "ゲーブルさんが昨日体調不良だったため、代わりにスミス氏がオリエンテーションを行いました。",
                            explanation: "was (be動詞) の後ろで主格補語となる「形容詞」が必要です。ill（病気で、体調が悪い）が形容詞なので正解です。illness は名詞です。",
                            hint: {
                                focus: "👀 着眼点: 空所の前の be動詞『was』および接続詞 Because の節に注目！",
                                rule: "📚 ルール: 『be + 形容詞』で主語の状態を表します。ill は「病気の、気分の悪い」という形容詞です。"
                            }
                        }
                    }
                }
            }
        ]
    },
    {
        id: 'toeic_500_p7_003',
        type: 'toeic_part7',
        passage: 'From: Customer Service <support@freshgroceries.com>\nTo: John Smith <jsmith@email.com>\nSubject: Your recent order\n\nDear Mr. Smith,\n\nWe are writing to inform you that your grocery delivery scheduled for today at 3:00 PM will be delayed. Due to heavy traffic on Main Street, our driver is running behind schedule. Your groceries should arrive by 4:30 PM. We have added a $10 credit to your account for your next purchase as an apology.',
        questions: [
            {
                q_id: 'q1',
                question: 'What is the company offering to Mr. Smith?',
                options: ['A free grocery delivery', 'A $10 credit', 'A refund for his order', 'A discount coupon'],
                correct: 'A $10 credit',
                evidence_highlight: 'added a $10 credit to your account',
                hint: '💡 お詫び（as an apology）として何を追加した(added)かを探しましょう。',
                explanation: 'メールの最後にある「as an apology（お詫びとして）」の後ろの表現を見つけましょう！「10ドルのクレジットをアカウントに追加しました（added a $10 credit）」と書いてありますね。',
                distractors: {
                    'A free grocery delivery': {
                        customMessage: "🚨 誤答です！配達（delivery）が遅れる（delayed）ことは述べられていますが、配達を無料に（free）にするという申し出はありません。お詫びはアカウントへの $10 クレジット付与です。",
                        followUpQuestion: {
                            id: "toeic_500_p7_f_003_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "For orders over $50, the company guarantees free ------- to any residential address.",
                            options: ["delivery", "deliver", "delivered", "delivers"],
                            correct: "delivery",
                            translation: "50ドル以上のご注文について、当社はいかなる個人宅住所へも無料配送を保証します。",
                            explanation: "形容詞 free の後ろなので名詞が必要です。delivery（配達）が名詞なので正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の形容詞『free』に注目！",
                                rule: "📚 ルール: 形容詞の後ろには名詞を置きます。delivery（配達）は名詞、deliver（配達する）は動詞です。"
                            }
                        }
                    },
                    'A discount coupon': {
                        customMessage: "🚨 誤答です！割引クーポン（discount coupon）ではなく、アカウントに直接付与される「10ドルのクレジット（$10 credit）」をお詫びとして追加したとあります。",
                        followUpQuestion: {
                            id: "toeic_500_p7_f_003_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Customers can apply the ------- code at checkout to receive a 15% discount.",
                            options: ["promotional", "promotion", "promote", "promoted"],
                            correct: "promotional",
                            translation: "顧客はチェックアウト時にプロモーションコードを適用することで、15%の割引を受けることができます。",
                            explanation: "後ろの名詞 code（コード）を修飾する形容詞が必要です。promotional（プロモーション用の、販売促進の）が形容詞なので正解です！promotional code で「プロモーションコード/割引コード」という頻出表現になります。",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろの名詞『code』に注目！",
                                rule: "📚 ルール: 名詞を修飾するには形容詞を用います。promotional は形容詞で、promotion は名詞です。"
                            }
                        }
                    }
                }
            }
        ]
    },
    {
        id: 'toeic_500_p7_004',
        type: 'toeic_part7',
        passage: 'Chat Message\n\nAlex [10:15 AM]: Hey Lisa, are you free for lunch today? I want to discuss the marketing presentation.\nLisa [10:18 AM]: I have a meeting until 12:30 PM, but I’m free after that. How about we meet at 1:00 PM at the cafe downstairs?\nAlex [10:20 AM]: Sounds perfect. See you then.',
        questions: [
            {
                q_id: 'q1',
                question: 'What time will Alex and Lisa meet?',
                options: ['10:15 AM', '12:30 PM', '1:00 PM', '1:20 PM'],
                correct: '1:00 PM',
                evidence_highlight: 'meet at 1:00 PM',
                hint: '💡 何時に会う(meet)ことを提案し、相手が合意したかを探しましょう。',
                explanation: 'Lisaが「午後1時に会うのはどう？（How about we meet at 1:00 PM）」と提案し、Alexも「それに決まりだね（Sounds perfect.）」とOKを出しています。よって1:00 PMが正解です！',
                distractors: {
                    '12:30 PM': {
                        customMessage: "🚨 誤答です！12:30 PM はLisaの「会議が終わる時間（I have a meeting until 12:30 PM）」です。実際に2人が会う約束をした時間は 1:00 PM です。",
                        followUpQuestion: {
                            id: "toeic_500_p7_f_004_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The director will be engaged in a meeting ------- 3:00 PM today.",
                            options: ["until", "by", "in", "on"],
                            correct: "until",
                            translation: "取締役は本日午後3時まで会議でふさがっています。",
                            explanation: "「〜までずっと（動作や状態の継続）」を表すには前置詞 until が正解です。会議が終わるまでその状態が続くため、期限を示す by ではなく until を使います。",
                            hint: {
                                focus: "👀 着眼点: 動詞フレーズ『be engaged in a meeting（会議でふさがっている）』という状態の継続に注目！",
                                rule: "📚 ルール: 『〜までずっと継続する』場合は『until』、『〜までに完了する（期限）』場合は『by』を使います。"
                            }
                        }
                    },
                    '10:15 AM': {
                        customMessage: "🚨 誤答です！10:15 AM はAlexが最初のチャットメッセージを「送信した時刻」です。会う時間ではありません。",
                        followUpQuestion: {
                            id: "toeic_500_p7_f_004_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The staff members were ------- to check their schedules for any scheduling conflicts.",
                            options: ["reminded", "remind", "reminding", "reminder"],
                            correct: "reminded",
                            translation: "スタッフの面々は、スケジュールの重複がないか各自の予定を確認するよう促されました。",
                            explanation: "were (be動詞) の後ろで「〜するよう促された、注意された」という受け身の文脈を作るため、過去分詞 reminded が正解です！be reminded to do で「〜するよう注意を促される」という頻出表現です。",
                            hint: {
                                focus: "👀 着眼点: 空所の前の be動詞『were』および後ろの『to check』に注目！",
                                rule: "📚 ルール: 『be + 過去分詞 + to do』で「〜するように促される/〜するように言われる」という受動態の重要表現です。"
                            }
                        }
                    }
                }
            }
        ]
    },
    {
        id: 'toeic_500_p7_005',
        type: 'toeic_part7',
        passage: 'Notice to Gym Members\n\nStarting on June 1st, City Fitness will change its operating hours. The gym will now be open from 5:00 AM to 10:00 PM on weekdays, and from 7:00 AM to 8:00 PM on weekends. Personal training sessions must still be booked 24 hours in advance. Thank you for your continued support.',
        questions: [
            {
                q_id: 'q1',
                question: 'When will the gym close on weekends?',
                options: ['5:00 AM', '7:00 AM', '8:00 PM', '10:00 PM'],
                correct: '8:00 PM',
                evidence_highlight: 'from 7:00 AM to 8:00 PM on weekends',
                hint: '💡 週末（weekends）の営業時間の終わりの時間を探しましょう。',
                explanation: 'on weekends（週末）のスケジュールを探しましょう！「午前7時から午後8時まで（from 7:00 AM to 8:00 PM）」と書かれているため、ジムが閉まる時間は 8:00 PM が正解です。',
                distractors: {
                    '10:00 PM': {
                        customMessage: "🚨 誤答です！10:00 PM は「平日の閉館時間（from 5:00 AM to 10:00 PM on weekdays）」です。設問は「週末（weekends）」の閉館時間を求めていますので、8:00 PM が正しいです。",
                        followUpQuestion: {
                            id: "toeic_500_p7_f_005_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The swimming pool is open to all residents ------- weekdays from 6 AM to 9 PM.",
                            options: ["on", "at", "in", "with"],
                            correct: "on",
                            translation: "スイミングプールは、平日の午前6時から午後9時まで全住民に開放されています。",
                            explanation: "weekdays（平日）や weekends（週末）の前には、特定の曜日や特定の日を表す前置詞 on を使うのが適切です！",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろの『weekdays』に注目！",
                                rule: "📚 ルール: 曜日や『on weekdays』『on weekends』の表現では、前置詞『on』を使うのが鉄則です。"
                            }
                        }
                    },
                    '7:00 AM': {
                        customMessage: "🚨 誤答です！7:00 AM は週末の「開館時間（from 7:00 AM on weekends）」です。閉館時間（close）ではないため不適当です。",
                        followUpQuestion: {
                            id: "toeic_500_p7_f_005_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Members are requested to book training sessions in ------- to ensure availability.",
                            options: ["advance", "advancement", "advancing", "advanced"],
                            correct: "advance",
                            translation: "会員の皆様は、確実に予約できるよう事前のご予約をお願いいたします。",
                            explanation: "「事前に、あらかじめ」という決まり文句は「in advance」です。前置詞 in の後ろなので名詞 advance が入ります！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の前置詞『in』に注目！",
                                rule: "📚 ルール: 『in advance』で「前もって、事前に」というTOEIC最頻出のイディオムです。"
                            }
                        }
                    }
                }
            }
        ]
    }
];
