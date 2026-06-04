// TOEIC Target 700 Part 6 Vol. 2 (Initial Premium Data)

export const part6_unit1 = [
    {
        id: "toeic_700_p6_v2_001",
        type: "toeic_part6",
        passage: "Notice to All Department Heads\n\nEffective next month, the finance department will launch a new digital expense tracking system. The goal of this initiative is to simplify the reimbursement process. Employees will be able to upload their receipts directly to the cloud platform, [blank_1] eliminating the need for paper submissions. \n\nWe anticipate that this new system will [blank_2] reduce the processing time for all claims. [blank_3], please ensure that all members of your staff complete the mandatory training session by Friday. Failure to do so may result in [blank_4] in their monthly reimbursements.",
        blanks: [
            {
                id: "blank_1", options: ["thereby", "however", "nevertheless", "furthermore"], correct: "thereby",
                explanation: "「それによって、その結果」という意味で、直前の行動（領収書を直接クラウドにアップロードすること）によって生じる結果（紙での提出の必要性をなくすこと）に繋ぐ副詞 thereby が正解です！",
                hint: "💡 文脈上、「〜することによって、それにより（結果として）」と繋ぐのが最も自然です。",
                evidence_highlight: "upload their receipts directly to the cloud platform",
                distractors: {
                    "however": {
                        customMessage: "🚨 惜しい！ however は「しかしながら」という逆接の接続副詞です。文脈は順接（〜することで、それによって紙をなくす）のため適していません。",
                        followUpQuestion: {
                            id: "toeic_700_p6_v2_f_001_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The software automates the reporting process, ------- saving the accounting team hours of manual work.",
                            options: ["thereby", "although", "whereas", "nonetheless"],
                            correct: "thereby",
                            translation: "そのソフトウェアは報告プロセスを自動化し、それによって経理チームの数時間に及ぶ手作業を省きます。",
                            explanation: "自動化すること「によって（その結果として）」手作業を省く、という因果関係を繋ぐため, thereby（それによって）が正解です！",
                            hint: {
                                focus: "👀 着眼点: 前半の動作と、空所の後ろの -ing（結果）の関係に注目！",
                                rule: "📚 ルール: 『thereby -ing』で「それによって〜する/それにより〜という結果になる」という表現を作ります。"
                            }
                        }
                    }
                }
            },
            {
                id: "blank_2", options: ["significantly", "significance", "significant", "signify"], correct: "significantly",
                explanation: "助動詞 will と動詞の原形 reduce（削減する）の間に入るため、動詞を修飾する「副詞」が必要です。「著しく、かなり」という意味の副詞 significantly が正解です！",
                hint: "💡 動詞 reduce を修飾する副詞（-ly）の形を選びましょう。",
                evidence_highlight: "reduce the processing time",
                distractors: {
                    "significant": {
                        customMessage: "🚨 惜しい！ significant は「著しい、重要な」という「形容詞」です。動詞 reduce を修飾するためには副詞（significantly）にする必要があります。",
                        followUpQuestion: {
                            id: "toeic_700_p6_v2_f_001_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The implementation of the new strategy has ------- improved our quarterly sales.",
                            options: ["significantly", "significant", "significance", "signifying"],
                            correct: "significantly",
                            translation: "新戦略の実施により、当四半期の売上は大幅に改善しました。",
                            explanation: "現在完了の have と過去分詞 improved（改善した）の間に入って、動詞を修飾する副詞 significantly が正解です！",
                            hint: {
                                focus: "👀 着眼点: 動詞（過去分詞）『improved』を修飾する品詞に注目！",
                                rule: "📚 ルール: 動詞を修飾して「どのように〜したか」を表すのは副詞の役割です。"
                            }
                        }
                    }
                }
            },
            {
                id: "blank_3", options: ["Therefore", "On the contrary", "Conversely", "Otherwise"], correct: "Therefore",
                explanation: "前文で「システムが時間を削減すること」を述べ、その後ろで「（したがって）研修を受けてください」と要請を繋いでいるため、「したがって、それゆえに」という意味の Therefore が正解です！",
                hint: "💡 前の理由を受けて「だから、したがって」と結論に繋ぐ接続副詞を選びましょう。",
                evidence_highlight: "We anticipate that this new system will significantly reduce the processing time",
                distractors: {
                    "Otherwise": {
                        customMessage: "🚨 惜しい！ Otherwise は「さもなければ、そうしないと」という意味で、条件の反実仮想に用いる接続副詞です。ここでは順接で要請を繋ぐため、Therefore が適しています。",
                        followUpQuestion: {
                            id: "toeic_700_p6_v2_f_001_3",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Please complete the feedback form before leaving; -------, we cannot verify your attendance.",
                            options: ["otherwise", "therefore", "furthermore", "besides"],
                            correct: "otherwise",
                            translation: "退室する前にフィードバック用紙を完成させてください。さもないと、出席を確認することができません。",
                            explanation: "「さもないと（もしそうしないと）」という意味になる接続副詞 otherwise が正解です！",
                            hint: {
                                focus: "👀 着眼点: 前半の命令文『Please complete ...』と、後半の否定的な結果『we cannot verify...』に注目！",
                                rule: "📚 ルール: 『命令文 + ; otherwise, 〜』で「〜してください。さもないと〜になります」という重要表現になります。"
                            }
                        }
                    }
                }
            },
            {
                id: "blank_4", options: ["delays", "delaying", "delay", "delayed"], correct: "delays",
                explanation: "result in（結果として〜を招く）という前置詞句の後ろなので名詞が必要です。「（払い戻しの）遅延」という意味の delays（複数名詞）が正解です。複数形 delays が全体的な複数の事例を指して最も自然です。",
                hint: "💡 result in (前置詞句) の後ろに入る「名詞」としての単語を選びましょう。",
                evidence_highlight: "result in",
                distractors: {
                    "delayed": {
                        customMessage: "🚨 惜しい！ delayed は過去形/過去分詞であり、形容詞のようにも働きますが、ここでは result in という前置詞の後ろなので直接「名詞」を置く必要があります。",
                        followUpQuestion: {
                            id: "toeic_700_p6_v2_f_001_4",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Unexpected traffic congestion resulted in ------- of shipments last week.",
                            options: ["delays", "delayed", "delaying", "delayable"],
                            correct: "delays",
                            translation: "予期せぬ交通渋滞により、先週の出荷品に遅延が発生しました。",
                            explanation: "resulted in の後ろの名詞として delays（遅延：名詞の複数形）が正解です！",
                            hint: {
                                focus: "👀 着眼点: 動詞フレーズ『resulted in（〜という結果を招いた）』の後ろに続く品詞に注目！",
                                rule: "📚 ルール: 『result in + 名詞』で「〜という結果になる、〜を引き起こす」という意味を表します。"
                            }
                        }
                    }
                }
            }
        ]
    }
];
