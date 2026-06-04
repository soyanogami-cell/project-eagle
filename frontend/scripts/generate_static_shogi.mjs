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

// 6 Bilingual Quizzes for Shogi Rules & Strategy
const SHOGI_QUIZZES = {
  "osho": {
    "question": "将棋において、捕獲されたら即座にゲーム敗北となる最重要の駒はどれですか？",
    "questionEn": "Which most critical piece in Shogi leads to immediate defeat if captured?",
    "options": [
      "王将 (Osho / King)",
      "飛車 (Hisha / Rook)",
      "角行 (Kaku / Bishop)",
      "歩兵 (Fuhyo / Pawn)"
    ],
    "optionsEn": [
      "Osho (King)",
      "Hisha (Rook)",
      "Kaku (Bishop)",
      "Fuhyo (Pawn)"
    ],
    "correctIndex": 0,
    "explanation": "王将（または玉将）が相手に完全に捕まる（詰む）とゲームは敗北です。チェスのキングに相当します。",
    "explanationEn": "If the Osho (King) is completely trapped (checkmated), the game ends in defeat. It is equivalent to the King in Chess."
  },
  "hisha": {
    "question": "将棋の駒の中で、成ると「竜（竜王）」になり、前後左右に何マスでも進める最も攻撃的な大駒はどれですか？",
    "questionEn": "Which highly offensive major piece moves any distance orthogonally and promotes to a Dragon King?",
    "options": [
      "香車 (Kyosha / Lance)",
      "飛車 (Hisha / Rook)",
      "角行 (Kaku / Bishop)",
      "桂馬 (Keima / Knight)"
    ],
    "optionsEn": [
      "Kyosha (Lance)",
      "Hisha (Rook)",
      "Kaku (Bishop)",
      "Keima (Knight)"
    ],
    "correctIndex": 1,
    "explanation": "飛車は最も強力な大駒の一つで、成ると「竜」になり、周囲1マスの斜め方向の動きも追加されます。",
    "explanationEn": "The Rook (Hisha) is a powerful major piece that promotes to a Dragon (Ryu), gaining 1-space diagonal movement."
  },
  "kaku": {
    "question": "将棋の駒の中で、成ると「馬（竜馬）」になり、斜め四方に何マスでも進めることができる大駒はどれですか？",
    "questionEn": "Which major piece moves diagonally any distance and promotes to a Dragon Horse?",
    "options": [
      "角行 (Kaku / Bishop)",
      "飛車 (Hisha / Rook)",
      "金将 (Kinsho / Gold)",
      "銀将 (Ginsho / Silver)"
    ],
    "optionsEn": [
      "Kaku (Bishop)",
      "Hisha (Rook)",
      "Kinsho (Gold)",
      "Ginsho (Silver)"
    ],
    "correctIndex": 0,
    "explanation": "角行はチェスのビショップに相当し、成ると「馬」になり、周囲1マスの上下左右の動きも追加されます。",
    "explanationEn": "The Bishop (Kaku) corresponds to the Chess Bishop, promoting to a Dragon Horse (Uma) and gaining 1-space orthogonal moves."
  },
  "naru": {
    "question": "将棋において、駒が相手側の「敵陣（奥の3列）」に進んだり出たりする際に、駒をひっくり返してパワーアップできる独自のルールを何と呼びますか？",
    "questionEn": "What unique Shogi rule allows you to flip a piece over to upgrade its performance upon entering or leaving the back three rows?",
    "options": [
      "成る (Naru / Promotion)",
      "打つ (Utsu / Drop)",
      "詰み (Tsumi / Checkmate)",
      "待った (Matta / Takeback)"
    ],
    "optionsEn": [
      "Naru (Promotion)",
      "Utsu (Piece Drop)",
      "Tsumi (Checkmate)",
      "Matta (Takeback)"
    ],
    "correctIndex": 0,
    "explanation": "「成る（なる）」と呼ばれます。歩兵が「と金」に、飛車が「竜」に進化する等の劇的な戦術変化をもたらします。",
    "explanationEn": "It is called 'Naru' (Promotion). It triggers powerful evolutions like Pawns turning into Tokin, or Rooks into Dragons."
  },
  "tsumi": {
    "question": "王将が王手をかけられ、防御することも逃げることも完全に不可能になり、勝敗が決した状態を何と呼びますか？",
    "questionEn": "What is the end-game state called where the King is placed under check and has absolutely no legal escape or defense moves?",
    "options": [
      "王手 (Ohte / Check)",
      "詰み (Tsumi / Checkmate)",
      "千日手 (Sennichite / Repetition Draw)",
      "持将棋 (Jishogi / Impasse)"
    ],
    "optionsEn": [
      "Ohte (Check)",
      "Tsumi (Checkmate)",
      "Sennichite (Repetition Draw)",
      "Jishogi (Impasse)"
    ],
    "correctIndex": 1,
    "explanation": "王が逃げられない完全チェックメイトの状態を「詰み（つみ）」と呼びます。詰みが発生した時点で対局終了です。",
    "explanationEn": "The checkmate state is called 'Tsumi'. Once a Tsumi occurs, the match immediately ends."
  },
  "ohte": {
    "question": "次に相手の王将を捕獲できる一手に達したことを告げ、相手に警告を促すチェックの状態を将棋用語で何と呼びますか？",
    "questionEn": "What is the offensive threat state called that directly attacks the King, warning that it could be captured next turn?",
    "options": [
      "王手 (Ohte / Check)",
      "詰み (Tsumi / Checkmate)",
      "千日手 (Sennichite / Draw)",
      "投了 (Toryo / Resignation)"
    ],
    "optionsEn": [
      "Ohte (Check)",
      "Tsumi (Checkmate)",
      "Sennichite (Draw)",
      "Toryo (Resignation)"
    ],
    "correctIndex": 0,
    "explanation": "王を狙う手を「王手（おうて）」と呼びます。王手をかけられた側は、必ず王手を防ぐか避ける手を打たねばなりません。",
    "explanationEn": "It is called 'Ohte' (Check). The player under check must immediately move their King or block the attack."
  }
};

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
    console.log('🦅 Starting Shogi SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_shogi.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Shogi data file at src/data/seo_vocab_shogi.js');
        return;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_SHOGI;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#e74c3c'; // Fire Red default

        const quiz = SHOGI_QUIZZES[slug] || SHOGI_QUIZZES.osho;

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `将棋の基本用語「${wordRaw}」の意味と戦術・ルール解説 | ${nameRaw} | Eagle Online`,
                description: `将棋・Shogiにおける「${wordRaw}」の正しい動き、ルール上の意味、文化的背景、対局で使える将棋会話フレーズ（日本語・英語・発音付き）を徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Shogi Terms "${wordRaw}" Meaning, Pieces & Strategy Guide | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese Shogi term "${wordRaw}". Copy to clipboard, detailed English explanation, piece movement hacks, and strategic conversation examples.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/shogi/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What does the Shogi term "${wordRaw}" mean?` : `将棋・Shogi用語「${wordRaw}」の意味は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `How does "${wordRaw}" affect the Shogi match?` : `「${wordRaw}」は将棋の対局でどのように作用しますか？`,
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
                "name": `Japanese Shogi & Strategy: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Beginner / Intermediate Practical Shogi Rules",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Shogi Piece Movements, Strategy & Phrases" : "将棋のルール・駒の動かし方・対局のマナー",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/shogi/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/shogi/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/shogi/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/shogi/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/shogi/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #2c1a13 0%, #080302 100%);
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
            text-shadow: 0 0 25px rgba(231, 76, 60, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #200503 100%);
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
            box-shadow: 0 6px 20px rgba(231, 76, 60, 0.25);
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
            background: linear-gradient(135deg, #140503 0%, #080101 100%);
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
        .cvr-floating-banner {
            position: fixed;
            bottom: 24px;
            left: 24px;
            right: 24px;
            background: rgba(15, 5, 4, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #200503 100%);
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
            box-shadow: 0 6px 20px rgba(231, 76, 60, 0.3);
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
            ☖ ${isEn ? `Shogi Piece & Rules / ${item.category}` : `将棋・Shogiルール / ${item.category}`}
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
                📋 <span>${isEn ? 'Copy Piece Terms' : 'コピペ用にコピーする'}</span>
            </button>
        </div>
  
        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">☖ ${isEn ? 'Meaning & Piece Info' : '感覚的な意味と解説'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>
  
        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">💡 ${isEn ? 'Cultural & Historical Context' : '文化的背景・豆知識'}</h2>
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Shogi Quiz' : '1問限定！将棋・Shogiクイズ'}</h2>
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
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, ${color} 0%, #200503 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
                    🚀 ${isEn ? 'Play Real Shogi Game inside App' : 'アプリを無料で始めて将棋対局をプレイする 🚀'}
                </a>
            </div>
        </div>
  
        <!-- Cross links injection -->
        <div class="cross-links-grid">
            ${crossLinksHtml}
        </div>
  
        <div class="footer">
            © ${new Date().getFullYear()} Project Eagle. All Rights Reserved. Custom-built for Shogi Language & Strategy training.
        </div>
    </div>
  
    <!-- CVR Funnel Floating Bar -->
    <div class="cvr-floating-banner" id="conversion-banner">
        <span class="banner-avatar">🦅</span>
        <div class="banner-body">
            <span class="banner-title">${isEn ? 'Want to Play Real Shogi Game?' : '実際に将棋対局をしてみたい？'}</span>
            <span class="banner-text">${isEn ? 'Join Project Eagle completely for free! Play interactive Shogi games and hone your strategy.' : 'Project Eagleなら将棋盤AI対局を完全無料で搭載！実践で駒の動かし方から戦略まで極めよう！'}</span>
        </div>
        <a href="${OFFICIAL_DOMAIN}/app/shogi" class="banner-cta-btn">
            ${isEn ? 'Start Shogi Match ➔' : '将棋対局を始める ➔'}
        </a>
    </div>
  
    <!-- Client-Side CVR Logic -->
    <script>
        const quiz = ${JSON.stringify(quiz)};
        let answered = false;
  
        function copyOnomato() {
            const text = document.getElementById('copy-target').innerText;
            navigator.clipboard.writeText(text).then(() => {
                showToast(text);
            }).catch(err => {
                console.error('Failed to copy text: ', err);
            });
        }
  
        function showToast(text) {
            let toast = document.createElement('div');
            toast.className = 'toast-notification show';
            toast.innerHTML = '📋 <span>' + (window.location.pathname.endsWith('-en') ? 'Copied to Clipboard: ' : 'クリップボードにコピーしました: ') + '<strong>' + text + '</strong></span>';
            document.body.appendChild(toast);
            
            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 400);
            }, 2500);
        }
  
        function checkAnswer(idx) {
            if (answered) return;
            answered = true;
            
            const buttons = document.querySelectorAll('.quiz-option-btn');
            buttons.forEach(b => b.disabled = true);
            
            const selectedBtn = buttons[idx];
            const correctIndex = quiz.correctIndex;
            
            if (idx === correctIndex) {
                selectedBtn.classList.add('correct');
                document.getElementById('feedback-icon').innerText = '🎉';
                document.getElementById('feedback-title').innerText = window.location.pathname.endsWith('-en') ? 'Correct!' : '正解です！';
                document.getElementById('feedback-title').style.color = '#2ecc71';
            } else {
                selectedBtn.classList.add('incorrect');
                buttons[correctIndex].classList.add('correct');
                document.getElementById('feedback-icon').innerText = '❌';
                document.getElementById('feedback-title').innerText = window.location.pathname.endsWith('-en') ? 'Incorrect' : '違います';
                document.getElementById('feedback-title').style.color = '#e74c3c';
            }
            
            document.getElementById('feedback-explanation').innerText = window.location.pathname.endsWith('-en') ? quiz.explanationEn : quiz.explanation;
            document.getElementById('quiz-feedback').style.display = 'block';
        }
  
        // Dynamic scroll funnel pop
        window.addEventListener('scroll', () => {
            const banner = document.getElementById('conversion-banner');
            if (window.scrollY > 300) {
                banner.classList.add('show');
            } else {
                banner.classList.remove('show');
            }
        });
    </script>
  
</body>
</html>`;
  
            ensureDirectoryExistence(fullOutputPath);
            fs.writeFileSync(fullOutputPath, html, 'utf-8');
            totalGenerated++;
        }
    }
  
    console.log(`✅ Pre-rendered ${totalGenerated} Shogi pages.`);
    console.log(`🎉 Shogi Theme generation complete!`);
}

generateAll();
