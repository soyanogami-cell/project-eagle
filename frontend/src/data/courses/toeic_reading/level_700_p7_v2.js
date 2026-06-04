// TOEIC Target 700 Part 7 Vol. 2 (Initial Premium Data)

export const part7_unit1 = [
    {
        id: 'toeic_700_p7_v2_001',
        type: 'toeic_part7',
        passage: 'Press Release\n\nFor Immediate Release\n\nApex Software Solutions announced today that it has entered into a definitive agreement to acquire InnovateTech Corporation, a leading provider of artificial intelligence systems, for $120 million. The transaction is expected to close in the third quarter of the fiscal year, subject to regulatory approvals. According to Dr. Helen Vance, CEO of Apex, this acquisition will allow the company to expand its enterprise AI portfolio and deliver advanced analytics capabilities to its global client base. InnovateTech will operate as a wholly-owned subsidiary under the Apex umbrella, and its current executive team will remain in place to ensure a seamless transition.',
        questions: [
            {
                q_id: 'q1',
                question: 'What is indicated about the acquisition of InnovateTech?',
                options: [
                    'It has already been completed.',
                    'It is pending approval from regulatory bodies.',
                    'It will result in the immediate replacement of its executives.',
                    'It was purchased for less than $100 million.'
                ],
                correct: 'It is pending approval from regulatory bodies.',
                evidence_highlight: 'subject to regulatory approvals',
                hint: '💡 取引が完了するための条件（subject to ...）に関する記述を探しましょう。',
                explanation: '本文に「subject to regulatory approvals（規制当局の承認を条件として）」とあるため、「規制機関からの承認を待っている状態（pending approval from regulatory bodies）」が正解です！',
                distractors: {
                    'It has already been completed.': {
                        customMessage: "🚨 誤答です！本文には「is expected to close in the third quarter（第3四半期に完了する見込みである）」とあるため、まだ完了（completed）していません。",
                        followUpQuestion: {
                            id: "toeic_700_p7_v2_f_001_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The contract signing is ------- to approval from the legal department.",
                            options: ["subject", "subjected", "subjecting", "subjection"],
                            correct: "subject",
                            translation: "契約の署名は、法務部からの承認を条件とします。",
                            explanation: "「be subject to 〜」で「〜を条件とする、〜の支配下にある」という重要形容詞表現です。よって形容詞の subject が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の be動詞『is』および後ろの『to』に注目！",
                                rule: "📚 ルール: 『be subject to 名詞』で「〜を条件とする、〜を被りやすい」というビジネス英語最頻出のイディオムです。"
                            }
                        }
                    }
                }
            }
        ]
    }
];
