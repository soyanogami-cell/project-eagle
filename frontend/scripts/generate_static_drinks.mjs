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

const DRINKS_QUIZZES = {
  "vending-cold-hot": {
    "question": "日本の自動販売機で、青と赤のマークが並んでいる場合、赤は何を意味しますか？",
    "questionEn": "On Japanese beverage vending machines displaying blue and red labels, what does red represent?",
    "options": [
      "温かい飲み物（あたたかい - Hot）",
      "炭酸が入っている冷たいジュース",
      "アルコールが入っているお酒",
      "販売停止中（売り切れ）"
    ],
    "optionsEn": [
      "Warm/Hot beverages (Atatame / Atatakai).",
      "Carbonated fizzy cold sodas.",
      "Alcoholic drinks.",
      "Out of service (Sold out)."
    ],
    "correctIndex": 0,
    "explanation": "赤色は「あたたかい（Hot）」飲み物を意味します。缶コーヒー、緑茶、紅茶、コーンスープなどが温かい状態で出てきます。青色は冷たい飲み物です。",
    "explanationEn": "Red labels indicate 'Atatame' or 'Warm' beverages, dispensing hot canned coffee, tea, or creamy soups. Blue strips denote ice-cold drinks."
  },
  "vending-cashless": {
    "question": "キャッシュレス自販機で交通系ICカード（Suica等）を使って購入する際、正しい手順はどれですか？",
    "questionEn": "When purchasing a drink using a transit IC card (like Suica) on a cashless vending machine, what is the correct steps?",
    "options": [
      "欲しい商品のボタンを先に押し、その後ICカードを読み取り機にタッチする",
      "カードを先にタッチし続け、自販機の電源を切ってからボタンを押す",
      "商品のボタンとカードのタッチを完全に同時に行わなければエラーになる",
      "カードを自販機のお札口に無理やり差し込んでからボタンを押す"
    ],
    "optionsEn": [
      "Press the desired beverage button first, then tap the IC card onto the reader.",
      "Hold card on scanner first, shut down machine power, then press the button.",
      "You must press the button and tap the card at the exact same millisecond or it errors.",
      "Forcefully insert your plastic IC card into the paper bill slot, then press button."
    ],
    "correctIndex": 0,
    "explanation": "欲しいドリンクのボタンを押し、液晶やリーダーが光ったらカードやスマホをタッチします。一瞬で「ピピッ」と決済されます。",
    "explanationEn": "First press your beverage choice, then tap your transit card or mobile wallet on the illuminated reader until it beeps."
  },
  "ryokucha": {
    "question": "日本の自販機で売られている「緑茶（緑色のペットボトル）」の糖分について、正しい説明はどれですか？",
    "questionEn": "Which is the correct description of the sugar content in Japanese green tea sold in vending machines?",
    "options": [
      "砂糖は一切入っておらず、完全に無糖（Unsweetened）である",
      "甘味料やフルーツシロップがたっぷり入っており、非常に甘い",
      "微量のアルコールが含まれているため、未成年は購入できない",
      "塩と唐辛子が入っているため、非常にスパイシーである"
    ],
    "optionsEn": [
      "It contains absolutely zero sugar and is completely unsweetened.",
      "It is heavily sweetened with sugar, honey, or fruit syrups.",
      "It contains traces of alcohol, so minors are legally banned from buying it.",
      "It contains salt and red chili pepper, making it extremely spicy."
    ],
    "correctIndex": 0,
    "explanation": "日本の緑茶は完全に「無糖」がスタンダードです。甘いお茶を期待して購入すると苦味に驚くので注意してください。すっきり健康的な水分補給になります。",
    "explanationEn": "Bottled green tea in Japan is strictly sugar-free. If you expect sweet teas common in western countries, the natural bitter tea leaf taste will surprise you."
  },
  "mugicha": {
    "question": "夏の定番ドリンク「麦茶（むぎちゃ）」が持つ、子供や妊婦にも優しい最大のメリットはどれですか？",
    "questionEn": "What is the biggest health advantage of the summer classic 'Mugicha' (Barley Tea) for kids and pregnant women?",
    "options": [
      "カフェインが一切含まれていない（ノンカフェイン）",
      "炭酸が非常に強くて爽快である",
      "栄養ドリンク並みの大量のカフェインが含まれている",
      "飲むだけで睡眠時間が半分に短縮される"
    ],
    "optionsEn": [
      "It is completely caffeine-free.",
      "It is extremely heavily carbonated and bubbly.",
      "It contains mega doses of caffeine comparable to energy drinks.",
      "Drinking it automatically halves your required sleep hours."
    ],
    "correctIndex": 0,
    "explanation": "麦茶は焙煎した大麦から作られているため、カフェインゼロ（ノンカフェイン）です。夜寝る前や、子供・妊婦さんの熱中症対策に最適です。",
    "explanationEn": "Barley tea is roasted barley seed infusion and naturally contains zero caffeine, making it highly safe for infants, pregnant mothers, and bedtime drinking."
  },
  "kan-coffee": {
    "question": "缶コーヒーのラベルに「微糖（びとう）」と書かれている場合、どういう意味ですか？",
    "questionEn": "When a canned coffee label displays the kanji '微糖' (Bitou), what does it mean?",
    "options": [
      "糖分（甘さ）が控えめ（少量）に入っている",
      "砂糖もミルクも一切入っていない、完全にブラックである",
      "極限まで砂糖が追加されており、非常に激甘である",
      "コーヒーではなく、お茶が入っている"
    ],
    "optionsEn": [
      "It contains a low/controlled amount of sugar (subtly sweet).",
      "It has zero sugar and zero milk, meaning completely black coffee.",
      "It contains extreme maximum doses of sugar, making it super sweet.",
      "It is actually tea, not coffee inside."
    ],
    "correctIndex": 0,
    "explanation": "「微糖（Bitou）」は甘さ控えめの意味です。完全に砂糖無しの場合は「無糖（Mutou）」や「ブラック」、甘くてミルクたっぷりの場合は「カフェオレ」等を選びます。",
    "explanationEn": "Bitō (微糖) represents low-sugar, offering a mild sweetness. For zero sugar, pick 'Mutō' (無糖) or 'Black'. For sweet milk, choose 'Café au Lait'."
  },
  "corn-soup": {
    "question": "温かいコーンポタージュ缶で、「コーンの粒を最後まで残さず綺麗に吸い出す」有名な日本の裏技はどれですか？",
    "questionEn": "What is the famous Japanese hack to drink corn soup kernels cleanly without leaving them trapped at the bottom?",
    "options": [
      "飲む前に、缶の飲み口のすぐ下（約1〜2cm下）の側面を指で凹ませる",
      "缶の底を金槌で激しく叩いて穴を開け、底から吸い出す",
      "缶を1時間以上激しく振り続けてコーンを粉々に粉砕する",
      "飲み干した後に、店員に缶を切り開いてもらう"
    ],
    "optionsEn": [
      "Slightly indent/dent the metal side of the can about 1-2 cm directly below the drinking hole rim.",
      "Vigorously smash the bottom of the can with a hammer to open a hole and suck from the bottom.",
      "Shake the can violently for over an hour to crush all corn kernels into dust.",
      "After finishing the soup, ask the convenience store clerk to cut the metal can open with scissors."
    ],
    "correctIndex": 0,
    "explanation": "飲み口の下の側面を凹ませることで、流体力学的にスープの中に渦が発生し、コーンの粒が缶の底から自動的に吸い上がって口に入ってきます。非常に有名な実用的ハックです。",
    "explanationEn": "Denting the can below the opening changes the fluid dynamics, creating a vortex that cleanly carries the corn kernels out with the soup. Try it!"
  },
  "calpis": {
    "question": "日本のロングセラー乳酸菌飲料「カルピス」は、海外（アメリカなど）では何という製品名で販売されていますか？",
    "questionEn": "Under what product name is the classic Japanese cultured milk drink 'Calpis' sold in western countries (like the US)?",
    "options": [
      "「CALPICO（カルピコ）」",
      "「COW-PISS（カウ・ピス）」",
      "「YOGURT-SODA（ヨーグルト・ソーダ）」",
      "「MILKY-WAY（ミルキー・ウェイ）」"
    ],
    "optionsEn": [
      "\"CALPICO\" (Calpico).",
      "\"COW-PISS\" (Cow-piss).",
      "\"YOGURT-SODA\" (Yogurt-soda).",
      "\"MILKY-WAY\" (Milky-way)."
    ],
    "correctIndex": 0,
    "explanation": "英語圏で「Calpis」と発音すると「Cow piss（牛の尿）」と聞こえてしまい非常に不衛生なため、海外輸出向けには「CALPICO（カルピコ）」という爽やかな名前に変更されています。",
    "explanationEn": "Because 'Calpis' sounds phonetically identical to 'Cow piss' in English, the brand name was updated to the pleasant 'CALPICO' for overseas markets."
  },
  "pocari": {
    "question": "青いボトルで有名なスポーツドリンク「ポカリスエット（Pocari Sweat）」の、開発のヒントとなった医療的アイディアは何ですか？",
    "questionEn": "What medical inspiration served as the development idea for the iconic sports drink 'Pocari Sweat'?",
    "options": [
      "「飲む点滴（生理食塩水）」として、脱水状態の体に最も早く水分とイオンを補給するアイディア",
      "「飲むプロテイン」として、筋肉を1日で2倍にするアイディア",
      "「眠気覚まし」として、大量の興奮剤を入れるアイディア",
      "「虫歯予防」として、フッ素を大量に混ぜるアイディア"
    ],
    "optionsEn": [
      "The concept of a 'drinking IV (intravenous drip)' to replenish water and electrolytes rapidly during dehydration.",
      "The concept of 'drinking protein' to double your muscle mass in a single day.",
      "The concept of 'staying awake' by infusing mega doses of stimulants.",
      "The concept of 'cavity prevention' by mixing high concentrations of fluoride."
    ],
    "correctIndex": 0,
    "explanation": "大塚製薬の社員がメキシコでの下痢の体験から、点滴液をそのままゴクゴク飲める健康ドリンクにできないかと考えたことから、生理食塩水に近いイオンバランスのポカリスエットが誕生しました。",
    "explanationEn": "Inspired by an Otsuka researcher who got dehydrated in Mexico and saw a doctor sipping IV saline solution. He envisioned a healthy 'drinking IV drip' sports drink."
  },
  "o-oi-ocha": {
    "question": "日本一売れているお茶ブランド「お〜いお茶」のボトルのパッケージに掲載されている、日本的なささやかな文化的工夫はどれですか？",
    "questionEn": "What subtle Japanese cultural feature is printed on the label wrapper of 'Oi Ocha' (Japan's best-selling green tea)?",
    "options": [
      "一般の応募者から募集した「新俳句（Haiku）」の作品",
      "人気アニメキャラクターの4コマ漫画",
      "日本国内の最新の天気予報",
      "自販機で次回無料で買える宝くじの当選番号"
    ],
    "optionsEn": [
      "A selected 'Haiku' poem submitted by regular citizens in a national contest.",
      "A four-panel manga strip of popular anime characters.",
      "The latest weather forecast map of various prefectures in Japan.",
      "A lottery number to win your next vending machine drink completely free."
    ],
    "correctIndex": 0,
    "explanation": "お〜いお茶の裏面には「伊藤園新俳句大賞」の受賞俳句が英訳付きで掲載されています。お茶を飲みながら、日本の美しい情景を俳句で楽しめます。",
    "explanationEn": "The label features award-winning micro-haiku poems submitted by citizens, accompanied by English translations — a beautiful cultural touch to read while drinking."
  },
  "melon-soda": {
    "question": "喫茶店や自販機で人気の鮮やかな緑色の「メロンソーダ」の上に、バニラアイスとチェリーを乗せた贅沢なドリンクを何と呼びますか？",
    "questionEn": "What is the name of the sweet drink featuring bright green Melon Soda topped with vanilla ice cream and a cherry?",
    "options": [
      "「メロンクリームソーダ（またはメロンフロート）」",
      "「抹茶ラテ」",
      "「エメラルド・ジュース」",
      "「メロン・カクテル」"
    ],
    "optionsEn": [
      "\"Melon Cream Soda\" (or Melon Float).",
      "\"Matcha Latte\" (Matcha latte).",
      "\"Emerald Juice\" (Emerald juice).",
      "\"Melon Cocktail\" (Melon cocktail)."
    ],
    "correctIndex": 0,
    "explanation": "バニラアイスクリームを浮かべたものは「メロンクリームソーダ」や「メロンフロート」と呼ばれ、昭和レトロな喫茶店の代名詞として現在若者や観光客に大人気です。",
    "explanationEn": "Vanilla ice cream on melon soda is called 'Melon Cream Soda' or 'Melon Float', an iconic retro Shōwa-style cafe treat highly popular on social media."
  },
  "vending-eco": {
    "question": "自動販売機のすぐ横に置かれている「回収箱（ゴミ箱）」について、正しいルールはどれですか？",
    "questionEn": "Which is the correct rule regarding the recycle containers placed directly next to vending machines?",
    "options": [
      "「空き缶・ペットボトル・ビン専用（リサイクル）」であり、一般ゴミや弁当ガラを捨てるのは厳禁である",
      "なんでも捨ててよい公共ゴミ箱なので、ホテルの部屋のゴミや家庭ゴミを捨てるべきである",
      "自販機の隣のゴミ箱は、使用済みの衣類を寄付するための箱である",
      "自販機専用ゴミ箱なので、他店やコンビニで買ったペットボトルは絶対に捨ててはならない"
    ],
    "optionsEn": [
      "It is strictly for empty cans, plastic bottles, and glass bottles (recycling). Dumping general trash or bento boxes is strictly forbidden.",
      "It is a general public trash bin; you should dump all your personal hotel room garbage or household wastes there.",
      "It is a charity donation bin meant for depositing used clothing.",
      "It is exclusive to that specific machine; you must never throw away bottles bought from convenience stores or other machines."
    ],
    "correctIndex": 0,
    "explanation": "自販機横のゴミ箱は「リサイクル回収箱」です。お弁当ガラやティッシュなどの一般ゴミを捨てるのはルール違反・マナー違反ですので、一般ゴミは持ち帰りましょう。",
    "explanationEn": "Bins beside machines are strictly for recycling empty containers. Discarding food packaging, paper cups, or tissues is a severe breach of etiquette."
  },
  "vending-price": {
    "question": "日本国内で、全く同じペットボトルの飲み物を「最も安く」購入できる確率が一番高い場所はどれですか？",
    "questionEn": "Within Japan, where is the most likely location to purchase the exact same bottled beverage at the cheapest price?",
    "options": [
      "地元の「スーパーマーケット」や「ドラッグストア」",
      "駅の中の「自動販売機」",
      "24時間営業の「コンビニエンスストア」",
      "新幹線の車内販売"
    ],
    "optionsEn": [
      "Local 'Supermarkets' or 'Drugstores'.",
      "Commuter 'Vending Machines' inside train stations.",
      "24-hour 'Convenience Stores' (Konbini).",
      "In-train catering service on the Shinkansen."
    ],
    "correctIndex": 0,
    "explanation": "最も安く買えるのはスーパーマーケットやドラッグストアで、ペットボトルが80円〜100円程度で売られています。自販機やコンビニは利便性への対価として150円〜180円程度に設定されています。",
    "explanationEn": "Local supermarkets and drugstores offer the cheapest rates (~80-100 yen). Vending machines and convenience stores charge ~150-180 yen for round-the-clock access."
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
    console.log('🦅 Starting Vending Machine Drinks & Hacks SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_drinks.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Drinks data file at src/data/seo_vocab_drinks.js');
        return 0;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_DRINKS;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#0984e3'; // Vending Blue default

        const quiz = DRINKS_QUIZZES[slug] || {
            question: "日本の自動販売機に関する正しいマナーは？",
            questionEn: "What is the correct vending machine etiquette in Japan?",
            options: ["ゴミを持ち帰るか専用回収箱に捨てる", "お金を投げつける", "自販機を激しく揺さぶる", "商品が出ない時あきらめる"],
            optionsEn: ["Take trash back or use recycle bin", "Throw money at it", "Vigorously shake machine", "Give up when it jams"],
            correctIndex: 0,
            explanation: "ゴミ箱はペットボトル・缶専用ですので、一般ゴミは持ち帰りましょう。",
            explanationEn: "The recycle bins next to machines are for plastic/cans only. Take other trash home."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `日本の自販機・人気ドリンク「${wordRaw}」の意味と実用会話例文 | ${nameRaw} | Eagle Online`,
                description: `日本の自動販売機での「${wordRaw}」の買い方、温冷識別のコツ、人気の緑茶・麦茶・缶コーヒーの特徴、コーンポタージュ缶の裏技を徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japanese Vending Machines & Drinks "${wordRaw}" Meaning, Hacks & Customs | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese vending machine phrase "${wordRaw}". Copy to clipboard, detailed English explanation, drink reviews, and recycling etiquette guides for traveling Japan.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/drinks/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the Japanese drink/vending term "${wordRaw}"?` : `ドリンク・自販機用語「${wordRaw}」の意味は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `How do you buy or use "${wordRaw}" in Japan?` : `「${wordRaw}」は自販機や日常でどのように使いますか？`,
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
                "name": `Japanese Drinks & Vending Hacks: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Beginner / Intermediate Practical Japanese",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Vending Machine Mechanics, Popular Drinks & Recycling Customs" : "日本の自動販売機の仕組み・温冷識別・人気ペットボトル緑茶・リサイクルマナー",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/drinks/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/drinks/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/drinks/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/drinks/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/drinks/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #051420 0%, #000408 100%);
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
            text-shadow: 0 0 25px rgba(9, 132, 227, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #011420 100%);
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
            box-shadow: 0 6px 20px rgba(9, 132, 227, 0.25);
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
            background: linear-gradient(135deg, #020b14 0%, #000408 100%);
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
            background: rgba(2, 8, 15, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #011420 100%);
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
            box-shadow: 0 6px 20px rgba(9, 132, 227, 0.3);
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
            🥤 ${isEn ? `Drinks Guide / ${item.category}` : `自販機・ドリンク / ${item.category}`}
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
            <h2 class="card-h2">📖 ${isEn ? 'Meaning & Mechanics' : '感覚的な意味と解説'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>
 
        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">💡 ${isEn ? 'Cultural Context & Science' : '文化的背景・豆知識'}</h2>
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Vending Quiz' : '1問限定！自販機＆人気ドリンククイズ'}</h2>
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
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, ${color} 0%, #011420 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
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
        <div class="banner-avatar">🥤</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Master Japanese Vending Machines! 🥤' : '日本の自動販売機を完璧に攻略しよう！ 🥤'}</div>
            <div class="banner-text">${isEn ? 'Learn cold vs hot markings, cashlessIC pay, and popular cans with Haruka-bucho!' : '冷たい・温かいの見分け方からコーンポタージュ缶の裏技まで一挙に体験しよう！'}</div>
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

        const jsonPath = path.join(PUBLIC_DIR, `guide/drinks-data/${slug}.json`);
        ensureDirectoryExistence(jsonPath);
        fs.writeFileSync(jsonPath, JSON.stringify(item, null, 2), 'utf8');
    }

    console.log(`🎉 Generated ${totalGenerated} static Drinks guide HTML files!`);
    return totalGenerated;
}

generateAll().catch(e => {
    console.error('Error in static drinks generator:', e);
    process.exit(1);
});
