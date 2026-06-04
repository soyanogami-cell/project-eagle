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

const DINING_QUIZZES = {
  "sushi-hand": {
    "question": "お寿司を手で食べるマナーについて、正しい説明はどれですか？",
    "questionEn": "Which is the correct description of the etiquette for eating sushi with hands?",
    "options": [
      "手で食べることは伝統的な正式マナーであり、シャリが崩れないメリットがある",
      "手で食べるのは子供だけのマナーであり、大人は箸を使わなければならない",
      "高級な寿司屋では手で食べることは法律で禁止されている",
      "手で食べる時は、必ず使い捨ての手袋を着用しなければならない"
    ],
    "optionsEn": [
      "Eating with hands is a traditional, formal etiquette that keeps the delicate rice together.",
      "Only children are allowed to eat with their hands; adults must use chopsticks.",
      "Eating with hands is strictly prohibited by law in high-end sushi restaurants.",
      "You must wear disposable plastic gloves when eating sushi with hands."
    ],
    "correctIndex": 0,
    "explanation": "手でつまんで食べることは非常に粋で、シャリが崩れず口の中でほどける伝統的な正しい食べ方です。おしぼりで指先を拭きながら食べましょう。",
    "explanationEn": "Eating with clean hands is highly stylish and keeps the delicate shari intact. Simply wipe your fingers on the provided damp towel (oshibori) between pieces."
  },
  "sushi-soy": {
    "question": "お寿司を醤油につける際、最も推奨されるスマートなマナーはどれですか？",
    "questionEn": "What is the highly recommended smart etiquette when dipping sushi into soy sauce?",
    "options": [
      "シャリ（ご飯）側ではなく、ネタ（魚）側を醤油に軽くつける",
      "シャリを醤油皿に完全に沈めて、醤油をたっぷり吸わせる",
      "醤油皿を使わずに、ボトルから直接寿司に醤油をかける",
      "ネタとシャリを分解して、ネタだけを醤油につける"
    ],
    "optionsEn": [
      "Tilt the sushi so only the topping (neta) touches the soy sauce lightly.",
      "Fully submerge the rice side in the soy sauce plate to absorb it heavily.",
      "Pour soy sauce directly onto the sushi from the bottle without using a plate.",
      "Separate the fish topping from the rice and only dip the fish."
    ],
    "correctIndex": 0,
    "explanation": "シャリに醤油をつけるとご飯が崩れ、味が濃くなりすぎます。寿司を横に傾け、ネタの先端に少し醤油をつけるのが正しいマナーです。",
    "explanationEn": "Dipping the rice makes it salty and crumbly. Tilt the sushi to the side and tap the tip of the fish topping onto the soy sauce plate instead."
  },
  "sushi-wasabi": {
    "question": "お寿司を「ワサビなし（サビ抜き）」で頼む場合、何と伝えますか？",
    "questionEn": "When you want to order sushi without the spicy green horseradish (wasabi), what do you say?",
    "options": [
      "「サビ抜きでお願いします。」",
      "「ワサビをたっぷり入れてください。」",
      "「お会計をお願いします。」",
      "「醤油を抜いてください。」"
    ],
    "optionsEn": [
      "\"Sabinuki de onegai shimasu.\" (Without wasabi, please.)",
      "\"Wasabi o tappuri irete kudasai.\" (Plenty of wasabi, please.)",
      "\"Okaikei o onegai shimasu.\" (Bill, please.)",
      "\"Shōyu o nuite kudasai.\" (Without soy sauce, please.)"
    ],
    "correctIndex": 0,
    "explanation": "ワサビなしで握ってもらう注文は「サビ抜き（Sabinuki）」と言います。辛いものが苦手な方や子供連れの際に必須の表現です。",
    "explanationEn": "To request wasabi-free sushi, say 'Sabinuki de onegai shimasu' (Without wasabi, please), an essential phrase for kids and spicy-sensitive diners."
  },
  "ramen-slurp": {
    "question": "日本のラーメン屋で、麺を「ズズッ」と音を立てて啜る（すする）行為について、正しい認識はどれですか？",
    "questionEn": "Which is the correct understanding regarding slurping ramen noodles with sound in Japan?",
    "options": [
      "マナー違反ではなく、むしろスープの香りを引き立たせる歓迎される食べ方である",
      "深刻なマナー違反であり、音を立てたら店から追い出される",
      "麺は啜らずに、ナイフとフォークで短く切って食べるのが正しい",
      "スープの中に顔を完全に沈めて静かに食べなければならない"
    ],
    "optionsEn": [
      "It is not bad manners; it is a respected, encouraged style that highlights the soup's rich aroma.",
      "It is a severe breach of etiquette, and making sound will get you kicked out of the shop.",
      "You should not slurp; instead, cut noodles short with a knife and fork.",
      "You must submerge your face completely in the soup and eat silently."
    ],
    "correctIndex": 0,
    "explanation": "麺を啜ることで、空気と一緒にスープの香りが鼻に抜け、美味しく楽しむことができます。日本独自の麺文化の醍醐味です。",
    "explanationEn": "Slurping pulls in air, allowing the rich soup aromas to expand in your nasal passage. It is one of the joys of Japanese noodle dining."
  },
  "ramen-soup": {
    "question": "ラーメンの美味しいスープを飲む時、どんぶり（丼）を直接持ち上げて飲むことはマナーとしてどうですか？",
    "questionEn": "Is it considered acceptable table manners to lift the entire ramen bowl directly to drink the soup?",
    "options": [
      "どんぶりを両手で持ち上げて直接口をつけて飲むのは、一般的で正しいマナーである",
      "お椀を持ち上げるのは下品であり、必ずストローを使わなければならない",
      "スープは全て残すのがルールであり、一口でも飲むのはマナー違反である",
      "スプーンを使わずに直接飲むと、警察に通報される"
    ],
    "optionsEn": [
      "Lifting the bowl with both hands and drinking directly from the rim is normal and respected.",
      "Lifting the bowl is rude; you must always use a plastic straw.",
      "Leaving all soup behind is the rule; drinking even a sip is considered bad manners.",
      "If you drink directly without a spoon, the staff will call the police."
    ],
    "correctIndex": 0,
    "explanation": "日本の味噌汁同様、ラーメンの丼を持ち上げてスープを直接飲むのは全く問題ありません。むしろ油分とスープの重なりがダイレクトに味わえます。",
    "explanationEn": "Just like miso soup, lifting the ramen bowl to sip directly is completely acceptable, offering a direct taste of the hot, rich broth."
  },
  "tempura-tsuyu": {
    "question": "天ぷら本来の「サクサクした衣の食感」と素材の甘みを最大限に楽しみたい場合、どの食べ方が推奨されますか？",
    "questionEn": "To maximize the crispy batter texture and natural sweetness of tempura, which style is highly recommended?",
    "options": [
      "塩を端にほんの少しだけつけて食べる",
      "天つゆの中に天ぷらを10分以上浸して完全にふやかす",
      "天ぷらの衣をすべて剥がしてから中身だけを食べる",
      "マヨネーズとケチャップをたっぷり混ぜてかける"
    ],
    "optionsEn": [
      "Tap the edge of the tempura lightly onto a tiny pinch of specialty salt.",
      "Submerge the tempura in tentsuyu sauce for over 10 minutes to make it completely soggy.",
      "Peel off all the crispy batter first and only eat the inner seafood/vegetables.",
      "Pour a generous amount of mayonnaise mixed with ketchup over it."
    ],
    "correctIndex": 0,
    "explanation": "サクサクの軽い食感を保つため、職人は「塩」で食べることを推奨することが多いです。つゆで食べる場合は大根おろしを天つゆに溶かします。",
    "explanationEn": "To maintain crispiness, chefs often recommend high-quality salt. If using broth, dissolve grated radish in tentsuyu and dip lightly."
  },
  "otoshi": {
    "question": "居酒屋の会計に含まれる「お通し（おとうし）」とは何ですか？",
    "questionEn": "What is 'Otoshi' included in your Japanese Izakaya bill?",
    "options": [
      "席料（テーブルチャージ）を兼ねた、最初に自動的に提供される小さな料理",
      "店員に渡す特別なチップ（心付け）の別名",
      "トイレを借りるために支払わなければならない特別な入場料",
      "お酒を一気飲みした人に贈られるお祝いのボーナス"
    ],
    "optionsEn": [
      "A small appetizer automatically served first, serving as a mandatory table cover charge.",
      "A special name for voluntary tipping given directly to your waiter.",
      "An entry fee required to utilize the restroom inside the facility.",
      "A celebratory bonus given to customers who chug their alcoholic drinks."
    ],
    "correctIndex": 0,
    "explanation": "お通し（Otoshi）は日本の居酒屋独自の席料（テーブルチャージ）で、300円〜500円程度で自動的におつまみが出てくる仕組みです。",
    "explanationEn": "Otoshi is a unique Japanese pub table charge (usually 300-500 yen). Refusing it is generally not accepted as it is part of the seating cost."
  },
  "nomihoudai": {
    "question": "居酒屋の「飲み放題（のみほうだい）」で最も一般的なマナー・ルールはどれですか？",
    "questionEn": "What is the most common etiquette rule during a 'Nomihoudai' (All-You-Can-Drink) session?",
    "options": [
      "「グラス交換制（現在のグラスを空にしてから次を注文する）」のルールを守る",
      "一度に10杯以上のジョッキをテーブルに並べておく",
      "余ったお酒を水筒に入れて家に持ち帰る",
      "飲み放題の時間内は、店内のすべてのおつまみも無料になる"
    ],
    "optionsEn": [
      "Observe the 'glass exchange' rule: finish your current drink before ordering the next.",
      "Order over 10 mugs at once to line up and occupy your table.",
      "Pour leftover beers into a personal flask to take home.",
      "During the session, all food appetizers also automatically become free of charge."
    ],
    "correctIndex": 0,
    "explanation": "飲み放題はマナーとして「グラス交換制」が基本です。飲み残しを防ぐため、今のグラスが空になってから次のドリンクを注文しましょう。",
    "explanationEn": "Nomihoudai strictly expects a one-in, one-out 'glass exchange' logic. Always empty your cup before requesting your next beverage to prevent waste."
  },
  "toast": {
    "question": "上司や取引先、目上の人と乾杯（かんぱい）する際、日本の礼儀正しいマナーはどれですか？",
    "questionEn": "When clinking glasses with bosses, seniors, or clients in Japan, what is the polite etiquette?",
    "options": [
      "自分のグラスのフチが、相手のフチよりも少し「低い位置」になるように合わせる",
      "相手のグラスを強く叩いて叩き割るように乾杯する",
      "グラスの最も高い位置を上から押し潰すように乾杯する",
      "乾杯の瞬間に、大声で「お前の負けだ！」と叫ぶ"
    ],
    "optionsEn": [
      "Align your glass rim slightly lower than the senior's glass rim.",
      "Strike their glass hard as if trying to shatter it to show excitement.",
      "Clink by forcefully smashing down onto the top rim of their glass.",
      "Shout 'You lose!' at the top of your lungs at the moment of clinking."
    ],
    "correctIndex": 0,
    "explanation": "目上の人と乾杯する際は、自分のグラスのフチを相手より少し下げて合わせるのが敬意と謙虚さを表す美しいマナーです。",
    "explanationEn": "To display genuine humility and high respect, clink your glass so its rim sits slightly below the rim of your senior's cup."
  },
  "no-tip": {
    "question": "日本のレストランで素晴らしいサービスを受けて感動した場合、チップ（Tip）はどうすべきですか？",
    "questionEn": "If you are deeply touched by outstanding service at a Japanese restaurant, what should you do about a tip?",
    "options": [
      "日本にはチップの習慣が一切ないため、代金通りに支払い、笑顔で感謝を伝える",
      "テーブルの上に現金を山積みにして立ち去る",
      "店員のポケットに無理やり現金をねじ込む",
      "マネージャーを呼び出し、ボーナスとして個人的に小切手を切る"
    ],
    "optionsEn": [
      "Japan has a strict no-tipping culture. Pay exactly what is on the bill and express verbal thanks.",
      "Leave a stack of cash bills sitting openly on the table and walk away.",
      "Forcefully stuff paper bills directly into the waiter's apron pocket.",
      "Summon the general manager and write a personal check as an individual bonus."
    ],
    "correctIndex": 0,
    "explanation": "日本はチップ不要社会です。お金を置くと忘れ物と間違えて店員が追いかけてくるため、代わりに「ごちそうさまでした！」と声をかけましょう。",
    "explanationEn": "Tipping is non-existent in Japan. Leaving cash confuses staff, who will run after you thinking you forgot change. Say 'Gochisōsama!' instead."
  },
  "bill": {
    "question": "お会計（清算）をお願いしたいとき、店員へかける最もスマートなフレーズはどれですか？",
    "questionEn": "When you want to request your bill, what is the smartest phrase to say to restaurant staff?",
    "options": [
      "「すみません、お会計をお願いします。」",
      "「おい！これ全部無料にしろ！」",
      "「チェックインの手続きをしてください。」",
      "「お箸をもう1膳持ってきてください。」"
    ],
    "optionsEn": [
      "\"Sumimasen, okaikei o onegai shimasu.\" (Excuse me, bill please.)",
      "\"Oi! Kore zenbu muryō ni shiro!\" (Hey! Make all of this free!)",
      "\"Chekku-in no tetsuzuki o shite kudasai.\" (Please process my check-in.)",
      "\"Ohashi o mō ichizen motte kite kudasai.\" (Please bring another pair of chopsticks.)"
    ],
    "correctIndex": 0,
    "explanation": "「お会計（Okaikei）」または「お勘定（Okanjō）」をお願いしますと伝えます。テーブルに置かれた伝票を持ってレジで払うケースが多いです。",
    "explanationEn": "Use 'Okaikei onegai shimasu'. Take the paper order slip from your table to the register near the entrance to settle the payment."
  },
  "itadakimasu": {
    "question": "食事を始める直前、胸の前で手を合わせて感謝を表す挨拶フレーズはどれですか？",
    "questionEn": "Right before eating, what is the crucial gratitude greeting said with clasped hands?",
    "options": [
      "「いただきます」",
      "「ごちそうさまでした」",
      "「いってらっしゃい」",
      "「お邪魔します」"
    ],
    "optionsEn": [
      "\"Itadakimasu\" (I humbly receive.)",
      "\"Gochisōsama deshita\" (Thank you for the feast.)",
      "\"Itterasshai\" (Have a safe trip.)",
      "\"Ojamashimasu\" (Excuse me for intruding.)"
    ],
    "correctIndex": 0,
    "explanation": "食べる前は「いただきます」、食べ終えた後は「ごちそうさまでした」と手を合わせます。食材の「命をもらう」感謝が込められています。",
    "explanationEn": "Say 'Itadakimasu' before touching food to honor the ingredients' life. Conclude with 'Gochisōsama deshita' to honor the cook's efforts."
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

async function generateAll() {
    console.log('🦅 Starting Dining & Restaurant Manners SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_dining.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Dining data file at src/data/seo_vocab_dining.js');
        return 0;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_DINING;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#e74c3c'; // Sushi Red default

        const quiz = DINING_QUIZZES[slug] || {
            question: "日本のお寿司の正しい食べ方は？",
            questionEn: "What is the correct way to eat sushi in Japan?",
            options: ["手で食べる", "ナイフで切る", "水に浸す", "一口で食べない"],
            optionsEn: ["Eat with hands/chopsticks", "Cut with knife", "Dip in water", "Do not eat in one bite"],
            correctIndex: 0,
            explanation: "お寿司は手でも箸でも、崩れないように綺麗に食べるのがスマートなマナーです。",
            explanationEn: "Eating with clean hands or chopsticks cleanly is the correct way to enjoy sushi."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `日本の飲食店マナー「${wordRaw}」の意味と実用会話例文 | ${nameRaw} | Eagle Online`,
                description: `日本食レストラン、寿司カウンター、ラーメン店での「${wordRaw}」の正しいマナー、知っておくべき文化的ルール、スマートな注文フレーズを徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japanese Dining Etiquette "${wordRaw}" Meaning, Customs & Phrases | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese restaurant custom "${wordRaw}". Copy to clipboard, detailed English explanation, cultural hacks, and natural conversation examples for eating in Japan.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/dining/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the Japanese dining custom "${wordRaw}"?` : `飲食店マナー「${wordRaw}」の意味は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the cultural background of "${wordRaw}" in Japan?` : `「${wordRaw}」の文化的背景やマナーは何ですか？`,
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
                "name": `Japanese Dining & Etiquette: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Beginner / Intermediate Practical Japanese",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Dining Manners, Table Customs & Phrases" : "日本の飲食店でのマナー・スマートな清算・お寿司やラーメンの食べ方",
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
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #230805 0%, #030100 100%);
            color: #f1f2f6;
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
            text-shadow: 0 0 25px rgba(231, 76, 60, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #200403 100%);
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
            box-shadow: 0 6px 20px rgba(231, 76, 60, 0.25);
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

        /* CVR Funnel Elements CSS */
        .cvr-floating-banner {
            position: fixed;
            bottom: 24px;
            left: 24px;
            right: 24px;
            background: rgba(15, 4, 3, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #200403 100%);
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
            box-shadow: 0 6px 20px rgba(231, 76, 60, 0.3);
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
            🍣 ${isEn ? `Dining Guide / ${item.category}` : `飲食店マナー / ${item.category}`}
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Restaurant Quiz' : '1問限定！和食・レストランマナークイズ'}</h2>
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
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, ${color} 0%, #200403 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
                    🚀 ${isEn ? 'Join App for Free & Play More' : 'アプリを無料で始めてもっとクイズを解く 🚀'}
                </a>
            </div>
        </div>
 
        <!-- Internal loops linking -->
        <div style="margin-top: 40px;">
            <h3 style="font-size: 1.1rem; font-weight: 900; color: #fff; margin: 0 0 16px 0; letter-spacing: -0.2px;">
                🔗 ${isEn ? 'Japanese of the Day' : 'おすすめの関連学習群（横断SEOリンク）'}
            </h3>
            <div class="cross-links-grid">
                ${crossLinksHtml}
            </div>
        </div>
    </div>
 
    <!-- CVR Floating Banner -->
    <div class="cvr-floating-banner" id="floating-banner">
        <div class="banner-avatar">🍣</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Master Japanese Dining Etiquette! 🍣' : '日本の絶品グルメとマナーをマスター！ 🍣'}</div>
            <div class="banner-text">${isEn ? 'Learn table manners for sushi, ramen, and bars with Haruka-bucho!' : 'お寿司・ラーメンの食べ方から居酒屋でのスマートな注文まで一挙に体験しよう！'}</div>
        </div>
        <a href="${OFFICIAL_DOMAIN}/" class="banner-cta-btn">
            ${isEn ? 'Try App Free' : '無料でクイズを解く'}
        </a>
    </div>
 
    <!-- Copy Toast notification -->
    <div class="toast-notification" id="toast-notify">
        <span>✨</span> <span>${isEn ? 'Copied to Clipboard!' : 'コピーしました！'}</span>
    </div>
 
    <!-- Interactive JS for Copy & Quiz -->
    <script>
        function copyOnomato() {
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
 
        const quizCorrectIndex = ${quiz.correctIndex};
        const explanationJa = "${(quiz.explanation || '').replace(/"/g, '\\"')}";
        const explanationEn = "${(quiz.explanationEn || '').replace(/"/g, '\\"')}";
 
        function checkAnswer(selectedIndex) {
            const btns = document.querySelectorAll('.quiz-option-btn');
            const feedback = document.getElementById('quiz-feedback');
            const icon = document.getElementById('feedback-icon');
            const title = document.getElementById('feedback-title');
            const explanation = document.getElementById('feedback-explanation');
            
            btns.forEach((btn, idx) => {
                btn.disabled = true;
                if (idx === quizCorrectIndex) {
                    btn.classList.add('correct');
                }
                if (idx === selectedIndex && selectedIndex !== quizCorrectIndex) {
                    btn.classList.add('incorrect');
                }
            });
            
            const isCorrect = (selectedIndex === quizCorrectIndex);
            if (isCorrect) {
                icon.innerText = '⭕';
                title.innerText = "${isEn ? 'Correct! Fantastic Job!' : '正解です！大成功！'}";
                title.style.color = '#2ecc71';
            } else {
                icon.innerText = '❌';
                title.innerText = "${isEn ? 'Incorrect!' : '不正解です！'}";
                title.style.color = '#e74c3c';
            }
            
            explanation.innerText = ${isEn} ? explanationEn : explanationJa;
            feedback.style.display = 'block';
            
            if ('vibrate' in navigator) {
                navigator.vibrate(isCorrect ? [40, 40, 40] : 100);
            }
        }
 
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
 
    <div class="footer">
        © 2026 Project Eagle. Empowering Japanese Learners Worldwide. All rights reserved.
    </div>
 
</body>
</html>`;

            ensureDirectoryExistence(fullOutputPath);
            fs.writeFileSync(fullOutputPath, html, 'utf8');
            totalGenerated++;
        }

        const jsonPath = path.join(PUBLIC_DIR, `guide/dining-data/${slug}.json`);
        ensureDirectoryExistence(jsonPath);
        fs.writeFileSync(jsonPath, JSON.stringify(item, null, 2), 'utf8');
    }

    console.log(`🎉 Generated ${totalGenerated} static Dining guide HTML files!`);
    return totalGenerated;
}

generateAll().catch(e => {
    console.error('Error in static dining generator:', e);
    process.exit(1);
});
