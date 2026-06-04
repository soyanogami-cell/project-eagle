// TOEIC Target 600 Part 6 Vol. 2 (Initial Premium Data)

export const part6_unit1 = [
    {
        id: "toeic_600_p6_v2_001",
        type: "toeic_part6",
        passage: "MEMORANDUM\n\nTo: All Employees\nFrom: Management\nDate: October 12\nSubject: Security Upgrades\n\nPlease note that starting next Monday, we will implement new security procedures at the main entrance. All staff members [blank_1] to present their digital ID badges before entering the building. \n\nThese upgrades are intended to ensure the safety of everyone in the office. We appreciate your [blank_2] in this matter. Please ensure your ID badge is functioning [blank_3]. If you need a replacement badge, please contact the security office [blank_4].",
        blanks: [
            {
                id: "blank_1", options: ["will be required", "require", "required", "requiring"], correct: "will be required",
                explanation: "来週月曜日から開始されるルールについて述べており、かつ主語の staff members はルールを「課される（要求される）」側であるため、未来の受動態『will be required』が正解です！",
                hint: "💡 未来の予定（starting next Monday）と、「要求される」という受け身の関係に注目しましょう。",
                evidence_highlight: "starting next Monday",
                distractors: {
                    "require": {
                        customMessage: "🚨 惜しい！ require は能動態の動詞です。職員が自ら何かを要求するのではなく、提示することを「要求される」側ですので、受動態にする必要があります。",
                        followUpQuestion: {
                            id: "toeic_600_p6_v2_f_001_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The new regulation ------- all visitors to register at the front desk.",
                            options: ["requires", "require", "requiring", "is required"],
                            correct: "requires",
                            translation: "新しい規則により、すべての訪問者は受付で登録することが義務付けられています（要求されています）。",
                            explanation: "主語の new regulation（単数名詞）が能動的に「〜を要求する」ため、三単現の s がついた動詞 requires が正解です！",
                            hint: {
                                focus: "👀 着眼点: 主語『The new regulation（単数名詞）』および後ろの目的語に注目！",
                                rule: "📚 ルール: 規則などが「主語」となって『Aに〜することを要求する』という場合は、能動態『require A to do』を使います。"
                            }
                        }
                    }
                }
            },
            {
                id: "blank_2", options: ["cooperation", "cooperate", "cooperative", "cooperating"], correct: "cooperation",
                explanation: "your（所有格）の後ろには名詞が必要です。「ご協力」という意味の名詞 cooperation が入るのが適切です！",
                hint: "💡 所有格 your の後ろに続く名詞を選んでください。",
                evidence_highlight: "your",
                distractors: {
                    "cooperate": {
                        customMessage: "🚨 惜しい！ cooperate は「協力する」という「動詞」です。your の後ろには必ず名詞を置かなければなりません。",
                        followUpQuestion: {
                            id: "toeic_600_p6_v2_f_001_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Thank you for your ------- during the transition period.",
                            options: ["assistance", "assist", "assisted", "assisting"],
                            correct: "assistance",
                            translation: "移行期間中のご支援をありがとうございます。",
                            explanation: "your（所有格）の後ろなので、名詞の assistance（支援、サポート）が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の所有格『your』に注目！",
                                rule: "📚 ルール: 所有格（my, your, their など）の後ろには、必ず名詞が続きます。"
                            }
                        }
                    }
                }
            },
            {
                id: "blank_3", options: ["properly", "proper", "propriety", "properties"], correct: "properly",
                explanation: "functioning（作動している：動詞/分詞）という動作の状態を修飾するため、副詞である properly（適切に、正しく）が正解です！",
                hint: "💡 functioning (作動している) という動詞を修飾する副詞を選びましょう。",
                evidence_highlight: "functioning",
                distractors: {
                    "proper": {
                        customMessage: "🚨 惜しい！ proper は「適切な」という「形容詞」です。動詞/分詞の functioning を修飾するためには副詞（properly）にする必要があります。",
                        followUpQuestion: {
                            id: "toeic_600_p6_v2_f_001_3",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Before using the machine, ensure all safety shields are ------- installed.",
                            options: ["properly", "proper", "propriety", "properties"],
                            correct: "properly",
                            translation: "機械を使用する前に、すべての安全シールドが適切に取り付けられていることを確認してください。",
                            explanation: "installed（取り付けられた：過去分詞/形容詞）を修飾する副詞 properly が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろの『installed（過去分詞）』を修飾する品詞に注目！",
                                rule: "📚 ルール: 過去分詞や動詞を修飾して「どのように〜されるか」を表すには副詞（-ly）を使用します。"
                            }
                        }
                    }
                }
            },
            {
                id: "blank_4", options: ["promptly", "prompt", "prompted", "promptness"], correct: "promptly",
                explanation: "contact（連絡する）という動詞を修飾し、「速やかに、迅速に」という意味を加える副詞 promptly が正解です！",
                hint: "💡 連絡を取る（contact）という動作を飾る副詞を選びましょう。",
                evidence_highlight: "contact the security office",
                distractors: {
                    "prompt": {
                        customMessage: "🚨 惜しい！ prompt は「迅速な」という「形容詞」（または動詞）です。ここでは動詞 contact を修飾するため、副詞の promptly を選ぶ必要があります。",
                        followUpQuestion: {
                            id: "toeic_600_p6_v2_f_001_4",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "We appreciate your ------- reply to our request.",
                            options: ["prompt", "promptly", "promptness", "prompted"],
                            correct: "prompt",
                            translation: "私たちの要求に対する迅速なご返信に感謝いたします。",
                            explanation: "名詞 reply（返信）を修飾する形容詞 prompt が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろの名詞『reply（返信）』に注目！",
                                rule: "📚 ルール: 名詞を修飾するのは形容詞です。prompt（迅速な）は形容詞、promptly は副詞です。"
                            }
                        }
                    }
                }
            }
        ]
    }
];
