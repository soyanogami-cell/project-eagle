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

// 12 Bilingual High-Quality Festivals & Cultural Events Quizzes
const FESTIVALS_QUIZZES = {
  "natsu-matsuri": {
    "question": "日本の「夏祭り（Natsu Matsuri）」の歴史的な起源として、最も一般的な宗教的背景はどれですか？",
    "questionEn": "What is the primary historical religious background that originated traditional Japanese 'Summer Festivals'?",
    "options": [
      "猛暑期の「病気（疫病）」や「台風・害虫」の害を防ぎ、健康長寿を神仏に祈る厄除け",
      "冬の積雪を防ぎ、早く春を呼び込むための祈祷儀式",
      "海外からの貿易船を歓迎し、大都市で物産展を開催するため",
      "新しい王様が即位したことを、全国民に知らせるためのお祝い"
    ],
    "optionsEn": [
      "Purification rituals to banish midsummer epidemics, crop-damaging typhoons, and agricultural pests",
      "Winter rituals designed to melt snow early and invite the spring season",
      "A merchant ceremony welcoming cargo ships to hold import exhibitions",
      "A nationwide notification block party celebrating the coronation of a new Emperor"
    ],
    "correctIndex": 0,
    "explanation": "夏祭りの多くは、衛生環境が悪化しやすい夏場に疫病や災害が起きないよう、神社の神様を祀って健康を祈願する「疫病退散・厄除け」の儀式がルーツとなっています。",
    "explanationEn": "Historically, hot humid summers in Japan caused high mortality from infectious diseases and storm damage, leading Shinto shrines to hold intense purification block parties."
  },
  "gion-matsuri": {
    "question": "京都のユネスコ世界無形文化遺産「祇園祭（Gion Matsuri）」で、動く美術館と呼ばれる巨大な山車の名称は？",
    "questionEn": "What is the name of the massive, ornate ritual float parades registered as a UNESCO Intangible Cultural Heritage in Kyoto's Gion Festival?",
    "options": [
      "「山鉾（やまほこ - Yamaboko）」",
      "「神輿（みこし）」",
      "「提灯（ちょうちん）」",
      "「屋台（やたい）」"
    ],
    "optionsEn": [
      "\"Yamaboko\" (Halberd and Mountain Floats)",
      "\"Mikoshi\" (Portable Shrines)",
      "\"Chochin\" (Paper Lanterns)",
      "\"Yatai\" (Street Food Stalls)"
    ],
    "correctIndex": 0,
    "explanation": "祇園祭の最大の見どころは「山鉾（やまほこ）」の巡行です。豪華な西陣織などの美術品で飾られた巨大な山車が、京都の大通りを豪快に曲がる「辻回し（つじまわし）」は圧巻です。",
    "explanationEn": "The parades showcase 'Yamaboko' floats—towering, richly decorated vehicles. The dramatic 90-degree turning of these multi-ton structures on wooden logs ('Tsujimawashi') is legendary."
  },
  "ohanami": {
    "question": "日本の春の風物詩「お花見（Ohanami）」について、一般の公園でピクニックをする際、最も深刻なマナー違反とされる行動は？",
    "questionEn": "What is considered the most serious breach of etiquette when enjoying an 'Ohanami' cherry blossom picnic in a public park?",
    "options": [
      "桜の木を傷つけたり、枝を折って持ち帰る、または花びらをむしり取ること",
      "桜の木の写真を一眼レフカメラで何枚も撮影すること",
      "自分で作ったお弁当をシートの上で静かに食べること",
      "公園の入り口で、桜の品種名を大声で読み上げること"
    ],
    "optionsEn": [
      "Damaging the cherry trees, breaking off branches to take home, or tearing off delicate flower petals",
      "Taking multiple high-resolution photos of the blossoms with a professional camera",
      "Eating homemade bento picnic lunches quietly with family on your plastic tarp",
      "Loudly reading the botanical species names of the cherry trees at the park entrance gate"
    ],
    "correctIndex": 0,
    "explanation": "桜の枝は非常に繊細で、折れたり傷つくとそこから菌が入って木全体が枯れる原因になります。「桜は触らずに目で楽しむ」のが日本のお花見の鉄則マナーです。",
    "explanationEn": "Cherry trees are extremely susceptible to rot and bacterial infections. Touching or breaking branches is highly offensive; viewers must enjoy the blossoms purely visually."
  },
  "tanabata": {
    "question": "毎年7月7日の「七夕（Tanabata）」において、笹の葉に願い事を書いて吊るすための細長いカラフルな色紙の名前は？",
    "questionEn": "What is the name of the colorful, long strips of paper hung on bamboo leaves to declare wishes during 'Tanabata' on July 7?",
    "options": [
      "「短冊（たんざく - Tanzaku）」",
      "「折り紙（おりがみ）」",
      "「絵馬（えま）」",
      "「御朱印（ごしゅいん）」"
    ],
    "optionsEn": [
      "\"Tanzaku\" (Paper Strips)",
      "\"Origami\" (Folding Paper)",
      "\"Ema\" (Votive Wooden Plaques)",
      "\"Goshuin\" (Sacred Shrine Stamps)"
    ],
    "correctIndex": 0,
    "explanation": "七夕では、五色の「短冊（たんざく）」に願い事を書き、成長の早い笹（竹）に結びつけることで、願いが天に届くと信じられています。江戸時代の習字の上達祈願が一般化したものです。",
    "explanationEn": "We call these wish-writing sheets 'Tanzaku'. Five colored papers represent Shinto/Daoist cosmic elements, tied to fast-growing bamboo reaching up to the gods."
  },
  "obon": {
    "question": "日本の夏の仏教行事「お盆（Obon）」の期間中、先祖の霊があの世とこの世を迷わずに往復できるようにナスやキュウリで作る動物の模型の総称は？",
    "questionEn": "What are the traditional vegetable models made of cucumbers and eggplants during 'Obon' called, representing animals for ancestral spirits?",
    "options": [
      "「精霊馬（しょうりょううま - Shōryō-uma）」",
      "「盆栽（ぼんさい）」",
      "「招き猫（まねきねこ）」",
      "「達磨（だるま）」"
    ],
    "optionsEn": [
      "\"Shōryō-uma\" (Spirit Mounts)",
      "\"Bonsai\" (Miniature Trees)",
      "\"Maneki-neko\" (Beckoning Cats)",
      "\"Daruma\" (Votive Dharma Dolls)"
    ],
    "correctIndex": 0,
    "explanation": "キュウリは「足の速い馬（先祖が早く帰ってこられるように）」、ナスは「歩みの遅い牛（あの世にゆっくり名残惜しく戻れるように）」に見立てられ、「精霊馬（しょうりょううま）」と呼びます。",
    "explanationEn": "We call them 'Shōryō-uma'. The cucumber horse speeds the ancestor home, while the slow eggplant cow carries the heavy offerings gently back to the spirit world."
  },
  "oomisoka": {
    "question": "12月31日の「大晦日（Oomisoka）」に食べる、寿命を伸ばし今年の厄災を断ち切ることを祈願する日本伝統の麺類は？",
    "questionEn": "What traditional Japanese noodle dish is eaten on New Year's Eve (December 31) to pray for longevity and slice away the past year's bad luck?",
    "options": [
      "「年越しそば（Toshikoshi Soba）」",
      "「冷やし中華」",
      "「博多とんこつラーメン」",
      "「讃岐うどん」"
    ],
    "optionsEn": [
      "\"Toshikoshi Soba\" (New Year's Eve Buckwheat Noodles)",
      "\"Hiyashi Chuka\" (Chilled Summer Noodles)",
      "\"Hakata Tonkotsu Ramen\" (Pork Broth Ramen)",
      "\"Sanuki Udon\" (Thick Wheat Noodles)"
    ],
    "correctIndex": 0,
    "explanation": "細く長く伸びる「蕎麦（そば）」は長寿健康のシンボルであり、また切れやすいため「今年の苦労や厄災をすっぱり断ち切る」という意味を込めて大晦日の夜に「年越しそば」を食べるのが国民的定番です。",
    "explanationEn": "Long, thin 'Toshikoshi Soba' is consumed on December 31. Because buckwheat noodles break easily under a bite, they symbolize cleanly severing the year's struggles."
  },
  "joyanokane": {
    "question": "大晦日の深夜にお寺で突かれる「除夜の鐘（Joya no Kane）」の回数が、仏教の教えに基づき「108回」とされている理由は？",
    "questionEn": "Why do Zen temples strike the heavy bronze 'Joya no Kane' bells exactly 108 times on New Year's Eve?",
    "options": [
      "人間の心の中にある、欲望や悩みなどの邪念「煩悩（ぼんのう）」の数とされるから",
      "日本に存在する有名な神社の総数が「108」だから",
      "大晦日の時間がちょうど「108分間」と定められているから",
      "鐘を突く僧侶の人数が全国一律で108名と決められているから"
    ],
    "optionsEn": [
      "Because 108 represents the number of earthly desires and spiritual defilements ('Bonno') in human hearts",
      "Because the total count of famous Shinto shrines in Japan is exactly 108",
      "Because New Year's Eve is legally restricted to a duration of 108 minutes",
      "Because Shinto law mandates that exactly 108 monks must take turns striking the bell"
    ],
    "correctIndex": 0,
    "explanation": "仏教では、人間に苦しみや惑いを与える心の垢（欲望、怒り、妬みなど）を「煩悩（ぼんのう）」と呼び、その数が108あるとされます。除夜の鐘を1回突くごとに、煩悩が1つ消え去ると信じられています。",
    "explanationEn": "Under Buddhist theology, humans possess 108 worldly sins or distractions ('Bonno'). Rings of the temple bell disperse these one by one, purifying minds for the New Year."
  },
  "awa-odori": {
    "question": "徳島県の「阿波踊り（Awa Odori）」の有名な伝統の掛け声「踊る阿呆に見る阿呆、同じ阿呆なら…」に続く、祭り精神を表すフレーズは？",
    "questionEn": "What is the rest of the famous Awa Odori slogan: 'The dancing fool and the viewing fool, since both are fools...?'",
    "options": [
      "「踊らな損々（おどらなそんそん！）」",
      "「早く家に帰ろう」",
      "「静かに見学しよう」",
      "「お金を節約しよう」"
    ],
    "optionsEn": [
      "\"Odorana son son!\" (You lose if you do not dance!)",
      "\"Let's go home early!\"",
      "\"Let's spectate quietly!\"",
      "\"Let's save our money!\""
    ],
    "correctIndex": 0,
    "explanation": "「同じアホ（愚か者）なら、一緒に飛び込んで踊らなきゃ大損だ！」という意味の「踊らな損々（おどらなそんそん）」が正解です。観客も巻き込んで全員で熱狂する阿波踊りの開放的な魅力が詰まっています。",
    "explanationEn": "'Odorana son son' means 'you are losing out if you don't join the dance!' Encouraging absolute community-wide participation in the street parade."
  },
  "hatsumode": {
    "question": "お正月に神社へ参拝する「初詣（Hatsumode）」で、多くの日本人が行う運勢占いの定番アイテムは？",
    "questionEn": "What highly popular fortune-telling paper strip is drawn by millions during 'Hatsumode' shrine visits?",
    "options": [
      "「おみくじ（Omikuji）」",
      "「お守り（Omamori）」",
      "「絵馬（Ema）」",
      "「お札（Ofuda）」"
    ],
    "optionsEn": [
      "\"Omikuji\" (Fortune Paper)",
      "\"Omamori\" (Amulet Bag)",
      "\"Ema\" (Votive Tablet)",
      "\"Ofuda\" (Household Talisman)"
    ],
    "correctIndex": 0,
    "explanation": "「おみくじ」を引いて、大吉（最も幸運）から大凶（警告）までのその年の運勢を占います。悪い結果を引いた場合は、境内の指定された紐や木に結びつけることで厄を払うのが一般的です。",
    "explanationEn": "Drawing 'Omikuji' checks your yearly destiny. If you pull a less-fortunate card (like Kyo), tying it to a designated shrine fence leaves the bad luck behind."
  },
  "yatai": {
    "word": "Festival Stalls",
    "question": "日本の夏祭りや初詣の「屋台（Yatai - 出店）」で買い物をする際、支払いで最も好まれる（マナーに沿う）通貨形態はどれですか？",
    "questionEn": "What currency format is most highly preferred and practical when purchasing street foods at crowded Japanese 'Yatai' stalls?",
    "options": [
      "100円玉や500円玉、1000円札などの「小銭・現金」",
      "海外発行のゴールドクレジットカード",
      "高額な1万円札の連打",
      "母国の個人用小切手（サイン付き）"
    ],
    "optionsEn": [
      "Coins and small bills like 100-yen, 500-yen coins, and 1,000-yen cash bills",
      "International premium gold credit cards",
      "Spamming large-denomination 10,000-yen paper bills for tiny snacks",
      "A signed personal bank check from your home country"
    ],
    "correctIndex": 0,
    "explanation": "お祭りの屋台は移動式テントであり、お釣り用の大量のキャッシュを持ち合わせていないことが多いため、スマートに100円玉や500円玉で支払うと、店主から大変喜ばれ感謝されます。",
    "explanationEn": "Yatai stalls operating out of temporary structures highly appreciate exact change coins (100/500 yen), ensuring swift lines and avoiding change shortages."
  },
  "mikoshi": {
    "question": "お祭りの際に「神輿（Mikoshi）」と呼ばれる神聖な木製の乗り物をかつぐ氏子たちが、掛け声として最も頻繁に叫ぶのは？",
    "questionEn": "What powerful, unified chant do Japanese shrine-bearers shout while carrying the heavy golden 'Mikoshi'?",
    "options": [
      "「ワッショイ！ワッショイ！（Wasshoi!）」",
      "「乾杯！（Kanpai!）」",
      "「いらっしゃいませ！」",
      "「こんにちは！」"
    ],
    "optionsEn": [
      "\"Wasshoi! Wasshoi!\"",
      "\"Kanpai!\" (Cheers!)",
      "\"Irasshaimase!\" (Welcome!)",
      "\"Konnichiwa!\" (Hello!)"
    ],
    "correctIndex": 0,
    "explanation": "神輿担ぎの定番の掛け声は「ワッショイ（和一緒背、和を背負う等の諸説あり）」です。氏子たちが一致団結して神輿を激しく揺らし、神様の威光を町中に広げて厄を払います。",
    "explanationEn": "The primary chant is 'Wasshoi'. Bearers violently shake the shrine on their shoulders, which is Shinto-theologically believed to energize the resident deity."
  },
  "hinamatsuri": {
    "question": "3月3日の「ひな祭り（Hinamatsuri）」において、女の子の幸福を祈るために飾られる伝統的な宮廷人形の総称は？",
    "questionEn": "What is the term for the historical imperial court dolls displayed on multi-tiered platforms during the March 3 Girls' Festival?",
    "options": [
      "「雛人形（ひなにんぎょう - Hina-ningyō）」",
      "「案山子（かかし）」",
      "「五月人形」",
      "「超合金ロボット」"
    ],
    "optionsEn": [
      "\"Hina-ningyō\" (Hina Dolls)",
      "\"Kakashi\" (Scarecrows)",
      "\"Gogatsu-ningyō\" (May Warriors)",
      "\"Chogokin Robot\" (Super-alloy toy robots)"
    ],
    "correctIndex": 0,
    "explanation": "「雛人形（ひなにんぎょう）」をひな壇に飾ります。最上段の「内裏雛（お内裏様とお雛様）」は天皇と皇后を表しており、平安時代の優雅な宮廷貴族の装束や調度品が再現されています。",
    "explanationEn": "We call them 'Hina-ningyō'. The top tier replicates the Emperor and Empress of the Heian court in exquisite layered silk robes."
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
    console.log('🎏 Starting Festivals & Cultural Events SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_festivals.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Festivals data file at src/data/seo_vocab_festivals.js');
        return;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_FESTIVALS;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#ff7675'; // Festival Crimson Red

        const quiz = FESTIVALS_QUIZZES[slug] || {
            question: "日本の伝統行事に関する正しい知識は？",
            questionEn: "What is correct regarding Japanese festivals?",
            options: ["初詣でおみくじを引く", "お花見の枝を折る", "除夜の鐘を1回だけ突く", "神輿担ぎで静かに歩く"],
            optionsEn: ["Draw Omikuji during Hatsumode", "Break branches off cherry trees", "Strike Joya bells only once", "Walk silently carrying the Mikoshi"],
            correctIndex: 0,
            explanation: "お正月最初の参拝（初詣）でおみくじを引いて一年の運勢を占うのが伝統です。",
            explanationEn: "It is traditional to draw 'Omikuji' paper fortunes to check destiny during the first shrine visit."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `日本の年中行事・祭り用語「${wordRaw}」の意味・体験マナーと会話例文 | ${nameRaw} | Eagle Online`,
                description: `日本の素晴らしい伝統文化・季節行事「${wordRaw}」の正しい意味、お花見・初詣の参拝作法、お祭りの神輿や屋台での買い方マナー、歴史的語源について日英対訳・音声付きで徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japanese Festivals "${wordRaw}" Guide, Matsuri Etiquette & Culture Phrases | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese traditional festival and seasonal event phrase "${wordRaw}". Copy to clipboard, detailed English cultural origins, matsuri context, and natural conversational dialogue examples.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/festivals/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the cultural meaning of "${wordRaw}" in Japan?` : `日本の年中行事・伝統祭り用語「${wordRaw}」の正しい意味は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `How do you experience "${wordRaw}" politely in Japan?` : `日本でお祭りや「${wordRaw}」を体験する際の正しいマナーや役立つフレーズは？`,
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
                "name": `Japanese Festivals & Cultural Events: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Beginner / Intermediate Practical Cultural Japanese",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Traditional Festivals, Matsuri Etiquette, Shinto/Buddhist Customs & Street Stall Orders" : "日本の年中行事・初詣・お花見ピクニックマナー・お祭り屋台でのやり取り",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/festivals/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/festivals/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/festivals/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/festivals/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/festivals/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #2b1111 0%, #0d0404 100%);
            color: #f6e9e9;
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
            background: linear-gradient(90deg, ${color}, #ffd32a);
        }
        .kaomoji-display {
            font-size: 2.8rem;
            font-weight: 950;
            margin: 24px 0;
            color: #fff;
            text-shadow: 0 0 25px rgba(255, 118, 117, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #200202 100%);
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
            box-shadow: 0 6px 20px rgba(255, 118, 117, 0.25);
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
            color: #f6e9e9;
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
            background: linear-gradient(135deg, #2b1111 0%, #0d0404 100%);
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
            background: rgba(18, 7, 7, 0.55);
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
            background: linear-gradient(135deg, ${color} 0%, #2b1111 100%);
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
            box-shadow: 0 6px 20px rgba(255, 118, 117, 0.3);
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
            color: #f6e9e9;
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
            🎏 ${isEn ? `Traditional Culture / ${item.category}` : `年中行事・伝統マナー / ${item.category}`}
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
            <h2 class="card-h2">📖 ${isEn ? 'Meaning & Cultural Etiquette' : '感覚的な意味と解説'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>
 
        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">💡 ${isEn ? 'Historical & Shinto/Buddhist Origins' : '文化的背景・伝統の歴史'}</h2>
            <p class="card-text">
                ${isEn ? item.originEn : item.origin}
            </p>
        </div>
 
        <!-- How to Use Card -->
        <div class="content-card">
            <h2 class="card-h2">💬 ${isEn ? 'Cultural Dialogue Examples' : '季節イベントお助け対話例文'}</h2>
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Culture Quiz' : '1問限定！日本の年中行事・祭りクイズ'}</h2>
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
                <p class="feedback-explanation" id="feedback-explanation" style="font-size: 0.95rem; line-height: 1.6; color: #f6e9e9; margin-bottom: 20px;"></p>
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, ${color} 0%, #2b1111 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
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
        <div class="banner-avatar">🎏</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Master Japanese Festivals with Haruka! 🎏' : 'ハルカ部長と年中行事・お祭り日本語！ 🎏'}</div>
            <div class="banner-text">${isEn ? 'Learn traditional customs, matsuri etiquette, shrine manners, and yatai expressions with ease!' : 'お花見、初詣、大晦日、除夜の鐘、お神輿、屋台での買い方マナーを完璧にマスターしよう！'}</div>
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
 
    console.log(`🎉 Generated ${totalGenerated} static festivals guide HTML files!`);
}
 
generateAll().catch(err => {
    console.error('❌ Error during festivals pages generation:', err);
});
