// TOEIC Target 600 Part 5 Vol. 2 (Initial Premium Data)

export const part5_unit1 = [
    {
        id: "toeic_600_p5_v2_001",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The newly hired marketing specialist has already demonstrated ------- to work independently on major projects.",
        options: ["ability", "able", "ably", "abilities"],
        correct: "ability",
        translation: "新しく採用されたマーケティングの専門家は、主要なプロジェクトにおいて自主的に仕事をする能力をすでに発揮しています。",
        explanation: "他動詞 demonstrated（実証した、発揮した）の目的語となる「名詞（単数形）」が必要です。後ろの不定詞 to work とペアになって「〜する能力（ability to do）」を作る ability が正解です。able は形容詞、ably は副詞、abilities は複数形（already demonstrated 'the' ability、あるいは単数抽象概念として ability が自然）です。",
        hint: {
            focus: "👀 着眼点: 動詞『demonstrated』の後ろに続き、不定詞『to work』に修飾される名詞を探しましょう！",
            rule: "📚 ルール: 『ability to do』で「〜する能力」という意味の頻出名詞表現になります。"
        },
        distractors: {
            "able": {
                customMessage: "🚨 惜しい！ able は「〜できる」という「形容詞」です。他動詞 demonstrated の直後なので、目的語として働く「名詞」が必要です。",
                followUpQuestion: {
                    id: "toeic_600_p5_v2_f_001",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "We are confident that Ms. Vance is ------- to handle the negotiations successfully.",
                    options: ["ability", "able", "ably", "abilities"],
                    correct: "able",
                    translation: "私たちはヴァンスさんが交渉を無事に処理できると確信しています。",
                    explanation: "be動詞 is の後ろで形容詞補語となる able が正解です。be able to do で「〜することができる」という定番の助動詞表現になります！",
                    hint: {
                        focus: "👀 着眼点: 空所の前の be動詞『is』と後ろの『to handle』に注目！",
                        rule: "📚 ルール: 『be able to + 動詞の原形』で「〜することができる」という表現を作ります。"
                    }
                }
            }
        }
    }
];
