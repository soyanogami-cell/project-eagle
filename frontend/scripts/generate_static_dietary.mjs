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

// 12 Bilingual High-Quality Dietary & Food Allergies Quizzes
const DIETARY_QUIZZES = {
  "vegan": {
    "question": "日本国内のレストランで「ヴィーガン（Vegan）」の食事を頼む際、最も注意すべき『隠れた調味料』はどれですか？",
    "questionEn": "What is the most critical hidden seasoning to look out for when ordering vegan food at a Japanese diner?",
    "options": [
      "うどんのつゆやタレ、味噌汁に含まれている「かつお節（魚）の出汁（Dashi）」",
      "日本のドレッシングに含まれる純粋なオリーブオイル",
      "白米に輝きを与えるために使用されるバターの成分",
      "お茶に大量に溶かされている蜂蜜の甘み"
    ],
    "optionsEn": [
      "Bonito fish stock ('katsuo dashi') found inside noodle broths, dipping sauces, and miso soups",
      "Organic cold-pressed olive oil used inside standard salad dressings",
      "Dairy butter spread over white rice to give it a shiny texture",
      "Raw natural honey dissolved inside hot green tea drinks"
    ],
    "correctIndex": 0,
    "explanation": "和食では、一見野菜や豆腐だけの料理（味噌汁、煮物、うどんなど）であっても、魚の「かつお出汁」が使われていることがほとんどであるため、ヴィーガンやベジタリアンの人は細心の確認が必要です。",
    "explanationEn": "Even simple vegetable stews or tofu stews rely heavily on fish-derived bonito dashi for deep umami flavoring, making active ingredient checks essential."
  },
  "dashi": {
    "question": "日本の味噌汁やうどんのつゆに使われる、最も代表的な『動物性（魚）』の出汁（Dashi）の原料はどれですか？",
    "questionEn": "What is the most representative animal-derived ingredient used to extract Japanese dashi broth for miso soup?",
    "options": [
      "乾燥させた鰹（かつお）を薄く削った「鰹節（かつおぶし）」",
      "昆布（こんぶ）という海の海藻",
      "乾燥させた干し椎茸（しいたけ）",
      "牛肉の骨を長時間煮込んだエキス"
    ],
    "optionsEn": [
      "Thinly shaved dried bonito fish flakes ('katsuobushi')",
      "Giant edible sea kelp ('konbu')",
      "Dehydrated traditional shiitake mushrooms",
      "Roasted beef marrow bones simmered for long hours"
    ],
    "correctIndex": 0,
    "explanation": "日本の代表的な出汁の原料は「鰹節（動物性・魚）」と「昆布（植物性）」です。昆布出汁や椎茸出汁だけで作られたスープであればベジタリアンやヴィーガンも安心して召し上がれます。",
    "explanationEn": "While 'konbu' (kelp) is plant-based, the standard 'katsuobushi' (bonito) is strictly fish-based, which poses issues for vegans and vegetarians."
  },
  "halal": {
    "question": "イスラム教徒（ムスリム）が日本食を食べる際、醤油やスープ、タレの原材料で最も避けるべき代表的な「みりん（Mirin）」に含まれる成分は？",
    "questionEn": "What component in sweet 'Mirin' cooking sauce must Halal observers strictly avoid when dining in Japan?",
    "options": [
      "醸造の過程で生み出される「アルコール」成分",
      "砂糖の甘み成分",
      "大豆のタンパク質",
      "牛脂（牛の脂肪）のエキス"
    ],
    "optionsEn": [
      "The 'alcohol' content naturally produced during the fermentation process",
      "The refined sugar content added for sweetness",
      "The natural soy protein extracted from legumes",
      "The raw beef tallow fats blended into the liquid glaze"
    ],
    "correctIndex": 0,
    "explanation": "「みりん（味醂）」や「料理酒」は醸造アルコールを含んでおり、ハラルの基準でアルコール摂取は禁忌とされているため、調味料にアルコール分が残留しているメニューは避ける必要があります。",
    "explanationEn": "Standard Japanese cooking sake and mirin rely on fermented alcohol. Devout Halal observers seek soy sauces and marinades brewed strictly alcohol-free."
  },
  "soba-allergy": {
    "question": "日本のうどん屋で「そばアレルギー（Soba Allergy）」を持つ人が、注文時に店員に絶対確認すべき『クロスコンタミネーション』の原因は？",
    "questionEn": "What high-risk source of cross-contamination must someone with a severe buckwheat (Soba) allergy verify at a noodle shop?",
    "options": [
      "うどんと蕎麦を「同じお湯（同じ茹で釜）」で並行して茹でていないか",
      "うどんの麺をこねる際に、店員がプラスチック手袋をはめているか",
      "うどんのスープの中に牛乳の成分が混ざっていないか",
      "蕎麦のつゆに大量の唐辛子が入っているか"
    ],
    "optionsEn": [
      "Whether the udon noodles are boiled in the exact same hot water tank as the buckwheat (soba) noodles",
      "Whether the chef wears disposable plastic gloves when kneading the raw udon dough",
      "Whether cow milk proteins are secretly mixed into the warm udon broth",
      "Whether the cold dipping sauce contains excessive chili pepper spices"
    ],
    "correctIndex": 0,
    "explanation": "多くのうどん・そば店では、同じ茹で釜を共有して麺を茹でています。そば湯が溶け出したお湯でうどんを茹でると、重篤なアレルギー反応を起こすため、店員への釜の確認が絶対に欠かせません。",
    "explanationEn": "Many noodle shops boil both types of noodles in the same shared vat. Microscopic amounts of dissolved buckwheat starch can easily trigger acute anaphylactic reactions."
  },
  "gluten-free": {
    "question": "日本の伝統的な調味料「醤油（Shoyu）」の一般的な主原料の中に含まれており、グルテンフリーを実践する人が避けるべき食材は？",
    "questionEn": "Which standard raw ingredient in traditional Japanese soy sauce (Shoyu) is the main source of gluten that celiacs must avoid?",
    "options": [
      "「小麦（Komugi）」",
      "「大豆（Daizu）」",
      "「食塩」",
      "「かつお節のエキス」"
    ],
    "optionsEn": [
      "\"Wheat\" (Komugi)",
      "\"Soybeans\" (Daizu)",
      "\"Salt\" (Enbun)",
      "\"Bonito fish extract\""
    ],
    "correctIndex": 0,
    "explanation": "一般的な日本の醤油は「大豆」と「小麦」を等倍近くでブレンドして発酵させます。グルテンフリーに対応するためには、小麦を使わずに大豆と塩だけで作る「たまり醤油（Tamari）」などを代用する必要があります。",
    "explanationEn": "Standard soy sauce is brewed with crushed wheat grains. Gluten-free individuals look for wheat-free 'Tamari Shoyu' which is brewed exclusively using soybeans and sea salt."
  },
  "seafood-allergy": {
    "question": "日本の居酒屋で「甲殻類（エビ・カニ）アレルギー」の人が、お好み焼きや天ぷらを注文する際のリスクは？",
    "questionEn": "What hidden risk should travelers with a severe shellfish (shrimp/crab) allergy consider when ordering tempura or okonomiyaki?",
    "options": [
      "お好み焼きの生地（バッター）に「アミエビ（小さな干しエビ）」やエビの出汁が隠し味として練り込まれていること",
      "お好み焼きの上のキャベツが海の中で栽培されていること",
      "天ぷらの衣がすべてロブスターの殻を粉末にして作られていること",
      "醤油の代わりにカニの煮汁がそのまま卓上に常備されていること"
    ],
    "optionsEn": [
      "Tiny dried krill/shrimp ('ami-ebi') or shrimp powder mixed directly into the savory batter as a flavor enhancer",
      "The shredded cabbage inside okonomiyaki being harvested directly from the deep ocean floor",
      "The crunchy tempura flour coating being milled entirely from crushed lobster shells",
      "Bottled liquid crab soup being placed on dining tables instead of standard soy sauce"
    ],
    "correctIndex": 0,
    "explanation": "お好み焼きやたこ焼きの生地、和食のふりかけなどには、隠し味や出汁として粉末のエビや乾燥アミエビが練り込まれていることが非常に多く、メニュー表記にない場合もあるため要注意です。",
    "explanationEn": "Diners often mix dry powdered krill/shrimp ('ami-ebi') straight into the wet batter to boost umami. Always ask for complete exclusion when ordering okonomiyaki."
  },
  "vegetarian": {
    "question": "日本の和食店で「ベジタリアン（Vegetarian）」の人が、普通のサラダや温豆腐を注文する際の注意点は？",
    "questionEn": "What caution should vegetarians observe when ordering green salads or warm tofu in casual Japanese diners?",
    "options": [
      "トッピングとして「かつお節（魚）」や「ベーコン片」が最初から振りかけられていることが多いこと",
      "日本のサラダのレタスには、牛肉のタンパク質が注射されていること",
      "豆腐の主原料が、大豆ではなく鶏肉のミンチで固められていること",
      "サラダドレッシングの9割がハチミツだけで作られていること"
    ],
    "optionsEn": [
      "Dishes are frequently garnished with dried bonito fish flakes ('katsuobushi') or bacon bits by default",
      "Japanese garden lettuce leaves are chemically injected with beef proteins for flavor",
      "Casual tofu blocks are molded from ground chicken meat paste instead of soybeans",
      "Nearly 90% of local salad dressings are composed purely of raw bee honey"
    ],
    "correctIndex": 0,
    "explanation": "日本では豆腐やサラダ、お浸しの上におもてなしとして「かつお節」をトッピングすることが極めて一般的です。ベジタリアンの方は「かつお節をのせないでください」と伝える必要があります。",
    "explanationEn": "Topping savory dishes like cold tofu (Hiyayakko) or blanched spinach with shaved dried bonito flakes is an automatic culinary habit in Japan. Always ask to skip it."
  },
  "ingredients": {
    "question": "日本のスーパーやお土産売り場で、食品パッケージの裏の「原材料名（Ingredients）」に豚肉が含まれていることを示す漢字は？",
    "questionEn": "Which Kanji character printed in the 'Ingredients' list on the back of Japanese food packages indicates the presence of pork?",
    "options": [
      "「豚肉（豚）」",
      "「牛肉（牛）」",
      "「鶏肉（鶏）」",
      "「魚肉（魚）」"
    ],
    "optionsEn": [
      "\"豚肉\" (Pork/Pig)",
      "\"牛肉\" (Beef/Cow)",
      "\"鶏肉\" (Chicken/Bird)",
      "\"魚肉\" (Fish meat)"
    ],
    "correctIndex": 0,
    "explanation": "「豚（ぶた / トン）」という漢字が豚肉製品を表します。「豚肉」「ポークエキス」「ラード（豚脂）」などはすべて避ける必要があります。",
    "explanationEn": "The kanji '豚' represents pig/pork. Look out for words like '豚肉' (pork meat), 'ポークエキス' (pork extract), or '豚脂/ラード' (lard/pork fat)."
  },
  "alcohol-free": {
    "question": "ハラル対応やアレルギーのために料理の「アルコール（みりん・酒）」の有無を確認する際、加熱調理されたタレに対する注意点は？",
    "questionEn": "When checking for cooking alcohol due to dietary guidelines or severe allergies, what should you keep in mind regarding simmered sauces?",
    "options": [
      "煮沸（加熱）されてアルコール分が飛んでいても、宗教上・アレルギー上の微量残留リスクがあること",
      "加熱された料理用お酒は、すべて甘いジュースに化学変化すること",
      "日本国内のタレのアルコールは、すべて無害の純水に変化すること",
      "みりんは加熱されると、牛肉のエキスに変化すること"
    ],
    "optionsEn": [
      "Even if boiled to evaporate spirits, microscopic traces of alcohol can remain, posing a religious or allergic risk",
      "Boiled cooking sake chemically transforms entirely into sweet, non-alcoholic fruit juice",
      "National laws guarantee all sauce alcohol instantly turns into pristine, harmless pure water",
      "Sweet cooking mirin automatically transforms into liquid beef extract when heated"
    ],
    "correctIndex": 0,
    "explanation": "みりんや日本酒は加熱（煮切り）によりアルコールの大部分が蒸発しますが、ごく微量に残留することがあります。極度に厳格な食事規律を守る場合は、みりん・酒不使用のメニューを求めるのが安全です。",
    "explanationEn": "While boiling evaporates the vast majority of ethanol, minor traces can persist in thick glazes. Devout guests look for dishes brewed completely without mirin or sake."
  },
  "nut-allergy": {
    "question": "日本のスーパーやレストランで「落花生（ピーナッツ）」のアレルギーを自己申告する際に使用する、最も一般的な日本語の名称は？",
    "questionEn": "What is the most common Japanese term used to declare a severe 'Peanut' allergy at a local restaurant?",
    "options": [
      "「落花生（らっかせい）」または「ピーナッツ」",
      "「栗（くり）」",
      "「胡麻（ごま）」",
      "「大豆（だいず）」"
    ],
    "optionsEn": [
      "\"Rakkasei\" or \"Pīnattsu\"",
      "\"Kuri\" (Chestnut)",
      "\"Goma\" (Sesame)",
      "\"Daizu\" (Soybean)"
    ],
    "correctIndex": 0,
    "explanation": "ピーナッツは「落花生（らっかせい）」や英語由来の「ピーナッツ」と呼ばれます。食品表示法においても「特定原材料（アレルギー義務表示7品目）」に指定されており、非常に警戒されます。",
    "explanationEn": "Peanuts are called 'Rakkasei' or 'Pīnattsu' in Japan. Bucking traditional expectations, it is strictly classified as a high-potency mandatory labeled allergen."
  },
  "non-alcoholic-beer": {
    "question": "お酒を飲まない人が、日本の居酒屋で「アルコール0.00%」のノンアルコール飲料を探す際、最も確実なメニュー表記は？",
    "questionEn": "What is the safest menu label to search for when seeking a guaranteed '0.00% alcohol-free' drink at a Japanese Izakaya?",
    "options": [
      "「ノンアルコール（Non-Alcohol）」または「アルコール 0.00%」",
      "「微アルコール（Low-Alcohol）」",
      "「生ビール（Draft Beer）」",
      "「サワー（Sour）」"
    ],
    "optionsEn": [
      "\"Non-Alcoholic\" (ノンアルコール) or \"Alcohol 0.00%\"",
      "\"Slightly Alcoholic\" (微アルコール)",
      "\"Draft Beer\" (生ビール)",
      "\"Sour\" (サワー)"
    ],
    "correctIndex": 0,
    "explanation": "「ノンアルコール」かつ「0.00%」と記載されている製品（アサヒドライゼロ等）は完全にアルコールを含みません。「微アル」と書かれた飲料は少量のアルコール（0.5%等）を含んでいるため要注意です。",
    "explanationEn": "'Non-Alcohol' drinks labeled '0.00%' contain zero trace ethanol. Note that 'Low-Alcohol' (微アルコール) still contains minor amounts (e.g. 0.5%)."
  },
  "separate-sauce": {
    "question": "料理の上にかかっているタレやドレッシングを、自分で調整するために「別のお皿」で出してもらう際、店員にかけるスマートな言葉は？",
    "questionEn": "What is the correct Japanese phrase to request that salad dressings or dipping sauces be served on the side?",
    "options": [
      "「ドレッシング（ソース）は別皿（Betsuzara）でお願いします」",
      "「お皿を全部洗ってください」",
      "「料理をすべてキャンセルしてください」",
      "「ソースをゴミ箱に捨ててください」"
    ],
    "optionsEn": [
      "\"Dressing (sauce) wa betsuzara de onegai shimasu\" (Please serve the dressing/sauce on a separate plate)",
      "\"Oshara o zenbu aratte kudasai\" (Please wash all the dishes)",
      "\"Ryouri o subete kyanseru shite kudasai\" (Please cancel all the dishes)",
      "\"Sōsu o gomibako ni sutete kudasai\" (Please throw the sauce into the trash can)"
    ],
    "correctIndex": 0,
    "explanation": "「別皿（べつざら - Betsuzara）」でドレッシングやソースをお願いすることで、アレルギー源や好まない油、特定の添加物を自分で見極め、避けることができます。",
    "explanationEn": "Asking for dressings 'Betsuzara' (on the side/separate dish) is a standard, polite customization widely accepted in casual restaurants."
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
    console.log('🥗 Starting Dietary & Food Allergies SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_dietary.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Dietary data file at src/data/seo_vocab_dietary.js');
        return;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_DIETARY;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#e67e22'; // Warm Modern Orange

        const quiz = DIETARY_QUIZZES[slug] || {
            question: "和食における食事制限に関する正しい知識は？",
            questionEn: "What is correct regarding dietary rules in Japanese food?",
            options: ["かつお出汁を避ける", "醤油には小麦が含まれない", "ハラルでもみりんは安全", "そばアレルギーは軽症である"],
            optionsEn: ["Avoid bonito dashi stock", "Soy sauce contains zero wheat", "Mirin is safe for Halal", "Soba allergy is always mild"],
            correctIndex: 0,
            explanation: "和食には魚ベースの出汁が多く使用されており、醤油には小麦が含まれているため、確認が必要です。",
            explanationEn: "Fish broth is prevalent in savory courses, and standard soy sauce contains fermented wheat."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `和食の食事制限「${wordRaw}」の意味・アレルギーの伝え方と会話例文 | ${nameRaw} | Eagle Online`,
                description: `日本旅行中・滞在中の外食時に役立つ「${wordRaw}」の正しい意味、かつお出汁の有無確認、ヴィーガン・ハラル対応、そば・グルテンアレルギーのスマートな自己申告会話（日本語・英語・発音付き）を徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japanese Dietary Restrictions "${wordRaw}" Guide, Allergies & Dining Phrases | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese dining and food allergy survival phrase "${wordRaw}". Copy to clipboard, detailed English explanation, restaurant etiquette, and natural food ordering dialogue examples.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/dietary/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What does the dining term "${wordRaw}" mean in Japanese cuisine?` : `和食の食事制限・アレルギー用語「${wordRaw}」の正しい意味は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `How do you declare "${wordRaw}" at a Japanese restaurant?` : `和食レストランで「${wordRaw}」に関わる食物アレルギーや食事規律を伝える正しい表現は？`,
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
                "name": `Japanese Dietary Restrictions & Food Allergies: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Beginner / Intermediate Practical Dining Japanese",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Dining Etiquette, Food Allergy Declaration, Vegan & Halal Inquiries, Soy/Wheat Checks" : "和食の出汁（だしの有無）確認・食物アレルギー自己申告・ヴィーガンハラル外食マナー",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/dietary/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/dietary/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/dietary/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/dietary/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/dietary/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #2b1d11 0%, #0d0905 100%);
            color: #f6efe9;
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
            background: linear-gradient(135deg, ${color} 0%, #200f02 100%);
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
            color: #ebdbe5;
            margin: 0 0 16px 0;
            color: #ebdcd1;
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
            background: linear-gradient(135deg, #2b1d11 0%, #0d0905 100%);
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
            background: rgba(18, 12, 7, 0.55);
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
            background: linear-gradient(135deg, ${color} 0%, #2b1d11 100%);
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
            color: #ebdcd1;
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
            🥗 ${isEn ? `Dietary Info / ${item.category}` : `食事制限・アレルギー / ${item.category}`}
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
            <h2 class="card-h2">📖 ${isEn ? 'Meaning & Dining Guidelines' : '感覚的な意味と解説'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>
 
        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">💡 ${isEn ? 'Culinary Origin & Dashi Culture' : '社会的背景・和食文化'}</h2>
            <p class="card-text">
                ${isEn ? item.originEn : item.origin}
            </p>
        </div>
 
        <!-- How to Use Card -->
        <div class="content-card">
            <h2 class="card-h2">💬 ${isEn ? 'Ordering Dialogue Examples' : 'レストランでの注文対話例文'}</h2>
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Food Quiz' : '1問限定！和食アレルギー＆食事制限クイズ'}</h2>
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
                <p class="feedback-explanation" id="feedback-explanation" style="font-size: 0.95rem; line-height: 1.6; color: #ebdcd1; margin-bottom: 20px;"></p>
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, ${color} 0%, #2b1d11 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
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
        <div class="banner-avatar">🥗</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Master Dining Japanese with Haruka! 🥗' : 'ハルカ部長と和食ダイニング日本語！ 🥗'}</div>
            <div class="banner-text">${isEn ? 'Learn how to declare allergies, ask for vegan/halal menu, and custom orders with total ease!' : '出汁の確認、ヴィーガン・ハラル、小麦・そばアレルギー申告の日本語を完璧にマスターしよう！'}</div>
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
 
    console.log(`🎉 Generated ${totalGenerated} static dietary guide HTML files!`);
}
 
generateAll().catch(err => {
    console.error('❌ Error during dietary pages generation:', err);
});
