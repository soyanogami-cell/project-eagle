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

// 12 Bilingual High-Quality Quizzes for Casual & SNS Slang
const SLANG_QUIZZES = {
  "yabai": {
    "question": "現代の日本語の万能スラング「やばい」の正しい使われ方はどれでしょうか？",
    "questionEn": "What is the correct way to use the modern, multi-purpose Japanese slang 'Yabai'?",
    "options": [
      "ネガティブ（危険、まずい）な場面でのみ使う",
      "ポジティブ（最高、美味しい）な場面でのみ使う",
      "ポジティブとネガティブ両方の極限の感情を表現する際に使う",
      "目上の人とのビジネスシーンで敬意を表すために使う"
    ],
    "optionsEn": [
      "Use exclusively in negative situations (dangerous, bad)",
      "Use exclusively in positive situations (awesome, delicious)",
      "Use to represent extreme emotions, both positive (awesome) and negative (terrible)",
      "Use in business meetings with seniors to show deep respect"
    ],
    "correctIndex": 2,
    "explanation": "「やばい」は元々「危険だ」という意味ですが、現代では「美味しい」「綺麗」「最悪」「素晴らしい」など、ポジティブ・ネガティブ問わず感情が動いた瞬間に使われる万能スラングです。",
    "explanationEn": "Originally meaning 'dangerous' or 'bad', 'Yabai' is now the ultimate slang expressing both positive ('amazing') and negative ('awful') extremes."
  },
  "sorena": {
    "question": "友達の意見に対して強く同意・共感を示す「それな」というスラングを使う上で、最も注意すべきマナーはどれですか？",
    "questionEn": "What is the most critical social etiquette rule when using the agreement slang 'Sorena'?",
    "options": [
      "相手の意見を真っ向から否定するときに使う",
      "ビジネスシーンや先生、上司などの目上の人には絶対に使わない",
      "一度の会話で必ず10回以上連発しなければならない",
      "独り言としてつぶやく時にのみ使用する"
    ],
    "optionsEn": [
      "Use to strongly disagree with or reject the speaker's thoughts",
      "Never use it with bosses, teachers, or seniors, as it is highly informal",
      "You must repeat it at least 10 times in a single sentence",
      "Use strictly when talking to yourself in empty rooms"
    ],
    "correctIndex": 1,
    "explanation": "「それな」は非常に対等でカジュアルな相槌表現であるため、上司や先生などの目上の人に使うと非常に無礼とみなされます。親しい友人同士で使いましょう。",
    "explanationEn": "'Sorena' is an extremely casual agreement slang ('I know, right?'). Using it with authority figures or seniors is considered highly rude."
  },
  "emoi": {
    "question": "心が揺さぶられるような哀愁、懐かしさ、ノスタルジーを感じるエモーショナルな状態を表現するスラングはどれ？",
    "questionEn": "Which modern adjective represents a deep feeling of emotional nostalgia, atmosphere, or retro melancholy?",
    "options": [
      "エモい",
      "ビビる",
      "うける",
      "ヤバい"
    ],
    "optionsEn": [
      "Emoi",
      "Bibiru",
      "Ukeru",
      "Yai"
    ],
    "correctIndex": 0,
    "explanation": "「エモい」は、英語の「Emotional（エモーショナル）」が由来で、哀愁やレトロな懐かしさなど、何とも言えない切なく美しい感動を表現します。",
    "explanationEn": "An atmosphere blended from 'Emotional' and retro vibes. Represents a beautiful visual or musical sentiment."
  },
  "majide": {
    "question": "江戸時代の歌舞伎役者の楽屋言葉をルーツに持ち、現代会話で強調や衝撃のリアクションに使われる表現は？",
    "questionEn": "Which common emphasis word has roots in Edo-period Kabuki theater dressing rooms and means 'Seriously?' or 'For real?'?",
    "options": [
      "てか",
      "どんまい",
      "マジで",
      "リア充"
    ],
    "optionsEn": [
      "Teka",
      "Donmai",
      "Maji de",
      "Riajuu"
    ],
    "correctIndex": 2,
    "explanation": "「マジで」は、真面目（まじめ）の「真（ま）」と本音を意味する「地（じ）」を組み合わせた「マジ」から派生し、驚きや事実の強調に使われます。",
    "explanationEn": "Shortened from 'Majime' in historic dressing rooms, 'Maji de' is highly popular for saying 'Seriously?' or 'For real?'."
  },
  "ukeru": {
    "question": "相手の面白い発言やネットの画像に対して、カジュアルに「面白い！」「笑える！」と反応する際のスラングはどれ？",
    "questionEn": "Which slang acts as a casual reaction meaning 'That's hilarious!' or 'lol' in everyday conversations?",
    "options": [
      "ウケる",
      "ガチで",
      "ビビる",
      "それな"
    ],
    "optionsEn": [
      "Ukeru",
      "Gachi de",
      "Bibiru",
      "Sorena"
    ],
    "correctIndex": 0,
    "explanation": "「ウケる」は、観客に受ける（笑いを取る）という芸能用語が元になっており、若者の間で「笑える」「ツボに入った」という意味で大人気です。",
    "explanationEn": "Originated from theater stages when acts were 'well-received'. Now used in everyday messaging to say 'That's hilarious!'."
  },
  "gachide": {
    "question": "相撲の真剣勝負「ガチンコ」に由来し、「マジで」よりもさらに真剣さ・本気度が高い時に使うスラングは？",
    "questionEn": "Derived from professional Sumo's serious matches ('Gachinko'), which word represents maximum earnest effort or absolute truth?",
    "options": [
      "ガチで",
      "ウケる",
      "てか",
      "ワンチャン"
    ],
    "optionsEn": [
      "Gachi de",
      "Ukeru",
      "Teka",
      "Wanchan"
    ],
    "correctIndex": 0,
    "explanation": "「ガチで」は、冗談抜きで本気で挑む様子や、「ガチで焦った」のように100%嘘偽りない事実を強調する際に使われます。",
    "explanationEn": " sumos 'Gachinko' meaning a authentic match. Implies 100% sincerity and no joking around."
  },
  "teka": {
    "question": "話の途中で突然話題を変えたり、自分の発言を「というかさ…」と補正する際に便利な接続詞的スラングはどれ？",
    "questionEn": "Which spoken conversational shortcut means 'By the way...' or 'Actually...' and helps transition thoughts?",
    "options": [
      "それな",
      "てか",
      "どんまい",
      "草"
    ],
    "optionsEn": [
      "Sorena",
      "Teka",
      "Donmai",
      "Kusa"
    ],
    "correctIndex": 1,
    "explanation": "「てか」は、「と言うか（というか）」が早口で発音される中で短縮された表現で、会話での唐突な話題変更や自己修正によく用いられます。",
    "explanationEn": "A shortened form of 'To iu ka' (Or rather), enabling seamless casual jumps to new topics."
  },
  "wanchan": {
    "question": "可能性が極めて低い状況でも、「もしかしたらワンチャンスあるかも！」とわずかな望みを賭ける時の表現はどれ？",
    "questionEn": "Short for 'One Chance', which word describes hopeful optimism for a slight possibility or a miraculous comeback?",
    "options": [
      "ワンチャン",
      "マジで",
      "ビビる",
      "リア充"
    ],
    "optionsEn": [
      "Wanchan",
      "Maji de",
      "Bibiru",
      "Riajuu"
    ],
    "correctIndex": 0,
    "explanation": "「ワンチャン」は英語の「One Chance」の略で、格闘ゲームや麻雀の逆転勝利の用語から、日常会話の「もしかしたら」「ひょっとすると」を指す言葉になりました。",
    "explanationEn": "Short for 'One Chance'. It translates to 'Maybe' or 'There is a slight chance' in gaming and real-life scenarios."
  },
  "bibiru": {
    "question": "突然の大きな音やサプライズに驚き、腰を抜かしたりひるんだりする様子を表す日常の動詞スラングは？",
    "questionEn": "Which casual verb describes getting heavily startled, spooked, or losing your nerve under sudden pressure?",
    "options": [
      "ビビる",
      "うける",
      "ガチる",
      "それな"
    ],
    "optionsEn": [
      "Bibiru",
      "Ukeru",
      "Gachiru",
      "Sorena"
    ],
    "correctIndex": 0,
    "explanation": "「ビビる」は、平安時代の戦で数万羽の鳥が飛び立つ羽音「びびび」に武士が震えたエピソードがルーツとされ、現代でも「とても驚く」の定番口語です。",
    "explanationEn": "Describes losing one's nerve or getting heavily spooked. Famously conjugated into 'Bibitta!' (I got startled!)."
  },
  "donmai": {
    "question": "テストで失敗した友達や、試合でミスした仲間を「気にするな！次があるさ！」と元気づける和製英語はどれ？",
    "questionEn": "Which comforting Japanese-made English phrase acts as a warm cheer meaning 'Never mind!' or 'Don't worry about it!'?",
    "options": [
      "どんまい",
      "エモい",
      "てか",
      "ワンチャン"
    ],
    "optionsEn": [
      "Donmai",
      "Emoi",
      "Teka",
      "Wanchan"
    ],
    "correctIndex": 0,
    "explanation": "「どんまい」は英語の「Don't mind（私は気にしない）」が転じて、「（君も）気にするな！心配ない！」と相手を励ます定番の相槌になりました。",
    "explanationEn": "Directly adapted from 'Don't mind'. It is a gentle cheer to tell your peers to shake off a minor failure."
  },
  "riajuu": {
    "question": "インターネットの中ではなく、現実世界（リアル）の仕事、恋愛、友人関係などが充実して幸せそうな人を指すスラングは？",
    "questionEn": "Which internet-born slang refers to 'normies' who enjoy highly satisfying social lives and relationships in the physical, real-life world?",
    "options": [
      "リア充",
      "オタク",
      "草",
      "マジで"
    ],
    "optionsEn": [
      "Riajuu",
      "Otaku",
      "Kusa",
      "Maji de"
    ],
    "correctIndex": 0,
    "explanation": "「リア充（りあじゅう）」は、「リアル（現実）が充実している人」の略です。ネット掲示板で引きこもるオタクが、対照的な充実した一般人を羨ましがったのが始まりです。",
    "explanationEn": "Combines 'Riaru' (Real) and 'Juujitsu' (Fulfilled). Reflects normies enjoying high social connectivity offline."
  },
  "kusa": {
    "question": "日本のインターネットチャットで、笑いを表す「wwww」という文字が画面上で何に見えることから、笑いを意味する「草（くさ）」という言葉が生まれたでしょうか？",
    "questionEn": "Why is the word 'Kusa' (meaning 'grass') used to mean 'lol' or 'lmao' in modern Japanese internet text chat?",
    "options": [
      "面白すぎて芝生の上を転げ回って笑うから",
      "笑い（warau）の頭文字『w』が連続すると、芝生や草が生えているように見えるから",
      "笑うと健康になり、緑豊かな森を思い出すから",
      "昔のパソコンが草の香りを放出していたから"
    ],
    "optionsEn": [
      "Because people roll around laughing on actual grass lawns",
      "Because repeating the laughing character 'w' ('wwww') resembles growing blades of grass",
      "Because laughter brings healthy vibes reminiscent of green forests",
      "Because early computer screens emitted a faint grass aroma when typing funny jokes"
    ],
    "correctIndex": 1,
    "explanation": "チャットで「笑い（warau）」を「w」と略し、「wwww」と大量に打つとまるで草が生い茂ったように見えるため、テキスト自体で「草」と言うだけで「笑える（lol）」という意味になりました。",
    "explanationEn": "Typing 'w' (warau) repeatedly as 'wwww' visually mimics grass blades, spawning the massive web reaction slang 'Kusa' (lol/lmao)."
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
    console.log('🦅 Starting Casual Slang & SNS Japanese SEO Pages Pre-rendering (Phase 2)...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_slang.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Japanese Slang data file at src/data/seo_vocab_slang.js');
        return;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_SLANG;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word; // Slang JP/EN word
        const nameRaw = item.name; // details name
        const color = item.color || '#a814ff'; // Cyber Purple default

        const quiz = SLANG_QUIZZES[slug] || {
            question: "日本語のスラングに関する正しい使い方は？",
            questionEn: "What is correct slang usage in Japan?",
            options: ["友達同士で使う", "上司に使う", "履歴書に書く", "いつでも使う"],
            optionsEn: ["Use with close friends", "Use with your boss", "Write in resumes", "Use at all times"],
            correctIndex: 0,
            explanation: "スラングは非常にインフォーマルなため、親しい友人同士の会話やチャットでのみ使いましょう。",
            explanationEn: "Slangs are extremely informal; only use them during talks or texts with intimate friends."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `日本語カジュアルスラング「${wordRaw}」の意味と正しい使い方・例文 | ${nameRaw} | Eagle Online`,
                description: `アニメやSNSで大流行！若者が日常連発する最重要カジュアル日本語スラング「${wordRaw}」の語源的由来、英訳対話例文、使い方タブー、コピペ機能を完備。リアルな日本語を習得しましょう！`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japanese Street Slang & SNS Terms: What does "${wordRaw}" Mean? Usage & Dialogue Cards | ${nameRaw} | Eagle Online`,
                description: `A comprehensive guide to Japanese trending slangs and youth words: "${wordRaw}". Learn original meanings, critical conversational boundaries (what NOT to do), cultural roots, and useful daily bilingual dialogue cards.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/slang/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the modern slang meaning of "${wordRaw}"?` : `「${wordRaw}」のスラング的意味とニュアンスは何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the historical origin of "${wordRaw}"?` : `「${wordRaw}」の語源や由来について教えてください。`,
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
                "name": `Japanese Street Slang: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Intermediate / Advanced Conversational & Chat Slangs",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Street Slangs, SNS Reactions & Accent Rules" : "日常会話の必須フレーズ・若者カジュアルスラング日本語",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/slang/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/slang/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/slang/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/slang/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/slang/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #11051c 0%, #05010a 100%);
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
            box-shadow: 0 0 10px rgba(168,20,255,0.1);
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
            background: linear-gradient(90deg, ${color}, #ff007f);
        }
        .kaomoji-display {
            font-size: 3.2rem;
            font-weight: 950;
            margin: 24px 0;
            color: #fff;
            text-shadow: 0 0 25px rgba(168, 20, 255, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #210338 100%);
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
            box-shadow: 0 6px 20px rgba(168, 20, 255, 0.25);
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
            color: #ff007f;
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
            background: linear-gradient(135deg, #18032b 0%, #07000d 100%);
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
            background: rgba(12, 5, 20, 0.45);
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
            background: linear-gradient(90deg, ${color}, #ff007f);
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
            background: linear-gradient(135deg, ${color} 0%, #210338 100%);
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
            box-shadow: 0 6px 20px rgba(168, 20, 255, 0.3);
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
            💬 ${isEn ? `Casual Slang / ${item.category}` : `SNSスラング / ${item.category}`}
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
                📋 <span>${isEn ? 'Copy Slang Word' : 'コピペ用にスラングをコピー'}</span>
            </button>
        </div>
 
        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">💬 ${isEn ? 'Street Slang Meaning & Concept' : '言葉の意味とニュアンス'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>
 
        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">📜 ${isEn ? 'Historical Origins' : 'スラングの起源とルーツ'}</h2>
            <p class="card-text">
                ${isEn ? item.originEn : item.origin}
            </p>
        </div>
 
        <!-- How to Use Card (Etiquette & Taboos) -->
        <div class="content-card">
            <h2 class="card-h2">🚨 ${isEn ? 'Usage Boundaries & Safe Examples' : '正しい使い方と使うべきではない場面'}</h2>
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Slang Quiz' : '1問限定！日本語スラングクイズ'}</h2>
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
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, ${color} 0%, #210338 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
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
        <div class="banner-avatar">💬</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Master Slang with Haruka! 🌸' : 'ハルカ部長とスラング特訓！ 🌸'}</div>
            <div class="banner-text">${isEn ? 'Practice real Japanese slangs and casual talking cards with Haruka!' : '「やばい」「それな」「エモい」など、ネイティブが日常連発するカジュアル会話を体験しよう！'}</div>
        </div>
        <a href="${OFFICIAL_DOMAIN}/" class="banner-cta-btn">
            ${isEn ? 'Start App' : 'アプリを始める'}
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
 
    console.log(`🎉 Generated ${totalGenerated} static slang dictionary HTML files!`);
}
 
generateAll().catch(err => {
    console.error('❌ Error during slang pages generation:', err);
});
