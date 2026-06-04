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

// 12 Bilingual High-Quality Quizzes for Travel Destinations & Sightseeing
const TRAVEL_QUIZZES = {
  "shibuya": {
    "question": "一度に最大3,000人が渡る世界的に有名な東京の渋谷スクランブル交差点。この近くにある、待ち合わせ場所として最も有名な犬の銅像は何でしょうか？",
    "questionEn": "What is the name of the famous dog statue located near Shibuya Crossing, which is Tokyo's most popular meeting spot?",
    "options": [
      "ハチ公像",
      "タロとジロの像",
      "忠犬西郷の犬像",
      "アトム像"
    ],
    "optionsEn": [
      "Hachiko Statue",
      "Taro and Jiro Statue",
      "Saigo Dog Statue",
      "Astro Boy Statue"
    ],
    "correctIndex": 0,
    "explanation": "渋谷駅ハチ公口の目の前にある「ハチ公像（忠犬ハチ公）」は、亡くなった主人を渋谷駅で待ち続けた秋田犬ハチを讃える銅像で、最も有名な待ち合わせ場所です。",
    "explanationEn": "The 'Hachiko Statue' near the Shibuya Station exit commemorates an Akita dog named Hachiko who waited for his late master every day, making it Tokyo's classic rendezvous spot."
  },
  "asakusa": {
    "question": "浅草の「浅草寺（せんそうじ）」の入り口にある、巨大な赤提灯が象徴的な有名な門の名前は何でしょうか？",
    "questionEn": "What is the name of the iconic entrance gate of Sensō-ji Temple in Asakusa, famous for its majestic giant red lantern?",
    "options": [
      "雷門（かみなりもん）",
      "羅生門（らしょうもん）",
      "朱雀門（すざくもん）",
      "応天門（おうてんもん）"
    ],
    "optionsEn": [
      "Kaminarimon (Thunder Gate)",
      "Rashomon Gate",
      "Suzakumon Gate",
      "Otenmon Gate"
    ],
    "correctIndex": 0,
    "explanation": "浅草寺のシンボルである「雷門（正式名称：風雷神門）」には、風神と雷神が祀られており、中央に吊り下げられた巨大な赤提灯が有名です。",
    "explanationEn": "The 'Kaminarimon' (Thunder Gate) is the front entrance of Senso-ji Temple. It houses the Shinto gods of wind and thunder and features the world-famous giant red paper lantern."
  },
  "kyoto-kinkaku": {
    "question": "鏡湖池に映る黄金の姿が美しい京都の「金閣寺」。この寺院の正式な名称はどれでしょうか？",
    "questionEn": "What is the official Shinto/Buddhist name of the shimmering 'Kinkaku-ji' (Golden Pavilion) Zen temple in Kyoto?",
    "options": [
      "銀閣寺（慈照寺）",
      "清水寺",
      "鹿苑寺（ろくおんじ）",
      "天龍寺"
    ],
    "optionsEn": [
      "Ginkaku-ji (Jisho-ji)",
      "Kiyomizu-dera",
      "Rokuon-ji",
      "Tenryu-ji"
    ],
    "correctIndex": 2,
    "explanation": "金閣寺の正式名称は「鹿苑寺（ろくおんじ）」です。室町幕府3代将軍・足利義満の法名「鹿苑院殿」にちなんで命名されました。",
    "explanationEn": "The official name of Kinkaku-ji is 'Rokuon-ji'. It was built as a villa by Shogun Ashikaga Yoshimitsu and named after his Buddhist name after his death."
  },
  "fushimi-inari": {
    "question": "千本鳥居の美しい朱色のトンネルで知られる京都の「伏見稲荷大社」。境内の中にたくさん置かれている、稲荷神の使いとされる動物は何でしょうか？",
    "questionEn": "Which animal is revered as the divine messenger of the god Inari and found as stone statues throughout Fushimi Inari Shrine?",
    "options": [
      "犬",
      "猫",
      "狐（きつね）",
      "鹿"
    ],
    "optionsEn": [
      "Dog",
      "Cat",
      "Fox (Kitsune)",
      "Deer"
    ],
    "correctIndex": 2,
    "explanation": "伏見稲荷大社では、古くから「狐（白狐）」が五穀豊穣・商売繁盛の神様である稲荷大神の使いと信じられており、口に鍵や宝玉をくわえた狐の石像が多く見られます。",
    "explanationEn": "Foxes (Kitsune) are considered the holy messengers of Inari, the Shinto deity of agriculture and business. You will see many fox statues clutching keys or jewels."
  },
  "fujisan": {
    "question": "日本最高峰であり世界文化遺産でもある「富士山」の標高は、次のうちどれでしょうか？",
    "questionEn": "What is the exact altitude of Mount Fuji, Japan's tallest and most sacred peak?",
    "options": [
      "2,776メートル",
      "3,776メートル",
      "4,776メートル",
      "5,776メートル"
    ],
    "optionsEn": [
      "2,776 meters",
      "3,776 meters",
      "4,776 meters",
      "5,776 meters"
    ],
    "correctIndex": 1,
    "explanation": "富士山の標高は「3,776メートル」で、日本で最も高い活火山です。その美しさと信仰・芸術の歴史から世界文化遺産に登録されました。",
    "explanationEn": "Mount Fuji stands proud at '3,776 meters' (12,388 feet) tall, making it the highest and most iconic alpine peak in Japan."
  },
  "dotonbori": {
    "question": "大阪の「道頓堀（どうとんぼり）」の名物看板として非常に有名な、両手を上げてゴールインするポーズを描いたネオン看板は何でしょうか？",
    "questionEn": "Which famous neon billboard in Osaka's Dotonbori depicts a runner crossing a blue finish line with both hands raised?",
    "options": [
      "カニの看板",
      "グリコ看板（ランナー）",
      "ふぐの看板",
      "くいだおれ太郎の看板"
    ],
    "optionsEn": [
      "Giant Moving Crab Sign",
      "Glico Running Man Sign",
      "Zuboraya Fugu Blowfish Sign",
      "Kuidaore Taro Drummer Doll"
    ],
    "correctIndex": 1,
    "explanation": "道頓堀のシンボルである「グリコサイン」は、江崎グリコの菓子マークに描かれたランナーが青いトラックを走り抜けてゴールインする姿を巨大なネオンで描いた名物看板です。",
    "explanationEn": "The 'Glico Running Man Sign' is a massive iconic neon board installed along the Dotonbori canal, showing an athlete crossing a blue stadium finish line in triumph."
  },
  "nara-park": {
    "question": "約1,200頭の野生のシカが暮らす「奈良公園」において、シカに安全に餌をあげるために特別に作られて販売されているおやつの名前は何でしょうか？",
    "questionEn": "What is the name of the special round crackers sold to visitors in Nara Park to feed the free-roaming wild deer safely?",
    "options": [
      "シカチョコ",
      "鹿せんべい（Shika-senbei）",
      "シカサブレ",
      "鹿団子"
    ],
    "optionsEn": [
      "Deer Chocolate",
      "Shika-senbei (Deer Crackers)",
      "Deer Sablé Cookie",
      "Deer Dango Balls"
    ],
    "correctIndex": 1,
    "explanation": "奈良公園内では米ぬかと小麦粉だけで作られた無添加の「鹿せんべい（シカせんべい）」が販売されており、売上の一部はシカの保護活動に役立てられています。",
    "explanationEn": "Visitors can buy 'Shika-senbei' (Deer Crackers), which are specially formulated sugar-free grain snacks, to feed the park's sacred deer."
  },
  "akihabara": {
    "question": "オタク文化の聖地「秋葉原」の歴史的な起源として、第二次世界大戦後にJR高架下などに立ち並んだのが始まりとされるものは何でしょうか？",
    "questionEn": "What was the historical origin of Akihabara, which started under the railway tracks shortly after World War II?",
    "options": [
      "同人誌の即売マーケット",
      "ラジオ部品などを売る露店の「電気街（電気の闇市）」",
      "メイドによる飲食のおもてなし店",
      "フィギュアのオークション会場"
    ],
    "optionsEn": [
      "Doujinshi independent book markets",
      "Street stalls selling radio components ('Electronics Black Market')",
      "Cozy cafes hosted by thematic maid servers",
      "Rare retro figure auction showrooms"
    ],
    "correctIndex": 1,
    "explanation": "秋葉原は戦後の焼け野原の中、JR総武線ガード下などにラジオ部品を売る露店が集積した「電気街（闇市）」が発祥であり、これが現代のハイテク・オタクの街へ発展しました。",
    "explanationEn": "Akihabara began as an 'electronics black market' of street stalls selling wireless radio components under the train tracks after WWII, later scaling into the technology haven of today."
  },
  "shinjuku-gyoen": {
    "question": "新宿のビル群に囲まれた「新宿御苑」。明治時代にこの庭園が建設された際、どのような目的で造られたでしょうか？",
    "questionEn": "When Shinjuku Gyoen was constructed in the Meiji era, what was its original purpose?",
    "options": [
      "一般市民のための公共の運動公園",
      "皇室専用の優美な庭園（ロイヤルガーデン）",
      "海外から輸入した野生動物の動物園",
      "日本最大の軍事用訓練場"
    ],
    "optionsEn": [
      "A public sporting park for general citizens",
      "An elegant private garden reserved exclusively for the Imperial Family",
      "A zoological garden importing exotic wild animals",
      "The largest military drill ground in Tokyo"
    ],
    "correctIndex": 1,
    "explanation": "新宿御苑は、元々は信州高遠藩内藤家の下屋敷跡地でしたが、明治39年に「皇室庭園」として近代的に整備され、戦後に一般開放されて国民公園となりました。",
    "explanationEn": "Shinjuku Gyoen was originally constructed as an Imperial Royal Garden for the Emperor's Family in 1906, before being converted into a public national park after WWII."
  },
  "hiroshima-itsukushima": {
    "question": "広島の「厳島神社（いつくしまじんじゃ）」の大鳥居が、海の上に美しく立っているように見える最も大きな理由（建築的特徴）は何でしょうか？",
    "questionEn": "What is the remarkable structural reason why the massive Torii gate of Itsukushima Shrine stands stable on the seabed without collapsing?",
    "options": [
      "海底の岩盤深くに鉄パイプでガッチリと溶接されているため",
      "鳥居自体の巨大な重量（自重）と、木材の絶妙なバランスで海底に置かれているだけの構造だから",
      "透明なコンクリートの支柱で周囲から支えられているため",
      "潮が満ちた時に浮かび上がるよう、中が空洞のプラスチック製だから"
    ],
    "optionsEn": [
      "It is welded and bolted deep into the bedrock using massive underground steel pipes",
      "It stands purely by its own immense weight (gravity) and superb wooden balance, resting naturally on the seabed",
      "It is braced by transparent high-strength concrete pillars on all sides",
      "It is built from hollow plastic blocks designed to float like a buoy at high tide"
    ],
    "correctIndex": 1,
    "explanation": "厳島神社の大鳥居は、実は海底の泥の中に柱を埋めているのではなく、鳥居自体の重さ（約60トン）と、主柱・袖柱が絶妙な重心バランスで海底に「置かれているだけ」の自立構造となっています。",
    "explanationEn": "The gate is not buried in the seabed; rather, its heavy 60-ton timber frame and six-pillar base sit naturally on the sand, stabilized purely by gravity and engineering balance."
  },
  "hokkaido-otaru": {
    "question": "ロマンチックなガス灯とレトロな倉庫群で有名な「小樽運河（おたるうんが）」。この運河が栄えた「大正〜昭和初期」における主な役割は何でしょうか？",
    "questionEn": "What was the primary maritime role of the gorgeous Otaru Canal during its peak in the Taisho and early Showa eras?",
    "options": [
      "新幹線を通すための水中トンネル의実験場",
      "沖合の船から港の倉庫へ荷物を運ぶ小舟（はしけ）が通るための水路",
      "地元の子供たちが安全に泳ぐための海水プール",
      "サケを効率よく捕獲するための専用の養殖場"
    ],
    "optionsEn": [
      "An experimental site for bullet train underwater tunnels",
      "A waterway for small barges ('Hashike') transferring goods between offshore cargo ships and warehouses",
      "A public saltwater swimming pool for local children",
      "A dedicated artificial hatchery to breed salmon efficiently"
    ],
    "correctIndex": 1,
    "explanation": "小樽運河は、大きな船から港の倉庫へと荷物を輸送する「はしけ（小舟）」が効率よく往来するために大正12年に建設された、北海道の物流の大動脈でした。",
    "explanationEn": "Completed in 1923, the canal served as a key waterway for flat-bottomed cargo barges (Hashike) carrying goods back and forth from larger ships anchored offshore."
  },
  "okinawa-kokusai": {
    "question": "那覇市の中央を走るメインストリート「国際通り」。戦後の焼け野原から目覚ましいスピードで復興したことから、この通りは別名何と呼ばれているでしょうか？",
    "questionEn": "What is the famous nickname of Okinawa's Kokusai Dori street, earned due to its rapid and miraculous post-WWII economic recovery?",
    "options": [
      "奇跡の1マイル（Miracle Mile）",
      "黄金のハイウェイ",
      "トロピカル・アベニュー",
      "シーサーロード"
    ],
    "optionsEn": [
      "The Miracle Mile",
      "The Golden Highway",
      "Tropical Avenue",
      "Shisa Road"
    ],
    "correctIndex": 0,
    "explanation": "国際通りは、戦後の凄惨な瓦礫の山からわずか数年で那覇のエンタメ・商業の中心地へと劇的に復興を遂げたことから、「奇跡の1マイル」という素晴らしい愛称で呼ばれています。",
    "explanationEn": "Kokusai Dori was dubbed 'The Miracle Mile' because it rose rapidly from the rubble of WWII to become Okinawa's bustling commercial center in a matter of years."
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
    console.log('🦅 Starting Travel Japanese & Tourism SEO Pages Pre-rendering (Phase 2)...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_travel.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Japanese Travel data file at src/data/seo_vocab_travel.js');
        return;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_TRAVEL;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word; // JP/EN word/title
        const nameRaw = item.name; // details name
        const color = item.color || '#ff4757'; // Coral Red default

        const quiz = TRAVEL_QUIZZES[slug] || {
            question: "日本の観光地での正しいマナーは？",
            questionEn: "What is correct travel manners in Japan?",
            options: ["静かに観光する", "ゴミを捨てる", "大声を出す", "どこでも写真撮影"],
            optionsEn: ["Sightsee quietly", "Litter trash", "Shout out loud", "Take photos anywhere"],
            correctIndex: 0,
            explanation: "周囲に配慮しつつマナーを守って静かに観光するのが基本です。",
            explanationEn: "Being considerate of others and respecting local guidelines is the fundamental rule."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `日本の観光地と旅行日本語「${wordRaw}」の正しいマナー・歴史・英訳例文 | ${nameRaw} | Eagle Online`,
                description: `日本旅行や観光の準備層必見！日本の大人気観光地・旅行実用日本語「${wordRaw}」の見どころ、正しい作法、文化的背景、英訳付きの旅行会話フレーズを完備。日本を楽しく安全に旅しましょう！`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Travel Japanese & Sightseeing: "${wordRaw}" Tour Guide, Cultural Origins & Useful Phrases | ${nameRaw} | Eagle Online`,
                description: `A comprehensive guide to Japanese tourist spots and travel phrases: "${wordRaw}". Master correct sightseeing etiquette, local rules, cultural roots, and useful daily bilingual dialogue cards.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/travel/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the tourist significance of "${wordRaw}"?` : `「${wordRaw}」の観光的意義と見どころは何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the cultural history of "${wordRaw}"?` : `「${wordRaw}」の歴史的起源やルーツについて教えてください。`,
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
                "name": `Japanese Travel Guide & Language: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Beginner / Intermediate Travel Study",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Travel Phrases, Culture & Local Etiquette" : "日本の観光名所・実用旅行日本語会話",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/travel/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/travel/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/travel/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/travel/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/travel/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #1c090c 0%, #0a0304 100%);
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
            box-shadow: 0 0 10px rgba(255,71,87,0.1);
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
            background: linear-gradient(90deg, ${color}, #ff7f50);
        }
        .kaomoji-display {
            font-size: 2.8rem;
            font-weight: 950;
            margin: 24px 0;
            color: #fff;
            text-shadow: 0 0 25px rgba(255, 71, 87, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #3a0d13 100%);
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
            box-shadow: 0 6px 20px rgba(255, 71, 87, 0.25);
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
            color: #ff7f50;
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
            background: linear-gradient(135deg, #1f090b 0%, #0a0304 100%);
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
            background: rgba(20, 10, 12, 0.45);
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
            background: linear-gradient(90deg, ${color}, #ff7f50);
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
            background: linear-gradient(135deg, ${color} 0%, #3a0d13 100%);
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
            box-shadow: 0 6px 20px rgba(255, 71, 87, 0.3);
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
            🗺️ ${isEn ? `Travel Guide / ${item.category}` : `日本の観光地 / ${item.category}`}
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
                📋 <span>${isEn ? 'Copy Location Name' : 'コピペ用に地名・表現をコピー'}</span>
            </button>
        </div>
 
        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">🗺️ ${isEn ? 'Sightseeing Details & Meaning' : '見どころと観光解説'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>
 
        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">📜 ${isEn ? 'Historical Origins' : '歴史と文化のルーツ'}</h2>
            <p class="card-text">
                ${isEn ? item.originEn : item.origin}
            </p>
        </div>
 
        <!-- How to Use Card (Etiquette & Taboos) -->
        <div class="content-card">
            <h2 class="card-h2">🚨 ${isEn ? 'Travel Etiquette & Survival Phrases' : '現地でのマナーと役立つ旅行日本語'}</h2>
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Travel Quiz' : '1問限定！日本観光クイズ'}</h2>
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
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, ${color} 0%, #3a0d13 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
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
        <div class="banner-avatar">🗺️</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Explore Japan with Haruka! 🗺️' : 'ハルカ部長と日本中を旅しよう！ 🗺️'}</div>
            <div class="banner-text">${isEn ? 'Access offline survival Japanese phrases on the go in Story Mode!' : 'ストーリーモードで旅行先や観光名所のサバイバル日本語表現を体験しよう！'}</div>
        </div>
        <a href="${OFFICIAL_DOMAIN}/" class="banner-cta-btn">
            ${isEn ? 'Get App' : 'アプリを始める'}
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
 
    console.log(`🎉 Generated ${totalGenerated} static travel dictionary HTML files!`);
}
 
generateAll().catch(err => {
    console.error('❌ Error during travel pages generation:', err);
});
