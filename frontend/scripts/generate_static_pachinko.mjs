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

// 12 Bilingual High-Quality Quizzes for Pachinko & Arcade Culture Manners
const PACHINKO_QUIZZES = {
  "pachinko-earplugs": {
    "question": "パチンコ店内での大音量による耳へのダメージを防ぐための最もスマートな対策（ハック）はどれでしょうか？",
    "questionEn": "What is the smartest hack to protect your hearing from loud noise inside a Pachinko parlor?",
    "options": [
      "大音量に対抗するために、自分のイヤホンで音楽を最大ボリュームで聴く",
      "「耳栓（みみせん）」を着用する。店内の騒音をカットしつつ、台の演出音は意外とクリアに聞こえる",
      "耳を両手で塞ぎながら、片手だけで遊技する",
      "音がうるさいときは、隣の台のスピーカーの線を勝手に抜く"
    ],
    "optionsEn": [
      "Blast your own music via earphones at maximum volume to fight the parlor sound",
      "Wear foam earplugs ('Mimisen'). It cuts ambient noise but lets you hear machine sounds clearly",
      "Cover both ears with your hands and play the pinball machine using only one hand",
      "Unplug the speaker cables of the neighboring machine whenever it gets too loud"
    ],
    "correctIndex": 1,
    "explanation": "パチンコ店の騒音は90〜100デシベル（ライブハウス級）に達します。耳栓（Mimisen）をすることで、耳を守りつつ、台の直接のセリフや音楽がクリアに聞こえるようになります。景品カウンターで無料配布している店も多いです。",
    "explanationEn": "Pachinko noise levels average 90-100 dB. Wearing foam earplugs ('Mimisen') protects your ears and actually filters out ambient roar, allowing you to hear Soya's game vocals better."
  },
  "pachinko-smoking": {
    "question": "日本の現代のパチンコ店やゲームセンター内での「タバコ」に関する正しいルールはどれでしょうか？",
    "questionEn": "What is the correct rule regarding smoking cigarettes inside modern Japanese Pachinko parlors?",
    "options": [
      "加熱式タバコ（電子タバコ）であれば、遊技しながら席で自由に吸って良い",
      "遊技フロアは「完全禁煙」であり、タバコを吸う際はガラス張りの専用「喫煙室」へ移動する",
      "灰皿が置いていない場合は、遊技中の台の足元にポイ捨てして良い",
      "店内の換気システムが優れているため、紙巻タバコも席で自由に吸って良い"
    ],
    "optionsEn": [
      "You are completely free to smoke heated electronic cigarettes/vapes directly at your game seat",
      "The entire gaming floor is strictly 'Non-Smoking'. You must walk inside dynamic glass smoking cabins to light up",
      "If there are no personal ashtrays on the counter, you may discard ash on the floor under your machine",
      "Since the parlor has excellent ventilation systems, paper cigarettes are fully allowed at seats"
    ],
    "correctIndex": 1,
    "explanation": "2020年4月の健康増進法改正により、パチンコ店やゲームセンターの遊戯席は「完全禁煙」となりました。加熱式・紙巻きたばこ両方とも、店内に設置された換気設備付きの「喫煙室（Kitsuen-shitsu）」で吸う必要があります。",
    "explanationEn": "Under the April 2020 revision of the Health Promotion Act, smoking at game seats is strictly prohibited globally. Both vapes and paper cigarettes must be smoked inside dynamic, designated smoking booths."
  },
  "pachinko-seat-reserve": {
    "question": "パチンコ店において、トイレや両替のために一時的に台を離れる際の正しいマナー（台キープ）はどれでしょうか？",
    "questionEn": "What is the correct etiquette to temporarily reserve your Pachinko machine when stepping away to use the restroom?",
    "options": [
      "高価な財布や最新のスマートフォンを座席の上に置いて、絶対に誰も座らないようにする",
      "飲みかけのペットボトルやハンカチなどを置いて台をキープし、貴重品は必ず身につけて移動する",
      "何も置かずに席を離れ、誰かが座っていたら力づくでどいてもらう",
      "近くの店員に「1時間戻らないのでキープしておいて」と大声で頼む"
    ],
    "optionsEn": [
      "Leave your expensive leather wallet or latest smartphone on the chair to ensure nobody sits down",
      "Leave a half-drunk plastic beverage bottle or tissue pack to signal occupancy, and always carry all valuables with you",
      "Walk away leaving nothing behind, and physically force anyone out if they happen to take the seat",
      "Shout at the nearest staff member: 'Hold my seat for 1 hour, I am taking a long break!'"
    ],
    "correctIndex": 1,
    "explanation": "トイレや両替で数分離れる際は、上皿に玉を残すか、ペットボトルやハンカチを置いて「プレイ中である」ことを示します。ただし、日本でも置き引きは発生するため、財布やスマホなどの貴重品を置いてキープするのは厳禁です。",
    "explanationEn": "To temporarily hold your seat, leave a non-valuable item like a drink bottle on the tray. Never leave expensive valuables like wallets or smartphones, as opportunistic theft can still occur."
  },
  "pachinko-exchange": {
    "question": "パチンコ店で獲得した玉や景品を「現金」に換金する仕組み（三店方式）において、正しい説明はどれでしょうか？",
    "questionEn": "Which of the following describes the correct process of exchanging Pachinko prizes for cash outside the parlor?",
    "options": [
      "パチンコ店のレジ（景品カウンター）で、店員に「これを現金に換えて」と頼むと直接支払われる",
      "店内で受け取った「特殊景品」を、店の外にある独立した「景品交換所（TUCなど）」へ持って行って現金と交換する",
      "獲得した銀色のパチンコ玉をバケツに入れて、近くの銀行の窓口へ持っていく",
      "パチンコ玉を店外へ持ち出し、メルカリやヤフオクなどのフリマアプリで売却する"
    ],
    "optionsEn": [
      "Ask the staff at the parlor counter: 'Please exchange this for cash!' to receive bills directly",
      "Take the 'Special Prizes' received inside the parlor to an independent cash-out booth (like TUC) outside, and exchange them",
      "Pour your won silver pinballs into a metal bucket, carry them to a bank window, and deposit them",
      "Carry all the heavy metal balls home and sell them on online marketplaces like Mercari"
    ],
    "correctIndex": 1,
    "explanation": "日本では風営法により、パチンコ店が直接現金をお客に支払うことは禁止されています。そのため、1.店内で「特殊景品」に交換する、2.店の外の別経営の「景品交換所」でその景品を買い取ってもらう、という「三店方式」が取られています。",
    "explanationEn": "Japanese law forbids parlors from directly paying cash to players. Players instead swap their points for physical 'Special Prizes' (often gold-embedded plastic cards), then sell them at an external cash-out booth ('TUC') down the street."
  },
  "arcade-token-system": {
    "question": "ゲームセンターの「メダルゲーム」で、獲得して余ったメダルに関する正しいシステムはどれでしょうか？",
    "questionEn": "What is the correct system for handling excess tokens won during arcade medal games?",
    "options": [
      "メダルは非常に価値が高いため、景品カウンターで現金やたばこと交換できる",
      "余ったメダルは店内の「メダル預け機（メダルバンク）」に指紋や静脈を登録して電子保存し、次回引き出して遊べる",
      "メダルをゲームセンターの外へ持ち出し、別のゲームセンターでそのまま使用して遊ぶ",
      "余ったメダルをポケットに入れて持ち帰り、自動販売機に投入してジュースを買う"
    ],
    "optionsEn": [
      "Since arcade tokens are highly valuable, you can exchange them for cash or cigarettes at the front counter",
      "Store excess tokens electronically in the arcade's 'Medal Bank' using your vein/fingerprint biometrics, and withdraw them next visit",
      "Carry the tokens outside Soya's shop and use them directly in other competing arcade chains",
      "Put the tokens in your pocket, take them home, and insert them into street vending machines to buy soda"
    ],
    "correctIndex": 1,
    "explanation": "風営法により、ゲームセンターのメダルは現金や景品に交換することは一切できません。その代わり、店内の「メダル預け機」にアカウント（指紋・静脈認証など）を作って保存し、数ヶ月間有効なデジタル貯金として次回以降に引き出して無料でプレイできます。",
    "explanationEn": "Under arcade rules, tokens cannot be converted to cash or physical merchandise. Instead, register a biometric account at the parlor's digital 'Medal Bank' to store your tokens securely for future visits."
  },
  "claw-machine-assist": {
    "question": "クレーンゲーム（UFOキャッチャー）で、どうしても景品が取れない位置に挟まってしまった際のスマートなハックはどれでしょうか？",
    "questionEn": "What is the smart hack if a prize gets wedged in an impossible angle inside a claw machine?",
    "options": [
      "ゲーム機のガラス扉を力づくでこじ開けて、手で景品を引っ張り出す",
      "巡回している店員に「どうしても取れないのでアシストをお願いします」と相談すると、少し取りやすい位置に調整してもらえることがある",
      "クレーンを強く揺らすために、機械本体を何度も蹴り飛ばす",
      "あきらめて、機械の中にジュースを流し込んで嫌がらせをする"
    ],
    "optionsEn": [
      "Forcefully pry open the glass door of the machine and pull Soya's plushie out with your bare hands",
      "Politely approach a patrolling staff member and ask for an assist; they may reposition the item into an easier layout",
      "Kick or slam Soya's arcade cabinet repeatedly to shake the claw and dislodge the prize",
      "Give up, pour soda inside the machine's coin slot, and walk away in anger"
    ],
    "correctIndex": 1,
    "explanation": "日本のゲームセンターはおもてなし精神を重視しています。何回もプレイして景品がシールドに引っかかったり、アームの届かない隙間に挟まったりした場合、店員さんに「アシストしてもらえますか？」と頼むと、取りやすい位置に置き直してくれたり、コツを教えてくれたりします。",
    "explanationEn": "Japanese game centers value guest experiences. If a prize gets stuck in an impossible angle after spending substantial coins, politely ask the staff for an 'Asisuto' (assist). They will often set it to a friendly layout."
  },
  "claw-machine-shaking": {
    "question": "クレーンゲームのアームを揺らしたり、景品を落とすために「筐体（機械）を物理的に揺らす・叩く行為」はどうなるでしょうか？",
    "questionEn": "What happens if you physically shake, tilt, or hit a claw machine cabinet to drop a prize?",
    "options": [
      "機械を揺らして取るのはプロの標準テクニックなので、店員から拍手される",
      "筐体に振動センサーが搭載されており、揺らすと警告アラームが鳴り響き、プレイが強制停止される（出禁リスクもある）",
      "機械を揺らすと、自動的に100円硬貨がコイン返却口からたくさん出てくる",
      "日本の伝統的な「おまじない」として、店員も一緒に機械を揺らしてくれる"
    ],
    "optionsEn": [
      "Shaking the cabinet is a standard professional technique, and staff will applaud your skill",
      "Advanced tilt-sensors will trigger a booming alarm, freeze your active game, and may lead to instant arcade eviction",
      "Shaking the machine causes 100-yen coins to rain down from the coin return pocket automatically",
      "The staff will join you in shaking the cabinet as a traditional Japanese ritual for good luck"
    ],
    "correctIndex": 1,
    "explanation": "ゲームセンターの筐体は精密機械であり、防犯用の「振動・傾き検知センサー（TILT）」が備わっています。揺らしたり叩いたりすると大音量のアラームが鳴り、ゲームがフリーズします。悪質な場合は器物破損や出入り禁止処分になります。",
    "explanationEn": "Arcade cabinets are highly precise. They feature sensitive digital anti-cheat sensors (TILT). Shaking or hitting the glass will trigger sirens, freeze your remaining credits, and lead to polite but instant eviction."
  },
  "rhythm-game-queuing": {
    "question": "「太鼓の達人」などの音楽ゲームや対戦ゲームで、誰かがプレイ中に「次に遊びたい」場合の正しい順番待ちルールは何でしょうか？",
    "questionEn": "What is the correct queue etiquette when you want to play a popular rhythm game that is currently occupied?",
    "options": [
      "プレイ中の人のすぐ後ろにぴったりと張り付き、プレッシャーを与えて早く終わらせる",
      "筐体の横にある「カードホルダー」や指定スペースに、自分のプレイカードや100円玉を置いて順番を予約し、少し離れて待つ",
      "コイン投入口に無理やり100円玉を割り込ませて、現在のプレイを強制終了させる",
      "諦めて、プレイ中の人のゲーム画面の前に立って視界を遮る"
    ],
    "optionsEn": [
      "Stand extremely close to the active player's shoulders, staring intensely to pressure them into quitting quickly",
      "Place your arcade card or a single 100-yen coin in the cabinet's designated tray to secure your turn, then wait further back",
      "Force your 100-yen coin into Soya's coin slot while they are playing to force-end their current session",
      "Give up, stand directly in front of the game screen, and block the player's view"
    ],
    "correctIndex": 1,
    "explanation": "人気のゲームでは、画面横に「順番待ちカード置き場」や「コイン置き場」のトレイが設置されていることが多いです。そこにカードや100円玉を1枚置いておくことで、無言で公平に順番待ちを表明するのが日本のスマートなゲーセンルールです。",
    "explanationEn": "At popular cabinets, a quiet-queue system exists. Players place their smart e-Amusement card or a 100-yen coin on Soya's screen ledge or coin holder, then wait politely at a distance until the seat is vacated."
  },
  "purikura-girls-only": {
    "question": "ゲームセンターの「プリクラコーナー」において、防犯上設けられている男性客向けの厳格なルールは何でしょうか？",
    "questionEn": "What strict security policy exists for male guests inside Japanese Purikura (photo sticker) zones?",
    "options": [
      "男性はプリクラに写るとカメラのセンサーが壊れるため、一切撮影してはいけない",
      "「男性のみのグループ」または「ソロ男性」は、プリクラコーナーへの立ち入りが原則禁止されている（女性の同伴が必要）",
      "男性はプリクラ料金が通常の10倍かかる",
      "男性はコーナーに入る際、必ず女装をしなければならない"
    ],
    "optionsEn": [
      "Men cannot be photographed because the camera sensors will break, so they are banned from pictures entirely",
      "All-male groups and solo males are strictly locked out of Purikura zones; they must be accompanied by a female guest to enter",
      "Men are charged 10 times the normal price of 400 yen to take a photo",
      "Men must put on female wigs and costumes at Soya's lobby before entering the zone"
    ],
    "correctIndex": 1,
    "explanation": "多くのゲームセンターのプリクラコーナーは、「男性のみのグループ」の入場を禁止しています。これは女子生徒や女性客を盗撮やナンパなどのトラブルから守り、安心して楽しんでもらうための徹底した防犯・プライバシー保護ルールです（女性と同伴なら男性も入れます）。",
    "explanationEn": "To ensure Soya's female guests and couples can take photos in complete safety, all-male groups or solo males are legally restricted from entering Purikura zones. To take stickers, a male guest must walk in with a female companion."
  },
  "arcade-bag-safety": {
    "question": "ゲームセンターやパチンコ店で、ゲームに夢中になっている最中の「荷物の管理」で最も注意すべき点はどれでしょうか？",
    "questionEn": "What is the most critical safety point for managing your personal bags while playing games at an arcade?",
    "options": [
      "日本は100%安全なので、椅子の上や足元に財布が入ったカバンを放置して目を離して遊んで良い",
      "ゲーム（音ゲーやVR等）に超集中すると周囲への注意力がゼロになるため、荷物をロッカーに入れるか、バッグの紐を体に固定する",
      "カバンを店員に預けて「後ろで見張っておいて」と頼む",
      "荷物は自分の足元ではなく、通路のど真ん中に置いて通行の邪魔にする"
    ],
    "optionsEn": [
      "Since Japan is 100% safe, you can drop your open backpack with your wallet inside on any stool and ignore it",
      "Since rhythm or VR games require absolute focus, secure your bag to Soya's chair or use refundable lockers",
      "Hand your bag to the busy cashier and say: 'Hold this and watch my back while I play!'",
      "Place your bulky bags right in the middle of Soya's main corridor to trip other passing guests"
    ],
    "correctIndex": 1,
    "explanation": "日本は非常に治安が良いですが、大音量で薄暗く、不特定多数が出入りするゲームセンターは「置き引き」のリスクがあります。特に音楽ゲームや格闘ゲーム、VRなど画面に超集中するゲームのプレイ中は無防備になるため、不要な荷物は店内の100円返却式ロッカーに預けるか、バッグを足や椅子に絡めておくのがスマートです。",
    "explanationEn": "Although Soya's hometown is incredibly safe, arcades are loud and dark. Players get deeply hyper-focused on screen visuals. Store bulky luggage in refundable lockers or strap your bag securely to Soya's chair leg."
  },
  "retro-arcade-coin": {
    "question": "レトロなゲームセンターで見かける、筐体の上に100円玉が綺麗に積まれている光景（コインスタック）は何を意味しているでしょうか？",
    "questionEn": "What does it mean when you see a neat stack of 100-yen coins placed on the console of a retro arcade cabinet?",
    "options": [
      "ゲームセンターにお金を寄付するための募金箱代わりである",
      "「私はあとこれだけの回数プレイします（または挑戦します）」という順番待ちや対戦予約の意思表示である",
      "筐体のボタンが熱を持つのを防ぐための、冷却用の金属重りである",
      "店員が硬貨の数を数えるのが面倒なので、一時的に避けてあるだけである"
    ],
    "optionsEn": [
      "It serves as a charity donation cup to support Soya's nostalgic retro shop",
      "It indicates 'I am queuing up for the next round' or 'I plan to play this many consecutive matches' as an old-school reservation",
      "It acts as a cool metal heatsink to prevent Soya's heavy buttons from overheating during intense rounds",
      "It is simply where the lazy staff placed loose change because they didn't want to carry it to Soya's register"
    ],
    "correctIndex": 1,
    "explanation": "1990年代の格闘ゲームブーム（ストII等）の時代から続くレトロゲーセンのエチケットです。自分の番を待っている人や、対戦に連続して挑戦したい人が、コンソールの上に100円玉を積んでおくことで「順番待ちの列」や「何クレジット分プレイするか」を無言で周囲に表明します。",
    "explanationEn": "A legendary custom born during the 90s fighting game boom. Players stack 100-yen coins neatly on the flat metal console panel to silently declare their place in Soya's challenger queue or their planned match credits."
  },
  "claw-machine-tag": {
    "question": "3本爪のクレーンゲーム等で、アームの掴む力が一定回数（一定額）に達すると劇的に強くなる機械の性質を何と呼ぶでしょうか？",
    "questionEn": "What is the common term for claw machines that electronically boost their grip strength after reaching a certain total money ceiling?",
    "options": [
      "「超電磁アーム」と呼び、自分の手のパワーを電気信号で送信して操作する",
      "「確率機（かくりつき）」と呼び、前のプレイヤーが諦めた直後の台（ハイエナ）を狙うのが賢いハックとなる",
      "「永久機関」と呼び、一度お金を入れると自動で無限にプレイが続く",
      "「チート筐体」と呼び、店員が違法に改造したハズレ専用の機械である"
    ],
    "optionsEn": [
      "An 'Electromagnetic Arm' that maps your real hand muscles via motion-sensing cameras",
      "A 'Probability Machine' ('Kakuritsuki'). The smartest hack is to target a plushie right after another player spent major yen and gave up",
      "A 'Perpetual Motion Machine' that loops and plays itself forever once you insert a single coin",
      "A 'Cheating Cabinet' representing an illegal modification made by Soya's evil staff to prevent anyone from winning"
    ],
    "correctIndex": 1,
    "explanation": "現代の大型3本爪クレーンゲームは、電子的に設定されたペイアウト率に達するまでアームの力が緩む「確率機（Kakuritsuki）」の仕組みが一般的です。誰かが大量のコインを投入して諦めた「惜しい状態」の台を見つけてプレイを開始するのは、非常に効率的なアミューズメント・ハックです。",
    "explanationEn": "Modern 3-prong claws are controlled by 'Kakuritsuki' microcontroller logic. The claw stays weak until a cash-in threshold is met, then gives a powerful secure grip. High-efficiency players target machines abandoned by high-spending guests."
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
    console.log('🦅 Starting Pachinko & Arcade Culture Manners SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_pachinko.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Pachinko data file at src/data/seo_vocab_pachinko.js');
        return;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_PACHINKO;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word; // JP word/title
        const nameRaw = item.name; // details name
        const color = item.color || '#ff007f'; // Vibrant Pink

        const quiz = PACHINKO_QUIZZES[slug] || {
            question: "日本の正しいパチンコ・ゲーセン作法は？",
            questionEn: "What is correct gaming etiquette in Japan?",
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
                title: `日本のパチンコ・ゲームセンター完全攻略「${wordRaw}」の遊び方・マナー・換金ルール | ${nameRaw} | Eagle Online`,
                description: `初心者必見！日本のパチンコ・ゲームセンター用語・マナー「${wordRaw}」の正しい遊び方、換金所の仕組み（三店方式）、やってはいけないタブー、日常英訳対話例文を完備！正しい知識でアミューズメントを満喫しましょう！`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Pachinko & Arcade Guide: How to Play "${wordRaw}" Correctly, Taboos, Cash Exchange & Rules | ${nameRaw} | Eagle Online`,
                description: `A comprehensive guide to Japanese Pachinko and Game Centers: "${wordRaw}". Master correct seat reservation, TUC prize cash exchange booths, claw machine assists, strict taboos, and useful daily bilingual dialogue cards.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/culture/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the significance of "${wordRaw}" in Japanese amusement culture?` : `日本の遊び文化における「${wordRaw}」の意味と仕組みは何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `What are the critical taboos or manners for "${wordRaw}"?` : `「${wordRaw}」で絶対にやってはいけないタブーや正しい遊び方は何ですか？`,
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
                "name": `Japanese Pachinko & Arcade Culture: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Intermediate / Advanced Conversational & Cultural Study",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Gaming Culture, Social Manners & Practical Travel Vocabulary" : "日本のパチンコ・ゲームセンター文化・遊戯マナー・会話例文",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/culture/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/culture/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/culture/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/culture/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/culture/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #1d0f19 0%, #080206 100%);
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
            box-shadow: 0 0 10px rgba(255,0,127,0.1);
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
            text-shadow: 0 0 25px rgba(255, 0, 127, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #3e001f 100%);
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
            background: linear-gradient(135deg, #2a0515 0%, #11020a 100%);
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
            background: rgba(15, 10, 12, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #3e001f 100%);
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
            🎰 ${isEn ? `Amusement Japan / ${item.category}` : `大人のアミューズメント / ${item.category}`}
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
                📋 <span>${isEn ? 'Copy Arcade Word' : '和単語をコピペ用にコピー'}</span>
            </button>
        </div>

        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">🎰 ${isEn ? 'Game Meaning & System' : '意味とシステム'}</h2>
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
            <h2 class="card-h2">🚨 ${isEn ? 'How to Play & Taboos' : '正しい遊び方と避けるべきタブー'}</h2>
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
            <h2 class="card-h2" style="color: #ffd32a;">❓ ${isEn ? 'Bilingual Gaming Quiz' : '1問限定！パチンコ・ゲーセンクイズ'}</h2>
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
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, ${color} 0%, #3e001f 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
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
        <div class="banner-avatar">🎰</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Master Japanese Gaming Culture! 🎮' : 'ハルカ部長とゲームセンター特訓！ 🎮'}</div>
            <div class="banner-text">${isEn ? 'Learn natural gaming slang and real-world taboos with Haruka in Story Mode!' : 'ストーリーモードでアミューズメント施設やパチンコ店のリアルなマナーを楽しく学習しよう！'}</div>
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

    console.log(`🎉 Generated ${totalGenerated} static pachinko dictionary HTML files!`);
}

generateAll().catch(err => {
    console.error('❌ Error during pachinko pages generation:', err);
});
