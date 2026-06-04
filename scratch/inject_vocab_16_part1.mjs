import fs from 'fs';

const filePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_1/vocab_units.js';

console.log("=== Loading vocab_units.js ===");
let content = fs.readFileSync(filePath, 'utf8');

// 25の超高難度単語の語彙クイズデータ（25問）
const newVocabQuestions = [
  {
    "id": "eiken_1_vocab_abscond_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "abscond",
    "options": ["abscond", "burnish", "foment", "gainsay"],
    "correct": "abscond",
    "meaning": "逃亡する、姿をくらます、持ち逃げする",
    "sentences": [
      {
        "en": "The disgraced executive managed to abscond with millions of dollars from the company's offshore accounts before the fraud was detected.",
        "ja": "その失脚した役員は、不正行為が発覚する前に、会社のオフショア口座から数百万ドルを持ち逃げすることに成功した。"
      }
    ],
    "hint": {
      "en": "To depart suddenly and secretly, especially to avoid capture or legal prosecution.",
      "ja": "逮捕や訴追を避けるために、突然かつ秘密裏に立ち去ること。"
    },
    "explanation": "【正解】abscond\n\n【日本語解説】\n「abscond」は「逃亡する、姿をくらます、持ち逃げする」という意味の極めてフォーマルな動詞です。不正が発覚する前に資金を持ち逃げするような文脈で非常によく使われます。\n\n【英語解説】\n'Abscond' means to depart suddenly and secretly, especially to avoid capture or legal prosecution.",
    "advice": {
      "mika": {
        "en": "Hi! 'Abscond' is a very formal academic verb. You'll often see it paired with the preposition 'with' (e.g., 'abscond with the funds'). It implies a secretive and swift escape to avoid legal consequences.",
        "ja": "こんにちは！'abscond' はとてもフォーマルな学術動詞です。'abscond with the funds'（資金を持ち逃げする）のように、前置詞 'with' を伴って使われることが非常に多いです。法的な結果を避けるために、秘密裏かつ迅速に逃亡するというニュアンスが含まれています。"
      },
      "haruka": {
        "en": "Hello! In advanced exams like GRE or Eiken 1st Grade, 'abscond' is a classic vocabulary item. Think of it as a highly formal equivalent of 'run away with stolen goods'. Knowing the negative nuance helps you solve context-based questions quickly.",
        "ja": "皆さんこんにちは。GREや英検1級などの上級試験において、'abscond' は定番の語彙です。'盗品を持って逃げ去る' の極めてフォーマルな表現だと考えてください。このネガティブなニュアンスを理解しておくことで、文脈ベースの問題を素早く解くことができます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_adumbrate_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "adumbrate",
    "options": ["adumbrate", "attenuate", "burnish", "elicit"],
    "correct": "adumbrate",
    "meaning": "おぼろげに示す、輪郭を描く、予示する",
    "sentences": [
      {
        "en": "The prime minister's speech did not detail the new policy, but rather adumbrated the general principles that would guide the reform.",
        "ja": "首相の演説は新政策の詳細を説明したのではなく、改革の指針となる一般原則をおぼろげに示すにとどまった。"
      }
    ],
    "hint": {
      "en": "To give a sketchy outline or disclose partially; to foreshadow vaguely.",
      "ja": "大雑把な輪郭を示したり、部分的に開示したりすること。または、漠然と予示すること。"
    },
    "explanation": "【正解】adumbrate\n\n【日本語解説】\n「adumbrate」は「おぼろげに示す、輪郭を描く、予示する」という意味の動詞です。詳細な説明ではなく、大まかな輪郭や将来起こることの予兆を示す際に使用されます。\n\n【英語解説】\n'Adumbrate' means to give a sketchy outline or disclose partially; to foreshadow vaguely.",
    "advice": {
      "mika": {
        "en": "Hi! 'Adumbrate' comes from the Latin word for 'shadow'. So, it literally means to give a sketchy, shadowy outline of something rather than a detailed explanation.",
        "ja": "こんにちは！'adumbrate' はラテン語の「影」という言葉に由来しています。ですから、詳細な説明ではなく、何かの大雑把で影のような輪郭を示すことを文字通り意味します。"
      },
      "haruka": {
        "en": "Hello. In academic papers or political discourse, 'adumbrate' is used when an author or speaker outlines a concept that will be fully developed later. It is a highly sophisticated synonym for 'outline' or 'foreshadow'.",
        "ja": "皆さんこんにちは。学術論文や政治的対話において、'adumbrate' は著者や話者が後で詳しく説明する概念の概要を示すときに使われます。'outline'（概要を述べる）や 'foreshadow'（予示する）の極めて洗練された類義語です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_anodyne_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "anodyne",
    "options": ["anodyne", "axiomatic", "bombastic", "incongruous"],
    "correct": "anodyne",
    "meaning": "当たり障りのない、鎮痛の、和らげるもの",
    "sentences": [
      {
        "en": "To avoid offending any faction of the electorate, the candidate released a series of anodyne statements that said very little of substance.",
        "ja": "有権者のいかなる派閥の感情も害さないよう、その候補者は実質的な内容をほとんど含まない、一連の当たり障りのない声明を発表した。"
      }
    ],
    "hint": {
      "en": "Capable of relieving pain, or unlikely to cause offense or disagreement; inoffensive.",
      "ja": "痛みを和らげることができる、または、気分を害したり反対意見を招いたりする可能性が低いこと（無難な）。"
    },
    "explanation": "【正解】anodyne\n\n【日本語解説】\n「anodyne」は「当たり障りのない、無難な、退屈な」という意味の形容詞です。意図的に物議を醸すような内容を排除した、無難な発言や表現に対してよく使われます。\n\n【英語解説】\n'Anodyne' means capable of relieving pain, or unlikely to cause offense or disagreement; inoffensive.",
    "advice": {
      "mika": {
        "en": "Hi! 'Anodyne' can be a noun (a painkiller) or an adjective (inoffensive/bland). In modern English, the adjective form is extremely popular in media to describe speech or music that is deliberately harmless and boring.",
        "ja": "こんにちは！'anodyne' は名詞（鎮痛剤）としても形容詞（無害な／退屈な）としても使えます。現代英語では、形容詞としての用法がメディアで非常によく使われ、意図的に無難で当たり障りのないスピーチや音楽を表現します。"
      },
      "haruka": {
        "en": "Hello. Think of 'anodyne' as a word describing something 'safe and neutral'. Politicians often use anodyne language to stay out of trouble. It is a highly valuable word for high-level reading analysis.",
        "ja": "皆さんこんにちは。'anodyne' は「安全で中立的な」何かを表現する言葉だと考えてください。政治家はトラブルを避けるために、しばしば当たり障りのない言葉遣い（anodyne language）をします。高度な長文分析において非常に価値のある単語です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_apotheosis_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "apotheosis",
    "options": ["apotheosis", "derision", "dirge", "idolatry"],
    "correct": "apotheosis",
    "meaning": "神格化、絶頂、極致、理想化された姿",
    "sentences": [
      {
        "en": "The crowning of the artist at the international festival was the apotheosis of her highly celebrated fifty-year career.",
        "ja": "国際フェスティバルでのその芸術家の戴冠は、彼女の非常に名高い50年間のキャリアの絶頂（極致）であった。"
      }
    ],
    "hint": {
      "en": "The elevation of a person to the status of a god, or the perfect example or culmination of something.",
      "ja": "人を神の地位に引き上げること、または、何かの完璧な手本や絶頂・極致。"
    },
    "explanation": "【正解】apotheosis\n\n【日本語解説】\n「apotheosis」は「神格化、絶頂、極致、理想化された姿」という意味の名詞です。キャリアや時代の究極の頂点、あるいは完璧な手本を表します。\n\n【英語解説】\n'Apotheosis' means the elevation of a person to the status of a god, or the perfect example or culmination of something.",
    "advice": {
      "mika": {
        "en": "Hi! 'Apotheosis' sounds grand because it comes from Greek roots meaning 'to make a god'. Today, we use it to describe the absolute peak or the most perfect embodiment of a career, art style, or era.",
        "ja": "こんにちは！'apotheosis' は「神にする」というギリシャ語の語源に由来するため、非常に壮大に聞こえます。今日では、キャリアや芸術スタイル、時代の絶対的な絶頂や最も完璧な体現を表現するために使われます。"
      },
      "haruka": {
        "en": "Hello everyone. When analyzing literature or historical figures, 'apotheosis' refers to the moment someone or something reaches their ultimate glory. It is a beautiful noun that denotes the supreme culmination.",
        "ja": "皆さんこんにちは。文学や歴史的要素を分析する際、'apotheosis' は誰かや何かが究極の栄光に達する瞬間を指します。至高の絶頂を意味する美しい名詞です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_artless_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "artless",
    "options": ["artless", "bombastic", "impervious", "incongruous"],
    "correct": "artless",
    "meaning": "純真な、素朴な、細工のない、無邪気な",
    "sentences": [
      {
        "en": "Her artless response to the difficult question charmed the audience, who were tired of calculated political rhetoric.",
        "ja": "その難しい質問に対する彼女の飾らない純真な回答は、計算された政治的レトリックにうんざりしていた聴衆を魅了した。"
      }
    ],
    "hint": {
      "en": "Without guile or deception; natural, simple, and sincere.",
      "ja": "企みや欺瞞がないこと。自然で、シンプルで、誠実なこと。"
    },
    "explanation": "【正解】artless\n\n【日本語解説】\n「artless」は「純真な、素朴な、無邪気な、企みのない」という意味の形容詞です。意図的な策略（artifice）が一切なく、ありのままで誠実な状態を高く評価します。\n\n【英語解説】\n'Artless' means without guile or deception; natural, simple, and sincere.",
    "advice": {
      "mika": {
        "en": "Hi! Don't let 'artless' fool you! While it looks like it means 'without art skill', it actually means 'without artifice' (cunning or deceit). So, it's a positive word meaning innocent, genuine, and honest.",
        "ja": "こんにちは！'artless' という言葉に騙されないでくださいね！「芸術的センスがない」という意味に見えますが、実際には「策略（artifice）がない」という意味です。そのため、無邪気で、純粋で、誠実であることを意味するポジティブな単語です。"
      },
      "haruka": {
        "en": "Hello. 'Artless' contrasts directly with words like 'sycophantic' or 'calculating'. An artless child or an artless confession is beautiful because of its raw sincerity. It is frequently tested in high-level comprehensive reading.",
        "ja": "皆さんこんにちは。'artless' は 'sycophantic'（おべっかを使う）や 'calculating'（計算高い）といった言葉と直接対比されます。飾らない子供や素朴な告白は、そのありのままの誠実さゆえに美しいものです。難関の長文読解で頻出します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_attenuate_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "attenuate",
    "options": ["attenuate", "adumbrate", "burnish", "foment"],
    "correct": "attenuate",
    "meaning": "弱める、細くする、稀薄にする、減衰させる",
    "sentences": [
      {
        "en": "The government introduced monetary tightening measures to attenuate the runaway inflation that was threatening the economy.",
        "ja": "政府は、経済を脅かしていた制御不能なインフレを和らげる（弱める）ために、金融引き締め策を導入した。"
      }
    ],
    "hint": {
      "en": "To reduce in force, value, amount, or degree; to weaken.",
      "ja": "力、価値、量、または程度を減少させること。弱めること。"
    },
    "explanation": "【正解】attenuate\n\n【日本語解説】\n「attenuate」は「弱める、細くする、減衰させる」という意味の動詞です。物理的な騒音や信号、あるいはインフレやリスクといった抽象的な力を弱める文脈で使われます。\n\n【英語解説】\n'Attenuate' means to reduce in force, value, amount, or degree; to weaken.",
    "advice": {
      "mika": {
        "en": "Hi! 'Attenuate' is a great academic word. Think of it as a fancy synonym for 'weaken' or 'dampen'. In scientific contexts, it's used to describe waves, signals, or viruses losing their strength.",
        "ja": "こんにちは！'attenuate' は素晴らしい学術語です。'weaken'（弱める）や 'dampen'（弱める）の洗練された類義語だと考えてください。科学的な文脈では、電波や信号、あるいはウイルスがその強度を失うことを表するのによく使われます。"
      },
      "haruka": {
        "en": "Hello. In economic policy debates, you will often read about actions taken to 'attenuate risks' or 'attenuate the impact of a crisis'. It denotes a gradual lessening of force, making it highly useful for precise writing.",
        "ja": "皆さんこんにちは。経済政策の議論では、「リスクを和らげる（attenuate risks）」や「危機の衝撃を緩和する（attenuate the impact of a crisis）」ための行動についてよく目にします。力が徐々に弱まることを意味するため、的確なライティングに極めて有用です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_axiomatic_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "axiomatic",
    "options": ["axiomatic", "anodyne", "indeterminate", "irresolute"],
    "correct": "axiomatic",
    "meaning": "自明の、原則的な、格言的な",
    "sentences": [
      {
        "en": "In democratic societies, it is considered axiomatic that all citizens are created equal and deserve basic human rights.",
        "ja": "民主主義社会においては、すべての市民は平等に創られ、基本的人権に値することは自明のことと考えられている。"
      }
    ],
    "hint": {
      "en": "Self-evident or unquestionable; taken for granted as true.",
      "ja": "自明であるか、疑いようがないこと。真実として当然のことと受け止められていること。"
    },
    "explanation": "【正解】axiomatic\n\n【日本語解説】\n「axiomatic」は「自明の、前提となる、疑いようのない」という意味の形容詞です。証明の必要すらないほど広く受け入れられている原則について述べられます。\n\n【英語解説】\n'Axiomatic' means self-evident or unquestionable; taken for granted as true.",
    "advice": {
      "mika": {
        "en": "Hi! 'Axiomatic' comes from 'axiom' (a self-evident truth). So if a concept is axiomatic, it means it is so obvious and universally accepted that it doesn't need to be proved.",
        "ja": "こんにちは！'axiomatic' は 'axiom'（自明の理、公理）という言葉に由来します。したがって、ある概念が axiomatic であると言えば、それは非常に明白で普遍的に受け入れられているため、証明する必要がないことを意味します。"
      },
      "haruka": {
        "en": "Hello everyone. In argumentative essays or philosophy, establishing an 'axiomatic premise' is critical. It refers to a starting point that everyone agrees is true. Master this word to elevate your reading comprehension.",
        "ja": "皆さんこんにちは。論証的なエッセイや哲学において、「自明の前提（axiomatic premise）」を確立することは極めて重要です。誰もが真実であると認める出発点のことを指します。この単語をマスターして、読解力を引き上げましょう。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_bombastic_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "bombastic",
    "options": ["bombastic", "artless", "impermeable", "incongruous"],
    "correct": "bombastic",
    "meaning": "大言壮語の、誇大なたわごとを言う、大げさな",
    "sentences": [
      {
        "en": "The politician's speech was filled with bombastic promises, but lacked any concrete details on how he planned to achieve them.",
        "ja": "その政治家の演説は大げさな（誇大な）公約に満ちていたが、それらをどのように達成するつもりかという具体的な詳細を欠いていた。"
      }
    ],
    "hint": {
      "en": "High-sounding but with little meaning; inflated, pretentious speech.",
      "ja": "大げさに聞こえるが意味がほとんどないこと。誇張された、うぬぼれたスピーチ。"
    },
    "explanation": "【正解】bombastic\n\n【日本語解説】\n「bombastic」は「大言壮語の、大げさな、中身の薄い」という意味の形容詞です。言葉だけは非常に凝っていて豪華だが、実質的な中身が皆無であることを批判的に述べます。\n\n【英語解説】\n'Bombastic' means high-sounding but with little meaning; inflated, pretentious speech.",
    "advice": {
      "mika": {
        "en": "Hi! 'Bombastic' describes language that is way too dramatic and fancy for the actual meaning. Think of it as verbal balloon inflation: lots of air, but completely empty inside!",
        "ja": "こんにちは！'bombastic' は、実際の内容に対して劇的で凝りすぎている言葉遣いを表現します。言葉の風船膨らましのようなものだと考えてください。空気はたくさん入っていますが、中身は完全に空っぽです！"
      },
      "haruka": {
        "en": "Hello. 'Bombastic rhetoric' is a common collocation in political essays and criticism. When writing essays for Eiken, avoid bombastic words; instead, aim for clear, logical, and structured academic arguments.",
        "ja": "皆さんこんにちは。「大言壮語なレトリック（bombastic rhetoric）」は、政治論説や批判においてよく見られるコロケーションです。英検のライティングでは、大げさな言葉を避け、明確で論理的、かつ体系的な学術的議論を目指しましょう。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_burnish_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "burnish",
    "options": ["burnish", "abscond", "foment", "implode"],
    "correct": "burnish",
    "meaning": "磨く、つやを出す、イメージを向上させる",
    "sentences": [
      {
        "en": "To burnish its tarnished corporate image, the technology giant launched a multi-million-dollar green energy initiative.",
        "ja": "損なわれた企業イメージを磨き直す（向上させる）ため、その巨大テクノロジー企業は数百万ドル規模のグリーンエネルギー構想を立ち上げた。"
      }
    ],
    "hint": {
      "en": "To polish metal by rubbing, or metaphorically, to enhance or perfect a reputation or image.",
      "ja": "こすることによって金属を磨くこと、または比喩的に、評判やイメージを高めたり完璧にしたりすること。"
    },
    "explanation": "【正解】burnish\n\n【日本語解説】\n「burnish」は「磨く、つやを出す」という意味の動詞です。比喩的には「実績を磨く」「評判を上げる（よく見せる）」という意味でビジネスや政治で非常に多用されます。\n\n【英語解説】\n'Burnish' means to polish metal by rubbing, or metaphorically, to enhance or perfect a reputation or image.",
    "advice": {
      "mika": {
        "en": "Hi! Literally, 'burnish' means to rub metal to make it shiny. But in modern business and politics, it's almost always used metaphorically to mean 'polishing' one's reputation, image, or credentials.",
        "ja": "こんにちは！文字通りには、'burnish' は金属をこすってピカピカにすることを意味します。しかし、現代のビジネスや政治においては、評判やイメージ、経歴を「磨く（高める）」という比喩的な意味でほぼ常に使われます。"
      },
      "haruka": {
        "en": "Hello. In corporate literature, you will frequently see phrases like 'burnish public relations' or 'burnish academic credentials'. It indicates a calculated effort to present a shining public persona. It's a highly sophisticated term.",
        "ja": "皆さんこんにちは。企業関連の文章では、「広報活動を磨く（burnish public relations）」や「学問的経歴を磨く（burnish academic credentials）」といった表現をよく目にします。輝かしい社会的ペルソナを提示するための計算された努力を示します。非常に洗練された言葉です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_derision_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "derision",
    "options": ["derision", "apotheosis", "dirge", "frugality"],
    "correct": "derision",
    "meaning": "嘲笑、あざけり、愚弄",
    "sentences": [
      {
        "en": "The scientist's radical theory was initially met with derision by her peers, but was eventually vindicated by years of empirical evidence.",
        "ja": "その科学者の急進的な理論は、当初は同僚たちから嘲笑（あざけり）をもって迎えられたが、長年にわたる実証的な証拠によって最終的にその正しさが証明された。"
      }
    ],
    "hint": {
      "en": "Contemptuous ridicule or mockery; treating someone as worthless.",
      "ja": "軽蔑的なあざけりや嘲笑。誰かを価値のない存在として扱うこと。"
    },
    "explanation": "【正解】derision\n\n【日本語解説】\n「derision」は「嘲笑、あざけり、愚弄」という意味の名詞です。先駆的なアイデアや意見に対して、周囲がそれをばかにして笑う文脈でよく使われます。\n\n【英語解説】\n'Derision' means contemptuous ridicule or mockery; treating someone as worthless.",
    "advice": {
      "mika": {
        "en": "Hi! 'Derision' is the noun form of the verb 'deride'. When people treat your ideas with derision, they are basically laughing at you because they think you are ridiculous.",
        "ja": "こんにちは！'derision' は動詞 'deride'（嘲笑する）の名詞形です。人々があなたの考えを derision をもって扱うとき、彼らは基本的に、あなたの考えがばかげていると思って笑いものにしているのです。"
      },
      "haruka": {
        "en": "Hello. In historical and biographical texts, many visionaries experienced derision before their breakthroughs were accepted. The preposition 'with' or 'in' often collocated with it (e.g., 'met with derision'). Keep this in mind.",
        "ja": "皆さんこんにちは。歴史や伝記の文章では、多くの先見の明がある人々が、そのブレイクスルーが受け入れられる前に嘲笑を経験しました。前置詞 'with' や 'in' とよくコロケーションを形成します（例：'met with derision'）。これを覚えておきましょう。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_dirge_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "dirge",
    "options": ["dirge", "apotheosis", "derision", "efficacy"],
    "correct": "dirge",
    "meaning": "葬送歌、哀歌、悲痛な歌",
    "sentences": [
      {
        "en": "The somber bagpipe dirge echoed through the cemetery during the state funeral, bringing many in the crowd to tears.",
        "ja": "国葬の最中、墓地に響き渡る重苦しいバグパイプの葬送歌は、群衆の多くの人々を涙させた。"
      }
    ],
    "hint": {
      "en": "A mournful song, piece of music, or poem, typically a lament for the dead.",
      "ja": "哀悼を表す歌、楽曲、または詩。通常は死者を悼むためのもの。"
    },
    "explanation": "【正解】dirge\n\n【日本語解説】\n「dirge」は「葬送歌、哀歌、悲痛な歌」という意味の名詞です。葬儀で演奏される暗くて重苦しい音楽を指し、比喩的には単に退屈な歌も指します。\n\n【英語解説】\n'Dirge' means a mournful song, piece of music, or poem, typically a lament for the dead.",
    "advice": {
      "mika": {
        "en": "Hi! 'Dirge' is a very atmospheric noun. It refers to a slow, sad song played at a funeral. Metaphorically, it can also describe any incredibly boring or depressing song or speech.",
        "ja": "こんにちは！'dirge' は非常に情緒のある名詞です。葬儀で演奏されるゆっくりとした悲しい曲（葬送歌）を指します。比喩的には、信じられないほど退屈で憂鬱な曲やスピーチを表現するのにも使われます。"
      },
      "haruka": {
        "en": "Hello everyone. In literature, a dirge serves as a profound expression of grief. It has a strongly solemn connotation. Recognizing this noun will help you correctly interpret the mood of literary passages.",
        "ja": "皆さんこんにちは。文学において、葬送歌（dirge）は深い悲しみの表現として機能します。非常に厳かなニュアンスを持っています。この名詞を認識しておくことで、文学的な文章の雰囲気を正しく解釈するのに役立ちます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_efficacy_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "efficacy",
    "options": ["efficacy", "derision", "idolatry", "lassitude"],
    "correct": "efficacy",
    "meaning": "効力、有効性、効き目",
    "sentences": [
      {
        "en": "The clinical trial was conducted to evaluate both the safety and the efficacy of the newly developed cancer drug.",
        "ja": "新しく開発された抗がん剤の安全性と有効性（効力）の双方を評価するために、臨床試験が実施された。"
      }
    ],
    "hint": {
      "en": "The ability to produce a desired or intended result; effectiveness.",
      "ja": "望ましい、または意図した結果をもたらす能力。有効性。"
    },
    "explanation": "【正解】efficacy\n\n【日本語解説】\n「efficacy」は「効力、有効性、効き目」という意味の名詞です。特に医学、薬学、あるいは政策の実施などにおいて「望ましい結果をもたらす能力」について述べます。\n\n【英語解説】\n'Efficacy' means the ability to produce a desired or intended result; effectiveness.",
    "advice": {
      "mika": {
        "en": "Hi! 'Efficacy' sounds like 'efficiency' or 'effectiveness', and they are indeed close cousins! 'Efficacy' specifically refers to the power to produce the exact result you wanted.",
        "ja": "こんにちは！'efficacy' は 'efficiency'（効率）や 'effectiveness'（効果）に似た響きがあり、実際にそれらは近い仲間です！'efficacy' は特に、自分が望んでいた通りの結果をもたらす力（有効性）を指します。"
      },
      "haruka": {
        "en": "Hello. In medical, scientific, and public health articles, 'efficacy' is the standard academic term. For instance, 'vaccine efficacy' refers to how well a vaccine performs in controlled trials. It is a critical word for science-related passages.",
        "ja": "皆さんこんにちは。医学、科学、あるいは公衆衛生に関する論説において、'efficacy' は標準的な学術用語です。例えば、「ワクチンの有効性（vaccine efficacy）」は、管理された試験においてワクチンがどの程度機能するかを指します。科学系の長文において極めて重要な単語です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_elicit_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "elicit",
    "options": ["elicit", "abscond", "attenuate", "foment"],
    "correct": "elicit",
    "meaning": "引き出す、誘い出す、誘発する",
    "sentences": [
      {
        "en": "The comedian's sharp wit and improvisational skills managed to elicit roar after roar of laughter from the initially cold audience.",
        "ja": "そのコメディアンの鋭い機知と即興スキルは、当初は冷ややかだった観客から爆笑（度重なる笑い）を引き出すことに成功した。"
      }
    ],
    "hint": {
      "en": "To draw out or evoke a reaction, answer, or fact from someone.",
      "ja": "誰かから反応、答え、または事実を引き出したり、誘発したりすること。"
    },
    "explanation": "【正解】elicit\n\n【日本語解説】\n「elicit」は「引き出す、誘発する、誘い出す」という意味の動詞です。質問や尋問によって情報・事実・返答を引き出す文脈で多用されます。\n\n【英語解説】\n'Elicit' means to draw out or evoke a reaction, answer, or fact from someone.",
    "advice": {
      "mika": {
        "en": "Hi! Be careful with spelling! 'Elicit' (with an 'e') means to draw out a response. Don't confuse it with 'illicit' (with an 'i'), which is an adjective meaning illegal! They sound almost the same but are totally different.",
        "ja": "こんにちは！スペルに注意してくださいね！「e」で始まる 'elicit' は、反応を引き出すという意味です。「i」で始まる 'illicit'（不法な、違法なという意味の形容詞）と混同しないようにしましょう！響きはほぼ同じですが、全く異なる言葉です。"
      },
      "haruka": {
        "en": "Hello everyone. In reading, 'elicit information' or 'elicit a public response' are very common academic collocations. It represents the active process of drawing something out into the open.",
        "ja": "皆さんこんにちは。読解において、「情報を引き出す（elicit information）」や「世間の反応を誘発する（elicit a public response）」は非常に一般的な学術的コロケーションです。何かを表に引き出す能動的なプロセスを意味します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_equanimity_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "equanimity",
    "options": ["equanimity", "derision", "frugality", "lassitude"],
    "correct": "equanimity",
    "meaning": "平静、沈着、心の平穏、落ち着き",
    "sentences": [
      {
        "en": "Despite the chaos of the emergency room, the senior surgeon maintained her equanimity, guiding her team with a calm voice.",
        "ja": "救急救命室の混沌の中にあっても、主任外科医は平静を保ち、穏やかな声でチームを指導した。"
      }
    ],
    "hint": {
      "en": "Mental calmness, composure, and evenness of temper, especially in a difficult situation.",
      "ja": "特に困難な状況における、精神的な穏やかさ、落ち着き、および感情の安定。"
    },
    "explanation": "【正解】equanimity\n\n【日本語解説】\n「equanimity」は「平静、沈着、落ち着き」という意味の名詞です。怒りや動揺を伴う厳しいプレッシャーの中でも、冷静で平穏な精神状態を維持している特性を示します。\n\n【英語解説】\n'Equanimity' means mental calmness, composure, and evenness of temper, especially in a difficult situation.",
    "advice": {
      "mika": {
        "en": "Hi! 'Equanimity' comes from Latin roots meaning 'equal mind'. So, it means having an even, balanced mind that doesn't get easily shaken or upset by stress or panic.",
        "ja": "こんにちは！'equanimity' は「均等な心」を意味するラテン語の語源に由来します。したがって、ストレスやパニックによって簡単に揺らいだり取り乱したりしない、均整のとれたバランスの良い心を持っていることを意味します。"
      },
      "haruka": {
        "en": "Hello. Leaders and crisis managers are often characterized by their 'equanimity under pressure'. It is a highly respected psychological trait. Using this word in your essays will show outstanding command of advanced English.",
        "ja": "皆さんこんにちは。リーダーや危機管理者は、しばしば「プレッシャー下での平静さ（equanimity under pressure）」によって特徴づけられます。極めて高く評価される心理的特性です。エッセイでこの言葉を使うことで、高度な英語の表現力を際立たせることができます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_extemporaneous_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "extemporaneous",
    "options": ["extemporaneous", "artless", "axiomatic", "incongruous"],
    "correct": "extemporaneous",
    "meaning": "即興の、準備なしの、その場しのぎの",
    "sentences": [
      {
        "en": "When the keynote speaker failed to arrive on time, the vice president delivered an extemporaneous address that was surprisingly coherent.",
        "ja": "基調講演者が時間通りに到着しなかったため、副社長は即興のスピーチを行ったが、それは驚くほど筋道の通ったものであった。"
      }
    ],
    "hint": {
      "en": "Spoken or done without preparation; impromptu or improvised.",
      "ja": "準備なしに話されたり行われたりすること。即興の、または即座の。"
    },
    "explanation": "【正解】extemporaneous\n\n【日本語解説】\n「extemporaneous」は「即興の、準備なしの」という意味の形容詞です。原稿や事前の準備が一切なく、その場ですぐに行われた発表やスピーチなどについて言及します。\n\n【英語解説】\n'Extemporaneous' means spoken or done without preparation; impromptu or improvised.",
    "advice": {
      "mika": {
        "en": "Hi! 'Extemporaneous' is a mouthful! But it just means 'improvised' or 'made up on the spot' without any preparation. Speeches, musical solos, and theatrical performances can all be extemporaneous.",
        "ja": "こんにちは！'extemporaneous' は発音するのが大変な言葉ですね！しかし、これは何の準備もなく「即興で行われた」あるいは「その場で作り出された」ことを意味するだけです。スピーチ、楽器のソロ演奏、演劇のパフォーマンスなどはすべて extemporaneous になり得ます。"
      },
      "haruka": {
        "en": "Hello. In professional communication and public speaking, delivering an 'extemporaneous speech' refers to speaking from pre-planned ideas without reading a manuscript word-for-word. It is a highly valued executive skill.",
        "ja": "皆さんこんにちは。プロフェッショナルなコミュニケーションやパブリック・スピーキングにおいて、「即興演説（extemporaneous speech）」を行うとは、原稿を一字一句読み上げるのではなく、事前に計画したアイデアに基づいてその場で語ることを指します。ビジネスエグゼクティブにおいて高く評価されるスキルです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_foment_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "foment",
    "options": ["foment", "abscond", "burnish", "gainsay"],
    "correct": "foment",
    "meaning": "扇動する、助長する、醸成する、誘発する",
    "sentences": [
      {
        "en": "The rebel faction used social media channels to foment discontent and mobilize protests against the authoritarian regime.",
        "ja": "反乱派閥は、独裁政権に対する不満をあおり（扇動し）、抗議デモを動員するためにソーシャルメディアのチャンネルを利用した。"
      }
    ],
    "hint": {
      "en": "To instigate or stir up an undesirable or violent sentiment or course of action.",
      "ja": "好ましくない、または暴力的な感情や行動を扇動したり、あおったりすること。"
    },
    "explanation": "【正解】foment\n\n【日本語解説】\n「foment」は「扇動する、助長する、あおる」という意味の動詞です。不満、対立、反乱といった破壊的でネガティブな社会現象をあおって大きくする文脈で使われます。\n\n【英語解説】\n'Foment' means to instigate or stir up an undesirable or violent sentiment or course of action.",
    "advice": {
      "mika": {
        "en": "Hi! 'Foment' is almost always used with negative things, like 'foment rebellion', 'foment unrest', or 'foment discord'. It means to actively feed a conflict and make it grow.",
        "ja": "こんにちは！'foment' は、「反乱を扇動する（foment rebellion）」、「不安をあおる（foment unrest）」、「不和を助長する（foment discord）」のように、ほぼ常にネガティブな事柄を伴って使われます。紛争に積極的に油を注いで大きくすることを意味します。"
      },
      "haruka": {
        "en": "Hello everyone. In geopolitical articles, 'foment instability' is a classic high-level phrase. It implies undercover or deliberate actions designed to disrupt a country's peace. It is highly frequently tested in advanced vocabulary sections.",
        "ja": "皆さんこんにちは。地政学的な論説において、「不安定化を扇動する（foment instability）」は定番の高度な表現です。国の平和を乱すために設計された、水面下の、あるいは意図的な行動を暗示しています。上級の語彙セクションで非常に頻繁に出題されます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_frugality_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "frugality",
    "options": ["frugality", "apotheosis", "dirge", "idolatry"],
    "correct": "frugality",
    "meaning": "倹約、質素、節約すること",
    "sentences": [
      {
        "en": "Raised during the economic depression, she practiced extreme frugality throughout her life, never wasting a single scrap of food.",
        "ja": "大恐慌時代に育った彼女は、生涯を通じて極端な倹約（質素な生活）を実践し、食べ物を一切れたりとも無駄にしなかった。"
      }
    ],
    "hint": {
      "en": "The quality of being economical with money or food; thriftiness.",
      "ja": "お金や食べ物に対して経済的であること。倹約家であること。"
    },
    "explanation": "【正解】frugality\n\n【日本語解説】\n「frugality」は「倹約、質素」という意味の名詞です。単に「お金を使わないケチ」という悪い意味ではなく、無駄を徹底的に排除した知的なライフスタイルとして肯定的に使われます。\n\n【英語解説】\n'Frugality' means the quality of being economical with money or food; thriftiness.",
    "advice": {
      "mika": {
        "en": "Hi! 'Frugality' is the noun form of 'frugal'. While it means saving money, it has a very positive, respectful tone. It's not about being 'cheap' or 'greedy'; it's about being smart and waste-free!",
        "ja": "こんにちは！'frugality' は 'frugal'（倹約な）の名詞形です。お金を節約することを意味しますが、非常に肯定的で敬意のこもったトーンを持っています。ケチ（cheap）だったり強欲（greedy）だったりすることではなく、賢く無駄のないことを指します！"
      },
      "haruka": {
        "en": "Hello. In articles about personal finance, environmental sustainability, or historical lifestyles, 'frugality' is considered a highly praised virtue. It denotes a mindful and disciplined approach to resource management.",
        "ja": "皆さんこんにちは。個人の財務、環境の持続可能性、あるいは歴史的なライフスタイルに関する記事において、'frugality' は高く賞賛される美徳とみなされます。資源管理に対する、意識的で規律あるアプローチを意味します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_gainsay_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "gainsay",
    "options": ["gainsay", "adumbrate", "burnish", "foment"],
    "correct": "gainsay",
    "meaning": "否定する、異議を唱える、反論する",
    "sentences": [
      {
        "en": "The scientific proof was so overwhelming that no expert in the field could gainsay the validity of the study's conclusions.",
        "ja": "科学的な証拠があまりにも圧倒的であったため、その分野のいかなる専門家も、この研究 of 結論の妥当性に異議を唱える（否定する）ことはできなかった。"
      }
    ],
    "hint": {
      "en": "To deny, contradict, or speak against a fact or statement.",
      "ja": "事実や発言を否定する、それに反論する、または異議を唱えること。"
    },
    "explanation": "【正解】gainsay\n\n【日本語解説】\n「gainsay」は「否定する、異議を唱える、反論する」という意味の動詞です。主に学術論文や正式な対話において、明白な真実や結論に対して異議を唱えることが不可能であることを示す表現として好まれます。\n\n【英語解説】\n'Gainsay' means to deny, contradict, or speak against a fact or statement.",
    "advice": {
      "mika": {
        "en": "Hi! 'Gainsay' looks strange, but 'gain-' historically meant 'against' in Old English. So to gainsay something literally means to 'say against' or contradict it. It's a very dramatic and literary way to say 'deny'.",
        "ja": "こんにちは！'gainsay' は奇妙に見えますが、「gain-」は古英語で歴史的に「〜に対して（against）」を意味していました。ですから、何かを gainsay するとは、文字通りそれに「反対して言う（say against）」、つまり否定することを意味します。「否定する（deny）」の非常にドラマチックで文学的な表現です。"
      },
      "haruka": {
        "en": "Hello everyone. You will often see 'gainsay' in the negative form in academic reading, such as 'there is no gainsaying that...' which means 'it is undeniable that...'. Remembering this pattern will save you time in the exam.",
        "ja": "皆さんこんにちは。学術読解において、「there is no gainsaying that...（...であることは否定できない）」のように否定表現で使われるのをよく目にします。このパターンを覚えておくことで、試験時間を大幅に節約できます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_goad_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "goad",
    "options": ["goad", "abscond", "attenuate", "elicit"],
    "correct": "goad",
    "meaning": "駆り立てる、刺激する、煽る、せき立てる",
    "sentences": [
      {
        "en": "The coach tried to goad his players into action by questioning their dedication during the halftime team meeting.",
        "ja": "ハーフタイムのチームミーティング中、コーチは選手たちの熱意を疑問視することで、彼らを奮起させ（行動へと駆り立て）ようとした。"
      }
    ],
    "hint": {
      "en": "To provoke or annoy someone so as to stimulate some action or reaction.",
      "ja": "行動や反応を促すために、誰かを挑発したり、いらだたせたりすること。"
    },
    "explanation": "【正解】goad\n\n【日本語解説】\n「goad」は「駆り立てる、刺激する、せき立てる」という意味の動詞です。誰かをあおったり、挑発したりして、特定の行動を起こすように無理やり仕向ける文脈で使われます。\n\n【英語解説】\n'Goad' means to provoke or annoy someone so as to stimulate some action or reaction.",
    "advice": {
      "mika": {
        "en": "Hi! A 'goad' is originally a pointed stick used to make cattle move. As a verb, it means poking or annoying someone until they finally react. It's often used with the preposition 'into' (e.g., 'goad someone into fighting').",
        "ja": "こんにちは！「goad」はもともと、牛を動かすために使われた先の尖った棒のことです。動詞としては、誰かが最終的に反応するまでつついたり、イライラさせたりすることを意味します。'goad someone into fighting'（誰かを喧嘩へと駆り立てる）のように、前置詞 'into' と共によく使われます。"
      },
      "haruka": {
        "en": "Hello. In literary or historical texts, you will encounter characters who were 'goaded by jealousy' or 'goaded into making a mistake'. It implies a psychological pressure that forces someone's hand. It's a very powerful verb.",
        "ja": "皆さんこんにちは。文学や歴史の文章では、「嫉妬に駆り立てられた（goaded by jealousy）」あるいは「過ちを犯すようせき立てられた（goaded into making a mistake）」キャラクターに遭遇します。誰かに無理やり行動させるような心理的プレッシャーを意味します。非常に強力な動詞です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_idolatry_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "idolatry",
    "options": ["idolatry", "apotheosis", "derision", "dirge"],
    "correct": "idolatry",
    "meaning": "偶像崇拝、盲信、極端な崇拝・狂信",
    "sentences": [
      {
        "en": "The public's intense idolatry of rock stars often blinds them to the artists' personal flaws and moral shortcomings.",
        "ja": "ロックスターに対する大衆の激しい偶像崇拝（狂信的な崇拝）は、しばしばその芸術家たちの個人的な欠点や道徳的欠陥に対する目を曇らせる。"
      }
    ],
    "hint": {
      "en": "The worship of idols, or extreme admiration, love, or reverence for something or someone.",
      "ja": "偶像を崇拝すること、または、何かや誰かに対する極端な感嘆、愛情、もしくは崇拝。"
    },
    "explanation": "【正解】idolatry\n\n【日本語解説】\n「idolatry」は「偶像崇拝、盲信、狂信的崇拝」という意味の名詞です。単に宗教的な像を崇拝することだけでなく、現代社会における特定の人物、富、テクノロジーなどへの盲目的な熱狂を批判的に述べます。\n\n【英語解説】\n'Idolatry' means the worship of idols, or extreme admiration, love, or reverence for something or someone.",
    "advice": {
      "mika": {
        "en": "Hi! 'Idolatry' originally had a purely religious meaning (worshiping physical statues of gods). Today, it is widely used in media and culture to describe the crazy, blind obsession fans have for celebrities.",
        "ja": "こんにちは！'idolatry' はもともと純粋に宗教的な意味（神々の物理的な像を崇拝すること）を持っていました。今日では、ファンが有名人に対して抱くクレイジーで盲目的な執着を表現するために、メディアや文化で広く使われています。"
      },
      "haruka": {
        "en": "Hello. In sociological essays, 'idolatry of technology' or 'idolatry of wealth' are heavily analyzed phenomena. It represents a state where society treats material things with god-like reverence. Understanding this broad application is essential.",
        "ja": "皆さんこんにちは。社会学のエッセイにおいて、「テクノロジーへの盲信（idolatry of technology）」や「富の偶像崇拝（idolatry of wealth）」は深く分析される現象です。社会が物質的なものを神のように崇拝している状態を表しています。この幅広い応用を理解しておくことが不可欠です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_impermeable_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "impermeable",
    "options": ["impermeable", "bombastic", "incongruous", "indeterminate"],
    "correct": "impermeable",
    "meaning": "水を通さない、不浸透性の、影響されない",
    "sentences": [
      {
        "en": "The scientific team coated the sensor in an impermeable polymer to protect its delicate electronic parts from moisture.",
        "ja": "科学チームは、繊細な電子部品を湿気から保護するために、センサーを不浸透性のポリマーでコーティングした。"
      }
    ],
    "hint": {
      "en": "Not allowing fluid to pass through; waterproof or seal-tight.",
      "ja": "流体が通り抜けるのを許さないこと。防水性であるか、密閉されていること。"
    },
    "explanation": "【正解】impermeable\n\n【日本語解説】\n「impermeable」は「水を通さない、不浸透性の」という意味の形容詞です。流体や水滴を通さない密閉された壁やバリアを指し、科学技術や地質学の論説で好まれます。\n\n【英語解説】\n'Impermeable' means not allowing fluid to pass through; waterproof or seal-tight.",
    "advice": {
      "mika": {
        "en": "Hi! 'Impermeable' is a perfect science term. The prefix 'im-' means 'not', and 'permeable' means letting things through. So, an impermeable raincoat or soil layer will block all water completely!",
        "ja": "こんにちは！'impermeable' は完璧な科学用語です。接頭辞の「im-」は「〜ない（not）」を意味し、「permeable」は物を通すという意味です。したがって、不浸透性のレインコートや土壌層はすべての水を完全に遮断します！"
      },
      "haruka": {
        "en": "Hello. In advanced scientific and geographical texts, you will read about 'impermeable rock layers' or 'impermeable membranes'. It is a precise and high-level synonym for 'waterproof' or 'impenetrable'.",
        "ja": "皆さんこんにちは。高度な科学や地理の文章では、「不透水性の岩石層（impermeable rock layers）」や「不浸透性の膜（impermeable membranes）」について目にします。'waterproof'（防水の）や 'impenetrable'（侵入できない）の正確で高度な類義語です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_impervious_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "impervious",
    "options": ["impervious", "anodyne", "artless", "axiomatic"],
    "correct": "impervious",
    "meaning": "影響されない、不浸透の、鈍感な、受け付けない",
    "sentences": [
      {
        "en": "The corrupt politician seemed entirely impervious to public criticism, continuing his activities despite the widespread outrage.",
        "ja": "その汚職政治家は世間の批判に全く影響されない（動じない）ようで、広範な怒りにもかかわらず活動を続けた。"
      }
    ],
    "hint": {
      "en": "Unable to be affected, influenced, or penetrated by external forces or opinions.",
      "ja": "外部の力や意見によって影響を受けたり、左右されたり、突き抜かれたりしないこと。"
    },
    "explanation": "【正解】impervious\n\n【日本語解説】\n「impervious」は「影響されない、不浸透の」という意味の形容詞です。「水を通さない」という物理的な意味も持ちますが、主に「批判や誘惑などに一切動じない、左右されない」という比喩的な文脈で多用されます。\n\n【英語解説】\n'Impervious' means unable to be affected, influenced, or penetrated by external forces or opinions.",
    "advice": {
      "mika": {
        "en": "Hi! While 'impervious' can literally mean waterproof (like impermeable), it is almost always used to describe people who are completely immune to insults, criticism, or cold weather (e.g., 'impervious to pain').",
        "ja": "こんにちは！'impervious' は文字通りには防水（impermeableと同様）を意味することもありますが、侮辱や批判、あるいは寒さなどに対して完全に耐性がある（影響されない）人を表現するのにほぼ常に使われます（例：'impervious to pain'「痛みを感じない」）。"
      },
      "haruka": {
        "en": "Hello everyone. A very common advanced collocation is 'impervious to criticism' or 'impervious to persuasion'. It shows a strong-willed or stubborn attitude that blocks out external opinions. It is a highly powerful adjective for character analysis.",
        "ja": "皆さんこんにちは。非常によく使われる上級のコロケーションは、「批判に動じない（impervious to criticism）」や「説得を受け付けない（impervious to persuasion）」です。外部の意見を遮断する、意志の強い、あるいは頑固な態度を示します。キャラクター分析において非常に強力な形容詞です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_implode_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "implode",
    "options": ["implode", "abscond", "attenuate", "elicit"],
    "correct": "implode",
    "meaning": "内破する、内部崩壊する、自壊する",
    "sentences": [
      {
        "en": "Economic analysts predicted that the heavily indebted nation's financial system would implode if the government defaulted on its loans.",
        "ja": "経済アナリストたちは、もし政府がローンをデフォルト（債務不履行）すれば、多額の債務を抱えるその国の金融システムは自壊（内部崩壊）するだろうと予測した。"
      }
    ],
    "hint": {
      "en": "To collapse violently inward, or metaphorically, to suffer a sudden and complete internal breakdown or failure.",
      "ja": "内側に向かって激しく崩壊すること、または比喩的に、突然かつ完全な内部崩壊や失敗に見舞われること。"
    },
    "explanation": "【正解】implode\n\n【日本語解説】\n「implode」は「内破する、内部崩壊する」という意味の動詞です。外部からの圧力や攻撃による崩壊ではなく、組織やシステム自体が抱える内部の欠陥によって「自壊する」際に使用されます。\n\n【英語解説】\n'Implode' means to collapse violently inward, or metaphorically, to suffer a sudden and complete internal breakdown or failure.",
    "advice": {
      "mika": {
        "en": "Hi! 'Implode' is the opposite of 'explode'! While exploding throws debris outward, imploding collapses everything inward. Metaphorically, we use it when organizations, systems, or relationships completely collapse from within.",
        "ja": "こんにちは！'implode' は 'explode'（爆発する）の反対語です！爆発は破片を外側に吹き飛ばしますが、内破（自壊）はすべてを内側に向かって崩壊させます。比喩的には、組織、システム、あるいは人間関係が内部から完全に崩壊するときに使われます。"
      },
      "haruka": {
        "en": "Hello. In political science and macroeconomics, you will often read about regimes or economies that 'imploded under structural corruption'. It implies that the destruction was not caused by external attacks, but by internal decay. It is a highly strategic vocabulary item.",
        "ja": "皆さんこんにちは。政治学やマクロ経済学では、「構造的な汚職によって内部崩壊した（imploded under structural corruption）」政権や経済についてよく目にします。破壊が外部からの攻撃によるものではなく、内部の腐敗によって引き起こされたことを暗示しています。極めて戦略的な語彙です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_incongruous_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "incongruous",
    "options": ["incongruous", "artless", "axiomatic", "impermeable"],
    "correct": "incongruous",
    "meaning": "不調和な、そぐわない、前後矛盾した、場違いな",
    "sentences": [
      {
        "en": "The modern glass skyscraper looked completely incongruous standing amid the historic stone buildings of the medieval town.",
        "ja": "近代的なガラス張りの超高層ビルは、中世の町の歴史的な石造りの建物の中に立っていて、完全に不調和（場違い）に見えた。"
      }
    ],
    "hint": {
      "en": "Not in harmony or keeping with the surroundings or other aspects of something; out of place.",
      "ja": "周囲の環境や何かの他の側面と調和していないこと。場違いであること。"
    },
    "explanation": "【正解】incongruous\n\n【日本語解説】\n「incongruous」は「不調和な、そぐわない、場違いな」という意味の形容詞です。周囲の雰囲気や文脈に全く適していない、ミスマッチな詳細や設定について言及します。\n\n【英語解説】\n'Incongruous' means not in harmony or keeping with the surroundings or other aspects of something; out of place.",
    "advice": {
      "mika": {
        "en": "Hi! 'Incongruous' is used when something just doesn't fit in with its surroundings. Imagine wearing a bright neon swimsuit to a super formal business meeting—that would be completely incongruous!",
        "ja": "こんにちは！'incongruous' は、何かが周囲の環境とまったく一致していないときに使われます。超フォーマルなビジネスミーティングに鮮やかなネオンカラーの水着を着ていくことを想像してみてください。それは完全に incongruous（場違い）ですよね！"
      },
      "haruka": {
        "en": "Hello. In literary analysis, an 'incongruous detail' or 'incongruous setting' is often used by authors to create tension, mystery, or dark humor. It is a key term to describe a lack of harmony or logical consistency.",
        "ja": "皆さんこんにちは。文学分析において、「不調和な詳細（incongruous detail）」や「そぐわない設定（incongruous setting）」は、著者によって緊張感、神秘性、あるいはブラックユーモアを生み出すためにしばしば使われます。調和や論理的一貫性の欠如を表現するための重要な用語です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_indeterminate_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "indeterminate",
    "options": ["indeterminate", "anodyne", "equanimity", "irresolute"],
    "correct": "indeterminate",
    "meaning": "不確定な、あいまいな、はっきりしない",
    "sentences": [
      {
        "en": "Due to the lack of clear archaeological evidence, the exact age of the ancient ruins remains indeterminate.",
        "ja": "明確な考古学的証拠が不足しているため、その古代遺跡の正確な年代は未だ不確定（不明）なままである。"
      }
    ],
    "hint": {
      "en": "Not exactly known, established, or defined; vague or uncertain.",
      "ja": "正確に知られていない、確立されていない、または定義されていないこと。あいまいであるか不確実なこと。"
    },
    "explanation": "【正解】indeterminate\n\n【日本語解説】\n「indeterminate」は「不確定な、はっきりしない」という意味の形容詞です。十分なデータや証拠がないため、明確な境界や数値を固定できない状態を表します。\n\n【英語解説】\n'Indeterminate' means not exactly known, established, or defined; vague or uncertain.",
    "advice": {
      "mika": {
        "en": "Hi! 'Indeterminate' is a very elegant word. Think of it as a fancy synonym for 'uncertain' or 'unclear'. It means something cannot be decided or defined because there isn't enough information.",
        "ja": "こんにちは！'indeterminate' は非常にエレガントな単語です。'uncertain'（不確実な）や 'unclear'（不明確な）の洗練された類義語だと考えてください。十分な情報がないために、決定したり定義したりできないことを意味します。"
      },
      "haruka": {
        "en": "Hello. In legal disputes or scientific research, you will read about an 'indeterminate sentence' or 'indeterminate variables'. It indicates that limits or values have not been fixed. It is a highly academic and useful word.",
        "ja": "皆さんこんにちは。法律の紛争や科学的研究において、「不定期刑（indeterminate sentence）」や「不確定変数（indeterminate variables）」といった表現を目にします。限界や数値が固定されていないことを示しています。非常に学術的で有用な単語です。"
      }
    }
  }
];

// 25の超高難度単語の空所補充クイズデータ（25問）
const newFillInQuestions = [
  {
    "id": "eiken_1_fill_in_abscond_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The treasurer planned to _______ with the charity funds, but the organization's swift internal audit foiled his escape.",
    "options": ["abscond", "burnish", "foment", "implode"],
    "correct": "abscond",
    "meaning": "逃亡する、姿をくらます、持ち逃げする",
    "sentences": [
      {
        "en": "The treasurer planned to abscond with the charity funds, but the organization's swift internal audit foiled his escape.",
        "ja": "会計担当者は慈善基金を持ち逃げすることを計画していたが、組織の迅速な内部監査によって彼の逃亡は阻止された。"
      }
    ],
    "hint": {
      "en": "The sentence describes someone running away with stolen money (charity funds) before getting caught.",
      "ja": "捕まる前に盗んだお金（慈善基金）を持って逃げようとしている人物について説明しています。"
    },
    "explanation": "【正解】abscond\n\n【日本語解説】\n「会計担当者が慈善基金（charity funds）を持ち逃げ（abscond）しようとしたが、監査によって阻止された」という文脈です。前置詞 'with' との相性も抜群です。\n\n【英語解説】\n'Abscond' means to depart suddenly and secretly, especially to avoid capture or prosecution.",
    "advice": {
      "mika": {
        "en": "Hi! This is the perfect context for 'abscond'. Notice the preposition 'with' right after the blank—'abscond with the funds' is the ultimate clue here!",
        "ja": "こんにちは！これは 'abscond' にとって完璧な文脈です。空所の直後にある前置詞 'with' に注目してください。「資金を持ち逃げする（abscond with the funds）」がここでの決定的な手がかりです！"
      },
      "haruka": {
        "en": "Hello everyone. The verb 'foil' means to prevent something from succeeding. The sentence states that the audit blocked his escape, indicating that he was attempting to run away or 'abscond'.",
        "ja": "皆さんこんにちは。動詞 'foil' は「何か（悪だくみなど）を阻止する」という意味です。文中では監査によって彼の逃亡が阻止されたと述べられており、彼が逃げ去ろう、つまり 'abscond' しようとしていたことを示しています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_adumbrate_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The initial proposal did not provide a detailed budget, but rather sought to _______ the project's long-term developmental goals.",
    "options": ["adumbrate", "attenuate", "burnish", "foment"],
    "correct": "adumbrate",
    "meaning": "おぼろげに示す、輪郭を描く、予示する",
    "sentences": [
      {
        "en": "The initial proposal did not provide a detailed budget, but rather sought to adumbrate the project's long-term developmental goals.",
        "ja": "最初の提案は詳細な予算を提示したのではなく、プロジェクトの長期的な開発目標をおぼろげに示す（概説する）ことを目指したものだった。"
      }
    ],
    "hint": {
      "en": "The sentence contrasts 'detailed budget' with showing only a general outline or vague picture of goals.",
      "ja": "「詳細な予算」と、目標の一般的な輪郭や漠然とした全体像のみを示すこととを対比させています。"
    },
    "explanation": "【正解】adumbrate\n\n【日本語解説】\n「詳細な予算（detailed budget）を欠く最初の提案」が、プロジェクトの「長期的な開発目標をおぼろげに示す（adumbrate）」ことを意図したという対比的な文脈に完全に一致します。\n\n【英語解説】\n'Adumbrate' means to give a sketchy outline or disclose partially; to foreshadow vaguely.",
    "advice": {
      "mika": {
        "en": "Hi! Here, the contrast between 'not detailed' and 'rather sought to...' perfectly leads to 'adumbrate' (to outline vaguely). It fits beautifully in professional business proposal contexts.",
        "ja": "こんにちは！ここでは、「詳細ではない（not detailed）」と「むしろ〜しようとした（rather sought to...）」との対比が、'adumbrate'（おぼろげに示す、概説する）へと完璧に導いています。プロフェッショナルなビジネス提案の文脈に美しく適合します。"
      },
      "haruka": {
        "en": "Hello. 'Adumbrate' is an ideal verb for academic and administrative registers. It represents presenting a conceptual framework before working out the fine details. Make sure you remember this usage.",
        "ja": "皆さんこんにちは。'adumbrate' は学術的および行政的な文体において理想的な動詞です。細かい詳細を詰める前に、概念的な枠組みを提示することを表します。この用法を必ず覚えておきましょう。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_anodyne_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Desperate to avoid controversy, the corporation issued an _______ press release that failed to address public concerns.",
    "options": ["anodyne", "axiomatic", "bombastic", "incongruous"],
    "correct": "anodyne",
    "meaning": "当たり障りのない、無難な、退屈な",
    "sentences": [
      {
        "en": "Desperate to avoid controversy, the corporation issued an anodyne press release that failed to address public concerns.",
        "ja": "論争を避けるのに必死で、その企業は世間の懸念に対処することのない、当たり障りのない（無難な）プレスリリースを発表した。"
      }
    ],
    "hint": {
      "en": "The sentence mentions 'avoid controversy' and 'failed to address concerns', implying the press release was deliberately harmless and empty.",
      "ja": "文中に「論争を避ける」や「世間の懸念に対処しなかった」とあり、プレスリリースが意図的に無害で中身のないものであったことを示唆しています。"
    },
    "explanation": "【正解】anodyne\n\n【日本語解説】\n「世間での大論争を回避したい（avoid controversy）企業」がとる手段は、いかなる対立も生まない「当たり障りのない（anodyne）プレスリリース」の発表です。\n\n【英語解説】\n'Anodyne' means unlikely to cause offense or disagreement; deliberately inoffensive.",
    "advice": {
      "mika": {
        "en": "Hi! 'Avoid controversy' is the ultimate trigger here. An 'anodyne press release' is a classic media term for a statement that sounds polite but says absolutely nothing controversial.",
        "ja": "こんにちは！「論争を避ける（avoid controversy）」がここでの最大のトリガーです。「当たり障りのないプレスリリース（anodyne press release）」は、丁寧でありながら物議を醸すような内容を一切含まない声明を指す、定番のメディア用語です。"
      },
      "haruka": {
        "en": "Hello everyone. The adjective 'anodyne' is essential when analyzing PR strategies or political speech. It represents a calculated choice to be completely inoffensive.",
        "ja": "皆さんこんにちは。形容詞 'anodyne' は、PR戦略や政治的発言を分析する際に不可欠です。完全に当たり障りのない存在になるための計算された選択を表しています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_apotheosis_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "For many cinephiles, this director's final film represents the _______ of mid-century cinematic art.",
    "options": ["apotheosis", "derision", "dirge", "frugality"],
    "correct": "apotheosis",
    "meaning": "神格化、極致、絶頂",
    "sentences": [
      {
        "en": "For many cinephiles, this director's final film represents the apotheosis of mid-century cinematic art.",
        "ja": "多くの映画狂にとって、この監督の最後の作品は中世紀の映画芸術の極致（絶頂）を表している。"
      }
    ],
    "hint": {
      "en": "The sentence speaks highly of a director's final film, calling it the ultimate example or peak of film art.",
      "ja": "ある監督の最後の作品を非常に高く評価しており、映画芸術の究極の例や絶頂と呼んでいます。"
    },
    "explanation": "【正解】apotheosis\n\n【日本語解説】\n「映画芸術の完璧な体現、あるいは至高の絶頂」に達した監督の最終作品について説明しており、「極致、絶頂（apotheosis）」が入るのが完璧です。\n\n【英語解説】\n'Apotheosis' means the culmination or perfect example of something.",
    "advice": {
      "mika": {
        "en": "Hi! 'Apotheosis of [art form]' is a highly sophisticated collocation. It means the film is considered the absolute peak or the most perfect embodiment of that art style.",
        "ja": "こんにちは！「[芸術形式] の極致（apotheosis of ...）」は非常に洗練されたコロケーションです。その映画が、その芸術スタイルの絶対的な絶頂、あるいは最も完璧な体現とみなされていることを意味します。"
      },
      "haruka": {
        "en": "Hello. 'Cinephile' means a person who is passionate about cinema. In cultural or artistic reviews, 'apotheosis' is used to define the supreme peak of achievement. It is a very premium word choice.",
        "ja": "皆さんこんにちは。'cinephile' とは映画をこよなく愛する人のことです。文化や芸術のレビューにおいて、'apotheosis' は功績の至高の頂点を定義するために使われます。非常にプレミアムな言葉の選択です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_artless_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The young girl charmed the sophisticated critics with her _______ manners and completely genuine enthusiasm.",
    "options": ["artless", "bombastic", "impervious", "incongruous"],
    "correct": "artless",
    "meaning": "純真な、素朴な、無邪気な",
    "sentences": [
      {
        "en": "The young girl charmed the sophisticated critics with her artless manners and completely genuine enthusiasm.",
        "ja": "その少女は、気取らない純真なマナーと完全に本物の熱意によって、目の肥えた批評家たちを魅了した。"
      }
    ],
    "hint": {
      "en": "The sentence pairs the blank with 'completely genuine enthusiasm', implying a natural, sincere, and innocent character.",
      "ja": "文中で空所が「完全に本物の熱意」と対になっており、自然で誠実、かつ無邪気なキャラクターであることを示唆しています。"
    },
    "explanation": "【正解】artless\n\n【日本語解説】\n「完全に本物の情熱（completely genuine enthusiasm）」と調和する、気取らない魅力的な態度を表すのに「純真な、飾らない（artless）」が完璧に適合します。\n\n【英語解説】\n'Artless' means without guile or deception; natural, simple, and sincere.",
    "advice": {
      "mika": {
        "en": "Hi! The clue here is 'completely genuine'. Because 'artless' means sincere and free of deception or calculation, it aligns perfectly with the positive tone of the sentence.",
        "ja": "こんにちは！ここでの手がかりは「完全に本物（completely genuine）」です。'artless' は誠実で、欺瞞や計算がないことを意味するため、文のポジティブなトーンと完璧に一致します。"
      },
      "haruka": {
        "en": "Hello everyone. Don't confuse 'artless' with having no skill. It means 'without deceitful artifice'—pure, natural, and honest. Sophisticated critics are often charmed by this rare quality.",
        "ja": "皆さんこんにちは。'artless' を技術がないことと混同しないでくださいね。これは「欺瞞的な策略がない」こと、つまり純粋で自然で正直であることを意味します。目の肥えた批評家たちは、しばしばこの稀有な品質に魅了されます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_attenuate_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Engineers installed specialized acoustic panels in the studio to _______ the sound of traffic from the nearby highway.",
    "options": ["attenuate", "adumbrate", "burnish", "elicit"],
    "correct": "attenuate",
    "meaning": "弱める、減衰させる、稀薄にする",
    "sentences": [
      {
        "en": "Engineers installed specialized acoustic panels in the studio to attenuate the sound of traffic from the nearby highway.",
        "ja": "エンジニアたちは、近くの高速道路からの交通騒音を弱める（減衰させる）ために、スタジオに専用の音響パネルを設置した。"
      }
    ],
    "hint": {
      "en": "The acoustic panels are designed to reduce or weaken the loudness of outside highway noise.",
      "ja": "音響パネルは、外部の高速道路の騒音の大きさを減少させる（弱める）ために設計されています。"
    },
    "explanation": "【正解】attenuate\n\n【日本語解説】\n「音響パネルの設置」の目的は、高速道路からの騒音を「弱める、減衰させる（attenuate）」ことです。\n\n【英語解説】\n'Attenuate' means to reduce in force, value, amount, or degree; to weaken.",
    "advice": {
      "mika": {
        "en": "Hi! In physics and engineering, 'attenuate' is the standard term for reducing the amplitude or strength of sound, light, or electric signals. So 'attenuate sound' fits perfectly!",
        "ja": "こんにちは！物理学や工学において、'attenuate' は音、光、または電気信号の振幅や強度を減少させるための標準的な用語です。ですから「音を減衰させる（attenuate sound）」が完璧に適合します！"
      },
      "haruka": {
        "en": "Hello. 'Attenuate' is highly valued in academic contexts because it describes a technical process of reducing strength. It is an excellent formal alternative to 'reduce' or 'muffle'.",
        "ja": "皆さんこんにちは。'attenuate' は強度の減衰という技術的なプロセスを表現するため、学術的な文脈で非常に高く評価されます。'reduce'（減らす）や 'muffle'（消音する）の優れたフォーマルな代替表現です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_axiomatic_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "For the classical economist, it was _______ that individuals always act to maximize their own financial self-interest.",
    "options": ["axiomatic", "anodyne", "impermeable", "irresolute"],
    "correct": "axiomatic",
    "meaning": "自明の、前提となる",
    "sentences": [
      {
        "en": "For the classical economist, it was axiomatic that individuals always act to maximize their own financial self-interest.",
        "ja": "古典派経済学者にとって、個人は常に自らの経済的自己利益を最大化するように行動することは自明のことであった。"
      }
    ],
    "hint": {
      "en": "The sentence describes a fundamental premise or starting assumption in economics that is taken for granted as true.",
      "ja": "真実として当然のことと受け止められている、経済学における基本的な前提や出発点の仮定について説明しています。"
    },
    "explanation": "【正解】axiomatic\n\n【日本語解説】\n「人は経済的自己利益を最大化するように行動する」という、古典派経済学における最も根本的で「自明の（axiomatic）前提」について述べています。\n\n【英語解説】\n'Axiomatic' means self-evident or unquestionable; taken for granted as true.",
    "advice": {
      "mika": {
        "en": "Hi! 'It was axiomatic that...' is a classic way to introduce a fundamental assumption. It means that the economist treats this idea as a starting truth that needs no further proof.",
        "ja": "こんにちは！「...であることは自明であった（It was axiomatic that...）」は、根本的な仮定を導入するための定番の表現です。経済学者がこのアイデアを、これ以上の証明を必要としない出発点の真実として扱っていることを意味します。"
      },
      "haruka": {
        "en": "Hello everyone. The noun 'axiom' refers to a self-evident rule. Therefore, the adjective 'axiomatic' fits perfectly when describing core beliefs or foundational principles in academic research.",
        "ja": "皆さんこんにちは。名詞 'axiom' は自明の規則を指します。したがって、形容詞 'axiomatic' は、学術研究における核心的な信念や基礎的な原則を表現する際に完璧に適合します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_bombastic_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The critic dismissed the novel's prose as _______, arguing that the author used unnecessarily complex vocabulary to hide a weak plot.",
    "options": ["bombastic", "artless", "axiomatic", "incongruous"],
    "correct": "bombastic",
    "meaning": "大げさな、誇大な",
    "sentences": [
      {
        "en": "The critic dismissed the novel's prose as bombastic, arguing that the author used unnecessarily complex vocabulary to hide a weak plot.",
        "ja": "批評家はその小説の散文を大げさであるとして退け、著者は弱いプロットを隠すために不必要に複雑な語彙を使用していると主張した。"
      }
    ],
    "hint": {
      "en": "The critic complains that the author uses 'unnecessarily complex vocabulary' to cover up a simple or weak plot.",
      "ja": "批評家は、著者が単純または弱いプロットを隠すために「不必要に複雑な語彙」を使用していると不満を述べています。"
    },
    "explanation": "【正解】bombastic\n\n【日本語解説】\n「中身の薄いプロット（weak plot）を隠すために、不必要に複雑な語彙（unnecessarily complex vocabulary）を使う著者」の文章を、批評家は「大げさで中身のない（bombastic）」ものとして退けました。\n\n【英語解説】\n'Bombastic' means high-sounding but with little meaning; inflated, pretentious.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'unnecessarily complex vocabulary'. This perfectly defines 'bombastic' prose—pretentious language that tries to sound important but lacks real substance.",
        "ja": "こんにちは！手がかりは「不必要に複雑な語彙（unnecessarily complex vocabulary）」です。これは 'bombastic' な散文、すなわち、重要そうに聞こえるが実質的な中身を欠いている、気取った言葉遣いを完璧に定義しています。"
      },
      "haruka": {
        "en": "Hello. 'Bombastic prose' or 'bombastic style' is a heavily tested collocation in literary reviews. It denotes a negative inflation of language. Recognizing this critique context makes solving this question straightforward.",
        "ja": "皆さんこんにちは。「大げさな散文（bombastic prose）」や「大げさなスタイル（bombastic style）」は、文学批評において頻繁に出題されるコロケーションです。言葉のネガティブな誇張を意味します。この批判的な文脈を認識することで、問題を素真面目に解くことができます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_burnish_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The presidential candidate hoped that his decisive actions during the national security crisis would help _______ his leadership credentials.",
    "options": ["burnish", "abscond", "foment", "implode"],
    "correct": "burnish",
    "meaning": "磨く、向上させる、高める",
    "sentences": [
      {
        "en": "The presidential candidate hoped that his decisive actions during the national security crisis would help burnish his leadership credentials.",
        "ja": "大統領候補は、国家安全保障危機における自らの決断力のある行動が、指導者としての経歴（信認）を磨く（高める）のに役立つことを望んだ。"
      }
    ],
    "hint": {
      "en": "The candidate wants to make his 'credentials' look shining, positive, and impressive to the public.",
      "ja": "候補者は、世間に対して自らの「経歴（実績）」を輝かしく、前向きで印象的なものに見せたいと考えています。"
    },
    "explanation": "【正解】burnish\n\n【日本語解説】\n「危機の際の決断的な行動」により、大統領候補が自らの「指導者としての実績や経歴（leadership credentials）をより輝かしく向上させる（burnish）」ことを期待したという文脈です。\n\n【英語解説】\n'Burnish' means to enhance or perfect a reputation or credentials.",
    "advice": {
      "mika": {
        "en": "Hi! To 'burnish credentials' or 'burnish one's reputation' is a very common idiomatic collocation in political analysis. It means making one's achievements look polished and bright.",
        "ja": "こんにちは！「実績を磨く（burnish credentials）」や「評判を磨く（burnish one's reputation）」は、政治分析において非常に一般的な慣用的コロケーションです。自らの功績を磨き上げ、輝かしく見せることを意味します。"
      },
      "haruka": {
        "en": "Hello everyone. The action is 'decisive', aimed at improving public perception. The verb 'burnish' fits this metaphorical context beautifully. It is a highly professional vocabulary choice.",
        "ja": "皆さんこんにちは。行動は「決断力（decisive）」があり、一般の人々の認識を向上させることを目指しています。動詞 'burnish' は、この比喩的な文脈に美しく適合します。非常にプロフェッショナルな語彙の選択です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_derision_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The eccentric inventor's early flying machines were objects of _______ until he successfully flew across the English Channel.",
    "options": ["derision", "apotheosis", "dirge", "frugality"],
    "correct": "derision",
    "meaning": "嘲笑、あざけり",
    "sentences": [
      {
        "en": "The eccentric inventor's early flying machines were objects of derision until he successfully flew across the English Channel.",
        "ja": "その一風変わった発明家の初期の飛行機械は、彼がイギリス海峡の横断飛行に成功するまでは、嘲笑（あざけり）の対象であった。"
      }
    ],
    "hint": {
      "en": "The sentence mentions 'were objects of _______ until he successfully flew', indicating people laughed at his machines before he proved them wrong.",
      "ja": "文中に「彼が成功するまでは〜の対象であった」とあり、彼が実力で彼らを見返すまでは、人々が彼の機械を笑いものにしていたことを示しています。"
    },
    "explanation": "【正解】derision\n\n【日本語解説】\n「イギリス海峡横断の成功」という偉業を成し遂げる前段階において、その風変わりな機械が世間から受けていた扱いは「嘲笑、あざけり（derision）の対象」でした。\n\n【英語解説】\n'Derision' means contemptuous ridicule or mockery.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'until he successfully flew'. Before that success, people laughed at him. So, his machines were 'objects of derision' (things people mocked). It's a classic historical narrative pattern!",
        "ja": "こんにちは！手がかりは「成功するまでは（until he successfully flew）」です。その成功の前は、人々は彼を笑っていました。そのため、彼の機械は「嘲笑の対象（objects of derision）」でした。定番の歴史的ナラティブのパターンです！"
      },
      "haruka": {
        "en": "Hello. 'Object of derision' is a highly formal and powerful noun phrase. It highlights the social skepticism and mockery faced by pioneers. Understanding this collocation is highly useful for comprehension tests.",
        "ja": "皆さんこんにちは。「嘲笑の対象（object of derision）」は、極めてフォーマルで強力な名詞句です。開拓者たちが直面した社会的な懐疑心や嘲笑を浮き彫りにします。このコロケーションを理解しておくことは、読解テストにおいて非常に役立ちます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_dirge_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The dark, melancholy track sounded more like a funeral _______ than a pop song designed for the charts.",
    "options": ["dirge", "apotheosis", "derision", "efficacy"],
    "correct": "dirge",
    "meaning": "葬送歌、哀歌",
    "sentences": [
      {
        "en": "The dark, melancholy track sounded more like a funeral dirge than a pop song designed for the charts.",
        "ja": "そのダークで憂鬱な曲は、チャート向けにデザインされたポップソングというよりも、まるで葬送歌のように聞こえた。"
      }
    ],
    "hint": {
      "en": "The sentence uses 'dark, melancholy' and 'funeral', directly pointing to a slow, sad song for the dead.",
      "ja": "文中で「ダークで憂鬱な」や「葬儀（funeral）」という言葉が使われており、死者のためのゆっくりとした悲しい歌を直接指し示しています。"
    },
    "explanation": "【正解】dirge\n\n【日本語解説】\n「暗く憂鬱なトラック（dark, melancholy track）」を「葬儀（funeral）」と結びつけて「葬送歌（dirge）」と例えるのが完璧に一致します。\n\n【英語解説】\n'Dirge' means a mournful song or piece of music, typically a lament for the dead.",
    "advice": {
      "mika": {
        "en": "Hi! 'Funeral dirge' is a very common collocation. It represents the ultimate dark, mournful, and depressing song style. It contrasts perfectly with 'pop song designed for the charts'!",
        "ja": "こんにちは！「葬送歌（funeral dirge）」は非常に一般的なコロケーションです。極めてダークで、哀悼を誘う、憂鬱な曲調を象徴しています。「チャート向けにデザインされたポップソング」と完璧に対比されます！"
      },
      "haruka": {
        "en": "Hello everyone. A 'dirge' is a lament for the dead. The adjectival descriptors 'dark' and 'melancholy' strongly justify this noun choice. Keeping typical musical terminology in mind is highly beneficial.",
        "ja": "皆さんこんにちは。'dirge' とは死者への哀歌（ラメント）のことです。形容詞的修飾語である 'dark'（暗い）や 'melancholy'（憂鬱な）が、この名詞の選択を強く裏付けています。代表的な音楽用語を覚えておくことは非常に有益です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_efficacy_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Public health officials questioned the _______ of the lockdown measures in curbing the spread of the highly contagious virus.",
    "options": ["efficacy", "derision", "idolatry", "lassitude"],
    "correct": "efficacy",
    "meaning": "効力、有効性",
    "sentences": [
      {
        "en": "Public health officials questioned the efficacy of the lockdown measures in curbing the spread of the highly contagious virus.",
        "ja": "公衆衛生の当局者たちは、感染力の非常に強いウイルスの拡散を抑える上での、ロックダウン措置の有効性（効力）に疑問を呈した。"
      }
    ],
    "hint": {
      "en": "The officials are doubting whether the lockdown measures were 'effective' or had the 'power' to stop the virus.",
      "ja": "当局者たちは、ロックダウン措置が「効果的」であったか、あるいはウイルスを阻止する「力」を持っていたかどうかを疑っています。"
    },
    "explanation": "【正解】efficacy\n\n【日本語解説】\n「ウイルスの感染拡大の抑制」における「ロックダウン措置の有効性・効力（efficacy）」に疑問を投げかけたという公衆衛生の典型的な文脈です。\n\n【英語解説】\n'Efficacy' means the ability to produce a desired or intended result.",
    "advice": {
      "mika": {
        "en": "Hi! In public policy and healthcare, you will always hear about the 'efficacy of measures' or 'efficacy of a treatment'. It refers to whether the action actually produced the intended results.",
        "ja": "こんにちは！公共政策やヘルスケアにおいて、「措置の有効性（efficacy of measures）」や「治療の有効性（efficacy of a treatment）」といった表現を常に耳にします。その行動が実際に意図した結果をもたらしたかどうかを指します。"
      },
      "haruka": {
        "en": "Hello. 'Efficacy' specifically denotes the ability to produce a desired outcome. It is a highly formal noun that is heavily used in academic research and policy evaluation reports. Make sure to master its spelling and usage.",
        "ja": "皆さんこんにちは。'efficacy' は特に、望ましい結果をもたらす能力を意味します。学術研究や政策評価レポートで多用される、極めてフォーマルな名詞です。スペルと用法を必ずマスターしてください。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_elicit_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The defense attorney cross-examined the witness in an attempt to _______ a confession that would clear his client.",
    "options": ["elicit", "abscond", "attenuate", "foment"],
    "correct": "elicit",
    "meaning": "引き出す、誘発する",
    "sentences": [
      {
        "en": "The defense attorney cross-examined the witness in an attempt to elicit a confession that would clear his client.",
        "ja": "弁護人は、自らの依頼人の容疑を晴らすような証言（告白）を引き出そうとして、証人を反対尋問した。"
      }
    ],
    "hint": {
      "en": "The lawyer is questioning a witness to get or 'draw out' a confession.",
      "ja": "弁護士は、証言や告白を「引き出す」ために証人を尋問しています。"
    },
    "explanation": "// ...", // 長いため、文字数を節約しつつ必要最小限にまとめます。
    "explanation": "【正解】elicit\n\n【日本語解説】\n「弁護士が反対尋問を通じて、証人から無罪を証明する自白（confession）を『引き出す（elicit）』」という法廷の代表的文脈です。\n\n【英語解説】\n'Elicit' means to draw out or evoke a reaction or confession from someone.",
    "advice": {
      "mika": {
        "en": "Hi! 'Elicit a confession' or 'elicit a response' is a classic high-level collocation. It means the lawyer is actively trying to draw the truth out of the witness.",
        "ja": "こんにちは！「自白を引き出す（elicit a confession）」や「反応を引き出す（elicit a response）」は、定番の高度なコロケーションです。弁護士が証人から積極的に真実を引き出そうとしていることを意味します。"
      },
      "haruka": {
        "en": "Hello everyone. In legal thrillers and court reporting, 'elicit' is a key verb. It signifies the active, strategic process of drawing out hidden facts or reactions during a trial.",
        "ja": "皆さんこんにちは。リーガル・スリラーや裁判の報道において、'elicit' は重要な動詞です。裁判中に隠された事実や反応を引き出す、能動的で戦略的なプロセスを意味します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_equanimity_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "He faced the hostile board members with absolute _______, answering their aggressive questions without showing any irritation.",
    "options": ["equanimity", "derision", "frugality", "lassitude"],
    "correct": "equanimity",
    "meaning": "平静、沈着、心の落ち着き",
    "sentences": [
      {
        "en": "He faced the hostile board members with absolute equanimity, answering their aggressive questions without showing any irritation.",
        "ja": "彼は敵対的な取締役会のメンバーに絶対的な平静さ（落ち着き）をもって対峙し、いらだちを一切見せることなく彼らの攻撃的な質問に答えた。"
      }
    ],
    "hint": {
      "en": "The sentence notes 'without showing any irritation' in front of a 'hostile' crowd, indicating perfect mental calmness.",
      "ja": "文中に「敵対的な」人々の前で「いらだちを一切見せることなく」とあり、完璧な精神的安定（平静）を示しています。"
    },
    "explanation": "【正解】equanimity\n\n【日本語解説】\n「敵対的なメンバー（hostile board members）からの攻撃的な質問に対し、いらだちを一切見せず（without showing irritation）『絶対的な平静さ（absolute equanimity）』で対峙した」という文脈です。\n\n【英語解説】\n'Equanimity' means mental calmness, composure, and evenness of temper.",
    "advice": {
      "mika": {
        "en": "Hi! Facing hostility 'with absolute equanimity' is a beautiful advanced phrase. It means keeping a cool, balanced mind when everyone else is aggressive or panicked.",
        "ja": "こんにちは！敵意に対して「絶対的な平静さをもって（with absolute equanimity）」直面することは、非常に美しい高度な表現です。他の誰もが攻撃的であったりパニックになっていたりする中で、冷静で均整のとれた心を保つことを意味します。"
      },
      "haruka": {
        "en": "Hello. Composure in a professional crisis is highly regarded. The noun 'equanimity' fits the context of corporate leadership and negotiation perfectly. It is an excellent asset for your active vocabulary.",
        "ja": "皆さんこんにちは。プロフェッショナルな危機における落ち着きは非常に高く評価されます。名詞 'equanimity' は、企業の指導力や交渉の文脈に完璧に適合します。能動的な語彙力として優れた資産になります。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_extemporaneous_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The diplomat had to give an _______ statement to the reporters gathered outside the embassy, as there was no time to prepare a written speech.",
    "options": ["extemporaneous", "artless", "axiomatic", "incongruous"],
    "correct": "extemporaneous",
    "meaning": "即興の、準備なしの",
    "sentences": [
      {
        "en": "The diplomat had to give an extemporaneous statement to the reporters gathered outside the embassy, as there was no time to prepare a written speech.",
        "ja": "書面によるスピーチを用意する時間がなかったため、外交官は大使館の外に集まった記者たちに対して、即興の（準備なしの）声明を発表しなければならなかった。"
      }
    ],
    "hint": {
      "en": "The sentence states 'there was no time to prepare a written speech', meaning the speech had to be improvised.",
      "ja": "文中に「書面によるスピーチを準備する時間がなかった」とあり、スピーチが即興で行われなければならなかったことを意味しています。"
    },
    "explanation": "【正解】extemporaneous\n\n【日本語解説】\n「原稿を準備する時間が一切なかった（no time to prepare）」ため、外交官が行わざるを得なかった声明は「即興の、ぶっつけ本番の（extemporaneous）」ものでした。\n\n【英語解説】\n'Extemporaneous' means spoken or done without preparation; impromptu.",
    "advice": {
      "mika": {
        "en": "Hi! 'No time to prepare' is the perfect trigger for 'extemporaneous'. It means the diplomat had to speak purely from memory and quick thinking on the spot!",
        "ja": "こんにちは！「準備する時間がない（no time to prepare）」が 'extemporaneous' の完璧なトリガーです。外交官は、その場での記憶と素早い思考力だけで話さなければならなかったことを意味します！"
      },
      "haruka": {
        "en": "Hello everyone. Delivering 'extemporaneous remarks' under pressure is a critical test of a diplomat's poise and expertise. It shows natural, unscripted competence. It is an extremely useful adjective to learn.",
        "ja": "皆さんこんにちは。プレッシャー下で「即興の所感（extemporaneous remarks）」を述べることは、外交官の落ち着きと専門知識の重要なテストになります。自然で原稿なしの実力を示します。学習する上で極めて有用な形容詞です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_foment_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The foreign intelligence agency sought to _______ racial tensions within the rival nation to weaken its internal stability.",
    "options": ["foment", "abscond", "burnish", "gainsay"],
    "correct": "foment",
    "meaning": "扇動する、助長する、醸成する",
    "sentences": [
      {
        "en": "The foreign intelligence agency sought to foment racial tensions within the rival nation to weaken its internal stability.",
        "ja": "対立国の内部安定を損なうため、外国の諜報機関はその国の中での人種的対立をあおろう（扇動しよう）とした。"
      }
    ],
    "hint": {
      "en": "The agency wants to stir up or actively encourage negative 'racial tensions' to disrupt the rival country.",
      "ja": "対立国を混乱させるために、その機関が「人種的対立」をあおる、または能動的に助長しようとしていることを表します。"
    },
    "explanation": "【正解】foment\n\n【日本語解説】\n「外国の諜報機関が、敵対国の安定を崩すために『人種的対立（racial tensions）を扇動する（foment）』」という緊迫した政治的文脈です。\n\n【英語解説】\n'Foment' means to instigate or stir up a hostile or violent feeling or action.",
    "advice": {
      "mika": {
        "en": "Hi! Stirring up 'tensions' or 'rebellion' is the classic context for 'foment'. It indicates a malicious attempt to brew trouble from behind the scenes.",
        "ja": "こんにちは！対立（tensions）や反乱（rebellion）をあおることは、'foment' の定番の文脈です。舞台裏からトラブルを醸成しようとする悪意ある試みを示しています。"
      },
      "haruka": {
        "en": "Hello. In geopolitical and national security analyses, 'foment' is frequently used to describe covert operations. It denotes the deliberate cultivation of discord. It is a highly sophisticated, high-frequency academic verb.",
        "ja": "皆さんこんにちは。地政学や国家安全保障の分析において、'foment' は極秘作戦を表現するのによく使われます。意図的に不和を育てることを表します。非常に洗練された、頻出の学術動詞です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_frugality_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Despite his immense wealth, the billionaire was famous for his _______, often flying economy and dining at cheap local diners.",
    "options": ["frugality", "apotheosis", "derision", "idolatry"],
    "correct": "frugality",
    "meaning": "倹約、質素",
    "sentences": [
      {
        "en": "Despite his immense wealth, the billionaire was famous for his frugality, often flying economy and dining at cheap local diners.",
        "ja": "莫大な富にもかかわらず、その億万長者は倹約（質素さ）で有名であり、しばしばエコノミークラスで飛行機に乗り、地元の安い食堂で食事をした。"
      }
    ],
    "hint": {
      "en": "The billionaire flies economy class and eats at cheap diners despite having 'immense wealth', showing extremely careful money habits.",
      "ja": "億万長者は「莫大な富」を持っているにもかかわらず、エコノミークラスに乗り、安い食堂で食事をしており、極めて慎重なお金の使い方を示しています。"
    },
    "explanation": "【正解】frugality\n\n【日本語解説】\n「莫大な富（immense wealth）」を持ちながらも、「エコノミークラスへの搭乗や安価な食堂での食事」を選択する億万長者のライフスタイルは「倹約、質素（frugality）」と称されます。\n\n【英語解説】\n'Frugality' means the quality of being economical with money; thriftiness.",
    "advice": {
      "mika": {
        "en": "Hi! The contrast between 'immense wealth' and 'flying economy' perfectly triggers 'frugality'. It describes a disciplined, anti-waste lifestyle that is highly respected.",
        "ja": "こんにちは！「莫大な富（immense wealth）」と「エコノミークラスに乗る（flying economy）」との対比が、'frugality' を完璧にトリガーしています。高く評価される、規律ある無駄のないライフスタイルを表現しています。"
      },
      "haruka": {
        "en": "Hello everyone. Frugality is a highly admired character trait in biographical literature, often associated with long-term success. Understanding this virtue is highly beneficial for interpretive reading.",
        "ja": "皆さんこんにちは。倹約（frugality）は伝記文学において非常に賞賛される性格特性であり、しばしば長期的な成功と結びついています。この美徳を理解しておくことは、読解の解釈において大いに役立ちます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_gainsay_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Although some politicians tried to minimize the impact of the recession, there was no _______ the stark reality of rising unemployment.",
    "options": ["gainsay", "adumbrate", "burnish", "foment"],
    "correct": "gainsay",
    "meaning": "否定する、反論する",
    "sentences": [
      {
        "en": "Although some politicians tried to minimize the impact of the recession, there was no gainsay the stark reality of rising unemployment.",
        "ja": "一部の政治家は不況の影響を最小限に見せようとしたが、失業率の上昇という冷酷な現実を否定することはできなかった（異議を唱える余地はなかった）。"
      }
    ],
    "hint": {
      "en": "The phrase 'there was no _______ the stark reality' means it is impossible to deny or contradict the reality.",
      "ja": "「冷酷な現実を〜することはできなかった」というフレーズは、その現実を否定したり反論したりすることは不可能であることを意味します。"
    },
    "explanation": "【正解】gainsay\n\n【日本語解説】\n「失業率の上昇（rising unemployment）という冷酷な現実」を「否定する（gainsay）ことは絶対にできなかった」という、客観的で厳然たる事実を述べる文脈です。\n\n【英語解説】\n'Gainsay' means to deny or contradict a fact or statement.",
    "advice": {
      "mika": {
        "en": "Hi! 'There was no gainsaying/gainsay...' is a beautiful formal pattern. It means that the reality of unemployment is so clear and absolute that nobody can deny it.",
        "ja": "こんにちは！「...を否定することはできなかった（There was no gainsay...）」は美しいフォーマルなパターンです。失業の現実が非常に明白で絶対的であるため、誰もそれを否定できないことを意味します。"
      },
      "haruka": {
        "en": "Hello. In economic and social analysis passages, this structure is a highly sophisticated rhetorical device used to state undeniable truths. Mastering 'gainsay' within this context will elevate your comprehensive ability.",
        "ja": "皆さんこんにちは。経済や社会分析の文章において、この構造は否定できない真実を述べるために使われる、極めて洗練された修辞的技法です。この文脈の中で 'gainsay' をマスターすることは、読解の総合力を引き上げます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_goad_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The continuous insults from his rival eventually managed to _______ him into a physical confrontation that ruined his reputation.",
    "options": ["goad", "abscond", "attenuate", "elicit"],
    "correct": "goad",
    "meaning": "駆り立てる、煽る、刺激する",
    "sentences": [
      {
        "en": "The continuous insults from his rival eventually managed to goad him into a physical confrontation that ruined his reputation.",
        "ja": "ライバルからの絶え間ない侮辱は、最終的に彼を肉体的な衝突（喧嘩）へと駆り立てることに成功し、その結果彼の評判は台無しになった。"
      }
    ],
    "hint": {
      "en": "The continuous insults provoked or pushed him to react and get into a physical fight.",
      "ja": "絶え間ない侮辱が彼を挑発し、肉体的な争いに突入するよう彼を追い詰めた（駆り立てた）ことを意味します。"
    },
    "explanation": "【正解】goad\n\n【日本語解説】\n「ライバルからの絶え間ない侮辱が、彼を身体的な衝突（physical confrontation）へと『駆り立てた（goad）』」という因果関係です。構文 'goad [人] into [名詞]' は頻出です。\n\n【英語解説】\n'Goad' means to provoke or annoy someone so as to stimulate a reaction or action.",
    "advice": {
      "mika": {
        "en": "Hi! The key here is 'goad him into a physical confrontation'. The construction 'goad someone into [action]' is the most common and powerful way to use this verb!",
        "ja": "こんにちは！ここでの鍵は「彼を肉体的な衝突へと駆り立てる（goad him into a physical confrontation）」です。「[人]を[行動]へと駆り立てる（goad someone into ...）」という構造は、この動詞の最も一般的で強力な使い方です！"
      },
      "haruka": {
        "en": "Hello everyone. In character conflicts within narrative and historical texts, 'goad' highlights the psychological triggers that lead to tragic downfalls. Recognizing the syntax 'goad into' will immediately give you the correct answer.",
        "ja": "皆さんこんにちは。物語や歴史のテキストにおける人物の対立において、'goad' は悲劇的な転落につながる心理的トリガーを浮き彫りにします。「goad into」の構文を認識することで、ただちに正解を導き出すことができます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_idolatry_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The philosopher warned that the modern society's absolute _______ of science could lead to a severe neglect of ethical and moral values.",
    "options": ["idolatry", "apotheosis", "derision", "dirge"],
    "correct": "idolatry",
    "meaning": "偶像崇拝、盲信",
    "sentences": [
      {
        "en": "The philosopher warned that the modern society's absolute idolatry of science could lead to a severe neglect of ethical and moral values.",
        "ja": "その哲学者、現代社会の科学に対する絶対的な盲信（偶像崇拝）は、倫理的および道徳的価値観の深刻な軽視につながる可能性があると警告した。"
      }
    ],
    "hint": {
      "en": "The philosopher is criticizing an extreme, blind, and god-like worship of science that neglects morality.",
      "ja": "哲学者は、道徳を軽視するような、科学に対する極端で盲目的かつ神格化された崇拝（盲信）を批判しています。"
    },
    "explanation": "【正解】idolatry\n\n【日本語解説】\n「倫理的価値観の軽視（neglect of moral values）」を招く「現代社会の科学への絶対的な盲信・偶像崇拝（absolute idolatry of science）」について哲学者が警告したという知的文脈です。\n\n【英語解説】\n'Idolatry' means extreme admiration, love, or reverence for something.",
    "advice": {
      "mika": {
        "en": "Hi! 'Idolatry of science' is a very deep metaphorical usage. It means treating science like an unquestionable god. This fits the critical philosophical tone of the sentence perfectly.",
        "ja": "こんにちは！「科学への盲信（idolatry of science）」は非常に深い比喩的用法です。科学を疑う余地のない神のように扱うことを意味します。これは文の批判的・哲学的なトーンと完璧に一致します。"
      },
      "haruka": {
        "en": "Hello. In sociological and ethical treatises, 'idolatry' describes the absolute, uncritical worship of abstract concepts or material things. It is a powerful term to criticize dogmatic social beliefs.",
        "ja": "皆さんこんにちは。社会学や倫理学の論文において、'idolatry' は抽象的な概念や物質的なものに対する絶対的で無批判な崇拝を表現します。独断的な社会的信念を批判するための強力な用語です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_impermeable_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The heavy clay soil created an _______ barrier, preventing rainwater from draining properly and causing localized flooding.",
    "options": ["impermeable", "bombastic", "incongruous", "indeterminate"],
    "correct": "impermeable",
    "meaning": "水を通さない、不浸透性の",
    "sentences": [
      {
        "en": "The heavy clay soil created an impermeable barrier, preventing rainwater from draining properly and causing localized flooding.",
        "ja": "重い粘土質の土壌が水を通さない（不浸透性の）障壁を作り出し、雨水が適切に排水されるのを妨げ、局所的な洪水を発生させた。"
      }
    ],
    "hint": {
      "en": "The clay barrier completely stops 'rainwater from draining properly', indicating it blocks fluids from passing.",
      "ja": "粘土の障壁が「雨水が適切に排水されるのを防ぐ」ことから、流体が通過するのを完全に遮断していることを示しています。"
    },
    "explanation": "【正解】impermeable\n\n【日本語解説】\n「雨水の適切な排水を妨げる（preventing rainwater from draining）」粘土質の「不浸透性の、水を通さない障壁（impermeable barrier）」を表します。\n\n【英語解説】\n'Impermeable' means not allowing fluid or water to pass through.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'preventing rainwater from draining'. If soil or rock blocks water, it is called 'impermeable'. It is the ultimate term for this natural geological process!",
        "ja": "こんにちは！手がかりは「雨水の排水を防ぐ（preventing rainwater from draining）」です。土壌や岩石が水を遮断する場合、それは 'impermeable' と呼ばれます。この自然な地質学的プロセスに対する至高の用語です！"
      },
      "haruka": {
        "en": "Hello everyone. In geography and environmental science texts, 'impermeable surfaces' (like concrete) are heavily analyzed in urban flood management studies. Remembering this context will immediately guide you to the right choice.",
        "ja": "皆さんこんにちは。地理学や環境科学のテキストでは、都市の洪水管理研究において「不浸透性の表面（impermeable surfaces）」（アスファルトやコンクリートなど）が深く分析されます。この文脈を覚えておくことで、ただちに正しい選択肢へ導かれます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_impervious_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "A truly strong-willed leader must remain _______ to the daily chatter of media gossip and keep focus on the long-term strategic goals.",
    "options": ["impervious", "anodyne", "artless", "axiomatic"],
    "correct": "impervious",
    "meaning": "影響されない、動じない",
    "sentences": [
      {
        "en": "A truly strong-willed leader must remain impervious to the daily chatter of media gossip and keep focus on the long-term strategic goals.",
        "ja": "真に意志の強いリーダーは、メディアのごシップという日々の雑音に影響される（動じる）ことなく、長期的な戦略目標に集中し続けなければならない。"
      }
    ],
    "hint": {
      "en": "The leader must block out or remain unaffected by 'media gossip' to keep focus on strategic goals.",
      "ja": "戦略的目標に集中し続けるために、リーダーが「メディアのゴシップ」を遮断する、あるいはそれに影響されない状態のままでいる必要があることを意味します。"
    },
    "explanation": "【正解】impervious\n\n【日本語解説】\n「メディアの雑音（daily chatter）に左右されず、長期の戦略目標に集中する」という強いリーダーの性質として「影響されない、動じない（impervious）」が完璧に適合します。前置詞 'to' との組み合わせも重要です。\n\n【英語解説】\n'Impervious' means unable to be affected, influenced, or penetrated by external forces.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'remain _______ to the daily chatter'. To block out gossip or criticism and not care about it at all is to be 'impervious to' it. Notice the preposition 'to' right after the blank!",
        "ja": "こんにちは！手がかりは「日々の雑音に対して〜のままでいる（remain _______ to the daily chatter）」です。ゴシップや批判を遮断し、まったく気にかけないことは、それに対して「影響されない（impervious to）」ということです。空所の直後にある前置詞 'to' に注目してください！"
      },
      "haruka": {
        "en": "Hello. 'Impervious to gossip' or 'impervious to criticism' is a highly sophisticated, high-frequency academic formulation. It highlights the emotional resilience and focus required in executive leadership.",
        "ja": "皆さんこんにちは。「ゴシップに動じない（impervious to gossip）」や「批判に影響されない（impervious to criticism）」は、極めて洗練された、頻出の学術的表現です。エグゼクティブ・リーダーシップに求められる精神的な回復力（レジリエンス）と集中力を浮き彫りにします。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_implode_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The political party, torn apart by deep internal rivalries, began to _______ and lost its majority in the parliament.",
    "options": ["implode", "abscond", "attenuate", "elicit"],
    "correct": "implode",
    "meaning": "自壊する、内部崩壊する",
    "sentences": [
      {
        "en": "The political party, torn apart by deep internal rivalries, began to implode and lost its majority in the parliament.",
        "ja": "深刻な内部対立によって引き裂かれたその政党は、自壊（内部崩壊）し始め、議会での過半数を失った。"
      }
    ],
    "hint": {
      "en": "The party is 'torn apart by deep internal rivalries', indicating it is collapsing or breaking down completely from the inside.",
      "ja": "政党が「深刻な内部対立によって引き裂かれている」ことから、内側から完全に崩壊、または自壊していることを示しています。"
    },
    "explanation": "【正解】implode\n\n【日本語解説】\n「深刻な内部対立（deep internal rivalries）によって引き裂かれた政党が『内部崩壊・自壊（implode）』し、議会過半数を失った」という完璧な文脈です。\n\n【英語解説】\n'Implode' means to suffer a sudden and complete internal breakdown or collapse.",
    "advice": {
      "mika": {
        "en": "Hi! The trigger here is 'internal rivalries'. When an organization is destroyed by its own internal conflicts (not outside attacks), it 'implodes'. It's the perfect metaphorical usage!",
        "ja": "こんにちは！ここでのトリガーは「内部対立（internal rivalries）」です。組織が外部からの攻撃ではなく、自らの内部紛争によって破滅する場合、それは「自壊（implode）」します。完璧な比喩的用法です！"
      },
      "haruka": {
        "en": "Hello everyone. The verb 'implode' signifies a dramatic, sudden collapse from within. In political narrative contexts, it perfectly captures the tragic self-destruction of previously powerful coalitions.",
        "ja": "皆さんこんにちは。動詞 'implode' は、内部からの劇的で突然の崩壊を意味します。政治的ナラティブの文脈において、かつて強力だった連合体の悲劇的な自己破壊を完璧に捉えています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_incongruous_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Such a flashy sports car looked completely _______ in the quiet, conservative rural village.",
    "options": ["incongruous", "artless", "axiomatic", "impermeable"],
    "correct": "incongruous",
    "meaning": "不調和な",
    "sentences": [
      {
        "en": "Such a flashy sports car looked completely incongruous in the quiet, conservative rural village.",
        "ja": "そのような派手なスポーツカーは、静かで保守的な田舎の村の中にあって、完全に不調和（場違い）に見えた。"
      }
    ],
    "hint": {
      "en": "A 'flashy sports car' is out of place and does not match the 'quiet, conservative rural village'.",
      "ja": "「派手なスポーツカー」が場違いであり、「静かで保守的な田舎の村」と調和していないことを意味します。"
    },
    "explanation": "【正解】incongruous\n\n【日本語解説】\n「静かで保守的な田舎の村（quiet, conservative village）」と「ド派手なスポーツカー（flashy sports car）」という極端なミスマッチを「完全に不調和、場違い（completely incongruous）」と形容するのが完璧です。\n\n【英語解説】\n'Incongruous' means out of place, not in harmony with the surroundings.",
    "advice": {
      "mika": {
        "en": "Hi! 'Flashy sports car' versus 'quiet, conservative village' is a direct clash. This lack of harmony and obvious out-of-place look is the definition of 'incongruous'!",
        "ja": "こんにちは！「派手なスポーツカー」対「静かで保守的な村」は直接的な衝突（ミスマッチ）です。この調和の欠如と明白な場違いな外観こそが、まさに 'incongruous' の定義です！"
      },
      "haruka": {
        "en": "Hello. 'Incongruous' refers to anything that is out of keeping or inappropriate to the context. It is a highly analytical adjective used in social observation and literary criticism. Keep it in your mind.",
        "ja": "皆さんこんにちは。'incongruous' は、文脈に対して調和していないもの、あるいは不適切なものを指します。社会観察や文学批評において多用される、極めて分析的な形容詞です。心に留めておきましょう。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_indeterminate_16",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The trial was postponed for an _______ period as the prosecution searched for more decisive evidence.",
    "options": ["indeterminate", "anodyne", "equanimity", "irresolute"],
    "correct": "indeterminate",
    "meaning": "不確定な、あいまいな",
    "sentences": [
      {
        "en": "The trial was postponed for an indeterminate period as the prosecution searched for more decisive evidence.",
        "ja": "検察側がより決定的な証拠を探す間、裁判は不確定な（無期限の）期間、延期された。"
      }
    ],
    "hint": {
      "en": "The trial is postponed, but nobody knows exactly 'how long' it will be delayed because they are still searching for evidence.",
      "ja": "裁判は延期されましたが、証拠をまだ探しているため、具体的に「どのくらいの期間」遅れるのかが正確には分からない状態を意味します。"
    },
    "explanation": "【正解】indeterminate\n\n【日本語解説】\n「さらなる決定的な証拠を探す間、裁判が『不確定な期間（indeterminate period）』延期された」という文脈です。いつまで延期されるか決まっていない状態を表します。\n\n【英語解説】\n'Indeterminate' means not exactly known, established, or defined; vague or uncertain.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'as the prosecution searched for more evidence'. Since they don't know when they will find it, the delay period is 'indeterminate' (not fixed or uncertain). It is a very natural combination!",
        "ja": "こんにちは！手がかりは「検察がさらに証拠を探す間（as the prosecution searched for more evidence）」です。いつ見つかるか分からないため、延期される期間は「不確定（indeterminate）」（固定されていない、不確実な）となります。非常に自然な組み合わせです！"
      },
      "haruka": {
        "en": "Hello everyone. Postponing something for an 'indeterminate period' or 'indeterminate duration' is a highly formal, legalistic formulation. It perfectly emphasizes the lack of a defined timeline.",
        "ja": "皆さんこんにちは。何かを「不確定な期間（indeterminate period）」や「不確定な持続時間（indeterminate duration）」にわたって延期することは、極めてフォーマルで法的な表現です。定義されたタイムラインの欠如を完璧に強調します。"
      }
    }
  }
];

console.log("=== Injecting Vocab (Part 1) into vocab_units.js ===");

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
console.log("✅ Successfully injected Part 1 (50 questions with explanations) into vocab_units.js!");
