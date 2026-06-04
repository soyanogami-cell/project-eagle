import fs from 'fs';

const filePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_1/vocab_units.js';

let content = fs.readFileSync(filePath, 'utf8');

// 第21サイクル Part 1: 難関英検1級単語25選 (Vocab 25問 + Fill-in 25問)
const newVocabQuestions = [
  {
    "id": "eiken_1_vocab_abscond_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "abscond",
    "options": [
      "密かに逃亡する、姿をくらます",
      "〜を暴露する、公表する",
      "〜を熱心に擁護する、支持する",
      "〜を蓄積する、積み上げる"
    ],
    "correct": "密かに逃亡する、姿をくらます",
    "meaning": "密かに逃亡する、姿をくらます",
    "sentences": [
      {
        "en": "The suspect managed to abscond with the stolen funds before the police could track him down.",
        "ja": "容疑者は、警察が彼を追跡する前に、盗んだ資金を持って密かに逃亡することに成功した。"
      }
    ],
    "hint": {
      "en": "To run away secretly, especially to avoid arrest or prosecution.",
      "ja": "逮捕や追及から逃れるために、お金などを持って「密かに逃亡する、姿をくらます」という意味の動詞です。"
    },
    "explanation": "【品詞】verb (動詞)\n【意味】密かに逃亡する、姿をくらます\n【例文】The suspect managed to abscond with the stolen funds before the police could track him down.\n【訳】容疑者は、警察が彼を追跡する前に、盗んだ資金を持って密かに逃亡することに成功した。\n\n💡【プロのアドバイス】\n'abscond' は特にお金や貴重品をこっそり持ち去って「逃亡する」という犯罪的なニュアンスでよく使われます。'flee' や 'run away' の非常にフォーマルな表現です。",
    "advice": {
      "mika": {
        "en": "Hi! 'Abscond' usually appears when someone runs away with a lot of money! Think of a bank robber absconding with the cash!",
        "ja": "こんにちは！'abscond' は、特にお金などを持ち逃げして「密かに逃亡する」ときに使われる高級単語よ！映画の犯罪シーンをイメージしてみてね！"
      },
      "haruka": {
        "en": "Hello. In legal contexts, 'absconding' is treated as a major flight risk, often leading to the denial of bail by a magistrate.",
        "ja": "皆さんこんにちは。法的な文脈において「逃亡（absconding）」は重大な逃亡リスクとみなされ、治安判事による保釈却下の直接的な原因となります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_acquiesce_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "acquiesce",
    "options": [
      "黙認する、不本意ながら従う",
      "〜を拒絶する、はねつける",
      "〜を論破する、誤りを証明する",
      "〜を非難する、告発する"
    ],
    "correct": "黙認する",
    "meaning": "黙認する、不本意ながら従う",
    "sentences": [
      {
        "en": "Despite her personal reservations, she chose to acquiesce to the committee's decision.",
        "ja": "彼女は個人的な懸念を抱いていたにもかかわらず、委員会の決定に黙認する（従う）ことを選んだ。"
      }
    ],
    "hint": {
      "en": "To accept something reluctantly but without protest.",
      "ja": "不満はあるものの、積極的に抗議せず「黙って従う、黙認する」という意味の動詞です。"
    },
    "explanation": "【品詞】verb (動詞)\n【意味】黙認する、不本意ながら従う\n【例文】Despite her personal reservations, she chose to acquiesce to the committee's decision.\n【訳】彼女は個人的な懸念を抱いていたにもかかわらず、委員会の決定に黙認する（従う）ことを選んだ。\n\n💡【プロのアドバイス】\n'acquiesce to/in' のように前置詞 to や in を伴って使われます。抗議をせず「消極的に同意する」というニュアンスがポイントです。",
    "advice": {
      "mika": {
        "en": "Hi! When you agree to something even though you aren't 100% happy with it, you are acquiescing! It's all about silent agreement!",
        "ja": "こんにちは！心から賛成しているわけじゃないけど、文句を言わずに「黙って従う」状態が 'acquiesce' よ！大人の対応って感じね！"
      },
      "haruka": {
        "en": "Hello everyone. 'Acquiescence' implies a quiet submission. In international law, continuous acquiescence can lead to the establishment of binding customary rules.",
        "ja": "皆さんこんにちは。「黙認（acquiescence）」は静かな屈服を意味します。国際法においては、長期間の黙認が義務的な慣習法の成立につながることもあります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_bilk_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "bilk",
    "options": [
      "〜からだまし取る、踏み倒す",
      "〜を補償する、償う",
      "〜を称賛する、褒めちぎる",
      "〜を統合する、合体させる"
    ],
    "correct": "〜からだまし取る、踏み倒す",
    "meaning": "〜からだまし取る、踏み倒す",
    "sentences": [
      {
        "en": "The corrupt businessman attempted to bilk the elderly investors out of their life savings.",
        "ja": "その汚職まみれのビジネスマンは、高齢の投資家たちから老後の蓄えをだまし取ろうとした。"
      }
    ],
    "hint": {
      "en": "To cheat or defraud someone, especially out of money.",
      "ja": "人からお金などを「だまし取る、踏み倒す」という意味の動詞です。"
    },
    "explanation": "【品詞】verb (動詞)\n【意味】〜からだまし取る、踏み倒す\n【例文】The corrupt businessman attempted to bilk the elderly investors out of their life savings.\n【訳】その汚職まみれのビジネスマンは、高齢の投資家たちから老後の蓄えをだまし取ろうとした。\n\n💡【プロのアドバイス】\n'cheat' や 'defraud' の上品で知的な表現です。'bilk someone out of money' の形で非常によく使われます。",
    "advice": {
      "mika": {
        "en": "Hi! 'Bilk' is a short but powerful word! If someone tricks you to take your money, they are trying to bilk you!",
        "ja": "こんにちは！'bilk' は「だまし取る」を意味する短いけど格好いい単語！悪質な投資詐欺などの文脈でよく登場するわよ！"
      },
      "haruka": {
        "en": "Hello. In forensic accounting, detecting patterns of billing fraud designed to bilk clients is a major area of concern.",
        "ja": "皆さんこんにちは。不正会計監査において、顧客から資金をだまし取る（bilk）ように設計された請求詐欺のパターンを検出することは極めて重要な領域です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_cacophony_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "cacophony",
    "options": [
      "不協和音、耳ざわりな雑音",
      "心地よいメロディー、美声",
      "静寂、無音状態",
      "短い要約、レジュメ"
    ],
    "correct": "不協和音、耳ざわりな雑音",
    "meaning": "不協和音、耳ざわりな雑音",
    "sentences": [
      {
        "en": "The chaotic streets of New York were filled with a cacophony of car horns and sirens.",
        "ja": "ニューヨークの無秩序な通りは、車のクラクションやサイレンの不協和音（雑音）で満ちていた。"
      }
    ],
    "hint": {
      "en": "A harsh, discordant mixture of sounds.",
      "ja": "非常にうるさく不快な「耳ざわりな雑音、不協和音」を意味する名詞です。"
    },
    "explanation": "【品詞】noun (名詞)\n【意味】不協和音、耳ざわりな雑音\n【例文】The chaotic streets of New York were filled with a cacophony of car horns and sirens.\n【訳】ニューヨークの無秩序な通りは、車のクラクションやサイレンの不協和音（雑音）で満ちていた。\n\n💡【プロのアドバイス】\nギリシャ語の 'kakos'（悪い）と 'phone'（音）に由来する言葉です。対義語は心地よい響きを意味する 'euphony'（優美な音調）です。",
    "advice": {
      "mika": {
        "en": "Hi! Imagine a crowded market or heavy traffic with lots of noise—that loud, confusing sound is a 'cacophony'!",
        "ja": "こんにちは！たくさんの音が混ざり合って、耳を塞ぎたくなるようなうるさい「不協和音」が 'cacophony' よ！"
      },
      "haruka": {
        "en": "Hello everyone. Orators and writers use the word 'cacophony' metaphorically to describe highly discordant opinions or chaotic debates in the public sphere.",
        "ja": "皆さんこんにちは。演説家や文筆家は、公的な場における極めて不一致な意見や混沌とした議論を比喩的に「不協和音（cacophony）」と表現します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_deleterious_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "deleterious",
    "options": [
      "有害な、損害を与える",
      "有益な、助けになる",
      "取るに足らない、ささいな",
      "迅速な、素早い"
    ],
    "correct": "有害な、損害を与える",
    "meaning": "有害な、損害を与える",
    "sentences": [
      {
        "en": "Studies show that chronic sleep deprivation has a deleterious effect on cognitive function.",
        "ja": "慢性的な睡眠不足は、認知機能に有害な影響を及ぼすことが研究で示されている。"
      }
    ],
    "hint": {
      "en": "Causing harm or damage.",
      "ja": "健康や環境、状況に対して「有害な、悪影響を及ぼす」という意味の形容詞です。"
    },
    "explanation": "【品詞】adjective (形容詞)\n【意味】有害な、損害を与える\n【例文】Studies show that chronic sleep deprivation has a deleterious effect on cognitive function.\n【訳】慢性的な睡眠不足は、認知機能に有害な影響を及ぼすことが研究で示されている。\n\n💡【プロのアドバイス】\n'harmful' や 'damaging' のアカデミックな表現です。'deleterious effect'（有害な影響）というコロケーションが極めて頻出します。",
    "advice": {
      "mika": {
        "en": "Hi! 'Delete' means erase, right? So 'deleterious' is something so bad it might destroy or harm your health or plans!",
        "ja": "こんにちは！データを「消去（delete）」するイメージと結びつけて、健康や人生に「大損害を与える、有害な」と覚えると忘れにくいわよ！"
      },
      "haruka": {
        "en": "Hello. In environmental toxicology, analyzing the deleterious impacts of microplastics on marine ecosystems is a high-priority challenge.",
        "ja": "皆さんこんにちは。環境毒性学において、マイクロプラスチックが海洋生態系に与える「有害な影響（deleterious impacts）」を分析することは、極めて優先度の高い課題です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_ebullient_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "ebullient",
    "options": [
      "大はしゃぎの、熱狂的な、活気あふれる",
      "沈鬱な、意気消沈した",
      "懐疑的な、疑い深い",
      "無関心な、冷淡な"
    ],
    "correct": "大はしゃぎの、熱狂的な、活気あふれる",
    "meaning": "大はしゃぎの、熱狂的な、活気あふれる",
    "sentences": [
      {
        "en": "The ebullient crowd cheered enthusiastically as the championship team parade began.",
        "ja": "優勝チームのパレードが始まると、活気あふれる（大はしゃぎの）観衆は熱狂的に歓声をあげた。"
      }
    ],
    "hint": {
      "en": "Cheerful and full of energy.",
      "ja": "エネルギーに満ちあふれ、「大はしゃぎの、熱狂的な、活気ある」様子を表す形容詞です。"
    },
    "explanation": "【品詞】adjective (形容詞)\n【意味】大はしゃぎの、熱狂的な、活気あふれる\n【例文】The ebullient crowd cheered enthusiastically as the championship team parade began.\n【訳】優勝チームのパレードが始まると、活気あふれる（大はしゃぎの）観衆は熱狂的に歓声をあげた。\n\n💡【プロのアドバイス】\nラテン語の「沸き立つ」という語源からきており、感情がブツブツと沸騰するように溢れ出ているハッピーな状態を指します。'enthusiastic' や 'exuberant' の知的同義語です。",
    "advice": {
      "mika": {
        "en": "Hi! Think of bubbling water! An 'ebullient' person is bubbling over with joy and energy!",
        "ja": "こんにちは！感情がお湯のようにグラグラと「沸き立つ」ような、元気いっぱいで熱狂的なハッピー状態を指すのよ！"
      },
      "haruka": {
        "en": "Hello everyone. While an ebullient personality can boost workplace morale, strategic decision-making requires a more balanced, analytical temperament to assess risks objectively.",
        "ja": "皆さんこんにちは。活気に満ちた（ebullient）性格は職場の士気を高めますが、戦略的意思決定においては、リスクを客観的に評価するため、より均整のとれた分析的気質が必要とされます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_fastidious_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "fastidious",
    "options": [
      "細心の注意を払う、こだわりが強い、気難しい",
      "不注意な、ずぼらな",
      "心が広い、寛大な",
      "臆病な、気が弱い"
    ],
    "correct": "細心の注意を払う",
    "meaning": "細心の注意を払う、こだわりが強い、気難しい",
    "sentences": [
      {
        "en": "He is incredibly fastidious about the cleanliness of his kitchen, washing every dish twice.",
        "ja": "彼はキッチンの清潔さに信じられないほど細心の注意を払い（こだわりが強く）、すべての皿を2回洗う。"
      }
    ],
    "hint": {
      "en": "Very attentive to and concerned about accuracy and detail.",
      "ja": "細部や清潔さ、正確さに「極めてうるさい、細心の注意を払う、こだわりが強い」という意味の形容詞です。"
    },
    "explanation": "【品詞】adjective (形容詞)\n【意味】細心の注意を払う、こだわりが強い、気難しい\n【例文】He is incredibly fastidious about the cleanliness of his kitchen, washing every dish twice.\n【訳】彼はキッチンの清潔さに信じられないほど細心の注意を払い（こだわりが強く）、すべての皿を2回洗う。\n\n💡【プロのアドバイス】\n'particular' や 'meticulous' と似ていますが、'fastidious' は「少し気難しく、細部にこだわりすぎる」というニュアンスが含まれます。特に清潔さやマナー、デザインのディテールに関して頻繁に使われます。",
    "advice": {
      "mika": {
        "en": "Hi! If you have a friend who hates even a tiny spec of dust and wants everything perfect, they are fastidious!",
        "ja": "こんにちは！机の上のホコリ一つ許さないような、完璧主義で「細部に超こだわる」クリーンな人をイメージしてね！"
      },
      "haruka": {
        "en": "Hello. In software development, a fastidious attention to edge cases during the testing phase drastically reduces post-release bugs.",
        "ja": "皆さんこんにちは。ソフトウェア開発において、テストフェーズ中に例外処理（エッジケース）に「細心の注意（fastidious attention）」を払うことは、リリース後のバグを激減させます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_garrulous_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "garrulous",
    "options": [
      "おしゃべりな、饒舌な、言葉数の多い",
      "寡黙な、無口な",
      "聡明な、賢い",
      "陰気な、うっとうしい"
    ],
    "correct": "おしゃべりな",
    "meaning": "おしゃべりな、饒舌な、言葉数の多い",
    "sentences": [
      {
        "en": "The garrulous passenger next to me talked continuously throughout the entire six-hour flight.",
        "ja": "隣の席のおしゃべりな乗客は、6時間の飛行時間中ずっとしゃべり続けた。"
      }
    ],
    "hint": {
      "en": "Excessively talkative, especially on trivial matters.",
      "ja": "特に取るに足らないことについて「べらべらとおしゃべりな、饒舌な」という意味の形容詞です。"
    },
    "explanation": "【品詞】adjective (形容詞)\n【意味】おしゃべりな、饒舌な、言葉数の多い\n【例文】The garrulous passenger next to me talked continuously throughout the entire six-hour flight.\n【訳】隣の席のおしゃべりな乗客は、6時間の飛行時間中ずっとしゃべり続けた。\n\n💡【プロのアドバイス】\n'talkative' や 'loquacious' の知的表現ですが、'garrulous' は「中身の薄いことを長々と饒舌に喋り続ける」という、ややネガティブなニュアンスを帯びることが多いです。",
    "advice": {
      "mika": {
        "en": "Hi! Do you know someone who just won't stop talking about their day? That talkative vibe is exactly 'garrulous'!",
        "ja": "こんにちは！話が止まらなくて、ずーーっと喋り続けているような「おしゃべりさん」を表す形容詞よ！"
      },
      "haruka": {
        "en": "Hello everyone. While a garrulous nature can be charming in informal social gatherings, it can hinder efficient communication in highly structured professional environments.",
        "ja": "皆さんこんにちは。非公式な親睦会などにおいて「おしゃべりな（garrulous）」性質は魅力的ですが、厳格に構築されたビジネス環境においては、効率的な意思疎通を妨げる要因にもなり得ます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_harangue_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "harangue",
    "options": [
      "熱弁、大演説、非難の長いスピーチ",
      "ささやき声、小声",
      "公式の契約書",
      "穏やかな同意"
    ],
    "correct": "熱弁、大演説、非難の長いスピーチ",
    "meaning": "熱弁、大演説、非難の長いスピーチ",
    "sentences": [
      {
        "en": "The manager delivered a long, angry harangue to the team about their poor performance.",
        "ja": "マネージャーはチームに対し、その劣悪なパフォーマンスについて長々と怒りの熱弁（説教）をふるった。"
      }
    ],
    "hint": {
      "en": "A lengthy and aggressive speech.",
      "ja": "他者を強く非難したり、熱く主張したりする「熱弁、大演説、執拗な説教」を意味する名詞（または動詞）です。"
    },
    "explanation": "【品詞】noun (名詞) / verb (動詞)\n【意味】熱弁、大演説、非難の長いスピーチ\n【例文】The manager delivered a long, angry harangue to the team about their poor performance.\n【訳】マネージャーはチームに対し、その劣悪なパフォーマンスについて長々と怒りの熱弁（説教）をふるった。\n\n💡【プロのアドバイス】\n単なるスピーチではなく、「熱狂的、かつ攻撃的な態度で相手を説得・非難する長い演説」という強いニュアンスがあります。ビジネスでのお説教や、街頭での熱い政治演説などに使われます。",
    "advice": {
      "mika": {
        "en": "Hi! When your boss or parent gives you a super long, loud lecture because you made a mistake—that's a 'harangue'!",
        "ja": "こんにちは！怒って長々と一方的に説教してくるような、攻撃的なスピーチをイメージしてね！"
      },
      "haruka": {
        "en": "Hello. In political history, demagogues often rely on emotional harangues to polarize the public rather than presenting objective, data-driven policies.",
        "ja": "皆さんこんにちは。政治史において、扇動家（デマゴーグ）たちは客観的なデータに基づく政策を示すのではなく、感情的な「大演説（harangues）」を駆使して民衆を二極化させる傾向があります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_iconoclast_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "iconoclast",
    "options": [
      "伝統破壊者、反伝統主義者、異端児",
      "保守的な歴史家",
      "盲目的な信者",
      "熱心な芸術愛好家"
    ],
    "correct": "伝統破壊者",
    "meaning": "伝統破壊者、反伝統主義者、異端児",
    "sentences": [
      {
        "en": "As a true iconoclast, the artist rejected traditional academic rules and created a whole new genre.",
        "ja": "真の反伝統主義者（異端児）として、その芸術家は従来の学術的な規則を拒絶し、まったく新しいジャンルを創り出した。"
      }
    ],
    "hint": {
      "en": "A person who attacks cherished beliefs or institutions.",
      "ja": "既存の確立された伝統や信仰、社会的ルールを批判し、打ち破ろうとする「伝統破壊者、異端児」を意味する名詞です。"
    },
    "explanation": "【品詞】noun (名詞)\n【意味】伝統破壊者、反伝統主義者、異端児\n【例文】As a true iconoclast, the artist rejected traditional academic rules and created a whole new genre.\n【訳】真の反伝統主義者（異端児）として、その芸術家は従来の学術的な規則を拒絶し、まったく新しいジャンルを創り出した。\n\n💡【プロのアドバイス】\n歴史的には「聖像破壊者」を指しますが、現代では「業界の常識を打ち破る革新者、古い慣習を嫌う異端児」という非常にポジティブでクリエイティブな文脈で多用されます。スティーブ・ジョブズなどのイノベーターにぴったりの言葉です。",
    "advice": {
      "mika": {
        "en": "Hi! Think of a rebel genius! An 'iconoclast' breaks the rules of society to build something totally new and fresh!",
        "ja": "こんにちは！古いルールをガンガン壊して、新しいムーブメントを作る「革命的な異端児」のことよ！かっこいい響きよね！"
      },
      "haruka": {
        "en": "Hello everyone. Silicon Valley often celebrates the 'iconoclast' archetype. However, radical disruption must be balanced with ethical boundaries to prevent systemic market collapses.",
        "ja": "皆さんこんにちは。シリコンバレーは「異端の破壊者（iconoclast）」という典型像を好んで称賛します。しかし、市場のシステム的崩壊を防ぐためには、過激な既存破壊行為と倫理的境界線とのバランスをとる必要があります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_laconic_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "laconic",
    "options": [
      "簡潔な、言葉数の少ない、寡黙な",
      "冗長な、くどくどしい",
      "騒々しい、騒がしい",
      "感情的な、激しやすい"
    ],
    "correct": "簡潔な",
    "meaning": "簡潔な、言葉数の少ない、寡黙な",
    "sentences": [
      {
        "en": "His laconic reply of 'No' ended the conversation immediately.",
        "ja": "彼の「いや」という簡潔でそっけない返事は、会話を即座に終わらせた。"
      }
    ],
    "hint": {
      "en": "Using very few words.",
      "ja": "無駄な言葉を一切使わず、「簡潔な、言葉数が非常に少ない、寡黙な」様子を表す形容詞です。"
    },
    "explanation": "【品詞】adjective (形容詞)\n【意味】簡潔な、言葉数の少ない、寡黙な\n【例文】His laconic reply of 'No' ended the conversation immediately.\n【訳】彼の「いや」という簡潔でそっけない返事は、会話を即座に終わらせた。\n\n💡【プロのアドバイス】\n古代ギリシャのスパルタ地方（ラコニア）の人々が、無駄なおしゃべりを嫌い、極めて短い言葉で意思伝達をしたことに由来する言葉です。'concise' や 'terse' の格調高い同義語です。",
    "advice": {
      "mika": {
        "en": "Hi! When someone asks a big question, and the person just grunts 'Yeah' or 'Fine'—that super short response is 'laconic'!",
        "ja": "こんにちは！言葉数がものすごく少なくて、そっけないけどズバッと核心を突くような「寡黙で簡潔な」スタイルよ！"
      },
      "haruka": {
        "en": "Hello. In military leadership, 'laconic command' is valued during high-stress operations to eliminate communication noise and ensure absolute operational clarity.",
        "ja": "皆さんこんにちは。軍事指導において、通信のノイズを排除し作戦の絶対的明瞭性を担保するため、高ストレス状況下では「簡潔な命令（laconic command）」が重宝されます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_magnanimous_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "question": "magnanimous",
    "options": [
      "寛大な、度量の大きい、心が広い",
      "ケチな、器の小さい",
      "嫉妬深い、執念深い",
      "残酷な、容赦ない"
    ],
    "correct": "寛大な、度量の大きい、心が広い",
    "meaning": "寛大な、度量の大きい、心が広い",
    "sentences": [
      {
        "en": "The king was magnanimous in defeat, warmly congratulating the victorious general.",
        "ja": "その王は敗北において寛大であり（器が大きく）、勝利した将軍を温かく祝福した。"
      }
    ],
    "hint": {
      "en": "Very generous or forgiving, especially toward a rival or someone less powerful.",
      "ja": "ライバルや弱者に対して非常に心が広く、「寛大な、器の大きい」様子を表す形容詞です。"
    },
    "explanation": "【品詞】adjective (形容詞)\n【意味】寛大な、度量の大きい、心が広い\n【例文】The king was magnanimous in defeat, warmly congratulating the victorious general.\n【訳】その王は敗北において寛大であり（器が大きく）、勝利した将軍を温かく祝福した。\n\n💡【プロのアドバイス】\nラテン語の 'magnus'（大きい）と 'animus'（魂）が合体した言葉で、文字通り「魂が大きい＝器が大きい、寛大である」という意味になります。勝者が敗者を許すような気高い場面でよく使われます。",
    "advice": {
      "mika": {
        "en": "Hi! A super cool leader who doesn't hold grudges and forgives enemies is 'magnanimous'! What a giant, warm heart!",
        "ja": "こんにちは！敵を恨まずに温かく許してあげるような、器が大きくて最高に「寛大な」大人物を形容する言葉よ！"
      },
      "haruka": {
        "en": "Hello everyone. A 'magnanimous gesture' from a political victor is often a calculated strategy to foster reconciliation and avoid long-term insurgency.",
        "ja": "皆さんこんにちは。政治的勝者による「寛大な意思表示（magnanimous gesture）」は、融和を促進し長期的な反乱を避けるための、計算された戦略であることが多々あります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_nefarious_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "nefarious",
    "options": [
      "極悪な、邪悪な、非道な",
      "高潔な、立派な",
      "平凡な、どこにでもある",
      "滑稽な、おかしい"
    ],
    "correct": "極悪な、邪悪な、非道な",
    "meaning": "極悪な、邪悪な、非道な",
    "sentences": [
      {
        "en": "The hacker's nefarious scheme to collapse the national grid was successfully blocked by security analysts.",
        "ja": "国家の電力網を崩壊させようとするハッカーの極悪な（邪悪な）計画は、セキュリティ分析官たちによって無事に阻止された。"
      }
    ],
    "hint": {
      "en": "Wicked, impious, or criminal.",
      "ja": "犯罪的で倫理的に極めて歪んでいる「極悪な、邪悪な、非道な」状態を表す形容詞です。"
    },
    "explanation": "【品詞】adjective (形容詞)\n【意味】極悪な、邪悪な、非道な\n【例文】The hacker's nefarious scheme to collapse the national grid was successfully blocked by security analysts.\n【訳】国家の電力網を崩壊させようとするハッカーの極悪な（邪悪な）計画は、セキュリティ分析官たちによって無事に阻止された。\n\n💡【プロのアドバイス】\n'wicked' や 'evil' の非常に格調高い表現です。'nefarious activities'（邪悪な活動）や 'nefarious scheme'（極悪な陰謀）といった硬い文脈のコロケーションでよく用いられます。",
    "advice": {
      "mika": {
        "en": "Hi! Think of a movie villain's evil master plan! That super bad, criminal plot is a 'nefarious scheme'!",
        "ja": "こんにちは！映画の悪役が企むような、とんでもなく邪悪で冷酷な「極悪非道の」計画を指す言葉よ！"
      },
      "haruka": {
        "en": "Hello. In contemporary geopolitics, state-sponsored cyberattacks are classified as nefarious activities that destabilize global economic systems.",
        "ja": "皆さんこんにちは。現代の地政学において、国家が支援するサイバー攻撃は、世界の経済システムを不安定化させる「極悪な活動（nefarious activities）」として分類されます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_obfuscate_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "obfuscate",
    "options": [
      "〜を曖昧にする、混乱させる、分かりにくくする",
      "〜を明確にする、分かりやすく説明する",
      "〜を承認する、法的に認める",
      "〜を完全に消去する"
    ],
    "correct": "〜を曖昧にする",
    "meaning": "〜を曖昧にする、混乱させる、分かりにくくする",
    "sentences": [
      {
        "en": "The politician tried to obfuscate the issue by using complex, technical jargon.",
        "ja": "その政治家は、複雑な専門用語を使うことによって、問題を曖昧にする（分かりにくくする）ことを試みた。"
      }
    ],
    "hint": {
      "en": "To render obscure, unclear, or unintelligible.",
      "ja": "真実を隠したりぐらかしたりするために、意図的に「〜を曖昧にする、分かりにくくする」という意味の動詞です。"
    },
    "explanation": "【品詞】verb (動詞)\n【意味】〜を曖昧にする、混乱させる、分かりにくくする\n【例文】The politician tried to obfuscate the issue by using complex, technical jargon.\n【訳】その政治家は、複雑な専門用語を使うことによって、問題を曖昧にする（分かりにくくする）ことを試みた。\n\n💡【プロのアドバイス】\n'clarify'（明確にする）の完全な対義語です。特に政治家や企業が、自分たちの都合の悪い真実をカモフラージュするために「わざと難解な言葉を使って話をはぐらかす」という文脈で非常によく用いられます。",
    "advice": {
      "mika": {
        "en": "Hi! When someone wants to hide the truth, they don't say a direct lie—they just use super confusing words to obfuscate the facts!",
        "ja": "こんにちは！本当のことを隠すために、わざと小難しい言葉を使って話を煙に巻く「曖昧にする」行為が 'obfuscate' よ！ニュースで本当によく聞く言葉よ！"
      },
      "haruka": {
        "en": "Hello everyone. In corporate communications, companies under crisis sometimes attempt to obfuscate liability by releasing dense, jargon-heavy press releases.",
        "ja": "皆さんこんにちは。企業広報において、危機に瀕した会社が、難解な専門用語の多いプレスリリースを出すことで、法的責任を「曖昧にしよう（obfuscate）」と試みることがあります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_palliating_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "palliating",
    "options": [
      "〜を一時的に和らげる、軽減する、緩和する",
      "〜を深刻化させる、悪化させる",
      "〜を激しく批判する、責め立てる",
      "〜を調査する、精査する"
    ],
    "correct": "〜を一時的に和らげる",
    "meaning": "〜を一時的に和らげる、軽減する、緩和する",
    "sentences": [
      {
        "en": "The therapy was successful in palliating the patient's severe chronic pain, though it could not cure the disease.",
        "ja": "その治療法は、病気そのものを完治させることはできなかったものの、患者のひどい慢性的な痛みを和らげる（緩和する）ことには成功した。"
      }
    ],
    "hint": {
      "en": "Making a disease or its symptoms less severe or unpleasant without removing the cause.",
      "ja": "根本治療ではないものの、苦痛や症状を「一時的に和らげる、緩和する」という意味の動詞（現在分詞形）です。"
    },
    "explanation": "【品詞】verb (動詞・現在分詞形)\n【意味】〜を一時的に和らげる、軽減する、緩和する\n【例文】The therapy was successful in palliating the patient's severe chronic pain, though it could not cure the disease.\n【訳】その治療法は、病気そのものを完治させることはできなかったものの、患者のひどい慢性的な痛みを和らげる（緩和する）ことには成功した。\n\n💡【プロのアドバイス】\n医療業界の 'palliative care'（緩和ケア）の語源となる動詞 'palliate' です。問題の根本解決ではなく、痛みや摩擦などの「表面的な症状を一時的に和らげる」という比喩的なビジネス・社会文脈でも使われます。",
    "advice": {
      "mika": {
        "en": "Hi! You might know 'palliative care' in hospitals. So 'palliating' means making the pain go away and feel much better!",
        "ja": "こんにちは！病院での「緩和ケア（palliative care）」でお馴染みの言葉ね。痛みを根本から消すのは無理でも、痛くなく「和らげてあげる」優しいアクションよ！"
      },
      "haruka": {
        "en": "Hello. While palliating immediate economic distress through cash handouts is necessary, governments must implement structural reforms for long-term growth.",
        "ja": "皆さんこんにちは。現金給付によって目先の経済的困窮を「一時的に緩和する（palliating）」ことは必要ですが、政府は長期的な成長のために構造改革を実行しなければなりません。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_querulous_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "querulous",
    "options": [
      "不満だらけの、愚痴っぽい、不平を言う",
      "大満足した、上機嫌な",
      "静かな、穏やかな",
      "素直な、従順な"
    ],
    "correct": "不満だらけの",
    "meaning": "不満だらけの、愚痴っぽい、不平を言う",
    "sentences": [
      {
        "en": "The querulous customer complained continuously about the slightly cold soup.",
        "ja": "その不満だらけの（愚痴っぽい）顧客は、スープが少し冷めていることについて延々と文句を言い続けた。"
      }
    ],
    "hint": {
      "en": "Complaining in a petulant or whining manner.",
      "ja": "ささいなことにいつも不満を持ち、「愚痴っぽい、不平ばかり言っている」様子を表す形容詞です。"
    },
    "explanation": "【品詞】adjective (形容詞)\n【意味】不満だらけの、愚痴っぽい、不平を言う\n【例文】The querulous customer complained continuously about the slightly cold soup.\n【訳】その不満だらけの（愚痴っぽい）顧客は、スープが少し冷めていることについて延々と文句を言い続けた。\n\n💡【プロのアドバイス】\n'query'（質問・疑問）や 'quarrel'（ケンカ）と語源的なつながりがあり、「常に何かにイライラして不満の声を漏らしている」という気難しいクレーマーのようなキャラクターを描写するのに最適な単語です。",
    "advice": {
      "mika": {
        "en": "Hi! When someone always says 'It's too hot, it's too cold, I hate this' in a whining voice—they are being querulous!",
        "ja": "こんにちは！『あれがダメ、これが嫌だ』と、赤ちゃんみたいにずーっと不満をグチグチ言っている、気難しい「愚痴っぽさ」を表すの！付き合うとちょっと疲れちゃうわね！"
      },
      "haruka": {
        "en": "Hello everyone. A querulous tone in employee feedback often indicates a lack of trust in management. Leaders should address the systemic communication breakdown rather than dismissing the complaints.",
        "ja": "皆さんこんにちは。従業員のフィードバックにおける「不満げな（querulous）」トーンは、しばしば経営陣への信頼不足を示しています。リーダーは個々の苦情を切り捨てるのではなく、構造的なコミュニケーション不全に対処すべきです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_recalcitrant_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "recalcitrant",
    "options": [
      "反抗的な、頑強な、言うことを聞かない",
      "素直な、従順な、扱いやすい",
      "協調性のある、フレンドリーな",
      "洗練された、上品な"
    ],
    "correct": "反抗的な",
    "meaning": "反抗的な、頑強な、言うことを聞かない",
    "sentences": [
      {
        "en": "The school had to suspend the recalcitrant student who refused to follow any dress code rules.",
        "ja": "学校は、どんなドレスコードの規則にも従うことを拒絶した、その反抗的な（言うことを聞かない）生徒を停学処分にしなければならなかった。"
      }
    ],
    "hint": {
      "en": "Having an obstinately uncooperative attitude toward authority or discipline.",
      "ja": "権威やルールに対して極めて非協力的で、「頑強に抵抗する、反抗的な」様子を表す形容詞です。"
    },
    "explanation": "【品詞】adjective (形容詞)\n【意味】反抗的な、頑強な、言うことを聞かない\n【例文】The school had to suspend the recalcitrant student who refused to follow any dress code rules.\n【訳】学校は、どんなドレスコードの規則にも従うことを拒絶した、その反抗的な（言うことを聞かない）生徒を停学処分にしなければならなかった。\n\n💡【プロのアドバイス】\n語源はラテン語の「後ろ足で蹴り返す（馬のしぐさ）」にあります。そこから「大人の言うことを頑なに拒否して、蹴り返すように反抗する」という非常に力強いニュアンスを持つ言葉になりました。'rebellious' や 'stubborn' の最高級の表現です。",
    "advice": {
      "mika": {
        "en": "Hi! Think of a wild horse kicking back against its rider! A person who strongly resists rules or authority is recalcitrant!",
        "ja": "こんにちは！言うことを全く聞かずに、後ろ足で『イヤだ！』と蹴り返して暴れる野生のウマのような、筋金入りの「反抗的な」態度よ！"
      },
      "haruka": {
        "en": "Hello. In organizational change management, dealing with a recalcitrant minority who fiercely resist digital transformation requires empathetic re-skilling rather than top-down coercion.",
        "ja": "皆さんこんにちは。組織の変革管理において、デジタルトランスフォーメーションに「頑強に抵抗する（recalcitrant）」少数派に対処するには、トップダウンの強制ではなく、共感を伴うリスキリングが必要です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_sycophant_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "sycophant",
    "options": [
      "お世辞屋、へつらう者、ごますり",
      "高潔な指導者",
      "厳しい批判家",
      "熱心な慈善活動家"
    ],
    "correct": "お世辞屋",
    "meaning": "お世辞屋、へつらう者、ごますり",
    "sentences": [
      {
        "en": "The wealthy CEO was surrounded by sycophants who praised even his worst ideas.",
        "ja": "その裕福なCEOは、彼の最悪のアイデアでさえも称賛するような、へつらう者たち（ごますり）に囲まれていた。"
      }
    ],
    "hint": {
      "en": "A person who acts obsequiously toward someone important in order to gain advantage.",
      "ja": "出世や利益のために、目上の人に媚びへつらう「お世辞屋、ごますり」を意味する名詞です。"
    },
    "explanation": "【品詞】noun (名詞)\n【意味】お世辞屋、へつらう者、ごますり\n【例文】The wealthy CEO was surrounded by sycophants who praised even his worst ideas.\n【訳】その裕福なCEOは、彼の最悪のアイデアでさえも称賛するような、へつらう者たち（ごますり）に囲まれていた。\n\n💡【プロのアドバイス】\n'brown-noser' や 'yes-man' のアカデミックで格式高い表現です。王室の歴史ドラマや、大企業のトップの派閥争いなどの文脈で、批判的に登場する定番ワードです。",
    "advice": {
      "mika": {
        "en": "Hi! A sycophant is a classic 'Yes-Man'! They always say 'Oh, you are so amazing, boss!' just to get a promotion!",
        "ja": "こんにちは！上司の機嫌を取るために『社長、さすがです！素晴らしいです！』とゴマをすりまくる、典型的な「イエスマン」のことよ！"
      },
      "haruka": {
        "en": "Hello everyone. A leader who relies solely on sycophants constructs a dangerous echo chamber, which ultimately blinds the organization to imminent strategic threats.",
        "ja": "皆さんこんにちは。「お世辞屋（sycophants）」ばかりを周囲に置くリーダーは、危険なエコーチェンバーを構築してしまい、最終的に組織が間近に迫った戦略的脅威を見逃す原因を作ります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_taciturn_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "taciturn",
    "options": [
      "寡黙な、無口な、口が重い",
      "社交的な、話し好きな",
      "騒々しい、声高な",
      "攻撃的な、無作法な"
    ],
    "correct": "寡黙な",
    "meaning": "寡黙な、無口な、口が重い",
    "sentences": [
      {
        "en": "Unlike his highly expressive sister, he was a taciturn man who rarely shared his feelings.",
        "ja": "非常に表情豊かな彼の姉とは異なり、彼はめったに感情を表に出さない寡黙な（無口な）男だった。"
      }
    ],
    "hint": {
      "en": "Reserved or uncommunicative in speech; saying little.",
      "ja": "あまり自分のことを喋ろうとしない、「無口な、寡黙な」様子を表す形容詞です。"
    },
    "explanation": "【品詞】adjective (形容詞)\n【意味】寡黙な、無口な、口が重い\n【例文】Unlike his highly expressive sister, he was a taciturn man who rarely shared his feelings.\n【訳】非常に表情豊かな彼の姉とは異なり、彼はめったに感情を表に出さない寡黙な（無口な）男だった。\n\n💡【プロのアドバイス】\n'silent' や 'quiet' ですが、'taciturn' は「性格的に無口で、打ち解けにくい重厚な静けさ」を指します。'tacit'（暗黙の）と語源的につながっています。",
    "advice": {
      "mika": {
        "en": "Hi! A cool, mysterious character in an anime who doesn't talk much but is super strong—that silent vibe is 'taciturn'!",
        "ja": "こんにちは！アニメとかに出てくる、無駄なことは一切喋らないクールで謎めいた「寡黙な」キャラクターをイメージしてみて！"
      },
      "haruka": {
        "en": "Hello. In diplomatic negotiations, a taciturn representative can be highly intimidating, as their silence makes it difficult for opponents to read their emotional state.",
        "ja": "皆さんこんにちは。外交交渉において「寡黙な（taciturn）」代表者は非常に威圧的になり得ます。なぜなら、その沈黙によって相手は感情や意図を読み取ることが極めて困難になるからです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_ubiquitous_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "ubiquitous",
    "options": [
      "至る所にある、偏在する、どこにでも存在する",
      "極めて珍しい、滅多にない",
      "特定の場所に限定された",
      "架空の、存在しない"
    ],
    "correct": "至る所にある",
    "meaning": "至る所にある、偏在する、どこにでも存在する",
    "sentences": [
      {
        "en": "In the modern era, smartphones have become completely ubiquitous in daily life.",
        "ja": "現代において、スマートフォンは日常生活の中で完全に至る所にある（どこにでも存在する）ものとなった。"
      }
    ],
    "hint": {
      "en": "Present, appearing, or found everywhere.",
      "ja": "珍しいものではなく、世界の「至る所にある、偏在する、ありふれている」様子を表す形容詞です。"
    },
    "explanation": "【品詞】adjective (形容詞)\n【意味】至る所にある、偏在する、どこにでも存在する\n【例文】In the modern era, smartphones have become completely ubiquitous in daily life.\n【訳】現代において、スマートフォンは日常生活の中で完全に至る所にある（どこにでも存在する）ものとなった。\n\n💡【プロのアドバイス】\nITバブル期の「ユビキタス社会」という用語でもお馴染みの単語です。ラテン語の「いたる所に」に由来し、空気やスマホのように「どこを探してもそこにある」という極めて高い普遍性を表します。'omnipresent' と同じ意味です。",
    "advice": {
      "mika": {
        "en": "Hi! Think of Wi-Fi or convenience stores in Japan! They are everywhere you look, meaning they are ubiquitous!",
        "ja": "こんにちは！日本のコンビニやWi-Fiみたいに、街を歩けば絶対に見つかる「どこにでもある」状態のことよ！"
      },
      "haruka": {
        "en": "Hello everyone. The ubiquitous nature of surveillance technology raises deep philosophical questions regarding the slow erosion of individual privacy in public spaces.",
        "ja": "皆さんこんにちは。監視テクノロジーが「至る所に存在する（ubiquitous）」状況は、公共空間における個人のプライバシーが緩やかに侵食されていくことについて、深い哲学的な問いを提起しています。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_vacillate_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "vacillate",
    "options": [
      "〜の間で迷う、躊躇する、揺れ動く",
      "〜を即決する、即座に決断する",
      "〜を強化する、補強する",
      "〜を放棄する、捨てる"
    ],
    "correct": "〜の間で迷う",
    "meaning": "〜の間で迷う、躊躇する、揺れ動く",
    "sentences": [
      {
        "en": "She continued to vacillate between accepting the job offer in New York or staying in London.",
        "ja": "彼女は、ニューヨークでの仕事のオファーを受けるか、それともロンドンに留まるべきかについて、揺れ動き（迷い）続けた。"
      }
    ],
    "hint": {
      "en": "To waver between different opinions or actions; be indecisive.",
      "ja": "二つの選択肢の間で意見や決断が定まらず、「揺れ動く、優柔不断で迷う」という意味の動詞です。"
    },
    "explanation": "【品詞】verb (動詞)\n【意味】〜の間で迷う、躊躇する、揺れ動く\n【例文】She continued to vacillate between accepting the job offer in New York or staying in London.\n【訳】彼女は、ニューヨークでの仕事のオファーを受けるか、それともロンドンに留まるべきかについて、揺れ動き（迷い）続けた。\n\n💡【プロのアドバイス】\n物理的に振り子が左右に揺れ動くイメージから、人の「心が二者択一の間でゆらゆらと揺れ動く、決断できずに躊躇する」という優柔不断さを知的に描写します。'waver' や 'hesitate' の高級表現です。",
    "advice": {
      "mika": {
        "en": "Hi! 'Vacillate between A and B' is a very common phrase! Think of trying to choose between chocolate or vanilla and changing your mind five times!",
        "ja": "こんにちは！'vacillate between A and B' （AとBの間で揺れる）という形で超頻出よ！どっちにしようか迷ってグラグラしている優柔不断なシーンで使ってみて！"
      },
      "haruka": {
        "en": "Hello. In administrative leadership, a manager who vacillates under pressure loses the team's trust, as decisiveness is a primary requirement for navigating corporate crises.",
        "ja": "皆さんこんにちは。管理職の指導において、プレッシャー下で「決断を躊躇する（vacillates）」マネージャーは部下の信頼を失います。危機を乗り切るためには決断力が最も求められるからです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_winsome_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "winsome",
    "options": [
      "魅力的な、愛嬌のある、愛らしい",
      "不快な、嫌悪感を起こさせる",
      "攻撃的な、好戦的な",
      "無気力な、だるそうな"
    ],
    "correct": "魅力的な、愛嬌のある、愛らしい",
    "meaning": "魅力的な、愛嬌のある、愛らしい",
    "sentences": [
      {
        "en": "With her winsome smile, she easily made friends wherever she went.",
        "ja": "その愛嬌のある（魅力的な）笑顔によって、彼女はどこに行っても簡単に友達を作ることができた。"
      }
    ],
    "hint": {
      "en": "Attractive or appealing in appearance or character.",
      "ja": "しぐさや笑顔が非常にチャーミングで「愛嬌のある、魅力的な」様子を表す形容詞です。"
    },
    "explanation": "【品詞】adjective (形容詞)\n【意味】魅力的な、愛嬌のある、愛らしい\n【例文}With her winsome smile, she easily made friends wherever she went.\n【訳】その愛嬌のある（魅力的な）笑顔によって、彼女はどこに行っても簡単に友達を作ることができた。\n\n💡【プロのアドバイス】\n「勝つ (win)」のような能動的な強さではなく、その無邪気さやピュアさによって人々の心を自然に勝ち取る（win over）ような、内面から溢れる「愛らしさ、愛嬌」を指す形容詞です。'charming' や 'appealing' の詩的で美しい表現です。",
    "advice": {
      "mika": {
        "en": "Hi! 'Winsome' is often paired with 'smile'! A child or a friendly person with a natural, cute smile has a winsome look!",
        "ja": "こんにちは！'winsome smile'（愛嬌のある笑顔）というコンビで覚えるのが大正解！人の警戒心をフワッと溶かすような愛らしさよ！"
      },
      "haruka": {
        "en": "Hello everyone. In literature, a 'winsome character' is often introduced to evoke empathy from the reader, balancing the dark, heavy themes of the narrative with a sense of hopeful purity.",
        "ja": "皆さんこんにちは。文学において「愛らしいキャラクター（winsome character）」は、読者の共感を呼び起こし、物語の暗く重いテーマを希望に満ちた純粋さで和らげるための緩和剤として登場することがよくあります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_xenophobic_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "xenophobic",
    "options": [
      "外国人嫌いの、排他的な、他国嫌いの",
      "国際的な、グローバルな",
      "外国人観光客を歓迎する",
      "多言語を話せる"
    ],
    "correct": "外国人嫌いの",
    "meaning": "外国人嫌いの、排他的な、他国嫌いの",
    "sentences": [
      {
        "en": "The politician's xenophobic rhetoric sparked intense debate over the country's immigration policies.",
        "ja": "その政治家の外国人嫌いの（排他的な）言説は、国の移民政策をめぐる激しい議論を引き起こした。"
      }
    ],
    "hint": {
      "en": "Having or showing a dislike of or prejudice against people from other countries.",
      "ja": "他国や外国人に対して強い恐怖や偏見を抱き、「外国人嫌いの、他国を排除しようとする」様子を表す形容詞です。"
    },
    "explanation": "【品詞】adjective (形容詞)\n【意味】外国人嫌いの、排他的な、他国嫌いの\n【例文】The politician's xenophobic rhetoric sparked intense debate over the country's immigration policies.\n【訳】その政治家の外国人嫌いの（排他的な）言説は、国の移民政策をめぐる激しい議論を引き起こした。\n\n💡【プロのアドバイス】\nギリシャ語で「よそ者」を意味する 'xenos' と「恐怖症」を意味する 'phobia' から成る言葉です。自国至上主義や排外主義的な社会問題を論じる長文読解の超重要テーマ単語です。",
    "advice": {
      "mika": {
        "en": "Hi! When a group or politician wants to close the borders and expresses hate toward outsiders, their speech is xenophobic!",
        "ja": "こんにちは！外国人や外国の文化を極端に嫌がって排除しようとする、ニュースや時事問題でよく取り上げられる排外主義的な言葉ね！"
      },
      "haruka": {
        "en": "Hello. In historical sociology, xenophobic sentiments often surge during periods of economic recession, as insecure populations seek scapegoats to explain systemic structural declines.",
        "ja": "皆さんこんにちは。歴史社会学において、「排他的な感情（xenophobic sentiments）」は不況期に高まる傾向があります。不安定になった大衆が、構造的な衰退を説明するためにスケープゴート（身代わり）を求めるからです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_yoke_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "yoke",
    "options": [
      "束縛、支配、重荷、くびき",
      "自由、解放、独立",
      "王冠、栄誉",
      "長い旅路、冒険"
    ],
    "correct": "束縛、支配、重荷、くびき",
    "meaning": "束縛、支配、重荷、くびき",
    "sentences": [
      {
        "en": "After years of bloody struggle, the colony finally threw off the yoke of foreign oppression.",
        "ja": "何年にもわたる流血の闘争の末、植民地はついに外国の抑圧による支配（くびき）を振り払った。"
      }
    ],
    "hint": {
      "en": "A wooden crosspiece that is fastened over the necks of two animals; used metaphorically as a symbol of oppression or burden.",
      "ja": "もともとは牛の首にかける木製の「くびき」を指し、比喩的に人を苦しめる「束縛、不自由な支配、重荷」を意味する名詞です。"
    },
    "explanation": "【品詞】noun (名詞)\n【意味】束縛、支配、重荷、くびき\n【例文】After years of bloody struggle, the colony finally threw off the yoke of foreign oppression.\n【訳】何年にもわたる流血の闘争の末、植民地はついに外国の抑圧による支配（くびき）を振り払った。\n\n💡【プロのアドバイス】\n'throw off the yoke'（束縛を振り払う）や 'under the yoke of...'（〜の支配下で苦しむ）という文脈で文学や世界史の長文において比喩表現として非常に重宝されます。卵の黄身は 'yolk' で、スペルが異なるので注意してください。",
    "advice": {
      "mika": {
        "en": "Hi! 'Yoke' is a super cool metaphor! When people break free from a bad dictator, they are throwing off the yoke of oppression!",
        "ja": "こんにちは！ウシを縛る「くびき」から転じて、自由を奪う「抑圧的な支配・重荷」を意味するの！歴史小説や革命のニュースでよく見かける比喩よ！"
      },
      "haruka": {
        "en": "Hello everyone. The metaphor of the 'yoke' illustrates the structural nature of institutional oppression. Breaking a yoke requires collective agency, as individual resistance is easily suppressed by the dominant regime.",
        "ja": "皆さんこんにちは。「くびき（yoke）」という比喩は、制度的抑圧の構造的性質を示しています。くびきを破壊するには集団の力が不可欠であり、個人の抵抗は支配体制によって容易に鎮圧されてしまうからです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_zenith_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "zenith",
    "options": [
      "頂点、絶頂、極み、天頂",
      "どん底、最下点",
      "境界線、スタートライン",
      "一時的な停滞"
    ],
    "correct": "頂点、絶頂、極み、天頂",
    "meaning": "頂点、絶頂、極み、天頂",
    "sentences": [
      {
        "en": "At the zenith of her professional career, she was recognized as the world's leading physicist.",
        "ja": "彼女のキャリアの絶頂期において、彼女は世界をリードする物理学者として認められていた。"
      }
    ],
    "hint": {
      "en": "The time at which something is most powerful or successful.",
      "ja": "天文学での「天頂」を指し、比喩的にキャリアや国家の「絶頂期、頂点、栄華の極み」を意味する名詞です。"
    },
    "explanation": "【品詞】noun (名詞)\n【意味】頂点、絶頂、極み、天頂\n【例文】At the zenith of her professional career, she was recognized as the world's leading physicist.\n【訳】彼女のキャリアの絶頂期において、彼女は世界をリードする物理学者として認められていた。\n\n💡【プロのアドバイス】\n対義語はどん底を意味する 'nadir'（最低点）です。'at the zenith of...'（〜の絶頂にあって）というフレーズが非常によく使われます。'peak' や 'pinnacle' の極めてエレガントな表現です。",
    "advice": {
      "mika": {
        "en": "Hi! When an empire is richest, or a pop star is most famous—they are at the zenith of their power and fame!",
        "ja": "こんにちは！人生で一番成功してキラキラしている「絶頂期」のことよ！対義語の 'nadir（どん底）' も一緒にセットで覚えると英検1級対策は完璧ね！"
      },
      "haruka": {
        "en": "Hello. In historical cycles, reaching the zenith of civilization often precedes rapid institutional decline, as societies become complacent and fail to adapt to internal and external resource shifts.",
        "ja": "皆さんこんにちは。歴史的サイクルにおいて、文明の「絶頂（zenith）」に達することは、しばしば制度的崩壊の引き金となります。社会が現状に甘んじ、内外の資源変化に適応できなくなるからです。"
      }
    }
  }
];

// 短文空所補充 (Fill-in) 用 25問
const newFillInQuestions = [
  {
    "id": "eiken_1_fill_in_abscond_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The dishonest treasurer managed to _______ with all the club's savings overnight.",
    "options": ["abscond", "acquiesce", "bilk", "cacophony"],
    "correct": "abscond",
    "meaning": "密かに逃亡する、姿をくらます",
    "sentences": [
      {
        "en": "The dishonest treasurer managed to abscond with all the club's savings overnight.",
        "ja": "その不誠実な会計係は、一晩のうちにクラブの全貯蓄を持って密かに逃亡すること（持ち逃げ）に成功した。"
      }
    ],
    "hint": {
      "en": "The missing verb describes a criminal running away secretly with stolen money ('with all the club's savings').",
      "ja": "「不誠実な会計係（dishonest treasurer）」が、「クラブの全貯蓄を持って（with all the savings）」一晩でこっそり姿を消した、という犯罪的な持ち逃げ行為を表す動詞が入ります。"
    },
    "explanation": "【正解】abscond\n\n【日本語解説】\n「不誠実な会計係（dishonest treasurer）が、クラブの貯蓄を持ち逃げして一晩で『姿をくらました／密かに逃亡した（abscond with）』」という、着服詐欺や裏切りに関する定番の文脈です。'abscond with' は非常に強力なコロケーションです。\n\n【英語解説】\n'Abscond' is correct because it specifically means to depart secretly and suddenly, typically to avoid detection or prosecution after taking money.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the key preposition 'with' right after the blank: 'abscond with [money]'. This is the golden formula for this verb!",
        "ja": "こんにちは！空所の後ろにある前置詞 'with' が絶対の目印！`abscond with [盗んだお金]` で「〜を持ち逃げする」という熟語として一発で覚えちゃおう！"
      },
      "haruka": {
        "en": "Hello everyone. Financial embezzlement followed by absconding is a high-risk crime. Modern electronic banking audits and multi-signature authorization systems are specifically implemented to prevent such unilateral theft.",
        "ja": "皆さんこんにちは。横領の末の「逃亡（absconding）」は極めて深刻な犯罪です。現代の電子送金監査や複数人署名による承認システムは、このような単独での資金持ち逃げを防ぐために導入されています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_acquiesce_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Since no alternative plan was proposed, they had no choice but to _______ to the new regulations.",
    "options": ["acquiesce", "bilk", "cacophony", "deleterious"],
    "correct": "acquiesce",
    "meaning": "黙認する、不本意ながら従う",
    "sentences": [
      {
        "en": "Since no alternative plan was proposed, they had no choice but to acquiesce to the new regulations.",
        "ja": "代替案が提示されなかったため、彼らは新しい規制に黙認する（不本意ながら従う）しかなかった。"
      }
    ],
    "hint": {
      "en": "The missing verb means to accept the rules reluctantly because there is 'no choice' and no 'alternative plan'.",
      "ja": "「代替案が出されなかった（no alternative plan was proposed）」ため、ルールに対して「仕方なく、抵抗せずに従う・受け入れる」しか手段がなかったという文脈に合う動詞を探します。"
    },
    "explanation": "【正解】acquiesce\n\n【日本語解説】\n「代替案がないため、新しい規制に対して消極的に『黙従する／不本意ながら従う（acquiesce to）』しかなかった」という、社会のシステム変更や社則変更における極めて標準的な文脈です。\n\n【英語解説】\n'Acquiesce' is correct because it implies passive agreement or compliance with rules or demands without active protest.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'no choice but to... to the new regulations'. Look at the preposition 'to'—'acquiesce to' is a perfect grammar match!",
        "ja": "こんにちは！ヒントは「そうせざるを得ない（no choice but to）」と、後ろの前置詞 'to'！`acquiesce to [ルール]` で「不本意ながらも従う」という形がピッタリ嵌るわね！"
      },
      "haruka": {
        "en": "Hello. In political theory, state authority relies heavily on public acquiescence. When citizens choose to acquiesce rather than organize protests, the existing power structure remains stabilized.",
        "ja": "皆さんこんにちは。政治理論において、国家の権威は国民の「黙認（acquiescence）」に強く依存します。市民が抗議を行わずに黙従することを選んだとき、既存の権力構造は安定を保つからです。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_bilk_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The contractor was arrested for trying to _______ the city out of millions of dollars using fake invoices.",
    "options": ["bilk", "cacophony", "deleterious", "ebullient"],
    "correct": "bilk",
    "meaning": "〜からだまし取る、踏み倒す",
    "sentences": [
      {
        "en": "The contractor was arrested for trying to bilk the city out of millions of dollars using fake invoices.",
        "ja": "その請負業者は、偽の請求書を使って市から何百万ドルもだまし取ろうとした罪で逮捕された。"
      }
    ],
    "hint": {
      "en": "The verb represents cheating or defrauding 'the city out of millions of dollars' with 'fake invoices'.",
      "ja": "「偽の請求書（fake invoices）」を悪用して、「市（the city）」から「何百万ドルものお金をだまし取る」という詐欺罪で逮捕されたという文脈です。"
    },
    "explanation": "【正解】bilk\n\n【日本語解説】\n「請負業者が偽の請求書（fake invoices）を偽造し、市から巨額の資金を『だまし取ろう（bilk）』として逮捕された」という、行政詐欺や汚職ニュースの定番の文脈です。'bilk [人/組織] out of [金]' は絶対に覚えるべきコロケーションです。\n\n【英語解説】\n'Bilk' is the correct verb, meaning to cheat someone or an institution out of money, especially through deceitful business tactics.",
    "advice": {
      "mika": {
        "en": "Hi! Check the classic phrasal pattern: 'bilk [the city] out of [millions]'. 'Bilk ... out of' is the key phrase!",
        "ja": "こんにちは！`bilk [人] out of [お金]` （人からお金をだまし取る）という表現パターンは、語彙問題でも本当に大人気の組み合わせよ！"
      },
      "haruka": {
        "en": "Hello everyone. Fraudulent billing targeting municipal governments is highly scrutinized by public auditors. Standard procurement software now uses machine learning to flag anomalies before payment is completed, preventing attempts to bilk the state.",
        "ja": "皆さんこんにちは。自治体をターゲットにした請求詐欺は、公会計監査官によって厳しく精査されます。現代の調達ソフトウェアは、支払いが完了する前に機械学習で異常を検知し、国から資金をだまし取る（bilk）試みを防ぎます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_cacophony_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "As soon as the cage door opened, a _______ of screeching parrots filled the pet shop.",
    "options": ["cacophony", "deleterious", "ebullient", "fastidious"],
    "correct": "cacophony",
    "meaning": "不協和音、耳ざわりな雑音",
    "sentences": [
      {
        "en": "As soon as the cage door opened, a cacophony of screeching parrots filled the pet shop.",
        "ja": "ケージのドアが開くやいなや、金切り声をあげるオウムたちの不協和音（すさまじい雑音）がペットショップに充満した。"
      }
    ],
    "hint": {
      "en": "The noun describes the harsh, noisy, and chaotic sound made by many screeching birds.",
      "ja": "「金切り声をあげるたくさんのオウムたち（screeching parrots）」が、いっせいに出した「すさまじいうるさい不快な雑音・鳴き声の嵐」を表す名詞が入ります。"
    },
    "explanation": "【正解】cacophony\n\n【日本語解説】\n「オウムがいっせいに叫び声をあげ、ペットショップ内に耳が痛くなるような『不協和音／大雑音（cacophony）』が響き渡った」という、騒々しく混沌とした音響状況を描写する文脈です。\n\n【英語解説】\n'Cacophony' is correct as the noun representing a harsh, discordant, and painfully loud mixture of noises.",
    "advice": {
      "mika": {
        "en": "Hi! Parrots screaming all at once in a small room is the perfect example of a 'cacophony'! It is noisy and chaotic!",
        "ja": "こんにちは！狭い部屋の中で、何十羽もの鳥たちがギャーギャーといっせいに叫んでいるような、あの耳障りで大混乱な「雑音の嵐」こそが 'cacophony' の最高の具体例よ！"
      },
      "haruka": {
        "en": "Hello. In acoustic ecology, urban noise pollution is analyzed as a chronic cacophony that disrupts the physiological well-being of both human citizens and urban wildlife, inducing elevated cortisol levels.",
        "ja": "皆さんこんにちは。音響生態学において、都市の騒音公害は、市民や都市の野生動物の生理的健康を損ない、コルチゾール値を上昇させる慢性的「不協和音（cacophony）」として分析されています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_deleterious_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The new chemical dump had a _______ impact on the health of the surrounding ecosystem.",
    "options": ["deleterious", "ebullient", "fastidious", "garrulous"],
    "correct": "deleterious",
    "meaning": "有害な、損害を与える",
    "sentences": [
      {
        "en": "The new chemical dump had a deleterious impact on the health of the surrounding ecosystem.",
        "ja": "新しい化学廃棄物の投棄は、周囲の生態系の健康に有害な（破壊的な）悪影響を及ぼした。"
      }
    ],
    "hint": {
      "en": "The adjective describes the highly damaging or toxic impact of a 'chemical dump' on nature.",
      "ja": "「化学廃棄物の投棄（chemical dump）」が生態系に対して引き起こした、毒性が強くて「有害な・致命的なダメージを与える」悪影響を修飾する言葉が入ります。"
    },
    "explanation": "【正解】deleterious\n\n【日本語解説】\n「化学廃棄物の不法投棄により、周辺の生態系の保全に対して極めて『有害な影響（deleterious impact）』がもたらされた」という、環境問題や環境監査に関する最重要の定番文脈です。\n\n【英語解説】\n'Deleterious' is the correct adjective, commonly modifying nouns like 'effect', 'impact', or 'influence' to denote severe harm or toxicity.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the subject: 'chemical dump'. Toxic chemicals dumping into nature will always cause a 'deleterious impact' on animals and plants!",
        "ja": "こんにちは！主語が「化学廃棄物（chemical dump）」なのが最大のシグナル！環境破壊のニュースで『有害な影響を与えた』と言いたい時は、この 'deleterious impact' が知的な絶対フレーズよ！"
      },
      "haruka": {
        "en": "Hello everyone. Under international environmental law, corporations that fail to remediate their deleterious externalities are subject to severe punitive damages. This enforces corporate responsibility for habitat restoration.",
        "ja": "皆さんこんにちは。国際環境法において、自らの「有害な外部効果（deleterious externalities）」を是正しない企業は、厳しい懲罰的損害賠償の対象となります。これにより、生息地回復に向けた企業責任が強制されます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_ebullient_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The team was in an _______ mood after winning their first championship trophy in thirty years.",
    "options": ["ebullient", "fastidious", "garrulous", "harangue"],
    "correct": "ebullient",
    "meaning": "大はしゃぎの、熱狂的な、活気あふれる",
    "sentences": [
      {
        "en": "The team was in an ebullient mood after winning their first championship trophy in thirty years.",
        "ja": "30年ぶりに初の優勝トロフィーを獲得し、チームは大はしゃぎの（熱狂的な）お祭りムードに包まれていた。"
      }
    ],
    "hint": {
      "en": "The team members are extremely happy and celebrating wildly after a long-awaited 'first championship in thirty years'.",
      "ja": "「30年ぶりの悲願の初優勝（first championship in thirty years）」を達成した直後の、選手たちの「この上なく興奮し、大はしゃぎで歓喜に満ちあふれた」お祭り気分を修飾します。"
    },
    "explanation": "【正解】ebullient\n\n【日本語解説】\n「30年ぶりの初優勝という歴史的快挙を成し遂げた直後、チーム全体が『大はしゃぎの／熱狂的なムード（ebullient mood）』に満ちていた」という、スポーツ報道における感情表現の定番です。\n\n【英語解説】\n'Ebullient' is correct because it describes an overflowing, bubbling joy and high-energy celebration following a major success.",
    "advice": {
      "mika": {
        "en": "Hi! Thirty years of waiting is a long time! Winning at last would make anyone bubble over with absolute joy—that is the 'ebullient mood'!",
        "ja": "こんにちは！30年分も我慢した優勝よ！シャンパンファイトをしながら、みんなで叫んで大はしゃぎしている、あの最高潮の熱狂ムードが 'ebullient mood' よ！"
      },
      "haruka": {
        "en": "Hello. Psychologists categorize this ebullient state as a collective peak experience. This intense shared euphoria serves to solidify group identity and reinforce commitment to institutional goals for years to come.",
        "ja": "皆さんこんにちは。心理学者たちは、この活気あふれる（ebullient）状態を集団的ピーク体験と分類します。この強烈な共有ユーフォリア（幸福感）は、集団アイデンティティを強固にし、組織の目標へのコミットメントを長年にわたって強化します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_fastidious_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The museum's chief conservator is known for her _______ restoration of ancient renaissance paintings.",
    "options": ["fastidious", "garrulous", "harangue", "iconoclast"],
    "correct": "fastidious",
    "meaning": "細心の注意を払う、こだわりが強い、気難しい",
    "sentences": [
      {
        "en": "The museum's chief conservator is known for her fastidious restoration of ancient renaissance paintings.",
        "ja": "美術館の主任修復師は、古代のルネサンス絵画に対する、細心の注意を払った（非の打ち所がないほど厳密な）修復作業で知られている。"
      }
    ],
    "hint": {
      "en": "The conservator works with extreme care, paying attention to every microscopic detail of the ancient paintings.",
      "ja": "「美術館の修復師（conservator）」が、歴史的な価値を持つ「ルネサンス絵画（renaissance paintings）」を修復する際に見せる、顕微鏡レベルの細部まで「非の打ち所がない、こだわり抜いた細心の」作業姿勢を称賛する言葉です。"
    },
    "explanation": "【正解】fastidious\n\n【日本語解説】\n「美術館の主任修復師が、ルネサンス絵画の修復において、極めて『細心の注意を払った（fastidious restoration）』作業で高い評価を得ている」という、プロの職人技や美術保全に関する完璧な文脈です。\n\n【英語解説】\n'Fastidious' is the correct adjective here, implying highly precise, demanding, and meticulous work where no detail, however small, is neglected.",
    "advice": {
      "mika": {
        "en": "Hi! Restoring a 500-year-old painting needs micro-precision! One wrong stroke and it's ruined! That super careful, detailed effort is 'fastidious restoration'!",
        "ja": "こんにちは！500年前の絵画を修復する作業をイメージして！ルーペを覗きながら、1ミリ以下の細部にまで完璧を求めるプロの「こだわり抜いた細心さ」を表現するのに 'fastidious' はこの上なくハマるわね！"
      },
      "haruka": {
        "en": "Hello everyone. Art conservation demands a fastidious scientific methodology. Modern conservators utilize multi-spectral imaging and organic chemistry to analyze pigments, ensuring that the restoration process does not compromise the structural integrity of the original canvas.",
        "ja": "皆さんこんにちは。美術品の保全には、細心の（fastidious）科学的手法が要求されます。現代の修復師は、多波長イメージングや有機化学を駆使して顔料を分析し、修復プロセスがオリジナルのキャンバスの構造的完全性を損なわないよう保証します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_garrulous_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The silent detective found it difficult to extract facts from the _______ suspect who talked about everything but the crime.",
    "options": ["garrulous", "harangue", "iconoclast", "laconic"],
    "correct": "garrulous",
    "meaning": "おしゃべりな、饒舌な、言葉数の多い",
    "sentences": [
      {
        "en": "The silent detective found it difficult to extract facts from the garrulous suspect who talked about everything but the crime.",
        "ja": "無口な刑事は、事件以外のすべてのことについて喋りまくる、そのおしゃべりな（饒舌な）容疑者から事実を聞き出すのに苦労した。"
      }
    ],
    "hint": {
      "en": "The suspect is talking continuously ('talked about everything but the crime'), making it hard for the detective to get clear answers.",
      "ja": "「事件以外の関係ないことについては何でもベラベラと喋る（talked about everything but the crime）」という、容疑者の「的を得ずにおしゃべりな」様子を表す形容詞が入ります。"
    },
    "explanation": "【正解】garrulous\n\n【日本語解説】\n「寡黙な刑事（silent detective）が、事件とは無関係の無駄話をまくしたてる『饒舌で的を得ない容疑者（garrulous suspect）』に手を焼いた」という、警察の尋問やサスペンスの対比が美しい文脈です。\n\n【英語解説】\n'Garrulous' is correct because it describes a person who is talkative to an annoying degree, especially about trivial, unrelated details.",
    "advice": {
      "mika": {
        "en": "Hi! Contrast the clues: 'silent detective' vs the suspect who talks about everything else! A suspect who babbles non-stop is a textbook 'garrulous suspect'!",
        "ja": "こんにちは！刑事の 'silent' と、事件に関係ないおしゃべりを続ける容疑者のコントラストが面白いわね！このように『要点のない無駄話をまくしたてる』おしゃべりな人を 'garrulous' と言うのよ！"
      },
      "haruka": {
        "en": "Hello. In forensic linguistics, a garrulous subject is analyzed as potentially utilizing speech production as a tactical delay mechanism. By overwhelming the interrogator with peripheral data, they attempt to obscure key cognitive inconsistencies.",
        "ja": "皆さんこんにちは。司法言語学において、「饒舌な（garrulous）」被疑者は、発話を戦術的な時間稼ぎメカニズムとして利用している可能性があると分析されます。周辺情報を大量に浴びせることで、核心となる認知的な矛盾を隠蔽しようとするのです。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_harangue_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The street preacher stood on a wooden box, delivering an aggressive _______ against modern materialism.",
    "options": ["harangue", "iconoclast", "laconic", "magnanimous"],
    "correct": "harangue",
    "meaning": "熱弁、大演説、非難の長いスピーチ",
    "sentences": [
      {
        "en": "The street preacher stood on a wooden box, delivering an aggressive harangue against modern materialism.",
        "ja": "その街頭説教者は木箱の上に立ち、現代の物質主義に対する攻撃的な熱弁（大演説）をふるった。"
      }
    ],
    "hint": {
      "en": "The preacher is giving a loud, passionate, and angry speech ('aggressive ... against modern materialism') to convince the crowd.",
      "ja": "「街頭の説教者（street preacher）」が木箱に立ち、現代の「物質主義（materialism）」を激しく糾弾する「攻撃的な長い説説教・大演説」に該当する名詞を選びます。"
    },
    "explanation": "【正解】harangue\n\n【日本語解説】\n「街頭説教者が即席の壇上に立ち、現代社会の物質主義を激しく攻撃する『大演説／熱弁（harangue against）』をぶちまけた」という、宗教運動や社会風刺の王道の文脈です。\n\n【英語解説】\n'Harangue' is the correct noun representing a passionate, noisy, and highly critical speech delivered publicly to convert or condemn listeners.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the setting: 'street preacher' on a 'wooden box' yelling about society! That energetic, angry, and preachy speech is a 'harangue'!",
        "ja": "こんにちは！木箱の上に立って、メガホン片手に社会への不満や教理を大声でまくしたてている、あの熱狂的で説教くさい「街頭演説」がまさに 'harangue' なのよ！"
      },
      "haruka": {
        "en": "Hello everyone. The social function of a public harangue is to provoke an immediate visceral response from the crowd. Unlike a systemic policy proposal, its effectiveness relies entirely on emotional arousal and moral indignation.",
        "ja": "皆さんこんにちは。公的な場における「大演説（harangue）」の社会的機能は、群衆から直感的な感情反応を引き起こすことです。制度的な政策提言とは異なり、その効果は専ら感情の揺さぶりと道徳的憤りに依存します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_iconoclast_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Known as an _______, the tech innovator constantly challenged established industry standards.",
    "options": ["iconoclast", "laconic", "magnanimous", "nefarious"],
    "correct": "iconoclast",
    "meaning": "伝統破壊者、反伝統主義者、異端児",
    "sentences": [
      {
        "en": "Known as an iconoclast, the tech innovator constantly challenged established industry standards.",
        "ja": "伝統破壊者（異端児）として知られるその技術革新者は、確立された業界の標準に常に挑戦し続けた。"
      }
    ],
    "hint": {
      "en": "A rebel innovator who constantly attacks or breaks the 'established industry standards'.",
      "ja": "「業界の確立された標準（established industry standards）に対して常に挑戦を挑む」という、古い慣習を嫌う「伝統破壊者、業界の異端児・変革者」を指す名詞が入ります。"
    },
    "explanation": "【正解】iconoclast\n\n【日本語解説】\n「伝統破壊の異端児（iconoclast）として有名なテック界のイノベーターが、これまでの『業界の当たり前』に真っ向から挑戦し、破壊的イノベーションをもたらした」という、シリコンバレーやビジネス界の破壊者に関する王道の文脈です。\n\n【英語解説】\n'Iconoclast' is correct as the noun representing a radical reformer who refuses to accept established dogmas or old habits of an industry.",
    "advice": {
      "mika": {
        "en": "Hi! Challenge established standards? Break the old rules? That's a textbook 'iconoclast'! It's a highly complimentary word in the tech world!",
        "ja": "こんにちは！『業界の常識を疑い、ぶち壊す』テック界のゲームチェンジャーを表すなら、この 'iconoclast' ほどクールでピッタリな言葉はないわね！"
      },
      "haruka": {
        "en": "Hello. Disruption in business literature often fetishizes the 'iconoclast'. Empirically, sustained corporate growth requires institutional consolidation alongside radical iconoclasm to build lasting infrastructure.",
        "ja": "皆さんこんにちは。経営学の文献において「破壊者（iconoclast）」はしばしば神格化されます。しかし実証的には、持続的な企業成長には、過激な伝統破壊の精神だけでなく、永続的なインフラを構築するための組織的な統合が併せて必要となります。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_laconic_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The soldier's _______ response to the heavy interrogation frustrated the captors.",
    "options": ["laconic", "magnanimous", "nefarious", "obfuscate"],
    "correct": "laconic",
    "meaning": "簡潔な、言葉数の少ない、寡黙な",
    "sentences": [
      {
        "en": "The soldier's laconic response to the heavy interrogation frustrated the captors.",
        "ja": "激しい尋問に対するその兵士の簡潔で言葉数の少ない（寡黙な）応答は、捕らえた者たちを苛立たせた。"
      }
    ],
    "hint": {
      "en": "The soldier answered with extremely few words during a 'heavy interrogation', refusing to elaborate.",
      "ja": "「激しい尋問（heavy interrogation）」を受けているにもかかわらず、兵士が「はい」や「いいえ」などの「極めて短い、言葉数を徹底的に抑えた簡潔な回答」しかせず、敵をイライラさせたという文脈です。"
    },
    "explanation": "【正解】laconic\n\n【日本語解説】\n「激しい尋問に対し、捕虜の兵士が余計な情報を一切喋らず『簡潔極まりない寡黙な応答（laconic response）』を貫き、敵を苛立たせた」という、軍事的心理戦やスパイ映画の緊迫した文脈です。\n\n【英語解説】\n'Laconic' is the correct adjective, describing a style of speaking that uses a minimal amount of words to communicate, often conveying a stoic or uncooperative attitude.",
    "advice": {
      "mika": {
        "en": "Hi! A captured soldier won't give away secrets! They will only answer with a cold, super short 'No' or 'Name, rank, serial number'—a perfect 'laconic response'!",
        "ja": "こんにちは！激しい拷問のような尋問に対しても、決して余計なことをペラペラ喋らず、最小限の言葉しか返さない『鉄の意思の寡黙さ』を表現するのに最適な形容詞よ！"
      },
      "haruka": {
        "en": "Hello everyone. A laconic disposition in threat scenarios is a trained cognitive defense. By severely limiting verbal output, the subject prevents accidental leakage of highly classified operations under physical and psychological distress.",
        "ja": "皆さんこんにちは。脅威状況における「寡黙な（laconic）」姿勢は、訓練された認知防衛行動です。発話アウトプットを最小限に制限することで、被疑者は肉体的・精神的疲弊下での最高機密情報の偶発的な漏洩を防ぐのです。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_magnanimous_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "In a _______ act of charity, the anonymous billionaire paid off the medical debts of the entire town.",
    "options": ["magnanimous", "nefarious", "obfuscate", "palliating"],
    "correct": "magnanimous",
    "meaning": "寛大な、度量の大きい、心が広い",
    "sentences": [
      {
        "en": "In a magnanimous act of charity, the anonymous billionaire paid off the medical debts of the entire town.",
        "ja": "非常に寛大な（器の大きい）慈善行為として、匿名の億万長者は町全体のすべての医療負債を肩代わりして完済した。"
      }
    ],
    "hint": {
      "en": "The adjective describes an incredibly generous, noble, and selfless act of paying off the debts of an 'entire town'.",
      "ja": "「町全体の人々の医療費の借金をすべて完済してあげる（paid off the medical debts of the entire town）」という、一人の大富豪による「この上なく器が大きく、度外れて寛大な」慈善行為を修飾するのにふさわしい形容詞です。"
    },
    "explanation": "【正解】magnanimous\n\n【日本語解説】\n「匿名の億万長者が、町中の人々の医療負債をすべて返済するという、極めて『寛大な慈善行為（magnanimous act of charity）』を行った」という、美談や人道支援に関する気高き文脈です。\n\n【英語解説】\n'Magnanimous' is correct because it describes a highly noble, generous, and selfless deed that reflects a greatness of spirit and concern for others.",
    "advice": {
      "mika": {
        "en": "Hi! Paying the medical bills for a whole town is incredibly generous! Only a super noble, 'magnanimous' hero would do that anonymously!",
        "ja": "こんにちは！自分の名前すら明かさずに、困っている町の人々全員の借金を払ってあげるなんて、まさに『魂がデカい＝寛大（magnanimous）』の極み！最高にかっこいい大富豪ね！"
      },
      "haruka": {
        "en": "Hello. While magnanimous philanthropy from ultra-high-net-worth individuals provides vital immediate relief, sociologists argue it should not replace systematic, state-funded healthcare safety nets.",
        "ja": "皆さんこんにちは。超富裕層による「寛大な（magnanimous）」慈善活動は極めて重要な即時救済をもたらしますが、社会学者たちは、それが制度的な国家による医療セーフティネットの代替品となるべきではないと指摘しています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_nefarious_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The syndicate conducted a series of _______ operations, ranging from money laundering to cyber espionage.",
    "options": ["nefarious", "obfuscate", "palliating", "querulous"],
    "correct": "nefarious",
    "meaning": "極悪な、邪悪な、非道な",
    "sentences": [
      {
        "en": "The syndicate conducted a series of nefarious operations, ranging from money laundering to cyber espionage.",
        "ja": "そのシンジケートは、マネーロンダリングからサイバーエス espionage（スパイ活動）に至るまで、一連の極悪な（邪悪な）闇の活動を行った。"
      }
    ],
    "hint": {
      "en": "The adjective describes highly illegal and evil criminal operations ('money laundering to cyber espionage') run by an organized 'syndicate'.",
      "ja": "「犯罪組織（syndicate）」が手を染める、「マネーロンダリング（money laundering）」や「サイバースパイ活動（cyber espionage）」などの、極めて悪質で「邪悪な犯罪行為・活動（operations）」を修飾する言葉です。"
    },
    "explanation": "【正解】nefarious\n\n【日本語解説】\n「反社会的犯罪組織（syndicate）が、資金洗浄やサイバースパイといった一連の『極悪な・邪悪な活動（nefarious operations）』を行っていた」という、国際組織犯罪や国家安全保障ニュースの定番文脈です。\n\n【英語解説】\n'Nafarious' is the correct adjective, used in professional writing to describe deeply wicked, criminal, and illicit operations that harm society.",
    "advice": {
      "mika": {
        "en": "Hi! Laundering dirty money and hacking government networks are definitely 'nefarious' crimes! That dark, illegal shadow business!",
        "ja": "こんにちは！マネロンやスパイ活動なんて、まさにダークサイドそのもの！犯罪組織による「邪悪で非合法な」悪事を表現する語彙として英検1級に頻出よ！"
      },
      "haruka": {
        "en": "Hello everyone. The suppression of nefarious transnational operations requires seamless intelligence sharing among global law enforcement agencies, such as Interpol, to overcome jurisdictional barriers.",
        "ja": "皆さんこんにちは。このような「邪悪な国境なき犯罪活動（nefarious operations）」の制圧には、管轄権の壁を越えるため、インターポールなどの世界的な法執行機関の間でのシームレスな情報共有が不可欠です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_obfuscate_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The company's dense annual report seemed intentionally designed to _______ their dropping profits.",
    "options": ["obfuscate", "palliating", "querulous", "recalcitrant"],
    "correct": "obfuscate",
    "meaning": "〜を曖昧にする、混乱させる、分かりにくくする",
    "sentences": [
      {
        "en": "The company's dense annual report seemed intentionally designed to obfuscate their dropping profits.",
        "ja": "会社の難解なアニュアルレポート（年次報告書）は、彼らの利益減少を意図的に曖昧にする（ごまかす）ために作成されたかのようだった。"
      }
    ],
    "hint": {
      "en": "The missing verb represents hiding or making 'their dropping profits' unclear to investors with a very 'dense report'.",
      "ja": "「利益の低下（dropping profits）」という株主にとって最悪の事実を、文字がびっしり詰まった「難解な財務報告書（dense annual report）」によって、投資家の目から「意図的にはぐらかす、曖昧にして隠す」という動詞が入ります。"
    },
    "explanation": "【正解】obfuscate\n\n【日本語解説】\n「赤字転落や利益減少（dropping profits）をごまかすために、企業がアニュアルレポートの記述をわざと難解にして事実を『曖昧にしようとした（obfuscate）』」という、投資家説明会（IR）や会計不正に関する定番の文脈です。\n\n【英語解説】\n'Obfuscate' is the correct verb, meaning to make something (like financial decline) obscure, confusing, or difficult for analysts to clearly see.",
    "advice": {
      "mika": {
        "en": "Hi! When profits fall, the CEO doesn't want investors to panic! So they write a super confusing report to obfuscate the bad financial facts!",
        "ja": "こんにちは！業績が悪化した企業が、株主に怒られないように難しい数字や言い回しを並べて、赤字の事実を「はぐらかそう」とする行為ね。まさに 'obfuscate' の王道シチュエーション！"
      },
      "haruka": {
        "en": "Hello. Regulatory bodies like the SEC impose strict accounting standards precisely to prevent public corporations from using semantic loops to obfuscate critical balance sheet liabilities.",
        "ja": "皆さんこんにちは。証券取引委員会（SEC）などの規制機関が厳格な会計開示基準を課すのは、まさに上場企業が言葉のレトリックを用いて貸借対照表の重大な債務を「曖昧に誤魔化す（obfuscate）」ことを防ぐためです。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_palliating_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The government's new subsidy is merely a short-term measure aimed at _______ the inflation crisis.",
    "options": ["palliating", "querulous", "recalcitrant", "sycophant"],
    "correct": "palliating",
    "meaning": "〜を一時的に和らげる、軽減する、緩和する",
    "sentences": [
      {
        "en": "The government's new subsidy is merely a short-term measure aimed at palliating the inflation crisis.",
        "ja": "政府の新しい補助金は、インフレ危機による影響を一時的に和らげる（緩和する）ことを目的とした、単なる短期的な措置にすぎない。"
      }
    ],
    "hint": {
      "en": "The government is trying to make the pain of the 'inflation crisis' less severe temporarily ('short-term measure') without curing the root cause.",
      "ja": "「インフレの危機（inflation crisis）」という根本的な大問題を解決するのではなく、補助金という「一時的な短期措置（short-term measure）」によって、国民の痛みを「表面上取り急ぎ緩和する、和らげる」ための動作を選びます。"
    },
    "explanation": "【正解】palliating\n\n【日本語解説】\n「政府の新たな補助金政策は、深刻な物価上昇の痛みを一時的に『和らげる／緩和する（palliating）』ことを狙った、その場しのぎの短期的な応急処置にすぎない」という、マクロ経済や政府批判に関する極めて知的な文脈です。\n\n【英語解説】\n'Palliating' is correct because the subsidy is a temporary fix aimed at reducing the pain of inflation without solving the root economic causes.",
    "advice": {
      "mika": {
        "en": "Hi! Look at 'short-term measure'! A Band-Aid for a deep wound doesn't cure you; it only palliates the bleeding!",
        "ja": "こんにちは！「短期的な措置（short-term measure）」が最大のヒント！問題の根本的な治療ではなく、その場しのぎで痛みを「和らげる」ような経済政策を表現するのに最適な言葉よ！"
      },
      "haruka": {
        "en": "Hello everyone. In monetary policy, palliating supply-side shocks through fiscal subsidies can sometimes exacerbate inflation by maintaining high demand, requiring central banks to intervene with interest rate hikes.",
        "ja": "皆さんこんにちは。金融政策において、財政補助金によって供給サイドのショックを「一時的に和らげる（palliating）」ことは、需要を高水準に維持することでインフレをかえって悪化させることがあり、中央銀行による金利引き上げ介入が必要となる場合があります。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_querulous_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The babysitter struggled to calm the _______ children who kept crying for their parents.",
    "options": ["querulous", "recalcitrant", "sycophant", "taciturn"],
    "correct": "querulous",
    "meaning": "不満だらけの、愚痴っぽい、不平を言う",
    "sentences": [
      {
        "en": "The babysitter struggled to calm the querulous children who kept crying for their parents.",
        "ja": "ベビーシッターは、両親に会いたがって泣き叫び続ける、不満だらけの（ぐずる）子供たちをなだめるのに苦労した。"
      }
    ],
    "hint": {
      "en": "The children are constantly complaining and crying in a whining, petulant mood ('kept crying for their parents').",
      "ja": "ベビーシッターを困らせる、「両親に会いたがってグズグズと泣き叫び不満を訴え続ける」子供たちの、ぐずって「愚痴っぽい・不機嫌な」状態を表す形容詞です。"
    },
    "explanation": "【正解】querulous\n\n【日本語解説】\n「ベビーシッターが、両親を求めてぐずり続ける『不機嫌で不満たらたらな子供たち（querulous children）』の対応に非常に苦労した」という、保育現場や子供の心理状態に関する標準的な文脈です。\n\n【英語解説】\n'Querulous' is the correct adjective, describing children who are whining, complaining petulantly, and showing constant discontent.",
    "advice": {
      "mika": {
        "en": "Hi! Whining and crying kids are so hard to handle! That constant complaining, crying 'I want mommy' vibe is a classic 'querulous child'!",
        "ja": "こんにちは！『パパがいい！ママがいい！』とグズグズ泣いてシッターさんを困らせている、子供特有の「不機嫌で愚痴っぽい」ぐずり状態を 'querulous' と形容するのよ！"
      },
      "haruka": {
        "en": "Hello. In developmental psychology, a querulous state in toddlers is often a primary behavioral indicator of sensory overload or physical fatigue, requiring neurological soothing rather than cognitive discipline.",
        "ja": "皆さんこんにちは。発達心理学において、幼児の「不機嫌な（querulous）」状態は、感覚過負荷や身体的疲労の主な行動指標であることが多く、認知的規律よりも神経的な鎮静ケアが必要とされます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_recalcitrant_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The country was hit with international sanctions for its _______ refusal to disarm its nuclear arsenal.",
    "options": ["recalcitrant", "sycophant", "taciturn", "ubiquitous"],
    "correct": "recalcitrant",
    "meaning": "反抗的な、頑強な、言うことを聞かない",
    "sentences": [
      {
        "en": "The country was hit with international sanctions for its recalcitrant refusal to disarm its nuclear arsenal.",
        "ja": "その国は、核兵器を武装解除することを頑強に（反抗的に）拒否し続けたため、国際的な制裁を科された。"
      }
    ],
    "hint": {
      "en": "The government is showing an obstinately uncooperative, stubborn refusal to follow 'international sanctions' and disarmament treaties.",
      "ja": "国連などの国際社会からの要請である「核の武装解除（disarm its nuclear arsenal）」に対して、態度を一切軟化させず、頑なに「反抗的・頑強な拒絶」を示す国家の態度を形容します。"
    },
    "explanation": "【正解】recalcitrant\n\n【日本語解説】\n「国際社会の要請を頑なに無視し、核の武装解除を拒否し続ける『頑強で反抗的な態度（recalcitrant refusal）』の国家に対し、厳しい制裁（sanctions）が科された」という、地政学・国際政治安全保障における最高の知的な文脈です。\n\n【英語解説】\n'Recalcitrant' is the correct adjective, commonly modifying nouns like 'attitude', 'behavior', or 'refusal' to denote a deeply stubborn and rebellious resistance to legal authority.",
    "advice": {
      "mika": {
        "en": "Hi! Refusing international law and keeping nuclear weapons? That obstinate, rebel country is acting in an extremely recalcitrant way!",
        "ja": "こんにちは！世界中の国々から『核を捨てなさい』と言われても、ガンとして言うことを聞かない。そういう超強気で「反抗的な」反逆国家の態度にぴったりな、ハイレベル形容詞よ！"
      },
      "haruka": {
        "en": "Hello everyone. A recalcitrant state poses a major threat to global non-proliferation treaties. Economic sanctions are designed to raise the financial cost of recalcitrance, aiming to force the regime back to the negotiating table.",
        "ja": "皆さんこんにちは。このような「頑強に反抗する（recalcitrant）」国家は、世界の核不拡散条約にとって重大な脅威です。経済制裁は、その反抗のコストを引き上げることで、体制を再び交渉の席につかせることを狙っています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_sycophant_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The ambitious junior executive acted as a _______, constantly bringing coffee to the senior partners.",
    "options": ["sycophant", "taciturn", "ubiquitous", "vacillate"],
    "correct": "sycophant",
    "meaning": "お世辞屋、へつらう者、ごますり",
    "sentences": [
      {
        "en": "The ambitious junior executive acted as a sycophant, constantly bringing coffee to the senior partners.",
        "ja": "その野心的な若手役員は、シニアパートナー（幹部）たちに絶えずコーヒーを運ぶなど、へつらう者（ごますり）として振る舞った。"
      }
    ],
    "hint": {
      "en": "The junior manager is behaving in a highly submissive, brown-nosing way ('bringing coffee to the senior partners') just to climb the corporate ladder.",
      "ja": "「野心的な若手社員（ambitious junior executive）」が、会社の偉い幹部たち（senior partners）に取り入って出世するため、コーヒーを甲斐甲斐しく運ぶといった「露骨なごますり・へつらう人物」として振る舞ったという文脈です。"
    },
    "explanation": "【正解】sycophant\n\n【日本語解説】\n「出世欲の強い若手社員が、幹部に媚びる『ごますり／へつらう者（sycophant）』として振る舞い、過剰にコーヒーを運んで点数稼ぎをした」という、企業内の政治や出世競争における定番の皮肉交じりの文脈です。\n\n【英語解説】\n'Sycophant' is correct because it represents a person who uses obsequious flattery and minor tasks to win favor and promotion from influential authorities.",
    "advice": {
      "mika": {
        "en": "Hi! Bringing coffee to the big bosses every 10 minutes to make them happy? That junior exec is a total sycophant! Everyone in the office is rolling their eyes!",
        "ja": "こんにちは！偉い役員たちに気に入られるために、過剰にご機嫌取りをする「ごますり社員」を指す最高にユニークな単語よ！オフィスドラマでよく見るキャラクターね！"
      },
      "haruka": {
        "en": "Hello. In corporate sociology, sycophancy is an organizational adaptation to highly centralized power structures. When rewards are based on personal relationships rather than merit, sycophants proliferate at the expense of skilled professionals.",
        "ja": "皆さんこんにちは。企業社会学において、「お世辞へつらい（sycophancy）」は権力が高度に集中した組織構造への適応現象です。成果ではなく人間関係で評価が決まる組織では、優秀な実務者の犠牲の上に、ごますり（sycophants）が増殖します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_taciturn_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The tribe's elder was a _______ leader, choosing to listen carefully rather than speak during tribal councils.",
    "options": ["taciturn", "ubiquitous", "vacillate", "winsome"],
    "correct": "taciturn",
    "meaning": "寡黙な、無口な、口が重い",
    "sentences": [
      {
        "en": "The tribe's elder was a taciturn leader, choosing to listen carefully rather than speak during tribal councils.",
        "ja": "部族の長老は寡黙な（無口な）リーダーであり、部族会議の場では話すことよりも注意深く耳を傾けることを選んだ。"
      }
    ],
    "hint": {
      "en": "The elder says very little ('choosing to listen carefully rather than speak') during the councils, demonstrating a quiet wisdom.",
      "ja": "「部族の会議（tribal councils）」において、「喋ることよりも注意深く耳を傾けることを好む（listen carefully rather than speak）」という、非常に「寡黙で思慮深く無口な」長老のリーダーシップスタイルを表す形容詞です。"
    },
    "explanation": "【正解】taciturn\n\n【日本語解説】\n「部族の長老は、会議で自分からまくしたてることなく、他人の意見をじっくり聞く『寡黙なリーダー（taciturn leader）』であり、その静かな佇まいから尊敬を集めていた」という、伝統的社会や深みのあるリーダー像を描写する美しい文脈です。\n\n【英語解説】\n'Taciturn' is the correct adjective, describing a person who is habitually reserved, quiet, and disinclined to speak unnecessarily.",
    "advice": {
      "mika": {
        "en": "Hi! A wise old leader who sits quietly and only says one perfect sentence at the very end is the classic 'taciturn leader'! So respectful!",
        "ja": "こんにちは！無駄なおしゃべりをせず、みんなの意見をじっくり聞いた上で、最後に重みのある一言だけを語る。そんな威厳のある「寡黙で静かな」人物を修飾する言葉よ！"
      },
      "haruka": {
        "en": "Hello everyone. A taciturn style of leadership promotes psychological safety within a team, as the leader's deliberate silence encourages junior members to speak up and share diverse perspectives without fear of immediate judgment.",
        "ja": "皆さんこんにちは。寡黙な（taciturn）リーダーシップは、チーム内の心理的安全性を高めます。リーダーが意図的に沈黙を守ることで、若手メンバーは即座に評価される恐怖を抱くことなく、進んで発言し多様な視点を共有できるからです。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_ubiquitous_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Fast-food advertisements have become _______ on television, targeting young children during cartoon hours.",
    "options": ["ubiquitous", "vacillate", "winsome", "xenophobic"],
    "correct": "ubiquitous",
    "meaning": "至る所にある、偏在する、どこにでも存在する",
    "sentences": [
      {
        "en": "Fast-food advertisements have become ubiquitous on television, targeting young children during cartoon hours.",
        "ja": "ファストフードの広告はテレビの至る所にある（どこにでも存在する）ものとなり、アニメの時間帯に幼い子供たちをターゲットにしている。"
      }
    ],
    "hint": {
      "en": "The ads are seen 'everywhere' on television, especially during kids' cartoon hours.",
      "ja": "「テレビをつければどこでも流れている（become ... on television）」という、ファストフード広告の「至る所に溢れかえっている、どこにでも存在する」ありふれた状況を説明します。"
    },
    "explanation": "【正解】ubiquitous\n\n【日本語解説】\n「子供向けアニメの時間帯を狙って、ファストフードのテレビCMが『至る所に溢れかえる（become ubiquitous）』状態になり、社会的な懸念を呼んでいる」という、メディア規制や子どもの健康問題に関する定番の文脈です。\n\n// 【英語解説】\n'Ubiquitous' is correct because it describes advertisements that are omnipresent and appear constantly across all channels.",
    "advice": {
      "mika": {
        "en": "Hi! TV commercials for burgers and fries are on every channel during cartoon hours! That omnipresent state is definitely ubiquitous!",
        "ja": "こんにちは！アニメの時間にどのチャンネルに切り替えてもハンバーガーのCMばかり！こういう「テレビの至る所で見かける」ような溢れかえった状態を 'ubiquitous' と表現するのよ！"
      },
      "haruka": {
        "en": "Hello. In media literacy, the ubiquitous advertising of high-calorie, low-nutrient foods to minors is linked to the childhood obesity epidemic, prompting public health officials to advocate for strict broadcasting restrictions.",
        "ja": "皆さんこんにちは。メディアリテラシーにおいて、高カロリー・低栄養食品の「至る所に溢れる広告（ubiquitous advertising）」は、小児肥満の世界的流行と関連付けられており、公衆衛生当局による厳格な放送規制の提唱を後押ししています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_vacillate_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "A strong leader should not _______ when faced with an immediate national security threat.",
    "options": ["vacillate", "winsome", "xenophobic", "yoke"],
    "correct": "vacillate",
    "meaning": "〜の間で迷う、躊躇する、揺れ動く",
    "sentences": [
      {
        "en": "A strong leader should not vacillate when faced with an immediate national security threat.",
        "ja": "強い指導者は、差し迫った国家安全保障上の脅威に直面したときに、迷う（躊躇する）べきではない。"
      }
    ],
    "hint": {
      "en": "A leader must make a fast, solid decision and not 'waver or be indecisive' during a security crisis.",
      "ja": "「差し迫った安全保障上の危機（national security threat）」という緊急局面において、強いリーダーであれば決して「二者択一の間で決断を迷ったり、ふらふらと躊躇する（should not ...）」べきではないという文脈です。"
    },
    "explanation": "【正解】vacillate\n\n【日本語解説】\n「国の危急存亡に関わる重大な安全保障の脅威に対し、強いリーダーシップを発揮する者は決して決断を『躊躇する／迷う（vacillate）』べきではない」という、国防や有事のリーダーシップに関する極めて重厚な時事問題の文脈です。\n\n【英語解説】\n'Vacillate' is correct here as the verb meaning to waver or show indecision during a highly critical decision-making window.",
    "advice": {
      "mika": {
        "en": "Hi! Facing a national threat? You need speed and power! A leader must make a hard choice immediately and not vacillate!",
        "ja": "こんにちは！有事の際にはスピードが命！『どうしよう、どっちがいいかな…』なんて優柔不断にグラグラ「躊躇している（vacillate）」暇は一瞬もない、という国家指導者の責任を語るシーンね！"
      },
      "haruka": {
        "en": "Hello everyone. Crisis decision-making frameworks emphasize that to vacillate in a fast-evolving conflict creates a tactical vacuum. Adversaries exploit this hesitation, shifting the strategic advantage away from the paralyzed state.",
        "ja": "皆さんこんにちは。有事の意思決定フレームワークにおいては、急速に展開する対立の中で「躊躇する（vacillate）」ことは戦術的空白を生み出すと強調されます。敵対勢力はこの躊躇を利用し、麻痺した国家から戦略的優位を奪い取るからです。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_winsome_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The candidate's _______ personality charmed the voters during the campaign trail.",
    "options": ["winsome", "xenophobic", "yoke", "zenith"],
    "correct": "winsome",
    "meaning": "魅力的な、愛嬌のある、愛らしい",
    "sentences": [
      {
        "en": "The candidate's winsome personality charmed the voters during the campaign trail.",
        "ja": "その候補者の愛嬌のある（魅力的な）人柄は、選挙戦の間に有権者たちを魅了した。"
      }
    ],
    "hint": {
      "en": "The candidate attracted the voters easily with a very friendly, cute, and appealing personality.",
      "ja": "「選挙戦（campaign trail）」において、「有権者たちの心を魅了した（charmed the voters）」という、候補者が持っていた非常に「人懐っこく、愛嬌があって魅力的な」人柄を形容します。"
    },
    "explanation": "// 【正解】winsome\n\n【日本語解説】\n「選挙運動中、その政治家候補の『人懐っこく愛嬌のある人柄（winsome personality）』が有権者たちの警戒心を解き、人気を集めた」という、選挙戦やパブリックイメージに関する定番の文脈です。\n\n【英語解説】\n'Winsome' is the correct adjective, describing a charm that is innocent, friendly, and naturally winning to the public.",
    "advice": {
      "mika": {
        "en": "Hi! A politician who smiles naturally and baby-kisses is displaying a 'winsome personality' to win your vote! It's super charming!",
        "ja": "こんにちは！選挙カーから愛想よく手を振って、子供たちに微笑みかけるような、親しみやすくて「愛嬌たっぷりな」イメージ作りね！まさに 'winsome personality' の極みよ！"
      },
      "haruka": {
        "en": "Hello. Political consultants often engineer a 'winsome image' for their clients to mitigate public perception of cold technocracy. By showcasing warmth and emotional accessibility, the candidate gains an empirical advantage in democratic elections.",
        "ja": "皆さんこんにちは。政治コンサルタントは、クライアントの冷徹な官僚的イメージを和らげるために、しばしば「愛嬌のある像（winsome image）」を演出します。温かさや感情的親しみやすさを示すことで、候補者は民主選挙において実証的な優位性を得るからです。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_xenophobic_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The rise of _______ policies in the region discouraged international corporations from investing.",
    "options": ["xenophobic", "yoke", "zenith", "abscond"],
    "correct": "xenophobic",
    "meaning": "外国人嫌いの、排他的な、他国嫌いの",
    "sentences": [
      {
        "en": "The rise of xenophobic policies in the region discouraged international corporations from investing.",
        "ja": "その地域における外国人嫌いの（排他的な）政策の台頭は、国際企業による投資の意欲を削いだ。"
      }
    ],
    "hint": {
      "en": "The region is implementing highly closed, anti-foreigner policies ('... policies') that scared away global business.",
      "ja": "「グローバル企業による投資意欲を奪ってしまった（discouraged international corporations from investing）」原因として、その地域で台頭した「他国や外国人を排除する、閉鎖的で極端に排他的な政策（policies）」を形容する言葉を選びます。"
    },
    "explanation": "【正解】xenophobic\n\n【日本語解説】\n「その地域で排外主義的・外国人排除の極端な『排他的政策（xenophobic policies）』が台頭した結果、国際企業（multinational corporations）がリスクを嫌って投資を引き上げてしまった」という、世界経済や地政学リスクに関する完璧な文脈です。\n\n【英語解説】\n'Xenophobic' is correct because the closed, anti-foreign laws actively discouraged global investment by creating a hostile environment for international staff.",
    "advice": {
      "mika": {
        "en": "Hi! International businesses need global freedom! If a country passes xenophobic laws that hate outsiders, global companies will run away!",
        "ja": "こんにちは！グローバル企業は自由にビジネスがしたいのに、国が『外国人は出て行け！』という「排他的な（xenophobic）」法律を作ったら、そりゃみんな逃げていっちゃうわよね！"
      },
      "haruka": {
        "en": "Hello everyone. A rise in xenophobic regulations correlates directly with a decline in Foreign Direct Investment (FDI). Multinational enterprises require capital mobility and talent diversity, both of which are severely restricted under nativist regimes.",
        "ja": "皆さんこんにちは。排外主義的な規制の増加は、外国直接投資（FDI）の減少と直接的に相関します。多国籍企業は資本の流動性と人材の多様性を必要としますが、これらはナショナリズム体制下において著しく制限されるからです。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_yoke_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The citizens rebelled against the tyrant to break the _______ of slavery that had bound them for decades.",
    "options": ["yoke", "zenith", "abscond", "acquiesce"],
    "correct": "yoke",
    "meaning": "束縛、支配、重荷、くびき",
    "sentences": [
      {
        "en": "The citizens rebelled against the tyrant to break the yoke of slavery that had bound them for decades.",
        "ja": "市民たちは、何十年もの間彼らを縛り付けていた奴隷制の支配（くびき）を打ち破るために、暴君に対して反乱を起こした。"
      }
    ],
    "hint": {
      "en": "The citizens want to break the heavy burden or symbol of slavery ('... of slavery') imposed by the dictator.",
      "ja": "「暴君に対して反乱を起こした（rebelled against the tyrant）」目的として、何十年も彼らを拘束し不自由にしていた「奴隷制度による支配・重い束縛のくびき（... of slavery）」を打ち破る（break）という比喩表現が入ります。"
    },
    "explanation": "【正解】yoke\n\n【日本語解説】\n「独裁者の抑圧的な支配から脱するため、市民たちが立ち上がって『奴隷制のくびき／束縛（yoke of slavery）』を打ち破る反乱を起こした」という、世界史や人権闘争における最も標準的で美しい比喩文脈です。'break the yoke of...' は超定番のイディオムです。\n\n【英語解説】\n'Yoke' is correct as the noun used metaphorically in historical texts to represent the heavy, oppressive burden of slavery or tyranny.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the powerful phrase: 'break the yoke of slavery'! They want to shatter the chains and win their absolute freedom!",
        "ja": "こんにちは！'break the yoke of [名詞]' （〜の支配・束縛を打ち破る）は、抑圧からの解放を描く物語で絶対に登場する超強力な文学的フレーズよ！"
      },
      "haruka": {
        "en": "Hello. The 'yoke of slavery' is a historically documented institution of total human commodification. Dismantling this yoke requires not only moral outrage, but a robust legal and constitutional framework to protect former subjects from systemic re-enslavement.",
        "ja": "皆さんこんにちは。「奴隷制のくびき（yoke of slavery）」は、人間の完全な商品化という歴史的に記録された制度です。このくびきを解体するには、道徳的憤りだけでなく、元被支配層を組織的な再奴隷化から守るための強固な法秩序と憲法上の枠組みが必要です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_zenith_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The Roman Empire reached the _______ of its territorial expansion during the reign of Emperor Trajan.",
    "options": ["zenith", "abscond", "acquiesce", "bilk"],
    "correct": "zenith",
    "meaning": "頂点、絶頂、極み、天頂",
    "sentences": [
      {
        "en": "The Roman Empire reached the zenith of its territorial expansion during the reign of Emperor Trajan.",
        "ja": "ローマ帝国は、トラヤヌス皇帝の治世の間に、領土拡大の絶頂（頂点）に達した。"
      }
    ],
    "hint": {
      "en": "The Empire expanded its borders to the 'absolute maximum, peak point' in its history under Trajan.",
      "ja": "「トラヤヌス皇帝の治世（reign of Emperor Trajan）」において、ローマ帝国がその歴史上で「領土の最大拡大・絶頂期（reached the ...）」に達したという、歴史の教科書のような完璧な文脈に合う名詞を探します。"
    },
    "explanation": "【正解】zenith\n\n【日本語解説】\n「ローマ帝国がトラヤヌス皇帝期において、領土拡大の『絶頂期／ピーク（zenith of territorial expansion）』に達し、最大版図を形成した」という、世界史の王道的なアカデミック文脈です。\n\n【英語解説】\n'Zenith' is the correct noun here, meaning the highest point of success, power, or geographic expansion in an empire's history.",
    "advice": {
      "mika": {
        "en": "Hi! Look at Trajan's reign! That is the peak of the Roman Empire! So 'reached the zenith' is the absolute best match here!",
        "ja": "こんにちは！世界史の授業でおなじみの『五賢帝トラヤヌスの時代にローマ帝国の領土は最大になった』という事実ね！この歴史的な「絶頂・ピーク」を指す最高にインテリジェントな表現が 'zenith' よ！"
      },
      "haruka": {
        "en": "Hello everyone. Under Trajan, the empire stretched from Mesopotamia to Britain. However, reaching this geographic zenith created unsustainable supply lines, eventually forcing Hadrian, Trajan's successor, to consolidate borders and withdraw to defensible limits.",
        "ja": "皆さんこんにちは。トラヤヌス帝の下で、帝国はメソポタミアからブリタニアまで拡大しました。しかし、この地理的「絶頂（zenith）」に達したことで補給線が維持不可能になり、後継者のハドリアヌス帝は国境を整理し防衛可能な限界線まで後退することを余儀なくされました。"
      }
    }
  }
];

// === インジェクション処理 ===

console.log("=== Injecting Eiken Grade 1 - 21st Cycle Part 1 into vocab_units.js ===");

// 1. eiken_1_vocab_questions の末尾に newVocabQuestions を挿入する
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

// 2. eiken_1_fill_in_blank_questions の末尾に newFillInQuestions を挿入する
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

// 3. eiken_1_all_questions を再生成して完全に上書きするために、eiken_1_all_questionsの定義部を更新する
// シンプルで最も確実なのは、eiken_1_all_questions の定義部全体をきれいな配列として動的に再構築して出力すること。
// このスクリプト内で、合体させた allQuestions を生成し、ファイルの all_questions 定義部分に挿入し直す。
// 幸い、我々には cleanup_eiken1_mixup.mjs という最強のクリーンアップスクリプトがあるため、
// 今回の 21_part1 を末尾に挿入した後に、cleanup_eiken1_mixup.mjs をもう一度走らせれば、
// 自動的に all_questions 配列の再生成と、重複の完全除去が極めて安全かつ確実に完了する！

console.log("=== Writing updated content back to vocab_units.js ===");
fs.writeFileSync(filePath, content, 'utf8');
console.log("✅ Successfully injected Cycle 21 Part 1 (50 questions) into vocab_units.js!");
