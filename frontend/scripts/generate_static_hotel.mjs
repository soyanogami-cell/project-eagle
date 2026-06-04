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

const HOTEL_QUIZZES = {
  "hotel-checkin": {
    "question": "ホテルのフロントに到着し、宿泊手続きを開始するための代表的な会話表現はどれですか？",
    "questionEn": "Which is the standard phrase to start your check-in process at the hotel front desk?",
    "options": [
      "「すみません、チェックインをお願いします。」",
      "「おい！一番豪華なスイートルームをタダでよこせ！」",
      "「お会計をお願いします。」",
      "「パスポートは絶対に持っていません。」"
    ],
    "optionsEn": [
      "\"Sumimasen, chekku-in o onegai shimasu.\" (Excuse me, check-in please.)",
      "\"Oi! Ichiban gōka na suītorūmu o tada de yokose!\" (Hey! Give me the best suite room for free!)",
      "\"Okaikei o onegai shimasu.\" (Bill, please.)",
      "\"Pasupōto wa zettai ni motte imasen.\" (I absolutely do not carry a passport.)"
    ],
    "correctIndex": 0,
    "explanation": "「チェックインをお願いします」とフランクに笑顔で伝えます。宿を代表する大切な挨拶です。",
    "explanationEn": "Simply walk to the desk and say 'Chekku-in onegai shimasu'. They will prepare your registration form and copy your passport."
  },
  "hotel-wifi": {
    "question": "客室でインターネットを使いたい場合、パスワードを尋ねる最も実用的な質問フレーズはどれですか？",
    "questionEn": "Which is the most practical question phrase to ask for the room Wi-Fi password?",
    "options": [
      "「Wi-Fiのパスワードを教えてください。」",
      "「スマートフォンの画面が割れたので弁償してください。」",
      "「Wi-Fiの電波をすべて止めてもらえますか？」",
      "「お水をもらえますか？」"
    ],
    "optionsEn": [
      "\"Wi-Fi no pasuwādo o oshiete kudasai.\" (Please tell me the Wi-Fi password.)",
      "\"Sumātophon no gaman ga wareta node benshō shite kudasai.\" (My phone screen broke; pay for it.)",
      "\"Wi-Fi no denpa o subete tomete moraemasu ka?\" (Can you turn off all Wi-Fi signals?)",
      "\"Omizu o moraemasu ka?\" (Can I have some water?)"
    ],
    "correctIndex": 0,
    "explanation": "「Wi-Fiのパスワードを教えてください」と伝えます。英語のままでも十分通じますが、日本語で言うとスタッフへの良い練習になります。",
    "explanationEn": "Ask 'Waifai no pasuwādo o oshiete kudasai'. It's highly universally understood and appreciated at any hotel reception."
  },
  "hotel-amenity": {
    "question": "客室のアメニティ（追加のタオル）をフロントに依頼したい場合、最もスマートな表現はどれですか？",
    "questionEn": "What is the smartest way to request extra amenities (like an extra towel) at the hotel?",
    "options": [
      "「新しいタオルをもう1枚いただけますか？」",
      "「このタオル、汚れているので洗っておいてください。」",
      "「部屋のタオルをすべて持ち帰ってもいいですか？」",
      "「毛布を10枚持ってきてください。」"
    ],
    "optionsEn": [
      "\"Atarashii taoru o mō ichimai itadakemasu ka?\" (Can I have one more fresh towel?)",
      "\"Kore yogorete-iru node aratte oite kudasai.\" (This is dirty; wash it for me.)",
      "\"Heya no taoru o subete mochikaette mo ii desu ka?\" (Can I take all room towels home?)",
      "\"Mōfu o jūmai motte kite kudasai.\" (Please bring 10 blankets.)"
    ],
    "correctIndex": 0,
    "explanation": "「タオルをもう1枚いただけますか？」と優しく依頼します。ほとんどのホテルで追加のタオルは無料で客室へ届けてもらうか、フロントで受け取れます。",
    "explanationEn": "Politely ask 'Taoru o mō ichimai itadakemasu ka?'. Most hotels will hand one over instantly at the front desk for free."
  },
  "hotel-luggage": {
    "question": "チェックイン前やチェックアウト後に、フロントで重いカバンを一時的に預かってもらいたい場合の正しい表現はどれですか？",
    "questionEn": "What is the correct phrase to ask the hotel desk to keep your heavy luggage before check-in or after check-out?",
    "options": [
      "「荷物を預かっていただけますか？」",
      "「このスーツケースを今すぐ捨ててください。」",
      "「荷物を部屋まで運ぶのを手伝ってください。」",
      "「お財布の中身を保管してください。」"
    ],
    "optionsEn": [
      "\"Nimotsu o azakatte itadakemasu ka?\" (Could you keep my luggage?)",
      "\"Kono sūtsukēsu o ima sugu sutete kudasai.\" (Please throw this suitcase away immediately.)",
      "\"Nimotsu o heya made hakobu no o tetsudatte kudasai.\" (Please help carry my bags to the room.)",
      "\"Osaifu no nakami o hokan shite kudasai.\" (Please store the cash inside my wallet.)"
    ],
    "correctIndex": 0,
    "explanation": "「荷物を預かっていただけますか？（Nimotsu o azakatte itadakemasu ka?）」と尋ねます。非常に安全なクロークで引換タグをもらって保管してくれます。",
    "explanationEn": "Politely ask 'Nimotsu o azakatte itadakemasu ka?'. They will hand you a claim ticket and lock your suitcases in a secure area."
  },
  "hotel-checkout": {
    "question": "伝統的な日本旅館をチェックアウトして出る際、スタッフ（仲居さん）に向けて感謝を示す美しいマナー挨拶はどれですか？",
    "questionEn": "When checking out from a traditional Japanese Ryokan inn, what is the beautiful manners phrase to show your gratitude?",
    "options": [
      "「大変お世話になりました。」",
      "「二度と来ません！」",
      "「今すぐ部屋の掃除をやり直してください。」",
      "「チェックインをやり直してください。」"
    ],
    "optionsEn": [
      "\"Taihen osewa ni narimashita.\" (Thank you so much for taking such good care of us.)",
      "\"Nido to kimasen!\" (I will never come back!)",
      "\"Ima sugu heya no sōji o yarinaoshite kudasai.\" (Re-clean my room immediately.)",
      "\"Chekku-in o yarinaoshite kudasai.\" (Redo my check-in please.)"
    ],
    "correctIndex": 0,
    "explanation": "旅館では、温かくもてなしてくれたことへの感謝を込めて「お世話になりました（Osewa ni narimashita）」と言って出るのが最高の日本のマナーです。",
    "explanationEn": "At ryokan, leaving with a warm expression of thanks like 'Osewa ni narimashita' showcases wonderful cultural respect and gratitude."
  },
  "hotel-yukata": {
    "question": "温泉旅館で「浴衣（ゆかた）」を着用する際、絶対に守らなければならない衿（えり）の重ね方ルールはどれですか？",
    "questionEn": "When wearing a 'Yukata' robe at a hot spring ryokan, what is the absolute collar wrapping rule?",
    "options": [
      "自分から見て「左側の衿」が上になるように重ねる（右前）",
      "自分から見て「右側の衿」が上になるように重ねる（左前）",
      "衿は重ねず、胸元を完全に露出して着る",
      "帯を結ばずに、完全に羽織るだけで着る"
    ],
    "optionsEn": [
      "Wrap the left collar flap OVER the right collar flap (Migi-mae).",
      "Wrap the right collar flap OVER the left collar flap (Hidari-mae).",
      "Do not overlap the collars at all; keep your chest completely exposed.",
      "Just drape it loosely over your shoulders without tying the belt (obi)."
    ],
    "correctIndex": 0,
    "explanation": "浴衣は自分から見て「左側の衿が上（右前 - Migi-mae）」が正しいルールです。右の衿を上にするとお葬式の死装束になり、非常に縁起が悪いため注意してください。",
    "explanationEn": "Always wrap the left flap over the right. Wrapping right over left is strictly a funeral custom ('Hidari-mae') and considered highly ominous/unlucky."
  },
  "hotel-futon": {
    "question": "温泉旅館で夕食に行っている間に、スタッフが畳の上に布団を綺麗に並べておいてくれるおもてなしサービスを何と呼びますか？",
    "questionEn": "What is the name of the complimentary service at ryokan where staff lay out your cozy Japanese mattresses (futon) while you are away for dinner?",
    "options": [
      "「布団を敷くサービス（布団敷き）」",
      "「セルフベッドメイク」",
      "「お部屋の片付け義務」",
      "「布団の有料レンタル」"
    ],
    "optionsEn": [
      "\"Futon o shiku sābisu\" (Laying out the Futon).",
      "\"Self bed-make\" (DIY bed making).",
      "\"Oheya no kataduke gimu\" (Room cleaning obligation).",
      "\"Futon no yūryō rentaru\" (Paid futon rental)."
    ],
    "correctIndex": 0,
    "explanation": "旅館では、夕食の間にスタッフが布団を敷いてくれます（布団敷き）。チップなどは一切不要です。散らかした私物がないよう事前に片付けておきましょう。",
    "explanationEn": "The complimentary 'Futon-shiki' service. Staff lay out futons during dinner. It is polite to tidy up clutter beforehand so they have clear tatami space."
  },
  "hotel-key": {
    "question": "日本のホテルで、部屋の中に鍵（カードキー）を入れたままドアを閉めてしまい、廊下に締め出されてしまうトラブルを何と呼びますか？",
    "questionEn": "In a Japanese hotel with auto-locking doors, what is the common term for locking yourself out with your key left inside the room?",
    "options": [
      "「インロック（締め出し）」",
      "「アウトキー」",
      "「ドアブレイク」",
      "「ロストルーム」"
    ],
    "optionsEn": [
      "\"In-lock\" (In-rokku / locked-out).",
      "\"Out-key\" (Out-key).",
      "\"Door-break\" (Door break).",
      "\"Lost-room\" (Lost room)."
    ],
    "correctIndex": 0,
    "explanation": "部屋の中に鍵を入れたまま閉めるトラブルは和製英語で「インロック（In-lock）」と言います。フロントで「インロックしました」と伝えてマスターキーを借ります。",
    "explanationEn": "Locking yourself out is known in Japan as 'In-lock' (インロック). Explain to the desk: 'In-rokku shite shimaimashita' to get a spare card key."
  },
  "hotel-lost": {
    "question": "チェックアウトした後に部屋に忘れ物をしたことに気づいた場合、フロントにかける電話で最も実用的な質問はどれですか？",
    "questionEn": "If you notice you left something behind in your room after checking out, what is the most practical phone query to ask the front desk?",
    "options": [
      "「部屋の忘れ物を探していただけますか？」",
      "「新しい部屋をもう一晩予約します。」",
      "「忘れ物はすべてゴミ箱に捨ててください。」",
      "「清掃スタッフの名前を教えてください。」"
    ],
    "optionsEn": [
      "\"Wasuremono o sagashite itadakemasu ka?\" (Could you look for my forgotten items?)",
      "\"Atarashii heya o mō ichiban yoyaku shimasu.\" (I will book another room for tonight.)",
      "\"Wasuremono wa subete gomibako ni sutete kudasai.\" (Please throw all my lost items in the trash.)",
      "\"Seisō sutaffu no namae o oshiete kudasai.\" (Please tell me the cleaning staff's names.)"
    ],
    "correctIndex": 0,
    "explanation": "「忘れ物（Wasuremono）」を探してほしいと依頼します。日本のホテル清掃員は非常に誠実ですので、高確率で金庫に保管されています。",
    "explanationEn": "Say 'Wasuremono o sagashite itadakemasu ka?'. Honest cleaning staff tag and vault lost items immediately, allowing high recovery rates."
  },
  "hotel-taxi": {
    "question": "重い荷物を持って駅へ向かうため、フロントでタクシーの手配をお願いしたい時の正しい表現はどれですか？",
    "questionEn": "When you want to ask the front desk to arrange a taxi for your heavy bags, what is the correct phrase?",
    "options": [
      "「タクシーを1台呼んでいただけますか？」",
      "「タクシーを自分で運転してもいいですか？」",
      "「一番安い自転車をレンタルしてください。」",
      "「駅まで私を背負って運んでください。」"
    ],
    "optionsEn": [
      "\"Takushī o ichidai yonde itadakemasu ka?\" (Could you call one taxi, please?)",
      "\"Takushī o jibun de unten shite mo ii desu ka?\" (Can I drive the taxi myself?)",
      "\"Ichiban yasui jitensha o rentaru shite kudasai.\" (Please rent the cheapest bicycle.)",
      "\"Eki made watashi o seotte hakonde kudasai.\" (Please carry me on your back to the station.)"
    ],
    "correctIndex": 0,
    "explanation": "「タクシーを1台呼んでください（Takushī o yonde kudasai）」と頼みます。フロントから数分でロビー正面までタクシーを手配してもらえます。",
    "explanationEn": "Ask 'Takushī o ichidai yonde itadakemasu ka?'. Front desk cooperates with local dispatchers and can usually get a taxi to the door within minutes."
  },
  "hotel-breakfast": {
    "question": "宿泊プランの朝食提供時間について、スタッフに確認する最適な質問フレーズはどれですか？",
    "questionEn": "Which is the best question phrase to confirm the dining hours of your included breakfast?",
    "options": [
      "「朝食の時間は何時から何時までですか？」",
      "「朝食はすべて無料でベッドまで届きますか？」",
      "「明日の朝ごはんは、昼の12時に食べたいです。」",
      "「朝食券を紛失したので、タダでご飯を食べさせてください。」"
    ],
    "optionsEn": [
      "\"Chōshoku no jikan wa nan-ji kara nan-ji made desu ka?\" (From what time to what time is breakfast?)",
      "\"Chōshoku wa subete muryō de beddo made todokimasu ka?\" (Is breakfast served to my bed for free?)",
      "\"Ashita no asagohan wa, hiru no jūni-ji ni tabetai desu.\" (I want to eat tomorrow's breakfast at 12:00 PM.)",
      "\"Chōshokuken o funshitsu shita node, tada de tabesasete kudasai.\" (I lost my coupon; feed me for free.)"
    ],
    "correctIndex": 0,
    "explanation": "「朝食の時間は何時からですか？」と尋ねます。朝早い出発の際や、レストラン会場の場所を確認するのにも必須の表現です。",
    "explanationEn": "Ask 'Chōshoku no jikan wa nan-ji kara nan-ji made desu ka?'. This ensures you don't miss the morning buffet before traveling."
  },
  "hotel-sento": {
    "question": "温泉や大浴場の湯船（お湯の中）に入る前に行わなければならない、日本の最も重要で厳格なルールはどれですか？",
    "questionEn": "What is the most crucial and strict Japanese rule that you must perform BEFORE entering the public bath tub/hot spring?",
    "options": [
      "「洗い場（シャワー）」で体と髪を完全に洗って汚れを落としてから入る",
      "水着と帽子、ゴーグルを着用した状態で勢いよく飛び込む",
      "湯船の中にマイ石鹸とタオルを持ち込んで、お湯の中で体をゴシゴシ洗う",
      "浴槽のお湯をすべてバケツで外へ汲み出す"
    ],
    "optionsEn": [
      "Sit at the washing station and scrub/wash your body and hair completely clean first.",
      "Vigorously dive in wearing swimsuits, swim caps, and swim goggles.",
      "Bring your personal soap and towel into the tub to scrub your skin inside the water.",
      "Scoop all the hot spring water out of the tub using a bucket."
    ],
    "correctIndex": 0,
    "explanation": "温泉の湯船は皆で共有する「きれいなお湯」です。湯船を汚さないため、必ず「最初に入浴前の洗い場（シャワー）」で体を完全に洗ってから入るのがマナーです。タオルもお湯につけてはいけません。",
    "explanationEn": " communal bathwater is sacred and shared. You must always sit at the showers and wash completely clean before touching the bathwater. Never dip your towel in."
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

async function generateAll() {
    console.log('🦅 Starting Hotel & Accommodation Survival SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_hotel.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Hotel data file at src/data/seo_vocab_hotel.js');
        return 0;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_HOTEL;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#9b59b6'; // Hotel Purple default

        const quiz = HOTEL_QUIZZES[slug] || {
            question: "日本のホテルに関する正しいマナーは？",
            questionEn: "What is the correct hotel etiquette in Japan?",
            options: ["チェックアウト時間を守る", "大声を出す", "アメニティを全て盗む", "廊下を走り回る"],
            optionsEn: ["Observe check-out times", "Shout out loud", "Steal all amenities", "Run around corridors"],
            correctIndex: 0,
            explanation: "チェックアウト時間や温泉マナーを守り、お互いに気持ちよく過ごしましょう。",
            explanationEn: "Observing check-out times and public bath etiquette is the correct way to utilize hotels."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `日本のホテルサバイバル会話「${wordRaw}」の意味と実用例文 | ${nameRaw} | Eagle Online`,
                description: `日本のホテル、伝統旅館、ホステルでの「${wordRaw}」の正しい使い方、知っておくべき温泉マナー、チェックイン・チェックアウトでの必須日常会話を徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japanese Hotel Survival "${wordRaw}" Meaning, Customs & Phrases | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese hotel and accommodation phrase "${wordRaw}". Copy to clipboard, detailed English explanation, bath etiquette, and natural conversation examples for staying in Japan.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/hotel/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the Japanese hotel phrase "${wordRaw}"?` : `ホテル日常会話「${wordRaw}」の意味は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `How do you use "${wordRaw}" at a Japanese ryokan/hotel?` : `「${wordRaw}」は宿のやり取りや温泉でどのように使いますか？`,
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
                "name": `Japanese Hotel Survival & Customs: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Beginner / Intermediate Practical Japanese",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Hotel Conversations, Ryokan Customs & Hot Spring Etiquette" : "日本のホテルでの対応・温泉/銭湯の入り方マナー・旅館の浴衣の着方",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/hotel/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/hotel/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/hotel/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/hotel/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/hotel/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #1d0f20 0%, #060208 100%);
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
            text-shadow: 0 0 25px rgba(155, 89, 182, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #150220 100%);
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
            box-shadow: 0 6px 20px rgba(155, 89, 182, 0.25);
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
            background: linear-gradient(135deg, #0b0214 0%, #040008 100%);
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
            background: rgba(8, 2, 15, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #150220 100%);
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
            box-shadow: 0 6px 20px rgba(155, 89, 182, 0.3);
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
            🏨 ${isEn ? `Hotel Guide / ${item.category}` : `ホテル・宿会話 / ${item.category}`}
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
            <h2 class="card-h2">📖 ${isEn ? 'Meaning & Practical Guide' : '感覚的な意味と解説'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>
 
        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">💡 ${isEn ? 'Cultural & Safety Background' : '文化的背景・豆知識'}</h2>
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Accommodation Quiz' : '1問限定！ホテル＆旅館サバイバルクイズ'}</h2>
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
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, ${color} 0%, #150220 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
                    🚀 ${isEn ? 'Join App for Free & Play More' : 'アプリを無料で始めてもっとクイズを解く 🚀'}
                </a>
            </div>
        </div>
 
        <!-- Internal loops linking -->
        <div style="margin-top: 40px;">
            <h3 style="font-size: 1.1rem; font-weight: 900; color: #fff; margin: 0 0 16px 0; letter-spacing: -0.2px;">
                🔗 ${isEn ? 'Japanese of the Day' : 'おすすめの関連学習群（横断SEOリンク）'}
            </h3>
            <div class="cross-links-grid">
                ${crossLinksHtml}
            </div>
        </div>
    </div>
 
    <!-- CVR Floating Banner -->
    <div class="cvr-floating-banner" id="floating-banner">
        <div class="banner-avatar">🏨</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Master Japanese Hotel Survival! 🏨' : '日本のホテル・宿サバイバル日常会話！ 🏨'}</div>
            <div class="banner-text">${isEn ? 'Learn checking-in/out, luggage storing, yukata wearing, and onsen manners with Haruka-bucho!' : 'チェックイン・アウトから荷物の預け方、大浴場や旅館の浴衣マナーまで一挙に体験しよう！'}</div>
        </div>
        <a href="${OFFICIAL_DOMAIN}/" class="banner-cta-btn">
            ${isEn ? 'Try App Free' : '無料でクイズを解く'}
        </a>
    </div>
 
    <!-- Copy Toast notification -->
    <div class="toast-notification" id="toast-notify">
        <span>✨</span> <span>${isEn ? 'Copied to Clipboard!' : 'コピーしました！'}</span>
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
 
        const quizCorrectIndex = ${quiz.correctIndex};
        const explanationJa = "${(quiz.explanation || '').replace(/"/g, '\\"')}";
        const explanationEn = "${(quiz.explanationEn || '').replace(/"/g, '\\"')}";
 
        function checkAnswer(selectedIndex) {
            const btns = document.querySelectorAll('.quiz-option-btn');
            const feedback = document.getElementById('quiz-feedback');
            const icon = document.getElementById('feedback-icon');
            const title = document.getElementById('feedback-title');
            const explanation = document.getElementById('feedback-explanation');
            
            btns.forEach((btn, idx) => {
                btn.disabled = true;
                if (idx === quizCorrectIndex) {
                    btn.classList.add('correct');
                }
                if (idx === selectedIndex && selectedIndex !== quizCorrectIndex) {
                    btn.classList.add('incorrect');
                }
            });
            
            const isCorrect = (selectedIndex === quizCorrectIndex);
            if (isCorrect) {
                icon.innerText = '⭕';
                title.innerText = "${isEn ? 'Correct! Fantastic Job!' : '正解です！大成功！'}";
                title.style.color = '#2ecc71';
            } else {
                icon.innerText = '❌';
                title.innerText = "${isEn ? 'Incorrect!' : '不正解です！'}";
                title.style.color = '#e74c3c';
            }
            
            explanation.innerText = ${isEn} ? explanationEn : explanationJa;
            feedback.style.display = 'block';
            
            if ('vibrate' in navigator) {
                navigator.vibrate(isCorrect ? [40, 40, 40] : 100);
            }
        }
 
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
 
    <div class="footer">
        © 2026 Project Eagle. Empowering Japanese Learners Worldwide. All rights reserved.
    </div>
 
</body>
</html>`;

            ensureDirectoryExistence(fullOutputPath);
            fs.writeFileSync(fullOutputPath, html, 'utf8');
            totalGenerated++;
        }

        const jsonPath = path.join(PUBLIC_DIR, `guide/hotel-data/${slug}.json`);
        ensureDirectoryExistence(jsonPath);
        fs.writeFileSync(jsonPath, JSON.stringify(item, null, 2), 'utf8');
    }

    console.log(`🎉 Generated ${totalGenerated} static Hotel guide HTML files!`);
    return totalGenerated;
}

generateAll().catch(e => {
    console.error('Error in static hotel generator:', e);
    process.exit(1);
});
