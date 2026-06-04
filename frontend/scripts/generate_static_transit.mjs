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

// 12 Bilingual High-Quality Quizzes for Public Transit & Navigation Survival
const TRANSIT_QUIZZES = {
  "ic-card": {
    "question": "「Suica」や「PASMO」などの交通系ICカードを使い、自動改札機を通る際の正しい手順は？",
    "questionEn": "What is the correct way to pass through a ticket gate using a transit IC card like Suica or PASMO?",
    "options": [
      "改札機の青い読み取り部分（タッチ部分）にカードをしっかりとタッチする",
      "切符の投入口にカードを無理やり差し込む",
      "駅員にカードを手渡してはんこをもらう",
      "改札機のゲートを手で押し開けて通る"
    ],
    "optionsEn": [
      "Firmly tap the card on the blue contactless reader of the ticket gate",
      "Forcefully insert the smartcard into the physical ticket slot",
      "Hand the card to the station attendant to receive a stamp",
      "Push open the ticket gate barriers by hand to walk through"
    ],
    "correctIndex": 0,
    "explanation": "改札機の読み取り部にカード（またはスマホのタッチ決済）を軽くタッチするだけで、瞬時に運賃が計算されてゲートが開きます。投入口に差し込んではいけません。",
    "explanationEn": "Simply tap your card or mobile wallet on the blue lighted reader of the gate. Do not attempt to insert the smartcard into the physical paper ticket slot."
  },
  "shinkansen": {
    "question": "新幹線のチケットを購入する際、座席をあらかじめ確実に確保したい場合はどのシート種類を選びますか？",
    "questionEn": "When purchasing Shinkansen bullet train tickets, which type of seat should you select to guarantee a seat reservation in advance?",
    "options": [
      "「自由席（Non-reserved Seat）」",
      "「指定席（Reserved Seat）」",
      "「立ち見席（Standing Only）」",
      "「網棚席（Luggage Area）」"
    ],
    "optionsEn": [
      "\"Jiyū-seki\" (Non-reserved Seat)",
      "\"Shitei-seki\" (Reserved Seat)",
      "\"Tachimi-seki\" (Standing Only)",
      "\"Amidana-seki\" (Overhead Rack Space)"
    ],
    "correctIndex": 1,
    "explanation": "座席をあらかじめ予約して確保したい場合は「指定席（Shitei-seki）」を選びます。自由席は席が空いていれば座れますが、満席の場合は立つ必要があります。",
    "explanationEn": "Select 'Shitei-seki' (Reserved Seat) to secure a specific car and seat number. 'Jiyū-seki' (Non-reserved) is cheaper but operates on a first-come, first-served basis."
  },
  "rush-hour": {
    "question": "混雑した満員電車の車内で、周囲の乗客にぶつからないように推奨されるリュックサックの持ち方は？",
    "questionEn": "To prevent bumping into fellow passengers on a highly congested rush-hour train, what is the recommended way to carry a backpack?",
    "options": [
      "背中に背負ったまま、勢いよく左右を向く",
      "リュックを体の前に抱え直すか、座席の上の網棚に置く",
      "足元に置いて、ドア付近に散乱させる",
      "背負い紐を緩めて、後ろの人の顔に当てる"
    ],
    "optionsEn": [
      "Keep it on your back and turn around quickly inside the aisle",
      "Hold the backpack in front of your chest or place it on the overhead luggage rack",
      "Leave it loose on the floor blocking the train exit doors",
      "Loosen the straps so it swings freely behind you"
    ],
    "correctIndex": 1,
    "explanation": "車内ではスペースを空けるため、リュックは体の前で抱えるか、上の荷物棚（網棚）に載せるのが一般的なマナーです。背負ったままだと背後の人の圧迫になります。",
    "explanationEn": "Commuter etiquette highly encourages holding backpacks in front of your body or placing them on overhead luggage racks to maximize standing space and avoid blocking others."
  },
  "delay-cert": {
    "question": "電車の遅延により遅刻しそうな場合、遅刻が免除されるために駅でもらえる公式な紙を何と呼びますか？",
    "questionEn": "What is the official document issued at stations to excuse lateness caused by unexpected train delays?",
    "options": [
      "「遅延証明書」",
      "「乗車整理券」",
      "「タクシー割引きっぷ」",
      "「定期券」"
    ],
    "optionsEn": [
      "\"Chien Shōmeisho\" (Delay Certificate)",
      "\"Jōsha Seiriken\" (Numbered Transit Ticket)",
      "\"Takushī Waribiki Kippu\" (Taxi Discount Coupon)",
      "\"Teikiken\" (Commuter Pass)"
    ],
    "correctIndex": 0,
    "explanation": "「遅延証明書」と呼びます。改札口付近で駅員が手配りしているか、または鉄道会社の公式ウェブサイトからデジタル版をダウンロードして学校や会社に提出します。",
    "explanationEn": "It is called 'Chien Shōmeisho' (Delay Certificate). Distributed by gate attendants during delays or downloadable on railway websites to excuse school/office late arrivals."
  },
  "taxi-door": {
    "question": "日本のタクシーに乗降する際、ドアの扱いに関する非常に重要なマナーはどれですか？",
    "questionEn": "What is a highly critical rule when boarding or exiting a taxi in Japan?",
    "options": [
      "ドアは運転手が手動レバーで自動開閉するため、自分で手を使って無理に開け閉めしない",
      "ドアを全力で外側に引っ張って力任せに開ける",
      "降車後、ドアがしっかり閉まるように大音量で叩きつけて閉める",
      "車が動いている間にドアを開けて飛び乗る"
    ],
    "optionsEn": [
      "Do not touch or force the door yourself, as the driver opens and closes it automatically via a lever",
      "Pull the door open with all your strength as soon as the taxi stops",
      "Slam the door forcefully after exiting to ensure it is locked",
      "Open the door and jump inside while the taxi is still moving"
    ],
    "correctIndex": 0,
    "explanation": "日本のタクシーの後部左側ドアは「自動開閉式」です。手で開けようとすると機械が故障する原因になります。運転手が開けてくれるのを待ち、降車時も自動で閉まるのを見届けます。",
    "explanationEn": "Left rear doors are fully automatic, controlled by the driver. Forcing them open or slamming them shut by hand can damage the pneumatic mechanism and is considered rude."
  },
  "priority-seat": {
    "question": "電車内に設置されている「優先席」の付近で、混雑時に特に注意するべきルールはどれですか？",
    "questionEn": "What is an important rule to observe near 'Priority Seats' in Japanese trains, especially during crowded periods?",
    "options": [
      "スマートフォンの電源を切るか、混雑時は通話や電波発信を控える（マナーモードにする）",
      "スピーカーフォンで大声で友達と電話をする",
      "優先席の上で立ち上がってダンスをする",
      "健康な人が座り続け、お年寄りに席を譲らない"
    ],
    "optionsEn": [
      "Turn off your mobile phone near the seats when highly crowded, or keep it silent and avoid calls",
      "Use speakerphone to chat loudly with your friends",
      "Stand on the priority seats and dance",
      "Healthy individuals should take the seats and refuse to yield to the elderly"
    ],
    "correctIndex": 0,
    "explanation": "心臓ペースメーカーなどの医療機器を装着している方に配慮し、優先席付近が混雑している時間帯は「携帯電話の電源をお切りください」というルールが設定されています。また通常時も通話は厳禁です。",
    "explanationEn": "To protect passengers with medical implants like pacemakers, railway guidelines request turning off cellular devices near priority seats on highly packed commuter lines."
  },
  "transfer": {
    "question": "巨大な日本の主要駅で、別の鉄道や地下鉄路線に乗り換える（Norikae）際、最も頼りになる案内表示の色や文字はどれですか？",
    "questionEn": "When transferring (Norikae) between complex train lines in a massive terminal, what is the best visual indicator to follow?",
    "options": [
      "「のりかえ / Transfer」と書かれた黄色い看板や色分けされた矢印",
      "「出口 / Exit」と書かれた緑色や黄色の非常口マーク",
      "「コインロッカー」と書かれたロッカーの鍵のマーク",
      "「化粧室」と書かれた男女のピクトグラム"
    ],
    "optionsEn": [
      "Yellow overhead signs and color-coded arrows marked \"のりかえ / Transfer\"",
      "Green or yellow emergency exit signs marked \"出口 / Exit\"",
      "Locker key icons displaying \"Coin Locker\"",
      "Gendered pictograms displaying restrooms"
    ],
    "correctIndex": 0,
    "explanation": "乗換口や接続ホームへの案内は「黄色」の背景看板に「のりかえ / Transfer」と大きく表示されています。それに従って進むことで複雑な駅でも迷わずに移動できます。",
    "explanationEn": "Transfer routes are universally marked by yellow background signs spelling out 'のりかえ / Transfer' in multiple languages, guiding you efficiently through labyrinth stations."
  },
  "lost-found": {
    "question": "電車の中や駅のベンチに財布や携帯電話を忘れてしまった場合、最初に対応をお願いするべき場所はどこですか？",
    "questionEn": "If you leave your wallet or mobile phone inside a train compartment, where is the first place you should report the loss?",
    "options": [
      "駅の窓口、改札口（駅員への申告）、または遺失物センター（Lost & Found）",
      "駅の外にある大型電気量販店",
      "電車の最後尾車両の窓ガラスを叩いて運転士に直接叫ぶ",
      "諦めて新しい財布を買いに行く"
    ],
    "optionsEn": [
      "The station ticket counter, ticket gates (reporting to clerks), or the Lost and Found center",
      "An electronics superstore located outside the train station",
      "Tap on the rear window of the train and shout directly at the conductor",
      "Give up immediately and go purchase a brand-new wallet"
    ],
    "correctIndex": 0,
    "explanation": "忘れ物に気づいたら、すぐに最寄りの駅の改札口（窓口）へ向かい、乗っていた電車の時間・車両番号・忘れ物の特徴を駅員に伝えます。速やかに運行システムを通じて捜索してくれます。",
    "explanationEn": "Report the loss immediately to any station gate clerk. Provide the train time, line direction, car number, and visual description; they will trace it across active stations."
  },
  "women-only": {
    "question": "「女性専用車両」が運行している時間帯に、男性が誤ってその車両に乗車列を作らないための目印は何ですか？",
    "questionEn": "To prevent male passengers from accidentally boarding a 'Women-Only Car' during active hours, what visual signs should they look out for?",
    "options": [
      "プラットホームの足元や車両ドアに貼られた「ピンク色」の目立つ警告ステッカーや文字",
      "ホームに張られた黒い立ち入り禁止テープ",
      "改札口にある青い信号灯",
      "スピーカーからのサイレン音"
    ],
    "optionsEn": [
      "Bright pink indicator stickers on the platform edge, windows, and boarding doors",
      "Black police tape sealing off the platform boundary",
      "A blue traffic signal flashing at the ticket barriers",
      "Siren alarms playing from the station speakers"
    ],
    "correctIndex": 0,
    "explanation": "女性専用車両の乗車位置および車両には、目立つ「ピンク色」で「女性専用車両 / Women Only」と表示されています。ラッシュ時の運行時間帯を確認して並びましょう。",
    "explanationEn": "Women-only cars are highly visible due to massive pink signs printed on the platforms and passenger doors, cautioning male passengers during peak weekday commute hours."
  },
  "queueing": {
    "question": "電車がホームに到着した際、乗客全員が安全に素早く移動するために最も厳格に守られているマナーは？",
    "questionEn": "To ensure maximum safety and speed when a train arrives at the platform, which sequence is strictly followed?",
    "options": [
      "「降りる人が先、乗る人は後」の順序を守り、降りる人が全員出終わるまで並んで待つ",
      "ドアが開いた瞬間に、降りる人を押しのけて中に飛び込む",
      "降りる人も乗る人も、一斉にぶつかりながらドアに殺到する",
      "並んでいる列を無視し、横から入り口に滑り込む"
    ],
    "optionsEn": [
      "Follow 'Exiting passengers first, boarding passengers second' and wait in line until everyone disembarks",
      "Charge inside the car the split-second doors open, pushing aside exiting commuters",
      "Exiting and boarding passengers collide and rush the doors simultaneously",
      "Ignore the organized queue and slip through the sides of the boarding door"
    ],
    "correctIndex": 0,
    "explanation": "日本では「降車優先（降車が先、乗車が後）」が絶対のルールです。ドアの両脇に並んで道を空け、降りる人が完全にいなくなってから、並んでいた列の順番に従って静かに乗車します。",
    "explanationEn": "The golden rule is 'Let exiting passengers off first'. Queue lines split to the sides of the door, allowing people to leave completely before anyone boards orderly."
  },
  "koban": {
    "question": "日本の駅前などにある「交番（Koban）」で、警察官が防犯活動以外に日常的に親切に対応してくれる代表的なことは？",
    "questionEn": "Besides safety patrols, what helpful service do local police box (Koban) officers routinely provide to lost travelers?",
    "options": [
      "周辺の地図を使って、道案内（目的地までの経路）を教えてくれる",
      "おいしいコーヒーやお弁当を無料で配ってくれる",
      "海外行きの航空券を予約してくれる",
      "手荷物を預かってホテルまで配送してくれる"
    ],
    "optionsEn": [
      "Providing detailed directions and routing to your destination using local area maps",
      "Distributing complimentary hot coffee or bento meals",
      "Booking international airliner tickets for your next holiday",
      "Taking custody of your luggage and shipping it directly to your hotel room"
    ],
    "correctIndex": 0,
    "explanation": "交番は地域の案内役でもあります。地図やスマホを提示すれば、警察官が周辺の建物や最適な歩行経路を非常に親切に教えてくれます。道に迷ったら交番を探しましょう。",
    "explanationEn": "Koban boxes serve as friendly local hubs. Officers maintain detailed neighborhood grid maps and will cheerfully guide you to tricky local addresses or landmarks."
  },
  "bus": {
    "question": "日本の地方の「整理券方式（後払い）」のバスに乗る際、乗車口で最初に行う正しいアクションは？",
    "questionEn": "When boarding a distance-fare bus using the 'Numbered Ticket (Seiriken) system', what is the first action to take at the entrance?",
    "options": [
      "整理券を1枚取るか、ICカード（Suica等）を専用の読み取り機にタッチする",
      "運賃箱に1万円札をそのまま投入する",
      "運転手と握手をして自己紹介をする",
      "整理券を全て引き抜いてポケットに入れる"
    ],
    "optionsEn": [
      "Take a single numbered paper ticket (Seiriken) or tap your transit IC card on the reader",
      "Drop a 10,000 yen bill directly into the driver's fare box",
      "Shake hands with the bus driver and introduce yourself",
      "Pull out all the paper tickets from the dispenser and keep them in your pocket"
    ],
    "correctIndex": 0,
    "explanation": "「後ろ乗り・後払い」のバスでは、乗車時に「整理券」を機械から取るか、ICカードをタッチします。これにより乗車場所が記録され、降車時に入口番号に応じた運賃を支払います。",
    "explanationEn": "For distance-fare buses, pull a paper ticket (Seiriken) from the slot or tap your IC card on the entry reader. This records your entry stop to calculate fare upon exit."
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
    console.log('🦅 Starting Public Transit SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_transit.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Transit data file at src/data/seo_vocab_transit.js');
        return;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_TRANSIT;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#0984e3'; // Metro Blue default

        const quiz = TRANSIT_QUIZZES[slug] || {
            question: "日本の交通機関に関する正しいマナーは？",
            questionEn: "What is the correct public transit etiquette in Japan?",
            options: ["整列して並ぶ", "大声を出す", "座席に寝転がる", "駆け込み乗車する"],
            optionsEn: ["Queue in line", "Shout out loud", "Lie down on seats", "Rush the closing doors"],
            correctIndex: 0,
            explanation: "周りの人の迷惑にならないよう、マナーを守って乗車するのが大切です。",
            explanationEn: "Being considerate and orderly is the core of Japanese transit etiquette."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `日本の電車・交通用語「${wordRaw}」の意味と道案内会話例文 | ${nameRaw} | Eagle Online`,
                description: `日本の電車、地下鉄、バス、タクシーでの「${wordRaw}」の正しい乗り方・使い方、マナー、遅延や道案内に関する実践会話フレーズ（日本語・英語・発音付き）を徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japanese Public Transit "${wordRaw}" Guide, Manners & Phrases | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese public transit survival phrase "${wordRaw}". Copy to clipboard, detailed English explanation, subway navigation, and natural conversational examples.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/transit/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What does the transit term "${wordRaw}" mean in Japan?` : `公共交通機関サバイバル用語「${wordRaw}」の意味は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `How do you use transit facilities with "${wordRaw}"?` : `「${wordRaw}」に関わる電車やバスはどのように乗りますか？`,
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
                "name": `Japanese Transit & Navigation: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Beginner / Intermediate Practical Japanese",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Public Transport Etiquette, Metro Navigation & Survival Phrases" : "日本の電車や地下鉄の乗り換え・バスの運賃支払い・道案内の頼み方",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/transit/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/transit/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/transit/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/transit/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/transit/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #092c42 0%, #020b12 100%);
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
            background: linear-gradient(135deg, ${color} 0%, #022033 100%);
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
            background: linear-gradient(135deg, #021a28 0%, #010b10 100%);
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
            background: rgba(2, 14, 22, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #022033 100%);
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
            🚇 ${isEn ? `Japan Transit / ${item.category}` : `公共交通・道案内 / ${item.category}`}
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
                📋 <span>${isEn ? 'Copy Essential Word' : 'コピペ用にコピーする'}</span>
            </button>
        </div>
 
        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">📖 ${isEn ? 'Meaning & Practical Rules' : '感覚的な意味と利用ルール'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>
 
        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">💡 ${isEn ? 'Historical & Social Origin' : '交通文化・社会的背景'}</h2>
            <p class="card-text">
                ${isEn ? item.originEn : item.origin}
            </p>
        </div>
 
        <!-- How to Use Card -->
        <div class="content-card">
            <h2 class="card-h2">💬 ${isEn ? 'Survival Conversation Phrases' : '実践対話フレーズと使い方'}</h2>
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Transit Quiz' : '1問限定！交通＆道案内クイズ'}</h2>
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
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, ${color} 0%, #022033 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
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
        <div class="banner-avatar">🚇</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Level Up Transit Japanese with Haruka! 🚇' : 'ハルカ部長と電車サバイバル！ 🚇'}</div>
            <div class="banner-text">${isEn ? 'Learn useful navigation phrases through interactive quizzes and immersive stories!' : '乗り換え、ICカードのチャージ、電車のマナーまで、日本の交通機関でのやり取りを完璧にマスターしよう！'}</div>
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
 
    console.log(`🎉 Generated ${totalGenerated} static transit guide HTML files!`);
}
 
generateAll().catch(err => {
    console.error('❌ Error during transit pages generation:', err);
});
