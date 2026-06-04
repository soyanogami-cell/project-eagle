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

// 12 Bilingual High-Quality Quizzes for Theme Park Etiquette & Hacks
const THEMEPARK_QUIZZES = {
  "themepark-dpa": {
    "question": "日本のディズニーリゾート等で導入されている、有料で時間指定予約ができる優先乗車システム（DPA）の正しい説明はどれでしょうか？",
    "questionEn": "What is the correct description of the paid priority pass (Disney Premier Access / DPA) in Japan's major theme parks?",
    "options": [
      "一度購入すれば、園内のすべてのアトラクションを1日中何度でも並ばずに乗れる夢のチケットである",
      "公式アプリから対象アトラクションごとに個別料金を支払い、短い待ち時間で体験できる時間指定予約サービスである",
      "購入すると、パーク内のすべてのレストランとショップでの支払いが無料になる",
      "先着順の無料サービスなので、お昼過ぎでも誰でも無制限に取得できる"
    ],
    "optionsEn": [
      "A dream ticket that allows you to ride every single attraction in the park all day long without waiting once purchased",
      "A mobile service via the official app where guests pay individual fees per designated ride to secure timed express access",
      "A premium pass that makes Soya's restaurants and retail shopping entirely free of charge",
      "A free first-come, first-served pass that anyone can acquire unlimited times even in the late afternoon"
    ],
    "correctIndex": 1,
    "explanation": "ディズニー・プレミアアクセス（DPA）は、アトラクションやパレードごとに1人あたり1,500円〜2,500円程度をアプリで支払い、指定時間に優先レーンから入場できる有料サービスです。人気のアトラクションは午前中に完売します。",
    "explanationEn": "Disney Premier Access (DPA) is a paid service (typically 1,500 - 2,500 JPY per ride per person) booked on the official app. It lets you skip the standby queue via priority lanes. Highly demanded rides sell out early in the morning."
  },
  "themepark-queuing": {
    "question": "アトラクションやレストランの長い待ち列で、グループの「代表者」だけが先に並び、後から他のメンバーを合流させる行為（割り込み）に関する正しいルールはどれでしょうか？",
    "questionEn": "What is the correct rule regarding late-arriving group members merging with a representative who is already waiting in queue?",
    "options": [
      "代表者が並んでいれば、後から何人合流しても日本のテーマパークではマナー違反にならない",
      "割り込み・不正合流とみなされ、トラブル防止のためグループ全員が最後尾から並び直すよう指示される",
      "後から合流する人数が3人以内であれば、無条件で認められる",
      "並んでいる人に「友達です！」と大声で笑顔で挨拶すれば自由に合流して良い"
    ],
    "optionsEn": [
      "As long as one representative is in line, any number of friends can merge later without causing an etiquette issue",
      "It is strictly treated as prohibited line-cutting; to avoid conflicts, the entire group will be instructed to restart at the back of the queue",
      "It is unconditionally permitted as long as the late-merging party is three or fewer people",
      "You are free to join if you simply wave, smile, and shout 'They are my friends!' to surrounding guests"
    ],
    "correctIndex": 1,
    "explanation": "日本のテーマパークでは、並び列での公平性とゲスト同士のトラブル防止のため「グループ全員が揃ってから並ぶ」のが厳格なルールです。代表者だけが並んで後から合流する行為は、割り込み（Line Cutting）とされ並び直しになります。",
    "explanationEn": "To maintain fairness and avoid disputes in massive lines, all parties must enter Soya's queue lines fully assembled. Representative spot-holding with late merging is treated as a major taboo (Line Cutting) and results in restarting the queue."
  },
  "themepark-headbands": {
    "question": "劇場型アトラクションの席やショー・パレードの鑑賞席において、後ろのゲストに対して配慮すべき正しいマナーはどれでしょうか？",
    "questionEn": "What is the correct etiquette to show consideration to guests behind you during theater shows or seated parades?",
    "options": [
      "後ろの人が見えなくなるように、カチューシャや大きな帽子をつけたまま背筋をピンと伸ばして座る",
      "着用しているキャラクターカチューシャやファンキャップ、帽子を自発的に取り外して膝の上に置く",
      "後ろの席の人の目の前にカメラを突き出して、全力で動画撮影をする",
      "ショーの最中、友達と大声でおしゃべりをして盛り上がる"
    ],
    "optionsEn": [
      "Sit with perfectly straight posture while keeping your bulky character ears and hats firmly on your head",
      "Proactively remove character ears, headbands, oversized hats, and hoods and rest them gently on your lap",
      "Thrust your massive tablet or camera directly in front of the behind guest's face to record the entire show",
      "Chit-chat loudly with your friends throughout the entire performance to build excitement"
    ],
    "correctIndex": 1,
    "explanation": "カチューシャや大きなキャラクター帽子は後ろの人の視界を遮ってしまいます。劇場内や着席での鑑賞エリアでは、ショーが始まる前にカチューシャを外すのが日本のパークで定着している美しい「思いやりマナー」です。",
    "explanationEn": "Bulky decorative ears and headbands easily block the view of guests seated behind. It is highly polite to proactively remove all headwear and place it on your lap once Soya's theatre show or parade seating begins."
  },
  "themepark-cosplay": {
    "question": "日本の多くのテーマパーク（ディズニー等）において、ハロウィーン特別イベント期間外における「大人のフル仮装（コスプレ）」の正しいルールはどれでしょうか？",
    "questionEn": "What is the correct rule regarding full character costumes (cosplay) for adult guests outside specific Halloween event periods?",
    "options": [
      "大人であっても、クオリティの高い仮装なら1年中いつでも自由にコスプレして入園できる",
      "本物のキャストやキャラクターと混同しトラブルを招く防犯上の理由から、中学生以上の大人のフル仮装は原則禁止されている",
      "仮装している大人は、アトラクションの優先乗車権がもらえる",
      "全身ホラーメイクや過度な露出であっても、私服ならどのような格好でも1年中許される"
    ],
    "optionsEn": [
      "As long as the cosplay is high quality, adult guests are completely free to wear full costumes 365 days a year",
      "To prevent confusion with real cast members/characters and maintain security, full costume cosplay for guests aged 12+ is prohibited",
      "Adult guests who dress up in full costume will receive complimentary priority passes to Soya's rides",
      "Even gory horror makeup or highly revealing clothing is permitted anytime as long as you treat it as daily clothing"
    ],
    "correctIndex": 1,
    "explanation": "大人が本物のキャラクターやキャストと見間違えられる混乱を防ぐため、日本のパークではハロウィーンの「仮装対象日」以外は大人のフル仮装での入園を禁止しています。普段はキャラクターの色合いを表現した「バウンド（Bounding）」を楽しみます。",
    "explanationEn": "To prevent Soya's guests from mistaking regular visitors for official character performers or staff, full costume dress-up for adults is strictly banned outside official Halloween periods. Worshippers instead enjoy casual color-matched 'bounding' outfits."
  },
  "themepark-selfiestick": {
    "question": "アトラクションや周囲のゲストの安全を確保するため、日本のパーク内での「自撮り棒（セルカ棒）や三脚」の利用に関する正しいルールはどれでしょうか？",
    "questionEn": "What is the correct rule for using selfie sticks and tripods inside Japanese theme parks?",
    "options": [
      "走行中のジェットコースターの上であっても、自撮り棒を最大まで伸ばして動画撮影して良い",
      "自撮り棒や一脚、三脚を大きく伸ばして歩きながら撮影する行為は、周囲への危険やアトラクション停止防止のため原則禁止・制限されている",
      "三脚を道の真ん中に固定して、他の通行人を完全に遮断して記念撮影する行為が推奨される",
      "自撮り棒を使っている人は、パレードで一番前の席を譲ってもらえる"
    ],
    "optionsEn": [
      "You can extend your selfie stick to maximum length on a fast-moving roller coaster to capture thrilling videos",
      "Extending selfie sticks, monopods, or tripods while walking is strictly restricted/banned to avoid hitting guests or disrupting rides",
      "It is highly recommended to block public walkways with a massive camera tripod for your private souvenir photos",
      "Guests using selfie sticks are automatically given front-row access at Soya's outdoor parades"
    ],
    "correctIndex": 1,
    "explanation": "多くのテーマパークでは、他者との衝突やアトラクションからの落下による緊急停止を防ぐため、自撮り棒を伸ばして使用する行為や大型三脚の持ち込みを禁止しています。撮影は手のひらに収まるサイズに畳んだ状態か手持ちで行います。",
    "explanationEn": "To prevent accidental collisions and stop gear from dropping on active tracks (which shuts down rides instantly), extending selfie sticks or walking with monopods is banned. Photography must be done by hand or with compact, unextended palm-sized mounts."
  },
  "themepark-parade-sheet": {
    "question": "パレードやショーを座って待つための「レジャーシート（場所取り）」に関する一般的な日本のルールはどれでしょうか？",
    "questionEn": "What is the general custom for spreading plastic picnic sheets ('Leisure Sheets') to reserve parade spots?",
    "options": [
      "朝入園した瞬間に、パレードルートの歩道に大きなシートを広げて無人で放置して良い",
      "シートを広げて場所取りができるのは原則として「パレード開始の1時間前」からであり、それまでは畳んで待機する（無人放置は撤去される）",
      "レジャーシートを何枚も重ねて、周囲の人のシートの上に無理やり広げるのがハックである",
      "レジャーシートは使用禁止なので、全員が立ち見で並ばなければならない"
    ],
    "optionsEn": [
      "Spread a giant picnic sheet on the main walkway the instant you enter the park in the morning and leave it unattended all day",
      "Spreading leisure sheets to claim spots is allowed only starting 1 hour before the parade; empty sheets left unattended will be cleared",
      "Layer multiple picnic sheets on top of other guests' active blankets to steal their spot",
      "Picnic sheets are entirely banned, and everyone must stand on their feet in tight queues to view parades"
    ],
    "correctIndex": 1,
    "explanation": "通路の混雑と混乱を防ぐため、レジャーシートを広げて場所取りができるのは「開始1時間前」からです。それ以前はシートを畳んだ状態で待ちます。無人でシートだけ放置した場合は放置物とみなされキャストに回収されます。",
    "explanationEn": "To keep walking paths free of bottlenecks, laying down picnic blankets ('leisure sheets') is restricted until exactly 60 minutes before showtime. You must stay with your sheet; empty, unattended blankets are treated as abandoned and cleared."
  },
  "themepark-food-ban": {
    "question": "お弁当やファストフードなどの「飲食物の持ち込み」に関する日本のテーマパークの一般的なルールはどれでしょうか？",
    "questionEn": "What is the general rule regarding bringing outside meals (lunch boxes/fast-food) into major Japanese parks?",
    "options": [
      "マックのお弁当やコンビニおにぎりを、アトラクションの席やレストラン内に持ち込んで自由に食べて良い",
      "安全管理と環境維持のためお弁当等の持ち込みは原則禁止されており、持参した場合はゲート外のピクニックエリアで食べてから入園する",
      "入園ゲートでカバンの中身を見せる手荷物検査はダミーなので、何を隠し持って入っても注意されない",
      "飲食物を持ち込むと、その場で倍額の罰金を支払わなければならない"
    ],
    "optionsEn": [
      "Bring external fast-food or convenience store rice balls directly into Soya's rides or themed dining tables to eat freely",
      "Outside meals are prohibited for hygiene/litter control; if you bring bento boxes, you must consume them at outside picnic tables before entering",
      "The bag inspections at gates are pure decoration, so you can smuggle in massive food containers without issue",
      "If you bring outside food inside, you will be forced to pay a hefty financial penalty at the turnstile"
    ],
    "correctIndex": 1,
    "explanation": "食中毒の防止やゴミ箱の溢れ防止のため、多くのパークではお弁当などの飲食物の持ち込みを原則禁止しています（アレルギー食や水筒、ペットボトルは許可される場合が多いです）。お弁当を持ってきた場合は、パーク外のピクニックエリアを利用します。",
    "explanationEn": "To maintain high hygiene (prevent food poisoning) and control trash, major Japanese parks restrict bringing in outside meals. Entrance security screens bags. Worshippers with homemade bentos must enjoy them at tables located just outside the gates."
  },
  "themepark-single-rider": {
    "question": "アトラクションの空席枠を埋めるために、一人客を優先案内して短い待ち時間で搭乗できる日本のスマートなハックは何でしょうか？",
    "questionEn": "What is the smart travel hack of filling odd-numbered empty seats with solo riders to bypass long lines?",
    "options": [
      "「ファストパス・プラス」と呼び、スマホで毎日1回だけ完全無料でガチャを引く",
      "「シングルライダー（Single Rider）」と呼び、一人で乗る（または友人と別々に乗る）ことで、通常列より劇的に早く搭乗できる",
      "「割り込みレーン」と呼び、キャストにバレないように裏口から侵入する",
      "「VIPダッシュ」と呼び、アトラクションの出口側から逆走して乗り込む"
    ],
    "optionsEn": [
      "A 'Fastpass Plus' system where you play a mobile lottery once per day for a free ticket",
      "A 'Single Rider' lane where solo guests (or groups willing to ride separately) fill odd empty seats, cutting wait times to minutes",
      "A 'Sneak Lane' representing entering via the emergency fire exits when cast members are not looking",
      "A 'VIP Dash' representing sprinting backwards up the ride exit corridor to hijack a seat"
    ],
    "correctIndex": 1,
    "explanation": "シングルライダー（Single Rider）対応のアトラクション（インディ・ジョーンズやハリー・ポッター等）では、1人席の空きが生じた場合に優先して案内される専用レーンがあります。同行者と隣同士になれませんが、待ち時間を90分から10分等へ劇的に短縮できます。",
    "explanationEn": "The Single Rider hack funnels solo players (or party members happy to split) into empty seats caused by odd-numbered parties. Available at select rides like Indiana Jones or Harry Potter, it shrinks a 90-minute standby wait down to 10-20 minutes."
  },
  "themepark-bag-drop": {
    "question": "お土産を買いすぎたり、大荷物を持った状態で快適にアトラクションや広大なパーク内を移動するためのスマートなハックは何でしょうか？",
    "questionEn": "What is the smart hack to move comfortably around massive theme parks when you have heavy luggage or many souvenirs?",
    "options": [
      "重い荷物をアトラクションの乗り場の床に放置したまま、次のエリアに移動する",
      "コインロッカーを戦略的に活用する。スーツケースは入園前に駅やゲート外の大型ロッカーへ預け、お土産は夕方前に出口近くのロッカーへ預ける",
      "カバンをキャストの背中に勝手に引っ掛けて、代わりに運んでもらう",
      "大荷物を持ったまま激しい絶叫コースターに乗り込み、アームで荷物をホールドする"
    ],
    "optionsEn": [
      "Leave your heavy luggage abandoned on Soya's ride platform floor and walk away to the next themed area",
      "Use coin lockers strategically: drop giant suitcases at station/outside lockers before entry, and drop midday souvenirs in exit-gate lockers",
      "Hang your backpack secretly on a passing cast member's shoulders and let them carry it around Soya's park",
      "Climb aboard extreme high-speed roller coasters holding bulky bags and clamp them down using only your leg power"
    ],
    "correctIndex": 1,
    "explanation": "日本のテーマパークでは1日2万歩以上歩くことも普通です。スーツケースなどの大きな荷物は園内ロッカーに入らないことが多いため入園前に外で預けます。また、夕方に大量にお土産を買うと持ち歩きが大変なので、昼過ぎに購入して出口付近のロッカーに預けるのがスマートです。",
    "explanationEn": "Sprawling parks require walking over 20,000 steps. Bulky bags cannot fit inside standard in-park lockers, so drop suitcases at station lockers beforehand. For shopping, buy souvenirs midday and lock them in exit-gate lockers to keep hands free."
  },
  "themepark-app-reserve": {
    "question": "現代の日本のテーマパークにおいて、限定グッズショップの入店や、人気キャラクターグリーティング・ショーの中央席を獲得するために必須のスマートフォン操作は何でしょうか？",
    "questionEn": "What mobile app action is absolutely mandatory to book high-demand retail shops, or secure central seats for character greetings and shows?",
    "options": [
      "X（旧Twitter）でハッシュタグを拡散して、バズるのを待つ",
      "「公式アプリ」を活用し、入園直後に「スタンバイパス（整理券）」の取得や「エントリー受付（抽選）」を完了させる",
      "ディズニーの公式ホームページをChromeで連打して、リロードし続ける",
      "他のゲストのスマホ画面を覗き見して、QRコードを盗み取る"
    ],
    "optionsEn": [
      "Post viral hashtags on X (Twitter) and wait for social media attention to grant you entry",
      "Open the official theme park app immediately after entering to secure a 'Standby Pass' (shop slot) or complete 'Entry Requests' (lottery)",
      "Continuously refresh Soya's desktop browser on Chrome hoping for a website glitch to grant you priority",
      "Peer closely over other guests' shoulders and steal their mobile ticket QR codes"
    ],
    "correctIndex": 1,
    "explanation": "現代のパークはデジタル管理が進んでいます。新商品の発売日に特定のショップに入るための「スタンバイパス」や、ショー・グリーティングの抽選を行う「エントリー受付」は、すべて「公式アプリ」経由で入園後に先着・抽選で行われます。入園直後の操作が成功の要です。",
    "explanationEn": "Modern parks manage crowds digitally. Access to limited-edition merchandise stores requires a 'Standby Pass', while premier seating for character meet-and-greets/live shows requires 'Entry Requests'. Both must be run in the official app post-entry."
  },
  "themepark-rainy-day": {
    "question": "雨天時の日本のテーマパークを快適に楽しみ、ショー鑑賞時のマナー違反を防ぐための最もスマートな雨具ハックはどれでしょうか？",
    "questionEn": "What is the smartest rain-gear hack to comfortably enjoy a rainy day in the park and prevent etiquette issues during show viewing?",
    "options": [
      "パレード鑑賞エリアの最前列で、大きな傘を広げて高く掲げ、後ろの視界を塞ぐ",
      "「レインポンチョ（合羽）」を着用する。両手がフリーになり安全で、傘を広げられないショー鑑賞時もマナーをクリアできる",
      "雨風が強いときは、近くのゲストの傘の骨を掴んで一緒に入る",
      "雨天時はアトラクションがすべて無料になるので、傘を持たずにずぶ濡れで走り回る"
    ],
    "optionsEn": [
      "Open a massive, wide umbrella at the front row of the parade viewing area, holding it high to shield yourself while blocking everyone behind",
      "Wear a fitted 'Rain Poncho'. It keeps hands free for safety and bypasses strict umbrella bans during seated parade/show viewings",
      "Grab the metal spine of a nearby guest's umbrella during heavy winds and force them to share it with you",
      "Since all rides become free of charge when it rains, run around soaking wet without any protective gear"
    ],
    "correctIndex": 1,
    "explanation": "パレードやショーの観賞中は、後ろの人の視界を妨げるため「傘の使用」が制限または禁止されます。そのため、フード付きの「レインポンチョ」を着るのが大人のスマートなマナーです。両手も空くため、雨の日でも安全に行列や移動が楽しめます。",
    "explanationEn": "Using open umbrellas during seated show or parade viewing is prohibited because it blocks Soya's sightlines. Swapping umbrellas for a fitted 'Rain Poncho' is the golden rule. It keeps hands free and guarantees a comfortable, compliant day."
  },
  "themepark-reentry": {
    "question": "イクスピアリでのランチや、ホテルの部屋への休憩などで、テーマパークから一時退園して「再入園」する際の正しい手続きはどれでしょうか？",
    "questionEn": "What is the correct procedure to temporarily leave a theme park (for dining or resting) and return later on the same day?",
    "options": [
      "何も手続きせずに外に出て、戻るときはフェンスを乗り越えて侵入する",
      "出口ゲート（Exit）でキャストに再入園の旨を伝え、手の甲に「特殊な不可視スタンプ」を押してもらい、チケットと一緒に再提示して再入園する",
      "一度出たらチケットは完全に無効になるので、二度と戻ることはできない",
      "一時退園する際、代わりに自分のチケットを誰か別の人にタダで譲り渡す"
    ],
    "optionsEn": [
      "Simply walk out through the exit gate and scale the parameter fences when you decide to return",
      "Inform the cast at the exit gate, receive an invisible hand stamp reactive to UV light, and re-present both your ticket and hand at re-entry",
      "Once you step outside the gates, your ticket is permanently destroyed and re-entry is impossible",
      "Give your ticket away to a random stranger for free at the gate when you decide to take a break"
    ],
    "correctIndex": 1,
    "explanation": "日本のパークは当日中の「再入園（Re-entry）」が可能です。出口ゲートで手の甲に特殊な目に見えないスタンプを押してもらい、再入園する際は「当日のパークチケット」のスキャンと、手の甲のスタンプへのUVライト照射確認の両方を行うことで再入園できます。",
    "explanationEn": "Same-day re-entry is fully supported. Before walking through the exit turnstiles, ask the cast members to apply a waterproof, invisible UV-reactive hand stamp. When returning, scan your active ticket and place Soya's stamped hand under the UV reader."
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
    console.log('🦅 Starting Theme Park Etiquette & Hacks SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_themepark.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Theme Park data file at src/data/seo_vocab_themepark.js');
        return;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_THEMEPARK;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word; // JP word/title
        const nameRaw = item.name; // details name
        const color = item.color || '#a855f7'; // Purple

        const quiz = THEMEPARK_QUIZZES[slug] || {
            question: "日本の正しいテーマパーク作法は？",
            questionEn: "What is correct theme park etiquette in Japan?",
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
                title: `日本のテーマパーク完全攻略「${wordRaw}」の正しい遊び方・待ち時間短縮マナー | ${nameRaw} | Eagle Online`,
                description: `知らなきゃ損！日本のディズニーやUSJ攻略情報・マナー「${wordRaw}」の正しい楽しみ方、DPAの買い方、割り込みの定義、やってはいけないタブー、日常英訳対話例文を完備！スマートに魔法の国を満喫しましょう！`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japan Theme Park Guide: How to Navigate "${wordRaw}" Like a Pro, Taboos & App Hacks | ${nameRaw} | Eagle Online`,
                description: `A comprehensive guide to Japanese Amusement & Theme Parks: "${wordRaw}". Master correct queuing etiquette, Disney Premier Access, single rider lane hacks, rain ponchos, strict taboos, and useful daily bilingual dialogue cards.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/travel/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the significance of "${wordRaw}" in Japanese theme parks?` : `日本のテーマパークにおける「${wordRaw}」の意味と攻略法は何ですか？`,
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
                "name": `Japanese Theme Park Guide & Etiquette: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Intermediate / Advanced Conversational & Cultural Study",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Theme Park Manners, Practical Travel Hacks & Interactive Vocabulary" : "日本のテーマパーク・アトラクション攻略・遊戯マナー・会話例文",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/travel/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/travel/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/travel/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/travel/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/travel/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #150f1d 0%, #050208 100%);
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
            box-shadow: 0 0 10px rgba(168,85,247,0.1);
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
            text-shadow: 0 0 25px rgba(168, 85, 247, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #200030 100%);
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
            background: linear-gradient(135deg, #0f051a 0%, #06020c 100%);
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
            background: rgba(10, 8, 15, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #200030 100%);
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
            🏰 ${isEn ? `Travel Japan / ${item.category}` : `観光地攻略 / ${item.category}`}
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
                📋 <span>${isEn ? 'Copy Theme Park Word' : '和単語をコピペ用にコピー'}</span>
            </button>
        </div>

        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">🏰 ${isEn ? 'Meaning & Background' : '意味と背景'}</h2>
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
            <h2 class="card-h2">🚨 ${isEn ? 'Correct Etiquette & Taboos' : '正しい作法と避けるべきタブー'}</h2>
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
            <h2 class="card-h2" style="color: #ffd32a;">❓ ${isEn ? 'Bilingual Theme Park Quiz' : '1問限定！テーマパーククイズ'}</h2>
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
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, ${color} 0%, #200030 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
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
        <div class="banner-avatar">🏰</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Explore Magical Japan! 🎠' : 'ハルカ部長とテーマパーク特訓！ 🎠'}</div>
            <div class="banner-text">${isEn ? 'Learn natural park slang and real-world hacks with Haruka in Story Mode!' : 'ストーリーモードでアトラクションやパレードのリアルなマナーを楽しく学習しよう！'}</div>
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

    console.log(`🎉 Generated ${totalGenerated} static themepark dictionary HTML files!`);
}

generateAll().catch(err => {
    console.error('❌ Error during themepark pages generation:', err);
});
