// TOEIC Target 500 Part 5 Vol. 2 (Initial Premium Data)

export const part5_unit1 = [
    {
        id: "toeic_500_p5_v2_001",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The marketing director scheduled the weekly meeting ------- Thursday mornings.",
        options: ["on", "at", "in", "with"],
        correct: "on",
        translation: "マーケティングディレクターは、週次ミーティングを毎週木曜日の午前中に設定しました。",
        explanation: "「Thursday mornings」のように、特定の曜日や日付を示す場合には前置詞 on を使うのが文法的に正解です！",
        hint: {
            focus: "👀 着眼点: 空所の後ろの『Thursday mornings（木曜日の午前中）』に注目！",
            rule: "📚 ルール: 特定の「曜日」や「日付」を伴う時間の前には前置詞『on』を置きます。"
        },
        distractors: {
            "in": {
                customMessage: "🚨 惜しい！ in は月や年（in October、in 2026）のように比較的長い期間を示す際に用います。曜日が含まれる場合は on です。",
                followUpQuestion: {
                    id: "toeic_500_p5_v2_f_001",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Our team plans to launch the new application ------- July.",
                    options: ["on", "at", "in", "with"],
                    correct: "in",
                    translation: "私たちのチームは7月に新しいアプリケーションを立ち上げる予定です。",
                    explanation: "月名（July）の前には、比較的長い期間を示す前置詞 in を使うのが適切です！",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろの『July（7月）』に注目！",
                        rule: "📚 ルール: 月や年、季節の前には前置詞『in』を使います。"
                    }
                }
            }
        }
    }
];
