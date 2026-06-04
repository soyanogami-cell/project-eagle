import fs from 'fs';

const filePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_1/vocab_units.js';
let fileContent = fs.readFileSync(filePath, 'utf8');

console.log("=== Injecting 15th Cycle Vocab Questions Part 1 (25 Words) ===");

const marker = 'export const eiken_1_fill_in_blank_questions';
const markerIndex = fileContent.indexOf(marker);

if (markerIndex === -1) {
    throw new Error("Could not find the target fill_in_blank marker in the file.");
}

const vocabSub = fileContent.substring(0, markerIndex);
const closingBracketIndex = vocabSub.lastIndexOf('];');

if (closingBracketIndex === -1) {
    throw new Error("Could not find the closing bracket of vocab questions.");
}

// 追記する単語クイズ25問の完全データ（IDサフィックス: _15）
const newQuestions = [
    {
        "id": "eiken_1_vocab_acrimonious_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "acrimonious",
        "options": ["険悪な、とげとげしい、辛辣な", "穏やかな、平和的な", "極めて陽気な、活気のある", "単調な、変化のない"],
        "correct": "険悪な、とげとげしい、辛辣な",
        "hint": "💡 品詞: adjective (形容詞) / 議論や人間関係、離婚などがトゲトゲしく険悪である様子",
        "explanation": "【品詞】adjective (形容詞)\n【意味】険悪な、とげとげしい、辛辣な\n【例文】The meeting ended in an acrimonious debate over budget allocations.\n【訳】会議は、予算配分をめぐる険悪な（とげとげしい）議論のうちに幕を閉じた。\n\n💡【プロのアドバイス】\nラテン語の 'acer'（鋭い、酸っぱい）に由来し、敵意や怒りに満ちた言動（acrimonious dispute / divorce）を格調高く表します。"
    },
    {
        "id": "eiken_1_vocab_antediluvian_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "antediluvian",
        "options": ["大昔の、極めて古い、時代遅れの", "最先端の、現代的な", "非常に知的な、賢明な", "一時的な、はかない"],
        "correct": "大昔の、極めて古い、時代遅れの",
        "hint": "💡 品詞: adjective (形容詞) / 聖書のノアの洪水（deluge）以前の、という意味から転じて極めて古い様子",
        "explanation": "【品詞】adjective (形容詞)\n【意味】大昔の、極めて古い、時代遅れの\n【例文】His antediluvian attitudes toward technology make him hard to work with.\n【訳】彼のテクノロジーに対する時代遅れの（大昔のような）態度のせいで、一緒に働くのが難しい。\n\n💡【プロのアドバイス】\n'old-fashioned' や 'outdated' の最上級のユーモラス・あるいは批判的な表現です。骨董品のような古い考え方（antediluvian ideas）を表現するのに最適です。"
    },
    {
        "id": "eiken_1_vocab_deleterious_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "deleterious",
        "options": ["有害な、害を及ぼす", "有益な、健康によい", "喜びをもたらす、心地よい", "明確な、疑いのない"],
        "correct": "有害な、害を及ぼす",
        "hint": "💡 品詞: adjective (形容詞) / 健康や環境、関係性などにゆっくりと深刻なダメージを与えること",
        "explanation": "【品詞】adjective (形容詞)\n【意味】有害な、害を及ぼす\n【例文】Smoking has a highly deleterious effect on long-term physical health.\n【訳】喫煙は、長期的な身体の健康に対して極めて有害な（害を及ぼす）影響を与える。\n\n💡【プロのアドバイス】\n'harmful' や 'damaging' の極めて学術的な同義語です。環境汚染や健康被害（deleterious effects）の論説で頻出します。"
    },
    {
        "id": "eiken_1_vocab_impugn_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "impugn",
        "options": ["〜に疑問を呈する、非難する、異議を唱える", "〜を称賛する、擁護する", "〜を明確にする、説明する", "〜を模倣する、真似る"],
        "correct": "〜に疑問を呈する、非難する、異議を唱える",
        "hint": "💡 品詞: verb (動詞) / 他人の誠実さや動機、能力に対して「本当なのか」と公に異議を唱えること",
        "explanation": "【品詞】verb (動詞)\n【意味】〜に疑問を呈する、非難する、異議を唱える\n【例文】The defense attorney attempted to impugn the credibility of the key witness.\n【訳】弁護人は、主要な目撃者の信憑性に疑問を呈しよう（公に異議を唱えよう）とした。\n\n💡【プロのアドバイス】\n'challenge' や 'call into question' の格調高い司法・論戦用の語彙です。相手の誠実さ（impugn someone's integrity）を疑う際に用いられます。"
    },
    {
        "id": "eiken_1_vocab_mellifluous_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "mellifluous",
        "options": ["甘美な、滑らかに流れる、心地よい", "耳障りな、不快な", "大声の、叫ぶような", "冷淡な、感情を欠いた"],
        "correct": "甘美な、滑らかに流れる、心地よい",
        "hint": "💡 品詞: adjective (形容詞) / ハチミツ（mel）が流れる（flu）ように甘く滑らかな声や音楽の形容",
        "explanation": "【品詞】adjective (形容詞)\n【意味】甘美な、滑らかに流れる、心地よい\n【例文】The singer charmed the audience with her mellifluous voice.\n【訳】その歌手は、彼女の甘美な（滑らかに流れるような）声で聴衆を魅了した。\n\n💡【プロのアドバイス】\n音の響きの美しさを称える極上の単語です。'mellifluous sound / voice / tone'（甘美な響き・声・音色）として文学的に使われます。"
    },
    {
        "id": "eiken_1_vocab_abnegation_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "abnegation",
        "options": ["自己否定、権利放棄、克己", "自己主張、権利擁護", "怠惰、職務怠慢", "贅沢、享楽"],
        "correct": "自己否定、権利放棄、克己",
        "hint": "💡 品詞: noun (名詞) / 自らの利益や権限、欲望をあえて捨てること（特に道徳的・宗教的な理由）",
        "explanation": "【品詞】noun (名詞)\n【意味】自己否定、権利放棄、克己\n【例文】Her life of self-abnegation and devotion to the poor inspired millions.\n【訳】彼女の自己否定（克己）と貧困層への献身の生涯は、何百万人もの人々にインスピレーションを与えた。\n\n💡【プロのアドバイス】\n'self-abnegation'（自己犠牲、克己）の形で使われることが非常に多いです。宗教的な修行や、極めて倫理的な生き方を表す名詞です。"
    },
    {
        "id": "eiken_1_vocab_blandishment_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "blandishment",
        "options": ["お世辞、甘言、おべっか", "厳しい批判、叱責", "正直な告白、暴露", "沈黙、無回答"],
        "correct": "お世辞、甘言、おべっか",
        "hint": "💡 品詞: noun (名詞) / 相手を意のままに動かすために用いる甘い言葉や愛想の良いお世辞（通常は複数形）",
        "explanation": "【品詞】noun (名詞)\n【意味】お世辞、甘言、おべっか\n【例文】Despite his blandishments, she refused to sign the contract.\n【訳】彼のお世辞（甘言）にもかかわらず、彼女はその契約書への署名を拒否した。\n\n💡【プロのアドバイス】\n'flattery' のアカデミックな同義語で、通常は `blandishments` と複数形で使われ、人を甘い言葉でそそのかす行為を批判的に表現します。"
    },
    {
        "id": "eiken_1_vocab_aspersion_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "aspersion",
        "options": ["中傷、そしり、名誉毀損", "称賛、公式の推薦", "調査、分析", "許し、和解"],
        "correct": "中傷、そしり、名誉毀損",
        "hint": "💡 品詞: noun (名詞) / 他人の名誉や誠実さに泥を塗るような中傷的発言（特に cast aspersions on の形）",
        "explanation": "【品詞】noun (名詞)\n【意味】中傷、そしり、名誉毀損\n【例文】I do not wish to cast aspersions on my opponent's integrity, but the facts speak for themselves.\n【訳】対立候補の誠実さを中傷する（泥を塗る）つもりはありませんが、事実がすべてを物語っています。\n\n💡【プロのアドバイス】\n英検1級の超定番表現 `cast aspersions on ~`（〜を中傷する、非難する）として必ず覚えておくべき最上位語彙です。"
    },
    {
        "id": "eiken_1_vocab_bilk_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "bilk",
        "options": ["〜を騙し取る、踏み倒す、詐取する", "〜を正当に支払う、弁済する", "〜を保護する、支援する", "〜を無視する、放置する"],
        "correct": "〜を騙し取る、踏み倒す、詐取する",
        "hint": "💡 品詞: verb (動詞) / 支払うべきお金を踏み倒したり、狡猾な詐欺によって他人から金を騙し取ること",
        "explanation": "【品詞】verb (動詞)\n【意味】〜を騙し取る、踏み倒す、詐取する\n【例文】The unscrupulous contractor tried to bilk the elderly couple out of their savings.\n【訳】その不謹慎な請負業者は、高齢の夫婦から彼らの蓄えを騙し取ろう（詐取しよう）とした。\n\n💡【プロのアドバイス】\n'cheat' や 'defraud'、'swindle' の強力なアカデミック同義語です。金銭的な詐欺犯罪の文脈で頻出します。"
    },
    {
        "id": "eiken_1_vocab_calumny_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "calumny",
        "options": ["中傷、悪口、名誉毀損", "真実、確かな証拠", "熱心な支持、擁護", "謝罪、謝罪声明"],
        "correct": "中傷、悪口、名誉毀損",
        "hint": "💡 品詞: noun (名詞) / 他人の評判を故意に傷つけるための悪質な嘘や中傷",
        "explanation": "【品詞】noun (名詞)\n【意味】中傷、悪口、名誉毀損\n【例文】The politician claimed that the allegations were nothing but political calumny.\n【訳】その政治家は、その疑惑は政治的な中傷（名誉毀損の嘘）に過ぎないと主張した。\n\n💡【プロのアドバイス】\n'slander' の極めて文芸的・知的な表現です。公人に対する悪質なデマや中傷の文脈で、強い嫌悪感を伴って用いられます。"
    },
    {
        "id": "eiken_1_vocab_cognizant_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "cognizant",
        "options": ["認識している、知っている、自覚している", "無知な、気づいていない", "無関心な、冷淡な", "知的な、優れた"],
        "correct": "認識している、知っている、自覚している",
        "hint": "💡 品詞: adjective (形容詞) / 状況や事実、リスクについて十分な意識や理解を持っていること（be cognizant of）",
        "explanation": "【品詞】adjective (形容詞)\n【意味】認識している、知っている、自覚している\n【例文】As leaders, we must be fully cognizant of the environmental impact of our decisions.\n【訳】リーダーとして、私たちは自らの決定が環境に与える影響を十分に認識していなければならない。\n\n💡【プロのアドバイス】\n'aware' や 'conscious' の最も重厚で知的なビジネス・外交表現です。'be cognizant of [something]' の形で必須となります。"
    },
    {
        "id": "eiken_1_vocab_conflagration_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "conflagration",
        "options": ["大火、大火事、突発的な大戦争", "小雨、霧雨", "洪水、大水害", "地震、地殻変動"],
        "correct": "conflagration",
        "hint": "💡 品詞: noun (名詞) / 街や森を焼き尽くすような破滅的な大火事、または国家間の衝突・大戦争の隠喩",
        "explanation": "【品詞】noun (名詞)\n【意味】大火、大火事、大戦争の勃発\n【例文】The small campfire quickly spread, causing a massive forest conflagration.\n【訳】小さなキャンプファイアが急速に広がり、大規模な森林大火災を引き起こした。\n\n💡【プロのアドバイス】\n物理的な大火（wildfireの強意語）だけでなく、国際紛争の「大炎上（military conflagration）」としても論説で非常によく見られます。"
    },
    {
        "id": "eiken_1_vocab_demagogue_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "demagogue",
        "options": ["扇動政治家、デマゴーグ", "偉大な指導者、聖人", "中立的な司会者", "厳格な裁判官"],
        "correct": "扇動政治家、デマゴーグ",
        "hint": "💡 品詞: noun (名詞) / 理性的な論理ではなく、人々の偏見や恐怖、不満を煽ることで権力を握ろうとする政治家",
        "explanation": "【品詞】noun (名詞)\n://【意味】扇動政治家、デマゴーグ\n【例文】The rise of the populist demagogue alarmed defenders of democracy.\n【訳】そのポピュリストの扇動政治家（デマゴーグ）の台頭は、民主主義の擁護者たちを警戒させた。\n\n💡【プロのアドバイス】\nギリシャ語の 'demos'（民衆）と 'agōgos'（率いる者）に由来し、大衆を感情的に操る危険な政治スタイルを痛烈に批判する語です。"
    },
    {
        "id": "eiken_1_vocab_insidious_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "insidious",
        "options": ["陰険な、潜行性の、知らぬ間に進行する", "明白な、即座の", "無害な、良性の", "勇敢な、堂々とした"],
        "correct": "陰険な、潜行性の、知らぬ間に進行する",
        "hint": "💡 品詞: adjective (形容詞) / 最初は目立たず無害に見えるが、気付かないうちに徐々に深刻な害を及ぼしていくこと",
        "explanation": "【品詞】adjective (形容詞)\n【意味】陰険な、潜行性の、知らぬ間に進行する\n【例文】Cancer is an insidious disease because it often shows no symptoms in its early stages.\n【訳】がんは、初期段階では症状を示さないことが多いため、潜行性の（知らぬ間に進行する）病気である。\n\n💡【プロのアドバイス】\n病気の進行（insidious disease）だけでなく、自由を徐々に蝕む法律や、狡猾なプロパガンダ（insidious propaganda）の形容に最適です。"
    },
    {
        "id": "eiken_1_vocab_maudlin_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "maudlin",
        "options": ["感傷的な、涙もろい、お涙頂戴の", "冷酷な、感情のない", "非常に論理的な、冷静な", "怒りに満ちた、粗暴な"],
        "correct": "感傷的な、涙もろい、お涙頂戴の",
        "hint": "💡 品詞: adjective (形容詞) / 特にアルコールが入ったときなどに、自虐的で過度にお涙頂戴的で涙もろくなる様子",
        "explanation": "【品詞】adjective (形容詞)\n【意味】感傷的な、涙もろい、お涙頂戴の\n【例文】After a few drinks, he became maudlin and started talking about his lost youth.\n【訳】お酒を数杯飲んだ後、彼は涙もろく（感傷的に）なり、失われた若さについて語り始めた。\n\n💡【プロのアドバイス】\n新約聖書のメアリー・マグダレン（泣き濡れるマリア）の涙に由来し、理性を欠いた「見苦しいほどのお涙頂戴」をやや嘲笑的に形容します。"
    },
    {
        "id": "eiken_1_vocab_iconoclastic_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "iconoclastic",
        "options": ["因習打破の、偶像破壊の、反伝統的な", "伝統的な、保守的な", "宗教的な、敬虔な", "模倣的な、独創性のない"],
        "correct": "因習打破の、偶像破壊の、反伝統的な",
        "hint": "💡 品詞: adjective (形容詞) / 確立された伝統的な価値観や宗教的権威、制度を果敢に攻撃・否定する態度",
        "explanation": "【品詞】adjective (形容詞)\n【意味】因習打破の、偶像破壊の、反伝統的な\n【例文】Her iconoclastic approach to fashion completely revolutionized the industry.\n【訳】ファッションに対する彼女の因習打破の（伝統にとらわれない）アプローチは、業界を完全に革命した。\n\n💡【プロのアドバイス】\n歴史上の「聖像破壊運動（iconoclasm）」に由来し、現在のビジネスや芸術において「既存の古いルールを破壊する異端児」を肯定的に賞賛する形容詞です。"
    },
    {
        "id": "eiken_1_vocab_palliative_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "palliative",
        "options": ["一時しのぎの、緩和する、痛みを和らげる", "根本的な、治療する", "刺激的な、活発にする", "致命的な、害を与える"],
        "correct": "一時しのぎの、緩和する、痛みを和らげる",
        "hint": "💡 品詞: adjective (形容詞) / 根本原因を解決・治療するのではなく、一時的に苦痛や不快感を取り除く性質",
        "explanation": "【品詞】adjective (形容詞)\n【意味】一時しのぎの、緩和する、痛みを和らげる\n【例文】The government's tax cut was criticized as a merely palliative measure that did not solve the structural economic issues.\n【訳】政府の減税は、構造的な経済問題を解決しない、単なる一時しのぎの（緩和措置に過ぎない）対策として批判された。\n\n💡【プロのアドバイス】\n医療の 'palliative care'（緩和ケア）は有名ですが、社会・経済政策において根本治療を避けた「応急処置（palliative measures）」を批判する文脈で頻出します。"
    },
    {
        "id": "eiken_1_vocab_paradigmatic_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "paradigmatic",
        "options": ["模範的な、典型的な、パラダイムの", "例外的な、特異な", "時代遅れの、過去の", "曖昧な、不確かな"],
        "correct": "模範的な、典型的な、パラダイムの",
        "hint": "💡 品詞: adjective (形容詞) / 学問やビジネス、社会において、これ以上ない完璧な「典型・模範例」となること",
        "explanation": "【品詞】adjective (形容詞)\n【意味】模範的な、典型的な、パラダイムの\n【例文】This success story is paradigmatic of the benefits of open-market reform.\n【訳】この成功例は、自由市場改革の恩恵の典型的な（模範的な）ケースである。\n\n💡【プロのアドバイス】\n名詞 'paradigm'（模範、枠組み）の形容詞形で、極めて知的な学術論考で「これぞまさに教科書的な手本である」と述べる際に好まれます。"
    },
    {
        "id": "eiken_1_vocab_penurious_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "penurious",
        "options": ["非常に貧困な、けちけちした、しみったれた", "極めて裕福な、贅沢な", "非常に寛大な、施しの良い", "陽気な、楽天的な"],
        "correct": "非常に貧困な、けちけちした、しみったれた",
        "hint": "💡 品詞: adjective (形容詞) / 極限の貧困状態にあること、または大金持ちでありながら一銭も使いたがらない極度な吝嗇（けち）",
        "explanation": "【品詞】adjective (形容詞)\n【意味】非常に貧困な、けちけちした、しみったれた\n【例文】The billionaire's penurious habits were notorious; he tipped waiters only a few cents.\n【訳】その億万長者のけちけちした（しみったれた）習慣は悪名高く、ウェイターには数セントしかチップを渡さなかった。\n\n💡【プロのアドバイス】\n極端な物不足・貧困（penury）の形容詞形ですが、文学的には「ドケチでしみったれた態度（penurious habits）」を皮肉る文脈で多く使われます。"
    },
    {
        "id": "eiken_1_vocab_sycophantic_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "sycophantic",
        "options": ["追従する、へつらう、世辞の良い、阿諛追従の", "尊大で反抗的な、傲慢な", "正直で実直な、実直な", "無関心な、冷めた"],
        "correct": "追従する、へつらう、世辞の良い、阿諛追従の",
        "hint": "💡 品詞: adjective (形容詞) / 権力者や上司に取り入って自己の利益を得ようと、見え透いたお世辞やゴマすりをする様子",
        "explanation": "【品詞】adjective (形容詞)\n【意味】追従する、へつらう、世辞の良い、阿諛追従の\n【例文】The dictator was surrounded by sycophantic aides who never dared to criticize his decisions.\n【訳】その独裁者は、彼の決定を決して批判しようとしないへつらう（阿諛追従の）側近たちに囲まれていた。\n\n💡【プロのアドバイス】\n名詞 'sycophant'（ゴマすり野郎）の形容詞形です。企業の政治や独裁体制を痛烈に非難する表現です。"
    },
    {
        "id": "eiken_1_vocab_vituperative_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "vituperative",
        "options": ["罵るような、毒舌の、悪口雑言の", "称賛に満ちた、賛美する", "論理的で冷静な、明晰な", "簡潔な、言葉少なの"],
        "correct": "罵るような、毒舌の、悪口雑言の",
        "hint": "💡 品詞: adjective (形容詞) / 激しい怒りを伴って、悪意ある言葉で相手をコテンパンに罵倒・非難する様子",
        "explanation": "【品詞】adjective (形容詞)\n【意味】罵るような、毒舌の、悪口雑言の\n【例文】The rival candidates exchanged vituperative attacks during the televised debate.\n【訳】ライバル候補者たちは、テレビ討論会の中で激しく罵るような（毒舌の）人格攻撃を交わした。\n\n💡【プロのアドバイス】\n'abusive' や 'scathing' を上回る最高峰の非難の形容詞です。品格を欠いた激しい罵り合い（vituperative remarks / attacks）を表します。"
    },
    {
        "id": "eiken_1_vocab_admonish_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "admonish",
        "options": ["〜を訓戒する、忠告する、厳しく諭す", "〜を激しく罵倒する、拒絶する", "〜を熱烈に称賛する、歓迎する", "〜を完全に許す、容認する"],
        "correct": "〜を訓戒する、忠告する、厳しく諭す",
        "hint": "💡 品詞: verb (動詞) / 相手の誤った行動に対し、単に怒るのではなく、道徳的・建設的に「これからはこうしなさい」と教え諭すこと",
        "explanation": "【品詞】verb (動詞)\n【意味】〜を訓戒する、忠告する、厳しく諭す\n【例文】The teacher had to gently admonish the children for running in the corridor.\n【訳】教師は、廊下を走ったことで子供たちを優しく諭す（注意する）必要があった。\n\n💡【プロのアドバイス】\n単なる叱責（scold）ではなく、権威ある人物（上司、教師、裁判官など）が愛や正義をもって相手の過ちを「戒める、忠告する」という非常に上品な表現です。"
    },
    {
        "id": "eiken_1_vocab_deprecate_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "deprecate",
        "options": ["〜に不賛成を唱える、軽んじる、非難する", "〜を強く承認する、公式に勧める", "〜を物理的に破壊する、消去する", "〜を大幅に向上させる、強化する"],
        "correct": "〜に不賛成を唱える、軽んじる、非難する",
        "hint": "💡 品詞: verb (動詞) / 価値観や政策、行動計画に対して、公に「それは良くない、賛成できない」と否定的意見を述べること",
        "explanation": "【品詞】verb (動詞)\n【意味】〜に不賛成を唱える、軽んじる、非難する\n【例文】Environmentalists strongly deprecate the use of fossil fuels for new energy projects.\n【訳】環境活動家たちは、新しいエネルギー計画における化石燃料の使用に強く不賛成を唱えている（非難している）。\n\n💡【プロのアドバイス】\n'disapprove of' や 'belittle'（軽んじる）の重厚な語です。自分自身を謙遜して見下すことは `self-deprecating`（自虐的な、謙虚な）と言います。"
    },
    {
        "id": "eiken_1_vocab_desecrate_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "desecrate",
        "options": ["〜の神聖を汚す、乱用する、冒涜する", "〜を聖なるものにする、神聖化する", "〜を徹底的に清掃する、浄化する", "〜を安全に保管する、隔離する"],
        "correct": "〜の神聖を汚す、乱用する、冒涜する",
        "hint": "💡 品詞: verb (動詞) / 神聖な場所（寺院、教会、墓地など）や、社会的に極めて尊ばれる伝統を乱暴に扱い台無しにすること",
        "explanation": "【品詞】verb (動詞)\n【意味】〜の神聖を汚す、乱用する、冒涜する\n【例文】Vandals were arrested for attempting to desecrate the historic cathedral.\n【訳】歴史的な大聖堂の神聖を汚そう（落書き等で冒涜しよう）としたことで、破壊行為者たちが逮捕された。\n\n💡【プロのアドバイス】\n対義語は 'consecrate'（神聖化する、捧げる）です。物理的な器物損壊の枠を超えた「精神的な尊厳の破壊」を表現します。"
    },
    {
        "id": "eiken_1_vocab_exhort_15",
        "type": "word",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須単語",
        "question": "exhort",
        "options": ["〜に熱心に勧める、説得する、促す", "〜を意気消沈させる、思いとどまらせる", "〜を完全に禁止する、禁じる", "〜を物理的に支援する、出資する"],
        "correct": "〜に熱心に勧める、説得する、促す",
        "hint": "💡 品詞: verb (動詞) / 人に対して、熱烈な言葉や情熱をもって「絶対にこうすべきだ」と行動を強く促し説得すること",
        "explanation": "【品詞】verb (動詞)\n【意味】〜に熱心に勧める、説得する、促す\n【例文】The doctor continued to exhort his patient to adopt a healthier diet.\n【訳】医師は、患者に対してより健康的な食事をとるよう熱心に勧め（強く促し）続けた。\n\n💡【プロのアドバイス】\n'urge' や 'encourage' を極めて強力かつ情熱的にした語彙です。指導者や専門家が人々を行動へ駆り立てる際に用います。"
    }
];

// closingBracketIndex から先を置換する
// 既存の array の末尾に newQuestions を結合する
const insertion = ",\n" + newQuestions.map(q => JSON.stringify(q, null, 4)).join(",\n");
const result = fileContent.substring(0, closingBracketIndex) + insertion + fileContent.substring(closingBracketIndex);

fs.writeFileSync(filePath, result, 'utf8');
console.log("SUCCESS: Injected 25 words successfully!");
