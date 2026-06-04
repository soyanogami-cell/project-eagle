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
    console.log('🤖 Starting Vending Machine Mechanics SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_vending_machine.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Vending Machine data file at src/data/seo_vocab_vending_machine.js');
        return;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_VENDING_MACHINE;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#0984e3'; 

        const quiz = item.demoQuestions && item.demoQuestions[0] ? item.demoQuestions[0] : {
            question: "日本の自動販売機において、冷たい製品を冷やす際に排出される不要な熱エネルギーを回収し、温かい製品を温めるための熱源として再利用する高度な省エネシステムの名称は何ですか？",
            choices: ["ヒートポンプシステム", "ガスヒーター加熱", "マイクロ波加熱", "太陽光熱レンズ吸熱"],
            answers: ["ヒートポンプシステム"],
            explanation: {
                ja: "排熱を回収して有効利用する「ヒートポンプ」技術により、自販機内部で極めて高効率な熱融通が実現しています。",
                en: "Soya's 'Heat Pump' system harvests waste heat from the refrigeration cycles, channeling it to heat Soya's winter cans."
            }
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `ハイテク自販機「${wordRaw}」の意味とヒートポンプ・硬貨識別解説 | ${nameRaw} | Eagle Online`,
                description: `日本の自動販売機「${wordRaw}」の正しい意味、歴史・起源、排熱回収ヒートポンプ物理と渦電流硬貨非破壊センサー・防犯灯治安インフラ（日本語・英語対訳・クイズ付）を徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Genuine Japanese Vending Machine "${wordRaw}" Heat Pump & Sensor Tech | ${nameRaw} | Eagle Online`,
                description: `Learn the essential high-tech term "${wordRaw}". Dynamic energy recycling, electromagnetic coin validation, and interactive practice quiz included.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/vending_machine/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.resolve(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Robust fallback for English origin key
            const originEn = item.originEn || item[`${slug}-en`] || item[`${slug.replace('-origins', '-origin')}-en`] || item.origin;

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What does the Vending Machine term "${wordRaw}" mean?` : `自動販売機用語「${wordRaw}」の意味は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the origin or history of "${wordRaw}"?` : `「${wordRaw}」の文化的起源・歴史背景は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? originEn : item.origin
                        }
                    }
                ]
            };

            const learningSchema = {
                "@context": "https://schema.org",
                "@type": "LearningResource",
                "name": `Japanese Vending Machine Technology Study: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Intermediate Practical Japanese Infrastructure Etiquette Study",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Vending Machine History, Heat Pump Thermodynamics, Eddy Current Coin Validation, Luminous Safety Design" : "自動販売機の歴史・ヒートポンプ熱力学・電磁誘導コイン選別・夜間防犯照度設計",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/vending_machine/${slug}`
            };

            const quizChoices = quiz.choices;
            const optionsHtml = quizChoices.map((opt, idx) => {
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/vending_machine/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/vending_machine/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/vending_machine/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/vending_machine/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #031424 0%, #000408 100%);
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
            border: 1px solid rgba(9, 132, 227, 0.3);
            color: #00cec9;
            margin-bottom: 20px;
            box-shadow: 0 0 10px rgba(9, 132, 227, 0.05);
        }
        .hero-panel {
            background: rgba(255, 255, 255, 0.02);
            border: 1px solid rgba(9, 132, 227, 0.2);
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
            background: linear-gradient(90deg, #0984e3, #00cec9);
        }
        .kaomoji-display {
            font-size: 2.5rem;
            font-weight: 950;
            margin: 24px 0;
            color: #00cec9;
            text-shadow: 0 0 25px rgba(9, 132, 227, 0.3);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, #0984e3 0%, #05508a 100%);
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
            box-shadow: 0 6px 20px rgba(9, 132, 227, 0.4);
            filter: brightness(1.15);
        }
        .copy-button:active {
            transform: translateY(0) scale(0.98);
        }
        .content-card {
            background: rgba(255, 255, 255, 0.01);
            border: 1px solid rgba(9, 132, 227, 0.08);
            border-radius: 24px;
            padding: 32px;
            margin-bottom: 24px;
            box-shadow: 0 8px 30px rgba(0,0,0,0.2);
        }
        .card-h2 {
            font-size: 1.35rem;
            font-weight: 800;
            color: #00cec9;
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
            white-space: pre-wrap;
        }
        .sub-text {
            font-size: 0.88rem;
            color: rgba(255,255,255,0.4);
            font-style: italic;
            margin-top: 4px;
        }
        .example-box {
            background: rgba(0, 0, 0, 0.25);
            border-left: 4px solid #0984e3;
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
            border-color: #0984e3;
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
            color: #888888;
            text-align: right;
            margin-top: 8px;
        }
        .toast-notification {
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%) translateY(100px);
            background: linear-gradient(135deg, #031424 0%, #000408 100%);
            border: 1px solid #0984e3;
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
            background: rgba(1, 10, 18, 0.5);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(9, 132, 227, 0.2);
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
            background: linear-gradient(90deg, #0984e3, #00cec9);
            border-radius: 20px 20px 0 0;
        }
        .banner-avatar {
            display: inline-block;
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
            color: #00cec9;
            letter-spacing: -0.2px;
        }
        .banner-text {
            font-size: 0.82rem;
            color: rgba(255, 255, 255, 0.7);
            line-height: 1.3;
        }
        .banner-cta-btn {
            background: linear-gradient(135deg, #0984e3 0%, #05508a 100%);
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
            box-shadow: 0 6px 20px rgba(9, 132, 227, 0.4);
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
            border: 1px solid rgba(9, 132, 227, 0.15);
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
            background: rgba(9, 132, 227, 0.05);
            border-color: #0984e3;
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
      
        <span class="badge">
            🤖 ${isEn ? `Infrastructure & Tech / ${item.category}` : `自販機テクノロジー / ${item.category}`}
        </span>
  
        <!-- Hero copy-paste panel -->
        <div class="hero-panel">
            <h1 style="font-size: 1.8rem; font-weight: 950; margin: 0 0 8px 0; letter-spacing: -0.3px; color: #fff;">
                ${wordRaw}
            </h1>
            <p style="font-size: 1.15rem; font-weight: 800; color: #00cec9; margin-top: 4px; margin-bottom: 24px;">
                ${nameRaw}
            </p>
  
            <div class="kaomoji-display" id="copy-target">${wordRaw}</div>
  
            <button class="copy-button" onclick="copyOnomato()">
                📋 <span>${isEn ? 'Copy Vending Term' : 'コピペ用にコピーする'}</span>
            </button>
        </div>
  
        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">🤖 ${isEn ? 'Meaning & Tech Relevance' : '感覚的な意味と解説'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>
  
        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">💡 ${isEn ? 'Historical Origins & Expansion' : '歴史的起源・電撃普及と省エネ物理開発'}</h2>
            <p class="card-text">
                ${isEn ? originEn : item.origin}
            </p>
        </div>
  
        <!-- How to Use Card -->
        <div class="content-card">
            <h2 class="card-h2">💬 ${isEn ? 'Electromagnetic Checks & 5-Meter Safety Lux' : '磁気成分組成センサーと半径5m防犯インフラ'}</h2>
            <div class="card-text">
                ${isEn ? item.howToUseEn : item.howToUse}
            </div>
            <div class="example-box">
                <div style="font-size: 1.2rem; font-weight: bold; color: #fff; line-height: 1.5;">${item.exampleText}</div>
                <div class="sub-text">🔊 ${item.exampleTranslation}</div>
            </div>
        </div>
  
        <!-- Interactive CVR Quiz Card -->
        <div class="content-card quiz-card" id="quiz-container">
            <h2 class="card-h2" style="color: #ffffff;">❓ ${isEn ? 'Bilingual Vending Quiz' : '1問限定！自販機テクノロジークイズ'}</h2>
            <p class="quiz-question" style="font-size: 1.15rem; font-weight: 800; margin-bottom: 20px; color: #fff; line-height: 1.5;">
                ${quiz.question}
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
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, #0984e3 0%, #05508a 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
                    🚀 ${isEn ? 'Explore High-Tech Japan & Smart Infrastructure' : '無料でアプリを始めて日本語・英会話を学ぶ 🚀'}
                </a>
            </div>
        </div>
  
        <!-- Cross links injection -->
        <div class="cross-links-grid">
            ${crossLinksHtml}
        </div>
  
        <div class="footer">
            © ${new Date().getFullYear()} Project Eagle. All Rights Reserved. Custom-built for High-tech Vending.
        </div>
    </div>
  
    <!-- CVR Funnel Floating Bar -->
    <div class="cvr-floating-banner" id="conversion-banner">
        <span class="banner-avatar">🤖</span>
        <div class="banner-body">
            <span class="banner-title">${isEn ? 'Curious About Soya\'s Deep Vending Mechanics?' : '日本の超ハイテク自販機の裏に隠された物理と、街を陰から守る防犯設計をもっと深く知りたい？'}</span>
            <span class="banner-text">${isEn ? 'Join Project Eagle completely for free! Learn dynamic electronics and smart travel hacks.' : 'Project Eagleなら最新AIがあなたの学習を完璧にサポート！英会話から日本最先端のテクノロジー・旅行ハックまで完全無料で学び放題！'}</span>
        </div>
        <a href="${OFFICIAL_DOMAIN}/" class="banner-cta-btn">
            ${isEn ? 'Start Training ➔' : '修行を始める ➔'}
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
            const correctText = quiz.answers[0];
            const selectedText = quiz.choices[idx];
            
            let isCorrect = selectedText === correctText;
            let correctIdx = quiz.choices.indexOf(correctText);
            
            if (isCorrect) {
                selectedBtn.classList.add('correct');
                document.getElementById('feedback-icon').innerText = '🎉';
                document.getElementById('feedback-title').innerText = window.location.pathname.endsWith('-en') ? 'Correct!' : '正解です！';
                document.getElementById('feedback-title').style.color = '#2ecc71';
            } else {
                selectedBtn.classList.add('incorrect');
                if (correctIdx !== -1) buttons[correctIdx].classList.add('correct');
                document.getElementById('feedback-icon').innerText = '❌';
                document.getElementById('feedback-title').innerText = window.location.pathname.endsWith('-en') ? 'Incorrect' : '違います';
                document.getElementById('feedback-title').style.color = '#e74c3c';
            }
            
            document.getElementById('feedback-explanation').innerText = window.location.pathname.endsWith('-en') ? quiz.explanation.en : quiz.explanation.ja;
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
  
    console.log(`✅ Pre-rendered ${totalGenerated} Vending Machine pages.`);
    console.log(`🎉 Vending Machine Theme generation complete!`);
}

generateAll();
