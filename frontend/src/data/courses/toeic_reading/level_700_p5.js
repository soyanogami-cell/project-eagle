export const part5_unit1 = [
    // ============================================================
    // --- Theme 1: 分詞・分詞構文の罠 (Participle Traps) (1-10) ---
    // ============================================================
    {
        id: "toeic_700_p5_001",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Please review the ------- documents and sign them before the end of the day.",
        options: ["attach", "attaching", "attached", "attachment"],
        correct: "attached",
        translation: "添付された書類を確認し、今日の終わりまでに署名してください。",
        explanation: "【🎯 出題のねらい: 品詞・分詞問題】\n「the（冠詞） + 〇〇 + documents（名詞）」の間には形容詞的働きの分詞が入ります。名詞（書類）を前から修飾する場合、書類は「添付『される』」側なので、受動の意味を持つ過去分詞 attached（添付された）が正解です！\n\n【🚨 700点の壁: トラップ解説】\n分詞（-ingと-ed）の選択は、修飾される名詞（documents）との「能動・受動」の関係を見抜けるかが鍵です。書類が自ら何かを「添付する」ことはないため、現在分詞 attaching（添付している）を選ぶのは典型的な罠です。\n\n【完全消去法】\n・attach (動詞の原形): theとdocumentsの間には入れません。\n・attaching (現在分詞): 書類自身が何かを添付していることになり不自然。\n・attached (過去分詞): 書類が「添付された」状態を表し大正解。\n・attachment (名詞): the attachment documents（添付物書類）は複合名詞として不適切。\n\n【🔗 必須コロケーション】\n・attached documents = 添付書類\n・attached file = 添付ファイル\n\n【📚 類義語ネットワーク】\n・attached = enclosed（同封された）、accompanying（付随する）",
        hint: {
            focus: "👀 着眼点: 空所の後ろの名詞「documents（書類）」との関係に注目！",
            rule: "📚 ルール: 書類は「添付される」ものなので、受動の意味を持つ過去分詞（-ed）を選びます。"
        },
        distractors: {
            "attaching": {
                customMessage: "🚨 惜しい！ documents（書類）は何かを「添付している」のではなく「添付された」側です。受動の意味を持つ過去分詞 attached が必要です！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_001",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The email ------- the revised contract was sent to all board members yesterday.",
                    options: ["attach", "attaching", "attached", "attachment"],
                    correct: "attaching",
                    translation: "修正された契約書を添付しているメールは、昨日すべての取締役会メンバーに送信されました。",
                    explanation: "【🎯 出題のねらい: 分詞の能動・受動】\n今度は The email という名詞を後ろから修飾する分詞の問題です！後ろに the revised contract（契約書を）という目的語があることに注目。メールが契約書を「添付している」という『能動（〜している）』の関係なので、現在分詞 attaching が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で選んでしまった attaching は、このように「後ろに目的語（〜を）をとる」文脈で大正解になります！メール自身が「〜を添付している」という能動の働きをしていることを見抜くのがポイントです。\n\n【完全消去法】\n・attach (動詞の原形): 述語動詞 was sent と衝突するため不可。\n・attaching (現在分詞): 後ろの目的語を伴い「〜を添付している」となり大正解。\n・attached (過去分詞): 目的語（the revised contract）をとれないため不可。\n・attachment (名詞): The email attachment だと後ろの the revised contract と繋がりません。\n\n【🔗 必須コロケーション】\n・email attaching 〜 = 〜を添付しているメール\n・revised contract = 修正された契約書\n\n【📚 類義語ネットワーク】\n・attaching = including（含んでいる）、containing（含んでいる）",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろに「the revised contract（契約書を）」という目的語があることに注目！",
                        rule: "📚 ルール: 後ろに目的語（〜を）がある場合は、能動の意味を持つ現在分詞（-ing）を選びます！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_002",
        type: "toeic_part5",
        timeLimit: 20,
        question: "------- by the sudden drop in sales, the marketing director called an emergency meeting.",
        options: ["Alarm", "Alarming", "Alarmed", "Alarms"],
        correct: "Alarmed",
        translation: "売上の急激な落ち込みに警戒して、マーケティングディレクターは緊急会議を招集しました。",
        explanation: "【🎯 出題のねらい: 分詞構文（感情）】\n文頭の「分詞構文」の問題です！意味上の主語は、コンマの後ろの主語である the marketing director（ディレクター）です。ディレクターは売上低下によって「警戒させられた（警戒した）」という『受動（感情の受け身）』の関係になるため、過去分詞 Alarmed が正解です。\n\n【🚨 700点の壁: トラップ解説】\n感情を表す動詞（alarm, surprise, excite等）は「（人を）〜させる」という他動詞です。そのため、人が主語（意味上の主語）になる場合は必ず「〜させられる」＝【過去分詞(-ed)】になります。Alarming を選ぶと「彼自身が（周囲を）警戒させながら」という意味になり大怪我をします。\n\n【完全消去法】\n・Alarm (動詞の原形): 文頭に置くと命令文になり、後ろの文と接続できません。\n・Alarming (現在分詞): ディレクターが周囲を「警戒させている」側になってしまいます。\n・Alarmed (過去分詞): ディレクターが「警戒させられた（警戒した）」という受動関係で大正解。\n・Alarms (三単現のs): 動詞なので文頭で分詞構文を作れません。\n\n【🔗 必須コロケーション】\n・alarmed by 〜 = 〜に警戒して、〜に驚いて\n・sudden drop in sales = 売上の急激な落ち込み\n\n【📚 類義語ネットワーク】\n・alarmed = frightened（怯えた）、startled（驚いた）、concerned（懸念した）",
        hint: {
            focus: "👀 着眼点: 主語の「the marketing director」と動詞「alarm（警戒させる）」の関係に注目！",
            rule: "📚 ルール: 人の感情や心理状態（驚く、警戒する、満足するなど）は、原因によって「そうさせられる」ため過去分詞（-ed）で表します！"
        },
        distractors: {
            "Alarming": {
                customMessage: "🚨 惜しい！ Alarming を選ぶと「ディレクターが（周囲を）警戒させながら会議を開いた」という意味になります。「警戒した（させられた）」という受動の Alarmed が正解！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_002",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The recent drop in sales is highly ------- for the company's investors.",
                    options: ["alarm", "alarming", "alarmed", "alarms"],
                    correct: "alarming",
                    translation: "最近の売上低下は、会社の投資家にとって非常に警戒すべき（不安にさせる）ものです。",
                    explanation: "【🎯 出題のねらい: 感情の分詞】\n主語である The recent drop（最近の売上低下）の状態を be動詞（is）の後ろで説明する問題です。売上低下という出来事は、人（投資家）を「不安にさせる（警戒させる）」原因そのものなので、『能動（〜させるような）』の意味を持つ現在分詞 alarming が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほど間違えた alarming は、主語が「人ではなく『出来事』」である場合に大正解となります！売上の低下自体が感情（不安）を持つわけではなく、他人に不安を「与える」存在だから -ing になる、というロジックを腹落ちさせましょう。\n\n【完全消去法】\n・alarm (動詞の原形): be動詞（is）の後ろに原形は置けません。\n・alarming (現在分詞): 「不安にさせるような」という性質を表し大正解。\n・alarmed (過去分詞): 売上低下が「不安を感じる」ことになり不自然。\n・alarms (三単現のs): be動詞の後ろには置けません。\n\n【🔗 必須コロケーション】\n・highly alarming = 非常に警戒すべき、非常に不安にさせる\n・drop in sales = 売上の低下\n\n【📚 類義語ネットワーク】\n・alarming = worrying（懸念される）、disturbing（不安にさせる）",
                    hint: {
                        focus: "👀 着眼点: 主語が「The recent drop（売上低下）」という『出来事』であることに注目！",
                        rule: "📚 ルール: 出来事や事物が人の感情を引き起こす原因となる場合は、現在分詞（-ing）を使います！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_003",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Those ------- to participate in the upcoming seminar should register by Friday.",
        options: ["wish", "wishing", "wished", "wishes"],
        correct: "wishing",
        translation: "今度のセミナーへの参加を希望する方々は、金曜日までに登録してください。",
        explanation: "【🎯 出題のねらい: 分詞による後置修飾】\n「Those wishing to 〜（〜することを希望する人々）」というTOEIC 700点突破の超頻出表現です！Those（人々）を後ろから修飾する分詞を選びます。人々が「自ら希望している」という『能動』の関係なので、現在分詞 wishing が正解です。\n\n【🚨 700点の壁: トラップ解説】\n主語の Those（人々）を見た瞬間に、動詞の原形 wish を入れてしまうのが最大の罠です！文全体の述語動詞は後ろにある should register なので、ここに動詞（wish/wishes）を入れると1つの文に述語動詞が2つ存在してしまい、文法が完全に崩壊します。\n\n【完全消去法】\n・wish (動詞の原形): 述語動詞の should register と衝突するため不可。\n・wishing (現在分詞): Thoseを後ろから修飾し「希望している人々」となり大正解。\n・wished (過去分詞): 人々が「希望された」という受動の意味になり不自然。\n・wishes (三単現のs): Those（複数）に合わず、動詞の衝突も起こるため不可。\n\n【🔗 必須コロケーション】\n・Those wishing to 〜 = 〜することを希望する人々\n・participate in 〜 = 〜に参加する\n\n【📚 類義語ネットワーク】\n・wishing to = hoping to（望む）、desiring to（強く希望する）",
        hint: {
            focus: "👀 着眼点: Those（人々）を後ろから修飾し、「〜を希望している」という意味を作る形に注目！",
            rule: "📚 ルール: 「〜する人々」は Those V-ing で表します。Those wishing to 〜 / Those seeking 〜 は頻出の塊です！"
        },
        distractors: {
            "wish": {
                customMessage: "🚨 惜しい！ wish を入れると、後ろの should register と動詞が衝突してしまいます。Those を修飾する現在分詞 wishing が正解！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_003",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Passengers ------- to international flights should proceed to Terminal 2.",
                    options: ["transfer", "transferring", "transferred", "transfers"],
                    correct: "transferring",
                    translation: "国際線へお乗り継ぎの乗客は、第2ターミナルへお進みください。",
                    explanation: "【🎯 出題のねらい: 分詞の能動・受動】\nPassengers（乗客）を後ろから修飾する分詞を選びます！乗客が自ら「乗り継ぐ」という能動の動作を表すため、現在分詞 transferring が正解です。述語動詞は should proceed なので、transfer（動詞の原形）は不可。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で選んでしまった動詞の原形 transfer ですが、もしここに入れると述語動詞（should proceed）と衝突し、1つの文に動詞が2つあるおかしな状態になります。「名詞を後ろから修飾して『〜する〇〇』を作るなら分詞（-ing/-ed）」という基本を徹底しましょう。\n\n【完全消去法】\n・transfer (動詞の原形): 述語動詞 should proceed と衝突するため不可。\n・transferring (現在分詞): Passengers を修飾し「乗り継ぐ乗客」となり大正解。\n・transferred (過去分詞): 乗客は自ら乗り継ぐため、受動（-ed）は不自然です。\n・transfers (名詞/動詞): 構造上当てはまりません。\n\n【🔗 必須コロケーション】\n・transfer to = 〜へ乗り継ぐ\n・proceed to = 〜へ進む\n\n【📚 類義語ネットワーク】\n・transferring to = connecting to（〜へ乗り継ぐ）",
                    hint: {
                        focus: "👀 着眼点: Passengers を修飾し、文全体の動詞が should proceed であることに注目！",
                        rule: "📚 ルール: 名詞の直後から修飾語句を作る場合は、能動なら -ing、受動なら -ed を使います！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_004",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The new software is designed to handle ------- tasks automatically.",
        options: ["repeat", "repeating", "repeated", "repetition"],
        correct: "repeated",
        translation: "新しいソフトウェアは、繰り返されるタスクを自動的に処理するように設計されています。",
        explanation: "【🎯 出題のねらい: 分詞による前置修飾】\ntasks（タスク）という名詞を前から修飾する分詞を選びます！タスクは人間によって「何度も繰り返される（反復される）」対象であるため、『受動』の意味を持つ過去分詞 repeated（繰り返される、度重なる）が正解です。\n\n【🚨 700点の壁: トラップ解説】\n日本語の「繰り返すタスク」という響きに釣られて現在分詞 repeating を選んでしまう罠です！repeating tasks だと「タスクが（自立的に何かを）繰り返している」という意味になり不自然です。無生物の名詞を修飾する際は、受動（-ed）になることが圧倒的に多いです。\n\n【完全消去法】\n・repeat (動詞の原形): 動詞の原形は名詞を前から修飾できません。\n・repeating (現在分詞): タスク自体が何かを繰り返していることになり不可。\n・repeated (過去分詞): タスクは「繰り返される」側なので大正解。形容詞化しています。\n・repetition (名詞): repetition tasks は複合名詞として成立しません。\n\n【🔗 必須コロケーション】\n・repeated tasks = 繰り返されるタスク、反復作業\n・repeated warnings = 度重なる警告\n\n【📚 類義語ネットワーク】\n・repeated = frequent（頻繁な）、recurrent（再発する、繰り返される）",
        hint: {
            focus: "👀 着眼点: tasks（タスク）が「繰り返す」のか「繰り返される」のかに注目！",
            rule: "📚 ルール: 名詞が動作を受ける対象である場合は、過去分詞（-ed）を使って修飾します。repeated requests（度重なる要求）なども頻出です！"
        },
        distractors: {
            "repeating": {
                customMessage: "🚨 惜しい！ repeating tasks だと「タスクが（自ら）何かを繰り返している」ことになります。タスクは「繰り返される」対象なので repeated が正解！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_004",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The manager has received ------- complaints about the noise from the construction site.",
                    options: ["repeat", "repeating", "repeated", "repetition"],
                    correct: "repeated",
                    translation: "マネージャーは建設現場からの騒音について、度重なる苦情を受け取っています。",
                    explanation: "【🎯 出題のねらい: 分詞による前置修飾】\ncomplaints（苦情）という名詞を前から修飾する形容詞的働きの分詞を選びます。苦情は何度も「繰り返される（寄せられる）」ものなので、過去分詞 repeated（度重なる）が正解です！\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で引っかかった repeating は、苦情（物）を修飾する際には使いません。repeated は「繰り返された」から転じて、「度重なる、頻繁な」という純粋な形容詞として働きます。repeated complaints（度重なる苦情）は TOEIC 700点以上を狙うなら知っておくべき必須コロケーションです。\n\n【完全消去法】\n・repeat (動詞の原形): 名詞の complaints を前から修飾することはできません。\n・repeating (現在分詞): 苦情自体が何かを繰り返していることになり不可。\n・repeated (過去分詞): 「度重なる」という形容詞として complaints を修飾し大正解。\n・repetition (名詞): repetition complaints は複合名詞として不自然です。\n\n【🔗 必須コロケーション】\n・repeated complaints = 度重なる苦情\n・noise from the construction site = 建設現場からの騒音\n\n【📚 類義語ネットワーク】\n・repeated = frequent（頻繁な）、constant（絶え間ない）",
                    hint: {
                        focus: "👀 着眼点: complaints（苦情）を修飾する言葉として「度重なる」を作りたい！",
                        rule: "📚 ルール: repeated は「繰り返される」から転じて「度重なる、頻繁な」という形容詞として働きます！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_005",
        type: "toeic_part5",
        timeLimit: 20,
        question: "------- the manual thoroughly, the technician was able to fix the machine in under an hour.",
        options: ["Read", "Reading", "Having read", "To read"],
        correct: "Having read",
        translation: "マニュアルを熟読していたので、技術者は1時間足らずで機械を修理することができた。",
        explanation: "【🎯 出題のねらい: 完了形の分詞構文】\n「完了形の分詞構文（Having + 過去分詞）」を問う700点レベルの難問です！主節の動詞 was able to fix（修理できた）よりも、「マニュアルを読んだ」ことの方が**さらに前の出来事**であることを明確にするため、完了形 Having read が正解となります。\n\n【🚨 700点の壁: トラップ解説】\n通常の分詞構文 Reading（〜しながら、〜して）でも意味は通じてしまうため迷いやすい問題です。しかし、ここでは「読んだ（原因/過去）」→「だから直せた（結果/過去）」という明確な【時間のズレ】を強調する必要があり、文法的に一段階上の正解である Having read が存在する場合はこちらを優先して選びます。\n\n【完全消去法】\n・Read (過去分詞): 技術者が「読まれた」という受動態になり意味不明。\n・Reading (現在分詞): 不正解ではないが、完了形がある場合は時間差が明確なHaving readがベスト。\n・Having read (完了形分詞構文): 主節より前の出来事を表すため大正解。\n・To read (不定詞): 「読むために」だと文脈に合いません。\n\n【🔗 必須コロケーション】\n・read the manual thoroughly = マニュアルを熟読する\n・fix the machine = 機械を修理する\n\n【📚 類義語ネットワーク】\n・thoroughly = completely（完全に）、carefully（注意深く）",
        hint: {
            focus: "👀 着眼点: 「マニュアルを読む」という動作が、「機械を修理した」よりも前の出来事であることに注目！",
            rule: "📚 ルール: 主節の動詞よりも「前に起きた出来事」を分詞構文で表す時は、Having + 過去分詞 を使います！"
        },
        distractors: {
            "Reading": {
                customMessage: "🚨 惜しい！ Reading でも間違いではありませんが、修理したことより「前に読み終えていた」という時間差を明確にする Having read がベストな選択肢です！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_005",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "------- in Tokyo for ten years, Mr. Smith knows the city's transport system perfectly.",
                    options: ["Live", "Living", "Having lived", "Lived"],
                    correct: "Having lived",
                    translation: "東京に10年間住んでいたので、スミスさんはその街の交通システムを完璧に知っている。",
                    explanation: "【🎯 出題のねらい: 完了形の分詞構文】\n主節の動詞 knows（知っている：現在）に対して、「10年間住んでいた」のは過去から現在までの継続・経験です。主節よりも「前（あるいは過去からの継続）」であることを明確に示すため、完了形の分詞構文 Having lived が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で選んだ現在分詞（Living）も分詞構文を作ることはできます。しかし、後ろに for ten years（10年間）という完了・継続のニュアンスを強く持つ表現があるため、「（過去から）住んでいたので」という時間の幅を正確に表す Having lived（完了形の分詞構文）がベストアンサーとなります。\n\n【完全消去法】\n・Live (動詞の原形): 文頭に置くと命令文になり、後ろと繋がりません。\n・Living (現在分詞): 通じますが、for ten years があるため Having lived に劣ります。\n・Having lived (完了形分詞構文): 過去からの継続・経験を正しく表し大正解。\n・Lived (過去分詞): 「住まわれた」という受動態になり意味不明です。\n\n【🔗 必須コロケーション】\n・for ten years = 10年間\n・know perfectly = 完璧に知っている\n\n【📚 類義語ネットワーク】\n・Having lived in = Having resided in（〜に居住していたので）",
                    hint: {
                        focus: "👀 着眼点: 「10年間住んだ」という経験が、「今知っている」原因になっていることに注目！",
                        rule: "📚 ルール: for 〜（期間）などを伴い、主節の時制より前であることを強調する場合は Having + 過去分詞（完了形の分詞構文）を使います！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_006",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The director found the documentary highly ------- and recommended it to all staff.",
        options: ["educate", "educating", "educated", "educational"],
        correct: "educational",
        translation: "ディレクターはそのドキュメンタリーが非常に教育的であると感じ、全スタッフに勧めました。",
        explanation: "【🎯 出題のねらい: 第5文型（SVOC）】\n「find + O（目的語）+ C（補語）」の第5文型です！「the documentary（O）が 〜（C）であるとわかる」という意味になります。ドキュメンタリーが「教育的である」という性質を表すため、純粋な形容詞 educational が正解です。\n\n【🚨 700点の壁: トラップ解説】\n空所が「ドキュメンタリーを修飾する」と気づき、分詞の educating（教育している）や educated（教育された）を入れてしまう罠です！英語には、分詞を使わなくても単語自体が形容詞として存在するもの（この場合は educational）があり、その場合は【純粋な形容詞】を優先して使います。\n\n【完全消去法】\n・educate (動詞の原形): 補語（C）には名詞か形容詞が入るため不可。\n・educating (現在分詞): 純粋な形容詞が存在するため優先されません。\n・educated (過去分詞): 「教育を受けた」という意味で、人に対して使います。\n・educational (形容詞): 「教育的な」という性質を表す形容詞で大正解。\n\n【🔗 必須コロケーション】\n・find O educational = Oが教育的であるとわかる\n・highly educational = 非常に教育的である\n\n【📚 類義語ネットワーク】\n・educational = informative（有益な、情報が豊富な）、instructive（教育的な）",
        hint: {
            focus: "👀 着眼点: 「found the documentary ___」の形。ドキュメンタリーの性質を表す形容詞が必要です！",
            rule: "📚 ルール: find O C（OがCだとわかる）。Cには形容詞が入ります。分詞よりも純粋な形容詞（-al など）が存在する場合はそちらを優先します！"
        },
        distractors: {
            "educated": {
                customMessage: "🚨 惜しい！ educated は「（人が）教育を受けた」という意味です。ドキュメンタリーの性質には形容詞 educational を使います！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_006",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The company is looking for a highly ------- professional to lead the engineering team.",
                    options: ["educate", "educating", "educated", "educational"],
                    correct: "educated",
                    translation: "同社は、エンジニアリングチームを率いる高度な教育を受けた専門家を探しています。",
                    explanation: "【🎯 出題のねらい: 人を修飾する過去分詞】\n今度は professional（専門家/人）を修飾する言葉を選びます！人は「教育を受ける（与えられる）」対象であるため、受動の意味を持つ過去分詞 educated（教育を受けた、教養のある）が正解です！\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で選んでしまった educated（教育を受けた）は、「人」を修飾する場合に大正解となります！educational（教育的な）を選ぶと、その専門家自身が『歩く教材』のように教育的な存在だという意味になってしまいます。形容詞は修飾する名詞（物か人か）との相性を見極めましょう。\n\n【完全消去法】\n・educate (動詞の原形): 名詞の前に原形は置けません。\n・educating (現在分詞): 人を「教育している専門家」とも取れますが、highly（高度に）と結びつくのは過去分詞 educated が一般的です。\n・educated (過去分詞): 「教育を受けた」という意味で人を修飾し大正解。\n・educational (形容詞): 「教育的な（物）」を表すため、人には使いません。\n\n【🔗 必須コロケーション】\n・highly educated professional = 高度な教育を受けた専門家\n・lead the team = チームを率いる\n\n【📚 類義語ネットワーク】\n・educated = knowledgeable（知識が豊富な）、well-informed（十分な情報を持った）",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろの名詞「professional（専門家/人）」に注目！",
                        rule: "📚 ルール: 「教育を受けた人」は educated person。物（本や番組）が「教育的」なら educational を使います！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_007",
        type: "toeic_part5",
        timeLimit: 20,
        question: "When ------- about his plans for retirement, the CEO declined to comment.",
        options: ["ask", "asking", "asked", "to ask"],
        correct: "asked",
        translation: "引退の計画について尋ねられた時、CEOはコメントを控えました。",
        explanation: "【🎯 出題のねらい: 接続詞＋分詞構文】\n「接続詞 + 分詞」の形（主語とbe動詞の省略）です！本来は When (he was) asked 〜 でした。主節の主語 the CEO は、記者などに「尋ねられる」側（受動）であるため、過去分詞 asked が正解です。\n\n【🚨 700点の壁: トラップ解説】\nWhen の後ろには動詞の -ing が来ると丸暗記していると引っかかります。When asking とすると、CEO自身が（記者に）「尋ねている」ことになり、後ろの「コメントを控えた」と矛盾します。「尋ねられた」という受動の文脈を見抜くのがポイントです。\n\n【完全消去法】\n・ask (動詞の原形): When の直後に動詞の原形は置けません。\n・asking (現在分詞): CEOが「尋ねている」側になり文脈が破綻します。\n・asked (過去分詞): CEOが「尋ねられた時」という受動の意味になり大正解。\n・to ask (不定詞): When to ask（いつ尋ねるべきか）となり文意に合いません。\n\n【🔗 必須コロケーション】\n・When asked about 〜 = 〜について尋ねられた時\n・decline to comment = コメントを控える\n\n【📚 類義語ネットワーク】\n・declined = refused（拒否した）、rejected（退けた）",
        hint: {
            focus: "👀 着眼点: 接続詞 When の後ろ！意味上の主語「the CEO」が「尋ねる」のか「尋ねられる」のかに注目！",
            rule: "📚 ルール: When/While/If などの後ろでは「主語＋be動詞」が省略され、分詞が直接来ることがあります。受動なら -ed、能動なら -ing！"
        },
        distractors: {
            "asking": {
                customMessage: "🚨 惜しい！ asking を選ぶと「CEOが誰かに尋ねている時」になってしまいます。質問された（受動）ので asked が正解！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_007",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "When ------- the conference room, please make sure to turn off all the lights.",
                    options: ["leave", "leaving", "left", "to leave"],
                    correct: "leaving",
                    translation: "会議室を出る時は、必ずすべての電気を消してください。",
                    explanation: "【🎯 出題のねらい: 接続詞＋分詞構文（能動）】\n本来は When (you are) leaving the conference room です。意味上の主語である You（あなた）が、会議室を「去る（出る）」という能動の動作を行うため、現在分詞 leaving が正解です！\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で選んでしまった「現在分詞（-ing）」は、今回のように【後ろに目的語（〜を）がある】文脈で大正解となります！the conference room（会議室を）という明確な目的語があるため、受動態の left（残された）は構造的に当てはまりません。\n\n【完全消去法】\n・leave (動詞の原形): When の直後に動詞の原形は置けません。\n・leaving (現在分詞): 後ろに目的語を伴い「〜を出る時」となり大正解。\n・left (過去分詞): 受動態になるため、後ろに目的語を直接取れません。\n・to leave (不定詞): When to leave（いつ去るべきか）となり文意に合いません。\n\n【🔗 必須コロケーション】\n・When leaving = 出る時は\n・make sure to do = 必ず〜する\n\n【📚 類義語ネットワーク】\n・leaving = departing from（〜から出発する）、exiting（〜から退出する）",
                    hint: {
                        focus: "👀 着眼点: 意味上の主語（退出する人）と、後ろの目的語「the conference room」に注目！",
                        rule: "📚 ルール: 後ろに目的語がある ＝ 能動態（-ing）の可能性大！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_008",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The proposal ------- by the marketing team was overwhelmingly approved by the board.",
        options: ["submit", "submitting", "submitted", "submission"],
        correct: "submitted",
        translation: "マーケティングチームによって提出された提案は、取締役会で圧倒的多数で承認されました。",
        explanation: "【🎯 出題のねらい: 分詞による後置修飾】\n主語 The proposal（提案）と述語動詞 was approved（承認された）の間に挟まり、主語を後ろから修飾する分詞を選びます。提案はチームによって「提出される」ものなので、受動の意味を持つ過去分詞 submitted（提出された）が正解です！\n\n【🚨 700点の壁: トラップ解説】\n空所の直後に by（〜によって）がある場合、その直前は99%「受動態（過去分詞）」になります。by を見落として能動態の submitting を選ぶと「提案自体が（何かを）提出している」というホラーな文章になってしまいます。\n\n【完全消去法】\n・submit (動詞の原形): was approved と動詞が衝突するため不可。\n・submitting (現在分詞): 提案が自ら提出していることになり不自然。\n・submitted (過去分詞): 「提出された」という受動関係で大正解。\n・submission (名詞): The proposal submission とすると by 以降が繋がりません。\n\n【🔗 必須コロケーション】\n・submitted by 〜 = 〜によって提出された\n・overwhelmingly approved = 圧倒的多数で承認された\n\n【📚 類義語ネットワーク】\n・submitted = handed in（提出された）、presented（提示された）",
        hint: {
            focus: "👀 着眼点: 空所の後ろの「by the marketing team（チームによって）」に注目！",
            rule: "📚 ルール: by（〜によって）が続く場合は、ほぼ100%受動態の過去分詞（-ed）が入ります！"
        },
        distractors: {
            "submitting": {
                customMessage: "🚨 惜しい！ submitting（提出している）だと、提案そのものが何かを提出していることになります。提案は「提出される」ので submitted です！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_008",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Any team ------- a proposal after the deadline will be disqualified from the competition.",
                    options: ["submit", "submitting", "submitted", "submission"],
                    correct: "submitting",
                    translation: "締め切り後に提案を提出するチームは、コンペティションから失格となります。",
                    explanation: "【🎯 出題のねらい: 分詞による後置修飾（能動）】\n今度は主語 Any team（チーム）を修飾する分詞を選びます！チームは自ら提案を「提出する」側（能動）であり、後ろに a proposal（提案を）という目的語をとっているため、現在分詞 submitting が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた submitting は、このように「後ろに目的語を伴う」場合に大正解になります！submitted（提出された）を選んでしまうと、Any team submitted a proposal となり「チームが提案を提出した」という過去形の文になりますが、そうすると後ろの will be disqualified（失格になる）と動詞が衝突して文法が崩壊します。\n\n【完全消去法】\n・submit (動詞の原形): 述語動詞 will be disqualified と衝突するため不可。\n・submitting (現在分詞): チームを修飾し「提案を提出するチーム」となり大正解。\n・submitted (過去分詞/過去形): 過去形だと動詞が衝突し、過去分詞だと「提出されたチーム」になり意味不明です。\n・submission (名詞): team submission a proposal は構造が成立しません。\n\n【🔗 必須コロケーション】\n・team submitting a proposal = 提案を提出するチーム\n・be disqualified from = 〜から失格となる\n\n【📚 類義語ネットワーク】\n・submitting = handing in（提出する）、presenting（提示する）",
                    hint: {
                        focus: "👀 着眼点: チーム（team）は「提出する」側！後ろの「a proposal（提案を）」という目的語に注目！",
                        rule: "📚 ルール: 名詞が動作を行う側（能動）で、後ろに目的語を伴う場合は現在分詞（-ing）を選びます！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_009",
        type: "toeic_part5",
        timeLimit: 20,
        question: "We remain ------- to providing our clients with the highest quality of customer service.",
        options: ["dedicate", "dedicating", "dedicated", "dedication"],
        correct: "dedicated",
        translation: "私たちは、お客様に最高品質のカスタマーサービスを提供することに引き続き専念します。",
        explanation: "【🎯 出題のねらい: 語彙・熟語問題】\n「remain + 補語（形容詞）」の構造です！「be dedicated to -ing（〜することに専念している、献身的だ）」という超重要熟語の be動詞が remain に置き換わった形です。主語 We（私たち）の状態を表す形容詞的働きの過去分詞 dedicated が正解です。\n\n【🚨 700点の壁: トラップ解説】\ndedicate は本来「（時間や労力を）捧げる」という他動詞です。人間が何かに専念している状態を表すには、「（その事に）自分自身が捧げられている」という受動態（be dedicated to）にする必要があります。dedicating（能動）では後ろに目的語（何を捧げるか）が必要になります。\n\n【完全消去法】\n・dedicate (動詞の原形): remain の後ろの補語になれません。\n・dedicating (現在分詞): 自動詞的に使えず、後ろに目的語がないため不可。\n・dedicated (過去分詞): remain dedicated to で「〜に専念し続ける」となり大正解。\n・dedication (名詞): 私たち＝献身、となってしまい意味が合いません。\n\n【🔗 必須コロケーション】\n・remain dedicated to -ing = 〜することに専念し続ける\n・the highest quality of = 最高品質の\n\n【📚 類義語ネットワーク】\n・dedicated to = committed to（〜に尽力して）、devoted to（〜に献身して）",
        hint: {
            focus: "👀 着眼点: 空所の後ろの「to providing」に注目！",
            rule: "📚 ルール: be dedicated to -ing / be committed to -ing は「〜に専念している」というTOEIC必須の受動態熟語です！"
        },
        distractors: {
            "dedicating": {
                customMessage: "🚨 惜しい！ 「〜に専念している」という状態は、過去分詞の dedicated を使って表します。be dedicated to -ing の熟語を覚えましょう！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_009",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Mr. Lee was praised for his ------- work and commitment to the community project.",
                    options: ["dedicate", "dedicating", "dedicated", "dedication"],
                    correct: "dedicated",
                    translation: "リー氏は、地域プロジェクトへの献身的な仕事とコミットメントを称賛されました。",
                    explanation: "【🎯 出題のねらい: 過去分詞の形容詞的用法】\n今度は後ろの名詞 work（仕事）を前から修飾する形容詞（分詞）を選びます。「献身的な仕事」という意味を作るため、形容詞として定着している過去分詞 dedicated が正解です！\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた dedicating（捧げること）は、名詞を前から修飾する形容詞としてはあまり使われません。「献身的な〇〇」を作りたい場合は、すでに純粋な形容詞として地位を確立している dedicated（献身的な）を使うのがTOEICの鉄則です。dedicated work（献身的な仕事）、dedicated employee（献身的な従業員）は超頻出です。\n\n【完全消去法】\n・dedicate (動詞の原形): 名詞の前に原形は置けません。\n・dedicating (現在分詞): 形容詞として「献身的な」という意味では使いません。\n・dedicated (過去分詞): 形容詞として work を修飾し大正解。\n・dedication (名詞): dedication work は複合名詞として不自然です。\n\n【🔗 必須コロケーション】\n・dedicated work = 献身的な仕事\n・commitment to = 〜へのコミットメント、専念\n\n【📚 類義語ネットワーク】\n・dedicated = devoted（献身的な）、committed（熱心な）",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろの名詞「work」に注目！",
                        rule: "📚 ルール: dedicated は単なる過去分詞を超えて「献身的な、熱心な」という純粋な形容詞として働きます！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_010",
        type: "toeic_part5",
        timeLimit: 20,
        question: "------- with the results of the survey, the management team decided to revise their product strategy.",
        options: ["Disappoint", "Disappointing", "Disappointed", "Disappointment"],
        correct: "Disappointed",
        translation: "調査結果に失望したため、経営陣は製品戦略を修正することを決定しました。",
        explanation: "【🎯 出題のねらい: 分詞構文（感情）】\n文頭の分詞構文です！意味上の主語は the management team（経営陣）。経営陣は調査結果によって「失望させられた（失望した）」という感情の受け身（受動）になるため、過去分詞 Disappointed が正解です。\n\n【🚨 700点の壁: トラップ解説】\ndisappoint は「（人を）ガッカリさせる」という他動詞です。人がガッカリした（感情を抱いた）場合は、必ず「させられた」＝【過去分詞（-ed）】になります。Disappointing を選ぶと「経営陣自身が（周囲を）ガッカリさせる存在だ」という意味になり、文脈が崩壊します。\n\n【完全消去法】\n・Disappoint (動詞の原形): 命令文になり、後ろの文と繋がりません。\n・Disappointing (現在分詞): 経営陣が周囲をガッカリさせていることになり不可。\n・Disappointed (過去分詞): 経営陣が「ガッカリした」という感情の受け身で大正解。\n・Disappointment (名詞): 名詞を置くと with 以下との繋がりが不自然になります。\n\n【🔗 必須コロケーション】\n・disappointed with the results = その結果に失望して\n・revise the strategy = 戦略を修正する\n\n【📚 類義語ネットワーク】\n・disappointed = let down（ガッカリした）、dissatisfied（不満な）",
        hint: {
            focus: "👀 着眼点: 主語「the management team」と動詞「disappoint（失望させる）」の関係に注目！",
            rule: "📚 ルール: 人の感情（失望、満足、驚きなど）は「〜させられる」ものなので、常に過去分詞（-ed）を使います！"
        },
        distractors: {
            "Disappointing": {
                customMessage: "🚨 惜しい！ Disappointing だと「経営陣が周囲をガッカリさせながら」という意味になります。感情の受け身は -ed です！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_010",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Despite a strong start to the year, the final quarter's profit margins were highly -------.",
                    options: ["disappoint", "disappointing", "disappointed", "disappointment"],
                    correct: "disappointing",
                    translation: "好調な滑り出しだったにもかかわらず、最終四半期の利益率は非常に期待外れ（ガッカリさせるもの）でした。",
                    explanation: "【🎯 出題のねらい: 感情の分詞（能動）】\n主語である the final quarter's profit margins（最終四半期の利益率）の状態を補語（C）として説明します。利益率という「出来事・物」は、人（投資家や経営陣）を「ガッカリさせる原因」となるため、能動の意味を持つ現在分詞 disappointing（期待外れの）が正解です！\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で選んでしまった disappointing は、主語が「人ではなく『出来事や物』」である場合に大正解となります！利益率が自らガッカリするという感情（-ed）を持つことはあり得ません。他人にガッカリを「与える」存在だから -ing になる、という関係性を押さえましょう。\n\n【完全消去法】\n・disappoint (動詞の原形): be動詞（were）の後ろに原形は置けません。\n・disappointing (現在分詞): 「期待外れの（ガッカリさせる）」性質を表し大正解。\n・disappointed (過去分詞): 利益率が感情を持つことになり不自然です。\n・disappointment (名詞): 利益率＝失望（そのもの）となり意味が合いません。\n\n【🔗 必須コロケーション】\n・highly disappointing = 非常に期待外れの、非常にガッカリさせる\n・profit margins = 利益率\n\n【📚 類義語ネットワーク】\n・disappointing = unsatisfactory（不満足な）、underwhelming（期待外れの）",
                    hint: {
                        focus: "👀 着眼点: 主語が「profit margins（利益率）」という「物・出来事」であることに注目！",
                        rule: "📚 ルール: 出来事や物が主語になり、人に感情を与える場合は現在分詞（-ing）を使います！"
                    }
                }
            }
        }
    },
    // ============================================================
    // --- Theme 2: 関係詞の発展の罠 (Advanced Relatives) (11-20) ---
    // ============================================================
    {
        id: "toeic_700_p5_011",
        type: "toeic_part5",
        timeLimit: 20,
        question: "We are looking for a reliable supplier ------- materials are consistently of high quality.",
        options: ["who", "which", "whose", "that"],
        correct: "whose",
        translation: "私たちは、その素材が常に高品質である信頼できるサプライヤーを探しています。",
        explanation: "【🎯 出題のねらい: 関係代名詞（所有格）】\n空所の前には a reliable supplier（サプライヤー）、後ろには materials（素材）という名詞が続いています。「サプライヤーの（所有する）素材」という『所有』の関係（supplier's materials）が成り立つため、所有格の関係代名詞 whose が正解です！\n\n【🚨 700点の壁: トラップ解説】\n先行詞が「人」だから who、「物」だから which、と機械的に選ぶと間違えます。空所の直後に無冠詞の名詞（materials）が来ている場合、まずは「〜の〇〇」という所有格の繋がり（whose）を疑うのが鉄則です。whose は先行詞が人でも物でも使えます。\n\n【完全消去法】\n・who (主格): 後ろに動詞が必要です。名詞 materials と繋がりません。\n・which (主格/目的格): 同様に後ろに動詞またはS+Vが必要です。\n・whose (所有格): 「サプライヤーの素材」と繋がり大正解。\n・that (主格/目的格): 所有格の用法はありません。\n\n【🔗 必須コロケーション】\n・a reliable supplier = 信頼できるサプライヤー\n・consistently of high quality = 常に高品質である\n\n【📚 類義語ネットワーク】\n・reliable = dependable（頼りになる）、trustworthy（信頼できる）",
        hint: {
            focus: "👀 着眼点: 空所の前後の名詞「supplier」と「materials」の関係に注目！",
            rule: "📚 ルール: 「先行詞の（whose）＋ 名詞」という関係が成り立つ場合は whose を選びます。先行詞が人でも物でも whose は使えます！"
        },
        distractors: {
            "who": {
                customMessage: "🚨 惜しい！ who の後ろには動詞が続きます。後ろに materials（名詞）があり「〜の素材」という関係になるため whose が正解！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_011",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "We are looking for a reliable supplier ------- can deliver the materials within 24 hours.",
                    options: ["who", "which", "whose", "whom"],
                    correct: "who",
                    translation: "私たちは、24時間以内に素材を納品できる信頼できるサプライヤーを探しています。",
                    explanation: "【🎯 出題のねらい: 主格の関係代名詞】\n空所の直後に can deliver（納品できる）という『動詞』が続いています！先行詞 a reliable supplier（サプライヤー＝人/組織）を主語として受ける主格の関係代名詞 who が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で選んでしまった who は、このように【空所の直後が動詞】の場合に大正解となります！who の後ろには（主語が欠けているため）いきなり動詞が来るという構造をしっかり目に焼き付けてください。\n\n【完全消去法】\n・who (主格): 先行詞が人で、後ろが動詞なので大正解。\n・which (主格): 先行詞が supplier（人・組織）なので who が優先されます。\n・whose (所有格): 後ろには必ず名詞（無冠詞）が続きます。\n・whom (目的格): 後ろには必ず主語＋動詞（S+V）が続きます。\n\n【🔗 必須コロケーション】\n・supplier who can deliver = 納品できるサプライヤー\n・within 24 hours = 24時間以内に\n\n【📚 類義語ネットワーク】\n・reliable supplier = dependable vendor（信頼できる業者）",
                    hint: {
                        focus: "👀 着眼点: 空所の直後に「can deliver（動詞）」が続いていることに注目！",
                        rule: "📚 ルール: 空所の後ろが動詞なら主格（who / which）。名詞なら所有格（whose）。S+Vなら目的格（whom / which）！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_012",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The facility ------- the new medical equipment is manufactured is located in the suburbs.",
        options: ["which", "where", "what", "how"],
        correct: "where",
        translation: "その新しい医療機器が製造されている施設は、郊外に位置しています。",
        explanation: "【🎯 出題のねらい: 関係副詞】\n先行詞 The facility（施設：場所）を修飾する関係詞節を作ります。空所の後ろ「the new medical equipment is manufactured（機器が製造されている）」は受動態で「完全な文（欠けている名詞がない文）」です。完全な文を導き、場所を説明する関係副詞 where が正解です。\n\n【🚨 700点の壁: トラップ解説】\n「場所（facility）」が先行詞だから which/where どちらでもいいだろう、と雰囲気で選ぶのは危険です。関係代名詞（which）の後ろは必ず名詞が欠けた「不完全な文」に、関係副詞（where）の後ろは「完全な文」になるというルールを絶対視してください。\n\n【完全消去法】\n・which (関係代名詞): 後ろが完全な文（S+V+受動態）なので不可。\n・where (関係副詞): 場所を修飾し、後ろが完全な文なので大正解。\n・what (先行詞を含む関係代名詞): 先行詞があるため使えません。\n・how (関係副詞): the way how は不可。場所の修飾にも使えません。\n\n【🔗 必須コロケーション】\n・is located in the suburbs = 郊外に位置している\n・medical equipment = 医療機器\n\n【📚 類義語ネットワーク】\n・facility = plant（工場）、establishment（施設）",
        hint: {
            focus: "👀 着眼点: 空所の後ろの文「the new equipment is manufactured」が完全な文（受動態）であることに注目！",
            rule: "📚 ルール: 後ろが完全な文なら関係副詞（where/when）。後ろの名詞が欠けていれば関係代名詞（which/who）です！"
        },
        distractors: {
            "which": {
                customMessage: "🚨 惜しい！ which の後ろは名詞（主語か目的語）が欠けていなければなりません。後ろが完全な文なので関係副詞 where が正解！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_012",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The facility ------- was built last year has state-of-the-art medical equipment.",
                    options: ["which", "where", "what", "who"],
                    correct: "which",
                    translation: "昨年建てられたその施設は、最先端の医療機器を備えています。",
                    explanation: "【🎯 出題のねらい: 主格の関係代名詞】\n今度は空所の直後に was built（建てられた）という『動詞』が来ています！主語が欠けている不完全な文を導き、先行詞 The facility（モノ）を修飾する関係代名詞 which が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で選んでしまった which は、このように【後ろが不完全な文（主語や目的語が欠けている）】の場合に大正解となります！先行詞が「場所」であっても、空所の後ろが動詞（＝主語が欠けている）であれば、迷わず関係代名詞 which を選びましょう。\n\n【完全消去法】\n・which (関係代名詞): 後ろが不完全な文（主語欠落）なので大正解。\n・where (関係副詞): 後ろには必ず完全な文（S+V）が必要です。\n・what (関係代名詞): 先行詞 The facility が存在するため不可。\n・who (関係代名詞): 先行詞がモノなので不可。\n\n【🔗 必須コロケーション】\n・state-of-the-art medical equipment = 最先端の医療機器\n・facility which was built = 建てられた施設\n\n【📚 類義語ネットワーク】\n・state-of-the-art = cutting-edge（最先端の）、latest（最新の）",
                    hint: {
                        focus: "👀 着眼点: 空所の直後が動詞「was built」で、主語が欠けていることに注目！",
                        rule: "📚 ルール: 主語が欠けている（いきなり動詞が来る）場合は、関係代名詞（which / who）の出番です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_013",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Please submit the final draft to the editor ------- you have been corresponding.",
        options: ["with whom", "to who", "who", "which"],
        correct: "with whom",
        translation: "あなたがやり取りをしてきた編集者に、最終原稿を提出してください。",
        explanation: "【🎯 出題のねらい: 前置詞＋関係代名詞】\n「前置詞 ＋ 関係代名詞」の難問です！後ろの文 you have been corresponding（やり取りしている）に着目します。「誰と」やり取りするかは correspond with a person で表します。この with が関係代名詞の前に移動してきた形なので、with whom が正解です。\n\n【🚨 700点の壁: トラップ解説】\ncorrespond が自動詞であることを知らないと、他動詞だと勘違いして who や whom を単独で入れてしまいます。「correspond with（〜とやり取りする）」という熟語知識が必須です。また、前置詞の後ろは必ず目的格（whom）になるルールも重要です。\n\n【完全消去法】\n・with whom (前置詞＋目的格): correspond with の with が移動した形で大正解。\n・to who (前置詞＋主格): 前置詞の後ろに主格の who は置けません（to whomなら可だがcorrespond toではない）。\n・who (主格): correspond は自動詞なので前置詞が必要です。\n・which (目的格): 先行詞が人（editor）なので which は不可。\n\n【🔗 必須コロケーション】\n・submit the final draft = 最終原稿を提出する\n・correspond with = 〜と連絡（やり取り）する\n\n【📚 類義語ネットワーク】\n・corresponding = communicating（コミュニケーションをとっている）",
        hint: {
            focus: "👀 着眼点: 動詞 correspond は「誰と」やり取りする際にどの前置詞を使うか？（correspond with 〜）",
            rule: "📚 ルール: correspond with（〜とやり取りする）の with が前に移動しています。前置詞の後ろの関係代名詞は whom（人）か which（物）しか来ません！"
        },
        distractors: {
            "who": {
                customMessage: "🚨 惜しい！ correspond は自動詞なので、correspond (with) someone と前置詞が必要です。with が抜けている who は不可です！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_013",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Please submit the final draft to the editor ------- requested it yesterday.",
                    options: ["whom", "whose", "who", "which"],
                    correct: "who",
                    translation: "昨日それを要求した編集者に、最終原稿を提出してください。",
                    explanation: "【🎯 出題のねらい: 主格の関係代名詞】\n空所の直後に requested（要求した）という『動詞』が来ています！先行詞 the editor（人）を主語として受ける主格の関係代名詞 who が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で前置詞なしの who を選んでしまった方、こちらのような【後ろがいきなり動詞】の構造であれば who が大正解です！関係代名詞は「後ろの文の構造（何が欠けているか）」によって主格か目的格かを判断するのが鉄則です。\n\n【完全消去法】\n・whom (目的格): 後ろには必ず主語＋動詞（S+V）が必要です。動詞に直接繋がりません。\n・whose (所有格): 後ろには必ず名詞（無冠詞）が続きます。\n・who (主格): 先行詞が人で、後ろが動詞（主語欠落）なので大正解。\n・which (関係代名詞): 先行詞が人なので不可。\n\n【🔗 必須コロケーション】\n・the editor who requested it = それを要求した編集者\n・submit the final draft = 最終原稿を提出する\n\n【📚 類義語ネットワーク】\n・requested = asked for（〜を求めた）、demanded（要求した）",
                    hint: {
                        focus: "👀 着眼点: 空所の直後が動詞「requested」であることに注目！",
                        rule: "📚 ルール: 後ろがいきなり動詞なら主格（who）。後ろがS+Vなら目的格（whom）です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_014",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The company offers a generous bonus to ------- exceeds their quarterly sales targets.",
        options: ["who", "whom", "whoever", "whomever"],
        correct: "whoever",
        translation: "会社は、四半期の売上目標を超えた人には誰にでも寛大なボーナスを提供します。",
        explanation: "【🎯 出題のねらい: 複合関係代名詞】\nto（前置詞）の後ろには名詞のカタマリが必要です。空所以降の「exceeds（超える）...」をまとめるため、「〜する人は誰でも」という意味の複合関係代名詞 whoever が入ります。whoever 自体が後ろの動詞 exceeds の主語として働きます！\n\n【🚨 700点の壁: トラップ解説】\n「前置詞(to)の後ろだから目的格の whomeverだ！」と飛びつくのが最大の罠です。whomever を入れてしまうと、直後の動詞 exceeds の「主語」がいなくなってしまいます。前置詞の後ろであっても、関係詞節の中で主語の役割を果たす場合は主格（whoever）が優先されます。\n\n【完全消去法】\n・who (疑問代名詞/関係代名詞): 先行詞がなく、名詞節を単独で作れないため不可（文脈的にも「誰が〜するか」ではなく「〜する人全員」が必要）。\n・whom (関係代名詞/疑問代名詞): 同様に先行詞がなく、さらに目的格なので不可。\n・whoever (複合関係代名詞): 「〜する人は誰でも」という名詞節を作り、主格なので大正解。\n・whomever (複合関係代名詞): 目的格のため exceeds の主語になれません。\n\n【🔗 必須コロケーション】\n・offer a generous bonus to whoever 〜 = 〜する人には誰にでも気前よくボーナスを出す\n・exceed sales targets = 売上目標を超える\n\n【📚 類義語ネットワーク】\n・whoever = anyone who（〜する人は誰でも）",
        hint: {
            focus: "👀 着眼点: 空所の後ろが動詞「exceeds」であることに注目！",
            rule: "📚 ルール: 前置詞 to の後ろでも、空所がその後の動詞の「主語」になる場合は主格（whoever）を選びます！"
        },
        distractors: {
            "whomever": {
                customMessage: "🚨 惜しい！ to の後ろなので目的格 whomever を選びたくなりますが、後ろの動詞 exceeds の「主語」が必要なので主格 whoever が正解です！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_014",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "You may assign this additional task to ------- you think is most capable.",
                    options: ["who", "whom", "whoever", "whomever"],
                    correct: "whoever",
                    translation: "あなたが最も有能だと思う人に、この追加タスクを割り当てて構いません。",
                    explanation: "【🎯 出題のねらい: 連鎖関係代名詞（複合関係詞）】\n連鎖関係代名詞と呼ばれる超難問です！一見 you think というS+Vが続いているため目的格（whomever）に見えますが、you think は「〜だとあなたが思う」という【挿入句】です。それを除くと「___ is most capable」となり、is の主語が欠けているため主格の whoever が正解です！\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で目的格（whomever）のトラップに引っかかった方は、ここでも騙されやすいです。前置詞 to の後ろであろうと、you think があろうと、最終的に「動詞（is）の主語になる」役割を持っていれば、強気に主格（whoever）を選ぶのが正解への道です。\n\n【完全消去法】\n・who (主格): 名詞節を作れないため、to の目的語になれません。\n・whom (目的格): 名詞節を作れず、主語にもなれません。\n・whoever (複合関係代名詞/主格): 名詞節を作り、is の主語となるため大正解。\n・whomever (複合関係代名詞/目的格): 動詞 is の主語になれません。\n\n【🔗 必須コロケーション】\n・assign a task to whoever 〜 = 〜する人にタスクを割り当てる\n・most capable = 最も有能な\n\n【📚 類義語ネットワーク】\n・whoever = anyone who（〜する人は誰でも）\n・capable = competent（有能な）、qualified（適格な）",
                    hint: {
                        focus: "👀 着眼点: 「you think」を取り除いて考えてみましょう！後ろは「is most capable」です。",
                        rule: "📚 ルール: S+think / S+believe などの直後に動詞が続く場合は挿入句です。動詞の主語となる主格（whoever/who）を選びます！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_015",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Management has not yet decided ------- course of action would be the most profitable.",
        options: ["what", "which", "that", "how"],
        correct: "which",
        translation: "経営陣は、どちらの行動方針が最も利益をもたらすか、まだ決定していません。",
        explanation: "【🎯 出題のねらい: 疑問形容詞】\n空所の後ろの course of action（行動方針）という名詞を修飾しつつ、名詞節を作る疑問形容詞の問題です。「いくつかある選択肢の中で『どの』方針か」を問う文脈なので、which が正解です。名詞を直接修飾して「どの〇〇」という意味を作れるのは which か what のみです。\n\n【🚨 700点の壁: トラップ解説】\ndecided の後ろだから「〜ということ（that節）」を選びたくなりますが、that は名詞（course）を直接修飾して疑問詞節を作れません（that course だと「あの行動方針」という単なる名詞句になります）。疑問形容詞 which/what の使い方を知らないとハマる罠です。\n\n【完全消去法】\n・what (疑問形容詞): 文法的には可能ですが、選択肢が限られている企業方針等の場合は which が自然です。\n・which (疑問形容詞): 名詞 course を修飾し「どの方針が」という名詞節を作り大正解。\n・that (接続詞/指示代名詞): 名詞節として繋がらず文法的に破綻します。\n・how (疑問副詞): 副詞なので後ろの名詞 course を直接修飾できません。\n\n【🔗 必須コロケーション】\n・course of action = 行動方針\n・decide which 〜 = どちらの〜かを決定する\n\n【📚 類義語ネットワーク】\n・profitable = lucrative（利益の上がる）、beneficial（有益な）",
        hint: {
            focus: "👀 着眼点: 空所の直後の名詞「course」にかかる疑問詞が必要です。「どの〜か」という意味を作ります。",
            rule: "📚 ルール: which や what は後ろの名詞を修飾して「どの名詞」「何の名詞」という塊を作ることができます（疑問形容詞）！"
        },
        distractors: {
            "that": {
                customMessage: "🚨 惜しい！ that course of action だと「あの行動方針」という単なる名詞句になり、decided の目的語となる疑問詞節（どちらの方針か）を作れません！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_015",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The director outlined the reasons ------- the project was delayed for two months.",
                    options: ["why", "which", "when", "how"],
                    correct: "why",
                    translation: "ディレクターは、プロジェクトが2ヶ月遅れた理由を説明しました。",
                    explanation: "【🎯 出題のねらい: 関係副詞 why】\n先行詞 the reasons（理由）を後ろから修飾する関係副詞を選びます。理由を修飾するのは関係副詞 why です！後ろの文 the project was delayed（プロジェクトが遅れた）は受動態の「完全な文」であるため、綺麗に繋がります。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた that は、実は the reasons that ... という形で「同格のthat」や「関係副詞の代用」として使うことは可能です。しかし、選択肢の中に純粋な関係副詞である why が存在する場合は、the reason why が圧倒的に優先されます。\n\n【完全消去法】\n・why (関係副詞): 先行詞 reason を修飾し、後ろが完全な文なので大正解。\n・which (関係代名詞): 後ろが完全な文なので、名詞の欠落を要する which は不可。\n・when (関係副詞): 先行詞が時間ではないため不可。\n・how (関係副詞): 先行詞 the way に接続しますが、the reason には繋がりません。\n\n【🔗 必須コロケーション】\n・outline the reasons why 〜 = 〜である理由を説明（概説）する\n・project was delayed = プロジェクトが遅れた\n\n【📚 類義語ネットワーク】\n・reasons why = causes for（〜の原因）",
                    hint: {
                        focus: "👀 着眼点: 先行詞が「the reasons（理由）」であることに注目！",
                        rule: "📚 ルール: 理由（reason）＋ why ＋ 完全な文、は鉄板の組み合わせです！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_016",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The supervisor requested that the report, ------- is currently in draft form, be finalized by noon.",
        options: ["which", "what", "that", "it"],
        correct: "which",
        translation: "スーパーバイザーは、現在下書き段階であるその報告書を正午までに完成させるよう求めました。",
        explanation: "【🎯 出題のねらい: 関係代名詞の非制限用法】\n「カンマ（,）」で挟まれた関係代名詞（非制限用法）の問題です！先行詞 the report（報告書）に追加情報を補足しています。カンマの後ろで that は関係代名詞として使えないという絶対ルールがあるため、which が正解です。\n\n【🚨 700点の壁: トラップ解説】\n「モノを修飾する関係代名詞は which でも that でも同じ」という基本知識だけで解こうとすると、カンマの存在を見落として that を選んでしまいます。TOEIC 700点以上を目指すなら、「カンマ（,）の後ろに that は置けない（非制限用法不可）」は絶対に覚えるべきルールです。\n\n【完全消去法】\n・which (関係代名詞): 非制限用法で先行詞（モノ）を修飾でき大正解。\n・what (先行詞を含む関係代名詞): 先行詞 the report があるため使えません。\n・that (関係代名詞): カンマ（,）の後ろでは絶対に使えません。\n・it (代名詞): 接続詞がないため、1つの文に動詞が複数（requested, is, be）になり崩壊します。\n\n【🔗 必須コロケーション】\n・currently in draft form = 現在下書きの段階で\n・be finalized by noon = 正午までに完成（最終決定）される\n\n【📚 類義語ネットワーク】\n・finalized = completed（完成された）、concluded（結末がついた）",
        hint: {
            focus: "👀 着眼点: 空所の前にある「カンマ（,）」に注目！",
            rule: "📚 ルール: カンマの後ろ（非制限用法）では、関係代名詞の that は絶対に使えません！モノの場合は which を選びます。"
        },
        distractors: {
            "that": {
                customMessage: "🚨 惜しい！ that は万能な関係代名詞ですが、カンマ（,）の後ろでは絶対に使えません。which を選びましょう！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_016",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Mr. Davis, ------- leadership has greatly improved team morale, will receive an award.",
                    options: ["who", "whom", "whose", "that"],
                    correct: "whose",
                    translation: "そのリーダーシップがチームの士気を大きく向上させたデイビス氏が、賞を受け取ります。",
                    explanation: "【🎯 出題のねらい: 関係代名詞（非制限用法・所有格）】\nカンマ（,）の後ろの非制限用法ですが、後ろに leadership（名詞）が続いており「デイビス氏のリーダーシップ」という所有の関係が成り立つため、whose が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた that はカンマの後ろでは絶対に使えません！カンマの後ろでも、whose（所有格）や whom（目的格）、which（主格/目的格/モノ）は問題なく使えます。今回は「（先行詞）の〜」という所有関係が見えるため whose の一択です。\n\n【完全消去法】\n・who (主格): 後ろに動詞が必要です。\n・whom (目的格): 後ろにS+Vが必要です。\n・whose (所有格): 「デイビス氏のリーダーシップ」という繋がりを作り大正解。\n・that (関係代名詞): カンマ（,）の後ろの非制限用法では使えません。\n\n【🔗 必須コロケーション】\n・improve team morale = チームの士気を高める\n・receive an award = 賞を受け取る\n\n【📚 類義語ネットワーク】\n・improved = enhanced（高められた）、boosted（押し上げられた）",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろの名詞「leadership」に注目！「〜の」という関係を作ります。",
                        rule: "📚 ルール: カンマの後ろでも所有格（whose）は使えます！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_017",
        type: "toeic_part5",
        timeLimit: 20,
        question: "------- much experience a candidate has, they must pass the technical assessment.",
        options: ["However", "Whatever", "Whichever", "Whenever"],
        correct: "However",
        translation: "候補者がどれほど多くの経験を持っていようとも、技術評価に合格しなければなりません。",
        explanation: "【🎯 出題のねらい: 複合関係詞】\n「However + 形容詞/副詞 + S + V（どんなに〜でも）」という複合関係副詞の譲歩構文です！後ろに much experience（多くの経験）という形容詞＋名詞の塊が続いているため、程度を強調する However が正解です。\n\n【🚨 700点の壁: トラップ解説】\n空所の後ろに名詞 experience があるから Whatever だ！と即答すると間違えます。間に much という形容詞が挟まっていることがポイントです。Whatever は名詞を修飾できますが、much（形容詞）を修飾できるのは副詞である However だけです。\n\n【完全消去法】\n・However (複合関係副詞): 副詞なので much（形容詞）を修飾でき大正解。\n・Whatever (複合関係代名詞): 名詞を修飾できますが、形容詞 much は修飾できません。\n・Whichever (複合関係代名詞): 同様に形容詞 much は修飾できません。\n・Whenever (複合関係副詞): 時間を表すため文脈に合わず、much も修飾できません。\n\n【🔗 必須コロケーション】\n・However much experience S have = Sがどれだけ多くの経験を持っていようとも\n・pass the technical assessment = 技術評価に合格する\n\n【📚 類義語ネットワーク】\n・However much = No matter how much（どれほど多く〜でも）",
        hint: {
            focus: "👀 着眼点: 空所の後ろの「much（たくさん）」という形容詞に注目！",
            rule: "📚 ルール: However は副詞なので、直後に形容詞や副詞（much / hard など）を伴って「どんなに〜でも」という意味を作れます！"
        },
        distractors: {
            "Whatever": {
                customMessage: "🚨 惜しい！ Whatever experience なら可能ですが、間に much があるため、程度を強調する副詞 However が必要です！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_017",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Please feel free to order ------- you like from the lunch menu.",
                    options: ["however", "whatever", "whichever", "whenever"],
                    correct: "whatever",
                    translation: "ランチメニューの中から、好きなものを何でも自由に注文してください。",
                    explanation: "【🎯 出題のねらい: 複合関係代名詞（目的語）】\n動詞 order（注文する）の目的語となる名詞節を作る必要があります。「あなたが好きなものは『何でも』」という意味の複合関係代名詞 whatever が正解です！\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で選んでしまった Whatever は、このように「名詞の塊」を作って動詞の目的語などになる場合に大正解となります！名詞節を作る whatever に対して、however は副詞節（どんなに〜でも）しか作れないため、動詞の目的語にはなれません。\n\n【完全消去法】\n・however (複合関係副詞): 副詞節しか作れないため、orderの目的語になれません。\n・whatever (複合関係代名詞): 「何でも」という名詞節を作り大正解。\n・whichever (複合関係代名詞): 「（決まった選択肢のうち）どちらでも」となり、文脈的に whatever の方が自然です。\n・whenever (複合関係副詞): 時間を表す副詞節しか作れません。\n\n【🔗 必須コロケーション】\n・order whatever you like = 好きなものを何でも注文する\n・feel free to do = 自由に〜する、遠慮なく〜する\n\n【📚 類義語ネットワーク】\n・whatever = anything that（〜するものは何でも）",
                    hint: {
                        focus: "👀 着眼点: order（注文する）の目的語（〜を）が欠けていることに注目！",
                        rule: "📚 ルール: whatever は名詞の塊を作れます。「何でも」という意味で他動詞の目的語にぴったりです！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_018",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The period ------- which the promotion is valid is stated clearly on the voucher.",
        options: ["in", "during", "at", "on"],
        correct: "during",
        translation: "プロモーションが有効な期間は、バウチャーに明確に記載されています。",
        explanation: "【🎯 出題のねらい: 前置詞＋関係代名詞】\n関係代名詞 which の前につく前置詞を選ぶ問題です。先行詞 The period（期間）に注目します。「その期間『の間に』プロモーションが有効である」という文脈を作りたいので、during (which) が正解です。\n\n【🚨 700点の壁: トラップ解説】\n前置詞の感覚を問う問題です。先行詞を後ろの文に当てはめてみましょう。「the promotion is valid [      ] the period」となります。「〜の期間中」と言いたい場合は during the period となるため、そのまま during が前に移動した形です。\n\n【完全消去法】\n・in (前置詞): in the period も不可能ではありませんが、期間の初めから終わりまで有効であることを示すには during が最適です。\n・during (前置詞): during the period（その期間中）という自然な繋がりになり大正解。\n・at (前置詞): at the period は不自然（at は一点を指す）。\n・on (前置詞): on は特定の日付や曜日に使います。\n\n【🔗 必須コロケーション】\n・during the period = その期間中\n・promotion is valid = プロモーションが有効である\n\n【📚 類義語ネットワーク】\n・valid = effective（有効な）、legitimate（正当な）",
        hint: {
            focus: "👀 着眼点: 先行詞「The period（期間）」と、後ろの文の「is valid（有効である）」に注目！",
            rule: "📚 ルール: 前置詞＋関係代名詞は、先行詞を後ろの文に戻した時にどの前置詞を使うかで判断します。「during the period」ですね！"
        },
        distractors: {
            "in": {
                customMessage: "🚨 惜しい！ in the period も不可能ではありませんが、ある期間の初めから終わりまで有効であることを示すには during が最適です。",
                followUpQuestion: {
                    id: "toeic_700_p5_f_018",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The exact date ------- which the shipment will arrive has not been confirmed.",
                    options: ["in", "during", "at", "on"],
                    correct: "on",
                    translation: "貨物が到着する正確な日付は確認されていません。",
                    explanation: "【🎯 出題のねらい: 前置詞＋関係代名詞（日付）】\n今度は先行詞が The exact date（正確な日付）です。「日付」を表す名詞の前に付く前置詞は on です（on July 5, on Monday など）。したがって、前置詞が移動してきた形の on which が正解です！\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた in は、月（in July）や年（in 2024）などの「広い期間」を表す際に使います。date（日付）や day（特定の曜日・日）という先行詞に対しては、ピンポイントで「その日に」を指す on を選ぶのが正しいコロケーションです。\n\n【完全消去法】\n・in (前置詞): 月や年などの広い期間に使います（in 2024 など）。\n・during (前置詞): 「〜の間ずっと」となり、特定の1日（date）には使いません。\n・at (前置詞): 時刻などの狭い一点に使います（at 3:00 PM など）。\n・on (前置詞): 日付や曜日に付く前置詞なので大正解。\n\n【🔗 必須コロケーション】\n・the exact date on which 〜 = 〜する正確な日付\n・confirm the date = 日付を確認する\n\n【📚 類義語ネットワーク】\n・exact = precise（正確な）、specific（特定の）",
                    hint: {
                        focus: "👀 着眼点: 先行詞「The exact date（日付）」に注目！",
                        rule: "📚 ルール: 日付や曜日には前置詞 on を使います。そのまま on which となります！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_019",
        type: "toeic_part5",
        timeLimit: 20,
        question: "All applicants must present two forms of identification, one of ------- must be a passport.",
        options: ["them", "those", "which", "whom"],
        correct: "which",
        translation: "すべての応募者は2つの身分証明書を提示しなければならず、そのうちの1つはパスポートでなければなりません。",
        explanation: "【🎯 出題のねらい: 数量詞＋関係代名詞】\nTOEIC 700点越えの壁、「数量詞 + of + 関係代名詞」です！カンマの前で文が完結しており、後ろに接続詞（andなど）がありません。そのため、文を繋ぐ力を持つ関係代名詞 which が必要です。「そのうちの1つ」を one of which で表します。\n\n【🚨 700点の壁: トラップ解説】\n「2つの身分証明書、そのうちの1つは…」と日本語で考えると、つい them を選んでしまいます。しかし、カンマだけで2つの文（S+V）を繋ぐことはできません（カンマスプライスという文法エラー）。文を繋ぐには「接続詞（and）」か「関係代名詞（which/whom）」が絶対に必要なのです。\n\n【完全消去法】\n・them (代名詞): もし直前に and があれば正解ですが、接続詞がないため不可。\n・those (指示代名詞): them と同様の理由で不可。\n・which (関係代名詞): 文を繋ぐ接着剤の役割を果たし、先行詞がモノなので大正解。\n・whom (関係代名詞): 先行詞が forms of identification（モノ）なので不可。\n\n【🔗 必須コロケーション】\n・forms of identification = 身分証明書（の形態）\n・one of which = そのうちの1つは\n\n【📚 類義語ネットワーク】\n・identification = ID（身分証）、credentials（資格証明書）",
        hint: {
            focus: "👀 着眼点: カンマの前後で2つの文が接続詞（and等）なしで繋がっていることに注目！",
            rule: "📚 ルール: 接続詞がない状態で文を続けるには関係代名詞が必要です！人なら whom、物なら which を使います。"
        },
        distractors: {
            "them": {
                customMessage: "🚨 惜しい！ もしカンマの直前に and があれば「and one of them」で正解ですが、接続詞がない場合は関係代名詞 which が必要です！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_019",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The company hired ten new engineers, all of ------- have extensive experience in software development.",
                    options: ["them", "those", "which", "whom"],
                    correct: "whom",
                    translation: "会社は10人の新しいエンジニアを雇い、彼らは全員ソフトウェア開発の豊富な経験を持っています。",
                    explanation: "【🎯 出題のねらい: 数量詞＋関係代名詞（人）】\n先ほどと同じ「カンマスプライス回避」の構造です！カンマの後ろで接続詞なしで文を繋ぐため関係代名詞が必要です。今回は先行詞が engineers（人）なので、人を表す目的格の関係代名詞 whom を使い「all of whom（彼らのうち全員が）」とするのが正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で選んでしまった them は、カンマの直前に and があれば（and all of them ...）大正解になります！接続詞がない場合は、文と文を接着する力を持つ関係代名詞（whom / which）でなければいけません。\n\n【完全消去法】\n・them (代名詞): 接続詞（andなど）がないため、文を繋げず不可。\n・those (指示代名詞): them と同様に文を繋ぐ接着剤の役割がありません。\n・which (関係代名詞): 文を繋げますが、先行詞が engineers（人）なので不可。\n・whom (関係代名詞): 前置詞 of の目的語になり、文も繋げるため大正解。\n\n【🔗 必須コロケーション】\n・all of whom = （人々のうち）全員が\n・extensive experience in = 〜における幅広い（豊富な）経験\n\n【📚 類義語ネットワーク】\n・extensive = comprehensive（総合的な）、broad（幅広い）",
                    hint: {
                        focus: "👀 着眼点: 先行詞が「engineers（人）」であることに注目！",
                        rule: "📚 ルール: 数量詞（all/some/many）+ of の後ろの関係代名詞は、物なら which、人なら whom になります！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_020",
        type: "toeic_part5",
        timeLimit: 20,
        question: "------- is responsible for the scheduling conflict should contact the client immediately.",
        options: ["Who", "Whoever", "Anyone", "Those"],
        correct: "Whoever",
        translation: "スケジュールの競合に責任がある人は誰でも、直ちにクライアントに連絡するべきです。",
        explanation: "【🎯 出題のねらい: 複合関係代名詞】\n空所から conflict までが大きな主語の塊（名詞節）になっています。「〜する人は誰でも」という意味で名詞節を作れる whoever が正解です！whoever 自体が単独で「Anyone who（〜する人は誰でも）」という意味を持ちます。\n\n【🚨 700点の壁: トラップ解説】\n「誰でも」という意味に釣られて Anyone を選ぶのが王道の引っかけです。Anyone is responsible... だと「誰でも責任がある」という1つの文になってしまい、後ろの should contact（動詞）と衝突して文が崩壊します。文の中に動詞が2つある場合は、関係詞や接続詞が必要です。\n\n【完全消去法】\n・Who (疑問代名詞): 「誰が〜するか」という疑問節になりますが、文脈上「〜する人は誰でも」が自然です。\n・Whoever (複合関係代名詞): 単独で名詞節を作り、後ろの文の主語になるため大正解。\n・Anyone (代名詞): Anyone を主語にするなら、後ろに関係代名詞 who が必要です。\n・Those (指示代名詞): Those who are ~ とする必要があります。\n\n【🔗 必須コロケーション】\n・be responsible for = 〜に責任がある\n・scheduling conflict = スケジュールの重複（ダブルブッキング）\n\n【📚 類義語ネットワーク】\n・whoever = anyone who（〜する人は誰でも）",
        hint: {
            focus: "👀 着眼点: 空所から conflict までが、文全体の動詞「should contact」の主語になっていることに注目！",
            rule: "📚 ルール: whoever は単独で「〜する人は誰でも（Anyone who）」という名詞の塊を作れます！"
        },
        distractors: {
            "Anyone": {
                customMessage: "🚨 惜しい！ Anyone を主語にするなら、後ろに who が必要です（Anyone who is responsible）。whoever は単独で使えます！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_020",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "We will offer a full refund to ------- returns the defective product within 30 days.",
                    options: ["anyone", "whomever", "whoever", "those"],
                    correct: "whoever",
                    translation: "30日以内に不良品を返品した方には、どなたでも全額返金いたします。",
                    explanation: "【🎯 出題のねらい: 複合関係代名詞（主格）】\n前置詞 to の目的語となる名詞節を作ります。「〜する人は誰でも」なので whoever です。to の後ろなので whomever を選びたくなりますが、空所は後ろの動詞 returns の「主語」として働くため主格の whoever が正解です！\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた anyone は、後ろに who（関係代名詞）を伴えば「anyone who returns...」として大正解になります。しかし単独で使うことはできず、1語で「〜する人は誰でも（anyone who）」の役割を果たす whoever が唯一の正解となります。\n\n【完全消去法】\n・anyone (代名詞): 後ろに関係代名詞 who が必要です。\n・whomever (複合関係代名詞/目的格): 動詞 returns の主語になれません。\n・whoever (複合関係代名詞/主格): 単独で名詞節を作り、主語として働くため大正解。\n・those (指示代名詞): those who return... と複数形にする必要があります。\n\n【🔗 必須コロケーション】\n・offer a full refund to whoever 〜 = 〜する方には誰にでも全額返金を提供する\n・defective product = 不良品\n\n【📚 類義語ネットワーク】\n・whoever = anyone who（〜する人は誰でも）\n・defective = faulty（欠陥のある）、flawed（傷のある）",
                    hint: {
                        focus: "👀 着眼点: 空所の直後が動詞「returns」であることに注目！",
                        rule: "📚 ルール: 前置詞の後ろでも、直後が動詞なら主格（whoever）を選びます！"
                    }
                }
            }
        }
    },
    // ============================================================
    // --- Theme 3: ビジネス・コロケーションと多義語の罠 (Collocations & Polysemy) (21-30) ---
    // ============================================================
    {
        id: "toeic_700_p5_021",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The customer service representative promised to ------- the issue as soon as possible.",
        options: ["speak", "address", "call", "make"],
        correct: "address",
        translation: "カスタマーサービスの担当者は、できるだけ早くその問題に対処すると約束しました。",
        explanation: "【🎯 出題のねらい: 語彙・多義語】\nTOEIC頻出の多義語・コロケーションです！address には「演説する/宛名を書く」の他に、問題などに「対処する、取り組む」という意味があります。address the issue（問題に対処する）は必須の組み合わせです。\n\n【🚨 700点の壁: トラップ解説】\naddress を「住所」や「演説する」という基本イメージだけで捉えていると解けない問題です。ビジネスでは「課題に住所（宛名）を書いて向き合う」＝「対処する」という意味で頻繁に使われます。\n\n【完全消去法】\n・speak (動詞の原形): 自動詞なので speak to/about が必要で不可。\n・address (動詞の原形): the issue を直接目的語にとり「〜に対処する」となり大正解。\n・call (動詞の原形): 問題を呼ぶ、となってしまい文脈に合いません。\n・make (動詞の原形): make the issue だと問題を「作る（引き起こす）」ことになり不自然。\n\n【🔗 必須コロケーション】\n・address the issue/problem = 問題に対処する\n・as soon as possible = できるだけ早く\n\n【📚 類義語ネットワーク】\n・address = deal with（〜に対処する）、tackle（〜に取り組む）",
        hint: {
            focus: "👀 着眼点: 目的語が「the issue（問題）」であることに注目！",
            rule: "📚 ルール: 「問題（issue/problem）に対処する」は address を使います！deal with と同じ意味です。"
        },
        distractors: {
            "speak": {
                customMessage: "🚨 惜しい！ speak は自動詞なので、問題について話すなら speak about the issue となります。直接目的語をとるなら address が正解！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_021",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The new manager was hired specifically to ------- the declining sales in the European region.",
                    options: ["solve", "reverse", "direct", "address"],
                    correct: "reverse",
                    translation: "新しいマネージャーは、ヨーロッパ地域での売上減少を回復させる（逆転させる）ために特別に雇われました。",
                    explanation: "【🎯 出題のねらい: 動詞と目的語の相性】\ndeclining sales（売上の減少）というネガティブな状況をどうするか、という文脈です。「低下を逆転させる（回復させる）」という意味のコロケーション reverse the decline/sales が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた speak 等に続き、ここでは solve の罠があります！日本語では「売上低下を『解決する』」と言えますが、英語の solve は problem（問題）や mystery（謎）などにしか使えません。売上などの数値・傾向を上向かせる場合は reverse（逆転させる）を使います。\n\n【完全消去法】\n・solve (動詞の原形): problem などには使えますが、sales には使えません。\n・reverse (動詞の原形): 低下などのネガティブな傾向を「逆転させる」となり大正解。\n・direct (動詞の原形): 「指揮する、向ける」なので文脈に合いません。\n・address (動詞の原形): 今回の目的語 declining sales よりも issue に結びつきやすいです。\n\n【🔗 必須コロケーション】\n・reverse the declining sales = 売上低下を回復させる\n・hired specifically to do = 〜するために特別に雇われた\n\n【📚 類義語ネットワーク】\n・reverse = turn around（〜を好転させる）",
                    hint: {
                        focus: "👀 着眼点: 目的語が「the declining sales（売上減少）」であることに注目！",
                        rule: "📚 ルール: 売上や傾向（trend）を「逆転させる/好転させる」には reverse を使います！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_022",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Ms. Tanaka will ------- responsibility for the project while the director is on leave.",
        options: ["take", "assume", "make", "get"],
        correct: "assume",
        translation: "ディレクターの休暇中は、田中さんがプロジェクトの責任を引き受けます。",
        explanation: "【🎯 出題のねらい: 語彙・多義語】\n多義語 assume の罠です！assume には「推測する・思い込む」の他に、責任や役職を「引き受ける、就任する」という重要意味があります。assume responsibility（責任を引き受ける）は、take responsibility と同じ意味でよりフォーマルなTOEIC頻出コロケーションです！\n\n【🚨 700点の壁: トラップ解説】\nassume を「仮定する」という意味しか知らないと全く解けない問題です。ビジネスシーンで assume responsibility や assume the position という表現が出たら「責任・役職を背負う（引き受ける）」と即座に変換できるようにしましょう。\n\n【完全消去法】\n・take (動詞の原形): take responsibility も可能ですが、よりビジネス・フォーマルな assume がTOEICでは正解になりやすい（※今回は両方入れていますが assume を優先）。\n・assume (動詞の原形): 責任を引き受ける、という最強のコロケーションで大正解。\n・make (動詞の原形): make responsibility は不自然。\n・get (動詞の原形): 責任をgetする、とは言いません。\n\n【🔗 必須コロケーション】\n・assume responsibility = 責任を引き受ける\n・while someone is on leave = 誰かが休暇中に\n\n【📚 類義語ネットワーク】\n・assume = take on（〜を引き受ける）、undertake（〜を請け負う）",
        hint: {
            focus: "👀 着眼点: 目的語の「responsibility（責任）」との組み合わせ！",
            rule: "📚 ルール: assume responsibility（責任を引き受ける） / assume the position（役職に就く）は必須表現です！"
        },
        distractors: {
            "take": {
                customMessage: "🚨 惜しい！ take responsibility も正解になり得ますが、TOEIC 700点以上ではよりフォーマルな assume responsibility が頻出かつ優先されます（問題では両方出た場合 assume がビジネス文脈で好まれます。※この問題では難易度調整のため両方入れていますが assume を選んでください！）",
                followUpQuestion: {
                    id: "toeic_700_p5_f_022",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "We cannot ------- that the budget will be approved without any modifications.",
                    options: ["take", "assume", "make", "get"],
                    correct: "assume",
                    translation: "予算が何の修正もなしに承認されると（勝手に）思い込むことはできません。",
                    explanation: "【🎯 出題のねらい: 語彙・多義語の別義】\n今度は assume のもう一つの意味「〜だと思い込む、推測する」の使い方です。assume that S+V（〜だと想定する）の形で使われます。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた take（引き受ける）とは全く違う、assume のもう一つの顔です。ビジネスにおいて「根拠なく勝手に思い込む（＝だから危険だ）」という文脈でよく登場します。assume responsibility（引き受ける）と assume that（想定する）の両方をマスターしましょう。\n\n【完全消去法】\n・take (動詞の原形): take that S+V という使い方はしません。\n・assume (動詞の原形): assume that S+V で「〜と想定する」となり大正解。\n・make (動詞の原形): make sure that なら可能ですが単独では不可。\n・get (動詞の原形): get that とは言いません（口語での I get that を除く）。\n\n【🔗 必須コロケーション】\n・assume that 〜 = 〜だと想定する、思い込む\n・without any modifications = 何の修正もなしに\n\n【📚 類義語ネットワーク】\n・assume = presume（推定する）、suppose（〜だと思う）",
                    hint: {
                        focus: "👀 着眼点: 後ろに「that節（〜ということ）」が続いていることに注目！",
                        rule: "📚 ルール: assume that 〜 は「〜だと想定する/思い込む」という意味になります！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_023",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The safety guidelines must be strictly ------- at all times while on the factory floor.",
        options: ["observed", "watched", "looked", "noticed"],
        correct: "observed",
        translation: "工場内では、安全ガイドラインが常に厳格に遵守されなければなりません。",
        explanation: "【🎯 出題のねらい: 語彙・多義語】\n多義語 observe の罠です！observe には「観察する」の他に、法律や規則などを「遵守する（守る）」という意味があります。The guidelines must be observed（ガイドラインは遵守されなければならない）という受動態の文です。\n\n【🚨 700点の壁: トラップ解説】\nobserve を「観察する」としか覚えていないと「ガイドラインが観察される？」と混乱してしまいます。ルールや法律などが目的語（または受動態の主語）に来た場合は「ルールを見る＝目を離さず守る＝遵守する」と解釈します。\n\n【完全消去法】\n・observed (過去分詞): 規則が「遵守される」という受動態で大正解。\n・watched (過去分詞): 単に「見られる」という意味で、規則を守る意味はありません。\n・looked (過去分詞): look at などの前置詞がなく不可。\n・noticed (過去分詞): ガイドラインが「気づかれる」では文脈が通りません。\n\n【🔗 必須コロケーション】\n・observe the guidelines = ガイドラインを遵守する\n・strictly observed = 厳格に遵守される\n\n【📚 類義語ネットワーク】\n・observe = follow（〜に従う）、comply with（〜を遵守する）",
        hint: {
            focus: "👀 着眼点: 主語が「safety guidelines（安全ガイドライン）」であることに注目！",
            rule: "📚 ルール: observe the rules/guidelines（規則を遵守する）は follow や comply with と同じ意味の超重要表現です！"
        },
        distractors: {
            "watched": {
                customMessage: "🚨 惜しい！ watched は単に「見られる」という意味です。ガイドライン（規則）を「遵守する」という意味を持つ observed が正解です！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_023",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "All contractors are required to ------- with the new environmental regulations.",
                    options: ["observe", "follow", "comply", "adhere"],
                    correct: "comply",
                    translation: "すべての請負業者は、新しい環境規制を遵守することが求められています。",
                    explanation: "【🎯 出題のねらい: 語彙・前置詞の相性】\n規則を守るシリーズです！空所の直後の前置詞 with が最大のヒントです。「〜を遵守する」という意味で with を伴う comply with が正解です！\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた watched のように意味で選ぼうとすると、選択肢が全部「守る」系に見えてしまいます。空所の後ろの【前置詞の有無と種類】で機械的に判別するのがTOEICの鉄則です。comply は with、adhere は to がセットになります。\n\n【完全消去法】\n・observe (動詞の原形): 他動詞なので with は不要（直接目的語をとる）。\n・follow (動詞の原形): 他動詞なので with は不要。\n・comply (動詞の原形): comply with で「〜を遵守する」となり大正解。\n・adhere (動詞の原形): adhere to 〜 の形をとるため不可。\n\n【🔗 必須コロケーション】\n・comply with regulations = 規制を遵守する\n・be required to do = 〜することが求められる\n\n【📚 類義語ネットワーク】\n・comply with = abide by（〜に従う）、adhere to（〜を固守する）",
                    hint: {
                        focus: "👀 着眼点: 空所の直後の前置詞「with」に注目！",
                        rule: "📚 ルール: 「遵守する」の使い分け → comply with / adhere to / abide by / follow(他動詞) / observe(他動詞)。前置詞で決まります！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_024",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The software update will be installed automatically, ------- users to restart their computers.",
        options: ["making", "letting", "prompting", "suggesting"],
        correct: "prompting",
        translation: "ソフトウェアの更新は自動的にインストールされ、ユーザーにコンピューターの再起動を促します。",
        explanation: "【🎯 出題のねらい: 動詞の語法】\n「動詞 + O + to do（Oに〜するよう促す）」のコロケーションです。分詞構文として使われており、prompt users to restart（ユーザーに再起動を促す）が正解です。\n\n【🚨 700点の壁: トラップ解説】\n意味だけで考えると「〜させる」という意味の make や let を選びたくなりますが、後ろの to restart に注目してください。使役動詞（make/let/have）は原形不定詞（toがない形）をとるため、後ろに to がある時点で即除外できます。\n\n【完全消去法】\n・making (現在分詞): 使役動詞なので、to なしの making users restart となるべき。\n・letting (現在分詞): 同様に、to なしの letting users restart となるべき。\n・prompting (現在分詞): prompt O to do（Oに〜するよう促す）の形で大正解。\n・suggesting (現在分詞): suggest 人 to do という形は存在しません。\n\n【🔗 必須コロケーション】\n・prompt someone to do = 人に〜するよう促す\n・install automatically = 自動的にインストールされる\n\n【📚 類義語ネットワーク】\n・prompt = encourage（〜を促す）、urge（〜を強く促す）",
        hint: {
            focus: "👀 着眼点: 後ろの構造「users to restart」に注目！",
            rule: "📚 ルール: prompt 人 to do（人に〜するよう促す）！make / let / have は to を伴わず原形が続きます。"
        },
        distractors: {
            "making": {
                customMessage: "🚨 惜しい！ making を使うなら「making users restart」（to が不要）となります。to do を導ける prompting が正解です！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_024",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The severe weather conditions ------- the organizers to cancel the outdoor concert.",
                    options: ["made", "let", "forced", "had"],
                    correct: "forced",
                    translation: "悪天候のため、主催者は野外コンサートをキャンセルせざるを得ませんでした。",
                    explanation: "【🎯 出題のねらい: 動詞の語法・使役】\n先ほどと同じ「動詞 + O + to do」の構造です。forced the organizers to cancel（主催者にキャンセルを強いた＝やむを得ず〜させた）が正解です！\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で making を選んでしまった方は、ここでの made, let, had にも要注意です！これらはすべて「使役動詞」と呼ばれ、後ろには必ず原形不定詞（toがない動詞の原形）が続きます。空所の後ろに to cancel と「to」がある時点で、使役動詞はすべて秒殺で消去できます。\n\n【完全消去法】\n・made (過去形): 使役動詞なので to は不要（made O cancel）。\n・let (過去形): 使役動詞なので to は不要（let O cancel）。\n・forced (過去形): force O to do（Oに〜するよう強いる）の形で大正解。\n・had (過去形): 使役動詞なので to は不要（had O cancel）。\n\n【🔗 必須コロケーション】\n・force O to cancel = Oにキャンセルを余儀なくさせる\n・severe weather conditions = 悪天候\n\n【📚 類義語ネットワーク】\n・force = compel（無理に〜させる）",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろが「the organizers to cancel」と、to不定詞になっていることに注目！",
                        rule: "📚 ルール: force 人 to do（人に〜することを強いる）。使役動詞（make/have/let）は to を使いません！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_025",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Our consultants provide ------- tailored solutions to meet each client's specific needs.",
        options: ["highly", "strongly", "deeply", "heavily"],
        correct: "highly",
        translation: "当社のコンサルタントは、各クライアントの特定のニーズを満たすために、高度にカスタマイズされたソリューションを提供します。",
        explanation: "【🎯 出題のねらい: 語彙・副詞のコロケーション】\n副詞と形容詞のコロケーション（相性）問題です！tailored（カスタマイズされた、あつらえの）を修飾する副詞として、highly tailored（高度にカスタマイズされた）がビジネスで最も自然な組み合わせ（正解）です。\n\n【🚨 700点の壁: トラップ解説】\n日本語の「強く/重く」に引きずられると失敗します。専門性、成功、評価などが「高い・すごい」と言いたい場合、ビジネス英語では strongly ではなく highly を多用します（例: highly successful, highly recommended）。\n\n【完全消去法】\n・highly (副詞): tailored（特注の）という専門性の高さを強調し大正解。\n・strongly (副詞): recommend（強く勧める）などには使いますが、tailoredの修飾は不自然。\n・deeply (副詞): 感情（deeply moved）などに使います。\n・heavily (副詞): 負担や依存（heavily rely on）などに使います。\n\n【🔗 必須コロケーション】\n・highly tailored solutions = 高度にカスタマイズされたソリューション\n・meet specific needs = 特定のニーズを満たす\n\n【📚 類義語ネットワーク】\n・tailored = customized（カスタマイズされた）、personalized（個別化された）",
        hint: {
            focus: "👀 着眼点: 後ろの「tailored（カスタマイズされた）」と相性の良い副詞を選ぶ！",
            rule: "📚 ルール: highly は「高度に、非常に」という意味で、highly successful / highly recommended などポジティブな評価や専門性を強調する際によく使われます！"
        },
        distractors: {
            "strongly": {
                customMessage: "🚨 惜しい！ strongly は「強く勧める（strongly recommend）」などには使いますが、tailored（カスタマイズされた）の程度を表すには highly が自然です！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_025",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The new tax regulations will ------- impact small businesses in the retail sector.",
                    options: ["highly", "strongly", "deeply", "heavily"],
                    correct: "heavily",
                    translation: "新しい税制は、小売業の中小企業に大きな（重い）影響を与えるでしょう。",
                    explanation: "【🎯 出題のねらい: 語彙・副詞のコロケーション】\n今度は impact（影響を与える）を修飾する副詞です！税金や負担、ネガティブな影響などが「重くのしかかる」という文脈では、heavily impact（大きく影響する）が頻出のコロケーションです。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた strongly（強く）は、ポジティブな推奨（strongly recommend）などには使いますが、「影響（impact）」や「依存（rely）」に対しては heavily を使います。また、先ほどの正解だった highly は「高度に（専門的）」という意味なので impact には使いません。\n\n【完全消去法】\n・highly (副詞): 専門性や評価の高さを表すため impact には不可。\n・strongly (副詞): 意見や推奨の強さを表すため不可。\n・deeply (副詞): 感情や思考の深さを表すため不可。\n・heavily (副詞): 「重く、大きく（影響する）」というコロケーションで大正解。\n\n【🔗 必須コロケーション】\n・heavily impact = 大きく影響を与える\n・heavily rely on = 〜に大きく依存する\n\n【📚 類義語ネットワーク】\n・heavily = significantly（著しく）、severely（厳しく）",
                    hint: {
                        focus: "👀 着眼点: 動詞「impact（影響を与える）」と相性の良い副詞を選ぶ！",
                        rule: "📚 ルール: 負担・税金・影響などが「大きい/重い」場合は heavily を使います！heavily rely on（〜に大きく依存する）も頻出です。"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_026",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Please ensure that your travel expenses do not ------- the daily allowance of $150.",
        options: ["exceed", "expand", "extend", "excel"],
        correct: "exceed",
        translation: "出張経費が1日あたりの手当150ドルを超えないようにしてください。",
        explanation: "【🎯 出題のねらい: 語彙・似たスペルの罠】\nex- で始まる似た単語の罠です！「（制限や数値を）超える、上回る」という意味の exceed が正解です。\n\n【🚨 700点の壁: トラップ解説】\nexceed, expand, extend はTOEICの鉄板引っかけトリオです。「全部なんか『広がる・超える』系の意味だったな…」という曖昧な記憶だと確実に落とします。目的語（今回は金額）との相性でピンポイントに撃ち抜きましょう。\n\n【完全消去法】\n・exceed (動詞): 制限・数値などを「超える」という意味で大正解。\n・expand (動詞): 規模・事業などを「拡大する」なので金額には不可。\n・extend (動詞): 期間・締め切りなどを「延長する」なので金額には不可。\n・excel (動詞): 人の能力が「秀でている」という意味なので不可。\n\n【🔗 必須コロケーション】\n・exceed the daily allowance = 1日あたりの手当（上限）を超える\n・exceed expectations = 期待を上回る\n\n【📚 類義語ネットワーク】\n・exceed = go beyond（〜を超える）、surpass（〜を上回る）",
        hint: {
            focus: "👀 着眼点: 目的語の「the daily allowance（1日あたりの手当＝金額）」に注目！",
            rule: "📚 ルール: 数値・制限・期待などを「上回る/超える」場合は exceed を使います！（例: exceed expectations = 期待を上回る）"
        },
        distractors: {
            "extend": {
                customMessage: "🚨 惜しい！ extend は「期間を延長する（extend the deadline）」などに使います。金額などの上限を「超える」場合は exceed です！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_026",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The company plans to ------- its operations into the South American market next year.",
                    options: ["exceed", "expand", "extend", "excel"],
                    correct: "expand",
                    translation: "同社は来年、南米市場へ事業を拡大する計画です。",
                    explanation: "【🎯 出題のねらい: 動詞と目的語の相性】\n今度は目的語が operations（事業、業務）で、後ろに into the market（市場へ）と続いています。事業や規模を「拡大する」という意味の expand が正解です！\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた extend（期間を延長する）や、exceed（数値を超える）との使い分けです！対象が「事業・規模・店舗網など」であれば、空間的に広げていくイメージの expand（拡大する）が唯一の大正解となります。\n\n【完全消去法】\n・exceed (動詞): 数値や上限を「超える」ので不可。\n・expand (動詞): 事業や規模を「拡大する」という意味で大正解。\n・extend (動詞): 期間や締め切りを「延長する」なので不可。\n・excel (動詞): 人の能力が秀でているという意味なので不可。\n\n【🔗 必須コロケーション】\n・expand operations into = 事業を〜へ拡大する\n・South American market = 南米市場\n\n【📚 類義語ネットワーク】\n・expand = grow（〜を成長させる）、broaden（〜を広げる）",
                    hint: {
                        focus: "👀 着眼点: 目的語「its operations（事業）」と「into the market（市場へ）」に注目！",
                        rule: "📚 ルール: 事業・規模・店舗網などを「広げる/拡大する」場合は expand を使います！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_027",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The board of directors ------- a unanimous decision to acquire the competing firm.",
        options: ["did", "reached", "took", "put"],
        correct: "reached",
        translation: "取締役会は、競合会社を買収するという満場一致の決定に至りました。",
        explanation: "【🎯 出題のねらい: 動詞のコロケーション】\ndecision（決定）と結びつく動詞のコロケーションです！「決定を下す」は make a decision ですが、今回は選択肢に make がありません。「（議論の末に）決定に達する、至る」という意味の reach a decision が正解です。\n\n【🚨 700点の壁: トラップ解説】\n「〜する」を何でも do や take で済ませる癖がついていると解けません。「決定を下す」は make a decision、または「結論・決定に達する」という reach a decision / come to a decision がTOEICの絶対的ルールです。\n\n【完全消去法】\n・did (過去形): do a decision とは言いません。\n・reached (過去形): reach a decision（決定に達する）の形で大正解。\n・took (過去形): take a decision は一部地域で使われますが、TOEICでは reach や make が正解になります。\n・put (過去形): put a decision とは言いません。\n\n【🔗 必須コロケーション】\n・reach a decision = 決定に達する\n・unanimous decision = 満場一致の決定\n\n【📚 類義語ネットワーク】\n・reach a decision = come to a decision（決定に至る）",
        hint: {
            focus: "👀 着眼点: 目的語の「a decision（決定）」と相性の良い動詞を探す！",
            rule: "📚 ルール: 決定を下す ＝ make a decision / reach a decision / come to a decision。この3パターンのコロケーションを覚えましょう！"
        },
        distractors: {
            "did": {
                customMessage: "🚨 惜しい！ did a decision とは言いません。決定は make または reach を使います！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_027",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "After reviewing the evidence, the jury ------- to the conclusion that the defendant was innocent.",
                    options: ["arrived", "reached", "came", "made"],
                    correct: "came",
                    translation: "証拠を検討した後、陪審員は被告が無罪であるという結論に達しました。",
                    explanation: "【🎯 出題のねらい: 動詞と前置詞の相性】\n「結論に達する」のコロケーションです！後ろに前置詞の to があるのが最大のヒントです。「結論に至る」という意味の熟語 come to a conclusion が正解です！\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた did（do）に続き、ここでも動詞選びの罠です。結論（conclusion）や決定（decision）に至る際、to がある場合は come、at がある場合は arrive、前置詞がない場合は reach（他動詞）を使います。\n\n【完全消去法】\n・arrived (過去形): 前置詞 at が必要（arrive at a conclusion）。\n・reached (過去形): 他動詞なので前置詞は不要（reach a conclusion）。\n・came (過去形): come to a conclusion の形で大正解。\n・made (過去形): make a conclusion とは通常言いません（make a decision は可）。\n\n【🔗 必須コロケーション】\n・come to the conclusion that 〜 = 〜という結論に達する\n・defendant was innocent = 被告は無罪であった\n\n【📚 類義語ネットワーク】\n・come to a conclusion = reach a conclusion（結論に至る）",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろの前置詞「to」に注目！",
                        rule: "📚 ルール: come to / arrive at / reach(他動詞)。後ろの前置詞の有無で正解が決まります！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_028",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The manager ------- the importance of meeting the project deadline without fail.",
        options: ["emphasized", "insisted", "persuaded", "convinced"],
        correct: "emphasized",
        translation: "マネージャーは、プロジェクトの締め切りを必ず守ることの重要性を強調しました。",
        explanation: "【🎯 出題のねらい: 動詞の語法・目的語】\n他動詞の使い方の罠です！「重要性を強調する」という意味で、the importance を直接目的語にとれる emphasized が正解です。\n\n【🚨 700点の壁: トラップ解説】\n「説得した（persuaded）」などを意味で選んでしまう罠です。persuade や convince は「人」を目的語にとる動詞（persuade 人 to do等）です。「重要性（モノ）」を直接後ろに置くことはできません。動詞が「人」と「モノ」どちらを目的語にとるかの区別が700点の壁です。\n\n【完全消去法】\n・emphasized (過去形): importance（重要性）を直接目的語にとり大正解。\n・insisted (過去形): 自動詞なので insist on the importance と on が必要。\n・persuaded (過去形): 「人」を目的語にとるため不可。\n・convinced (過去形): 「人」を目的語にとるため不可。\n\n【🔗 必須コロケーション】\n・emphasize the importance of = 〜の重要性を強調する\n・without fail = 必ず、間違いなく\n\n【📚 類義語ネットワーク】\n・emphasize = stress（〜を強調する）、highlight（〜を目立たせる）",
        hint: {
            focus: "👀 着眼点: 空所の直後の目的語が「the importance（重要性・モノ）」であることに注目！",
            rule: "📚 ルール: persuade / convince は「人」を目的語にとる動詞です。モノを強調するのは emphasize や stress です！"
        },
        distractors: {
            "insisted": {
                customMessage: "🚨 惜しい！ insist は自動詞なので insist on the importance と on が必要です。直接目的語をとる emphasize が正解！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_028",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The sales representative successfully ------- the client to upgrade their subscription plan.",
                    options: ["emphasized", "insisted", "persuaded", "suggested"],
                    correct: "persuaded",
                    translation: "営業担当者は、クライアントにサブスクリプションプランをアップグレードするよう説得することに成功しました。",
                    explanation: "【🎯 出題のねらい: 動詞の語法・目的語】\n「動詞 + 人 + to do」の形です！「人（クライアント）を説得して〜させる」という意味の persuaded が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた insist に続き、ここでは suggest の罠があります！suggest 人 to do と言いたくなりますが、英語にこの形は存在しません（正しくは suggest that 人 do）。「人 + to do」をとれるのは persuade（説得する）や convince（納得させる）などの特定動詞です。\n\n【完全消去法】\n・emphasized (過去形): 人を目的語にとりません（モノを強調する）。\n・insisted (過去形): 人を目的語にとりません。\n・persuaded (過去形): persuade 人 to do（人を説得して〜させる）で大正解。\n・suggested (過去形): suggest 人 to do という形は存在しません。\n\n【🔗 必須コロケーション】\n・persuade the client to do = クライアントを説得して〜させる\n・upgrade a plan = プランをアップグレードする\n\n【📚 類義語ネットワーク】\n・persuaded = convinced（納得させた）",
                    hint: {
                        focus: "👀 着眼点: 後ろが「the client（人） + to upgrade（to do）」の形になっていることに注目！",
                        rule: "📚 ルール: persuade 人 to do（人を説得して〜させる）、convince 人 to do（人を納得させて〜させる）。人が目的語に来る動詞を押さえましょう！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_029",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Please note that the schedule is ------- to change depending on weather conditions.",
        options: ["subject", "object", "susceptible", "likely"],
        correct: "subject",
        translation: "天候条件によっては、スケジュールが変更される可能性があることにご留意ください。",
        explanation: "【🎯 出題のねらい: 語彙・頻出熟語】\nTOEIC最強の頻出コロケーション「be subject to 名詞（〜の対象となる、〜される可能性がある）」です！ここでは change（変更という名詞）を伴い「変更される可能性がある」という意味になります。subject が正解です。\n\n【🚨 700点の壁: トラップ解説】\n日本語の「〜する可能性が高い」に釣られて likely を選ぶと撃沈します。likely は be likely to do（動詞の原形）の形をとります。この問題の change は動詞ではなく「名詞」であり、be subject to 名詞（変更の対象となる）という熟語が成立します。\n\n【完全消去法】\n・subject (形容詞): be subject to 名詞 で「〜の対象となる」となり大正解。\n・object (動詞/名詞): object to（〜に反対する）は自動詞なので be object to とは言いません。\n・susceptible (形容詞): 感染などに「かかりやすい」で、文脈に合いません。\n・likely (形容詞): be likely to do（動詞原形）となるべきなので不可。\n\n【🔗 必須コロケーション】\n・be subject to change = 変更される可能性がある\n・depending on weather conditions = 天候条件によって\n\n【📚 類義語ネットワーク】\n・subject to change = liable to change（変更されやすい）",
        hint: {
            focus: "👀 着眼点: 「be ___ to change（名詞）」の形に注目！",
            rule: "📚 ルール: be subject to + 名詞（変更などの対象になりやすい）は、お知らせや契約書で頻出する超重要表現です！"
        },
        distractors: {
            "likely": {
                customMessage: "🚨 惜しい！ likely は be likely to do（動詞の原形）の形をとります。この change は名詞（変更）なので、be subject to 名詞 を使います！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_029",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "All passengers are ------- to a security screening before boarding the aircraft.",
                    options: ["subject", "object", "susceptible", "likely"],
                    correct: "subject",
                    translation: "すべての乗客は、航空機に搭乗する前に保安検査の対象となります（検査を受けなければなりません）。",
                    explanation: "【🎯 出題のねらい: 語彙・頻出熟語】\nこちらも同じ「be subject to 名詞」の熟語です！「a security screening（保安検査）」の『対象となる＝受けなければならない』という意味で subject が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた likely は「〜する可能性が高い（to do）」という意味でしたね。be subject to 名詞 という熟語は、先ほどの「変更の対象（subject to change）」と、今回の「検査・承認の対象（subject to approval/screening）」の2大パターンでTOEICに頻出します。丸暗記必須です。\n\n【完全消去法】\n・subject (形容詞): be subject to 名詞 で「〜の対象となる」となり大正解。\n・object (動詞/名詞): be object to という使い方はしません。\n・susceptible (形容詞): 病気などに「かかりやすい」という意味で不自然。\n・likely (形容詞): be likely to do（動詞原形）となるため不可。\n\n【🔗 必須コロケーション】\n・be subject to a security screening = 保安検査の対象となる\n・before boarding = 搭乗する前に\n\n【📚 類義語ネットワーク】\n・subject to = required to undergo（〜を受けることが求められる）",
                    hint: {
                        focus: "👀 着眼点: 後ろが「to a security screening（名詞）」であることに注目！",
                        rule: "📚 ルール: be subject to + 名詞（〜の対象となる、〜を受ける必要がある）。丸暗記必須の表現です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_030",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The newly appointed CEO has a ------- background in international finance.",
        options: ["solid", "hard", "heavy", "stiff"],
        correct: "solid",
        translation: "新しく就任したCEOは、国際金融における確固たる（しっかりした）経歴を持っています。",
        explanation: "【🎯 出題のねらい: 形容詞のコロケーション】\nbackground（経歴、背景）を修飾する形容詞のコロケーションです！「しっかりした経歴、確かな実績」を表す際は solid background が正解です。\n\n【🚨 700点の壁: トラップ解説】\nsolid を「固体の、硬い」という物理的な意味でしか覚えていないと選べない問題です。ビジネス英語において solid は「確固たる、信頼できる、しっかりした」という極めてポジティブな意味で多用されます（solid evidence, solid reputationなど）。\n\n【完全消去法】\n・solid (形容詞): 経歴や実績が「確かな、しっかりした」という意味になり大正解。\n・hard (形容詞): 物理的な硬さや困難さを表すため、経歴には使いません。\n・heavy (形容詞): 物理的な重さなどを表すため不可。\n・stiff (形容詞): 筋肉などが「凝った」、競争が「激しい」などに使います。\n\n【🔗 必須コロケーション】\n・solid background in = 〜における確固たる経歴（実績）\n・newly appointed = 新たに任命（就任）された\n\n【📚 類義語ネットワーク】\n・solid = strong（強力な）、extensive（幅広い）",
        hint: {
            focus: "👀 着眼点: 名詞「background（経歴）」と相性の良い形容詞を選ぶ！",
            rule: "📚 ルール: solid background（確かな経歴）、solid evidence（確実な証拠）、solid reputation（確固たる評判）など、solid はビジネスで「信頼できる」という意味で多用されます！"
        },
        distractors: {
            "hard": {
                customMessage: "🚨 惜しい！ hard は物理的な固さや困難さを表します。実績や経歴が「しっかりしている」場合は solid を使います！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_030",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The company's decision was based on ------- evidence gathered from consumer surveys.",
                    options: ["solid", "hard", "heavy", "stiff"],
                    correct: "solid",
                    translation: "会社の決定は、消費者アンケートから収集された確固たる（信頼できる）証拠に基づいていました。",
                    explanation: "【🎯 出題のねらい: 形容詞のコロケーション】\n今度は evidence（証拠）を修飾する形容詞です！先ほどと同様に「信頼できる、ゆるぎない」という意味の solid evidence が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で選んでしまった hard は、hard evidence（動かぬ証拠）という表現で日常的には使われますが、TOEIC のビジネス文脈において「確かな証拠・実績」と言いたい場合は、よりフォーマルでポジティブな響きを持つ solid を使うのが王道です。solid background / solid evidence はセットで覚えましょう。\n\n【完全消去法】\n・solid (形容詞): 証拠が「確固たる、信頼できる」という意味になり大正解。\n・hard (形容詞): hard evidence も可能ですが、よりTOEIC的な solid がベストアンサー。\n・heavy (形容詞): 物理的な重さを表すため証拠には使いません。\n・stiff (形容詞): 競争などが「激しい」などに使うため不可。\n\n【🔗 必須コロケーション】\n・solid evidence = 確固たる証拠\n・gathered from = 〜から集められた\n\n【📚 類義語ネットワーク】\n・solid = concrete（具体的な）、reliable（信頼できる）",
                    hint: {
                        focus: "👀 着眼点: 名詞「evidence（証拠）」を修飾する！",
                        rule: "📚 ルール: solid evidence / solid foundation（強固な基盤）など、抽象的な概念が「しっかりしている」ことには solid が大活躍します！"
                    }
                }
            }
        }
    },
    // ============================================================
    // --- Theme 4: 接続副詞と複合前置詞の罠 (Conjunctive Adverbs & Prepositions) (31-40) ---
    // ============================================================
    {
        id: "toeic_700_p5_031",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The marketing budget was reduced by 20 percent; -------, the team still managed to launch a successful campaign.",
        options: ["nevertheless", "furthermore", "therefore", "otherwise"],
        correct: "nevertheless",
        translation: "マーケティング予算は20%削減されました。それにもかかわらず、チームは依然としてキャンペーンを成功させました。",
        explanation: "【🎯 出題のねらい: 接続副詞の論理展開】\nセミコロン（;）とカンマ（,）で挟まれた『接続副詞』の問題です！前文が「予算削減（マイナス）」、後文が「キャンペーン成功（プラス）」という逆接の関係になっています。「それにもかかわらず」という意味の nevertheless が正解です。\n\n【🚨 700点の壁: トラップ解説】\n接続副詞の問題は「品詞」と「論理関係」の2段階で解きます。まず「; [    ],」の形に入るのは接続副詞のみです。次に文脈（マイナス→プラスの逆接）から判断します。なんとなく雰囲気で選ぶと therefore などの順接に引っかかります。\n\n【完全消去法】\n・nevertheless (接続副詞): 逆接（それにもかかわらず）を表し、文脈に完璧に合致します。\n・furthermore (接続副詞): 追加（さらに）なので、マイナス→マイナスの展開なら正解です。\n・therefore (接続副詞): 順接（したがって）なので、マイナス→結果（マイナス）なら正解です。\n・otherwise (接続副詞): 条件・結果（さもなければ）なので文脈に合いません。\n\n【🔗 必須コロケーション】\n・manage to launch = なんとか〜を立ち上げる\n・successful campaign = 成功したキャンペーン\n\n【📚 類義語ネットワーク】\n・nevertheless = however, nonetheless（それにもかかわらず）",
        hint: {
            focus: "👀 着眼点: セミコロンとカンマの間！前後の文の論理関係（プラスかマイナスか）に注目！",
            rule: "📚 ルール: 前後が逆接（反対の内容）になっている場合は nevertheless（それにもかかわらず）や however を選びます！"
        },
        distractors: {
            "therefore": {
                customMessage: "🚨 惜しい！ therefore（したがって）は順接（原因→結果）で使います。今回は「予算削減→成功」という逆接なので nevertheless が正解！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_031",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The new software is highly intuitive; -------, it is compatible with all existing operating systems.",
                    options: ["nevertheless", "furthermore", "therefore", "otherwise"],
                    correct: "furthermore",
                    translation: "新しいソフトウェアは非常に直感的です。さらに、既存のすべてのオペレーティングシステムと互換性があります。",
                    explanation: "【🎯 出題のねらい: 接続副詞の論理展開】\n今度は前文が「直感的である（プラス）」、後文が「互換性がある（プラス）」と、良い情報を追加（並列）しています！情報を追加する「さらに、その上」という意味の furthermore が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で選んでしまった therefore（したがって）は「原因→結果」の順接でしたね。今回は「直感的だから（原因）、互換性がある（結果）」という因果関係にはなっていません。「直感的だし、その上（おまけに）互換性もある」という【情報の追加・並列】であることを見抜くのがポイントです。\n\n【完全消去法】\n・nevertheless (接続副詞): 逆接なので、プラス→プラスの展開には使えません。\n・furthermore (接続副詞): プラスの情報にさらにプラスの情報を追加し大正解。\n・therefore (接続副詞): 因果関係（原因→結果）がないため不自然です。\n・otherwise (接続副詞): 「さもなければ」なので文脈に合いません。\n\n【🔗 必須コロケーション】\n・highly intuitive = 非常に直感的な\n・compatible with = 〜と互換性がある\n\n【📚 類義語ネットワーク】\n・furthermore = moreover, additionally（さらに、その上）",
                    hint: {
                        focus: "👀 着眼点: 前後の文がどちらもポジティブな情報（追加）であることに注目！",
                        rule: "📚 ルール: 情報の追加（プラス＋プラス）には furthermore や moreover を使います！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_032",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Please submit your reimbursement requests by Friday; -------, they will not be processed until next month.",
        options: ["nevertheless", "furthermore", "therefore", "otherwise"],
        correct: "otherwise",
        translation: "金曜日までに経費精算の申請書を提出してください。さもなければ、来月まで処理されません。",
        explanation: "【🎯 出題のねらい: 接続副詞の論理展開】\n「命令文（〜してください）; otherwise, 〜（さもなければ〜）」という超頻出パターンです！「提出してね、そうしないと来月になるよ」という条件と否定的な結果を表す otherwise（さもなければ）が正解です。\n\n【🚨 700点の壁: トラップ解説】\notherwise を「その他の方法で」という意味しか知らないと解けません。「命令・指示・義務 ＋ otherwise ＋ ネガティブな結果（さもなければ…になる）」という脅しの黄金パターンはTOEICで頻出です。\n\n【完全消去法】\n・nevertheless (接続副詞): 逆接（それにもかかわらず）なので文脈に合いません。\n・furthermore (接続副詞): 追加（さらに）なので文脈に合いません。\n・therefore (接続副詞): 提出した結果「処理されない」のは意味不明です。\n・otherwise (接続副詞): 「さもなければ」という条件の不成立による結果を表し大正解。\n\n【🔗 必須コロケーション】\n・submit your reimbursement requests = 経費精算の申請書を提出する\n・will not be processed = 処理されない\n\n【📚 類義語ネットワーク】\n・otherwise = or else（さもなければ）",
        hint: {
            focus: "👀 着眼点: 前半が「〜してください」という指示で、後半が「（しなかった場合の）ネガティブな結果」であることに注目！",
            rule: "📚 ルール: 命令文/指示 ＋ otherwise ＋ ネガティブな結果（さもなければ〜）は黄金パターンです！"
        },
        distractors: {
            "therefore": {
                customMessage: "🚨 惜しい！ therefore は「だから」という意味です。提出した結果、処理されなくなるのはおかしいですね。「さもなければ」の otherwise が正解！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_032",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The flight was canceled due to a severe snowstorm; -------, we had to stay at a hotel near the airport.",
                    options: ["nevertheless", "furthermore", "therefore", "otherwise"],
                    correct: "therefore",
                    translation: "激しい吹雪のためフライトがキャンセルされました。したがって、私たちは空港近くのホテルに泊まらなければなりませんでした。",
                    explanation: "【🎯 出題のねらい: 接続副詞の因果関係】\n前文が「フライトのキャンセル（原因）」、後文が「ホテルに泊まる（結果）」という因果関係（順接）になっています。「それゆえに、したがって」という意味の therefore が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた therefore は、まさにこのような「原因と結果」の文脈で大正解となります！前後の文を読んで「〜だから〜になった」という論理が綺麗に繋がる場合、therefore や consequently を迷わず選びましょう。\n\n【完全消去法】\n・nevertheless (接続副詞): 逆接なので、原因に対する自然な結果が続く場合には使えません。\n・furthermore (接続副詞): 情報の追加なので、因果関係には合いません。\n・therefore (接続副詞): 「原因→結果」の順接を見事に繋ぎ大正解。\n・otherwise (接続副詞): 「さもなければ」という条件ではないため不可。\n\n【🔗 必須コロケーション】\n・due to a severe snowstorm = 激しい吹雪が原因で\n・stay at a hotel = ホテルに滞在する\n\n【📚 類義語ネットワーク】\n・therefore = as a result, consequently, thus（したがって、結果として）",
                    hint: {
                        focus: "👀 着眼点: 前の文が原因、後ろの文が結果になっていることに注目！",
                        rule: "📚 ルール: 原因 → 結果 の論理展開には therefore や thus（したがって）を使います！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_033",
        type: "toeic_part5",
        timeLimit: 20,
        question: "------- prior to the event, attendees will receive an email containing a link to the virtual conference room.",
        options: ["Short", "Shorter", "Shortly", "Shorten"],
        correct: "Shortly",
        translation: "イベントの少し前に、参加者はバーチャル会議室へのリンクが記載されたメールを受け取ります。",
        explanation: "【🎯 出題のねらい: 副詞のコロケーション】\nTOEIC 700点の鉄板表現！「prior to 〜（〜の前に）」や「after 〜（〜の後に）」という時間を表す言葉を修飾して、「少し前に / 少し後に」という意味を作る副詞 shortly（まもなく、少し）が正解です。\n\n【🚨 700点の壁: トラップ解説】\n「短い（Short）」から派生した単語群から品詞を見抜く問題です。前置詞句（prior to）を修飾できるのは「副詞」だけです。また、shortly には「短く」という意味ではなく「すぐに、まもなく（soon）」という意味があることを知らないと詰みます。\n\n【完全消去法】\n・Short (形容詞): 名詞を修飾するか補語になるため不可。\n・Shorter (形容詞の比較級): 比較対象がなく不可。\n・Shortly (副詞): 「まもなく、少し」という意味で prior to を修飾し大正解。\n・Shorten (動詞): 「短くする」という意味なので構造的に不可。\n\n【🔗 必須コロケーション】\n・shortly prior to = 〜の少し前に\n・shortly after = 〜の少し（直）後に\n\n【📚 類義語ネットワーク】\n・shortly = soon（すぐに、まもなく）",
        hint: {
            focus: "👀 着眼点: 空所の後ろの「prior to（〜の前に）」を修飾する言葉に注目！",
            rule: "📚 ルール: shortly after（直後に）/ shortly before（直前に）/ shortly prior to（少し前に）はセットで暗記必須です！"
        },
        distractors: {
            "Short": {
                customMessage: "🚨 惜しい！ Short は形容詞です。「prior to（前置詞句）」を修飾するには副詞の Shortly が必要です！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_033",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The CEO arrived ------- after the presentation had begun, apologizing for the traffic delay.",
                    options: ["short", "shortness", "shortly", "shorten"],
                    correct: "shortly",
                    translation: "CEOはプレゼンテーションが始まった直後に到着し、交通遅延について謝罪しました。",
                    explanation: "【🎯 出題のねらい: 副詞のコロケーション】\nこちらも先ほどと同じパターンです！after the presentation had begun（プレゼンが始まった後）という時間のカタマリを修飾して、「〜した直後に」という意味を作る副詞 shortly が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で Short（形容詞）を選んでしまった方は要注意！前置詞句や接続詞のカタマリ（after 〜）をピンポイントで修飾できるのは【副詞】だけです。shortly after（直後に）は、TOEICで soon after や right after と並ぶ超頻出表現なので必ずセットで覚えましょう。\n\n【完全消去法】\n・short (形容詞): after以下のカタマリを修飾できないため不可。\n・shortness (名詞): 品詞が合わず不可。\n・shortly (副詞): afterを修飾して「直後に」という意味を作り大正解。\n・shorten (動詞): 「短くする」という動詞なので構造的に不可。\n\n【🔗 必須コロケーション】\n・shortly after = 〜の少し（直）後に\n・apologize for the delay = 遅延について謝罪する\n\n【📚 類義語ネットワーク】\n・shortly after = soon after, right after, immediately after（直後に）",
                    hint: {
                        focus: "👀 着眼点: 空所の直後の「after（〜の後に）」に注目！",
                        rule: "📚 ルール: shortly after 〜 は「〜の直後に」という意味の最強コロケーションです！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_034",
        type: "toeic_part5",
        timeLimit: 20,
        question: "------- the event of a power outage, the emergency generators will turn on automatically.",
        options: ["In", "On", "At", "For"],
        correct: "In",
        translation: "停電が発生した場合には、非常用発電機が自動的に作動します。",
        explanation: "【🎯 出題のねらい: 複合前置詞】\n複合前置詞の問題です！「〜の場合には、万一〜が起きた際には」という意味の In the event of 〜 が正解です。In case of 〜 と同じ意味で、災害や緊急事態の対応マニュアルなどで頻出する超重要表現です！\n\n【🚨 700点の壁: トラップ解説】\nevent を「イベント・行事」と訳していると「停電のイベント？」と混乱します。event には「出来事・事態」という意味があり、In the event of で「〜の事態には」という定型表現になります。前置詞 In をセットで選ばせる問題が頻出です。\n\n【完全消去法】\n・In (前置詞): In the event of という3語の複合前置詞を作り大正解。\n・On (前置詞): On the event of とは言いません。\n・At (前置詞): At the event だと「その行事（イベント）で」という場所を表してしまいます。\n・For (前置詞): For the event of とは言いません。\n\n【🔗 必須コロケーション】\n・in the event of a power outage = 停電が発生した場合には\n・turn on automatically = 自動的に作動する\n\n【📚 類義語ネットワーク】\n・in the event of = in case of（〜の場合には）",
        hint: {
            focus: "👀 着眼点: 空所の後ろの「the event of」に注目！",
            rule: "📚 ルール: In the event of 〜（万一〜の場合には）はそのまま熟語として覚えます！In case of 〜 と同じです。"
        },
        distractors: {
            "On": {
                customMessage: "🚨 惜しい！ the event of の前には In を置いて In the event of（〜の場合には）という熟語を作ります！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_034",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Please contact the IT help desk ------- behalf of any employee who cannot access the system.",
                    options: ["in", "on", "at", "for"],
                    correct: "on",
                    translation: "システムにアクセスできない従業員に代わって、ITヘルプデスクにご連絡ください。",
                    explanation: "【🎯 出題のねらい: 複合前置詞】\nこちらも複合前置詞です！「〜を代表して、〜に代わって」という意味の on behalf of 〜 が正解です。ビジネスメールやアナウンスで超頻出の定型表現です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で選んでしまった On は、まさにここで大正解となります！In the event of（〜の場合には）と On behalf of（〜を代表して）は、前置詞の組み合わせが絶対的に決まっています。この2つは「複合前置詞の双璧」として必ずセットで覚えておきましょう。\n\n【完全消去法】\n・in (前置詞): in behalf of という形（米語の一部）もありますが、TOEICでは on behalf of が正解になります。\n・on (前置詞): on behalf of で「〜を代表して」という複合前置詞を作り大正解。\n・at (前置詞): at behalf of とは言いません。\n・for (前置詞): for behalf of とは言いません。\n\n【🔗 必須コロケーション】\n・on behalf of any employee = いかなる従業員に代わって（代表して）\n・access the system = システムにアクセスする\n\n【📚 類義語ネットワーク】\n・on behalf of = as a representative of（〜の代表として）",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろの「behalf of」に注目！",
                        rule: "📚 ルール: on behalf of 〜（〜に代わって、〜を代表して）はビジネスメールやアナウンスで超頻出です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_035",
        type: "toeic_part5",
        timeLimit: 20,
        question: "We decided to hire the local firm ------- of the multinational agency due to their specialized knowledge.",
        options: ["instead", "rather", "apart", "regardless"],
        correct: "instead",
        translation: "彼らの専門的な知識を理由に、多国籍代理店の代わりに地元の会社を雇うことに決めました。",
        explanation: "【🎯 出題のねらい: 複合前置詞】\n空所の後ろの of とセットになる熟語です！「Aの代わりにB」という文脈で、instead of 〜（〜の代わりに）が正解です。instead は単独だと副詞（代わりに）ですが、of を伴うことで前置詞の塊になります。\n\n【🚨 700点の壁: トラップ解説】\n「Aの代わりにB」という意味を持つ instead と rather の使い分けです。後ろに of がある場合は instead を選び、than がある場合は rather を選びます（rather than）。意味だけでなく「形」で瞬殺できるレベルを目指しましょう。\n\n【完全消去法】\n・instead (副詞): instead of で「〜の代わりに」となり大正解。\n・rather (副詞): rather than となるため of とは繋がりません。\n・apart (副詞): apart from（〜を除いて）となるため of は不可（一部例外除くがTOEICでは基本不可）。\n・regardless (副詞): regardless of（〜に関係なく）は形は合いますが文脈に合いません。\n\n【🔗 必須コロケーション】\n・instead of = 〜の代わりに\n・specialized knowledge = 専門知識\n\n【📚 類義語ネットワーク】\n・instead of = in place of（〜の代わりに）",
        hint: {
            focus: "👀 着眼点: 空所の直後の「of」と、文脈（多国籍企業の「代わりに」地元企業を雇う）に注目！",
            rule: "📚 ルール: instead of 〜（〜の代わりに）。rather の場合は rather than になります！"
        },
        distractors: {
            "rather": {
                customMessage: "🚨 惜しい！ rather を使う場合は rather than となります。後ろが of なので instead が正解！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_035",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "All applicants will be considered for the position ------- of their age, gender, or nationality.",
                    options: ["instead", "rather", "apart", "regardless"],
                    correct: "regardless",
                    translation: "すべての応募者は、年齢、性別、国籍に関係なく、その役職の候補として検討されます。",
                    explanation: "【🎯 出題のねらい: 複合前置詞】\n今度は後ろの of と結びついて「〜に関係なく、〜を問わず」という意味を作る regardless of 〜 が正解です！平等な採用方針やルールを説明する際に非常によく使われる重要表現です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた rather は rather than を作り、ここでは of に繋がるため instead（代わりに）か regardless（関係なく）の2択に絞れます。「年齢の代わりに雇う」では意味不明なので、文脈から regardless of（年齢を問わず）を確定させます。\n\n【完全消去法】\n・instead (副詞): instead of（〜の代わりに）は形は合いますが文脈が破綻します。\n・rather (副詞): rather than となるため of に繋がりません。\n・apart (副詞): apart from（〜を除いて）となるため of に繋がりません。\n・regardless (副詞): regardless of で「〜に関係なく」となり文脈・構造ともに大正解。\n\n【🔗 必須コロケーション】\n・regardless of age, gender, or nationality = 年齢、性別、国籍に関係なく\n・considered for the position = その役職の候補として検討される\n\n【📚 類義語ネットワーク】\n・regardless of = irrespective of（〜に関係なく）",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろの「of」と、年齢・性別・国籍「に関係なく」という文脈に注目！",
                        rule: "📚 ルール: regardless of 〜（〜に関係なく、〜を問わず）は超重要表現です！irrespective of も同じ意味です。"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_036",
        type: "toeic_part5",
        timeLimit: 20,
        question: "------- to his promotion, Mr. Evans worked as a junior analyst in the accounting department.",
        options: ["Ahead", "Prior", "Previous", "Before"],
        correct: "Prior",
        translation: "昇進する前、エバンス氏は経理部のジュニアアナリストとして働いていました。",
        explanation: "【🎯 出題のねらい: 複合前置詞】\n空所の後ろの to とセットになる表現です。「〜の前に」という意味の Prior to 〜 が正解です！\n\n【🚨 700点の壁: トラップ解説】\n「前に＝Before」と丸暗記していると Before to とやってしまいます。Before は単独で前置詞や接続詞になれるため to は不要です。TOEICでは「to と結びついて『〜の前に』になるのは Prior だけ！」と秒殺できるようにしてください。\n\n【完全消去法】\n・Ahead (副詞): ahead of（〜の前に）の形をとります。\n・Prior (形容詞/副詞): Prior to で「〜の前に」という前置詞句を作り大正解。\n・Previous (形容詞): previous to という言い方も稀にありますが、TOEICでは Prior to が圧倒的頻出の正解になります。\n・Before (前置詞/接続詞): 単独で使うため to とは繋がりません。\n\n【🔗 必須コロケーション】\n・prior to = 〜の前に\n・junior analyst = 若手（下級）アナリスト\n\n【📚 類義語ネットワーク】\n・prior to = before, ahead of（〜の前に）",
        hint: {
            focus: "👀 着眼点: 空所の直後の「to」に注目！「〜より前に」という意味を作ります。",
            rule: "📚 ルール: Prior to 〜（〜の前に）。Before は to を伴わず単独で使います！"
        },
        distractors: {
            "Before": {
                customMessage: "🚨 惜しい！ Before は to を伴いません（Before his promotion）。後ろの to と結びつくのは Prior to です！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_036",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Our new product model is expected to be released well ------- of schedule.",
                    options: ["ahead", "prior", "previous", "before"],
                    correct: "ahead",
                    translation: "当社の新製品モデルは、予定よりかなり前に発売される見込みです。",
                    explanation: "【🎯 出題のねらい: 複合前置詞のコロケーション】\n今度は後ろの of と結びつく表現です！「〜より前に、〜より進んで」という意味の ahead of 〜 が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた Ahead は、ここで大正解となります！時間や順番が「前」であることを表す際、to と結びつくのは prior to、of と結びつくのは ahead of です。ahead of schedule（予定より早く、前倒しで）は超重要表現なのでそのまま暗記してください。\n\n【完全消去法】\n・ahead (副詞): ahead of で「〜より前に」という複合前置詞を作り大正解。\n・prior (形容詞/副詞): prior to となるため不可。\n・previous (形容詞): previous to は稀にありますが of には繋がりません。\n・before (前置詞/接続詞): 単独で使うため of は不要です。\n\n【🔗 必須コロケーション】\n・ahead of schedule = 予定より早く、前倒しで\n・expected to be released = 発売される見込みである\n\n【📚 類義語ネットワーク】\n・ahead of schedule = earlier than planned（計画より早く）",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろの「of schedule（予定より）」に注目！",
                        rule: "📚 ルール: ahead of 〜（〜より前に）。ahead of schedule は「予定を前倒しで」という頻出表現です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_037",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The seminar is designed for seasoned professionals ------- opposed to recent graduates.",
        options: ["in", "on", "as", "by"],
        correct: "as",
        translation: "このセミナーは、新卒者ではなく（新卒者とは対照的に）、経験豊富な専門家向けに設計されています。",
        explanation: "【🎯 出題のねらい: 複合前置詞のイディオム】\n「A as opposed to B（BではなくA、Bとは対照的に）」という複合前置詞の表現です！as が正解です。「〜ではなく」という意味では rather than や instead of に近いですが、より「対比」を強調する表現としてTOEIC 700〜800点レベルで出題されます。\n\n【🚨 700点の壁: トラップ解説】\nopposed だけを見て be opposed to（〜に反対する）と勘違いし、動詞や前置詞の in などを入れてしまう罠です。as opposed to は3語で1つの前置詞の塊（〜とは対照的に）として働く超重要イディオムです。\n\n【完全消去法】\n・in (前置詞): in opposed to という表現はありません。\n・on (前置詞): on opposed to という表現はありません。\n・as (接続詞/副詞): as opposed to で「〜とは対照的に」というイディオムを作り大正解。\n・by (前置詞): by opposed to という表現はありません。\n\n【🔗 必須コロケーション】\n・as opposed to = 〜とは対照的に、〜ではなく\n・seasoned professionals = 経験豊富な専門家\n\n【📚 類義語ネットワーク】\n・as opposed to = rather than, instead of（〜ではなく）",
        hint: {
            focus: "👀 着眼点: 空所の後ろの「opposed to（〜とは対照的に）」に注目！",
            rule: "📚 ルール: as opposed to 〜（〜ではなく、〜とは対照的に）はひと塊の表現として覚えましょう！"
        },
        distractors: {
            "in": {
                customMessage: "🚨 惜しい！ in opposed to とは言いません。「〜とは対照的に」は as opposed to を使います！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_037",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "We received very little feedback ------- from a few minor complaints about the catering.",
                    options: ["aside", "apart", "except", "outside"],
                    correct: "apart",
                    translation: "ケータリングに関するいくつかの小さな苦情を除いて、フィードバックはほとんどありませんでした。",
                    explanation: "【🎯 出題のねらい: 複合前置詞】\n空所の後ろの from と結びつく表現です！「〜を除いて、〜は別として」という意味の apart from 〜 が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた in は論外として、ここでは except の罠に注意してください。except（〜を除いて）は単独で前置詞として働くため、後ろに from は不要です（except a few complaints）。from を伴って「〜を除いて」を作れるのは apart from と aside from です。\n\n【完全消去法】\n・aside (副詞): aside from も「〜を除いて」で正解になり得ますが、apart from の方がイギリス英語等でより一般的でありベストアンサーです。\n・apart (副詞): apart from で「〜を除いて」を作り大正解。\n・except (前置詞): 単独で使うため from は不要です。\n・outside (前置詞): outside of なら可能ですが from には繋がりません。\n\n【🔗 必須コロケーション】\n・apart from = 〜を除いて、〜は別として\n・minor complaints = 小さな（軽微な）苦情\n\n【📚 類義語ネットワーク】\n・apart from = except for, aside from（〜を除いて）",
                    hint: {
                        focus: "👀 着眼点: 空所の直後の「from」に注目！「〜を除いて」を作ります。",
                        rule: "📚 ルール: apart from / aside from（〜を除いて、〜は別として）。except は単独で使います！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_038",
        type: "toeic_part5",
        timeLimit: 20,
        question: "------- the recent economic downturn, the company managed to increase its profit margin.",
        options: ["Notwithstanding", "Although", "Even", "Whereas"],
        correct: "Notwithstanding",
        translation: "最近の景気後退にもかかわらず、その会社は利益率を上げることに成功しました。",
        explanation: "【🎯 出題のねらい: 前置詞と接続詞の識別】\n空所の直後に the recent economic downturn（最近の景気後退）という『名詞句』が続いています！「〜にもかかわらず」という意味の『前置詞』である Notwithstanding が正解です。\n\n【🚨 700点の壁: トラップ解説】\n「〜にもかかわらず」と言えば Although だ！と即答すると落ちる罠です。Although は接続詞なので後ろに S+V（文）が必要です。後ろが名詞句だけの場合は前置詞（Despite / In spite of / Notwithstanding）を選びます。Notwithstanding は Despite のフォーマルな同義語として700点越えのキー単語です。\n\n【完全消去法】\n・Notwithstanding (前置詞): 「〜にもかかわらず」という意味で名詞句の前に置け大正解。\n・Although (接続詞): 後ろに S+V（文）が必要なので不可。\n・Even (副詞): Even though（接続詞）にしないと文意が通りません。\n・Whereas (接続詞): 「〜であるのに対し」という接続詞なので S+V が必要。\n\n【🔗 必須コロケーション】\n・economic downturn = 景気後退\n・increase its profit margin = 利益率を上げる\n\n【📚 類義語ネットワーク】\n・notwithstanding = despite, in spite of（〜にもかかわらず）",
        hint: {
            focus: "👀 着眼点: 空所の直後が「the recent economic downturn（名詞句）」であることに注目！",
            rule: "📚 ルール: Notwithstanding = Despite = In spite of（〜にもかかわらず）。名詞の前に置ける前置詞です！"
        },
        distractors: {
            "Although": {
                customMessage: "🚨 惜しい！ Although は接続詞なので後ろに主語＋動詞が必要です。名詞句の前には Notwithstanding を使います！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_038",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The new branch in Tokyo has been highly profitable, ------- the one in Osaka has been struggling.",
                    options: ["notwithstanding", "whereas", "despite", "therefore"],
                    correct: "whereas",
                    translation: "東京の新しい支店は非常に収益性が高いのに対し、大阪の支店は苦戦しています。",
                    explanation: "【🎯 出題のねらい: 接続詞の対比展開】\n空所の後ろに the one in Osaka has been struggling（大阪支店は苦戦している）という『主語＋動詞の文』が続いています！「Aであるのに対し、Bである」という対比を表す『接続詞』の whereas が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で Although を選んでしまった方は、ここで挽回です！空所の後ろが「完全な文（S+V）」である場合、繋ぐことができるのは接続詞（whereas や although）のみです。今回は前後の文が「好調 vs 苦戦」という対比（〜であるのに対し）になっているため、whereas が最適です。\n\n【完全消去法】\n・notwithstanding (前置詞): 名詞の前に置くため、S+Vは繋げません。\n・whereas (接続詞): S+Vを繋ぎ、対比（〜であるのに対し）を表し大正解。\n・despite (前置詞): 名詞の前に置くため不可。\n・therefore (接続副詞): 接続副詞は文と文を直接繋げません（; therefore, なら可）。\n\n【🔗 必須コロケーション】\n・highly profitable = 非常に収益性が高い\n・has been struggling = 苦戦している\n\n【📚 類義語ネットワーク】\n・whereas = while（〜であるのに対し）",
                    hint: {
                        focus: "👀 着眼点: 空所の後ろが「the one in Osaka（主語） + has been struggling（動詞）」の文であることに注目！",
                        rule: "📚 ルール: whereas（〜であるのに対し）は対比を表す接続詞です！while の堅い表現として頻出します。"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_039",
        type: "toeic_part5",
        timeLimit: 20,
        question: "All equipment must be thoroughly cleaned ------- to being returned to the rental facility.",
        options: ["prior", "before", "ahead", "advance"],
        correct: "prior",
        translation: "すべての機器は、レンタル施設に返却される前に徹底的に清掃されなければなりません。",
        explanation: "【🎯 出題のねらい: 複合前置詞】\n空所の後ろの to とセットになる表現です。「〜する前に」という意味の prior to 〜 が正解です。to being returned と動名詞（-ing）が続いている点にも注意してください（toは不定詞のtoではなく前置詞のtoです）。\n\n【🚨 700点の壁: トラップ解説】\n「〜の前に」で before を選びたくなりますが、後ろに to があるため入りません（before doing は言えますが before to doing とは言いません）。また、prior to doing（〜する前に）の to は「前置詞」なので、後ろは動詞の原形ではなく -ing 形が来ることも頻出の文法ポイントです。\n\n【完全消去法】\n・prior (形容詞/副詞): prior to doing で「〜する前に」となり大正解。\n・before (前置詞/接続詞): to とは結びつかないため不可。\n・ahead (副詞): ahead of の形をとるため不可。\n・advance (名詞/動詞): in advance of の形をとるため不可。\n\n【🔗 必須コロケーション】\n・prior to being returned = 返却される前に\n・thoroughly cleaned = 徹底的に清掃される\n\n【📚 類義語ネットワーク】\n・prior to = before, ahead of（〜の前に）",
        hint: {
            focus: "👀 着眼点: 空所の後ろの「to」に注目！",
            rule: "📚 ルール: prior to 〜（〜の前に）。後ろには名詞または動名詞（-ing）が続きます！"
        },
        distractors: {
            "before": {
                customMessage: "🚨 惜しい！ before は単独で before being returned と言えますが、間に to があるため prior to が正解となります！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_039",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Please let us know at least two weeks in ------- if you plan to cancel your reservation.",
                    options: ["prior", "before", "ahead", "advance"],
                    correct: "advance",
                    translation: "予約をキャンセルする予定の場合は、少なくとも2週間前にお知らせください。",
                    explanation: "【🎯 出題のねらい: 複合前置詞・熟語】\n「in advance（前もって、事前に）」という超頻出の熟語です！ここでは in が前にあるため advance が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた before や ahead は、ここでは全て不正解になります！「〜前に」と言いたい時、to の前なら prior、of の前なら ahead、in の後ろなら advance（in advance）と、前後の「おまけ（前置詞）」によって顔ぶれが変わります。パズルとして処理しましょう。\n\n【完全消去法】\n・prior (形容詞/副詞): prior to の形をとるため不可（in prior とは言いません）。\n・before (前置詞/接続詞): in before とは言いません。\n・ahead (副詞): ahead of の形をとるため不可。\n・advance (名詞): in advance で「前もって」という熟語を作り大正解。\n\n【🔗 必須コロケーション】\n・in advance = 前もって、事前に\n・at least two weeks in advance = 少なくとも2週間前もって\n\n【📚 類義語ネットワーク】\n・in advance = beforehand, ahead of time（前もって）",
                    hint: {
                        focus: "👀 着眼点: 空所の前の「in」に注目！",
                        rule: "📚 ルール: in advance（前もって）は必須熟語！two weeks in advance（2週間前もって）のように期間を前に置く形も頻出です。"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_040",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The company offers a generous benefits package ------- a competitive starting salary.",
        options: ["in addition to", "as well", "moreover", "further"],
        correct: "in addition to",
        translation: "同社は、競争力のある初任給に加えて、寛大な福利厚生パッケージを提供しています。",
        explanation: "【🎯 出題のねらい: 接続副詞と群前置詞の識別】\n空所の後ろに a competitive starting salary（競争力のある初任給）という『名詞句』が続いています。「〜に加えて」という意味で名詞の前に置ける『群前置詞（前置詞の塊）』である in addition to が正解です。\n\n【🚨 700点の壁: トラップ解説】\n情報を追加する表現の品詞を見抜く問題です。「さらに」という意味の moreover や furthermore は『副詞』なので、後ろに名詞句だけを置くことはできません（Moreover, S+Vの形になる）。後ろが名詞の場合は、前置詞の働きをする in addition to や as well as を選びます。\n\n【完全消去法】\n・in addition to (群前置詞): 後ろの名詞句と繋がり「〜に加えて」となり大正解。\n・as well (副詞): 文末に置くか、as well as（群前置詞）の形にする必要あり。\n・moreover (接続副詞): 後ろに S+V（文）が必要なので不可。\n・further (形容詞/副詞): furthermore の略としても使われますが、名詞句の前には置けません。\n\n【🔗 必須コロケーション】\n・in addition to = 〜に加えて\n・competitive starting salary = 競争力のある初任給\n\n【📚 類義語ネットワーク】\n・in addition to = besides, apart from（〜に加えて、〜の他に）",
        hint: {
            focus: "👀 着眼点: 空所の後ろが「名詞句」であることに注目！",
            rule: "📚 ルール: in addition to 〜（〜に加えて）は前置詞の働きをします。in addition 単独だと副詞（さらに）になります！"
        },
        distractors: {
            "moreover": {
                customMessage: "🚨 惜しい！ moreover（さらに）は副詞なので、文と文を繋ぐ（Moreover, S+V）時に使います。名詞句を繋ぐなら in addition to です！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_040",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The applicant has excellent communication skills; -------, she has five years of management experience.",
                    options: ["in addition to", "as well", "moreover", "further"],
                    correct: "moreover",
                    translation: "その応募者は優れたコミュニケーションスキルを持っています。さらに、5年間のマネジメント経験もあります。",
                    explanation: "【🎯 出題のねらい: 接続副詞と群前置詞の識別】\nセミコロン（;）とカンマ（,）に挟まれ、後ろに she has ... という『完全な文』が続いています！前の文にプラスの情報を追加する『接続副詞』の moreover（さらに、その上）が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で選んでしまった moreover が、ここで大活躍します！前置詞（in addition to）は後ろに名詞句しか置けませんが、接続副詞（moreover / furthermore）は「S+V ; moreover, S+V」という形で、文と文を論理的に繋ぐことができます。\n\n【完全消去法】\n・in addition to (群前置詞): 後ろに S+V を置くことはできません。\n・as well (副詞): 文末に置くのが基本で、この位置には入りません。\n・moreover (接続副詞): プラスの情報（経験）を追加し、構造的にも大正解。\n・further (形容詞/副詞): furthermore の代わりにもなりますが、moreover がより明確な正解です。\n\n【🔗 必須コロケーション】\n・communication skills = コミュニケーションスキル\n・management experience = マネジメント経験\n\n【📚 類義語ネットワーク】\n・moreover = furthermore, additionally（さらに、その上）",
                    hint: {
                        focus: "👀 着眼点: セミコロンの後ろで、新しい文（she has...）が始まっていることに注目！",
                        rule: "📚 ルール: 情報を追加する際、後ろが名詞なら in addition to / as well as。後ろが文なら moreover / furthermore / in addition を使います！"
                    }
                }
            }
        }
    },
    // ============================================================
    // --- Theme 5: 代名詞の罠 (Pronoun Traps) (41-50) ---
    // ============================================================
    {
        id: "toeic_700_p5_041",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Ms. Jenkins prepared the entire budget report by ------- without any assistance from her team.",
        options: ["she", "her", "hers", "herself"],
        correct: "herself",
        translation: "ジェンキンスさんは、チームからの支援を一切受けず、自分自身で予算報告書全体を作成しました。",
        explanation: "【🎯 出題のねらい: 代名詞のイディオム】\n「by oneself（自分自身で、単独で）」という再帰代名詞の重要イディオムです！主語の Ms. Jenkins（彼女）に対応する herself が正解です。without any assistance（支援なしで）という文脈からも、「彼女一人で」という意味の by herself がぴったりです。\n\n【🚨 700点の壁: トラップ解説】\n「彼女によって」＝ by her と直訳してしまうと落ちる罠です。「（他の誰の助けも借りず）自分自身で」という意味を作るときは by oneself（再帰代名詞）を使うのが絶対のルールです。\n\n【完全消去法】\n・she (主格): by は前置詞なので主格は不可。\n・her (所有格/目的格): by her だと「彼女のそばに」や、受動態の「彼女によって」という意味になってしまいます。\n・hers (所有代名詞): by hers は文法的に不自然です。\n・herself (再帰代名詞): by herself（彼女自身で＝一人で）となり大正解。\n\n【🔗 必須コロケーション】\n・by oneself = 一人で、自分自身で\n・without any assistance = 支援なしで\n\n【📚 類義語ネットワーク】\n・by oneself = on one's own, alone（一人で、独力で）",
        hint: {
            focus: "👀 着眼点: 空所の前の「by」と、主語「Ms. Jenkins」に注目！",
            rule: "📚 ルール: by oneself は「一人で、独力で」という意味の必須熟語です！on one's own も同じ意味になります。"
        },
        distractors: {
            "her": {
                customMessage: "🚨 惜しい！ by her だと「彼女のそばに」という意味になってしまいます。「自分自身で（独力で）」は by herself です！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_041",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The director ------- reviewed the proposals to ensure no details were overlooked.",
                    options: ["he", "him", "his", "himself"],
                    correct: "himself",
                    translation: "見落とされた詳細がないことを確認するため、ディレクター自身が提案書を見直しました。",
                    explanation: "【🎯 出題のねらい: 代名詞の強調用法】\n主語 The director と動詞 reviewed の間に挟まれている再帰代名詞の「強調用法」です！「ディレクターが（他の誰でもなく）『彼自身で』見直した」と主語を強調するために himself を置きます。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた her は所有格/目的格でしたね。空所の位置（主語と動詞の間）に注目してください。すでに The director reviewed という完全な文（S+V）が成立しているため、ここには「なくても文法的に困らない言葉」しか入れません。主語を強調する再帰代名詞（-self）の強調用法はTOEIC頻出です。\n\n【完全消去法】\n・he (主格): すでに主語 The director があるため不可。\n・him (目的格): 主語の直後には置けません。\n・his (所有格): 後ろに名詞がないため不可。\n・himself (再帰代名詞): The director を強調して「ディレクター自身が」となり大正解。\n\n【🔗 必須コロケーション】\n・the director himself = ディレクター自身\n・ensure no details were overlooked = 見落とされた詳細がないことを確認する\n\n【📚 類義語ネットワーク】\n・himself = in person（彼自身で、直接）",
                    hint: {
                        focus: "👀 着眼点: 主語 The director と 動詞 reviewed の間！なくても文が成立する言葉を入れます。",
                        rule: "📚 ルール: 再帰代名詞（-self）は、主語や目的語の直後、または文末に置いて「〜自身が」と強調することができます！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_042",
        type: "toeic_part5",
        timeLimit: 20,
        question: "One of the printers on the second floor is broken, but ------- is working perfectly.",
        options: ["other", "another", "the other", "others"],
        correct: "the other",
        translation: "2階にあるプリンターの1つは壊れていますが、もう1つ（残り1つ）は完璧に動いています。",
        explanation: "【🎯 出題のねらい: 不定代名詞】\n不定代名詞の罠です！「2つあるうちの1つ」を One で表した場合、「残りのもう1つ（最後の1つ）」は the other で表します。the が「特定された最後の残り」を意味します。\n\n【🚨 700点の壁: トラップ解説】\nanother と the other の使い分けは700点必須知識です。another は「無数にある中の、別のどれか1つ（不特定）」。the other は「選択肢が2つしかない時の、最後の1つ（特定）」です。プリンターは各フロアに2台程度の前提（One...と来ている）ため、残りの1つは the other になります。\n\n【完全消去法】\n・other (形容詞): 単独で代名詞として主語にはなれません。\n・another (代名詞): 3つ以上ある中の「不特定のもう1つ」なので不可。\n・the other (代名詞): 2つのうちの「最後の1つ」を指し大正解。\n・others (代名詞): 「（多数あるうちの）他の複数」なので、単数動詞 is と合わず不可。\n\n【🔗 必須コロケーション】\n・One 〜, the other ... = 1つは〜で、もう1つは...\n・working perfectly = 完璧に機能している\n\n【📚 類義語ネットワーク】\n・another = one more（もう一つの）",
        hint: {
            focus: "👀 着眼点: 文脈から「2つあるうちの残り1つ」を指していることに注目！（プリンターは通常、各フロアに2台程度の前提）",
            rule: "📚 ルール: 2つのうち、1つ目は One。残りの1つ（最後の1つ）は the other。3つ以上あり、適当なもう1つを指すなら another です！"
        },
        distractors: {
            "another": {
                customMessage: "🚨 惜しい！ another は「3つ以上ある中の不特定のもう1つ」です。この文脈では「（2つあるうちの）残りのもう1つ」を指す the other が自然です！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_042",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "This laptop model is currently out of stock. Would you like me to show you -------?",
                    options: ["other", "another", "the other", "others"],
                    correct: "another",
                    translation: "このノートパソコンのモデルは現在在庫切れです。（代わりの）別のものをお見せしましょうか？",
                    explanation: "【🎯 出題のねらい: 不定代名詞】\n今度は「世の中にたくさんあるパソコンのうちの、不特定の『別のもう1つ』」を提案する文脈です！特定されていない「別の1つ」を指す another が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた another は、まさにこの文脈で大正解となります！the other は「2つのうちの最後の1つ（特定）」でしたね。パソコンのモデルは世の中に無数にあるため、「どれでもいいから別のもう1つ」を提案する場合は another（＝an + other）を使うのが絶対のルールです。\n\n【完全消去法】\n・other (形容詞): 代名詞として単独で目的語にはなれません。\n・another (代名詞): 「不特定の別のもう1つ」を指し大正解。\n・the other (代名詞): 「残り最後の1つ」を意味するため不自然。\n・others (代名詞): 「他の複数」を指しますが、another の方が「別のものを1つ」見せるという提案として自然です。\n\n【🔗 必須コロケーション】\n・show you another = 別のものをお見せする\n・out of stock = 在庫切れで\n\n【📚 類義語ネットワーク】\n・another = a different one（別のもの）",
                    hint: {
                        focus: "👀 着眼点: 選択肢がたくさんある中で「別のものを1つ」提案していることに注目！",
                        rule: "📚 ルール: 不特定の「別のもう1つ」は another (= an + other) を使います！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_043",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Please be aware that ------- employee is required to attend the mandatory compliance training.",
        options: ["all", "most", "every", "some"],
        correct: "every",
        translation: "すべての従業員は、必須のコンプライアンス研修に参加することが求められていることにご留意ください。",
        explanation: "【🎯 出題のねらい: 代名詞の数の一致】\n空所の後ろの employee が「単数形」であることと、動詞が is（単数扱い）であることに注目！「すべての」という意味でも、単数名詞を修飾し、単数扱いになる every が正解です。\n\n【🚨 700点の壁: トラップ解説】\n「すべての従業員」と日本語で考えると all を選びたくなりますが、all は複数名詞（all employees are）を伴います。TOEICでは「単数名詞＋単数動詞」を見たら、every または each を秒殺で選ぶのが鉄則です。\n\n【完全消去法】\n・all (形容詞/代名詞): 後ろが複数名詞（employees）になるため不可。\n・most (形容詞/代名詞): 後ろが複数名詞または不可算名詞になるため不可。\n・every (形容詞): 単数名詞（employee）を修飾し、全体で単数扱い（is）となり大正解。\n・some (形容詞/代名詞): 後ろが複数名詞（employees）になるため不可。\n\n【🔗 必須コロケーション】\n・every employee = すべての従業員\n・mandatory compliance training = 必須のコンプライアンス研修\n\n【📚 類義語ネットワーク】\n・every = each（それぞれの） ※後ろは単数名詞",
        hint: {
            focus: "👀 着眼点: 後ろの名詞「employee」が単数形（sがない）であり、動詞が「is」であることに注目！",
            rule: "📚 ルール: every と each の後ろは必ず「単数名詞」が来て「単数扱い（is/hasなど）」になります！all の後ろは複数名詞です。"
        },
        distractors: {
            "all": {
                customMessage: "🚨 惜しい！ all を使うなら、後ろは all employees are と複数形になります。単数形の employee を修飾できるのは every です！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_043",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "------- of the employees are required to attend the mandatory compliance training.",
                    options: ["All", "Every", "Each", "Much"],
                    correct: "All",
                    translation: "すべての従業員は、必須のコンプライアンス研修に参加することが求められています。",
                    explanation: "【🎯 出題のねらい: 代名詞の数の一致】\n今度は「〇〇 of the employees」という形になっており、動詞も are（複数扱い）です！「〜のすべて」という意味で複数扱いになる All (of the employees) が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で選んでしまった all がここで大正解になります！all employees（すべての従業員） または all of the employees（従業員のすべて）の形をとり、必ず【複数扱い（are/have）】になります。逆に Every は形容詞なので Every of という形は英語に存在しません。\n\n【完全消去法】\n・All (代名詞): All of the 複数名詞 ＋ 複数動詞（are）の形を見事に満たし大正解。\n・Every (形容詞): Every of という形は文法的に存在しません。\n・Each (代名詞): Each of the employees なら可能ですが、単数扱い（is）になるため不可。\n・Much (代名詞): 不可算名詞に使うため不可。\n\n【🔗 必須コロケーション】\n・All of the employees = 従業員のすべて\n・are required to = 〜することが求められている\n\n【📚 類義語ネットワーク】\n・all of = every one of（〜のすべて）※every one of は単数扱いになる点に注意",
                    hint: {
                        focus: "👀 着眼点: 後ろが「of the employees（複数形）」と「are（複数動詞）」であることに注目！",
                        rule: "📚 ルール: Every は形容詞なので Every of という形はありません（Each of はOK）。また All of 〜 は複数扱いになります！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_044",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The newly proposed policy is quite similar to ------- implemented by our competitors last year.",
        options: ["this", "that", "these", "those"],
        correct: "that",
        translation: "新しく提案された方針は、競合他社が昨年実施したものと非常に似ています。",
        explanation: "【🎯 出題のねらい: 比較の代名詞】\nTOEIC 700点越えの定番「代名詞の that/those」です！The newly proposed policy（新方針）と、競合が実施した「方針（policy）」を比較しています。単数名詞（policy）の反復を避けるための代名詞 that が正解です。\n\n【🚨 700点の壁: トラップ解説】\n比較の文章（similar to 〜, better than 〜 など）において「名詞の繰り返し」を避けるための代名詞です。this や it ではなく、単数なら that、複数なら those を使うのが絶対的ルールです。比較対象が単数（policy）か複数（policies）かを見極めましょう。\n\n【完全消去法】\n・this (指示代名詞): 比較文での反復回避には使いません。\n・that (指示代名詞): 単数名詞（policy）の代わりとなり大正解。\n・these (指示代名詞): 比較文での反復回避には使いません。\n・those (指示代名詞): 複数名詞（policies）の反復に使うため今回は不可。\n\n【🔗 必須コロケーション】\n・be similar to that of 〜 = 〜の（名詞）と似ている\n・newly proposed policy = 新しく提案された方針\n\n【📚 類義語ネットワーク】\n・similar to = akin to, comparable to（〜に類似した）",
        hint: {
            focus: "👀 着眼点: 何と何を比較しているか？「新方針（policy）」と「競合の（方針）」ですね。単数か複数か？",
            rule: "📚 ルール: the + 単数名詞 の反復を避ける代名詞は that（〜のもの）。複数名詞の反復なら those（〜のもの）です！"
        },
        distractors: {
            "those": {
                customMessage: "🚨 惜しい！ those は複数名詞（policies）の反復を避ける時に使います。今回は policy（単数）なので that が正解！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_044",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The specifications of this smartphone are superior to ------- of the previous model.",
                    options: ["this", "that", "these", "those"],
                    correct: "those",
                    translation: "このスマートフォンの仕様は、前のモデルの仕様よりも優れています。",
                    explanation: "【🎯 出題のねらい: 比較の代名詞】\n今度は The specifications（仕様：複数形）と、前モデルの「仕様」を比較しています！複数名詞の反復を避けるための代名詞 those が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた those がここで大活躍です！比較対象の元の名詞（The specifications）が複数形なので、それを受ける代名詞も複数形の those にならなければなりません。those of 〜（〜のそれら）というセットで瞬殺できるようにしてください。\n\n【完全消去法】\n・this (指示代名詞): 比較文での反復回避には使いません。\n・that (指示代名詞): 単数名詞の反復に使うため不可。\n・these (指示代名詞): 比較文での反復回避には使いません。\n・those (指示代名詞): 複数名詞（specifications）の代わりとなり大正解。\n\n【🔗 必須コロケーション】\n・superior to those of = 〜のもの（仕様）よりも優れている\n・previous model = 前のモデル\n\n【📚 類義語ネットワーク】\n・those = the ones（それら）",
                    hint: {
                        focus: "👀 着眼点: 比較の対象が「specifications（複数形）」であることに注目！",
                        rule: "📚 ルール: the + 複数名詞 の反復を避けるのは those です。those of 〜（〜のそれら）という塊で覚えましょう！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_045",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Some team members preferred to meet in person, while ------- suggested holding a virtual meeting.",
        options: ["other", "another", "others", "the other"],
        correct: "others",
        translation: "対面での会議を好むチームメンバーもいれば、バーチャル会議の開催を提案するメンバーもいました。",
        explanation: "【🎯 出題のねらい: 不定代名詞の構文】\n「Some 〜, others ...（〜な人もいれば、...な人もいる）」という超重要構文です！全体の数が決まっていない集団の中で、「一部の人（Some）」と「（残り全員ではない）他の複数の人々」を対比させる場合、複数形の代名詞 others（他の人々）が正解です。\n\n【🚨 700点の壁: トラップ解説】\n「残りのすべて（特定）」を指す場合は the others ですが、世の中や会社の中に「まだ意見を言っていない人」がいるような不特定の集団の対比では others（theなしの複数形）を使います。Some 〜, others ... はTOEICの長文でも頻出の対比マーカーです。\n\n【完全消去法】\n・other (形容詞): 形容詞なので単独で主語になれません（other membersなら可）。\n・another (代名詞): 単数（もう1人の人）なので動詞 suggested の主語として文脈が弱いです（Some対比ならothersが自然）。\n・others (代名詞): Some と対比して「他の複数の人々」を指し大正解。\n・the other (代名詞): 「残り最後の1人」を指してしまうため不可。\n\n【🔗 必須コロケーション】\n・Some ~, others ... = 〜もいれば、...もいる\n・meet in person = 対面で会う\n\n【📚 類義語ネットワーク】\n・others = other people（他の人々）",
        hint: {
            focus: "👀 着眼点: 前半の「Some（一部は）」という言葉に注目！",
            rule: "📚 ルール: Some 〜, others ... （〜なものもあれば、...なものもある）は対比を表す定番のセットフレーズです！"
        },
        distractors: {
            "other": {
                customMessage: "🚨 惜しい！ other は形容詞なので単独で主語になれません（other membersならOK）。代名詞として使うなら複数形の others が正解！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_045",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Of the five candidates interviewed, two were underqualified, and ------- lacked relevant experience.",
                    options: ["others", "another", "the others", "the other"],
                    correct: "the others",
                    translation: "面接を受けた5人の候補者のうち、2人は資格不足で、残りの全員は関連経験が不足していました。",
                    explanation: "【🎯 出題のねらい: 不定代名詞の特定と不特定】\n今度は「Of the five candidates（5人のうち）」と、全体の母数がはっきりと決まっています！5人のうち2人が資格不足で、「残りの全員（3人）」を指すため、特定を表す the をつけた複数形 the others（残りの他の人々）が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた other（形容詞）に the をつけた形です。the がつくことで「特定の残りすべて」という意味になります。全体の数が「5人」と限定されているため、「2人」以外の残りは「特定の3人（the others）」に確定します。\n\n【完全消去法】\n・others (代名詞): the がないと「不特定の他の人々」になってしまい文脈に合いません。\n・another (代名詞): 単数（もう1人）なので文脈（残り3人）に合いません。\n・the others (代名詞): 限定された集団の中の「残りの全員」を指し大正解。\n・the other (代名詞): 単数（残りの最後の1人）を指すため不可。\n\n【🔗 必須コロケーション】\n・two were ..., and the others ... = 2人は〜で、残りの全員は...\n・lack relevant experience = 関連経験が不足している\n\n【📚 類義語ネットワーク】\n・the others = the rest（残りの人・物）",
                    hint: {
                        focus: "👀 着眼点: 全体が「5人」と決まっており、2人を除いた「残りの全員」を指すことに注目！",
                        rule: "📚 ルール: the は「特定（残り全部）」を表します。「残りのすべて」を指す場合は the others（複数）か the other（単数）です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_046",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Because of the ongoing merger, employees are expected to support ------- during this transitional period.",
        options: ["oneself", "themselves", "each other", "one another's"],
        correct: "each other",
        translation: "現在進行中の合併のため、従業員はこの過渡期にお互いをサポートし合うことが期待されています。",
        explanation: "【🎯 出題のねらい: 相互代名詞】\n「お互いに」という相互関係を表す代名詞 each other が正解です（one another でも同義です）。\n\n【🚨 700点の壁: トラップ解説】\n「自分たちを」サポートするから themselves だ！と選んでしまう罠です。themselves は「各々が『自分自身』をサポートする（他人は助けない）」というニュアンスになります。チームなどで「相互に」助け合う場合は each other または one another を使います。\n\n【完全消去法】\n・oneself (代名詞): 「自分自身」の一般形であり、文脈に合いません。\n・themselves (代名詞): 「自分たち自身を」という意味になり相互の協力関係になりません。\n・each other (代名詞): 「お互いを」という意味で文脈に完璧に合致します。\n・one another's (代名詞の所有格): 所有格なので後ろに名詞（one another's ideasなど）が必要です。\n\n【🔗 必須コロケーション】\n・support each other = お互いにサポートし合う\n・transitional period = 過渡期、移行期間\n\n【📚 類義語ネットワーク】\n・each other = one another（お互いに）",
        hint: {
            focus: "👀 着眼点: 従業員たちが「相互に」助け合うという文脈！",
            rule: "📚 ルール: each other と one another は「お互い」という意味の代名詞です。動詞や前置詞の目的語として使われます！"
        },
        distractors: {
            "themselves": {
                customMessage: "🚨 惜しい！ themselves だと「自分たち自身をサポートする（他人は助けない）」というニュアンスになります。相互に助け合うなら each other です！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_046",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "After successfully completing the challenging project, the team members congratulated -------.",
                    options: ["themselves", "each other", "one another's", "their"],
                    correct: "each other",
                    translation: "困難なプロジェクトを成功裏に完了した後、チームメンバーはお互いを祝福し合いました。",
                    explanation: "【🎯 出題のねらい: 相互代名詞】\nこちらも「お互いを祝福し合った」という相互の動作を表す each other が正解です！\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた themselves は、ここでは「自分自身を祝福した（自画自賛した）」という意味になり、文脈上少し不自然です。（※会話では themselves もあり得ますが、TOEIC的なビジネスチームの文脈では互いを労う each other が王道の正解となります）。チームで何かを成し遂げた後は each other / one another を選ぶのが鉄則です。\n\n【完全消去法】\n・themselves (再帰代名詞): 「自分自身を祝福した」となり不自然。\n・each other (代名詞): 「お互いを祝福し合った」となり文脈に完璧に合致します。\n・one another's (代名詞の所有格): 所有格なので後ろに名詞が必要です。\n・their (所有格): 後ろに名詞が必要です。\n\n【🔗 必須コロケーション】\n・congratulate each other = お互いを祝福し合う\n・successfully complete = 成功裏に完了する\n\n【📚 類義語ネットワーク】\n・each other = one another（お互いに）",
                    hint: {
                        focus: "👀 着眼点: チームメンバーが「相互に」労い合う文脈！",
                        rule: "📚 ルール: チームやグループ内でのやり取り（助け合う、話し合う、祝う）の目的語には each other や one another がよく入ります！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_047",
        type: "toeic_part5",
        timeLimit: 20,
        question: "------- interested in applying for the management training program should submit a resume to HR.",
        options: ["He", "Anyone", "Who", "Those"],
        correct: "Anyone",
        translation: "マネジメント研修プログラムへの応募に関心がある人は誰でも、人事部に履歴書を提出してください。",
        explanation: "【🎯 出題のねらい: 不定代名詞と関係代名詞の省略】\n「Anyone interested in 〜（〜に関心がある人は誰でも）」という形の短縮です。本来は Anyone (who is) interested in 〜 です。単数扱いの Anyone が主語となり、後ろの述語動詞は should submit です。\n\n【🚨 700点の壁: トラップ解説】\n「〜する人々＝Those」という暗記に頼っていると、後ろが単数か複数かを見落とします。この文の本当の動詞は should submit なので Those でも文法的には可能ですが、TOEICでは「〜に興味がある人は誰でも」という案内の文脈において、単数扱いの Anyone (who is) interested in が圧倒的頻出の正解になります。\n\n【完全消去法】\n・He (代名詞): He interested in と直接繋ぐことはできません（He is interestedなら可）。\n・Anyone (代名詞): Anyone (who is) interested in の省略形として大正解。\n・Who (疑問代名詞): 文頭で疑問文を作るか、関係代名詞として名詞の後ろに置かれます。\n・Those (代名詞): Those (who are) interested in も可能ですが、より一般的な「誰でも」を表す Anyone がこの手の募集文のベストアンサーです。\n\n【🔗 必須コロケーション】\n・Anyone interested in = 〜に関心がある人は誰でも\n・submit a resume = 履歴書を提出する\n\n【📚 類義語ネットワーク】\n・anyone = whoever（〜する人は誰でも）",
        hint: {
            focus: "👀 着眼点: 後ろの interested in（〜に興味がある）に繋がる代名詞！",
            rule: "📚 ルール: Anyone interested in 〜 / Those interested in 〜 は「〜に興味がある人は」という頻出の主語の塊です！"
        },
        distractors: {
            "He": {
                customMessage: "🚨 惜しい！ He interested in... という形は文法的に作れません。He is interested in なら文になりますが、ここでは Anyone (who is) interested in の省略形が正解です！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_047",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "------- who have already completed the safety training are exempt from this session.",
                    options: ["Anyone", "Someone", "Who", "Those"],
                    correct: "Those",
                    translation: "すでに安全研修を修了した方々は、このセッションを免除されます。",
                    explanation: "【🎯 出題のねらい: 代名詞と関係代名詞の数の一致】\n今度は後ろに who have completed... という複数動詞（have）を伴う関係代名詞節が続いています！複数扱いになる「〜する人々」という意味の Those (who) が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた He などの単数形に続き、ここでは Anyone の罠です。Those who は【複数扱い】、Anyone who は【単数扱い】です。後ろの動詞が have（複数）になっていることを見逃さなければ、Those who have 〜（〜した人々）が正解だと秒で確定できます。\n\n【完全消去法】\n・Anyone (代名詞): 単数扱いなので、後ろは has completed にならなければなりません。\n・Someone (代名詞): 単数扱いであり、文脈的にも「誰か」となり不自然です。\n・Who (疑問代名詞): 文頭に置くと疑問文になります。\n・Those (代名詞): Those who have 〜（〜した人々）となり、複数動詞 have と完全に一致し大正解。\n\n【🔗 必須コロケーション】\n・Those who have completed = 〜を完了した人々\n・are exempt from = 〜を免除されている\n\n【📚 類義語ネットワーク】\n・those who = people who（〜する人々）",
                    hint: {
                        focus: "👀 着眼点: 後ろの関係代名詞の中の動詞が「have（複数形扱い）」であることに注目！",
                        rule: "📚 ルール: Those who は複数扱い（have/are等）、Anyone who は単数扱い（has/is等）になります！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_048",
        type: "toeic_part5",
        timeLimit: 20,
        question: "The director asked the committee members to keep the confidential information to -------.",
        options: ["them", "their", "themselves", "they"],
        correct: "themselves",
        translation: "ディレクターは委員会メンバーに対し、機密情報を彼らだけの秘密にしておく（自分たちの心に留めておく）ように頼みました。",
        explanation: "【🎯 出題のねらい: 代名詞のイディオム】\n「keep 〜 to oneself（〜を秘密にしておく、自分だけのものにしておく）」という再帰代名詞を使った重要イディオムです！主語に相当する the committee members（メンバーたち＝彼ら）に対応する themselves が正解です。\n\n【🚨 700点の壁: トラップ解説】\n前置詞 to の後ろだから目的格の them だ！と即答すると落ちる罠です。動作の主体（the committee members）と、to の目的語が同一人物（自分たち自身）であるため、再帰代名詞（themselves）を使う必要があります。them を入れると「第三者の彼らに秘密にする」という意味不明な文になります。\n\n【完全消去法】\n・them (代名詞): メンバー以外の第三者を指すことになり不自然です。\n・their (所有格): 後ろに名詞が必要です。\n・themselves (再帰代名詞): keep it to themselves（自分たちだけの秘密にする）となり大正解。\n・they (主格): 前置詞 to の後ろには置けません。\n\n【🔗 必須コロケーション】\n・keep information to oneself = 情報を秘密にしておく\n・confidential information = 機密情報\n\n【📚 類義語ネットワーク】\n・keep it to oneself = keep it secret（秘密にしておく）",
        hint: {
            focus: "👀 着眼点: 「keep 情報 to ___」という熟語！主語（動作主）と同じ対象を指します。",
            rule: "📚 ルール: keep it to yourself（秘密にしておいてね）のように、他人に漏らさず自分の心に留めておくというイディオムです！"
        },
        distractors: {
            "them": {
                customMessage: "🚨 惜しい！ them を使うと、メンバー自身ではなく「（誰か別の）彼らに」向けて情報をキープする、という意味不明な状態になります。再帰代名詞 themselves が正解！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_048",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "Guests are welcome to help ------- to the complimentary beverages in the lobby.",
                    options: ["them", "their", "themselves", "they"],
                    correct: "themselves",
                    translation: "ゲストの皆様は、ロビーにある無料のお飲み物をご自由にお召し上がりください。",
                    explanation: "【🎯 出題のねらい: 代名詞のイディオム】\n「help oneself to 〜（〜を自由にとって食べる/飲む）」という再帰代名詞を使った超重要イディオムです！主語 Guests（ゲストたち：複数）に対応する themselves が正解です。\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた them は論外として、このイディオム自体を知らないと解けません。「Please help yourself to the food.（ご自由にお取りください）」は日常会話でも頻出の表現です。この主語が複数（Guests）になったため、yourself が themselves に変わった形です。\n\n【完全消去法】\n・them (代名詞): help them だと「（別の）彼らを助ける」という意味になってしまいます。\n・their (所有格): 後ろに名詞が必要です。\n・themselves (再帰代名詞): help themselves to 〜（自由に飲食する）という熟語を作り大正解。\n・they (主格): 動詞の目的語の位置には置けません。\n\n【🔗 必須コロケーション】\n・help themselves to = 〜をご自由にお取り（お召し上がり）ください\n・complimentary beverages = 無料の飲み物\n\n【📚 類義語ネットワーク】\n・help oneself to = serve oneself（自分で取り分ける）",
                    hint: {
                        focus: "👀 着眼点: 「help ___ to 食べ物/飲み物」というイディオム！",
                        rule: "📚 ルール: help oneself to 〜（ご自由にお召し上がりください）はTOEICのパーティーやイベントの案内で頻出です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_049",
        type: "toeic_part5",
        timeLimit: 20,
        question: "Because neither of the proposed marketing strategies was cost-effective, we had to develop -------.",
        options: ["other", "the other", "another", "others"],
        correct: "another",
        translation: "提案されたマーケティング戦略はどちらも費用対効果が高くなかったため、私たちは別のもの（新しい戦略）を開発しなければなりませんでした。",
        explanation: "【🎯 出題のねらい: 不定代名詞の文脈判断】\nneither of the proposed marketing strategies（提案された2つの戦略のどちらもダメだった）という文脈です。つまり、第3の新しい戦略を1つ作る必要があります。「不特定の別のもう1つ」を指す代名詞 another が正解です！\n\n【🚨 700点の壁: トラップ解説】\n「2つ（neither）」という言葉に釣られて the other（残り最後の1つ）を選ぶ罠です。2つの選択肢が「どちらもダメだった」わけですから、残された選択肢はゼロです。したがって、全くの白紙から「別の新しい1つ」を作る必要があり、another（不特定のもう1つ）が論理的に正解となります。\n\n【完全消去法】\n・other (形容詞): 単独で代名詞として主語や目的語にはなれません。\n・the other (代名詞): 「残りの1つ」ですが、すでに2つとも却下されているため残りはゼロです。\n・another (代名詞): 「（枠外からの）全く別のもう1つ」という意味になり大正解。\n・others (代名詞): 「他の複数」ですが、戦略を1つ開発する文脈で another が最も自然です。\n\n【🔗 必須コロケーション】\n・neither of = 〜のどちらも（〜ない）\n・cost-effective = 費用対効果が高い\n\n【📚 類義語ネットワーク】\n・another = a different one（別のもの）",
        hint: {
            focus: "👀 着眼点: 提案されたもの（2つとも）がダメだったので、「（新しい）別のものを1つ」作るという文脈！",
            rule: "📚 ルール: すでにある選択肢以外の、不特定の「別のもう1つ」は another を使います！"
        },
        distractors: {
            "the other": {
                customMessage: "🚨 惜しい！ the other は「決まった選択肢の中の最後の1つ」です。今回は提案された2つが両方ダメ（neither）だったので、枠外の「全く別のもう1つ（another）」が必要です！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_049",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "We have two options for the venue: one is in the city center, and ------- is near the airport.",
                    options: ["other", "the other", "another", "others"],
                    correct: "the other",
                    translation: "会場の選択肢は2つあります。1つは市内中心部にあり、もう1つは空港の近くにあります。",
                    explanation: "【🎯 出題のねらい: 不定代名詞の特定】\n今度は「two options（2つの選択肢）」と明確に宣言されています。1つ目を one で表し、「残りの最後の1つ」を表す the other が正解です！\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた the other は、まさにここで大正解となります！全体の数が「2つ」と限定されている場合、1つ目を選んだ時点で、残りは「特定の最後の1つ（the other）」に確定します。ここで another を選ぶと、存在しない「第3の選択肢」を作り出してしまうことになります。\n\n【完全消去法】\n・other (形容詞): 単独で代名詞として主語にはなれません。\n・the other (代名詞): 「2つのうちの残り最後の1つ」を指し大正解。\n・another (代名詞): 3つ以上ある中の「不特定のもう1つ」なので不可。\n・others (代名詞): 複数形なので不可。\n\n【🔗 必須コロケーション】\n・one is ~, the other is ... = 1つは〜で、もう1つは...\n・city center = 市内中心部\n\n【📚 類義語ネットワーク】\n・the other = the remaining one（残りの1つ）",
                    hint: {
                        focus: "👀 着眼点: 「two options（2つ）」という全体数に注目！",
                        rule: "📚 ルール: 2つしかない場合の「もう1つ」は the other です。3つ以上ある場合の「もう1つ」は another です！"
                    }
                }
            }
        }
    },
    {
        id: "toeic_700_p5_050",
        type: "toeic_part5",
        timeLimit: 20,
        question: "To ensure fairness, the reviewers will evaluate the submissions without knowing ------- they belong to.",
        options: ["who", "whose", "whoever", "whom"],
        correct: "who",
        translation: "公平性を確保するため、審査員はそれが誰に属しているかを知らずに提出物を評価します。",
        explanation: "【🎯 出題のねらい: 間接疑問文の疑問詞】\n間接疑問文の罠です！knowing（知る）の目的語となる名詞節「それが誰に属しているか」を作ります。belong to 〜（〜に属する）という動詞句の to の目的語である「誰（whom）」が前に出た形ですが、現代英語およびTOEICではこの場合、主格の who を使って who they belong to とするのが一般的（正解）です。\n\n【🚨 700点の壁: トラップ解説】\nknowing の後ろなので人を表す名詞が必要だと思い込み、whoever や those を入れると後半の they belong to（それらが〜に属する）と構造が繋がりません。ここは「それが『誰の』ものかを知らずに」という疑問詞の節（間接疑問文）を作るのが正解ルートです。\n\n【完全消去法】\n・who (疑問代名詞): who they belong to（それが誰のものか）という間接疑問文を作り大正解。\n・whose (疑問代名詞): whose they are（それが誰のものか）なら正解ですが、belong to とは繋がりません。\n・whoever (複合関係代名詞): whoever they belong to は文法的には可能ですが「それが誰のもの『であっても』知らずに」と意味が不自然です。\n・whom (疑問代名詞): 文法的には whom they belong to が本来の形ですが、現代口語・TOEICでは who が好まれ、whom は硬すぎるとされます（選択肢の優先順位として who を選びます）。\n\n【🔗 必須コロケーション】\n・belong to = 〜に属する、〜のものである\n・ensure fairness = 公平性を確保する\n\n【📚 類義語ネットワーク】\n・who they belong to = whose they are（それが誰のものか）",
        hint: {
            focus: "👀 着眼点: 後ろの「belong to（〜に属する）」に注目！「誰に属するか」を作ります。",
            rule: "📚 ルール: who they belong to（それが誰のものか）。間接疑問文の who/whom は文の構造を見抜くのがカギです！"
        },
        distractors: {
            "whose": {
                customMessage: "🚨 惜しい！ whose を使うなら whose submissions they are（誰の提出物か）などの形になります。belong to の目的語となる who(m) が正解です！",
                followUpQuestion: {
                    id: "toeic_700_p5_f_050",
                    type: "toeic_part5",
                    timeLimit: 20,
                    question: "The legal department must review the contract, regardless of ------- drafted it.",
                    options: ["who", "whom", "whose", "whoever"],
                    correct: "who",
                    translation: "誰がそれを起草したかに関係なく、法務部は契約書を審査しなければなりません。",
                    explanation: "【🎯 出題のねらい: 間接疑問文の主格】\n前置詞 of の目的語となる間接疑問文（名詞節）です。「誰がそれを起草したか」という意味を作ります。後ろの動詞 drafted（起草した）の主語となるため、主格の疑問代名詞 who が正解です！\n\n【🚨 弱点克服: トラップ解説】\n先ほどの問題で間違えた whose は論外として、whoever（〜する人は誰でも）を入れると「それを起草した人『誰にでも』関係なく」となり、少し日本語訳がズレてしまいます（whomの場合は文法的にも主語になれないので即消し）。regardless of は後ろに【疑問詞の節（間接疑問文）】を伴いやすいという性質を押さえておきましょう。\n\n【完全消去法】\n・who (疑問代名詞): draftedの主語となり、「誰が〜したか」という間接疑問文を作り大正解。\n・whom (疑問代名詞): 目的格なので、直後の動詞draftedの主語にはなれません。\n・whose (疑問代名詞): whose proposal（誰の提案）などのように名詞を伴う必要があります。\n・whoever (複合関係代名詞): 意味的に「誰が〜したか（who）」の方が文脈にフィットします。\n\n【🔗 必須コロケーション】\n・regardless of who drafted it = 誰がそれを起草したかに関係なく\n・legal department = 法務部\n\n【📚 類義語ネットワーク】\n・regardless of = irrespective of（〜に関係なく）",
                    hint: {
                        focus: "👀 着眼点: 空所の直後が動詞「drafted」であることに注目！「誰が〜したか」という疑問詞の塊を作ります。",
                        rule: "📚 ルール: regardless of の後ろには間接疑問文（who/what/whetherなど）が来て「誰が〜したかに関わらず」という形を作ることがよくあります！"
                    }
                }
            }
        }
    }
];
