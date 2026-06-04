import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// パス解決用の定数
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FRONTEND_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.resolve(FRONTEND_DIR, 'public');

const BRAND_THEMES = {
    'jlpt-n1': { name: 'JLPT N1', color: '#ff4b5c', bg: 'linear-gradient(135deg, #1f1f38 0%, #111122 100%)', border: 'rgba(255, 75, 92, 0.3)' },
    'jlpt-n2': { name: 'JLPT N2', color: '#ff9233', bg: 'linear-gradient(135deg, #201a15 0%, #111119 100%)', border: 'rgba(255, 146, 51, 0.3)' },
    'jlpt-n3': { name: 'JLPT N3', color: '#33b3a6', bg: 'linear-gradient(135deg, #152220 0%, #0d1615 100%)', border: 'rgba(51, 179, 166, 0.3)' },
    'jlpt-n4': { name: 'JLPT N4', color: '#4b7bec', bg: 'linear-gradient(135deg, #151b2d 0%, #0d101b 100%)', border: 'rgba(75, 123, 236, 0.3)' },
    'jlpt-n5': { name: 'JLPT N5', color: '#a55eea', bg: 'linear-gradient(135deg, #1c152a 0%, #110d1a 100%)', border: 'rgba(165, 94, 234, 0.3)' },
    'toeic-500': { name: 'TOEIC 500', color: '#0fbcf9', bg: 'linear-gradient(135deg, #0e2029 0%, #081218 100%)', border: 'rgba(15, 188, 249, 0.3)' },
    'toeic-600': { name: 'TOEIC 600', color: '#0fbcf9', bg: 'linear-gradient(135deg, #0e2029 0%, #081218 100%)', border: 'rgba(15, 188, 249, 0.3)' },
    'toeic-700': { name: 'TOEIC 700', color: '#0fbcf9', bg: 'linear-gradient(135deg, #0e2029 0%, #081218 100%)', border: 'rgba(15, 188, 249, 0.3)' },
    'toeic-800': { name: 'TOEIC 800', color: '#0fbcf9', bg: 'linear-gradient(135deg, #0e2029 0%, #081218 100%)', border: 'rgba(15, 188, 249, 0.3)' },
    'toeic-900': { name: 'TOEIC 900', color: '#0fbcf9', bg: 'linear-gradient(135deg, #0e2029 0%, #081218 100%)', border: 'rgba(15, 188, 249, 0.3)' },
    'eiken-5': { name: 'Eiken Grade 5', color: '#2ecc71', bg: 'linear-gradient(135deg, #14241b 0%, #0c1610 100%)', border: 'rgba(46, 204, 113, 0.3)' },
    'eiken-4': { name: 'Eiken Grade 4', color: '#2ecc71', bg: 'linear-gradient(135deg, #14241b 0%, #0c1610 100%)', border: 'rgba(46, 204, 113, 0.3)' },
    'eiken-3': { name: 'Eiken Grade 3', color: '#2ecc71', bg: 'linear-gradient(135deg, #14241b 0%, #0c1610 100%)', border: 'rgba(46, 204, 113, 0.3)' },
    'eiken-pre2': { name: 'Eiken Grade Pre-2', color: '#2ecc71', bg: 'linear-gradient(135deg, #14241b 0%, #0c1610 100%)', border: 'rgba(46, 204, 113, 0.3)' },
    'eiken-2': { name: 'Eiken Grade 2', color: '#2ecc71', bg: 'linear-gradient(135deg, #14241b 0%, #0c1610 100%)', border: 'rgba(46, 204, 113, 0.3)' },
    'eiken-pre1': { name: 'Eiken Grade Pre-1', color: '#2ecc71', bg: 'linear-gradient(135deg, #14241b 0%, #0c1610 100%)', border: 'rgba(46, 204, 113, 0.3)' },
};

function ensureDirectoryExistence(filePath) {
    const dirname = path.dirname(filePath);
    if (fs.existsSync(dirname)) return;
    ensureDirectoryExistence(dirname);
    fs.mkdirSync(dirname);
}

// 動的にディレクトリ内をスキャンしてデータファイルを直接 import するロジック
// これにより、拡張子自動補完のない Node.js の ESM 制限を100%回避します
async function collectAllMockData() {
    const dataList = []; // { level, mockId, rawQuestions: [] }

    // スキャン対象フォルダ
    const targetLevels = [
        { key: 'jlpt-n5', dir: 'src/data/courses/jlpt_n5' },
        { key: 'jlpt-n4', dir: 'src/data/courses/jlpt_n4' },
        { key: 'jlpt-n3', dir: 'src/data/courses/jlpt_n3' },
        { key: 'jlpt-n2', dir: 'src/data/courses/jlpt_n2' },
        { key: 'jlpt-n1', dir: 'src/data/courses/jlpt_n1' },
        { key: 'eiken-5', dir: 'src/data/courses/eiken_5' },
        { key: 'eiken-4', dir: 'src/data/courses/eiken_4' },
        { key: 'eiken-3', dir: 'src/data/courses/eiken_3' },
        { key: 'eiken-pre2', dir: 'src/data/courses/eiken_pre2' },
        { key: 'eiken-2', dir: 'src/data/courses/eiken_2' },
        { key: 'eiken-pre1', dir: 'src/data/courses/eiken_pre1' },
    ];

    for (const lvl of targetLevels) {
        const fullDir = path.resolve(FRONTEND_DIR, lvl.dir);
        if (!fs.existsSync(fullDir)) continue;

        const files = fs.readdirSync(fullDir);
        
        // もし mock1_vocab.js などの個別ファイルが存在するならそれだけを収集し、ラッパーはスキップする
        // N1/N2のように mock_test_no1.js しかない場合は、ラッパーを収集する
        const hasIndividualFiles = files.some(f => f.match(/^mock[1-3]_[a-z0-9_]+\.js$/));
        let dataFiles = [];
        if (hasIndividualFiles) {
            dataFiles = files.filter(f => f.match(/^mock[1-3]_[a-z0-9_]+\.js$/));
        } else {
            dataFiles = files.filter(f => f.match(/^mock_test_no[1-3]\.js$/));
        }

        for (const file of dataFiles) {
            let mockId = 'mock1';
            const testNoMatch = file.match(/^mock_test_no([1-3])/);
            if (testNoMatch) {
                mockId = `mock${testNoMatch[1]}`;
            } else {
                mockId = file.match(/^mock[1-3]/)[0]; // mock1, mock2, mock3
            }
            
            const fileFullPath = path.join(fullDir, file);
            
            try {
                const fileUri = `file://${fileFullPath}`;
                const module = await import(fileUri);
                
                // エクスポートされている配列をすべてマージ
                for (const exportKey of Object.keys(module)) {
                    const rawArr = module[exportKey];
                    if (Array.isArray(rawArr)) {
                        let existing = dataList.find(d => d.level === lvl.key && d.mockId === mockId);
                        if (!existing) {
                            existing = { level: lvl.key, mockId: mockId, rawQuestions: [] };
                            dataList.push(existing);
                        }
                        existing.rawQuestions.push(...rawArr);
                    }
                }
            } catch (e) {
                console.error(`⚠️ Failed to dynamic import: ${fileFullPath}`, e);
            }
        }
    }
    return dataList;
}

function getRecommendationLinks(level, lang) {
    const targetLevel = level.split('-')[1] || 'n3';
    const items = [
        { type: 'vocab', text: lang === 'ja' ? 'おすすめの重要語彙' : 'Recommended Vocabulary', slug: `vocab/${targetLevel}/word-1` },
        { type: 'kanji', text: lang === 'ja' ? 'おすすめの漢字練習' : 'Recommended Kanji Practice', slug: `kanji/${targetLevel}/kanji-1` },
        { type: 'grammar', text: lang === 'ja' ? 'おすすめの文法解説' : 'Recommended Grammar Guide', slug: `grammar/${targetLevel}/grammar-1` }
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
    console.log('🦅 [Phase 1.1] Generating Mock Test SEO pages...');
    
    const dataList = await collectAllMockData();
    let totalGenerated = 0;

    for (const config of dataList) {
        const rawPool = config.rawQuestions;
        if (!rawPool || rawPool.length === 0) continue;
        
        // データの正規化・クレンジング
        const normalizedPool = rawPool.map((q, idx) => {
            const questionText = q.question || q.display || (q.kanji && typeof q.kanji === 'string' ? q.kanji : Array.isArray(q.kanji) ? q.kanji[0] : '') || (q.hiragana && typeof q.hiragana === 'string' ? q.hiragana : Array.isArray(q.hiragana) ? q.hiragana[0] : '') || 'Question';
            const options = q.options || q.choices || [];
            
            let correctAnswer = '';
            if (q.correctAnswer) {
                const optIndex = parseInt(q.correctAnswer) - 1;
                correctAnswer = options[optIndex] || options[0] || '';
            } else if (q.correct) {
                correctAnswer = q.correct;
            } else if (q.answers && q.answers[0]) {
                correctAnswer = q.answers[0];
            } else if (q.hiragana && Array.isArray(q.hiragana) && q.hiragana[0]) {
                correctAnswer = q.hiragana[0];
            } else if (q.kanji && Array.isArray(q.kanji) && q.kanji[0]) {
                correctAnswer = q.kanji[0];
            } else if (q.hiragana && typeof q.hiragana === 'string') {
                correctAnswer = q.hiragana;
            } else if (q.kanji && typeof q.kanji === 'string') {
                correctAnswer = q.kanji;
            }
            
            // Ensure options includes the correct answer (robust fallback)
            if (correctAnswer && !options.includes(correctAnswer)) {
                if (options.length === 0) {
                    options.push(correctAnswer);
                }
            }

            let explanationJa = '';
            let explanationEn = '';
            if (q.explanation) {
                if (typeof q.explanation === 'string') {
                    explanationJa = q.explanation;
                    explanationEn = q.explanation;
                } else {
                    explanationJa = q.explanation.ja || q.explanation.en || '';
                    explanationEn = q.explanation.en || q.explanation.ja || '';
                }
            }
            
            return {
                id: q.id || `mock_${config.level}_${idx + 1}`,
                question: questionText,
                options: options,
                correctAnswer: correctAnswer,
                english: q.english || '',
                explanationJa: explanationJa,
                explanationEn: explanationEn,
                passage: q.passage || '',
                examSection: q.examSection || 'GENERAL',
                type: q.type || 'multiple_choice'
            };
        });

        const theme = BRAND_THEMES[config.level] || BRAND_THEMES['jlpt-n3'];

        for (let i = 0; i < normalizedPool.length; i++) {
            const quiz = normalizedPool[i];
            const qIndex = i + 1;

            const nextIndex = qIndex < normalizedPool.length ? qIndex + 1 : 1;
            const prevIndex = qIndex > 1 ? qIndex - 1 : normalizedPool.length;

            const languages = [
                { code: 'ja', suffix: '', title: `${theme.name} 模擬試験 問題 ${qIndex} | Eagle Online`, description: `無料の${theme.name}模擬試験対策ページ。問題${qIndex}の日本語問題、英語翻訳、および詳細な解説・解説動画。AI学習ゲームと spaced repetition で最短合格！` },
                { code: 'en', suffix: '-en', title: `${theme.name} Practice Exam Q-${qIndex} | Eagle Online`, description: `Free ${theme.name} Mock Exam practice page. Detailed grammar, vocabulary explanations, and natural TTS pronunciation for Question ${qIndex}.` }
            ];

            for (const lang of languages) {
                const isEn = lang.code === 'en';
                const fileSuffix = lang.suffix;
                
                const relativePath = `guide/mock-test/${config.level}/${config.mockId}/q-${qIndex}${fileSuffix}.html`;
                const fullOutputPath = path.join(PUBLIC_DIR, relativePath);
                
                const prevPath = `/guide/mock-test/${config.level}/${config.mockId}/q-${prevIndex}${fileSuffix}`;
                const nextPath = `/guide/mock-test/${config.level}/${config.mockId}/q-${nextIndex}${fileSuffix}`;
                const crossLinksHtml = getRecommendationLinks(config.level, lang.code);

                const html = `<!doctype html>
<html lang="${lang.code}">
<head>
    <meta charset="utf-8"/>
    <title>${lang.title}</title>
    <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/>
    <meta name="description" content="${lang.description}"/>
    <link rel="canonical" href="https://soya-eagle-online.com/guide/mock-test/${config.level}/${config.mockId}/q-${qIndex}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/mock-test/${config.level}/${config.mockId}/q-${qIndex}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/mock-test/${config.level}/${config.mockId}/q-${qIndex}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/mock-test/${config.level}/${config.mockId}/q-${qIndex}"/>
    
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
            transition: all 0.3s ease;
        }
        .passage {
            font-size: 1.1rem;
            line-height: 1.8;
            color: #ced6e0;
            background: rgba(0, 0, 0, 0.2);
            padding: 20px;
            border-radius: 12px;
            border-left: 4px solid ${theme.color};
            margin-bottom: 25px;
            white-space: pre-wrap;
        }
        .question-text {
            font-size: 1.4rem;
            font-weight: 700;
            line-height: 1.6;
            margin-top: 0;
            margin-bottom: 30px;
            color: #ffffff;
        }
        .options-list {
            display: flex;
            flex-direction: column;
            gap: 15px;
        }
        .option-button {
            background: rgba(255, 255, 255, 0.02);
            border: 1px solid rgba(255, 255, 255, 0.08);
            color: #f1f2f6;
            padding: 18px 24px;
            border-radius: 16px;
            font-size: 1.1rem;
            font-weight: 600;
            text-align: left;
            cursor: pointer;
            transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
            display: flex;
            justify-content: space-between;
            align-items: center;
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
            margin-top: 20px;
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
            ${theme.name} - ${config.mockId.toUpperCase()}
            <span class="section-badge">${quiz.examSection}</span>
        </div>
        
        <div class="glass-panel">
            ${quiz.passage ? `<div class="passage">${quiz.passage}</div>` : ''}
            <h1 class="question-text">${quiz.question}</h1>
            
            <div class="options-list">
                ${quiz.options.map((opt, oIdx) => `
                    <button class="option-button" onclick="selectOption(this, '${opt === quiz.correctAnswer}', '${quiz.correctAnswer}')">
                        <span>${opt}</span>
                    </button>
                `).join('')}
            </div>
            
            <button class="tts-button" onclick="speakText()">
                🔊 ${isEn ? 'Listen Pronunciation' : '音声を聴く'}
            </button>
            
            <div id="explanation" class="explanation-panel">
                <h3 class="explanation-title">💡 ${isEn ? 'Detailed Explanation' : '詳細解説'}</h3>
                <div class="explanation-text">
                    ${isEn ? quiz.explanationEn : quiz.explanationJa}
                </div>
            </div>
        </div>
        
        <div class="navigation-row">
            <a href="${prevPath}" class="nav-button">← ${isEn ? 'Previous' : '前の問題'}</a>
            <a href="${nextPath}" class="nav-button">${isEn ? 'Next' : '次の問題'} →</a>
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
        function speakText() {
            if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
                const text = "${quiz.question.replace(/"/g, '\\"')}";
                const utterance = new SpeechSynthesisUtterance(text);
                
                const voices = window.speechSynthesis.getVoices();
                let selectedVoice = null;
                
                if (${isEn}) {
                    utterance.lang = 'en-US';
                    selectedVoice = voices.find(v => v.lang.startsWith('en') && v.name.includes('Google'));
                } else {
                    utterance.lang = 'ja-JP';
                    selectedVoice = voices.find(v => v.lang.startsWith('ja') && (v.name.includes('Kyoko') || v.name.includes('Google') || v.name.includes('Siri')));
                }
                
                if (selectedVoice) utterance.voice = selectedVoice;
                utterance.pitch = 1.05;
                utterance.rate = 0.95;
                
                window.speechSynthesis.speak(utterance);
            }
        }
        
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

        function startConfetti() {
            const canvas = document.getElementById('confetti-canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            
            const particles = [];
            const colors = ['#ff4b5c', '#ff9233', '#33b3a6', '#2ecc71', '#9b59b6', '#f1c40f'];
            
            for (let i = 0; i < 100; i++) {
                particles.push({
                    x: canvas.width / 2,
                    y: canvas.height * 0.8,
                    vx: (Math.random() - 0.5) * 15,
                    vy: (Math.random() - 1.2) * 20,
                    size: Math.random() * 8 + 4,
                    color: colors[Math.floor(Math.random() * colors.length)],
                    alpha: 1,
                    decay: Math.random() * 0.015 + 0.01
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
                        p.vy += 0.4;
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

            const jsonPath = path.join(PUBLIC_DIR, `guide/mock-data/${config.level}/${config.mockId}/q-${qIndex}.json`);
            ensureDirectoryExistence(jsonPath);
            fs.writeFileSync(jsonPath, JSON.stringify(quiz, null, 2), 'utf8');
        }
    }
    
    console.log(`✅ [Phase 1.1] Completed. Generated ${totalGenerated} Mock Test pages.`);
    return totalGenerated;
}

// 実行
generateAll().catch(e => {
    console.error('Error in mock test SSG generator:', e);
    process.exit(1);
});
