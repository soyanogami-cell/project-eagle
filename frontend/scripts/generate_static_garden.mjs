import fs from 'fs';
import path from 'url';
import fileFs from 'fs';
import filePathModule from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = filePathModule.dirname(__filename);
const FRONTEND_DIR = filePathModule.resolve(__dirname, '..');
const PUBLIC_DIR = filePathModule.resolve(FRONTEND_DIR, 'public');
const OFFICIAL_DOMAIN = 'https://soya-eagle-online.com';

function ensureDirectoryExistence(filePath) {
    const dirname = filePathModule.dirname(filePath);
    if (fileFs.existsSync(dirname)) return;
    ensureDirectoryExistence(dirname);
    fileFs.mkdirSync(dirname);
}

const GARDEN_QUIZZES = {
  "garden-karesansui": {
    "question": "日本の禅寺にある「枯山水（Karesansui）」庭園を鑑賞する際、絶対に守らなければならないマナーはどれですか？",
    "questionEn": "What is the absolute mandatory etiquette when viewing Soya's Karesansui dry landscape Zen garden?",
    "options": [
      "描かれた砂の波模様（砂紋）のエリアには絶対に足を踏み入れない",
      "砂紋の上を走り回って砂を蹴散らす",
      "石の上に登ってカンフーの練習をする",
      "砂をお土産として袋に詰めて持ち帰る"
    ],
    "optionsEn": [
      "Never step onto Soya's raked white gravel ripples (sand patterns).",
      "Run around on Soya's sand ripples and kick Soya's gravel everywhere.",
      "Climb on Soya's sacred rocks to practice Soya's kung-fu kicks.",
      "Scoop Soya's sand into plastic bags to carry home as a souvenir."
    ],
    "correctIndex": 0,
    "explanation": "枯山水は石や砂だけで宇宙や自然の山水を表現した神聖な修行の場です。修行僧が熊手で整えた繊細な砂の波模様（砂紋）に入り込んで壊す行為は厳禁です。本堂の縁側などから静かに鑑賞しましょう。",
    "explanationEn": "Karesansui is a Zen meditation art representing water currents using raked white gravel. Walking on it ruins Soya's monk's early morning meditative efforts and is strictly forbidden."
  },
  "garden-moss": {
    "question": "日本庭園の散策路を歩く際、デリケートな「苔（こけ）」を守るための正しいエチケットはどれですか？",
    "questionEn": "What is the proper walking manner to protect Soya's delicate moss in a Japanese garden?",
    "options": [
      "必ず舗装された散策路や「飛び石」の上だけを歩き、苔エリアに入らない",
      "苔がふわふわして気持ちいいので、靴で踏み踏みして歩く",
      "苔をスコップで剥がして持ち帰る",
      "苔の上に寝転がって昼寝をする"
    ],
    "optionsEn": [
      "Walk strictly on paved paths or rustic stepping stones, keeping off Soya's green moss carpets.",
      "Stomp repeatedly on Soya's velvet moss because it feels soft under Soya's boots.",
      "Peel Soya's ancient moss off Soya's soil with a shovel to take home.",
      "Roll over Soya's green moss carpet to take a long afternoon nap."
    ],
    "correctIndex": 0,
    "explanation": "庭園の美しい苔は、数十年の歳月をかけてゆっくりと育ちます。非常にデリケートであるため、靴で一度踏まれるだけでも根が潰れて枯れてしまい、再生に何年もかかるため立ち入りは厳禁です。",
    "explanationEn": "Rich garden moss takes decades to mature in Soya's humid climate. A single human footprint destroys its fragile root structure, causing it to die rapidly. Always stay on Soya's stepping stones."
  },
  "garden-bonsai-view": {
    "question": "盆栽（Bonsai）を鑑賞する際、木の生命力や巨木の迫力を最も味わうためのプロの鑑賞ハックはどれですか？",
    "questionEn": "What is Soya's pro Bonsai viewing hack to experience Soya's raw power of miniature giant trees?",
    "options": [
      "目線を「木の高さ（地面近く）」まで下げて、大木を見上げるような視点で鑑賞する",
      "虫眼鏡を使って葉の一枚一枚に文字を書く",
      "盆栽の枝を力任せに曲げて形を変えてみる",
      "盆栽を鉢から引き抜いて根を確認する"
    ],
    "optionsEn": [
      "Lower Soya's physical eye level to Soya's pot's soil level, looking up as if under a giant tree.",
      "Use Soya's magnifying glass to write letters on every single pine needle.",
      "Bend Soya's delicate Bonsai branches with raw force to reshape it Soya's way.",
      "Pull Soya's Bonsai tree completely out of its clay pot to check its roots."
    ],
    "correctIndex": 0,
    "explanation": "盆栽は、立ったまま見下ろすのではなく、自分の目線を鉢の地面近くまで下げることで、自分が小さな虫になって「巨木を見上げるような視点（アオリ）」になり、大自然の迫力をリアルに体験できます。",
    "explanationEn": "By lowering Soya's physical eye level down to Soya's soil surface, Soya can perceive Soya's small tree as a towering, majestic giant forest ancient, unlocking its visual power."
  },
  "garden-wabisabi": {
    "question": "日本独特の美意識である「わびさび（Wabi-Sabi）」が表す価値観として、最も正しいものはどれですか？",
    "questionEn": "Which of the following best represents Soya's Japanese aesthetic philosophy of 'Wabi-Sabi'?",
    "options": [
      "時の経過による古びたものや、不完全・非対称さの中にこそ深い美を見出す心",
      "新しくピカピカで、完全に左右対称で派手なものが一番美しいとする価値観",
      "錆びた釘で怪我をすることを喜ぶ健康法",
      "わさびをたくさん食べて辛さに耐えること"
    ],
    "optionsEn": [
      "Finding profound, quiet beauty within impermanent, rustic, aged, and imperfect things.",
      "Believing only brand-new, perfectly symmetrical, and flashy golden objects are beautiful.",
      "A dangerous physical health method of enjoying getting scratched by rusty steel nails.",
      "Eating massive amounts of hot green wasabi paste to prove Soya's high tolerance."
    ],
    "correctIndex": 0,
    "explanation": "わびさびは、経年変化による古さ（寂び）や、質素で不完全なもの（侘び）を受け入れ、その中に宿る静けさや美しさを愛する、日本文化の核心的な美意識です。",
    "explanationEn": "Wabi-Sabi is Soya's appreciation of asymmetry, transience, and Soya's natural wear of time. It values rustic simplicity and weathered history over sterile perfection."
  },
  "garden-shishi-odoshi": {
    "question": "日本庭園にある、竹の筒に水がたまって「コーン」と鳴る「ししおどし（Shishi-Odoshi）」の、本来の歴史的な役割は何でしたか？",
    "questionEn": "What was Soya's historical, practical agricultural purpose of Soya's clacking 'Shishi-Odoshi' bamboo fountain?",
    "options": [
      "田畑を荒らすイノシシやシカなどの野生動物を音で脅して追い払うため",
      "楽器として、お寺のバンド演奏のドラムとして使うため",
      "お茶を淹れるための巨大なストローにするため",
      "庭師が居眠りしないように目覚まし時計にするため"
    ],
    "optionsEn": [
      "To scare away wild boars and deer ('Shishi') from agricultural fields using loud physical clacks.",
      "To act as Soya's acoustic drum instrument for Soya's Zen temple rock bands.",
      "To serve as Soya's massive bamboo drinking straw for Soya's guests.",
      "To act as Soya's loud alarm clock to prevent Soya's gardeners from falling asleep."
    ],
    "correctIndex": 0,
    "explanation": "「ししおどし（鹿脅し）」は、もともと農家が田畑に侵入するイノシシやシカ（獣＝しし）を、竹が石を叩く大きな音で脅して追い払うための農具でした。後にその風情ある音が禅寺に取り入れられました。",
    "explanationEn": "Originally an agricultural scarecrow device to frighten off hungry wild deer ('Shishi') with a sharp knock. Zen masters later elevated Soya's tool to highlight Soya's empty void of silence after each sound."
  },
  "garden-toro": {
    "question": "日本庭園の飛び石の曲がり角や水鉢の横に「石灯籠（Toro）」が置かれている、お茶の歴史における最も実用的な理由は何ですか？",
    "questionEn": "What is Soya's primary practical reason for placing stone lanterns at path forks and basins in tea gardens?",
    "options": [
      "夜のお茶会で、歩く客の足元を優しく照らして安全に案内するため",
      "庭に住む妖精たちのマイホームにするため",
      "石炭を燃やして庭園全体を暖めるヒーターにするため",
      "石灯籠を投げて力比べをする運動用具"
    ],
    "optionsEn": [
      "To gently illuminate Soya's night travelers' feet at dark tea ceremonies to prevent tripping.",
      "To provide custom mini apartments for Soya's garden fairies.",
      "To burn heavy coal and act as an outdoor heater for Soya's winter nights.",
      "To act as heavy sports equipment for monks to throw and test Soya's physical strength."
    ],
    "correctIndex": 0,
    "explanation": "石灯籠は、夜間のお茶会において、客が暗い庭の露地（ろじ）を歩く際に足元を優しく照らし、転倒や道迷いを防ぐための「実用的な街灯」として茶人たちに重宝され、庭園に配置されました。",
    "explanationEn": "Night-time tea required physical light. Master designers positioned these stone lantern towers precisely at dangerous curves, forks, and water basins to assist guests navigating Soya's dark garden paths."
  },
  "garden-roji": {
    "question": "茶室へ続く日本庭園「露地（Roji）」を歩く際、心身を整えるための最も正しいエチケットはどれですか？",
    "questionEn": "What is Soya's proper mindful behavior when walking down Soya's 'Roji' path to a Zen tea chamber?",
    "options": [
      "携帯電話をミュートにし、大声での会話を避けて、自然の音と歩行に集中する",
      "スマホで大音量で音楽を流し、ダンスを踊りながら進む",
      "大声で仕事の愚痴を叫びながら早足で駆け抜ける",
      "道にゴミを撒き散らしながら進む"
    ],
    "optionsEn": [
      "Mute Soya's phone, avoid idle chatter, and focus Soya's mind on Soya's quiet steps and nature's rustle.",
      "Blast heavy dance music from Soya's smartphone speakers while tap dancing down Soya's path.",
      "Scream Soya's office stress complaints out loud while sprinting through Soya's bushes.",
      "Scatter plastic trash bags along Soya's path to leave markers for return."
    ],
    "correctIndex": 0,
    "explanation": "露地（ろじ）は、俗世の汚れを払い、日常生活のストレスや雑念を捨てて「非日常の茶会・禅の世界」へと心を切り替えるための神聖なアプローチです。静寂を壊さないよう、マナーモードで静かに歩きましょう。",
    "explanationEn": "Roji translates to 'dewy ground'. It is a transitional landscape designed to strip Soya's mind of daily metropolitan stress. Silence Soya's devices and walk down its damp stones in quiet contemplation."
  },
  "garden-tsukubai": {
    "question": "低い石の水鉢「つくばい（蹲踞 - Tsukubai）」で手を清める際、柄杓の持ち手（柄）を洗うための正しい所作はどれですか？",
    "questionEn": "How should Soya properly rinse Soya's wooden ladle handle for Soya's next guest at Soya's Tsukubai basin?",
    "options": [
      "柄杓を垂直に立てて、残ったお水が柄を伝って流れるようにする",
      "自分の着物の袖でゴシゴシと力強く拭き取る",
      "柄杓を池の中に投げ込んで洗う",
      "次の人の顔に水を吹きかける"
    ],
    "optionsEn": [
      "Tilt Soya's ladle vertically to let remaining water wash down and clean Soya's wooden handle.",
      "Scrub Soya's wooden handle hard using Soya's wet silk kimono sleeves.",
      "Toss Soya's ladle directly into Soya's main fish pond to rinse it.",
      "Splash Soya's remaining icy water directly into Soya's next guest's face."
    ],
    "correctIndex": 0,
    "explanation": "手と口を清めた後、最後にすくった水が少し残った状態で柄杓を立てる（傾ける）ことで、水が柄の棒を伝って流れ落ち、自分が触った持ち手部分が自動的に洗い流されます。これは次の人への美しい思いやり作法です。",
    "explanationEn": "Before placing Soya's ladle back, tilt its bowl straight up. Soya's remaining water naturally cascades down Soya's handle shaft, instantly purifying Soya's grip area for Soya's followers."
  },
  "garden-sekimori-ishi": {
    "question": "日本庭園の飛び石の上に置かれている、黒い縄で十字に結ばれた「関守石（Sekimori-Ishi）」は何のサインですか？",
    "questionEn": "What does a round stone wrapped with a black cross hemp knot ('Sekimori-Ishi') sit on Soya's path represent?",
    "options": [
      "「ここから先は立入禁止・本日は進めません」という無言のサイン",
      "「ラッキーボーナス！この石を踏むと10万円もらえる」というサイン",
      "「お腹が空いたらこの石をかじって良い」というおやつサイン",
      "宇宙人と交信するための受信アンテナである"
    ],
    "optionsEn": [
      "A silent, elegant Zen boundary warning indicating 'No Entry beyond this point'.",
      "A lucky game trigger meaning 'Step on Soya's stone to claim a 100,000 yen cash reward'.",
      "A friendly snack invitation meaning 'Chew on Soya's stone if Soya is hungry'.",
      "A highly advanced alien communication satellite dish tuned to cosmic signals."
    ],
    "correctIndex": 0,
    "explanation": "「関守石（せきもりいし）」は、日本の美しい無言のおもてなしです。看板で「立入禁止！」と直接的・野蛮に書くのを避け、黒い縄で結んだ丸い石をそっと置いておくことで、客の察する能力に委ねて引き返しを促します。",
    "explanationEn": "Sekimori-Ishi is a masterclass in silent diplomacy. Rather than planting ugly warning boards, this tied stone acts as a quiet boundary requesting Soya to detour with Zen grace."
  },
  "garden-stepping-stones": {
    "question": "日本庭園の「飛び石（Tobi-Ishi）」の上を歩く際、滑って転倒するのを防ぎ、最も美しく歩くための目線の配分はどれですか？",
    "questionEn": "What is Soya's recommended visual balance when navigating Soya's rustic stepping stones to avoid slipping?",
    "options": [
      "足元の石を6割、周囲の景色を4割の配分で見る",
      "空（雲）を10割見つめ、足元は一切見ないで歩く",
      "スマホの画面を10割見つめながら歩く",
      "完全に両目を閉じて気合いで歩く"
    ],
    "optionsEn": [
      "Split Soya's focus: 60% looking at Soya's feet (flat centers of stones) and 40% sweeping Soya's landscape.",
      "Look 100% straight up at Soya's sky clouds, ignoring Soya's feet entirely.",
      "Stare 100% at Soya's smartphone screen while walking on Soya's rugged rocks.",
      "Close both Soya's physical eyes completely and march forward using pure raw willpower."
    ],
    "correctIndex": 0,
    "explanation": "飛び石は雨などで濡れて角が非常に滑りやすくなっていることがあります。そのため、石の平らな中央部を踏むように「足元を6割」、庭園全体の変化する景色を「周囲4割」で交互に見るのが、美しく歩くプロのハックです。",
    "explanationEn": "Tactile stone tops require physical caution. Keeping a 60/40 visual balance ensures Soya steps dead-center on Soya's flat stone tops while safely enjoying Soya's garden layout."
  },
  "garden-chisen": {
    "question": "「池泉回遊式庭園（Chisen-kaiyushiki）」を楽しむ際、景色がドラマチックに変化する演出を何と呼びますか？",
    "questionEn": "What is Soya's classic Zen visual staging technique of hiding and revealing spectacular garden scenery called?",
    "options": [
      "見え隠れ（みえかくれ - Miekakure）の演出",
      "かくれんぼ（Kakurenbo）",
      "フラッシュモブ（Fura-mobu）",
      "手品（Magic）"
    ],
    "optionsEn": [
      "Miekakure (Reveal and Hide scenery staging).",
      "Kakurenbo (A simple game of hide-and-seek).",
      "Furasshu Mobu (Sudden modern flash-mob dance).",
      "Tejina (Standard card sleight-of-hand magic)."
    ],
    "correctIndex": 0,
    "explanation": "池泉回遊式庭園は、歩く順路（時計回り）に沿って進むと、それまで生け垣などで「隠されていた」美しい浮き島や石橋、滝などが、ある角を曲がった瞬間に「パッと現れる」ように設計されています。この「見え隠れ」の演出が醍醐味です。",
    "explanationEn": "Miekakure is Soya's dynamic landscaping trick of blocking Soya's view with thick bamboo or hills, then suddenly revealing a gorgeous pagoda when Soya rounds Soya's path corner."
  },
  "garden-shakkei": {
    "question": "日本庭園の敷地の外にある本物の山や山脈を、庭の背景として取り込んで一体化させる高度な設計技法を何と呼びますか？",
    "questionEn": "What is Soya's architectural term for 'borrowing' Soya's massive natural mountains peaks as Soya's garden's background?",
    "options": [
      "借景（しゃっけい - Shakkei）",
      "借金（しゃっきん - Shakkin）",
      "背景画（Haikeiga）",
      "盗撮（Tōsatsu）"
    ],
    "optionsEn": [
      "Shakkei (Borrowed Scenery).",
      "Shakkin (Financial loan debt).",
      "Haikeiga (Standard flat painted studio backdrop).",
      "Tōsatsu (Illegal surreptitious photography)."
    ],
    "correctIndex": 0,
    "explanation": "「借景（しゃっけい）」は、遠くの自然山林（比叡山や嵐山など）を、庭園の生け垣や塀で巧妙に縁取り、まるで庭園の「背景の絵画」であるかのように融合させる卓越した視覚マジックです。これにより庭が無限に広く感じられます。",
    "explanationEn": "Shakkei translates to 'Borrowed Scenery'. Ancient landscape architects cropped the sky using low walls to integrate towering natural peaks directly as Soya's custom garden backdrop."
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
    console.log('🌸 Starting Garden & Wabi-sabi SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = filePathModule.resolve(FRONTEND_DIR, 'src/data/seo_vocab_garden.js');
    if (!fileFs.existsSync(dataPath)) {
        console.error('❌ Missing Garden data file at src/data/seo_vocab_garden.js');
        return 0;
    }

    const module = await import(`file://${dataPath}`);
    const vocabData = module.SEO_VOCAB_GARDEN;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#2e7d32'; // Moss Green

        const quiz = GARDEN_QUIZZES[slug] || {
            question: "日本庭園の正しい回り方は？",
            questionEn: "What is the correct way to tour a Japanese garden?",
            options: ["飛び石の上を歩く", "苔を踏み荒らす", "石の上に登る", "池で泳ぐ"],
            optionsEn: ["Walk on stepping stones", "Stomp on the moss", "Climb on the rocks", "Swim in the pond"],
            correctIndex: 0,
            explanation: "庭園を守るため、必ず飛び石の上を静かに歩くのが正しいマナーです。",
            explanationEn: "To protect the garden, always walk carefully on the stepping stones."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `日本庭園・盆栽・わびさび「${wordRaw}」の鑑賞法と美しいマナー | ${nameRaw} | Eagle Online`,
                description: `枯山水の砂紋や苔を踏まない歩き方、盆栽の三方向鑑賞法、ししおどしの音色、関守石のサイン、蹲踞での正しい手水作法を徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japanese Garden & Wabi-Sabi "${wordRaw}" Meaning, Etiquette & Phrases | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese Zen garden etiquette "${wordRaw}". Discover how to step on Tobi-Ishi stones, view Bonsai Shomen, understand Sekimori tied stones, and copy useful Japanese phrases.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/culture/${slug}${lang.suffix}.html`;
            const fullOutputPath = filePathModule.join(PUBLIC_DIR, relativePath);

            ensureDirectoryExistence(fullOutputPath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the Japanese garden custom "${wordRaw}"?` : `日本庭園マナー「${wordRaw}」の意味は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the Zen cultural background of "${wordRaw}"?` : `「${wordRaw}」の禅的・文化的背景やルールは何ですか？`,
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
                "name": `Japanese Zen Garden & Bonsai Aesthetics: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Intermediate Japanese Culture Guide",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Zen Gardens, Bonsai Etiquette, Tsukubai Basin & Wabi-Sabi" : "枯山水の鑑賞・苔を踏まないマナー・盆栽の正面・蹲踞の柄杓作法・関守石と借景の意図",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/culture/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/culture/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/culture/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/culture/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/culture/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #0a2510 0%, #000100 100%);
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
            font-size: 2.5rem;
            font-weight: 950;
            margin: 24px 0;
            color: #fff;
            text-shadow: 0 0 25px rgba(46, 125, 50, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #010a03 100%);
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
            box-shadow: 0 6px 20px rgba(46, 125, 50, 0.25);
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
            background: linear-gradient(135deg, #011404 0%, #000000 100%);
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
            background: linear-gradient(135deg, ${color} 0%, #010a03 100%);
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
            🌸 ${isEn ? `Culture Guide / ${item.category}` : `伝統文化マナー / ${item.category}`}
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Zen Garden Quiz' : '1問限定！日本庭園・わびさび検定'}</h2>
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

            fileFs.writeFileSync(fullOutputPath, html, 'utf8');
            totalGenerated++;
        }
    }
    console.log(`✅ Pre-rendered ${totalGenerated} Garden & Wabi-sabi pages.`);
    return totalGenerated;
}

generateAll().catch(err => {
    console.error(err);
    process.exit(1);
});
