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

// 12 Bilingual High-Quality Quizzes for Kaomoji & Anime Subculture Slang
const KAOMOJI_QUIZZES = {
  "suya": {
    "question": "日本語の顔文字「( ˘ω˘ )」は、主にどのような状態や表情を表現するために使われるでしょうか？",
    "questionEn": "What physical state or cute behavior does the Japanese kaomoji '( ˘ω˘ )' primarily express?",
    "options": [
      "激しく怒って叫んでいる様子",
      "スヤスヤと安らかに眠る、または目を閉じてリラックスする様子",
      "悲しくて大泣きしている様子",
      "驚いて目を丸くしている様子"
    ],
    "optionsEn": [
      "Screaming and shouting in heavy anger",
      "Sleeping peacefully (suya-suya) or relaxing with closed eyes",
      "Crying out loud in deep sorrow",
      "Widening eyes in absolute shock"
    ],
    "correctIndex": 1,
    "explanation": "「( ˘ω˘ )」は眠っている状態の「スヤスヤ」に由来する顔文字で、目を閉じてリラックスしている様子や、可愛くスルー・とぼける仕草に広く使われます。",
    "explanationEn": "Derived from the sleeping onomatopoeia 'suya-suya', '( ˘ω˘ )' represents a cozy sleep, silent relaxation, or a cute look of ignorance."
  },
  "excited": {
    "question": "両手を上げて大喜びしている様子を表す顔文字「ヽ(≧▽≦)ﾉ」のベースとなった、日本の伝統的なお祝いの仕草は何でしょうか？",
    "questionEn": "What traditional Japanese celebratory gesture inspired the raised hands in the kaomoji 'ヽ(≧▽≦)ﾉ'?",
    "options": [
      "万歳（ばんざい）",
      "お辞儀（おじぎ）",
      "握手（あくしゅ）",
      "腕組み"
    ],
    "optionsEn": [
      "Banzai (cheering with raised arms)",
      "Ojigi (bowing respectfully)",
      "Akushu (handshaking)",
      "Arm-crossing"
    ],
    "correctIndex": 0,
    "explanation": "両手を高く上げて「やったー！」と喜ぶ顔文字は、日本の伝統的な万歳の仕草と閉じた満面の笑顔が組み合わさった大喜びの表現です。",
    "explanationEn": "The raised hands depict 'Banzai', a Japanese cheer of victory or joy performed by raising both arms high into the air."
  },
  "cry": {
    "question": "涙を流しながらも健気に笑顔を作っている顔文字「( ；∀；)」。この顔文字が表す感情として最もふさわしいものはどれですか？",
    "questionEn": "Which emotional state best describes the classic Japanese kaomoji '( ；∀；)', showing tears while maintaining a brave smile?",
    "options": [
      "心からの怒り",
      "嬉し泣きや、悲しいけれど強がっているコミカルな感情",
      "完全な無表情",
      "退屈で眠い状態"
    ],
    "optionsEn": [
      "Heartfelt, raging anger",
      "Tears of joy or a comically brave, bittersweet crying face",
      "Complete lack of any facial expression",
      "Bored and sleepy state"
    ],
    "correctIndex": 1,
    "explanation": "「( ；∀；)」は「泣き笑い」や「強がり」を表す顔文字です。ショックなことがあったものの強がって笑っているコミカルな自虐表現として大人気です。",
    "explanationEn": "Popularly known as 'Naki-Warai', '( ；∀；)' represents crying while smiling, used to joke about minor failures or show emotional moving."
  },
  "cool": {
    "question": "サングラスをかけてクールに決めている顔文字「(⌐■_■)」は、日本のネットスラングである何という表情を表現するのに最適でしょうか？",
    "questionEn": "Which Japanese slang representing a triumphant, smug, self-satisfied face is perfectly expressed by the kaomoji '(⌐■_■)'?",
    "options": [
      "泣き顔",
      "ドヤ顔（どやがお）",
      "すね顔",
      "困り顔"
    ],
    "optionsEn": [
      "Crying face (Naki-gao)",
      "Smug/Triumphant face (Doya-gao)",
      "Pouting face (Sune-gao)",
      "Troubled face (Komari-gao)"
    ],
    "correctIndex": 1,
    "explanation": "サングラスをかけた「(⌐■_■)」は、得意気な「ドヤ顔」やスマートさをアピールし、自信満々な様子を示すのにぴったりの顔文字です。",
    "explanationEn": "'(⌐■_■)' visualizes a 'Doya-gao', the famous Japanese slang for a triumphant, self-satisfied look after accomplishing a feat."
  },
  "ganbaru": {
    "question": "両拳を握りしめて「頑張るぞ！」と気合を入れている顔文字「(ง •̀_•́)ง」に使われている、「ง」という文字は元々どこの国の文字でしょうか？",
    "questionEn": "The hand parts 'ง' in the fight kaomoji '(ง •̀_•́)ง' are originally characters from which national language script?",
    "options": [
      "タイ語のアルファベット",
      "ギリシャ文字",
      "ロシアのキリル文字",
      "エジプトのヒエログリフ"
    ],
    "optionsEn": [
      "Thai Alphabet",
      "Greek Script",
      "Russian Cyrillic",
      "Egyptian Hieroglyphs"
    ],
    "correctIndex": 0,
    "explanation": "「(ง •̀_•́)ง」の拳（手）の部分「ง」は、タイ語のアルファベット（タイ文字）の「ンゴー（ngoo）」という文字を利用して拳を表現しています。",
    "explanationEn": "The clenched fist parts 'ง' are taken from the Thai alphabet. Japanese net users creatively adopted this foreign letter to resemble raised fists."
  },
  "pout": {
    "question": "口元が「ω」のような形になり、腕を組んですねているツンデレの顔文字「(。-`ω-)」。この「ω」は一般的に何に似ていることから「猫口」などと呼ばれているでしょうか？",
    "questionEn": "Why is the mouth shape 'ω' in the pouting kaomoji '(。-`ω-)' affectionately referred to as a 'Neko-guchi' (Cat mouth)?",
    "options": [
      "魚のウロコに似ているから",
      "猫や動物のω形をしたぷっくりとした可愛い上唇のラインに似ているから",
      "小石の角にそっくりだから",
      "お菓子のドーナツに似ているから"
    ],
    "optionsEn": [
      "Because it resembles shiny fish scales",
      "Because it mimics the cute, puffy 'omega-shaped' upper lip line of cats and animals",
      "Because it looks like a sharp pebble corner",
      "Because it resembles a sweet baked donut"
    ],
    "correctIndex": 1,
    "explanation": "「ω（オメガ）」というギリシャ文字を口に見立てた表現は、猫や小動物のふっくらとした可愛い上唇（マズル）のラインに激似していることから、アニメ文化で「猫口（ねこぐち）」として愛されています。",
    "explanationEn": "The letter 'ω' is used to mimic the puffy, soft upper lip of cats, representing a cute, pouting, or tsundere cartoon mouth."
  },
  "tsundere": {
    "question": "アニメ用語の「ツンデレ」の語源となった、心の変化を表す2つのオノマトペ・擬態語は何でしょうか？",
    "questionEn": "What are the two distinct Japanese onomatopoeias/mimetics that combined to create the famous anime slang 'Tsundere'?",
    "options": [
      "ツンツン（冷淡・トゲトゲ）と、デレデレ（甘える・好意を示す）",
      "ワクワク（興奮）と、ドキドキ（緊張）",
      "ニコニコ（笑顔）と、ニヤニヤ（企み）",
      "ペラペラ（流暢）と、モグモグ（食べる）"
    ],
    "optionsEn": [
      "Tsun-tsun (cold/sharp attitude) and Dere-dere (sweet/affectionate attitude)",
      "Waku-waku (excited) and Doki-doki (heart-throbbing)",
      "Niko-niko (smiling) and Niya-niya (grinning)",
      "Pera-pera (fluent) and Mogu-mogu (chewing)"
    ],
    "correctIndex": 0,
    "explanation": "ツンデレは、トゲトゲした冷たい態度「ツンツン」と、好意にデレて甘える様子「デレデレ」のギャップが語源であり、現代のアニメキャラクターの定番属性です。",
    "explanationEn": "'Tsundere' combines 'Tsun-tsun' (initially cold/hostile) with 'Dere-dere' (suddenly sweet/affectionate), representing a charming personality gap."
  },
  "otaku": {
    "question": "アニメやゲームの愛好家を指す「オタク（Otaku）」の語源となった、相手の家庭や個人を敬うための丁寧な日本語の言葉（代名詞）は何でしょうか？",
    "questionEn": "What is the highly polite Japanese formal pronoun meaning 'your house/family' that ironically served as the etymological origin of the slang 'Otaku'?",
    "options": [
      "お宅（おたく）",
      "貴様（きさま）",
      "お前（おまえ）",
      "あなた様"
    ],
    "optionsEn": [
      "Otaku (お宅 - your residence/family)",
      "Kisama (貴様 - historically polite, now highly rude)",
      "Omae (お前 - casual/informal 'you')",
      "Anata-sama (あなた様 - highly respectful 'you')"
    ],
    "correctIndex": 0,
    "explanation": "「オタク」は、もともと「お宅（あなたのご家庭・あなた自身）」という丁寧な二人称代名詞でした。1980年代の初期のSF・アニメ愛好家たちが、互いに一定の距離を保ちつつ「おたくさぁ…」と呼び合っていたことがスラング化の起源です。",
    "explanationEn": "'Otaku' originally meant 'your house/family' in polite address. Early 1980s geeks used this distant, formal term to address each other, which consolidated into the global noun."
  },
  "senpai": {
    "question": "日本の学校や職場で「先輩（Senpai）」と呼びかけるべき対象として、最も適切な人物はどのような人でしょうか？",
    "questionEn": "In the Japanese social structure of 'Senpai/Kouhai', who is the most appropriate person to address as 'Senpai'?",
    "options": [
      "自分より後に入社・入学した、経験の浅い人",
      "自分よりも先に入社・入学し、組織内での経験や年次が上の人",
      "全く別の会社で働く同い年の友人",
      "自分の実の弟や妹"
    ],
    "optionsEn": [
      "A less experienced person who entered the school/company after you",
      "A senior peer who entered the school/company before you, possessing higher experience or status",
      "A same-age friend working in a completely unrelated company",
      "Your own younger brother or sister"
    ],
    "correctIndex": 1,
    "explanation": "「先輩（せんぱい）」は、同じ組織において自分より先に入った年長者や経験者を指す敬称です。これに対して後に入った人は「後輩（こうはい）」と呼ばれます。",
    "explanationEn": "'Senpai' refers to a senior colleague or classmate who joined the organization before you. Those who join after you are known as 'Kouhai' (juniors)."
  },
  "kawaii": {
    "question": "世界共通語となった「カワイイ（Kawaii）」の歴史的ルーツとして、平安時代の古語「かほはゆし（顔映ゆし）」は元々どのような意味だったでしょうか？",
    "questionEn": "What was the original, classical Heian-period meaning of 'Kahohayushi' (顔映ゆし), which serves as the etymological root of 'Kawaii'?",
    "options": [
      "非常に美味しくて頬が落ちそうだ",
      "相手の顔をまともに見るのが恥ずかしい、または気の毒（同情）で見ていられない",
      "足元がフラフラして真っ直ぐ歩けない",
      "衣服が非常に派手で目立つ"
    ],
    "optionsEn": [
      "So delicious that your cheeks are about to drop",
      "Feeling too embarrassed to look someone in the face, or feeling deeply sorry (sympathy) for them",
      "Feeling too dizzy to walk in a straight line",
      "Clothing being extremely flashy and attention-grabbing"
    ],
    "correctIndex": 1,
    "explanation": "「可愛い」の語源は、顔を合わせるのがきまり悪い・恥ずかしい、あるいは「気の毒で見ていられない」を意味する「かほはゆし」です。そこから、小さくて気の毒・守ってあげたいという感情を経て、現代の「愛らしい（Cute）」という意味へと変化しました。",
    "explanationEn": "'Kawaii' evolved from 'Kahohayushi' (blushing/embarrassed to face someone), which shifted into feeling protective of vulnerable, small things, creating the modern concept of 'cute'."
  },
  "nani": {
    "question": "アニメ『北斗の拳』などの名セリフ「お前はもう死んでいる…」「なに！？」で世界的なミームとなった疑問詞「なに」。これは英語で言うとどの疑問詞と同じでしょうか？",
    "questionEn": "The iconic exclamation 'Nani!?' is globally famous in anime memes. What is its exact equivalent in English?",
    "options": [
      "Where",
      "What",
      "Who",
      "Why"
    ],
    "optionsEn": [
      "Where",
      "What",
      "Who",
      "Why"
    ],
    "correctIndex": 1,
    "explanation": "「なに（何）」は英語の「What」に完全に相当します。驚愕のあまり「何だって！？」と聞き返すようなアニメならではの劇的でオーバーなリアクションとして愛されています。",
    "explanationEn": "'Nani' directly translates to 'What?'. It is meme'd worldwide as a dramatic, high-pitched expression of pure disbelief or shock."
  },
  "ara-ara": {
    "question": "アニメでお姉さんキャラがよく使う「あらあら（Ara Ara）」という言葉は、本来どのような人が日常的によく口にする表現でしょうか？",
    "questionEn": "In natural spoken Japanese, who traditionally and commonly utters the exclamation 'Ara ara' (My, my) in daily life?",
    "options": [
      "小さな子供や小学生",
      "中高年の女性や母親が、子供の小さないたずらを優しく嗜める際",
      "ビジネスの電話で商談中の営業マン",
      "激しいスポーツの試合で叫ぶ選手"
    ],
    "optionsEn": [
      "Small toddlers or elementary school children",
      "Middle-aged/older women or mothers gently reacting to a child's small mischief",
      "Sales representatives handling high-stakes business phone calls",
      "Athletes shouting on the field during intense sports matches"
    ],
    "correctIndex": 1,
    "explanation": "「あらあら（あらまあ）」は、もともと日本の年配の女性や母親が、子供のちょっとした失敗やいたずらを優しく嗜めたり、穏やかに驚いたりする際の伝統的な感嘆表現です。",
    "explanationEn": "'Ara ara' is a maternal or grandmotherly exclamation used gently when a child makes a minor mistake. It denotes a calm, graceful reaction."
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
    console.log('🦅 Starting Kaomoji & Subculture Slang SEO Pages Pre-rendering (Phase 2)...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_kaomoji.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Japanese Kaomoji data file at src/data/seo_vocab_kaomoji.js');
        return;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_KAOMOJI;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word; // JP kaomoji / slang word
        const nameRaw = item.name; // details name
        const color = item.color || '#ec4899'; // Sweet Pink default

        const quiz = KAOMOJI_QUIZZES[slug] || {
            question: "日本のネット文化・サブカルチャーに関する正しい知識は？",
            questionEn: "What is correct knowledge of Japanese subculture?",
            options: ["ルールを守って楽しむ", "違法コピーをする", "荒らし行為をする", "無断撮影をする"],
            optionsEn: ["Enjoy while respecting rules", "Make illegal copies", "Perform trolling", "Take photos without permission"],
            correctIndex: 0,
            explanation: "コミュニティのルールを守り、クリエイターや他のファンをリスペクトして楽しむのが基本です。",
            explanationEn: "Enjoying while respecting community guidelines, creators, and other fans is the standard."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `日本の顔文字とオタク用語「${wordRaw}」の意味・由来・英訳 | ${nameRaw} | Eagle Online`,
                description: `日本のインターネット文化やアニメファン必見！大人気顔文字・オタク業界スラング「${wordRaw}」の正しい意味、文化的背景、日常会話やチャットでのコピペ用例文を完備。サブカルチャーを深く愉しみましょう！`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japanese Kaomojis & Anime Slang: What does "${wordRaw}" mean? History & Copyable Examples | ${nameRaw} | Eagle Online`,
                description: `A comprehensive guide to Japanese text emojis and otaku vocabulary: "${wordRaw}". Master correct kaomoji usage, subculture contexts, historical roots, and useful daily bilingual dialogue cards.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/subculture/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the significance of "${wordRaw}" in Japanese internet/subculture?` : `「${wordRaw}」の意味とネット・サブカルチャーにおける起源は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `How do you write or use "${wordRaw}" in online chats?` : `「${wordRaw}」の正しい使い方やチャット例文を教えてください。`,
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
                "name": `Japanese Kaomoji & Subculture Slang: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Beginner / Intermediate Subculture Study",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Kaomojis, Anime Slangs & Web Chat Customs" : "日本の顔文字・オタク業界用語・ネットチャット表現",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/subculture/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/subculture/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/subculture/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/subculture/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/subculture/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #1c0512 0%, #0a0107 100%);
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
            box-shadow: 0 0 10px rgba(236,72,153,0.1);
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
            background: linear-gradient(90deg, ${color}, #a855f7);
        }
        .kaomoji-display {
            font-size: 3.2rem;
            font-weight: 950;
            margin: 24px 0;
            color: #fff;
            text-shadow: 0 0 25px rgba(236, 72, 153, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #3d0526 100%);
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
            box-shadow: 0 6px 20px rgba(236, 72, 153, 0.25);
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
            color: #ec4899;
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
            background: linear-gradient(135deg, #2b031b 0%, #0d0108 100%);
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
            background: rgba(20, 5, 15, 0.45);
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
            background: linear-gradient(90deg, ${color}, #a855f7);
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
            background: linear-gradient(135deg, ${color} 0%, #3d0526 100%);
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
            box-shadow: 0 6px 20px rgba(236, 72, 153, 0.3);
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
            🎌 ${isEn ? `Kaomoji & Subculture / ${item.category}` : `顔文字とオタク用語 / ${item.category}`}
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
                📋 <span>${isEn ? 'Copy Expression' : 'コピペ用に顔文字・言葉をコピー'}</span>
            </button>
        </div>
 
        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">👾 ${isEn ? 'Subculture Meaning & Code' : '意味と文化的解説'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>
 
        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">📜 ${isEn ? 'Historical Origins' : '言葉や文字の起源・ルーツ'}</h2>
            <p class="card-text">
                ${isEn ? item.originEn : item.origin}
            </p>
        </div>
 
        <!-- How to Use Card (Etiquette & Taboos) -->
        <div class="content-card">
            <h2 class="card-h2">🚨 ${isEn ? 'Etiquette & Conversational Usage' : '正しい使い方と注意すべきマナー'}</h2>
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Subculture Quiz' : '1問限定！和サブカル・顔文字クイズ'}</h2>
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
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, ${color} 0%, #3d0526 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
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
        <div class="banner-avatar">🎌</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Explore Otaku Lore with Haruka! 🌸' : 'ハルカ部長とオタク用語特訓！ 🌸'}</div>
            <div class="banner-text">${isEn ? 'Unlock premium kaomojis, character stories, and subculture lore in the App!' : '「ツンデレ」「先輩」「カワイイ」などの語源や隠された面白いマナーをストーリーモードで体験しよう！'}</div>
        </div>
        <a href="${OFFICIAL_DOMAIN}/" class="banner-cta-btn">
            ${isEn ? 'Join Free' : 'アプリを始める'}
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
 
    console.log(`🎉 Generated ${totalGenerated} static kaomoji dictionary HTML files!`);
}
 
generateAll().catch(err => {
    console.error('❌ Error during kaomoji pages generation:', err);
});
