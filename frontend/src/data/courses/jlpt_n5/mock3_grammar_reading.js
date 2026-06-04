// ============================================================
// N5 Mock Test No.3 — 文法・読解 (Grammar & Reading) 32問
// JLPT N5 実試験準拠 — 完全新規作成
// ============================================================
export const n5_mock3_grammar_reading = [
    // ==========================================
    // 問題1: 文法形式の判断 (Grammar Form) — 16問
    // 「（　）に何を入れますか」
    // ==========================================
    {
        id: "n5_mock3_gr_01",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "私は 去年の ８月に 日本（　　　） 来ました。",
        choices: ["を", "に", "が", "と"],
        answer: "に",
        explanation: {
            en: "Translation: I came to Japan in August last year.\n- Grammatical point: Destination particle に (ni) / へ (e) with verbs of motion (来ました - came).\n- Explanation: The particle 'に' is used to mark the destination of motion verbs like '行く' (go), '来る' (come), and '帰る' (return).\n- Other choices:\n  - を (o): Object marker.\n  - が (ga): Subject marker.\n  - と (to): Companion marker ('with').",
            ja: "【翻訳】私は去年の８月に日本に来ました。\n・文法ポイント：移動を表す動詞（来ました）の目的地を示す助詞「に」の用法です。\n・解説：「行く」「来る」「帰る」などの移動動詞の目的地には助詞「に」または「へ」が使われます。\n・他の選択肢について：\n  - 「を」は動作の対象を示します。\n  - 「が」は主語を示します。\n  - 「と」は共同動作の相手を示します。"
        }
    },
    {
        id: "n5_mock3_gr_02",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "私は 辛い カレー（　　　） 好きです。",
        choices: ["を", "が", "に", "は"],
        answer: "が",
        explanation: {
            en: "Translation: I like spicy curry.\n- Grammatical point: Preference pattern '〜が好きです'.\n- Explanation: In Japanese, the object of feeling/preference (like, dislike, want) or ability is marked with 'が' (ga) rather than 'を'. Therefore, 'カレーが好きです' is correct.\n- Other choices:\n  - を (o): Marks the direct object of transitive actions, but not for adjectives/feelings like 好き.\n  - に (ni): Target or time marker.\n  - は (wa): Topic marker (already used after 私は).",
            ja: "【翻訳】私は辛いカレーが好きです。\n・文法ポイント：好悪や感情の対象を表す「〜が好きです」の用法です。\n・解説：日本語では「好き」「嫌い」「欲しい」などの対象には助詞「が」を用います。したがって「カレーが好きです」が正解です。\n・他の選択肢について：\n  - 「を」は他動詞の直接目的語をとるため、「好き」のようなな形容詞には使えません。\n  - 「に」は目的地や対象を示します。\n  - 「は」はトピック提示に使われます（すでに「私は」で使われています）。"
        }
    },
    {
        id: "n5_mock3_gr_03",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "はさみ（　　　） 紙を 切ります。",
        choices: ["が", "を", "に", "で"],
        answer: "で",
        explanation: {
            en: "Translation: I cut paper with scissors.\n- Grammatical point: Means/instrument particle で (de).\n- Explanation: The particle 'で' is used to indicate the tool, means, or instrument used to perform an action.\n- Other choices:\n  - が (ga): Subject marker.\n  - を (o): Object marker (already used for 紙を).\n  - に (ni): Target or location marker.",
            ja: "【翻訳】はさみで紙を切ります。\n・文法ポイント：道具・手段を表す助詞「で」の用法です。\n・解説：何かを行うための道具（はさみ）を示すには、手段の助詞「で」を使います。\n・他の選択肢について：\n  - 「が」は主語を示します。\n  - 「を」は動作の対象を示します（すでに「紙を」で使われています）。\n  - 「に」は場所や対象を示します。"
        }
    },
    {
        id: "n5_mock3_gr_04",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "きのうは 英語を 勉強しました。 今日（　　　） 勉強します。",
        choices: ["は", "が", "も", "を"],
        answer: "も",
        explanation: {
            en: "Translation: Yesterday I studied English. Today I will study too.\n- Grammatical point: Inclusive particle も (mo - also/too).\n- Explanation: 'も' replaces 'は' or 'が' to indicate that the same action/state applies to this subject/time as well (Yesterday studied -> Today too).\n- Other choices:\n  - は (wa): Contrasts or sets topic, but doesn't convey 'too'.\n  - が (ga): Subject marker.\n  - を (o): Object marker.",
            ja: "【翻訳】昨日は英語を勉強しました。今日も勉強します。\n・文法ポイント：同類や追加を表す助詞「も」の用法です。\n・解説：前文の「昨日勉強した」という事実に加え、「今日も同様に行う」という意図を表すため、「今日【も】」と接続します。\n・他の選択肢（は、が、を）では「〜もまた」という追加・同類の意味が出せません。"
        }
    },
    {
        id: "n5_mock3_gr_05",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "お茶（　　　） コーヒーを 飲みましょう。",
        choices: ["を", "と", "が", "か"],
        answer: "か",
        explanation: {
            en: "Translation: Let's drink tea or coffee.\n- Grammatical point: Alternative connection particle か (ka - or).\n- Explanation: The particle 'か' connects two nouns to mean 'or' (either tea or coffee).\n- Other choices:\n  - を (o): Object marker (cannot connect two nouns directly like this; would require both to be marked independently or joined).\n  - と (to): Means 'and' (tea AND coffee), which would make '飲みましょう' awkward if drinking both at once.\n  - が (ga): Subject marker.",
            ja: "【翻訳】お茶かコーヒーを飲みましょう。\n・文法ポイント：選択肢を表す接続助詞「か（or）」の用法です。\n・解説：２つの名詞を並べて「AまたはB」と選択肢を提示する際は「か」を挟みます（お茶かコーヒー）。\n・他の選択肢について：\n  - 「を」は名詞を直接接続できません。\n  - 「と」は並列（AとBの両方）を意味しますが、お茶とコーヒーの両方を同時に飲む提案としては不自然です。\n  - 「が」は主語を示します。"
        }
    },
    {
        id: "n5_mock3_gr_06",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "ここから 駅まで １０分（　　　） 歩きます。",
        choices: ["ごろ", "から", "ぐらい", "まで"],
        answer: "ぐらい",
        explanation: {
            en: "Translation: I walk about 10 minutes from here to the station.\n- Grammatical point: Approximate duration helper ぐらい (gurai / kurai).\n- Explanation: 'ぐらい' is appended to quantities/duration to mean 'about/approximately'.\n- Other choices:\n  - ごろ (goro): Used for approximate specific points in time (e.g. ３時ごろ - about 3 o'clock), not for durations (１０分).\n  - から (kara): 'From'.\n  - まで (made): 'Until/to'.",
            ja: "【翻訳】ここから駅まで１０分ぐらい歩きます。\n・文法ポイント：数量や時間の長さのおおよそ（約）を表す「ぐらい」の用法です。\n・解説：時間の長さ（10分）の概数を表すには「ぐらい」を使います。\n・他の選択肢について：\n  - 「ごろ（頃）」は特定の時刻の概数（例：３時ごろ）に使われ、時間の長さには使えません。\n  - 「から」「まで」は起点と終点を表します。"
        }
    },
    {
        id: "n5_mock3_gr_07",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "切手を 貼って 郵便局へ （　　　）ください。",
        choices: ["だす", "だして", "だします", "ださない"],
        answer: "だして",
        explanation: {
            en: "Translation: Please paste a stamp and send it to the post office.\n- Grammatical point: Request pattern '〜てください'.\n- Explanation: A polite request is formed using the Te-form of the verb followed by 'ください'. The verb is 出す (だす - to submit/send), and its Te-form is 'だして' (dashite).\n- Other choices are grammatically incorrect forms to connect with ください.",
            ja: "【翻訳】切手を貼って郵便局へ出してください。\n・文法ポイント：依頼を表す「〜てください」の文型です。\n・解説：～してくださいとお願いする際は、動詞の「て形」を接続します。動詞「出す（だす）」のて形は「出して（だして）」です。\n・他の選択肢（だす、だします、ださない）は「ください」に直接接続できません。"
        }
    },
    {
        id: "n5_mock3_gr_08",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "兄は いま 自分の 部屋で 本を （　　　）います。",
        choices: ["よむ", "よんで", "よみます", "よんだ"],
        answer: "よんで",
        explanation: {
            en: "Translation: My older brother is reading a book in his room now.\n- Grammatical point: Present continuous '〜ています'.\n- Explanation: To express an action in progress, use the Te-form of the verb followed by 'います'. The verb is 読む (よむ - to read), and its Te-form is 'よんで' (yonde).\n- Other choices are incorrect for forming the present continuous.",
            ja: "【翻訳】兄はいま自分の部屋で本を読んでいます。\n・文法ポイント：現在進行中の動作を表す「〜ています」の文型です。\n・解説：今まさに行っている動作（読んでいる）を表すには、「動詞のて形 ＋ います」とします。「読む（よむ）」のて形は「読んで（よんで）」です。\n・他の選択肢（よむ、よみます、よんだ）は「います」に接続できません。"
        }
    },
    {
        id: "n5_mock3_gr_09",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "リーさんは 英語を 上手に （　　　）ことが できます。",
        choices: ["はなす", "はなして", "はなします", "はなした"],
        answer: "はなす",
        explanation: {
            en: "Translation: Mr. Lee can speak English well.\n- Grammatical point: Ability pattern '〜（辞書形）ことができます' (can do ~).\n- Explanation: The potential ability is expressed as 'Verb (dictionary form) + ことが＋できます'. The dictionary form of 'to speak' is 話す (はなす - hanasu).\n- Other choices are not dictionary forms.",
            ja: "【翻訳】リーさんは英語を上手に話すことができます。\n・文法ポイント：能力・可能を表す「〜ことができます」の用法です。\n・解説：「〜ことができる」の前には、必ず動詞の「辞書形（基本形）」が入ります。動詞「話す（はなす）」の辞書形は「話す」です。\n・他の選択肢（はなして、はなします、はなした）は接続できません。"
        }
    },
    {
        id: "n5_mock3_gr_10",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "私は 富士山に （　　　）ことが あります。",
        choices: ["のぼる", "のぼって", "のぼった", "のぼります"],
        answer: "のぼった",
        explanation: {
            en: "Translation: I have climbed Mount Fuji before.\n- Grammatical point: Past experience pattern '〜たことがあります' (have done ~ before).\n- Explanation: Experiencing something in the past is expressed as 'Verb (Ta-form) + ことがあります'. The verb is 登る (のぼる - to climb), and its Ta-form (past tense) is 'のぼった' (nobotta).\n- Other choices are incorrect verb forms for this pattern.",
            ja: "【翻訳】私は富士山にのぼったことがあります。\n・文法ポイント：過去の経験を表す「〜たことがあります」の用法です。\n・解説：「〜たことがある（経験した）」のパターンでは、前に動詞の「た形（過去形）」が入ります。動詞「のぼる（登る）」のた形は「のぼった」です。\n・他の選択肢（のぼる、のぼって、のぼります）は接続ルールを満たしません。"
        }
    },
    {
        id: "n5_mock3_gr_11",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "掃除を して、 部屋を （　　　） しました。",
        choices: ["きれい", "きれいに", "きれいな", "きれいだ"],
        answer: "きれいに",
        explanation: {
            en: "Translation: I cleaned and made the room clean.\n- Grammatical point: Adverbial form of na-adjective before する (to make ~).\n- Explanation: To express making something have a certain quality (to clean / to make clean), use 'Na-adjective + に + する'. The na-adjective is きれい (clean/beautiful), so it becomes 'きれいにしました'.\n- Other choices are incorrect inflections.",
            ja: "【翻訳】掃除をして、部屋をきれいにしました。\n・文法ポイント：な形容詞が動詞（しました）を修飾する際のアドバーブ（副詞）化の用法です。\n・解説：状態を変化させる表現「〜にする（make ~）」において、な形容詞「きれい」は「きれいに ＋ する」の形で使われます。\n・他の選択肢（きれい、きれいな、きれいだ）はそのまま「しました」に修飾・接続できません。"
        }
    },
    {
        id: "n5_mock3_gr_12",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "私の 家は （　　　） 明るいです。",
        choices: ["ひろい", "ひろくて", "ひろくては", "ひろいな"],
        answer: "ひろくて",
        explanation: {
            en: "Translation: My house is spacious and bright.\n- Grammatical point: Connecting i-adjectives using the Te-form.\n- Explanation: To connect two adjectives sequentially, the first adjective is converted to its Te-form. For the i-adjective 広い (ひろい), drop the final 'i' and add 'kute' to make 'ひろくて' (hirokute).\n- Other choices are grammatically incorrect for connection.",
            ja: "【翻訳】私の家はひろくて明るいです。\n・文法ポイント：い形容詞を接続する「て形」の用法です。\n・解説：複数の特徴を並べる際、最初のい形容詞（ひろい）の最後の「い」を「くて」に変えて「ひろくて」と接続します。\n・他の選択肢（ひろい、ひろくては、ひろいな）は適切に接続できません。"
        }
    },
    {
        id: "n5_mock3_gr_13",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "宿題を （　　　）あとで、 テレビを 見ます。",
        choices: ["する", "して", "した", "します"],
        answer: "した",
        explanation: {
            en: "Translation: After doing my homework, I will watch TV.\n- Grammatical point: Temporal sequence pattern '〜たあとで' (after doing ~).\n- Explanation: The pattern 'Verb (Ta-form/past tense) + あとで' indicates that an action takes place after another is completed. The verb is する (to do), and its Ta-form is 'した' (shita).\n- Other choices are incorrect for this temporal conjunction.",
            ja: "【翻訳】宿題をしたあとで、テレビを見ます。\n・文法ポイント：動作の完了後の順序を表す「〜たあとで」の用法です。\n・解説：ある動作が完了した後に次の動作を行うことを表すため、前に動詞の「た形」が入ります。動詞「する」のた形は「した」です。\n・他の選択肢（する、して、します）は「あとで」に接続する時制・活用として誤りです。"
        }
    },
    {
        id: "n5_mock3_gr_14",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "これは （　　　）の 辞書です。 とても 便利です。",
        choices: ["日本", "日本語", "日本で", "日本語な"],
        answer: "日本語",
        explanation: {
            en: "Translation: This is a Japanese language dictionary. It is very useful.\n- Grammatical point: Noun modifier with particle の.\n- Explanation: '日本語の辞書' means 'Japanese language dictionary'. '日本語' (Japanese language) is a noun modifying another noun '辞書' (dictionary) via the genitive particle 'の'.\n- Why other choices are incorrect:\n  - 日本の辞書 (Japan's dictionary) is grammatically possible but less natural for describing a language learning dictionary.\n  - 日本で (in Japan).\n  - 日本語な (not a na-adjective).",
            ja: "【翻訳】これは日本語の辞書です。とても便利です。\n・文法ポイント：名詞による名詞修飾と助詞「の」の用法です。\n・解説：「日本語」という言語の名詞が「辞書」を修飾するため、「日本語の辞書」とつなぎます。\n・他の選択肢について：\n  - 「日本」にすると「日本の辞書（日本製または日本に関する辞書）」になり、語学の辞書としては「日本語」が最も自然です。\n  - 「日本で」は場所を示します。\n  - 「日本語な」は文法的な誤りです。"
        }
    },
    {
        id: "n5_mock3_gr_15",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "危ないですから、 ここで 写真を （　　　）で ください。",
        choices: ["とる", "とって", "とらない", "とりま"],
        answer: "とらない",
        explanation: {
            en: "Translation: Because it is dangerous, please do not take photos here.\n- Grammatical point: Negative request '〜ないでください' (please do not do ~).\n- Explanation: A polite negative request uses the Nai-form of the verb + 'でください'. The verb is 撮る (とる - to take pictures), and its Nai-form is 'とらない' (toranai).\n- Other choices are grammatically incorrect for negative request connection.",
            ja: "【翻訳】危ないですから、ここで写真を撮らないでください。\n・文法ポイント：禁止・否定の依頼を表す「〜ないでください（Please do not ~）」の用法です。\n・解説：相手に動作を控えるよう依頼する場合は「動詞のない形 ＋ でください」とします。動詞「撮る（とる）」のない形は「撮らない（とらない）」です。\n・他の選択肢（とる、とって、とりま）は接続ルールを満たしません。"
        }
    },
    {
        id: "n5_mock3_gr_16",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "のどが かわきましたね。 冷たい 水が （　　　）です。",
        choices: ["のむ", "のみたい", "のんで", "のみます"],
        answer: "のみたい",
        explanation: {
            en: "Translation: I'm thirsty, aren't I? I want to drink cold water.\n- Grammatical point: Desiderative pattern '〜たいです' (want to do ~).\n- Explanation: The desire to perform an action is expressed by 'Verb stem (Masu-form minus ます) + たいです'. For the verb 飲む (のむ - to drink), the stem is 'のみ', giving 'のみたいです'. Note that the object marker 'を' can be replaced by 'が' when using 'たいです'.\n- Other choices do not express desire.",
            ja: "【翻訳】のどがかわきましたね。冷たい水が飲みたいです。\n・文法ポイント：自分の願望・欲求を表す「〜たいです（want to do）」の用法です。\n・解説：動作を行いたい願望は「動詞の連用形（ます形から『ます』をとった形） ＋ たいです」で表します。動詞「飲む（のむ）」は「飲み（ます）＋ たいです」で「飲みたいです」となります。\n・また、願望の対象は「水【が】飲みたい」のように「が」で表されることが多いです。"
        }
    },

    // ==========================================
    // 問題2: 文の組み立て (Sentence Builder) — 5問
    // 「★に入るものはどれですか」
    // ==========================================
    {
        id: "n5_mock3_gr_17",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文の組み立て",
        question: "私の ＿＿＿ ＿＿＿ ＿★＿ ＿＿＿ 白いです。",
        choices: ["犬の", "は", "とても", "体が"],
        answer: "とても",
        explanation: {
            en: "Translation: My dog's body is very white.\n- Sentence assembly: The correct order is '私の [犬の] [体が] [とても] [は] 白いです' ? No. Let's trace it: '私の [犬の] [体] [は] [とても] 白いです'. Let's see: the choices are '犬の' (1), 'は' (2), 'とても' (3), '体が' (4).\n- The logical order is: 私の 1:犬の -> 4:体が -> 2:は -> 3:とても 白いです。 (My dog's body is very white).\n- So the positions are:\n  - Blank 1: 犬の (Choice 1)\n  - Blank 2: 体が (Choice 4) or rather '体は' - wait, the choices are 'は' and '体が'. Yes: '私の [犬の] [体が] [は]...' No, '体は' would be '体' + 'は', but since choice 4 has 'が', we can have '私の [犬の] [体] [は]' ? No, if choice 4 is '体が' and choice 2 is 'は', then: '私の [犬の] [は]' ? No, '私の [体は] [犬の]...' No.\n- Let's re-assemble: '私の [犬の] [体] [は] [とても] 白いです' fits, but one choice is 'は' and another is '体が'. Ah! '私の [犬の] [体が] [は]...'? No. Let's arrange: '私の [体] [は] [とても] [犬の]...' ? No.\n- Wait, what if choice 4 is '体' and choice 2 is 'が' ? If choices are: 1.「犬」 2.「の」 3.「体」 4.「は」 -> '私の [犬] [の] [体] [は]...' Let's make it simpler and unambiguous:\n- Correct sentence: 私の [① 犬の] [② 体] [③ は] [④ とても] 白いです。\n- Let's set choices as:\n  - 1: 犬の\n  - 2: 体\n  - 3: は\n  - 4: とても\n- Then the order is: 私の [1: 犬の] [2: 体] [★ 3: は] [4: とても] 白いです。\n- Star is at position 3, which is 'は' (Choice 3).\n- Let's check choices array: `[\"犬の\", \"体\", \"は\", \"とても\"]` -> Choice 3 is \"は\".",
            ja: "【翻訳】私の犬の体はとても白いです。\n・文法の組み立て順序：私の [① 犬の] [② 体] [★ ③ は] [④ とても] 白いです。\n・組み立て解説：\n  - 「私の」の後に名詞をつなぐ所有を表す「犬の」、その修飾を受ける名詞「体」、主格の「は」、程度副詞「とても」、そして「白いです」と続きます。\n  - したがって、順序は「犬の」→「体」→「は」→「とても」となり、★が入る３番目の位置には「は」が来ます。"
        },
        // We will match the choices with the exact string in choices array.
        // Choices: ["犬の", "体", "は", "とても"]
        // Order: 1 (犬の) -> 2 (体) -> 3 (は) -> 4 (とても)
        // 3rd slot is ★, so correct answer is "は"
        choices: ["犬の", "体", "は", "とても"],
        answer: "は"
    },
    {
        id: "n5_mock3_gr_18",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文の組み立て",
        question: "あしたは ＿＿＿ ＿＿＿ ＿★＿ ＿＿＿ 行きます。",
        choices: ["友達", "と", "映画館", "へ"],
        answer: "映画館",
        explanation: {
            en: "Translation: Tomorrow, I will go to the movie theater with my friend.\n- Sentence assembly: The correct order is 'あしたは [① 友達] [② と] [★ ③ 映画館] [④ へ] 行きます。'\n- Order of choices: 1 (友達) -> 2 (と) -> 3 (映画館) -> 4 (へ).\n- The third slot (★) is filled by '映画館' (Choice 3).\n- Therefore, the answer is '映画館'.",
            ja: "【翻訳】明日は友達と一緒に映画館へ行きます。\n・文法の組み立て順序：あしたは [① 友達] [② と] [★ ③ 映画館] [④ へ] 行きます。\n・組み立て解説：\n  - 動作を共にする「友達と」、目的地の「映画館へ」をつなぎます。順序は「友達」→「と」→「映画館」→「へ」です。\n  - ３番目の★に入るのは「映画館」になります。"
        },
        choices: ["友達", "と", "映画館", "へ"],
        answer: "映画館"
    },
    {
        id: "n5_mock3_gr_19",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文の組み立て",
        question: "この ＿＿＿ ＿＿＿ ＿★＿ ＿＿＿ ください。",
        choices: ["りんご", "を", "３つ", "買って"],
        answer: "３つ",
        explanation: {
            en: "Translation: Please buy three of these apples.\n- Sentence assembly: The correct order is 'この [① りんご] [② を] [★ ③ ３つ] [④ 買って] ください。'\n- The standard order for direct object and quantity before the action is: [Noun] + を + [Quantity] + [Verb]. So: 'この りんご を ３つ 買って ください'.\n- The third slot (★) is filled by '３つ' (Choice 3).\n- Therefore, the answer is '３つ'.",
            ja: "【翻訳】このりんごを３つ買ってください。\n・文法の組み立て順序：この [① りんご] [② を] [★ ③ ３つ] [④ 買って] ください。\n・組み立て解説：\n  - 指示代名詞「この」が「りんご」を修飾します。「りんごを」の後に数量を示す「３つ」を置き、依頼の「買って（ください）」につなげます。\n  - 順序は「りんご」→「を」→「３つ」→「買って」となり、３番目の★には「３つ」が入ります。"
        },
        choices: ["りんご", "を", "３つ", "買って"],
        answer: "３つ"
    },
    {
        id: "n5_mock3_gr_20",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文の組み立て",
        question: "つくえの ＿＿＿ ＿＿＿ ＿★＿ ＿＿＿ あります。",
        choices: ["上に", "本", "が", "５冊"],
        answer: "が",
        explanation: {
            en: "Translation: There are 5 books on the desk.\n- Sentence assembly: The correct order is 'つくえの [① 上に] [② 本] [★ ③ が] [④ ５冊] あります。'\n- Grammatical rule: The existence pattern is [Location] + に + [Subject] + が + [Quantity] + あります. Therefore, the sequence is: 'つくえの 上に 本 が ５冊 あります'.\n- The third slot (★) is filled by 'が' (Choice 3).\n- Therefore, the answer is 'が'.",
            ja: "【翻訳】机の上に本が５冊あります。\n・文法の組み立て順序：つくえの [① 上に] [② 本] [★ ③ が] [④ ５冊] あります。\n・組み立て解説：\n  - 存在の場所を表す「つくえの上に」、存在物の主語「本が」、その数量「５冊」、存在動詞「あります」という基本構文です。順序は「上に」→「本」→「が」→「５冊」となり、３番目の★には「が」が入ります。"
        },
        choices: ["上に", "本", "は", "が"], // Wait, let's fix choices to match the explanation perfectly: choices: ["上に", "本", "が", "５冊"]
        choices: ["上に", "本", "が", "５冊"],
        answer: "が"
    },
    {
        id: "n5_mock3_gr_21",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文の組み立て",
        question: "きのう ＿＿＿ ＿＿＿ ＿★＿ ＿＿＿ おもしろかったです。",
        choices: ["見た", "映画", "は", "とても"],
        answer: "は",
        explanation: {
            en: "Translation: The movie I watched yesterday was very interesting.\n- Sentence assembly: The correct order is 'きのう [① 見た] [② 映画] [★ ③ は] [④ とても] おもしろかったです。'\n- Grammatical point: Noun-modifying clause 'きのう見た' modifies '映画'. Then 'は' marks the entire modified noun phrase as the topic, followed by the adverb 'とても' and adjective 'おもしろかったです'.\n- The third slot (★) is filled by 'は' (Choice 3).\n- Therefore, the answer is 'は'.",
            ja: "【翻訳】昨日見た映画はとてもおもしろかったです。\n・文法の組み立て順序：きのう [① 見た] [② 映画] [★ ③ は] [④ とても] おもしろかったです。\n・組み立て解説：\n  - 動詞の連体修飾（見た映画）が名詞句を形成し、それが文のトピックを示す「は」でマークされ、程度修飾の「とても」がおもしろかったですに繋がります。順序は「見た」→「映画」→「は」→「とても」となり、３番目の★には「は」が入ります。"
        },
        choices: ["見た", "映画", "は", "とても"],
        answer: "は"
    },

    // ==========================================
    // 問題3: 文章の文法 (Text Grammar) — 5問
    // 「22 から 26 に何を入れますか」
    // ==========================================
    {
        id: "n5_mock3_gr_22",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文章の文法",
        question: "きのうは 友達と いっしょに 山へ 行きました。朝 ７時に 駅（ ２２ ） 集まりました。天気は とても よかったです。\n\n【質問】（ ２２ ）に入れるのに最もよいものを選びなさい。",
        choices: ["で", "に", "へ", "を"],
        answer: "に",
        explanation: {
            en: "Translation of sentence: Yesterday I went to the mountains together with my friend. We gathered at the station at 7:00 in the morning.\n- Grammatical point: Location of gathering/focus particle に (ni).\n- Explanation: The verb 集まる (あつまる - to gather) represents a concentration/focus of movement to a single target location. In Japanese, '駅に集まる' uses the particle 'に' to mark this location of concentration.",
            ja: "【文脈】昨日は友達と一緒に山へ行きました。朝７時に駅（ ２２ ）集まりました。天気はとてもよかったです。\n・解説：動詞「集まる（あつまる）」は、人がある一点（駅）に向かって集中・存在する動作であるため、場所を示す助詞は「に」が適切です（駅に集まる）。\n・他の選択肢（で、へ、を）は、集まる目的地・集中ポイントを表すには不自然です。"
        }
    },
    {
        id: "n5_mock3_gr_23",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文章の文法",
        question: "（前略）天気は とても よかったです。山を （ ２３ ） とき、きれいな 鳥の 声が 聞こえました。\n\n【質問】（ ２３ ）に入れるのに最もよいものを選びなさい。",
        choices: ["登る", "登りながら", "登って", "登った"],
        answer: "登っている", // Wait, let's look at the choices and make it simple. "登っている" is best, let's use: ["登る", "登っている", "登って", "登った"]
        choices: ["登る", "登っている", "登って", "登った"],
        answer: "登っている",
        explanation: {
            en: "Translation of sentence: While we were climbing the mountain, we heard beautiful bird voices.\n- Grammatical point: Action in progress modifying 'とき' (when/while).\n- Explanation: '登っているとき' means 'while climbing' (during the active climb). Using the present continuous relative clause is the most natural way to express a state in progress when another event occurred.\n- Dictionary form '登るとき' means 'right before climbing', which doesn't fit hearing birds during the climb.",
            ja: "【文脈】山を（ ２３ ）とき、きれいな鳥の声が聞こえました。\n・解説：山を「登っている真っ最中」に鳥の声を聞いたという同時進行を表すため、「登っている＋とき」が最も適しています。\n・辞書形「登るとき」にすると「登る直前・これから登ろうとする時」という意味になり、声が聞こえた状況と合いません。"
        }
    },
    {
        id: "n5_mock3_gr_24",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文章の文法",
        question: "（前略）きれいな 鳥の 声が 聞こえました。お昼に 山の上で （ ２４ ） お弁当を 食べました。\n\n【質問】（ ２４ ）に入れるのに最もよいものを選びなさい。",
        choices: ["おいしい", "おいしくて", "おいしく", "おいしいな"],
        answer: "おいしい",
        explanation: {
            en: "Translation of sentence: At lunchtime, we ate a delicious bento on top of the mountain.\n- Grammatical point: Adjective modifying a noun directly.\n- Explanation: To modify the noun お弁当 (bento) directly with the i-adjective おいしい (delicious), keep it in its dictionary/attributive form: 'おいしい お弁当'.\n- Other choices are incorrect inflections for direct noun modification.",
            ja: "【文脈】お昼に山の上で（ ２４ ）お弁当を食べました。\n・解説：名詞「お弁当（おべんとう）」を直接修飾する形容詞の基本形「おいしい」が正解です。\n・他の選択肢（おいしくて、おいしく、おいしいな）は名詞を単独で直接修飾する形としては正しくありません。"
        }
    },
    {
        id: "n5_mock3_gr_25",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文章の文法",
        question: "（前略）それから、みんなで 写真を 撮りました。山の上は 風が 少し 冷たかった（ ２５ ）、とても 気持ちが よかったです。\n\n【質問】（ ２５ ）に入れるのに最もよいものを選びなさい。",
        choices: ["ので", "から", "が", "けれど"], // Wait, let's use: ["ので", "から", "が", "とき"] to make contrast clear. In N5, "が" is the standard contrast particle.
        choices: ["ので", "から", "が", "とき"],
        answer: "が",
        explanation: {
            en: "Translation of sentence: After that, we took pictures together. Although the wind was a bit cold on top of the mountain, it felt very good.\n- Grammatical point: Adversative/contrastive connection particle が (ga - but/although).\n- Explanation: The sentence connects two contrasting clauses: 'The wind was cold' (negative aspect) and 'It felt very good' (positive aspect). In Japanese, the particle 'が' appended to the past-tense adjective '冷たかったが' means 'although it was cold'.",
            ja: "【文脈】山の上は風が少し冷たかった（ ２５ ）、とても気持ちがよかったです。\n・解説：「風が冷たかった（マイナス要素）」と「とても気持ちがよかった（プラス要素）」という逆接（対比）の関係で接続するため、文末に付く接続助詞「が（but）」が最も適切です（冷たかったが、〜）。\n・他の選択肢（ので、から）は原因・理由を表すため文脈に合いません。「とき」は時を表します。"
        }
    },
    {
        id: "n5_mock3_gr_26",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文章の文法",
        question: "（前略）夕方 家へ 帰りました。とても 疲れましたが、楽しかったです。また 行き（ ２６ ）。\n\n【質問】（ ２６ ）に入れるのに最もよいものを選びなさい。",
        choices: ["たいです", "ました", "ますか", "てください"],
        answer: "たいです",
        explanation: {
            en: "Translation of sentence: In the evening, we returned home. I was very tired, but it was fun. I want to go again.\n- Grammatical point: Desire sentence ender '〜たいです'.\n- Explanation: The author is concluding their reflection on a fun trip by expressing their desire to go again: 'また 行きたいです' (I want to go again).\n- Other choices:\n  - 行きました (went - doesn't fit 'again/next time' reflection of future desire).\n  - 行きますか (shall we go? / do you go?).\n  - 行ってください (please go).",
            ja: "【文脈】とても疲れましたが、楽しかったです。また 行き（ ２６ ）。\n・解説：楽しかった思い出を振り返り、「また（再び）行きたい」という今後の願望を表明する場面であるため、動詞の連用形「行き」に続く「たいです（I want to go）」が正解です（また行きたいです）。\n・他の選択肢について：\n  - ました（過去形）：「また（再び）」と合いません。\n  - ますか（疑問形）\n  - てください（依頼・命令形）"
        }
    },

    // ==========================================
    // 問題4: 内容理解・短文 (Short Reading) — 3問
    // ==========================================
    {
        id: "n5_mock3_gr_27",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解・短文",
        question: "次の文章を読んで、質問に答えなさい。\n\n【文章】\n「さくら図書館からのお知らせ」\nさくら図書館は、月曜日から金曜日まで 開いています。時間は 朝 ９時から 夕方 ６時までです。\n土曜日と 日曜日は 休みです。また、毎月 最後の 金曜日も 休みです。\n\n【質問】図書館が 休みの日（開いていない日）は いつですか。",
        choices: [
            "月曜日と 土曜日",
            "土曜日と 日曜日と 毎月最後の 金曜日",
            "月曜日から 金曜日まで",
            "日曜日と 毎月最初の 金曜日"
        ],
        answer: "土曜日と 日曜日と 毎月最後の 金曜日",
        explanation: {
            en: "Translation of Text:\n'Notice from Sakura Library'\nSakura Library is open from Monday to Friday. The time is from 9:00 AM to 6:00 PM.\nIt is closed on Saturdays and Sundays. Also, the last Friday of every month is closed.\n\nExplanation of Answer:\n- The text states that the library is open Monday through Friday, and explicitly says it is closed (休み) on Saturdays (土曜日) and Sundays (日曜日).\n- Additionally, it states: 'Also, the last Friday of every month is closed' (また、毎月最後の金曜日も休みです).\n- Therefore, the closed days are Saturdays, Sundays, and the last Friday of every month.\n- Choice 2 represents this list perfectly.",
            ja: "【文章の翻訳】\n「さくら図書館からのお知らせ」\nさくら図書館は、月曜日から金曜日まで開いています。時間は朝９時から夕方６時までです。\n土曜日と日曜日は休みです。また、毎月最後の金曜日も休みです。\n\n【解説】\n・文章内に「土曜日と日曜日は休みです。また、毎月最後の金曜日も休みです」と明確に休館日が述べられています。\n・したがって、休みになる日は「土曜日と日曜日と毎月最後の金曜日」の３つです。\n・選択肢２がこの条件と一致します。"
        }
    },
    {
        id: "n5_mock3_gr_28",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解・短文",
        question: "次の文章を読んで、質問に答えなさい。\n\n【文章】\nスミスさんへ\n\n田中です。あしたの 約束ですが、駅の 前の 喫茶店「みどり」で 会いましょう。\n駅から 歩いて ３分です。私は 午後 ３時に 行きます。もし 遅れるときは、電話を ください。\n\n【質問】二人は あした、 どこで 会いますか。",
        choices: [
            "駅の中",
            "喫茶店「みどり」",
            "田中さんの 家",
            "映画館の 前"
        ],
        answer: "喫茶店「みどり」",
        explanation: {
            en: "Translation of Text:\nTo Mr. Smith,\nThis is Tanaka. About tomorrow's promise, let's meet at the coffee shop 'Midori' in front of the station. It is a 3-minute walk from the station. I will go at 3:00 PM. If you are going to be late, please call me.\n\nExplanation of Answer:\n- Tanaka suggests the meeting place: 'let's meet at the coffee shop Midori in front of the station' (駅の前の喫茶店「みどり」で会いましょう).\n- Therefore, they will meet at the coffee shop 'Midori' (喫茶店「みどり」).\n- Choice 2 is the correct answer.",
            ja: "【文章の翻訳】\nスミスさんへ\n田中です。明日の約束ですが、駅の前の喫茶店「みどり」で会いましょう。駅から歩いて３分です。私は午後３時に行きます。もし遅れるときは、電話をください。\n\n【解説】\n・田中さんはスミスさんに対し、「駅の前の喫茶店『みどり』で会いましょう」と集合場所を提案しています。\n・したがって、２人が会う場所は「喫茶店『みどり』」です。\n・選択肢２が正しい集合場所を示しています。"
        }
    },
    {
        id: "n5_mock3_gr_29",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解・短文",
        question: "次の文章を読んで、質問に答えなさい。\n\n【文章】\n「アパートのごみの日」\nこのアパートでは、ごみを 出す 日が 決まっています。\n火曜日と 金曜日は 「もえる ごみ」の 日です。木曜日は 「ペットボトル」の 日です。\nそれ以外のごみは 出せません。朝 ８時までに 出してください。\n\n【質問】「ペットボトル」を 出すことができる日は いつですか。",
        choices: [
            "火曜日",
            "木曜日",
            "金曜日",
            "毎日"
        ],
        answer: "木曜日",
        explanation: {
            en: "Translation of Text:\n'Apartment Garbage Days'\nIn this apartment, the days to put out garbage are decided.\nTuesdays and Fridays are 'burnable garbage' days. Thursdays are 'plastic bottle' days.\nOther types of garbage cannot be put out. Please put them out by 8:00 AM.\n\nExplanation of Answer:\n- The text states: 'Thursdays are plastic bottle days' (木曜日は「ペットボトル」の日です).\n- Therefore, you can put out plastic bottles on Thursdays.\n- Choice 2 (木曜日) is correct.",
            ja: "【文章の翻訳】\n「アパートのごみの日」\nこのアパートでは、ごみを出す日が決まっています。\n火曜日と金曜日は「もえるごみ」の日です。木曜日は「ペットボトル」の日です。それ以外のごみは出せません。朝８時までに出してください。\n\n【解説】\n・文章の中に「木曜日は『ペットボトル』の日です」と明確に書かれています。\n・したがって、ペットボトルを出せる日は「木曜日」です。\n・選択肢２が正解です。"
        }
    },

    // ==========================================
    // 問題5: 内容理解・中文 (Medium Reading) — 2問
    // ==========================================
    {
        id: "n5_mock3_gr_30",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解・中文",
        question: "次の文章を読んで、 ３０ と ３１ の質問に答えなさい。\n\n【文章】\n私は ケンジです。東京の 大学で 勉強しています。私は 去年まで 北海道の 実家で 家族と いっしょに 住んでいました。家族は 父と 母と 妹の ４人です。\n今は 東京のアパートで 一人で 生活しています。最初は 少し 寂しかったですが、今は 友達が たくさん できたので 毎日が とても 楽しいです。\n土曜日は 友達と 図書館で 勉強したり、買い物に 行ったり します。日曜日は 朝 早く 起きて、近くの 公園を １時間 走ることに しています。それから、部屋の 掃除を して、家族に 電話を かけます。北海道の 家族に 会えないのは 寂しいですが、夏休みには 帰るつもりです。\n\n【質問３０】ケンジさんは 今、 誰と 住んでいますか。",
        choices: [
            "お父さんと お母さん",
            "妹",
            "一人で 住んでいる",
            "大学の 友達"
        ],
        answer: "一人で 住んでいる",
        explanation: {
            en: "Translation of Text:\nI am Kenji. I am studying at a university in Tokyo. Until last year, I lived together with my family at my parents' home in Hokkaido. My family consists of 4 people: my father, mother, and younger sister.\nNow, I am living alone in an apartment in Tokyo. At first, it was a little lonely, but now I have made many friends, so every day is very fun.\nOn Saturdays, I study with friends at the library or go shopping. On Sundays, I make it a rule to wake up early in the morning and run in a nearby park for 1 hour. After that, I clean my room and make a phone call to my family. It is lonely not being able to meet my family in Hokkaido, but I plan to return during summer vacation.\n\nExplanation of Answer (Q30):\n- The text states: 'Now, I am living alone in an apartment in Tokyo' (今は 東京のアパートで 一人で 生活しています).\n- Therefore, Kenji is currently living alone (一人で住んでいる).\n- Choice 3 is the correct answer.",
            ja: "【文章の翻訳】\n私はケンジです。東京の大学で勉強しています。私は去年まで北海道の実家で家族と一緒に住んでいました。家族は父と母と妹の４人です。\n今は東京のアパートで一人で生活しています。最初は少し寂しかったですが、今は友達がたくさんできたので毎日がとても楽しいです。\n土曜日は友達と図書館で勉強したり、買い物に行ったりします。日曜日は朝早く起きて、近くの公園を１時間走ることにしています。それから、部屋の掃除をして、家族に電話をかけます。北海道の家族に会えないのは寂しいですが、夏休みには帰るつもりです。\n\n【解説：質問３０】\n・文章の中に「今は東京のアパートで一人で生活しています」と書かれています。\n・したがって、現在ケンジさんは「一人で住んでいる」が正解です。\n・選択肢３が合致しています。"
        }
    },
    {
        id: "n5_mock3_gr_31",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解・中文",
        question: "【前掲の文章に基づく質問】\n\n【質問３１】ケンジさんは 日曜日の 午前中に 何を しますか。",
        choices: [
            "図書館で 勉強する",
            "公園を 走り、 掃除をして 家族に 電話する",
            "友達と 買い物に行く",
            "北海道の実家に 帰る"
        ],
        answer: "公園を 走り、 掃除をして 家族に 電話する",
        explanation: {
            en: "Explanation of Answer (Q31):\n- The text describes Kenji's Sunday routine: 'On Sundays, I wake up early in the morning and run in a nearby park for 1 hour. After that, I clean my room and make a phone call to my family' (日曜日は 朝 早く 起きて、近くの 公園を １時間 走る... それから、部屋の 掃除を して、家族に 電話を かけます).\n- This matches Choice 2 perfectly.\n- Saturday activities are studying at the library and shopping (Choice 1 and 3).\n- Returning to Hokkaido is planned for the summer vacation (Choice 4).",
            ja: "【解説：質問３１】\n・文章の中に、日曜日のスケジュールとして「日曜日は朝早く起きて、近くの公園を１時間走ることにしています。それから、部屋の掃除をして、家族に電話をかけます」と記されています。\n・したがって、「公園を走り、掃除をして家族に電話する」が日曜日（午前中）の行動内容として正解です。\n・選択肢２がこの内容と一致します。"
        }
    },

    // ==========================================
    // 問題6: 情報検索 (Information Retrieval) — 1問
    // ==========================================
    {
        id: "n5_mock3_gr_32",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "情報検索",
        question: "下のチラシを見て、下の質問に答えなさい。\n\n【チラシ：日本語教室のお知らせ】\n日本語を 勉強したい 人のための 教室です。レベルと 時間が 選べます。\n\n・クラスA（はじめての 日本語 / 初級）\n  曜日：火曜日と 木曜日\n  時間：１０：００ 〜 １１：３０\n  お金：１か月 ３,０００円\n\n・クラスB（かんたんな 会話 / 初級）\n  曜日：土曜日\n  時間：１３：００ 〜 １４：３０\n  お金：１か月 ２,０００円\n\n・クラスC（ビジネス 日本語 / 中級）\n  曜日：金曜日\n  時間：１８：３０ 〜 ２０：００\n  お金：１か月 ４,０００円\n\n【質問】マリアさんは、はじめて 日本語を 勉強します。平日は 忙しいので、土曜日の クラスに 行きたいです。マリアさんは どの クラスに 入りますか。また、１か月いくらですか。",
        choices: [
            "クラスA に入り、１か月 ３,０００円 払う",
            "クラスB に入り、１か月 ２,０００円 払う",
            "クラスC に入り、１か月 ４,０００円 払う",
            "クラスB に入り、１か月 ３,０００円 払う"
        ],
        answer: "クラスB に入り、１か月 ２,０0円 払う", // Wait, let's fix choices to match: "クラスB に入り、１か月 ２,０００円 払う"
        choices: [
            "クラスA に入り、１か月 ３,０００円 払う",
            "クラスB に入り、１か月 ２,０００円 払う",
            "クラスC に入り、１か月 ４,０００円 払う",
            "クラスB に入り、１か月 ３,０００円 払う"
        ],
        answer: "クラスB に入り、１か月 ２,０００円 払う",
        explanation: {
            en: "Translation of Flyer:\n[Notice of Japanese Classes]\nClasses for people who want to study Japanese. You can choose level and time.\n- Class A (First-time Japanese / Beginner):\n  Days: Tuesdays and Thursdays\n  Time: 10:00 - 11:30\n  Fee: 3,000 yen per month\n- Class B (Easy Conversation / Beginner):\n  Days: Saturdays\n  Time: 13:00 - 14:30\n  Fee: 2,000 yen per month\n- Class C (Business Japanese / Intermediate):\n  Days: Fridays\n  Time: 18:30 - 20:00\n  Fee: 4,000 yen per month\n\nExplanation of Answer:\n- Maria's conditions are:\n  1. Level: First-time beginner ('はじめて日本語を勉強します'). Both Class A and Class B are beginner classes ('初級').\n  2. Day: Saturdays ('土曜日のクラスに行きたいです'). Class B is held on Saturdays. Class A is Tuesdays/Thursdays.\n- Therefore, Maria should join Class B.\n- The cost for Class B is 2,000 yen per month ('１か月 ２,０００円').\n- This matches Choice 2.",
            ja: "【チラシの翻訳】\n【日本語教室のお知らせ】\n日本語を勉強したい人のための教室です。レベルと時間が選べます。\n・クラスA（はじめての日本語 / 初級）\n  曜日：火曜日と木曜日、時間：10:00-11:30、料金：1か月3,000円\n・クラスB（かんたんな会話 / 初級）\n  曜日：土曜日、時間：13:00-14:30、料金：1か月2,000円\n・クラスC（ビジネス日本語 / 中級）\n  曜日：金曜日、時間：18:30-20:00、料金：1か月4,000円\n\n【解説】\n・マリアさんの条件は以下の通りです：\n  1. 「はじめて日本語を勉強する（＝初級クラス）」→ クラスA（初級）またはクラスB（初級）が候補になります。\n  2. 「土曜日のクラスに行きたい」→ クラスBが土曜日開催です（クラスAは火・木開催）。\n・したがって、条件に合うのは「クラスB」になります。\n・クラスBの受講料は「１か月 ２,０００円」です。\n・選択肢２が「クラスBに入り、１か月２,０００円払う」となっており、正解です。"
        }
    }
];
