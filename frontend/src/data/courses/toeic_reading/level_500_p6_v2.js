// TOEIC Target 500 Part 6 Vol. 2 (Initial Premium Data)

export const part6_unit1 = [
    {
        id: "toeic_500_p6_v2_001",
        type: "toeic_part6",
        passage: "Notice to All Gym Members\n\nPlease be [blank_1] that our fitness center will be closed for holiday maintenance on Monday, September 4th. All regular classes scheduled for this day will be [blank_2]. \n\nWe apologize for the temporary [blank_3] and appreciate your understanding as we work to improve our facilities. If you have any questions, please contact our support [blank_4] at the front desk.",
        blanks: [
            {
                id: "blank_1", options: ["advised", "advise", "advising", "advisor"], correct: "advised",
                explanation: "「Please be advised that 〜（〜をご承知おきください）」というTOEIC必須の超頻出フレーズです！受け身(be + -ed)の形を作ります。",
                hint: "💡 「Please be 〜 that」で「〜であることをご承知おきください」という定型表現になります。",
                evidence_highlight: "Please be",
                distractors: {
                    "advise": {
                        customMessage: "🚨 惜しい！ be動詞の直後に動詞の原形は置けません。「Please be advised that」という受動態の定型表現が正解です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_v2_f_001_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Please be ------- that our phone services are temporarily offline.",
                            options: ["informed", "inform", "informing", "information"],
                            correct: "informed",
                            translation: "電話サービスが一時的にオフラインになっておりますので、お知らせいたします（ご承知おきください）。",
                            explanation: "「Please be informed that 〜」で「〜であることをご承知おきください、お知らせいたします」という頻出の受動態定型表現になります！",
                            hint: {
                                focus: "👀 着眼点: 空所の直前の『Please be』に注目！",
                                rule: "📚 ルール: 『Please be + 過去分詞 + that』で「〜であることをお知らせします」という丁寧な通知表現を作ります。"
                            }
                        }
                    }
                }
            },
            {
                id: "blank_2", options: ["canceled", "cancel", "canceling", "cancellation"], correct: "canceled",
                explanation: "will be に続いて「（授業などが）中止される」という受け身を作ります！canceled を選びましょう。",
                hint: "💡 be の後に続いて「〜される（中止される）」という受け身（受動態）の形を作ります。",
                evidence_highlight: "will be",
                distractors: {
                    "canceling": {
                        customMessage: "🚨 惜しい！ classes（クラス）は自分自身でキャンセルするのではなく、管理側によって「キャンセルされる」側です。進行形ではなく受け身（-ed形）にします。",
                        followUpQuestion: {
                            id: "toeic_500_p6_v2_f_001_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The flight was ------- due to the heavy thunderstorm.",
                            options: ["canceled", "cancel", "canceling", "cancellations"],
                            correct: "canceled",
                            translation: "激しい雷雨のため、フライトはキャンセルされました。",
                            explanation: "主語の The flight（フライト）はキャンセルされる側なので、be動詞 (was) に続いて過去分詞 canceled（受動態）が入るのが正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の be動詞『was』および主語に注目！",
                                rule: "📚 ルール: 主語が「モノ」の場合、動作を受けるため『be + 過去分詞』の受動態になることが非常に多いです。"
                            }
                        }
                    }
                }
            },
            {
                id: "blank_3", options: ["inconvenience", "inconvenient", "inconveniently", "inconvenienced"], correct: "inconvenience",
                explanation: "temporary（一時的な：形容詞）の後ろには、修飾される「名詞」が必要です。「ご不便」という意味の名詞 inconvenience が正解です！",
                hint: "💡 temporary (形容詞) の後ろに入る「名詞」のカタチを選びましょう。",
                evidence_highlight: "temporary",
                distractors: {
                    "inconvenient": {
                        customMessage: "🚨 惜しい！ inconvenient は「不便な」という「形容詞」です。形容詞 temporary の後ろには、名詞を置く必要があります。",
                        followUpQuestion: {
                            id: "toeic_500_p6_v2_f_001_3",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "We sincerely apologize for any ------- this delay may cause.",
                            options: ["inconvenience", "inconvenient", "inconveniently", "inconvenienced"],
                            correct: "inconvenience",
                            translation: "この遅延により生じる可能性のあるいかなるご不便に対しても、心よりお詫び申し上げます。",
                            explanation: "for any の後ろには名詞が必要です。inconvenience（不便、迷惑）が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の『any』に注目！",
                                rule: "📚 ルール: 形容詞/代名詞 any の後ろには名詞が続きます。inconvenience は名詞です。"
                            }
                        }
                    }
                }
            },
            {
                id: "blank_4", options: ["staff", "staffs", "staffed", "staffing"], correct: "staff",
                explanation: "our support staff で「当社のサポートスタッフ（職員）」という複合名詞を形成します。staff は集合的な名詞として通常単数形で用いられます。",
                hint: "💡 顧客対応をする「スタッフ」を指す単語を選びましょう。",
                evidence_highlight: "our support",
                distractors: {
                    "staffs": {
                        customMessage: "🚨 惜しい！ staff は集合名詞で、それ自体で「全職員」を意味するため、通常は複数形の s を付けずに staff と表現します。",
                        followUpQuestion: {
                            id: "toeic_500_p6_v2_f_001_4",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The hotel manager hired additional ------- for the summer season.",
                            options: ["staff", "staffs", "staffed", "staffing"],
                            correct: "staff",
                            translation: "ホテルの支配人は、夏季シーズンに向けて臨時のスタッフを雇用しました。",
                            explanation: "「スタッフ全体」を意味する集合名詞 staff が適切です。通常、複数名詞のように扱いますが、形は単数形の staff を用います。",
                            hint: {
                                focus: "👀 着眼点: 空所の直前にある『additional（追加の：形容詞）』に注目！",
                                rule: "📚 ルール: 職員全体を指す『staff』は、通例 s をつけない形で用いる集合名詞です。"
                            }
                        }
                    }
                }
            }
        ]
    }
];
