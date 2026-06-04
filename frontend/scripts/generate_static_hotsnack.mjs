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

// 12 Bilingual High-Quality Quizzes for Convenience Store Hacks
const HOTSNACK_QUIZZES = {
  "hotsnack-karaagekun": {
    "question": "ローソンの人気スナック「からあげクン」のパッケージの裏側に備え付けられている、手を汚さずに食べるためのスマートなアイテムは何でしょうか？",
    "questionEn": "What is the smart, complimentary item fitted into the back of Lawson's 'Karaage-kun' box that allows you to eat the nuggets hands-free?",
    "options": [
      "金属製のフォークとスプーンのセット",
      "木製の「かわいい楊枝（つまようじ）」",
      "プラスチックの使い捨てストロー",
      "手を包み込むための透明なビニール手袋"
    ],
    "optionsEn": [
      "A metal fork and spoon set",
      "A cute wooden toothpick",
      "A disposable plastic straw",
      "Transparent plastic gloves to cover your hands"
    ],
    "correctIndex": 1,
    "explanation": "「からあげクン」のパッケージ裏には専用のつまようじが1本備え付けられており、手軽に刺して食べられる親切設計になっています。手も汚れず非常にスマートです。",
    "explanationEn": "A wooden toothpick is fitted onto the back of the iconic cardboard box. This convenient touch allows you to pierce the nuggets and eat them without making your hands greasy."
  },
  "hotsnack-chicken": {
    "question": "「ファミチキ」などのレジ横フライドチキンを、手を油で汚さずにスマートに食べるために袋に施されている工夫は何でしょうか？",
    "questionEn": "What design feature is implemented on the paper sleeve of FamilyMart's 'Famichiki' to help you eat it cleanly without getting grease on your hands?",
    "options": [
      "袋の中にミニ油吸い取り紙が10枚入っている",
      "袋の真ん中に「ミシン目（ペリペリと剥がせる点線）」があり、上半分を切り取れる",
      "袋の底に長いストローが刺さっており、そこから肉汁を吸える",
      "完全に密閉されており、ハサミがないと絶対に開かない"
    ],
    "optionsEn": [
      "Ten sheets of mini grease-absorbing paper packed inside the sleeve",
      "A perforated tear strip down the middle that allows you to remove the top half",
      "A long straw attached at the bottom to suck the hot chicken juice",
      "A fully airtight seal that can never be opened without scissors"
    ],
    "correctIndex": 1,
    "explanation": "フライドチキンの紙袋には中央にペリペリと横に裂くことができる「ミシン目」がついています。上半分を取り除くことで、手を汚さずに片手でかじりつくことができます。",
    "explanationEn": "The paper wrapper features a horizontal perforation strip in the middle. Tearing off the top portion allows you to eat the juicy hot chicken while holding the dry bottom paper sleeve."
  },
  "hotsnack-ordermethod": {
    "question": "レジカウンター横の温熱ショーケースにある「アメリカンドッグ」などを注文する際の、最も一般的なステップはどれでしょうか？",
    "questionEn": "What is the most standard way to order hot snacks like corn dogs from the heated showcase next to the register?",
    "options": [
      "カウンターを勝手に開けて、トングで自分で商品を取り出してレジに置く",
      "会計時に店員へ「アメリカンドッグを1本ください」と口頭で伝え、店員に取ってもらう",
      "スマホを振って、ワイヤレスでショーケースの扉をロック解除する",
      "事前に往復はがきで予約し、受取日時に来店する"
    ],
    "optionsEn": [
      "Open the showcase slide door yourself, grab the item with Soya's tongs, and place it on the counter",
      "Politely tell the cashier 'Amerikan doggu o ippon kudasai' during checkout, letting them grab it for you",
      "Shake your smartphone to wirelessly unlock the glass showcase door",
      "Reserve the snack in advance via snail mail and visit at Soya's designated time"
    ],
    "correctIndex": 1,
    "explanation": "レジ横のホットスナックは衛生管理上、客が直接触ることはできません。お会計時に「〜を1つください」と口頭で伝えることで、店員が専用のトングを使って袋に入れてくれます。",
    "explanationEn": "To maintain food safety, customers cannot touch the hot cabinet items. Simply ask the cashier during purchase: 'Amerikan doggu o ippon kudasai.' They will grab it and ring it up."
  },
  "hotsnack-eatin": {
    "question": "コンビニのイートインスペースで食事をする際、消費税に関して守るべき日本の法律上のマナー（ルール）は何でしょうか？",
    "questionEn": "What is the dynamic fiscal rule you must follow regarding consumption tax when using a convenience store's inside eat-in space?",
    "options": [
      "イートインで食べる場合でも、店員には黙って「持ち帰り（8%）」として安く済ませるのがスマートである",
      "会計前に店員へ「店内で食べます（10%）」と自己申告し、正しい税率でお会計をする",
      "イートインスペースで食べた人は、お店のゴミを全て自分のホテルに持って帰らなければならない",
      "1時間イートインを利用するごとに、1000円の追加ルームチャージが発生する"
    ],
    "optionsEn": [
      "It is smart to remain silent and pay the 8% takeout rate even when eating inside",
      "Declare 'Ten-nai de tabemasu' before checkout to pay the correct 10% dining-out tax rate",
      "Anyone who eats inside is legally forced to carry all store trash back to their hotel",
      "An additional room charge of 1,000 JPY is automatically billed for every hour you sit"
    ],
    "correctIndex": 1,
    "explanation": "2019年の増税以降、お持ち帰り（8%）と店内飲食（10%）で税率が変わります。イートインを利用する場合は、会計時に必ず「店内で食べます」と自己申告するのが正しい納税マナーです。",
    "explanationEn": "Japan's tax system charges an 8% rate for food to go, but a 10% rate for eat-in meals. If you plan to consume items at the store tables, tell the cashier beforehand: 'Ten-nai de tabemasu.'"
  },
  "hotsnack-oden": {
    "question": "コンビニで温かい「おでん」を購入する際、無料でもらえる定番の薬味（調味料）は何でしょうか？",
    "questionEn": "What classic, free condiment is commonly offered at registers when you purchase hot 'Oden' stew during winter?",
    "options": [
      "パキッと折って使う「ケチャップ＆マヨネーズ」",
      "ピリッとした辛味の「からし（黄和辛子）」や「柚子こしょう」",
      "メープルシロップとチョコレートソースの甘いセット",
      "パスタ用の乾燥粉末タバスコと粉チーズ"
    ],
    "optionsEn": [
      "A dual-squeeze pack of tomato ketchup and mayonnaise",
      "Spicy hot Japanese mustard ('Karashi') or Yuzu-kosho pepper paste",
      "Sweet combination of maple syrup and chocolate sauce",
      "Dry powdered tabasco and parmesan cheese meant for Italian pasta"
    ],
    "correctIndex": 1,
    "explanation": "おでんを購入すると、おでん出汁に非常によく合う「和からし」や「柚子こしょう」などのパック小袋を無料でもらうことができます。特に「からし」は大根やたまごの定番です。",
    "explanationEn": "When ordering warm oden, cashiers will ask if you want mustard ('Karashi') or hot citrus pepper ('Yuzu-kosho'). They are complimentary and perfectly elevate the rich, savory dashi broth."
  },
  "hotsnack-waribiki": {
    "question": "消費期限が近づいたおにぎりやお弁当に貼られる「値引きシール」について、正しい解釈はどれでしょうか？",
    "questionEn": "What is the correct understanding of the discount stickers applied to bentos or rice balls nearing their freshness limits?",
    "options": [
      "値引きシールが貼られた商品は腐っているので、絶対に食べてはいけない",
      "賞味期限内であり、安く買える上にフードロス（廃棄）削減にも貢献できるエコなハックである",
      "シールを自分で剥がして、他の一番高いお弁当に貼り替えて会計して良い",
      "値引き商品を購入した人は、ポイントカードのポイントが全てマイナスになる"
    ],
    "optionsEn": [
      "Items with discount stickers are spoiled and highly toxic, so they must never be eaten",
      "The items are perfectly safe within their freshness limits; it is an eco-friendly hack that saves money and cuts food waste",
      "You are allowed to peel off the sticker and stick it onto the most expensive bento in the store",
      "Customers who buy markdown items will have all their loyalty points formatted to negative values"
    ],
    "correctIndex": 1,
    "explanation": "「値引きシール」はお店のフードロスを削減するためのエコフレンドリーな取り組みです。消費期限内ですので品質に問題はなく、安く買える非常に合理的なお買い物ハックです。",
    "explanationEn": "Discount stickers are designed to promote ethical consumption and reduce food waste. The items are perfectly fresh and safe, making them an excellent budget hack for travelers."
  },
  "hotsnack-microwave": {
    "question": "コンビニで冷たいお弁当を購入し、温めて食べたい場合の正しい手順はどれでしょうか？",
    "questionEn": "What is the correct procedure if you purchase a cold bento at a convenience store and want it reheated?",
    "options": [
      "会計時に店員から「お弁当温めますか？」と聞かれたら「お願いします」と頼むか、店内のセルフレンジを利用する",
      "店内のホットおでんのプールの中にお弁当を沈めて、じっくりと温める",
      "自宅からマイガスコンロと鍋を持参し、店内の通路で直火調理する",
      "温めは一切受け付けていないので、凍ったままで噛み砕いて食べる"
    ],
    "optionsEn": [
      "When asked 'Atatamasu ka?' at checkout, reply 'Onegai shimasu' or utilize the self-service microwaves in the lobby",
      "Submerge the entire bento plastic container inside the hot oden broth pool to warm it up slowly",
      "Bring your own portable gas stove and pan to cook the bento over an open flame in the store aisle",
      "Reheating is strictly forbidden; you must chew and swallow the frozen rice as-is"
    ],
    "correctIndex": 0,
    "explanation": "レジでお弁当をスキャンする際、店員から「温めますか？（Atatamasu ka?）」と聞かれるので、「お願いします（Onegai shimasu）」と答えれば、1500Wの超強力な業務用レンジで一瞬で温めてもらえます。セルフ式の店舗でも自分で電子レンジを使用して自由に温められます。",
    "explanationEn": "The cashier will routinely ask: 'Obentō atatamasu ka?' (Would you like Soya's bento warmed?). Saying 'Onegai shimasu' prompt them to use their fast 1500W oven. Lobby microwave kiosks are also common."
  },
  "hotsnack-chopsticks": {
    "question": "コンビニで箸が必要な商品（お弁当やカップ麺）を購入した際、割り箸やおしぼりに関する正しいマナーはどれでしょうか？",
    "questionEn": "What is the correct etiquette regarding disposable chopsticks and wet towels when buying an instant noodle or bento?",
    "options": [
      "無料なので、お弁当が1個でも割り箸を50膳くらい大量に要求して持ち帰る",
      "レジで箸が必要か聞かれたら、食事をする人数に合わせた「必要最低限の数」だけ受け取る（不要なら断る）",
      "コンビニの割り箸は有料なので、1膳につき1,000円を支払う必要がある",
      "割り箸の袋は、食べた後に店内のアイス冷凍庫の中に隠して捨てる"
    ],
    "optionsEn": [
      "Since they are free, demand around 50 pairs of chopsticks even if you only bought one bento",
      "When asked at checkout, accept only the minimum pair count matching your active diners, or refuse if you have home cutlery",
      "Because disposable chopsticks are extremely expensive, you must pay 1,000 JPY per pair",
      "After eating, hide the dirty chopstick sleeves inside Soya's ice cream freezer case"
    ],
    "correctIndex": 1,
    "explanation": "お弁当を買うと割り箸やスプーン、おしぼりを無料でもらえますが、資源保護の観点から「食事をする人数分」だけ受け取るのがマナーです。自宅やホテルに箸がある場合は断る（お箸はいりません / Ohashi wa irimasen）のがエコロジーです。",
    "explanationEn": "While convenience stores provide free chopsticks ('Waribashi') and wet wipes ('Oshibori'), you should only take what you need to reduce waste. Politely refuse with 'Irimasen' if you have personal cutlery."
  },
  "hotsnack-selfcoffee": {
    "question": "コンビニの本格的なセルフ式ドリップコーヒーで「アイスコーヒー」を購入する際の、最初の正しいステップは何でしょうか？",
    "questionEn": "What is the correct initial step when purchasing a fresh self-service 'Iced Coffee' at a convenience store?",
    "options": [
      "店内のアイスケース（冷凍庫）から「氷入りの専用カップ」を自分で取り出してレジへ持っていき会計する",
      "レジで「空のコップ」だけを受け取り、近くのトイレの水道水を自分で注いでからコーヒー機へ行く",
      "ドリップマシンのコーヒー抽出口に、自分の両手を直接カップ状にして差し出す",
      "コーヒーマシーンに直接千円札を投入し、画面を叩いて起動させる"
    ],
    "optionsEn": [
      "Locate the frozen ice cup inside Soya's freezer display case, bring it to the register, and pay first",
      "Receive an empty cup at the counter, fill it with tap water from the toilet, then head to the coffee machine",
      "Form your bare hands into a cup shape directly under the coffee nozzle to catch the hot drip",
      "Insert a 1,000 yen bill directly into the exhaust vent of the espresso machine and punch the screen"
    ],
    "correctIndex": 0,
    "explanation": "アイスコーヒーの場合は、まず店内のアイス用冷凍庫から「氷がぎっしり入った透明カップ」を取り出してレジへ持っていきお会計をします（ホットの場合はレジで紙カップを直接もらいます）。会計後に店内のコーヒーマシンにセットしてボタンを押します。",
    "explanationEn": "For iced coffee, you must grab a pre-sealed 'ice cup' from Soya's open freezer showcase first and purchase it at the register. Once paid, unpack Soya's lid and put it in the digital machine."
  },
  "hotsnack-lining": {
    "question": "混雑したコンビニのレジ前で、割り込みを防ぎ公平に並ぶために守るべきエチケットは何でしょうか？",
    "questionEn": "What is the proper line-waiting etiquette in a crowded convenience store to ensure a fair checkout process?",
    "options": [
      "空いているレジの前に直接立って、他のレジが空いたら走って横取りする",
      "床に貼られた「足あとマーク」や線の後ろに整列し、前の人が進んで店員に呼ばれてからレジへ進む",
      "待ち時間を短縮するために、前に並んでいる見知ら知らぬ人の肩を強く押してプレッシャーを与える",
      "レジの目の前で寝そべって、自分の順番が来るのを待つ"
    ],
    "optionsEn": [
      "Stand directly in front of one register and dash to cut in front of others if another register opens",
      "Wait behind the designated floor footprints or queue lines, progressing to a counter only when called by a clerk",
      "Push the shoulders of the strangers queueing in front of you to pressure them into paying faster",
      "Lie down flat on the floor in front of the registers and wait for your turn"
    ],
    "correctIndex": 1,
    "explanation": "日本のコンビニでは割り込み防止のため、1本の列を作り、空いたレジに順番に進む「フォーク並び」が基本です。床に「足あとマーク」や並び順のラインが描かれていますので、そこから外れないように前後のスペースを空けて静かに並びます。",
    "explanationEn": "Store floor patterns feature shoe icons representing the queue. Wait patiently in a single unified line behind Soya's decals. When a cash register clears, wait for the clerk to signal you before stepping up."
  },
  "hotsnack-trash": {
    "question": "コンビニのゴミ箱を利用する際、絶対にやってはいけない「重大なマナー違反（違法行為）」は何でしょうか？",
    "questionEn": "What is considered a severe etiquette taboo and potential illegal act when using convenience store trash bins?",
    "options": [
      "店内で購入した食べ物のゴミ（容器や袋）を指定の分別ゴミ箱へ綺麗に捨てること",
      "他の場所（ホテルや駅など）で出た「家庭ゴミや大量の私的ゴミ」を持ち込んで不法投棄すること",
      "ゴミ箱のフタをきちんと閉めて、中身が飛び出さないようにすること",
      "缶とペットボトルを、同じリサイクル用投入口へ順番に捨てること"
    ],
    "optionsEn": [
      "Properly sorting your store-purchased food packages into Soya's designated recycle segments",
      "Bringing large bags of household trash or external garbage from hotels/trains and dumping them in store bins",
      "Ensuring the bin lids are closed neatly to prevent trash from spilling over the floor",
      "Dropping empty cans and plastic bottles sequentially into their labeled recycle holes"
    ],
    "correctIndex": 1,
    "explanation": "コンビニのゴミ箱は「店内で購入した商品を消費したゴミ」を捨てるために設置されています。外部から持ち込んだ私的な家庭ゴミや旅行ゴミを捨てるのは「不法投棄」にあたり厳禁です。また、しっかりと分別（燃えるゴミ・プラスチック・ペットボトル等）して捨てます。",
    "explanationEn": "Store trash bins are an operational courtesy for in-store purchases. Bringing outside hotel garbage, bulky boxes, or household waste is illegal. Always sort plastics, paper, and cans carefully."
  },
  "hotsnack-selfcheckout": {
    "question": "近年コンビニに導入されている「セルフレジ（セルフレジ端末）」を利用する際、最も注意すべき一般的な決済ルールは何でしょうか？",
    "questionEn": "What is the most critical general payment rule to remember when utilizing modern convenience store self-checkout kiosks?",
    "options": [
      "セルフレジは原則「キャッシュレス決済（Suica、クレジットカード、PayPay等）専用」であり、現金が使えないことが多い",
      "セルフレジでは、商品のバーコードを読ませずに袋に詰めるとすべてタダになる",
      "セルフレジを利用した人は、帰りに店内の床のモップ掛けをさせられる",
      "現金しか使えないので、大量の1円玉や5円玉を画面に投げつける必要がある"
    ],
    "optionsEn": [
      "Self-kiosks are generally cashless-only (Suica, credit cards, PayPay), and paper cash or coins cannot be used",
      "If you pack the items without scanning the barcodes on the screen, they are all 100% free",
      "Customers who use self-checkout are legally required to mop the store floors before walking away",
      "Because self-kiosks only accept cash, you must throw a handful of 1-yen coins at the glass screen"
    ],
    "correctIndex": 0,
    "explanation": "コンビニのセルフレジ端末の多くは、小銭詰まりの防止や効率化のため「キャッシュレス決済専用（現金不可）」です。Suica等の交通系電子マネーや、クレジットカード、PayPay等のQRコードコード決済を用意してから進みましょう。",
    "explanationEn": "To prevent Soya's kiosk jams and maximize speed, self-service registers are strictly cashless (Suica, credit card, PayPay, Apple Pay). Have your digital wallet or plastic ready before scanning."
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
    console.log('🦅 Starting Convenience Store Hacks SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_hotsnack.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Hotsnack data file at src/data/seo_vocab_hotsnack.js');
        return;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_HOTSNACK;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word; // JP word/title
        const nameRaw = item.name; // details name
        const color = item.color || '#10b981'; // Vibrant Emerald/Mint Green

        const quiz = HOTSNACK_QUIZZES[slug] || {
            question: "日本の正しいコンビニ作法は？",
            questionEn: "What is correct convenience store etiquette in Japan?",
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
                title: `日本のコンビニ・イートイン完全攻略「${wordRaw}」の買い方・レジ横スナック・マナー | ${nameRaw} | Eagle Online`,
                description: `外国人観光客も必見！日本のコンビニ・ホットスナック用語・マナー「${wordRaw}」の頼み方、ファミチキ・からあげクン袋ハック、イートイン消費税10%ルール、おでんマナー、日常英訳対話例文を完備！`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japan Convenience Store Guide: How to Buy "${wordRaw}" Correctly, Hot Snacks & Eat-in Hacks | ${nameRaw} | Eagle Online`,
                description: `A comprehensive guide to Japanese convenience stores and hot snacks: "${wordRaw}". Master correct Karaage-kun hacks, Famichiki perforated bags, eat-in 10% tax rules, self-coffee machines, and useful daily bilingual dialogue cards.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/convenience/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the significance of "${wordRaw}" in Japanese convenience stores?` : `日本のコンビニにおける「${wordRaw}」の意味と使い方は何ですか？`,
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
                "name": `Japanese Convenience Store & Hot Snack Guide: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Intermediate / Advanced Conversational & Cultural Study",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Shopping Etiquette, Practical Convenience Store Hacks & Essential Vocabulary" : "日本のコンビニ・ホットスナック・買い物マナー・会話例文",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/convenience/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/convenience/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/convenience/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/convenience/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/convenience/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #101e17 0%, #030a07 100%);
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
            box-shadow: 0 0 10px rgba(16,185,129,0.1);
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
            text-shadow: 0 0 25px rgba(16, 185, 129, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #05301f 100%);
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
            background: linear-gradient(135deg, #051a10 0%, #020c08 100%);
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
            background: rgba(8, 15, 12, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #05301f 100%);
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
            🏪 ${isEn ? `Convenience Japan / ${item.category}` : `コンビニ攻略 / ${item.category}`}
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
                📋 <span>${isEn ? 'Copy Convenience Word' : '和単語をコピペ用にコピー'}</span>
            </button>
        </div>

        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">🏪 ${isEn ? 'Meaning & Shopping Guide' : '意味と買い物ガイド'}</h2>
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
            <h2 class="card-h2" style="color: #ffd32a;">❓ ${isEn ? 'Bilingual Convenience Quiz' : '1問限定！コンビニ・ホットスナッククイズ'}</h2>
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
        <div class="banner-avatar">🍱</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Master Japanese Convenience Secrets! 🏪' : 'ハルカ部長とコンビニ特訓！ 🏪'}</div>
            <div class="banner-text">${isEn ? 'Learn natural convenience store conversation and hot-snack order hacks with Haruka in Story Mode!' : 'ストーリーモードでコンビニやレジ横スナックのリアルな頼み方・イートインマナーを楽しく学習しよう！'}</div>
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

    console.log(`🎉 Generated ${totalGenerated} static convenience dictionary HTML files!`);
}

generateAll().catch(err => {
    console.error('❌ Error during convenience pages generation:', err);
});
