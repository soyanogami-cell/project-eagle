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

const EMERGENCY_QUIZZES = {
  "tasukete": {
    "question": "身の危険や重大なトラブルに遭遇した際、周囲の日本人に最も早く危機を伝える正しい叫び方はどれですか？",
    "questionEn": "Which is the correct emergency phrase to shout to get immediate help from Japanese bystanders?",
    "options": [
      "「たすけて！（Tasukete!）」",
      "「こんにちは！（Konnichiwa!）」",
      "「ごちそうさま！（Gochisōsama!）」",
      "「お邪魔します！（Ojamashimasu!）」"
    ],
    "optionsEn": [
      "\"Tasukete!\" (Help me!)",
      "\"Konnichiwa!\" (Hello!)",
      "\"Gochisōsama!\" (Thank you for the feast!)",
      "\"Ojamashimasu!\" (Excuse me for intruding!)"
    ],
    "correctIndex": 0,
    "explanation": "「たすけて！」は救助を求める最も強力な言葉です。日本の街頭で大声を出すのは極めて珍しいため、この言葉を発すると周囲は直ちに対応してくれます。",
    "explanationEn": "Screaming 'Tasukete!' is the ultimate distress siren. Since shouting in public is highly rare in Japan, it instantly alerts everyone to a true crisis."
  },
  "emergency-119": {
    "question": "日本国内で急病、大ケガ、または火災が発生した際、救急車や消防車を呼ぶための緊急電話番号はどれですか？",
    "questionEn": "What is the free emergency number to call an ambulance or fire engine in Japan?",
    "options": [
      "119番",
      "110番",
      "117番",
      "911番"
    ],
    "optionsEn": [
      "119",
      "110",
      "117",
      "911"
    ],
    "correctIndex": 0,
    "explanation": "日本では救急車（Kyūkyūsha）と消防車（Shōbōsha）は「119番」です。24時間365日通話無料であり、英語の三者通話通訳サービスも自動で対応されます。",
    "explanationEn": "Dial 119 for medical/fire emergencies. For crime or police, dial 110. The 119 line features English-speaking translation operators."
  },
  "emergency-110": {
    "question": "盗難、事件、事故などの犯罪やトラブルに巻き込まれた際、警察（ポリス）を呼ぶ緊急番号はどれですか？",
    "questionEn": "What is the emergency phone number to contact the police in Japan?",
    "options": [
      "110番",
      "119番",
      "104番",
      "911番"
    ],
    "optionsEn": [
      "110",
      "119",
      "104",
      "911"
    ],
    "correctIndex": 0,
    "explanation": "警察（警察官の出動）への緊急通報は「110番（ひゃくとおばん）」です。事故やトラブルの場所（GPSや近くの目印）を伝えます。英語対応も可能です。",
    "explanationEn": "Dial 110 ('Hyakuto-ban') for police. A patrol car will be dispatched immediately. You can request English by saying 'English, please'."
  },
  "koban-search": {
    "question": "日本の街角の至る所にある、警察官が常駐し、道案内や落とし物の届出を受け付ける施設を何と呼びますか？",
    "questionEn": "What is the small neighborhood police post staffed by officers located near train stations called?",
    "options": [
      "交番（こうばん - Koban）",
      "交差点（こうさてん）",
      "郵便局（ゆうびんきょく）",
      "コンビニエンスストア"
    ],
    "optionsEn": [
      "Koban (Police Box).",
      "Kosaten (Intersection).",
      "Yubinkyoku (Post Office).",
      "Convenience Store."
    ],
    "correctIndex": 0,
    "explanation": "「交番（Koban）」は日本が世界に誇る地域密着型の防犯シェルターです。道に迷ったり、財布を落としたり、防犯に怯えているときはここに駆け込みます。",
    "explanationEn": "Koban is a micro police sub-station. Officers help with directions, register lost wallets, and serve as safe havens if you feel followed."
  },
  "lost-passport": {
    "question": "日本旅行中にパスポートを紛失した場合、大使館に行く『前』に、必ず最寄りの交番や警察署で行うべき手続きはどれですか？",
    "questionEn": "If you lose your passport in Japan, what must you do at a police box BEFORE applying at your embassy?",
    "options": [
      "「遺失届（いしつとどけ）」を提出して「受理番号（じゅりばんごう）」を控える",
      "警察署の留置場に宿泊の予約をする",
      "新しいパスポートを警察署のコピー機で印刷してもらう",
      "警察官と記念写真を撮影する"
    ],
    "optionsEn": [
      "File a 'Lost Property Report' and receive an official 'Receipt Number' (Juri-bango).",
      "Book an overnight accommodation stay inside the police holding cell.",
      "Ask the officer to print a new passport sheet using the office copier.",
      "Take a commemorative souvenir photo together with the police officers."
    ],
    "correctIndex": 0,
    "explanation": "パスポートをなくしたら、まず交番で遺失届を出し、発行された「受理番号」を控えます。この番号がないと、大使館での臨時渡航書（再発行）の手続きが行えません。",
    "explanationEn": "Embassy officials require a police receipt number (Juri-bangō) to process emergency travel papers. File the lost report at any Koban first."
  },
  "earthquake-action": {
    "question": "大地震（じしん）が発生して激しく揺れている最中、真っ先に取るべき正しい安全行動はどれですか？",
    "questionEn": "What is the absolute first action you must take during an active earthquake shaking?",
    "options": [
      "頑丈な机やテーブルの下に潜り込み、頭を守って揺れが収まるまで動かない",
      "パニックになって大声を叫びながら、エレベーターを使って外に飛び出す",
      "窓ガラスの真横に立ち、外の様子を撮影する",
      "荷物を全て持って階段を全力で駆け上がる"
    ],
    "optionsEn": [
      "Get under a sturdy table, protect your head, and hold on until shaking stops.",
      "Panic and rush outside using the building's elevator immediately.",
      "Stand directly next to window glass to record video of the shaking outside.",
      "Gather all your suitcases and sprint up the emergency stairs."
    ],
    "correctIndex": 0,
    "explanation": "地震の際は頭上の落下物（照明やガラス）が最も危険です。机の下に入って頭を守る（Drop, Cover, Hold on）のが鉄則です。揺れの間は慌てて外に出てはいけません。",
    "explanationEn": "Falling glass or ceiling panels cause the most injuries. Hide under a desk immediately. Never use elevators during or after a tremor."
  },
  "evacuation-area": {
    "question": "災害が深刻化し、ホテルや建物に留まるのが危険になった際に避難する、学校や体育館などの安全施設を何と呼びますか？",
    "questionEn": "What are the designated public safety shelters like schools or gymnasiums called during disasters?",
    "options": [
      "避難所（ひなんじょ）/ 避難場所",
      "市役所（しやくしょ）",
      "警察署（けいさつしょ）",
      "カラオケボックス"
    ],
    "optionsEn": [
      "Hinanjo (Evacuation Shelter).",
      "Shiyakusho (City Hall).",
      "Keisatsusho (Police Station).",
      "Karaoke Box (Karaoke parlor)."
    ],
    "correctIndex": 0,
    "explanation": "「避難所（Hinanjo）」は、災害時に無料で宿泊スペース、非常食、飲料水、情報を提供するスペースです。地元の学校やコミュニティセンターが指定されています。",
    "explanationEn": "Hinanjo are public schools or gymnasiums opened to provide free blankets, water, food rations, and disaster information to all refugees."
  },
  "drugstore-help": {
    "question": "日本旅行中に急に頭が痛くなった際、薬局の薬剤師に伝える最も適切なフレーズはどれですか？",
    "questionEn": "Which is the most appropriate phrase to tell a pharmacist if you get a severe headache?",
    "options": [
      "「頭が痛いです。薬をください。（Atama ga itai desu.）」",
      "「お腹が空きました。寿司をください。」",
      "「ここはどこですか。助けてください。」",
      "「お会計をお願いします。」"
    ],
    "optionsEn": [
      "\"Atama ga itai desu. Kusuri o kudasai.\" (My head hurts. Medicine, please.)",
      "\"Onaka ga skimashita. Sushi o kudasai.\" (I am hungry. Sushi, please.)",
      "\"Koko wa doko desu ka. Tasukete kudasai.\" (Where is this place? Help me.)",
      "\"Okaikei o onegai shimasu.\" (The bill, please.)"
    ],
    "correctIndex": 0,
    "explanation": "ドラッグストアで薬を求める際は、「体調が悪いです（Taichō ga warui desu）」と伝え、痛む部位を「〇〇が痛いです（Itai desu）」と指し示します。",
    "explanationEn": "Describe the location + 'itai desu' (hurts). 'Atama' is head, 'Onaka' is stomach, 'Kusuri o kudasai' translates to 'Please give me medicine'."
  },
  "heatstroke": {
    "question": "日本の猛烈に暑くて湿度の高い夏の屋外を歩く際、熱中症（脱水症状）を防ぐ最高のハックはどれですか？",
    "questionEn": "What is the best survival hack to prevent 'Netschusho' (heatstroke) during hot Japanese summers?",
    "options": [
      "スポーツドリンクで水分を取り、コンビニ等で『塩分タブレット』を買って摂取する",
      "水を一切飲まずに、汗を限界まで我慢して歩き続ける",
      "ウイスキーなどの強いアルコールを飲んで水分補給する",
      "全身にウールの毛布を巻き付けて日光を遮断する"
    ],
    "optionsEn": [
      "Drink electrolyte sports drinks, and consume sodium/salt tablets bought at convenience stores.",
      "Avoid drinking any water and endure sweating to the absolute limit.",
      "Chug strong whiskey or spirits to hydrate your organs.",
      "Wrap heavy wool blankets around your body to block out sunlight."
    ],
    "correctIndex": 0,
    "explanation": "日本の夏は湿度が80%を超えるサウナのような環境です。汗で塩分も失われるため、ポカリスエット等の飲料と「塩分タブレット」の同時補給が必須の生存ハックです。",
    "explanationEn": "Sweat does not evaporate well in high humidity, causing rapid core heat rises. Salty candies (Enbun-chāji) and sports drinks are lifesavers."
  },
  "cardiac-aed": {
    "question": "駅や公共スペースで突然倒れて心臓が停止している人を発見した際、電気ショックを与えるために使用する赤い箱に入った機器を何と呼びますか？",
    "questionEn": "What is the automated cardiac shock device in a red case installed in public stations called?",
    "options": [
      "AED（自動体外式除細動器）",
      "GPS（位置情報システム）",
      "ETC（自動料金収受システム）",
      "ATM（現金自動預払機）"
    ],
    "optionsEn": [
      "AED (Automated External Defibrillator).",
      "GPS (Global Positioning System).",
      "ETC (Electronic Toll Collection device).",
      "ATM (Automated Teller Machine)."
    ],
    "correctIndex": 0,
    "explanation": "「AED」は、一般市民でも使える心肺蘇生の危機管理デバイスです。電源を入れるとすべて日本語音声でやり方をイラスト付きで説明してくれます。",
    "explanationEn": "AED stands for Automated External Defibrillator. Japan has the highest density globally. Voice prompts guide you through step-by-step."
  },
  "typhoon-stay": {
    "question": "巨大な台風（タイフーン）が直撃する日に、安全を確保するための最も鉄則とされる行動はどれですか？",
    "questionEn": "What is the absolute golden rule to ensure safety on a day a massive typhoon directly hits?",
    "options": [
      "不要不急の外出を完全に避け、食料や水を確保してホテルや屋内で待機する",
      "傘を持って、風の強さを検証するために橋の上や海沿いに行ってみる",
      "風で飛ばされないように、屋根の上に登って屋根板を手で押さえ続ける",
      "電車の線路に沿って、歩いて観光地へ向かう"
    ],
    "optionsEn": [
      "Completely avoid all outdoor activities, stock up on food, and stay inside your room.",
      "Grab an umbrella and walk to coastal bridges to test the strength of the winds.",
      "Climb onto the roof and hold down the shingles with your bare hands to stop them flying.",
      "Walk directly along the train tracks to attempt reaching your sightseeing spot."
    ],
    "correctIndex": 0,
    "explanation": "台風の接近時は、暴風による飛来物や看板の落下、突発的な大雨による浸水が非常に危険です。不要不急の外出は絶対に行わず、屋内で安全を確保します。",
    "explanationEn": "Flying signs and massive roof tiles become lethal weapons. Trains will shut down. Stay safe indoors and check real-time weather apps."
  },
  "lost-child": {
    "question": "ショッピングモールや駅の混雑エリアで自分の子供が迷子（まいご）になった際、最初に取るべき最もスマートな行動はどれですか？",
    "questionEn": "What is the smartest initial action if your child goes missing inside a crowded shopping mall?",
    "options": [
      "インフォメーションカウンターに行き、子供の服の色や名前を伝えて館内放送を頼む",
      "自力で探すために、大声で怒鳴り散らしながらモール内の商品を投げ散らかす",
      "諦めて、新しい子供を育てる計画を立てる",
      "モールの非常ベルをすべて押してパニックを引き起こす"
    ],
    "optionsEn": [
      "Head to the information desk, state their age and clothes, and request a PA announcement.",
      "Rage across the mall, knocking over shelves to search on your own.",
      "Give up entirely and make plans to raise a different child.",
      "Trigger all emergency fire alarms in the building to cause panic."
    ],
    "correctIndex": 0,
    "explanation": "商業施設のインフォメーションカウンターでは、非常に親切に「迷子のお知らせ（Maigo no oshirase）」を放送し、全警備員と連携して迅速に捜索してくれます。",
    "explanationEn": "Information desks will instantly broadcast a description ('Maigo announcement') to all guards, tracking them down highly efficiently."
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
    console.log('📞 Starting Emergency & Survival Japanese SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_emergency.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Emergency data file at src/data/seo_vocab_emergency.js');
        return 0;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_EMERGENCY;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#e74c3c'; // Emergency Red default

        const quiz = EMERGENCY_QUIZZES[slug] || {
            question: "緊急時の助けの求め方は？",
            questionEn: "What is the correct way to call for help?",
            options: ["たすけて！と大声を出す", "静かに座る", "笑う", "歌う"],
            optionsEn: ["Shout 'Tasukete!' out loud", "Sit silently", "Laugh", "Sing"],
            correctIndex: 0,
            explanation: "危険に遭遇した際は、周囲に届く大声で「たすけて！」と叫び、警察（110）や救急（119）に通報するのが正しい鉄則です。",
            explanationEn: "Scream 'Tasukete!' in physical danger and immediately dial 110 (Police) or 119 (Ambulance)."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `緊急時のサバイバル日本語と防犯「${wordRaw}」の意味と実用会話例文 | ${nameRaw} | Eagle Online`,
                description: `日本旅行中の病気、大ケガ、地震、パスポート紛失時の「${wordRaw}」の正しい対処法、119番の掛け方、交番の探し方と例文を徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Emergency Japanese Survival "${wordRaw}" Meaning, Hacks & Phrases | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese emergency survival custom "${wordRaw}". Copy to clipboard, detailed English explanation, 110/119 codes, earthquake safety, and natural conversation examples for unexpected crises.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/medical/${slug}${lang.suffix}.html`; // Map to medical folder
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the Japanese emergency phrase "${wordRaw}"?` : `緊急サバイバル会話「${wordRaw}」の意味は何ですか？`,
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
                "name": `Japanese Emergency & Survival Phrases: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Practical Japanese Survival Culture",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japan Police/Ambulance calling, Earthquake Safety & Lost Passports" : "日本での緊急時の対処法・警察110番と救急119番・交番の利用方法・地震対策",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/medical/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/medical/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/medical/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/medical/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/medical/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #230805 0%, #030100 100%);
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
            background: linear-gradient(135deg, ${color} 0%, #200403 100%);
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
            background: linear-gradient(135deg, ${color} 0%, #200403 100%);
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
            📞 ${isEn ? `Survival Guide / ${item.category}` : `緊急サバイバル会話 / ${item.category}`}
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Survival Quiz' : '1問限定！緊急時対策クイズ'}</h2>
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

    console.log(`✅ Pre-rendered ${totalGenerated} Emergency & Survival Japanese SEO pages successfully!`);
    return totalGenerated;
}


generateAll().catch(err => {
    console.error(err);
    process.exit(1);
});
