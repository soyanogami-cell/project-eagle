import fs from 'fs';

const filePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_1/vocab_units.js';

let content = fs.readFileSync(filePath, 'utf8');

// 第21サイクル Part 2: 難関英検1級熟語25選 (Vocab 25問 + Fill-in 25問)
const newVocabQuestions = [
  {
    "id": "eiken_1_vocab_bear_fruit_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "bear fruit",
    "options": [
      "実を結ぶ、成果を上げる、成功する",
      "〜を我慢する、耐え忍ぶ",
      "〜を暴露する、明るみに出す",
      "〜を放棄する、あきらめる"
    ],
    "correct": "実を結ぶ、成果を上げる、成功する",
    "meaning": "実を結ぶ、成果を上げる、成功する",
    "sentences": [
      {
        "en": "After months of rigorous research, our collaborative efforts finally began to bear fruit.",
        "ja": "何ヶ月にもわたる厳格な研究の末、私たちの共同努力がついに実を結び（成果を上げ）始めた。"
      }
    ],
    "hint": {
      "en": "To yield positive results or success after hard work.",
      "ja": "努力や計画が実を結び、嬉しい「成果を上げる、成功する」という意味の動詞表現です。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】実を結ぶ、成果を上げる、成功する\n【例文】After months of rigorous research, our collaborative efforts finally began to bear fruit.\n【訳】何ヶ月にもわたる厳格な研究の末、私たちの共同努力がついに実を結び（成果を上げ）始めた。\n\n💡【プロのアドバイス】\n直訳の「果実を実らせる」から比喩的に「努力や投資が成功を収める」という意味になります。'yield results' や 'succeed' の非常にポジティブで知的な表現です。",
    "advice": {
      "mika": {
        "en": "Hi! Think of planting a small seed of hard work, watering it every day, and finally eating the sweet fruit! That's 'bearing fruit'!",
        "ja": "こんにちは！努力という小さな種を蒔いて、ついに美味しい果実を収穫するイメージ！『ついに成果が出た！』と喜ぶハッピーな場面で使おう！"
      },
      "haruka": {
        "en": "Hello everyone. In corporate business development, strategic investments in technological research take time to bear fruit, requiring investors to maintain a long-term capital commitment.",
        "ja": "皆さんこんにちは。企業事業開発において、技術研究への戦略的投資が実を結ぶ（bear fruit）には時間を要するため、投資家には長期的な資金コミットメントが求められます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_bring_to_light_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "bring to light",
    "options": [
      "〜を明るみに出す、暴露する、公表する",
      "〜を火にかけ温める",
      "〜を完全に無視する、闇に葬る",
      "〜を簡潔に要約する"
    ],
    "correct": "〜を明るみに出す、暴露する、公表する",
    "meaning": "〜を明るみに出す、暴露する、公表する",
    "sentences": [
      {
        "en": "The investigative journalist worked tirelessly to bring the political scandal to light.",
        "ja": "その調査ジャーナリストは、政治的スキャンダルを明るみに出す（暴露する）ために不眠不休で働いた。"
      }
    ],
    "hint": {
      "en": "To reveal or disclose something that was previously hidden or secret.",
      "ja": "これまで秘密にされていたり隠されていた悪事を「明るみに出す、暴露する」という意味の動詞表現です。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】〜を明るみに出す、暴露する、公表する\n【例文】The investigative journalist worked tirelessly to bring the political scandal to light.\n【訳】その調査ジャーナリストは、政治的スキャンダルを明るみに出す（暴露する）ために不眠不休で働いた。\n\n💡【プロのアドバイス】\n暗闇に隠されていた真実に「光を当てる」という比喩からきています。'reveal' や 'expose' の格式高いイディオムで、特に不正や歴史的真実の解明で使われます。",
    "advice": {
      "mika": {
        "en": "Hi! Imagine shining a bright flashlight into a dark room to find a hidden secret! That's bringing something to light!",
        "ja": "こんにちは！暗闇に懐中電灯をピカッと当てて、隠された秘密を暴き出すイメージね！ジャーナリストのニュースで頻出よ！"
      },
      "haruka": {
        "en": "Hello. whistleblower protective systems are indispensable to bring corporate misconduct to light without fear of retaliation.",
        "ja": "皆さんこんにちは。報復の恐れなしに企業の不正行為を明るみに出す（bring to light）ためには、内部告発者保護制度が不可欠です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_call_into_question_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "call into question",
    "options": [
      "〜に疑問を投げかける、異議を唱える",
      "〜を法廷に召喚する",
      "〜を全面的に信頼する、承認する",
      "〜を電話で問い合わせる"
    ],
    "correct": "〜に疑問を投げかける、異議を唱える",
    "meaning": "〜に疑問を投げかける、異議を唱える",
    "sentences": [
      {
        "en": "The newly discovered evidence serves to call the validity of the contract into question.",
        "ja": "新しく発見された証拠は、その契約の有効性に疑問を投げかける（異議を唱える）役割を果たしている。"
      }
    ],
    "hint": {
      "en": "To express doubts about the truth or reliability of something.",
      "ja": "事実や信頼性に対して「疑問を投げかける、異議を唱える」という意味の動詞表現です。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】〜に疑問を投げかける、異議を唱える\n【例文】The newly discovered evidence serves to call the validity of the contract into question.\n【訳】新しく発見された証拠は、その契約の有効性に疑問を投げかける（異議を唱える）役割を果たしている。\n\n💡【プロのアドバイス】\n'call something into question' または 'call into question something' の形で使われます。信頼性や能力に対して公に疑いを表明する際に多用されます。",
    "advice": {
      "mika": {
        "en": "Hi! When a big scandal happens, people will start to call the leader's honesty into question! It means they are doubting them!",
        "ja": "こんにちは！『それって本当？大丈夫？』と、信頼性や正しさに疑問符を突きつけるスマートな表現よ！"
      },
      "haruka": {
        "en": "Hello everyone. When scientific anomalies accumulate, researchers are forced to call the dominant paradigm into question, paving the way for a scientific revolution.",
        "ja": "皆さんこんにちは。科学的な例外（アノマリー）が蓄積すると、研究者たちは既存のパラダイムに疑問を投げかける（call into question）ことを余儀なくされ、科学革命への道が開かれます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_fall_short_of_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "fall short of",
    "options": [
      "〜に達しない、及ばない、不足する",
      "〜を遥かに超える、凌駕する",
      "〜から突然落下する",
      "〜を完全に無視する"
    ],
    "correct": "〜に達しない、及ばない、不足する",
    "meaning": "〜に達しない、及ばない、不足する",
    "sentences": [
      {
        "en": "Unfortunately, the quarterly sales revenue managed to fall short of our initial projections.",
        "ja": "不運なことに、四半期の売上高は私たちの当初の予測に達しなかった（下回った）。"
      }
    ],
    "hint": {
      "en": "To fail to reach a required standard or target amount.",
      "ja": "基準や予測、目標とする数値に「届かない、達しない」という意味の動詞表現です。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】〜に達しない、及ばない、不足する\n【例文】Unfortunately, the quarterly sales revenue managed to fall short of our initial projections.\n【訳】不運なことに、四半期の売上高は私たちの当初の予測に達しなかった（下回った）。\n\n💡【プロのアドバイス】\n'fall short of expectations'（期待に届かない）や 'fall short of the target'（目標に達しない）のように、ビジネスの定型表現として必須です。対義語は 'exceed'（超える）です。",
    "advice": {
      "mika": {
        "en": "Hi! Think of throwing a ball to a target, but it falls down on the ground just a little bit 'short' of the mark! That is falling short!",
        "ja": "こんにちは！的をめがけて投げたボールが、届かずに手前でポトンと落ちちゃうイメージ！目標に一歩届かなかった時に使うのよ！"
      },
      "haruka": {
        "en": "Hello. If agricultural production falls short of domestic demand, governments must quickly secure alternative grain imports to prevent food price hikes.",
        "ja": "皆さんこんにちは。農業生産高が国内需要に達しない（fall short of）場合、政府は食料価格の高騰を防ぐため、速やかに代替の穀物輸入を確保しなければなりません。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_give_rise_to_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "give rise to",
    "options": [
      "〜を引き起こす、〜の原因となる、〜を生む",
      "〜の上昇を歓迎する",
      "〜を完全に鎮圧する、抑え込む",
      "〜を拒否する、はねつける"
    ],
    "correct": "〜を引き起こす",
    "meaning": "〜を引き起こす、〜の原因となる、〜を生む",
    "sentences": [
      {
        "en": "The rapid economic shift is likely to give rise to social instability in the rural areas.",
        "ja": "急速な経済のシフトは、農村地域において社会的不安定を引き起こす可能性が高い。"
      }
    ],
    "hint": {
      "en": "To cause or result in something, especially a new situation.",
      "ja": "新しい事態や問題、結果などを「引き起こす、〜を生み出す」という意味の動詞表現です。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】〜を引き起こす、〜の原因となる、〜を生む\n【例文】The rapid economic shift is likely to give rise to social instability in the rural areas.\n【訳】急速な経済のシフトは、農村地域において社会的不安定を引き起こす可能性が高い。\n\n💡【プロのアドバイス】\n'cause' や 'lead to' の極めて格調高い表現です。特に抽象的な状況や社会の変化、予期せぬ摩擦を引き起こすという文脈で頻出します。",
    "advice": {
      "mika": {
        "en": "Hi! When an action makes a new problem or situation rise up, it 'gives rise to' it! It's all about cause and effect!",
        "ja": "こんにちは！ある原因がきっかけで、新しい状況や問題がフワッと立ち上がって「引き起こされる」イメージよ！論文で本当によく使うわ！"
      },
      "haruka": {
        "en": "Hello everyone. Technological advancement in artificial intelligence can give rise to structural unemployment, requiring proactive state investment in labor re-training programs.",
        "ja": "皆さんこんにちは。人工知能の技術進歩は「構造的失業を引き起こす（give rise to）」可能性があるため、労働者再訓練プログラムへの積極的な国家投資が求められます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_keep_in_check_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "keep in check",
    "options": [
      "〜を制御する、抑制する、抑える",
      "〜をチェスで王手にする",
      "〜を徹底的に調査する、調べる",
      "〜を預金口座に預ける"
    ],
    "correct": "〜を制御する、抑制する、抑える",
    "meaning": "〜を制御する、抑制する、抑える",
    "sentences": [
      {
        "en": "The central bank raised interest rates to keep inflation in check.",
        "ja": "中央銀行は、インフレを抑制する（抑える）ために金利を引き上げた。"
      }
    ],
    "hint": {
      "en": "To hold someone or something under control; limit.",
      "ja": "インフレ、怒り、感染などの望ましくない事態を「制御する、抑制する、抑え込む」という意味の動詞表現です。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】〜を制御する、抑制する、抑える\n【例文】The central bank raised interest rates to keep inflation in check.\n【訳】中央銀行は、インフレを抑制する（抑える）ために金利を引き上げた。\n\n💡【プロのアドバイス】\n'keep/hold something in check' の形で使われます。チェスの「チェック（王手＝身動きを取れなくする）」に由来し、望ましくない勢力が大きくなるのを制御して大人しくさせるニュアンスです。",
    "advice": {
      "mika": {
        "en": "Hi! Think of putting a leash on a big dog to control it! That's keeping the dog in check!",
        "ja": "こんにちは！暴走しそうなインフレやウイルスなどを、鎖で繋いでギリギリ「抑え込んでおく」ような頼もしいイメージよ！"
      },
      "haruka": {
        "en": "Hello. In political science, the system of checks and balances is designed to keep executive power in check, preventing the rise of autocratic governance.",
        "ja": "皆さんこんにちは。政治学において、三権分立（抑制と均衡のシステム）は行政権力を「抑制する（keep in check）」ように設計されており、独裁的統治の台頭を防ぎます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_lay_foundation_for_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "lay foundation for",
    "options": [
      "〜の基礎を築く、土台を作る",
      "〜を完全に破壊する、更地にする",
      "〜を一時的に延期する",
      "〜を公に批判する"
    ],
    "correct": "〜の基礎を築く",
    "meaning": "〜の基礎を築く、土台を作る",
    "sentences": [
      {
        "en": "Her early scientific discoveries helped lay the foundation for modern genetics.",
        "ja": "彼女の初期の科学的発見は、現代遺伝学の基礎を築く（土台を作る）のに貢献した。"
      }
    ],
    "hint": {
      "en": "To provide the basic ideas, files, or facts from which something can develop.",
      "ja": "将来の発展や成功のために、大事な「基礎を築く、土台を作る」という意味の動詞表現です。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】〜の基礎を築く、土台を作る\n【例文】Her early scientific discoveries helped lay the foundation for modern genetics.\n【訳】彼女の初期의 科学的発見は、現代遺伝学の基礎を築く（土台を作る）のに貢献した。\n\n💡【プロのアドバイス】\n建物の土台（foundation）を地面に「敷く（lay）」という直訳から、研究や事業、関係性の「基礎をしっかりと構築する」という意味になります。'pave the way for' と似ています。",
    "advice": {
      "mika": {
        "en": "Hi! Before building a huge skyscraper, you must lay a strong concrete foundation! This phrase is all about preparing for future success!",
        "ja": "こんにちは！大きなビルを建てる前に、地面に頑丈なコンクリートの土台（foundation）を作るイメージよ！将来の発展のための大黒柱を作る作業ね！"
      },
      "haruka": {
        "en": "Hello everyone. The establishment of stable property rights helped lay the foundation for rapid industrialization in western Europe during the 18th century.",
        "ja": "皆さんこんにちは。安定した財産権の確立は、18世紀の西欧における急速な工業化の「基礎を築く（lay the foundation for）」ことに貢献しました。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_make_head_or_tail_of_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "make head or tail of",
    "options": [
      "〜を理解する、見極める（通例否定文で用いる）",
      "〜をコインで表か裏かで決める",
      "〜を乱雑に散らかす",
      "〜を完全に否定する"
    ],
    "correct": "〜を理解する、見極める（通例否定文で用いる）",
    "meaning": "〜を理解する、見極める（通例否定文で用いる）",
    "sentences": [
      {
        "en": "I read the complex financial report twice, but I still couldn't make head or tail of it.",
        "ja": "私はその複雑な財務報告書を2回読んだが、それでも全く理解すること（見極めること）ができなかった。"
      }
    ],
    "hint": {
      "en": "To understand someone or something (usually used in a negative context: 'cannot make head or tail of').",
      "ja": "あまりにも難解な物事に対して「理解する、見極める」という意味の表現で、ほとんどの場合は「全く理解できない（cannot ...）」という否定の形で使われます。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】〜を理解する、見極める（通例否定文で用いる）\n【例文】I read the complex financial report twice, but I still couldn't make head or tail of it.\n【訳】私はその複雑な財務報告書を2回読んだが、それでも全く理解すること（見極めること）ができなかった。\n\n💡【プロのアドバイス】\n物事の「頭（始まり）」と「尻尾（終わり）」がどちらなのか見分けがつかないという比喩から、「全体像がさっぱり把握できない、ちんぷんかんぷんである」という意味になります。'cannot understand' の口語的で知的な表現です。",
    "advice": {
      "mika": {
        "en": "Hi! When you look at an abstract painting, and you don't know what is up or down, left or right—you cannot make head or tail of it!",
        "ja": "こんにちは！ぐちゃぐちゃした線ばかりの抽象画を見て、『何が何だかさっぱり分からない！』とお手上げになっている状態よ！ほとんど 'cannot' と一緒に使われるわ！"
      },
      "haruka": {
        "en": "Hello. During the early days of a cryptographic breach, intelligence officers often find it impossible to make head or tail of the scrambled, raw intercept data.",
        "ja": "皆さんこんにちは。暗号漏洩の初期段階においては、諜報官たちは暗号化された生データ（intercept data）の「全体像を理解する（make head or tail of）」ことが不可能な場合が多々あります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_pave_the_way_for_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "pave the way for",
    "options": [
      "〜の道を開く、〜を容易にする、〜の基盤を作る",
      "〜の道路をアスファルトで舗装する",
      "〜を完全に妨害する、通行止めにする",
      "〜を一時的に保留する"
    ],
    "correct": "〜の道を開く",
    "meaning": "〜の道を開く、〜を容易にする、〜の基盤を作る",
    "sentences": [
      {
        "en": "This historic treaty will pave the way for long-term peace in the region.",
        "ja": "この歴史的な条約は、その地域における長期的な平和への道を開く（基盤を作る）ことになるだろう。"
      }
    ],
    "hint": {
      "en": "To make it easier for something to happen or be introduced in the future.",
      "ja": "障害物を取り除き、将来の素晴らしい進展のために「道を開く、準備を整える」という意味の動詞表現です。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】〜の道を開く、〜を容易にする、〜の基盤を作る\n【例文】This historic treaty will pave the way for long-term peace in the region.\n【訳】この歴史的な条約は、その地域における長期的な平和への道を開く（基盤を作る）ことになるだろう。\n\n💡【プロのアドバイス】\n道路を石やアスファルトで「舗装する (pave)」という直訳から、将来の人々が歩きやすいように「道を切り開き、通りやすくする」という比喩表現になりました。ビジネスや国際交渉、科学のブレイクスルーの文脈で極めて重要です。",
    "advice": {
      "mika": {
        "en": "Hi! Think of a bulldozer clearing a rocky path to make a beautiful, smooth highway! That's paving the way!",
        "ja": "こんにちは！ゴツゴツした岩だらけの道を開拓して、後から来る人が走りやすい舗装道路（pavement）を作るイメージよ！開拓精神あふれる素敵な言葉ね！"
      },
      "haruka": {
        "en": "Hello everyone. The discovery of graphene paved the way for radical advancements in flexible electronics and high-capacity battery technology.",
        "ja": "皆さんこんにちは。グラフェンの発見は、フレキシブル電子機器や大容量バッテリー技術における革新的な進歩への「道を開きました（paved the way for）」。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_shed_light_on_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "shed light on",
    "options": [
      "〜を明らかにする、〜解明の手がかりを与える",
      "〜の光を遮断する、影にする",
      "〜を軽蔑する、見下す",
      "〜を激しく批判する"
    ],
    "correct": "〜を明らかにする",
    "meaning": "〜を明らかにする、〜解明の手がかりを与える",
    "sentences": [
      {
        "en": "Recent archaeological findings have helped to shed light on the daily life of ancient civilizations.",
        "ja": "最近の考古学的発見は、古代文明の日常生活を明らかにする（解明する）のに役立っている。"
      }
    ],
    "hint": {
      "en": "To provide information or an explanation that makes something easier to understand.",
      "ja": "謎に包まれていた暗闇の事象に光を投げて、「明らかにする、解明する」という意味の動詞表現です。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】〜を明らかにする、〜解明の手がかりを与える\n【例文】Recent archaeological findings have helped to shed light on the daily life of ancient civilizations.\n【訳】最近の考古学的発見は、古代文明の日常生活を明らかにする（解明する）のに役立っている。\n\n💡【プロのアドバイス】\n'shed'（光や涙をこぼす、注ぐ）と 'light'（光）が合体し、「光を注ぎ込む＝解明する」という意味になります。学術論文や調査報告書で、謎を解く手がかりを得た場面で非常によく使われます。",
    "advice": {
      "mika": {
        "en": "Hi! When a new clue is found in a detective story, it sheds light on the mystery, making the truth clear!",
        "ja": "こんにちは！ミステリー小説で新しい手がかりが見つかって、事件が一気に『解決に向けて明るくなる』あの瞬間よ！"
      },
      "haruka": {
        "en": "Hello. Analyzing genomic data from historical migration patterns has shed light on the evolutionary adaptation of early hominids to colder climates.",
        "ja": "皆さんこんにちは。歴史的な移動パターンから得たゲノムデータを分析することは、初期人類の寒冷気候への進化適応を「明らかにする（shed light on）」のに貢献しました。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_take_for_granted_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "take for granted",
    "options": [
      "〜を当然のことと思う、〜のありがたみを忘れる",
      "〜を特別に感謝する、称賛する",
      "〜を一時的に借用する",
      "〜を完全に否定する"
    ],
    "correct": "〜を当然のことと思う、〜のありがたみを忘れる",
    "meaning": "〜を当然のことと思う、〜のありがたみを忘れる",
    "sentences": [
      {
        "en": "We often take clean drinking water for granted until a severe drought occurs.",
        "ja": "私たちは、深刻な干ばつが発生するまで、きれいな飲料水を当然のもの（ありがたみを忘れた存在）と思いがちである。"
      }
    ],
    "hint": {
      "en": "To fail to appreciate something because you are so used to it.",
      "ja": "水や空気のように、そこにあるのが当たり前すぎて「当然のことと思う、ありがたみを忘れる」という意味の動詞表現です。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】〜を当然のことと思う、〜のありがたみを忘れる\n【例文】We often take clean drinking water for granted until a severe drought occurs.\n【訳】私たちは、深刻な干ばつが発生するまで、きれいな飲料水を当然のもの（ありがたみを忘れた存在）と思いがちである。\n\n💡【プロのアドバイス】\n'take something for granted' の形で使われます。空気や両親のサポートなど、「無条件でそこにあるべきものと錯覚し、感謝を忘れてしまっている」という道徳的・社会論評的な長文で頻出するイディオムです。",
    "advice": {
      "mika": {
        "en": "Hi! When your parents cook dinner for you every day, and you forget to say thank you—you are taking their kindness for granted! Don't do that!",
        "ja": "こんにちは！毎日ご飯を作ってもらったり、電気が通っていたり。当たり前すぎて感謝を忘れちゃっている『甘え』の状態を表す言葉ね！"
      },
      "haruka": {
        "en": "Hello everyone. Citizens in developed democracies sometimes take their political liberties for granted, leading to low voter turnout and systemic institutional decay.",
        "ja": "皆さんこんにちは。先進国の民主主義国家の市民は、自分たちの政治的自由を「当然のもの（take for granted）」と考えがちであり、これが投票率の低下や制度の崩壊を招くことがあります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_wash_ones_hands_of_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "wash one's hands of",
    "options": [
      "〜から手を引く、〜との関係を絶つ、〜の責任を逃れる",
      "〜の手を清潔に石鹸で洗う",
      "〜を熱心に支援する、手助けする",
      "〜を新しく開始する、立ち上げる"
    ],
    "correct": "〜から手を引く、〜との関係を絶つ、〜の責任を逃れる",
    "meaning": "〜から手を引く、〜との関係を絶つ、〜の責任を逃れる",
    "sentences": [
      {
        "en": "After the project failed repeatedly, the investor decided to wash his hands of the entire venture.",
        "ja": "プロジェクトが何度も失敗した後、投資家はそのベンチャー事業全体から手を引く（関係を絶つ）ことを決めた。"
      }
    ],
    "hint": {
      "en": "To refuse to have anything more to do with someone or something; renounce responsibility.",
      "ja": "厄介な問題や事業から「手を引く、関係を完全に絶って責任から逃れる」という意味の動詞表現です。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】〜から手を引く、〜との関係を絶つ、〜の責任を逃れる\n【例文】After the project failed repeatedly, the investor decided to wash his hands of the entire venture.\n【訳】プロジェクトが何度も失敗した後、投資家はそのベンチャー事業全体から手を引く（関係を絶つ）ことを決めた。\n\n💡【プロのアドバイス】\n新約聖書の中で、ローマ総督ピラトがキリストの処刑責任から逃れるために、群衆の前で「手を洗った」という故事に由来する非常に有名なイディオムです。「私はもうこの件に関係ない」と一方的に関係を打ち切るニュアンスです。",
    "advice": {
      "mika": {
        "en": "Hi! When a group project becomes a total disaster, and you say 'I'm out, do whatever you want'—you are washing your hands of it!",
        "ja": "こんにちは！トラブルばかりの厄介事から『私はもう抜けます！知りません！』とスッと「手を引いて」おさらばする状態よ！"
      },
      "haruka": {
        "en": "Hello. In corporate mergers and acquisitions, parent firms will wash their hands of unprofitable subsidiaries to safeguard their own balance sheet integrity.",
        "ja": "皆さんこんにちは。企業の合併・買収（M&A）において、親会社は自らの貸借対照表の健全性を守るため、不採算子会社から「手を引く（wash their hands of）」決断を下します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_yield_to_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "yield to",
    "options": [
      "〜に屈する、屈服する、〜に道を譲る",
      "〜を生産する、もたらす",
      "〜を頑なに拒絶する、抵抗する",
      "〜を一時的に保留する"
    ],
    "correct": "〜に屈する、屈服する、〜に道を譲る",
    "meaning": "〜に屈する、屈服する、〜に道を譲る",
    "sentences": [
      {
        "en": "Under intense public pressure, the government was forced to yield to the protesters' demands.",
        "ja": "激しい大衆の圧力の下で、政府は抗議者たちの要求に屈する（道を譲る）ことを余儀なくされた。"
      }
    ],
    "hint": {
      "en": "To give in or surrender to someone or something.",
      "ja": "圧力や誘惑に対して「屈する、屈服する、従う」という意味の動詞表現です。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】〜に屈する、屈服する、〜に道を譲る\n【例文】Under intense public pressure, the government was forced to yield to the protesters' demands.\n【訳】激しい大衆の圧力の下で、政府は抗議者たちの要求に屈する（道を譲る）ことを余儀なくされた。\n\n💡【プロのアドバイス】\n'yield' 自体には「利益を産出する」という意味もありますが、'yield to [名詞]' の形で使われると「〜に屈する、降伏する」という意味になります。道路標識の 'YIELD'（前方優先道路につき道を譲れ）でもお馴染みです。",
    "advice": {
      "mika": {
        "en": "Hi! When you are on a diet, but you see a delicious chocolate cake and eat it—you are yielding to temptation! So relatable!",
        "ja": "こんにちは！ダイエット中なのに、美味しそうなケーキの誘惑に『負けちゃった…』となるのも 'yield to temptation'（誘惑に負ける）よ！親しみやすい表現ね！"
      },
      "haruka": {
        "en": "Hello everyone. A nation that yields to aggressive military posturing by an autocratic neighbor risks losing its sovereignty, necessitating a strong, credible defense deterrence.",
        "ja": "皆さんこんにちは。独裁的な隣国の侵略的な軍事威嚇に「屈する（yield to）」国家は、主権を失うリスクを伴うため、強力で信頼性の高い防衛抑止力が必要です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_zero_in_on_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "zero in on",
    "options": [
      "〜に照準を合わせる、〜に焦点を合わせる、〜を厳しく標的にする",
      "〜を完全に無視する、スルーする",
      "〜の数値をゼロにリセットする",
      "〜を穏やかに慰める"
    ],
    "correct": "〜に照準を合わせる、〜に焦点を合わせる、〜を厳しく標的にする",
    "meaning": "〜に照準を合わせる、〜に焦点を合わせる、〜を厳しく標的にする",
    "sentences": [
      {
        "en": "The marketing team decided to zero in on the demographic of young urban professionals.",
        "ja": "マーケティングチームは、都市部の若手ビジネスプロフェッショナルという層に照準（焦点）を合わせることを決めた。"
      }
    ],
    "hint": {
      "en": "To focus all attention or aim a weapon directly at someone or something.",
      "ja": "カメラや銃の照準を合わせるように、注意やターゲットを「〜に焦点を合わせる、ピンポイントで狙い撃ちする」という意味の動詞表現です。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】〜に照準を合わせる、〜に焦点を合わせる、〜を厳しく標的にする\n【例文】The marketing team decided to zero in on the demographic of young urban professionals.\n【訳】マーケティングチームは、都市部の若手ビジネスプロフェッショナルという層に照準（焦点）を合わせることを決めた。\n\n💡【プロのアドバイス】\nもともとは軍事用語で、大砲や銃のスコープの目盛りを「ゼロ（標的のど真ん中）」に合わせることに由来します。ビジネスにおいて「特定の市場や課題をピンポイントで狙い撃ちにして集中する」というポジティブな意味で頻出します。",
    "advice": {
      "mika": {
        "en": "Hi! Think of a sniper zoom lens locking onto a target! In business, you zero in on a problem to solve it fast!",
        "ja": "こんにちは！カメラの望遠レンズでターゲットのど真ん中にフォーカスを合わせるイメージ！無駄を省いてそこに「一点集中する」時に使おう！"
      },
      "haruka": {
        "en": "Hello. During database query optimization, security software must zero in on suspicious traffic spikes to prevent Distributed Denial of Service (DDoS) attempts from compromising servers.",
        "ja": "皆さんこんにちは。データベースのクエリ最適化において、セキュリティソフトウェアは、サーバーがDDoS攻撃によって停止するのを防ぐため、不審な通信スパイクに「焦点を合わせ（zero in on）」なければなりません。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_add_insult_to_injury_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "add insult to injury",
    "options": [
      "（悪い状況に）さらに追い打ちをかける、さらに状況を悪化させる",
      "〜に丁寧に怪我の治療を施す",
      "〜を公に称賛して励ます",
      "〜の損失を法的に補償する"
    ],
    "correct": "さらに追い打ちをかける",
    "meaning": "（悪い状況に）さらに追い打ちをかける、さらに状況を悪化させる",
    "sentences": [
      {
        "en": "First, my car broke down in the rain, and then, to add insult to injury, I received a parking ticket.",
        "ja": "まず、雨の中で車が故障し、その後、追い打ちをかけることに（さらに悪いことには）、駐車違反の切符を切られた。"
      }
    ],
    "hint": {
      "en": "To make a bad situation even worse by acting in a way that is humiliating or damaging.",
      "ja": "すでに十分ひどい怪我（injury）をしている状況に、さらに侮辱（insult）を上乗せして「踏んだり蹴ったりにする、追い打ちをかける」という意味のイディオムです。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】（悪い状況に）さらに追い打ちをかける、さらに状況を悪化させる\n【例文】First, my car broke down in the rain, and then, to add insult to injury, I received a parking ticket.\n【訳】まず、雨の中で車が故障し、その後、追い打ちをかけることに（さらに悪いことには）、駐車違反の切符を切られた。\n\n💡【プロのアドバイス】\nイソップ童話に由来する英語の非常に代表的なことわざ・イディオムです。「泣きっ面に蜂」や「弱り目に祟り目」の完璧な英語表現として、エッセイや日常会話で多用されます。",
    "advice": {
      "mika": {
        "en": "Hi! Getting hurt is bad enough, but then someone laughs at you! That is adding insult to injury! Total disaster!",
        "ja": "こんにちは！ただでさえ雨で車が壊れて泣きそうなのに、さらに違反切符まで切られるなんて…まさに「泣きっ面に蜂」！踏んだり蹴ったりの悲惨な状況ね！"
      },
      "haruka": {
        "en": "Hello everyone. In corporate disputes, laying off employees without providing severance pay, and then attempting to sue them for non-compete violations, will only add insult to injury and ruin the firm's reputation.",
        "ja": "皆さんこんにちは。企業の労使紛争において、退職金を支払わずに従業員を解雇し、さらに競業避止義務違反で訴えようとすることは、状況に「追い打ちをかける（add insult to injury）」だけであり、企業の評判を失墜させます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_bark_up_the_wrong_tree_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "bark up the wrong tree",
    "options": [
      "見当違いのことをする、お門違いの非難をする",
      "正しい解決策をピンポイントで見つける",
      "木に登って大声で叫ぶ",
      "〜を全面的に支援する"
    ],
    "correct": "見当違いのことをする、お門違いの非難をする",
    "meaning": "見当違いのことをする、お門違いの非難をする",
    "sentences": [
      {
        "en": "If you think I was the one who leaked the secret, you are barking up the wrong tree.",
        "ja": "もし私が秘密を漏らした張本人だと思っているなら、あなたは見当違いのことをしている（お門違いもいいところだ）。"
      }
    ],
    "hint": {
      "en": "To pursue a line of thought or course of action that is misguided or incorrect.",
      "ja": "猟犬が獲物のいない別の木に向かって大声で吠えている様子から、人に対して「見当違いの非難をする、お門違いの追及をする」という意味のイディオムです。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】見当違いのことをする、お門違いの非難をする\n【例文】If you think I was the one who leaked the secret, you are barking up the wrong tree.\n【訳】もし私が秘密を漏らした張本人だと思っているなら、あなたは見当違いのことをしている（お門違いもいいところだ）。\n\n💡【プロのアドバイス】\nアメリカの狩猟文化（猟犬がリスなどを追いかける際、獲物がすでに別の木に移ったのを知らずに元の木に吠え続ける様子）に由来します。疑う相手や解決のアプローチが「根本的にズレている」と指摘する際の定番フレーズです。",
    "advice": {
      "mika": {
        "en": "Hi! The dog is barking at a tree, but the cat is already on a different tree! The dog is barking up the wrong tree! So silly!",
        "ja": "こんにちは！犯人じゃない無実の私を疑うなんて、吠える木を間違えているわよ！という『見当違い』を指摘する時に超大活躍のイディオムよ！"
      },
      "haruka": {
        "en": "Hello. In forensic investigations, focusing solely on the immediate administrative staff while ignoring the executive board means detectives are barking up the wrong tree regarding systemic corruption.",
        "ja": "皆さんこんにちは。汚職捜査において、役員会を無視して一般事務スタッフばかりを捜査することは、組織的腐敗の解明において捜査官たちが「見当違いの追及をしている（barking up the wrong tree）」ことを意味します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_bite_the_bullet_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "bite the bullet",
    "options": [
      "意を決して困難に立ち向かう、腹を括る、痛みをこらえる",
      "〜を口に含んで味見する",
      "〜に卑怯にも背を向けて逃げ出す",
      "〜を怒りのあまり粉々に破壊する"
    ],
    "correct": "意を決して困難に立ち向かう、腹を括る、痛みをこらえる",
    "meaning": "意を決して困難に立ち向かう、腹を括る、痛みをこらえる",
    "sentences": [
      {
        "en": "With fuel costs rising rapidly, the airline had to bite the bullet and raise ticket prices.",
        "ja": "燃料費が急速に高騰する中、航空会社は意を決して困難に立ち向かい（腹を括って）、チケットの価格を引き上げざるを得なかった。"
      }
    ],
    "hint": {
      "en": "To face a difficult or unpleasant situation with courage and stoicism.",
      "ja": "麻酔なしの手術の際に鉛弾を噛んで痛みに耐えた戦場の故事から、嫌な決断や困難に対して「意を決して立ち向かう、腹を括る」という意味のイディオムです。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】意を決して困難に立ち向かう、腹を括る、痛みをこらえる\n【例文】With fuel costs rising rapidly, the airline had to bite the bullet and raise ticket prices.\n【訳】燃料費が急速に高騰する中、航空会社は意を決して困難に立ち向かい（腹を括って）、チケットの価格を引き上げざるを得なかった。\n\n💡【プロのアドバイス】\n昔の戦争で、麻酔薬が不足していた時代に負傷兵に手術を受けさせる際、痛みをこらえるために金属の銃弾（bullet）を「噛ませた（bite）」ことに由来します。「どれほど嫌で苦しくても、避けては通れない辛い決断を実行する」という非常に力強いフレーズです。",
    "advice": {
      "mika": {
        "en": "Hi! When you have a massive toothache and you are terrified of the dentist, but you finally go—you are biting the bullet!",
        "ja": "こんにちは！歯医者が怖くて嫌だけど、意を決して予約して治療に行くような『恐怖や嫌なことに腹を括って耐え抜く』アクションよ！強烈な語源ね！"
      },
      "haruka": {
        "en": "Hello everyone. During severe market contractions, central banks must bite the bullet and raise interest rates to suppress inflation, even if it induces temporary economic pain for citizens.",
        "ja": "皆さんこんにちは。深刻な市場収縮期において、中央銀行は、たとえ市民に一時的な痛みを強いることになっても、インフレを抑えるために「腹を括って（bite the bullet）」金利を引き上げなければなりません。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_burn_the_midnight_oil_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "burn the midnight oil",
    "options": [
      "夜遅くまで勉強する、夜なべして働く",
      "〜にガソリンを注いで火をつける",
      "〜を完全に無駄遣いする",
      "早寝早起きをして健康的に暮らす"
    ],
    "correct": "夜遅くまで勉強する、夜なべして働く",
    "meaning": "夜遅くまで勉強する、夜なべして働く",
    "sentences": [
      {
        "en": "She had to burn the midnight oil for a week to prepare for the rigorous bar exam.",
        "ja": "彼女は、過酷な司法試験の準備のために、1週間夜遅くまで猛勉強（夜なべ）しなければならなかった。"
      }
    ],
    "hint": {
      "en": "To read or work late into the night, referring to the oil in a lamp.",
      "ja": "ランプのオイルを燃やして、深夜まで「仕事や猛勉強を夜遅くまで行う、夜なべする」という意味のイディオムです。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】夜遅くまで勉強する、夜なべして働く\n【例文】She had to burn the midnight oil for a week to prepare for the rigorous bar exam.\n【訳】彼女は、過酷な司法試験の準備のために、1週間夜遅くまで猛勉強（夜なべ）しなければならなかった。\n\n💡【プロのアドバイス】\n電気がない時代に、夜間にランプの油（oil）を燃やして勉学に励んだことに由来します。試験前の受験生や、締め切り前のプログラマーなどの「深夜のハードワーク」を表現する定番フレーズです。",
    "advice": {
      "mika": {
        "en": "Hi! Studying for Eiken 1 until 3 AM? You are definitely burning the midnight oil! Make sure to get some sleep too!",
        "ja": "こんにちは！深夜の2時や3時まで目をこすりながら頑張って勉強している、まさにあなたのその尊い努力を称賛する言葉よ！"
      },
      "haruka": {
        "en": "Hello. In software development startups, engineering teams frequently burn the midnight oil before a major product launch, though sustained sleep deprivation risks reducing long-term code quality.",
        "ja": "皆さんこんにちは。ソフトウェア開発のスタートアップにおいて、開発チームは製品リリースの前に「夜遅くまで働く（burn the midnight oil）」ことが多々ありますが、持続的な睡眠不足は長期的なコード品質を下げるリスクがあります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_cry_over_spilt_milk_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "cry over spilt milk",
    "options": [
      "覆水盆に返らず、済んだことを悔やむ（通例否定文で用いる）",
      "〜に丁寧にミルクを注ぐ",
      "〜を子供のように激しく泣きわめいて非難する",
      "〜の損失を法的に保障する"
    ],
    "correct": "覆水盆に返らず、済んだことを悔やむ（通例否定文で用いる）",
    "meaning": "覆水盆に返らず、済んだことを悔やむ（通例否定文で用いる）",
    "sentences": [
      {
        "en": "The investment was already lost, and there was no use trying to cry over spilt milk.",
        "ja": "投資した資金はすでに失われており、済んでしまったことを悔やんでも（覆水盆に返らずで）仕方がなかった。"
      }
    ],
    "hint": {
      "en": "To express regret about something that has already happened and cannot be changed (usually: 'no use crying over spilt milk').",
      "ja": "こぼれてしまったミルク（spilt milk）を前にして泣いても戻らないことから、「済んでしまったことを悔やむ」という意味で、通例「悔やんでも仕方がない（no use ...ing）」という否定文で使われます。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】覆水盆に返らず、済んだことを悔やむ（通例否定文で用いる）\n【例文】The investment was already lost, and there was no use trying to cry over spilt milk.\n【訳】投資した資金はすでに失われており、済んでしまったことを悔やんでも（覆水盆に返らずで）仕方がなかった。\n\n💡【プロのアドバイス】\n英語の最も有名なことわざの一つで、日本語の「覆水盆に返らず」の完璧な対訳です。'It is no use crying over spilt milk.' という定型フレーズの形で丸ごとインプットしてください。",
    "advice": {
      "mika": {
        "en": "Hi! You dropped the glass, and the milk is all over the floor! Crying won't put the milk back in the cup! So just clean it and move on!",
        "ja": "こんにちは！床にこぼれた牛乳を見てオロオロ泣いても、コップには戻らないわよね！『終わったことはグチグチ言わずに、次に行こう！』というポジティブな切り替えの言葉よ！"
      },
      "haruka": {
        "en": "Hello everyone. In risk management, Dwelling on past financial losses is highly counterproductive. Instead of crying over spilt milk, companies must conduct a rigorous post-mortem analysis to prevent identical failures.",
        "ja": "皆さんこんにちは。リスク管理において、過去の金銭的損失に執着することは極めて逆効果です。済んだことを悔やむ（cry over spilt milk）のではなく、企業は原因分析を行い、同種の失敗を防ぐべきです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_hit_the_nail_on_the_head_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "hit the nail on the head",
    "options": [
      "核心を突く、まさにその通りだと言う、的を射る",
      "金槌で指を誤って叩く",
      "〜を完全に的外れな方向に誘導する",
      "〜を力ずくで降伏させる"
    ],
    "correct": "核心を突く、まさにその通りだと言う、的を射る",
    "meaning": "核心を突く、まさにその通りだと言う、的を射る",
    "sentences": [
      {
        "en": "Your analysis of our current financial trouble really managed to hit the nail on the head.",
        "ja": "私たちの現在の財政難に対するあなたの分析は、実に見事に核心を突いていた（的を射ていた）。"
      }
    ],
    "hint": {
      "en": "To describe exactly what is causing a situation or problem.",
      "ja": "釘の頭（nail head）をハンマーでピンポイントで叩くイメージから、「まさに核心を突く、的を射る、本質を見事に言い当てる」という意味のイディオムです。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】核心を突く、まさにその通りだと言う、的を射る\n【例文】Your analysis of our current financial trouble really managed to hit the nail on the head.\n【訳】私たちの現在の財政難に対するあなたの分析は、実に見事に核心を突いていた（的を射ていた）。\n\n💡【プロのアドバイス】\n英語の超頻出会話・文章表現です。会議や議論の場で、誰かの意見が極めて的確で「まさにその通りだ！」と絶賛する際に多用される非常にスマートなフレーズです。",
    "advice": {
      "mika": {
        "en": "Hi! When you hit a nail perfectly on the top, it goes straight in! Your perfect comment is just like that perfect hammer strike!",
        "ja": "こんにちは！釘の頭の真ん中をトンと叩けば、綺麗に刺さるわよね！そのくらい『言うことがズバッと的確で核心を捉えている』時の褒め言葉よ！"
      },
      "haruka": {
        "en": "Hello. In consulting, a skilled analyst must quickly hit the nail on the head regarding the client's operational bottleneck to secure their professional confidence.",
        "ja": "皆さんこんにちは。コンサルタント業務において、有能なアナリストは、顧客の業務上のボトルネックを素早く「見事に言い当て（hit the nail on the head）」、プロとしての信頼を獲得しなければなりません。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_jump_on_the_bandwagon_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "jump on the bandwagon",
    "options": [
      "時流に乗る、勝ち馬に乗る、流行に乗っかる",
      "〜に強く抗議して反対する",
      "〜の音楽隊の馬車から飛び降りる",
      "〜の競争から自らリタイアする"
    ],
    "correct": "時流に乗る、勝ち馬に乗る、流行に乗っかる",
    "meaning": "時流に乗る、勝ち馬に乗る、流行に乗っかる",
    "sentences": [
      {
        "en": "Many companies are eager to jump on the bandwagon of artificial intelligence investment.",
        "ja": "多くの企業が、人工知能（AI）投資の時流に乗りたがっている（流行に乗っかろうとしている）。"
      }
    ],
    "hint": {
      "en": "To join a popular trend or activity to share in its success.",
      "ja": "パレードの先頭を走る「楽隊車（bandwagon）」に飛び乗るイメージから、人気や成功にあやかって「流行に乗っかる、時流に乗る、勝ち馬に乗る」という意味のイディオムです。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】時流に乗る、勝ち馬に乗る、流行に乗っかる\n【例文】Many companies are eager to jump on the bandwagon of artificial intelligence investment.\n【訳】多くの企業が、人工知能（AI）投資の時流に乗りたがっている（流行に乗っかろうとしている）。\n\n💡【プロのアドバイス】\n19世紀のアメリカの大統領選挙キャンペーンで、候補者が賑やかな楽隊の馬車（bandwagon）を走らせ、支持者がそれに飛び乗ったという政治の故事に由来します。流行や勝ち馬に「便乗する」という、やや便乗主義的なニュアンスを含みます。",
    "advice": {
      "mika": {
        "en": "Hi! When a new social media app or fashion trend becomes super popular, and everyone starts using it—they are jumping on the bandwagon!",
        "ja": "こんにちは！タピオカや新しいSNSの流行みたいに、世間で大流行しているブームに『私も私も！』と便便乗するお祭り状態ね！"
      },
      "haruka": {
        "en": "Hello everyone. In behavioral economics, this bandwagon effect explains how speculative bubbles form in financial markets, as investors jump on the bandwagon without assessing fundamental asset values.",
        "ja": "皆さんこんにちは。行動経済学において、この「便乗効果（bandwagon effect）」は、投資家が資産の本質的価値を評価せずにブームに乗る（jump on the bandwagon）ことで、金融市場に投機バブルが形成される仕組みを説明しています。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_let_the_cat_out_of_the_bag_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "let the cat out of the bag",
    "options": [
      "（うっかり）秘密を漏らす、ばらす",
      "〜に新しくペットの猫を飼ってあげる",
      "〜を完全に放免する、許す",
      "〜を頑なに隠し通す"
    ],
    "correct": "（うっかり）秘密を漏らす、ばらす",
    "meaning": "（うっかり）秘密を漏らす、ばらす",
    "sentences": [
      {
        "en": "It was supposed to be a surprise party, but my brother let the cat out of the bag.",
        "ja": "サプライズパーティーになるはずだったのだが、私の弟がうっかり秘密を漏らして（ばらして）しまった。"
      }
    ],
    "hint": {
      "en": "To reveal a secret, especially accidentally.",
      "ja": "かつての市場詐欺で、高価な豚の代わりに袋に隠していた猫が飛び出して嘘がばれた故事から、「（うっかり）秘密を漏らす」という意味のイディオムです。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】（うっかり）秘密を漏らす、ばらす\n【例文】It was supposed to be a surprise party, but my brother let the cat out of the bag.\n【訳】サプライズパーティーになるはずだったのだが、私の弟がうっかり秘密を漏らして（ばらして）しまった。\n\n💡【プロのアドバイス】\nサプライズ計画やビジネス上の極秘取引などを「うっかり漏洩してしまう」場面の定番のカジュアル表現です。'spill the beans' と非常に似ています。",
    "advice": {
      "mika": {
        "en": "Hi! The secret cat jumped out of the bag! Now everyone knows the truth! Oh no, the surprise is ruined!",
        "ja": "こんにちは！袋に隠してあったネコがぴょんと飛び出しちゃった！うっかり喋って秘密を台無しにしちゃったシチュエーションね！"
      },
      "haruka": {
        "en": "Hello. In commercial intellectual property management, letting the cat out of the bag regarding an unpatented algorithm before filing can legally invalidate the application under novelty requirements.",
        "ja": "皆さんこんにちは。商業的な知的財産管理において、出願前に特許未取得のアルゴリズムに関する秘密を漏らす（let the cat out of the bag）ことは、新規性要件に抵触し、法的に出願が無効になるリスクを伴います。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_once_in_a_blue_moon_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "once in a blue moon",
    "options": [
      "ごく稀に、めったに〜ない",
      "毎月定期的に",
      "天体観測の夜に",
      "一生に一度だけ"
    ],
    "correct": "ごく稀に、めったに〜ない",
    "meaning": "ごく稀に、めったに〜ない",
    "sentences": [
      {
        "en": "Because they live in different countries, they only see each other once in a blue moon.",
        "ja": "彼らは異なる国に住んでいるため、ごく稀にしかお互いに会うことができない。"
      }
    ],
    "hint": {
      "en": "Very rarely; almost never.",
      "ja": "1ヶ月の間に2回満月がある「ブルームーン」という天体現象が極めて珍しいことから、「ごく稀に、めったに〜ない」という意味のイディオムです。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】ごく稀に、めったに〜ない\n【例文】Because they live in different countries, they only see each other once in a blue moon.\n【訳】彼らは異なる国に住んでいるため、ごく稀にしかお互いに会うことができない。\n\n💡【プロのアドバイス】\n'very rarely' や 'seldom' の非常に詩的で美しい口語・文章表現です。天文学的にブルームーン（青い月ではなく、2回目の満月）は2〜3年に一度しか発生しないため、「滅多にない」の代名詞となりました。",
    "advice": {
      "mika": {
        "en": "Hi! Have you ever seen a blue moon? Probably not, because it is super rare! So 'once in a blue moon' means almost never!",
        "ja": "こんにちは！空にきれいで珍しい『青い月』が昇るくらい、滅多に起こらない超ウルトラレアな頻度を表すロマンチックな英語よ！"
      },
      "haruka": {
        "en": "Hello everyone. In actuarial science, catastrophic events of natural disasters are modeled as tail-risk occurrences that happen once in a blue moon, yet insurance firms must carry enough liquidity to survive them.",
        "ja": "皆さんこんにちは。保険数理科学において、巨大な自然災害などの壊滅的イベントは「ごく稀に（once in a blue moon）」しか起こらないテールリスクとしてモデル化されますが、保険会社はそれを乗り切るための十分な流動性を保持しなければなりません。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_spill_the_beans_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "spill the beans",
    "options": [
      "秘密を漏らす、ばらす、白状する",
      "〜に丁寧にコーヒー豆を挽く",
      "〜を完全に台無しにする、失敗する",
      "〜の損失を金銭的に補償する"
    ],
    "correct": "秘密を漏らす、ばらす、白状する",
    "meaning": "秘密を漏らす、ばらす、白状する",
    "sentences": [
      {
        "en": "We wanted to surprise her, but John went ahead and spilled the beans.",
        "ja": "私たちは彼女を驚かせたかった（サプライズにしたかった）のだが、ジョンが先走って秘密を漏らして（ばらして）しまった。"
      }
    ],
    "hint": {
      "en": "To reveal secret information, especially unintentionally or prematurely.",
      "ja": "古代ギリシャの投票で使われた豆（beans）の袋がひっくり返って結果が事前に漏れた故事から、「秘密を漏らす、ばらす」という意味のイディオムです。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】秘密を漏らす、ばらす、白状する\n【例文】We wanted to surprise her, but John went ahead and spilled the beans.\n【訳】私たちは彼女を驚かせたかった（サプライズにしたかった）のだが、ジョンが先走って秘密を漏らして（ばらして）しまった。\n\n💡【プロのアドバイス】\n'let the cat out of the bag' の完全な同義語です。特に極秘情報やサプライズ計画をフライングして喋ってしまい、「台無しにする」という非常に生き生きとした表現です。",
    "advice": {
      "mika": {
        "en": "Hi! You tipped over the jar and all the beans spilled on the table! The secret is out, no more hiding!",
        "ja": "こんにちは！秘密という名の『豆（beans）』をテーブルにガラガラとこぼしちゃった！サプライズが台無しになった時にジョンを叱るセリフね！"
      },
      "haruka": {
        "en": "Hello. In legislative investigations, a critical witness who decides to spill the beans to the prosecutor in exchange for immunity is the primary driver of successful white-collar crime convictions.",
        "ja": "皆さんこんにちは。議会調査において、免責と引き換えに検察官に「秘密を白状する（spill the beans）」と決断した極めて重要な目撃者は、ホワイトカラー犯罪の有罪判決を勝ち取るための最大の原動力となります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_take_with_a_grain_of_salt_21",
    "type": "word",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 必須単語",
    "question": "take with a grain of salt",
    "options": [
      "〜を話半分に聞く、〜を鵜呑みにしない、割り引いて聞く",
      "〜にひとつまみの塩を振って食べる",
      "〜を100%全面的に信頼する",
      "〜を頑なに拒絶する"
    ],
    "correct": "〜を話半分に聞く、〜を鵜呑みにしない、割り引いて聞く",
    "meaning": "〜を話半分に聞く、〜を鵜呑みにしない、割り引いて聞く",
    "sentences": [
      {
        "en": "You should take his grand promises with a grain of salt; he rarely follows through.",
        "ja": "彼の壮大な約束は話半分に聞いて（鵜呑みにしないように）おくべきだ。彼はめったに実行しない。"
      }
    ],
    "hint": {
      "en": "To view something with skepticism or not interpret it literally.",
      "ja": "解毒用の「塩ひとつまみ（grain of salt）」と一緒に飲み込む故事から、大げさな話を「話半分に聞く、鵜呑みにしない」という意味のイディオムです。"
    },
    "explanation": "【品詞】idiom (熟語)\n【意味】〜を話半分に聞く、〜を鵜呑みにしない、割り引いて聞く\n【例文】You should take his grand promises with a grain of salt; he rarely follows through.\n【訳】彼の壮大な約束は話半分に聞いて（鵜呑みにしないように）おくべきだ。彼はめったに実行しない。\n\n💡【プロのアドバイス】\n'take/receive something with a pinch/grain of salt' の形で広く使われます。「毒を中和するために塩を足して飲む」というラテン語の歴史的な言葉に由来し、誇張された情報やゴシップを「疑いの目を持ちながら割引して受け止める」というクリティカルシンキングの必須表現です。",
    "advice": {
      "mika": {
        "en": "Hi! When a salesman or bragging friend says something too good to be true, put a little salt on that story and doubt it!",
        "ja": "こんにちは！『絶対儲かるよ！』なんていう大げさなセールストークは、ひとつまみの塩を足して『眉唾もの』として割り引いて聞くのが賢い生き方よ！"
      },
      "haruka": {
        "en": "Hello everyone. In the age of digital misinformation, consumers must learn to take viral social media claims with a grain of salt, cross-referencing facts before sharing.",
        "ja": "皆さんこんにちは。デジタルの誤情報の時代において、消費者はバイラル化したSNS上の主張を「話半分に受け止め（take with a grain of salt）」、拡散する前に事実を確認することを学ばねばなりません。"
      }
    }
  }
];

// 短文空所補充 (Fill-in) 用 25問
const newFillInQuestions = [
  {
    "id": "eiken_1_fill_in_bear_fruit_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "We are confident that our long-term marketing strategy will eventually _______ and boost sales.",
    "options": ["bear fruit", "bring to light", "call into question", "fall short of"],
    "correct": "bear fruit",
    "meaning": "実を結ぶ、成果を上げる、成功する",
    "sentences": [
      {
        "en": "We are confident that our long-term marketing strategy will eventually bear fruit and boost sales.",
        "ja": "私たちは、長期的なマーケティング戦略が最終的には実を結び（成果を上げ）、売上を伸ばすことになると確信している。"
      }
    ],
    "hint": {
      "en": "The missing idiom means to succeed or yield positive results ('and boost sales') after executing a 'long-term strategy'.",
      "ja": "「長期的なマーケティング戦略（long-term marketing strategy）」が、最終的に「売上を向上させる（boost sales）」という素晴らしい結果や成功を「実らせる、成果を上げる」という文脈です。"
    },
    "explanation": "【正解】bear fruit\n\n【日本語解説】\n「長期にわたる努力やマーケティング戦略が、最終的に『実を結び／成果を上げ（bear fruit）』、会社の利益を増大させる」という、事業の成功や目標達成に関する完璧な文脈です。\n\n【英語解説】\n'Bear fruit' is correct as the idiom representing successful outputs or productive returns from a long-term investment or labor.",
    "advice": {
      "mika": {
        "en": "Hi! Success takes time! A good strategy will eventually grow big and bear fruit! Have patience!",
        "ja": "こんにちは！何ヶ月も辛抱強く取り組んできた戦略が、ついに実って『売上アップ』という美味しい結果をもたらす、ビジネスハッピーの瞬間ね！"
      },
      "haruka": {
        "en": "Hello. In microeconomics, corporate investments in intellectual property require a gestation period before they bear fruit. Analytical models often factor in this delay to estimate future cash flow values.",
        "ja": "皆さんこんにちは。ミクロ経済学において、企業の知的財産への投資は、それが実を結ぶ（bear fruit）までに一定の潜伏期間を要します。分析モデルはしばしば、将来のキャッシュフロー価値を推計するためにこのタイムラグを考慮します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_bring_to_light_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "A thorough audit of the account books helped to _______ the embezzlement scheme.",
    "options": ["bring to light", "call into question", "fall short of", "give rise to"],
    "correct": "bring to light",
    "meaning": "〜を明るみに出す、暴露する、公表する",
    "sentences": [
      {
        "en": "A thorough audit of the account books helped to bring the embezzlement scheme to light.",
        "ja": "帳簿の徹底的な監査が、横領計画を明るみに出す（解明する）のに役立った。"
      }
    ],
    "hint": {
      "en": "The missing idiom means to reveal or expose a hidden illegal activity ('embezzlement scheme') through a 'thorough audit'.",
      "ja": "「帳簿の徹底的な監査（thorough audit of the account books）」によって、隠されていた闇の「横領計画（embezzlement scheme）」を世間の「明るみに出す、暴き出す」というイディオムが入ります。"
    },
    "explanation": "【正解】bring to light\n\n【日本語解説】\n「会計監査によって、水面下で行われていた悪質な横領スキームが『明るみに出された（brought to light）』」という、不正会計事件や内部調査に関する極めて格式高い定番の文脈です。\n\n【英語解説】\n'Bring to light' is correct because the audit served to discover and reveal highly confidential and illegal transactions.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the structure: 'bring [the scheme] to light'. The word 'light' at the very end of the sentence is your golden clue!",
        "ja": "こんにちは！文の後半にある 'to light' という形と、監査（audit）の組み合わせに注目！暗闇の隠蔽工作に光を当てて「解明する」のよ！"
      },
      "haruka": {
        "en": "Hello everyone. Corporate audit procedures are designed to systematically bring discrepancies to light. Continuous transaction monitoring has largely superseded annual audits, allowing real-time anomaly detection.",
        "ja": "皆さんこんにちは。企業の監査手続きは、不一致を組織的に「明らかにする（bring to light）」よう設計されています。現在、継続的な取引監視が年次監査に取って代わりつつあり、リアルタイムでの異常検出を可能にしています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_call_into_question_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The athlete's positive drug test served to _______ all her previous victories.",
    "options": ["call into question", "fall short of", "give rise to", "keep in check"],
    "correct": "call into question",
    "meaning": "〜に疑問を投げかける、異議を唱える",
    "sentences": [
      {
        "en": "The athlete's positive drug test served to call all her previous victories into question.",
        "ja": "そのアスリートの薬物検査の陽性反応は、彼女の過去のすべての勝利に疑問を投げかける（信頼性を揺るがす）こととなった。"
      }
    ],
    "hint": {
      "en": "The positive drug test makes people doubt the honesty and fairness ('call ... into question') of 'all her previous victories'.",
      "ja": "「薬物検査での陽性反応（positive drug test）」という衝撃事実により、その選手が過去に勝ち取った栄光すべての価値に対して「強い疑問・疑惑を突きつける」という文脈です。"
    },
    "explanation": "【正解】call into question\n\n【日本語解説】\n「アスリートのドーピング発覚（positive drug test）により、彼女の栄光ある過去の全勝利の正当性に重大な『疑問が投げかけられた（called into question）』」という、スポーツ論理や倫理問題に関する超頻出の文脈です。\n\n【英語解説】\n'Call into question' is correct because the drug test cast severe doubts and skepticism over the validity and fairness of her past career achievements.",
    "advice": {
      "mika": {
        "en": "Hi! Doping is a massive scandal! It makes everyone think: 'Wait, did she cheat in the other games too?'—that's calling her victories into question!",
        "ja": "こんにちは！一回の不正発覚によって、『今までのメダルも全部ズルだったの！？』と過去の実績まですべて疑いの目に晒される、非常にドラマチックで悲しいシーンね！"
      },
      "haruka": {
        "en": "Hello. In sports administration, a single doping infraction damages the institutional integrity of the entire league. Regulators must enforce strict retroactive testing to address called-into-question records and restore public faith.",
        "ja": "皆さんこんにちは。スポーツ管理において、たった一度のドーピング違反はリーグ全体の制度的信頼性を損ないます。管理当局は、疑惑を投げかけられた（called-into-question）記録に対処し、公衆の信頼を回復するため、厳格な遡及検査を実行しなければなりません。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_fall_short_of_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "If our customer service efforts _______ the high standards expected, we risk losing clients.",
    "options": ["fall short of", "give rise to", "keep in check", "lay foundation for"],
    "correct": "fall short of",
    "meaning": "〜に達しない、及ばない、不足する",
    "sentences": [
      {
        "en": "If our customer service efforts fall short of the high standards expected, we risk losing clients.",
        "ja": "もし私たちのカスタマーサービスの努力が期待される高い基準に達しない場合、私たちはクライアントを失うリスクを伴う。"
      }
    ],
    "hint": {
      "en": "The missing idiom means failing to reach ('fall short of') the 'high standards expected' by the clients.",
      "ja": "「期待される高い基準（high standards expected）」に、もしサービスの質が「届かない、下回ってしまう」ならば、顧客流出のリスクがある、という経営上の懸念を論じています。"
    },
    "explanation": "【正解】fall short of\n\n【日本語解説】\n「もしカスタマーサービスの品質が、顧客の求める高い水準に『達しない（fall short of）』場合、他社にシェアを奪われる危機がある」という、顧客満足度（CS）や企業経営に関する王道の文脈です。\n\n【英語解説】\n'Fall short of' is the correct idiom here, denoting a failure to meet or reach a specified benchmark of quality or expectation.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the preposition 'of' after the blank: 'fall short of the high standards'. This is the exact grammatical formula you need to memorize!",
        "ja": "こんにちは！空所の後ろにある 'of' と基準（standards）のコンビに注目！`fall short of [基準/期待]` で「〜を下回る、届かない」という形でビジネス英語の超基本よ！"
      },
      "haruka": {
        "en": "Hello everyone. In service operations management, service level agreements (SLAs) legally penalize providers if their performance falls short of agreed metrics, guaranteeing operational reliability for clients.",
        "ja": "皆さんこんにちは。サービス業務管理において、サービス品質合意書（SLA）は、プロバイダーの実績が合意された指標に「達しない（falls short of）」場合、プロバイダーに法的ペナルティを課すことで、クライアントに対する業務の信頼性を担保します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_give_rise_to_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "A sudden shortage of essential resources could _______ widespread social unrest.",
    "options": ["give rise to", "keep in check", "lay foundation for", "make head or tail of"],
    "correct": "give rise to",
    "meaning": "〜を引き起こす、〜の原因となる、〜を生む",
    "sentences": [
      {
        "en": "A sudden shortage of essential resources could give rise to widespread social unrest.",
        "ja": "不可欠な資源の突如たる不足は、広範な社会不安を引き起こす（引き金となる）可能性がある。"
      }
    ],
    "hint": {
      "en": "The missing idiom means to cause or trigger ('give rise to') a severe new situation like 'widespread social unrest'.",
      "ja": "「生活必需資源の突然の不足（sudden shortage of essential resources）」が、結果として「広範な社会の暴動や不安定化（social unrest）」を「誘発する、引き起こす」という因果関係を説明するイディオムが入ります。"
    },
    "explanation": "【正解】give rise to\n\n【日本語解説】\n「食料や原油などの物資の突如たる枯渇が、国中で広範な市民暴動や社会的不安定を『引き起こす／誘発する（give rise to）』」という、地政学リスクや治安崩壊に関する極めて知的な文脈です。\n\n【英語解説】\n'Give rise to' is correct because the resource shortage acts as the direct catalyst that causes or births a state of civil unrest.",
    "advice": {
      "mika": {
        "en": "Hi! Resource shortages are super dangerous! They act as a trigger and give rise to angry riots and chaos in the streets!",
        "ja": "こんにちは！物資不足のパニックが原因となって、恐ろしい暴動やパニックが世の中に『引き起こされる』という、深刻な社会ニュースのフレーズよ！"
      },
      "haruka": {
        "en": "Hello. Sociological models of revolution indicate that food insecurity is a primary variable that gives rise to popular uprisings. When citizens cannot satisfy basic nutritional needs, institutional legitimacy collapses rapidly.",
        "ja": "皆さんこんにちは。革命の社会学モデルは、食料不安が民衆蜂起を「引き起こす（gives rise to）」最も主要な変数であることを示しています。市民が基本的な栄養ニーズを満たせなくなったとき、支配制度の正当性は急速に崩壊します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_keep_in_check_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Ecologists introduced a natural predator to _______ the invasive insect population _______.",
    "options": ["keep ... in check", "lay ... foundation for", "make ... head or tail of", "pave ... the way for"],
    "correct": "keep ... in check",
    "meaning": "〜を制御する、抑制する、抑える",
    "sentences": [
      {
        "en": "Ecologists introduced a natural predator to keep the invasive insect population in check.",
        "ja": "生態学者たちは、外来昆虫の個体数を抑制する（抑え込む）ために、天敵を導入した。"
      }
    ],
    "hint": {
      "en": "The missing phrasal idiom means to control or limit ('keep ... in check') the rapid growth of the 'invasive insect population'.",
      "ja": "「外来種である害虫の個体数の爆発的増加（invasive insect population）」を、天敵（natural predator）の力によって「一定以下にコントロールして抑え込む、抑制する」という表現を探します。"
    },
    "explanation": "【正解】keep ... in check\n\n【日本語解説】\n「生態学者たちが天敵（natural predator）を放つことで、農作物を荒らす外来害虫の急激な繁殖を『抑制した／コントロール下に置いた（keep ... in check）』」という、保全生物学や環境保護に関する完璧な文脈です。\n\n【英語解説】\n'Keep ... in check' is correct because the introduction of a predator limits and controls the spread of the destructive species, keeping it within safe boundaries.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the split blank: 'keep [the insect population] in check'. The two-part structure is your clear signpost!",
        "ja": "こんにちは！空所が二つに分かれていて、間に名詞を挟む `keep [名詞] in check` （〜を制御する・抑える）という文法構造を見事に突いた問題よ！"
      },
      "haruka": {
        "en": "Hello everyone. Biological control programs must be rigorously evaluated before execution. Introducing a non-native predator to keep an invasive pest in check can sometimes backfire, leading to unexpected predation on indigenous species.",
        "ja": "皆さんこんにちは。生物学的防除プログラムは、実行前に厳格に評価されねばなりません。外来害虫を「抑制する（keep in check）」ために別の非在来の天敵を導入することは、時に裏目に出て、在来種への予期せぬ捕食被害を招くことがあるからです。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_lay_foundation_for_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The establishment of a stable government will _______ economic growth in the war-torn nation.",
    "options": ["lay the foundation for", "make head or tail of", "pave the way for", "shed light on"],
    "correct": "lay the foundation for",
    "meaning": "〜の基礎を築く、土台を作る",
    "sentences": [
      {
        "en": "The establishment of a stable government will lay the foundation for economic growth in the war-torn nation.",
        "ja": "安定した政府の樹立は、戦争で引き裂かれた国家における経済成長の基礎を築く（土台を作る）ことになるだろう。"
      }
    ],
    "hint": {
      "en": "The missing idiom means to provide the essential baseline ('lay the foundation for') needed for 'economic growth' to occur.",
      "ja": "「戦争で荒廃した国家（war-torn nation）」において、「安定した政府の樹立（establishment of a stable government）」が、将来の「経済復興・成長」のために不可欠な「強固な土台・基礎を築く」という比喩表現が入ります。"
    },
    "explanation": "【正解】lay the foundation for\n\n【日本語解説】\n「紛争国の復興において、安定政権の樹立が、将来の持続的な経済成長の『基礎を築く／土台を整備する（lay the foundation for）』」という、開発経済学や国際秩序の再建に関する完璧な文脈です。\n\n【英語解説】\n'Lay the foundation for' is correct as the idiom representing the creation of a stable base or prerequisite from which successful progress can grow.",
    "advice": {
      "mika": {
        "en": "Hi! To heal a war-torn country, you need stability first! A stable government is the concrete base that lays the foundation for future wealth!",
        "ja": "こんにちは！戦後の復興ビルを建てるために、まずは政治の安定という『強固なコンクリート土台』を敷く（lay）イメージね！復興ニュースの王道英語よ！"
      },
      "haruka": {
        "en": "Hello. In institutional economics, political stability and the rule of law are verified prerequisites that lay the foundation for long-term private capital investment and systemic market expansion.",
        "ja": "皆さんこんにちは。制度派経済学において、政治的安定と法の支配は、長期的な民間資本投資や持続的市場拡大の「基礎を築く（lay the foundation for）」ための実証された大前提です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_make_head_or_tail_of_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The software's source code was so poorly written that the new developers could not _______ it.",
    "options": ["make head or tail of", "pave the way for", "shed light on", "take for granted"],
    "correct": "make head or tail of",
    "meaning": "〜を理解する、見極める（通例否定文で用いる）",
    "sentences": [
      {
        "en": "The software's source code was so poorly written that the new developers could not make head or tail of it.",
        "ja": "そのソフトウェアのソースコードはあまりにもひどく書かれていたため、新しい開発者たちはそれを全く理解する（見極める）ことができなかった。"
      }
    ],
    "hint": {
      "en": "The developers 'could not' understand ('make head or tail of') the extremely messy 'source code'.",
      "ja": "「ソースコードの書き方があまりにも汚くひどかった（so poorly written）」ため、引き継いだ「新しいプログラマーたち（new developers）」が、何がどうなっているのか「さっぱり理解できなかった、全体像を把握できなかった」という文脈です。"
    },
    "explanation": "【正解】make head or tail of\n\n【日本語解説】\n「前任者の書いたソースコードがスパゲッティ状態だったため、新チームのプログラマーがそれを何一つ『理解・解読することができなかった（could not make head or tail of）』」という、IT開発現場の日常茶飯事的なトラブルの文脈です。\n\n【英語解説】\n'Make head or tail of' is the correct idiom, almost always paired with negative verbs like 'cannot' or 'could not' to show an absolute failure to comprehend confusing information.",
    "advice": {
      "mika": {
        "en": "Hi! Messy code is a nightmare! If it lacks comments and has bugs everywhere, you won't be able to make head or tail of it! I've been there!",
        "ja": "こんにちは！コメントもインデントもぐちゃぐちゃなコードを解読する時の、『もうどこから手を付けたらいいのかさっぱり分からない！』というパニックね！"
      },
      "haruka": {
        "en": "Hello everyone. Legacy systems that lack structural documentation generate high technical debt. When new engineers cannot make head or tail of the existing codebase, refactoring becomes a critical necessity.",
        "ja": "皆さんこんにちは。ドキュメント化されていないレガシーシステムは、高い技術的負債を生み出します。新しい技術者が既存のコードベースを「解読できない（cannot make head or tail of）」場合、リファクタリングが緊急の必須要件となります。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_pave_the_way_for_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "We hope that this diplomatic dialogue will _______ a final peace treaty between the two nations.",
    "options": ["pave the way for", "shed light on", "take for granted", "wash one's hands of"],
    "correct": "pave the way for",
    "meaning": "〜の道を開く、〜を容易にする、〜の基盤を作る",
    "sentences": [
      {
        "en": "We hope that this diplomatic dialogue will pave the way for a final peace treaty between the two nations.",
        "ja": "私たちは、この外交対話が両国間の最終的な平和条約への道を開く（基盤を作る）ことになるよう望んでいる。"
      }
    ],
    "hint": {
      "en": "The dialogue will act as a major opening ('pave the way for') that makes a 'final peace treaty' much easier to sign.",
      "ja": "長年の対立関係を解消するための「外交対話（diplomatic dialogue）」が、最終目標である「平和条約の締結（final peace treaty）」に向けて「道を開く、実現を容易にする」という文脈です。"
    },
    "explanation": "【正解】pave the way for\n\n【日本語解説】\n「今回のトップ同士の外交交渉が、将来的な『最終平和条約の締結への道を開く（pave the way for）』ことを期待する」という、国際外交や紛争解決に関する王道ニュースの文脈です。\n\n【英語解説】\n'Pave the way for' is the correct idiom, denoting the preparatory work or negotiation that makes a future positive agreement possible.",
    "advice": {
      "mika": {
        "en": "Hi! A friendly chat today is paving the way for a huge peace treaty tomorrow! It's all about making future success easier!",
        "ja": "こんにちは！今日のお互いの対話が、明日の歴史的な平和条約の締結に向けて、障害物を取り除いて『道を綺麗に舗装してあげる』イメージよ！"
      },
      "haruka": {
        "en": "Hello. In conflict resolution studies, informal track-two diplomacy frequently serves to pave the way for official, legally binding treaties by building interpersonal trust between representatives.",
        "ja": "皆さんこんにちは。紛争解決学において、非公式な民間外交（トラック２）は、代表者間の相互信頼を築くことで、公式かつ法的に拘束力のある条約締結への「道を開く（pave the way for）」役割を頻繁に果たします。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_shed_light_on_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "A new investigation was launched to _______ the mysterious disappearance of the airplane.",
    "options": ["shed light on", "take for granted", "wash one's hands of", "yield to"],
    "correct": "shed light on",
    "meaning": "〜を明らかにする、〜解明の手がかりを与える",
    "sentences": [
      {
        "en": "A new investigation was launched to shed light on the mysterious disappearance of the airplane.",
        "ja": "飛行機の不可解な消失（墜落・失踪）を明らかにする（解明する）ために、新たな調査が開始された。"
      }
    ],
    "hint": {
      "en": "The investigators want to discover the truth and explain ('shed light on') the 'mysterious disappearance'.",
      "ja": "世界中でニュースになった「飛行機の謎の失踪（mysterious disappearance of the airplane）」という巨大な未解決事件に対し、新しい調査によって「謎を明らかにする、解明する」という意味のイディオムが入ります。"
    },
    "explanation": "【正解】shed light on\n\n【日本語解説】\n「何年もの間未解決だった航空機失踪事件の謎に対し、最新の海底調査が『解明の光を注ぎ込んだ／明らかにした（shed light on）』」という、未解決事件の捜査や科学的調査に関する完璧な文脈です。\n\n【英語解説】\n'Shed light on' is correct because the new investigation is designed to uncover facts and explain the unknown cause of the crash.",
    "advice": {
      "mika": {
        "en": "Hi! A mysterious plane disappearance in the ocean? You need high-tech sonar to shed light on the truth under the deep dark sea!",
        "ja": "こんにちは！暗い海底に沈んだ謎の真相に対して、サーチライトで照らして『事実をハッキリと浮かび上がらせる』ような、解明のアクションよ！"
      },
      "haruka": {
        "en": "Hello everyone. The recovery of the flight data recorder is the single most critical factor to shed light on aviation accidents, providing objective telemetric data to investigators.",
        "ja": "皆さんこんにちは。フライトデータレコーダー（ブラックボックス）の回収は、航空事故の原因を「明らかにする（shed light on）」ための最も決定的な要因であり、調査官に客観的な測定データを提供します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_take_for_granted_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "We should not _______ our civil rights _______, as many generations fought bloodily to secure them.",
    "options": ["take ... for granted", "wash ... one's hands of", "yield ... to", "zero ... in on"],
    "correct": "take ... for granted",
    "meaning": "〜を当然のことと思う、〜のありがたみを忘れる",
    "sentences": [
      {
        "en": "We should not take our civil rights for granted, as many generations fought bloodily to secure them.",
        "ja": "何世代にもわたる人々が市民的権利を獲得するために血を流して戦ったのだから、私たちはそれを当然のもの（ありがたみを忘れた存在）と思うべきではない。"
      }
    ],
    "hint": {
      "en": "The missing split idiom means to assume that 'our civil rights' will always exist without appreciating their value.",
      "ja": "「多くの先人たちが血を流して勝ち取った（fought bloodily to secure them）」歴史的重みのある「市民的権利（civil rights）」を、現代の私たちが「空気のように当然のものとみなしてありがたみを忘れる（should not ...）」べきではないという文脈です。"
    },
    "explanation": "【正解】take ... for granted\n\n【日本語解説】\n「何世代もの歴史的闘争によって勝ち取られた民主的な市民の権利を、現代人が『当然のものと思って感謝を忘れる（take ... for granted）』べきではない」という、政治哲学や市民権教育に関する最高に知的な文脈です。\n\n【英語解説】\n'Take ... for granted' is correct as the phrasal idiom split across the sentence, warning against a lack of appreciation for hard-won freedom.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the split blank: 'take [our civil rights] for granted'. The structure matches this phrase perfectly!",
        "ja": "こんにちは！`take [名詞] for granted` という、名詞を真ん中に挟み込む穴埋め問題特有の文法力チェックよ！『ありがたみを忘れるな』という強いメッセージね！"
      },
      "haruka": {
        "en": "Hello. Nativist political trends show that stable societies that take their constitutional safety nets for granted are vulnerable to populist manipulation, eroding their own institutional defenses from within.",
        "ja": "皆さんこんにちは。排外主義的な政治動向は、憲法上の安全弁を「当然のもの（take for granted）」と過信している安定した社会が、ポピュリズムの扇動に弱く、自らの制度的防衛力を内側から侵食させやすいことを示しています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_wash_ones_hands_of_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The country decided to _______ the international coalition after the treaty was violated.",
    "options": ["wash its hands of", "yield to", "zero in on", "add insult to injury"],
    "correct": "wash its hands of",
    "meaning": "〜から手を引く、〜との関係を絶つ、〜の責任を逃れる",
    "sentences": [
      {
        "en": "The country decided to wash its hands of the international coalition after the treaty was violated.",
        "ja": "条約が違反されたため、その国は国際同盟から手を引く（離脱する）ことを決めた。"
      }
    ],
    "hint": {
      "en": "The government decided to leave or completely sever ties ('wash its hands of') with the 'international coalition' because the treaty was broken.",
      "ja": "「条約が破られた（treaty was violated）」ことを理由に、「国際的な同盟関係（international coalition）」から一方的に「手を引く、関係を絶つ」という決断を下したという地政学的文脈です。"
    },
    "explanation": "【正解】wash its hands of\n\n【日本語解説】\n「条約合意が一方的に違反されたことを受け、同盟国が国際連合体から『完全に手を引く／離脱する（wash its hands of）』ことを発表した」という、多国間外交や国際条約破棄に関する極めて知的な時事文脈です。\n\n【英語解説】\n'Wash one's hands of' (here adjusted to 'wash its hands of' to match the singular noun 'country') is correct because it implies severing all relationships and responsibilities with the coalition.",
    "advice": {
      "mika": {
        "en": "Hi! The phrase is adjusted to 'wash ITS hands of' because the subject is 'the country' (it). Don't get confused by the pronoun!",
        "ja": "こんにちは！主語が 'The country' （三人称単数のit）だから、'its' に変化して `wash its hands of` になっているわ！こういう主語と所有格の一致問題は、テストでの落とし穴よ！"
      },
      "haruka": {
        "en": "Hello everyone. A state's unilateral decision to wash its hands of multilateral environmental protocols signals a shift toward isolationist foreign policy, reducing its soft power in international negotiations.",
        "ja": "皆さんこんにちは。多国間環境プロトコルから「一方的に手を引く（wash its hands of）」国家の決定は、孤立主義的な外交政策へのシフトを示し、国際交渉におけるソフトパワーを低下させます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_yield_to_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "A disciplined negotiator will never _______ threats or intimidation during a high-stakes trade talk.",
    "options": ["yield to", "zero in on", "add insult to injury", "bark up the wrong tree"],
    "correct": "yield to",
    "meaning": "〜に屈する、屈服する、〜に道を譲る",
    "sentences": [
      {
        "en": "A disciplined negotiator will never yield to threats or intimidation during a high-stakes trade talk.",
        "ja": "規律ある（百戦錬磨の）交渉人は、緊迫した（巨額の利害が絡む）貿易交渉の間、脅迫や威嚇に屈する（道を譲る）ことは決してない。"
      }
    ],
    "hint": {
      "en": "The negotiator 'will never' surrender or give in ('yield to') to the 'threats' of the opponents.",
      "ja": "「規律ある百戦錬磨の交渉人（disciplined negotiator）」は、交渉相手による「脅迫や威嚇（threats or intimidation）」に対して「決して屈服しない、屈しない（will never ...）」というビジネス・外交交渉の文脈です。"
    },
    "explanation": "【正解】yield to\n\n【日本語解説】\n「百戦錬磨のネゴシエーターは、巨額の利害が対立する貿易会談（high-stakes trade talk）において、相手側の汚い脅しや威嚇に対して決して『屈しない（yield to）』」という、ビジネス交渉論やビジネス法学の王道の文脈です。\n\n【英語解説】\n'Yield to' is correct because the verb means to surrender under external pressure, and a strong negotiator refuses to give in to threats.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the object: 'threats or intimidation'! A professional negotiator stands firm like a rock and refuses to yield to the bad guys!",
        "ja": "こんにちは！『脅迫（threats）や脅し（intimidation）』という強い名詞とコンビになって、それに対して『屈服する・負ける』という動作を表すイディオムよ！"
      },
      "haruka": {
        "en": "Hello. In international trade negotiations, yielding to early asymmetric coercion establishes a weak precedent, enabling opponents to demand further unilateral concessions in future dispute resolution phases.",
        "ja": "皆さんこんにちは。国際貿易交渉において、初期の非対称的な威圧に「屈する（yielding to）」ことは弱い前例を作ってしまい、将来の紛争解決フェーズにおいて相手がさらに一方的な譲歩を要求することを可能にします。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_zero_in_on_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The police launched a special task force to _______ the leader of the organized crime ring.",
    "options": ["zero in on", "add insult to injury", "bark up the wrong tree", "bite the bullet"],
    "correct": "zero in on",
    "meaning": "〜に照準を合わせる、〜に焦点を合わせる、〜を厳しく標的にする",
    "sentences": [
      {
        "en": "The police launched a special task force to zero in on the leader of the organized crime ring.",
        "ja": "警察は、組織犯罪グループのリーダーに照準を合わせる（ピンポイントで追い詰める）ために、特別捜査班を立ち上げた。"
      }
    ],
    "hint": {
      "en": "The police set up a 'special task force' to focus all efforts and directly target ('zero in on') the 'leader of the crime ring'.",
      "ja": "「警察が特別捜査班（special task force）を結成した」目的として、巨大な「犯罪組織のボス（leader of the organized crime ring）」を「ピンポイントで狙い撃ちにする、照準を合わせて包囲網を狭める」という意味の表現が入ります。"
    },
    "explanation": "【正解】zero in on\n\n【日本語解説】\n「警察が特殊部隊を結成し、長年逃亡し続けている『マフィア組織のリーダーに対して照準を合わせる／包囲網を狭めて追い詰める（zero in on）』」という、事件報道や捜査ドラマの緊迫した文脈です。\n\n【英語解説】\n'Zero in on' is the correct idiom, representing a highly directed, focused assault or investigation aimed directly at a single, critical target.",
    "advice": {
      "mika": {
        "en": "Hi! The SWAT team is closing in, and their laser scope is locked onto the target! That's zeroing in on the boss! Dynamic action!",
        "ja": "こんにちは！逃げ回る悪党のボスに向かって、警察の包囲網がキュッと狭まって『ロックオンする』ダイナミックな捜査アクションをイメージしてね！"
      },
      "haruka": {
        "en": "Hello everyone. Intelligence-led policing strategies require analytical software to compile network telemetry. This allows tactical teams to zero in on the key coordinators of human trafficking networks, dismantling the structure from the top.",
        "ja": "皆さんこんにちは。インテリジェンス主導の警察戦略には、ネットワーク測定データをコンパイルする分析ソフトウェアが必要です。これにより、戦術部隊は人身売買ネットワークの中心的調整者に「照準を合わせ（zero in on）」、上層部から組織を解体することができます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_add_insult_to_injury_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "My flight was delayed for six hours, and then, to _______, they lost my luggage.",
    "options": ["add insult to injury", "bark up the wrong tree", "bite the bullet", "burn the midnight oil"],
    "correct": "add insult to injury",
    "meaning": "（悪い状況に）さらに追い打ちをかける、さらに状況を悪化させる",
    "sentences": [
      {
        "en": "My flight was delayed for six hours, and then, to add insult to injury, they lost my luggage.",
        "ja": "私の飛行機は6時間も遅れ、さらに悪いことには（追い打ちをかけることに）、彼らは私の荷物を紛失した。"
      }
    ],
    "hint": {
      "en": "The traveler suffered a 'six-hour delay' (a bad situation) and then 'lost luggage' (making it even worse).",
      "ja": "「飛行機が6時間も遅れる（delayed for six hours）」という悲劇に遭った挙句、「荷物まで紛失された（lost my luggage）」という、最悪の上塗りで「踏んだり蹴ったり・泣きっ面に蜂」になった状況を表します。"
    },
    "explanation": "【正解】add insult to injury\n\n【日本語解説】\n「飛行機が6時間遅延し、追い打ちをかけることに（泣きっ面に蜂で）スーツケースまで紛失された」という、旅行先での最悪なアクシデントを愚痴る定番の文脈です。'to add insult to injury' は文の挿入句として機能します。\n\n【英語解説】\n'Add insult to injury' is correct because losing luggage makes the already frustrating experience of a flight delay severely worse and more humiliating.",
    "advice": {
      "mika": {
        "en": "Hi! Six hours of waiting at the gate is already a nightmare! But losing your bags too? That's the ultimate example of adding insult to injury!",
        "ja": "こんにちは！空港で6時間も缶詰にされただけでも大ダメージなのに、追い討ちをかけるように荷物が行方不明なんて…神様ひどすぎ！という大パニックね！"
      },
      "haruka": {
        "en": "Hello. In service marketing, failing to deliver a core service, and subsequently showing apathy during the customer service response, will only add insult to injury, permanently destroying brand equity.",
        "ja": "皆さんこんにちは。サービスマーケティングにおいて、中核サービスを提供できなかった上に、その後の顧客対応で冷淡な態度を示すことは、顧客の怒りに「追い打ちをかける（add insult to injury）」だけであり、ブランド価値を永続的に破壊します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_bark_up_the_wrong_tree_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "If you are trying to solve the marketing budget issue by firing the programmers, you are _______.",
    "options": ["barking up the wrong tree", "biting the bullet", "burning the midnight oil", "crying over spilt milk"],
    "correct": "barking up the wrong tree",
    "meaning": "見当違いのことをする、お門違いの非難をする",
    "sentences": [
      {
        "en": "If you are trying to solve the marketing budget issue by firing the programmers, you are barking up the wrong tree.",
        "ja": "プログラマーたちを解雇することでマーケティング予算の問題を解決しようとしているなら、あなたは見当違いのことをしている（お門違いだ）。"
      }
    ],
    "hint": {
      "en": "The missing idiom means pursuing a completely incorrect and misguided action ('firing the programmers' to solve 'marketing budget issues').",
      "ja": "「マーケティング予算の不足問題（marketing budget issue）」を解決するために、畑違いの「システムエンジニアたちを解雇する（firing the programmers）」という、完全に「見当違いのアプローチ・無謀な的外れ」をやっていることを批判する言葉です。"
    },
    "explanation": "【正解】barking up the wrong tree\n\n【日本語解説】\n「マーケティング費の赤字を埋めるために、なぜか開発のプログラマーをリストラしようとするなんて、全く『お門違いもいいところ／見当違いのアプローチ（barking up the wrong tree）』である」という、無能な経営層の的外れな施策を鋭く批判する文脈です。\n\n【英語解説】\n'Barking up the wrong tree' is correct because firing technical staff will not solve a financial deficit inside the marketing department, showing a complete strategic mismatch.",
    "advice": {
      "mika": {
        "en": "Hi! Fire the engineers to fix a marketing issue? The boss is totally confused! They are barking up the wrong tree! The real problem is somewhere else!",
        "ja": "こんにちは！お金が足りないからって関係ない開発者をクビにするなんて、お門違いも甚だしい！問題の『犯人』が全然違うところにいるのをツッコむフレーズよ！"
      },
      "haruka": {
        "en": "Hello everyone. Root-cause analysis is critical in management. Attacking operational issues without verifying the underlying economic causal links leads executives to bark up the wrong tree, wasting scarce corporate assets.",
        "ja": "皆さんこんにちは。経営管理において根本原因分析は不可欠です。潜在的な経済的因果関係を確認せずに業務問題に対処することは、経営幹部が「見当違いの対策をとる（bark up the wrong tree）」原因となり、貴重な企業資産を浪費させます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_bite_the_bullet_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "We must _______ and invest in a complete system upgrade, even though it is extremely expensive.",
    "options": ["bite the bullet", "burn the midnight oil", "cry over spilt milk", "hit the nail on the head"],
    "correct": "bite the bullet",
    "meaning": "意を決して困難に立ち向かう、腹を括る、痛みをこらえる",
    "sentences": [
      {
        "en": "We must bite the bullet and invest in a complete system upgrade, even though it is extremely expensive.",
        "ja": "私たちは、たとえ極めて高額であっても、腹を括って（意を決して）完全なシステムアップグレードに投資しなければならない。"
      }
    ],
    "hint": {
      "en": "The team must make a painful, very expensive decision ('complete system upgrade') and face the temporary budget pain.",
      "ja": "「費用が途方もなく高い（extremely expensive）」というデメリットを受け止めた上で、将来のセキュリティのために「意を決して実行する、腹を括って予算を切る」という重大な決断を表します。"
    },
    "explanation": "【正解】bite the bullet\n\n【日本語解説】\n「多額のコストがかかるものの、セキュリティ崩壊を防ぐために、ついに『腹を括って（bite the bullet）』基幹システムの全面刷新を決断した」という、企業の最高情報責任者（CIO）や経営会議の英断に関する完璧な文脈です。\n\n【英語解説】\n'Bite the bullet' is the correct idiom, denoting the courage to execute a highly painful but absolutely necessary and unavoidable course of action.",
    "advice": {
      "mika": {
        "en": "Hi! The upgrade costs a million dollars, but the old system is dying! Time to close your eyes, bite the bullet, and sign the check! No other choice!",
        "ja": "こんにちは！高いお金を払うのは胃が痛いけれど、ハッキングされるよりはマシ！『よし、腹を括ってハンコを押そう！』という経営者の苦渋の決断よ！"
      },
      "haruka": {
        "en": "Hello. Delayed modernization of legacy server frameworks poses systemic security risks. Chief Technology Officers must frequently bite the bullet and authorize heavy initial capital expenditures to guarantee long-term security.",
        "ja": "皆さんこんにちは。古いサーバー構造の近代化を遅らせることは、システムの安全リスクを伴います。最高技術責任者（CTO）は、長期的な安全性を担保するため、しばしば「腹を括って（bite the bullet）」多額の初期資本支出を承認しなければなりません。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_burn_the_midnight_oil_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The research team had to _______ to complete the proposal before the federal grant deadline.",
    "options": ["burn the midnight oil", "cry over spilt milk", "hit the nail on the head", "jump on the bandwagon"],
    "correct": "burn the midnight oil",
    "meaning": "夜遅くまで勉強する、夜なべして働く",
    "sentences": [
      {
        "en": "The research team had to burn the midnight oil to complete the proposal before the federal grant deadline.",
        "ja": "研究チームは、連邦政府の助成金の締め切り前にプロポーザル（提案書）を完成させるため、夜遅くまで働き（夜なべし）続けなければならなかった。"
      }
    ],
    "hint": {
      "en": "The team members had to work late into the night ('burn the midnight oil') to meet the 'federal grant deadline'.",
      "ja": "「政府の助成金申請の締め切り（federal grant deadline）」に間に合わせるために、研究員たちが連日「夜遅くまで残業して書類を完成させた、夜なべした」という過酷な締め切り前の状況を表すイディオムです。"
    },
    "explanation": "【正解】burn the midnight oil\n\n【日本語解説】\n「数千万円の政府助成金（federal grant）を勝ち取るため、締め切り直前に研究チーム全員が連日『夜遅くまで残業して（burned the midnight oil）』申請書を書き上げた」という、大学や研究機関のリアルなドキュメンタリーの文脈です。\n\n【英語解説】\n'Burn the midnight oil' is correct because the team was forced to work deeply into the night to complete a critical project under a tight deadline constraint.",
    "advice": {
      "mika": {
        "en": "Hi! Grant deadlines wait for no one! If you want that federal funding, the whole lab must burn the midnight oil together and write those documents!",
        "ja": "こんにちは！巨額の研究予算をもらうために、研究室のみんなでレッドブルを飲みながら夜なべして書類を作る、過酷だけど熱いチームワークのシーンね！"
      },
      "haruka": {
        "en": "Hello everyone. While academic institutions often normalize burning the midnight oil to secure research funding, institutional studies prove that sustainable, well-paced research pipelines yield significantly higher long-term citation impacts.",
        "ja": "皆さんこんにちは。大学などの研究機関は資金確保のために「夜遅くまで働くこと（burning the midnight oil）」を常態化しがちですが、制度的な研究によれば、持続可能でペース配分の良い研究パイプラインの方が、長期的にはるかに高い論文引用インパクトを生み出すことが証明されています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_cry_over_spilt_milk_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The deal is dead; we must move forward instead of sitting here and _______.",
    "options": ["crying over spilt milk", "hitting the nail on the head", "jumping on the bandwagon", "letting the cat out of the bag"],
    "correct": "crying over spilt milk",
    "meaning": "覆水盆に返らず、済んだことを悔やむ（通例否定文で用いる）",
    "sentences": [
      {
        "en": "The deal is dead; we must move forward instead of sitting here and crying over spilt milk.",
        "ja": "取引は破談になった。ここに座って済んだことを悔やんでいる（覆水盆に返らずでくよくよしている）代わりに、私たちは前に進まなければならない。"
      }
    ],
    "hint": {
      "en": "The deal cannot be saved ('The deal is dead'), so complaining or expressing regret ('crying over spilt milk') is completely useless.",
      "ja": "「交渉が決裂した（The deal is dead）」今、終わってしまった損失に対していつまでも「くよくよと悔やむ（crying over spilt milk）」のではなく、前を向こう、というビジネス上の強いマインドセットを表します。"
    },
    "explanation": "【正解】crying over spilt milk\n\n【日本語解説】\n「取引は完全に破談（dead）したのだから、ここでクヨクヨと『済んだことを悔やむ（crying over spilt milk）』のはやめて、すぐに別の買収先を探しに行くべきだ」という、ドライで前向きなビジネスエリートの決断の文脈です。\n\n【英語解説】\n'Crying over spilt milk' is the correct idiom, used to describe expressing useless regret over past events that are completely irreversible.",
    "advice": {
      "mika": {
        "en": "Hi! The negotiation is over, zero chance to fix it! So don't cry! Wasting tears on spilt milk won't help! Start a new deal!",
        "ja": "こんにちは！決裂した交渉を悔やんでも、1円の得にもならないわよね！『終わったことは仕方ない！次の取引だ！』と顔を上げる時に使う鉄板フレーズよ！"
      },
      "haruka": {
        "en": "Hello. In behavioral game theory, successful portfolio managers minimize the 'sunk cost fallacy'. Instead of crying over spilt milk regarding bad investments, they quickly liquidate and reallocate assets to optimal opportunities.",
        "ja": "皆さんこんにちは。行動ゲーム理論において、優秀なポートフォリオマネージャーは「サンクコスト効果（埋没費用謬論）」を最小限に抑えます。失敗した投資を「くよくよ悔やむ（crying over spilt milk）」のではなく、迅速に清算し、最適な機会に資産を再配分するのです。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_hit_the_nail_on_the_head_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Your diagnosis of the mechanical failure really _______; the engine belt was indeed cracked.",
    "options": ["hit the nail on the head", "jumped on the bandwagon", "let the cat out of the bag", "once in a blue moon"],
    "correct": "hit the nail on the head",
    "meaning": "核心を突く、まさにその通りだと言う、的を射る",
    "sentences": [
      {
        "en": "Your diagnosis of the mechanical failure really hit the nail on the head; the engine belt was indeed cracked.",
        "ja": "機械の故障に対するあなたの診断はまさに核心を突いていた（的を射ていた）。エンジンベルトは本当にひび割れていた。"
      }
    ],
    "hint": {
      "en": "The diagnosis was 100% correct ('engine belt was indeed cracked'), meaning the person explained the problem perfectly.",
      "ja": "「エンジンベルトが実際にひび割れていた（engine belt was indeed cracked）」という事実から、あなたの「機械トラブルの原因分析（diagnosis）」が「まさに100%的確で、核心を完全に言い当てていた」ことを賞賛する表現です。"
    },
    "explanation": "【正解】hit the nail on the head\n\n【日本語解説】\n「エンジンの故障原因をピンポイントで言い当てたメカニックに対し、あなたの診断は見事に『核心を突いていた（hit the nail on the head）』と絶賛した」という、整備点検やトラブルシューティングに関する完璧な文脈です。\n\n【英語解説】\n'Hit the nail on the head' is correct because the diagnosis described the precise technical issue with absolute accuracy.",
    "advice": {
      "mika": {
        "en": "Hi! You said: 'I bet the belt is broken!' and when we opened the car, it was! You hit the nail right on the head! You are a genius mechanic!",
        "ja": "こんにちは！車のボンネットを開ける前に『原因はベルトのひび割れよ！』と予言して、見事に的中させた！まさに「ドンピシャリで言い当てた」時の表現よ！"
      },
      "haruka": {
        "en": "Hello everyone. Diagnostics in industrial engineering rely on empirical data. When an engineer's hypothesis hits the nail on the head, it prevents highly expensive, trial-and-error teardowns of major machinery.",
        "ja": "皆さんこんにちは。産業工学における診断は、実証データに依存します。技術者の仮説が見事に「核心を突く（hits the nail on the head）」とき、極めて高コストな機械の総分解テストという無駄なプロセスを回避できます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_jump_on_the_bandwagon_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The retail store decided to _______ of green energy marketing to attract eco-conscious consumers.",
    "options": ["jump on the bandwagon", "let the cat out of the bag", "once in a blue moon", "spill the beans"],
    "correct": "jump on the bandwagon",
    "meaning": "時流に乗る、勝ち馬に乗る、流行に乗っかる",
    "sentences": [
      {
        "en": "The retail store decided to jump on the bandwagon of green energy marketing to attract eco-conscious consumers.",
        "ja": "その小売店は、環境意識の高い消費者を引き付けるために、グリーンエネルギー・マーケティングの時流に乗る（流行に便乗する）ことを決めた。"
      }
    ],
    "hint": {
      "en": "The store joined the popular trend ('jump on the bandwagon') of 'green energy marketing' to get more customers.",
      "ja": "「環境意識の高い客層（eco-conscious consumers）」にアピールするため、他社も大々的にやっている「グリーンエネルギーのクリーンなイメージ戦略（green energy marketing）」という大きな「時代の流行に便乗する、時流に乗る」ことを決めたという文脈です。"
    },
    "explanation": "【正解】jump on the bandwagon\n\n【日本語解説】\n「小売チェーンが、サステナビリティ・環境対策ブームの『勝ち馬に乗る／時流に乗る（jump on the bandwagon）』ことで、エコ意識の高い若者層を取り込もうとした」という、マーケティング手法やグリーンウォッシュ批判に関する完璧な文脈です。\n\n【英語解説】\n'Jump on the bandwagon' is correct because the store is adopting a highly popular and profitable industry trend to ensure commercial success.",
    "advice": {
      "mika": {
        "en": "Hi! Eco-friendly is a massive trend now! Every shop wants to jump on the green bandwagon to look cool and ethical to their buyers!",
        "ja": "こんにちは！今やエコやSDGsはビジネス界の最大トレンド！他社に遅れを取らないように、その『グリーンブームの波に飛び乗る』という便乗マーケティングね！"
      },
      "haruka": {
        "en": "Hello. Critics argue that when firms jump on the green bandwagon without making substantive changes to their supply chains, it constitutes 'greenwashing', which can eventually trigger severe consumer backlash.",
        "ja": "皆さんこんにちは。企業がサプライチェーンに実質的な変更を加えることなく、エコの「流行に便乗する（jump on the bandwagon）」だけの行為は『グリーンウォッシング』と批判され、最終的に消費者による激しい不買運動を招くリスクがあります。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_let_the_cat_out_of_the_bag_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "We tried to keep the merger secret, but a leaked email _______ prematurely.",
    "options": ["let the cat out of the bag", "once in a blue moon", "spilled the beans", "took with a grain of salt"],
    "correct": "let the cat out of the bag",
    "meaning": "（うっかり）秘密を漏らす、ばらす",
    "sentences": [
      {
        "en": "We tried to keep the merger secret, but a leaked email let the cat out of the bag prematurely.",
        "ja": "私たちは合併を秘密にしておこうとしたが、漏洩したメールによって時期尚早に秘密が漏れて（ばれて）しまった。"
      }
    ],
    "hint": {
      "en": "A 'leaked email' accidentally revealed ('let the cat out of the bag') the secret M&A 'merger' before the formal announcement.",
      "ja": "「企業の合併（merger）」を極秘に進めていたのにもかかわらず、「流出した1通の社内メール（leaked email）」によって、正式発表の前に「秘密がうっかり外部に漏れてしまった」という企業ニュースの文脈です。"
    },
    "explanation": "【正解】let the cat out of the bag\n\n【日本語解説】\n「極秘の企業合併（merger）計画を進めていたが、流出メール（leaked email）が決定的な引き金となり、サプライズ発表の前に『秘密がすっかり漏洩してしまった（let the cat out of the bag）』」という、M&Aや企業コンプライアンスに関する完璧な文脈です。\n\n【英語解説】\n'Let the cat out of the bag' is correct as the idiom representing the accidental or premature disclosure of highly confidential information.",
    "advice": {
      "mika": {
        "en": "Hi! Keeping a million-dollar corporate merger secret is so hard! A single CC mistake in an email, and the cat is out of the bag! Boom, stock price moves!",
        "ja": "こんにちは！アニバ婚やM&Aのような巨大な極秘事項が、メールの宛先ミスによって『うっかり外部にバレちゃった！』という、ビジネスでの大失態ね！"
      },
      "haruka": {
        "en": "Hello everyone. Insider trading regulations require absolute information control. Letting the cat out of the bag regarding a pending acquisition before public disclosure can trigger strict regulatory investigations into market manipulation.",
        "ja": "皆さんこんにちは。インサイダー取引規制は、絶対的な情報管理を要求します。公開前に買収計画に関する「秘密を漏らす（letting the cat out of the bag）」ことは、市場操作の疑いによる厳しい規制当局の調査を招く原因となります。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_once_in_a_blue_moon_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "This rare orchid blooms only _______, making it a highly sought-after prize for collectors.",
    "options": ["once in a blue moon", "spill the beans", "take with a grain of salt", "bear fruit"],
    "correct": "once in a blue moon",
    "meaning": "ごく稀に、めったに〜ない",
    "sentences": [
      {
        "en": "This rare orchid blooms only once in a blue moon, making it a highly sought-after prize for collectors.",
        "ja": "この珍しいランはごく稀にしか開花しないため、コレクターたちにとって非常に人気の高い垂涎の的となっている。"
      }
    ],
    "hint": {
      "en": "The 'rare orchid' blooms 'almost never' ('only once in a blue moon'), which makes it extremely valuable.",
      "ja": "「非常に希少なランの花（rare orchid）」が、「めったに咲かない、数年に一度など極めてごく稀にしか咲かない（blooms only ...）」ため、世界中の花コレクターから熱狂的な人気を集めているという文脈です。"
    },
    "explanation": "【正解】once in a blue moon\n\n【日本語解説】\n「数年に一度という『ごく稀にしか開花しない（blooms only once in a blue moon）』希少な幻の植物に対し、世界中の熱心なコレクターたちが大金を積んでいる」という、植物学やオークション市場に関する美しい文脈です。\n\n【英語解説】\n'Once in a blue moon' is correct as the idiom representing an exceptionally rare event that happens almost never.",
    "advice": {
      "mika": {
        "en": "Hi! A flower that blooms once every 10 years? That is the ultimate 'once in a blue moon' botanical miracle! Collectors will pay a fortune for it!",
        "ja": "こんにちは！数年に一度、あるいは十数年に一度しか咲かないような幻の植物の開花よ！まさに『ごく稀に起こる奇跡』にぴったりなイディオムね！"
      },
      "haruka": {
        "en": "Hello. In botany, some rare desert species undergo long dormant phases to survive extreme droughts, blooming only once in a blue moon when rainfall metrics exceed critical thresholds.",
        "ja": "皆さんこんにちは。植物学において、一部の希少な砂漠種は、極端な乾燥を生き抜くために長い休眠期に入り、降水量が閾値を超えた「ごく稀な機会（once in a blue moon）」にのみ開花します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_spill_the_beans_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "If you _______ to the media about our secret negotiations, the entire trade deal will collapse.",
    "options": ["spill the beans", "take with a grain of salt", "bear fruit", "bring to light"],
    "correct": "spill the beans",
    "meaning": "秘密を漏らす、ばらす、白状する",
    "sentences": [
      {
        "en": "If you spill the beans to the media about our secret negotiations, the entire trade deal will collapse.",
        "ja": "もし私たちの秘密の交渉についてメディアに秘密を漏らしてしまえば、貿易協定全体が決裂することになる。"
      }
    ],
    "hint": {
      "en": "The missing idiom means revealing secret information ('our secret negotiations') to the press ('to the media').",
      "ja": "「極秘に進めている貿易交渉（secret negotiations）」の重要データを、もし「マスコミに対して事前にバラしてしまう（spill the beans）」ようなことがあれば、契約全体が決裂するという、厳しい口止めを迫る文脈です。"
    },
    "explanation": "【正解】spill the beans\n\n【日本語解説】\n「進行中の極秘経済交渉を、もしあなたが事前にプレスに『リークして漏らしてしまう（spill the beans to the media）』ようなことがあれば、これまでの努力が全て水の泡になり決裂する」という、国際ビジネスや外交における秘密保護に関する完璧な文脈です。\n\n【英語解説】\n'Spill the beans' is correct because it implies revealing highly critical and confidential information to the public before the official announcement.",
    "advice": {
      "mika": {
        "en": "Hi! Do not tell the journalists! If John spills the beans, the big deal is dead! Keep those beans locked tight in the jar!",
        "ja": "こんにちは！『絶対にマスコミに喋るんじゃないぞ！』と交渉の秘密保持（NDA）を固く守るように警告している、スリリングなシーンね！"
      },
      "haruka": {
        "en": "Hello everyone. Leak prevention is a primary concern during high-stakes strategic negotiations. Once a party decides to spill the beans to the press, the mutual trust required for delicate compromise is permanently compromised.",
        "ja": "皆さんこんにちは。重大な戦略的交渉においては、情報の漏洩防止が最大の関心事です。一方の当事者がメディアに「秘密を漏らす（spill the beans）」と決断した時点で、繊細な妥協に必要な相互の信頼関係は永続的に失われます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_take_with_a_grain_of_salt_21",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Since he is famous for exaggerating, you should _______ all his stories _______.",
    "options": ["take ... with a grain of salt", "bear ... fruit", "bring ... to light", "call ... into question"],
    "correct": "take ... with a grain of salt",
    "meaning": "〜を話半分に聞く、〜を鵜呑みにしない、割り引いて聞く",
    "sentences": [
      {
        "en": "Since he is famous for exaggerating, you should take all his stories with a grain of salt.",
        "ja": "彼は誇張癖があることで有名なので、彼の話はすべて話半分に聞いて（鵜呑みにしないように）おくべきだ。"
      }
    ],
    "hint": {
      "en": "The missing split idiom means listening to the stories of an exaggerator with skepticism ('with a grain of salt').",
      "ja": "「大げさに話を誇張することで有名（famous for exaggerating）」な人物の話を、私たちは「決してそのまま100%鵜呑みにせず、割り引いて聞く（should take ...）」べきであるという文脈です。"
    },
    "explanation": "【正解】take ... with a grain of salt\n\n【日本語解説】\n「彼の日常的な大げさトーク（exaggerating）は有名なので、彼の語る冒険譚はすべて『話半分に受け止めておく（take ... with a grain of salt）』のが賢明だ」という、人間関係や情報の信頼性評価に関する標準的な文脈です。\n\n【英語解説】\n'Take ... with a grain of salt' is the correct split phrasal idiom, warning the listener to analyze the exaggerated stories with logical skepticism.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the split blank: 'take [all his stories] with a grain of salt'. A pinch of salt makes a bad story much easier to swallow!",
        "ja": "こんにちは！お馴染みの `take [名詞] with a grain of salt` の穴埋めよ！『あの人の自慢話は、話半分に聞いて聞き流しておきなさい』という大人の知恵ね！"
      },
      "haruka": {
        "en": "Hello. In qualitative data analysis, self-reported statements from subjects under sociological study must be received with a grain of salt, as participants often exhibit social desirability bias during interviews.",
        "ja": "皆さんこんにちは。定性的データ分析において、社会学調査の被験者による自己申告の記述は「話半分に受け止める（take with a grain of salt）」必要があります。なぜなら、被験者はインタビュー中に社会的望ましさバイアスを示すことが多いからです。"
      }
    }
  }
];

// === インジェクション処理 ===

console.log("=== Injecting Eiken Grade 1 - 21st Cycle Part 2 into vocab_units.js ===");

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

console.log("=== Writing updated content back to vocab_units.js ===");
fs.writeFileSync(filePath, content, 'utf8');
console.log("✅ Successfully injected Cycle 21 Part 2 (50 questions) into vocab_units.js!");
