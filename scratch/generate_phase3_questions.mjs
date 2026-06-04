import fs from 'fs';

const targetFilePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_pre1/vocab_units.js';

// === Phase 3 Vocab Questions (50 questions) ===
const newVocabQuestions = [
    {
        "id": "eiken_pre1_vocab_address_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "address",
        "options": ["（問題などに）対処する、取り組む、あるいは演説する", "〜を無視する、避ける", "〜を延期する、先延ばしにする", "〜を収集する、集める"],
        "correct": "（問題などに）対処する、取り組む、あるいは演説する",
        "hint": "💡 品詞: verb (動詞) / 頭文字: aで始まる7文字の単語",
        "explanation": "【品詞】verb (動詞)\n【意味】（問題や課題に）対処する、取り組む、演説する\n【例文】The government must take urgent measures to address the housing crisis.\n【訳】政府は、住宅危機に対処するために緊急の措置を講じなければならない。\n\n💡【プロのアドバイス】\n名詞の「住所」「演説」という意味はお馴染みですが、動詞としての「（困難な課題や問題に）真剣に対処する、取り組む（deal with / tackle）」という意味が英検準1級では極めて頻出です。"
    },
    {
        "id": "eiken_pre1_vocab_assume_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "assume",
        "options": ["（責任や任務を）引き受ける、あるいは〜と仮定する", "〜を拒絶する、辞退する", "〜を証明する、明らかにする", "〜を調査する、精査する"],
        "correct": "（責任や任務を）引き受ける、あるいは〜と仮定する",
        "hint": "💡 品詞: verb (動詞) / 頭文字: aで始まる6文字の単語",
        "explanation": "【品詞】verb (動詞)\n【意味】（責任・役割を）引き受ける、～と仮定する、思い込む\n【例文】The newly appointed director will assume full responsibility for the project.\n【訳】新しく任命されたディレクターが、プロジェクトに対するすべての責任を引き受ける。\n\n💡【プロのアドバイス】\n「当然〜と思う（思い込む）」のほかに、役職や責任などを「引き受ける、引き取る（undertake / take on）」、あるいは特定の態度を「とる」という意味で非常によく使われます。"
    },
    {
        "id": "eiken_pre1_vocab_compromise_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "compromise",
        "options": ["（安全や信用などを）損なう、危険にさらす、あるいは妥協する", "〜を保護する、安全を確保する", "〜を向上させる、高める", "〜を延期する、先送りする"],
        "correct": "（安全や信用などを）損なう、危険にさらす、あるいは妥協する",
        "hint": "💡 品詞: verb (動詞) / noun (名詞) / 頭文字: cで始まる10文字の単語",
        "explanation": "【品詞】verb (動詞) / noun (名詞)\n【意味】〜を危険にさらす、損なう、妥協する\n【例文】Leaking the confidential documents will compromise the national security.\n【訳】秘密文書を漏洩させることは、国家安全保障を危険にさらす（損なう）ことになる。\n\n💡【プロのアドバイス】\n名詞や動詞としての「妥協（する）」は基本ですが、英検では「（評判、信用、安全性などを）損なう、危険にさらす（damage / jeopardize）」という意味での出題が多く、読解問題の選択肢の鍵を握ることが多々あります。"
    },
    {
        "id": "eiken_pre1_vocab_convention_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "convention",
        "options": ["（社会的な）慣習、しきたり、あるいは大会、会議", "規則、法律、条例", "例外、反例、特例", "崩壊、破滅、絶滅"],
        "correct": "（社会的な）慣習、しきたり、あるいは大会、会議",
        "hint": "💡 品詞: noun (名詞) / 頭文字: cで始まる10文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】社会的慣習、しきたり、代表大会\n【例文】Social conventions vary greatly from one culture to another.\n【訳】社会的慣習は、文化によって大きく異なる。\n\n💡【プロのアドバイス】\n「年次大会（コンベンション）」という意味のほかに、社会における「伝統的なしきたり・慣習（custom / tradition）」を指すことが多く、社会学・文化系の長文読解の頻出語です。"
    },
    {
        "id": "eiken_pre1_vocab_cultivate_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "cultivate",
        "options": ["（才能や関係などを）育む、養う、あるいは耕作する", "〜を無視する、見捨てる", "〜を妨げる、遅らせる", "〜を批判する、非難する"],
        "correct": "（才能や関係などを）育む、養う、あるいは耕作する",
        "hint": "💡 品詞: verb (動詞) / 頭文字: cで始まる9文字の単語",
        "explanation": "【品詞】verb (動詞)\n【意味】（才能・関係を）育む、養う、耕作する\n【例文】The teacher tried to cultivate a love of reading among her young students.\n【訳】その教師は、幼い生徒たちの間で読書への愛を育もうと努めた。\n\n💡【プロのアドバイス】\n土地を「耕作する」という農学的な意味から派生し、人間関係、教養、才能、興味などを「育む、養う（develop / foster）」という意味でよく用いられます。"
    },
    {
        "id": "eiken_pre1_vocab_disorder_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "disorder",
        "options": ["（身体や精神の）不調、障害、あるいは無秩序", "健康、頑健、活力", "規則、秩序、統制", "回復、リハビリ"],
        "correct": "（身体や精神の）不調、障害、あるいは無秩序",
        "hint": "💡 品詞: noun (名詞) / 頭文字: dで始まる8文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】（心身の）障害、不調、無秩序\n【例文】The doctor explained that she was suffering from a genetic disorder.\n【訳】医師は、彼女が遺伝性の障害（疾患）に苦しんでいると説明した。\n\n💡【プロのアドバイス】\n「無秩序・混乱」という意味から医学分野に派生し、'eating disorder' (摂食障害) や 'sleep disorder' (睡眠障害) のように「心身の病気、不調、障害（illness / condition）」という意味で頻出します。"
    },
    {
        "id": "eiken_pre1_vocab_execute_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "execute",
        "options": ["（計画や義務を）実行する、遂行する、あるいは処刑する", "〜を延期する、先延ばす", "〜を計画する、設計する", "〜を放棄する、あきらめる"],
        "correct": "（計画や義務を）実行する、遂行する、あるいは処刑する",
        "hint": "💡 品詞: verb (動詞) / 頭文字: eで始まる7文字の単語",
        "explanation": "【品詞】verb (動詞)\n【意味】実行する、遂行する、処刑する\n【例文】The team worked tirelessly to execute the marketing strategy.\n【訳】チームはその marketing 戦略を実行するために精力的に働いた。\n\n💡【プロのアドバイス】\n「（死刑囚を）処刑する」という意味のほかに、ビジネスや技術の場面で、計画や仕事、命令などを「実行に移す、遂行する（carry out / implement）」という意味で頻出します。"
    },
    {
        "id": "eiken_pre1_vocab_grave_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "grave",
        "options": ["重大な、深刻な、あるいは墓、墓穴", "一時的な、ささいな", "明るい、陽気な", "人工的な、偽物の"],
        "correct": "重大な、深刻な、あるいは墓、墓穴",
        "hint": "💡 品詞: adjective (形容詞) / noun (名詞) / 頭文字: gで始まる5文字の単語",
        "explanation": "【品詞】adjective (形容詞) / noun (名詞)\n【意味】重大な、深刻な、墓\n【例文】The threat of global climate change poses a grave danger to humanity.\n【訳】地球の気候変動の脅威は、人類に対して重大な危機をもたらしている。\n\n💡【プロのアドバイス】\n名詞の「お墓」は基本ですが、形容詞としての「重大な、深刻な、厳粛な（serious / critical）」という意味が英検では非常に重要です。'grave consequence' (深刻な結末) などのコロケーションで頻出します。"
    },
    {
        "id": "eiken_pre1_vocab_harbor_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "harbor",
        "options": ["（悪意や考えなどを心に）抱く、あるいは〜をかくまう、港", "〜を放棄する、捨てる", "〜を非難する、告発する", "〜を公表する、明らかにする"],
        "correct": "（悪意や考えなどを心に）抱く、あるいは〜をかくまう、港",
        "hint": "💡 品詞: verb (動詞) / noun (名詞) / 頭文字: hで始まる6文字の単語",
        "explanation": "【品詞】verb (動詞) / noun (名詞)\n【意味】（感情などを心に）抱く、かくまう、港\n【例文】He didn't harbor any resentment toward his former business partner.\n【訳】彼は以前のビジネスパートナーに対して何の恨も抱いていなかった。\n\n💡【プロのアドバイス】\n名詞の「港」のイメージから発展し、動詞として「（疑問や不満、悪意などの感情を心に）長い間ずっと抱き続ける（entertain / hold）」、あるいは犯人を「かくまう」という意味でよく使われます。"
    },
    {
        "id": "eiken_pre1_vocab_impose_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "impose",
        "options": ["（義務や税金などを）課す、押しつける", "〜を免除する、取り消す", "〜を歓迎する、受け入れる", "〜を調査する、調べる"],
        "correct": "（義務や税金などを）課す、押しつける",
        "hint": "💡 品詞: verb (動詞) / 頭文字: iで始まる6文字の単語",
        "explanation": "【品詞】verb (動詞)\n【意味】（義務や罰などを）課す、押しつける\n【例文】The government decided to impose a new tax on luxury imported goods.\n【訳】政府は、高級輸入品に対して新たな税を課すことを決定した。\n\n💡【プロのアドバイス】\n'impose A on B' (AをBに課す・押しつける) の形で使われます。税金、規則、または自分の意見を他人に「無理に押しつける」という文脈で頻出します。"
    },
    {
        "id": "eiken_pre1_vocab_initiative_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "initiative",
        "options": ["（新たな）構想、戦略、取り組み、あるいは主導権", "偏見、先入観", "負債、法的責任", "予算、経費、支出"],
        "correct": "（新たな）構想、戦略、取り組み、あるいは主導権",
        "hint": "💡 品詞: noun (名詞) / 頭文字: iで始まる10文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】（新たな）取り組み、構想、主導権、自発性\n【例文】The city launched a new green initiative to reduce plastic waste.\n【訳】市は、プラスチック廃棄物を削減するための新しい環境取り組み（構想）を開始した。\n\n💡【プロのアドバイス】\n「主導権（take the initiative）」や「自発性」という意味のほかに、政府や企業による「新しい計画、戦略、問題解決のための具体的な取り組み（scheme / program）」という意味で最頻出です。"
    },
    {
        "id": "eiken_pre1_vocab_integrity_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "integrity",
        "options": ["誠実、高潔、あるいは完全性、完全な状態", "不信、不貞、邪悪", "断片、欠片、部分", "混乱、騒動、無秩序"],
        "correct": "誠実、高潔、あるいは完全性、完全な状態",
        "hint": "💡 品詞: noun (名詞) / 頭文字: iで始まる9文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】誠実、高潔、完全性\n【例文】She is a politician of absolute integrity, trusted by all parties.\n【訳】彼女はすべての政党から信頼されている、絶対的な誠実さ（高潔さ）を持つ政治家です。\n\n💡【プロのアドバイス】\n道徳的な「高潔さ・誠実さ（honesty）」を意味するほか、システムや組織などが欠けるところなく完全に整っている「完全性（completeness）」という意味もあります。"
    },
    {
        "id": "eiken_pre1_vocab_minute_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "minute",
        "options": ["極めて微小な、詳細な、あるいは分", "巨大な、経費、支出", "一般的な、普通の", "一時的な、瞬間の"],
        "correct": "極めて微小な、詳細な、あるいは分",
        "hint": "💡 品詞: adjective (形容詞) / noun (名詞) / 頭文字: mで始まる6文字の単語",
        "explanation": "【品詞】adjective (形容詞) / noun (名詞)\n【意味】極めて微小な、詳細な、分\n【例文】The detective examined the crime scene for even the most minute details.\n【訳】刑事は、極めて詳細な（微小な）手がかりさえ見逃さないよう、犯罪現場を調査した。\n\n💡【プロのアドバイス】\n時間の「分」や「会議録（minutes）」のほかに、形容詞として「極めて微小な、非常に細かい、精密な（extremely small / detailed）」という意味があり、この場合は /maɪˈnjuːt/ （マイニュート）と発音されます。"
    },
    {
        "id": "eiken_pre1_vocab_objective_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "objective",
        "options": ["目標、目的、あるいは客観的な", "主観的な、個人的な", "障害、妨げ", "偏見、先入観"],
        "correct": "目標、目的、あるいは客観的な",
        "hint": "💡 品詞: noun (名詞) / adjective (形容詞) / 頭文字: oで始まる9文字の単語",
        "explanation": "【品詞】noun (名詞) / adjective (形容詞)\n【意味】目標、目的、客観的な\n【例文】Our primary objective is to increase online sales by twenty percent.\n【訳】私たちの主な目標は、オンライン売上を20パーセント増加させることです。\n\n💡【プロのアドバイス】\n形容詞の「客観的な（対義語: subjective 主観的な）」のほかに、ビジネスや学習の場面で「目標、達成すべき目的（goal / target）」という意味の名詞として極めてよく使われます。"
    },
    {
        "id": "eiken_pre1_vocab_outstanding_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "outstanding",
        "options": ["未払いの、未解決の、あるいは傑出した", "解決済みの、清算された", "一般的な、凡庸な", "無価値の、役に立たない"],
        "correct": "未払いの、未解決の、あるいは傑出した",
        "hint": "💡 品詞: adjective (形容詞) / 頭文字: oで始まる11文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】未払いの、未解決の、極めて優れた\n【例文】Please settle any outstanding bills before checking out of the hotel.\n【訳】ホテルをチェックアウトする前に、未払いの請求書をすべて清算してください。\n\n💡【プロのアドバイス】\n「傑出した、非常に優れた」という意味のほかに、ビジネスや会計の文脈では「（問題や支払いが）未解決の、未払いの（unpaid / unresolved）」という意味で頻出します。"
    },
    {
        "id": "eiken_pre1_vocab_perspective_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "perspective",
        "options": ["観点、見方、考え方、あるいは遠近法、大局観", "盲点、見落とし", "幻覚、錯覚", "詳細、細部"],
        "correct": "観点、見方、考え方、あるいは遠近法、大局観",
        "hint": "💡 品詞: noun (名詞) / 頭文字: pで始まる11文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】観点、見方、遠近法、大局観\n【例文】It is helpful to look at the global issue from a different perspective.\n【訳】その地球規模の問題を異なる観点から見ることは役立つ。\n\n💡【プロのアドバイス】\n物事を見る「視点、見方（viewpoint / angle）」という意味や、物事の重要度や全体像を正しく捉える「大局観・客観的な視点（put things into perspective）」という意味で頻出します。"
    },
    {
        "id": "eiken_pre1_vocab_project_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "project",
        "options": ["（数値を）見積もる、予測する、あるいは計画、投影する", "〜を否定する、拒絶する", "〜を記憶する、覚える", "〜を隠す、秘密にする"],
        "correct": "（数値を）見積もる、予測する、あるいは計画、投影する",
        "hint": "💡 品詞: verb (動詞) / noun (名詞) / 頭文字: pで始まる7文字の単語",
        "explanation": "【品詞】verb (動詞) / noun (名詞)\n【意味】見積もる、予測する、計画、投影する\n【例文】The agency projects that the local population will decline by ten percent.\n【訳】その機関は、地域の人口が10パーセント減少すると予測（見積もって）している。\n\n💡【プロのアドバイス】\n名詞の「計画・事業」のほかに、動詞としてデータやトレンドに基づいて将来の数値を「予測する、推計する（estimate / forecast）」という意味で、ビジネスや統計の記事で非常によく見られます。"
    },
    {
        "id": "eiken_pre1_vocab_provoke_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "provoke",
        "options": ["（怒りや事件を）引き起こす、誘発する、あるいは怒らせる", "〜を鎮める、和らげる", "〜を回避する、避ける", "〜を延期する、後回しにする"],
        "correct": "（怒りや事件を）引き起こす、誘発する、あるいは怒らせる",
        "hint": "💡 品詞: verb (動詞) / 頭文字: pで始まる7文字の単語",
        "explanation": "【品詞】verb (動詞)\n【意味】（議論や感情を）引き起こす、誘発する、怒らせる\n【例文】The controversial political decision provoked widespread protests.\n【訳】その物議を醸す政治的決定は、広範な抗議活動を引き起こした。\n\n💡【プロのアドバイス】\n人を「怒らせる」という意味のほかに、世論の反響、議論、興味などを「引き起こす、誘発する（cause / trigger / elicit）」という意味で頻出します。"
    },
    {
        "id": "eiken_pre1_vocab_radical_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "radical",
        "options": ["根本的な、基本的な、あるいは急進的な", "保守的な、伝統的な", "一時的な、表面的な", "無害な、ささいな"],
        "correct": "根本的な、基本的な、あるいは急進的な",
        "hint": "💡 品詞: adjective (形容詞) / 頭文字: rで始まる7文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】根本的な、徹底的な、急進的な\n【例文】The company needs a radical restructuring plan to avoid bankruptcy.\n【訳】会社は破産を避けるために、根本的な（抜本的な）再構築計画を必要としている。\n\n💡【プロのアドバイス】\n「急進的な、過激な（思想など）」という意味のほかに、改革や変化が「根本的な、徹底的な、抜本的な（fundamental / extreme）」という意味で非常によく使われます。"
    },
    {
        "id": "eiken_pre1_vocab_rational_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "rational",
        "options": ["理性的な、合理的な、道理にかなった", "感情的な、衝動的な", "迷信的な、非科学的な", "伝統的な、保守的な"],
        "correct": "理性的な、合理的な、道理にかなった",
        "hint": "💡 品詞: adjective (形容詞) / 頭文字: rで始まる8文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】理性的な、合理的な\n【例文】We need to make a rational decision based on evidence, not emotion.\n【訳】私たちは感情ではなく証拠に基づいて、理性的な（合理的な）決定を下す必要がある。\n\n💡【プロのアドバイス】\n感情や迷信に流されず、論理的思考に基づいた「合理的な、理性的な（logical / reasonable）」という意味の形容詞。名詞形は rationality（合理性）、対義語は irrational です。"
    },
    {
        "id": "eiken_pre1_vocab_sound_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "sound",
        "options": ["（判断や経営が）健全な、しっかりした、あるいは音", "危険な、不安定な", "不法な、道徳に反する", "一時的な、うつろな"],
        "correct": "（判断や経営が）健全な、しっかりした、あるいは音",
        "hint": "💡 品詞: adjective (形容詞) / noun (名詞) / 頭文字: sで始まる5文字の単語",
        "explanation": "【品詞】adjective (形容詞) / noun (名詞)\n【意味】健全な、論理的な、しっかりした、音\n【例文】The bank's financial position remains sound despite the economic crisis.\n【訳】経済危機にもかかわらず、その銀行の財務状況は健全な（安定した）ままである。\n\n💡【プロのアドバイス】\n名詞の「音」は基本中の基本ですが、形容詞として「健全な、安定した、信頼できる、論理的な（healthy / stable / logical）」という意味があり、'sound advice' (的な助言) などの形で頻出します。"
    },
    {
        "id": "eiken_pre1_vocab_subject_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "subject",
        "options": ["（〜の）支配下にある、あるいは〜の影響を受けやすい、主題", "〜を免除された、関係のない", "〜に反対の、敵対的な", "不変の、確実な"],
        "correct": "（〜の）支配下にある、あるいは〜の影響を受けやすい、主題",
        "hint": "💡 品詞: adjective (形容詞) / noun (名詞) / 頭文字: sで始まる7文字の単語",
        "explanation": "【品詞】adjective (形容詞) / noun (名詞)\n【意味】〜に支配されている、影響を受けやすい、主題\n【例文】Flights are subject to delay or cancellation in bad weather.\n【訳】悪天候の場合、フライトは遅延やキャンセルの影響を受けやすい（なる場合がある）。\n\n💡【プロのアドバイス】\n名詞の「主題・科目・被験者」のほかに、形容詞として 'be subject to A' の形で「A（規則・天候など）に支配される、あるいはAの影響を受けやすい、Aを条件とする」という意味があり、ビジネス規約やニュースで最頻出です。"
    },
    {
        "id": "eiken_pre1_vocab_suspend_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "suspend",
        "options": ["一時停止・休職・停学にする、あるいは一時的に吊るす", "〜を新しく開始する、促進する", "〜を正式に認可する、承認する", "〜を永久に廃止する、撤廃する"],
        "correct": "一時停止・休職・停学にする、あるいは一時的に吊るす",
        "hint": "💡 品詞: verb (動詞) / 頭文字: sで始まる7文字の単語",
        "explanation": "【品詞】verb (動詞)\n【意味】一時停止にする、停職・停学処分にする、吊るす\n【例文】The bus service was temporarily suspended due to the heavy flood.\n【訳】大洪水のため、バスの運行は一時的に見合わされた（一時停止された）。\n\n💡【プロのアドバイス】\n「（物を）吊り下げる」のほかに、活動やサービスを「一時停止する（pause / put on hold）」、あるいは規則違反者を「停職・停学処分にする」という意味で使われます。"
    },
    {
        "id": "eiken_pre1_vocab_utility_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "utility",
        "options": ["（電気・ガス等の）公共事業、公共料金、あるいは有用性", "贅沢品、高級サービス", "赤字、政府負債", "教育課程、カリキュラム"],
        "correct": "（電気・ガス等の）公共事業、公共料金、あるいは有用性",
        "hint": "💡 品詞: noun (名詞) / 頭文字: uで始まる7文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】公共事業、公共料金、有用性\n【例文】The monthly utility bills have increased significantly this winter.\n【訳】この冬、毎月の公共料金（電気・ガス・水道代）が大幅に上昇した。\n\n💡【プロのアドバイス】\n「有用性・実用性」のほかに、通常は複数形 utilities で「電気、ガス、水道などの公共インフラ事業・その料金（public services）」を指し、生活費やインフラ関係の長文で頻出します。"
    },
    {
        "id": "eiken_pre1_vocab_yield_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "yield",
        "options": ["（結果や利益を）もたらす、産出する、あるいは屈する", "〜を破壊する、台無しにする", "〜を無視する、軽視する", "〜を抑える、抑制する"],
        "correct": "（結果や利益を）もたらす、産出する、あるいは屈する",
        "hint": "💡 品詞: verb (動詞) / noun (名詞) / 頭文字: yで始まる5文字の単語",
        "explanation": "【品詞】verb (動詞) / noun (名詞)\n【意味】（利益などを）もたらす、産出する、屈する、収穫量\n【例文】The new agricultural techniques will yield a much higher crop next season.\n【訳】新しい農業技術により、次のシーズンははるかに高い農作物の収穫がもたらされる（産出される）だろう。\n\n💡【プロのアドバイス】\n「（圧力等に）屈する（give in）」という動詞のほかに、農作物、結果、利益などを「もたらす、産出する（produce / generate）」という意味や、名詞としての「収穫高・利回り」の意味で頻出します。"
    },
    // === Phrasal Verbs ===
    {
        "id": "eiken_pre1_vocab_call_for_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "call for",
        "options": ["〜を要求する、必要とする", "〜を中止する、取り消す", "〜を訪問する、立ち寄る", "〜を呼び出す、招集する"],
        "correct": "〜を要求する、必要とする",
        "hint": "💡 品詞: phrasal verb (群動詞) / call ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】〜を必要とする、大声で要求する\n【例文】The serious situation calls for immediate action from the police.\n【訳】この深刻な状況は、警察の即時の行動を必要としている。\n\n💡【プロのアドバイス】\nある事態が「〜を必要とする（require）」という意味や、人々が公式に「〜を強く要求する（demand）」という意味で、ニュース等でよく使われます。"
    },
    {
        "id": "eiken_pre1_vocab_look_up_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "look up",
        "options": ["（辞書等で）調べる、あるいは（状況が）好転する", "〜を見下す、軽蔑する", "〜を調査する、詮索する", "〜を気をつける、警戒する"],
        "correct": "（辞書等で）調べる、あるいは（状況が）好転する",
        "hint": "💡 品詞: phrasal verb (群動詞) / look ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】（辞書で）調べる、（状況が）好転する\n【例文】After months of financial struggle, things are finally starting to look up.\n【訳】数ヶ月の財政的な苦闘の後、状況はついに好転し始めている。\n\n💡【プロのアドバイス】\n「（辞書やネットで）情報を検索して調べる（search for）」という意味のほかに、ビジネスや生活の景気・状況が「好転する、上向く（improve）」という意味で非常によく出題されます。"
    },
    {
        "id": "eiken_pre1_vocab_take_down_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "take down",
        "options": ["〜を書き留める、あるいは（建物を）取り壊す", "〜を引き受ける、雇う", "〜をだます、吸収する", "〜を全滅させる、一掃する"],
        "correct": "〜を書き留める、あるいは（建物を）取り壊す",
        "hint": "💡 品詞: phrasal verb (群動詞) / take ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】書き留める、解体する、取り壊す\n【例文】Please take down these instructions so you don't forget them.\n【訳】忘れないように、これらの指示を書き留めておいてください。\n\n💡【プロのアドバイス】\n1つ目に人の話を「書き留める（write down / record）」、2つ目にテントや建物などを「解体する、取り壊す（dismantle）」という意味があります。"
    },
    {
        "id": "eiken_pre1_vocab_get_across_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "get across",
        "options": ["（考えなどを）分からせる、うまく伝える", "〜を乗り越える、克服する", "〜と仲良くやっていく", "〜をどうにか切り抜ける"],
        "correct": "（考えなどを）分からせる、うまく伝える",
        "hint": "💡 品詞: phrasal verb (群動詞) / get ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】（考え・メッセージを）伝える、理解させる\n【例文】The speaker used simple examples to get his point across to the audience.\n【訳】話し手は、聴衆に自分の主張をうまく伝えるために簡単な例を用いた。\n\n💡【プロのアドバイス】\n'get A across to B' (AをBにうまく伝える・理解させる) という形でよく使われます。単に話すだけでなく「相手に理解が浸透する」というニュアンスです。"
    },
    {
        "id": "eiken_pre1_vocab_put_forward_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "put forward",
        "options": ["（案などを）提案する、提出する", "〜を延期する、先延ばしにする", "〜を上演する、開催する", "〜を我慢する、耐える"],
        "correct": "（案などを）提案する、提出する",
        "hint": "💡 品詞: phrasal verb (群動詞) / put ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】提案する、推薦する、提出する\n【例文】Several interesting suggestions were put forward during the brainstorming session.\n【訳】ブレインストーミングのセッションの間、いくつかの興味深い提案が提出された。\n\n💡【プロのアドバイス】\n計画、アイデア、理論などを議論のために「提案・提出する（propose / suggest）」、あるいは人を候補者として「推薦する」という意味の重要熟語です。"
    },
    {
        "id": "eiken_pre1_vocab_set_back_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "set back",
        "options": ["（進捗を）遅らせる、妨げる", "〜を設立する、準備する", "〜を出発させる、誘発する", "〜を支援する、支持する"],
        "correct": "（進捗を）遅らせる、妨げる",
        "hint": "💡 品詞: phrasal verb (群動詞) / set ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】遅らせる、妨げる、後退させる\n【例文】The sudden mechanical failure set back the project by three weeks.\n【訳】突然の機械トラブルにより、プロジェクトの進捗が3週間遅れた。\n\n💡【プロのアドバイス】\n計画や進行を妨げて「遅らせる、後退させる（delay / hinder）」という意味です。名詞形 setback は「挫折、逆境」という意味で英検で頻出します。"
    },
    {
        "id": "eiken_pre1_vocab_bring_off_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "bring off",
        "options": ["（困難なことを）成し遂げる、やってのける", "〜を引き起こす、もたらす", "〜を育てる、提起する", "〜をがっかりさせる、失脚させる"],
        "correct": "（困難なことを）成し遂げる、やってのける",
        "hint": "💡 品詞: phrasal verb (群動詞) / bring ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】（困難な課題を）成し遂げる、やってのける\n【例文】It was a tough negotiation, but the team managed to bring off the merger deal.\n【訳】厳しい交渉だったが、チームは合併取引を見事にやってのけた。\n\n💡【プロのアドバイス】\n難題や困難が予想されるタスクを「見事に成功させる、成し遂げる（succeed in doing / pull off）」という意味の口語・ビジネス表現です。"
    },
    {
        "id": "eiken_pre1_vocab_take_off_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "take off",
        "options": ["（事業などが）軌道に乗る、人気が出る、あるいは離陸する", "〜を引き受ける、担当する", "〜をだます、理解する", "〜を引き継ぐ、占領する"],
        "correct": "（事業などが）軌道に乗る、人気が出る、あるいは離陸する",
        "hint": "💡 品詞: phrasal verb (群動詞) / take ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】（人気や売上が）急上昇する、離陸する、脱ぐ\n【例文】Her career as a freelance designer really began to take off last year.\n【訳】彼女のフリーランスのデザイナーとしてのキャリアは、昨年本当の意味で軌道に乗り（急上昇し）始めた。\n\n💡【プロのアドバイス】\n飛行機が「離陸する」という意味や衣服を「脱ぐ」という意味のほかに、事業や人気が「急激に上昇する、大成功する」という意味があり、経済やスタートアップの記事で頻出します。"
    },
    {
        "id": "eiken_pre1_vocab_get_over_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "get over",
        "options": ["（困難や病気を）克服する、乗り越える", "〜を伝える、理解させる", "〜と仲良くやっていく", "〜を調査する、調べる"],
        "correct": "（困難や病気を）克服する、乗り越える",
        "hint": "💡 品詞: phrasal verb (群動詞) / get ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】克服する、乗り越える、回復する\n【例文】It took the business leader years to get over the loss of his first company.\n【訳】そのビジネスリーダーが最初の会社を失ったショックを乗り越えるには数年かかった。\n\n💡【プロのアドバイス】\nショック、失恋、病気、あるいは事業上の失敗などの困難を「乗り越えて立ち直る、克服する（recover from / overcome）」という意味の必須熟語です。"
    },
    {
        "id": "eiken_pre1_vocab_put_across_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "put across",
        "options": ["（考えなどを）分かりやすく伝える、説明する", "〜を提案する、提出する", "〜を延期する、先延ばしにする", "〜を我慢する、耐える"],
        "correct": "（考えなどを）分かりやすく伝える、説明する",
        "hint": "💡 品詞: phrasal verb (群動詞) / put ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】（考えなどを）わかりやすく伝える、表現する\n【例文】The candidate managed to put across her political ideas very clearly.\n【訳】その候補者は、自身の政治的なアイデアを極めて分かりやすく伝えることに成功した。\n\n💡【プロのアドバイス】\n`get across` と同様に、自分の考えや主張を相手に「納得させる、理解させる、うまく伝える（communicate successfully）」という意味で使われます。"
    },
    {
        "id": "eiken_pre1_vocab_set_out_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "set out",
        "options": ["出発する、あるいは（〜することに）着手する、説明する", "〜を設立する、設置する", "〜を遅らせる、後退させる", "〜を非難する、告発する"],
        "correct": "出発する、あるいは（〜することに）着手する、説明する",
        "hint": "💡 品詞: phrasal verb (群動詞) / set ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】出発する、着手する、明確に説明する\n【例文】The young researchers set out to find a cure for the rare disease.\n【訳】その若い研究者たちは、希少疾患の治療法を見つけることに着手した。\n\n💡【プロのアドバイス】\n1つ目に旅に「出発する（start a journey）」、2つ目に特定の目的を持って計画に「着手する、し始める（set out to do）」、3つ目に計画を「詳しく提示・説明する」という意味があります。"
    },
    {
        "id": "eiken_pre1_vocab_bring_up_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "bring up",
        "options": ["（子供を）育てる、あるいは（話題などを）持ち出す", "（政府などを）倒す、失脚させる", "〜を成し遂げる、成功させる", "〜を引き起こす、もたらす"],
        "correct": "（子供を）育てる、あるいは（話題などを）持ち出す",
        "hint": "💡 品詞: phrasal verb (群動詞) / bring ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】（子供を）育てる、（話題を）提起する、持ち出す\n【例文】I did not want to bring up the subject of budget cuts during the festive dinner.\n【訳】私はお祝いのディナーの席で、予算削減の話題を持ち出したくはなかった。\n\n💡【プロのアドバイス】\n1つ目に子供を「育てる（raise / rear）」、2つ目に会議や会話で特定の話題・問題を「提起する、持ち出す（introduce / mention）」という意味があります。"
    },
    {
        "id": "eiken_pre1_vocab_take_over_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "take over",
        "options": ["（事業や職務を）引き継ぐ、買収する、乗っ取る", "〜を引き受ける、担当する", "〜を理解する、吸収する", "〜に似ている、そっくりである"],
        "correct": "（事業や職務を）引き継ぐ、買収する、乗っ取る",
        "hint": "💡 品詞: phrasal verb (群動詞) / take ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】引き継ぐ、買収する、乗っ取る\n【例文】The giant retail chain plans to take over several struggling local businesses.\n【訳】その大手小売チェーンは、苦境にあるいくつかの地元企業を買収することを計画している。\n\n💡【プロのアドバイス】\n前任者の仕事や役職を「引き継ぐ（assume control）」という意味や、企業が他の企業を「買収・吸収する」、あるいは国や地位を「乗っ取る、支配する」という意味の重要熟語です。"
    },
    {
        "id": "eiken_pre1_vocab_get_by_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "get by",
        "options": ["なんとかやっていく、どうにか暮らす", "〜を克服する、乗り越える", "〜を避ける、回避する", "〜に合格する、通過する"],
        "correct": "なんとかやっていく、どうにか暮らす",
        "hint": "💡 品詞: phrasal verb (群動詞) / get ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】なんとか暮らしていく、どうにか切り抜ける\n【例文】Although her salary is low, she manages to get by with careful budgeting.\n【訳】彼女の給与は低いものの、慎重な予算管理によってなんとか暮らしている。\n\n💡【プロのアドバイス】\n資金や物資が不十分な状況で、不自由しながらも「どうにかやりくりして生活する、なんとかやっていく（survive / cope）」という意味の最重要表現です。"
    },
    {
        "id": "eiken_pre1_vocab_put_through_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "put through",
        "options": ["（電話を）つなぐ、あるいは（計画などを）可決させる、成し遂げる", "〜を延期する、後回しにする", "〜を提案する、提出する", "〜を上映する、上演する"],
        "correct": "（電話を）つなぐ、あるいは（計画などを）可決させる、成し遂げる",
        "hint": "💡 品詞: phrasal verb (群動詞) / put ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】（電話を）つなぐ、（計画を）成し遂げる、通過させる\n【例文】Please hold on for a moment, and I will put you through to the sales department.\n【訳】少々お待ちください、営業部に電話をおつなぎいたします。\n\n💡【プロのアドバイス】\n1つ目に電話を他の人に「取り次ぐ、つなぐ（connect by phone）」、2つ目に法案や計画を「可決させる、成し遂げる」、3つ目に 'put A through college' (Aを大学に通わせる) のように資金援助する意味もあります。"
    },
    {
        "id": "eiken_pre1_vocab_set_off_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "set off",
        "options": ["出発する、あるいは（アラーム等を）作動させる、誘発する", "〜を設立する、準備する", "〜を遅らせる、妨げる", "〜を非難する、悪口を言う"],
        "correct": "出発する、あるいは（アラーム等を）作動させる、誘発する",
        "hint": "💡 品詞: phrasal verb (群動詞) / set ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】出発する、誘発する、作動させる\n【例文】The loud noise in the street set off the building's security alarm.\n【訳】通りでの大きな騒音が、建物のセキュリティアラームを作動させた。\n\n💡【プロのアドバイス】\n1つ目に旅行などに「出発する（start a journey）」、2つ目に警報器などを「作動させる・鳴らす」、3つ目に事件やデモなどを「引き起こす、誘発する（trigger）」という意味があります。"
    },
    {
        "id": "eiken_pre1_vocab_call_off_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "call off",
        "options": ["〜を中止する、取り消す", "〜を要求する、必要とする", "〜を訪問する、立ち寄る", "〜を呼び出す、招集する"],
        "correct": "〜を中止する、取り消す",
        "hint": "💡 品詞: phrasal verb (群動詞) / call ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】〜を中止する、取り消す\n【例文】The organizers had to call off the outdoor concert due to the heavy thunderstorm.\n【訳】激しい雷雨のため、主催者は屋外コンサートを中止しなければならなかった。\n\n💡【プロのアドバイス】\n予定されていたイベント、試合、計画などを「中止する、キャンセルする（cancel）」という意味の超頻出熟語です。"
    },
    {
        "id": "eiken_pre1_vocab_look_into_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "look into",
        "options": ["（問題を）調査する、検討する", "〜を軽蔑する、見下す", "〜を尊敬する、見上げる", "〜を辞書等で調べる"],
        "correct": "（問題を）調査する、検討する",
        "hint": "💡 品詞: phrasal verb (群動詞) / look ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】調査する、検討する、調べる\n【例文】The committee promised to look into the complaints made by the local residents.\n【訳】委員会は、地域住民から出された苦情を調査することを約束した。\n\n💡【プロのアドバイス】\n事件、苦情、原因などを「調査する、検討する（investigate / examine）」という意味の重要熟語です。ビジネスや日常で広く使われます。"
    },
    {
        "id": "eiken_pre1_vocab_take_in_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "take in",
        "options": ["〜を理解する、吸収する、あるいはだます", "〜を拒絶する、断る", "〜を引き受ける、担当する", "〜に似ている、そっくりである"],
        "correct": "〜を理解する、吸収する、あるいはだます",
        "hint": "💡 品詞: phrasal verb (群動詞) / take ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】理解する、吸収する、だます\n【例文】Don't be taken in by his smooth talk; he is not as reliable as he seems.\n【訳】彼の流暢な話にだまされてはいけません。彼は見かけほど信頼できる人ではありません。\n\n💡【プロのアドバイス】\n1つ目に情報を「理解する（understand）」、2つ目に栄養などを「吸収する（absorb）」、3つ目に受動態（be taken in）の形で「だまされる（be deceived）」という意味を持つ多機能熟語です。"
    },
    {
        "id": "eiken_pre1_vocab_get_along_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "get along",
        "options": ["仲良くやっていく、あるいはどうにか暮らす", "〜と対立する、衝突する", "〜を避ける、回避する", "〜を始める、開始する"],
        "correct": "仲良くやっていく、あるいはどうにか暮らす",
        "hint": "💡 品詞: phrasal verb (群動詞) / get ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】仲良くやっていく、どうにか生活していく\n【例文】She is a very pleasant person and gets along with almost everyone.\n【訳】彼女はとても感じの良い人で、ほとんど誰とでも仲良くやっています。\n\n💡【プロのアドバイス】\n'get along with A' (Aと仲良くやっていく - get on with) の形で頻出します。また、'get along' 単体で「どうにか暮らしていく」という意味もあります。"
    },
    {
        "id": "eiken_pre1_vocab_put_off_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "put off",
        "options": ["〜を延期する、先延ばしにする", "〜を提案する、提出する", "〜を上演する、開催する", "〜をつなぐ、取り次ぐ"],
        "correct": "〜を延期する、先延ばしにする",
        "hint": "💡 品詞: phrasal verb (群動詞) / put ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】〜を延期する、先延ばしにする\n【例文】Never put off until tomorrow what you can do today.\n【訳】今日できることを明日まで延期して（先延ばしにして）はならない。\n\n💡【プロのアドバイス】\n予定や会議を「延期する、後回しにする（postpone / delay）」という意味の超頻出熟語です。"
    },
    {
        "id": "eiken_pre1_vocab_set_up_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "set up",
        "options": ["〜を設立する、設置する、準備する", "〜を解散する、廃止する", "〜を遅らせる、妨げる", "〜を出発させる、誘発する"],
        "correct": "〜を設立する、設置する、準備する",
        "hint": "💡 品詞: phrasal verb (群動詞) / set ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】設立する、準備する、設置する\n【例文】The research center was set up to study renewable technologies.\n【訳】その研究センターは、再生可能技術を研究するために設立された。\n\n💡【プロのアドバイス】\n組織やビジネスを「設立する（establish）」、装置を「設置する」、計画を「準備する・設定する」などの意味で幅広く使われる超重要表現です。"
    },
    {
        "id": "eiken_pre1_vocab_bring_about_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "bring about",
        "options": ["〜を引き起こす、もたらす", "〜を成し遂げる、成功させる", "〜を育てる、提起する", "〜を倒す、失脚させる"],
        "correct": "〜を引き起こす、もたらす",
        "hint": "💡 品詞: phrasal verb (群動詞) / bring ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】〜を引き起こす、もたらす\n【例文】The new technological innovation has brought about significant changes in society.\n【訳】新たな技術革新は、社会に重大な変化を引き起こした（もたらした）。\n\n💡【プロのアドバイス】\n変化、事件、事態などを「引き起こす、もたらす（cause / lead to）」という意味で、長文や英作文のあらゆる場面で使われる超頻出熟語です。"
    },
    {
        "id": "eiken_pre1_vocab_look_down_on_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "look down on",
        "options": ["〜を見下す、軽蔑する", "〜を尊敬する、見上げる", "〜を調査する、検討する", "〜を調べる、検索する"],
        "correct": "〜を見下す、軽蔑する",
        "hint": "💡 品詞: phrasal verb (群動詞) / look ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】〜を見下す、軽蔑する\n【例文】It is wrong to look down on others just because they have different backgrounds.\n【訳】背景が異なるというだけで、他者を見下す（軽蔑する）のは間違っている。\n\n💡【プロのアドバイス】\n他人を自分より劣っていると見なして「見下す、軽蔑する（despise）」という意味の重要熟語。対義語は `look up to` (〜を尊敬する) です。"
    },
    {
        "id": "eiken_pre1_vocab_take_after_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "take after",
        "options": ["（親などに）似ている", "〜を引き受ける、担当する", "〜を引き継ぐ、乗っ取る", "〜を理解する、吸収する"],
        "correct": "（親などに）似ている",
        "hint": "💡 品詞: phrasal verb (群動詞) / take ... の形",
        "explanation": "【品詞】phrasal verb (群動詞)\n【意味】（親や親族に）容姿や性格が似ている\n【例文】The young boy really takes after his father in his love of music.\n【訳】その少年は、音楽好きであるという点で本当に父親に似ている。\n\n💡【プロのアドバイス】\n通常、親や年長の親族に「（容姿や性格が）似ている（resemble）」という意味で用いられ、状態動詞であるため進行形にはなりません。"
    }
];

// === Phase 3 Fill-in Questions (50 questions) ===
const newFillQuestions = [
    {
        "id": "eiken_pre1_fill_in_address_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The local government held a town hall meeting to _______ the growing concerns about water pollution.",
        "options": ["address", "ignore", "suspend", "impose"],
        "correct": "address",
        "hint": "💡 ニュアンスヒント:\n地方政府は、水質汚染に対する住民の懸念の高まりに「対処する（取り組む）」ためにタウンホールミーティングを開催しました。",
        "explanation": "【正解】address\n\n【日本語解説】\n「（懸念や問題などに）対処する、取り組む」という意味になり、addressが最も適しています。\n\n【英語解説】\n'Address' means to think about and begin to deal with an issue or problem, fitting the context of resolving concerns."
    },
    {
        "id": "eiken_pre1_fill_in_assume_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Upon the sudden retirement of the general manager, the assistant will _______ the leadership role.",
        "options": ["assume", "decline", "execute", "suspend"],
        "correct": "assume",
        "hint": "💡 ニュアンスヒント:\nゼネラルマネージャーが突然退職したことに伴い、アシスタントがそのリーダーシップの役割（任務）を「引き受ける（就任する）」ことになります。",
        "explanation": "【正解】assume\n\n【日本語解説】\n「（役割、任務、責任などを）引き受ける」という意味になり、assumeが正解です。\n\n【英語解説】\n'Assume' means to take on a power, responsibility, or role, which fits the job succession scenario."
    },
    {
        "id": "eiken_pre1_fill_in_compromise_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The security team warned that sharing passwords via email could _______ the company's network security.",
        "options": ["compromise", "strengthen", "audit", "address"],
        "correct": "compromise",
        "hint": "💡 ニュアンスヒント:\nセキュリティチームは、メールでパスワードを共有することは、会社のネットワークセキュリティを「危険にさらす（損なう）」可能性があると警告しました。",
        "explanation": "【正解】compromise\n\n【日本語解説】\n「（安全性や信用などを）危険にさらす、損なう」という意味になり、compromiseが正解です。\n\n【英語解説】\n'Compromise' here means to bring into danger or under suspicion, exposing the network to security risks."
    },
    {
        "id": "eiken_pre1_fill_in_convention_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "In that society, it is a strict social _______ to bow deeply when greeting an elder.",
        "options": ["convention", "exception", "disorder", "initiative"],
        "correct": "convention",
        "hint": "💡 ニュアンスヒント:\nその社会において、年長者に挨拶する際に深くお辞儀をするのは、厳格な社会的な「慣習（しきたり）」です。",
        "explanation": "【正解】convention\n\n【日本語解説】\n「社会的慣習、しきたり」という意味になり、規律・礼儀の文脈に最も合う convention が正解です。\n\n【英語解説】\n'Convention' refers to a way in which something is usually done, especially within a particular society or culture."
    },
    {
        "id": "eiken_pre1_fill_in_cultivate_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The mentor program aims to _______ leadership skills among young, promising employees.",
        "options": ["cultivate", "suppress", "neglect", "compromise"],
        "correct": "cultivate",
        "hint": "💡 ニュアンスヒント:\nそのメンタープログラムは、若く前途有望な従業員たちの間でリーダーシップスキルを「育む（養う）」ことを目的としています。",
        "explanation": "【正解】cultivate\n\n【日本語解説】\n「（才能やスキル、関係を）育む、養う」という意味になり、cultivate が最も適しています。\n\n【英語解説】\n'Cultivate' means to try to acquire or develop a quality, skill, or relationship."
    },
    {
        "id": "eiken_pre1_fill_in_disorder_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Continuous high stress and poor sleep patterns can lead to a severe digestive _______.",
        "options": ["disorder", "integrity", "utility", "recovery"],
        "correct": "disorder",
        "hint": "💡 ニュアンスヒント:\n持続的な高ストレスと不規則な睡眠パターンは、深刻な消化器官の「不調（障害・疾患）」につながる可能性があります。",
        "explanation": "【正解】disorder\n\n【日本語解説】\n「身体や精神の不調、障害、疾患（illness）」という意味になり、disorderが正解です。\n\n【英語解説】\n'Disorder' refers to an illness or condition that disrupts normal physical or mental functions."
    },
    {
        "id": "eiken_pre1_fill_in_execute_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Although the business plan was brilliant, the team failed to _______ it properly due to a lack of funds.",
        "options": ["execute", "design", "suspend", "postpone"],
        "correct": "execute",
        "hint": "💡 ニュアンスヒント:\nビジネス計画は素晴らしかったものの、資金不足のせいでチームはそれを適切に「実行する（遂行する）」ことができませんでした。",
        "explanation": "【正解】execute\n\n【日本語解説】\n計画などを「実行する、遂行する」という意味になり、executeが正解です。\n\n【英語解説】\n'Execute' means to put a plan, order, or course of action into effect; to carry out."
    },
    {
        "id": "eiken_pre1_fill_in_grave_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The physician warned the patient that ignoring the symptoms could lead to a _______ health crisis.",
        "options": ["grave", "trivial", "temporary", "favorable"],
        "correct": "grave",
        "hint": "💡 ニュアンスヒント:\n医師は患者に対して、症状を無視することは「重大な（深刻な）」健康上の危機につながる可能性があると警告しました。",
        "explanation": "【正解】grave\n\n【日本語解説】\n「重大な、深刻な」という意味になり、形容詞の grave が正解です。\n\n【英語解説】\n'Grave' means giving cause for alarm; serious or solemn, fitting the severe health threat scenario."
    },
    {
        "id": "eiken_pre1_fill_in_harbor_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Even after the heated argument, the manager did not _______ any ill feelings toward his employees.",
        "options": ["harbor", "ignore", "disrupt", "provoke"],
        "correct": "harbor",
        "hint": "💡 ニュアンスヒント:\n激しい議論の後でさえ、マネージャーは部下に対して何の悪感情も「抱き（持ち続け）」ませんでした。",
        "explanation": "【正解】harbor\n\n【日本語解説】\n「（悪意や不満などの感情を心に）抱き続ける」という意味になり、harborが正解です。\n\n【英語解説】\n'Harbor' means to keep a thought or feeling, typically a negative one, in one's mind for a long time."
    },
    {
        "id": "eiken_pre1_fill_in_impose_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "To protect local industries, the government decided to _______ strict import tariffs on foreign goods.",
        "options": ["impose", "abolish", "suspend", "verify"],
        "correct": "impose",
        "hint": "💡 ニュアンスヒント:\n国内産業を保護するため、政府は外国製品に対して厳格な輸入関税を「課す」ことを決定しました。",
        "explanation": "【正解】impose\n\n【日本語解説】\n税金や規則を「課す」という意味になり、imposeが正解です。\n\n【英語解説】\n'Impose' means to force something unwelcome or unfamiliar to be accepted or put in place."
    },
    {
        "id": "eiken_pre1_fill_in_initiative_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The university launched a new research _______ to find sustainable solutions for carbon reduction.",
        "options": ["initiative", "liability", "convention", "surplus"],
        "correct": "initiative",
        "hint": "💡 ニュアンスヒント:\n大学は、炭素削減のための持続可能な解決策を見つけるために、新たな研究「取り組み（構想・プロジェクト）」を開始しました。",
        "explanation": "【正解】initiative\n\n【日本語解説】\n「（新たな）取り組み、構想、プロジェクト」という意味になり、initiativeが最も適しています。\n\n【英語解説】\n'Initiative' refers to an act or strategy intended to resolve a difficulty or improve a situation; a fresh approach."
    },
    {
        "id": "eiken_pre1_fill_in_integrity_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The company chose a candidate known for her personal _______ and commitment to ethical business practices.",
        "options": ["integrity", "hostility", "disorder", "compromise"],
        "correct": "integrity",
        "hint": "💡 ニュアンスヒント:\n企業は、彼女の個人的な「誠実さ（高潔さ）」と倫理的なビジネス実践へのコミットメントで知られる候補者を選びました。",
        "explanation": "【正解】integrity\n\n【日本語解説】\n「誠実、高潔」という意味になり、倫理（ethical）に合う integrity が正解です。\n\n【英語解説】\n'Integrity' is the quality of being honest and having strong moral principles, fitting the business ethics context."
    },
    {
        "id": "eiken_pre1_fill_in_minute_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The microscope allowed the scientists to observe even the most _______ changes in the cell structure.",
        "options": ["minute", "gigantic", "common", "temporary"],
        "correct": "minute",
        "hint": "💡 ニュアンスヒント:\n顕微鏡によって、科学者たちは細胞構造における極めて「微小な（細かい）」変化さえも観察することができました。",
        "explanation": "【正解】minute\n\n【日本語解説】\n「極めて微小な、詳細な」という意味の形容詞になり、minuteが正解です。\n\n【英語解説】\n'Minute' (adjective) means extremely small or detailed, fitting the microscope observation scenario."
    },
    {
        "id": "eiken_pre1_fill_in_objective_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The company's primary economic _______ for this fiscal year is to expand into European markets.",
        "options": ["objective", "obstacle", "liability", "deficit"],
        "correct": "objective",
        "hint": "💡 ニュアンスヒント:\n今会計年度における会社の主な経済的な「目標（目的）」は、ヨーロッパ市場へ進出することです。",
        "explanation": "【正解】objective\n\n【日本語解説】\n「目標、目的」という意味の名詞になり、objectiveが正解です。\n\n【英語解説】\n'Objective' (noun) means a thing aimed at or sought; a goal."
    },
    {
        "id": "eiken_pre1_fill_in_outstanding_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The accountant noticed that the company still had several _______ debts to settle with its suppliers.",
        "options": ["outstanding", "resolved", "frequent", "worthless"],
        "correct": "outstanding",
        "hint": "💡 ニュアンスヒント:\n会計士は、サプライヤー（仕入先）との間で清算すべき「未払いの（未解決の）」負債がまだ数件残っていることに気付きました。",
        "explanation": "【正解】outstanding\n\n【日本語解説】\n「未払いの、未解決の（unpaid）」という意味になり、outstandingが正解です。\n\n【英語解説】\n'Outstanding' means not yet paid, resolved, or dealt with, fitting unpaid debts context."
    },
    {
        "id": "eiken_pre1_fill_in_perspective_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Living in a foreign country for a year helped him gain a broader _______ on global politics.",
        "options": ["perspective", "幻覚", "illusion", "distortion"],
        "correct": "perspective",
        "hint": "💡 ニュアンスヒント:\n外国に1年間住んだことで、彼は国際政治に対するより広い「観点（見方・考え方）」を得るのに役立ちました。",
        "explanation": "【正解】perspective\n\n【日本語解説】\n「観点、視野、見方」という意味になり、perspectiveが正解です。\n\n【英語解説】\n'Perspective' refers to a particular attitude toward or way of regarding something; a point of view."
    },
    {
        "id": "eiken_pre1_fill_in_project_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Economists _______ that the national inflation rate will continue to rise over the next quarter.",
        "options": ["project", "deny", "recall", "conceal"],
        "correct": "project",
        "hint": "💡 ニュアンスヒント:\nエコノミストたちは、国のインフレ率が次の四半期にかけて上昇し続けると「予測（見積もり）」しています。",
        "explanation": "【正解】project\n\n【日本語解説】\nデータを元に「予測する、見積もる」という意味になり、projectが正解です。\n\n【英語解説】\n'Project' (verb) means to estimate or forecast something on the basis of present trends."
    },
    {
        "id": "eiken_pre1_fill_in_provoke_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The factory's continuous pollution of the river is bound to _______ a strong public reaction.",
        "options": ["provoke", "soothe", "avoid", "postpone"],
        "correct": "provoke",
        "hint": "💡 ニュアンスヒント:\n工場の継続的な川への汚染は、強い大衆の反発を「引き起こす（誘発する）」に違いありません。",
        "explanation": "【正解】provoke\n\n【日本語解説】\n「（議論や反発などの感情を）引き起こす、誘発する」という意味になり、provokeが正解です。\n\n【英語解説】\n'Provoke' means to stimulate or give rise to a reaction or emotion, typically a strong or unwelcome one."
    },
    {
        "id": "eiken_pre1_fill_in_radical_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The company was forced to undergo _______ restructuring to avoid complete bankruptcy.",
        "options": ["radical", "conservative", "superficial", "harmless"],
        "correct": "radical",
        "hint": "💡 ニュアンスヒント:\n完全な破産を避けるため、会社は「根本的な（抜本的な）」再構築を行うことを余儀なくされました。",
        "explanation": "【正解】radical\n\n【日本語解説】\n「根本的な、抜本的な、徹底的な」という意味になり、radicalが正解です。\n\n【英語解説】\n'Radical' means affecting the fundamental nature of something; far-reaching or thorough."
    },
    {
        "id": "eiken_pre1_fill_in_rational_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "In a crisis, it is critical to remain calm and make _______ decisions based on evidence.",
        "options": ["rational", "emotional", "impulsive", "superstitious"],
        "correct": "rational",
        "hint": "💡 ニュアンスヒント:\n危機においては、冷静さを保ち、証拠に基づいた「理性的な（合理的な）」決定を下すことが極めて重要です。",
        "explanation": "【正解】rational\n\n【日本語解説】\n「理性的な、合理的な（論理的な）」という意味になり、rationalが最も適しています。\n\n【英語解説】\n'Rational' means based on or in accordance with reason or logic, rather than emotions."
    },
    {
        "id": "eiken_pre1_fill_in_sound_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The financial adviser reassured the couple that their investment plan was very _______.",
        "options": ["sound", "hazardous", "unethical", "temporary"],
        "correct": "sound",
        "hint": "💡 ニュアンスヒント:\n財務アドバイザーはカップルに対して、彼らの投資計画は極めて「健全でしっかりしている（信頼できる）」と再確認させました。",
        "explanation": "【正解】sound\n\n【日本語解説】\n「健全な、安定した、信頼できる」という意味になり、soundが正解です。\n\n【英語解説】\n'Sound' (adjective) means in good condition; stable, reliable, or financially secure."
    },
    {
        "id": "eiken_pre1_fill_in_subject_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Please note that all proposed budgets are _______ to final approval by the board of directors.",
        "options": ["subject", "exempt", "opposed", "constant"],
        "correct": "subject",
        "hint": "💡 ニュアンスヒント:\n提案されたすべての予算は、取締役会による最終承認を「条件とする（承認下にある・影響を受ける）」ことにご注意ください。",
        "explanation": "【正解】subject\n\n【日本語解説】\n'be subject to A' で「A（承認や天候など）を条件とする、支配下にある」という意味になり、subjectが正解です。\n\n【英語解説】\n'Subject' in the phrase 'subject to' means conditional upon or dependent on something else."
    },
    {
        "id": "eiken_pre1_fill_in_suspend_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The transit authority decided to _______ train services during the violent windstorm.",
        "options": ["suspend", "promote", "approve", "abolish"],
        "correct": "suspend",
        "hint": "💡 ニュアンスヒント:\n交通局は、暴風雨の間、電車の運行を「一時的に停止する（見合わせる）」ことを決定しました。",
        "explanation": "【正解】suspend\n\n【日本語解説】\n「（運行やサービスを）一時的に停止する」という意味になり、suspendが正解です。\n\n【英語解説】\n'Suspend' means to temporarily prevent from continuing or being in force or effect."
    },
    {
        "id": "eiken_pre1_fill_in_utility_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "When moving into the new apartment, he had to set up accounts for electricity and other _______ services.",
        "options": ["utility", "luxury", "deficit", "curriculum"],
        "correct": "utility",
        "hint": "💡 ニュアンスヒント:\n新しいアパートに引っ越す際、彼は電気やその他の「公共（水道・ガスなど）インフラ」サービスの契約をセットアップする必要がありました。",
        "explanation": "【正解】utility\n\n【日本語解説】\n「電気・ガス・水道などの公共インフラ」という意味になり、utilityが正解です。\n\n【英語解説】\n'Utility' refers to a public service such as gas, electricity, water, or transportation."
    },
    {
        "id": "eiken_pre1_fill_in_yield_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Investing in modern machinery is expected to _______ much higher profits for the company.",
        "options": ["yield", "destroy", "neglect", "suppress"],
        "correct": "yield",
        "hint": "💡 ニュアンスヒント:\n現代的な機械への投資により、会社にさらに高い利益が「もたらされる（産出される）」と期待されています。",
        "explanation": "【正解】yield\n\n【日本語解説】\n「（結果や利益を）もたらす、産出する」という意味になり、yieldが正解です。\n\n【英語解説】\n'Yield' means to produce or provide a natural, agricultural, or financial product or result."
    },
    // === Idioms & Phrasal Verbs ===
    {
        "id": "eiken_pre1_fill_in_call_for_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The current economic crisis _______ immediate and coordinated actions from global leaders.",
        "options": ["calls for", "calls off", "calls on", "calls in"],
        "correct": "calls for",
        "hint": "💡 ニュアンスヒント:\n現在の経済危機は、グローバルなリーダーたちからの即時かつ組織的な行動を「必要として（求めて）」います。",
        "explanation": "【正解】calls for\n\n【日本語解説】\n事態が「〜を必要とする、要求する」という意味になり、calls forが正解です。\n\n【英語解説】\n'Call for' means to publicly demand or require a particular action or quality."
    },
    {
        "id": "eiken_pre1_fill_in_look_up_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "If you don't know the definition of the word, you should _______ it in the online dictionary.",
        "options": ["look up", "look down on", "look into", "look after"],
        "correct": "look up",
        "hint": "💡 ニュアンスヒント:\nもしその単語の定義（意味）がわからないのなら、オンライン辞書でそれを「調べる」べきです。",
        "explanation": "【正解】look up\n\n【日本語解説】\n辞書などで情報を「調べる」という意味になり、look upが正解です。\n\n【英語解説】\n'Look up' means to search for and find a piece of information in a reference book or database."
    },
    {
        "id": "eiken_pre1_fill_in_take_down_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The workers arrived early in the morning to _______ the temporary scaffolding around the building.",
        "options": ["take down", "take on", "take in", "take over"],
        "correct": "take down",
        "hint": "💡 ニュアンスヒント:\n作業員たちは、建物周囲の一時的な足場を「取り壊す（解体して下ろす）」ために早朝に到着しました。",
        "explanation": "【正解】take down\n\n【日本語解説】\n建造物などを「解体する、取り壊す」という意味になり、take downが最も適しています。\n\n【英語解説】\n'Take down' means to dismantle or tear down a structure, scaffolding, or tent."
    },
    {
        "id": "eiken_pre1_fill_in_get_across_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The visual charts helped the presenter _______ the complex data to the foreign investors.",
        "options": ["get across", "get over", "get along", "get by"],
        "correct": "get across",
        "hint": "💡 ニュアンスヒント:\n視覚的なチャート（グラフ）が、発表者が複雑なデータを外国人投資家たちにうまく「伝える（理解させる）」のを助けました。",
        "explanation": "【正解】get across\n\n【日本語解説】\n「（考えや情報を）うまく伝える、理解させる」という意味になり、get acrossが正解です。\n\n【英語解説】\n'Get across' means to manage to make people understand an idea, opinion, or message."
    },
    {
        "id": "eiken_pre1_fill_in_put_forward_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "A highly innovative theory was _______ by the young physicist at the international conference.",
        "options": ["put forward", "put off", "put on", "put through"],
        "correct": "put forward",
        "hint": "💡 ニュアンスヒント:\n国際会議において、若い物理学者によって極めて革新的な理論が「提案（提出）」されました。",
        "explanation": "【正解】put forward\n\n【日本語解説】\n受動態 was put forward の形で、理論が「提案される、提出される」という意味になり、put forwardが正解です。\n\n【英語解説】\n'Put forward' means to submit or propose a plan, idea, or candidate for consideration."
    },
    {
        "id": "eiken_pre1_fill_in_set_back_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The unforeseen delivery delays severely _______ the construction schedule of the new mall.",
        "options": ["set back", "set up", "set off", "set down"],
        "correct": "set back",
        "hint": "💡 ニュアンスヒント:\n予期せぬ配送遅延により、新しいショッピングモールの建設スケジュールが深刻に「遅れ（妨げられ）」ました。",
        "explanation": "【正解】set back\n\n【日本語解説】\n「（進捗などを）遅らせる、後退させる」という意味になり、set backが正解です。\n\n【英語解説】\n'Set back' means to delay or impede the progress of someone or something."
    },
    {
        "id": "eiken_pre1_fill_in_bring_off_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "No one believed the small company could _______ such a massive acquisition deal successfully.",
        "options": ["bring off", "bring about", "bring up", "bring down"],
        "correct": "bring off",
        "hint": "💡 ニュアンスヒント:\nその小さな会社がこれほど大規模な買収取引を見事に「やってのける（成功させる）」ことができるとは、誰も信じていませんでした。",
        "explanation": "【正解】bring off\n\n【日本語解説】\n困難なことを「成し遂げる、やってのける」という意味になり、bring offが正解です。\n\n【英語解説】\n'Bring off' means to achieve something difficult; to succeed in doing something challenging."
    },
    {
        "id": "eiken_pre1_fill_in_take_off_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Sales of the eco-friendly cosmetics began to _______ rapidly after the famous actress endorsed them.",
        "options": ["take off", "take on", "take in", "take over"],
        "correct": "take off",
        "hint": "💡 ニュアンスヒント:\n有名な女優がその環境に優しい化粧品を推薦（愛用公表）した後、その売上は急速に「軌道に乗り（急上昇し）」始めました。",
        "explanation": "【正解】take off\n\n【日本語解説】\n売上や人気が「急上昇する、軌道に乗る」という意味になり、take offが最も適しています。\n\n【英語解説】\n'Take off' means to become successful or popular very quickly, commonly used for business and trends."
    },
    {
        "id": "eiken_pre1_fill_in_get_over_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "It took the veteran researcher several weeks to _______ the disappointment of the failed experiment.",
        "options": ["get over", "get across", "get along", "get by"],
        "correct": "get over",
        "hint": "💡 ニュアンスヒント:\nそのベテラン研究者が、実験失敗の落胆（ショック）を「乗り越える（克服する）」には数週間かかりました。",
        "explanation": "【正解】get over\n\n【日本語解説】\n「（精神的な打撃や病気などを）乗り越える、克服する」という意味になり、get overが正解です。\n\n【英語解説】\n'Get over' means to recover from an ailment, shock, or negative mental state."
    },
    {
        "id": "eiken_pre1_fill_in_put_across_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "To be an effective leader, you must learn to _______ your core vision to the employees.",
        "options": ["put across", "put forward", "put off", "put through"],
        "correct": "put across",
        "hint": "💡 ニュアンスヒント:\n効果的なリーダーになるためには、あなたの中心的なビジョンを従業員たちに分かりやすく「伝える」方法を学ぶ必要があります。",
        "explanation": "【正解】put across\n\n【日本語解説】\n「（考えや意見を）分かりやすく伝える」という意味になり、put acrossが正解です。\n\n【英語解説】\n'Put across' means to communicate something effectively or make it understandable to others."
    },
    {
        "id": "eiken_pre1_fill_in_set_out_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The young entrepreneur _______ to create a secure platform for online transactions.",
        "options": ["set out", "set up", "set back", "set off"],
        "correct": "set out",
        "hint": "💡 ニュアンスヒント:\nその若い起業家は、オンライン取引のための安全なプラットフォームを構築することに「着手しました（し始めました）。」",
        "explanation": "【正解】set out\n\n【日本語解説】\n'set out to do' で「〜することに着手する、し始める」という意味になり、set outが最も適しています。\n\n【英語解説】\n'Set out' followed by an infinitive means to begin a course of action with a specific goal in mind."
    },
    {
        "id": "eiken_pre1_fill_in_bring_up_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The delegate decided to _______ the issue of human rights violations during the general assembly.",
        "options": ["bring up", "bring down", "bring off", "bring about"],
        "correct": "bring up",
        "hint": "💡 ニュアンスヒント:\n代表者は、総会中に人権侵害の問題を「持ち出す（議題として提起する）」ことを決定しました。",
        "explanation": "【正解】bring up\n\n【日本語解説】\n「（話題や問題を）持ち出す、提起する」という意味になり、bring upが正解です。\n\n【英語解説】\n'Bring up' means to introduce a topic or issue for discussion or consideration."
    },
    {
        "id": "eiken_pre1_fill_in_take_over_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "A major technological corporation is planning to _______ the small software startup next month.",
        "options": ["take over", "take on", "take in", "take after"],
        "correct": "take over",
        "hint": "💡 ニュアンスヒント:\n大手テクノロジー企業が、来月、その小さなソフトウェアのスタートアップを「買収する（引き継ぐ・支配下に置く）」ことを計画しています。",
        "explanation": "【正解】take over\n\n【日本語解説】\n企業を「買収する、乗っ取る」という意味になり、take overが最も適しています。\n\n【英語解説】\n'Take over' means to assume control or possession of a company, startup, or territory."
    },
    {
        "id": "eiken_pre1_fill_in_get_by_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "When he was a struggling student, he had to _______ on just a few dollars a day for food.",
        "options": ["get by", "get over", "get along", "get across"],
        "correct": "get by",
        "hint": "💡 ニュアンスヒント:\n彼が苦学生だった頃、食費として1日わずか数ドルで「なんとかやっていく（暮らしていく）」必要がありました。",
        "explanation": "【正解】get by\n\n【日本語解説】\n「（少ない資金などで）なんとかやっていく、暮らしていく」という意味になり、get byが正解です。\n\n【英語解説】\n'Get by' means to manage with difficulty to live or accomplish something, typically with limited resources."
    },
    {
        "id": "eiken_pre1_fill_in_put_through_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The secretary asked the client to wait a moment while she _______ the call to the manager.",
        "options": ["put through", "put off", "put forward", "put on"],
        "correct": "put through",
        "hint": "💡 ニュアンスヒント:\n秘書はクライアントに対して、マネージャーに電話を「取り次ぐ（つなぐ）」間、少々待つように頼みました。",
        "explanation": "【正解】put through\n\n【日本語解説】\n電話を「つなぐ、取り次ぐ」という意味になり、過去形・現在形ともに同型の put through が正解です。\n\n【英語解説】\n'Put through' means to connect a phone call to the desired recipient."
    },
    {
        "id": "eiken_pre1_fill_in_set_off_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "A stray cat entering the warehouse managed to _______ the motion-sensor security alarm.",
        "options": ["set off", "set up", "set back", "set down"],
        "correct": "set off",
        "hint": "💡 ニュアンスヒント:\n倉庫に入り込んだ野良猫が、人感センサーの防犯アラームを「作動させて（鳴らして）」しまいました。",
        "explanation": "【正解】set off\n\n【日本語解説】\nアラームなどを「作動させる、鳴らす」という意味になり、set offが正解です。\n\n【英語解説】\n'Set off' means to trigger or activate an alarm, device, or explosive."
    },
    {
        "id": "eiken_pre1_fill_in_call_off_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Due to the sudden airline strike, the committee had to _______ the international conference.",
        "options": ["call off", "call for", "call on", "call in"],
        "correct": "call off",
        "hint": "💡 ニュアンスヒント:\n突然の航空会社のストライキのせいで、委員会は国際会議を「中止（キャンセル）」せねばなりませんでした。",
        "explanation": "【正解】call off\n\n【日本語解説】\n「〜を中止する、キャンセルする」という意味になり、call offが正解です。\n\n【英語解説】\n'Call off' means to cancel an event, game, or scheduled activity."
    },
    {
        "id": "eiken_pre1_fill_in_look_into_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The police department promised the mayor that they would _______ the cause of the fire immediately.",
        "options": ["look into", "look down on", "look up to", "look dictionary"],
        "correct": "look into",
        "hint": "💡 ニュアンスヒント:\n警察署は市長に対して、火災の原因を即座に「調査する」ことを約束しました。",
        "explanation": "【正解】look into\n\n【日本語解説】\n「（原因や問題を）調査する、調べる」という意味になり、look intoが正解です。\n\n【英語解説】\n'Look into' means to investigate or examine the facts of a situation, problem, or crime."
    },
    {
        "id": "eiken_pre1_fill_in_take_in_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Many naive consumers were _______ by the fraudulent online shop and lost their money.",
        "options": ["taken in", "taken after", "taken over", "taken on"],
        "correct": "taken in",
        "hint": "💡 ニュアンスヒント:\n多くの無邪気な（だまされやすい）消費者が、詐欺的なオンラインショップに「だまされ」、お金を失いました。",
        "explanation": "【正解】taken in\n\n【日本語解説】\n受動態 were taken in の形で「だまされる」という意味になり、taken inが正解です。\n\n【英語解説】\n'Take in' (passive: 'be taken in') means to cheat, deceive, or trick someone."
    },
    {
        "id": "eiken_pre1_fill_in_get_along_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The new employee is extremely outgoing and quickly learned to _______ well with his colleagues.",
        "options": ["get along", "get over", "get by", "get across"],
        "correct": "get along",
        "hint": "💡 ニュアンスヒント:\n新しい従業員は極めて社交的で、すぐに同僚たちと良好に「仲良くやっていく」ことを覚えました。",
        "explanation": "【正解】get along\n\n【日本語解説】\n「（人と）仲良くやっていく」という意味になり、get alongが正解です。\n\n【英語解説】\n'Get along' means to have a friendly and harmonious relationship with others."
    },
    {
        "id": "eiken_pre1_fill_in_put_off_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Because of the sudden storm, the soccer match was _______ until the following weekend.",
        "options": ["put off", "put on", "put forward", "put through"],
        "correct": "put off",
        "hint": "💡 ニュアンスヒント:\n突然の嵐のせいで、サッカーの試合は次の週末まで「延期されました」。",
        "explanation": "【正解】put off\n\n【日本語解説】\n受動態 was put off の形で、試合が「延期される」という意味になり、put offが正解です。\n\n【英語解説】\n'Put off' means to postpone or delay an event or activity to a later time."
    },
    {
        "id": "eiken_pre1_fill_in_set_up_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The charity organization intends to _______ a temporary food kitchen for the disaster victims.",
        "options": ["set up", "set back", "set off", "set down"],
        "correct": "set up",
        "hint": "💡 ニュアンスヒント:\nそのチャリティー組織は、被災者のために一時的な炊き出し（フードキッチン）を「設立する（設置する・準備する）」ことを意図しています。",
        "explanation": "【正解】set up\n\n【日本語解説】\n施設や組織を「設置する、設立する」という意味になり、set upが正解です。\n\n【英語解説】\n'Set up' means to establish, build, or prepare an organization, system, or facility."
    },
    {
        "id": "eiken_pre1_fill_in_bring_about_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The new environmental legislation is expected to _______ significant reductions in carbon emissions.",
        "options": ["bring about", "bring off", "bring up", "bring down"],
        "correct": "bring about",
        "hint": "💡 ニュアンスヒント:\n新しい環境法案により、炭素排出量の大幅な削減が「もたらされる（引き起こされる）」と期待されています。",
        "explanation": "【正解】bring about\n\n【日本語解説】\n「（変化や結果などを）引き起こす、もたらす」という意味になり、bring aboutが正解です。\n\n【英語解説】\n'Bring about' means to cause something to happen; to usher in changes."
    },
    {
        "id": "eiken_pre1_fill_in_look_down_on_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "It is highly unethical of the wealthy executive to _______ the low-income workers.",
        "options": ["look down on", "look up to", "look into", "look after"],
        "correct": "look down on",
        "hint": "💡 ニュアンスヒント:\n裕福な役員が、低所得の労働者たちを「見下す（軽蔑する）」のは、極めて非倫理的です。",
        "explanation": "【正解】look down on\n\n【日本語解説】\n「〜を見下す、軽蔑する」という意味になり、look down onが正解です。\n\n【英語解説】\n'Look down on' means to regard someone or something as inferior or unworthy of respect."
    },
    {
        "id": "eiken_pre1_fill_in_take_after_1",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "With her outstanding mathematical talent, the young girl really seems to _______ her mother.",
        "options": ["take after", "take on", "take over", "take in"],
        "correct": "take after",
        "hint": "💡 ニュアンスヒント:\n彼女の卓越した数学的才能を見ると、その少女は本当に母親に「似ている（そっくりである）」ように思われます。",
        "explanation": "【正解】take after\n\n【日本語解説】\n「（親などに容姿や性格が）似ている」という意味になり、take afterが正解です。\n\n【英語解説】\n'Take after' means to resemble a parent or older relative in appearance or character."
    }
];

function main() {
    let fileContent = fs.readFileSync(targetFilePath, 'utf8');

    // 1. eiken_pre1_vocab_questions の末尾に newVocabQuestions を追記する
    // eiken_pre1_vocab_questions の最後のIDは "id": "eiken_pre1_vocab_yield_to" です。
    const vocabAnchor = `"id": "eiken_pre1_vocab_yield_to"`;
    if (!fileContent.includes(vocabAnchor)) {
        console.error('ERROR: Vocab anchor yield_to not found');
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

    let vocabAppend = ',\n' + newVocabQuestions.map(q => {
        return `    {\n        "id": "${q.id}",\n        "type": "${q.type}",\n        "mode": "${q.mode}",\n        "examSection": "${q.examSection}",\n        "taskLabel": "${q.taskLabel}",\n        "question": ${JSON.stringify(q.question)},\n        "options": ${JSON.stringify(q.options)},\n        "correct": ${JSON.stringify(q.correct)},\n        "hint": ${JSON.stringify(q.hint)},\n        "explanation": ${JSON.stringify(q.explanation)}\n    }`;
    }).join(',\n');

    // まず vocab 配列に追記
    fileContent = fileContent.substring(0, absoluteVocabClosingIndex) + vocabAppend + fileContent.substring(absoluteVocabClosingIndex);

    // 2. eiken_pre1_fill_in_blank_questions の末尾に newFillQuestions を追記する
    // eiken_pre1_fill_in_blank_questions の最後のIDは "id": "eiken_pre1_fill_in_yield_to_0" です。
    const fillAnchor = `"id": "eiken_pre1_fill_in_yield_to_0"`;
    if (!fileContent.includes(fillAnchor)) {
        console.error('ERROR: Fill anchor yield_to_0 not found');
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

    let fillAppend = ',\n' + newFillQuestions.map(q => {
        return `    {\n        "id": "${q.id}",\n        "type": "${q.type}",\n        "mode": "${q.mode}",\n        "examSection": "${q.examSection}",\n        "taskLabel": "${q.taskLabel}",\n        "question": ${JSON.stringify(q.question)},\n        "options": ${JSON.stringify(q.options)},\n        "correct": ${JSON.stringify(q.correct)},\n        "hint": ${JSON.stringify(q.hint)},\n        "explanation": ${JSON.stringify(q.explanation)}\n    }`;
    }).join(',\n');

    // fill_in 配列に追記
    fileContent = fileContent.substring(0, absoluteFillClosingIndex) + fillAppend + fileContent.substring(absoluteFillClosingIndex);

    fs.writeFileSync(targetFilePath, fileContent, 'utf8');
    console.log('Successfully compiled and merged 50 vocab and 50 fill-in-blank questions (Phase 3) into vocab_units.js!');
}

main();
