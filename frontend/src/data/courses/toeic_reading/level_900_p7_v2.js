// TOEIC Target 900 Part 7 Vol. 2 (Initial Premium Data)

export const part7_unit1 = [
    {
        id: 'toeic_900_p7_v2_001',
        type: 'toeic_part7',
        passage: 'Annual Shareholder Letter excerpt\n\nTo Our Shareholders,\n\nFiscal year 2025 was a transformative epoch for Vanguard Enterprises, marked by unprecedented macro-economic headwinds and systemic shifts in industrial supply chains. Despite these formidable constraints, we successfully executed our strategic pivot toward high-margin digital services, resulting in a robust 14% year-over-year revenue expansion. This resilient performance is primarily attributable to the rapid adoption of our cloud-based analytics platform, which has effectively capitalized on the burgeoning enterprise demand for predictive forecasting capabilities. While our legacy hardware division experienced a marginal contraction of 3%, the aggressive rationalization of our manufacturing footprint successfully mitigated downside pressure on our consolidated operating margins. Looking forward to fiscal 2026, we remain steadfast in our commitment to capital discipline, while selectively pursuing high-yield R&D initiatives designed to secure our long-term technological hegemony. As we navigate the complex landscape ahead, our overarching objective remains the enhancement of shareholder value through prudent resource allocation and operational excellence.',
        questions: [
            {
                q_id: 'q1',
                question: 'What is indicated about Vanguard Enterprises’ performance in fiscal year 2025?',
                options: [
                    'Their legacy hardware division saw double-digit growth.',
                    'The revenue growth was driven primarily by their cloud-based platform.',
                    'The company failed to maintain operational margins due to high manufacturing costs.',
                    'Unprecedented economic stability facilitated their strategic pivot.'
                ],
                correct: 'The revenue growth was driven primarily by their cloud-based platform.',
                evidence_highlight: 'resilient performance is primarily attributable to the rapid adoption of our cloud-based analytics platform',
                hint: '💡 performance (業績) が伸びた主な要因（primarily attributable to ...）について述べた部分を探しましょう。',
                explanation: '本文に「performance is primarily attributable to the rapid adoption of our cloud-based analytics platform（業績は主にクラウドベースの分析プラットフォームの急速な採用に起因している）」とあるため、「収益の伸びは主にクラウドベースのプラットフォームによってもたらされた」が正解です！',
                distractors: {
                    'Their legacy hardware division saw double-digit growth.': {
                        customMessage: "🚨 誤答です！本文には「legacy hardware division experienced a marginal contraction of 3%（既存のハードウェア部門は3%のわずかな縮小を経験した）」とあるため、2桁成長（double-digit growth）はしていません。",
                        followUpQuestion: {
                            id: "toeic_900_p7_v2_f_001_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The growth in digital subscriptions is primarily ------- to the new mobile app design.",
                            options: ["attributable", "attribute", "attribution", "attributing"],
                            correct: "attributable",
                            translation: "デジタル定期購読の成長は、主に新しいモバイルアプリのデザインに起因しています。",
                            explanation: "「be attributable to 〜」で「〜に起因する、〜のおかげである」という重要形容詞表現です。したがって形容詞の attributable が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の be動詞『is』および『primarily』、後ろの『to』に注目！",
                                rule: "📚 ルール: 『be attributable to + 名詞』で「主に〜に起因する」という意味を表す頻出のハイレベルな形容詞イディオムです。"
                            }
                        }
                    }
                }
            }
        ]
    }
];
