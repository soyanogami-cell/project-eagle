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

// 12 Bilingual High-Quality Quizzes for Ryokan & Sento Etiquette
const RYOKAN_QUIZZES = {
  "yukata": {
    "question": "温泉旅館や夏祭りで「浴衣（Yukata）」を着る際、絶対に守らなければならない重ね方のルールは？",
    "questionEn": "When putting on a 'Yukata' robe at a hot spring resort, what is the absolute rule for folding the front flaps?",
    "options": [
      "自分から見て右の襟を先に体に合わせ、左側をその上に重ねる（右前）",
      "自分から見て左の襟を先に合わせ、右側をその上に重ねる（左前）",
      "前後はどちらでもよく、ボタンで留める",
      "帯（おび）を巻かずに開けたまま着用する"
    ],
    "optionsEn": [
      "Fold the right side against your body first, then overlap the left side over it (Right-before-Left)",
      "Fold the left side against your body first, then overlap the right side over it (Left-before-Right)",
      "It does not matter, as long as it is secured with buttons",
      "Wear it fully open without wrapping the sash (Obi)"
    ],
    "correctIndex": 0,
    "explanation": "正しい着方は「右前（左が上）」です。逆の「左前（右が上）」は、亡くなった方の死装束と同じ重ね方になるため、日本では深刻なマナー違反（縁起が悪いタブー）となります。",
    "explanationEn": "Always overlap the left flap over the right (from your perspective). Overlapping the right over the left is reserved for corpses at Shinto funerals and is a major bad-luck taboo."
  },
  "tattoo": {
    "question": "タトゥーがある人が日本の一般的な温泉に入る際、入浴許可をもらうために最も有効な対応手段は？",
    "questionEn": "What is the most effective modern way for someone with tattoos to gain entry into public Japanese hot springs?",
    "options": [
      "防水のカバーシール（タトゥー隠しシール）でタトゥーを完全に覆い隠す",
      "お風呂用の水着や長袖の衣類を着用したまま湯船に飛び込む",
      "店員にタトゥーが偽物であると大声で説明する",
      "タトゥーがあることを隠し通し、見つかったら怒り出す"
    ],
    "optionsEn": [
      "Completely cover the tattoos using skin-colored waterproof adhesive cover patches",
      "Wear a bathing suit or long-sleeve rashguard directly inside the communal hot tub",
      "Loudly explain to the reception clerks that the tattoos are fake stickers",
      "Sneak in, hide your body, and get angry if a staff member confronts you"
    ],
    "correctIndex": 0,
    "explanation": "タトゥーがある場合、多くの温泉施設では「カバーシール（タトゥー隠しパッチ）で隠すこと」を条件に入浴を認めています。シールで隠れないほど大きい場合は、貸切風呂（家族風呂）の利用が推奨されます。",
    "explanationEn": "Many progressive facilities allow entry if you completely conceal the body art under waterproof patches. For larger sleeve tattoos, booking a private bath (Kashikiri-buro) is highly recommended."
  },
  "kakeyu": {
    "question": "大浴場の共有湯船（浴槽）に浸かる前に、体の汚れを落とし、お湯に慣らすために行う動作を何と呼びますか？",
    "questionEn": "What is the term for rinsing your body with warm spring water before entering the communal bath?",
    "options": [
      "「かけ湯（Kakeyu）」",
      "「水風呂」",
      "「のぼせ」",
      "「湯上がり」"
    ],
    "optionsEn": [
      "\"Kakeyu\" (Preliminary Rinsing)",
      "\"Mizu-buro\" (Cold Bathing)",
      "\"Nobose\" (Heat Flush)",
      "\"Yuagari\" (Post-Bath)"
    ],
    "correctIndex": 0,
    "explanation": "「かけ湯（Kakeyu）」と呼びます。浴槽のそばの温泉を湯桶で汲み、心臓から遠い足元から順に浴びて全身を清めます。これにより shared-water の衛生が保たれます。",
    "explanationEn": "It is called 'Kakeyu' (preliminary rinsing). Scoop warm spring water from the source and pour it over your skin, starting from your feet to acclimatize to the heat."
  },
  "yuagari": {
    "question": "温泉や銭湯から上がった後、湯上がり処で飲む日本の定番の伝統的ドリンクといえば？",
    "questionEn": "What is the iconic, nostalgic Japanese beverage traditionally enjoyed at lounges immediately after taking a hot bath?",
    "options": [
      "ガラス瓶に入った冷たい牛乳（またはコーヒー牛乳）",
      "温かい超激辛のスパイスハーブティー",
      "冷たいヤシの実（ココナッツ）の生ジュース",
      "炭酸エナジードリンクの缶"
    ],
    "optionsEn": [
      "Chilled glass-bottled fresh milk (or coffee-flavored sweet milk)",
      "Hot, extremely spicy spiced herbal tea",
      "Freshly sliced tropical coconut water",
      "A can of carbonated energy drink"
    ],
    "correctIndex": 0,
    "explanation": "お風呂上がりに冷たい「瓶入り牛乳」や「コーヒー牛乳」を飲むのは、昭和時代からの銭湯名物であり、日本の定番入浴文化です。のぼせた体に最高のご褒美となります。",
    "explanationEn": "Drinking ice-cold bottled milk or sweet 'Coffee Milk' from glass bottles is a legendary post-bath ritual dating back to the Showa era, replenishing calcium and hydration."
  },
  "welcome-tea": {
    "question": "旅館のお部屋にチェックインした後、温かいお茶と地元のお茶菓子をいただくサービス（おもてなし）の医学的な目的は？",
    "questionEn": "What practical medical benefit does the welcome green tea and local sweet served at Ryokan check-in provide?",
    "options": [
      "糖分と水分を事前に補給し、温泉入浴中の低血糖による立ちくらみ（めまい）を防ぐため",
      "お腹を限界まで膨らませ、夕食を少食にさせるため",
      "宿泊客を早く寝かせて電気代を節約するため",
      "お茶とお菓子で味覚を麻痺させるため"
    ],
    "optionsEn": [
      "To replenish sugars and hydration beforehand, preventing dizziness or low blood sugar drops in hot baths",
      "To completely fill your stomach so you eat less at the expensive Kaiseki dinner",
      "To make you sleepy instantly so the hotel can save electricity costs",
      "To temporarily numb your taste buds before dining"
    ],
    "correctIndex": 0,
    "explanation": "温泉はカロリー消費が高く、空腹で入ると立ちくらみ（低血糖）の原因になります。あらかじめお茶菓子で少量の糖分を取り、お茶で水分を補給することで、安全に入浴できます。",
    "explanationEn": "Bathing in hot thermal spring water consumes significant energy. Eating the provided sweet raises blood sugar levels, safeguarding against sudden fainting or dizzy spells."
  },
  "futon": {
    "question": "旅館のスタッフが客室にお布団を敷いてくれる代表的な時間帯はいつですか？",
    "questionEn": "When does the ryokan staff typically enter your tatami room to prepare your traditional futon bedding?",
    "options": [
      "宿泊客が客室を空けて、お食事処や部屋で夕食を食べている間",
      "宿泊客がチェックインする前の、早朝朝6時",
      "宿泊客が布団の上でパソコン作業をしている最中",
      "翌朝チェックアウトを済ませて出発した直後"
    ],
    "optionsEn": [
      "While you are out of the room eating dinner at the dining hall or restaurant space",
      "Early in the morning around 6:00 AM before you even check-in",
      "In the middle of the afternoon while you are actively working on your laptop on the floor",
      "Right after you check out and depart the hotel the next morning"
    ],
    "correctIndex": 0,
    "explanation": "布団は「夕食中」に敷かれるのが一般的です。客がいない間にスタッフが入室して迅速に敷きます。朝食中には布団を片付ける「布団上げ」が行われることもあります。",
    "explanationEn": "Laying out the futon is timed during your Kaiseki dinner. Dedicated attendants slip inside your room to prepare the beds, allowing you to sleep instantly upon returning."
  },
  "room-service": {
    "question": "旅館の伝統的な食事スタイル「部屋食（Heyashoku）」の最大の魅力はどれですか？",
    "questionEn": "What is the primary appeal of the traditional 'Heyashoku' (In-Room Dining) style at Japanese ryokans?",
    "options": [
      "他の客に顔を合わせず、浴衣姿のままプライベート空間で極上の懐石料理をゆっくり堪能できること",
      "お食事の料金が無料サービスになり、いくらでも食べ放題なこと",
      "自分で食材を切り、客室で料理を作る体験ができること",
      "食後に自分でお皿をすべて洗うことでエクササイズになること"
    ],
    "optionsEn": [
      "Dine privately in your comfy yukata robe without interacting with other hotel guests",
      "Kaiseki dining fees are completely waived, allowing all-you-can-eat buffets",
      "You chop raw ingredients and cook the entire multicourse meal by yourself on the tatami floor",
      "Washing all the plates after dining serves as a fun fitness exercise"
    ],
    "correctIndex": 0,
    "explanation": "「部屋食」は、客室で自分たちだけで料理を楽しめるプライベートサービスです。周囲を気にせず、浴衣姿のままリラックスして最高の郷土料理や懐石を味わえます。",
    "explanationEn": "'Heyashoku' provides private dining inside your guest room. A room attendant delivers Kaiseki dishes in courses, letting you relax in your yukata robe away from crowds."
  },
  "bath-swap": {
    "question": "温泉旅館で、朝と夜で「男湯」と「女湯」ののれんが掛け替わり、お風呂が入れ替わる目的は？",
    "questionEn": "Why do separated male and female bath halls rotate/swap entrances overnight or between shifts?",
    "options": [
      "宿泊客が景色や浴槽のデザインが異なる「両方のお風呂」を体験して楽しめるようにするため",
      "温泉の男女の混雑具合をコンピューターで計測するため",
      "男湯と女湯のお湯を巨大なポンプで急激に入れ替え、混ぜ合わせるため",
      "防犯カメラのチェックと、従業員がサボる時間を作るため"
    ],
    "optionsEn": [
      "So guests can experience and enjoy both bathhouses, which feature different designs and garden views",
      "To computationally measure the density of male and female crowds in real-time",
      "To rapidly pump and mix the male and female bathwaters together using massive pipes",
      "To conduct security checks and provide rest breaks for lazy employees"
    ],
    "correctIndex": 0,
    "explanation": "大浴場は左右で「露天風呂の景色」や「檜風呂・岩風呂」といった構造が異なることが多いです。入れ替えシステムにより、1回の宿泊で両方の魅力を味わうことができます。",
    "explanationEn": "Communal baths are designed with varying aesthetics (e.g., outdoor garden views vs indoor cypress wood). Swapping overnight allows guests to experience both layouts."
  },
  "bandai": {
    "question": "昭和レトロな銭湯において、脱衣所の入り口中央に高く設置された伝統的な受付・会計台を何と呼びますか？",
    "questionEn": "What is the term for the nostalgic, elevated cashier counter stationed between the changing rooms at traditional Sento public baths?",
    "options": [
      "「番台（Bandai）」",
      "「改札口」",
      "「番所」",
      "「カウンターテーブル」"
    ],
    "optionsEn": [
      "\"Bandai\" (Elevated Cashier Platform)",
      "\"Kaisatsuguchi\" (Ticket gates)",
      "\"Bansho\" (Samurai guard box)",
      "\"Counter Table\" (Standard bar counter)"
    ],
    "correctIndex": 0,
    "explanation": "「番台（Bandai）」と呼びます。番台からは男湯・女湯の両方の脱衣所を見渡すことができ、料金の支払いを受け付けると同時に、盗難防止や急病人の発生を防ぐ安全監視の役割を担っています。",
    "explanationEn": "It is called a 'Bandai'. Positioned highly at the junction of both locker rooms, the host collects entry fees and monitors the changing areas to ensure safety."
  },
  "hair-dryer": {
    "question": "大浴場の脱衣所に設置された電源コンセントについて、避けるべき重大なマナー違反はどれですか？",
    "questionEn": "What is considered a serious breach of etiquette regarding the use of wall power outlets in bathhouse changing rooms?",
    "options": [
      "許可なく壁のコンセントを使い、個人のスマートフォンやヘアアイロンを無断充電すること",
      "備え付けのヘアドライヤーを使用して濡れた髪を乾かすこと",
      "コンセントのカバーを静かに閉めておくこと",
      "ドライヤーの使用後にスイッチをオフにすること"
    ],
    "optionsEn": [
      "Plugging in and charging your personal smartphone or hair straighteners without staff permission",
      "Plugging in the provided hotel hair dryer to dry your wet hair",
      "Keeping the plastic wall outlet covers closed safely",
      "Turning off the power switch of the hair dryer after usage"
    ],
    "correctIndex": 0,
    "explanation": "脱衣所の壁コンセントは施設の業務・ドライヤー用です。個人のスマホ等の無断充電は「盗電（電気窃盗）」トラブルとみなされるため、必ずスタッフに確認する必要があります。",
    "explanationEn": "Locker room wall outlets are strictly for hotel-provided dryers. Plugging in personal appliances or charging phones without consent is treated as unauthorized electricity use."
  },
  "lockers": {
    "question": "脱衣所で財布や鍵を保管する際、お風呂に入っている間も身につけられるように工夫されたゴム付きの鍵は？",
    "questionEn": "How do guests safely carry locker keys while soaking naked inside opaque hot spring pools?",
    "options": [
      "手首や足首に簡単に装着できる樹脂製の「リストバンドキー」を身につける",
      "鍵を口の中に入れて飲み込まないように噛み続ける",
      "鍵を湯船の底に沈めておき、上がる時に探す",
      "脱衣所の棚のカゴの中に、目立つようにそのまま置いておく"
    ],
    "optionsEn": [
      "Wear a plastic, rust-free elastic 'Wristband Key' wrapped around your wrist or ankle",
      "Keep the metal key in your mouth and bite down carefully so you do not swallow it",
      "Drop the key to the bottom of the hot tub and dive to retrieve it later",
      "Leave the key loose inside the open changing basket in public view"
    ],
    "correctIndex": 0,
    "explanation": "ロッカーの鍵は、錆びないプラスチック樹脂製の伸縮「リストバンド（アンクルバンド）」が付いています。これを入浴中も手首や足首に巻いておくことで、紛失を防ぎます。",
    "explanationEn": "Locker keys come attached to rust-free, coiled elastic bands. You wear them around your wrist or ankle, protecting valuables from being lost or misplaced."
  },
  "slippers": {
    "question": "客室の畳（Tatami）スペースに立ち入る際、守るべき最も厳格なフットウェアマナーはどれですか？",
    "questionEn": "What is the absolute foot hygiene rule when stepping onto a traditional Japanese Tatami mat room?",
    "options": [
      "スリッパを完全に脱ぎ、完全な素足または靴下の状態で畳に上がる",
      "館内用のスリッパを履いたまま畳に上がる",
      "玄関で脱いだ外履きのスニーカーを履いたまま上がる",
      "トイレ専用のスリッパを履いたまま畳に上がる"
    ],
    "optionsEn": [
      "Remove your slippers entirely and step onto the Tatami with bare feet or clean socks",
      "Keep your hallway slippers on while walking on the Tatami mats",
      "Wear your dirty outdoor sneakers directly on the Tatami platform",
      "Wear the dedicated plastic restroom slippers onto the Tatami room"
    ],
    "correctIndex": 0,
    "explanation": "畳は「素足または靴下」で入るのが絶対的ルールです。スリッパや靴で入ると、畳が傷つき汚れるため深刻なマナー違反となります。スリッパは畳の手前の板の間で脱ぎ揃えます。",
    "explanationEn": "Tatami mats must be stepped on only in bare feet or socks. Hallway slippers must be left at the edge of the wooden threshold; slippers damage and soil the delicate straw weave."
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
    console.log('🦅 Starting Ryokan & Sento SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_ryokan.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Ryokan data file at src/data/seo_vocab_ryokan.js');
        return;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_RYOKAN;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#d1ccc0'; // Hinoki Beige default

        const quiz = RYOKAN_QUIZZES[slug] || {
            question: "温泉旅館に関する正しいマナーは？",
            questionEn: "What is the correct ryokan etiquette in Japan?",
            options: ["かけ湯をして入る", "畳にスリッパで上がる", "浴衣を左前に着る", "大浴場で泳ぐ"],
            optionsEn: ["Rinse with Kakeyu first", "Walk on tatami with slippers", "Wear yukata Left-over-Right", "Swim in communal pools"],
            correctIndex: 0,
            explanation: "お風呂に入る前にかけ湯をして体を綺麗にするのが基本マナーです。",
            explanationEn: "Rinsing your body with Kakeyu first and leaving slippers off the tatami are the core manners."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `日本の温泉旅館・銭湯用語「${wordRaw}」の意味と利用マナー・会話例文 | ${nameRaw} | Eagle Online`,
                description: `日本の温泉旅館、伝統銭湯、共同浴場での「${wordRaw}」の正しい利用マナー、入浴手順、浴衣の着方、タトゥー対応、仲居さんとのやり取りに役立つ実践会話（日本語・英語・発音付き）を徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japanese Ryokan & Sento "${wordRaw}" Guide, Bathhouse Etiquette & Phrases | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese hot spring and bathhouse phrase "${wordRaw}". Copy to clipboard, detailed English explanation, onsen etiquette, and natural conversational examples.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/ryokan/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What does the bathhouse term "${wordRaw}" mean in Japan?` : `温泉旅館・銭湯マナー用語「${wordRaw}」の意味は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `How do you observe etiquette regarding "${wordRaw}" at an onsen?` : `温泉や旅館で「${wordRaw}」に関わる正しいマナーはどのように守りますか？`,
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
                "name": `Japanese Ryokan & Sento: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Beginner / Intermediate Practical Japanese",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Onsen Manners, Sento Etiquette & Ryokan Hospitality Phrases" : "日本の伝統的な温泉マナー・銭湯の入り方・旅館のお布団や食事の作法",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/ryokan/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/ryokan/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/ryokan/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/ryokan/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/ryokan/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #25211a 0%, #0a0807 100%);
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
            text-shadow: 0 0 25px rgba(209, 204, 192, 0.35);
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
            box-shadow: 0 6px 20px rgba(209, 204, 192, 0.25);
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
            background: linear-gradient(135deg, #1f1d19 0%, #0a0807 100%);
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
            background: rgba(15, 14, 11, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #1f1d19 100%);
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
            box-shadow: 0 6px 20px rgba(209, 204, 192, 0.3);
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
            ♨️ ${isEn ? `Japan Ryokan / ${item.category}` : `温泉旅館・マナー / ${item.category}`}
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
            <h2 class="card-h2">📖 ${isEn ? 'Meaning & Etiquette Guides' : '感覚的な意味と解説'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>
 
        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">💡 ${isEn ? 'Cultural Origin & Context' : '文化的背景・伝統の歴史'}</h2>
            <p class="card-text">
                ${isEn ? item.originEn : item.origin}
            </p>
        </div>
 
        <!-- How to Use Card -->
        <div class="content-card">
            <h2 class="card-h2">💬 ${isEn ? 'Ryokan Attendant Dialogue' : '実践おもてなし対話例文'}</h2>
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Onsen Quiz' : '1問限定！温泉旅館＆銭湯クイズ'}</h2>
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
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, ${color} 0%, #1f1d19 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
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
        <div class="banner-avatar">♨️</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Master Ryokan Etiquette with Haruka! ♨️' : 'ハルカ部長と温泉旅館特訓！ ♨️'}</div>
            <div class="banner-text">${isEn ? 'Learn traditional manners through interactive quizzes and immersive stories!' : '浴衣の着方、タトゥー、かけ湯、旅館のお布団、部屋食のマナーを完璧にマスターしよう！'}</div>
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
 
    console.log(`🎉 Generated ${totalGenerated} static ryokan guide HTML files!`);
}
 
generateAll().catch(err => {
    console.error('❌ Error during ryokan pages generation:', err);
});
