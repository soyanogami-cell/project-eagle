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

const TRASH_QUIZZES = {
  "moeru-gomi": {
    "question": "日本の一般的な『燃えるゴミ（可燃ゴミ）』に分類されるものはどれですか？",
    "questionEn": "Which of the following belongs in the Japanese 'Combustible/Burnable Waste' category?",
    "options": [
      "生ごみ、紙くず、汚れたプラスチック容器",
      "スプレー缶、ガラス瓶、ヘアアイロン",
      "自転車、古タイヤ、大型テレビ",
      "乾電池、蛍光灯、割れたガラス皿"
    ],
    "optionsEn": [
      "Kitchen food scraps, paper scraps, and dirty plastic packaging.",
      "Spray cans, glass bottles, and hair dryers.",
      "Bicycles, old tires, and large television sets.",
      "Dry cell batteries, fluorescent tubes, and broken glass plates."
    ],
    "correctIndex": 0,
    "explanation": "生ごみ（よく水切りしたもの）、ティッシュペーパーなどの紙くず、汚れていてリサイクルできないプラスチックは「燃えるゴミ」として処分されます。",
    "explanationEn": "Kitchen food scraps, paper towels, tissue papers, and soiled plastic lunch boxes are incinerated and classified as burnable waste."
  },
  "moenai-gomi": {
    "question": "割れたガラスや陶器の皿を『燃えないゴミ』として出す際の、正しいマナーはどれですか？",
    "questionEn": "What is the correct safety etiquette when discarding broken glass or ceramics as non-burnable trash?",
    "options": [
      "新聞紙などに包み、袋の見えやすい場所に『キケン』と書いて出す",
      "そのまま裸の状態でゴミ袋にバラ撒いて入れる",
      "公園の砂場に埋めて隠す",
      "細かく砕いて近所の川に流す"
    ],
    "optionsEn": [
      "Wrap it in thick newspaper and write 'DANGER' (キケン) clearly on the bag.",
      "Scatter the bare broken pieces directly loose into the thin plastic bag.",
      "Bury them secretly inside the sand pit of a public park.",
      "Crush them into fine powder and dump them into a nearby river."
    ],
    "correctIndex": 0,
    "explanation": "ゴミ回収スタッフの怪我を防ぐため、割れた皿やガラスは新聞紙や段ボールでしっかりと包み、外側に目立つ文字で「キケン」や「割れ物」と記載して出すのが美しいマナーです。",
    "explanationEn": "To protect sanitation workers from cuts, always wrap sharp broken pieces in newspaper and write 'DANGER' (キケン) in bold on the bag."
  },
  "shigen-gomi": {
    "question": "缶やビンを『資源ゴミ』として捨てる前に、必ず行うべき重要なマナーはどれですか？",
    "questionEn": "What is the crucial initial action to take before throwing away cans or glass bottles as recycling?",
    "options": [
      "中の残った液体を水道水で『軽くすすぎ（中を洗う）』をして空にする",
      "缶の周りに油性ペンで自分のサインを書く",
      "缶をカナヅチで叩いて完全に粉々に粉砕する",
      "ビンを床に叩きつけて割ってから捨てる"
    ],
    "optionsEn": [
      "Rinse the inside lightly with water to empty any sticky remaining liquid.",
      "Draw your personal signature on the side of the can with an oily marker.",
      "Use a hammer to crush the metal cans into flat powder sheets.",
      "Smash the glass bottle onto the floor to break it before throwing it away."
    ],
    "correctIndex": 0,
    "explanation": "リサイクル効率を高め、悪臭や虫の発生を防ぐために、缶・ビン・ペットボトルは中を水道水で軽くすすぎ、完全に空の状態にしてから資源カゴに入れます。",
    "explanationEn": "Rinsing prevents strong odors and insects, ensuring recycled steel/aluminum is clean and highly pure when melted down."
  },
  "pet-bottle": {
    "question": "日本でペットボトルを捨てる際の、正しい分別ステップはどれですか？",
    "questionEn": "What is the correct Shinto/Buddhist-like precise sorting sequence for PET plastic bottles in Japan?",
    "options": [
      "キャップとラベルを剥がし、中を軽くすすぎ、本体を潰してそれぞれ分ける",
      "キャップを閉めたまま、ラベルもそのままで、中身を入れたまま捨てる",
      "ボトルを縦にハサミで細かく切り刻んで捨てる",
      "ボトルの中に石や小銭を詰めて重くして捨てる"
    ],
    "optionsEn": [
      "Remove cap and label, rinse inside with water, crush the body flat, and sort separately.",
      "Keep the cap tightly screwed on, leave the label attached, and toss it with liquid inside.",
      "Cut the plastic bottle vertically into tiny shreds with scissors before throwing it away.",
      "Fill the bottle with sand or coins to make it heavy before throwing it away."
    ],
    "correctIndex": 0,
    "explanation": "日本ではペットボトルのリサイクルのため、「キャップ（蓋）」と「周りのプラスチックラベル」を完全に剥がし、中をすすいで潰してから別々の回収箱に捨てるのが絶対ルールです。",
    "explanationEn": "Caps and wrap labels are made of different polymers. Separating them ensures high-quality 'bottle-to-bottle' plastic recycling."
  },
  "vending-bin": {
    "question": "自動販売機（自販機）の横にある、2つの穴があいたゴミ箱に捨てても良いものはどれですか？",
    "questionEn": "What is allowed to be discarded in the recycling bins located next to beverage vending machines?",
    "options": [
      "その自販機（または飲料用）で買った空き缶、ペットボトル、ビンのみ",
      "コンビニで購入したお弁当の空き箱と割り箸",
      "不要になった洋服や履き古したスニーカー",
      "家庭から持ち出した生ごみ袋"
    ],
    "optionsEn": [
      "Only empty cans, PET bottles, and glass bottles purchased at that machine (or similar beverages).",
      "Empty plastic bento boxes and disposable chopsticks bought at convenience stores.",
      "Unwanted clothing items and old sneakers.",
      "Bags of household food scraps brought from home."
    ],
    "correctIndex": 0,
    "explanation": "自販機の横のゴミ箱は一般のゴミ箱ではなく、飲料メーカーが設置した「リサイクル専用回収ボックス」です。家庭ゴミや他のゴミを捨てるのは厳しく断られています。",
    "explanationEn": "These are private recycling ports for cans/bottles, not general municipal trash cans. Stuffing food wraps or bento boxes blocks the ports."
  },
  "no-littering": {
    "question": "日本の街中や観光地での『ポイ捨て（ゴミの放置）』に対する一般的なルールはどれですか？",
    "questionEn": "What is the standard rule regarding 'littering' (dropping trash) on streets or tourist spots in Japan?",
    "options": [
      "自治体の条例で厳しく禁止されており、違反すると罰金が科される場合がある",
      "風でゴミが飛んでいくので、道路の真ん中に捨てるのがマナーである",
      "観光客であれば、どこにゴミを捨てても無罪放免である",
      "毎週金曜日は、ポイ捨てが合法化される日である"
    ],
    "optionsEn": [
      "It is strictly prohibited by local ordinances, and violators may face heavy cash fines.",
      "Since wind blows trash away, throwing it in the middle of the road is the custom.",
      "If you are a tourist, you are completely immune and allowed to drop trash anywhere.",
      "Every Friday is a legally approved day for public littering."
    ],
    "correctIndex": 0,
    "explanation": "日本は世界で最も綺麗な街並みを持つ国の一つです。ほとんどの自治体に「ポイ捨て禁止条例」があり、美化を守るために厳格に処罰されます。",
    "explanationEn": "Almost all cities enforce strict anti-littering ordinances. Keeping shared spaces pristine is a core Japanese social contract."
  },
  "take-home-bag": {
    "word": "Carrying Trash Home",
    "question": "日本の街頭にほとんどゴミ箱が設置されていない理由と、それに対する正しい行動はどれですか？",
    "questionEn": "Why are there almost no public trash cans on Japanese streets, and what should you do?",
    "options": [
      "テロ対策や衛生管理のため撤去されたので、自分のゴミは『自宅やホテルへ持ち帰る』",
      "ゴミ箱を作る予算がないため、近くの植え込みの中に隠して帰る",
      "カラスがゴミ箱をすべて食べてしまったので、道路に並べて置いて帰る",
      "ゴミ箱を設置すると法律違反になるので、近くの他人の自転車の籠に捨てる"
    ],
    "optionsEn": [
      "Removed for counter-terrorism and sanitation; you must carry your trash back to your hotel.",
      "Due to lack of budget to build bins; you should hide your trash inside roadside bushes.",
      "Since crows ate all the trash cans; you should line up your trash on the street sidewalk.",
      "Because installing bins is illegal; you should toss your trash into someone else's bicycle basket."
    ],
    "correctIndex": 0,
    "explanation": "1995年のテロ事件以降、安全確保のために公共のゴミ箱が撤去されました。「自分のゴミは自分で責任を持って持ち帰る」のが日本の共通マナーです。",
    "explanationEn": "Following security incidents in 1995, public bins were removed. The standard custom is to carry a plastic bag and take your trash home."
  },
  "sodai-gomi": {
    "question": "不要になったスーツケースや自転車、家具（30cmを超えるゴミ）を捨てる正しい手順はどれですか？",
    "questionEn": "What is the correct procedure for discarding oversized items like suitcases or furniture (over 30cm)?",
    "options": [
      "事前に回収予約を行い、コンビニ等で『粗大ゴミ処理券（シール）』を買って貼って出す",
      "夜中にこっそり近くの公園のゴミ箱の横に放置する",
      "燃えるゴミの袋に無理やりねじ込み、ガムテープでぐるぐる巻きにして出す",
      "電車の荷棚の上に置き忘れたフリをして立ち去る"
    ],
    "optionsEn": [
      "Book a collection date in advance, purchase a 'Sodai-Gomi Sticker' at a convenience store, and stick it on.",
      "Sneak out at midnight and abandon the item next to a park bench.",
      "Stuff it forcefully into a tiny combustible trash bag and wrap it heavily with duct tape.",
      "Pretend to forget the item on the luggage rack of a train and walk away."
    ],
    "correctIndex": 0,
    "explanation": "30cm以上の大きなゴミは「粗大ゴミ（そだいごみ）」となります。通常の収集所には出せず、予約と手数料の支払い（ステッカー貼り）が必要です。",
    "explanationEn": "Large house waste is classified as 'Sodai-gomi'. It requires a paid reservation sticker purchased at local convenience store registers."
  },
  "convenience-bin": {
    "question": "コンビニの入り口付近にあるゴミ箱を使用する際、守るべきマナーはどれですか？",
    "questionEn": "What etiquette must you observe when using convenience store trash cans?",
    "options": [
      "そのコンビニで購入した商品の包装ゴミ等に限り、正しく分別して捨てる",
      "自宅から持ってきた大量の家庭ゴミ（生ごみなど）をねじ込む",
      "他の店の食べ残しの生ごみやスープをそのまま流し込む",
      "ゴミ箱のフタを外して持ち去る"
    ],
    "optionsEn": [
      "Only discard immediate packaging or waste from products purchased at that specific store.",
      "Stuff massive bags of general household food scraps brought from your room.",
      "Pour leftover raw soups or soggy noodles directly inside without any cups.",
      "Remove the entire trash bin lid and carry it away with you."
    ],
    "correctIndex": 0,
    "explanation": "コンビニのゴミ箱は、購入客の利便性のために設置されています。ホテルや他所の家庭ゴミを大量に持ち込んで捨てるのは厳格に禁止されています。",
    "explanationEn": "They are customer courtesy bins. Transporting outside bags of hotel/house garbage to dump there is illegal and highly discouraged."
  },
  "cardboard-rules": {
    "question": "段ボール（Cardboard）をゴミ収集所に出す際の、日本の正しいルールはどれですか？",
    "questionEn": "What is the correct domestic rule for discarding cardboard boxes in Japan?",
    "options": [
      "テープや送り状を剥がし、平らに『折り畳んで（潰して）』から紐で縛って出す",
      "立体的な箱の形状のまま、中に他のゴミをぎゅうぎゅうに詰め込んで出す",
      "細かくハサミで切り刻み、水に浸して粘土状にしてから出す",
      "電柱の周りにタワーのように高く積み上げて放置する"
    ],
    "optionsEn": [
      "Peel off adhesive tape/labels, collapse them completely flat, and tie them securely with string.",
      "Leave them in 3D box shapes, stuff them full of other loose trash, and drop them out.",
      "Cut them into tiny confetti shreds with scissors, soak them in water to make clay, and discard.",
      "Stack them vertically like a high tower around public utility poles and walk away."
    ],
    "correctIndex": 0,
    "explanation": "段ボールは貴重な資源です。箱のままだとトラックの積載スペースを奪うため、必ずガムテープを取り除いて平らに畳み、ビニール紐等で縛って排出します。",
    "explanationEn": "Cardboards are valuable paper resources. Flattening them maximizes collection truck capacity and keeps operations highly carbon-efficient."
  },
  "food-waste": {
    "question": "生ごみをゴミ袋に捨てる前に、家庭で行うと『焼却炉の燃焼効率を守る』ために非常にエコロジーな行為はどれですか？",
    "questionEn": "What kitchen action is highly eco-friendly to protect the burning efficiency of city incinerators?",
    "options": [
      "生ごみをギュッと強く絞って『水分を完全に切る（水切り）』",
      "生ごみをストーブで乾燥させて炭にする",
      "生ごみに香水をたっぷり振りかけて匂いをごまかす",
      "生ごみをミキサーにかけてジュース状にする"
    ],
    "optionsEn": [
      "Tightly squeeze the kitchen waste to drain all liquid and water completely.",
      "Dry the kitchen waste on a room heater to turn it into charcoal.",
      "Spray expensive perfume heavily onto the scraps to mask the odor.",
      "Blend the kitchen waste in a food processor to make it a liquid juice."
    ],
    "correctIndex": 0,
    "explanation": "家庭ごみの重さの多くは水分です。生ごみの水をギュッと絞る「水切り（みずきり）」を徹底すると、ゴミ袋が軽くなり、焼却炉の温度低下を防ぐため、CO2削減に直結します。",
    "explanationEn": "Around 40% of kitchen waste weight is water. Squeezing it dry prevents temperature drops in incinerators, saving massive public fuel oil."
  },
  "mottainai": {
    "question": "ノーベル平和賞受賞者のワンガリ・マータイ氏が世界共通の環境保護ワードとして広めた、モノを大切にする日本の思想はどれですか？",
    "questionEn": "Which Japanese concept promoting resource respect was spread globally by Nobel laureate Wangari Maathai?",
    "options": [
      "MOTTAINAI（もったいない）",
      "OISHII（おいしい）",
      "KAWAII（かわいい）",
      "SUMIMASEN（すみません）"
    ],
    "optionsEn": [
      "MOTTAINAI (What a waste! / Respect resources).",
      "OISHII (Delicious).",
      "KAWAII (Cute).",
      "SUMIMASEN (Excuse me / Sorry)."
    ],
    "correctIndex": 0,
    "explanation": "「もったいない」は、モノの価値を十分に使い切らず無駄にすることを惜しみ、自然や作ってくれた人に敬意と感謝（Respect）を払う、日本独自の美しい倫理観です。",
    "explanationEn": "'Mottainai' combines the 3Rs (Reduce, Reuse, Recycle) with a deep, spiritual fourth 'R'—Respect for the earth and physical creations."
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
    console.log('🗑️ Starting Japanese Trash Separation & Hacks SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_trash.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Trash data file at src/data/seo_vocab_trash.js');
        return 0;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_TRASH;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#e74c3c'; // Trash Red default

        const quiz = TRASH_QUIZZES[slug] || {
            question: "日本のゴミの正しい分別方法は？",
            questionEn: "What is the correct way to separate trash in Japan?",
            options: ["燃える・燃えない等に細かく分ける", "すべて一緒に混ぜる", "道路に捨てる", "川に流す"],
            optionsEn: ["Separate into burnable, non-burnable, etc.", "Mix everything together", "Throw on street", "Dump in river"],
            correctIndex: 0,
            explanation: "日本では燃えるゴミ、燃えないゴミ、資源ゴミ、ペットボトルなどを細かく分別して指定曜日に排出するのがルールです。",
            explanationEn: "In Japan, you must sort waste into combustible, non-combustible, and recyclables, and drop them on set mornings."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `日本のゴミ分別ルールとマナー「${wordRaw}」の意味と実用英会話例文 | ${nameRaw} | Eagle Online`,
                description: `日本の可燃・不燃ごみの分け方、ペットボトルのキャップ外し、街頭にゴミ箱がない理由「${wordRaw}」の正しいマナーとスマートな日本語例文を徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japan Trash Separation Rules "${wordRaw}" Meaning, Hacks & Phrases | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese waste custom "${wordRaw}". Copy to clipboard, detailed English explanation, plastic bottle separation, and natural conversation examples for Tokyo and Kyoto travel.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/trash/${slug}${lang.suffix}.html`; // Map to trash folder
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the Japanese trash custom "${wordRaw}"?` : `ゴミ分別マナー「${wordRaw}」の意味は何ですか？`,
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
                "name": `Japanese Trash Separation & Etiquette: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Practical Japanese Civic Culture",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japan Waste Sorting, PET Bottle Rules & Littering Laws" : "日本のゴミの正しい分別の作法・可燃ゴミと不燃ゴミ・ペットボトルのキャップ分別",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/trash/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/trash/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/trash/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/trash/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/trash/${slug}"/>
    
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
            🗑️ ${isEn ? `Recycling Guide / ${item.category}` : `ゴミ分別マナー / ${item.category}`}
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Recycling Quiz' : '1問限定！ゴミ分別クイズ'}</h2>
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
                <p class="feedback-text" id="feedback-text" style="font-size: 1rem; line-height: 1.6; color: #d1d5db; margin: 0;"></p>
            </div>
        </div>
 
        <h3 style="font-size: 1.15rem; font-weight: 800; color: #fff; margin-top: 40px; margin-bottom: 16px; letter-spacing: -0.2px;">
            ${isEn ? 'Recommended Learning Resources' : 'あわせて読みたい日本語学習ガイド'}
        </h3>
        <div class="cross-links-grid">
            ${crossLinksHtml}
        </div>
    </div>
 
    <div class="footer">
        © 2026 Project Eagle. ${isEn ? 'All rights reserved. Powered by' : 'All rights reserved. Powered by'} <a href="${OFFICIAL_DOMAIN}" style="color: #fff; text-decoration: none; font-weight: bold;">Project Eagle</a>
    </div>

    <!-- CVR Floating Funnel Banner -->
    <div class="cvr-floating-banner" id="cvr-banner">
        <div class="banner-avatar">🦅</div>
        <div class="banner-body">
            <span class="banner-title">${isEn ? 'Put your skills to the test!' : '実用日本語力をテストしよう！'}</span>
            <span class="banner-text">${isEn ? 'Unlock Haruka\'s premium vocabulary cards & interactive JLPT quizzes on the official app.' : 'ハルカ部長とのサバイバルクイズに挑戦！今すぐ公式アプリで無料学習カードを解放。'}</span>
        </div>
        <a href="${OFFICIAL_DOMAIN}" class="banner-cta-btn" id="banner-cta">${isEn ? 'Play Free Now' : 'アプリを開いて挑戦'}</a>
    </div>

    <!-- Toast Notification -->
    <div class="toast-notification" id="toast-notify">
        <span style="font-size: 1.2rem;">✨</span>
        <span>${isEn ? 'Copied to clipboard!' : 'クリップボードにコピーしました！'}</span>
    </div>

    <script>
        function copyOnomato() {
            var text = document.getElementById("copy-target").innerText;
            navigator.clipboard.writeText(text).then(function() {
                var toast = document.getElementById("toast-notify");
                toast.classList.add("show");
                setTimeout(function() {
                    toast.classList.remove("show");
                }, 2000);
            });
        }

        var correctAnswerIdx = ${quiz.correctIndex};
        var hasAnswered = false;

        function checkAnswer(selectedIdx) {
            if (hasAnswered) return;
            hasAnswered = true;
            
            var btns = document.querySelectorAll(".quiz-option-btn");
            btns.forEach(function(btn, idx) {
                btn.disabled = true;
                if (idx === correctAnswerIdx) {
                    btn.classList.add("correct");
                } else if (idx === selectedIdx) {
                    btn.classList.add("incorrect");
                }
            });

            var isCorrect = selectedIdx === correctAnswerIdx;
            var feedback = document.getElementById("quiz-feedback");
            var icon = document.getElementById("feedback-icon");
            var title = document.getElementById("feedback-title");
            var text = document.getElementById("feedback-text");

            if (isCorrect) {
                icon.innerText = "🎉";
                title.innerText = "${isEn ? 'Correct!' : '正解！さすがです！'}";
                title.style.color = "#2ecc71";
                text.innerText = "${isEn ? quiz.explanationEn.replace(/"/g, '\\"') : quiz.explanation.replace(/"/g, '\\"')}";
            } else {
                icon.innerText = "😢";
                title.innerText = "${isEn ? 'Incorrect...' : '不正解...！残念！'}";
                title.style.color = "#e74c3c";
                text.innerText = "${isEn ? quiz.explanationEn.replace(/"/g, '\\"') : quiz.explanation.replace(/"/g, '\\"')}";
            }

            feedback.style.display = "block";
        }

        // CVR Float Banner Controller (triggers at 45% scroll)
        window.addEventListener('scroll', function() {
            var banner = document.getElementById("cvr-banner");
            var s = window.scrollY,
                d = document.documentElement.scrollHeight,
                c = document.documentElement.clientHeight;
            var scrollPercent = (s / (d - c)) * 100;
            
            if (scrollPercent >= 45) {
                banner.classList.add("show");
            }
        });
    </script>
</body>
</html>`;

            ensureDirectoryExistence(fullOutputPath);
            fs.writeFileSync(fullOutputPath, html, 'utf8');
            totalGenerated++;
        }
    }

    console.log(`✅ Pre-rendered ${totalGenerated} Japanese Trash Separation & Hacks SEO pages successfully!`);
    return totalGenerated;
}


generateAll().catch(err => {
    console.error(err);
    process.exit(1);
});
