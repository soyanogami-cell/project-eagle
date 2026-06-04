// ============================================================
// N5 Mock Test No.1 — 文法・読解 (Grammar & Reading) 32問
// JLPT N5 実試験準拠
// ============================================================
export const n5_mock1_grammar_reading = [
    // ==========================================
    // 問題1: 文法形式の判断 (Grammar Form) — 16問
    // 「（　）に何を入れますか」
    // ==========================================
    {
        id: "n5_mock1_gr_01",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "わたし （　　　） がくせいです。",
        choices: ["は", "を", "に", "で"],
        answer: "は",
        explanation: {
            en: "Translation: I am a student.\n- Grammatical point: Topic marker particle は (pronounced 'wa').\n- Explanation: In the standard sentence structure 'A は B です' (A is B), the particle 'は' marks the topic of the sentence (わたし - I).\n- Why other choices are incorrect:\n  - を (o): Direct object marker (e.g. 本を読む - read a book)\n  - に (ni): Direction/time/indirect object marker (e.g. 日本に行く - go to Japan)\n  - で (de): Location of action/means marker (e.g. はしで食べる - eat with chopsticks)",
            ja: "【翻訳】私は学生です。\n・文法ポイント：主題（トピック）を表す助詞「は」の用法です。\n・解説：「ＡはＢです（A is B）」という基本的な文型において、文の主役（トピック）である「わたし」を提示するために「は」を使います。\n・他の選択肢について：\n  - 「を」は動作の直接目的語を表します（例：本を読む）。\n  - 「に」は時間や目的地、動作の対象を表します（例：駅に行く）。\n  - 「で」は動作を行う場所や手段を表します（例：図書館で勉強する）。"
        }
    },
    {
        id: "n5_mock1_gr_02",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "きのう デパート （　　　） かいものを しました。",
        choices: ["に", "で", "を", "へ"],
        answer: "で",
        explanation: {
            en: "Translation: Yesterday, I went shopping at the department store.\n- Grammatical point: Location of action particle で (de).\n- Explanation: The particle 'で' is used to specify the physical location where an active verb/action takes place. Here, 'かいものをしました' (shopped / did shopping) took place at 'デパート' (department store).\n- Why other choices are incorrect:\n  - に (ni): Points to a destination or static existence (e.g., デパートにあります - It is in the department store; not used for active shopping location here).\n  - へ (e): Points to the direction of movement (e.g., デパートへ行く - Go toward the department store).\n  - を (o): Object marker (e.g., デパートを建てる - build a department store).",
            ja: "【翻訳】昨日、デパートで買い物をしました。\n・文法ポイント：動作が行われる場所を示す助詞「で」の用法です。\n・解説：動的なアクション「買い物をしました（shopped）」が行われた具体的な場所「デパート」をマークするため、「で」が正解になります。\n・他の選択肢について：\n  - 「に」は、存在の場所（あります・います）や到着点（着く）に使われます。\n  - 「へ」は移動の方向を示します（例：デパートへ行く）。\n  - 「を」は動作の直接対象（目的語）を示します。"
        }
    },
    {
        id: "n5_mock1_gr_03",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "つくえの うえに 本 （　　　） あります。",
        choices: ["を", "は", "が", "で"],
        answer: "が",
        explanation: {
            en: "Translation: There is a book on the desk.\n- Grammatical point: Existence sentence pattern '〜に〜があります' (There is ~ in/on ~).\n- Explanation: When describing the existence of inanimate objects (like books, keys, cars), the subject is marked with 'が' followed by 'あります' (arimasu). For animate objects, we use 'います' (imasu).\n- Why other choices are incorrect:\n  - を (o): Used for active verbs, not existence verbs like あります.\n  - は (wa): Could be used for contrast or when the book is the already known topic, but in standard descriptive existence ('There is a book...'), 'が' is the correct default subject marker.\n  - で (de): Location marker, not a subject marker.",
            ja: "【翻訳】机の上に本があります。\n・文法ポイント：存在を表す文型「〜に〜があります（There is ~）」の用法です。\n・解説：無生物（本、机、ビルなど）が存在していることを描写する場合、主語に助詞「が」を伴い、「〜があります」と表します。（生物の場合は「〜がいます」）。\n・他の選択肢について：\n  - 「を」は他動詞の目的語に使われるため、「あります」の前には置けません。\n  - 「は」は特定のトピックを提示する場合（例：その本は机の上にあります）に使われますが、一般的な存在描写には「が」が最適です。\n  - 「で」は動作の場所を表します。"
        }
    },
    {
        id: "n5_mock1_gr_04",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "バス （　　　） のって、えきへ 行きます。",
        choices: ["を", "で", "に", "へ"],
        answer: "に",
        explanation: {
            en: "Translation: I will take (ride) the bus and go to the station.\n- Grammatical point: Contact / Destination particle に (ni) with the verb 乗る (のる - to ride/board).\n- Explanation: The verb '乗る' (noru) structurally pairs with the particle 'に' to show the vehicle or object one is boarding ('[Vehicle] に のる').\n- Why other choices are incorrect:\n  - を (o): Sometimes confused, but in standard Japanese, boarding a vehicle is 'にのる'. (Using 'をのる' is incorrect, though 'を降りる' is used for exiting a vehicle).\n  - で (de): 'バスで行く' (go by bus) is correct, but since the verb is 'のって' (boarding), the particle must be 'に'.\n  - へ (e): Means 'toward', which does not fit the act of boarding a vehicle.",
            ja: "【翻訳】バスに乗って、駅へ行きます。\n・文法ポイント：乗車・乗車対象を示す「に のる」のコロケーションです。\n・解説：乗り物などに乗り込む動作を表す動詞「乗る（のる）」は、助詞「に」とセットで「[乗り物] に 乗る」という形で使います。\n・他の選択肢について：\n  - 「を」は乗り物を降りる際（例：バスを降りる）に使われます。\n  - 「で」は手段（例：バスで行く）として使われますが、直後に「のって」があるため不適合です。\n  - 「へ」は移動の方向を示します。"
        }
    },
    {
        id: "n5_mock1_gr_05",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "田中さんは 山田さん （　　　） 電話で 話しています。",
        choices: ["に", "を", "と", "で"],
        answer: "と",
        explanation: {
            en: "Translation: Mr. Tanaka is talking with Mr. Yamada on the phone.\n- Grammatical point: Companion / Mutual action particle と (to - with).\n- Explanation: The particle 'と' represents the companion or partner with whom you perform a mutual action (話す - talk, 会う - meet, 結婚する - marry, etc.). '山田さんと話す' means 'talk with Mr. Yamada'.\n- Why other choices are incorrect:\n  - に (ni): Can be used for one-way direction (e.g. 山田さんに電話をかける - make a phone call to Mr. Yamada), but for a reciprocal conversation ('talking with'), 'と' is the most natural fit.\n  - を (o): Yamada-san is not a direct object of the verb 話す.\n  - で (de): Represents location or means (電話で is already used for 'by phone').",
            ja: "【翻訳】田中さんは山田さんと電話で話しています。\n・文法ポイント：共同で動作を行う相手（〜と一緒に）を示す助詞「と」の用法です。\n・解説：会話をする（話す）、相談するなど、双方向のやり取りを行う相手を指定する際には「[人] と 話す（talk with）」の形で助詞「と」を使用します。\n・他の選択肢について：\n  - 「に」は一方的な動作の宛先を示す際に使いますが（例：山田さんに電話をかける）、対話している状態には「と」が最も適しています。\n  - 「を」は直接目的語を表します。\n  - 「で」は手段・道具を表します（「電話で」の箇所ですでに使われています）。"
        }
    },
    {
        id: "n5_mock1_gr_06",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "９時 （　　　） ５時まで はたらきます。",
        choices: ["から", "まで", "に", "で"],
        answer: "から",
        explanation: {
            en: "Translation: I work from 9 o'clock to 5 o'clock.\n- Grammatical point: Time/Space boundary markers '〜から〜まで' (from ~ to/until ~).\n- Explanation: 'から' (kara) indicates the starting point (from 9:00) and 'まで' (made) indicates the ending point (until 5:00).\n- Why other choices are incorrect:\n  - まで (made): Means 'until'. Having '９時まで５時まで' is redundant and meaningless.\n  - に (ni): Points to a specific, single point in time (e.g. ９時に起きる), but cannot form the 'from... to...' construct paired with 'まで'.\n  - で (de): Indicates location, means, or limits, not starting points of time.",
            ja: "【翻訳】9時から5時まで働きます。\n・文法ポイント：時間や場所の起点・終点を表す「〜から〜まで（from ~ to ~）」の相関表現です。\n・解説：開始の起点を示す「から（from）」と、終了の終点を示す「まで（until）」がセットになっており、「9時から（from 9:00）」が入ります。\n・他の選択肢について：\n  - 「まで」を入れてしまうと「9時まで5時まで」となり、日本語として成り立ちません。\n  - 「に」はピンポイントの時間（例：9時に行く）を指定しますが、後ろの「まで」と繋がりません。\n  - 「で」は期限などを表すことがありますが、起点には使えません。"
        }
    },
    {
        id: "n5_mock1_gr_07",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "ちょっと まどを （　　　） も いいですか。",
        choices: ["あける", "あけて", "あけます", "あけない"],
        answer: "あけて",
        explanation: {
            en: "Translation: Is it okay if I open the window a little? / May I open the window?\n- Grammatical point: Requesting permission '〜てもいいですか' (May I ~?).\n- Explanation: This sentence structure requires the verb in its 'te-form' (て形) + もいいですか. The verb is 開ける (あける - to open, Group 2 / Ru-verb). Its te-form is あけて (akete).\n- Verb conjugation overview:\n  - あける (Dictionary form)\n  - あけて (Te-form) (Correct)\n  - あけます (Masu-form)\n  - あけない (Nai-form / negative)",
            ja: "【翻訳】ちょっと窓を開けてもいいですか。\n・文法ポイント：許可を求める文表現「〜てもいいですか（May I ~?）」の用法です。\n・解説：相手に許可を得る表現は「動詞のて形 ＋ もいいですか」のルールに従います。動詞「開ける（あける：グループ2）」のて形は「あけて」になります。\n・選択肢の活用形：\n  - あける：辞書形（原形）\n  - あけて：て形 ※正解\n  - あけます：ます形\n  - あけない：ない形（否定形）"
        }
    },
    {
        id: "n5_mock1_gr_08",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "ここに くるまを （　　　） ください。",
        choices: ["とめない", "とめなくて", "とめないで", "とめません"],
        answer: "とめないで",
        explanation: {
            en: "Translation: Please do not park your car here.\n- Grammatical point: Requesting negative action / Polite prohibition '〜ないでください' (Please do not ~).\n- Explanation: The pattern for politely asking someone not to do something is '動詞ない形 + で + ください'. The verb is 止める (とめる - to stop/park, Group 2). Its nai-form is とめない (tomenai). Therefore, the correct phrase is とめないでください.\n- Why other choices are incorrect:\n  - とめない (tomenai): Lacks the particle 'で' to connect with 'ください'.\n  - とめなくて (tomenakute): The -te form of the negative (-nakute) is used for reasons or contrast, not polite requests.\n  - とめません (tome-masen): Polite negative form, cannot connect directly to 'ください'.",
            ja: "【翻訳】ここに車を止めないでください。\n・文法ポイント：丁寧な禁止・指示を表す「〜ないでください（Please do not ~）」の文型です。\n・解説：誰かに特定の行動をしないよう求める際は「動詞のない形 ＋ で ＋ ください」のルールを使います。動詞「止める（とめる：グループ2）」のない形は「とめない」なので、「とめないで」が入ります。\n・他の選択肢について：\n  - 「とめない」は「で」が不足しているため、「ください」に接続できません。\n  - 「とめなくて」は原因・理由・並列を表す接続（〜でなくて）のため不適合です。\n  - 「とめません」は丁寧な否定（ます形）であり、「ください」とは繋がりません。"
        }
    },
    {
        id: "n5_mock1_gr_09",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "田中さんは ギターを （　　　） ことが できます。",
        choices: ["ひく", "ひきます", "ひいて", "ひかない"],
        answer: "ひく",
        explanation: {
            en: "Translation: Mr. Tanaka can play the guitar.\n- Grammatical point: Expressing ability '〜ことができる' (can do ~).\n- Explanation: The grammatical pattern for expressing potential or ability is '動詞辞書形 (Dictionary form) + ことが + できます/できる'. The verb for playing string instruments (like guitar, piano) is 弾く (ひく - hiku). Its dictionary form is 'ひく'.\n- Why other choices are incorrect:\n  - ひきます (masu-form), ひいて (te-form), and ひかない (nai-form) cannot precede 'ことが できます'.",
            ja: "【翻訳】田中さんはギターを弾くことができます。\n・文法ポイント：能力・可能を表す文型「〜ことができる（can do ~）」の用法です。\n・解説：〜することができるという能力を表現する場合、動詞の「辞書形（原形）」に「ことができます」を接続します。楽器を演奏する「弾く（ひく）」の辞書形は「ひく」が正解です。\n・他の選択肢について：「ひきます（ます形）」「ひいて（て形）」「ひかない（ない形）」は「ことができる」の前に直接置くことはできません。"
        }
    },
    {
        id: "n5_mock1_gr_10",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "いま すんでいる へやは あまり （　　　）。",
        choices: ["ひろいです", "ひろくないです", "ひろかったです", "ひろくなかったです"],
        answer: "ひろくないです",
        explanation: {
            en: "Translation: The room I am living in now is not very spacious.\n- Grammatical points: Co-occurrence of 'あまり' with negative forms, and tense agreement ('いま' - now).\n- Explanation:\n  1. The adverb 'あまり' (amari) when modifying adjectives/verbs requires a negative conjugation, meaning 'not very...' or 'not much...'. This eliminates 'ひろいです'.\n  2. The time frame specified is 'いま すんでいる' (currently living - present tense). This eliminates past-tense negative 'ひろくなかったです'.\n  3. Therefore, the present negative form 'ひろくないです' (not spacious/wide) is correct.\n- Adjective Conjugation (ひろい):\n  - Present Positive: ひろいです\n  - Present Negative: ひろくないです / ひろくありません\n  - Past Positive: ひろかったです\n  - Past Negative: ひろくなかったです / ひろくありませんでした",
            ja: "【翻訳】今住んでいる部屋はあまり広くないです。\n・文法ポイント：副詞「あまり（not very）」の否定呼応と、現在の時制（テンポス）の判断です。\n・解説：\n  1. 「あまり」という副詞は、後ろに必ず「否定表現」を伴って「あまり〜ない（あまり広くない＝そんなに広くない）」という形を作ります。よって肯定の「ひろいです」は除外されます。\n  2. 文頭に「いま住んでいる（currently living）」とあるため、時制は【現在】です。よって過去否定の「ひろくなかったです」は不適切です。\n  3. したがって、現在否定形の「ひろくないです（not wide/spacious）」が正解になります。"
        }
    },
    {
        id: "n5_mock1_gr_11",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "先週 見た 映画は あまり （　　　）。",
        choices: ["おもしろいです", "おもしろかったです", "おもしろくないです", "おもしろくなかったです"],
        answer: "おもしろくなかったです",
        explanation: {
            en: "Translation: The movie I watched last week was not very interesting.\n- Grammatical points: Co-occurrence of 'あまり' with negative forms, and tense agreement ('先週' - last week).\n- Explanation:\n  1. The adverb 'あまり' demands a negative verb/adjective conjugation (eliminating 'おもしろいです' and 'おもしろかったです').\n  2. The timeline is established by '先週見た' (watched last week - past tense). This eliminates the present negative 'おもしろくないです'.\n  3. Thus, the past negative form 'おもしろくなかったです' (was not interesting) is the only correct answer.",
            ja: "【翻訳】先週見た映画はあまり面白くなかったです。\n・文法ポイント：副詞「あまり」の否定呼応と、過去の時制（先週）の判断です。\n・解説：\n  1. 副詞「あまり」は後ろに「否定表現」を取ります。これにより肯定の「おもしろいです」「おもしろかったです」が選択肢から外れます。\n  2. 主語の修飾節が「先週（昨週：past week）見た映画」となっており、過去の出来事に対する感想・評価を述べているため、時制は【過去】になります。\n  3. したがって、過去否定形の「おもしろくなかったです（was not interesting）」が正解です。"
        }
    },
    {
        id: "n5_mock1_gr_12",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "すみませんが、しおを （　　　）。",
        choices: ["とって", "とります", "とってください", "とらないで"],
        answer: "とってください",
        explanation: {
            en: "Translation: Excuse me, but please pass (take) the salt.\n- Grammatical point: Polite request '〜てください' (Please do ~).\n- Explanation: 'すみませんが' (Excuse me, but...) signals a request. The polite request formula is '動詞のて形 + ください'. The verb is 取る (とる - to take/pass). Its te-form is とって (totte). Therefore, 'とってください' (please pass it to me) is correct.\n- Why other choices are incorrect:\n  - とって (totte): Too casual/abrupt on its own in a polite framing with 'すみませんが'.\n  - とります (torimasu): Standard polite present form, cannot make a request.\n  - とらないで (toranaide): Means 'please do not take/pass' (negative request), which contradicts the need for salt.",
            ja: "【翻訳】すみませんが、塩を取ってください。\n・文法ポイント：相手に依頼をする表現「〜てください（Please do ~）」の用法です。\n・解説：「すみませんが（Excuse me, but...）」という前置き表現から、丁寧にお願いする文脈であることが分かります。依頼をする際は「動詞のて形 ＋ ください」を用いるため、「取って（取るのて形）＋ ください」が正解です。\n・他の選択肢について：\n  - 「とって」は口語で依頼に使えますが、目上の人や丁寧な場面では「ください」が必須です。\n  - 「とります」は単なる宣言・事実表明であり、依頼になりません。\n  - 「とらないで」は「取らないでください（don't take）」の略になり、文脈（塩を求めている）と逆になります。"
        }
    },
    {
        id: "n5_mock1_gr_13",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "あしたは （　　　）へ 行きますか。",
        choices: ["だれ", "いつ", "なに", "どこ"],
        answer: "どこ",
        explanation: {
            en: "Translation: Where will you go tomorrow?\n- Grammatical point: Interrogative pronouns combined with directional particle へ (e).\n- Explanation: The particle 'へ' represents direction or destination (headed toward...). Therefore, the question must ask about a 'place', requiring the interrogative pronoun 'どこ' (where).\n- Why other choices are incorrect:\n  - だれ (who) -> Pairs with 'と' (with whom) or 'が' (who),\n  - いつ (when) -> Represents time, doesn't take 'へ' directional particle,\n  - なに (what) -> Used for objects, usually paired with 'を' or 'が'.",
            ja: "【翻訳】明日はどこへ行きますか。\n・文法ポイント：目的地を尋ねる疑問名詞と助詞「へ」の組み合わせです。\n・解説：空欄の直後にある助詞「へ」は「移動の方向・目的地（to / toward）」を示す助詞です。このため、尋ねる対象は「場所」でなければならず、場所を表す疑問詞「どこ（where）」が入ります。\n・他の選択肢について：\n  - 「だれ」は人（who）であり、「だれと行きますか」のように使います。\n  - 「いつ」は時間（when）を表し、「へ」は付きません。\n  - 「なに」は物事（what）を表し、「なにをしに行きますか」のように使います。"
        }
    },
    {
        id: "n5_mock1_gr_14",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "この テストは （　　　） むずかしくないです。",
        choices: ["とても", "たいへん", "ぜんぜん", "すこし"],
        answer: "ぜんぜん",
        explanation: {
            en: "Translation: This test is not difficult at all.\n- Grammatical point: Co-occurrence of 'ぜんぜん' (zenzen) with negative constructions.\n- Explanation: The adverb 'ぜんぜん' (全然) is highly paired with negative inflections ('〜ない') to mean 'not at all...'. Since the sentence ends in 'むずかしくないです' (not difficult - negative), 'ぜんぜん' is the appropriate modifier.\n- Why other choices are incorrect:\n  - とても (very) and たいへん (greatly/very) modify positive adjectives (e.g. とてもむずかしいです - very difficult).\n  - すこし (a little) can modify negative, but 'すこし〜ない' is far less natural in N5 standards compared to the absolute negative partner 'ぜんぜん〜ない'.",
            ja: "【翻訳】このテストは全然難しくないです。\n・文法ポイント：否定表現と呼応する副詞「ぜんぜん（not at all）」の使い方です。\n・解説：文末が「むずかしくないです（難しくない：否定形）」になっていることに注目します。日本語では「全然 ＋ 否定形（全然〜ない）」で「全く〜ない」という意味を表す強力なコンビネーションがあります。そのため「ぜんぜん」が正解です。\n・他の選択肢について：\n  - 「とても」「たいへん」は肯定的な強調（例：とても難しいです）に使われます。\n  - 「すこし（a little）」も「少し難しい」など肯定で使われるのが一般的です。"
        }
    },
    {
        id: "n5_mock1_gr_15",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "わたしは らいねん にほんへ いきたい （　　　）。",
        choices: ["です", "ます", "でした", "ました"],
        answer: "です",
        explanation: {
            en: "Translation: I want to go to Japan next year.\n- Grammatical point: Expressing desire '〜たい' (want to do) and polite endings.\n- Explanation: The suffix '〜たい' (tai) behaves grammatically just like an i-adjective (い形容詞). To make it polite, we simply add 'です' (desu). It cannot be followed by 'ます' (which only attaches directly to verb stems, e.g. 行きます).\n- Tense Check: 'らいねん' (next year) refers to a future event, so past-tense endings 'でした' or 'ました' are incorrect.",
            ja: "【翻訳】私は来年日本へ行きたいです。\n・文法ポイント：希望を表す「〜たい（want to ~）」の丁寧語結びです。\n・解説：「〜たい」は、活用が「い形容詞」と同じになります。そのため、文末を丁寧にする時は「〜たい ＋ です」と結びます。動詞の後ろに付く「ます」は接続できません。\n・時制の確認：文頭に「らいねん（来年：next year）」という未来の予定があるため、過去形の「でした」「ました」は誤りです。"
        }
    },
    {
        id: "n5_mock1_gr_16",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "あしたは （　　　）へ 行きますか。",
        choices: ["だれ", "いつ", "なに", "どこ"],
        answer: "どこ",
        explanation: {
            en: "Translation: Where will you go tomorrow?\n- Grammatical point: This is identical to Question 13. Directional particle 'へ' requires a place-seeking interrogative 'どこ'.",
            ja: "【翻訳】明日はどこへ行きますか。\n・文法ポイント：目的地を尋ねる疑問詞です。助詞「へ（移動の目的地）」があるため、場所を示す疑問詞「どこ（where）」が入ります。（問題13と同じ形式です）"
        }
    },

    // ==========================================
    // 問題2: 文の組み立て (Syntax) — 5問
    // 「★に入る最もよいものを選びなさい」
    // ==========================================
    {
        id: "n5_mock1_gr_17",
        examSection: "GRAMMAR_READING",
        type: "syntax",
        taskLabel: "文の組み立て",
        display: "きのう ＿＿ ＿＿ ★ ＿＿ ました。",
        question: "きのう ___ ___ _★_ ___ ました。",
        choices: ["本を", "で", "としょかん", "よみ"],
        answers: [["としょかん", "で", "本を", "よみ"]],
        answer: "本を",
        explanation: {
            en: "Translation: Yesterday, I read a book at the library.\n- Sentence Construction Strategy:\n  1. The final verb ending is 'ました' (past polite). The verb stem 'よみ' (from よみます / read) connects directly to 'ました', forming 'よみました' at the end.\n  2. This leaves '本を' (book + object particle), 'で' (at - location particle), and 'としょかん' (library).\n  3. Location marker 'で' must succeed the noun 'としょかん' -> 'としょかんで' (at the library).\n  4. The object '本を' must sit before the verb 'よみました'.\n  5. Full order: きのう [としょかん(2)] [で(1)] [★ 本を(0)] [よみ(3)] ました。\n  - Star position contains: 本を (Choice 1).",
            ja: "【翻訳】昨日、図書館で本を読みました。\n・文の組み立て手順：\n  1. 文末の「〜ました」の前に来るのは、動詞の連用形（ます形語幹）である「よみ（3）」です。「よみました」となります。\n  2. 残りのパーツ「本を」「で」「としょかん」を配置します。場所を表す助詞「で」は名詞「としょかん」の後ろに付くため、「としょかんで（2→1）」となります。\n  3. 目的語の「本を（0）」が動詞「よみました」の前に来ます。\n  4. 全体の並び順：「きのう [としょかん] [で] [★ 本を] [よみ] ました。」となり、★に入るのは「本を」です。"
        },
        correctOrder: [2, 1, 0, 3]
    },
    {
        id: "n5_mock1_gr_18",
        examSection: "GRAMMAR_READING",
        type: "syntax",
        taskLabel: "文の組み立て",
        display: "くだものの なかで ＿＿ ＿＿ ★ ＿＿ です。",
        question: "くだものの なかで ___ ___ _★_ ___ です。",
        choices: ["すきな", "りんご", "いちばん", "ものは"],
        answers: [["いちばん", "すきな", "ものは", "りんご"]],
        answer: "ものは",
        explanation: {
            en: "Translation: Among fruits, the thing I like the most is apples.\n- Sentence Construction Strategy:\n  1. The sentence compares items: 'くだものの なかで' (among fruits).\n  2. The pattern 'A は B です' (A is B) is formed here. Looking at the choices, 'りんご' (apple) fits at the end: 'りんご です'.\n  3. The noun-modifying clause 'what I like most' modifies 'ものは' (the thing).\n  4. 'いちばん' (most/number one) modifies the adjective 'すきな' (favorite/liked).\n  5. Therefore, the phrase 'いちばん すきな ものは' (the thing I like the most) acts as the subject.\n  6. Full order: くだものの なかで [いちばん(2)] [すきな(0)] [★ ものは(3)] [りんご(1)] です。\n  - Star position contains: ものは (Choice 4).",
            ja: "【翻訳】果物の中で一番好きなものはリンゴです。\n・文の組み立て手順：\n  1. 「くだものの なかで（果物の中で）」という範囲指定があります。\n  2. 文末の「〜です」の前に名詞「りんご（1）」を置くことで、「〜はりんごです」という骨組みを作ることができます。\n  3. 残りの「すきな」「いちばん」「ものは」の繋がりを考えます。「いちばん（一番：最も）（2）」がな形容詞「すきな（0）」を修飾し、それが名詞「ものは（3）」を説明して「一番好きなものは」という主語節を構成します。\n  4. 全体の並び順：「くだものの なかで [いちばん] [すきな] [★ ものは] [りんご] です。」となり、★に入るのは「ものは」です。"
        },
        correctOrder: [2, 0, 3, 1]
    },
    {
        id: "n5_mock1_gr_19",
        examSection: "GRAMMAR_READING",
        type: "syntax",
        taskLabel: "文の組み立て",
        display: "わたしが ＿＿ ＿＿ ★ ＿＿ です。",
        question: "わたしが ___ ___ _★_ ___ です。",
        choices: ["おかしは", "きのう", "これ", "つくった"],
        answers: [["きのう", "つくった", "おかしは", "これ"]],
        answer: "おかしは",
        explanation: {
            en: "Translation: The sweets I made yesterday are these.\n- Sentence Construction Strategy:\n  1. The subject clause starts with 'わたしが' (I - subject marker in relative clauses).\n  2. This indicates a relative clause modifying a noun. The verb is 'つくった' (made) and the noun being modified is 'おかしは' (as for the sweets). Thus: 'わたしが きのう つくった おかしは' (As for the sweets I made yesterday).\n  3. 'これ です' (is this) forms the predicate at the end of the sentence.\n  4. Full order: わたしが [きのう(1)] [つくった(3)] [★ おかしは(0)] [これ(2)] です。\n  - Star position contains: おかしは (Choice 1).",
            ja: "【翻訳】私が昨日作ったお菓子はこれです。\n・文の組み立て手順：\n  1. 「わたしが」で始まる節は、名詞を修飾する「連体修飾節」になります。動詞「つくった（4）」＋名詞「おかしは（1）」を繋ぎます。\n  2. 時を表す「きのう（2）」を動詞の前に置いて「わたしが きのう つくった おかしは」＝「私が昨日作ったお菓子は」という主語ブロックを作ります。\n  3. 残った「これ（3）」を最後に入れて「これ です（is this）」と結びます。\n  4. 全体の並び順：「わたしが [きのう] [つくった] [★ おかしは] [これ] です。」となり、★に入るのは「おかしは」です。"
        },
        correctOrder: [1, 3, 0, 2]
    },
    {
        id: "n5_mock1_gr_20",
        examSection: "GRAMMAR_READING",
        type: "syntax",
        taskLabel: "文の組み立て",
        display: "ここに ＿＿ ＿＿ ★ ＿＿ ください。",
        question: "ここに ___ ___ _★_ ___ ください。",
        choices: ["くるまを", "とめ", "ない", "で"],
        answers: [["くるまを", "とめ", "ない", "で"]],
        answer: "ない",
        explanation: {
            en: "Translation: Please do not park your car here.\n- Sentence Construction Strategy:\n  1. The final phrase 'ください' (please) immediately suggests the request patterns '〜てください' or '〜ないでください'.\n  2. Seeing the choices 'とめ' (stop/park - verb stem), 'ない' (not), and 'で' (particle), we reconstruct the negative request '〜ないでください' (Please do not ~).\n  3. The conjugation is: 'とめ (1)' + 'ない (2)' + 'で (3)' = とめないで (don't park).\n  4. 'くるまを' (1 - direct object) is placed before the verb.\n  5. Full order: ここに [くるまを(0)] [とめ(1)] [★ ない(2)] [で(3)] ください。\n  - Star position contains: ない (Choice 3).",
            ja: "【翻訳】ここに車を止めないでください。\n・文の組み立て手順：\n  1. 文末の「ください」を見て、「〜てください」または「〜ないでください」の文型を連想します。\n  2. 選択肢に「とめ（止めるの語幹）」「ない（否定）」「で（接続助詞）」があるため、「〜ないでください（don't do ~）」の文型を組み立てます。動詞と接続して「とめ（1）」「ない（2）」「で（3）」になります。\n  3. 目的語「くるまを（0）」をその前に配置します。\n  4. 全体の並び順：「ここに [くるまを] [とめ] [★ ない] [で] ください。」となり、★に入るのは「ない」です。"
        },
        correctOrder: [0, 1, 2, 3]
    },
    {
        id: "n5_mock1_gr_21",
        examSection: "GRAMMAR_READING",
        type: "syntax",
        taskLabel: "文の組み立て",
        display: "えきまで ＿＿ ＿＿ ★ ＿＿ かかります。",
        question: "えきまで ___ ___ _★_ ___ かかります。",
        choices: ["バスで", "ぐらい", "２０分", "いくと"],
        answers: [["バスで", "いくと", "２０分", "ぐらい"]],
        answer: "２０分",
        explanation: {
            en: "Translation: If you go by bus, it takes about 20 minutes to the station.\n- Sentence Construction Strategy:\n  1. The predicate 'かかります' (takes time/money) demands a duration or amount. '２０分 ぐらい' (about 20 minutes) matches perfectly. Thus, '[Duration] ぐらい かかります' fits at the end.\n  2. This leaves 'バスで' (by bus) and 'いくと' (if you go / when you go). 'いくと' is a conditional ('if/when you go').\n  3. Reconstructing the sequence: 'えきまで バスで いくと' (If you go to the station by bus...).\n  4. Full order: えきまで [バスで(0)] [いくと(3)] [★ ２０分(2)] [ぐらい(1)] かかります。\n  - Star position contains: ２０分 (Choice 3).",
            ja: "【翻訳】駅までバスで行くと20分ぐらいかかります。\n・文の組み立て手順：\n  1. 文末の「かかります（要する）」に着目すると、その前には時間幅を示す「２０分（2）」「ぐらい（1）」が入ることがわかります（20分ぐらいかかります）。\n  2. 残りの「バスで（0）」と「いくと（3）」を接続します。「えきまで バスで いくと（駅までバスで行くと：条件）」という順になります。\n  3. 全体の並び順：「えきまで [バスで] [いくと] [★ ２０分] [ぐらい] かかります。」となり、★に入るのは「２０分」です。"
        },
        correctOrder: [0, 3, 2, 1]
    },

    // ==========================================
    // 問題3: 文章の文法 (Text Grammar) — 5問
    // 同一パッセージから出題
    // ==========================================
    {
        id: "n5_mock1_gr_22",
        examSection: "GRAMMAR_READING",
        type: "grammar_passage",
        taskLabel: "文章の文法",
        passage: "「さくらさんへ\n　お元気ですか。わたしは 今、京都に （22）。\n　きのう、京都の ふるい おてらへ 行きました。おてらは とても （23）。\n　それから、ちかくの 店で おいしい おかしを （24） 食べました。\n　あしたは ともだちと 山へ （25）。\n　また （26） 書きます。\n　　　　　　　　　マリアより」",
        question: "（22）に なにを いれますか。",
        choices: ["います", "あります", "きました", "いきました"],
        answer: "います",
        explanation: {
            en: "Translation: I am in Kyoto now.\n- Explanation: The subject is 'わたし' (I - a human/living being). To express the presence of living beings in a place, we use the verb 'います' (imasu). 'あります' is only used for inanimate objects. 'きました' (came) or 'いきました' (went) do not fit the static state description of '今' (now).",
            ja: "【翻訳】私は今、京都にいます。\n・解説：主語は「わたし（マリア：人間＝生物）」です。生物の存在（居場所）を表す際は動詞「います」を使います。\n・他の選択肢について：\n  - 「あります」は無生物（物や植物）に使われます。\n  - 「きました（来ました）」「いきました（行きました）」は移動の動作であり、状態を表す「今、〜に」という現在の静止状態には合いません。"
        }
    },
    {
        id: "n5_mock1_gr_23",
        examSection: "GRAMMAR_READING",
        type: "grammar_passage",
        taskLabel: "文章の文法",
        passage: "「さくらさんへ\n　お元気ですか。わたしは 今、京都に （22）。\n　きのう、京都の ふるい おてらへ 行きました。おてらは とても （23）。\n　それから、ちかくの 店で おいしい おかしを （24） 食べました。\n　あしたは ともだちと 山へ （25）。\n　また （26） 書きます。\n　　　　　　　　　マリアより」",
        question: "（23）に なにを いれますか。",
        choices: ["きれいでした", "きれいです", "きれいじゃないです", "きれいじゃありません"],
        answer: "きれいでした",
        explanation: {
            en: "Translation: The temple was very beautiful.\n- Explanation: The time marker is 'きのう' (yesterday), indicating the temple visit is a completed past event. Therefore, the adjective 'きれい' (na-adjective: beautiful/clean) must be conjugated into the past tense. The past polite form is 'きれいでした'.\n- Conjugation comparison of choices:\n  - きれいでした (Past positive - Correct)\n  - きれいです (Present positive)\n  - きれいじゃないです / きれいじゃありません (Present negative)",
            ja: "【翻訳】お寺はとてもきれいでした。\n・解説：前文に「きのう（昨日：yesterday）」とお寺へ行った過去の出来事について書かれています。したがって、お寺の感想を表す形容動詞（な形容詞）「きれい」も過去形でなければならず、「きれいでした（past polite）」が正解になります。\n・他の選択肢はすべて現在形（肯定・否定）のため、過去の文脈に合いません。"
        }
    },
    {
        id: "n5_mock1_gr_24",
        examSection: "GRAMMAR_READING",
        type: "grammar_passage",
        taskLabel: "文章の文法",
        passage: "「さくらさんへ\n　お元気ですか。わたしは 今、京都に （22）。\n　きのう、京都の ふるい おてらへ 行きました。おてらは とても （23）。\n　それから、ちかくの 店で おいしい おかしを （24） 食べました。\n　あしたは ともだちと 山へ （25）。\n　また （26） 書きます。\n　　　　　　　　　マリアより」",
        question: "（24）に なにを いれますか。",
        choices: ["かいました", "かう", "かいます", "かって"],
        answer: "かって",
        explanation: {
            en: "Translation: And then, I bought and ate delicious sweets at a nearby shop.\n- Explanation: When connecting sequential actions (buying sweets -> eating them), we use the 'te-form' (て形) of the first verb. The verb is 買う (かう - to buy), and its te-form is 'かって' (katte). This creates the continuous action chain '買って 食べました' (bought and ate).\n- Why other choices are incorrect: 'かいました', 'かう', and 'かいます' cannot join directly with another verb like '食べました' without particles or grammatical structure.",
            ja: "【翻訳】それから、近くの店で美味しいお菓子を買って食べました。\n・解説：2つの動作を連続して行う順番を示す表現（お菓子を買う ＋ 食べる）には、1つ目の動詞を「て形」で接続します。「買う（かう：グループ1）」のて形は促音化して「買って（かって）」になるため、これが正解です。\n・他の選択肢（かいました、かう、かいます）は、直後の「食べました」という動詞に直接繋げることができません。"
        }
    },
    {
        id: "n5_mock1_gr_25",
        examSection: "GRAMMAR_READING",
        type: "grammar_passage",
        taskLabel: "文章の文法",
        passage: "「さくらさんへ\n　お元気ですか。わたしは 今、京都に （22）。\n　きのう、京都の ふるい おてらへ 行きました。おてらは とても （23）。\n　それから、ちかくの 店で おいしい おかしを （24） 食べました。\n　あしたは ともだちと 山へ （25）。\n　また （26） 書きます。\n　　　　　　　　　マリアより」",
        question: "（25）に なにを いれますか。",
        choices: ["いきました", "いきます", "いって", "いきません"],
        answer: "いきます",
        explanation: {
            en: "Translation: Tomorrow, I will go to the mountains with my friend.\n- Explanation: The sentence begins with 'あした' (tomorrow), which indicates a future event or plan. Future actions in Japanese are expressed using the present/non-past tense. Thus, '行きます' (will go) is the correct form.\n- Why other choices are incorrect:\n  - いきました (went): Past tense, incompatible with 'tomorrow'.\n  - いって (go and...): Te-form, cannot end a sentence naturally here.\n  - いきません (won't go): Grammatically possible, but contextually Maria is sharing her exciting travel plans, so the positive '行きます' is appropriate.",
            ja: "【翻訳】明日は友達と山へ行きます。\n・解説：文頭に「あした（明日：tomorrow）」とあるため、未来の予定を述べています。日本語で未来の予定や習慣は現在の動詞（非過去形）で表すため、「行きます（いきます）」が正解です。\n・他の選択肢について：\n  - 「いきました」は過去形なので明日の予定には使えません。\n  - 「いって」は文末を結ぶことができません。\n  - 「いきません」は否定形で、旅行を楽しんでいるマリアの計画（文脈）と矛盾します。"
        }
    },
    {
        id: "n5_mock1_gr_26",
        examSection: "GRAMMAR_READING",
        type: "grammar_passage",
        taskLabel: "文章の文法",
        passage: "「さくらさんへ\n　お元気ですか。わたしは 今、京都に （22）。\n　きのう、京都の ふるい おてらへ 行きました。おてらは とても （23）。\n　それから、ちかくの 店で おいしい おかしを （24） 食べました。\n　あしたは ともだちと 山へ （25）。\n　また （26） 書きます。\n　　　　　　　　　マリアより」",
        question: "（26）に なにを いれますか。",
        choices: ["てがみを", "てがみで", "てがみに", "てがみが"],
        answer: "てがみを",
        explanation: {
            en: "Translation: I will write a letter to you again.\n- Grammatical point: Direct object marker particle を (o).\n- Explanation: The verb is '書きます' (to write). The noun 'てがみ' (letter) is the direct object of the writing action, meaning 'write a letter'. Therefore, it must be marked with the object particle 'を' ('てがみを書きます').\n- Why other choices are incorrect:\n  - てがみで (by letter): Means the medium of writing (e.g. てがみで知らせる - inform by letter), but 'write a letter itself' is 'てがみを書く'.\n  - てがみに (in/on the letter): (e.g. てがみに書く - write inside the letter), but the overall sentence means 'I will write a letter (to you)'.\n  - てがみが (letter as subject).",
            ja: "【翻訳】また手紙を書きます。\n・解説：文末の「書きます（write）」という動作の直接の目的語は「てがみ（手紙：letter）」です。「〜を書く（write ~）」の「〜」にあたる部分には助詞の「を」を使うため、「てがみを」が最も自然です。\n・他の選択肢について：\n  - 「で」は手段になり（手紙という手段で書く）、不自然です。\n  - 「に」は書く対象の紙面や宛先を指すため、手紙自体を書く行為には合いません。\n  - 「が」は主語を表します。"
        }
    },

    // ==========================================
    // 問題4: 内容理解・短文 (Short Reading) — 3問
    // ==========================================
    {
        id: "n5_mock1_gr_27",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（短文）",
        passage: "わたしの かぞくは ちちと ははと あねが います。わたしは ４にんかぞくです。あねは だいがくせいで、わたしは こうこうせいです。ちちは かいしゃいんで、ははは びょういんで はたらいて います。",
        question: "この 人の おかあさんは どこで はたらいて いますか。",
        choices: ["がっこう", "かいしゃ", "びょういん", "だいがく"],
        answer: "びょういん",
        explanation: {
            en: "Translation of Passage:\n'My family consists of my father, my mother, and my older sister. I have a four-person family. My older sister is a university student, and I am a high school student. My father is a company employee, and my mother works at a hospital.'\n\nExplanation of Answer:\n- The question asks: 'Where does this person's mother work?'\n- Looking at the very last sentence: 'ははは びょういんで はたらいて います' (My mother works at a hospital).\n- 'はは' (haha) is 'mother', and 'びょういん' (byōin) is 'hospital'. Therefore, Choice 3 (びょういん) is the correct answer.\n- Incorrect choices:\n  - がっこう (school): Not mentioned.\n  - かいしゃ (company): This is where the father (ちち) works.\n  - だいがく (university): This is where the sister (あね) studies.",
            ja: "【パッセージ訳】\n「私の家族は父と母と姉がいます。私は4人家族です。姉は大学生で、私は高校生です。父は会社員で、母は病院で働いています。」\n\n【解説】\n・質問は「この人のお母さんはどこで働いていますか」です。\n・文章の最後の部分に「はは（母）は びょういん（病院）で はたらいて います」と明確に記載されています。\n・したがって、「びょういん（病院）」が正解です。\n・他の選択肢について：\n  - 「がっこう（学校）」：本文に登場しません。\n  - 「かいしゃ（会社）」：お父さん（ちち）の職場です。\n  - 「だいがく（大学）」：お姉さん（あね）が通っている場所です。"
        }
    },
    {
        id: "n5_mock1_gr_28",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（短文）",
        passage: "「田中さん、きのうは ありがとうございました。本を かりましたが、まだ よんで いません。あしたの ゆうがた、かえします。」",
        question: "いつ 本を かえしますか。",
        choices: ["きのう", "きょうの ゆうがた", "あしたの あさ", "あしたの ゆうがた"],
        answer: "あしたの ゆうがた",
        explanation: {
            en: "Translation of Note:\n'Mr. Tanaka, thank you very much for yesterday. I borrowed a book, but I haven't read it yet. I will return it tomorrow evening.'\n\nExplanation of Answer:\n- The question asks: 'When will the person return the book?'\n- In the final sentence of the note, it states: 'あしたの ゆうがた、かえします' (I will return it tomorrow evening).\n- 'かえす' (kaesu / 返す) means to return/give back.\n- Therefore, Choice 4 (あしたの ゆうがた) is the correct answer.\n- Incorrect choices:\n  - きのう (yesterday): This is when the book was borrowed / when they met.\n  - きょうの ゆうがた (this evening): Incorrect date.\n  - あしたの あさ (tomorrow morning): Incorrect time of day.",
            ja: "【メモ訳】\n「田中さん、昨日はありがとうございました。本を借りましたが、まだ読んでいません。明日の夕方、返します。」\n\n【解説】\n・質問は「いつ本を返しますか」です。\n・メモの最後の文に「あしたの ゆうがた（明日の夕方）、かえします（返します）」と書いてあります。\n・よって、「あしたの ゆうがた」が正解です。\n・他の選択肢について：\n  - 「きのう（昨日）」：本を借りた日です。\n  - 「きょうの ゆうがた（今日の夕方）」：日付が違います。\n  - 「あしたの あさ（明日の朝）」：時間帯が違います。"
        }
    },
    {
        id: "n5_mock1_gr_29",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（短文）",
        passage: "（デパートの あんない）\n１かい：くつ、かばん\n２かい：おんなの人の ふく\n３かい：おとこの人の ふく\n４かい：ほん、ぶんぼうぐ",
        question: "ノートを かいたいです。なんがいへ いきますか。",
        choices: ["１かい", "２かい", "３かい", "４かい"],
        answer: "４かい",
        explanation: {
            en: "Translation of Directory:\n'(Department Store Directory)\n1st Floor: Shoes, Bags\n2nd Floor: Women's Clothes\n3rd Floor: Men's Clothes\n4th Floor: Books, Stationery'\n\nExplanation of Answer:\n- The question asks: 'I want to buy a notebook. Which floor should I go to?'\n- A notebook is classified as 'Stationery' (ぶんぼうぐ - 文房具).\n- The directory lists 'stationery' (ぶんぼうぐ) on the 4th floor (４かい).\n- Therefore, Choice 4 (４かい) is the correct answer.\n- Floor quick breakdown:\n  - １かい (1F): Shoes (くつ), Bags (かばん)\n  - ２かい (2F): Women's clothes (おんなの人のふく)\n  - ３かい (3F): Men's clothes (おとこの人のふく)\n  - ４かい (4F): Books (ほん), Stationery (ぶんぼうぐ)",
            ja: "【案内図訳】\n「（デパートの案内）\n1階：靴、カバン\n2階：女性の服\n3階：男性の服\n4階：本、文房具」\n\n【解説】\n・質問は「ノートを買いたいです。何階へ行きますか」です。\n・ノートは「ぶんぼうぐ（文房具）」に該当します。\n・案内図によると、文房具（ぶんぼうぐ）は「４かい（4階）」にあります。\n・したがって、「４かい」が正解です。\n・各階の売り場：\n  - 1階（１かい）：靴、カバン\n  - 2階（２かい）：婦人服\n  - 3階（３かい）：紳士服\n  - 4階（４かい）：本、文房具"
        }
    },

    // ==========================================
    // 問題5: 内容理解・中文 (Medium Reading) — 2問
    // 同一パッセージから2問
    // ==========================================
    {
        id: "n5_mock1_gr_30",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（中文）",
        passage: "「わたしの いちにち」\n\nわたしは まいあさ ６じはんに おきます。おきてから、シャワーを あびます。それから、７じに あさごはんを たべます。あさごはんは いつも パンと コーヒーです。\n　８じに いえを でて、でんしゃで かいしゃへ いきます。かいしゃは ９じから ５じまでです。\n　しごとが おわってから、スーパーで かいものを します。よるは ７じごろ ごはんを たべます。そのあと、テレビを みたり、おんがくを きいたり します。１１じはんに ねます。",
        question: "この ひとは あさごはんの まえに なにを しますか。",
        choices: ["シャワーを あびます。", "コーヒーを のみます。", "いえを でます。", "テレビを みます。"],
        answer: "シャワーを あびます。",
        explanation: {
            en: "Translation of Passage:\n'My Day'\n'I wake up at 6:30 every morning. After waking up, I take a shower. Then, I eat breakfast at 7:00. Breakfast is always bread and coffee. I leave home at 8:00 and go to the company by train. Work is from 9:00 to 5:00. After work is finished, I do shopping at the supermarket. In the evening, I eat dinner around 7:00. After that, I do things like watch TV and listen to music. I go to bed at 11:30.'\n\nExplanation of Answer:\n- The question asks: 'What does this person do before breakfast (あさごはんのまえに)?'\n- Let's trace the morning routine in the passage:\n  1. Wakes up at 6:30 (６じはんにおきます)\n  2. After waking up, takes a shower (おきてから、シャワーをあびます)\n  3. Then, eats breakfast at 7:00 (それから、７じにあさごはんをたべます)\n- Since the shower happens before breakfast, Choice 1 (シャワーを あびます) is correct.\n- Why other choices are incorrect:\n  - コーヒーを のみます: Part of breakfast itself, not done before.\n  - いえを でます: Happens at 8:00 (after breakfast).\n  - テレビを みます: Done in the evening (よる).",
            ja: "【パッセージ訳】\n「私の 一日」\n「私は毎朝6時半に起きます。起きてから、シャワーを浴びます。それから、7時に朝ごはんを食べます。朝ごはんはいつもパンとコーヒーです。\n8時に家を出て、電車で会社へ行きます。会社は9時から5時までです。\n仕事が終わってから、スーパーで買い物をします。夜は7時ごろご飯を食べます。そのあと、テレビを見たり、音楽を聞いたりします。11時半に寝ます。」\n\n【解説】\n・質問は「この人は朝ごはんの前に何をしますか」です。\n・朝の行動スケジュールを本文から読み取ります：\n  1. 6:30に起きる（６じはんにおきます）\n  2. 起きたあと、シャワーを浴びる（おきてから、シャワーをあびます）\n  3. それから、7時に朝ごはんを食べる（７じにあさごはんをたべます）\n・この流れから、朝ごはんの前にしているのは「シャワーを あびます」になります。\n・他の選択肢について：\n  - 「コーヒーを のみます」：朝ごはん（いつもパンとコーヒー）の一部であり、前ではありません。\n  - 「いえを でます」：朝ごはんのあとの8時です。\n  - 「テレビを みます」：仕事が終わったあとの夜の活動です。"
        }
    },
    {
        id: "n5_mock1_gr_31",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（中文）",
        passage: "「わたしの いちにち」\n\nわたしは まいあさ ６じはんに おきます。おきてから、シャワーを あびます。それから、７じに あさごはんを たべます。あさごはんは いつも パンと コーヒーです。\n　８じに いえを でて、でんしゃで かいしゃへ いきます。かいしゃは ９じから ５じまでです。\n　しごとが おわってから、スーパーで かいものを します。よるは ７じごろ ごはんを たべます。そのあと、テレビを みたり、おんがくを きいたり します。１１じはんに ねます。",
        question: "この ひとは いつ かいものを しますか。",
        choices: ["あさごはんの あと", "かいしゃへ いく まえ", "しごとが おわった あと", "よるごはんの あと"],
        answer: "しごとが おわった あと",
        explanation: {
            en: "Explanation of Answer:\n- The question asks: 'When does this person do shopping (いつ かいものを しますか)?'\n- Looking at the second paragraph: 'しごとが おわってから、スーパーで かいものを します' (After work is finished, I do shopping at the supermarket).\n- 'しごと' (work) finishing is equivalent to 'しごとが おわった あと' (after work has finished).\n- Therefore, Choice 3 (しごとが おわった あと) is the correct answer.\n- Why other choices are incorrect:\n  - あさごはんのあと (after breakfast): Leaves home immediately at 8:00.\n  - かいしゃへいくまえ (before going to the company): Takes train straight to work.\n  - よるごはんのあと (after dinner): Watches TV and listens to music, doesn't shop.",
            ja: "【解説】\n・質問は「この人はいつ買い物をしますか」です。\n・本文の「しごとが おわってから（仕事が終わってから）、スーパーで かいものを します」という記述に注目します。\n・「仕事が終わってから」は、選択肢の「しごとが おわった あと（仕事が終わったあと）」と言い換えることができます。したがって、これが正解です。\n・他の選択肢について：\n  - 「あさごはんのあと」や「かいしゃへいくまえ」は、すぐに会社へ通勤しているため買い物をしていません。\n  - 「よるごはんのあと」は、テレビを見たり音楽を聞いたりして過ごしています。"
        }
    },

    // ==========================================
    // 問題6: 情報検索 (Information Retrieval) — 1問
    // ==========================================
    {
        id: "n5_mock1_gr_32",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "情報検索",
        passage: "「にほんご きょうしつの おしらせ」\n\n・げつようび：ごぜん 10:00～12:00（にほんごの ぶんぽう）\n・すいようび：ごご 2:00～4:00（ひらがなと カタカナ）\n・きんようび：ごご 6:00～8:00（かんじと かいわ）\n\n＊おかね：１かい 500えん\n＊ばしょ：さくらセンター ２かい",
        question: "やまださんは かんじの べんきょうが したいです。いつ きょうしつへ いきますか。",
        choices: ["げつようび", "すいようび", "きんようび", "どようび"],
        answer: "きんようび",
        explanation: {
            en: "Translation of Announcement:\n'Japanese Language Class Information'\n- Monday (げつようび): 10:00 AM – 12:00 PM (Japanese Grammar)\n- Wednesday (すいようび): 2:00 PM – 4:00 PM (Hiragana and Katakana)\n- Friday (きんようび): 6:00 PM – 8:00 PM (Kanji and Conversation)\n\n* Cost: 500 yen per session\n* Location: Sakura Center, 2nd Floor\n\nExplanation of Answer:\n- The question states: 'Mr. Yamada wants to study Kanji (かんじ). When should he go to the class?'\n- Matching the subjects in parentheses in the announcement:\n  - げつようび (Mon): ぶんぽう (Grammar)\n  - すいようび (Wed): ひらがなと カタカナ (Hiragana & Katakana)\n  - きんようび (Fri): かんじと かいわ (Kanji & Conversation)\n- Since Kanji is taught on Friday, Choice 3 (きんようび) is the correct answer.\n- Saturday (どようび) is not even listed in the schedule.",
            ja: "【案内訳】\n「日本語教室のお知らせ」\n・月曜日（げつようび）：午前 10:00〜12:00（日本語の文法）\n・水曜日（すいようび）：午後 2:00〜4:00（ひらがなとカタカナ）\n・金曜日（きんようび）：午後 6:00〜8:00（漢字と会話）\n\n＊費用：1回 500円\n＊場所：さくらセンター 2階\n\n【解説】\n・質問は「山田さんは漢字（かんじ）の勉強がしたいです。いつ教室へ行きますか」です。\n・日程表のカッコ内の授業内容を検索します：\n  - 月曜日：ぶんぽう（文法）\n  - 水曜日：ひらがなと カタカナ\n  - 金曜日：かんじ（漢字）と かいわ（会話）\n・「漢字」の勉強は「きんようび（金曜日）」に行われることが確認できるため、正解は「きんようび」です。\n・「どようび（土曜日）」は教室の開催自体がありません。"
        }
    }
];
