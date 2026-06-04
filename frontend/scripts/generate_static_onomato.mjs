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

// 12 Bilingual High-Quality Quizzes for Onomatopoeia
const ONOMATO_QUIZZES = {
  "mogu-mogu": {
    "question": "日本語の「もぐもぐ」は、どのような様子を表すオノマトペでしょうか？",
    "questionEn": "What state does the Japanese onomatopoeia 'mogu-mogu' describe?",
    "options": [
      "口を閉じておいしそうによく噛んで食べる様子",
      "炭酸飲料を勢いよく一気に飲み干す様子",
      "お腹が空いてグーグーと大きな音が鳴る様子",
      "辛いものを食べて口から火が出そうな様子"
    ],
    "optionsEn": [
      "Chewing food happily and thoroughly with the mouth closed",
      "Gulping down a carbonated drink in one breath",
      "A stomach growling loudly due to hunger",
      "Eating extremely spicy food and feeling like fire is coming out"
    ],
    "correctIndex": 0,
    "explanation": "「もぐもぐ」は、口を閉じてもぐもぐとよく咀嚼する様子や音を表します。可愛らしくおいしそうに食べるニュアンスが含まれます。",
    "explanationEn": "'Mogu-mogu' mimics the visual motion or sound of chewing food happily and thoroughly with one's mouth closed."
  },
  "waku-waku": {
    "question": "明日の旅行や楽しいイベントを想像して「胸が踊る期待感」を表すオノマトペはどれでしょうか？",
    "questionEn": "Which onomatopoeia describes feelings of excitement and anticipation for an upcoming fun event?",
    "options": [
      "いらいら",
      "どきどき",
      "わくわく",
      "うろうろ"
    ],
    "optionsEn": [
      "Ira-ira",
      "Doki-doki",
      "Waku-waku",
      "Uro-uro"
    ],
    "correctIndex": 2,
    "explanation": "「わくわく」は、期待や喜びで胸が弾み、エネルギーが内側から湧き上がるような興奮した様子を表します。",
    "explanationEn": "'Waku-waku' represents feelings of thrill and excitement, derived from 'waku' (to well up/bubble up inside)."
  },
  "doki-doki": {
    "question": "恋愛の緊張や、テスト前の不安で「心臓の鼓動が速くなる」様子を表す代表的なオノマトペはどれですか？",
    "questionEn": "Which onomatopoeia mimics a fast-beating heart due to nervousness or romantic excitement?",
    "options": [
      "ごろごろ",
      "どきどき",
      "にこにこ",
      "しーん"
    ],
    "optionsEn": [
      "Goro-goro",
      "Doki-doki",
      "Niko-niko",
      "Shiin"
    ],
    "correctIndex": 1,
    "explanation": "「どきどき」は、心臓が「ドクンドクン」と速く脈打つ音に由来し、極度の緊張や不安、恋愛の胸の高鳴りを表します。",
    "explanationEn": "'Doki-doki' mimics the sound of a beating heart (thump-thump) and is globally famous in anime for nervous or romantic moments."
  },
  "ira-ira": {
    "question": "物事が思い通りに進まず、焦ったりストレスで怒りを感じたりする不快な状態を表すオノマトペは？",
    "questionEn": "Which onomatopoeia represents feeling irritated, frustrated, or losing your temper?",
    "options": [
      "いらいら",
      "ふわふわ",
      "ぺらぺら",
      "もぐもぐ"
    ],
    "optionsEn": [
      "Ira-ira",
      "Fuwa-fuwa",
      "Pera-pera",
      "Mogu-mogu"
    ],
    "correctIndex": 0,
    "explanation": "「いらいら」は、植物の「刺（トゲ）」である「いら」に由来し、トゲが刺すような不快で神経質な精神状態を表します。",
    "explanationEn": "'Ira-ira' describes a state of annoyance or stress. It is historically linked to 'ira' (thorns or prickles poking at your skin)."
  },
  "fuwa-fuwa": {
    "question": "焼きたてのパンや雲、綿毛のように「柔らかく軽やかで心地よい質感」を表す表現はどれでしょうか？",
    "questionEn": "What is the correct onomatopoeia for a soft, fluffy, and light texture like cloud or fresh bread?",
    "options": [
      "もちもち",
      "ふわふわ",
      "ぴかぴか",
      "うろうろ"
    ],
    "optionsEn": [
      "Mochi-mochi",
      "Fuwa-fuwa",
      "Pika-pika",
      "Uro-uro"
    ],
    "correctIndex": 1,
    "explanation": "「ふわふわ」は、風に吹かれて軽やかに宙を漂う様子から転じて、パンや毛布などの柔らかくふかふかした触感を表現します。",
    "explanationEn": "'Fuwa-fuwa' describes something pillowy, fluffy, or soft, like a warm blanket, cotton candy, or cloud."
  },
  "mochi-mochi": {
    "question": "お餅のように「弾力があり、柔らかくしっとりとして心地よい粘り気」がある状態を褒めるオノマトペはどれ？",
    "questionEn": "Which word praises a springy, pleasantly chewy, and soft texture like rice cakes or fresh pasta?",
    "options": [
      "しーん",
      "ごろごろ",
      "もちもち",
      "いらいら"
    ],
    "optionsEn": [
      "Shiin",
      "Goro-goro",
      "Mochi-mochi",
      "Ira-ira"
    ],
    "correctIndex": 2,
    "explanation": "「もちもち」は、日本伝統のお餅（もち）の柔らかさと弾力的な粘り気から来ており、麺類やパン、肌の弾力を表すのに使われます。",
    "explanationEn": "'Mochi-mochi' comes from the springy elasticity of Japanese Mochi (pounded rice cakes) and represents chewy food or supple skin."
  },
  "uro-uro": {
    "question": "目的を持たずに、同じ場所を行ったり来たりして迷子のように歩き回る様子を表すオノマトペはどれでしょうか？",
    "questionEn": "Which onomatopoeia describes pacing back and forth aimlessly or looking lost?",
    "options": [
      "うろうろ",
      "にこにこ",
      "ぺらぺら",
      "わくわく"
    ],
    "optionsEn": [
      "Uro-uro",
      "Niko-niko",
      "Pera-pera",
      "Waku-waku"
    ],
    "correctIndex": 0,
    "explanation": "「うろうろ」は、どう進めば良いか分からず戸惑って歩き回る様子や、不審者がうろつく様子を表します。",
    "explanationEn": "'Uro-uro' describes wandering or pacing around aimlessly, often used when someone gets lost in a complicated train station."
  },
  "goro-goro": {
    "question": "週末に「家で特に何をするでもなくダラダラと怠けて過ごす」ことを表す人気の表現はどれですか？",
    "questionEn": "Which popular word describes lazily lounging around at home doing absolutely nothing on a holiday?",
    "options": [
      "どきどき",
      "もぐもぐ",
      "ごろごろ",
      "ぴかぴか"
    ],
    "optionsEn": [
      "Doki-doki",
      "Mogu-mogu",
      "Goro-goro",
      "Pika-pika"
    ],
    "correctIndex": 2,
    "explanation": "「ごろごろ」は、ベッドや床の上を寝転がって「ゴロゴロ」転がる様子から、怠惰にのんびり過ごすことを意味します。また、雷や重いものが転がる音も表します。",
    "explanationEn": "'Goro-goro' describes rolling around lazily in bed. It also mimics heavy rolling stones or rumbling thunder."
  },
  "pika-pika": {
    "question": "よく磨かれた新しいコインや靴、ガラスなどが「綺麗に光り輝いている」様子を表す表現はどれでしょうか？",
    "questionEn": "What is the correct onomatopoeia for a sparkling, clean, polished, or brand-new state?",
    "options": [
      "しーん",
      "いらいら",
      "ぴかぴか",
      "ふわふわ"
    ],
    "optionsEn": [
      "Shiin",
      "Ira-ira",
      "Pika-pika",
      "Fuwa-fuwa"
    ],
    "correctIndex": 2,
    "explanation": "「ぴかぴか」は、綺麗に光を反射する様子を表します。「ぴかぴかの新入生」のように、新品で輝かしい状態の比喩にも使われます。",
    "explanationEn": "'Pika-pika' describes a highly polished, shiny, sparkling surface, famously used in Pikachu's name."
  },
  "niko-niko": {
    "question": "声を出さずに、終始楽しそうに穏やかで温かい微笑みを浮かべている表情を表すオノマトペは？",
    "questionEn": "Which onomatopoeia describes a silent, warm, approaching, and continuous friendly smile?",
    "options": [
      "にこにこ",
      "うろうろ",
      "ぺらぺら",
      "どきどき"
    ],
    "optionsEn": [
      "Niko-niko",
      "Uro-uro",
      "Pera-pera",
      "Doki-doki"
    ],
    "correctIndex": 0,
    "explanation": "「にこにこ」は、笑顔を絶やさず優しく微笑んでいる状態を指し、好印象を与える代表的な表情擬態語です。",
    "explanationEn": "'Niko-niko' indicates smiling continuously and silently in a warm, approachable way."
  },
  "pera-pera": {
    "question": "外国語を淀みなく流暢にスラスラと話す様子を表す最も一般的なオノマトペはどれでしょうか？",
    "questionEn": "Which common onomatopoeia is used to praise someone speaking a foreign language very fluently?",
    "options": [
      "わくわく",
      "もぐもぐ",
      "ぺらぺら",
      "ごろごろ"
    ],
    "optionsEn": [
      "Waku-waku",
      "Mogu-mogu",
      "Pera-pera",
      "Goro-goro"
    ],
    "correctIndex": 2,
    "explanation": "「ぺらぺら」は、言葉が次から次へと淀みなく滑り出てくる様子から、言語を非常に流暢に操る様子を表します。",
    "explanationEn": "'Pera-pera' mimics the rapid flapping of a tongue and represents high fluency in speaking a language."
  },
  "shiin": {
    "question": "マンガやアニメで沈黙や気まずい空気感を表現する、音一つない「完全な静寂」を表すオノマトペは？",
    "questionEn": "Which onomatopoeia represents absolute, pin-drop silence, widely popular in manga panels?",
    "options": [
      "しーん",
      "いらいら",
      "もちもち",
      "ふわふわ"
    ],
    "optionsEn": [
      "Shiin",
      "Ira-ira",
      "Mochi-mochi",
      "Fuwa-fuwa"
    ],
    "correctIndex": 0,
    "explanation": "「しーん」は手塚治虫が静まり返っている状態を表現するためにマンガで描いたのが定着した、日本語独特の静寂の表現です。",
    "explanationEn": "'Shiin' depicts complete, absolute silence. It was popularized by Osamu Tezuka as a visual sound effect for silence."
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
    console.log('🦅 Starting Onomatopoeia SEO Pages Pre-rendering (Phase 2)...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_onomato.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Onomatopoeia data file at src/data/seo_vocab_onomato.js');
        return;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_ONOMATO;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word; // Onomatopoeia JP
        const nameRaw = item.name; // Onomatopoeia details (JP/EN)
        const color = item.color || '#ffd32a'; // Neon Gold/Yellow theme default

        const quiz = ONOMATO_QUIZZES[slug] || {
            question: "日本語のオノマトペに関する正しい使い方は？",
            questionEn: "What is the correct way to use Japanese onomatopoeia?",
            options: ["文脈に合わせて使う", "大声を出す", "どこでも連発する", "全く使わない"],
            optionsEn: ["Use contextually", "Shout out loud", "Spam everywhere", "Never use it"],
            correctIndex: 0,
            explanation: "文脈や状況にふさわしい表現を選ぶのが最も自然な使い方です。",
            explanationEn: "Selecting the expression that fits the context and situation is the most natural way."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `日本語オノマトペ「${wordRaw}」の意味と使い方・例文 | ${nameRaw} | Eagle Online`,
                description: `日本語のオノマトペ・擬音語・擬態語「${wordRaw}」の意味、正しい文法上の使い方、例文、文化的由来、そしてコピペ機能を完備。日本語学習やオノマトペ習得に役立てましょう！`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japanese Onomatopoeia "${wordRaw}" Meaning, Usage & Examples | ${nameRaw} | Eagle Online`,
                description: `Learn the correct meaning and usage of the popular Japanese onomatopoeia "${wordRaw}". Copy to clipboard, detailed English explanation, cultural origin, and natural conversational examples.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/onomato/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What does the Japanese onomatopoeia "${wordRaw}" mean?` : `日本語のオノマトペ「${wordRaw}」の意味は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `How do you use the onomatopoeia "${wordRaw}" in a Japanese sentence?` : `「${wordRaw}」は文の中でどのように使いますか？`,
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
                "name": `Japanese Onomatopoeia: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Beginner / Intermediate Onomatopoeia",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Onomatopoeia, Sound Effects & Mimetics" : "日本語のオノマトペ・擬音語・擬態語",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/onomato/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/onomato/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/onomato/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/onomato/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/onomato/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #14110a 0%, #050402 100%);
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
            font-size: 3.2rem;
            font-weight: 950;
            margin: 24px 0;
            color: #fff;
            text-shadow: 0 0 25px rgba(241, 196, 15, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 2px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #320 100%);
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
            box-shadow: 0 6px 20px rgba(241, 196, 15, 0.25);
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
            background: linear-gradient(135deg, #241d08 0%, #0f0b03 100%);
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
            background: rgba(15, 12, 5, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #320 100%);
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
            box-shadow: 0 6px 20px rgba(241, 196, 15, 0.3);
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
            🎌 ${isEn ? `Japan Onomatopoeia / ${item.category}` : `オノマトペ解説 / ${item.category}`}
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
                📋 <span>${isEn ? 'Copy Onomatopoeia' : 'オノマトペをコピペ用にコピー'}</span>
            </button>
        </div>
 
        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">📖 ${isEn ? 'Onomatopoeia Meaning' : '感覚的な意味とニュアンス'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>
 
        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">💡 ${isEn ? 'Historical Origin' : 'オノマトペの語源・由来'}</h2>
            <p class="card-text">
                ${isEn ? item.originEn : item.origin}
            </p>
        </div>
 
        <!-- How to Use Card -->
        <div class="content-card">
            <h2 class="card-h2">💬 ${isEn ? 'Grammar & Usage Rules' : '文法上の使い方と例文'}</h2>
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Onomatopoeia Quiz' : '1問限定！オノマトペクイズ'}</h2>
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
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, ${color} 0%, #320 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
                    🚀 ${isEn ? 'Join App for Free & Play More' : 'アプリを無料で始めてもっとクイズを解く 🚀'}
                </a>
            </div>
        </div>
 
        <!-- Internal loops linking -->
        <div style="margin-top: 40px;">
            <h3 style="font-size: 1.1rem; font-weight: 900; color: #fff; margin: 0 0 16px 0; letter-spacing: -0.2px;">
                🔗 ${isEn ? 'Master More Japanese Essentials' : '日本語 of the Day'}
            </h3>
            <div class="cross-links-grid">
                ${crossLinksHtml}
            </div>
        </div>
    </div>
 
    <!-- CVR Floating Banner -->
    <div class="cvr-floating-banner" id="floating-banner">
        <div class="banner-avatar">⚡</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Master Onomatopoeia with Haruka! ⚡' : 'ハルカ部長とオノマトペ特訓！ ⚡'}</div>
            <div class="banner-text">${isEn ? 'Learn Japanese sound effects through interactive quizzes and immersive stories!' : '美しいビジュアルと感覚的なアニメーションで、つまずきやすいオノマトペを完全攻略しよう！'}</div>
        </div>
        <a href="${OFFICIAL_DOMAIN}/" class="banner-cta-btn">
            ${isEn ? 'Play Quizzes' : 'クイズを解く'}
        </a>
    </div>

    <!-- Copy Toast notification -->
    <div class="toast-notification" id="toast-notify">
        <span>✨</span> <span>${isEn ? 'Onomatopoeia copied!' : 'オノマトペをコピーしました！'}</span>
    </div>
 
    <!-- Interactive JS for Copy & Quiz -->
    <script>
        function copyOnomato() {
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
 
    console.log(`🎉 Generated ${totalGenerated} static onomatopoeia dictionary HTML files!`);
}
 
generateAll().catch(err => {
    console.error('❌ Error during onomatopoeia pages generation:', err);
});
