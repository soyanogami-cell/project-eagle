// TOEIC Target 500 Part 7 Vol. 2 (Initial Premium Data)

export const part7_unit1 = [
    {
        id: 'toeic_500_p7_v2_001',
        type: 'toeic_part7',
        passage: 'Notice to Airport Passengers\n\nDue to severe weather conditions, all flights departing from Terminal 2 will experience delays of approximately one to two hours today. Please check the flight information boards in the main departure hall for updated departure times. We apologize for the delay and thank you for your patience.',
        questions: [
            {
                q_id: 'q1',
                question: 'Why are the flights delayed?',
                options: ['Due to a strike', 'Due to bad weather', 'Due to technical problems', 'Due to terminal construction'],
                correct: 'Due to bad weather',
                evidence_highlight: 'Due to severe weather conditions',
                hint: '💡 「Due to (〜が原因で)」の後ろにある遅延の理由を探しましょう。',
                explanation: '文頭に「Due to severe weather conditions（厳しい気象条件が原因で）」とあるため、「悪天候（bad weather）」が正解です！',
                distractors: {
                    'Due to technical problems': {
                        customMessage: "🚨 誤答です！本文には「技術的な問題（technical problems）」に関する記載はありません。遅延の原因は「悪天候（severe weather conditions）」です。",
                        followUpQuestion: {
                            id: "toeic_500_p7_v2_f_001_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The flight was delayed ------- severe weather in the departure region.",
                            options: ["because of", "because", "although", "despite of"],
                            correct: "because of",
                            translation: "出発地域の悪天候のため、フライトは遅れました。",
                            explanation: "空所の後ろに severe weather（名詞句）が続いているため、前置詞の because of が正解です。接続詞 because の後ろには主語＋動詞が続きます。despite of は文法的に誤りです（despite単体で用います）。",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろの『severe weather（名詞句）』に注目！",
                                rule: "📚 ルール: 『〜のために（理由）』を表す際、後ろが名詞句なら前置詞句『because of』、後ろが節（S+V）なら接続詞『because』を使います。"
                            }
                        }
                    }
                }
            }
        ]
    }
];
