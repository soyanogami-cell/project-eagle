// TOEIC Target 800 Part 5 Vol. 2 (Initial Premium Data)

export const part5_unit1 = [
    {
        id: "toeic_800_p5_v2_001",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The research team worked ------- to compile the market analysis report before the board meeting.",
        options: ["diligently", "diligent", "diligence", "diligence's"],
        correct: "diligently",
        translation: "研究チームは、取締役会の前に市場分析レポートをまとめるために、勤勉に（熱心に）働きました。",
        explanation: "動詞 worked（働いた）を修飾する「副詞」が必要です。「勤勉に、熱心に」という意味の副詞 diligently が正解です。diligent は形容詞（勤勉な）、diligence は名詞（勤勉）です。",
        hint: {
            focus: "👀 着眼点: 自動詞『worked』を修飾する品詞を選びましょう！",
            rule: "📚 ルール: 動詞（特に自動詞）の動作の状態を説明し、修飾するのは副詞（-ly）の役割です。"
        },
        distractors: {
            "diligent": {
                customMessage: "🚨 惜しい！ diligent は「勤勉な」という「形容詞」です。自動詞 worked を修飾するためには副詞（diligently）にする必要があります。",
                followUpQuestion: {
                    id: "toeic_800_p5_v2_f_001",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "We must ensure a ------- effort to resolve the customer complaints promptly.",
                    options: ["diligent", "diligently", "diligence", "diligence's"],
                    correct: "diligent",
                    translation: "顧客の不満を迅速に解決するために、私たちは勤勉な努力を尽くさなければなりません。",
                    explanation: "後ろの名詞 effort（努力）を修飾する形容詞 diligent が正解です！ diligent effort で「真摯な努力、ひたむきな努力」を意味します。",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろの名詞『effort』に注目！",
                        rule: "📚 ルール: 名詞を修飾するのは形容詞の役割です。"
                    }
                }
            }
        }
    }
];
