// TOEIC Target 600 Part 7 Vol. 2 (Initial Premium Data)

export const part7_unit1 = [
    {
        id: 'toeic_600_p7_v2_001',
        type: 'toeic_part7',
        passage: 'Notice to Gym Members\n\nPlease be informed that the swimming pool area will be temporarily closed for scheduled maintenance starting on October 5th. The maintenance is expected to last for three days, and the area will reopen on October 8th. During this period, gym members may use the pool facilities at our downtown branch at no additional cost. We apologize for the inconvenience and appreciate your cooperation.',
        questions: [
            {
                q_id: 'q1',
                question: 'What is mentioned about gym members?',
                options: [
                    'They must pay extra to use the downtown pool.',
                    'They can access the downtown pool for free during the closure.',
                    'They can get a refund for their membership fee.',
                    'They must renew their membership by October 5th.'
                ],
                correct: 'They can access the downtown pool for free during the closure.',
                evidence_highlight: 'members may use the pool facilities at our downtown branch at no additional cost',
                hint: '💡 「downtown branch (ダウンタウン支店)」の利用料金に関する記述を探しましょう。',
                explanation: '本文に「use the pool facilities at our downtown branch at no additional cost（ダウンタウン支店のプールを追加料金なしで利用できる）」とあるため、「無料でアクセスできる（access ... for free）」が正解です！',
                distractors: {
                    'They must pay extra to use the downtown pool.': {
                        customMessage: "🚨 誤答です！本文には「at no additional cost（追加料金なしで）」と書かれているため、追加料金を支払う必要はありません。",
                        followUpQuestion: {
                            id: "toeic_600_p7_v2_f_001_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The seminar is open to the public at no ------- cost.",
                            options: ["additional", "addition", "additionally", "additions"],
                            correct: "additional",
                            translation: "そのセミナーは追加料金なしで一般に公開されています。",
                            explanation: "名詞 cost（費用、料金）を修飾する形容詞 additional が正解です！at no additional cost で「追加料金なしで」という頻出表現になります。",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろの名詞『cost』および全体のフレーズ『at no ------- cost』に注目！",
                                rule: "📚 ルール: 名詞を修飾するためには形容詞を用います。additional は形容詞です。"
                            }
                        }
                    }
                }
            }
        ]
    }
];
