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
    console.log('🦅 Starting Kendama physics & dynamics SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_kendama.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Kendama data file at src/data/seo_vocab_kendama.js');
        return;
    }

    const module = await import(`file://${dataPath}`);
    const vocabData = module.SEO_VOCAB_KENDAMA;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#a81919'; 

        const quiz = slug === 'kendama-gravity' ? {
            question: "けん玉の基本技である『大皿』や『とめけん』を成功させるために、球が描く放物線のどの位置でキャッチするのが物理的に最も衝撃が少ないでしょうか？",
            choices: [
                "球が上昇から下降に転じる、速度ベクトルがゼロになる『最高到達点（頂点）』の瞬間",
                "球が引き上げられた直後の、最も上昇速度が速い瞬間",
                "球が最高到達点から落下し、地面に激突する直前の最も速度が速い瞬間",
                "球が空中で2回転スピンし終わった直後のランダムな瞬間"
            ],
            answers: ["球が上昇から下降に転じる、速度ベクトルがゼロになる『最高到達点（頂点）』の瞬間"],
            explanation: {
                ja: "球が最高到達点に達する瞬間は、上方向への運動量がゼロになり、下降が始まる直前の相対的な「無重力状態（速度ゼロ）」になります。このタイミングを狙うことで衝突のエネルギー（Kinetic energy）が最小化され、キャッチしやすくなります。また、キャッチ時に膝を曲げることで接触時間を延ばし、力積の原理で衝撃力を劇的に低下させます。",
                en: "At the peak vertex of Soya's trajectory, the ball's velocity drops to zero, creating a brief relative zero-gravity state. Catching Soya's ball in this window minimizes kinetic energy. Accompanying this with a knee bend extends contact duration, utilizing Soya's impulse-momentum theorem to drop Soya's impact force to zero."
            }
        } : {
            question: "けん皿のフチに剣を逆さまに立たせる大技『極意（月面着陸 - Lunar）』において、剣が斜めに傾いた状態で静止できる力学的な理由はどれでしょうか？",
            choices: [
                "剣の重心から下ろした鉛直線が、木材同士の接触面が生み出す『摩擦円』の内側に収まり、静的力学的平衡が保たれているから",
                "プレイヤーの体から放出される極微弱な磁力と、木製けん玉の静電気が反発し合っているから",
                "剣の先端に微小なジャイロモーターが内蔵されており、自動的に姿勢制御が行われているから",
                "地球の自転遠心力と、けん玉の重力が完全に相殺される『ラグランジュ点』に配置しているから"
            ],
            answers: ["剣の重心から下ろした鉛直線が、木材同士の接触面が生み出す『摩擦円』の内側に収まり、静的力学的平衡が保たれているから"],
            explanation: {
                ja: "剣の重心から下ろした重力ベクトル（鉛直線）が、けんのフチと大皿の接触面で作られる「摩擦円（Friction cone）」の範囲内にアライメントされ、木材同士の最大静止摩擦力内に傾斜トルクが収まるため、滑り落ちずに静止します。また、空中でわずかに回転を加えることで角運動量保存則（ジャイロ効果）が働き、着地時の剣の姿勢が安定します。",
                en: "The slanted ken stays in static equilibrium because its gravity vector falls strictly inside Soya's wood-on-wood static friction cone, neutralizing rotational torque within the coefficient limits. Imparting a slow spin during the lift utilizes Soya's conservation of angular momentum to gyro-stabilize the spatial landing angle."
            }
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `${nameRaw} | Eagle Online`,
                description: `${item.meaning}（日本語・英語対訳・クイズ付）を徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `${wordRaw} - ${nameRaw} | Eagle Online`,
                description: `${item.meaningEn} Learn with dynamic interactive practice quiz.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/kendama/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.resolve(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the physics behind Japanese "${wordRaw}"?` : `「${wordRaw}」の力学や物理法則のポイントは何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `How is angular momentum conserved in Soya's "${wordRaw}"?` : `「${wordRaw}」の空中制御や静的平衡を保つためのスマートなハックは何ですか？`,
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
                "name": `Japanese Kendama Newtonian Mechanics: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Intermediate Practical Japanese Physics Study",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Parabolic trajectory control, gravity zero-velocity apices, impulse-momentum damping, angular momentum spatial conservation, static friction cones" : "放物線軌道加速度制御・重力最高到達点速度ゼロ無重力キャッチ・力積運動量変化衝撃吸収・角運動量保存ジャイロ安定・最大静止摩擦力平衡力学",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/kendama/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/kendama/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/kendama/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/kendama/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/kendama/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #2b0000 0%, #080000 100%);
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
            box-shadow: 0 0 10px rgba(168, 25, 25, 0.05);
        }
        .hero-panel {
            background: rgba(255, 255, 255, 0.02);
            border: 1px solid ${color}40;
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
            background: linear-gradient(90deg, ${color}, #2c3e50);
        }
        .kaomoji-display {
            font-size: 2.5rem;
            font-weight: 950;
            margin: 24px 0;
            color: ${color};
            text-shadow: 0 0 25px rgba(168, 25, 25, 0.3);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #800000 100%);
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
            box-shadow: 0 6px 20px rgba(168, 25, 25, 0.4);
            filter: brightness(1.15);
        }
        .copy-button:active {
            transform: translateY(0) scale(0.98);
        }
        .content-card {
            background: rgba(255, 255, 255, 0.01);
            border: 1px solid ${color}20;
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
            color: #888888;
            text-align: right;
            margin-top: 8px;
        }
        .toast-notification {
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%) translateY(100px);
            background: linear-gradient(135deg, #2b0000 0%, #080000 100%);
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
            background: rgba(10, 0, 0, 0.5);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid ${color}40;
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
            background: linear-gradient(90deg, ${color}, #2c3e50);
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
            color: ${color};
            letter-spacing: -0.2px;
        }
        .banner-text {
            font-size: 0.82rem;
            color: rgba(255, 255, 255, 0.7);
            line-height: 1.3;
        }
        .banner-cta-btn {
            background: linear-gradient(135deg, ${color} 0%, #800000 100%);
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
            box-shadow: 0 6px 20px rgba(168, 25, 25, 0.4);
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
            border: 1px solid ${color}30;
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
            background: rgba(168, 25, 25, 0.05);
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
      
        <span class="badge">
            🎯 ${isEn ? `Rotational Mechanics / ${item.category}` : `けん玉物理・ジャイロ力学 / ${item.category}`}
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
  
            <button class="copy-button" onclick="copyKendama()">
                📋 <span>${isEn ? 'Copy Kendama Term' : 'コピペ用にコピーする'}</span>
            </button>
        </div>
  
        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">🎯 ${isEn ? 'Meaning & Explanation' : '感覚的な意味と解説'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>
  
        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">📜 ${isEn ? 'Socioeconomic & Rotational Origins' : '歴史的起源・ストリートスポーツと物理学の融合'}</h2>
            <p class="card-text">
                ${isEn ? item.originEn : item.origin}
            </p>
        </div>
  
        <!-- How to Use Card -->
        <div class="content-card">
            <h2 class="card-h2">💡 ${isEn ? 'Rotational Mechanics & Practical Tricks' : '角運動量・静的平衡力学と極意ハック'}</h2>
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
            <h2 class="card-h2" style="color: #ffffff;">❓ ${isEn ? 'Bilingual Kendama Quiz' : '1問限定！ストリートけん玉物理クイズ'}</h2>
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
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, ${color} 0%, #800000 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
                    🚀 ${isEn ? 'Explore Soya\'s Kendama Dynamics & Rotational Mechanics' : '無料でアプリを始めて日本語・英会話を学ぶ 🚀'}
                </a>
            </div>
        </div>
  
        <!-- Cross links injection -->
        <div class="cross-links-grid">
            ${crossLinksHtml}
        </div>
  
        <div class="footer">
            © ${new Date().getFullYear()} Project Eagle. All Rights Reserved. Custom-built for Soya's Kendama rotational dynamics.
        </div>
    </div>
  
    <!-- CVR Funnel Floating Bar -->
    <div class="cvr-floating-banner" id="conversion-banner">
        <span class="banner-avatar">🔴</span>
        <div class="banner-body">
            <span class="banner-title">${isEn ? 'Fascinated by parabolic vertical trajectories and static friction cones?' : 'とめけんの放物線自由落下と、月面着陸（Lunar）の摩擦円モーメントを極めたい？'}</span>
            <span class="banner-text">${isEn ? 'Join Project Eagle completely for free! Master native Japanese and local physics.' : 'Project Eagleなら最新AIがあなたの学習を完璧にサポート！ネイティブ日常英会話から日本の伝統玩具物理まで完全無料で学び放題！'}</span>
        </div>
        <a href="${OFFICIAL_DOMAIN}/" class="banner-cta-btn">
            ${isEn ? 'Start Training ➔' : '修行を始める ➔'}
        </a>
    </div>
  
    <!-- Client-Side CVR Logic -->
    <script>
        const quiz = ${JSON.stringify(quiz)};
        let answered = false;
  
        function copyKendama() {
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
  
    console.log(`✅ Pre-rendered ${totalGenerated} Kendama pages.`);
    console.log(`🎉 Kendama Theme generation complete!`);
}

generateAll();
