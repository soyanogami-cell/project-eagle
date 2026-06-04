import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// パス解決用の定数
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FRONTEND_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.resolve(FRONTEND_DIR, 'public');

const SPECIAL_THEMES = {
    mindfulness: { name: 'Positive Mindfulness', color: '#10ac84', bg: 'linear-gradient(135deg, #0e1e19 0%, #07100d 100%)', border: 'rgba(16, 172, 132, 0.3)' },
    speaking: { name: 'Active Speaking Trainer', color: '#ff9f43', bg: 'linear-gradient(135deg, #241b14 0%, #130e0a 100%)', border: 'rgba(255, 159, 67, 0.3)' },
};

function ensureDirectoryExistence(filePath) {
    const dirname = path.dirname(filePath);
    if (fs.existsSync(dirname)) return;
    ensureDirectoryExistence(dirname);
    fs.mkdirSync(dirname);
}

// 他の語彙や漢字への関連推奨リンクの自動事前解決
function getRecommendationLinks(level, lang) {
    const items = [
        { type: 'vocab', text: lang === 'ja' ? 'おすすめの重要語彙' : 'Recommended Vocabulary', slug: `vocab/n3/word-1` },
        { type: 'kanji', text: lang === 'ja' ? 'おすすめの漢字練習' : 'Recommended Kanji Practice', slug: `kanji/n3/kanji-1` },
        { type: 'grammar', text: lang === 'ja' ? 'おすすめの文法解説' : 'Recommended Grammar Guide', slug: `grammar/n3/grammar-1` }
    ];
    
    return items.map(item => {
        const path = `/guide/${item.slug}${lang === 'en' ? '-en' : ''}`;
        return `
            <a href="${path}" class="cross-link-card">
                <span class="card-badge">${item.type.toUpperCase()}</span>
                <span class="card-title">${item.text}</span>
                <span class="card-arrow">→</span>
            </a>
        `;
    }).join('\n');
}

async function generateAll() {
    console.log('🦅 [Phase 1.3] Generating Specialized Mindfulness & Speaking SEO pages...');
    let totalGenerated = 0;

    // 1. マインドフルネス・アファメーション (Positive Japanese) のプレレンダリング
    try {
        const fullPath = path.resolve(FRONTEND_DIR, 'src/data/questions_positive_japanese.js');
        if (fs.existsSync(fullPath)) {
            // 動的インポート
            const module = await import(fullPath);
            const categories = {
                'affirmations': module.pos_jp_affirmations || [],
                'sos': module.pos_jp_sos || [],
                'boundaries': module.pos_jp_boundaries || [],
                'relaxed': module.pos_jp_relaxed || [],
                'breathing': module.pos_jp_breathing || []
            };

            const theme = SPECIAL_THEMES.mindfulness;

            for (const [catName, list] of Object.entries(categories)) {
                for (let i = 0; i < list.length; i++) {
                    const item = list[i];
                    const qIndex = i + 1;

                    const nextIndex = qIndex < list.length ? qIndex + 1 : 1;
                    const prevIndex = qIndex > 1 ? qIndex - 1 : list.length;

                    // 問題文の正規化
                    const phraseKanji = (item.kanji && item.kanji[0]) || item.display || 'Mindfulness Phrase';
                    const phraseHira = (item.hiragana && item.hiragana[0]) || '';
                    const phraseEng = (item.english && item.english[0]) || '';
                    const explanationJa = item.explanation?.ja || item.explanation?.en || '';
                    const explanationEn = item.explanation?.en || item.explanation?.ja || '';
                    
                    const options = item.wrong_answers ? [...item.wrong_answers, phraseHira] : [];
                    // シャッフル
                    const shuffledOptions = options.sort(() => Math.random() - 0.5);

                    const languages = [
                        { code: 'ja', suffix: '', title: `心の日本語アファメーション | ${phraseKanji} | Eagle Online`, description: `日本語マインドフルネス・アファメーション「${phraseKanji}」の解説、音声、読み上げ。マインドフルネス日本語学習ゲームで、学習しながら心身をリラックスさせましょう。` },
                        { code: 'en', suffix: '-en', title: `Japanese Mindfulness Phrase | ${phraseKanji} | Eagle Online`, description: `Learn the positive Japanese mindfulness phrase "${phraseKanji}". Detailed cultural explanations, grammatical breakdowns, and high-quality voice reading.` }
                    ];

                    for (const lang of languages) {
                        const isEn = lang.code === 'en';
                        const fileSuffix = lang.suffix;
                        
                        const relativePath = `guide/special/mindfulness/${catName}/q-${qIndex}${fileSuffix}.html`;
                        const fullOutputPath = path.join(PUBLIC_DIR, relativePath);
                        
                        // 関連リンク
                        const prevPath = `/guide/special/mindfulness/${catName}/q-${prevIndex}${fileSuffix}`;
                        const nextPath = `/guide/special/mindfulness/${catName}/q-${nextIndex}${fileSuffix}`;
                        const crossLinksHtml = getRecommendationLinks('jlpt-n3', lang.code);

                        const html = `<!doctype html>
<html lang="${lang.code}">
<head>
    <meta charset="utf-8"/>
    <title>${lang.title}</title>
    <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/>
    <meta name="description" content="${lang.description}"/>
    <link rel="canonical" href="https://soya-eagle-online.com/guide/special/mindfulness/${catName}/q-${qIndex}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/special/mindfulness/${catName}/q-${qIndex}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/special/mindfulness/${catName}/q-${qIndex}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/special/mindfulness/${catName}/q-${qIndex}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&family=Noto+Sans+JP:wght@400;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: ${theme.bg};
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
        }
        .badge {
            display: inline-block;
            padding: 6px 14px;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 1px;
            background: rgba(255,255,255,0.08);
            border: 1px solid ${theme.color};
            color: ${theme.color};
            margin-bottom: 20px;
        }
        .section-badge {
            display: inline-block;
            padding: 4px 10px;
            border-radius: 8px;
            font-size: 0.75rem;
            font-weight: 700;
            background: rgba(255, 255, 255, 0.05);
            color: #a4b0be;
            margin-left: 10px;
        }
        .glass-panel {
            background: rgba(255, 255, 255, 0.03);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.05);
            border-radius: 24px;
            padding: 35px;
            margin-bottom: 30px;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
            text-align: center;
        }
        .mindfulness-word {
            font-size: 2.5rem;
            font-weight: 800;
            line-height: 1.5;
            margin-top: 0;
            margin-bottom: 20px;
            color: #ffffff;
            letter-spacing: -0.5px;
        }
        .mindfulness-sub {
            font-size: 1.3rem;
            color: #a4b0be;
            margin-bottom: 35px;
        }
        .options-list {
            display: flex;
            flex-direction: column;
            gap: 15px;
            max-width: 500px;
            margin: 0 auto 30px auto;
        }
        .option-button {
            background: rgba(255, 255, 255, 0.02);
            border: 1px solid rgba(255, 255, 255, 0.08);
            color: #f1f2f6;
            padding: 16px 24px;
            border-radius: 16px;
            font-size: 1.1rem;
            font-weight: 600;
            text-align: center;
            cursor: pointer;
            transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .option-button:hover {
            background: rgba(255, 255, 255, 0.05);
            border-color: ${theme.color};
            transform: translateY(-2px);
        }
        .option-button.correct {
            background: rgba(46, 204, 113, 0.15) !important;
            border-color: #2ecc71 !important;
            color: #2ecc71 !important;
            font-weight: 800;
        }
        .option-button.incorrect {
            background: rgba(231, 76, 60, 0.15) !important;
            border-color: #e74c3c !important;
            color: #e74c3c !important;
        }
        .explanation-panel {
            display: none;
            margin-top: 30px;
            padding-top: 30px;
            border-top: 1px solid rgba(255, 255, 255, 0.08);
            text-align: left;
            animation: fadeIn 0.4s ease forwards;
        }
        .explanation-title {
            font-size: 1.2rem;
            font-weight: 800;
            color: ${theme.color};
            margin-top: 0;
            margin-bottom: 15px;
        }
        .explanation-text {
            font-size: 1.05rem;
            line-height: 1.7;
            color: #ced6e0;
        }
        .tts-button {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            color: #ffffff;
            padding: 8px 16px;
            border-radius: 12px;
            font-size: 0.9rem;
            font-weight: 700;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 8px;
            margin-bottom: 20px;
            transition: all 0.2s ease;
        }
        .tts-button:hover {
            background: rgba(255, 255, 255, 0.1);
            border-color: ${theme.color};
        }
        .navigation-row {
            display: flex;
            justify-content: space-between;
            margin-top: 40px;
            margin-bottom: 50px;
        }
        .nav-button {
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.08);
            color: #f1f2f6;
            padding: 12px 24px;
            border-radius: 14px;
            text-decoration: none;
            font-size: 0.95rem;
            font-weight: 600;
            transition: all 0.2s ease;
        }
        .nav-button:hover {
            border-color: ${theme.color};
            background: rgba(255, 255, 255, 0.06);
        }
        .cross-links-title {
            font-size: 1.2rem;
            font-weight: 800;
            margin-bottom: 20px;
            color: #ffffff;
            letter-spacing: 0.5px;
        }
        .cross-links-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 15px;
        }
        @media(min-width: 600px) {
            .cross-links-grid {
                grid-template-columns: repeat(3, 1fr);
            }
        }
        .cross-link-card {
            background: rgba(255, 255, 255, 0.02);
            border: 1px solid rgba(255, 255, 255, 0.05);
            border-radius: 16px;
            padding: 20px;
            text-decoration: none;
            color: #f1f2f6;
            transition: all 0.25s ease;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            min-height: 120px;
        }
        .cross-link-card:hover {
            background: rgba(255, 255, 255, 0.04);
            border-color: ${theme.color};
            transform: translateY(-3px);
        }
        .card-badge {
            font-size: 0.7rem;
            font-weight: 800;
            color: ${theme.color};
            letter-spacing: 1px;
            margin-bottom: 10px;
            display: inline-block;
        }
        .card-title {
            font-size: 0.95rem;
            font-weight: 700;
            line-height: 1.4;
        }
        .card-arrow {
            text-align: right;
            margin-top: 15px;
            font-weight: 800;
            color: ${theme.color};
        }
        #confetti-canvas {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            pointer-events: none;
            z-index: 9999;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
    </style>
</head>
<body>
    <canvas id="confetti-canvas"></canvas>
    
    <div class="container">
        <div class="badge">
            🧘 ${theme.name}
            <span class="section-badge">${catName.toUpperCase()}</span>
        </div>
        
        <div class="glass-panel">
            <h1 class="mindfulness-word">${phraseKanji}</h1>
            <div class="mindfulness-sub">✨ ${phraseEng}</div>
            
            ${shuffledOptions.length > 0 ? `
                <div class="options-list">
                    ${shuffledOptions.map(opt => `
                        <button class="option-button" onclick="selectOption(this, '${opt === phraseHira}', '${phraseHira}')">
                            <span>${opt}</span>
                        </button>
                    `).join('')}
                </div>
            ` : ''}
            
            <button class="tts-button" onclick="speakText()">
                🔊 ${isEn ? 'Listen Voice' : '音声を聴く'}
            </button>
            
            <div id="explanation" class="explanation-panel">
                <h3 class="explanation-title">💡 ${isEn ? 'Mindful Guidance' : '心のガイダンス'}</h3>
                <div class="explanation-text">
                    ${isEn ? explanationEn : explanationJa}
                </div>
            </div>
        </div>
        
        <div class="navigation-row">
            <a href="${prevPath}" class="nav-button">← ${isEn ? 'Previous' : '前のアファメーション'}</a>
            <a href="${nextPath}" class="nav-button">${isEn ? 'Next' : '次のアファメーション'} →</a>
        </div>
        
        <div style="margin-top: 50px;">
            <h2 class="cross-links-title">🔗 ${isEn ? 'Recommended Learning Links' : 'このレベルの別学習リソース'}</h2>
            <div class="cross-links-grid">
                ${crossLinksHtml}
            </div>
        </div>
    </div>

    <!-- Confetti & Speech Engine (Vanilla JS preloaded) -->
    <script>
        // TTS 音声読み上げ
        function speakText() {
            if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
                const text = "${phraseKanji.replace(/"/g, '\\"')}";
                const utterance = new SpeechSynthesisUtterance(text);
                
                const voices = window.speechSynthesis.getVoices();
                utterance.lang = 'ja-JP';
                const selectedVoice = voices.find(v => v.lang.startsWith('ja') && (v.name.includes('Kyoko') || v.name.includes('Google') || v.name.includes('Siri')));
                
                if (selectedVoice) utterance.voice = selectedVoice;
                utterance.pitch = 0.95; // 瞑想なので低めの落ち着いた声
                utterance.rate = 0.85;  // 瞑想なのでゆっくり
                
                window.speechSynthesis.speak(utterance);
            }
        }
        
        // 正誤判定＆解説パネル表示
        let answered = false;
        function selectOption(button, isCorrect, correctText) {
            if (answered) return;
            answered = true;
            
            const buttons = document.querySelectorAll('.option-button');
            buttons.forEach(btn => {
                const btnText = btn.querySelector('span').innerText;
                if (btnText === correctText) {
                    btn.classList.add('correct');
                } else if (btn === button) {
                    btn.classList.add('incorrect');
                }
            });
            
            document.getElementById('explanation').style.display = 'block';
            
            if (isCorrect === 'true') {
                startConfetti();
            }
        }

        // 超軽量パーティクルシミュレータ (Vanilla Confetti)
        function startConfetti() {
            const canvas = document.getElementById('confetti-canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            
            const particles = [];
            const colors = ['#10ac84', '#1dd1a1', '#10ac84', '#00d2d3', '#01a3a4', '#54a0ff'];
            
            for (let i = 0; i < 80; i++) {
                particles.push({
                    x: canvas.width / 2,
                    y: canvas.height * 0.8,
                    vx: (Math.random() - 0.5) * 12,
                    vy: (Math.random() - 1.2) * 16,
                    size: Math.random() * 6 + 3,
                    color: colors[Math.floor(Math.random() * colors.length)],
                    alpha: 1,
                    decay: Math.random() * 0.01 + 0.008
                });
            }
            
            function animate() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                let alive = false;
                
                particles.forEach(p => {
                    if (p.alpha > 0) {
                        alive = true;
                        p.x += p.vx;
                        p.y += p.vy;
                        p.vy += 0.3; // マイルドな重力
                        p.alpha -= p.decay;
                        
                        ctx.save();
                        ctx.globalAlpha = p.alpha;
                        ctx.fillStyle = p.color;
                        ctx.beginPath();
                        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.restore();
                    }
                });
                
                if (alive) requestAnimationFrame(animate);
            }
            animate();
        }

        if ('speechSynthesis' in window) {
            window.speechSynthesis.getVoices();
            window.speechSynthesis.onvoiceschanged = function() {
                window.speechSynthesis.getVoices();
            };
        }
    </script>
</body>
</html>`;

                        ensureDirectoryExistence(fullOutputPath);
                        fs.writeFileSync(fullOutputPath, html, 'utf8');
                        totalGenerated++;
                    }

                    // SPAハイドレーション用JSONの書き出し
                    const jsonPath = path.join(PUBLIC_DIR, `guide/special-data/mindfulness/${catName}/q-${qIndex}.json`);
                    ensureDirectoryExistence(jsonPath);
                    fs.writeFileSync(jsonPath, JSON.stringify(item, null, 2), 'utf8');
                }
            }
        }
    } catch (e) {
        console.error('Error rendering mindfulness pages:', e);
    }

    // 2. スピーキングロールプレイシナリオ (Speaking Scenarios) のプレレンダリング
    try {
        const fullPath = path.resolve(FRONTEND_DIR, 'src/data/speaking_scenarios.js');
        if (fs.existsSync(fullPath)) {
            const module = await import(fullPath);
            const scenarios = module.SPEAKING_SCENARIOS || [];

            const theme = SPECIAL_THEMES.speaking;

            for (let i = 0; i < scenarios.length; i++) {
                const scenario = scenarios[i];
                const sId = scenario.id;

                const languages = [
                    { code: 'ja', suffix: '', title: `日本語日常スピーキング練習 | ${scenario.title} | Eagle Online`, description: `場面別の日本語会話スピーキングロールプレイ練習ガイド。「${scenario.title}」の目標、フレーズ、AIとの対話シミュレータで、日本語カンバセーションをマスター！` },
                    { code: 'en', suffix: '-en', title: `Japanese Speaking Roleplay | ${scenario.title} | Eagle Online`, description: `Practice Japanese conversational speaking for "${scenario.title}". Detailed roleplay setups, interactive mission goals, and high-quality voice guides.` }
                ];

                for (const lang of languages) {
                    const isEn = lang.code === 'en';
                    const fileSuffix = lang.suffix;
                    
                    const relativePath = `guide/special/speaking/${sId}${fileSuffix}.html`;
                    const fullOutputPath = path.join(PUBLIC_DIR, relativePath);
                    
                    const crossLinksHtml = getRecommendationLinks('jlpt-n3', lang.code);

                    const html = `<!doctype html>
<html lang="${lang.code}">
<head>
    <meta charset="utf-8"/>
    <title>${lang.title}</title>
    <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/>
    <meta name="description" content="${lang.description}"/>
    <link rel="canonical" href="https://soya-eagle-online.com/guide/special/speaking/${sId}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&family=Noto+Sans+JP:wght@400;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: ${theme.bg};
            color: #f1f2f6;
            font-family: 'Outfit', 'Noto Sans JP', sans-serif;
            margin: 0;
            padding: 0;
            min-height: 100vh;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            padding: 40px 20px;
        }
        .badge {
            display: inline-block;
            padding: 6px 14px;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 1px;
            background: rgba(255,255,255,0.08);
            border: 1px solid ${theme.color};
            color: ${theme.color};
            margin-bottom: 20px;
        }
        .difficulty-badge {
            display: inline-block;
            padding: 4px 10px;
            border-radius: 8px;
            font-size: 0.75rem;
            font-weight: 700;
            background: rgba(255, 159, 67, 0.1);
            color: #ff9f43;
            margin-left: 10px;
        }
        .glass-panel {
            background: rgba(255, 255, 255, 0.03);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.05);
            border-radius: 24px;
            padding: 35px;
            margin-bottom: 30px;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
        }
        .header-row {
            display: flex;
            align-items: center;
            gap: 20px;
            margin-bottom: 25px;
        }
        .icon {
            font-size: 3rem;
        }
        h1 {
            font-size: 2rem;
            font-weight: 800;
            margin: 0;
            color: #ffffff;
        }
        .context-text {
            font-size: 1.1rem;
            line-height: 1.7;
            color: #ced6e0;
            margin-bottom: 30px;
        }
        .setup-box {
            background: rgba(0, 0, 0, 0.2);
            border-left: 4px solid ${theme.color};
            padding: 20px;
            border-radius: 12px;
            margin-bottom: 30px;
        }
        .setup-title {
            font-weight: 800;
            color: #ffffff;
            margin-bottom: 10px;
        }
        .goals-title {
            font-size: 1.2rem;
            font-weight: 800;
            margin-bottom: 15px;
            color: ${theme.color};
        }
        .goals-list {
            margin: 0;
            padding-left: 20px;
            display: flex;
            flex-direction: column;
            gap: 12px;
        }
        .goal-item {
            font-size: 1.05rem;
            line-height: 1.5;
            color: #f1f2f6;
        }
        .action-button {
            display: block;
            width: 100%;
            max-width: 300px;
            margin: 40px auto 20px auto;
            background: ${theme.color};
            color: #ffffff;
            text-align: center;
            padding: 16px 24px;
            border-radius: 16px;
            font-size: 1.1rem;
            font-weight: 800;
            text-decoration: none;
            box-shadow: 0 10px 20px rgba(255, 159, 67, 0.2);
            transition: all 0.25s ease;
        }
        .action-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 15px 30px rgba(255, 159, 67, 0.4);
        }
        .cross-links-title {
            font-size: 1.2rem;
            font-weight: 800;
            margin-bottom: 20px;
            color: #ffffff;
            letter-spacing: 0.5px;
        }
        .cross-links-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 15px;
        }
        @media(min-width: 600px) {
            .cross-links-grid {
                grid-template-columns: repeat(3, 1fr);
            }
        }
        .cross-link-card {
            background: rgba(255, 255, 255, 0.02);
            border: 1px solid rgba(255, 255, 255, 0.05);
            border-radius: 16px;
            padding: 20px;
            text-decoration: none;
            color: #f1f2f6;
            transition: all 0.25s ease;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            min-height: 120px;
        }
        .cross-link-card:hover {
            background: rgba(255, 255, 255, 0.04);
            border-color: ${theme.color};
            transform: translateY(-3px);
        }
        .card-badge {
            font-size: 0.7rem;
            font-weight: 800;
            color: ${theme.color};
            letter-spacing: 1px;
            margin-bottom: 10px;
            display: inline-block;
        }
        .card-title {
            font-size: 0.95rem;
            font-weight: 700;
            line-height: 1.4;
        }
        .card-arrow {
            text-align: right;
            margin-top: 15px;
            font-weight: 800;
            color: ${theme.color};
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="badge">
            🎙️ ${theme.name}
            <span class="difficulty-badge">${scenario.difficulty}</span>
        </div>
        
        <div class="glass-panel">
            <div class="header-row">
                <span class="icon">${scenario.icon || '💬'}</span>
                <h1>${scenario.title}</h1>
            </div>
            
            <p class="context-text">${scenario.context}</p>
            
            <div class="setup-box">
                <div class="setup-title">🚀 ${isEn ? 'Start Guidance' : '初期ガイダンス'}</div>
                <div style="line-height: 1.6; color: #ced6e0;">
                    ${isEn ? scenario.setupMessage.english : scenario.setupMessage.japanese}
                </div>
            </div>
            
            <div class="goals-title">🎯 ${isEn ? 'Mission Goals' : '達成ミッション'}</div>
            <ul class="goals-list">
                ${scenario.goals.map(goal => `
                    <li class="goal-item">${goal}</li>
                `).join('')}
            </ul>
            
            <a href="/app/roleplay/${sId}" class="action-button">
                ${isEn ? 'Start AI Roleplay' : 'AI会話レッスン開始'}
            </a>
        </div>
        
        <div style="margin-top: 50px;">
            <h2 class="cross-links-title">🔗 ${isEn ? 'Recommended Learning Links' : 'このレベルの別学習リソース'}</h2>
            <div class="cross-links-grid">
                ${crossLinksHtml}
            </div>
        </div>
    </div>
</body>
</html>`;

                    ensureDirectoryExistence(fullOutputPath);
                    fs.writeFileSync(fullOutputPath, html, 'utf8');
                    totalGenerated++;
                }

                // SPAハイドレーション用JSONの書き出し
                const jsonPath = path.join(PUBLIC_DIR, `guide/special-data/speaking/${sId}.json`);
                ensureDirectoryExistence(jsonPath);
                fs.writeFileSync(jsonPath, JSON.stringify(scenario, null, 2), 'utf8');
            }
        }
    } catch (e) {
        console.error('Error rendering speaking scenario pages:', e);
    }

    console.log(`✅ [Phase 1.3] Completed. Generated ${totalGenerated} Specialized pages.`);
    return totalGenerated;
}

generateAll().catch(e => {
    console.error('Error in static specialized generator:', e);
    process.exit(1);
});
