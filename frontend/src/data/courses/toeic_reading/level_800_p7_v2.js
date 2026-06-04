// TOEIC Target 800 Part 7 Vol. 2 (Initial Premium Data)

export const part7_unit1 = [
    {
        id: 'toeic_800_p7_v2_001',
        type: 'toeic_part7',
        passage: 'Interoffice Memorandum\n\nTo: Senior Management Team\nFrom: Executive Committee\nDate: May 15\nSubject: Restructuring of Regional Divisions\n\nFollowing a thorough assessment of our overseas operations, the Executive Committee has decided to consolidate our European and Middle Eastern offices into a unified EMEA division, headquartered in Frankfurt, effective fiscal Q4. This strategic realignment is prompted by a shifting market landscape and the necessity to eliminate redundant administrative overhead. While this integration will result in a reduction of approximately 15% of our regional administrative staff, we are committed to providing robust severance packages and comprehensive outplacement services to all affected personnel. Furthermore, Dr. Arthur Pendelton, the current regional director of European operations, will assume the role of Executive Director for the new EMEA division, while Ms. Fatima Al-Sayed will transition to Senior VP of Strategy, reporting directly to Dr. Pendelton. Department heads are requested to submit transition plans for their respective teams by June 30.',
        questions: [
            {
                q_id: 'q1',
                question: 'What is the primary rationale behind the regional restructuring?',
                options: [
                    'To establish a new headquarters in London',
                    'To streamline operations and reduce administrative duplication',
                    'To expand the workforce in the European sector by 15%',
                    'To replace the current director of European operations'
                ],
                correct: 'To streamline operations and reduce administrative duplication',
                evidence_highlight: 'necessity to eliminate redundant administrative overhead',
                hint: '💡 realignment (再編成) を行う動機（prompted by ...）について述べた部分を探しましょう。',
                explanation: '本文に「prompted by ... the necessity to eliminate redundant administrative overhead（重複する管理経費を排除する必要性に促されて）」とあるため、「業務を合理化し、管理上の重複を減らす（streamline operations and reduce administrative duplication）」が正解です！',
                distractors: {
                    'To expand the workforce in the European sector by 15%': {
                        customMessage: "🚨 誤答です！本文には「reduction of approximately 15% of ... administrative staff（管理スタッフの約15%の削減）」とあるため、人員拡大（expand）ではなく削減が行われます。",
                        followUpQuestion: {
                            id: "toeic_800_p7_v2_f_001_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The merger is designed to ------- administrative operations and reduce costs.",
                            options: ["streamline", "streamlined", "streamlining", "streamlines"],
                            correct: "streamline",
                            translation: "その合併は、管理業務を合理化し、コストを削減することを目的として設計されています。",
                            explanation: "不定詞 to の後ろなので「動詞の原形」が必要です。「（業務などを）合理化する、簡素化する」という意味の動詞 streamline が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の『to』に注目！",
                                rule: "📚 ルール: 不定詞『to + 動詞の原形』で目的や意図を表します。"
                            }
                        }
                    }
                }
            }
        ]
    }
];
