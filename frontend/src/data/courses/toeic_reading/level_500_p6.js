// TOEIC Target 500 Part 6 Data (Enriched Edition)
// 16 passages × 4 blanks = 64 questions with high-quality adaptive follow-ups

export const part6_unit1 = [
    {
        id: "toeic_500_p6_001", type: "toeic_part6",
        passage: "To: All Staff\nFrom: HR Department\nSubject: Office Relocation\n\nDear Staff,\n\nWe would like to remind everyone that our office will move to a new building [blank_1] Monday. Please make sure to pack all your personal belongings into the provided boxes by this [blank_2]. \n\nAlso, remember to label your boxes clearly with your name and department. If you need more boxes, please [blank_3] the receptionist. We appreciate your [blank_4] during this busy time.\n\nThank you,\nHR Dept.",
        blanks: [
            { 
                id: "blank_1", options: ["on", "in", "at", "with"], correct: "on", 
                explanation: "Monday（月曜日）の前なので、特定の日付や曜日を示す前置詞 on（〜に）が正解です！", 
                hint: "💡 特定の「曜日」や「日付」を示す時の前置詞を選びましょう。", 
                evidence_highlight: " Monday.",
                distractors: {
                    "in": {
                        customMessage: "🚨 惜しい！ in は月や年（in May、in 2026）など、比較的長い期間を示す際に使います。特定の曜日（Monday）には適していません。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_001_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The training program will commence ------- October.",
                            options: ["on", "in", "at", "with"],
                            correct: "in",
                            translation: "研修プログラムは10月に始まります。",
                            explanation: "月名（October）の前には、比較的長い期間を示す前置詞 in を使うのが文法的に正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろにある『October（10月）』に注目！",
                                rule: "📚 ルール: 月や年、季節の前には『in』を置きます。曜日には『on』、時刻には『at』を使います。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_2", options: ["Friday", "Fridays", "Friday's", "to Friday"], correct: "Friday", 
                explanation: "「this ＋ 曜日（今週の〇曜日）」でセットです！「this Friday（今週の金曜日）」という１つの時間を表す名詞を作ります。", 
                hint: "💡 「今週の金曜日（までに）」という時間の区切りを作る表現です。", 
                evidence_highlight: "by this",
                distractors: {
                    "Fridays": {
                        customMessage: "🚨 惜しい！ this の後ろには「単数形」の名詞を置く必要があります。Fridays（複数形）は置けません。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_001_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "All reports must be submitted before this ------- afternoon.",
                            options: ["Thursday", "Thursdays", "Thursday's", "to Thursday"],
                            correct: "Thursday",
                            translation: "すべてのレポートは今週の木曜日の午後までに提出しなければなりません。",
                            explanation: "「this ＋ 曜日」の形で「今週の〜曜日」を表します。this の後ろなので単数形の Thursday が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の直前にある『this』に注目！",
                                rule: "📚 ルール: 指示形容詞 this（この）の後ろには、必ず単数形の名詞が続きます！"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_3", options: ["ask", "asks", "asking", "to ask"], correct: "ask", 
                explanation: "「Please ＋ 動詞の原形」で「〜してください」とお願いする形を作ります。原形の ask（尋ねる）が正解です！", 
                hint: "💡 「〜してください」とお願いする文の基本構造（品詞の形）を思い出しましょう。", 
                evidence_highlight: "please",
                distractors: {
                    "asking": {
                        customMessage: "🚨 惜しい！ Please の直後には、丁寧な命令文を作るために「動詞の原形」を置く必要があります。-ing形（動名詞・分詞）は不可です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_001_3",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Please ------- the IT support desk if your computer malfunctions.",
                            options: ["contact", "contacts", "contacting", "to contact"],
                            correct: "contact",
                            translation: "コンピューターが故障した場合は、ITサポートデスクにご連絡ください。",
                            explanation: "Please に続くのは動詞の原形（命令文）です。よって contact（連絡する）が正解です！",
                            hint: {
                                focus: "👀 着眼点: 文頭の『Please』に注目！",
                                rule: "📚 ルール: 『Please + 動詞の原形』で「〜してください」という丁寧な依頼/命令を表します。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_4", options: ["cooperation", "cooperate", "cooperative", "cooperated"], correct: "cooperation", 
                explanation: "my や your などの「所有格（あなたの）」の後ろには、必ず「名詞」が続きます！cooperation（協力）という名詞を選びましょう。", 
                hint: "💡 your（あなたの〜）の続きに入る、名詞のカタチをした単語はどれ？", 
                evidence_highlight: "your",
                distractors: {
                    "cooperate": {
                        customMessage: "🚨 惜しい！ cooperate は「協力する」という「動詞」です。your（所有格）の後ろには「名詞」が必要です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_001_4",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "We highly value your ------- in improving our services.",
                            options: ["assist", "assistance", "assisted", "assisting"],
                            correct: "assistance",
                            translation: "当社のサービス改善における皆様のご支援を心より歓迎いたします。",
                            explanation: "所有格 your（あなたの）の後ろには名詞が必要です。assistance（支援、手助け）が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の直前にある『your（あなたの：所有格）』に注目！",
                                rule: "📚 ルール: 所有格（my, your, their など）の後ろには、必ず「名詞」を置く必要があります。"
                            }
                        }
                    }
                }
            }
        ]
    },
    {
        id: "toeic_500_p6_002", type: "toeic_part6",
        passage: "Notice: Server Maintenance\n\nPlease be [blank_1] that the company servers will be shut down for routine maintenance overnight. The system will go offline at 10 PM and [blank_2] working again by 6 AM tomorrow morning. \n\nDuring this period, you will not have [blank_3] to your company email or shared files. Please save your work beforehand. We are sorry for any [blank_4].",
        blanks: [
            { 
                id: "blank_1", options: ["advised", "advise", "advisor", "advising"], correct: "advised", 
                explanation: "「Please be advised that 〜（〜をご承知おきください）」というTOEICお決まりの超頻出フレーズです！受け身(be + -ed)の形を作ります。", 
                hint: "💡 「Please be 〜 that」の形で『〜であるとご承知おきください』という定型表現を作ります。", 
                evidence_highlight: "Please be",
                distractors: {
                    "advise": {
                        customMessage: "🚨 惜しい！ be動詞の直後に動詞の原形は置けません！「ご承知おきください」は Please be advised が正解です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_002_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Please be ------- that parking is not allowed in this zone.",
                            options: ["informed", "inform", "information", "informing"],
                            correct: "informed",
                            translation: "この区域での駐車は禁止されておりますのでご承知おきください（お知らせいたします）。",
                            explanation: "「Please be informed that 〜」で「〜についてお知らせいたします、ご承知おきください」という頻出の受動態定型表現になります！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の『Please be』に注目！",
                                rule: "📚 ルール: 『Please be + 過去分詞 + that〜』で「〜であることをお知らせします/ご承知おきください」という丁寧な通知表現になります。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_2", options: ["start", "starts", "starting", "started"], correct: "start", 
                explanation: "前の文の『will go』と and で繋がっているため、「(will) start」という構造になります。助動詞(will)の後ろなので原形です！", 
                hint: "💡 前にある will go と and で並列に繋がっている動詞のカタチは？", 
                evidence_highlight: "will go",
                distractors: {
                    "starts": {
                        customMessage: "🚨 惜しい！ 助動詞 will に並列に繋がっているため、三単現の s をつけた starts は適していません。原形が必要です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_002_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Our new branch will open in May and ------- operations in June.",
                            options: ["start", "starts", "starting", "started"],
                            correct: "start",
                            translation: "当社の新支店は5月にオープンし、6月に営業を開始する予定です。",
                            explanation: "助動詞 will (will open) の後ろで and によって並列に結ばれているため、動詞の原形である start が正解です！",
                            hint: {
                                focus: "👀 着眼点: 文の前半の『will open』と『and』に注目！",
                                rule: "📚 ルール: 助動詞の直後にある2つの動詞が and で結ばれる場合、両方とも「動詞の原形」にする必要があります。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_3", options: ["access", "accessor", "accessible", "accessing"], correct: "access", 
                explanation: "「have access to 〜（〜へのアクセス権を持つ）」という頻出の組み合わせです。have の後ろの目的語となる「名詞（access）」が正解です。", 
                hint: "💡 have の後に続くため、名詞としての単語が必要です。", 
                evidence_highlight: "have",
                distractors: {
                    "accessible": {
                        customMessage: "🚨 惜しい！ accessible は「アクセス可能な」という「形容詞」です。have の目的語には「名詞」が必要です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_002_3",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Unfortunately, we do not have ------- to the archives.",
                            options: ["access", "accessible", "accessibly", "accessing"],
                            correct: "access",
                            translation: "あいにく、私たちはアーカイブへのアクセス権を持っていません。",
                            explanation: "have の目的語なので、名詞の access が正解です。「have access to」は頻出のコロケーション（決まり文句）です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の『have』と後ろの『to』に注目！",
                                rule: "📚 ルール: 『have access to 〜』で「〜を利用できる、アクセスできる」という重要表現です。access はここでは名詞です。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_4", options: ["inconvenience", "inconvenient", "inconvenienced", "inconveniently"], correct: "inconvenience", 
                explanation: "some や any などの後ろには「名詞」が置かれます。「ご不便」という意味の名詞 inconvenience が正解です（We are sorry for any inconvenience は鉄板の謝罪フレーズです）！", 
                hint: "💡 any の後ろに入る「名詞」のカタチを選びましょう。", 
                evidence_highlight: "any",
                distractors: {
                    "inconvenient": {
                        customMessage: "🚨 惜しい！ inconvenient は「不便な」という「形容詞」です。any の後ろには「名詞」を置く必要があります。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_002_4",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "We apologize for any ------- caused by the renovation work.",
                            options: ["inconvenience", "inconvenient", "inconveniently", "inconvenienced"],
                            correct: "inconvenience",
                            translation: "改装工事によりご不便をおかけすることをお詫び申し上げます。",
                            explanation: "for any の後ろには名詞が必要です。inconvenience（不便、迷惑）が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の『any』に注目！",
                                rule: "📚 ルール: 代名詞/形容詞 any（いかなる〜も）の後ろには、必ず「名詞」が続きます。"
                            }
                        }
                    }
                }
            }
        ]
    },
    {
        id: "toeic_500_p6_003", type: "toeic_part6",
        passage: "Hiring: Store Manager\n\nFresh Foods Market is looking for a reliable store manager for our new branch. The ideal [blank_1] must have at least three years of experience in retail management. \n\nDuties [blank_2] training staff, managing inventory, and handling customer complaints. We offer a competitive [blank_3] and good benefits. Please send your resume to jobs@freshfoods.com [blank_4] May 15.",
        blanks: [
            { 
                id: "blank_1", options: ["candidate", "customer", "product", "machine"], correct: "candidate", 
                explanation: "求人を出しているので、それに応募してくる「候補者（candidate）」が文脈上ぴったりです！", 
                hint: "💡 前の文章で求人を出しています。応募に来る「候補者」を示す単語はどれ？", 
                evidence_highlight: "looking for a reliable store manager",
                distractors: {
                    "customer": {
                        customMessage: "🚨 惜しい！ customer は「顧客」です。求人情報において、実務経験が求められている対象は「応募者・候補者」になります。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_003_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The successful ------- will be notified by email next week.",
                            options: ["candidate", "client", "custom", "merchandise"],
                            correct: "candidate",
                            translation: "採用候補者（合格者）には来週メールで通知されます。",
                            explanation: "採用選考の文脈において、採用される対象は candidate（候補者）となります！",
                            hint: {
                                focus: "👀 着眼点: 主語となる人、および採用通知の文脈に注目！",
                                rule: "📚 ルール: 求人・採用においては『candidate（候補者）』が最頻出の重要英単語です。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_2", options: ["include", "includes", "including", "included"], correct: "include", 
                explanation: "主語の Duties（職務：複数形）に続く動詞です。「〜を含みます」として現在形の include を選びましょう（主語が複数なので -s はつきません）！", 
                hint: "💡 主語の Duties (複数形) に続く現在形の動詞を選んでください。", 
                evidence_highlight: "Duties",
                distractors: {
                    "includes": {
                        customMessage: "🚨 惜しい！ 主語は Duties（職務）という「複数形」です。三単現の s がついた includes は主語が単数のときのみ使えます。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_003_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Your daily tasks ------- responding to emails and answering phone calls.",
                            options: ["include", "includes", "including", "included"],
                            correct: "include",
                            translation: "毎日の業務には、メールへの返信や電話対応が含まれます。",
                            explanation: "主語の tasks が複数形なので、現在形の動詞は s をつけない include が正解です！",
                            hint: {
                                focus: "👀 着眼点: 主語の『tasks（複数形）』に注目！",
                                rule: "📚 ルール: 主語が複数名詞（they）のとき、現在形の一般動詞には『-s』をつけません（原形と同じ形になります）。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_3", options: ["salary", "price", "fee", "cost"], correct: "salary", 
                explanation: "「competitive（他社に負けない水準の）」に続く名詞です。求人なので、労働の対価である「給料（salary）」を選びます！", 
                hint: "💡 仕事をした対価である「給料」を示す単語を選びましょう。", 
                evidence_highlight: "benefits.",
                distractors: {
                    "price": {
                        customMessage: "🚨 惜しい！ price は製品やサービスの「価格」です。求人での待遇（他社に負けない水準）を表すのは「給与（salary）」です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_003_3",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The company offers an attractive starting ------- and excellent healthcare options.",
                            options: ["salary", "price", "fee", "expense"],
                            correct: "salary",
                            translation: "その会社は魅力的な初任給と素晴らしい医療保険制度を提供しています。",
                            explanation: "求人において会社が提示する待遇は starting salary（初任給、開始給与）が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の『starting』および福利厚生の文脈に注目！",
                                rule: "📚 ルール: 労働に対する給与は『salary』です。『price』は品物の価格、『fee』は手数料を指します。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_4", options: ["by", "until", "in", "at"], correct: "by", 
                explanation: "「5月15日『までに』提出してください」という【期限】を示す前置詞 by が正解です。until は「〜までずっと（継続）」なので不適です！", 
                hint: "💡 特定の期限「〜までに」を示す前置詞はどれでしょう？", 
                evidence_highlight: "May 15.",
                distractors: {
                    "until": {
                        customMessage: "🚨 惜しい！ until は「〜までずっと（継続）」を表します。提出期限（〜までに動作を完了させる）には by を使います。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_003_4",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "You must complete the registration form ------- Friday.",
                            options: ["by", "until", "in", "at"],
                            correct: "by",
                            translation: "金曜日までに登録用紙を完成させなければなりません。",
                            explanation: "期限（〜までに完了する）を表す前置詞は by が正解です！",
                            hint: {
                                focus: "👀 着眼点: 動詞の『complete（完成させる）』に注目！継続する動作か、期限までに終わらせる動作か？",
                                rule: "📚 ルール: 『期限までに一度完了すればよい』場合は前置詞『by』、『その時間まで動作をずっと続ける』場合は接続詞/前置詞『until』を使います。"
                            }
                        }
                    }
                }
            }
        ]
    },
    {
        id: "toeic_500_p6_004", type: "toeic_part6",
        passage: "I recently purchased the SonicWave Wireless Headphones, and I am highly [blank_1] with the audio quality. The noise-canceling feature works surprisingly well, especially [blank_2] flights.\n\nHowever, the battery life is slightly [blank_3] than advertised. It only lasted about 10 hours instead of 15. Despite this minor flaw, I would still [blank_4] them to anyone looking for affordable headphones.",
        blanks: [
            { 
                id: "blank_1", options: ["satisfied", "satisfying", "satisfy", "satisfaction"], correct: "satisfied", 
                explanation: "「be satisfied with 〜（〜に満足している）」という超頻出の定型表現です！「満足させられた（＝満足している）」という受け身（-ed）の形になります。", 
                hint: "💡 be 〇〇 with で「〜に満足している」という受け身の熟語です。", 
                evidence_highlight: "am highly",
                distractors: {
                    "satisfying": {
                        customMessage: "🚨 惜しい！ satisfying は「（物事が）満足感を与える」という意味の形容詞です。人が主語で「満足している」という状態は satisfied を使います。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_004_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Many customers are ------- with the quick response from our service team.",
                            options: ["satisfied", "satisfying", "satisfy", "satisfaction"],
                            correct: "satisfied",
                            translation: "多くの顧客は、当社のサービスチームからの迅速な対応に満足しています。",
                            explanation: "「人が〜に満足している」という形容詞（過去分詞形）は satisfied が正解です。be satisfied with 〜 の形で覚えるのが鉄則です！",
                            hint: {
                                focus: "👀 着眼点: 主語の『Many customers（人）』および空所の後ろの『with』に注目！",
                                rule: "📚 ルール: 感情を表す形容詞（satisfied, excited, interestedなど）は、主語が「人」のときは『-ed』形（過去分詞）になります。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_2", options: ["during", "while", "from", "when"], correct: "during", 
                explanation: "後ろに flights（フライト）という「名詞」が来ているため、セットになる【前置詞】が必要です。接続詞（while）は置けないため、前置詞の during（〜の間）が正解です！", 
                hint: "💡 flights(フライト) という名詞の前に置く「〜の間」という意味の前置詞は？", 
                evidence_highlight: "flights.",
                distractors: {
                    "while": {
                        customMessage: "🚨 惜しい！ while は「〜する間」という「接続詞」です。後ろに flights という名詞のみが続くため、前置詞の during が適切です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_004_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Please keep your mobile phones silent ------- the presentation.",
                            options: ["during", "while", "since", "until"],
                            correct: "during",
                            translation: "プレゼンテーション中は携帯電話をマナーモードに設定してください。",
                            explanation: "the presentation は名詞句なので、前置詞の during が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろの『the presentation（名詞）』に注目！接続詞か前置詞か？",
                                rule: "📚 ルール: 『〜の間』を表す際、後ろが名詞（名詞句）なら前置詞『during』、後ろが節（S + V）なら接続詞『while』を使います。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_3", options: ["shorter", "short", "shortest", "shortly"], correct: "shorter", 
                explanation: "空所の後ろにある「than（〜よりも）」が最大のヒントです！2つのものを比べる時の【比較級（-er）】である shorter を選びましょう。", 
                hint: "💡 後ろの than (〜よりも) が最大のヒントです！比較級の形を選びましょう。", 
                evidence_highlight: "than advertised.",
                distractors: {
                    "short": {
                        customMessage: "🚨 惜しい！ 後ろに than（〜よりも）があるので、原形（short）ではなく「比較級」の形にする必要があります。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_004_3",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The transit time for the new shipping route is ------- than the old one.",
                            options: ["shorter", "short", "shortest", "shortly"],
                            correct: "shorter",
                            translation: "新しい配送ルートの輸送時間は、以前のルートよりも短いです。",
                            explanation: "後ろに than があるため、形容詞の比較級である shorter が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の直後にある『than（〜よりも）』に注目！",
                                rule: "📚 ルール: 文中に比較対象を表す『than』がある場合は、形容詞・副詞を【比較級（-er / more 〜）】にする必要があります。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_4", options: ["recommend", "refer", "suggest", "advice"], correct: "recommend", 
                explanation: "would に続く動詞の原形です。「I would recommend them to anyone（それを誰にでもお勧めします）」という決まり文句です！", 
                hint: "💡 製品を「周りの人に勧める（おすすめする）」という意味の動詞を選びましょう。", 
                evidence_highlight: "headphones.",
                distractors: {
                    "suggest": {
                        customMessage: "🚨 惜しい！ suggest は「提案する」という意味ですが、通常 recommend A to B（AをBに勧める）のような使い方はしません。「人に勧める」なら recommend が適切です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_004_4",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "I would highly ------- this restaurant to my friends.",
                            options: ["recommend", "suggest", "refer", "comment"],
                            correct: "recommend",
                            translation: "私はこのレストランを友人たちに強く勧めます。",
                            explanation: "「recommend A to B」で「AをBに勧める（推薦する）」という意味になります。よって recommend が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろの『this restaurant（物）』と『to my friends（人）』に注目！",
                                rule: "📚 ルール: 『〜を（人）に勧める』は『recommend A to B』の語順になります。"
                            }
                        }
                    }
                }
            }
        ]
    },
    {
        id: "toeic_500_p6_005", type: "toeic_part6",
        passage: "Green City Development Plan\n\nThe local government has [blank_1] a new initiative to expand public parks across the city. Construction will begin next month in the downtown area. [blank_2] officials, the project aims to improve air quality and provide more recreational spaces for residents.\n\nThe initial phase of the expansion [blank_3] an investment of $5 million. If successful, the city [blank_4] similar projects to suburban neighborhoods next year.",
        blanks: [
            { 
                id: "blank_1", options: ["announced", "announce", "announcing", "announcement"], correct: "announced", 
                explanation: "has に続いて「（今まで）〜した」という現在完了を作るため、カタチを変えた announced を使います！", 
                hint: "💡 has に続いて「現在完了形」を作るための動詞のカタチは？", 
                evidence_highlight: "has",
                distractors: {
                    "announce": {
                        customMessage: "🚨 惜しい！ 助動詞 have/has の後ろには、過去分詞（announced）を置いて現在完了形を作る必要があります。原形（announce）は置けません。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_005_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The mayor has ------- a plan to construct a new sports complex.",
                            options: ["announced", "announce", "announcing", "announcement"],
                            correct: "announced",
                            translation: "市長は、新しい総合スポーツ施設を建設する計画を発表しました。",
                            explanation: "has の後ろなので、過去分詞形である announced（現在完了形）が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の『has』に注目！",
                                rule: "📚 ルール: 『have/has + 過去分詞』で「（すでに）〜した」という現在完了形を作ります。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_2", options: ["According to", "Because of", "Instead of", "In addition to"], correct: "According to", 
                explanation: "空所の後ろに officials（当局者）という情報源があるため、「（人）によれば」という意味になる According to が正解です！", 
                hint: "💡 officials（当局者）という情報源を示す定番の「〜によれば」という熟語を選びましょう。", 
                evidence_highlight: "officials,",
                distractors: {
                    "Because of": {
                        customMessage: "🚨 惜しい！ Because of は「〜のせいで（原因）」です。文脈上「当局者によると」と情報源を示しているため、According to が適切です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_005_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "------- the weather report, it will rain tomorrow.",
                            options: ["According to", "Because of", "Instead of", "In spite of"],
                            correct: "According to",
                            translation: "天気予報によると、明日は雨が降るそうです。",
                            explanation: "the weather report（天気予報）という情報源を示すため、According to（〜によると）が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろの『the weather report（天気予報）』という情報源に注目！",
                                rule: "📚 ルール: 『According to + 情報源（人・文献など）』で「〜によれば」という意味を表します。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_3", options: ["requires", "requiring", "require", "required"], correct: "requires", 
                explanation: "主語の The initial phase（初期段階：単数形）に対して、一番自然な現在形の動詞 requires（-sがつく形）を選びましょう！", 
                hint: "💡 The initial phase (単数形) に対応する、現在形の動詞（三単現のS）を選びます。", 
                evidence_highlight: "The initial phase",
                distractors: {
                    "require": {
                        customMessage: "🚨 惜しい！ 主語は The initial phase という「単数形」の名詞です。現在形の動詞には三単現の s をつけた requires を選ばなければなりません。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_005_3",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "This project ------- a significant amount of coordination.",
                            options: ["requires", "require", "requiring", "to require"],
                            correct: "requires",
                            translation: "このプロジェクトは、多大な調整力を必要とします。",
                            explanation: "主語 This project が単数（三人称単数）なので、現在形の動詞には s をつけた requires が正解になります！",
                            hint: {
                                focus: "👀 着眼点: 主語の『This project（単数）』に注目！",
                                rule: "📚 ルール: 主語が三人称単数（he, she, it, 単数名詞）で、文が現在形のとき、動詞の語尾に『-s/ -es』をつけます。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_4", options: ["will expand", "expands", "expanded", "expanding"], correct: "will expand", 
                explanation: "文末にある next year（来年）の部分が未来のことを表しているため、助動詞 will を用いた未来形 will expand が正解です！", 
                hint: "💡 後ろにある next year（来年）に注目して、未来の時制を選びましょう。", 
                evidence_highlight: "next year.",
                distractors: {
                    "expanded": {
                        customMessage: "🚨 惜しい！ expanded は「過去形」です。文末に next year（来年）と未来のことが述べられているため、未来形（will expand）が適切です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_005_4",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The company ------- its business to Europe next year.",
                            options: ["will expand", "expands", "expanded", "expanding"],
                            correct: "will expand",
                            translation: "その会社は来年、ヨーロッパへと事業を拡大する予定です。",
                            explanation: "文末の next year（来年）から未来の話であることがわかるため、助動詞 will を用いた will expand が正解です！",
                            hint: {
                                focus: "👀 着眼点: 文末の『next year（来年）』に注目！時制はどうなる？",
                                rule: "📚 ルール: 未来の出来事（tomorrow, next week, next yearなど）を表すときは、助動詞 will を使って『will + 動詞の原形』の形にします。"
                            }
                        }
                    }
                }
            }
        ]
    },
    {
        id: "toeic_500_p6_006", type: "toeic_part6",
        passage: "To: Elena Rostova\nFrom: Customer Service\nSubject: Your Order Delivery\n\nDear Ms. Rostova,\n\nWe are writing to apologize for the delay in the [blank_1] of your recent order (Order #9872). Unfortunately, severe weather conditions have disrupted our transport networks in your region.\n\nYour package is now expected to arrive [blank_2] Thursday, April 12. To compensate for the delay, we have [blank_3] a $20 gift voucher to your account. You can use it [blank_4] your next purchase. Thank you for your patience.\n\nBest regards,\nCustomer Service Team",
        blanks: [
            { 
                id: "blank_1", options: ["delivery", "deliver", "delivered", "delivering"], correct: "delivery", 
                explanation: "前に the（冠詞）、後ろに of（前置詞）があるため、ここには必ず「名詞」としての単語 delivery（配達）が入ります！", 
                hint: "💡 前に the (冠詞) があるため、後ろには「名詞」としての単語が入ります。", 
                evidence_highlight: "the",
                distractors: {
                    "deliver": {
                        customMessage: "🚨 惜しい！ deliver は「配達する」という「動詞」です。冠詞 the と前置詞 of の間には「名詞」を置く必要があります。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_006_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Please confirm the ------- date of your shipment.",
                            options: ["delivery", "deliver", "delivered", "delivering"],
                            correct: "delivery",
                            translation: "発送物の配達日をご確認ください。",
                            explanation: "confirm the の後ろに名詞が必要で、かつ date（日付）を修飾して「配達日（delivery date）」という複合名詞を作る名詞の delivery が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の『confirm the』および後ろの『date』に注目！",
                                rule: "📚 ルール: 『the + 名詞』の語順になります。delivery は「配達」という名詞です。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_2", options: ["on", "at", "in", "with"], correct: "on", 
                explanation: "「Thursday（木曜日）」のような特定の曜日や日付を示す場合、前置詞は必ず on を使います！", 
                hint: "💡 Thursday (木曜日) のような特定の曜日を示す前置詞を選びましょう。", 
                evidence_highlight: "Thursday,",
                distractors: {
                    "at": {
                        customMessage: "🚨 惜しい！ at は具体的な時刻（at 5 PM など）に用いる前置詞です。特定の曜日（Thursday）の前には on を使います。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_006_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The package is scheduled to arrive ------- Friday morning.",
                            options: ["on", "at", "in", "with"],
                            correct: "on",
                            translation: "荷物は金曜日の朝に到着する予定です。",
                            explanation: "Friday morning という特定の「曜日」を含む表現なので、前置詞は on が正解になります！",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろの『Friday morning（金曜の朝）』に注目！",
                                rule: "📚 ルール: 曜日（Fridayなど）や、曜日を表す言葉がついた朝・昼・晩には前置詞『on』を使います。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_3", options: ["added", "adds", "adding", "add"], correct: "added", 
                explanation: "手前の have とペアになって「（すでに）〜した」という現在完了を作るため、-ed の形にした added を使います！", 
                hint: "💡 手前の have とセットになって「現在完了形」を作る動詞のカタチは？", 
                evidence_highlight: "have",
                distractors: {
                    "add": {
                        customMessage: "🚨 惜しい！ have に続いて現在完了形を作るには、過去分詞形である added を置く必要があります。原形（add）は置けません。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_006_3",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The department has ------- a new member to the team.",
                            options: ["added", "add", "adds", "adding"],
                            correct: "added",
                            translation: "その部署はチームに新しいメンバーを加えました。",
                            explanation: "has の後ろに続く現在完了形を作るため、過去分詞の added が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の直前の『has』に注目！",
                                rule: "📚 ルール: 『have/has + 過去分詞』で現在完了形を作ります。add の過去分詞は added です。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_4", options: ["toward", "behind", "into", "within"], correct: "toward", 
                explanation: "You can use it（それを[クーポンを]使えます）に続き、「次回の購入『に向けて（その費用に充てるために）』」という意味になる toward がピッタリです！", 
                hint: "💡 代金などの支払いに「〜に向けて（充てる）」という意味を持つ前置詞です。", 
                evidence_highlight: "your next purchase.",
                distractors: {
                    "into": {
                        customMessage: "🚨 惜しい！ into は「〜の中に（中への変化）」を表す前置詞です。購入代金などの支払いに充てる場合は toward（〜に向けて）が適切です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_006_4",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "You can apply this coupon ------- the cost of your ticket.",
                            options: ["toward", "into", "through", "under"],
                            correct: "toward",
                            translation: "このクーポンをチケットの代金に充てることができます。",
                            explanation: "金額や費用に対して「〜に充てる、〜に向けて使う」という意味の前置詞は toward が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろの『the cost of your ticket（チケットの代金）』に注目！",
                                rule: "📚 ルール: 前置詞 toward には「（お金などが）〜の費用に充てられて」という意味があります。"
                            }
                        }
                    }
                }
            }
        ]
    },
    {
        id: "toeic_500_p6_007", type: "toeic_part6",
        passage: "Temporary Gym Closure\n\nPlease note that Fitness Plus will be [blank_1] temporarily from September 1 to September 5. This closure is necessary to [blank_2] our air conditioning system before the summer heat wave.\n\nMembers will not be charged for these five days. Your monthly membership fee will be [blank_3] reduced next month. You may visit our downtown branch [blank_4] you wish to exercise during this period.",
        blanks: [
            { 
                id: "blank_1", options: ["closed", "closes", "close", "closure"], correct: "closed", 
                explanation: "will be に続いて「（施設などが）閉鎖される」という受け身を作ります！closed を選びましょう。", 
                hint: "💡 be の後に続いて「〜される（閉鎖される）」という受け身（受動態）の形を作ります。", 
                evidence_highlight: "will be",
                distractors: {
                    "close": {
                        customMessage: "🚨 惜しい！ will be の直後に動詞の原形（close）は置けません！「閉鎖される」という受け身の形が必要です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_007_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The store will be ------- for the holiday next week.",
                            options: ["closed", "close", "closes", "closing"],
                            correct: "closed",
                            translation: "来週、その店は祝日のため休業します。",
                            explanation: "will be の後ろで「（店が）閉められる、休業になる」という受動態（受け身）を作るため、過去分詞（形容詞的用法）の closed が正解になります！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の『will be』に注目！",
                                rule: "📚 ルール: 主語（The store）が閉められるという受け身の形を作るには『be + 過去分詞（closed）』が必要です。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_2", options: ["upgrade", "reject", "promote", "destroy"], correct: "upgrade", 
                explanation: "空調システム（air conditioning system）を前向きな理由で工事するため、「アップグレードする（改良する）」という意味の upgrade が正解です！", 
                hint: "💡 空調システムをどうするために一時閉鎖するのでしょうか？前向きな単語を選びます。", 
                evidence_highlight: "our air conditioning system",
                distractors: {
                    "reject": {
                        customMessage: "🚨 惜しい！ reject は「拒絶する、却下する」です。エアコン設備に対して行う工事の内容としてふさわしくありません。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_007_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "We plan to ------- our computer networks to improve safety.",
                            options: ["upgrade", "reject", "destroy", "postpone"],
                            correct: "upgrade",
                            translation: "私たちは安全性を高めるために、コンピューターネットワークをアップグレードする予定です。",
                            explanation: "ネットワークの「性能を向上させる（アップグレードする）」という意味の upgrade が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろの『our computer networks』および目的『to improve safety』に注目！",
                                rule: "📚 ルール: システムやネットワークの性能を良くすることは『upgrade』と言います。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_3", options: ["automatically", "automatic", "automate", "automating"], correct: "automatically", 
                explanation: "reduced（減額される）という動作を飾って「どのように減額されるか」を説明するため、副詞である automatically（自動的に）を選びます！", 
                hint: "💡 動詞の reduced (減額される) を修飾するための、副詞（-ly）の形を選びましょう。", 
                evidence_highlight: "reduced",
                distractors: {
                    "automatic": {
                        customMessage: "🚨 惜しい！ automatic は「自動の」という「形容詞」です。動詞（reduced）を修飾するには「副詞」が必要です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_007_3",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The system will ------- back up your files every day.",
                            options: ["automatically", "automatic", "automate", "automation"],
                            correct: "automatically",
                            translation: "システムは毎日、ファイルを自動的にバックアップします。",
                            explanation: "動詞 back up を修飾して「自動的に」とするため、副詞の automatically が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろにある動詞『back up』に注目！",
                                rule: "📚 ルール: 一般動詞やその動作を修飾するのは「副詞（通常 -ly で終わる）」の役割です。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_4", options: ["if", "so", "but", "unless"], correct: "if", 
                explanation: "後ろの文章（運動をしたいと望む）に繋げて、「『もし』〇〇したいのならば」という条件の形を作る接続詞 if が正解です！", 
                hint: "💡 「もし〜したいのならば」という条件を示す接続詞を選びましょう。", 
                evidence_highlight: "you wish to",
                distractors: {
                    "unless": {
                        customMessage: "🚨 惜しい！ unless は「〜しない限り（もし〜でなければ）」という否定的な条件を表します。文脈上「もし運動したければ」という肯定条件なので if が正解です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_007_4",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Please let us know ------- you need any further assistance.",
                            options: ["if", "unless", "but", "although"],
                            correct: "if",
                            translation: "もしこれ以上の支援が必要でしたら、お知らせください。",
                            explanation: "「もし〜なら」という条件を表す接続詞 if が正解です！",
                            hint: {
                                focus: "👀 着眼点: 肯定文である『you need...』に接続することに注目！",
                                rule: "📚 ルール: 条件を表す接続詞で、「もし〜ならば（肯定）」には『if』、「〜でない限り（もし〜でなければ・否定）」には『unless』を使います。"
                            }
                        }
                    }
                }
            }
        ]
    },
    {
        id: "toeic_500_p6_008", type: "toeic_part6",
        passage: "Career Opportunity at Horizon Tech\n\nHorizon Tech is seeking an innovative graphic designer to join our creative team. The successful applicant will be [blank_1] for designing promotional materials for our new software products.\n\nCandidates should possess a degree in graphic design and at [blank_2] two years of professional experience. High proficiency in industry-standard design software is [blank_3]. Interested candidates must submit a portfolio [blank_4] with their application form.\n\nHorizon Tech is an equal opportunity employer.",
        blanks: [
            { 
                id: "blank_1", options: ["responsible", "responsibly", "responsibility", "response"], correct: "responsible", 
                explanation: "「be responsible for 〜（〜を担当する、〜に責任を持つ）」というTOEIC鉄板の決まり文句です！", 
                hint: "💡 be 〇〇 for で「〜を担当する、〜に責任を持つ」という熟語になります。", 
                evidence_highlight: "will be",
                distractors: {
                    "responsibility": {
                        customMessage: "🚨 惜しい！ responsibility は「責任」という「名詞」です。be動詞の後ろで「担当している（形容詞）」とするには responsible が正解です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_008_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "You will be ------- for managing the new team next week.",
                            options: ["responsible", "responsibility", "responsibly", "responsive"],
                            correct: "responsible",
                            translation: "あなたは来週から、新しいチームを管理する責任を負うことになります。",
                            explanation: "「be responsible for」で「〜に対して責任がある、〜を担当する」という頻出表現なので、形容詞の responsible が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の『be』と後ろの『for』に注目！",
                                rule: "📚 ルール: 『be responsible for + 名詞/動名詞』で「〜に責任がある/〜を担当している」という意味になります。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_2", options: ["least", "last", "most", "first"], correct: "least", 
                explanation: "「at least（少なくとも）」という、日常的にもよく使われるセットの表現です！", 
                hint: "💡 at 〇〇 で「少なくとも（最少でも）」という意味の熟語を作ります。", 
                evidence_highlight: "at",
                distractors: {
                    "most": {
                        customMessage: "🚨 惜しい！ at most は「多くとも（せいぜい）」という意味になります。求人で「少なくとも2年の経験が必要」という文脈には at least が適切です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_008_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The applicant must have at ------- three years of experience.",
                            options: ["least", "most", "last", "first"],
                            correct: "least",
                            translation: "応募者は少なくとも3年の実務経験を持っていなければなりません。",
                            explanation: "「少なくとも（最少でも）」を表す at least が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の『at』および経験年数の文脈に注目！",
                                rule: "📚 ルール: 数量や基準に対して『少なくとも』と下限を示す場合は『at least』を使います（at most は『多くとも/せいぜい』と上限を示します）。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_3", options: ["required", "requiring", "require", "requirement"], correct: "required", 
                explanation: "be動詞（is）に続いて「要求される（必須である）」という受け身（-ed）を作れる、required が正解です！", 
                hint: "💡 is (be動詞) の後に続いて「〜される（要求される）」という受動態を作ります。", 
                evidence_highlight: "is",
                distractors: {
                    "require": {
                        customMessage: "🚨 惜しい！ is の後ろに動詞の原形は置けません！「〜が要求されている（受け身）」にするため、required にする必要があります。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_008_3",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Prior experience in sales is ------- for this manager position.",
                            options: ["required", "require", "requiring", "requirement"],
                            correct: "required",
                            translation: "このマネージャー職には、営業の経験が必須とされています（要求されます）。",
                            explanation: "「経験が要求される」という受け身を表すため、過去分詞（形容詞的役割）の required が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の『is』に注目！",
                                rule: "📚 ルール: 『be + 過去分詞（required）』で「〜が要求される（必須である）」という受け身の文を作ります。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_4", options: ["along", "among", "almost", "apart"], correct: "along", 
                explanation: "履歴書に「添えて・一緒に」ポートフォリオを出すため、セットで使われる「along with 〜」を作れる along が正解です！", 
                hint: "💡 〇〇 with で「〜に添えて、〜と一緒に」という熟語を作ります。", 
                evidence_highlight: "with",
                distractors: {
                    "among": {
                        customMessage: "🚨 惜しい！ among は「〜の間に（3つ以上の中で）」という前置詞です。with とセットになって「〜と一緒に」という表現を作るのは along です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_008_4",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Please submit your resume ------- with your cover letter.",
                            options: ["along", "among", "apart", "across"],
                            correct: "along",
                            translation: "カバーレター（添え状）と一緒に履歴書をご提出ください。",
                            explanation: "「along with 〜」で「〜と一緒に、〜に添えて」という熟語になるため、along が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろの『with』に注目！",
                                rule: "📚 ルール: 『along with 〜』は「〜に加えて、〜と一緒に」というTOEIC重要フレーズです。"
                            }
                        }
                    }
                }
            }
        ]
    },
    {
        id: "toeic_500_p6_009", type: "toeic_part6",
        passage: "Customer Review: Lumina Desk Lamp\n\nI bought the Lumina Desk Lamp for my home office, and it has exceeded my expectations. The modern design looks [blank_1] on my workspace, and the adjustable brightness levels are very convenient.\n\nOne thing to note is that the lamp is quite [blank_2], so it might not be suitable for very small desks. [blank_3], its sturdy build quality ensures it won't easily tip over. I consider it a great investment for [blank_4] looking for reliable lighting.",
        blanks: [
            { 
                id: "blank_1", options: ["fantastic", "fantastically", "fantasy", "fantasize"], correct: "fantastic", 
                explanation: "「look 〇〇（〇〇に見える）」という状態を表すため、後ろには「素晴らしい」という意味の【形容詞】fantastic が入ります！", 
                hint: "💡 look (〜に見える) の後に続く、形容詞 of のカタチをした単語を選びましょう。", 
                evidence_highlight: "looks",
                distractors: {
                    "fantastically": {
                        customMessage: "🚨 惜しい！ look（〜に見える/不完全自動詞）の後ろには、補語として「形容詞」を置く必要があります。副詞（-ly）は置けません。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_009_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The renovated office space looks ------- and modern.",
                            options: ["fantastic", "fantastically", "fantasy", "fantasized"],
                            correct: "fantastic",
                            translation: "改装されたオフィススペースは素晴らしく、モダンに見えます。",
                            explanation: "look（〜に見える）という第2文型動詞の後ろには補語として形容詞を置きます。よって fantastic が正解です！",
                            hint: {
                                focus: "👀 着眼点: 動詞の『looks』に注目！補語として形容詞が必要ですか？",
                                rule: "📚 ルール: 第2文型をとる動詞（look, seem, smell, tasteなど）の後ろには、副詞ではなく「形容詞」が続きます。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_2", options: ["large", "light", "cheap", "soft"], correct: "large", 
                explanation: "後ろに「非常に小さい机には向かない」と書かれています。つまりランプが「大きい（large）」からですね！", 
                hint: "💡 後ろに「非常に小さい机には向かない」とあります。つまりランプはどんな状態？", 
                evidence_highlight: "not be suitable for very small desks.",
                distractors: {
                    "light": {
                        customMessage: "🚨 惜しい！ light は「軽い」または「明るい」です。後ろの「非常に小さい机には適さない」というサイズ制限の理由としては large が最も自然です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_009_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Because the machine is quite -------, it requires two people to move it.",
                            options: ["large", "cheap", "light", "soft"],
                            correct: "large",
                            translation: "機械がかなり大きいため、移動させるには2人必要です。",
                            explanation: "「移動させるのに2人必要」という文脈に合うのは「大きい」または「重い」です。選択肢の中でふさわしいのは large（大きい）が正解です！",
                            hint: {
                                focus: "👀 着眼点: 後半の『it requires two people to move it』という結果に注目！",
                                rule: "📚 ルール: 文脈に沿った適切な形容詞を選ぶ語彙問題です。理由（because〜）と結果の関係から推測します。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_3", options: ["However", "Therefore", "Moreover", "Otherwise"], correct: "However", 
                explanation: "前の文の「場所を取る（欠点）」に対して、「【しかし】頑丈である（長所）」と逆の展開に繋ぐため、However を選びます！", 
                hint: "💡 「（欠点がある）。〇〇、（長所がある）」という逆の展開に繋げる接続詞は？", 
                evidence_highlight: "its sturdy build quality",
                distractors: {
                    "Therefore": {
                        customMessage: "🚨 惜しい！ Therefore は「したがって（順接）」です。前文の「大きい（欠点）」と後文の「頑丈で倒れにくい（長所）」は対立する話なので、逆接の However が必要です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_009_3",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The battery life is short; -------, the camera takes excellent photos.",
                            options: ["However", "Therefore", "Moreover", "Otherwise"],
                            correct: "However",
                            translation: "バッテリー寿命は短いですが、このカメラは素晴らしい写真を撮影できます。",
                            explanation: "「バッテリーが短い（マイナス）」と「良い写真が撮れる（プラス）」という対立する内容を繋ぐため、逆接の However（しかしながら）が正解です！",
                            hint: {
                                focus: "👀 着眼点: 前半のマイナス意見と、後半のプラス意見の対立に注目！",
                                rule: "📚 ルール: 『(短所)。しかしながら (長所)』と話を逆転させるディスコースマーカーは『However』です。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_4", options: ["anyone", "nobody", "themselves", "whose"], correct: "anyone", 
                explanation: "looking for 〜（〜を探している）という表現に繋げ、「〜を探している【誰もが／すべての人】にとって」という意味を作れる anyone が正解です！", 
                hint: "💡 「〜を探している【誰もが／すべての人】にとって」という意味を作りたいです。", 
                evidence_highlight: "looking for",
                distractors: {
                    "nobody": {
                        customMessage: "🚨 惜しい！ nobody は「誰も〜ない」という否定表現です。文脈上「照明を探している【誰にでも】おすすめできる」という肯定文なので anyone が適切です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_009_4",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "This tool is useful for ------- seeking to improve their coding skills.",
                            options: ["anyone", "nobody", "whose", "themselves"],
                            correct: "anyone",
                            translation: "このツールは、コーディングスキルの向上を目指すすべての人に役立ちます。",
                            explanation: "「〜を求めている【誰にとっても/どんな人にとっても】」という肯定の代名詞 anyone が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろの『seeking to...（〜しようとしている）』という修飾に注目！",
                                rule: "📚 ルール: 『anyone + 形容詞句（-ingなど）』で「〜する人なら誰でも」という意味を表す定番パターンです。"
                            }
                        }
                    }
                }
            }
        ]
    },
    {
        id: "toeic_500_p6_010", type: "toeic_part6",
        passage: "Local Business Wins Environmental Award\n\nRiverside Manufacturing was recently honored with the State Environmental Excellence Award. The company was recognized for [blank_1] its carbon emissions by 40% over the last five years.\n\nThe CEO, Maria Gonzalez, stated that sustainability has always been a top [blank_2] for the board of directors. To achieve this milestone, the company installed solar panels on its warehouse roof and transitioned to [blank_3] packaging materials. Riverside Manufacturing hopes to inspire other regional businesses to adopt similar eco-friendly [blank_4].",
        blanks: [
            { 
                id: "blank_1", options: ["reducing", "reduced", "reduce", "reduction"], correct: "reducing", 
                explanation: "前置詞（for）の後ろで「〜したこと」という動作を入れるため、動詞を名詞に変えた【動名詞（-ing形）】の reducing になります！", 
                hint: "💡 for (前置詞) の後ろに続く動詞のカタチはどうなるでしょうか？", 
                evidence_highlight: "for",
                distractors: {
                    "reduce": {
                        customMessage: "🚨 惜しい！ for などの前置詞の直後に動詞の原形は置けません。動作を表す名詞にするため、動名詞（reducing）にする必要があります。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_010_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Thank you for ------- our annual meeting today.",
                            options: ["attending", "attend", "attended", "attention"],
                            correct: "attending",
                            translation: "本日は年次総会にご出席いただき、ありがとうございました。",
                            explanation: "for（前置詞）の直後に置くのは動名詞なので、attending が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の直前の前置詞『for』に注目！",
                                rule: "📚 ルール: 前置詞（in, of, for, aboutなど）の後ろに動詞を置く場合、必ず『動名詞（-ing形）』になります。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_2", options: ["priority", "prioritize", "prior", "priorities"], correct: "priority", 
                explanation: "a top に続いて「最優先事項」という意味の塊を作るため、数えられる【名詞（単数形）】の priority を選びましょう。", 
                hint: "💡 a top に続いて「最優先事項」という意味になるよう、名詞の単数形を選びます。", 
                evidence_highlight: "a top",
                distractors: {
                    "prioritize": {
                        customMessage: "🚨 惜しい！ prioritize は「優先順位をつける」という「動詞」です。a top（冠詞＋形容詞）の後ろには「名詞」が必要です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_010_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Safety must be our top ------- during the construction.",
                            options: ["priority", "prioritize", "prior", "prioritized"],
                            correct: "priority",
                            translation: "建設期間中、安全が私たちの最優先事項でなければなりません。",
                            explanation: "our top（所有格＋形容詞）の後ろなので名詞の priority（最優先事項）が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の『top（形容詞）』に注目！",
                                rule: "📚 ルール: 形容詞（top）の後ろには名詞が続きます。priority は名詞、prioritize は動詞、prior は形容詞です。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_3", options: ["recyclable", "recycle", "recycles", "recycling"], correct: "recyclable", 
                explanation: "後ろにある materials（素材）を飾って「リサイクル可能な（素材）」という意味を作るため、【形容詞】の recyclable が正解です！", 
                hint: "💡 materials (素材) を説明する「リサイクル可能な」という形容詞を選びましょう。", 
                evidence_highlight: "packaging materials.",
                distractors: {
                    "recycle": {
                        customMessage: "🚨 惜しい！ recycle は「リサイクルする」という「動詞」です。materials（名詞）を修飾するには「形容詞」にする必要があります。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_010_3",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The cafe transitioned to using ------- cups.",
                            options: ["recyclable", "recycle", "recycles", "recyclably"],
                            correct: "recyclable",
                            translation: "そのカフェは、リサイクル可能なカップの使用に移行しました。",
                            explanation: "名詞 cups を修飾するのに適した形容詞 recyclable（リサイクル可能な）が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろの『cups（名詞）』に注目！",
                                rule: "📚 ルール: 名詞を修飾するのは「形容詞」です。recyclable（リサイクル可能な）は -able で終わる形容詞です。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_4", options: ["practices", "practice", "practical", "practiced"], correct: "practices", 
                explanation: "similar（同様の）の後ろに続く【名詞】が必要です。環境に配慮した「取り組み」という意味を持つ名詞 practices（複数形）を選びましょう！", 
                hint: "💡 environment-friendly な「取り組み（複数形）」を示す名詞はどれでしょうか？", 
                evidence_highlight: "similar eco-friendly",
                distractors: {
                    "practical": {
                        customMessage: "🚨 惜しい！ practical は「実用的な」という「形容詞」です。similar eco-friendly（形容詞）に続く「名詞」が必要です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_010_4",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Many organizations are adopting green business -------.",
                            options: ["practices", "practice", "practical", "practically"],
                            correct: "practices",
                            translation: "多くの組織が環境に配慮したビジネス慣行（取り組み）を採用しています。",
                            explanation: "green business に続く名詞で、「慣行、慣習、取り組み」を表す practices が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の『green business（形容詞的名詞）』に注目！",
                                rule: "📚 ルール: business の後ろに名詞を置いて「ビジネスの取り組み（business practices）」という複合名詞を作ります。"
                            }
                        }
                    }
                }
            }
        ]
    },
    {
        id: "toeic_500_p6_011", type: "toeic_part6",
        passage: "To: All Registered Attendees\nFrom: Event Organizers\nSubject: Conference Schedule Update\n\nDear Attendees,\n\nWe regret to inform you of a slight change to tomorrow’s itinerary. Dr. Alan Reeves, the keynote speaker, has been [blank_1] delayed due to unexpected flight cancellations. \n\nConsequently, the opening ceremony will be [blank_2] postponed until 10:00 AM. Breakfast will still be served at 8:00 AM in the main lobby, allowing [blank_3] time for networking before the event officially begins. We appreciate your [blank_4] in adapting to this change.",
        blanks: [
            { 
                id: "blank_1", options: ["unavoidably", "unavoidable", "unavoidability", "avoid"], correct: "unavoidably", 
                explanation: "delayed（遅れている）という動作状態がどんな様子かを説明（修飾）するため、【副詞（-ly）】である unavoidably（避けられない事情で）を選びます！", 
                hint: "💡 delayed (遅れている) という動詞（過去分詞）を修飾するための副詞（-ly）の形を選びましょう。", 
                evidence_highlight: "delayed",
                distractors: {
                    "unavoidable": {
                        customMessage: "🚨 惜しい！ unavoidable は「避けられない」という「形容詞」です。後ろの delayed（過去分詞/形容詞的機能）を修飾するのは「副詞」の役割です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_011_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Due to bad weather, the concert was ------- cancelled.",
                            options: ["unavoidably", "unavoidable", "unavoidability", "avoided"],
                            correct: "unavoidably",
                            translation: "悪天候のため、コンサートは避けられず中止になりました。",
                            explanation: "過去分詞 cancelled を修飾する副詞 unavoidably（避けられない事情で）が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろの『cancelled（過去分詞）』に注目！修飾する品詞は？",
                                rule: "📚 ルール: 過去分詞（形容詞の働き）や動詞を修飾するのは「副詞（-ly形）」です。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_2", options: ["accordingly", "eagerly", "reluctantly", "namely"], correct: "accordingly", 
                explanation: "フライトが遅れたことを受けて「それに伴って（結果として）」という意味を作る accordingly が文脈にピッタリ当てはまります！", 
                hint: "💡 フライトが遅れたことを受けて「それに伴って・結果として」という意味の副詞は？", 
                evidence_highlight: "Consequently,",
                distractors: {
                    "eagerly": {
                        customMessage: "🚨 惜しい！ eagerly は「熱望して、熱心に」です。式典の延期という望ましくない事態に対して「熱心に延期された」とするのは不自然です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_011_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The rules have changed, and we must adjust our plans -------.",
                            options: ["accordingly", "eagerly", "reluctantly", "namely"],
                            correct: "accordingly",
                            translation: "規則が変更されたため、私たちはそれに応じて計画を調整しなければなりません。",
                            explanation: "前の状況の変化に合わせて「それに応じて（適切に）」という意味を表す accordingly が正解です！",
                            hint: {
                                focus: "👀 着眼点: 前半の『The rules have changed』という状況変化に注目！",
                                rule: "📚 ルール: 前述の状況に対応して「それに応じて/したがって」と行動する文脈では、副詞『accordingly』が非常によく使われます。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_3", options: ["ample", "blank", "strict", "rare"], correct: "ample", 
                explanation: "time（時間）とセットで使われ、「十分な時間（余裕のある時間）」という意味を作る形容詞 ample が正解です（TOEIC頻出表現です）！", 
                hint: "💡 time（時間）とあわせて「十分な時間」という意味を作る形容詞を選びましょう。", 
                evidence_highlight: "allowing",
                distractors: {
                    "strict": {
                        customMessage: "🚨 惜しい！ strict は「厳しい」です。ネットワーキング（交流）のために「厳しい時間を与える」とするのは文脈に合いません。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_011_3",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The new layout offers ------- space for storage.",
                            options: ["ample", "blank", "strict", "rare"],
                            correct: "ample",
                            translation: "新しいレイアウトは、十分な収納スペースを提供します。",
                            explanation: "space（空間）とセットになり、「広い、十分な」という意味を表すのに最もふさわしい形容詞は ample が正解です！",
                            hint: {
                                focus: "👀 着眼点: 後ろの『space（空間）』と収納という目的語に注目！",
                                rule: "📚 ルール: 十分な時間や空間を表す形容詞として『ample』はTOEIC最頻出の1つです（ample time / ample space）。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_4", options: ["flexibility", "flexible", "flexibly", "flex"], correct: "flexibility", 
                explanation: "my や your（あなたの）といった言葉の後ろには必ず「名詞」が続きます！「柔軟性」という意味の名詞 flexibility を選びましょう。", 
                hint: "💡 your (あなたの) の後ろに入るので、「柔軟性」という名詞を選びましょう。", 
                evidence_highlight: "your",
                distractors: {
                    "flexible": {
                        customMessage: "🚨 惜しい！ flexible は「柔軟な」という「形容詞」です。your（所有格）の後ろには「名詞」が必要です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_011_4",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "We appreciate your ------- during this busy transition period.",
                            options: ["flexibility", "flexible", "flexibly", "flex"],
                            correct: "flexibility",
                            translation: "この忙しい移行期における皆様の柔軟な対応（柔軟性）に感謝いたします。",
                            explanation: "your（所有格）の後ろなので、名詞の flexibility（柔軟性）が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の『your（あなたの：所有格）』に注目！",
                                rule: "📚 ルール: 所有格の後ろに直接続く単語は必ず「名詞」になります。"
                            }
                        }
                    }
                }
            }
        ]
    },
    {
        id: "toeic_500_p6_012", type: "toeic_part6",
        passage: "Policy Update: Remote Work Arrangements\n\nEffective October 1st, the human resources department is implementing a revised remote work policy. Employees wishing to telecommute must now submit a formal request [blank_1] their direct supervisor.\n\nApprovals will be granted [blank_2] on the nature of the employee's role and their recent performance evaluations. Those who [blank_3] approval must ensure they have a secure internet connection at home. Please refer to the employee handbook for a [blank_4] list of technical requirements.",
        blanks: [
            { 
                id: "blank_1", options: ["to", "from", "at", "by"], correct: "to", 
                explanation: "「submit A to B」で「AをB【に】提出する」という表現になります。矢印の方向を示す to が正解です！", 
                hint: "💡 上司「に」書類を提出する、という矢印の方向を示す前置詞はどれでしょう？", 
                evidence_highlight: "submit",
                distractors: {
                    "by": {
                        customMessage: "🚨 惜しい！ submit A by... とすると「〜までに出す（期限）」になりますが、後ろにあるのは their direct supervisor（上司：人）です。提出先を示す前置詞 to が適切です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_012_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "All expense reports must be submitted ------- the finance office.",
                            options: ["to", "from", "at", "by"],
                            correct: "to",
                            translation: "すべての経費報告書は経理部に提出しなければなりません。",
                            explanation: "「submit A to B（AをBに提出する）」という提出先を表す前置詞 to が正解です！",
                            hint: {
                                focus: "👀 着眼点: 動詞『submitted』と、空所の後ろの『the finance office（提出先）』に注目！",
                                rule: "📚 ルール: 『submit A to B』で「AをBに提出する」という定番構文です（Bは提出先の人・組織）。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_2", options: ["depending", "depend", "depended", "dependent"], correct: "depending", 
                explanation: "「depending on 〜（〜に応じて、〜次第で）」という、これだけで1つの「前置詞」のように働く頻出の決まり文句です！", 
                hint: "💡 〇〇 on で「〜に応じて、〜次第で」という熟語を作ります。", 
                evidence_highlight: "on",
                distractors: {
                    "depend": {
                        customMessage: "🚨 惜しい！ depend は「依存する」という「動詞」です。文中で「〜に応じて」と前置詞的に使うには depending on が正解です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_012_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Bonus amounts will vary ------- on individual performance.",
                            options: ["depending", "depend", "dependent", "depended"],
                            correct: "depending",
                            translation: "ボーナスの額は個人の業績に応じて変動します。",
                            explanation: "「depending on 〜」で「〜に応じて、〜次第で」という慣用句（前置詞句）を完成させるため、depending が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろにある『on』に注目！",
                                rule: "📚 ルール: 『depending on 〜』は「〜によって/〜に応じて」という意味を表す頻出フレーズです。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_3", options: ["secure", "prevent", "reject", "decline"], correct: "secure", 
                explanation: "approval（承認）を「獲得する（確保する）」という意味を作れる動詞 secure が文脈上正解です！", 
                hint: "💡 approval（承認）を「確保する/獲得する」という意味の動詞を選びましょう。", 
                evidence_highlight: "approval",
                distractors: {
                    "prevent": {
                        customMessage: "🚨 惜しい！ prevent は「防止する、防ぐ」です。承認を「防ぐ」のではなく、「獲得した（得た）人」が自宅にネット環境を用意する必要があるため文脈に合いません。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_012_3",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "We managed to ------- a contract with the new client.",
                            options: ["secure", "prevent", "decline", "reject"],
                            correct: "secure",
                            translation: "私たちはなんとか新しいクライアントとの契約を獲得（確保）しました。",
                            explanation: "契約や承認などを「（努力して）獲得する、確保する」という意味の動詞 secure が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろの『a contract（契約）』に注目！",
                                rule: "📚 ルール: 『secure A』で「（契約・承認・座席などを）確保する/獲得する」という意味でよく使われます。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_4", options: ["comprehensive", "comprehend", "comprehension", "comprehensibly"], correct: "comprehensive", 
                explanation: "list（リスト）を修飾し、「包括的な（すべてを網羅した）リスト」という意味を作る【形容詞】の comprehensive が正解です！", 
                hint: "💡 list（リスト）を修飾する「包括的な/網羅的な」という形容詞を選びましょう。", 
                evidence_highlight: "list",
                distractors: {
                    "comprehension": {
                        customMessage: "🚨 惜しい！ comprehension は「理解」という「名詞」です。a と list（名詞）の間にあるため、名詞ではなく「形容詞」を置く必要があります。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_012_4",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The handbook provides a ------- guide to company policies.",
                            options: ["comprehensive", "comprehend", "comprehension", "comprehensively"],
                            correct: "comprehensive",
                            translation: "そのハンドブックは会社の方針に関する包括的なガイドを提供しています。",
                            explanation: "名詞 guide を修飾するため、形容詞の comprehensive（包括的な、詳細な）が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろの『guide（名詞）』に注目！修飾する品詞は？",
                                rule: "📚 ルール: 名詞を直接修飾できるのは「形容詞」のみです。comprehensive は形容詞、comprehend は動詞です。"
                            }
                        }
                    }
                }
            }
        ]
    },
    {
        id: "toeic_500_p6_013", type: "toeic_part6",
        passage: "Vacancy: Senior Financial Analyst\n\nBeacon Investments is expanding its corporate analytics division. We are searching for a highly driven professional capable of [blank_1] complex market trends and advising our corporate clients.\n\nApplicants should hold an advanced degree in finance or a [blank_2] field. Furthermore, displaying proficiency in predictive modeling software will give candidates a distinct [blank_3] over others. The chosen applicant will be offered a generous compensation package, [blank_4] performance-based bonuses.",
        blanks: [
            { 
                id: "blank_1", options: ["interpreting", "interpret", "interpreted", "interpretation"], correct: "interpreting", 
                explanation: "前置詞（of）の後ろに「〜すること」という動作をつなげるため、動詞を名詞にした【動名詞（-ing形）】の interpreting（解釈すること）を選びます！", 
                hint: "💡 of (前置詞) の後ろに続くため、動詞を「動名詞（-ing）」の形にする必要があります。", 
                evidence_highlight: "capable of",
                distractors: {
                    "interpret": {
                        customMessage: "🚨 惜しい！ of は前置詞なので、直後に動詞の原形を置くことはできません。動名詞（interpreting）が必要です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_013_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "She is highly capable of ------- difficult client requests.",
                            options: ["handling", "handle", "handled", "handling of"],
                            correct: "handling",
                            translation: "彼女は難しい顧客の要望を処理する能力が非常に高いです。",
                            explanation: "of（前置詞）の直後に目的語となる動詞を置く場合、動名詞の handling が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の前置詞『of』に注目！",
                                rule: "📚 ルール: 『be capable of + 動名詞（-ing）』で「〜する能力がある」という表現になります。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_2", options: ["related", "relate", "relating", "relation"], correct: "related", 
                explanation: "field（分野）を修飾し、「関連した（分野）」という意味になる【形容詞】の related が正解です。", 
                hint: "💡 field (分野) を説明する「(financeに)関連した」という形容詞のカタチは？", 
                evidence_highlight: "field.",
                distractors: {
                    "relation": {
                        customMessage: "🚨 惜しい！ relation は「関係、親戚」という「名詞」です。field（分野：名詞）を修飾するためには形容詞（related）が必要です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_013_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Applicants must have a degree in marketing or a ------- subject.",
                            options: ["related", "relate", "relation", "relatively"],
                            correct: "related",
                            translation: "応募者はマーケティングまたは関連する科目の学位を持っていなければなりません。",
                            explanation: "名詞 subject（科目、主題）を修飾して「関連した」とする形容詞 related が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろの『subject（名詞）』に注目！",
                                rule: "📚 ルール: 名詞（subject）を修飾する形容詞（related：関連した）を選びます。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_3", options: ["advantage", "advanced", "advance", "advancing"], correct: "advantage", 
                explanation: "distinct（明らかな）という形容詞の後ろなので、「優位性・アドバンテージ」という名詞 advantage を選びましょう（give A an advantage over B は頻出です）！", 
                hint: "💡 a distinct (明らかな) の後ろに続く「優位性/アドバンテージ」という名詞を選びましょう。", 
                evidence_highlight: "a distinct",
                distractors: {
                    "advanced": {
                        customMessage: "🚨 惜しい！ advanced は「高度な、進んだ」という「形容詞」です。distinct（形容詞）の後ろには「名詞」を置く必要があります。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_013_3",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Speaking multiple languages gives candidates a distinct -------.",
                            options: ["advantage", "advanced", "advance", "advancing"],
                            correct: "advantage",
                            translation: "複数の言語を話せることは、応募者に明確な強み（アドバンテージ）を与えます。",
                            explanation: "a distinct の後ろなので名詞が必要で、「強み、優位性」という意味を表す advantage が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の『distinct（形容詞）』に注目！",
                                rule: "📚 ルール: 形容詞の後ろには名詞が置かれます。また『give A an advantage』で「Aに優位性を与える」という重要表現です。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_4", options: ["including", "included", "include", "inclusion"], correct: "including", 
                explanation: "給与体系の内容について具体的に「〜を含めて（〜を含む）」と追加説明する【前置詞】としての including が正解です！", 
                hint: "💡 「〜を含めて（〜を含む）」という意味の前置詞的な役割を果たす単語はどれ？", 
                evidence_highlight: "performance-based bonuses.",
                distractors: {
                    "include": {
                        customMessage: "🚨 惜しい！ include は「〜を含む」という「動詞」です。カンマの後ろで前置詞的に名詞句（bonuses）を繋ぐには including が適切です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_013_4",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The package includes various benefits, ------- comprehensive health insurance.",
                            options: ["including", "include", "included", "inclusion"],
                            correct: "including",
                            translation: "その福利厚生には、包括的な医療保険を含め、様々な特典が含まれています。",
                            explanation: "名詞句（insurance）を前に繋げ、「〜を含む」と具体例を示す前置詞 including が正解です！",
                            hint: {
                                focus: "👀 着眼点: カンマの後ろで、具体的な保険（名詞）を繋いでいることに注目！",
                                rule: "📚 ルール: 『名詞句, including + 具体例』で「〜を含む（具体例の追加）」を表す前置詞表現になります。"
                            }
                        }
                    }
                }
            }
        ]
    },
    {
        id: "toeic_500_p6_014", type: "toeic_part6",
        passage: "To: All Sales Staff\nFrom: Training Coordinator\nSubject: Mandatory CRM Training\n\nThis is a reminder that a training session for the new Customer Relationship Management (CRM) software is [blank_1] for next Tuesday. \n\nAll members of the sales team are required to attend, as this software will become our primary tool going forward. The morning session [blank_2] at 9:00 AM sharp in Conference Room B. Please bring your laptops, as we will be [blank_3] hands-on exercises. If you have any [blank_4] regarding the schedule, please contact me immediately.",
        blanks: [
            { 
                id: "blank_1", options: ["scheduled", "scheduling", "schedule", "schedules"], correct: "scheduled", 
                explanation: "is に続いて「〜の予定に【なっている】」という受け身の形を作るため、-ed の形にした scheduled が正解です！", 
                hint: "💡 is に続いて「〜の予定である（予定されている）」という受動態を作ります。", 
                evidence_highlight: "is",
                distractors: {
                    "schedule": {
                        customMessage: "🚨 惜しい！ is の後ろに動詞の原形は置けません！「予定されている」という受け身の形（scheduled）にする必要があります。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_014_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The product launch is ------- for next month.",
                            options: ["scheduled", "schedule", "scheduling", "schedules"],
                            correct: "scheduled",
                            translation: "製品の発売は来月に予定されています。",
                            explanation: "is の後ろで「〜の予定である」という受け身を表すため、過去分詞の scheduled が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の『is』に注目！",
                                rule: "📚 ルール: 『be + 過去分詞（scheduled）』で「〜が予定されている」という表現になります。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_2", options: ["starts", "starts with", "start", "starting"], correct: "starts", 
                explanation: "The morning session（午前のセッション：単数形）に対して、一番自然な現在形の動詞である starts（-sがつく形）を選びましょう！", 
                hint: "💡 The morning session (単数) に対する現在の動詞（三単現のs）を選びましょう。", 
                evidence_highlight: "The morning session",
                distractors: {
                    "start": {
                        customMessage: "🚨 惜しい！ 主語の The morning session は「単数形」です。現在形の動詞には三単現の s をつけた starts を選ぶ必要があります。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_014_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The workshop ------- at 10 A.M. tomorrow.",
                            options: ["starts", "start", "starting", "to start"],
                            correct: "starts",
                            translation: "ワークショップは明日午前10時に始まります。",
                            explanation: "主語 The workshop が三人称単数なので、現在形の動詞は starts が正解です（時刻表のような確定した予定は現在形でも表せます）！",
                            hint: {
                                focus: "👀 着眼点: 主語の『The workshop（単数）』に注目！",
                                rule: "📚 ルール: 主語が単数の場合、現在形動詞には三単現の『-s』をつけます。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_3", options: ["doing", "done", "does", "do"], correct: "doing", 
                explanation: "will be に続いて「（そのときは〜）している状態だろう」という未来の進行形を作るため、-ing を用いた doing が正解です！", 
                hint: "💡 will be に続くため、「未来進行形（-ing）」の形が必要になります。", 
                evidence_highlight: "will be",
                distractors: {
                    "done": {
                        customMessage: "🚨 惜しい！ we will be done とすると受け身になりますが、後ろに hands-on exercises（実習：目的語）があるため、能動態（doing）にする必要があります。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_014_3",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "We will be ------- research in the afternoon.",
                            options: ["conducting", "conduct", "conducted", "conducts"],
                            correct: "conducting",
                            translation: "私たちは午後、調査を行っている予定です。",
                            explanation: "will be の後ろで、かつ research（名詞：目的語）が続いているため、能動態の進行形を作る conducting が正解になります！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の『will be』および後ろの『research（目的語）』に注目！",
                                rule: "📚 ルール: 『will be + -ing』で未来進行形（〜しているだろう）を作ります。後ろに目的語があるため、受け身（-ed）ではなく能動（-ing）が必要です。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_4", options: ["questions", "question", "questioned", "questioning"], correct: "questions", 
                explanation: "any の後ろには「名詞」が置かれます。「もし（いくつか）質問があれば」という意味のため、複数形の questions がピッタリです！", 
                hint: "💡 any に続いて「いくつか質問（複数）がある場合は」という意味を作ります。", 
                evidence_highlight: "any",
                distractors: {
                    "questioning": {
                        customMessage: "🚨 惜しい！ questioning は「尋問」や「質問すること」という動名詞的表現です。通常の「質問がある」という文脈には名詞（questions）が最適です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_014_4",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "If you have any -------, please contact the organizer.",
                            options: ["questions", "questioning", "questioned", "questionable"],
                            correct: "questions",
                            translation: "もし質問がありましたら、主催者に連絡してください。",
                            explanation: "have any の目的語として「質問（名詞）」が入ります。可算名詞なので questions（複数形）が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の『any』および全体の『質問があれば』という文脈に注目！",
                                rule: "📚 ルール: 肯定文・条件文の any は、可算名詞の複数形を伴って「もし（いくつか）〜があれば」という表現になります。"
                            }
                        }
                    }
                }
            }
        ]
    },
    {
        id: "toeic_500_p6_015", type: "toeic_part6",
        passage: "Restaurant Review: Blue Harbor Grill\n\nThe newly opened Blue Harbor Grill is quickly becoming a favorite among locals. Located [blank_1] the waterfront, the restaurant offers stunning views of the ocean, particularly at sunset.\n\nThe menu features a wide variety of fresh seafood dishes. I highly recommend the grilled salmon, which was cooked [blank_2]. Because of its rising popularity, making a [blank_3] is highly recommended for weekend dinners. Overall, Blue Harbor Grill provides an excellent dining [blank_4] at a reasonable price.",
        blanks: [
            { 
                id: "blank_1", options: ["along", "into", "onto", "between"], correct: "along", 
                explanation: "the waterfront（水辺）「に沿って」という意味を持つ前置詞 along が正解です（located along 〜で「〜沿いに位置する」）！", 
                hint: "💡 the waterfront（水辺）「に沿って」という意味を持つ前置詞はどれでしょう？", 
                evidence_highlight: "the waterfront,",
                distractors: {
                    "between": {
                        customMessage: "🚨 惜しい！ between は「（2つのもの）の間に」という意味で、後ろには通常 A and B や複数名詞が続きます。waterfront（単数）には適していません。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_015_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The hotel is located ------- the beach, offering beautiful sea views.",
                            options: ["along", "into", "between", "onto"],
                            correct: "along",
                            translation: "そのホテルはビーチ沿いに位置しており、美しい海の景色を提供しています。",
                            explanation: "「ビーチに沿って（ビーチ沿いに）」という意味になる前置詞 along が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろの『the beach』および景色の文脈に注目！",
                                rule: "📚 ルール: 海岸線や川、道路に沿って位置している場合は、前置詞『along』を使います。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_2", options: ["perfectly", "perfect", "perfection", "perfecting"], correct: "perfectly", 
                explanation: "cooked（調理された）という動詞を飾って「どのように調理されたか」を説明するため、副詞である perfectly（完璧に）を選びます！", 
                hint: "💡 cooked（調理された）という動詞を修飾する副詞（-ly）の形を選びましょう。", 
                evidence_highlight: "cooked",
                distractors: {
                    "perfect": {
                        customMessage: "🚨 惜しい！ perfect は「完璧な」という「形容詞」です。cooked（調理された：過去分詞）を修飾するには「副詞」が必要です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_015_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The project was ------- timed to match the launch date.",
                            options: ["perfectly", "perfect", "perfection", "perfected"],
                            correct: "perfectly",
                            translation: "そのプロジェクトは発売日に合わせて完璧にタイミングが計られていました。",
                            explanation: "過去分詞 timed を修飾するため、副詞の perfectly が正解になります！",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろの『timed（過去分詞）』に注目！",
                                rule: "📚 ルール: 動詞や分詞を修飾して「どのように〜されたか」を表すのは、-ly で終わる「副詞」の役割です。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_3", options: ["reservation", "reservations", "reserving", "reserve"], correct: "reservation", 
                explanation: "「make a reservation（予約を取る）」というTOEIC必須 of 決まり文句です！前に a があるため単数形を選びましょう。", 
                hint: "💡 making a 〇〇 で「予約を取る」という意味の熟語を作ります（a があるので単数形）。", 
                evidence_highlight: "making a",
                distractors: {
                    "reserve": {
                        customMessage: "🚨 惜しい！ reserve は「予約する」という「動詞」です。冠詞 a の後ろなので「名詞」が必要です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_015_3",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "I would like to make a ------- for two people tonight.",
                            options: ["reservation", "reserve", "reserving", "reserved"],
                            correct: "reservation",
                            translation: "今夜、2名で予約を取りたいのですが。",
                            explanation: "「make a reservation」で「予約をする」という定番フレーズなので、名詞の reservation が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の『make a』に注目！",
                                rule: "📚 ルール: 冠詞 a の後ろには名詞の単数形が来ます。『make a reservation』はTOEIC最頻出のコロケーション（決まり文句）です。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_4", options: ["experience", "experiencing", "experienced", "experiences"], correct: "experience", 
                explanation: "dining（食事の）に続き、「食事の体験」という意味の塊を作るため、【名詞】の experience が正解です！", 
                hint: "💡 dining (食事の) に続く名詞「体験」を選びましょう。", 
                evidence_highlight: "dining",
                distractors: {
                    "experienced": {
                        customMessage: "🚨 惜しい！ experienced は「経験豊かな、熟練した」という「形容詞」です。dining に続く名詞が必要です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_015_4",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The trip was a wonderful ------- for all of us.",
                            options: ["experience", "experienced", "experiencing", "experientially"],
                            correct: "experience",
                            translation: "その旅行は私たち全員にとって素晴らしい体験でした。",
                            explanation: "冠詞 a および形容詞 wonderful の後ろなので、名詞の experience が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の『a wonderful（形容詞）』に注目！",
                                rule: "📚 ルール: 『a + 形容詞 + 名詞』の語順になります。experience は名詞、experienced は形容詞です。"
                            }
                        }
                    }
                }
            }
        ]
    },
    {
        id: "toeic_500_p6_016", type: "toeic_part6",
        passage: "Notice to Software Users\n\nWe have recently released a new [blank_1] of our mobile banking application. This update contains important security enhancements and minor bug fixes that will improve the overall performance.\n\nYour app should update [blank_2] if you have automatic downloads enabled on your device. Otherwise, please visit your app store to download it manually. We continue to prioritize your privacy and [blank_3] against online threats. Thank you for [blank_4] our service.",
        blanks: [
            { 
                id: "blank_1", options: ["version", "vision", "variety", "volume"], correct: "version", 
                explanation: "アプリケーションの「新しい版」つまり、日本語でもおなじみの「新しいバージョン（version）」が文脈上正解です！", 
                hint: "💡 アプリの新しい「版（バージョン）」を表す名詞はどれでしょう？", 
                evidence_highlight: "application.",
                distractors: {
                    "vision": {
                        customMessage: "🚨 惜しい！ vision は「視覚、将来の展望（ビジョン）」です。ソフトウェアの「新しい版（バージョン）」を表すのは version です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_016_1",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Please make sure you have the latest ------- of the software.",
                            options: ["version", "vision", "variety", "volume"],
                            correct: "version",
                            translation: "ソフトウェアの最新バージョンをお持ちであることをご確認ください。",
                            explanation: "ソフトウェアの「版」を表す version（バージョン）が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の『latest（最新の）』および『software』に注目！",
                                rule: "📚 ルール: アプリやOSなどの版は『version』と表現します。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_2", options: ["automatically", "automatic", "automate", "automating"], correct: "automatically", 
                explanation: "update（アップデートする）という動作を飾って「どのようにアップデートするか」を説明するため、副詞である automatically（自動的に）を選びます！", 
                hint: "💡 update（アップデートする）という動詞を修飾する副詞（-ly）を選びましょう。", 
                evidence_highlight: "update",
                distractors: {
                    "automatic": {
                        customMessage: "🚨 惜しい！ automatic は「自動の」という「形容詞」です。動詞 update を修飾するには「副詞（automatically）」が必要です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_016_2",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "The device will ------- shut down when the battery is low.",
                            options: ["automatically", "automatic", "automate", "automating"],
                            correct: "automatically",
                            translation: "バッテリーが少なくなると、デバイスは自動的にシャットダウンします。",
                            explanation: "動詞 shut down を修飾するため、副詞の automatically が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の後ろの『shut down（動詞）』に注目！",
                                rule: "📚 ルール: 一般動詞を後ろまたは前から修飾するのは「副詞（-ly）」の役割です。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_3", options: ["protection", "protect", "protective", "protecting"], correct: "protection", 
                explanation: "前にある privacy（プライバシー：名詞）と並べて「プライバシーと〇〇」とするため、同じく【名詞】である protection（保護）を選びましょう！", 
                hint: "💡 privacy (プライバシー：名詞) と and で並んで名詞になる単語はどれ？", 
                evidence_highlight: "privacy and",
                distractors: {
                    "protect": {
                        customMessage: "🚨 惜しい！ protect は「保護する」という「動詞」です。your privacy（名詞）と and で並ぶため、同じ名詞の protection が適切です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_016_3",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "We guarantee the ------- of your personal data.",
                            options: ["protection", "protect", "protective", "protecting"],
                            correct: "protection",
                            translation: "私たちは、お客様の個人データの保護を保証します。",
                            explanation: "the（冠詞）の後ろなので、名詞の protection が正解になります！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の『the』および後ろの『of』に注目！",
                                rule: "📚 ルール: 冠詞 the と前置詞 of に挟まれた位置には、必ず「名詞」が置かれます。"
                            }
                        }
                    }
                }
            },
            { 
                id: "blank_4", options: ["using", "use", "used", "useful"], correct: "using", 
                explanation: "前置詞（for）の後ろで「〜したこと」という動作を入れるため、動詞を名詞に変えた【動名詞（-ing形）】の using になります！", 
                hint: "💡 for (前置詞) の後ろに続くため、動詞を「動名詞（-ing）」の形にします。", 
                evidence_highlight: "for",
                distractors: {
                    "use": {
                        customMessage: "🚨 惜しい！ for は前置詞なので、直後に動詞の原形は置けません。動名詞（using）が正解です。",
                        followUpQuestion: {
                            id: "toeic_500_p6_f_016_4",
                            type: "toeic_part5",
                            timeLimit: 20,
                            question: "Thank you for ------- our online payment system.",
                            options: ["using", "use", "used", "useful"],
                            correct: "using",
                            translation: "当社のオンライン決済システムをご利用いただき、ありがとうございます。",
                            explanation: "for（前置詞）の直後で、動作を表すため動名詞 using が正解です！",
                            hint: {
                                focus: "👀 着眼点: 空所の前の前置詞『for』に注目！",
                                rule: "📚 ルール: 前置詞の直後に置く動作を表す動詞は、必ず『動名詞（-ing）』にします。"
                            }
                        }
                    }
                }
            }
        ]
    }
];
