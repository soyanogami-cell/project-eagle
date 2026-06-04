export const n5_counters = [];

// ==========================================
// ❓ 0. 疑問詞 (Question Words)
// ==========================================
const questionWords = [
    { id: "cnt_q_tsu", type: "counter", category: "counters", english: "How many? (General) [〜つ]", emoji: "🍎 ❓", answers: ["いくつ"], kanji: ["幾つ"], hiragana: ["いくつ"], wrong_answers: ["なんつ", "いくつこ", "どれつ"] , explanation: { en: 'Asks "how many?" for general items or abstract concepts. Uses the counter 〜つ, typically for things up to ten.', ja: '物の数を尋ねる際に使う一般的な言葉。「〜つ」と一緒に使います。' }},
    { id: "cnt_q_nin", type: "counter", category: "counters", english: "How many people? [〜人]", emoji: "👤 ❓", answers: ["なんにん"], kanji: ["何人"], hiragana: ["なんにん"], wrong_answers: ["なににん", "なんひと", "いくにん"] , explanation: { en: 'Asks "how many people?" Uses the counter 〜人 for counting individuals. Note the irregular readings for one and two people.', ja: '人の数を尋ねる際に使う言葉。「〜人」と一緒に使います。' }},
    { id: "cnt_q_hon", type: "counter", category: "counters", english: "How many long objects? [〜本]", emoji: "✏️ ❓", answers: ["なんぼん"], kanji: ["何本"], hiragana: ["なんぼん"], wrong_answers: ["なんほん", "なにほん", "なんぽん"] , explanation: { en: 'Asks "how many" for long, cylindrical objects like pens, bottles, or trees. Uses the counter 〜本.', ja: '細長い物を数える際に「何本」と尋ねます。ペンやボトルなど。' }},
    { id: "cnt_q_hiki", type: "counter", category: "counters", english: "How many small animals? [〜匹]", emoji: "🐶 ❓", answers: ["なんびき"], kanji: ["何匹"], hiragana: ["なんびき"], wrong_answers: ["なんひき", "なにひき", "なんぴき"] , explanation: { en: 'Asks "how many" for small to medium-sized animals like cats, dogs, or insects. Uses the counter 〜匹.', ja: '小さな動物や魚、虫の数を「何匹」と尋ねます。' }},
    { id: "cnt_q_mai", type: "counter", category: "counters", english: "How many flat objects? [〜枚]", emoji: "📄 ❓", answers: ["なんまい"], kanji: ["何枚"], hiragana: ["なんまい"], wrong_answers: ["なにまい", "いくつまい", "どれまい"] , explanation: { en: 'Asks "how many" for flat, thin objects such as sheets of paper, plates, or clothes. Uses the counter 〜枚.', ja: '平らな物を数える際に「何枚」と尋ねます。紙や服など。' }},
    { id: "cnt_q_ko", type: "counter", category: "counters", english: "How many small objects? [〜個]", emoji: "🥚 ❓", answers: ["なんこ"], kanji: ["何個"], hiragana: ["なんこ"], wrong_answers: ["なにこ", "いくつこ", "どれこ"] , explanation: { en: 'Asks "how many" for small, generally round or cubic objects like fruits, boxes, or batteries. Uses the counter 〜個.', ja: '小さくて丸い物や果物、お菓子などの数を「何個」と尋ねます。' }},
    { id: "cnt_q_hai", type: "counter", category: "counters", english: "How many cups/glasses? [〜杯]", emoji: "☕ ❓", answers: ["なんばい"], kanji: ["何杯"], hiragana: ["なんばい"], wrong_answers: ["なんはい", "なにばい", "なんぱい"] , explanation: { en: 'Asks "how many" for cups, glasses, or bowls of liquid/food. Also used for squid or octopus. Uses 〜杯.', ja: 'コップや器に入った飲み物の数を「何杯」と尋ねます。' }},
    { id: "cnt_q_satsu", type: "counter", category: "counters", english: "How many books? [〜冊]", emoji: "📖 ❓", answers: ["なんさつ"], kanji: ["何冊"], hiragana: ["なんさつ"], wrong_answers: ["なにさつ", "いくつさつ", "どれさつ"] , explanation: { en: 'Asks "how many" for bound volumes like books, magazines, or notebooks. Uses the counter 〜冊.', ja: '本や雑誌、ノートの数を「何冊」と尋ねます。' }},
    { id: "cnt_q_dai", type: "counter", category: "counters", english: "How many machines/cars? [〜台]", emoji: "🚗 ❓", answers: ["なんだい"], kanji: ["何台"], hiragana: ["なんだい"], wrong_answers: ["なにだい", "いくつだい", "どれだい"] , explanation: { en: 'Asks "how many" for vehicles, machines, furniture, or large electronic devices. Uses the counter 〜台.', ja: '車や機械、大型家具などの数を「何台」と尋ねます。' }},
    { id: "cnt_q_kai", type: "counter", category: "counters", english: "What floor? [〜階]", emoji: "🏢 ❓", answers: ["なんがい", "なんかい"], kanji: ["何階"], hiragana: ["なんがい"], wrong_answers: ["なにがい", "いくつがい", "どれかい"] , explanation: { en: 'Asks "what floor?" in a building. This counter is used specifically for counting floors or stories.', ja: '建物の何階かを尋ねる言葉です。' }},
    { id: "cnt_q_sai", type: "counter", category: "counters", english: "How old? [〜歳]", emoji: "🎂 ❓", answers: ["なんさい"], kanji: ["何歳"], hiragana: ["なんさい"], wrong_answers: ["なにさい", "いくつさい", "どれさい"] , explanation: { en: 'Asks "how old?" for a person\'s age. This is the common counter for specifying age.', ja: '人の年齢を「何歳」と尋ねます。' }},
    { id: "cnt_q_nichi", type: "counter", category: "counters", english: "What day of the month? [〜日]", emoji: "🗓️ ❓", answers: ["なんにち"], kanji: ["何日"], hiragana: ["なんにち"], wrong_answers: ["なにか", "いつにち", "だれにち"] , explanation: { en: 'Asks "what day of the month?" or "how many days?" Uses the counter 〜日 for dates and duration.', ja: '月の何日か、または日数を「何日」と尋ねます。' }},
    { id: "cnt_q_gatsu", type: "counter", category: "counters", english: "What month? [〜月]", emoji: "📅 ❓", answers: ["なんがつ"], kanji: ["何月"], hiragana: ["なんがつ"], wrong_answers: ["なにがつ", "いつがつ", "どれがつ"] , explanation: { en: 'Asks "what month?" This counter is used to specify the month of the year.', ja: '何月かを尋ねる言葉です。' }},
    { id: "cnt_q_ji", type: "counter", category: "counters", english: "What time? [〜時]", emoji: "🕒 ❓", answers: ["なんじ"], kanji: ["何時"], hiragana: ["なんじ"], wrong_answers: ["なにじ", "いつじ", "どれじ"] , explanation: { en: 'Asks "what time?" or "how many hours?" when specifying a point in time. Uses 〜時.', ja: '何時かを尋ねる言葉です。' }},
    { id: "cnt_q_fun", type: "counter", category: "counters", english: "What minute? [〜分]", emoji: "⏱️ ❓", answers: ["なんぷん"], kanji: ["何分"], hiragana: ["なんぷん"], wrong_answers: ["なんふん", "なにふん", "いつふん"] , explanation: { en: 'Asks "what minute?" or "how many minutes?" Uses the counter 〜分 for precise time.', ja: '何分かを尋ねる言葉です。' }},
    { id: "cnt_q_jikan", type: "counter", category: "counters", english: "How many hours? [〜時間]", emoji: "⏳ ❓", answers: ["なんじかん"], kanji: ["何時間"], hiragana: ["なんじかん"], wrong_answers: ["なにじかん", "いつじかん", "どれじかん"] , explanation: { en: 'Asks "how many hours?" for duration, indicating a period of time. Uses the counter 〜時間.', ja: '時間の長さを「何時間」と尋ねます。' }},
    { id: "cnt_q_en", type: "counter", category: "counters", english: "How much money? [〜円]", emoji: "💴 ❓", answers: ["いくら"], kanji: ["幾ら"], hiragana: ["いくら"], wrong_answers: ["なんえん", "なにえん", "いくつえん"] , explanation: { en: 'Asks "how much money?" for price. While "いくら" is the main word, 〜円 specifies currency.', ja: '値段を「いくら」と尋ねます。通貨単位は「円」です。' }}
];
questionWords.forEach(q => n5_counters.push(q));

// ==========================================
// 🛠️ ジェネレーター関数 (自動生成ロジック)
// ==========================================
const getEmoji = (em, n) => n <= 5 ? em.repeat(n) : `${em} x ${n}`;

const getKanji = (n) => {
    const k = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
    if (n === 100) return "百";
    if (n === 0) return "零";
    let t = Math.floor(n / 10), o = n % 10;
    let tenStr = t === 1 ? "十" : t > 1 ? k[t] + "十" : "";
    return tenStr + k[o];
};

// 😈 N5特化・間違い選択肢（トラップ）生成器
const getWrongs = (prefix, num, correct, hiraSuffix) => {
    const traps = {
        "nichi_1": ["いちにち", "ひとつにち", "いっか"],
        "nichi_2": ["ににち", "ふつにち", "ふたつか"],
        "nichi_3": ["さんにち", "みか", "みつか"],
        "nichi_4": ["よんか", "ようか", "よにち"],
        "nichi_5": ["ごにち", "ごか", "いつにち"],
        "nichi_6": ["ろくにち", "ろっか", "むか"],
        "nichi_7": ["しちにち", "ななか", "ななにち"],
        "nichi_8": ["はちにち", "はっか", "やっか"],
        "nichi_9": ["きゅうにち", "くか", "くにち"],
        "nichi_10": ["じゅうにち", "じゅっか", "とっか"],
        "nichi_14": ["じゅうよんか", "じゅうよにち", "じゅうようか"],
        "nichi_20": ["にじゅうにち", "にじゅっか", "はたち"],
        "nichi_24": ["にじゅうよんか", "にじゅうよにち", "にじゅうようか"],
        "sai_20": ["にじゅうさい", "にじゅっさい", "ふたち"],
        "hon_1": ["いちほん", "いちぽん", "いっぼん"],
        "hon_3": ["さんほん", "さんぽん", "みっほん"],
        "hon_6": ["ろくぽん", "ろっぼん", "むっほん"], 
        "hon_8": ["はちぽん", "はっぼん", "やっほん"], 
        "hiki_1": ["いちひき", "いちぴき", "いっびき"],
        "hiki_3": ["さんひき", "さんぴき", "みっひき"],
        "hiki_6": ["ろくぴき", "ろっびき", "むっひき"], 
        "hiki_8": ["はちぴき", "はっびき", "やっひき"], 
        "hai_1": ["いちはい", "いちぱい", "いっばい"],
        "hai_3": ["さんはい", "さんぱい", "みっはい"],
        "hai_6": ["ろくぱい", "ろっばい", "むっはい"], 
        "hai_8": ["はちぱい", "はっばい", "やっはい"], 
        "en_1": ["いっえん", "ひとつえん", "いっちえん"],
        "en_4": ["よんえん", "しえん", "よっつえん"], 
        "en_5": ["いつえん", "ごつえん", "ごうえん"],
        "en_7": ["しちえん", "ななつえん", "なえん"],
        "en_9": ["くえん", "ここのえん", "きゅうつえん"],
        "en_40": ["しじゅうえん", "よんまるえん", "よじゅうえん"],
        "en_100": ["いちひゃくえん", "ひゃっくえん", "ひゃっぷえん"],
        "en_300": ["さんひゃくえん", "さんぴゃくえん", "みっひゃくえん"],
        "en_600": ["ろくひゃくえん", "ろくびゃくえん", "ろっぴゃくえん"],
        "en_800": ["はちひゃくえん", "はちびゃくえん", "はっびゃくえん"],
        "en_1000": ["いちせんえん", "ぜんえん", "じゅうひゃくえん"],
        "en_3000": ["さんせんえん", "みっせんえん", "さんぜん"],
        "en_6000": ["ろっせんえん", "ろくぜんえん", "ろっぜんえん"], 
        "en_8000": ["はちせんえん", "はちぜんえん", "はっぜんえん"],
        "en_10000": ["まんえん", "じゅうせんえん", "いちまおえん"]
    };

    if (traps[`${prefix}_${num}`]) return traps[`${prefix}_${num}`];

    const numHira = ["", "いち", "に", "さん", "よん", "ご", "ろく", "なな", "はち", "きゅう"];
    const numAlt = ["", "いっ", "に", "さん", "し", "ご", "ろっ", "しち", "はっ", "く"];
    
    let t = Math.floor(num / 10);
    let o = num % 10;
    
    let base1 = (t > 1 ? numHira[t] : "") + (t >= 1 ? "じゅう" : "") + numHira[o];
    let base2 = (t > 1 ? numAlt[t] : "") + (t >= 1 ? "じゅう" : "") + numAlt[o];
    
    let w1 = base1 + hiraSuffix;
    let w2 = base2 + hiraSuffix;
    let w3 = correct.replace("っ", "く").replace("ん", "に");
    if (w3 === correct) w3 = correct.replace("ぽ", "ほ").replace("ぴ", "ひ").replace("ぱ", "は");
    if (w3 === correct) w3 = base1 + "つ" + hiraSuffix;

    let raw = [w1, w2, w3, correct + "あ", correct + "い"].filter(w => w !== correct && w !== "");
    return [...new Set(raw)].slice(0, 3);
};

// 📘 助数詞グループ別の解説テンプレート
const counterExplanations = {
    tsu: { en: (i) => `〜つ is the native Japanese counter for general objects (1-10). ${i <= 10 ? 'This uses the traditional Japanese number system (wago) rather than Sino-Japanese numbers.' : ''} Used for items without a specific counter.`, ja: (i) => `〜つは和語の一般的な助数詞です。${i <= 10 ? '固有の助数詞がない物を数える際に使います。' : ''}` },
    nin: { en: (i) => `〜人 counts people.${i === 1 ? ' "ひとり" is an irregular reading (not いちにん).' : i === 2 ? ' "ふたり" is an irregular reading (not ににん).' : i === 4 ? ' Uses よ instead of よん before にん.' : ''} ${i <= 10 ? 'Sound changes occur with 1 and 2.' : ''}`, ja: (i) => `〜人は人を数える助数詞です。${i === 1 ? '「ひとり」は不規則な読みです。' : i === 2 ? '「ふたり」は不規則な読みです。' : ''}` },
    hon: { en: (i) => `〜本 counts long, cylindrical objects (pens, bottles, trees, roads).${[1,6,8,10].includes(i%10) ? ' Note the sound change: ほん→ぽん.' : [3].includes(i%10) ? ' Note the sound change: ほん→ぼん.' : ''}`, ja: (i) => `〜本は細長い物（ペン・瓶・木など）を数えます。${[1,6,8,10].includes(i%10) ? '「ぽん」に音変化します。' : [3].includes(i%10) ? '「ぼん」に音変化します。' : ''}` },
    hiki: { en: (i) => `〜匹 counts small to medium-sized animals (dogs, cats, fish, insects).${[1,6,8,10].includes(i%10) ? ' Note the sound change: ひき→ぴき.' : [3].includes(i%10) ? ' Note the sound change: ひき→びき.' : ''}`, ja: (i) => `〜匹は小さな動物（犬・猫・魚・虫など）を数えます。${[1,6,8,10].includes(i%10) ? '「ぴき」に音変化します。' : [3].includes(i%10) ? '「びき」に音変化します。' : ''}` },
    mai: { en: (i) => `〜枚 counts flat, thin objects (paper, plates, shirts, tickets). No sound changes occur with this counter.`, ja: (i) => `〜枚は平らな物（紙・皿・シャツ・切符など）を数えます。音変化はありません。` },
    ko: { en: (i) => `〜個 counts small, compact objects (eggs, apples, boxes, batteries).${[1,6,8,10].includes(i%10) ? ' Note the sound change: こ→っこ.' : ''}`, ja: (i) => `〜個は小さくて丸い物や固体の物を数えます。${[1,6,8,10].includes(i%10) ? '促音（っ）が入ります。' : ''}` },
    hai: { en: (i) => `〜杯 counts cups, glasses, or bowls of liquid/food.${[1,6,8,10].includes(i%10) ? ' Note the sound change: はい→ぱい.' : [3].includes(i%10) ? ' Note the sound change: はい→ばい.' : ''}`, ja: (i) => `〜杯はコップや器に入った飲み物・食べ物を数えます。${[1,6,8,10].includes(i%10) ? '「ぱい」に音変化します。' : [3].includes(i%10) ? '「ばい」に音変化します。' : ''}` },
    satsu: { en: (i) => `〜冊 counts bound volumes (books, magazines, notebooks).${[1,8,10].includes(i%10) ? ' Note the sound change: さつ→っさつ.' : ''}`, ja: (i) => `〜冊は本・雑誌・ノートなど綴じた物を数えます。${[1,8,10].includes(i%10) ? '促音（っ）が入ります。' : ''}` },
    dai: { en: (i) => `〜台 counts vehicles, machines, and large electronic devices (cars, computers, TVs). No major sound changes.`, ja: (i) => `〜台は車・機械・家電などの大きな物を数えます。音変化は少ないです。` },
    kai: { en: (i) => `〜階 counts floors/stories of a building.${i === 3 ? ' Note: 3階 is read さんがい (not さんかい).' : [1,6,8,10].includes(i%10) ? ' Note the sound change: かい→っかい.' : ''}`, ja: (i) => `〜階は建物の階数を数えます。${i === 3 ? '3階は「さんがい」と読みます。' : [1,6,8,10].includes(i%10) ? '促音（っ）が入ります。' : ''}` },
    soku: { en: (i) => `〜足 counts pairs of footwear (shoes, socks, slippers).${[1,8,10].includes(i%10) ? ' Note the sound change: そく→っそく.' : i === 3 ? ' Note: can be read さんぞく or さんそく.' : ''}`, ja: (i) => `〜足は靴・靴下・スリッパなどの履物を数えます。${[1,8,10].includes(i%10) ? '促音（っ）が入ります。' : ''}` },
    ban: { en: (i) => `〜番 indicates order or rank (Number ${i}). Used for numbering, rankings, and turns.`, ja: (i) => `〜番は順番や番号を表します。「${i}番」は「第${i}位」や「${i}番目」の意味です。` },
    sai: { en: (i) => `〜歳 counts age in years.${i === 20 ? ' 二十歳 has the special reading "はたち" (not にじゅっさい).' : [1,8,10].includes(i%10) ? ' Note: uses っさい (double consonant).' : ''}`, ja: (i) => `〜歳は年齢を数えます。${i === 20 ? '二十歳は特別に「はたち」と読みます。' : ''}` },
    nichi: { en: (i) => `〜日 counts days of the month.${i <= 10 ? ' Days 1-10 have special traditional readings that must be memorized.' : i === 14 || i === 20 || i === 24 ? ' This day has an irregular reading.' : ' Regular pattern: number + にち.'}`, ja: (i) => `〜日は月の日付を数えます。${i <= 10 ? '1日〜10日は特別な読み方があります。' : '通常は「数字＋にち」です。'}` },
    gatsu: { en: (i) => `〜月 indicates the month of the year.${i === 4 ? ' April uses し (not よん): しがつ.' : i === 7 ? ' July uses しち: しちがつ.' : i === 9 ? ' September uses く (not きゅう): くがつ.' : ' Regular pattern: number + がつ.'}`, ja: (i) => `〜月は月名を表します。${i === 4 ? '4月は「しがつ」です。' : i === 7 ? '7月は「しちがつ」です。' : i === 9 ? '9月は「くがつ」です。' : ''}` },
    fun: { en: (i) => `〜分 counts minutes.${[1,3,4,6,8,10].includes(i%10) ? ' Note the sound change: ふん→ぷん.' : ' Regular reading: ふん.'}`, ja: (i) => `〜分は時間の「分」を数えます。${[1,3,4,6,8,10].includes(i%10) ? '「ぷん」に音変化します。' : '「ふん」と読みます。'}` },
    ji: { en: (i) => `〜時 tells the hour (o'clock).${i === 4 ? ' 4 o\'clock uses よ (not よん): よじ.' : i === 7 ? ' 7 o\'clock can be しちじ or ななじ.' : i === 9 ? ' 9 o\'clock uses く (not きゅう): くじ.' : ' Regular pattern: number + じ.'}`, ja: (i) => `〜時は時刻の「時」を表します。${i === 4 ? '4時は「よじ」です。' : i === 9 ? '9時は「くじ」です。' : ''}` },
    jikan: { en: (i) => `〜時間 counts duration in hours.${i === 4 ? ' Uses よ (not よん): よじかん.' : i === 9 ? ' Uses く (not きゅう): くじかん.' : ' Regular pattern: number + じかん.'}`, ja: (i) => `〜時間は時間の長さを数えます。${i === 4 ? '「よじかん」と読みます。' : i === 9 ? '「くじかん」と読みます。' : ''}` },
    shukan: { en: (i) => `〜週間 counts duration in weeks.${[1,8,10].includes(i%10) ? ' Note the sound change: しゅうかん→っしゅうかん.' : ' Regular pattern: number + しゅうかん.'}`, ja: (i) => `〜週間は期間（週）を数えます。${[1,8,10].includes(i%10) ? '促音（っ）が入ります。' : ''}` },
    kagetsu: { en: (i) => `〜か月 counts duration in months.${[1,6,8,10].includes(i%10) ? ' Note the sound change: かげつ→っかげつ.' : ' Regular pattern: number + かげつ.'}`, ja: (i) => `〜か月は期間（月数）を数えます。${[1,6,8,10].includes(i%10) ? '促音（っ）が入ります。' : ''}` },
    nen: { en: (i) => `〜年 counts years or duration in years.${i === 4 ? ' Uses よ (not よん): よねん.' : i === 9 ? ' Can be きゅうねん or くねん.' : ' Regular pattern: number + ねん.'}`, ja: (i) => `〜年は年数を数えます。${i === 4 ? '「よねん」と読みます。' : ''}` },
    kai_f: { en: (i) => `〜回 counts frequency/number of times.${[1,6,8,10].includes(i%10) ? ' Note the sound change: かい→っかい.' : ' Regular pattern: number + かい.'}`, ja: (i) => `〜回は回数を数えます。${[1,6,8,10].includes(i%10) ? '促音（っ）が入ります。' : ''}` },
    peji: { en: (i) => `〜ページ counts pages in a book, magazine, or document. It is imported from English and written in katakana. There are no major sound changes, and it simply combines a number with ページ.`, ja: (i) => `〜ページは本や書類のページ数を表す外来語の助数詞です。音変化はなく、数字の後にそのまま「ページ」を付けます。` },
    do: { en: (i) => `〜度 counts frequency (number of times) or temperature/angles (degrees). It does not undergo major sound changes and combines directly with numbers.`, ja: (i) => `〜度は回数（〜回）や温度・角度（〜度）を表す助数詞です。大きな音変化はなく、数字の後にそのまま「度」を付けます。` },
    banme: { en: (i) => `〜番目 is used to express ordinal sequence or order (e.g., "1st", "2nd", "3rd"). It is formed by adding 目 (me) to the counter 番 (ban). No sound changes occur.`, ja: (i) => `〜番目は順序や順番（1番目、2番目など）を表します。助数詞の「番」に「目」を付けることで、順序を表す表現になります。` },
    kiro: { en: (i) => `〜キロ is a katakana unit representing kilograms (kg) or kilometers (km) depending on the context. There are no sound changes; you just combine the number and キロ.`, ja: (i) => `〜キロは重さ（キログラム）や距離（キロメートル）を表す外来語の単位です。音変化はなく、数字の後にそのまま「キロ」を付けます。` },
    metoru: { en: (i) => `〜メートル is a katakana unit representing meters (m) for length or distance. It has no sound changes and is combined directly with the number.`, ja: (i) => `〜メートルは長さや距離を表す外来語の単位（m）です。音変化はなく、数字の後にそのまま「メートル」を付けます。` },
    senchi: { en: (i) => `〜センチ is a katakana unit representing centimeters (cm) for length. It is derived from English "centimeter" and does not undergo sound changes.`, ja: (i) => `〜センチは長さを表す外来語の単位（センチメートル/cm）です。音変化はなく、数字の後にそのまま「センチ」を付けます。` }
};

const addGroup = (prefix, engSingular, engPlural, em, kanjiSuffix, hiraSuffix, upTo, baseHira, tensHira, exceptions, usageHint = "") => {
    const expTemplate = counterExplanations[prefix];
    for (let i = 1; i <= upTo; i++) {
        let hiraList = [];
        
        if (exceptions[i]) {
            hiraList = Array.isArray(exceptions[i]) ? exceptions[i] : [exceptions[i]];
        } else {
            let t = Math.floor(i / 10);
            let o = i % 10;
            let hira = "";
            if (o === 0) {
                let tenPrefix = t === 1 ? "" : t === 2 ? "に" : t === 3 ? "さん" : t === 4 ? "よん" : t === 5 ? "ご" : "ろく";
                hira = tenPrefix + tensHira;
            } else {
                let tenStr = t === 0 ? "" : t === 1 ? "じゅう" : t === 2 ? "にじゅう" : t === 3 ? "さんじゅう" : t === 4 ? "よんじゅう" : t === 5 ? "ごじゅう" : "ろくじゅう";
                hira = tenStr + baseHira[o];
            }
            hiraList = [hira];
        }
        
        let eng = i === 1 ? `1 ${engSingular}` : `${i} ${engPlural}`;
        if (prefix === "nichi") {
            let suffix = "th";
            if (i % 10 === 1 && i !== 11) suffix = "st";
            else if (i % 10 === 2 && i !== 12) suffix = "nd";
            else if (i % 10 === 3 && i !== 13) suffix = "rd";
            eng = `${i}${suffix} ${engSingular}`;
        }
        if (prefix === "ban") eng = `Number ${i}`;
        if (prefix === "gatsu") {
            const months = ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
            eng = months[i];
        }

        let hintText = usageHint ? ` (${usageHint})` : "";
        eng += `${hintText} [〜${kanjiSuffix}]`;

        let kan = getKanji(i) + kanjiSuffix;
        if (prefix === "nichi" && i === 14) kan = "十四日";
        if (prefix === "nichi" && i === 20) kan = "二十日";
        if (prefix === "nichi" && i === 24) kan = "二十四日";
        if (prefix === "sai" && i === 20) kan = "二十歳";

        let wrongs = getWrongs(prefix, i, hiraList[0], hiraSuffix);
        wrongs = wrongs.filter(w => !hiraList.includes(w));

        const entry = {
            id: `cnt_${prefix}_${i}`, 
            type: "counter", 
            category: "counters",
            english: eng, 
            emoji: getEmoji(em, i), 
            answers: hiraList, 
            kanji: [kan], 
            hiragana: [hiraList[0]],
            wrong_answers: wrongs
        };
        if (expTemplate) {
            entry.explanation = { en: expTemplate.en(i), ja: expTemplate.ja(i) };
        }
        n5_counters.push(entry);
    }
};

// ==========================================
// 🍎 1. つ (tsu) - General objects (1-10)
// ==========================================
const tsu = ["", "ひとつ", "ふたつ", "みっつ", "よっつ", "いつつ", "むっつ", "ななつ", "やっつ", "ここのつ", "とお"];
const tsuWrongs = [[], ["いちつ", "いっこ", "ひと"], ["につ", "にこ", "ふた"], ["さんつ", "みこ", "みつ"], ["よんつ", "しつ", "よつ"], ["ごつ", "いつ", "いつこ"], ["ろくつ", "むつ", "むっこ"], ["しちつ", "なな", "ななこ"], ["はちつ", "やつ", "やっこ"], ["きゅうつ", "ここの", "くつ"], ["じゅうつ", "じゅっこ", "とつ"]];
for(let i=1; i<=10; i++) {
    n5_counters.push({ 
        id: `cnt_tsu_${i}`, type: "counter", category: "counters", 
        english: `${i} general object${i>1?'s':''} (abstract/shapes) [〜つ]`, 
        emoji: getEmoji("🍎", i), answers: [tsu[i]], kanji: [i===10?"十":getKanji(i)+"つ"], hiragana: [tsu[i]], wrong_answers: tsuWrongs[i],
        explanation: { en: `〜つ is the native Japanese counter for general objects (1-10). These readings use the traditional wago system and must be memorized as they are irregular.`, ja: `〜つは和語の一般的な助数詞で、1〜10までの物を数えます。固有の読み方を覚える必要があります。` }
    });
}

// ==========================================
// 👤 各種助数詞の生成
// ==========================================
addGroup("nin", "person", "people", "👤", "人", "にん", 30, ["", "いちにん", "ににん", "さんにん", "よにん", "ごにん", "ろくにん", "ななにん", "はちにん", "きゅうにん"], "じゅうにん", {1: "ひとり", 2: "ふたり", 4: "よにん", 7: ["ななにん", "しちにん"], 9: ["きゅうにん", "くにん"], 14: "じゅうよにん", 24: "にじゅうよにん"});
addGroup("hon", "long object", "long objects", "✏️", "本", "ほん", 30, ["", "いっぽん", "にほん", "さんぼん", "よんほん", "ごほん", "ろっぽん", "ななほん", "はっぽん", "きゅうほん"], "じゅっぽん", {6: ["ろっぽん", "ろくほん"], 8: ["はっぽん", "はちほん"]}, "pens, trees");
addGroup("hiki", "small animal", "small animals", "🐶", "匹", "ひき", 30, ["", "いっぴき", "にひき", "さんびき", "よんひき", "ごひき", "ろっぴき", "ななひき", "はっぴき", "きゅうひき"], "じゅっぴき", {6: ["ろっぴき", "ろくひき"], 8: ["はっぴき", "はちひき"]}, "dogs, cats");
addGroup("mai", "flat object", "flat objects", "📄", "枚", "まい", 30, ["", "いちまい", "にまい", "さんまい", "よんまい", "ごまい", "ろくまい", "ななまい", "はちまい", "きゅうまい"], "じゅうまい", {}, "paper, shirts");
addGroup("ko", "small object", "small objects", "🥚", "個", "こ", 30, ["", "いっこ", "にこ", "さんこ", "よんこ", "ごこ", "ろっこ", "ななこ", "はっこ", "きゅうこ"], "じゅっこ", {}, "eggs, boxes");
addGroup("hai", "cup/glass", "cups/glasses", "☕", "杯", "はい", 30, ["", "いっぱい", "にはい", "さんばい", "よんはい", "ごはい", "ろっぱい", "ななはい", "はっぱい", "きゅうはい"], "じゅっぱい", {6: ["ろっぱい", "ろくはい"], 8: ["はっぱい", "はちはい"]}, "drinks");
addGroup("satsu", "book", "books", "📖", "冊", "さつ", 30, ["", "いっさつ", "にさつ", "さんさつ", "よんさつ", "ごさつ", "ろくさつ", "ななさつ", "はっさつ", "きゅうさつ"], "じゅっさつ", {}, "books");
addGroup("dai", "machine/vehicle", "machines/vehicles", "🚗", "台", "だい", 30, ["", "いちだい", "にだい", "さんだい", "よんだい", "ごだい", "ろくだい", "ななだい", "はちだい", "きゅうだい"], "じゅうだい", {}, "cars, PCs");
addGroup("kai", "floor", "floors", "🏢", "階", "かい", 30, ["", "いっかい", "にかい", "さんがい", "よんかい", "ごかい", "ろっかい", "ななかい", "はっかい", "きゅうかい"], "じゅっかい", {}, "building floors");

// ★修正: 3足は現代では「さんそく」が主流のため、主回答を「さんそく」とし「さんぞく」も正解として許容する
addGroup("soku", "pair", "pairs", "👟", "足", "そく", 30, ["", "いっそく", "にそく", "さんそく", "よんそく", "ごそく", "ろくそく", "ななそく", "はっそく", "きゅうそく"], "じゅっそく", {3: ["さんそく", "さんぞく"]}, "shoes, socks");

addGroup("ban", "Number", "Number", "🥇", "番", "ばん", 30, ["", "いちばん", "にばん", "さんばん", "よんばん", "ごばん", "ろくばん", "ななばん", "はちばん", "きゅうばん"], "じゅうばん", {}, "order");
addGroup("sai", "year old", "years old", "🎂", "歳", "さい", 30, ["", "いっさい", "にさい", "さんさい", "よんさい", "ごさい", "ろくさい", "ななさい", "はっさい", "きゅうさい"], "じゅっさい", {20: "はたち"}, "age");
addGroup("nichi", "day of the month", "day of the month", "🗓️", "日", "にち", 31, ["", "いちにち", "ににち", "さんにち", "よっか", "ごにち", "ろくにち", "しちにち", "はちにち", "くにち"], "じゅうにち", {1: "ついたち", 2: "ふつか", 3: "みっか", 4: "よっか", 5: "いつか", 6: "むいか", 7: "なのか", 8: "ようか", 9: "ここのか", 10: "とおか", 14: "じゅうよっか", 20: "はつか", 24: "にじゅうよっか"}, "calendar");
addGroup("gatsu", "Month", "Month", "📅", "月", "がつ", 12, ["", "いちがつ", "にがつ", "さんがつ", "しがつ", "ごがつ", "ろくがつ", "しちがつ", "はちがつ", "くがつ"], "じゅうがつ", {4: "しがつ", 7: "しちがつ", 9: "くがつ"}, "calendar");
addGroup("fun", "minute", "minutes", "⏱️", "分", "ふん", 60, ["", "いっぷん", "にふん", "さんぷん", "よんぷん", "ごふん", "ろっぷん", "ななふん", "はっぷん", "きゅうふん"], "じゅっぷん", {7: ["ななふん", "しちふん"]}, "time");
addGroup("ji", "o'clock", "o'clock", "🕒", "時", "じ", 24, ["", "いちじ", "にじ", "さんじ", "よじ", "ごじ", "ろくじ", "しちじ", "はちじ", "くじ"], "じゅうじ", {4: "よじ", 7: ["しちじ", "ななじ"], 9: "くじ", 14: "じゅうよじ", 24: "にじゅうよじ"}, "time");
addGroup("jikan", "hour", "hours", "⏳", "時間", "じかん", 30, ["", "いちじかん", "にじかん", "さんじかん", "よじかん", "ごじかん", "ろくじかん", "ななじかん", "はちじかん", "くじかん"], "じゅうじかん", {4: "よじかん", 7: ["しちじかん", "ななじかん"], 9: "くじかん", 14: "じゅうよじかん", 24: "にじゅうよじかん"}, "duration");
addGroup("shukan", "week", "weeks", "🗓️", "週間", "しゅうかん", 30, ["", "いっしゅうかん", "にしゅうかん", "さんしゅうかん", "よんしゅうかん", "ごしゅうかん", "ろくしゅうかん", "ななしゅうかん", "はっしゅうかん", "きゅうしゅうかん"], "じゅっしゅうかん", {}, "duration");
addGroup("kagetsu", "month", "months", "📆", "か月", "かげつ", 30, ["", "いっかげつ", "にかげつ", "さんかげつ", "よんかげつ", "ごかげつ", "ろっかげつ", "ななかげつ", "はっかげつ", "きゅうかげつ"], "じゅっかげつ", {}, "duration");
addGroup("nen", "year", "years", "📅", "年", "ねん", 30, ["", "いちねん", "にねん", "さんねん", "よねん", "ごねん", "ろくねん", "ななねん", "はちねん", "きゅうねん"], "じゅうねん", {4: "よねん", 7: ["ななねん", "しちねん"], 9: ["きゅうねん", "くねん"], 14: "じゅうよねん", 24: "にじゅうよねん"}, "duration");
addGroup("kai_f", "time", "times", "🔄", "回", "かい", 30, ["", "いっかい", "にかい", "さんかい", "よんかい", "ごかい", "ろっかい", "ななかい", "はっかい", "きゅうかい"], "じゅっかい", {}, "frequency");

// ==========================================
// 📏 22. 単位・その他 (Units & Others)
// ==========================================
addGroup("peji", "page", "pages", "📄", "ページ", "ぺーじ", 30, ["", "いっぺーじ", "にぺーじ", "さんぺーじ", "よんぺーじ", "ごぺーじ", "ろっぺーじ", "ななぺーじ", "はっぺーじ", "きゅうぺーじ"], "じゅっぺーじ", {}, "pages");
addGroup("do", "time/degree", "times/degrees", "🌡️", "度", "ど", 30, ["", "いちど", "にど", "さんど", "よんど", "ごど", "ろくど", "ななど", "はちど", "きゅうど"], "じゅうど", {}, "times or temperature");
addGroup("banme", "th item", "th items", "🎯", "番目", "ばんめ", 20, ["", "いちばんめ", "にばんめ", "さんばんめ", "よんばんめ", "ごばんめ", "ろくばんめ", "ななばんめ", "はちばんめ", "きゅうばんめ"], "じゅうばんめ", {}, "ordinal order");
addGroup("kiro", "kilo (kg/km)", "kilos (kg/km)", "⚖️", "キロ", "きろ", 30, ["", "いっきろ", "にきろ", "さんきろ", "よんきろ", "ごきろ", "ろっきろ", "ななきろ", "はっきろ", "きゅうきろ"], "じゅっきろ", {}, "weight or distance");
addGroup("metoru", "meter", "meters", "📏", "メートル", "めーとる", 30, ["", "いちめーとる", "にめーとる", "さんめーとる", "よんめーとる", "ごめーとる", "ろくめーとる", "ななめーとる", "はちめーとる", "きゅうめーとる"], "じゅうめーとる", {}, "length");
addGroup("senchi", "cm", "cm", "📏", "センチ", "せんち", 30, ["", "いっせんち", "にせんち", "さんせんち", "よんせんち", "ごせんち", "ろくせんち", "ななせんち", "はっせんち", "きゅうせんち"], "じゅっせんち", {}, "length (cm)");

// ==========================================
// 💴 23. 円 (en) - Money / Yen
// ==========================================
const onesHira = ["", "いち", "に", "さん", "よん", "ご", "ろく", "なな", "はち", "きゅう"];
const tensHira = ["", "じゅう", "にじゅう", "さんじゅう", "よんじゅう", "ごじゅう", "ろくじゅう", "ななじゅう", "はちじゅう", "きゅうじゅう"];
const kanjiDigits = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"];

for (let i = 0; i <= 100; i++) {
    let hira = ""; let kan = "";
    if (i === 0) { hira = "ぜろえん"; kan = "零円"; } 
    else if (i === 100) { hira = "ひゃくえん"; kan = "百円"; } 
    else {
        let t = Math.floor(i / 10); let o = i % 10;
        let tHira = t === 0 ? "" : tensHira[t];
        let oHira = o === 4 ? "よ" : onesHira[o];
        hira = tHira + oHira + "えん";
        let kanTen = t === 1 ? "十" : t > 1 ? kanjiDigits[t] + "十" : "";
        kan = kanTen + kanjiDigits[o] + "円";
    }
    
    n5_counters.push({
        id: `cnt_en_${i}`, type: "counter", category: "counters",
        english: `${i} Yen [〜円]`, emoji: `💴 ${i}`,
        answers: [hira], kanji: [kan], hiragana: [hira],
        wrong_answers: getWrongs("en", i, hira, "えん"),
        explanation: { en: `〜円 is the counter for Japanese currency (Yen).${i === 4 ? ' 4 uses よ (not よん): よえん.' : i === 7 ? ' 7 uses なな: ななえん.' : i === 9 ? ' 9 uses きゅう: きゅうえん.' : ''} Read the number + えん.`, ja: `〜円は日本の通貨単位です。${i === 4 ? '4円は「よえん」と読みます。' : '数字に「えん」を付けます。'}` }
    });
}

// 🛒 トラップ価格・桁ズレなど
const yenTraps = [
    { num: 108, eng: "108 Yen (8% Tax)", hiragana: "ひゃくはちえん", kanji: "百八円", wrongs: ["ひゃっぱちえん", "ひゃくはっえん", "ひゃくぱちえん"] },
    { num: 110, eng: "110 Yen (10% Tax)", hiragana: "ひゃくじゅうえん", kanji: "百十円", wrongs: ["ひゃくとうえん", "ひゃっじゅうえん", "ひゃくじゅえん"] },
    { num: 300, eng: "300 Yen", hiragana: "さんびゃくえん", kanji: "三百円", wrongs: ["さんひゃくえん", "さんぴゃくえん", "みっひゃくえん"] },
    { num: 324, eng: "324 Yen (8% Tax)", hiragana: "さんびゃくにじゅうよんえん", kanji: "三百二十四円", wrongs: ["さんひゃくにじゅうしえん", "さんびゃくふたじゅうよえん", "さんぴゃくにじゅうよんえん"] },
    { num: 400, eng: "400 Yen", hiragana: "よんひゃくえん", kanji: "四百円", wrongs: ["しひゃくえん", "よんびゃくえん", "よっぴゃくえん"] },
    { num: 500, eng: "500 Yen (Biggest coin)", hiragana: "ごひゃくえん", kanji: "五百円", wrongs: ["ごびゃくえん", "ごっぴゃくえん", "いつひゃくえん"] },
    { num: 600, eng: "600 Yen", hiragana: "ろっぴゃくえん", kanji: "六百円", wrongs: ["ろくひゃくえん", "ろくびゃくえん", "ろっひゃくえん"] },
    { num: 800, eng: "800 Yen", hiragana: "はっぴゃくえん", kanji: "八百円", wrongs: ["はちひゃくえん", "はちびゃくえん", "はっひゃくえん"] },
    { num: 900, eng: "900 Yen", hiragana: "きゅうひゃくえん", kanji: "九百円", wrongs: ["くひゃくえん", "きゅうびゃくえん", "きゅっぴゃくえん"] },
    { num: 980, eng: "980 Yen (Common Price)", hiragana: "きゅうひゃくはちじゅうえん", kanji: "九百八十円", wrongs: ["きゅうびゃくはちじゅうえん", "くひゃくはちじゅうえん", "きゅうひゃくぱちじゅうえん"] },
    { num: 1000, eng: "1,000 Yen", hiragana: "せんえん", kanji: "千円", wrongs: ["いちせんえん", "ぜんえん", "じゅうひゃくえん"] },
    { num: 1500, eng: "1,500 Yen", hiragana: "せんごひゃくえん", kanji: "千五百円", wrongs: ["いちせんごひゃくえん", "せんごびゃくえん", "ぜんごひゃくえん"] },
    { num: 1980, eng: "1,980 Yen (Common Price)", hiragana: "せんきゅうひゃくはちじゅうえん", kanji: "千九百八十円", wrongs: ["いちせんきゅうひゃくはちじゅうえん", "ぜんきゅうびゃくはちじゅうえん", "せんくひゃくはちじゅうえん"] },
    { num: 2000, eng: "2,000 Yen", hiragana: "にせんえん", kanji: "二千円", wrongs: ["にぜんえん", "ふたせんえん", "にっせんえん"] },
    { num: 3000, eng: "3,000 Yen", hiragana: "さんぜんえん", kanji: "三千円", wrongs: ["さんせんえん", "みっせんえん", "さんぜん"] },
    { num: 3500, eng: "3,500 Yen", hiragana: "さんぜんごひゃくえん", kanji: "三千五百円", wrongs: ["さんせんごひゃくえん", "さんぜんごびゃくえん", "みっせんごひゃくえん"] },
    { num: 3980, eng: "3,980 Yen (Common Price)", hiragana: "さんぜんきゅうひゃくはちじゅうえん", kanji: "三千九百八十円", wrongs: ["さんせんきゅうひゃくはちじゅうえん", "さんぜんくひゃくはちじゅうえん", "さんぜんきゅうびゃくはちじゅうえん"] },
    { num: 4000, eng: "4,000 Yen", hiragana: "よんせんえん", kanji: "四千円", wrongs: ["しせんえん", "よんぜんえん", "よっせんえん"] },
    { num: 4800, eng: "4,800 Yen", hiragana: "よんせんはっぴゃくえん", kanji: "四千八百円", wrongs: ["よんぜんはっぴゃくえん", "しせんはちひゃくえん", "よんせんはちひゃくえん"] },
    { num: 5000, eng: "5,000 Yen", hiragana: "ごせんえん", kanji: "五千円", wrongs: ["ごぜんえん", "いつせんえん", "ごっせんえん"] },
    { num: 6000, eng: "6,000 Yen", hiragana: "ろくせんえん", kanji: "六千円", wrongs: ["ろっせんえん", "ろくぜんえん", "むっせんえん"] },
    { num: 6800, eng: "6,800 Yen", hiragana: "ろくせんはっぴゃくえん", kanji: "六千八百円", wrongs: ["ろっせんはっぴゃくえん", "ろくせんはちひゃくえん", "ろくぜんはっぴゃくえん"] },
    { num: 8000, eng: "8,000 Yen", hiragana: "はっせんえん", kanji: "八千円", wrongs: ["はちせんえん", "はっぜんえん", "やっせんえん"] },
    { num: 8300, eng: "8,300 Yen", hiragana: "はっせんさんびゃくえん", kanji: "八千三百円", wrongs: ["はちせんさんびゃくえん", "はっせんさんひゃくえん", "はっぜんさんびゃくえん"] },
    { num: 10000, eng: "10,000 Yen", hiragana: "いちまんえん", kanji: "一万円", wrongs: ["まんえん", "じゅうせんえん", "いちまおえん"] },
    { num: 15000, eng: "15,000 Yen", hiragana: "いちまんごせんえん", kanji: "一万五千円", wrongs: ["まんごせんえん", "じゅうごせんえん", "いちまんごぜんえん"] },
    { num: 50000, eng: "50,000 Yen", hiragana: "ごまんえん", kanji: "五万円", wrongs: ["ごじゅうせんえん", "ごうまんえん", "いつまんえん"] },
    { num: 98000, eng: "98,000 Yen", hiragana: "きゅうまんはっせんえん", kanji: "九万八千円", wrongs: ["きゅうじゅうはちせんえん", "くまんはっせんえん", "きゅうまんはちせんえん"] },
    { num: 100000, eng: "100,000 Yen (100 thousand)", hiragana: "じゅうまんえん", kanji: "十万円", wrongs: ["ひゃくせんえん", "いちひゃくせんえん", "とおまんえん"] },
    { num: 1000000, eng: "1,000,000 Yen (1 million)", hiragana: "ひゃくまんえん", kanji: "百万円", wrongs: ["ミリオンえん", "じゅうじゅうまんえん", "ひゃくせんせんえん"] }
];

yenTraps.forEach(y => {
    n5_counters.push({
        id: `cnt_en_trap_${y.num}`, type: "counter", category: "counters",
        english: `${y.eng} [〜円]`, emoji: `💴 ${y.num.toLocaleString()}`,
        answers: [y.hiragana], kanji: [y.kanji], hiragana: [y.hiragana], wrong_answers: y.wrongs,
        explanation: { en: `Reading larger yen amounts requires combining hundreds (ひゃく), thousands (せん), and ten-thousands (まん). Watch for sound changes: 300→さんびゃく, 600→ろっぴゃく, 800→はっぴゃく, 3000→さんぜん, 8000→はっせん.`, ja: `大きな金額は百（ひゃく）・千（せん）・万（まん）を組み合わせます。音変化に注意：300→さんびゃく、600→ろっぴゃく、3000→さんぜん。` }
    });
});

// ==========================================
// 🚉 24. N5特有の複合トラップ (半, 年間, 番線)
// ==========================================
const n5Traps = [
    { id: "cnt_han_1", type: "counter", category: "counters", english: "1:30 (Half past 1) [〜時半]", emoji: "🕒 1:30", answers: ["いちじはん"], kanji: ["一時半"], hiragana: ["いちじはん"], wrong_answers: ["いちじかん", "ひとつはん", "いっじはん"] , explanation: { en: '〜時半 (jihan) is used to express "half past the hour" when telling time. For example, 1時半 means 1:30.', ja: '時間で「〜時半」は「〜時30分」を意味します。' }},
    { id: "cnt_han_4", type: "counter", category: "counters", english: "4:30 (Half past 4) [〜時半]", emoji: "🕒 4:30", answers: ["よじはん"], kanji: ["四時半"], hiragana: ["よじはん"], wrong_answers: ["よんじはん", "しじはん", "よっつはん"] , explanation: { en: '〜時半 (jihan) is used to express "half past the hour" when telling time. For example, 1時半 means 1:30.', ja: '時間で「〜時半」は「〜時30分」を意味します。' }},
    { id: "cnt_han_9", type: "counter", category: "counters", english: "9:30 (Half past 9) [〜時半]", emoji: "🕒 9:30", answers: ["くじはん"], kanji: ["九時半"], hiragana: ["くじはん"], wrong_answers: ["きゅうじはん", "ここのじはん", "くじかん"] , explanation: { en: '〜時半 (jihan) is used to express "half past the hour" when telling time. For example, 1時半 means 1:30.', ja: '時間で「〜時半」は「〜時30分」を意味します。' }},
    { id: "cnt_jikan_han_1", type: "counter", category: "counters", english: "1.5 hours [〜時間半]", emoji: "⏳ 1.5 hrs", answers: ["いちじかんはん"], kanji: ["一時間半"], hiragana: ["いちじかんはん"], wrong_answers: ["いちじはん", "いっじかんはん", "ひとつじかんはん"] , explanation: { en: '〜時間半 (jikanhan) is used to express a duration of "X and a half hours." For example, 一時間半 means 1.5 hours.', ja: '「X時間半」は「X時間30分」という時間の長さを表します。' }},
    { id: "cnt_jikan_han_4", type: "counter", category: "counters", english: "4.5 hours [〜時間半]", emoji: "⏳ 4.5 hrs", answers: ["よじかんはん"], kanji: ["四時間半"], hiragana: ["よじかんはん"], wrong_answers: ["よんじかんはん", "よじはん", "しじかんはん"] , explanation: { en: '〜時間半 (jikanhan) is used to express a duration of "X and a half hours." For example, 一時間半 means 1.5 hours.', ja: '「X時間半」は「X時間30分」という時間の長さを表します。' }},
    { id: "cnt_nenkan_1", type: "counter", category: "counters", english: "For 1 year [〜年間]", emoji: "📅 1 yr", answers: ["いちねんかん"], kanji: ["一年間"], hiragana: ["いちねんかん"], wrong_answers: ["いちねん", "いっねんかん", "ひとつねんかん"] , explanation: { en: '〜年間 (nenkan) is the counter for a duration of years. It specifies how long something lasts, like "for 3 years."', ja: '期間としての「〜年」を数える際に使います。継続する年数を表します。' }},
    { id: "cnt_nenkan_3", type: "counter", category: "counters", english: "For 3 years [〜年間]", emoji: "📅 3 yrs", answers: ["さんねんかん"], kanji: ["三年間"], hiragana: ["さんねんかん"], wrong_answers: ["みっねんかん", "さんねん", "さんねんが"] , explanation: { en: '〜年間 (nenkan) is the counter for a duration of years. It specifies how long something lasts, like "for 3 years."', ja: '期間としての「〜年」を数える際に使います。継続する年数を表します。' }},
    { id: "cnt_nenkan_4", type: "counter", category: "counters", english: "For 4 years [〜年間]", emoji: "📅 4 yrs", answers: ["よねんかん"], kanji: ["四年間"], hiragana: ["よねんかん"], wrong_answers: ["よんねんかん", "しねんかん", "よっつねんかん"] , explanation: { en: '〜年間 (nenkan) is the counter for a duration of years. It specifies how long something lasts, like "for 3 years."', ja: '期間としての「〜年」を数える際に使います。継続する年数を表します。' }},
    { id: "cnt_nenkan_10", type: "counter", category: "counters", english: "For 10 years [〜年間]", emoji: "📅 10 yrs", answers: ["じゅうねんかん"], kanji: ["十年間"], hiragana: ["じゅうねんかん"], wrong_answers: ["じゅっねんかん", "とおねんかん", "じゅうねん"] , explanation: { en: '〜年間 (nenkan) is the counter for a duration of years. It specifies how long something lasts, like "for 3 years."', ja: '期間としての「〜年」を数える際に使います。継続する年数を表します。' }},
    { id: "cnt_bansen_1", type: "counter", category: "counters", english: "Track No. 1 [〜番線]", emoji: "🚉 Track 1", answers: ["いちばんせん"], kanji: ["一番線"], hiragana: ["いちばんせん"], wrong_answers: ["いっばんせん", "いちばん", "ひとつばんせん"] , explanation: { en: '〜番線 (bansen) is the counter used for train track numbers or platform numbers at a station. It indicates "Track No. X."', ja: '駅のホームや電車の番線（トラック）を数えます。' }},
    { id: "cnt_bansen_2", type: "counter", category: "counters", english: "Track No. 2 [〜番線]", emoji: "🚉 Track 2", answers: ["にばんせん"], kanji: ["二番線"], hiragana: ["にばんせん"], wrong_answers: ["ふたばんせん", "にばん", "にばんぜん"] , explanation: { en: '〜番線 (bansen) is the counter used for train track numbers or platform numbers at a station. It indicates "Track No. X."', ja: '駅のホームや電車の番線（トラック）を数えます。' }},
    { id: "cnt_bansen_3", type: "counter", category: "counters", english: "Track No. 3 [〜番線]", emoji: "🚉 Track 3", answers: ["さんばんせん"], kanji: ["三番線"], hiragana: ["さんばんせん"], wrong_answers: ["さんばんぜん", "みっばんせん", "さんばん"] , explanation: { en: '〜番線 (bansen) is the counter used for train track numbers or platform numbers at a station. It indicates "Track No. X."', ja: '駅のホームや電車の番線（トラック）を数えます。' }},
    { id: "cnt_bansen_4", type: "counter", category: "counters", english: "Track No. 4 [〜番線]", emoji: "🚉 Track 4", answers: ["よんばんせん"], kanji: ["四番線"], hiragana: ["よんばんせん"], wrong_answers: ["よばんせん", "しばんせん", "よんばんぜん"] , explanation: { en: '〜番線 (bansen) is the counter used for train track numbers or platform numbers at a station. It indicates "Track No. X."', ja: '駅のホームや電車の番線（トラック）を数えます。' }}
];

n5Traps.forEach(t => n5_counters.push(t));

// Disable audio specifically for this course module
n5_counters.forEach(q => {
    q.disableAudio = true;
});