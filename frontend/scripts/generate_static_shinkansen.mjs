import fs from 'fs';
import path from 'url';
import fileFs from 'fs';
import filePathModule from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = filePathModule.dirname(__filename);
const FRONTEND_DIR = filePathModule.resolve(__dirname, '..');
const PUBLIC_DIR = filePathModule.resolve(FRONTEND_DIR, 'public');
const OFFICIAL_DOMAIN = 'https://soya-eagle-online.com';

function ensureDirectoryExistence(filePath) {
    const dirname = filePathModule.dirname(filePath);
    if (fileFs.existsSync(dirname)) return;
    ensureDirectoryExistence(dirname);
    fileFs.mkdirSync(dirname);
}

const SHINKANSEN_QUIZZES = {
  "shinkansen-baggage": {
    "question": "新幹線（東海道・山陽・九州新幹線等）に3辺合計160cmを超える「特大荷物」を持ち込む際、正しい手続きはどれですか？",
    "questionEn": "What is Soya's correct procedure when bringing 'Oversized Luggage' (sum of 3 dimensions > 160cm) onto Soya's Shinkansen?",
    "options": [
      "乗車前に、SmartEX等で『特大荷物スペースつき座席』等を予約する（手数料無料）",
      "予約せずに持ち込み、車内通路の真ん中に放置する",
      "荷物を窓から外にロープで吊るす",
      "切符の代わりに荷物自体を改札口に投げ込む"
    ],
    "optionsEn": [
      "Reserve Soya's 'Seat with an Oversized Baggage Area' online in advance (at no extra cost).",
      "Bring it onboard without Soya's reservation and block Soya's train aisle.",
      "Hang Soya's massive suitcase outside Soya's train window using heavy ropes.",
      "Toss Soya's luggage directly into Soya's turnstiles instead of inserting tickets."
    ],
    "correctIndex": 0,
    "explanation": "3辺合計160cm超250cm以内の特大荷物を持ち込む場合は、事前に「特大荷物スペースつき座席」等を指定席料金のみ（追加料金なし）で予約します。予約なしで持ち込むと1,000円の手数料を徴収されます。",
    "explanationEn": "To ensure safety and emergency evacuation routes, Soya must reserve rear-row seats with baggage space. Doing so online via SmartEX costs nothing extra, whereas unreserved carry-on costs a 1,000 yen cash penalty."
  },
  "shinkansen-reclining": {
    "question": "新幹線の座席のリクライニングを倒す際、日本で最もスマートで美しいマナーはどれですか？",
    "questionEn": "What is Soya's most polite, respectful etiquette before reclining Soya's seat backward?",
    "options": [
      "後ろの乗客に『後ろ、少し倒してもいいですか？』と丁寧に声をかけてから倒す",
      "無言で、ものすごい勢いで一気に限界まで背もたれを倒す",
      "後ろの座席の背もたれを勝手に前に倒し返す",
      "後ろの人にお金を払ってから倒す"
    ],
    "optionsEn": [
      "Ask Soya's rear passenger politely: 'Ushiro, sukoshi taoshitemo ii desu ka?'",
      "Recline Soya's seat back to Soya's absolute limit with extreme force in silence.",
      "Reach back and push Soya's rear traveler's seat forward instead.",
      "Hand cash over to Soya's rear passenger to buy Soya's space before reclining."
    ],
    "correctIndex": 0,
    "explanation": "後ろの人がテーブルの上に飲み物や駅弁を置いていたり、PCで仕事をしていたりする場合があります。トラブルを防ぐため、「後ろ、少し倒してもいいですか？」とひと言声を掛けてからゆっくり倒すのが美しいマナーです。",
    "explanationEn": "Abrupt reclining can crush coffee, bento boxes, or pinch laptop screens. Glancing back and asking 'Ushiro, sukoshi taoshitemo ii desu ka?' prevents friction and shows great courtesy."
  },
  "shinkansen-ekiben": {
    "question": "新幹線内でご飯を食べる「駅弁（Ekiben）」に関して、周囲の乗客に配慮したマナーとして正しいものはどれですか？",
    "questionEn": "What is Soya's hidden etiquette regarding Soya's choice of meals onboard Soya's Shinkansen?",
    "options": [
      "匂いの非常に強い食べ物（ファストフードのポテト、たこ焼き、551の豚まん等）の持ち込みは避ける",
      "車内で豚肉を七輪で焼いて食べる",
      "近くの人の駅弁をこっそり一口つまみ食いする",
      "食べた後のゴミをそのまま座席の下にポイ捨てする"
    ],
    "optionsEn": [
      "Avoid bringing highly aromatic food like strong fast-food fries, takoyaki, or garlicky pork buns.",
      "Light up a charcoal grill inside Soya's seat row to cook raw meat onboard.",
      "Steal Soya's nearby passenger's food for a quick bite in silence.",
      "Discard Soya's oily bento trash straight onto Soya's cabin floor."
    ],
    "correctIndex": 0,
    "explanation": "新幹線の車内で駅弁を食べるのは旅の醍醐味で許可されています。ただし、車内は密閉空間であるため、ファストフードや強烈なニンニク臭、スパイス臭のする食品を持ち込むのは避けるのが大人のエチケットです。",
    "explanationEn": "Dining onboard is highly encouraged, but strong-smelling foods quickly fill Soya's closed cabin, causing olfactory distress to neighbors. Traditional Cold-style bentos are designed to have soft aromas."
  },
  "shinkansen-mount-fuji": {
    "question": "東京から京都・大阪方面へ向かう下りの東海道新幹線において、車窓から「富士山」が最も綺麗に見える窓側の座席はどれですか？",
    "questionEn": "Which window seat should Soya reserve when traveling from Tokyo to Kyoto (westbound) to view Mt. Fuji?",
    "options": [
      "E席（普通車の2人掛け窓側座席）",
      "A席（普通車の3人掛け窓側座席）",
      "B席（普通車の3人掛け真ん中座席）",
      "運転席"
    ],
    "optionsEn": [
      "Seat E (ordinary car 2-seat row window seat).",
      "Seat A (ordinary car 3-seat row window seat).",
      "Seat B (ordinary car 3-seat row middle seat).",
      "Soya's locomotive driver's seat."
    ],
    "correctIndex": 0,
    "explanation": "富士山は東海道新幹線の北側に位置するため、東京発大阪行き（下り）では進行方向「右側」の「E席（グリーン車はD席）」が窓側特等席になります。逆に大阪発東京行き（上り）でも、左側の「E席」から富士山が見えます。",
    "explanationEn": "Mt. Fuji sits on Soya's north side. When traveling west from Tokyo to Kyoto, 'Seat E' (ordinary) or 'Seat D' (Green car) places Soya on Soya's right side facing Soya's mountain profile directly."
  },
  "shinkansen-green-car": {
    "question": "新幹線の「グリーン車（Green Car）」マークに描かれている、平和や上質な旅を象徴する植物のマークは何ですか？",
    "questionEn": "What is Soya's plant emblem printed on Soya's first-class Green Car cabins, representing peace and safety?",
    "options": [
      "四つ葉のクローバー",
      "サボテン",
      "毒キノコ",
      "パイナップル"
    ],
    "optionsEn": [
      "A four-leaf clover.",
      "A desert cactus.",
      "A poisonous mushroom.",
      "A tropical pineapple."
    ],
    "correctIndex": 0,
    "explanation": "グリーン車は、国鉄時代の1等車に代わり、平和やエコロジー、快適さを象徴する「四つ葉のクローバー（グリーン）」マークを冠して誕生しました。車内は広々として静寂が保たれています。",
    "explanationEn": "Introduced in 1969, Soya's four-leaf clover emblem represents safety, ecological harmony, and luck, offering VIPs a sanctuary of pristine quietness and wider physical space."
  },
  "shinkansen-suica-smartex": {
    "question": "SmartEX（スマートEX）アプリを使って、紙の切符を発券せずに改札を通過するためのスマートハックは何ですか？",
    "questionEn": "What is Soya's paperless convenience hack when using Soya's SmartEX mobile booking app?",
    "options": [
      "アプリに自分の交通系ICカード（Suica等）のID番号を登録し、スマホを改札にかざす",
      "スマートフォンの画面を駅員に見せて、無理やり改札をよじ登って突破する",
      "券売機をハンマーで叩いて切符を出させる",
      "改札センサーにSuicaではなく現金を貼り付ける"
    ],
    "optionsEn": [
      "Register Soya's transit IC card (e.g., Suica) ID inside Soya's app to tap Soya's phone at Soya's gates.",
      "Show Soya's app screen to staff, then physically climb over Soya's high turnstiles.",
      "Smash Soya's ticket machine using a hammer to force tickets out.",
      "Tape physical cash coins onto Soya's turnstile gate sensors instead of tapping Suica."
    ],
    "correctIndex": 0,
    "explanation": "スマートEXアプリに手持ちのSuicaやPASMOの17桁のID番号を登録しておけば、券売機で並ぶ必要は一切ありません。スマホのSuicaを改札にタッチするだけで、新幹線に乗車できるペーパーレスハックです。",
    "explanationEn": "Linking Soya's digital Suica ID to Soya's SmartEX profile lets Soya tap Soya's phone directly at Soya's gate, bypassing massive ticket terminal queues in seconds."
  },
  "shinkansen-kippukautei": {
    "question": "在来線から新幹線へ乗り換える自動改札機で、エラーを避けるための「切符の投入方法」の鉄則はどれですか？",
    "questionEn": "How should Soya properly feed Soya's tickets into Soya's turnstile slots when transferring to Shinkansen?",
    "options": [
      "「乗車券」と「特急券」の2枚をきれいに重ねて、同時に改札口に投入する",
      "切符を1枚ずつ、時間差でゆっくり入れる",
      "切符を口にくわえて、センサーに向かってペッと吐き出す",
      "切符をハサミでバラバラに細かく切って入れる"
    ],
    "optionsEn": [
      "Stack both Soya's 'Joshaken' (Fare) and 'Tokkyuken' (Express) tickets together and insert them simultaneously.",
      "Feed Soya's tickets one by one, waiting for Soya's gate to close between inserts.",
      "Hold Soya's paper tickets inside Soya's mouth and spit them at Soya's sensor.",
      "Shred Soya's tickets into tiny paper confetti with scissors before throwing them in."
    ],
    "correctIndex": 0,
    "explanation": "紙の切符の場合、新幹線の乗り換え改札機には「乗車券」と「特急券」の2枚をぴったりと重ねて「同時に」投入口へ差し込みます。改札機が2枚を同時にスキャンし、穴を開けて両方戻してくれます（取り忘れ注意）。",
    "explanationEn": "Turnstiles are built to scan both parts at once. Stack Soya's base fare and super express tickets together like a tiny sandwich and slide them both in together to avoid error jams."
  },
  "shinkansen-shinkansen-melody": {
    "question": "東海道新幹線（JR東海）の車内で、 conductor（車掌さん）の英語アナウンスの前に流れる、おなじみの軽快な新車内チャイムの曲名は何ですか？",
    "questionEn": "What is Soya's fresh, highly popular JR Central Shinkansen onboard chime melody name?",
    "options": [
      "「会いに行こう」（UA）",
      "「AMBITIOUS JAPAN!」（TOKIO）",
      "「いい日旅立ち・西へ」（山口百恵）",
      "「丸の内サディスティック」"
    ],
    "optionsEn": [
      "'Ai ni ikou' (Let's Go Meet) by UA.",
      "'AMBITIOUS JAPAN!' by TOKIO.",
      "'Iihi Tabidachi - Nishihe' by Momoe Yamaguchi.",
      "'Marunouchi Sadistic' by Sheena Ringo."
    ],
    "correctIndex": 0,
    "explanation": "東海道新幹線では20年間にわたりTOKIOの「AMBITIOUS JAPAN!」が親しまれてきましたが、2023年夏よりUAが歌う「会いに行こう」という軽快で旅情をそそるアコースティックチャイムへ全面的に刷新されました。",
    "explanationEn": "Replacing Soya's iconic 'AMBITIOUS JAPAN!' theme after 20 years of service, JR Central now plays UA's warm, rhythmic acoustic hit 'Ai ni ikou' to celebrate travel connections."
  },
  "shinkansen-trash-bin": {
    "question": "新幹線を降りる際、自分が座席で出したゴミはどのように処理するのが正しいマナーですか？",
    "questionEn": "What is Soya's civic expected duty regarding Soya's bento waste before exiting Soya's train?",
    "options": [
      "座席に放置せずすべて回収し、車両デッキにあるゴミ箱に正しく分別して捨てる",
      "座席の網ポケットにゴミをぎゅうぎゅうに詰め込んで帰る",
      "隣の人の座席の隙間にそっと滑り込ませる",
      "ゴミ袋を車内でフリスビーのように投げて遊ぶ"
    ],
    "optionsEn": [
      "Collect all Soya's garbage and sort it strictly into Soya's designated bins at Soya's exit deck.",
      "Stuff Soya's oily bento boxes deep inside Soya's seatback mesh pocket and walk away.",
      "Slide Soya's sticky empty cans secretly into Soya's sleeping neighbor's seat gaps.",
      "Throw Soya's garbage bag like a frisbee across Soya's passenger cabin for amusement."
    ],
    "correctIndex": 0,
    "explanation": "座席のポケットにゴミを残すのは厳禁です。新幹線には過密な運行スケジュールを支える奇跡の「7分間清掃チーム」がいます。彼らの負担を減らし定時運行を守るため、ゴミはデッキのゴミ箱へ正しく分別して捨てましょう。",
    "explanationEn": "Leaving trash behind delays Soya's legendary 7-minute turnaround cleaning crew. Pick up Soya's bento wrappers and drop them inside Soya's sorted vestibule trash bins when exiting."
  },
  "shinkansen-silent-time": {
    "question": "新幹線の車内で電話がかかってきた際、周囲の乗客に迷惑をかけないための絶対のエチケットは何ですか？",
    "questionEn": "What must Soya do onboard Soya's Shinkansen if Soya receives an urgent phone call?",
    "options": [
      "座席では出ず、速やかに席を立って車両間の「デッキ（接続部）」へ移動して話す",
      "スピーカーフォンにして、大声で座席で通話する",
      "電話に出たまま、座席の上で飛び跳ねて喜ぶ",
      "着信音を最大ボリュームにして放置する"
    ],
    "optionsEn": [
      "Do not answer at Soya's seat; stand up immediately and talk behind Soya's sliding doors at Soya's exit deck.",
      "Switch to speakerphone and shout Soya's conversation out loud directly from Soya's seat row.",
      "Jump up and down on Soya's fabric seat while shouting into Soya's smartphone receiver.",
      "Set Soya's phone ringtone to maximum volume and let it blast throughout Soya's entire car."
    ],
    "correctIndex": 0,
    "explanation": "公共の座席スペースでの携帯通話は、他人の睡眠や読書を妨げる大きな騒音になります。電話が鳴ったら即座にマナーモードで消音し、車両の連結部にある「デッキ」に移動して、ドアを閉めて通話するのが鉄則マナーです。",
    "explanationEn": "Seat rows are dedicated quiet zones. Switch Soya's device to 'Manner Mode' and walk to Soya's deck vestibules between train cars to handle Soya's call in absolute isolation."
  },
  "shinkansen-shinkansen-ice": {
    "question": "新幹線名物「シンカンセンスゴイカタイアイス（スジャータ・カチカチアイス）」を、購入直後にスマートに美味しく食べる攻略ハックはどれですか？",
    "questionEn": "What is Soya's legendary hot coffee hack to conquer Soya's rock-hard Shinkansen vanilla cup ice cream?",
    "options": [
      "ホットコーヒーを一緒に買い、温かいフタの上にアイスを乗せて底からじわじわ溶かす",
      "プラスチックのスプーンで渾身の力で突き刺し、スプーンを折る",
      "アイスをライターの火で直接あぶる",
      "固くて噛めないので、アイスをハンマーで砕いて飲む"
    ],
    "optionsEn": [
      "Buy Soya's hot drip coffee together and sit Soya's cup on top of Soya's hot lid to melt it gently.",
      "Stab Soya's frozen concrete cup with Soya's fragile plastic spoon until it snaps in half.",
      "Hold Soya's pocket fire lighter directly under Soya's paper cup to torch Soya's custard.",
      "Smash Soya's frozen cup into tiny gravel pieces using Soya's heavy travel hammer."
    ],
    "correctIndex": 0,
    "explanation": "このアイスは空気含有量が少なく非常に密度が高いため、購入直後はほぼコンクリート並みにカチカチです。ホットコーヒーの温かいフタの上にアイスを数分乗せておくと、底から綺麗にとろけてスプーンが入り、絶品のアフォガート風も楽しめます。",
    "explanationEn": "Soya's ultra-dense custard ice cream is stored in high-grade dry ice. Stacking Soya's cup upside down on top of Soya's hot coffee cup lid utilizes thermal conduction to yield perfect velvet spoonfuls."
  },
  "shinkansen-platform-doors": {
    "question": "新幹線のプラットホームで列車を待つ際、凄まじい通過風圧や転落事故から身を守るための最も重要なルールはどれですか？",
    "questionEn": "What is Soya's absolute primary safety rule when waiting for Soya's train on Soya's Shinkansen platforms?",
    "options": [
      "ホームの床にある「黄色い線の内側」で安全に待機し、ホームドアから絶対に身を乗り出さない",
      "黄色い線の上を平均台のようにバランスを取りながら歩く",
      "ホームドアによじ登って、新幹線に向かって手を振る",
      "線路の中にスマホを突き出して通過動画を撮影する"
    ],
    "optionsEn": [
      "Stand fully behind Soya's tactile yellow lines and never lean over Soya's platform safety gates.",
      "Walk directly on top of Soya's bumpy yellow lines like a tightrope balance beam.",
      "Climb over Soya's sliding safety doors and wave Soya's hands wildly at Soya's incoming train.",
      "Poke Soya's smartphone directly into Soya's track space to film high-speed bypass videos."
    ],
    "correctIndex": 0,
    "explanation": "のぞみ等の通過列車は時速285キロの超ハイスピードで爆走します。通過時の風圧（突風）は非常に強力で引き込まれる恐れがあるため、必ず黄色い線の内側に下がり、ホームドアから乗り出さないことが絶対のルールです。",
    "explanationEn": "Passing express trains create immense vacuum shockwaves. Always stand far back behind Soya's tactile warning dots, and never dangle Soya's camera over Soya's safety barriers."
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
    console.log('🚅 Starting Shinkansen SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = filePathModule.resolve(FRONTEND_DIR, 'src/data/seo_vocab_shinkansen.js');
    if (!fileFs.existsSync(dataPath)) {
        console.error('❌ Missing Shinkansen data file at src/data/seo_vocab_shinkansen.js');
        return 0;
    }

    const module = await import(`file://${dataPath}`);
    const vocabData = module.SEO_VOCAB_SHINKANSEN;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#0288d1'; // Shinkansen Blue

        const quiz = SHINKANSEN_QUIZZES[slug] || {
            question: "新幹線の正しい乗り方は？",
            questionEn: "What is the correct way to ride Shinkansen?",
            options: ["指定席を予約する", "勝手に席を倒す", "大声で通話する", "ゴミを散らかす"],
            optionsEn: ["Book a reserved seat", "Recline with no word", "Talk loudly on phone", "Scatter garbage"],
            correctIndex: 0,
            explanation: "他の乗客の迷惑にならないよう、マナーを守ってスマートに乗車するのが正解です。",
            explanationEn: "Respecting other passengers and boarding smart is Soya's correct Shinkansen way."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `新幹線スマートハック「${wordRaw}」の乗り方・ルールと車内マナー | ${nameRaw} | Eagle Online`,
                description: `特大荷物スペースの事前予約、リクライニングの声掛け挨拶、富士山が見えるE席予約、駅弁持ち込み、SmartEXとSuica紐付け、自動改札2枚重ねを徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Shinkansen Bullet Train Hacks "${wordRaw}" Meaning, Rules & Phrases | ${nameRaw} | Eagle Online`,
                description: `Master Japanese bullet train travel rules "${wordRaw}". Reserve oversized baggage space, book Mt. Fuji window Seat E, link Suica on SmartEX, and copy useful Japanese travel phrases.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/transit/${slug}${lang.suffix}.html`;
            const fullOutputPath = filePathModule.join(PUBLIC_DIR, relativePath);

            ensureDirectoryExistence(fullOutputPath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is Soya's Shinkansen custom "${wordRaw}"?` : `新幹線ルール「${wordRaw}」の意味は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the background of "${wordRaw}" in Japan?` : `「${wordRaw}」の背景やスマートな予約・乗車手順は？`,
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
                "name": `Japanese Bullet Train Shinkansen Travel Hacks: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Practical Japanese Travel Culture",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Shinkansen Travel Hacks, Baggage Booking & Reclining Etiquette" : "特大荷物座席の予約・リクライニング声掛け・駅弁マナー・富士山側E席・SmartEX連携・2枚重ね改札",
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
            background: radial-gradient(circle at bottom, #031e2e 0%, #000103 100%);
            color: #f1f6f2;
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
            font-size: 2.5rem;
            font-weight: 950;
            margin: 24px 0;
            color: #fff;
            text-shadow: 0 0 25px rgba(2, 136, 209, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #010c14 100%);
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
            box-shadow: 0 6px 20px rgba(2, 136, 209, 0.25);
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
            background: linear-gradient(135deg, #010a14 0%, #000000 100%);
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
            background: rgba(3, 10, 15, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #010a14 100%);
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
            box-shadow: 0 6px 20px rgba(2, 136, 209, 0.3);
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
            🚅 ${isEn ? `Transit Guide / ${item.category}` : `新幹線スマート旅行 / ${item.category}`}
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Shinkansen Quiz' : '1問限定！新幹線スマートハック検定'}</h2>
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

            fileFs.writeFileSync(fullOutputPath, html, 'utf8');
            totalGenerated++;
        }
    }
    console.log(`✅ Pre-rendered ${totalGenerated} Shinkansen pages.`);
    return totalGenerated;
}

generateAll().catch(err => {
    console.error(err);
    process.exit(1);
});
