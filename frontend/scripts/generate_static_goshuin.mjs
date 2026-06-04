import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FRONTEND_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.resolve(FRONTEND_DIR, 'public');
const OFFICIAL_DOMAIN = 'https://soya-eagle-online.com';

function ensureDirectoryExistence(filePath) {
    const dirname = path.dirname(filePath);
    if (fs.existsSync(dirname)) return;
    ensureDirectoryExistence(dirname);
    fs.mkdirSync(dirname);
}

// 12 Bilingual High-Quality Quizzes for Shrines & Temples Manners
const SHRINE_QUIZZES = {
  "shrine-goshuin": {
    "question": "神社やお寺で神聖な「御朱印（Goshuin）」を授与してもらう（もらう）際、最も重要な正しいマナーはどれでしょうか？",
    "questionEn": "What is the most critical and correct etiquette when requesting a sacred 'Goshuin' stamp at Shinto shrines or Buddhist temples?",
    "options": [
      "お参り（拝礼）をする前に、社務所へ直行して「早くスタンプを押して」と頼む",
      "必ず本殿・本堂で「参拝（お祈り）」を済ませてから、御朱印帳の書いてほしい白紙のページを開いて提出する",
      "御朱印を書いてもらっている神職や僧侶の顔の前にスマホを突き出し、至近距離で動画撮影をする",
      "スタンプラリーと同じなので、そこらへんの雑記帳やノートを差し出す"
    ],
    "optionsEn": [
      "Head straight to the register office before offering any prayers and shout: 'Hurry up and stamp my book!'",
      "Always complete your 'worship/prayer' at the main altar first, then present your Goshuin-cho opened directly to a blank page",
      "Thrust your smartphone directly in front of the writing priest's face to capture close-up video clips for social media",
      "Treat it exactly like a commercial stamp rally and hand over any random travel planner or notebook page"
    ],
    "correctIndex": 1,
    "explanation": "御朱印は観光用スタンプではなく「神仏とのご縁の尊い証（参拝の証）」です。そのため、お参りを済ませてから授与所に行くのが厳格なマナーです。また、書いてほしい白紙のページを開いて渡します。",
    "explanationEn": "A Goshuin represents a holy bond with the Shinto/Buddhist deities. You must offer prayers at the main altar prior to requesting the stamp. Always present your Goshuin-cho opened cleanly to your desired blank page."
  },
  "shrine-goshuincho": {
    "question": "お寺や神社で御朱印をいただくための専用の屏風折ノート「御朱印帳（Goshuin-cho）」に関する正しいルールはどれでしょうか？",
    "questionEn": "What is the correct rule regarding the specialized accordion-style seal book ('Goshuin-cho') used for collecting temple stamps?",
    "options": [
      "御朱印帳には、各地の観光用スタンプや旅の日記メモも同じページに混在させて書いて良い",
      "御朱印は極めて神聖なものであるため、一般のスタンプ帳やメモ帳には原則として書いてもらえない（専用の御朱印帳が必須）",
      "御朱印帳は、一度使い切ったらゴミとして燃えるゴミの日に出して廃棄しなければならない",
      "御朱印帳は、何人もの友達と共有して1冊に色々な人の名前を書いてもらって良い"
    ],
    "optionsEn": [
      "You are free to combine commercial tourist stamps and personal diary entries on the same pages inside your Goshuin-cho",
      "Because Goshuin is highly sacred, Shinto priests will refuse to write them in standard memo pads or commercial travel books; a dedicated Goshuin-cho is mandatory",
      "Once you completely fill your Goshuin-cho, you must discard it in your household burnable garbage bin",
      "A Goshuin-cho can be shared among multiple friends, letting everyone have their names written inside a single book"
    ],
    "correctIndex": 1,
    "explanation": "御朱印帳は神聖な信仰ノートです。観光用のスタンプや個人的な旅行記などの雑記が書かれたメモ帳を提示すると、神仏への不敬とみなされ御朱印の執筆を拒否されます。専用のノートを用意するのがスマートなハックです。",
    "explanationEn": "To preserve sanctity, Shinto priests will refuse to write in normal notebook pages. You must use a dedicated accordion-folded Goshuin-cho. Keep it pristine and separate from common tourist stamp books."
  },
  "shrine-omamori": {
    "question": "購入してから1年以上が経過し、役目を終えた日本の「お守り（Omamori）」の最も正しい処分方法はどれでしょうか？",
    "questionEn": "What is the most respectful and correct method to dispose of an old protective amulet ('Omamori') after one year of use?",
    "options": [
      "ゴミ箱に他の家庭ゴミと一緒にポイ捨てする",
      "神社や寺院の境内に設置されている「古札納所（こふださためしょ）」に返納し、お焚き上げ（浄火で燃やす）してもらう",
      "ハサミでバラバラに細かく切り刻んで、プラスチックごみの日に捨てる",
      "友達に「中古のお守り」としてフリマアプリで高く転売する"
    ],
    "optionsEn": [
      "Throw it directly into your common household trash bin alongside standard food waste",
      "Return it to the 'Kofatsunosho' drop-box at Shinto shrines or temples so it can be ritually cremated in a sacred bonfire ('Otakiage')",
      "Shred it into tiny pieces with scissors and throw it away in your plastic recycling bag",
      "Sell it on online marketplace apps to strangers as a premium 'used amulet' for high prices"
    ],
    "correctIndex": 1,
    "explanation": "お守りには神仏の分霊が宿っているため、家庭のゴミ箱に捨てるのは縁起の悪いタブーです。神社や寺院の「古札納所」へお礼の寄付金と共に返納し、「お焚き上げ」で火葬・お清めをしてもらうのが大人のマナーです。",
    "explanationEn": "Dumping old amulets in trash cans is a spiritual taboo. Bring them back to a shrine or temple's 'Kofatsunosho' drop-box. They will be burned in a holy fire ('Otakiage') to release Soya's inner deity with gratitude."
  },
  "shrine-omikuji": {
    "question": "おみくじで「凶（Bad luck）」などの悪い結果が出た際、境内の金属ワイヤーや木に結びつける（Musubu）文化的理由は何でしょうか？",
    "questionEn": "What is the cultural reason for folding and tying paper fortunes ('Omikuji') to wire racks or tree branches when you draw 'Kyo' (Bad Luck)?",
    "options": [
      "神社の景観を白くカラフルに飾るためのデコレーション目的である",
      "「凶」という悪い運勢を神聖な境内に留め置き、神様の力で「吉」に転じてもらう（修行してもらう）ため",
      "神様に「このおみくじは気に入らないので、別の引き直しのチャンスをくれ」と抗議するため",
      "結んだ数が多い人ほど、自動的に宝くじが当たるシステムだから"
    ],
    "optionsEn": [
      "To decorate the Shinto yard with white hanging papers for aesthetic photo displays",
      "To leave the bad fortune behind in the sacred grounds, asking the Shinto deities to transform the bad luck into positive fate",
      "To protest against the deities: 'I don't like this result, give me a free re-roll immediately!'",
      "Because Soya's system grants lottery wins to the player who ties the highest volume of fortune papers"
    ],
    "correctIndex": 1,
    "explanation": "「凶」を引いた場合は、境内に結ぶことで「悪運をそこに留めて吉に変えてもらう」という願いを込めます。逆に「大吉」などの良い運勢は、お守りとして持ち帰り、何度も読み返すのが最高のハックです。",
    "explanationEn": "Tying bad fortunes to shrine racks signifies leaving the negative energy behind under Shinto guardians. Conversely, you should carry positive fortunes (like Daikichi) in your wallet to maintain Soya's good luck."
  },
  "shrine-daikichi": {
    "question": "おみくじを引いた際、最も縁起が良い「大吉（Daikichi）」と、最も警戒すべき「凶（Kyo）」の運勢の正しい解釈は何でしょうか？",
    "questionEn": "What is the correct Shinto interpretation of drawing the luckiest 'Daikichi' (Great Luck) versus the least lucky 'Kyo' (Bad Luck)?",
    "options": [
      "大吉の人は1年間何をしても絶対に成功するが、凶の人は1年間外に出ると呪われる運命になる",
      "大吉は「今が運気のピークなので油断するな」という戒めであり、凶は「これ以上悪くならないので、日々の行動を正せばここから運気が急上昇する」という前向きな指針である",
      "吉凶のレベルによって、お守りを買うための料金が10倍に変わる",
      "凶を引いた場合は、その場で3回前転して神様に謝らなければならない"
    ],
    "optionsEn": [
      "Daikichi guarantees effortless absolute success in everything for 1 year, while Kyo means you are cursed if you step outside",
      "Daikichi warns 'you are at the peak, do not be careless', while Kyo represents a highly optimistic starting point: 'you cannot slide lower, positive actions will trigger a massive upward rebound'",
      "The fortune level alters the cost of purchasing amulets at Soya's counter by a factor of 10",
      "If you draw Kyo, you must perform three forward-rolls on the gravel in front of the priest to apologize"
    ],
    "correctIndex": 1,
    "explanation": "おみくじは未来を固定する予言ではなく「神様からのコーチング」です。大吉は今が頂点でここから下降する可能性を警告し、凶は底なのでこれ以上悪くなりようがなく、アドバイスに従えば好転するという哲学があります。",
    "explanationEn": "Fortunes are divine life coaching rather than fixed destiny. Daikichi warns that you are at your peak and must remain humble. Kyo represents the absolute bottom, ensuring that your luck will only improve if you heed Soya's text advice."
  },
  "shrine-torii": {
    "question": "神社の入口に立つ聖なる門「鳥居（Torii）」を通過する際、神域（神様の領域）への敬意を示す正しいエチケットは何でしょうか？",
    "questionEn": "What is the respectful Shinto entry etiquette when passing through the sacred 'Torii' gate at a shrine?",
    "options": [
      "鳥居の真ん中を大声で歌いながら堂々と直進して突き進む",
      "鳥居の手前で一度立ち止まり、軽くお辞儀（一礼）をしてから、神様の通り道である「真ん中」を避けて端を歩く",
      "鳥居をくぐる前に、両手にお塩を塗って摩擦で火を起こす",
      "鳥居の柱に飛びついて登り、一番高いところで自撮りをする"
    ],
    "optionsEn": [
      "Walk straight down the exact center of the gate while singing loudly to assert your presence",
      "Pause briefly before the gate to offer a gentle Shinto bow, then walk along the left or right edges to avoid the deity's center path ('Seichu')",
      "Rub coarse salt heavily onto your palms to spark a friction fire before crossing",
      "Leap onto the massive wooden pillars, climb to the top, and take a selfie at the peak"
    ],
    "correctIndex": 1,
    "explanation": "鳥居は神域への神聖な玄関口です。くぐる前に帽子を取り軽く一礼します。また、参道の真ん中は神様の通り道「正中（Seichū）」とされるため、必ず参道の端（左端または右端）を歩いて前進するのが美しい作法です。",
    "explanationEn": "The Torii gate separates Shinto space from our human world. Bow slightly before crossing the portal. Walk exclusively along the outer left or right margins of the stone path, keeping the center pathway ('Seichu') empty for Shinto gods."
  },
  "shrine-temizuya": {
    "question": "神社の本殿へお参りする前に、手水舎（Temizuya）で自分の身体を清める儀式の正しいルールはどれでしょうか？",
    "questionEn": "What is the correct procedure for the purifying hand-and-mouth rinse ritual performed at the stone 'Temizuya' basin?",
    "options": [
      "柄杓（ひしゃく）を口に直接つけ、勢いよく水をガブガブと飲み干して喉を潤す",
      "柄杓に汲んだ「1杯の水」を使い、右手で左手を洗い、左手で右手を洗い、左手に溜めた水で口をすすぎ、最後に柄杓を立てて柄を洗い流す",
      "手水舎の中に足を突っ込み、旅の疲れを癒す足湯として利用する",
      "水を周囲の他の観光客に力いっぱいかけ合って、お互いを清め合う"
    ],
    "optionsEn": [
      "Put the large wooden ladle directly to your lips and chug the water aggressively to satisfy your thirst",
      "Using a single scoop of water, rinse your left hand, rinse your right hand, pour water into your left palm to rinse your mouth, then tilt the ladle vertically to clean the handle",
      "Soak your dirty feet inside the stone basin to enjoy a relaxing foot-bath after long walking",
      "Splatter the basin water forcefully onto other nearby tourists to purify each other"
    ],
    "correctIndex": 1,
    "explanation": "手水舎での最重要タブーは「柄杓に直接口をつけること」と「水を何度も汲み直すこと」です。最初にとった1杯の水だけで、左手→右手→口（左手に溜めた水で）→柄杓の柄（持ち手部分）の順にスピーディーに洗い流します。",
    "explanationEn": "Never drink directly from the Shinto ladle. Scoop water once, rinse your left hand, switch and rinse your right, pour water into your left palm to rinse your mouth, and stand the ladle upright to let the remaining water wash down the handle."
  },
  "shrine-bowing": {
    "question": "神道の「神社（Shinto Shrine）」の本殿前でお祈りを捧げる際の、日本の伝統的かつ正しい作法の手順はどれでしょうか？",
    "questionEn": "What is the correct, traditional Shinto physical prayer sequence when standing at the altar box of a Shinto Shrine?",
    "options": [
      "お賽銭を投げた後、胸の前で「合掌（手を合わせたまま）」し、目を閉じて無言でお辞儀をし続ける（手は叩かない）",
      "お賽銭をそっと入れ、鈴を鳴らし、深く「2回お辞儀」をし、手をずらして「2回拍手」を鳴らし、祈りを捧げ、最後に「1回お辞儀」をする",
      "お賽銭箱の中に頭を突っ込んで、大声で神様に願い事を叫ぶ",
      "手を高速で50回叩いて、神様にアピールしてからスクワットをする"
    ],
    "optionsEn": [
      "Drop your coin, clasp your hands silently in Gassho, close your eyes, and hold a continuous bow without making any physical noise",
      "Drop your coin gently, ring the bell, bow deeply twice (2 Bows), slide your palms and clap twice (2 Claps), pray, then bow deeply once more (1 Bow)",
      "Thrust your head inside the wooden Saisen box and scream your wishes loudly directly to the gods",
      "Clap your hands at high speed 50 times to catch the deity's attention, then complete three heavy squats"
    ],
    "correctIndex": 1,
    "explanation": "神社の参拝作法は「二礼二拍手一礼（2礼2拍手1礼）」です。お賽銭を入れ、鈴を鳴らしたあと、深く2回頭を下げ、手を胸の前で合わせ（右手を少し下げる）、パンパンと2回手を叩いて祈り、最後にもう一度頭を下げます。",
    "explanationEn": "The core Shinto protocol is 'Two Bows, Two Claps, One Bow' (Nirei-Nihakushu-Ichirei). Drop your 5-yen coin, ring the brass bell, bow deeply twice, clap your palms loudly twice, hold your silent prayer, and offer one final deep bow."
  },
  "shrine-gassho": {
    "question": "仏教の「お寺（Buddhist Temple）」の本堂前でお祈りをする際、神社との最大の違いとなる正しい作法は何でしょうか？",
    "questionEn": "What is the primary difference in prayer etiquette when standing in front of a Buddhist Temple compared to a Shinto Shrine?",
    "options": [
      "お寺では手をパンパンと叩いて（拍手をして）参拝しなければ、神仏に祈りが届かない",
      "お寺では拍手（手を叩く行為）は厳格なマナー違反（タブー）であり、胸の前で静かに手を合わせる「合掌（Gassho）」でお祈りする",
      "お寺では必ず寝そべって、全身を地面に擦り付けながら移動する",
      "お寺ではお賽銭の代わりに、自分の持ち物をすべて木箱の中に投入する"
    ],
    "optionsEn": [
      "You must clap your hands aggressively twice at temples, or the Buddhist spirits will never hear your thoughts",
      "Clapping your hands at a temple is a strict etiquette taboo; instead, clasp your palms silently at chest level in 'Gassho' to pray",
      "You must lie completely flat on the stone floor and crawl backwards throughout the temple grounds",
      "Instead of offering metal coins, you are required to drop all your physical belongings into the wooden chest"
    ],
    "correctIndex": 1,
    "explanation": "お寺（仏教）の参拝作法はお賽銭を入れ、胸の前で左右の手のひらを合わせる「合掌（がっしょう）」のみです。神社のように手を叩いて（拍手して）パンパンと音を立てる行為は、お寺では重大なマナー違反（タブー）となります。",
    "explanationEn": "At Buddhist temples, clapping is banned. Clasp your palms flat and vertically together in Gassho (Gassho represents harmony and quiet introspection) and offer silent prayers without clapping."
  },
  "shrine-saisen": {
    "question": "日本のお賽銭において、神様との「ご縁（運命の繋がり）」を祈るために最も縁起が良いとされるラッキー硬貨はどれでしょうか？",
    "questionEn": "Which Japanese coin is considered the ultimate lucky coin ('Go-en') for altar offerings due to language wordplay?",
    "options": [
      "「10円玉」で、遠くの縁を引き寄せる効果があるから",
      "「5円玉」で、日本語の『五円（ごえん）』の響きが、良好な関係や運命を意味する『ご縁（ごえん）』と同じ音だから",
      "「1円玉」で、最も軽くて神様が持ち運びやすいから",
      "「1万円札」で、金額が高ければ高いほど神様がVIP待遇をしてくれるから"
    ],
    "optionsEn": [
      "The '10-yen coin' because it phonetically draws distant fate closer to your current lifestyle",
      "The '5-yen coin' ('Go-en') because its name sounds identical to the Japanese word 'Go-en', meaning divine fate, luck, or deep relationships",
      "The '1-yen coin' because it is lightweight, making it highly convenient for Shinto gods to carry back to heaven",
      "A '10,000-yen bill' because the higher the monetary value, the higher VIP status Shinto deities will grant you"
    ],
    "correctIndex": 1,
    "explanation": "日本の5円玉は「五円＝ご縁」の語呂合わせから、神仏との良好な繋がり（縁結び）を願うお賽銭に最も適した幸運の硬貨として広く愛されています。逆の理由で10円玉（遠縁＝縁が遠のく）は避ける人もいます。",
    "explanationEn": "The copper 5-yen coin is a Shinto favorite because 'Go-en' (5 yen) sounds identical to 'Go-en' (divine relationships / good fate). Avoid 10-yen coins, which sound like 'To-en' (distant fate / relationships fading away)."
  },
  "shrine-photography": {
    "question": "神社や寺院の境内で、写真や動画の撮影に関して厳格に守るべき禁止ルールはどれでしょうか？",
    "questionEn": "What strict rule must be observed regarding taking photographs or videos inside Shinto and Buddhist holy grounds?",
    "options": [
      "お守りを販売するカウンターの目の前や、本堂の内部（尊像・本尊）の撮影は、神聖な静寂を護り、文化財劣化を防ぐため原則として禁止されている",
      "プロカメラマンであれば、どのような神聖な儀式でも目の前でフラッシュをたいて撮影して良い",
      "撮影禁止と書いてある場所でも、SNSのストーリーにアップするためなら無断で撮っても許される",
      "お祈りをしている一般のお客の顔を、ズームでドアップにして撮影しネットに公開する"
    ],
    "optionsEn": [
      "Photographing inside the main wooden halls (facing altars/sacred statues) and directly over amulet sales counters is prohibited to maintain sanctity and protect historic pigments",
      "Professional photographers are free to use bright flashes directly in front of ongoing sacred rituals without asking",
      "Even in 'No Photo' zones, taking secret pictures is tolerated as long as you upload them to Instagram Stories",
      "Zoom in closely to capture the faces of local worshippers during deep prayer and publish their photos online"
    ],
    "correctIndex": 0,
    "explanation": "歴史的建造物の本堂内部やお守りの授与カウンター、お祈りの最中の場所などは原則「撮影禁止（No Photography）」です。神聖な空間の静寂を護り、重要文化財のインクや金箔をフラッシュから守るための徹底したエチケットです。",
    "explanationEn": "To prevent light damage to historic pigments and preserve a quiet space of prayer, taking photos inside wooden altar halls and over the amulet sales counters is banned. Respect Soya's 'No Photo' signs."
  },
  "shrine-clothing": {
    "question": "神聖な神域（神社・寺院の境内）へ立ち入る際、マナーとして相応しい「服装」のルールはどれでしょうか？",
    "questionEn": "What is the correct Shinto/Buddhist etiquette regarding your clothing and dress codes ('Fukusou') when visiting a sacred sanctuary?",
    "options": [
      "お祭り騒ぎなので、水着のような露出の高い格好やビーチサンダルなどの非常にラフな服装で参拝する",
      "リゾートや遊園地ではない聖域であるため、過度な露出を避け、お祈りの瞬間や鳥居をくぐる際は「帽子やサングラスを外す」のがスマートなマナーである",
      "神聖な場所なので、全身に金箔を塗ってキラキラに輝いて参拝しなければならない",
      "どのような暑い夏の時期でも、全身黒ずくめのスキーウェアとヘルメットを着用する"
    ],
    "optionsEn": [
      "Treat it like a summer music festival and visit wearing highly revealing swimwear or loud beach flip-flops",
      "Avoid extreme skin-exposure, and always remove your hat, cap, and sunglasses prior to crossing the Torii gate or standing at the Shinto altar",
      "Paint your entire skin gold to shine brightly to show Shinto deities that you are highly pristine",
      "Wear full insulated black winter ski gear and helmets regardless of how hot the summer temperature gets"
    ],
    "correctIndex": 1,
    "explanation": "神社やお寺はアミューズメント施設ではなく、伝統的な祈りの聖地です。キャミソールやミニスカートなどの過度な露出は避け、神様の前に立つ時は自発的に帽子やサングラスを外して頭を下げるのが大人のエレガントな作法です。",
    "explanationEn": "Shrines are places of solemn prayer rather than tourist resorts. Dress modestly. Proactively take off your hats, baseball caps, and sunglasses when crossing the Shinto gate or offering prayers at the altar."
  }
};

// Custom internal cross-linking loops to feed crawlers
function getRecommendationLinks(lang) {
    const items = [
        { type: 'vocab', text: lang === 'ja' ? 'N5 重要語彙練習へ' : 'N5 Vocabulary Practice', slug: `vocab/n5/word-1` },
        { type: 'kanji', text: lang === 'ja' ? 'N5 漢字トレーニングへ' : 'N5 Kanji Stroke Practice', slug: `kanji/n5/kanji-1` },
        { type: 'grammar', text: lang === 'ja' ? 'N5 文法解説カードへ' : 'N5 Grammar Explanation', slug: `grammar/n5/grammar-1` }
    ];
    
    return items.map(item => {
        const path = `/guide/${item.slug}${lang === 'en' ? '-en' : ''}`;
        return `
            <a href="${path}" class="cross-link-card">
                <span class="card-badge badge-box badge-${item.type}">${item.type.toUpperCase()}</span>
                <span class="card-title">${item.text}</span>
                <span class="card-arrow">→</span>
            </a>
        `;
    }).join('\n');
}

async function generateAll() {
    console.log('🦅 Starting Shrines & Temples Manners SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_goshuin.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Goshuin data file at src/data/seo_vocab_goshuin.js');
        return;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_GOSHUIN;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word; // JP word/title
        const nameRaw = item.name; // details name
        const color = item.color || '#a855f7'; // Royal Purple

        const quiz = SHRINE_QUIZZES[slug] || {
            question: "日本の正しい神社・お寺作法は？",
            questionEn: "What is correct worship etiquette in Japan?",
            options: ["マナーを守る", "大声を出す", "ルールを無視する", "気にしない"],
            optionsEn: ["Respect the manners", "Shout loudly", "Ignore the rules", "Do not care"],
            correctIndex: 0,
            explanation: "相手を思いやり、静かにマナーを守るのが美しい伝統作法です。",
            explanationEn: "Being considerate and observing the rules gracefully is the golden rule."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `日本の神社仏閣完全攻略「${wordRaw}」の参拝作法・おみくじ・御朱印集めマナー | ${nameRaw} | Eagle Online`,
                description: `初心者・観光客必見！神社やお寺での正しい作法「${wordRaw}」の御朱印のもらい方、おみくじを結ぶ意味、吉凶の正しい順番、手水舎の作法、二礼二拍手一礼、避けるべきタブー、日常英訳対話例文を完備！`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japan Shrine & Temple Guide: How to Request "${wordRaw}" Correctly, Omikuji & Goshuin Etiquette | ${nameRaw} | Eagle Online`,
                description: `A comprehensive guide to Japanese Shinto Shrines and Buddhist Temples: "${wordRaw}". Master correct Goshuin stamp books, Shinto altar bowing (Nirei-Nihakushu-Ichirei), hand washing, strict taboos, and useful daily bilingual dialogue cards.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/shrine/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the significance of "${wordRaw}" in Japanese shrines and temples?` : `日本の神社仏閣における「${wordRaw}」の意味と仕組みは何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `What are the critical taboos or manners for "${wordRaw}"?` : `「${wordRaw}」で絶対にやってはいけないタブーや正しい参拝方法は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.howToUseEn : item.howToUse
                        }
                    }
                ]
            };

            const learningSchema = {
                "@context": "https://schema.org",
                "@type": "LearningResource",
                "name": `Japanese Shrine & Temple Etiquette: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Intermediate / Advanced Conversational & Cultural Study",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Shinto Etiquette, Shinto-Buddhist Heritage & Respectful Social Manners" : "日本の伝統文化・神社仏閣・参拝マナー・会話例文",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/shrine/${slug}`
            };

            // Compile options list for quiz
            const quizOptions = isEn ? quiz.optionsEn : quiz.options;
            const optionsHtml = quizOptions.map((opt, idx) => {
                return `<button class="quiz-option-btn" onclick="checkAnswer(${idx})">
                    <span class="option-bullet" style="font-weight: 800; opacity: 0.6;">${String.fromCharCode(65 + idx)}</span>
                    <span class="option-text">${opt}</span>
                </button>`;
            }).join('\n');

            const html = `<!doctype html>
<html lang="${lang.code}">
<head>
    <meta charset="utf-8"/>
    <title>${lang.title}</title>
    <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/>
    <meta name="description" content="${lang.description}"/>
    <link rel="canonical" href="https://soya-eagle-online.com/guide/shrine/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/shrine/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/shrine/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/shrine/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #170f1e 0%, #050209 100%);
            color: #f6f5f4;
            font-family: 'Outfit', 'Noto Sans JP', sans-serif;
            margin: 0;
            padding: 0;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            padding: 40px 20px;
            width: 100%;
            box-sizing: border-box;
            flex: 1;
        }
        .badge {
            display: inline-block;
            padding: 6px 14px;
            border-radius: 20px;
            font-size: 0.82rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 1px;
            background: rgba(255,255,255,0.03);
            border: 1px solid ${color};
            color: ${color};
            margin-bottom: 20px;
            box-shadow: 0 0 10px rgba(168,85,247,0.1);
        }
        .hero-panel {
            background: rgba(255, 255, 255, 0.02);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 28px;
            padding: 40px;
            text-align: center;
            box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
            margin-bottom: 30px;
            backdrop-filter: blur(12px);
            position: relative;
            overflow: hidden;
        }
        .hero-panel::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0; height: 4px;
            background: linear-gradient(90deg, ${color}, #ffd32a);
        }
        .kaomoji-display {
            font-size: 3.2rem;
            font-weight: 950;
            margin: 24px 0;
            color: #fff;
            text-shadow: 0 0 25px rgba(168, 85, 247, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #20053a 100%);
            border: 1px solid rgba(255,255,255,0.15);
            color: #fff;
            font-weight: 800;
            font-size: 1rem;
            padding: 14px 35px;
            border-radius: 16px;
            cursor: pointer;
            transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
            display: inline-flex;
            align-items: center;
            gap: 10px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
            margin-top: 10px;
        }
        .copy-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(255, 211, 42, 0.25);
            filter: brightness(1.15);
        }
        .copy-button:active {
            transform: translateY(0) scale(0.98);
        }
        .content-card {
            background: rgba(255, 255, 255, 0.01);
            border: 1px solid rgba(255, 255, 255, 0.05);
            border-radius: 24px;
            padding: 32px;
            margin-bottom: 24px;
            box-shadow: 0 8px 30px rgba(0,0,0,0.2);
        }
        .card-h2 {
            font-size: 1.35rem;
            font-weight: 800;
            color: #ffd32a;
            margin-top: 0;
            margin-bottom: 16px;
            display: flex;
            align-items: center;
            gap: 8px;
            letter-spacing: -0.3px;
        }
        .card-text {
            font-size: 1.05rem;
            line-height: 1.7;
            color: #e2e1e0;
            margin: 0 0 16px 0;
        }
        .sub-text {
            font-size: 0.88rem;
            color: rgba(255,255,255,0.4);
            font-style: italic;
            margin-top: 4px;
        }
        .example-box {
            background: rgba(0, 0, 0, 0.3);
            border-left: 4px solid ${color};
            padding: 16px 20px;
            border-radius: 4px 16px 16px 4px;
            margin-top: 12px;
        }
        .cross-links-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 16px;
            margin-top: 24px;
        }
        @media (min-width: 640px) {
            .cross-links-grid {
                grid-template-columns: repeat(3, 1fr);
            }
        }
        .cross-link-card {
            background: rgba(255, 255, 255, 0.01);
            border: 1px solid rgba(255, 255, 255, 0.05);
            border-radius: 16px;
            padding: 16px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            text-decoration: none;
            transition: all 0.2s ease;
            min-height: 110px;
        }
        .cross-link-card:hover {
            background: rgba(255, 255, 255, 0.04);
            transform: translateY(-2px);
            border-color: #ffd32a;
        }
        .card-badge {
            font-size: 9px;
            font-weight: 900;
            padding: 2px 8px;
            border-radius: 4px;
            width: fit-content;
            margin-bottom: 12px;
            text-transform: uppercase;
        }
        .badge-vocab { background: rgba(0, 229, 255, 0.1); color: #00e5ff; }
        .badge-kanji { background: rgba(255, 118, 117, 0.1); color: #ff7675; }
        .badge-grammar { background: rgba(46, 204, 113, 0.1); color: #2ecc71; }
        .card-title {
            font-size: 0.9rem;
            font-weight: 800;
            color: #fff;
            line-height: 1.4;
        }
        .card-arrow {
            font-size: 1.1rem;
            color: ${color};
            text-align: right;
            margin-top: 8px;
        }
        .toast-notification {
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%) translateY(100px);
            background: linear-gradient(135deg, #10051a 0%, #06020c 100%);
            border: 1px solid #ffd32a;
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
            padding: 14px 28px;
            border-radius: 50px;
            color: #fff;
            font-weight: 800;
            font-size: 0.95rem;
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 10000;
            transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            pointer-events: none;
        }
        .toast-notification.show {
            transform: translateX(-50%) translateY(0);
        }
        .footer {
            text-align: center;
            padding: 40px 20px;
            font-size: 0.8rem;
            color: rgba(255,255,255,0.2);
            border-top: 1px solid rgba(255,255,255,0.03);
            margin-top: 40px;
            letter-spacing: 0.5px;
        }
        
        .cvr-floating-banner {
            position: fixed;
            bottom: 24px;
            left: 24px;
            right: 24px;
            background: rgba(10, 8, 15, 0.45);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 20px;
            padding: 16px 20px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255,255,255,0.05);
            z-index: 9999;
            transform: translateY(150px);
            opacity: 0;
            transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.6s ease;
            max-width: 760px;
            margin: 0 auto;
        }
        .cvr-floating-banner.show {
            transform: translateY(0);
            opacity: 1;
        }
        .cvr-floating-banner::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0; height: 3px;
            background: linear-gradient(90deg, ${color}, #ffd32a);
            border-radius: 20px 20px 0 0;
        }
        .banner-avatar {
            font-size: 2rem;
            animation: wave 2.5s infinite;
        }
        .banner-body {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 4px;
            text-align: left;
        }
        .banner-title {
            font-size: 0.95rem;
            font-weight: 900;
            color: #fff;
            letter-spacing: -0.2px;
        }
        .banner-text {
            font-size: 0.82rem;
            color: rgba(255, 255, 255, 0.7);
            line-height: 1.3;
        }
        .banner-cta-btn {
            background: linear-gradient(135deg, ${color} 0%, #20053a 100%);
            border: 1px solid rgba(255,255,255,0.15);
            color: #fff;
            font-weight: 800;
            font-size: 0.85rem;
            padding: 10px 20px;
            border-radius: 12px;
            text-decoration: none;
            transition: all 0.2s ease;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            white-space: nowrap;
        }
        .banner-cta-btn:hover {
            transform: translateY(-1.5px);
            box-shadow: 0 6px 20px rgba(255, 211, 42, 0.3);
            filter: brightness(1.15);
        }
        @keyframes wave {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(15deg); }
        }
        @media (max-width: 640px) {
            .cvr-floating-banner {
                flex-direction: column;
                text-align: center;
                padding: 20px;
                bottom: 16px; left: 16px; right: 16px;
            }
            .banner-body { text-align: center; }
            .banner-cta-btn { width: 100%; text-align: center; box-sizing: border-box; }
        }
        
        /* Interactive Quiz CSS */
        .quiz-option-btn {
            background: rgba(255, 255, 255, 0.02);
            border: 1px solid rgba(255, 255, 255, 0.06);
            color: #e2e1e0;
            padding: 16px 20px;
            border-radius: 14px;
            text-align: left;
            font-size: 0.98rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
            display: flex;
            align-items: center;
            gap: 12px;
            width: 100%;
        }
        .quiz-option-btn:hover {
            background: rgba(255, 255, 255, 0.06);
            border-color: #ffd32a;
            transform: translateX(4px);
            color: #fff;
        }
        .quiz-option-btn.correct {
            background: rgba(46, 204, 113, 0.15) !important;
            border-color: #2ecc71 !important;
            color: #2ecc71 !important;
        }
        .quiz-option-btn.incorrect {
            background: rgba(231, 76, 60, 0.15) !important;
            border-color: #e74c3c !important;
            color: #e74c3c !important;
        }
        .quiz-option-btn:disabled {
            pointer-events: none;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
    </style>

    <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>
    <script type="application/ld+json">${JSON.stringify(learningSchema)}</script>
</head>
<body>

    <div class="container">
        <!-- Breadcrumb Badge -->
        <span class="badge">
            ⛩️ ${isEn ? `Sanctuary Japan / ${item.category}` : `神社仏閣マナー / ${item.category}`}
        </span>

        <!-- Hero copy-paste panel -->
        <div class="hero-panel">
            <h1 style="font-size: 1.8rem; font-weight: 950; margin: 0 0 8px 0; letter-spacing: -0.3px; color: #fff;">
                ${wordRaw}
            </h1>
            <p style="font-size: 1.15rem; font-weight: 800; color: #ffd32a; margin-top: 4px; margin-bottom: 24px;">
                ${nameRaw}
            </p>

            <div class="kaomoji-display" id="copy-target">${wordRaw}</div>

            <button class="copy-button" onclick="copySlang()">
                📋 <span>${isEn ? 'Copy Shrine Word' : '和単語をコピペ用にコピー'}</span>
            </button>
        </div>

        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">⛩️ ${isEn ? 'Spiritual Meaning & Protocol' : '意味と参拝の作法'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>

        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">📜 ${isEn ? 'Sacred Origins' : '歴史的ルーツ・起源'}</h2>
            <p class="card-text">
                ${isEn ? item.originEn : item.origin}
            </p>
        </div>

        <!-- How to Use Card (Etiquette & Taboos) -->
        <div class="content-card">
            <h2 class="card-h2">🚨 ${isEn ? 'Holy Taboos & Correct Manners' : '避けるべきタブーと正しい礼拝作法'}</h2>
            <p class="card-text">
                ${isEn ? item.howToUseEn : item.howToUse}
            </p>
            <div class="example-box">
                <div style="font-size: 1.25rem; font-weight: bold; color: #fff; line-height: 1.5;">${item.exampleText}</div>
                <div class="sub-text">🔊 ${item.exampleTranslation}</div>
            </div>
        </div>

        <!-- Interactive CVR Quiz Card -->
        <div class="content-card quiz-card" id="quiz-container">
            <h2 class="card-h2" style="color: #ffd32a;">❓ ${isEn ? 'Bilingual Sanctuary Quiz' : '1問限定！神社仏閣クイズ'}</h2>
            <p class="quiz-question" style="font-size: 1.15rem; font-weight: 800; margin-bottom: 20px; color: #fff; line-height: 1.5;">
                ${isEn ? quiz.questionEn : quiz.question}
            </p>
            <div class="quiz-options-list" style="display: flex; flex-direction: column; gap: 12px;">
                ${optionsHtml}
            </div>
            
            <!-- Correct/Incorrect Feedback Panel -->
            <div class="quiz-feedback-panel" id="quiz-feedback" style="display: none; margin-top: 24px; padding-top: 24px; border-top: 1px solid rgba(255,255,255,0.08); animation: fadeIn 0.4s ease;">
                <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
                    <span class="feedback-icon" id="feedback-icon" style="font-size: 2.2rem;"></span>
                    <span class="feedback-title" id="feedback-title" style="font-size: 1.3rem; font-weight: 900;"></span>
                </div>
                <p class="feedback-explanation" id="feedback-explanation" style="font-size: 0.95rem; line-height: 1.6; color: #e2e1e0; margin-bottom: 20px;"></p>
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, ${color} 0%, #20053a 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
                    🚀 ${isEn ? 'Join App for Free & Solve More' : 'アプリを無料で始めて続きを解く 🚀'}
                </a>
            </div>
        </div>

        <!-- Internal loops linking -->
        <div style="margin-top: 40px;">
            <h3 style="font-size: 1.1rem; font-weight: 900; color: #fff; margin: 0 0 16px 0; letter-spacing: -0.2px;">
                🔗 ${isEn ? 'Master More Japanese Essentials' : '日本語の基礎トレーニングを学ぶ'}
            </h3>
            <div class="cross-links-grid">
                ${crossLinksHtml}
            </div>
        </div>
    </div>

    <!-- CVR Floating Banner -->
    <div class="cvr-floating-banner" id="floating-banner">
        <div class="banner-avatar">⛩️</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Explore Sacred Japan! 🏮' : 'ハルカ部長と神社仏閣の参拝マナー特訓！ 🏮'}</div>
            <div class="banner-text">${isEn ? 'Learn natural shrine vocabulary and real-world taboos with Haruka in Story Mode!' : 'ストーリーモードで神社参拝や御朱印、お寺でのリアルなマナーを楽しく学習しよう！'}</div>
        </div>
        <a href="${OFFICIAL_DOMAIN}/" class="banner-cta-btn">
            ${isEn ? 'Start Story' : 'ストーリーを体験する'}
        </a>
    </div>

    <!-- Copy Toast notification -->
    <div class="toast-notification" id="toast-notify">
        <span>✨</span> <span>${isEn ? 'Word copied!' : '単語をコピーしました！'}</span>
    </div>

    <!-- Interactive JS for Copy & Quiz -->
    <script>
        function copySlang() {
            const text = document.getElementById('copy-target').innerText;
            navigator.clipboard.writeText(text).then(() => {
                const toast = document.getElementById('toast-notify');
                toast.classList.add('show');
                
                if ('vibrate' in navigator) {
                    navigator.vibrate(20);
                }

                setTimeout(() => {
                    toast.classList.remove('show');
                }, 2000);
            }).catch(err => {
                console.error('Could not copy text: ', err);
            });
        }

        // Quiz State Logic
        const quizCorrectIndex = ${quiz.correctIndex};
        const explanationJa = "${quiz.explanation.replace(/"/g, '\\"')}";
        const explanationEn = "${quiz.explanationEn.replace(/"/g, '\\"')}";

        function checkAnswer(selectedIndex) {
            const btns = document.querySelectorAll('.quiz-option-btn');
            const feedback = document.getElementById('quiz-feedback');
            const icon = document.getElementById('feedback-icon');
            const title = document.getElementById('feedback-title');
            const explanation = document.getElementById('feedback-explanation');
            
            // Disable all options and highlight
            btns.forEach((btn, idx) => {
                btn.disabled = true;
                if (idx === quizCorrectIndex) {
                    btn.classList.add('correct');
                }
                if (idx === selectedIndex && selectedIndex !== quizCorrectIndex) {
                    btn.classList.add('incorrect');
                }
            });
            
            // Populate feedback panel
            const isCorrect = (selectedIndex === quizCorrectIndex);
            if (isCorrect) {
                icon.innerText = '⭕';
                title.innerText = "${isEn ? 'Excellent!' : '正解です！大成功！'}";
                title.style.color = '#2ecc71';
            } else {
                icon.innerText = '❌';
                title.innerText = "${isEn ? 'Incorrect' : '不正解です！'}";
                title.style.color = '#e74c3c';
            }
            
            explanation.innerText = ${isEn} ? explanationEn : explanationJa;
            feedback.style.display = 'block';
            
            if ('vibrate' in navigator) {
                navigator.vibrate(isCorrect ? [40, 40, 40] : 100);
            }
        }

        // Floating Banner Scroll Trigger
        window.addEventListener('scroll', () => {
            const banner = document.getElementById('floating-banner');
            const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
            if (scrollPercent > 45) {
                banner.classList.add('show');
            } else {
                banner.classList.remove('show');
            }
        });
    </script>

    <!-- Footer copyright -->
    <div class="footer">
        © 2026 Project Eagle. Empowering Japanese Learners Worldwide. All rights reserved.
    </div>

</body>
</html>`;

            ensureDirectoryExistence(fullOutputPath);
            fs.writeFileSync(fullOutputPath, html, 'utf-8');
            totalGenerated++;
        }
    }

    console.log(`🎉 Generated ${totalGenerated} static goshuin dictionary HTML files!`);
}

generateAll().catch(err => {
    console.error('❌ Error during goshuin pages generation:', err);
});
