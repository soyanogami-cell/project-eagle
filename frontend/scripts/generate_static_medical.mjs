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

// 12 Bilingual High-Quality Emergency Medical Quizzes
const MEDICAL_QUIZZES = {
  "kaze-kusuri": {
    "question": "日本のドラッグストアで市販の「風邪薬（Kaze Kusuri）」を探す際、パッケージの色分けで最も一般的なルールは？",
    "questionEn": "When searching for over-the-counter 'Cold Medicine' in Japan, what is the most common color-coded packaging rule?",
    "options": [
      "症状（鼻水、のど、発熱など）に特化した成分ごとにパッケージのテーマカラーが異なる",
      "薬の辛さレベル（甘口〜激辛）によって色分けされている",
      "購入する人の年齢（子供〜高齢者）の服の色に完全に一致している",
      "お薬の味（バナナ味、イチゴ味など）を表現している"
    ],
    "optionsEn": [
      "The packages are color-coded based on which symptom (runny nose, sore throat, or fever) is targeted",
      "The colors represent the spiciness level of the pills (mild to extremely spicy)",
      "The box colors match the clothing color of the target age group",
      "The colors represent the fruity flavor of the medicine (banana, strawberry, etc.)"
    ],
    "correctIndex": 0,
    "explanation": "日本の風邪薬ブランド（ベンザブロックなど）は、のどの痛みには銀や黄色、鼻水には緑、発熱には青や赤といったように、症状別にパッケージを色分けして視覚的に探しやすくしています。",
    "explanationEn": "Popular brands utilize strict color-coding (such as Yellow/Silver for throat, Green for nose, and Red/Blue for fever) to help customers quickly identify targeted remedies."
  },
  "shofousen": {
    "question": "日本の病院で診察を受けた後に渡される「処方箋（Shofousen）」を提出して薬を受け取る場所は？",
    "questionEn": "Where should you present the 'Prescription' (Shofousen) given by a Japanese doctor to receive your medicine?",
    "options": [
      "「処方箋受付」と看板に明記されている「調剤薬局（Dispensing Pharmacy）」",
      "最寄りのコンビニエンスストアのレジ",
      "駅の改札窓口の駅員",
      "ホテルのフロントデスク"
    ],
    "optionsEn": [
      "A licensed 'dispensing pharmacy' (Chōzai Yakkyoku) featuring a 'Prescription Accepted' sign",
      "The checkout register of the nearest convenience store",
      "The ticket window attendant at any local railway station",
      "The hotel's main reception front desk"
    ],
    "correctIndex": 0,
    "explanation": "医師の処方箋は「調剤薬局（ちょうざいやっきょく）」へ持参します。日本は医薬分業が行われており、一般のドラッグストア（日用品販売のみ）やコンビニでは処方薬は受け取れません。",
    "explanationEn": "Prescription sheets must be taken to a licensed dispensing pharmacy. Under Japan's medical division system, standard convenience stores or daily goods stores cannot dispense these."
  },
  "igusuri": {
    "question": "日本の居酒屋で暴飲暴食した後の胃もたれ・胸焼けに効く、日本のドラッグストアの定番胃薬ブランドは？",
    "questionEn": "Which iconic Japanese drugstore brand is globally famous for relieving bloating and indigestion after dining?",
    "options": [
      "「太田胃散（Ohta's Isan）」や「キャベジン（Cabagin）」",
      "「ポカリスエット」",
      "「サロンパス」",
      "「龍角散」"
    ],
    "optionsEn": [
      "'Ohta's Isan' or 'Cabagin'",
      "'Pocari Sweat'",
      "'Salonpas'",
      "'Ryukakusan'"
    ],
    "correctIndex": 0,
    "explanation": "「太田胃散」や「キャベジン」は、昭和時代から日本の家庭やサラリーマンに愛されてきた国民的な胃腸薬で、二日酔いや食べ過ぎの不快感を迅速に緩和します。",
    "explanationEn": "'Ohta's Isan' (herbal powder) and 'Cabagin' (cabbage-extract based) are the legendary, highly trusted OTC stomach remedies in Japan."
  },
  "allergy": {
    "question": "重篤なアレルギーを持つ旅行者が、和食レストランで最も警戒すべき「隠れた動物性食材」はどれですか？",
    "questionEn": "What hidden animal-derived ingredient should travelers with severe allergies/dietary policies be most alert to in Japan?",
    "options": [
      "うどんやスープ、煮物のベースとしてあらゆる料理に隠されている「魚の出汁（かつお出汁）」",
      "和食のご飯に必ず混ぜられているラード（豚脂）",
      "お茶の中に必ず含まれている牛乳の成分",
      "醤油のボトルの中にそのまま入っている生の牛肉エキス"
    ],
    "optionsEn": [
      "Hidden fish-based dashi broth ('katsuo dashi') used as a base for noodles, hot pots, and simmered dishes",
      "Lard (pork fat) mixed into every bowl of plain white Japanese rice",
      "Dairy milk proteins boiled directly inside all hot green tea drinks",
      "Raw liquid beef extract dissolved inside standard soy sauce bottles"
    ],
    "correctIndex": 0,
    "explanation": "和食では一見ベジタリアン料理（味噌汁、うどん、お浸し）に見えても、かつお節から抽出した魚の「出汁」が使われていることが極めて多いため、アレルギーや食事規律を持つ人は事前の確認が必須です。",
    "explanationEn": "Fish broth (Dashi) is ubiquitous in Japanese cooking. Even vegetable-only dishes or tofu stews rely heavily on dried bonito dashi for rich umami flavoring."
  },
  "itamidome": {
    "question": "日本のドラッグストアで、処方箋なしで手軽に買える絶大なシェアを持つ痛み止め（鎮痛剤）ブランドは？",
    "questionEn": "Which highly popular over-the-counter painkiller brand is readily available in Japan without a prescription?",
    "options": [
      "「ロキソニンS（Loxonin S）」や「イブ（EVE）」",
      "「オロナイン」",
      "「ウコンの力」",
      "「正露丸」"
    ],
    "optionsEn": [
      "'Loxonin S' or 'EVE'",
      "'Oronine'",
      "'Ukon no Chikara'",
      "'Seirogan'"
    ],
    "correctIndex": 0,
    "explanation": "「ロキソニンS」や「イブ」は頭痛、生理痛、歯痛などに素早く効く解熱鎮痛剤として、薬剤師や登録販売者のいるドラッグストアで広く販売されており、絶大なシェアを誇っています。",
    "explanationEn": "'Loxonin S' (contains loxoprofen, highly effective) and 'EVE' (contains ibuprofen) are the absolute go-to over-the-counter painkillers in Japanese households."
  },
  "kyukyusha": {
    "question": "日本国内で大怪我や急病人が発生し、緊急で「救急車（Kyukyusha）」を無料で呼びたい時の電話番号は？",
    "questionEn": "What emergency telephone number should you dial to summon an 'Ambulance' (Kyukyusha) free of charge in Japan?",
    "options": [
      "「119」番",
      "「110」番",
      "「117」番",
      "「104」番"
    ],
    "optionsEn": [
      "\"119\"",
      "\"110\"",
      "\"117\"",
      "\"104\""
    ],
    "correctIndex": 0,
    "explanation": "日本では、救急車と消防車を呼ぶための緊急電話番号は「119」番（24時間受付・無料）です。警察を呼ぶ「110」番と混同しないように注意してください。",
    "explanationEn": "In Japan, dial '119' for ambulances and fire emergencies. Dialing '110' connects you to the police dispatch instead."
  },
  "hinanjo": {
    "question": "地震や台風などの自然災害時に、日本で誰もが安全に避難し、無償で物資提供を受けられる指定場所は？",
    "questionEn": "Where are the designated public zones in Japan where anyone can safely evacuate and receive free supplies during disasters?",
    "options": [
      "公立の小中学校の体育館や地域公民館などの「避難所（Hinanjo）」",
      "最寄りの高級デパートのブランドショップフロア",
      "有料の会員制フィットネスクラブのサウナルーム",
      "地下鉄の線路内のトンネルの奥深奥"
    ],
    "optionsEn": [
      "Public designated emergency shelters ('Hinanjo') like school gymnasiums or local community centers",
      "The luxury brand boutique floors of the nearest department store",
      "The private sauna rooms of premium member-only fitness gyms",
      "Deep inside the active underground railway tracks of subway tunnels"
    ],
    "correctIndex": 0,
    "explanation": "災害時の「避難所（ひなんじょ）」は主に公立の小中学校の体育館などが指定されており、国籍を問わず観光客や住民全員を無料で収容し、食料や水、情報を提供します。",
    "explanationEn": "Standard public 'Hinanjo' are stationed at local elementary/junior high schools, serving as highly secure collection points with stockpiled disaster gear and emergency rations."
  },
  "hokensho": {
    "question": "日本の病院で健康保険を適用し、窓口での支払いを自己負担「3割」に抑えるために提示する書類は？",
    "questionEn": "What document must be presented at a Japanese hospital to reduce your out-of-pocket medical bill to 30%?",
    "options": [
      "公的な「健康保険証（Hokensho）」",
      "マイレージクラブのゴールド会員カード",
      "日本の運転免許証のコピー",
      "ホテルの予約確認メールのプリントアウト"
    ],
    "optionsEn": [
      "A valid official public 'Health Insurance Card' (Hokensho)",
      "A gold-level frequent flyer airline membership card",
      "A photocopy of your Japanese driving license",
      "A printed copy of your hotel room booking confirmation email"
    ],
    "correctIndex": 0,
    "explanation": "日本の病院で保険証（健康保険被保険者証）を提示すると、国からの補助により医療費の自己負担が原則3割になります。海外からの旅行者は保険証の代わりにパスポートと海外保険資料を提示します。",
    "explanationEn": "Presenting the physical 'Hokensho' applies Japan's universal 70% medical subsidy. Foreign tourists instead utilize their international travel insurance policy sheets."
  },
  "tax-free-drugstore": {
    "word": "Drugstore Duty Free",
    "question": "日本のドラッグストアで外国人観光客が「免税手続き（Tax-Free）」を受けるために、レジで絶対に提示が必要なものは？",
    "questionEn": "What item must foreign tourists physically present at a Japanese drugstore register to process their purchases as 'Tax-Free'?",
    "options": [
      "有効な入国スタンプ（上陸許可シール）が貼られた、本人の「パスポート（原本）」",
      "スマートフォン内のパスポート写真の画像データ",
      "母国の健康保険証やクレジットカードの裏面",
      "日本のコンビニエンスストアのレシート"
    ],
    "optionsEn": [
      "The shopper's physical 'Passport' (original) with a valid entry permission stamp sticker",
      "A digital photo of your passport bio-page saved on your smartphone",
      "Your home country's health insurance card or credit card signature",
      "Any recent checkout receipt from a Japanese convenience store"
    ],
    "correctIndex": 0,
    "explanation": "免税手続きには「パスポート原本（コピー不可）」の提示が義務付けられています。パスポート内の上陸許可シールで「短期滞在（観光）」の資格を確認して手続きを行います。",
    "explanationEn": "Under tax laws, shoppers must present their physical passport containing the tourist landing stamp. Digital photos or photocopies are strictly rejected."
  },
  "hiepita": {
    "question": "発熱時に日本人がおでこに貼る、最大8時間冷たさが持続する大人気ジェルシートの商品名は？",
    "questionEn": "What highly popular fever gel sheet product is applied to the forehead in Japan to cool body temperatures for up to 8 hours?",
    "options": [
      "「冷えピタ（Hiepita）」や「熱さまシート」",
      "「サロンパス」",
      "「ホッカイロ」",
      "「湿布（しっぷ）」"
    ],
    "optionsEn": [
      "'Hiepita' or 'Netsusama Sheet'",
      "'Salonpas'",
      "'Hokkano' (Hot Pocket Warmer)",
      "'Shippu' (Anti-inflammatory pain patch)"
    ],
    "correctIndex": 0,
    "explanation": "「冷えピタ」や「熱さまシート」は、水を含んだ親水性高分子ジェルシートで、水分が蒸発する際の気化熱でおでこや首筋を冷やし、のぼせた発熱症状を優しく和らげます。",
    "explanationEn": "'Hiepita' and 'Netsusama Sheet' utilize cooling gel technology that absorbs and evaporates skin heat, holding firmly even when tossing in bed."
  },
  "mask-etiquette": {
    "question": "日本で咳やくしゃみが出ている人が、自発的に「マスク（Mask）」を着用して外出する最大の社会的理由は？",
    "questionEn": "What is the primary social motivation for people in Japan to wear surgical face masks when coughing or feeling unwell?",
    "options": [
      "自分のウイルスの飛沫を周囲に拡散させないための、他者への気遣い・エチケット",
      "マスクをしないと罰金が科せられる法律が明治時代からあるから",
      "マスクをすることで、街中の自動販売機の飲み物が安くなる割引制度があるから",
      "顔を隠すことで、防犯カメラに追跡されるのを完全に防ぐため"
    ],
    "optionsEn": [
      "A collective etiquette showing consideration for others by preventing the spread of viral droplets",
      "A strict Meiji-era law that penalizes anyone walking in public without a facial wrap",
      "A promotional campaign where vending machines scan masks to offer discounts on beverages",
      "To completely hide one's face from street security cameras"
    ],
    "correctIndex": 0,
    "explanation": "日本のマスク文化は「自分が風邪のウイルスを持っている場合、それを他人にうつさないように配慮する」という相互扶助と気配りのエチケットが根底にあります。",
    "explanationEn": "Japanese mask etiquette is deeply rooted in altruism: if you are under the weather, you cover your mouth proactively out of respect and hygiene protection for the community."
  },
  "clinic-booking": {
    "question": "日本の英語対応可能なクリニックを受診する際、旅行者が最初に行うべき賢い対応手段は？",
    "questionEn": "What is the wisest initial step for a traveler seeking a medical consultation at an English-friendly clinic in Japan?",
    "options": [
      "ホテルのコンシェルジュやサポートを通じて、電話やオンラインで「事前診察予約（Yoyaku）」を取る",
      "アポなしで早朝の救急窓口に大声で叫びながら突入する",
      "診察を受ける前に、日本の市役所に行って外国人登録を申請する",
      "診察予約をせずに、近所の薬局の駐車場で座って待ち続ける"
    ],
    "optionsEn": [
      "Book an 'appointment' (Yoyaku) in advance via phone or online with the help of your hotel concierge or tourist hotline",
      "Storm directly into the early-morning emergency entrance while shouting loudly without warning",
      "Go to the local city hall and apply for foreign residency before attempting to see any doctor",
      "Wait indefinitely in the parking lot of a nearby drugstore without contacting any clinical desk"
    ],
    "correctIndex": 0,
    "explanation": "外国語対応が可能な人気のクリニックや一般病院は完全予約制または事前連絡が推奨されます。待機時間を最小限に抑え、受入体制を整えてもらうために事前予約（Yoyaku）が極めて有効です。",
    "explanationEn": "Since multilingual medical centers operate with specific shift doctors, booking a slot (Yoyaku) ensures they are prepared to receive you and process your insurance smoothly."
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
    console.log('🏥 Starting Emergency Medical SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_medical.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Medical data file at src/data/seo_vocab_medical.js');
        return;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_MEDICAL;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#00b894'; // Clean Mint Green

        const quiz = MEDICAL_QUIZZES[slug] || {
            question: "日本の医療に関する正しい知識は？",
            questionEn: "What is correct regarding Japanese medical practices?",
            options: ["119番をかける", "コンビニで診察を申し込む", "処方箋を駅に持っていく", "熱さまシートをお腹に貼る"],
            optionsEn: ["Dial 119 for emergencies", "Consult doctors at convenience stores", "Take prescriptions to train counters", "Apply cooling sheets on stomach"],
            correctIndex: 0,
            explanation: "緊急時には119番通報で救急車を呼び、風邪薬はドラッグストアで購入するのが基本です。",
            explanationEn: "Dialing 119 summons ambulances immediately. OTC medicines are purchased at local drugstores."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `日本のサバイバル医療用語「${wordRaw}」の意味・ドラッグストア買い方マナーと会話例文 | ${nameRaw} | Eagle Online`,
                description: `日本旅行中・滞在中の緊急時に役立つ「${wordRaw}」の正しい意味、ドラッグストアでの風邪薬・痛み止めの買い方、救急車の呼び方、アレルギー申告、病院の予約に役立つ実践会話（日本語・英語・発音付き）を徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japanese Medical survival "${wordRaw}" Guide, Pharmacy & Hospital Phrases | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese emergency medical and drugstore survival phrase "${wordRaw}". Copy to clipboard, detailed English explanation, pharmacy etiquette, and natural hospital dialogue examples.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/medical/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What does the Japanese pharmacy term "${wordRaw}" mean?` : `サバイバル医療・ドラッグストア用語「${wordRaw}」の正しい意味は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `How do you observe correct etiquette regarding "${wordRaw}" in Japan?` : `日本国内の病院や店舗で「${wordRaw}」に関わる正しいマナーやフレーズの使い方は？`,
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
                "name": `Japanese Emergency Medical Survival: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Beginner / Intermediate Practical Survival Japanese",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Medical Phrases, Drugstore OTC Shopping, Emergency Dialing & Clinic Booking" : "日本の救急搬送システム・薬局での薬の買い方・アレルギー申告・避難経路マナー",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/medical/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/medical/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/medical/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/medical/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/medical/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #112b23 0%, #040d0a 100%);
            color: #eaf6f2;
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
            text-shadow: 0 0 25px rgba(0, 184, 148, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #022018 100%);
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
            box-shadow: 0 6px 20px rgba(0, 184, 148, 0.25);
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
            color: #dbebe6;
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
            background: linear-gradient(135deg, #112b23 0%, #040d0a 100%);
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
            background: rgba(7, 18, 14, 0.55);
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
            background: linear-gradient(135deg, ${color} 0%, #112b23 100%);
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
            box-shadow: 0 6px 20px rgba(0, 184, 148, 0.3);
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
            color: #dbebe6;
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
            🏥 ${isEn ? `Survival Medical / ${item.category}` : `サバイバル医療・薬局 / ${item.category}`}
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
            <h2 class="card-h2">💡 ${isEn ? 'Cultural Context & Safety' : '社会的背景・医療事情'}</h2>
            <p class="card-text">
                ${isEn ? item.originEn : item.origin}
            </p>
        </div>
 
        <!-- How to Use Card -->
        <div class="content-card">
            <h2 class="card-h2">💬 ${isEn ? 'Survival Dialogue Examples' : '緊急サバイバル対話例文'}</h2>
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Medical Quiz' : '1問限定！サバイバル医療クイズ'}</h2>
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
                <p class="feedback-explanation" id="feedback-explanation" style="font-size: 0.95rem; line-height: 1.6; color: #dbebe6; margin-bottom: 20px;"></p>
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, ${color} 0%, #112b23 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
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
        <div class="banner-avatar">🏥</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Learn Survival Japanese with Haruka! 🏥' : 'ハルカ部長とサバイバル医療日本語！ 🏥'}</div>
            <div class="banner-text">${isEn ? 'Master medical terms, drugstore shopping, and emergency phrases for absolute peace of mind!' : '風邪薬、痛み止め、救急搬送、避難経路などの緊急用日本語を完璧にマスターしよう！'}</div>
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
 
    console.log(`🎉 Generated ${totalGenerated} static medical guide HTML files!`);
}
 
generateAll().catch(err => {
    console.error('❌ Error during medical pages generation:', err);
});
