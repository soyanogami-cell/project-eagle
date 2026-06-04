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

const GAMING_QUIZZES = {
  "slang-kusa": {
    "question": "インターネット俗語「草（くさ - Kusa）」が「笑い」を意味するようになった理由はどれですか？",
    "questionEn": "What is the reason why the internet slang 'Kusa' (Grass) came to represent 'laughter'?",
    "options": [
      "笑いを表す「wwwww」の連続が、地面から生える草（芝生）に見えたから",
      "昔のゲーマーたちが全員、主食として道端の草を食べていたから",
      "日本の伝統的な「草刈り祭り」で人々が大笑いする習慣があるから",
      "日本語の「薬（kusuri）」と発音がそっくりで、笑い薬を連想させるから"
    ],
    "optionsEn": [
      "The repeated typing of 'wwwww' (meaning laugh) visually resembled blades of green grass.",
      "Early gamers universally ate wild grass from streets as their primary diet.",
      "People traditionally laughed loudly during historical 'grass-mowing festivals' in Japan.",
      "It sounds identical to the Japanese word for 'medicine' (kusuri), recalling laughing gas."
    ],
    "correctIndex": 0,
    "explanation": "笑いを表す「w」を連続でタイプした「wwwww」が芝生に見えるため、「w＝草」となり、面白さを「草生える」や「草」と呼ぶようになりました。",
    "explanationEn": "Typing 'wwwww' in chat visually resembles blades of grass. Netizens started calling it 'kusa' (grass) as a synonym for hilarious laughter."
  },
  "slang-emoi": {
    "question": "若者言葉「エモい」の語源となった、ダブルミーニング（二つの言葉）はどれですか？",
    "questionEn": "What double-meanings served as the origin for the youth slang word 'Emoi'?",
    "options": [
      "英語の音楽ジャンル「エモ（Emo）」と、日本語の「得も言われぬ」",
      "英語の「E-mail（電子メール）」と、日本語の「重い」",
      "日本語の「えらい（偉い）」と、「妹（いもうと）」",
      "英語の「Emergency（緊急）」と、日本語の「美味しい」"
    ],
    "optionsEn": [
      "The English music genre 'Emo' and the classical Japanese phrase 'Emo-iwarenu'.",
      "The English word 'E-mail' and the Japanese adjective 'Omoi' (heavy).",
      "The Japanese word 'Erai' (great) and 'Imōto' (younger sister).",
      "The English word 'Emergency' and the Japanese adjective 'Oishii' (delicious)."
    ],
    "correctIndex": 0,
    "explanation": "音楽のEmotionalからくる「エモ」と、言葉で表現できない素晴らしさを表す古典日本語「得も言われぬ（えもいわれぬ）」の二つがブレンドされて定着しました。",
    "explanationEn": "It blended the music genre 'Emo' (Emotional) with the classical Japanese 'Emo-iwarenu' (exquisite/indescribable), creating a versatile term."
  },
  "slang-wanchan": {
    "question": "若者やゲーマーがフランクに使う「ワンチャン」とは、どういう意味ですか？",
    "questionEn": "What is the meaning of 'Wanchan', casually used by youth and gamers in Japan?",
    "options": [
      "「もしかしたら」「ワンチャンスある（可能性がゼロではない）」",
      "「犬（ワンちゃん）」を散歩に連れて行ってほしい時の甘え声",
      "「一度だけチャンスを失って、ゲームオーバーになった」という残念な意味",
      "「一杯だけお酒をおかわりする」という居酒屋の裏注文コード"
    ],
    "optionsEn": [
      "\"Possibly\", \"maybe\", or \"there is still a small chance of a turnaround\".",
      "A cute call to request walking a dog (wan-chan).",
      "A disappointing statement meaning 'I lost my single chance and got game over'.",
      "A secret order code at pub bars meaning 'Please give me one more refill of sake'."
    ],
    "correctIndex": 0,
    "explanation": "英語の「One Chance」の略語です。「もしかしたら逆転できるかもしれない」「ワンチャンスあるかも」という意味から派生し、「もしかしたら」という仮定フレーズとして使われます。",
    "explanationEn": "Short for 'One Chance'. It is widely used to mean 'possibly' or 'maybe' when there is a slight, non-zero probability of success."
  },
  "slang-musou": {
    "question": "ゲームチャットや日常会話で「無双する（むそうする - Musou-suru）」とは、どういう状態を指しますか？",
    "questionEn": "In game chats or daily conversations, what kind of state does 'Musou-suru' represent?",
    "options": [
      "圧倒的な強さで敵をなぎ倒し、一人で戦場や周囲を支配・大活躍する状態",
      "ゲーム中に完全に居眠りをしてしまって全く動かない状態",
      "お金を一切持っておらず、一銭も支払えない極貧の状態",
      "ゲーム内で味方と喧嘩をして、わざと自滅する最悪な状態"
    ],
    "optionsEn": [
      "Completely dominating the competition with unrivaled strength and solo-carrying.",
      "Falling completely asleep during a live game match and not moving at all.",
      "A state of extreme poverty where you carry zero cash and cannot pay a penny.",
      "A toxic state where you argue with allies and commit suicide in the game on purpose."
    ],
    "correctIndex": 0,
    "explanation": "「無双」は天下に二つとないほど強い意味です。アクションゲーム『無双シリーズ』のように、一人で敵を圧倒し大活躍する様子をフランクに表現します。",
    "explanationEn": "Literally meaning 'peerless/unrivaled'. Popularized by Dynasty Warriors (Musou games), it means dominating a match or carrying a task solo."
  },
  "slang-kami": {
    "question": "名詞の頭につけて「神ゲー」や「神対応（かみた対応）」のように言う場合、「神（Kami）」は何を意味しますか？",
    "questionEn": "When placed as a prefix to form words like 'Kami-ge' or 'Kami-taio', what does 'Kami' (God) represent?",
    "options": [
      "信じられないほど素晴らしいクオリティ、または完璧で神がかった対応",
      "神社で宗教的な祈りを捧げるための厳かな儀式用のツール",
      "文房具の「ノートや紙（Kami）」のように、ペラペラで薄い様子",
      "「髪の毛（Kami）」のように、黒くて細長い様子"
    ],
    "optionsEn": [
      "An ultimate level of outstanding quality, or exceptionally kind, perfect customer support.",
      "A solemn ritual tool designed for offering religious prayers at Shinto shrines.",
      "Representing something extremely thin and flimsy like 'paper' (kami).",
      "Representing something black, long, and stringy like human 'hair' (kami)."
    ],
    "correctIndex": 0,
    "explanation": "「神（Kami）」は人知を超えた素晴らしさを表す最上級のプレフィックスです。最高のゲームは「神ゲー」、感動的な接客は「神対応」と称賛します。",
    "explanationEn": "A prefix meaning 'God-tier' or 'Godlike'. Applied casually to praise masterpieces ('Kami-ge') or perfect customer support ('Kami-taio')."
  },
  "slang-otaku": {
    "question": "世界共通のポップカルチャー言葉となった「オタク（Otaku）」の、元々の日本語の語源（由来）は何ですか？",
    "questionEn": "What is the original Japanese linguistic origin/derivation of the global pop-culture word 'Otaku'?",
    "options": [
      "相手に対して敬意と少しの距離感を払って呼び合う、丁寧な二人称の「お宅（あなた、ご家庭）」",
      "「オタおたする（パニックになる）」と「たくましい」を組み合わせた造語",
      "「おたく（お経の一種）」を熱心に唱える仏教徒の呼び名",
      "「オタマジャクシ」の専門的な研究者たちの略称"
    ],
    "optionsEn": [
      "The ultra-polite Japanese pronoun/address 'Otaku' (your household/you) used to maintain social distance.",
      "A blended portmanteau word combining 'Ota-ota' (to panic) and 'Takumashii' (strong).",
      "A special Buddhist label for monks chanting 'Otaku' (a specific type of scripture).",
      "A scientific abbreviation for professional researchers specializing in 'tadpoles' (Otamajakushi)."
    ],
    "correctIndex": 0,
    "explanation": "初期のSFオタクたちが、互いに一定の敬意とプライベートな距離感を保つために「お宅（Otaku：あなた）」と呼び合っていた奇妙な習慣から定着しました。",
    "explanationEn": "Early SF geeks in the 1980s addressed each other formally as 'Otaku' (you/your household) to maintain personal boundaries, coining today's term."
  },
  "slang-oshi": {
    "question": "アニメやアイドルファンが全力で応援している「推し（おし - Oshi）」とは、どういう意味ですか？",
    "questionEn": "What is the exact meaning of 'Oshi', passionately supported by J-pop and anime fans?",
    "options": [
      "グループや作品の中で、自分が最も愛し、全力で応援しているお気に入りのメンバーやキャラクター",
      "格闘ゲームで敵を「力強く前に押し出す」ための特別な物理コマンド",
      "自分の意見を他人に無理やり「押し付ける」迷惑な人物の俗称",
      "居酒屋でおすすめのお皿を強制的に注文させるためのマーク"
    ],
    "optionsEn": [
      "Your absolute favorite character, idol, or member whom you support and cherish.",
      "A special physical command used in fighting games to 'push the enemy forward'.",
      "A toxic slang term for an annoying person who 'forces' (oshitsukeru) opinions on others.",
      "A visual mark used in pubs to force customers to order specific menu plates."
    ],
    "correctIndex": 0,
    "explanation": "「推し」は推薦するの「推す（Osu）」が名詞化したものです。自分が最も応援している本命メンバー（英語のMy Bias）を指します。",
    "explanationEn": "Derived from 'osu' (to recommend). It represents your favorite bias or character whom you 'push/recommend' to everyone with high passion."
  },
  "slang-tsundere": {
    "question": "アニメの人気キャラクター属性「ツンデレ（Tsundere）」が持つ、ファンを惹きつける最大の特徴はどれですか？",
    "questionEn": "What is the major charm trait of the highly popular anime character archetype 'Tsundere'?",
    "options": [
      "普段は冷たくトゲトゲしい態度（ツンツン）だが、二人きりになると好意や甘え（デレデレ）を見せる二面性のギャップ",
      "最初から最後まで大声で怒り狂っており、一切笑顔を見せない恐ろしい性格",
      "常に赤ちゃんのように泣いて甘えており、一切怒ることがない非常に弱い性格",
      "お金を払うと誰に対しても優しくなるが、一円でも足りないと急に怒り出す商業的な性格"
    ],
    "optionsEn": [
      "A sharp, hostile outer personality ('tsun-tsun') masking a deeply sweet, affectionate inner side ('dere-dere') revealed over time.",
      "A terrifying personality who screams in rage from start to finish and never smiles.",
      "An incredibly weak personality who cries like a baby 24/7 and never gets angry.",
      "A highly commercial personality who acts nice only when paid and turns aggressive over a missing penny."
    ],
    "correctIndex": 0,
    "explanation": "「ツンデレ」は怒っている態度と照れている態度の心理的なギャップ（ギャップ萌え）が絶大な人気を誇るアニメの黄金属性です。",
    "explanationEn": "It describes the adorable psychological contrast ('gap moe') between cold remarks and clumsy, blushing expressions of hidden affection."
  },
  "slang-yabai": {
    "question": "日本の若者言葉で最も有名な「やばい（Yabai）」の、江戸時代のルーツとされる言葉・背景は何ですか？",
    "questionEn": "What is the historical Shōwa/Edo era root and linguistic origin of Japan's most famous slang 'Yabai'?",
    "options": [
      "泥棒たちが役人から逃げる際、逮捕される危険な「牢獄・監獄（厄場 - やくば）」を意味する隠語",
      "江戸時代の美味しいお菓子「八ツ橋」を褒め称える掛け声",
      "おばあちゃん（バアバ）が作った料理が美味しすぎることを指す言葉",
      "矢を引いて的を狙う「矢場（やば）」で、矢が顔に刺さりそうな危険な様子"
    ],
    "optionsEn": [
      "Underworld thief slang referring to dangerous prisons/jails ('Yakuba') when escaping government officials.",
      "A celebratory shout praising 'Yatsuhashi', a delicious traditional sweet in old Japan.",
      "A grand family word meaning 'grandmother's cooking is incredibly delicious'.",
      "A dangerous situation at an archery range ('Yaba') where an arrow is about to strike your face."
    ],
    "correctIndex": 0,
    "explanation": "元々は「厄場（Yakuba：監獄・危険な場所）」を意味する泥棒仲間の隠語でした。1990年代にコギャル文化などを経て、「最高」「ヤバいくらい凄い」という超ポジティブな表現としても定着しました。",
    "explanationEn": "Originated as Edo-period thief slang for prison ('Yakuba'). In the 1990s, youths flipped it into a versatile exclamation meaning 'unbelievably awesome'."
  },
  "slang-kabe-don": {
    "question": "恋愛アニメや少女漫画の王道シチュエーションである「壁ドン（かべどん - Kabedon）」とは、どんなアクションですか？",
    "questionEn": "What kind of physical action is 'Kabedon', a romance trope in girls' manga and anime?",
    "options": [
      "相手を壁際に追い詰め、逃げられないように片手を壁に「ドン！」と突くドキドキするシチュエーション",
      "壁に向かって全力で頭突きを繰り返す、非常に過激な修行の様子",
      "アパートの壁をハンマーで壊して、隣の部屋へ侵入するアクション",
      "壁に向かって「お前のことが嫌いだ！」と大声で叫ぶポーズ"
    ],
    "optionsEn": [
      "Pinning someone against a wall and slamming one hand ('don') on the wall, blocking escape in a romantic pose.",
      "An extreme physical training routine of repeatedly headbutting a concrete wall.",
      "A home infiltration action of demolishing apartment walls using a sledgehammer.",
      "An aggressive posture of shouting 'I hate you!' at a blank wall."
    ],
    "correctIndex": 0,
    "explanation": "恋愛劇の胸キュンポーズです。相手を壁際に追い込んで手を突くことで、心理的距離を一気に縮めてドキドキさせるシチュエーションです。",
    "explanationEn": "A legendary romance anime pose where a character traps another against a wall, slamming a hand ('don') down to dramatically close the emotional distance."
  },
  "slang-neta-bare": {
    "question": "映画やアニメ、ゲームの感想で「ネタバレ（Netabare）」とは、どういう意味ですか？",
    "questionEn": "In movie, anime, or game comments, what does 'Netabare' represent?",
    "options": [
      "まだ体験していない人に対して、ストーリーの重要な結末や展開を事前に明かしてしまうこと（Spoiler）",
      "インターネットの回線速度が遅すぎて、画面が完全にフリーズしてしまうこと",
      "アニメのセリフの中に、嘘の情報が混ざっていること",
      "ゲームの中のバグ（プログラムの不具合）をすべて修正すること"
    ],
    "optionsEn": [
      "Revealing crucial plot details, twists, or endings to someone who hasn't experienced it yet (Spoilers).",
      "A state of internet lag where the connection is so slow the screen freezes completely.",
      "A state where fake lies are mixed inside the official anime voice subtitles.",
      "Fixing all bugs and programming errors inside a game application."
    ],
    "correctIndex": 0,
    "explanation": "「ネタ（ストーリーの種）」が「バレる（漏洩する）」ことが語源です。未体験の読者の楽しみを損なう「Spoiler（ネタバレ）」を指します。",
    "explanationEn": "Combines 'Neta' (story material/plot) with 'Bareru' (to be exposed). Equivalent to English 'Spoilers'; always flag warnings beforehand!"
  },
  "slang-gachi": {
    "question": "「ガチで凄かった」のように言う時の「ガチ（Gachi）」の、元々のルーツとされる日本の伝統競技は何ですか？",
    "questionEn": "What is the traditional Japanese sport considered as the original root of the slang 'Gachi' (Seriously)?",
    "options": [
      "大相撲（おおずもう - Sumo Wrestling）の隠語である「ガチンコ（真剣勝負）」",
      "京都の「競技かるた」でカードを激しく取り合う様子",
      "侍たちが真剣で戦い合う「剣術（剣道）」の専門用語",
      "日本の伝統的な川下りラフティングの掛け声"
    ],
    "optionsEn": [
      "Sumo Wrestling ('Gachinko', representing a true head-on clash with zero matches rigged).",
      "Competitive Karuta card slapping contests in Kyoto temples.",
      "Samurai swordsmanship (Kendo) jargon representing lethal combat.",
      "A synchronization shout used in traditional Japanese river rafting."
    ],
    "correctIndex": 0,
    "explanation": "ガチの語源は相撲の「ガチンコ（真剣勝負。八百長なし）」です。力士の頭と頭がぶつかり合う「ガチン」という音が由来で、現在の若者言葉の「本気」「本当に」に進化しました。",
    "explanationEn": "Short for Sumo slang 'Gachinko' (authentic clash named after the head-colliding 'gachin' sound), representing 'seriously' or 'hardcore' today."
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
    console.log('🦅 Starting Anime & Gamer Slang SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_gaming.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Gaming data file at src/data/seo_vocab_gaming.js');
        return 0;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_GAMING;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#1dd1a1'; // Gamer Green default

        const quiz = GAMING_QUIZZES[slug] || {
            question: "日本のインターネットスラングに関する正しい説明は？",
            questionEn: "What is the correct description of Japanese internet slang?",
            options: ["文脈で意味が変わる言葉が多い", "すべてのアニメ用語は法律で決まっている", "辞書に載っている言葉だけを使うべき", "感情を表す言葉は存在しない"],
            optionsEn: ["Many slangs change meaning via context", "All anime slangs are defined by law", "You must only use official dictionary words", "Emotion words do not exist"],
            correctIndex: 0,
            explanation: "日本のネット言葉は『ヤバい』のように、文脈やトーンで最高と最悪の両方の意味になる面白い二面性があります。",
            explanationEn: "Japanese internet slangs often have fun double meanings depending on tone and contexts."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `ゲーム・オタク俗語「${wordRaw}」の意味と実用会話例文 | ${nameRaw} | Eagle Online`,
                description: `アニメ、漫画、ゲーム、SNSで広く使われている「${wordRaw}」の正しい意味、文化的背景、オタク仲間とのチャットで使える実践フレーズを徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Anime & Gamer Slang "${wordRaw}" Meaning, Origins & SNS Examples | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese subculture slang "${wordRaw}". Copy to clipboard, detailed English explanation, cultural hacks, and natural conversation examples for chats and social media.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/gaming/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What does the Japanese anime slang "${wordRaw}" mean?` : `オタク・ネット用語「${wordRaw}」の意味は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the origin of "${wordRaw}" in Japanese internet culture?` : `「${wordRaw}」のルーツや語源は何ですか？`,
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
                "name": `Japanese Anime & Gamer Slangs: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Beginner / Intermediate Practical Japanese",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Subculture Slangs, Gamer Jargon & Online Text Customs" : "アニメ・漫画・対戦チャットで使われる最新のネット俗語・ツンデレや推し活の文化的理解",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/gaming/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/gaming/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/gaming/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/gaming/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/gaming/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #031c15 0%, #000403 100%);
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
            text-shadow: 0 0 25px rgba(29, 209, 161, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #001f17 100%);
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
            box-shadow: 0 6px 20px rgba(29, 209, 161, 0.25);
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
            background: linear-gradient(135deg, #010e0a 0%, #000403 100%);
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
            background: rgba(1, 10, 8, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #001f17 100%);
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
            box-shadow: 0 6px 20px rgba(29, 209, 161, 0.3);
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
            🎮 ${isEn ? `Gamer Slangs / ${item.category}` : `ゲーム・ネット俗語 / ${item.category}`}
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
                📋 <span>${isEn ? 'Copy Slangs' : 'コピペ用にコピーする'}</span>
            </button>
        </div>
 
        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">📖 ${isEn ? 'Meaning & Nuances' : '感覚的な意味と解説'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>
 
        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">💡 ${isEn ? 'Pop Culture Context' : '文化的背景・豆知識'}</h2>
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Subculture Quiz' : '1問限定！オタク語・ネット俗語クイズ'}</h2>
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
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, ${color} 0%, #001f17 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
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
        <div class="banner-avatar">🎮</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Master Otaku & Internet Slangs! 🎮' : 'オタク俗語＆最新ネット言葉をマスター！ 🎮'}</div>
            <div class="banner-text">${isEn ? 'Learn gaming abbreviations, chat slangs, and anime tropes with Haruka-bucho!' : '草、エモい、推しなどの流行語からツンデレ、ネタバレまで一挙に体験しよう！'}</div>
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

        const jsonPath = path.join(PUBLIC_DIR, `guide/gaming-data/${slug}.json`);
        ensureDirectoryExistence(jsonPath);
        fs.writeFileSync(jsonPath, JSON.stringify(item, null, 2), 'utf8');
    }

    console.log(`🎉 Generated ${totalGenerated} static Gaming guide HTML files!`);
    return totalGenerated;
}

generateAll().catch(e => {
    console.error('Error in static gaming generator:', e);
    process.exit(1);
});
