// ============================================================
// N5 Mock Test No.2 — 語彙 (Vocabulary) 35問
// JLPT N5 実試験準拠 — 完全新規作成
// ============================================================
export const n5_mock2_vocab = [
    // ==========================================
    // 問題1: 漢字読み (Kanji Reading) — 12問
    // 「次の【 】の言葉の読み方として最もよいものを選びなさい」
    // ==========================================
    {
        id: "n5_mock2_v_01",
        examSection: "VOCAB",
        type: "kanji_reading",
        taskLabel: "漢字読み",
        question: "つくえの 【上】 に ペンが あります。",
        choices: ["した", "うえ", "なか", "そと"],
        answer: "うえ",
        explanation: {
            en: "Translation: There is a pen on top of the desk.\n- 上 (うえ / ue) means 'up', 'above', or 'on top'.\n- Other choices:\n  - した (下) means 'under' or 'below'.\n  - なか (中) means 'inside' or 'middle'.\n  - そと (外) means 'outside'.",
            ja: "【翻訳】机の上にペンがあります。\n・「上」の正しい読み方は「うえ」です。\n・他の選択肢について：\n  - した（下）：下（under）\n  - なか（中）：中（inside）\n  - そと（外）：外（outside）"
        }
    },
    {
        id: "n5_mock2_v_02",
        examSection: "VOCAB",
        type: "kanji_reading",
        taskLabel: "漢字読み",
        question: "わたしの 家は 駅に 【近い】 です。",
        choices: ["ちかい", "とおい", "ひろい", "あかるい"],
        answer: "ちかい",
        explanation: {
            en: "Translation: My house is close to the station.\n- 近い (ちかい / chikai) is an i-adjective meaning 'close' or 'near'.\n- Other choices:\n  - とおい (遠い) means 'far'.\n  - ひろい (広い) means 'spacious' or 'wide'.\n  - あかるい (明るい) means 'bright'.",
            ja: "【翻訳】私の家は駅に近いです。\n・「近い」の正しい読み方は「ちかい」です。\n・他の選択肢について：\n  - とおい（遠い）：遠い（far）\n  - ひろい（広い）：広い（wide）\n  - あかるい（明るい）：明るい（bright）"
        }
    },
    {
        id: "n5_mock2_v_03",
        examSection: "VOCAB",
        type: "kanji_reading",
        taskLabel: "漢字読み",
        question: "あしたの 【午前】 に 荷物が 届きます。",
        choices: ["ごご", "ごぜん", "あさ", "ばん"],
        answer: "ごぜん",
        explanation: {
            en: "Translation: The package will arrive tomorrow morning (AM).\n- 午前 (ごぜん / gozen) means 'morning' or 'AM'.\n- Other choices:\n  - ごご (午後) means 'afternoon' or 'PM'.\n  - あさ (朝) means 'morning' (colloquial).\n  - ばん (晩) means 'evening' or 'night'.",
            ja: "【翻訳】明日の午前に荷物が届きます。\n・「午前」の正しい読み方は「ごぜん」です。\n・他の選択肢について：\n  - ごご（午後）：午後（PM）\n  - あさ（朝）：朝（morning）\n  - ばん（晩）：晩（evening）"
        }
    },
    {
        id: "n5_mock2_v_04",
        examSection: "VOCAB",
        type: "kanji_reading",
        taskLabel: "漢字読み",
        question: "この 【水】 は とても 冷たいです。",
        choices: ["かわ", "おゆ", "みず", "うみ"],
        answer: "みず",
        explanation: {
            en: "Translation: This water is very cold.\n- 水 (みず / mizu) means 'water' (cold/room temperature).\n- Other choices:\n  - かわ (川) means 'river'.\n  - おゆ (お湯) means 'hot water'.\n  - うみ (海) means 'sea' or 'ocean'.",
            ja: "【翻訳】この水はとても冷たいです。\n・「水」の正しい読み方は「みず」です。\n・他の選択肢について：\n  - かわ（川）：川（river）\n  - おゆ（お湯）：お湯（hot water）\n  - うみ（海）：海（sea）"
        }
    },
    {
        id: "n5_mock2_v_05",
        examSection: "VOCAB",
        type: "kanji_reading",
        taskLabel: "漢字読み",
        question: "きのう 【英語】 の 辞書を 買いました。",
        choices: ["えいご", "にほんご", "こくご", "えいが"],
        answer: "えいご",
        explanation: {
            en: "Translation: Yesterday, I bought an English dictionary.\n- 英語 (えいご / eigo) means 'English language'.\n- Other choices:\n  - にほんご (日本語) means 'Japanese language'.\n  - こくご (国語) means 'national language' (Japanese in Japan).\n  - えいが (映画) means 'movie' (different kanji).",
            ja: "【翻訳】昨日、英語の辞書を買いました。\n・「英語」の正しい読み方は「えいご」です。\n・他の選択肢について：\n  - にほんご（日本語）：日本語（Japanese）\n  - こくご（国語）：国語（national language）\n  - えいが（映画）：映画（movie）"
        }
    },
    {
        id: "n5_mock2_v_06",
        examSection: "VOCAB",
        type: "kanji_reading",
        taskLabel: "漢字読み",
        question: "木村さんは 【毎日】 プールで 泳ぎます。",
        choices: ["まいにち", "まいあさ", "まいばん", "まいしゅう"],
        answer: "まいにち",
        explanation: {
            en: "Translation: Mr. Kimura swims in the pool every day.\n- 毎日 (まいにち / mainichi) means 'every day'.\n- Other choices:\n  - まいあさ (毎朝) means 'every morning'.\n  - マイばん (毎晩) means 'every night'.\n  - まいしゅう (毎週) means 'every week'.",
            ja: "【翻訳】木村さんは毎日プールで泳ぎます。\n・「毎日」の正しい読み方は「まいにち」です。\n・他の選択肢について：\n  - まいあさ（毎朝）：毎朝（every morning）\n  - まいばん（毎晩）：毎晩（every night）\n  - まいしゅう（毎週）：毎週（every week）"
        }
    },
    {
        id: "n5_mock2_v_07",
        examSection: "VOCAB",
        type: "kanji_reading",
        taskLabel: "漢字読み",
        question: "公園の 【西】 に 小さい 川が あります。",
        choices: ["ひがし", "にし", "みなみ", "きた"],
        answer: "にし",
        explanation: {
            en: "Translation: There is a small river to the west of the park.\n- 西 (にし / nishi) means 'west'.\n- Other choices:\n  - ひがし (東) means 'east'.\n  - みなみ (南) means 'south'.\n  - きた (北) means 'north'.",
            ja: "【翻訳】公園の西に小さい川があります。\n・「西」の正しい読み方は「にし」です。\n・他の選択肢について：\n  - ひがし（東）：東（east）\n  - みなみ（南）：南（south）\n  - きた（北）：北（north）"
        }
    },
    {
        id: "n5_mock2_v_08",
        examSection: "VOCAB",
        type: "kanji_reading",
        taskLabel: "漢字読み",
        question: "鈴木さんは 【お酒】 が 好きです。",
        choices: ["おちゃ", "おみず", "おさけ", "おゆ"],
        answer: "おさけ",
        explanation: {
            en: "Translation: Mr. Suzuki likes sake (alcohol).\n- お酒 (おさけ / osake) means 'alcohol' or 'Japanese sake'.\n- Other choices:\n  - おちゃ (お茶) means 'tea' or 'green tea'.\n  - おみず (お水) means 'water'.\n  - おゆ (お湯) means 'hot water'.",
            ja: "【翻訳】鈴木さんはお酒が好きです。\n・「お酒」の正しい読み方は「おさけ」です。\n・他の選択肢について：\n  - おちゃ（お茶）：お茶（green tea）\n  - おみず（お水）：お水（water）\n  - おゆ（お湯）：お湯（hot water）"
        }
    },
    {
        id: "n5_mock2_v_09",
        examSection: "VOCAB",
        type: "kanji_reading",
        taskLabel: "漢字読み",
        question: "図書館で 静かに 【本】 を 読んでください。",
        choices: ["かみ", "ほん", "しんぶん", "てがみ"],
        answer: "ほん",
        explanation: {
            en: "Translation: Please read a book quietly in the library.\n- 本 (ほん / hon) means 'book'.\n- Other choices:\n  - かみ (紙) means 'paper'.\n  - しんぶん (新聞) means 'newspaper'.\n  - てがみ (手紙) means 'letter'.",
            ja: "【翻訳】図書館で静かに本を読んでください。\n・「本」の正しい読み方は「ほん」です。\n・他の選択肢について：\n  - かみ（紙）：紙（paper）\n  - しんぶん（新聞）：新聞（newspaper）\n  - てがみ（手紙）：手紙（letter）"
        }
    },
    {
        id: "n5_mock2_v_10",
        examSection: "VOCAB",
        type: "kanji_reading",
        taskLabel: "漢字読み",
        question: "私の 【姉】 は デパートで 働いています。",
        choices: ["あね", "いもうと", "おねえさん", "あに"],
        answer: "あね",
        explanation: {
            en: "Translation: My older sister works at a department store.\n- 姉 (あね / ane) refers to one's own older sister.\n- Other choices:\n  - いもうと (妹) means 'younger sister'.\n  - おねえさん (お姉さん) is used to refer to someone else's older sister (or politely to one's own).\n  - あに (兄) means 'older brother'.",
            ja: "【翻訳】私の姉はデパートで働いています。\n・「姉」の正しい読み方は「あね」です。\n・他の選択肢について：\n  - いもうと（妹）：妹（younger sister）\n  - おねえさん（お姉さん）：お姉さん（older sister — 他人の姉を指す場合など）\n  - あに（兄）：兄（older brother）"
        }
    },
    {
        id: "n5_mock2_v_11",
        examSection: "VOCAB",
        type: "kanji_reading",
        taskLabel: "漢字読み",
        question: "あの 【男】 の 人は 先生ですか。",
        choices: ["おとこ", "おんな", "ひと", "こども"],
        answer: "おとこ",
        explanation: {
            en: "Translation: Is that man a teacher?\n- 男 (おとこ / otoko) means 'man' or 'male'.\n- Other choices:\n  - おんな (女) means 'woman' or 'female'.\n  - ひと (人) means 'person'.\n  - こども (子供) means 'child'.",
            ja: "【翻訳】あの男の人は先生ですか。\n・「男」の正しい読み方は「おとこ」です。\n・他の選択肢について：\n  - おんな（女）：女（female）\n  - ひと（人）：人（person）\n  - こども（子供）：子供（child）"
        }
    },
    {
        id: "n5_mock2_v_12",
        examSection: "VOCAB",
        type: "kanji_reading",
        taskLabel: "漢字読み",
        question: "田中さんは 来週 【日本】 へ 来ます。",
        choices: ["にほん", "がいこく", "とうきょう", "くに"],
        answer: "にほん",
        explanation: {
            en: "Translation: Mr. Tanaka is coming to Japan next week.\n- 日本 (にほん / nihon) means 'Japan'.\n- Other choices:\n  - がいこく (外国) means 'foreign country'.\n  - とうきょう (東京) means 'Tokyo'.\n  - くに (国) means 'country'.",
            ja: "【翻訳】田中さんは来週日本へ来ます。\n・「日本」の正しい読み方は「にほん」です（「にっぽん」とも読みますが、選択肢にはありません）。\n・他の選択肢について：\n  - がいこく（外国）：外国（foreign country）\n  - とうきょう（東京）：東京（Tokyo）\n  - くに（国）：国（country）"
        }
    },

    // ==========================================
    // 問題2: 漢字表記 (Orthography) — 8問
    // 「次の【 】の言葉を漢字で書くとき、最もよいものを選びなさい」
    // ==========================================
    {
        id: "n5_mock2_v_13",
        examSection: "VOCAB",
        type: "kanji",
        taskLabel: "漢字表記",
        question: "きのう 【ともだち】 と テニスを しました。",
        choices: ["右達", "友達", "有達", "外達"],
        answer: "友達",
        explanation: {
            en: "Translation: Yesterday, I played tennis with my friend.\n- ともだち (tomodachi) is written as 友達 (friend).\n- Explanations of Kanji:\n  - 友 (tomo) means 'friend'.\n  - 達 (dachi/tachi) is a plural/collective suffix.",
            ja: "【翻訳】昨日、友達とテニスをしました。\n・「ともだち」を漢字で書くときは「友達」になります。\n・漢字の構成：「友（とも：友人）」＋「達（だち：複数を表す接尾辞）」から成り立っています。他の漢字（右、有、外）は形が似ていますが、意味が異なります。"
        }
    },
    {
        id: "n5_mock2_v_14",
        examSection: "VOCAB",
        type: "kanji",
        taskLabel: "漢字表記",
        question: "この りんごは 【ちいさい】 ですね。",
        choices: ["少さい", "小きい", "小さい", "少きい"],
        answer: "小さい",
        explanation: {
            en: "Translation: This apple is small, isn't it?\n- ちいさい (chiisai) is written as 小さい (small).\n- Note: The okurigana is 'さい', so '小' + 'さい' = 小さい. Do not confuse it with '少' (few/little).",
            ja: "【翻訳】このりんごは小さいですね。\n・「ちいさい」を漢字で書くときは「小さい」になります。\n・「小」という漢字に、送り仮名「さい」が付きます。「少（すこし・少ない）」との混同に注意しましょう。"
        }
    },
    {
        id: "n5_mock2_v_15",
        examSection: "VOCAB",
        type: "kanji",
        taskLabel: "漢字表記",
        question: "へやの 【なか】 に 犬が います。",
        choices: ["上", "下", "中", "外"],
        answer: "中",
        explanation: {
            en: "Translation: There is a dog inside the room.\n- なか (naka) is written as 中 (inside/middle).\n- Spatial Kanji:\n  - 上 = うえ (above)\n  - 下 = した (below)\n  - 中 = なか (inside) (Correct)\n  - 外 = そと (outside)",
            ja: "【翻訳】部屋の中に犬がいます。\n・「なか」を表す漢字は「中」です。\n・位置を表す漢字：\n  - 上（うえ）\n  - 下（した）\n  - 中（なか）※正解\n  - 外（そと）"
        }
    },
    {
        id: "n5_mock2_v_16",
        examSection: "VOCAB",
        type: "kanji",
        taskLabel: "漢字表記",
        question: "【でんしゃ】 で 東京へ 行きます。",
        choices: ["雪車", "電車", "雷車", "車電"],
        answer: "電車",
        explanation: {
            en: "Translation: I go to Tokyo by train.\n- でんしゃ (densha) is written as 電車 (electric vehicle/train).\n- Kanji:\n  - 電 (den) means 'electricity'.\n  - 車 (sha/kuruma) means 'car' or 'vehicle'.",
            ja: "【翻訳】電車で東京へ行きます。\n・「でんしゃ」を表す漢字は「電車」です。\n・漢字の解説：「電（電気）」＋「車（くるま）」で、電気で動く車両を意味します。「雪」「雷」などの似た部首を持つ漢字と間違えないようにしましょう。"
        }
    },
    {
        id: "n5_mock2_v_17",
        examSection: "VOCAB",
        type: "kanji",
        taskLabel: "漢字表記",
        question: "お茶を 【のんで】 ください。",
        choices: ["食んで", "吹んで", "飲んで", "吸んで"],
        answer: "飲んで",
        explanation: {
            en: "Translation: Please drink green tea.\n- のんで (nonde) comes from the verb 飲む (のむ - to drink) and is written as 飲んで.\n- Other Kanji:\n  - 食 = た-べる (to eat)\n  - 吹 = ふ-く (to blow)\n  - 吸 = す-う (to smoke/inhale)",
            ja: "【翻訳】お茶を飲んでください。\n・「のんで」は動詞「飲む（のむ）」のて形であり、漢字表記は「飲んで」です。\n・選択肢の漢字について：\n  - 食（たべる：eat）\n  - 吹（ふく：blow）\n  - 飲（のむ：drink）※正解\n  - 吸（すう：smoke / inhale）"
        }
    },
    {
        id: "n5_mock2_v_18",
        examSection: "VOCAB",
        type: "kanji",
        taskLabel: "漢字表記",
        question: "毎日 【にほんご】 を 勉強します。",
        choices: ["日木語", "日本語", "日本話", "日方語"],
        answer: "日本語",
        explanation: {
            en: "Translation: I study Japanese every day.\n- にほんご (nihongo) is written as 日本語 (Japan + language).\n- Note the differences:\n  - 日本語 (Japanese language) (Correct)\n  - 日木語 (木 instead of 本 - incorrect)\n  - 日本話 (話 means conversation/talk, not language suffix '語')",
            ja: "【翻訳】毎日日本語を勉強します。\n・「にほんご」の正しい漢字表記は「日本語」です。\n・間違いやすいポイント：\n  - 「本」と「木」は非常に似ているので注意しましょう。\n  - 言語の接尾辞は「語」であり、「話」ではありません。"
        }
    },
    {
        id: "n5_mock2_v_19",
        examSection: "VOCAB",
        type: "kanji",
        taskLabel: "漢字表記",
        question: "【あさ】 ６時に 起きます。",
        choices: ["朝", "夜", "昼", "夕"],
        answer: "朝",
        explanation: {
            en: "Translation: I get up at 6 o'clock in the morning.\n- あさ (asa) is written as 朝 (morning).\n- Time segments in Kanji:\n  - 朝 (あさ) = morning (Correct)\n  - 夜 (よる) = night\n  - 昼 (ひる) = daytime/noon\n  - 夕 (ゆう/ゆうべ) = evening",
            ja: "【翻訳】朝6時に起きます。\n・「あさ」を表す漢字は「朝」です。\n・他の選択肢について：\n  - 夜（よる：night）\n  - 昼（ひる：afternoon / noon）\n  - 夕（ゆう：evening）"
        }
    },
    {
        id: "n5_mock2_v_20",
        examSection: "VOCAB",
        type: "kanji",
        taskLabel: "漢字表記",
        question: "あそこに 【おとこ】 の 人が います。",
        choices: ["力", "女", "男", "子"],
        answer: "男",
        explanation: {
            en: "Translation: There is a man over there.\n- おとこ (otoko) is written as 男 (man/male).\n- Kanji:\n  - 力 (ちから) = power/strength\n  - 女 (おんな) = woman\n  - 男 (おとこ) = man (Correct)\n  - 子 (こ) = child",
            ja: "【翻訳】あそこに男の人がいます。\n・「おとこ」を表す漢字は「男」です。「田」に「力」と書きます。\n・選択肢の漢字について：\n  - 力（ちから：power）\n  - 女（おんな：female）\n  - 男（おとこ：male）※正解\n  - 子（こ：child）"
        }
    },

    // ==========================================
    // 問題3: 文脈規定 (Contextual Definition) — 10問
    // 「（　）に何を入れますか」
    // ==========================================
    {
        id: "n5_mock2_v_21",
        examSection: "VOCAB",
        type: "grammar",
        taskLabel: "文脈規定",
        question: "お腹が すきましたね。レストランで ごはんを （　　　）ましょう。",
        choices: ["のみ", "たべ", "かい", "み"],
        answer: "たべ",
        explanation: {
            en: "Translation: We're hungry, aren't we? Let's eat a meal at the restaurant.\n- Context: 'お腹がすきました' (hungry) and 'ごはん' (meal/rice) require the verb '食べる' (たべる - to eat).\n- Verb stem before ましょう: たべ (from 食べます).",
            ja: "【翻訳】お腹がすきましたね。レストランでごはんを食べましょう。\n・文脈の判断：「お腹がすきました（hungry）」と「ごはん（meal）」のコロケーションから、動詞は「食べる」が入ります。\n・「〜ましょう」の前に接続するのは動詞のます形語幹「たべ」になります。"
        }
    },
    {
        id: "n5_mock2_v_22",
        examSection: "VOCAB",
        type: "grammar",
        taskLabel: "文脈規定",
        question: "あついですね。窓を （　　　）ください。",
        choices: ["しめて", "あけて", "つけて", "けして"],
        answer: "あけて",
        explanation: {
            en: "Translation: It's hot, isn't it? Please open the window.\n- Context: Since it is 'あつい' (hot), opening the window is the appropriate action. '開ける' (あける) means 'to open'.\n- Other choices:\n  - しめて (閉めて) = close (used when cold)\n  - つけて (点けて) = turn on (lights/AC)\n  - けして (消して) = turn off (lights/AC)",
            ja: "【翻訳】暑いですね。窓を開けてください。\n・文脈の判断：前半で「あつい（暑い）」と述べているため、部屋の温度を下げるために「窓を開ける（open window）」のが自然です。\n・他の選択肢について：\n  - しめて（閉めて）：閉める（close）\n  - つけて（点けて）：電灯やエアコンをつける（turn on）\n  - けして（消して）：電灯やエアコンを消す（turn off）"
        }
    },
    {
        id: "n5_mock2_v_23",
        examSection: "VOCAB",
        type: "grammar",
        taskLabel: "文脈規定",
        question: "コーヒーに 砂糖を 入れます。甘くて （　　　）です。",
        choices: ["からい", "おいしい", "まずい", "つめたい"],
        answer: "おいしい",
        explanation: {
            en: "Translation: I put sugar in the coffee. It is sweet and delicious.\n- Context: Adding sugar makes it sweet (甘くて). Generally, people expect it to taste good/delicious (おいしい) rather than 'まずい' (bad tasting).\n- Other choices:\n  - からい (辛い) = spicy / salty\n  - つめたい (冷たい) = cold to touch (doesn't describe taste progression)",
            ja: "【翻訳】コーヒーに砂糖を入れます。甘くて美味しいです。\n・文脈の判断：砂糖を入れて「甘くて〜」に続く、味の好意的な感想「おいしい（delicious）」を選びます。\n・他の選択肢について：\n  - からい（辛い）：カプサイシンなどの辛味（spicy）\n  - まずい（不味い）：味が悪い（tastes bad）\n  - つめたい（冷たい）：触感が冷たい（cold）"
        }
    },
    {
        id: "n5_mock2_v_24",
        examSection: "VOCAB",
        type: "grammar",
        taskLabel: "文脈規定",
        question: "デパートで シャツを ２（　　　） 買いました。",
        choices: ["さつ", "まい", "ほん", "だい"],
        answer: "まい",
        explanation: {
            en: "Translation: I bought two shirts at the department store.\n- Counter check: 'シャツ' (shirts) are flat, thin items of clothing, which require the counter '枚' (まい / mai).\n- Counters:\n  - さつ (冊) = for books/notebooks\n  - まい (枚) = for flat objects (shirts, paper, plates) (Correct)\n  - ほん (本) = for long objects (pencils, bottles)\n  - だい (台) = for machinery/vehicles",
            ja: "【翻訳】デパートでシャツを2枚買いました。\n・助数詞（数え方）の問題：「シャツ（shirt）」は薄くて平らな衣類なので、正しい助数詞は「枚（まい）」になります。\n・他の選択肢について：\n  - さつ（冊）：書籍・ノートなどを数える\n  - ほん（本）：鉛筆やボトルなど細長い物を数える\n  - だい（台）：テレビや車など機械・乗り物を数える"
        }
    },
    {
        id: "n5_mock2_v_25",
        examSection: "VOCAB",
        type: "grammar",
        taskLabel: "文脈規定",
        question: "わたしの 部屋には 本棚と 机（　　　） あります。",
        choices: ["すこし", "ぜんぜん", "だけ", "とても"],
        answer: "だけ",
        explanation: {
            en: "Translation: In my room, there are only a bookshelf and a desk.\n- Context: 'だけ' (dake) means 'only', emphasizing that no other furniture is present. It sits directly after the nouns.\n- Other choices do not fit structurally before 'あります' in this context:\n  - ぜんぜん requires negative (ありません).\n  - すこし and とても are adverbs that usually modify adjectives/verbs directly, not noun lists.",
            ja: "【翻訳】私の部屋には本棚と机だけあります。\n・文脈の判断：部屋にある家具が「本棚と机」の二つだけであることを限定する助詞「だけ（only）」が入ります。\n・他の選択肢について：\n  - 「ぜんぜん」は後ろに否定形（ありません）を必要とします。\n  - 「すこし（少し）」「とても（非常に）」は程度を表す副詞であり、この位置には入りません。"
        }
    },
    {
        id: "n5_mock2_v_26",
        examSection: "VOCAB",
        type: "grammar",
        taskLabel: "文脈規定",
        question: "あしたは 旅行です。朝 早く （　　　）なりません。",
        choices: ["おきては", "おきなければ", "おきなくては", "おきないで"],
        answer: "おきなければ",
        explanation: {
            en: "Translation: Tomorrow is a trip. I must get up early in the morning.\n- Grammatical point: '〜なければなりません' (must do/have to do).\n- Verb: 起きる (おきる - to get up). The conditional forms are: おきなければ (if I don't wake up). Combined with なります/なりません, it forms 'must wake up'.",
            ja: "【翻訳】明日は旅行です。朝早く起きなければなりません。\n・文法・語彙の判断：「義務・必須の行動（must do）」を表す表現「〜なければなりません」の形を作ります。動詞「起きる（おきる）」を接続させて「おきなければ」となります。"
        }
    },
    {
        id: "n5_mock2_v_27",
        examSection: "VOCAB",
        type: "grammar",
        taskLabel: "文脈規定",
        question: "鈴木さんは テニスが とても （　　　）です。",
        choices: ["じょうず", "へた", "にぎやか", "とくい"],
        answer: "じょうず",
        explanation: {
            en: "Translation: Mr. Suzuki is very good at tennis.\n- Context: The modifier 'とても' (very) pairs with 'じょうず' (skillful/good at) to praise someone's ability. 'へた' (bad at) is the opposite in meaning. 'にぎやか' (lively) does not make sense in this context.\n- Note: じょうず (上手) is the standard N5 target vocabulary for describing skillfulness.",
            ja: "【翻訳】鈴木さんはテニスがとても上手です。\n・文脈の判断：技能や能力が高いことを褒める「じょうず（上手：skillful）」が文脈に最も適合します。\n・他の選択肢について：\n  - へた（下手）：技能が低い（bad at）\n  - にぎやか（賑やか）：賑やかな（lively / bustling）\n  - とくい（得意）：自信がある・得意である（じょうずの方が一般的なN5形容動詞語彙として選ばれます）"
        }
    },
    {
        id: "n5_mock2_v_28",
        examSection: "VOCAB",
        type: "grammar",
        taskLabel: "文脈規定",
        question: "郵便局で 切手を 買って、手紙に （　　　）。",
        choices: ["はりました", "だしました", "おきました", "いれました"],
        answer: "はりました",
        explanation: {
            en: "Translation: I bought stamps at the post office and stuck them on the letter.\n- Collocation: '切手' (stamps) pairs with the verb '貼る' (はる - to stick/paste). Its past tense is 'はりました'.\n- Other choices:\n  - だしました (出した) = sent / mailed (stamps are stuck *on* the letter, not sent as the letter itself directly in this clause progression)\n  - いれました (入れた) = put in",
            ja: "【翻訳】郵便局で切手を買って、手紙に貼りました。\n・文脈・コロケーションの判断：名詞「切手（stamp）」と助詞「に」に続く最も適切な動詞は「貼る（はる：stick / paste）」です。過去形で「はりました」となります。\n・他の選択肢について：\n  - だしました（出しました）：提出した、発送した（mailed）\n  - おきました（置きました）：置いた（placed）\n  - いれました（入れました）：中に入れた（put inside）"
        }
    },
    {
        id: "n5_mock2_v_29",
        examSection: "VOCAB",
        type: "grammar",
        taskLabel: "文脈規定",
        question: "あしたの 天気は （　　　）でしょう。",
        choices: ["くもり", "くも", "あめり", "かぜり"],
        answer: "くもり",
        explanation: {
            en: "Translation: Tomorrow's weather will probably be cloudy.\n- Weather noun: 'くもり' (曇り / cloudy weather) is the noun form of '曇る' (to become cloudy). 'くも' (雲) means 'cloud' (object, not weather type directly used like this). 'あめり' and 'かぜり' are incorrect made-up words (correct weather nouns are あめ and かぜ).",
            ja: "【翻訳】明日の天気は曇りでしょう。\n・気象を表す名詞の問題です。正しい名詞は「くもり（曇り：cloudy weather）」です。\n・他の選択肢について：\n  - 「くも（雲）」は空に浮かぶ物体そのものを指し、天気名としては「くもり」が適切です。\n  - 「あめり」「かぜり」は存在しない誤った言葉です（正しくは「あめ（雨）」「かぜ（風）」）。"
        }
    },
    {
        id: "n5_mock2_v_30",
        examSection: "VOCAB",
        type: "grammar",
        taskLabel: "文脈規定",
        question: "仕事が 終わりました。今から 家へ （　　　）。",
        choices: ["いきます", "きます", "かえります", "でます"],
        answer: "かえります",
        explanation: {
            en: "Translation: Work is finished. I am going back home now.\n- Context: Going to one's own home is represented by the verb '帰る' (かえる - to return/go home). Present polite is 'かえります'.\n- Other choices:\n  - いきます (行きます) = to go (general)\n  - きます (来ます) = to come",
            ja: "【翻訳】仕事が終わりました。今から家へ帰ります。\n・文脈の判断：目的地が「家（いえ：home）」なので、自分の場所に戻る動詞「帰る（かえる）」を選択するのが最も自然です。丁寧形は「かえります」です。\n・他の選択肢について：\n  - いきます（行きます）：一般的に進む（go）\n  - きます（来ます）：こちらへ近づく（come）"
        }
    },

    // ==========================================
    // 問題4: 言い換え類義 (Paraphrase) — 5問
    // 「次の文とだいたい同じ意味の文はどれですか」
    // ==========================================
    {
        id: "n5_mock2_v_31",
        examSection: "VOCAB",
        type: "paraphrase",
        taskLabel: "言い換え類義",
        question: "この りょうりは 【からい】 です。",
        choices: [
            "この りょうりは あまくない です。",
            "この りょうりは あまい です。",
            "この りょうりは おいしくない です。",
            "この りょうりは つめたい です。"
        ],
        answer: "この りょうりは あまくない です。",
        explanation: {
            en: "Translation: This dish is spicy/salty (not sweet).\n- 'からい' (spicy/salty) is conceptually contrasted with 'あまい' (sweet). In basic N5 paraphrases, 'spicy' foods are described as 'not sweet' (あまくない).\n- Correct: この りょうりは あまくない です。(This dish is not sweet.)",
            ja: "【翻訳】この料理は辛いです。\n・言い換えの問題：「からい（辛い・塩辛い）」とだいたい同じ意味の表現を選びます。\n・「辛い」の対極は「甘い（あまい）」です。したがって、「甘くない（not sweet）」と言い換えるのが最も適しています。\n・他の選択肢は、甘い、美味しくない、冷たい、となり意味が一致しません。"
        }
    },
    {
        id: "n5_mock2_v_32",
        examSection: "VOCAB",
        type: "paraphrase",
        taskLabel: "言い換え類義",
        question: "【おととい】 友達に 会いました。",
        choices: [
            "きのうの まえの日に 友達に 会いました。",
            "きのうの つぎの日に 友達に 会いました。",
            "あしたの まえの日に 友達に 会いました。",
            "きょうの まえの日に 友達に 会いました。"
        ],
        answer: "きのうの まえの日に 友達に 会いました。",
        explanation: {
            en: "Translation: I met my friend the day before yesterday.\n- 'おととい' (一昨日) means 'the day before yesterday'.\n- Time progression:\n  - Today is きょう.\n  - Yesterday is きのう.\n  - The day before yesterday (おととい) is the day *before* yesterday, which is described as 'きのうの まえの日' (yesterday's previous day).\n- Correct: きのうの まえの日に... (The day before yesterday...)",
            ja: "【翻訳】一昨日友達に会いました。\n・言い換えの問題：「おととい（一昨日）」と同じ日付を指す表現を選びます。\n・時系列の整理：「一昨日（おととい）→昨日（きのう）→今日（きょう）」です。「おととい」は「昨日の前の日」になります。\n・選択肢の解説：\n  - きのうの まえの日：一昨日（day before yesterday）※正解\n  - きのうの つぎの日：今日（today）\n  - あしたの まえの日：今日（today）\n  - きょうの まえの日：昨日（yesterday）"
        }
    },
    {
        id: "n5_mock2_v_33",
        examSection: "VOCAB",
        type: "paraphrase",
        taskLabel: "言い換え類義",
        question: "この テストは 【やさしい】 です。",
        choices: [
            "この テストは むずかしくない です。",
            "この テストは むずかしい です。",
            "この テストは おもしろくない です。",
            "この テストは ながい です。"
        ],
        answer: "この テストは むずかしくない です。",
        explanation: {
            en: "Translation: This test is easy.\n- 'やさしい' (易しい) means 'easy' or 'simple'.\n- Antonym connection: The opposite of easy (やさしい) is difficult (むずかしい). Thus, 'easy' is equivalent to 'not difficult' (むずかしくない).\n- Correct: この テストは むずかしくない です。(This test is not difficult.)",
            ja: "【翻訳】このテストは易しいです。\n・言い換えの問題：「やさしい（易しい：easy）」と同義の表現を選びます。\n・「易しい」の反対語は「難しい（むずかしい）」です。よって、「易しい」＝「難しくない」と言い換えることができます。\n・他の選択肢（難しい、面白くない、長い）は意味が合致しません。"
        }
    },
    {
        id: "n5_mock2_v_34",
        examSection: "VOCAB",
        type: "paraphrase",
        taskLabel: "言い換え類義",
        question: "木村さんは 【せが ひくい】 です。",
        choices: [
            "木村さんの 体は 小さい です。",
            "木村さんの 体は 大きい です。",
            "木村さんは とても 背が 高い です。",
            "木村さんは 太って います。"
        ],
        answer: "木村さんの 体は 小さい です。",
        explanation: {
            en: "Translation: Mr. Kimura is short (low stature).\n- 'せが ひくい' (背が低い) means 'short (in height)'.\n- Figurative equivalence: Being short in stature is generally associated with having a 'small body/physique' (体が小さい).\n- Correct: 木村さんの 体は 小さい です。(Mr. Kimura's body is small.)",
            ja: "【翻訳】木村さんは背が低いです。\n・言い換えの問題：「せがひくい（背が低い：short in height）」と同じ状態を表す表現を選びます。\n・基本的な日本語の描写において、背が低いことは「体が小さい（small physique）」と表現されます。\n・他の選択肢について：\n  - 「体が大きい」および「背が高い」は逆の意味です。\n  - 「太っている（fat）」は体型の横幅を表し、背の高さとは直接関係ありません。"
        }
    },
    {
        id: "n5_mock2_v_35",
        examSection: "VOCAB",
        type: "paraphrase",
        taskLabel: "言い換え類義",
        question: "山田さんは 毎日 【ジョギングを します】。",
        choices: [
            "山田さんは 毎日 走ります。",
            "山田さんは 毎日 歩きます。",
            "山田さんは 毎日 泳ぎます。",
            "山田さんは 毎日 歌います。"
        ],
        answer: "山田さんは 毎日 走ります。",
        explanation: {
            en: "Translation: Mr. Yamada goes jogging every day.\n- 'ジョギングをする' (to jog) is a form of light running, which corresponds directly to '走る' (はしる - to run).\n- Other choices:\n  - 歩く (あるく) = to walk\n  - 泳ぐ (およぐ) = to swim\n  - 歌う (うたう) = to sing",
            ja: "【翻訳】山田さんは毎日ジョギングをします。\n・言い換えの問題：「ジョギングをする（jogging）」に最も近い動作を表す動詞を選びます。\n・ジョギングは軽く走ることなので、「走る（はしる：run）」が最も適しています。\n・他の選択肢（歩く、泳ぐ、歌う）は異なる動作です。"
        }
    }
];
