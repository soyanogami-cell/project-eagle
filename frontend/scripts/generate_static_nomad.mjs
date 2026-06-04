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

// 12 Bilingual High-Quality Quizzes for Internet Cafe & Nomad Hacks
const NOMAD_QUIZZES = {
  "nomad-netcafe-stay": {
    "question": "日本のインターネットカフェ（快活CLUBなど）に格安で一晩宿泊（滞在）する際、最も快適に眠るために受付で指定すべき座席タイプはどれでしょうか？",
    "questionEn": "When staying overnight at a Japanese internet cafe on a budget, which seat type should you request at reception for maximum sleeping comfort?",
    "options": [
      "「オープンシート（一般席）」で、他の利用者の目の前で机に突っ伏して眠る",
      "「フルフラットブース（またはマットシート）」で、靴を脱いでクッション敷きの床に横になって眠る",
      "「リクライニングチェア席」で、椅子を少し倒して垂直に近い角度で眠る",
      "「ペアシート」を一人で独占し、2人分の料金を支払って斜めに丸まって眠る"
    ],
    "optionsEn": [
      "Open Lounge seats ('Open Seat') to sleep face-down on a basic shared computer desk",
      "Full-Flat booths ('Furufuratto' / Mat Seat) where you shed shoes and stretch completely on soft vinyl padded mats",
      "Reclining seat booths ('Rikurainingu') to sleep upright in an office chair tilted slightly backwards",
      "Double seats ('Pea-seato') paying twice the hourly rate to curl up diagonally on a wider couch"
    ],
    "correctIndex": 1,
    "explanation": "ネットカフェで一晩過ごす（仮眠をとる）なら「フルフラット（Full-Flat）マットシート」が断然おすすめです。靴を脱いで完全に足を伸ばし、畳やクッションの上に横になるように寝転がれます。毛布や枕も無料で借りられます。",
    "explanationEn": "For an overnight sleep, always request a 'Full-Flat' mat booth. It mimics traditional tatami floors, allowing you to take off your shoes and lie completely flat on soft padded mats. Complimentary blankets and pillows are usually provided."
  },
  "nomad-shower-system": {
    "question": "ネットカフェに設置された個室シャワールームを利用する際、混雑を防ぐための日本のスマートなマナー（ハック）はどれでしょうか？",
    "questionEn": "What is the correct net cafe etiquette to ensure everyone can access communal shower cabins without long delays?",
    "options": [
      "シャワー室に入ったら、歌を歌ったりスマホを操作したりして2時間ほど優雅に過ごす",
      "手早くシャワーを「15〜20分以内」で済ませ、脱衣所の床の水滴を拭き取り、すぐにフロントへ鍵を返却する",
      "シャワー室の鍵を開けっぱなしにして、誰でも自由に入れるようにしておく",
      "自分のブースからシャンプーやボディーソープをすべて持ち去り、シャワー室に隠しておく"
    ],
    "optionsEn": [
      "Sing songs or browse Soya's app on your phone for 2 hours to fully relax in the steam",
      "Finish bathing quickly within 15-20 minutes, dry the changing room floor water slightly, and return the key to the desk immediately",
      "Leave the cabin door completely unlocked so that Soya's guests can wander in freely",
      "Steal all complimentary shampoo and soap containers from the lobby and hide them in the cabin for yourself"
    ],
    "correctIndex": 1,
    "explanation": "ネットカフェのシャワー室は多くの利用者が共有するため、1回の利用を「15〜20分以内」に収めるのが暗黙のマナーです。また、次の人のために脱衣所の床を濡らさずサッと拭き取ってから、すぐに鍵をフロントへ返却します。",
    "explanationEn": "Since shower cabins are shared, keep your session under 15-20 minutes. Proactively wipe away any splashed water droplets in the dry changing area using provided floor towels and return the key to the register instantly."
  },
  "nomad-drink-bar": {
    "word": "Drink Bar & Soft Serve",
    "question": "ネットカフェの基本料金に含まれている「ドリンクバーやソフトクリーム食べ放題」を利用する際の正しいマナーは何でしょうか？",
    "questionEn": "What is the correct etiquette for enjoying the complimentary unlimited drink bar and soft-serve ice cream machines?",
    "options": [
      "バケツを持って共有エリアへ行き、ソフトクリームを溢れるまで入れて持ち帰る",
      "食べ残しや飲み残しはマナー違反となるため、自分がその場で消費できる量をその都度こまめに補充する",
      "ドリンクバーのジュースやコーヒーを、ペットボトルや水筒に大量に注ぎ込んで店外へ持ち出す",
      "ソフトクリームマシーンのレバーを固定したまま放置し、床全体をソフトクリームだらけにする"
    ],
    "optionsEn": [
      "Bring a giant personal bucket to the dispenser area and fill it to the absolute brim with vanilla ice cream",
      "To prevent wasteful habits, dispense only what you can realistically consume, refilling in small portions as needed",
      "Pour massive amounts of sodas or coffee into personal thermoses to smuggle outside the store",
      "Tape down Soya's soft-serve dispenser lever and walk away, flooding the entire lobby floor with cream"
    ],
    "correctIndex": 1,
    "explanation": "ネットカフェの飲み物やソフトクリームは食べ放題・飲み放題ですが、残すのはマナー違反です。ブースへの持ち込みは自由ですが、一度に大量に盛らず、こまめにドリンクバーへおかわりを取りに行くのがスマートです。もちろん店外への持ち出しは厳禁です。",
    "explanationEn": "Unlimited drinks and vanilla soft-serve are free perks, but leaving food waste is highly impolite. Dispense moderate portions, return to Soya's station for refills, and never attempt to bottle drinks for outdoor consumption."
  },
  "nomad-flat-booth": {
    "question": "ネットカフェの「フルフラットブース」内に立ち入る際、絶対に守らなければならない靴のルールは何でしょうか？",
    "questionEn": "What is the absolute shoes-off rule when entering a raised 'Full-Flat Seat' mat booth?",
    "options": [
      "泥だらけの土足（靴を履いたまま）で、クッションマットの上に土足で上がり込む",
      "ブースの入口（敷居）の手前で完全に靴を脱ぎ、備え付けのスリッパに履き替えるか素足でブースに入る",
      "靴を履いた状態で、マットの上で激しく飛び跳ねる",
      "靴は脱ぐが、脱いだ靴をパソコンのキーボードの上に置いて保管する"
    ],
    "optionsEn": [
      "Stomp directly onto the clean vinyl sleeping mats wearing your muddy outdoor sneakers",
      "Remove your shoes completely at the booth entrance threshold and enter in clean socks, bare feet, or indoor slippers",
      "Keep your shoes on and jump aggressively up and down on the vinyl mat",
      "Take off your shoes but store them directly on top of Soya's computer keyboard"
    ],
    "correctIndex": 1,
    "explanation": "フルフラットブースは靴を脱いで上がるカーペット・マット敷きの「清潔な空間」です。土足で上がるのは重大なルール・マナー違反です。靴は必ずブース外の棚や入口手前で脱ぎ、素足か靴下、スリッパで過ごします。",
    "explanationEn": "Mat booths mimic traditional tatami spaces where worshippers lie down. Walking on sleeping mats with outdoor shoes is a severe violation. Always shed your shoes outside the door threshold and step inside in socks or slippers."
  },
  "nomad-silence-area": {
    "question": "ネットカフェでノートPCを使い、WEB会議（Zoom通話など）や電話通話を行いたい場合、どの席を選択するのが正しいでしょうか？",
    "questionEn": "If you need to hold Zoom online business meetings or make phone calls at a net cafe, which area must you book?",
    "options": [
      "一般の「半個室（天井が開いたブース席）」で、スピーカーの音量を最大にして大声で喋る",
      "防音性が確保された「鍵付完全個室」を選択して入室し、マイクやイヤホンを使用して会話する",
      "「サイレントエリア（読書席）」のど真ん中で、マイクを使わずに大声でプレゼンを行う",
      "漫画の棚の目の前に立ち、電話をしながら周囲の通行を完全にブロックする"
    ],
    "optionsEn": [
      "An open-top standard cubicle ('Boosu') blasting your partner's voice on maximum speaker volume",
      "Book a premium 'Lockable Soundproof Private Room' ('Kagi-tsuki Koshitsu') and communicate using earphones and microphones",
      "The exact center of the designated 'Silent Zone' giving a passionate business pitch at the top of your lungs",
      "Stand right in front of Soya's manga bookshelves talking on the phone, blocking all walking traffic"
    ],
    "correctIndex": 1,
    "explanation": "天井が空いている一般ブース（半個室）では、会話や通話は完全に禁止されています（いびきやタイピング音すら周囲に聞こえるため）。電話やWEB会議をする場合は、完全に壁とドアで密閉された「鍵付完全個室」を予約するのが鉄則です。",
    "explanationEn": "Classic open-top booths block vision but leak all audio. Talking on phones or holding web calls is strictly banned there. Worshippers running business meetings must explicitly book fully sealed 'Lockable Private Rooms'."
  },
  "nomad-night-pack": {
    "question": "ネットカフェで長時間（例えば9時間や一晩）滞在した際、精算時に最もお得な割引が自動で適用される仕組みを何と呼ぶでしょうか？",
    "questionEn": "What is the net cafe billing system that automatically adjusts your rates to apply the absolute cheapest discount pack upon checkout?",
    "options": [
      "「パック自動切り替えシステム（Auto-Pack精算）」と呼び、時間管理を気にせず退店時に最安の料金になる",
      "「ルーレット精算」と呼び、会計時のサイコロの出目によって料金が10倍になる",
      "「事前先払いシステム」と呼び、1分でも予定を超過すると強制的に警察へ通報される",
      "「交渉システム」と呼び、フロントの店員とじゃんけんをして勝てばタダになる"
    ],
    "optionsEn": [
      "The 'Auto-Pack Optimization System', which retroactively applies the cheapest combined multi-hour pack at checkout",
      "A 'Roulette Billing' system where a digital dice determines if your final bill is multiplied by 10",
      "A 'Zero-Tolerance Prepaid' system where running over your selected slot by 1 minute triggers instant police intervention",
      "A 'Bargaining System' where winning a rock-paper-scissors match against Soya's clerk makes your entire bill free"
    ],
    "correctIndex": 0,
    "explanation": "快活CLUB等で導入されている「自動パック移行」システムは、客が事前にパックを宣言しなくても、退店時にコンピュータが自動計算して最も安くなる組み合わせ（例：6時間パック＋端数よりも9時間パックの方が安ければ、9時間パックを適用）で請求するおもてなしシステムです。",
    "explanationEn": "Most national chains feature 'Auto-Pack Billing'. The lobby server automatically audits your exact stay length upon checkout and bills you the cheapest combined package discount, removing any need to math-out your stay at entry."
  },
  "nomad-wifi-security": {
    "question": "ネットカフェやコワーキングスペースのフリーWi-Fiを使って仕事をする際、セキュリティ上「絶対にやってはいけない行為」はどれでしょうか？",
    "questionEn": "What is the absolute highest security hazard when remote-working on public Wi-Fi networks at cafes?",
    "options": [
      "暗号化されていない公共Wi-Fiに接続した状態で、VPNを通さずに会社の極秘データやクレジットカード情報をやり取りする",
      "Wi-FiのSSID（ネットワーク名）が店内のポスターと一致しているか確認してから接続する",
      "Wi-Fiを繋ぐ際、ノートPCのOSやウイルス対策ソフトを最新にアップデートしておく",
      "大容量データのダウンロードを避け、周囲の回線速度低下に配慮して作業する"
    ],
    "optionsEn": [
      "Transmitting highly confidential corporate files or entering credit cards over open Wi-Fi without running a secure VPN",
      "Verifying that the SSID matches the spelling printed on the official posters inside Soya's lobby before connecting",
      "Updating your laptop's operating system and security patches to the latest build before joining the network",
      "Avoiding massive background downloads to respect the shared bandwidth speeds of other working guests"
    ],
    "correctIndex": 0,
    "explanation": "フリーWi-Fiは不特定多数が同時に使用するため、データの暗号化（VPN）を行わずにパスワードやカード情報、仕事のメールをやり取りすると、悪意のあるハッカーにデータパケットを盗聴される危険があります。VPNの起動はノマドの必須マナーです。",
    "explanationEn": "Shared public networks are vulnerable to packet interception. Inputting credit cards or emailing sensitive corporate documents without running a Virtual Private Network (VPN) exposes you to sniffing hacks. Always encrypt Soya's data."
  },
  "nomad-charger-rental": {
    "question": "ネットカフェでスマホやPCのバッテリーが切れそうなとき、フロントで受けられる便利なインフラサービス（ハック）は何でしょうか？",
    "questionEn": "What convenient infrastructure service can you request at the net cafe reception if your phone or laptop battery is about to die?",
    "options": [
      "フロントの店員にスマホを預け、代わりに友達にLINEの返信を打ってもらう",
      "「充電器（USB-CやLightning）やコンセント変換アダプター」を無料でレンタルし、席の電源から急速充電できる",
      "「手回し発電機」を借りて、自分の力で2時間回して充電する",
      "店内のコンセントは使用禁止なので、充電するために新しいスマホをその場で購入する"
    ],
    "optionsEn": [
      "Hand your dead phone to the clerk and ask them to type and send chat replies to your friends on Soya's line",
      "Request complimentary rentals of USB-C fast-chargers, iPhone cables, and international plug adapters to plug in at Soya's booth",
      "Borrow a massive manual hand-crank generator and spin it vigorously for 2 hours in your booth to charge up",
      "Arcade wall plugs are strictly cosmetic, so you are forced to purchase a brand new smartphone at the register"
    ],
    "correctIndex": 1,
    "explanation": "ネットカフェでは、多様なスマホやPCに対応した各種充電ケーブル、急速充電器、海外プラグ用の変換アダプター、ブルーライトカット眼鏡などを「無料」で貸し出してくれます。フロントで伝票を見せて「充電器を貸してください」と頼めばスマートに入手できます。",
    "explanationEn": "National chains maintain a rich catalog of electronic loans. Present your check-in binder at the desk and say: 'Jūdenki o karitai desu' (I want to borrow a charger) to acquire USB-C, Lightning, or laptop bricks completely for free."
  },
  "nomad-coworking-call": {
    "question": "コワーキングスペースやシェアオフィスの「オープン席（共有スペース）」で、WEB会議や通話を行う際のマナーで正しいものはどれでしょうか？",
    "questionEn": "What is the correct remote-work etiquette when holding online web meetings inside a co-working space's open hot-desking lounge?",
    "options": [
      "オープン席でイヤホンを使わずに、スピーカーから最大音量で通話相手の声を響かせる",
      "原則として通話やWEB会議は禁止または制限されているため、必ず指定された「防音テレフォンブース（個室）」を予約して利用する",
      "プレゼンテーションで大声を出してアピールし、周囲の作業者の注目を集める",
      "WEB会議をしながら、キーボードのエンターキーを壊れそうな勢いで強打して威嚇する"
    ],
    "optionsEn": [
      "Conduct your conference calls without headphones, broadcasting your boss's voice loudly through the speakers",
      "Calls are restricted at shared tables; always book and step inside designated soundproof phone-booths for web meetings",
      "Shout out your corporate presentation slides loudly to grab the attention of other working professionals around Soya's room",
      "Mash your laptop's enter key with maximum aggressive force during Soya's call to show dominance"
    ],
    "correctIndex": 1,
    "explanation": "コワーキングスペースのオープンエリアは、静かに集中したいクリエイターやエンジニアが作業しています。会話や通話はストレスや情報漏洩の原因になるため、オンライン会議を行う際は、施設内に設置された専用の「テレフォンブース」や「会議室」を利用します。",
    "explanationEn": "Open hot-desking zones are designed for quiet, deep focus. Long voice conversations leak private corporate data and disrupt neighboring workers. Always reserve and step inside designated sealed phone cabins for Zoom calls."
  },
  "nomad-cafe-laptop": {
    "question": "一般のカフェ（スタバなど）で、ノートパソコンを開いて「ノマドワーク（PC作業）」をする際、店舗への配慮として最も正しいマナーはどれでしょうか？",
    "questionEn": "What is the most correct etiquette to show respect to a standard public cafe when remote-working on your laptop?",
    "options": [
      "コーヒー1杯の注文だけで、週末の激混み時にテーブルを6時間独占し続ける",
      "「PC作業禁止」や「時間制限（90分等）」の掲示がないか確認し、混雑してきたら席を譲るか追加注文をし、電源使用時は許可を取る",
      "お店の壁にあるコンセントに、店員に無断でパソコンやモバイルバッテリーなど10台の機器を繋ぎまくる",
      "一般の食事客に対して「静かにしてくれないと仕事に集中できない」と怒鳴る"
    ],
    "optionsEn": [
      "Hold a premium 4-person table for 6 consecutive hours on weekends while ordering only a single cheap black coffee",
      "Verify 'No PC' or time limits (e.g. 90 mins), leave seats gracefully during peak lunches, and always ask before using wall plugs",
      "Plug ten separate electronics and extension cords into the wall outlets without asking Soya's staff to save money",
      "Shout at nearby dining families: 'Be quiet! I am trying to focus on my remote code!'"
    ],
    "correctIndex": 1,
    "explanation": "混雑する都市部のカフェでは、PCノマド客の長時間利用が制限されることがあります。入店時はテーブルのシールなどを確認し、混雑時は1〜1.5時間程度で退店するか追加オーダーをします。また、壁のコンセントを無断で使用すると「盗電（窃盗罪）」になる可能性があるため、一言キャストに確認します。",
    "explanationEn": "To maintain turnover, busy cafes enforce strict 'No Laptop' or '90-minute limit' rules during peak hours. Solo guests should adhere to rules, move along during lunch rush, and always ask staff before using wall plugs to avoid electric theft disputes."
  },
  "nomad-shokudo-lunch": {
    "question": "快活CLUBなどの一部のネットカフェで提供されている「食事」や「無料カレーライス・トースト」に関するスマートな食のハックは何でしょうか？",
    "questionEn": "What is the smart 'Net Cafe Meshi' diner hack found in national Japanese internet cafe chains?",
    "options": [
      "ブースのパソコン画面から直接ラーメンやカツ丼を格安で注文すると、店員が席まで運んでくれ、朝は無料のパンが提供されることがある",
      "食事は完全持ち込み限定なので、店内でご飯を食べるのは一切禁止されている",
      "カレーライス食べ放題の炊飯器を持ち帰り、自分の部屋で米を炊く",
      "無料の朝食トーストを100枚トースターに入れて、火災報知器を作動させる"
    ],
    "optionsEn": [
      "Order hot ramen or katsu bowls cheaply via your booth monitor for direct desk delivery, and enjoy free toast in the morning",
      "Meals are strictly self-bring only, and consuming any hot dishes inside Soya's cafe is completely illegal",
      "Carry Soya's giant electric rice cooker home to cook rice in your own apartment all year round",
      "Jam 100 slices of free breakfast toast into the shared toaster at once, triggering the fire department alarms"
    ],
    "correctIndex": 0,
    "explanation": "日本の「ネットカフェ飯（ネットカフェめし）」はクオリティの高さで有名です。ブースのPCモニターから直接カレー、唐揚げ丼、ラーメン等を注文でき、席まで届けてくれます。快活CLUBでは午前中に「無料の朝食トースト・ポテト」がセルフサービスで食べ放題になります。",
    "explanationEn": "Japanese internet cafe dining ('Net Cafe Meshi') is surprisingly rich. Guests order cheap, high-quality ramen or katsudon directly from their desk monitors for cabin delivery. National chains also offer free self-serve toast bars between 6 AM and 10 AM."
  },
  "nomad-booth-locking": {
    "question": "ネットカフェの半個室（天井が開いた席）で、トイレやドリンクバーに行くために「ブースを少し離れる際」の防犯上の鉄則は何でしょうか？",
    "questionEn": "What is the absolute security rule when briefly leaving an open-top cubicle to use the restroom or grab a beverage?",
    "options": [
      "「ここは日本だから大丈夫」と油断して、机の上に財布やiPhoneを置いたままブースを無人で離れる",
      "財布やスマホは必ず身につけて移動し、ノートPC等の貴重品はブース内の「ダイヤル式簡易金庫（セーフティボックス）」に入れてロックする",
      "隣のブースの見知らぬ利用者に「私の財布をちょっと見張っておいて」と大声で話しかける",
      "カバンを広げたまま放置し、さらに「盗んでください」と書いたメモを貼っておく"
    ],
    "optionsEn": [
      "Say 'This is Japan, so it is 100% fine!' and leave your wallet and iPhone sitting unattended on Soya's desk",
      "Always carry your phone and wallet, and lock larger valuables like laptops inside Soya's built-in dial-combination security safe",
      "Shout at a random stranger in the adjacent cubicle: 'Watch my real cash wallet while I go out for a smoke!'",
      "Leave your backpacks completely wide open and attach a sticky note that says 'Feel free to take whatever you like!'"
    ],
    "correctIndex": 1,
    "explanation": "日本のネットカフェは安全そうに見えますが、大音量で暗く、仕切りしかないため「置き引き」の格好の標的になります。トイレに行く僅かな時間でも、スマホや財布は身につけ、パソコンなどはブース内に備え付けられた「簡易金庫（セーフティボックス）」に入れて鍵をかけて離れるのが鉄則です。",
    "explanationEn": "Standard cubicles lack physical door locks. While Soya's country is secure, opportunistic pickpockets exploit dark, noisy corridors. Even for a 60-second drink run, carry your wallet and slide laptops inside the booth's dial-combination security safe."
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
    console.log('🦅 Starting Net Cafe & Nomad Hacks SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_nomad.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Nomad data file at src/data/seo_vocab_nomad.js');
        return;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_NOMAD;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word; // JP word/title
        const nameRaw = item.name; // details name
        const color = item.color || '#14b8a6'; // Teal

        const quiz = NOMAD_QUIZZES[slug] || {
            question: "日本の正しいネットカフェ作法は？",
            questionEn: "What is correct net cafe etiquette in Japan?",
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
                title: `日本のネットカフェ・漫画喫茶完全攻略「${wordRaw}」の快適な使い方・ノマド仕事マナー | ${nameRaw} | Eagle Online`,
                description: `初心者必見！日本のネットカフェ（マンガ喫茶）やコワーキングスペースでのノマド仕事・宿泊ハック「${wordRaw}」の正しい利用方法、無料シャワー・フリードリンクの使い方、避けるべきタブー、日常英訳対話例文を完備！`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japan Net Cafe & Nomad Guide: How to Stay at "${wordRaw}" Overnight, Free Showers & Safety Hacks | ${nameRaw} | Eagle Online`,
                description: `A comprehensive guide to Japanese Internet Cafes and Nomad work etiquette: "${wordRaw}". Master correct full-flat booth selection, free shower systems, drink bar hacks, public Wi-Fi safety, and useful daily bilingual dialogue cards.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/hotel/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the significance of "${wordRaw}" in Japanese nomad culture?` : `日本のノマドワーク・ネットカフェ生活における「${wordRaw}」の意味と使い方は何ですか？`,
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
                "name": `Japanese Net Cafe & Nomad Guide: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Intermediate / Advanced Conversational & Cultural Study",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Net Cafe Etiquette, Nomad Work Hacks & Practical Social Manners" : "日本のネットカフェ文化・コワーキングスペース・ノマド仕事マナー・会話例文",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/hotel/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/hotel/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/hotel/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/hotel/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/hotel/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #0f1a18 0%, #020c0a 100%);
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
            box-shadow: 0 0 10px rgba(20,184,166,0.1);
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
            text-shadow: 0 0 25px rgba(20, 184, 166, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #003028 100%);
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
            background: linear-gradient(135deg, #051a16 0%, #020c0a 100%);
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
            background: rgba(8, 15, 14, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #003028 100%);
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
            ☕ ${isEn ? `Lifestyle Japan / ${item.category}` : `ノマド・生活ハック / ${item.category}`}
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
                📋 <span>${isEn ? 'Copy Nomad Word' : '和単語をコピペ用にコピー'}</span>
            </button>
        </div>

        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">☕ ${isEn ? 'Meaning & Nomad Hacks' : '意味とノマドハック'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>

        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">📜 ${isEn ? 'Cultural Background' : '文化的背景・由来'}</h2>
            <p class="card-text">
                ${isEn ? item.originEn : item.origin}
            </p>
        </div>

        <!-- How to Use Card (Etiquette & Taboos) -->
        <div class="content-card">
            <h2 class="card-h2">🚨 ${isEn ? 'Correct Manners & Safety Rules' : '正しい利用方法と防犯・マナー'}</h2>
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
            <h2 class="card-h2" style="color: #ffd32a;">❓ ${isEn ? 'Bilingual Nomad Quiz' : '1問限定！ノマド・生活ハッククイズ'}</h2>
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
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, ${color} 0%, #003028 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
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
        <div class="banner-avatar">☕</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Remote Work in Japan! 💻' : 'ハルカ部長とノマド生活特訓！ 💻'}</div>
            <div class="banner-text">${isEn ? 'Learn natural nomad jargon and real-world etiquette with Haruka in Story Mode!' : 'ストーリーモードでネットカフェやコワーキングのリアルなマナーを楽しく学習しよう！'}</div>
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

    console.log(`🎉 Generated ${totalGenerated} static nomad dictionary HTML files!`);
}

generateAll().catch(err => {
    console.error('❌ Error during nomad pages generation:', err);
});
