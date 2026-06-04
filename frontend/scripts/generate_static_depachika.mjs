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

const DEPACHIKA_QUIZZES = {
  "depachika-intro": {
    "question": "日本のデパートの地下に広がる、惣菜やスイーツ、お弁当などが集まる巨大なフードホールの通称は何ですか？",
    "questionEn": "What is the common nickname of the sprawling, high-end food halls located in the basement levels of Japanese department stores?",
    "options": [
      "デパ地下（でぱちか - Depachika）",
      "デパ上（でぱうえ - Depaue）",
      "地下牢（ちかろう - Chikarou）",
      "コンビニ（Konbini）"
    ],
    "optionsEn": [
      "Depachika (Department Store Basement Food Hall).",
      "Depaue (Department Store Top Floor).",
      "Chikarou (Subterranean Dungeon).",
      "Konbini (Convenience Store)."
    ],
    "correctIndex": 0,
    "explanation": "「デパ地下（Depachika）」は「デパートの地下」の略です。駅と直結していてアクセスが良く、世界中の絶品グルメやお土産が一堂に会する一大ブランドエリアです。",
    "explanationEn": "Depachika blends 'Depāto' (department store) and 'Chika' (basement). It is a food-lovers' sanctuary featuring Michelin-level bento, historic sweets, and fresh delicacies."
  },
  "free-tasting": {
    "question": "デパ地下などで、食べ物の無料試食（サンプル）をいただく際の最も上品でスマートなマナーはどれですか？",
    "questionEn": "What is the most polite and mature etiquette when enjoying free food samples ('Shishoku')?",
    "options": [
      "笑顔で受け取って味わい、買うかどうかにかかわらず最後に『ごちそうさまでした』と伝える",
      "無言で試食皿をすべて奪い取り、一瞬で全部完食してそのまま走って逃げる",
      "試食した食べ物をその場で吐き捨てて、料金の返金を要求する",
      "試食を渡してくれた店員の手を掴んで、そのまま自分のカバンに仕舞い込もうとする"
    ],
    "optionsEn": [
      "Accept it with a smile, taste it, and say 'Gochisousama-deshita' (Thank you for the food) whether you buy it or not.",
      "Swipe the entire sample tray silently, gorge the food in one second, and sprint out immediately.",
      "Spit the sample directly onto the floor and demand a cash refund for your efforts.",
      "Grab the hand of the staff member who served you and try to stuff them into your shopping bag."
    ],
    "correctIndex": 0,
    "explanation": "無料試食（ししょく）は、商品の味を納得して買ってもらうための店舗の厚意です。無料だからと傲慢にならず、最後に「ごちそうさまでした」や「ありがとうございます」と感謝を伝えるのが上品なマナーです。",
    "explanationEn": "Free samples are a gesture of trust. Taste it thoughtfully, and always show appreciation by saying 'Gochisousama-deshita' (Thank you for the feast) even if you decide not to buy."
  },
  "hangaku-sticker": {
    "question": "夕方以降のスーパーで、お惣菜やお弁当に『半額（50% OFF）』などの黄色いシールが貼られるハックを狙う際、最も正しい行動はどれですか？",
    "questionEn": "What is the correct and polite behavior when hunting for evening 'Hangaku' (50% Off) discount stickers?",
    "options": [
      "店員がシールを貼る作業を邪魔しないように少し離れて静かに待ち、貼られた後にカゴに入れる",
      "シールを貼っている最中の店員を力ずくで押し退けて、シールのロール機を奪い取る",
      "シールを自分で偽造して、昼間のうちにお弁当に勝手に貼り付ける",
      "割引シールが貼られた瞬間のお弁当を他の客から力ずくで奪い取る"
    ],
    "optionsEn": [
      "Wait at a respectful distance so you do not block the clerk's work, and calmly select bento after they apply stickers.",
      "Wrestle the clerk physically, snatch their label dispenser machine, and apply discounts to your heart's content.",
      "Counterfeit the yellow stickers yourself and secretly apply them to raw meat in the afternoon.",
      "Violently grab the discounted bento box directly out of another elderly customer's shopping basket."
    ],
    "correctIndex": 0,
    "explanation": "割引シール貼りは店員にとって非常に神経を使う作業であり、周りに他のお客さんもいます。割り込みや威圧的な行動をせず、「お互い様」の精神で一歩引いてスマートに選ぶのが紳士・淑女のマナーです。",
    "explanationEn": "Keep a polite distance. Do not crowd or rush the discount clerk. Wait until they finish their row and step back, picking up your bento with calm and consideration."
  },
  "shopping-basket": {
    "question": "日本のスーパーの狭い通路で、買い物カートやバスケットを取り扱う際の正しいマナーはどれですか？",
    "questionEn": "What is the correct etiquette when handling shopping carts and baskets in thin Japanese supermarket aisles?",
    "options": [
      "カートは常に自分のそばに寄せておき、通路の真ん中に放置して人の通行を妨げないようにする",
      "カートを通路の真ん中に斜めに放置して、完全なバリケードを作って他の客を通れなくする",
      "カートを台車にして、立ち乗りした状態で大声を上げながら猛スピードで疾走する",
      "他の客のカートを後ろから全力で押し続けて、ぶつけて遊ぶ"
    ],
    "optionsEn": [
      "Always keep your cart close to your side, never leaving it parked in the middle of aisles to block others.",
      "Leave your cart parked diagonally in the center of the aisle to create a solid barricade blocking everyone.",
      "Mount the bottom rack of the cart, scream loudly, and coast down the aisles at terrifying highway speeds.",
      "Ram your cart into the heels of other shoppers in front of you continuously to enjoy your shopping trip."
    ],
    "correctIndex": 0,
    "explanation": "日本のスーパーは限られた通路幅であることが多く、カートを放置すると大混雑や衝突の原因になります。自分が商品を見る間も、カートは端に寄せて手元にキープしておくのが気配りです。",
    "explanationEn": "Japanese supermarket lanes are narrow. Keep your rolling frame parked close to the shelves, leaving ample space for other shoppers' carts to pass smoothly."
  },
  "bring-bag": {
    "question": "日本のレジ袋有料化に伴い、レジでのスマートな英会話・日本語対応として正しいものはどれですか？",
    "questionEn": "What is the correct transaction response regarding plastic shopping bag charges at a Japanese checkout?",
    "options": [
      "袋を持っている場合は『袋はいりません』と言い、必要な場合は『レジ袋を一枚ください』と伝えて支払う",
      "袋を有料化されたことに対して怒り狂い、レジのポテトチップスを全部破裂させる",
      "袋がいらないのに『袋を一億枚ください』と要求して、レジをフリーズさせる",
      "レジ袋の代わりに、店員の制服を脱がせて荷物を包んで持ち帰る"
    ],
    "optionsEn": [
      "Say 'Fukuro wa irimasen' if you have your own bag, or say 'Fukuro o ichimai kudasai' to buy one.",
      "Fly into an uncontrollable rage about the 3-yen charge and smash all the potato chip bags on the counter.",
      "Demand '100 million plastic bags, please!' even though you don't need any, freezing the store's computer systems.",
      "Instead of buying a bag, strip the cashier's uniform off and use it as a makeshift wrapping cloth for your groceries."
    ],
    "correctIndex": 0,
    "explanation": "2020年からレジ袋は全国で有料化されました。マイエコバッグを持参している場合は「袋はいりません（Fukuro wa irimasen）」、必要な場合は「レジ袋を1枚ください（Fukuro o ichimai kudasai：約3〜5円）」と伝えるのが基本ルールです。",
    "explanationEn": "Since July 2020, plastic bags are paid items. Tell the cashier 'Fukuro wa irimasen' (I don't need a bag) if carrying a reusable eco-bag, or pay a few yen to get one."
  },
  "delica-scale": {
    "question": "デパ地下のデリ惣菜店で、サラダなどを自分の欲しい量だけスマートに注文する指定方法は何ですか？",
    "questionEn": "How do you purchase custom portions of salads or side dishes at high-end Depachika deli counters?",
    "options": [
      "『100グラム（100g）単位』などの重さを指定して注文する（量り売り方式）",
      "『スプーンで5口分だけください』と抽象的に注文する",
      "『お腹いっぱいになるまで盛ってください』と店員の主観に全て委ねる",
      "注文せず、ショーケースのガラスを拳で殴り割ってお惣菜を素手で掴む"
    ],
    "optionsEn": [
      "Specify your desired weight in grams, usually ordering per '100 grams' (**【量り売り】**).",
      "Order abstractly by saying: 'Please scoop exactly 5 bites worth of salad into this paper box.'",
      "Declare: 'Keep piling salad inside until I feel spiritually full!' leaving it entirely to the clerk's judgment.",
      "Avoid talking, punch through the thick glass of the display case, and grab the shrimp salad with bare hands."
    ],
    "correctIndex": 0,
    "explanation": "デパ地下の高級惣菜（RF1など）は「量り売り（はかりうり）」が基本です。「100g（ひゃくぐらむ）」「200g（にひゃくぐらむ）」などのグラム単位、または「1個」「2個」などの個数指定でスマートにオーダーします。",
    "explanationEn": "Depachika delicacies are priced by weight (e.g., per 100g). Say: 'Kore o hyaku-guramu onegashimasu' (100g of this, please) to get the perfect portion."
  },
  "luxury-fruit": {
    "question": "デパ地下の高級果物コーナーに並ぶ、1玉数万円の桐箱入りメロンなどの絶対的な取り扱いマナーはどれですか？",
    "questionEn": "What is the absolute golden rule when browsing Japan's high-end luxury fruits in Depachika stores?",
    "options": [
      "絶対に自分の手で勝手に触ったり押したり（熟度を確認する行為）してはいけない",
      "メロンを太鼓のように叩いて、よく響くか音をチェックしなければならない",
      "店頭でメロンにかぶりつき、美味しかったらお金を払うのが正しい",
      "果物に向かって、全力で除菌スプレーを吹きかける"
    ],
    "optionsEn": [
      "You must absolutely never touch, tap, or squeeze the fruits with your hands.",
      "You must beat the expensive melon like a traditional Japanese drum to evaluate its echo quality.",
      "Take a massive bite out of the melon, and offer to pay only if you find it juicy enough.",
      "Spray the entire raw fruit display with heavy industrial disinfectant spray to clean it."
    ],
    "correctIndex": 0,
    "explanation": "高級果物はフォーマルな贈答品（お土産）であり、指で押して少しでも傷や凹みがつくと商品価値が完全に失われます。決して勝手には触らず、目で見て鑑賞するのが絶対の厳格マナーです。気になる点は店員に相談しましょう。",
    "explanationEn": "Luxury fruits are flawless gift items. Squeezing a melon bruises it and immediately ruins its massive retail value. Appreciate their absolute symmetry purely with your eyes."
  },
  "supermarket-cashier": {
    "question": "商品のバーコード読み取りは店員が行い、支払いは目の前の自動精算機で行うレジのシステムを何と呼びますか？",
    "questionEn": "What is the hybrid check-out system where the cashier scans items and you pay at an automated kiosk called?",
    "options": [
      "セミセルフレジ（Semi-Automatic Register）",
      "無賃乗車（Mutchin Jōsha）",
      "ロボット決済（Robot Kessai）",
      "自動販売機（Jidōhanbaiki）"
    ],
    "optionsEn": [
      "Semi-Selft-Register (Semi-Automatic checkout).",
      "Mutchin Jōsha (Fare evasion/Free ride).",
      "Robot Kessai (Robotic payment system).",
      "Jidōhanbaiki (Standard vending machine)."
    ],
    "correctIndex": 0,
    "explanation": "「セミセルフレジ」は日本のスーパーの主流です。お金の計算が自動化されているため、ミスが少なくスピーディーに会計が完了します。精算機のタッチ画面は英語などの多言語表示にも切り替えられます。",
    "explanationEn": "The Semi-Self-Register splits scanning and payments. Once items are scanned, tap your card or insert cash at the glowing automated terminal right in front of you."
  },
  "bento-eat": {
    "question": "デパ地下で購入したお惣菜やお弁当を食べる際、日本で最も推奨されるスマートな食事場所はどこですか？",
    "questionEn": "Where is the most highly recommended and polite place to eat your freshly bought Depachika bento?",
    "options": [
      "デパートのベンチがある『屋上庭園（屋上）』や、近くの公園のベンチ",
      "混雑する道路のど真ん中を、歩きながら立ち食いして進む",
      "デパートの高級エレベーターの中で、座り込んで食べる",
      "デパートの服売り場の試着室に隠れて食べる"
    ],
    "optionsEn": [
      "The department store's scenic 'Rooftop Garden' (Okujou) with free benches, or a nearby park bench.",
      "In the absolute middle of a busy public pedestrian crossing while walking and eating simultaneously.",
      "Inside the luxury elevators, sitting cross-legged on the floor and blocking the doors.",
      "Hiding inside the fitting rooms of the high-end apparel floors and eating in secret."
    ],
    "correctIndex": 0,
    "explanation": "日本の路上を歩きながら食べる行為（歩き食べ）は、ゴミや汚れの原因となり嫌がられます。デパートの最上階の上にある「屋上庭園（Rooftop Garden）」には無料のテーブルやゴミ箱があり、快適かつ優雅に食事できる最高のオアシスです。",
    "explanationEn": "Eating while walking ('Aruki-gui') is discouraged. Take the elevator to the 'Rooftop Garden' (Okujou-teien) to enjoy open-air tables, green trees, and proper trash bins."
  },
  "dry-ice": {
    "question": "スーパーで冷たいアイスや新鮮な刺身を買った際、溶けたり傷んだりするのを防ぐために提供される無料のアイテムは何ですか？",
    "questionEn": "What free chilling items are provided behind supermarket registers to keep fresh food cold?",
    "options": [
      "保冷剤（アイスパック） または 自動マシーンでもらうドライアイスの粉",
      "ホットパック（使い捨てカイロ）",
      "冷たい炭酸のコカ・コーラ",
      "冷房の風が吹き出す特大の扇風機"
    ],
    "optionsEn": [
      "Gel ice packs ('Horeizai') or cold dry-ice powder dispensed from automated machines.",
      "Hot packs (disposable hand warmers).",
      "Free ice-cold cans of Coca-Cola.",
      "Gigantic electric fans blowing cold room-temperature air."
    ],
    "correctIndex": 0,
    "explanation": "日本では食品の鮮度保持が徹底されています。レジのすぐ外に「保冷用サービスコーナー」があり、無料の保冷剤をもらうか、レジでコインをもらってドライアイスの粉末を袋に充填して安全に持ち帰ることができます。",
    "explanationEn": "To maintain strict food safety, shops offer free gel ice packs ('Horeizai') or have dry-ice powder machines behind cash registers, keeping your sashimi sushi-grade during hot days."
  },
  "sashimi-sauce": {
    "word": "Soy Sauce & Wasabi",
    "question": "スーパーのお刺身コーナー横に置かれている、無料の小袋の醤油やわさびの正しい取り扱いはどれですか？",
    "questionEn": "What is the correct etiquette regarding the free mini soy sauce and wasabi packets at supermarkets?",
    "options": [
      "無料だからといって大量に持ち去らず、自分が購入したお刺身の分だけ（1〜2個程度）持ち帰る",
      "無料なので、カゴいっぱいに入れて毎日自宅でお風呂の入浴剤にする",
      "醤油の袋をすべてその場で破り、お刺身コーナーの陳列棚に全部ぶちまける",
      "有料なので、レジで1袋1万円支払って購入する"
    ],
    "optionsEn": [
      "Do not hoard them; show restraint and take only what you immediately need for your purchased sushi (usually 1-2 packets).",
      "Since they are free, scoop a massive basketful home to use daily as herbal bath salts in your bathtub.",
      "Rip all the packets open instantly at the display shelf and coat the raw fish display in soy sauce.",
      "They are highly expensive premium items, and you must pay 10,000 yen per packet at checkout."
    ],
    "correctIndex": 0,
    "explanation": "お寿司のお持ち帰り用の醤油やわさび、ガリは無料提供されていますが、節度を守るのが社会マナーです。「自分が買ったお刺身の数」に合わせて、必要な分（1パックにつき1〜2個）だけを取るのが正しい日本流です。",
    "explanationEn": "Free mini condiment packets are a courtesy for immediate dining. Hoarding a massive handful violates 'Omotenashi' principles; take only 1-2 packets per box."
  },
  "depachika-sweets": {
    "question": "デパ地下のスイーツコーナーで、同僚や友人へのお土産（おみやげ）を購入する最大のメリットは何ですか？",
    "questionEn": "What is the biggest advantage of purchasing sweet souvenirs ('Omiyage') at a Depachika?",
    "options": [
      "日本の一流ブランドの極上スイーツが、非常に美しい高級感のある箱や紙袋で個包装されているため",
      "お土産を買うと、おまけとしてデパートの地下丸ごとプレゼントされるため",
      "お菓子の中に、本物の金塊や宝くじが必ず1枚入っているため",
      "お菓子がすべて自動でしゃべる機能がついているため"
    ],
    "optionsEn": [
      "Top-tier brand sweets are packed in immaculately beautiful gift boxes, with individual wraps and free elegant bags.",
      "Buying sweets gives you a free promotion where you are gifted ownership of the entire department store building.",
      "Every single sweet box contains a real heavy gold bar or a winning lottery ticket guaranteed.",
      "The pastries are equipped with microchips that allow them to speak to you automatically."
    ],
    "correctIndex": 0,
    "explanation": "日本のデパ地下のスイーツ（和菓子・洋菓子）は、お土産（おみやげ）として配ることを前提にしているため、圧倒的にパッケージが美しく、配りやすい「個包装（こほうそう）」仕様になっており、紙袋も非常にスタイリッシュです。",
    "explanationEn": "Omiyage culture values presentation and sharing. Depachika sweets feature gorgeous design wraps, are individually packaged for easy office distribution, and come with branded gift bags."
  }
};

const RECOMMENDATION_ITEMS = {
    ja: [
        { type: 'vocab', text: 'N5 重要語彙練習へ', slug: 'vocab/n5/word-1' },
        { type: 'kanji', text: 'N5 漢字トレーニングへ', slug: 'kanji/n5/kanji-1' },
        { type: 'grammar', text: 'N5 文法解説カードへ', slug: 'grammar/n5/grammar-1' }
    ],
    en: [
        { type: 'vocab', text: 'N5 Vocabulary Practice', slug: 'vocab/n5/word-1' },
        { type: 'kanji', text: 'N5 Kanji Stroke Practice', slug: 'kanji/n5/kanji-1' },
        { type: 'grammar', text: 'N5 Grammar Explanation', slug: 'grammar/n5/grammar-1' }
    ]
};

function getRecommendationLinks(lang) {
    const items = RECOMMENDATION_ITEMS[lang] || RECOMMENDATION_ITEMS.ja;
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

export async function generateAll() {
    console.log('🛒 Starting Depachika & Supermarket Hacks SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_depachika.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Depachika data file at src/data/seo_vocab_depachika.js');
        return 0;
    }

    const module = await import(`file://${dataPath}`);
    const vocabData = module.SEO_VOCAB_DEPACHIKA;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#e67e22'; // Depachika Orange

        const quiz = DEPACHIKA_QUIZZES[slug] || {
            question: "デパ地下の正しいマナーは？",
            questionEn: "What is the correct way to behave at a Depachika?",
            options: ["高級果物を触らない", "試食を全部食べる", "路上で歩きながら弁当を食べる", "割り込みをする"],
            optionsEn: ["Never touch luxury fruits", "Eat all the free samples", "Eat bento while walking on street", "Skip the checkout queue"],
            correctIndex: 0,
            explanation: "高級果物に手を触れず、マナー良くお買い物をするのが基本です。",
            explanationEn: "It is fundamental to shop politely without touching delicate luxury fruits with your hands."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `デパ地下・スーパー攻略ハック「${wordRaw}」の意味と実用会話例文 | ${nameRaw} | Eagle Online`,
                description: `日本のデパート地下食品街（デパ地下）やスーパーでの「${wordRaw}」の正しい作法、半額シールハック、試食マナー、マイバッグ持参、セルフレジの使い方を徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Depachika & Supermarket Hacks "${wordRaw}" Etiquette, Savings & Phrases | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese supermarket saving custom "${wordRaw}". Copy to clipboard, detailed English explanation, half-price stickers, eco-bags, and natural conversation examples.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/shopping/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            ensureDirectoryExistence(fullOutputPath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the Japanese supermarket hack "${wordRaw}"?` : `スーパー・デパ地下ハック「${wordRaw}」の意味は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the cultural background of "${wordRaw}" in Japan?` : `「${wordRaw}」の文化的背景やお得なルールは何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.originEn : item.origin
                        }
                    }
                ]
            };

            const learningSchema = {
                "@context": "https://schema.org",
                "@type": "LearningResource",
                "name": `Japanese Depachika & Supermarket Hacks: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Practical Japanese Shopping Culture",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japan Supermarket Hacks, Half-Price Stickers & Eco-Bags" : "日本のデパ地下の魅力・半額シールのタイミング・マイバッグ持参・量り売り注文法",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/shopping/${slug}`
            };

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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/shopping/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/shopping/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/shopping/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/shopping/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #2b1d0c 0%, #030201 100%);
            color: #f5f6fa;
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
            box-shadow: 0 0 10px rgba(255,255,255,0.02);
        }
        .hero-panel {
            background: rgba(255, 255, 255, 0.02);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 28px;
            padding: 40px;
            text-align: center;
            box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
            margin-bottom: 30px;
            backdrop-filter: blur(12px);
            position: relative;
            overflow: hidden;
        }
        .hero-panel::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0; height: 4px;
            background: linear-gradient(90deg, ${color}, #fff);
        }
        .kaomoji-display {
            font-size: 2.8rem;
            font-weight: 950;
            margin: 24px 0;
            color: #fff;
            text-shadow: 0 0 25px rgba(230, 126, 34, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #170904 100%);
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
            box-shadow: 0 6px 20px rgba(230, 126, 34, 0.25);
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
            color: ${color};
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
            color: #d1d5db;
            margin: 0 0 16px 0;
        }
        .sub-text {
            font-size: 0.88rem;
            color: rgba(255,255,255,0.4);
            font-style: italic;
            margin-top: 4px;
        }
        .example-box {
            background: rgba(0, 0, 0, 0.25);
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
            border-color: ${color};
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
            background: linear-gradient(135deg, #140503 0%, #080100 100%);
            border: 1px solid ${color};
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
            color: rgba(255,255,255,0.25);
            border-top: 1px solid rgba(255,255,255,0.03);
            margin-top: 40px;
            letter-spacing: 0.5px;
        }

        /* CVR Floating Banner */
        .cvr-floating-banner {
            position: fixed;
            bottom: 24px;
            left: 24px;
            right: 24px;
            background: rgba(15, 6, 2, 0.45);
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
            background: linear-gradient(90deg, ${color}, #fff);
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
            background: linear-gradient(135deg, ${color} 0%, #1a0904 100%);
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
            box-shadow: 0 6px 20px rgba(230, 126, 34, 0.3);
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
            border-color: ${color};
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
            🛒 ${isEn ? `Shopping Guide / ${item.category}` : `買い物マナー / ${item.category}`}
        </span>

        <!-- Hero copy-paste panel -->
        <div class="hero-panel">
            <h1 style="font-size: 1.8rem; font-weight: 950; margin: 0 0 8px 0; letter-spacing: -0.3px; color: #fff;">
                ${wordRaw}
            </h1>
            <p style="font-size: 1.15rem; font-weight: 800; color: ${color}; margin-top: 4px; margin-bottom: 24px;">
                ${nameRaw}
            </p>

            <div class="kaomoji-display" id="copy-target">${wordRaw}</div>
  
            <button class="copy-button" onclick="copyOnomato()">
                📋 <span>${isEn ? 'Copy Phrases' : 'コピペ用にコピーする'}</span>
            </button>
        </div>

        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">📖 ${isEn ? 'Meaning & Etiquette' : '感覚的な意味と解説'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>

        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">💡 ${isEn ? 'Cultural Background' : '文化的背景・豆知識'}</h2>
            <p class="card-text">
                ${isEn ? item.originEn : item.origin}
            </p>
        </div>

        <!-- How to Use Card -->
        <div class="content-card">
            <h2 class="card-h2">💬 ${isEn ? 'Useful Conversation Phrases' : '実用会話例文と使い方'}</h2>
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Shopping Quiz' : '1問限定！デパ地下・スーパー検定'}</h2>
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
                <p class="feedback-explanation" id="feedback-explanation" style="font-size: 1.02rem; line-height: 1.6; color: #cbd5e1; margin: 0;"></p>
            </div>
        </div>

        <!-- Cross Links -->
        <div style="margin-top: 50px;">
            <h3 style="font-size: 1.2rem; font-weight: 900; color: #fff; margin-bottom: 20px; letter-spacing: -0.2px;">
                ${isEn ? '🚀 Level Up Your Japanese Offline!' : '🚀 併せて学習したいコンテンツ'}
            </h3>
            <div class="cross-links-grid">
                ${crossLinksHtml}
            </div>
        </div>

        <div class="footer">
            © 2026 Project Eagle - Online Interactive Japanese Learning Hub.
        </div>
    </div>

    <!-- CVR Conversion Funnel Banner (Scroll Activation) -->
    <div class="cvr-floating-banner" id="cvr-banner">
        <span class="banner-avatar">🦅</span>
        <div class="banner-body">
            <h4 class="banner-title">${isEn ? 'Want to master 10,000+ real Japanese phrases?' : '1万通りのネイティブ英語＆日本語フレーズを学びませんか？'}</h4>
            <p class="banner-text">${isEn ? 'Sign up for Soya Eagle Online VIP. Get personalized feedback, real-time AI roleplays, and premium listener packs.' : 'プロのネイティブによる音声講義、日常会話、リアルタイムAIによる超実戦ロールプレイングで圧倒的な表現力を習得。'}</p>
        </div>
        <a href="/guide/special/mindfulness/zen/intro${lang.suffix}.html" class="banner-cta-btn">${isEn ? 'Unlock Lifetime VIP →' : '特別VIP体験プランを見る →'}</a>
    </div>

    <script>
        function copyOnomato() {
            const copyText = document.getElementById("copy-target").innerText;
            navigator.clipboard.writeText(copyText).then(() => {
                const toast = document.createElement("div");
                toast.className = "toast-notification";
                toast.innerHTML = \`✨ <span>\${'${isEn}' === 'true' ? 'Copied successfully!' : 'クリップボードにコピーしました！'}</span>\`;
                document.body.appendChild(toast);
                
                setTimeout(() => toast.classList.add("show"), 10);
                setTimeout(() => {
                    toast.classList.remove("show");
                    setTimeout(() => toast.remove(), 400);
                }, 2200);
            }).catch(err => {
                console.error("Could not copy text: ", err);
            });
        }

        const correctAnswerIndex = ${quiz.correctIndex};
        const explanationJa = \`${quiz.explanation.replace(/`/g, '\\`').replace(/\${/g, '\\${')}\`;
        const explanationEn = \`${quiz.explanationEn.replace(/`/g, '\\`').replace(/\${/g, '\\${')}\`;
        const isLanguageEn = ${isEn};

        let hasAnswered = false;

        function checkAnswer(selectedIndex) {
            if (hasAnswered) return;
            hasAnswered = true;

            const btns = document.querySelectorAll(".quiz-option-btn");
            btns.forEach((btn, idx) => {
                btn.disabled = true;
                if (idx === correctAnswerIndex) {
                    btn.classList.add("correct");
                } else if (idx === selectedIndex) {
                    btn.classList.add("incorrect");
                }
            });

            const feedbackPanel = document.getElementById("quiz-feedback");
            const feedbackIcon = document.getElementById("feedback-icon");
            const feedbackTitle = document.getElementById("feedback-title");
            const feedbackExpl = document.getElementById("feedback-explanation");

            feedbackPanel.style.display = "block";
            feedbackExpl.innerText = isLanguageEn ? explanationEn : explanationJa;

            if (selectedIndex === correctAnswerIndex) {
                feedbackIcon.innerText = "🎉";
                feedbackTitle.innerText = isLanguageEn ? "Excellent! Correct Answer." : "大正解！すばらしい！";
                feedbackTitle.style.color = "#2ecc71";
            } else {
                feedbackIcon.innerText = "😢";
                feedbackTitle.innerText = isLanguageEn ? "Oops! Incorrect." : "残念！不正解です。";
                feedbackTitle.style.color = "#e74c3c";
            }

            setTimeout(() => {
                feedbackPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 100);
        }

        // CVR Banner Scroll Activation
        window.addEventListener('scroll', () => {
            const banner = document.getElementById('cvr-banner');
            if (window.scrollY > 300) {
                banner.classList.add('show');
            } else {
                banner.classList.remove('show');
            }
        });
    </script>
</body>
</html>
`;

            fs.writeFileSync(fullOutputPath, html, 'utf8');
            totalGenerated++;
        }
    }
    console.log(`✅ Pre-rendered ${totalGenerated} Depachika pages.`);
    return totalGenerated;
}


generateAll().catch(err => {
    console.error(err);
    process.exit(1);
});
