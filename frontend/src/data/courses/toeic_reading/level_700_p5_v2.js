// TOEIC Target 700 Part 5 Vol. 2 (Initial Premium Data)

export const part5_unit1 = [
    {
        id: "toeic_700_p5_v2_001",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The board of directors unanimously approved the merger after a ------- review of the financial projections.",
        options: ["comprehensive", "comprehensibly", "comprehension", "comprehend"],
        correct: "comprehensive",
        translation: "取締役会は、財務予測の包括的な検討を行った後、合併を満場一致で承認しました。",
        explanation: "名詞 review（検討、見直し）を修飾する「形容詞」が必要です。「包括的な、広範囲にわたる」という意味の形容詞 comprehensive が正解です。comprehensibly は副詞（理解できるように）、comprehension は名詞（理解、理解力）、comprehend は動詞（理解する）です。",
        hint: {
            focus: "👀 着眼点: 空所の後ろの名詞『review』を修飾するのにふさわしい形容詞を選びましょう！",
            rule: "📚 ルール: 名詞を修飾できるのは形容詞です。『comprehensive review』で「包括的な見直し/検討」というビジネスにおける頻出のコロケーションになります。"
        },
        distractors: {
            "comprehension": {
                customMessage: "🚨 惜しい！ comprehension は「理解、理解力」という「名詞」です。空所の後ろにある review（名詞）を修飾するためには形容詞（comprehensive）にする必要があります。",
                followUpQuestion: {
                    id: "toeic_700_p5_v2_f_001",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The training manual provides a ------- guide to the company's operating systems.",
                    options: ["comprehensive", "comprehensibly", "comprehension", "comprehend"],
                    correct: "comprehensive",
                    translation: "その研修マニュアルは、会社のオペレーティングシステムに関する包括的なガイドを提供しています。",
                    explanation: "後ろの名詞 guide を修飾する形容詞として comprehensive が正解です！ comprehensive guide で「総合的なガイド/包括的な案内」を意味します。",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろの名詞『guide』に注目！",
                        rule: "📚 ルール: 名詞を修飾するのは形容詞です。comprehensive は形容詞になります。"
                    }
                }
            }
        }
    }
];
