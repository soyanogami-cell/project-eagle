// TOEIC Target 800 Part 6 Vol. 2 (Initial Premium Data)

export const part6_unit1 = [
    {
        id: "toeic_800_p6_v2_001",
        type: "toeic_part6",
        passage: "Notice regarding Intellectual Property Policy\n\nAt Apex Global, protecting our intellectual property is of paramount importance. Employees are reminded that all proprietary software, algorithms, and documents developed during their employment remain the exclusive property of the company. Under no circumstances [blank_1] these assets be disclosed to third parties without prior written authorization from the legal department. \n\nCompliance with this policy is critical to maintaining our competitive advantage. Any unauthorized disclosure will [blank_2] disciplinary action, up to and including termination. [blank_3], please review the updated non-disclosure agreement (NDA) attached to this email. You are required to sign and return it to HR [blank_4] five business days.",
        blanks: [
            {
                id: "blank_1", options: ["should", "will", "may", "did"], correct: "should",
                explanation: "文頭に『Under no circumstances（いかなる状況下でも〜ない）』という否定語句があるため、後ろの助動詞と主語が「倒置」しています！義務・勧告を示す助動詞 should が文脈的・文法的に最も適しています（Under no circumstances should these assets be...で『いかなる状況下でもこれらの資産は開示されるべきではない』）。",
                hint: "💡 否定語句『Under no circumstances』が文頭にあることで、倒置（助動詞＋主語）が起きています。",
                evidence_highlight: "Under no circumstances",
                distractors: {
                    "will": {
                        customMessage: "🚨 惜しい！ 倒置は発生していますが、ここでは強力な規則や「すべきではない」という義務的なトーンを示すため、should が最も適切です。",
                        followUpQuestion: {
                            id: "toeic_800_p6_v2_f_001_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Under no circumstances ------- confidential customer information be shared without consent.",
                            options: ["should", "shall", "does", "would"],
                            correct: "should",
                            translation: "いかなる状況下においても、同意なしに顧客の機密情報が共有されるべきではありません。",
                            explanation: "文頭の否定句 Under no circumstances に伴う倒置構文において、義務・当為を示す助動詞 should が最も自然に適合します！",
                            hint: {
                                focus: "👀 着眼点: 文頭の否定句『Under no circumstances』による倒置と、義務を表す文脈に注目！",
                                rule: "📚 ルール: 否定の副詞句が文頭に来る場合、『否定句 ＋ 助動詞/be動詞/do ＋ 主語』という倒置文になります。"
                            }
                        }
                    }
                }
            },
            {
                id: "blank_2", options: ["warrant", "warranty", "warranted", "warranting"], correct: "warrant",
                explanation: "助動詞 will の後ろなので「動詞の原形」が必要です。「〜を正当化する、〜を当然とする」という意味の他動詞 warrant が正解です。will warrant disciplinary action で「懲戒処分の対象となる/処分が当然とされる」という意味になります。",
                hint: "💡 助動詞 will の後ろに続く動詞の原形を選びましょう。",
                evidence_highlight: "will",
                distractors: {
                    "warranty": {
                        customMessage: "🚨 惜しい！ warranty は「保証、保証書」という「名詞」です。will の後ろには動詞の原形を置く必要があります。動詞の warrant は「〜を当然とする、〜に値する」という意味を持ちます。",
                        followUpQuestion: {
                            id: "toeic_800_p6_v2_f_001_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The severity of the safety violation will ------- immediate dismissal.",
                            options: ["warrant", "warranty", "warranted", "warranting"],
                            correct: "warrant",
                            translation: "安全違反の重大さは、即時解雇に値します（即時解雇を正当化します）。",
                            explanation: "助動詞 will の後ろなので、動詞の原形である warrant が正解です！",
                            hint: {
                                focus: "👀 着眼点: 助動詞『will』の後ろに続く品詞に注目！",
                                rule: "📚 ルール: 動詞 warrant は他動詞として「〜を正当化する、〜に値する」という意味を持ち、TOEICの高得点帯で頻出です。"
                            }
                        }
                    }
                }
            },
            {
                id: "blank_3", options: ["Accordingly", "On the other hand", "Conversely", "Nonetheless"], correct: "Accordingly",
                explanation: "前文で「NDA違反へのペナルティ」を説明し、それを踏まえて「（したがって/それに応じて）更新されたNDAを確認して署名してください」と要請を繋げているため、「したがって、それに応じて」という意味の Accordingly が正解です！",
                hint: "💡 前文の強い警告を受けて、「したがって、それに応じて」と行動を促す接続副詞を選びましょう。",
                evidence_highlight: "Compliance with this policy is critical",
                distractors: {
                    "On the other hand": {
                        customMessage: "🚨 惜しい！ On the other hand は「他方では、一方で」という対比を示す表現です。ここでは前の警告を受けて順接の要請を繋ぐため、Accordingly が適切です。",
                        followUpQuestion: {
                            id: "toeic_800_p6_v2_f_001_3",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The regulatory guidelines have changed; -------, we must revise our safety manuals.",
                            options: ["accordingly", "nevertheless", "conversely", "otherwise"],
                            correct: "accordingly",
                            translation: "規制ガイドラインが変更されました。したがって、私たちは安全マニュアルを改訂しなければなりません。",
                            explanation: "ガイドラインの変更を受けて「それに応じて、したがって」改訂を行う、という関係性を結ぶため, accordingly が正解です！",
                            hint: {
                                focus: "👀 着眼点: ガイドラインの変更（原因）とマニュアル改訂（結果・対応）の結びつきに注目！",
                                rule: "📚 ルール: 『accordingly』は「したがって、それに応じて」という意味で、前文の内容に対応した行動を示す時に使います。"
                            }
                        }
                    }
                }
            },
            {
                id: "blank_4", options: ["within", "during", "throughout", "along"], correct: "within",
                explanation: "「5営業日『以内に』」という【特定の期間内】を示すため、前置詞 within が正解です！ during や throughout は「その期間中ずっと」を表すため、提出の期限としては不適当です。",
                hint: "💡 期限として「〜日以内に（提出を完了する）」を表す前置詞を選びましょう。",
                evidence_highlight: "five business days",
                distractors: {
                    "during": {
                        customMessage: "🚨 惜しい！ during は「〜の期間中ずっと/その間に」を意味する前置詞ですが、「〇日以内に完了する」という期限や範囲を規定する場合は within を用います。",
                        followUpQuestion: {
                            id: "toeic_800_p6_v2_f_001_4",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "All reimbursement claims must be submitted ------- thirty days of the purchase date.",
                            options: ["within", "during", "throughout", "until"],
                            correct: "within",
                            translation: "すべての払い戻し請求は、購入日から30日以内に提出しなければなりません。",
                            explanation: "「30日以内に」という期間の制限・範囲を表すため、前置詞 within が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろの『thirty days of the purchase date（特定の期間）』に注目！",
                                rule: "📚 ルール: 『within + 期間/距離』で「〜以内に」という期限・範囲を規定する重要表現になります。"
                            }
                        }
                    }
                }
            }
        ]
    }
];
