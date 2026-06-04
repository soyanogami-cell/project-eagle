import fs from 'fs';

const targetFilePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_pre1/vocab_units.js';

// === Phase 7 Vocab Questions (前半25選 - 超難関・死角ワード) ===
const newVocabQuestions = [
    {
        "id": "eiken_pre1_vocab_aesthetic_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "aesthetic",
        "options": ["美的な、美学の", "実用的な、機械的な", "一時的な、はかない", "論理的な、合理的な"],
        "correct": "美的な、美学の",
        "hint": "💡 品詞: adjective (形容詞) / 美術や美の価値に関連する表現",
        "explanation": "【品詞】adjective (形容詞)\n【意味】美的な、美学の、審美的な\n【例文】The museum was designed to have a strong aesthetic appeal.\n【訳】その美術館は、強い美的魅力を放つように設計されていた。\n\n💡【プロのアドバイス】\n視覚的な美しさやデザイン性を表現する超重要形容詞です。名詞形 'aesthetics' は「美学」を意味します。"
    },
    {
        "id": "eiken_pre1_vocab_benevolent_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "benevolent",
        "options": ["好意的な、慈悲深い、情け深い", "敵対的な、悪意のある", "傲慢な、横柄な", "無関心な、冷淡な"],
        "correct": "好意的な、慈悲深い、情け深い",
        "hint": "💡 品詞: adjective (形容詞) / 他者への善意や親切を表す語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】好意的な、慈悲深い、情け深い\n【例文】A benevolent donor provided funding for the new library.\n【訳】慈悲深い寄付者が、新しい図書館のための資金を提供してくれた。\n\n💡【プロのアドバイス】\n対義語は 'malevolent'（悪意のある）です。他人の利益を願い、親切に援助を行う組織や人物に対してよく使用されます。"
    },
    {
        "id": "eiken_pre1_vocab_cognitive_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "cognitive",
        "options": ["認知の、認識の", "遺伝の、先祖代々の", "身体的な、体力の", "感情的な、情緒の"],
        "correct": "認知の、認識の",
        "hint": "💡 品詞: adjective (形容詞) / 脳の思考プロセスや理解力に関連する語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】認知の、認識の、知的な活動に関する\n【例文】Reading regularly helps improve cognitive functions in older adults.\n【訳】定期的に読書することは、高齢者の認知機能を向上させるのに役立つ。\n\n💡【プロのアドバイス】\n心理学や脳科学で多用される学術語です。'cognitive development'（認知発達）や 'cognitive therapy'（認知療法）などのコロケーションを押さえましょう。"
    },
    {
        "id": "eiken_pre1_vocab_diligent_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "diligent",
        "options": ["勤勉な、熱心な、怠らない", "怠惰な、いい加減な", "不注意な、うっかりした", "頑固な、妥協しない"],
        "correct": "勤勉な、熱心な、怠らない",
        "hint": "💡 品詞: adjective (形容詞) / コツコツと真面目に努力する様子",
        "explanation": "【品詞】adjective (形容詞)\n【意味】勤勉な、熱心な、怠らない、入念な\n【例文】Due to her diligent research, she found the error in the database.\n【訳】彼女の勤勉な調査のおかげで、データベースのエラーが見つかった。\n\n💡【プロのアドバイス】\n単に 'busy'（忙しい）だけでなく、注意深く着実に仕事や学業に取り組む良質な性格を表します。名詞形は 'diligence' です。"
    },
    {
        "id": "eiken_pre1_vocab_eloquent_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "eloquent",
        "options": ["雄弁な、説得力のある、表現豊かな", "不器用な、たどたどしい", "無口な、寡黙な", "退屈な、つまらない"],
        "correct": "雄弁な、説得力のある、表現豊かな",
        "hint": "💡 品詞: adjective (形容詞) / 言葉遣いが非常に巧みで、人々を魅了する様子",
        "explanation": "【品詞】adjective (形容詞)\n【意味】雄弁な、表現豊かな、説得力のある\n【例文】The politician made an eloquent speech in favor of environmental reform.\n【訳】その政治家は環境改革を支持する雄弁なスピーチを行った。\n\n💡【プロのアドバイス】\n聞き手を感動させる洗練されたスピーチや文章に用いられます。名詞形は 'eloquence'（雄弁さ）です。"
    },
    {
        "id": "eiken_pre1_vocab_formidable_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "formidable",
        "options": ["恐るべき、手強い、畏敬の念を起こさせる", "脆弱な、弱い", "魅力的な、親しみやすい", "単純な、容易な"],
        "correct": "恐るべき、手強い、畏敬の念を起こさせる",
        "hint": "💡 品詞: adjective (形容詞) / 相手の力や能力が圧倒的に強い様子",
        "explanation": "【品詞】adjective (形容詞)\n【意味】恐るべき、手強い、驚異的な、畏敬の念を起こさせる\n【例文】The defending champion proved to be a formidable opponent.\n【訳】ディフェンディングチャンピオンは手強い対戦相手であることが分かった。\n\n💡【プロのアドバイス】\n敵、課題、能力などが非常に強力で、立ち向かうのが困難であるという状況で使用されます。"
    },
    {
        "id": "eiken_pre1_vocab_genuine_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "genuine",
        "options": ["本物の、真の、心からの", "偽物の、人工的な", "表面的な、偽りの", "一時的な、移り気な"],
        "correct": "本物の、真の、心からの",
        "hint": "💡 品詞: adjective (形容詞) / 偽物ではなく本物、または誠実な態度を表す語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】本物の、真の、心からの、偽りのない\n【例文】She showed genuine concern for the well-being of her staff.\n【訳】彼女はスタッフの健康に対して心からの気遣いを示した。\n\n💡【プロのアドバイス】\n'genuine leather'（本革）や 'genuine interest'（純粋な関心）などの形で広く日常・学術に頻出する最重要表現です。"
    },
    {
        "id": "eiken_pre1_vocab_holistic_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "holistic",
        "options": ["全体論的な、包括的な、全体的な", "部分的な、断片的な", "偏った、不公平な", "医療用の、外科的な"],
        "correct": "全体論的な、包括的な、全体的な",
        "hint": "💡 品詞: adjective (形容詞) / 部分だけを見るのではなく、全体を統合的に捉えるアプローチ",
        "explanation": "【品詞】adjective (形容詞)\n【意味】全体論的な、包括的な、全体的な\n【例文】The school takes a holistic approach to student education.\n【訳】その学校は、生徒の教育に対して包括的なアプローチをとっている。\n\n💡【プロのアドバイス】\n一部だけを治療・改善するのではなく、肉体や精神、環境などをトータルで考える健康法（holistic medicine）や問題解決のアプローチで頻出します。"
    },
    {
        "id": "eiken_pre1_vocab_indispensable_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "indispensable",
        "options": ["不可欠な、絶対必要な、なくてはならない", "不必要な、余分な", "交換可能な、代わりのある", "避けることができる"],
        "correct": "不可欠な、絶対必要な、なくてはならない",
        "hint": "💡 品詞: adjective (形容詞) / それなしでは成り立たない極めて重要な存在",
        "explanation": "【品詞】adjective (形容詞)\n【意味】不可欠な、絶対必要な、なくてはならない\n【例文】Mobile phones have become an indispensable part of daily life.\n【訳】携帯電話は日常生活になくてはならない存在になった。\n\n💡【プロのアドバイス】\n'essential' や 'crucial' のより強固な同義語です。'dispense with'（〜なしで済ます）という動詞表現に、否定の 'in-' が付いた構成です。"
    },
    {
        "id": "eiken_pre1_vocab_judicious_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "judicious",
        "options": ["賢明な、思慮分別のある、慎重な", "軽率な、無謀な", "偏見のある、不当な", "傲慢な、自信過剰な"],
        "correct": "賢明な、思慮分別のある、慎重な",
        "hint": "💡 品詞: adjective (形容詞) / 良い判断力に基づいて行動する様子",
        "explanation": "【品詞】adjective (形容詞)\n【意味】賢明な、思慮分別のある、慎重な、判断の的確な\n【例文】The manager made a judicious choice in promoting the senior engineer.\n【訳】マネージャーはシニア技術者を昇進させるという賢明な選択をした。\n\n💡【プロのアドバイス】\n'judge'（判断する）から派生した言葉で、慎重な検討を重ねた「思慮深い賢明さ」を指し、ビジネスや政治の意思決定で多用されます。"
    },
    {
        "id": "eiken_pre1_vocab_lament_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "lament",
        "options": ["嘆き悲しむ、悔やむ、哀悼する", "祝福する、喜ぶ", "無視する、軽視する", "非難する、告発する"],
        "correct": "嘆き悲しむ、悔やむ、哀悼する",
        "hint": "💡 品詞: verb (動詞) / 深い悲しみや失望を表す言葉",
        "explanation": "【品詞】verb (動詞)\n【意味】嘆き悲しむ、悔やむ、哀悼する\n【例文】Many citizens gathered to lament the death of the peaceful leader.\n【訳】多くの市民が集まり、平和的な指導者の死を嘆き悲しんだ。\n\n💡【プロのアドバイス】\n悲哀を表す非常に文芸的・フォーマルな表現です。名詞としても「嘆き、哀歌」の意味で使用可能です。"
    },
    {
        "id": "eiken_pre1_vocab_manifest_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "manifest",
        "options": ["明らかにする、明示する、明白な", "隠す、偽装する", "混乱させる、当惑させる", "拒否する、拒絶する"],
        "correct": "明らかにする、明示する、明白な",
        "hint": "💡 品詞: verb (動詞) / 感情や状態を表出させる、または形容詞で「明らかな」",
        "explanation": "【品詞】verb (動詞)\n【意味】明らかにする、感情などを表す、明示する\n【例文】He began to manifest signs of extreme fatigue due to overwork.\n【訳】彼は過労のために極度の疲労の兆候を示し（明らかにし）始めた。\n\n💡【プロのアドバイス】\n感情や病状などが外側へ「目に見えて現れる」様子を指します。形容詞としては 'manifest truth'（明白な真実）などの形で使われます。"
    },
    {
        "id": "eiken_pre1_vocab_negligible_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "negligible",
        "options": ["無視できるほどの、取るに足らない、ごくわずかな", "極めて重要な、決定的な", "有害な、危険な", "不可逆の、取り返しのつかない"],
        "correct": "無視できるほどの、取るに足らない、ごくわずかな",
        "hint": "💡 品詞: adjective (形容詞) / 数量や影響が極めて小さく、考慮する必要がないレベル",
        "explanation": "【品詞】adjective (形容詞)\n【意味】無視できるほどの、取るに足らない、ごくわずかな\n【例文】The difference in price between the two products was negligible.\n【訳】2つの製品の価格差は無視できるほど（ごくわずか）であった。\n\n💡【プロのアドバイス】\n'neglect'（怠る、無視する）の関連語です。科学的な測定データなどで「ほぼゼロとみなして構わない」差異や量に対して用いられます。"
    },
    {
        "id": "eiken_pre1_vocab_obscure_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "obscure",
        "options": ["曖昧な、覆い隠す、世に知られていない", "有名な、著名な", "透明な、明瞭な", "安定した、不動の"],
        "correct": "曖昧な、覆い隠す、世に知られていない",
        "hint": "💡 品詞: adjective (形容詞) / verb (動詞) / はっきりしない、または無名であること",
        "explanation": "【品詞】adjective (形容詞) / verb (動詞)\n【意味】曖昧な、世に知られていない、覆い隠す\n【例文】The origin of this ancient custom remains obscure.\n【訳】この古代の習慣の起源は、依然として曖昧（不明瞭）である。\n\n💡【プロのアドバイス】\n「理解しにくい・はっきりしない」という意味のほか、'an obscure artist'（無名の芸術家）のように世間に認知されていない状態も指します。"
    },
    {
        "id": "eiken_pre1_vocab_pragmatic_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "pragmatic",
        "options": ["実用的な、現実的な、実践的な", "理想主義的な、非現実的な", "感情的な、独断的な", "一時的な、即興の"],
        "correct": "実用的な、現実的な、実践的な",
        "hint": "💡 品詞: adjective (形容詞) / 理論ではなく、実際の効果や結果を重視する姿勢",
        "explanation": "【品詞】adjective (形容詞)\n【意味】実用的な、現実的な、実践的な\n【例文】We need to take a pragmatic approach to solving this budget crisis.\n【訳】この予算危機を解決するために、私たちは現実的なアプローチをとる必要がある。\n\n💡【プロのアドバイス】\n'practical' に近いですが、特に複雑な問題に対して「理念を一旦置いて、今できる現実的な手段をとる」という知的な合理性を表現します。"
    },
    {
        "id": "eiken_pre1_vocab_quintessential_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "quintessential",
        "options": ["典型的な、極め付きの、代表的な", "例外的な、珍しい", "誇張された、不正確な", "現代的な、最新の"],
        "correct": "典型的な、極め付きの、代表的な",
        "hint": "💡 品詞: adjective (形容詞) / あるジャンルや特質において最も完璧な例であること",
        "explanation": "【品詞】adjective (形容詞)\n【意味】典型的な、真髄を表す、極め付きの\n【例文】A red telephone box is the quintessential symbol of London.\n【訳】赤い電話ボックスは、ロンドンの代表的な（典型的な）シンボルである。\n\n💡【プロのアドバイス】\n名詞 'quintessence'（本質、真髄）の形容詞形で、「〜の真髄と言えるほど完璧に具現化している」という最上級の賞賛を含みます。"
    },
    {
        "id": "eiken_pre1_vocab_resilient_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "resilient",
        "options": ["回復力のある、弾力性のある、立ち直りの早い", "壊れやすい、ひ弱な", "頑固な、変化を拒む", "無感覚な、麻痺した"],
        "correct": "回復力のある、弾力性のある、立ち直りの早い",
        "hint": "💡 品詞: adjective (形容詞) / 困難や逆境に直面しても、すぐに元の健康な状態に戻れる力",
        "explanation": "【品詞】adjective (形容詞)\n【意味】回復力のある、立ち直りが早い、弾力性のある\n【例文】Children are often very resilient and adapt quickly to new school environments.\n【訳】子供たちはしばしば非常に回復力があり、新しい学校環境に素早く適応する。\n\n💡【プロのアドバイス】\n災害、ストレス、または物理的な衝撃などから「元の健全な状態にしなやかに戻る力（resilience）」を指す、近年の超重要単語です。"
    },
    {
        "id": "eiken_pre1_vocab_scrupulous_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "scrupulous",
        "options": ["良心的な、綿密な、妥協のない", "不真面目な、いい加減な", "容赦のない、冷酷な", "傲慢な、利己的な"],
        "correct": "良心的な、綿密な、妥協のない",
        "hint": "💡 品詞: adjective (形容詞) / 道徳的な基準を守る、または細部に細心の注意を払う様子",
        "explanation": "【品詞】adjective (形容詞)\n【意味】良心的な、誠実な、綿密な、注意深い\n【例文】The accountant maintained scrupulous records of all financial transactions.\n【訳】会計士は、すべての金融取引に関して妥協のない（極めて綿密な）記録を維持した。\n\n💡【プロのアドバイス】\n「間違いのないように完璧に細部にこだわる」慎重さと、「道徳的・倫理的にきわめて誠実である」という2つの高潔なニュアンスを併せ持ちます。"
    },
    {
        "id": "eiken_pre1_vocab_trivial_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "trivial",
        "options": ["些細な、取るに足らない、重要でない", "不可欠な、重要な", "高価な、貴重な", "深刻な、危機的な"],
        "correct": "些細な、取るに足らない、重要でない",
        "hint": "💡 品詞: adjective (形容詞) / 価値や重要性が極めて低く、真剣に悩むに値しないこと",
        "explanation": "【品詞】adjective (形容詞)\n【意味】些細な、取るに足らない、重要でない\n【例文】Please do not waste my time with trivial matters during this emergency.\n【訳】この緊急事態の間に、些細な問題で私の時間を無駄にしないでください。\n\n💡【プロのアドバイス】\n対義語は 'vital' や 'significant' です。雑学（trivia）の語源でもあり、価値の低い細かい物事に対して使われます。"
    },
    {
        "id": "eiken_pre1_vocab_unanimous_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "unanimous",
        "options": ["満場一致の、全員賛成の", "賛否両論の、意見が分かれた", "強制的な、独裁による", "秘密裏の、非公式の"],
        "correct": "満場一致の、全員賛成の",
        "hint": "💡 品詞: adjective (形容詞) / 投票や意思決定で、メンバー全員が全く同じ意見であること",
        "explanation": "【品詞】adjective (形容詞)\n【意味】満場一致の、全員賛成の\n【例文】The board of directors made a unanimous decision to appoint the new CEO.\n【訳】取締役会は、新CEOの任命に関して満場一致の決定を下した。\n\n💡【プロのアドバイス】\n'uni-'（単一の）と 'animus'（精神、意向）からなり、「全員の心が一つになった状態」を表す重要な法・政・経トピックワードです。"
    },
    {
        "id": "eiken_pre1_vocab_vehement_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "vehement",
        "options": ["激しい、熱烈な、強烈な", "穏やかな、平和的な", "消極的な、気乗りのしない", "曖昧な、優柔不断な"],
        "correct": "激しい、熱烈な、強烈な",
        "hint": "💡 品詞: adjective (形容詞) / 感情や反対意見、態度などが非常に激しく吹き出す様子",
        "explanation": "【品詞】adjective (形容詞)\n【意味】激しい、熱烈な、猛烈な\n【例文】She issued a vehement denial of the bribery allegations.\n【訳】彼女は贈収賄疑惑について激しい否認（猛烈な抗議と全面否定）を行った。\n\n💡【プロのアドバイス】\n単に強いだけでなく、怒り、熱意、確信などの強いパッションを伴った反対発言（vehement protest / denial）などに非常によく使用されます。"
    },
    {
        "id": "eiken_pre1_vocab_wary_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "wary",
        "options": ["警戒している、慎重な、用心深い", "大胆な、不注意な", "確信している、楽観的な", "疲弊した、疲れ切った"],
        "correct": "警戒している、慎重な、用心深い",
        "hint": "💡 品詞: adjective (形容詞) / 危険やトラブルを避けるために油断なく注意を払っている様子",
        "explanation": "【品詞】adjective (形容詞)\n【意味】警戒している、用心深い、慎重な\n【例文】Investors are increasingly wary of the volatile stock market.\n【訳】投資家たちは、不安定な株式市場に対してますます警戒を強めている。\n\n💡【プロのアドバイス】\n'be wary of [something]'（〜に対して用心する）という形で非常によく用いられます。'cautious' より警戒の度合いが高い表現です。"
    },
    {
        "id": "eiken_pre1_vocab_zealous_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "zealous",
        "options": ["熱心な、熱狂的な、熱意あふれる", "冷淡な、無関心な", "懐疑的な、疑い深い", "怠惰な、やる気のない"],
        "correct": "熱心な、熱狂的な、熱意あふれる",
        "hint": "💡 品詞: adjective (形容詞) / 目標や活動に対して熱烈なエネルギーを持って取り組む様子",
        "explanation": "【品詞】adjective (形容詞)\n【意味】熱心な、熱狂的な、熱意あふれる\n【例文】The political group is known for its zealous support of civil rights.\n【訳】その政治グループは、市民権に対する熱烈な支持で知られている。\n\n💡【プロのアドバイス】\n名詞 'zeal'（熱意、情熱）の形容詞形です。熱心な信奉者（zealot）のイメージがあり、非常に能動的で強い熱量を指します。"
    },
    {
        "id": "eiken_pre1_vocab_detrimental_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "detrimental",
        "options": ["有害な、損失をもたらす、ダメージを与える", "有益な、価値のある", "魅力的な、美的な", "一時的な、些細な"],
        "correct": "有害な、損失をもたらす、ダメージを与える",
        "hint": "💡 品詞: adjective (形容詞) / 何かにとって害となり、品質や健全さを損なう様子",
        "explanation": "【品詞】adjective (形容詞)\n【意味】有害な、損失をもたらす、害を及ぼす\n【例文】Smoking is highly detrimental to cardiovascular health.\n【訳】喫煙は心血管系の健康に極めて有害である。\n\n💡【プロのアドバイス】\n'harmful' のフォーマルな同義語で、社会・環境・医療系の読解トピックで必須となる重要ボキャブラリーです。'detrimental to [something]' の形で頻出します。"
    },
    {
        "id": "eiken_pre1_vocab_ubiquity_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "ubiquity",
        "options": ["至る所にあること、偏在、普及", "希少性、孤立、不足", "多様性、複雑さ", "矛盾、相反"],
        "correct": "至る所にあること、偏在、普及",
        "hint": "💡 品詞: noun (名詞) / 同一のテクノロジーや商品が世界中に普及し、どこでも見られる状態",
        "explanation": "【品詞】noun (名詞)\n【意味】至る所にあること、偏在、普及\n【例文】The ubiquity of smartphones has transformed human communication.\n【訳】スマートフォンの普及（至る所にある状態）は、人間のコミュニケーションを変革した。\n\n💡【プロのアドバイス】\n形容詞形 'ubiquitous'（至る所にある）の名詞形です。IT用語や社会論説において「世界的な浸透・当たり前化」を表すトレンド単語です。"
    }
];

// === Phase 7 Vocab Questions (後半25選 - ハイレベル学術英語・複合イディオム) ===
const remainingVocabQuestions = [
    {
        "id": "eiken_pre1_vocab_in_collaboration_with_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "in collaboration with",
        "options": ["〜と協力して、共同で", "〜に対抗して、競争で", "〜を代表して、代わりに", "〜から独立して"],
        "correct": "〜と協力して、共同で",
        "hint": "💡 複数の組織や個人が力を合わせてプロジェクト等を進める様子を表すイディオム",
        "explanation": "【意味】〜と協力して、共同で、協働して\n【例文】The researchers developed the vaccine in collaboration with a major university.\n【訳】その研究者たちは、大手大学と協力して（共同で）ワクチンを開発した。\n\n💡【プロのアドバイス】\n'in cooperation with' より密接な、共同研究や製品開発などの「知的・創作的クリエイティブな協働」に非常によく用いられます。"
    },
    {
        "id": "eiken_pre1_vocab_on_the_assumption_that_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "on the assumption that",
        "options": ["〜という仮定に基づいて、〜を前提として", "〜という疑いの下で", "〜という事実を否定して", "〜を考慮せずに"],
        "correct": "〜という仮定に基づいて、〜を前提として",
        "hint": "💡 接続詞のように働き、ある条件が真実であるという想定を置いて論じる表現",
        "explanation": "【意味】〜という仮定に基づいて、〜という前提で\n【例文】We started the project on the assumption that funding would be approved.\n【訳】私たちは資金提供が承認されるという仮定に基づいて（前提で）プロジェクトを開始した。\n\n💡【プロのアドバイス】\n'assumption'（仮定、前提）を用いた論説文の超重要表現で、後に主語＋動詞の節を従えて条件を設定します。"
    },
    {
        "id": "eiken_pre1_vocab_with_the_exception_of_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "with the exception of",
        "options": ["〜を除いて、〜を例外として", "〜を含めて、〜と同様に", "〜に加えて、さらに", "〜を犠牲にして"],
        "correct": "〜を除いて、〜を例外として",
        "hint": "💡 全体の中である特定の部分だけを「仲間外れ」にするイディオム",
        "explanation": "【意味】〜を除いて、〜を例外として\n【例文】With the exception of Sunday, the store is open every day.\n【訳】日曜日を除いて、その店は毎日営業している。\n\n💡【プロのアドバイス】\n'except for' のより強固なフォーマル表現です。法的な文書や学術的なデータ分析の記述で多用されます。"
    },
    {
        "id": "eiken_pre1_vocab_in_the_face_of_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "in the face of",
        "options": ["〜に直面して、〜にもかかわらず", "〜の背後で、隠れて", "〜に賛同して、支持して", "〜のおかげで、恩恵で"],
        "correct": "〜に直面して、〜にもかかわらず",
        "hint": "💡 危険、困難、反論などの重大な局面の目の前に立たされている状況を示す",
        "explanation": "【意味】〜に直面して、〜にもかかわらず、困難の前で\n【例文】He remained perfectly calm in the face of danger.\n【訳】彼は危険に直面した状況（目の前）でも、完全に落ち着いていた。\n\n💡【プロのアドバイス】\n'in the face of difficulty'（困難に直面して）のように、立ち向かうべき課題が目の前に立ちはだかるシーンの定番表現です。"
    },
    {
        "id": "eiken_pre1_vocab_at the expense of_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "at the expense of",
        "options": ["〜を犠牲にして、〜を損なって", "〜のおかげで、〜を促進して", "〜と引き換えに、同等に", "〜を支払って、費用で"],
        "correct": "Iwasaki",
        "correct": "〜を犠牲にして、〜を損なって",
        "hint": "💡 何かを達成する代償として、別の大切な何かを傷つけたり失ったりすること",
        "explanation": "【意味】〜を犠牲にして、〜の損失において\n【例文】He achieved commercial success at the expense of his physical health.\n【訳】彼は身体の健康を犠牲にして商業的成功を収めた。\n\n💡【プロのアドバイス】\n'at the cost of' と同じ意味で、社会問題（例：環境を犠牲にした経済成長）などの議論で非常によく使用される重要構文です。"
    },
    {
        "id": "eiken_pre1_vocab_in_proportion_to_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "in proportion to",
        "options": ["〜に比例して、〜に応じて、〜と釣り合って", "〜と無関係に、無視して", "〜に対抗して、相反して", "〜に先立って、前もって"],
        "correct": "〜に比例して、〜に応じて、〜と釣り合って",
        "hint": "💡 一方の大きさや量の変化に応じて、他方のレベルも変化する相関関係を示す表現",
        "explanation": "【意味】〜に比例して、〜に応じて、〜と釣り合って\n【例文】Your salary will increase in proportion to your workload.\n【訳】あなたの給与は、あなたの労働量に比例して（応じて）増加します。\n\n💡【プロのアドバイス】\n比率や相関を示す数学的・論理的表現で、経済や統計のトピックで必須となります。"
    },
    {
        "id": "eiken_pre1_vocab_in_the_wake_of_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "in the wake of",
        "options": ["〜の結果として、〜の後に続いて、〜の余波で", "〜の直前に、前触れとして", "〜を阻止するために", "〜に代わって、独立して"],
        "correct": "〜の結果として、〜の後に続いて、〜の余波で",
        "hint": "💡 船が通った後の引き波（wake）から生まれた、大きな事件や災害の後の深刻な余波を指す表現",
        "explanation": "【意味】〜の結果として、〜に続いて、〜の後に、〜の余波で\n【例文】New safety regulations were introduced in the wake of the severe earthquake.\n【訳】大地震の結果として（余波を受けて）、新しい安全規制が導入された。\n\n💡【プロのアドバイス】\nテロ、災害、スキャンダル、大不況といったネガティブで衝撃的な社会的事件が起こり、その深刻な影響下で次の事態が展開する時に多用されます。"
    },
    {
        "id": "eiken_pre1_vocab_with_a_view_to_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "with a view to",
        "options": ["〜することを目指して、〜の目的で、〜するつもりで", "〜から判断して、考慮して", "〜に直面して、仕方なく", "〜に背を向けて、無視して"],
        "correct": "〜することを目指して、〜の目的で、〜するつもりで",
        "hint": "💡 後ろに [doing]（動名詞）を伴い、将来達成したい目的を見据えて行動している状態を示す",
        "explanation": "【意味】〜することを目指して、〜の目的で、〜を視野に入れて\n【例文】He studied accounting with a view to starting his own business.\n【訳】彼は自身のビジネスを立ち上げることを目指して会計学を勉強した。\n\n💡【プロのアドバイス】\n'with a view to' の直後の動詞は不定詞ではなく、'doing'（動名詞）または名詞を置くのが文法問題でも狙われやすいポイントです。"
    },
    {
        "id": "eiken_pre1_vocab_by_means_of_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "by means of",
        "options": ["〜によって、〜を用いて、〜の手段で", "〜のせいで、障害によって", "〜を代表して、名義で", "〜を除外して、なしで"],
        "correct": "〜によって、〜を用いて、〜の手段で",
        "hint": "💡 物理的なツールや特定のテクノロジー、または抽象的なメソッドを「手段」として利用すること",
        "explanation": "【意味】〜によって、〜を用いて、〜の手段で\n【例文】The message was transmitted by means of satellite communication.\n【訳】そのメッセージは衛星通信を用いて（の手段によって）送信された。\n\n💡【プロのアドバイス】\n'by using' や 'through' のフォーマルな言い換えで、科学的・機械的な手段を記述する際によく見られます。"
    },
    {
        "id": "eiken_pre1_vocab_in_reference_to_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "in reference to",
        "options": ["〜に関して、〜について、〜に関連して", "〜と比較して、釣り合って", "〜を拒否して、反抗して", "〜を前提として、仮定で"],
        "correct": "〜に関して、〜について、〜に関連して",
        "hint": "💡 ビジネスメールや公式文書で、特定の案件や相手のコメントに言及する際の代表表現",
        "explanation": "【意味】〜に関して、〜について、〜に関連して\n【例文】I am writing to you in reference to your inquiry of May 15th.\n【訳】5月15日のあなたのお問い合わせに関してご連絡を差し上げております。\n\n💡【プロのアドバイス】\n'regarding' や 'concerning'、'with respect to' と同様に「特定のトピックに関連して」話題を導入する際の定番フレーズです。"
    },
    {
        "id": "eiken_pre1_vocab_on_the_grounds_that_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "on the grounds that",
        "options": ["〜という理由で、〜を根拠として", "〜という前提を隠して", "〜に反論するために", "〜という事実とは無関係に"],
        "correct": "〜という理由で、〜を根拠として",
        "hint": "💡 単なる 'because' よりも、しっかりとした根拠や証拠に基づいた理由を示す表現",
        "explanation": "【意味】〜という理由で、〜を根拠に、〜という件に基づいて\n【例文】The court dismissed the case on the grounds that the evidence was insufficient.\n【訳】裁判所は、証拠が不十分であるという理由で（根拠に）その訴訟を却下した。\n\n💡【プロのアドバイス】\n'ground' には「地面」の他に「根拠、理由」という意味があります。法的な訴訟、会社の解雇などの決定プロセスでよく用いられます。"
    },
    {
        "id": "eiken_pre1_vocab_under_the_guise_of_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "under the guise of",
        "options": ["〜を装って、〜を口実にして、〜に見せかけて", "〜の指導の下で、保護されて", "〜の犠牲になって、損なわれて", "〜と一致して、適合して"],
        "correct": "〜を装って、〜を口実にして、〜に見せかけて",
        "hint": "💡 本性を隠すために、別の親切な姿や公式な肩書（guise = 外観、偽装）になりすましている状態",
        "explanation": "【意味】〜を装って、〜を口実にして、〜に見せかけて\n【例文】The spy entered the building under the guise of a technician.\n【訳】そのスパイは技術者を装って（見せかけて）建物に侵入した。\n\n💡【プロのアドバイス】\n'guise' は 'disguise'（変装、偽装）と同根の単語です。何らかの良からぬ本心を隠し、表面的に他を欺くような欺瞞的シーンで使われます。"
    },
    {
        "id": "eiken_pre1_vocab_at_the_mercy_of_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "at the mercy of",
        "options": ["〜のなすがままになって、〜に翻弄されて", "〜の恩恵を受けて、優遇されて", "〜と対立して、衝突して", "〜を代表して、擁護されて"],
        "correct": "〜のなすがままになって、〜に翻弄されて",
        "hint": "💡 自力では抗えない巨大な力（天候や運命など）に運命を握られている状態を表すイディオム",
        "explanation": "【意味】〜のなすがままになって、〜に翻弄されて、〜のなす通りになって\n【例文】The small fishing boat was at the mercy of the raging storm.\n【訳】その小さな漁船は、猛威を振るう嵐のなすがままになっていた（翻弄されていた）。\n\n💡【プロのアドバイス】\n'mercy'（慈悲）の支配下にある、という意味から「相手の慈悲にすがるしかなく、自力では抵抗できない脆弱な状態」を表現します。"
    },
    {
        "id": "eiken_pre1_vocab_in_the_course_of_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "in the course of",
        "options": ["〜の過程で、〜の間に、〜の進行中に", "〜の終わりに、結末として", "〜を避けるために", "〜の直前に、手前で"],
        "correct": "〜の過程で、〜の間に、〜の進行中に",
        "hint": "💡 物事が変化・進行していく時の流れの中の出来事を指すイディオム",
        "explanation": " = 〜の進行中に\n【例文】In the course of his research, the scientist discovered a new chemical reaction.\n【訳】研究の過程で（進行中に）、その科学者は新しい化学反応を発見した。\n\n💡【プロのアドバイス】\n'during' と同じように期間を表しますが、単なる静的な時間ではなく「物事が順序立てて前に進んでいるダイナミックな流れの最中」というニュアンスを含みます。"
    },
    {
        "id": "eiken_pre1_vocab_in_compliance_with_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "in compliance with",
        "options": ["〜を遵守して、〜に従って", "〜と矛盾して、違反して", "〜と競争して、競って", "〜から独立して、別個に"],
        "correct": "〜を遵守して、〜に従って",
        "hint": "💡 法律、社内ルール、安全規則などを完全に守って行動している状態を示す表現",
        "explanation": "【意味】〜を遵守して、〜に従って、〜と一致して\n【例文】All factory operations must be in compliance with environmental laws.\n【訳】すべての工場操業は、環境法を遵守して（従って）行われなければならない。\n\n💡【プロのアドバイス】\n'comply with'（〜に従う）の関連名詞表現です。ビジネスのコンプライアンス（法令遵守）でもおなじみの頻出ワードです。"
    },
    {
        "id": "eiken_pre1_vocab_for_the_purpose_of_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "for the purpose of",
        "options": ["〜の目的で、〜するために", "〜の例外として", "〜を避ける口実で", "〜を考慮した結果"],
        "correct": "〜の目的で、〜するために",
        "hint": "💡 特定のアクションを行う意図や狙いをフォーマルに説明するイディオム",
        "explanation": "【意味】〜の目的で、〜するために\n【例文】The government raised interest rates for the purpose of controlling inflation.\n【訳】政府はインフレを抑制する目的で金利を引き上げた。\n\n💡【プロのアドバイス】\n'in order to' や 'for doing' をより重厚で公式な文書に適したトーンに仕立てる際の定番イディオムです。"
    },
    {
        "id": "eiken_pre1_vocab_in_alignment_with_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "in alignment with",
        "options": ["〜と連携して、〜に沿って、〜と協調して", "〜から乖離して、外れて", "〜を犠牲にして、損なって", "〜を阻害する形で"],
        "correct": "〜と連携して、〜に沿って、〜と協調して",
        "hint": "💡 企業の戦略や各部門の目標が、共通の理念や全体の方針と「同じラインに整列して」一致していること",
        "explanation": "【意味】〜と連携して、〜に沿って、〜と一致して\n【例文】Our marketing strategy is in alignment with the global brand image.\n【訳】当社のマーケティング戦略は、グローバルなブランドイメージに沿った（一致した）ものである。\n\n💡【プロのアドバイス】\nビジネス用語として非常によく見られ、組織の方向性、技術の規格、または外交の方針が他と同調・一致していることを意味します。"
    },
    {
        "id": "eiken_pre1_vocab_by_no_means_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "by no means",
        "options": ["決して〜ない、まったく〜ではない", "ほぼ確実である", "必然的に、どうしても", "手段を問わずに"],
        "correct": "決して〜ない、まったく〜ではない",
        "hint": "💡 部分否定ではなく、「例外なく完全に否定する」ための強力な否定イディオム",
        "explanation": "【意味】決して〜ない、まったく〜ではない\n【例文】This minor success is by no means the end of our struggle.\n【訳】この些細な成功は、決して私たちの戦いの終わりではない。\n\n💡// 【プロのアドバイス】\n'not at all' のフォーマルな表現です。文頭に置いて強調する場合、'By no means is this...' のように主語と動詞が【倒置】が起きる重要な文法項目でもあります。"
    },
    {
        "id": "eiken_pre1_vocab_in_conflict_with_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "in conflict with",
        "options": ["〜と矛盾して、〜と衝突して、〜と争って", "〜と協力して、協調して", "〜のおかげで、適合して", "〜を代表して、支持して"],
        "correct": "〜と矛盾して、〜と衝突して、〜と争って",
        "hint": "💡 スケジュール、利害関係、あるいは複数の規則や意見が「真っ向からぶつかり合って」一致しない状態",
        "explanation": "【意味】〜と矛盾して、〜と衝突して、〜と争って\n【例文】The new municipal policy is in conflict with the national environmental law.\n【訳】新しい地方自治体の方針は、国の環境法と矛盾している（衝突している）。\n\n💡【プロのアドバイス】\n'conflict' は「対立、矛盾」を表します。対人関係の物理的な争いだけでなく、法律やスケジュールなどの概念が互いに排他・矛盾している状況で頻出します。"
    },
    {
        "id": "eiken_pre1_vocab_in_the_process_of_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "in the process of",
        "options": ["〜の過程で、〜している最中で", "〜の直後に、結果として", "〜を妨害するために", "〜という前提を無視して"],
        "correct": "〜の過程で、〜している最中で",
        "hint": "💡 ある作業、構築、または移行が「現在進行形」で進められているフェーズを示す表現",
        "explanation": "【意味】〜の過程で、〜している最中で\n【例文】The company is currently in the process of migrating its servers to the cloud.\n【訳】その会社は現在、サーバーをクラウドに移行している過程である（最中である）。\n\n💡【プロのアドバイス】\n'in the process of [doing something]' のように動名詞を従えることが多く、未完成の進行段階であることを明確に示す表現です。"
    },
    {
        "id": "eiken_pre1_vocab_with_open_arms_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "with open arms",
        "options": ["大歓迎で、両手を広げて、温かく", "警戒して、身構えて", "しぶしぶ、不本意ながら", "武器を持って、武装して"],
        "correct": "大歓迎で",
        "correct": "大歓迎で、両手を広げて、温かく",
        "hint": "💡 客人や新しいアイデアなどを、何の抵抗やためらいもなく、熱意をもって迎え入れる様子",
        "explanation": "【意味】大歓迎で、両手を広げて、温かく\n【例文】The community welcomed the refugees with open arms.\n【訳】そのコミュニティは、難民たちを大歓迎で（温かく）迎え入れた。\n\n💡【プロのアドバイス】\n物理的に両手を広げてハグするしぐさから派生したイディオムで、歓迎の熱意や誠実さを感情豊かに表現します。"
    },
    {
        "id": "eiken_pre1_vocab_out_of_hand_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "out of hand",
        "options": ["即座に、手に負えない、管理できない", "完璧に、完全に", "段階的に、徐々に", "慎重に、注意深く"],
        "correct": "即座に、手に負えない、管理できない",
        "hint": "💡 検討すら行わずに「その場ですぐに（却下する）」、または「収拾がつかない」という複数の意味を持つイディオム",
        "explanation": "【意味】即座に、考慮せずに、手に負えない\n【例文】The manager rejected the employee's proposal out of hand.\n【訳】マネージャーは、従業員の提案を即座に（検討すら行わず）却下した。\n\n💡【プロのアドバイス】\n'reject out of hand' で「一蹴する、取り付く島もなく即刻却下する」の形で準1級で好まれる表現です。また、'things got out of hand'（事態が手に負えなくなった）の意味もあります。"
    },
    {
        "id": "eiken_pre1_vocab_at_a_loss_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "at a loss",
        "options": ["途方に暮れて、困惑して、言葉に詰まって", "利益を上げて、順調で", "明確に、理解して", "警戒を怠らずに"],
        "correct": "途方に暮れて、困惑して、言葉に詰まって",
        "hint": "💡 突然の出来事や難解な問題によって、次に何をすべきか、または何と言えばいいか分からなくなっている心理状態",
        "explanation": "【意味】途方に暮れて、困惑して、言葉に詰まって\n【例文】She was at a loss for words when she heard the surprising news.\n【訳】彼女はその驚くべきニュースを聞いた時、言葉に詰まってしまった（途方に暮れた）。\n\n💡【プロのアドバイス】\n'at a loss for words'（言葉に窮して）や、'be at a loss what to do'（どうすべきか途方に暮れる）の組み合わせが超定番です。"
    },
    {
        "id": "eiken_pre1_vocab_in_short_supply_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "in short supply",
        "options": ["不足して、品薄で、手に入りにくくて", "過剰で、売れ残って", "非常に高価で", "迅速に配達されて"],
        "correct": "不足して、品薄で、手に入りにくくて",
        "hint": "💡 需要に対して供給（supply）が決定的に「短い（short）」ため、市場で争奪戦が起きている状態",
        "explanation": "【意味】不足して、品薄で、品切れ状態で\n【例文】During the drought, clean drinking water was in short supply.\n【訳】干ばつの間、きれいな飲料水が不足していた。\n\n💡【プロのアドバイス】\n'scarce' や 'insufficient' の口語・ビジネスイディオムで、生活物資や資源、優秀な人材の不足に対して多用されます。"
    },
    {
        "id": "eiken_pre1_vocab_in_retrospect_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "in retrospect",
        "options": ["振り返ってみると、今にして思えば、回顧すれば", "前もって、事前に", "同時に、その一方で", "必然的に、どうあがいても"],
        "correct": "振り返ってみると、今にして思えば、回顧すれば",
        "hint": "💡 過去に起きた物事を、現在の視点や得られた知識から改めて「後ろ向きに（retro）見つめ直す（spect）」こと",
        "explanation": "【意味】振り返ってみると、今にして思えば、回顧すれば\n【例文】In retrospect, we should have allocated more budget for testing.\n【訳】今にして思えば（振り返ってみると）、テストにもっと予算を割り当てるべきだった。\n\n💡【プロのアドバイス】\n過去の行動や結果を分析して反省するエッセイのパラグラフなどで絶大な効果を発揮する、極めて洗練されたトランジションワードです。"
    }
];

// === Phase 7 Fill-in Questions (前半25選 - 超難関・死角ワード) ===
const newFillInQuestions = [
    {
        "id": "eiken_pre1_fill_in_aesthetic_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The newly renovated library has a strong _______ appeal, combining modern art with historical architecture.",
        "options": ["aesthetic", "cognitive", "formidable", "judicious"],
        "correct": "aesthetic",
        "hint": "💡 ニュアンスヒント:\n新しく改装された図書館は、現代美術と歴史的建築を組み合わせることで強い「美的な」魅力を放っています。",
        "explanation": "【正解】aesthetic\n\n【日本語解説】\n現代美術（modern art）と歴史的建築（historical architecture）の融合によって生み出される魅力であるため、「美的な（aesthetic）」が正解です。\n\n【英語解説】\n'Aesthetic' relates to beauty or the appreciation of beauty, which fits the context of art and architecture."
    },
    {
        "id": "eiken_pre1_fill_in_benevolent_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The organization's _______ projects have provided clean water to over fifty remote villages.",
        "options": ["benevolent", "vehement", "trivial", "wary"],
        "correct": "benevolent",
        "hint": "💡 ニュアンスヒント:\nその組織の「慈悲深い（好意的な）」プロジェクトは、50以上の僻地の村にきれいな水を提供してきました。",
        "explanation": "【正解】benevolent\n\n【日本語解説】\n僻地にきれいな水を提供する慈善活動（humanitarian actions）の性質を表すのに最もふさわしいのは、「慈善的な、情け深い（benevolent）」です。\n\n【英語解説】\n'Benevolent' means kind, helpful, and generous, which perfectly describes charity projects for rural villages."
    },
    {
        "id": "eiken_pre1_fill_in_cognitive_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Solving puzzles and playing chess are believed to keep _______ decline at bay during aging.",
        "options": ["cognitive", "resilient", "diligent", "negligible"],
        "correct": "cognitive",
        "hint": "💡 ニュアンスヒント:\nパズルを解くことやチェスをすることは、加齢に伴う「認知の」衰えを防ぐと信じられています。",
        "explanation": "【正解】cognitive\n\n【日本語解説】\nパズルやチェスなどの頭脳プレイ（mental activities）が防ぐ、脳の「認知機能（cognitive function）」の衰えを指すため、これが正解です。\n\n【英語解説】\n'Cognitive' relates to mental processes of perception, memory, and reasoning, which naturally decline with age unless stimulated."
    },
    {
        "id": "eiken_pre1_fill_in_diligent_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Thanks to the team's _______ efforts, the software patch was released ahead of schedule.",
        "options": ["diligent", "obscure", "vehement", "trivial"],
        "correct": "diligent",
        "hint": "💡 ニュアンスヒント:\nチームの「勤勉な（熱心な）」努力のおかげで、ソフトウェアの修正パッチは予定より早くリリースされました。",
        "explanation": "【正解】diligent\n\n【日本語解説】\n予定（schedule）を前倒しして達成できた要因となる、チームの「懸命で勤勉な、熱心な（diligent）」努力を表すため、これが最適です。\n\n【英語解説】\n'Diligent' means showing steady, active, and attentive care and effort, which fits the context of productive software development."
    },
    {
        "id": "eiken_pre1_fill_in_eloquent_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Her _______ defense of human rights at the UN conference moved many delegates to tears.",
        "options": ["eloquent", "negligible", "obscure", "wary"],
        "correct": "eloquent",
        "hint": "💡 ニュアンスヒント:\n国連会議での彼女の「雄弁な（感情豊かで説得力のある）」人権擁護のスピーチは、多くの代表団を涙させました。",
        "explanation": "【正解】eloquent\n\n【日本語解説】\n聴衆の代表団を感動させて涙を流させた（moved delegates to tears）という文脈から、スピーチ・発言が「雄弁で説得力のある（eloquent）」状態であることを指すため、これが正解です。\n\n【英語解説】\n'Eloquent' describes speech that is fluent, powerful, and highly expressive, capable of moving people's emotions."
    },
    {
        "id": "eiken_pre1_fill_in_formidable_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Reaching the summit of Mount Everest remains a _______ challenge even for veteran climbers.",
        "options": ["formidable", "negligible", "trivial", "genuine"],
        "correct": "formidable",
        "hint": "💡 ニュアンスヒント:\nエベレストの山頂に到達することは、ベテランの登山家にとっても依然として「恐るべき（手強い）」挑戦です。",
        "explanation": "【正解】formidable\n\n【日本語解説】\n熟練の登山家（veteran climbers）であっても簡単に立ち向かえないほど強力で圧倒的な「手強い、恐るべき（formidable）」課題であることを指すため、これが正解です。\n\n【英語解説】\n'Formidable' means inspiring fear or respect through being impressively large, powerful, or intense."
    },
    {
        "id": "eiken_pre1_fill_in_genuine_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The antique dealer confirmed that the painting was a _______ Picasso, not a copy.",
        "options": ["genuine", "holistic", "trivial", "wary"],
        "correct": "genuine",
        "hint": "💡 ニュアンスヒント:\nアンティーク業者は、その絵画がコピーではなく「本物の」ピカソの作品であることを確認しました。",
        "explanation": "【正解】genuine\n\n【日本語解説】\n模倣・コピー（not a copy）の対比語として、「本物の、偽りのない（genuine）」ピカソ作品であることを確認した、という文脈からこれが正解です。\n\n【英語解説】\n'Genuine' means truly what something is said to be; authentic and real, as opposed to fake or replica."
    },
    {
        "id": "eiken_pre1_fill_in_holistic_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The company's new wellness program adopts a _______ approach, focusing on mental as well as physical health.",
        "options": ["holistic", "negligible", "vehement", "diligent"],
        "correct": "holistic",
        "hint": "💡 ニュアンスヒント:\n会社の新しいウェルネスプログラムは、身体だけでなく精神的な健康にも焦点を当てた「包括的な（全体論的な）」アプローチを採用しています。",
        "explanation": "【正解】holistic\n\n【日本語解説】\n身体（physical）と精神（mental）の両方を総合的にカバーして、人間全体をケアする「包括的な、全体論的な（holistic）」アプローチを指すため、これが正解です。\n\n【英語解説】\n'Holistic' refers to the belief that the parts of something are intimately interconnected and explicable only by reference to the whole."
    },
    {
        "id": "eiken_pre1_fill_in_indispensable_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "High-speed internet has become _______ for remote workers who need to upload large files daily.",
        "options": ["indispensable", "negligible", "trivial", "obscure"],
        "correct": "indispensable",
        "hint": "💡 ニュアンスヒント:\n高速インターネットは、毎日大きなファイルをアップロードする必要があるリモートワーカーにとって「不可欠な（絶対必要な）」ものになりました。",
        "explanation": "【正解】indispensable\n\n【日本語解説】\nリモートワーカーの業務に絶対なくてはならない極めて重要なインフラであるため、「必要不可欠な（indispensable）」が正解です。\n\n【英語解説】\n'Indispensable' means absolutely necessary, as it is impossible to complete their daily tasks without high-speed internet."
    },
    {
        "id": "eiken_pre1_fill_in_judicious_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "A _______ investment of the company's surplus funds resulted in a significant profit next year.",
        "options": ["judicious", "negligible", "trivial", "vehement"],
        "correct": "judicious",
        "hint": "💡 ニュアンスヒント:\n会社の余剰資金の「賢明な（慎重で的確な）」投資は、翌年に大きな利益をもたらしました。",
        "explanation": "【正解】judicious\n\n【日本語解説】\n多大な利益（significant profit）を生み出す原因となった、的確で賢明な投資手法を表現するため、「賢明な、思慮深い（judicious）」が正解です。\n\n【英語解説】\n'Judicious' means having, showing, or done with good judgment or sense, which leads to successful financial returns."
    },
    {
        "id": "eiken_pre1_fill_in_lament_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Environmentalists often _______ the destruction of rainforests for agricultural expansion.",
        "options": ["lament", "manifest", "unanimous", "zealous"],
        "correct": "lament",
        "hint": "💡 ニュアンスヒント:\n環境保護活動家たちは、農業拡張のための熱帯雨林の破壊をしばしば「嘆き悲しんで（悔やんで）」います。",
        "explanation": "【正解】lament\n\n【日本語解説】\n熱帯雨林の破壊という極めて深刻な事態に対して、深い悲しみや憂慮の声を上げるため、「嘆く、残念に思う（lament）」が正解です。\n\n【英語解説】\n'Lament' is a verb that means to express grief, sorrow, or regret about a highly negative situation."
    },
    {
        "id": "eiken_pre1_fill_in_manifest_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Severe stress can _______ itself in physical symptoms such as headaches and insomnia.",
        "options": ["manifest", "lament", "cognitive", "obscure"],
        "correct": "manifest",
        "hint": "💡 ニュアンスヒント:\n深刻なストレスは、頭痛や不眠症などの身体症状となって自身を「明らかにする（目に見えて現す）」ことがあります。",
        "explanation": "【正解】manifest\n\n【日本語解説】\nストレス（stress）という目に見えない心理的要因が、頭痛などの身体症状として外側に「現れ出る、自らを示す（manifest itself）」という定番の構文から、これが正解です。\n\n【英語解説】\n'Manifest' used reflexively ('manifest itself') means to become apparent or show symptoms of a deeper issue."
    },
    {
        "id": "eiken_pre1_fill_in_negligible_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The impact of the new tax policy on low-income families was _______, showing almost no change.",
        "options": ["negligible", "indispensable", "scrupulous", "vehement"],
        "correct": "negligible",
        "hint": "💡 ニュアンスヒント:\n低所得世帯に対する新しい税制の影響は「無視できるほど（極めてわずか）」であり、ほとんど変化は見られませんでした。",
        "explanation": "【正解】negligible\n\n【日本語解説】\n「ほとんど変化がない（almost no change）」という説明から、その政策の影響が「極めてわずかで、無視できるレベル（negligible）」であったと判断できます。\n\n// 【英語解説】\n'Negligible' means so small or unimportant that it can be safely disregarded, matching the condition of 'no change'."
    },
    {
        "id": "eiken_pre1_fill_in_obscure_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The scientific concept was explained using so much technical jargon that it remained _______ to the public.",
        "options": ["obscure", "genuine", "pragmatic", "diligent"],
        "correct": "obscure",
        "hint": "💡 ニュアンスヒント:\nその科学的概念は専門用語を多用して説明されたため、一般の人々には「曖昧で理解しにくい（不明瞭な）」ままでした。",
        "explanation": "【正解】obscure\n\n【日本語解説】\n専門用語（technical jargon）の多用によって、一般大衆にとってその概念が「はっきりせず理解しづらい、曖昧な（obscure）」状態になったという文脈から、これが正解です。\n\n【英語解説】\n'Obscure' means difficult to understand or not clearly expressed, often caused by overly complex explanations."
    },
    {
        "id": "eiken_pre1_fill_in_pragmatic_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Instead of arguing about theories, we must take a _______ approach to address the immediate food shortage.",
        "options": ["pragmatic", "trivial", "cognitive", "vehement"],
        "correct": "pragmatic",
        "hint": "💡 ニュアンスヒント:\n理論について議論する代わりに、当面の食料不足に対処するための「現実的な（実用的な）」アプローチをとらなければなりません。",
        "explanation": "【正解】pragmatic\n\n【日本語解説】\n抽象的な理論（theories）で揉めるのをやめて、目の前の現実の危機（immediate food shortage）に即座に対処する「実用主義的で、現実的な（pragmatic）」アプローチが対比されているため、これが正解です。\n\n【英語解説】\n'Pragmatic' means dealing with things sensibly and realistically in a way that is based on practical rather than theoretical considerations."
    },
    {
        "id": "eiken_pre1_fill_in_quintessential_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Her quiet elegance and love for tea made her the _______ British grandmother.",
        "options": ["quintessential", "negligible", "wary", "detrimental"],
        "correct": "quintessential",
        "hint": "💡 ニュアンスヒント:\n彼女の静かな気品と紅茶への愛は、彼女を「いかにも典型的な（真髄と言える）」イギリス人のおばあちゃんにしました。",
        "explanation": "【正解】quintessential\n\n【日本語解説】\n気品や紅茶好きというステレオタイプが、まさに「イギリス人祖母のイメージの真髄・極め付きの典型（quintessential）」であるという表現から、これが正解です。\n\n【英語解説】\n'Quintessential' represents the most perfect or typical example of a quality or class."
    },
    {
        "id": "eiken_pre1_fill_in_resilient_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The economy proved to be highly _______, recovering rapidly from the sudden market crash.",
        "options": ["resilient", "trivial", "wary", "cognitive"],
        "correct": "resilient",
        "hint": "💡 ニュアンスヒント:\n経済は非常に「回復力がある（立ち直りが早い）」ことが証明され、突然の市場暴落から急速に回復しました。",
        "explanation": "【正解】resilient\n\n【日本語解説】\n市場の暴落（market crash）という大打撃から、非常に素早く回復した（recovering rapidly）という文脈から、打たれ強く「回復力のある（resilient）」が正解です。\n\n【英語解説】\n'Resilient' describes an entity that is able to withstand or recover quickly from difficult conditions."
    },
    {
        "id": "eiken_pre1_fill_in_scrupulous_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The scientific journal rejected the paper because the author did not pay _______ attention to experimental controls.",
        "options": ["scrupulous", "negligible", "trivial", "obscure"],
        "correct": "scrupulous",
        "hint": "💡 ニュアンスヒント:\nその科学誌は、著者が実験の対照群に対して「妥協のない（極めて細心の）」注意を払っていなかったため、論文を却下しました。",
        "explanation": "【正解】scrupulous\n\n【日本語解説】\n実験の対照（experimental controls）という、極めて正確さが求められる箇所に対して「細心かつ良心的な、極めて入念な（scrupulous）」配慮がなされていなかったという文脈から、これが正解です。\n\n【英語解説】\n'Scrupulous' means diligent, thorough, and extremely attentive to details, which is required for rigorous scientific experiments."
    },
    {
        "id": "eiken_pre1_fill_in_trivial_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The manager told us not to argue over _______ details and to focus on the overall project goal.",
        "options": ["trivial", "indispensable", "holistic", "pragmatic"],
        "correct": "trivial",
        "hint": "💡 ニュアンスヒント:\nマネージャーは、私たちに「些細な（取るに足らない）」詳細について争うのをやめて、プロジェクト全体の目標に集中するように言いました。",
        "explanation": "【正解】trivial\n\n【日本語解説】\nプロジェクト全体の目標（overall goal）と対比される、細かくて価値の低い「些細な、取るに足らない（trivial）」ディテールを指すため、これが正解です。\n\n【英語解説】\n'Trivial' means of little value or importance, which perfectly contrasts with the grand, overall goal of a project."
    },
    {
        "id": "eiken_pre1_fill_in_unanimous_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The jury reached a _______ verdict of guilty after just two hours of deliberation.",
        "options": ["unanimous", "wary", "vehement", "detrimental"],
        "correct": "unanimous",
        "hint": "💡 ニュアンスヒント:\n陪審員は、わずか2時間の評議の後、有罪の「満場一致の」評決に達しました。",
        "explanation": "【正解】unanimous\n\n【日本語解説】\n陪審員（jury）の全員の意見が完全に一致して下される評決（verdict）を表すため、「満場一致の、全員一致の（unanimous）」が最も適しています。\n\n【英語解説】\n'Unanimous' represents a decision fully agreed upon by everyone involved, which is typical of standard jury verdicts."
    },
    {
        "id": "eiken_pre1_fill_in_vehement_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The public expressed a _______ protest against the tax increase, filling the city square.",
        "options": ["vehement", "negligible", "trivial", "genuine"],
        "correct": "vehement",
        "hint": "💡 ニュアンスヒント:\n公衆は増税に対して「激しい（強烈な）」抗議を表明し、広場を埋め尽くしました。",
        "explanation": "【正解】vehement\n\n【日本語解説】\n広場を市民で埋め尽くす（filling the square）ほど強いパッションを持った「強烈で激しい（vehement）」抗議運動を表すため、これが正解です。\n\n【英語解説】\n'Vehement' represents showing strong feeling; forceful, passionate, or intense emotion, often used for protests."
    },
    {
        "id": "eiken_pre1_fill_in_wary_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Consumers are becoming _______ of sharing their personal data on online shopping sites.",
        "options": ["wary", "diligent", "unanimous", "aesthetic"],
        "correct": "wary",
        "hint": "💡 ニュアンスヒント:\n消費者は、オンラインショッピングサイトで個人データを共有することに対して「警戒する（慎重になる）」ようになっています。",
        "explanation": "【正解】wary\n\n【日本語解説】\n個人情報の流出などを防ぐために、情報開示に対して「用心深く、警戒している（wary of）」状態を記述するため、これが正解です。\n\n【英語解説】\n'Wary' means feeling or showing caution about possible dangers or problems, often constructed as 'wary of doing'."
    },
    {
        "id": "eiken_pre1_fill_in_zealous_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The environmental group's _______ advocacy led to the passing of the new wildlife protection bill.",
        "options": ["zealous", "negligible", "trivial", "obscure"],
        "correct": "zealous",
        "hint": "💡 ニュアンスヒント:\nその環境団体の「熱心な（情熱あふれる）」支持活動は、新しい野生動物保護法案の可決につながりました。",
        "explanation": "【正解】zealous\n\n【日本語解説】\n法案（bill）を可決させるほどの極めて強いパッションとエネルギーを伴った「熱心な、熱狂的な（zealous）」支持活動を指すため、これが正解です。\n\n【英語解説】\n'Zealous' means having or showing great energy or enthusiasm in pursuit of a cause or an objective."
    },
    {
        "id": "eiken_pre1_fill_in_detrimental_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Lack of adequate sleep has been proven to be _______ to a person's mental productivity.",
        "options": ["detrimental", "benevolent", "indispensable", "holistic"],
        "correct": "detrimental",
        "hint": "💡 ニュアンスヒント:\n十分な睡眠の不足は、人の精神的な生産性に対して「有害（マイナスの影響を与える）」であることが証明されています。",
        "explanation": "【正解】detrimental\n\n【日本語解説】\n睡眠不足が生産性を大きく下げてしまうという、健康や能率に対する「有害な、悪影響を及ぼす（detrimental）」作用を示すため、これが正解です。\n\n【英語解説】\n'Detrimental' means tending to cause harm or damage, fitting the negative context of sleep deprivation."
    },
    {
        "id": "eiken_pre1_fill_in_ubiquity_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The _______ of plastic waste in the ocean has raised severe global ecological concerns.",
        "options": ["ubiquity", "aesthetic", "lament", "resilient"],
        "correct": "ubiquity",
        "hint": "💡 ニュアンスヒント:\n海洋におけるプラスチック廃棄物の「偏在（どこにでもある状態）」は、深刻な世界的生態系の懸念を引き起こしています。",
        "explanation": "【正解】ubiquity\n\n【日本語解説】\n世界中の海（ocean）の至る所にプラスチックゴミが漂っているという、その「偏在、至る所にあること（ubiquity）」を意味するため、これが正解です。\n\n【英語解説】\n'Ubiquity' is the state of being very common or appearing everywhere, reflecting the widespread nature of plastic pollution."
    }
];

// === Phase 7 Fill-in Questions (後半25選 - ハイレベル学術英語・複合イディオム) ===
const remainingFillInQuestions = [
    {
        "id": "eiken_pre1_fill_in_in_collaboration_with_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The technology giant developed the cutting-edge smartphone _______ a smaller software developer.",
        "options": ["in collaboration with", "on the assumption that", "with the exception of", "at the expense of"],
        "correct": "in collaboration with",
        "hint": "💡 ニュアンスヒント:\nそのテクノロジー巨大企業は、小規模なソフトウェア開発会社「と協力して（共同で）」最先端のスマートフォンを開発しました。",
        "explanation": "【正解】in collaboration with\n\n【日本語解説】\n大企業と小企業が手を取り合い、共同で（in collaboration with）新しいスマートフォン製品を開発したという提携関係を表すため、これが正解です。\n\n【英語解説】\n'In collaboration with' means working together with someone or an organization to produce or create something."
    },
    {
        "id": "eiken_pre1_fill_in_on_the_assumption_that_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "We hired the additional staff _______ customer demand would continue to grow.",
        "options": ["on the assumption that", "with the exception of", "in the face of", "by means of"],
        "correct": "on the assumption that",
        "hint": "💡 ニュアンスヒント:\n顧客の需要が伸び続ける「という仮定に基づいて（前提で）」、私たちは追加のスタッフを雇いました。",
        "explanation": "【正解】on the assumption that\n\n【日本語解説】\n雇用という経営判断を行ったベースとなる、「需要増加という想定・前提を置いて（on the assumption that）」という文脈から、これが正解です。\n\n【英語解説】\n'On the assumption that' means based on the belief or premise that a certain condition will be true."
    },
    {
        "id": "eiken_pre1_fill_in_with_the_exception_of_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Everyone on the committee approved the proposal _______ the conservative chairman.",
        "options": ["with the exception of", "in the face of", "at the expense of", "in proportion to"],
        "correct": "with the exception of",
        "hint": "💡 ニュアンスヒント:\n保守的な委員長「を除いて」、委員会の全員がその提案を承認しました。",
        "explanation": "【正解】with the exception of\n\n【日本語解説】\n「全員が承認した（Everyone approved）」の中で、唯一承認しなかった委員長（chairman）だけを「例外として除く（with the exception of）」ため、これが正解です。\n\n【英語解説】\n'With the exception of' is used to specify that a particular person or thing is excluded from a general statement."
    },
    {
        "id": "eiken_pre1_fill_in_in_the_face_of_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "She showed remarkable courage _______ severe public criticism of her political stance.",
        "options": ["in the face of", "at the expense of", "in proportion to", "by means of"],
        "correct": "in the face of",
        "hint": "💡 ニュアンスヒント:\n自身の政治的立場に対する激しい世論の批判「に直面しながらも（にもかかわらず）」、彼女は並外れた勇気を示しました。",
        "explanation": "【正解】in the face of\n\n【日本語解説】\n世論の厳しい批判という、自分の前に立ちはだかる逆境・困難「を目の前にしながら、それに直面しても（in the face of）」という状況を表すため、これが正解です。\n\n【英語解説】\n'In the face of' means when confronted with or despite having to deal with a highly difficult or threatening situation."
    },
    {
        "id": "eiken_pre1_fill_in_at the expense of_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The city expanded its industrial zone _______ the local nature reserve.",
        "options": ["at the expense of", "in proportion to", "in the wake of", "with a view to"],
        "correct": "at the expense of",
        "hint": "💡 ニュアンスヒント:\nその都市は、地元の自然保護区「を犠牲にして（損なう形で）」工業地帯を拡張しました。",
        "explanation": "【正解】at the expense of\n\n【日本語解説】\n工業地域の開発の代償として、自然保護区（nature reserve）が破壊・縮小されたという「〜を犠牲にして、〜を損なって（at the expense of）」という文脈から、これが正解です。\n\n【英語解説】\n'At the expense of' means causing damage, loss, or disadvantage to one thing in order to benefit another."
    },
    {
        "id": "eiken_pre1_fill_in_in_proportion_to_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The pressure on the diver's ears increases _______ the depth of the water.",
        "options": ["in proportion to", "in the wake of", "with a view to", "by means of"],
        "correct": "in proportion to",
        "hint": "💡 ニュアンスヒント:\nダイバーの耳にかかる圧力は、水深「に比例して（応じて）」増加します。",
        "explanation": "【正解】in proportion to\n\n【日本語解説】\n潜る深さ（depth）が深くなればなるほど、耳にかかる圧力（pressure）も正比例して強くなるという相関関係を指すため、「〜に比例して（in proportion to）」が正解です。\n\n【英語解説】\n'In proportion to' is used to show that a quantity changes in relation to another variable or measurement."
    },
    {
        "id": "eiken_pre1_fill_in_in_the_wake_of_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Economists predicted a slow recovery _______ the severe global pandemic.",
        "options": ["in the wake of", "with a view to", "by means of", "in reference to"],
        "correct": "in the wake of",
        "hint": "💡 ニュアンスヒント:\nエコノミストたちは、深刻な世界的パンデミック「の結果として（その余波で）」、回復は緩やかなものになると予測しました。",
        "explanation": "【正解】in the wake of\n\n【日本語解説】\n世界的なパンデミックという大打撃が起こり、その「直後において、余波・結果として（in the wake of）」景気回復が遅れるという文脈であるため、これが正解です。\n\n【英語解説】\n'In the wake of' means following directly after an event and often as a direct consequence or aftermath of it."
    },
    {
        "id": "eiken_pre1_fill_in_with_a_view_to_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The company modified its factory machinery _______ reducing carbon emissions.",
        "options": ["with a view to", "by means of", "in reference to", "on the grounds that"],
        "correct": "with a view to",
        "hint": "💡 ニュアンスヒント:\nその企業は、炭素排出量を削減する「ことを目指して（目的で）」工場の機械を改造しました。",
        "explanation": "【正解】with a view to\n\n【日本語解説】\n機械の改造という手段が、炭素排出の削減という「将来的な目的を見据えて、〜することを目指して（with a view to）」行われたことを表し、後ろが 'reducing'（動名詞）であるため、これが正解です。\n\n【英語解説】\n'With a view to' is a prepositional phrase meaning with the intention or purpose of doing something, followed by a gerund (-ing)."
    },
    {
        "id": "eiken_pre1_fill_in_by_means_of_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The explorers navigated the dense jungle _______ a vintage compass and a physical map.",
        "options": ["by means of", "in reference to", "on the grounds that", "under the guise of"],
        "correct": "by means of",
        "hint": "💡 ニュアンスヒント:\n探検家たちは、ヴィンテージのコンパスと物理的な地図「を用いて（を手段として）」、鬱蒼としたジャングルを進みました。",
        "explanation": "【正解】by means of\n\n【日本語解説】\nコンパスと地図という特定の道具を「手段として利用して、〜によって（by means of）」航行したという文脈から、これが最適です。\n\n【英語解説】\n'By means of' is used to define the specific instrument, tool, or method used to achieve a goal."
    },
    {
        "id": "eiken_pre1_fill_in_in_reference_to_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "I would like to ask a few questions _______ your presentation on renewable energy.",
        "options": ["in reference to", "on the grounds that", "under the guise of", "at the mercy of"],
        "correct": "in reference to",
        "hint": "💡 ニュアンスヒント:\n再生可能エネルギーに関するあなたのプレゼンテーション「に関して（に関連して）」、いくつか質問をしたいのですが。",
        "explanation": "【正解】in reference to\n\n【日本語解説】\n質問をする対象が、相手のプレゼンテーション（presentation）であるため、「〜について、〜に関連して（in reference to）」が最適です。\n\n【英語解説】\n'In reference to' means in relation to or concerning a specific topic or document that has been mentioned."
    },
    {
        "id": "eiken_pre1_fill_in_on_the_grounds_that_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "He sued his former employer _______ he had been unfairly dismissed without warning.",
        "options": ["on the grounds that", "under the guise of", "at the mercy of", "in the course of"],
        "correct": "on the grounds that",
        "hint": "💡 ニュアンスヒント:\n彼は、警告なしに不当に解雇された「という理由（根拠）で」、以前の雇い主を提訴しました。",
        "explanation": "【正解】on the grounds that\n\n【日本語解説】\n提訴（sued）に至った法的・客観的な理由・告発根拠を示すため、「〜という理由で、〜を根拠に（on the grounds that）」が正解です。\n\n【英語解説】\n'On the grounds that' provides the official justification or reason for a formal action, such as a lawsuit."
    },
    {
        "id": "eiken_pre1_fill_in_under_the_guise_of_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The malware was downloaded _______ a free system utility software update.",
        "options": ["under the guise of", "at the mercy of", "in the course of", "in compliance with"],
        "correct": "under the guise of",
        "hint": "💡 ニュアンスヒント:\nそのマルウェア（悪意あるプログラム）は、無料のシステムユーティリティソフトのアップデート「を装って（を口実として）」ダウンロードされました。",
        "explanation": "【正解】under the guise of\n\n【日本語解説】\nウイルスプログラムが、あたかも安全なアップデートファイルであるかのような「仮面をかぶって、〜を装って（under the guise of）」ユーザーを欺いているため、これが正解です。\n\n【英語解説】\n'Under the guise of' means pretending to be something else, especially something harmless or beneficial, to hide true intentions."
    },
    {
        "id": "eiken_pre1_fill_in_at_the_mercy_of_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Stranded in the middle of the ocean, the shipwreck survivors were _______ the harsh weather.",
        "options": ["at the mercy of", "in the course of", "in compliance with", "for the purpose of"],
        "correct": "at the mercy of",
        "hint": "💡 ニュアンスヒント:\n海の真ん中で取り残された難破船の生存者たちは、過酷な天候「のなすがままになって（翻弄されて）」いました。",
        "explanation": "【正解】at the mercy of\n\n【日本語解説】\n大洋に漂流し、防ぐ手段のない過酷な天候（harsh weather）に対してなす術がなく、「〜の支配下で、なすがままに翻弄される（at the mercy of）」という状況であるため、これが正解です。\n\n【英語解説】\n'At the mercy of' describes being completely powerless against and dependent on a dominant force, like nature."
    },
    {
        "id": "eiken_pre1_fill_in_in_the_course_of_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Many unexpected bugs were discovered _______ testing the new banking application.",
        "options": ["in the course of", "in compliance with", "for the purpose of", "in alignment with"],
        "correct": "in the course of",
        "hint": "💡 ニュアンスヒント:\n新しい銀行アプリをテストする「過程で（最中に）」、多くの予期しないバグが発見されました。",
        "explanation": "【正解】in the course of\n\n【日本語解説】\nテスト作業という進行中のプロセスの中で、時間の経過とともに課題が浮き彫りになったため、「〜の過程で、〜の最中に（in the course of）」が最適です。\n\n【英語解説】\n'In the course of' means during the progress or development of a specific active process like software testing."
    },
    {
        "id": "eiken_pre1_fill_in_in_compliance_with_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The company disposed of the chemical waste _______ strict federal regulations.",
        "options": ["in compliance with", "for the purpose of", "in alignment with", "by no means"],
        "correct": "in compliance with",
        "hint": "💡 ニュアンスヒント:\nその企業は、厳しい連邦の規制「を遵守して（に従って）」化学廃棄物を処分しました。",
        "explanation": "【正解】in compliance with\n\n【日本語解説】\n有害な化学廃棄物処分にあたり、法律や規制（regulations）の定めに「従い、完全に遵守して（in compliance with）」作業したという文脈から、これが正解です。\n\n【英語解説】\n'In compliance with' means obeying a law, rule, or request, ensuring full legality of the action."
    },
    {
        "id": "eiken_pre1_fill_in_for_the_purpose_of_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The delegation visited Tokyo _______ establishing a new bilateral trade agreement.",
        "options": ["for the purpose of", "in alignment with", "by no means", "in conflict with"],
        "correct": "for the purpose of",
        "hint": "💡 ニュアンスヒント:\n代表団は、新しい二国間貿易協定を確立する「目的で」東京を訪問しました。",
        "explanation": "【正解】for the purpose of\n\n【日本語解説】\n東京訪問というミッションの狙い・意図（trade agreementの締結）を「〜の目的で、〜するために（for the purpose of）」と明確に導入しているため、これが正解です。\n\n【英語解説】\n'For the purpose of' clearly states the deliberate intention or objective behind a formal event or trip."
    },
    {
        "id": "eiken_pre1_fill_in_in_alignment_with_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The school's new curriculum was designed _______ national education standards.",
        "options": ["in alignment with", "by no means", "in conflict with", "in the process of"],
        "correct": "in alignment with",
        "hint": "💡 ニュアンスヒント:\n学校の新しいカリキュラムは、国の教育基準「に沿って（一致させて）」設計されました。",
        "explanation": "【正解】in alignment with\n\n【日本語解説】\n学校の方針と、国の教育基準（standards）を「一致させて、〜に沿って（in alignment with）」カリキュラムを作成したという整合性を表すため、これが正解です。\n\n【英語解説】\n'In alignment with' means in a position of agreement, synchronization, or cooperation with a set guidelines or policies."
    },
    {
        "id": "eiken_pre1_fill_in_by_no_means_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Although they practiced hard, their victory in the upcoming tournament is _______ guaranteed.",
        "options": ["by no means", "in conflict with", "in the process of", "with open arms"],
        "correct": "by no means",
        "hint": "💡 ニュアンスヒント:\n彼らは猛練習したものの、次のトーナメントでの勝利は「決して（まったく）」保証されていません。",
        "explanation": "【正解】by no means\n\n【日本語解説】\n努力はしたが結果が「決して100%保証されたものではない（by no means guaranteed）」という強い完全否定を導くため、これが正解です。\n\n【英語解説】\n'By no means' is used as a strong way of saying 'not at all' or 'not in any way'."
    },
    {
        "id": "eiken_pre1_fill_in_in_conflict_with_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The witness's statements in court were _______ the evidence presented by the police.",
        "options": ["in conflict with", "in the process of", "with open arms", "out of hand"],
        "correct": "in conflict with",
        "hint": "💡 ニュアンスヒント:\n法廷での証人の証言は、警察によって提示された証拠「と矛盾して（衝突して）」いました。",
        "explanation": "【正解】in conflict with\n\n【日本語解説】\n証人の言うことと、警察の客観的証拠（evidence）が一致せず、「真っ向から対立して、矛盾している（in conflict with）」ことを表すため、これが正解です。\n\n【英語解説】\n'In conflict with' means incompatible, clashing, or in direct opposition to other facts or statements."
    },
    {
        "id": "eiken_pre1_fill_in_in_the_process_of_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The local government is currently _______ building a new bypass road to ease traffic.",
        "options": ["in the process of", "with open arms", "out of hand", "at a loss"],
        "correct": "in the process of",
        "hint": "💡 ニュアンスヒント:\n地方政府は現在、渋滞を緩和するための新しいバイパス道路を建設している「過程（最中）」にあります。",
        "explanation": "【正解】in the process of\n\n【日本語解説】\nバイパス道路の建設（building）という大きなプロジェクトの「真っ只中、進行過程（in the process of）」であることを表すため、これが正解です。\n\n【英語解説】\n'In the process of' indicates that a prolonged or systematic physical action is actively being performed."
    },
    {
        "id": "eiken_pre1_fill_in_with_open_arms_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The warm-hearted locals welcomed the tourists _______, offering them food and lodging.",
        "options": ["with open arms", "out of hand", "at a loss", "in short supply"],
        "correct": "with open arms",
        "hint": "💡 ニュアンスヒント:\n心優しい地元住民たちは、観光客を「大歓迎で（温かく）」迎え入れ、食べ物と宿泊場所を提供しました。",
        "explanation": "【正解】with open arms\n\n【日本語解説】\n食べ物や宿を提供する（offering food and lodging）ほど、観光客を「両手を広げて、大歓迎で（with open arms）」もてなしたという文脈から、これが正解です。\n\n【英語解説】\n'With open arms' means with great warmth, enthusiasm, and hospitality."
    },
    {
        "id": "eiken_pre1_fill_in_out_of_hand_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The committee dismissed the radical proposal _______, without even reading the details.",
        "options": ["out of hand", "at a loss", "in short supply", "in retrospect"],
        "correct": "out of hand",
        "hint": "💡 ニュアンスヒント:\n委員会は、詳細を読みもしないで、その過激な提案を「即座に（一蹴して）」却下しました。",
        "explanation": "【正解】out of hand\n\n【日本語解説】\n「中身を読みもしないで（without even reading）」すぐに却下した（dismissed）という決定の早さと極端さを表す、「即刻、即座に、議論の余地なく（out of hand）」が正解です。\n\n【英語解説】\n'Out of hand' means immediately and without consultative discussion or delay, matching the action of instant dismissal."
    },
    {
        "id": "eiken_pre1_fill_in_at_a_loss_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The computer system crashed unexpectedly, leaving the IT engineers _______ as to the cause.",
        "options": ["at a loss", "in short supply", "in retrospect", "in collaboration with"],
        "correct": "at a loss",
        "hint": "💡 ニュアンスヒント:\nコンピュータシステムが予期せずクラッシュし、IT技術者たちは原因について「途方に暮れて（困惑して）」いました。",
        "explanation": "【正解】at a loss\n\n【日本語解説】\n突然のトラブルの「原因について、どうしてよいか分からず困惑して、途方に暮れる（at a loss as to）」という状態を指すため、これが正解です。\n\n【英語解説】\n'At a loss' indicates a state of confusion, bewilderment, or inability to determine the next course of action."
    },
    {
        "id": "eiken_pre1_fill_in_in_short_supply_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "During the war, fuel and daily medical goods were _______ in the besieged city.",
        "options": ["in short supply", "in retrospect", "in collaboration with", "on the assumption that"],
        "correct": "in short supply",
        "hint": "💡 ニュアンスヒント:\n戦争中、包囲された都市では燃料や日常的な医療物資が「不足して（品薄で）」いました。",
        "explanation": "【正解】in short supply\n\n:// 【日本語解説】\n戦争・包囲（war / besieged）という過酷な物資供給の遮断環境において、生活物資が「致命的に不足している（in short supply）」という状況を表すため、これが正解です。\n\n【英語解説】\n'In short supply' means scarce, scarce, or only available in very small, insufficient quantities."
    },
    {
        "id": "eiken_pre1_fill_in_in_retrospect_5",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "_______, I realize that choosing to study abroad was the best decision of my youth.",
        "options": ["In retrospect", "In collaboration with", "On the assumption that", "With the exception of"],
        "correct": "In retrospect",
        "hint": "💡 ニュアンスヒント:\n「振り返ってみると（今にして思えば）」、留学することを選択したことは私の青春における最良の決定であったと実感します。",
        "explanation": "【正解】In retrospect\n\n【日本語解説】\n文頭で用いられ、過去（study abroad = 留学）の選択肢を現在の視点から「回顧して、振り返って見てみると（In retrospect）」、良い決定だったと分析しているため、これが正解です。\n\n【英語解説】\n'In retrospect' is a transitional phrase used to review or contemplate past events with the advantage of hindsight."
    }
];

function main() {
    let fileContent = fs.readFileSync(targetFilePath, 'utf8');

    // 1. eiken_pre1_vocab_questions の末尾に追記する
    // eiken_pre1_vocab_questions の最後のIDは "id": "eiken_pre1_vocab_behind_the_scenes_4" です。
    const vocabAnchor = `"id": "eiken_pre1_vocab_behind_the_scenes_4"`;
    if (!fileContent.includes(vocabAnchor)) {
        console.error('ERROR: Vocab anchor behind_the_scenes_4 not found');
        process.exit(1);
    }
    const vocabAnchorIndex = fileContent.indexOf(vocabAnchor);
    const vocabSub = fileContent.substring(vocabAnchorIndex);
    const vocabClosingBraceIndex = vocabSub.indexOf('\n    }');
    if (vocabClosingBraceIndex === -1) {
        console.error('ERROR: Vocab closing brace not found');
        process.exit(1);
    }
    const absoluteVocabClosingIndex = vocabAnchorIndex + vocabClosingBraceIndex + 6;

    // === 新旧両配列を concat して全50問のvocabデータを作成 ===
    const allNewVocabQuestions = newVocabQuestions.concat(remainingVocabQuestions);

    let vocabAppend = ',\n' + allNewVocabQuestions.map(q => {
        return `    {\n        "id": "${q.id}",\n        "type": "${q.type}",\n        "mode": "${q.mode}",\n        "examSection": "${q.examSection}",\n        "taskLabel": "${q.taskLabel}",\n        "question": ${JSON.stringify(q.question)},\n        "options": ${JSON.stringify(q.options)},\n        "correct": ${JSON.stringify(q.correct)},\n        "hint": ${JSON.stringify(q.hint)},\n        "explanation": ${JSON.stringify(q.explanation)}\n    }`;
    }).join(',\n');

    // まず vocab 配列に追記
    fileContent = fileContent.substring(0, absoluteVocabClosingIndex) + vocabAppend + fileContent.substring(absoluteVocabClosingIndex);

    // 2. eiken_pre1_fill_in_blank_questions の末尾に追記する
    // eiken_pre1_fill_in_blank_questions の最後のIDは "id": "eiken_pre1_fill_in_behind_the_scenes_4" です。
    const fillAnchor = `"id": "eiken_pre1_fill_in_behind_the_scenes_4"`;
    if (!fileContent.includes(fillAnchor)) {
        console.error('ERROR: Fill anchor behind_the_scenes_4 not found');
        process.exit(1);
    }
    const fillAnchorIndex = fileContent.indexOf(fillAnchor);
    const fillSub = fileContent.substring(fillAnchorIndex);
    const fillClosingBraceIndex = fillSub.indexOf('\n    }');
    if (fillClosingBraceIndex === -1) {
        console.error('ERROR: Fill closing brace not found');
        process.exit(1);
    }
    const absoluteFillClosingIndex = fillAnchorIndex + fillClosingBraceIndex + 6;

    // === 新旧両配列を concat して全50問のfillデータを作成 ===
    const allNewFillQuestions = newFillInQuestions.concat(remainingFillInQuestions);

    let fillAppend = ',\n' + allNewFillQuestions.map(q => {
        return `    {\n        "id": "${q.id}",\n        "type": "${q.type}",\n        "mode": "${q.mode}",\n        "examSection": "${q.examSection}",\n        "taskLabel": "${q.taskLabel}",\n        "question": ${JSON.stringify(q.question)},\n        "options": ${JSON.stringify(q.options)},\n        "correct": ${JSON.stringify(q.correct)},\n        "hint": ${JSON.stringify(q.hint)},\n        "explanation": ${JSON.stringify(q.explanation)}\n    }`;
    }).join(',\n');

    // fill_in 配列に追記
    fileContent = fileContent.substring(0, absoluteFillClosingIndex) + fillAppend + fileContent.substring(absoluteFillClosingIndex);

    fs.writeFileSync(targetFilePath, fileContent, 'utf8');
    console.log('Successfully compiled and merged 50 vocab and 50 fill-in-blank questions (Phase 7) into vocab_units.js!');
}

main();
