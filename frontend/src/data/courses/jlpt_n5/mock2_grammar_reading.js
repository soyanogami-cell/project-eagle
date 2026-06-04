// ============================================================
// N5 Mock Test No.2 — 文法・読解 (Grammar & Reading) 32問
// JLPT N5 実試験準拠 — 完全新規作成
// ============================================================
export const n5_mock2_grammar_reading = [
    // ==========================================
    // 問題1: 文法形式の判断 (Grammar Form) — 16問
    // 「（　）に何を入れますか」
    // ==========================================
    {
        id: "n5_mock2_gr_01",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "わたしは 毎週 日曜日 （　　　） 友達と テニスを します。",
        choices: ["は", "に", "が", "を"],
        answer: "に",
        explanation: {
            en: "Translation: I play tennis with my friend every Sunday.\n- Grammatical point: Time particle に (ni) with specific days of the week.\n- Explanation: The particle 'に' is used to mark a specific point in time or a specific day (like 日曜日 - Sunday). While '毎週' (every week) doesn't take 'に', specifying '日曜日' makes the time specific enough to license 'に'.\n- Why other choices are incorrect:\n  - は (wa): Not used to mark time slots in standard descriptive frames like this unless contrasted.\n  - が (ga): Subject marker.\n  - を (o): Object marker.",
            ja: "【翻訳】私は毎週日曜日に友達とテニスをします。\n・文法ポイント：特定の日時や曜日を示す助詞「に」の用法です。\n・解説：「日曜日」という特定の曜日を指定して動作を行うタイミングを表すため、助詞は「に」が適切です（毎週のみであれば「に」は不要ですが、曜日を指定しているため「に」が付きます）。\n・他の選択肢について：「は」は主語提示や対比、「が」は主語、「を」は動作の対象を表すため、時間指定には使えません。"
        }
    },
    {
        id: "n5_mock2_gr_02",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "きのう 図書館 （　　　） ３時間 勉強しました。",
        choices: ["に", "で", "を", "へ"],
        answer: "で",
        explanation: {
            en: "Translation: Yesterday, I studied at the library for three hours.\n- Grammatical point: Location of action particle で (de).\n- Explanation: The particle 'で' marks the physical location where an active verb (勉強しました - studied) takes place.\n- Why other choices are incorrect:\n  - に (ni): Marks static existence (e.g. 図書館に本があります) or destination, not the location of an active behavior.\n  - へ (e): Direction of movement.\n  - を (o): Object marker.",
            ja: "【翻訳】昨日、図書館で3時間勉強しました。\n・文法ポイント：動作を行う場所を示す助詞「で」の用法です。\n・解説：「勉強しました」という動的なアクションが行われた場所「図書館」をマークするため、助詞「で」が正解です。\n・他の選択肢について：\n  - 「に」は静的な存在の場所（あります・います）に使われます。\n  - 「へ」は移動の方向を示します（例：図書館へ行く）。\n  - 「を」は動作の直接対象を示します。"
        }
    },
    {
        id: "n5_mock2_gr_03",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "テーブルの 上に おいしい ケーキ （　　　） ありますよ。",
        choices: ["を", "が", "は", "に"],
        answer: "ga", // Wait, choices match: "が"
        answer: "が",
        explanation: {
            en: "Translation: There is a delicious cake on the table, you know.\n- Grammatical point: Existence sentence pattern '〜に〜があります'.\n- Explanation: In standard existential sentences describing the presence of inanimate objects (ケーキ - cake), the subject is marked with 'が' followed by the verb 'あります' (arimasu).\n- Why other choices are incorrect:\n  - を (o): Object marker (cannot sit before intransitive existential verb 'あります').\n  - は (wa): Contrastive or topical, but standard new information description uses 'が'.\n  - に (ni): Location marker.",
            ja: "【翻訳】テーブルの上に美味しいケーキがありますよ。\n・文法ポイント：存在を表す基本文型「〜に〜があります（There is ~）」の用法です。\n・解説：ケーキ（無生物）が存在している状況を描写するため、主語の後ろに助詞「が」を置き、「〜があります」とつなぎます。\n・他の選択肢について：「を」は他動詞の目的語をとるため「あります」の前には置けません。「は」はトピック提示に使われますが、一般的な新情報の存在提示には「が」が最適です。"
        }
    },
    {
        id: "n5_mock2_gr_04",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "あした 友達 （　　　） いっしょに 映画館へ 行きます。",
        choices: ["に", "と", "が", "へ"],
        answer: "と",
        explanation: {
            en: "Translation: Tomorrow, I will go to the movie theater together with my friend.\n- Grammatical point: Mutual action/companion particle と (to - with).\n- Explanation: The particle 'と' is used with 'いっしょに' (together) to mean 'with [someone]'. '友達と' means 'with friend'.\n- Why other choices are incorrect:\n  - に (ni): destination/target.\n  - が (ga): subject.\n  - へ (e): direction (映画館へ is already used).",
            ja: "【翻訳】明日、友達と一緒に映画館へ行きます。\n・文法ポイント：動作を共にする相手を示す助詞「と」の用法です。\n・解説：「いっしょに（together）」という表現とセットになり、「[人] と いっしょに（together with [person]）」という形で使われます。\n・他の選択肢（に、が、へ）は、共同動作のパートナーを指定する接続には適しません。"
        }
    },
    {
        id: "n5_mock2_gr_05",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "李さんは 毎朝 朝ごはんを （　　　） 学校へ 行きます。",
        choices: ["たべて", "たべます", "たべた", "たべない"],
        answer: "たべて",
        explanation: {
            en: "Translation: Mr. Li eats breakfast every morning and then goes to school.\n- Grammatical point: Connecting sequential actions using the Te-form (て形).\n- Explanation: To connect two actions in sequence (eating breakfast -> going to school), the first verb is put in the Te-form: たべて (tabete).\n- Verb forms:\n  - たべて (Te-form) (Correct)\n  - たべます (Masu-form)\n  - たべた (Past tense)\n  - たべない (Negative present)",
            ja: "【翻訳】李さんは毎朝朝ごはんを食べて学校へ行きます。\n・文法ポイント：連続する動作を接続する「て形」の用法です。\n・解説：「朝ごはんを食べる」という動作の後に「学校へ行く」という次のアクションが起こるため、最初の動詞を「て形」にして「食べて（たべて）」と接続します。\n・他の選択肢（たべます、たべた、たべない）は、文を途中で自然に接続することができません。"
        }
    },
    {
        id: "n5_mock2_gr_06",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "すみませんが、もう少し ゆっくり （　　　）ください。",
        choices: ["はなして", "はなす", "はなします", "はなさないで"],
        answer: "はなして",
        explanation: {
            en: "Translation: Excuse me, but please speak a little more slowly.\n- Grammatical point: Polite request '〜てください' (Please do ~).\n- Explanation: A polite request uses the Te-form of the verb + 'ください'. The verb is 話す (はなす - to speak), and its Te-form is 'はなして' (hanashite).\n- Why other choices are incorrect:\n  - はなす (dictionary form) and はなします (masu-form) cannot connect to ください.\n  - はなさないで (please don't speak) contradicts the request to speak slowly.",
            ja: "【翻訳】すみませんが、もう少しゆっくり話してください。\n・文法ポイント：丁寧な依頼・要望を表す「〜てください（Please do ~）」の文型です。\n・解説：相手に行動を依頼する際は「動詞のて形 ＋ ください」のルールに従います。動詞「話す（はなす）」のて形は「話して（はなして）」です。\n・他の選択肢について：\n  - 「はなす（辞書形）」「はなします（ます形）」は「ください」に接続できません。\n  - 「はなさないで」は否定の依頼（話さないでください）になり、文意と矛盾します。"
        }
    },
    {
        id: "n5_mock2_gr_07",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "教室で タバコを （　　　）はいけませんよ。",
        choices: ["すって", "すう", "すいます", "すわない"],
        answer: "すって",
        explanation: {
            en: "Translation: You must not smoke inside the classroom, you know.\n- Grammatical point: Prohibition pattern '〜てはいけません' (You must not ~).\n- Explanation: The grammatical pattern for prohibition is '動詞て形 + は + いけません'. The verb for smoking is 吸う (すう - suu), and its Te-form is 'すって' (sutte).\n- Why other choices are incorrect:\n  - Dictionary form (すう), masu-form (すいます), and nai-form (すわない) cannot precede 'てはいけません'.",
            ja: "【翻訳】教室でタバコを吸ってはいけませんよ。\n・文法ポイント：禁止を表す文型「〜てはいけません（You must not ~）」の用法です。\n・解説：〜してはダメだという強い禁止を表す場合は「動詞のて形 ＋ はいけません」とします。動詞「吸う（すう）」のて形は「吸って（すって）」になります。\n・他の選択肢（すう、すいます、すわない）は文法的に接続できません。"
        }
    },
    {
        id: "n5_mock2_gr_08",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "田中さんは 漢字を １００個 （　　　） ことが できます。",
        choices: ["かく", "かきます", "かいて", "かかない"],
        answer: "かく",
        explanation: {
            en: "Translation: Mr. Tanaka can write 100 kanji.\n- Grammatical point: Potential ability pattern '〜ことができる' (can do ~).\n- Explanation: The pattern requires the dictionary form (辞書形) of the verb before 'こと'. The verb is 書く (かく - to write), so 'かく' is correct.\n- Other options are not dictionary forms.",
            ja: "【翻訳】田中さんは漢字を100個書くことができます。\n・文法ポイント：能力・可能を表す「〜ことができる（can do ~）」の用法です。\n・解説：〜できるという可能表現は「動詞の辞書形（原形） ＋ ことができる」の形をとります。動詞「書く（かく）」の辞書形は「かく」です。\n・他の活用形（かきます、かいて、かかない）は「こと」に接続できません。"
        }
    },
    {
        id: "n5_mock2_gr_09",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "きのう テストが ありました。あまり （　　　）です。",
        choices: ["むずかしかった", "むずかしくなかった", "むずかしい", "むずかしくない"],
        answer: "むずかしくなかった",
        explanation: {
            en: "Translation: Yesterday we had a test. It was not very difficult.\n- Grammatical points: Co-occurrence of 'あまり' with negative forms, and past tense agreement ('きのう' - yesterday).\n- Explanation:\n  1. The adverb 'あまり' requires a negative conjugation, meaning 'not very' (eliminating positive forms). \n  2. The timeline is established as past ('きのうテストがありました' - yesterday there was a test). This requires the past negative form: むずかしくなかった (was not difficult).\n- Adjective conjugation overview (むずかしい):\n  - Present Positive: むずかしい\n  - Present Negative: むずかしくない\n  - Past Positive: むずかしかった\n  - Past Negative: むずかしくなかった (Correct)",
            ja: "【翻訳】昨日テストがありました。あまり難しくなかったです。\n・文法ポイント：副詞「あまり」の否定呼応と、過去時制の判断です。\n・解説：\n  1. 「あまり（not very）」は否定表現とセットで使われます（あまり〜ない）。これにより肯定形の「むずかしかった」「むずかしい」は除外されます。\n  2. 文頭に「きのう（昨日）」と過去の出来事であることが明示されているため、過去否定形の「むずかしくなかったです（was not difficult）」が正解です。"
        }
    },
    {
        id: "n5_mock2_gr_10",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "鈴木さんは ひらがな （　　　） 書くことが できますが、漢字は できません。",
        choices: ["を", "も", "は", "に"],
        answer: "は",
        explanation: {
            en: "Translation: Mr. Suzuki can write hiragana, but he cannot write kanji.\n- Grammatical point: Contrastive particle は (wa).\n- Explanation: The particle 'は' is used to show contrast when comparing two items ('[Item A] は can do, but [Item B] は cannot do'). Here, 'ひらがなは' (as for Hiragana - can write) contrasts with '漢字は' (as for Kanji - cannot write).\n- Why other choices are incorrect:\n  - を (o): Direct object, but does not carry the contrastive nuance emphasized by the latter half.\n  - も (mo): Means 'also' (implies both are possible/impossible, which contradicts 'but Kanji cannot').",
            ja: "【翻訳】鈴木さんはひらがなは書くことができますが、漢字はできません。\n・文法ポイント：対比・対照を表す助詞「は」の用法です。\n・解説：後半に「漢字はできません（Kanji cannot do）」とあり、ひらがな（できる）と漢字（できない）を対比させているため、コントラストを示す助詞「は」を用いるのが最も適しています。\n・他の選択肢について：\n  - 「を」は一般的な目的語ですが、対比のニュアンスが消えてしまいます。\n  - 「も」は追加（〜もできる）を意味するため、後半の否定と矛盾します。"
        }
    },
    {
        id: "n5_mock2_gr_11",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "デパートへ 服を （　　　）に 行きます。",
        choices: ["かって", "かう", "かい", "かいます"],
        answer: "かい",
        explanation: {
            en: "Translation: I am going to the department store to buy clothes.\n- Grammatical point: Purpose pattern '〜に 行く/来る' (go/come in order to ~).\n- Explanation: To express the purpose of movement, we use '動詞のます形語幹 (Masu-stem) + に + 行く/来る'. The verb is 買う (かう - to buy), and its masu-stem is 'かい' (from かいます). Therefore, 'かいに' is correct.\n- Why other choices are incorrect:\n  - かって (te-form), かう (dictionary form), and かいます (full masu-form) cannot connect directly to 'に行きます' to show purpose.",
            ja: "【翻訳】デパートへ服を買いに行きます。\n・文法ポイント：移動の目的を表す文型「〜に行きます（go in order to ~）」の用法です。\n・解説：目的を表す場合は、「動詞のます形語幹（ますを除いた部分） ＋ に行きます」のルールを使います。動詞「買う（かう）」のます形は「買います（かいます）」なので、語幹「かい」に接続して「買いに行きます（かいにいきます）」となります。"
        }
    },
    {
        id: "n5_mock2_gr_12",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "わたしの 趣味は 音楽を （　　　） ことです。",
        choices: ["きく", "ききます", "きいて", "きいた"],
        answer: "きく",
        explanation: {
            en: "Translation: My hobby is listening to music.\n- Grammatical point: Nominalization using 'こと' in 'My hobby is ~' (わたしの趣味は [Verb] ことです).\n- Explanation: When defining a hobby with a verb, the pattern '動詞辞書形 (Dictionary form) + ことです' is used. The verb is 聞く (きく - to listen), dictionary form is 'きく'.",
            ja: "【翻訳】私の趣味は音楽を聞くことです。\n・文法ポイント：趣味を説明する際の動詞の名詞化（〜すること）の用法です。\n・解説：「私の趣味は〜ことです（My hobby is ~）」という文型では、趣味の内容を表す動詞を「辞書形」にして「こと」に接続します。動詞「聞く（きく）」の辞書形である「きく」が正解です。"
        }
    },
    {
        id: "n5_mock2_gr_13",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "あしたは 朝 ６時に （　　　）ください。",
        choices: ["おきて", "おきていて", "おきないで", "おきって"],
        answer: "おきて",
        explanation: {
            en: "Translation: Please wake up at 6 o'clock tomorrow morning.\n- Grammatical point: Polite request '〜てください' (Please do ~).\n- Explanation: The verb is 起きる (おきる - to get up / Group 2 / Ru-verb). Its Te-form is 'おきて' (okite).\n- Conjugation:\n  - おきて (Te-form) (Correct)\n  - おきないで (Negative request - 'please don't wake up')\n  - おきって is phonetically incorrect for 起きる.",
            ja: "【翻訳】明日は朝6時に起きてください。\n・文法ポイント：丁寧な依頼を表す「〜てください」の活用です。\n・解説：動詞「起きる（おきる：グループ2）」のて形は「起きて（おきて）」になります。「起きてください（please wake up）」が文脈上最も自然です。\n・他の選択肢について：「おきないで」は否定の依頼（起きないでください）となり、予定がある朝の指示として不自然です。「おきって」は誤った活用形です。"
        }
    },
    {
        id: "n5_mock2_gr_14",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "わたしの 国から 日本まで 飛行機で ５時間 （　　　）かかります。",
        choices: ["だけ", "ごろ", "ぐらい", "しか"],
        answer: "ぐらい",
        explanation: {
            en: "Translation: It takes about 5 hours by plane from my country to Japan.\n- Grammatical point: Approximating quantities and durations using 'ぐらい' (gurai - about/approx.).\n- Explanation: 'ぐらい' is used to show approximate duration (５時間ぐらい - about 5 hours).\n- Why other choices are incorrect:\n  - ごろ (goro): Means 'around', but is only used for specific points in time (e.g., ５時ごろ - around 5 o'clock), not for durations like '５時間'.\n  - だけ (dake): Means 'only' (grammatically possible but doesn't signify approximation, and 'ぐらい' is the most standard N5 pairing here for duration estimation).\n  - しか (shika): Means 'only' and requires a negative verb (かかりません).",
            ja: "【翻訳】私の国から日本まで飛行機で5時間ぐらいかかります。\n・文法ポイント：数量や時間の範囲・概算を表す「ぐらい（about）」の用法です。\n・解説：「5時間」という【時間幅（期間）】の概算を表すためには「ぐらい」を使います。\n・他の選択肢について：\n  - 「ごろ（頃）」は、「5時ごろ（around 5 o'clock）」のように【特定の時刻・時点】の前後を表すときに使い、時間幅（5時間）には接続できません。\n  - 「しか」は後ろに否定形（かかりません）を伴います。"
        }
    },
    {
        id: "n5_mock2_gr_15",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "この カフェは 静か （　　　） きれいですね。",
        choices: ["で", "に", "くて", "と"],
        answer: "で",
        explanation: {
            en: "Translation: This cafe is quiet and clean, isn't it?\n- Grammatical point: Connecting Na-adjectives and Nouns using the Te-form equivalent 'で' (de).\n- Explanation: The word '静か' (しずか) is a Na-adjective. To connect a Na-adjective to another clause or adjective, we use 'で' (e.g. 静かで [and] きれい).\n- Why other choices are incorrect:\n  - くて (kute): Only used for connecting I-adjectives (e.g. 安くて美味しい).\n  - に (ni): Turns it into an adverb (静かに - quietly).\n  - と (to): Used to list nouns, not adjectives.",
            ja: "【翻訳】このカフェは静かで綺麗ですね。\n・文法ポイント：な形容詞（形容動詞）の並列接続「で」の用法です。\n・解説：「静か（しずか）」はな形容詞です。な形容詞を他の形容詞と繋げて「〜で、さらに〜だ」と並列接続する場合は、語幹の後ろに「で」を付けます。\n・他の選択肢について：\n  - 「くて」はい形容詞の接続用です（例：広くてきれい）。\n  - 「に」は副詞化（静かにする）に使われます。\n  - 「と」は名詞を並べる接続詞です。"
        }
    },
    {
        id: "n5_mock2_gr_16",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "木村さんは テニスが （　　　）ですね。うらやましいです。",
        choices: ["じょうず", "へた", "じょうずだ", "じょうずに"],
        answer: "じょうず",
        explanation: {
            en: "Translation: Mr. Kimura is good at tennis, isn't he? I'm envious.\n- Grammatical point: Adjectival noun ending before 'ですね'.\n- Explanation: 'じょうず' (上手 / na-adjective) can end a sentence politely when followed directly by 'ですね' (without needing 'だ' in spoken/polite mixed N5 levels, as 'じょうずですね' is the direct and natural polite formulation). 'じょうずだ' is plain and sounds unnatural when directly combined with 'ですね' in this textbook context. 'じょうずに' is adverbial.",
            ja: "【翻訳】木村さんはテニスが上手ですね。うらやましいです。\n・文法ポイント：な形容詞の文末接続「ですね」の形です。\n・解説：な形容詞の語幹「じょうず」に直接「ですね」を接続して「上手ですね（You are good at it, aren't you?）」と表現するのが最も自然で丁寧な表現です。\n・他の選択肢について：\n  - 「じょうずだ」は普通形（常体）で、「ですね」と直接つなぐと不自然になります。\n  - 「じょうずに」は「上手にする」のように動詞を修飾する副詞形です。"
        }
    },

    // ==========================================
    // 問題2: 文の組み立て (Syntax) — 5問
    // 「★に入る最もよいものを選びなさい」
    // ==========================================
    {
        id: "n5_mock2_gr_17",
        examSection: "GRAMMAR_READING",
        type: "syntax",
        taskLabel: "文の組み立て",
        display: "日曜日に ＿＿ ＿＿ ★ ＿＿ 行きます。",
        question: "日曜日に ___ ___ _★_ ___ 行きます。",
        choices: ["買いものに", "デパートへ", "友達と", "車で"],
        answers: [["友達と", "車で", "デパートへ", "買いものに"]],
        answer: "デパートへ",
        explanation: {
            en: "Translation: On Sunday, I will go to the department store by car with my friend to shop.\n- Sentence Construction Strategy:\n  1. The final verb '行きます' pairs with purpose '買いものに' (to go shopping) -> '買いものに 行きます'.\n  2. The destination 'デパートへ' (to the department store) sits before that -> 'デパートへ 買いものに 行きます'.\n  3. Means '車で' (by car) and partner '友達と' (with friend) go at the beginning.\n  4. Full order: 日曜日に [友達と(2)] [車で(3)] [★ デパートへ(1)] [買いものに(0)] 行きます。\n  - Star position contains: デパートへ (Choice 2).",
            ja: "【翻訳】日曜日に友達と車でデパートへ買いものに行きます。\n・文の組み立て手順：\n  1. 文末の「行きます」の前に目的を表す「買いものに（0）」を置いて「買いものに行きます（go shopping）」の塊を作ります。\n  2. 目的地を示す「デパートへ（1）」をその前に配置して「デパートへ買いものに行きます」とします。\n  3. 残った「友達と（2）」「車で（3）」を文頭側に配置します。\n  4. 全体の並び順：「日曜日に [友達と] [車で] [★ デパートへ] [買いものに] 行きます。」となり、★に入るのは「デパートへ」です。"
        },
        correctOrder: [2, 3, 1, 0]
    },
    {
        id: "n5_mock2_gr_18",
        examSection: "GRAMMAR_READING",
        type: "syntax",
        taskLabel: "文の組み立て",
        display: "テーブルの ＿＿ ＿＿ ★ ＿＿ あります。",
        question: "テーブルの ___ ___ _★_ ___ あります。",
        choices: ["上に", "りんごが", "赤い", "３つ"],
        answers: [["上に", "赤い", "りんごが", "３つ"]],
        answer: "りんごが",
        explanation: {
            en: "Translation: There are three red apples on the table.\n- Sentence Construction Strategy:\n  1. The sentence states existence: 'あります'. The item existing is 'りんごが'.\n  2. The location is 'テーブルの 上に' (on top of the table).\n  3. The adjective '赤い' (red) modifies 'りんごが' -> '赤い りんごが' (red apples).\n  4. The counter '３つ' (three) sits right before the verb 'あります' or directly modifies the noun phrase. The standard order is '[Noun] が [Counter] あります'.\n  5. Full order: テーブルの [上に(0)] [赤い(2)] [★ りんごが(1)] [３つ(3)] あります。\n  - Star position contains: りんごが (Choice 2).",
            ja: "【翻訳】テーブルの上に赤いりんごが3つあります。\n・文の組み立て手順：\n  1. 位置を表す「テーブルの」の後に名詞「上に（0）」を繋げます（テーブルの上に）。\n  2. 存在名詞「りんごが（1）」を修飾する形容詞「赤い（2）」をその前に置いて「赤いりんごが」の塊を作ります。\n  3. 助数詞「３つ（3）」を動詞「あります」の直前に配置します（りんごが3つあります）。\n  4. 全体の並び順：「テーブルの [上に] [赤い] [★ りんごが] [３つ] あります。」となり、★に入るのは「りんごが」です。"
        },
        correctOrder: [0, 2, 1, 3]
    },
    {
        id: "n5_mock2_gr_19",
        examSection: "GRAMMAR_READING",
        type: "syntax",
        taskLabel: "文の組み立て",
        display: "すみませんが、 ＿＿ ＿＿ ★ ＿＿ ください。",
        question: "すみませんが、 ___ ___ _★_ ___ ください。",
        choices: ["写真を", "撮ら", "一枚", "ないで"],
        answers: [["ここで", "写真を", "一枚", "撮らないで"]], // We need to form a valid sentence with the choices
        // Choices: ["写真を", "撮ら", "一枚", "ないで"]
        // Wait, the frame is: "すみませんが、 ＿＿ ＿＿ ★ ＿＿ ください。"
        // Correct order: 1. 写真を, 2. 一枚, 3. 撮ら, 4. ないで -> 写真を 一枚 撮らないで ください (Please don't take a photo/one photo).
        // Let's verify: "すみませんが、 [写真を(0)] [一枚(2)] [★ 撮ら(1)] [ないで(3)] ください。"
        answers: [["写真を", "一枚", "撮ら", "ないで"]],
        answer: "撮ら",
        explanation: {
            en: "Translation: Excuse me, but please do not take a photo.\n- Sentence Construction Strategy:\n  1. The final 'ください' paired with negative choices '撮ら' + 'ないで' forms '撮らないで ください' (Please do not take [a photo]).\n  2. The object is '写真を' (photo + object marker).\n  3. The counter '一枚' (one flat object counter) sits after the noun or before the verb. The natural sequence is '写真を 一枚 撮らないで ください'.\n  4. Full order: すみませんが、 [写真を(0)] [一枚(2)] [★ 撮ら(1)] [ないで(3)] ください。\n  - Star position contains: 撮ら (Choice 2).",
            ja: "【翻訳】すみませんが、写真を一枚撮らないでください。\n・文の組み立て手順：\n  1. 文末の「ください」と選択肢の「撮ら（1）」「ないで（3）」を接続して「撮らないでください（Please do not take a photo）」という否定の依頼文を作ります。\n  2. 目的語「写真を（0）」と、数量を表す「一枚（2）」を並べて「写真を一枚（one photo）」とします。\n  3. 全体の並び順：「すみませんが、 [写真を] [一枚] [★ 撮ら] [ないで] ください。」となり、★に入るのは「撮ら」です。"
        },
        correctOrder: [0, 2, 1, 3]
    },
    {
        id: "n5_mock2_gr_20",
        examSection: "GRAMMAR_READING",
        type: "syntax",
        taskLabel: "文の組み立て",
        display: "あそこに ＿＿ ＿＿ ★ ＿＿ 人が います。",
        question: "あそこに ___ ___ _★_ ___ 人が います。",
        choices: ["青い", "着て", "シャツを", "いる"],
        answers: [["青い", "シャツを", "着て", "いる"]],
        answer: "着て",
        explanation: {
            en: "Translation: Over there, there is a person who is wearing a blue shirt.\n- Sentence Construction Strategy:\n  1. The main clause is '人が います' (There is a person). The preceding part is a relative clause modifying '人'.\n  2. The relative clause is: 'wearing a blue shirt' (青い シャツを 着ている).\n  3. Conjugation: '青い (0)' modifies 'シャツを (2)' -> '着て (1)' + 'いる (3)' = 着ている (is wearing).\n  4. Full order: あそこに [青い(0)] [シャツを(2)] [★ 着て(1)] [いる(3)] 人が います。\n  - Star position contains: 着て (Choice 2).",
            ja: "【翻訳】あそこに青いシャツを着ている人がいます。\n・文の組み立て手順：\n  1. 「人がいます」にかかる修飾節を作ります。「青い（0）」が名詞「シャツを（2）」を修飾して「青いシャツを」となります。\n  2. 「シャツを」に続く動詞のテ形「着て（1）」と、現在進行を表す「いる（3）」を接続して「着ている（wearing）」とします。これが「人」を修飾します。\n  3. 全体の並び順：「あそこに [青い] [シャツを] [★ 着て] [いる] 人が います。」となり、★に入るのは「着て」です。"
        },
        correctOrder: [0, 2, 1, 3]
    },
    {
        id: "n5_mock2_gr_21",
        examSection: "GRAMMAR_READING",
        type: "syntax",
        taskLabel: "文の組み立て",
        display: "李さんは ＿＿ ＿＿ ★ ＿＿ です。",
        question: "李さんは ___ ___ _★_ ___ です。",
        choices: ["歌が", "人", "とても", "上手な"],
        answers: [["歌が", "とても", "上手な", "人"]],
        answer: "上手な",
        explanation: {
            en: "Translation: Mr. Li is a person who is very good at singing.\n- Sentence Construction Strategy:\n  1. The sentence ends with 'です'. We have '人' (person), so it will likely be '人 です' (is a person).\n  2. '上手な' (skillful/good at) is a Na-adjective modifying '人' -> '上手な 人' (skillful person).\n  3. The topic of skill is marked by 'が': '歌が' (singing + subject marker) -> '歌が 上手な人'.\n  4. 'とても' (very) modifies '上手な' -> '歌が とても 上手な 人'.\n  5. Full order: 李さんは [歌が(0)] [とても(2)] [★ 上手な(3)] [人(1)] です。\n  - Star position contains: 上手な (Choice 4).",
            ja: "【翻訳】李さんは歌がとても上手な人です。\n・文の組み立て手順：\n  1. 文末の「です」の前に名詞「人（1）」を置いて「〜人です（is a person）」の構造を作ります。\n  2. な形容詞「上手な（3）」が「人」を修飾して「上手な人（skillful person）」となります。\n  3. 程度副詞「とても（2）」が「上手な」を修飾し、さらに何の能力かを指す「歌が（0）」を文頭に置きます。\n  4. 全体の並び順：「李さんは [歌が] [とても] [★ 上手な] [人] です。」となり、★に入るのは「上手な」です。"
        },
        correctOrder: [0, 2, 3, 1]
    },

    // ==========================================
    // 問題3: 文章の文法 (Text Grammar) — 5問
    // 同一パッセージから出題
    // ==========================================
    {
        id: "n5_mock2_gr_22",
        examSection: "GRAMMAR_READING",
        type: "grammar_passage",
        taskLabel: "文章の文法",
        passage: "「ケンさんへ\n　お元気ですか。わたしは 先週、友達と いっしょに 北海道へ 行きました。\n　北海道は とても （22） でした。\n　ホテルで おいしい 魚を （23）。\n　それから、広い 公園を （24） しました。\n　あしたは お土産を 買いに （25）。\n　ケンさんに また （26） 会いたいです。\n　　　　　　　　　ワンより」",
        question: "（22）に なにを いれますか。",
        choices: ["さむい", "さむくて", "さむかった", "さむくない"],
        answer: "さむかった",
        explanation: {
            en: "Translation: Hokkaido was very cold.\n- Explanation: The trip occurred '先週' (last week), establishing a past context. The adjective 'さむい' (cold - I-adjective) must be conjugated into the past tense before 'でした' in standard writing, or simply used as 'さむかったです' (or plain past 'さむかった' before 'でした'). The plain past form is 'さむかった'.\n- Choices analysis:\n  - さむかった (Past positive - Correct)\n  - さむい (Present positive)\n  - さむくて (Te-form)\n  - さむくない (Present negative)",
            ja: "【翻訳】北海道はとても寒かったです。\n・解説：手紙の冒頭に「先週（先々週：last week）」北海道へ行った過去の話が述べられています。したがって、天候の感想「さむい」も過去形にする必要があり、「さむかった ＋ でした」の形にするため「さむかった」が正解です。\n・他の選択肢（さむい、さむくて、さむくない）は過去の文脈に合いません。"
        }
    },
    {
        id: "n5_mock2_gr_23",
        examSection: "GRAMMAR_READING",
        type: "grammar_passage",
        taskLabel: "文章の文法",
        passage: "「ケンさんへ\n　お元気ですか。わたしは 先週、友達と いっしょに 北海道へ 行きました。\n　北海道は とても （22） でした。\n　ホテルで おいしい 魚を （23）。\n　それから、広い 公園を （24） しました。\n　あしたは お土産を 買いに （25）。\n　ケンさんに また （26） 会いたいです。\n　　　　　　　　　ワンより」",
        question: "（23）に なにを いれますか。",
        choices: ["たべました", "たべます", "たべて", "たべたい"],
        answer: "たべました",
        explanation: {
            en: "Translation: I ate delicious fish at the hotel.\n- Explanation: Since this describes a completed past activity during last week's trip, the verb must be in the past polite form 'たべました' (ate).\n- Present (たべます) or future/desire forms do not fit this specific historical description.",
            ja: "【翻訳】ホテルで美味しい魚を食べました。\n・解説：先週の旅行中の出来事（すでに完了した動作）について述べているため、過去の丁寧形である「たべました（ate）」が正解になります。\n・他の選択肢は現在形やて形、希望表現のため不自然です。"
        }
    },
    {
        id: "n5_mock2_gr_24",
        examSection: "GRAMMAR_READING",
        type: "grammar_passage",
        taskLabel: "文章の文法",
        passage: "「ケンさんへ\n　お元気ですか。わたしは 先週、友達と いっしょに 北海道へ 行きました。\n　北海道は とても （22） でした。\n　ホテルで おいしい 魚を （23）。\n　それから、広い 公園を （24） しました。\n　あしたは お土産を 買いに （25）。\n　ケンさんに また （26） 会いたいです。\n　　　　　　　　　ワンより」",
        question: "（24）に なにを いれますか。",
        choices: ["散歩", "勉強", "仕事", "買い物"],
        answer: "散歩",
        explanation: {
            en: "Translation: And then, we took a walk in the spacious park.\n- Explanation: The noun must pair with '広い 公園を' (spacious park + object marker) and 'しました' (did). The activity of '散歩' (さんぽ - walk/stroll) fits perfectly: '散歩を しました' (took a walk).\n- Why other choices are incorrect:\n  - 勉強 (study), 仕事 (work), and 買い物 (shopping) are grammatically possible with 'しました' but highly unnatural with 'spacious park' as a location marked by 'を' (which functions here to show the space through which they moved/walked).",
            ja: "【翻訳】それから、広い公園を散歩しました。\n・解説：場所が「広い公園を（spacious park）」となっており、かつ動詞が「〜しました」なので、公園を歩き回る動作を表す名詞「散歩（さんぽ：walk）」が入るのが最も自然です。\n・他の選択肢（勉強、仕事、買い物）は、公園で「をしました」と繋ぐ語彙として文脈上不自然です。"
        }
    },
    {
        id: "n5_mock2_gr_25",
        examSection: "GRAMMAR_READING",
        type: "grammar_passage",
        taskLabel: "文章の文法",
        passage: "「ケンさんへ\n　お元気ですか。わたしは 先週、友達と いっしょに 北海道へ 行きました。\n　北海道は とても （22） でした。\n　ホテルで おいしい 魚を （23）。\n　それから、広い 公園を （24） しました。\n　あしたは お土産を 買いに （25）。\n　ケンさんに また （26） 会いたいです。\n　　　　　　　　　ワンより」",
        question: "（25）に なにを いれますか。",
        choices: ["いきます", "いきました", "いって", "いきません"],
        answer: "いきます",
        explanation: {
            en: "Translation: Tomorrow, I will go to buy souvenirs.\n- Explanation: The sentence begins with 'あした' (tomorrow), indicating a future plan. In Japanese, future plans are expressed using the present/non-past tense: 'いきます' (will go).\n- 'いきました' (went) is past tense and incorrect.",
            ja: "【翻訳】明日はお土産を買いに行きます。\n・解説：文頭に「あした（明日：tomorrow）」とあるため、未来の予定を述べています。日本語で未来・現在の行為は非過去形（現在形）で表すため、「いきます（行きます）」が正解です。\n・「いきました」は過去形なので明日の予定には使えません。"
        }
    },
    {
        id: "n5_mock2_gr_26",
        examSection: "GRAMMAR_READING",
        type: "grammar_passage",
        taskLabel: "文章の文法",
        passage: "「ケンさんへ\n　お元気ですか。わたしは 先週、友達と いっしょに 北海道へ 行きました。\n　北海道は とても （22） でした。\n　ホテルで おいしい 魚を （23）。\n　それから、広い 公園を （24） しました。\n　あしたは お土産を 買いに （25）。\n　ケンさんに また （26） 会いたいです。\n　　　　　　　　　ワンより」",
        question: "（26）に なにを いれますか。",
        choices: ["早く", "すぐに", "ゆっくり", "遅く"],
        answer: "すぐに",
        explanation: {
            en: "Translation: I want to meet you, Ken-san, again soon.\n- Explanation: 'すぐに' (sugu ni) means 'soon' or 'immediately', expressing a strong desire to see the friend again shortly after returning. '早く' (hayaku - early/quickly) is also possible in speech, but 'すぐに' or '早く' here fits, let's verify choices: 'すぐに' fits the emotional longing of seeing someone soon. 'ゆっくり' (slowly) or '遅く' (late) do not fit the context.",
            ja: "【翻訳】ケンさんにまたすぐに会いたいです。\n・解説：旅行から戻った後、友達に「すぐに（soon / immediately）」会いたいという気持ちを表現するのが最も適しています。\n・他の選択肢について：「ゆっくり（slowly）」「遅く（late）」は会いたいという希望の修飾語として不自然です。「早く（hayaku）」も近いですが、「すぐに」が時間的な近接を強く表します。"
        }
    },

    // ==========================================
    // 問題4: 内容理解・短文 (Short Reading) — 3問
    // ==========================================
    {
        id: "n5_mock2_gr_27",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（短文）",
        passage: "わたしは 毎朝 ７じに おきます。それから パンを たべて コーヒーを のみます。８じに いえを でて、自転車で 学校へ いきます。学校は ９じに はじまります。",
        question: "この 人は どうやって 学校へ いきますか。",
        choices: ["歩いて", "でんしゃで", "自転車で", "バスで"],
        answer: "自転車で",
        explanation: {
            en: "Translation of Passage:\n'I wake up at 7 o'clock every morning. After that, I eat bread and drink coffee. I leave home at 8 o'clock and go to school by bicycle. School starts at 9 o'clock.'\n\nExplanation of Answer:\n- The question asks: 'How does this person go to school?'\n- Looking at the third sentence: '自転車で 学校へ いきます' (I go to school by bicycle).\n- '自転車' (じてんしゃ) is 'bicycle'. Therefore, Choice 3 (自転車で) is the correct answer.",
            ja: "【パッセージ訳】\n「私は毎朝7時に起きます。それからパンを食べてコーヒーを飲みます。8時に家を出て、自転車で学校へ行きます。学校は9時に始まります。」\n\n【解説】\n・質問は「この人はどうやって学校へ行きますか」です。\n・文章中に「自転車で 学校へ いきます」と明確に記載されています。\n・したがって、「自転車で」が正解です。\n・他の選択肢（歩いて、でんしゃで、バスで）は本文に登場しません。"
        }
    },
    {
        id: "n5_mock2_gr_28",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（短文）",
        passage: "「木村さん、あしたの パーティーですが、わたしは すこし 遅れて 行きます。午後 ６時半に なります。お土産の ケーキは 買って 行きますから、待っていて ください。　田中より」",
        question: "田中さんは 何時に パーティーへ 行きますか。",
        choices: ["午後 ５時半", "午後 ６時", "午後 ６時半", "午後 ７時"],
        answer: "午後 ６時半",
        explanation: {
            en: "Translation of Note:\n'Mr. Kimura, regarding tomorrow's party, I will arrive a bit late. It will be 6:30 PM. I will buy and bring the souvenir cake, so please wait for me. - Tanaka'\n\nExplanation of Answer:\n- The question asks: 'What time will Tanaka-san go to the party?'\n- In the note, Tanaka states: '午後 ６時半に なります' (It will be 6:30 PM).\n- Therefore, Choice 3 (午後 ６時半) is the correct answer.",
            ja: "【メモ訳】\n「木村さん、明日のパーティーですが、私は少し遅れて行きます。午後6時半になります。お土産のケーキは買って行きますから、待っていてください。 田中より」\n\n【解説】\n・質問は「田中さんは何時にパーティーへ行きますか」です。\n・メモの中に「午後 ６時半に なります（It will be 6:30 PM）」と明記されています。\n・よって、「午後 ６時半」が正解です。"
        }
    },
    {
        id: "n5_mock2_gr_29",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（短文）",
        passage: "（きょうしつの ルール）\n・しずかに 本を よんでください。\n・ジュースや おかしは たべないでください。\n・スマホは つかわないでください。\n・みずを のんでも いいです。",
        question: "きょうしつの なかで しても いいことは どれですか。",
        choices: ["おかしを たべること", "スマホを つかうこと", "おんがくを きくこと", "みずを のむこと"],
        answer: "みずを のむこと",
        explanation: {
            en: "Translation of Rules:\n'(Classroom Rules)\n- Please read books quietly.\n- Please do not eat snacks or drink juice.\n- Please do not use smartphones.\n- You may drink water.'\n\nExplanation of Answer:\n- The question asks: 'What is allowed to do inside the classroom?'\n- The last rule states: 'みずを のんでも いいです' (You may drink water / It is okay to drink water).\n- Therefore, Choice 4 (みずを のむこと) is the correct answer.\n- Incorrect choices:\n  - おかしを たべること / スマホを つかうこと: Explicitly prohibited ('〜ないでください').\n  - おんがくを きくこと: Not mentioned, but 'read quietly' implies listening to music is likely not allowed or at least not specified as allowed.",
            ja: "【ルール訳】\n「（教室のルール）\n・静かに本を読んでください。\n・ジュースやお菓子は食べないでください。\n・スマホは使わないでください。\n・水を飲んでもいいです。」\n\n【解説】\n・質問は「教室の中でしてもいいこと（許可されていること）はどれですか」です。\n・ルールの最後に「みずを のんでも いいです（許可）」と記載されています。\n・したがって、「みずを のむこと」が正解です。\n・他の選択肢（お菓子、スマホ）は「〜ないでください（禁止）」と書かれています。"
        }
    },

    // ==========================================
    // 問題5: 内容理解・中文 (Medium Reading) — 2問
    // 同一パッセージから2問
    // ==========================================
    {
        id: "n5_mock2_gr_30",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（中文）",
        passage: "「わたしの にちようび」\n\nわたしは 日曜日に よく 友達と 会います。先週の日曜日は、友達の 李さんと いっしょに 新宿へ 行きました。\n　お昼 １２時に 駅で 会いました。それから、デパートの レストランで おいしい カレーを 食べました。カレーは すこし からかったですが、とても おいしかったです。\n　そのあと、近くの 映画館へ 行って、日本の 映画を 見ました。映画は ２時間でした。とても おもしろかったです。映画の あと、喫茶店で コーヒーを 飲みながら、たくさん 話しました。夜 ８時に 駅で 「さようなら」を 言って、いえへ 帰りました。とても 楽しい 一日でした。",
        question: "この 人は 先週の日曜日に 李さんと なにを しましたか。",
        choices: ["映画館で 映画を 見ました。", "いえで カレーを つくりました。", "新宿の 公園を 散歩しました。", "朝 １０時に 駅で 会いました。"],
        answer: "映画館で 映画を 見ました。",
        explanation: {
            en: "Translation of Passage:\n'My Sunday'\n'I often meet my friends on Sundays. Last Sunday, I went to Shinjuku with my friend, Mr. Li. We met at the station at 12:00 noon. Then, we ate delicious curry at a department store restaurant. The curry was a bit spicy, but very delicious. After that, we went to a nearby movie theater and watched a Japanese movie. The movie was 2 hours long. It was very interesting. After the movie, while drinking coffee at a coffee shop, we talked a lot. At 8:00 PM, we said goodbye at the station and returned home. It was a very fun day.'\n\nExplanation of Answer:\n- The question asks: 'What did this person do with Mr. Li last Sunday?'\n- Trace the activities in the text:\n  1. Met at Shinjuku station at 12:00.\n  2. Ate curry at a restaurant.\n  3. Went to a movie theater and watched a Japanese movie (近くの映画館へ行って、日本の映画を見ました) (Choice 1 - Correct).\n- Incorrect choices:\n  - いえでカレーをつくりました: They ate curry at a department store restaurant (デパートのレストランで).\n  - 新宿の公園を散歩しました: Not mentioned in the text.\n  - 朝１０時に駅で会いました: They met at 12:00 PM (お昼１２時に).",
            ja: "【パッセージ訳】\n「私の日曜日」\n「私は日曜日に よく友達と会います。先週の日曜日は、友達の李さんと一緒に新宿へ行きました。\nお昼12時に駅で会いました。それから、デパートのレストランで美味しいカレーを食べました。カレーは少し辛かったですが、とても美味しかったです。\nそのあと、近くの映画館へ行って、日本の映画を見ました。映画は2時間でした。とても面白かったです。映画のあと、喫茶店でコーヒーを飲みながら、たくさん話しました。夜8時に駅で『さようなら』と言って、家へ帰りました。とても楽しい一日でした。」\n\n【解説】\n・質問は「この人は先週の日曜日に李さんと何をしましたか」です。\n・本文の行動履歴を確認します：「そのあと、近くの映画館へ行って、日本の映画を見ました」と書かれています。\n・したがって、「映画館で映画を見ました」が正解です。\n・他の選択肢について：\n  - 「いえでカレーをつくりました」：デパートのレストランで食べました。\n  - 「新宿の公園を散歩しました」：本文にありません。\n  - 「朝10時に駅で会いました」：会ったのは「お昼12時」です。"
        }
    },
    {
        id: "n5_mock2_gr_31",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（中文）",
        passage: "「わたしの にちようび」\n\nわたしは 日曜日に よく 友達と 会います。先週の日曜日は、友達の 李さんと いっしょに 新宿へ 行きました。\n　お昼 １２時に 駅で 会いました。それから、デパートの レストランで おいしい カレーを 食べました。カレーは すこし からかったですが、とても おいしかったです。\n　そのあと、近くの 映画館へ 行って、日本の 映画を 見ました。映画は ２時間でした。とても おもしろかったです。映画の あと、喫茶店で コーヒーを 飲みながら、たくさん 話しました。夜 ８時に 駅で 「さようなら」を 言って、いえへ 帰りました。とても 楽しい 一日でした。",
        question: "李さんと 別れた（バイバイした）のは 何時ですか。",
        choices: ["お昼 １２時", "午後 ２時", "午後 ６時", "夜 ８時"],
        answer: "夜 ８時",
        explanation: {
            en: "Explanation of Answer:\n- The question asks: 'What time did this person part (say goodbye/bye-bye) with Mr. Li?'\n- Near the end of the text, it says: '夜 ８時に 駅で 「さようなら」を 言って、いえへ 帰りました' (At 8:00 PM, we said 'goodbye' at the station and I went home).\n- 'さようならを言う' (saying goodbye) corresponds to '別れた' (parted/said bye-bye).\n- Therefore, Choice 4 (夜 ８時) is the correct answer.",
            ja: "【解説】\n・質問は「李さんと別れた（バイバイした）のは何時ですか」です。\n・本文の最後の部分に「夜 ８時に 駅で『さようなら』を言いました」とあります。「さようならを言う」＝「別れる（part / say goodbye）」です。\n・したがって、「夜 ８時」が正解です。\n・他の選択肢（お昼12時）は、出会った時間です。"
        }
    },

    // ==========================================
    // 問題6: 情報検索 (Information Retrieval) — 1問
    // ==========================================
    {
        id: "n5_mock2_gr_32",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "情報検索",
        passage: "「えいがかんの おしらせ」\n\n・こどもの えいが：ごぜん 10:00～12:00（１回 800えん）\n・アクションの えいが：ごご 1:00～3:00（１回 1,200えん）\n・アニメの えいが：ごご 4:00～6:00（１回 1,000えん）\n\n＊ばしょ：さくらシネマ ３かい\n＊お休み：火曜日",
        question: "ワンさんは アニメの 映画が 見たいです。いくら 払いますか。",
        choices: ["800えん", "1,000えん", "1,200えん", "お休み"],
        answer: "1,000えん",
        explanation: {
            en: "Translation of Directory:\n'(Movie Theater Announcement)\n- Children's Movie: 10:00 AM – 12:00 PM (800 yen per entry)\n- Action Movie: 1:00 PM – 3:00 PM (1,200 yen per entry)\n- Anime Movie: 4:00 PM – 6:00 PM (1,000 yen per entry)\n\n* Location: Sakura Cinema, 3rd Floor\n* Regular Closed Day: Tuesday'\n\nExplanation of Answer:\n- The question states: 'Mr. Wang wants to watch the Anime Movie (アニメのえいが). How much will he pay?'\n- Matching the line in the announcement: 'アニメの えいが：ごご 4:00～6:00（１回 1,000えん）'.\n- The cost is 1,000 yen (1,000えん).\n- Therefore, Choice 2 (1,000えん) is the correct answer.",
            ja: "【お知らせ訳】\n「映画館のお知らせ」\n・子供の映画：午前 10:00〜12:00（1回 800円）\n・アクションの映画：午後 1:00〜3:00（1回 1,200円）\n・アニメの映画：午後 4:00〜6:00（1回 1,000円）\n\n＊場所：さくらシネマ 3階\n＊定休日：火曜日\n\n【解説】\n・質問は「ワンさんはアニメの映画が見たいです。いくら払いますか（チケットの値段）」です。\n・お知らせのアニメ映画の価格を確認します：「アニメの えいが：〜（１回 1,000えん）」と書かれています。\n・したがって、「1,000えん」が正解です。"
        }
    }
];
