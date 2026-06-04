import fs from 'fs';

const targetFilePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_pre1/vocab_units.js';

// === Phase 6 Vocab Questions (前半25選 - 最重要形容詞・副詞) ===
const newVocabQuestions = [
    {
        "id": "eiken_pre1_vocab_ambiguous_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "ambiguous",
        "options": ["曖昧な、多義の、不明瞭な", "明確な、疑いのない", "単純な、初歩的な", "一時的な、はかない"],
        "correct": "曖昧な、多義の、不明瞭な",
        "hint": "💡 品詞: adjective (形容詞) / 頭文字: aで始まる9文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】曖昧な、複数の意味に取れる、不明瞭な\n【例文】The contract was so ambiguous that both parties interpreted it differently.\n【訳】その契約書は非常に曖昧だったため、双方が異なる解釈をしてしまった。\n\n💡【プロのアドバイス】\n1つの表現が2つ以上の意味に解釈できる「不確かさ・曖昧さ」を指す最重要単語です。対義語は `clear` や `unambiguous` です。名詞形は `ambiguity` です。"
    },
    {
        "id": "eiken_pre1_vocab_arbitrary_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "arbitrary",
        "options": ["任意の、独断的な、勝手な", "合理的な、計画的な", "伝統的な、保守的な", "公式な、承認された"],
        "correct": "任意の、独断的な、勝手な",
        "hint": "💡 品詞: adjective (形容詞) / 頭文字: aで始まる9文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】任意の、独断的な、論理的根拠のない勝手な\n【例文】The choice of the winner seemed completely arbitrary to the audience.\n【訳】勝者の選定は、観客にとって完全に独断的（不公平）に思えた。\n\n💡【プロのアドバイス】\n計画や客観的な規則に基づかず、個人の主観やその場の思いつきで「勝手に、独断で決める」というニュアンスを持ちます。社会論説や法学トピックの超重要ワードです。"
    },
    {
        "id": "eiken_pre1_vocab_coherent_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "coherent",
        "options": ["一貫した、筋の通った、まとまりのある", "矛盾した、支離滅裂な", "曖昧な、不明瞭な", "過剰な、余分な"],
        "correct": "一貫した、筋の通った、まとまりのある",
        "hint": "💡 品詞: adjective (形容詞) / 頭文字: cで始まる8文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】（話や計画が）一貫した、筋の通った、まとまりのある\n【例文】He failed to present a coherent explanation for his sudden absence.\n【訳】彼は、突然の欠席に対して筋の通った（納得のいく）説明を提示することができなかった。\n\n💡【プロのアドバイス】\n論理のパーツがしっかりと結びつき、全体として「首尾一貫している」状態を表します。英語のライティングでも 'coherent essay'（一貫性のある作文）として頻出します。名詞形は `coherence` です。"
    },
    {
        "id": "eiken_pre1_vocab_subtle_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "subtle",
        "options": ["微妙な、繊細な、捉えがたい", "明らかな、目立つ", "強力な、激しい", "単純な、易しい"],
        "correct": "微妙な、繊細な、捉えがたい",
        "hint": "💡 品詞: adjective (形容詞) / bを含むが発音しない6文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】微妙な、繊細な、捉えがたいほどかすかな\n【例文】There was a subtle change in her tone of voice during the interview.\n【訳】面接中、彼女の声のトーンに微妙な（かすかな）変化があった。\n\n💡【プロのアドバイス】\n発音は「サトル」で、bを発音しません。肉眼や一見しただけでは気付きにくい「極めて微妙で繊細な違い・ニュアンス」を指す知的な形容詞です。"
    },
    {
        "id": "eiken_pre1_vocab_ubiquitous_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "ubiquitous",
        "options": ["至る所にある、偏在する、どこにでもある", "稀な、絶滅寸前の", "隠された、秘密の", "局所的な、限定された"],
        "correct": "至る所にある、偏在する、どこにでもある",
        "hint": "💡 品詞: adjective (形容詞) / 頭文字: uで始まる10文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】至る所にある、偏在する、どこにでもある\n【例文】Smartphones have become ubiquitous in modern society.\n【訳】スマートフォンは現代社会において至る所にある（普及しきっている）。\n\n💡【プロのアドバイス】\nITや現代技術の普及を論じる文章の最頻出ワードです。空気のように「どこにでも当たり前に存在する」状態を上品に表現します。名詞形は `ubiquity` です。"
    },
    {
        "id": "eiken_pre1_vocab_inevitable_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "inevitable",
        "options": ["避けられない、必然の、不可避の", "回避可能な、不確実な", "一時的な、偶発的な", "無害な、安全な"],
        "correct": "避けられない、必然の、不可避の",
        "hint": "💡 品詞: adjective (形容詞) / 頭文字: iで始まる10文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】避けられない、必然の、不可避の\n【例文】With the dark clouds approaching, a heavy rainstorm was inevitable.\n【訳】暗雲が近づいており、激しい豪雨は避けられなかった。\n\n💡【プロのアドバイス】\n状況や自然の法則からして、どうあがいても「防ぐことができない、必然的に起こる（unavoidable）」状態を指します。名詞形は `inevitability` です。副詞形 `inevitably` も超頻出です。"
    },
    {
        "id": "eiken_pre1_vocab_plausible_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "plausible",
        "options": ["もっともらしい、妥当な、信ぴょう性のある", "信じがたい、ばかげた", "理論上の、架空の", "複雑な、難解な"],
        "correct": "もっともらしい、妥当な、信ぴょう性のある",
        "hint": "💡 品詞: adjective (形容詞) / 頭文字: pで始まる9文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】もっともらしい、妥当な、一見信ぴょう性のある\n【例文】Her alibi sounded plausible, but the police still decided to check it.\n【訳】彼女のアリバイはもっともらしく（信ぴょう性があるように）聞こえたが、警察は依然として検証することにした。\n\n💡【プロのアドバイス】\n100%真実と決まったわけではないが、論理的に筋が通っていて「十分にあり得る、納得がいく（believable / reasonable）」状態を指します。対義語は `implausible` です。"
    },
    {
        "id": "eiken_pre1_vocab_profound_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "profound",
        "options": ["深い、深刻な、深遠な", "浅い、表面的な", "軽微な、ささいな", "一時的な、急な"],
        "correct": "深い、深刻な、深遠な",
        "hint": "💡 品詞: adjective (形容詞) / 頭文字: pで始まる8文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】（影響や知識が）深い、深刻な、深遠な\n【例文】The internet has had a profound impact on global communication.\n【訳】インターネットは、世界のコミュニケーションに深い（多大な）影響を与えてきた。\n\n💡【プロのアドバイス】\n物理的な深さではなく、影響、変化、悲しみ、知識などが「極めて深い、重大な（deep / significant）」状態を指します。'profound impact'（多大な影響）は頻出表現です。"
    },
    {
        "id": "eiken_pre1_vocab_superficial_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "superficial",
        "options": ["表面的な、浅薄な、うわべだけの", "深い、本質的な", "厳格な、徹底的な", "永続的な、不変の"],
        "correct": "表面的な、浅薄な、うわべだけの",
        "hint": "💡 品詞: adjective (形容詞) / 頭文字: sで始まる12文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】表面的な、浅薄な、本質を突いていないうわべだけの\n【例文】The book only gives a superficial analysis of the complex crisis.\n【訳】その本は、複雑な危機について表面的な分析しか与えていない。\n\n💡【プロのアドバイス】\n物事の深い本質に踏み込まず、表面上の部分（skin-deep）だけで終始しているネガティブなニュアンスを含みます。対義語は `profound` や `deep` です。"
    },
    {
        "id": "eiken_pre1_vocab_vulnerable_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "vulnerable",
        "options": ["脆弱な、傷つきやすい、攻撃されやすい", "強靭な、無敵の", "安全な、保護された", "冷淡な、無関心な"],
        "correct": "脆弱な、傷つきやすい、攻撃されやすい",
        "hint": "💡 品詞: adjective (形容詞) / 頭文字: vで始まる10文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】脆弱な、傷つきやすい、攻撃や病気に対し無防備な\n【例文】Elderly people are particularly vulnerable to influenza in winter.\n【訳】高齢者は、冬場インフルエンザに対して特に脆弱（感染しやすい）である。\n\n💡【プロのアドバイス】\n物理的、精神的、社会的な弱さを表す超重要単語です。`be vulnerable to ...`（〜に対して脆弱である、〜の影響を受けやすい）の形で非常によく出題されます。名詞形は `vulnerability` です。"
    },
    {
        "id": "eiken_pre1_vocab_rigorous_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "rigorous",
        "options": ["厳格な、徹底的な、厳しい", "大雑把な、寛大な", "一時的な、適当な", "単純な、簡易な"],
        "correct": "厳格な、徹底的な、厳しい",
        "hint": "💡 品詞: adjective (形容詞) / 頭文字: rで始まる8文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】厳格な、徹底的な、一切の妥協のない厳しい\n【例文】All candidates must pass a rigorous academic screening process.\n【訳】すべての候補者は、厳しい学術的選考プロセスを通過しなければならない。\n\n💡【プロのアドバイス】\nルールや調査、試験などが「極めて厳密で徹底的である（strict / thorough）」状態を指します。'rigorous testing'（厳格なテスト）や 'rigorous scientific research'（厳密な科学研究）などは定番です。"
    },
    {
        "id": "eiken_pre1_vocab_compatible_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "compatible",
        "options": ["互換性のある、調和する、矛盾しない", "不適合な、相容れない", "一時的な、過渡的な", "複雑な、多機能の"],
        "correct": "互換性のある、調和する、矛盾しない",
        "hint": "💡 品詞: adjective (形容詞) / 頭文字: cで始まる10文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】互換性のある、（意見や性格が）調和する、両立可能な\n【例文】The new software is not compatible with older operating systems.\n【訳】その新しいソフトウェアは、古いOS（オペレーティングシステム）とは互換性がない。\n\n💡【プロのアドバイス】\nIT分野の「互換性がある」に加え、人間関係やシステムにおいて「仲良くやっていける、矛盾なく両立できる」という意味を持ちます。`be compatible with ...` の形で頻出します。対義語は `incompatible` です。"
    },
    {
        "id": "eiken_pre1_vocab_intricate_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "intricate",
        "options": ["複雑な、込み入った、精緻な", "単純な、わかりやすい", "一般的な、普通の", "壊れやすい、脆弱な"],
        "correct": "複雑な、込み入った、精緻な",
        "hint": "💡 品詞: adjective (形容詞) / 頭文字: iで始まる9文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】複雑な、込み入った、細部が精緻な\n【例文】The watchmaker carefully assembled the intricate gears of the pocket watch.\n【訳】時計職人は、懐中時計の複雑な（精緻な）歯車を注意深く組み立てた。\n\n💡【プロのアドバイス】\n単に難しい（difficult / complex）だけでなく、数多くの細かいパーツや要素が絡み合って「非常に細かく精緻にできている」状態を表します。"
    },
    {
        "id": "eiken_pre1_vocab_unprecedented_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "unprecedented",
        "options": ["前例のない、史上初の", "ありふれた、従来通りの", "予想された、想定内の", "一時的な、過渡的な"],
        "correct": "前例のない、史上初の",
        "hint": "💡 品詞: adjective (形容詞) / precedent（前例）の対義語の形容詞形",
        "explanation": "【品詞】adjective (形容詞)\n【意味】前例のない、かつて一度も起こったことのない、史上初の\n【例文】The company experienced an unprecedented growth in sales last year.\n【訳】その企業は、昨年、前例のない（空前の）売上成長を経験した。\n\n💡【プロのアドバイス】\nprecedent（前例）に否定の un- と形容詞尾 -ed が合わさった言葉で、過去の歴史において「類を見ない、これまでに例がない」状態を指す時事・科学トピックの定番形容詞です。"
    },
    {
        "id": "eiken_pre1_vocab_abruptly_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "abruptly",
        "options": ["突然に、不意に、急激に", "徐々に、段階的に", "一貫して、常に", "意図的に、故意に"],
        "correct": "突然に、不意に、急激に",
        "hint": "💡 品詞: adverb (副詞) / 頭文字: aで始まる8文字の単語",
        "explanation": "【品詞】adverb (副詞)\n【意味】突然に、不意に、急に\n【例文】The press conference ended abruptly when the politician refused to answer further.\n【訳】その政治家がこれ以上の回答を拒否したため、記者会見は突然（不意に）終了した。\n\n💡【プロのアドバイス】\n形容詞 `abrupt`（突然の、無愛想な）の副詞形です。何の予告や前触れもなく、物事が「唐突に起こる（suddenly / without warning）」様子を表します。"
    },
    {
        "id": "eiken_pre1_vocab_implicitly_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "implicitly",
        "options": ["暗黙のうちに、それとなく", "明白に、はっきりと", "一時的に、臨時に", "自発的に、進んで"],
        "correct": "暗黙のうちに、それとなく",
        "hint": "💡 品詞: adverb (副詞) / explicitの対義語の副詞形",
        "explanation": "【品詞】adverb (副詞)\n【意味】暗黙のうちに、それとなく、言葉にせず間接的に\n【例文】The supervisor implicitly approved the plan by not raising any objections.\n【訳】上司は、一切の異議を唱えないことによって、その計画を暗黙のうちに承認した。\n\n💡【プロのアドバイス】\nはっきりと口で言わずとも、態度や文脈から「それとなく（indirectly / without speaking）」伝えている様子を指します。対義語は `explicitly`（明白に、露骨に）です。"
    },
    {
        "id": "eiken_pre1_vocab_reluctantly_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "reluctantly",
        "options": ["しぶしぶ、不本意ながら、いやいや", "自発的に、喜んで", "突然に、不意に", "厳格に、きっちりと"],
        "correct": "しぶしぶ、不本意ながら、いやいや",
        "hint": "💡 品詞: adverb (副詞) / 頭文字: rで始まる11文字の単語",
        "explanation": "【品詞】adverb (副詞)\n【意味】しぶしぶ、不本意ながら、気が進まないまま\n【例文】The store owner reluctantly agreed to give the customer a full refund.\n【訳】店のオーナーは、しぶしぶ顧客に全額返金することに同意した。\n\n💡【プロのアドバイス】\n形容詞 `reluctant`（気が進まない、嫌がる）の副詞形で、本心ではやりたくないが「妥協や義務感から仕方なく行う（unwillingly）」様子を表します。対義語は `willingly` や `voluntarily` です。"
    },
    {
        "id": "eiken_pre1_vocab_simultaneously_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "simultaneously",
        "options": ["同時に、一斉に", "順次に、交互に", "事前に、前もって", "意図的に、わざと"],
        "correct": "同時に、一斉に",
        "hint": "💡 品詞: adverb (副詞) / 頭文字: sで始まる14文字の単語",
        "explanation": "【品詞】adverb (副詞)\n【意味】同時に、一斉に、並行して\n【例文】The two books were published simultaneously in both New York and London.\n【訳】その2冊の本は、ニューヨークとロンドンの両方で同時に出版された。\n\n💡【プロのアドバイス】\n複数のイベントが「寸分のズレもなく同じタイミングで（at the exact same time）」発生する様子を表します。形容詞形は `simultaneous` です。"
    },
    {
        "id": "eiken_pre1_vocab_subsequently_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "subsequently",
        "options": ["その後に、続いて、次に", "事前に、それより前に", "同時に、並行して", "突然に、突発的に"],
        "correct": "その後に、続いて、次に",
        "hint": "💡 品詞: adverb (副詞) / sequence（順序）に関連する12文字の副詞",
        "explanation": "【品詞】adverb (副詞)\n【意味】その後に、続いて、次に\n【例文】The suspect was arrested and subsequently charged with armed robbery.\n【訳】容疑者は逮捕され、その後に武装強盗罪で起訴された。\n\n💡【プロのアドバイス】\nある出来事の「後に続いて（later / afterwards）」次の出来事が発生する様子を示す、接続詞的に非常によく使われる上品な副詞です。形容詞形は `subsequent` です。"
    },
    {
        "id": "eiken_pre1_vocab_inherently_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "inherently",
        "options": ["本質的に、生まれつき、本質上", "表面上は、うわべは", "一時的に、偶発的に", "環境によって、後天的に"],
        "correct": "本質的に、生まれつき、本質上",
        "hint": "💡 品詞: adverb (副詞) / 頭文字: iで始まる10文字の単語",
        "explanation": "【品詞】adverb (副詞)\n【意味】本質的に、生まれつき、本来備わっている性質上\n【例文】Investing in the stock market is inherently risky.\n【訳】株式市場への投資は、本質的にリスクを伴うものである。\n\n💡【プロのアドバイス】\n外部から付加されたのではなく、その物事・人物の「内側に元々から備わっている（by nature / intrinsically）」本質的な要素を指します。形容詞形は `inherent` です。"
    },
    {
        "id": "eiken_pre1_vocab_adverse_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "adverse",
        "options": ["不都合な、有害な、逆境の", "好都合な、有益な", "一時的な、些細な", "公式な、承認された"],
        "correct": "不都合な、有害な、逆境の",
        "hint": "💡 品詞: adjective (形容詞) / 頭文字: aで始まる7文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】（条件や影響が）不都合な、逆の、有害な、逆境の\n【例文】The drug trial was suspended due to unexpected adverse reactions.\n【訳】その新薬試験は、予期しない有害反応（副作用）のために一時中断された。\n\n💡【プロのアドバイス】\n目標達成にとって「都合が悪く、有害な影響を及ぼす（unfavorable / harmful）」状態を指します。'adverse effects/reactions'（副作用、有害な悪影響）は最頻出の組み合わせです。名詞形は `adversity`（逆境、災難）です。"
    },
    {
        "id": "eiken_pre1_vocab_feasible_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "feasible",
        "options": ["実行可能な、実現性の高い", "不可能な、実現不可能な", "一時的な、試験的な", "理論上の、学術的な"],
        "correct": "実行可能な、実現性の高い",
        "hint": "💡 品詞: adjective (形容詞) / 頭文字: fで始まる8文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】（計画や予算が）実行可能な、実現可能性の高い\n【例文】The engineers confirmed that building the bridge in two years is feasible.\n【訳】技術者たちは、2年間でその橋を建設することは実行可能であると確認した。\n\n💡【プロのアドバイス】\n理論上だけでなく、予算、技術、時間などの「現実的条件において十分に成し遂げられる（practically possible）」状態を指します。名詞形は `feasibility`（実行可能性）です。"
    },
    {
        "id": "eiken_pre1_vocab_skeptical_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "skeptical",
        "options": ["懐疑的な、疑い深い", "確信している、信じ込んでいる", "無関心な、どうでもいい", "楽観的な、前向きな"],
        "correct": "懐疑的な、疑い深い",
        "hint": "💡 品詞: adjective (形容詞) / 頭文字: sで始まる9文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】（主張や計画に対して）懐疑的な、疑い深い\n【例文】Most scientists remain skeptical about the claim of cold fusion.\n【訳】ほとんどの科学者は、常温核融合の主張に対して依然として懐疑的である。\n\n💡【プロのアドバイス】\n証拠が不十分であるため、「簡単には信用せず疑っている（doubtful）」状態を表します。`be skeptical about/of ...`（〜に懐疑的である）という表現で頻出します。名詞形は `skepticism` です。"
    },
    {
        "id": "eiken_pre1_vocab_redundant_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "redundant",
        "options": ["余剰の、余分な、重複して無駄な", "不足している、欠乏した", "不可欠な、必要な", "最新の、革新的な"],
        "correct": "余剰の、余分な、重複して無駄な",
        "hint": "💡 品詞: adjective (形容詞) / 頭文字: rで始まる9文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】（説明や人員が）余剰の、余分な、重複していて無駄な\n【例文】The editor cut out redundant sentences to make the article clearer.\n【訳】編集者は、記事をより明快にするために重複して余分な（無駄な）文をカットした。\n\n💡【プロのアドバイス】\n必要のない余分なものが重複しており「無駄（unnecessary）」になっているニュアンスを含みます。また、イギリス英語では `be made redundant` で「（人員整理で）解雇される」という意味になり、こちらも英検準1級の重要表現です。"
    },
    {
        "id": "eiken_pre1_vocab_virtually_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "virtually",
        "options": ["実質的に、ほとんど、事実上", "理論上は、名目上は", "部分的に、少しだけ", "完全に、100%"],
        "correct": "実質的に、ほとんど、事実上",
        "hint": "💡 品詞: adverb (副詞) / virtual（仮想の/実質上の）の副詞形",
        "explanation": "【品詞】adverb (副詞)\n【意味】実質的に、ほとんど、事実上\n【例文】With no money left, the project is virtually finished.\n【訳】資金が残っていないため、プロジェクトは事実上（ほとんど）終了している。\n\n💡【プロのアドバイス】\n100%完璧に一致するわけではないが、効果や実態としては「ほぼそれに等しい、実質的に（almost completely）」という状態を指します。VRの仮想的な意味よりも、論説文ではこの「実質的に、事実上」という意味での出題が圧倒的多数です。"
    }
];

// === Phase 6 Vocab Questions (後半25選 - 高度なイディオム) ===
const remainingVocabQuestions = [
    {
        "id": "eiken_pre1_vocab_at_all_costs_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "at all costs",
        "options": ["どんな犠牲を払っても、是が非でも", "無料で、タダで", "せいぜい、最高でも", "場合によっては"],
        "correct": "どんな犠牲を払っても、是が非でも",
        "hint": "💡 品詞: idiom (熟語) / costs（コスト）を含む表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】どんな犠牲を払っても、是が非でも、絶対に\n【例文】We must prevent the system shutdown at all costs.\n【訳】私たちは、どんな犠牲を払っても（絶対に）システムのシャットダウンを防がなければならない。\n\n💡【プロのアドバイス】\nどれほどの労力、お金、困難が伴おうとも「何が何でもやり遂げる」という強い決意を表す表現です。単数形の `at any cost` としても同様に使われます。"
    },
    {
        "id": "eiken_pre1_vocab_by_and_large_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "by and large",
        "options": ["概して、全体的に見て、だいたい", "詳細に、厳密に言えば", "徐々に、少しずつ", "偶然に、たまたま"],
        "correct": "概して、全体的に見て、だいたい",
        "hint": "💡 品詞: idiom (熟語) / andを含む3語の表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】概して、全体的に見て、大体において\n【例文】By and large, the new government policies have been well received.\n【訳】全体的に見て（大体において）、新しい政府の方針は好評を得ている。\n\n💡【プロのアドバイス】\n細かい例外は除き、全体を大きく「概観したときに言える事実」を述べる際に用いる知的なイディオムです。`mostly` や `generally speaking` と同義です。"
    },
    {
        "id": "eiken_pre1_vocab_in_a_nutshell_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "in a nutshell",
        "options": ["極めて簡潔に言えば、一言で言えば", "詳細に説明すると", "内密に言えば、ここだけの話", "誇張して言えば"],
        "correct": "極めて簡潔に言えば、一言で言えば",
        "hint": "💡 品詞: idiom (熟語) / nutshell（木の実の殻）を含む表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】極めて簡潔に言えば、要約すると、一言で言えば\n【例文】To put it in a nutshell, the project failed due to poor planning.\n【訳】極めて簡潔に言えば、プロジェクトは計画不足のために失敗した。\n\n💡【プロのアドバイス】\nnutshell（木の実の硬い殻）の中に収まるほど「非常に小さくまとめる」ということから、「簡潔に要約して言うと」という意味になる定番の口語・書き言葉表現です。"
    },
    {
        "id": "eiken_pre1_vocab_on_the_brink_of_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "on the brink of",
        "options": ["〜の瀬戸際で、今にも〜しそうで", "〜のすぐ後で", "〜から遠く離れて", "〜に反して"],
        "correct": "〜の瀬戸際で、今にも〜しそうで",
        "hint": "💡 品詞: idiom (熟語) / brink（崖の縁）を含む表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜の瀬戸際で、今にも〜しそうな局面に立って\n【例文】The rare species of tiger is currently on the brink of extinction.\n【訳】その希少な種のトラは、現在、絶滅の瀬戸際に瀕している。\n\n💡【プロのアドバイス】\nbrink（崖や水際のすれすれの「縁」）から転じて、破産、戦争、絶滅など「非常に重大で悪い状態に今にも陥りそうな境界線にいる」様子を指します。'on the verge of' とほぼ同義です。"
    },
    {
        "id": "eiken_pre1_vocab_for_the_sake_of_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "for the sake of",
        "options": ["〜のために、〜を目的として、〜の利益のために", "〜の代わりに", "〜のせいで、〜が原因で", "〜に関わらず"],
        "correct": "〜のために、〜を目的として、〜の利益のために",
        "hint": "💡 品詞: idiom (熟語) / sake（目的/利益）を含む表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜のために、〜の利益（目的）を考えて\n【例文】They moved to the suburbs for the sake of their children's health.\n【訳】彼らは子供たちの健康のために（健康を考えて）郊外へ引っ越した。\n\n💡【プロのアドバイス】\n誰かの幸せ・利益のため、あるいはある特定の目標を「達成する目的で」という文脈で使われる定番イディオムです。'for one's sake'（自分のために）の形でもよく出ます。"
    },
    {
        "id": "eiken_pre1_vocab_in_terms_of_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "in terms of",
        "options": ["〜の観点から、〜に関して、〜の点では", "〜の代わりに、〜の代理として", "〜にも関わらず、〜を無視して", "〜の結果として"],
        "correct": "〜の観点から、〜に関して、〜の点では",
        "hint": "💡 品詞: idiom (熟語) / terms（言葉/条件）を含む超重要表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜の観点から、〜に関して、〜の点においては\n【例文】In terms of quality, their products are second to none.\n【訳】品質の点においては、彼らの製品は誰にも負けない（最高である）。\n\n💡【プロのアドバイス】\n特定のテーマや側面に焦点を当てて「〜の面から言うと、〜の観点では」と論じる際、論説文ではほぼ100%見かける極めて重要なフレーズです。"
    },
    {
        "id": "eiken_pre1_vocab_on_behalf_of_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "on behalf of",
        "options": ["〜を代表して、〜に代わって、〜の代理として", "〜に反対して", "〜のおかげで", "〜に加えて"],
        "correct": "〜を代表して、〜に代わって、〜の代理として",
        "hint": "💡 品詞: idiom (熟語) / behalf（代表/代理）を含む表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜を代表して、〜に代わって\n【例文】The attorney spoke on behalf of the injured construction workers.\n【訳】弁護士は、怪我をした建設作業員たちを代表して（彼らに代わって）発言した。\n\n💡【プロのアドバイス】\n他の人々を代表して、あるいはその人々の「代理・利益のために（as a representative of ...）」行動を起こす際に用いられます。"
    },
    {
        "id": "eiken_pre1_vocab_by_virtue_of_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "by virtue of",
        "options": ["〜のおかげで、〜の力によって、〜の理由で", "〜に反して", "〜を無視して", "〜の代わりに"],
        "correct": "〜のおかげで、〜の力によって、〜の理由で",
        "hint": "💡 品詞: idiom (熟語) / virtue（美徳/長所）を含む表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜のおかげで、〜の力によって、〜という理由で\n【例文】She secured the contract by virtue of her outstanding negotiation skills.\n【訳】彼女は、自らの傑出した交渉力のおかげで（交渉力の力によって）契約を獲得した。\n\n💡【プロのアドバイス】\nvirtue（美徳、効力）から来ており、ある優れた能力や制度の「効力・恩恵によって（as a result of / because of）」結果を得られたという上品な表現です。"
    },
    {
        "id": "eiken_pre1_vocab_in_the_long_run_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "in the long run",
        "options": ["結局は、長期的に見れば、長い目で見れば", "急いで、ただちに", "一時的に、差し当たり", "偶然に、運良く"],
        "correct": "結局は、長期的に見れば、長い目で見れば",
        "hint": "💡 品詞: idiom (熟語) / run（走る）を含む期間の表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】結局は、長期的に見れば、長い目で見れば\n【例文】Investing in solar panels is expensive, but it saves money in the long run.\n【訳】ソーラーパネルへの投資は高額だが、長い目で見れば（長期的には）お金の節約になる。\n\n💡【プロのアドバイス】\n差し当たりの目先の利益や状況ではなく、将来的に「最終的な結果として（eventually / over a long period）」どうなるかを論じる定番表現です。対義語は `in the short run` です。"
    },
    {
        "id": "eiken_pre1_vocab_to_some_extent_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "to some extent",
        "options": ["ある程度は、多少は、部分的に", "完全に、100%", "絶対に〜ない", "早急に、大至急"],
        "correct": "ある程度は、多少は、部分的に",
        "hint": "💡 品詞: idiom (熟語) / extent（範囲/程度）を含む表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】ある程度は、多少は、部分的に\n【例文】I agree with your suggestion to some extent, but I still have some concerns.\n【訳】君の提案にはある程度同意するが、依然としていくつかの懸念がある。\n\n💡【プロのアドバイス】\n全面的（fully）ではないが、「部分的に（partly）」あるいは「いくらかは」当てはまるというニュアンスです。`to a certain extent` としても全く同じ意味になります。"
    },
    {
        "id": "eiken_pre1_vocab_at_length_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "at length",
        "options": ["詳細に、長々と、ついに、ようやく", "要約して、手短に", "突然に、不意に", "一時的に、仮に"],
        "correct": "詳細に、長々と、ついに、ようやく",
        "hint": "💡 品詞: idiom (熟語) / length（長さ）を含む表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】詳細に、長々と、ついに、ようやく\n【例文】The committee discussed the proposed environmental regulations at length.\n【訳】委員会は、提案された環境規制について詳細に（長々と）議論した。\n\n💡【プロのアドバイス】\n「非常に長い時間、詳細にわたって（in detail）」物事を行う意味と、「長い時間を経て、ついに（at last）」物事が実現する意味の２つを併せ持つ重要熟語です。"
    },
    {
        "id": "eiken_pre1_vocab_in_accordance_with_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "in accordance with",
        "options": ["〜に従って、〜と一致して、〜の通りに", "〜に反して、〜を無視して", "〜の代わりに", "〜に加えて"],
        "correct": "〜に従って、〜と一致して、〜の通りに",
        "hint": "💡 品詞: idiom (熟語) / accord（調和/一致）から派生した表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】（規則、合意、計画）に従って、〜と一致して\n【例文】The prize money was distributed in accordance with the established rules.\n【訳】賞金は、確立された規則に従って分配された。\n\n💡【プロのアドバイス】\n公式な規則、契約、あるいは他人の意思と「調和した状態で（in agreement with）」物事を進める際に用いる硬い表現です。"
    },
    {
        "id": "eiken_pre1_vocab_on_the_verge_of_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "on the verge of",
        "options": ["〜の瀬戸際で、今にも〜しようとして", "〜から遠ざかって", "〜を目標として", "〜に続いて"],
        "correct": "〜の瀬戸際で、今にも〜しようとして",
        "hint": "💡 品詞: idiom (熟語) / verge（縁/限界）を含む表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜の瀬戸際で、今にも〜しそうで（しようとして）\n【例文】The child was on the verge of crying when he lost his toy.\n【訳】その子供はおもちゃを失くしたとき、今にも泣き出しそうだった（泣き出す瀬戸際だった）。\n\n💡【プロのアドバイス】\nverge（限界、境界線）から来ており、「今にもある新しい状態に変わりそうな瀬戸際」を指します。'on the verge of crying' (今にも泣き出しそう) や 'on the verge of success' (成功の間際) などが代表例です。"
    },
    {
        "id": "eiken_pre1_vocab_with_respect_to_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "with respect to",
        "options": ["〜に関して、〜については、〜の点において", "〜を尊敬して、〜に配慮して", "〜の代わりに", "〜にも関わらず"],
        "correct": "〜に関して、〜については、〜の点において",
        "hint": "💡 品詞: idiom (熟語) / respectを含む重要学術表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜に関して、〜については、〜の点において\n【例文】The two systems are very similar with respect to their processing speed.\n【訳】その2つのシステムは、処理速度の点において非常に似ている。\n\n💡【プロのアドバイス】\n「尊敬」の意味ではなく、「点、関係」という意味の respect に基づき、`concerning` や `regarding`（〜に関して）と同様に使われる非常に洗練されたイディオムです。"
    },
    {
        "id": "eiken_pre1_vocab_in_comparison_with_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "in comparison with",
        "options": ["〜と比較して、〜と比べると", "〜に加えて、〜と同様に", "〜の代わりに、〜ではなくて", "〜に反して"],
        "correct": "〜と比較して、〜と比べると",
        "hint": "💡 品詞: idiom (熟語) / compare（比較する）から派生した表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜と比較して、〜と比べると\n【例文】The price of fuel is still low in comparison with last year's record highs.\n【訳】燃料の価格は、昨年の歴史的高値と比較すると依然として低い。\n\n💡【プロのアドバイス】\n単体で `compared to ...` と表現するのと同様に、2つの物事やデータを対比させて「〜と比べると」と説明する際の標準的なフレーズです。"
    },
    {
        "id": "eiken_pre1_vocab_as_a_rule_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "as a rule",
        "options": ["概して、普通は、原則として", "例外的に、稀に", "絶対に、必ず", "法律上は"],
        "correct": "概して、普通は、原則として",
        "hint": "💡 品詞: idiom (熟語) / rule（規則）に基づく副詞的表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】概して、普通は、原則として、大抵は\n【例文】As a rule, I don't check work emails after seven in the evening.\n【訳】原則として（普通は）、私は夜の7時以降は仕事のメールをチェックしない。\n\n💡【プロのアドバイス】\n例外的なことは除き、日常的な決まりや習慣として「大抵の場合は（usually / generally）」そうである、と述べる際に用いられます。"
    },
    {
        "id": "eiken_pre1_vocab_by_accident_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "by accident",
        "options": ["偶然に、たまたま、意図せず", "故意に、わざと", "突然に、急激に", "安全に、慎重に"],
        "correct": "偶然に、たまたま、意図せず",
        "hint": "💡 品詞: idiom (熟語) / accident（事故）から生じる表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】偶然に、意図せず、たまたま\n【例文】The scientist discovered the new chemical compound by accident.\n【訳】その科学者は、偶然（たまたま）新しい化学化合物を発見した。\n\n💡【プロのアドバイス】\n計画的ではなく、予期しない出来事によって「たまたま発生した（by chance）」状態を指します。対義語は `on purpose` や `deliberately`（故意に）です。"
    },
    {
        "id": "eiken_pre1_vocab_in_contrast_to_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "in contrast to",
        "options": ["〜とは対照的に、〜に反して", "〜と同様に、〜の通りに", "〜に加えて", "〜のおかげで"],
        "correct": "〜とは対照的に、〜に反して",
        "hint": "💡 品詞: idiom (熟語) / contrast（対比）を伴う表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜とは対照的に、〜と全く異なって\n【例文】In contrast to his outgoing sister, the young boy is very shy and quiet.\n【訳】外交的な姉とは対照的に、その少年は非常にシャイで静かである。\n\n💡【プロのアドバイス】\nある人物、事柄、データが、比較対象と「真逆であること・大きく異なっていること」を強調する際の極めて重要な対比表現です。"
    },
    {
        "id": "eiken_pre1_vocab_on_second_thought_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "on second thought",
        "options": ["考え直してみると、やっぱり", "二番目に重要なのは", "事前によく考えて", "突然思い立って"],
        "correct": "考え直してみると、やっぱり",
        "hint": "💡 品詞: idiom (熟語) / thought（思考）を含む転換表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】考え直してみると、やっぱり（最初の意見を変える際に使用）\n【例文】I was going to buy the blue shirt, but on second thought, I prefer the red one.\n【訳】青いシャツを買うつもりだったが、考え直してみると（やっぱり）、赤い方が気に入った。\n\n💡【プロのアドバイス】\n一度決めたことや表明した意見を、「少し熟考してやはり変更する」と伝えるための日常会話・ビジネスで非常に好まれる表現です。通常、単数形で `second thought` として使われます。"
    },
    {
        "id": "eiken_pre1_vocab_in_high_spirits_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "in high spirits",
        "options": ["上機嫌で、意気揚々と、元気いっぱいで", "落ち込んで、意気消沈して", "酔っ払って", "冷静沈着に"],
        "correct": "上機嫌で、意気揚々と、元気いっぱいで",
        "hint": "💡 品詞: idiom (熟語) / spirits（元気/気分）を含む状態表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】上機嫌で、意気揚々と、元気いっぱいの状態で\n【例文】The students were in high spirits after completing their final exams.\n【訳】期末試験を終えた後、生徒たちは上機嫌だった（意気揚々としていた）。\n\n💡【プロのアドバイス】\nspirits（気分・元気を表す複数形）が「高い」ということから、非常に「元気で、気分が高揚し、機嫌が良い（cheerful / happy）」状態を指します。"
    },
    {
        "id": "eiken_pre1_vocab_out_of_the_question_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "out of the question",
        "options": ["論外で、不可能な、絶対に認められない", "無関係で、的外れな", "疑問の余地なく、当然の", "解決済みの"],
        "correct": "論外で、不可能な、絶対に認められない",
        "hint": "💡 品詞: idiom (熟語) / questionを含む強固な否定表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】論外で、不可能な、絶対に許されない\n【例文】Buying a new luxury car this year is completely out of the question.\n【訳】今年新しい高級車を買うことは、完全に論外（不可能）である。\n\n💡【プロのアドバイス】\n議論する価値すらないほど「絶対に不可能である、絶対に受け入れられない（impossible / unacceptable）」という強い否定・禁止を表します。'out of question'（疑いの余地がない）とは意味が異なるため、混同に注意してください。"
    },
    {
        "id": "eiken_pre1_vocab_under_the_circumstances_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "under the circumstances",
        "options": ["このような状況下で、現状では、やむを得ず", "好都合な状況で", "地下の環境で", "例外なく、絶対に"],
        "correct": "このような状況下で、現状では、やむを得ず",
        "hint": "💡 品詞: idiom (熟語) / circumstances（状況）を伴う表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】このような状況下で、現状を考慮すると、やむを得ず\n【例文】Under the circumstances, we decided to cancel the outdoor festival.\n【訳】このような状況下（あいにくの環境）であったため、私たちは屋外フェスティバルを中止することにした。\n\n💡【プロのアドバイス】\n周囲のやむを得ない外部状況を考慮した結果、「現状ではそうせざるを得ない」と決断する文脈で使われます。文頭でカンマを伴って使われることが多いです。"
    },
    {
        "id": "eiken_pre1_vocab_up_to_a_point_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "up to a point",
        "options": ["ある程度までは、多少は", "限界まで、100%", "絶対に〜ない", "特定の場所まで"],
        "correct": "ある程度までは、多少は",
        "hint": "💡 品詞: idiom (熟語) / point（点）を含む限定の表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】ある程度までは、多少は（しかし完全ではない）\n【例文】I agree with your theoretical analysis up to a point.\n【訳】君の理論分析には、ある程度までは同意する（が、それ以上は同意しかねる）。\n\n💡【プロのアドバイス】\n同意や肯定をする際に「ここまでは認めるが、ここから先は認めない」という「限定された範囲でのみ同意する（partly but not completely）」というニュアンスを含みます。"
    },
    {
        "id": "eiken_pre1_vocab_in_light_of_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "in light of",
        "options": ["〜を考慮して、〜の観点から、〜に照らして", "〜を無視して、〜を踏みにじって", "〜の直前に", "〜を明るく照らして"],
        "correct": "〜を考慮して、〜の観点から、〜に照らして",
        "hint": "💡 品詞: idiom (熟語) / light（光）を含む重要時事表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜を考慮して、〜の観点から、〜に照らして\n【例文】In light of recent security concerns, the building will require ID passes for entry.\n【訳】最近のセキュリティ上の懸念を考慮して、その建物は立ち入りにIDパスを要求するようになる。\n\n💡【プロのアドバイス】\n新たな事実や状況という「光に照らして見つめる」ことから、「〜を考慮すると、〜に鑑みて（considering / in view of）」という意味になります。論説・ビジネスの核心的イディオムです。"
    },
    {
        "id": "eiken_pre1_vocab_behind_the_scenes_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須熟語",
        "question": "behind the scenes",
        "options": ["舞台裏で、内密に、裏で糸を引いて", "表立って、公に", "スクリーンの後ろで", "過去に、かつて"],
        "correct": "舞台裏で、内密に、裏で糸を引いて",
        "hint": "💡 品詞: idiom (熟語) / scenes（場面）の裏を示す表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】舞台裏で、公衆の目につかない場所で、内密に、裏で糸を引いて\n【例文】A team of skilled diplomats worked behind the scenes to secure the trade agreement.\n【訳】貿易協定を確実にするために、熟練した外交官のチームが舞台裏（内密）で動いた。\n\n💡【プロのアドバイス】\n劇場の「舞台裏」という第一義から、世間の表舞台には現れないが、「見えないところで重要な役割や調整を行う」という比喩的なトピックで非常によく使われます。"
    }
];

// === Phase 6 Fill-in Questions (前半25選 - 最重要形容詞・副詞) ===
const newFillQuestions = [
    {
        "id": "eiken_pre1_fill_in_ambiguous_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The instructions were too _______, leaving the technicians confused about the correct procedure.",
        "options": ["ambiguous", "coherent", "explicit", "redundant"],
        "correct": "ambiguous",
        "hint": "💡 ニュアンスヒント:\n説明書が「曖昧（不明瞭）」すぎたため、技術者たちは正しい手順について混乱してしまいました。",
        "explanation": "【正解】ambiguous\n\n【日本語解説】\n説明書の内容が不明瞭で、技術者が「混乱した（confused）」と記述されているため、ambiguous（曖昧な）が正解です。\n\n【英語解説】\n'Ambiguous' (adjective) means open to more than one interpretation or not having one obvious meaning, leading to confusion."
    },
    {
        "id": "eiken_pre1_fill_in_arbitrary_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Without a clear evaluation scale, the grading system of the essay exam was criticized as highly _______.",
        "options": ["arbitrary", "rational", "rigorous", "unprecedented"],
        "correct": "arbitrary",
        "hint": "💡 ニュアンスヒント:\n明確な評価基準がないため、その小論文試験の採点システムは非常に「独断的（客観的根拠のない勝手なもの）」であると批判されました。",
        "explanation": "【正解】arbitrary\n\n【日本語解説】\n評価基準の欠如（without clear scale）により、採点が「独断的・勝手（arbitrary）」に行われたという批判の文脈になるため、これが正解です。\n\n【英語解説】\n'Arbitrary' refers to a decision made based on random choice or personal whim, rather than any reason or system."
    },
    {
        "id": "eiken_pre1_fill_in_coherent_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "To secure the funding, the entrepreneurs must present a _______ business plan at the conference.",
        "options": ["coherent", "contradictory", "superficial", "compatible"],
        "correct": "coherent",
        "hint": "💡 ニュアンスヒント:\n資金を確保するために、起業家たちは会議で「一貫した（筋の通った）」ビジネスプランを提示しなければなりません。",
        "explanation": "【正解】coherent\n\n【日本語解説】\n投資家から資金を得るために不可欠な、論理的にまとまりがあり「一貫した（coherent）」事業計画という文脈から、これが正解です。\n\n【英語解説】\n'Coherent' (adjective) describes an argument, theory, or plan that is logical, consistent, and easy to understand."
    },
    {
        "id": "eiken_pre1_fill_in_subtle_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The painter used _______ gradients of color to create a realistic sense of depth in the forest scene.",
        "options": ["subtle", "gigantic", "obvious", "abrupt"],
        "correct": "subtle",
        "hint": "💡 ニュアンスヒント:\n画家は、森の風景にリアルな奥行き感を出すために、色の「微妙な（繊細な）」グラデーションを使用しました。",
        "explanation": "【正解】subtle\n\n【日本語解説】\nリアルな奥行き（depth）を表現するために用いた、目立たない「微妙な・繊細な（subtle）」色の変化という文脈から、これが正解です。\n\n【英語解説】\n'Subtle' means so delicate or precise as to be difficult to analyze or describe, fitting the artistic blending of colors."
    },
    {
        "id": "eiken_pre1_fill_in_ubiquitous_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "In the modern era, high-speed internet connection is virtually _______ in every urban home.",
        "options": ["ubiquitous", "scarce", "redundant", "vulnerable"],
        "correct": "ubiquitous",
        "hint": "💡 ニュアンスヒント:\n現代において、高速インターネット接続は、都市部のすべての家庭で事実上「至る所にある（どこにでもある）」状態です。",
        "explanation": "【正解】ubiquitous\n\n【日本語解説】\n都市のあらゆる家庭（every urban home）に普及して「至る所にある、偏在している」という状態を示すため、ubiquitousが正解です。\n\n【英語解説】\n'Ubiquitous' means present, appearing, or found everywhere, which matches the widespread availability of internet."
    },
    {
        "id": "eiken_pre1_fill_in_inevitable_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "As global oil resources continue to deplete, a transition to alternative energies is _______.",
        "options": ["inevitable", "avoidable", "unprecedented", "redundant"],
        "correct": "inevitable",
        "hint": "💡 ニュアンスヒント:\n世界の石油資源が枯渇し続けるにつれて、代替エネルギーへの移行は「避けられない（必然である）」状態になります。",
        "explanation": "【正解】inevitable\n\n【日本語解説】\n資源の枯渇（deplete）に伴い、新エネルギーへの移行が「避けられない・必然的（inevitable）」であるという論理展開から、これが正解です。\n\n【英語解説】\n'Inevitable' means certain to happen and unavoidable, fitting the resource depletion consequence."
    },
    {
        "id": "eiken_pre1_fill_in_plausible_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Although the alibi sounded _______ at first, detectives soon uncovered a contradiction in the timeline.",
        "options": ["plausible", "implausible", "superficial", "intricate"],
        "correct": "plausible",
        "hint": "💡 ニュアンスヒント:\nそのアリバイは最初は「もっともらしく（信ぴょう性があるように）」聞こえましたが、刑事たちはまもなくタイムライン（時間枠）に矛盾を発見しました。",
        "explanation": "【正解】plausible\n\n【日本語解説】\n逆接の although があり、後に「矛盾（contradiction）」が発覚したとあるため、最初は「もっともらしく思えた」という文脈になり、plausibleが正解です。\n\n【英語解説】\n'Plausible' means believable or reasonable, which contrasts with the subsequent discovery of contradiction."
    },
    {
        "id": "eiken_pre1_fill_in_profound_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The sudden bankruptcy of the major investment bank had a _______ impact on the global financial market.",
        "options": ["profound", "superficial", "minor", "redundant"],
        "correct": "profound",
        "hint": "💡 ニュアンスヒント:\n大手投資銀行の突然の破産は、世界の金融市場に「深い（多大な）」影響を与えました。",
        "explanation": "【正解】profound\n\n【日本語解説】\n大手銀行の破産（bankruptcy）という大事件が市場に与える「極めて深い・深刻な（profound）」影響を指すため、これが正解です。\n\n【英語解説】\n'Profound' (adjective) means very great or intense, commonly paired with 'impact' or 'influence'."
    },
    {
        "id": "eiken_pre1_fill_in_superficial_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Rather than a deep structural reform, the committee only implemented a _______ change to the tax code.",
        "options": ["superficial", "profound", "rigorous", "compatible"],
        "correct": "superficial",
        "hint": "💡 ニュアンスヒント:\n深い構造改革ではなく、委員会は税法に対して「表面的な（うわべだけの）」変更を実施したに留まりました。",
        "explanation": "【正解】superficial\n\n【日本語解説】\n対比表現 `rather than a deep reform`（深い改革ではなく）があるため、対義語となる「表面的な、うわべだけの（superficial）」が正解です。\n\n【英語解説】\n'Superficial' means existing or occurring at or on the surface, contrasting directly with deep structural reform."
    },
    {
        "id": "eiken_pre1_fill_in_vulnerable_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Without adequate online protection, small businesses are highly _______ to advanced cyberattacks.",
        "options": ["vulnerable", "invincible", "redundant", "adverse"],
        "correct": "vulnerable",
        "hint": "💡 ニュアンスヒント:\n十分なオンライン保護がないため、小規模企業は高度なサイバー攻撃に対して非常に「脆弱（無防備）」です。",
        "explanation": "【正解】vulnerable\n\n【日本語解説】\n保護の欠如（without protection）により、攻撃に対して「無防備で傷つきやすい・脆弱である（vulnerable to ...）」という文意から、これが正解です。\n\n【英語解説】\n'Vulnerable' (adjective) means susceptible to physical or emotional attack or harm, paired with the preposition 'to'."
    },
    {
        "id": "eiken_pre1_fill_in_rigorous_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The aerospace company subjects every capsule component to _______ testing before launching into orbit.",
        "options": ["rigorous", "superficial", "compatible", "temporary"],
        "correct": "rigorous",
        "hint": "💡 ニュアンスヒント:\nその宇宙航空企業は、軌道上に打ち上げる前に、カプセルのすべての部品に「厳格な（徹底的な）」テストを課しています。",
        "explanation": "【正解】rigorous\n\n【日本語解説】\n宇宙進出というミスが許されないミッション（aerospace launch）の前に課す「厳しい、厳密な（rigorous）」検査であるため、これが正解です。\n\n【英語解説】\n'Rigorous' means extremely thorough, exhaustive, or accurate, which fits the strict aerospace component testing."
    },
    {
        "id": "eiken_pre1_fill_in_compatible_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The manager decided to hire the candidate because his work ethic was highly _______ with the team culture.",
        "options": ["compatible", "incompatible", "arbitrary", "intricate"],
        "correct": "compatible",
        "hint": "💡 ニュアンスヒント:\nマネージャーは、その候補者の労働倫理（仕事に対する姿勢）がチームの文化と高度に「調和していた（矛盾しなかった）」ため、彼を採用することに決定しました。",
        "explanation": "採用理由（hire the candidate）として、彼の労働態度が既存のチーム文化と「調和する、相性が良い（compatible with ...）」ことを挙げるのが最も論理的です。\n\n【英語解説】\n'Compatible' (adjective) means able to exist or occur together without conflict, widely paired with 'with' to show harmony."
    },
    {
        "id": "eiken_pre1_fill_in_intricate_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The archaeologist discovered an antique vase decorated with _______ patterns representing ancient myths.",
        "options": ["intricate", "simple", "vulnerable", "abrupt"],
        "correct": "intricate",
        "hint": "💡 ニュアンスヒント:\nその考古学者は、古代の神話を表す「複雑で精緻な」模様で装飾されたアンティークの花瓶を発見しました。",
        "explanation": "【正解】intricate\n\n【日本語解説】\n古代の花瓶に彫られた、神話を表す「細かく込み入った、精緻な（intricate）」パターン（模様）という装飾表現から、これが正解です。\n\n【英語解説】\n'Intricate' means very complicated or detailed, especially with many interwoven parts, fitting the decorative pattern context."
    },
    {
        "id": "eiken_pre1_fill_in_unprecedented_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Due to the massive international summit, the city implemented _______ security measures across all train stations.",
        "options": ["unprecedented", "redundant", "compatible", "temporary"],
        "correct": "unprecedented",
        "hint": "💡 ニュアンスヒント:\n大規模な国際サミットのせいで、市はすべての駅において「前例のない（史上空前の）」厳重な警備措置を実施しました。",
        "explanation": "【正解】unprecedented\n\n【日本語解説】\n大規模サミット（massive summit）に伴い、過去に例を見ないほどの極めて厳重な「前例のない（unprecedented）」警備体制が敷かれたという文脈から、これが正解です。\n\n【英語解説】\n'Unprecedented' means never done or known before, describing extreme or exceptional measures."
    },
    {
        "id": "eiken_pre1_fill_in_abruptly_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The transmission _______ cut off during the storm, leaving thousands of viewers in the dark.",
        "options": ["abruptly", "gradually", "implicitly", "willingly"],
        "correct": "abruptly",
        "hint": "💡 ニュアンスヒント:\n嵐の間に放送（電波の送信）が「突然（不意に）」途切れ、何千人もの視聴者が情報から遮断されてしまいました。",
        "explanation": "【正解】abruptly\n\n【日本語解説】\n嵐という突発的要因によって、放送電波が「唐突に、突然に（abruptly）」遮断された（cut off）という様子を表すため、これが正解です。\n\n【英語解説】\n'Abruptly' (adverb) means suddenly and unexpectedly, which matches the sudden breakdown of signal during a storm."
    },
    {
        "id": "eiken_pre1_fill_in_implicitly_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Although no formal rules were written, the employees _______ understood that jeans were not allowed on Fridays.",
        "options": ["implicitly", "explicitly", "reluctantly", "voluntarily"],
        "correct": "implicitly",
        "hint": "💡 ニュアンスヒント:\n公式な規則は書かれていなかったものの、従業員たちは金曜日にジーンズの着用が許可されていないことを「暗黙のうちに」理解していました。",
        "explanation": "【正解】implicitly\n\n【日本語解説】\n書かれた公式な規則がない（no formal rules）にも関わらず、従業員が「暗黙の了解として、それとなく」分かっていたという文脈から、implicitlyが正解です。\n\n【英語解説】\n'Implicitly' means in a way that is not directly expressed; tacitly, which contrasts with written formal rules."
    },
    {
        "id": "eiken_pre1_fill_in_reluctantly_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Because it was raining heavily, the children _______ agreed to play board games inside instead of soccer outside.",
        "options": ["reluctantly", "voluntarily", "implicitly", "simultaneously"],
        "correct": "reluctantly",
        "hint": "💡 ニュアンスヒント:\n大雨が降っていたため、子供たちは外でのサッカーの代わりに、室内でボードゲームをすることに「しぶしぶ（不本意ながら）」同意しました。",
        "explanation": "【正解】reluctantly\n\n【日本語解説】\n外でサッカーをしたかった子供たちが、雨のせいで「気の進まないまま、しぶしぶ（reluctantly）」室内ゲームに妥協したという文脈から、これが正解です。\n\n【英語解説】\n'Reluctantly' means in an unwilling and hesitant way, fitting the children's compromise due to bad weather."
    },
    {
        "id": "eiken_pre1_fill_in_simultaneously_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The online ticketing server crashed when millions of fans _______ tried to buy concert tickets.",
        "options": ["simultaneously", "subsequently", "abruptly", "voluntarily"],
        "correct": "simultaneously",
        "hint": "💡 ニュアンスヒント:\n何百万人ものファンが「同時に」コンサートチケットを買おうと試みたとき、オンラインのチケットサーバーがクラッシュしました。",
        "explanation": "【正解】simultaneously\n\n【日本語解説】\nサーバーがダウンした（crashed）原因として、ファンが一斉に「同じタイミングで同時に（simultaneously）」アクセスしたため、という文脈が最も自然です。\n\n【英語解説】\n'Simultaneously' (adverb) means at the same time, which explains the sudden server overload caused by massive user traffic."
    },
    {
        "id": "eiken_pre1_fill_in_subsequently_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The researchers gathered the initial survey data and _______ published their findings in a prestigious medical journal.",
        "options": ["subsequently", "simultaneously", "implicitly", "abruptly"],
        "correct": "subsequently",
        "hint": "💡 ニュアンスヒント:\n研究者たちは最初のアンケートデータを収集し、「その後に（続いて）」その発見を高名な医学誌で発表しました。",
        "explanation": "【正解】subsequently\n\n【日本語解説】\nデータを収集（gather data）したプロセスに「続いて、その次に（subsequently）」雑誌で発表した、という時間的順序を表すため、これが正解です。\n\n【英語解説】\n'Subsequently' means after a particular thing has happened; afterwards, representing chronological order."
    },
    {
        "id": "eiken_pre1_fill_in_inherently_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Many philosophers argue that human beings are not _______ selfish, but are shaped by their social environments.",
        "options": ["inherently", "superficially", "implicitly", "temporarily"],
        "correct": "inherently",
        "hint": "💡 ニュアンスヒント:\n多くの哲学者たちは、人間は「本質的に（生まれつき）」利己的なのではなく、社会環境によって形成されるのだと主張しています。",
        "explanation": "【正解】inherently\n\n【日本語解説】\n社会環境による後天的影響の対比として、人間が「生まれつき、本来的に（inherently）」利己的（selfish）なわけではない、と論じているため、これが正解です。\n\n【英語解説】\n'Inherently' means in a permanent, essential, or characteristic way; naturally or intrinsically."
    },
    {
        "id": "eiken_pre1_fill_in_adverse_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Due to _______ economic conditions, many small factories in the region were forced to close down.",
        "options": ["adverse", "favorable", "temporary", "redundant"],
        "correct": "adverse",
        "hint": "💡 ニュアンスヒント:\n「不都合な（悪影響の）」経済条件（不況）のせいで、地域の多くの小規模工場が閉鎖に追い込まれました。",
        "explanation": "【正解】adverse\n\n【日本語解説】\n工場が閉鎖（close down）した原因となる「不都合な、有害な（adverse）」不況・経済状況という文脈から、これが正解です。\n\n【英語解説】\n'Adverse' (adjective) means preventing success or development; harmful or unfavorable, commonly paired with 'conditions'."
    },
    {
        "id": "eiken_pre1_fill_in_feasible_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The project manager concluded that the plan was not financially _______ under the current budget limitations.",
        "options": ["feasible", "impossible", "theoretical", "unprecedented"],
        "correct": "feasible",
        "hint": "💡 ニュアンスヒント:\nプロジェクトマネージャーは、現在の予算制限の下では、その計画は金銭的に「実行不可能（現実的ではない）」であると結論づけました。",
        "explanation": "【正解】feasible\n\n【日本語解説】\n予算制限（budget limitations）のせいで、計画が「実行可能（feasible）」ではない（not feasible）という論理になり、これが正解です。\n\n【英語解説】\n'Feasible' means possible to do easily or conveniently, representing the practical feasibility of a project."
    },
    {
        "id": "eiken_pre1_fill_in_skeptical_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The board of directors remained highly _______ about the startup's claims of double revenue growth.",
        "options": ["skeptical", "confident", "indifferent", "optimistic"],
        "correct": "skeptical",
        "hint": "💡 ニュアンスヒント:\n取締役会は、そのスタートアップ企業の売上倍増という主張に対して、依然として非常に「懐疑的（疑い深い）」でした。",
        "explanation": "【正解】skeptical\n\n【日本語解説】\n急激な業績急拡大の主張（double growth claim）に対し、確実な証拠がないために「懐疑的（skeptical）」であるというビジネスの文脈から、これが正解です。\n\n【英語解説】\n'Skeptical' means not easily convinced; having doubts or reservations."
    },
    {
        "id": "eiken_pre1_fill_in_redundant_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The introduction of automated database systems made several administrative positions _______.",
        "options": ["redundant", "indispensable", "innovative", "vulnerable"],
        "correct": "redundant",
        "hint": "💡 ニュアンスヒント:\n自動データベースシステムの導入により、いくつかの管理職（のポジション）が「過剰（不要で重複するもの）」になりました。",
        "explanation": "【正解】redundant\n\n【日本語解説】\nオートメーション（automated database）によって、人間の管理職が不要になり「余剰・重複して不要（redundant）」になったという解雇・余剰人員の文脈です。\n\n【英語解説】\n'Redundant' (adjective) means no longer needed or useful, supernumerary, often leading to corporate downsizing."
    },
    {
        "id": "eiken_pre1_fill_in_virtually_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "With the new medicine, the severe symptoms of the seasonal allergy were _______ eliminated in most patients.",
        "options": ["virtually", "partially", "nominally", "completely"],
        "correct": "virtually",
        "hint": "💡 ニュアンスヒント:\nその新しい薬のおかげで、季節性アレルギーの深刻な症状は、ほとんどの患者において「実質的に（事実上ほとんど）」排除されました。",
        "explanation": "【正解】virtually\n\n【日本語解説】\n完全に100%ではないが「実質的にほとんど（virtually）」無症状にまで抑え込まれた、という医療データの文脈になり、virtuallyが正解です。\n\n【英語解説】\n'Virtually' (adverb) means nearly; almost, indicating that something is practically identical to the described state."
    }
];

// === Phase 6 Fill-in Questions (後半25選 - 高度なイディオム) ===
const remainingFillQuestions = [
    {
        "id": "eiken_pre1_fill_in_at_all_costs_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The endangered turtle species must be protected _______ from local illegal poaching activities.",
        "options": ["at all costs", "for free", "at length", "on second thought"],
        "correct": "at all costs",
        "hint": "💡 ニュアンスヒント:\n絶滅危惧種のウミガメは、地域の違法な密猟活動から「どんな犠牲を払っても（是が非でも）」保護されなければなりません。",
        "explanation": "【正解】at all costs\n\n【日本語解説】\n絶滅危惧種（endangered species）を「絶対に、どんな手段を使ってでも」守るという強いニュアンスになり、at all costsが正解です。\n\n【英語解説】\n'At all costs' is an idiomatic phrase meaning regardless of the price or difficulty; absolutely."
    },
    {
        "id": "eiken_pre1_fill_in_by_and_large_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "_______, the company's new remote work model has boosted both employee satisfaction and productivity.",
        "options": ["By and large", "At length", "In comparison", "On second thought"],
        "correct": "By and large",
        "hint": "💡 ニュアンスヒント:\n「全体的に見て（概して）」、会社の新しいリモートワーク体制は、従業員の満足度と生産性の両方を押し上げました。",
        "explanation": "【正解】By and large\n\n【日本語解説】\n個々の小さな問題は除き、「大体において、全体的に見れば」という総括を述べる文頭表現であるため、By and largeが正解です。\n\n【英語解説】\n'By and large' means on the whole; everything considered, used to introduce a general truth."
    },
    {
        "id": "eiken_pre1_fill_in_in_a_nutshell_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "To put it _______, the merger will allow us to double our market share without expanding resources.",
        "options": ["in a nutshell", "at length", "on second thought", "by virtue"],
        "correct": "in a nutshell",
        "hint": "💡 ニュアンスヒント:\n「要約して言えば（一言で言えば）」、今回の合併により、リソースを拡大することなく市場シェアを倍増させることができます。",
        "explanation": "【正解】in a nutshell\n\n【日本語解説】\n'To put it in a nutshell'（手短に言うと、一言でまとめると）という定番イディオムの空所補充であるため、in a nutshellが正解です。\n\n【英語解説】\n'In a nutshell' is a very common idiom meaning in the fewest possible words; very briefly."
    },
    {
        "id": "eiken_pre1_fill_in_on_the_brink_of_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Due to massive unpaid debts, the prominent retail chain is currently _______ bankruptcy.",
        "options": ["on the brink of", "in contrast to", "by virtue of", "on behalf of"],
        "correct": "on the brink of",
        "hint": "💡 ニュアンスヒント:\n巨額の未払い負債のせいで、その大手小売チェーンは現在、倒産の「瀬戸際に（間際に）」瀕しています。",
        "explanation": "【正解】on the brink of\n\n【日本語解説】\n倒産（bankruptcy）という悪い局面の「瀬戸際・一歩手前」を指すため、'on the brink of' が正解です。\n\n【英語解説】\n'On the brink of' means very close to a crucial or extreme situation, typically a negative one like disaster or extinction."
    },
    {
        "id": "eiken_pre1_fill_in_for_the_sake_of_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The two politicians agreed to put aside their personal differences _______ national unity.",
        "options": ["for the sake of", "in contrast to", "on behalf of", "by virtue of"],
        "correct": "for the sake of",
        "hint": "💡 ニュアンスヒント:\n2人の政治家は、国家の団結の「ために（団結を目的として）」、個人の意見の相違を横に置くことに同意しました。",
        "explanation": "【正解】for the sake of\n\n【日本語解説】\n国家の団結（national unity）という大義名分や共通利益の「ために、それを目的にして」という文脈から、for the sake of が正解です。\n\n【英語解説】\n'For the sake of' is an idiomatic prepositional phrase meaning out of consideration for or in order to help or bring about."
    },
    {
        "id": "eiken_pre1_fill_in_in_terms_of_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "_______ revenue, the new product line has performed exceptionally well this year.",
        "options": ["In terms of", "On behalf of", "In contrast to", "By virtue of"],
        "correct": "In terms of",
        "hint": "💡 ニュアンスヒント:\n売上高（収益）の「点においては（観点から言えば）」、その新しい製品ラインは今年、例外的に素晴らしいパフォーマンスを示しました。",
        "explanation": "【正解】In terms of\n\n【日本語解説】\n売上（revenue）という特定の側面に焦点を当てて「〜の面では、〜に関して」と述べるため、In terms of が正解です。\n\n【英語解説】\n'In terms of' is a highly frequent academic phrase meaning with regard to the particular aspect or subject specified."
    },
    {
        "id": "eiken_pre1_fill_in_on_behalf_of_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The president of the university signed the international exchange treaty _______ the board.",
        "options": ["on behalf of", "in comparison with", "by virtue of", "in light of"],
        "correct": "on behalf of",
        "hint": "💡 ニュアンスヒント:\n大学の学長は、理事会「を代表して（に代わって）」国際交流協定に署名しました。",
        "explanation": "【正解】on behalf of\n\n【日本語解説】\n理事会（board）という組織を「代表して、代理となって」学長が署名したという文脈から、on behalf of が正解です。\n\n【英語解説】\n'On behalf of' is a prepositional phrase meaning as the representative of or in the interest of."
    },
    {
        "id": "eiken_pre1_fill_in_by_virtue_of_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "She obtained the research grant _______ her highly innovative scientific proposal.",
        "options": ["by virtue of", "in contrast to", "on behalf of", "at the cost of"],
        "correct": "by virtue of",
        "hint": "💡 ニュアンスヒント:\n彼女は、自らの極めて革新的な科学的提案の「おかげで（提案の力によって）」研究助成金を獲得しました。",
        "explanation": "【正解】by virtue of\n\n【日本語解説】\n革新的な提案（innovative proposal）という彼女自身の強みの「おかげで、力によって」助成金を得たという文脈から、by virtue of が正解です。\n\n【英語解説】\n'By virtue of' is a formal idiom meaning by reason of or because of the power or influence of."
    },
    {
        "id": "eiken_pre1_fill_in_in_the_long_run_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Buying a cheap printer might save money now, but it will cost more _______ due to ink prices.",
        "options": ["in the long run", "at length", "by accident", "to some extent"],
        "correct": "in the long run",
        "hint": "💡 ニュアンスヒント:\n安いプリンターを買うことは今は節約になるかもしれませんが、インク代のせいで「長い目で見れば（結局は）」より高くつくでしょう。",
        "explanation": "【正解】in the long run\n\n【日本語解説】\n現在の短期的な話（save money now）に対し、将来的な長期的結果として「長い目で見れば（in the long run）」高くつく、という対比であるため、これが正解です。\n\n【英語解説】\n'In the long run' is an idiom meaning over a relatively long period of time; in the end."
    },
    {
        "id": "eiken_pre1_fill_in_to_some_extent_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "We can control our stress levels _______ through regular exercise and mental relaxation.",
        "options": ["to some extent", "at length", "by accident", "out of the question"],
        "correct": "to some extent",
        "hint": "💡 ニュアンスヒント:\n私たちは、定期的な運動と精神的なリラクゼーションによって、自分のストレスレベルを「ある程度は（多少は）」コントロールすることができます。",
        "explanation": "【正解】to some extent\n\n【日本語解説】\n100%完璧ではないが「ある程度までは、部分的に」コントロールできる、という制限された程度を表すため、to some extentが正解です。\n\n【英語解説】\n'To some extent' is an adverbial idiom meaning partly or in a limited way, but not completely."
    },
    {
        "id": "eiken_pre1_fill_in_at_length_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "After discussing the financial issues _______, the directors finally reached a compromise.",
        "options": ["at length", "in a nutshell", "by accident", "out of the question"],
        "correct": "at length",
        "hint": "💡 ニュアンスヒント:\n財務問題について「詳細に（長々と）」議論した後に、取締役たちはようやく妥協点に達しました。",
        "explanation": "【正解】at length\n\n【日本語解説】\n最終的な妥協（compromise）に至る前に行った「時間をかけた詳細な（at length）」議論を指すため、これが正解です。\n\n【英語解説】\n'At length' means for a long time and in great detail, indicating thorough discussion."
    },
    {
        "id": "eiken_pre1_fill_in_in_accordance_with_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The accounting firm audit was conducted _______ the international financial regulations.",
        "options": ["in accordance with", "in contrast to", "on behalf of", "by virtue of"],
        "correct": "in accordance with",
        "hint": "💡 ニュアンスヒント:\n会計事務所の監査は、国際的な財務規則「に従って（規則の通りに）」実施されました。",
        "explanation": "【正解】in accordance with\n\n【日本語解説】\n公式な国際規則（financial regulations）に「準拠して、従って（in accordance with）」監査が実施されたという文意から、これが正解です。\n\n【英語解説】\n'In accordance with' is a standard business phrase meaning in conformity with a rule, law, or request."
    },
    {
        "id": "eiken_pre1_fill_in_on the_verge_of_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The exhausted marathon runner was _______ collapsing as she crossed the finish line.",
        "options": ["on the verge of", "in contrast to", "on behalf of", "in comparison with"],
        "correct": "on the verge of",
        "hint": "💡 ニュアンスヒント:\n疲れ果てたマラソンランナーは、フィニッシュラインを越えたとき、今にも倒れそうな「瀬戸際（寸前）」でした。",
        "explanation": "【正解】on the verge of\n\n【日本語解説】\n今にも「倒れる寸前（on the verge of collapsing）」だったという極限の状態変化の寸前を指すため、on the verge of が正解です。\n\n【英語解説】\n'On the verge of' is an idiom meaning close to the point where something (especially negative or dramatic) happens."
    },
    {
        "id": "eiken_pre1_fill_in_with_respect_to_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The two smartphone brands are very competitive _______ price and camera performance.",
        "options": ["with respect to", "on behalf of", "by virtue of", "in comparison with"],
        "correct": "with respect to",
        "hint": "💡 ニュアンスヒント:\nその2つのスマートフォンブランドは、価格とカメラ性能の「点において（〜に関して）」非常に競合しています。",
        "explanation": "【正解】with respect to\n\n【日本語解説】\n価格やカメラ性能という特定の点に関して「〜に関しては、〜の点では」と言及するため、with respect to が正解です。\n\n【英語解説】\n'With respect to' is a very formal academic idiom meaning in relation to; with regard to."
    },
    {
        "id": "eiken_pre1_fill_in_in_comparison_with_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Our domestic sales this quarter are outstanding _______ the slow growth of last year.",
        "options": ["in comparison with", "in addition to", "on behalf of", "in contrast to"],
        "correct": "in comparison with",
        "hint": "💡 ニュアンスヒント:\n今四半期の国内売上は、昨年の緩やかな成長と「比較すると」目覚ましいものです。",
        "explanation": "【正解】in comparison with\n\n【日本語解説】\n去年の売上（last year's growth）と今年の売上を「比較して」と述べているため、in comparison with が正解です。\n\n【英語解説】\n'In comparison with' is a standard comparative idiom meaning when compared to another entity."
    },
    {
        "id": "eiken_pre1_fill_in_as_a_rule_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "_______, the laboratory technicians wear protective eyewear while handling dangerous acids.",
        "options": ["As a rule", "By accident", "At length", "On second thought"],
        "correct": "As a rule",
        "hint": "💡 ニュアンスヒント:\n「原則として（普通は）」、研究所の技術者たちは危険な酸を扱う間、保護メガネを着用しています。",
        "explanation": "【正解】As a rule\n\n【日本語解説】\n実験室の「一般的な規則・大抵の慣習」としてそうしているという文頭の修飾語であるため、As a ruleが正解です。\n\n【英語解説】\n'As a rule' means usually, generally, or as a general principle of behavior."
    },
    {
        "id": "eiken_pre1_fill_in_by_accident_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The ancient gold coins were discovered _______ by a farmer plowing his potato field.",
        "options": ["by accident", "on purpose", "abruptly", "under the circumstances"],
        "correct": "by accident",
        "hint": "💡 ニュアンスヒント:\n古代の金貨は、ジャガイモ畑を耕していた農家によって「偶然に（たまたま）」発見されました。",
        "explanation": "【正解】by accident\n\n【日本語解説】\n農作業中に計画せず「偶然に（たまたま）」発見したという文脈から、by accidentが正解です。\n\n【英語解説】\n'By accident' is an idiomatic phrase meaning unexpectedly or by chance; not planned."
    },
    {
        "id": "eiken_pre1_fill_in_in_contrast_to_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "_______ the dry desert climate of the south, the northern region receives heavy rainfall.",
        "options": ["In contrast to", "In accordance with", "On behalf of", "By virtue of"],
        "correct": "In contrast to",
        "hint": "💡 ニュアンスヒント:\n南部の乾燥した砂漠気候「とは対照的に」、北部地域は激しい降雨に見舞われます。",
        "explanation": "【正解】In contrast to\n\n【日本語解説】\n南部（south）の乾燥気候と、北部（north）の多雨気候という対極にある事実を「対照させて」述べるため、In contrast to が正解です。\n\n【英語解説】\n'In contrast to' is a prepositional idiom used to show a striking difference between two compared things."
    },
    {
        "id": "eiken_pre1_fill_in_on_second_thought_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "I was planning to drive to the city, but _______, taking the train is much faster.",
        "options": ["on second thought", "at length", "by accident", "up to a point"],
        "correct": "on second thought",
        "hint": "💡 ニュアンスヒント:\n車で街に行く計画をしていましたが、「考え直してみると（やっぱり）」、電車に乗る方がはるかに速いです。",
        "explanation": "【正解】on second thought\n\n【日本語解説】\n計画（planning to drive）を途中で翻して「考え直してみると、やっぱり（on second thought）」電車の方が早いと判断している文脈であるため、これが正解です。\n\n【英語解説】\n'On second thought' is an idiom used to introduce a change of mind after brief reflection."
    },
    {
        "id": "eiken_pre1_fill_in_in_high_spirits_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The winning soccer players returned to the locker room _______ after their championship victory.",
        "options": ["in high spirits", "in low spirits", "out of the question", "under the circumstances"],
        "correct": "in high spirits",
        "hint": "💡 ニュアンスヒント:\n勝利したサッカー選手たちは、選手権での優勝の後、ロックールームへ「意気揚々と（上機嫌で）」戻ってきました。",
        "explanation": "【正解】in high spirits\n\n【日本語解説】\n優勝（championship victory）を飾ったチームが「お祭り騒ぎで、意気揚々と上機嫌」な様子を表すため、in high spiritsが正解です。\n\n【英語解説】\n'In high spirits' is a very common idiom meaning extremely happy, cheerful, and full of energy."
    },
    {
        "id": "eiken_pre1_fill_in_out_of_the_question_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Taking a vacation is _______ while the project is in its final critical phase.",
        "options": ["out of the question", "in a nutshell", "under the circumstances", "up to a point"],
        "correct": "out of the question",
        "hint": "💡 ニュアンスヒント:\nプロジェクトが最終的な重要段階にある間は、休暇を取ることは「論外（絶対に不可能）」です。",
        "explanation": "【正解】out of the question\n\n【日本語解説】\nプロジェクトの佳境（critical phase）において、休暇を取るという選択肢が「絶対に認められない、不可能・論外である（out of the question）」という文脈から、これが正解です。\n\n【英語解説】\n'Out of the question' is an idiomatic phrase meaning completely impossible or unacceptable; not to be considered."
    },
    {
        "id": "eiken_pre1_fill_in_under_the_circumstances_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "We lost our power during the heavy blizzard; _______, we slept by the fireplace.",
        "options": ["under the circumstances", "under the weather", "by accident", "at all costs"],
        "correct": "under the circumstances",
        "hint": "💡 ニュアンスヒント:\n猛吹雪の間に停電してしまいました。「このような状況下であったため（やむを得ず）」、私たちは暖炉のそばで寝ました。",
        "explanation": "【正解】under the circumstances\n\n【日本語解説】\n吹雪で停電したという不可抗力の「状況の下で、現状を考慮して（under the circumstances）」暖炉のそばで寝た、という決定を導くため、これが正解です。\n\n【英語解説】\n'Under the circumstances' is a transitional idiom meaning given the current situation or state of affairs."
    },
    {
        "id": "eiken_pre1_fill_in_up_to_a_point_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The therapy helped the patient _______, but further neurological treatments were required.",
        "options": ["up to a point", "at length", "by accident", "out of the question"],
        "correct": "up to a point",
        "hint": "💡 ニュアンスヒント:\nそのセラピー（治療）は「ある程度までは」患者を助けましたが、さらなる神経学的治療が必要でした。",
        "explanation": "【正解】up to a point\n\n【日本語解説】\n治療が部分的には効いたが（helped）、完治はせずさらなる治療が必要だったという「ある程度までは（up to a point）」という限定を表すため、これが正解です。\n\n【英語解説】\n'Up to a point' is an idiom meaning to some degree or extent, but not completely or indefinitely."
    },
    {
        "id": "eiken_pre1_fill_in_in_light_of_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "_______ new evidence found at the crime scene, the judge decided to dismiss the case.",
        "options": ["In light of", "In contrast to", "On behalf of", "By virtue of"],
        "correct": "In light of",
        "hint": "💡 ニュアンスヒント:\n犯罪現場で発見された新しい証拠「を考慮して（に照らして）」、裁判官は訴訟を却下することを決定しました。",
        "explanation": "【正解】In light of\n\n【日本語解説】\n新証拠（new evidence）という新事実を「考慮・考慮した結果」却下を決定した、という文脈から、In light of が正解です。\n\n【英語解説】\n'In light of' means taking something into consideration; because of new information or facts."
    },
    {
        "id": "eiken_pre1_fill_in_behind_the_scenes_4",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Although the CEO takes the spotlight, the vice president handles the company's real problems _______.",
        "options": ["behind the scenes", "in high spirits", "out of the question", "by accident"],
        "correct": "behind the scenes",
        "hint": "💡 ニュアンスヒント:\nCEOが注目（スポットライト）を浴びる一方で、副社長は会社の本当の問題を「舞台裏で（公にせず内密に）」処理しています。",
        "explanation": "【正解】behind the scenes\n\n【日本語解説】\n表舞台の CEO に対し、副社長が「公にせず見えないところ・舞台裏（behind the scenes）」で実務を行っているという対比から、これが正解です。\n\n【英語解説】\n'Behind the scenes' is an idiomatic phrase meaning out of the public eye; secretly or in a supportive, non-visible role."
    }
];

function main() {
    let fileContent = fs.readFileSync(targetFilePath, 'utf8');

    // 1. eiken_pre1_vocab_questions の末尾に追記する
    // eiken_pre1_vocab_questions の最後のIDは "id": "eiken_pre1_vocab_undergo_3" です。
    const vocabAnchor = `"id": "eiken_pre1_vocab_undergo_3"`;
    if (!fileContent.includes(vocabAnchor)) {
        console.error('ERROR: Vocab anchor undergo_3 not found');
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
    // eiken_pre1_fill_in_blank_questions の最後のIDは "id": "eiken_pre1_fill_in_undergo_3" です。
    const fillAnchor = `"id": "eiken_pre1_fill_in_undergo_3"`;
    if (!fileContent.includes(fillAnchor)) {
        console.error('ERROR: Fill anchor undergo_3 not found');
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
    const allNewFillQuestions = newFillQuestions.concat(remainingFillQuestions);

    let fillAppend = ',\n' + allNewFillQuestions.map(q => {
        return `    {\n        "id": "${q.id}",\n        "type": "${q.type}",\n        "mode": "${q.mode}",\n        "examSection": "${q.examSection}",\n        "taskLabel": "${q.taskLabel}",\n        "question": ${JSON.stringify(q.question)},\n        "options": ${JSON.stringify(q.options)},\n        "correct": ${JSON.stringify(q.correct)},\n        "hint": ${JSON.stringify(q.hint)},\n        "explanation": ${JSON.stringify(q.explanation)}\n    }`;
    }).join(',\n');

    // fill_in 配列に追記
    fileContent = fileContent.substring(0, absoluteFillClosingIndex) + fillAppend + fileContent.substring(absoluteFillClosingIndex);

    fs.writeFileSync(targetFilePath, fileContent, 'utf8');
    console.log('Successfully compiled and merged 50 vocab and 50 fill-in-blank questions (Phase 6) into vocab_units.js!');
}

main();
