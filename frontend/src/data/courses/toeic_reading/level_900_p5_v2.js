// TOEIC Target 900 Part 5 Vol. 2 (Initial Premium Data)

export const part5_unit1 = [
    {
        id: "toeic_900_p5_v2_001",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The CEO commended the research division for their ------- efforts in developing the breakthrough technology.",
        options: ["exemplary", "exemplar", "exemplify", "exemplified"],
        correct: "exemplary",
        translation: "最高経営責任者は、画期的な技術を開発した研究部門の、模範的な（称賛に値する）努力を称えました。",
        explanation: "名詞 efforts（努力）を修飾する「形容詞」が必要です。「模範的な、称賛に値する」という意味の形容詞 exemplary が正解です。exemplar は名詞（手本）、exemplify は動詞（例証する）です。",
        hint: {
            focus: "👀 着眼点: 空所の後ろの名詞『efforts』を修飾するのに適した形容詞を選びましょう！",
            rule: "📚 ルール: 名詞を修飾するのは形容詞の役割です。exemplary は「他の見本となるような、模範的な」という意味を持つ高級形容詞です。"
        },
        distractors: {
            "exemplar": {
                customMessage: "🚨 惜しい！ exemplar は「手本、模範」という「名詞」です。後ろの名詞 efforts を修飾するためには形容詞（exemplary）にする必要があります。",
                followUpQuestion: {
                    id: "toeic_900_p5_v2_f_001",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Ms. Patel was honored for her ------- leadership during the company's financial crisis.",
                    options: ["exemplary", "exemplar", "exemplify", "exemplified"],
                    correct: "exemplary",
                    translation: "パテルさんは、会社の財務危機の際に見せた模範的なリーダーシップを称えられました。",
                    explanation: "名詞 leadership（リーダーシップ）を修飾する形容詞として exemplary が正解です！ exemplary leadership で「他を牽引するような模範的指導力」を表します。",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろの名詞『leadership』に注目！",
                        rule: "📚 ルール: 名詞を修飾するのは形容詞です。exemplary は形容詞になります。"
                    }
                }
            }
        }
    }
];
