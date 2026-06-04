// TOEIC Target 900 Part 6 Vol. 2 (Initial Premium Data)

export const part6_unit1 = [
    {
        id: "toeic_900_p6_v2_001",
        type: "toeic_part6",
        passage: "Executive Advisory: Global Supply Chain realignments\n\nAs the geopolitical landscape continues to shift rapidly, global manufacturers must remain highly agile to mitigate operational risks. In particular, the escalating tariff structures have forced many corporations to reevaluate their sourcing strategies. Lest these regulatory changes [blank_1] our profit margins, Apex Manufacturing has initiated a comprehensive restructuring of its supply chain network. \n\nAccordingly, we will begin transitioning our primary assembly operations to regional hubs. This transition will [blank_2] entail a temporary increase in capital expenditure. [blank_3], the long-term savings in logistical overhead and tariff mitigation are projected to offset these initial costs within eighteen months. Department heads must ensure that their teams adhere strictly to the transition timeline, as any delay could severely [blank_4] our market positioning.",
        blanks: [
            {
                id: "blank_1", options: ["erode", "erodes", "eroded", "eroding"], correct: "erode",
                explanation: "「lest S (should) do」は「Sが〜しないように、Sが〜すると困るから」という文法規則を持ちます。通常、should は省略されることが多く、後ろには「動詞の原形」が続きます！したがって、原形の erode（侵食する、徐々に損なう）が正解です！",
                hint: "💡 接続詞『lest』が持つ特殊な文法ルール（後ろの動詞の形）を思い出しましょう。",
                evidence_highlight: "Lest these regulatory changes",
                distractors: {
                    "erodes": {
                        customMessage: "🚨 惜しい！ 接続詞 lest の節内では、主語が三人称単数であっても、背後に should が省略されているとみなされるため、動詞は「原形」でなければなりません（erodes は不可です）。さらに、ここでの主語 changes は複数形です。",
                        followUpQuestion: {
                            id: "toeic_900_p6_v2_f_001_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The legal department revised the guidelines lest the company ------- vulnerable to lawsuits.",
                            options: ["be", "is", "was", "been"],
                            correct: "be",
                            translation: "法務部は、会社が訴訟に対して脆弱にならないように、ガイドラインを改訂しました。",
                            explanation: "接続詞 lest（〜しないように）の後ろには、仮定法現在の用法（should の省略）として「動詞の原形（be）」を用いるのが正解です！",
                            hint: {
                                focus: "👀 着眼点: 接続詞『lest』の後ろに続く節内の動詞の形に注目！",
                                rule: "📚 ルール: 『lest S + 動詞の原形』で「Sが〜しないように」という、ハイレベルな仮定法現在/禁止の構文です。"
                            }
                        }
                    }
                }
            },
            {
                id: "blank_2", options: ["inevitably", "inevitable", "inevitability", "inevitableness"], correct: "inevitably",
                explanation: "助動詞 will と動詞の原形 entail（〜を伴う、引き起こす）の間に入るため、動詞を修飾する「副詞」が必要です。「不可避的に、必然的に」という意味の副詞 inevitably が正解です！",
                hint: "💡 動詞 entail を修飾する副詞（-ly）を選びましょう。",
                evidence_highlight: "entail a temporary increase",
                distractors: {
                    "inevitable": {
                        customMessage: "🚨 惜しい！ inevitable は「避けられない」という「形容詞」です。動詞 entail を修飾するためには副詞（inevitably）にする必要があります。",
                        followUpQuestion: {
                            id: "toeic_900_p6_v2_f_001_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Rapid technological advancements will ------- lead to structural changes in the workforce.",
                            options: ["inevitably", "inevitable", "inevitability", "inevitables"],
                            correct: "inevitably",
                            translation: "急速な技術進歩は、必然的に労働力の構造的変化をもたらすでしょう。",
                            explanation: "助動詞 will と動詞の原形 lead の間に入って、動詞を修飾する副詞 inevitably が正解です！",
                            hint: {
                                focus: "👀 着眼点: 助動詞『will』と動詞『lead』の間の位置に注目！",
                                rule: "📚 ルール: 動詞を修飾できるのは副詞です。inevitably（必然的に）は副詞になります。"
                            }
                        }
                    }
                }
            },
            {
                id: "blank_3", options: ["Nonetheless", "Furthermore", "Consequently", "Moreover"], correct: "Nonetheless",
                explanation: "前文で「一時的な支出の増加を必然的に伴う」というマイナス面を述べ、後ろで「（それにもかかわらず）長期的な節約効果が初期コストを相殺する」というプラス面を対比させているため、「それにもかかわらず、しかしながら」という意味の接続副詞 Nonetheless が正解です！",
                hint: "💡 一時的なコスト増（マイナス）と、長期的な節約（プラス）という逆接の論理関係を繋ぐ副詞を選びましょう。",
                evidence_highlight: "entail a temporary increase in capital expenditure",
                distractors: {
                    "Consequently": {
                        customMessage: "🚨 惜しい！ Consequently は「結果として、したがって」という順接の接続副詞です。文脈は逆接の対比のため、Nonetheless が適切です。",
                        followUpQuestion: {
                            id: "toeic_900_p6_v2_f_001_3",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The project faced numerous unforeseen obstacles; -------, the team completed it ahead of schedule.",
                            options: ["nonetheless", "consequently", "furthermore", "similarly"],
                            correct: "nonetheless",
                            translation: "そのプロジェクトは数多くの予期せぬ障害に直面しました。それにもかかわらず、チームは予定より早くそれを完了させました。",
                            explanation: "障害に直面した（マイナス）が予定より早く完了した（プラス）、という逆接の論理を結ぶため, nonetheless（それにもかかわらず）が正解です！",
                            hint: {
                                focus: "👀 着眼点: 障害（マイナス）と早期完了（プラス）の間の論理関係に注目！",
                                rule: "📚 ルール: 『nonetheless』は「それにもかかわらず」を意味し、前述の事実に反する結果を述べる際に使われます。"
                            }
                        }
                    }
                }
            },
            {
                id: "blank_4", options: ["compromise", "compromising", "compromised", "compromises"], correct: "compromise",
                explanation: "could（助動詞）と severely（副詞）の後ろなので、「動詞の原形」が必要です。「（信用や立場などを）損なう、危険にさらす」という意味を持つ他動詞 compromise が文脈的にもぴったり適合します！",
                hint: "💡 助動詞 could に続く、動詞の原形を選びましょう（『損なう』という意味の他動詞です）。",
                evidence_highlight: "could severely",
                distractors: {
                    "compromising": {
                        customMessage: "🚨 惜しい！ compromising は現在分詞/形容詞（妥協させるような、信用を損なうような）です。could（助動詞）の後ろなので、動詞の原形である compromise が正解です。",
                        followUpQuestion: {
                            id: "toeic_900_p6_v2_f_001_4",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "A lack of security verification may seriously ------- our data integrity.",
                            options: ["compromise", "compromises", "compromising", "compromised"],
                            correct: "compromise",
                            translation: "セキュリティ検証の欠如は、当社のデータの完全性を深刻に脅かす可能性があります。",
                            explanation: "助動詞 may および副詞 seriously の後ろなので、動詞の原形である compromise が正解です！",
                            hint: {
                                focus: "👀 着眼点: 助動詞『may』および副詞の後ろに続く品詞に注目！",
                                rule: "📚 ルール: 動詞 compromise は「妥協する」だけでなく、ビジネス英語では他動詞として「（評判や安全性、整合性などを）損なう、危険にさらす」という意味で頻繁に用いられます。"
                            }
                        }
                    }
                }
            }
        ]
    }
];
