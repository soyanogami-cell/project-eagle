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

// 12 Bilingual High-Quality Quizzes for Food & Dining Etiquette
const FOOD_QUIZZES = {
  "sushi": {
    "question": "お寿司を醤油につけて食べる際、崩れを防ぎ美味しく味わうための正しいマナーはどれでしょうか？",
    "questionEn": "What is the correct and polite way to dip Nigiri sushi in soy sauce?",
    "options": [
      "シャリ（酢飯）側を直接醤油に浸す",
      "ネタ（魚）側の先端に軽く醤油をつける",
      "ネタとシャリを箸で引き剥がして別々につける",
      "小皿の醤油をお寿司の真上から直接かける"
    ],
    "optionsEn": [
      "Dip the Shari (rice) side directly into soy sauce",
      "Dip only the tip of the Neta (fish) side lightly",
      "Separate the fish and rice with chopsticks to dip",
      "Pour soy sauce from the dish directly on top of the sushi"
    ],
    "correctIndex": 1,
    "explanation": "シャリ（ご飯）側に醤油をつけると、米が醤油を吸いすぎて崩れてしまい、本来の風味を損ないます。手または箸で掴み、お寿司を傾けてネタの先端に軽くつけるのが正しい作法です。",
    "explanationEn": "Dipping the vinegared rice (Shari) makes it absorb too much soy sauce and fall apart. Always tilt the sushi slightly to dip only the tip of the fish (Neta)."
  },
  "ramen": {
    "question": "日本のラーメン店で麺を食べる際、「音を立ててすする」行為の正しい文化的解釈はどれでしょうか？",
    "questionEn": "What is the correct cultural view of slurping ramen in Japan?",
    "options": [
      "重大なマナー違反であり、周囲に不快感を与える行為とされる",
      "スープと空気を一緒に取り込んで風味を愉しみ、冷ますための正しい作法とされる",
      "歴史的な背景はなく、現代の若者だけが好む食べ方である",
      "スープを残さずにすべて飲み干す場合にのみ許される行為である"
    ],
    "optionsEn": [
      "It is a major table taboo that causes extreme discomfort to locals",
      "It is proper etiquette designed to draw in air, enhance aroma, and cool the hot noodles",
      "It is a modern fad practiced strictly by the younger generation",
      "It is allowed exclusively if you finish all the broth to the last drop"
    ],
    "correctIndex": 1,
    "explanation": "日本では、麺をすすることは失礼ではなく、むしろ風味を最大限に引き出して味わい、熱いスープから麺を冷ましながら食べるための理にかなった正しい作法とされています。",
    "explanationEn": "Slurping is not rude in Japan; it draws in air to maximize the Dashi broth's aroma and naturally cools the hot noodles as you eat."
  },
  "izakaya": {
    "question": "日本の居酒屋で注文していないのに最初に出てくる「お通し（Otoshi）」に関する説明で正しいものはどれでしょうか？",
    "questionEn": "Which explanation is correct regarding the 'Otoshi' appetizer served at Japanese Izakayas?",
    "options": [
      "店舗側の手違いによるサービス品なので、料金は発生しない",
      "「席料（テーブルチャージ）」を兼ねて提供される伝統的な小皿料理であり、有料である",
      "自分で他の小皿料理といつでも自由に取り替えられるシステムである",
      "お酒を一切飲まない（ノンアルコール）グループには提供してはいけない規則である"
    ],
    "optionsEn": [
      "It is a complimentary dish served by mistake and is completely free",
      "It is a traditional small appetizer that serves as a standard cover charge (billed to the guest)",
      "It is a self-service plate that you can exchange for any other dish at any time",
      "It is forbidden to be served to guests who only order non-alcoholic soft drinks"
    ],
    "correctIndex": 1,
    "explanation": "「お通し（または突き出し）」は、日本の居酒屋で共通する席料（テーブルチャージ）を兼ねた有料の小さなおもてなし料理です。日本の居酒屋文化を維持するための伝統的なルールとなっています。",
    "explanationEn": "An 'Otoshi' is a small seasoned dish serving as a traditional cover charge (table charge) in Japanese Izakayas, acting as a welcoming appetizer before your main orders arrive."
  },
  "okaikei": {
    "word": "お会計",
    "question": "日本の飲食店でのグループでの「お会計（お支払い）」において、最も歓迎されるマナーはどれでしょうか？",
    "questionEn": "What is the most appreciated payment etiquette when paying as a group in Japan?",
    "options": [
      "レジで1人ずつ順番にクレジットカードを出して、1円単位まで別々に決済する",
      "テーブルチェックの際、スタッフ全員に小銭をバラバラに手渡す",
      "グループ内で事前に集金するか誰か1人がまとめて一括で支払う",
      "支払わずに店を出て、後日まとめて銀行振込で送金する"
    ],
    "optionsEn": [
      "Having everyone queue at the register to charge tiny separate sums to multiple credit cards",
      "Handing scattered small coins directly to all the waitstaff in the dining room",
      "Collecting cash beforehand or having one person settle the entire bill in a single payment",
      "Leaving the restaurant without paying and wire-transferring the money later"
    ],
    "correctIndex": 2,
    "explanation": "日本の飲食店ではレジの混雑やトラブルを防ぐため、大人数での細かな個別決済（特に多くのクレジットカードの連続処理）を好まない店舗が多いです。まとめて一括支払いをするのがスマートです。",
    "explanationEn": "To prevent register delays, most Japanese venues prefer a single group payment. It is highly appreciated to collect money beforehand and have one person settle the bill."
  },
  "oshibori": {
    "question": "席に着いた際に提供される濡れタオル「おしぼり」の使用において、マナー違反とされる行為はどれでしょうか？",
    "questionEn": "Which action is considered bad table manners when using the wet 'Oshibori' towel?",
    "options": [
      "食事を始める前に、手や指先をきれいに拭いて清潔にする",
      "顔や首、おでこをゴシゴシと拭いたり、テーブルの汚れを雑巾のように拭き取る",
      "使い終わったら軽く折りたたんで、テーブルの横に置いておく",
      "温かいおしぼりを両手で受け取り、おもてなしの心を感じる"
    ],
    "optionsEn": [
      "Wiping your hands and fingers clean before starting to eat your meal",
      "Vigorously scrubbing your face, neck, or forehead, or wiping liquid spills off the table",
      "Lightly folding the towel and placing it neatly at the side after use",
      "Receiving a warm towel with both hands to appreciate the hospitality"
    ],
    "correctIndex": 1,
    "explanation": "おしぼりは「自分の手と指先を清潔にするためのもの」です。顔や首を拭くことや、テーブルの汚れを雑巾代わりに拭くことは、マナー違反および周囲に不快感を与える見苦しい行為とされています。",
    "explanationEn": "The Oshibori is strictly to clean your hands. Scrubbing your face/neck or using it to wipe messy spills like a rag is considered highly ungraceful."
  },
  "allergy": {
    "question": "ピーナッツアレルギーがあり、飲食店でその食材を確実に避けてもらいたい場合の正しい伝え方はどれでしょうか？",
    "questionEn": "What is the correct Japanese phrase to safely convey a peanut allergy to waitstaff?",
    "options": [
      "ピーナッツはまあまあ嫌いです（Pīnatsu wa māmā kirai desu）",
      "ピーナッツアレルギーがあります。入っていますか？（Pīnatsu arergī ga arimasu. Haitte imasu ka?）",
      "ピーナッツをたくさん入れてください（Pīnatsu o takusan irete kudasai）",
      "何も食べたくないです（Nani mo tabetakunai desu）"
    ],
    "optionsEn": [
      "Pīnatsu wa māmā kirai desu (I mildly dislike peanuts)",
      "Pīnatsu arergī ga arimasu. Haitte imasu ka? (I have a peanut allergy. Is it included?)",
      "Pīnatsu o takusan irete kudasai (Please put in lots of peanuts)",
      "Nani mo tabetakunai desu (I do not want to eat anything)"
    ],
    "correctIndex": 1,
    "explanation": "「〜アレルギーがあります（~ arergī ga arimasu）」とはっきり伝えることが、厨房で別の調理器具を使ってもらうなどの安全なアレルギー対応を引き出すために最も確実な表現です。",
    "explanationEn": "Saying '~ arergī ga arimasu' clearly communicates your medical condition, alerting the kitchen to prepare your food safely with clean utensils."
  },
  "itadakimasu": {
    "question": "食事の前に手を合わせて言う「いただきます」という言葉に込められた、最も本質的な文化的意味はどれでしょうか？",
    "questionEn": "What is the primary cultural and philosophical meaning behind saying 'Itadakimasu'?",
    "options": [
      "「早く食べたいので料理を急いでください」というスタッフへの催促",
      "「料金をしっかり支払いました」という店舗側への証明の挨拶",
      "食材（生き物）の命を自分の命として頂戴すること、および準備に関わった人々への感謝",
      "お腹がとても空いて食べ物が美味しいことを自慢する表現"
    ],
    "optionsEn": [
      "A quick reminder to the waitstaff to hurry up because you are starving",
      "A formal declaration to the shop that you have already paid for the service",
      "Expressing gratitude for receiving the lives of the ingredients, and thanking the people involved",
      "A boastful statement bragging about how delicious your meal is going to be"
    ],
    "correctIndex": 2,
    "explanation": "「いただきます（頂戴する）」は、自然の恵みや動植物の「尊い命を頂く」ことへの感謝と、農家・漁師・料理人などその食事をテーブルに運ぶために労力を尽くしたすべての人々への感謝を示す深い言葉です。",
    "explanationEn": "'Itadakimasu' literally means 'I humbly receive.' It acts as a profound thank-you to the animals and plants sacrificed for the meal, and the people who prepared it."
  },
  "kanpai": {
    "question": "日本のビジネスの飲み会で上司や取引先のお客様とグラスを合わせて「乾杯」をする際、最も正しいマナーはどれでしょうか？",
    "questionEn": "What is the correct toasted glass etiquette when clinking with a boss or client in Japan?",
    "options": [
      "相手のグラスよりも高い位置に自分のグラスを持ち上げて力強くぶつける",
      "グラスを相手の顔の高さまで一気に投げつけるように近づける",
      "相手のグラスのフチよりも、自分のグラスのフチを少し低い位置に保って軽く合わせる",
      "テーブルを叩いて大きな音を出してグラスをぶつけずに飲む"
    ],
    "optionsEn": [
      "Raise your glass much higher than theirs and clink it with great force",
      "Thrust your glass directly toward their face in a dramatic fashion",
      "Keep the rim of your glass slightly lower than theirs and touch gently",
      "Burlap the table loudly and drink immediately without toasting"
    ],
    "correctIndex": 2,
    "explanation": "お酌や乾杯の席では、目上の人に対する敬意を示すため、相手のグラスのフチよりも自分のグラスを「低い位置」に保って軽く合わせるのが日本の伝統的なビジネスマナーです。",
    "explanationEn": "To show proper respect, keep the rim of your glass slightly lower than that of your client or senior when making contact at toast ceremonies."
  },
  "pouring": {
    "question": "瓶ビールから他の人のグラスへお酒を注ぐ（お酌をする）際、最も失礼とされる行為はどれでしょうか？",
    "questionEn": "Which action is considered extremely rude when pouring bottled beer for someone else?",
    "options": [
      "ビール瓶を片手だけで持ち、ラベル（銘柄）を真下に向けて適当に注ぐ",
      "ビール瓶を右手で持ち、左手をボトルの下に添えて両手で丁寧に注ぐ",
      "ボトルのラベル（銘柄）を上に向けて、相手に名前が見えるように注ぐ",
      "泡が立ちすぎないよう、相手のグラスを傾けてもらいながらゆっくりと注ぐ"
    ],
    "optionsEn": [
      "Holding the bottle with only one hand and pouring randomly with the brand label facing down",
      "Holding the bottle with your right hand and supporting the middle with your left, pouring politely",
      "Keeping the brand label facing upward so the receiver can read it clearly",
      "Pouring slowly while having the receiver tilt their glass slightly to avoid excessive foam"
    ],
    "correctIndex": 0,
    "explanation": "お酒を注ぐ際は必ず「両手」で行い、ボトルの銘柄が相手に見えるよう「ラベルを上にする」のが基本マナーです。片手だけで適当に注いだり、ラベルを隠すのは無作法とされます。",
    "explanationEn": "Always pour beer using both hands, ensuring the brand label faces upward. Pouring single-handedly or hiding the label is considered highly bad manners."
  },
  "bento": {
    "question": "新幹線や電車の「駅弁」を購入して食事を楽しむ際、マナー違反とされる状況はどれでしょうか？",
    "questionEn": "In which situation is it considered bad etiquette to eat a bento on a train?",
    "options": [
      "長距離を走る新幹線のリクライニングシートで、テーブルを出して駅弁を食べる",
      "通勤客がギューギューに詰め込まれたロングシート（横並び座席）の通勤電車内で食べる",
      "匂いが周囲のお客の邪魔にならないよう、マイルドな匂いの駅弁を選ぶ",
      "ゴミを車内に放置せず、降車時に駅のゴミ箱へ確実に分別して捨てる"
    ],
    "optionsEn": [
      "Eating on a Shinkansen bullet train using the folded seat tray tables",
      "Eating inside a crowded daily commuter train with longitudinal (side-by-side) seats",
      "Choosing a bento with mild odors so you do not disturb nearby passengers",
      "Carrying your empty box off the train to throw it into a sorted station recycle bin"
    ],
    "correctIndex": 1,
    "explanation": "新幹線や長距離特急など「座席テーブル」がある車内での食事は一般的で歓迎されますが、通勤電車や地下鉄などの「横並びの座席（ロングシート）」で食事をとることは重大なマナー違反です。",
    "explanationEn": "While dining is welcome on long-distance trains with trays (like Shinkansen), eating inside crowded everyday commuter trains with long bench seats is a major taboo."
  },
  "zashiki": {
    "question": "畳の和室（座敷）で食事をする際、靴の脱ぎ方やマナーとして最も正しいものはどれでしょうか？",
    "questionEn": "What is the correct and polite way to remove and align shoes before stepping onto Tatami?",
    "options": [
      "部屋に背を向けたまま靴を脱ぎ、揃えずにそのまま畳に上がる",
      "靴を履いたまま畳の上に立ち、上がってからゆっくりと靴を脱ぐ",
      "まず前を向いて上がってから、後ろを振り返って手で靴を綺麗に揃え、入り口と逆（外）に向ける",
      "素足（裸足）のまま畳に上がり、靴はそのまま玄関の真ん中に放置する"
    ],
    "optionsEn": [
      "Remove your shoes with your back turned to the room, leaving them unaligned on the step",
      "Step onto the Tatami mats in your shoes, then remove them slowly after getting on",
      "Step onto the floor facing forward first, then turn around, squat to align the shoes facing the exit",
      "Walk onto the straw mats in bare feet and leave your shoes scattered directly in the middle"
    ],
    "correctIndex": 2,
    "explanation": "靴を脱ぐ際は、まず正面を向いたまま床に上がり、その後にかがんで手で靴を綺麗に揃え、靴の先端を「出口（外）」に向けて端に寄せるのが美しい日本の伝統的な玄関作法です。また、畳の上に素足で上がるのはマナー違反とされるため、靴下を着用しましょう。",
    "explanationEn": "Step up facing forward first, then turn around, squat, and use your hands to align your shoes facing the exit. Avoid bare feet on Tatami; clean socks are preferred."
  },
  "servicetips": {
    "question": "日本のホテルや料亭、レストランにおける「チップ（お小遣い）」に関する認識で、正しいものはどれでしょうか？",
    "questionEn": "What is the correct understanding of the tipping habit in Japan?",
    "options": [
      "チップの習慣は一切なく、テーブルに現金を置いていくと「忘れ物」とみなされる",
      "お会計の15%から20%を必ずテーブルの上に置いていかなければならないルールがある",
      "サービスが良いときはクレジットカードで個別にチップを追加して承認する必要がある",
      "チップを渡さないとスタッフから怒鳴られて退店させられる危険がある"
    ],
    "optionsEn": [
      "Tipping is not practiced; leaving cash on a table will prompt staff to chase you to return 'forgotten cash'",
      "You are strictly required to leave 15% to 20% of your total bill on the dining table",
      "You must authorize additional tips on your credit card slip if the hospitality was good",
      "You risk being yelled at and kicked out by the manager if you do not leave a tip"
    ],
    "correctIndex": 0,
    "explanation": "日本にはチップを渡す習慣は一切ありません。良質なサービスは「元のメニュー価格」や、お会計に含まれる「サービス料」に内包されているべきという考え方です。現金を置いていくと忘れ物として届けられます。感謝は笑顔で「ごちそうさまでした！」と伝えるのが最もスマートです。",
    "explanationEn": "Tipping is completely unpracticed in Japan. Stellar service is considered standard. Leaving cash will just cause confusion; simply say 'Gochisousama deshita' to express thanks."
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
    console.log('🦅 Starting Japanese Food & Dining Etiquette SEO Pages Pre-rendering (Phase 2)...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_food.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Japanese Food data file at src/data/seo_vocab_food.js');
        return;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_FOOD;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word; // JP word/title
        const nameRaw = item.name; // details name
        const color = item.color || '#2ecc71'; // Matcha Green default

        const quiz = FOOD_QUIZZES[slug] || {
            question: "日本の食事での正しい作法は？",
            questionEn: "What is correct table manners in Japan?",
            options: ["美味しく食べる", "音を出さない", "おしぼりで顔を拭く", "お行儀よくする"],
            optionsEn: ["Eat deliciously", "Stay silent", "Wipe face with towel", "Behave nicely"],
            correctIndex: 0,
            explanation: "食事を感謝の心で美味しくいただくのが一番大切な作法です。",
            explanationEn: "Eating with a thankful heart and enjoying the food is the ultimate table manner."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `日本の食文化とレストランマナー「${wordRaw}」の正しい作法・歴史・会話例文 | ${nameRaw} | Eagle Online`,
                description: `訪日旅行客や食事制限がある方必見！日本の食文化・テーブルマナー「${wordRaw}」の正しい食事作法、やってはいけないタブー、歴史的起源、日常英訳対話例文を完備。日本食を美味しく正しく愉しみましょう！`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japanese Dining & Table Manners: How to Enjoy "${wordRaw}" Correctly, Taboos & Useful Phrases | ${nameRaw} | Eagle Online`,
                description: `A comprehensive guide to Japanese food culture and restaurant manners: "${wordRaw}". Master correct dining etiquette, critical table taboos (what NOT to do), cultural roots, and useful daily bilingual dialogue cards.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/food/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the significance of "${wordRaw}" in Japanese dining culture?` : `日本食文化における「${wordRaw}」の意味と起源は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `What are the critical taboos or table manners for "${wordRaw}"?` : `「${wordRaw}」で絶対にやってはいけないタブーや正しい食事マナーは何ですか？`,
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
                "name": `Japanese Dining Etiquette & Food Culture: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Intermediate / Advanced Conversational & Culinary Study",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Dining Etiquette, Culinary History & Restaurant Phrases" : "日本の食文化・テーブルマナー・飲食店日本語フレーズ",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/food/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/food/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/food/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/food/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/food/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #091c0e 0%, #030a05 100%);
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
            background: linear-gradient(90deg, #2ecc71, #ff7f50);
        }
        .kaomoji-display {
            font-size: 3.2rem;
            font-weight: 950;
            margin: 24px 0;
            color: #fff;
            text-shadow: 0 0 25px rgba(46, 204, 113, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, #2ecc71 0%, #0d381e 100%);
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
            color: #ff7f50;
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
            border-left: 4px solid #2ecc71;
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
            color: #2ecc71;
            text-align: right;
            margin-top: 8px;
        }
        .toast-notification {
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%) translateY(100px);
            background: linear-gradient(135deg, #091a0f 0%, #030804 100%);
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
            background: rgba(10, 20, 12, 0.45);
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
            background: linear-gradient(90deg, #2ecc71, #ff7f50);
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
            background: linear-gradient(135deg, #2ecc71 0%, #0d381e 100%);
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
            border-color: #2ecc71;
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
            🍣 ${isEn ? `Dining Culture / ${item.category}` : `日本食文化 / ${item.category}`}
        </span>

        <!-- Hero copy-paste panel -->
        <div class="hero-panel">
            <h1 style="font-size: 1.8rem; font-weight: 950; margin: 0 0 8px 0; letter-spacing: -0.3px; color: #fff;">
                ${wordRaw}
            </h1>
            <p style="font-size: 1.15rem; font-weight: 800; color: #ff7f50; margin-top: 4px; margin-bottom: 24px;">
                ${nameRaw}
            </p>

            <div class="kaomoji-display" id="copy-target">${wordRaw}</div>

            <button class="copy-button" onclick="copySlang()">
                📋 <span>${isEn ? 'Copy Word / Expression' : 'コピペ用に単語・表現をコピー'}</span>
            </button>
        </div>

        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">🍱 ${isEn ? 'Culinary Meaning & Practice' : '意味と食文化的解説'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>

        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">📜 ${isEn ? 'Historical Origins' : '歴史と食のルーツ'}</h2>
            <p class="card-text">
                ${isEn ? item.originEn : item.origin}
            </p>
        </div>

        <!-- How to Use Card (Etiquette & Taboos) -->
        <div class="content-card">
            <h2 class="card-h2">🚨 ${isEn ? 'Dining Etiquette & Taboos' : '正しい食事マナーと避けるべきタブー'}</h2>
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
            <h2 class="card-h2" style="color: #2ecc71;">❓ ${isEn ? 'Bilingual Dining Quiz' : '1問限定！和食マナークイズ'}</h2>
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
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, #2ecc71 0%, #0d381e 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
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
            <div class="banner-title">${isEn ? 'Taste & Learn with Haruka! 🍣' : 'ハルカ部長とお食事マナー特訓！ 🍣'}</div>
            <div class="banner-text">${isEn ? 'Master natural Japanese restaurant conversations hands-on in Story Mode!' : 'ストーリーモードでお寿司や居酒屋のリアルな会話を体験しよう！'}</div>
        </div>
        <a href="${OFFICIAL_DOMAIN}/" class="banner-cta-btn">
            ${isEn ? 'Start Story' : 'ストーリーを体験する'}
        </a>
    </div>

    <!-- Copy Toast notification -->
    <div class="toast-notification" id="toast-notify">
        <span>✨</span> <span>${isEn ? 'Copied to clipboard!' : 'クリップボードにコピーしました！'}</span>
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

    console.log(`🎉 Generated ${totalGenerated} static food dictionary HTML files!`);
}

generateAll().catch(err => {
    console.error('❌ Error during food pages generation:', err);
});
