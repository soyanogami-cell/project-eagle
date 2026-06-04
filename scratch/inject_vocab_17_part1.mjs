import fs from 'fs';

const filePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_1/vocab_units.js';

console.log("=== Loading vocab_units.js ===");
let content = fs.readFileSync(filePath, 'utf8');

// 25の超高難度GRE単語に基づく50問（語彙25問、空所補充25問）
const newVocabQuestions = [
  {
    "id": "eiken_1_vocab_abscission_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "abscission",
    "options": ["abscission", "anodize", "demurrage", "zeitgeist"],
    "correct": "abscission",
    "meaning": "切断、脱落、切除",
    "sentences": [
      {
        "en": "In botany, the abscission of leaves in autumn is a regulated process that protects the tree from freezing temperatures.",
        "ja": "植物学において、秋の葉の脱落（落葉）は、凍結する温度から樹木を守るために制御されたプロセスである。"
      }
    ],
    "hint": {
      "en": "The act of cutting off, or the natural shedding of parts of a plant, like leaves or ripe fruit.",
      "ja": "切り取ること、あるいは葉や熟した果実など、植物の一部が自然に脱落（切断）すること。"
    },
    "explanation": "【正解】abscission\n\n【日本語解説】\n「abscission」は「切断、脱落、切除」を意味する名詞です。植物学における落葉や落果、あるいは医学における切除などの文脈で使われる極めて専門的な語彙です。\n\n【英語解説】\n'Abscission' refers to the natural detachment of parts of a plant, typically dead leaves and ripe fruit, or the act of cutting off.",
    "advice": {
      "mika": {
        "en": "Hi! 'Abscission' comes from Latin roots meaning 'to cut off'. You'll mostly see this in scientific or botanical passages describing trees dropping their leaves in autumn.",
        "ja": "こんにちは！'abscission' は「切り離す」という意味のラテン語に由来しています。主に科学や植物学の文章で、秋に木々が葉を落とす（脱落する）現象を説明するのに使われます。"
      },
      "haruka": {
        "en": "Hello. While highly technical, 'abscission' is a signature GRE-level word. Memorizing its suffix and botanical context helps you confidently tackle complex scientific readings.",
        "ja": "皆さんこんにちは。非常に専門的ですが、'abscission' は代表的なGREレベルの単語です。その接尾辞や植物学的な文脈を覚えておくことで、複雑な科学系の文章を自信を持って読み解くことができます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_anodize_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "anodize",
    "options": ["anodize", "bilious", "distend", "vitiate"],
    "correct": "anodize",
    "meaning": "陽極酸化処理する、アルマイト加工する",
    "sentences": [
      {
        "en": "The aerospace company plans to anodize the aluminum parts to increase their resistance to corrosion and wear.",
        "ja": "その航空宇宙企業は、アルミニウム部品の耐食性と耐摩耗性を高めるために、陽極酸化処理（アルマイト加工）を施す計画である。"
      }
    ],
    "hint": {
      "en": "To coat a metal, especially aluminum, with a protective oxide layer electrolytically.",
      "ja": "金属、特にアルミニウムの表面に、電気分解によって保護酸化被膜を施すこと。"
    },
    "explanation": "【正解】anodize\n\n【日本語解説】\n「anodize」は「（金属を）陽極酸化処理する」という意味の動詞です。工業用アルミニウム製品などの表面を電気分解して酸化被膜を形成し、耐久性を高める処理を指します。\n\n【英語解説】\n'Anodize' means to coat a metal (especially aluminum) with a protective oxide layer by an electrolytic process.",
    "advice": {
      "mika": {
        "en": "Hi! 'Anodize' contains 'anode' (陽極). So it literally means to subject to anode electrolysis to protect the metal's surface. Think of it as specialized industrial engineering language!",
        "ja": "こんにちは！'anodize' は「anode（陽極）」という言葉を含んでいます。ですから、文字通り金属の表面を保護するために陽極電気分解を施すことを意味します。専門的な工業技術用語と考えてください！"
      },
      "haruka": {
        "en": "Hello everyone. In passages regarding manufacturing, material science, or high-tech engineering, 'anodize' is used to explain chemical processes. Understanding this term enhances your comprehension of technical passages.",
        "ja": "皆さんこんにちは。製造業、材料科学、あるいはハイテク工学に関する論文において、'anodize' は化学的プロセスを説明する際に使用されます。この用語を理解することで、技術的な文章の理解力が高まります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_bilious_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "bilious",
    "options": ["bilious", "casuistry", "nonpareil", "soporific"],
    "correct": "bilious",
    "meaning": "怒りっぽい、不機嫌な、胆汁質の",
    "sentences": [
      {
        "en": "The manager's bilious temperament made his subordinates extremely nervous about presenting any bad news to him.",
        "ja": "マネージャーの怒りっぽい（不機嫌な）気質のせいで、部下たちは彼に悪いニュースを報告することを極度に恐れていた。"
      }
    ],
    "hint": {
      "en": "Spiteful, bad-tempered, or associated with nausea and bile.",
      "ja": "意地が悪い、怒りっぽい、または吐き気や胆汁に関連していること。"
    },
    "explanation": "【正解】bilious\n\n【日本語解説】\n「bilious」は「怒りっぽい、不機嫌な、極めて不快な」という意味の形容詞です。元々は医学で「胆汁（bile）の異常による気分の悪さ」を指していましたが、現代英語では比喩的に「かんしゃく持ちの、不機嫌な」という意味で頻出します。\n\n【英語解説】\n'Bilious' means affected by or associated with nausea or bile, or metaphorically, spiteful and bad-tempered.",
    "advice": {
      "mika": {
        "en": "Hi! 'Bilious' is a very vivid word. Think of someone who looks green or sick because of bile, and therefore is in a terrible, angry mood!",
        "ja": "こんにちは！'bilious' はとても生き生きとした単語です。胆汁のせいで顔が青ざめて気分が悪く、その結果、ひどく怒りっぽくて不機嫌な状態の人を思い浮かべてください！"
      },
      "haruka": {
        "en": "Hello. 'Bilious' can describe not only a person's temperament but also sickly colors (e.g., 'bilious green'). It is widely tested in GRE and advanced reading passages to denote irritable character traits.",
        "ja": "皆さんこんにちは。'bilious' は人の気質だけでなく、不快で病的な色（例：'bilious green'）を表現するのにも使われます。GREや上級の読解文において、怒りっぽい性格特性を示すために広く出題されます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_casuistry_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "casuistry",
    "options": ["casuistry", "effluvium", "harbinger", "perfidy"],
    "correct": "casuistry",
    "meaning": "詭弁、へ理屈、決疑論",
    "sentences": [
      {
        "en": "The politician's defense of his corrupt behavior relied on clever casuistry rather than sound ethical principles.",
        "ja": "その政治家の自身の汚職行為に対する弁明は、健全な倫理的原則ではなく、巧妙な詭弁（へ理屈）に依存していた。"
      }
    ],
    "hint": {
      "en": "The use of clever but unsound reasoning, especially in relation to moral questions; sophistry.",
      "ja": "巧妙ではあるが不健全な推論を、特に道徳的な問題に関連して使用すること。詭弁。"
    },
    "explanation": "【正解】casuistry\n\n【日本語解説】\n「casuistry」は「詭弁、へ理屈、決疑論」を意味する名詞です。個別の事例（case）を都合よく解釈して、倫理的または法的な違反を正当化するための言い逃れや理屈を批判する際に使われます。\n\n【英語解説】\n'Casuistry' refers to the resolving of moral problems by application of theoretical rules, often in a clever but misleading or insincere way; sophistry.",
    "advice": {
      "mika": {
        "en": "Hi! 'Casuistry' originally meant studying ethical cases, but today it is almost always negative. It describes using extremely clever but deceptive loop-hole arguments to justify bad behavior.",
        "ja": "こんにちは！'casuistry' は元々倫理的な事例を研究することを意味していましたが、今日ではほぼ常に否定的な意味で使われます。悪い行為を正当化するために、極めて巧妙でありながら欺瞞的な抜け穴的議論（へ理屈）を用いることを表現します。"
      },
      "haruka": {
        "en": "Hello everyone. In discourse analyzing political rhetoric or corporate legal defenses, 'casuistry' highlights a lack of sincerity. It is a highly analytical noun that indicates intellectual deception.",
        "ja": "皆さんこんにちは。政治的レトリックや企業の法的自己防衛を分析する論説において、'casuistry' は誠実さの欠如を浮き彫りにします。知的な欺瞞を意味する、極めて分析的な名詞です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_demurrage_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "demurrage",
    "options": ["demurrage", "abscission", "imbroglio", "uxorious"],
    "correct": "demurrage",
    "meaning": "滞船料、滞留料、貨物延滞金",
    "sentences": [
      {
        "en": "The importer was forced to pay heavy demurrage fees because the cargo ships were delayed at the congested harbor.",
        "ja": "混雑する港で貨物船が遅延したため、輸入業者は高額な滞船料（滞留料）の支払いを余儀なくされた。"
      }
    ],
    "hint": {
      "en": "A charge payable to the owner of a chartered ship on failure to load or discharge the ship within the time agreed.",
      "ja": "合意された時間内に船積みまたは荷揚げを行わなかった場合に、傭船者に支払われる料金。"
    },
    "explanation": "【正解】demurrage\n\n【日本語解説】\n「demurrage」は「滞船料、滞留料、コンテナ延滞金」を意味する商業名詞です。約束の期間内に船やコンテナから荷卸しが完了しなかった場合に発生するペナルティ料金を指し、貿易・流通の文章で非常によく使われます。\n\n【英語解説】\n'Demurrage' is a fee charged by shipping lines for containers that are left in a port or terminal beyond the allowed free days.",
    "advice": {
      "mika": {
        "en": "Hi! 'Demurrage' comes from 'demur' (meaning to delay or object). In international business and maritime logistics, it refers to the daily fee you pay when you occupy space for too long!",
        "ja": "こんにちは！'demurrage' は「demur（遅延させる、または反対する）」という言葉に由来します。国際ビジネスや海上物流において、コンテナや船のスペースを長く占有しすぎた場合に支払う日々の延滞料を指します！"
      },
      "haruka": {
        "en": "Hello. 'Demurrage' is a critical term for students preparing for business English, logistics topics, or international trade law. It represents the financial consequences of supply chain inefficiency.",
        "ja": "皆さんこんにちは。'demurrage' は、ビジネス英語、物流トピック、あるいは国際貿易法を準備する学生にとって極めて重要な専門用語です。サプライチェーンの非効率性によって生じる金銭的な結果を意味します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_distend_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "distend",
    "options": ["distend", "excoriate", "vitiate", "vituperate"],
    "correct": "distend",
    "meaning": "膨張させる、膨らむ、うっ血する",
    "sentences": [
      {
        "en": "A buildup of gas in the patient's digestive system caused his abdomen to painfully distend.",
        "ja": "患者の消化器系にガスが蓄積したため、彼の腹部は苦痛を伴って膨張した。"
      }
    ],
    "hint": {
      "en": "To swell or cause to swell by pressure from inside.",
      "ja": "内側からの圧力によって膨らむ、または膨らませること。"
    },
    "explanation": "【正解】distend\n\n【日本語解説】\n「distend」は「内側からの圧力で膨張させる、膨らむ」という意味の動詞です。主に医学的文脈（胃や血管の膨張）や、物理的な圧迫によって物体がパンパンに膨れ上がる状態を表します。\n\n【英語解説】\n'Distend' means to swell or expand, or cause to swell or expand, due to pressure from inside.",
    "advice": {
      "mika": {
        "en": "Hi! Think of 'distend' as a medical or formal equivalent of 'swell' or 'inflate'. It describes an abnormal, stretched expansion, like a balloon under high pressure.",
        "ja": "こんにちは！'distend' は、「swell（腫れる）」や「inflate（膨らむ）」の医学的またはフォーマルな表現だと考えてください。高圧下の風船のような、異常で引き伸ばされた膨張を表します。"
      },
      "haruka": {
        "en": "Hello. In medical comprehension tests or biology-related articles, 'distended stomach' or 'distended blood vessels' are classic academic collocations. Knowing its scientific nuance will enhance your analytical reading skills.",
        "ja": "皆さんこんにちは。医学系の読解試験や生物学関連の論文では、「膨張した胃（distended stomach）」や「拡張した血管（distended blood vessels）」は定番の学術的表現です。その科学的なニュアンスを知ることで、分析的な読解力が高まります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_effluvium_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "effluvium",
    "options": ["effluvium", "lachrymose", "paroxysm", "tergiversate"],
    "correct": "effluvium",
    "meaning": "悪臭、目に見えない排気、毒気",
    "sentences": [
      {
        "en": "The noxious effluvium rising from the chemical waste dump forced local residents to close their windows.",
        "ja": "化学廃棄物処分場から立ち上る有害な悪臭（目に見えないガス）のせいで、近隣の住民は窓を閉め切ることを余儀なくされた。"
      }
    ],
    "hint": {
      "en": "An unpleasant or harmful odor, secretion, or discharge.",
      "ja": "不快または有害なにおい、分泌物、あるいは排出物。"
    },
    "explanation": "【正解】effluvium\n\n【日本語解説】\n「effluvium」は「悪臭、有害な排気、発散物」を意味する名詞です。化学工場や下水、廃棄物などから立ち上る、目に見えないが極めて有害で不快なガスや蒸気を指します。複数形は `effluvia` となります。\n\n【英語解説】\n'Effluvium' is an invisible emanation or exhalation, especially an offensive or noxious odor or vapor.",
    "advice": {
      "mika": {
        "en": "Hi! 'Effluvium' is a very formal scientific noun. Think of it as a fancy, literary word for a toxic, smelly gas or invisible smoke that rises from waste or chemicals.",
        "ja": "こんにちは！'effluvium' はとてもフォーマルな科学用語の名詞です。廃棄物や化学物質から立ち上る、毒性があって臭いガスや目に見えない煙を意味する、洗練された文学的な単語と考えてください。"
      },
      "haruka": {
        "en": "Hello everyone. Historically, in 19th-century sanitary reports or modern environmental essays, 'effluvium' is used to describe public health hazards caused by industrial emissions. It is highly valued in high-level academic vocabulary.",
        "ja": "皆さんこんにちは。歴史的には19世紀の衛生報告書や、現代の環境エッセイにおいて、'effluvium' は工業排気による公衆衛生上の危険を説明するのに使われます。高度な学術語彙として非常に価値の高い単語です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_excoriate_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "excoriate",
    "options": ["excoriate", "supercilious", "uxorious", "vitiate"],
    "correct": "excoriate",
    "meaning": "酷評する、猛烈に非難する、皮をむく",
    "sentences": [
      {
        "en": "The editorial column proceeded to excoriate the mayor for his utter failure to manage the city's budget crisis.",
        "ja": "その社説コラムは、市の予算危機を管理することに完全に失敗した市長を猛烈に非難（酷評）した。"
      }
    ],
    "hint": {
      "en": "To censure or criticize severely, or in medicine, to damage or remove part of the skin.",
      "ja": "厳しく非難・批判すること、または医学において皮膚の一部を損傷または除去すること。"
    },
    "explanation": "【正解】excoriate\n\n【日本語解説】\n「excoriate」は「酷評する、猛烈に非難する」という意味の動詞です。元々は「皮膚の表皮をはぎ取る」という意味ですが、現代英語ではメディアや書評、政治的批判において「相手の面皮をはぐほど厳しくこき下ろす」という意味で頻出します。\n\n【英語解説】\n'Excoriate' means to express strong disapproval of, to censure severely, or literally to strip off the skin.",
    "advice": {
      "mika": {
        "en": "Hi! Metaphorically, to 'excoriate' someone is to verbally 'flay' or skin them alive! It is much stronger than just 'criticize'—it means to give a brutal, scathing review.",
        "ja": "こんにちは！比喩的に誰かを 'excoriate' するとは、言葉で「皮膚をはぎ取る（生皮を剥ぐ）」ようなものです！単に「批判する（criticize）」よりも遥かに強力で、容赦のない痛烈な酷評を与えることを意味します。"
      },
      "haruka": {
        "en": "Hello. 'Excoriate' is a key term in journalism and political science. It is used when an authority or editorial board launches a blistering attack against a policy decision. It shows outstanding vocabulary command.",
        "ja": "皆さんこんにちは。'excoriate' はジャーナリズムや政治学において極めて重要な単語です。権威や社説委員会が、政策決定に対して猛烈な批判を行う場合に使用されます。これを使うことで抜群の語彙力をアピールできます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_fulminate_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "fulminate",
    "options": ["fulminate", "perfidy", "recreant", "stolid"],
    "correct": "fulminate",
    "meaning": "猛烈に抗議する、怒鳴り散らす、爆発する",
    "sentences": [
      {
        "en": "The activist stood before the crowd to fulminate against the corporate greed that was destroying local ecosystems.",
        "ja": "その活動家は群衆の前に立ち、地元の生態系を破壊している企業の強欲に対して猛烈に抗議（非難）した。"
      }
    ],
    "hint": {
      "en": "To express vehement protest or to explode with a loud noise.",
      "ja": "激しい抗議を表明すること、または大きな音を立てて爆発すること。"
    },
    "explanation": "【正解】fulminate\n\n【日本語解説】\n「fulminate」は「猛烈に抗議する、糾弾する、爆竹のように吠える」という意味の動詞です。不満や怒りを持って何らかの対象を大声で、あるいは文章で激しく攻撃・非難する際に使われます。\n\n【英語解説】\n'Fulminate' means to express vehement protest, or to issue a severe denunciation against someone or something.",
    "advice": {
      "mika": {
        "en": "Hi! 'Fulminate' comes from Latin roots referring to thunderbolts! So when you fulminate against a policy, you are basically throwing verbal lightning bolts of anger and protest at it!",
        "ja": "こんにちは！'fulminate' は雷を意味するラテン語に由来しています！したがって、ある政策に対して fulminate する時、あなたは基本的に、怒りと抗議の言葉の稲妻を浴びせかけているのです！"
      },
      "haruka": {
        "en": "Hello everyone. In advanced writing, 'fulminate against' is a highly formal construction. It denotes an intense, thunderous public objection. Master the preposition 'against' that always follows it.",
        "ja": "皆さんこんにちは。高度なライティングにおいて、「〜に対して猛烈に抗議する（fulminate against）」は極めてフォーマルな構文です。激しくとどろくような公の反対を意味します。常に後ろに伴う前置詞 'against' もマスターしておきましょう。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_harbinger_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "harbinger",
    "options": ["harbinger", "abscission", "anodize", "demurrage"],
    "correct": "harbinger",
    "meaning": "前触れ、先駆者、予兆",
    "sentences": [
      {
        "en": "The sudden drop in housing starts was widely seen as a harbinger of a broader economic recession.",
        "ja": "新築住宅着工件数の突然の減少は、より広範な景気後退の前触れ（予兆）であると広く捉えられていた。"
      }
    ],
    "hint": {
      "en": "A person or thing that announces or signals the approach of another.",
      "ja": "別のものの接近を発表したり、シグナルを送ったりする人や物のこと。"
    },
    "explanation": "【正解】harbinger\n\n【日本語解説】\n「harbinger」は「前触れ、先兆、先駆者」を意味する名詞です。将来起こる重大な出来事（特に経済崩壊、嵐、冬の到来など）を事前に告げる兆候に対してよく使われます。\n\n【英語解説】\n'Harbinger' refers to a forerunner or an indicator that signals the approach of something, typically a future event.",
    "advice": {
      "mika": {
        "en": "Hi! Think of a 'harbinger' as a messenger of the future. A robin is a harbinger of spring, and a drop in stock prices can be a harbinger of financial trouble!",
        "ja": "こんにちは！'harbinger' を未来からのメッセンジャーだと考えてください。コマツグミは春の前触れであり、株価の急落は財務上のトラブルの前触れ（予兆）になり得ます！"
      },
      "haruka": {
        "en": "Hello. 'Harbinger' is a beautiful and sophisticated noun. It frequently appears in comprehensive reading passages across Eiken 1st Grade and GRE, describing indicators of historical changes or economic cycles.",
        "ja": "皆さんこんにちは。'harbinger' は美しく洗練された名詞です。英検1級やGREの長文読解において、歴史的変革や景気循環の指標を説明する際によく登場します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_imbroglio_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "imbroglio",
    "options": ["imbroglio", "bilious", "distend", "zeitgeist"],
    "correct": "imbroglio",
    "meaning": "複雑な状況、紛糾、厄介なもつれ",
    "sentences": [
      {
        "en": "The diplomat spent months trying to resolve the geopolitical imbroglio created by the sudden border dispute.",
        "ja": "外交官は、突然の国境紛争によって生じた地政学的な複雑なもつれ（紛糾）を解決するために数ヶ月を費やした。"
      }
    ],
    "hint": {
      "en": "An extremely confused, complicated, or embarrassing situation.",
      "ja": "極めて混乱し、複雑で、または当惑するような状況。"
    },
    "explanation": "【正解】imbroglio\n\n://【日本語解説】\n「imbroglio」は「複雑な状況、紛糾、厄介なもつれ」を意味する名詞です。複数の当事者の利害が複雑に絡み合い、解決が極めて困難で当惑するような政治的・外交的・社会的な混乱状態を指します。\n\n【英語解説】\n'Imbroglio' is an intricate and confusing interpersonal or political situation; a complicated misunderstanding.",
    "advice": {
      "mika": {
        "en": "Hi! 'Imbroglio' has an Italian origin. It sounds very elegant, but it actually describes a massive, messy, and super complicated situation that is incredibly hard to untangle!",
        "ja": "こんにちは！'imbroglio' はイタリア語に由来しています。響きはとてもエレガントですが、実際には、解きほぐすのが信じられないほど難しい、混乱した極めて複雑な状況（泥沼状態）を指します！"
      },
      "haruka": {
        "en": "Hello everyone. In international relations or high-level political reporting, a 'geopolitical imbroglio' is a standard term to describe complex multi-nation disputes. Recognizing this word elevates your semantic comprehension.",
        "ja": "皆さんこんにちは。国際関係や高度な政治報道において、「地政学的紛糾（geopolitical imbroglio）」は、複数国間の複雑な紛争を表す標準用語です。この単語を認識することで、より深い意味的理解が可能になります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_lachrymose_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "lachrymose",
    "options": ["lachrymose", "casuistry", "nonpareil", "soporific"],
    "correct": "lachrymose",
    "meaning": "涙ぐんだ、涙を誘う、哀れな",
    "sentences": [
      {
        "en": "The movie's lachrymose ending left almost the entire audience weeping in their seats as the lights came up.",
        "ja": "その映画の涙を誘う（悲劇的な）結末のせいで、照明がついたとき、観客のほぼ全員が席で涙を流していた。"
      }
    ],
    "hint": {
      "en": "Tearful, or given to weeping; causing tears; mournful.",
      "ja": "涙ぐんでいること、または涙を流しがちなこと。涙を誘うこと。悲しげな。"
    },
    "explanation": "【正解】lachrymose\n\n【日本語解説】\n「lachrymose」は「涙ぐんだ、涙を誘う、悲しげな」という意味の形容詞です。悲劇的な映画、小説のシーン、あるいは泣いてばかりいる人に対して使われる非常にフォーマルな言葉です。\n\n【英語解説】\n'Lachrymose' means tearful, mournful, or tending to cause tears.",
    "advice": {
      "mika": {
        "en": "Hi! 'Lachrymose' comes from the Latin word for 'tear'. Think of it as a fancy academic synonym for 'tear-jerking' or 'melancholy'. Anything that makes you cry can be lachrymose!",
        "ja": "こんにちは！'lachrymose' は「涙」を意味するラテン語に由来しています。「涙を誘う（tear-jerking）」や「憂鬱な（melancholy）」の洗練された学術的類義語だと考えてください。あなたを泣かせるものは何でも lachrymose になり得ます！"
      },
      "haruka": {
        "en": "Hello. In literary criticism or theatrical reviews, you will read about 'lachrymose dramas' or a 'lachrymose performance'. It denotes a deliberate attempt to evoke grief or sentimental tears.",
        "ja": "皆さんこんにちは。文学批評や演劇のレビューにおいて、「お涙頂戴のドラマ（lachrymose dramas）」や「哀愁を帯びた演技（lachrymose performance）」といった表現を目にすることがあります。意図的に悲しみや感傷的な涙を呼び起こそうとする試みを意味します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_nonpareil_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "nonpareil",
    "options": ["nonpareil", "effluvium", "perfidy", "vituperate"],
    "correct": "nonpareil",
    "meaning": "比類なき、無比の、唯一無二の",
    "sentences": [
      {
        "en": "As a violinist, her technical precision and emotional depth made her a nonpareil among her contemporaries.",
        "ja": "バイオリニストとして、彼女の技術的な正確さと感情の深さは、同世代の奏者の中で彼女を比類なき（唯一無二の）存在にしていた。"
      }
    ],
    "hint": {
      "en": "Having no match or equal; unrivaled.",
      "ja": "匹敵するものがなく、匹敵する相手がいないこと。無比の。"
    },
    "explanation": "【正解】nonpareil\n\n【日本語解説】\n「nonpareil」は「比類なき、無比の、唯一無二の」という意味の形容詞（名詞としても機能します）です。フランス語の「並ぶものがない（non-equal）」に由来し、その分野で絶対的な頂点に位置する人物や傑作に対して用いられます。\n\n【英語解説】\n'Nonpareil' means having no equal; peerless, exquisite, or unrivaled in excellence.",
    "advice": {
      "mika": {
        "en": "Hi! 'Nonpareil' literally means 'no equal' in French. So if you describe a scientist or artist as nonpareil, you mean they are so incredibly good that no one else can even compare to them!",
        "ja": "こんにちは！'nonpareil' はフランス語で文字通り「匹敵するものがない」という意味です。科学者や芸術家を nonpareil と表現する場合、彼らがあまりにも素晴らしいため、他の誰も比較にすらならないことを意味します！"
      },
      "haruka": {
        "en": "Hello. 'Nonpareil' contrasts with words like 'mediocre' or 'ordinary'. It represents the absolute pinnacle of talent or quality. Utilizing this elegant word in writing will instantly elevate your essay score.",
        "ja": "皆さんこんにちは。'nonpareil' は 'mediocre'（凡庸な）や 'ordinary'（ありふれた）といった単語と直接対比されます。才能や品質の絶対的な頂点を象徴する言葉です。この洗練された単語をライティングで活用することで、エッセイのスコアを即座に引き上げることができます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_obloquy_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "obloquy",
    "options": ["obloquy", "abscission", "imbroglio", "uxorious"],
    "correct": "obloquy",
    "meaning": "悪評、非難、不名誉",
    "sentences": [
      {
        "en": "The disgraced politician faced severe public obloquy after the details of his financial scandal were leaked to the media.",
        "ja": "その失脚した政治家は、金銭スキャンダルの詳細がメディアにリークされた後、深刻な世間の悪評（激しい非難）に直面した。"
      }
    ],
    "hint": {
      "en": "Strong public criticism or verbal abuse; disgrace, discredit, or bad repute.",
      "ja": "世間からの強い批判や言葉の暴力。不名誉、信用失墜、または悪評。"
    },
    "explanation": "【正解】obloquy\n\n【日本語解説】\n「obloquy」は「悪評、不名誉、世間からの激しい非難」を意味する名詞です。単なる個人的な非難ではなく、スキャンダルなどによって社会全体から浴びせられる激しい非難や、それによって生じる名誉毀損の状態を指します。\n\n【英語解説】\n'Obloquy' means strong public condemnation or abuse, or the disgrace resulting from this.",
    "advice": {
      "mika": {
        "en": "Hi! 'Obloquy' is a strong noun. It combines 'ob-' (against) and '-loquy' (speaking). So it literally means 'speaking against' someone publicly. It's the ultimate state of public shame!",
        "ja": "こんにちは！'obloquy' は強い意味を持つ名詞です。「ob-（〜に対して）」と「-loquy（話すこと）」が組み合わさっています。したがって、文字通り「公に誰かを非難して話すこと」を意味します。世間的な不名誉の極みです！"
      },
      "haruka": {
        "en": "Hello everyone. Collocations like 'face public obloquy' or 'suffer under obloquy' are highly sophisticated academic formulations in history and political commentary. It highlights the heavy weight of social disapproval.",
        "ja": "皆さんこんにちは。「世間の悪評に直面する（face public obloquy）」や「悪評に苦しむ（suffer under obloquy）」といったコロケーションは、歴史や政治論評における極めて高度な学術的表現です。社会的な不承認の重い代償を浮き彫りにします。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_paroxysm_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "paroxysm",
    "options": ["paroxysm", "bilious", "distend", "vitiate"],
    "correct": "paroxysm",
    "meaning": "発作、感情の激発、突発的活動",
    "sentences": [
      {
        "en": "Hearing the absurd excuse, she could not contain a sudden paroxysm of laughter that echoed through the boardroom.",
        "ja": "そのばかげた言い訳を聞いて、彼女は突如わき起こった（発作的な）爆笑を抑えることができず、それは役員室に響き渡った。"
      }
    ],
    "hint": {
      "en": "A sudden attack or violent expression of a particular emotion or activity.",
      "ja": "特定の感情や活動の、突然の激発または激しい表現（発作）。"
    },
    "explanation": "【正解】paroxysm\n\n【日本語解説】\n「paroxysm」は「発作、感情の激発、突発」を意味する名詞です。医学的には「病気の劇的な発作」を指しますが、日常や文学的文脈では「笑いの激発（paroxysm of laughter）」や「怒りの激発（paroxysm of rage）」のように、感情が突然コントロールできなくなって爆発する状態を表します。\n\n【英語解説】\n'Paroxysm' is a sudden attack or increase of symptoms of a disease, or a sudden uncontrollable burst of emotion or activity.",
    "advice": {
      "mika": {
        "en": "Hi! 'Paroxysm' is most commonly used in collocations like 'a paroxysm of laughter' or 'a paroxysm of anger'. It means you completely lose control and explode with that emotion suddenly!",
        "ja": "こんにちは！'paroxysm' は、「笑いの激発（a paroxysm of laughter）」や「怒りの激発（a paroxysm of anger）」といったコロケーションで最もよく使われます。自分を完全にコントロールできなくなり、突然その感情が爆発することを意味します！"
      },
      "haruka": {
        "en": "Hello. While 'fit' or 'burst' are simple synonyms, 'paroxysm' is the supreme academic term used in literature to describe intense, overwhelming psychological states. Remembering this will help you decode character behavior in complex texts.",
        "ja": "皆さんこんにちは。「発作（fit）」や「突発（burst）」は簡単な類義語ですが、'paroxysm' は、激しく圧倒的な心理状態を表現するために文学で使われる至高の学術用語です。これを覚えておくことで、複雑な文章における人物の行動描写を深く解読できます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_perfidy_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "perfidy",
    "options": ["perfidy", "casuistry", "nonpareil", "soporific"],
    "correct": "perfidy",
    "meaning": "裏切り、不信、不誠実な行為",
    "sentences": [
      {
        "en": "The military commander was executed for high treason, a punishment justified by his ultimate perfidy of selling secrets to the enemy.",
        "ja": "その軍司令官は国家反逆罪で処刑されたが、それは敵国に秘密を売るという彼の究極の裏切り（不誠実な行為）によって正当化された処分であった。"
      }
    ],
    "hint": {
      "en": "Deceitfulness; untrustworthiness; betrayal of trust.",
      "ja": "不誠実さ、信頼性の欠如、または信頼に対する裏切り行為。"
    },
    "explanation": "【正解】perfidy\n\n【日本語解説】\n「perfidy」は「裏切り、不誠実、不信」を意味する名詞です。信頼関係や忠誠を誓った契約を卑劣に破り、意図的に相手を騙す行為を指す、極めて重い倫理的非難を伴う単語です。形容詞形は `perfidious` です。\n\n【英語解説】\n'Perfidy' refers to the state of being deceitful and untrustworthy; a deliberate betrayal of trust or faith.",
    "advice": {
      "mika": {
        "en": "Hi! 'Perfidy' comes from Latin roots meaning 'false faith'. So it's not just a minor disagreement—it's a massive, dishonest, and calculated betrayal of someone who trusted you completely.",
        "ja": "こんにちは！'perfidy' は「偽りの信仰・不信」を意味するラテン語に由来しています。単なる小さな意見の不一致ではなく、あなたを完全に信頼していた相手に対する、深刻で不誠実な、計算された裏切り行為を指します。"
      },
      "haruka": {
        "en": "Hello everyone. In historical chronicles or diplomatic narratives, 'perfidy' is used to condemn actors who violate treaties or alliances behind closed doors. It is a highly powerful noun in comprehensive reading.",
        "ja": "皆さんこんにちは。歴史の記録や外交的ナラティブにおいて、'perfidy' は水面下で条約や同盟に違反した主体を糾弾するために使われます。長文読解において非常にインパクトの強い名詞です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_recreant_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "recreant",
    "options": ["recreant", "effluvium", "harbinger", "perfidy"],
    "correct": "recreant",
    "meaning": "卑怯者、裏切り者、臆病な",
    "sentences": [
      {
        "en": "During the intense battle, the recreant soldiers abandoned their posts and fled, leaving their comrades to defend the fort alone.",
        "ja": "激しい戦闘の最中、その卑怯な（臆病な）兵士たちは持ち場を見捨てて逃亡し、仲間たちだけで砦を守る状態にした。"
      }
    ],
    "hint": {
      "en": "Cowardly or unfaithful; a coward or a deserter.",
      "ja": "臆病であること、または不誠実であること。臆病者、あるいは脱走兵。"
    },
    "explanation": "【正解】recreant\n\n【日本語解説】\n「recreant」は「卑怯者、裏切り者、臆病な」という意味の形容詞（または名詞）です。特に戦いや困難に直面した際、恐怖から義務を放棄して逃げ出すような「卑怯かつ不誠実な態度」を強く批判する際に使用されます。\n\n【英語解説】\n'Recreant' means cowardly or craven, or alternatively, unfaithful to a duty or allegiance; a disloyal person.",
    "advice": {
      "mika": {
        "en": "Hi! 'Recreant' sounds like 'recreation', but they are totally unrelated! Historically, it referred to a knight who admitted defeat in a cowardly way. Today, it describes anyone who is a coward or a traitor.",
        "ja": "こんにちは！'recreant' は「レクリエーション」のように聞こえますが、まったく無関係です！歴史的には、臆病に敗北を認めた騎士を指していました。今日では、臆病者や裏切り者を表現するのに使われます。"
      },
      "haruka": {
        "en": "Hello. 'Recreant' is a highly literary and dramatic term. It is a powerful synonym for 'cowardly' (craven) or 'disloyal' (perfidious). Recognizing this adjective will help you parse literary or historical conflicts.",
        "ja": "皆さんこんにちは。'recreant' は極めて文学的で劇的な言葉です。「臆病な（cowardly/craven）」や「不忠実な（disloyal/perfidious）」の強力な類義語です。この形容詞を理解しておくことで、文学や歴史における対立描写を正確に分析できます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_soporific_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "soporific",
    "options": ["soporific", "abscission", "demurrage", "zeitgeist"],
    "correct": "soporific",
    "meaning": "眠気を誘う、催眠の、眠い",
    "sentences": [
      {
        "en": "The professor's monotonous lecture on ancient economic statistics had a powerfully soporific effect on the students.",
        "ja": "古代の経済統計に関する教授の単調な講義は、学生たちに対して強力に眠気を誘う（催眠的な）効果をもたらした。"
      }
    ],
    "hint": {
      "en": "Tending to induce drowsiness or sleep.",
      "ja": "眠気や睡眠を誘う傾向があること。"
    },
    "explanation": "【正解】soporific\n\n【日本語解説】\n「soporific」は「眠気を誘う、催眠の」という意味の形容詞（または名詞として催眠薬）です。極めて退屈で単調なスピーチや音楽、あるいは温かいミルクのように「睡眠を導入する性質があるもの」を表現するのに使われます。\n\n【英語解説】\n'Soporific' means tending to induce drowsiness or sleep; causing or tending to cause sleep.",
    "advice": {
      "mika": {
        "en": "Hi! 'Soporific' is the perfect word to describe a class that makes you struggle to keep your eyes open! Think of it as a fancy academic term for 'extremely boring and sleep-inducing'.",
        "ja": "こんにちは！'soporific' は、目を開けておくのが必死になるような講義を表現するのに完璧な単語です！「極めて退屈で眠気を誘う」という意味の洗練された学術用語と考えてください。"
      },
      "haruka": {
        "en": "Hello everyone. In medicine or pharmacology, 'soporific drugs' refer to sleeping aids. In literary reviews, it describes dry, unengaging prose. This dual utility makes it a highly versatile word for Eiken Grade 1.",
        "ja": "皆さんこんにちは。医学や薬学において、「催眠薬（soporific drugs）」は睡眠導入剤を指します。文学評においては、乾燥して魅力のない散文を表現します。この二面的な実用性により、英検1級において非常に用途の広い単語となっています。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_specious_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "specious",
    "options": ["specious", "bilious", "distend", "vitiate"],
    "correct": "specious",
    "meaning": "もっともらしい、見せかけだけの、詭弁の",
    "sentences": [
      {
        "en": "The advertising campaign made specious claims about the weight-loss supplement's rapid and permanent results.",
        "ja": "その広告キャンペーンは、減量サプリメントの迅速かつ永久的な効果について、もっともらしい（見せかけだけの）主張を行っていた。"
      }
    ],
    "hint": {
      "en": "Superficially plausible, but actually wrong or misleading.",
      "ja": "表面的にはもっともらしく見えるが、実際には間違っている、または誤解を招くようなこと。"
    },
    "explanation": "【正解】specious\n\n【日本語解説】\n「specious」は「もっともらしい、表向きは正しそうだが実は嘘の」という意味の形容詞です。一見すると非常に合理的で説得力があるように見えるが、詳細に検証すると不合理で誤魔化しである主張や論理を批判する際に多用されます。\n\n【英語解説】\n'Specious' means superficially plausible, but actually wrong, misleading, or lacking real merit.",
    "advice": {
      "mika": {
        "en": "Hi! Don't confuse 'specious' with 'special'! While they look similar, 'specious' is a negative word. It describes an argument that sounds super smart and correct at first, but is actually completely false!",
        "ja": "こんにちは！'specious' を 'special' と混同しないでくださいね！見た目は似ていますが、'specious' は否定的な単語です。最初は非常に賢くて正しそうに聞こえるけれど、実際には完全に間違っている議論（もっともらしい理屈）を表現します！"
      },
      "haruka": {
        "en": "Hello. 'Specious reasoning' or 'specious arguments' are high-frequency collocations in critical reading. Authors use this adjective to dismantle an opponent's logical flaws. Mastering this term elevates your reading speed in arguments.",
        "ja": "皆さんこんにちは。「もっともらしい推論（specious reasoning）」や「詭弁的な議論（specious arguments）」は、批評的読解における頻出のコロケーションです。著者は相手の論理的な欠陥を解体するためにこの形容詞を使用します。この用語をマスターすることで、議論文の読解スピードが上がります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_stolid_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "stolid",
    "options": ["stolid", "casuistry", "nonpareil", "soporific"],
    "correct": "stolid",
    "meaning": "無感情な、鈍感な、冷静な",
    "sentences": [
      {
        "en": "The guard maintained a stolid expression throughout the ceremony, completely unresponsive to the surrounding excitement.",
        "ja": "その衛兵は式典の間中、無感情な（冷静な）表情を保ち、周囲の興奮に対して完全に無反応であった。"
      }
    ],
    "hint": {
      "en": "Calm, dependable, and showing little emotion or animation.",
      "ja": "冷静で、信頼でき、感情や活気をほとんど示さないこと。"
    },
    "explanation": "【正解】stolid\n\n【日本語解説】\n「stolid」は「無感情な、鈍感な、冷静な」という意味の形容詞です。喜び、悲しみ、怒りといった感情を表面に一切出さず、淡々としていて容易には動揺しない人物の態度を表現します。\n\n【英語解説】\n'Stolid' means calm, dependable, and showing little emotion or animation; phlegmatic.",
    "advice": {
      "mika": {
        "en": "Hi! 'Stolid' is a cousin of 'solid'. Think of a rock: solid, heavy, and completely emotionless no matter what you say or do to it! It can be positive (reliable) or negative (dull/unfeeling).",
        "ja": "こんにちは！'stolid' は「solid（固い）」のいとこのような言葉です。岩を思い浮かべてください。固くて重く、何を言っても何をしても完全に感情を示しません！肯定的（信頼できる）にも否定的（退屈な／無感情な）にも使えます。"
      },
      "haruka": {
        "en": "Hello everyone. In literature, a 'stolid character' acts as a contrast to highly emotional figures. It highlights a stable, phlegmatic demeanor under crisis. It is a highly practical adjective to identify behavioral styles.",
        "ja": "皆さんこんにちは。文学において、「感情を表に出さない登場人物（stolid character）」は、感情の起伏が激しい人物との対比として機能します。危機下における安定した冷静（ phlegmatic）な態度を浮き彫りにします。行動スタイルを特定するのに極めて実用的な形容詞です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_supercilious_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "supercilious",
    "options": ["supercilious", "effluvium", "harbinger", "perfidy"],
    "correct": "supercilious",
    "meaning": "傲慢な、横柄な、人を見下した",
    "sentences": [
      {
        "en": "The wealthy aristocrat's supercilious attitude toward the servants provoked deep resentment among the household staff.",
        "ja": "裕福な貴族の使用人に対する傲慢な（人を見下した）態度は、使用人スタッフの間に深い怒りを引き起こした。"
      }
    ],
    "hint": {
      "en": "Behaving or looking as though one thinks one is superior to others; arrogant or haughty.",
      "ja": "自分が他人よりも優れていると思っているかのように振る舞ったり、見えたりすること。傲慢な、または高慢な。"
    },
    "explanation": "【正解】supercilious\n\n【日本語解説】\n「supercilious」は「傲慢な、横柄な、人を見下した」という意味の形容詞です。眉をひそめて相手を軽蔑的に見下ろすような、特権意識に基づいた無礼で傲慢な態度を批判する際に多用されます。\n\n【英語解説】\n'Supercilious' means behaving or looking as though one thinks one is superior to others; patronizingly haughty.",
    "advice": {
      "mika": {
        "en": "Hi! 'Supercilious' comes from Latin roots meaning 'eyebrow'. Imagine raising your eyebrows in disbelief and looking down your nose at someone—that is exactly what being supercilious is!",
        "ja": "こんにちは！'supercilious' は「眉毛」を意味するラテン語に由来しています。信じられないという風に眉を上げ、相手を鼻で笑って見下す姿を想像してください。それこそがまさに 'supercilious' な態度です！"
      },
      "haruka": {
        "en": "Hello. 'Supercilious' is a classic high-frequency adjective in literature and character analysis. It is often paired with words like 'sneer', 'smile', or 'gaze' to denote intellectual or social elitism.",
        "ja": "皆さんこんにちは。'supercilious' は文学や登場人物の分析における代表的な頻出形容詞です。「冷笑（sneer）」、「笑み（smile）」、「視線（gaze）」といった言葉とよくペアになり、知的あるいは社会的なエリート意識を指し示します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_tergiversate_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "tergiversate",
    "options": ["tergiversate", "abscission", "imbroglio", "uxorious"],
    "correct": "tergiversate",
    "meaning": "言い逃れをする、背信する、態度を二転三転させる",
    "sentences": [
      {
        "en": "When asked directly about his stance on the controversial tax bill, the senator began to tergiversate to avoid offending any voters.",
        "ja": "物議を醸している税制法案に対する自身のスタンスについて直接尋ねられたとき、その上院議員は有権者の感情を害するのを避けるために言い逃れをし始めた。"
      }
    ],
    "hint": {
      "en": "To equivocate or change one's mind repeatedly; to shift from one opinion or loyalty to another.",
      "ja": "言葉を濁す（言い逃れをする）、または何度も考えを変えること。ある意見や忠誠心から別のものへと二転三転させること。"
    },
    "explanation": "【正解】tergiversate\n\n【日本語解説】\n「tergiversate」は「言い逃れをする、態度を二転三転させる、宗旨替えをする」という意味の極めて高度な動詞です。政治家などが批判を避けるために明確な回答を巧みに回避し、態度を曖昧にする様子を批判的に表現する際に用いられます。\n\n【英語解説】\n'Tergiversate' means to make conflicting or evasive statements; to equivocate or to change one's loyalties repeatedly.",
    "advice": {
      "mika": {
        "en": "Hi! 'Tergiversate' is a real tongue-twister! It comes from Latin roots meaning 'to turn one's back'. So physically or verbally, it means turning around repeatedly to avoid taking a clear, honest stand.",
        "ja": "こんにちは！'tergiversate' は発音するのが本当に難しい言葉ですね！「背を向ける」という意味のラテン語に由来しています。したがって、物理的または言葉の上で、明確で誠実な立場を取るのを避けるために何度も方向転換する（言い逃れをする）ことを意味します。"
      },
      "haruka": {
        "en": "Hello everyone. In advanced GRE vocabulary or political philosophy, 'tergiversate' is a highly sophisticated synonym for 'equivocate' or 'waffle'. Knowing this verb showcases absolute top-tier vocabulary competence.",
        "ja": "皆さんこんにちは。高度なGRE語彙や政治哲学において、'tergiversate' は 'equivocate'（言葉を濁す）や 'waffle'（曖昧な態度をとる）の極めて洗練された類義語です。この動詞を知っていることは、絶対的なトップクラスの語彙力を示します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_uxorious_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "uxorious",
    "options": ["uxorious", "bilious", "distend", "vitiate"],
    "correct": "uxorious",
    "meaning": "妻に甘い、妻を溺愛する、恐妻家の",
    "sentences": [
      {
        "en": "His colleagues frequently teased him for his uxorious behavior, noting how he never made a decision without consulting his wife.",
        "ja": "同僚たちは、彼が妻に相談せずに決定を下したことがないことを指摘し、彼の妻に甘い（妻を溺愛する）行動を頻繁にからかっていた。"
      }
    ],
    "hint": {
      "en": "Having or showing a great or excessive fondness for one's wife.",
      "ja": "自分の妻に対して、非常に、または過度に溺愛する傾向を持っているか、示していること。"
    },
    "explanation": "【正解】uxorious\n\n【日本語解説】\n「uxorious」は「妻に甘い、妻を溺愛する、恐妻家の」という意味の形容詞です。ラテン語の「妻（uxor）」に由来し、自分の妻に対して過度に従順で、溺愛している夫の様子を表現するユーモラスまたはやや軽蔑的なニュアンスを含む言葉です。\n\n【英語解説】\n'Uxorious' means excessively fond of or submissive to one's wife.",
    "advice": {
      "mika": {
        "en": "Hi! 'Uxorious' is a very specific adjective! It describes a husband who absolutely adores his wife and is completely submissive to her wishes. It's a fun academic word to know!",
        "ja": "こんにちは！'uxorious' は非常に具体的な形容詞です！妻を無条件に溺愛し、彼女の望みに完全に従順な夫を表現します。覚えておくと面白い学術用語です！"
      },
      "haruka": {
        "en": "Hello. 'Uxorious' appears in literary character descriptions or sociological texts discussing traditional family dynamics. Understanding its specific Latin root 'uxor' (wife) helps you deduce its meaning immediately.",
        "ja": "皆さんこんにちは。'uxorious' は、文学における登場人物の描写や、伝統的な家族関係を議論する社会学のテキストに登場します。ラテン語の語源である 'uxor'（妻）を理解しておくことで、その意味を瞬時に推測できます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_vitiate_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "vitiate",
    "options": ["vitiate", "excoriate", "fulminate", "vituperate"],
    "correct": "vitiate",
    "meaning": "台無しにする、無効にする、害する",
    "sentences": [
      {
        "en": "The newly added clause threatens to completely vitiate the effectiveness of the entire bilateral trade agreement.",
        "ja": "新しく追加された条項は、二国間貿易協定全体の有効性を完全に台無しにする（無効にする）恐れがある。"
      }
    ],
    "hint": {
      "en": "To spoil or impair the quality or efficiency of, or to destroy the legal validity of.",
      "ja": "品質や効率を損なう・台無しにすること、または法的な有効性を滅失させること。"
    },
    "explanation": "【正解】vitiate\n\n【日本語解説】\n「vitiate」は「台無しにする、無効にする、害する」という意味の動詞です。契約書や法律の有効性を失わせたり、全体的な質・計画・有効性を損なって価値をゼロにする文脈で非常に好まれます。\n\n【英語解説】\n'Vitiate' means to spoil or impair the quality or efficiency of something, or to make something legally void or invalid.",
    "advice": {
      "mika": {
        "en": "Hi! 'Vitiate' is a powerful academic verb. Think of it as a formal equivalent of 'ruin', 'spoil', or 'invalidate'. It means an action completely drains the value out of something else.",
        "ja": "こんにちは！'vitiate' は強力な学術的動詞です。「台無しにする（ruin/spoil）」や「無効にする（invalidate）」のフォーマルな表現だと考えてください。ある行動が、別のものの価値を完全に吸い取ってしまうことを意味します。"
      },
      "haruka": {
        "en": "Hello everyone. In legal briefs, economic reviews, and diplomatic history, you will frequently read about factors that 'vitiate a contract' or 'vitiate a treaty'. It signifies absolute invalidation, making it highly valuable for precise reading.",
        "ja": "皆さんこんにちは。法律意見書、経済論評、あるいは外交史において、「契約を無効にする（vitiate a contract）」や「条約を無効にする（vitiate a treaty）」という要因について非常によく目にします。絶対的な無効化を意味するため、正確な読解に極めて有用です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_vituperate_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "vituperate",
    "options": ["vituperate", "perfidy", "recreant", "stolid"],
    "correct": "vituperate",
    "meaning": "罵詈雑言を浴びせる、酷評する、猛烈に非難する",
    "sentences": [
      {
        "en": "The angry customer began to loudly vituperate the store clerk over a minor shipping delay, causing a scene in the lobby.",
        "ja": "怒った顧客は、些細な発送遅延を理由に店員に対して大声で罵詈雑言を浴びせ（猛烈に非難し）、ロビーで騒動を引き起こした。"
      }
    ],
    "hint": {
      "en": "To blame or insult someone in strong or violent language.",
      "ja": "強く、または激しい言葉を使って、誰かを非難したり侮辱したりすること。"
    },
    "explanation": "【正解】vituperate\n\n【日本語解説】\n「vituperate」は「罵詈雑言を浴びせる、酷評する、猛烈に非難する」という意味の動詞です。単なる「非難（criticize）」を超え、非常に激しく、時には下品で悪意に満ちた言葉（罵声）を用いて相手を攻撃することを表します。名詞形は `vituperation` です。\n\n【英語解説】\n'Vituperate' means to abuse or censure severely with harsh, abusive language; to rate or scold.",
    "advice": {
      "mika": {
        "en": "Hi! 'Vituperate' is the ultimate word for extreme verbal abuse. Think of someone completely losing their temper and screaming insults at another person. It's a very intense verb!",
        "ja": "こんにちは！'vituperate' は極端な言葉の暴力に対する究極の単語です。自制心を完全に失い、相手に向かって大声で罵り言葉を叫んでいる人を思い浮かべてください。非常に激しい動詞です！"
      },
      "haruka": {
        "en": "Hello. In analysis of public discourse or historical disputes, 'vituperate' represents the lowest level of civil communication, where arguments devolve into pure insults. Recognizing it helps you identify critical author bias.",
        "ja": "皆さんこんにちは。公の議論や歴史的紛争の分析において、'vituperate' は市民的コミュニケーションの最低レベルを象徴し、議論が純粋な侮辱へと堕した状態を意味します。この単語を認識することで、著者の強いバイアスを正確に特定できます。"
      }
    }
  }
];

// 次に空所補充用問題（25問）を追加します。
// （※ 以前の inject_vocab_16_part1 と同様に、各単語について空所補充バージョンを作ります）
const newFillInQuestions = [
  {
    "id": "eiken_1_fill_in_abscission_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Scientists observed the exact hormonal triggers that lead to the _______ of infected plant leaves, allowing the plant to save itself.",
    "options": ["abscission", "anodize", "demurrage", "zeitgeist"],
    "correct": "abscission",
    "meaning": "切断、脱落、切除",
    "sentences": [
      {
        "en": "Scientists observed the exact hormonal triggers that lead to the abscission of infected plant leaves, allowing the plant to save itself.",
        "ja": "科学者たちは、感染した植物の葉の脱落（切断）につながる正確なホルモンのトリガーを観察し、これによって植物は自らを救うことができた。"
      }
    ],
    "hint": {
      "en": "The plant is dropping 'infected leaves' to save itself, which is a process of detachment.",
      "ja": "植物が自らを救うために「感染した葉」を落としており、これが分離・脱落のプロセスであることを示します。"
    },
    "explanation": "【正解】abscission\n\n【日本語解説】\n「感染した葉を自ら『脱落（abscission）』させることで植物が自己防衛する」という文理的かつ植物学的に完璧な整合性を持つ文脈です。\n\n【英語解説】\n'Abscission' is the correct term for the natural shedding of parts of a plant, such as leaves, to prevent the spread of infection.",
    "advice": {
      "mika": {
        "en": "Hi! The clue here is 'triggers that lead to the _______ of infected plant leaves'. When a plant drops its own leaves for survival, it's called 'abscission'. It is a highly specialized biological term!",
        "ja": "こんにちは！ここでの手がかりは「感染した植物の葉の〜をもたらすトリガー（triggers that lead to the _______ of infected plant leaves）」です。植物が生存のために自ら葉を落とす場合、それは 'abscission' と呼ばれます。非常に専門的な生物学用語です！"
      },
      "haruka": {
        "en": "Hello. 'Abscission of leaves' or 'fruit abscission' are standard collocations in biology and agricultural science. Recognizing the prefix 'ab-' (away) helps you grasp the sense of separation and detachment immediately.",
        "ja": "皆さんこんにちは。「葉の脱落（abscission of leaves）」や「果実の脱落（fruit abscission）」は、生物学や農学における標準的なコロケーションです。接頭辞 'ab-（離れて）' を理解しておくことで、分離や脱落の意味を即座に把握できます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_anodize_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "To protect the metal from the harsh ocean environment, the manufacturer decided to _______ the structural components.",
    "options": ["anodize", "bilious", "distend", "vitiate"],
    "correct": "anodize",
    "meaning": "陽極酸化処理する",
    "sentences": [
      {
        "en": "To protect the metal from the harsh ocean environment, the manufacturer decided to anodize the structural components.",
        "ja": "過酷な海洋環境から金属を保護するために、製造業者は構造部品に陽極酸化処理（アルマイト加工）を施すことに決定した。"
      }
    ],
    "hint": {
      "en": "The manufacturer is performing a protective treatment on 'metal components' to resist ocean corrosion.",
      "ja": "製造業者が海洋による腐食に対抗するために、「金属部品」に保護処理を施していることを意味します。"
    },
    "explanation": "【正解】anodize\n\n【日本語解説】\n「過酷な海洋環境（harsh ocean environment）から金属部品を保護するために、構造部品に『陽極酸化処理（anodize）』を施した」という完璧な文脈です。\n\n【英語解説】\n'Anodize' is the correct verb for protecting metal surfaces through electrolytic oxidation.",
    "advice": {
      "mika": {
        "en": "Hi! Look at 'protect the metal'. Anodizing is the classic industrial method to make metals like aluminum corrosion-resistant. It fits the engineering context perfectly!",
        "ja": "こんにちは！「金属を保護する（protect the metal）」に注目してください。陽極酸化処理（anodizing）は、アルミニウムなどの金属を耐食性にするための代表的な工業的手法です。工学的な文脈に完璧に適合します！"
      },
      "haruka": {
        "en": "Hello everyone. The verb 'anodize' is frequently tested in high-level industrial technology passages. Recognizing it helps you correctly comprehend articles discussing heavy industry or high-end electronics manufacturing.",
        "ja": "皆さんこんにちは。動詞 'anodize' は、高度な工業技術に関する文章でよく出題されます。これを理解しておくことで、重工業や高級電子機器製造に関する記事を正しく解釈するのに役立ちます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_bilious_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The dictator's _______ outbursts during the assembly terrified both his cabinet members and foreign diplomats.",
    "options": ["bilious", "casuistry", "nonpareil", "soporific"],
    "correct": "bilious",
    "meaning": "怒りっぽい、不機嫌な",
    "sentences": [
      {
        "en": "The dictator's bilious outbursts during the assembly terrified both his cabinet members and foreign diplomats.",
        "ja": "集会中の独裁者の怒りっぽい（不機嫌極まりない）感情の激発は、閣僚と外国の外交官の双方を恐怖に陥れた。"
      }
    ],
    "hint": {
      "en": "The outbursts 'terrified' everyone, indicating they were extremely angry, bad-tempered, and hostile.",
      "ja": "激発（outbursts）が全員を「恐怖に陥れた」ことから、それが極めて怒りっぽく、不機嫌で、敵意に満ちたものであったことを示しています。"
    },
    "explanation": "【正解】bilious\n\n【日本語解説】\n「全員を恐怖に陥れた独裁者の『怒り狂った・不機嫌な（bilious）』感情の激発（outbursts）」という文脈を完成させるのに `bilious` が最も適合します。\n\n【英語解説】\n'Bilious' describes a bad-tempered, spiteful, or irritable disposition, which perfectly fits the terrifying outbursts.",
    "advice": {
      "mika": {
        "en": "Hi! The key here is 'outbursts' that 'terrified' people. Only an incredibly angry, spiteful temperament like 'bilious' can create such a frightening atmosphere. It represents extreme anger!",
        "ja": "こんにちは！ここでの手がかりは、人々を「恐怖に陥れた」ような「激発（outbursts）」です。'bilious' のような極めて怒りっぽく意地悪な気質だけが、そのような恐ろしい雰囲気を作り出すことができます。激しい怒りを表します！"
      },
      "haruka": {
        "en": "Hello. 'Bilious outbursts' or 'bilious remarks' are common high-level expressions in literature to depict characters dominated by toxic anger. Remembering this word expands your ability to analyze character psychology.",
        "ja": "皆さんこんにちは。「不機嫌極まりない激発（bilious outbursts）」や「怒りに満ちた発言（bilious remarks）」は、有害な怒りに支配された人物を描写するために文学でよく使われる高度な表現です。この単語を覚えることで、登場人物の心理を分析する能力が広がります。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_casuistry_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Ethicists criticized the defense attorney's argument as pure _______, designed to confuse the jury with moral loopholes.",
    "options": ["casuistry", "effluvium", "harbinger", "perfidy"],
    "correct": "casuistry",
    "meaning": "詭弁、へ理屈",
    "sentences": [
      {
        "en": "Ethicists criticized the defense attorney's argument as pure casuistry, designed to confuse the jury with moral loopholes.",
        "ja": "倫理学者たちは、弁護人の主張を、道徳的な抜け穴で陪審員を混乱させるために意図された純然たる詭弁（へ理屈）として批判した。"
      }
    ],
    "hint": {
      "en": "The argument is criticized by 'ethicists' and is designed to 'confuse the jury with moral loopholes'.",
      "ja": "主張が「倫理学者」によって批判されており、「道徳的な抜け穴で陪審員を混乱させる」ために意図されていることを意味します。"
    },
    "explanation": "【正解】casuistry\n\n【日本語解説】\n「倫理的に正しくない行為を正当化するために道徳的な抜け穴（moral loopholes）を利用する弁護士の『詭弁・へ理屈（casuistry）』」という、完璧に整合する倫理的・法的な文脈です。\n\n【英語解説】\n'Casuistry' is the use of clever but misleading reasoning, especially to justify moral or legal infractions.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the clues: 'ethicists criticized' and 'moral loopholes'. Using clever, deceptive moral rules to bypass ethics is the exact definition of 'casuistry'!",
        "ja": "こんにちは！手がかりに注目してください。「倫理学者が批判した（ethicists criticized）」と「道徳的抜け穴（moral loopholes）」です。倫理を回避するために巧妙で欺瞞的な道徳規範を利用することこそ、まさに 'casuistry' の正確な定義です！"
      },
      "haruka": {
        "en": "Hello everyone. The noun 'casuistry' is a critical academic term. In essays or reading comprehension involving ethics, law, or philosophy, it is used to expose arguments that prioritize legalistic loopholes over genuine moral truth.",
        "ja": "皆さんこんにちは。名詞 'casuistry' は極めて重要な学術用語です。倫理、法律、あるいは哲学に関するエッセイや読解において、真の道徳的真実よりも法律的な抜け穴を優先する主張を暴く（批判する）ために使われます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_demurrage_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Because the warehouse was full, the shipping company charged the importer daily _______ fees for leaving containers at the terminal.",
    "options": ["demurrage", "abscission", "imbroglio", "uxorious"],
    "correct": "demurrage",
    "meaning": "滞船料、滞留料",
    "sentences": [
      {
        "en": "Because the warehouse was full, the shipping company charged the importer daily demurrage fees for leaving containers at the terminal.",
        "ja": "倉庫が満杯だったため、配送会社はコンテナをターミナルに放置したことに対して、輸入業者に日々の滞留料（デマレージ料金）を請求した。"
      }
    ],
    "hint": {
      "en": "The importer is paying a 'daily fee' for leaving 'containers at the terminal' beyond the allowed time.",
      "ja": "輸入業者が許可された時間を超えて「ターミナルにコンテナを放置した」ことに対して、「日々の料金」を支払っていることを表します。"
    },
    "explanation": "【正解】demurrage\n\n【日本語解説】\n「倉庫が満杯でコンテナをターミナルに置いたままにしたために請求される『滞留料・コンテナ延滞金（demurrage）』」という、物流・貿易実務上完璧な整合性を持つ文脈です。\n\n【英語解説】\n'Demurrage' is the correct term for fees charged when imported containers are not picked up from the port within the allotted free time.",
    "advice": {
      "mika": {
        "en": "Hi! The absolute trigger is 'leaving containers at the terminal' and paying 'daily fees'. In the logistics industry, this specific penalty is always called 'demurrage'!",
        "ja": "こんにちは！絶対的なトリガーは「コンテナをターミナルに放置する（leaving containers at the terminal）」ことと「日々の料金（daily fees）」を支払うことです。物流業界では、この特定のペナルティ料金は常に 'demurrage' と呼ばれます！"
      },
      "haruka": {
        "en": "Hello. Demurrage and detention fees are key concepts in global supply chain analysis. In reading comprehension passages discussing modern trade friction or shipping bottlenecks, understanding 'demurrage' is highly critical.",
        "ja": "皆さんこんにちは。デマレージ（滞留料）とディテンション（返却延滞料）は、グローバルサプライチェーン分析における重要概念です。現代の貿易摩擦や配送ボトルの問題を議論する長文読解において、'demurrage' を理解しておくことは極めて重要です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_distend_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The floodwaters caused the river banks to _______, threatening to breach the concrete levees.",
    "options": ["distend", "excoriate", "vitiate", "vituperate"],
    "correct": "distend",
    "meaning": "膨張させる、膨らむ",
    "sentences": [
      {
        "en": "The floodwaters caused the river banks to distend, threatening to breach the concrete levees.",
        "ja": "洪水の水圧のせいで川の堤防が膨らみ（膨張し）、コンクリート製の堤防を突破する恐れが生じた。"
      }
    ],
    "hint": {
      "en": "The river banks are expanding or swelling outward due to the internal pressure of the floodwaters.",
      "ja": "洪水の水による内側からの圧力のせいで、川の堤防が外側に向かって膨らんでいる（膨張している）状態を示します。"
    },
    "explanation": "【正解】distend\n\n【日本語解説】\n「大量の洪水による水圧（pressure）によって、川の堤防が『膨張する・外側に膨らむ（distend）』」という物理的・自然災害的な文脈に完璧に整合します。\n\n【英語解説】\n'Distend' means to expand or swell due to pressure from within, which perfectly describes the swelling river banks.",
    "advice": {
      "mika": {
        "en": "Hi! While we often use 'distend' for medical swelling (like stomachs), it can also describe physical barriers expanding under extreme pressure. The river banks are being pushed outward by the heavy water pressure!",
        "ja": "こんにちは！'distend' は胃の膨張などの医学的腫れによく使われますが、極限の圧力下で物理的な障壁が拡張する様子を描写するのにも使えます。堤防が大量の水圧によって外側へ押し広げられているのです！"
      },
      "haruka": {
        "en": "Hello everyone. The verb 'distend' conveys a sense of severe structural stress and expansion under pressure. It is a highly descriptive academic verb that adds precision to your descriptions of physical phenomena.",
        "ja": "皆さんこんにちは。動詞 'distend' は、圧力下における激しい構造的ストレスと膨張のニュアンスを伝えます。物理的現象の描写に正確さを与える、極めて表現力の高い学術動詞です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_effluvium_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "A foul _______ of rotting vegetation and stagnant water hung heavy in the humid swamp air.",
    "options": ["effluvium", "lachrymose", "paroxysm", "tergiversate"],
    "correct": "effluvium",
    "meaning": "悪臭、排気",
    "sentences": [
      {
        "en": "A foul effluvium of rotting vegetation and stagnant water hung heavy in the humid swamp air.",
        "ja": "腐敗した植物とよどんだ水による不快な悪臭（ガス）が、湿った沼地の空気の中に重く立ち込めていた。"
      }
    ],
    "hint": {
      "en": "There is a 'foul' smell or invisible vapor rising from 'rotting vegetation' in the swamp.",
      "ja": "沼地にある「腐敗した植物」から立ち上る「不快な（foul）」においや目に見えないガスを表します。"
    },
    "explanation": "【正解】effluvium\n\n【日本語解説】\n「腐った植物（rotting vegetation）とよどんだ水から生じる、湿った空気に満ちた不快な『悪臭・発散気（effluvium）』」という、文学的かつ情景描写として完璧な文脈です。\n\n【英語解説】\n'Effluvium' is the precise term for a foul-smelling gas or vapor emanating from decaying matter.",
    "advice": {
      "mika": {
        "en": "Hi! The triggers are 'foul', 'rotting vegetation', and 'stagnant water'. Combined with 'hung heavy in the air', it's the textbook metaphorical and literal setting for 'effluvium'!",
        "ja": "こんにちは！トリガーは「不快な（foul）」、「腐敗した植物（rotting vegetation）」、「よどんだ水（stagnant water）」です。「空気中に重く立ち込める」という表現と合わさることで、まさに 'effluvium' に完璧な文脈となります！"
      },
      "haruka": {
        "en": "Hello. 'Foul effluvium' or 'noxious effluvia' is a classic high-level literary formulation. It is used to describe oppressive atmospheric conditions, often in gothic literature or environmental descriptions. Keep this atmospheric noun in your active pool.",
        "ja": "皆さんこんにちは。「不快な悪臭（foul effluvium）」や「有害な排気（noxious effluvia）」は、定番の高度な文学的表現です。ゴシック文学や環境描写において、重苦しい大気の状態を表現するために使われます。この情緒ある名詞を覚えておきましょう。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_excoriate_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Movie critics began to _______ the director's new film, describing it as an unmitigated disaster from start to finish.",
    "options": ["excoriate", "supercilious", "uxorious", "vitiate"],
    "correct": "excoriate",
    "meaning": "酷評する",
    "sentences": [
      {
        "en": "Movie critics began to excoriate the director's new film, describing it as an unmitigated disaster from start to finish.",
        "ja": "映画批評家たちは、監督の新作映画を、最初から最後まで完全な大惨事（大駄作）であると酷評し（猛烈に非難し）始めた。"
      }
    ],
    "hint": {
      "en": "The critics are describing the film as an 'unmitigated disaster', indicating they are giving it an extremely harsh, severe review.",
      "ja": "批評家たちが映画を「完全な大惨事」と描写していることから、彼らが極めて厳しく容赦のないレビュー（酷評）を与えていることを示しています。"
    },
    "explanation": "【正解】excoriate\n\n【日本語解説】\n「映画を最初から最後まで完全な駄作（unmitigated disaster）と断じ、映画批評家たちがそれを『酷評する（excoriate）』」という完璧なコロケーションです。\n\n【英語解説】\n'Excoriate' means to express extremely strong disapproval and severe criticism, perfect for the critics' reaction.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the context: 'movie critics' and 'unmitigated disaster'. When reviews are that brutal, they don't just criticize; they 'excoriate' the movie. It means to tear it to shreds!",
        "ja": "こんにちは！文脈に注目してください。「映画批評家（movie critics）」と「完全な大惨事（unmitigated disaster）」です。レビューがそれほどまでに容赦のないものである場合、単に批判するだけでなく、映画を「酷評（excoriate）」します。木端微塵に引き裂くことを意味します！"
      },
      "haruka": {
        "en": "Hello everyone. The verb 'excoriate' is widely utilized in the entertainment and publishing industries to describe blistering reviews. Using it in your arguments shows a strong grasp of sophisticated journalistic English.",
        "ja": "皆さんこんにちは。動詞 'excoriate' は、エンターテインメント業界や出版業界で、猛烈なレビューを表現するために広く利用されています。議論の中でこれを使用することで、洗練されたジャーナリスティックな英語力を強く示すことができます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_fulminate_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Angry citizens gathered outside city hall to _______ against the steep increase in property taxes.",
    "options": ["fulminate", "perfidy", "recreant", "stolid"],
    "correct": "fulminate",
    "meaning": "猛烈に抗議する",
    "sentences": [
      {
        "en": "Angry citizens gathered outside city hall to fulminate against the steep increase in property taxes.",
        "ja": "怒った市民たちが市役所の外に集まり、固定資産税の急激な増税に対して猛烈に抗議（非難）した。"
      }
    ],
    "hint": {
      "en": "The citizens are 'angry' and gathered outside to express a 'vehement public protest' against tax increases.",
      "ja": "市民たちが「怒って」おり、増税に対して「激しい公の抗議」を表明するために集まっていることを示します。"
    },
    "explanation": "【正解】fulminate\n\n【日本語解説】\n「怒った市民（angry citizens）が市役所の前に集まり、増税に対して『猛烈に抗議する（fulminate against）』」という完璧な構文です。前置詞 `against` が空所の後にあります。\n\n//【英語解説】\n'Fulminate' is the perfect verb to describe expressing vehement public protest, followed by the preposition 'against'.",
    "advice": {
      "mika": {
        "en": "Hi! Notice the preposition 'against' right after the blank. 'Fulminate against' is a classic formula. It perfectly describes a crowd shouting and protesting with immense passion!",
        "ja": "こんにちは！空所の直後にある前置詞 'against' に注目してください。「〜に対して猛烈に抗議する（fulminate against）」は定番の組み合わせです。群衆が激しい情熱を持って叫び、抗議している様子を完璧に描写します！"
      },
      "haruka": {
        "en": "Hello. In news reporting or sociology essays, you will read about groups that 'fulminate against systemic injustice' or 'fulminate against government reforms'. It implies a loud, highly emotional collective voice.",
        "ja": "皆さんこんにちは。ニュース報道や社会学のエッセイでは、グループが「制度的な不正に対して猛烈に抗議する（fulminate against systemic injustice）」や「政府の改革に猛烈に抗議する（fulminate against government reforms）」といった記述を目にします。大声で、非常に感情的な集団の声を暗示しています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_harbinger_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The blooming of the early plum blossoms is celebrated as the first true _______ of spring in the region.",
    "options": ["harbinger", "abscission", "anodize", "demurrage"],
    "correct": "harbinger",
    "meaning": "前触れ、先駆者",
    "sentences": [
      {
        "en": "The blooming of the early plum blossoms is celebrated as the first true harbinger of spring in the region.",
        "ja": "早咲きの梅の花の開花は、その地域における春の最初の本当の前触れ（先駆者）として祝福される。"
      }
    ],
    "hint": {
      "en": "The plum blossoms are 'signaling the approach' of spring, acting as a precursor.",
      "ja": "梅の花が春の「接近を告げるシグナル」となっており、先駆的な役割を果たしていることを意味します。"
    },
    "explanation": "//【正解】harbinger\n\n【日本語解説】\n「早咲きの梅の開花が、春の最初の訪れを告げる『前触れ・先駆者（harbinger of spring）』として祝われる」という、極めて美しく整合する文脈です。\n\n【英語解説】\n'Harbinger' is the ideal noun to describe a natural sign or forerunner that announces the arrival of a season.",
    "advice": {
      "mika": {
        "en": "Hi! 'Harbinger of spring' is one of the most famous literary collocations in English. Plum blossoms or cherry blossoms are classic examples of harbingers because they signal that warm weather is coming!",
        "ja": "こんにちは！「春の前触れ（harbinger of spring）」は、英語において最も有名な文学的コロケーションの一つです。梅や桜の花は、暖かい気候が近づいていることを知らせるため、まさに前触れの定番の例です！"
      },
      "haruka": {
        "en": "Hello everyone. When analyzing descriptive prose, recognizing 'harbinger' helps you understand the symbolic imagery of the text. It indicates transition, making it a very powerful noun for literary comprehension.",
        "ja": "皆さんこんにちは。描写的な散文を分析する際、'harbinger' を認識しておくことで、テキストの象徴的なイメージを理解するのに役立ちます。変化・移行を示唆するため、文学的読解において非常に強力な名詞です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_imbroglio_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The company's board of directors struggled to navigate the financial _______ caused by the CFO's sudden resignation.",
    "options": ["imbroglio", "bilious", "distend", "zeitgeist"],
    "correct": "imbroglio",
    "meaning": "複雑な状況、紛糾",
    "sentences": [
      {
        "en": "The company's board of directors struggled to navigate the financial imbroglio caused by the CFO's sudden resignation.",
        "ja": "会社の取締役会は、CFO（最高財務責任者）の突然の辞任によって引き起こされた財務上の混乱（複雑に紛糾した状況）を乗り切るのに苦労した。"
      }
    ],
    "hint": {
      "en": "The CFO's sudden resignation created a 'highly confused, complicated, and difficult situation' for the board.",
      "ja": "CFOの突然の辞任が、取締役会にとって「非常に混乱し、複雑で、困難な状況」を作り出したことを意味します。"
    },
    "explanation": "【正解】imbroglio\n\n【日本語解説】\n「CFOの突然の辞任によって引き起こされた、財務上の深刻な『もつれ・紛糾状態（imbroglio）』を取締役会が何とか切り抜けようとする」という、ビジネス実務上完璧に整合する文脈です。\n\n【英語解説】\n'Imbroglio' perfectly describes an extremely confused, complicated, or messy organizational crisis.",
    "advice": {
      "mika": {
        "en": "Hi! Navigating a 'financial imbroglio' is a very common business news phrase. It means there are so many complicated issues (debts, legal questions, lost trust) tangled up together that it's a huge mess!",
        "ja": "こんにちは！「財務上の紛糾を乗り切る（navigate a financial imbroglio）」は、ビジネスニュースで非常によく見られるフレーズです。借金、法的な疑問、失われた信頼など、非常に多くの複雑な問題が絡み合って大混乱している状態を意味します！"
      },
      "haruka": {
        "en": "Hello. Notice how the verb 'navigate' matches 'imbroglio'. It implies steering through a treacherous, complex environment. Master this combination to enhance your advanced comprehensive reading performance.",
        "ja": "皆さんこんにちは。動詞 'navigate'（舵取りをする）が 'imbroglio' といかに調和しているかに注目してください。危険で複雑な環境を通り抜けることを意味します。この組み合わせをマスターして、高度な長文読解のパフォーマンスを引き上げましょう。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_lachrymose_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The novelist is famous for her _______ tales of unrequited love and tragic historical family struggles.",
    "options": ["lachrymose", "casuistry", "nonpareil", "soporific"],
    "correct": "lachrymose",
    "meaning": "涙ぐんだ、涙を誘う",
    "sentences": [
      {
        "en": "The novelist is famous for her lachrymose tales of unrequited love and tragic historical family struggles.",
        "ja": "その小説家は、報われない愛や悲劇的な歴史的家族の葛藤を描いた、涙を誘う（哀愁に満ちた）物語で有名である。"
      }
    ],
    "hint": {
      "en": "The tales are about 'unrequited love and tragic struggles', indicating they are extremely sad, mournful, and designed to cause tears.",
      "ja": "物語が「報われない愛や悲劇的な葛藤」に関するものであることから、それが極めて悲しく、哀愁を帯び、涙を誘うように設計されていることを示しています。"
    },
    "explanation": "【正解】lachrymose\n\n【日本語解説】\n「報われない愛（unrequited love）や悲劇的な葛藤を扱う、作家の『涙を誘う・哀しみに満ちた（lachrymose）』物語」という、文学・芸術批評的文脈に完璧に整合する表現です。\n\n【英語解説】\n'Lachrymose' is the most suitable academic adjective to describe tales that are deeply mournful or designed to induce weeping.",
    "advice": {
      "mika": {
        "en": "Hi! The clue here is 'unrequited love and tragic historical family struggles'. These sad themes show that the novelist writes 'lachrymose' (tearful/melancholic) stories. It's a beautiful literary adjective!",
        "ja": "こんにちは！ここでの手がかりは「報われない愛と悲劇的な歴史的家族の葛藤（unrequited love and tragic historical family struggles）」です。これらの悲しいテーマは、その小説家が「涙を誘う（lachrymose）」（哀愁を帯びた／憂鬱な）物語を書くことを示しています。美しい文学的な形容詞です！"
      },
      "haruka": {
        "en": "Hello everyone. 'Lachrymose tales' or 'lachrymose prose' is a highly formal literary characterization. It refers to stories that heavily emphasize grief and sentimentality. Knowing this term helps you identify the generic tone of complex literary passages.",
        "ja": "皆さんこんにちは。「涙を誘う物語（lachrymose tales）」や「悲しげな散文（lachrymose prose）」は、極めてフォーマルな文学的特徴付けです。悲しみや感傷的な感情を強く強調するストーリーを指します。この用語を知っておくことで、複雑な文学的長文の全体的なトーンを特定するのに役立ちます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_nonpareil_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The restaurant's chef is considered a _______ in the culinary world, with no other master able to match his pastry skills.",
    "options": ["nonpareil", "effluvium", "perfidy", "vituperate"],
    "correct": "nonpareil",
    "meaning": "比類なき、無比のもの",
    "sentences": [
      {
        "en": "The restaurant's chef is considered a nonpareil in the culinary world, with no other master able to match his pastry skills.",
        "ja": "そのレストランのシェフは料理界において比類なき（無比の）存在とみなされており、彼の洋菓子技術に対抗できる巨匠は他にいなかった。"
      }
    ],
    "hint": {
      "en": "There is 'no other master able to match his skills', indicating he has no equal or rival.",
      "ja": "「彼の技術に対抗できる巨匠は他にいなかった」ことから、彼に並ぶ者やライバルがいない唯一無二の存在であることを示しています。"
    },
    "explanation": "【正解】nonpareil\n\n【日本語解説】\n「技術に対抗できる者が誰もいない料理界の『比類なき存在・第一人者（nonpareil）』」という文脈です。ここでは名詞（無比の存在）として完璧に機能しています。\n\n【英語解説】\n'Nonpareil' here acts as a noun meaning a person or thing having no equal, perfectly matching the description 'no other master able to match'.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the sentence structure: 'considered a nonpareil in the culinary world'. Here, 'nonpareil' is used as a noun meaning a person with absolutely unrivaled talent. It sounds incredibly respectful!",
        "ja": "こんにちは！文の構造に注目してください。「料理界における nonpareil（比類なき存在）とみなされている」。ここでは、'nonpareil' が「絶対にライバルのいない才能を持つ人」という意味の名詞として使われています。信じられないほど深い敬意が込められた響きです！"
      },
      "haruka": {
        "en": "Hello. 'Nonpareil' represents the zenith of peerless execution. Whether used as an adjective or a noun, it emphasizes that the subject is completely outside of ordinary comparison. Master its usage to describe supreme quality.",
        "ja": "皆さんこんにちは。'nonpareil' は、敵なしの卓越性の絶頂を象徴します。形容詞としても名詞としても、対象が通常の比較を超越した存在であることを強調します。至高の品質を表現する用法をマスターしましょう。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_obloquy_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The CEO resigned in disgrace, unable to withstand the overwhelming _______ from both shareholders and the public.",
    "options": ["obloquy", "abscission", "imbroglio", "uxorious"],
    "correct": "obloquy",
    "meaning": "悪評、非難",
    "sentences": [
      {
        "en": "The CEO resigned in disgrace, unable to withstand the overwhelming obloquy from both shareholders and the public.",
        "ja": "そのCEOは、株主と世間の双方からの圧倒的な悪評（激しい非難）に耐えかねて、不名誉な形で辞任した。"
      }
    ],
    "hint": {
      "en": "The CEO resigned 'in disgrace' because they could not bear the 'overwhelming public condemnation or criticism'.",
      "ja": "CEOが「不名誉な形で（in disgrace）」辞任したのは、株主や世間からの「圧倒的な公の非難や批判」に耐えられなかったためであることを示します。"
    },
    "explanation": "【正解】obloquy\n\n【日本語解説】\n「株主や一般社会から浴びせられる、不名誉な辞任の決定打となった圧倒的な『悪評・激しい非難（obloquy）』」という、企業不祥事と社会的名誉失墜に関する完璧な文脈です。\n\n【英語解説】\n'Obloquy' means strong public condemnation or bad repute, which matches the CEO's disgrace and inability to withstand the pressure.",
    "advice": {
      "mika": {
        "en": "Hi! The clue here is 'resigned in disgrace' and 'unable to withstand the overwhelming _______'. Only a heavy, shameful wave of public anger and criticism like 'obloquy' fits here!",
        "ja": "こんにちは！ここでの手がかりは「不名誉な形で辞任した（resigned in disgrace）」と「圧倒的な〜に耐えかねて（unable to withstand the overwhelming _______）」です。世間からの激しい怒りと非難の重い波である 'obloquy' だけがここに適合します！"
      },
      "haruka": {
        "en": "Hello everyone. The noun 'obloquy' carries a strongly negative moral weight. In advanced corporate governance reading or geopolitical history, it refers to the severe cost of ethical failures under the public eye.",
        "ja": "皆さんこんにちは。名詞 'obloquy' は、非常に強い道徳的な否定的ニュアンスを伴います。高度なコーポレートガバナンスの読解や地政学的な歴史において、世間の目の前で倫理的失敗を犯したことに対する過酷な代償（社会的非難）を指します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_paroxysm_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "A sudden _______ of panic swept through the stock market floor as rumors of a bank failure spread.",
    "options": ["paroxysm", "bilious", "distend", "vitiate"],
    "correct": "paroxysm",
    "meaning": "発作、感情の激発",
    "sentences": [
      {
        "en": "A sudden paroxysm of panic swept through the stock market floor as rumors of a bank failure spread.",
        "ja": "銀行破綻の噂が広まると、突如わき起こった（発作的な）パニックの嵐が株式市場のフロアを駆け抜けた。"
      }
    ],
    "hint": {
      "en": "A 'sudden, violent, and uncontrollable wave of emotion' (panic) is spreading across the floor due to rumors.",
      "ja": "噂によって、株式市場のフロアに「突然の、激しくコントロールできない感情の波」（パニック）が広がっている状態を意味します。"
    },
    "explanation": "【正解】paroxysm\n\n【日本語解説】\n「銀行破綻の噂によって、株式取引所に突如発生した『パニックの激発・発作的嵐（paroxysm of panic）』」という、金融市場のパニック描写に完璧に整合する表現です。\n\n【英語解説】\n'Paroxysm' is the ideal noun to describe a sudden, uncontrollable burst of activity or emotion, like panic.",
    "advice": {
      "mika": {
        "en": "Hi! 'A paroxysm of panic' is a very dramatic and high-level collocation. It describes the exact moment everyone completely loses their cool and panics at the same time. Think of it as a sudden explosion of fear!",
        "ja": "こんにちは！「パニックの激発（a paroxysm of panic）」は、非常にドラマチックで高度なコロケーションです。全員が冷静さを完全に失い、同時にパニックに陥る瞬間を描写します。突然の恐怖の爆発と考えてください！"
      },
      "haruka": {
        "en": "Hello. When reading financial history or articles analyzing economic crises, 'paroxysm' is used to capture the sudden, chaotic shifts in investor sentiment. Understanding this dynamic adds depth to your contextual reading.",
        "ja": "皆さんこんにちは。金融史や経済危機を分析する論説を読む際、'paroxysm' は投資家心理の突然で混沌とした変化を捉えるために使われます。この力学を理解することで、文脈理解に深みが加わります。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_perfidy_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The double agent's _______ was exposed when counterintelligence officers intercepted his encrypted emails.",
    "options": ["perfidy", "casuistry", "nonpareil", "soporific"],
    "correct": "perfidy",
    "meaning": "裏切り、不信行為",
    "sentences": [
      {
        "en": "The double agent's perfidy was exposed when counterintelligence officers intercepted his encrypted emails.",
        "ja": "防諜（スパイ対策）オフィサーが彼の暗号化されたEメールを傍受したことで、その二重スパイの裏切り行為（不信行為）が暴露された。"
      }
    ],
    "hint": {
      "en": "The 'double agent' is betraying his trust, and this 'deceitful and untrustworthy behavior' was exposed.",
      "ja": "「二重スパイ（double agent）」が信頼を裏切っており、この「欺瞞的で不誠実な行為」が暴かれたことを示します。"
    },
    "explanation": "【正解】perfidy\n\n【日本語解説】\n「暗号メールの傍受によって暴かれた、国家に対する二重スパイの『卑劣な裏切り・不信行為（perfidy）』」という、スパイ小説や安全保障に関する完璧な文脈です。\n\n【英語解説】\n'Perfidy' is the precise term for the deceitfulness and betrayal of trust exemplified by a double agent.",
    "advice": {
      "mika": {
        "en": "Hi! The absolute trigger is 'double agent'. A double agent's entire job is to pretend to be loyal while secretly working for the enemy—which is the ultimate definition of 'perfidy' (treacherous betrayal)!",
        "ja": "こんにちは！絶対的なトリガーは「二重スパイ（double agent）」です。二重スパイの仕事全体が、忠実なふりをしながら裏で敵のために働くことであり、これこそがまさに 'perfidy'（背信的裏切り）の究極の定義です！"
      },
      "haruka": {
        "en": "Hello. 'Perfidy' stands out as a formal noun indicating a calculated breach of faith. In national security contexts, it describes the severe disruption caused by insider threats or espionage. It carries a heavy, serious tone.",
        "ja": "皆さんこんにちは。'perfidy' は、計算された背信行為を意味する極めてフォーマルな名詞です。安全保障の文脈では、内部の脅威やスパイ活動によって生じる深刻な混乱を描写します。非常に重く、厳粛なトーンを伴います。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_recreant_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The senator's political allies branded him a _______ when he voted against the party's flagship legislation.",
    "options": ["recreant", "effluvium", "harbinger", "perfidy"],
    "correct": "recreant",
    "meaning": "裏切り者、卑怯者",
    "sentences": [
      {
        "en": "The senator's political allies branded him a recreant when he voted against the party's flagship legislation.",
        "ja": "その上院議員が党の目玉法案に対して反対票を投じたとき、政治的同盟者たちは彼を裏切り者（卑怯者）の烙印を押した。"
      }
    ],
    "hint": {
      "en": "The senator voted against his own party's major bill, leading his allies to call him a 'disloyal person' or 'traitor'.",
      "ja": "上院議員が自らの党の最重要法案に反対票を投じたため、同盟者たちが彼を「不忠実な人物」や「裏切り者」と呼んだことを示します。"
    },
    "explanation": "【正解】recreant\n\n【日本語解説】\n「党の目玉法案に反対した議員に対し、同盟者たちが『裏切り者・忠誠を持たぬ者（recreant）』と烙印を押した（branded him a recreant）」という政治闘争の完璧な文脈です。\n\n【英語解説】\n'Recreant' here acts as a noun meaning a disloyal person or a traitor to a cause or group.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the verb 'branded him a _______'. When a group publicly accuses one of its own members of being disloyal and cowardly because they went against the team, they call them a 'recreant'. It's a very harsh label!",
        "ja": "こんにちは！動詞の「烙印を押した（branded him a _______）」に注目してください。チームに逆らったという理由で、あるグループが自らのメンバーの一人を不忠実かつ卑怯だと公に非難する場合、彼らは相手を 'recreant' と呼びます。非常に厳しいレッテルです！"
      },
      "haruka": {
        "en": "Hello everyone. While 'traitor' or 'rebel' are common words, 'recreant' is used in political analysis to emphasize the moral shock and disgust felt by allies who expected total compliance. It is a highly expressive academic noun.",
        "ja": "皆さんこんにちは。「裏切り者（traitor）」や「反逆者（rebel）」は一般的な言葉ですが、'recreant' は、絶対的な同調を期待していた同盟者たちが抱く道徳的なショックと嫌悪感を強調するために政治分析で使われます。表現豊かな学術的名詞です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_soporific_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The warmth of the fire and the heavy meal had a _______ effect, making it hard to stay awake.",
    "options": ["soporific", "abscission", "demurrage", "zeitgeist"],
    "correct": "soporific",
    "meaning": "眠気を誘う、催眠の",
    "sentences": [
      {
        "en": "The warmth of the fire and the heavy meal had a soporific effect, making it hard to stay awake.",
        "ja": "暖炉の暖かさと重い食事が眠気を誘う（催眠的な）効果をもたらし、起きているのが困難になった。"
      }
    ],
    "hint": {
      "en": "The combination of warmth and a heavy meal is 'making it hard to stay awake', inducing sleepiness.",
      "ja": "暖かさと重い食事の組み合わせが「起きているのを困難にさせている（眠気を誘っている）」状態を意味します。"
    },
    "explanation": "【正解】soporific\n\n【日本語解説】\n「暖炉の温もりと満腹感のせいで、起きていられないほど強烈な『眠気・催眠効果（soporific effect）』に襲われた」という完璧に自然な文脈です。\n\n【英語解説】\n'Soporific' is the exact adjective to describe something that has the quality of inducing sleep or drowsiness.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'making it hard to stay awake'. Warmth and a huge dinner are the classic recipe for a 'soporific effect' (sleepiness). It is a highly natural, comfortable usage of this advanced word!",
        "ja": "こんにちは！手がかりは「起きているのが困難になる（making it hard to stay awake）」です。暖かさと満腹の夕食は、「眠気を誘う効果（soporific effect）」をもたらす定番のレシピです。この高度な単語の非常に自然で心地よい用法です！"
      },
      "haruka": {
        "en": "Hello. 'Soporific effect' is an extremely common academic collocation. Authors use it to describe physical states, soothing environmental conditions, or dull reading materials that dull the senses. Keep this combination in mind.",
        "ja": "皆さんこんにちは。「催眠効果（soporific effect）」は極めて一般的な学術的コロケーションです。著者は、身体的状態、心地よい環境条件、あるいは感覚を鈍らせる退屈な読書教材を表現するためにこれを使用します。この組み合わせを覚えておきましょう。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_specious_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The defense attorney's arguments, though superficially logical, were actually _______ and full of contradictions under close scrutiny.",
    "options": ["specious", "bilious", "distend", "vitiate"],
    "correct": "specious",
    "meaning": "もっともらしい、見せかけの",
    "sentences": [
      {
        "en": "The defense attorney's arguments, though superficially logical, were actually specious and full of contradictions under close scrutiny.",
        "ja": "弁護人の主張は、表面的には論理的であるものの、精査すると実際にはもっともらしい（見せかけだけの）ものであり、矛盾に満ちていた。"
      }
    ],
    "hint": {
      "en": "The arguments are 'superficially logical' but are actually flawed and 'full of contradictions' when scrutinized.",
      "ja": "主張が「表面的には論理的」に見えますが、精査されると実際には欠陥があり「矛盾に満ちている」ことを意味します。"
    },
    "explanation": "【正解】specious\n\n【日本語解説】\n「一見すると論理的（superficially logical）だが、厳密に精査すると矛盾だらけで嘘であることがわかる弁護人の『もっともらしい（specious）』主張」という完璧な対比文脈です。\n\n【英語解説】\n'Specious' means superficially plausible but actually false, perfectly capturing the contrast with 'superficially logical'.",
    "advice": {
      "mika": {
        "en": "Hi! The giant clue is 'though superficially logical, were actually _______'. This direct contrast between 'looking good on the outside' and 'being wrong on the inside' is the heart of 'specious'!",
        "ja": "こんにちは！大きな手がかりは「表面的には論理的であるものの、実際には〜であった（though superficially logical, were actually _______）」です。「外見は良さそう」だが「中身は間違っている」というこの直接的な対比こそが、'specious' の核心です！"
      },
      "haruka": {
        "en": "Hello everyone. In argumentative essays, identifying a 'specious claim' is a powerful counter-strategy. It reveals that the opponent's premise is built on misleading aesthetics rather than genuine factual logical soundness. Master this term to raise your critical reading skills.",
        "ja": "皆さんこんにちは。論証的なエッセイにおいて、「もっともらしい主張（specious claim）」を見抜くことは強力な対抗戦略です。相手の前提が、本物の事実や論理的健全性ではなく、誤解を招く美辞麗句の上に築かれていることを暴露します。この用語をマスターして、批判的読解力を向上させましょう。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_stolid_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Despite receiving the shocking news of the company's bankruptcy, the president remained _______ and gave a calm briefing to the press.",
    "options": ["stolid", "casuistry", "nonpareil", "soporific"],
    "correct": "stolid",
    "meaning": "無感情な、冷静な",
    "sentences": [
      {
        "en": "Despite receiving the shocking news of the company's bankruptcy, the president remained stolid and gave a calm briefing to the press.",
        "ja": "会社の倒産という衝撃的なニュースを受け取ったにもかかわらず、社長は無感情（冷静沈着）のままであり、報道陣に対して穏やかに説明を行った。"
      }
    ],
    "hint": {
      "en": "The news was 'shocking' but the president remained unmoved, unemotional, and 'gave a calm briefing'.",
      "ja": "ニュースは「衝撃的」でしたが、社長は動じることなく、感情を示さずに「穏やかな説明を行った」ことを表します。"
    },
    "explanation": "【正解】stolid\n\n【日本語解説】\n「会社の倒産という衝撃のニュースにも動じることなく、社長が『無表情・冷静沈着（stolid）』を維持して記者会見を行った」という、極めて安定した精神状態を完璧に描写する文脈です。\n\n【英語解説】\n'Stolid' describes showing little emotion or sensitivity, perfectly matching the president's calm demeanor in a crisis.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'despite the shocking news, the president remained _______ and gave a calm briefing'. Under extreme stress, to remain completely emotionless and calm is to be 'stolid'!",
        "ja": "こんにちは！手がかりは「衝撃的なニュースにもかかわらず、社長は〜のままであり、穏やかなブリーフィングを行った（despite the shocking news, the president remained _______ and gave a calm briefing）」です。極限のストレス下において、完全に無感情で冷静を保つことこそが 'stolid' です！"
      },
      "haruka": {
        "en": "Hello. 'Stolid professional attitude' is a highly formal characterization. While it can sometimes imply a lack of imagination, in crisis management it represents highly valued emotional endurance. Keep this adjective in your active writing vocabulary.",
        "ja": "皆さんこんにちは。「冷静沈着なプロフェッショナルとしての態度（stolid professional attitude）」は、極めてフォーマルな人物評価です。時に想像力の欠如を意味することもありますが、危機管理においては、高く評価される感情的忍耐力を象徴します。この形容詞をライティングで使えるようにしておきましょう。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_supercilious_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The sales representative's _______ behavior toward customers in casual attire led to numerous complaints.",
    "options": ["supercilious", "effluvium", "harbinger", "perfidy"],
    "correct": "supercilious",
    "meaning": "傲慢な、横柄な",
    "sentences": [
      {
        "en": "The sales representative's supercilious behavior toward customers in casual attire led to numerous complaints.",
        "ja": "カジュアルな服装の顧客に対するその販売員の傲慢な（人を見下した）振る舞いは、数多くの苦情を引き起こした。"
      }
    ],
    "hint": {
      "en": "The sales representative is acting 'arrogantly superior' to customers just because they are dressed casually, causing complaints.",
      "ja": "カジュアルな服を着ているというだけで、販売員が顧客に対して「自分が優れているかのように傲慢に」振る舞い、苦情の原因になったことを示します。"
    },
    "explanation": "【正解】supercilious\n\n【日本語解説】\n「カジュアルな服装の客を軽んじ、自分の方が上だというような『傲慢・横柄（supercilious）』な態度をとった販売員が苦情（complaints）を浴びた」という、完璧に自然な接客・社会行動の文脈です。\n\n【英語解説】\n'Supercilious' perfectly describes the haughty, patronizing behavior that would lead to customer complaints.",
    "advice": {
      "mika": {
        "en": "Hi! The trigger is 'behavior toward customers in casual attire'. Looking down on people because of their simple clothes is the classic embodiment of a 'supercilious' (haughty/arrogant) attitude. It is incredibly rude!",
        "ja": "こんにちは！トリガーは「カジュアルな服装の顧客に対する態度」です。シンプルな服装を理由に人々を見下すことこそ、まさに「傲慢な（supercilious）」（横柄な／高慢な）態度の典型的な現れです。信じられないほど失礼な態度ですね！"
      },
      "haruka": {
        "en": "Hello everyone. 'Supercilious look' or 'supercilious smile' are high-frequency literary expressions to emphasize social snobbery. It represents a mental posture of thinking oneself superior to the surroundings. Master it to read social dynamics in passages.",
        "ja": "皆さんこんにちは。「高慢な目つき（supercilious look）」や「人を見下した笑み（supercilious smile）」は、社会的なスノビズム（俗物根性）を強調するための頻出の文学的表現です。自分が周囲よりも優れていると考える精神的姿勢を表現します。長文の中の人間関係を読み解くためにマスターしましょう。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_tergiversate_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The CEO began to _______ when reporters asked whether the massive layoffs were planned in advance.",
    "options": ["tergiversate", "abscission", "imbroglio", "uxorious"],
    "correct": "tergiversate",
    "meaning": "言い逃れをする、態度を二転三転させる",
    "sentences": [
      {
        "en": "The CEO began to tergiversate when reporters asked whether the massive layoffs were planned in advance.",
        "ja": "大規模な一時解雇が事前に計画されていたのかと記者たちから尋ねられたとき、そのCEOは言い逃れをし（言葉を濁し）始めた。"
      }
    ],
    "hint": {
      "en": "The CEO is trying to 'avoid giving a direct, clear answer' to a highly sensitive and embarrassing question from reporters.",
      "ja": "記者からの極めてデリケートで厄介な質問に対して、CEOが「直接的で明確な回答を避けようと」している状態を意味します。"
    },
    "explanation": "【正解】tergiversate\n\n【日本語解説】\n「レイオフが計画的だったかを問われ、公的な責任を回避するためにCEOが『言葉を濁す・言い逃れをする（tergiversate）』」という完璧な企業広報・危機の文脈です。\n\n【英語解説】\n'Tergiversate' is the ideal verb for making evasive or waffling statements to avoid a direct confrontation or commitment.",
    "advice": {
      "mika": {
        "en": "Hi! When a big boss is put on the spot by tough questions and tries to slide out of answering directly, they 'tergiversate'. It's the ultimate corporate and political evasive action!",
        "ja": "こんにちは！厳しい質問によって窮地に立たされた大ボスが、直接回答するのをすり抜けようとする時、彼らは「言い逃れ（tergiversate）」をします。企業や政治における究極の責任回避行動です！"
      },
      "haruka": {
        "en": "Hello. In media analysis or public relations reading, 'tergiversate' captures the precise verbal waffling designed to prevent legal or reputation fallout. Mastering this verb showcases absolute top-tier vocabulary capability.",
        "ja": "皆さんこんにちは。メディア分析や広報（PR）の読解において、'tergiversate' は、法的責任やレピュテーション（評判）の失墜を防ぐために設計された的確な言葉の濁し方を捉えます。この動詞を使いこなすことは、絶対的なトップクラスの語彙力を示します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_uxorious_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "His friends joked that his _______ devotion made him completely blind to his wife's obvious flaws.",
    "options": ["uxorious", "bilious", "distend", "vitiate"],
    "correct": "uxorious",
    "meaning": "妻に甘い、妻を溺愛する",
    "sentences": [
      {
        "en": "His friends joked that his uxorious devotion made him completely blind to his wife's obvious flaws.",
        "ja": "彼の友人たちは、彼の妻に対する過度な溺愛（従順さ）のせいで、彼は妻の明らかな欠点に対して完全に盲目になっていると冗談を言った。"
      }
    ],
    "hint": {
      "en": "The husband has an 'excessive fondness and devotion' to his wife, making him blind to her flaws.",
      "ja": "夫が妻に対して「過度な溺愛と献身」を抱いており、その結果、彼女の欠点が見えなくなっている状態を指します。"
    },
    "explanation": "【正解】uxorious\n\n【日本語解説】\n「妻への『過度な溺愛・甘さ（uxorious devotion）』のせいで、妻の欠点が完全に見えなくなっている」という、人物描写・ユーモラスな日常表現として完璧に整合する文脈です。\n\n【英語解説】\n'Uxorious' describes an excessive, submissive fondness for one's wife, which explains his blindness to her flaws.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'blind to his wife's obvious flaws' because of his devotion. This extremely specific kind of husband devotion is exactly what 'uxorious' describes. It's a highly sophisticated vocabulary gem!",
        "ja": "こんにちは！手がかりは、彼の献身のせいで「妻の明らかな欠点に盲目になっている（blind to his wife's obvious flaws）」です。この極めて具体的な夫の溺愛ぶりこそが、まさに 'uxorious' が表現する状態です。高度な語彙の珠玉の逸品です！"
      },
      "haruka": {
        "en": "Hello everyone. 'Uxorious devotion' is a classic literary formulation. In social history essays analyzing gender roles or domestic dynamics in literature, 'uxorious' is an incredibly precise and value-rich term. Master it for sophisticated reading.",
        "ja": "皆さんこんにちは。「妻への溺愛的な献身（uxorious devotion）」は、定番の文学的表現です。ジェンダーの役割や文学における家庭内の人間関係を分析する社会史のエッセイにおいて、'uxorious' は信じられないほど的確で価値の高い用語です。洗練された読解のためにマスターしましょう。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_vitiate_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "A single major logical error in the research methodology can _______ the entire scientific study.",
    "options": ["vitiate", "excoriate", "fulminate", "vituperate"],
    "correct": "vitiate",
    "meaning": "台無しにする、無効にする",
    "sentences": [
      {
        "en": "A single major logical error in the research methodology can vitiate the entire scientific study.",
        "ja": "研究手法におけるたった一つの重大な論理的エラーが、科学研究全体の有効性を完全に台無しにする（無効にする）可能性がある。"
      }
    ],
    "hint": {
      "en": "A major error in the methodology is 'spoiling' or 'destroying the validity' of the whole study.",
      "ja": "研究手法における重大な間違いが、研究全体の「有効性を損なっている」、あるいは「台無しにしている」状態を意味します。"
    },
    "explanation": "【正解】vitiate\n\n【日本語解説】\n「研究手法におけるたった一つの重大なエラーが、科学研究全体の有効性を『台無しにする・無効化する（vitiate）』」という、学術研究や論理構築における完璧な整合性を持つ表現です。\n\n【英語解説】\n'Vitiate' means to spoil or impair the quality or efficiency of, or to destroy the validity of, which fits the impact of a methodology error.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the cause and effect: 'a single major logical error' and 'the entire scientific study'. A fatal flaw that completely ruins the validity of a whole project is said to 'vitiate' it. It is a highly formal academic verb!",
        "ja": "こんにちは！因果関係に注目してください。「たった一つの重大な論理的エラー」と「科学研究全体」です。プロジェクト全体の有効性を完全に損なってしまう致命的な欠陥は、それを「台無し（vitiate）」にすると表現されます。極めてフォーマルな学術動詞です！"
      },
      "haruka": {
        "en": "Hello. In peer-reviewed academic papers or philosophical debates, 'vitiate the conclusions' or 'vitiate the findings' are standard collocations. It represents the ultimate collapse of logical integrity, making it a critical word for science-related passages.",
        "ja": "皆さんこんにちは。査読付きの学術論文や哲学論争において、「結論を無効にする（vitiate the conclusions）」や「知見を台無しにする（vitiate the findings）」は標準的なコロケーションです。論理的整合性の究極の崩壊を意味するため、科学系の長文において極めて重要な単語です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_vituperate_17",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "It is counterproductive for a political candidate to _______ their opponent rather than discussing policy reforms.",
    "options": ["vituperate", "perfidy", "recreant", "stolid"],
    "correct": "vituperate",
    "meaning": "罵詈雑言を浴びせる、猛烈に非難する",
    "sentences": [
      {
        "en": "It is counterproductive for a political candidate to vituperate their opponent rather than discussing policy reforms.",
        "ja": "政治家候補者にとって、政策改革を議論するのではなく、対立候補に対して罵詈雑言を浴びせる（猛烈に非難する）ことは非生産的である。"
      }
    ],
    "hint": {
      "en": "The candidate is choosing to 'insult or scream abuse at' their opponent instead of having a rational policy debate.",
      "ja": "合理的な政策論争を行う代わりに、候補者が対立相手を「侮辱する」、あるいは「罵る」ことを選択していることを示します。"
    },
    "explanation": "【正解】vituperate\n\n【日本語解説】\n「政策論争を行う代わりに、対立候補に対して激しい言葉で『罵詈雑言を浴びせる（vituperate）』」という、現代の選挙運動や政治批評における完璧に自然な文脈です。\n\n【英語解説】\n'Vituperate' means to blame or insult someone in strong, harsh, and abusive language, fitting the candidate's hostile behavior.",
    "advice": {
      "mika": {
        "en": "Hi! The clue here is 'rather than discussing policy reforms'. Instead of clean debate, choosing to scream insults and attack an opponent's character is to 'vituperate' them. It describes very ugly political warfare!",
        "ja": "こんにちは！ここでの手がかりは「政策改革を議論するのではなく（rather than discussing policy reforms）」です。クリーンな討論を行う代わりに、対立相手の性格を攻撃し、罵詈雑言を叫ぶことを「罵倒する（vituperate）」と表現します。非常に醜い政治的闘争を描写しています！"
      },
      "haruka": {
        "en": "Hello everyone. The verb 'vituperate' highlights the absolute breakdown of constructive political dialogue. In essays analyzing modern polarized democracy, utilizing this sophisticated verb perfectly captures the nature of aggressive election campaigns.",
        "ja": "皆さんこんにちは。動詞 'vituperate' は、建設的な政治対話の完全な崩壊を浮き彫りにします。現代の極端に二極化した民主主義を分析するエッセイにおいて、この洗練された動詞を使用することで、攻撃的な選挙キャンペーンの本質を完璧に捉えることができます。"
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
