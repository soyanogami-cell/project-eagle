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

// 12 Bilingual High-Quality Quizzes for Traditional Japanese Events & Culture Manners
const CULTURE_QUIZZES = {
  "ohanami": {
    "question": "お花見の会場や桜の木の下で、最も守るべき重要なマナーはどれでしょうか？",
    "questionEn": "What is the most important etiquette when viewing cherry blossoms (Ohanami)?",
    "options": [
      "大音量の音楽を鳴らして、深夜まで大声で騒ぐこと",
      "綺麗なので、桜の枝を折って持ち帰り自宅に飾ること",
      "ゴミはすべて自分で持ち帰り、繊細な桜の木や枝には絶対に触らないこと",
      "お花見のスペースを他人より広く確保するために、前日からロープで囲うこと"
    ],
    "optionsEn": [
      "Playing extremely loud music and partying noisily until midnight",
      "Breaking off beautiful sakura branches to bring home and decorate your room",
      "Carrying all your trash back home and never touching or breaking delicate trees/branches",
      "Roping off a massive space a day in advance to secure a larger spot than others"
    ],
    "correctIndex": 2,
    "explanation": "お花見での最も重要なマナーはゴミの自己管理（すべて持ち帰る）と、桜の木への配慮です。桜の枝や根は非常に繊細なため、絶対に触ったり登ったりしてはいけません。",
    "explanationEn": "The golden rule of Ohanami is carrying all trash home. Keep picnic areas to a minimum, and never shake, climb, or break the delicate sakura tree branches."
  },
  "onsen": {
    "question": "天然の温泉（大浴場）の湯船に浸かる際、重大なマナー違反とされる行為はどれでしょうか？",
    "questionEn": "Which act is considered a major taboo when entering a communal hot spring (Onsen) bath?",
    "options": [
      "湯船に入る前に、必ず「かけ湯」をして体についた汚れを洗い流すこと",
      "体を拭くための「タオル」を湯船の中に入れること",
      "長い髪の毛をヘアゴムで束ねて、湯船にお湯が浸からないようにすること",
      "浴槽から上がる前に、脱衣所に入る手前で体を軽く拭くこと"
    ],
    "optionsEn": [
      "Rinsing your body thoroughly with warm water before stepping into the bath",
      "Submerging your modesty towel directly into the clean hot spring water",
      "Tying up long hair so it does not touch the communal bathwater",
      "Lightly wiping yourself dry with a small towel before stepping back into the changing room"
    ],
    "correctIndex": 1,
    "explanation": "湯船にお湯やタオルを沈める行為は、水質衛生の観点から日本の温泉文化で重大なタブーとされています。タオルは頭の上にのせるか、浴槽の脇に置いて入浴します。",
    "explanationEn": "Never submerge your towel in the bathwater to keep the communal water sanitary. Place your towel on your head or at the side of the bath."
  },
  "hashi": {
    "question": "お箸の食事マナーにおいて、日本の歴史や仏教の葬儀を連想させるため、重大な禁じ手（嫌い箸）とされる行為はどれでしょうか？",
    "questionEn": "Which chopstick action is a severe dining taboo because it evokes Buddhist funeral rituals?",
    "options": [
      "お箸を使わないときは、箸置きの上に綺麗に横にして置いておくこと",
      "料理をお箸で優しく挟んで自分の取り皿へ運ぶこと",
      "器を持ち上げる前に、お箸を一度テーブルの上に置くこと",
      "箸から箸へ直接食べ物を手渡す「箸渡し（はしわたし）」を行うこと"
    ],
    "optionsEn": [
      "Resting your chopsticks horizontally on a chopstick rest when not in use",
      "Gently grabbing a piece of food and placing it onto your personal plate",
      "Placing your chopsticks on the table before lifting a dining bowl",
      "Passing food directly from one person's chopsticks to another ('Hashi-watashi')"
    ],
    "correctIndex": 3,
    "explanation": "お箸同士で食べ物を受け渡す「箸渡し（骨上げ箸）」は、火葬後の遺骨を拾い上げる儀式に酷似しているため、日本のテーブルマナーで最も忌み嫌われる重大なタブーです。共有の皿を経由してください。",
    "explanationEn": "Passing food chopstick-to-chopstick ('Hashi-watashi') mirrors the Buddhist ritual of collecting cremated bones. It is the absolute highest table taboo."
  },
  "obon": {
    "question": "お盆の時期にきゅうりで作る「精霊馬（しょうりょううま）」に込められた、ご先祖様への優しい願いはどれでしょうか？",
    "questionEn": "What kind prayer for ancestors is represented by the cucumber-horse ('Shoryo-uma') crafted during Obon?",
    "options": [
      "「早く収穫を終えて、美味しいお野菜をたくさん食べてほしい」という願い",
      "「あの世から馬に乗って、できるだけ早く家に戻ってきてほしい」という願い",
      "「あの世へゆっくりと帰ってほしい」という願い",
      "「次の世では動物に生まれ変わってほしい」という願い"
    ],
    "optionsEn": [
      "To pray that the farming harvest finishes early and the family eats plenty of fresh vegetables",
      "To pray that the spirits of ancestors ride a fast horse to return to the family home as quickly as possible",
      "To pray that they ride a slow ox to return to the spirit world as slowly as possible",
      "To pray that the ancestors reincarnate as beautiful animals in their next lives"
    ],
    "correctIndex": 1,
    "explanation": "お盆にきゅうりで作る「馬」は、「あの世から早く家族に会いに戻ってこられますように」という願いが込められています。逆に茄子で作る「牛」には、「あの世へお土産を載せてゆっくりと帰ってほしい」という願いがあります。",
    "explanationEn": "The cucumber-horse is a prayer asking ancestors to ride a fast horse to return to the family home quickly. The eggplant-ox represents a slow journey back."
  },
  "oshougatsu": {
    "question": "正月三が日（1月1日〜3日）に、日本の伝統家庭で「できるだけ包丁や火を使用しない」ように設計されている文化的理由はどれでしょうか？",
    "questionEn": "Why did traditional Japanese homes historically avoid cooking with knives and fire during the New Year (Shogatsu)?",
    "options": [
      "新年来てくださった歳神様を静かに迎え、火や刃物の音を避けて家事を休める（おせちを食べる）ため",
      "お正月にお酒を飲みすぎて、包丁を使うと怪我をする危険があるため",
      "日本全国のガスと水道が一律で停止する法律があったため",
      "1月は一年で最も寒く、火を使うと部屋が乾燥しすぎてしまうため"
    ],
    "optionsEn": [
      "To quietly welcome the visiting New Year deity, avoid noisy kitchen tools, and let busy homemakers rest (by eating pre-made Osechi)",
      "Because everyone drank too much sake during New Year celebrations and using knives was dangerous",
      "Because a national law historically shut down all gas and water supplies in January",
      "Because winter in January was extremely dry and cooking raised fire hazards"
    ],
    "correctIndex": 0,
    "explanation": "お正月は新しい年の神様「歳神様」をお迎えする神聖な期間です。台所の神様を刺激しないよう火や包丁を使わず、また、普段忙しい家族（主婦）が家事を休み、事前に準備した保存食「おせち料理」を食べるように設計されています。",
    "explanationEn": "To respect the New Year deity, traditional custom avoided kitchen fire and knife noise. This allowed families to rest and enjoy pre-prepared Osechi food."
  },
  "hatsumode": {
    "question": "お正月に初めて神社に参拝する「初詣（はつもうで）」において、鳥居をくぐる際の正しい作法はどれでしょうか？",
    "questionEn": "What is the correct Shinto etiquette when crossing a Shinto shrine's Torii gate?",
    "options": [
      "大声で新年の目標を叫びながら、ダッシュで鳥居を駆け抜ける",
      "鳥居の真ん中を堂々と歩き、立ち止まって記念撮影をする",
      "鳥居の手前で立ち止まり、神域への敬意を示すために一礼（軽くお辞儀）をして、参道の端を歩く",
      "鳥居をくぐる前に、両手にお塩を塗って邪気を取り除く"
    ],
    "optionsEn": [
      "To dash through the Torii gate at maximum speed while shouting out your New Year goals",
      "To walk proudly right down the exact center of the gate and stop for a souvenir photo",
      "To pause before the gate, bow slightly to show respect for the sacred ground, and walk along the sides of the path",
      "To rub Shinto salt onto both of your hands to ward off evil spirits before crossing"
    ],
    "correctIndex": 2,
    "explanation": "鳥居は「ここから先は神聖な神域である」ことを示す境界線です。くぐる前に軽くお辞儀をし、神様の通り道である「参道の真ん中（正中）」を避けて端を歩くのが正しい作法です。",
    "explanationEn": "The Torii gate marks the entry to sacred ground. Pause to bow slightly before crossing, and walk along the sides, keeping the center clear for the deity."
  },
  "ryokan": {
    "question": "温泉旅館の客室に入った際、伝統的な飾り棚「床の間（とこのま）」の扱いに関して、重大なマナー違反となる行為はどれでしょうか？",
    "questionEn": "Which action is considered a major etiquette violation regarding the 'Tokonoma' alcove in a Ryokan?",
    "options": [
      "飾られている美しい掛け軸や生け花を、畳の上から静かに鑑賞すること",
      "床の間（一段高くなった板の間）の上に重い旅行バッグや荷物を置いたり、座ったりすること",
      "部屋に入られた仲居さんに軽く挨拶を交わすこと",
      "浴衣に着替えてから、部屋の座布団の上に座ること"
    ],
    "optionsEn": [
      "Quietly admiring the beautiful hanging scroll or seasonal flower arrangement from the tatami space",
      "Placing your heavy luggage/backpacks or sitting directly on the raised 'Tokonoma' platform",
      "Exchanging friendly and polite greetings with the room attendant (Nakai-san)",
      "Sitting down comfortably on the provided Zabuton floor cushions after changing into a Yukata"
    ],
    "correctIndex": 1,
    "explanation": "「床の間」は、美術品や掛け軸を飾って客人を歓迎する神聖な芸術スペースです。床の間の段差に荷物を置いたり、踏んだり、座ったりすることは極めて無作法な行為であり、厳禁とされています。",
    "explanationEn": "The Tokonoma is a sacred artistic space displaying calligraphy or flowers to welcome guests. Never place baggage, step, or sit on the platform."
  },
  "jinja_odera": {
    "question": "日本に共存する「神社」と「お寺」の参拝作法において、最も本質的な作法の違いはどれでしょうか？",
    "questionEn": "What is the primary difference in worship etiquette between a Shinto Shrine and a Buddhist Temple?",
    "options": [
      "神社では拍手をして参拝するが、お寺では拍手をせず静かに「合掌（手を合わせる）」する",
      "神社では目を閉じるが、お寺では目を大きく開いて仏像を睨みつける",
      "お寺では必ず賽銭を投げ入れるが、神社では賽銭は一切不要である",
      "神社では一礼するが、お寺では地面に這いつくばって頭を下げる"
    ],
    "optionsEn": [
      "Shrines require clapping hands to welcome deities, whereas Temples forbid clapping and require hands clasped silently in prayer",
      "Shrines require closing your eyes tightly, while Temples require staring intensely at the Buddhist statues",
      "Temples strictly require throwing money coins, while Shrines forbid any monetary offerings",
      "Shrines require bowing slightly, whereas Temples require full prostration flat on the ground"
    ],
    "correctIndex": 0,
    "explanation": "「神社」は神道の施設であり、「二礼二拍手一礼」でお金を投げ入れパンパンと拍手をします。「お寺」は仏教の施設であり、拍手はせず、静かに胸の前で手を合わせて「合掌（合掌礼拝）」してお祈りするのが正しいマナーです。",
    "explanationEn": "At Shinto shrines, perform 'Two Bows, Two Claps, One Bow.' At Buddhist temples, clasps hands silently ('Gassho') and pray without clapping."
  },
  "sadou": {
    "question": "お茶会（茶道）で抹茶をいただく際、茶碗を時計回りに二回回して飲む文化的理由はどれでしょうか？",
    "questionEn": "What is the cultural reason for rotating the tea bowl clockwise twice before drinking at a tea ceremony?",
    "options": [
      "抹茶の温度を素早く下げて、猫舌でも飲みやすくするため",
      "茶碗の正面（最も美しい絵柄がある部分）に直接口をつけるのを避けて敬意を示すため",
      "茶碗の底に沈んだ抹茶の粉末を均等に混ぜ合わせるため",
      "右利きの人だけに許された特別な儀式だから"
    ],
    "optionsEn": [
      "To quickly cool down the hot matcha green tea so it does not burn your tongue",
      "To show respect by avoiding putting your lips directly on the artistic front design of the tea bowl",
      "To stir and dissolve the settled matcha powder evenly at the bottom of the bowl",
      "Because it is a magical ritual permitted exclusively to right-handed guests"
    ],
    "correctIndex": 1,
    "explanation": "茶碗には「正面（最も美しい絵柄が描かれた顔）」があります。亭主へ敬意を示し、お茶碗を汚さないため、正面に直接口をつけないよう、右手で持ち左手にのせ、時計回りに二回（約90度）回してからいただきます。",
    "explanationEn": "Rotate the tea bowl clockwise twice to avoid drinking directly from its artistic front design, showing respect for the chef's selected artwork."
  },
  "kimono_yukata": {
    "question": "着物や浴衣を着用する際、絶対に守らなければならない重大な左右の重ね合わせルールはどれでしょうか？",
    "questionEn": "What is the absolute, non-negotiable garment overlap rule when putting on a Kimono or Yukata?",
    "options": [
      "「右前」（右の布を先に体に合わせ、左の布をその上に重ねて重ねる。左が上）",
      "「左前」（左の布を先に体に合わせ、右の布をその上に重ねて重ねる。右が上）",
      "左右の重ね合わせは、その日の気分や天気によって自由に変えて良い",
      "ベルト（帯）を巻く際、必ず胸の上でリボン結びにすること"
    ],
    "optionsEn": [
      "'Right-over-Left' (wrap the right side over your chest first, then overlay the left side on top—making the left flap visible)",
      "'Left-over-Right' (wrap the left side first, then overlay the right side on top—making the right flap visible)",
      "You are completely free to change the overlap depending on your daily mood or weather",
      "You must tie the Obi belt into a massive butterfly bow directly on the front of your chest"
    ],
    "correctIndex": 0,
    "explanation": "和装の鉄則は「右前（自分から見て右の襟が最初＝内側に入り、左の襟が上になる）」です。「左前」は、日本の歴史において「亡くなった人（死装束）」の着せ方となるため、重大な縁起の悪いタブーとなります。",
    "explanationEn": "Wrap the right side over your chest first, then overlay the left side on top. Wrapping the opposite way is reserved strictly for funerals."
  },
  "sensu_uchiwa": {
    "question": "暑い夏の日に扇子やうちわを使って涼をとる際、エレガントで周囲への配慮が行き届いた正しい作法はどれでしょうか？",
    "questionEn": "What is the elegant and polite way to use a folding fan (Sensu) to cool off in public?",
    "options": [
      "顔の真ん前で大きな風を起こし、隣の人の髪がなびくほど激しく仰ぐ",
      "扇子を広げた状態で相手を指し示し、指示を出しながら仰ぐ",
      "胸元より低い位置に構え、手首を柔らかく使って自分に向けて小さく優しく仰ぐ",
      "扇子を完全に広げずに、閉じた状態のままで頭を叩きながら仰ぐ"
    ],
    "optionsEn": [
      "To fan aggressively directly in front of your face, creating strong winds that blow the hair of nearby people",
      "To wave the fan while using its open tips to point at someone directly to make gestures",
      "To hold the fan below your chest and wave it gently toward yourself using soft wrist movements",
      "To keep the folding fan completely closed and tap your forehead repeatedly to cool off"
    ],
    "correctIndex": 2,
    "explanation": "扇子は上品に扱うのがコツです。胸元より低い位置で、首を動かさず手首を柔らかく使って優しく仰ぎます。強い風が周囲の人に直接当たらないように配慮するのが大人のエレガントな作法です。",
    "explanationEn": "Hold the fan below chest level and wave it gently. Avoid fanning aggressively to prevent creating uncomfortable drafts for nearby companions."
  },
  "ojigi": {
    "question": "日常の軽い挨拶や通りすがりの会釈において、最も適したお辞儀の正しい角度はどれでしょうか？",
    "questionEn": "What is the correct bowing angle for a casual everyday greeting or passing nod (Eshaku)?",
    "options": [
      "深く直角に頭を下げる「九十度のお辞儀」",
      "背筋を伸ばし、腰から綺麗に約「十五度」傾けるお辞儀",
      "背筋を伸ばし、腰からしっかりと「三十度」傾けるお辞儀",
      "頭を何度も上下に激しく振るお辞儀"
    ],
    "optionsEn": [
      "A deep, dramatic right-angle bow at 90 degrees",
      "Keeping your back straight and bending gracefully from the waist at 15 degrees",
      "Keeping your back straight and bending firmly from the waist at 30 degrees",
      "Shaking your head up and down aggressively multiple times"
    ],
    "correctIndex": 1,
    "explanation": "お辞儀は角度によって格式が変わります。「会釈（15度）」は廊下ですれ違う際などの日常の挨拶、「敬礼（30度）」はビジネスや顧客へ、「最敬礼（45度）」は深い謝罪や感謝の時に使用します。",
    "explanationEn": " bow angles carry different meanings: 'Eshaku' (15 degrees) is for casual nods, 'Keirei' (30 degrees) is for business, and 'Saikeirei' (45 degrees) is for deep apologies."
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
    console.log('🦅 Starting Traditional Japanese Events & Culture Manners SEO Pages Pre-rendering (Phase 2)...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_culture.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Traditional Japanese Culture data file at src/data/seo_vocab_culture.js');
        return;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_CULTURE;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word; // JP word/title
        const nameRaw = item.name; // details name
        const color = item.color || '#d63031'; // Traditional Red default

        const quiz = CULTURE_QUIZZES[slug] || {
            question: "日本の伝統的な正しい作法は？",
            questionEn: "What is correct traditional etiquette in Japan?",
            options: ["マナーを守る", "大声を出す", "ルールを無視する", "気にしない"],
            optionsEn: ["Respect the manners", "Shout loudly", "Ignore the rules", "Do not care"],
            correctIndex: 0,
            explanation: "相手を思いやり、静かにマナーを守るのが美しい伝統作法です。",
            explanationEn: "Being considerate and observing the rules gracefully is the golden rule of traditional etiquette."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `日本の伝統文化と行事マナー「${wordRaw}」の正しい作法・歴史・会話例文 | ${nameRaw} | Eagle Online`,
                description: `訪日旅行客や滞在者必見！日本の伝統行事・マナー「${wordRaw}」の正しい作法、やってはいけないタブー、文化的起源、日常英訳対話例文を完備。日本文化への深い理解と正しいマナーを身につけましょう！`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japanese Tradition & Etiquette: How to Practice "${wordRaw}" Correctly, Taboos & Origins | ${nameRaw} | Eagle Online`,
                description: `A comprehensive guide to Japanese cultural manners and events: "${wordRaw}". Master correct traditional etiquette, critical taboos (what NOT to do), cultural roots, and useful daily bilingual dialogue cards.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/culture/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the significance of "${wordRaw}" in Japanese culture?` : `日本文化における「${wordRaw}」の意味と起源は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `What are the critical taboos or manners for "${wordRaw}"?` : `「${wordRaw}」で絶対にやってはいけないタブーや正しいマナーは何ですか？`,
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
                "name": `Traditional Japanese Culture & Manners: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Intermediate / Advanced Conversational & Cultural Study",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Traditional Japanese Etiquette, Cultural Heritage & Social Manners" : "日本の伝統文化・年中行事・作法マナー",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/culture/${slug}`
            };

            // Compile options list for quiz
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
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #1d0f0c 0%, #080302 100%);
            color: #f6f5f4;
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
            border: 1px solid #ffd32a;
            color: #ffd32a;
            margin-bottom: 20px;
            box-shadow: 0 0 10px rgba(255,211,42,0.1);
        }
        .hero-panel {
            background: rgba(255, 255, 255, 0.02);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 28px;
            padding: 40px;
            text-align: center;
            box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
            margin-bottom: 30px;
            backdrop-filter: blur(12px);
            position: relative;
            overflow: hidden;
        }
        .hero-panel::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0; height: 4px;
            background: linear-gradient(90deg, #d63031, #ffd32a);
        }
        .kaomoji-display {
            font-size: 3.2rem;
            font-weight: 950;
            margin: 24px 0;
            color: #fff;
            text-shadow: 0 0 25px rgba(214, 48, 49, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, #d63031 0%, #3e0b0b 100%);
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
            box-shadow: 0 6px 20px rgba(255, 211, 42, 0.25);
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
            color: #ffd32a;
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
            color: #e2e1e0;
            margin: 0 0 16px 0;
        }
        .sub-text {
            font-size: 0.88rem;
            color: rgba(255,255,255,0.4);
            font-style: italic;
            margin-top: 4px;
        }
        .example-box {
            background: rgba(0, 0, 0, 0.3);
            border-left: 4px solid #d63031;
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
            border-color: #ffd32a;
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
            color: #d63031;
            text-align: right;
            margin-top: 8px;
        }
        .toast-notification {
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%) translateY(100px);
            background: linear-gradient(135deg, #2a0505 0%, #110202 100%);
            border: 1px solid #ffd32a;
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
            color: rgba(255,255,255,0.2);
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
            background: rgba(15, 10, 10, 0.45);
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
            background: linear-gradient(90deg, #d63031, #ffd32a);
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
            background: linear-gradient(135deg, #d63031 0%, #3e0b0b 100%);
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
            box-shadow: 0 6px 20px rgba(255, 211, 42, 0.3);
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
            border-color: #ffd32a;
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
            🏮 ${isEn ? `Traditional Japanese / ${item.category}` : `日本伝統文化 / ${item.category}`}
        </span>

        <!-- Hero copy-paste panel -->
        <div class="hero-panel">
            <h1 style="font-size: 1.8rem; font-weight: 950; margin: 0 0 8px 0; letter-spacing: -0.3px; color: #fff;">
                ${wordRaw}
            </h1>
            <p style="font-size: 1.15rem; font-weight: 800; color: #ffd32a; margin-top: 4px; margin-bottom: 24px;">
                ${nameRaw}
            </p>

            <div class="kaomoji-display" id="copy-target">${wordRaw}</div>

            <button class="copy-button" onclick="copySlang()">
                📋 <span>${isEn ? 'Copy Culture Word' : '和単語をコピペ用にコピー'}</span>
            </button>
        </div>

        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">⛩️ ${isEn ? 'Cultural Meaning & History' : '意味と歴史的背景'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>

        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">📜 ${isEn ? 'Historical Origins' : '伝統的なルーツ・起源'}</h2>
            <p class="card-text">
                ${isEn ? item.originEn : item.origin}
            </p>
        </div>

        <!-- How to Use Card (Etiquette & Taboos) -->
        <div class="content-card">
            <h2 class="card-h2">🚨 ${isEn ? 'Correct Manners & Taboos' : '正しい作法と避けるべきタブー'}</h2>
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
            <h2 class="card-h2" style="color: #ffd32a;">❓ ${isEn ? 'Bilingual Culture Quiz' : '1問限定！日本文化クイズ'}</h2>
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
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, #d63031 0%, #3e0b0b 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
                    🚀 ${isEn ? 'Join App for Free & Solve More' : 'アプリを無料で始めて続きを解く 🚀'}
                </a>
            </div>
        </div>

        <!-- Internal loops linking -->
        <div style="margin-top: 40px;">
            <h3 style="font-size: 1.1rem; font-weight: 900; color: #fff; margin: 0 0 16px 0; letter-spacing: -0.2px;">
                🔗 ${isEn ? 'Master More Japanese Essentials' : '日本語の基礎トレーニングを学ぶ'}
            </h3>
            <div class="cross-links-grid">
                ${crossLinksHtml}
            </div>
        </div>
    </div>

    <!-- CVR Floating Banner -->
    <div class="cvr-floating-banner" id="floating-banner">
        <div class="banner-avatar">🌸</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Explore Traditional Japan! 🏮' : 'ハルカ部長と日本の伝統マナー特訓！ 🏮'}</div>
            <div class="banner-text">${isEn ? 'Learn natural etiquette and events hands-on with Haruka in Story Mode!' : 'ストーリーモードで神社参拝や茶道のリアルなマナーを楽しく学習しよう！'}</div>
        </div>
        <a href="${OFFICIAL_DOMAIN}/" class="banner-cta-btn">
            ${isEn ? 'Start Story' : 'ストーリーを体験する'}
        </a>
    </div>

    <!-- Copy Toast notification -->
    <div class="toast-notification" id="toast-notify">
        <span>✨</span> <span>${isEn ? 'Word copied!' : '和単語をコピーしました！'}</span>
    </div>

    <!-- Interactive JS for Copy & Quiz -->
    <script>
        function copySlang() {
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

    console.log(`🎉 Generated ${totalGenerated} static culture dictionary HTML files!`);
}

generateAll().catch(err => {
    console.error('❌ Error during culture pages generation:', err);
});
