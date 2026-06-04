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

const IZAKAYA_QUIZZES = {
  "otoshi-charge": {
    "question": "日本の居酒屋で、注文する前に自動的に提供される小さなアペタイザー『お通し』の正しい理解はどれですか？",
    "questionEn": "What is the correct understanding of the small automatic starter dish called 'Otōshi' at an Izakaya?",
    "options": [
      "居酒屋独自の席料（テーブルカバーチャージ）であり、注文が開通したことを示す歓迎のサインである",
      "前のお客さんが残した食べ残しであり、絶対に食べてはいけない",
      "食べたら料金が100万円請求される罠なので、店員を大声で叱責するべきである",
      "食べずにそのまま自分の靴の中に入れて保管するためのものである"
    ],
    "optionsEn": [
      "It is a traditional table cover charge and appetizer, welcoming you and showing that your table's order is officially open.",
      "It is leftovers from the previous customer, and you must never consume it under any circumstances.",
      "It is a trap that charges you 1,000,000 yen if you eat it, so you should scold the staff loudly.",
      "It is a souvenir that you must stuff directly inside your street shoes for storage."
    ],
    "correctIndex": 0,
    "explanation": "お通し（Otōshi）は、お酒を飲みながら最初の料理が焼きあがるまでの時間を楽しむ日本の居酒屋ならではの美しい席料システムです。日本の外食文化の定番ですので、快く受け入れるのがスマートです。",
    "explanationEn": "Otōshi functions as a minor table cover charge (usually 300-500 yen) that acts as an instant snack to enjoy with your first pint while kitchen orders are prepared."
  },
  "no-self-pour": {
    "question": "日本のグループでの飲み会で、瓶ビールや日本酒を飲む際、絶対に避けるべき『手酌（てぢゃく）』とはどのような行為ですか？",
    "questionEn": "What is the custom of 'Tejiaku' that you should absolutely avoid during group drinking in Japan?",
    "options": [
      "自分のグラスに、自分で瓶のお酒を注ぐ行為（お互いに注ぎ合うのがマナーであるため）",
      "箸を使わずに、手でビールを直接すくって飲む行為",
      "グラスをテーブルに叩きつけて割り、割れ目からお酒を舐める行為",
      "自分の手にお酒を塗って、ハンドクリームのようにすり込む行為"
    ],
    "optionsEn": [
      "The act of pouring bottled alcohol into your own glass (since you must pour for others and let them pour for you).",
      "The act of scooping beer out of your glass directly with your bare hands instead of drinking it.",
      "Smashing your glass onto the table and licking the spilled alcohol off the shards.",
      "Pouring alcohol directly onto your palms and rubbing it in like a daily moisturizer."
    ],
    "correctIndex": 0,
    "explanation": "お酒を共有するグループで飲む際、自分のグラスに自分で注ぐ「手酌（てぢゃく）」はマナー違反とされます。お互いにお酌をし合うことで親睦を深め、気を配り合うのが美しい日本流です。",
    "explanationEn": "Tejiaku refers to pouring bottled drinks for yourself. Instead, you show consideration by pouring for your friends and letting them refill your glass when empty, building social harmony."
  },
  "first-beer": {
    "question": "居酒屋で席に着いた際、最初の注文時にお決まりのフレーズとして叫ばれる、お酒を最速で手に入れる呪文は何ですか？",
    "questionEn": "What is the legendary catchphrase used at the start of an Izakaya sitting to get the first drinks flowing instantly?",
    "options": [
      "とりあえずビール！ (Toriaezu Bīru!)",
      "とりあえず水！ (Toriaezu Mizu!)",
      "いきなりステーキ！ (Ikinari Sutēki!)",
      "いますぐ帰ります！ (Imasugu Kaerimasu!)"
    ],
    "optionsEn": [
      "Toriaezu Bīru! (Let's start with beer!)",
      "Toriaezu Mizu! (Let's start with plain water!)",
      "Ikinari Sutēki! (Suddenly Steak!)",
      "Imasugu Kaerimasu! (I'm going home right now!)"
    ],
    "correctIndex": 0,
    "explanation": "「とりあえずビール（Tori-bi）」は、最初の乾杯までの一体感と最速の提供スピードを両立させるために昭和から定着した、日本の居酒屋文化を象徴する定番フレーズです。",
    "explanationEn": "'Toriaezu Bīru!' is the default group order. Draft beer requires no preparation time, so ordering it in unison allows the entire table to toast and quench their thirst without waiting."
  },
  "pour-style": {
    "question": "ビール瓶を持ってお酌（お酒を注ぐ）をする際、相手に対する敬意を示すための正しい瓶の持ち方はどれですか？",
    "questionEn": "What is the correct, polite way to hold a beer bottle when pouring ('Oshaku') for someone else?",
    "options": [
      "右手で瓶を持ち、左手を下部（ネックの下）にそっと添えて、ビールのラベルが『真上』を向くようにして両手で注ぐ",
      "瓶の口を片手で掴み、高い位置からグラスに向かって滝のように激しく注ぎ込む",
      "瓶を逆さまにして、激しく振り回しながら注ぐ",
      "瓶を自分の脇の下に挟んで、スクイーズするように注ぐ"
    ],
    "optionsEn": [
      "Hold the bottle with your right hand, support the bottom/neck with your left fingers, and keep the label facing directly UP.",
      "Grab the bottle neck with one hand and pour it aggressively from a high altitude like a massive waterfall.",
      "Flip the bottle completely upside down and shake it violently to squeeze the liquid out.",
      "Squeeze the heavy bottle tightly under your armpit and slide it toward the glass."
    ],
    "correctIndex": 0,
    "explanation": "お酌をする時は、両手で瓶を持つのが基本です。また、ビールのラベルを上に向けることで、銘柄を相手に敬意を持って示し、液だれでラベルを汚さないようにする美しい配慮になります。",
    "explanationEn": "Always use two hands: right hand holding the lower body, left supporting. Keeping the brand label facing up is a visual courtesy showing respect to your drinking partner."
  },
  "nomikai-toast": {
    "question": "日本の飲み会でグラスを合わせて『乾杯（かんぱい）』をする際、上司や先輩などの目上の人に対して示すべき正しいグラスの高さはどれですか？",
    "questionEn": "When clinking glasses for a 'Kanpai' toast with your boss or elders, what is the correct relative glass height?",
    "options": [
      "目上の人のグラスの縁よりも、『自分のグラスの縁を少し低い位置』にして下から合わせる",
      "目上の人のグラスの真上に自分のグラスを乗せて、重力をかけて威圧する",
      "目上の人のグラスよりも、自分のグラスを1メートル高く掲げて勝利宣言をする",
      "グラスを合わせずに、相手のグラスを叩き落として割る"
    ],
    "optionsEn": [
      "Clink your glass rim slightly LOWER than the rim of your superior's glass as a sign of respect.",
      "Stack your glass directly on top of theirs, exerting heavy downward pressure to establish dominance.",
      "Hold your glass exactly one meter higher than theirs and declare personal victory over the company.",
      "Avoid clinking and instead slap their glass out of their hands so it shatters on the floor."
    ],
    "correctIndex": 0,
    "explanation": "乾杯の際、目上の人のグラスよりも自分のグラスを下から合わせる（自分のリムを相手のグラスの中ほどや底の近くに当てる）のは、日本の上下関係の敬意を示す非常にスマートで美しいテーブルマナーです。",
    "explanationEn": "Tapping rims with your superior's glass slightly lower is a subtle physical display of humility. It sets a highly respectful, cooperative tone for professional banquets."
  },
  "nomihoudai": {
    "question": "定額で制限時間内なら何杯でもお酒をおかわりできる『飲み放題（のみほうだい）』における、絶対的なマナー・ルールは何ですか？",
    "questionEn": "What is the absolute golden rule when enjoying an 'Nomihōdai' (All-You-Can-Drink) course?",
    "options": [
      "基本的に『グラス交換制』であり、現在のグラスを完全に飲み干してから次のドリンクを注文する",
      "注文したお酒を一杯も飲まずに、床に全部こぼし続けて記録に挑戦する",
      "制限時間が終了した後も、居座って勝手に冷蔵庫から酒を盗み飲む",
      "飲みきれない量のハイボールを同時に20杯注文してテーブルに並べる"
    ],
    "optionsEn": [
      "It is strictly a 'glass-exchange' system; you must finish your current drink completely before ordering a new one.",
      "Dump every single ordered drink directly onto the wooden floor without tasting it to challenge the shop's record.",
      "Linger at the table after your time expires and steal bottles directly out of the staff's kitchen fridge.",
      "Order 20 whiskey highballs simultaneously and stack them on your table to create a beverage castle."
    ],
    "correctIndex": 0,
    "explanation": "飲み放題は「グラス交換制（グラスコウカンセイ）」が絶対の大原則です。お酒を無駄にせず、新鮮で冷たいドリンクを都度楽しむための合理的なお約束です。",
    "explanationEn": "Nomihōdai runs on the 'Glass Exchange' rule. You must drain your pint or glass before getting a refill, preventing excessive, wasteful ordering."
  },
  "share-plate": {
    "question": "大皿料理をみんなで取り分ける『取り皿（とりざら）』の文化において、気の利いた配慮やハックはどれですか？",
    "questionEn": "Which of the following is a standard dining courtesy when sharing food from a large platter via 'Torizara'?",
    "options": [
      "大皿が届いたらトングや共有の箸を使い、周囲の人の分の小皿へバランスよく取り分けてあげる",
      "大皿の料理をすべて一人で抱え込み、誰にも触らせずに全部一気に完食する",
      "取り皿に料理を載せたまま、フリスビーのように隣の人の顔に向かって投げる",
      "他人の取り皿から、直接フォークで料理を奪い去る"
    ],
    "optionsEn": [
      "Use serving chopsticks or tongs to portion out salad or meat onto everyone's Torizara plates first.",
      "Horde the entire main platter for yourself, growl at anyone who approaches, and eat it all alone.",
      "Throw the small loaded Torizara like a frisbee directly at your companion's face.",
      "Reach onto other strangers' small plates and swipe their food directly with your fork."
    ],
    "correctIndex": 0,
    "explanation": "居酒屋は大皿料理のシェアが基本です。料理が到着した際、周囲の人の取り皿に率先して盛り付けてあげる行為は、非常に気配りができる「おもてなし・思いやり」の行動として喜ばれます。",
    "explanationEn": "Since Izakaya food is served family-style, portioning bites onto your companions' small side plates ('Torizara') first is a celebrated sign of social attentiveness."
  },
  "yakitori-skewer": {
    "question": "焼き鳥（ヤキトリ）の職人が最も喜ぶ、そしてお肉を最もジューシーで美味しく味わえる正しい食べ方の作法はどれですか？",
    "questionEn": "What is the highly recommended way to eat 'Yakitori' to experience maximum juice and flavor?",
    "options": [
      "箸で肉を串から外さず、串を手に持ったまま直接口で肉を引っ張って食べる",
      "串からすべての肉を剥ぎ取り、ミキサーにかけてペースト状にしてから飲む",
      "串の尖った方を自分の目に刺して、見えなくなった隙に肉を食べる",
      "お肉を食べずに、竹串だけを噛み砕いて楽しむ"
    ],
    "optionsEn": [
      "Eat it directly from the bamboo skewer with your teeth without pulling the meat off with chopsticks first.",
      "Strip all the chicken off the stick, blend it in a hand mixer, and drink it like a meat smoothie.",
      "Stab your own eye with the sharp end of the skewer and eat the chicken in total darkness.",
      "Leave the meat completely untouched and chew on the dry bamboo stick for enjoyment."
    ],
    "correctIndex": 0,
    "explanation": "焼き鳥は、串に刺さった状態で一口ごとに塩加減や焼き温度、ジューシーな肉汁が留まるよう計算されています。箸で串から外すと肉汁が逃げて冷めてしまうため、串のまま直接かぶりつくのが極上のマナーです。",
    "explanationEn": "Yakitori is carefully engineered on the stick to preserve hot interior chicken juices. Peeling them off with chopsticks spills the rich oils and cools the meat instantly, disrupting the chef's culinary design."
  },
  "last-order": {
    "question": "居酒屋の閉店時間や飲み放題の終了間際に店員から聞かれる『ラストオーダー』の正しい対応はどれですか？",
    "questionEn": "What is the correct response when a server approaches your table for 'Last Order'?",
    "options": [
      "最後のドリンクや締め（しめ）のデザート・料理を注文するか、不要なら『大丈夫です』と伝える",
      "店員の襟首を掴んで、朝まで営業を延長するように交渉する",
      "ラストオーダーと聞いた瞬間に、大声を上げて店外へ逃走する",
      "メニュー表をすべて食べ尽くして、証拠を隠滅する"
    ],
    "optionsEn": [
      "Order your final drink, closing noodles, or dessert, or simply reply 'Daijōbu desu' if you are finished.",
      "Grab the server's collar and forcefully negotiate for the shop to remain open until sunrise.",
      "The instant you hear 'Last Order,' shout in shock and sprint out of the building.",
      "Chew up and swallow the entire paper menu to hide any evidence of the items you ordered."
    ],
    "correctIndex": 0,
    "explanation": "ラストオーダー（Last Call）は、キッチンやバーがクローズする前の最後の注文機会です。締めの料理（お茶漬けやラーメン）や、最後のビールを注文し、お会計の準備を進めます。",
    "explanationEn": "Last Order is your final opportunity to order before the bar and kitchen shut down. Place your closing noodle order or get a final round of drinks smoothly."
  },
  "splitting-bill": {
    "question": "日本の飲み会で最も一般的でスマートな会計・集金のシステムは何ですか？",
    "questionEn": "What is the standard, polite billing and checkout practice for drinking groups in Japan?",
    "options": [
      "割り勘（わりかん - 合計を人数で等分）にし、レジ前で別会計せず、代表者が一括で払ってからテーブルで集金する",
      "全員でレジの前に殺到し、1円単位でお互いの財布を監視し合いながら別会計を要求する",
      "一番年下の人に全ての合計金額を無理やり支払わせて、自分は逃亡する",
      "レジの店員とじゃんけんをして、負けた方が全額払うルールを強要する"
    ],
    "optionsEn": [
      "Utilize 'Warikan' (splitting evenly); let a leader pay the full tab at the register first, then settle up at the table.",
      "Crowd the checkout register together, monitor each other's wallets suspiciously, and demand 15 separate bills.",
      "Force the absolute youngest person at the table to pay the massive entire tab, then sprint out.",
      "Force the cashier to play rock-paper-scissors, demanding they pay the full bill if they lose."
    ],
    "correctIndex": 0,
    "explanation": "日本の飲み会では「割り勘（Warikan）」が基本です。また、レジの混雑を防ぐために、個別の支払いではなく代表者がカードや現金でスマートに一括支払いし、後からお互いにPayPayや現金で集金するのが大人のマナーです。",
    "explanationEn": "Warikan splitting is the absolute norm. To respect the shop and other customers, pay the unified bill in one transaction at the counter, then settle accounts at your table."
  },
  "drink-types": {
    "question": "居酒屋でお酒を注文する際、日本酒（Nihonshu）の温度を指定する正しい用語の組み合わせはどれですか？",
    "questionEn": "What are the correct terms to specify the serving temperature of Sake (Nihonshu) at an Izakaya?",
    "options": [
      "冷（ひや）／冷酒（れいしゅ）[冷たい水温度] と、熱燗（あつかん）[温かい温度]",
      "沸騰（ふっとう）[100度] と、氷結（ひょうけつ）[-50度]",
      "常温（じょうおん） と、宇宙（うちゅう）[真空冷気]",
      "水蒸気（すいじょうき） と、流氷（りゅうひょう）"
    ],
    "optionsEn": [
      "Chilled Sake ('Reishu' / 'Hiya') and Hot/Warm Sake ('Atsukan').",
      "Boiling hot ('Futtō' - 100°C) and Freezing solid ('Hyōketsu' - -50°C).",
      "Standard room temperature and Vacuum space cold ('Uchū').",
      "Steam vapor and Floating drift ice."
    ],
    "correctIndex": 0,
    "explanation": "日本酒（Nihonshu）は、冷たい「冷酒（Reishu）/ 冷（Hiya）」でキリッと飲むか、温めて香りを引き立たせた「熱燗（Atsukan）」で飲むのが基本です。季節や料理に合わせて選べるのも魅力です。",
    "explanationEn": "Japanese Sake can be enjoyed cold ('Reishu') or heated warm ('Atsukan') depending on the brewing style, providing distinct aromas and dynamic flavor experiences."
  },
  "izakaya-shoes": {
    "question": "居酒屋の畳（お座敷）の席に案内された際、靴（くつ）の取り扱いについて守るべき絶対のルールはどれですか？",
    "questionEn": "What is the absolute requirement regarding street shoes when directed to a tatami table ('Ozashiki')?",
    "options": [
      "段差の手前で靴を脱いで上がり、靴は下駄箱に入れるか店員に預ける",
      "靴を履いたまま畳の上を激しく踏み荒らし、泥をこすりつける",
      "靴を両手に持って、拍手のようにパチパチと鳴らしながら畳に入る",
      "靴を脱いで、天井に向かって放り投げて梁に引っ掛ける"
    ],
    "optionsEn": [
      "Remove your shoes at the low entrance step, and store them in the retro wooden lockers (Getabako).",
      "Keep your muddy street boots on, stomp across the woven straw tatami mats, and grind dirt inside.",
      "Hold your dirty shoes in your hands and clap them together loudly as you step onto the mats.",
      "Kick your shoes off and launch them toward the ceiling, trying to hook them onto the wooden beams."
    ],
    "correctIndex": 0,
    "explanation": "日本の畳（お座敷・掘りごたつ）に上がる際は、必ず靴を脱ぐのが大原則です。脱いだ靴は用意された下駄箱にしまいます。穴の空いていない綺麗な靴下を履いていくのがスマートなトラベルハックです。",
    "explanationEn": "Ozashiki tables require removing shoes. Keep shared straw mats clean by leaving shoes at the step, utilizing the wooden lockers. Ensure your socks are clean and hole-free!"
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
    console.log('🍺 Starting Izakaya & Drinking Culture SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_izakaya.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Izakaya data file at src/data/seo_vocab_izakaya.js');
        return 0;
    }

    const module = await import(`file://${dataPath}`);
    const vocabData = module.SEO_VOCAB_IZAKAYA;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#e67e22'; // Izakaya Amber / Beer Orange

        const quiz = IZAKAYA_QUIZZES[slug] || {
            question: "居酒屋の正しいマナーは？",
            questionEn: "What is the correct way to behave at an Izakaya?",
            options: ["お互いにお酒を注ぎ合う", "手酌をする", "靴を履いたまま畳に上がる", "大声を出す"],
            optionsEn: ["Pour drinks for each other", "Pour for yourself", "Stomp tatami with shoes", "Shout loud"],
            correctIndex: 0,
            explanation: "お互いにお酒を注ぎ合って親睦を深めるのが正しいマナーです。",
            explanationEn: "Pouring drinks for each other to build social harmony is the correct etiquette."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `居酒屋・お酒マナー「${wordRaw}」の意味と実用英会話例文 | ${nameRaw} | Eagle Online`,
                description: `日本の居酒屋や飲み会での「${wordRaw}」の正しい作法、お通しチャージの意味、手酌の禁止、とりあえずビールの注文、割り勘会計マナーを徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Izakaya Drinking & Food Etiquette "${wordRaw}" Meaning, Hacks & Phrases | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese Izakaya custom "${wordRaw}". Copy to clipboard, detailed English explanation, Otoshi charges, sake drinking, and natural conversation examples.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/dining/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            ensureDirectoryExistence(fullOutputPath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the Japanese Izakaya custom "${wordRaw}"?` : `居酒屋の食事・お酒マナー「${wordRaw}」の意味は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the cultural background of "${wordRaw}" in Japan?` : `「${wordRaw}」の文化的背景やルールは何ですか？`,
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
                "name": `Japanese Izakaya & Drinking Manners: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Practical Japanese Drinking Culture",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japan Izakaya Manners, Nominication & Sake Drinking" : "居酒屋のお通し・手酌禁止・とりあえずビール・割り勘会計・靴を脱ぐマナー",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/dining/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/dining/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/dining/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/dining/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/dining/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #2b1807 0%, #030100 100%);
            color: #f6f5f0;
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
            background: linear-gradient(135deg, ${color} 0%, #1c0b03 100%);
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
            background: linear-gradient(135deg, #180903 0%, #040100 100%);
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
            background: rgba(18, 8, 3, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #1c0c04 100%);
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
            🍺 ${isEn ? `Izakaya Guide / ${item.category}` : `居酒屋マナー / ${item.category}`}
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Izakaya Quiz' : '1問限定！居酒屋・お酒マナー検定'}</h2>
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
            const feedbackTitle = document.getElementById("quiz-feedback-title"); // correct matching ID
            const feedbackExpl = document.getElementById("feedback-explanation");

            feedbackPanel.style.display = "block";
            feedbackExpl.innerText = isLanguageEn ? explanationEn : explanationJa;

            // Simple polyfill if specific ID elements are missing, fallback to getElementById query
            const titleEl = document.getElementById("feedback-title") || document.getElementById("quiz-feedback-title");
            
            if (selectedIndex === correctAnswerIndex) {
                feedbackIcon.innerText = "🎉";
                if (titleEl) {
                    titleEl.innerText = isLanguageEn ? "Excellent! Correct Answer." : "大正解！すばらしい！";
                    titleEl.style.color = "#2ecc71";
                }
            } else {
                feedbackIcon.innerText = "😢";
                if (titleEl) {
                    titleEl.innerText = isLanguageEn ? "Oops! Incorrect." : "残念！不正解です。";
                    titleEl.style.color = "#e74c3c";
                }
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
    console.log(`✅ Pre-rendered ${totalGenerated} Izakaya dining pages.`);
    return totalGenerated;
}


generateAll().catch(err => {
    console.error(err);
    process.exit(1);
});
