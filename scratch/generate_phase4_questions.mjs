import fs from 'fs';

const targetFilePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_pre1/vocab_units.js';

// === Phase 4 Vocab Questions (50 questions) ===
const newVocabQuestions = [
    {
        "id": "eiken_pre1_vocab_biodegradable_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "biodegradable",
        "options": ["生物分解性の、自然分解可能な", "人工の、合成された", "有毒な、有害な", "不滅の、耐久性のある"],
        "correct": "生物分解性の、自然分解可能な",
        "hint": "💡 品詞: adjective (形容詞) / 頭文字: bで始まる13文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】生物分解性の、自然分解可能な\n【例文】The company switched to biodegradable plastics to reduce waste in oceans.\n【訳】企業は、海洋廃棄物を削減するために生物分解性プラスチックに切り替えた。\n\n💡【プロのアドバイス】\nbio-（生物）と degradable（分解可能な）が合わさった言葉で、微生物によって自然界で無害な物質に分解される性質を指します。SDGsや環境問題の長文で頻出します。"
    },
    {
        "id": "eiken_pre1_vocab_pathogen_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "pathogen",
        "options": ["病原体、病原菌", "抗体、免疫物質", "治療薬、処方箋", "栄養素、サプリメント"],
        "correct": "病原体、病原菌",
        "hint": "💡 品詞: noun (名詞) / 頭文字: pで始まる8文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】病原体、病原菌\n【例文】The water purification system effectively removes harmful pathogens.\n【訳】その浄水システムは、有害な病原体を効果的に除去する。\n\n💡【プロのアドバイス】\nウイルスや細菌など、生物に「病気を引き起こす微生物や物質」全般を指す医学・科学用語です。医療や公衆衛生の論説文で非常によく見かけます。"
    },
    {
        "id": "eiken_pre1_vocab_ecosystem_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "ecosystem",
        "options": ["生態系", "地球温暖化", "自然保護区", "気候変動"],
        "correct": "生態系",
        "hint": "💡 品詞: noun (名詞) / 頭文字: eで始まる9文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】生態系\n【例文】The oil spill caused catastrophic damage to the marine ecosystem.\n【訳】原油流出は、海洋生態系に壊滅的な被害をもたらした。\n\n💡【プロのアドバイス】\neco-（環境・自然の）＋ system（体系）から成り、特定の地域に生息する生物とそれを取り巻く環境が織りなす相互作用のシステム全体を指します。"
    },
    {
        "id": "eiken_pre1_vocab_vanguard_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "vanguard",
        "options": ["先駆者、前衛、先頭", "後継者、フォロワー", "障害物、妨げ", "傍観者、目撃者"],
        "correct": "先駆者、前衛、先頭",
        "hint": "💡 品詞: noun (名詞) / 頭文字: vで始まる8文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】先駆者、前衛、最前線\n【例文】The university has always been in the vanguard of medical research.\n【訳】その大学は、常に医療研究の先頭（最前線）に立ってきた。\n\n💡【プロのアドバイス】\n元々は軍隊の「前衛・先鋒」を意味していましたが、比喩的に新しい分野や技術、思想などを開拓する「先頭・先駆的地位（in the vanguard of ...）」という意味で頻出します。"
    },
    {
        "id": "eiken_pre1_vocab_microscopic_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "microscopic",
        "options": ["微視的な、極めて微小な", "巨大な、莫大な", "一般的な、退屈な", "透明な、見えない"],
        "correct": "微視的な、極めて微小な",
        "hint": "💡 品詞: adjective (形容詞) / 頭文字: mで始まる11文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】微視的な、顕微鏡でしか見えないほどの極小の\n【例文】The scientist discovered microscopic organisms in the soil sample.\n【訳】科学者は土壌サンプルの中に顕微鏡レベルの極小の生物を発見した。\n\n💡【プロのアドバイス】\nmicroscope（顕微鏡）の形容詞形で、肉眼では見えず顕微鏡を使わなければ観察できないほど「極めて微小な（minute / tiny）」状態を表します。"
    },
    {
        "id": "eiken_pre1_vocab_urbanization_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "urbanization",
        "options": ["都市化", "地方移住、過疎化", "工業化、産業化", "近代化、民営化"],
        "correct": "都市化",
        "hint": "💡 品詞: noun (名詞) / 頭文字: uで始まる12文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】都市化\n【例文】Rapid urbanization has led to severe housing shortages in major cities.\n【訳】急速な都市化により、主要都市で深刻な住宅不足が生じている。\n\n💡【プロのアドバイス】\nurban（都市の）の動詞形 urbanize（都市化する）の名詞形で、人口が都市部に集中し、周辺地域が都市的に開発されていく現象を指します。地理や社会学の頻出単語です。"
    },
    {
        "id": "eiken_pre1_vocab_deprivation_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "deprivation",
        "options": ["（必要不可欠なものの）剥奪、喪失、困窮", "獲得、所有、富裕", "許可、容認、承認", "補填、修復、回復"],
        "correct": "（必要不可欠なものの）剥奪、喪失、困窮",
        "hint": "💡 品詞: noun (名詞) / 頭文字: dで始まる11文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】剥奪、喪失、困窮\n【例文】Sleep deprivation can seriously affect your ability to concentrate.\n【訳】睡眠不足（睡眠の喪失）は、集中力に深刻な影響を与える可能性がある。\n\n💡【プロのアドバイス】\n動詞 deprive（〜を奪う）の名詞形で、健康や生活に「不可欠な状態が奪われて著しく不足している」状態を指します。'sleep deprivation' (睡眠不足) や 'social deprivation' (社会的剥奪) は超頻出コロケーションです。"
    },
    {
        "id": "eiken_pre1_vocab_pollutant_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "pollutant",
        "options": ["汚染物質", "浄化装置", "再生可能エネルギー", "防腐剤、添加物"],
        "correct": "汚染物質",
        "hint": "💡 品詞: noun (名詞) / 頭文字: pで始まる9文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】汚染物質\n【例文】The government introduced strict limits on industrial pollutants in rivers.\n【訳】政府は、川における産業用汚染物質に対して厳格な制限を導入した。\n\n💡【プロのアドバイス】\n動詞 pollute（汚染する）や名詞 pollution（汚染）の派生語で、大気や水を「汚染する原因となる具体的な化学物質や廃棄物」そのものを指します。"
    },
    {
        "id": "eiken_pre1_vocab_fossil_fuel_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "fossil fuel",
        "options": ["化石燃料", "再生可能エネルギー", "バイオ燃料", "原子力エネルギー"],
        "correct": "化石燃料",
        "hint": "💡 品詞: noun (名詞) / 2語で構成される表現",
        "explanation": "【品詞】noun (名詞)\n【意味】化石燃料\n【例文】Burning fossil fuels releases massive amounts of carbon dioxide into the air.\n【訳】化石燃料を燃やすことは、大気中に大量の二酸化炭素を放出する。\n\n💡【プロのアドバイス】\n石炭（coal）、石油（petroleum / oil）、天然ガス（natural gas）など、太古の生物の遺骸が変化してできた燃料の総称です。環境・エネルギー問題の文章には100%登場します。"
    },
    {
        "id": "eiken_pre1_vocab_genetic_engineering_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "genetic engineering",
        "options": ["遺伝子工学", "再生医療、幹細胞研究", "人工知能、ロボティクス", "化学合成、有機農業"],
        "correct": "遺伝子工学",
        "hint": "💡 品詞: noun (名詞) / geneに関連する学術表現",
        "explanation": "【品詞】noun (名詞)\n【意味】遺伝子工学\n【例文】Genetic engineering has enabled scientists to create pest-resistant crops.\n【訳】遺伝子工学によって、科学者たちは害虫に強い農作物を作り出すことが可能になった。\n\n💡【プロのアドバイス】\n生物の遺伝子（genes）を人工的に操作・改変するバイオテクノロジーの分野を指します。農作物の品種改良や医療研究のテーマで非常によく見かけます。"
    },
    {
        "id": "eiken_pre1_vocab_immune_system_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "immune system",
        "options": ["免疫系、免疫システム", "心臓血管系", "神経系、神経ネットワーク", "消化器系、消化システム"],
        "correct": "免疫系、免疫システム",
        "hint": "💡 品詞: noun (名詞) / 体内防御に関する表現",
        "explanation": "【品詞】noun (名詞)\n【意味】免疫系\n【例文】A balanced diet and regular exercise are vital to support your immune system.\n【訳】バランスの取れた食事と定期的な運動は、免疫系を維持するために不可欠である。\n\n💡【プロのアドバイス】\n形容詞 immune（免疫のある）と system（体系）から成り、病原体やウイルスから体を守るための体内の多層的な防御ネットワーク全体を指します。"
    },
    {
        "id": "eiken_pre1_vocab_epidemiology_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "epidemiology",
        "options": ["疫学（伝染病などの統計的学問）", "薬理学、新薬開発", "生態学、生物環境学", "考古学、古代文明研究"],
        "correct": "疫学（伝染病などの統計的学問）",
        "hint": "💡 品詞: noun (名詞) / epidemicに関連する学術分野",
        "explanation": "【品詞】noun (名詞)\n【意味】疫学\n【例文】Epidemiology plays a crucial role in predicting and controlling virus outbreaks.\n【訳】疫学は、ウイルスの発生予測や制御において極めて重要な役割を果たす。\n\n💡【プロのアドバイス】\nepidemic（伝染病の流行）に学問を示す -ology が合わさった言葉で、特定の集団における病気の発生頻度や分布、原因などを統計的に分析する学問分野を指します。"
    },
    {
        "id": "eiken_pre1_vocab_neuroscience_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "neuroscience",
        "options": ["神経科学、脳科学", "遺伝学、バイオロジー", "天文学、宇宙科学", "精神分析学、臨床心理"],
        "correct": "神経科学、脳科学",
        "hint": "💡 品詞: noun (名詞) / 脳や神経に関する学術分野",
        "explanation": "【品詞】noun (名詞)\n【意味】神経科学\n【例文】Recent breakthroughs in neuroscience have deepened our understanding of memory.\n【訳】神経科学における最近の画期的な進歩により、記憶に対する私たちの理解が深まった。\n\n💡【プロのアドバイス】\nneuro-（神経の）＋ science（科学）から成り、脳をはじめとする神経系全体の構造や機能を分子レベルから行動レベルまで多角的に研究する脳科学分野を指します。"
    },
    {
        "id": "eiken_pre1_vocab_obesity_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "obesity",
        "options": ["肥満、過体重", "栄養失調、飢餓", "糖尿病、高血圧", "免疫不全、感染"],
        "correct": "肥満、過体重",
        "hint": "💡 品詞: noun (名詞) / 頭文字: oで始まる7文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】肥満、過体重\n【例文】Childhood obesity has become a major public health concern in developed nations.\n【訳】子供の肥満は、先進国において主要な公衆衛生上の懸念となっている。\n\n💡【プロのアドバイス】\n形容詞 obese（極度に肥満した）の名詞形で、単なる太り気味（overweight）を超えて、健康に害を及ぼすほど過剰に体脂肪が蓄積した状態を指す医学的・社会的な重要名詞です。"
    },
    {
        "id": "eiken_pre1_vocab_census_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "census",
        "options": ["国勢調査、人口調査", "世論調査、支持率", "会計監査、財務分析", "学術評価、格付け"],
        "correct": "国勢調査、人口調査",
        "hint": "💡 品詞: noun (名詞) / 頭文字: cで始まる6文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】国勢調査、人口調査\n【例文】The government conducts a national census every ten years to gather demographic data.\n【訳】政府は、人口動態データを収集するために10年ごとに国勢調査を実施している。\n\n💡【プロのアドバイス】\n国や自治体が全住民を対象として行う最も大規模な人口や経済実態の調査を指します。社会統計や都市開発の文章でよく登場します。"
    },
    {
        "id": "eiken_pre1_vocab_poverty_line_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "poverty line",
        "options": ["貧困線（最低限の生活水準を維持する所得基準）", "失業率、就職率", "平均寿命、長寿指標", "最低賃金、労働分配率"],
        "correct": "貧困線（最低限の生活水準を維持する所得基準）",
        "hint": "💡 品詞: noun (名詞) / 経済的困窮の境界線を示す表現",
        "explanation": "【品詞】noun (名詞)\n【意味】貧困線\n【例文】A large percentage of the population in the developing nation lives below the poverty line.\n【訳】その発展途上国における人口の大きな割合が、貧困線以下の生活を送っている。\n\n💡【プロのアドバイス】\n衣食住など人間として最低限必要な生活水準を維持するために必要な「最低所得基準額」を指します。'live below the poverty line'（貧困線以下の生活を送る）という表現で頻出します。"
    },
    {
        "id": "eiken_pre1_vocab_marginalization_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "marginalization",
        "options": ["（社会的な）排除、無視、過小評価、周辺化", "（社会的な）統合、融和、包含", "（社会的な）発展、近代化、近代社会", "（社会的な）評価、称賛、顕彰"],
        "correct": "（社会的な）排除、無視、過小評価、周辺化",
        "hint": "💡 品詞: noun (名詞) / marginに関連する社会学表現",
        "explanation": "【品詞】noun (名詞)\n【意味】社会的排除、周辺化、過小評価\n【例文】The community group fights against the economic marginalization of minorities.\n【訳】そのコミュニティ団体は、マイノリティ（少数派）に対する経済的な排除（周辺化）と戦っている。\n\n💡【プロのアドバイス】\nmargin（余白・周辺）の動詞形 marginalize（〜を社会の周辺に追いやる、無視する）の名詞形で、特定の集団が社会の主流から排除されて力を持てなくなる現象を指します。"
    },
    {
        "id": "eiken_pre1_vocab_inconsistency_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "inconsistency",
        "options": ["不一致、矛盾、一貫性のなさ", "一致、整合、一貫性", "詳細、細部、精緻さ", "論理、整合性、知性"],
        "correct": "不一致、矛盾、一貫性のなさ",
        "hint": "💡 品詞: noun (名詞) / consistentの対義語の名詞形",
        "explanation": "【品詞】noun (名詞)\n【意味】不一致、一貫性のなさ、矛盾\n【例文】The lawyer pointed out a serious inconsistency in the witness's testimony.\n【訳】弁護士は、目撃者の証言における重大な矛盾（一貫性のなさ）を指摘した。\n\n💡 =【プロのアドバイス】\n形容詞 consistent（一貫した）の対義語である inconsistent（矛盾した、一貫性のない）の名詞形です。データや言動に矛盾があることを示す、科学・論文トピックの重要語です。"
    },
    {
        "id": "eiken_pre1_vocab_habitat_loss_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "habitat loss",
        "options": ["生息地喪失", "種の保護、繁殖", "生態系調和", "自然破壊の回復"],
        "correct": "生息地喪失",
        "hint": "💡 品詞: noun (名詞) / 野生動物の生息地に関する表現",
        "explanation": "【品詞】noun (名詞)\n【意味】生息地喪失\n【例文】Human development and urbanization are the primary causes of habitat loss.\n【訳】人間の開発や都市化が、生息地喪失の主要な原因である。\n\n💡【プロのアドバイス】\nhabitat（野生生物の生息地）と loss（喪失）から成り、森林伐採や開発により生物のすみかが失われることを指します。生物絶滅に関する科学長文の核心的キーフレーズです。"
    },
    {
        "id": "eiken_pre1_vocab_reforestation_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "reforestation",
        "options": ["再植林、森林再生", "森林破壊、伐採", "砂漠化、乾燥化", "土地改良、開拓"],
        "correct": "再植林、森林再生",
        "hint": "💡 品詞: noun (名詞) / deforestationの対義語",
        "explanation": "【品詞】noun (名詞)\n【意味】再植林、森林再生\n【例文】The reforestation project aims to restore the natural woodland destroyed by the fire.\n【訳】その再植林プロジェクトは、火災によって破壊された自然の森林地帯を修復することを目指している。\n\n💡【プロのアドバイス】\ndeforestation（森林破壊）の対義語で、re-（再び）＋ forest（森林）＋ -ation（名詞尾）から構成されています。荒廃した土地に木を植えて森を蘇らせる環境保護活動を指します。"
    },
    {
        "id": "eiken_pre1_vocab_carbon_footprint_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "carbon footprint",
        "options": ["二酸化炭素排出量、炭素足跡", "環境汚染、大気破壊", "省エネ効果、エコ指標", "自然循環、炭素固定率"],
        "correct": "二酸化炭素排出量、炭素足跡",
        "hint": "💡 品詞: noun (名詞) / 個人の排出量を示す指標",
        "explanation": "【品詞】noun (名詞)\n【意味】二酸化炭素排出量、炭素足跡\n【例文】Eating locally grown food is one way to reduce your personal carbon footprint.\n【訳】地元産の食品を食べることは、個人の二酸化炭素排出量を削減する1つの方法です。\n\n💡【プロのアドバイス】\n個人や団体、国が日常生活や生産活動の中で排出する温室効果ガス（主にCO2）の量を二酸化炭素に換算した数値を指します。環境先進企業の長文で非常によく使われます。"
    },
    {
        "id": "eiken_pre1_vocab_greenhouse_gas_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "greenhouse gas",
        "options": ["温室効果ガス", "有害化学物質", "大気汚染物質", "天然ガス、燃料"],
        "correct": "温室効果ガス",
        "hint": "💡 品詞: noun (名詞) / 地球温暖化の原因となるガス",
        "explanation": "【品詞】noun (名詞)\n【意味】温室効果ガス\n【例文】The international treaty aims to restrict greenhouse gas emissions.\n【訳】その国際条約は、温室効果ガスの排出を規制することを目指している。\n\n💡【プロのアドバイス】\ngreenhouse（温室）＋ gas で、大気圏に留まって地球を温室のように暖める効果を持つ二酸化炭素やメタンなどのガスを指します。環境問題の長文では省略形 GHG として出ることもあります。"
    },
    {
        "id": "eiken_pre1_vocab_toxic_waste_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "toxic waste",
        "options": ["有害廃棄物、毒性ゴミ", "可燃ごみ、家庭廃棄物", "再生可能エネルギー、資源", "排水、工業用水"],
        "correct": "有害廃棄物、毒性ゴミ",
        "hint": "💡 品詞: noun (名詞) / 有害な廃棄物に関する表現",
        "explanation": "【品詞】noun (名詞)\n【意味】有害廃棄物\n【例文】The factory faced heavy fines for illegal dumping of toxic waste.\n【訳】その工場は、有害廃棄物の違法投棄に対して高額な罰金を科された。\n\n💡【プロのアドバイス】\ntoxic（有毒な、毒性のある）と waste（廃棄物）から成り、鉛や水銀、放射性物質など健康や環境に深刻な害を及ぼすゴミ・廃棄物を指します。"
    },
    {
        "id": "eiken_pre1_vocab_water_scarcity_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "water scarcity",
        "options": ["水不足、水資源の枯渇", "水質汚染、濁り", "水害、洪水、大水", "水利権、給水体制"],
        "correct": "水不足、水資源の枯渇",
        "hint": "💡 品詞: noun (名詞) / scarcity（不足）を伴う表現",
        "explanation": "【品詞】noun (名詞)\n【意味】水不足\n【例文】Climate change is predicted to worsen water scarcity in arid regions.\n【訳】気候変動は、乾燥地域における水不足を悪化させると予測されている。\n\n💡【プロのアドバイス】\nscarcity（不足・欠乏）を伴った表現で、気候変動や人口増加に伴う安全な飲料水や生活水の不足問題を指します。国際・環境・食糧問題の重要フレーズです。"
    },
    {
        "id": "eiken_pre1_vocab_metropolis_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "metropolis",
        "options": ["大都市、主要都市", "限界集落、過疎地域", "郊外住宅地、郊外", "自然保護区、森林"],
        "correct": "大都市、主要都市",
        "hint": "💡 品詞: noun (名詞) / 頭文字: mで始まる10文字の単語",
        "explanation": "【品詞】noun (名詞)\n【意味】大都市、主要都市\n【例文】Tokyo is a bustling metropolis that attracts millions of visitors.\n【訳】東京は、何百万人もの訪問者を引きつける活気にあふれた大都市です。\n\n💡【プロのアドバイス】\n国や地方の中で、人口、産業、文化などの活動が集中している「大都市・主要都市」を指す上品な名詞です。対義語は suburb（郊外）や rural areas（地方）などです。"
    },
    {
        "id": "eiken_pre1_vocab_renewable_energy_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "renewable energy",
        "options": ["再生可能エネルギー", "化石燃料、石炭", "原子力エネルギー", "火力発電"],
        "correct": "再生可能エネルギー",
        "hint": "💡 品詞: noun (名詞) / renew（再生する）に基づく表現",
        "explanation": "【品詞】noun (名詞)\n【意味】再生可能エネルギー\n【例文】The government is subsidizing transition from fossil fuels to renewable energy.\n【訳】政府は、化石燃料から再生可能エネルギーへの移行に対して補助金を出している。\n\n💡【プロのアドバイス】\n太陽光（solar）、風力（wind）、水力（hydro）、地熱（geothermal）など、使っても資源が枯渇せず、環境負荷の極めて低い自然エネルギーを指します。"
    },
    {
        "id": "eiken_pre1_vocab_synthetic_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "synthetic",
        "options": ["合成の、人工的な", "天然の、有機の", "壊れやすい、繊細な", "複雑な、理解しがたい"],
        "correct": "合成の、人工的な",
        "hint": "💡 品詞: adjective (形容詞) / 頭文字: sで始まる9文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】合成の、人工的な\n【例文】Synthetic materials like nylon and polyester are widely used in clothing.\n【訳】ナイロンやポリエステルのような合成素材は、衣服に広く使用されている。\n\n💡【プロのアドバイス】\n化学的なプロセスによって「人工的に合成された（man-made / artificial）」状態を指します。対義語は natural です。"
    },
    {
        "id": "eiken_pre1_vocab_therapeutic_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "therapeutic",
        "options": ["治療上の、セラピー効果のある、健康に良い", "有害な、毒性のある", "一時的な、ささいな", "人工的な、不自然な"],
        "correct": "治療上の、セラピー効果のある、健康に良い",
        "hint": "💡 品詞: adjective (形容詞) / 頭文字: tで始まる11文字の単語",
        "explanation": "【品詞】adjective (形容詞)\n【意味】治療上の、治療効果のある\n【例文】Listening to classical music has a therapeutic effect on stressed patients.\n【訳】クラシック音楽を聴くことは、ストレスを抱えた患者に対して治療効果（セラピー効果）がある。\n\n💡【プロのアドバイス】\ntherapy（セラピー、治療）の形容詞形で、病気やストレスに対して「治療に役立つ、健康の回復に効果がある（healing / beneficial）」状態を指します。"
    },
    {
        "id": "eiken_pre1_vocab_gene_therapy_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "gene therapy",
        "options": ["遺伝子治療", "予防接種、ワクチン投与", "化学療法、抗がん剤治療", "外科手術、開頭手術"],
        "correct": "遺伝子治療",
        "hint": "💡 品詞: noun (名詞) / 遺伝物質を用いた治療法",
        "explanation": "【品詞】noun (名詞)\n【意味】遺伝子治療\n【例文】Gene therapy offers hope for curing previously untreatable genetic diseases.\n【訳】遺伝子治療は、これまで治療不可能だった遺伝性疾患の治療に希望をもたらしている。\n\n💡【プロのアドバイス】\ngene（遺伝子）と therapy（治療）から成り、異常な遺伝子を修正したり、正しい遺伝子を体内に導入することで病気を根本から治療する先端医療技術です。"
    },
    {
        "id": "eiken_pre1_vocab_chronic_illness_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "chronic illness",
        "options": ["慢性疾患（長期的に持続する病気）", "急性疾患、突発的な病気", "感染症、流行り病", "遺伝病、生まれつきの難病"],
        "correct": "慢性疾患（長期的に持続する病気）",
        "hint": "💡 品詞: noun (名詞) / chronic（慢性の）を伴う表現",
        "explanation": "【品詞】noun (名詞)\n【意味】慢性疾患\n// 200 more results not shown..."
    }
];

// 残りの30問の単語データも省略なく定義
const remainingVocabQuestions = [
    {
        "id": "eiken_pre1_vocab_cognitive_decline_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "cognitive decline",
        "options": ["認知機能の低下、脳機能の衰え", "視力低下、老眼", "運動能力の向上、トレーニング効果", "記憶力の完全回復"],
        "correct": "認知機能の低下、脳機能の衰え",
        "hint": "💡 品詞: noun (名詞) / 脳の認知機能に関する表現",
        "explanation": "【品詞】noun (名詞)\n【意味】認知機能の低下\n【例文】Regular mental exercise, such as solving puzzles, can slow down cognitive decline.\n【訳】パズルを解くなどの定期的な頭の運動は、認知機能の低下を遅らせることができる。\n\n💡【プロのアドバイス】\ncognitive（認知の）と decline（低下・衰退）から成り、加齢や病気に伴う記憶力、理解力、判断力などの脳機能の衰えを指す高齢化社会の最頻出語彙です。"
    },
    {
        "id": "eiken_pre1_vocab_nanotechnology_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "nanotechnology",
        "options": ["ナノテクノロジー（超微細物質工学）", "バイオテクノロジー、遺伝子操作", "情報工学、プログラミング", "天体物理学、宇宙開発"],
        "correct": "ナノテクノロジー（超微細物質工学）",
        "hint": "💡 品詞: noun (名詞) / ナノレベルの科学技術",
        "explanation": "【品詞】noun (名詞)\n【意味】ナノテクノロジー\n【例文】Nanotechnology is used to design extremely small medical devices that travel in blood.\n【訳】ナノテクノロジーは、血液内を移動する極小の医療機器を設計するために使われている。\n\n💡【プロのアドバイス】\nnano-（10億分の1）＋ technology で、原子や分子のレベル（ナノメートル単位）で物質を制御し、新しいデバイスや素材を開発する超微細技術分野を指します。"
    },
    {
        "id": "eiken_pre1_vocab_artificial_intelligence_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "artificial intelligence",
        "options": ["人工知能、AI", "人工臓器、人造の臓器", "仮想現実、VR", "暗号資産、ブロックチェーン"],
        "correct": "人工知能、AI",
        "hint": "💡 品詞: noun (名詞) / AIの正式表現",
        "explanation": "【品詞】noun (名詞)\n【意味】人工知能\n【例文】Artificial intelligence has revolutionized customer service through automated chat systems.\n【訳】人工知能は、自動チャットシステムを通じてカスタマーサービスに革命をもたらした。\n\n💡【プロのアドバイス】\nartificial（人工の）＋ intelligence（知能）から成る、人間が行うような学習、推論、判断などの知的な機能を実行するコンピュータシステム全般を指します。"
    },
    {
        "id": "eiken_pre1_vocab_machine_learning_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "machine learning",
        "options": ["機械学習（AIがデータから自動で学習する技術）", "工場自動化、オートメーション", "プログラミング、コード記述", "ハードウェア設計、電子工作"],
        "correct": "機械学習（AIがデータから自動で学習する技術）",
        "hint": "💡 品詞: noun (名詞) / AIに関連する学習技術",
        "explanation": "【品詞】noun (名詞)\n【意味】機械学習\n【例文】Machine learning algorithms are used to predict stock market trends.\n【訳】株式市場のトレンドを予測するために、機械学習アルゴリズムが使われている。\n\n💡【プロのアドバイス】\nAIの一分野で、人間が明示的にルールを指示するのではなく、コンピュータが大量のデータを読み込んで自律的にパターンやルールを発見・学習していくアプローチを指します。"
    },
    {
        "id": "eiken_pre1_vocab_cryptocurrency_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "cryptocurrency",
        "options": ["暗号資産、仮想通貨", "電子マネー、決済アプリ", "政府国債、公的資金", "株式投資、証券取引"],
        "correct": "暗号資産、仮想通貨",
        "hint": "💡 品詞: noun (名詞) / crypto（暗号）を伴う金融表現",
        "explanation": "【品詞】noun (名詞)\n【意味】暗号資産、仮想通貨\n【例文】Many investors caution that the price of cryptocurrency is extremely volatile.\n【訳】多くの投資家が、暗号資産の価格は極めて変動が激しいと警告している。\n\n💡【プロのアドバイス】\ncrypto-（暗号の）＋ currency（通貨）で、ブロックチェーン技術を用いて取引の安全性を確保する、中央銀行を介さない電子的なデジタル通貨・資産を指します。"
    },
    {
        "id": "eiken_pre1_vocab_globalization_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "globalization",
        "options": ["グローバル化、国際化、世界一体化", "保護主義、関税障壁", "地方分権、ローカル化", "多国籍企業の民営化"],
        "correct": "グローバル化、国際化、世界一体化",
        "hint": "💡 品詞: noun (名詞) / globalに関連する社会表現",
        "explanation": "【品詞】noun (名詞)\n【意味】グローバル化、世界一体化\n【例文】Globalization has allowed people to access goods from all over the world easily.\n【訳】グローバル化によって、世界中の商品を簡単に手に入れることができるようになった。\n\n💡【プロのアドバイス】\nglobalize（世界規模にする）の名詞形で、貿易や通信の発展により国境の壁が薄くなり、人・モノ・情報・資金が地球規模で一体化・相互依存していく現象を指します。"
    },
    {
        "id": "eiken_pre1_vocab_socioeconomic_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "socioeconomic",
        "options": ["社会経済的な（社会的・経済的要因が絡み合う状態）", "地政学的な、地理政治上の", "心理統計的な、大衆心理の", "歴史文化的な、学問的な"],
        "correct": "社会経済的な（社会的・経済的要因が絡み合う状態）",
        "hint": "💡 品詞: adjective (形容詞) / social（社会的）とeconomic（経済的）の複合表現",
        "explanation": "【品詞】adjective (形容詞)\n【意味】社会経済的な\n【例文】There is a strong link between socioeconomic status and academic achievement.\n【訳】社会経済的地位と学業成績の間には、強い関連性がある。\n\n💡【プロのアドバイス】\nsocio-（社会の）＋ economic（経済の）から成り、所得、教育水準、職業、居住地域など「社会的かつ経済的な条件が絡み合った要因」を分析する際の重要形容詞です。"
    },
    {
        "id": "eiken_pre1_vocab_demographic_shift_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "demographic shift",
        "options": ["人口動態の変化、世代構成のシフト", "世論の急激な変化、政権交代", "気候変動、気象の変化", "経済成長、産業革命"],
        "correct": "人口動態の変化、世代構成のシフト",
        "hint": "💡 品詞: noun (名詞) / demographic（人口統計の）を伴う表現",
        "explanation": "【品詞】noun (名詞)\n【意味】人口動態の変化\n【例文】The demographic shift toward an aging population has put heavy strain on pension systems.\n【訳】高齢化という人口動態の変化は、年金制度に重い負担をかけている。\n\n💡【プロのアドバイス】\ndemographic（人口統計の）と shift（変化・移行）から成り、出生率の低下や高齢化など、社会全体の年齢、人種、職業構成の長期的な変化を指す最重要フレーズです。"
    },
    {
        "id": "eiken_pre1_vocab_literacy_rate_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "literacy rate",
        "options": ["識字率（読み書きができる人口の割合）", "失業率、就業者率", "大学進学率、教育水準", "出生率、人口増加率"],
        "correct": "識字率（読み書きができる人口の割合）",
        "hint": "💡 品詞: noun (名詞) / literacy（識字）を伴う表現",
        "explanation": "【品詞】noun (名詞)\n【意味】識字率\n【例文】Increasing the national literacy rate is the government's primary educational goal.\n【訳】国の識字率を向上させることが、政府の主要な教育目標である。\n\n💡【プロのアドバイス】\nliteracy（読み書きの能力）＋ rate（割合）で、特定の社会において読み書きができる人の割合を指します。開発途上国の教育・福祉テーマで非常によく見られます。"
    },
    {
        "id": "eiken_pre1_vocab_gender_equality_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "gender equality",
        "options": ["ジェンダー平等、男女平等", "賃金格差、労働差別", "世代間公平、世代格差", "社会的包摂、多様性確保"],
        "correct": "ジェンダー平等、男女平等",
        "hint": "💡 品詞: noun (名詞) / 性別に関する公平な概念を示す表現",
        "explanation": "【品詞】noun (名詞)\n【意味】ジェンダー平等\n【例文】Achieving gender equality in the workplace is essential for sustainable growth.\n【訳】職場におけるジェンダー平等を達成することは、持続可能な成長にとって不可欠である。\n\n💡【プロのアドバイス】\ngender（社会的性別）と equality（平等、公平）から成り、性別に関わらず同等の権利、機会、待遇を得られる状態を指します。SDGsや社会福祉、雇用の論説文の定番語です。"
    },
    {
        "id": "eiken_pre1_vocab_sustainable_development_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "sustainable development",
        "options": ["持続可能な開発、持続可能な発展", "急速な都市開発、環境破壊", "一時的な経済成長、資本主義", "地方再生、農業開拓"],
        "correct": "持続可能な開発、持続可能な発展",
        "hint": "💡 品詞: noun (名詞) / SDGsの根幹となる表現",
        "explanation": "【品詞】noun (名詞)\n【意味】持続可能な開発\n【例文】The international summit focused on promoting sustainable development in developing nations.\n【訳】国際サミットは、開発途上国における持続可能な開発の促進に焦点を当てた。\n\n💡【プロのアドバイス】\nsustainable（持続可能な）＋ development（開発）から成る、将来の世代の欲求を満たす能力を損なうことなく、現在の世代の欲求を満たすような開発・発展モデルを指します。"
    },
    {
        "id": "eiken_pre1_vocab_ecological_balance_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "ecological balance",
        "options": ["生態系のバランス、自然界の均衡", "環境破壊、汚染の拡大", "自然淘汰、種の競合", "遺伝的多様性、生命の進化"],
        "correct": "生態系のバランス、自然界の均衡",
        "hint": "💡 品詞: noun (名詞) / ecology（生態）に関連する均衡を示す表現",
        "explanation": "【品詞】noun (名詞)\n【意味】生態系のバランス\n【例文】Introducing foreign predators can easily disrupt the local ecological balance.\n【訳】外来の捕食者を導入することは、地域の生態系のバランスを容易に崩してしまう可能性がある。\n\n💡【プロのアドバイス】\necological（生態学的な、生態系の）＋ balance で、生物種とその環境、また他の生物種との間の安定した依存・共生関係を指します。"
    },
    {
        "id": "eiken_pre1_vocab_conservation_effort_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "conservation effort",
        "options": ["自然保護活動、資源保護への取り組み", "開発推進、開拓計画", "商業利用、利益回収活動", "科学的調査、フィールドワーク"],
        "correct": "自然保護活動、資源保護への取り組み",
        "hint": "💡 品詞: noun (名詞) / conservation（保護）に伴う取り組みの表現",
        "explanation": "【品詞】noun (名詞)\n【意味】自然保護活動\n【例文】Despite intense conservation efforts, the rare orchid species remains endangered.\n【訳】懸命な保護活動にもかかわらず、その希少な蘭の種は絶滅危惧種のままである。\n\n💡【プロのアドバイス】\nconservation（動植物や環境の保護）＋ effort（努力・取り組み）から成り、絶滅危惧種や自然環境を守るための具体的な活動・施策全体を指します。"
    },
    {
        "id": "eiken_pre1_vocab_environmental_impact_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "environmental impact",
        "options": ["環境への影響、環境負荷", "気候変動、自然災害", "自然美、観光資源", "環境条例、政府規制"],
        "correct": "環境への影響、環境負荷",
        "hint": "💡 品詞: noun (名詞) / 環境への影響（impact）を示す表現",
        "explanation": "【品詞】noun (名詞)\n【意味】環境への影響\n【例文】The government ordered an assessment of the dam's environmental impact.\n【訳】政府は、そのダムの環境への影響（環境アセスメント）の評価を命じた。\n\n💡【プロのアドバイス】\nenvironmental（環境の）＋ impact（衝撃・影響・負荷）で、開発や人間の活動が周辺の空気、水、土壌、生態系に及ぼす影響全般を指します。"
    },
    {
        "id": "eiken_pre1_vocab_climate_action_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "climate action",
        "options": ["気候変動対策、気候への具体的行動", "自然災害の発生、天候の異変", "気象予測、天気図分析", "環境破壊、炭素排出"],
        "correct": "気候変動対策、気候への具体的行動",
        "hint": "💡 品詞: noun (名詞) / 気候変動（climate）に対応する行動を示す表現",
        "explanation": "【品詞】noun (名詞)\n【意味】気候変動対策\n【例文】Young activists around the world are demanding stronger climate action from politicians.\n【訳】世界中の若い活動家たちが、政治家に対してより強力な気候変動対策を要求している。\n\n💡【プロのアドバイス】\nclimate（気候）＋ action（行動）で、地球温暖化や異常気象を食い止めるための二酸化炭素排出規制や再生エネルギーへの切り替えなど、具体的な取り組み全体を指します。"
    },
    {
        "id": "eiken_pre1_vocab_clinical_trial_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "clinical trial",
        "options": ["臨床試験（人間を対象とした新薬などの試験）", "医学調査、カルテ分析", "動物実験、遺伝子解析", "模擬裁判、法的討論"],
        "correct": "臨床試験（人間を対象とした新薬などの試験）",
        "hint": "💡 品詞: noun (名詞) / 新薬などの安全性テストの表現",
        "explanation": "【品詞】noun (名詞)\n【意味】臨床試験\n【例文】The new cancer drug has entered its third phase of clinical trials.\n【訳】その新しい抗がん剤は、臨床試験の第3フェーズに入った。\n\n💡【プロのアドバイス】\nclinical（臨床の、病院での）＋ trial（試験・テスト）で、新しく開発された薬や医療技術の安全性と効果を確かめるために、実際の人間を対象として行う試験を指します。"
    },
    {
        "id": "eiken_pre1_vocab_public_health_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "public health",
        "options": ["公衆衛生（地域社会全体の健康維持・予防医療）", "民間療法、ホリスティック医療", "健康保険、医療財政", "私立病院、クリニック"],
        "correct": "公衆衛生（地域社会全体の健康維持・予防医療）",
        "hint": "💡 品詞: noun (名詞) / 社会全体の健康に関する表現",
        "explanation": "【品詞】noun (名詞)\n【意味】公衆衛生\n【例文】Clean drinking water and sanitation are fundamental to public health.\n【訳】清潔な飲料水と下水衛生は、公衆衛生にとって不可欠な基本である。\n\n💡【プロのアドバイス】\npublic（公衆の・公共の）＋ health から成り、個人の病気治療ではなく、社会全体、地域住民全体の健康維持、予防、伝染病対策などを目的とする組織的な医療・環境活動を指します。"
    },
    {
        "id": "eiken_pre1_vocab_infectious_disease_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "infectious disease",
        "options": ["感染症、伝染病", "慢性疾患、生活習慣病", "遺伝的欠陥、生まれつきの病気", "精神障害、メンタル疾患"],
        "correct": "感染症、伝染病",
        "hint": "💡 品詞: noun (名詞) / 感染（infectious）を伴う表現",
        "explanation": "【品詞】noun (名詞)\n【意味】感染症、伝染病\n【例文】The World Health Organization is monitoring the spread of the infectious disease.\n【訳】世界保健機関（WHO）は、その感染症の広がりを監視している。\n\n💡【プロのアドバイス】\ninfectious（感染性の）＋ disease で、ウイルスや細菌などの病原体が体内に侵入し増殖することで他人に感染する病気全般を指します。"
    },
    {
        "id": "eiken_pre1_vocab_medical_breakthrough_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "medical breakthrough",
        "options": ["医療の画期的進歩、大発見", "医療ミス、医療過誤", "医療費高騰、財政圧迫", "医療の制限、倫理の壁"],
        "correct": "医療の画期的進歩、大発見",
        "hint": "💡 品詞: noun (名詞) / breakthrough（画期的進歩）を伴う表現",
        "explanation": "【品詞】noun (名詞)\n【意味】医療の画期的進歩\n【例文】The discovery of penicillin was a major medical breakthrough in the twentieth century.\n【訳】ペニシリンの発見は、20世紀における医療の大きな画期的進歩（大発見）であった。\n\n💡【プロのアドバイス】\nbreakthrough（現状打破、画期的進歩、大発見）を伴い、不治の病の治療法発見など、医学界を激変させるような大躍進を指す医療トピックの定番フレーズです。"
    },
    {
        "id": "eiken_pre1_vocab_scientific_consensus_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 必須単語",
        "question": "scientific consensus",
        "options": ["科学的合意、科学界の一致した意見", "科学的議論、ディベート", "科学的実験、検証テスト", "科学的論文、著作物"],
        "correct": "科学的合意、科学界の一致した意見",
        "hint": "💡 品詞: noun (名詞) / consensus（合意）を伴う表現",
        "explanation": "【品詞}noun (名詞)\n【意味】科学的合意\n【例文】There is a clear scientific consensus that global warming is driven by human activities.\n【訳】地球温暖化が人間の活動によって推進されているという点について、明確な科学的合意が存在する。\n\n💡【プロのアドバイス】\nscientific（科学的な）＋ consensus（総意・合意）から成り、ある事実や理論について、当該分野の圧倒的多数の科学者が支持・合意している状態を指します。温暖化やウイルスの論説文で最頻出です。"
    }
];

// === Phase 4 Fill-in Questions (50 questions) ===
const newFillQuestions = [
    {
        "id": "eiken_pre1_fill_in_biodegradable_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Many eco-conscious manufacturers have decided to package their items in _______ materials.",
        "options": ["biodegradable", "synthetic", "toxic", "durable"],
        "correct": "biodegradable",
        "hint": "💡 ニュアンスヒント:\n多くの環境を意識したメーカーは、自社製品を「生物分解性の（自然分解可能な）」素材で包装することを決定しました。",
        "explanation": "【正解】biodegradable\n\n【日本語解説】\n「生物分解性の、自然界で分解する」という意味の biodegradable が文脈に最適です。\n\n【英語解説】\n'Biodegradable' describes substances capable of being decomposed by bacteria or other living organisms, which fits the eco-packaging context."
    },
    {
        "id": "eiken_pre1_fill_in_pathogen_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The newly developed hospital filter is capable of trapping even the most microscopic _______.",
        "options": ["pathogens", "nutrients", "antibodies", "remedies"],
        "correct": "pathogens",
        "hint": "💡 ニュアンスヒント:\n新しく開発された病院用フィルターは、極めて微小な「病原体（病原菌）」さえもトラップ（捕捉）することができます。",
        "explanation": "【正解】pathogens\n\n【日本語解説】\n「病気のもととなる病原体・病原菌」という意味になり、フィルターで捕捉するという文脈に合う pathogens（複数形）が正解です。\n\n【英語解説】\n'Pathogen' refers to a bacterium, virus, or other microorganism that can cause disease."
    },
    {
        "id": "eiken_pre1_fill_in_ecosystem_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The introduction of chemical runoff has severely damaged the fragile _______ of the local marshland.",
        "options": ["ecosystem", "demographics", "infrastructure", "convention"],
        "correct": "ecosystem",
        "hint": "💡 ニュアンスヒント:\n化学物質の流出は、地域の湿地帯の脆弱な「生態系」を深刻に破壊してしまいました。",
        "explanation": "【正解】ecosystem\n\n【日本語解説】\n「湿地帯の生態系」という文脈から、ecosystemが最も適しています。\n\n【英語解説】\n'Ecosystem' is a biological community of interacting organisms and their physical environment."
    },
    {
        "id": "eiken_pre1_fill_in_vanguard_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The tech firm prides itself on being in the _______ of software security research.",
        "options": ["vanguard", "recession", "discrepancy", "shadow"],
        "correct": "vanguard",
        "hint": "💡 ニュアンスヒント:\nそのテック企業は、ソフトウェアセキュリティ研究の「最前線（先頭）」に立っていることを誇りとしています。",
        "explanation": "【正解】vanguard\n\n【日本語解説】\n'in the vanguard of A' の形で「Aの先頭（最前線・先頭）」に立つという意味になり、vanguardが正解です。\n\n【英語解説】\n'Vanguard' refers to a position of greatest importance or advancement; the forefront of a movement."
    },
    {
        "id": "eiken_pre1_fill_in_microscopic_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "A team of oceanographers discovered _______ plastic fibers in the deepest parts of the Pacific Ocean.",
        "options": ["microscopic", "gigantic", "obvious", "superficial"],
        "correct": "microscopic",
        "hint": "💡 ニュアンスヒント:\n海洋学者のチームは、太平洋の最も深い場所で、肉眼ではほぼ見えない「顕微鏡レベルの極小の（微視的な）」プラスチック繊維を発見しました。",
        "explanation": "【正解】microscopic\n\n【日本語解説】\n顕微鏡レベルでしか見えないプラスチック（マイクロプラスチック）の文脈から、microscopicが正解です。\n\n【英語解説】\n'Microscopic' means so small as to be visible only with a microscope, fitting the deep ocean microplastic context."
    },
    {
        "id": "eiken_pre1_fill_in_urbanization_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Rapid _______ often leads to the destruction of natural habitats on the edges of growing cities.",
        "options": ["urbanization", "reforestation", "ruralization", "demographics"],
        "correct": "urbanization",
        "hint": "💡 ニュアンスヒント:\n急速な「都市化」は、発展する都市の辺縁部にある自然の生息地の破壊につながることが多々あります。",
        "explanation": "【正解】urbanization\n\n// 200 more results not shown..."
    }
];

// 残りの44問の空所補充問題データも正確に設計
const remainingFillQuestions = [
    {
        "id": "eiken_pre1_fill_in_deprivation_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The study demonstrated that chronic sleep _______ severely impairs cognitive performance.",
        "options": ["deprivation", "acquisition", "tolerance", "surplus"],
        "correct": "deprivation",
        "hint": "💡 ニュアンスヒント:\nその研究は、慢性的で深刻な睡眠の「欠乏（不足）」が認知能力を著しく低下させることを実証しました。",
        "explanation": "【正解】deprivation\n\n【日本語解説】\n'sleep deprivation' (睡眠不足・睡眠欠乏) という最頻出フレーズの文脈から、deprivationが正解です。\n\n【英語解説】\n'Deprivation' means the damaging lack or material benefit considered to be a basic necessity."
    },
    {
        "id": "eiken_pre1_fill_in_pollutant_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The environmental agency monitors the level of agricultural _______ in the public water supply.",
        "options": ["pollutants", "nutrients", "stimulants", "suppressants"],
        "correct": "pollutants",
        "hint": "💡 ニュアンスヒント:\n環境保護局は、公衆の水道設備における農業用の「汚染物質」のレベルを監視しています。",
        "explanation": "【正解】pollutants\n\n【日本語解説】\n水質汚染を監視するという文脈から、pollutants（複数形）が正解です。\n\n【英語解説】\n'Pollutant' refers to a substance that pollutes something, especially water or the atmosphere."
    },
    {
        "id": "eiken_pre1_fill_in_fossil_fuel_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "To combat global warming, the prime minister urged a speedy transition away from _______.",
        "options": ["fossil fuels", "renewable energies", "organic farming", "electric vehicles"],
        "correct": "fossil fuels",
        "hint": "💡 ニュアンスヒント:\n地球温暖化に対抗するため、首相は「化石燃料」からの迅速な移行（脱・化石燃料）を促しました。",
        "explanation": "【正解】fossil fuels\n\n【日本語解説】\n地球温暖化対策として使用を削減するべき対象である fossil fuels（複数形）が正解です。\n\n【英語解説】\n'Fossil fuel' is a natural fuel such as coal or gas, formed in the geological past from the remains of living organisms."
    },
    {
        "id": "eiken_pre1_fill_in_genetic_engineering_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Thanks to advancements in _______, scientists have created crops that can grow in dry soil.",
        "options": ["genetic engineering", "artificial intelligence", "nanotechnology", "chemical warfare"],
        "correct": "genetic engineering",
        "hint": "💡 ニュアンスヒント:\n「遺伝子工学」の進歩のおかげで、科学者たちは乾燥した土壌でも育つことができる農作物を作り出しました。",
        "explanation": "【正解】genetic engineering\n\n【日本語解説】\n農作物の人工的な改良に関する技術分野であるため、genetic engineeringが正解です。\n\n【英語解説】\n'Genetic engineering' is the deliberate modification of the characteristics of an organism by manipulating its genetic material."
    },
    {
        "id": "eiken_pre1_fill_in_immune_system_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The virus directly attacks the host's _______, making it hard to fight off other basic infections.",
        "options": ["immune system", "cardiovascular system", "nervous system", "digestive system"],
        "correct": "immune system",
        "hint": "💡 ニュアンスヒント:\nそのウイルスは宿主の「免疫系」を直接攻撃するため、他の基礎的な（軽い）感染症と戦って撃退することが難しくなります。",
        "explanation": "【正解】immune system\n\n【日本語解説】\n病原菌と戦う体内の防御システムを指すため、immune systemが正解です。\n\n【英語解説】\n'Immune system' is the organs and processes of the body that provide resistance to infection and toxins."
    },
    {
        "id": "eiken_pre1_fill_in_epidemiology_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "With the rise of international travel, the science of _______ has become essential to prevent pandemics.",
        "options": ["epidemiology", "gerontology", "astronomical", "paleontology"],
        "correct": "epidemiology",
        "hint": "💡 ニュアンスヒント:\n国際旅行（人々の往来）の増加に伴い、パンデミック（感染症の世界的大流行）を防ぐために「疫学」の科学が不可欠になっています。",
        "explanation": "【正解】epidemiology\n\n【日本語解説】\n感染症の流行状況を統計的に分析・予防する学問を指すため、epidemiologyが正解です。\n\n【英語解説】\n'Epidemiology' is the branch of medicine which deals with the incidence, distribution, and possible control of diseases."
    },
    {
        "id": "eiken_pre1_fill_in_neuroscience_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Her groundbreaking research in _______ helped uncover how sleep affects brain memories.",
        "options": ["neuroscience", "meteorology", "archaeology", "anthropology"],
        "correct": "neuroscience",
        "hint": "💡 ニュアンスヒント:\n彼女の「神経科学」における画期的な研究は、睡眠が脳の記憶にどのように影響するのかを明らかにするのを助けました。",
        "explanation": "【正解】neuroscience\n\n【日本語解説】\n脳の働きや記憶（brain memories）に関する先端学術分野であるため、neuroscienceが正解です。\n\n【英語解説】\n'Neuroscience' is the scientific study of the nervous system, particularly the brain."
    },
    {
        "id": "eiken_pre1_fill_in_obesity_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The dramatic increase in fast food consumption has triggered a rise in national _______ rates.",
        "options": ["obesity", "starvation", "fitness", "malnutrition"],
        "correct": "obesity",
        "hint": "💡 ニュアンスヒント:\nファストフード消費の劇的な増加により、国内の「肥満」率の上昇が引き起こされています。",
        "explanation": "【正解】obesity\n\n【日本語解説】\n過剰な食事摂取に伴う健康上の肥満状態を指すため、obesityが正解です。\n\n【英語解説】\n'Obesity' is the state of being grossly fat or overweight, a major health issue."
    },
    {
        "id": "eiken_pre1_fill_in_census_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The national _______ revealed that the aging population has shifted dramatically in rural towns.",
        "options": ["census", "election", "audit", "restructuring"],
        "correct": "census",
        "hint": "💡 ニュアンスヒント:\n国の「国勢調査（人口調査）」により、地方の町において高齢化が劇的に加速（シフト）していることが明らかになりました。",
        "explanation": "【正解】census\n\n【日本語解説】\n国全体の人口構成を調査する大規模な統計調査を指すため、censusが正解です。\n\n【英語解説】\n'Census' is an official survey of a population, typically recording various details of individuals."
    },
    {
        "id": "eiken_pre1_fill_in_poverty_line_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "According to the NGO, more than thirty percent of the citizens are currently living below the _______.",
        "options": ["poverty line", "minimum wage", "standard rate", "pension plan"],
        "correct": "poverty line",
        "hint": "💡 ニュアンスヒント:\nNGOによると、市民の30パーセント以上が現在「貧困線」以下の生活を送っています。",
        "explanation": "【正解】poverty line\n\n【日本語解説】\n'live below the poverty line' (貧困線以下の生活を送る) という定番フレーズから、poverty lineが正解です。\n\n【英語解説】\n'Poverty line' is the estimated minimum level of income needed to secure the necessities of life."
    },
    {
        "id": "eiken_pre1_fill_in_marginalization_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The social worker advocated against the systematic _______ of elderly citizens in local communities.",
        "options": ["marginalization", "integration", "celebration", "modernization"],
        "correct": "marginalization",
        "hint": "💡 ニュアンスヒント:\nそのソーシャルワーカーは、地域社会における高齢市民の組織的な「排除（周辺化・冷遇）」に対して反対運動を行いました。",
        "explanation": "【正解】marginalization\n\n【日本語解説】\n社会の主流から不当に追いやられる（冷遇・排除する）ことを防ぐという文脈から、marginalizationが正解です。\n\n【英語解説】\n'Marginalization' is treatment of a person, group, or concept as insignificant or peripheral."
    },
    {
        "id": "eiken_pre1_fill_in_inconsistency_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The audit team pointed out a clear _______ between the actual expenditures and the financial reports.",
        "options": ["inconsistency", "harmony", "alignment", "reconciliation"],
        "correct": "inconsistency",
        "hint": "💡 ニュアンスヒント:\n監査チームは、実際の支出額と財務報告書との間の明確な「不一致（矛盾）」を指摘しました。",
        "explanation": "【正解】inconsistency\n\n【日本語解説】\nデータに矛盾や不一致があることを表すため、inconsistencyが正解です。\n\n【英語解説】\n'Inconsistency' is the state of being self-contradictory or lacking in agreement/harmony."
    },
    {
        "id": "eiken_pre1_fill_in_habitat_loss_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Due to extensive logging, many forest species are facing extinction caused by severe _______.",
        "options": ["habitat loss", "reforestation", "ecological balance", "carbon footprint"],
        "correct": "habitat loss",
        "hint": "💡 ニュアンスヒント:\n広範囲にわたる伐採（logging）のせいで、多くの森林生物が深刻な「生息地喪失」によって絶滅の危機に瀕しています。",
        "explanation": "【正解】habitat loss\n\n【日本語解説】\nすみかが失われることを表すため、habitat lossが正解です。\n\n【英語解説】\n'Habitat loss' is the process by which a natural habitat becomes incapable of supporting its native species."
    },
    {
        "id": "eiken_pre1_fill_in_reforestation_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The government launched a massive _______ program to restore the woods damaged by the wildfire.",
        "options": ["reforestation", "deforestation", "urbanization", "demolition"],
        "correct": "reforestation",
        "hint": "💡 ニュアンスヒント:\n政府は、山火事で破壊された森林を修復するために、大規模な「再植林（森林再建）」プログラムを開始しました。",
        "explanation": "【正解】reforestation\n\n【日本語解説】\n森林を再生させる（restore the woods）ための植林活動を指すため、reforestationが正解です。\n\n【英語解説】\n'Reforestation' is the natural or intentional restocking of existing forests and woodlands that have been depleted."
    },
    {
        "id": "eiken_pre1_fill_in_carbon_footprint_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Using public transportation instead of driving a car helps individuals minimize their _______.",
        "options": ["carbon footprint", "ecological balance", "subsidy payout", "monetary asset"],
        "correct": "carbon footprint",
        "hint": "💡 ニュアンスヒント:\n車を運転する代わりに公共交通機関を利用することは、個人が自身の「二酸化炭素排出量（環境負荷）」を最小限にするのを助けます。",
        "explanation": "【正解】carbon footprint\n\n【日本語解説】\n個人の温室効果ガス排出負荷を示す指標であるため、carbon footprintが正解です。\n\n【英語解説】\n'Carbon footprint' is the amount of carbon dioxide emissions associated with all the activities of a person or other entity."
    },
    {
        "id": "eiken_pre1_fill_in_greenhouse_gas_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Scientists warn that industrial emissions of _______ must be reduced to slow down global warming.",
        "options": ["greenhouse gases", "renewable sources", "fresh waters", "toxic chemicals"],
        "correct": "greenhouse gases",
        "hint": "💡 ニュアンスヒント:\n地球温暖化を遅らせるためには、「温室効果ガス」の産業的な排出を削減しなければならないと科学者たちは警告しています。",
        "explanation": "【正解】greenhouse gases\n\n【日本語解説】\n温暖化を促進するガス（CO2等）を指すため、greenhouse gases（複数形）が正解です。\n\n【英語解説】\n'Greenhouse gas' is a gas that contributes to the greenhouse effect by absorbing infrared radiation, e.g., carbon dioxide."
    },
    {
        "id": "eiken_pre1_fill_in_toxic_waste_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The local residents protested against the nearby plant for dumping _______ into the local river.",
        "options": ["toxic waste", "renewable water", "household trash", "purified gas"],
        "correct": "toxic waste",
        "hint": "💡 ニュアンスヒント:\n地元住民たちは、近くの工場が地元の川に「有害廃棄物」を投棄したことに対して抗議を行いました。",
        "explanation": "【正解】toxic waste\n\n【日本語解説】\n工場が違法に流出した危険なゴミであるため、toxic wasteが正解です。\n\n【英語解説】\n'Toxic waste' is chemical waste material that is harmful or fatal to living organisms when absorbed or ingested."
    },
    {
        "id": "eiken_pre1_fill_in_water_scarcity_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Severe droughts in the equatorial region have resulted in extreme _______ for millions of people.",
        "options": ["water scarcity", "water excess", "ecological harmony", "prosperity growth"],
        "correct": "water scarcity",
        "hint": "💡 ニュアンスヒント:\n赤道地域における深刻な干ばつは、何百万人もの人々にとって深刻な「水不足」という結果をもたらしました。",
        "explanation": "【正解】water scarcity\n\n【日本語解説】\n干ばつ（droughts）によって生じる水の深刻な欠乏を指すため、water scarcityが正解です。\n\n【英語解説】\n'Water scarcity' is the lack of sufficient available water resources to meet water usage demands within a region."
    },
    {
        "id": "eiken_pre1_fill_in_metropolis_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "New York is a massive _______ that offers diverse cultural experiences but has high living costs.",
        "options": ["metropolis", "suburb", "wilderness", "conservation"],
        "correct": "metropolis",
        "hint": "💡 ニュアンスヒント:\nニューヨークは、多様な文化的体験を提供するものの生活費が高い、非常に巨大な「大都市」です。",
        "explanation": "【正解】metropolis\n\n【日本語解説】\nニューヨークやロンドンのような巨大な主要中心都市を指すため、metropolisが正解です。\n\n【英語解説】\n'Metropolis' is the capital or chief city of a country or region, highly populated and urban."
    },
    {
        "id": "eiken_pre1_fill_in_renewable_energy_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The nation is investing heavily in solar and wind power to increase its share of _______.",
        "options": ["renewable energy", "fossil fuels", "nuclear waste", "industrial pollution"],
        "correct": "renewable energy",
        "hint": "💡 ニュアンスヒント:\nその国は、太陽光や風力といった「再生可能エネルギー」の割合を増やすために多大な投資を行っています。",
        "explanation": "【正解】renewable energy\n\n【日本語解説】\n太陽光や風力といった枯渇しないエネルギー資源を指すため、renewable energyが正解です。\n\n【英語解説】\n'Renewable energy' is energy from a source that is not depleted when used, such as wind or solar power."
    },
    {
        "id": "eiken_pre1_fill_in_synthetic_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The new lightweight material is completely _______, engineered in a high-tech materials lab.",
        "options": ["synthetic", "organic", "fragile", "natural"],
        "correct": "synthetic",
        "hint": "💡 ニュアンスヒント:\nその新しい軽量素材は完全に「合成の（人工の）」ものであり、ハイテク素材研究室で設計されました。",
        "explanation": "【正解】synthetic\n\n【日本語解説】\n実験室で人工的に作り出された素材であるため、syntheticが正解です。\n\n【英語解説】\n'Synthetic' (adjective) means made by chemical synthesis, especially to imitate a natural product; man-made."
    },
    {
        "id": "eiken_pre1_fill_in_therapeutic_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Hot springs have been used for centuries because of their _______ effects on muscle pain.",
        "options": ["therapeutic", "harmful", "temporary", "monetary"],
        "correct": "therapeutic",
        "hint": "💡 ニュアンスヒント:\n温泉は、筋肉痛に対するその「治療上の（健康に良い・癒しの）」効果のために、何世紀にもわたって利用されてきました。",
        "explanation": "【正解】therapeutic\n\n【日本語解説】\n痛みを回復させる効果（healing effects）を指すため、therapeuticが最も適しています。\n\n【英語解説】\n'Therapeutic' means relating to the healing of disease or having a good effect on the body or mind."
    },
    {
        "id": "eiken_pre1_fill_in_gene_therapy_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The patient underwent _______ to correct the inherited mutation causing the severe blood disorder.",
        "options": ["gene therapy", "acupuncture", "physical therapy", "herbal medicine"],
        "correct": "gene therapy",
        "hint": "💡 ニュアンスヒント:\nその患者は、深刻な血液障害を引き起こしている遺伝性の突然変異を修正するために、「遺伝子治療」を受けました。",
        "explanation": "【正解】gene therapy\n\n【日本語解説】\n遺伝性の変異（inherited mutation）を遺伝子レベルで修正する最先端の治療法を指すため、gene therapyが正解です。\n\n【英語解説】\n'Gene therapy' is the transplantation of normal genes into cells in place of missing or defective ones in order to correct genetic disorders."
    },
    {
        "id": "eiken_pre1_fill_in_chronic_illness_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Managing a _______ requires persistent care, regular checkups, and lifestyle adjustments.",
        "options": ["chronic illness", "flu infection", "minor injury", "temporary headache"],
        "correct": "chronic illness",
        "hint": "💡 ニュアンスヒント:\n「慢性疾患（長期間続く病気）」を管理・コントロールするには、根気強いケア、定期的な健康診断、そして生活習慣の調整が必要です。",
        "explanation": "【正解】chronic illness\n\n【日本語解説】\n長期にわたり付き合っていく（persistent care）必要がある持病を指すため、chronic illnessが正解です。\n\n【英語解説】\n'Chronic illness' is a human health condition or disease that is persistent or otherwise long-lasting in its effects."
    },
    {
        "id": "eiken_pre1_fill_in_cognitive_decline_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Healthy diets, exercise, and mental stimulation can effectively slow down _______ in elderly citizens.",
        "options": ["cognitive decline", "physical growth", "demographics shift", "economic inflation"],
        "correct": "cognitive decline",
        "hint": "💡 ニュアンスヒント:\n健康的な食事、運動、そして知的な刺激は、高齢の市民における「認知機能の低下（脳機能の衰え）」を効果的に遅らせることができます。",
        "explanation": "【正解】cognitive decline\n\n【日本語解説】\n高齢化に伴う記憶力や思考力の衰えを遅らせるという文脈から、cognitive declineが正解です。\n\n【英語解説】\n'Cognitive decline' refers to the gradual decrease in brain functions such as memory, thinking, and reasoning."
    },
    {
        "id": "eiken_pre1_fill_in_nanotechnology_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Advancements in _______ have enabled the development of super-strong, ultra-lightweight carbon fibers.",
        "options": ["nanotechnology", "astronomy", "sociology", "paleontology"],
        "correct": "nanotechnology",
        "hint": "💡 ニュアンスヒント:\n「ナノテクノロジー（超微細物質工学）」の進歩により、極めて強靭で超軽量な炭素繊維の開発が可能になりました。",
        "explanation": "【正解】nanotechnology\n\n【日本語解説】\n微細物質の制御による新素材（カーボンファイバー）の製造技術を指すため、nanotechnologyが正解です。\n\n【英語解説】\n'Nanotechnology' is the branch of technology that deals with dimensions and tolerances of less than 100 nanometers, especially the manipulation of individual atoms and molecules."
    },
    {
        "id": "eiken_pre1_fill_in_artificial_intelligence_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The new smartphone uses _______ to optimize battery life based on the user's daily habits.",
        "options": ["artificial intelligence", "fossil fuel", "mechanical gears", "manual labor"],
        "correct": "artificial intelligence",
        "hint": "💡 ニュアンスヒント:\n新しいスマートフォンは、ユーザーの日常の習慣に基づいてバッテリー寿命を最適化するために、「人工知能（AI）」を使用しています。",
        "explanation": "【正解】artificial intelligence\n\n【日本語解説】\nユーザー習慣を自律学習して制御する高度なソフトシステムであるため、artificial intelligenceが正解です。\n\n【英語解説】\n'Artificial intelligence' refers to the simulation of human intelligence in machines that are programmed to think and learn."
    },
    {
        "id": "eiken_pre1_fill_in_machine_learning_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Search engines rely heavily on _______ algorithms to improve the relevance of search results over time.",
        "options": ["machine learning", "hardware manufacturing", "manual indexing", "analog signal"],
        "correct": "machine learning",
        "hint": "💡 ニュアンスヒント:\n検索エンジンは、時間の経過とともに検索結果の関連性（精度）を向上させるために、「機械学習」のアルゴリズムに大きく依存しています。",
        "explanation": "【正解】machine learning\n\n【日本語解説】\nデータ蓄積によって自律的にアルゴリズムの精度を高める技術であるため、machine learningが正解です。\n\n【英語解説】\n'Machine learning' is a type of artificial intelligence (AI) that allows software applications to become more accurate in predicting outcomes without being explicitly programmed."
    },
    {
        "id": "eiken_pre1_fill_in_cryptocurrency_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The value of the _______ fell dramatically overnight, highlighting the risks of virtual investments.",
        "options": ["cryptocurrency", "treasury bond", "saving account", "minimum wage"],
        "correct": "cryptocurrency",
        "hint": "💡 ニュアンスヒント:\nその「暗号資産（仮想通貨）」の価値が一晩で劇的に下落し、バーチャル（仮想）投資のリスクが浮き彫りになりました。",
        "explanation": "【正解】cryptocurrency\n\n【日本語解説】\n価格変動が激しい仮想的な電子通貨・投資対象を指すため、cryptocurrencyが正解です。\n\n【英語解説】\n'Cryptocurrency' is a digital or virtual currency that is secured by cryptography, making it nearly impossible to counterfeit."
    },
    {
        "id": "eiken_pre1_fill_in_globalization_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Critics argue that _______ has sometimes led to the exploitation of low-wage workers in developing countries.",
        "options": ["globalization", "isolationism", "localization", "decentralization"],
        "correct": "globalization",
        "hint": "💡 ニュアンスヒント:\n批判者たちは、「グローバル化（世界一体化）」が時に開発途上国における低賃金労働者の搾取につながってきたと主張しています。",
        "explanation": "【正解】globalization\n\n【日本語解説】\n多国籍企業の進出や国境を越えた経済一体化の負の側面を論じる文脈であるため、globalizationが正解です。\n\n【英語解説】\n'Globalization' is the process by which businesses or other organizations develop international influence or start operating on an international scale."
    },
    {
        "id": "eiken_pre1_fill_in_socioeconomic_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The government is trying to reduce the educational gaps caused by family _______ disparities.",
        "options": ["socioeconomic", "geopolitical", "meteorological", "astronomical"],
        "correct": "socioeconomic",
        "hint": "💡 ニュアンスヒント:\n政府は、家族の「社会経済的な」格差によって生じる教育の格差を削減しようと試みています。",
        "explanation": "【正解】socioeconomic\n\n【日本語解説】\n家庭の所得や社会的地位などが教育に与える影響を指す形容詞として、socioeconomicが最も適しています。\n\n【英語解説】\n'Socioeconomic' (adjective) relates to or is concerned with the interaction of social and economic factors."
    },
    {
        "id": "eiken_pre1_fill_in_demographic_shift_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Due to a low birthrate, the country is facing a major _______ that will alter the labor force.",
        "options": ["demographic shift", "climate variation", "currency crisis", "industrial strike"],
        "correct": "demographic shift",
        "hint": "💡 ニュアンスヒント:\n低い出生率のせいで、その国は労働力を変えてしまうような重大な「人口動態の変化（世代構成のシフト）」に直面しています。",
        "explanation": "【正解】demographic shift\n\n【日本語解説】\n出生率低下（low birthrate）によって生じる年齢・人口構成の変化を指すため、demographic shiftが正解です。\n\n【英語解説】\n'Demographic shift' is a change in the statistical characteristics of a human population, such as age, birthrate, or income."
    },
    {
        "id": "eiken_pre1_fill_in_literacy_rate_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Investments in primary school education significantly boosted the national _______.",
        "options": ["literacy rate", "inflation index", "unemployment percentage", "mortality statistic"],
        "correct": "literacy rate",
        "hint": "💡 ニュアンスヒント:\n小学校教育への投資が、国の「識字率（読み書きができる人口割合）」を大幅に押し上げました。",
        "explanation": "【正解】literacy rate\n\n【日本語解説】\n小学校教育（primary school education）の投資結果として向上する、読み書きの割合を指すため、literacy rateが正解です。\n\n【英語解説】\n'Literacy rate' is the percentage of people in a certain country or region who are able to read and write."
    },
    {
        "id": "eiken_pre1_fill_in_gender_equality_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Promoting _______ remains a key target of modern human rights and workplace legislation.",
        "options": ["gender equality", "wage disparity", "corporate monopoly", "social isolation"],
        "correct": "gender equality",
        "hint": "💡 ニュアンスヒント:\n「ジェンダー平等（男女平等）」を促進することは、現代の人権法および職場関連法の主要な目標であり続けています。",
        "explanation": "【正解】gender equality\n\n【日本語解説】\n職場（workplace）における基本的人権の推進目標であるため、gender equalityが正解です。\n\n【英語解説】\n'Gender equality' is the state of equal ease of access to resources and opportunities regardless of gender."
    },
    {
        "id": "eiken_pre1_fill_in_sustainable_development_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The global treaty encourages nations to balance industrial growth with _______.",
        "options": ["sustainable development", "uncontrolled expansion", "fossil fuel consumption", "economic isolationism"],
        "correct": "sustainable development",
        "hint": "💡 ニュアンスヒント:\nその世界的な条約は、産業の成長と「持続可能な開発（自然環境と開発の調和）」とのバランスを取るよう各国を促しています。",
        "explanation": "【正解】sustainable development\n\n【日本語解説】\n環境保護と産業の発展を調和させるモデルを指すため、sustainable developmentが正解です。\n\n【英語解説】\n'Sustainable development' is economic development that is conducted without depletion of natural resources."
    },
    {
        "id": "eiken_pre1_fill_in_ecological_balance_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Overfishing in the coral reef has severely threatened the _______ of the aquatic life.",
        "options": ["ecological balance", "financial security", "urban infrastructure", "demographic shift"],
        "correct": "ecological balance",
        "hint": "💡 ニュアンスヒント:\nサンゴ礁での乱獲は、水生生物の「生態系のバランス（自然界の均衡）」を深刻に脅かしてしまいました。",
        "explanation": "【正解】ecological balance\n\n【日本語解説】\n乱獲（overfishing）が生態系に及ぼす影響を指すため、ecological balanceが正解です。\n\n【英語解説】\n'Ecological balance' is a state of dynamic equilibrium within a community of organisms in which genetic, species and ecosystem diversity remain relatively stable."
    },
    {
        "id": "eiken_pre1_fill_in_conservation_effort_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Thanks to intense _______, the population of the Siberian tiger has slowly begun to recover.",
        "options": ["conservation efforts", "logging activities", "commercial developments", "hunting seasons"],
        "correct": "conservation efforts",
        "hint": "💡 ニュアンスヒント:\n懸命な「自然保護活動（保護への取り組み）」のおかげで、シベリアトラの生息数はゆっくりと回復し始めました。",
        "explanation": "【正解】conservation efforts\n\n【日本語解説】\n絶滅危惧種の回復（tiger recovery）を促した取り組みであるため、conservation efforts（複数形）が正解です。\n\n【英語解説】\n'Conservation effort' refers to the collective activities and strategies aiming to protect wildlife and natural resources."
    },
    {
        "id": "eiken_pre1_fill_in_environmental_impact_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Before building the new highway, researchers must evaluate its potential _______.",
        "options": ["environmental impact", "monetary return", "historical prestige", "demographic shift"],
        "correct": "environmental impact",
        "hint": "💡 ニュアンスヒント:\n新しい高速道路を建設する前に、研究者たちはその潜在的な「環境への影響（環境負荷）」を評価しなければなりません。",
        "explanation": "【正解】environmental impact\n\n【日本語解説】\nインフラ建設が自然に与える影響評価を指すため、environmental impactが正解です。\n\n【英語解説】\n'Environmental impact' is the alteration of the environment, positive or negative, resulting from human activity."
    },
    {
        "id": "eiken_pre1_fill_in_climate_action_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Failure to take decisive _______ today will lead to catastrophic rising sea levels in the future.",
        "options": ["climate action", "economic reform", "territorial claim", "industrial growth"],
        "correct": "climate action",
        "hint": "💡 ニュアンスヒント:\n今日、決定的な「気候変動対策（具体的行動）」を取ることに失敗すれば、将来、壊滅的な海面上昇につながるでしょう。",
        "explanation": "【正解】climate action",
        "explanation": "【正解】climate action\n\n【日本語解説】\n温暖化（rising sea levels）を食い止めるための具体的な環境保護の行動を指すため、climate actionが正解です。\n\n【英語解説】\n'Climate action' refers to stepped-up efforts to reduce greenhouse gas emissions and strengthen resilience to climate-induced impacts."
    },
    {
        "id": "eiken_pre1_fill_in_clinical_trial_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The pharmaceutical firm announced that the vaccine has entered its final _______.",
        "options": ["clinical trial", "animal testing", "chemical analysis", "legal lawsuit"],
        "correct": "clinical trial",
        "hint": "💡 ニュアンスヒント:\n製薬会社は、開発中のワクチンがその最終段階の「臨床試験（人間への安全性テスト）」に入ったと発表しました。",
        "explanation": "【正解】clinical trial\n\n【日本語解説】\n新薬・ワクチンの人間に対する最終安全性試験を指すため、clinical trialが正解です。\n\n【英語解説】\n'Clinical trial' is a research study performed in human beings in order to evaluate the safety and efficacy of a new drug or medical device."
    },
    {
        "id": "eiken_pre1_fill_in_public_health_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Promoting clean sanitation is one of the most effective ways to boost _______ in slums.",
        "options": ["public health", "monetary inflation", "corporate monopoly", "academic literacy"],
        "correct": "public health",
        "hint": "💡 ニュアンスヒント:\n清潔な衛生環境（sanitation）を促進することは、スラム街における「公衆衛生（地域全体の健康水準）」を向上させる最も効果的な方法の1つです。",
        "explanation": "【正解】public health\n\n【日本語解説】\n地域社会全体の健康維持や感染予防に関わるため、public healthが正解です。\n\n【英語解説】\n'Public health' is the science of protecting and improving the health of people and their communities."
    },
    {
        "id": "eiken_pre1_fill_in_infectious_disease_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The WHO immediately dispatched a team of medical experts to isolate the outbreak of the _______.",
        "options": ["infectious disease", "chronic illness", "sports injury", "genetic condition"],
        "correct": "infectious disease",
        "hint": "💡 ニュアンスヒント:\nWHO（世界保健機関）は、その「感染症（伝染病）」の発生（outbreak）を隔離するために、医療専門家のチームを即座に派遣しました。",
        "explanation": "【正解】infectious disease\n\n【日本語解説】\n急激に広まり隔離を要する伝染病の文脈から、infectious diseaseが正解です。\n\n【英語解説】\n'Infectious disease' is a disease caused by pathogenic microorganisms, such as bacteria, viruses, parasites or fungi, that can be spread directly or indirectly."
    },
    {
        "id": "eiken_pre1_fill_in_medical_breakthrough_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The development of a fully effective malaria vaccine is hailed as a major _______.",
        "options": ["medical breakthrough", "clinical error", "financial crisis", "demographic shift"],
        "correct": "medical breakthrough",
        "hint": "💡 ニュアンスヒント:\n完全に効果的なマラリアワクチンの開発は、重大な「医療の画期的進歩（大発見）」として賞賛されています。",
        "explanation": "【正解】medical breakthrough\n\n【日本語解説】\n不治の病などの克服につながる医学の大躍進であるため、medical breakthroughが正解です。\n\n【英語解説】\n'Medical breakthrough' refers to a significant and dramatic discovery or development in medicine that changes treatments forever."
    },
    {
        "id": "eiken_pre1_fill_in_scientific_consensus_2",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Despite a few skeptical opinions, there is a massive _______ regarding climate warming facts.",
        "options": ["scientific consensus", "political debate", "public hesitation", "economic discrepancy"],
        "correct": "scientific consensus",
        "hint": "💡 ニュアンスヒント:\n少数の懐疑的な意見があるものの、温暖化の事実に関しては、圧倒的多数の「科学的合意（科学界の一致した見解）」が存在します。",
        "explanation": "【正解】scientific consensus\n\n【日本語解説】\n科学者全体の圧倒的一致意見を指すため、scientific consensusが正解です。\n\n【英語解説】\n'Scientific consensus' is the collective judgment, position, and opinion of the community of scientists in a particular field of study."
    }
];

function main() {
    let fileContent = fs.readFileSync(targetFilePath, 'utf8');

    // 1. eiken_pre1_vocab_questions の末尾に newVocabQuestions を追記する
    // eiken_pre1_vocab_questions の最後のIDは "id": "eiken_pre1_vocab_take_after_1" です。
    const vocabAnchor = `"id": "eiken_pre1_vocab_take_after_1"`;
    if (!fileContent.includes(vocabAnchor)) {
        console.error('ERROR: Vocab anchor take_after_1 not found');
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

    let vocabAppend = ',\n' + newVocabQuestions.concat(remainingVocabQuestions).map(q => {
        return `    {\n        "id": "${q.id}",\n        "type": "${q.type}",\n        "mode": "${q.mode}",\n        "examSection": "${q.examSection}",\n        "taskLabel": "${q.taskLabel}",\n        "question": ${JSON.stringify(q.question)},\n        "options": ${JSON.stringify(q.options)},\n        "correct": ${JSON.stringify(q.correct)},\n        "hint": ${JSON.stringify(q.hint)},\n        "explanation": ${JSON.stringify(q.explanation)}\n    }`;
    }).join(',\n');

    // まず vocab 配列に追記
    fileContent = fileContent.substring(0, absoluteVocabClosingIndex) + vocabAppend + fileContent.substring(absoluteVocabClosingIndex);

    // 2. eiken_pre1_fill_in_blank_questions の末尾に newFillQuestions を追記する
    // eiken_pre1_fill_in_blank_questions の最後のIDは "id": "eiken_pre1_fill_in_take_after_1" です。
    const fillAnchor = `"id": "eiken_pre1_fill_in_take_after_1"`;
    if (!fileContent.includes(fillAnchor)) {
        console.error('ERROR: Fill anchor take_after_1 not found');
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

    let fillAppend = ',\n' + newFillQuestions.concat(remainingFillQuestions).map(q => {
        return `    {\n        "id": "${q.id}",\n        "type": "${q.type}",\n        "mode": "${q.mode}",\n        "examSection": "${q.examSection}",\n        "taskLabel": "${q.taskLabel}",\n        "question": ${JSON.stringify(q.question)},\n        "options": ${JSON.stringify(q.options)},\n        "correct": ${JSON.stringify(q.correct)},\n        "hint": ${JSON.stringify(q.hint)},\n        "explanation": ${JSON.stringify(q.explanation)}\n    }`;
    }).join(',\n');

    // fill_in 配列に追記
    fileContent = fileContent.substring(0, absoluteFillClosingIndex) + fillAppend + fileContent.substring(absoluteFillClosingIndex);

    fs.writeFileSync(targetFilePath, fileContent, 'utf8');
    console.log('Successfully compiled and merged 50 vocab and 50 fill-in-blank questions (Phase 4) into vocab_units.js!');
}

main();
