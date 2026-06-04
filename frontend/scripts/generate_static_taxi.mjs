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

const TAXI_QUIZZES = {
  "auto-door": {
    "question": "日本のタクシーの後部座席に乗り降りする際、絶対に自分でやってはいけない行為はどれですか？",
    "questionEn": "What must you absolutely avoid doing yourself when boarding or exiting a Japanese taxi?",
    "options": [
      "自分の手で無理やりドアを開け閉めすること（ドアは自動で開閉するため）",
      "乗る前に車体をピカピカにワックスがけすること",
      "運転手に向かって大声でクラシック音楽を歌うこと",
      "靴を脱いで、サンダルで車内に入ること"
    ],
    "optionsEn": [
      "Manually pushing or pulling the door open or closed (since the door is fully automatic).",
      "Waxing and polishing the car's exterior paint before stepping inside.",
      "Singing opera loudly directly at the driver to pay respect.",
      "Removing your street shoes and walking inside the cab in sand slippers."
    ],
    "correctIndex": 0,
    "explanation": "日本のタクシーの左側後部ドアは、運転手が運転席からレバーで自動的に開閉します。無理に手で引っ張ると、自動開閉の油圧（機械）システムが故障してしまうため、絶対に触れてはいけません。",
    "explanationEn": "The rear-left door is mechanically operated by the driver's seat control. Trying to open/close it manually can break the complex gear systems, so keep hands off and let it swing open."
  },
  "silent-transit": {
    "question": "日本のタクシーに乗車した際の、車内での正しい静粛マナーはどれですか？",
    "questionEn": "What is the correct quiet-cabin etiquette inside a Japanese taxi?",
    "options": [
      "大声での会話や、スマートフォンでの通話を控える",
      "ヘッドホンを使わずに、スピーカーから最大音量でロックを流す",
      "会話を一切禁止し、まばたきもせずに呼吸を止めて座る",
      "助手席のガラスを叩いて、ドラムの練習をする"
    ],
    "optionsEn": [
      "Refrain from speaking in loud voices and avoid making voice calls on mobile phones.",
      "Play heavy metal music at maximum speaker volume without using headphones.",
      "Strictly ban all facial expressions, stop breathing, and sit like a statue.",
      "Use the passenger window as a drum kit and practice drum rolls forcefully."
    ],
    "correctIndex": 0,
    "explanation": "タクシーは密閉空間であり、運転手が安全運転に集中できるようにするために、車内では静かに過ごすのがマナーです。電話の通話は、降りてから行うか手短に切り上げます。",
    "explanationEn": "Quiet cabins ensure safe driving. Avoid loud gossiping or taking calls inside the cab, maintaining a peaceful environment so the driver can focus on complex navigation."
  },
  "trunk-luggage": {
    "question": "大きなスーツケースを持っている状態で日本のタクシーに乗車する際、トランクの取り扱いはどうなりますか？",
    "questionEn": "How is heavy luggage typically handled when taking a taxi in Japan?",
    "options": [
      "運転手が車から降りて、丁寧にトランクを開閉して荷物の積み下ろしをサポートしてくれる",
      "乗客が自分でトランクの鍵を壊してこじ開け、無理やり荷物を放り込む",
      "大きな荷物はタクシーの上部にロープで自分で縛り付けなければならない",
      "荷物を積み込むと、追加料金として1万円を支払う義務がある"
    ],
    "optionsEn": [
      "The driver will step out of the car, open the trunk, and carefully load/unload the luggage for you.",
      "The passenger must pick the lock of the trunk and toss their bags inside aggressively.",
      "You must rope and secure your luggage onto the vehicle's roof yourself with heavy ropes.",
      "Loading luggage triggers an immediate mandatory 10,000 yen extra cargo fee."
    ],
    "correctIndex": 0,
    "explanation": "日本のタクシードライバーは非常に親切でプロ意識が高いです。大きな荷物がある場合は、声をかければすぐに降りてきてトランクに完璧に収納してくれます。",
    "explanationEn": "Drivers show high hospitality standards. They will exit the cab to assist in lifting and organizing your luggage in the trunk, preventing car interior scratches."
  },
  "taxi-stand": {
    "question": "駅前などでタクシーに乗る際、一番スマートで秩序ある乗り方はどれですか？",
    "questionEn": "What is the most polite and orderly way to catch a taxi at a train station?",
    "options": [
      "設置された『タクシー乗り場』を見つけて列の最後尾に並び、先頭の車から乗車する",
      "並んでいる他の人を突き飛ばして、先頭のタクシーのボンネットに飛び乗る",
      "乗り場のすぐ手前の道路で手を挙げて、並んでいるタクシーの割り込み乗車をする",
      "タクシーを走って追いかけ、走行中のドアをこじ開けて飛び乗る"
    ],
    "optionsEn": [
      "Locate the official designated 'Taxi Stand' sign, line up at the back of the queue, and board the front cab.",
      "Shove other waiting passengers aside and vault directly onto the hood of the first taxi.",
      "Hail a cab a few meters ahead of the stand to intercept the queue and get ahead.",
      "Chase the moving car on foot, pry open the locked doors, and jump inside while moving."
    ],
    "correctIndex": 0,
    "explanation": "駅やホテルの周辺に「タクシー乗り場」がある場合、路上での勝手な呼び止めはせず、乗り場の列に並ぶのが絶対的なマナーです。順番を守って整然と乗車します。",
    "explanationEn": "Always use designated stands if available nearby. Intercepting or hailing cabs near a stand bypasses queueing rules and disrupts taxi lane traffic."
  },
  "payment-style": {
    "question": "日本のタクシーで目的地に到着した際、最もスムーズに行える支払い・領収書のハックはどれですか？",
    "questionEn": "What is the smoothest payment and receipt practice inside Japanese taxis?",
    "options": [
      "各種カードや交通系IC、QR決済を端末で決済し、忘れ物対策のために領収書を必ず受け取る",
      "料金を支払わずに、窓から跳び出して全力で逃走する",
      "支払いの代わりに、自分の持っている宝の地図やサイン色紙を渡す",
      "領収書を受け取ったらその場で破り捨てて、運転手に食べさせる"
    ],
    "optionsEn": [
      "Pay using credit cards, transit IC (Suica), or apps, and always collect the paper receipt in case of lost items.",
      "Jump out of the window and sprint away without making any payment.",
      "Offer your autograph or a suspicious hand-drawn treasure map instead of cash/card.",
      "Rip the paper receipt to shreds and feed it to the driver immediately upon receiving it."
    ],
    "correctIndex": 0,
    "explanation": "日本のほとんどのタクシーはキャッシュレス対応です。支払いの最後に発行される領収書（レシート）には、タクシーの車両番号や電話番号が記載されているため、万が一車内に忘れ物をした際の問い合わせに絶対に必要になります。",
    "explanationEn": "Urban taxis are digital-friendly. Keeping the printed receipt ('Ryushusho') is critical; it displays the vehicle ID and phone number if you leave a bag or phone behind."
  },
  "address-show": {
    "question": "言葉が通じない日本のタクシー運転手に対して、目的地を100%正確に伝える最強のトラベルハックは何ですか？",
    "questionEn": "What is the ultimate travel hack to convey your destination to a Japanese driver with 100% accuracy?",
    "options": [
      "スマホで『Googleマップ』などの日本語の住所やピンの画面を見せて、『ここへ行ってください』と伝える",
      "車内で目的地の建物のジェスチャー（ジェットコースターの真似など）を全力で踊って伝える",
      "英語でひたすら大声を出し続けて、運転手が根負けするのを待つ",
      "運転席のハンドルを強引に奪い取って、自分で運転する"
    ],
    "optionsEn": [
      "Show your smartphone screen with the destination's Japanese address or map pin and say 'Koko e itte kudasai.'",
      "Perform a full interpretive dance inside the back seat (like mimicking a rollercoaster) to hint at the destination.",
      "Shout your destination in rapid English continuously until the driver magically figures it out.",
      "Wrestle the steering wheel from the driver and navigate the busy streets yourself."
    ],
    "correctIndex": 0,
    "explanation": "言葉が通じなくても、日本語の住所が書かれた地図画面を提示すれば、運転手はカーナビに入力してすぐに出発できます。「ここへ行ってください（Koko e itte kudasai）」というフレーズが非常に役立ちます。",
    "explanationEn": "Visual maps bypass pronunciation issues. Display your screen showing the address in Japanese and declare: 'Koko e itte kudasai' (Please take me here) to start your trip."
  },
  "seatbelt-rule": {
    "question": "日本のタクシーの後部座席に乗車した際、シートベルトの着用義務について正しい記述はどれですか？",
    "questionEn": "Which of the following is correct regarding seatbelt laws inside a Japanese taxi?",
    "options": [
      "後部座席であっても、安全および法律上、シートベルトの着用が厳格に義務付けられている",
      "タクシーの後部座席では、シートベルトを着用してはいけないという特別な法律がある",
      "シートベルトを首に巻いて、ネクタイの代わりにするのがマナーである",
      "シートベルトを締めると、自動的に席が跳ね上がって車外に射出される"
    ],
    "optionsEn": [
      "Under Japanese traffic law, all passengers in the rear seat must fasten their seatbelts at all times.",
      "There is a special regulation stating that passengers in a taxi's rear seats must never fasten their seatbelts.",
      "It is polite to wrap the seatbelt around your neck and tie it like a standard corporate necktie.",
      "Fastening the seatbelt automatically triggers an emergency ejection seat mechanism."
    ],
    "correctIndex": 0,
    "explanation": "2008年の道路交通法改正以降、一般車両と同様にタクシーの後部座席でもシートベルトの着用が法律で厳格に義務化されています。自分の安全のためにも必ずカチッと締めましょう。",
    "explanationEn": "Since 2008, rear-seat passengers are legally required to buckle up. It keeps you safe during sudden emergency braking on heavy highways."
  },
  "taxi-colors": {
    "question": "タクシー助手席のフロントガラスに見える、赤いライトの【空車】と、緑のライトの【賃走】の正しい意味はどれですか？",
    "questionEn": "What do the red windshield sign 'Kūsha' and green sign 'Chinsō' mean?",
    "options": [
      "赤い【空車（くうしゃ）】は乗車可能（ハイル可能）、緑の【賃走（ちんそう）】は乗客が乗っているため止まらない",
      "赤い【空車】は危険なので近づいてはいけないサイン、緑の【賃走】はお菓子がもらえるサイン",
      "赤い【空車】は料金が10倍になるサイン、緑の【賃走】は無料になるサイン",
      "赤いライトは運転手が昼寝中、緑のライトは運転手が歌を練習中の意味である"
    ],
    "optionsEn": [
      "Red 【空車 (Kūsha)】 means vacant and available to hail; Green 【賃走 (Chinsō)】 means hired and already carrying passengers.",
      "Red means danger and do not approach; Green indicates a promotional car handing out free candies.",
      "Red means the fare is 10 times higher; Green indicates the ride is completely free of charge.",
      "Red means the driver is taking a nap; Green means the driver is currently practicing their singing."
    ],
    "correctIndex": 0,
    "explanation": "日本のタクシーは、赤い【空車（くうしゃ）】と表示されている車が、乗客を乗せていない空き状態ですので、手を挙げて止めることができます。緑や黄色、オレンジのランプはすでに乗車中や予約中を指します。",
    "explanationEn": "A RED illuminated **【空車 (Kūsha - Vacant)】** means you can flag it down immediately. A GREEN **【賃走 (Chinsō - Hired)】** or **【支払 (Shiharai - Paying)】** means the taxi is busy."
  },
  "tipping-no": {
    "question": "日本のタクシーにおける『チップ（Tipping）』の文化について、正しい認識はどれですか？",
    "questionEn": "What is the authentic rule regarding 'Tipping' inside a Japanese taxi?",
    "options": [
      "チップは一切不要であり、メーターに表示された金額のみを支払う",
      "運賃の最低50%をチップとして支払わないと、車から降ろしてもらえない",
      "チップとして、自分の持っているスニーカーや靴下を運転手にプレゼントする",
      "チップは法律で禁止されているため、渡そうとすると現行犯逮捕される"
    ],
    "optionsEn": [
      "Tipping is absolutely not required; you only pay the exact metered fare displayed.",
      "You must pay at least 50% of the fare as a tip, or the driver will lock the doors and keep driving.",
      "You must gift your own sneakers or used socks to the driver as an alternative tipping custom.",
      "Tipping is strictly illegal, and attempting to tip will get you immediately arrested by undercover police."
    ],
    "correctIndex": 0,
    "explanation": "日本ではあらゆるサービス業においてチップの習慣がありません。タクシーでもメーター通りの金額を払うだけで最高のサービスが受けられます。お釣りがいらない場合に「お釣りは取っておいてください」と伝えるのは歓迎されます。",
    "explanationEn": "Tipping does not exist in Japan. Professional service is fully covered by the metered fare. If you want to show polite gratitude, let them keep small coin change ('Otsuri')."
  },
  "app-booking": {
    "question": "雨の日や混雑する時間帯に、タクシーを路上で探す代わりに現在地へ呼び出せる超便利なツールは何ですか？",
    "questionEn": "What is the best digital tool to summon a taxi to your exact location during bad weather?",
    "options": [
      "「GO」や「Uber」などのスマホ配車アプリを使用し、キャッシュレス決済を設定して呼び出す",
      "大声で「タクシー！」と叫びながら、路上を10キロ走る",
      "空に向かって光のビームを放ち、バットマンのようにタクシーのマークを雲に映し出す",
      "近くの木に登って、タクシーが通りかかるのを3日間見張る"
    ],
    "optionsEn": [
      "Use smartphone dispatch apps like 'GO' or 'Uber', setting up cashless automated payments.",
      "Run 10 kilometers along the highway while screaming 'Taxi!' at the top of your lungs.",
      "Launch a bright searchlight beam into the sky to project a taxi logo onto the clouds like Batman.",
      "Climb a nearby tree and watch the road for three consecutive days until a vacant cab passes."
    ],
    "correctIndex": 0,
    "explanation": "「GO」「Uber」「DiDi」などの配車アプリを使えば、現在地にピンポイントでタクシーを呼べます。目的地もアプリ上で設定でき、クレジットカード決済が自動で完了するため、英語しか話せない場合でも最も安心でスマートな方法です。",
    "explanationEn": "Mobile booking apps like 'GO' locate you via GPS. Setting up cashless app-payment lets you just enjoy the ride and exit instantly once you arrive, bypassing language barrier stress."
  },
  "night-surcharge": {
    "question": "日本のタクシーで通常夜10時（午後10時）から翌朝の午前5時までに適用される、運賃のルールは何ですか？",
    "questionEn": "What fare premium is applied to Japanese taxis between 10:00 PM and 5:00 AM?",
    "options": [
      "基本料金が『2割増（20%増し）』になる深夜割増料金システム",
      "夜間の移動はすべて無料になるハッピーアワーシステム",
      "運転手に対して、1分ごとにおやつをプレゼントするルール",
      "乗客がトランクに入って乗車しなければならない特別割引"
    ],
    "optionsEn": [
      "The 'Late-Night Surcharge' rate where the base fare increases by 20%.",
      "The happy hour system where all late-night rides are completely free.",
      "A rule where you must feed the driver a snack or sweet candy every single minute.",
      "A discount option where you must ride inside the rear trunk space to save money."
    ],
    "correctIndex": 0,
    "explanation": "午後10時から午前5時までは「深夜割増料金」の時間帯となり、メーターの加算スピードが20%早くなります。終電後の帰宅などの予算は、この2割増しを考慮しておくと安心です。",
    "explanationEn": "Rides booked between 10 PM and 5 AM trigger a 20% Late-Night Surcharge. The taximeter will display **【割増 (Warimashi)】**, which compensates late-shift drivers."
  },
  "driver-shield": {
    "question": "日本の多くのタクシーの運転席と後部座席の間に設置されている、透明な板の正しい取り扱いはどれですか？",
    "questionEn": "What is the correct way to interact with the acrylic protective shield inside a Japanese taxi?",
    "options": [
      "防犯と感染防止用の仕切り板であり、隙間やトレイを通じてお金やカードのやり取りを行う",
      "運転手がカラオケの点数を競うための防音ガラスなので、大声で歌をぶつける板である",
      "邪魔なので、乗車したらすぐにハンマーで叩き割るのがマナーである",
      "仕切り板の隙間に指を挟んで、指相撲で運転手と勝負する"
    ],
    "optionsEn": [
      "It is a protective safety partition; exchange cash or cards through the bottom slit or tray.",
      "It is a soundproof glass designed for karaoke, so you must press your face and shout songs at it.",
      "It is a nuisance; passengers should break it with a hammer immediately upon boarding.",
      "Slip your fingers through the gap and challenge the driver to an intense thumb wrestling match."
    ],
    "correctIndex": 0,
    "explanation": "アクリル仕切り板は安全および防犯、衛生のために設置されています。シールドの下部には隙間やトレイがあり、お金やカード、レシートの受け渡しはそこを通じて行うのが正しいマナーです。",
    "explanationEn": "Safety shields protect both driver security and shared hygiene. Use the sliding tray or slot at the bottom to exchange credit cards, cash, or receipts smoothly."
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
    console.log('🚖 Starting Taxi silent rules SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_taxi.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Taxi data file at src/data/seo_vocab_taxi.js');
        return 0;
    }

    const module = await import(`file://${dataPath}`);
    const vocabData = module.SEO_VOCAB_TAXI;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#3498db'; // Taxi Blue / Sky Blue

        const quiz = TAXI_QUIZZES[slug] || {
            question: "タクシーの正しい乗り方は？",
            questionEn: "What is the correct way to take a taxi?",
            options: ["自動ドアが開くのを待つ", "ドアを無理やり開ける", "大声を出す", "チップを1万円渡す"],
            optionsEn: ["Wait for the automatic door to open", "Force open the door manually", "Shout loud", "Give a 10,000 yen tip"],
            correctIndex: 0,
            explanation: "自動ドアに手を触れずに開閉するのを待つのが正しいマナーです。",
            explanationEn: "Waiting for the automatic door to open without touching it manually is the correct etiquette."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `日本のタクシーの暗黙のルール「${wordRaw}」の意味と実用会話例文 | ${nameRaw} | Eagle Online`,
                description: `日本のタクシーや公共交通機関での「${wordRaw}」の正しい作法、自動ドア絶対に触らないルール、トランクの預け方、チップ不要マナーを徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japanese Taxi Etiquette "${wordRaw}" Silent Rules, Hacks & Phrases | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese taxi silent custom "${wordRaw}". Copy to clipboard, detailed English explanation, automatic doors, tipping bans, and natural conversation examples.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/transit/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            ensureDirectoryExistence(fullOutputPath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the Japanese taxi rule "${wordRaw}"?` : `タクシーの移動マナー「${wordRaw}」の意味は何ですか？`,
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
                "name": `Japanese Taxi & Public Transit Rules: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Practical Japanese Transport Culture",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japan Taxi Rules, Automatic Doors & Cashless Payments" : "日本のタクシーの自動ドア・深夜割増・チップ不要・配車アプリの使い方",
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
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #0f1c3f 0%, #01040a 100%);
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
            text-shadow: 0 0 25px rgba(52, 152, 219, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #030a1c 100%);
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
            box-shadow: 0 6px 20px rgba(52, 152, 219, 0.25);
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
            background: linear-gradient(135deg, #020714 0%, #000104 100%);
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
            background: rgba(4, 9, 21, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #030c24 100%);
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
            box-shadow: 0 6px 20px rgba(52, 152, 219, 0.3);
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
            🚖 ${isEn ? `Transit Guide / ${item.category}` : `乗り物マナー / ${item.category}`}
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Transit Quiz' : '1問限定！タクシー暗黙ルール検定'}</h2>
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

            // Scroll feedback into view smoothly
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
    console.log(`✅ Pre-rendered ${totalGenerated} Taxi transit pages.`);
    return totalGenerated;
}


generateAll().catch(err => {
    console.error(err);
    process.exit(1);
});
