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

// 12 Bilingual High-Quality Quizzes for Convenience Store & Daily Life Hacks
const CONVENIENCE_QUIZZES = {
  "bag": {
    "question": "日本のコンビニでレジ袋が必要な場合、一般的にどのように店員に伝えますか？",
    "questionEn": "When you need a plastic shopping bag at a Japanese convenience store, how do you usually request it?",
    "options": [
      "「袋を1枚お願いします。」",
      "「袋はいりません。」",
      "「マイバッグを持っています。」",
      "「手で持っていきます。」"
    ],
    "optionsEn": [
      "\"Fukuro o ichimai onegai shimasu.\" (One bag, please.)",
      "\"Fukuro wa irimasen.\" (I don't need a bag.)",
      "\"Mai baggu o motte imasu.\" (I have my own bag.)",
      "\"Te de motte ikimasu.\" (I will carry it by hand.)"
    ],
    "correctIndex": 0,
    "explanation": "袋が必要な場合は「袋を1枚お願いします（Fukuro o ichimai onegai shimasu）」と伝えます。2020年以降有料化されているため、サイズや枚数を指定するとスムーズです。",
    "explanationEn": "To request a shopping bag, say 'Fukuro o ichimai onegai shimasu' (One bag, please). Since plastic bags cost a few yen in Japan, specifying the quantity is helpful."
  },
  "heating": {
    "question": "お弁当などを会計する際、店員から「温めますか？」と聞かれたら、どう答えますか？",
    "questionEn": "When the cashier asks 'Atatame masu ka?' (Would you like this heated up?) for your bento, how do you answer if you want it hot?",
    "options": [
      "「いいえ、冷たいままでいいです。」",
      "「はい、温めてください。」",
      "「レジ袋をお願いします。」",
      "「お箸はいりません。」"
    ],
    "optionsEn": [
      "\"Ie, tsumetai mama de ii desu.\" (No, cold is fine.)",
      "\"Hai, atatame te kudasai.\" (Yes, please heat it up.)",
      "\"Rejibukuro o onegai shimasu.\" (Plastic bag, please.)",
      "\"Ohashi wa irimasen.\" (I don't need chopsticks.)"
    ],
    "correctIndex": 1,
    "explanation": "温めてほしい場合は「はい、温めてください（Hai, atatame te kudasai）」と答えます。店員が業務用の高出力電子レンジで数十秒でアツアツにしてくれます。",
    "explanationEn": "To have it heated, answer 'Hai, atatame te kudasai' (Yes, please heat it up). The clerk will microwave it using an industrial high-power microwave within seconds."
  },
  "atm": {
    "question": "日本のコンビニにある「国際ATM」で、外国人旅行者にとって最も便利な機能はどれですか？",
    "questionEn": "What is the most useful feature of 'International ATMs' inside Japanese convenience stores for foreign tourists?",
    "options": [
      "海外で発行されたカードを使い、日本円の現金を引き出せる機能",
      "英語の小説を購入できる機能",
      "外貨（米ドルなど）を直接コインに両替する機能",
      "海外に手紙を直接送る機能"
    ],
    "optionsEn": [
      "The ability to withdraw Japanese Yen cash using foreign-issued credit/debit cards",
      "The ability to purchase English novel books",
      "The ability to exchange foreign currencies directly into Japanese coins",
      "The ability to send letters overseas directly"
    ],
    "correctIndex": 0,
    "explanation": "セブン銀行やローソン銀行などのコンビニATMは、海外発行カードに対応しており、日本円の現金を24時間いつでも手数料安価で引き出すことができます。",
    "explanationEn": "ATMs in major convenience store chains (like Seven Bank) support foreign-issued debit and credit cards, making it incredibly easy to withdraw Japanese Yen cash 24/7."
  },
  "hot-snack": {
    "word": "Hot Snack",
    "question": "「ファミチキ」や「からあげクン」などの美味しいホットスナックは、店内のどこに置かれていますか？",
    "questionEn": "Where are popular and delicious hot snacks (such as Famichiki or Karaage-kun) stored inside the store?",
    "options": [
      "レジのすぐ横にある温められたガラスケースの中",
      "店舗の外にある自動販売機の中",
      "冷凍食品コーナーのガラス扉の奥",
      "雑誌コーナーの近くの棚"
    ],
    "optionsEn": [
      "Inside the heated glass display case right next to the cash register counter",
      "Inside vending machines located outside the convenience store",
      "Behind the glass doors of the frozen food section",
      "On the display shelves near the magazine corner"
    ],
    "correctIndex": 0,
    "explanation": "ホットスナックはレジカウンター横の温かい専用ガラスケースに入っています。自分で手にとるのではなく、レジで店員に指名して注文します。",
    "explanationEn": "Hot snacks are displayed in a heated glass case next to the cash registers. You cannot pick them up yourself; you must order them directly from the clerk."
  },
  "vending-machine": {
    "question": "日本の自動販売機で、青いラベル（つめたい）と赤いラベル（あたたかい）が並んでいる場合、赤は何を意味しますか？",
    "questionEn": "On Japanese beverage vending machines displaying blue labels (Tsumetai) and red labels (Atatame), what does red represent?",
    "options": [
      "炭酸が入っている飲み物",
      "温かい飲み物（ホットドリンク）",
      "辛い味わいのジュース",
      "アルコールが入っているお酒"
    ],
    "optionsEn": [
      "Carbonated drinks",
      "Warm/Hot beverages",
      "Spicy flavored juices",
      "Alcoholic beverages"
    ],
    "correctIndex": 1,
    "explanation": "赤色は「あたたかい（Hot）」飲み物を表します。缶コーヒーやお茶、コンポタージュなどが温かい状態で提供されます。青色は「つめたい（Cold）」です。",
    "explanationEn": "Red labels indicate 'Atatame' or 'Warm' beverages, dispensing hot canned coffee, tea, or even creamy corn soup. Blue labels denote ice-cold drinks."
  },
  "trash-sorting": {
    "question": "日本の街中や自販機横にある「分別ゴミ箱」で、ペットボトルや空き缶以外の一般ごみを捨てるのはマナーとしてどうですか？",
    "questionEn": "Is it considered acceptable etiquette to throw general household trash into sorted recycle bins (for plastic bottles/cans) next to vending machines?",
    "options": [
      "分別を無視したゴミ捨てはマナー違反であり、リサイクルを妨げるため避けるべき",
      "ゴミ箱が空いていれば、何でも捨てて大丈夫",
      "ペットボトルと缶は燃えるゴミと一緒に捨ててよい",
      "外にあるゴミ箱には全て家のごみを捨てるべきである"
    ],
    "optionsEn": [
      "It is a serious breach of etiquette, obstructing recycling, and must be strictly avoided",
      "As long as the bin has space, you can discard anything",
      "It is completely fine to mix plastic bottles and cans with burnable food waste",
      "You should dispose of all your personal household garbage in public street bins"
    ],
    "correctIndex": 0,
    "explanation": "自販機横のゴミ箱は「ボトル・缶専用（リサイクル用）」です。家庭のゴミや一般ゴミを捨てるのはルール違反であり、環境美化と分別のマナーを守る必要があります。",
    "explanationEn": "Bins next to vending machines are strictly for empty bottles and cans to be recycled. Dumping household or generic waste is illegal and damages community hygiene."
  },
  "delivery": {
    "question": "日本のコンビニから荷物やスーツケースを次の宿泊先へ送るサービスを何と呼びますか？",
    "questionEn": "What is the name of the service where you can ship luggage or parcels directly from a convenience store to your next destination?",
    "options": [
      "「イートイン」",
      "「宅急便（宅配便）」",
      "「スマートコピー」",
      "「セルフキャッシュ」"
    ],
    "optionsEn": [
      "\"Eat-in\" (Ītoin)",
      "\"Takkyūbin / Takuhaibin\" (Home Delivery Service)",
      "\"Smart Copy\" (Maruchikopī)",
      "\"Self Cash\" (Serufu Kyasshu)"
    ],
    "correctIndex": 1,
    "explanation": "「宅急便」や「宅配便」と呼ばれます。コンビニのレジで発送伝票をもらい、宛先を記入して支払いを済ませれば、スーツケースなどの重い荷物を手軽に送ることができます。",
    "explanationEn": "It is called 'Takkyūbin' or 'Takuhaibin' (home/hotel delivery). Ask the cashier for a shipping form, fill in the address, and you can ship heavy luggage seamlessly."
  },
  "copy-machine": {
    "question": "コンビニの「マルチコピー機」を使って、観光チケット以外にスマホから印刷できる代表的なデータは何ですか？",
    "questionEn": "What common data can you print from your smartphone using a convenience store's 'Multi-copy Machine'?",
    "options": [
      "PDFドキュメントや写真（JPEGなど）",
      "Youtubeの動画ファイル（MP4）",
      "お気に入りの音楽（MP3）",
      "スマートフォンのゲームアプリ"
    ],
    "optionsEn": [
      "PDF documents or photos (such as JPEG files)",
      "YouTube video clips (MP4 format)",
      "Your favorite music tracks (MP3 files)",
      "Mobile smartphone game applications"
    ],
    "correctIndex": 0,
    "explanation": "マルチコピー機は、Wi-Fiや専用アプリを介して、スマホ内のPDFファイルや撮影した写真（JPEG）を極めて高画質で即座に印刷することができます。",
    "explanationEn": "Using Wi-Fi or dedicated print apps, you can easily print PDF boarding passes, documents, or high-quality photos (JPEG) directly from your mobile device."
  },
  "umbrella-holder": {
    "question": "雨の日に日本の店舗に入る際、傘の扱いについて最も推奨されるマナーはどれですか？",
    "questionEn": "When entering a shop or store in Japan on a rainy day, which umbrella practice is highly recommended?",
    "options": [
      "入口の傘立てを使用するか、配布されているビニール製の傘袋に入れて店内の床を濡らさないようにする",
      "傘を閉じた後、濡れた状態のまま床に置いて店に入る",
      "濡れた傘を店内で激しく振り回して水を飛ばす",
      "他人の高価な傘を自分のビニール傘とこっそり交換して持ち去る"
    ],
    "optionsEn": [
      "Use the umbrella stands at the entrance or place it in the provided plastic sleeves to keep store floors dry",
      "Leave your dripping wet umbrella directly on the dry indoor floor without packing it",
      "Vigorously shake the wet umbrella inside the aisles to get rid of water droplets",
      "Secretly swap your cheap clear vinyl umbrella with someone else's expensive umbrella"
    ],
    "correctIndex": 0,
    "explanation": "濡れた傘は店内の床を滑りやすくするため、入口の傘立てに置くか、用意されている傘袋（Umbrella Sleeve）に包んで持ち歩くのがマナーです。ビニール傘の紛失・間違いにも注意しましょう。",
    "explanationEn": "To keep shared floors dry and safe, place your umbrella in the outdoor stand or slide it into the provided plastic umbrella bags upon entering the building."
  },
  "night-convenience": {
    "question": "日本のコンビニの多くが24時間営業であり、深夜でも明るく安全な「治安インフラ」として機能している理由は？",
    "questionEn": "Why are Japanese convenience stores considered active 'safety stations' even late at night?",
    "options": [
      "防犯カメラが多数設置されており、警察の緊急ホットラインや一時避難所としての機能（セーフティステーション活動）があるため",
      "深夜は泥棒が入店することが法律で禁止されているから",
      "夜間の店員は全員プロのSPや武闘家であるから",
      "夜間はすべての商品が無料になり、争いが起きないから"
    ],
    "optionsEn": [
      "They are heavily monitored by cameras, linked directly with local police, and function as emergency safe havens for individuals in distress",
      "Because robbers are legally banned from entering commercial stores after midnight",
      "Because store clerks working night shifts are professional bodyguards or martial artists",
      "Because all items become free after midnight, eliminating any source of conflict"
    ],
    "correctIndex": 0,
    "explanation": "日本のコンビニは「セーフティステーション（SS）」としての防犯協定を結んでおり、深夜に不審者に追われた人やトラブルに遭った人を保護し、即座に警察に通報できるシステムが機能しています。",
    "explanationEn": "Under the 'Safety Station' campaign, 24/7 stores cooperate with police to provide temporary sanctuary and summon immediate assistance for anyone in distress or facing danger."
  },
  "point-card": {
    "question": "会計時に「ポイントカードはお持ちですか？」と聞かれ、持っていない場合のスマートな返答はどれですか？",
    "questionEn": "When asked 'Pointo kādo wa omochi desu ka?' (Do you have a point card?) at checkout, how do you politely say you don't have one?",
    "options": [
      "「いいえ、持っていません。大丈夫です。」",
      "「はい、クレジットカードで払います。」",
      "「これにチャージしてください。」",
      "「ポイントを今すぐ現金にしてください。」"
    ],
    "optionsEn": [
      "\"Ie, motte imasen. Daijōbu desu.\" (No, I don't have one. It's okay.)",
      "\"Hai, kurejitto kādo de haraimasu.\" (Yes, I'll pay by credit card.)",
      "\"Kore ni chāji shite kudasai.\" (Please top up this card.)",
      "\"Pointo o ima sugu genkin ni shite kudasai.\" (Cash out my points immediately.)"
    ],
    "correctIndex": 0,
    "explanation": "ポイントカードがない場合は「いいえ、持っていません（Ie, motte imasen）」や「ないです」と穏やかに答えるだけで十分です。店員もすぐに次の会計処理に進みます。",
    "explanationEn": "If you don't collect rewards, simply say 'Ie, motte imasen' (No, I don't have one). This lets the clerk bypass the prompt and proceed with your bill."
  },
  "eat-in": {
    "question": "コンビニの「イートイン（店内の飲食コーナー）」を利用して食事をする場合、持ち帰りと比べて税率はどうなりますか？",
    "questionEn": "When you choose to eat your purchased items inside the convenience store's 'Eat-in' dining space, how does the consumption tax change?",
    "options": [
      "外食扱いとなり、消費税が10%に増税される（テイクアウトは8%）",
      "特別割引となり、消費税が5%に減税される",
      "消費税が完全無料（0%）になる",
      "税率は全く変わらず8%のままである"
    ],
    "optionsEn": [
      "It is categorized as dining out, raising the tax rate to 10% (takeout is kept at 8%)",
      "You receive an in-store discount, lowering the tax to 5%",
      "The purchase becomes entirely tax-free (0% tax rate)",
      "The tax remains completely unchanged at 8%"
    ],
    "correctIndex": 0,
    "explanation": "2019年の増税以降、持ち帰りは「軽減税率」が適用されて8%ですが、店内のイートインで飲食する場合は「外食」扱いとなり10%の消費税がかかります。自己申告が必要です。",
    "explanationEn": "Under Japan's dual-tax system, takeout is taxed at 8%, whereas using the eat-in dining space is treated as eating out and subject to 10% tax. You are expected to notify cashiers beforehand."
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
    console.log('🦅 Starting Convenience Store SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_convenience.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Convenience data file at src/data/seo_vocab_convenience.js');
        return;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_CONVENIENCE;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#00b894'; // Family Green default

        const quiz = CONVENIENCE_QUIZZES[slug] || {
            question: "日本のコンビニに関する正しいマナーは？",
            questionEn: "What is the correct convenience store etiquette in Japan?",
            options: ["店員に挨拶する", "走り回る", "大声を出す", "商品を持ったまま外へ出る"],
            optionsEn: ["Greet staff", "Run around", "Shout out loud", "Leave with items without paying"],
            correctIndex: 0,
            explanation: "支払いを済ませて、周囲の顧客への配慮をもって利用するのが正しいマナーです。",
            explanationEn: "Paying first and being considerate of others is the correct way to utilize convenience stores."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `日本のコンビニ用語「${wordRaw}」の意味と実用会話例文 | ${nameRaw} | Eagle Online`,
                description: `日本のコンビニ・自動販売機での「${wordRaw}」の正しい使い方、文化的背景、知っておくべきマナー、実践対話フレーズ（日本語・英語・発音付き）を徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japanese Convenience Store "${wordRaw}" Meaning, Phrases & Etiquette | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese convenience store and vending machine phrase "${wordRaw}". Copy to clipboard, detailed English explanation, cultural hacks, and natural conversation examples.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/convenience/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What does the Japanese convenience phrase "${wordRaw}" mean?` : `コンビニ・生活ハック用語「${wordRaw}」の意味は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `How do you use "${wordRaw}" at a Japanese convenience store?` : `「${wordRaw}」はコンビニ店舗内でどのように使いますか？`,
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
                "name": `Japanese Convenience & Life Hacks: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Beginner / Intermediate Practical Japanese",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Convenience Store Etiquette, Daily Hacks & Phrases" : "日本のコンビニのやり取り・自動販売機の使い方・生活マナー",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/convenience/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/convenience/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/convenience/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/convenience/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/convenience/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #0d1e15 0%, #030805 100%);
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
            text-shadow: 0 0 25px rgba(0, 184, 148, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #032014 100%);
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
            box-shadow: 0 6px 20px rgba(0, 184, 148, 0.25);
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
            background: linear-gradient(135deg, #05140d 0%, #010805 100%);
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
            background: rgba(4, 15, 10, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #032014 100%);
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
            box-shadow: 0 6px 20px rgba(0, 184, 148, 0.3);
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
            🏪 ${isEn ? `Japan Convenience / ${item.category}` : `コンビニ・日常ハック / ${item.category}`}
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
                📋 <span>${isEn ? 'Copy Practical Words' : 'コピペ用にコピーする'}</span>
            </button>
        </div>
 
        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">📖 ${isEn ? 'Meaning & Background' : '感覚的な意味と解説'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>
 
        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">💡 ${isEn ? 'Cultural Context' : '文化的背景・豆知識'}</h2>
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Daily Life Quiz' : '1問限定！コンビニ＆生活クイズ'}</h2>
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
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, ${color} 0%, #032014 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
                    🚀 ${isEn ? 'Join App for Free & Play More' : 'アプリを無料で始めてもっとクイズを解く 🚀'}
                </a>
            </div>
        </div>
 
        <!-- Internal loops linking -->
        <div style="margin-top: 40px;">
            <h3 style="font-size: 1.1rem; font-weight: 900; color: #fff; margin: 0 0 16px 0; letter-spacing: -0.2px;">
                🔗 ${isEn ? 'Master More Japanese Essentials' : '日本語 of the Day'}
            </h3>
            <div class="cross-links-grid">
                ${crossLinksHtml}
            </div>
        </div>
    </div>
 
    <!-- CVR Floating Banner -->
    <div class="cvr-floating-banner" id="floating-banner">
        <div class="banner-avatar">🏪</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Master Everyday Life with Haruka! 🏪' : 'ハルカ部長とコンビニサバイバル！ 🏪'}</div>
            <div class="banner-text">${isEn ? 'Learn useful store conversations through interactive quizzes and immersive stories!' : '温めますか？レジ袋はいりますか？日本のコンビニでの対話を完璧にマスターしよう！'}</div>
        </div>
        <a href="${OFFICIAL_DOMAIN}/" class="banner-cta-btn">
            ${isEn ? 'Play Quizzes' : 'クイズを解く'}
        </a>
    </div>

    <!-- Copy Toast notification -->
    <div class="toast-notification" id="toast-notify">
        <span>✨</span> <span>${isEn ? 'Copied successfully!' : 'コピーしました！'}</span>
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
 
    console.log(`🎉 Generated ${totalGenerated} static convenience store guide HTML files!`);
}
 
generateAll().catch(err => {
    console.error('❌ Error during convenience pages generation:', err);
});
