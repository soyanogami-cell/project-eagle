export const part5_unit1 = [
    // --- Theme 1: Office Routine (1-10) ---
    {
        id: "toeic_500_p5_001",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The new printer will be ------- in the main office tomorrow morning.",
        options: ["install", "installed", "installing", "installation"],
        correct: "installed",
        translation: "新しいプリンターは明日の朝、メインオフィスに設置されます。",
        explanation: "『be動詞 ＋ 過去分詞（〜ed）』で「〜される」という受け身の形を作ります。プリンターは自ら設置するのではなく「設置される」側なので、installed（設置される）が正解です！install（設置する）は原形、installing（設置している）は進行形なので不可です。installation（設置）は名詞なので、be動詞の直後に単独で入ることはありません。",
        hint: {
            focus: "👀 着眼点: 空所の直前にある『will be』に注目！",
            rule: "📚 ルール: 『be動詞 ＋ 過去分詞（〜ed）』で受け身（〜される）を表します。プリンターは「設置される」側なので、選択肢の中で過去分詞はどれでしょう？"
        },
        distractors: {
            "installing": {
                customMessage: "🚨 惜しい！ will be の後ろには -ing も来ますが、この問題の主語はプリンター（される側）でした！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_001",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The IT team will be ------- the new security software tomorrow morning.",
                    options: ["install", "installed", "installing", "installation"],
                    correct: "installing",
                    translation: "ITチームは明日の朝、新しいセキュリティソフトをインストールしているところでしょう（インストールする予定です）。",
                    explanation: "主語のITチームは、ソフトを「自らインストールする（能動）」側です。受け身（〜される）ではなく、「〜しているところだ（進行形）」を作る installing が正解です！install（インストールする）は原形のため will be の後ろには続かず、installed（インストールされる）は受け身になってしまうため不自然です。installation（インストール）は名詞なので不可です。",
                    hint: {
                        focus: "👀 着眼点: 主語『The IT team（人/組織）』と、空所の前の『will be』に注目！",
                        rule: "📚 ルール: 人がソフトウェアを「自ら〜する（能動）」ので、受け身（-ed）ではなく『will be -ing（〜しているところだ）』の形が必要です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_002",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Please review the attached report and return ------- to Ms. Davis by Friday.",
        options: ["it", "its", "itself", "they"],
        correct: "it",
        translation: "添付されたレポートを確認し、金曜日までにデイビスさんに返却してください。",
        explanation: "「添付されたレポート」という直前のモノ（単数）を指すため、「それを」という意味になる目的格の代名詞 it を選びます！its（それの）は後ろに名詞が必要で、itself（それ自身を）は主語と同じものを指す時に使います。they（それら）は複数形なので、単数のレポートを指すには使えません。",
        hint: {
            focus: "👀 着眼点: 空所の直前にある『return（返却する）』という動詞に注目！",
            rule: "📚 ルール: 動詞の後ろには「〜（目的語）」が入ります。直前に出てきた「the attached report（単数のモノ）」を受ける目的格の代名詞はどれでしょう？"
        },
        distractors: {
            "itself": {
                customMessage: "🚨 惜しい！ itself（それ自身）は、主語と同じものを目的語にする時に使います！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_002",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The new coffee machine in the break room turns ------- off automatically after two hours.",
                    options: ["it", "its", "itself", "they"],
                    correct: "itself",
                    translation: "休憩室の新しいコーヒーメーカーは、2時間後に自動的に電源が切れます（自分自身をオフにします）。",
                    explanation: "主語の「機械」が、『自分自身を』オフにするという風に、主語と目的語が同じ人・モノになる場合は itself（〜自身）を使います！it（それを）にすると「（他の）何かを」という意味になり不自然です。its（それの）は後ろに名詞がなく不可、they（それら）はここでは文法的に入りません。",
                    hint: {
                        focus: "👀 着眼点: 主語の『coffee machine（機械）』と、動詞『turns（〜を無効にする、切る）』の関係に注目！",
                        rule: "📚 ルール: 機械が『自分自身を』オフにするという風に、主語と目的語が同じ場合は『itself（再帰代名詞）』を用います！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_003",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The marketing team usually ------- a brief meeting every Monday at 9 A.M.",
        options: ["was holding", "holds", "holding", "will hold"],
        correct: "holds",
        translation: "マーケティングチームは通常、毎週月曜日の午前9時に短い会議を開きます。",
        explanation: "usually（通常）や every Monday（毎週月曜日）など「普段の習慣」を表す場合、動詞は必ず『現在形』になります！主語が単数なので holds が正解です。was holding（〜していた）は過去進行形、will hold（〜する予定だ）は未来形なので不可。holding（〜している）はbe動詞がないため単独では使えません。",
        hint: {
            focus: "👀 着眼点: 文中にある『usually（通常）』や『every Monday（毎週）』に注目！",
            rule: "📚 ルール: 日常の習慣を表す場合は「現在形」を使います！過去の動作や進行形の選択肢は除外しましょう。"
        },
        distractors: {
            "was holding": {
                customMessage: "🚨 惜しい！ usually（通常）は「現在」の習慣を表すため、過去進行形は入りません！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_003",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The marketing team ------- a meeting when the fire alarm suddenly went off.",
                    options: ["was holding", "holds", "holding", "will hold"],
                    correct: "was holding",
                    translation: "火災報知器が突然鳴った時、マーケティングチームは会議を開いていました。",
                    explanation: "「火災報知器が鳴った時（when〜）」という過去の瞬間に、「ちょうど会議を開いている最中だった」という進行中の状態を表すため、過去進行形（was + -ing）を使います！holds（開催する）は現在形、will hold（開催する予定だ）は未来形のため過去の出来事には使えません。holding単独では動詞として機能しないため不可です。",
                    hint: {
                        focus: "👀 着眼点: 文の後半にある『when ... went off（〜が鳴った時）』に注目！",
                        rule: "📚 ルール: 過去のある瞬間に「ちょうど〜していた」という進行中の状態を表すには【過去進行形（was + -ing）】が必要です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_004",
        type: "toeic_part5",
        timeLimit: 20,
        question: "All employees must wear their ID badges ------- entering the laboratory.",
        options: ["before", "under", "between", "inside"],
        correct: "before",
        translation: "全従業員は研究室に入る前にIDバッジを着用しなければなりません。",
        explanation: "「研究室に入る（entering）前に、着用しなければならない」という時間の前後関係を表すため before（〜の前に）が正解です！under（〜の下に）、between（〜の間に）、inside（〜の内側に）はいずれも場所を表す前置詞なので、この文脈では不自然です。",
        hint: {
            focus: "👀 着眼点: 空所の直後にある『entering（〜に入る）』という動作のタイミングに注目！",
            rule: "📚 ルール: 「入る前に、着用しなければならない」という時間の前後関係を表す前置詞（接続詞）が必要です。"
        },
        distractors: {
            "inside": {
                customMessage: "🚨 惜しい！ entering（〜に入る）という動詞（動名詞）の前なので inside は不自然です！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_004",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Taking photographs is strictly prohibited ------- the research laboratory.",
                    options: ["before", "under", "between", "inside"],
                    correct: "inside",
                    translation: "研究所内での写真撮影は固く禁じられています。",
                    explanation: "「研究室の『中で』」というように、特定の空間や建物の中を表す場所の前置詞 inside が正解です！before（〜の前に）は時間を表すため不自然で、under（〜の下に）、between（〜の間に）も場所として「研究室の下・間」はおかしいためダミーの選択肢です。",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろにある『the research laboratory（研究室）』という「場所」に注目！",
                        rule: "📚 ルール: 「〜の内部・〜の中で」という特定の空間を表す場所の前置詞が必要です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_005",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The manager was highly ------- with the sales figures for this quarter.",
        options: ["please", "pleases", "pleasing", "pleased"],
        correct: "pleased",
        translation: "マネージャーは今四半期の売上高に非常に満足していました。",
        explanation: "英語では「人が感情を抱く」時は受け身の形（過去分詞：〜ed）を使います。be pleased with（〜に満足している）は超頻出の決まり文句で正解です！please（喜ばせる）、pleases（現在形・単数）、pleasing（喜ばせるような）は、いずれも「人」が主語の場合の感情表現としては使えません。",
        hint: {
            focus: "👀 着眼点: 主語の『The manager（人）』と、空所の後ろの『with』に注目！",
            rule: "📚 ルール: 「人が〜の感情を抱いている」状態は過去分詞（-ed）で表し、後ろに with が続くことが多いです。「〜に満足している」という頻出の熟語です！"
        },
        distractors: {
            "pleasing": {
                customMessage: "🚨 惜しい！ please は「喜ばせる」という意味。人が主語なら「喜ばされる（pleased）」になります！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_005",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The newly renovated restaurant has a very ------- atmosphere with soft music and warm lighting.",
                    options: ["please", "pleases", "pleasing", "pleased"],
                    correct: "pleasing",
                    translation: "新しく改装されたレストランは、柔らかな音楽と温かい照明で非常に心地よい雰囲気を持っています。",
                    explanation: "良い雰囲気（atmosphere）が「人間を心地よくさせる」という関係になり、『〜させる（能動）』側を表す -ing形 の pleasing が正解です！pleased は人間が「満足させられた（満足した）」時に使うので、雰囲気を修飾することはできません。please や pleases は動詞の形なので、名詞の直前には入りません。",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろにあって修飾される名詞『atmosphere（雰囲気）』に注目！",
                        rule: "📚 ルール: 雰囲気が（人間を）「心地よく【させる】」のであり、「心地よくさせられている」わけではありません！『〜させる』を表す現在分詞（-ing）を選びましょう。"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_006",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Mr. Lee ------- the revised budget proposal to the finance department yesterday.",
        options: ["submits", "submitted", "submitting", "submit"],
        correct: "submitted",
        translation: "リーさんは昨日、改訂された予算案を財務部に提出しました。",
        explanation: "文末に yesterday（昨日）という過去の時間を表すキーワードがあるため、動詞は必ず過去形（-ed）の submitted が正解です！submits（現在形）、submit（原形）は時制が合わず不可。submitting（〜している）はbe動詞がないため単独の動詞としては使えません。",
        hint: {
            focus: "👀 着眼点: 文末にある『yesterday（昨日）』という時を表すキーワードに注目！",
            rule: "📚 ルール: 過去の出来事なので、過去形（-ed）を選ぶ必要があります！原形や現在形、-ing形は入りません。"
        },
        distractors: {
            "submits": {
                customMessage: "🚨 惜しい！ 文末に yesterday と過去の時制があったことに気づけましたか？",
                followUpQuestion: {
                    id: "toeic_500_p5_f_006",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Ms. Tanaka always ------- her weekly sales report to the director before 5 P.M. on Fridays.",
                    options: ["submits", "submitted", "submitting", "submit"],
                    correct: "submits",
                    translation: "田中さんは常に、金曜日の午後5時前に週間売上報告書をディレクターに提出します。",
                    explanation: "always（いつも）や on Fridays（毎週金曜日）など「普段の習慣」を表す場合、動詞は『現在形』になります。主語（Ms. Tanaka）が三人称単数なので s がつく submits が正解です！submitted（過去形）は普段の習慣には合わず、submit（原形）は主語が三人称単数なので不可。submitting は単独では動詞になれません。",
                    hint: {
                        focus: "👀 着眼点: 文中の『always（いつも）』や『on Fridays（毎週金曜日に）』に注目！",
                        rule: "📚 ルール: 「普段の習慣」を表す時は現在形を使います！主語（Ms. Tanaka）が三人称単数なので、動詞に -s がついた形を選びましょう。"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_007",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Could you send me a ------- of the contract as soon as possible?",
        options: ["copy", "copying", "copied", "copier"],
        correct: "copy",
        translation: "できるだけ早く契約書の写し（コピー）を送っていただけますか？",
        explanation: "a や the の後ろには原則として「名詞」が続きます。「一部のコピー（写し）」という意味になる名詞 copy が正解です！copying（〜すること）や copied（〜された）は動詞の形なので a の直後にそのまま置くのは不自然です。copier は「コピー機」という意味になってしまうため文脈に合いません。",
        hint: {
            focus: "👀 着眼点: 空所の直前にある冠詞『a』に注目！",
            rule: "📚 ルール: 冠詞（a/an/the）の後には原則として「名詞」が続きます。「写し・コピー」を意味する名詞はどれでしょう？（copierは「コピー機」です！）"
        },
        distractors: {
            "copied": {
                customMessage: "🚨 惜しい！ a の後ろには基本的に名詞が来ますよ！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_007",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "I need all of these important documents ------- and filed by the end of the day.",
                    options: ["copy", "copying", "copied", "copier"],
                    correct: "copied",
                    translation: "今日中に、これらの重要な書類をすべてコピーしてファイルに綴じる必要があります。",
                    explanation: "書類（documents）は自らコピーするのではなく人間によって「コピーされる」側です！受け身（〜される）の意味を持つ過去分詞（-ed）の copied が正解になります。copy（原形）や copying（現在分詞・能動態）では書類が自分でコピーすることになり不可。copier（コピー機）は名詞の並びになり意味が通りません。",
                    hint: {
                        focus: "👀 着眼点: 空所の前の目的語『documents（書類）』と、空所の後ろの『and filed（〜され、そして綴じられる）』に注目！",
                        rule: "📚 ルール: 書類は自らコピーするのではなく「コピー【される】側」です！受け身の意味合いを持つ過去分詞（-ed）が必要です。"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_008",
        type: "toeic_part5",
        timeLimit: 20,
        question: "We need to order more office ------- because the storage room is almost empty.",
        options: ["supplies", "supplied", "supply", "supplying"],
        correct: "supplies",
        translation: "備品室がほとんど空なので、オフィス用品を追加注文する必要があります。",
        explanation: "「office supplies（オフィス用品・備品）」というTOEICの鉄板フレーズです！物理的なモノとしての備品を指す場合は複数形の supplies を使うのがルールです。supply（単数形）は「供給」という行為を指すことが多く不可。supplied（供給された）や supplying（供給している）は動詞の形なので名詞の後ろに単独では入りません。",
        hint: {
            focus: "👀 着眼点: 空所の直前にある『office』と、後ろの『almost empty（保管室が空）』に注目！",
            rule: "📚 ルール: 保管室が空なので「オフィス用品・備品」を注文する必要があります。「office 〜」で備品という意味になる頻出の複数名詞が入ります！"
        },
        distractors: {
            "supply": {
                customMessage: "🚨 惜しい！ 文房具や備品を指す「オフィス用品」は複数形で office supplies と言います！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_008",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The local factory had to shut down because the ------- of electricity was interrupted.",
                    options: ["supplies", "supplied", "supply", "supplying"],
                    correct: "supply",
                    translation: "電力の供給が途絶えたため、地元の工場は操業を停止しなければなりませんでした。",
                    explanation: "ここの空所には「電力の『供給』」という【行為】を表す単語が入ります。行為や状態を表す抽象名詞の supply（単数形）が正解です！supplies（複数形）にすると「物理的な備品」の意味に寄ってしまうため不自然です。supplied（過去形）や supplying（〜している）は the と of の間には入れません。",
                    hint: {
                        focus: "👀 着眼点: Theとofに挟まれた空所には「名詞」が入ります。文脈「電力の〇〇が途絶えた」に注目！",
                        rule: "📚 ルール: 「（行為としての）供給」という意味で使われる場合は、抽象名詞扱いとなり単数形である『supply』が使われます（複数形suppliesだと「備品という物理的なモノ」になります）。"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_009",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The upcoming seminar will focus ------- improving communication skills in the workplace.",
        options: ["in", "on", "at", "to"],
        correct: "on",
        translation: "今後のセミナーは、職場でのコミュニケーションスキルの向上に焦点を当てます。",
        explanation: "「〜に焦点を当てる、〜に集中する」は focus on という決まったセットの表現（熟語）です！TOEICでも日常会話でも超頻出なので、必ず focus on で覚えましょう。in、at、to は focus とセットで「焦点を当てる」という意味を作ることはできないため不可です。",
        hint: {
            focus: "👀 着眼点: 空所の直前にある『focus（焦点を当てる）』に注目！",
            rule: "📚 ルール: 「〜に焦点を当てる、〜に集中する」は focus に続く特定の前置詞を使った決まり文句です！"
        },
        distractors: {
            "in": {
                customMessage: "🚨 惜しい！ 「〜に焦点を当てる」は focus on という決まり文句です！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_009",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Our company is planning to invest heavily ------- renewable energy technologies this year.",
                    options: ["in", "on", "at", "to"],
                    correct: "in",
                    translation: "当社は今年、再生可能エネルギー技術に多額の投資をする計画です。",
                    explanation: "先ほどの focus on のように、特定の動詞は決まった前置詞とセットで使われます。「〇〇に投資する」は invest in 〇〇 という決まり文句です！on、at、to は invest と組み合わせて使うことは原則ないため、ダミーの選択肢です。",
                    hint: {
                        focus: "👀 着眼点: 空所の前の動詞『invest（投資する）』に注目！",
                        rule: "📚 ルール: TOEIC超頻出！「〇〇に投資する」は【invest in 〇〇】という決まり文句です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_010",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Employees are not allowed to use the conference room ------- making a reservation in advance.",
        options: ["without", "outside", "above", "behind"],
        correct: "without",
        translation: "従業員は事前に予約することなしに会議室を使用することは許可されていません。",
        explanation: "前置詞 without の直後に -ing形（動名詞）を続けると、「〜することなしに（〜せずに）」という意味を作れます。ここでは「予約することなしに」となる without が正解！outside（〜の外に）、above（〜の上に）、behind（〜の後ろに）は特定の場所を表す前置詞なので、making（動作）の直前には置けません。",
        hint: {
            focus: "👀 着眼点: 空所の後の『making（〜すること）』と、文意「予約を〜に使用してはいけない」に注目！",
            rule: "📚 ルール: 「〜することなしに（〜せずに）」という意味を作る前置詞が入ります。"
        },
        distractors: {
            "outside": {
                customMessage: "🚨 惜しい！ 「〜なしで（without）」と「外で（outside）」を混同していませんか？",
                followUpQuestion: {
                    id: "toeic_500_p5_f_010",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "All visitors are asked to wait ------- the conference room until their name is called.",
                    options: ["without", "outside", "above", "behind"],
                    correct: "outside",
                    translation: "全ての訪問者は、名前が呼ばれるまで会議室の外で待つよう求められています。",
                    explanation: "ここでは場所や位置を表す前置詞が必要です。呼ばれるまでは入れないので、「会議室の『外側で』」という意味になる outside（〜の外で）が正解です！without（〜なしで）は場所を表す前置詞ではないため不可。above（〜の上に）や behind（〜の後ろに）では「会議室の屋根の上で」「会議室の裏で」待つことになり不自然です。",
                    hint: {
                        focus: "👀 着眼点: 空所の前の『wait（待つ）』と後ろの『the conference room（会議室）』に注目！",
                        rule: "📚 ルール: 呼ばれるまでは会議室に「入れない」ため、「会議室の【外側で】」待つことになりますよ！"
                    }
                }
            }
        }
    },

    // --- Theme 2: HR & Employment (11-20) ---
    {
        id: "toeic_500_p5_011",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Each employee is required to update ------- emergency contact information annually.",
        options: ["his", "him", "he", "himself"],
        correct: "his",
        translation: "各従業員は、緊急連絡先情報を毎年更新することが求められています。",
        explanation: "名詞（information）の前に置いて「彼の〇〇」という意味を作るため、所有格の代名詞 his が正解です！him（彼を）や he（彼は）を名詞の前にそのまま置くことはできません。himself（彼自身を）は、主語と同じ人物を目的語にする場合に使うためここでは不可です。",
        hint: {
            focus: "👀 着眼点: 空所の後ろにある『emergency contact information（緊急連絡先情報）』という名詞に注目！",
            rule: "📚 ルール: 名詞の前に置くことができるのは「〜の」という意味を持つ所有格の代名詞です！"
        },
        distractors: {
            "himself": {
                customMessage: "🚨 惜しい！ update は情報（information）にかかるので「彼のものである情報（his information）」が適切です！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_011",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The CEO ------- will be attending the orientation session for new hires.",
                    options: ["his", "him", "he", "himself"],
                    correct: "himself",
                    translation: "CEO自身が、新入社員のオリエンテーションに出席する予定です。",
                    explanation: "主語（The CEO）の直後に置いて、「CEO『自らが』」と強調する役割を持つ himself（再帰代名詞）が正解です！his（彼の）、him（彼を）、he（彼は）を主語の直後に連続して置くと文法的に崩れてしまうためダミーの選択肢です。",
                    hint: {
                        focus: "👀 着眼点: 主語の『The CEO』の直後に空所があることに注目！",
                        rule: "📚 ルール: 「CEO【自らが】」というように、直前の名詞を強調する役割として『再帰代名詞（-self）』を使うことができます！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_012",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Candidates applying for the management position ------- have at least five years of experience.",
        options: ["must", "can", "may", "would"],
        correct: "must",
        translation: "管理職に応募する候補者は、少なくとも5年の経験を持たなければなりません。",
        explanation: "「最低5年の経験を持っていなければならない」という必須条件やルールを表すため、must（〜しなければならない）が正解です！can（〜できる）、may（〜してもよい）、would（〜だろう）では、必須の条件にならず文意が弱くなってしまいます。",
        hint: {
            focus: "👀 着眼点: 文意「最低5年の経験を〇〇（応募の必須条件）」に注目！",
            rule: "📚 ルール: 「〜である義務がある、〜しなければならない」という条件・必要性を表す助動詞が入ります！"
        },
        distractors: {
            "would": {
                customMessage: "🚨 惜しい！ 条件を満たす「義務」なので must が入ります！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_012",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "I ------- like to request a copy of the annual financial report, please.",
                    options: ["must", "can", "may", "would"],
                    correct: "would",
                    translation: "年次財務報告書のコピーをお願いしたいのですが。",
                    explanation: "「〜したいのですが」と丁寧に相手に依頼や希望を伝える would like to 〜 は、ビジネス英語の超頻出フレーズです！must、can、may に like to を繋げてこのような丁寧な依頼表現を作ることはできないため、すべて不可となります。",
                    hint: {
                        focus: "👀 着眼点: 空所の直後にある『like to 〜』というフレーズに注目！",
                        rule: "📚 ルール: 「〜したいのですが」と丁寧に相手に依頼・希望を伝える場合、『〇〇 like to』という定型表現を使います！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_013",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The orientation for new hires will ------- place on the third floor.",
        options: ["take", "make", "have", "do"],
        correct: "take",
        translation: "新入社員向けのオリエンテーションは3階で行われます。",
        explanation: "イベントなどが「開催される、行われる」という意味を持つ take place という超頻出の決まり文句（熟語）です！make place（場所を作る）、have place、do place という表現で「開催される」という意味にはならないため、take 以外はすべてダミーです。",
        hint: {
            focus: "👀 着眼点: 空所の直後にある『place』に注目！",
            rule: "📚 ルール: 行事やイベントが「開催される、行われる」という意味になる 〇〇 place という超頻出熟語です。"
        },
        distractors: {
            "have": {
                customMessage: "🚨 惜しい！ 「開催される」は take place と言います！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_013",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "All employees ------- access to the company's online training portal.",
                    options: ["take", "make", "have", "do"],
                    correct: "have",
                    translation: "全従業員は会社のオンライントレーニングポータルにアクセスできます（アクセス権を持っています）。",
                    explanation: "「〜へのアクセス権を『持っている』」という状態を表すため、動詞の have が正解です。have access to 〜 でTOEIC頻出のセットフレーズになっています！take（取る）、make（作る）、do（する）では「（電子的な）アクセス権」という名詞と意味がうまく繋がりません。",
                    hint: {
                        focus: "👀 着眼点: 空所の直後にある『access to（〜へのアクセス権）』に注目！",
                        rule: "📚 ルール: TOEIC超頻出！「〜へのアクセス権を【持っている】」という意味になるため、〇〇 access to という決まり文句になります。"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_014",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Dr. Evans is an ------- speaker who has inspired many young professionals.",
        options: ["excellence", "excellently", "excellent", "excels"],
        correct: "excellent",
        translation: "エヴァンス博士は、多くの若い専門家を刺激してきた優秀な講演者です。",
        explanation: "後ろにある名詞（speaker）を修飾し「優秀なスピーカー」という意味を作るため、形容詞の excellent が正解です！excellence（優秀さ・名詞）や excels（勝る・動詞）は名詞の直前に置いて修飾することはできません。excellently（優秀に・副詞）も名詞を修飾できないため不可です。",
        hint: {
            focus: "👀 着眼点: 空所の後ろにある『speaker（名詞）』に注目！",
            rule: "📚 ルール: 名詞を修飾する（どんな〇〇か説明する）役割を持つのは【形容詞】です。「優秀な」という形容詞を選びましょう！"
        },
        distractors: {
            "excellence": {
                customMessage: "🚨 惜しい！ a(an) のあととはいえ、直後に名詞 speaker があるので、名詞を修飾する形容詞が入ります！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_014",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The company won an award for its ------- in customer service.",
                    options: ["excellence", "excellently", "excellent", "excels"],
                    correct: "excellence",
                    translation: "その会社は、カスタマーサービスにおける卓越性（優秀さ）を表彰されました。",
                    explanation: "its（その）という所有格の後ろには原則として名詞が続きます。ここでは「優秀さ」を意味する名詞 excellence が正解です！excellent（優秀な・形容詞）や excellently（優秀に・副詞）、excels（勝る・動詞）は名詞ではないため、its の直後には入れません。",
                    hint: {
                        focus: "👀 着眼点: 空所の直前にある『its（それの：所有格）』に注目！",
                        rule: "📚 ルール: 「〜の（my, your, itsなど）」という所有格の後ろには原則として名詞が続きます！名詞形を選びましょう。"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_015",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Any staff member ------- wants to take time off must fill out this form.",
        options: ["who", "which", "what", "whose"],
        correct: "who",
        translation: "休暇を取りたいスタッフは誰でもこのフォームに記入しなければなりません。",
        explanation: "直前の「人（スタッフ）」を説明し、空所の後ろに動詞（wants）が続くため、人を表す主格の関係代名詞 who が正解です！which（モノ用）や what（先行詞を含んでしまう）は使えません。whose（〜の）は後ろに名詞が必要なので、動詞の前には置けません。",
        hint: {
            focus: "👀 着眼点: 空所の直前の『Any staff member（人）』と、直後の動詞『wants（〜したい）』に注目！",
            rule: "📚 ルール: 人を説明し、その後ろに動詞が続くときは、主格の関係代名詞である『〇〇（人）who 〜する』を使います！"
        },
        distractors: {
            "whose": {
                customMessage: "🚨 惜しい！ 空欄の直後が動詞 wants なので、主格の who が入ります！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_015",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Please contact the manager ------- signature is required on the final document.",
                    options: ["who", "which", "what", "whose"],
                    correct: "whose",
                    translation: "最終書類に署名が必要なマネージャーに連絡してください。",
                    explanation: "空所の後ろに名詞（signature：署名）があり「マネージャー『の』署名」という繋がりを作るため、所有格の関係代名詞 whose が正解です！who（〜である人）、which（〜であるモノ）、what（〜すること）はいずれも、直後にさらに名詞を置いて「〇〇の」という意味を作る機能はありません。",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろにある『signature（署名：名詞）』に注目！",
                        rule: "📚 ルール: 後ろに名詞が続き、「マネージャー【の】署名」という関係性を作るための「所有格（〜の）」が正解になります！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_016",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The director intends to ------- three more software engineers by the end of the year.",
        options: ["hire", "hiring", "hired", "hires"],
        correct: "hire",
        translation: "ディレクターは年末までにさらに3人のソフトウェアエンジニアを雇うつもりだ。",
        explanation: "intend to（〜するつもりだ）という決まり文句の to の後ろには、必ず「動詞の原形」が続きます！よって hire（雇う）が正解です。hiring（-ing形）、hired（過去形・過去分詞）、hires（三単現のs）は原形ではないため、to の直後には置けません。",
        hint: {
            focus: "👀 着眼点: 空所の直前にある『to』に注目！",
            rule: "📚 ルール: intend to（〜するつもりだ）の to の後ろには、必ず「動詞の原形」が続きます！"
        },
        distractors: {
            "hiring": {
                customMessage: "🚨 惜しい！ intend to の to は不定詞（後ろは動詞の原形）です！前置詞の to ではありません。",
                followUpQuestion: {
                    id: "toeic_500_p5_f_016",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The human resources department is currently ------- new staff for the upcoming project.",
                    options: ["hire", "hiring", "hired", "hires"],
                    correct: "hiring",
                    translation: "人事部は現在、今後のプロジェクトのために新しいスタッフを雇っているところです。",
                    explanation: "「is currently ＋ -ing（現在はちょうど〜している最中だ）」という、現在進行中の状態を作るため -ing形の hiring が正解です！hire（原形）、hired（過去分詞：これだと「雇われる側」に）、hires（三単現のs）は be動詞の後ろに続けて進行形を作れないため不可です。",
                    hint: {
                        focus: "👀 着眼点: 空所の直前にある『is currently（現在は）』に注目！",
                        rule: "📚 ルール: 「現在はちょうど〜している最中だ」という現在進行中の状態を表すため、【be動詞 ＋ 現在分詞(-ing)】の形にする必要があります！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_017",
        type: "toeic_part5",
        timeLimit: 20,
        question: "If you have any questions about your benefits, please speak directly to -------.",
        options: ["us", "our", "ourselves", "we"],
        correct: "us",
        translation: "福利厚生についてご要望やご質問がある場合は、直接私たちにお話しください。",
        explanation: "to や for などの前置詞の後ろには、「私たち『に』」など動作の向かう先となる目的格の代名詞（us）を置きます！we（私たちは）は主語として前方に、our（私たちの）は名詞の前に置くため不可。ourselves（私たち自身を）は、主語が we の時にしか使えません。",
        hint: {
            focus: "👀 着眼点: 空所の直前にある『to』に注目！",
            rule: "📚 ルール: 前置詞（to, with, for など）の後ろには、必ず目的格の代名詞（me, him, them, us など）が置かれます！"
        },
        distractors: {
            "our": {
                customMessage: "🚨 惜しい！ our は「私たちの（名詞）」という所有格です。to の後ろに単独で置くなら目的格（us）です！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_017",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The marketing team has canceled ------- weekly meeting due to scheduling conflicts.",
                    options: ["us", "our", "ourselves", "we"],
                    correct: "our",
                    translation: "マーケティングチームはスケジュールの都合により、毎週の会議をキャンセルしました。",
                    explanation: "空所の直後に名詞（meeting）があるため、それを修飾して「私たちの（our）」会議、という繋がりを作る所有格が正解です！we（私たちは）や us（私たちを）、ourselves（私たち自身を）は名詞の直前に置いて「〇〇の」という意味を作ることはできません。",
                    hint: {
                        focus: "👀 着眼点: 空所の直後にある『weekly meeting（名詞）』に注目！",
                        rule: "📚 ルール: 「【私たちの】会議」というように、直後の名詞を修飾して意味をくっつけるには「〜の」を表す所有格（ourなど）が必要です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_018",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Ms. Tanaka completed the project successfully ------- she had very little time.",
        options: ["because", "although", "despite", "however"],
        correct: "although",
        translation: "時間がほとんどなかったにもかかわらず、田中さんはそのプロジェクトを見事に成功させた。",
        explanation: "「成功した」のに「時間がなかった」という逆説になるため although（〜にもかかわらず）が正解です。さらに後ろには「she had」と主語＋動詞が続くので接続詞の although が入ります。despite は前置詞なので後ろにSVが置けません。because（なぜなら）は意味が通らず、however（しかしながら）は文と文を繋ぐ接続詞としては使えません。",
        hint: {
            focus: "👀 着眼点: 空所の後の『she had very little time（主語＋動詞）』と、前後の文脈に注目！",
            rule: "📚 ルール: 「成功した」のに「時間がなかった」という逆説になるため、「〜にもかかわらず」が入ります。後ろにSVが続くため【接続詞】を選びます（despiteは前置詞です）。"
        },
        distractors: {
            "despite": {
                customMessage: "🚨 惜しい！ despite も「〜にもかかわらず」ですが『前置詞』です！後ろにSV（主語+動詞）は置けません！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_018",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Sales increased this quarter ------- the current economic downturn.",
                    options: ["because", "although", "despite", "however"],
                    correct: "despite",
                    translation: "現在の景気後退にもかかわらず、今四半期の売上は増加しました。",
                    explanation: "後ろにSV（主語と動詞）がなく「名詞（the current economic downturn）」だけが続いているため、ここでは前置詞の despite（〜にもかかわらず）が正解です！although や because は接続詞なので後ろに必ずSVが必要です。however は副詞なので名詞の直前には置けません。",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろにある『the current economic downturn（現在の景気後退：名詞句）』に注目！",
                        rule: "📚 ルール: 後ろにSとV（主語と動詞）がないため「接続詞（althoughなど）」は置けません！名詞しか続かない場合は『前置詞（despiteなど）』を使いましょう。"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_019",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Applications for the internship program are currently being _______ by the HR team.",
        options: ["review", "reviewed", "reviewing", "reviews"],
        correct: "reviewed",
        translation: "インターンシッププログラムの応募書類は、現在人事チームによって審査されています。",
        explanation: "主語の応募書類（Applications）は人事チームによって「審査『される』」側です！「are being ＋ 過去分詞」で「現在〜されているところだ」という進行形の受動態になるため reviewed が正解。reviewing だと「書類が自ら審査している」ことになり不自然。review や reviews は be動詞の後ろには入りません。",
        hint: {
            focus: "👀 着眼点: 空所の前の『are being』と、主語の『Applications（応募書類）』に注目！",
            rule: "📚 ルール: 応募書類は人事チームによって「審査【される】」側なので、「be動詞 ＋ being ＋ 過去分詞」で「現在〜されているところだ」という受動態を作ります！"
        },
        distractors: {
            "reviewing": {
                customMessage: "🚨 惜しい！ これだと「応募書類が（何かを）審査している」ことになってしまいます！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_019",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The engineering team is currently ------- the structural blueprints of the new office building.",
                    options: ["review", "reviewed", "reviewing", "reviews"],
                    correct: "reviewing",
                    translation: "エンジニアリングチームは現在、新しいオフィスビルの構造設計図を審査しています。",
                    explanation: "主語のチームは書類を「自ら審査『する』」側です。「現在まさに審査しているところだ」という現在進行形（is currently ＋ -ing）になるため reviewing が正解です！reviewed だと「チームが審査される側」になり不可。review や reviews は is の後ろには置けません。",
                    hint: {
                        focus: "👀 着眼点: 主語の『The engineering team（人たち）』と空所前の『is currently』に注目！",
                        rule: "📚 ルール: チームは書類を「自ら審査【する】（能動）」のであり「審査される（受動）」わけではありません。【is currently ＋ 現在分詞（-ing）】を選びましょう。"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_020",
        type: "toeic_part5",
        timeLimit: 20,
        question: "To finish the proposal on time, you should work ------- rather than quickly.",
        options: ["careful", "carefulness", "carefully", "care"],
        correct: "carefully",
        translation: "期日通りに提案書を完成させるためには、急ぐよりも注意深く作業するべきです。",
        explanation: "「作業する（work）」という動作（動詞）がどんな様子かを説明（修飾）するため、副詞である carefully（注意深く）を選びます！careful（注意深い）は名詞を修飾する形容詞なので不可。carefulness や care は名詞のため、動詞の work を修飾することはできません。",
        hint: {
            focus: "👀 着眼点: 空所の前の『work（働く・作業する）』という動詞に注目！",
            rule: "📚 ルール: 動作（動詞）がどのような状態かを修飾（説明）できるのは【副詞（多くは -ly で終わる形）】です！"
        },
        distractors: {
            "careful": {
                customMessage: "🚨 惜しい！ 形容詞（careful）は名詞を修飾します。今回は動詞 work（働く・作業する）を修飾するので副詞です！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_020",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "It is important to be ------- when handling sensitive customer information.",
                    options: ["careful", "carefulness", "carefully", "care"],
                    correct: "careful",
                    translation: "機密性の高い顧客情報を取り扱う際は、注意深くなることが重要です。",
                    explanation: "be動詞（to be）の後ろには、状態を表す「補語」が必要です。補語になれるのは形容詞（careful）です！carefully（副詞）は be動詞の後ろの補語にはなれません。care や carefulness は名詞ですが「〜である」という be動詞との意味の繋がりが不自然になります。",
                    hint: {
                        focus: "👀 着眼点: 空所の直前にある『to be（be動詞）』に注目！",
                        rule: "📚 ルール: be動詞の後ろには、状態を表す「補語（C）」が必要です。補語になれるのは名詞か『形容詞』です！副詞（-ly）は置けないので注意！"
                    }
                }
            }
        }
    },

    // --- Theme 3: Customer Service (21-30) ---
    {
        id: "toeic_500_p5_021",
        type: "toeic_part5",
        timeLimit: 20,
        question: "All customer inquiries are ------- answered within 24 hours.",
        options: ["promptly", "prompt", "prompting", "promptness"],
        correct: "promptly",
        translation: "すべてのお客様からのお問い合わせには、24時間以内に迅速に回答されます。",
        explanation: "「回答された（answered）」という動作（動詞の過去分詞）に対し、「どのように回答されたか」を修飾する副詞 promptly（迅速に）が正解です！prompt（迅速な）は名詞を修飾する形容詞なので不可。promptness（迅速さ）は名詞なので入りません。prompting（〜を促すこと）も文法的に不自然です。",
        hint: {
            focus: "👀 着眼点: 空欄の後ろにある『answered（回答される：動詞）』に注目！",
            rule: "📚 ルール: 動詞（この場合は受動態の過去分詞）を修飾できるのは【副詞（多くは-lyで終わる）】です！"
        },
        distractors: {
            "prompt": {
                customMessage: "🚨 惜しい！ 形容詞（prompt）は通常、名詞を修飾します。今回は動詞を修飾するので副詞です！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_021",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The manager's ------- action saved the company a lot of money.",
                    options: ["prompt", "promptly", "prompting", "promptness"],
                    correct: "prompt",
                    translation: "マネージャーの迅速な行動が、会社の大金を救いました。",
                    explanation: "空所の直後に action（行動）という名詞があるため、「どんな行動か」を説明できる形容詞 prompt（迅速な）が正解です！promptly（迅速に）は副詞なので名詞を修飾できません。promptness（迅速さ）や prompting（〜を促すこと）は名詞ですが、「マネージャーの・迅速さ・行動」となってしまい意味が繋がりません。",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろにある『action（行動：名詞）』に注目！",
                        rule: "📚 ルール: 後ろに続く名詞（どんな行動か）を説明・修飾するためには【形容詞】が必要です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_022",
        type: "toeic_part5",
        timeLimit: 20,
        question: "If your appliance is defective, you can obtain a full ------- with a valid receipt.",
        options: ["refund", "refunds", "refunded", "refunding"],
        correct: "refund",
        translation: "家電製品に欠陥がある場合、有効なレシートがあれば全額返金を受けられます。",
        explanation: "冠詞（a）と形容詞（full：完全な）の後ろには、修飾される対象として「名詞」が続きます。「全額返金」という意味を作る名詞 refund が正解です！refunds は複数形ですが、直前の「a」は単数形単語のしるしなので不可。refunded（返金された）や refunding（返金している）は動詞の形なので a の直後には置けません。",
        hint: {
            focus: "👀 着眼点: 空所の直前にある『a full（完全な）』に注目！",
            rule: "📚 ルール: 冠詞(a)＋形容詞(full) の後ろには、必ず「名詞」が続きます！「全額返金」という意味を作ります。"
        },
        distractors: {
            "refunded": {
                customMessage: "🚨 惜しい！ a full の後ろなので「名詞」が必要です！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_022",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The cost of the tickets will be fully ------- if the event is canceled.",
                    options: ["refund", "refunds", "refunded", "refunding"],
                    correct: "refunded",
                    translation: "イベントがキャンセルされた場合、チケット代金は全額返金されます。",
                    explanation: "チケット代金（The cost）は「自ら返金する」のではなく、運営によって「返金『される』」側です！受け身（〜される）の意味合いを持つ過去分詞（-ed）の refunded が正解になります。refund（返金する）や refunds（三人称単数）、refunding（返金している）では代金が自分で何かをすることになるため不可です。",
                    hint: {
                        focus: "👀 着眼点: 空所の前にある『will be fully（完全に〜されるだろう）』と、主語『cost（代金）』に注目！",
                        rule: "📚 ルール: 代金は「自ら返金する」のではなく「返金【される】」側なので、受動態の【過去分詞（-ed）】が必要です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_023",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The restaurant is ------- recommended for its authentic Italian cuisine.",
        options: ["high", "highly", "higher", "highest"],
        correct: "highly",
        translation: "そのレストランは本格的なイタリア料理で非常に推奨されています。",
        explanation: "動詞の過去分詞（recommended：推奨される）を修飾して「強く（非常に）勧められる」という意味を作るため、副詞の highly が正解です！high（高い）は形容詞なので名詞を修飾します。higher（より高い）、highest（最も高い）という比較の形も、この文脈で動詞を修飾することはできません。",
        hint: {
            focus: "👀 着眼点: 空所の後ろにある『recommended（推奨される）』という動詞（過去分詞）に注目！",
            rule: "📚 ルール: 動詞を修飾して「強く（非常に）〜される」という意味を作るには副詞（-ly）が必要です。"
        },
        distractors: {
            "high": {
                customMessage: "🚨 惜しい！ recommended（過去分詞・形容詞的）を修飾するには副詞（-ly）が必要です！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_023",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The new shelves are too ------- for most customers to reach.",
                    options: ["high", "highly", "higher", "highest"],
                    correct: "high",
                    translation: "新しい棚は、ほとんどの顧客が手を伸ばすには高すぎます。",
                    explanation: "「too 〇〇 to 〜（〜するには〇〇すぎる）」という構文です。ここでは物理的な高さを表す「高い」という状態（形容詞）が必要なため、high が正解です！highly（高度に・非常に）は副詞なので too の後ろの物理的状態としては不自然。higher や highest は the や than が無いため入りません。",
                    hint: {
                        focus: "👀 着眼点: 文脈の『too ( ) to reach（到着するには〇〇すぎる）』に注目！",
                        rule: "📚 ルール: too と to に挟まるのは「状態」です。今回は物理的な高さが「高い（形容詞）」という意味が必要です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_024",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Please fill out the feedback survey so we can serve you ------- next time.",
        options: ["good", "goods", "better", "best"],
        correct: "better",
        translation: "次回より良いサービスを提供できるよう、フィードバックアンケートにご記入ください。",
        explanation: "「前回（今回）よりも、次回は【より良く】サービスを提供する」という比較のニュアンスが含まれているため、副詞の比較級である better が正解です！good（良い・形容詞）は動詞を修飾できず、goods（商品・名詞）も入りません。best（最も良い）を使う場合は通常 the が必要です。",
        hint: {
            focus: "👀 着眼点: 文末にある『next time（次回は）』という文脈に注目！",
            rule: "📚 ルール: 「前回よりも、次回は【より良く】サービスを提供する」という比較の文脈になるため、比較級が必要です！"
        },
        distractors: {
            "best": {
                customMessage: "🚨 惜しい！ best を使うなら the が必要です。「次回は（今回より）良く」という比較の文脈です！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_024",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "This is simply the ------- coffee I have ever tasted in my life.",
                    options: ["good", "well", "better", "best"],
                    correct: "best",
                    translation: "これはまさに、私がこれまでの人生で味わった中で最高のコーヒーです。",
                    explanation: "「これまで人生で味わった中で（I have ever tasted）」「一番〇〇だ」という意味になるため、【the ＋ 最上級】の形になる best が正解です！the の後ろなので、原級の good（良い）や well（良く）、比較級の better（より良い）では「一番」のニュアンスが作れず不可となります。",
                    hint: {
                        focus: "👀 着眼点: 空所の前の『the』と、後ろの『I have ever tasted（過去味わった中で）』に注目！",
                        rule: "📚 ルール: 「これまでに〜した中で一番〇〇だ」という文なので、【the ＋ 最上級】の形が入ります！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_025",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The software update is ------- available for download on our official website.",
        options: ["current", "currently", "currency", "currents"],
        correct: "currently",
        translation: "ソフトウェアのアップデートは、現在当社の公式ウェブサイトでダウンロード可能です。",
        explanation: "形容詞（available：利用可能だ）が「いつから」その状態なのかを説明するため、「現在」という意味の『副詞』 currently が正解です！current（現在の）は名詞を修飾する形容詞なので available には繋がりません。currency（通貨）や currents（流れ）は名詞なので意味が通りません。",
        hint: {
            focus: "👀 着眼点: 空所の後ろにある『available（利用可能：形容詞）』に注目！",
            rule: "📚 ルール: 形容詞を修飾して「『現在』利用可能だ」という意味を作るには副詞（-ly）が必要です。"
        },
        distractors: {
            "current": {
                customMessage: "🚨 惜しい！ be動詞と形容詞(available)の間には副詞が入ります！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_025",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Please keep your contact information ------- at all times.",
                    options: ["current", "currently", "currency", "currents"],
                    correct: "current",
                    translation: "連絡先情報は常に最新の状態に保つようにしてください。",
                    explanation: "「keep ＋ O(目的語) ＋ C(補語)」で「O を C の状態に保つ」という意味になります。補語になれるのは形容詞（または名詞）なので、「最新の」を意味する形容詞 current が正解です！currently（現在）は副詞なので補語になれません。currency（通貨）や currents（流れ）は名詞ですが文脈に合いません。",
                    hint: {
                        focus: "👀 着眼点: 文頭の『keep』と、直前の『contact information（目的語）』に注目！",
                        rule: "📚 ルール: 「keep O(目的語) C(補語)」で「OをCの状態に保つ」という文です。補語には【形容詞】か名詞が必要なので、副詞（-ly）等は外れます！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_026",
        type: "toeic_part5",
        timeLimit: 20,
        question: "We apologize for the inconvenience ------- by the recent system failure.",
        options: ["cause", "causing", "caused", "causes"],
        correct: "caused",
        translation: "最近のシステム障害によって引き起こされたご不便についてお詫び申し上げます。",
        explanation: "「システム障害によって引き起こされた不便」というように、前の名詞（不便）を修飾して受け身（〜された）の意味を持たせる過去分詞 caused が正解です！cause（原形）や causes（現在形）は単独で名詞を後ろから修飾できません。causing だと「不便が自ら引き起こしている」ことになり不自然です。",
        hint: {
            focus: "👀 着眼点: 空所の前にある『the inconvenience（不便なこと）』と、後ろにある『by（〜によって）』に注目！",
            rule: "📚 ルール: 「〇〇によって引き起こされた不便」と、名詞を後ろから修飾する（受け身の）役割を持つ過去分詞を選びます！"
        },
        distractors: {
            "causing": {
                customMessage: "🚨 惜しい！ これだと「不便」が自ら何かを引き起こしている（能動的）という意味になってしまいます！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_026",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The heavy rain over the weekend is ------- widespread flooding in the area.",
                    options: ["cause", "causing", "caused", "causes"],
                    correct: "causing",
                    translation: "週末の豪雨が、その地域に広範囲の洪水を「引き起こして」います。",
                    explanation: "主語の豪雨は洪水を「自ら引き起こす」側です！「現在まさに〜を引き起こしているところだ（現在進行形）」を作るため、-ing形 の causing になります。caused だと豪雨自身が「引き起こ『される』側」になり不可。cause や causes は is の直後には置けません。",
                    hint: {
                        focus: "👀 着眼点: 主語の『The heavy rain（豪雨）』と空所の前の『is』に注目！",
                        rule: "📚 ルール: 豪雨は洪水を「引き起こす側（能動）」です！「現在まさに〜を引き起こしているところだ（現在進行形）」を作るために -ing形 を選びましょう。"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_027",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Customers can track their shipments ------- entering their order number online.",
        options: ["by", "until", "for", "with"],
        correct: "by",
        translation: "お客様は注文番号をオンラインで入力することによって、配送状況を追跡できます。",
        explanation: "entering（動名詞：〜すること）の前におき、「〜すること【によって】」と手段や方法を表す前置詞 by が正解です！until（〜まで）や for（〜のために）では意味が通りません。with は「（道具）を使って」という意味を持ちますが、直後に動名詞（-ing）を続けて「〜することによって」という意味を作ることはできません。",
        hint: {
            focus: "👀 着眼点: 空所の後ろにある『entering（〜すること：動名詞）』に注目！",
            rule: "📚 ルール: 動名詞（-ing）の前において「〜すること【によって】」という手段や方法を表す前置詞を選びます！"
        },
        distractors: {
            "with": {
                customMessage: "🚨 惜しい！ with の後ろに -ing（動名詞）を置いて「〜することによって」とは言えません！（by doing です）",
                followUpQuestion: {
                    id: "toeic_500_p5_f_027",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Please complete the form ------- a black or blue pen.",
                    options: ["by", "until", "for", "with"],
                    correct: "with",
                    translation: "黒または青のペンを使って、フォームに記入してください。",
                    explanation: "ペンという「道具」を使って行うことを表すので、「（道具）を用いて」という意味の前置詞 with が正解です！by も手段を表しますが、by pen のように通常は無冠詞になり、具体的な道具（a pen）を直接取る場合は with が自然です。until や for は文脈に合いません。",
                    hint: {
                        focus: "👀 着眼点: 空所の直後にある『a black or blue pen（黒色や青色のペン）』に注目！",
                        rule: "📚 ルール: ペンという「道具」を使って行うことを表すので、「（道具）を用いて」という意味になる前置詞が必要です。byは道具には使いません！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_028",
        type: "toeic_part5",
        timeLimit: 20,
        question: "It is important to handle these fragile items ------- to avoid breakage.",
        options: ["care", "careful", "carefully", "carefulness"],
        correct: "carefully",
        translation: "破損を避けるため、これらの壊れやすい品物を慎重に取り扱うことが重要です。",
        explanation: "「取り扱う（handle）」という動作（動詞）がどんな様子かを説明（修飾）するため、副詞である carefully（慎重に）が正解です！careful（慎重な）は名詞を修飾する形容詞なので動詞にはかかりません。care や carefulness は名詞なので副詞の代わりにはなれません。",
        hint: {
            focus: "👀 着眼点: 冒頭の動詞『handle（取り扱う）』と文意に注目！",
            rule: "📚 ルール: 動作（取り扱うこと）がどんな状態かを説明（修飾）できるのは【副詞（多くは-lyで終わる）】です！"
        },
        distractors: {
            "careful": {
                customMessage: "🚨 惜しい！ 形容詞（careful）は名詞を修飾します。今回は動詞（handle）を修飾するので副詞です！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_028",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The technician conducted a very ------- inspection of the machinery.",
                    options: ["care", "careful", "carefully", "carefulness"],
                    correct: "careful",
                    translation: "技術者はその機械の非常に念入りな点検を行いました。",
                    explanation: "空所の直後に inspection（点検）という名詞があるため、「どんな点検か」を説明するために形容詞 careful（注意深い）が正解です！carefully（注意深く）は副詞なので名詞を修飾できません。care や carefulness は名詞なので「名詞の連続」になり不自然です。",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろにある『inspection（点検：名詞）』に注目！",
                        rule: "📚 ルール: 後ろにある名詞を説明（修飾）して「〇〇な点検」という意味の塊を作るため、【形容詞】を使います！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_029",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Our technical support team is ------- 24 hours a day, 7 days a week.",
        options: ["available", "availability", "availably", "avails"],
        correct: "available",
        translation: "当社のテクニカルサポートチームは、24時間年中無休でご利用いただけます。",
        explanation: "be動詞（is）に続き、主語（チーム）の状態を表す補語が必要です。「利用可能だ（対応できる）」を表す形容詞 available が入ります！TOEICの超頻出単語です。availability（名詞）だと「チーム＝利用可能さそのもの」となり不自然。availably（副詞）や avails（動詞）は is の後ろの補語になれません。",
        hint: {
            focus: "👀 着眼点: 空所の前にある『is（be動詞）』と文意に注目！",
            rule: "📚 ルール: be動詞に続き、チームの状態（利用可能だ）を表す【形容詞】が必要です。TOEICの超頻出単語です！"
        },
        distractors: {
            "availability": {
                customMessage: "🚨 惜しい！ is の後ろは補語(C)になるため、通常は形容詞が来ます！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_029",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Please check your ------- before confirming the meeting time.",
                    options: ["available", "availability", "availably", "avails"],
                    correct: "availability",
                    translation: "会議の時間を確定する前に、ご自身の空き状況を確認してください。",
                    explanation: "your（あなたの）のような所有格の後ろには必ず【名詞】が続きます！「空き状況」という意味の名詞 availability を選びます。available（形容詞）や availably（副詞）は単独では置けません。avails は通常動詞として使われるため、ここには入りません。",
                    hint: {
                        focus: "👀 着眼点: 空所の前にある『your（あなたの：所有格）』に注目！",
                        rule: "📚 ルール: my, your などの「所有格」の後ろには、必ず【名詞】が続きます！「空き状況、利用できること」という意味の名詞を選びましょう。"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_030",
        type: "toeic_part5",
        timeLimit: 20,
        question: "We will replace your damaged suitcase at no additional -------.",
        options: ["charge", "charges", "charged", "charging"],
        correct: "charge",
        translation: "破損したスーツケースを追加の料金なしで交換いたします。",
        explanation: "形容詞（additional：追加の）の後ろには、修飾される対象となる「名詞」が置かれます。「料金」を意味する名詞 charge が正解です！no という単数や複数を持たない否定語の後は単数形 charge を使うことが一般的です。charged（請求された）や charging（請求している）は動詞の形なので不可です。",
        hint: {
            focus: "👀 着眼点: 空所の前にある『additional（追加の：形容詞）』に注目！",
            rule: "📚 ルール: 形容詞（additional）の後ろには、修飾される対象となる「名詞（料金）」が置かれます！"
        },
        distractors: {
            "charged": {
                customMessage: "🚨 惜しい！ additional の後ろなので、名詞（charge: 料金）が入ります！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_030",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The battery on my phone needs to be -------.",
                    options: ["charge", "charges", "charged", "charging"],
                    correct: "charged",
                    translation: "私のスマートフォンのバッテリーは、充電される必要があります。",
                    explanation: "バッテリーは自ら充電するのではなく、人間や電源によって「充電『される』」側です！受け身（〜される）の意味合いを持つ過去分詞（-ed）の charged が正解になります。charge（原形）や charges（三単現）、charging（充電している）だとバッテリー自身が何かを充電することになり不可です。",
                    hint: {
                        focus: "👀 着眼点: 主語の『The battery（バッテリー）』と空所の直前にある『be』に注目！",
                        rule: "📚 ルール: バッテリーは自ら充電するのではなく、人間によって「充電【される】側」です！受け身（be動詞＋過去分詞）の形を作ります。"
                    }
                }
            }
        }
    },

    // --- Theme 4: Travel & Transportation (31-40) ---
    {
        id: "toeic_500_p5_031",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Passengers must present their boarding passes ------- the gate agent.",
        options: ["at", "to", "on", "in"],
        correct: "to",
        translation: "乗客は搭乗券を搭乗口の係員に提示しなければなりません。",
        explanation: "「present A to B」で「AをB【に】提示する・提出する」という決まり文句です。「〜に向かって・〜に対して」という対象（人）を示す前置詞 to が正解です！at（〜で：場所など）、on（〜の上に）、in（〜の中に）は、人に何かを提示する目的語には繋がりません。",
        hint: {
            focus: "👀 着眼点: 前半の『present（提示する）』と、空所の後ろの『the gate agent（人）』に注目！",
            rule: "📚 ルール: 『〜（人）に向かって・〜（人）に』という方向や対象を示す前置詞が入ります！"
        },
        distractors: {
            "at": {
                customMessage: "🚨 惜しい！ 「誰に提示する」という『方向・対象』を示す前置詞は to です！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_031",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The conference will be held ------- the Moresby Convention Center.",
                    options: ["at", "to", "on", "with"],
                    correct: "at",
                    translation: "会議はモレスビー・コンベンションセンターで開催されます。",
                    explanation: "「〜（という場所）で」というように、地図上の点のような特定の場所（イベント会場などの地点）を表す前置詞 at が正解です！to（〜へという方向）や with（〜と一緒に）は場所を表す表現としては使えません。建物の屋上で行うわけではないため on（〜の表面に）も不自然です。",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろにある『the Moresby Convention Center（特定の場所）』に注目！",
                        rule: "📚 ルール: 会議が開催される「（地図上の点のような）特定の場所」を示すには、前置詞『at』を使います！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_032",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The flight to London was delayed ------- heavy snow in the area.",
        options: ["because of", "even though", "so that", "since"],
        correct: "because of",
        translation: "ロンドンへのフライトは、地域の大雪のために遅延しました。",
        explanation: "空所の後には「大雪（heavy snow）」という名詞の塊しかなく、主語と動詞（S+V）がありません。そのため、名詞を後ろに置ける前置詞の塊 because of（〜のせいで）が正解です！even though（〜だけれども）、so that（〜するように）、since（〜だから）はすべて接続詞なので、後ろに（S+V）が必要です。",
        hint: {
            focus: "👀 着眼点: 空所の後ろにある『heavy snow（大雪：名詞句）』に注目！",
            rule: "📚 ルール: 「〜のために・〜のせいで」という原因を表します。後に（S+Vではなく）名詞句が来ているため、接続詞ではなく『前置詞』の塊が必要です。"
        },
        distractors: {
            "since": {
                customMessage: "🚨 惜しい！ 理由を表す since は接続詞なので後ろに「S+V」が必要です！今回は「名詞」が続いているので前置詞です！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_032",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "I have been working at this company ------- I graduated from university.",
                    options: ["because of", "even though", "so that", "since"],
                    correct: "since",
                    translation: "私は大学を卒業して以来、この会社で働いています。",
                    explanation: "過去から「今までずっと〜している」という現在完了形（have been working）には、「〜して以来」という意味の接続詞 since が相性ピッタリです！後ろに「私が卒業した（S+V）」を伴っています。because of は前置詞なので不可。even though（〜だけれども）や so that（〜するように）は文脈に合いません。",
                    hint: {
                        focus: "👀 着眼点: 前半の動詞『have been working（現在完了形）』と、後ろの『I graduated（過去形）』に注目！",
                        rule: "📚 ルール: 「（過去に）〜して『以来』、（今までずっと）〇〇している」という時制と意味を作る接続詞が必要です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_033",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The hotel offers a complimentary breakfast ------- 6:00 A.M. and 9:30 A.M.",
        options: ["between", "from", "within", "during"],
        correct: "between",
        translation: "当ホテルでは、午前6時から午前9時30分までの間、無料の朝食を提供しています。",
        explanation: "「between A and B」で「AとBの間に」という決まり文句です。空所の後ろにある「and」が最大のヒントになり between が正解！from を使う場合は from A to B（AからBまで）になります。within（〜以内に）や during（〜の間に）は、後ろに and を使った形は取れません。",
        hint: {
            focus: "👀 着眼点: 空所の後ろにある『6:00 A.M. 【and】 9:30 A.M.』に注目！",
            rule: "📚 ルール: 「〇〇 【and】 △△」と相性が良く、「AとBの間」という意味になる前置詞を選びます！"
        },
        distractors: {
            "during": {
                customMessage: "🚨 惜しい！「A and B」のような具体的な2つの期間に適用するなら between です。during は期間の名詞（the movieなど）と使います！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_033",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Please turn off your mobile phones ------- the performance.",
                    options: ["between", "from", "within", "during"],
                    correct: "during",
                    translation: "公演中は携帯電話の電源をお切りください。",
                    explanation: "「（公演の）最中ずっと」という意味を表すため、特定の行事や期間の名詞の前に置く during（〜の間ずっと）が正解です！between や from は特定の開始や終了ポイントを示すため不可。within は「（時間や距離の）以内で」となり、行事の名前の直前には置けません。",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろにある『the performance（特定の行事や期間を表す名詞）』に注目！",
                        rule: "📚 ルール: the movie, the meeting, the performance のように、特定の行事や期間の「（その）最中ずっと」を表す前置詞が入ります！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_034",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Mr. Clark ------- his train ticket online yesterday.",
        options: ["purchase", "purchases", "purchased", "is purchasing"],
        correct: "purchased",
        translation: "クラークさんは昨日オンラインで電車のチケットを購入しました。",
        explanation: "文末に「yesterday（昨日）」という過去の出来事を示す言葉があるため、動詞は過去形（-ed）の purchased になります！purchase（原形）、purchases（三単現のs）、is purchasing（現在進行形）は、どれも現在のことを表す形なので時制が合わず不可です。",
        hint: {
            focus: "👀 着眼点: 文末にある『yesterday（昨日）』という時を示すキーワードに注目！",
            rule: "📚 ルール: 「昨日」の出来事なので、過去のことについて述べています。動詞の【過去形】を選びます！"
        },
        distractors: {
            "is purchasing": {
                customMessage: "🚨 惜しい！ 文末に yesterday（昨日）とあるため、時制は「過去形」です（現在進行形ではありません！）",
                followUpQuestion: {
                    id: "toeic_500_p5_f_034",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Look! He ------- the tickets from the machine right now.",
                    options: ["purchase", "purchases", "purchased", "is purchasing"],
                    correct: "is purchasing",
                    translation: "見て！彼はいま現在、機械でチケットを購入しています。",
                    explanation: "「right now（いま現在）」という言葉や「Look!（見て！）」と呼びかけていることから、今まさにリアルタイムで起きていることを表す「現在進行形（is ＋ -ing）」の is purchasing が正解です！過去形の purchased や現在の習慣などを表す purchase, purchases は文の状況に合いません。",
                    hint: {
                        focus: "👀 着眼点: 文末の『right now（いま現在）』と文頭の『Look!（見て！）』に注目！",
                        rule: "📚 ルール: 「今まさに〇〇しているところだ」という、リアルタイムで進行中の動作を表す「現在進行形（be + -ing）」が必要です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_035",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Please note that the schedule is subject to ------- without prior notice.",
        options: ["change", "changing", "changed", "changes"],
        correct: "change",
        translation: "スケジュールは事前の予告なしに変更される場合があることにご注意ください。",
        explanation: "「is subject to change（〜は変更される可能性がある）」というTOEICで超頻出の鉄板熟語フレーズです！ここの to は特殊で、後ろに名詞の役割として原形と同じ形の change（変更）を取るイディオムとなっています。changing、changed、changes はこの決まった形には入りません。",
        hint: {
            focus: "👀 着眼点: 空所の直前にある『is subject to』というフレーズに注目！",
            rule: "📚 ルール: is subject to 〜（〜される可能性がある）という決まり文句で、to の後ろには名詞（または動詞の原形と同じ形の名詞）が続きます！"
        },
        distractors: {
            "changing": {
                customMessage: "🚨 惜しい！ of や in と違い、is subject to の to はここでは不定詞のように原形(名詞的)を取るイディオムです！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_035",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The company is ------- its marketing strategy this year.",
                    options: ["change", "changing", "changed", "changes"],
                    correct: "changing",
                    translation: "会社は今年、マーケティング戦略を変更しています。",
                    explanation: "空所の後ろに「〜を（戦略を）」という目的語が続いているため、会社が自ら「変更しているところだ」という能動態の現在進行形（is ＋ -ing形）の changing が正解です。changed（過去分詞）だと「会社が変更【される】側」になり不自然。change や changes は is の直後には置けません。",
                    hint: {
                        focus: "👀 着眼点: 空所の前の『is（be動詞）』と、後ろの『its marketing strategy（目的語：〜を）』に注目！",
                        rule: "📚 ルール: 会社が自ら戦略を「変更【して】いる」という能動の文です！目的語（〜を）をとるため、現在分詞（-ing）で進行形を作ります。"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_036",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Guests are required to check out ------- noon on the day of departure.",
        options: ["by", "until", "for", "in"],
        correct: "by",
        translation: "お客様は出発日の正午までにチェックアウトすることが求められます。",
        explanation: "「正午までに終わらせる」という『期限』を表す前置詞 by が正解です！until（〜までずっと）は動作が継続する時に使うため、チェックアウトのような一瞬で終わる動作には使えません。for（〜の間）、in（〜の中に）も文脈に合いません。",
        hint: {
            focus: "👀 着眼点: 空所の後ろにある『noon（正午）』という時間と、check out という「一瞬の動作」に注目！",
            rule: "📚 ルール: 正午『までに』という【期限】を表す前置詞を選びます。until は「〜までずっと（動作の継続）」なので使えません！"
        },
        distractors: {
            "until": {
                customMessage: "🚨 惜しい！ until は「（ずっと）〜まで（し続ける）」という継続。チェックアウトのような一瞬の期限には by（〜までに）です！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_036",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The library will remain open ------- 9:00 P.M. tonight.",
                    options: ["by", "until", "for", "in"],
                    correct: "until",
                    translation: "図書館は今夜9時まで開館し続けます。",
                    explanation: "「9時まで（ずっと）開いている」という『状態の継続』を表す前置詞 until が正解です！by は「〜までに（終わらせる）」という期限を表すため、今回のような継続的な動作・状態には使えません。for や in では意味が通りません。",
                    hint: {
                        focus: "👀 着眼点: 冒頭の『remain open（開いたままでいる）』という継続的な状態に注目！",
                        rule: "📚 ルール: 「〜までずっと（状態や動作が続く）」という『継続』を表す前置詞（until）を使います！期限の by との区別は頻出です。"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_037",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The shuttle bus departs from the main entrance ------- fifteen minutes.",
        options: ["every", "all", "some", "most"],
        correct: "every",
        translation: "シャトルバスは正面玄関から15分おきに出発します。",
        explanation: "「every 〇〇 minutes（〇〇分ごとに・〇〇分おきに）」という頻度を表すお決まりの表現です！every が正解になります。all（すべての）、some（いくつかの）、most（ほとんどの）を数字（fifteen）の前に置いて「〜おきに」という意味を作ることはできません。",
        hint: {
            focus: "👀 着眼点: 空所の後ろにある『fifteen minutes（15分）』という時間の長さに注目！",
            rule: "📚 ルール: 「〇〇ごとに・〇〇おきに」という頻度を表す特定の単語（allではありません）が入ります！"
        },
        distractors: {
            "all": {
                customMessage: "🚨 惜しい！ all は特定の頻度（〜おきに）を表すことはできません！（every + 複数名詞 で「〜ごとに」）",
                followUpQuestion: {
                    id: "toeic_500_p5_f_037",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Please make sure that ------- ticket sales are final and cannot be refunded.",
                    options: ["every", "all", "each", "much"],
                    correct: "all",
                    translation: "すべてのチケット販売は確定であり、返金はできないことをご確認ください。",
                    explanation: "後ろの ticket sales（チケット販売）が複数形なので、複数を修飾できる all が正解です！every（すべての）や each（それぞれの）は原則として単数形の名詞にしか使えません。much（たくさんの）は不可算名詞（数えられない名詞）に使われるため、複数形には繋がりません。",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろにある『ticket sales（複数形の名詞）』に注目！",
                        rule: "📚 ルール: every や each は「単数形」の名詞を修飾します。複数形を修飾できるのは『all』などになります！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_038",
        type: "toeic_part5",
        timeLimit: 20,
        question: "If you need ------- with your luggage, please ask the concierge.",
        options: ["assist", "assistant", "assistance", "assisted"],
        correct: "assistance",
        translation: "荷物のお手伝いが必要な場合は、コンシェルジュにお尋ねください。",
        explanation: "動詞 need の後ろには目的語となる「名詞（モノ・コト）」が続きます。「手助け・支援」という意味の不可算名詞 assistance が正解です！assistantだと「助手（人）」になり不可。assist（手助けする）や assisted（手助けした）は動詞の形なので名詞の位置には入れません。",
        hint: {
            focus: "👀 着眼点: 空所の直前にある『need（〜が必要である）』という動詞に注目！",
            rule: "📚 ルール: need の後ろには目的語となる「名詞」が続きます。「手助け・支援」という不可算名詞を選びましょう！"
        },
        distractors: {
            "assist": {
                customMessage: "🚨 惜しい！ need の目的語なので「名詞」が必要です（assist は動詞です）！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_038",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "A junior clerk will ------- you in preparing the documents.",
                    options: ["assist", "assistant", "assistance", "assisted"],
                    correct: "assist",
                    translation: "若手事務員が書類の準備においてあなたを支援します。",
                    explanation: "will, can, must などの『助動詞』の後ろには、必ず動詞の「原形」が来ます！「支援する」という意味の動詞の原形 assist が正解です。assistant（助手）や assistance（支援）は名詞なので助動詞の後ろには置けません。assisted（過去形）も原形ではないため不可です。",
                    hint: {
                        focus: "👀 着眼点: 空所の直前にある『will（助動詞）』に注目！",
                        rule: "📚 ルール: will, can, must などの助動詞の後ろには、必ず「動詞の原形」が来ます！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_039",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The newly renovated airport lounge is ------- for all business class passengers.",
        options: ["free", "freely", "freer", "freest"],
        correct: "free",
        translation: "新しく改装された空港ラウンジは、すべてのビジネスクラスの乗客に無料でご利用いただけます。",
        explanation: "be動詞（is）の後ろでラウンジの状態を説明する「補語」が必要です。「無料である」という意味の形容詞 free が正解です！freely（自由に）は副詞なので補語になれません。freer（より自由な）や freest（最も自由な）は比較の形ですが、この文脈では「無料」という意味になりません。",
        hint: {
            focus: "👀 着眼点: 空所の直前にある『is（be動詞）』と文の意味合いに注目！",
            rule: "📚 ルール: be動詞に続いて名詞(lounge)の状態を説明する「【形容詞】の補語」が必要です。「無料である」という意味を作ります。"
        },
        distractors: {
            "freely": {
                customMessage: "🚨 惜しい！ lounge は「無料である（free）」のであり「自由である状態（副詞）」ではありません！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_039",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Visitors are encouraged to walk ------- throughout the museum.",
                    options: ["freedom", "freely", "frees", "freeing"],
                    correct: "freely",
                    translation: "来館者は美術館全体を自由に歩き回ることが推奨されています。",
                    explanation: "「歩く（walk）」という動作がどんな様子かを説明（修飾）するため、副詞である freely（自由に）が正解です！freedom（自由）は名詞なので動詞を修飾できません。frees や freeing は動詞の形なので、walk の直後に続けて置くことはできません。",
                    hint: {
                        focus: "👀 着眼点: 空所の直前にある『walk（歩く：動詞）』に注目！",
                        rule: "📚 ルール: 動作がどんな様子か（どのように〇〇するのか）を説明できるのは【副詞（多くは -ly）】です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_040",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The travel agency organized a guided ------- of the historic city center.",
        options: ["tour", "touring", "toured", "tourist"],
        correct: "tour",
        translation: "その旅行代理店は、歴史的な市内中心部のガイド付きツアーを企画しました。",
        explanation: "冠詞(a)や形容詞（guided）に修飾される「名詞（モノ・コト）」が続きます。「ツアー・見学」という意味の名詞 tour が正解です！tourist（観光客）だと「ガイド付きの観光客」となり意味が不自然です。touring（〜すること）や toured（〜した）もここでは入りません。",
        hint: {
            focus: "👀 着眼点: 空所の前にある『a guided（ガイド付きの）』という形容詞的表現に注目！",
            rule: "📚 ルール: 冠詞(a) や形容詞に修飾される「名詞（モノやコト）」が続きます。「ツアー・見学旅行」という意味の名詞を選びます。"
        },
        distractors: {
            "tourist": {
                customMessage: "🚨 惜しい！ tourist（観光客）だと「ガイド付きの観光客」となり意味が不自然です！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_040",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Every ------- must carry a valid passport.",
                    options: ["tour", "touring", "toured", "tourist"],
                    correct: "tourist",
                    translation: "すべての観光客は有効なパスポートを携帯しなければならない。",
                    explanation: "「Everyの後ろは必ず単数形」というルールに当てはまり、さらにパスポートを携帯するのは人間なので、人を示す名詞 tourist（観光客）が正解です！tour（ツアー）はパスポートを携帯できないため不可。touring や toured は名詞ではないため Every の後ろには置けません。",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろにある『must carry a valid passport（パスポートを携帯しなければならない）』に注目！",
                        rule: "📚 ルール: パスポートを携帯するのは「人」です！『観光客』という意味の単数名詞を選びましょう（Everyの後ろは単数形です）。"
                    }
                }
            }
        }
    },

    // --- Theme 5: Retail & Announcements (41-50) ---
    {
        id: "toeic_500_p5_041",
        type: "toeic_part5",
        timeLimit: 20,
        question: "We offer a 20% discount on ------- items in the store today.",
        options: ["all", "every", "each", "much"],
        correct: "all",
        translation: "本日は店内のすべての商品に対し20%の割引を提供しています。",
        explanation: "空所の後ろにある items（商品）が複数形（-s）なので、複数形の名詞を修飾できる all（すべての）が正解です！every（すべての）や each（それぞれの）は原則として単数形の名詞の前にしか置けません。much（たくさんの）は数えられない名詞の前に置くため不可です。",
        hint: {
            focus: "👀 着眼点: 空所の後ろにある『items（商品）』が「複数形（-s）」であることに注目！",
            rule: "📚 ルール: every や each の後ろには【単数形】の名詞しか置けません。複数形の名詞を修飾できる単語を選びます！"
        },
        distractors: {
            "every": {
                customMessage: "🚨 惜しい！ every の後ろには「単数名詞」が来るという強力なルールがあります！（items は複数形です）",
                followUpQuestion: {
                    id: "toeic_500_p5_f_041",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The manager wants to speak with ------- employee in the department.",
                    options: ["all", "every", "whole", "much"],
                    correct: "every",
                    translation: "マネージャーは、部門内のすべての（それぞれの）従業員と話をしたいと考えています。",
                    explanation: "空所の後にある employee（従業員）が単数形（-sがない）なので、単数形をともなって「すべての〜」という意味を持つ every が正解です！all（すべての）は後に複数形が必要なので不可（all employeesならOK）。whole（全体の）は a whole などの形で使い、much（たくさんの）は不可算名詞に使います。",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろにある『employee（従業員）』が「単数形」であることに注目！",
                        rule: "📚 ルール: 「すべての〜」という意味でも、後ろが「単数形」の場合は【every】を選びます（all の場合は all employees のように複数形になります）。"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_042",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The grand opening event ------- place next Saturday.",
        options: ["take", "taking", "will take", "took"],
        correct: "will take",
        translation: "グランドオープニングイベントは来週の土曜日に行われます。",
        explanation: "文末に next Saturday（来週土曜日）というキーワードがあるため、時制はまだ起きていない未来のことだと判断できます！よって、未来形「will ＋ 原形」の will take が正解です。take（現在・原形）、taking（-ing形）、took（過去形）は文の時制に合いません。",
        hint: {
            focus: "👀 着眼点: 文末にある『next Saturday（来週の土曜日）』という時を示すキーワードに注目！",
            rule: "📚 ルール: 来週起こることなので、時制は「未来形」になります。助動詞の will が必要です！"
        },
        distractors: {
            "took": {
                customMessage: "🚨 惜しい！ next Saturday（来週土曜日）は未来であることを示すキーワードです！（took は過去形）",
                followUpQuestion: {
                    id: "toeic_500_p5_f_042",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The CEO ------- immediate action to resolve the issue last year.",
                    options: ["take", "taking", "will take", "took"],
                    correct: "took",
                    translation: "CEOは昨年、その問題を解決するために即座に行動を起こしました。",
                    explanation: "文末に「last year（昨年）」というキーワードがあるため、時制は「過去形」になります！動詞 take の過去形である took が正解です。take（現在・原形）、taking（-ing形）、will take（未来形）は過去の出来事を表すことができません。",
                    hint: {
                        focus: "👀 着眼点: 文末にある『last year（昨年）』という時を示すキーワードに注目！",
                        rule: "📚 ルール: 「昨年」の出来事なので、過去のことについて述べています。動詞の【過去形】を選びましょう！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_043",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Please keep your receipt as proof of -------.",
        options: ["purchase", "purchases", "purchased", "purchasing"],
        correct: "purchase",
        translation: "購入の証明としてレシートを保管してください。",
        explanation: "「proof of purchase（購入の証明）」という、TOEICでよく出るお決まりの固定フレーズです！セットで覚えておきましょう。purchases は複数形ですがこの決まり文句の形には合いません。purchased（過去形）は不可。purchasing（購入すること）のように動名詞を置く用法もありますが、ここでは固定フレーズとして名詞 purchase が正解です。",
        hint: {
            focus: "👀 着眼点: 空所の直前にある『proof of（〜の証明）』に注目！",
            rule: "📚 ルール: 「proof of 〇〇（〇〇の証明）」という前置詞句の後ろには名詞が続きます（この問題では固定フレーズとしての単数名詞が正解です）。"
        },
        distractors: {
            "purchasing": {
                customMessage: "🚨 惜しい！ 前置詞(of)の後ろに動名詞を置く用法もありますが、ここでは of purchase(購入の) という固定名詞パターンです！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_043",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The finance department is responsible for ------- new office equipment.",
                    options: ["purchase", "purchases", "is purchasing", "purchasing"],
                    correct: "purchasing",
                    translation: "財務部門は、新しいオフィス機器の購入（購入すること）を担当しています。",
                    explanation: "前置詞(for)の後ろには名詞が来ます。「〜を購入する【こと】」として目的語（オフィス機器を）と繋がる『動名詞（-ing形）』の purchasing が正解です！purchase や purchases（名詞）だと「購入・新しい機器」と名詞が連続してしまい不自然です。is purchasing は動詞になるため前置詞の後ろには置けません。",
                    hint: {
                        focus: "👀 着眼点: 空所の前の『for（前置詞）』と、後ろにある『new office equipment（目的語：〜を）』に注目！",
                        rule: "📚 ルール: 前置詞(for)の後ろには名詞が来ます。「〜を購入する【こと】」という名詞の役割を持ちつつ、目的語と繋がる『動名詞（-ing）』を選びます！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_044",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Customers ------- sign up for the newsletter will receive a special gift.",
        options: ["who", "which", "whom", "whose"],
        correct: "who",
        translation: "ニュースレターに登録したお客様には特別なギフトが贈られます。",
        explanation: "直前の「お客様（人）」を修飾し、さらにその後ろに動詞（sign up）が続くため、「〇〇（人）who 〜する」という主語の役割を果たす主格の関係代名詞 who が入ります！which（モノ用）は不可。whom（〜を）や whose（〜の）の後ろには動詞を直接置くことはできません。",
        hint: {
            focus: "👀 着眼点: 空所の前の『Customers（お客様）』と、後ろの動詞『sign up（登録する）』に注目！",
            rule: "📚 ルール: 人を説明し、その後ろに動詞が続くときは、主格の関係代名詞である『〇〇（人）who 〜する』を使います！"
        },
        distractors: {
            "whom": {
                customMessage: "🚨 惜しい！ 関係代名詞の後ろに sign up（動詞）が続いている（主語が欠けている）ため『主格の who』が必要です！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_044",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The representative with ------- I spoke yesterday was very helpful.",
                    options: ["who", "which", "whom", "whose"],
                    correct: "whom",
                    translation: "私が昨日話をした担当者は、とても親切でした。",
                    explanation: "前置詞（with など）の直後に人を修飾する関係代名詞を置く場合、必ず目的格である【whom】になります！with who という形は文法的に使えません！which はモノを表すため不可。whose は名詞とセットで使うため（with whose penなど）、単独では入りません。",
                    hint: {
                        focus: "👀 着眼点: 空所の直前にある『with（前置詞）』と先行詞『representative（担当者：人）』に注目！",
                        rule: "📚 ルール: 前置詞の後ろに置けるのは「目的格」です。「with who」という形は使えず、例外なく『with whom』になります！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_045",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The new store is located ------- the post office and the bank.",
        options: ["between", "among", "beyond", "through"],
        correct: "between",
        translation: "新店舗は郵便局と銀行の間にあります。",
        explanation: "空所の後ろに「A(the post office) and B(the bank)」という2つの対象が明確にあるため、「AとBの間に」という意味になる between が正解です！among は3つ以上のものの間に位置する時に使います。beyond（〜を越えて）や through（〜を通り抜けて）は後ろに A and B を伴う形になりません。",
        hint: {
            focus: "👀 着眼点: 空所の後ろにある『the post office 【and】 the bank』という2つの対象に注目！",
            rule: "📚 ルール: 「A と B の間に」と2つのものの間を示す場合は、between A and B という表現になります。"
        },
        distractors: {
            "among": {
                isTypicalMistake: true,
                customMessage: "🚨 惜しい！よくある引っかけ！ among は3つ以上の集団に使います。",
                highlightClue: "the post office and the bank",
                followUpQuestion: {
                    id: "toeic_500_p5_045_followup",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The historic cabin is hidden ------- the tall pine trees of the national forest.",
                    options: ["among", "between", "during", "through"],
                    correct: "among",
                    translation: "その歴史ある小屋は、国有林の高い松の木々の間に隠れている。",
                    explanation: "「松の木々（the tall pine trees）」という不特定・3つ以上の集まりに囲まれているため、among（〜の間に）が正解です！between との区別はTOEIC最頻出です（betweenはAとBの2つ）。during（〜の間に・期間）や through（〜を通って）は物理的な囲まれ具合を表すこの文脈に合いません。",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろにある『the tall pine trees（木々）』という不特定・3つ以上の集まりに注目！",
                        rule: "📚 ルール: AとBという2つの間ではなく、「３つ以上あるもの（木々など）の間に」という場合は among を使います！"
                    },
                    distractors: {
                        "between": {
                            isTypicalMistake: true,
                            customMessage: "🚨 惜しい！ trees は3本以上の集団を表すため among を使います！",
                            highlightClue: "the tall pine trees"
                        }
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_046",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Due to high demand, the limited edition sneakers sold out -------.",
        options: ["immediate", "immediacy", "immediately", "immediateness"],
        correct: "immediately",
        translation: "高い人気のため、限定版スニーカーはすぐに売り切れました。",
        explanation: "「売り切れた（sold out）」という動作（動詞）がどんな様子かを説明（修飾）するため、副詞である immediately（即座に）が正解です！immediate（即座の）は形容詞なので名詞しか修飾できず、動詞の後ろには置けません。immediacy や immediateness は名詞なので「売り切れた・即座さ」となり意味がおかしくなります。",
        hint: {
            focus: "👀 着眼点: 空所の前にある『sold out（売り切れた）』という動詞に注目！",
            rule: "📚 ルール: 動作（売り切れたこと）がどんな状態かを説明（修飾）できるのは【副詞（多くは-lyで終わる）】です！"
        },
        distractors: {
            "immediate": {
                customMessage: "🚨 惜しい！ 形容詞の immediate は名詞を修飾します。今回は動詞句（sold out）を修飾するので副詞です！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_046",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The chef needs a very ------- response from the supplier.",
                    options: ["immediate", "immediacy", "immediately", "immediateness"],
                    correct: "immediate",
                    translation: "シェフは業者からの即座の（非常に迅速な）返答を必要としています。",
                    explanation: "空所の直後に response（返答という名詞）があるため、「即座の返答」という意味を作る形容詞 immediate が正解です！immediately（即座に）は副詞なので名詞を修飾できません。immediacy や immediateness は名詞ですが、「非常に・即座さ・返答」と名詞が連続してしまい不自然です。",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろにある『response（返答：名詞）』に注目！",
                        rule: "📚 ルール: 後ろにある名詞を修飾して「即座の返答」という意味の塊を作るため、【形容詞】を使います！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_047",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Thank you for ------- our grocery store. Have a great day!",
        options: ["visit", "visiting", "visited", "visitor"],
        correct: "visiting",
        translation: "当店（スーパー）をご利用いただきありがとうございます。良い一日を！",
        explanation: "前置詞（for）の後ろで「〜してくれたこと」という動作の塊を入れるため、動詞を名詞にした【動名詞（-ing形）】の visiting が正解です！to不定詞ではないので、動詞の原形 visit や過去形 visited は for の後ろには置けません。visitor（訪問者）だと「訪問者のために」となり文脈に合いません。",
        hint: {
            focus: "👀 着眼点: 空所の直前にある『for（〜に対して）』という前置詞に注目！",
            rule: "📚 ルール: 「〜に対して感謝する（thank you for）」など、前置詞の後ろで動作を入れる場合は必ず【動名詞（-ing）】になります！"
        },
        distractors: {
            "visit": {
                customMessage: "🚨 惜しい！ 前置詞 for の後ろなので、動詞の原形はそのまま置けません！（動名詞 -ing にします）",
                followUpQuestion: {
                    id: "toeic_500_p5_f_047",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "I plan to ------- my grandparents in the countryside this weekend.",
                    options: ["visit", "visiting", "visited", "visitor"],
                    correct: "visit",
                    translation: "今週末、田舎にいる祖父母を訪ねる予定です。",
                    explanation: "plan to（〜する予定だ）の【to】の後ろには、必ず動詞の「原形」が来ます！したがって visit が正解です。visiting や visited は原形ではないため to の後ろには置けません。visitor は名詞なので「〜する予定」という動作になりません。",
                    hint: {
                        focus: "👀 着眼点: 空所の直前にある『plan to（〜する予定である）』に注目！",
                        rule: "📚 ルール: 「to＋動詞の原形（不定詞）」で「〜すること」という塊を作ります。to の後ろなので【動詞の原形】を選びましょう。"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_048",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The promotional campaign was surprisingly ------- at attracting new customers.",
        options: ["success", "succeed", "successful", "successfully"],
        correct: "successful",
        translation: "そのプロモーションキャンペーンは新規顧客を引き付けるのに驚くほど成功しました。",
        explanation: "be動詞（was）の後ろでキャンペーンの状態を説明する「補語」が必要です。「成功した」という意味の形容詞 successful が正解です！success（成功）という名詞を入れると「キャンペーン＝成功そのもの」というニュアンスになりやや不自然。succeed（動詞）や successfully（副詞）は be動詞の後ろの補語になれません。",
        hint: {
            focus: "👀 着眼点: isやwasなどbe動詞の後の補語（C）であることに注目。副詞（surprisingly）の後ろです！",
            rule: "📚 ルール: was（be動詞）の後ろには、主語（キャンペーン）がどんな状態かを説明する「【形容詞】の補語」が必要です。"
        },
        distractors: {
            "successfully": {
                customMessage: "🚨 惜しい！ be動詞(was)の補語(C)になるため、副詞(-ly)ではなく形容詞が必要です！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_048",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The engineering team has ------- launched the new application.",
                    options: ["success", "succeed", "successful", "successfully"],
                    correct: "successfully",
                    translation: "エンジニアリングチームは、新しいアプリケーションを無事に（成功裏に）立ち上げました。",
                    explanation: "「has ＋ 過去分詞(launched)」の完了形に挟まる形で、「立ち上げた」という動作がどんな様子かを説明するため、副詞 successfully（成功裏に）が正解です！success（名詞）、succeed（動詞）、successful（形容詞）は、動詞を修飾して「どのように〜したか」を表すことはできません。",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろにある『launched（立ち上げた：動詞）』に注目！",
                        rule: "📚 ルール: 動詞（どのように立ち上げたのか）を修飾して説明できるのは【副詞（多くは -ly）】です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_049",
        type: "toeic_part5",
        timeLimit: 20,
        question: "You may return the product within 30 days of purchase ------- it is unused.",
        options: ["provided that", "in order to", "instead of", "as well as"],
        correct: "provided that",
        translation: "未使用であるという条件で、購入から30日以内であれば商品を返品できます。",
        explanation: "「〜という条件で（もし〜ならば）」という意味を持つ、if と同じように使える接続詞 provided that が正解です！後ろに「それが未使用である（S＋V）」という文を伴っています。in order to（〜するために）の後ろは動詞の原形。instead of（〜の代わりに）や as well as（〜だけでなく）は前置詞句なので後ろに文(S+V)は置けません。",
        hint: {
            focus: "👀 着眼点: 空所の後ろの『it is unused（それは未使用である）』という文(SV)と文脈に注目！",
            rule: "📚 ルール: 後ろに文（S+V）が続くため、接続詞（群）が入ります。「未使用であるという『条件下であれば』」という仮定を表す表現です。"
        },
        distractors: {
            "in order to": {
                customMessage: "🚨 惜しい！ in order to の後ろは「動詞の原形」ですが、今回は it is unused という「文（S+V）」が続いています！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_049",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "She arrived early ------- secure a good seat for the presentation.",
                    options: ["provided that", "in order to", "instead of", "as well as"],
                    correct: "in order to",
                    translation: "彼女はプレゼンテーションの良い席を確保するために、早く到着した。",
                    explanation: "後ろに動詞の原形（secure：確保する）が続いているため、「〜する目的で（〜するために）」という意味の in order to が正解です！to不定詞と同じ役割です。provided that（〜という条件で）の後ろには文(S+V)が必要です。instead of や as well as の後ろには名詞か動名詞(-ing)しか置けません。",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろに『secure（確保する）』という動詞の原形が来ていることに注目！",
                        rule: "📚 ルール: 動詞の原形と結びついて「〜する目的で・〜するために」という意味を作れる熟語（to不定詞の仲間）を選びます！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_050",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Our summer sale will begin ------- July 1st.",
        options: ["on", "in", "at", "until"],
        correct: "on",
        translation: "当店のサマーセールは7月1日に始まります。",
        explanation: "「7月1日」という特定の日付・曜日を示す場合、前置詞は on が正解です！もし July という月だけなら in になります。at は時刻などピンポイントの点に使います。until（〜までずっと）は動作が継続する時に使うため、begin（始まる）という一瞬の動作には使えません。",
        hint: {
            focus: "👀 着眼点: 空所の後ろにある『July 1st（7月1日）』という「日付」に注目！",
            rule: "📚 ルール: 「〜日（特定の日付や曜日）」には前置詞の on を使います（もし July という「月」だけなら in です）！"
        },
        distractors: {
            "in": {
                customMessage: "🚨 惜しい！「月や年」だけなら in ですが、「日付(1st)」まで指定されているため on になります！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_050",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The new branch office will officially open ------- September.",
                    options: ["on", "in", "at", "until"],
                    correct: "in",
                    translation: "新しい支店は、9月に正式にオープンします。",
                    explanation: "日付のない「月（September）」や「年」「季節」など、ある程度まとまった期間を表す場合は、前置詞 in が正解です！特定の日付や曜日には on を使います。at は時刻。until（〜までずっと）は動作がずっと続くことを表すため、open（オープンする）という一瞬の動作には使えません。",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろにある『September（9月）』という「月」に注目！",
                        rule: "📚 ルール: 日付の指定がない「月」や「年」「季節」といった、ある程度まとまった期間を表す時の前置詞は『in』を使います！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_051",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Due to a scheduling conflict, the weekly staff meeting ------- to next Thursday morning.",
        options: ["has rescheduled", "will reschedule", "was rescheduled", "rescheduling"],
        correct: "was rescheduled",
        translation: "スケジュールの競合のため、週例スタッフ会議は来週の木曜日の朝に変更されました。",
        explanation: "主語の『スタッフ会議（staff meeting）』は、自分で日程を変更するのではなく、人間によって「変更される側（受け身）」です。したがって、be動詞 ＋ 過去分詞の形である was rescheduled が正解です！rescheduling は動詞として機能せず、has rescheduled や will reschedule では「会議自身が何かを能動的に変更する」ことになり不自然です。",
        hint: {
            focus: "👀 着眼点: 主語の『the weekly staff meeting（会議）』と動詞の関係に注目！",
            rule: "📚 ルール: 会議は「変更される（受け身）」側なので、【be動詞 ＋ 過去分詞（-ed）】の形が必要です！"
        },
        distractors: {
            "will reschedule": {
                customMessage: "🚨 惜しい！ will reschedule だと「会議が（自ら何かを）変更する予定だ」という能動態になってしまいます！受け身が必要です。",
                followUpQuestion: {
                    id: "toeic_500_p5_f_051",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The coordinator ------- the staff meeting to next Thursday morning to avoid a conflict.",
                    options: ["rescheduled", "was rescheduled", "rescheduling", "reschedule"],
                    correct: "rescheduled",
                    translation: "コーディネーターは、競合を避けるためにスタッフ会議を来週の木曜日の朝に変更しました。",
                    explanation: "主語の「コーディネーター（人間）」が、自ら会議を「日程変更した」という能動の動作を表すため、過去形動詞の rescheduled が正解です！was rescheduled は「コーディネーター自身が変更された」ことになってしまい不可。rescheduling や reschedule は時制や文法的にここには入りません。",
                    hint: {
                        focus: "👀 着眼点: 主語の『The coordinator（人）』が自ら動作を行っていることに注目！",
                        rule: "📚 ルール: 人が「〜を日程変更した」という能動態なので、受け身（be -ed）ではなく通常の過去形動詞が必要です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_500_p5_052",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Mr. Patel completed the quarterly financial report ------- and submitted it to the director.",
        options: ["quick", "quickly", "quickness", "quicker"],
        correct: "quickly",
        translation: "パテルさんは四半期財務報告書を素早く完成させ、それをディレクターに提出しました。",
        explanation: "動詞 completed（完成させた）を修飾して「どのように完成させたか（素早く）」を表すには「副詞」が必要です。したがって、-ly で終わる副詞の quickly が正解です！quick は形容詞（名詞を修飾）、quickness は名詞（素早さ）、quicker は比較級なので、いずれも動詞を修飾することはできません。",
        hint: {
            focus: "👀 着眼点: 空所が修飾している動詞『completed（〜を完成させた）』に注目！",
            rule: "📚 ルール: 動作（動詞）の状態や程度を修飾できるのは【副詞（通常 -ly で終わる）】の役割です！"
        },
        distractors: {
            "quick": {
                customMessage: "🚨 惜しい！ quick は「素早い」という形容詞です。形容詞は名詞を修飾し、動詞を修飾するのは副詞（quickly）です！",
                followUpQuestion: {
                    id: "toeic_500_p5_f_052",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "To meet the tight deadline, we need to make a ------- decision regarding the new project.",
                    options: ["quick", "quickly", "quickness", "quicker"],
                    correct: "quick",
                    translation: "厳しい納期に間に合わせるために、私たちは新しいプロジェクトに関する迅速な決定を下す必要があります。",
                    explanation: "空所の直後に名詞（decision：決定）があり、これを修飾して「迅速な（quick）」決定とするため、形容詞の quick が正解です！quickly（副詞）は名詞を修飾できず、quickness（名詞）は名詞が並んでしまい不可、quicker はここでは比較の意味がないため不自然です。",
                    hint: {
                        focus: "👀 着眼点: 空所の直後にある名詞『decision（決定）』に注目！",
                        rule: "📚 ルール: 「迅速な【決定】」というように、名詞を直接修飾するのは【形容詞】の役割です！"
                    }
                }
            }
        }
    }
];
