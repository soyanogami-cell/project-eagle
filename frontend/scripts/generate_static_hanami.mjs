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

const HANAMI_QUIZZES = {
  "hanami-spot": {
    "question": "お花見の名所を訪れる際、混雑を避けるための最もスマートなハックはどれですか？",
    "questionEn": "What is the smartest hack to avoid crowds at famous cherry blossom viewing spots?",
    "options": [
      "開花シーズン中の『早朝（朝早く）』に出かける",
      "満開のシーズンを完全に終えて、梅雨の時期に行く",
      "公園の入り口にバリケードを築いて他の人をブロックする",
      "ヘリコプターをチャーターして上空からしか見ない"
    ],
    "optionsEn": [
      "Visit early in the morning during the blooming season.",
      "Go during the summer rainy season when all petals are completely gone.",
      "Build a barricade at the park gates to block other people.",
      "Charter a private helicopter to view only from high above."
    ],
    "correctIndex": 0,
    "explanation": "人気の桜スポット（上野公園や目黒川など）は、昼から夜にかけて殺人的に混雑します。午前7時〜9時の早朝は空気も澄んでおり、人が少なく最高の撮影と散歩が楽しめます。",
    "explanationEn": "Famous spots get extremely congested by noon. Visiting between 7 and 9 AM offers crisp spring air, soft morning light, and very few tourists."
  },
  "yozakura": {
    "question": "ライトアップされた『夜桜（よざくら）』を観賞しに行く際、絶対に忘れてはならない注意点はどれですか？",
    "questionEn": "What is the most critical preparation when going to see illuminated 'Yozakura' at night?",
    "options": [
      "春の夜は想像以上に急激に冷え込むため、真冬並みの『防寒対策（温かい上着）』をしていくこと",
      "夜は桜が黒くなって見えないので、懐中電灯で直接木を照らし続けること",
      "暗くて迷子にならないように、全身に蛍光塗料を塗ること",
      "夜はすべての交通機関が停止するので、公園でキャンプ用のテントを張ること"
    ],
    "optionsEn": [
      "Wear thick layers because spring nights in Japan freeze rapidly after sunset.",
      "Bring a powerful flashlight to constantly illuminate the tree yourself.",
      "Paint your entire body with glowing fluorescent paint to avoid getting lost.",
      "Pitch a camping tent in the park because all trains stop at night."
    ],
    "correctIndex": 0,
    "explanation": "桜が咲く春の夜は「花冷え（はなびえ）」と呼ばれ、気温が一気に10度以下まで下がります。昼間が暖かくても、夜桜見物にはダウンジャケットやマフラーが必須です。",
    "explanationEn": "Known as 'Hanabie' (flower chill), spring nights drop below 50°F rapidly. Even if the day was sunny, pack a warm jacket, scarf, and pocket hand warmers."
  },
  "blue-sheet": {
    "question": "お花見の場所取りのために敷く『ブルーシート』に関する、日本の正しいマナーはどれですか？",
    "questionEn": "What is the correct etiquette regarding 'Blue Sheet' picnic spot reservations in Japan?",
    "options": [
      "シートの四隅を石などでしっかり固定し、必ず誰か1人が留守番（待機）をする",
      "誰もいない無人のシートを3日間連続で敷きっぱなしにして放置する",
      "他の人の敷いているシートの真上に自分のシートを重ねて敷く",
      "シートの周囲に鉄条網を張って立入禁止にする"
    ],
    "optionsEn": [
      "Secure the corners with stones, and ensure at least one group member stays to watch.",
      "Leave an empty sheet laying unattended for three consecutive days.",
      "Spread your sheet directly on top of another group's already laid sheet.",
      "Construct a barbed wire fence around your sheet to forbid entry."
    ],
    "correctIndex": 0,
    "explanation": "無人で長時間放置されたシートは、公園の管理員によって撤去される規則が多いです。必ずグループの誰かが交代でシートに残り、場所を守るのが美しいマナーです。",
    "explanationEn": "Unattended sheets are often confiscated by park rangers. Worshippers expect at least one member to stay, acting as a friendly host and guard."
  },
  "sakura-touch": {
    "question": "お花見で満開の桜を鑑賞する際、絶対に行ってはならない深刻なマナー違反はどれですか？",
    "questionEn": "What is a strictly forbidden breach of etiquette when viewing cherry blossoms?",
    "options": [
      "桜の枝を触ったり、引っ張ったり、折って持ち帰ったりすること",
      "桜の木の下で、桜の写真を撮影すること",
      "桜の木に向かって、英語で「美しい！」と褒めること",
      "桜の木の匂いを鼻を近づけて嗅ぐこと"
    ],
    "optionsEn": [
      "Touching, pulling, shaking, or breaking the cherry tree branches.",
      "Taking photos of the blossoms underneath the tree canopy.",
      "Complimenting the tree out loud by saying 'Beautiful!' in English.",
      "Leaning in close to smell the gentle scent of the flowers."
    ],
    "correctIndex": 0,
    "explanation": "桜の木は非常に傷つきやすく繊細です。枝が折れたり皮が剥がれると、そこから細菌が入って木全体が腐って枯れてしまいます。「触らず、折らず、見るだけで愛でる」が鉄則です。",
    "explanationEn": "Tearing the bark or snapping twigs introduces lethal fungal infections. Enjoy the beauty strictly with your eyes to preserve these ancient trees."
  },
  "hanami-bento": {
    "question": "お花見ピクニックの際に食べる、春の彩りが特徴のプレミアムなお弁当を何と呼びますか？",
    "questionEn": "What is the premium spring-themed picnic lunch box enjoyed during sakura season called?",
    "options": [
      "花見弁当（はなみべんとう）",
      "駅弁（えきべん）",
      "キャラ弁（きゃらべん）",
      "ロケ弁（ろけべん）"
    ],
    "optionsEn": [
      "Hanami Bento (Cherry blossom picnic bento).",
      "Ekiben (Station train bento).",
      "Kyaraben (Character cartoon bento).",
      "Rokaben (TV shooting crew bento)."
    ],
    "correctIndex": 0,
    "explanation": "「花見弁当」は、たけのこ、卵焼き、桜の塩漬けなど、春の味覚とピンク色の華やかな彩りがぎっしり詰まった、お花見専用の贅沢なお弁当です。",
    "explanationEn": "Hanami Bento features seasoned pink rice, rolled omelets, and bamboo shoots. They are seasonal culinary masterpieces matching the pink canopy."
  },
  "take-trash-home": {
    "question": "お花見ピクニックが終わった後、出たゴミの処分方法として最も正しいエチケットはどれですか？",
    "questionEn": "What is the correct way to handle your picnic trash after your Hanami party?",
    "options": [
      "すべて自分でゴミ袋にまとめて、自宅やホテルの部屋に持ち帰って捨てる",
      "桜の木の根元の穴の中に押し込んで埋める",
      "シートの上にゴミを山積みにしたまま立ち去る",
      "他のグループのブルーシートの下にスライドさせて隠す"
    ],
    "optionsEn": [
      "Gather everything in trash bags and carry it back to your home or hotel to discard.",
      "Stuff all plastic waste inside the hollow cavities of the cherry tree roots.",
      "Leave all bento wrappers piled high on your sheet and walk away.",
      "Slide your trash bag underneath another neighboring group's blue sheet."
    ],
    "correctIndex": 0,
    "explanation": "「ゴミの持ち帰り（ごみのもちかえり）」は、日本の公共イベントにおける絶対の鉄則です。ゴミ袋を常に携帯し、自分のゴミは自分で責任を持って処理します。",
    "explanationEn": "Personal responsibility is key. Bag your trash, tie it tight, and transport it to your hotel, preserving the natural beauty of the public park."
  },
  "public-drinking": {
    "question": "日本のお花見で、海外の多くの国と違って法律で許可されている珍しい文化はどれですか？",
    "questionEn": "What legally approved public activity makes Japanese Hanami unique compared to many Western countries?",
    "options": [
      "公園や道路などの屋外公共スペースで、堂々とお酒（アルコール）を飲むこと",
      "公園内のすべての木を個人的に切り倒して持ち帰ること",
      "大声でお祈りをしながら、上半身裸で走り回ること",
      "公園の芝生に家を建設して住み着くこと"
    ],
    "optionsEn": [
      "Drinking alcoholic beverages openly in outdoor public parks and streets.",
      "Personally cutting down any park trees to carry home.",
      "Running around half-naked while chanting loud Shinto prayers.",
      "Constructing a residential house on the park grass to live in."
    ],
    "correctIndex": 0,
    "explanation": "日本は公共スペースでの飲酒が法律で完全に合法です。桜の下でビールや缶チューハイを飲む行為は、日本の春の風物詩として広く愛されています（※泥酔や暴力を除く）。",
    "explanationEn": "Public drinking is fully legal in Japan. Buying cans of sake or highballs to consume under the pink petals is highly normalized and celebrated."
  },
  "sakura-storm": {
    "question": "満開の時期を過ぎた桜の花びらが、風に吹かれてピンクの雪のように一斉に舞い散る美しい現象を何と呼びますか？",
    "questionEn": "What is the magical phenomenon where falling petals look like swirling pink snow called?",
    "options": [
      "桜吹雪（さくらふぶき）/ 花吹雪（はなふぶき）",
      "桜前線（さくらぜんせん）",
      "紅葉狩り（もみじがり）",
      "積雪（せきせつ）"
    ],
    "optionsEn": [
      "Sakura Fubuki / Hana Fubuki (Sakura Blizzard / Petal Blizzard).",
      "Sakura Zensen (Cherry blossom blooming front line).",
      "Momijigari (Autumn maple leaves viewing).",
      "Sekisetsu (Heavy winter snow accumulation)."
    ],
    "correctIndex": 0,
    "explanation": "「桜吹雪（さくらふぶき）」は、桜のシーズンのフィナーレを飾る奇跡的な絶景です。風に舞う無数の花びらは、儚い美しさを重んじる日本人に深く愛されています。",
    "explanationEn": "Sakura Fubuki literally means 'cherry blossom blizzard'. It forms the breath-taking climax of the spring season as millions of petals drift."
  },
  "hanami-toilet": {
    "question": "お花見の会場で、お酒を飲んで近くなった際、大行列になりやすい最大の難所はどこですか？",
    "questionEn": "Where is the most notorious bottleneck queue you will face during a crowded Hanami picnic?",
    "options": [
      "公園内の『仮設トイレ・常設トイレ』の前",
      "ブルーシートを販売している売店の前",
      "公園の入り口の入園ゲートの前",
      "迷子を預かっている案内所の前"
    ],
    "optionsEn": [
      "In front of the permanent and temporary park restrooms.",
      "In front of the shops selling blue plastic sheets.",
      "In front of the park entrance gates.",
      "In front of the information center holding lost children."
    ],
    "correctIndex": 0,
    "explanation": "お花見会場のトイレは殺人的に混雑します。30分以上並ぶことも普通なため、ギリギリになる前に余裕を持ってトイレに向かうのが生存ハックです。",
    "explanationEn": "Bathroom queues are long and slow due to beer and cold wind. Use station or shopping center restrooms before entering the park."
  },
  "warm-clothes": {
    "question": "お花見ピクニックのシートの下に敷くと、地面からの凍える冷気（底冷え）を完璧に遮断できる最も優れたハックアイテムはどれですか？",
    "questionEn": "Which item blocks freezing ground cold perfectly when placed underneath your picnic sheet?",
    "options": [
      "段ボール（ダンボール）またはアルミシート",
      "大量の新聞紙を1枚ずつ丸めたもの",
      "使い捨ての紙コップを並べたもの",
      "お弁当の空き箱"
    ],
    "optionsEn": [
      "Cardboard sheets or silver insulated aluminum mats.",
      "Massive piles of crumpled individual newspapers.",
      "A grid of empty paper cups lined up.",
      "Empty plastic bento boxes."
    ],
    "correctIndex": 0,
    "explanation": "薄いブルーシートだけだと地面の冷たさが直接お尻に伝わり、冷えてしまいます。シートの下に「段ボール」を敷き詰めるだけで、断熱効果で驚くほど温かく過ごせます。",
    "explanationEn": "Thin blue tarps transmit cold. Placing discarded cardboard boxes flattened underneath forms an incredibly warm insulation barrier."
  },
  "hanami-photo": {
    "question": "お花見で桜の美しい写真を撮影する際、全面禁止されていることが最も多い行為はどれですか？",
    "questionEn": "Which activity is strictly banned in almost all urban parks for cherry blossom photography?",
    "options": [
      "ドローン（無人航空機）を飛行させて撮影すること",
      "スマートフォン（iPhone等）で撮影すること",
      "写真を撮影する瞬間に、笑顔（スマイル）を作ること",
      "桜の木に向かってお辞儀をすること"
    ],
    "optionsEn": [
      "Flying camera drones inside the park perimeter.",
      "Taking photos using a personal smartphone (like an iPhone).",
      "Making a smiling face at the camera during the shot.",
      "Bowing your head politely toward the cherry tree."
    ],
    "correctIndex": 0,
    "explanation": "ドローンは木や枝に衝突して桜を傷つける危険があるほか、他の参拝客や花見客の頭上に落下するリスクがあるため、大半の公園で飛行が全面的に禁止されています。",
    "explanationEn": "Drones pose collision risks to delicate century-old branches and safety hazards to crowded picnickers, making them strictly illegal."
  },
  "sakura-sweets": {
    "question": "お花見の定番である伝統のピンク色の和菓子『桜餅（さくらもち）』の、葉っぱ（塩漬け）の正しい食べ方はどれですか？",
    "questionEn": "What is the correct way to handle the salted cherry leaf when eating Sakura Mochi?",
    "options": [
      "葉っぱは剥がさず、お餅と【一緒にそのまま食べる】",
      "葉っぱは絶対に食べてはいけないので、きれいに剥がして捨てる",
      "葉っぱだけを最初に食べて、中のお餅はゴミ箱に捨てる",
      "葉っぱをストローのように丸めてお茶を吸う"
    ],
    "optionsEn": [
      "Do not peel it off; eat the salted leaf together with the sweet pink mochi.",
      "Never eat the leaf; peel it off meticulously and throw it in the trash.",
      "Eat only the leaf first, and throw the sweet mochi body into the bin.",
      "Roll the leaf into a straw to drink your hot green tea through."
    ],
    "correctIndex": 0,
    "explanation": "桜餅を包む塩漬けの桜の葉は、そのまま一緒に食べるのが正しいマナーです。葉の塩加減とあんこの甘さが絶妙に絡み合い、最高の味わいになります。",
    "explanationEn": "The pickled leaf is entirely edible and provides a gorgeous contrast of salty and sweet. Do not peel it off and throw it away!"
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
    console.log('🌸 Starting Cherry Blossom / Hanami Etiquette SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_hanami.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Hanami data file at src/data/seo_vocab_hanami.js');
        return 0;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_HANAMI;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#ff7675'; // Hanami Pink default

        const quiz = HANAMI_QUIZZES[slug] || {
            question: "お花見の正しいマナーは？",
            questionEn: "What is the correct way to enjoy Hanami?",
            options: ["見るだけで触らない", "枝を折って持ち帰る", "大声を出す", "ゴミを散らかす"],
            optionsEn: ["View only and do not touch", "Break branch to carry home", "Shout loud", "Scatter trash"],
            correctIndex: 0,
            explanation: "桜の枝は非常に繊細なので触らずに目で鑑賞し、ゴミはすべて持ち帰るのが正しいマナーです。",
            explanationEn: "Always admire cherry blossoms with your eyes only, and carry all picnic trash back with you."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `桜・お花見の正しいマナーと楽しみ方「${wordRaw}」の意味と実用英会話例文 | ${nameRaw} | Eagle Online`,
                description: `日本の桜の名所、夜桜ライトアップでの「${wordRaw}」の正しいマナー、ブルーシートの場所取りルール、花見弁当とスマートな例文を徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Cherry Blossom Hanami Etiquette "${wordRaw}" Meaning, Hacks & Phrases | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese cherry blossom custom "${wordRaw}". Copy to clipboard, detailed English explanation, picnic sheets, and natural conversation examples for Tokyo Ueno Park and Kyoto.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/festivals/${slug}${lang.suffix}.html`; // Map to festivals folder
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the Japanese Hanami custom "${wordRaw}"?` : `お花見マナー「${wordRaw}」の意味は何ですか？`,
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
                "name": `Japanese Cherry Blossom Etiquette: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Practical Japanese Seasonal Culture",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japan Sakura Etiquette, Night Viewing & Picnic Rules" : "桜とお花見の正しい作法・ブルーシートでの場所取り・ゴミの持ち帰りルール",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/festivals/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/festivals/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/festivals/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/festivals/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/festivals/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #2b0e14 0%, #040102 100%);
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
            text-shadow: 0 0 25px rgba(255, 118, 117, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #1e0307 100%);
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
            box-shadow: 0 6px 20px rgba(255, 118, 117, 0.25);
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
            background: linear-gradient(135deg, #140503 0%, #080100 100%);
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

        /* CVR Funnel Elements CSS */
        .cvr-floating-banner {
            position: fixed;
            bottom: 24px;
            left: 24px;
            right: 24px;
            background: rgba(15, 4, 3, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #1e0307 100%);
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
            box-shadow: 0 6px 20px rgba(255, 118, 117, 0.3);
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
            🌸 ${isEn ? `Festival Guide / ${item.category}` : `お花見マナー / ${item.category}`}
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Hanami Quiz' : '1問限定！お花見マナークイズ'}</h2>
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
                <p class="feedback-text" id="feedback-text" style="font-size: 1rem; line-height: 1.6; color: #d1d5db; margin: 0;"></p>
            </div>
        </div>
 
        <h3 style="font-size: 1.15rem; font-weight: 800; color: #fff; margin-top: 40px; margin-bottom: 16px; letter-spacing: -0.2px;">
            ${isEn ? 'Recommended Learning Resources' : 'あわせて読みたい日本語学習ガイド'}
        </h3>
        <div class="cross-links-grid">
            ${crossLinksHtml}
        </div>
    </div>
 
    <div class="footer">
        © 2026 Project Eagle. ${isEn ? 'All rights reserved. Powered by' : 'All rights reserved. Powered by'} <a href="${OFFICIAL_DOMAIN}" style="color: #fff; text-decoration: none; font-weight: bold;">Project Eagle</a>
    </div>

    <!-- CVR Floating Funnel Banner -->
    <div class="cvr-floating-banner" id="cvr-banner">
        <div class="banner-avatar">🦅</div>
        <div class="banner-body">
            <span class="banner-title">${isEn ? 'Put your skills to the test!' : '実用日本語力をテストしよう！'}</span>
            <span class="banner-text">${isEn ? 'Unlock Haruka\'s premium vocabulary cards & interactive JLPT quizzes on the official app.' : 'ハルカ部長とのサバイバルクイズに挑戦！今すぐ公式アプリで無料学習カードを解放。'}</span>
        </div>
        <a href="${OFFICIAL_DOMAIN}" class="banner-cta-btn" id="banner-cta">${isEn ? 'Play Free Now' : 'アプリを開いて挑戦'}</a>
    </div>

    <!-- Toast Notification -->
    <div class="toast-notification" id="toast-notify">
        <span style="font-size: 1.2rem;">✨</span>
        <span>${isEn ? 'Copied to clipboard!' : 'クリップボードにコピーしました！'}</span>
    </div>

    <script>
        function copyOnomato() {
            var text = document.getElementById("copy-target").innerText;
            navigator.clipboard.writeText(text).then(function() {
                var toast = document.getElementById("toast-notify");
                toast.classList.add("show");
                setTimeout(function() {
                    toast.classList.remove("show");
                }, 2000);
            });
        }

        var correctAnswerIdx = ${quiz.correctIndex};
        var hasAnswered = false;

        function checkAnswer(selectedIdx) {
            if (hasAnswered) return;
            hasAnswered = true;
            
            var btns = document.querySelectorAll(".quiz-option-btn");
            btns.forEach(function(btn, idx) {
                btn.disabled = true;
                if (idx === correctAnswerIdx) {
                    btn.classList.add("correct");
                } else if (idx === selectedIdx) {
                    btn.classList.add("incorrect");
                }
            });

            var isCorrect = selectedIdx === correctAnswerIdx;
            var feedback = document.getElementById("quiz-feedback");
            var icon = document.getElementById("feedback-icon");
            var title = document.getElementById("feedback-title");
            var text = document.getElementById("feedback-text");

            if (isCorrect) {
                icon.innerText = "🎉";
                title.innerText = "${isEn ? 'Correct!' : '正解！さすがです！'}";
                title.style.color = "#2ecc71";
                text.innerText = "${isEn ? quiz.explanationEn.replace(/"/g, '\\"') : quiz.explanation.replace(/"/g, '\\"')}";
            } else {
                icon.innerText = "😢";
                title.innerText = "${isEn ? 'Incorrect...' : '不正解...！残念！'}";
                title.style.color = "#e74c3c";
                text.innerText = "${isEn ? quiz.explanationEn.replace(/"/g, '\\"') : quiz.explanation.replace(/"/g, '\\"')}";
            }

            feedback.style.display = "block";
        }

        // CVR Float Banner Controller (triggers at 45% scroll)
        window.addEventListener('scroll', function() {
            var banner = document.getElementById("cvr-banner");
            var s = window.scrollY,
                d = document.documentElement.scrollHeight,
                c = document.documentElement.clientHeight;
            var scrollPercent = (s / (d - c)) * 100;
            
            if (scrollPercent >= 45) {
                banner.classList.add("show");
            }
        });
    </script>
</body>
</html>`;

            ensureDirectoryExistence(fullOutputPath);
            fs.writeFileSync(fullOutputPath, html, 'utf8');
            totalGenerated++;
        }
    }

    console.log(`✅ Pre-rendered ${totalGenerated} Cherry Blossom / Hanami Etiquette SEO pages successfully!`);
    return totalGenerated;
}


generateAll().catch(err => {
    console.error(err);
    process.exit(1);
});
