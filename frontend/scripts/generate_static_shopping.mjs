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

// 12 Bilingual High-Quality Quizzes for Shopping, Duty-Free & Store Interactions
const SHOPPING_QUIZZES = {
  "tax-free": {
    "question": "日本で免税（Tax-Free）手続きを行う際、必ず店舗レジで提示する必要がある本人の書類はどれですか？",
    "questionEn": "Which document must you present at checkout to complete a duty-free purchase in Japan?",
    "options": [
      "パスポート（旅券）",
      "自国の運転免許証",
      "ホテルのルームキー",
      "お店のポイントカード"
    ],
    "optionsEn": [
      "Your Passport (with landing permission visa)",
      "Your domestic driver's license",
      "Your hotel room card key",
      "The store's reward loyalty card"
    ],
    "correctIndex": 0,
    "explanation": "免税の対象は「非居住者（日本入国6ヶ月未満の外国人など）」に限られるため、入国スタンプ/QRコードが付いたパスポートの提示が法的に必須となります。コピーは不可です。",
    "explanationEn": "To receive a tax exemption, presenting your physical Passport is legally required to prove temporary visitor status (under 6 months). Photocopies are not accepted."
  },
  "fitting-room": {
    "question": "日本の衣料品店で試着室を利用する際、化粧をしている女性に強く求められる日本独自のマナーはどれですか？",
    "questionEn": "When using a fitting room in a Japanese clothing boutique, what unique etiquette is highly expected of make-up wearing shoppers?",
    "options": [
      "提供される不織布の「フェイスカバー」を頭から被り、洋服にメイクがつかないようにする",
      "試着をする前に、メイクをメイク落としで完全に拭き取る",
      "試着室のカーテンや扉を大きく開けたまま衣服を着替える",
      "試着室の床にある畳の上にスニーカーを履いたまま土足で上がる"
    ],
    "optionsEn": [
      "Cover your face with the provided non-woven paper 'Face Cover' to prevent makeup stains on clothes",
      "Completely wipe off all your makeup with a cleanser before trying on garments",
      "Leave the fitting room curtain or door wide open while changing your clothes",
      "Step onto the wooden or tatami fitting room platform with your outdoor sneakers on"
    ],
    "correctIndex": 0,
    "explanation": "試着室には白い「フェイスカバー」が置かれています。被ることで、服を着脱する際にファンデーションや口紅が襟元に付着して商品が汚れるのを防ぎます。",
    "explanationEn": "Stores provide paper hoods called 'Face Covers' to slide over your head. This protects delicate fabrics from foundation or lipstick stains while slipping clothes on and off."
  },
  "made-in-japan": {
    "question": "「日本製（Made in Japan）」の製品が、世界中の観光客から最高級の買い物ターゲットとして絶大な人気を集めている主な理由は？",
    "questionEn": "Why do 'Made in Japan' products consistently attract massive popularity among global travelers?",
    "options": [
      "圧倒的に耐久性が高く、職人芸による精密な技術と徹底した品質管理が行われているため",
      "世界で最も低価格で投げ売りされているから",
      "すべての製品に本物の純金箔が貼り付けられているから",
      "宇宙ステーション内で特殊開発されているから"
    ],
    "optionsEn": [
      "They feature legendary durability, precision engineering by artisans, and flawless quality control standards",
      "They are sold at the absolute cheapest bargain basement prices globally",
      "Every single product is layered with real gold leaf by standard mandate",
      "They are specially developed inside the International Space Station"
    ],
    "correctIndex": 0,
    "explanation": "「日本製」は高い技術力と厳しい品質管理を象徴する世界ブランドです。包丁やカメラ、時計、文房具など、長く使えて壊れない信頼性が高く評価されています。",
    "explanationEn": "'Made in Japan' is a global mark of trust, praised for precise craftsmanship and relentless quality control. Japanese knives, stationary, and electronics offer amazing longevity."
  },
  "expiry-date": {
    "question": "お土産用のクッキーや和菓子を購入する際、最も美味しく食べられる期限を示す表記はどれですか？",
    "questionEn": "Which term indicates the best-before limit when buying cookies or traditional sweets as souvenirs?",
    "options": [
      "「賞味期限」",
      "「消費期限」",
      "「製造年月日」",
      "「販売開始日」"
    ],
    "optionsEn": [
      "\"Shōmi Kigen\" (Best-Before / Expiration Date)",
      "\"Shōhi Kigen\" (Use-by Date for perishables)",
      "\"Seizō Nen-gappi\" (Date of manufacture)",
      "\"Hambai Kaishi-bi\" (Initial release date)"
    ],
    "correctIndex": 0,
    "explanation": "スナックや和菓子などの比較的長持ちする食品には「賞味期限（Shōmi Kigen）」が記載されます。生魚や弁当などの腐りやすい食品には「消費期限（Shōhi Kigen）」が使われます。",
    "explanationEn": "'Shōmi Kigen' indicates the best-before date for non-perishable goods (sweets, canned foods). 'Shōhi Kigen' represents the strict use-by safety date for perishables like bento or raw sushi."
  },
  "discount": {
    "question": "デパ地下やスーパーで、売れ残りのお弁当に「半額」などの割引シールが貼られるお得な時間帯は主にいつ頃ですか？",
    "questionEn": "At what time of day do department store food halls (Depachika) start applying legendary 'Half-Price' discount stickers on unsold bento boxes?",
    "options": [
      "店舗が閉店する前の数時間（夕方から夜の時間帯）",
      "開店直後の早朝（朝7時から8時の間）",
      "オフィス街の昼休み（12時から13時のランチタイム）",
      "深夜3時頃の完全閉店中"
    ],
    "optionsEn": [
      "A few hours before store closure (typically late afternoon to evening)",
      "Early morning right after opening (between 7:00 AM and 8:00 AM)",
      "Peak lunchtime during office hours (between 12:00 PM and 1:00 PM)",
      "In the middle of the night around 3:00 AM when closed"
    ],
    "correctIndex": 0,
    "explanation": "閉店が近づくと、店員が惣菜や弁当に「3割引」「半額」などのシールを貼るセールタイムが始まります。新鮮な高級食材や寿司が非常にお得に購入できる狙い目の時間帯です。",
    "explanationEn": "As closing time approaches, staff apply 'Hangaku' (Half-Price) or percentage discount stickers to clear fresh stock, providing an amazing opportunity to enjoy high-quality sushi and side dishes."
  },
  "gift-wrap": {
    "question": "購入したお土産をプレゼント用に美しく包装（ラッピング）してほしいとき、店員になんと頼みますか？",
    "questionEn": "When you want your purchased souvenirs wrapped beautifully as a present, what should you ask the shop associate?",
    "options": [
      "「プレゼント用にラッピングをお願いします。」",
      "「袋はいりません、大丈夫です。」",
      "「領収書を1枚ください。」",
      "「クレジットカードは使えますか？」"
    ],
    "optionsEn": [
      "\"Purezento yō ni rappingu o onegai shimasu.\" (Please wrap this as a gift.)",
      "\"Fukuro wa irimasen, daijōbu desu.\" (I don't need a bag, thank you.)",
      "\"Ryōshūsho o ichimai kudasai.\" (Can I have a tax receipt?)",
      "\"Kurejitto kādo wa tsukaemasu ka?\" (Do you accept credit cards?)"
    ],
    "correctIndex": 0,
    "explanation": "贈り物用にしてほしい場合は「プレゼント用にラッピングをお願いします」または「ギフト用にお願いします」と伝えます。日本の包装技術は世界的にも非常に美しく丁寧です。",
    "explanationEn": "Ask 'Purezento yō ni rappingu o onegai shimasu'. Japanese wrapping artistry is exceptionally refined, using high-quality paper and beautiful folds to show deep respect."
  },
  "warranty": {
    "question": "購入したカメラや高級家電に不具合があった場合、国内・海外でサポート修理を受けるためにレシートと共に提示する重要書類は？",
    "questionEn": "What critical document must you present along with your receipt to claim manufacturer repair support if a purchased camera has issues?",
    "options": [
      "「保証書（Warranty）」",
      "「免税スタンプ」",
      "「カタログパンフレット」",
      "「店員のサイン色紙」"
    ],
    "optionsEn": [
      "\"Hoshōsho\" (Manufacturer Warranty card)",
      "\"Menzei stamp\" (Tax-free exit stamp)",
      "\"Katarogu pamphlet\" (Product catalog brochure)",
      "\"Ten'in no sign\" (The store clerk's autograph)"
    ],
    "correctIndex": 0,
    "explanation": "修理を依頼する際は、製品箱に同封されている「保証書（Hoshōsho）」が必要です。海外で利用可能な「国際保証書（Global Warranty）」であるかを事前に確認することが推奨されます。",
    "explanationEn": "You must supply the 'Hoshōsho' (Warranty card). Verify with tech salespeople at purchase that the card qualifies for 'Global Warranty' coverage if you intend to take the gear abroad."
  },
  "out-of-stock": {
    "question": "気に入った洋服があるが自分に合うサイズが見当たらない場合、倉庫（バックヤード）に在庫があるか確認するスマートなフレーズは？",
    "questionEn": "If you find a garment you like but can't spot your size on the rack, what is the smartest phrase to ask if they have inventory in the backroom?",
    "options": [
      "「あの、これの〇〇サイズの在庫はありますか？」",
      "「これはいくらで安くなりますか？」",
      "「試着室はどこにありますか？」",
      "「これを今すぐ返品してください。」"
    ],
    "optionsEn": [
      "\"Ano, kore no [size] no zaiko wa arimasu ka?\" (Excuse me, do you have this in size [X] in stock?)",
      "\"Kore wa ikura de yasuku narimasu ka?\" (How cheap can you make this?)",
      "\"Shichakushitsu wa doko ni arimasu ka?\" (Where are the fitting rooms?)",
      "\"Kore o ima sugu hempin shite kudasai.\" (Please return this item immediately.)"
    ],
    "correctIndex": 0,
    "explanation": "「〇〇サイズの在庫（Zaiko）はありますか？」と尋ねます。バックヤード（倉庫）に新しい在庫を保管しているアパレル店が多いため、店員に気軽に確認しましょう。",
    "explanationEn": "Ask 'Kore no [size] no zaiko wa arimasu ka?'. Since clothing stores keep fresh, untouched items folded in backroom storage, checking with staff is highly effective."
  },
  "payment-methods": {
    "question": "日本のお店やレジで、自分が希望する決済（キャッシュレスなど）が可能か確認するための表現は？",
    "questionEn": "How do you confirm at registers or entrance gates if a specific cashless payment method is accepted?",
    "options": [
      "「すみません、〇〇は使えますか？」",
      "「すみません、お釣りはいくらですか？」",
      "「袋をもう1枚ください。」",
      "「これにポイントを貯めてください。」"
    ],
    "optionsEn": [
      "\"Sumimasen, [method] wa tsukaemasu ka?\" (Excuse me, can I use [payment method]?)",
      "\"Sumimasen, otsuri wa ikura desu ka?\" (Excuse me, how much is my change?)",
      "\"Fukuro o mō ichimai kudasai.\" (Could I get one more shopping bag?)",
      "\"Kore ni pointo o tamete kudasai.\" (Please add reward points to this.)"
    ],
    "correctIndex": 0,
    "explanation": "「〇〇は使えますか？（tsukaemasu ka?）」と聞きます。例えば「クレジットカードは使えますか？」「Suicaは使えますか？」のように応用して利用できます。",
    "explanationEn": "Ask 'Sumimasen, [method] wa tsukaemasu ka?'. Insert options like 'kurejitto kādo' (credit card), 'Suica', or 'PayPay' to verify cashless compatibility before ringing up."
  },
  "returns": {
    "question": "誤って購入した商品を「返品」または「サイズ交換」してもらうために、絶対に持参しなければならない証明書はどれですか？",
    "questionEn": "What proof of purchase must you absolutely present to request a refund (return) or size exchange at a Japanese store?",
    "options": [
      "購入時の「レシート（領収書）」",
      "ホテルのパンフレット",
      "日本の小銭が入った財布",
      "パスポートのコピーのみ"
    ],
    "optionsEn": [
      "The original paper 'Receipt' (Reshīto / Ryōshūsho) from your purchase",
      "A tourist map or hotel information leaflet",
      "A coin purse filled with Japanese coins",
      "A simple photocopy of your foreign passport"
    ],
    "correctIndex": 0,
    "explanation": "日本の店舗で返品や交換（Returns & Exchanges）を行うには、購入証明である「レシート（Reshīto）」が必須です。また、商品は未開封・タグ付きの状態である必要があります。",
    "explanationEn": "Presenting the paper 'Receipt' is mandatory. Items must also be completely unused, undamaged, and kept in their original packaging with tags attached."
  },
  "checkout-line": {
    "question": "日本のスーパーや混雑店舗で、全員が公平にお会計を進めるための代表的な並び方のルールはどれですか？",
    "questionEn": "What is the standard, polite queuing system observed at busy Japanese retail registers?",
    "options": [
      "床の足跡マークや矢印に沿って一列（フォーク並び）で並び、空いたレジに順番に進む",
      "空いているレジの正面に横からダッシュして割り込む",
      "支払う現金を見せびらかしながら、大声で叫んで店員を呼ぶ",
      "並んでいる列を無視し、レジカウンターに直接商品を投げ置く"
    ],
    "optionsEn": [
      "Queue in a single line (fork style) following the printed footprint stickers on the floor, advancing as registers open",
      "Squeeze in from the side and dash directly to the front of the next open register",
      "Shout loudly and show off physical cash bills to attract a clerk's attention",
      "Ignore the organized queue entirely and throw your items directly onto the register counter"
    ],
    "correctIndex": 0,
    "explanation": "日本の店舗レジでは、床に引かれた並び用の線（フォーク並び）や足元ステッカーの指示に従って順番に並びます。割り込みは深刻なマナー違反とみなされます。",
    "explanationEn": "Customers queue up behind floor marker guidelines in a single, organized line. Cutting in line is highly disrespectful and violates strict social etiquette."
  },
  "samples": {
    "question": "デパ地下の食品フロア等で、お土産を購入する前に味を確かめるために一口サイズで提供される食べ方を何と呼びますか？",
    "questionEn": "What is the Japanese term for taste-testing bite-sized food samples offered by vendors before buying?",
    "options": [
      "「試食（Shishoku）」",
      "「外食（Gaishoku）」",
      "「中食（Nakashoku）」",
      "「買い食い」"
    ],
    "optionsEn": [
      "\"Shishoku\" (Free Food Tasting)",
      "\"Gaishoku\" (Dining Out)",
      "\"Nakashoku\" (Ready-to-eat home dining)",
      "\"Kaigui\" (Buying and eating snacks on the street)"
    ],
    "correctIndex": 0,
    "explanation": "「試食（Shishoku）」と呼びます。デパートの地下（デパ地下）では、和菓子や惣菜、果物の美味しさを伝えるために、一口サイズで提供されています。化粧品などのサンプル試用は「テスター（Tester）」です。",
    "explanationEn": "It is called 'Shishoku' (free food tasting). Highly active in premium department food halls, vendors offer tiny portions of meats, fruits, or sweets for clients to verify quality."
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
    console.log('🦅 Starting Shopping & Duty-Free SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_shopping.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Shopping data file at src/data/seo_vocab_shopping.js');
        return;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_SHOPPING;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#ffd32a'; // Donki Gold default

        const quiz = SHOPPING_QUIZZES[slug] || {
            question: "日本のショッピングに関する正しいマナーは？",
            questionEn: "What is the correct shopping etiquette in Japan?",
            options: ["整列してレジを待つ", "商品を投げ捨てる", "試着室に土足で入る", "値切り交渉をする"],
            optionsEn: ["Queue at registers", "Throw away items", "Step inside fitting rooms with shoes", "Aggressively negotiate prices"],
            correctIndex: 0,
            explanation: "レジの列に並び、マナーを守って買い物をするのが基本ルールです。",
            explanationEn: "Queueing politely and checking with staff before fitting or sampling are the core rules."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `日本の買い物・免税用語「${wordRaw}」の意味と接客会話例文 | ${nameRaw} | Eagle Online`,
                description: `日本のデパート、免税店、ドラッグストアでの「${wordRaw}」の正しい利用手順、店員とのやり取り、免税ルール、ショッピングに役立つ実践対話（日本語・英語・発音付き）を徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japanese Shopping "${wordRaw}" Guide, Duty-Free & Phrases | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese shopping survival phrase "${wordRaw}". Copy to clipboard, detailed English explanation, duty-free guide, and natural conversational examples.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/shopping/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What does the shopping term "${wordRaw}" mean in Japan?` : `買い物・免税手続き用語「${wordRaw}」の意味は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `How do you handle "${wordRaw}" when shopping?` : `ショッピング中に「${wordRaw}」に関わる手続きはどのようにしますか？`,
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
                "name": `Japanese Shopping & Tax-Free: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Beginner / Intermediate Practical Japanese",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Shopping Etiquette, Tax-Free Process & Store Dialogue" : "日本のデパートでの買い物手順・試着室マナー・免税手続きの流れ",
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
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #2d2402 0%, #0a0800 100%);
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
            text-shadow: 0 0 25px rgba(241, 196, 15, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #201a02 100%);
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
            box-shadow: 0 6px 20px rgba(241, 196, 15, 0.25);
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
            background: linear-gradient(135deg, #1f1902 0%, #0a0800 100%);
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
            background: rgba(15, 12, 1, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #201a02 100%);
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
            box-shadow: 0 6px 20px rgba(241, 196, 15, 0.3);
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
            🛍️ ${isEn ? `Japan Shopping / ${item.category}` : `買い物・免税ハック / ${item.category}`}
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
                📋 <span>${isEn ? 'Copy Shopping Words' : 'コピペ用にコピーする'}</span>
            </button>
        </div>
 
        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">📖 ${isEn ? 'Meaning & Store Guides' : '感覚的な意味と解説'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>
 
        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">💡 ${isEn ? 'Shopping Culture & Trivia' : '買い物文化・マナーの由来'}</h2>
            <p class="card-text">
                ${isEn ? item.originEn : item.origin}
            </p>
        </div>
 
        <!-- How to Use Card -->
        <div class="content-card">
            <h2 class="card-h2">💬 ${isEn ? 'Natural Shopping Dialogue' : '実践接客会話例文と使い方'}</h2>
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Shopping Quiz' : '1問限定！買い物＆免税クイズ'}</h2>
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
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, ${color} 0%, #201a02 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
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
        <div class="banner-avatar">🛍️</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Shop Like a Native with Haruka! 🛍️' : 'ハルカ部長と免税ショッピング！ 🛍️'}</div>
            <div class="banner-text">${isEn ? 'Learn useful shopping conversations through interactive quizzes and immersive stories!' : '免税手続き、サイズ確認、クレジットカードでの支払い、お店での交渉フレーズを完璧にマスターしよう！'}</div>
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
 
    console.log(`🎉 Generated ${totalGenerated} static shopping guide HTML files!`);
}
 
generateAll().catch(err => {
    console.error('❌ Error during shopping pages generation:', err);
});
