// ============================================================
// N5 Mock Test No.1 — 語彙 (Vocabulary) 35問
// JLPT N5 実試験準拠
// ============================================================
export const n5_mock1_vocab = [
    // ==========================================
    // 問題1: 漢字読み (Kanji Reading) — 12問
    // 「次の【 】の言葉の読み方として最もよいものを選びなさい」
    // ==========================================
    {
        id: "n5_mock1_v_01",
        examSection: "VOCAB",
        type: "kanji_reading",
        taskLabel: "漢字読み",
        question: "きのう 【友だち】 と 映画を 見ました。",
        choices: ["ともだち", "ゆうだち", "ともたち", "ゆうたち"],
        answer: "ともだち",
        explanation: {
            en: "Translation: Yesterday, I watched a movie with my friend.\n- 友だち (ともだち / tomodachi) means 'friend'.\n- Kanji Breakdown: 友 (friend, companion) + たち (plural suffix, here voiced as 'dachi').\n- Correct Answer: ともだち. The plural suffix 'tachi' undergoes sequential voicing (rendaku) to become 'dachi' after 'tomo'.\n- Other choices:\n  - ゆうだち (夕立) means 'sudden evening shower'.\n  - ともたち and ゆうたち are grammatically/phonetically incorrect readings.",
            ja: "【翻訳】昨日、友達と映画を見ました。\n・「友だち」の正しい読み方は「ともだち」です。\n・漢字の解説：「友（とも：友人）」に、複数を表す接尾辞「たち」がついて、連濁（れんだく）により「だち」と濁音化しています。\n・他の選択肢について：\n  - 「ゆうだち」は漢字で「夕立（夕方の急な雨）」と書きます。\n  - 「ともたち」と「ゆうたち」は誤った読み方です。"
        }
    },
    {
        id: "n5_mock1_v_02",
        examSection: "VOCAB",
        type: "kanji_reading",
        taskLabel: "漢字読み",
        question: "この 【花】 は きれいですね。",
        choices: ["かわ", "はな", "やま", "もり"],
        answer: "はな",
        explanation: {
            en: "Translation: This flower is beautiful, isn't it?\n- 花 (はな / hana) means 'flower'.\n- Vocabulary breakdown of choices:\n  - はな (花): Flower (Correct)\n  - かわ (川): River\n  - やま (山): Mountain\n  - もり (森): Forest\n- Tip: 'きれい' is a na-adjective meaning 'beautiful' or 'clean'. The particle 'ね' is used to seek agreement.",
            ja: "【翻訳】この花はきれいですね。\n・「花」の正しい読み方は「はな」です。\n・選択肢の単語：\n  - はな：花（flower）※正解\n  - かわ：川（river）\n  - やま：山（mountain）\n  - もり：森（forest）"
        }
    },
    {
        id: "n5_mock1_v_03",
        examSection: "VOCAB",
        type: "kanji_reading",
        taskLabel: "漢字読み",
        question: "田中さんは 【会社】 で はたらいています。",
        choices: ["かいしゃ", "がいしゃ", "かいしょ", "がっしゃ"],
        answer: "かいしゃ",
        explanation: {
            en: "Translation: Mr. Tanaka works at a company.\n- 会社 (かいしゃ / kaisha) means 'company' or 'office'.\n- Kanji Breakdown: 会 (to meet / association) + 社 (shrine / society).\n- Correct Answer: かいしゃ. Note that the first kanji '会' is read as 'かい' and '社' as 'しゃ'.\n- Other choices:\n  - がいしゃ (外車) means 'foreign car'.\n  - かいしょ and がっしゃ are incorrect phonetic readings.",
            ja: "【翻訳】田中さんは会社で働いています。\n・「会社」の正しい読み方は「かいしゃ」です。\n・漢字の解説：「会（かい：集まる）」＋「社（しゃ：社会・組織）」で、社会的な組織や企業を表します。\n・他の選択肢について：\n  - 「がいしゃ」は濁音の誤り（「外車」などの別の単語はありますが、ここでは文脈に合いません）。\n  - 「かいしょ」や「がっしゃ」は誤った読み方です。"
        }
    },
    {
        id: "n5_mock1_v_04",
        examSection: "VOCAB",
        type: "kanji_reading",
        taskLabel: "漢字読み",
        question: "毎日 【新聞】 を 読みます。",
        choices: ["しんぶん", "しんもん", "しんぷん", "しんむん"],
        answer: "しんぶん",
        explanation: {
            en: "Translation: I read the newspaper every day.\n- 新聞 (しんぶん / shinbun) means 'newspaper'.\n- Kanji Breakdown: 新 (new) + 聞 (to hear / listen).\n- Correct Answer: しんぶん. Pay attention to the sound changes: the second kanji 聞 is read as 'ぶん' here, not 'もん'.\n- Other choices are incorrect variations that sound similar but are phonetically incorrect.",
            ja: "【翻訳】毎日新聞を読みます。\n・「新聞」の正しい読み方は「しんぶん」です。\n・漢字の解説：「新（しん：新しい）」＋「聞（ぶん：聞く、情報）」で、新しく聞いた出来事を載せる紙（ニュースペーパー）を表します。\n・他の選択肢：「しんもん」「しんぷん」「しんむん」は、日本語に存在しない誤った読み方です。"
        }
    },
    {
        id: "n5_mock1_v_05",
        examSection: "VOCAB",
        type: "kanji_reading",
        taskLabel: "漢字読み",
        question: "駅の 【北】 に 大きい 公園が あります。",
        choices: ["みなみ", "にし", "きた", "ひがし"],
        answer: "きた",
        explanation: {
            en: "Translation: There is a large park to the north of the station.\n- 北 (きた / kita) means 'north'.\n- Vocabulary breakdown of cardinal directions:\n  - きた (北): North (Correct)\n  - みなみ (南): South\n  - ひがし (東): East\n  - にし (西): West\n- Tip: Make sure to memorize all four cardinal directions, as they are high-frequency words in N5!",
            ja: "【翻訳】駅の北に大きい公園があります。\n・「北」の正しい読み方は「きた」です。\n・方角を表す単語：\n  - きた：北（north）※正解\n  - みなみ：南（south）\n  - ひがし：東（east）\n  - にし：西（west）"
        }
    },
    {
        id: "n5_mock1_v_06",
        examSection: "VOCAB",
        type: "kanji_reading",
        taskLabel: "漢字読み",
        question: "【電車】 で 学校へ 行きます。",
        choices: ["でんしゃ", "でんき", "でんわ", "でんち"],
        answer: "でんしゃ",
        explanation: {
            en: "Translation: I go to school by train.\n- 電車 (でんしゃ / densha) means 'electric train'.\n- Kanji Breakdown: 電 (electricity) + 車 (car, vehicle).\n- Vocabulary breakdown of choices:\n  - でんしゃ (電車): Train (Correct)\n  - でんき (電気): Electricity / electric light\n  - でんわ (電話): Telephone\n  - でんち (電池): Battery",
            ja: "【翻訳】電車で学校へ行きます。\n・「電車」の正しい読み方は「でんしゃ」です。\n・漢字の解説：「電（でん：電気）」＋「車（しゃ：くるま）」で、電気で動く列車を表します。\n・選択肢の単語：\n  - でんしゃ：電車（train）※正解\n  - でんき：電気・電灯（electricity / light）\n  - でんわ：電話（telephone）\n  - でんち：電池（battery）"
        }
    },
    {
        id: "n5_mock1_v_07",
        examSection: "VOCAB",
        type: "kanji_reading",
        taskLabel: "漢字読み",
        question: "【食べもの】 を 買いに 行きます。",
        choices: ["たべもの", "のみもの", "やきもの", "つくりもの"],
        answer: "たべもの",
        explanation: {
            en: "Translation: I am going to buy some food.\n- 食べもの (たべもの / tabemono) means 'food'.\n- Kanji & Vocab Breakdown: 食べ (to eat, from 食べる) + もの (thing, 物).\n- Vocabulary breakdown of choices:\n  - たべもの (食べ物): Food (Correct)\n  - のみもの (飲み物): Drink / beverage\n  - やきもの (焼き物): Pottery / grilled food\n  - つくりもの (作り物): Fake / imitation / decoration",
            ja: "【翻訳】食べものを買いに行きます。\n・「食べもの」の正しい読み方は「たべもの」です。「食べる（動詞）」＋「もの（物）」から成り立っています。\n・選択肢の単語：\n  - たべもの：食べ物（food）※正解\n  - のみもの：飲み物（drink / beverage）\n  - やきもの：焼き物・陶芸（pottery / grilled dishes）\n  - つくりもの：作り物・造花・人工物（artificial item / fake）"
        }
    },
    {
        id: "n5_mock1_v_08",
        examSection: "VOCAB",
        type: "kanji_reading",
        taskLabel: "漢字読み",
        question: "あの 【白い】 ビルは 病院です。",
        choices: ["あかい", "くろい", "あおい", "しろい"],
        answer: "しろい",
        explanation: {
            en: "Translation: That white building is a hospital.\n- 白い (しろい / shiroi) is an i-adjective meaning 'white'.\n- Vocabulary breakdown of color adjectives:\n  - しろい (白い): White (Correct)\n  - あかい (赤い): Red\n  - くろい (黒い): Black\n  - あおい (青い): Blue / green",
            ja: "【翻訳】あの白いビルは病院です。\n・「白い」の正しい読み方は「しろい」です。\n・色を表すい形容詞：\n  - しろい：白い（white）※正解\n  - あかい：赤い（red）\n  - くろい：黒い（black）\n  - あおい：青い（blue）"
        }
    },
    {
        id: "n5_mock1_v_09",
        examSection: "VOCAB",
        type: "kanji_reading",
        taskLabel: "漢字読み",
        question: "あした の 【午後】 ひまですか。",
        choices: ["ごぜん", "ごご", "ゆうがた", "よる"],
        answer: "ごご",
        explanation: {
            en: "Translation: Are you free tomorrow afternoon?\n- 午後 (ごご / gogo) means 'afternoon' or 'PM'.\n- Vocabulary breakdown of time segments:\n  - ごご (午後): Afternoon / PM (Correct)\n  - ごぜん (午前): Morning / AM\n  - ゆうがた (夕方): Evening\n  - よる (夜): Night",
            ja: "【翻訳】明日の午後、暇ですか。\n・「午後」の正しい読み方は「ごご」です。\n・時間帯を表す単語：\n  - ごご：午後（PM / afternoon）※正解\n  - ごぜん：午前（AM / morning）\n  - ゆうがた：夕方（evening）\n  - よる：夜（night）"
        }
    },
    {
        id: "n5_mock1_v_10",
        examSection: "VOCAB",
        type: "kanji_reading",
        taskLabel: "漢字読み",
        question: "ここに 【名前】 を 書いてください。",
        choices: ["なまえ", "なまい", "めいぜん", "みょうじ"],
        answer: "なまえ",
        explanation: {
            en: "Translation: Please write your name here.\n- 名前 (なまえ / namae) means 'name'.\n- Kanji Breakdown: 名 (name) + 前 (before, in front). Originally meant the name shown in front of someone.\n- Vocabulary breakdown of choices:\n  - なまえ (名前): Name (Correct)\n  - みょうじ (名字 / 姓): Surname / family name\n  - なまい and めいぜん are incorrect phonetic readings.",
            ja: "【翻訳】ここに名前を書いてください。\n・「名前」の正しい読み方は「なまえ」です。\n・漢字の解説：「名（な：名前）」＋「前（まえ：前に出す）」で、その人を表す呼び名を意味します。\n・他の選択肢について：\n  - 「みょうじ」は「名字（family name）」のことです。\n  - 「なまい」「めいぜん」は誤った読み方です。"
        }
    },
    {
        id: "n5_mock1_v_11",
        examSection: "VOCAB",
        type: "kanji_reading",
        taskLabel: "漢字読み",
        question: "わたしは 【毎朝】 ジョギングを します。",
        choices: ["まいあさ", "まいにち", "まいばん", "まいしゅう"],
        answer: "まいあさ",
        explanation: {
            en: "Translation: I go jogging every morning.\n- 毎朝 (まいあさ / maiasa) means 'every morning'.\n- Kanji Breakdown: 毎 (every) + 朝 (morning).\n- Vocabulary breakdown of time frequency expressions:\n  - まいあさ (毎朝): Every morning (Correct)\n  - まいにち (毎日): Every day\n  - まいばん (毎晩): Every night\n  - まいしゅう (毎週): Every week",
            ja: "【翻訳】私は毎朝ジョギングをします。\n・「毎朝」の正しい読み方は「まいあさ」です。\n・「毎〜」を伴う頻度を表す単語：\n  - まいあさ：毎朝（every morning）※正解\n  - まいにち：毎日（every day）\n  - まいばん：毎晩（every night）\n  - まいしゅう：毎週（every week）"
        }
    },
    {
        id: "n5_mock1_v_12",
        examSection: "VOCAB",
        type: "kanji_reading",
        taskLabel: "漢字読み",
        question: "この 【魚】 は とても おいしいです。",
        choices: ["にく", "さかな", "やさい", "たまご"],
        answer: "さかな",
        explanation: {
            en: "Translation: This fish is very delicious.\n- 魚 (さかな / sakana) means 'fish'.\n- Vocabulary breakdown of food components:\n  - さかな (魚): Fish (Correct)\n  - にく (肉): Meat\n  - やさい (野菜): Vegetables\n  - たまご (卵): Egg\n- Tip: At restaurants, you'll frequently see these Kanji on menus. Memorizing them is highly recommended!",
            ja: "【翻訳】この魚はとてもおいしいです。\n・「魚」の正しい読み方は「さかな」です。\n・食べ物に関する名詞：\n  - さかな：魚（fish）※正解\n  - にく：肉（meat）\n  - やさい：野菜（vegetables）\n  - たまご：卵（egg）"
        }
    },

    // ==========================================
    // 問題2: 漢字表記 (Orthography) — 8問
    // 「次の【 】の言葉を漢字で書くとき、最もよいものを選びなさい」
    // ==========================================
    {
        id: "n5_mock1_v_13",
        examSection: "VOCAB",
        type: "kanji",
        taskLabel: "漢字表記",
        question: "この りんごは 【やすい】 です。",
        choices: ["休い", "安い", "易い", "低い"],
        answer: "安い",
        explanation: {
            en: "Translation: This apple is cheap.\n- やすい (yasui) when referring to a low price is written as 安い (cheap/inexpensive).\n- Explanation of choices:\n  - 安い (やすい): Cheap (Correct)\n  - 低い (ひくい): Low (in height, level, etc.)\n  - 易い (やすい): Easy / simple (not usually written in Kanji in N5, and contextually doesn't fit the apple description)\n  - 休い is an incorrect kanji combination (休 is read as yas(む)).",
            ja: "【翻訳】このりんごは安いです。\n・「やすい（値段が低い）」を漢字で書くときは「安い」になります。\n・選択肢の漢字について：\n  - 安い：値段が低い（cheap）※正解\n  - 低い（ひくい）：高さや位置が低い（low）\n  - 易い（やすい）：簡単である、やさしい（easy / simple — N5では通常ひらがなで表記されます）\n  - 「休い」という表記はありません（「休」は「休む（やすむ）」などに使われます）。"
        }
    },
    {
        id: "n5_mock1_v_14",
        examSection: "VOCAB",
        type: "kanji",
        taskLabel: "漢字表記",
        question: "【はは】 は 先生です。",
        choices: ["母", "父", "姉", "妹"],
        answer: "母",
        explanation: {
            en: "Translation: My mother is a teacher.\n- はは (haha) refers to one's own mother and is written as 母.\n- Vocabulary breakdown of family relation Kanji:\n  - 母 (はは): Mother (Correct)\n  - 父 (ちち): Father\n  - 姉 (あね): Older sister\n  - 妹 (いもうと): Younger sister",
            ja: "【翻訳】母は先生です。\n・「はは（自分の母親）」を表す漢字は「母」です。\n・家族を表す漢字：\n  - 母（はは）：母親（mother）※正解\n  - 父（ちち）：父親（father）\n  - 姉（あね）：姉（older sister）\n  - 妹（いもうと）：妹（younger sister）"
        }
    },
    {
        id: "n5_mock1_v_15",
        examSection: "VOCAB",
        type: "kanji",
        taskLabel: "漢字表記",
        question: "きのう 【あめ】 が 降りました。",
        choices: ["天", "雨", "雪", "風"],
        answer: "雨",
        explanation: {
            en: "Translation: It rained yesterday.\n- あめ (ame) means 'rain' and is written with the Kanji 雨.\n- Vocabulary breakdown of weather Kanji:\n  - 雨 (あめ): Rain (Correct)\n  - 天 (てん / あめ): Heaven / sky\n  - 雪 (ゆき): Snow\n  - 風 (かぜ): Wind\n- Tip: The verb '降りる/降る' (ふる - to fall) is used with precipitation like rain (雨が降る) or snow (雪が降る).",
            ja: "【翻訳】昨日、雨が降りました。\n・「あめ」を漢字で書くと「雨」になります。\n・天気に関する漢字：\n  - 雨（あめ）：雨（rain）※正解\n  - 天（てん）：天・空（sky / heaven）\n  - 雪（ゆき）：雪（snow）\n  - 風（かぜ）：風（wind）"
        }
    },
    {
        id: "n5_mock1_v_16",
        examSection: "VOCAB",
        type: "kanji",
        taskLabel: "漢字表記",
        question: "あの 【おんな】 の 人は だれですか。",
        choices: ["男", "女", "子", "人"],
        answer: "女",
        explanation: {
            en: "Translation: Who is that woman?\n- おんな (onna) means 'woman' or 'female' and is written as 女.\n- Vocabulary breakdown of human nouns/adjectives in Kanji:\n  - 女 (おんな): Woman / female (Correct)\n  - 男 (おとこ): Man / male\n  - 子 (こ): Child\n  - 人 (ひと): Person",
            ja: "【翻訳】あの女の人は誰ですか。\n・「おんな」を表す漢字は「女」です。組み合わせで「女の人（おんなのひと）」となります。\n・人物に関する漢字：\n  - 女（おんな）：女性（female）※正解\n  - 男（おとこ）：男性（male）\n  - 子（こ）：子供（child）\n  - 人（ひと）：人（person）"
        }
    },
    {
        id: "n5_mock1_v_17",
        examSection: "VOCAB",
        type: "kanji",
        taskLabel: "漢字表記",
        question: "テーブルの 【うえ】 に コップが あります。",
        choices: ["上", "下", "中", "外"],
        answer: "上",
        explanation: {
            en: "Translation: There is a cup on top of the table.\n- うえ (ue) means 'above', 'on', or 'top' and is written as 上.\n- Vocabulary breakdown of spatial relations:\n  - 上 (うえ): Up / above / on top (Correct)\n  - 下 (した): Down / below / under\n  - 中 (なか): Inside / middle\n  - 外 (そと): Outside",
            ja: "【翻訳】テーブルの上にコップがあります。\n・「うえ」を表す漢字は「上」です。\n・位置を表す漢字：\n  - 上（うえ）：上部（top / above）※正解\n  - 下（した）：下部（bottom / under）\n  - 中（なか）：内部（inside / middle）\n  - 外（そと）：外部（outside）"
        }
    },
    {
        id: "n5_mock1_v_18",
        examSection: "VOCAB",
        type: "kanji",
        taskLabel: "漢字表記",
        question: "この 【みせ】 は ９時に あきます。",
        choices: ["届", "屋", "店", "庫"],
        answer: "店",
        explanation: {
            en: "Translation: This shop opens at 9 o'clock.\n- みせ (mise) means 'shop' or 'store' and is written as 店.\n- Kanji analysis of choices:\n  - 店 (みせ): Shop / store (Correct)\n  - 屋 (や): Roof / suffix for shops (e.g., 本屋 - hon'ya)\n  - 届 (とど-く): To reach / deliver\n  - 庫 (こ): Warehouse / storage (found in 冷蔵庫 - reizōko or 車庫 - shako)",
            ja: "【翻訳】この店は9時に開きます。\n・「みせ」を表す漢字は「店」です。\n・選択肢の漢字について：\n  - 店（みせ）：お店（shop / store）※正解\n  - 屋（や）：家やお店の接尾辞（本屋、肉屋など）に使われます。\n  - 届（とどく）：届く・届ける（deliver）\n  - 庫（こ）：倉庫（冷蔵庫や車庫など、保管場所を表します）"
        }
    },
    {
        id: "n5_mock1_v_19",
        examSection: "VOCAB",
        type: "kanji",
        taskLabel: "漢字表記",
        question: "【みず】 を 一杯 ください。",
        choices: ["氷", "水", "泳", "汁"],
        answer: "水",
        explanation: {
            en: "Translation: Please give me a glass of water.\n- みず (mizu) means 'water' and is written as 水.\n- Vocabulary breakdown of choices:\n  - 水 (みず): Water (Correct)\n  - 氷 (こおり): Ice\n  - 泳 (およ-ぐ): Swim (verb, found in 水泳 - suiei)\n  - 汁 (しる): Soup / juice / gravy",
            ja: "【翻訳】水を一杯ください。\n・「みず」を表す漢字は「水」です。\n・水や液体に関連する漢字：\n  - 水（みず）：水（water）※正解\n  - 氷（こおり）：氷（ice）\n  - 泳（およ-ぐ）：泳ぐ（swim）\n  - 汁（しる）：スープや果汁（soup / juice）"
        }
    },
    {
        id: "n5_mock1_v_20",
        examSection: "VOCAB",
        type: "kanji",
        taskLabel: "漢字表記",
        question: "【がっこう】 は ８時半に はじまります。",
        choices: ["学校", "学交", "楽校", "楽交"],
        answer: "学校",
        explanation: {
            en: "Translation: School starts at 8:30.\n- がっこう (gakkō) means 'school' and is written as 学校.\n- Kanji Breakdown: 学 (study, learning) + 校 (school building, examination).\n- Choices explanation: Only 「学校」 is a valid Japanese word. The other options are incorrect combinations of kanji with similar-sounding readings like 交 (こう), 楽 (がく/らく).",
            ja: "【翻訳】学校は8時半に始まります。\n・「がっこう」を表す正しい漢字表記は「学校」です。\n・漢字の構成：「学（がく：まなぶ）」＋「校（こう：人が集まる建物）」で構成されています。他の選択肢は誤った漢字の組み合わせです。"
        }
    },

    // ==========================================
    // 問題3: 文脈規定 (Contextual Definition) — 10問
    // 「（　）に何を入れますか」
    // ==========================================
    {
        id: "n5_mock1_v_21",
        examSection: "VOCAB",
        type: "grammar",
        taskLabel: "文脈規定",
        question: "まいあさ ７時に （　　　）。",
        choices: ["おきます", "ねます", "おわります", "しまります"],
        answer: "おきます",
        explanation: {
            en: "Translation: I wake up at 7 o'clock every morning.\n- Analysis of the context: 'まいあさ ７時に' (every morning at 7 o'clock) dictates that an action typically performed in the morning is required.\n- Choices analysis:\n  - おきます (起きます): To get up / wake up (Correct and natural)\n  - ねます (寝ます): To sleep / go to bed (Usually done at night)\n  - おわります (終わります): To end / finish\n  - しまります (閉まります): To close (e.g., doors, shops)",
            ja: "【翻訳】毎朝7時に起きます。\n・文脈の判断：時間の「毎朝7時に」という部分に注目すると、朝に行う動作が入るのが自然です。\n・選択肢の解説：\n  - おきます（起きます）：目を覚ます、起床する（get up）※正解\n  - ねます（寝ます）：就寝する（sleep / go to bed）\n  - おわります（終わります）：終了する（finish）\n  - しまります（閉まります）：ドアや店が閉じる（close）"
        }
    },
    {
        id: "n5_mock1_v_22",
        examSection: "VOCAB",
        type: "grammar",
        taskLabel: "文脈規定",
        question: "えんぴつを ５（　　　） ください。",
        choices: ["まい", "ほん", "さつ", "だい"],
        answer: "ほん",
        explanation: {
            en: "Translation: Please give me five pencils.\n- Analysis of counters: Pencils (えんぴつ) are long, cylindrical objects, which require the counter '本' (ほん/ほん・ぽん・ぼん).\n- Counters overview:\n  - ほん (本): Counter for long, thin objects like pencils, bottles, trees, umbrellas (Correct)\n  - まい (枚): Counter for thin, flat objects like paper, plates, t-shirts\n  - さつ (冊): Counter for bound volumes like books, notebooks, magazines\n  - だい (台): Counter for machines, electronics, and vehicles",
            ja: "【翻訳】鉛筆を5本ください。\n・助数詞（物の数え方）の問題です。数える対象が「えんぴつ（細くて長い物）」なので、正しい助数詞は「本（ほん・ぼん・ぽん）」になります。\n・選択肢の解説：\n  - ほん（本）：鉛筆や傘、ペットボトルなど細長い物を数える（counter for long objects）※正解\n  - まい（枚）：紙やTシャツ、お皿など平たい物を数える（counter for flat objects）\n  - さつ（冊）：本やノートなど綴じた書籍類を数える（counter for books）\n  - だい（台）：車やパソコンなどの機械類を数える（counter for machines）"
        }
    },
    {
        id: "n5_mock1_v_23",
        examSection: "VOCAB",
        type: "grammar",
        taskLabel: "文脈規定",
        question: "のどが （　　　） から、水を 飲みます。",
        choices: ["かわいた", "いたい", "つめたい", "さむい"],
        answer: "かわいた",
        explanation: {
            en: "Translation: Because my throat has become dry, I will drink some water.\n- Contextual Analysis: The phrase '水を飲みます' (drink water) occurs due to 'のどが...' (throat is...).\n- Phrases and choices analysis:\n  - のどが かわいた (喉が渇いた): Throat became dry (Thirsty) (Correct)\n  - のどが いたい (喉が痛い): Throat is sore / painful\n  - つめたい (冷たい): Cold to the touch (usually refers to objects/liquids, not throat state directly in this context)\n  - さむい (寒い): Cold (describes air/weather temperature)",
            ja: "【翻訳】のどが渇いたから、水を飲みます。\n・文脈の判断：後半の「水を飲みます（drink water）」という結果を引き起こす、のどの状態（原因）を選びます。\n・選択肢の解説：\n  - かわいた（渇いた）：「のどがかわく」で「喉が渇く（thirsty）」という決まり文句です。過去形「かわいた」で状態を表しています。※正解\n  - いたい（痛い）：「のどが痛い（sore throat）」ですが、痛いから水を飲むのは不自然です。\n  - つめたい（冷たい）：水や物が冷たい（cold to touch）\n  - さむい（寒い）：気温が寒い（cold weather）"
        }
    },
    {
        id: "n5_mock1_v_24",
        examSection: "VOCAB",
        type: "grammar",
        taskLabel: "文脈規定",
        question: "スーパーで にくと やさいを （　　　）。",
        choices: ["かきました", "かいました", "ききました", "ぬぎました"],
        answer: "かいました",
        explanation: {
            en: "Translation: I bought meat and vegetables at the supermarket.\n- Contextual Analysis: 'スーパーで' (at the supermarket) and 'にくと やさいを' (meat and vegetables) indicate an action associated with purchasing items.\n- Choices analysis:\n  - かいました (買いました): Bought (from 買う / kau) (Correct)\n  - かきました (書きました/描きました): Wrote / drew (from 書く / かく)\n  - ききました (聞きました): Heard / listened / asked (from 聞く / きく)\n  - ぬぎました (脱ぎました): Took off clothes (from 脱ぐ / ぬぐ)",
            ja: "【翻訳】スーパーで肉と野菜を買いました。\n・文脈の判断：「スーパーで（at supermarket）」＋「肉と野菜を」という状況から、買い物に関連する動詞を選びます。\n・選択肢の解説：\n  - かいました（買いました）：購入した（bought）※正解\n  - かきました（書きました）：文字を書いた（wrote）\n  - ききました（聞きました）：音を聞いた、質問した（listened / asked）\n  - ぬぎました（脱ぎました）：服を脱いだ（took off clothes）"
        }
    },
    {
        id: "n5_mock1_v_25",
        examSection: "VOCAB",
        type: "grammar",
        taskLabel: "文脈規定",
        question: "この 部屋は とても （　　　） です。",
        choices: ["おもい", "ひろい", "はやい", "ふとい"],
        answer: "ひろい",
        explanation: {
            en: "Translation: This room is very spacious.\n- Contextual Analysis: The noun being modified is '部屋' (へや / room).\n- Choices analysis:\n  - ひろい (広い): Spacious / wide (perfectly describes a room size) (Correct)\n  - おもい (重い): Heavy (in weight)\n  - はやい (早い/速い): Early / fast\n  - ふとも (太い): Thick / fat (used for logs, ropes, legs, etc. Read as futoi)",
            ja: "【翻訳】この部屋はとても広いです。\n・文脈の判断：「部屋（へや：room）」の様子を形容する最も自然な形容詞を選びます。\n・選択肢の解説：\n  - ひろい（広い）：空間が大きい、広々としている（spacious）※正解\n  - おもい（重い）：重量がある（heavy）\n  - はやい（早い・速い）：時間が早い、速度が速い（early / fast）\n  - ふとい（太い）：円柱状の物の直径が大きい（thick）"
        }
    },
    {
        id: "n5_mock1_v_26",
        examSection: "VOCAB",
        type: "grammar",
        taskLabel: "文脈規定",
        question: "かぜを ひいたから、きょうは 会社を （　　　）。",
        choices: ["やすみます", "やめます", "はじめます", "つとめます"],
        answer: "やすみます",
        explanation: {
            en: "Translation: Because I caught a cold, I will take a day off from work today.\n- Contextual Analysis: 'かぜを ひいたから' (Because I caught a cold) causes a cancellation or absence from work (会社).\n- Choices analysis:\n  - やすみます (休みます): To rest / take a day off. '会社を休む' is a set phrase meaning to take a day off from work (Correct)\n  - やめます (辞めます): To quit (e.g. quit a job permanently)\n  - はじめます (始めます): To start / begin\n  - つとめます (勤めます): To work for / be employed at (takes the particle 'に', e.g. 会社に勤める)",
            ja: "【翻訳】風邪をひいたから、今日は会社を休みます。\n・文脈の判断：「かぜをひいた（caught a cold）」という理由から、その日の出社をどうするかを考えます。「〜を休む」で「欠席する・休みを取る」という意味になります。\n・選択肢の解説：\n  - やすみます（休みます）：休暇を取る、休養する（take a day off）※正解\n  - やめます（辞めます）：退職する、やめる（quit / stop）\n  - はじめます（始めます）：開始する（start）\n  - つとめます（勤めます）：「会社に勤める」のように「働く・勤務する（work at）」の意味で、助詞は「に」を使います。"
        }
    },
    {
        id: "n5_mock1_v_27",
        examSection: "VOCAB",
        type: "grammar",
        taskLabel: "文脈規定",
        question: "きのうの よる ３時間 テレビを （　　　）。",
        choices: ["みました", "ききました", "よみました", "かきました"],
        answer: "みました",
        explanation: {
            en: "Translation: Last night, I watched TV for three hours.\n- Collocation check: The noun 'テレビ' (television) pairs naturally with the verb '見る' (to watch/see).\n- Choices analysis:\n  - みました (見ました): Watched / saw (Correct)\n  - ききました (聞きました): Listened / heard (e.g. 音楽を聞きました)\n  - よみました (読ました): Read (e.g. 本を読みました)\n  - かきました (書きました): Wrote (e.g. 手紙を書きました)",
            ja: "【翻訳】昨日の夜、3時間テレビを見ました。\n・名詞「テレビ（TV）」と相性の良い動詞（コロケーション）を選びます。\n・選択肢の解説：\n  - みました（見ました）：視覚的に捉えた、視聴した（watched）※正解\n  - ききました（聞きました）：聴取した（listened）\n  - よみました（読みました）：読書した（read）\n  - かきました（書きました）：執筆した（wrote）"
        }
    },
    {
        id: "n5_mock1_v_28",
        examSection: "VOCAB",
        type: "grammar",
        taskLabel: "文脈規定",
        question: "まいにち にほんごを （　　　） います。",
        choices: ["ならって", "つくって", "うたって", "はしって"],
        answer: "ならって",
        explanation: {
            en: "Translation: I am learning Japanese every day.\n- Collocation check: 'にほんごを' (Japanese language) pairs with a learning verb.\n- Choices analysis:\n  - ならって (習って, from 習う / narau): Learning / taking lessons (Correct)\n  - つくって (作って, from 作る / tsukuru): Making / creating\n  - うたって (歌って, from 歌う / utau): Singing\n  - はしって (走って, from 走る / hashiru): Running (intransitive, doesn't take 'を' in this fashion)",
            ja: "【翻訳】毎日日本語を習っています。\n・文脈の判断：対象が「にほんごを（Japanese）」なので、学習に関する動詞を選びます。\n・選択肢の解説：\n  - ならって（習って）：「習う（ならう）」のて形。教えを受ける、学習する（learning）※正解\n  - つくって（作って）：「作る」のて形。制作する（making）\n  - うたって（歌って）：「歌う」のて形。歌唱する（singing）\n  - はしって（走って）：「走る」のて形。ランニングする（running）"
        }
    },
    {
        id: "n5_mock1_v_29",
        examSection: "VOCAB",
        type: "grammar",
        taskLabel: "文脈規定",
        question: "きのう デパートで くつを ３（　　　） 買いました。",
        choices: ["まい", "ほん", "こ", "そく"],
        answer: "そく",
        explanation: {
            en: "Translation: Yesterday, I bought three pairs of shoes at the department store.\n- Counter check: 'くつ' (shoes/footwear) requires the counter for pairs of footwear, which is 足 (そく / soku).\n- Counters analysis:\n  - そく (足): Counter for pairs of shoes, socks, slippers (Correct) (Note: 3 pairs = さんぞく / sanzoku)\n  - まい (枚): Counter for flat objects\n  - ほん (本): Counter for long objects\n  - こ (個): General counter for small objects",
            ja: "【翻訳】昨日デパートで靴を3足買いました。\n・助数詞の問題です。対象が「くつ（靴：左右一対で使う履物）」なので、正しい助数詞は「足（そく）」です。\n・他の選択肢：\n  - そく（足）：靴や靴下などペアの履物を数える（pairs of footwear）※正解。3足は「さんぞく」と濁音化します。\n  - まい（枚）：平たい物（紙やシャツ）\n  - ほん（本）：細長い物（鉛筆や傘）\n  - こ（個）：小さい物一般"
        }
    },
    {
        id: "n5_mock1_v_30",
        examSection: "VOCAB",
        type: "grammar",
        taskLabel: "文脈規定",
        question: "かれは かみが （　　　） です。",
        choices: ["みじかい", "ひくい", "せまい", "かるい"],
        answer: "みじかい",
        explanation: {
            en: "Translation: His hair is short.\n- Contextual Analysis: The subject is 'かみ' (髪 / hair).\n- Choices analysis:\n  - みじかい (短い): Short (in length, perfect for hair) (Correct)\n  - ひくい (低い): Low / short (used for height like 背が低い, or levels like 気温が低い)\n  - せまい (狭い): Narrow / cramped (used for rooms, roads, spaces)\n  - かるい (軽い): Light (in weight)",
            ja: "【翻訳】彼は髪が短いです。\n・文脈の判断：主語が「かみ（髪：hair）」なので、髪の長さを適切に表現する形容詞を選びます。\n・選択肢の解説：\n  - みじかい（短い）：長さが短い（short in length）※正解\n  - ひくい（低い）：高さが低い（low / short height — 例：背が低い）\n  - せまい（狭い）：空間や面積が狭い（narrow / cramped）\n  - かるい（軽い）：重量が少ない（light in weight）"
        }
    },

    // ==========================================
    // 問題4: 言い換え類義 (Paraphrase) — 5問
    // 「次の文とだいたい同じ意味の文はどれですか」
    // ==========================================
    {
        id: "n5_mock1_v_31",
        examSection: "VOCAB",
        type: "paraphrase",
        taskLabel: "言い換え類義",
        question: "この へやは 【くらい】 です。",
        choices: [
            "この へやは あかるくない です。",
            "この へやは あかるい です。",
            "この へやは あたたかい です。",
            "この へやは つめたい です。"
        ],
        answer: "この へやは あかるくない です。",
        explanation: {
            en: "Translation: This room is dark.\n- Paraphrase target: 'くらい' (暗い) means 'dark'.\n- Antonym connection: The antonym of dark (くらい) is bright (あかるい / 明るい). Therefore, 'dark' is equivalent to 'not bright' (あかるくない).\n- Analysis of Choices:\n  - この へやは あかるくない です。 (This room is not bright.) (Correct Paraphrase)\n  - この へやは あかるい です。 (This room is bright.) (Opposite meaning)\n  - あたたかい (暖かい): Warm\n  - つめたい (冷たい): Cold to the touch",
            ja: "【翻訳】この部屋は暗いです。\n・言い換えの問題：「くらい（暗い）」と同じ意味を持つ表現を探します。\n・考え方：「暗い」の反対は「明るい（あかるい）」です。したがって、「暗い」＝「明るくない」と言い換えることができます。\n・選択肢の解説：\n  - あかるくない：明るくない（not bright）※正解\n  - あかるい：明るい（bright）※反対の意味\n  - あたたかい：温かい（warm）\n  - つめたい：冷たい（cold）"
        }
    },
    {
        id: "n5_mock1_v_32",
        examSection: "VOCAB",
        type: "paraphrase",
        taskLabel: "言い換え類義",
        question: "【ゆうべ】 テレビを 見ました。",
        choices: [
            "きのうの よる テレビを 見ました。",
            "きのうの あさ テレビを 見ました。",
            "おとといの よる テレビを 見ました。",
            "けさ テレビを 見ました。"
        ],
        answer: "きのうの よる テレビを 見ました。",
        explanation: {
            en: "Translation: I watched TV last night.\n- Paraphrase target: 'ゆうべ' (夕べ/昨夜) means 'last night'.\n- Meaning breakdown: 'Last night' is equivalent to 'yesterday's evening/night' (きのうの よる).\n- Analysis of Choices:\n  - きのうの よる (昨日の夜): Yesterday's night / last night (Correct Paraphrase)\n  - きのうの あさ (昨日の朝): Yesterday morning\n  - おとといの よる (一昨日の夜): The night before yesterday\n  - けさ (今朝): This morning",
            ja: "【翻訳】昨夜テレビを見ました。\n・言い換えの問題：「ゆうべ（昨夜：last night）」と同じ意味の時間を表す言葉を選びます。\n・考え方：「ゆうべ」は「昨日の夜」を意味します。\n・選択肢の解説：\n  - きのうの よる：昨日の夜（yesterday's night）※正解\n  - きのうの あさ：昨日の朝（yesterday morning）\n  - おとといの よる：一昨日の夜（night before yesterday）\n  - けさ：今日の朝（this morning）"
        }
    },
    {
        id: "n5_mock1_v_33",
        examSection: "VOCAB",
        type: "paraphrase",
        taskLabel: "言い換え類義",
        question: "この りょうりは 【まずい】 です。",
        choices: [
            "この りょうりは おいしくない です。",
            "この りょうりは おいしい です。",
            "この りょうりは つめたい です。",
            "この りょうりは からい です。"
        ],
        answer: "この りょうりは おいしくない です。",
        explanation: {
            en: "Translation: This dish tastes bad.\n- Paraphrase target: 'まずい' (不味い) means 'taste bad' or 'unpalatable'.\n- Antonym connection: The opposite of delicious (おいしい) is bad-tasting (まずい). Therefore, 'bad-tasting' equals 'not delicious' (おいしくない).\n- Choices analysis:\n  - おいしくない: Not delicious (Correct Paraphrase)\n  - おいしい: Delicious\n  - つめたい: Cold\n  - からい: Spicy / hot",
            ja: "【翻訳】この料理はまずいです。\n・言い換えの問題：「まずい（不味い：tastes bad）」の類義表現を選びます。\n・考え方：「美味しい（おいしい）」の反対なので、「おいしくない」が正解です。\n・選択肢の解説：\n  - おいしくない：美味しくない（not delicious）※正解\n  - おいしい：美味しい（delicious）※反対の意味\n  - つめたい：冷たい（cold）\n  - からい：辛い（spicy）"
        }
    },
    {
        id: "n5_mock1_v_34",
        examSection: "VOCAB",
        type: "paraphrase",
        taskLabel: "言い換え類義",
        question: "【あさって】 ともだちに 会います。",
        choices: [
            "あしたの つぎの日に ともだちに 会います。",
            "きょうの つぎの日に ともだちに 会います。",
            "きのうの つぎの日に ともだちに 会います。",
            "おとといの つぎの日に ともだちに 会います。"
        ],
        answer: "あしたの つぎの日に ともだちに 会います。",
        explanation: {
            en: "Translation: I will meet my friend the day after tomorrow.\n- Paraphrase target: 'あさって' (明後日) means 'the day after tomorrow'.\n- Meaning breakdown:\n  - Today is きょう.\n  - Tomorrow is あした.\n  - The day after tomorrow (あさって) is the day following tomorrow, which is described as 'あしたの つぎの日' (the next day of tomorrow).\n- Choices analysis:\n  - あしたの つぎの日: The day after tomorrow (Correct)\n  - きょうの つぎの日: The day after today (which is tomorrow / あした)\n  - きのうの つぎの日: The day after yesterday (which is today / きょう)\n  - おとといの つぎの日: The day after the day before yesterday (which is yesterday / きのう)",
            ja: "【翻訳】明後日友達に会います。\n・言い換えの問題：「あさって（明後日：the day after tomorrow）」の意味的定義を選びます。\n・考え方：時系列は「一昨日（おととい）→昨日（きのう）→今日（きょう）→明日（あした）→明後日（あさって）」です。「あさって」は「明日の次の日」になります。\n・選択肢の解説：\n  - あしたの つぎの日：明後日（day after tomorrow）※正解\n  - きょうの つぎの日：明日（tomorrow）\n  - きのうの つぎの日：今日（today）\n  - おとといの つぎの日：昨日（yesterday）"
        }
    },
    {
        id: "n5_mock1_v_35",
        examSection: "VOCAB",
        type: "paraphrase",
        taskLabel: "言い換え類義",
        question: "田中さんは 【せが たかい】 です。",
        choices: [
            "田中さんの 体は 大きい です。",
            "田中さんの 体は 小さい です。",
            "田中さんは とても ふとって います。",
            "田中さんは とても やせて います。"
        ],
        answer: "田中さんの 体は 大きい です。",
        explanation: {
            en: "Translation: Mr. Tanaka is tall.\n- Paraphrase target: 'せが たかい' (背が高い) means 'tall' (literally: 'spine is high').\n- Contextual equivalence: In general basic descriptions, having a tall stature is equated with having a 'big body' (体が大きい).\n- Choices analysis:\n  - 田中さんの 体は 大きい です。(Mr. Tanaka's body is big / tall.) (Correct Paraphrase in N5 level)\n  - 体は 小さい (body is small / short stature)\n  - ふとっています (fat / heavy-built)\n  - やせています (thin / skinny)",
            ja: "【翻訳】田中さんは背が高いです。\n・言い換えの問題：「背が高い（せがたかい：tall）」の言い換えを選びます。\n・考え方：「背が高い」ことは、一般的な表現として「体格が大きい（体が大きい）」と表現できます。\n・選択肢の解説：\n  - 体は大きい：大柄である（body is big）※正解\n  - 体は小さい：小柄である（body is small）\n  - ふとっています：太っている（fat）\n  - やせています：痩せている（thin）"
        }
    }
];
