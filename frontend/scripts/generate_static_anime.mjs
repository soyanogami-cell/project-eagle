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

// 12 Bilingual High-Quality Anime & Manga Quizzes
const ANIME_QUIZZES = {
  "dattebayo": {
    "question": "アニメ『NARUTO』のナルトが連発する口癖「だってばよ（Dattebayo）」の、日本語における主な文法的役割は？",
    "questionEn": "What is the primary grammatical purpose of Naruto's famous catchphrase 'Dattebayo' in Japanese speech?",
    "options": [
      "自分の言葉や主張を強調する（「〜だよ！」という強い響き）",
      "相手に質問を投げかける疑問形（「〜ですか？」）",
      "過去の出来事を否定する表現（「〜ではなかった」）",
      "ラーメンを注文する際の上品な敬語表現"
    ],
    "optionsEn": [
      "To emphasize his statements or arguments (sounding like 'I tell you!')",
      "To ask a formal question (equivalent to 'Is it...?')",
      "To express a negative past action (equivalent to 'It was not...')",
      "To politely order ramen at a restaurant"
    ],
    "correctIndex": 0,
    "explanation": "「だってばよ」は日本語の終助詞「よ」や強調の「だってば」が組み合わさったナルト独自の『役割語』です。言葉自体の文法的意味は強い主張や自己表現を意味します。",
    "explanationEn": "It is a sentence-ending verbal tic combining 'yo' (emphasis) and 'datteba' (I tell you!). It is a classic 'role language' (Yakuwarigo) that conveys intense youthful determination."
  },
  "tsundere": {
    "question": "オタク文化の代表格「ツンデレ（Tsundere）」という言葉の成り立ちを正しく説明しているのはどれですか？",
    "questionEn": "Which option correctly explains the etymological origin of the otaku term 'Tsundere'?",
    "options": [
      "「ツンツン（冷淡な態度）」と「デレデレ（好意的な態度）」という二つの擬態語の結合",
      "「ツン（冷たい氷）」と「デレ（溶けたチョコレート）」の英語訳の融合",
      "ツバメの鳴き声（ツン）と、電車の走行音（デレ）から生まれた言葉",
      "「爪（ツメ）」と「手袋（デブクロ）」が訛って変化したファッション用語"
    ],
    "optionsEn": [
      "A combination of 'Tsun-tsun' (acting cold/aloof) and 'Dere-dere' (acting lovesick/soft)",
      "A fusion of the terms for 'tsun' (chilled ice) and 'dere' (melted chocolate) in old dialects",
      "Derived from the sound of swallow birds chirping and modern high-speed trains",
      "A fashion industry term that evolved from the words for fingernails and winter gloves"
    ],
    "correctIndex": 0,
    "explanation": "冷たく突き放す様子を表すオノマトペ「ツンツン」と、甘えて緩んでいる様子を表す「デレデレ」が結合し、キャラクター心理の変化を表す用語として確立されました。",
    "explanationEn": "'Tsundere' combines the onomatopoeia 'tsun-tsun' (irritated, cold, or prickly) and 'dere-dere' (soft, affectionate, or lovey-dovey) to describe dynamic emotional shifts."
  },
  "omae-wa-mou": {
    "question": "海外でも有名なミーム「お前はもう死んでいる（Omae wa mou shindeiru）」の正しい返し（リアクション）は？",
    "questionEn": "What is the iconic, globally recognized reaction spoken in response to Kenshiro's 'Omae wa mou shindeiru'?",
    "options": [
      "「何ぃ！？（Nani?!）」と驚愕し、肉体が破裂する",
      "「ありがとうございます」と丁寧に頭を下げる",
      "「いや、まだ生きていますけど」と冷静に論破する",
      "「それは良かったです」と握手を求める"
    ],
    "optionsEn": [
      "Shouting in absolute shock 'Nani?!' (What?!) followed by dramatic defeat",
      "Bowing politely and saying 'Arigatou gozaimasu' (Thank you very much)",
      "Calmly arguing back 'Actually, I am still very much alive'",
      "Smiling warmly and asking for a friendly handshake"
    ],
    "correctIndex": 0,
    "explanation": "ケンシロウの決め台詞を聞いた敵キャラクターは、直後に「なにぃ！？」と大声を上げ、突かれた秘孔の破裂によって敗北するのが様式美となっています。",
    "explanationEn": "As a classic shonen action standard, the struck enemy gasps 'Nani?!' in high-pitched disbelief right before their body ruptures from Kenshiro's precise pressure points."
  },
  "akirametara": {
    "question": "安西先生の名言「あきらめたらそこで試合終了ですよ」が放たれた伝説のアニメ・マンガ作品は？",
    "questionEn": "Which legendary sports anime/manga series features the inspiring quote, 'If you give up, the game is already over'?",
    "options": [
      "『SLAM DUNK（スラムダンク）』",
      "『キャプテン翼』",
      "『黒子のバスケ』",
      "『ハイキュー！！』"
    ],
    "optionsEn": [
      "'SLAM DUNK'",
      "'Captain Tsubasa'",
      "'Kuroko's Basketball'",
      "'Haikyu!!'"
    ],
    "correctIndex": 0,
    "explanation": "この言葉はバスケットボール名作『SLAM DUNK』の湘北高校バスケ部監督、安西先生が三井寿にかけた言葉であり、現在でも不屈の闘志を象徴する言葉として国民的に知られています。",
    "explanationEn": "Spoken by Coach Anzai to player Mitsui in the basketball masterpiece 'SLAM DUNK'. It has transcended sports and is widely quoted by professionals and students alike."
  },
  "ara-ara": {
    "question": "アニメで「あらあら（Ara Ara）」という感嘆表現をよく口にするキャラクターの代表的な属性はどれですか？",
    "questionEn": "Which character archetype in anime is most famous for uttering the soothing exclamation 'Ara Ara'?",
    "options": [
      "包容力や母性のある、おっとりした年上のお姉さんキャラクター",
      "短気で怒りっぽい、小柄なツンデレのヒロイン",
      "とにかく叫び続ける、熱血漢のスポーツ系男性主人公",
      "無口でロボットのような、感情を一切見せない戦闘用アンドロイド"
    ],
    "optionsEn": [
      "A mature, elegant, and gently teasing older sister or motherly character",
      "A hot-tempered, aggressive, and petite tsundere heroine",
      "A hot-blooded, screaming male protagonist in a sports club",
      "A quiet, emotionless combat android who speaks in monotone"
    ],
    "correctIndex": 0,
    "explanation": "「あらあら」は、おっとりしていて包容力があり、時には少しお茶目に年下をからかうような大人の女性や先輩キャラクターを象徴する役割語・台詞表現です。",
    "explanationEn": "The phrase is highly stylized in anime culture to represent elegant, motherly, or older sister characters showing mild, gentle amusement or nurturing care."
  },
  "nani": {
    "question": "日本語の「何（Nani）」が、海外のアニメコミュニティにおいて戦闘シーンの「大パニックの叫び」として使われる理由は？",
    "questionEn": "Why has the standard Japanese word 'Nani' (何) become a massive global action meme in online fandoms?",
    "options": [
      "戦闘アニメで敵役が主人公の隠れた力に直面した際、誇張して叫ぶ定番フレーズだから",
      "日本の伝統的な侍が、戦いの前に必ず「なに」と囁くルールがあるから",
      "日本語の辞書で「一番上品で平和な挨拶」として掲載されているから",
      "ゲームの中で回復魔法を使う際の魔法の呪文だから"
    ],
    "optionsEn": [
      "Because anime villains loudly shout it in absolute panic and disbelief when outsmarted",
      "Because traditional Japanese samurai were legally required to whisper 'nani' before a duel",
      "Because Japanese dictionaries classify it as the most formal, peaceful hello",
      "Because it is the universal magic spell used to activate healing potions in gaming"
    ],
    "correctIndex": 0,
    "explanation": "格闘・戦闘アニメで「まさか、そんな馬鹿な…！」という裏をかかれた敵が叫ぶ「何（なにいぃっ！？）」の音声とドラマチックな演出が、海外ファンの耳に残りミーム化しました。",
    "explanationEn": "The exaggerated voice acting of surprised opponents in action scenes ('N-NANI?!') created a memorable phonetic sound bite that went viral across social media."
  },
  "senpai": {
    "question": "海外オタクの間で「I hope senpai will notice me」というフレーズが意味するニュアンスは？",
    "questionEn": "What is the emotional nuance behind the viral Western meme 'I hope senpai will notice me'?",
    "options": [
      "憧れの上級生や魅力的なシニアメンバーに、自分の好意や存在に気づいてほしいと願う気持ち",
      "会社の上司に、残業代を早く振り込んでほしいと抗議する意思表示",
      "学校の校長先生に、校則を厳しくしてほしいと申請する内容",
      "満員電車の中で、早く次の駅に着いてドアを開けてほしいと焦る気持ち"
    ],
    "optionsEn": [
      "A deep, romantic yearning for a respected senior upperclassman to finally notice one's existence",
      "A formal trade union request demanding the manager pay overtime immediately",
      "A student council petition asking the school principal to enforce stricter dress codes",
      "A panic reaction in a crowded train hoping the next station arrives quickly"
    ],
    "correctIndex": 0,
    "explanation": "「Senpai（先輩）」は単なる上下関係を超え、アニメファンの間では「自分が片思いや憧れを抱いている、手の届かない素敵なシニア層」を象徴する言葉としてロマンチックに拡大解釈されています。",
    "explanationEn": "Fandom culture elevated 'Senpai' beyond class rank, turning it into a universal symbol of romantic yearning for an attractive, highly-admired upperclassman."
  },
  "moe": {
    "question": "日本のメイドカフェで美味しくなるおまじないとして世界に広まった、「萌え」を含む有名なセリフはどれですか？",
    "questionEn": "Which globally famous maid cafe spell utilizes the word 'Moe' to make food taste delicious?",
    "options": [
      "「萌え萌えキュン（Moe Moe Kyun!）」",
      "「あきらめたらそこで試合終了だよ」",
      "「お前はもう死んでいる」",
      "「だってばよ！」"
    ],
    "optionsEn": [
      "\"Moe Moe Kyun!\" (Spark of pure cute adoration!)",
      "\"If you give up, the match is over...\"",
      "\"You are already dead!\"",
      "\"Dattebayo!\" (Believe it!)"
    ],
    "correctIndex": 0,
    "explanation": "「萌え萌えキュン」は、メイドカフェのキャストがオムライスなどに愛情（萌え）の魔法をかける際のお決まりのフレーズで、日本のポップカルチャーの象徴として世界的に知名度が高いです。",
    "explanationEn": "'Moe Moe Kyun' is the legendary magical spell cast by maid cafe servers to infuse food with affection (moe) and adorable cosmic energy."
  },
  "oshi": {
    "word": "Oshi Support",
    "question": "現代日本のトレンドである「推し活（Oshikatsu）」の具体的な活動として、最も代表的なものは？",
    "questionEn": "Which of the following activities best represents the modern lifestyle concept of 'Oshikatsu' (Oshi activities)?",
    "options": [
      "最愛のキャラクターのグッズを集めたり、ライブやゆかりの聖地を情熱的に訪問すること",
      "会社の同僚の出世を邪魔するために、陰でひそひそと噂話を広めること",
      "スーパーの割引タイムセールで、一番安い野菜だけを押し分けて購入すること",
      "満員電車で前の人を全力で押し出し、自分が席を確保すること"
    ],
    "optionsEn": [
      "Collecting merchandise of your beloved character, attending events, and visiting real-life pilgrimage spots",
      "Spreading rumors to sabotage a co-worker's promotion behind their back",
      "Pushing shoppers aside to snatch the cheapest discounted vegetables at a supermarket",
      "Physically shoving commuters on a crowded train to claim an empty seat"
    ],
    "correctIndex": 0,
    "explanation": "「推し活」は、自分が愛する対象（推し）を応援し、その成長を見守り、自分の生活を豊かにするためのグッズ購入や遠征、ファンアート作成などのオタ活全般を指します。",
    "explanationEn": "'Oshikatsu' represents dedicated fan support, ranging from purchasing official goods, visiting anime pilgrimage sites ('Seichi Junrei'), and attending concerts."
  },
  "toutoi": {
    "question": "オタクが美しい描写に対して口にする「尊い（Toutoi）」という言葉が表現する究極の心理状態は？",
    "questionEn": "What ultimate psychological state of admiration is expressed when an anime fan whispers 'Toutoi'?",
    "options": [
      "キャラクターの絆があまりにも美しく完璧で、言葉を失い神聖な敬意（エモさ）に胸がいっぱいになる状態",
      "キャラクターのグッズが非常に高価で、自分の財布の残高が足りず絶望している状態",
      "アニメの画質が荒すぎて、画面のキャラクターがほとんどモザイクに見える状態",
      "運動不足で息が切れてしまい、今すぐ座り込みたいと疲労している状態"
    ],
    "optionsEn": [
      "Being rendered speechless by a bond so beautiful and pure that it fills one with sacred awe",
      "Feeling absolutely devastated because a character figure is too expensive for your wallet",
      "Being annoyed because the anime video resolution is so low it looks pixelated",
      "Feeling physically exhausted and needing to sit down after a brief walk"
    ],
    "correctIndex": 0,
    "explanation": "「尊い」は神仏を拝むような崇高な言葉がルーツで、キャラクター同士の絆の尊さ、美しさを目の当たりにし、心からの感謝と感動を表現する最上級のオタク賛辞です。",
    "explanationEn": "Derived from the adjective for sacred or noble. Fandoms utter 'Toutoi' to express quasi-religious reverence for pure character dynamics and emotional writing."
  },
  "kusa": {
    "question": "日本のネット掲示板やSNSで使われる「草（Kusa）」という表現のビジュアル的な由来は？",
    "questionEn": "What is the visual origin of the Japanese internet slang 'Kusa' (grass) used to signify laughter?",
    "options": [
      "笑いを示す「wwwww」という文字の連続が、画面に草が生えているように見えたから",
      "パソコンのキーボードの「草」のキーを連打すると、文字入力が速くなるから",
      "面白い話を聞いた時に、必ず近所の草むらの中に飛び込むマナーがあるから",
      "野菜（特にキャベツやレタス）を食べると、人間が笑い出すという科学的データがあるから"
    ],
    "optionsEn": [
      "Spamming the character 'wwwww' for laughter looks like fields of grass growing on the screen",
      "Rapidly tapping the physical 'grass' key on old keypads accelerated typing speeds",
      "It is standard etiquette to physically jump into garden bushes whenever someone tells a joke",
      "Scientific data proves that eating green leafy vegetables causes humans to giggle uncontrollably"
    ],
    "correctIndex": 0,
    "explanation": "笑いを意味する「w」を連打した「wwwww」が緑の草原に似ていたことから、ネット掲示板で「草生える」と表現され、それが「草」一文字に簡略化されて日常化しました。",
    "explanationEn": "Since 'w' stands for 'warau' (to laugh), typing 'wwwww' resembles growing grass blades. Online boards coined 'Kusa haeru' (grass is growing), eventually shortened to just 'Kusa'."
  },
  "kurorekishi": {
    "question": "今や一般化している「黒歴史（Kurorekishi＝恥ずかしい過去）」という言葉が生まれたSFロボットアニメ作品は？",
    "questionEn": "Which classic sci-fi mecha anime series is the actual origin of the now-common term 'Kurorekishi'?",
    "options": [
      "『∀ガンダム（ターンエーガンダム）』",
      "『新世紀エヴァンゲリオン』",
      "『機動戦士ガンダム SEED』",
      "『天元突破グレンラガン』"
    ],
    "optionsEn": [
      "'∀ Gundam' (Turn A Gundam)",
      "'Neon Genesis Evangelion'",
      "'Mobile Suit Gundam SEED'",
      "'Gurren Lagann'"
    ],
    "correctIndex": 0,
    "explanation": "「黒歴史」は『∀ガンダム』の劇中で「封印された過去の宇宙戦争の忌まわしい歴史」を指す単語でした。それが「なかったことにしたい痛い過去」を自虐するネットスラングとして大流行し、日常語になりました。",
    "explanationEn": "It was originally defined in '∀ Gundam' as the sealed, tragic archives of past cycles of human wars. Internet users humorously adopted it to describe their cringey diaries or phases."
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
    console.log('🌸 Starting Anime & Manga SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_anime.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Anime data file at src/data/seo_vocab_anime.js');
        return;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_ANIME;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#ff79c6'; // Hot Neon Pink

        const quiz = ANIME_QUIZZES[slug] || {
            question: "アニメ必須の代表的な用語は？",
            questionEn: "What is an iconic essential anime phrase?",
            options: ["ツンデレ", "だってばよ", "先輩", "推し"],
            optionsEn: ["Tsundere", "Dattebayo", "Senpai", "Oshi"],
            correctIndex: 0,
            explanation: "アニメには数多くの有名な名台詞や感情表現が存在します。",
            explanationEn: "Anime features numerous famous slogans and expressive tropes loved worldwide."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `アニメ・マンガ必須日本語「${wordRaw}」の意味・文化的語源と会話例文 | ${nameRaw} | Eagle Online`,
                description: `世界中で大人気のアニメ・マンガ必須セリフ「${wordRaw}」の正しい意味、文化的背景、NARUTOやガンダム等の由来、オタク文化スラング、日常会話での正しい使い方を日英翻訳・音声付きで徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japanese Anime Phrases "${wordRaw}" Meaning, Otaku Origins & Dialogue | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese anime and manga catchphrase "${wordRaw}". Copy to clipboard, detailed English cultural origins, otaku context, and natural conversational dialogue examples.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/anime/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What does the anime slang "${wordRaw}" mean in Japanese pop culture?` : `アニメ・オタク用語「${wordRaw}」の正しい意味は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the cultural origin of "${wordRaw}" in anime history?` : `アニメシーンにおける「${wordRaw}」の文化的語源や歴史的背景は？`,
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
                "name": `Japanese Anime & Otaku Vocabulary: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Intermediate Practical Japanese, Slang and Pop Culture",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Anime Catchphrases, Otaku Slang, Manga Tropes & Emotional Expressions" : "日本のアニメ名セリフ・マンガ語彙・オタクネットスラングの意味と会話表現",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/anime/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/anime/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/anime/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/anime/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/anime/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #2b111e 0%, #0d0409 100%);
            color: #f6e8f0;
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
            text-shadow: 0 0 25px rgba(255, 121, 198, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #30021b 100%);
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
            box-shadow: 0 6px 20px rgba(255, 121, 198, 0.25);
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
            color: #ebdbe5;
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
            background: linear-gradient(135deg, #2b111e 0%, #0d0409 100%);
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
            background: rgba(18, 7, 13, 0.55);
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
            background: linear-gradient(135deg, ${color} 0%, #2b111e 100%);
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
            box-shadow: 0 6px 20px rgba(255, 121, 198, 0.3);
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
            color: #ebdbe5;
            padding: 16px 20px;
            border-radius: 14px;
            text-align: left;
            font-size: 0.98rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.25 cubic-bezier(0.4, 0, 0.2, 1);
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
            🌸 ${isEn ? `Anime pop / ${item.category}` : `アニメ必須日本語 / ${item.category}`}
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
                📋 <span>${isEn ? 'Copy Practical Words' : 'コピペ用にコピーする'}</span>
            </button>
        </div>
 
        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">📖 ${isEn ? 'Meaning & Cultural Tropes' : '感覚的な意味と解説'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>
 
        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">💡 ${isEn ? 'Historical & Anime Origin' : '文化的背景・代表作の歴史'}</h2>
            <p class="card-text">
                ${isEn ? item.originEn : item.origin}
            </p>
        </div>
 
        <!-- How to Use Card -->
        <div class="content-card">
            <h2 class="card-h2">💬 ${isEn ? 'Conversational Otaku Dialogue' : '日常のオタ活会話例文'}</h2>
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Anime Quiz' : '1問限定！アニメ＆マンガ検定クイズ'}</h2>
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
                <p class="feedback-explanation" id="feedback-explanation" style="font-size: 0.95rem; line-height: 1.6; color: #ebdbe5; margin-bottom: 20px;"></p>
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, ${color} 0%, #2b111e 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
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
        <div class="banner-avatar">🌸</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Master Anime Japanese with Haruka! 🌸' : 'ハルカ部長とアニメ日本語特訓！ 🌸'}</div>
            <div class="banner-text">${isEn ? 'Learn iconic dialogues, otaku culture, and natural speech from your favorite shows!' : 'ツンデレ、だってばよ、尊い、推し活などのオタク必須表現を完璧にマスターしよう！'}</div>
        </div>
        <a href="${OFFICIAL_DOMAIN}/" class="banner-cta-btn">
            ${isEn ? 'Play Quizzes' : 'クイズを解く'}
        </a>
    </div>

    <!-- Copy Toast notification -->
    <div class="toast-notification" id="toast-notify">
        <span>✨</span> <span>${isEn ? 'Copied successfully!' : 'コピーしました！'}</span>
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
 
    console.log(`🎉 Generated ${totalGenerated} static anime guide HTML files!`);
}
 
generateAll().catch(err => {
    console.error('❌ Error during anime pages generation:', err);
});
