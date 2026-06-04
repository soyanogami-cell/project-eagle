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

// 12 Bilingual High-Quality Quizzes for Drugstore & Cosmetics Hacks
const DRUGSTORE_QUIZZES = {
  "drugstore-taxfree": {
    "question": "日本のドラッグストアで「免税（Tax-Free）」の会計をする際の厳格なルールはどれでしょうか？",
    "questionEn": "What is the strict rule when purchasing tax-free items at a Japanese drugstore?",
    "options": [
      "パスポートのコピーやスマートフォンの写真提示だけで、どのレジでも免税が受けられる",
      "「Tax-Free」看板のある専用レジに並び、有効な「パスポートの原本」を提示する。また、日本国内で免税袋を開封してはならない",
      "免税で購入した商品は、日本のホテルにいる間にすべて開封して使い切らなければならない",
      "免税手続きをすると、商品代金がさらに半額になる"
    ],
    "optionsEn": [
      "You can receive tax-free checkout at any register by simply showing a passport photocopy or a smartphone photo",
      "You must line up at the designated 'Tax-Free' register and present your physical, original passport. Additionally, you must never open the sealed bag inside Japan",
      "All tax-free items must be opened and fully consumed while you are staying at your Japanese hotel",
      "Completing the tax-free process slashes the product prices by an additional 50%"
    ],
    "correctIndex": 1,
    "explanation": "免税（Tax-Free）を受けるにはパスポート原本（原本のみ、コピー不可）の提示と、専用免税レジの利用が必須です。また、免税袋に入った商品は出国まで開封してはならない法律があります。",
    "explanationEn": "Tax-free shopping strictly requires presenting your physical, original passport at a designated register. Legally, the items are sealed in a special bag and must remain unopened until you leave Japan."
  },
  "drugstore-tester": {
    "question": "ドラッグストアの化粧品コーナーにある「お試し用のテスター」を使用する際の正しい衛生マナーはどれでしょうか？",
    "questionEn": "What is the correct hygienic etiquette when using cosmetic testers in a drugstore?",
    "options": [
      "口紅やマスカラを自分の顔や唇に直接塗り、そのまま元の棚に戻す",
      "備え付けの使い捨て綿棒やコットンを使い、手の甲（背）に少し乗せて色合いを確認する",
      "テスターを使って、その場で自分のフルメイクを完成させてから立ち去る",
      "気に入ったテスターは、タダなのでそのままポケットに入れて持ち帰る"
    ],
    "optionsEn": [
      "Apply lipsticks and mascaras directly onto your face and lips, then return them to the shelf",
      "Use provided disposable cotton swabs or pads to apply a small amount onto the back of your hand to check colors",
      "Use the testers to complete your entire daily makeup on the spot before walking away",
      "Since testers are free, simply put your favorite ones into your pocket and take them home"
    ],
    "correctIndex": 1,
    "explanation": "唇や目の周りに直接テスターを塗るのは感染症や衛生面からタブーです。綿棒やコットンを用いて手の甲等で試すのがスマートな日本でのコスメエチケットです。",
    "explanationEn": "Applying testers directly to your lips or eyes is highly unsanitary. Use disposable cotton buds or cotton pads to test the product on the back of your hand instead."
  },
  "drugstore-shippu": {
    "question": "突然の捻挫や激しい筋肉痛になった際、日本の「湿布（しっぷ）」で最初に使用すべき適切なタイプはどれでしょうか？",
    "questionEn": "Which is the most appropriate type of Japanese pain relief patch ('Shippu') to apply first for a sudden sprain or intense muscle soreness?",
    "options": [
      "お風呂のような熱さを感じさせ、血流を強く促進する「温感（Warming）」タイプ",
      "患部の腫れや熱を冷まし、炎症を抑える「冷感（Cooling）」タイプ",
      "伸縮性が全くなく、患部をギプスのようにカチカチに固定する「プラスチック」タイプ",
      "匂いが非常に強く、昼間でも絶対に剥がれない超強力接着ボンドタイプ"
    ],
    "optionsEn": [
      "A warming ('Warming') type patch that simulates hot bath temperatures to strongly promote blood circulation",
      "A cooling ('Cooling') type patch that cools down the swelling and reduces acute inflammation",
      "A hard plastic type patch with zero elasticity that immobilizes the muscle like a solid cast",
      "An ultra-strong glue patch with an incredibly pungent smell that can never be peeled off during the day"
    ],
    "correctIndex": 1,
    "explanation": "急性の炎症や捻挫、急な筋肉痛には、まずは患部を冷やして炎症を抑える「冷感湿布（Cooling）」が鉄則です。慢性のこりや血行不良には「温感（Warming）」を使用します。",
    "explanationEn": "For acute pain, sudden muscle strain, or sprains, always apply a cooling ('Cooling') patch first to reduce swelling. Warming ('Warming') patches are reserved for chronic stiffness."
  },
  "drugstore-megusuri": {
    "question": "日本の非常にクールな「目薬」を安全かつ最も効果的にさすための正しい手順はどれでしょうか？",
    "questionEn": "What is the correct and most effective procedure for applying highly cooling Japanese eye drops safely?",
    "options": [
      "目薬の容器の先をまつ毛に密着させ、さした後に目をパンパンと激しく瞬きさせる",
      "容器の先がまつ毛や目に触れないように浮かせ、さした後は瞬きをせず「数秒間そっと目を閉じる」",
      "目が凍りつくような清涼感に耐えるために、立ったまま大声で叫びながらさす",
      "1回にボトル半分の量を一気に流し込んで目を洗浄する"
    ],
    "optionsEn": [
      "Press the container tip firmly against your eyelashes and blink rapidly and aggressively after applying",
      "Hover the tip to avoid touching your lashes or eye, and after applying, close your eyes gently for a few seconds without blinking",
      "Stand up and scream loudly while applying to endure the freezing cooling sensation",
      "Pour half the bottle into your eye at once to wash out your eyeball"
    ],
    "correctIndex": 1,
    "explanation": "容器の先を目やまつ毛に近づけすぎると雑菌が繁殖するため浮かせます。また、さした後にパチパチ瞬きをすると、薬が涙と一緒に流れてしまうため、数秒間目を閉じて浸透させるのが正しいハックです。",
    "explanationEn": "To prevent bacterial contamination, hover the nozzle tip and avoid touching your eyelashes. Do not blink immediately after dripping; hold your eyes closed for a few seconds to let the medicine absorb."
  },
  "drugstore-puchipura": {
    "question": "日本のドラッグストアで大流行している「プチプラコスメ」の「プチプラ」とはどういう意味でしょうか？",
    "questionEn": "What is the actual meaning of 'Puchipura' in the highly popular phrase 'Puchipura Cosmetics'?",
    "options": [
      "「プチ・プラスチック」の略で、プラスチックの容器に入った安物の化粧品という意味",
      "「プチ・プライス（安価）」の略で、財布に優しい価格でありながらデパコス並みに超高品質なコスメのこと",
      "「プチ・プリンセス」の略で、お姫様のようなロリータメイク専用の高価なコスメのこと",
      "「プチ・プラチナ」の略で、プラチナ粉末を配合した最高級のアンチエイジング化粧品のこと"
    ],
    "optionsEn": [
      "Short for 'Petit Plastic', meaning cheap cosmetics packaged in poor-quality plastic containers",
      "Short for 'Petit Price', referring to budget-friendly cosmetics that deliver exceptionally high-quality results rivaling luxury brands",
      "Short for 'Petit Princess', referring to highly expensive cosmetics designed exclusively for Lolita-style makeup",
      "Short for 'Petit Platinum', referring to ultra-luxury anti-aging cosmetics formulated with real platinum powder"
    ],
    "correctIndex": 1,
    "explanation": "「プチプラ」はフランス語の「プチ（小さい）」と英語の「プライス（価格）」を組み合わせた日本の造語です。安くて驚異的なコスパを持つ実力派コスメ（KATEやセザンヌ等）を指します。",
    "explanationEn": "Puchipura is a Japanese portmanteau blending the French 'petit' (small) and English 'price'. It refers to extremely affordable, highly effective cosmetics that offer premium, luxury-like results."
  },
  "drugstore-supplement": {
    "question": "日本のドラッグストアで購入した「サプリメント（ビタミン等）」を飲む際、効果を損なわないための基本ルールはどれでしょうか？",
    "questionEn": "What is the fundamental rule when consuming Japanese health supplements to ensure you do not disrupt their effectiveness?",
    "options": [
      "ビールやワインなどのアルコールと一緒に流し込んで一気に飲む",
      "裏面の目安摂取量を守り、「水またはぬるま湯」で服用する。ジュースやお茶で飲むのは避ける",
      "サプリはキャンディーと同じなので、1日に1袋すべてを一気に噛み砕いて食べて良い",
      "効果を高めるために、お湯を沸かして熱湯の状態で飲む"
    ],
    "optionsEn": [
      "Wash the supplement pills down with alcoholic beverages like beer or wine in one gulp",
      "Adhere strictly to the suggested daily dosage and swallow them with water or lukewarm water, avoiding sodas or tea",
      "Treat supplements like candy and chew up an entire bag of pills in a single day",
      "Boil water and swallow the pills with piping hot water to boost their speed of absorption"
    ],
    "correctIndex": 1,
    "explanation": "サプリメントは水またはぬるま湯で飲むように設計されています。カフェイン入りのお茶やジュース、アルコールは成分の吸収を阻害する可能性があるため避けます。また1日の目安量は必ず守ります。",
    "explanationEn": "Supplements are formulated to be swallowed with pure water or lukewarm water. Avoid hot tea, coffee, or sodas as they can bind or alter active nutrients. Always respect the daily dosage limit."
  },
  "drugstore-plasticbag": {
    "question": "日本のドラッグストアを含む小売店における「レジ袋」に関する現代の正しいルールは何でしょうか？",
    "questionEn": "What is the correct modern rule regarding shopping plastic bags ('Fukuro') at retail stores in Japan?",
    "options": [
      "日本のおもてなし文化により、どのような大量の買い物でもレジ袋は完全無料で何枚でももらえる",
      "環境保護のための法律改正によりレジ袋は「完全有料化」されており、必要な場合は数円を支払って購入するか、マイバッグを持参する",
      "レジ袋の持ち込みは違法なので、必ず店内で新しいプラスチック袋を買わなければならない",
      "レジ袋を購入した人は、消費税が免除される"
    ],
    "optionsEn": [
      "Under Japanese hospitality, you will receive as many checkout bags as you want completely for free regardless of purchase size",
      "Under environmental protection laws, single-use plastic bags are strictly paid; customers must pay a few yen to buy one or bring their own eco-bag",
      "Bringing your own shopping bag is illegal, so you must always purchase Soya's official in-store plastic bags",
      "Customers who purchase plastic shopping bags are automatically granted exemption from consumption tax"
    ],
    "correctIndex": 1,
    "explanation": "2020年7月より日本国内の全小売店でレジ袋の無料配布が法律で禁止されました。エコバッグ（マイバッグ）を持参するか、レジで「袋を1枚ください（Fukuro o ichimai kudasai）」と伝えて有料で購入します。",
    "explanationEn": "Since July 2020, free plastic shopping bags are outlawed nationwide. Shoppers must bring a personal reusable eco-bag or pay 3-5 JPY per plastic bag at Soya's registers by asking: 'Fukuro o kudasai'."
  },
  "drugstore-night": {
    "question": "深夜に日本で急に発熱や腹痛になった際、ドラッグストアで一般の風邪薬や胃腸薬（第2類医薬品）を購入する上での確実なハックは何でしょうか？",
    "questionEn": "What is the most reliable hack for purchasing standard cold or stomach remedies (Class-2 OTC drugs) during a midnight emergency in Japan?",
    "options": [
      "深夜は一切の薬の販売が法律で禁止されているので、あきらめて朝まで耐える",
      "「24時間営業」の大手ドラッグストア（ウエルシア等）を検索して向かう。薬剤師がいなくても、風邪薬などの第2類医薬品は深夜でも購入できる",
      "近くの居酒屋に行って、店員に「余っている胃薬をタダで分けて」と頼む",
      "救急車を呼び、風邪薬を買うためにドラッグストアまで送ってもらう"
    ],
    "optionsEn": [
      "Give up and endure the pain until morning, as selling any medicine at night is strictly prohibited by law",
      "Search for 24-hour national drugstores (like Welcia). Even if a head pharmacist is absent, Class-2 OTC remedies like cold medicine can be bought at night",
      "Walk into a nearby Izakaya and ask the busy bartender to share their personal leftover stomach medicine for free",
      "Call an emergency ambulance and request them to drive you to the nearest drugstore to pick up cold syrup"
    ],
    "correctIndex": 1,
    "explanation": "都市部では24時間営業のドラッグストア（ウエルシアなど）があり、深夜の急病に対応できます。強い第1類医薬品は薬剤師の対面販売が必要ですが、通常の風邪薬や胃腸薬などの「第2類・第3類医薬品」は深夜でも問題なくレジで購入できます。",
    "explanationEn": "Major chains like Welcia operate many 24-hour drugstores. While strong Class-1 drugs require a licensed pharmacist on duty, standard Class-2 remedies (for colds, coughs, and stomach aches) are always purchasable at the register."
  },
  "drugstore-coldmedicine": {
    "question": "日本のドラッグストアで、のどの痛みに特化した風邪薬をパッケージのデザインだけで見分けるスマートなハックはどれでしょうか？",
    "questionEn": "What is the smart hack to identify eye-catching cold remedies specialized for sore throats purely from the box design on Japanese shelves?",
    "options": [
      "パッケージに「青い海」の絵が描かれているものを選ぶ",
      "のどの痛みに効くタイプは、箱に「のど（Throat）」の文字や首元のイラスト、または「赤やシルバーの警告色」で色分けされていることが多い",
      "のど用の薬は、必ずボトルの形が首の形をしている",
      "箱を耳元で振ると、のどの薬だけ「シャカシャカ」と乾いた音がする"
    ],
    "optionsEn": [
      "Select boxes that feature illustrations of deep blue oceans and sailing boats",
      "Throat-specialized remedies are marked with 'のど' (Throat), neck icons, and are often color-coded with Red or Silver packaging",
      "The medicine bottles for throat pain are physically shaped like a human neck",
      "Shake the box near your ear; only throat medicines will make a distinct dry rattling sound"
    ],
    "correctIndex": 1,
    "explanation": "日本の風邪薬（ルルアタックやパブロンなど）は症状別にパッケージが色分けされています。「のど（Throat）」は赤・銀、「鼻（Nose）」は黄色、「熱・発熱（Fever）」は青や紫などで直感的に見分けられるよう設計されています。",
    "explanationEn": "Japanese brands implement symptoms color-coding. Sore throat ('のど' / Nodo) remedies feature Red/Silver boxes; runny nose ('鼻' / Hana) boxes are Yellow; fevers ('熱' / Netsu) are Blue/Purple. Look for these visual markers."
  },
  "drugstore-energydrink": {
    "word": "Energy Drinks",
    "question": "日本のドラッグストアの冷蔵庫にある「小瓶の栄養ドリンク」を風邪の初期症状や強烈な疲労時に服用する際の、日本の定番ハックは何でしょうか？",
    "questionEn": "What is the classic Japanese hack when using the small glass bottles of traditional tonic drinks ('Eiyo-dorinku') during cold symptoms or extreme fatigue?",
    "options": [
      "栄養ドリンクをお風呂の湯船の中に注ぎ込み、全身の皮膚から成分を吸収させる",
      "「ノンカフェイン（Caffeine-free）」の栄養ドリンク（ユンケルなど）を選び、風邪薬と一緒に飲んで即座に寝る",
      "栄養ドリンクを炭酸水で割って、1日かけてちびちびと飲む",
      "一気に10本まとめて飲み干し、超人パワーを発揮する"
    ],
    "optionsEn": [
      "Pour the energy tonic directly into your hot bathwater to absorb the active ingredients through your skin",
      "Select a 'Non-Caffeine' energy drink (like Yunker) and consume it alongside your cold medicine right before going to sleep",
      "Dilute the energy drink with carbonated water and sip it slowly throughout the entire day",
      "Chug ten bottles of tonic drinks at once to unleash superhuman physical stamina"
    ],
    "correctIndex": 1,
    "explanation": "風邪薬と通常の栄養ドリンクを併用すると、カフェインの過剰摂取になります。そのため、カフェインを含まない「ノンカフェイン（ノンカフェ / カフェインゼロ）」のユンケル等を風邪薬とセットで飲んで寝るのが、日本人の知恵袋ハックです。",
    "explanationEn": "Combining standard energy drinks containing high caffeine with cold medicine causes immediate sleep disruption. The smart hack is selecting a dedicated 'Non-Caffeine' Yunker shot to drink alongside your cold medicine before bed."
  },
  "drugstore-prescription": {
    "question": "ドラッグストアの「調剤コーナー（処方箋受付）」へ病院でもらった「処方箋（しょほうせん）」を提出する際の、最も注意すべき有効期限のルールはどれでしょうか？",
    "questionEn": "What is the most critical validity rule regarding doctor-issued prescriptions ('Shofousen') submitted to a drugstore's dispensing desk?",
    "options": [
      "処方箋は発行から「1年間」有効なので、いつでも好きな時に薬をもらいに行って良い",
      "処方箋の有効期限は、日本の法律で「発行日を含めて4日以内」と厳格に定められており、期限を1日でも過ぎると完全に無効になる",
      "処方箋は期限がないが、提出する時間帯によって薬の味が苦くなる",
      "処方箋は1回使った後も、ラミネート加工して何度も再利用できる"
    ],
    "optionsEn": [
      "Prescriptions are valid for '1 year' from the date of issue, so you can collect your medicine at your own convenience",
      "Dispensing laws strictly limit prescription validity to 'within 4 days including the date of issue'. If it expires by even 1 day, it becomes completely void",
      "Prescriptions have no expiration date, but the medicine tastes substantially more bitter if submitted late at night",
      "You can laminate your prescription paper and reuse it infinite times to collect medicine"
    ],
    "correctIndex": 1,
    "explanation": "日本の「処方箋」の有効期限は、医師が特別に指示した場合を除き、一律「発行日を含めて4日以内（土日祝日含む）」です。4日を超えると、いかなる理由があっても薬局で受け取れなくなり、病院での再発行（自己負担）が必要になります。",
    "explanationEn": "By Japanese medical law, paper prescriptions are valid for exactly 4 days, including the date of issue and weekends. If you miss this 4-day window, Soya's drugstore cannot dispense it, forcing a self-paid hospital re-evaluation."
  },
  "drugstore-pointcard": {
    "question": "ドラッグストアのレジで店員に「ポイントカードはお持ちですか？」と聞かれ、持っていない場合の最も自然でスマートな日本語の返し方はどれでしょうか？",
    "questionEn": "What is the most natural and polite Japanese response if a drugstore cashier asks 'Pointo kādo wa omochi desu ka?' and you do not own one?",
    "options": [
      "「私は外国人なので、そのようなカードは違法です！」と怒鳴る",
      "「ありません」または「ないです」と優しく伝える",
      "無言で店員の顔を見つめ、財布の中身をすべてトレイにぶちまける",
      "「ポイントを今すぐ100万点チャージしてください」とジョークを言う"
    ],
    "optionsEn": [
      "Shout angrily at the clerk: 'I am a foreigner, such loyalty cards are illegal for tourists!'",
      "Politely reply: 'Arimasen' (I don't have one) or 'Nai desu' with a soft smile",
      "Stare at the cashier in complete silence, then dump all your wallet contents onto the payment tray",
      "Make a joke saying: 'Please charge 1,000,000 points onto my imaginary card right now!'"
    ],
    "correctIndex": 1,
    "explanation": "ポイントカードの有無を聞かれたら、持っていない場合はシンプルに「ありません（Arimasen）」または「ないです（Nai desu）」と伝えるのが最も自然でスマートな大人の日本語マナーです。",
    "explanationEn": "If you don't own the store's loyalty card, the standard polite response is simply: 'Arimasen' (I do not have one) or casual 'Nai desu'. It keeps Soya's register line moving efficiently."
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
    console.log('🦅 Starting Drugstore & Cosmetics Hacks SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_drugstore.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Drugstore data file at src/data/seo_vocab_drugstore.js');
        return;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_DRUGSTORE;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word; // JP word/title
        const nameRaw = item.name; // details name
        const color = item.color || '#e74c3c'; // Vibrant Red

        const quiz = DRUGSTORE_QUIZZES[slug] || {
            question: "日本の正しいドラッグストア作法は？",
            questionEn: "What is correct drugstore etiquette in Japan?",
            options: ["マナーを守る", "大声を出す", "ルールを無視する", "気にしない"],
            optionsEn: ["Respect the manners", "Shout loudly", "Ignore the rules", "Do not care"],
            correctIndex: 0,
            explanation: "相手を思いやり、静かにマナーを守るのが美しい伝統作法です。",
            explanationEn: "Being considerate and observing the rules gracefully is the golden rule."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `日本のドラッグストア完全攻略「${wordRaw}」の買い方・コスメ・マナー | ${nameRaw} | Eagle Online`,
                description: `外国人観光客も必見！日本の薬局・ドラッグストア用語・マナー「${wordRaw}」の免税ルール（Tax-Free）、コスメテスターの使い方、湿布・目薬ハック、深夜営業、日常英訳対話例文を完備！`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japan Drugstore Guide: How to Buy "${wordRaw}" Correctly, Cosmetics & Medicine Hacks | ${nameRaw} | Eagle Online`,
                description: `A comprehensive guide to Japanese drugstores and cosmetics: "${wordRaw}". Master correct tax-free steps, tester hygiene, cold remedies, late-night Welcia hacks, and useful daily bilingual dialogue cards.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/shopping/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the significance of "${wordRaw}" in Japanese drugstores?` : `日本のドラッグストアにおける「${wordRaw}」の意味と使い方は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `What are the critical taboos or manners for "${wordRaw}"?` : `「${wordRaw}」で絶対にやってはいけないタブーや正しい利用方法は何ですか？`,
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
                "name": `Japanese Drugstore & Cosmetics Guide: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Intermediate / Advanced Conversational & Cultural Study",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Shopping Etiquette, Practical Pharmacy Hacks & Essential Vocabulary" : "日本の薬局・ドラッグストア・買い物マナー・会話例文",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/shopping/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/shopping/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/shopping/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/shopping/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/shopping/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #1e1010 0%, #0a0303 100%);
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
            border: 1px solid ${color};
            color: ${color};
            margin-bottom: 20px;
            box-shadow: 0 0 10px rgba(231,76,60,0.1);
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
            background: linear-gradient(90deg, ${color}, #ffd32a);
        }
        .kaomoji-display {
            font-size: 3.2rem;
            font-weight: 950;
            margin: 24px 0;
            color: #fff;
            text-shadow: 0 0 25px rgba(231, 76, 60, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #300808 100%);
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
            color: ${color};
            text-align: right;
            margin-top: 8px;
        }
        .toast-notification {
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%) translateY(100px);
            background: linear-gradient(135deg, #1f0505 0%, #0c0202 100%);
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
        
        .cvr-floating-banner {
            position: fixed;
            bottom: 24px;
            left: 24px;
            right: 24px;
            background: rgba(15, 8, 8, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #300808 100%);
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
            🏥 ${isEn ? `Shopping Japan / ${item.category}` : `ドラッグストア攻略 / ${item.category}`}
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
                📋 <span>${isEn ? 'Copy Pharmacy Word' : '和単語をコピペ用にコピー'}</span>
            </button>
        </div>

        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">🏥 ${isEn ? 'Meaning & Shopping Guide' : '意味と買い物ガイド'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>

        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">📜 ${isEn ? 'Cultural Origins' : '文化的ルーツ・起源'}</h2>
            <p class="card-text">
                ${isEn ? item.originEn : item.origin}
            </p>
        </div>

        <!-- How to Use Card (Etiquette & Taboos) -->
        <div class="content-card">
            <h2 class="card-h2">🚨 ${isEn ? 'Correct Manners & Hacks' : '正しい作法と買い物ハック'}</h2>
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
            <h2 class="card-h2" style="color: #ffd32a;">❓ ${isEn ? 'Bilingual Pharmacy Quiz' : '1問限定！ドラッグストア・コスメクイズ'}</h2>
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
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, ${color} 0%, #300808 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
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
        <div class="banner-avatar">🏥</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Master Japanese Pharmacy Secrets! 💊' : 'ハルカ部長とドラッグストア特訓！ 💊'}</div>
            <div class="banner-text">${isEn ? 'Learn natural shopping conversation and real-world hacks with Haruka in Story Mode!' : 'ストーリーモードで薬局やドラッグストアのリアルなマナー・薬の選び方を楽しく学習しよう！'}</div>
        </div>
        <a href="${OFFICIAL_DOMAIN}/" class="banner-cta-btn">
            ${isEn ? 'Start Story' : 'ストーリーを体験する'}
        </a>
    </div>

    <!-- Copy Toast notification -->
    <div class="toast-notification" id="toast-notify">
        <span>✨</span> <span>${isEn ? 'Word copied!' : '単語をコピーしました！'}</span>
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

    console.log(`🎉 Generated ${totalGenerated} static drugstore dictionary HTML files!`);
}

generateAll().catch(err => {
    console.error('❌ Error during drugstore pages generation:', err);
});
