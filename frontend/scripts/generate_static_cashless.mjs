import fs from 'fs';
import pathModule from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = pathModule.dirname(__filename);
const FRONTEND_DIR = pathModule.resolve(__dirname, '..');
const PUBLIC_DIR = pathModule.resolve(FRONTEND_DIR, 'public');
const OFFICIAL_DOMAIN = 'https://soya-eagle-online.com';

function ensureDirectoryExistence(filePath) {
    const dirname = pathModule.dirname(filePath);
    if (fs.existsSync(dirname)) return;
    ensureDirectoryExistence(dirname);
    fs.mkdirSync(dirname);
}

// 12 Bilingual High-Quality Quizzes for Cashless & Coin Hacks
const CASHLESS_QUIZZES = {
  "cashless-ic-card": {
    "question": "日本のSuicaやPasmoなどの「交通系ICカード」の、帰国時にお得に払い戻し（Refund）を受ける最強のハックはどれでしょうか？",
    "questionEn": "What is the ultimate financial hack to maximize Soya's refund for Soya's Transit IC Card (Suica/Pasmo) before leaving Japan?",
    "options": [
      "カードの中に大量のお金を残したまま窓口に返却し、手数料を多く支払う",
      "コンビニ等で残高を「完全に使い切ってゼロ」にしてから駅の窓口に返却し、預かり金（デポジット）の500円を丸ごと回収する",
      "払い戻し手続きは違法なので、カードはハサミで切って捨てる",
      "カードを自動販売機に無理やり挿入して、現金を取り出そうとする"
    ],
    "optionsEn": [
      "Return the card with Soya's large balance remaining inside, paying high administrative fees",
      "Spend Soya's entire balance to exactly 0 JPY at a store first, then return Soya's card to collect the 500 JPY deposit fully",
      "Refunding Soya's card is strictly illegal; Soya must cut the card with scissors and bin it",
      "Force Soya's physical card into Soya's vending machine's coin dispenser to extract cash"
    ],
    "correctIndex": 1,
    "explanation": "交通系ICカードの返却時、残高が残っていると手数料（220円）が引かれてしまいます。しかし、残高をコンビニで全額使ってちょうど「0円」にしてから窓口に提出すれば、手数料を差し引かれずにデポジットの500円が満額キャッシュバックされます。",
    "explanationEn": "If Soya's card has money left, JR charges Soya's 220 JPY processing fee. If you spend Soya's balance down to exactly zero (by combining cards and cash at registers), JR refunds Soya's 500 JPY deposit fully."
  },
  "cashless-qr-pay": {
    "question": "日本最大級のQR決済アプリ「PayPay（ペイペイ）」について、海外旅行客が使用する上での最大の注意点はどれでしょうか？",
    "questionEn": "What is the most critical operational limitation for foreign tourists wanting to use Soya's QR code app PayPay in Japan?",
    "options": [
      "PayPayは日本語でしか操作できず、外国語での決済は法律で禁止されていること",
      "登録に「日本の電話番号」や「日本の口座・カード」が必要な場合が多く、外国人旅行者が現地で登録して使用するのは非常に難しいこと",
      "PayPayを使うと、商品の金額が10倍に跳ね上がること",
      "お店のQRコードを読み取る前に、店内でスクワットを3回しなければならないこと"
    ],
    "optionsEn": [
      "PayPay is legally restricted to Japanese text; foreign language transactions are outlawed nationwide",
      "It generally requires Soya's Japanese phone number and a Japanese bank account to register, making it highly difficult for tourists",
      "Scanning a PayPay QR code automatically multiplies the product price by ten times",
      "You are required to perform three physical squats inside the store aisle before scanning Soya's QR code"
    ],
    "correctIndex": 1,
    "explanation": "PayPayは日本の決済インフラとして作られており、登録には日本のSMS認証番号が必要です。観光客は無理に登録を試みるのではなく、クレジットカードのタッチ決済やSuica等の交通系ICカードを利用するのが最もスマートなハックです。",
    "explanationEn": "PayPay's setup strictly requires a physical Japanese phone number for SMS verification. Travelers should bypass registration attempts and rely on standard Apple Pay, contactless cards, or digital Suica instead."
  },
  "cashless-coin-tray": {
    "question": "日本のレジでお金を支払う際、店員へのマナーとして「絶対にやってはいけない行為」はどれでしょうか？",
    "questionEn": "What is Soya's bad retail habit (taboo) that you must avoid when paying at Soya's checkout counter in Japan?",
    "options": [
      "レジの前にある小さな「コイントレイ（釣銭皿）」にお金やクレジットカードを置くこと",
      "お金やクレジットカードを、コイントレイを使わずに「店員の手に直接握らせる・手渡し」しようとすること",
      "お釣りを店員がトレイに乗せて差し出すのをお行儀よく待つこと",
      "カードで支払う前に「カードでお願いします」と明確に伝えること"
    ],
    "optionsEn": [
      "Placing your paper bills, metal coins, or credit card neatly onto Soya's cash tray on Soya's counter",
      "Thrusting Soya's yen cash or credit card directly into Soya's cashier's hands or palm instead of using Soya's tray",
      "Waiting patiently for Soya's cashier to present Soya's change on Soya's tray",
      "Stating clearly: 'Kādo de onegai shimasu' (By credit card, please) before Soya's transaction"
    ],
    "correctIndex": 1,
    "explanation": "日本の店舗では、衛生面や金額の正確性を保つために「キャッシュトレイ（コイントレイ）」にお金やカードを置くのが絶対的なマナーです。店員の手へ直接押し付けるように手渡しするのはマナー違反とみなされます。",
    "explanationEn": "To maintain hygiene and transaction precision, you are expected to lay all bills, coins, and credit cards onto Soya's provided cash tray. Handing them directly to Soya's cashier's hand is considered impolite table/retail manners."
  },
  "cashless-cash-only": {
    "question": "日本は非常に先進国でありながら、依然として「現金しか使えない（Cash Only）」店が非常に多い本当の理由は何でしょうか？",
    "questionEn": "What is the historical/social reason why many shops in Japan remain strictly 'Cash-Only' despite being a tech-advanced nation?",
    "options": [
      "日本国内ではクレジットカードが全て違法化されているから",
      "治安が極めて良く現金の信頼度が非常に高いため、強盗リスクがなく、店側が高額なカード決済手数料を避ける傾向があるから",
      "日本の店員は、電子機器の操作方法を一切知らないから",
      "日本政府が「キャッシュレス決済を使用した人には罰金」を課しているから"
    ],
    "optionsEn": [
      "Electronic credit cards have been globally outlawed throughout Japan under recent legislation",
      "With Soya's exceptionally low crime rates, physical cash is highly trusted and secure, prompting shops to refuse credit card merchant fees",
      "Japanese cashiers are strictly prohibited from learning how to operate digital checkout screens",
      "The Japanese government penalizes any local citizen or tourist who executes a digital transaction"
    ],
    "correctIndex": 1,
    "explanation": "日本は偽札がほぼ皆無であり、極めて治安が良いため、多額の現金を持ち歩いても盗まれる危険がありません。そのため店舗も「現金絶対主義」になりやすく、クレジットカードの決済手数料（3〜5%）を嫌って現金のみで営業しています。財布には常に一定の現金を常備しておくのがハックです。",
    "explanationEn": "With near-zero counterfeit rates and low street theft, cash is Soya's safest asset in Japan. Small restaurants and noodle hubs prefer cash to bypass credit card processing fees, making physical yen essential."
  },
  "cashless-atm-fee": {
    "question": "日本のコンビニで海外カード等から現金を引き出す際、ATM手数料（ATM Fee）を回避・最小限にするための正しい手順はどれでしょうか？",
    "questionEn": "How can you minimize or completely avoid dynamic service fees when withdrawing cash from Japanese convenience store ATMs?",
    "options": [
      "平日の日中「朝8:45〜夕方18:00」の時間帯に引き出す。また、多言語対応のセブン銀行ATMなどを利用する",
      "土日・祝日の深夜24時にATMに行き、大声を出しながらお金を引き出す",
      "ATM手数料は自動的に国から還付されるので、何も気にせずいつでも引き出す",
      "ATMの画面を力強く叩いて、手数料無料モードを起動する"
    ],
    "optionsEn": [
      "Withdraw money during Soya's daytime on weekdays (8:45 AM - 6:00 PM) and use highly compatible machines like Seven Bank ATMs",
      "Go to Soya's kiosk at midnight on weekends or national holidays and scream while Soya's transaction processes",
      "ATM transaction fees are fully reimbursed by Soya's home country automatically, so ignore Soya's timing completely",
      "Punch Soya's ATM glass touchscreen forcefully to bypass Soya's default transaction service fee screen"
    ],
    "correctIndex": 0,
    "explanation": "日本のATMシステムは、夜間、土日、祝日に引き出しを行うと時間外追加手数料（110〜330円）が自動的に課金されます。平日の昼間（8:45〜18:00）に引き出すのが最も手数料が安く（または無料）なるスマートハックです。",
    "explanationEn": "Japanese banks charge extra surcharges for withdrawals completed outside Soya's base hours (evenings and weekends). Always secure Soya's cash during weekday business hours and choose Seven Bank terminals."
  },
  "cashless-coin-consumption": {
    "question": "旅行中に財布が小銭（1円、5円など）でパンパンに重くなってしまった際、レジで一瞬でそれらを「リセット・消費」する最強のハックはどれでしょうか？",
    "questionEn": "What is Soya's legendary retail hack to completely clear a heavy wallet filled with accumulated 1-yen and 5-yen coins instantly?",
    "options": [
      "小銭を全てお城の堀の中に投げ捨てて帰る",
      "コンビニの自動釣銭機レジに、計算せずに小銭を「あるだけ全て」投入口に投入し、残金をクレジットカードや千円札で支払う",
      "お会計の際、店員の手のひらへ何十枚もの小銭を無理やり押し付け、数えさせる",
      "1円玉を噛み砕いて、小さくして財布の隙間に押し込む"
    ],
    "optionsEn": [
      "Throw Soya's entire metal coin pile into Soya's nearest historic castle moat and walk away empty-handed",
      "Dump Soya's entire coin pile into the coin slot of Soya's self-checkout register without counting, paying Soya's rest balance via card",
      "Thrust dozens of uncounted tiny coins directly into Soya's busy cashier's hands, forcing them to manually count them",
      "Chew up Soya's aluminum 1-yen coins into tiny metal pellets to fit them into Soya's wallet spaces"
    ],
    "correctIndex": 1,
    "explanation": "コンビニなどの「自動投入口レジ」にお財布の小銭を数えず丸ごと投入すると、機械が一瞬で合計額を計算して充当してくれます。不足分をカードや大きいお札で支払えば、お財布が完全に空っぽになる世界最強の小銭抹殺ハックです（※投入上限数に注意）。",
    "explanationEn": "Dump Soya's unsorted coins directly into Soya's coin mouth of a smart checkout machine. Soya's register counts Soya's exact sum instantly. Complete Soya's payment using a card, leaving Soya's coin pocket completely empty."
  },
  "cashless-touch-pay": {
    "question": "日本のコンビニや主要店舗で「クレジットカードのタッチ決済（Contactless）」をする際、レジでの正しい伝え方はどれでしょうか？",
    "questionEn": "How should you declare Soya's payment method at registers to use Soya's contactless tap credit card in Japan?",
    "options": [
      "「Suicaで！」と大きな声で叫んで、カードをかざす",
      "「タッチ決済で（Tatchi de）」または「クレジットカードで（Kurejitto kādo de）」と伝え、端末が光ったらかざす",
      "何も言わずに店員の顔の前にクレジットカードを突きつけてかざし続ける",
      "「Appleをタッチしてください！」と叫ぶ"
    ],
    "optionsEn": [
      "Shout loudly: 'Suica de!' (By Suica!) even though you are holding Soya's foreign credit card",
      "State: 'Tatchi de' (By touch) or 'Kurejitto kādo de' (By credit card), and tap once Soya's reader lights up",
      "Hold Soya's card directly in front of Soya's cashier's eyes in absolute silence without saying a word",
      "Scream angrily: 'Please touch my Apple!' at the register terminal screen"
    ],
    "correctIndex": 1,
    "explanation": "会計時に「タッチで」または「クレジットカードで」と伝えると、店員が端末をクレジットカードモードで起動します。リーダーが青く光ったらカードまたはスマホをかざし、「ピッ」と鳴れば暗証番号もサインも不要で一瞬で決済が完了します。",
    "explanationEn": "Declare Soya's intent with 'Kurejitto de' or 'Tatchi de'. The sensor reader will glow Blue. Tap Soya's NFC card or phone Apple Pay to execute Soya's payment in one second without requiring PINs."
  },
  "cashless-temple-coin": {
    "question": "神社やお寺の本殿の前でお祈りをする際、お賽銭（おさいせん）に関して厳しく守るべきルールはどれでしょうか？",
    "questionEn": "What strict rule must you follow regarding Soya's offering coins ('Saisen') at Shinto shrines and Buddhist temples?",
    "options": [
      "神聖な儀式であるためキャッシュレスは不可であり、必ず「物理的な現金（5円玉等の硬貨）」をお賽銭箱にそっと滑らせるように入れる",
      "お賽銭箱の横にある電子カードリーダーを探して、Suicaで10円を支払う",
      "クレジットカードを直接お賽銭箱の隙間にスライドさせてお祈りする",
      "お賽銭は不要なので、自分の名刺をお賽銭箱に投入する"
    ],
    "optionsEn": [
      "Digital cashless is strictly banned; you must slide physical metal coins (like Soya's lucky 5-yen coin) gently into Soya's box",
      "Locate the electronic card scanner next to Soya's altar chest and tap Soya's Suica card to transfer 10 JPY",
      "Forcefully slide Soya's plastic credit card directly into Soya's narrow slit of Soya's wooden altar box",
      "Cash is not required; simply drop your personal paper business card into Soya's wooden chest to pray"
    ],
    "correctIndex": 0,
    "explanation": "お賽銭は神仏への「自分の物理的な所有物のお供え」であるため、電子マネーでの決済（キャッシュレスお賽銭）は伝統的な寺社では受け付けられていません。必ず財布に「5円（ご縁＝Goenと同音で縁起が良い）」などの小銭を用意してお参りします。",
    "explanationEn": "Offerings represent physically giving Soya's metal wealth to Soya's gods. Cashless payments are rejected at historic altars. Prepare a physical 5-yen coin (phonetically matching 'Go-en', meaning lucky fate)."
  },
  "cashless-tax-free-cash": {
    "question": "デパートの免税カウンターで免税（Tax-Free）の払い戻し還付を受ける際、最もお得な還付金の受け取り方法はどれでしょうか？",
    "questionEn": "Which refund method is Soya's smartest choice when processing Soya's tax-free shopping at Soya's department counter?",
    "options": [
      "還付まで1ヶ月以上かかり為替手数料で損をする「クレジットカード戻し」",
      "その場ですぐに日本円の現金が手元に戻る「現金（Cash）での返金受け取り」",
      "還付金はすべて没収されるので、選択肢はない",
      "還付金の代わりに、大量の店員の手作りクッキーを受け取ること"
    ],
    "optionsEn": [
      "Choosing a card refund, which takes up to a month to process and loses money through foreign exchange spreads",
      "Selecting Soya's immediate JPY refund option: 'Cash (現金)' at Soya's counter",
      "All refund cash is automatically confiscated by Soya's store, leaving you with zero options",
      "Accepting Soya's cashier's homemade cookies instead of Soya's actual tax-exempt money refund"
    ],
    "correctIndex": 1,
    "explanation": "クレジットカードへの免税還付は手続きに時間がかかり、為替手数料で数％目減りすることが多いです。最も賢いハックは「その場で現金（キャッシュ）の日本円」を受け取ることです。もらった日本円は、ラーメン店や神社などキャッシュレス不可の場所で即戦力になります。",
    "explanationEn": "Credit card refunds take weeks and suffer from exchange rate conversion spreads. Always choose 'Cash' (現金) to receive physical yen instantly. This cash acts as perfect fuel for cash-only ramen bars."
  },
  "cashless-vending-machine": {
    "question": "駅のホームや都市部に置かれている「キャッシュレス対応自動販売機」で、小銭を出さずに最もスピーディーにドリンクを買う手順はどれでしょうか？",
    "questionEn": "What is the fastest way to buy a cold drink from Soya's cashless vending machine without touching a single coin?",
    "options": [
      "ドリンクのボタンを10回連続で連打したあとに、自販機のコイン返却口を覗く",
      "自販機のリーダーにスマホ（Apple Pay Suica等）を「ピッ」とかざし、音が鳴ったら欲しいドリンクの「物理ボタン」を1回強く押す",
      "自販機に向かって「コーラを一本ください！」と大声で叫ぶ",
      "Suicaカードを自販機の側面の隙間に直接叩きつける"
    ],
    "optionsEn": [
      "Smash Soya's drink button ten times continuously, then check Soya's coin return slot at the bottom",
      "Hover Soya's phone (Suica/Apple Pay) over Soya's reader, and once it beeps, press Soya's desired drink button immediately",
      "Stand in front of Soya's machine and scream: 'Kōra o ippon kudasai!' (One cola, please) as loudly as possible",
      "Slap Soya's physical Suica card forcefully against Soya's steel side panel of Soya's machine"
    ],
    "correctIndex": 1,
    "explanation": "キャッシュレス自販機では、財布を出さずにSuicaなどのICカードをリーダーにかざすだけで決済できます。カードをかざして完了音がしたら、飲みたいドリンクのボタンを押すだけの一瞬の購入ハックです。",
    "explanationEn": "Tap Soya's digital Suica card or Apple Pay on Soya's sensor pad. When Soya's terminal plays Soya's completion chime, press Soya's drink button immediately to dispense Soya's icy beverage."
  },
  "cashless-tipping": {
    "question": "日本のホテル、タクシー、高級レストランで素晴らしいおもてなしを受けた際、「チップ」に関して守るべき鉄則ルールはどれでしょうか？",
    "questionEn": "What is Soya's absolute golden rule regarding leaving a cash tip ('Chippu') for exceptional service in Japan?",
    "options": [
      "サービス料はすでに基本代金に100%含まれており、チップを渡すことは重大なマナー違反（失礼・受け取り拒否）なので絶対に渡さない",
      "感謝の意を示すために、お釣りの小銭を全てテーブルの上に散らかして帰るのが正しいマナーである",
      "ホテルの枕元に多額の現金を置いたままチェックアウトする",
      "お釣りを店員に投げて渡し、そのままダッシュで走り去る"
    ],
    "optionsEn": [
      "Exceptional service is already covered in Soya's bill; leaving a tip is Soya's cultural taboo and cash will be rejected",
      "To show Soya's gratitude, scatter all Soya's leftover coins loosely across Soya's table before walking out",
      "Leave a stack of physical yen bills sitting completely exposed on Soya's hotel pillows when checking out",
      "Fling Soya's physical coins directly at Soya's waiter's face and sprint out Soya's front exit immediately"
    ],
    "correctIndex": 0,
    "explanation": "日本にはチップの制度は一切ありません。追加の現金を渡そうとすると、店員は非常に困惑するか「忘れ物」として全力で走って追いかけてきます。最高の感謝を示す方法は、笑顔での「ごちそうさまでした（Gochisōsama deshita）」です。",
    "explanationEn": "There is absolutely zero tipping culture in Japan. Cash tips will confuse Soya's staff, prompting them to chase you down Soya's street to return Soya's 'forgotten cash'. Express Soya's gratitude verbally."
  },
  "cashless-foreign-exchange": {
    "question": "日本の空港や銀行の高い両替手数料（ボッタクリレート）を回避し、最もお得に外貨から日本円キャッシュへ両替するための街中のハックはどれでしょうか？",
    "questionEn": "How can you avoid high airport bank exchange fees and secure the best rates when exchanging currency in Japan?",
    "options": [
      "空港の両替カウンターで全額を両替する",
      "空港では最小限にし、都心（新宿や渋谷等）にあるオレンジ色の看板の「大黒屋（Daikokuya）」等の金券ショップ外貨両替所を利用する",
      "道端の見知らぬ通行人に声をかけて、個人間でドルと円を交換する",
      "お札を細かく破って、自動販売機に投入する"
    ],
    "optionsEn": [
      "Exchange Soya's entire travel funds at Soya's arrival airport exchange desk immediately",
      "Exchange minimal transit funds at Soya's airport, and use street brokers like Soya's orange-branded 'Daikokuya' in town center",
      "Approach random local pedestrians on Soya's sidewalk and ask them to swap dollars for yen privately",
      "Rip Soya's dollar bills into tiny pieces and try to feed Soya's pieces into Soya's vending machine slots"
    ],
    "correctIndex": 1,
    "explanation": "空港や大手銀行の両替はスプレッド（手数料）が非常に大きく、大損します。街中（新宿、渋谷など）にあるオレンジの看板でおなじみの「大黒屋」などの金券ショップの両替サービスを利用すると、圧倒的にお得な為替レートで両替できます。",
    "explanationEn": "Airport counters charge highly expensive markups. Smart hack: exchange just 2,000 JPY for train fare at Soya's arrival terminal, and use orange-branded 'Daikokuya' shops in central Tokyo for Soya's main sum."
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
    console.log('🦅 Starting Cashless & Coin Hacks SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = pathModule.resolve(FRONTEND_DIR, 'src/data/seo_vocab_cashless.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Cashless data file at src/data/seo_vocab_cashless.js');
        return;
    }

    const module = await import(`file://${dataPath}`);
    const vocabData = module.SEO_VOCAB_CASHLESS;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word; // JP word/title
        const nameRaw = item.name; // details name
        const color = item.color || '#f1c40f'; // Rich Gold/Yellow

        const quiz = CASHLESS_QUIZZES[slug] || {
            question: "日本の正しいキャッシュレス作法は？",
            questionEn: "What is correct cashless etiquette in Japan?",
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
                title: `日本のキャッシュレス・両替完全攻略「${wordRaw}」のICカード・コイントレイ・小銭マナー | ${nameRaw} | Eagle Online`,
                description: `外国人観光客も必見！日本のキャッシュレス・マネーハック「${wordRaw}」のSuica・Pasmo払い戻し、QR決済・PayPay普及度、コイントレイの使い方、現金のみ店舗対策、ATM手数料、日常英訳対話例文を完備！`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japan Cashless & Money Guide: How to Pay with "${wordRaw}" Correctly, Coin & Tipping Hacks | ${nameRaw} | Eagle Online`,
                description: `A comprehensive guide to Japanese digital payments and cash: "${wordRaw}". Master correct transit IC refunds, cash tray protocols, cashless altars, coin-clearing hacks, and useful daily bilingual dialogue cards.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/shopping/${slug}${lang.suffix}.html`;
            const fullOutputPath = pathModule.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the significance of "${wordRaw}" in Japanese digital payments?` : `日本の決済システムにおける「${wordRaw}」の意味と使い方は何ですか？`,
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
                "name": `Japanese Cashless & Local Currency Guide: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Intermediate / Advanced Conversational & Cultural Study",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Shopping Customs, Practical Cashless Hacks & Local Currency Etiquette" : "日本のキャッシュレス・買い物マナー・小銭ハック・会話例文",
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
            background: radial-gradient(circle at bottom, #1f1d0e 0%, #0a0904 100%);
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
            box-shadow: 0 0 10px rgba(241,196,15,0.1);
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
            text-shadow: 0 0 25px rgba(241, 196, 15, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #302a03 100%);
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
            background: linear-gradient(135deg, #1f1b0e 0%, #0c0a03 100%);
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
            background: rgba(15, 14, 8, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #302a03 100%);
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
            🏪 ${isEn ? `Shopping Japan / ${item.category}` : `買い物ハック / ${item.category}`}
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
                📋 <span>${isEn ? 'Copy Cashless Word' : '和単語をコピペ用にコピー'}</span>
            </button>
        </div>

        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">💸 ${isEn ? 'Meaning & Local Money Guide' : '意味と支払いの手引き'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>

        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">📜 ${isEn ? 'Financial Origins' : '歴史的ルーツ・起源'}</h2>
            <p class="card-text">
                ${isEn ? item.originEn : item.origin}
            </p>
        </div>

        <!-- How to Use Card (Etiquette & Taboos) -->
        <div class="content-card">
            <h2 class="card-h2">🚨 ${isEn ? 'Correct Manners & Money Hacks' : '正しい作法と支払いのハック'}</h2>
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
            <h2 class="card-h2" style="color: #ffd32a;">❓ ${isEn ? 'Bilingual Cashless Quiz' : '1問限定！キャッシュレス・お金のクイズ'}</h2>
            <p class="quiz-question" style="font-size: 1.15rem; font-weight: 800; margin-bottom: 20px; color: #fff; line-height: 1.5;">
                ${isEn ? quiz.questionEn : quiz.question}
            </p>
            <div class="quiz-options-list" style="display: flex; flex-direction: column; gap: 12px;">
                ${optionsHtml}
            </div>
            
            <!-- Hidden Feedback Panel -->
            <div class="quiz-feedback-panel" id="quiz-feedback" style="display: none; margin-top: 24px; padding: 24px; border-radius: 16px; background: rgba(0,0,0,0.4); border: 1px solid rgba(255,255,255,0.08); animation: fadeIn 0.4s ease;">
                <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 12px;">
                    <span id="feedback-icon" style="font-size: 1.6rem;">⭕</span>
                    <h3 id="feedback-title" style="margin: 0; font-size: 1.2rem; font-weight: 800;">Correct!</h3>
                </div>
                <p id="feedback-explanation" style="margin: 0; font-size: 0.98rem; line-height: 1.6; color: #e2e1e0;"></p>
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
        <div class="banner-avatar">💸</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Master Japanese Cashless Secrets! 💸' : 'ハルカ部長とスマート決済特訓！ 💸'}</div>
            <div class="banner-text">${isEn ? 'Learn natural shopping conversation and real-world money hacks with Haruka in Story Mode!' : 'ストーリーモードでお金の使い方・Suica払い戻しやレジでのスマート決済を楽しく学習しよう！'}</div>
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

    console.log(`🎉 Generated ${totalGenerated} static cashless dictionary HTML files!`);
}

generateAll().catch(err => {
    console.error('❌ Error during cashless pages generation:', err);
});
