import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// パス解決用の定数
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FRONTEND_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.resolve(FRONTEND_DIR, 'public');

const BRAND_THEMES = {
    n1: { name: 'JLPT N1', color: '#ff4b5c', bg: 'linear-gradient(135deg, #1f1f38 0%, #111122 100%)' },
    n2: { name: 'JLPT N2', color: '#ff9233', bg: 'linear-gradient(135deg, #201a15 0%, #111119 100%)' },
    n3: { name: 'JLPT N3', color: '#33b3a6', bg: 'linear-gradient(135deg, #152220 0%, #0d1615 100%)' },
    n4: { name: 'JLPT N4', color: '#4b7bec', bg: 'linear-gradient(135deg, #151b2d 0%, #0d101b 100%)' },
    n5: { name: 'JLPT N5', color: '#a55eea', bg: 'linear-gradient(135deg, #1c152a 0%, #110d1a 100%)' },
    eiken: { name: 'Eiken', color: '#2ecc71', bg: 'linear-gradient(135deg, #14241b 0%, #0c1610 100%)' },
    toeic: { name: 'TOEIC', color: '#0fbcf9', bg: 'linear-gradient(135deg, #0e2029 0%, #081218 100%)' },
};

function ensureDirectoryExistence(filePath) {
    const dirname = path.dirname(filePath);
    if (fs.existsSync(dirname)) return;
    ensureDirectoryExistence(dirname);
    fs.mkdirSync(dirname);
}

// 簡易版 slugify
function slugify(text) {
    if (!text) return '';
    return text.toString().toLowerCase().trim()
        .replace(/\s+/g, '-')
        .replace(/[^\w\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf\-]/g, '')
        .replace(/\-\-+/g, '-');
}

// データのロードと分類処理
async function generateAll() {
    console.log('🦅 [Phase 1.2] Generating SEO Hub index pages...');
    
    // データ収集用の一時データベース
    const db = {
        vocab: { n5: [], n4: [], n3: [], n2: [], n1: [], toeic: [], eiken: [] },
        kanji: { n5: [], n4: [], n3: [], n2: [], n1: [] },
        grammar: { n5: [], n4: [], n3: [], n2: [], n1: [] },
        quiz: { n5: [], n4: [], n3: [], n2: [], n1: [], toeic: [], eiken: [] },
        mock: { n5: [], n4: [], n3: [], n2: [], n1: [], toeic: [], eiken: [] }
    };

    // 1. 語彙データ収集
    try {
        // JLPT 語彙 (N5〜N1)
        for (const lvl of ['n5', 'n4', 'n3', 'n2', 'n1']) {
            const dataPath = path.join(FRONTEND_DIR, `src/data/jlpt_seo/seo_vocab_${lvl}.js`);
            if (fs.existsSync(dataPath)) {
                const rawText = fs.readFileSync(dataPath, 'utf8');
                // 正規表現で簡易的に単語リストをパース
                const matches = rawText.match(/"word":\s*"([^"]+)"/g) || [];
                matches.forEach(m => {
                    const word = m.replace(/"word":\s*"/, '').replace(/"/, '');
                    db.vocab[lvl].push({ name: word, path: `/guide/jlpt/vocab/${lvl}/${slugify(word)}` });
                });
            }
        }
        // TOEIC 語彙
        const toeicPath = path.join(FRONTEND_DIR, `src/data/seo_toeic_vocab.js`);
        if (fs.existsSync(toeicPath)) {
            const rawText = fs.readFileSync(toeicPath, 'utf8');
            const matches = rawText.match(/"word":\s*"([^"]+)"/g) || [];
            matches.forEach(m => {
                const word = m.replace(/"word":\s*"/, '').replace(/"/, '');
                db.vocab.toeic.push({ name: word, path: `/guide/toeic/vocab/level-all/${slugify(word)}` });
            });
        }
    } catch (e) {
        console.error('Error scanning vocab for hubs', e);
    }

    // 2. 漢字データ収集
    try {
        for (const lvl of ['n5', 'n4', 'n3', 'n2', 'n1']) {
            const dataPath = path.join(FRONTEND_DIR, `src/data/seo_kanji_${lvl}.js`);
            if (fs.existsSync(dataPath)) {
                const rawText = fs.readFileSync(dataPath, 'utf8');
                const matches = rawText.match(/"kanji":\s*"([^"]+)"/g) || [];
                matches.forEach(m => {
                    const kanji = m.replace(/"kanji":\s*"/, '').replace(/"/, '');
                    db.kanji[lvl].push({ name: kanji, path: `/guide/kanji/${lvl}/${slugify(kanji)}` });
                });
            }
        }
    } catch (e) {
        console.error('Error scanning kanji for hubs', e);
    }

    // 3. 文法データ収集
    try {
        const grammarLevels = {
            n5: 'questions_n5_syntax',
            n4: 'questions_n4_syntax',
            n3: 'questions_n3_grammar_v1',
            n2: 'questions_n2_grammar_distinction_v2',
            n1: 'questions_n1_grammar_dist_v2'
        };
        for (const [lvl, filename] of Object.entries(grammarLevels)) {
            const dataPath = path.join(FRONTEND_DIR, `src/data/${filename}.js`);
            if (fs.existsSync(dataPath)) {
                const rawText = fs.readFileSync(dataPath, 'utf8');
                // baseGrammar の抽出
                const matches = rawText.match(/"baseGrammar":\s*"([^"]+)"/g) || [];
                matches.forEach(m => {
                    const grammar = m.replace(/"baseGrammar":\s*"/, '').replace(/"/, '');
                    db.grammar[lvl].push({ name: grammar, path: `/guide/grammar/${lvl}/${slugify(grammar)}` });
                });
            }
        }
    } catch (e) {
        console.error('Error scanning grammar for hubs', e);
    }

    // 4. クイズデータ収集
    try {
        // N3 のみ例として nouns, verbs などがあるため一括平坦化
        for (const lvl of ['n5', 'n4', 'n3', 'n2', 'n1']) {
            // 例として N3
            const keyMap = {
                n5: ['nouns', 'verbs', 'particles'],
                n4: ['nouns', 'verbs', 'particles'],
                n3: ['nouns', 'verbs', 'particles'],
                n2: ['nouns', 'verbs', 'particles'],
                n1: ['nouns', 'verbs', 'particles']
            };
            const cats = keyMap[lvl] || [];
            cats.forEach(cat => {
                db.quiz[lvl].push({ name: `${lvl.toUpperCase()} ${cat} Quiz`, path: `/guide/quiz/${lvl}/${cat}/q-1` });
            });
        }
    } catch (e) {
        console.error('Error scanning quiz for hubs', e);
    }

    // ハブインデックスHTMLの一括書き出し
    let totalGenerated = 0;

    const categories = ['vocab', 'kanji', 'grammar', 'quiz'];
    
    for (const cat of categories) {
        const catData = db[cat];
        for (const [lvl, items] of Object.entries(catData)) {
            if (!items || items.length === 0) continue;

            const theme = BRAND_THEMES[lvl] || BRAND_THEMES['n3'];

            const languages = [
                { code: 'ja', suffix: '', title: `${theme.name} ${cat.toUpperCase()} 一覧・まとめ | Eagle Online`, description: `無料の${theme.name} ${cat} の総まとめ・目次ハブページ。すべての詳細学習ガイド、例文、音声読み上げ、正誤判定クイズへ完全アクセス！` },
                { code: 'en', suffix: '-en', title: `${theme.name} ${cat.toUpperCase()} Directory & Index | Eagle Online`, description: `Complete ${theme.name} ${cat} directory. Access pre-rendered detailed pages, dynamic explanations, and TTS pronunciations.` }
            ];

            for (const lang of languages) {
                const isEn = lang.code === 'en';
                const fileSuffix = lang.suffix;
                
                const relativePath = `guide/hubs/${cat}/${lvl}${fileSuffix}.html`;
                const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

                // グリッドアンカーリンクカードの組み立て
                const linksHtml = items.map(item => {
                    const itemPath = `${item.path}${fileSuffix}`;
                    return `
                        <a href="${itemPath}" class="item-card">
                            <span class="item-name">${item.name}</span>
                            <span class="item-action">${isEn ? 'Learn Details' : '詳細を学ぶ'} →</span>
                        </a>
                    `;
                }).join('\n');

                const html = `<!doctype html>
<html lang="${lang.code}">
<head>
    <meta charset="utf-8"/>
    <title>${lang.title}</title>
    <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/>
    <meta name="description" content="${lang.description}"/>
    <link rel="canonical" href="https://soya-eagle-online.com/guide/hubs/${cat}/${lvl}"/>
    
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
            max-width: 1000px;
            margin: 0 auto;
            padding: 50px 20px;
        }
        .header-panel {
            text-align: center;
            margin-bottom: 50px;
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
        h1 {
            font-size: 2.5rem;
            font-weight: 800;
            margin: 0 0 15px 0;
            color: #ffffff;
            letter-spacing: -0.5px;
        }
        .lead-text {
            font-size: 1.15rem;
            color: #a4b0be;
            max-width: 600px;
            margin: 0 auto;
            line-height: 1.6;
        }
        .grid-panel {
            background: rgba(255, 255, 255, 0.02);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.05);
            border-radius: 24px;
            padding: 40px;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
        }
        .items-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
        }
        @media(min-width: 768px) {
            .items-grid {
                grid-template-columns: repeat(4, 1fr);
            }
        }
        .item-card {
            background: rgba(255, 255, 255, 0.02);
            border: 1px solid rgba(255, 255, 255, 0.05);
            border-radius: 16px;
            padding: 20px;
            text-decoration: none;
            color: #f1f2f6;
            transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            min-height: 100px;
        }
        .item-card:hover {
            background: rgba(255, 255, 255, 0.05);
            border-color: ${theme.color};
            transform: translateY(-3px);
        }
        .item-name {
            font-size: 1.15rem;
            font-weight: 700;
            color: #ffffff;
            margin-bottom: 10px;
            word-break: break-all;
        }
        .item-action {
            font-size: 0.8rem;
            font-weight: 800;
            color: ${theme.color};
            text-align: right;
        }
        .footer {
            text-align: center;
            margin-top: 50px;
            color: #747d8c;
            font-size: 0.9rem;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header-panel">
            <span class="badge">${theme.name}</span>
            <h1>${isEn ? `${theme.name} ${cat.toUpperCase()} Directory` : `${theme.name} ${cat.toUpperCase()} 一覧総まとめ`}</h1>
            <p class="lead-text">
                ${isEn 
                    ? `Explore the complete ${theme.name} ${cat} directory. Click any resource below to access detailed pre-rendered study guides with high-quality audio and AI explanation.`
                    : `無料の${theme.name} ${cat} 一覧ディレクトリ。すべての詳細解説、ネイティブ音声読み上げ、spaced repetition AI 学習ツールへシームレスにアクセスできます。`}
            </p>
        </div>
        
        <div class="grid-panel">
            <div class="items-grid">
                ${linksHtml}
            </div>
        </div>
        
        <div class="footer">
            Soya Project Eagle 🦅 — Powered by advanced AI logic.
        </div>
    </div>
</body>
</html>`;

                ensureDirectoryExistence(fullOutputPath);
                fs.writeFileSync(fullOutputPath, html, 'utf8');
                totalGenerated++;
            }
        }
    }
    
    console.log(`✅ [Phase 1.2] Completed. Generated ${totalGenerated} Hub pages.`);
    return totalGenerated;
}

generateAll().catch(e => {
    console.error('Error in static hubs generator:', e);
    process.exit(1);
});
