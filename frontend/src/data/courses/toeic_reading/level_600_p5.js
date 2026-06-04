export const part5_unit1 = [
    // ============================================================
    // --- Theme 1: 品詞の罠 (Part of Speech Traps) (1-10) ---
    // ============================================================
    {
        id: "toeic_600_p5_001",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The company's ------- to sustainable energy has been widely recognized by industry experts.",
        options: ["commit", "committed", "commitment", "committedly"],
        correct: "commitment",
        translation: "その会社の持続可能エネルギーへの取り組みは、業界の専門家に広く認知されています。",
        explanation: "「The company's 〜（会社の〜）」という「所有格」の後ろには、必ず『名詞』がセットで置かれます！選択肢の中で名詞を表す commitment（取り組み）が正解です。commit は「動詞（取り組む）」、committed は「形容詞（献身的な）」、committedly は「副詞（献身的に）」なので、この位置には入りません。（-ment は名詞のサインです！）",
        hint: {
            focus: "👀 着眼点: 空所の直前にある「's（〜の）」に注目！",
            rule: "📚 ルール: 所有格（'s）の後ろには名詞が入ります。選択肢の中で名詞を示す接尾辞（-ment）を持つものはどれでしょう？"
        },
        distractors: {
            "committed": {
                customMessage: "🚨 惜しい！ committed は「献身的な」という形容詞（または過去分詞）です。所有格の後ろには名詞が必要！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_001",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Our team is fully ------- to completing the project ahead of the deadline.",
                    options: ["commit", "committed", "commitment", "committedly"],
                    correct: "committed",
                    translation: "私たちのチームは、締め切りに先立ってプロジェクトを完了させることに全力で取り組んでいます。",
                    explanation: "「be committed to 〜（〜に全力で取り組む、献身的である）」という600点突破に必須のフレーズです！主語の状態を説明する「受け身（形容詞的）」のカタチ committed が正解に入ります。commit（動詞の原形）、commitment（名詞）、committedly（副詞）は、このフレーズの形を作れないため不可です。",
                    hint: {
                        focus: "👀 着眼点: 空所の前にある「is fully」に注目！",
                        rule: "📚 ルール: 「be動詞 + 副詞 + _____」の形では形容詞（過去分詞）が入ります。be committed to 〜 は超頻出表現です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_002",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The marketing department conducted a ------- analysis of consumer behavior in the Asian market.",
        options: ["comprehend", "comprehensive", "comprehension", "comprehensively"],
        correct: "comprehensive",
        translation: "マーケティング部門は、アジア市場における消費者行動の包括的な分析を行いました。",
        explanation: "「a（冠詞）」と「analysis（名詞: 分析）」の間には、名詞を飾るための『形容詞』が入ります！選択肢の中で形容詞となる comprehensive（包括的な）が正解です。comprehend は「動詞（理解する）」、comprehension は「名詞（理解）」、comprehensively は「副詞（包括的に）」なので不可です。",
        hint: {
            focus: "👀 着眼点: 空所の前後にある「a ___ analysis」に注目！",
            rule: "📚 ルール: 冠詞（a/an/the）と名詞の間には形容詞が入ります。接尾辞 -ive は形容詞の目印です！"
        },
        distractors: {
            "comprehension": {
                customMessage: "🚨 惜しい！ comprehension は名詞（理解力）です。冠詞と名詞の間に名詞は入れません！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_002",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Reading ------- is one of the most important skills tested in the TOEIC examination.",
                    options: ["comprehend", "comprehensive", "comprehension", "comprehends"],
                    correct: "comprehension",
                    translation: "読解力は、TOEIC試験で問われる最も重要なスキルの一つです。",
                    explanation: "主語となる名詞を作る必要があります。正解は名詞の comprehension（理解）で、Reading comprehension（読解力）というTOEIC頻出の複合名詞を作ります。comprehend / comprehends は動詞、comprehensive は形容詞のため、Readingの直後に繋げて名詞のカタマリを作ることはできません。",
                    hint: {
                        focus: "👀 着眼点: 空所の前にある「Reading（読むこと）」と、後ろの「is（動詞）」に注目！",
                        rule: "📚 ルール: 「Reading _____」全体が主語になっているため、名詞が必要です。接尾辞 -sion は名詞の目印！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_003",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Sales revenue has increased ------- since the launch of the new advertising campaign.",
        options: ["significant", "significantly", "significance", "signify"],
        correct: "significantly",
        translation: "新しい広告キャンペーンの開始以降、売上収益は大幅に増加しました。",
        explanation: "increased（増加した）という『動詞』が、どのように増えたかを説明（修飾）するために『副詞』が必要です。選択肢の中で副詞となる significantly（大幅に）が正解です。significant は「形容詞」、significance は「名詞」、signify は「動詞」なので動詞を飾れません！（-ly は副詞のサインです）",
        hint: {
            focus: "👀 着眼点: 空所が動詞「increased」のすぐ後ろにあることに注目！",
            rule: "📚 ルール: 動詞を修飾するのは副詞です。接尾辞 -ly は副詞の目印！"
        },
        distractors: {
            "significant": {
                customMessage: "🚨 惜しい！ significant は形容詞（重大な）です。動詞を修飾するには副詞（-ly）が必要です！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_003",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The merger will bring ------- changes to the organizational structure of both companies.",
                    options: ["significant", "significantly", "significance", "signify"],
                    correct: "significant",
                    translation: "その合併は、両社の組織構造に重大な変化をもたらすでしょう。",
                    explanation: "後ろにある changes（変化/名詞）を修飾するために、『形容詞』が必要です。選択肢の中で形容詞となる significant（重大な、大きな）を選びましょう！significantly（副詞）、significance（名詞）、signify（動詞）は、名詞を直接修飾できないため不可です。",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろにある名詞「changes」に注目！",
                        rule: "📚 ルール: 名詞を修飾するのは形容詞です。動詞を修飾 → 副詞(-ly)、名詞を修飾 → 形容詞、の使い分けが重要です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_004",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The factory's ------- volume has doubled since the installation of the new machinery.",
        options: ["produce", "productive", "production", "productively"],
        correct: "production",
        translation: "新しい機械の導入以降、工場の生産量は2倍になりました。",
        explanation: "後ろの volume（量：名詞）と結びつき「〇〇の量」という『複合名詞』を作るため、名詞の production（生産）が正解です（production volume = 生産量）。produce（動詞：生産する）、productive（形容詞：生産的な）、productively（副詞：生産的に）では意味の通る複合名詞になりません。",
        hint: {
            focus: "👀 着眼点: 空所の後ろにある名詞「volume（量）」に注目！",
            rule: "📚 ルール: 名詞＋名詞で複合名詞を作るパターンです。production volume（生産量）は頻出のビジネス用語！"
        },
        distractors: {
            "productive": {
                customMessage: "🚨 惜しい！ productive（生産性の高い）は形容詞ですが、ここでは production volume という複合名詞が必要です！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_004",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The brainstorming session was extremely ------- and generated over fifty new ideas.",
                    options: ["produce", "productive", "production", "productively"],
                    correct: "productive",
                    translation: "そのブレインストーミングは非常に生産的で、50以上の新しいアイデアが生まれました。",
                    explanation: "「was（be動詞） + extremely（副詞） + 〇〇」の形です！be動詞の後ろで主語の状態を説明する働き（補語）がとれる『形容詞』の productive（生産的な）が正解です。produce（動詞）、production（名詞）、productively（副詞）は「非常に〜だった」と主語を説明する語として合わないため不可です。",
                    hint: {
                        focus: "👀 着眼点: 空所の前にある「was extremely」に注目！",
                        rule: "📚 ルール: be動詞の後ろで主語を説明するのは形容詞（補語）です。接尾辞 -tive は形容詞の目印！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_005",
        type: "toeic_part5",
        timeLimit: 20,
        question: "All departments are expected to operate ------- within the approved annual budget.",
        options: ["efficient", "efficiently", "efficiency", "efficiencies"],
        correct: "efficiently",
        translation: "全部門は、承認された年間予算内で効率的に運営することが求められています。",
        explanation: "operate（運営する）という『動詞』を修飾し、どのように運営するかを説明するための『副詞』が必要です。正解は efficiently（効率的に）です！efficient（形容詞）、efficiency（名詞）、efficiencies（名詞の複数形）は、動詞を修飾する働きを持たないので不可です。",
        hint: {
            focus: "👀 着眼点: 空所が動詞「operate（運営する）」のすぐ後ろにあることに注目！",
            rule: "📚 ルール: 動詞を修飾 → 副詞（-ly）。形容詞 efficient は名詞を修飾する時に使います！"
        },
        distractors: {
            "efficiency": {
                customMessage: "🚨 惜しい！ efficiency は名詞（効率性）です。動詞の後ろで動詞を修飾するのは副詞 efficiently です！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_005",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The new software has greatly improved the ------- of our data processing system.",
                    options: ["efficient", "efficiently", "efficiency", "efficiencies"],
                    correct: "efficiency",
                    translation: "新しいソフトウェアは、データ処理システムの効率性を大幅に改善しました。",
                    explanation: "「the（冠詞） + 〇〇 + of（前置詞）」という形には、必ず『名詞』が挟まれます！不可算名詞として「効率性」を表す efficiency が正解です。efficient（形容詞）、efficiently（副詞）はこの位置に入れず、efficiencies（複数形）は抽象的な概念を指す今回の文脈に合いません。",
                    hint: {
                        focus: "👀 着眼点: 空所の前後にある「the ___ of」に注目！",
                        rule: "📚 ルール: 「the ___ of」の形では名詞が入ります。接尾辞 -ency は名詞の目印です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_006",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Employees must meet all of the ------- listed in the job description before applying.",
        options: ["require", "required", "requirement", "requirements"],
        correct: "requirements",
        translation: "従業員は応募する前に、職務記述書に記載されたすべての要件を満たす必要があります。",
        explanation: "「all of the 〇〇（すべての〇〇）」の後ろには「複数形の名詞」が入ります！選択肢の中で名詞の複数形になっている requirements（要件）が正解です。require（動詞）、required（過去形/過去分詞）、requirement（名詞の単数形）は不可です。（-ment は名詞のサインです！）",
        hint: {
            focus: "👀 着眼点: 空所の前にある「all of the」に注目！",
            rule: "📚 ルール: 「all of the ___」の形では複数形の名詞が入ります。接尾辞 -ment は名詞の目印です！"
        },
        distractors: {
            "required": {
                customMessage: "🚨 惜しい！ required は過去分詞・形容詞です。ここでは「all of the ___」で名詞が必要です！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_006",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Attendance at the safety training session is ------- for all new employees.",
                    options: ["require", "required", "requirement", "requirements"],
                    correct: "required",
                    translation: "安全研修への出席はすべての新入社員に義務付けられています。",
                    explanation: "「is（be動詞） + 〇〇」の形です。「義務付けられている」という『受け身（受動態）』を作りたいので、過去分詞の required が正解です。require（動詞の原形）、requirement（名詞の単数形）、requirements（名詞の複数形）では受け身の形にならないため不可です！（be required for は頻出フレーズです）",
                    hint: {
                        focus: "👀 着眼点: 空所の前にある「is」に注目！",
                        rule: "📚 ルール: 「is + 過去分詞」で受動態を作ります。required（義務付けられた）が正解です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_007",
        type: "toeic_part5",
        timeLimit: 20,
        question: "There has been a ------- improvement in employee satisfaction since the policy change.",
        options: ["consider", "considerable", "considerably", "consideration"],
        correct: "considerable",
        translation: "方針変更以降、従業員満足度にかなりの改善が見られました。",
        explanation: "「a（冠詞）」と「improvement（名詞: 改善）」の間には、名詞を飾るための『形容詞』が入ります！選択肢の中で形容詞となる considerable（かなりの）が正解です。consider（動詞）、considerably（副詞）、consideration（名詞）を入れることはできません。（-able は形容詞のサインです！）",
        hint: {
            focus: "👀 着眼点: 空所の前後「a ___ improvement」に注目！",
            rule: "📚 ルール: 冠詞と名詞の間 → 形容詞。接尾辞 -able は形容詞の目印です！"
        },
        distractors: {
            "considerably": {
                customMessage: "🚨 惜しい！ considerably は副詞です。冠詞と名詞の間には形容詞が必要です！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_007",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The price of raw materials has risen ------- over the past six months.",
                    options: ["consider", "considerable", "considerably", "consideration"],
                    correct: "considerably",
                    translation: "原材料の価格はこの6か月間でかなり上昇しました。",
                    explanation: "has risen（上昇した）という『動詞』が、どのように上がったかを説明（修飾）するため『副詞』が必要です。正解は副詞の considerably（かなり）です！consider（動詞）、considerable（形容詞）、consideration（名詞）は動詞を修飾できないので不可です。（動詞を修飾する際は -ly が目印です！）",
                    hint: {
                        focus: "👀 着眼点: 空所が動詞「has risen」の後ろにあることに注目！",
                        rule: "📚 ルール: 動詞を修飾 → 副詞（-ly）。名詞を修飾 → 形容詞（-able）。この使い分けが600点のカギです！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_008",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The long-term ------- of the new investment strategy will be evaluated next quarter.",
        options: ["profited", "profitable", "profitability", "profitably"],
        correct: "profitability",
        translation: "新しい投資戦略の長期的な収益性は来四半期に評価される予定です。",
        explanation: "「The（冠詞） + long-term（形容詞）+ 〇〇 + of（前置詞）」の形には、必ず『名詞』が挟まれます！抽象的な名詞を表す profitability（収益性）が正解です。profited（動詞の過去形/過去分詞）、profitable（形容詞）、profitably（副詞）は、この名詞の位置に入れません。（-ity は名詞のサインです！）",
        hint: {
            focus: "👀 着眼点: 空所の前後「The long-term ___ of」に注目！",
            rule: "📚 ルール: 「the ___ of」の形では名詞が入ります。接尾辞 -ity は抽象名詞の目印です！"
        },
        distractors: {
            "profitable": {
                customMessage: "🚨 惜しい！ profitable は形容詞（利益が出る）です。「the ___ of」には名詞が必要です！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_008",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The overseas branch has become highly ------- after restructuring its operations last year.",
                    options: ["profit", "profitable", "profitability", "profitably"],
                    correct: "profitable",
                    translation: "海外支社は昨年業務を再編した後、非常に収益性が高くなりました。",
                    explanation: "「become（なる） + highly（副詞） + 〇〇」の形です！become の後ろで「〜な状態になる」と主語を説明する『形容詞』が必要です。正解は profitable（収益性の高い）です。profit（動詞/名詞）、profitability（名詞）、profitably（副詞）は「非常に〜」と説明する補語の形として不自然です。（-able は形容詞のサインです！）",
                    hint: {
                        focus: "👀 着眼点: 「has become highly」に注目！",
                        rule: "📚 ルール: become の後ろは補語（形容詞）。接尾辞 -able は形容詞の目印です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_009",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The project was completed ------- despite the unexpected budget cuts midway through.",
        options: ["success", "successful", "successfully", "succeed"],
        correct: "successfully",
        translation: "途中で予想外の予算削減があったにもかかわらず、プロジェクトは無事に完了しました。",
        explanation: "was completed（完了した）という『動詞』が、どのように完了したかを修飾するために『副詞』が必要です。副詞の successfully（無事に）が正解です！success（名詞）、successful（形容詞）、succeed（動詞）は動詞（完了した）を「どう完了したか」修飾できないため不可です。（-ly は副詞のサインです）",
        hint: {
            focus: "👀 着眼点: 空所が動詞「was completed」の直後にあることに注目！",
            rule: "📚 ルール: 動詞を修飾 → 副詞。接尾辞 -fully は副詞の目印です！"
        },
        distractors: {
            "successful": {
                customMessage: "🚨 惜しい！ successful は形容詞です。動詞 completed を修飾するには副詞 successfully が必要！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_009",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The product launch event was extremely ------- and attracted over 500 attendees.",
                    options: ["success", "successful", "successfully", "succeed"],
                    correct: "successful",
                    translation: "製品発表イベントは非常に成功し、500人以上の参加者を集めました。",
                    explanation: "「was（be動詞） + extremely（副詞） + 〇〇」の形です！be動詞の後ろで主語の状態を説明する働き（補語）がとれる『形容詞』の successful（成功した）が正解です。success（名詞）、successfully（副詞）、succeed（動詞）は、この文の構造（非常に〜だった）に合いません。（-ful は形容詞のサインです！）",
                    hint: {
                        focus: "👀 着眼点: 「was extremely」に注目！",
                        rule: "📚 ルール: be動詞の補語には形容詞。接尾辞 -ful は形容詞の目印です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_010",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The company encourages all employees to submit highly ------- ideas for improving workplace safety.",
        options: ["innovate", "innovative", "innovation", "innovatively"],
        correct: "innovative",
        translation: "同社はすべての従業員に、職場の安全性を改善するための非常に革新的なアイデアを提出するよう奨励しています。",
        explanation: "「highly（副詞）+ 〇〇 + ideas（名詞）」の形です。副詞に飾られ、後ろの名詞を飾れるのは『形容詞』だけです！innovative（革新的な）が正解です。innovate（動詞）、innovation（名詞）、innovatively（副詞）は、後ろの ideas を直接飾れないので不可です。（-tive は形容詞のサインです！）",
        hint: {
            focus: "👀 着眼点: 空所の直前にある副詞「highly（非常に）」に注目！",
            rule: "📚 ルール: 副詞（highly）が修飾できるのは形容詞です。接尾辞 -tive は形容詞の目印！"
        },
        distractors: {
            "innovation": {
                customMessage: "🚨 惜しい！ innovation は名詞（革新）です。名詞 ideas を修飾するには形容詞 innovative が必要！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_010",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Technological ------- is essential for companies that want to remain competitive in today's market.",
                    options: ["innovate", "innovative", "innovation", "innovatively"],
                    correct: "innovation",
                    translation: "今日の市場で競争力を維持したい企業にとって、技術革新は不可欠です。",
                    explanation: "「Technological（技術的な: 形容詞）+ 〇〇」で文の主語を作るために、ここには『名詞』が入ります！名詞となる innovation（革新）が正解です。innovate（動詞）、innovative（形容詞）、innovatively（副詞）は、Technological に修飾されて主語になることができません。（-tion は名詞のサインです！）",
                    hint: {
                        focus: "👀 着眼点: 空所が文の主語であり、後ろに「is」が続くことに注目！",
                        rule: "📚 ルール: 主語になれるのは名詞。接尾辞 -tion は名詞の目印です！"
                    }
                }
            }
        }
    },
    // ============================================================
    // --- Theme 2: 時制の罠 (Tense Traps) (11-20) ---
    // ============================================================
    {
        id: "toeic_600_p5_011",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Ms. Nakamura ------- for the company since she graduated from university in 2015.",
        options: ["works", "worked", "has worked", "is working"],
        correct: "has worked",
        translation: "中村さんは2015年に大学を卒業して以来、その会社で働いています。",
        explanation: "「since 〜（〜以来ずっと）」は『現在完了形（has/have + 過去分詞）』とセットで使われる超重要キーワードです！過去から今まで続いていることを表すため、has worked が正解です。works（現在形）、worked（過去形）、is working（現在進行形）は、since（これまでずっと）という期間のニュアンスに合わないため不可です。",
        hint: {
            focus: "👀 着眼点: 文中にある「since（〜以来）」に注目！",
            rule: "📚 ルール: since は「過去のある時点から今まで」を示すため、現在完了形（has/have + 過去分詞）とセットで使います！"
        },
        distractors: {
            "worked": {
                customMessage: "🚨 惜しい！ since があるので過去形ではなく現在完了形が必要です！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_011",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Mr. Kim ------- at the Seoul branch for three years before transferring to Tokyo last month.",
                    options: ["works", "worked", "has worked", "is working"],
                    correct: "worked",
                    translation: "キムさんは先月東京に転勤する前、ソウル支社で3年間働いていました。",
                    explanation: "「last month（先月）」という過去の「終わった時点」が明記されています。すでに完了した出来事なので『過去形』の worked が正解です。works（現在形）、has worked（現在完了形）、is working（現在進行形）は、終わった過去の出来事を表せないため不可です！",
                    hint: {
                        focus: "👀 着眼点: 「last month（先月）」という過去の時点に注目！",
                        rule: "📚 ルール: last month / yesterday / ago など「終わった過去」を示す語がある場合は過去形を使います。since とは違います！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_012",
        type: "toeic_part5",
        timeLimit: 20,
        question: "By the time the manager arrived, the team ------- the entire presentation.",
        options: ["finishes", "finished", "had finished", "has finished"],
        correct: "had finished",
        translation: "マネージャーが到着した時には、チームはすでにプレゼン全体を終えていました。",
        explanation: "「By the time + 過去の出来事」は、『過去完了形（had + 過去分詞）』のサインです！到着した（過去）よりも「さらに前に」終えていたことを表す had finished が正解です。finishes（現在形）、finished（過去形）、has finished（現在完了形）では、2つの過去の出来事の「時間差」を正確に表せません。",
        hint: {
            focus: "👀 着眼点: 「By the time the manager arrived（到着した時には）」に注目！",
            rule: "📚 ルール: 過去のある出来事よりもさらに前に完了した動作は、過去完了形（had + 過去分詞）で表します！"
        },
        distractors: {
            "has finished": {
                customMessage: "🚨 惜しい！ arrived が過去形なので、それより前の出来事は has finished（現在完了）ではなく had finished（過去完了）です！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_012",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The accounting department ------- the quarterly report, so you can review it now.",
                    options: ["finishes", "will finish", "had finished", "has finished"],
                    correct: "has finished",
                    translation: "経理部は四半期報告書を完成させたので、今すぐ確認できます。",
                    explanation: "「so you can review it now（だから『今』確認できます）」という一文が最大のヒント！過去の動作が『今に影響している』ため、『現在完了形』の has finished が正解です。finishes（現在形）、will finish（未来形）、had finished（過去完了形）は、いずれも「今」との繋がりを表せないため不可です！",
                    hint: {
                        focus: "👀 着眼点: 「so you can review it now（今すぐ確認できる）」に注目！",
                        rule: "📚 ルール: 過去の動作の結果が「今」に影響している場合は現在完了形。「過去のある時点より前」なら過去完了形です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_013",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The construction crew ------- the new office building by the end of next March.",
        options: ["completes", "completed", "has completed", "will have completed"],
        correct: "will have completed",
        translation: "建設チームは来年3月末までに新しいオフィスビルを完成させているでしょう。",
        explanation: "「by + 未来の時点（来年3月末までに）」がポイント！「未来のその時までに終えている」という『未来完了形』の will have completed が正解です。completes（現在形）、completed（過去形）、has completed（現在完了形）は、未来の完了を表せないため不可です！",
        hint: {
            focus: "👀 着眼点: 「by the end of next March（来年3月末までに）」に注目！",
            rule: "📚 ルール: 「by + 未来の時点」は「その時までに完了している」を表すため、未来完了形（will have + 過去分詞）を使います！"
        },
        distractors: {
            "has completed": {
                customMessage: "🚨 惜しい！ by the end of next March（来年3月まで）は未来の話なので、現在完了形は不適切です！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_013",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The design team ------- the prototype next Wednesday according to the latest schedule.",
                    options: ["completes", "completed", "will complete", "will have completed"],
                    correct: "will complete",
                    translation: "最新のスケジュールによると、デザインチームは来週水曜日にプロトタイプを完成させます。",
                    explanation: "「next Wednesday（来週の水曜日）」という未来の予定を表すため、『未来形』の will complete が正解です。completes（現在形）、completed（過去形）は時制が合わず、will have completed（未来完了形）は完了期限を示す by（〜までに）等がないため不適切です。",
                    hint: {
                        focus: "👀 着眼点: 「next Wednesday（来週の水曜日）」に注目！",
                        rule: "📚 ルール: 「by + 未来の時点」→ 未来完了。「on/next + 未来の時点」→ 単純未来。前置詞 by が完了形のカギです！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_014",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The two companies ------- business partners for more than a decade.",
        options: ["are", "has been", "have been", "had been"],
        correct: "have been",
        translation: "その2社は10年以上にわたってビジネスパートナーです。",
        explanation: "「for 〇〇（〜の間）」は期間を示すため『現在完了形』を使います。主語 The two companies（複数の会社）に合わせて、have been が正解です！are（現在形）や had been（過去完了形）は時制が合わず、has been は主語が単数の場合にしか使えません。",
        hint: {
            focus: "👀 着眼点: 「for more than a decade（10年以上）」と主語「companies」に注目！",
            rule: "📚 ルール: for は「期間」を示します。主語が複数の場合は have、単数の場合は has を使い分けましょう！"
        },
        distractors: {
            "has been": {
                customMessage: "🚨 惜しい！ 時制は合っていますが、主語が The two companies（複数形）なので has ではなく have になります！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_014",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The two firms ------- rivals for years until they merged last January.",
                    options: ["are", "were", "have been", "will be"],
                    correct: "were",
                    translation: "その2社は昨年1月に合併するまで何年もライバルでした。",
                    explanation: "「until they merged last January（昨年1月に合併するまで）」という一文から、「今はもうライバルではない（過去に終わった話）」ことがわかります。したがって『過去形』の were が正解です。are（現在形）、have been（現在完了形）、will be（未来形）はすでに終わった過去の状態を表せないため不可です。",
                    hint: {
                        focus: "👀 着眼点: 「until they merged last January（昨年1月に合併するまで）」に注目！",
                        rule: "📚 ルール: 過去に終了した状態は過去形。まだ続いている状態は現在完了形。結末が今か過去かを見分けましょう！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_015",
        type: "toeic_part5",
        timeLimit: 20,
        question: "By the time the legal team noticed the error, the client ------- the revised contract.",
        options: ["signs", "signed", "has signed", "had signed"],
        correct: "had signed",
        translation: "法務チームがエラーに気づく頃には、クライアントはすでに修正された契約書に署名していました。",
        explanation: "気づいた（noticed）より前に署名していた、という「過去のさらに過去」の話をしています。時間差を明確にするため、『過去完了形』の had signed が正解です！signs（現在形）、signed（過去形）、has signed（現在完了形）では、2つの過去の出来事の「時間差」を正確に表せません。",
        hint: {
            focus: "👀 着眼点: 「By the time ... noticed（気づく頃には）」に注目！",
            rule: "📚 ルール: 「By the time + 過去形」の構文では、それより前に完了していた出来事は過去完了形（had + 過去分詞）で表します！"
        },
        distractors: {
            "signed": {
                customMessage: "🚨 惜しい！ 2つの過去の出来事に時間差がある場合は、先に起きた方を過去完了形にします！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_015",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "All board members ------- the confidentiality agreement at yesterday's meeting.",
                    options: ["signs", "signed", "has signed", "had signed"],
                    correct: "signed",
                    translation: "すべての取締役会メンバーは昨日の会議で機密保持契約に署名しました。",
                    explanation: "「at yesterday's meeting（昨日の会議で）」という過去の「終わった時点」を示しているため、シンプルな『過去形』の signed が正解です！signs（現在形）、has signed（現在完了形）、had signed（過去完了形）は「特定の過去の時点での行動」を表すのに適していません。",
                    hint: {
                        focus: "👀 着眼点: 「at yesterday's meeting（昨日の会議で）」に注目！",
                        rule: "📚 ルール: 過去の一時点のみを示すなら単純過去形。before/after で2つの出来事に時差がある時だけ過去完了形を使います！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_016",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Online sales ------- steadily over the past three years thanks to the digital marketing strategy.",
        options: ["increase", "increased", "have been increasing", "will increase"],
        correct: "have been increasing",
        translation: "デジタルマーケティング戦略のおかげで、オンライン売上はこの3年間着実に増加し続けています。",
        explanation: "「over the past 〇〇（過去〇〇年間）」は、「過去から今までずっと〜している」という『現在完了進行形（have been + -ing）』とセットで使われます！have been increasing が正解です。increase（現在形）、increased（過去形）、will increase（未来形）は、過去から今に継続するニュアンスを持たないので不可です。",
        hint: {
            focus: "👀 着眼点: 「over the past three years（過去3年間）」と「steadily（着実に）」に注目！",
            rule: "📚 ルール: 過去から今も継続中の動作は現在完了進行形（have been -ing）。have + 過去分詞（完了形）と have been + -ing（完了進行形）を区別しましょう！"
        },
        distractors: {
            "increased": {
                customMessage: "🚨 惜しい！ increased は過去形です。over the past three years は「今も続いている」ニュアンスなので現在完了進行形が正解！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_016",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The number of customer complaints ------- sharply last month.",
                    options: ["increase", "increased", "have been increasing", "will increase"],
                    correct: "increased",
                    translation: "先月、顧客からの苦情の数が急増しました。",
                    explanation: "文末の「last month（先月）」という過去の「終わった時点」に注目します。これはすでに完了した過去の出来事を示すため、シンプルな『過去形』の increased が正解です。increase（現在形・習慣）、will increase（未来形）は時制が合わず不可。また、have been increasing（現在完了進行形）は「過去から今も続いている」ことを表すため、過去の1点を示す言葉（last / ago / yesterday）とは一緒に使えません。",
                    hint: {
                        focus: "👀 着眼点: 文末の「last month（先月）」に注目！",
                        rule: "📚 ルール: last / ago / yesterday などの「過去の1点」を示すキーワードがあれば、迷わず過去形を選びましょう！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_017",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The regional manager confirmed that headquarters ------- the budget for the expansion plan.",
        options: ["approve", "approving", "had approved", "had been approved"],
        correct: "had approved",
        translation: "地域マネージャーは、本社が拡大計画の予算をすでに承認したことを確認しました。",
        explanation: "空所の前に主語の headquarters（本社）があり、後ろに目的語の the budget（予算）があるため『能動態』の動詞が入ります！confirmed（過去形）よりも前に起こった「承認した」という出来事（大過去）を表すため、過去完了形（能動態）の had approved が正解です。had been approved は受動態のため不可。approve（現在形）は時制が合わず、approving（現在分詞）は be動詞がないため文が成立しません。",
        hint: {
            focus: "👀 着眼点: 主語 headquarters（本社）が目的語 the budget（予算）をどうするのか（能動か受動か）に注目！",
            rule: "📚 ルール: confirmed（過去形）より前の出来事は had + 過去分詞（過去完了形）！後ろに目的語があるなら能動態です。"
        },
        distractors: {
            "had been approved": {
                customMessage: "🚨 惜しい！ had been approved は受動態（承認された）です。後ろに the budget（予算を）という目的語があるため、能動態の had approved を選びましょう！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_017",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The finance committee ------- the annual budget during the board meeting held on March 5.",
                    options: ["approves", "approved", "has approved", "had approved"],
                    correct: "approved",
                    translation: "財務委員会は3月5日に開催された取締役会で年間予算を承認しました。",
                    explanation: "「on March 5（3月5日に）」という過去の一時点だけを表している文です。2つの過去の出来事の前後関係はないためシンプルな『過去形』の approved が正解です！approves（現在形）、has approved（現在完了形）、had approved（過去完了形）は、特定の過去の時点での行動を表すのに不適切です。",
                    hint: {
                        focus: "👀 着眼点: 「on March 5（3月5日に）」に注目！",
                        rule: "📚 ルール: that節の中でなく、直接的に過去の出来事を述べる場合は単純過去形で十分です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_018",
        type: "toeic_part5",
        timeLimit: 20,
        question: "By the time the new CEO takes office, the company ------- through three major restructurings.",
        options: ["goes", "went", "has gone", "will have gone"],
        correct: "will have gone",
        translation: "新しいCEOが就任する頃には、会社は3回の大規模な組織再編を経験していることになります。",
        explanation: "「By the time + 〇〇（〜する頃には）」がポイント！就任時が未来の話なので「そこまでに経験しているだろう」という『未来完了形』の will have gone が正解です。goes（現在形）、went（過去形）、has gone（現在完了形）は、未来のある時点での完了状態を表現できないため不可です！",
        hint: {
            focus: "👀 着眼点: 「By the time the new CEO takes office（就任するまでに）」に注目！",
            rule: "📚 ルール: 「by the time + 現在形」は未来のある時点を指し、それまでに完了する動作は未来完了形（will have + 過去分詞）で表します！"
        },
        distractors: {
            "has gone": {
                customMessage: "🚨 惜しい！ takes（現在形）が未来を表しているため、完了は現在完了ではなく未来完了 will have gone です！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_018",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The automotive industry ------- through significant changes since the introduction of electric vehicles.",
                    options: ["goes", "had gone", "has gone", "will have gone"],
                    correct: "has gone",
                    translation: "自動車産業は電気自動車の導入以来、大きな変化を遂げてきました。",
                    explanation: "文中の「since 〜（〜の導入以来ずっと）」は『過去から現在までの継続』を示すため、現在完了形（has + 過去分詞）の has gone が正解です。goes（現在形）、had gone（過去完了形：過去のある時点までの完了）、will have gone（未来完了形）は、since が持つ「現在まで繋がっている」という時間の感覚と合わないため不可です。",
                    hint: {
                        focus: "👀 着眼点: 「since the introduction of（〜の導入以来）」に注目！",
                        rule: "📚 ルール: since → 現在完了形。by the time → 未来完了形。過去完了（had + 過去分詞）は文中に過去の基準点が必要です。"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_019",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The quality assurance team ------- every unit before shipping begins tomorrow.",
        options: ["has inspected", "had inspected", "inspects", "will have inspected"],
        correct: "will have inspected",
        translation: "品質保証チームは明日出荷が始まる前に、すべてのユニットを検査し終えているでしょう。",
        explanation: "「明日（tomorrow）」という未来の期限が設定されています。「その時までには完了している状態」を表すため『未来完了形』の will have inspected が正解です。has inspected（現在完了形）、had inspected（過去完了形）、inspects（現在形）は、未来の期限に対応できないため不可です！",
        hint: {
            focus: "👀 着眼点: 「before shipping begins tomorrow（明日出荷が始まる前に）」に注目！",
            rule: "📚 ルール: 未来のある時点までに「完了している」予定を表すには、未来完了形（will have + 過去分詞）を使います！"
        },
        distractors: {
            "has inspected": {
                customMessage: "🚨 惜しい！ tomorrow とあるので未来の話です。現在完了ではなく未来完了形 will have inspected が正解！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_019",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Don't worry — the maintenance crew ------- the air conditioning system already.",
                    options: ["has inspected", "had inspected", "inspects", "will have inspected"],
                    correct: "has inspected",
                    translation: "ご心配なく — メンテナンスチームはすでにエアコンシステムを点検済みです。",
                    explanation: "「Don't worry（心配しないで）」と『今』伝えているのがヒント！「（今の段階で）すでに終わっていますよ」という完了状態を表すため、『現在完了形』の has inspected が正解です。had inspected（過去完了形）、inspects（現在形）、will have inspected（未来完了形）は「今」との繋がりを示せないため不可です！",
                    hint: {
                        focus: "👀 着眼点: 「Don't worry（心配しないで）」は「今」の発話です！",
                        rule: "📚 ルール: 「今の時点ですでに完了」→ 現在完了形。「未来の時点ですでに完了」→ 未来完了形。基準の時点が今か未来かで判断！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_020",
        type: "toeic_part5",
        timeLimit: 20,
        question: "If the negotiations ------- more smoothly, the deal would have been finalized last week.",
        options: ["go", "went", "had gone", "have gone"],
        correct: "had gone",
        translation: "もし交渉がもっとスムーズに進んでいたら、先週取引は成立していたでしょう。",
        explanation: "主語の後ろにある「would have been（〜していただろうに）」に注目！過去の仮定を表す『仮定法過去完了』のサインです。If節には必ず『had + 過去分詞』が入るため had gone が正解です。go（現在形）、went（過去形）、have gone（現在完了形）では仮定法の形を作れません！",
        hint: {
            focus: "👀 着眼点: 主節の「would have been finalized」に注目！",
            rule: "📚 ルール: 仮定法過去完了は「If + had + 過去分詞, would have + 過去分詞」の形で「もし〜だったら…だっただろう」という過去の後悔・仮定を表します！"
        },
        distractors: {
            "went": {
                customMessage: "🚨 惜しい！ went は仮定法過去（現在の仮定）で使います。ここでは last week（過去の仮定）なので had gone が正解！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_020",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "If the company ------- its marketing budget, it could attract more international customers.",
                    options: ["increases", "increased", "had increased", "would increase"],
                    correct: "increased",
                    translation: "もし会社がマーケティング予算を増やしたら、より多くの海外顧客を呼び込めるのに。",
                    explanation: "主節（後ろの文）に could attract（呼び込めるのに）があることから『仮定法過去（現在の仮定）』の文だと判断できます。仮定法過去では、現在の話であってもIf節の中の動詞は必ず『過去形』になるため、increased が正解です。increases（現在形）、had increased（過去完了形）、would increase（助動詞+原形）はルールに合いません。",
                    hint: {
                        focus: "👀 着眼点: 主節の「could attract」に注目！",
                        rule: "📚 ルール: 仮定法過去（現在の仮定）→ if + 過去形, would/could + 原形。仮定法過去完了（過去の仮定）→ if + had + 過去分詞, would have + 過去分詞。"
                    }
                }
            }
        }
    },
    // ============================================================
    // --- Theme 3: 前置詞vs接続詞の罠 (Preposition vs Conjunction) (21-30) ---
    // ============================================================
    {
        id: "toeic_600_p5_021",
        type: "toeic_part5",
        timeLimit: 20,
        question: "------- the heavy rain, the outdoor event proceeded as planned.",
        options: ["Despite", "Although", "Because", "However"],
        correct: "Despite",
        translation: "大雨にもかかわらず、屋外イベントは予定通り行われました。",
        explanation: "後ろに the heavy rain（大雨）という『名詞（句）』が来ています！名詞の前に置けるのは『前置詞』です。「〜にもかかわらず」の意味の前置詞 Despite が正解です。Although（接続詞）、Because（接続詞）は後ろに主語＋動詞が必要で、However（副詞）はこの位置では使えないため不可です。",
        hint: {
            focus: "👀 着眼点: 空所の直後にある「the heavy rain（名詞句）」に注目！",
            rule: "📚 ルール: 前置詞（Despite / In spite of）→ 名詞句が続く。接続詞（Although / Even though）→ 主語＋動詞の節が続く。"
        },
        distractors: {
            "Although": {
                customMessage: "🚨 惜しい！ Although は接続詞なので後ろに「主語＋動詞」の節が必要です。名詞句の前には前置詞 Despite を使います！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_021",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "------- it rained heavily throughout the day, the outdoor event proceeded as planned.",
                    options: ["Despite", "Although", "Because", "However"],
                    correct: "Although",
                    translation: "一日中激しく雨が降ったにもかかわらず、屋外イベントは予定通り行われました。",
                    explanation: "後ろに it rained heavily（激しく雨が降った）という『主語＋動詞（節）』が来ています！文の前に置けるのは『接続詞』です。逆接の文脈に合う接続詞 Although が正解です。Despite（前置詞）は名詞しか続けられず、Because（接続詞）は意味が合わず、However（副詞）は文と文を直接繋げません。",
                    hint: {
                        focus: "👀 着眼点: 空所の直後にある「it rained heavily（主語＋動詞）」に注目！",
                        rule: "📚 ルール: 名詞句 → Despite。節（主語＋動詞）→ Although。後ろの形で使い分けましょう！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_022",
        type: "toeic_part5",
        timeLimit: 20,
        question: "------- the CEO approved the merger, many employees remained skeptical about the decision.",
        options: ["Despite", "Even though", "In spite of", "Regardless"],
        correct: "Even though",
        translation: "CEOが合併を承認したにもかかわらず、多くの従業員はその決定に懐疑的でした。",
        explanation: "空所の直後に the CEO approved（CEOが承認した）という『主語＋動詞の文』が続いています！文を繋げる『接続詞』の Even though が正解です。Despite、In spite of は『前置詞』なのでうしろに文を続けられず、Regardless は副詞（単独）または regardless of（前置詞句）として使われるため不可です。",
        hint: {
            focus: "👀 着眼点: 空所の直後に「the CEO approved（主語＋動詞）」が続くことに注目！",
            rule: "📚 ルール: 接続詞（Even though / Although）は後ろに節（主語＋動詞）。前置詞（Despite / In spite of）は後ろに名詞句。"
        },
        distractors: {
            "Despite": {
                customMessage: "🚨 惜しい！ Despite は前置詞なので後ろに名詞句が来ます。主語＋動詞の節には接続詞 Even though を使います！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_022",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "------- the CEO's approval of the merger, many employees remained skeptical.",
                    options: ["Despite", "Even though", "Although", "However"],
                    correct: "Despite",
                    translation: "CEOの合併承認にもかかわらず、多くの従業員は懐疑的でした。",
                    explanation: "空所の直後は the CEO's approval（CEOの承認）という『名詞のカタマリ』です！名詞の前に置ける『前置詞』の Despite（〜にもかかわらず）が正解です！Even though、Although は『接続詞』なので動詞が必要で、However（副詞）は文を繋ぐ機能がないため不可です。",
                    hint: {
                        focus: "👀 着眼点: 「the CEO's approval（名詞句）」に注目！",
                        rule: "📚 ルール: 同じ内容でも、名詞句に書き換えれば Despite、節に書き換えれば Even though。形で判断しましょう！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_023",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The flight was delayed ------- the severe weather conditions at the departure airport.",
        options: ["because", "due to", "although", "so that"],
        correct: "due to",
        translation: "出発空港の悪天候のため、フライトは遅延しました。",
        explanation: "空所の直後は the severe weather conditions（悪天候状態）という『名詞のカタマリ』です！理由を表し、名詞の前に置ける『前置詞』の due to（〜のために）が正解です。because、although、so that はすべて『接続詞』なので、後ろに主語＋動詞の文が必要となり不可です。",
        hint: {
            focus: "👀 着眼点: 空所の直後にある「the severe weather conditions（名詞句）」に注目！",
            rule: "📚 ルール: due to → 名詞句。because → 節（主語＋動詞）。原因を表す表現でも、後ろの形で使い分けます！"
        },
        distractors: {
            "because": {
                customMessage: "🚨 惜しい！ because は接続詞なので後ろに「主語＋動詞」の節が必要です。名詞句には due to を使います！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_023",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The flight was delayed ------- the weather was extremely severe at the departure airport.",
                    options: ["because", "due to", "although", "so that"],
                    correct: "because",
                    translation: "出発空港の天候が非常に厳しかったため、フライトは遅延しました。",
                    explanation: "空所の直後に the weather was（天候が〜だった）という『主語＋動詞の文』が続いています！文を繋げて理由を表す『接続詞』の because が正解です。due to は『前置詞』なので名詞しか置けません。although（逆接）、so that（目的）は文脈に合わないため不可です。",
                    hint: {
                        focus: "👀 着眼点: 「the weather was（主語＋動詞）」に注目！",
                        rule: "📚 ルール: 名詞句 → due to / owing to。節（S+V）→ because / since。後ろの形で判断！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_024",
        type: "toeic_part5",
        timeLimit: 20,
        question: "------- the new policy has been implemented, customer satisfaction scores have improved.",
        options: ["Since", "Due to", "Despite", "Owing to"],
        correct: "Since",
        translation: "新しい方針が実施されてから、顧客満足度スコアが改善しました。",
        explanation: "空所の直後に the new policy has been ...（新しい方針が〜された）という『主語＋動詞の文』が続いています！選択肢の中で文を繋ぐことができる『接続詞』は Since だけです。Due to、Despite、Owing to はすべて『前置詞』なので、名詞しか後ろに置けず不可です。",
        hint: {
            focus: "👀 着眼点: 空所の直後に「the new policy has been implemented（主語＋動詞＋完了形）」が続くことに注目！",
            rule: "📚 ルール: Since は接続詞として「〜して以来」（時間）と「〜なので」（原因）の2つの意味があります。どちらも後ろに節が来ます！"
        },
        distractors: {
            "Due to": {
                customMessage: "🚨 惜しい！ Due to は前置詞なので後ろに名詞句が来ます。節（S+V）の前には接続詞 Since を使います！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_024",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "------- the implementation of the new policy, customer satisfaction scores have improved.",
                    options: ["Because", "Due to", "Despite", "While"],
                    correct: "Due to",
                    translation: "新しい方針の実施により、顧客満足度スコアが改善しました。",
                    explanation: "空所の直後は the implementation（実施）という『名詞』です！理由を表す『前置詞』の Due to（〜により）が正解です！Because、While は『接続詞』なので動詞が必要で、Despite（〜にもかかわらず）は逆接となり文脈に合いません。",
                    hint: {
                        focus: "👀 着眼点: 「the implementation（名詞）」に注目！",
                        rule: "📚 ルール: 節 → Since / Because。名詞句 → Due to / Owing to。同じ因果関係でも形が変わります！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_025",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The workshop will be held on Friday ------- enough participants register by Wednesday.",
        options: ["unless", "without", "despite", "provided that"],
        correct: "provided that",
        translation: "水曜日までに十分な参加者が登録すれば、ワークショップは金曜日に開催されます。",
        explanation: "空所の直後に enough participants register という『主語＋動詞の文』が来ています。文を繋げて「〜という条件で」を表す『接続詞』の provided that が正解です！without、despite は『前置詞』なので不可。unless（もし〜でなければ）は文脈として意味が通らなくなってしまうため不可です。",
        hint: {
            focus: "👀 着眼点: 空所の直後に「enough participants register（主語＋動詞）」が続くことに注目！",
            rule: "📚 ルール: provided that / as long as は接続詞で「〜する限り・〜という条件で」。後ろに節（S+V）が来ます！"
        },
        distractors: {
            "without": {
                customMessage: "🚨 惜しい！ without は前置詞なので後ろに名詞句や動名詞が来ます。節（S+V）の前には接続詞が必要です！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_025",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The workshop cannot be held ------- sufficient registration from participants.",
                    options: ["unless", "without", "despite", "provided that"],
                    correct: "without",
                    translation: "参加者からの十分な登録がなければ、ワークショップは開催できません。",
                    explanation: "空所の直後は sufficient registration（十分な登録）という『名詞のカタマリ』です！名詞の前に置けて「〜がなければ」という条件を表す『前置詞』の without が正解です。unless、provided that は『接続詞』なので不可、despite（〜にもかかわらず）は意味が合わないため不可です。",
                    hint: {
                        focus: "👀 着眼点: 「sufficient registration（名詞句）」に注目！",
                        rule: "📚 ルール: 節（S+V）→ unless / provided that。名詞句 → without / in the absence of。"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_026",
        type: "toeic_part5",
        timeLimit: 20,
        question: "------- its small size, the startup has managed to secure contracts with several major corporations.",
        options: ["Although", "In spite of", "Because", "While"],
        correct: "In spite of",
        translation: "小さな規模にもかかわらず、そのスタートアップはいくつかの大手企業との契約を獲得しました。",
        explanation: "空所の直後は its small size（その小さな規模）という『名詞のカタマリ』です！名詞の前に置けるのは『前置詞』の In spite of（〜にもかかわらず）が正解です！Although、Because、While はすべて『接続詞』であり、後ろに主語＋動詞の文が必要なため不可です。",
        hint: {
            focus: "👀 着眼点: 「its small size（名詞句）」に注目！",
            rule: "📚 ルール: In spite of / Despite に続くのは名詞句のみ。Although / Even though / While に続くのは節（S+V）のみです。"
        },
        distractors: {
            "Although": {
                customMessage: "🚨 惜しい！ Although は接続詞なので後ろに節が必要です。名詞句には In spite of を使います！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_026",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "------- the startup is relatively small, it has secured contracts with several major corporations.",
                    options: ["Although", "In spite of", "Because of", "Since"],
                    correct: "Although",
                    translation: "そのスタートアップは比較的小さいが、いくつかの大手企業との契約を獲得しました。",
                    explanation: "空所の直後に the startup is（スタートアップが〜である）という『主語＋動詞の文』が続いています！文を繋ぐことができる『接続詞』で、かつ逆接の意味になる Although（〜であるけれども）が正解です。In spite of、Because of は『前置詞』なので不可。Since は理由や期間を表すため文脈に合いません。",
                    hint: {
                        focus: "👀 着眼点: 「the startup is（主語＋動詞）」に注目！",
                        rule: "📚 ルール: 名詞句 → In spite of。節 → Although。後ろの形で確実に判断できます！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_027",
        type: "toeic_part5",
        timeLimit: 20,
        question: "------- the outcome of the election, the company plans to expand operations in Southeast Asia.",
        options: ["Regardless of", "Even if", "Although", "In case"],
        correct: "Regardless of",
        translation: "選挙の結果にかかわらず、会社は東南アジアでの事業拡大を計画しています。",
        explanation: "空所の直後は the outcome（結果）という『名詞』です！名詞の前に置けて、「〜にかかわらず」という意味を表す『前置詞』の Regardless of が正解です！Even if、Although、In case はすべて『接続詞』の働きを持ち、後ろに主語＋動詞が必要なため不可です。",
        hint: {
            focus: "👀 着眼点: 「the outcome of the election（名詞句）」に注目！",
            rule: "📚 ルール: Regardless of → 名詞句。Even if → 節（S+V）。どちらも「〜にかかわらず」ですが、後ろの形が違います！"
        },
        distractors: {
            "Even if": {
                customMessage: "🚨 惜しい！ Even if は接続詞なので後ろに節が必要です。名詞句には Regardless of を使います！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_027",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "------- the economy slows down, the company will continue to invest in research and development.",
                    options: ["Regardless of", "Even if", "Despite", "In case"],
                    correct: "Even if",
                    translation: "たとえ経済が減速しても、会社は研究開発への投資を続けるでしょう。",
                    explanation: "空所の直後に the economy slows down（経済が減速する）という『主語＋動詞の文（節）』が来ています。文を繋げて「たとえ〜だとしても」という条件を表す『接続詞』の Even if が正解です。Regardless of と Despite は『前置詞』なので直後に名詞しか置けず不可。In case（〜するといけないので・〜に備えて）は文脈に合いません。",
                    hint: {
                        focus: "👀 着眼点: 「the economy slows down（主語＋動詞）」に注目！",
                        rule: "📚 ルール: 前置詞（Regardless of / Despite）の後ろは名詞、接続詞（Even if）の後ろは主語＋動詞の節が来ます！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_028",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Revenue increased this quarter, ------- operating costs also rose significantly.",
        options: ["whereas", "unlike", "despite", "in spite of"],
        correct: "whereas",
        translation: "今四半期の収益は増加しましたが、一方で営業コストも大幅に上昇しました。",
        explanation: "空所の直後に operating costs ... rose（営業コストが上昇した）という『主語＋動詞の文』が続いています！文を繋げて「〜である一方で」という対比を表せる『接続詞』の whereas が正解です。unlike、despite、in spite of はすべて『前置詞』であり、後ろに文（S+V）を置けないため不可です。",
        hint: {
            focus: "👀 着眼点: 空所の後ろに「operating costs also rose（主語＋動詞）」が続くことに注目！",
            rule: "📚 ルール: whereas（〜である一方で）は対比を示す接続詞で、後ろに節が来ます。unlike は前置詞で名詞句が来ます！"
        },
        distractors: {
            "unlike": {
                customMessage: "🚨 惜しい！ unlike は前置詞なので後ろに名詞句が来ます。節（S+V）の前には接続詞 whereas を使います！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_028",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "------- last year's results, this quarter's revenue figures show a strong upward trend.",
                    options: ["whereas", "Unlike", "While", "Although"],
                    correct: "Unlike",
                    translation: "昨年の結果とは異なり、今四半期の収益は力強い上昇傾向を示しています。",
                    explanation: "空所の直後は last year's results（昨年の結果）という『名詞のカタマリ』です！名詞の前に置けて「〜とは異なり」という対比を示す『前置詞』の Unlike が正解です！whereas、While、Although はすべて『接続詞』であるため、後ろに動詞が必要となり不可です。",
                    hint: {
                        focus: "👀 着眼点: 「last year's results（名詞句）」に注目！",
                        rule: "📚 ルール: 節で対比 → whereas / while。名詞句で対比 → unlike。"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_029",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The project will not be approved ------- the team submits a detailed risk assessment report.",
        options: ["without", "unless", "despite", "regardless of"],
        correct: "unless",
        translation: "チームが詳細なリスク評価報告書を提出しない限り、プロジェクトは承認されません。",
        explanation: "空所の直後に the team submits（チームが提出する）という『主語＋動詞の文』が続いています！文を繋げて「〜しない限り」という否定の条件を表す『接続詞』の unless が正解です。without、despite、regardless of はすべて『前置詞』なので、後ろに主語＋動詞の文を置けないため不可です。",
        hint: {
            focus: "👀 着眼点: 「the team submits（主語＋動詞）」に注目！",
            rule: "📚 ルール: unless は「〜しない限り」を表す接続詞で、後ろに節が来ます。without は前置詞で名詞句が来ます！"
        },
        distractors: {
            "without": {
                customMessage: "🚨 惜しい！ without は前置詞です。後ろに節（S+V）がある場合は接続詞 unless を使います！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_029",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The project will not be approved ------- a detailed risk assessment report.",
                    options: ["without", "unless", "despite", "regardless of"],
                    correct: "without",
                    translation: "詳細なリスク評価報告書なしでは、プロジェクトは承認されません。",
                    explanation: "空所の直後は a detailed risk assessment report（報告書）という『名詞のカタマリ』です！名詞の前に置けて「〜なしでは」という条件を表す『前置詞』の without が正解です。unless は『接続詞』なので不可。despite、regardless of も前置詞ですが、文脈が通らなくなるため不可です。",
                    hint: {
                        focus: "👀 着眼点: 「a detailed risk assessment report（名詞句）」に注目！",
                        rule: "📚 ルール: 節 → unless。名詞句 → without。同じ「なければ」でも後ろの形で判断！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_030",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Ms. Park will attend the conference ------- her schedule permits.",
        options: ["if", "in case of", "due to", "despite"],
        correct: "if",
        translation: "スケジュールが許せば、パクさんは会議に出席します。",
        explanation: "空所の直後に her schedule permits（スケジュールが許す）という『主語＋動詞の文』が続いています！文を繋げて「もし〜なら」という条件を表す『接続詞』の if が正解です。in case of、due to、despite はすべて『前置詞』なので、後ろに文を続けることができず不可です。",
        hint: {
            focus: "👀 着眼点: 「her schedule permits（主語＋動詞）」に注目！",
            rule: "📚 ルール: if（もし〜なら）は接続詞で後ろに節。in case of は複合前置詞で後ろに名詞句。"
        },
        distractors: {
            "in case of": {
                customMessage: "🚨 惜しい！ in case of は前置詞なので後ろに名詞句が来ます。節（S+V）には接続詞 if を使います！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_030",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "------- an emergency, please contact the security desk on the first floor immediately.",
                    options: ["If", "In case of", "Because", "Despite"],
                    correct: "In case of",
                    translation: "緊急の場合は、すぐに1階のセキュリティデスクに連絡してください。",
                    explanation: "空所の直後は an emergency（緊急事態）という『名詞』です！名詞の前に置けて、「〜の場合には」と備えを表す『（群）前置詞』の In case of が正解です。If、Because は『接続詞』なので不可、Despite（〜にもかかわらず）は逆接となり文脈に合いません。",
                    hint: {
                        focus: "👀 着眼点: 「an emergency（名詞句）」に注目！",
                        rule: "📚 ルール: 節 → if。名詞句 → in case of。日本語では同じ「もし〜なら」でも英語では形で使い分けます！"
                    }
                }
            }
        }
    },
    // ============================================================
    // --- Theme 4: 語彙の罠 (Vocabulary Traps) (31-40) ---
    // ============================================================
    {
        id: "toeic_600_p5_031",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The new regulations will ------- all employees working in the manufacturing division.",
        options: ["affect", "effect", "effective", "affecting"],
        correct: "affect",
        translation: "新しい規制は、製造部門で働くすべての従業員に影響を及ぼすでしょう。",
        explanation: "助動詞 will の後ろには『動詞の原形』が必要です！動詞の原形の affect（影響を及ぼす）が正解です。effect（名詞）、effective（形容詞）、affecting（現在分詞/動名詞）は will の直後に入れないため不可です。",
        hint: {
            focus: "👀 着眼点: 空所の前にある「will」に注目！",
            rule: "📚 ルール: affect は動詞（〜に影響する）、effect は名詞（影響・効果）。will + 動詞の原形なので affect が正解！"
        },
        distractors: {
            "effect": {
                customMessage: "🚨 惜しい！ effect は名詞で「影響・効果」という意味です。will の後には動詞 affect が必要です！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_031",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The ------- of the new policy on employee morale has been overwhelmingly positive.",
                    options: ["affect", "effect", "effective", "affecting"],
                    correct: "effect",
                    translation: "新しい方針が従業員の士気に与えた影響は、圧倒的にポジティブでした。",
                    explanation: "「The（冠詞） + 〇〇 + of（前置詞）」の中には名詞が挟まれます！名詞の effect（影響）が正解です。affect（動詞の原形）、effective（形容詞）、affecting（動詞のing形）は、この名詞のポジションに入れないため不可です。",
                    hint: {
                        focus: "👀 着眼点: 「The ___ of（〜の影響）」に注目！",
                        rule: "📚 ルール: affect = 動詞（影響する）。effect = 名詞（影響）。The ___ of の形では名詞 effect！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_032",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The company plans to ------- employee salaries by five percent next fiscal year.",
        options: ["raise", "rise", "risen", "raising"],
        correct: "raise",
        translation: "会社は来年度に従業員の給与を5%引き上げる予定です。",
        explanation: "to の後ろには動詞の原形が入り、すぐ後ろに employee salaries という目的語（〇〇を）があります。「〜を上げる」という『他動詞』の原形 raise が正解です。rise（自動詞）、risen（過去分詞）、raising（動名詞/現在分詞）は不可です。",
        hint: {
            focus: "👀 着眼点: 空所の後ろに「employee salaries（目的語）」があることに注目！",
            rule: "📚 ルール: raise（〜を上げる）= 他動詞（目的語が必要）。rise（上がる）= 自動詞（目的語なし）。目的語があるので raise！"
        },
        distractors: {
            "rise": {
                customMessage: "🚨 惜しい！ rise は自動詞で「（自然に）上がる」。目的語がある場合は他動詞 raise（〜を上げる）を使います！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_032",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Housing prices in the metropolitan area have ------- sharply over the last two years.",
                    options: ["raise", "risen", "raised", "raising"],
                    correct: "risen",
                    translation: "都市部の住宅価格はこの2年間で急激に上昇しました。",
                    explanation: "have の後ろには『過去分詞』が入ります。また、すぐ後ろに目的語がなく、「自然に上昇した」という意味になるため『自動詞』の過去分詞 risen が正解です。raise（原形）、raised（他動詞の過去分詞）、raising（現在分詞）は文法的に入らない、または目的語が必要なため不可です。",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろに目的語がないことに注目！",
                        rule: "📚 ルール: raise - raised - raised（他動詞）。rise - rose - risen（自動詞）。目的語の有無で判断！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_033",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Please ------- that all documents are submitted before the application deadline.",
        options: ["ensure", "enclose", "insure", "endure"],
        correct: "ensure",
        translation: "申請期限前にすべての書類が提出されるようにしてください。",
        explanation: "空所の直後に that 節が続いており、「（〜すること）を確実にする」という意味を作る『ensure』が正解です！Please ensure that 〜 は超頻出フレーズです。enclose（同封する）、insure（保険をかける）、endure（耐える）は文脈に合わない引っかけのダミーです。",
        hint: {
            focus: "👀 着眼点: 空所の後ろに「that節」が続くことに注目！",
            rule: "📚 ルール: ensure that 〜（〜を確実にする）。enclose（〜を同封する）などのスペルが似ている単語に注意！"
        },
        distractors: {
            "enclose": {
                customMessage: "🚨 惜しい！ enclose は「〜を同封する」。that 節を後ろに取り、「〜を確実にする」を意味するのは ensure です！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_033",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The project manager ------- the client that the final deliverables would be ready on time.",
                    options: ["endorsed", "assured", "insured", "endured"],
                    correct: "assured",
                    translation: "プロジェクトマネージャーはクライアントに、最終成果物が期日通りに完成すると保証しました。",
                    explanation: "空所の直後に the client（人）が来て、さらに that 節が続いています！「（人）に〜を保証する（安心させる）」という意味を作れる『assured（assureの過去形）』が正解です。endorsed（承認した）、insured（保険をかけた）、endured（耐えた）は文脈が合わない引っかけのダミーです。",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろの「the client（人）」とその後の「that節」に注目！",
                        rule: "📚 ルール: assure + 人 + that節（人に〜と保証する・安心させる）。"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_034",
        type: "toeic_part5",
        timeLimit: 20,
        question: "All conference attendees will receive a ------- copy of the keynote speaker's new book.",
        options: ["compliment", "compliments", "complimentary", "complemented"],
        correct: "complimentary",
        translation: "会議の参加者全員に、基調講演者の新刊が無料で配布されます。",
        explanation: "a ------- copy（〇〇な1冊）という名詞の前に置くため「形容詞」が必要です。complimentary は「無料の・優待の」という意味を持つ形容詞で、complimentary copy（無料贈呈本）はTOEIC超頻出の決まり文句です！compliment（名詞/動詞の原形）や compliments（三単現/複数形）はコピーを直接修飾できず不可。complemented（eのスペル：補完された）は文脈に合わない引っかけのダミーです。",
        hint: {
            focus: "👀 着眼点: a [     ] copy という並びに注目！名詞 copy を修飾できる品詞を探します。",
            rule: "📚 ルール: 名詞を修飾できるのは形容詞です。complimentary = 無料の・優待の（形容詞）。"
        },
        distractors: {
            "complemented": {
                customMessage: "🚨 惜しい！ complemented（補完された）では意味が合いません。「無料の」を意味する形容詞 complimentary を選びましょう！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_034",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The two departments offer ------- services that together provide a complete solution for clients.",
                    options: ["complement", "complements", "complementary", "complimented"],
                    correct: "complementary",
                    translation: "その2つの部門は補完的なサービスを提供しており、合わせて顧客に完全なソリューションを提供しています。",
                    explanation: "offer ------- services の名詞の前に置くため「形容詞」が必要です。together provide a complete solution（合わせて完全になる）から、「互いに補い合う・補完的な」という意味を持つ形容詞 complementary が正解です。complement（動詞/名詞の原形）や complements（三単現/複数形）は品詞が合わず不可。complimented（iのスペル：褒められた）は文脈に合わない引っかけのダミーです。",
                    hint: {
                        focus: "👀 着眼点: offer [     ] services という並びに注目！名詞 services を修飾できる品詞を探します。",
                        rule: "📚 ルール: 名詞を修飾できるのは形容詞です。complementary = 互いに補い合う・補完的な（形容詞）。"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_035",
        type: "toeic_part5",
        timeLimit: 20,
        question: "We regret to inform you that we cannot ------- your application at this time.",
        options: ["accept", "except", "expect", "exempt"],
        correct: "accept",
        translation: "残念ながら、現時点ではご応募を受け付けることができません。",
        explanation: "cannot の後ろには動詞の原形が入り、文脈から「応募を受け付けることができない」となるため accept（受け入れる）が正解です。except（前置詞）、expect（期待する）、exempt（免除する）は品詞や文脈が合わないため不可です。",
        hint: {
            focus: "👀 着眼点: 文脈「応募を受け付けられない」を読み取りましょう！",
            rule: "📚 ルール: accept = 受け入れる（動詞）。except = 〜を除いて（前置詞）。スペルも発音も似ていますが意味が全く違います！"
        },
        distractors: {
            "except": {
                customMessage: "🚨 惜しい！ except は前置詞で「〜を除いて」。動詞として「受け入れる」なら accept です！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_035",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "All employees ------- those on parental leave are required to attend the annual safety seminar.",
                    options: ["accept", "except", "expect", "exempt"],
                    correct: "except",
                    translation: "育児休暇中の社員を除き、全従業員が年次安全セミナーに参加する必要があります。",
                    explanation: "「育休中の人を除いて全員（All employees）」という文脈です。「〜を除いて」という条件を表す『前置詞』の except が正解です。accept（受け入れる）、expect（期待する）は『動詞』なので不可、exempt（免除された）は『形容詞/動詞』なのでこの位置には入れません。",
                    hint: {
                        focus: "👀 着眼点: 「All employees ___ those on parental leave（育休中の人を除き全員）」に注目！",
                        rule: "📚 ルール: accept = 受け入れる（動詞）。except = 〜を除いて（前置詞）。意味で判断しましょう！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_036",
        type: "toeic_part5",
        timeLimit: 20,
        question: "After careful review, the committee decided to ------- the proposal without modification.",
        options: ["adopt", "adapt", "adept", "adopted"],
        correct: "adopt",
        translation: "慎重な審査の後、委員会は提案を修正なしでそのまま採用することにしました。",
        explanation: "to の後ろには動詞の原形が入ります。修正なしでそのまま受け入れるという意味の『他動詞』の原形 adopt（採用する）が正解です。adapt（適応させる）は意味が異なり、adept（熟練した形容詞）、adopted（過去形/過去分詞）は文法的に入らないため不可です。",
        hint: {
            focus: "👀 着眼点: 「提案を______することにした」という文脈を読み取りましょう！",
            rule: "📚 ルール: adopt = 採用する・養子にする。adapt = 適応する・改作する。1文字違いで意味が全く異なります！"
        },
        distractors: {
            "adapt": {
                customMessage: "🚨 惜しい！ adapt は「適応させる・改作する」。提案を「採用する」なら adopt です！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_036",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The company had to ------- its marketing strategy to meet the changing needs of consumers.",
                    options: ["adopt", "adapt", "adept", "adapted"],
                    correct: "adapt",
                    translation: "会社は消費者の変化するニーズに対応するため、マーケティング戦略を適応させる必要がありました。",
                    explanation: "to の後ろには動詞の原形が入ります。「変化するニーズ」に合わせて形を変えるという文脈から、原形 adapt（適応させる）が正解です。adopt（採用する）は意味が合わず、adept（熟練した形容詞）、adapted（過去形/過去分詞）は文法的に入らないため不可です。",
                    hint: {
                        focus: "👀 着眼点: 「to meet the changing needs（変化するニーズに対応する）」に注目！",
                        rule: "📚 ルール: adopt = そのまま採用する。adapt = 状況に合わせて調整する。変化への対応は adapt！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_037",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Please ------- to the next page for detailed instructions on how to complete the application form.",
        options: ["proceed", "precede", "process", "procedure"],
        correct: "proceed",
        translation: "申請書の記入方法の詳細については、次のページにお進みください。",
        explanation: "Please（〜してください）の後ろなので「動詞の原形」が必要です。空所の直後に to があるため、「〜へ進む」という意味の proceed（自動詞）が正解です！proceed to でTOEIC超頻出です。precede（先行する）や process（処理する）は直後に to を置けません。procedure（手順）は名詞なので Please の直後には入りません。",
        hint: {
            focus: "👀 着眼点: 「to the next page（次のページへ）」に注目！",
            rule: "📚 ルール: proceed = 進む・続ける。precede = 先行する・前に来る。proceed to the next page は頻出表現！"
        },
        distractors: {
            "precede": {
                customMessage: "🚨 惜しい！ precede は「〜に先行する」。「次のページに進む」は proceed to です！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_037",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "A brief orientation session will ------- the main workshop to help participants get acquainted.",
                    options: ["proceed", "precede", "process", "procedure"],
                    correct: "precede",
                    translation: "参加者が交流するために、メインのワークショップの前に短いオリエンテーションが行われます。",
                    explanation: "will（助動詞）の後ろなので動詞の原形が入ります。空所の直後に「メインのワークショップ（目的語）」があるため、「〜に先行する（〜の前に行われる）」という他動詞 precede が正解です！proceed（進む）は後ろに to などの前置詞が必要なので不可。process（処理する）は意味が合わず、procedure（手順）は名詞なので入れません。",
                    hint: {
                        focus: "👀 着眼点: 文脈から「メインの前に行われる」を読み取りましょう！",
                        rule: "📚 ルール: proceed = 前に進む。precede = 前に来る・先行する。「pre-（前の）」がヒント！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_038",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The country's ------- growth has slowed down significantly over the last two quarters.",
        options: ["economic", "economical", "economics", "economy"],
        correct: "economic",
        translation: "その国の経済成長は、過去2四半期で著しく減速しました。",
        explanation: "後ろの growth（成長）という名詞を修飾する『形容詞』が必要です。国や社会規模の「経済の」を表す economic が正解です（economic growth = 経済成長）！economical（節約になる/お得な）を入れると「節約になる成長」という不自然な意味になるスペル引っかけです。economics（経済学）、economy（経済）はどちらも名詞なので不可です。",
        hint: {
            focus: "👀 着眼点: 後ろの「growth（成長）」に注目！",
            rule: "📚 ルール: economic growth（経済成長）は超頻出！ economical は「節約になる・お得な」という意味です！"
        },
        distractors: {
            "economical": {
                customMessage: "🚨 惜しい！ economical は「節約的な・お得な」。経済政策には economic を使います！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_038",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The new hybrid vehicle is highly ------- and can travel over 800 kilometers on a single tank of fuel.",
                    options: ["economic", "economical", "economics", "economy"],
                    correct: "economical",
                    translation: "新しいハイブリッド車は非常に経済的で、1回の給油で800キロ以上走行できます。",
                    explanation: "「１回の給油で〜」という文脈から、「燃費が良い・節約になる」という意味の形容詞が必要です。正解は economical（経済的な・お得な）です。類語の economic を入れると「ハイブリッド車は経済に関連している」という不自然な意味になるスペル引っかけです。economics（経済学）、economy（経済）はどちらも名詞なので不可です。",
                    hint: {
                        focus: "👀 着眼点: 「800 kilometers on a single tank（1回の給油で800km）」に注目！",
                        rule: "📚 ルール: economic = 経済の（マクロ的）。economical = 節約的な（実用的）。車の燃費は economical！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_039",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The ------- date for the new product launch has been moved from March to May.",
        options: ["expected", "expecting", "expectation", "expectedly"],
        correct: "expected",
        translation: "新製品の発売予定日が3月から5月に変更されました。",
        explanation: "The と date の間には、date（名詞）を飾る『形容詞（または分詞）』が入ります。「予想された日」という意味になる過去分詞の expected が正解です。expecting（予想している日）だと意味が通らず、expectation（名詞）、expectedly（副詞）は名詞を飾れないため不可です。",
        hint: {
            focus: "👀 着眼点: 空所の後ろにある名詞「date」に注目！",
            rule: "📚 ルール: 過去分詞は形容詞として名詞の前に置けます。expected date（予定日）、scheduled meeting（予定された会議）など！"
        },
        distractors: {
            "expectation": {
                customMessage: "🚨 惜しい！ expectation は名詞で「期待・予想」。名詞 date を修飾するには形容詞的な expected が必要！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_039",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The new system has exceeded all ------- in terms of speed and reliability.",
                    options: ["expected", "expecting", "expectations", "expectedly"],
                    correct: "expectations",
                    translation: "新しいシステムは速度と信頼性の点であらゆる期待を上回りました。",
                    explanation: "「すべての〜（all 〇〇）」の後ろには『名詞』が入ります！「期待」という意味の名詞 expectations が正解です。expected（過去分詞）、expecting（現在分詞）、expectedly（副詞）は名詞の位置に入れないため不可です。",
                    hint: {
                        focus: "👀 着眼点: 「exceeded all ___（すべての___を上回った）」に注目！",
                        rule: "📚 ルール: exceed expectations（期待を上回る）はTOEIC超頻出の表現です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_040",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The human resources department will ------- a thorough background check on all final candidates.",
        options: ["conduct", "contract", "construct", "contain"],
        correct: "conduct",
        translation: "人事部は最終候補者全員に徹底的な身元調査を実施します。",
        explanation: "「徹底的な身元調査を〇〇する」という文脈に合う『動詞』を選びます。調査を「実施する」を表す conduct が正解です！contract（契約する）、construct（建設する）、contain（含む）はいずれも「調査を〜する」という目的語の繋がりとして不自然なため不可です。",
        hint: {
            focus: "👀 着眼点: 「a thorough background check（徹底的な身元調査）」に注目！",
            rule: "📚 ルール: conduct = 実施する。conduct a survey / check / investigation / research はすべてTOEIC頻出コロケーション！"
        },
        distractors: {
            "contract": {
                customMessage: "🚨 惜しい！ contract は「契約する」。調査を「実施する」は conduct です！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_040",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The city government plans to ------- a local construction firm to renovate the central library.",
                    options: ["conduct", "contract", "construct", "contain"],
                    correct: "contract",
                    translation: "市は中央図書館を改修するため、地元の建設会社と契約する予定です。",
                    explanation: "「地元の建設会社と〇〇する」という文脈に合う動詞を選びます。contract（契約を結ぶ）が正解です！conduct（実施する）、construct（建設する）、contain（含む）は、「会社と〜する」という文脈に合わないため不可です。",
                    hint: {
                        focus: "👀 着眼点: 「a local construction firm（地元の建設会社）を_____する」を読み取りましょう！",
                        rule: "📚 ルール: conduct = 調査・研究を実施する。contract = 契約する。似た綴りでも文脈で区別！"
                    }
                }
            }
        }
    },
    // ============================================================
    // --- Theme 5: 構文＋コロケーションの罠 (Structure & Collocation) (41-50) ---
    // ============================================================
    {
        id: "toeic_600_p5_041",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The new policy will benefit not only full-time employees ------- part-time workers as well.",
        options: ["and", "or", "but also", "as well as"],
        correct: "but also",
        translation: "新しい方針は、正社員だけでなくパートタイム労働者にも利益をもたらします。",
        explanation: "文中の not only に注目！英語のルールとして、not only A が来たら後ろには必ず but also B がペアーで続きます。and（A and B）、or（either A or B）、as well as（単独で〜と同様にと使う）では not only とのペアーを作れないため不可です。",
        hint: {
            focus: "👀 着眼点: 文中の「not only」に注目！",
            rule: "📚 ルール: not only A but also B は「AだけでなくBも」。not only が来たら but also を探しましょう！"
        },
        distractors: {
            "and": {
                customMessage: "🚨 惜しい！ not only の相方は and ではなく but also です。not only ... but also ... は決まった組み合わせ！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_041",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The training program covers both technical skills ------- interpersonal communication.",
                    options: ["and", "or", "but also", "as well as"],
                    correct: "and",
                    translation: "研修プログラムは技術スキルと対人コミュニケーションの両方をカバーしています。",
                    explanation: "文中の both に注目！both A が来たら、後ろには必ず and B がペアーで続きます。or は either のペア、but also は not only のペアです。as well as は A as well as B で使いますが both とは一緒に使えないため不可です。",
                    hint: {
                        focus: "👀 着眼点: 文中の「both」に注目！",
                        rule: "📚 ルール: both ... and ...（両方とも）。not only ... but also ...（〜だけでなく）。ペアを正しく覚えましょう！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_042",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Neither the marketing director ------- the sales manager was available for the client meeting.",
        options: ["or", "and", "nor", "but"],
        correct: "nor",
        translation: "マーケティングディレクターも営業マネージャーも、クライアントとの会議に出席できませんでした。",
        explanation: "文頭の neither に注目！neither A が来たら、後ろには必ず nor B が続きます（AもBも〜ない）。or は either のペア、and は both のペア、but は not A but B のペアとなるため不可です。",
        hint: {
            focus: "👀 着眼点: 文頭の「Neither」に注目！",
            rule: "📚 ルール: neither A nor B（AもBも〜ない）。neither の後は必ず nor です！"
        },
        distractors: {
            "or": {
                customMessage: "🚨 惜しい！ or は either の相方です。neither の相方は nor！either...or / neither...nor のペアを覚えましょう！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_042",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Participants may choose either the morning session ------- the afternoon session.",
                    options: ["or", "and", "nor", "but"],
                    correct: "or",
                    translation: "参加者は午前のセッションか午後のセッションのどちらかを選べます。",
                    explanation: "文中の either に注目！either A が来たら、後ろには必ず or B が続きます。and は both のペア、nor は neither のペア、but は not A but B のペアなので、この文脈では不可です。",
                    hint: {
                        focus: "👀 着眼点: 文中の「either」に注目！",
                        rule: "📚 ルール: either ... or ...（どちらか）。neither ... nor ...（どちらも〜ない）。ペアを混同しないように！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_043",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The board of directors will ------- a final decision on the merger by the end of this month.",
        options: ["make", "do", "take", "have"],
        correct: "make",
        translation: "取締役会は今月末までに合併に関する最終決定を下す予定です。",
        explanation: "空所の後ろの a decision（決定）とセットで使われる動詞の組み合わせ（コロケーション）を選びます。「決定を下す」は make a decision です！do、take、have では「決定を下す」という一連のフレーズにならないため不可です。",
        hint: {
            focus: "👀 着眼点: 空所の後ろにある「a final decision」に注目！",
            rule: "📚 ルール: make a decision / choice / effort / mistake / progress — これらはすべて make とのコロケーションです！"
        },
        distractors: {
            "do": {
                customMessage: "🚨 惜しい！ do a decision とは言いません。決定を下す = make a decision です！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_043",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The accounting department needs to ------- a thorough review of all expense reports.",
                    options: ["make", "do", "take", "put"],
                    correct: "do",
                    translation: "経理部はすべての経費報告書の徹底的な見直しを行う必要があります。",
                    explanation: "空所の後ろの a review（見直し）とセットで使われる動詞を選びます。「見直しを行う」は do a review を使います！make、take、put では「行為を行う（do）」ニュアンスのフレーズを作れないため不可です。",
                    hint: {
                        focus: "👀 着眼点: 「a thorough review（徹底的な見直し）」に注目！",
                        rule: "📚 ルール: do a review / research / work / business。make a decision / effort / mistake。動詞＋名詞の組み合わせは暗記が必要！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_044",
        type: "toeic_part5",
        timeLimit: 20,
        question: "We should ------- advantage of the current low interest rates to refinance the company's debt.",
        options: ["make", "do", "take", "get"],
        correct: "take",
        translation: "会社の負債を借り換えるため、現在の低金利を利用すべきです。",
        explanation: "空所の後ろの advantage of とセットで使われる動詞を選びます。「〜を利用する」という意味の熟語 take advantage of が正解です！make、do、get では advantage と結びつくフレーズにならないため不可です。",
        hint: {
            focus: "👀 着眼点: 「advantage of（〜の利点）」に注目！",
            rule: "📚 ルール: take advantage of（利用する）/ take action（行動する）/ take measures（対策を取る）— advantage は take と組みます！"
        },
        distractors: {
            "make": {
                customMessage: "🚨 惜しい！ make advantage of とは言いません。advantage を利用する = take advantage of です！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_044",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The company needs to ------- significant progress on the infrastructure project before winter.",
                    options: ["make", "do", "take", "get"],
                    correct: "make",
                    translation: "会社は冬までにインフラプロジェクトで大きな進歩を遂げる必要があります。",
                    explanation: "空所の後ろの progress（進歩）とセットで使われる動詞を選びます。「進歩する」は make progress です！do、take、get では progress と結びつくフレーズにならないため不可です。",
                    hint: {
                        focus: "👀 着眼点: 「significant progress（大きな進歩）」に注目！",
                        rule: "📚 ルール: take advantage / take action。make progress / make a decision。それぞれの名詞の相方を覚えましょう！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_045",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The supervisor will ------- detailed instructions to all new employees during the orientation session.",
        options: ["give", "make", "do", "have"],
        correct: "give",
        translation: "上司はオリエンテーションで全新入社員に詳細な指示を出します。",
        explanation: "空所の後ろの instructions（指示）とセットになる動詞を選びます。「指示を（相手に）与える」というイメージから、give instructions が正解です！make、do、have では「指示を外に出す」というコロケーションにならないため不可です。",
        hint: {
            focus: "👀 着眼点: 「detailed instructions（詳細な指示）」に注目！",
            rule: "📚 ルール: give instructions / advice / feedback / permission — 「相手に渡す」イメージの名詞は give と組みます！"
        },
        distractors: {
            "make": {
                customMessage: "🚨 惜しい！ make instructions とは言いません。指示を出す = give instructions です！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_045",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The logistics team needs to ------- arrangements for the international shipment by Friday.",
                    options: ["give", "make", "do", "have"],
                    correct: "make",
                    translation: "物流チームは金曜日までに国際出荷の手配をする必要があります。",
                    explanation: "空所の後ろの arrangements（手配）とセットになる動詞を選びます。「手配をする・準備をする」という鉄板フレーズの make arrangements が正解です！give、do、have では arrangements と結びつく自然なフレーズにならないため不可です。",
                    hint: {
                        focus: "👀 着眼点: 「arrangements（手配・準備）」に注目！",
                        rule: "📚 ルール: make arrangements / reservations / preparations。give instructions / advice。名詞ごとに相方の動詞が違います！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_046",
        type: "toeic_part5",
        timeLimit: 20,
        question: "After months of negotiation, the two parties finally ------- an agreement on the joint venture terms.",
        options: ["reached", "arrived", "came", "approached"],
        correct: "reached",
        translation: "数ヶ月の交渉の末、両者はジョイントベンチャーの条件について合意に達しました。",
        explanation: "空所の直後に前置詞（atなど）がなく、直接 an agreement（合意）が来ています。「合意に達する」という意味で、すぐ後ろに名詞を置ける『他動詞』の reached が正解です！arrived（atが必要）、came（toが必要）は自動詞なので不可、approached（近づいた）は意味が合わないため不可です。",
        hint: {
            focus: "👀 着眼点: 空所の後の「an agreement（名詞）」に直接繋がっていることに注目！",
            rule: "📚 ルール: reach = 他動詞（直後に名詞）。arrive at / come to = 自動詞（前置詞が必要）。意味が同じでも形が違います！"
        },
        distractors: {
            "arrived": {
                customMessage: "🚨 惜しい！ arrive を使う場合は arrive at an agreement のように前置詞の at が必要です！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_046",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The team leader ------- an effort to include all members in the decision-making process.",
                    options: ["put", "made", "did", "took"],
                    correct: "made",
                    translation: "チームリーダーは意思決定プロセスにすべてのメンバーを含める努力をしました。",
                    explanation: "空所の後ろの an effort（努力）とセットで使われる動詞を選びます。「努力する」は make an effort が正解です！（過去形のmade）。put、did、took では、単語の組み合わせとして自然な「努力する」のフレーズにならないため不可です。",
                    hint: {
                        focus: "👀 着眼点: 「an effort（努力）」に注目！",
                        rule: "📚 ルール: 日本語の『努力する』に惑わされず、make an effort を一つの塊として覚えましょう！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_047",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Clients can ------- an order directly through the company's online portal at any time.",
        options: ["place", "put", "set", "make"],
        correct: "place",
        translation: "顧客は会社のオンラインポータルを通じて、いつでも直接注文できます。",
        explanation: "空所の後ろの an order（注文）とセットで使われる動詞の組み合わせを選びます。「注文を出す・注文する」は place an order が正解です！put、set、make は an order と組み合わせて「注文する」というフレーズを作れないため不可です。",
        hint: {
            focus: "👀 着眼点: 「an order（注文）」に注目！",
            rule: "📚 ルール: place an order（注文する）/ place an advertisement（広告を出す）— order は place と組みます！"
        },
        distractors: {
            "make": {
                customMessage: "🚨 惜しい！ make an order は日本語話者に多い間違いです。正しくは place an order！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_047",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Would you like to ------- a reservation for the conference room on Thursday afternoon?",
                    options: ["place", "put", "set", "make"],
                    correct: "make",
                    translation: "木曜日の午後に会議室の予約をされますか？",
                    explanation: "空所の後ろの a reservation（予約）とセットで使われる動詞を選びます。「予約する」は make a reservation が正解です！place、put、set では「予約する」というコロケーションを作れないため不可です。",
                    hint: {
                        focus: "👀 着眼点: 「a reservation（予約）」に注目！",
                        rule: "📚 ルール: place an order（注文）。make a reservation（予約）。名詞ごとに相方の動詞が異なります！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_048",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The city council voted to ------- immediate action to address the traffic congestion issue.",
        options: ["make", "do", "take", "give"],
        correct: "take",
        translation: "市議会は交通渋滞問題に対処するため、即時行動を起こすことを決議しました。",
        explanation: "空所の後ろの action（行動）とセットで使われる動詞を選びます。「行動を起こす」は take action が正解です！make、do、give では「〜を起こす」というコロケーションとして不自然なため不可です。",
        hint: {
            focus: "👀 着眼点: 「immediate action（即時行動）」に注目！",
            rule: "📚 ルール: take action / measures / steps（行動/対策/手順を取る）— action は take と組みます！"
        },
        distractors: {
            "make": {
                customMessage: "🚨 惜しい！ make action とは言いません。行動を起こす = take action です！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_048",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The marketing team has ------- great strides in improving brand awareness this quarter.",
                    options: ["made", "done", "held", "given"],
                    correct: "made",
                    translation: "マーケティングチームは今四半期、ブランド認知度の向上に大きな進歩を遂げました。",
                    explanation: "空所の後ろの strides（前進・進歩）とセットで使われる動詞を選びます。「大きな進歩を遂げる」は make strides（ここでは完了形のmade）が正解です！done、held、given はコロケーションとして結びつかないため不可です。",
                    hint: {
                        focus: "👀 着眼点: 「great strides（大きな進歩）」に注目！",
                        rule: "📚 ルール: take action（行動する）。make strides / progress（進歩する）。それぞれのペアを覚えましょう！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_049",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The research institute plans to ------- a comprehensive survey on consumer spending habits.",
        options: ["conduct", "consult", "construct", "commit"],
        correct: "conduct",
        translation: "研究所は消費者の支出習慣に関する包括的な調査を実施する予定です。",
        explanation: "空所の後ろの a survey（調査）を「実施する」という意味の動詞を選びます。調査の実施には conduct が正解です！consult（相談する）、construct（建設する）、commit（委ねる）はいずれも調査と結びつかないため不可です。",
        hint: {
            focus: "👀 着眼点: 空所の後の「a comprehensive survey（包括的な調査）」に注目！",
            rule: "📚 ルール: 単語の見た目（con-/com-）に惑わされず、survey と結びつく動詞を選びましょう！"
        },
        distractors: {
            "consult": {
                customMessage: "🚨 惜しい！ consult は「相談する・参照する」です。調査を実施するのは conduct です！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_049",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Please ------- the employee handbook for information regarding paid leave.",
                    options: ["consult", "conduct", "construct", "commit"],
                    correct: "consult",
                    translation: "有給休暇に関する情報については、従業員ハンドブックを参照してください。",
                    explanation: "空所の後ろの the employee handbook（ハンドブック）を「参照する」という意味の動詞を選びます。正解は consult です！conduct（実施する）、construct（建設する）、commit（委ねる）は文脈として意味が通らなくなるため不可です。",
                    hint: {
                        focus: "👀 着眼点: 後ろに続く「the employee handbook（ハンドブック）」に注目！",
                        rule: "📚 ルール: consult = ①人（専門家など）に相談する ②物（マニュアルや辞書）を参照する。②の意味を覚えましょう！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_600_p5_050",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The CEO ------- a brief speech at the annual awards ceremony to honor outstanding employees.",
        options: ["delivered", "spoke", "expressed", "stated"],
        correct: "delivered",
        translation: "CEOは年次表彰式で優秀な社員を称えるため、短いスピーチを行いました。",
        explanation: "空所の後ろの a speech（スピーチ）とセットで使われる動詞を選びます。「スピーチをする」は deliver a speech (過去形のdelivered) が正解です！spoke（直接目的語を取れない）、expressed（表現した）、stated（述べた）は a speech と直接結びつかないため不可です。",
        hint: {
            focus: "👀 着眼点: 「a brief speech（短いスピーチ）」に注目！",
            rule: "📚 ルール: deliver / give a speech（スピーチする）。deliver は「届ける」から「言葉を届ける → スピーチする」という意味の拡張！"
        },
        distractors: {
            "spoke": {
                customMessage: "🚨 惜しい！ spoke は自動詞として使うか、言語しか直接目的語に取れません。「スピーチを行う」には deliver を使います！",
                followUpQuestion: {
                    id: "toeic_600_p5_f_050",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The logistics company ------- over 10,000 packages to customers across the country every day.",
                    options: ["delivers", "speaks", "expresses", "states"],
                    correct: "delivers",
                    translation: "その物流会社は毎日全国の顧客に1万個以上の荷物を配達しています。",
                    explanation: "空所の後ろの packages（荷物）を「届ける・配達する」という意味になる動詞を選びます。正解は delivers です！speaks、expresses、states はすべて発言に関する動詞であり、物理的な荷物には使えないため不可です。",
                    hint: {
                        focus: "👀 着眼点: 「10,000 packages（1万個の荷物）」に注目！",
                        rule: "📚 ルール: deliver a speech（スピーチする）も deliver packages（荷物を届ける）も、根底には「届ける」という意味があります！"
                    }
                }
            }
        }
    },
];
