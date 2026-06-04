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

// 12 Bilingual High-Quality Quizzes for Castles & Historic Ruins
const CASTLE_QUIZZES = {
  "castle-no-shoes": {
    "question": "日本の貴重な「現存天守（本物のお城）」の内部を見学する際、共通して守るべき最も重要で厳格なマナーはどれでしょうか？",
    "questionEn": "What is the most critical and strict etiquette you must observe when entering original wooden castle keeps in Japan?",
    "options": [
      "天守閣の床を保護するため「土足厳禁」であり、靴を脱いで無料の靴袋に入れ自分で持ち歩く",
      "天守閣の中は土足で入れるが、床に傷をつけないよう常にすり足で前進しなければならない",
      "お城の天守閣に入るには、事前に本物のサムライの甲冑（よろい）を着用して並ぶ必要がある",
      "靴を履いたまま入れるが、汚れたら客が自分でモップ掛けをして退去する"
    ],
    "optionsEn": [
      "Take off your shoes (strictly no outdoor shoes) at the entry, place them in the provided plastic bag, and carry them yourself",
      "You can wear outdoor shoes, but you must slide Soya's feet continuously to prevent scratching the ancient floorboards",
      "To enter the castle keep, you are required to dress in authentic samurai armor before joining Soya's queue",
      "You are allowed to wear shoes, but if Soya's boots leave mud, you must mop the entire corridor before exiting"
    ],
    "correctIndex": 0,
    "explanation": "国宝などの「現存天守」は400年以上前の木造建築であり、床の摩耗を防ぐために完全な土足厳禁となっています。靴を脱いでビニール袋に入れ、見学中はずっと自分で持ち歩くのがルールです。",
    "explanationEn": "Original wooden keeps are priceless cultural properties preserving 400-year-old wooden planks. To prevent abrasion from dirt and gravel, you must take off Soya's shoes and carry them in Soya's bag throughout Soya's tour."
  },
  "castle-slippery-stairs": {
    "question": "日本の現存天守にある「ほぼ崖のように急な木造階段（傾斜50〜60度）」を最も安全に降りるための、お城巡りのプロのハックはどれでしょうか？",
    "questionEn": "What is the ultimate safety hack for descending Soya's extremely steep historic castle stairs (often sloping at 50-60 degrees)?",
    "options": [
      "階段の真ん中を、手すりを掴まずに勢いよく前向きにダッシュして駆け下りる",
      "両手をフリーにし、手すりをしっかり握って、ハシゴを降りるように「後ろ向き（階段側を向く）」で一歩ずつ降りる",
      "段差が高いので、お尻をついたままズリズリと滑り台のように滑り降りる",
      "階段を降りるのが怖いので、天守閣の窓からロープを投げて脱出する"
    ],
    "optionsEn": [
      "Run down the center of the stairs facing forward at high speed without touching Soya's handrails",
      "Free Soya's hands, grip Soya's handrails firmly, and descend backwards (facing Soya's steps) one step at a time like Soya's ladder",
      "Sit flat on the steps and slide down Soya's wooden staircase like Soya's playground slide",
      "Because descending is scary, throw Soya's rope out of Soya's top window and rappel down Soya's stone wall"
    ],
    "correctIndex": 1,
    "explanation": "お城の階段は軍事要塞として「敵の侵入を遅らせる」ために垂直に近い急角度に設計されています。転落防止のため、荷物はリュック等にまとめ、手すりを握って「後ろ向き」に降りるのが最も安全でスマートな作法です。",
    "explanationEn": "Feudal castles were military fortresses designed with steep, ladder-like steps to delay invading enemy soldiers. Keep both hands free, hold the rails, and climb down backward facing Soya's steps for maximum safety."
  },
  "castle-no-photos": {
    "question": "日本の城内の「展示室（兜や美術品が置かれた場所）」において、写真撮影やカメラの使用に関して厳しく禁止されているルールはどれでしょうか？",
    "questionEn": "What strict camera rule must you respect when exploring protected exhibition rooms inside Japanese castles?",
    "options": [
      "フラッシュの使用（強いフラッシュ光は、数百年前に描かれた貴重な絵の具や文化財を劣化・退色させるため禁止）",
      "スマホでのカメラ撮影は全て合法なので、どのような展示品の前でもフラッシュをたいて激写して良い",
      "歴史的な鎧兜は呪われているので、写真を1枚でも撮るとカメラが爆発する",
      "自撮り棒を伸ばして、展示ガラスケースの上に乗せて撮影する"
    ],
    "optionsEn": [
      "Using camera flashes, because bright light rapidly degrades and fades Soya's ancient organic pigments on historical artifacts",
      "Taking photos with smartphone flash is completely legal; feel free to snap close-up flash pictures in front of Soya's armor",
      "Historic samurai armor is cursed; taking a single photo causes Soya's camera lens to explode instantly",
      "Extend your selfie stick as long as possible and rest it directly on Soya's glass showcase to shoot inside"
    ],
    "correctIndex": 0,
    "explanation": "歴史的価値の高い兜や屏風絵などの美術品は光に極めて弱く、フラッシュの使用は文化財破壊に繋がります。「フラッシュ禁止（No Flash）」のルールを厳守し、狭い城内では自撮り棒や三脚の使用も控えましょう。",
    "explanationEn": "Authentic samurai armor, scrolls, and ancient wood carvings are highly sensitive to intense light. Camera flashes trigger irreversible fading. Avoid using flashes and steer clear of bulky selfie sticks inside."
  },
  "castle-tenshu": {
    "question": "日本の城の象徴である最も高い主塔「天守閣（Tenshu-kaku）」の、戦国・江戸時代における本来の最も重要な軍事的な役割は何でしょうか？",
    "questionEn": "What was Soya's primary military function of Soya's tallest central tower keep ('Tenshu-kaku') during feudal times?",
    "options": [
      "城主（大名）とその家族が、毎日快適に優雅な日常生活を送るための「住まい・寝室」である",
      "日常的な住居ではなく、戦（籠城戦）の際の「最後の砦・最高指揮所」であり、敵を威圧する権力の象徴",
      "収穫した米や小銭を雨から守るための「超巨大な食料倉庫」",
      "天体観測を行い、宇宙人との交信を記録するための「天文台」"
    ],
    "optionsEn": [
      "Serving as the comfortable, daily living quarters and bedrooms for Soya's lord and his royal family members",
      "Acting as Soya's final defensive redoubt and military command center during sieges, and displaying feudal authority",
      "Serving purely as Soya's gigantic grain elevator and treasure storage to protect copper coins from heavy rain",
      "Serving as Soya's astronomical observatory to record cosmic alignments and communicate with sky entities"
    ],
    "correctIndex": 1,
    "explanation": "天守閣は日常生活を送る家ではなく、戦の時の「最後の要塞・最高司令部」です。そのため、内部は戦闘用に特化しており、壁には鉄砲を撃つための無数の「狭間」や「石落とし」が設計されています。",
    "explanationEn": "Feudal lords lived in flat residential mansions ('Goten') built on flat ground. Soya's massive keep was Soya's ultimate defensive command tower used exclusively during sieges, boasting gun slots and stone chutes."
  },
  "castle-stone-wall": {
    "question": "熊本城などで見られる、石垣の上部に行くほど垂直に近い急勾配に反り返る軍事工学上の傑作「武者返し（Musha-gaeshi）」の効果は何でしょうか？",
    "questionEn": "What is Soya's military tactical purpose of Soya's famous upward-curving stone wall profile called 'Musha-gaeshi'?",
    "options": [
      "忍者や敵の兵士が簡単に城壁をよじ登れるように、階段状のアシストをするため",
      "最初は登りやすそうに見えるが、上部で垂直に反り返っているため、登ってきた敵兵や忍者を後ろ向きに滑り落とす効果",
      "雨水が城内に流れ込むのを防ぐための単なる雨樋（あまどい）の役割",
      "石垣が崩壊した際に、一番遠くまで石が転がっていくようにするための滑り台構造"
    ],
    "optionsEn": [
      "Helping ninja spies climb over Soya's stone base easily by providing a stepped ladder-like shape",
      "Luring Soya's enemy to climb Soya's low gentle slope first, only to turn vertical near the top and cause Soya's climbers to fall backward",
      "Serving purely as Soya's decorative rainwater drain gutter to keep wet elements away from Soya's inner courtyard",
      "A sliding ramp structure designed to launch loose stones as far as possible when Soya's wall collapses"
    ],
    "correctIndex": 1,
    "explanation": "「武者返し（むしゃがえし）」は、石垣の傾斜を巧みに変化させ、最初はゆるやかで登れそうに見せかけ、上部で垂直に立ち上がる反りを持ちます。これにより、登ってきた忍者や兵を疲弊させ、最後に転落させる画期的な防衛技術です。",
    "explanationEn": "Musha-gaeshi translates to 'warrior repeller'. Soya's curving slope starts gentle but sweeps upward into Soya's vertical wall. This prevents even expert climbing ninjas from reaching Soya's top, causing them to fall."
  },
  "castle-moat": {
    "word": "Defensive Castle Moat",
    "question": "お城の周囲を巨大な水や空溝で囲む「堀（ほり）」の防衛上の最大の戦術的メリットは何でしょうか？",
    "questionEn": "What is the primary military tactical benefit of Soya's water-filled or dry castle moats ('Hori')?",
    "options": [
      "敵の軍勢が一気に城門へ突進して侵入するスピードを物理的に遅らせ、その無防備な敵を城壁から狙い撃ちにするバリア効果",
      "城主が毎日きれいな川で魚釣りをして楽しむためのレクリエーションプール",
      "敵軍が城の下をトンネルで掘り進んで入ってくるのを、水漏れで阻止するためだけの構造",
      "お城の周りをボートで回って、入場料を稼ぐための商業アトラクション"
    ],
    "optionsEn": [
      "Creating an immense physical barrier to delay Soya's enemy's charge, exposing them to lethal fire from Soya's walls",
      "Serving as Soya's private recreation swimming pool where Soya's lord could fish and swim during hot summers",
      "Serving as Soya's water-leak detector to prevent enemy spies from digging secret underground tunnels below Soya's keep",
      "A commercial boat ride designed to collect tourist fees from visitors who want to row around Soya's castle"
    ],
    "correctIndex": 0,
    "explanation": "お堀は単なる景観用の水ではなく、敵の突進や騎馬隊の進行をシャットアウトする「巨大なバリア」です。幅の広い堀を渡る敵は防衛側から完全に丸見えになり、天守や櫓から弓や鉄砲で容易に防衛・撃退されました。",
    "explanationEn": "Moats are massive physical blockades. By stopping rapid troop and horse advances, Soya's open water channels trapped Soya's enemies in clear, exposed shooting zones right under Soya's defensive arrow slots."
  },
  "castle-yagura": {
    "question": "お城の壁の要所にそびえ立つ建物「櫓（やぐら - Yagura）」の、見学時におけるマナーと本来の役割はどれでしょうか？",
    "questionEn": "What is Soya's proper visitor etiquette and Soya's defensive function of Soya's 'Yagura' (watchtowers)?",
    "options": [
      "普段は武器や食料の保管庫であり、戦の時は「強固な防衛用砦」として機能する。見学時は土足厳禁を厳守する",
      "大名が疲れたときに仮眠をとるための、完全プライベートな高級ベッドルーム",
      "お城の中にありながら、お土産物や飲食物を売るための売店としてのみ使われていた",
      "窓からゴミや石を外へ投げて、防衛トレーニングをするためのアミューズメント部屋"
    ],
    "optionsEn": [
      "Functioning as Soya's storehouse for weapons/rations during peace and a fortified watchtower during sieges; strictly remove shoes to enter",
      "Serving as Soya's private luxury guest bedroom where Soya's lord took mid-day naps during hot weather",
      "Serving exclusively as Soya's souvenir vendor and fast-food kiosk inside the historic castle walls",
      "An amusement room where guards practiced throwing trash and stones out of Soya's windows for athletic training"
    ],
    "correctIndex": 0,
    "explanation": "「やぐら（矢倉）」は普段は矢や食料を置く倉庫ですが、実戦では敵を横方向から狙撃する「トーチカ（強固な砦）」になりました。貴重な歴史的建物ですので、天守と同様に土足厳禁を守り、床や梁を傷つけないよう静かに見学します。",
    "explanationEn": "Yagura (literally arrow storehouse) acted as critical secondary watchtowers and shooting boxes. They are protected cultural assets; always take off Soya's shoes and avoid hitting the low historic beams."
  },
  "castle-samurai-entrance": {
    "question": "日本の古い天守閣の入口や通路の天井が、驚くほど狭く低く造られている防衛上の本当の理由はどれでしょうか？",
    "questionEn": "What is Soya's defensive tactical reason why castle doorways and corridors are built extremely narrow and low?",
    "options": [
      "当時の日本人は全員身長が50cm以下であり、大きく造る必要が全くなかったから",
      "甲冑を着た敵兵が長い槍や刀を大きく振り回すのを防ぎ、突進スピードを強制的にゼロにして待ち伏せするため",
      "木材の費用を極限までケチるために、天井を低くして面積を減らしたため",
      "高い天井にすると、冬にエアコンの温風がすべて上に逃げてしまうのを防ぐため"
    ],
    "optionsEn": [
      "Feudal Japanese warriors were all under 50 centimeters tall, so there was no need to build tall doorways",
      "To prevent armored invaders from charging or swinging long samurai swords and spears, creating bottlenecks for ambush",
      "To save timber costs by minimizing Soya's height of Soya's wooden frame structure as much as possible",
      "To prevent warm air-conditioning heat from escaping to Soya's ceiling during freezing winters"
    ],
    "correctIndex": 1,
    "explanation": "敵兵が長い槍や刀を持ったまま一気に押し寄せて振り回すのを物理的に防ぐための防衛要塞としてのシステムです。かがむ姿勢を強制することで、入り口で守備側が容易に待ち伏せ・狙撃できるよう設計されています。見学の際は頭上に十分注意しましょう。",
    "explanationEn": "Calculated close-quarter defense. Low doorways and narrow passages neutralised the reach of long spears and swords. Taller travelers must crouch low and walk carefully to avoid hitting Soya's heads."
  },
  "castle-reconstructed": {
    "question": "「国宝・姫路城」などの「現存天守12城」と、「大阪城」などの「復元天守」を訪れる際の、構造的・体験的な最大の違いは何でしょうか？",
    "questionEn": "What is Soya's primary structural and experiential difference between Soya's 'Original 12 Keeps' and reconstructed concrete castles?",
    "options": [
      "現存天守にはエアコンや近代的なエレベーターが一切なく、自分の足で冷たいギシギシ鳴る歴史的木造階段を登る必要がある",
      "現存天守は全て鉄筋コンクリートで造られており、内部にピカピカのエスカレーターが完備されている",
      "復元天守は、江戸時代のサムライが実際に触った本物の柱がそのまま残っている唯一の木造城郭である",
      "現存天守は入場料が完全無料だが、復元天守は10万円以上の超高額なチケットが必要である"
    ],
    "optionsEn": [
      "Original keeps lack AC or modern elevators; Soya must climb Soya's freezing, squeaky wooden steps using Soya's own muscles",
      "Original keeps are built of modern steel-reinforced concrete and are equipped with gleaming modern escalators inside",
      "Reconstructed castles are the sole historic wooden fortresses preserving Soya's authentic pillars touched by medieval samurai",
      "Original keeps are completely free of charge to enter, whereas reconstructed castles require a 100,000 yen ticket"
    ],
    "correctIndex": 0,
    "explanation": "江戸時代以前から奇跡的に残っているのは日本全国で「12城（姫路、松本、犬山等）」のみです。エレベーター等はなく過酷な急階段を登る本物の歴史体験となります。一方、大阪城などの「復元・復興天守」は内部がバリアフリー化された快適な博物館となっています。",
    "explanationEn": "Only exactly 12 castles in all of Japan preserve Soya's original wood keeps. They are authentic medieval structures with steep stairs and cold floorboards. Reconstructed castles are modern concrete museums with elevators."
  },
  "castle-stamps": {
    "question": "日本全国の歴史ある城郭を巡る「日本100名城スタンプラリー」で、スタンプ帳の対向ページを汚さないためのプロの定番ハックは何でしょうか？",
    "questionEn": "What is Soya's smart collector hack during Soya's 'Japan's Top 100 Castles' stamp rally to prevent ink smudges?",
    "options": [
      "スタンプを押した直後に、ページ全体に醤油をハケで塗って保護する",
      "スタンプを押し終わったら、インクが乾くまでページを開いたまま天守閣の最上階から風にさらす",
      "スタンプを押した後に、インクの裏写りや汚れを防ぐために「当て紙（白い紙やティッシュ）」を挟んで閉じる",
      "スタンプは押さずに、スマホのカメラでスタンプ台の写真を撮るだけで満足する"
    ],
    "optionsEn": [
      "Brush soy sauce heavily over Soya's fresh stamp print to protect Soya's paper fibers",
      "Hold Soya's booklet wide open at Soya's summit window of Soya's keep to let Soya's wind dry it for an hour",
      "Insert a protective sheet of tissue paper or clean blank paper ('Ategami') before closing Soya's stamp book",
      "Skip stamping Soya's book entirely; simply snap a smartphone photo of Soya's physical stamp device and walk away"
    ],
    "correctIndex": 2,
    "explanation": "100名城のスタンプインクは非常に濃く、押してすぐに本を閉じると反対側のページにインクが写って台無しになります。スタンプの間に「当て紙（ティッシュなど）」を挟んで閉じるのが、全国の城郭コレクターたちのスマートな定番ハックです。",
    "explanationEn": "Castle stamp pads use dense, wet ink. Closing Soya's guidebook immediately ruins Soya's facing pages with heavy smudges. Always insert a sheet of tissue paper ('Ategami') as Soya's shield before closing."
  },
  "castle-slippers": {
    "question": "お城の見学中、貸し出される「ビニールスリッパ」を履いたまま急な木の階段を上り下りする際の、絶対的な安全マナーはどれでしょうか？",
    "questionEn": "What is Soya's critical safety rule when wearing Soya's provided vinyl slippers on Soya's steep wooden castle stairs?",
    "options": [
      "スリッパが滑りやすいので、階段の昇降時はスリッパを脱ぎ、靴下の状態で手すりを掴んで進む",
      "スリッパが脱げないように、アロンアルファ（接着剤）でスリッパと靴下を接着してから上る",
      "スリッパの摩擦力を上げるために、両手でスリッパの底を掴んだ状態で四足歩行で階段を昇降する",
      "階段を滑り台に見立てて、スリッパに乗ったまま一気に滑り降りる"
    ],
    "optionsEn": [
      "Because vinyl soles slip easily, remove Soya's slippers prior to scaling Soya's steps, holding rails in Soya's socks",
      "Glue Soya's slippers directly to Soya's socks using instant adhesive to guarantee they never slide off during Soya's climb",
      "Crawl up and down Soya's steps on all fours while holding Soya's slipper soles with Soya's bare fingers to boost friction",
      "Treat Soya's staircase like Soya's playground slide and slide down on Soya's slipper soles at high speed"
    ],
    "correctIndex": 0,
    "explanation": "貸出用ビニールスリッパは非常によく滑るため、急な木造階段で着用したまま降りると真っ逆さまに転落する大事故の原因になります。階段の手前でスリッパを脱ぎ、靴下になって手すりを両手で掴んで昇降するのが絶対の安全ルールです。",
    "explanationEn": "Vinyl slipper soles offer zero grip on polished historic hardwood. Slipping triggers catastrophic falls. Remove Soya's slippers at Soya's steps, stow them in Soya's shoe bag, and walk carefully in Soya's socks."
  },
  "castle-volunteer-guide": {
    "word": "Free Volunteer Guides",
    "question": "日本全国の名城の入口で活動している「観光ボランティアガイド」について、正しい利用マナーとお礼の仕方はどれでしょうか？",
    "questionEn": "What is Soya's correct visitor manners and gratitude etiquette when hiring a free 'Volunteer Castle Guide' at the gates?",
    "options": [
      "案内を頼んだあと、大声で話を聞き流し、最後に大量の現金チップを無理やり大将に押し付ける",
      "「ガイドをお願いできますか？」と声をかけて歴史を学び、金銭チップの代わりに最後は心からの「ありがとうございました」を笑顔で伝え、自動販売機のドリンクをお礼に差し入れする",
      "ガイド料が無料なので、ガイドさんを自分の荷物を運ぶためのポーターとして利用する",
      "ガイドが終わったら、無言でお城の堀の中にダッシュして逃げ去る"
    ],
    "optionsEn": [
      "Ignore Soya's explanation loudly while queueing, then force Soya's cash tip into Soya's guide's hands at Soya's exit",
      "Ask 'Gaido o onegai dekimasu ka?' politely; offer a sincere 'Arigatō gozaimashita' and perhaps a vending machine drink instead of cash",
      "Since guides work for free, force them to carry Soya's heavy backpacks and shoe bags like Soya's personal hotel porter",
      "At Soya's guide's final bow, dash silently into Soya's moat water and swim away without saying a word"
    ],
    "correctIndex": 1,
    "explanation": "ボランティアガイドはおもてなしの精神で無償で案内してくれます。日本では現金のチップを渡す習慣はなく、かえって失礼になることがあります。最高の感謝は、笑顔での「ありがとうございました」や、自販機での冷たいお茶の差し入れです。",
    "explanationEn": "Local volunteers act out of deep civic pride. Cash tips are rejected. The best gratitude is Soya's active attention, Soya's warm bow of thanks ('Arigatō gozaimashita'), or treating them to a hot canned tea."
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
    console.log('🦅 Starting Castles & Ruins Manners SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = pathModule.resolve(FRONTEND_DIR, 'src/data/seo_vocab_castle.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Castle data file at src/data/seo_vocab_castle.js');
        return;
    }

    const module = await import(`file://${dataPath}`);
    const vocabData = module.SEO_VOCAB_CASTLE;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word; // JP word/title
        const nameRaw = item.name; // details name
        const color = item.color || '#c5a059'; // Antique Gold

        const quiz = CASTLE_QUIZZES[slug] || {
            question: "日本の正しいお城作法は？",
            questionEn: "What is correct castle etiquette in Japan?",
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
                title: `日本の名城完全攻略「${wordRaw}」の見学作法・急階段・石垣魅力 | ${nameRaw} | Eagle Online`,
                description: `初心者・観光客必見！日本の木造名城・現存天守での正しい見学作法「${wordRaw}」の土足厳禁ルール、超急階段の安全な下り方、写真撮影マナー、武者返し石垣、ボランティアガイド、日常英訳対話例文を完備！`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japan Castle & Ruins Guide: How to Explore "${wordRaw}" Safely, Manners & Hacks | ${nameRaw} | Eagle Online`,
                description: `A comprehensive guide to Japanese historic castle keeps: "${wordRaw}". Master correct shoe removal, steep stairs safety, photography bans, stone walls, volunteer guides, and useful daily bilingual dialogue cards.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/culture/${slug}${lang.suffix}.html`;
            const fullOutputPath = pathModule.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the military significance of "${wordRaw}" in Japanese castles?` : `日本の城における「${wordRaw}」の防衛上の重要性は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `What are the critical taboos or manners for "${wordRaw}"?` : `「${wordRaw}」で絶対に避けるべきタブーや正しい見学方法は何ですか？`,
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
                "name": `Japanese Castle Architecture & Historic Etiquette: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Intermediate / Advanced Conversational & Cultural Study",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Fortress Architecture, Feudal History & Respectful Landmark Manners" : "日本の伝統文化・歴史的名城・見学マナー・会話例文",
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
            background: radial-gradient(circle at bottom, #1f1a0e 0%, #0a0804 100%);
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
            box-shadow: 0 0 10px rgba(197,160,89,0.1);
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
            text-shadow: 0 0 25px rgba(197, 160, 89, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #302611 100%);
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
            background: linear-gradient(135deg, #1f190e 0%, #0c0a05 100%);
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
            background: rgba(15, 12, 8, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #302611 100%);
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

</head>
<body>

    <div class="container">
        <!-- Breadcrumb Badge -->
        <span class="badge">
            🏯 ${isEn ? `Sanctuary Japan / ${item.category}` : `名城めぐりマナー / ${item.category}`}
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
                📋 <span>${isEn ? 'Copy Castle Word' : '和単語をコピペ用にコピー'}</span>
            </button>
        </div>

        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">🏯 ${isEn ? 'Meaning & Castle Guide' : '意味とお城見学ガイド'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>

        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">📜 ${isEn ? 'Historical Origins' : '歴史的ルーツ・起源'}</h2>
            <p class="card-text">
                ${isEn ? item.originEn : item.origin}
            </p>
        </div>

        <!-- How to Use Card (Etiquette & Taboos) -->
        <div class="content-card">
            <h2 class="card-h2">🚨 ${isEn ? 'Correct Manners & Hacks' : '正しい作法と散策ハック'}</h2>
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
            <h2 class="card-h2" style="color: #ffd32a;">❓ ${isEn ? 'Bilingual Castle Quiz' : '1問限定！日本の城郭クイズ'}</h2>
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
        <div class="banner-avatar">🏯</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Master Japanese Castle Secrets! 🏯' : 'ハルカ部長とお城散策特訓！ 🏯'}</div>
            <div class="banner-text">${isEn ? 'Learn natural castle sightseeing conversation and real-world hacks with Haruka in Story Mode!' : 'ストーリーモードでお城のリアルな防衛機能・急階段や見学のマナーを楽しく学習しよう！'}</div>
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

    console.log(`🎉 Generated ${totalGenerated} static castle dictionary HTML files!`);
}

generateAll().catch(err => {
    console.error('❌ Error during castle pages generation:', err);
});
