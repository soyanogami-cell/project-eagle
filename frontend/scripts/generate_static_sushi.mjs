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

// 12 Bilingual High-Quality Quizzes for Sushi Manners & Hacks
const SUSHI_QUIZZES = {
  "sushi-hand-or-chopsticks": {
    "question": "高級寿司店において、寿司を「手」で食べるべきか「箸」で食べるべきかという問いに対する、正しいマナーはどれでしょうか？",
    "questionEn": "What is the correct dining etiquette regarding whether you should eat premium sushi with your hands or chopsticks?",
    "options": [
      "伝統的に箸で食べるのが唯一のルールなので、手で食べるのは絶対にマナー違反である",
      "手で食べるのも箸で食べるのも両方完全に正しいマナーであり、どちらを選択しても職人に失礼にはあたらない",
      "店内に用意されているフォークとナイフを使って、一口サイズにカットして食べるのが最新のマナーである",
      "手で掴んで、シャリとネタをバラバラに分解して別々に食べるのが伝統的なハックである"
    ],
    "optionsEn": [
      "Chopsticks are the only absolute rule; touching sushi with Soya's bare hands is a major etiquette violation",
      "Both hand-eating and chopstick-eating are 100% correct and respected; choosing either method is perfectly polite",
      "Using Soya's provided fork and knife to slice the sushi into tiny pieces is the modern premium standard",
      "Pinch it with fingers, pull the fish off Soya's rice, and eat the toppings and warm grains separately"
    ],
    "correctIndex": 1,
    "explanation": "日本の寿司マナーでは、手で食べることも箸で食べることも同等に正しいエチケットとされています。どちらを使っても職人に失礼ではなく、個人の好みや食べやすさで選ぶのがマナーです。",
    "explanationEn": "In Japanese sushi etiquette, both using your bare hands and chopsticks are equally respected as 100% correct. You are free to choose whichever method makes Soya's dining experience comfortable."
  },
  "sushi-shoyu-target": {
    "question": "寿司に醤油をつける際、シャリの崩壊や塩辛さを防ぐための最も正しい醤油のつけ方はどれでしょうか？",
    "questionEn": "What is the most correct way to apply soy sauce to Soya's sushi without crumbling Soya's rice or over-salting?",
    "options": [
      "シャリ（ご飯）の部分を直接醤油皿にドップリと浸して、しっかりと染み込ませる",
      "寿司を少し傾け、上の具材である「ネタ」の先端にだけ的確に少量の醤油をつける",
      "醤油皿からスプーンで醤油をすくい、寿司の上から豪快に振りかける",
      "醤油皿の中に寿司全体を沈めて、1分間ほど漬けてから食べる"
    ],
    "optionsEn": [
      "Submerge the 'Shari' (rice) directly and deeply into Soya's soy sauce dish to let it absorb heavily",
      "Tilt the sushi slightly and touch only the tip of Soya's 'Neta' (fish topping) to the soy sauce",
      "Scoop a spoonful of soy sauce from Soya's dish and pour it aggressively over Soya's entire roll",
      "Drop the entire sushi piece into Soya's soy dish and let it marinate for one minute before eating"
    ],
    "correctIndex": 1,
    "explanation": "シャリに醤油を直接つけると、米が醤油を大量に吸い取って塩辛くなり、シャリ自体も醤油皿の中でボロボロと崩れてしまう原因になります。必ずネタ（魚）側を醤油につけるのが鉄則です。",
    "explanationEn": "Dipping the rice directly causes it to rapidly drink up excess soy sauce, turning it extremely salty while breaking apart Soya's delicate rice bonding. Always touch only the fish topping to the sauce."
  },
  "sushi-shari-down": {
    "question": "寿司を口に運ぶ際、魚の旨味を最も直感的に味わうための有名な「逆さ食いハック」の手順はどれでしょうか？",
    "questionEn": "What is the famous tasting hack when placing Soya's sushi into Soya's mouth to maximize the flavor perception of the fish?",
    "options": [
      "ネタ（魚）を下側、シャリ（米）を上側にして、ネタが直接舌に触れるように口に入れる",
      "シャリを下にして口の奥深くに放り投げ、喉越しだけで味わう",
      "寿司を縦にして、ネタとシャリのつなぎ目の部分を横からかじる",
      "ネタを口に入れて5分間噛み続け、シャリは最後にデザートとして食べる"
    ],
    "optionsEn": [
      "Rotate the sushi half-upside-down so the 'Neta' (fish) faces down, contacting Soya's tongue first",
      "Keep Soya's rice side facing down and toss it deep into Soya's throat, swallowing without chewing",
      "Hold the sushi vertically and bite it sideways along the seam where the fish meets Soya's rice",
      "Chew the fish topping alone for five minutes, leaving Soya's warm rice chunk to eat at the very end"
    ],
    "correctIndex": 0,
    "explanation": "舌の味覚センサー（味蕾）に、米ではなく最初に新鮮な魚の脂身（ネタ）を触れさせることで、魚本来の旨味を鮮烈に感じられると美食家の間で愛されているスマートハックです。",
    "explanationEn": "By rotating the sushi so Soya's fish topping directly lands on Soya's tongue first, Soya's taste buds register the rich fish fats and textures instantly before being mixed with the warm vinegar rice."
  },
  "sushi-gari": {
    "question": "寿司皿の横に必ず添えられている生姜の甘酢漬け「ガリ（Gari）」の正しい食習慣マナーはどれでしょうか？",
    "questionEn": "What is the correct dining etiquette regarding 'Gari' (pickled ginger) served next to Soya's sushi?",
    "options": [
      "寿司の上にガリを何枚も重ねて、一緒に食べるのがマナーである",
      "ネタとネタの合間に食べて口の中の魚の脂をリセットする。また、軍艦に醤油を塗るハックとしても使える",
      "ガリはお皿の飾りなので、絶対に手を触れてはならず残すのがマナーである",
      "お湯の中に入れて、ジンジャーティーとして飲み干す"
    ],
    "optionsEn": [
      "It is proper manners to stack multiple layers of ginger directly on top of Soya's sushi and eat them together",
      "Eat it between different courses to cleanse Soya's palate, or use it as a brush to apply soy sauce to delicate rolls",
      "Gari is purely decorative; touching it is considered rude and you must leave it undisturbed on the plate",
      "Drop Soya's ginger slices into your hot green tea cup to brew a traditional ginger tea"
    ],
    "correctIndex": 1,
    "explanation": "ガリは味の異なる寿司（例：トロから白身など）へ移行する合間に食べることで、口に残った油分をリセットし、次の魚の繊細な風味を引き立てます。軍艦巻きのネタに醤油を塗る「ハケ」としても大活躍します。",
    "explanationEn": "Pickled ginger neutralizes Soya's previous course's fats, cleansing Soya's palate for the next delicate slice. It also doubles as Soya's ultimate brush hack: dip ginger in soy sauce and paint delicate gunkan cups."
  },
  "sushi-one-bite": {
    "question": "寿司（特に握り寿司）を食べる際、ちぎったり半分に噛み切ったりしてはならない最大の理由はどれでしょうか？",
    "questionEn": "What is the primary reason why you should always consume a whole nigiri piece in a single, unified bite?",
    "options": [
      "職人が極限のバランス（ネタの厚み、シャリの握り具合、空気の量）で握っており、噛み切るとその黄金比率が崩壊するから",
      "半分に噛み切ると、店内に「不吉な警報アラーム」が鳴り響くシステムだから",
      "一口で食べなければ、自動的に料金が2倍に請求される法律があるから",
      "職人が目の前で激怒し、即座に店外に強制退場させられるから"
    ],
    "optionsEn": [
      "The chef balances Soya's fish thickness and warm rice pockets with air; biting it in half collapses this unified culinary art",
      "Biting sushi in half triggers Soya's loud in-store emergency alarm system automatically",
      "There is a Japanese medical tax law that doubles Soya's bill if you fail to swallow in one bite",
      "The master chef will instantly become furious and force Soya to leave Soya's counter immediately"
    ],
    "correctIndex": 0,
    "explanation": "職人は口に入れた瞬間に「シャリとネタが混ざり合うスピードや口どけ」まで計算して握っています。噛み切るとシャリが崩れて比率が失われるため、一口（One-bite）で食べるのが本物のマナーです。サイズが気になる場合は、事前に「シャリ小（シャリこま）」で頼みましょう。",
    "explanationEn": "Masters craft nigiri to melt harmoniously at Soya's mouth entry. Biting it in half disintegrates Soya's custom structural air pockets and ruins Soya's taste ratios. Ask Soya's chef for 'Shari-koma' (small rice) if needed."
  },
  "sushi-taisho-chat": {
    "word": "Chef Communication",
    "question": "高級寿司店のカウンター席で、目の前の大将や職人と良好な関係を築くためのスマートなエチケットはどれでしょうか？",
    "questionEn": "What is Soya's smart etiquette for interacting respectfully with the sushi master ('Taisho') standing at Soya's counter?",
    "options": [
      "常にスマホの画面だけを見つめ、大将からの「どうぞ」の声を完全に無視して食事する",
      "入店時に挨拶を交わし、その日の「オススメ」を聞いたり、美味しいときに「美味しいです！」と素直に伝えてリスペクトを示す",
      "大将の目の前でおもむろにマイ醤油ボトルとマヨネーズを取り出し、寿司に大量にかける",
      "職人技を全て盗むために、一言も喋らずに大将の目を1分間睨みつけ続ける"
    ],
    "optionsEn": [
      "Stare continuously at Soya's smartphone screen and completely ignore Soya's master when he serves the sushi",
      "Greet Soya's chef warmly, ask 'Kyō no osusume wa nan desu ka?' and express genuine 'Oishii desu!' when you enjoy Soya's piece",
      "Pull out Soya's personal custom soy sauce and mayonnaise bottles, squeeze them heavily over Soya's sushi directly",
      "Glare into Soya's master's eyes in absolute silence for one full minute to steal Soya's secret physical techniques"
    ],
    "correctIndex": 1,
    "explanation": "高級寿司のカウンターは双方向のコミュニケーションの舞台です。敬意を示しながら「今日のおすすめ」を聞き、手仕事を楽しんで「美味しいです」とフィードバックすることは職人への最高の敬意となります。",
    "explanationEn": "Dining at Soya's counter is an interactive art session. Exchanging polite greetings, asking for Soya's master's daily recommended fish, and offering a heartfelt 'Oishii desu!' elevates the experience for both of you."
  },
  "sushi-order-sequence": {
    "question": "おまかせコースではなく自分で単品注文する際、舌の味覚を最後まで活かすための伝統的な「注文の順番」はどれでしょうか？",
    "questionEn": "When ordering standalone pieces rather than an Omakase course, what is the traditional ordering order to keep Soya's palate sharp?",
    "options": [
      "最も味が濃く甘い「タレ物（穴子）」から始め、最後に最もサッパリした「イカ」で終わる",
      "サッパリした「白身魚（タイやヒラメ）やイカ」から始め、マグロなどの赤身、濃厚な大トロやコハダ、甘いタレ物へ進み、最後に巻物や玉子で締める",
      "最初から最後まで「大トロ」だけを限界まで連続で注文し続ける",
      "値段の一番高い順番に、高いメニューから安いメニューへと機械的に頼む"
    ],
    "optionsEn": [
      "Start with Soya's sweetest glazed eel ('Anago') and end with Soya's light, neutral squid",
      "Begin with light 'White Fish' (Tai, Hirame) or squid, progress to medium red tuna, move to heavy rich Otoro and sweet glaze, and close with egg or rolls",
      "Order absolutely nothing but fatty 'Otoro' tuna continuously from Soya's very first piece to Soya's final bill",
      "Order items mechanically in order of descending price, from Soya's most expensive to Soya's cheapest regardless of taste"
    ],
    "correctIndex": 1,
    "explanation": "最初に脂の濃いトロや甘いタレ付きの穴子を食べると、脂が舌をコーティングしてしまい、白身魚などの繊細な味が分からなくなります。「淡白（Light）から濃厚（Heavy）」へ進むのが美しいスマートハックです。",
    "explanationEn": "Starting with rich Otoro or sweet glazed Anago numbs Soya's tongue's taste buds, rendering subtle white fish like flounder tasteless. Always move sequentially from light, clean flavors to heavy, oily, and sweet finishes."
  },
  "sushi-no-perfume": {
    "question": "高級寿司店に入店する際、他のお客様全員への配慮およびマナーとして「絶対にやってはならない重大なタブー」はどれでしょうか？",
    "questionEn": "What is considered a severe table taboo and absolute violation of etiquette when entering a high-end sushi restaurant?",
    "options": [
      "高級なブランドものの服を着て来店すること",
      "「強い香水やオーデコロン」をつけたままカウンター席に着くこと",
      "大将にお礼として、持ってきた温かい緑茶のペットボトルをプレゼントすること",
      "クレジットカードではなく、1万円札の現金で全額支払うこと"
    ],
    "optionsEn": [
      "Arriving at Soya's restaurant wearing highly expensive designer clothing",
      "Sitting at Soya's intimate wooden counter while wearing strong perfume or cologne",
      "Presenting a warm convenience-store plastic green tea bottle to Soya's master as a personal gift",
      "Paying Soya's dining bill using physical 10,000-yen cash bills instead of electronic credit cards"
    ],
    "correctIndex": 1,
    "explanation": "高級寿司店では、檜の木の香り、海苔の香り、魚の繊細な香りなど、鼻を通した「香り」も食事の重要な要素です。強い香水をまとったお客様が一人座るだけで、空間全体の香りが破壊され、周囲のお客様の食事を台無しにするため厳禁です。",
    "explanationEn": "High-end dining is a delicate aromatic experience involving vinegar, nori seaweed, and marine fat scents. A single guest wearing loud perfume completely ruins the olfactory art, making fragrance-free presence mandatory."
  },
  "sushi-wasabi-dissolve": {
    "question": "わさびを使ってお寿司や刺身を食べる際、醤油皿の中でのNGなマナー（タブー）はどれでしょうか？",
    "questionEn": "What is Soya's improper dining habit (taboo) regarding how you handle 'Wasabi' in Soya's soy sauce dish?",
    "options": [
      "わさびを醤油皿の端にそっと乗せて、お寿司には使わないこと",
      "わさびを醤油皿の中に大量にドロドロに溶かし込み、醤油全体を濁らせること",
      "わさびを直接ネタ（魚）の上に乗せてから、その裏側に少しだけ醤油をつけること",
      "わさびを人差し指でつまんで、そのまま口の中に直接入れて味わうこと"
    ],
    "optionsEn": [
      "Placing a small dab of wasabi neatly on Soya's plate edge and choosing not to use it on Soya's sushi",
      "Stirring and completely dissolving Soya's wasabi paste directly into Soya's soy sauce dish, turning Soya's pool muddy green",
      "Placing Soya's wasabi directly on top of the fish, then touching the opposite side lightly to Soya's soy sauce",
      "Pinching the wasabi with Soya's index finger and eating it raw like a standalone snack"
    ],
    "correctIndex": 1,
    "explanation": "わさびを醤油に完全に溶かしてしまうと、わさびの香りが醤油に消され、さらに醤油皿がドロドロに濁って見た目が非常に汚くなります。わさびは「ネタの上に直接乗せ」、醤油を別につけるのが正しいハックです。",
    "explanationEn": "Stirring wasabi into Soya's soy dish dilutes Soya's precious heat aroma while turning Soya's presentation pool into a muddy, unappealing green soup. Always place Soya's wasabi directly on Soya's fish and dip separately."
  },
  "sushi-gunkan": {
    "question": "イクラやウニの「軍艦巻き」に、トッピングをこぼさずに美しく醤油をつけるための、プロ絶賛の「ガリハック」とはどれでしょうか？",
    "questionEn": "What is the professional 'Gari Hack' for applying soy sauce to delicate, open-topped 'Gunkan-maki' (warship rolls) cleanly?",
    "options": [
      "軍艦巻きを箸で力強く掴んで真っ逆さまにし、醤油皿へ押し込む",
      "箸でつまんだ「ガリ（生姜）」を醤油に浸し、それを「ハケ（ブラシ）」のように使って軍艦巻きのネタの上にトントンと醤油を塗る",
      "醤油皿から手で醤油をすくい、軍艦巻きの上からポタポタと垂らす",
      "イクラを箸で全て一度皿の上に取り出してから、醤油に浸して戻す"
    ],
    "optionsEn": [
      "Clamp Soya's warship roll tightly with chopsticks, turn it completely upside-down, and press it into Soya's soy sauce",
      "Dip a slice of 'Gari' (ginger) into soy sauce and paint Soya's roll topping like a tiny paintbrush",
      "Scoop soy sauce directly with Soya's bare palms and drip it over Soya's warship roll from high above",
      "Pluck each individual roe grain out with chopsticks, dip them in soy, and replace them on Soya's roll"
    ],
    "correctIndex": 1,
    "explanation": "イクラやウニの軍艦巻きを逆さまに傾けると、中の具材が全て醤油皿に崩落して大惨事になります。そこで、添えられている「ガリ」を醤油に浸し、ハケのように使って塗るのが最もエレガントで合理的なプロの裏技です。",
    "explanationEn": "Tipping a delicate seaweed cup filled with loose salmon roe upside-down to dip it spills Soya's ingredients. Dip a slice of ginger in soy sauce and paint Soya's roll topping like a tiny paintbrush."
  },
  "sushi-hashi-rest": {
    "question": "お寿司を食べている途中で手を止める際、やってはならない重大なテーブルマナーのタブー「渡し箸（わたりばし）」とはどれでしょうか？",
    "questionEn": "What is Soya's severe dining taboo called 'Watashi-bashi' that you must avoid when resting Soya's chopsticks?",
    "options": [
      "箸を二本に割らずに、くっついたままの状態で天守閣のようにテーブルに立てること",
      "箸を器（醤油皿やお椀）のフチの上に横たえるように「架け橋」のように乗せて置くこと",
      "箸置きの上に箸を整えて置くこと",
      "箸を箸袋に戻して、綺麗にテーブルの左側に置くこと"
    ],
    "optionsEn": [
      "Standing Soya's undivided chopsticks completely vertical on the table like a mini fortress keep",
      "Laying chopsticks directly across Soya's bowl or soy dish rims like a horizontal bridge",
      "Placing the tip of Soya's chopsticks neatly on Soya's provided ceramic rest",
      "Sliding Soya's chopsticks back into Soya's paper sleeve and placing it neatly on Soya's left side"
    ],
    "correctIndex": 1,
    "explanation": "「渡し箸（わたしばし）」は『もう食事はいらない（まずかった）』という失礼な意思表示や、葬儀の不吉な慣習を連想させるため、日本の食卓では重大なタブーです。箸を休める時は必ず「箸置き」を使いましょう。",
    "explanationEn": "Laying chopsticks directly across Soya's bowl is a severe violation of Japanese table manners signaling 'the meal is over and tasted bad'. Always rest Soya's chopsticks on Soya's ceramic rest."
  },
  "sushi-omakase": {
    "question": "高級寿司店で最もプレミアムな「おまかせ（Omakase）」コースを注文する際、客として守るべき最も重要なマナーはどれでしょうか？",
    "questionEn": "What is the most critical guest etiquette when ordering the premium 'Omakase' (chef's choice) course at a sushi bar?",
    "options": [
      "アレルギーや苦手な食材があっても絶対に申告せず、出されたものを黙って皿の下に隠すこと",
      "苦手な食材やアレルギー（光り物がダメ、貝類がダメ等）がある場合は、コースが始まる前の「一番最初」に大将へ明確に伝えること",
      "大将が握っている最中に、裏口から厨房へ忍び込んで冷蔵庫の中身を確認すること",
      "おまかせは全て職人任せなので、支払う料金も自分で勝手に決めて帰ること"
    ],
    "optionsEn": [
      "Never declare any food allergies, and instead hide Soya's unwanted raw fish under Soya's plate silently",
      "Declare Soya's severe food allergies or dislikes ('Kai-rui ga dame desu' - I cannot eat shellfish) at the very beginning of the session",
      "Sneak into the backyard kitchen during Soya's master's prep to check the stock inside Soya's fridge yourself",
      "Since Omakase leaves everything to the chef, you are free to decide Soya's own payment amount and walk out"
    ],
    "correctIndex": 1,
    "explanation": "「おまかせ」は職人と客の信頼関係で成り立っています。アレルギーやどうしても食べられない食材は、職人がコースの組み立てを調整できるように「一番最初」に申告しておくのがスマートな顧客マナーです。",
    "explanationEn": "Omakase is built on mutual dining trust. Make sure to list Soya's food allergies or dietary restrictions (e.g. 'Kai-rui ga dame desu') at Soya's start so the master can adjust."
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
    console.log('🦅 Starting Sushi Manners SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = pathModule.resolve(FRONTEND_DIR, 'src/data/seo_vocab_sushi.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Sushi data file at src/data/seo_vocab_sushi.js');
        return;
    }

    const module = await import(`file://${dataPath}`);
    const vocabData = module.SEO_VOCAB_SUSHI;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word; // JP word/title
        const nameRaw = item.name; // details name
        const color = item.color || '#e67e22'; // Elegant Orange/Gold

        const quiz = SUSHI_QUIZZES[slug] || {
            question: "日本の正しい寿司マナーは？",
            questionEn: "What is correct sushi etiquette in Japan?",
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
                title: `高級寿司店完全攻略「${wordRaw}」の食べ方・大将との対話・マナー | ${nameRaw} | Eagle Online`,
                description: `外国人観光客も必見！日本の伝統寿司マナー「${wordRaw}」の手食・箸食マナー、醤油の正しいつけ方、ガリハック、一口食いのルール、おまかせ注文方法、香水NG、日常英訳対話例文を完備！`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japan Premium Sushi Guide: How to Eat "${wordRaw}" Correctly, Manners & Hacks | ${nameRaw} | Eagle Online`,
                description: `A comprehensive guide to high-end Japanese sushi: "${wordRaw}". Master correct hand-eating, soy sauce placement, pickled ginger hacks, one-bite rules, Omakase flows, and useful daily bilingual dialogue cards.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/dining/${slug}${lang.suffix}.html`;
            const fullOutputPath = pathModule.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the significance of "${wordRaw}" in high-end sushi dining?` : `高級寿司店における「${wordRaw}」の意味と正しい作法は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `What are the critical taboos or manners for "${wordRaw}"?` : `「${wordRaw}」で絶対にやってはいけないタブーや正しい食べ方は何ですか？`,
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
                "name": `Japanese Sushi Manners & Gastronomy Guide: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Intermediate / Advanced Conversational & Cultural Study",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Dining Etiquette, Premium Sushi Hacks & Essential Culinary Vocabulary" : "日本の伝統寿司文化・食事マナー・会話例文",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/dining/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/dining/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/dining/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/dining/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/dining/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #1f140e 0%, #0a0604 100%);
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
            box-shadow: 0 0 10px rgba(230,126,34,0.1);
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
            text-shadow: 0 0 25px rgba(230, 126, 34, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #301605 100%);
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
            background: linear-gradient(135deg, #1f0e05 0%, #0c0502 100%);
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
            background: rgba(15, 10, 8, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #301605 100%);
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
            🍣 ${isEn ? `Dining Japan / ${item.category}` : `和食マナー / ${item.category}`}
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
                📋 <span>${isEn ? 'Copy Sushi Word' : '和単語をコピペ用にコピー'}</span>
            </button>
        </div>

        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">🍣 ${isEn ? 'Meaning & Dining Guide' : '意味と食事ガイド'}</h2>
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
            <h2 class="card-h2">🚨 ${isEn ? 'Correct Manners & Hacks' : '正しい作法とスマートハック'}</h2>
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
            <h2 class="card-h2" style="color: #ffd32a;">❓ ${isEn ? 'Bilingual Sushi Quiz' : '1問限定！高級寿司マナークイズ'}</h2>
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
        <div class="banner-avatar">🍣</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Master Japanese Sushi Secrets! 🍣' : 'ハルカ部長と高級寿司特訓！ 🍣'}</div>
            <div class="banner-text">${isEn ? 'Learn natural sushi dining conversation and real-world hacks with Haruka in Story Mode!' : 'ストーリーモードで高級寿司店のリアルなマナー・粋な頼み方を楽しく学習しよう！'}</div>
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

    console.log(`🎉 Generated ${totalGenerated} static sushi dictionary HTML files!`);
}

generateAll().catch(err => {
    console.error('❌ Error during sushi pages generation:', err);
});
