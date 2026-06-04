// N3 Reading — 問題7: 情報検索 20問
// 10資料 × 各2問 × 4択
// passage_id + passage_order で順序出題
export const n3_reading_info = [
    {
        "id": "n3_r7_01",
        "passage_id": "n3_r7_A",
        "passage_order": 1,
        "type": "reading",
        "format": "info",
        "passage": "★ さくら市立図書館からのお知らせ ★\n\n【開館時間】\n平日：午前9時〜午後7時\n土日祝日：午前10時〜午後5時\n\n【休館日】毎週月曜日（祝日の場合は翌火曜日）、年末年始（12/29〜1/3）\n\n【本の貸し出し】\n・一般（18歳以上）：10冊まで、2週間\n・学生（中学生・高校生）：5冊まで、2週間\n・子ども（小学生以下）：3冊まで、1週間\n\n【新サービス】\n4月から、インターネットで本の予約ができるようになりました。\n※利用には図書カードの登録が必要です。\n※DVDとCDの予約はできません。",
        "pronunciation": "★ さくらしりつとしょかんからのおしらせ ★\n\n【かいかんじかん】\nへいじつ：ごぜん9じ〜ごご7じ\nどにちしゅくじつ：ごぜん10じ〜ごご5じ\n\n【きゅうかんび】まいしゅうげつようび（しゅくじつのばあいはよくかようび）、ねんまつねんし（12/29〜1/3）\n\n【ほんのかしだし】\n・いっぱん（18さいいじょう）：10さつまで、2しゅうかん\n・がくせい（ちゅうがくせい・こうこうせい）：5さつまで、2しゅうかん\n・こども（しょうがくせいいか）：3さつまで、1しゅうかん\n\n【しんサービス】\n4がつから、インターネットでほんのよやくができるようになりました。\n※りようにはとしょカードのとうろくがひつようです。\n※DVDとCDのよやくはできません。",
        "question": "高校生の 田中さんが 本を 借りたい。最大 何冊まで 借りられるか。",
        "question_number": "1/2",
        "answers": [
            "5冊"
        ],
        "wrong_answers": [
            "3冊",
            "10冊",
            "2冊"
        ],
        "q_pronunciation": "こうこうせいの たなかさんが ほんを かりたい。さいだい なんさつまで かりられるか。",
        "answer_pronunciations": [
            "5さつ"
        ],
        "wrong_answer_pronunciations": [
            "3さつ",
            "10さつ",
            "2さつ"
        ],
        "english": "Sakura City Library Notice... Q: How many books can high school student Tanaka borrow at most?",
        "explanation": {
            "en": "The passage presents specific details, and comparing them with the choices confirms that \"5冊\" is the only accurate representation of the text. This is directly supported by the sentence \"・学生（中学生・高校生）：5冊まで、2週間\". To solve info-retrieval or detail-oriented questions, scanning for keywords from the question and mapping them to the options is key. As mentioned in the original explanation, According to the library rules, students (which includes junior high and high school students) are allowed to borrow up to 5 books at a time. The other choices, such as \"3冊\" and \"10冊\", introduce incorrect facts or make assumptions unsupported by the passage.",
            "ja": "本文の「・学生（中学生・高校生）：5冊まで、2週間」という具体的な説明から、正しい内容は「5冊」であることが分かります。このため、本文の記述と一致する「5冊」が正解となります。他の選択肢である「3冊」、「10冊」、「2冊」は、本文の記述と食い違っているか、無関係な情報を述べているためすべて不正解です。"
        },
        "evidence_highlight": "・学生（中学生・高校生）：5冊まで、2週間"
    },
    {
        "id": "n3_r7_02",
        "passage_id": "n3_r7_A",
        "passage_order": 2,
        "type": "reading",
        "format": "info",
        "passage": "★ さくら市立図書館からのお知らせ ★\n\n【開館時間】\n平日：午前9時〜午後7時\n土日祝日：午前10時〜午後5時\n\n【休館日】毎週月曜日（祝日の場合は翌火曜日）、年末年始（12/29〜1/3）\n\n【本の貸し出し】\n・一般（18歳以上）：10冊まで、2週間\n・学生（中学生・高校生）：5冊まで、2週間\n・子ども（小学生以下）：3冊まで、1週間\n\n【新サービス】\n4月から、インターネットで本の予約ができるようになりました。\n※利用には図書カードの登録が必要です。\n※DVDとCDの予約はできません。",
        "pronunciation": "★ さくらしりつとしょかんからのおしらせ ★\n\n【かいかんじかん】\nへいじつ：ごぜん9じ〜ごご7じ\nどにちしゅくじつ：ごぜん10じ〜ごご5じ\n\n【きゅうかんび】まいしゅうげつようび（しゅくじつのばあいはよくかようび）、ねんまつねんし（12/29〜1/3）\n\n【ほんのかしだし】\n・いっぱん（18さいいじょう）：10さつまで、2しゅうかん\n・がくせい（ちゅうがくせい・こうこうせい）：5さつまで、2しゅうかん\n・こども（しょうがくせいいか）：3さつまで、1しゅうかん\n\n【しんサービス】\n4がつから、インターネットでほんのよやくができるようになりました。\n※りようにはとしょカードのとうろくがひつようです。\n※DVDとCDのよやくはできません。",
        "question": "インターネット予約に ついて 正しい のは どれか。",
        "question_number": "2/2",
        "answers": [
            "本の予約はできるが、DVDとCDの予約はできない"
        ],
        "wrong_answers": [
            "図書カードがなくても誰でもすぐに利用できる",
            "本もDVDもCDもすべて予約できる",
            "インターネット予約は来年の4月から始まる"
        ],
        "q_pronunciation": "インターネットよやくに ついて ただしい のは どれか。",
        "answer_pronunciations": [
            "ほんの よやくは できるが、DVDと CDの よやくは できない"
        ],
        "wrong_answer_pronunciations": [
            "としょカードが なくても だれでも すぐに りよう できる",
            "ほんも DVDも CDも すべて よやく できる",
            "インターネットよやくは らいねんの 4がつから はじまる"
        ],
        "english": "... Q: Which is correct about internet reservations?",
        "explanation": {
            "en": "The passage presents specific details, and comparing them with the choices confirms that \"本の予約はできるが、DVDとCDの予約はできない\" is the only accurate representation of the text. This is directly supported by the sentence \"※DVDとCDの予約はできません\". To solve info-retrieval or detail-oriented questions, scanning for keywords from the question and mapping them to the options is key. As mentioned in the original explanation, The rules explicitly state that while books can be reserved online, reservations for DVDs and CDs are not permitted. The other choices, such as \"図書カードがなくても誰でもすぐに利用できる\" and \"本もDVDもCDもすべて予約できる\", introduce incorrect facts or make assumptions unsupported by the passage.",
            "ja": "本文の「※DVDとCDの予約はできません」という具体的な説明から、正しい内容は「本の予約はできるが、DVDとCDの予約はできない」であることが分かります。このため、本文の記述と一致する「本の予約はできるが、DVDとCDの予約はできない」が正解となります。他の選択肢である「図書カードがなくても誰でもすぐに利用できる」、「本もDVDもCDもすべて予約できる」、「インターネット予約は来年の4月から始まる」は、本文の記述と食い違っているか、無関係な情報を述べているためすべて不正解です。"
        },
        "evidence_highlight": "4月から、インターネットで本の予約ができるようになりました。\\n※利用には図書カードの登録が必要です。\\n※DVDとCDの予約はできません。"
    },
    {
        "id": "n3_r7_03",
        "passage_id": "n3_r7_B",
        "passage_order": 1,
        "type": "reading",
        "format": "info",
        "passage": "🍳 はじめての料理教室 🍳\n\n料理が初めての方でも安心！基本から楽しく学べます。\n\n【コース】\nAコース（和食）：毎週火曜日 18:00〜20:00　月4回　月謝 8,000円\nBコース（洋食）：毎週木曜日 18:00〜20:00　月4回　月謝 8,000円\nCコース（お菓子）：毎週土曜日 14:00〜16:00　月4回　月謝 10,000円\n\n【場所】みどりコミュニティセンター 2階 調理室\n\n【持ち物】エプロン、タオル、筆記用具\n※食材費は月謝に含まれています。\n※見学は無料です。事前に電話でご予約ください。\n※Cコースのみ、材料費が別途500円/回かかります。",
        "pronunciation": "🍳 はじめてのりょうりきょうしつ 🍳\n\nりょうりがはじめてのかたでもあんしん！きほんからたのしくまなべます。\n\n【コース】\nAコース（わしょく）：まいしゅうかようび 18:00〜20:00　つき4かい　げっしゃ 8,000えん\nBコース（ようしょく）：まいしゅうもくようび 18:00〜20:00　つき4かい　げっしゃ 8,000えん\nCコース（おかし）：まいしゅうどようび 14:00〜16:00　つき4かい　げっしゃ 10,000えん\n\n【ばしょ】みどりコミュニティセンター 2かい ちょうりしつ\n\n【もちもの】エプロン、タオル、ひっきようぐ\n※しょくざいひはげっしゃにふくまれています。\n※けんがくはむりょうです。じぜんにでんわでごよやくください。\n※Cコースのみ、ざいりょうひがべつと500えん/かいかかります。",
        "question": "山田さんは 平日の 夜に 和食を 学びたい。月に いくら 払えば いいか。",
        "question_number": "1/2",
        "answers": [
            "8,000円"
        ],
        "wrong_answers": [
            "10,000円",
            "8,500円",
            "10,500円"
        ],
        "q_pronunciation": "やまださんは へいじつの よるに わしょくを まなびたい。つきに いくら はらえば いいか。",
        "answer_pronunciations": [
            "8,000えん"
        ],
        "wrong_answer_pronunciations": [
            "10,000えん",
            "8,500えん",
            "10,500えん"
        ],
        "english": "Cooking class for beginners... Q: Yamada wants to learn Japanese cooking on weekday evenings. How much per month?",
        "explanation": {
            "en": "The passage presents specific details, and comparing them with the choices confirms that \"8,000円\" is the only accurate representation of the text. This is directly supported by the sentence \"Aコース（和食）：毎週火曜日 18:00〜20:00　月4回　月謝 8,000円\". To solve info-retrieval or detail-oriented questions, scanning for keywords from the question and mapping them to the options is key. As mentioned in the original explanation, The Japanese cooking class (Course A) is held on Tuesday evenings and costs ¥8,000 per month, which already includes the cost of ingredients. The other choices, such as \"10,000円\" and \"8,500円\", introduce incorrect facts or make assumptions unsupported by the passage.",
            "ja": "本文の「Aコース（和食）：毎週火曜日 18:00〜20:00　月4回　月謝 8,000円」という具体的な説明から、正しい内容は「8,000円」であることが分かります。このため、本文の記述と一致する「8,000円」が正解となります。他の選択肢である「10,000円」、「8,500円」、「10,500円」は、本文の記述と食い違っているか、無関係な情報を述べているためすべて不正解です。"
        },
        "evidence_highlight": "Aコース（和食）：毎週火曜日 18:00〜20:00　月4回　月謝 8,000円"
    },
    {
        "id": "n3_r7_04",
        "passage_id": "n3_r7_B",
        "passage_order": 2,
        "type": "reading",
        "format": "info",
        "passage": "🍳 はじめての料理教室 🍳\n\n料理が初めての方でも安心！基本から楽しく学べます。\n\n【コース】\nAコース（和食）：毎週火曜日 18:00〜20:00　月4回　月謝 8,000円\nBコース（洋食）：毎週木曜日 18:00〜20:00　月4回　月謝 8,000円\nCコース（お菓子）：毎週土曜日 14:00〜16:00　月4回　月謝 10,000円\n\n【場所】みどりコミュニティセンター 2階 調理室\n\n【持ち物】エプロン、タオル、筆記用具\n※食材費は月謝に含まれています。\n※見学は無料です。事前に電話でご予約ください。\n※Cコースのみ、材料費が別途500円/回かかります。",
        "pronunciation": "🍳 はじめてのりょうりきょうしつ 🍳\n\nりょうりがはじめてのかたでもあんしん！きほんからたのしくまなべます。\n\n【コース】\nAコース（わしょく）：まいしゅうかようび 18:00〜20:00　つき4かい　げっしゃ 8,000えん\nBコース（ようしょく）：まいしゅうもくようび 18:00〜20:00　つき4かい　げっしゃ 8,000えん\nCコース（おかし）：まいしゅうどようび 14:00〜16:00　つき4かい　げっしゃ 10,000えん\n\n【ばしょ】みどりコミュニティセンター 2かい ちょうりしつ\n\n【もちもの】エプロン、タオル、ひっきようぐ\n※しょくざいひはげっしゃにふくまれています。\n※けんがくはむりょうです。じぜんにでんわでごよやくください。\n※Cコースのみ、ざいりょうひがべつと500えん/かいかかります。",
        "question": "Cコース（お菓子）に 1か月 通うと、合計で いくら かかるか。",
        "question_number": "2/2",
        "answers": [
            "12,000円"
        ],
        "wrong_answers": [
            "10,000円",
            "10,500円",
            "14,000円"
        ],
        "q_pronunciation": "シーコース（おかし）に いっかげつ かようと、ごうけいで いくら かかるか。",
        "answer_pronunciations": [
            "12,000えん"
        ],
        "wrong_answer_pronunciations": [
            "10,000えん",
            "10,500えん",
            "14,000えん"
        ],
        "english": "... Q: How much does it cost in total to attend Course C for one month?",
        "explanation": {
            "en": "The passage presents specific details, and comparing them with the choices confirms that \"12,000円\" is the only accurate representation of the text. This is directly supported by the sentence \"※Cコースのみ、材料費が別途500円/回かかります\". To solve info-retrieval or detail-oriented questions, scanning for keywords from the question and mapping them to the options is key. As mentioned in the original explanation, The total cost is ¥12,000. This is calculated by adding the ¥10,000 monthly fee to the ¥500 material fee that is charged for each of the 4 classes. The other choices, such as \"10,000円\" and \"10,500円\", introduce incorrect facts or make assumptions unsupported by the passage.",
            "ja": "本文の「※Cコースのみ、材料費が別途500円/回かかります」という具体的な説明から、正しい内容は「12,000円」であることが分かります。このため、本文の記述と一致する「12,000円」が正解となります。他の選択肢である「10,000円」、「10,500円」、「14,000円」は、本文の記述と食い違っているか、無関係な情報を述べているためすべて不正解です。"
        },
        "evidence_highlight": [
            "Cコース（お菓子）：毎週土曜日 14:00〜16:00　月4回　月謝 10,000円",
            "※Cコースのみ、材料費が別途500円/回かかります。"
        ]
    },
    {
        "id": "n3_r7_05",
        "passage_id": "n3_r7_C",
        "passage_order": 1,
        "type": "reading",
        "format": "info",
        "passage": "🎬 シネマパーク料金表 🎬\n\n【通常料金】\n大人（大学生以上）：1,800円\n高校生：1,400円\n小中学生：1,000円\n幼児（3歳以上）：900円\n\n【割引サービス】\n・レディースデー（毎週水曜日）：女性のみ 1,200円\n・メンズデー（毎週木曜日）：男性のみ 1,200円\n・レイトショー（20:00以降の上映）：全員 1,300円\n・シニア割（60歳以上）：いつでも 1,100円\n\n※割引の併用はできません。\n※レイトショーは18歳未満の方はご利用いただけません。",
        "pronunciation": "🎬 シネマパークりょうきんひょう 🎬\n\n【つうじょうりょうきん】\nおとな（だいがくせいいじょう）：1,800えん\nこうこうせい：1,400えん\nしょうちゅうがくせい：1,000えん\nようじ（3さいいじょう）：900えん\n\n【わりびきサービス】\n・レディースデー（まいしゅうすいようび）：じょせいのみ 1,200えん\n・メンズデー（まいしゅうもくようび）：だんせいのみ 1,200えん\n・レイトショー（20:00いこうのじょうえい）：ぜんいん 1,300えん\n・シニアわり（60さいいじょう）：いつでも 1,100えん\n\n※わりびきのへいようはできません。\n※レイトショーは18さいみまんのかたはごりよういただけません。",
        "question": "25歳の 女性が 水曜日に 映画を 見に 行く 場合、いくらで 見られるか。",
        "question_number": "1/2",
        "answers": [
            "1,200円"
        ],
        "wrong_answers": [
            "1,800円",
            "1,300円",
            "1,100円"
        ],
        "q_pronunciation": "にじゅうごさいの じょせいが すいようびに えいがを みに いく ばあい、いくらで みられるか。",
        "answer_pronunciations": [
            "1,200えん"
        ],
        "wrong_answer_pronunciations": [
            "1,800えん",
            "1,300えん",
            "1,100えん"
        ],
        "english": "Cinema Park Price List... Q: If a 25-year-old woman goes to see a movie on Wednesday, how much will it cost?",
        "explanation": {
            "en": "The passage presents specific details, and comparing them with the choices confirms that \"1,200円\" is the only accurate representation of the text. This is directly supported by the sentence \"・レディースデー（毎週水曜日）：女性のみ 1,200円\". To solve info-retrieval or detail-oriented questions, scanning for keywords from the question and mapping them to the options is key. As mentioned in the original explanation, Since the person is a woman going on a Wednesday, she qualifies for the Ladies Day discount, bringing her ticket price down to ¥1,200. The other choices, such as \"1,800円\" and \"1,300円\", introduce incorrect facts or make assumptions unsupported by the passage.",
            "ja": "本文の「・レディースデー（毎週水曜日）：女性のみ 1,200円」という具体的な説明から、正しい内容は「1,200円」であることが分かります。このため、本文の記述と一致する「1,200円」が正解となります。他の選択肢である「1,800円」、「1,300円」、「1,100円」は、本文の記述と食い違っているか、無関係な情報を述べているためすべて不正解です。"
        },
        "evidence_highlight": "・レディースデー（毎週水曜日）：女性のみ 1,200円"
    },
    {
        "id": "n3_r7_06",
        "passage_id": "n3_r7_C",
        "passage_order": 2,
        "type": "reading",
        "format": "info",
        "passage": "🎬 シネマパーク料金表 🎬\n\n【通常料金】\n大人（大学生以上）：1,800円\n高校生：1,400円\n小中学生：1,000円\n幼児（3歳以上）：900円\n\n【割引サービス】\n・レディースデー（毎週水曜日）：女性のみ 1,200円\n・メンズデー（毎週木曜日）：男性のみ 1,200円\n・レイトショー（20:00以降の上映）：全員 1,300円\n・シニア割（60歳以上）：いつでも 1,100円\n\n※割引の併用はできません。\n※レイトショーは18歳未満の方はご利用いただけません。",
        "pronunciation": "🎬 シネマパークりょうきんひょう 🎬\n\n【つうじょうりょうきん】\nおとな（だいがくせいいじょう）：1,800えん\nこうこうせい：1,400えん\nしょうちゅうがくせい：1,000えん\nようじ（3さいいじょう）：900えん\n\n【わりびきサービス】\n・レディースデー（まいしゅうすいようび）：じょせいのみ 1,200えん\n・メンズデー（まいしゅうもくようび）：だんせいのみ 1,200えん\n・レイトショー（20:00いこうのじょうえい）：ぜんいん 1,300えん\n・シニアわり（60さいいじょう）：いつでも 1,100えん\n\n※わりびきのへいようはできません。\n※レイトショーは18さいみまんのかたはごりよういただけません。",
        "question": "17歳の 高校生が レイトショーを 見る ことは できるか。",
        "question_number": "2/2",
        "answers": [
            "できない。レイトショーは18歳未満は利用できないから"
        ],
        "wrong_answers": [
            "できる。高校生も割引料金で見られるから",
            "できるが、通常料金1,400円を払わなければならない",
            "できるが、保護者と一緒でなければならない"
        ],
        "q_pronunciation": "じゅうななさいの こうこうせいが レイトショーを みる ことは できるか。",
        "answer_pronunciations": [
            "できない。レイトショーは 18さいみまんは りよう できない から"
        ],
        "wrong_answer_pronunciations": [
            "できる。こうこうせいも わりびきりょうきんで みられる から",
            "できるが、つうじょうりょうきん 1,400えんを はらわなければ ならない",
            "できるが、ほごしゃと いっしょで なければ ならない"
        ],
        "english": "... Q: Can a 17-year-old high school student watch a late show?",
        "explanation": {
            "en": "The passage presents specific details, and comparing them with the choices confirms that \"できない。レイトショーは18歳未満は利用できないから\" is the only accurate representation of the text. This is directly supported by the sentence \"※レイトショーは18歳未満の方はご利用いただけません\". To solve info-retrieval or detail-oriented questions, scanning for keywords from the question and mapping them to the options is key. As mentioned in the original explanation, No, a 17-year-old cannot watch a late show because the rules explicitly state that customers under the age of 18 are not permitted for late shows. The other choices, such as \"できる。高校生も割引料金で見られるから\" and \"できるが、通常料金1,400円を払わなければならない\", introduce incorrect facts or make assumptions unsupported by the passage.",
            "ja": "本文の「※レイトショーは18歳未満の方はご利用いただけません」という具体的な説明から、正しい内容は「できない。レイトショーは18歳未満は利用できないから」であることが分かります。このため、本文の記述と一致する「できない。レイトショーは18歳未満は利用できないから」が正解となります。他の選択肢である「できる。高校生も割引料金で見られるから」、「できるが、通常料金1,400円を払わなければならない」、「できるが、保護者と一緒でなければならない」は、本文の記述と食い違っているか、無関係な情報を述べているためすべて不正解です。"
        },
        "evidence_highlight": "※レイトショーは18歳未満の方はご利用いただけません。"
    },
    {
        "id": "n3_r7_07",
        "passage_id": "n3_r7_D",
        "passage_order": 1,
        "type": "reading",
        "format": "info",
        "passage": "💪 フィットネスクラブ「アクティブ」会員募集 💪\n\n【プラン】\n①フルタイム会員：月額 9,800円（営業時間中いつでも利用可）\n②デイタイム会員：月額 6,500円（平日 10:00〜16:00のみ利用可）\n③ウィークエンド会員：月額 5,800円（土日祝日のみ利用可）\n\n【営業時間】\n平日：7:00〜23:00\n土日祝：9:00〜21:00\n\n【入会金】通常 10,000円\n※今月中に入会の方は入会金無料！\n※②③のプランでプールを利用する場合、別途 月額1,000円\n※全プラン、初回体験レッスン無料（予約制）",
        "pronunciation": "💪 フィットネスクラブ「アクティブ」かいいんぼしゅう 💪\n\n【プラン】\n①フルタイムかいいん：げつがく 9,800えん（えいぎょうじかんちゅういつでもりようか）\n②デイタイムかいいん：げつがく 6,500えん（へいじつ 10:00〜16:00のみりようか）\n③ウィークエンドかいいん：げつがく 5,800えん（どにちしゅくじつのみりようか）\n\n【えいぎょうじかん】\nへいじつ：7:00〜23:00\nどにちしゅく：9:00〜21:00\n\n【にゅうかいきん】つうじょう 10,000えん\n※こんげつじゅうににゅうかいのかたはにゅうかいきんむりょう！\n※②③のプランでプールをりようするばあい、べつと げつがく1,000えん\n※ぜんプラン、しょかいたいけんレッスンむりょう（よやくせい）",
        "question": "平日の 昼間 だけ 利用 したい 佐藤さん（会社員）が、プールも 使いたい 場合、月額は いくらに なるか。",
        "question_number": "1/2",
        "answers": [
            "7,500円"
        ],
        "wrong_answers": [
            "6,500円",
            "9,800円",
            "10,800円"
        ],
        "q_pronunciation": "へいじつの ひるま だけ りよう したい さとうさん（かいしゃいん）が、プールも つかいたい ばあい、げつがくは いくらに なるか。",
        "answer_pronunciations": [
            "7,500えん"
        ],
        "wrong_answer_pronunciations": [
            "6,500えん",
            "9,800えん",
            "10,800えん"
        ],
        "english": "Fitness Club \"Active\" member recruitment... Q: If Sato wants to use only weekday daytime and also the pool, how much per month?",
        "explanation": {
            "en": "The passage presents specific details, and comparing them with the choices confirms that \"7,500円\" is the only accurate representation of the text. This is directly supported by the sentence \"※全プラン、初回体験レッスン無料（予約制）\". To solve info-retrieval or detail-oriented questions, scanning for keywords from the question and mapping them to the options is key. As mentioned in the original explanation, The cost is ¥7,500. This includes the Daytime membership (¥6,500) plus the mandatory ¥1,000 pool add-on fee for daytime members. The other choices, such as \"6,500円\" and \"9,800円\", introduce incorrect facts or make assumptions unsupported by the passage.",
            "ja": "本文の「※全プラン、初回体験レッスン無料（予約制）」という具体的な説明から、正しい内容は「7,500円」であることが分かります。このため、本文の記述と一致する「7,500円」が正解となります。他の選択肢である「6,500円」、「9,800円」、「10,800円」は、本文の記述と食い違っているか、無関係な情報を述べているためすべて不正解です。"
        },
        "evidence_highlight": [
            "②デイタイム会員：月額 6,500円",
            "※②③のプランでプールを利用する場合、別途 月額1,000円"
        ]
    },
    {
        "id": "n3_r7_08",
        "passage_id": "n3_r7_D",
        "passage_order": 2,
        "type": "reading",
        "format": "info",
        "passage": "💪 フィットネスクラブ「アクティブ」会員募集 💪\n\n【プラン】\n①フルタイム会員：月額 9,800円（営業時間中いつでも利用可）\n②デイタイム会員：月額 6,500円（平日 10:00〜16:00のみ利用可）\n③ウィークエンド会員：月額 5,800円（土日祝日のみ利用可）\n\n【営業時間】\n平日：7:00〜23:00\n土日祝：9:00〜21:00\n\n【入会金】通常 10,000円\n※今月中に入会の方は入会金無料！\n※②③のプランでプールを利用する場合、別途 月額1,000円\n※全プラン、初回体験レッスン無料（予約制）",
        "pronunciation": "💪 フィットネスクラブ「アクティブ」かいいんぼしゅう 💪\n\n【プラン】\n①フルタイムかいいん：げつがく 9,800えん（えいぎょうじかんちゅういつでもりようか）\n②デイタイムかいいん：げつがく 6,500えん（へいじつ 10:00〜16:00のみりようか）\n③ウィークエンドかいいん：げつがく 5,800えん（どにちしゅくじつのみりようか）\n\n【えいぎょうじかん】\nへいじつ：7:00〜23:00\nどにちしゅく：9:00〜21:00\n\n【にゅうかいきん】つうじょう 10,000えん\n※こんげつじゅうににゅうかいのかたはにゅうかいきんむりょう！\n※②③のプランでプールをりようするばあい、べつと げつがく1,000えん\n※ぜんプラン、しょかいたいけんレッスンむりょう（よやくせい）",
        "question": "今月中に フルタイム会員に 入会 する 場合、最初の 月に 払う 金額は いくらか。",
        "question_number": "2/2",
        "answers": [
            "9,800円"
        ],
        "wrong_answers": [
            "19,800円",
            "10,000円",
            "10,800円"
        ],
        "q_pronunciation": "こんげつじゅうに フルタイムかいいんに にゅうかい する ばあい、さいしょの つきに はらう きんがくは いくらか。",
        "answer_pronunciations": [
            "9,800えん"
        ],
        "wrong_answer_pronunciations": [
            "19,800えん",
            "10,000えん",
            "10,800えん"
        ],
        "english": "... Q: If you join as a full-time member this month, how much do you pay for the first month?",
        "explanation": {
            "en": "The passage presents specific details, and comparing them with the choices confirms that \"9,800円\" is the only accurate representation of the text. This is directly supported by the sentence \"①フルタイム会員：月額 9,800円（営業時間中いつでも利用可）\". To solve info-retrieval or detail-oriented questions, scanning for keywords from the question and mapping them to the options is key. As mentioned in the original explanation, Since the ¥10,000 enrollment fee is waived for joining this month, the total cost for the first month is simply the ¥9,800 full-time membership fee. The other choices, such as \"19,800円\" and \"10,000円\", introduce incorrect facts or make assumptions unsupported by the passage.",
            "ja": "本文の「①フルタイム会員：月額 9,800円（営業時間中いつでも利用可）」という具体的な説明から、正しい内容は「9,800円」であることが分かります。このため、本文の記述と一致する「9,800円」が正解となります。他の選択肢である「19,800円」、「10,000円」、「10,800円」は、本文の記述と食い違っているか、無関係な情報を述べているためすべて不正解です。"
        },
        "evidence_highlight": [
            "①フルタイム会員：月額 9,800円",
            "【入会金】通常 10,000円",
            "※今月中に入会の方は入会金無料！"
        ]
    },
    {
        "id": "n3_r7_09",
        "passage_id": "n3_r7_E",
        "passage_order": 1,
        "type": "reading",
        "format": "info",
        "passage": "🌸 第10回 さくら春祭り 🌸\n\n【日時】4月12日（土）・13日（日）10:00〜17:00\n※雨天の場合は4月19日（土）・20日（日）に延期\n\n【場所】さくら中央公園（さくら駅 南口から徒歩5分）\n\n【イベント内容】\n・屋台（焼きそば、たこ焼き、かき氷など）\n・ステージショー（12:00〜、14:00〜 の2回）\n・子ども向けワークショップ（折り紙、書道体験）10:00〜15:00\n・フリーマーケット　10:00〜16:00\n\n【注意事項】\n・駐車場はありません。公共交通機関をご利用ください。\n・ペットを連れてのご入場はご遠慮ください。\n・ワークショップは事前予約が必要です（定員各回20名）",
        "pronunciation": "🌸 だい10かい さくらはるまつり 🌸\n\n【にちじ】4がつ12にち（ど）・13にち（にち）10:00〜17:00\n※うてんのばあいは4がつ19にち（ど）・20にち（にち）にえんき\n\n【ばしょ】さくらちゅうおうこうえん（さくらえき みなみぐちからとほ5ふん）\n\n【イベントないよう】\n・やたい（やきそば、たこやき、かきこおりなど）\n・ステージショー（12:00〜、14:00〜 の2かい）\n・こどもむけワークショップ（おりがみ、しょどうたいけん）10:00〜15:00\n・フリーマーケット　10:00〜16:00\n\n【ちゅういじこう】\n・ちゅうしゃじょうはありません。こうきょうこうつうきかんをごりようください。\n・ペットをつれてのごにゅうじょうはごえんりょください。\n・ワークショップはじぜんよやくがひつようです（ていいんかくかい20めい）",
        "question": "鈴木さんは 子どもと 犬を 連れて 春祭りへ 行きたい。可能か。",
        "question_number": "1/2",
        "answers": [
            "犬を連れての入場はできないので、犬は連れて行けない"
        ],
        "wrong_answers": [
            "犬も子どもも一緒に入場できる",
            "犬は入場できるが、子どもは入場できない",
            "事前に予約すれば犬も入場できる"
        ],
        "q_pronunciation": "すずきさんは こどもと いぬを つれて はるまつりへ いきたい。かのうか。",
        "answer_pronunciations": [
            "いぬを つれての にゅうじょうは できない ので、いぬは つれて いけない"
        ],
        "wrong_answer_pronunciations": [
            "いぬも こどもも いっしょに にゅうじょう できる",
            "いぬは にゅうじょう できるが、こどもは にゅうじょう できない",
            "じぜんに よやく すれば いぬも にゅうじょう できる"
        ],
        "english": "Sakura Spring Festival... Q: Can Suzuki go to the spring festival with a child and a dog?",
        "explanation": {
            "en": "The passage presents specific details, and comparing them with the choices confirms that \"犬を連れての入場はできないので、犬は連れて行けない\" is the only accurate representation of the text. This is directly supported by the sentence \"・ペットを連れてのご入場はご遠慮ください\". To solve info-retrieval or detail-oriented questions, scanning for keywords from the question and mapping them to the options is key. As mentioned in the original explanation, No, because the rules explicitly state that customers must refrain from bringing pets into the festival area. The other choices, such as \"犬も子どもも一緒に入場できる\" and \"犬は入場できるが、子どもは入場できない\", introduce incorrect facts or make assumptions unsupported by the passage.",
            "ja": "本文の「・ペットを連れてのご入場はご遠慮ください」という具体的な説明から、正しい内容は「犬を連れての入場はできないので、犬は連れて行けない」であることが分かります。このため、本文の記述と一致する「犬を連れての入場はできないので、犬は連れて行けない」が正解となります。他の選択肢である「犬も子どもも一緒に入場できる」、「犬は入場できるが、子どもは入場できない」、「事前に予約すれば犬も入場できる」は、本文の記述と食い違っているか、無関係な情報を述べているためすべて不正解です。"
        },
        "evidence_highlight": "・ペットを連れてのご入場はご遠慮ください。"
    },
    {
        "id": "n3_r7_10",
        "passage_id": "n3_r7_E",
        "passage_order": 2,
        "type": "reading",
        "format": "info",
        "passage": "🌸 第10回 さくら春祭り 🌸\n\n【日時】4月12日（土）・13日（日）10:00〜17:00\n※雨天の場合は4月19日（土）・20日（日）に延期\n\n【場所】さくら中央公園（さくら駅 南口から徒歩5分）\n\n【イベント内容】\n・屋台（焼きそば、たこ焼き、かき氷など）\n・ステージショー（12:00〜、14:00〜 の2回）\n・子ども向けワークショップ（折り紙、書道体験）10:00〜15:00\n・フリーマーケット　10:00〜16:00\n\n【注意事項】\n・駐車場はありません。公共交通機関をご利用ください。\n・ペットを連れてのご入場はご遠慮ください。\n・ワークショップは事前予約が必要です（定員各回20名）",
        "pronunciation": "🌸 だい10かい さくらはるまつり 🌸\n\n【にちじ】4がつ12にち（ど）・13にち（にち）10:00〜17:00\n※うてんのばあいは4がつ19にち（ど）・20にち（にち）にえんき\n\n【ばしょ】さくらちゅうおうこうえん（さくらえき みなみぐちからとほ5ふん）\n\n【イベントないよう】\n・やたい（やきそば、たこやき、かきこおりなど）\n・ステージショー（12:00〜、14:00〜 の2かい）\n・こどもむけワークショップ（おりがみ、しょどうたいけん）10:00〜15:00\n・フリーマーケット　10:00〜16:00\n\n【ちゅういじこう】\n・ちゅうしゃじょうはありません。こうきょうこうつうきかんをごりようください。\n・ペットをつれてのごにゅうじょうはごえんりょください。\n・ワークショップはじぜんよやくがひつようです（ていいんかくかい20めい）",
        "question": "4月13日に フリーマーケットを 見て から ステージショーを 見たい。可能か。",
        "question_number": "2/2",
        "answers": [
            "可能。フリーマーケットは16:00まで、ステージショーは14:00からなので両方見られる"
        ],
        "wrong_answers": [
            "不可能。フリーマーケットとステージショーは同じ時間に行われるから",
            "不可能。フリーマーケットは土曜日だけなので13日は開催されない",
            "可能だが、フリーマーケットは事前予約が必要だ"
        ],
        "q_pronunciation": "しがつじゅうさんにちに フリーマーケットを みて から ステージショーを みたい。かのうか。",
        "answer_pronunciations": [
            "かのう。フリーマーケットは 16:00 まで、ステージショーは 14:00 から なので りょうほう みられる"
        ],
        "wrong_answer_pronunciations": [
            "ふかのう。フリーマーケットと ステージショーは おなじ じかんに おこなわれる から",
            "ふかのう。フリーマーケットは どようび だけ なので 13にちは かいさい されない",
            "かのう だが、フリーマーケットは じぜんよやくが ひつようだ"
        ],
        "english": "... Q: Can you visit the flea market and then watch the stage show on April 13?",
        "explanation": {
            "en": "The passage presents specific details, and comparing them with the choices confirms that \"可能。フリーマーケットは16:00まで、ステージショーは14:00からなので両方見られる\" is the only accurate representation of the text. This is directly supported by the sentence \"・ステージショー（12:00〜、14:00〜 の2回）\". To solve info-retrieval or detail-oriented questions, scanning for keywords from the question and mapping them to the options is key. As mentioned in the original explanation, Yes, because the flea market is open until 16:00, and there is a second stage show session that starts at 14:00. The other choices, such as \"不可能。フリーマーケットとステージショーは同じ時間に行われるから\" and \"不可能。フリーマーケットは土曜日だけなので13日は開催されない\", introduce incorrect facts or make assumptions unsupported by the passage.",
            "ja": "本文の「・ステージショー（12:00〜、14:00〜 の2回）」という具体的な説明から、正しい内容は「可能。フリーマーケットは16:00まで、ステージショーは14:00からなので両方見られる」であることが分かります。このため、本文の記述と一致する「可能。フリーマーケットは16:00まで、ステージショーは14:00からなので両方見られる」が正解となります。他の選択肢である「不可能。フリーマーケットとステージショーは同じ時間に行われるから」、「不可能。フリーマーケットは土曜日だけなので13日は開催されない」、「可能だが、フリーマーケットは事前予約が必要だ」は、本文の記述と食い違っているか、無関係な情報を述べているためすべて不正解です。"
        },
        "evidence_highlight": "・ステージショー（12:00〜、14:00〜 の2回）\\n・子ども向けワークショップ（折り紙、書道体験）10:00〜15:00\\n・フリーマーケット　10:00〜16:00"
    },
    {
        "id": "n3_r7_11",
        "passage_id": "n3_r7_F",
        "passage_order": 1,
        "type": "reading",
        "format": "info",
        "passage": "🏥 市民健康診断のお知らせ 🏥\n\n【対象】さくら市に住む20歳以上の方\n【期間】6月10日（火）～7月15日（火）\n【場所】さくら市保健センター（2階 検診室）\n【受付時間】午前の部（9:00〜11:30）／ 午後の部（13:30〜15:00）\n【費用】無料（40歳以上の方）、500円（20歳〜39歳の方）\n【検査内容】身長・体重・血圧・血液検査・尿検査\n※胃の検査は含まれません。希望の方は別途予約が必要です。\n※予約不要。直接会場にお越しください。",
        "pronunciation": "🏥 しみんけんこうしんだんのおしらせ 🏥\n\n【たいしょう】さくらしにすむ20さいいじょうのかた\n【きかん】6がつ10か（か）～7がつ15にち（か）\n【ばしょ】さくらしほけんセンター（2かい けんしんしつ）\n【うけつけじかん】ごぜんのぶ（9:00〜11:30）／ ごごのぶ（13:30〜15:00）\n【ひよう】むりょう（40さいいじょうのかた）、500えん（20さい〜39さいのかた）\n【けんさないよう】しんちょう・たいじゅう・けつあつ・けつえきけんさ・にょうけんさ\n※いのけんさはふくまれません。きぼうのかたはべつとよやくがひつようです。\n※よやくふよう。ちょくせつかいじょうにおこしください。",
        "question": "35歳の 田中さんが 健康診断を 受ける 場合、費用は いくらか。",
        "question_number": "1/2",
        "answers": [
            "500円"
        ],
        "wrong_answers": [
            "無料",
            "1,000円",
            "2,000円"
        ],
        "q_pronunciation": "35さいの たなかさんが けんこうしんだんを うける ばあい、ひようは いくらか。",
        "answer_pronunciations": [
            "500えん"
        ],
        "wrong_answer_pronunciations": [
            "むりょう",
            "1,000えん",
            "2,000えん"
        ],
        "english": "City Health Check-up Notice... Q: How much will 35-year-old Tanaka pay?",
        "explanation": {
            "en": "The passage presents specific details, and comparing them with the choices confirms that \"500円\" is the only accurate representation of the text. This is directly supported by the sentence \"【費用】無料（40歳以上の方）、500円（20歳〜39歳の方）\". To solve info-retrieval or detail-oriented questions, scanning for keywords from the question and mapping them to the options is key. As mentioned in the original explanation, Because Tanaka is 35 years old, she falls into the 20-39 age bracket, which requires a ¥500 fee. The other choices, such as \"無料\" and \"1,000円\", introduce incorrect facts or make assumptions unsupported by the passage.",
            "ja": "本文の「【費用】無料（40歳以上の方）、500円（20歳〜39歳の方）」という具体的な説明から、正しい内容は「500円」であることが分かります。このため、本文の記述と一致する「500円」が正解となります。他の選択肢である「無料」、「1,000円」、「2,000円」は、本文の記述と食い違っているか、無関係な情報を述べているためすべて不正解です。"
        },
        "evidence_highlight": "【費用】無料（40歳以上の方）、500円（20歳〜39歳の方）"
    },
    {
        "id": "n3_r7_12",
        "passage_id": "n3_r7_F",
        "passage_order": 2,
        "type": "reading",
        "format": "info",
        "passage": "🏥 市民健康診断のお知らせ 🏥\n\n【対象】さくら市に住む20歳以上の方\n【期間】6月10日（火）～7月15日（火）\n【場所】さくら市保健センター（2階 検診室）\n【受付時間】午前の部（9:00〜11:30）／ 午後の部（13:30〜15:00）\n【費用】無料（40歳以上の方）、500円（20歳〜39歳の方）\n【検査内容】身長・体重・血圧・血液検査・尿検査\n※胃の検査は含まれません。希望の方は別途予約が必要です。\n※予約不要。直接会場にお越しください。",
        "pronunciation": "🏥 しみんけんこうしんだんのおしらせ 🏥\n\n【たいしょう】さくらしにすむ20さいいじょうのかた\n【きかん】6がつ10か（か）～7がつ15にち（か）\n【ばしょ】さくらしほけんセンター（2かい けんしんしつ）\n【うけつけじかん】ごぜんのぶ（9:00〜11:30）／ ごごのぶ（13:30〜15:00）\n【ひよう】むりょう（40さいいじょうのかた）、500えん（20さい〜39さいのかた）\n【けんさないよう】しんちょう・たいじゅう・けつあつ・けつえきけんさ・にょうけんさ\n※いのけんさはふくまれません。きぼうのかたはべつとよやくがひつようです。\n※よやくふよう。ちょくせつかいじょうにおこしください。",
        "question": "胃の 検査も 受けたい 場合、どう すれば いいか。",
        "question_number": "2/2",
        "answers": [
            "別途予約が必要"
        ],
        "wrong_answers": [
            "当日直接申し込めば受けられる",
            "胃の検査はどこでも受けられない",
            "健康診断に含まれているので何もしなくていい"
        ],
        "q_pronunciation": "いの けんさも うけたい ばあい、どう すれば いいか。",
        "answer_pronunciations": [
            "べっと よやくが ひつよう"
        ],
        "wrong_answer_pronunciations": [
            "とうじつ ちょくせつ もうしこめば うけられる",
            "いの けんさは どこでも うけられない",
            "けんこうしんだんに ふくまれている ので なにも しなくて いい"
        ],
        "english": "... Q: What should you do if you also want a stomach examination?",
        "explanation": {
            "en": "The passage presents specific details, and comparing them with the choices confirms that \"別途予約が必要\" is the only accurate representation of the text. This is directly supported by the sentence \"希望の方は別途予約が必要です\". To solve info-retrieval or detail-oriented questions, scanning for keywords from the question and mapping them to the options is key. As mentioned in the original explanation, The notice clarifies that stomach examinations are not included in the standard check-up, so you must make a separate reservation if you want one. The other choices, such as \"当日直接申し込めば受けられる\" and \"胃の検査はどこでも受けられない\", introduce incorrect facts or make assumptions unsupported by the passage.",
            "ja": "本文の「希望の方は別途予約が必要です」という具体的な説明から、正しい内容は「別途予約が必要」であることが分かります。このため、本文の記述と一致する「別途予約が必要」が正解となります。他の選択肢である「当日直接申し込めば受けられる」、「胃の検査はどこでも受けられない」、「健康診断に含まれているので何もしなくていい」は、本文の記述と食い違っているか、無関係な情報を述べているためすべて不正解です。"
        },
        "evidence_highlight": "※胃の検査は含まれません。希望の方は別途予約が必要です。"
    },
    {
        "id": "n3_r7_13",
        "passage_id": "n3_r7_G",
        "passage_order": 1,
        "type": "reading",
        "format": "info",
        "passage": "🚌 くだもの日帰りバスツアー 🚌\n\n『日光の紅葉と温泉を楽しむ旅』\n\n【日程】10月20日（土）\n【集合】さくら駅北口 7:30（出発 8:00）\n【行程】さくら駅 → 日光東照宮 → 明智平 → 中禅寺温泉（入浴・昼食）→ さくら駅（18:30頃着）\n【料金】大人 6,800円／子ども（12歳以下）4,500円\n  ※昼食代・温泉代含む\n【定員】40名（最少催行人数 20名）\n【申込期限】10月10日（水）まで\n※キャンセルは3日前まで無料。それ以降は50%のキャンセル料がかかります。",
        "pronunciation": "🚌 くだものひがえりバスツアー 🚌\n\n『にっこうのこうようとおんせんをたのしむたび』\n\n【にってい】10がつ20か（ど）\n【しゅうごう】さくらえききたぐち 7:30（しゅっぱつ 8:00）\n【こうてい】さくらえき → にっこうとうしょうぐう → あけちだいら → なかぜんじおんせん（にゅうよく・ちゅうしょく）→ さくらえき（18:30ごろちゃく）\n【りょうきん】おとな 6,800えん／こども（12さいいか）4,500えん\n  ※ちゅうしょくだい・おんせんだいふくむ\n【ていいん】40めい（さいしょうさいこうにんずう 20めい）\n【もうしこみきげん】10がつ10か（すい）まで\n※キャンセルは3にちまえまでむりょう。それいこうは50%のキャンセルりょうがかかります。",
        "question": "大人 2人と 子ども 1人で 参加 する 場合、合計 いくら かかるか。",
        "question_number": "1/2",
        "answers": [
            "18,100円"
        ],
        "wrong_answers": [
            "20,400円",
            "13,600円",
            "15,800円"
        ],
        "q_pronunciation": "おとな 2にんと こども 1にんで さんか する ばあい、ごうけい いくら かかるか。",
        "answer_pronunciations": [
            "18,100えん"
        ],
        "wrong_answer_pronunciations": [
            "20,400えん",
            "13,600えん",
            "15,800えん"
        ],
        "english": "Fruit Picking Day Trip Bus Tour... Q: How much for 2 adults and 1 child?",
        "explanation": {
            "en": "The passage presents specific details, and comparing them with the choices confirms that \"18,100円\" is the only accurate representation of the text. This is directly supported by the sentence \"それ以降は50%のキャンセル料がかかります\". To solve info-retrieval or detail-oriented questions, scanning for keywords from the question and mapping them to the options is key. As mentioned in the original explanation, The total is calculated by adding the adult fee of ¥6,800 twice (¥13,600) and the child fee of ¥4,500 once, bringing the sum to ¥18,100. The other choices, such as \"20,400円\" and \"13,600円\", introduce incorrect facts or make assumptions unsupported by the passage.",
            "ja": "本文の「それ以降は50%のキャンセル料がかかります」という具体的な説明から、正しい内容は「18,100円」であることが分かります。このため、本文の記述と一致する「18,100円」が正解となります。他の選択肢である「20,400円」、「13,600円」、「15,800円」は、本文の記述と食い違っているか、無関係な情報を述べているためすべて不正解です。"
        },
        "evidence_highlight": "【料金】大人 6,800円／子ども（12歳以下）4,500円"
    },
    {
        "id": "n3_r7_14",
        "passage_id": "n3_r7_G",
        "passage_order": 2,
        "type": "reading",
        "format": "info",
        "passage": "🚌 くだもの日帰りバスツアー 🚌\n\n『日光の紅葉と温泉を楽しむ旅』\n\n【日程】10月20日（土）\n【集合】さくら駅北口 7:30（出発 8:00）\n【行程】さくら駅 → 日光東照宮 → 明智平 → 中禅寺温泉（入浴・昼食）→ さくら駅（18:30頃着）\n【料金】大人 6,800円／子ども（12歳以下）4,500円\n  ※昼食代・温泉代含む\n【定員】40名（最少催行人数 20名）\n【申込期限】10月10日（水）まで\n※キャンセルは3日前まで無料。それ以降は50%のキャンセル料がかかります。",
        "pronunciation": "🚌 くだものひがえりバスツアー 🚌\n\n『にっこうのこうようとおんせんをたのしむたび』\n\n【にってい】10がつ20か（ど）\n【しゅうごう】さくらえききたぐち 7:30（しゅっぱつ 8:00）\n【こうてい】さくらえき → にっこうとうしょうぐう → あけちだいら → なかぜんじおんせん（にゅうよく・ちゅうしょく）→ さくらえき（18:30ごろちゃく）\n【りょうきん】おとな 6,800えん／こども（12さいいか）4,500えん\n  ※ちゅうしょくだい・おんせんだいふくむ\n【ていいん】40めい（さいしょうさいこうにんずう 20めい）\n【もうしこみきげん】10がつ10か（すい）まで\n※キャンセルは3かまえまでむりょう。それいこうは50%のキャンセルりょうがかかります。",
        "question": "10月18日に キャンセル した 場合、キャンセル料は かかるか。",
        "question_number": "2/2",
        "answers": [
            "かかる。ツアー3日前（10/17）を過ぎているので、50%のキャンセル料が必要"
        ],
        "wrong_answers": [
            "かからない。キャンセルはいつでも無料だから",
            "かからない。申込期限前だから",
            "かかる。全額（100%）のキャンセル料が必要"
        ],
        "q_pronunciation": "じゅうがつ じゅうはちにちに キャンセル した ばあい、キャンセルりょうは かかるか。",
        "answer_pronunciations": [
            "かかる。ツアー 3かまえ（10/17）を すぎている ので、50%の キャンセルりょうが ひつよう"
        ],
        "wrong_answer_pronunciations": [
            "かからない。キャンセルは いつでも むりょう だから",
            "かからない。もうしこみきげんまえ だから",
            "かかる。ぜんがく（100%）の キャンセルりょうが ひつよう"
        ],
        "english": "... Q: Will there be a cancellation fee if you cancel on October 18?",
        "explanation": {
            "en": "The passage presents specific details, and comparing them with the choices confirms that \"かかる。ツアー3日前（10/17）を過ぎているので、50%のキャンセル料が必要\" is the only accurate representation of the text. This is directly supported by the sentence \"それ以降は50%のキャンセル料がかかります\". To solve info-retrieval or detail-oriented questions, scanning for keywords from the question and mapping them to the options is key. As mentioned in the original explanation, Yes, because free cancellations are only allowed up to 3 days before the tour (October 17th). Therefore, cancelling on October 18th incurs a 50% fee. The other choices, such as \"かからない。キャンセルはいつでも無料だから\" and \"かからない。申込期限前だから\", introduce incorrect facts or make assumptions unsupported by the passage.",
            "ja": "本文の「それ以降は50%のキャンセル料がかかります」という具体的な説明から、正しい内容は「かかる。ツアー3日前（10/17）を過ぎているので、50%のキャンセル料が必要」であることが分かります。このため、本文の記述と一致する「かかる。ツアー3日前（10/17）を過ぎているので、50%のキャンセル料が必要」が正解となります。他の選択肢である「かからない。キャンセルはいつでも無料だから」、「かからない。申込期限前だから」、「かかる。全額（100%）のキャンセル料が必要」は、本文の記述と食い違っているか、無関係な情報を述べているためすべて不正解です。"
        },
        "evidence_highlight": "※キャンセルは3日前まで無料。それ以降は50%のキャンセル料がかかります。"
    },
    {
        "id": "n3_r7_15",
        "passage_id": "n3_r7_H",
        "passage_order": 1,
        "type": "reading",
        "format": "info",
        "passage": "🏠 入居者募集 サンライトハイツ 201号室 🏠\n\n【間取り】2DK（洋室6帖・和室4.5帖・ダイニングキッチン）\n【家賃】68,000円／月\n【管理費】5,000円／月\n【敷金】2か月分／【礼金】1か月分\n【最寄駅】みどり駅 徒歩8分\n【設備】エアコン・バス・トイレ別・オートロック・宅配ボックス\n【条件】ペット不可・2人入居可・楽器演奏不可\n【入居可能日】5月1日から\n※保証人が必要です。保証会社の利用も可（別途費用）",
        "pronunciation": "🏠 にゅうきょしゃぼしゅう サンライトハイツ 201ごうしつ 🏠\n\n【まどり】2DK（ようしつ6じょう・わしつ4.5じょう・ダイニングキッチン）\n【やちん】68,000えん／つき\n【かんりひ】5,000えん／つき\n【しききん】2かげつぶん／【れいきん】1かげつぶん\n【もよりえき】みどりえき とほ8ふん\n【せつび】エアコン・バス・トイレべつ・オートロック・たくはいボックス\n【じょうけん】ペットふか・2にんにゅうきょか・がっきえんそうふか\n【にゅうきょかのうひ】5がつ1にちから\n※ほしょうにんがひつようです。ほしょうがいしゃのりようもか（べっとひよう）",
        "question": "この アパートに 入居 する のに、最初に 必要な 金額は 合計 いくらか。",
        "question_number": "1/2",
        "answers": [
            "277,000円"
        ],
        "wrong_answers": [
            "204,000円",
            "136,000円",
            "209,000円"
        ],
        "q_pronunciation": "この アパートに にゅうきょ する のに、さいしょに ひつような きんがくは ごうけい いくらか。",
        "answer_pronunciations": [
            "277,000えん"
        ],
        "wrong_answer_pronunciations": [
            "204,000えん",
            "136,000えん",
            "209,000えん"
        ],
        "english": "Apartment for Rent: Sunlight Heights Room 201... Q: What is the total initial cost to move in?",
        "explanation": {
            "en": "The passage presents specific details, and comparing them with the choices confirms that \"277,000円\" is the only accurate representation of the text. This is directly supported by the sentence \"保証会社の利用も可（別途費用）\". To solve info-retrieval or detail-oriented questions, scanning for keywords from the question and mapping them to the options is key. As mentioned in the original explanation, The total is ¥277,000. This consists of the first months rent (¥68,000) and management fee (¥5,000), plus a security deposit of 2 months rent (¥136,000) and key money of 1 months rent (¥68,000). The other choices, such as \"204,000円\" and \"136,000円\", introduce incorrect facts or make assumptions unsupported by the passage.",
            "ja": "本文の「保証会社の利用も可（別途費用）」という具体的な説明から、正しい内容は「277,000円」であることが分かります。このため、本文の記述と一致する「277,000円」が正解となります。他の選択肢である「204,000円」、「136,000円」、「209,000円」は、本文の記述と食い違っているか、無関係な情報を述べているためすべて不正解です。"
        },
        "evidence_highlight": "【家賃】68,000円／月\\n【管理費】5,000円／月\\n【敷金】2か月分／【礼金】1か月分"
    },
    {
        "id": "n3_r7_16",
        "passage_id": "n3_r7_H",
        "passage_order": 2,
        "type": "reading",
        "format": "info",
        "passage": "🏠 入居者募集 サンライトハイツ 201号室 🏠\n\n【間取り】2DK（洋室6帖・和室4.5帖・ダイニングキッチン）\n【家賃】68,000円／月\n【管理費】5,000円／月\n【敷金】2か月分／【礼金】1か月分\n【最寄駅】みどり駅 徒歩8分\n【設備】エアコン・バス・トイレ別・オートロック・宅配ボックス\n【条件】ペット不可・2人入居可・楽器演奏不可\n【入居可能日】5月1日から\n※保証人が必要です。保証会社の利用も可（別途費用）",
        "pronunciation": "🏠 にゅうきょしゃぼしゅう サンライトハイツ 201ごうしつ 🏠\n\n【まどり】2DK（ようしつ6じょう・わしつ4.5じょう・ダイニングキッチン）\n【やちん】68,000えん／つき\n【かんりひ】5,000えん／つき\n【しききん】2かげつぶん／【れいきん】1かげつぶん\n【もよりえき】みどりえき とほ8ふん\n【せつび】エアコン・バス・トイレべつ・オートロック・たくはいボックス\n【じょうけん】ペットふか・2にんにゅうきょか・がっきえんそうふか\n【にゅうきょかのうひ】5がつ1にちから\n※ほしょうにんがひつようです。ほしょうがいしゃのりようもか（べっとひよう）",
        "question": "猫を 飼っている 人は この アパートに 住めるか。",
        "question_number": "2/2",
        "answers": [
            "住めない。ペット不可だから"
        ],
        "wrong_answers": [
            "住める。ペットは自由だから",
            "住めるが、別料金がかかる",
            "管理会社に相談すれば住める"
        ],
        "q_pronunciation": "ねこを かっている ひとは この アパートに すめるか。",
        "answer_pronunciations": [
            "すめない。ペットふか だから"
        ],
        "wrong_answer_pronunciations": [
            "すめる。ペットは じゆう だから",
            "すめるが、べつりょうきんが かかる",
            "かんりがいしゃに そうだん すれば すめる"
        ],
        "english": "... Q: Can someone with a cat live in this apartment?",
        "explanation": {
            "en": "The passage presents specific details, and comparing them with the choices confirms that \"住めない。ペット不可だから\" is the only accurate representation of the text. This is directly supported by the sentence \"保証会社の利用も可（別途費用）\". To solve info-retrieval or detail-oriented questions, scanning for keywords from the question and mapping them to the options is key. The other choices, such as \"住める。ペットは自由だから\" and \"住めるが、別料金がかかる\", introduce incorrect facts or make assumptions unsupported by the passage.",
            "ja": "本文の「保証会社の利用も可（別途費用）」という具体的な説明から、正しい内容は「住めない。ペット不可だから」であることが分かります。このため、本文の記述と一致する「住めない。ペット不可だから」が正解となります。他の選択肢である「住める。ペットは自由だから」、「住めるが、別料金がかかる」、「管理会社に相談すれば住める」は、本文の記述と食い違っているか、無関係な情報を述べているためすべて不正解です。"
        },
        "evidence_highlight": "【条件】ペット不可・2人入居可・楽器演奏不可"
    },
    {
        "id": "n3_r7_17",
        "passage_id": "n3_r7_I",
        "passage_order": 1,
        "type": "reading",
        "format": "info",
        "passage": "🌍 さくら国際語学学校 レベル別コース案内 🌍\n\n【英会話コース】\n・グループレッスン（最大4名）：月額12,000円（週1回、50分）\n・マンツーマンレッスン：月額25,000円（週1回、50分）\n\n【中国語コース】\n・グループレッスン（最大6名）：月額10,000円（週1回、50分）\n\n【共通】\n・入学金：10,000円（全コース共通）\n・教材費：別途（レベルにより2,000円〜5,000円）\n・無料体験レッスン：各コース1回（要予約）\n※マンツーマンコースに限り、レッスン日時の変更可（前日までに連絡）",
        "pronunciation": "🌍 さくらこくさいごがくがっこう レベルべつコースあんない 🌍\n\n【えいかいわコース】\n・グループレッスン（さいだい4めい）：げつがく12,000えん（しゅう1かい、50ふん）\n・マンツーマンレッスン：げつがく25,000えん（しゅう1かい、50ふん）\n\n【ちゅうごくごコース】\n・グループレッスン（さいだい6めい）：げつがく10,000えん（しゅう1かい、50ふん）\n\n【きょうつう】\n・にゅうがくきん：10,000えん（ぜんコースきょうつう）\n・きょうざいひ：べつと（レベルにより2,000えん〜5,000えん）\n・むりょうたいけんレッスン：かくコース1かい（ようよやく）\n※マンツーマンコースにかぎり、レッスンにちじのへんこうか（ぜんじつまでにれんらく）",
        "question": "英語を 個人で 習いたいが、仕事の 都合で 毎週 同じ 時間に 通えない。どの コースが 適しているか。",
        "question_number": "1/2",
        "answers": [
            "マンツーマンレッスン。レッスン日時の変更ができるから"
        ],
        "wrong_answers": [
            "グループレッスン。日程を自由に変えられるから",
            "中国語コース。少人数で柔軟だから",
            "どのコースでも日時変更できる"
        ],
        "q_pronunciation": "えいごを こじんで ならいたいが、しごとの つごうで まいしゅう おなじ じかんに かよえない。どの コースが てきしているか。",
        "answer_pronunciations": [
            "マンツーマンレッスン。レッスンにちじの へんこうが できる から"
        ],
        "wrong_answer_pronunciations": [
            "グループレッスン。にっていを じゆうに かえられる から",
            "ちゅうごくごコース。しょうにんずうで じゅうなんだ から",
            "どの コースでも にちじへんこう できる"
        ],
        "english": "Sakura International Language School Course Guide... Q: Which course suits someone who cant attend at the same time every week?",
        "explanation": {
            "en": "The passage presents specific details, and comparing them with the choices confirms that \"マンツーマンレッスン。レッスン日時の変更ができるから\" is the only accurate representation of the text. This is directly supported by the sentence \"※マンツーマンコースに限り、レッスン日時の変更可（前日までに連絡）\". To solve info-retrieval or detail-oriented questions, scanning for keywords from the question and mapping them to the options is key. As mentioned in the original explanation, The one-on-one lesson is the best choice, as the guide notes that only one-on-one courses allow students to change their lesson date and time. The other choices, such as \"グループレッスン。日程を自由に変えられるから\" and \"中国語コース。少人数で柔軟だから\", introduce incorrect facts or make assumptions unsupported by the passage.",
            "ja": "本文の「※マンツーマンコースに限り、レッスン日時の変更可（前日までに連絡）」という具体的な説明から、正しい内容は「マンツーマンレッスン。レッスン日時の変更ができるから」であることが分かります。このため、本文の記述と一致する「マンツーマンレッスン。レッスン日時の変更ができるから」が正解となります。他の選択肢である「グループレッスン。日程を自由に変えられるから」、「中国語コース。少人数で柔軟だから」、「どのコースでも日時変更できる」は、本文の記述と食い違っているか、無関係な情報を述べているためすべて不正解です。"
        },
        "evidence_highlight": "※マンツーマンコースに限り、レッスン日時の変更可（前日までに連絡）"
    },
    {
        "id": "n3_r7_18",
        "passage_id": "n3_r7_I",
        "passage_order": 2,
        "type": "reading",
        "format": "info",
        "passage": "🌍 さくら国際語学学校 レベル別コース案内 🌍\n\n【英会話コース】\n・グループレッスン（最大4名）：月額12,000円（週1回、50分）\n・マンツーマンレッスン：月額25,000円（週1回、50分）\n\n【中国語コース】\n・グループレッスン（最大6名）：月額10,000円（週1回、50分）\n\n【共通】\n・入学金：10,000円（全コース共通）\n・教材費：別途（レベルにより2,000円〜5,000円）\n・無料体験レッスン：各コース1回（要予約）\n※マンツーマンコースに限り、レッスン日時の変更可（前日までに連絡）",
        "pronunciation": "🌍 さくらこくさいごがくがっこう レベルべつコースあんない 🌍\n\n【えいかいわコース】\n・グループレッスン（さいだい4めい）：げつがく12,000えん（しゅう1かい、50ふん）\n・マンツーマンレッスン：げつがく25,000えん（しゅう1かい、50ふん）\n\n【ちゅうごくごコース】\n・グループレッスン（さいだい6めい）：げつがく10,000えん（しゅう1かい、50ふん）\n\n【きょうつう】\n・にゅうがくきん：10,000えん（ぜんコースきょうつう）\n・きょうざいひ：べつと（レベルにより2,000えん〜5,000えん）\n・むりょうたいけんレッスン：かくコース1かい（ようよやく）\n※マンツーマンコースにかぎり、レッスンにちじのへんこうか（ぜんじつまでにれんらく）",
        "question": "英会話グループレッスンに 入学 する とき、最初の 月に 最低 でも いくら かかるか。",
        "question_number": "2/2",
        "answers": [
            "24,000円"
        ],
        "wrong_answers": [
            "12,000円",
            "22,000円",
            "27,000円"
        ],
        "q_pronunciation": "えいかいわグループレッスンに にゅうがく する とき、さいしょの つきに さいてい でも いくら かかるか。",
        "answer_pronunciations": [
            "24,000えん"
        ],
        "wrong_answer_pronunciations": [
            "12,000えん",
            "22,000えん",
            "27,000えん"
        ],
        "english": "... Q: What is the minimum cost for the first month of English group lessons?",
        "explanation": {
            "en": "The passage presents specific details, and comparing them with the choices confirms that \"24,000円\" is the only accurate representation of the text. This is directly supported by the sentence \"※マンツーマンコースに限り、レッスン日時の変更可（前日までに連絡）\". To solve info-retrieval or detail-oriented questions, scanning for keywords from the question and mapping them to the options is key. As mentioned in the original explanation, The minimum cost is ¥24,000. This includes the one-off enrollment fee (¥10,000), the first months fee for group lessons (¥12,000), and the minimum possible textbook fee (¥2,000). The other choices, such as \"12,000円\" and \"22,000円\", introduce incorrect facts or make assumptions unsupported by the passage.",
            "ja": "本文の「※マンツーマンコースに限り、レッスン日時の変更可（前日までに連絡）」という具体的な説明から、正しい内容は「24,000円」であることが分かります。このため、本文の記述と一致する「24,000円」が正解となります。他の選択肢である「12,000円」、「22,000円」、「27,000円」は、本文の記述と食い違っているか、無関係な情報を述べているためすべて不正解です。"
        },
        "evidence_highlight": [
            "・グループレッスン（最大4名）：月額12,000円（週1回、50分）",
            "・入学金：10,000円（全コース共通）",
            "・教材費：別途（レベルにより2,000円〜5,000円）"
        ]
    },
    {
        "id": "n3_r7_19",
        "passage_id": "n3_r7_J",
        "passage_order": 1,
        "type": "reading",
        "format": "info",
        "passage": "♻️ さくら市 ゴミ収集カレンダー ♻️\n\n【燃えるゴミ】毎週月曜日・木曜日（8:30までに出してください）\n【燃えないゴミ】毎週火曜日\n【プラスチック】第一・第三水曜日\n【缶・ビン】第二・第四水曜日\n【紙・段ボール】毎週金曜日\n【粗大ゴミ】事前申込制（電話で予約）\n  ※料金：一点につき500円のシールを貼ってください\n【注意】\n・収集日が祝日の場合も通常通り収集します\n・年末年始（12/31〜1/3）は収集お休みです",
        "pronunciation": "♻️ さくらし ゴミしゅうしゅうカレンダー ♻️\n\n【もえるゴミ】まいしゅうげつようび・もくようび（8:30までにだしてください）\n【もえないゴミ】まいしゅうかようび\n【プラスチック】だいいち・だいさんすいようび\n【かん・ビン】だいに・だいよんすいようび\n【かみ・だんボール】まいしゅうきんようび\n【そだいゴミ】じぜんもうしこみせい（でんわでよやく）\n  ※りょうきん：いってんにつき500えんのシールをはってください\n【ちゅうい】\n・しゅうしゅうひがしゅくじつのばあもつうじょうどおりしゅうしゅうします\n・ねんまつねんし（12/31〜1/3）はしゅうしゅうおやすみです",
        "question": "ペットボトルを 捨てたい 場合、いつ 出せば いいか。",
        "question_number": "1/2",
        "answers": [
            "第1・第3水曜日（プラスチックの日）"
        ],
        "wrong_answers": [
            "毎週火曜日（燃えないゴミの日）",
            "毎週金曜日（紙・段ボールの日）",
            "第2・第4水曜日（缶・ビンの日）"
        ],
        "q_pronunciation": "ペットボトルを すてたい ばあい、いつ だせば いいか。",
        "answer_pronunciations": [
            "だい1・だい3 すいようび（プラスチックの ひ）"
        ],
        "wrong_answer_pronunciations": [
            "まいしゅう かようび（もえない ゴミの ひ）",
            "まいしゅう きんようび（かみ・だんボールの ひ）",
            "だい2・だい4 すいようび（かん・ビンの ひ）"
        ],
        "english": "Sakura City Garbage Collection Calendar... Q: When should you put out PET bottles?",
        "explanation": {
            "en": "The passage presents specific details, and comparing them with the choices confirms that \"第1・第3水曜日（プラスチックの日）\" is the only accurate representation of the text. This is directly supported by the sentence \"・年末年始（12/31〜1/3）は収集お休みです\". To solve info-retrieval or detail-oriented questions, scanning for keywords from the question and mapping them to the options is key. As mentioned in the original explanation, PET bottles are discarded on Plastic days, which are the 1st and 3rd Wednesdays of every month. The other choices, such as \"毎週火曜日（燃えないゴミの日）\" and \"毎週金曜日（紙・段ボールの日）\", introduce incorrect facts or make assumptions unsupported by the passage.",
            "ja": "本文の「・年末年始（12/31〜1/3）は収集お休みです」という具体的な説明から、正しい内容は「第1・第3水曜日（プラスチックの日）」であることが分かります。このため、本文の記述と一致する「第1・第3水曜日（プラスチックの日）」が正解となります。他の選択肢である「毎週火曜日（燃えないゴミの日）」、「毎週金曜日（紙・段ボールの日）」、「第2・第4水曜日（缶・ビンの日）」は、本文の記述と食い違っているか、無関係な情報を述べているためすべて不正解です。"
        },
        "evidence_highlight": "【プラスチック】第一・第三水曜日"
    },
    {
        "id": "n3_r7_20",
        "passage_id": "n3_r7_J",
        "passage_order": 2,
        "type": "reading",
        "format": "info",
        "passage": "♻️ さくら市 ゴミ収集カレンダー ♻️\n\n【燃えるゴミ】毎週月曜日・木曜日（8:30までに出してください）\n【燃えないゴミ】毎週火曜日\n【プラスチック】第一・第三水曜日\n【缶・ビン】第二・第四水曜日\n【紙・段ボール】毎週金曜日\n【粗大ゴミ】事前申込制（電話で予約）\n  ※料金：一点につき500円のシールを貼ってください\n【注意】\n・収集日が祝日の場合も通常通り収集します\n・年末年始（12/31〜1/3）は収集お休みです",
        "pronunciation": "♻️ さくらし ゴミしゅうしゅうカレンダー ♻️\n\n【もえるゴミ】まいしゅうげつようび・もくようび（8:30までにだしてください）\n【もえないゴミ】まいしゅうかようび\n【プラスチック】だいいち・だいさんすいようび\n【かん・ビン】だいに・だいよんすいようび\n【かみ・だんボール】まいしゅうきんようび\n【そだいゴミ】じぜんもうしこみせい（でんわでよやく）\n  ※りょうきん：いってんにつき500えんのシールをはってください\n【ちゅうい】\n・しゅうしゅうひがしゅくじつのばあもつうじょうどおりしゅうしゅうします\n・ねんまつねんし（12/31〜1/3）はしゅうしゅうおやすみです",
        "question": "古い ソファーを 捨てたい 場合、どう すれば いいか。",
        "question_number": "2/2",
        "answers": [
            "電話で予約し、500円のシールを貼って出す"
        ],
        "wrong_answers": [
            "毎週火曜日に燃えないゴミとして出す",
            "毎週月曜日に燃えるゴミとして出す",
            "無料でいつでも出すことができる"
        ],
        "q_pronunciation": "ふるい ソファーを すてたい ばあい、どう すれば いいか。",
        "answer_pronunciations": [
            "でんわで よやく し、500えんの シールを はって だす"
        ],
        "wrong_answer_pronunciations": [
            "まいしゅう かようびに もえない ゴミ と して だす",
            "まいしゅう げつようびに もえる ゴミ と して だす",
            "むりょうで いつでも だす ことが できる"
        ],
        "english": "... Q: How should you dispose of an old sofa?",
        "explanation": {
            "en": "The passage presents specific details, and comparing them with the choices confirms that \"電話で予約し、500円のシールを貼って出す\" is the only accurate representation of the text. This is directly supported by the sentence \"※料金：一点につき500円のシールを貼ってください\". To solve info-retrieval or detail-oriented questions, scanning for keywords from the question and mapping them to the options is key. The other choices, such as \"毎週火曜日に燃えないゴミとして出す\" and \"毎週月曜日に燃えるゴミとして出す\", introduce incorrect facts or make assumptions unsupported by the passage.",
            "ja": "本文の「※料金：一点につき500円のシールを貼ってください」という具体的な説明から、正しい内容は「電話で予約し、500円のシールを貼って出す」であることが分かります。このため、本文の記述と一致する「電話で予約し、500円のシールを貼って出す」が正解となります。他の選択肢である「毎週火曜日に燃えないゴミとして出す」、「毎週月曜日に燃えるゴミとして出す」、「無料でいつでも出すことができる」は、本文の記述と食い違っているか、無関係な情報を述べているためすべて不正解です。"
        },
        "evidence_highlight": "【粗大ゴミ】事前申込制（電話で予約）\\n  ※料金：一点につき500円のシールを貼ってください"
    }
];
