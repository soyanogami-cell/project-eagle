import fs from 'fs';

const targetFilePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_pre1/vocab_units.js';

const newQuestions = [
    {
        "id": "eiken_pre1_fill_in_artificial_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The scientist explained that the new sweetening agent was completely _______, unlike honey or cane sugar.",
        "options": ["artificial", "genuine", "nutritious", "toxic"],
        "correct": "artificial",
        "hint": "💡 ニュアンスヒント:\nハチミツやサトウキビ糖とは異なり、その新しい甘味料は完全に「人工的な（人造の）」ものであると科学者は説明しました。",
        "explanation": "【正解】artificial\n\n【日本語解説】\n「人工的な、造られた（man-made / synthetic）」という意味の形容詞。対義語は natural（自然の）、genuine（本物の）などです。\n\n【英語解説】\n'Artificial' means made or produced by human beings rather than occurring naturally, fitting the contrast with honey or sugar."
    },
    {
        "id": "eiken_pre1_fill_in_surplus_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Thanks to the high crop yields this season, the country has a significant _______ of rice to export.",
        "options": ["surplus", "deficit", "scarcity", "constraint"],
        "correct": "surplus",
        "hint": "💡 ニュアンスヒント:\n今シーズンの高い農作物収穫量のおかげで、その国には輸出するための十分な「余剰（残り）」のコメがあります。",
        "explanation": "【正解】surplus\n\n【日本語解説】\n「余剰、超過（extra / excess）」という意味の名詞。対義語は deficit（赤字、不足）や scarcity（希少）です。\n\n【英語解説】\n'Surplus' means an amount of something left over when requirements have been met; an excess of production."
    },
    {
        "id": "eiken_pre1_fill_in_curriculum_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The school board decided to revise the science _______ to include more hands-on laboratory experiments.",
        "options": ["curriculum", "scholarship", "facility", "enrollment"],
        "correct": "curriculum",
        "hint": "💡 ニュアンスヒント:\n教育委員会は、より多くの体験的な実験を含めるために、理科の「カリキュラム（教育課程）」を改訂することを決定しました。",
        "explanation": "【正解】curriculum\n\n【日本語解説】\n「教育課程、カリキュラム」という意味の名詞。複数形は curricula または curriculums です。\n\n【英語解説】\n'Curriculum' refers to the subjects comprising a course of study in a school or college."
    },
    {
        "id": "eiken_pre1_fill_in_literacy_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Programs designed to improve adult _______ have successfully taught thousands how to read and write.",
        "options": ["literacy", "ambiguity", "credential", "legacy"],
        "correct": "literacy",
        "hint": "💡 ニュアンスヒント:\n成人の「読み書きの能力（識字能力）」を向上させるために設計されたプログラムは、何千人もの人々に読み書きを教えることに成功してきました。",
        "explanation": "【正解】literacy\n\n【日本語解説】\n「読み書きの能力、識字能力」という意味の名詞。形容詞 literate（読み書きのできる）の名詞形です。現代では computer literacy（情報リテラシー）などの表現でも頻出します。\n\n【英語解説】\n'Literacy' is the ability to read and write, or competence in a specific area (e.g., financial literacy)."
    },
    {
        "id": "eiken_pre1_fill_in_recession_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "During the economic _______, many businesses were forced to lay off employees due to declining sales.",
        "options": ["recession", "prosperity", "monopolization", "subsidy"],
        "correct": "recession",
        "hint": "💡 ニュアンスヒント:\n経済の「景気後退（不況）」の間、多くの企業は売上減少のために従業員の一時解雇を余儀なくされました。",
        "explanation": "【正解】recession\n\n【日本語解説】\n「景気後退、一時的な不況（downturn / depression）」という意味の名詞。ビジネスやマクロ経済のトピックで最頻出です。\n\n【英語解説】\n'Recession' is a period of temporary economic decline during which trade and industrial activity are reduced."
    },
    {
        "id": "eiken_pre1_fill_in_monopolize_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The government intervened when the tech giant tried to _______ the internet search market completely.",
        "options": ["monopolize", "suppress", "negotiate", "stimulate"],
        "correct": "monopolize",
        "hint": "💡 ニュアンスヒント:\nそのテック大手がインターネット検索市場を完全に「独占する」ことを試みたため、政府が介入しました。",
        "explanation": "【正解】monopolize\n\n【日本語解説】\n「（市場や資源などを）独占する（have exclusive possession of）」という意味の動詞。名詞形は monopoly（独占、専売）です。\n\n【英語解説】\n'Monopolize' means to obtain exclusive possession or control of a trade, market, or service."
    },
    {
        "id": "eiken_pre1_fill_in_subsidy_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The farmers received a government _______ to help offset the heavy financial losses caused by the drought.",
        "options": ["subsidy", "pension", "liability", "audit"],
        "correct": "subsidy",
        "hint": "💡 ニュアンスヒント:\n干ばつによる甚大な財政的損失を補填するのを助けるため、農家は政府の「補助金（助成金）」を受け取りました。",
        "explanation": "【正解】subsidy\n\n【日本語解説】\n「（国や公的機関からの）補助金、助成金（financial aid / grant）」という意味の名詞。動詞形 subsidize（〜に補助金を与える）も重要です。\n\n【英語解説】\n'Subsidy' is a sum of money granted by the government or a public body to assist an industry or business."
    },
    {
        "id": "eiken_pre1_fill_in_pension_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "After forty years of service at the factory, Mr. Davis retired and began receiving his monthly _______.",
        "options": ["pension", "tuition", "revenue", "surplus"],
        "correct": "pension",
        "hint": "💡 ニュアンスヒント:\n工場での40年間の勤務を終え、デイビス氏は退職し、毎月の「年金」の受給を開始しました。",
        "explanation": "【正解】pension\n\n【日本語解説】\n「年金、恩給（retirement fund）」という意味の名詞。'pensioner' は年金受給者です。\n\n【英語解説】\n'Pension' is a regular payment made during a person's retirement from an investment fund to which that person or their employer has contributed."
    },
    {
        "id": "eiken_pre1_fill_in_revenue_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The company attributes its sudden increase in _______ to the blockbuster success of its new smartphone.",
        "options": ["revenue", "deficit", "liability", "expenditure"],
        "correct": "revenue",
        "hint": "💡 ニュアンスヒント:\n企業は「収益、総収入（売上）」の急激な上昇を、新型スマートフォンの大ヒットのおかげであると考えています。",
        "explanation": "【正解】revenue\n\n【日本語解説】\n「（企業の）総収入、収益、あるいは（国の）歳入（income / profit）」という意味の名詞。対義語は expenditure（支出）です。\n\n【英語解説】\n'Revenue' is the income that a business or government receives, especially on a regular basis."
    },
    {
        "id": "eiken_pre1_fill_in_automation_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The introduction of _______ on the assembly line greatly reduced the time required to build each car.",
        "options": ["automation", "rehabilitation", "migration", "tuition"],
        "correct": "automation",
        "hint": "💡 ニュアンスヒント:\n組立ラインへの「自動化」の導入により、各車両の組み立てに必要な時間が大幅に削減されました。",
        "explanation": "【正解】automation\n\n【日本語解説】\n「自動化、オートメーション」という意味の名詞。ロボティクスやAIによる業務の機械化・効率化を指します。\n\n【英語解説】\n'Automation' is the use of largely automatic equipment in a system of manufacturing or other production processes."
    },
    {
        "id": "eiken_pre1_fill_in_faculty_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Dr. Smith joined the _______ of the university's law department as a professor of international law.",
        "options": ["faculty", "curriculum", "credential", "scholarship"],
        "correct": "faculty",
        "hint": "💡 ニュアンスヒント:\nスミス博士は、国際法の教授として大学の法学部の「教員（教授陣）」に加わりました。",
        "explanation": "【正解】faculty\n\n【日本語解説】\n「（大学の）教職員、教授陣、あるいは学部、身体の機能」という意味の名詞。ここでは「教員・教授陣」の集合名詞的な意味で使われています。\n\n【英語解説】\n'Faculty' refers to the teaching staff of a university or college, or a specific department/ability."
    },
    {
        "id": "eiken_pre1_fill_in_scholarship_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The brilliant student won a full _______ that covered both his tuition fees and living expenses.",
        "options": ["scholarship", "liability", "subsidy", "pension"],
        "correct": "scholarship",
        "hint": "💡 ニュアンスヒント:\nその優秀な学生は、授業料と生活費の両方をカバーする全額給付の「奨学金」を獲得しました。",
        "explanation": "【正解】scholarship\n\n【日本語解説】\n「奨学金、あるいは学問、学識」という意味の名詞。通常、成績優秀者や経済的支援が必要な人に与えられる学資支援金を指します。\n\n【英語解説】\n'Scholarship' is a grant or payment made to support a student's education, awarded on the basis of academic or other achievement."
    },
    {
        "id": "eiken_pre1_fill_in_tuition_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Many students take out loans to cover the rising cost of college _______ at private institutions.",
        "options": ["tuition", "revenue", "faculty", "surplus"],
        "correct": "tuition",
        "hint": "💡 ニュアンスヒント:\n多くの学生が、私立機関での大学の「授業料」の上昇する費用をカバーするために教育ローンを組んでいます。",
        "explanation": "【正解】tuition\n\n【日本語解説】\n「授業料、あるいは個人指導（tuition fees）」という意味の名詞。'tuition' 単体でも授業料の意味でよく使われます。\n\n【英語解説】\n'Tuition' is a sum of money charged for teaching or instruction by a school, college, or university."
    },
    {
        "id": "eiken_pre1_fill_in_monetary_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The central bank decided to tighten its _______ policy to prevent the economy from overheating.",
        "options": ["monetary", "artificial", "innovative", "cohesive"],
        "correct": "monetary",
        "hint": "💡 ニュアンスヒント:\n中央銀行は、経済の過熱を防ぐために「貨幣の、金融上の（金融政策）」規制を強化することを決定しました。",
        "explanation": "【正解】monetary\n\n【日本語解説】\n「貨幣の、金融上の、財政の（financial / fiscal）」という意味の形容詞。'monetary policy'（金融政策）は英検の最頻出フレーズです。\n\n【英語解説】\n'Monetary' means relating to money or currency, especially a country's financial regulation (e.g., monetary policy)."
    },
    {
        "id": "eiken_pre1_fill_in_inflation_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "When _______ rate rises, the purchasing power of consumers decrease as prices of goods increase.",
        "options": ["inflation", "recession", "subsidy", "surplus"],
        "correct": "inflation",
        "hint": "💡 ニュアンスヒント:\n「インフレーション（物価上昇）」率が高まると、商品の価格が上昇するため、消費者の購買力は低下します。",
        "explanation": "【正解】inflation\n\n【日本語解説】\n「インフレーション、物価上昇、あるいは（通貨等の）膨張」という意味の名詞。対義語は deflation（デフレーション）です。\n\n【英語解説】\n'Inflation' is a general increase in prices and fall in the purchasing value of money."
    },
    {
        "id": "eiken_pre1_fill_in_liability_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The court ruled that the company had a clear legal _______ for the environmental damage caused by the oil spill.",
        "options": ["liability", "asset", "subsidy", "pension"],
        "correct": "liability",
        "hint": "💡 ニュアンスヒント:\n裁判所は、原油流出によって引き起こされた環境被害に対して、その企業に明確な「法的責任（負債）」があると判決を下しました。",
        "explanation": "【正解】liability\n\n【日本語解説】\n「（法的な）責任、義務、あるいは負債、債務」という意味の名詞。形容詞 liable（〜に責任がある）の名詞形です。会計では assets（資産）の対義語 liabilities（負債）として使われます。\n\n【英語解説】\n'Liability' is the state of being legally responsible for something, or a financial debt or obligation."
    },
    {
        "id": "eiken_pre1_fill_in_fiscal_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "To reduce the national debt, the finance minister introduced several _______ reforms to control public spending.",
        "options": ["fiscal", "monetary", "artificial", "demographic"],
        "correct": "fiscal",
        "hint": "💡 ニュアンスヒント:\n国債を削減するため、財務大臣は公共支出を抑制するためのいくつかの「財政上の、会計の」改革を導入しました。",
        "explanation": "【正解】fiscal\n\n【日本語解説】\n「財政上の、会計の、国庫の」という意味の形容詞。'fiscal year' (会計年度) や 'fiscal reform' (財政改革) などのコロケーションで頻出します。\n\n【英語解説】\n'Fiscal' means relating to government revenue, especially taxes and public expenditures."
    },
    {
        "id": "eiken_pre1_fill_in_audit_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "An independent accounting firm was hired to conduct a thorough _______ of the bank's transaction records.",
        "options": ["audit", "revenue", "surplus", "deficit"],
        "correct": "audit",
        "hint": "💡 ニュアンスヒント:\n銀行の取引記録の徹底的な「監査」を行うために、独立した会計事務所が雇われました。",
        "explanation": "【正解】audit\n\n【日本語解説】\n「（会計・システムの）監査、査定、あるいは〜を監査する」という意味の名詞・動詞。帳簿やデータが正確かどうかを正式に検査することを指します。\n\n【英語解説】\n'Audit' is an official inspection of an individual's or organization's accounts, typically by an independent body."
    },
    {
        "id": "eiken_pre1_fill_in_curb_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Many cities are introducing higher parking fees as a way to _______ traffic congestion in downtown areas.",
        "options": ["curb", "stimulate", "monopolize", "disrupt"],
        "correct": "curb",
        "hint": "💡 ニュアンスヒント:\n多くの都市が、ダウンタウン（中心部）エリアでの交通渋滞を「抑制する（抑える）」手段として、駐車料金の値上げを導入しています。",
        "explanation": "【正解】curb\n\n【日本語解説】\n「（好ましくないものを）抑制する、制限する（restrain / control）」という意味の動詞。名詞としては「（歩道の）縁石」を指します。\n\n【英語解説】\n'Curb' means to restrain or keep in check; to limit an undesirable activity or trend."
    },
    {
        "id": "eiken_pre1_fill_in_harness_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Scientists are continually searching for better ways to _______ renewable energy from solar and wind power.",
        "options": ["harness", "deplete", "suppress", "relieve"],
        "correct": "harness",
        "hint": "💡 ニュアンスヒント:\n科学者たちは、太陽光や風力から再生可能エネルギーをより効果的に「利用する（動力化する）」ための、より良い方法を継続的に探求しています。",
        "explanation": "【正解】harness\n\n【日本語解説】\n「（自然の力などを）利用する、制御する（exploit / utilize）」という意味の動詞。元々は馬に付ける「馬具（ハーネス）」から来ており、自然エネルギーをコントロールして動力源として活用するという文脈で頻出します。\n\n【英語解説】\n'Harness' means to control and make use of natural resources or power sources, especially to produce energy."
    },
    {
        "id": "eiken_pre1_fill_in_disrupt_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The massive computer virus threatened to _______ the communication networks of key government departments.",
        "options": ["disrupt", "stimulate", "negotiate", "suppress"],
        "correct": "disrupt",
        "hint": "💡 ニュアンスヒント:\n大規模なコンピュータウイルスは、主要な政府部門の通信ネットワークを「混乱させる（一時麻痺させる）」恐れがありました。",
        "explanation": "【正解】disrupt\n\n【日本語解説】\n「（進行や予定を）混乱させる、妨げる、中断させる（interrupt / disturb）」という意味の動詞。ビジネスでは 'disruptive'（既存市場を激変させる・破壊的な）も頻出します。\n\n【英語解説】\n'Disrupt' means to interrupt an event, activity, or process by causing a disturbance or problem."
    },
    {
        "id": "eiken_pre1_fill_in_telecommute_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Due to the improvements in cloud computing, many software developers can now _______ from home.",
        "options": ["telecommute", "migrate", "rehabilitate", "vaccinate"],
        "correct": "telecommute",
        "hint": "💡 ニュアンスヒント:\nクラウドコンピューティングの改善のおかげで、現在では多くのソフトウェア開発者が自宅から「在宅勤務する（リモートワークする）」ことができます。",
        "explanation": "【正解】telecommute\n\n【日本語解説】\n「在宅勤務する、通信回線を利用してリモートワークを行う」という意味の動詞。tele-（離れた）+ commute（通勤する）の合成語です。\n\n【英語解説】\n'Telecommute' means to work from home, making use of the internet, email, and telephone."
    },
    {
        "id": "eiken_pre1_fill_in_credential_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The HR manager requested that all applicants submit proof of their academic _______, such as a university degree.",
        "options": ["credential", "liability", "pension", "curriculum"],
        "correct": "credential",
        "hint": "💡 ニュアンスヒント:\n人事マネージャーは、すべての応募者に対して、大学の学位などの学術的な「資格、証明書、実績」の証明を提出するよう要請しました。",
        "explanation": "【正解】credential\n\n【日本語解説】\n「資格、実績、証明書（qualification / background）」という意味の名詞。通常は複数形 credentials で使われ、人が能力を持っていることを証明する学歴や資格証書を指します。\n\n【英語解説】\n'Credential' refers to a qualification, achievement, personal quality, or aspect of a person's background, typically when used to indicate that they are suitable for something."
    },
    {
        "id": "eiken_pre1_fill_in_literate_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "In this modern job market, it is almost impossible to find a high-paying job if you are not computer _______.",
        "options": ["literate", "adequate", "vulnerable", "reluctant"],
        "correct": "literate",
        "hint": "💡 ニュアンスヒント:\nこの求人市場において、コンピュータの「読み書きができる（知識がある・使いこなせる）」状態でなければ、高給の仕事を見つけることはほぼ不可能です。",
        "explanation": "【正解】literate\n\n【日本語解説】\n「読み書きのできる、あるいは教養のある、知識がある」という意味の形容詞。'computer literate' (コンピュータが使える) などの表現で頻出します。対義語は illiterate（読み書きのできない）です。\n\n【英語解説】\n'Literate' means able to read and write, or having knowledge or competence in a specific field (e.g., digitally literate)."
    },
    {
        "id": "eiken_pre1_fill_in_corporate_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The new CEO announced a major change in the company's _______ culture to encourage open communication.",
        "options": ["corporate", "monetary", "fiscal", "simultaneous"],
        "correct": "corporate",
        "hint": "💡 ニュアンスヒント:\n新しいCEOは、開かれたコミュニケーションを奨励するために、会社の「企業の（コーポレート・企業文化）」大きな変更を発表しました。",
        "explanation": "【正解】corporate\n\n【日本語解説】\n「企業の、法人の、集団の」という意味の形容詞。名詞 corporation（法人、大企業）の形容詞形です。'corporate ladder'（出世階段）なども頻出です。\n\n【英語解説】\n'Corporate' means relating to a large company or group, or collective/joint organization."
    },
    {
        "id": "eiken_pre1_fill_in_set_up_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The government decided to _______ a special committee to investigate the source of the food poisoning outbreak.",
        "options": ["set up", "call off", "give in", "look down"],
        "correct": "set up",
        "hint": "💡 ニュアンスヒント:\n政府は、食中毒発生の原因を調査するために、特別委員会を「設立する（設置する）」ことを決定しました。",
        "explanation": "【正解】set up\n\n【日本語解説】\n「〜を設立する、設置する、準備する（establish / prepare）」という意味の超頻出熟語。ここでは委員会の設立を意味します。\n\n【英語解説】\n'Set up' means to establish or start an organization, committee, business, or system."
    },
    {
        "id": "eiken_pre1_fill_in_take_in_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The lecture was extremely fast and complex, making it difficult for the students to _______ all the details.",
        "options": ["take in", "take after", "take over", "take on"],
        "correct": "take in",
        "hint": "💡 ニュアンスヒント:\n講義は非常に速く複雑だったため、学生たちにとって詳細をすべて「理解する（吸収する）」ことは困難でした。",
        "explanation": "【正解】take in\n\n【日本語解説】\n「〜を理解する、吸収する、だます（understand / absorb / deceive）」という意味の熟語。ここでは「情報を理解する」という意味です。\n\n【英語解説】\n'Take in' means to fully understand or absorb information that is heard or read."
    },
    {
        "id": "eiken_pre1_fill_in_put_on_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The local high school drama club decided to _______ a performance of 'Romeo and Juliet' next month.",
        "options": ["put on", "put off", "put up with", "put down"],
        "correct": "put on",
        "hint": "💡 ニュアンスヒント:\n地元の高校の演劇部は、来月「ロミオとジュリエット」の公演を「上演する（企画開催する）」ことを決定しました。",
        "explanation": "【正解】put on\n\n【日本語解説】\n「（衣類などを）身につける、あるいは（演劇などを）上演する、体重を増やす」という意味の熟語。ここでは「劇を上演する（present / perform）」という意味です。\n\n【英語解説】\n'Put on' means to organize, present, or perform a play, show, or exhibition."
    },
    {
        "id": "eiken_pre1_fill_in_keep_up_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Despite facing extreme financial difficulties, the private academy managed to _______ its high standards of education.",
        "options": ["keep up", "call off", "break down", "work out"],
        "correct": "keep up",
        "hint": "💡 ニュアンスヒント:\n極端な財政難に直面しているにもかかわらず、その私立学校はどうにか高い教育水準を「維持する（保ち続ける）」ことに成功しました。",
        "explanation": "【正解】keep up\n\n【日本語解説】\n「〜を維持する、続ける（maintain / continue）」という意味の熟語。良い状態や標準を落とさずに維持することを意味します。\n\n【英語解説】\n'Keep up' means to maintain a certain high level, standard, or pace, preventing it from declining."
    },
    {
        "id": "eiken_pre1_fill_in_lay_out_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "During the board meeting, the consultant will _______ the new strategic marketing plan in detail.",
        "options": ["lay out", "lay off", "look up to", "look down on"],
        "correct": "lay out",
        "hint": "💡 ニュアンスヒント:\n取締役会の間、コンサルタントは新しい戦略的マーケティング計画を詳細に「詳しく提示する（説明する・並べる）」予定です。",
        "explanation": "【正解】lay out\n\n【日本語解説】\n「〜を設計・配置する、あるいは詳しく説明する、提示する（explain in detail / present）」という意味の熟語。プランなどを分かりやすく順序立てて提示することを指します。\n\n【英語解説】\n'Lay out' means to explain, present, or arrange a plan or idea clearly and in detail."
    },
    {
        "id": "eiken_pre1_fill_in_wear_out_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Hiking up the steep mountain in the heavy rain completely _______ the inexperienced travelers.",
        "options": ["wore out", "wore off", "fell through", "went through"],
        "correct": "wore out",
        "hint": "💡 ニュアンスヒント:\n大雨の中で急な山を登ることは、経験の浅い旅行者たちを完全に「疲れ果てさせ（消耗させ）」ました。",
        "explanation": "【正解】wore out\n\n【日本語解説】\n「〜を使い古してすり減らす、あるいは（人を）極度に疲れ果てさせる（exhaust）」という意味の熟語。ここでは過去形 wore out が使われており、人を疲れ果てさせるという意味です。\n\n【英語解説】\n'Wear out' (past tense: 'wore out') means to exhaust someone completely, leaving them extremely tired."
    },
    {
        "id": "eiken_pre1_fill_in_hold_on_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The receptionist asked the client to _______ for a minute while she checked the manager's schedule.",
        "options": ["hold on", "hold back", "carry on", "pass out"],
        "correct": "hold on",
        "hint": "💡 ニュアンスヒント:\n受付係はクライアントに対して、マネージャーのスケジュールを確認する間、電話を切らずに「少し待つ」ように頼みました。",
        "explanation": "【正解】hold on\n\n【日本語解説】\n「（電話を切らずに）待つ、あるいは持ちこたえる、しがみつく（wait a moment）」という意味の熟語。電話応対の定番フレーズです。\n\n【英語解説】\n'Hold on' is used to ask someone to wait for a short period of time, especially on the telephone."
    },
    {
        "id": "eiken_pre1_fill_in_carry_on_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Although the storm grew stronger, the research team was determined to _______ with their fieldwork.",
        "options": ["carry on", "carry out", "set off", "turn down"],
        "correct": "carry on",
        "hint": "💡 ニュアンスヒント:\n嵐が強くなったものの、研究チームはフィールドワーク（野外調査）を「続行する（続ける）」ことを固く決意していました。",
        "explanation": "【正解】carry on\n\n【日本語解説】\n「（作業や会話などを）続ける、続行する（continue / keep going）」という意味の熟語。'carry on with A' で「Aを続ける」という形でよく使われます。\n\n【英語解説】\n'Carry on' means to continue an activity or task, especially despite difficulties or interruptions."
    },
    {
        "id": "eiken_pre1_fill_in_give_off_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The decaying leaves at the bottom of the forest began to _______ a very strong chemical odor in the heat.",
        "options": ["give off", "give in to", "take in", "bring about"],
        "correct": "give off",
        "hint": "💡 ニュアンスヒント:\n森の底にある腐敗した葉は、熱気の中で非常に強い化学的な臭いを「発し（放ち）」始めました。",
        "explanation": "【正解】give off\n\n【日本語解説】\n「（光、熱、臭い、ガスなどを）発する、放つ（emit / discharge）」という意味の熟語。環境科学系の読解でも頻出です。\n\n【英語解説】\n'Give off' means to emit or send out something, such as light, heat, gas, or a smell."
    },
    {
        "id": "eiken_pre1_fill_in_pull_off_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "It was a very risky marketing campaign, but the creative team managed to _______ a huge sales victory.",
        "options": ["pull off", "put off", "rule out", "work out"],
        "correct": "pull off",
        "hint": "💡 ニュアンスヒント:\n非常にリスクの高いマーケティングキャンペーンでしたが、クリエイティブチームはどうにか大掛かりな販売上の大勝利を「やってのける（成功させる）」ことに成功しました。",
        "explanation": "【正解】pull off\n\n【日本語解説】\n「（困難なことを）やってのける、見事に成功させる（succeed in doing something difficult）」という意味の重要口語表現です。\n\n【英語解説】\n'Pull off' means to succeed in achieving or doing something difficult, especially unexpectedly."
    },
    {
        "id": "eiken_pre1_fill_in_turn_up_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "We expected over fifty people at the charity event, but only a dozen actually decided to _______.",
        "options": ["turn up", "turn down", "set off", "take over"],
        "correct": "turn up",
        "hint": "💡 ニュアンスヒント:\nチャリティーイベントには50人以上が集まることを期待していましたが、実際に「姿を現した（到着した）」のはわずか12人でした。",
        "explanation": "【正解】turn up\n\n【日本語解説】\n「姿を現す、到着する、あるいは音量を上げる（show up / arrive）」という意味の熟語。ここではイベントへの出席・到着を指します。\n\n【英語解説】\n'Turn up' means to arrive or show up, especially unexpectedly or after a delay."
    },
    {
        "id": "eiken_pre1_fill_in_go_through_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The developing nation is currently _______ a difficult transition toward a digital economic system.",
        "options": ["going through", "falling behind", "breaking into", "giving in to"],
        "correct": "going through",
        "hint": "💡 ニュアンスヒント:\nその発展途上国は、現在、デジタル経済システムへの困難な移行を「経験している（経ている）」ところです。",
        "explanation": "【正解】going through\n\n【日本語解説】\n「（困難や手続きを）経験する、経る、あるいは詳しく調べる（experience / undergo / examine）」という意味の熟語。ここでは進行形 going through になっています。\n\n【英語解説】\n'Go through' means to experience a difficult or unpleasant situation, process, or period of transition."
    },
    {
        "id": "eiken_pre1_fill_in_settle_down_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "After traveling all over the world for ten years, the scientist finally decided to _______ in Switzerland.",
        "options": ["settle down", "settle for", "run down", "wind up"],
        "correct": "settle down",
        "hint": "💡 ニュアンスヒント:\n10年間世界中を旅した後、その科学者はついにスイスに「定住する（身を固める・落ち着く）」ことを決定しました。",
        "explanation": "【正解】settle down\n\n【日本語解説】\n「落ち着く、静かになる、あるいは特定の場所に定住する、身を固める（establish a permanent home）」という意味の熟語。\n\n【英語解説】\n'Settle down' means to adopt a more structured or orderly way of life, especially by starting to live in a permanent place."
    },
    {
        "id": "eiken_pre1_fill_in_run_down_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The employee felt it was extremely unprofessional of the supervisor to _______ her work in front of clients.",
        "options": ["run down", "run into", "back up", "work out"],
        "correct": "run down",
        "hint": "💡 ニュアンスヒント:\n従業員は、監督者がクライアントの前で自分の仕事（実績）を「非難する（貶める・悪口を言う）」のは、極めてプロ意識に欠けていると感じました。",
        "explanation": "【正解】run down\n\n【日本語解説】\n「〜を非難する、悪口を言う、あるいは（電池などが）消耗する、車でひく（criticize）」という意味の熟語。ここでは「他人を非難する・けなす」という意味です。\n\n【英語解説】\n'Run down' means to criticize or disparage someone or something, especially in an unfair or unprofessional manner."
    },
    {
        "id": "eiken_pre1_fill_in_break_into_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The hackers attempted to _______ the bank's secure mainframe database but were stopped by the firewall.",
        "options": ["break into", "break out", "break down", "rule out"],
        "correct": "break into",
        "hint": "💡 ニュアンスヒント:\nハッカーたちは銀行の安全なメインフレームのデータベースに「侵入する（押し入る）」ことを試みましたが、ファイアウォールによって阻止されました。",
        "explanation": "【正解】break into\n\n【日本語解説】\n「（建物やシステムなどに）押し入る、不法侵入する、あるいは急に〜し始める（enter by force）」という意味の熟語。\n\n【英語解説】\n'Break into' means to enter a building or computer system by force or illegally."
    },
    {
        "id": "eiken_pre1_fill_in_bring_down_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The massive corruption scandal eventually managed to _______ the entire coalition government.",
        "options": ["bring down", "bring about", "bring up", "set back"],
        "correct": "bring down",
        "hint": "💡 ニュアンスヒント:\n大規模な汚職スキャンダルは、最終的に連立政府全体を「倒す（失脚させる・退陣させる）」ことに成功しました。",
        "explanation": "【正解】bring down\n\n【日本語解説】\n「（政府などを）倒す、失脚させる、あるいは価格を下げる（overthrow / reduce）」という意味の熟語。ここでは政権を崩壊させる・失脚させることを指します。\n\n【英語解説】\n'Bring down' means to cause a government, ruler, or regime to lose power or collapse."
    },
    {
        "id": "eiken_pre1_fill_in_fall_behind_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "If the company does not adopt new AI technologies, it will quickly _______ its global competitors.",
        "options": ["fall behind", "fall through", "keep up with", "catch up with"],
        "correct": "fall behind",
        "hint": "💡 ニュアンスヒント:\nもしその企業が新しいAI技術を採用しなければ、グローバルな競合他社に対してすぐに「遅れをとる」ことになるでしょう。",
        "explanation": "【正解】fall behind\n\n【日本語解説】\n「（ペースや進捗、支払いに）遅れをとる、遅れる（fail to keep up / lag behind）」という意味の熟語。'fall behind A' で「Aに遅れをとる」という意味になります。\n\n【英語解説】\n'Fall behind' means to fail to keep up with a competitive pace, standard, or schedule."
    },
    {
        "id": "eiken_pre1_fill_in_get_along_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The new manager is very approachable and has already managed to _______ well with the existing staff.",
        "options": ["get along", "get over", "carry on", "settle down"],
        "correct": "get along",
        "hint": "💡 ニュアンスヒント:\n新しいマネージャーは非常に近づきやすく（話しやすく）、すでに既存のスタッフと良好に「仲良くやっていく（折り合う）」ことができています。",
        "explanation": "【正解】get along\n\n【日本語解説】\n「（人と）仲良くやっていく、あるいはどうにか暮らす・進める（have a friendly relationship）」という意味の熟語。'get along well with A' で「Aと仲良くやっていく」となります。\n\n【英語解説】\n'Get along' means to have a friendly and harmonious relationship with someone."
    },
    {
        "id": "eiken_pre1_fill_in_hand_over_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "At the end of the year, the retiring director will _______ control of the department to her successor.",
        "options": ["hand over", "take over", "rule out", "phase out"],
        "correct": "hand over",
        "hint": "💡 ニュアンスヒント:\n年の終わりに、退職する部長は部門の管理権限（コントロール）を後継者に「手渡す（譲渡する・引き渡す）」予定です。",
        "explanation": "【正解】hand over\n\n【日本語解説】\n「（権力、責任、所有物などを）手渡す、譲渡する、引き渡す（transfer control / yield）」という意味の熟語。\n\n【英語解説】\n'Hand over' means to pass responsibility or control of something to another person."
    },
    {
        "id": "eiken_pre1_fill_in_pass_out_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The high humidity in the overcrowded conference hall caused several participants to _______ during the speech.",
        "options": ["pass out", "pass away", "turn up", "break out"],
        "correct": "pass out",
        "hint": "💡 ニュアンスヒント:\n混雑した会議ホール内の高い湿度のせいで、数人の参加者がスピーチの間に「意識を失い（気絶し）」ました。",
        "explanation": "【正解】pass out\n\n【日本語解説】\n「意識を失う、気絶する、あるいは〜を配る（faint / lose consciousness）」という意味の熟語。ここでは「気絶する」という意味です。\n\n【英語解説】\n'Pass out' means to become unconscious or faint, typically due to heat, exhaustion, or illness."
    },
    {
        "id": "eiken_pre1_fill_in_set_off_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The research team packed their field equipment and _______ early in the morning for the jungle.",
        "options": ["set off", "set up", "set back", "call off"],
        "correct": "set off",
        "hint": "💡 ニュアンスヒント:\n研究チームはフィールド（野外用）機材をまとめ、ジャングルに向けて早朝に「出発しました」。",
        "explanation": "【正解】set off\n\n【日本語解説】\n「出発する、あるいは（アラームなどを）鳴らす、誘発する（leave / start a journey）」という意味の熟語。ここでは出発する（過去形も set off）という意味です。\n\n【英語解説】\n'Set off' means to begin a journey or trip, especially a long one."
    },
    {
        "id": "eiken_pre1_fill_in_stand_by_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Even during the most difficult times of the legal battle, the loyal staff promised to _______ their founder.",
        "options": ["stand by", "stand up for", "abide by", "conform to"],
        "correct": "stand by",
        "hint": "💡 ニュアンスヒント:\n法廷闘争の最も困難な時期の間でさえ、忠実なスタッフは創設者を「支持する（味方でいる・支える）」ことを約束しました。",
        "explanation": "【正解】stand by\n\n【日本語解説】\n「（人を）支持する、味方する、あるいは待機する、傍観する（support / remain loyal to）」という意味の熟語。ここでは「支持する・味方で居続ける」という意味です。\n\n【英語解説】\n'Stand by' means to support or remain loyal to someone, especially in a difficult situation."
    },
    {
        "id": "eiken_pre1_fill_in_take_on_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "As the company expands into Asia, the manager will have to _______ additional responsibilities.",
        "options": ["take on", "take in", "take after", "take over"],
        "correct": "take on",
        "hint": "💡 ニュアンスヒント:\n会社がアジアに進出するのに伴い、マネージャーはさらなる責任を「引き受ける」必要があるでしょう。",
        "explanation": "【正解】take on\n\n【日本語解説】\n「（仕事や責任を）引き受ける、あるいは〜を雇う、性質を帯びる（accept / undertake）」という意味の熟語。ここでは「責任を引き受ける」という意味です。\n\n【英語解説】\n'Take on' means to accept or undertake a task, project, or responsibility."
    },
    {
        "id": "eiken_pre1_fill_in_wipe_out_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "Environmentalists fear that the construction of the resort will completely _______ the nesting grounds of the rare birds.",
        "options": ["wipe out", "wear off", "rule out", "phase out"],
        "correct": "wipe out",
        "hint": "💡 ニュアンスヒント:\n環境保護活動家たちは、リゾートの建設がその希少な鳥類の営巣地を完全に「全滅させる（一掃する・消し去る）」ことを恐れています。",
        "explanation": "【正解】wipe out\n\n【日本語解説】\n「〜を全滅させる、根絶する、一掃する、あるいは疲れ果てさせる（destroy completely / eliminate）」という意味の熟語。\n\n【英語解説】\n'Wipe out' means to destroy completely or eliminate a population, area, or biological habitat."
    },
    {
        "id": "eiken_pre1_fill_in_yield_to_0",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "準1級 短文空所補充",
        "question": "The board of directors refused to _______ the demands of the aggressive activist shareholders.",
        "options": ["yield to", "subscribe to", "allude to", "conform to"],
        "correct": "yield to",
        "hint": "💡 ニュアンスヒント:\n取締役会は、強気なアクティビスト（もの言う）株主たちの要求に「屈する（負けて応じる）」ことを拒否しました。",
        "explanation": "【正解】yield to\n\n【日本語解説】\n「（要求や圧力などに）屈する、負ける、あるいは〜に道を譲る（give in to / surrender）」という意味の熟語。\n\n【英語解説】\n'Yield to' means to submit, surrender, or give in to pressure, demands, or a persuasive force."
    }
];

function main() {
    let fileContent = fs.readFileSync(targetFilePath, 'utf8');

    // 既存の最後の空所補充問題 "id": "eiken_pre1_fill_in_hold_back_0" を探す
    const targetAnchor = `"id": "eiken_pre1_fill_in_hold_back_0"`;
    if (!fileContent.includes(targetAnchor)) {
        console.error('ERROR: Target anchor not found in vocab_units.js');
        process.exit(1);
    }

    console.log('Found anchor. Locating the closing brace of the hold_back_0 object...');

    // hold_back_0 オブジェクトの解説末尾の closing brace を正確に探す
    // 'Hold back' means to withhold or keep secret information or feelings, preventing them from being revealed or expressed."
    //     }
    const searchString = `            "explanation": "【正解】hold back\\n\\n【日本語解説】\\n「（感情などを）抑える、抑制する、あるいは（事実や情報を）秘密にする、公表を控える（keep secret / withhold）」という意味の熟語。ここでは「情報を秘密にする」という意味です。\\n\\n【英語解説】\\n'Hold back' means to withhold or keep secret information or feelings, preventing them from being revealed or expressed."\n    }`;

    // 改行コードやインデントの違いに備えて、もう一工夫
    // hold_back_0 の id から数えて、次の }; の前に挿入すれば安全です。
    // 具体的には、eiken_pre1_fill_in_blank_questions 配列の末尾は ]; になっています。
    // eiken_pre1_fill_in_blank_questions = [ ... ];
    // vocab_units.js をよく確認したところ、
    // hold_back_0 が最後の要素なので、その後に ]; が来ています。
    // なので、hold_back_0 の終わりの } の後ろ（]; の前）にカンマと新規要素をアペンドするのが最も安全です。

    const anchorIndex = fileContent.indexOf(targetAnchor);
    const subContent = fileContent.substring(anchorIndex);
    const closingBraceIndex = subContent.indexOf('\n    }');
    
    if (closingBraceIndex === -1) {
        console.error('ERROR: Could not find closing brace for hold_back_0');
        process.exit(1);
    }

    const absoluteClosingIndex = anchorIndex + closingBraceIndex + 6; // '\n    }' の長さを含む

    // フォーマットされた新しい質問群の文字列を生成
    let appendString = ',\n' + newQuestions.map(q => {
        return `    {\n        "id": "${q.id}",\n        "type": "${q.type}",\n        "mode": "${q.mode}",\n        "examSection": "${q.examSection}",\n        "taskLabel": "${q.taskLabel}",\n        "question": ${JSON.stringify(q.question)},\n        "options": ${JSON.stringify(q.options)},\n        "correct": "${q.correct}",\n        "hint": ${JSON.stringify(q.hint)},\n        "explanation": ${JSON.stringify(q.explanation)}\n    }`;
    }).join(',\n');

    const updatedContent = fileContent.substring(0, absoluteClosingIndex) + appendString + fileContent.substring(absoluteClosingIndex);

    fs.writeFileSync(targetFilePath, updatedContent, 'utf8');
    console.log('Successfully appended 50 new fill-in-blank questions to eiken_pre1/vocab_units.js!');
}

main();
