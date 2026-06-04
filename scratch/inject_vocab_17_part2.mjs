import fs from 'fs';

const filePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_1/vocab_units.js';

console.log("=== Loading vocab_units.js ===");
let content = fs.readFileSync(filePath, 'utf8');

// 25の難関熟語・句動詞に基づく50問（語彙25問、空所補充25問）
const newVocabQuestions = [
  {
    "id": "eiken_1_vocab_bear_out_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "bear out",
    "options": ["bear out", "brush off", "claw back", "lay bare"],
    "correct": "bear out",
    "meaning": "実証する、支持する、証明する",
    "sentences": [
      {
        "en": "The newly discovered historical documents bear out the biographer's controversial claims about the president's early life.",
        "ja": "新しく発見された歴史的文書は、大統領の初期の人生に関する伝記作家の物議を醸す主張を実証している（裏付けている）。"
      }
    ],
    "hint": {
      "en": "To support or confirm a statement, theory, or hypothesis with evidence.",
      "ja": "声明、理論、または仮説を、証拠によって支持する、あるいは確認すること。"
    },
    "explanation": "【正解】bear out\n\n【日本語解説】\n「bear out」は「（証拠などが〜を）実証する、裏付ける、支持する」という意味の重要な句動詞です。仮説や主張が、客観的な事実や証拠によって正しいと証明される文脈で頻出します。\n\n【英語解説】\n'Bear out' means to support or confirm something, typically a claim or theory, by providing evidence.",
    "advice": {
      "mika": {
        "en": "Hi! 'Bear out' is a great academic phrasal verb. Think of it as 'proving someone right' using hard evidence or facts. You'll often see it as 'the facts bear out the theory'!",
        "ja": "こんにちは！'bear out' は素晴らしい学術的句動詞です。確たる証拠や事実を使って「誰かが正しいことを証明する」と考えてください。「事実が理論を裏付ける（the facts bear out the theory）」のように使われるのをよく目にします！"
      },
      "haruka": {
        "en": "Hello everyone. In reading comprehension, 'bear out' represents the scientific process of verification. It links a premise to its empirical proof. Mastering this phrase helps you identify supportive relationships in arguments.",
        "ja": "皆さんこんにちは。読解において、'bear out' は科学的な検証プロセスを象徴します。前提とその実証的証明を結びつけます。この表現をマスターすることで、論証の中の支持的（裏付け）関係を正確に特定できます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_bring_to_bear_on_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "bring to bear on",
    "options": ["bring to bear on", "chalk up to", "delve into", "keep at bay"],
    "correct": "bring to bear on",
    "meaning": "（力や知性を）〜に傾ける、役立たせる、応用する",
    "sentences": [
      {
        "en": "The committee decided to bring all available expert resources to bear on solving the complex budget deficit issue.",
        "ja": "委員会は、複雑な財政赤字問題の解決のために、利用可能なすべての専門的リソースを投入する（役立たせる）ことに決定した。"
      }
    ],
    "hint": {
      "en": "To apply or exert influence, pressure, or resources to achieve a particular result.",
      "ja": "特定の結果を達成するために、影響力、圧力、またはリソースを適用・行使すること。"
    },
    "explanation": "【正解】bring to bear on\n\n【日本語解説】\n「bring to bear on」は「（知識・圧力・リソースなどを〜に）向ける、投入する、役立たせる」という意味の極めてフォーマルな熟語です。問題解決のためにあらゆる力を集約・適用する文脈で非常によく使われます。\n\n【英語解説】\n'Bring to bear on' means to apply or bring into active operation influence, force, or pressure to solve a problem.",
    "advice": {
      "mika": {
        "en": "Hi! This idiom is usually structured as 'bring [resources/pressure] to bear on [a problem]'. It means to direct and focus all your energy and skills to fix a specific situation!",
        "ja": "こんにちは！この熟語は通常、「bring [リソース／圧力] to bear on [問題]」という構造をとります。特定の状況を解決するために、すべてのエネルギーや技術を注ぎ込み、集中させることを意味します！"
      },
      "haruka": {
        "en": "Hello. 'Bring pressure to bear on the government' or 'bring intelligence to bear on the crisis' are standard high-level formulations. It emphasizes the active, calculated deployment of power or resources.",
        "ja": "皆さんこんにちは。「政府に圧力をかける（bring pressure to bear on the government）」や「危機に知性を役立たせる（bring intelligence to bear on the crisis）」などは定番の高度な表現です。力や資源を能動的かつ計算して投入することを強調します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_brush_off_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "brush off",
    "options": ["brush off", "bear out", "claw back", "lay bare"],
    "correct": "brush off",
    "meaning": "軽くあしらう、無視する、拒絶する",
    "sentences": [
      {
        "en": "The politician tried to brush off the reporter's sharp questions with a casual smile, but the public remained skeptical.",
        "ja": "その政治家は記者からの鋭い質問を何気ない笑みで軽くあしらおう（無視しよう）としたが、世間は懐疑的なままであった。"
      }
    ],
    "hint": {
      "en": "To dismiss, ignore, or reject someone or something in a casual or abrupt manner.",
      "ja": "カジュアルに、または突然の態度で、誰かや何かを退ける、無視する、あるいは拒絶すること。"
    },
    "explanation": "【正解】brush off\n\n【日本語解説】\n「brush off」は「（批判や質問、人物などを）軽くあしらう、無視する、拒絶する」という意味の句動詞です。まるで肩の埃をパパッと払うかのように、重大な問題を「たいしたことではない」として無視する態度を表します。\n\n【英語解説】\n'Brush off' means to reject or dismiss someone or something abruptly or dismissively.",
    "advice": {
      "mika": {
        "en": "Hi! Imagine literally brushing dust off your jacket. That is how a person treats a question or an idea when they 'brush it off'—they treat it like worthless dust that can be easily ignored!",
        "ja": "こんにちは！文字通りジャケットから埃を払い落とす（brush off）様子を想像してください。人が質問やアイデアを「軽くあしらう（brush off）」時、まさにそのように扱い、簡単に無視できる無価値な埃のように扱っているのです！"
      },
      "haruka": {
        "en": "Hello everyone. In professional discourse, to 'give someone the brush-off' (noun form) means to rejection them dismissively. In comprehensive reading, this phrase indicates a refusal to engage in serious discussion.",
        "ja": "皆さんこんにちは。プロフェッショナルな対話において、誰かに「にべもない拒絶（give someone the brush-off：名詞形）」を与えるとは、そっけなく退けることを意味します。読解において、この表現は真剣な議論への参加を拒否していることを示します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_cast_aspersion_on_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "cast aspersion on",
    "options": ["cast aspersion on", "chalk up to", "dawn on", "make light of"],
    "correct": "cast aspersion on",
    "meaning": "中傷する、〜に悪口を言う、泥を塗る",
    "sentences": [
      {
        "en": "It is unprofessional to cast aspersion on your former colleagues' integrity just because you had a disagreement.",
        "ja": "単に意見の不一致があったというだけで、かつての同僚の誠実さを中傷する（悪口を言う）のはプロフェッショナルではない。"
      }
    ],
    "hint": {
      "en": "To make damaging or derogatory remarks about someone's reputation or character.",
      "ja": "誰かの評判や人柄について、損害を与えるような、または侮辱的な発言をすること。"
    },
    "explanation": "【正解】cast aspersion on\n\n【日本語解説】\n「cast aspersion on」は「（人の評判や誠実さを）中傷する、泥を塗る」という意味の極めて難度の高いイディオムです。通常、複数形の `aspersions` が使われることが多く（cast aspersions on）、誰かの性格や能力を意図的かつ根拠なく貶める卑劣な行為を批判する文脈で使われます。\n\n【英語解説】\n'Cast aspersion on' means to attack the reputation or integrity of someone by making derogatory remarks.",
    "advice": {
      "mika": {
        "en": "Hi! 'Aspersion' originally meant sprinkling dirty water. So to 'cast aspersion on' someone is literally throwing muddy water at their clean reputation! It is a very elegant way to describe slander.",
        "ja": "こんにちは！'aspersion' は元々「汚い水を振りまくこと」を意味していました。ですから、誰かを 'cast aspersion on' するとは、文字通りその人のクリーンな評判に泥水を投げつけることです！中傷を表現する非常にエレガントな言い方です。"
      },
      "haruka": {
        "en": "Hello. In ethics, corporate law, or political campaigns, 'casting aspersions on an opponent' is considered an underhanded tactic. It targets character rather than policy, making it a critical phrase in argumentative texts.",
        "ja": "皆さんこんにちは。倫理、企業法、あるいは政治キャンペーンにおいて、「対立候補を中傷する（casting aspersions on an opponent）」ことは卑劣な戦術とみなされます。政策ではなく人格をターゲットにするため、論証的な文章で重要な表現です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_chalk_up_to_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "chalk up to",
    "options": ["chalk up to", "bring to bear on", "delve into", "keep at bay"],
    "correct": "chalk up to",
    "meaning": "〜のせいにする、〜の功績とする、帰する",
    "sentences": [
      {
        "en": "We can chalk the sudden drop in sales up to the unprecedented supply chain disruptions worldwide.",
        "ja": "売上高の突然の減少は、世界的な前例のないサプライチェーンの混乱のせいにする（に帰する）ことができる。"
      }
    ],
    "hint": {
      "en": "To attribute a failure, success, or event to a particular cause.",
      "ja": "失敗、成功、あるいは出来事を、特定の原因に帰属させること。"
    },
    "explanation": "【正解】chalk up to\n\n【日本語解説】\n「chalk up to」は「（結果などを〜の）せいにする、〜に帰する、〜の功績とする」という意味の句動詞です。通常、`chalk [something] up to [cause]` の形で使われ、「ある出来事が発生した原因は〜であると見なす」という因果関係を説明するカジュアルながらビジネスでも頻出する表現です。\n\n【英語解説】\n'Chalk up to' means to attribute something to a particular cause or origin.",
    "advice": {
      "mika": {
        "en": "Hi! This phrase comes from writing scores or debts with chalk on a board. If you fail a test but learned a lot, you can 'chalk it up to experience'—meaning you attribute the failure to a learning cause!",
        "ja": "こんにちは！この表現は、ボードにチョークでスコアや借金を書き留めることに由来します。テストで失敗したけれど多くを学んだ場合、「経験のせいにする（chalk it up to experience）」と言うことができます。つまり、失敗の原因を「学び」に帰するわけです！"
      },
      "haruka": {
        "en": "Hello everyone. In analytical reports or post-crisis evaluations, you will read about attempts to 'chalk the decline up to bad weather' or 'chalk the success up to innovative marketing'. It is highly useful for explaining cause and effect.",
        "ja": "皆さんこんにちは。分析レポートや危機後の評価において、「下落を悪天候のせいにする（chalk the decline up to bad weather）」や「成功を革新的なマーケティングの功績とする（chalk the success up to innovative marketing）」といった記述を目にします。因果関係を説明するのに極めて有用です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_claw_back_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "claw back",
    "options": ["claw back", "bear out", "brush off", "lay bare"],
    "correct": "claw back",
    "meaning": "（一度与えたお金や権利を）回収する、取り戻す、奪還する",
    "sentences": [
      {
        "en": "The government introduced new tax legislation to claw back some of the excessive profits made by energy conglomerates.",
        "ja": "政府は、エネルギー複合企業が得た過剰な利益の一部を回収する（取り戻す）ために、新しい税制を導入した。"
      }
    ],
    "hint": {
      "en": "To regain possession of something, typically money or power, with difficulty or force.",
      "ja": "困難や強制力を伴って、何か（通常は資金や権力）の所有権を回復すること。"
    },
    "explanation": "【正解】claw back\n\n【日本語解説】\n「claw back」は「（一度支払ったボーナスや、流出した特権などを）回収する、取り戻す」という意味の強力な句動詞です。猛獣が爪（claw）で獲物をグイッと手元に引き戻すイメージから、金融や行政が「強制的に資金を取り上げる・回収する」という文脈で多用されます。\n\n【英語解説】\n'Claw back' means to retrieve or recover money, power, or a resource, often through aggressive or legal action.",
    "advice": {
      "mika": {
        "en": "Hi! 'Claw back' sounds sharp because of 'claw'. In corporate finance, a 'clawback clause' is a contract rule where a company can force executives to return their bonus if they committed fraud. It represents a tough recovery!",
        "ja": "こんにちは！'claw'（爪）という言葉があるため、'claw back' は非常に鋭く聞こえますね。企業財務において、「クローバック条項（clawback clause）」とは、役員が不正を行った場合にボーナスの返還を強制できる契約上のルールのことです。厳しい回収を意味します！"
      },
      "haruka": {
        "en": "Hello. 'Claw back market share' or 'claw back funds' are common high-level business phrases. It implies a fierce, competitive struggle to regain lost ground or resources. Master this phrase for advanced financial reading.",
        "ja": "皆さんこんにちは。「市場シェアを奪い返す（claw back market share）」や「資金を回収する（claw back funds）」は、一般的な高度のビジネス表現です。失った地位や資源を回復するための激しい、競争的な闘争を暗示しています。高度な財務系の読解のためにマスターしておきましょう。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_dawn_on_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "dawn on",
    "options": ["dawn on", "delve into", "set forth", "bring round"],
    "correct": "dawn on",
    "meaning": "（考えや真実が）〜に分かり始める、気づき始める",
    "sentences": [
      {
        "en": "It finally began to dawn on the detective that the primary suspect had a rock-solid alibi for the night of the crime.",
        "ja": "主たる容疑者が犯行の夜に完璧な（揺るぎない）アリバイを持っていたことが、刑事についに分かり始め（気づき始め）た。"
      }
    ],
    "hint": {
      "en": "To become clear or apparent to someone; to be understood or realized by someone for the first time.",
      "ja": "誰かにとって明確または明白になること。誰かにとって初めて理解される、あるいは実感されること。"
    },
    "explanation": "【正解】dawn on\n\n【日本語解説】\n「dawn on」は「（考えや事実が）〜に分かり始める、〜にふと気づかれる」という意味の句動詞です。暗闇から朝日が昇る（dawn）ように、これまで気づかなかった真実が「頭の中で徐々に明るくクリアになっていく」という心理的変化を表します。通常 `it dawns on [someone] that...` の形で使われます。\n\n【英語解説】\n'Dawn on' means to gradually become understood or realized by someone.",
    "advice": {
      "mika": {
        "en": "Hi! Think of the sunrise ('dawn'). When an idea 'dawns on' you, it means light is finally shining on a truth inside your brain, and you go, 'Aha! Now I get it!' It's a very beautiful metaphor.",
        "ja": "こんにちは！日の出（dawn）を思い浮かべてください。あるアイデアがあなたに 'dawn on' する時、脳内の真実にようやく光が差し込み、「あ！今分かった！」となることを意味します。非常に美しい比喩です。"
      },
      "haruka": {
        "en": "Hello everyone. In literary passages or psychological narratives, 'it dawned on him that...' is a classic way to depict a sudden realization or epiphany. Mastering this formulation will help you track character development.",
        "ja": "皆さんこんにちは。文学的文章や心理的ナラティブにおいて、「...ということが彼に分かり始めた（it dawned on him that...）」は、突然の気づき（悟り）を描写する定番の表現です。この構文をマスターすることで、登場人物の心情変化を的確に追うことができます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_delve_into_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "delve into",
    "options": ["delve into", "bring round", "back down", "pass off as"],
    "correct": "delve into",
    "meaning": "深く調査する、掘り下げる、探究する",
    "sentences": [
      {
        "en": "The investigative journalist decided to delve into the historical roots of the corruption scandal in the city.",
        "ja": "その調査ジャーナリストは、市における汚職スキャンダルの歴史的根源を深く調査する（掘り下げる）ことに決定した。"
      }
    ],
    "hint": {
      "en": "To reach inside a receptacle and search for something, or metaphorically, to investigate an issue deeply.",
      "ja": "容器の中に手を入れて何かを探すこと、または比喩的に、問題を深く調査すること。"
    },
    "explanation": "【正解】delve into\n\n【日本語解説】\n「delve into」は「（問題を）深く掘り下げる、徹底的に調査する、探究する」という意味の非常に学術的で洗練された句動詞です。表面的な理解にとどまらず、原因や歴史、データを「深く掘り下げる（delve）」文脈で好まれます。\n\n【英語解説】\n'Delve into' means to carry out thorough research or to make detailed inquiries into a subject.",
    "advice": {
      "mika": {
        "en": "Hi! 'Delve' historically meant to dig with a shovel. So when you 'delve into' a topic, you are literally digging deep into the dirt to find hidden facts! It is much more active and intense than just 'research'.",
        "ja": "こんにちは！'delve' は歴史的に「シャベルで掘る」ことを意味していました。ですから、あるトピックを 'delve into' する時、あなたは文字通り土を深く掘り起こして隠された事実を探しているのです！単に「研究する（research）」よりも遥かに能動的で強烈な表現です。"
      },
      "haruka": {
        "en": "Hello. 'Delve into history' or 'delve into the database' are standard academic collocations. It represents a disciplined, rigorous academic methodology. Using this phrase in your essay will significantly elevate your writing style.",
        "ja": "皆さんこんにちは。「歴史を深く探る（delve into history）」や「データベースを徹底調査する（delve into the database）」などは標準的な学術的コロケーションです。規律ある厳格な学問的手法を象徴します。この表現をエッセイで使うことで、記述スタイルを著しく引き上げることができます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_keep_at_bay_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "keep at bay",
    "options": ["keep at bay", "bear out", "brush off", "lay bare"],
    "correct": "keep at bay",
    "meaning": "寄せ付けない、防ぐ、食い止める",
    "sentences": [
      {
        "en": "Regular exercise and a balanced diet can help keep chronic diseases at bay as you age.",
        "ja": "規則的な運動とバランスの取れた食事は、加齢に伴う慢性疾患を寄せ付けない（防ぐ）のに役立つ。"
      }
    ],
    "hint": {
      "en": "To prevent someone or something, typically an enemy or danger, from approaching or causing harm.",
      "ja": "誰かや何か（通常は敵や危険）が近づくのを防ぐ、あるいは危害を加えるのを防ぐこと。"
    },
    "explanation": "【正解】keep at bay\n\n【日本語解説】\n「keep at bay」は「（危険や敵、病気などを）寄せ付けない、防ぐ、食い止める」という意味の非常に頻出するイディオムです。完全に消し去ることはできなくても、自分に危害が及ばない安全な距離に「食い止め続ける」ニュアンスを持ちます。\n\n【英語解説】\n'Keep at bay' means to control something and prevent it from causing you problems or harm.",
    "advice": {
      "mika": {
        "en": "Hi! 'At bay' comes from hunting, where cornered prey turns to face the barking hounds. So to 'keep something at bay' means keeping a dangerous threat at a safe distance so it cannot attack you directly!",
        "ja": "こんにちは！'at bay' は狩猟に由来し、追い詰められた獲物が吠え立てる猟犬に向き合う状態を指します。したがって、何かを 'keep at bay' するとは、危険な脅威を安全な距離に保ち、直接攻撃されないようにすることを意味します！"
      },
      "haruka": {
        "en": "Hello everyone. In medical and environmental articles, you will frequently read about measures to 'keep pathogens at bay' or 'keep floodwaters at bay'. It denotes a continuous, active defense posture.",
        "ja": "皆さんこんにちは。医学や環境に関する論文では、「病原体を寄せ付けない（keep pathogens at bay）」や「洪水を食い止める（keep floodwaters at bay）」ための対策について非常によく目にします。継続的で能動的な防御姿勢を意味します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_make_light_of_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "make light of",
    "options": ["make light of", "cast aspersion on", "chalk up to", "dawn on"],
    "correct": "make light of",
    "meaning": "軽んじる、〜を重要でないとみなす、ばかにする",
    "sentences": [
      {
        "en": "It is unwise to make light of the competitor's new technology, as it could disrupt our market position.",
        "ja": "競合他社の新しい技術を軽んじる（大したことないとみなす）のは賢明ではない。なぜなら、それは我々の市場における地位を揺るがしかねないからだ。"
      }
    ],
    "hint": {
      "en": "To treat something as unimportant, trivial, or not serious.",
      "ja": "何かを重要でない、些細な、または深刻ではないものとして扱うこと。"
    },
    "explanation": "【正解】make light of\n\n【日本語解説】\n「make light of」は「（重大な問題などを）軽んじる、大したことないとみなす、軽く扱う」という意味のイディオムです。本来であれば真剣に向き合うべき危機や事実を、「軽い（light）もの」として甘く見る態度を批判する文脈で非常によく使われます。\n\n【英語解説】\n'Make light of' means to treat an issue or danger as unimportant or not worthy of serious consideration.",
    "advice": {
      "mika": {
        "en": "Hi! To 'make light of' a problem is the opposite of taking it seriously. You treat it like a feather—light, easy, and not worth worrying about, which is often a very risky mistake!",
        "ja": "こんにちは！問題を 'make light of'（軽んじる）することは、それを真剣に受け止めることの対義語です。問題を羽のように「軽い」もの、簡単で心配するに及ばないものとして扱いますが、これはしばしば非常に危険な間違いになります！"
      },
      "haruka": {
        "en": "Hello. In business strategy and political risk analysis, 'making light of warnings' is a classic cause of failure. It represents a lack of strategic foresight. Master this phrase to analyze failure narratives in advanced reading.",
        "ja": "皆さんこんにちは。ビジネス戦略や政治リスク分析において、「警告を軽んじること（making light of warnings）」は古典的な失敗の原因です。戦略的な先見の明の欠如を表します。この表現をマスターして、上級読解における失敗のナラティブを正確に分析しましょう。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_nose_out_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "nose out",
    "options": ["nose out", "claw back", "lay bare", "set forth"],
    "correct": "nose out",
    "meaning": "僅差で勝つ、鼻差で破る、嗅ぎ出す",
    "sentences": [
      {
        "en": "In the final seconds of the race, the sprinter managed to nose out his main rival to win the gold medal.",
        "ja": "レースの最後の数秒で、そのスプリンターは何とか主要なライバルを僅差で破り（鼻差で勝ち）、金メダルを獲得した。"
      }
    ],
    "hint": {
      "en": "To defeat an opponent by a very narrow margin, especially in a race or contest.",
      "ja": "特にレースや競技において、非常にわずかな差（僅差）で相手を破ること。"
    },
    "explanation": "【正解】nose out\n\n【日本語解説】\n「nose out」は「（競走相手に）僅差で勝つ、鼻差で破る」という意味の非常にビビッドな句動詞です。競馬で馬が鼻先（nose）一つ分だけ先に出ることで勝利することに由来し、選挙やビジネス競争、スポーツで「ギリギリの僅差で競り勝つ」状態を完璧に表現します。\n\n【英語解説】\n'Nose out' means to narrow defeat a competitor, typically by a very small margin.",
    "advice": {
      "mika": {
        "en": "Hi! This phrase comes from horse racing, where a horse wins by the length of its 'nose'! So to 'nose out' a rival means you won by the absolute tiniest margin possible at the very last second!",
        "ja": "こんにちは！この表現は競馬に由来し、馬が自らの「鼻（nose）」の長さ分だけ勝利することを指します！したがって、ライバルを 'nose out' するとは、最後の最後の一瞬で、可能な限り最も極小の差で競り勝ったことを意味します！"
      },
      "haruka": {
        "en": "Hello everyone. In political reporting during tight elections, you will read that 'Candidate A managed to nose out Candidate B'. It vividly emphasizes the intensity of a close race. Recognizing it helps you feel the dramatic tension of the passage.",
        "ja": "皆さんこんにちは。接戦の選挙に関する政治報道では、「候補者Aが候補者Bを僅差で破ることに成功した（managed to nose out）」といった表現を目にします。大接戦の激しさを生き生きと強調します。これを理解しておくことで、文章の劇的な緊張感を感じ取ることができます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_lay_bare_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "lay bare",
    "options": ["lay bare", "bear out", "brush off", "claw back"],
    "correct": "lay bare",
    "meaning": "白日の下に晒す、暴露する、あらわにする",
    "sentences": [
      {
        "en": "The audit report proceeded to lay bare the systemic corruption that had plagued the department for decades.",
        "ja": "その監査報告書は、何十年にもわたってその部門を悩ませてきた組織的な汚職を白日の下に晒し（暴露し）た。"
      }
    ],
    "hint": {
      "en": "To reveal or uncover private, hidden, or secret information or feelings.",
      "ja": "プライベートな、隠された、あるいは秘密の情報や感情を明らかにする（暴露する）こと。"
    },
    "explanation": "【正解】lay bare\n\n【日本語解説】\n「lay bare」は「（秘密や真実を）白日の下に晒す、暴露する、あらわにする」という意味の非常に表現力豊かなイディオムです。これまで隠蔽されていたり、見えなくなっていた組織の闇や真実を、監査や調査によって「むき出し（bare）にする」という文脈で多用されます。\n\n【英語解説】\n'Lay bare' means to make something public or to reveal secrets that were previously hidden or covered up.",
    "advice": {
      "mika": {
        "en": "Hi! 'Lay bare' literally means to strip away all covers and leave something completely naked. Metaphorically, when an investigation lays bare the truth, it exposes everything for everyone to see clearly!",
        "ja": "こんにちは！'lay bare' は文字通り「すべての覆いを取り払い、何かを完全にむき出しにする」ことを意味します。比喩的に、調査が真実を 'lay bare' する時、誰もがはっきりと見ることができるようにすべてを暴露するのです！"
      },
      "haruka": {
        "en": "Hello. 'Lay bare the facts' or 'lay bare the structural flaws' are highly analytical formulations. It represents the active dismantling of deception. It is an outstanding phrase to use in Eiken essays to describe transparency.",
        "ja": "皆さんこんにちは。「事実を明らかにする（lay bare the facts）」や「構造的欠陥を暴く（lay bare the structural flaws）」は、極めて分析的な表現です。欺瞞の能動的な解体を意味します。透明性を描写するために英検のエッセイで使用するのに抜群の表現です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_set_forth_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "set forth",
    "options": ["set forth", "bring round", "back down", "pass off as"],
    "correct": "set forth",
    "meaning": "（考えや説明を）述べる、表明する、提示する",
    "sentences": [
      {
        "en": "In the introductory chapter, the author sets forth the main arguments that will be explored in the book.",
        "ja": "導入章において、著者はこの本の中で探求される主要な議論を述べている（提示している）。"
      }
    ],
    "hint": {
      "en": "To present, state, or express an opinion, plan, or explanation clearly and in detail.",
      "ja": "意見、計画、または説明を、明確かつ詳細に提示する、述べる、あるいは表現すること。"
    },
    "explanation": "【正解】set forth\n\n【日本語解説】\n「set forth」は「（アイデアや説明、規則を）述べる、提示する、表明する」という意味のフォーマルな句動詞です。学術論文や公式な文書、あるいは憲法などが「方針やルールを明確に記述・提示する」という文脈で極めて頻繁に使われます。\n\n【英語解説】\n'Set forth' means to present, state, or outline ideas or arguments in a structured, clear manner.",
    "advice": {
      "mika": {
        "en": "Hi! 'Set forth' is a very polite and academic way to say 'present' or 'state'. You will see it constantly in essays, textbooks, and legal documents to describe an author outlining their theory!",
        "ja": "こんにちは！'set forth' は、「提示する（present）」や「述べる（state）」を意味する、非常に丁寧で学術的な表現です。著者が自らの理論の概要を説明するのを描写するために、エッセイ、教科書、法的文書の中で頻繁に目にします！"
      },
      "haruka": {
        "en": "Hello everyone. 'Set forth guidelines' or 'set forth principles' are standard collocations. It emphasizes a structured and authoritative declaration of ideas. Incorporate this phrase into your writing to demonstrate academic precision.",
        "ja": "皆さんこんにちは。「ガイドラインを提示する（set forth guidelines）」や「原則を述べる（set forth principles）」は標準的なコロケーションです。アイデアの体系的かつ権威ある宣言を強調します。学術的な正確さを示すために、この表現をライティングに取り入れましょう。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_bring_round_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "bring round",
    "options": ["bring round", "bear out", "brush off", "lay bare"],
    "correct": "bring round",
    "meaning": "説得する、味方に引き入れる、意識を取り戻させる",
    "sentences": [
      {
        "en": "It took hours of intense negotiations, but the diplomat finally managed to bring the reluctant allies round to supporting the treaty.",
        "ja": "何時間もの激しい交渉を要したが、外交官はついに、気の進まない同盟国を説得して条約への支持に同意させた（説得した）。"
      }
    ],
    "hint": {
      "en": "To persuade someone to agree with you or accept your opinion, or to restore someone to consciousness.",
      "ja": "誰かを説得して自分に同意させる、または自分の意見を受け入れさせること。あるいは誰かの意識を回復させること。"
    },
    "explanation": "【正解】bring round\n\n【日本語解説】\n「bring round」は「説得する、自説に同意させる、味方に引き入れる」という意味の重要な句動詞です。通常 `bring [someone] round to [one's opinion/supporting something]` の形で使われ、難色を示していた相手を交渉によって「こちら側の立場に転向させる」プロセスを表現します。\n\n【英語解説】\n'Bring round' means to persuade someone to accept your point of view, often after initial resistance.",
    "advice": {
      "mika": {
        "en": "Hi! 'Bring round' (sometimes 'bring around') is an excellent persuasion phrase. It implies that the person was far away from your opinion, but you successfully 'pulled' them round to your side!",
        "ja": "こんにちは！'bring round'（時には 'bring around' も）は、説得に関する素晴らしい表現です。相手があなたの意見から遠く離れていたけれど、交渉によって彼らをあなたの側に「引き寄せる（説得する）」ことに成功したというニュアンスを含みます！"
      },
      "haruka": {
        "en": "Hello. In diplomatic histories or negotiation analysis, 'bringing a rival round' represents a significant strategic success. It indicates clever diplomacy rather than raw force, making it highly valuable for text analysis.",
        "ja": "皆さんこんにちは。外交史や交渉分析において、「ライバルを説得する（bringing a rival round）」ことは重大な戦略的成功を意味します。武力ではなく、賢明な外交を暗示するため、テキスト分析において非常に価値のある表現です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_back_down_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "back down",
    "options": ["back down", "bring to bear on", "delve into", "keep at bay"],
    "correct": "back down",
    "meaning": "（主張や要求を）撤回する、引き下がる、譲歩する",
    "sentences": [
      {
        "en": "Faced with massive public protests, the administration was forced to back down on its controversial labor reform plan.",
        "ja": "大規模な大衆の抗議デモに直面し、政府は物議を醸している労働改革案を撤回する（引き下がる）ことを余儀なくされた。"
      }
    ],
    "hint": {
      "en": "To withdraw a claim, demand, or opinion, especially in the face of opposition or under pressure.",
      "ja": "特に反対に直面した際、またはプレッシャーの下で、主張、要求、または意見を撤回すること（譲歩すること）。"
    },
    "explanation": "【正解】back down\n\n【日本語解説】\n「back down」は「（プレッシャーに抗しきれず主張などを）撤回する、引き下がる、譲歩する」という意味の句動詞です。対立関係において、相手の強い反対に屈して「自分が掲げていた要求を取り下げる」という文脈で非常に多用されます。\n\n【英語解説】\n'Back down' means to yield or concede in an argument or dynamic of conflict, often withdrawing a previous demand.",
    "advice": {
      "mika": {
        "en": "Hi! 'Back down' is a classic conflict phrase. Imagine stepping backward during an argument because you realized you cannot win. It represents yielding under intense pressure!",
        "ja": "こんにちは！'back down' は対立に関する定番の表現です。勝てないことを悟り、議論の途中で後ろにステップバック（後退）する様子を想像してください。激しい圧力の下で屈服・譲歩することを意味します！"
      },
      "haruka": {
        "en": "Hello everyone. In geopolitical analyses or trade dispute passages, you will read about who 'refused to back down' in a crisis. It highlights the high stakes of diplomatic games, making it highly valuable for comprehension.",
        "ja": "皆さんこんにちは。地政学的分析や貿易紛争の読解において、危機下で誰が「引き下がることを拒否したか（refused to back down）」という記述を目にします。外交対立の賭け金の高さを浮き彫りにするため、読解に非常に重要な表現です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_pass_off_as_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "pass off as",
    "options": ["pass off as", "cast aspersion on", "chalk up to", "dawn on"],
    "correct": "pass off as",
    "meaning": "〜と偽る、〜で通す、〜と見せかける",
    "sentences": [
      {
        "en": "The art dealer was arrested for attempting to pass a cheap replica off as a genuine masterpiece by a famous Renaissance artist.",
        "ja": "その美術商は、安価な複製画を有名なルネサンスの芸術家による本物の傑作と偽って（見せかけて）売ろうとした容疑で逮捕された。"
      }
    ],
    "hint": {
      "en": "To represent or falsely present something or someone as being something else, usually of higher value.",
      "ja": "何かや誰かを、通常はより価値の高い別のものであると偽って提示する、または見せかけること。"
    },
    "explanation": "【正解】pass off as\n\n【日本語解説】\n「pass off as」は「〜と偽る、〜で見せかける、〜で通す」という意味のイディオムです。通常 `pass [something] off as [something genuine/valuable]` の構造をとり、偽物や無価値なものを「本物や高級品である」と嘘をついて世間に信用させようとする不正行為を指します。\n\n【英語解説】\n'Pass off as' means to falsely represent something as being of a different, usually superior, quality or identity.",
    "advice": {
      "mika": {
        "en": "Hi! This is a classic deception phrase. If a con artist tries to 'pass themselves off as a doctor', it means they are wearing a white coat and lying to make you believe they are a real physician!",
        "ja": "こんにちは！これは典型的な「騙し」の表現です。詐欺師が「医者と偽る（pass themselves off as a doctor）」場合、白衣を着て嘘をつき、本物の医師であるとあなたに信じ込ませようとしていることを意味します！"
      },
      "haruka": {
        "en": "Hello. In intellectual property law or consumer fraud analysis, 'passing off copycat products as genuine brands' is a serious illegal act. Understanding this phrase is highly critical for legal and business comprehension passages.",
        "ja": "皆さんこんにちは。知的財産法や消費者詐欺の分析において、「模倣品を本物ブランドと偽る（passing off copycat products as genuine brands）」ことは深刻な違法行為です。この表現を理解しておくことは、法律やビジネスに関する読解文において極めて重要です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_bear the brunt of_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "bear the brunt of",
    "options": ["bear the brunt of", "play second fiddle", "throw down the gauntlet", "take up the cudgels"],
    "correct": "bear the brunt of",
    "meaning": "（攻撃や危機の）矢面に立つ、正面から受ける、最も深刻な打撃を被る",
    "sentences": [
      {
        "en": "Frontline healthcare workers had to bear the brunt of the initial wave of the pandemic before vaccines were developed.",
        "ja": "ワクチンが開発される前、最前線の医療従事者たちはパンデミックの第一波の矢面に立た（最も深刻な打撃を直接被ら）なければならなかった。"
      }
    ],
    "hint": {
      "en": "To endure the worst, most severe, or primary impact of a negative force, attack, or crisis.",
      "ja": "ネガティブな力、攻撃、または危機の、最悪で最も深刻な、あるいは主要な衝撃を耐え忍ぶこと。"
    },
    "explanation": "【正解】bear the brunt of\n\n【日本語解説】\n「bear the brunt of」は「（攻撃や批判、不況などの）矢面に立つ、最も深刻な衝撃を直接被る」という意味の極めて頻出する重要イディオムです。何らかの破滅的な力が押し寄せた際、その「最も激しい主要部分（brunt）」を一身に引き受ける役割や立場を指します。\n\n【英語解説】\n'Bear the brunt of' means to suffer the worst part or the main force of an unpleasant situation, crisis, or attack.",
    "advice": {
      "mika": {
        "en": "Hi! 'Brunt' historically referred to the hardest blow in a battle. So if your department 'bears the brunt of the budget cuts', it means you are getting hit the absolute hardest by the financial damage!",
        "ja": "こんにちは！'brunt' は歴史的に戦闘における「最も激しい打撃」を指していました。ですから、あなたの部門が「予算削減の矢面に立つ（bears the brunt of the budget cuts）」場合、あなたが財務上の大打撃を最も過酷に受けていることを意味します！"
      },
      "haruka": {
        "en": "Hello everyone. In economic and environmental analyses, you will constantly read about 'marginalized groups bearing the brunt of climate change'. It is a powerful, high-frequency phrase that emphasizes disproportionate suffering.",
        "ja": "皆さんこんにちは。経済や環境に関する分析記事では、「社会的弱者グループが気候変動の矢面に立つ（bearing the brunt of climate change）」という記述を常に目にします。不均衡な苦痛（不利益）を被ることを強調する、極めて重要で頻出の表現です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_play_second_fiddle_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "play second fiddle",
    "options": ["play second fiddle", "bear the brunt of", "throw down the gauntlet", "take up the cudgels"],
    "correct": "play second fiddle",
    "meaning": "脇役に甘んじる、二番手に甘んじる、従属的地位にいる",
    "sentences": [
      {
        "en": "Tired of playing second fiddle to his charismatic business partner, the young entrepreneur decided to launch his own startup.",
        "ja": "カリスマ的なビジネスパートナーの脇役に甘んじる（二番手でいる）ことにうんざりし、その若い起業家は自身のスタートアップを立ち上げることに決定した。"
      }
    ],
    "hint": {
      "en": "To take a subordinate or minor role relative to someone else who is more dominant or prominent.",
      "ja": "より支配的、または目立つ他の誰かに対して、従属的な、または重要度の低い役割を引き受けること。"
    },
    "explanation": "【正解】play second fiddle\n\n【日本語解説】\n「play second fiddle」は「脇役に甘んじる、二番手に甘んじる、 subordinate な役割を果たす」という意味のイディオムです。オーケストラにおける「セカンド・バイオリン（第二フィドル）」が、主旋律を奏でるファースト・バイオリンの引き立て役に回ることに由来し、主役に隠れて陰に甘んじる状態を表します。\n\n【英語解説】\n'Play second fiddle' means to be treated as less important than someone else; to occupy a subordinate position.",
    "advice": {
      "mika": {
        "en": "Hi! 'Fiddle' is just a casual word for a violin. The 'first fiddle' player gets the solos and all the glory, while the 'second fiddle' player just plays support. So this idiom perfectly describes being in someone's shadow!",
        "ja": "こんにちは！'fiddle' は単にバイオリンのカジュアルな言い方です。「ファースト・フィドル」奏者がソロとすべての栄光を手にする一方、「セカンド・フィドル」奏者は単に伴奏（サポート）を行います。ですから、この熟語は「誰かの影に隠れている」状態を完璧に表現します！"
      },
      "haruka": {
        "en": "Hello. In corporate biography or organizational politics, 'playing second fiddle' is a common source of executive frustration. It represents a clash of ambition and structural hierarchy, making it highly valuable for character dynamics analysis.",
        "ja": "皆さんこんにちは。企業の伝記や組織の政治において、「脇役に甘んじること（playing second fiddle）」は役員の不満の一般的な原因です。野心と構造的ヒエラルキーの衝突を表すため、登場人物のダイナミクス分析に極めて価値のある表現です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_throw_down_the_gauntlet_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "throw down the gauntlet",
    "options": ["throw down the gauntlet", "bear the brunt of", "play second fiddle", "take up the cudgels"],
    "correct": "throw down the gauntlet",
    "meaning": "挑戦状を叩きつける、戦いを挑む",
    "sentences": [
      {
        "en": "By announcing a massive price cut, the new startup decided to throw down the gauntlet to the industry's established giants.",
        "ja": "大規模な値下げを発表することで、その新しいスタートアップは、業界の既存の巨人たちに対して挑戦状を叩きつける（戦いを挑む）ことに決定した。"
      }
    ],
    "hint": {
      "en": "To issue a challenge or indicate a readiness to fight or compete.",
      "ja": "挑戦を表明すること、または戦う・競争する準備ができていることを示すこと。"
    },
    "explanation": "【正解】throw down the gauntlet\n\n【日本語解説】\n「throw down the gauntlet」は「挑戦状を叩きつける、宣戦布告する」という意味の歴史あるイディオムです。中世の騎士が自らの革手袋（gauntlet）を地面に投げつけ、それを相手が拾い上げることで決闘が成立したという歴史的慣習に由来し、ビジネスや政治での「挑戦表明」として頻出します。\n\n【英語解説】\n'Throw down the gauntlet' means to issue a formal challenge, declaring one's intention to compete or fight.",
    "advice": {
      "mika": {
        "en": "Hi! 'Gauntlet' is a heavy metal glove worn by medieval knights. Throwing it down was the official way to start a duel! If you pick it up ('take up the gauntlet'), it means you accept the challenge!",
        "ja": "こんにちは！'gauntlet' は中世の騎士が着用していた重い金属製の手袋のことです。それを地面に投げつけることが、決闘を始める公式の合図でした！もしそれを拾い上げれば（take up the gauntlet）、挑戦を受け入れることを意味します！"
      },
      "haruka": {
        "en": "Hello everyone. In corporate business strategy or electoral politics, 'throwing down the gauntlet' represents a highly aggressive, active move designed to disrupt status quo complacency. It indicates bold leadership and confidence.",
        "ja": "皆さんこんにちは。企業のビジネス戦略や選挙政治において、「挑戦状を叩きつけること（throwing down the gauntlet）」は、現状維持の自己満足を打破するために設計された、極めて攻撃的で能動的な動きを象徴します。大胆なリーダーシップと自信を意味します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_take_up_the_cudgels_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "take up the cudgels",
    "options": ["take up the cudgels", "bear the brunt of", "play second fiddle", "throw down the gauntlet"],
    "correct": "take up the cudgels",
    "meaning": "（誰かを）熱烈に弁護する、支持する、〜のために闘う",
    "sentences": [
      {
        "en": "The human rights organization decided to take up the cudgels for the marginalized refugees who lacked legal representation.",
        "ja": "その人権団体は、法的代理人を欠く社会的弱者である難民たちを熱烈に弁護する（支持して闘う）ことに決定した。"
      }
    ],
    "hint": {
      "en": "To support or defend a person, cause, or idea strongly and vigorously.",
      "ja": "人、大義、またはアイデアを、強力かつ精力的に支持または弁護すること。"
    },
    "explanation": "【正解】take up the cudgels\n\n【日本語解説】\n「take up the cudgels」は「（誰かのために）熱烈に弁護する、支持して立ち上がる、闘う」という意味の極めて難度の高いイディオムです。棍棒（cudgel）を手に取って弱者を守るために戦うイメージに由来し、社会的弱者や特定の正当な主張を「擁護・支持するために強力に行動を起こす」文脈で使われます。通常 `take up the cudgels for [someone/cause]` の形で使われます。\n\n【英語解説】\n'Take up the cudgels' means to passionately advocate for or defend someone or a specific cause.",
    "advice": {
      "mika": {
        "en": "Hi! 'Cudgel' is a short, heavy stick used as a weapon (棍棒). So if you 'take up the cudgels for' someone, you are physically or verbally stepping into the fight to defend them when they cannot defend themselves!",
        "ja": "こんにちは！'cudgel' は武器として使われる短くて重い木の棒（棍棒）のことです。ですから、誰かのために 'take up the cudgels for' する場合、あなたは自分自身を守ることができない相手を擁護するために、物理的または言葉の上で戦いに身を投じているのです！"
      },
      "haruka": {
        "en": "Hello. 'Take up the cudgels' is a very formal, literary idiom. It showcases active ethical commitment. Using this phrase in Eiken 1st Grade essays to describe advocating for marginalized communities or environmental causes will display outstanding language sophistication.",
        "ja": "皆さんこんにちは。'take up the cudgels' は非常にフォーマルで文学的なイディオムです。能動的な倫理的コミットメント（責任）を示します。社会的弱者のコミュニティや環境保護の大義のために「立ち上がって擁護する」ことを描写する際に英検1級のエッセイで使用すれば、抜群の言語的洗練性をアピールできます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_take_the_bull_by_the_horns_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "take the bull by the horns",
    "options": ["take the bull by the horns", "leave in the lurch", "skirt around", "stem the tide"],
    "correct": "take the bull by the horns",
    "meaning": "（困難に）果敢に立ち向かう、腹を括って対処する",
    "sentences": [
      {
        "en": "Instead of waiting for the market to recover, the CEO decided to take the bull by the horns and implement aggressive restructuring.",
        "ja": "市場の回復を待つ代わりに、CEOは果敢に困難に立ち向かい（腹を括って対処し）、積極的な再構築を実行することに決定した。"
      }
    ],
    "hint": {
      "en": "To deal with a difficult situation in a very direct, confident, and brave way.",
      "ja": "非常に直接的で、自信に満ち、かつ勇敢な方法で、困難な状況に対処すること。"
    },
    "explanation": "【正解】take the bull by the horns\n\n【日本語解説】\n「take the bull by the horns」は「（問題や困難に対して避けることなく）果敢に立ち向かう、腹を括って対処する」という意味の非常に有名な重要イディオムです。突進してくる凶暴な雄牛（bull）から逃げるのではなく、その鋭い角（horns）を両手で直接掴んでねじ伏せるという、極めて勇敢で直接的な対抗姿勢を表します。\n\n【英語解説】\n'Take the bull by the horns' means to confront a difficult situation directly and courageously, without hesitation.",
    "advice": {
      "mika": {
        "en": "Hi! This is such a cool visual idiom! Grabbing a charging bull directly by its sharp horns is incredibly brave and dangerous. So when you do this, it means you are tackling a huge problem head-on without any fear!",
        "ja": "こんにちは！これは非常にクールで視覚的なイディオムです！突進してくる雄牛をその鋭い角で直接捕まえることは、信じられないほど勇敢で危険な行為です。ですから、この行動をとる時、あなたは巨大な問題に対して一切恐れることなく、正面から（head-on）取り組んでいることを意味します！"
      },
      "haruka": {
        "en": "Hello everyone. In leadership discourse or business profiles, 'taking the bull by the horns' is the ultimate characterization of decisive crisis management. It portrays proactive, rather than reactive, leadership. Keep this valuable phrase in your active pool.",
        "ja": "皆さんこんにちは。リーダーシップ論やビジネスプロファイルにおいて、「果敢に立ち向かうこと（taking the bull by the horns）」は、決断力のある危機管理の究極の描写です。受動的（reactive）ではなく、能動的（proactive）なリーダーシップを描き出します。この価値ある表現を覚えておきましょう。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_leave_in_the_lurch_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "leave in the lurch",
    "options": ["leave in the lurch", "take the bull by the horns", "skirt around", "stem the tide"],
    "correct": "leave in the lurch",
    "meaning": "見捨てる、窮地に陥れる、置き去りにする",
    "sentences": [
      {
        "en": "The lead developer's sudden resignation just weeks before the product launch left the entire engineering team in the lurch.",
        "ja": "製品リリースのわずか数週間前というリード開発者の突然の辞任は、技術チーム全体を窮地に陥れた（見捨てることになった）。"
      }
    ],
    "hint": {
      "en": "To abandon or desert someone in a difficult situation or when they are in need of help.",
      "ja": "困難な状況にあるとき、または相手が助けを必要としているときに、誰かを見捨てる、あるいは置き去りにすること。"
    },
    "explanation": "【正解】leave in the lurch\n\n【日本語解説】\n「leave in the lurch」は「（窮地に陥っている人を）見捨てる、置き去りにする、窮地に陥れる」という意味の非常に重要なイディオムです。通常 `leave [someone] in the lurch` の構造をとり、共同で仕事をしている人物や助けを必要とする仲間を、無責任かつ突然見捨ててピンチに追いやる行為を非難する文脈で使われます。\n\n【英語解説】\n'Leave in the lurch' means to abandon someone in a difficult or embarrassing situation, leaving them helpless.",
    "advice": {
      "mika": {
        "en": "Hi! 'Lurch' historically referred to a disadvantageous position in an old board game. So to leave someone 'in the lurch' means you suddenly ran away and left them completely stuck in a terrible, helpless position!",
        "ja": "こんにちは！'lurch' は歴史的に、古いボードゲームにおける「不利な立場」を指していました。ですから、誰かを「窮地に置き去りにする（leave in the lurch）」とは、あなたが突然逃げ出し、相手をひどく困難で無力な立場に完全に取り残したことを意味します！"
      },
      "haruka": {
        "en": "Hello. In business and organizational ethics reading, 'leaving a team in the lurch' is a severe breach of professional loyalty. It illustrates the human consequences of abrupt leadership transitions, making it highly tested in comprehensive passages.",
        "ja": "皆さんこんにちは。ビジネスや組織の倫理に関する文章において、「チームを窮地に置き去りにすること（leaving a team in the lurch）」は、プロフェッショナルとしての忠誠心に対する深刻な違反です。突然のリーダーシップ移行がもたらす人間的影響を説明するため、長文読解で非常によく出題されます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_skirt_around_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "skirt around",
    "options": ["skirt around", "take the bull by the horns", "leave in the lurch", "stem the tide"],
    "correct": "skirt around",
    "meaning": "（問題を）回避する、避けて通る、言葉を濁す",
    "sentences": [
      {
        "en": "Instead of addressing the central budget conflict, the politicians preferred to skirt around the core issues during the debate.",
        "ja": "予算の核心的な対立に取り組む代わりに、政治家たちは討論中、核心となる問題を避けて通る（回避する）ことを好んだ。"
      }
    ],
    "hint": {
      "en": "To avoid dealing with a difficult question, problem, or issue directly.",
      "ja": "困難な質問、問題、または争点に直接対処することを避けること。"
    },
    "explanation": "【正解】skirt around\n\n【日本語解説】\n「skirt around」は「（デリケートな問題や質問を）回避する、避けて通る、言葉を濁す」という意味の句動詞です。スカート（skirt）の裾が障害物の「周囲をぐるりと回る」イメージから、核心の解決を避け、その「周辺部を漂って誤魔化す」という否定的な態度を表します。\n\n【英語解説】\n'Skirt around' means to avoid discussing or dealing with a difficult topic or problem directly.",
    "advice": {
      "mika": {
        "en": "Hi! Think of a skirt's edge. To 'skirt around' an issue means you are walking in circles around the edge of the problem instead of stepping right into the center to solve it! It's a classic evasion tactic.",
        "ja": "こんにちは！スカートの裾を思い浮かべてください。問題を 'skirt around'（回避する）するとは、問題の中心に踏み込んで解決する代わりに、その境界線の周囲をぐるぐると回っていることを意味します！典型的な責任回避の戦術です。"
      },
      "haruka": {
        "en": "Hello everyone. In discourse analyzing political rhetoric or public relations strategies, 'skirting around controversy' is a standard critique. It highlights a lack of political courage. Master this phrase to identify waffling logic.",
        "ja": "皆さんこんにちは。政治的レトリックや広報戦略を分析する論説において、「論争を避けて通ること（skirting around controversy）」は定番の批判です。政治的な勇気の欠如を浮き彫りにします。この表現をマスターして、曖昧な論理（言い逃れ）を正確に見抜きましょう。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_stem_the_tide_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "stem the tide",
    "options": ["stem the tide", "take the bull by the horns", "leave in the lurch", "skirt around"],
    "correct": "stem the tide",
    "meaning": "（好ましくない流れを）食い止める、阻止する、防ぐ",
    "sentences": [
      {
        "en": "The central bank raised interest rates aggressively to stem the tide of runaway inflation threatening the economy.",
        "ja": "中央銀行は、経済を脅かしている制御不能なインフレの勢い（流れ）を食い止める（阻止する）ために、積極的に金利を引き上げた。"
      }
    ],
    "hint": {
      "en": "To stop or contain a large, powerful, and typically negative trend or movement from spreading.",
      "ja": "大規模で強力な、通常は否定的なトレンドや動きが広がるのを阻止する、または抑制すること。"
    },
    "explanation": "【正解】stem the tide\n\n【日本語解説】\n「stem the tide」は「（悪い傾向や勢いを）食い止める、防ぐ、阻止する」という意味の非常に重要なイディオムです。`stem`（せき止める、食い止める）と `tide`（潮の干満、大波・大勢）が組み合わさり、押し寄せるインフレや犯罪、流出といった「巨大で破壊的なトレンドの流れ」を力ずくで堰き止める文脈で多用されます。\n\n【英語解説】\n'Stem the tide' means to stop the progress of something bad or powerful from growing or spreading further.",
    "advice": {
      "mika": {
        "en": "Hi! 'Stem' here means to stop the flow of water (like a dam). So to 'stem the tide' of something bad (like inflation or job losses) means to act as a wall and stop the dangerous flood from wiping everything out!",
        "ja": "こんにちは！ここでの 'stem' は（ダムのように）水の流れを止めることを意味します。したがって、悪いこと（インフレや失業など）の「流れを食い止める（stem the tide）」とは、壁となって機能し、危険な洪水がすべてを押し流すのを防ぐことを意味します！"
      },
      "haruka": {
        "en": "Hello. 'Stem the tide of rumors' or 'stem the tide of illegal emissions' are standard academic collocations in environmental policy and public governance. It denotes a decisive intervention in a worsening crisis. Mastering this enhances your reading proficiency.",
        "ja": "皆さんこんにちは。「噂の流れを食い止める（stem the tide of rumors）」や「違法な排出の流れを食い止める（stem the tide of illegal emissions）」などは、環境政策や公的ガバナンスにおける標準的な学術的コロケーションです。悪化する危機に対する決断力のある介入を意味します。これをマスターすることで、読解力が向上します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_rife_with_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "rife with",
    "options": ["rife with", "conduce to", "fritter away", "run the gauntlet"],
    "correct": "rife with",
    "meaning": "〜に満ちている、〜で溢れている（特に良くない事柄について）",
    "sentences": [
      {
        "en": "The newly proposed policy draft was criticized for being rife with loopholes that corporations could easily exploit.",
        "ja": "新しく提案された政策ドラフトは、企業が容易に悪用できる抜け穴に満ちている（で溢れている）として批判された。"
      }
    ],
    "hint": {
      "en": "Full of something, especially something unpleasant, negative, or harmful.",
      "ja": "何か、特に不快なこと、否定的なこと、または有害なことに満ちていること。"
    },
    "explanation": "【正解】rife with\n\n【日本語解説】\n「rife with」は「（悪い事柄や噂などで）満ちている、溢れかえっている」という意味の重要イディオムです。通常、`rife with [negative things]` (例: rife with errors, rife with corruption) の形で使われ、望ましくない状態が「蔓延している・充満している」ことを表します。\n\n【英語解説】\n'Rife with' means full of or widespread with something, typically something bad, harmful, or undesirable.",
    "advice": {
      "mika": {
        "en": "Hi! 'Rife with' is almost always paired with negative things. If a report is 'rife with errors', it means there are mistakes practically on every single page! Think of it as a fancy synonym for 'filled with bad things'.",
        "ja": "こんにちは！'rife with' はほぼ常にネガティブな事柄とペアになります。報告書が「エラーに満ちている（rife with errors）」と言う場合、実質的にすべてのページに間違いがあることを意味します！「悪いもので満たされている」を意味する洗練された類義語と考えてください。"
      },
      "haruka": {
        "en": "Hello everyone. In investigative journalism and political commentary, 'rife with corruption' or 'rife with rumors' are standard high-level formulations. It indicates a systemic, widespread problem that cannot be ignored.",
        "ja": "皆さんこんにちは。調査ジャーナリズムや政治論説において、「汚職に満ちている（rife with corruption）」や「噂に満ちている（rife with rumors）」は定番の高度な表現です。無視できない組織的かつ広範な問題を指し示します。"
      }
    }
  }
];

// 次に空所補充用問題（25問）を追加します。
// （※ 各熟語について空所補充バージョンを作ります）
const newFillInQuestions = [
  {
    "id": "eiken_1_fill_in_bear_out_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The scientific community waited for years to see if subsequent replication studies would _______ the physicist's controversial theory.",
    "options": ["bear out", "brush off", "claw back", "lay bare"],
    "correct": "bear out",
    "meaning": "実証する、支持する",
    "sentences": [
      {
        "en": "The scientific community waited for years to see if subsequent replication studies would bear out the physicist's controversial theory.",
        "ja": "科学界は、その後の再現研究がその物理学者の物議を醸す理論を実証する（裏付ける）ことになるかどうかを確認するために、何年も待機した。"
      }
    ],
    "hint": {
      "en": "The community is waiting to see if 'replication studies' (experiments) will confirm or support the theory.",
      "ja": "科学界が、「再現研究（実験）」がその理論を確認、または支持するかどうかを確認するために待っていることを示します。"
    },
    "explanation": "【正解】bear out\n\n【日本語解説】\n「その後の再現実験（replication studies）が、物理学者の理論を『実証する・裏付ける（bear out）』かを見極める」という、科学的検証プロセスに完璧に整合する文脈です。\n\n【英語解説】\n'Bear out' is the correct phrasal verb meaning to confirm or support a hypothesis or theory with evidence.",
    "advice": {
      "mika": {
        "en": "Hi! The trigger is 'subsequent replication studies'. When other scientists repeat your experiment and get the same result, they 'bear out' (confirm) your original theory. It's the core of scientific proof!",
        "ja": "こんにちは！トリガーは「その後の再現研究（subsequent replication studies）」です。他の科学者たちが実験を繰り返し、同じ結果を得たとき、彼らはあなたの元の理論を「実証（bear out）」（確認）します。科学的証明の核心です！"
      },
      "haruka": {
        "en": "Hello. 'Bear out' is frequently tested in science-themed comprehensive reading passages. Recognizing how 'replication studies' act as the agent that bears out a claim will help you solve logical connection questions quickly.",
        "ja": "皆さんこんにちは。'bear out' は、科学をテーマにした長文読解で非常によく出題されます。「再現研究」が主張を裏付ける能動的要因（エージェント）として機能する論理を理解しておくことで、論理的接続に関する問題を素早く解くことができます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_bring_to_bear_on_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "To complete the massive construction project on time, the government promised to bring all available public resources to _______ the task.",
    "options": ["bring to bear on", "chalk up to", "delve into", "keep at bay"],
    "correct": "bring to bear on",
    "meaning": "（資源などを〜に）向ける、投入する、役立たせる",
    "sentences": [
      {
        "en": "To complete the massive construction project on time, the government promised to bring all available public resources to bear on the task.",
        "ja": "大規模な建設プロジェクトを期日通りに完了するために、政府は利用可能なすべての公共リソースをその任務に投入する（役立たせる）ことを約束した。"
      }
    ],
    "hint": {
      "en": "The government is promising to direct or apply 'all available public resources' directly onto 'the task'.",
      "ja": "政府が「利用可能なすべての公共リソース」を「任務」に直接向ける、または適用することを約束している状態を表します。"
    },
    "explanation": "【正解】bring to bear on\n\n【日本語解説】\n「大規模プロジェクト完了のために、すべての公共リソースを任務に『投入する・向ける（bring to bear on）』」という完璧な構文です。\n\n【英語解説】\n'Bring to bear on' is the precise academic idiom meaning to apply resources, pressure, or skills directly onto a specific task or problem.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the structure: 'bring [resources] to _______ the task'. The phrase 'bear on' fits perfectly, completing the idiom 'bring to bear on' which means directing all forces at the goal!",
        "ja": "こんにちは！「bring [リソース] to _______ the task」という構造に注目してください。'bear on' という言葉が完璧に適合し、すべての力を目標に向けることを意味するイディオム「bring to bear on」を完成させます！"
      },
      "haruka": {
        "en": "Hello everyone. The idiom 'bring to bear on' signifies a concentrated, deliberate effort. In public policy discourse or managerial case studies, it is used to explain the dynamic mobilization of capital or authority.",
        "ja": "皆さんこんにちは。イディオム「bring to bear on」は、集中した意図的な努力を意味します。公共政策の論説や経営事例研究において、資本や権力の能動的な動員を説明するために使われます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_brush_off_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The CEO tried to _______ the falling profits as a temporary market dip, but the board members remained deeply concerned.",
    "options": ["brush off", "bear out", "claw back", "lay bare"],
    "correct": "brush off",
    "meaning": "軽くあしらう、無視する",
    "sentences": [
      {
        "en": "The CEO tried to brush off the falling profits as a temporary market dip, but the board members remained deeply concerned.",
        "ja": "CEOは利益の減少を一時的な市場の下落にすぎないとして軽くあしらおう（無視しよう）としたが、取締役会メンバーは依然として深く懸念していた。"
      }
    ],
    "hint": {
      "en": "The CEO is trying to treat 'falling profits' as a minor, trivial thing ('temporary dip') to avoid alarm.",
      "ja": "CEOが、警戒を避けるために「利益の減少」を些細で大したことのないこと（「一時的な下落」）として扱おうとしていることを示します。"
    },
    "explanation": "【正解】brush off\n\n【日本語解説】\n「深刻な利益の減少を、単なる一時的な下落（temporary dip）にすぎないとして『軽くあしらう・無視する（brush off）』CEO」という、企業経営・広報における完璧な対比文脈です。\n\n【英語解説】\n'Brush off' is the correct phrasal verb meaning to dismiss or treat something significant as trivial or unimportant.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'tried to _______ the falling profits as a temporary dip'. The CEO is trying to ignore a big problem by treating it like a small speck of dust—which is the definition of 'brushing it off'!",
        "ja": "こんにちは！手がかりは「減少する利益を一時的な下落として〜しようとした（tried to _______ the falling profits as a temporary dip）」です。CEOは大きな問題を小さな埃のように扱うことで無視しようとしています。これこそがまさに 'brushing it off' の定義です！"
      },
      "haruka": {
        "en": "Hello. 'Brush off concerns' or 'brush off warnings' are classic formulations in organizational psychology. It highlights a dangerous cognitive bias where leaders minimize actual risks, which is highly tested in advanced reading passages.",
        "ja": "皆さんこんにちは。「懸念を軽くあしらう（brush off concerns）」や「警告を無視する（brush off warnings）」は、組織心理学における代表的な表現です。リーダーが実際のリスクを過小評価する危険な認知バイアスを浮き彫りにするため、上級読解文で非常によく出題されます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_cast_aspersion_on_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The opposition party launched a series of advertisements designed to _______ the prime minister's character.",
    "options": ["cast aspersion on", "chalk up to", "dawn on", "make light of"],
    "correct": "cast aspersion on",
    "meaning": "中傷する、泥を塗る",
    "sentences": [
      {
        "en": "The opposition party launched a series of advertisements designed to cast aspersion on the prime minister's character.",
        "ja": "野党は、首相の人格を中傷する（泥を塗る）ことを意図した一連の広告を開始した。"
      }
    ],
    "hint": {
      "en": "The advertisements are 'designed to attack the reputation or integrity' of the prime minister's character.",
      "ja": "広告が、首相の「人格や評判・誠実さを攻撃する」ことを意図して設計されていることを意味します。"
    },
    "explanation": "【正解】cast aspersion on\n\n【日本語解説】\n「選挙戦において、首相の人格（character）を標的とした意図的な『中傷・泥塗り（cast aspersion on）』の広告を展開する」という、政治運動における完璧な文脈です。\n\n【英語解説】\n'Cast aspersion on' is the precise phrasal idiom meaning to attack someone's character or reputation with derogatory remarks.",
    "advice": {
      "mika": {
        "en": "Hi! The key clue here is 'designed to _______ the prime minister's character'. Making nasty, damaging comments about someone's personality is 'casting aspersion on' them. It's a very formal direct attack!",
        "ja": "こんにちは！ここでの重要手がかりは「首相の人格を〜するために意図された（designed to _______ the prime minister's character）」です。誰かの人格に対して意地悪で損害を与えるようなコメントをすることは、相手を 'cast aspersion on'（中傷）することです。非常にフォーマルな直接攻撃を意味します！"
      },
      "haruka": {
        "en": "Hello everyone. The idiom 'cast aspersions on' (usually pluralized) is highly common in journalism. It signifies a shift from logical debate to personal attacks, making it a critical phrase in media literacy and reading comprehension.",
        "ja": "皆さんこんにちは。イディオム 'cast aspersions on'（通常は複数形）は、ジャーナリズムで非常によく見られます。論理的な討論から個人攻撃への移行を意味するため、メディアリテラシーや長文読解において重要な表現です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_chalk_up_to_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Although we lost the contract, we can _______ the failure _______ a lack of preparation and do better next time.",
    "options": ["chalk up to", "bring to bear on", "delve into", "keep at bay"],
    "correct": "chalk up to",
    "meaning": "〜のせいにする、〜に帰する",
    "sentences": [
      {
        "en": "Although we lost the contract, we can chalk the failure up to a lack of preparation and do better next time.",
        "ja": "契約は失ってしまったが、その失敗を準備不足のせいにする（に帰する）ことができ、次回はもっとうまくやればよい。"
      }
    ],
    "hint": {
      "en": "The speaker is 'attributing the failure' directly to a specific cause ('lack of preparation') for learning.",
      "ja": "話し手が、学習のために失敗を特定の原因（「準備不足」）に直接「帰属させている（〜のせいにしている）」状態を指します。"
    },
    "explanation": "【正解】chalk up to\n\n【日本語解説】\n「失注という失敗を、単なる不運ではなく『準備不足のせい（chalk the failure up to a lack of preparation）』として冷静に因果関係を帰属させる」という完璧なビジネス・自己啓発の文脈です。\n\n【英語解説】\n'Chalk up to' is the correct phrasal verb to express attributing an outcome (failure) to a specific cause.",
    "advice": {
      "mika": {
        "en": "Hi! Notice the split structure in the sentence: 'can chalk the failure up to...'. This is the classic 'chalk [something] up to [cause]' pattern. It's an excellent way to explain why something happened!",
        "ja": "こんにちは！文中の分離構造に注目してください。「can chalk the failure up to...」。これは定番の「chalk [何か] up to [原因]」のパターンです。なぜあることが起こったのかを説明するのに素晴らしい表現です！"
      },
      "haruka": {
        "en": "Hello. In managerial retrospect or project post-mortems, 'chalking errors up to systemic issues' rather than personal blame is considered a productive organizational approach. Mastering this construction enhances your analytical reading accuracy.",
        "ja": "皆さんこんにちは。経営の振り返りやプロジェクトの事後評価において、個人の責任ではなく「誤りをシステム的な問題のせいにする（chalking errors up to systemic issues）」ことは、生産的な組織的アプローチとみなされます。この構文をマスターすることで、分析的な読解の正確性が向上します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_claw_back_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The corporate contract contained a clause allowing the board to _______ executive bonuses if accounting fraud was discovered.",
    "options": ["claw back", "bear out", "brush off", "lay bare"],
    "correct": "claw back",
    "meaning": "（一度支払ったお金などを）回収する、取り戻す",
    "sentences": [
      {
        "en": "The corporate contract contained a clause allowing the board to claw back executive bonuses if accounting fraud was discovered.",
        "ja": "企業の契約書には、会計不正が発見された場合、取締役会が役員ボーナスを回収する（取り戻す）ことを許可する条項が含まれていた。"
      }
    ],
    "hint": {
      "en": "The board is going to 'regain possession' of already paid bonuses due to fraud.",
      "ja": "不正を理由に、取締役会がすでに支払われたボーナスの「所有権を強制的に回復する（回収する）」ことを意味します。"
    },
    "explanation": "【正解】claw back\n\n【日本語解説】\n「会計不正（accounting fraud）が発覚した際、支給済みの役員ボーナス（executive bonuses）を『回収する（claw back）』ためのクローバック条項」という、現代のコーポレートガバナンス実務に完璧に整合する専門的文脈です。\n\n【英語解説】\n'Claw back' is the standard financial/legal phrasal verb for recovering money already distributed, especially under contractual penalty clauses.",
    "advice": {
      "mika": {
        "en": "Hi! The clue here is 'accounting fraud' and 'executive bonuses'. In modern corporate law, companies use the verb 'claw back' specifically to describe taking back paid money as a penalty. It fits the legal/financial context perfectly!",
        "ja": "こんにちは！ここでの手がかりは「会計不正（accounting fraud）」と「役員ボーナス（executive bonuses）」です。現代の企業法において、企業はペナルティとして支払済みの資金を取り戻すことを表現するために、特に 'claw back' という動詞を使用します。法務・財務の文脈に完璧に適合します！"
      },
      "haruka": {
        "en": "Hello everyone. A 'clawback provision' is a highly critical term in business news. In comprehension passages discussing post-2008 financial crisis regulations or executive accountability, understanding 'claw back' is indispensable.",
        "ja": "皆さんこんにちは。「返還条項（clawback provision）」は、ビジネスニュースにおける極めて重要な専門用語です。2008年の金融危機後の規制や役員の説明責任を議論する長文読解において、'claw back' を理解しておくことは不可欠です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_dawn_on_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "As she reviewed the financial statements, it finally began to _______ her that the company was on the verge of bankruptcy.",
    "options": ["dawn on", "delve into", "set forth", "bring round"],
    "correct": "dawn on",
    "meaning": "（真実が）〜に分かり始める、気づき始める",
    "sentences": [
      {
        "en": "As she reviewed the financial statements, it finally began to dawn on her that the company was on the verge of bankruptcy.",
        "ja": "財務諸表を見直すうちに、会社が破産寸前であるということが、彼女にようやく分かり始め（気づき始め）た。"
      }
    ],
    "hint": {
      "en": "The truth is 'gradually becoming clear' to her as she analyzes the financial data.",
      "ja": "財務データを分析するうちに、真実が「彼女にとって徐々に明らかになって（気づいて）」きている状態を表します。"
    },
    "explanation": "【正解】dawn on\n\n【日本語解説】\n「財務諸表を見直す（review the financial statements）うちに、破産寸前であるという事実が『彼女に分かり始めた（dawn on her）』」という、心理的な認識の変化を完璧に表現する文脈です。\n\n【英語解説】\n'Dawn on' is the correct phrasal verb for expressing a realization that gradually comes to someone's mind.",
    "advice": {
      "mika": {
        "en": "Hi! Notice the grammar pattern: 'it finally began to _______ her that...'. The pronoun 'her' (someone) immediately after the blank is the perfect match for the phrasal verb 'dawn on'!",
        "ja": "こんにちは！文法パターンに注目してください。「it finally began to _______ her that...」。空所の直後にある代名詞の 'her'（人）は、句動詞 'dawn on'（人に分かり始める）に完璧にマッチします！"
      },
      "haruka": {
        "en": "Hello. 'It dawned on the researchers that...' or 'it dawned on the public that...' is a sophisticated academic structure to describe a shift in awareness or paradigm. Recognizing this helps you track the evolution of ideas in reading.",
        "ja": "皆さんこんにちは。「研究者たちに...ということが分かり始めた（It dawned on the researchers that...）」や「世間に...ということが分かり始めた（it dawned on the public that...）」は、意識やパラダイムの移行を描写する洗練された学術的構造です。これを認識しておくことで、読解におけるアイデアの進化を正確に追うことができます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_delve_into_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The doctoral student decided to _______ the sociological causes of urban poverty in mega-cities.",
    "options": ["delve into", "bring round", "back down", "pass off as"],
    "correct": "delve into",
    "meaning": "深く調査する、掘り下げる",
    "sentences": [
      {
        "en": "The doctoral student decided to delve into the sociological causes of urban poverty in mega-cities.",
        "ja": "その博士課程の学生は、巨大都市における都市貧困の社会学的原因を深く調査する（掘り下げる）ことに決定した。"
      }
    ],
    "hint": {
      "en": "The student is conducting a 'deep, thorough research investigation' into the causes of poverty.",
      "ja": "学生が、貧困の原因について「深く徹底的な調査研究」を行っている状態を示します。"
    },
    "explanation": "【正解】delve into\n\n【日本語解説】\n「博士課程の学生（doctoral student）が、巨大都市の貧困の社会学的原因を『深く調査する・掘り下げる（delve into）』」という、学術研究の文脈に完璧に整合する表現です。\n\n【英語解説】\n'Delve into' is the correct phrasal verb meaning to conduct a deep, rigorous research investigation into a complex topic.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'doctoral student decided to...'. A PhD student doesn't just look at a topic superficially; they must dig incredibly deep, which is exactly what 'delve into' represents! It fits the academic context perfectly.",
        "ja": "こんにちは！手がかりは「博士課程の学生が〜することを決めた（doctoral student decided to...）」です。博士課程の学生はトピックを表面調査するだけでなく、信じられないほど深く掘り下げる必要があります。それこそがまさに 'delve into' が表す状態です！学術的な文脈に完璧に適合します。"
      },
      "haruka": {
        "en": "Hello everyone. In research papers or academic profiles, 'delving into unresolved anomalies' or 'delving into historical archives' are standard collocations. Using this phrasal verb in Eiken writing highlights your academic rigor.",
        "ja": "皆さんこんにちは。研究論文や学術的プロフィールにおいて、「未解決の例外を深く探究する（delving into unresolved anomalies）」や「歴史的アーカイブを徹底調査する（delving into historical archives）」などは標準的なコロケーションです。英検のライティングでこの句動詞を使用することで、学術的な厳密さを際立たせることができます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_keep_at_bay_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The security guards formed a barrier to _______ the aggressive crowd of protesters _______.",
    "options": ["keep at bay", "bear out", "brush off", "lay bare"],
    "correct": "keep at bay",
    "meaning": "寄せ付けない、食い止める",
    "sentences": [
      {
        "en": "The security guards formed a barrier to keep the aggressive crowd of protesters at bay.",
        "ja": "警備員たちは、抗議者の攻撃的な群衆を寄せ付けない（食い止める）ためにバリアを形成した。"
      }
    ],
    "hint": {
      "en": "The guards are forming a 'barrier' to prevent the 'aggressive crowd' from approaching or attacking.",
      "ja": "警備員たちが「バリア（障壁）」を形成し、攻撃的な群衆が近づいたり攻撃したりするのを防いでいる（食い止めている）ことを示します。"
    },
    "explanation": "【正解】keep at bay\n\n【日本語解説】\n「警備員がバリアを形成し、攻撃的な抗議者の群衆（aggressive crowd）を『寄せ付けない・食い止める（keep the crowd at bay）』」という、物理的な警備・暴動対策における完璧な整合性を持つ表現です。\n\n【英語解説】\n'Keep at bay' is the correct idiom to describe preventing a hostile or dangerous force from approaching or causing harm.",
    "advice": {
      "mika": {
        "en": "Hi! Notice how the sentence splits the idiom: 'to keep the aggressive crowd... at bay'. This is the standard 'keep [danger] at bay' pattern. It means holding a threat back at a safe distance!",
        "ja": "こんにちは！文中でイディオムが分離されていることに注目してください。「to keep the aggressive crowd... at bay」。これは定番の「keep [危険] at bay」のパターンです。脅威を安全な距離に押しとどめることを意味します！"
      },
      "haruka": {
        "en": "Hello. 'Keep inflation at bay' or 'keep competitors at bay' are very common metaphorical extensions in economics and business strategy. It illustrates a continuous defense against external pressures, making it highly tested in reading passages.",
        "ja": "皆さんこんにちは。「インフレを抑え込む（keep inflation at bay）」や「競合他社を寄せ付けない（keep competitors at bay）」は、経済やビジネス戦略における極めて一般的な比喩的拡張です。外部からの圧力に対する継続的な防御を描写するため、読解問題で非常によく出題されます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_make_light_of_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "It is dangerous to _______ the potential side effects of the newly approved medical treatment.",
    "options": ["make light of", "cast aspersion on", "chalk up to", "dawn on"],
    "correct": "make light of",
    "meaning": "軽んじる、大したことないとみなす",
    "sentences": [
      {
        "en": "It is dangerous to make light of the potential side effects of the newly approved medical treatment.",
        "ja": "新しく承認された治療法の潜在的な副作用を軽んじる（大したことないとみなす）のは危険である。"
      }
    ],
    "hint": {
      "en": "The speaker is warning that treating 'potential side effects' as unimportant or non-serious is 'dangerous'.",
      "ja": "話し手が、「潜在的な副作用」を重要ではない、あるいは深刻ではないものとして扱うことは「危険である」と警告していることを意味します。"
    },
    "explanation": "【正解】make light of\n\n【日本語解説】\n「新薬・新治療の潜在的副作用（potential side effects）を『軽んじる・甘く見る（make light of）』のは極めて危険である」という、医療安全や公衆衛生における完璧に自然な警告の文脈です。\n\n【英語解説】\n'Make light of' is the correct idiom for describing the dangerous act of treating a serious risk or warning as trivial.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'It is dangerous to _______ potential side effects'. Side effects can be extremely serious, so treating them lightly (making light of them) is a huge and dangerous mistake!",
        "ja": "こんにちは！手がかりは「潜在的な副作用を〜することは危険である（It is dangerous to _______ potential side effects）」です。副作用は極めて深刻になり得るため、それらを軽く扱う（make light of）ことは、重大で危険な間違いです！"
      },
      "haruka": {
        "en": "Hello everyone. In bioethics and medical regulation essays, 'making light of clinical risks' is a common target of academic criticism. It highlights a lack of regulatory responsibility, making it a critical phrase in argumentative reading comprehension.",
        "ja": "皆さんこんにちは。生命倫理や医療規制に関するエッセイにおいて、「臨床的リスクを軽んじること（making light of clinical risks）」は学術的批判の一般的な対象です。規制上の責任の欠如を浮き彫りにするため、論証的な長文読解において重要な表現です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_nose_out_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The incumbent president managed to _______ his rival _______ by a mere fraction of a percent to secure reelection.",
    "options": ["nose out", "claw back", "lay bare", "set forth"],
    "correct": "nose out",
    "meaning": "僅差で破る、鼻差で勝つ",
    "sentences": [
      {
        "en": "The incumbent president managed to nose out his rival by a mere fraction of a percent to secure reelection.",
        "ja": "現職大統領は、再選を確実にするために、主要なライバルをわずか1%未満の極めて僅差で破る（競り勝つ）ことに成功した。"
      }
    ],
    "hint": {
      "en": "The president defeated his rival by 'a mere fraction of a percent', indicating a victory by the narrowest margin.",
      "ja": "大統領がライバルを「わずか1%未満（a mere fraction of a percent）」という、極めてわずかな差で破って勝利したことを意味します。"
    },
    "explanation": "【正解】nose out\n\n【日本語解説】\n「現職大統領（incumbent president）が、わずかコンマ数パーセント（fraction of a percent）という限界の極僅差でライバルを『破った・競り勝った（nose out）』」という、激戦の選挙報道における完璧な整合性を持つ文脈です。\n\n【英語解説】\n'Nose out' is the perfect phrasal verb to describe defeating a competitor by the narrowest possible margin.",
    "advice": {
      "mika": {
        "en": "Hi! Notice the split construction in the sentence: 'managed to nose his rival out by...'. This is the standard 'nose [someone] out' pattern. It beautifully captures the razor-thin margin of the victory!",
        "ja": "こんにちは！文中の分離構造に注目してください。「managed to nose his rival out by...」。これは定番の「nose [人] out」のパターンです。勝利の極限の薄氷の差を美しく捉えています！"
      },
      "haruka": {
        "en": "Hello. In electoral history or market competition analysis, 'nosing out a competitor' indicates a hard-fought battle won through marginal gains rather than dominant superiority. Recognizing this phrase helps you evaluate the competitive intensity of the narrative.",
        "ja": "皆さんこんにちは。選挙史や市場競争の分析において、「競合を僅差で破ること（nosing out a competitor）」は、圧倒的な優位性ではなく、わずかな利益の積み重ねによって勝ち取った激しい戦いを意味します。この表現を理解しておくことで、ナラティブの競争の激しさを正確に評価できます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_lay_bare_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The senate committee hearings served to _______ the financial irregularities of the major tech conglomerates.",
    "options": ["lay bare", "bear out", "brush off", "claw back"],
    "correct": "lay bare",
    "meaning": "白日の下に晒す、暴露する",
    "sentences": [
      {
        "en": "The senate committee hearings served to lay bare the financial irregularities of the major tech conglomerates.",
        "ja": "上院委員会の聴聞会は、巨大テクノロジー複合企業の財務上の不正を白日の下に晒す（暴露する）のに役立った。"
      }
    ],
    "hint": {
      "en": "The hearings 'served to reveal or expose' the hidden financial wrongdoings of the conglomerates.",
      "ja": "聴聞会が、複合企業の隠された財務上の不正行為を「明らかにする、または暴露する」役割を果たしたことを意味します。"
    },
    "explanation": "【正解】lay bare\n\n【日本語解説】\n「上院委員会の公聴会（hearings）が、巨大IT企業（tech conglomerates）の財務不正を世間に向けて『白日の下に晒す・暴露する（lay bare）』役割を果たした」という完璧なニュース・政治報道の文脈です。\n\n【英語解説】\n'Lay bare' is the perfect phrasal idiom for expressing the act of uncovering or revealing hidden corruption or irregularities.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'senate committee hearings served to...'. Public hearings are designed to bring hidden secrets into the open. So to 'lay bare' the financial irregularities fits the institutional transparency context perfectly!",
        "ja": "こんにちは！手がかりは「上院委員会の公聴会は〜の役割を果たした（senate committee hearings served to...）」です。公聴会は、隠された秘密を表に引っ張り出すために設計されています。したがって、財務不正を「白日の下に晒す（lay bare）」ことが、この制度的透明性の文脈に完璧に適合します！"
      },
      "haruka": {
        "en": "Hello everyone. The idiom 'lay bare' implies a dramatic, systemic exposure rather than a minor leak. In essays discussing corporate accountability or democratic oversight, utilizing 'lay bare' emphasizes the thoroughness of the investigation.",
        "ja": "皆さんこんにちは。イディオム 'lay bare' は、単なる小さなリークではなく、劇的で組織的な暴露を意味します。企業の社会的責任や民主的監視を議論するエッセイにおいて、'lay bare' を使用することで、調査の徹底さを強く強調できます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_set_forth_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The constitution of the organization clearly _______ the rights and responsibilities of each individual member.",
    "options": ["set forth", "bring round", "back down", "pass off as"],
    "correct": "set forth",
    "meaning": "（規則を）述べる、提示する",
    "sentences": [
      {
        "en": "The constitution of the organization clearly sets forth the rights and responsibilities of each individual member.",
        "ja": "その組織の憲章（規約）は、個々の会員の権利と責任を明確に述べている（提示している）。"
      }
    ],
    "hint": {
      "en": "The formal 'constitution' of the group is 'stating or declaring' the official rights and duties clearly.",
      "ja": "組織の公式な「憲章（規約）」が、公式の権利と義務を明確に「規定している」、あるいは「述べている」状態を示します。"
    },
    "explanation": "【正解】set forth\n\n【日本語解説】\n「組織の規約・憲章（constitution）が、各会員の権利と義務を明確に『規定している・提示している（sets forth）』」という、極めて自然でオフィシャルな法規・組織運営の文脈です。\n\n【英語解説】\n'Set forth' is the standard formal phrasal verb used in legal and institutional documents to describe stating rules, rights, or principles.",
    "advice": {
      "mika": {
        "en": "Hi! The subject here is 'the constitution' (規約). Rules, laws, and contracts don't just 'say' things; they formally 'set them forth' (stipulate or outline). It's a high-class professional verb!",
        "ja": "こんにちは！ここでの主語は「規約・憲章（the constitution）」です。規則、法律、契約は単に「言う（say）」だけでなく、公式に「規定・提示（set forth）」します。一流のプロフェッショナルな動詞です！"
      },
      "haruka": {
        "en": "Hello. 'Set forth in Article 5' or 'set forth in the preamble' are classic legalistic formulations. Recognizing this phrasal verb is highly critical for reading historical founding documents or modern international law treaties.",
        "ja": "皆さんこんにちは。「第5条に規定されている（set forth in Article 5）」や「前文に規定されている（set forth in the preamble）」は、定番の法的な表現です。この句動詞を認識しておくことは、歴史的な建国文書や現代の国際法条約を読む上で極めて重要です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_bring_round_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The sales director launched a detailed presentation to _______ the skeptical investors _______ to funding the project.",
    "options": ["bring round", "bear out", "brush off", "lay bare"],
    "correct": "bring round",
    "meaning": "説得する、同意させる",
    "sentences": [
      {
        "en": "The sales director launched a detailed presentation to bring the skeptical investors round to funding the project.",
        "ja": "営業部長は、疑い深い投資家たちを説得して（同意させて）プロジェクトへの出資に同意させるために、詳細なプレゼンテーションを開始した。"
      }
    ],
    "hint": {
      "en": "The director is trying to 'persuade the skeptical investors' to change their minds and support the funding.",
      "ja": "ディレクターが「疑い深い投資家たちを説得して」考えを変えさせ、出資の支持に同意させようとしている状態を意味します。"
    },
    "explanation": "【正解】bring round\n\n【日本語解説】\n「詳細なプレゼンを行い、懐疑的な投資家（skeptical investors）を『説得して出資に同意させる（bring the investors round to funding）』」という完璧なビジネス交渉の文脈です。空所の後に `round to` があります。\n\n【英語解説】\n'Bring round' (or bring around) is the correct phrasal verb meaning to convince someone to accept your opinion or agree to a proposal.",
    "advice": {
      "mika": {
        "en": "Hi! The structure is 'to bring the skeptical investors _______ to funding'. Look at the preposition 'to' after the blank. 'Bring round to' fits perfectly, describing a successful persuasion attempt!",
        "ja": "こんにちは！構造は「to bring the skeptical investors _______ to funding」です。空所の後にある前置詞 'to' に注目してください。'bring round to'（〜に同意させるよう説得する）が完璧に適合し、説得の成功を描写します！"
      },
      "haruka": {
        "en": "Hello everyone. The phrasal verb 'bring round to' represents the active, strategic alignment of stakeholders. In corporate governance and venture capital reading, it describes the critical step of securing board or investor consensus.",
        "ja": "皆さんこんにちは。句動詞 'bring round to' は、関係者の能動的で戦略的な合意形成（アライメント）を象徴します。コーポレートガバナンスやベンチャーキャピタルの読解において、取締役会や投資家の合意を確保する重要なステップを描写します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_back_down_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Despite receiving severe legal threats from the conglomerate, the courageous whistleblower refused to _______.",
    "options": ["back down", "bring to bear on", "delve into", "keep at bay"],
    "correct": "back down",
    "meaning": "引き下がる、撤回する",
    "sentences": [
      {
        "en": "Despite receiving severe legal threats from the conglomerate, the courageous whistleblower refused to back down.",
        "ja": "複合企業から厳しい法的な脅しを受けたにもかかわらず、その勇敢な内部告発者は引き下がる（主張を撤回する）ことを拒否した。"
      }
    ],
    "hint": {
      "en": "The whistleblower is facing 'severe legal threats' but is 'refusing to yield or concede' under pressure.",
      "ja": "内部告発者が「厳しい法的な脅し」に直面していますが、プレッシャーに屈したり妥協したりすることを「拒否している」ことを示します。"
    },
    "explanation": "【正解】back down\n\n【日本語解説】\n「巨大複合企業からの厳しい法的な脅しにも屈せず、勇敢な内部告発者（whistleblower）が『引き下がる・譲歩することを拒否した（refused to back down）』」という完璧に整合する社会・正義の文脈です。\n\n【英語解説】\n'Back down' is the correct phrasal verb to express yielding or withdrawing under pressure, which the whistleblower refused to do.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'courageous whistleblower refused to...'. Whistleblowers face massive pressure to stop speaking, so refusing to yield or run away is 'refusing to back down'. It's an incredibly brave action!",
        "ja": "こんにちは！手がかりは「勇敢な内部告発者が〜することを拒否した（courageous whistleblower refused to...）」です。内部告発者は発言を止めるよう巨大な圧力を受けるため、屈服したり逃げ出したりすることを拒否することは「引き下がるのを拒否する（refuse to back down）」と言います。信じられないほど勇敢な行動ですね！"
      },
      "haruka": {
        "en": "Hello. 'Refuse to back down' is a common journalistic formula to praise ethical resilience. In reading comprehension, it highlights a character's solid integrity when facing systemic intimidation. Master this phrase to analyze conflict resolutions.",
        "ja": "皆さんこんにちは。「引き下がることを拒否する（refuse to back down）」は、道徳的レジリエンスを称賛する一般的な報道表現です。読解問題においては、組織的な脅迫に直面した際の人物の強固な誠実さを浮き彫りにします。対立解決のダイナミクスを分析するためにマスターしておきましょう。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_pass_off_as_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The cybercriminal tried to _______ the phishing website _______ the bank's official login portal.",
    "options": ["pass off as", "cast aspersion on", "chalk up to", "dawn on"],
    "correct": "pass off as",
    "meaning": "〜と偽る、〜と見せかける",
    "sentences": [
      {
        "en": "The cybercriminal tried to pass the phishing website off as the bank's official login portal.",
        "ja": "そのサイバー犯罪者は、フィッシングサイトを銀行の公式ログインポータルと偽って（見せかけて）通用させようとした。"
      }
    ],
    "hint": {
      "en": "The criminal is trying to 'falsely present a fake website' as being the 'genuine bank portal' to deceive users.",
      "ja": "ユーザーを騙すために、犯罪者が「偽のウェブサイト」を「本物の銀行ポータル」であると「偽って提示して」いることを意味します。"
    },
    "explanation": "【正解】pass off as\n\n【日本語解説】\n「サイバー犯罪者が、偽のフィッシングサイト（phishing website）を銀行の公式ログインポータルと『偽って通用させようとした（pass the website off as...）』」という、現代のサイバーセキュリティに関する完璧な文脈です。\n\n【英語解説】\n'Pass off as' is the correct phrasal idiom to describe falsely presenting a fake or duplicate item as genuine.",
    "advice": {
      "mika": {
        "en": "Hi! Notice the grammar structure: 'tried to pass the phishing website off as...'. The word 'off' and 'as' complete the idiom 'pass off as', which means trying to trick people with a fake version of something real!",
        "ja": "こんにちは！文法構造に注目してください。「tried to pass the phishing website off as...」。'off' と 'as' がイディオム 「pass off as」を完成させ、本物の偽物を使って人々を騙そうとすることを意味します！"
      },
      "haruka": {
        "en": "Hello everyone. In digital security and intellectual property contexts, 'passing off fraudulent domains as legitimate services' is a highly common criminal tactic. Recognizing this phrase is critical for technical comprehension.",
        "ja": "皆さんこんにちは。デジタルセキュリティや知的財産の文脈において、「詐欺的なドメインを合法的なサービスと偽ること（passing off fraudulent domains as legitimate services）」は極めて一般的な犯罪戦術です。この表現を理解しておくことは、技術的な読解において非常に重要です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_bear the brunt of_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Lower-income households are expected to _______ the financial _______ of the newly implemented consumption tax hike.",
    "options": ["bear the brunt of", "play second fiddle", "throw down the gauntlet", "take up the cudgels"],
    "correct": "bear the brunt of",
    "meaning": "（危機の）矢面に立つ、最も深刻な打撃を被る",
    "sentences": [
      {
        "en": "Lower-income households are expected to bear the brunt of the newly implemented consumption tax hike.",
        "ja": "低所得世帯が、新しく実施された消費税増税による財務上の最も深刻な打撃を被る（直接的な悪影響の矢面に立つ）と予想されている。"
      }
    ],
    "hint": {
      "en": "The households are going to endure the 'worst, most severe financial impact' of the tax hike.",
      "ja": "世帯が増税による「最悪で最も深刻な財務的打撃」を直接被る（耐え忍ぶ）ことになる状態を指します。"
    },
    "explanation": "【正解】bear the brunt of\n\n【日本語解説】\n「消費税増税（tax hike）の実施に伴い、低所得世帯（lower-income households）がその経済的ダメージの『最も深刻な打撃を直接被る・矢面に立つ（bear the brunt of）』」という、社会・経済政策上の完璧に自然な文脈です。\n\n【英語解説】\n'Bear the brunt of' is the most suitable idiom to describe bearing the primary and most severe negative impact of a policy change.",
    "advice": {
      "mika": {
        "en": "Hi! Notice the split construction in the sentence: 'expected to bear the financial brunt of...'. The word 'brunt' is placed after 'financial', completing the idiom 'bear the brunt of'. It means receiving the hardest punch from a bad event!",
        "ja": "こんにちは！文中の分離構造に注目してください。「expected to bear the financial brunt of...」。'brunt' が 'financial' の後ろに配置され、イディオム「bear the brunt of」を完成させています。悪い出来事から「最も強烈なパンチを受ける」ことを意味します！"
      },
      "haruka": {
        "en": "Hello. In socio-economic reading passages, 'bearing the brunt of economic policies' is a classic topic. It highlights structural inequality and the regressive nature of flat taxes, making it highly tested in analytical comprehension sections.",
        "ja": "皆さんこんにちは。社会経済に関する読解文では、「経済政策の矢面に立つこと（bearing the brunt of economic policies）」は古典的なトピックです。構造的な不平等や一律増税の逆進性を浮き彫りにするため、分析的な読解セクションで非常によく出題されます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_play_second_fiddle_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "For years, the vice president had to _______ to the charismatic and dominant party leader.",
    "options": ["play second fiddle", "bear the brunt of", "throw down the gauntlet", "take up the cudgels"],
    "correct": "play second fiddle",
    "meaning": "脇役に甘んじる、二番手に甘んじる",
    "sentences": [
      {
        "en": "For years, the vice president had to play second fiddle to the charismatic and dominant party leader.",
        "ja": "長年にわたり、副社長（副代表）は、カリスマ的で支配的な党首の脇役に甘んじ（二番手を務め）なければならなかった。"
      }
    ],
    "hint": {
      "en": "The vice president was in a 'subordinate position', playing a support role under a dominant leader.",
      "ja": "副社長が支配的なリーダーの下で、サポート的な役割を果たし「従属的な立場（二番手）」に甘んじていなければならなかったことを意味します。"
    },
    "explanation": "【正解】play second fiddle\n\n【日本語解説】\n「支配的でカリスマ的な党首（charismatic and dominant leader）に対し、副代表（vice president）が長年にわたり『脇役・二番手に甘んじる（play second fiddle to）』必要があった」という完璧な組織・政治ヒエラルキーの文脈です。\n\n【英語解説】\n'Play second fiddle' is the correct idiom describing taking a subordinate role, often followed by the preposition 'to'.",
    "advice": {
      "mika": {
        "en": "Hi! Notice the preposition 'to' after the blank: 'play second fiddle to [the leader]'. This is the standard grammatical pattern. It describes being treated as less important than the main leader!",
        "ja": "こんにちは！空所の後にある前置詞 'to' に注目してください。「[リーダー]の脇役に甘んじる（play second fiddle to [the leader]）」。これが標準的な文法パターンです。メインのリーダーよりも重要度が低い（二番手として）扱われている状態を描写します！"
      },
      "haruka": {
        "en": "Hello everyone. The idiom 'play second fiddle' is highly effective in political journalism to characterize factional dynamics. It portrays the hidden tension and ambitious frustration of subordinate political actors, making it extremely valuable for advanced reading analysis.",
        "ja": "皆さんこんにちは。イディオム 'play second fiddle' は、派閥の力学を特徴付けるために政治ジャーナリズムで非常によく使われます。従属的な政治アクターが抱く水面下の緊張感や野心的な不満を描き出すため、高度な長文読解分析において非常に価値のある表現です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_throw_down_the_gauntlet_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The clean energy company decided to _______ to traditional oil companies by launching a cheaper electric vehicle.",
    "options": ["throw down the gauntlet", "bear the brunt of", "play second fiddle", "take up the cudgels"],
    "correct": "throw down the gauntlet",
    "meaning": "挑戦状を叩きつける",
    "sentences": [
      {
        "en": "The clean energy company decided to throw down the gauntlet to traditional oil companies by launching a cheaper electric vehicle.",
        "ja": "そのクリーンエネルギー企業は、より安価な電気自動車を発売することで、伝統的な石油会社に対して挑戦状を叩きつける（戦いを挑む）ことに決定した。"
      }
    ],
    "hint": {
      "en": "The new company is 'issuing an aggressive challenge' to the established oil companies by introducing competing technology.",
      "ja": "新興企業が、競合技術を導入することで、既存の石油会社に対して「強力な挑戦を表明して」いることを示します。"
    },
    "explanation": "【正解】throw down the gauntlet\n\n【日本語解説】\n「新技術を用いた安価な製品を投入することで、伝統的な化石燃料企業（oil companies）に対して正面から『挑戦状を叩きつける（throw down the gauntlet to）』」という完璧なビジネス戦略の文脈です。\n\n【英語解説】\n'Throw down the gauntlet' is the precise phrasal idiom meaning to issue a bold challenge to a competitor.",
    "advice": {
      "mika": {
        "en": "Hi! The clue here is 'by launching a cheaper electric vehicle'. This is a direct competitive attack against oil giants, which is the exact modern business equivalent of 'throwing down the gauntlet' (declaring war)!",
        "ja": "こんにちは！ここでの手がかりは「より安価な電気自動車を発売することによって（by launching a cheaper electric vehicle）」です。これは石油巨大企業に対する直接的な競争攻撃であり、まさに現代ビジネスにおける「挑戦状を叩きつける（宣戦布告する）」ことに他なりません！"
      },
      "haruka": {
        "en": "Hello. In economic history or tech industry case studies, 'throwing down the gauntlet' marks the beginning of a disruptive market shift. Recognizing this phrase helps you identify the decisive inflection points in corporate narratives.",
        "ja": "皆さんこんにちは。経済史やハイテク業界の事例研究において、「挑戦状を叩きつけること」は、破壊的な市場変革の始まりを意味します。この表現を認識しておくことで、企業ナラティブにおける決定的な転換点（変曲点）を正確に見抜くことができます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_take_up_the_cudgels_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The defense lawyer vowed to _______ for his client, promising to prove her innocence in court.",
    "options": ["take up the cudgels", "bear the brunt of", "play second fiddle", "throw down the gauntlet"],
    "correct": "take up the cudgels",
    "meaning": "熱烈に弁護する、支持して闘う",
    "sentences": [
      {
        "en": "The defense lawyer vowed to take up the cudgels for his client, promising to prove her innocence in court.",
        "ja": "弁護人は、法廷で彼女の無実を証明することを約束し、依頼人のために熱烈に立ち上がって闘う（熱烈に弁護する）ことを誓った。"
      }
    ],
    "hint": {
      "en": "The lawyer is swearing to 'passionately defend and support' his client to prove her innocence.",
      "ja": "弁護士が、依頼人の無罪を証明するために、彼女を「情熱的に弁護し、全力で支持して戦う」ことを誓っている状態を示します。"
    },
    "explanation": "【正解】take up the cudgels\n\n【日本語解説】\n「法廷で無実（innocence）を証明することを誓い、弁護人が依頼人のために『熱烈に立ち上がって弁護する・闘う（take up the cudgels for his client）』」という完璧な司法・人道擁護の文脈です。\n\n【英語解説】\n'Take up the cudgels' is the correct literary idiom to express vigorously defending or advocating for someone, followed by 'for'.",
    "advice": {
      "mika": {
        "en": "Hi! Notice the preposition 'for' after the blank: 'take up the cudgels for [his client]'. This is the standard grammatical structure, describing a powerful and active defense!",
        "ja": "こんにちは！空所の直後にある前置詞 'for' に注目してください。「[依頼人]のために熱烈に立ち上がって闘う（take up the cudgels for [his client]）」。これが標準的な文法構造で、強力かつ能動的な擁護・弁護を描写します！"
      },
      "haruka": {
        "en": "Hello everyone. The idiom 'take up the cudgels' signifies an active commitment to justice. In social justice reading or historical biographies, you will read about figures who 'took up the cudgels for the oppressed'. It highlights proactive, ethical support.",
        "ja": "皆さんこんにちは。イディオム 'take up the cudgels' は、正義への能動的なコミットメントを象徴します。社会正義に関する読解や歴史的伝記では、「虐げられた人々のために立ち上がって闘った（took up the cudgels for the oppressed）」人物について目にします。主体的で倫理的な支援を強調します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_take_the_bull_by_the_horns_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Faced with a rapidly declining market share, the department decided to _______ by restructuring its entire product line.",
    "options": ["take the bull by the horns", "leave in the lurch", "skirt around", "stem the tide"],
    "correct": "take the bull by the horns",
    "meaning": "果敢に立ち向かう、腹を括って対処する",
    "sentences": [
      {
        "en": "Faced with a rapidly declining market share, the department decided to take the bull by the horns by restructuring its entire product line.",
        "ja": "急速に減少する市場シェアに直面し、その部門は、製品ライン全体を再構築することで、果敢に困難に立ち向かう（腹を括って対処する）ことに決定した。"
      }
    ],
    "hint": {
      "en": "The department is choosing to 'confront the crisis directly and courageously' through a major restructure, rather than waiting.",
      "ja": "部門が、ただ待つ代わりに、大規模な再構築を通じて「危機に直接かつ勇敢に立ち向かう（対処する）」ことを選択していることを示します。"
    },
    "explanation": "【正解】take the bull by the horns\n\n【日本語解説】\n「減少するシェア（declining market share）という致命的危機に対し、製品ライン全面再構築（restructuring）という大胆な一手によって『果敢に立ち向かう（take the bull by the horns）』」という完璧なビジネス・リーダーシップの文脈です。\n\n【英語解説】\n'Take the bull by the horns' is the perfect idiom to describe taking direct, decisive, and brave action to resolve a crisis.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'by restructuring its entire product line'. Restructuring a whole product line is a massive, risky, and bold move to fix a declining business—it is the ultimate way to 'take the bull by the horns'!",
        "ja": "こんにちは！手がかりは「製品ライン全体を再構築することによって（by restructuring its entire product line）」です。製品ライン全体を再構築することは、衰退するビジネスを修復するための大規模でリスクが高く、かつ大胆な動きです。まさに「果敢に困難に立ち向かう（take the bull by the horns）」究極の形です！"
      },
      "haruka": {
        "en": "Hello. 'Take the bull by the horns' is the gold standard idiom to describe decisive management under pressure. In corporate strategy analysis, it illustrates a departure from conservative waffling toward active market correction, making it highly tested.",
        "ja": "皆さんこんにちは。'take the bull by the horns' は、プレッシャー下における決断力のある経営（マネジメント）を表現するためのゴールドスタンダード（模範的）なイディオムです。企業戦略分析において、保守的な曖昧さを捨て、能動的な市場是正へ向かう変化を描写するため、非常によく出題されます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_leave_in_the_lurch_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The contractor's sudden refusal to supply materials left the builders completely _______, unable to complete the house on schedule.",
    "options": ["leave in the lurch", "take the bull by the horns", "skirt around", "stem the tide"],
    "correct": "leave in the lurch",
    "meaning": "見捨てる、窮地に陥れる",
    "sentences": [
      {
        "en": "The contractor's sudden refusal to supply materials left the builders completely left in the lurch, unable to complete the house on schedule.",
        "ja": "資材の供給に対する請負業者の突然の拒絶は、建築業者たちを完全に窮地に陥れ（見捨てることになり）、期日通りに家を完成させることができなくなった。"
      }
    ],
    "hint": {
      "en": "The builders were 'abandoned in a difficult situation' without materials, making them helpless.",
      "ja": "建築業者たちが資材のない「困難な状況に取り残され」、無力な状態にされたことを示します（※ 文脈上、過去分詞形 `left in the lurch` に変化しています）。"
    },
    "explanation": "【正解】leave in the lurch\n\n【日本語解説】\n「資材供給元の突然の拒絶（refusal to supply materials）のせいで、期日を守れなくなった建築業者たちが完全に『窮地に置き去りにされた（left in the lurch）』」という完璧な契約・実務上の不利益の文脈です。\n\n【英語解説】\n'Leave in the lurch' (used here as passive/adjectival 'left in the lurch') is the correct idiom for describing being abandoned in a critical moment of need.",
    "advice": {
      "mika": {
        "en": "Hi! Notice the passive structure: 'left the builders completely left in the lurch'. In real conversation, when someone flakes on you at the worst possible moment and leaves you stranded, you are 'left in the lurch'!",
        "ja": "こんにちは！受動的な構造に注目してください。「left the builders completely left in the lurch（建築業者たちを完全に窮地に取り残した）」。実際の会話において、誰かが最悪のタイミングで約束を破り、あなたを立ち往生させた場合、あなたは「窮地に取り残される（left in the lurch）」と言います！"
      },
      "haruka": {
        "en": "Hello everyone. In commercial disputes or contractual litigation texts, 'leaving a party in the lurch' constitutes a major damage argument. Recognizing the past participle 'left in the lurch' helps you immediately evaluate the severity of the operational disruption.",
        "ja": "皆さんこんにちは。商業紛争や契約訴訟の文章において、「当事者を窮地に置き去りにすること（leaving a party in the lurch）」は、重大な損害の論拠となります。過去分詞形 'left in the lurch' を理解しておくことで、業務上の混乱の深刻度を即座に評価できます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_skirt_around_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The spokesperson attempted to _______ the reporter's direct questions about the company's data breach.",
    "options": ["skirt around", "take the bull by the horns", "leave in the lurch", "stem the tide"],
    "correct": "skirt around",
    "meaning": "回避する、避けて通る",
    "sentences": [
      {
        "en": "The spokesperson attempted to skirt around the reporter's direct questions about the company's data breach.",
        "ja": "広報担当者は、会社のデータ漏洩に関する記者の直接的な質問を避けて通ろう（回避しよう）と試みた。"
      }
    ],
    "hint": {
      "en": "The spokesperson is 'avoiding direct answers' to a sensitive and embarrassing topic (data breach).",
      "ja": "広報担当者が、デリケートで厄介なトピック（データ漏洩）に対する「直接的な回答を避けている」ことを意味します。"
    },
    "explanation": "【正解】skirt around\n\n【日本語解説】\n「情報漏洩（data breach）についての記者の直接的な質問（direct questions）に対し、広報担当者（spokesperson）が回答を『回避する・言葉を濁す（skirt around）』」という、危機管理広報における完璧な整合性を持つ文脈です。\n\n【英語解説】\n'Skirt around' is the ideal phrasal verb to express avoiding a direct confrontation or response to a difficult topic.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'spokesperson attempted to...'. PR spokespeople are famous for 'skirting around' embarrassing details. They walk around the hot potato instead of touching it directly! It represents classic evasion.",
        "ja": "こんにちは！手がかりは「広報担当者が〜しようと試みた（spokesperson attempted to...）」です。PR担当者は、厄介な詳細を「避けて通る（skirt around）」ことで有名です。核心（熱いジャガイモ）に直接触れる代わりに、その周囲を回っているのです！典型的な責任回避を表します。"
      },
      "haruka": {
        "en": "Hello. 'Skirt around sensitive details' or 'skirt around regulations' are standard formulations. It represents an insincere or evasive posture under scrutiny. Mastering this phrase helps you trace waffling arguments in comprehension passages.",
        "ja": "皆さんこんにちは。「機密事項を避けて通る（skirt around sensitive details）」や「規制をくぐり抜ける（skirt around regulations）」は標準的な表現です。精査（追及）下における不誠実または回避的な姿勢を意味します。この表現をマスターすることで、読解文における曖昧な論理を正確に追跡できます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_stem_the_tide_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The security team implemented strict protocols to _______ the rising _______ of cyber attacks.",
    "options": ["stem the tide", "take the bull by the horns", "leave in the lurch", "skirt around"],
    "correct": "stem the tide",
    "meaning": "食い止める、阻止する",
    "sentences": [
      {
        "en": "The security team implemented strict protocols to stem the tide of rising cyber attacks.",
        "ja": "セキュリティチームは、増加するサイバー攻撃の勢い（流れ）を食い止める（阻止する）ために、厳格なプロトコルを実施した。"
      }
    ],
    "hint": {
      "en": "The team is taking action to 'stop or contain' the powerful trend of 'rising cyber attacks'.",
      "ja": "チームが、「増加するサイバー攻撃」という強力なトレンドの流れを「阻止する、または抑制する」ために行動を起こしていることを表します。"
    },
    "explanation": "【正解】stem the tide\n\n【日本語解説】\n「多発するサイバー攻撃の急激な増加傾向（rising cyber attacks）に対し、セキュリティチームがプロトコルを敷いてその流れを『食い止める・阻止する（stem the tide）』」という、ITおよびセキュリティにおける完璧に自然な文脈です。\n\n【英語解説】\n'Stem the tide' is the correct idiom to express halting or containing a powerful, negative trend (rising attacks).",
    "advice": {
      "mika": {
        "en": "Hi! Notice the split structure: 'to stem the rising tide of...'. The adjective 'rising' is inserted, completing the phrase 'stem the tide' and emphasizing that the threat was growing like a huge wave!",
        "ja": "こんにちは！分離構造に注目してください。「to stem the rising tide of...」。形容詞 'rising（高まる）' が挿入され、脅威が巨大な波のように増大していたことを強調するイディオム「stem the tide」を完成させています！"
      },
      "haruka": {
        "en": "Hello everyone. In digital defense analysis or crisis management literature, 'stemming the tide of digital threats' represents a successful strategic intervention. Recognizing this phrase helps you evaluate the success of policy interventions in the text.",
        "ja": "皆さんこんにちは。デジタル防衛分析や危機管理の論文において、「デジタル脅威の流れを食い止めること（stemming the tide of digital threats）」は、成功した戦略的介入を意味します。この表現を理解しておくことで、テキストにおける政策介入の成功度を正確に評価できます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_rife_with_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The old system was so _______ bugs and vulnerabilities that the developers decided to scrap it entirely.",
    "options": ["rife with", "conduce to", "fritter away", "run the gauntlet"],
    "correct": "rife with",
    "meaning": "〜に満ちている、〜で溢れている",
    "sentences": [
      {
        "en": "The old system was so rife with bugs and vulnerabilities that the developers decided to scrap it entirely.",
        "ja": "旧システムはバグや脆弱性にあまりにも満ちていた（で溢れていた）ため、開発者たちはそれを完全に廃棄することに決定した。"
      }
    ],
    "hint": {
      "en": "The system was 'completely filled' with negative things ('bugs and vulnerabilities'), leading to its deletion.",
      "ja": "システムがネガティブなもの（「バグや脆弱性」）で「完全に満たされていた」ため、廃棄される原因になったことを示します。"
    },
    "explanation": "【正解】rife with\n\n【日本語解説】\n「バグや深刻な脆弱性（bugs and vulnerabilities）に『満ち溢れている（rife with）』ために、完全に廃棄（scrap）が決定されたシステム」という、IT開発上完璧に自然な文脈です。\n\n【英語解説】\n'Rife with' is the correct idiom to describe a state of being full of undesirable things like bugs and security flaws.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the cause and effect: 'so _______ bugs and vulnerabilities' that they had to 'scrap it'. This means the system was absolutely crawling with bad code—perfect for 'rife with'!",
        "ja": "こんにちは！因果関係に注目してください。「バグや脆弱性にあまりにも〜であった」ため「廃棄せざるを得なかった」。これは、システムが悪いコードで完全に溢れかえっていたことを意味し、まさに 'rife with' に完璧な文脈です！"
      },
      "haruka": {
        "en": "Hello. 'Rife with vulnerabilities' is a standard high-level collocation in software engineering and cybersecurity writing. It denotes a systemic failure of quality control. Understanding this phrase is highly critical for modern technology reading comprehension.",
        "ja": "皆さんこんにちは。「脆弱性に満ちている（rife with vulnerabilities）」は、ソフトウェア工学やサイバーセキュリティの論説における標準的な高度のコロケーションです。品質管理の組織的な失敗を意味します。この表現を理解しておくことは、現代技術に関する長文読解において極めて重要です。"
      }
    }
  }
];

console.log("=== Injecting Vocab (Part 2) into vocab_units.js ===");

// 1. eiken_1_vocab_questions 配列の末尾に newVocabQuestions を挿入する
const vocabAnchor = 'export const eiken_1_fill_in_blank_questions = [';
const vocabIndex = content.indexOf(vocabAnchor);

if (vocabIndex === -1) {
  console.error("Error: Could not find eiken_1_fill_in_blank_questions anchor in the file.");
  process.exit(1);
}

const lastBracketIndex = content.lastIndexOf('];', vocabIndex);
if (lastBracketIndex === -1) {
  console.error("Error: Could not find the closing bracket for eiken_1_vocab_questions.");
  process.exit(1);
}

const vocabString = ",\n" + newVocabQuestions.map(q => JSON.stringify(q, null, 4)).join(",\n");
content = content.slice(0, lastBracketIndex) + vocabString + "\n" + content.slice(lastBracketIndex);

// 2. eiken_1_fill_in_blank_questions 配列の末尾に newFillInQuestions を挿入する
const fillInAnchor = 'export const eiken_1_all_questions = [';
const fillInIndex = content.indexOf(fillInAnchor);

if (fillInIndex === -1) {
  console.error("Error: Could not find eiken_1_all_questions anchor in the file.");
  process.exit(1);
}

const lastBracketIndexFillIn = content.lastIndexOf('];', fillInIndex);
if (lastBracketIndexFillIn === -1) {
  console.error("Error: Could not find the closing bracket for eiken_1_fill_in_blank_questions.");
  process.exit(1);
}

const fillInString = ",\n" + newFillInQuestions.map(q => JSON.stringify(q, null, 4)).join(",\n");
content = content.slice(0, lastBracketIndexFillIn) + fillInString + "\n" + content.slice(lastBracketIndexFillIn);

console.log("=== Writing updated content back to vocab_units.js ===");
fs.writeFileSync(filePath, content, 'utf8');
console.log("✅ Successfully injected Part 2 (50 questions with explanations) into vocab_units.js!");
