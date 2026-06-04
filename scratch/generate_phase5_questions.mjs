import fs from 'fs';

const targetFilePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_pre1/vocab_units.js';

// === Phase 5 Vocab Questions (前半25選 - 抽象概念語) ===
const newVocabQuestions = [
    {
        "id": "eiken_pre1_vocab_validity_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "validity",
        "options": ["妥当性、有効性、信頼性", "虚偽性、不確実さ", "単純さ、明快さ", "独創性、新奇さ"],
        "correct": "妥当性、有効性、信頼性",
        "hint": "💡 品詞: noun (名詞) / 頭文字: vで始まる8文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】妥当性、有効性、信頼性\n【例文】The scientists questioned the validity of the initial test results.\n【訳】科学者たちは、最初のテスト結果の妥当性に疑問を呈した。\n\n💡【プロのアドバイス】\n論理、主張、研究結果などが「論理的に正しいこと」や「法的に有効であること」を指す最重要名詞です。形容詞形は `valid`（妥当な、有効な）です。"
    },
    {
        "id": "eiken_pre1_vocab_sanction_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "sanction",
        "options": ["（公式な）制裁、認可、承認", "非難、批判", "援助、助成金", "妥協、和解"],
        "correct": "（公式な）制裁、認可、承認",
        "hint": "💡 品詞: noun (名詞) / 頭文字: sで始まる8文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】（公式な）制裁、認可、承認\n【例文】The UN imposed economic sanctions on the nation to halt the conflict.\n【訳】国連は、紛争を停止させるためにその国に対して経済制裁を課した。\n\n💡【プロのアドバイス】\n文脈によって「（国際法違反などに対する）制裁」という意味と、「公式な認可・承認」という真逆の２つの意味を持つ多義語です。英検では特に複数形の `sanctions` で「経済制裁」という意味で時事英語長文に頻出します。"
    },
    {
        "id": "eiken_pre1_vocab_paradox_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "paradox",
        "options": ["逆説、パラドックス、矛盾した事実", "正論、明白な事実", "類似、一致", "推測、仮説"],
        "correct": "逆説、パラドックス、矛盾した事実",
        "hint": "💡 品詞: noun (名詞) / 頭文字: pで始まる7文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】逆説、パラドックス、矛盾しているように見えて実は正しい説・事実\n【例文】It is a paradox that some of the poorest countries are rich in natural resources.\n【訳】最も貧しい国のいくつかが天然資源に恵まれているということは、一種のパラドックスである。\n\n💡【プロのアドバイス】\n一見すると自己矛盾しているように思えるが、深く考えると真理を突いている事象や言説を指します。社会論説文の導入などで好んで用いられるワードです。"
    },
    {
        "id": "eiken_pre1_vocab_implication_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "implication",
        "options": ["（予想される）影響、含み、暗示", "原因、直接の要因", "単純化、明瞭さ", "解決策、処方箋"],
        "correct": "（予想される）影響、含み、暗示",
        "hint": "💡 品詞: noun (名詞) / 頭文字: iで始まる11文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】（将来予想される）影響、結果、含み、暗示\n【例文】The rise in interest rates has serious implications for homebuyers.\n【訳】金利の上昇は、住宅購入者にとって重大な影響（含み）を持つ。\n\n💡【プロのアドバイス】\n動詞 `imply`（〜を暗に示す、含む）の名詞形で、単に「暗示」だけでなく、ある決定や出来事が将来及ぼす「重大な影響・結果（通常は複数形 implications）」という意味で非常によく使われます。"
    },
    {
        "id": "eiken_pre1_vocab_premise_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "premise",
        "options": ["前提、仮定、根拠", "結論、結末", "例外、反論", "結果、成果"],
        "correct": "前提、仮定、根拠",
        "hint": "💡 品詞: noun (名詞) / 頭文字: pで始まる7文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】前提、仮定、議論の根拠\n【例文】The entire argument is based on a false premise.\n【訳】その議論全体が、誤った前提に基づいている。\n\n💡【プロのアドバイス】\n推論を行う際の出発点となる「仮定・前提条件」を指します。論文や討論のトピックで極めて重要な学術単語です。なお、複数形 `premises` になると「店舗、敷地」という意味になるため、合わせて覚えておきましょう。"
    },
    {
        "id": "eiken_pre1_vocab_hypothesis_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "hypothesis",
        "options": ["仮説、仮定", "実証、確立された事実", "偏見、先入観", "分析、統計データ"],
        "correct": "仮説、仮定",
        "hint": "💡 品詞: noun (名詞) / 頭文字: hで始まる10文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】仮説、仮定\n【例文】The researchers conducted an experiment to test their hypothesis.\n【訳】研究者たちは、自分たちの仮説を検証するために実験を行った。\n\n💡【プロのアドバイス】\n科学研究において、実験や観察によって検証されるべき「一時的な仮定・仮説」を指します。複数形は `hypotheses` となり、発音とスペルが変化する点に注意してください。"
    },
    {
        "id": "eiken_pre1_vocab_empirical_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "empirical",
        "options": ["経験的な、実証的な、実験に基づいた", "理論上の、架空の", "一時的な、ささいな", "直感的な、本能的な"],
        "correct": "経験的な、実証的な、実験に基づいた",
        "hint": "💡 品詞: adjective (形容詞) / 頭文字: eで始まる9文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】経験的な、実証的な、実験や観察に基づいた\n【例文】There is no empirical evidence to support the claim that ghosts exist.\n【訳】幽霊が存在するという主張を裏付ける実証的な証拠は存在しない。\n\n💡【プロのアドバイス】\n単なる直感や純粋理論ではなく、実際のデータ、観察、実験などの「目に見える実証結果に基づいている」状態を指します。'empirical evidence'（実証的証拠）というコロケーションはアカデミック長文の超定番です。"
    },
    {
        "id": "eiken_pre1_vocab_contradiction_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "contradiction",
        "options": ["矛盾、不一致、反論", "調和、一致、同意", "詳細、精緻さ", "説明、釈明"],
        "correct": "矛盾、不一致、反論",
        "hint": "💡 品詞: noun (名詞) / contra-（逆）を含む13文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】矛盾、不一致、反対の主張\n【例文】There is a direct contradiction between the two witness statements.\n【訳】2つの目撃証言の間には、直接的な矛盾が存在する。\n\n💡【プロのアドバイス】\n動詞 `contradict`（〜と矛盾する、〜を否定する）の名詞形です。2つの主張や事実が相容れず、食い違っている状態を表します。"
    },
    {
        "id": "eiken_pre1_vocab_analogy_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "analogy",
        "options": ["類推、アナロジー、類似性", "相違点、格差", "誇張、過大評価", "定義、明確さ"],
        "correct": "類推、アナロジー、類似性",
        "hint": "💡 品詞: noun (名詞) / 頭文字: aで始まる7文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】類推、アナロジー、類似性\n【例文】He drew an analogy between the human brain and a computer.\n【訳】彼は、人間の脳とコンピュータの間の類似性を指摘した（類推を行った）。\n\n💡【プロのアドバイス】\nある複雑な事象を説明するために、それとよく似た別の分かりやすい事象にたとえること、あるいはその「類似性」そのものを指します。'draw an analogy'（たとえる、類推する）という表現がよく出題されます。"
    },
    {
        "id": "eiken_pre1_vocab_scrutiny_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "scrutiny",
        "options": ["精密な調査、徹底的な吟味", "大雑把な概観、無視", "賛辞、好意的な評価", "誤解、偏見"],
        "correct": "精密な調査、徹底的な吟味",
        "hint": "💡 品詞: noun (名詞) / 頭文字: sで始まる8文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】精密な調査、徹底的な吟味、厳密な監視\n【例文】The government's new policy has come under close public scrutiny.\n【訳】政府の新しい政策は、国民の厳格な監視（綿密な吟味）にさらされている。\n\n💡【プロのアドバイス】\n動詞 `scrutinize`（〜を綿密に調査する）の名詞形です。ただの調査ではなく、欠陥や不正がないか隅々まで「非常に注意深くチェックする」というニュアンスを含みます。'come under scrutiny'（精査の対象になる）は頻出表現です。"
    },
    {
        "id": "eiken_pre1_vocab_bias_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "bias",
        "options": ["偏見、先入観、バイアス", "客観性、公平さ", "無関心、冷淡さ", "知性、論理的思考"],
        "correct": "偏見、先入観、バイアス",
        "hint": "💡 品詞: noun (名詞) / 頭文字: bで始まる4文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】偏見、先入観、公平さを欠いた傾向\n【例文】The reporter was accused of showing political bias in his articles.\n【訳】その記者は、記事の中で政治的な偏見を示したとして非難された。\n\n💡【プロのアドバイス】\n特定の立場や考え方に偏り、客観的な判断ができなくなっている状態やその偏見を指します。科学、心理学、社会問題などの長文で最重要ワードの1つです。"
    },
    {
        "id": "eiken_pre1_vocab_deficit_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "deficit",
        "options": ["赤字、不足、欠損", "黒字、余剰、利益", "貯蓄、資産", "投資、出資金"],
        "correct": "赤字、不足、欠損",
        "hint": "💡 品詞: noun (名詞) / 頭文字: dで始まる7文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】赤字、不足額、欠損\n【例文】The country is struggling to reduce its massive trade deficit.\n【訳】その国は、膨大な貿易赤字を削減するのに苦戦している。\n\n💡【プロのアドバイス】\n支出が収入を上回る「赤字（特に国家財政や貿易など）」や、必要な資源や能力の「不足・欠乏」を指します。対義語は `surplus`（黒字、余剰）です。"
    },
    {
        "id": "eiken_pre1_vocab_surplus_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "surplus",
        "options": ["余剰、黒字、過剰", "不足、赤字、欠乏", "需要、消費", "税金、関税"],
        "correct": "余剰、黒字、過剰",
        "hint": "💡 品詞: noun (名詞) / 頭文字: sで始まる7文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】余剰、黒字、残り物\n【例文】The warm winter resulted in a surplus of heating oil.\n【訳】暖冬の結果、暖房用オイルの余剰が生じた。\n\n💡【プロのアドバイス】\n必要とされる量を超えて「余っている状態・数量」や、財政の「黒字」を意味します。対義語は `deficit` です。"
    },
    {
        "id": "eiken_pre1_vocab_friction_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "friction",
        "options": ["（意見の）摩擦、不和、抵抗", "調和、協調、友情", "発展、進歩、開拓", "孤立、孤独"],
        "correct": "（意見の）摩擦、不和、抵抗",
        "hint": "💡 品詞: noun (名詞) / 頭文字: fで始まる8文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】（人や組織間の意見の）摩擦、不和、物理的な摩擦\n【例文】The disagreement created a lot of friction between the two business partners.\n【訳】その不一致は、2人のビジネスパートナーの間に多くの摩擦（不和）を生み出した。\n\n💡【プロのアドバイス】\n物理的な「摩擦・こすれ合い」という第一義から転じて、人間関係や国際関係における「衝突、不和、対立」という意味で非常によく用いられます。"
    },
    {
        "id": "eiken_pre1_vocab_autonomy_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "autonomy",
        "options": ["自主性、自治権、自律", "依存、従属", "支配、抑圧", "不安定、混乱"],
        "correct": "自主性、自治権、自律",
        "hint": "💡 品詞: noun (名詞) / auto-（自己）を含む8文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】自主性、自律、自治権\n【例文】The regional government demanded greater autonomy from the central state.\n【訳】地方政府は、中央政府からのより大きな自治権を要求した。\n\n💡【プロのアドバイス】\nauto-（自分自身で）＋ nomy（支配・規則）から成り、他者から指示されることなく、自らの意思で行動や決定を行う権利・状態を指します。"
    },
    {
        "id": "eiken_pre1_vocab_alienation_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "alienation",
        "options": ["疎外感、遠ざけること", "親密さ、友情", "参加、統合、包含", "貢献、自己犠牲"],
        "correct": "疎外感、遠ざけること",
        "hint": "💡 品詞: noun (名詞) / alienに関連する10文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】疎外感、仲間外れにされている感覚、遠ざけること\n【例文】Unemployment can lead to feelings of social alienation among young people.\n【訳】失業は、若者の間に社会的疎外感をもたらす可能性がある。\n\n💡【プロのアドバイス】\nalien（外国人、異質なもの）の動詞形 alienate（〜を遠ざける、疎外する）の名詞形で、周囲の社会やグループから孤立して「なじめない、弾き出されている」と感じる状態を指します。"
    },
    {
        "id": "eiken_pre1_vocab_distortion_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "distortion",
        "options": ["（事実の）歪曲、ゆがみ", "正確さ、忠実さ", "証明、裏付け", "修復、改善"],
        "correct": "（事実の）歪曲、ゆがみ",
        "hint": "💡 品詞: noun (名詞) / 頭文字: dで始まる10文字 of 単語",
        "explanation": "【品詞】noun (名詞)\n【意味】（事実や情報の）歪曲、ねじ曲げること、物理的な歪み\n【例文】The politician accused the media of a deliberate distortion of the facts.\n【訳】その政治家は、メディアが意図的に事実を歪曲したとして非難した。\n\n💡【プロのアドバイス】\n動詞 `distort`（〜を歪める、ねじ曲げる）の名詞形です。客観的な事実や真実を、不正確に（あるいは偏った意図で）伝達することを指します。"
    },
    {
        "id": "eiken_pre1_vocab_subsidy_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "subsidy",
        "options": ["補助金、助成金", "税金、関税", "罰金、違約金", "負債、借金"],
        "correct": "補助金、助成金",
        "hint": "💡 品詞: noun (名詞) / 頭文字: sで始まる7文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】（政府などが支給する）補助金、助成金\n【例文】The government provides subsidies for farmers to support domestic agriculture.\n【訳】政府は、国内農業を保護するために農家へ補助金を提供している。\n\n💡【プロのアドバイス】\n特定の産業や研究、社会活動などを奨励・支援するために、国や地方自治体が支給する返済不要の財政援助資金を指します。環境・農業トピックの頻出語です。動詞形は `subsidize`（〜に補助金を出す）です。"
    },
    {
        "id": "eiken_pre1_vocab_incentive_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "incentive",
        "options": ["（行動を促す）動機、インセンティブ、刺激", "障害、妨げ、インヒビター", "結果、結末", "義務、強制力"],
        "correct": "（行動を促す）動機、インセンティブ、刺激",
        "hint": "💡 品詞: noun (名詞) / 頭文字: iで始まる9文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】（行動を起こさせるような）動機、励み、インセンティブ\n【例文】The company offered financial incentives to employees who met their sales targets.\n【訳】企業は、売上目標を達成した従業員に対して金銭的なインセンティブ（報奨金）を提供した。\n\n💡【プロのアドバイス】\n人がやる気を出して行動するきっかけとなる「モチベーションの源、魅力的な見返り」を指す、ビジネスや社会行動学の最重要用語です。"
    },
    {
        "id": "eiken_pre1_vocab_infrastructure_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "infrastructure",
        "options": ["社会的基盤、インフラ、下部構造", "自然環境、野生地帯", "上部組織、経営陣", "個人の資産、貯蓄"],
        "correct": "社会的基盤、インフラ、下部構造",
        "hint": "💡 品詞: noun (名詞) / infra-（下部）を含む14文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】社会的基盤、インフラ（道路、鉄道、水道など）\n【例文】Developing nations need heavy investments to improve their basic infrastructure.\n【訳】開発途上国は、基本的な社会インフラを改善するために多大な投資を必要としている。\n\n💡【プロのアドバイス】\ninfra-（下に）＋ structure（構造）から成り、社会や経済活動が成り立つために不可欠な「公共の物理的土台（道路、電力網、通信設備など）」を指します。"
    },
    {
        "id": "eiken_pre1_vocab_criterion_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "criterion",
        "options": ["基準、評価尺度、規範", "結果、結末", "逸話、エピソード", "偏見、バイアス"],
        "correct": "基準、評価尺度、規範",
        "hint": "💡 品詞: noun (名詞) / 複数形はcriteriaとなる9文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】（判断や選択の）基準、評価尺度\n【例文】Academic achievement is the main criterion for admission to this university.\n【訳】学業成績が、この大学への入学許可における主要な基準である。\n\n💡【プロのアドバイス】\n何かを評価したり決定したりする際の「物差し・判断基準」を指します。単数形が `criterion` で、複数形は `criteria` になります。英検の本番長文では複数形の `criteria` で出ることが非常に多いです。"
    },
    {
        "id": "eiken_pre1_vocab_advocacy_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "advocacy",
        "options": ["擁護、支持、弁護", "非難、告発、糾弾", "無視、無関心", "妥協、和解"],
        "correct": "擁護、支持、弁護",
        "hint": "💡 品詞: noun (名詞) / 頭文字: aで始まる8文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】（理念や弱者に対する）擁護、支持、運動\n【例文】She is well known for her lifelong advocacy of children's rights.\n【訳】彼女は、子供の権利に対する生涯にわたる擁護活動でよく知られている。\n\n💡【プロのアドバイス】\n社会的な弱者の権利を守ることや、特定の理念（環境保護、人権推進など）を公に「強く支持・推進する活動」を指します。動詞形は `advocate` です。"
    },
    {
        "id": "eiken_pre1_vocab_complacency_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "complacency",
        "options": ["自己満足、油断、現状への甘んじ", "向上心、野心", "不安、焦燥感", "謙虚さ、謙遜"],
        "correct": "自己満足、油断、現状への甘んじ",
        "hint": "💡 品詞: noun (名詞) / 頭文字: cで始まる11文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】自己満足、悦に入ること、現状への甘んじ（それによる油断）\n【例文】We cannot afford any complacency in our efforts to prevent cyberattacks.\n【訳】サイバー攻撃を防ぐ取り組みにおいて、いかなる自己満足（油断）も許されない。\n\n💡【プロのアドバイス】\n現在の成功や安定に満足してしまい、将来の危険に対する警戒を怠っている「好ましくない油断状態」を表す名詞です。形容詞形は `complacent`（自己満足した、油断した）です。"
    },
    {
        "id": "eiken_pre1_vocab_paradigm_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "paradigm",
        "options": ["理論的枠組み、パラダイム、典型的な例", "例外、特異点", "混沌、無秩序", "古風、過去の慣習"],
        "correct": "理論的枠組み、パラダイム、典型的な例",
        "hint": "💡 品詞: noun (名詞) / gを含むが発音しない8文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】（ある時代の支配的な）考え方・理論的枠組み、パラダイム、典型的な例\n【例文】The internet caused a massive paradigm shift in how we communicate.\n【訳】インターネットは、私たちのコミュニケーション方法において巨大なパラダイムシフト（認識の枠組みの劇的変化）を引き起こした。\n\n💡【プロのアドバイス】\n特定の時代や分野における「物事の捉え方や理論の支配的な枠組み・手本」を指します。'paradigm shift'（パラダイムシフト：価値観や捉え方の劇的転換）という表現は超頻出です。"
    },
    {
        "id": "eiken_pre1_vocab_dilemma_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "dilemma",
        "options": ["ジレンマ、板挟み、窮地", "解決策、活路", "決断力、明快さ", "好機、チャンス"],
        "correct": "ジレンマ、板挟み、窮地",
        "hint": "💡 品詞: noun (名詞) / 頭文字: dで始まる7文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】ジレンマ、板挟み、どちらを選んでも不満足な二者択一の窮地\n【例文】The manager faced a difficult dilemma of whether to cut costs or maintain quality.\n【訳】マネージャーは、コストを削減すべきか品質を維持すべきかという難しいジレンマに直面した。\n\n💡【プロのアドバイス】\n2つの選択肢（di- は「2」を意味する接頭辞）のどちらを選んでも何らかの望ましくない結果が待っているという、精神的・論理的な板挟み状態を指します。"
    }
];

// === Phase 5 Vocab Questions (後半25選 - 難動詞) ===
const remainingVocabQuestions = [
    {
        "id": "eiken_pre1_vocab_accommodate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "accommodate",
        "options": ["〜を収容する、〜に適応させる、もてなす", "〜を排除する、追い出す", "〜を妨げる、邪魔する", "〜を非難する、告発する"],
        "correct": "〜を収容する、〜に適応させる、もてなす",
        "hint": "💡 品詞: verb (動詞) / mとdが重なる11文字の動詞",
        "explanation": "【品詞】verb (動詞)\n【意味】（建物の容量が）〜を収容できる、（要求などに）適応する、もてなす\n【例文】The new hotel can accommodate up to five hundred guests.\n【訳】その新しいホテルは、最大500名のゲストを収容することができる。\n\n💡【プロのアドバイス】\n「人や荷物を収容する（house）」という意味に加え、「（他人の要望などに）順応する・合わせる（adapt）」という多義的で非常に知的な動詞です。"
    },
    {
        "id": "eiken_pre1_vocab_advocate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "advocate",
        "options": ["〜を主張する、擁護する", "〜を反対する、批判する", "〜を無視する、見落とす", "〜を抑制する、抑える"],
        "correct": "〜を主張する、擁護する",
        "hint": "💡 品詞: verb (動詞) / 頭文字: aで始まる8文字の動詞",
        "explanation": "【品詞】verb (動詞)\n【意味】（理念や政策などを公に）主張する、擁護する、支持する\n【例文】The organization advocates reform of the tax system.\n【訳】その団体は、税制度の改革を公に主張している。\n\n💡【プロのアドバイス】\n名詞（支持者・擁護者）と同形ですが、動詞としては「（特定の正義やアイデアを）強く支持して世に訴える」というフォーマルな表現です。対義語は `oppose` です。"
    },
    {
        "id": "eiken_pre1_vocab_anticipate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "anticipate",
        "options": ["〜を予期する、期待して待つ", "〜を後悔する、悔やむ", "〜を忘れる、失念する", "〜を否定する、拒絶する"],
        "correct": "〜を予期する、期待して待つ",
        "hint": "💡 品詞: verb (動詞) / anti-（前もって）を含む10文字の動詞",
        "explanation": "【品詞】verb (動詞)\n【意味】〜を予期する、予想して準備する、楽しみに待つ\n【例文】We anticipate that sales will improve significantly next quarter.\n【訳】私たちは、来四半期に売上が大幅に向上すると予期している。\n\n💡【プロのアドバイス】\n単に「予測する（expect）」だけでなく、「前もって楽しみに待つ」あるいは「先回りして準備する」という積極的なニュアンスを含む動詞です。名詞形は `anticipation` です。"
    },
    {
        "id": "eiken_pre1_vocab_collaborate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "collaborate",
        "options": ["協力する、共同で行う", "対立する、競争する", "孤立する、単独で行う", "退却する、避ける"],
        "correct": "協力する、共同で行う",
        "hint": "💡 品詞: verb (動詞) / co-（共同）を含む11文字の自動詞",
        "explanation": "【品詞】verb (動詞)\n【意味】（共通の目標のために他者と）協力する、共同研究する\n【例文】Researchers from both countries collaborated on the vaccine project.\n【訳】両国の研究者たちが、そのワクチンプロジェクトで共同作業（協力）を行った。\n\n💡【プロのアドバイス】\n`collaborate with 人 on 物`（人と物について協力する）の形で使われる自動詞です。名詞形は `collaboration` です。"
    },
    {
        "id": "eiken_pre1_vocab_compensate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "compensate",
        "options": ["〜を補償する、埋め合わせる", "〜を奪う、没収する", "〜を浪費する、無駄にする", "〜を要求する、請求する"],
        "correct": "〜を補償する、埋め合わせる",
        "hint": "💡 品詞: verb (動詞) / forを伴うことが多い10文字の動詞",
        "explanation": "【品詞】verb (動詞)\n【意味】〜に補償する、払い戻す、（損害などの）埋め合わせをする\n【例文】The airline compensated the passengers for the long delay.\n【訳】航空会社は、長時間の遅延に対して乗客に補償（埋め合わせ）をした。\n\n💡【プロのアドバイス】\n`compensate A for B`（Aに対してBの埋め合わせをする）という表現で頻出します。欠点や損失を補ってバランスを取るという知的な動詞です。名詞形は `compensation` です。"
    },
    {
        "id": "eiken_pre1_vocab_constrain_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "constrain",
        "options": ["〜を強いる、抑制する、束縛する", "〜を解放する、自由にする", "〜を奨励する、促す", "〜を許可する、認める"],
        "correct": "〜を強いる、抑制する、束縛する",
        "hint": "💡 品詞: verb (動詞) / 頭文字: cで始まる9文字の動詞",
        "explanation": "【品詞】verb (動詞)\n【意味】〜を強いる、無理やりさせる、抑制・制限する\n【例文】Financial problems constrained the company's ability to expand.\n【訳】資金問題が、企業の拡大能力を制約（抑制）した。\n\n💡【プロのアドバイス】\n物理的あるいはルール的な限界によって、行動を「厳しく制限する、不自由にさせる」状態を指します。名詞形は `constraint`（制約条件、束縛）です。"
    },
    {
        "id": "eiken_pre1_vocab_coordinate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "coordinate",
        "options": ["〜を調整する、まとめる、連携させる", "〜を混乱させる、分裂させる", "〜を無視する、放置する", "〜を非難する、反対する"],
        "correct": "〜を調整する、まとめる、連携させる",
        "hint": "💡 品詞: verb (動詞) / co-（共に）から始まる10文字の動詞",
        "explanation": "【品詞】verb (動詞)\n【意味】〜を調整する、まとめる、うまく連携させる\n【例文】The charity group coordinated the rescue efforts during the flood.\n【訳】その慈善団体は、洪水時の救助活動を調整した（まとめた）。\n\n💡【プロのアドバイス】\nバラバラになりがちな複数の人々や活動を調和させ、効率的に機能するように「調整する、組織化する」という重要語です。名詞形は `coordination` です。"
    },
    {
        "id": "eiken_pre1_vocab_demonstrate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "demonstrate",
        "options": ["〜を実証する、論理的に説明する", "〜を隠蔽する、否定する", "〜を仮定する、空想する", "〜を疑う、不審に思う"],
        "correct": "〜を実証する、論理的に説明する",
        "hint": "💡 品詞: verb (動詞) / 頭文字: dで始まる11文字の動詞",
        "explanation": "【品詞】verb (動詞)\n【意味】（事実や実験によって）〜を実証する、明らかに証明する、操作説明する\n【例文】The study demonstrated a clear link between exercise and mental health.\n【訳】その研究は、運動とメンタルヘルスの間の明確な関連性を実証した。\n\n💡【プロのアドバイス】\nデモ（抗議行進）の意味もありますが、学術英語では「証拠や論理に基づいて真実であることを明確に証明する（show clearly / prove）」という意味で頻出します。"
    },
    {
        "id": "eiken_pre1_vocab_diminish_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "diminish",
        "options": ["〜を減少させる、衰えさせる、減らす", "〜を増加させる、高める", "〜を維持する、守る", "〜を延長する、長引かせる"],
        "correct": "〜を減少させる、衰えさせる、減らす",
        "hint": "💡 品詞: verb (動詞) / mini-（小さい）を含む8文字の動詞",
        "explanation": "【品詞】verb (動詞)\n【意味】（規模や価値などが）減少する、〜を減らす、衰えさせる\n【例文】The supply of clean water will diminish if the drought continues.\n【訳】干ばつが続けば、清潔な水の供給は減少するだろう。\n\n💡【プロのアドバイス】\nサイズや重要性が徐々に「小さく・弱くなる（decrease / shrink）」ことを意味します。受動態でも自動詞としても広く用いられます。"
    },
    {
        "id": "eiken_pre1_vocab_eliminate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "eliminate",
        "options": ["〜を排除する、取り除く、抹消する", "〜を導入する、採用する", "〜を維持する、保護する", "〜を修復する、改善する"],
        "correct": "〜を排除する、取り除く、抹消する",
        "hint": "💡 品詞: verb (動詞) / 頭文字: eで始まる9文字の動詞",
        "explanation": "【品詞】verb (動詞)\n【意味】（不要なものや競争相手を）排除する、完全に除去する\n【例文】The new software is designed to eliminate security vulnerabilities.\n【訳】その新しいソフトウェアは、セキュリティ上の脆弱性を排除するように設計されている。\n\n💡【プロのアドバイス】\n単に隠すのではなく、根本から完全に「取り除く・消し去る（remove / get rid of）」という意味の強力な動詞です。名詞形は `elimination` です。"
    },
    {
        "id": "eiken_pre1_vocab_evaluate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "evaluate",
        "options": ["〜を評価する、査定する、価値を見極める", "〜を過小評価する、無視する", "〜を捏造する、改ざんする", "〜を宣伝する、誇張する"],
        "correct": "〜を評価する、査定する、価値を見極める",
        "hint": "💡 品詞: verb (動詞) / value（価値）に関連する8文字の動詞",
        "explanation": "【品詞】verb (動詞)\n【意味】〜を評価する、査定する、性能や価値を慎重に見極める\n【例文】The teacher evaluated the students' essays based on original ideas.\n【訳】教師は、独創的なアイデアに基づいて生徒のエッセイを評価した。\n\n💡【プロのアドバイス】\nデータや成果の質、価値について、注意深く分析した上で客観的な「判定を下す」というニュアンスを含みます。名詞形は `evaluation` です。"
    },
    {
        "id": "eiken_pre1_vocab_facilitate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "facilitate",
        "options": ["〜を容易にする、円滑にする、促進する", "〜を妨害する、困難にする", "〜を遅らせる、引き延ばす", "〜を禁止する、法規制する"],
        "correct": "〜を容易にする、円滑にする、促進する",
        "hint": "💡 品詞: verb (動詞) / 頭文字: fで始まる10文字の動詞",
        "explanation": "【品詞】verb (動詞)\n【意味】（活動やプロセスなどを）容易にする、促進する、円滑に進める\n【例文】The new online system will facilitate communication among employees.\n【訳】新しいオンラインシステムは、従業員間のコミュニケーションを容易にする（円滑にする）。\n\n💡【プロのアドバイス】\n物事がスムーズに障害なく進むように「手助けする、促進する」という意味の、論説文で非常によく見かける洗練された動詞です。対義語は `hinder` や `impede` です。"
    },
    {
        "id": "eiken_pre1_vocab_fluctuate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "fluctuate",
        "options": ["変動する、上下する、不安定に動く", "固定される、安定する", "急上昇する、跳ね上がる", "徐々に減少する、減退する"],
        "correct": "変動する、上下する、不安定に動く",
        "hint": "💡 品詞: verb (動詞) / 頭文字: fで始まる9文字の自動詞",
        "explanation": "【品詞】verb (動詞)\n【意味】（価格や数値などが）変動する、不安定に上下する\n【例文】The price of fuel fluctuates daily depending on global demand.\n【訳】燃料の価格は、世界的な需要に応じて毎日変動する。\n\n💡【プロのアドバイス】\n一定のレベルにとどまらず、上がったり下がったり不規則に「波打つように動く（vary irregularly）」ことを指します。株価、気温、人気などの記述によく使われます。名詞形は `fluctuation` です。"
    },
    {
        "id": "eiken_pre1_vocab_formulate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "formulate",
        "options": ["〜を明確に表現する、策定する、作り出す", "〜を曖昧にする、混乱させる", "〜を破壊する、廃止する", "〜を拒否する、却下する"],
        "correct": "〜を明確に表現する、策定する、作り出す",
        "hint": "💡 品詞: verb (動詞) / formula（公式）に関連する9文字の動詞",
        "explanation": "【品詞】verb (動詞)\n【意味】（計画や意見を）明確に構築する、策定する、系統立てて作り出す\n【例文】The government is formulating a new policy to combat unemployment.\n【訳】政府は、失業対策のための新しい政策を策定している。\n\n💡【プロのアドバイス】\n考えや計画を論理的・組織的に「整理して具体的に形にする」というニュアンスを含みます。'formulate a plan/policy'（計画/政策を策定する）は頻出コロケーションです。"
    },
    {
        "id": "eiken_pre1_vocab_hinder_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "hinder",
        "options": ["〜を妨げる、邪魔する、遅らせる", "〜を助長する、促進する", "〜を許可する、容認する", "〜を模倣する、真似る"],
        "correct": "〜を妨げる、邪魔する、遅らせる",
        "hint": "💡 品詞: verb (動詞) / 頭文字: hで始まる6文字の動詞",
        "explanation": "【品詞】verb (動詞)\n【意味】〜を妨げる、邪魔する、遅らせる\n【例文】Bad weather conditions hindered the search and rescue operation.\n【訳】悪天候が、捜索救助活動を妨げた（阻んだ）。\n\n💡【プロのアドバイス】\n進行や発展に対して物理的・状況的な障害となり、「遅らせる、難しくさせる（hamper / obstruct）」ことを指します。対義語は `facilitate` です。名詞形は `hindrance` です。"
    },
    {
        "id": "eiken_pre1_vocab_integrate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "integrate",
        "options": ["〜を統合する、融合させる、仲間入りさせる", "〜を分離する、区別する", "〜を拒ぜつする、追放する", "〜を破壊する、解体する"],
        "correct": "〜を統合する、融合させる、仲間入りさせる",
        "hint": "💡 品詞: verb (動詞) / 頭文字: iで始まる9文字の動詞",
        "explanation": "【品詞】verb (動詞)\n【意味】〜を統合する、融合させる、（社会やグループへ）仲間入りさせる\n【例文】The immigrant students were quickly integrated into the school community.\n【訳】移民の生徒たちは、すぐに学校コミュニティへ統合された（馴染んだ）。\n\n💡【プロのアドバイス】\n異質なものをバラバラに分けるのではなく、有機的に結びつけて「一体化させる、溶け込ませる」という意味です。対義語は `segregate`（隔離する、差別する）です。名詞形は `integration` です。"
    },
    {
        "id": "eiken_pre1_vocab_manipulate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "manipulate",
        "options": ["〜を巧みに操る、改ざんする、操作する", "〜をあるがままにする、保護する", "〜を誤解する、見落とす", "〜を批判する、攻撃する"],
        "correct": "〜を巧みに操る、改ざんする、操作する",
        "hint": "💡 品詞: verb (動詞) / 頭文字: mで始まる10文字の動詞",
        "explanation": "【品詞】verb (動詞)\n【意味】（人や世論、機械を）巧みに操る、不正に操作・改ざんする\n【例文】The software developer manipulated the data to improve the software's test score.\n【訳】ソフトウェア開発者は、ソフトウェアのテストスコアを良くするためにデータを改ざんした。\n\n💡【プロのアドバイス】\n機械などを巧みに手で「操作する」という意味もありますが、社会科学のトピックでは、人や情報などを「悪意を持って自分の都合の良いようにコントロールする」というネガティブな文脈で頻出します。"
    },
    {
        "id": "eiken_pre1_vocab_mitigate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "mitigate",
        "options": ["〜を和らげる、軽減する、緩和する", "〜を悪化させる、強める", "〜を無視する、放置する", "〜を延期する、先送りにする"],
        "correct": "〜を和らげる、軽減する、緩和する",
        "hint": "💡 品詞: verb (動詞) / 頭文字: mで始まる8文字の動詞",
        "explanation": "【品詞】verb (動詞)\n【意味】（苦痛や被害、リスクなどを）和らげる、軽減する、緩和する\n【例文】Using alternative energies is a crucial step to mitigate the effects of global warming.\n【訳】代替エネルギーを利用することは、地球温暖化の影響を軽減するための重要な一歩である。\n\n💡【プロのアドバイス】\n深刻な状況、被害、悪い影響を「できるだけ軽度のものにする、和らげる（alleviate / lessen）」という非常に上品な重要動詞です。名詞形は `mitigation` です。"
    },
    {
        "id": "eiken_pre1_vocab_penetrate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "penetrate",
        "options": ["〜を貫く、浸透する、見破る", "〜を反射する、跳ね返す", "〜を回避する、避ける", "〜を包み込む、覆う"],
        "correct": "〜を貫く、浸透する、見破る",
        "hint": "💡 品詞: verb (動詞) / 頭文字: pで始まる9文字の動詞",
        "explanation": "【品詞】verb (動詞)\n【意味】〜を貫く、通り抜ける、市場に浸透する、真意を見破る\n【例文】The sunlight could barely penetrate the dense foliage of the rainforest.\n【訳】太陽光は、熱帯雨林のうっそうとした葉をほとんど貫くことができなかった。\n\n💡【プロのアドバイス】\n物理的に「染み込む、貫通する」だけでなく、ビジネスで `penetrate the market`（市場に浸透する・参入する）、あるいは相手の隠された意図を「見破る」といった比喩表現でも頻出します。"
    },
    {
        "id": "eiken_pre1_vocab_reconcile_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "reconcile",
        "options": ["〜を和解させる、調和させる、一致させる", "〜を対立させる、引き裂く", "〜を非難する、拒絶する", "〜を誇張する、歪める"],
        "correct": "〜を和解させる、調和させる、一致させる",
        "hint": "💡 品詞: verb (動詞) / 頭文字: rで始まる9文字の動詞",
        "explanation": "【品詞】verb (動詞)\n【意味】〜を和解させる、対立する二つの意見を調和させる、一致させる\n【例文】It is sometimes difficult to reconcile career ambitions with family life.\n【訳】キャリアの野心と家庭生活を調和させることは、時に困難である。\n\n💡【プロのアドバイス】\nただ仲直りさせるだけでなく、矛盾する２つの概念（仕事と家庭、異なる二つのデータなど）を「両立させる、矛盾を解消して一つにまとめる」という文脈で非常によく使われます。名詞形は `reconciliation` です。"
    },
    {
        "id": "eiken_pre1_vocab_restrain_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "restrain",
        "options": ["〜を抑制する、抑える、制止する", "〜を解放する、放出する", "〜を奨励する、促す", "〜を模倣する、習得する"],
        "correct": "〜を抑制する、抑える、制止する",
        "hint": "💡 品詞: verb (動詞) / 頭文字: rで始まる8文字の動詞",
        "explanation": "【品詞】verb (動詞)\n【意味】〜を抑制する、感情や行動を力ずくで抑える、制止する\n【例文】The police officer had to restrain the angry protestor from entering the building.\n【訳】警察官は、怒った抗議者が建物に入るのを制止（抑制）しなければならかった。\n\n💡【プロのアドバイス】\n強い衝動、感情、あるいは他人の物理的行動を「力やコントロールを加えて抑え込む（keep under control）」ことを表します。名詞形は `restraint`（抑制力、自制）です。"
    },
    {
        "id": "eiken_pre1_vocab_stimulate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "stimulate",
        "options": ["〜を刺激する、活気づける、促す", "〜を沈静化させる、抑える", "〜を妨げる、邪魔する", "〜を無視する、見落とす"],
        "correct": "〜を刺激する、活気づける、促す",
        "hint": "💡 品詞: verb (動詞) / stimulus（刺激）に関連する9文字の動詞",
        "explanation": "【品詞】verb (動詞)\n【意味】〜を刺激する、活気づける、成長や発展を促す\n【例文】The central bank lowered interest rates to stimulate economic growth.\n【訳】中央銀行は、経済成長を刺激する（活性化させる）ために金利を引き下げた。\n\n💡【プロのアドバイス】\n経済を「活性化する」や、脳・感官を「刺激する」というポジティブな効果を促す際に使われる非常にアクティブな動詞です。名詞形は `stimulation` です。"
    },
    {
        "id": "eiken_pre1_vocab_sustain_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "sustain",
        "options": ["〜を維持する、支える、持ちこたえる", "〜を放棄する、やめる", "〜を損なう、破壊する", "〜を減少させる、衰退させる"],
        "correct": "〜を維持する、支える、持ちこたえる",
        "hint": "💡 品詞: verb (動詞) / sustainable（持続可能な）の動詞形",
        "explanation": "【品詞】verb (動詞)\n【意味】〜を維持する、継続させる、下から支える、（損害を）被る\n【例文】We must find new ways to sustain industrial growth without harming the planet.\n【訳】地球を傷つけることなく、産業の成長を維持するための新しい方法を見つけなければならない。\n\n💡【プロのアドバイス】\n一時的ではなく、長期的に現状や生命を「維持し続ける、支え続ける」というニュアンスを含みます。また、`sustain damage/injury` で「被害を被る、怪我をする」という意味でも頻出します。"
    },
    {
        "id": "eiken_pre1_vocab_terminate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "terminate",
        "options": ["〜を終わらせる、終結する、打ち切る", "〜を開始する、創設する", "〜を延長する、引き延ばす", "〜を維持する、継続する"],
        "correct": "〜を終わらせる、終結する、打ち切る",
        "hint": "💡 品詞: verb (動詞) / terminal（終点）に関連する9文字の動詞",
        "explanation": "【品詞】verb (動詞)\n【意味】〜を終わらせる、終結させる、契約などを打ち切る\n【例文】The employer decided to terminate the contract due to poor performance.\n【訳】雇用主は、業績不良を理由に契約を打ち切る（終わらせる）ことを決定した。\n\n💡【プロのアドバイス】\n徐々に終わるのではなく、契約、雇用、交渉などを意図的・公式に「完全に終了させる、打ち切る（bring to an end）」という意味です。名詞形は `termination` です。"
    },
    {
        "id": "eiken_pre1_vocab_undergo_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "undergo",
        "options": ["〜を経験する、受ける、耐える", "〜を回避する、避ける", "〜を計画する、設計する", "〜を克服する、乗り越える"],
        "correct": "〜を経験する、受ける、耐える",
        "hint": "💡 品詞: verb (動詞) / under-（下）を含む7文字の不規則動詞",
        "explanation": "【品詞】verb (動詞)\n【意味】（変化や治療、試練などを）経験する、受ける、耐える\n【例文】The historic building is undergoing extensive renovations this year.\n【訳】その歴史的建造物は、今年大規模な改修工事を受けている（工事中である）。\n\n💡【プロのアドバイス】\n通常、手術（surgery）、改修（renovation）、変化（change）、検査（test）など、「避けられない大きな変化や苦難を身に受ける・経る」という文脈で非常によく用いられる不規則動詞（undergo - underwent - undergone）です。"
    }
];

// === Phase 5 Fill-in Questions (前半25選 - 抽象概念語) ===
const newFillQuestions = [
    {
        "id": "eiken_pre1_fill_in_validity_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The rival legal team spent weeks searching for evidence to challenge the _______ of the contract.",
        "options": ["validity", "simplification", "falsity", "novelty"],
        "correct": "validity",
        "hint": "💡 ニュアンスヒント:\nライバルの法務チームは、その契約書の「妥当性（有効性）」に異議を唱えるための証拠を探すのに数週間を費やしました。",
        "explanation": "【正解】validity\n\n【日本語解説】\n法的（legal）な契約書（contract）が正当かつ有効であることを問う文脈のため、validity（妥当性、有効性）が正解です。\n\n【英語解説】\n'Validity' is the state of being legally or logically binding, which perfectly fits the context of legal challenge on a contract."
    },
    {
        "id": "eiken_pre1_fill_in_sanction_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The international community is prepared to lift economic _______ once the country signs the peace treaty.",
        "options": ["sanctions", "criticisms", "subsidies", "compromises"],
        "correct": "sanctions",
        "hint": "💡 ニュアンスヒント:\nその国が平和条約に署名すれば、国際社会は経済「制裁」を解除する用意ができています。",
        "explanation": "【正解】sanctions\n\n【日本語解説】\n国際合意違反に対する「経済制裁」を意味し、'lift economic sanctions'（経済制裁を解除する）という頻出コロケーションから、sanctions（複数形）が正解です。\n\n【英語解説】\n'Sanction' (often plural) refers to a threatened penalty for disobeying a law or rule, especially imposed by international coalitions."
    },
    {
        "id": "eiken_pre1_fill_in_paradox_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "It remains a major _______ that people in hyper-connected societies report feeling lonelier than ever.",
        "options": ["paradox", "certainty", "definition", "analogy"],
        "correct": "paradox",
        "hint": "💡 ニュアンスヒント:\n超高度に繋がった社会（ネット社会）の人々がこれまで以上に孤独を感じていると報告しているのは、大きな「逆説（パラドックス）」のままであります。",
        "explanation": "【正解】paradox\n\n【日本語解説】\n「ネットで繋がっているのに孤独」という一見して自己矛盾する事実を指すため、paradox（逆説）が正解です。\n\n【英語解説】\n'Paradox' is a seemingly absurd or self-contradictory statement or proposition that when investigated may prove to be well founded or true."
    },
    {
        "id": "eiken_pre1_fill_in_implication_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The massive corporate tax reform has serious financial _______ for small and mid-sized enterprises.",
        "options": ["implications", "deficits", "prescriptions", "contradictions"],
        "correct": "implications",
        "hint": "💡 ニュアンスヒント:\n大規模な法人税改革は、中小企業にとって深刻な財務上の「影響（含み）」を持ちます。",
        "explanation": "【正解】implications\n\n【日本語解説】\n改革が中小企業に及ぼす「影響・結果」を指すため、'serious implications for ...' の形で implications（複数形）が正解です。\n\n【英語解説】\n'Implication' (plural) refers to the conclusion that can be drawn from something although it is not explicitly stated, meaning a likely consequence."
    },
    {
        "id": "eiken_pre1_fill_in_premise_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The detective started the investigation on the _______ that the fire was not an accident.",
        "options": ["premise", "conclusion", "analogy", "outcome"],
        "correct": "premise",
        "hint": "💡 ニュアンスヒント:\n刑事は、その火災が事故ではないという「前提（仮定）」に基づいて捜査を開始しました。",
        "explanation": "【正解】premise\n\n【日本語解説】\n捜査や推論の基礎となる「仮定・前提条件」を指すため、premise（前提）が正解です。\n\n【英語解説】\n'Premise' is a previous statement or proposition from which another is inferred or follows as a conclusion."
    },
    {
        "id": "eiken_pre1_fill_in_hypothesis_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The biologist proposed a new _______ to explain the sudden migration of the local bird species.",
        "options": ["hypothesis", "verification", "prejudice", "statistic"],
        "correct": "hypothesis",
        "hint": "💡 ニュアンスヒント:\nその生物学者は、地域の鳥類の突然の移動を説明するための新しい「仮説」を提唱しました。",
        "explanation": "【正解】hypothesis\n\n【日本語解説】\n鳥類の突然の移動（sudden migration）の原因を説明するために、まず提唱する未実証の「仮説」を指すため、hypothesisが正解です。\n\n【英語解説】\n'Hypothesis' is a supposition or proposed explanation made on the basis of limited evidence as a starting point for further investigation."
    },
    {
        "id": "eiken_pre1_fill_in_empirical_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Sociological research requires solid _______ data, rather than mere personal anecdotes or speculation.",
        "options": ["empirical", "theoretical", "intuitional", "fictional"],
        "correct": "empirical",
        "hint": "💡 ニュアンスヒント:\n社会学の研究には、単なる個人の逸話や推測ではなく、確固たる「実証的な（経験に基づいた）」データが必要です。",
        "explanation": "【正解】empirical\n\n【日本語解説】\n単なる憶測や逸話の対極にある、データ収集や実験に基づく「実証的な」データという意味になり、empiricalが正解です。\n\n【英語解説】\n'Empirical' (adjective) means based on, concerned with, or verifiable by observation or experience rather than theory or pure logic."
    },
    {
        "id": "eiken_pre1_fill_in_contradiction_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "There was a sharp _______ between the suspect's two statements, leading the police to doubt his honesty.",
        "options": ["contradiction", "harmony", "elaboration", "explanation"],
        "correct": "contradiction",
        "hint": "💡 ニュアンスヒント:\n容疑者の2つの供述の間には急激な「矛盾（食い違い）」があり、警察は彼の誠実さを疑うようになりました。",
        "explanation": "【正解】contradiction\n\n【日本語解説】\n2つの言っている内容が食い違っている「矛盾」を示すため、contradictionが正解です。\n\n【英語解説】\n'Contradiction' is a combination of statements, ideas, or features of a situation that are opposed to one another."
    },
    {
        "id": "eiken_pre1_fill_in_analogy_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "To explain the electrical circuit to children, the science teacher drew a simple _______ using water pipes.",
        "options": ["analogy", "definition", "distinction", "exaggeration"],
        "correct": "analogy",
        "hint": "💡 ニュアンスヒント:\n電気回路を子供たちに説明するために、理科の教師は水道管を用いた簡単な「たとえ（類推・アナロジー）」を行いました。",
        "explanation": "【正解】analogy\n\n【日本語解説】\n難しい仕組み（電気回路）を分かりやすい別のもの（水道管）に例える「類推・たとえ」を指すため、analogyが正解です。\n\n【英語解説】\n'Analogy' is a comparison between two things, typically for the purpose of explanation or clarification."
    },
    {
        "id": "eiken_pre1_fill_in_scrutiny_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Every commercial product must undergo severe quality _______ before it can be shipped to retail stores.",
        "options": ["scrutiny", "overlook", "praise", "misunderstanding"],
        "correct": "scrutiny",
        "hint": "💡 ニュアンスヒント:\nすべての商業製品は、小売店に出荷される前に、厳しい品質の「吟味（精密な調査）」を受けなければなりません。",
        "explanation": "【正解】scrutiny\n\n【日本語解説】\n欠陥を見逃さないための厳重な「品質検査・精査」を指すため、scrutinyが正解です。'undergo scrutiny'（精査を受ける）は頻出表現です。\n\n【英語解説】\n'Scrutiny' means critical observation or examination, which perfectly matches quality checking of merchandise."
    },
    {
        "id": "eiken_pre1_fill_in_bias_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The scientific journal has double-blind peer reviews to eliminate gender _______ in publishing papers.",
        "options": ["bias", "fairness", "apathy", "intellect"],
        "correct": "bias",
        "hint": "💡 ニュアンスヒント:\nその科学誌は、論文掲載における性別「偏見（バイアス）」を排除するために、ダブルブラインド査読制度を採用しています。",
        "explanation": "【正解】bias",
        "explanation": "【正解】bias\n\n【日本語解説】\n掲載審査において排除すべき公平さを欠いた「偏見・バイアス（gender bias）」を指すため、biasが正解です。\n\n【英語解説】\n'Bias' is inclination or prejudice for or against one person or group, especially in a way considered to be unfair."
    },
    {
        "id": "eiken_pre1_fill_in_deficit_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "A massive government expenditure on the new infrastructure has significantly widened the fiscal _______.",
        "options": ["deficit", "surplus", "equity", "investment"],
        "correct": "deficit",
        "hint": "💡 ニュアンスヒント:\n新しいインフラへの巨額の政府支出により、財政「赤字（不足額）」が大幅に拡大しました。",
        "explanation": "【正解】deficit\n\n【日本語解説】\n支出超過（heavy expenditure）によって生じる財政の「赤字（fiscal deficit）」を指すため、deficitが正解です。\n\n【英語解説】\n'Deficit' is the amount by which something, especially a sum of money, is too small or falls short."
    },
    {
        "id": "eiken_pre1_fill_in_surplus_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Due to exceptionally high crop yields this autumn, farmers are looking for ways to store the _______ grain.",
        "options": ["surplus", "scarce", "imported", "deficit"],
        "correct": "surplus",
        "hint": "💡 ニュアンスヒント:\n今年の秋の例外的な大豊作のため、農家は「余剰の（余った）」穀物を貯蔵する方法を探しています。",
        "explanation": "【正解】surplus\n\n【日本語解説】\n大豊作（high yields）の結果として余った「余剰の、過剰な」穀物を修飾するため、形容詞的（名詞の限定修飾）に使われている surplus が正解です。\n\n// 200 more results not shown..."
    }
];

// === Phase 5 Fill-in Questions (後半25選 - 難動詞) ===
const remainingFillQuestions = [
    {
        "id": "eiken_pre1_fill_in_friction_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The trade imbalance has created severe political _______ between the two global superpowers.",
        "options": ["friction", "harmony", "integration", "isolation"],
        "correct": "friction",
        "hint": "💡 ニュアンスヒント:\n貿易の不均衡は、2つの世界的超大国の間に深刻な政治的「摩擦（不和）」を生み出しました。",
        "explanation": "【正解】friction\n\n【日本語解説】\n国と国の間の対立・衝突を指す「摩擦（political friction）」が文脈上最も適しています。\n\n【英語解説】\n'Friction' refers to conflict or animosity caused by a clash of wills, temperaments, or opinions."
    },
    {
        "id": "eiken_pre1_fill_in_autonomy_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The company decided to give individual teams more _______ to make decisions regarding project budgets.",
        "options": ["autonomy", "dependence", "oppression", "instability"],
        "correct": "autonomy",
        "hint": "💡 ニュアンスヒント:\n会社は、プロジェクトの予算に関する決定を下すにあたり、個々のチームにより多くの「自主性（決定権・自律）」を与えることを決定しました。",
        "explanation": "【正解】autonomy\n\n【日本語解説】\nチームが自己決定を行える「自主性・自律（autonomy）」を与えることが最も論理的です。\n\n【英語解説】\n'Autonomy' is the right or condition of self-government, or freedom from external control or influence."
    },
    {
        "id": "eiken_pre1_fill_in_alienation_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Moving to a foreign country with a different language can temporarily cause feelings of intense _______.",
        "options": ["alienation", "friendship", "integration", "sacrifice"],
        "correct": "alienation",
        "hint": "💡 ニュアンスヒント:\n言葉の異なる外国へ引っ越すことは、一時的に強烈な「疎外感（孤立感）」を引き起こす可能性があります。",
        "explanation": "【正解】alienation\n\n【日本語解説】\n言葉が通じない異国で周囲に馴染めないことで生じる「疎外感（feelings of alienation）」が正解です。\n\n【英語解説】\n'Alienation' is the state or experience of being isolated from a group or an activity to which one should belong."
    },
    {
        "id": "eiken_pre1_fill_in_distortion_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The defense attorney argued that the newspaper's report was a complete _______ of the defendant's words.",
        "options": ["distortion", "accuracy", "proof", "rehabilitation"],
        "correct": "distortion",
        "hint": "💡 ニュアンスヒント:\n弁護人は、新聞の報道が被告人の言葉に対する完全な「歪曲（事実のねじ曲げ）」であると主張しました。",
        "explanation": "【正解】distortion\n\n【日本語解説】\n被告の言葉が意図的にねじ曲げられて報道されたという文脈から、distortionが正解です。\n\n【英語解説】\n'Distortion' is the action of giving a misleading or false account or impression of something."
    },
    {
        "id": "eiken_pre1_fill_in_subsidy_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "To encourage eco-friendly transport, the local council introduced a _______ on electric vehicle purchases.",
        "options": ["subsidy", "tariff", "penalty", "debt"],
        "correct": "subsidy",
        "hint": "💡 ニュアンスヒント:\n環境に優しい交通を促進するため、地方議会は電気自動車の購入に対する「補助金（助成金）」を導入しました。",
        "explanation": "【正解】subsidy\n\n【日本語解説】\nEV購入（electric vehicle purchases）を促進するための金銭的な支援金であるため、subsidyが正解です。\n\n【英語解説】\n'Subsidy' is a sum of money granted by the government or a public body to assist an industry or business."
    },
    {
        "id": "eiken_pre1_fill_in_incentive_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The low interest rate acted as a powerful _______ for consumers to take out home mortgages.",
        "options": ["incentive", "obstacle", "consequence", "obligation"],
        "correct": "incentive",
        "hint": "💡 ニュアンスヒント:\nその低い金利は、消費者が住宅ローンを組むための強力な「動機（やる気を出させる刺激）」として作用しました。",
        "explanation": "【正解】incentive\n\n【日本語解説】\n低い金利が、住宅ローン契約という行動を促す「動機、引き金（incentive）」として機能したという文脈です。\n\n【英語解説】\n'Incentive' is a thing that motivates or encourages one to do something."
    },
    {
        "id": "eiken_pre1_fill_in_infrastructure_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The devastating earthquake caused extensive damage to the city's telecommunications _______.",
        "options": ["infrastructure", "environment", "headquarters", "heritage"],
        "correct": "infrastructure",
        "hint": "💡 ニュアンスヒント:\n壊滅的な地震は、都市の電気通信「インフラ（社会的基盤）」に広範囲にわたる被害をもたらしました。",
        "explanation": "【正解】infrastructure\n\n【日本語解説】\n電気通信（telecommunications）という社会維持に必要な「インフラ基盤（infrastructure）」が正解です。\n\n【英語解説】\n'Infrastructure' is the basic physical and organizational structures and facilities needed for the operation of a society."
    },
    {
        "id": "eiken_pre1_fill_in_criterion_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "For the scholarship committee, academic excellence is the single most important _______.",
        "options": ["criterion", "consequence", "anecdote", "prejudice"],
        "correct": "criterion",
        "hint": "💡 ニュアンスヒント:\n奨学金委員会にとって、学業成績が最も重要な単一の「選考基準」です。",
        "explanation": "【正解】criterion\n\n【日本語解説】\n奨学生を選ぶ際の「判断・評価基準」であるため、単数形の criterion が正解です。\n\n【英語解説】\n'Criterion' is a principle or standard by which something may be judged or decided."
    },
    {
        "id": "eiken_pre1_fill_in_advocacy_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The non-profit group gained international fame for its passionate _______ of ocean conservation.",
        "options": ["advocacy", "accusation", "neglect", "compromise"],
        "correct": "advocacy",
        "hint": "💡 ニュアンスヒント:\nその非営利団体は、海洋保護に対する熱心な「支持・擁護活動」で国際的な名声を得ました。",
        "explanation": "【正解】advocacy\n\n【日本語解説】\n海洋保護（ocean conservation）の理念を熱心に世に訴える「擁護・推進（advocacy）」が正解です。\n\n【英語解説】\n'Advocacy' is public support for or recommendation of a particular cause or policy."
    },
    {
        "id": "eiken_pre1_fill_in_complacency_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "We must avoid _______; even though our sales are high, competitors are working hard to catch up.",
        "options": ["complacency", "ambition", "anxiety", "humility"],
        "correct": "complacency",
        "hint": "💡 ニュアンスヒント:\n私たちは「自己満足（油断）」を避けなければなりません。売上が高いとはいえ、競合他社は追いつくために懸命に努力しています。",
        "explanation": "【正解】complacency\n\n【日本語解説】\n売上が良くても、ライバルが迫っているので「油断・自己満足（complacency）」を避けなければならない、という文意からこれが正解です。\n\n【英語解説】\n'Complacency' is a feeling of smug or uncritical satisfaction with oneself or one's achievements, leading to a lack of vigilance."
    },
    {
        "id": "eiken_pre1_fill_in_paradigm_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The discovery of DNA created a new scientific _______ that revolutionized biological research.",
        "options": ["paradigm", "exception", "chaos", "antiquity"],
        "correct": "paradigm",
        "hint": "💡 ニュアンスヒント:\nDNAの発見は、生物学研究に革命をもたらした新しい科学的「パラダイム（理論的枠組み）」を創出しました。",
        "explanation": "【正解】paradigm\n\n【日本語解説】\n生物学の研究を一変させた「理論の支配的な枠組み・パラダイム」を指すため、paradigmが正解です。\n\n【英語解説】\n'Paradigm' is a typical example or pattern of something; a model or conceptual framework."
    },
    {
        "id": "eiken_pre1_fill_in_dilemma_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The government is in a major _______ between environmental protection and industrial development.",
        "options": ["dilemma", "breakthrough", "resolution", "opportunity"],
        "correct": "dilemma",
        "hint": "💡 ニュアンスヒント:\n政府は、環境保護と産業開発の間の大きな「ジレンマ（板挟み）」に陥っています。",
        "explanation": "【正解】dilemma\n\n【日本語解説】\nどちらを選択しても問題が生じる「環境保護」と「産業発展」の間の「板挟み（dilemma）」が正解です。\n\n【英語解説】\n'Dilemma' is a situation in which a difficult choice has to be made between two or more alternatives, especially equally undesirable ones."
    },
    {
        "id": "eiken_pre1_fill_in_accommodate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The university built new dormitories to _______ the growing number of international students.",
        "options": ["accommodate", "exclude", "hinder", "criticize"],
        "correct": "accommodate",
        "hint": "💡 ニュアンスヒント:\n大学は、増加する留学生を「収容する（受け入れる）」ために新しい寮を建設しました。",
        "explanation": "【正解】accommodate\n\n【日本語解説】\n学生寮（dormitories）が留学生を「収容する、住まわせる（accommodate）」という文脈になります。\n\n【英語解説】\n'Accommodate' (verb) means to provide lodging or sufficient space for someone."
    },
    {
        "id": "eiken_pre1_fill_in_advocate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Many doctors _______ a low-sugar diet to prevent the development of lifestyle diseases.",
        "options": ["advocate", "oppose", "neglect", "suppress"],
        "correct": "advocate",
        "hint": "💡 ニュアンスヒント:\n多くの医師は、生活習慣病の発生を防ぐために低糖質の食事を「推奨（主張）して」います。",
        "explanation": "【正解】advocate\n\n【日本語解説】\n医師が健康のために低糖質食を「推奨する、主張する」という意味で、advocateが正解です。\n\n【英語解説】\n'Advocate' (verb) means to publicly recommend or support a particular policy or practice."
    },
    {
        "id": "eiken_pre1_fill_in_anticipate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Economists _______ that inflation rates will stabilize by the end of this year.",
        "options": ["anticipate", "regret", "neglect", "refuse"],
        "correct": "anticipate",
        "hint": "💡 ニュアンスヒント:\nエコノミストたちは、インフレ率が今年末までに安定するだろうと「予想して（予期して）」います。",
        "explanation": "【正解】anticipate\n\n【日本語解説】\n将来のインフレ率の動向を「予測する、予期する」という意味で、anticipateが最も適しています。\n\n【英語解説】\n'Anticipate' (verb) means to regard as probable; expect or predict."
    },
    {
        "id": "eiken_pre1_fill_in_collaborate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The two software designers decided to _______ on creating a new educational application.",
        "options": ["collaborate", "compete", "withdraw", "isolate"],
        "correct": "collaborate",
        "hint": "💡 ニュアンスヒント:\n2人のソフトウェアデザイナーは、新しい教育用アプリの作成において「協力する（共同で行う）」ことを決定しました。",
        "explanation": "【正解】collaborate\n\n【日本語解説】\n共同でアプリを作るために「協力・共同作業する（collaborate on）」が正解です。\n\n【英語解説】\n'Collaborate' is an intransitive verb meaning to work jointly on an activity, especially to produce or create something."
    },
    {
        "id": "eiken_pre1_fill_in_compensate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The company promised to _______ all customers for the losses caused by the system error.",
        "options": ["compensate", "deprive", "squander", "charge"],
        "correct": "compensate",
        "hint": "💡 ニュアンスヒント:\n会社は、システムエラーによって生じた損失に対してすべての顧客に「補償する（払い戻す）」ことを約束しました。",
        "explanation": "【正解】compensate\n\n【日本語解説】\n被った損失を「補償・補填する（compensate 人 for ...）」という文意から、compensateが正解です。\n\n【英語解説】\n'Compensate' means to give someone something, typically money, in recognition of loss, suffering, or injury."
    },
    {
        "id": "eiken_pre1_fill_in_constrain_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Tight budgets have severely _______ the school's ability to purchase modern laboratory equipment.",
        "options": ["constrained", "released", "encouraged", "approved"],
        "correct": "constrained",
        "hint": "💡 ニュアンスヒント:\n厳しい予算のせいで、学校が現代的な実験設備を購入する能力が著しく「制約されて（抑制されて）」しまっています。",
        "explanation": "【正解】constrained\n\n【日本語解説】\n金銭的な不足が購入活動を「制限する、抑制する」という意味になるため、過去分詞形 constrained が正解です。\n\n【英語解説】\n'Constrain' means to severely restrict the scope, extent, or activity of something."
    },
    {
        "id": "eiken_pre1_fill_in_coordinate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The event planner had to _______ several schedules to ensure all guest speakers could attend.",
        "options": ["coordinate", "disrupt", "neglect", "oppose"],
        "correct": "coordinate",
        "hint": "💡 ニュアンスヒント:\nイベントプランナーは、すべてのゲストスピーカーが出席できるように、いくつかのスケジュールを「調整し（統合し）」なければなりませんでした。",
        "explanation": "【正解】coordinate\n\n【日本語解説】\nバラバラな日程を破綻なく「調整する、調整して統合する」という意味になり、coordinateが正解です。\n\n【英語解説】\n'Coordinate' means to bring the different elements of a complex activity or organization into a harmonious or efficient relationship."
    },
    {
        "id": "eiken_pre1_fill_in_demonstrate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The engineer will _______ how to operate the new production safety system to the factory workers.",
        "options": ["demonstrate", "conceal", "speculate", "doubt"],
        "correct": "demonstrate",
        "hint": "💡 ニュアンスヒント:\nエンジニアは、新しい生産安全システムの操作方法を工場の作業員たちに「実演して（説明して）」見せる予定です。",
        "explanation": "【正解】demonstrate\n\n【日本語解説】\n操作方法を実際に「実演して示す、説明する」という意味から、demonstrateが正解です。\n\n【英語解説】\n'Demonstrate' means to show clearly the existence or truth of something by giving proof or practical examples."
    },
    {
        "id": "eiken_pre1_fill_in_diminish_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "With the discovery of new vaccine, the spread of the virus began to _______ rapidly.",
        "options": ["diminish", "intensify", "continue", "prolong"],
        "correct": "diminish",
        "hint": "💡 ニュアンスヒント:\n新しいワクチンの発見に伴い、ウイルスの蔓延は急速に「減少し（衰え）」始めました。",
        "explanation": "【正解】diminish\n\n【日本語解説】\n感染の広がりが「減少する、下火になる」という意味になり、自動詞として使われている diminish が正解です。\n\n【英語解説】\n'Diminish' means to make or become less, shrink, or decline in size, degree, or importance."
    },
    {
        "id": "eiken_pre1_fill_in_eliminate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The government launched a new health campaign to _______ smoking from all public buildings.",
        "options": ["eliminate", "introduce", "protect", "renovate"],
        "correct": "eliminate",
        "hint": "💡 ニュアンスヒント:\n政府は、すべての公共の建物から喫煙を「完全に排除する（なくす）」ための新しい健康キャンペーンを開始しました。",
        "explanation": "【正解】eliminate\n\n【日本語解説】\n公共施設から喫煙を完全に「排除する、取り除く」という文意から、eliminateが正解です。\n\n【英語解説】\n'Eliminate' means to completely remove or get rid of something that is unwanted."
    },
    {
        "id": "eiken_pre1_fill_in_evaluate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "We need to hire an independent consultant to _______ the environmental impacts of our factory.",
        "options": ["evaluate", "overlook", "fabricate", "advertise"],
        "correct": "evaluate",
        "hint": "💡 ニュアンスヒント:\n私たちは、工場の環境への影響を「評価（査定）」するために、独立したコンサルタントを雇う必要があります。",
        "explanation": "【正解】evaluate\n\n【日本語解説】\n影響度を客観的・慎重に「査定・評価する」という意味から、evaluateが正解です。\n\n【英語解説】\n'Evaluate' means to form an idea of the amount, number, or value of something; assess."
    },
    {
        "id": "eiken_pre1_fill_in_facilitate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The international trade agreement was designed to _______ the exchange of goods between the two nations.",
        "options": ["facilitate", "obstruct", "postpone", "prohibit"],
        "correct": "facilitate",
        "hint": "💡 ニュアンスヒント:\nその国際貿易協定は、2国間の商品の交換（貿易）を「促進する（容易にする）」ために設計されました。",
        "explanation": "【正解】facilitate\n\n【日本語解説】\n物事が妨げなくスムーズに進むように「容易にする、促進する」という意味になり、facilitateが正解です。\n\n【英語解説】\n'Facilitate' means to make an action or process easy or easier."
    },
    {
        "id": "eiken_pre1_fill_in_fluctuate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The price of organic vegetables tends to _______ depending on the season and weather conditions.",
        "options": ["fluctuate", "stabilize", "soar", "dwindle"],
        "correct": "fluctuate",
        "hint": "💡 ニュアンスヒント:\n有機野菜の価格は、季節や天候条件に応じて「変動する（上下する）」傾向があります。",
        "explanation": "【正解】fluctuate\n\n【日本語解説】\n気候等によって価格が上がったり下がったり「変動する」という自動詞表現のため、fluctuateが正解です。\n\n【英語解説】\n'Fluctuate' means to rise and fall irregularly in number or amount."
    },
    {
        "id": "eiken_pre1_fill_in_formulate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The school committee is meeting to _______ a new anti-bullying policy for the upcoming year.",
        "options": ["formulate", "obfuscate", "demolish", "reject"],
        "correct": "formulate",
        "hint": "💡 ニュアンスヒント:\n学校委員会は、来年度のいじめ防止に関する新しい方針を「策定する（作り出す）」ために会議を開いています。",
        "explanation": "【正解】formulate\n\n【日本語解説】\n方針や規則（policy）を論理的に「策定する、立てる（formulate a policy）」が正解です。\n\n【英語解説】\n'Formulate' means to create or prepare methodically a strategy, plan, or proposal."
    },
    {
        "id": "eiken_pre1_fill_in_hinder_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "A lack of access to clean water can seriously _______ the economic growth of developing rural areas.",
        "options": ["hinder", "promote", "tolerate", "imitate"],
        "correct": "hinder",
        "hint": "💡 ニュアンスヒント:\n清潔な水へのアクセスの欠如は、開発途上国の農村地域の経済成長を深刻に「妨げる（阻む）」可能性があります。",
        "explanation": "【正解】hinder\n\n【日本語解説】\n成長の足を引っ張って「妨げる、遅らせる」という文脈から、hinderが正解です。\n\n【英語解説】\n'Hinder' means to create difficulties for someone or something, resulting in delay or obstruction."
    },
    {
        "id": "eiken_pre1_fill_in_integrate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The new design aims to _______ the latest solar technology into the building's roof architecture.",
        "options": ["integrate", "separate", "expel", "dismantle"],
        "correct": "integrate",
        "hint": "💡 ニュアンスヒント:\n新しいデザインは、屋根の建築に最新のソーラーテクノロジーを「統合する（組み込む）」ことを目指しています。",
        "explanation": "【正解】integrate\n\n【日本語解説】\n技術を建築物の一部として美しく「融合させる、組み込む（integrate A into B）」が正解です。\n\n【英語解説】\n'Integrate' means to combine one thing with another so that they become a whole, or to coordinate parts into a unified system."
    },
    {
        "id": "eiken_pre1_fill_in_manipulate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The rogue accountant was arrested for trying to _______ the company's financial records.",
        "options": ["manipulate", "preserve", "overlook", "assail"],
        "correct": "manipulate",
        "hint": "💡 ニュアンスヒント:\n悪徳会計士は、会社の財務記録を「改ざんしようと（操作しようと）」したために逮捕されました。",
        "explanation": "【正解】manipulate\n\n【日本語解説】\n自分の利益のためにデータを不正に「操作する、改ざんする」という意味で、manipulateが正解です。\n\n【英語解説】\n'Manipulate' means to control or influence a person, situation, or data cleverly, unfairly, or unscrupulously."
    },
    {
        "id": "eiken_pre1_fill_in_mitigate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The city planted thousands of trees in urban areas to _______ the heat island effect.",
        "options": ["mitigate", "aggravate", "ignore", "defer"],
        "correct": "mitigate",
        "hint": "💡 ニュアンスヒント:\n市は、ヒートアイランド現象を「和らげる（軽減する）」ために、都市部に何千本もの木を植えました。",
        "explanation": "【正解】mitigate\n\n【日本語解説】\n深刻な悪影響（ヒートアイランド）を「軽減する、和らげる」という意味から、mitigateが正解です。\n\n【英語解説】\n'Mitigate' means to make something bad less severe, serious, or painful."
    },
    {
        "id": "eiken_pre1_fill_in_penetrate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The pharmaceutical company is struggling to _______ the highly competitive European drug market.",
        "options": ["penetrate", "reflect", "avoid", "wrap"],
        "correct": "penetrate",
        "hint": "💡 ニュアンスヒント:\nその製薬会社は、極めて競争の激しいヨーロッパの医薬品市場に「進出する（浸透する）」のに苦戦しています。",
        "explanation": "【正解】penetrate\n\n【日本語解説】\n他国の難関市場へ「食い込む、進出する（penetrate the market）」という定番のビジネス表現から、penetrateが正解です。\n\n【英語解説】\n'Penetrate' means to go into or through something, especially to succeed in forcing a way into a competitive market or community."
    },
    {
        "id": "eiken_pre1_fill_in_reconcile_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "It is often a complex process to _______ the two conflicting scientific theories.",
        "options": ["reconcile", "clash", "reject", "distort"],
        "correct": "reconcile",
        "hint": "💡 ニュアンスヒント:\n対立する2つの科学的理論を「調和させる（矛盾なく一致させる）」ことは、しばしば複雑なプロセスになります。",
        "explanation": "【正解】reconcile\n\n【日本語解説】\n矛盾する２つの説を矛盾なく「両立させる、調和させる」という意味から、reconcileが正解です。\n\n【英語解説】\n'Reconcile' means to make two seemingly incompatible or conflicting ideas or statements co-exist or be consistent with each other."
    },
    {
        "id": "eiken_pre1_fill_in_restrain_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The government urged banks to _______ their lending in order to prevent an economic bubble.",
        "options": ["restrain", "release", "encourage", "imitate"],
        "correct": "restrain",
        "hint": "💡 ニュアンスヒント:\n政府は、経済バブルを防ぐために融資（貸出）を「抑制する」よう銀行に促しました。",
        "explanation": "【正解】restrain\n\n【日本語解説】\n過剰な貸出（lending）を「抑える、セーブする」というコントロールのニュアンスから、restrainが正解です。\n\n【英語解説】\n'Restrain' means to prevent someone or something from doing something; keep under control or within limits."
    },
    {
        "id": "eiken_pre1_fill_in_stimulate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The new tax cuts are expected to _______ consumer spending and boost the retail sector.",
        "options": ["stimulate", "soothe", "impede", "ignore"],
        "correct": "stimulate",
        "hint": "💡 ニュアンスヒント:\n新しい減税は、消費支出を「刺激し（活気づけ）」、小売部門を活性化させることが期待されています。",
        "explanation": "【正解】stimulate\n\n【日本語解説】\n消費支出（consumer spending）を促して「活性化させる、刺激する」という意味から、stimulateが正解です。\n\n【英語解説】\n'Stimulate' means to encourage interest or activity in something, especially economic growth or cognitive focus."
    },
    {
        "id": "eiken_pre1_fill_in_sustain_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The runner struggled to _______ her high pace during the last leg of the marathon.",
        "options": ["sustain", "abandon", "damage", "shrink"],
        "correct": "sustain",
        "hint": "💡 ニュアンスヒント:\nランナーは、マラソンの最終区間において高いペースを「維持する（持ちこたえる）」のに苦労しました。",
        "explanation": "【正解】sustain\n\n【日本語解説】\n高いペース（high pace）を緩めることなく「維持し続ける」という意味から、sustainが正解です。\n\n【英語解説】\n'Sustain' means to strengthen or support physically or mentally, or to cause to continue for an extended period."
    },
    {
        "id": "eiken_pre1_fill_in_terminate_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The landlord has the legal right to _______ the lease if the rent is not paid on time.",
        "options": ["terminate", "initiate", "extend", "prolong"],
        "correct": "terminate",
        "hint": "💡 ニュアンスヒント:\n家賃が期日通りに支払われない場合、大家は賃貸契約を「解約する（打ち切る）」法的権利を有しています。",
        "explanation": "【正解】terminate\n\n【日本語解説】\n契約関係（lease）を一方的・公式に「打ち切る、終わらせる」という意味になり、terminateが正解です。\n\n【英語解説】\n'Terminate' means to bring to an end, especially to cancel or finish a contract or formal agreement."
    },
    {
        "id": "eiken_pre1_fill_in_undergo_3",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The space capsule must _______ strict heat testing before it is approved for launch.",
        "options": ["undergo", "evade", "formulate", "conquer"],
        "correct": "undergo",
        "hint": "💡 ニュアンスヒント:\n宇宙カプセルは、打ち上げが承認される前に、厳密な耐熱試験を「受け（経験し）」なければなりません。",
        "explanation": "【正解】undergo\n\n【日本語解説】\n試験やプロセス（strict heat testing）を「受ける、くぐる」という意味から、undergoが正解です。\n\n【英語解説】\n'Undergo' means to experience or be subjected to something, typically something unpleasant, difficult, or systematic like a test."
    }
];

function main() {
    let fileContent = fs.readFileSync(targetFilePath, 'utf8');

    // 1. eiken_pre1_vocab_questions の末尾に追記する
    // eiken_pre1_vocab_questions の最後のIDは "id": "eiken_pre1_vocab_scientific_consensus_2" です。
    const vocabAnchor = `"id": "eiken_pre1_vocab_scientific_consensus_2"`;
    if (!fileContent.includes(vocabAnchor)) {
        console.error('ERROR: Vocab anchor scientific_consensus_2 not found');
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

    // === ここで新旧両配列を concat して全50問のvocabデータを作成 ===
    const allNewVocabQuestions = newVocabQuestions.concat(remainingVocabQuestions);

    let vocabAppend = ',\n' + allNewVocabQuestions.map(q => {
        return `    {\n        "id": "${q.id}",\n        "type": "${q.type}",\n        "mode": "${q.mode}",\n        "examSection": "${q.examSection}",\n        "taskLabel": "${q.taskLabel}",\n        "question": ${JSON.stringify(q.question)},\n        "options": ${JSON.stringify(q.options)},\n        "correct": ${JSON.stringify(q.correct)},\n        "hint": ${JSON.stringify(q.hint)},\n        "explanation": ${JSON.stringify(q.explanation)}\n    }`;
    }).join(',\n');

    // まず vocab 配列に追記
    fileContent = fileContent.substring(0, absoluteVocabClosingIndex) + vocabAppend + fileContent.substring(absoluteVocabClosingIndex);

    // 2. eiken_pre1_fill_in_blank_questions の末尾に追記する
    // eiken_pre1_fill_in_blank_questions の最後のIDは "id": "eiken_pre1_fill_in_scientific_consensus_2" です。
    const fillAnchor = `"id": "eiken_pre1_fill_in_scientific_consensus_2"`;
    if (!fileContent.includes(fillAnchor)) {
        console.error('ERROR: Fill anchor scientific_consensus_2 not found');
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

    // === ここで新旧両配列を concat して全50問のfillデータを作成 ===
    const allNewFillQuestions = newFillQuestions.concat(remainingFillQuestions);

    let fillAppend = ',\n' + allNewFillQuestions.map(q => {
        return `    {\n        "id": "${q.id}",\n        "type": "${q.type}",\n        "mode": "${q.mode}",\n        "examSection": "${q.examSection}",\n        "taskLabel": "${q.taskLabel}",\n        "question": ${JSON.stringify(q.question)},\n        "options": ${JSON.stringify(q.options)},\n        "correct": ${JSON.stringify(q.correct)},\n        "hint": ${JSON.stringify(q.hint)},\n        "explanation": ${JSON.stringify(q.explanation)}\n    }`;
    }).join(',\n');

    // fill_in 配列に追記
    fileContent = fileContent.substring(0, absoluteFillClosingIndex) + fillAppend + fileContent.substring(absoluteFillClosingIndex);

    fs.writeFileSync(targetFilePath, fileContent, 'utf8');
    console.log('Successfully compiled and merged 50 vocab and 50 fill-in-blank questions (Phase 5) into vocab_units.js!');
}

main();
