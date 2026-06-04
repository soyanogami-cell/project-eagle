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

// 12 Bilingual High-Quality Quizzes for Business Keigo & Etiquette
const KEIGO_QUIZZES = {
  "otsukaresama": {
    "question": "日本の職場で最も頻繁に交わされる、同僚や部下の労力をねぎらうための定番の挨拶表現はどれでしょうか？",
    "questionEn": "What is the most common business greeting used daily to appreciate the hard work of your colleagues and peers?",
    "options": [
      "ご苦労様です",
      "お疲れ様です",
      "お世話になっております",
      "失礼します"
    ],
    "optionsEn": [
      "Gokurousama desu",
      "Otsukaresama desu",
      "Osewa ni natte orimasu",
      "Shitsurei shimasu"
    ],
    "correctIndex": 1,
    "explanation": "「お疲れ様です」は同僚や上司、部下すべてに対して使える汎用的なねぎらいの挨拶です。※「ご苦労様です」は目上の人が目下の人に使う表現なので上司に使ってはいけません。",
    "explanationEn": "'Otsukaresama desu' is a highly versatile greeting to thank peers or bosses for their hard work. Note: 'Gokurousama desu' is strictly used from seniors to subordinates."
  },
  "shouchi-itashimashita": {
    "question": "上司や取引先からの指示に対して、「理解しました」と謙虚かつ丁寧に返答する際の正しい敬語表現はどれですか？",
    "questionEn": "Which formal and humble response should you use to tell a boss or client that you have understood and accepted their instructions?",
    "options": [
      "了解しました",
      "分かりました",
      "承知いたしました",
      "うっす、オッケーです"
    ],
    "optionsEn": [
      "Ryōkai shimashita",
      "Wakaimashita",
      "Shouchi itashimashita",
      "Ussu, okkē desu"
    ],
    "correctIndex": 2,
    "explanation": "ビジネスシーンで目上の人や取引先に対して「了解しました」や「分かりました」を使うのは失礼とみなされます。「承知いたしました（または、かしこまりました）」が正しいマナーです。",
    "explanationEn": "Saying 'Ryōkai shimashita' (Understood) is considered too casual and rude for seniors or external clients. Use 'Shouchi itashimashita' (Humbly accepted) instead."
  },
  "osewa-ni-natte-orimasu": {
    "question": "社外の取引先やクライアントへ送るビジネスメールの「最初の1行目」として絶対に使用すべき代表的な挨拶は何でしょうか？",
    "questionEn": "What is the absolute, standard greeting phrase that must be written as the very first line of any business email to external clients?",
    "options": [
      "お疲れ様です",
      "こんにちは、お元気ですか",
      "お世話になっております",
      "よろしくお願いします"
    ],
    "optionsEn": [
      "Otsukaresama desu",
      "Konnichiwa, o-genki desu ka",
      "Osewa ni natte orimasu",
      "Yoroshiku onegaishimasu"
    ],
    "correctIndex": 2,
    "explanation": "社内の人には「お疲れ様です」を使い、社外のクライアントや取引先には、継続的なサポートへ感謝する「お世話になっております」をメールの冒頭に書くのが鉄則です。",
    "explanationEn": "For internal staff, use 'Otsukaresama desu.' For external clients, always initiate communication with the respectful 'Osewa ni natte orimasu.'"
  },
  "yoroshiku-onegaishimasu": {
    "question": "ビジネスメールの結びや自己紹介の最後などで、今後の良好な関係や協力を促すために添える万能の敬語表現はどれですか？",
    "questionEn": "Which multi-purpose formulas close a business email or self-introduction to request future goodwill and cooperation?",
    "options": [
      "申し訳ございません",
      "よろしくお願いします",
      "承知いたしました",
      "恐れ入りますが"
    ],
    "optionsEn": [
      "Moushiwake gozaimasen",
      "Yoroshiku onegaishimasu",
      "Shouchi itashimashita",
      "Osoreirimasu ga"
    ],
    "correctIndex": 1,
    "explanation": "「よろしくお願いします」は対話や依頼の最後に添えて、相手に信頼やケア、協力を求めるための日本語で最も重要で万能な結び表現です。",
    "explanationEn": "'Yoroshiku onegaishimasu' is an essential closing phrase that translates to 'Best regards' or 'Kindly treat me well,' representing harmony and mutual trust."
  },
  "shoushou-omachikudasai": {
    "question": "電話の保留や来客の案内で、相手に「少し待ってください」と伝える際にふさわしい丁寧なビジネス表現はどれでしょうか？",
    "questionEn": "Which polite corporate expression is appropriate when requesting a client or boss to wait for a brief moment?",
    "options": [
      "ちょっと待ってね",
      "少々お待ちください",
      "しばらく待ってください",
      "待つ必要があります"
    ],
    "optionsEn": [
      "Chotto matte ne",
      "Shoushou omachi kudasai",
      "Shibaraku matte kudasai",
      "Matsu hitsuyō ga arimasu"
    ],
    "correctIndex": 1,
    "explanation": "「少々お待ちください」は、相手に短い時間だけ待ってもらう際の標準的な敬語表現です。「ちょっと待って」はビジネスでは極めて不適切です。",
    "explanationEn": "'Shoushou omachi kudasai' translates to 'Please wait for a brief moment.' It is the standard corporate replacement for the informal 'Chotto matte'."
  },
  "moushiwake-gozaimasen": {
    "question": "仕事で不手際やミスをしてしまい、上司やクライアントへ心から謝罪する際、ビジネスシーンで絶対に使用すべきフレーズはどれですか？",
    "questionEn": "Which professional apology should you use to express sincere regret for a mistake to a senior or external partner?",
    "options": [
      "すみませんでした",
      "ごめんなさい",
      "申し訳ございません",
      "悪気はなかったです"
    ],
    "optionsEn": [
      "Sumimasen deshita",
      "Gomen nasai",
      "Moushiwake gozaimasen",
      "Warugi wa nakatta desu"
    ],
    "correctIndex": 2,
    "explanation": "ビジネスシーンでの謝罪では「ごめんなさい」や「すみません」はあまりにも軽いため失礼です。重大なミスや業務上の謝罪では必ず「申し訳ございません」を使います。",
    "explanationEn": "Casual apologies like 'Gomen nasai' are forbidden in offices. Always use 'Moushiwake gozaimasen' (I have no excuse, it is inexcusable) to take full responsibility."
  },
  "osoreirimasuga": {
    "question": "取引先に資料の確認や返信をお願いする際、文頭に添えて「厚かましさ」を和らげるために用いる代表的なクッション言葉はどれ？",
    "questionEn": "What is the classic business 'cushion word' prefixed to requests to soften the tone and show humility when asking clients for a favor?",
    "options": [
      "恐れ入りますが",
      "残念ながら",
      "言わせてもらいますが",
      "お疲れ様ですが"
    ],
    "optionsEn": [
      "Osoreirimasu ga",
      "Zannen nagara",
      "Iwasete moraimasu ga",
      "Otsukaresama desu ga"
    ],
    "correctIndex": 0,
    "explanation": "「恐れ入りますが」は相手に手間を取らせる際の前置きとして使われるクッション言葉で、これを添えることでメール全体のトーンが極めて謙虚で柔らかくなります。",
    "explanationEn": "'Osoreirimasu ga' (Pardon me / I feel overwhelmed by making this request, but...) functions as a linguistic shock absorber in corporate dialogue."
  },
  "itadakimasu": {
    "question": "取引先からお土産や重要書類を受け取る際、謙虚に受け取る意思を示すために使える表現はどれでしょうか？",
    "questionEn": "Which humble (Kenjougo) expression should you say when accepting souvenirs, reference materials, or gifts from business partners?",
    "options": [
      "もらいます",
      "受け取ります",
      "いただきます",
      "いただきますでしょうか"
    ],
    "optionsEn": [
      "Moraimasu",
      "Uketorimasu",
      "Itadakimasu",
      "Itadakimasu deshou ka"
    ],
    "correctIndex": 2,
    "explanation": "「いただきます」は「もらう」の謙譲語です。食事の挨拶だけでなく、ビジネスで何かをありがたく受け取る際の丁寧な表現として使用されます。",
    "explanationEn": "'Itadakimasu' is the humble form of 'to receive'. It is used to accept documents or gifts from partners with deep appreciation."
  },
  "oishogashii-tokoro": {
    "question": "忙しい相手へ依頼や連絡をする際、時間への配慮と気遣いを示すためにメールや文頭に添える言葉はどれでしょうか？",
    "questionEn": "Which polite preface acknowledges the client's busy schedule before requesting a call or email response?",
    "options": [
      "お忙しいところ",
      "時間が空いた時でいいので",
      "暇な時に",
      "疲れているでしょうが"
    ],
    "optionsEn": [
      "Oisogashii tokoro",
      "Jikan ga aita toki de ii node",
      "Hima na toki ni",
      "Tsukarete iru deshou ga"
    ],
    "correctIndex": 0,
    "explanation": "「お忙しいところ（恐れ入りますが / 恐縮ですが）」は、相手の多忙な時間に対するリスペクトを表すためのビジネス定番の前置きです。",
    "explanationEn": "'Oisogashii tokoro' translates to 'Despite your busy schedule'. It is always written before asking a client for a meeting or inquiry."
  },
  "meishi-koukan": {
    "question": "日本のビジネスで最も重要な「名刺交換（めいしこうかん）」において、カードを受け取る際の重大なマナー違反（タブー）はどれでしょうか？",
    "questionEn": "What is a critical, major table taboo when accepting a client's business card during 'Meishi Koukan' in Japan?",
    "options": [
      "相手の名刺を両手で受け取る",
      "相手の名前や会社のロゴの上に自分の指を重ねて持ってしまう",
      "受け取った名刺を胸の高さに維持する",
      "名刺を名刺入れの上に載せて持つ"
    ],
    "optionsEn": [
      "Accepting their card with both hands",
      "Placing your fingers directly over their printed name or company logo",
      "Keeping the accepted card at chest height",
      "Resting their card neatly on top of your leather cardholder"
    ],
    "correctIndex": 1,
    "explanation": "名刺は「相手の分身（顔）」とみなされるため、受け取る際に会社のロゴや相手の氏名の上に自分の指を重ねて隠すように持つことは無作法であり重大なタブーとされています。",
    "explanationEn": "Since a business card represents 'the person's soul,' covering the client's name or corporate logo with your fingers is considered highly disrespectful."
  },
  "denwa-taiou": {
    "question": "オフィスで固定電話を受ける際、日本のビジネスマナーにおいて「何コール以内」に受話器を取るのが望ましいとされているでしょうか？",
    "questionEn": "According to standard Japanese corporate etiquette, within how many rings should you pick up an office phone call?",
    "options": [
      "10コール以内",
      "5コール以内",
      "3コール以内",
      "鳴り止む直前"
    ],
    "optionsEn": [
      "Within 10 rings",
      "Within 5 rings",
      "Within 3 rings",
      "Just before it stops ringing"
    ],
    "correctIndex": 2,
    "explanation": "電話は「3コール以内（約9秒以内）」に取るのが基本マナーです。3コール以上待たせてしまった場合は、電話に出る際に「大変お待たせいたしました」と謝罪の言葉を添えます。",
    "explanationEn": "It is a standard rule to answer within 3 rings. If the phone rings 3 times or more, you must say 'Taihen omatase itashimashita' (Sorry for keeping you waiting)."
  },
  "houmon-manner": {
    "question": "取引先の会社を訪問し応接室に通された際、どの席（座席）に座るのが正しいマナーでしょうか？",
    "questionEn": "When led to a client's meeting room, which seat should you wait next to before the host arrives?",
    "options": [
      "最も奥にある一番良い席（上座）に勝手に座って待つ",
      "出入り口に最も近い、一番低い席（下座）の横に立って待ち、勧められてから座る",
      "部屋の真ん中にあるソファの上に寝そべる",
      "窓際の景色が一番良い場所に椅子を移動させる"
    ],
    "optionsEn": [
      "Take a seat immediately on the most comfortable sofa furthest from the door (Kamiza)",
      "Wait standing next to the seat closest to the exit door (Shimoza), sitting only after being invited",
      "Lie down comfortably on the center sofa",
      "Move the chairs to the window to enjoy the scenic view while waiting"
    ],
    "correctIndex": 1,
    "explanation": "訪問者は、謙虚な姿勢を示すため、まず出入り口に一番近い「下座（しもざ）」の横に立って待ちます。相手から「どうぞお掛けください（または奥へどうぞ）」と勧められてから座るのが鉄則です。",
    "explanationEn": "Always stand next to the 'Shimoza' (lower seat closest to the door). Never sit down or occupy the inner 'Kamiza' (upper seat) unless specifically invited to."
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
    console.log('🦅 Starting Business Keigo & Etiquette SEO Pages Pre-rendering (Phase 2)...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_keigo.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Japanese Keigo data file at src/data/seo_vocab_keigo.js');
        return;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_KEIGO;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word; // Keigo JP word
        const nameRaw = item.name; // details name
        const color = item.color || '#00d2d3'; // Teal default

        const quiz = KEIGO_QUIZZES[slug] || {
            question: "ビジネスシーンでの正しい作法は？",
            questionEn: "What is correct business etiquette in Japan?",
            options: ["丁寧に挨拶する", "大声を出す", "敬語を使わない", "時間に遅れる"],
            optionsEn: ["Greet politely", "Shout out loud", "Avoid honorifics", "Arrive late"],
            correctIndex: 0,
            explanation: "相手に敬意を表し、丁寧かつ謙虚に挨拶するのが最も大切なビジネス作法です。",
            explanationEn: "Greeting politely and humbly to show respect is the core of professional business etiquette."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `ビジネス日本語・敬語マナー「${wordRaw}」の正しい使い方とメール例文 | ${nameRaw} | Eagle Online`,
                description: `日系企業やビジネスマン必見！ビジネス日本語・敬語「${wordRaw}」の正しい意味、ビジネスメール・会話例文、間違いやすいNG例、職場でのマナー作法を徹底解説。キャリアアップに役立てましょう！`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Business Japanese Honorifics (Keigo): "${wordRaw}" Etiquette, Email Templates & Contexts | ${nameRaw} | Eagle Online`,
                description: `A comprehensive guide to Japanese business Keigo and office manners: "${wordRaw}". Master correct honorific usage, critical corporate taboos (what NOT to do), cultural roots, and useful daily bilingual dialogue cards.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/keigo/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What does the business Keigo phrase "${wordRaw}" mean?` : `ビジネス敬語「${wordRaw}」の正確な意味と使うべき状況は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `How do you write or speak "${wordRaw}" correctly?` : `「${wordRaw}」の正しい使い方やビジネスメール例文を教えてください。`,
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
                "name": `Business Japanese Keigo: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Intermediate / Advanced Corporate Keigo",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Business Honorifics, Corporate Manner & Email Templates" : "ビジネス日本語・敬語表現・オフィス実用マナー",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/keigo/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/keigo/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/keigo/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/keigo/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/keigo/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #05141f 0%, #01050a 100%);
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
            box-shadow: 0 0 10px rgba(0,210,211,0.1);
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
            background: linear-gradient(90deg, ${color}, #00a8ff);
        }
        .kaomoji-display {
            font-size: 3.2rem;
            font-weight: 950;
            margin: 24px 0;
            color: #fff;
            text-shadow: 0 0 25px rgba(0, 210, 211, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #032b3a 100%);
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
            box-shadow: 0 6px 20px rgba(0, 210, 211, 0.25);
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
            color: #00d2d3;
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
            background: linear-gradient(135deg, #031c2b 0%, #01090d 100%);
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
            color: rgba(255,255,255,0.2);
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
            background: rgba(5, 15, 20, 0.45);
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
            background: linear-gradient(90deg, ${color}, #00a8ff);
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
            background: linear-gradient(135deg, ${color} 0%, #032b3a 100%);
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
            box-shadow: 0 6px 20px rgba(0, 210, 211, 0.3);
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
            💼 ${isEn ? `Business Keigo / ${item.category}` : `ビジネス敬語 / ${item.category}`}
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
 
            <button class="copy-button" onclick="copySlang()">
                📋 <span>${isEn ? 'Copy Keigo Phrase' : 'コピペ用に敬語フレーズをコピー'}</span>
            </button>
        </div>
 
        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">💼 ${isEn ? 'Keigo Meaning & Workplace Rules' : '敬語の意味と職場マナー解説'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>
 
        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">📜 ${isEn ? 'Historical Origins' : '歴史と文化的ルーツ'}</h2>
            <p class="card-text">
                ${isEn ? item.originEn : item.origin}
            </p>
        </div>
 
        <!-- How to Use Card (Etiquette & Taboos) -->
        <div class="content-card">
            <h2 class="card-h2">🚨 ${isEn ? 'Correct Usage & Severe Taboos' : '正しい使い方と注意すべきNG表現'}</h2>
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Keigo Quiz' : '1問限定！ビジネス敬語クイズ'}</h2>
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
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, ${color} 0%, #032b3a 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
                    🚀 ${isEn ? 'Join App for Free & Solve More' : 'アプリを無料で始めて続きを解く 🚀'}
                </a>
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
        <div class="banner-avatar">💼</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Level Up Keigo with Haruka! 🚀' : 'ハルカ部長とビジネス敬語特訓！ 🚀'}</div>
            <div class="banner-text">${isEn ? 'Practice high-paying business conversations and job interviews in the App!' : 'ストーリーモードで高収入キャリアやオフィス会話のリアルなビジネス敬語を体験しよう！'}</div>
        </div>
        <a href="${OFFICIAL_DOMAIN}/" class="banner-cta-btn">
            ${isEn ? 'Start Training' : 'ストーリーを体験する'}
        </a>
    </div>

    <!-- Copy Toast notification -->
    <div class="toast-notification" id="toast-notify">
        <span>✨</span> <span>${isEn ? 'Copied to clipboard!' : 'クリップボードにコピーしました！'}</span>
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
 
    console.log(`🎉 Generated ${totalGenerated} static keigo dictionary HTML files!`);
}
 
generateAll().catch(err => {
    console.error('❌ Error during keigo pages generation:', err);
});
