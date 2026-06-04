// Soya Project Eagle — Lightweight SEO Dynamic Inter-linking Master Index
// This file provides seed keywords for each category/level to dynamically generate internal links on SEO pages,
// maximizing crawler reach and indexability across thousands of dynamic pages without making extra DB queries.

export const JLPT_WORDS = {
  n5: ["食べる", "飲む", "行く", "来る", "先生", "友達", "勉強", "明日", "時間", "新しい", "大きい", "小さい", "美味しい", "楽しい"],
  n4: ["終わる", "集める", "考える", "運転する", "準備", "理由", "正しい", "広い", "世界", "特別", "簡単", "必要", "安全", "危険"],
  n3: ["解決", "開発", "調査", "緊張", "複雑", "状況", "適切", "非常に", "完璧", "価値", "理解", "期待", "積極的", "具体的"],
  n2: ["貢献", "影響", "結構", "範囲", "納得", "慎重", "適切", "依然として", "確かに", "実績", "効果", "冷静", "貴重", "普及"],
  n1: ["圧倒的", "克服", "矛盾", "繊細", "把握", "頻繁", "懸念", "依然", "妥協", "飛躍的", "顕著", "妥当", "画期的", "巧妙"]
};

export const TOEIC_WORDS = [
  "alternative", "dynamic", "implementation", "strategic", "robust", "innovative", "execution", "criteria", 
  "revenue", "subscription", "collaborate", "enhance", "optimize", "negotiate", "acquisition", "perspective", 
  "compliance", "sustainability", "feasibility", "incentive", "outstanding", "preliminary", "confidential"
];

export const EIKEN_WORDS = {
  Grade5: ["animal", "family", "sports", "window", "yellow", "doctor", "summer", "dinner", "morning", "school", "friend", "happy"],
  Grade4: ["active", "beach", "careful", "flight", "healthy", "pocket", "simple", "useful", "vacation", "weather", "exciting", "member"],
  Grade3: ["achieve", "behavior", "climate", "enormous", "factor", "nature", "process", "various", "quality", "succeed", "support", "protect"],
  Pre2: ["standard", "concept", "influence", "efficient", "prevent", "benefit", "consume", "reduce", "maintain", "frequent", "accurate"],
  Grade2: ["robust", "strategic", "dynamic", "substantial", "significant", "guarantee", "obstacle", "essential", "expand", "purchase", "investigate"]
};

export const KANJI_LIST = {
  n5: ["日", "月", "火", "水", "木", "金", "土", "山", "川", "田", "人", "子", "女", "男"],
  n4: ["犬", "猫", "牛", "馬", "鳥", "魚", "空", "海", "森", "林", "風", "雨", "雪", "雲"],
  n3: ["意", "味", "感", "情", "想", "考", "信", "真", "実", "空", "港", "旅", "館", "宿"],
  n2: ["精", "神", "健", "康", "警", "察", "防", "犯", "協", "力", "賛", "成", "反", "対"],
  n1: ["繊", "細", "矛", "盾", "克", "服", "握", "懸", "念", "妥", "協", "顕", "著", "巧妙"]
};

export const GRAMMAR_LIST = {
  n5: ["〜たい", "〜ている", "〜から", "〜ので", "〜ながら", "〜てください", "〜ましょう", "〜がある", "〜にする"],
  n4: ["〜たことがある", "〜ほうがいい", "〜すぎる", "〜やすい", "〜にくい", "〜つもり", "〜ために", "〜ように"],
  n3: ["〜うちに", "〜がち", "〜だらけ", "〜っぽい", "〜気味", "〜さえ", "〜ついでに", "〜たびに", "〜最中に"],
  n2: ["〜つつある", "〜に際して", "〜にわたって", "〜ものなら", "〜わけにはいかない", "〜を問わず", "〜のみならず"],
  n1: ["〜極まりない", "〜すら", "〜ずくめ", "〜そびれる", "〜だに", "〜たるもの", "〜であれ", "〜なりに"]
};

export const QUIZ_LIST = {
  n5: [
    { id: "n5_n_1", base: "私", category: "nouns" },
    { id: "n5_v_1", base: "会う", category: "verbs" },
    { id: "n5_a_1", base: "新しい", category: "adjectives" },
    { id: "n5_p_1", base: "は (wa)", category: "particles" },
    { id: "n5_conj_1", base: "買います", category: "conjugations" }
  ],
  n4: [
    { id: "n4_n_1", base: "市民", category: "nouns" },
    { id: "n4_v_1", base: "集める", category: "verbs" },
    { id: "n4_a_1", base: "危ない", category: "adjectives" },
    { id: "n4_p_1", base: "で (de)", category: "particles" },
    { id: "n4_c_1", base: "行かれる", category: "conjugations" }
  ],
  n3: [
    { id: "n3_n_1", base: "勘違い", category: "nouns" },
    { id: "n3_v_1", base: "あきらめる", category: "verbs" },
    { id: "n3_g1_001", base: "〜うちに", category: "grammar" },
    { id: "n3_s_1", base: "〜にちがいない", category: "syntax" }
  ],
  n2: [
    { id: "n2_cv_31", base: "貢献", category: "nouns" },
    { id: "n2_cv_32", base: "補う", category: "verbs" },
    { id: "n2_gd_31", base: "〜つつある", category: "syntax" },
    { id: "n2_k_001", base: "精一杯", category: "kanji" }
  ],
  n1: [
    { id: "n1_n_1", base: "圧倒的", category: "nouns" },
    { id: "n1_v_1", base: "遮る", category: "verbs" },
    { id: "n1_s2_1", base: "〜極まりない", category: "syntax" },
    { id: "n1_k_0001", base: "克服", category: "kanji" }
  ]
};

