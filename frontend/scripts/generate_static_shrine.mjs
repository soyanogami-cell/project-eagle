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

const SHRINE_QUIZZES = {
  "torii": {
    "question": "鳥居をくぐる前のスマートで正しいマナーはどれですか？",
    "questionEn": "Which is the correct etiquette before passing through a Torii gate?",
    "options": [
      "立ち止まり、衣服を整えて軽く一礼（お辞儀）をする",
      "全力疾走で一気に駆け抜ける",
      "鳥居にタッチしてハイタッチをする",
      "クラッカーを鳴らして大声を出す"
    ],
    "optionsEn": [
      "Stop, adjust your clothing, and perform a light bow.",
      "Dash through the gate at full speed.",
      "Touch the Torii gate to give it a high-five.",
      "Pop party crackers and shout at the top of your lungs."
    ],
    "correctIndex": 0,
    "explanation": "鳥居をくぐることは神の聖域に入る挨拶に相当します。衣服を整え、一歩立ち止まって軽く頭を下げるのが美しいマナーです。",
    "explanationEn": "Passing under a Torii means stepping into a sacred realm. Stopping to align your posture and bowing lightly shows genuine respect."
  },
  "temizuya": {
    "question": "手水舎で手を清める際、絶対にやってはいけないマナー違反はどれですか？",
    "questionEn": "What is a major breach of etiquette when purifying at the Temizuya pavilion?",
    "options": [
      "柄杓（ひしゃく）に直接口をつけて水を飲む",
      "最初に左手を洗う",
      "柄杓の持ち手を残った水で洗い流す",
      "水を手のひらに受けて口をすすぐ"
    ],
    "optionsEn": [
      "Putting your mouth directly on the ladle to drink the water.",
      "Washing your left hand first.",
      "Washing the ladle's handle with the remaining water.",
      "Pouring water into your palm to rinse your mouth."
    ],
    "correctIndex": 0,
    "explanation": "柄杓に直接口をつけるのは極めて深刻なマナー違反（不衛生）です。水は必ず手のひらに受けてから口に入れます。また水は飲み込みません。",
    "explanationEn": "Sipping directly from the ladle is unhygienic and disrespectful. Worshippers must always pour water into their left palm to rinse."
  },
  "sando": {
    "question": "参道（神社の通路）を歩く際、歩くことが推奨されている場所はどこですか？",
    "questionEn": "Where should you walk on the Sando approach path leading to the shrine?",
    "options": [
      "参道の左右どちらかの「端（はじ）」",
      "参道の「中央線（正中）の真上」",
      "砂利の上を寝転んで進む",
      "境界線の上に境界テープを貼る"
    ],
    "optionsEn": [
      "Along either the left or right edges of the path.",
      "Directly down the absolute center line (Seichu).",
      "Rolling on top of the gravel to advance.",
      "Applying caution tape on top of the border lines."
    ],
    "correctIndex": 0,
    "explanation": "参道の中央は「正中（せいちゅう）」と呼ばれ、神様の通り道とされているため、人間は左右の端を歩くのが礼儀正しいマナーです。",
    "explanationEn": "The center line represents the gods' walkway. Worshippers show respect by walking quietly on the gravel edges."
  },
  "nirei-nihakushu-ichirei": {
    "question": "神社で本殿へ参拝する際の、最も標準的で礼儀正しい作法はどれですか？",
    "questionEn": "What is the standard and polite sequence for praying at Shinto shrines?",
    "options": [
      "二礼二拍手一礼（2回お辞儀、2回拍手、1回お辞儀）",
      "三礼三拍手三礼（3回お辞儀、3回拍手、3回お辞儀）",
      "一礼一拍手一礼（1回お辞儀、1回拍手、1回お辞儀）",
      "拍手のみを行い、お辞儀は一切しない"
    ],
    "optionsEn": [
      "2 Bows, 2 Claps, 1 Bow.",
      "3 Bows, 3 Claps, 3 Bows.",
      "1 Bow, 1 Clap, 1 Bow.",
      "Only clap without bowing at all."
    ],
    "correctIndex": 0,
    "explanation": "神社拝礼の黄金比は「二礼二拍手一礼」です。お辞儀は90度近く深く倒し、拍手は右手を少し下げて叩くのが美しいマナーです。",
    "explanationEn": "The classic sequence is 'Nirei Nihakushu Ichirei' (2 Bows, 2 Claps, 1 Bow). Bow deeply to a 90-degree angle for maximum respect."
  },
  "osaisen": {
    "question": "日本のお賽銭（さいせん）で、日本語の『ご縁がありますように』という語呂合わせから、最も縁起が良いとされる硬貨はどれですか？",
    "questionEn": "Which coin is considered the luckiest for Saisen offerings due to sounding like 'good connection'?",
    "options": [
      "5円玉（ごえんだま）",
      "10円玉（じゅうえんだま）",
      "500円玉（ごひゃくえんだま）",
      "1円玉（いちえんだま）"
    ],
    "optionsEn": [
      "5-yen coin (Go-en).",
      "10-yen coin (Jū-en).",
      "500-yen coin (Gohaku-en).",
      "1-yen coin (Ichi-en)."
    ],
    "correctIndex": 0,
    "explanation": "5円玉は「ご縁（Go-en）」と同じ発音であるため、神仏との素晴らしい出会いや関係を願う縁起の良いお賽銭として最適とされています。",
    "explanationEn": "A 5-yen coin is a pun for 'go-en' (fate/good connections). Conversely, some avoid 10-yen coins as they sound like 'distant fate' (tō-en)."
  },
  "omikuji": {
    "question": "おみくじを引いて「凶（Bad Luck）」が出た場合、どのように処置するのが日本の一般的な風習ですか？",
    "questionEn": "What should you do if you draw a 'Kyo' (bad luck) fortune paper?",
    "options": [
      "境内の指定された「結び所（木やワイヤー）」に結んで、悪い運勢を置いて帰る",
      "ゴミ箱にポイ捨てする",
      "その場で破り捨てて水で洗い流す",
      "神社の人に文句を言って返金を求める"
    ],
    "optionsEn": [
      "Tie it to the designated wooden racks or wire rails to leave the bad luck behind.",
      "Toss it into a public trash can.",
      "Rip it apart immediately and rinse it with water.",
      "Complain to the staff and demand a full refund."
    ],
    "correctIndex": 0,
    "explanation": "悪い運勢が出たおみくじは、境内の結び所に結ぶことで、神仏に厄落としをしてもらうという意味があります。大吉などは持ち帰って財布に入れます。",
    "explanationEn": "Tying bad luck papers to designated cords requests the gods to cleanse it. Keep good fortunes in your pocket or wallet as a protector."
  },
  "goshuin": {
    "question": "神社や寺院を訪れて「御朱印（ごしゅいん）」を手書きで書いてもらいたい場合、どのタイミングで行うのがマナーですか？",
    "questionEn": "When is the correct time to request a 'Goshuin' handwritten seal during your visit?",
    "options": [
      "本殿への「参拝をしっかりと終えた後」",
      "鳥居をくぐる前の「入店してすぐ」",
      "お祈りをしている最中の「本殿の真ん中」",
      "神社から帰宅した翌日の「自宅」"
    ],
    "optionsEn": [
      "After you have fully finished your prayers at the main altar.",
      "Right as you step past the gate, before doing anything else.",
      "While praying, directly at the center of the main hall.",
      "At your home the day after returning from your trip."
    ],
    "correctIndex": 0,
    "explanation": "御朱印は「参拝した証明」として授与される神聖な朱印です。スタンプラリーではないため、必ず先にお参りを済ませてから授与所に行きます。",
    "explanationEn": "Since a Goshuin certifies your prayer, requesting it before greeting the gods is rude. Always complete your main altar prayers first."
  },
  "temple-pray": {
    "question": "お寺（仏教寺院）でお祈りをする際、神社での参拝方法と異なる最大のルールはどれですか？",
    "questionEn": "What is the crucial praying difference at Buddhist temples compared to Shinto shrines?",
    "options": [
      "手を叩いて「音を鳴らしてはいけない」（静かに合掌するだけ）",
      "靴を履いたまま畳の上に上がらなければならない",
      "大声でお経を歌わなければならない",
      "お賽銭を入れてはいけない"
    ],
    "optionsEn": [
      "Do not clap your hands to make sound; simply join palms silently.",
      "You must wear dirty street shoes on top of tatami mats.",
      "You must sing scriptures at the top of your lungs.",
      "You are prohibited from tossing any coins."
    ],
    "correctIndex": 0,
    "explanation": "お寺では柏手（かしわで／拍手）を叩きません。胸の前で両手を静かに合わせる「合掌（がっしょう）」のポーズでお祈りするのが正しいマナーです。",
    "explanationEn": "Never clap your hands at Buddhist temples. Hold your hands flat together in front of your chest (Gassho) and bow silently to pray."
  },
  "ojigi": {
    "question": "本殿の正面でお辞儀をする際、最も敬意が伝わる美しい角度はどれですか？",
    "questionEn": "What is the most respectful and beautiful angle for bowing in front of the main hall?",
    "options": [
      "腰からしっかりと折る「90度（直角）」の深いお辞儀",
      "首だけを前にコクンと下げる「5度」のお辞儀",
      "背中をのけぞらせて上を見上げる「後屈」",
      "片足立ちになってダンスをする「ジャンプ」"
    ],
    "optionsEn": [
      "A deep bow bending clean from the hips to almost 90 degrees.",
      "Nodding your neck forward slightly at about a 5-degree angle.",
      "Bending your upper body backward to look directly up at the sky.",
      "Standing on one leg and doing a quick spin."
    ],
    "correctIndex": 0,
    "explanation": "拝礼の「二礼」で行うお辞儀は、腰から直角（90度）近くまで深くお辞儀をするのが、神仏への最高の敬意を示す美しいマナーです。",
    "explanationEn": "A formal bow (Rei) is a 90-degree bend from the hips with a flat back. It is a beautiful physical display of deep humility."
  },
  "shimenawa": {
    "question": "神社の木や岩に太い縄（しめ縄）が巻かれているのを見かけた場合、正しい認識はどれですか？",
    "questionEn": "What does a thick straw rope (Shimenawa) tied around a tree or rock represent?",
    "options": [
      "その場所が「神聖な結界」であり、手で直接触ってはいけないという印",
      "アスレチックとして上に登って遊ぶための綱引き用のロープ",
      "捨てられたゴミを巻き付けておくための巨大なテープ",
      "神社の外観をおしゃれにするためのファッションベルト"
    ],
    "optionsEn": [
      "A marker of a sacred boundary that must not be physically touched.",
      "A climbing playground rope for sports activities.",
      "A massive utility tape to bundle discarded trash items.",
      "A fashion belt wrapped around to make the shrine look trendy."
    ],
    "correctIndex": 0,
    "explanation": "しめ縄は、そこから先が神仏の宿る「神聖な領域」であることを示す結界です。絶対に直接手で触ったり汚したりしてはいけません。",
    "explanationEn": "It separates the sacred realm from the mundane. Worshippers must never pull or touch Shimenawa ropes, as they represent active deities."
  },
  "komainu": {
    "question": "神社の入り口を守る「狛犬（こまいぬ）」の一対の口の形について、正しい組み合わせはどれですか？",
    "questionEn": "What is the correct combination of mouth shapes for the pair of Komainu lion-dogs?",
    "options": [
      "一方が口を開け（阿）、もう一方が口を閉じている（吽）",
      "両方が完全に目と口を閉じて眠っている",
      "両方がベロを長く出して笑っている",
      "口ではなく耳が大きく開いている"
    ],
    "optionsEn": [
      "One has its mouth wide open ('A'), and the other closed ('Un').",
      "Both have their eyes and mouths tightly shut sleeping.",
      "Both are sticking their tongues out laughing.",
      "Their ears are stretched wide open instead of their mouths."
    ],
    "correctIndex": 0,
    "explanation": "狛犬は「阿（あ／開口）」と「吽（うん／閉口）」の一対で構成されており、万物の始まりと終わり（阿吽の呼吸）を表す魔除けの守護獣です。",
    "explanationEn": "The right dog has its mouth open to voice 'A', the left has it closed for 'Un', symbolizing the beginning and ending of all things."
  },
  "amulet": {
    "question": "授与所で手に入れた「お守り（おまもり）」の絶対的な禁止ルールはどれですか？",
    "questionEn": "What is a strictly forbidden rule regarding your fabric Omamori protective amulet?",
    "options": [
      "巾着袋の紐をほどいて、中身を開けて見てしまうこと",
      "カバンや財布にくくりつけて持ち歩くこと",
      "1年が経過したお守りをお寺や神社に返却すること",
      "合格祈願や健康などの複数の目的のお守りを同時に持つこと"
    ],
    "optionsEn": [
      "Untying the drawstring to open and look inside the pouch.",
      "Tying it to your daily backpack or keeping it in your wallet.",
      "Returning a one-year-old amulet back to a temple/shrine.",
      "Carrying multiple amulets for different wishes at the same time."
    ],
    "correctIndex": 0,
    "explanation": "お守りは袋の中に「神仏のご神体（エネルギー）」が封じ込められています。中を開けて見ると神聖な力が抜けてしまうため、絶対に開けてはいけません。",
    "explanationEn": "The fabric bag seals the divine blessing. Opening the knot to peek inside is highly disrespectful and releases the protective energy."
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
    console.log('⛩️ Starting Shrines & Temples Etiquette SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_shrine.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Shrine data file at src/data/seo_vocab_shrine.js');
        return 0;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_SHRINE;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#e67e22'; // Shrine Orange default

        const quiz = SHRINE_QUIZZES[slug] || {
            question: "神社の正しい参拝方法は？",
            questionEn: "What is the correct way to pray at a Shinto shrine?",
            options: ["二礼二拍手一礼する", "手を叩いて踊る", "大声を出す", "お賽銭を投げつける"],
            optionsEn: ["Perform 2 bows, 2 claps, 1 bow", "Clap and dance", "Shout loud", "Throw coin hard"],
            correctIndex: 0,
            explanation: "神社では「二礼二拍手一礼」、お寺では拍手は叩かずに静かに合掌するのが正しい礼儀です。",
            explanationEn: "Use '2 bows, 2 claps, 1 bow' at shrines. At Buddhist temples, clasp your hands silently without clapping."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `神社・お寺の正しい参拝マナー「${wordRaw}」の意味と実用英会話例文 | ${nameRaw} | Eagle Online`,
                description: `日本の神社仏閣を訪れる前に知っておくべき「${wordRaw}」の正しい作法、手水舎や拝礼ルール、文化的背景とスマートな日本語例文を徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Shrine & Temple Etiquette "${wordRaw}" Meaning, Customs & Phrases | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese shrine custom "${wordRaw}". Copy to clipboard, detailed English explanation, purification hacks, and natural conversation examples for visiting Shinto Shrines and Buddhist Temples.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/shrine/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the Japanese shrine custom "${wordRaw}"?` : `神社仏閣マナー「${wordRaw}」の意味は何ですか？`,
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
                "name": `Japanese Shrine & Temple Etiquette: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Practical Japanese Culture",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Shrine & Temple Customs, Purification Rituals & Etiquette" : "神社とお寺の正しいお参りの作法・手水舎での清め方・御朱印の集め方",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/shrine/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/shrine/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/shrine/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/shrine/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/shrine/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #1e130c 0%, #030201 100%);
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
            text-shadow: 0 0 25px rgba(230, 126, 34, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #1e0903 100%);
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
            box-shadow: 0 6px 20px rgba(230, 126, 34, 0.25);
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
            background: linear-gradient(135deg, ${color} 0%, #1e0903 100%);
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
            box-shadow: 0 6px 20px rgba(230, 126, 34, 0.3);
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
            ⛩️ ${isEn ? `Shrine Guide / ${item.category}` : `神社・お寺マナー / ${item.category}`}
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Shrine Quiz' : '1問限定！和食・神社マナークイズ'}</h2>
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

    console.log(`✅ Pre-rendered ${totalGenerated} Shrines & Temples SEO pages successfully!`);
    return totalGenerated;
}


generateAll().catch(err => {
    console.error(err);
    process.exit(1);
});
