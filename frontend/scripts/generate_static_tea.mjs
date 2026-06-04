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

const TEA_QUIZZES = {
  "matcha-history": {
    "question": "日本の伝統的なお茶である『抹茶』の、歴史や製法に関する正しい記述はどれですか？",
    "questionEn": "Which of the following is correct regarding the history and production of Japanese Matcha?",
    "options": [
      "茶葉を蒸して乾燥させ、石臼で極めて細かな粉末状に挽き上げた緑茶である",
      "コーヒー豆を醤油に1ヶ月浸してから乾燥させて砕いた粉末である",
      "抹茶は必ず土壌ではなく、海水の中でしか育たない特別な海藻である",
      "イギリスから輸入したアールグレイの茶葉に緑のペンキを混ぜたものである"
    ],
    "optionsEn": [
      "It is premium green tea leaves that are steamed, dried, and micro-ground using a heavy stone mill into fine powder.",
      "It is coffee beans soaked in soy sauce for a month, dried, and crushed into green powder.",
      "It is a highly specialized marine seaweed that only grows inside volcanic seawater.",
      "It is Earl Grey tea leaves imported from England mixed with artificial green paint."
    ],
    "correctIndex": 0,
    "explanation": "抹茶は、高品質の茶葉（テン茶）を蒸して乾燥させ、石臼でじっくり時間をかけて微細な粉末に挽いたものです。お湯を注いで茶筅で泡立てていただきます。",
    "explanationEn": "Matcha is made by steaming and drying high-quality shade-grown tea leaves (Tencha) and slow-grinding them on traditional stone mills to yield Uji-grade fine jade powder."
  },
  "tea-ceremony-enter": {
    "question": "伝統的な日本の茶室に入る際、腰を低く屈めてにじりながら入る極小の入り口を何と呼びますか？",
    "questionEn": "What is the extremely tiny, low-crouching crawl-in entrance of a traditional Japanese tea room called?",
    "options": [
      "にじり口（にじりぐち - Nijiriguchi）",
      "玄関（げんかん - Genkan）",
      "勝手口（かってぐち - Katteguchi）",
      "非常口（ひじょうぐち - Hijōguchi）"
    ],
    "optionsEn": [
      "Nijiriguchi (Crawl-in entrance).",
      "Genkan (Standard main foyer).",
      "Katteguchi (Kitchen backdoor).",
      "Hijōguchi (Emergency fire exit)."
    ],
    "correctIndex": 0,
    "explanation": "「にじり口（Nijiriguchi）」は縦横約60〜70cmの非常に小さな入り口です。武士が刀を持ったまま入るのを防ぎ、茶室の中では全員が完全に対等（平等）であるという精神を示しています。",
    "explanationEn": "Nijiriguchi is a low square sliding door (approx 60-70cm). It physically forced samurai to leave their swords outside, reminding guests that everyone is entirely equal inside the Zen space."
  },
  "matcha-drink": {
    "question": "茶道において、点てられたお抹茶を飲む直前にお茶碗を時計回りに2回回す正しい理由は何ですか？",
    "questionEn": "What is the polite reason for rotating your matcha bowl clockwise twice before taking a sip?",
    "options": [
      "お茶碗の正面（一番美しい絵柄）に直接口をつけて汚すのを避けるため",
      "お茶の中に遠心力を発生させて、嵐を起こすため",
      "お茶碗の底に隠された、おみくじの番号を確認するため",
      "回すことでお湯の温度を10度下げるため"
    ],
    "optionsEn": [
      "To avoid touching your lips directly to the 'Shomen' (front painted artwork face) of the bowl out of humility.",
      "To generate intense centrifugal force and create a mini whirlpool inside the tea.",
      "To check a secret lottery number printed on the very bottom of the ceramic bowl.",
      "To instantly cool down the boiling hot water by exactly 10 degrees Celsius."
    ],
    "correctIndex": 0,
    "explanation": "ホストが客に向けて差し出してくれたお茶碗の「一番美しい正面の柄」に口をつけるのを避けるため、時計回りに回して正面をずらしてから飲むのが、相手に対する優美な思いやり・敬意を示す作法です。",
    "explanationEn": "The host serves the bowl with its best face ('Shomen') facing you. Rotating it clockwise twice turns the primary design away, expressing your humility and protecting the art from lip stains."
  },
  "wagashi-timing": {
    "question": "茶室でお抹茶をいただく際、一緒に出される和菓子を食べる正しいタイミングはどれですか？",
    "questionEn": "What is the correct dining sequence for consuming your Wagashi sweets in a tea ceremony?",
    "options": [
      "お抹茶の碗が運ばれてきて、最初の一口を飲む前に『全て食べ終えておく』",
      "お茶をすべて飲み干した後に、最後にデザートとして食べる",
      "お茶の中に和菓子を丸ごと投げ込んで、スプーンで潰して混ぜて飲む",
      "和菓子は食べるものではなく、耳の中に詰めて防音用にする"
    ],
    "optionsEn": [
      "Eat and finish the served sweet completely before taking your very first sip of the matcha.",
      "Leave it completely untouched until you finish all the tea, eating it at the very end as dessert.",
      "Plop the entire cake directly into the tea bowl and mash it with a spoon before drinking.",
      "Wagashi is not food; you must stuff it inside your ears to act as traditional earplugs."
    ],
    "correctIndex": 0,
    "explanation": "お抹茶の「心地よい苦みと深い旨み」を最大限に引き立てるために、口の中に和菓子のしっかりした甘みを残した状態で温かいお茶を迎えるのが、味覚の科学的アプローチの基本です。お茶が届く前にお菓子は完食しておきます。",
    "explanationEn": "Coat your mouth with the sugar sweetness of the red-bean cake first. This prepares your palate, turning the subsequent bitterness of the rich green tea into a smooth, incredibly delicious harmony."
  },
  "tatami-socks": {
    "question": "伝統的なお茶室（畳の部屋）を訪問する際、足元に関して絶対に守らなければならない鉄則マナーはどれですか？",
    "questionEn": "What is the strict foot hygiene rule when stepping inside a traditional tea room tatami space?",
    "options": [
      "素足を絶対に避け、白く清潔な靴下（または足袋）を着用して入室する",
      "ドロドロの泥まみれの裸足で入室し、畳を汚す",
      "靴を履いたまま畳に上がり、タップダンスを踊る",
      "足をプラスチックのレジ袋で包んで歩く"
    ],
    "optionsEn": [
      "Never enter barefoot; always wear clean, fresh white socks (or traditional Tabi socks).",
      "Walk in dripping wet with mud-covered bare feet to show wild connection to nature.",
      "Keep your thick street shoes on, step onto the straw tatami, and perform a tap dance.",
      "Wrap both your feet tightly inside plastic shopping bags before walking around."
    ],
    "correctIndex": 0,
    "explanation": "畳を汗や脂で汚さないようにするため、素足は厳禁です。真っ白で清潔な靴下（または和装用の足袋）を履くことで、主人が清めてくれた空間に対する敬意と自己の清浄さを示します。カバンに予備の白靴下を持っておくのが賢いハックです。",
    "explanationEn": "Bare feet deposit oils that damage fragile straw mats. Wearing pristine white socks is a direct sign of respect for the host's sanctuary. Keep a fresh spare pair in your travel bag."
  },
  "tea-varieties": {
    "question": "日本茶の種類の中で、日光を完全に遮る特殊な栽培方法により、甘みと濃厚な旨み（ダシのような風味）を極限まで高めた最高峰の日本茶は何ですか？",
    "questionEn": "Which premium Japanese green tea is shade-grown to maximize sweet broth-like 'Umami' flavors?",
    "options": [
      "玉露（ぎょくろ - Gyokuro）",
      "煎茶（せんちゃ - Sencha）",
      "ほうじ茶（ほうじちゃ - Hojicha）",
      "麦茶（むぎちゃ - Mugicha）"
    ],
    "optionsEn": [
      "Gyokuro (Shade-grown premium green tea).",
      "Sencha (Standard sun-grown green tea).",
      "Hojicha (High-fire roasted brown tea).",
      "Mugicha (Caffeine-free roasted barley tea)."
    ],
    "correctIndex": 0,
    "explanation": "「玉露（Gyokuro）」は、収穫前に約20日間日光を遮る（被覆栽培）ことで、カテキン（苦み）への変化を抑え、アミノ酸（テアニン：甘み・旨み）を凝縮させた日本茶の最高峰です。ぬるめのお湯で淹れると旨みが爆発します。",
    "explanationEn": "Gyokuro tea bushes are covered with straw mats for 20 days prior to harvest. This locks in dense L-theanine amino acids, producing a deeply rich, almost savory soup-like umami hit."
  },
  "matcha-cafe": {
    "question": "日本の抹茶専門カフェで、お抹茶本来の高貴な苦みと爽やかな風味を100%楽しむためのスマートな注文ハックはどれですか？",
    "questionEn": "What is the smart ordering hack to enjoy authentic tea flavors at Japanese matcha cafes?",
    "options": [
      "抹茶ラテを注文する際、『シロップなし（無糖）』または『甘さ控えめ』で頼む",
      "砂糖を1キロ追加して、ほぼ粘土のような甘さにして飲む",
      "抹茶の中に醤油とワサビを入れて飲む",
      "お茶を注文して一口も飲まずに、そのままゴミ箱に捨てる"
    ],
    "optionsEn": [
      "Order your matcha latte 'without sugar syrup' ('Shiroppu nashi') or 'less sweet' ('Amasa hikaeme').",
      "Demand the staff dump 1 kilogram of sugar inside until it reaches a paste-like sweetness.",
      "Add a splash of soy sauce and a dab of hot wasabi to your green tea latte.",
      "Order the most expensive tea, take zero sips, and toss the hot cup immediately into the bin."
    ],
    "correctIndex": 0,
    "explanation": "日本の本格的なカフェではシロップ量を調整できます。「シロップなし（無糖）」にすることで、ミルクの自然なコクと、抹茶本来のフレッシュな青々しい香りと極上のほろ苦さが完璧に同調します。",
    "explanationEn": "Commercial matcha drinks are often oversweetened. Requesting your latte 'without syrup' allows the rich, stone-ground bitterness to blend beautifully with the natural fats of dairy."
  },
  "chisen-garden": {
    "question": "茶室へ続く日本庭園の石段『露地（ろじ）』の途中にある、手を清めるための低い石の水鉢を何と呼びますか？",
    "questionEn": "What is the low stone water basin along the Roji garden path used to purify hands and mouth called?",
    "options": [
      "つくばい（蹲踞 - Tsukubai）",
      "井戸（いど - Ido）",
      "温泉（おんせん - Onsen）",
      "シャワー（Sawa）"
    ],
    "optionsEn": [
      "Tsukubai (Low stone purification basin).",
      "Ido (Water well).",
      "Onsen (Geothermal hot spring).",
      "Shawa (Standard bathroom shower)."
    ],
    "correctIndex": 0,
    "explanation": "「つくばい（蹲踞）」は、這いつくばる（しゃがむ）姿勢でお水をすくうことから名付けられました。這いつくばって低い位置から水をすくうことで、自然に身を低くする（謙虚な心になる）物理的な効果もあります。",
    "explanationEn": "Tsukubai is a low-set basin. Because it is positioned close to the ground, guests must physically squat down low (stoop) to scoop water, naturally inducing Zen humility before entering."
  },
  "tokonoma-scroll": {
    "question": "茶室の最も神聖なスペースであり、亭主のテーマを示す掛け軸や花が飾られている一段高くなった場所を何と呼びますか？",
    "questionEn": "What is the elevated display alcove inside a tea room where the hanging scroll and flowers are viewed?",
    "options": [
      "床の間（とこのま - Tokonoma）",
      "押し入れ（おしいれ - Oshiire）",
      "下駄箱（げたばこ - Getabako）",
      "台所（だいどころ - Daidokoro）"
    ],
    "optionsEn": [
      "Tokonoma (Traditional display alcove).",
      "Oshiire (Futon storage closet).",
      "Getabako (Entry shoebox locker).",
      "Daidokoro (Food preparation kitchen)."
    ],
    "correctIndex": 0,
    "explanation": "「床の間（Tokonoma）」は和室の主役となる装飾スペースです。茶室に入室したら、まずは床の間の前に進んで正座し、掛け軸の書画や茶花を静かに鑑賞するのが絶対の作法です。",
    "explanationEn": "The Tokonoma is the spiritual centerpiece of the room. Upon entering, guests must first kneel in front of it to quietly contemplate the scroll's Zen philosophy and seasonal flowers."
  },
  "chashaku-scoop": {
    "question": "抹茶をすくうための竹製の細長いスプーン『茶杓（ちゃしゃく）』について、正しい記述はどれですか？",
    "questionEn": "Which of the following is correct regarding the 'Chashaku' bamboo tea spoon?",
    "options": [
      "歴史的な茶人自らが竹から手削りし、自らの哲学を込めた『銘（名前）』を持つ美術価値の高い道具である",
      "鉄鉱石を1000度で溶かして作った、ずっしり重い鋼鉄製のスコップである",
      "スープをすくって飲むための、底の深い木製の大きな柄杓である",
      "お茶会中に、背中をかくための孫の手である"
    ],
    "optionsEn": [
      "It is a highly revered bamboo scoop often hand-carved by historical masters, bearing a poetic name ('Mei').",
      "It is a heavy, massive steel spade forged from crude iron ore at temperatures over 1,000°C.",
      "It is a deep-bowled large wooden soup ladle designed purely for drinking broth.",
      "It is a traditional backscratcher used to scratch itchy spots during long formal sitting sessions."
    ],
    "correctIndex": 0,
    "explanation": "「茶杓（Chashaku）」は非常にシンプルですが、千利休などが自ら一本一本竹の節を活かして削り出し、名前（銘）を授けました。一流の骨董価値のある茶杓は家一軒が買えるほどの価値を持つこともあります。",
    "explanationEn": "Chashaku spoons are masterfully carved from bamboo joints. Great masters carved them personally and assigned a poetic name ('Mei'), turning them into highly treasured heirlooms of immense value."
  },
  "tea-whisk": {
    "question": "お抹茶とお湯を素早く混ぜてきめ細かなクリーミーな泡を立てるための、1本の竹を細かく割いて作られる伝統工芸品は何ですか？",
    "questionEn": "What is the intricate traditional bamboo tool used to whip matcha into a smooth jade froth?",
    "options": [
      "茶筅（ちゃせん - Chasen）",
      "茶杓（ちゃしゃく - Chashaku）",
      "茶碗（ちゃわん - Chawan）",
      "茶筒（ちゃづつ - Chadutsu）"
    ],
    "optionsEn": [
      "Chasen (Bamboo tea whisk).",
      "Chashaku (Bamboo tea scoop).",
      "Chawan (Ceramic tea bowl).",
      "Chadutsu (Tin tea storage canister)."
    ],
    "correctIndex": 0,
    "explanation": "「茶筅（Chasen）」は、主に奈良県の高山（たかやま）で手作りされています。1本の割いた竹の先を100本以上の極細の穂先に手先だけで裂いていく、日本の超絶技能の結晶です。",
    "explanationEn": "The Chasen is crafted in Takayama, Nara from a single bamboo tube. Splitting the tips into over 100 hair-thin tines requires legendary knife skills passed down through generations."
  },
  "omotenashi-tea": {
    "question": "茶道で最も大切にされる、今の出会いは一生に一度限りのものであり、二度と戻らないからこそ誠意を尽くすという精神を表す四字熟語は何ですか？",
    "questionEn": "What is the famous Zen Buddhist phrase representing the core spirit of tea hospitality?",
    "options": [
      "一期一会（いちごいちえ - Ichigo Ichie）",
      "一石二鳥（いっせきにちょう - Isseki Nichō）",
      "弱肉強食（じゃくにくきょうしょく - Jakuniku Kyōshoku）",
      "喜怒哀楽（きどあいらく - Kido Airaku）"
    ],
    "optionsEn": [
      "Ichigo Ichie (Once in a lifetime encounter).",
      "Isseki Nichō (Kill two birds with one stone).",
      "Jakuniku Kyōshoku (Survival of the fittest).",
      "Kido Airaku (The four human emotions)."
    ],
    "correctIndex": 0,
    "explanation": "「一期一会（Ichigo Ichie）」は、「一生に一度きりの出会い」という意味です。戦国武士たちが「今日が最後のお茶になるかもしれない」という覚悟でお茶を点て、向き合ったリアルな歴史的覚悟がルーツです。",
    "explanationEn": "Ichigo Ichie translates to 'One time, one meeting'. It stems from Sengoku-period samurai who faced death daily and drank tea with the deep presence that this morning might be their last."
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
    console.log('🍵 Starting Tea Ceremony & Matcha SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_tea.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Tea data file at src/data/seo_vocab_tea.js');
        return 0;
    }

    const module = await import(`file://${dataPath}`);
    const vocabData = module.SEO_VOCAB_TEA;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#2ecc71'; // Matcha Green

        const quiz = TEA_QUIZZES[slug] || {
            question: "抹茶の正しい飲み方は？",
            questionEn: "What is the correct way to drink matcha?",
            options: ["茶碗を回して正面を避けて飲む", "一気にラッパ飲みする", "他人に全部ぶっかける", "氷を入れて冷凍して飲む"],
            optionsEn: ["Rotate the bowl to avoid the front", "Chug it down instantly", "Throw it at others", "Freeze it with ice and eat it"],
            correctIndex: 0,
            explanation: "お茶碗の正面の絵柄を汚さないために、時計回りに2回回して正面を避けて飲むのが正しいマナーです。",
            explanationEn: "Rotating the bowl clockwise twice to avoid drinking directly from the front ('Shomen') is the correct etiquette."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `茶道・抹茶カフェの正しい入り方マナー「${wordRaw}」の意味と実用会話例文 | ${nameRaw} | Eagle Online`,
                description: `日本の茶室、伝統茶道、京都宇治の抹茶カフェでの「${wordRaw}」の正しい作法、お茶碗を回す意味、和菓子を食べる順番、白い靴下マナーを徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Tea Ceremony & Matcha Cafe Etiquette "${wordRaw}" Meaning, Hacks & Phrases | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese green tea custom "${wordRaw}". Copy to clipboard, detailed English explanation, rotating tea bowls, Nijiriguchi crawl doors, and natural conversation examples.`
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
                        "name": isEn ? `What is the Japanese tea ceremony custom "${wordRaw}"?` : `茶道マナー「${wordRaw}」の意味は何ですか？`,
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
                "name": `Japanese Tea Ceremony & Matcha Etiquette: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Practical Japanese Tea Culture",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japan Tea Ceremony, Matcha Manners & Nijiriguchi Crawl" : "お茶室の入り方・お茶碗を回す作法・和菓子を先に食べる理由・茶筅と茶杓の鑑賞",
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
            background: radial-gradient(circle at bottom, #0f2c12 0%, #010402 100%);
            color: #f1f6f2;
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
            text-shadow: 0 0 25px rgba(46, 204, 113, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #031c07 100%);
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
            box-shadow: 0 6px 20px rgba(46, 204, 113, 0.25);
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
            background: linear-gradient(135deg, #031407 0%, #000401 100%);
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
            background: rgba(3, 15, 6, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #031c07 100%);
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
            box-shadow: 0 6px 20px rgba(46, 204, 113, 0.3);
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
            🍵 ${isEn ? `Dining Guide / ${item.category}` : `茶道マナー / ${item.category}`}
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Tea Quiz' : '1問限定！茶道・抹茶マナー検定'}</h2>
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
    console.log(`✅ Pre-rendered ${totalGenerated} Tea ceremony pages.`);
    return totalGenerated;
}


generateAll().catch(err => {
    console.error(err);
    process.exit(1);
});
