import fs from 'fs';

const filePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_1/vocab_units.js';
let fileContent = fs.readFileSync(filePath, 'utf8');

console.log("=== Injecting 15th Cycle Fill-in Questions (50 Questions) ===");

const allQuestionsMarker = 'export const eiken_1_all_questions';
const allQuestionsIndex = fileContent.indexOf(allQuestionsMarker);

if (allQuestionsIndex === -1) {
    throw new Error("Could not find the eiken_1_all_questions marker in the file.");
}

const fillInSub = fileContent.substring(0, allQuestionsIndex);
const closingBracketIndex = fillInSub.lastIndexOf('];');

if (closingBracketIndex === -1) {
    throw new Error("Could not find the closing bracket of fill-in questions.");
}

// 追記する空所補充クイズ50問の完全データ（IDサフィックス: _15）
const newFillIn = [
    {
        "id": "eiken_1_fill_in_acrimonious_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The negotiations collapsed after an _______ exchange between the two corporate executives regarding asset valuation.",
        "options": ["acrimonious", "antediluvian", "deleterious", "mellifluous"],
        "correct": "acrimonious",
        "hint": "💡 ニュアンスヒント:\n資産価値評価をめぐる2人の企業幹部間の「険悪な（とげとげしい）」言葉の応酬の後、交渉は決裂しました。",
        "explanation": "【正解】acrimonious\n\n【日本語解説】\n「交渉が決裂した（negotiations collapsed）」というネガティブな結果を招いた、資産価値をめぐる幹部同士の意見交換（exchange）の性質は、感情的で刺々しい「険悪な、とげとげしい（acrimonious）」ものであると解釈するのが論理的に完璧です。\n\n【英語解説】\n'Acrimonious' means angry and bitter in speech, relationship, or debate."
    },
    {
        "id": "eiken_1_fill_in_antediluvian_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The young software engineer found the company's server backup protocols to be almost _______ compared to modern cloud standards.",
        "options": ["antediluvian", "deleterious", "mellifluous", "insidious"],
        "correct": "antediluvian",
        "hint": "💡 ニュアンスヒント:\nその若手ソフトウェアエンジニアは、現代のクラウド基準と比較して、会社のサーバーバックアッププロトコルがほとんど「時代遅れの（大昔のような）」ものであると感じました。",
        "explanation": "【正解】antediluvian\n\n【日本語解説】\n「現代のクラウド基準（modern cloud standards）と比較して」お粗末で遅れている会社のサーバーバックアップ体制は、比喩的・批判的に「時代遅れの、大昔のような（antediluvian）」と表現するのが完璧です。\n\n【英語解説】\n'Antediluvian' means ridiculously old-fashioned, archaic, or prehistoric."
    },
    {
        "id": "eiken_1_fill_in_deleterious_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "Environmental scientists warned that the factory's chemical runoff would have a _______ impact on the local river ecosystem.",
        "options": ["deleterious", "mellifluous", "insidious", "maudlin"],
        "correct": "deleterious",
        "hint": "💡 ニュアンスヒント:\n環境科学者たちは、工場の化学排水が地元の川の生態系に対して「有害な（悪影響を及ぼす）」影響を与えるだろうと警告しました。",
        "explanation": "【正解】deleterious\n\n【日本語解説】\n「工場の化学排水（chemical runoff）」が生態系（ecosystem）に対して与えるのは、極めてマイナスで破壊的な「有害な、害を及ぼす（deleterious）」影響であると判断するのが科学的に完璧です。\n\n【英語解説】\n'Deleterious' means causing harm or damage to health, environment, or relationships."
    },
    {
        "id": "eiken_1_fill_in_impugn_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The senator's critics immediately sought to _______ his motives for suddenly switching sides on the energy bill.",
        "options": ["impugn", "admonish", "deprecate", "desecrate"],
        "correct": "impugn",
        "hint": "💡 ニュアンスヒント:\nその上院議員の批判者たちは、彼がエネルギー法案において突如として立場を変えた動機に対し、ただちに「疑問を呈そう（非難しよう）」としました。",
        "explanation": "【正解】impugn\n\n【日本語解説】\n「法案での突然の裏切り（suddenly switching sides）」という怪しい行動に対し、批判者たち（critics）が行ったのは、彼の真の動機（motives）に対して「公に疑問を投げかける、異議を唱える（impugn）」ことであると帰結するのが完璧です。\n\n【英語解説】\n'Impugn' means to dispute the truth, validity, or honesty of a statement or motive."
    },
    {
        "id": "eiken_1_fill_in_mellifluous_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The podcast host's _______ tones kept listeners engaged, even during lengthy interviews on dense economic topics.",
        "options": ["mellifluous", "acrimonious", "insidious", "maudlin"],
        "correct": "mellifluous",
        "hint": "💡 ニュアンスヒント:\nそのポッドキャストホストの「甘美で滑らかな」語り口は、難解な経済テーマに関する長時間のインタビューの間でさえ、リスナーを飽きさせませんでした。",
        "explanation": "【正解】mellifluous\n\n【日本語解説】\n「難解なテーマの長時間インタビューの間でさえ、リスナーを惹きつけ続けた（kept listeners engaged）」という音声コンテンツの魅力は、ホストの語り口（tones）が極めて「甘美で、耳に心地よく滑らかな（mellifluous）」響きであったからだと解釈するのが完璧です。\n\n【英語解説】\n'Mellifluous' describes a voice or sound that is sweet, smooth, and pleasant to hear."
    },
    {
        "id": "eiken_1_fill_in_abnegation_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "Monastic life is characterized by strict self-_______, requiring monks to renounce all material possessions.",
        "options": ["abnegation", "blandishment", "aspersion", "calumny"],
        "correct": "abnegation",
        "hint": "💡 ニュアンスヒント:\n修道院の生活は厳格な「自己否定（克己）」によって特徴づけられており、修道士たちはすべての物質的な所有物を放棄することを求められます。",
        "explanation": "【正解】abnegation\n\n【日本語解説】\n「すべての物質的所有物を放棄する（renounce all possessions）」という修道院生活（monastic life）の極めて禁欲的な特徴は、自らの利益や欲望を捨てる「自己否定、克己（self-abnegation）」という言葉が完璧に適合します。\n\n【英語解説】\n'Abnegation' is the act of renouncing or rejecting something, typically a right, privilege, or self-interest."
    },
    {
        "id": "eiken_1_fill_in_blandishment_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The strict customs officer remained unmoved by the traveler's _______ and proceeded to search the suspicious luggage.",
        "options": ["blandishments", "aspersions", "calumnies", "conflagrations"],
        "correct": "blandishments",
        "hint": "💡 ニュアンスヒント:\n厳格な税関職員は、その旅行者の「お世辞（甘い言葉）」に全く動じず、不審な荷物の捜索を進めました。",
        "explanation": "【正解】blandishments\n\n【日本語解説】\n荷物捜索を免れようとする不審な旅行者が、税関職員のご機嫌を取るために放った「甘いお世辞やゴマすり発言（blandishments）」に対し、厳格な職員は一切なびかなかった（remained unmoved）という論理が完璧に成り立ちます。\n\n【英語解説】\n'Blandishment' is a flattering or pleasing statement or action used to persuade someone gently."
    },
    {
        "id": "eiken_1_fill_in_aspersion_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The board of directors warned the executive that casting any further _______ on the firm's leadership would result in immediate dismissal.",
        "options": ["aspersions", "blandishments", "calumnies", "conflagrations"],
        "correct": "aspersions",
        "hint": "💡 ニュアンスヒント:\n取締役会は、会社の指導部に対してこれ以上「中傷（泥を塗る発言）」を投げかけるなら、ただちに解雇処分に処すだろうとその役員に警告しました。",
        "explanation": "【正解  】aspersions\n\n【日本語解説】\n「即時解雇処分（immediate dismissal）」の警告を受ける原因となる、会社の指導部（leadership）に対する攻撃は、名誉を汚す「中傷、そしり（casting aspersions on ~）」であると帰結するのがビジネスの法規として完璧です。\n\n【英語解説】\n'Aspersion' means an attack on the reputation or integrity of someone; highly critical and damaging remark."
    },
    {
        "id": "eiken_1_fill_in_bilk_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The regulatory agency identified a complex Ponzi scheme designed to _______ unsuspecting retirees out of their life savings.",
        "options": ["bilk", "impugn", "admonish", "desecrate"],
        "correct": "bilk",
        "hint": "💡 ニュアンスヒント:\n規制当局は、疑うことを知らない退職者たちから生涯の蓄えを「騙し取る（詐取する）」ために設計された、複雑なポンジ・スキームを特定しました。",
        "explanation": "【正解】bilk\n\n【日本語解説】\n「詐欺の仕組みであるポンジ・スキーム（Ponzi scheme）」の目的は、人々の「生涯の蓄え（life savings）」を巧妙に「騙し取る、詐取する（bilk）」ことであると解釈するのが法的な犯罪分析として完璧です。\n\n【英語解説】\n'Bilk' means to obtain or withhold money from someone by deceit or without justification; cheat."
    },
    {
        "id": "eiken_1_fill_in_calumny_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The celebrity threatened legal action against the tabloid, describing its cover story as a malicious _______.",
        "options": ["calumny", "abnegation", "blandishment", "conflagration"],
        "correct": "calumny",
        "hint": "💡 ニュアンスヒント:\nそのセレブリティは、タブロイド紙の表紙記事を悪質な「中傷（デマの嘘）」であると表現し、法的措置をとると警告しました。",
        "explanation": "【正解】calumny\n\n【日本語解説】\n「法的措置をとると警告した（threatened legal action）」原因であるタブロイド紙のデタラメな捏造記事は、故意に名誉を傷つける悪質な「中傷、名誉毀損のデマ（calumny）」であると表現するのが法的対決として完璧です。\n\n【英語解説】\n'Calumny' is the making of false and defamatory statements about someone in order to damage their reputation."
    },
    {
        "id": "eiken_1_fill_in_cognizant_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The board of directors must remain fully _______ of regulatory updates to ensure compliance in international markets.",
        "options": ["cognizant", "insidious", "maudlin", "iconoclastic"],
        "correct": "cognizant",
        "hint": "💡 ニュアンスヒント:\n取締役会は、海外市場でのコンプライアンスを確実にするため、規制のアップデートを完全に「認識してい（知ってい）」なければなりません。",
        "explanation": "【正解】cognizant\n\n【日本語解説】\n「国際市場でのコンプライアンスを確実にする（ensure compliance）」ために、取締役会（board）が法律や規制の変更に対してとるべき態度は、それを完璧に「認識している、把握している（be cognizant of）」状態であることです。\n\n【英語解説】\n'Cognizant' means having knowledge or being aware of something; conscious."
    },
    {
        "id": "eiken_1_fill_in_conflagration_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "It took several teams of firefighters over forty-eight hours to bring the industrial park _______ under control.",
        "options": ["conflagration", "abnegation", "blandishment", "demagogue"],
        "correct": "conflagration",
        "hint": "💡 ニュアンスヒント:\n工業団地の「大火（猛火）」を制御下に置くために、消防士の複数のチームが48時間以上を要しました。",
        "explanation": "【正解】conflagration\n\n【日本語解説】\n「消防士の複数チームが48時間以上かけて消火に挑んだ（took firefighters over 48 hours to control）」という過酷な現場の災害状況から、発生していた事象は極めて激しい「大火、大火災（conflagration）」であると判断するのが完璧です。\n\n【英語解説】\n'Conflagration' is an extensive fire which destroys a great deal of land or property."
    },
    {
        "id": "eiken_1_fill_in_demagogue_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "Historians analyzed how the charismatic _______ exploited economic anxieties to consolidate absolute power.",
        "options": ["demagogue", "abnegation", "blandishment", "conflagration"],
        "correct": "demagogue",
        "hint": "💡 ニュアンスヒント:\n歴史学者たちは、そのカリスマ的な「扇動政治家」がどのように経済的安寧への不安を利用して絶対的権力を強化したかを分析しました。",
        "explanation": "【正解】demagogue\n\n【日本語解説】\n「人々の経済的不安（economic anxieties）を巧みに利用して、絶対的独裁権力を手中に収めたカリスマ的人物（charismatic person）」の政治的分類は、大衆扇動のプロである「扇動政治家、デマゴーグ（demagogue）」であると定義するのが歴史分析として完璧です。\n\n【英語解説】\n'Demagogue' is a political leader who seeks support by appealing to the desires and prejudices of ordinary people rather than by using rational argument."
    },
    {
        "id": "eiken_1_fill_in_insidious_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "High blood pressure is often described as an _______ threat because it quietly damages arteries without obvious symptoms.",
        "options": ["insidious", "mellifluous", "maudlin", "paradigmatic"],
        "correct": "insidious",
        "hint": "💡 ニュアンスヒント:\n高血圧は、明らかな症状なしに静かに動脈を傷つけるため、しばしば「知らぬ間に進行する（潜行性の）」脅威と表現されます。",
        "explanation": "【正解】insidious\n\n【日本語解説】\n「自覚症状がないまま、体内で静かに血管を破壊し続ける（quietly damages arteries without symptoms）」という高血圧（high blood pressure）の恐ろしい病理的性質は、「知らぬ間に忍び寄る、潜行性の（insidious）」という形容詞が完璧に合致します。\n\n【英語解説】\n'Insidious' means proceeding in a gradual, subtle way, but with highly harmful or destructive effects."
    },
    {
        "id": "eiken_1_fill_in_maudlin_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The movie's soundtrack was criticized as overly _______, using exaggerated violin solos to force emotional reactions from the audience.",
        "options": ["maudlin", "acrimonious", "insidious", "iconoclastic"],
        "correct": "maudlin",
        "hint": "💡 ニュアンスヒント:\nその映画のサウンドトラックは、観客から感情的な反応を強いるために大げさなバイオリンのソロを使用しており、過度に「感傷的（お涙頂戴）」であるとして批判されました。",
        "explanation": "【正解】maudlin\n\n【日本語解説】\n「過剰で大げさな音楽（exaggerated violin solos）を使って、観客の涙を無理やり搾り取ろうとする（force emotional reactions）」安易な演出に対する批判的表現は、「安っぽくお涙頂戴の、感傷的すぎる（maudlin）」が最も相応しいです。\n\n【英語解説】\n'Maudlin' means self-pityingly or tearfully sentimental, often through drunkenness or poor artistic choices."
    },
    {
        "id": "eiken_1_fill_in_iconoclastic_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The designer's _______ collection challenged all established norms of gender expression in high fashion.",
        "options": ["iconoclastic", "antediluvian", "insidious", "penurious"],
        "correct": "iconoclastic",
        "hint": "💡 ニュアンスヒント:\nそのデザイナーの「因習打破の（伝統否定的な）」コレクションは、ハイファッションにおけるジェンダー表現の確立されたすべての規範に挑戦しました。",
        "explanation": "【正解】iconoclastic\n\n【日本語解説】\n「ハイファッション界の確立されたすべての既存規範（norms of gender expression）に真っ向から挑戦して打ち破った」というアプローチは、既成の価値観や偶像を破壊する「因習打破の、伝統にとらわれない（iconoclastic）」と賞賛するのが完璧です。\n\n【英語解説】\n'Iconoclastic' means criticizing or attacking cherished beliefs or established institutions; highly revolutionary."
    },
    {
        "id": "eiken_1_fill_in_palliative_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "While the short-term cash injection kept the business afloat, it was merely a _______ solution that did not fix the core structural deficit.",
        "options": ["palliative", "mellifluous", "paradigmatic", "vituperative"],
        "correct": "palliative",
        "hint": "💡 ニュアンスヒント:\n短期的な資金注入によってビジネスは持ちこたえましたが、それは中核的な構造的赤字を解決しない、単なる「一時しのぎの（痛みを和らげる）」解決策に過ぎませんでした。",
        "explanation": "【正解】palliative\n\n【日本語解説】\n「会社の根本的な構造的赤字（core structural deficit）を一切解決せず、単に延命しただけの短期的な資金注入（short-term cash injection）」の性質は、応急処置である「一時しのぎの、対症療法的な（palliative）」解決策であると見抜くのがビジネス分析として完璧です。\n\n【英語解説】\n'Palliative' describes a remedy or medicine that alleviates pain or symptoms without curing the underlying cause."
    },
    {
        "id": "eiken_1_fill_in_paradigmatic_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The company's lean manufacturing model is widely studied as a _______ example of operational efficiency.",
        "options": ["paradigmatic", "antediluvian", "insidious", "penurious"],
        "correct": "paradigmatic",
        "hint": "💡 ニュアンスヒント:\nその企業のリーン生産方式モデルは、業務効率化の「模範的な（典型となる）」例として広く研究されています。",
        "explanation": "【正解】paradigmatic\n\n【日本語解説】\n「業務効率（operational efficiency）の代表格として世界中から広く研究・模倣されている」という事実から、その企業の生産モデルは、まさに「模範的な、教科書的な典型（paradigmatic）」であると定義するのがビジネススクールのケーススタディとして完璧です。\n\n【英語解説】\n'Paradigmatic' means serving as a typical example, pattern, or model of something."
    },
    {
        "id": "eiken_1_fill_in_penurious_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The landlord's _______ refusal to replace the broken heating system during sub-zero temperatures sparked outrage among the tenants.",
        "options": ["penurious", "mellifluous", "paradigmatic", "sycophantic"],
        "correct": "penurious",
        "hint": "💡 ニュアンスヒント:\n氷点下の気温の中で、壊れた暖房システムを交換することを拒否した家主の「しみったれた（極度にけちな）」態度は、店借人たちの激しい怒りを引き起こしました。",
        "explanation": "【正解】penurious\n\n【日本語解説】\n「氷点下の極寒（sub-zero temperatures）であるにもかかわらず、お金を惜しんで暖房システムの交換を拒絶した」という家主（landlord）の非人道的な態度は、極めてドケチで金を出したくない「しみったれた、吝嗇な（penurious）」性格に由来すると解釈するのが完璧です。\n\n【英語解説】\n'Penurious' means extremely poor, or poverty-stricken; excessively parsimonious or mean with money."
    },
    {
        "id": "eiken_1_fill_in_sycophantic_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "Tired of the _______ flattery of his subordinates, the director sought external consultants to obtain honest feedback.",
        "options": ["sycophantic", "acrimonious", "insidious", "vituperative"],
        "correct": "sycophantic",
        "hint": "💡 ニュアンスヒント:\n部下たちの「へつらう（阿諛追従の）」お世辞にうんざりした取締役は、正直なフィードバックを得るために外部のコンサルタントを求めました。",
        "explanation": "【正解】sycophantic\n\n【日本語解説】\n「部下たちのお世辞（flattery of subordinates）に心からうんざりし、耳の痛い正直な意見（honest feedback）を求めた」という取締役の動機から、部下たちの態度は保身と出世のための「へつらう、ゴマをすりまくる（sycophantic）」性質であったと定義するのが完璧です。\n\n【英語解説】\n'Sycophantic' means behaving or reacting in an obsequious way in order to gain advantage from authority."
    },
    {
        "id": "eiken_1_fill_in_vituperative_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The political campaign descended into a series of _______ attacks that alienated undecided voters.",
        "options": ["vituperative", "antediluvian", "mellifluous", "paradigmatic"],
        "correct": "vituperative",
        "hint": "💡 ニュアンスヒント:\nその政治キャンペーンは、態度を決めていない有権者たちを遠ざけるような、一連の「罵るような（悪口雑言の）」非難合戦へと堕落しました。",
        "explanation": "【正解】vituperative\n\n【日本語解説】\n「有権者を呆れさせて遠ざけた（alienated undecided voters）」という、キャンペーン中の感情的で下品な攻撃（attacks）の性質は、互いを汚い言葉で罵り合う「罵倒に満ちた、悪口雑言の（vituperative）」ものであると解釈するのが完璧です。\n\n【英語解説】\n'Vituperative' means uttering or given to censure; containing or characterized by harsh, abusive condemnation."
    },
    {
        "id": "eiken_1_fill_in_admonish_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The compliance officer had to _______ the sales team for failing to properly document customer consent forms.",
        "options": ["admonish", "impugn", "desecrate", "exhort"],
        "correct": "admonish",
        "hint": "💡 ニュアンスヒント:\nコンプライアンス担当者は、顧客の同意書の文書化を怠ったとして、営業チームを「諭す（注意する）」必要がありました。",
        "explanation": "【正解】admonish\n\n【日本語解説】\n「顧客同意書の適切な管理・記録を怠った（failing to document consent forms）」という明確な業務上のルール違反に対し、コンプライアンス管理職（compliance officer）が行うべき公の職務行動は、過ちを公式に「注意する、教え諭す（admonish）」ことです。\n\n【英語解説】\n'Admonish' means to warn or reprimand someone firmly; advise or urge someone earnestly."
    },
    {
        "id": "eiken_1_fill_in_deprecate_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "Traditional educators strongly _______ the reliance on artificial intelligence tools for writing assignments.",
        "options": ["deprecate", "impugn", "desecrate", "exhort"],
        "correct": "deprecate",
        "hint": "💡 ニュアンスヒント:\n伝統的な教育者たちは、作文課題において人工知能ツールに依存することに強く「不賛成を唱えて（非難して）」います。",
        "explanation": "【正解】deprecate\n\n【日本語解説】\n「作文課題でAIを利用する安易な依存傾向（reliance on AI tools for writing）」に対して、既存の伝統的スタイルを誇る教育者たち（traditional educators）が示すのは、公の強い「不賛成、非難（deprecate）」の態度であると解釈するのが完璧です。\n\n【英語解説】\n'Deprecate' means to express strong disapproval of something; play down or belittle."
    },
    {
        "id": "eiken_1_fill_in_desecrate_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "Angered by the court's decision, protesters attempted to _______ the memorial dedicated to the nation's founders.",
        "options": ["desecrate", "impugn", "admonish", "exhort"],
        "correct": "desecrate",
        "hint": "💡 ニュアンスヒント:\n裁判所の決定に怒った抗議者たちは、建国者たちに捧げられた記念碑の「神聖を汚そう（損壊・冒涜しよう）」と試みました。",
        "explanation": "【正解】desecrate\n\n【日本語解説】\n「怒った抗議者たちが、建国者たちのために設置された歴史的・国家的シンボルである記念碑（memorial）に対して行った破壊的行動」は、その神聖さや価値を乱暴に破壊する「神聖を汚す、冒涜する（desecrate）」であると表現するのが完璧です。\n\n【英語解説】\n'Desecrate' means to treat a sacred place or object with violent disrespect; violate."
    },
    {
        "id": "eiken_1_fill_in_exhort_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The political activist used his speech to _______ citizens to register and vote in the upcoming election.",
        "options": ["exhort", "impugn", "deprecate", "desecrate"],
        "correct": "exhort",
        "hint": "💡 ニュアンスヒント:\nその政治活動家は、来たる選挙において登録して投票するよう、スピーチを使って市民たちに「熱心に勧め（促し）」ました。",
        "explanation": "【正解】exhort\n\n【日本語解説】\n「選挙での有権者登録と投票の呼びかけ（vote in the upcoming election）」に向けて、活動家（activist）がスピーチ（speech）を用いて市民たちに働きかけた情熱的行動は、「熱心に勧める、強く説得して促す（exhort）」が完璧に合致します。\n\n【英語解説】\n'Exhort' means to strongly encourage or urge someone to do something."
    },
    {
        "id": "eiken_1_fill_in_shed_light_on_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The lead researcher presented new archaeological findings that _______ the daily lives of ancient Roman citizens.",
        "options": [
            "shed light on",
            "took precedence over",
            "fell short of",
            "cast doubt on"
        ],
        "correct": "shed light on",
        "hint": "💡 ニュアンスヒント:\n主任研究員は、古代ローマ市民の日常生活を「明らかにする（光を当てる）」新しい考古学的発見を発表しました。",
        "explanation": "【正解】shed light on\n\n【日本語解説】\n「新しい考古学的発見（new findings）が、これまで未知だった古代市民の日常生活（daily lives）に対して果たした役割」は、闇に包まれていた歴史の謎を「明らかにする、解明する（shed light on）」であるとするのが学術・発見の文脈として完璧です。\n\n【英語解説】\n'Shed light on' means to make something clearer, easier to understand, or fully revealed."
    },
    {
        "id": "eiken_1_fill_in_give_rise_to_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The rapid development of autonomous driving technology is bound to _______ complex legal and ethical questions.",
        "options": [
            "give rise to",
            "keep pace with",
            "come to grips with",
            "pay tribute to"
        ],
        "correct": "give rise to",
        "hint": "💡 ニュアンスヒント:\n自動運転技術の急速な発展は、複雑な法的および倫理的質問を「引き起こす（生じさせる）」可能性が極めて高いです。",
        "explanation": "【正解】give rise to\n\n【日本語解説】\n「自動運転というこれまでにない最先端技術の出現（rapid development of technology）」が、新しく引き起こす社会全体の法的・倫理的議論（legal questions）の発生は、新たな事態を「引き起こす、生じさせる（give rise to）」と表現するのが論理的に完璧です。\n\n【英語解説】\n'Give rise to' means to cause something to happen or exist, especially a situation or issue."
    },
    {
        "id": "eiken_1_fill_in_keep_pace_with_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "Many educational institutions struggle to _______ the changing demands of the digital job market.",
        "options": [
            "keep pace with",
            "run the risk of",
            "bear fruit",
            "cast doubt on"
        ],
        "correct": "keep pace with",
        "hint": "💡 ニュアンスヒント:\n多くの教育機関が、デジタル雇用市場のめまぐるしく変化する要求に「遅れずについていく（歩調を合わせる）」ことに苦心しています。",
        "explanation": "【正解】keep pace with\n\n【日本語解説】\n「雇用市場の急速な要請変化（changing demands of job market）」という速いスピードに対して、教育機関のカリキュラム開発が「遅れをとることなく対応し続ける（keep pace with）」という競争的文脈において完璧な整合性を示します。\n\n【英語解説】\n'Keep pace with' means to go or move at the same speed as someone or something else; match progress."
    },
    {
        "id": "eiken_1_fill_in_come_to_grips_with_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The municipal government must urgently _______ the rising housing costs affecting low-income families.",
        "options": [
            "come to grips with",
            "fall short of",
            "gain ground",
            "lose ground"
        ],
        "correct": "come to grips with",
        "hint": "💡 ニュアンスヒント:\n地方自治体は、低所得世帯に影響を与えている住宅コストの上昇問題に、緊急に「真剣に取り組まなければ（向き合わなければ）」なりません。",
        "explanation": "【正解】come to grips with\n\n【日本語解説】\n「低所得者層を苦しめている深刻な住宅費高騰（rising housing costs）」という未解決の社会問題に対して、行政（government）が取るべき能動的態度は、現実から逃げずに「真剣に向き合い、取り組んで解決を図る（come to grips with）」ことです。\n\n【英語解説】\n'Come to grips with' means to begin to deal with or understand a difficult problem or situation directly."
    },
    {
        "id": "eiken_1_fill_in_run_the_risk_of_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "Investors who place all their capital in a single startup _______ losing their entire investment.",
        "options": [
            "run the risk of",
            "play a pivotal role in",
            "strike a balance between",
            "reap the benefits of"
        ],
        "correct": "run the risk of",
        "hint": "💡 ニュアンスヒント:\nすべての資金を単一のスタートアップ企業に投資する投資家は、全投資額を失う「危険を冒す（恐れがある）」ことになります。",
        "explanation": "【正解】run the risk of\n\n【日本語解説】\n「すべての資金を1つのベンチャー企業だけに集中投資する（all capital in a single startup）」という極めてハイリスクな行動が招く破滅的結果（losing entire investment）に対し、投資家は「〜という致命的結果を招く危険を自ら冒す（runs the risk of）」ことになります。\n\n【英語解説】\n'Run the risk of' means to do something that may result in an unwanted or dangerous outcome."
    },
    {
        "id": "eiken_1_fill_in_pay_tribute_to_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The university president delivered a moving speech to _______ the retired professor's decades of scientific achievements.",
        "options": [
            "pay tribute to",
            "take precedence over",
            "bring to light",
            "make headway"
        ],
        "correct": "pay tribute to",
        "hint": "💡 ニュアンスヒント:\n大学総長は、退職する教授の数十年にわたる科学的業績を「称える（敬意を表する）」ために、感動的なスピーチを行いました。",
        "explanation": "【正解】pay tribute to\n\n【日本語解説】\n「退職する教授の数十年の多大な科学的功績（professor's decades of achievements）に対して行われる公式スピーチ」の最上の目的は、偉大なる知性に対して公式に「敬意を表する、賛辞を送る（pay tribute to）」ことです。\n\n【英語解説】\n'Pay tribute to' means to show high respect and admiration for someone or their achievements publicly."
    },
    {
        "id": "eiken_1_fill_in_take_precedence_over_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The safety auditor emphasized that emergency evacuation procedures must always _______ aesthetic design elements.",
        "options": [
            "take precedence over",
            "fall short of",
            "strike a balance between",
            "set the stage for"
        ],
        "correct": "take precedence over",
        "hint": "💡 ニュアンスヒント:\n安全監査官は、緊急避難手順が常に美的デザイン要素「よりも優先されなければならない」と強調しました。",
        "explanation": "【正解】take precedence over\n\n【日本語解説】\n「人命に直結する避難手順（evacuation procedures）」と「建物の見栄え（aesthetic design）」の比較において、安全の観点から前者が「絶対に優先される（take precedence over）」べきであるという義務的・論理的関係が完璧に成り立ちます。\n\n【英語解説】\n'Take precedence over' means to be considered more important than something else, or to occur first."
    },
    {
        "id": "eiken_1_fill_in_fall_short_of_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "Despite their massive advertising campaign, the new smartphone's first-month sales figures _______ the target.",
        "options": [
            "fell short of",
            "shed light on",
            "bore fruit",
            "gained ground"
        ],
        "correct": "fell short of",
        "hint": "💡 ニュアンスヒント:\n大規模な広告キャンペーンにもかかわらず、その新しいスマートフォンの初月の売上数値は目標に「達しませんでした」。",
        "explanation": "【正解】fell short of\n\n【日本語解説】\n「巨額の広告を打ったにもかかわらず（Despite massive campaign）」という逆接の導入から、結果としての売上数値（sales figures）が当初の販売目標（target）に対して「届かなかった、及ばなかった（fell short of）」と冷静に報告するのが完璧です。\n\n【英語解説】\n'Fall short of' means to fail to meet or reach a particular standard, goal, or expectation."
    },
    {
        "id": "eiken_1_fill_in_bear_fruit_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The government is hopeful that the newly implemented green energy subsidies will soon _______.",
        "options": [
            "bear fruit",
            "lose ground",
            "take for granted",
            "lose sight of"
        ],
        "correct": "bear fruit",
        "hint": "💡 ニュアンスヒント:\n政府は、新たに実施されたグリーンエネルギー補助金制度が間もなく「実を結ぶ（成果を上げる）」ことを期待しています。",
        "explanation": "【正解】bear fruit\n\n【日本語解説】\n「新たに多額の投資・実施をした補助金制度（subsidies）が、早期にもたらすべき前向きな結果」は、努力や投資が「実を結ぶ、成果として結実する（bear fruit）」ことです。\n\n【英語解説】\n'Bear fruit' means to yield positive, successful, or profitable results after effort."
    },
    {
        "id": "eiken_1_fill_in_play_a_pivotal_role_in_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "Microfinance institutions are widely recognized to _______ reducing poverty in developing nations.",
        "options": [
            "play a pivotal role in",
            "run the risk of",
            "cast doubt on",
            "stand to reason"
        ],
        "correct": "play a pivotal role in",
        "hint": "💡 ニュアンスヒント:\nマイクロファイナンス（小口無担保融資）機関は、途上国における貧困削減において「極めて重要な役割を果たしている」と広く認められています。",
        "explanation": "【正解】play a pivotal role in\n\n【日本語解説】\n「途上国の貧困削減（reducing poverty）」に対する「マイクロファイナンス機関（microfinance institutions）」の計り知れない高い貢献度は、物事を動かす要となる「中心的な役割を果たす（play a pivotal role in）」と評価するのが開発経済学として完璧です。\n\n【英語解説】\n'Play a pivotal role in' means to be highly instrumental or critical in the success or occurrence of something."
    },
    {
        "id": "eiken_1_fill_in_cast_doubt_on_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The discovery of conflicting transaction logs immediately _______ the CFO's claims of innocence.",
        "options": [
            "cast doubt on",
            "brought to light",
            "made headway",
            "went hand in hand with"
        ],
        "correct": "cast doubt on",
        "hint": "💡 ニュアンスヒント:\n矛盾する取引ログの発見は、CFOの無実の主張にただちに「疑念を投げかけました」。",
        "explanation": "【正解】cast doubt on\n\n【日本語解説】\n「CFOの身の潔白の主張（claims of innocence）」に対して、「改ざんや矛盾を示す取引ログ（conflicting transaction logs）」が突きつけたのは、その主張の信憑性を根底から覆す「疑いの影を投げかける、疑問視する（cast doubt on）」行動です。\n\n【英語解説】\n'Cast doubt on' means to cause something to be doubted, questioned, or seen as unreliable."
    },
    {
        "id": "eiken_1_fill_in_bring_to_light_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The internal audit succeeded to _______ several cases of financial mismanagement within the purchasing department.",
        "options": [
            "bring to light",
            "take precedence over",
            "lose ground",
            "take for granted"
        ],
        "correct": "bring to light",
        "hint": "💡 ニュアンスヒント:\n内部監査は、購買部門内でのいくつかの財務管理ミスの事例を「明るみに出す（解明する）」ことに成功しました。",
        "explanation": "【正解】bring to light\n\n【日本語解説】\n「内部監査（internal audit）の主たる成功実績」は、社内に隠されていた「財務不正や管理ミス（mismanagement）」を公の場へ引きずり出して「明るみに出す、解明する（bring to light）」ことです。\n\n【英語解説】\n'Bring to light' means to reveal, expose, or make public something that was previously hidden or secret."
    },
    {
        "id": "eiken_1_fill_in_gain_ground_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The reformist party's anti-corruption platform has started to _______ among urban voters ahead of the election.",
        "options": [
            "gain ground",
            "lose ground",
            "take account of",
            "put an end to"
        ],
        "correct": "gain ground",
        "hint": "💡 ニュアンスヒント:\nその改革派政党の反汚職プラットフォーム（公約）は、選挙を前にして都市部の有権者の間で「支持を得（勢力を増し）」始めています。",
        "explanation": "【正解】gain ground\n\n【日本語解説】\n「選挙前の有権者（voters）の間での、改革派政党のクリーンな公約（anti-corruption platform）の動向」として好ましいのは、着実に人々の共感を呼び「支持を獲得し、優勢になる（gain ground）」ことです。\n\n【英語解説】\n'Gain ground' means to become more popular, widely accepted, or successful over time."
    },
    {
        "id": "eiken_1_fill_in_lose_ground_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "Analysts warned that the brand would _______ to tech-savvy competitors if it failed to launch an e-commerce platform.",
        "options": [
            "lose ground",
            "shed light on",
            "play a pivotal role in",
            "make headway"
        ],
        "correct": "lose ground",
        "hint": "💡 ニュアンスヒント:\nアナリストたちは、もしそのブランドが電子商取引プラットフォームの立ち上げに失敗すれば、テクノロジーに精通した競合他社に対して「劣勢になる（シェアを奪われる）」だろうと警告しました。",
        "explanation": "【正解】lose ground\n\n【日本語解説】\n「ECサイトの立ち上げ失敗（failed to launch e-commerce）」という時代遅れの悪手により、ブランドが「競合他社（competitors）に対して」陥る悲惨な状況は、市場シェアや「支持を失い、劣勢に立たされる（lose ground）」ことです。\n\n【英語解説】\n'Lose ground' means to become less popular, successful, or accepted, typically in a competitive field."
    },
    {
        "id": "eiken_1_fill_in_strike_a_balance_between_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The Federal Reserve's primary challenge is to _______ economic growth and inflation control.",
        "options": [
            "strike a balance between",
            "run the risk of",
            "take for granted",
            "set the stage for"
        ],
        "correct": "strike a balance between",
        "hint": "💡 ニュアンスヒント:\n連邦準備制度（FRB）の第一の課題は、経済成長とインフレ抑制の「間でバランスを取る（均衡点を見出す）」ことです。",
        "explanation": "【正解】strike a balance between\n\n【日本語解説】\n中央銀行（FRB）にとって、相反する関係にある「景気の拡大（economic growth）」と「インフレの沈静化（inflation control）」の二者択一を迫られるジレンマに対し、果たすべき責務は、双方の「間で健全なバランスを取る、妥協点を見出す（strike a balance between）」ことです。\n\n【英語解説】\n'Strike a balance between' means to choose a moderate course of action between two conflicting options or extremes."
    },
    {
        "id": "eiken_1_fill_in_make_headway_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "Despite the lack of public funding, the research team managed to _______ in developing the vaccine.",
        "options": [
            "make headway",
            "fall short of",
            "lose sight of",
            "comply with"
        ],
        "correct": "make headway",
        "hint": "💡 ニュアンスヒント:\n公的資金の不足にもかかわらず、その研究チームはワクチンの開発においてなんとか「前進する（進捗を遂げる）」ことができました。",
        "explanation": "【正解】make headway\n\n【日本語解説】\n「公的資金不足（lack of funding）」という厳しい逆風の中にあっても、研究チームがワクチン開発において「何とか粘り強く前進した、進捗を遂げた（make headway）」とするのが文脈的に完璧に一致します。\n\n【英語解説】\n'Make headway' means to make progress or move forward, especially when conditions are difficult or slow."
    },
    {
        "id": "eiken_1_fill_in_take_for_granted_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "Having lived in a democratic society all her life, she had come to _______ her personal liberties.",
        "options": [
            "take for granted",
            "give rise to",
            "cast doubt on",
            "stand to reason"
        ],
        "correct": "take for granted",
        "hint": "💡 ニュアンスヒント:\n生涯を通じて民主主義社会で暮らしてきたため、彼女は自らの個人的な自由を「当然のことと思う（ありがたみを忘れる）」ようになってしまっていました。",
        "explanation": "【正解】take for granted\n\n【日本語解説】\n「一生を民主的で平和な社会で過ごした（lived in a democratic society all her life）」結果として陥りがちなのは、その特権や自由（liberties）の恩恵や価値を「あって当然と思い込み、感謝を忘れてしまう（take for granted）」心理です。\n\n【英語解説】\n'Take for granted' means to fail to properly appreciate something or someone, typically through familiarity."
    },
    {
        "id": "eiken_1_fill_in_lose_sight_of_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "Amid the excitement of rapid expansion, the startup must not _______ its core customer-first values.",
        "options": [
            "lose sight of",
            "pay tribute to",
            "reap the benefits of",
            "go hand in hand with"
        ],
        "correct": "lose sight of",
        "hint": "💡 ニュアンスヒント:\n急速な拡大への興奮の只中にあっても、スタートアップ企業はその核心である「顧客第一主義の価値観」を「見失っては」なりません。",
        "explanation": "【正解】lose sight of\n\n【日本語解説】\n「事業の急拡大による熱狂（excitement of rapid expansion）」の渦中にあっても、企業が絶対に忘れてはならない、最も大切な原点・顧客第一の価値観（core customer-first values）を「見失う、ないがしろにする（lose sight of）」べきではないという警告です。\n\n【英語解説】\n'Lose sight of' means to forget, ignore, or overlook an important primary goal or principle."
    },
    {
        "id": "eiken_1_fill_in_reap_the_benefits_of_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The nation is now beginning to _______ its long-term investments in high-speed rail infrastructure.",
        "options": [
            "reap the benefits of",
            "run the risk of",
            "lose ground",
            "put an end to"
        ],
        "correct": "reap the benefits of",
        "hint": "💡 ニュアンスヒント:\nその国は今、高速鉄道インフラへの長期的な投資の「恩恵を享受し（利益を収穫し）」始めています。",
        "explanation": "【正解】reap the benefits of\n\n【日本語解説】\n「過去に行った長期的で莫大な鉄道インフラ投資（long-term investments）」の結果として、国家が今ようやく「その果実や恩恵を享受し始める、利益を回収する（reap the benefits of）」という論理が完璧に成り立ちます。\n\n【英語解説】\n'Reap the benefits of' means to receive the good results of your own previous hard work or investments."
    },
    {
        "id": "eiken_1_fill_in_set_the_stage_for_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The discovery of the new superconducting material is expected to _______ a revolution in electronics.",
        "options": [
            "set the stage for",
            "fall short of",
            "bring to light",
            "take account of"
        ],
        "correct": "set the stage for",
        "hint": "💡 ニュアンスヒント:\n新しい超伝導材料の発見は、エレクトロニクスにおける革命の「お膳立てをする（舞台を整える）」と期待されています。",
        "explanation": "【正解】set the stage for\n\n【日本語解説】\n「新しい常温超伝導物質の大発見（discovery of superconducting material）」が、電子工学の劇的革命（revolution）に対して果たす前提条件は、その大飛躍への「お膳立てをする、下地・舞台を整える（set the stage for）」ことです。\n\n【英語解説】\n'Set the stage for' means to prepare the conditions that make it possible for something next to happen."
    },
    {
        "id": "eiken_1_fill_in_take_account_of_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "When designing public parks, landscape architects must _______ the accessibility needs of disabled citizens.",
        "options": [
            "take account of",
            "cast doubt on",
            "lose sight of",
            "stand to reason"
        ],
        "correct": "take account of",
        "hint": "💡 ニュアンスヒント:\n公共の公園を設計する際、造園設計家は障害を持つ市民のアクセシビリティの必要性を「考慮に入れ」なければなりません。",
        "explanation": "【正解】take account of\n\n【日本語解説】\n「公共公園の設計（designing public parks）」において、デザイナーが「バリアフリーや障害者対応の必要性（accessibility needs）」に対してとるべき当然の配慮は、それを「計算に入れる、考慮に入れる（take account of）」ことです。\n\n【英語解説】\n'Take account of' means to consider or pay attention to certain facts or factors when making a decision."
    },
    {
        "id": "eiken_1_fill_in_put_an_end_to_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The international community urged the warring factions to sign a ceasefire to _______ the civilian suffering.",
        "options": [
            "put an end to",
            "shed light on",
            "bear fruit",
            "make headway"
        ],
        "correct": "put an end to",
        "hint": "💡 ニュアンスヒント:\n国際社会は戦闘状態にある派閥に対し、民間人の苦しみに「終止符を打つ（終わらせる）」ために停戦協定に署名するよう促しました。",
        "explanation": "【正解】put an end to\n\n【日本語解説】\n「停戦協定（ceasefire）」の究極の目的は、戦闘によって引き起こされている「一般市民の深刻な苦痛（civilian suffering）」を直ちに「終わらせる、これに終止符を打つ（put an end to）」ことであると帰結するのが人道的・国際的に完璧です。\n\n【英語解説】\n'Put an end to' means to stop or abolish something that has been continuing for a long time."
    },
    {
        "id": "eiken_1_fill_in_stand_to_reason_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "If you do not invest in staff training, it would _______ that your customer service standards will decline.",
        "options": [
            "stand to reason",
            "run the risk of",
            "take for granted",
            "set the stage for"
        ],
        "correct": "stand to reason",
        "hint": "💡 ニュアンスヒント:\nスタッフ教育に投資しなければ、カスタマーサービスの基準が低下するのは「当然のことである（論理的自明である）。」",
        "explanation": "【正解】stand to reason\n\n【日本語解説】\n「スタッフ研修に一切出資しない（not invest in staff training）」という前提から、「接客のクオリティが著しく低下する（customer service will decline）」という結果になるのは「理の当然である、論理的自明である（stand to reason）」と結論づけるのが完璧です。\n\n【英語解説】\n'Stand to reason' means to be logical, obvious, or highly clear based on the circumstances."
    },
    {
        "id": "eiken_1_fill_in_go_hand_in_hand_with_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "Sociological studies demonstrate that higher literacy rates always _______ lower crime rates in major urban areas.",
        "options": [
            "go hand in hand with",
            "fall short of",
            "cast doubt on",
            "make headway"
        ],
        "correct": "go hand in hand with",
        "hint": "💡 ニュアンスヒント:\n社会学の研究は、大都市圏において、より高い識字率が常により低い犯罪率と「密接に関連している（切り離せない）」ことを示しています。",
        "explanation": "【正解】go hand in hand with\n\n【日本語解説】\n「教育レベルの向上である高い識字率（higher literacy）」と「社会の安定である低い犯罪率（lower crime）」という2つの肯定的な社会相関現象は、常に「手を取り合ってセットで並行する、密接に関連している（go hand in hand with）」と定義するのが社会分析として完璧です。\n\n【英語解説】\n'Go hand in hand' means to be closely associated, aligned, or to occur together naturally."
    },
    {
        "id": "eiken_1_fill_in_comply_with_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 短文空所補充",
        "question": "The pharmaceutical company was fined heavily for failing to _______ international clinical trial standards.",
        "options": [
            "comply with",
            "shed light on",
            "play a pivotal role in",
            "take account of"
        ],
        "correct": "comply with",
        "hint": "💡 ニュアンスヒント:\nその製薬会社は、国際的な臨床試験基準に「従う（遵守する）」ことを怠ったため、多額の罰金を科されました。",
        "explanation": "【正解】comply with\n\n【日本語解説】\n「多額の罰金を科された（fined heavily）」原因となった、「臨床試験の国際的基準（clinical trial standards）」に対する怠慢（failing to ~）は、基準を「遵守すること、それに従うこと（comply with）」を怠ったためであるとするのが法務的に完璧です。\n\n【英語解説】\n'Comply with' means to act in accordance with a wish, command, rule, or regulatory standard."
    }
];

// closingBracketIndex から先を置換する
const insertion = ",\n" + newFillIn.map(q => JSON.stringify(q, null, 4)).join(",\n");
const result = fileContent.substring(0, closingBracketIndex) + insertion + fileContent.substring(closingBracketIndex);

fs.writeFileSync(filePath, result, 'utf8');
console.log("SUCCESS: Injected 50 fill-in questions successfully!");
