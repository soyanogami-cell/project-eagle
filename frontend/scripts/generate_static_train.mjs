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

const TRAIN_QUIZZES = {
  "suica-pasmo": {
    "question": "交通系ICカード（Suica等）を改札機で通す際の、正しい操作はどれですか？",
    "questionEn": "Which is the correct action to take when passing an IC card (Suica/Pasmo) through a ticket gate?",
    "options": [
      "青く光るタッチ部（IC読取部）にカードを『ピッ』と音がするまでタッチする",
      "カードを改札機の切符投入口に無理やりねじ込む",
      "改札のスタッフの顔に向けてフリスビーのように投げる",
      "タッチ部にカードを強く叩きつけて破壊する"
    ],
    "optionsEn": [
      "Tap the card flat onto the blue glowing sensor panel until it beeps.",
      "Force the plastic card directly into the paper ticket slot.",
      "Throw the card like a frisbee directly at the station staff.",
      "Smash the card hard onto the sensor pad to break it."
    ],
    "correctIndex": 0,
    "explanation": "改札機のセンサーに非接触で密着タッチさせます。スマホのモバイルSuica等の場合は、スマホの先端あたりをタッチさせると反応します。",
    "explanationEn": "Simply tap the card or your registered smartphone close to the sensor. It will beep once to verify and let you pass smoothly."
  },
  "ticket-gate": {
    "question": "紙の切符（乗車券）を使って自動改札口を通る際、多くの外国人が忘れがちなことはどれですか？",
    "questionEn": "What do many foreign travelers often forget when passing through automated gates with a paper ticket?",
    "options": [
      "改札の先端の排出口から出てくる『切符を受け取り忘れる』こと",
      "改札の前で靴を脱ぐこと",
      "改札機の横にあるスタッフボックスに挨拶すること",
      "切符の裏面に自分の住所を書くこと"
    ],
    "optionsEn": [
      "Forgetting to retrieve the ticket from the output slot on the other side.",
      "Forgetting to take off their shoes before the gate.",
      "Forgetting to bow to the station staff in the adjacent booth.",
      "Forgetting to write their home address on the back of the ticket."
    ],
    "correctIndex": 0,
    "explanation": "自動改札機に切符を入れると、ゲートを通り抜けた先の出口から切符が自動的に出てきます。目的地に着く（出場改札で回収される）までは、切符を忘れずに受け取って保管しなければなりません。",
    "explanationEn": "When you insert your ticket at the entrance gate, it will pop up on the other side. You must retrieve and keep it until you reach your final destination."
  },
  "priority-seat": {
    "question": "車内の『優先席（ゆうせんせき）』付近における、日本の正しい電車マナーはどれですか？",
    "questionEn": "What is the correct Japanese etiquette near the Priority Seats inside train cars?",
    "options": [
      "対象の方が来たら席を譲り、混雑時はスマートフォンの通話や電源・電波に配慮する",
      "優先席の上で寝そべって、他の人が座れないようにする",
      "自分専用の指定席だと主張して絶対に席を立たない",
      "優先席のマークの上に落書きをする"
    ],
    "optionsEn": [
      "Yield to those in need, and restrict phone use/signals, especially when packed.",
      "Lie down across all priority seats to block others from sitting.",
      "Insist that it is your personal reserved seat and refuse to stand up.",
      "Scribble graffiti on top of the Priority Seat signs."
    ],
    "correctIndex": 0,
    "explanation": "優先席は、お年寄りや妊婦、障害のある方のための席です。また心臓ペースメーカーを使用している方に配慮し、混雑時は優先席付近での携帯電話の電波使用は控えます。",
    "explanationEn": "Yield priority seats warmly to those in need. In packed conditions, turn off your mobile phone to protect passengers with cardiac pacemakers."
  },
  "women-only-car": {
    "question": "電車の『女性専用車（じょせいせんようしゃ）』について、正しいルールはどれですか？",
    "questionEn": "Which is the correct rule regarding the 'Women-Only Cars'?",
    "options": [
      "平日の朝などの指定された混雑時間帯は、男性客の乗車が制限される",
      "女性しかこの車両の電車の切符を買うことができない",
      "男性が乗車すると、生涯の禁錮刑に処される",
      "24時間365日、いかなる場合も男性は一歩も立ち入ることはできない"
    ],
    "optionsEn": [
      "Male passengers are restricted from boarding these cars during designated peak hours on weekdays.",
      "Only female passengers are allowed to purchase tickets for these lines.",
      "If a male boards, he will be sentenced to lifetime imprisonment.",
      "Male passengers are strictly banned 24/7/365 under all circumstances."
    ],
    "correctIndex": 0,
    "explanation": "女性専用車は、主に平日の通勤ラッシュ時間帯（7:30〜9:30等）に運用されます。この時間帯以外や土日祝日は、男性客も自由に乗車できます。",
    "explanationEn": "Restrictions typically apply only during peak weekday morning hours. Outside these hours and on weekends, anyone can ride these carriages."
  },
  "manner-mode": {
    "question": "日本の電車内で、携帯電話やスマートフォンの『マナーモード』に関する絶対的ルールはどれですか？",
    "questionEn": "What is the absolute rule regarding phone 'Manner Mode' inside Japanese trains?",
    "options": [
      "マナーモード（消音設定）にし、車内での声での通話は絶対に控える",
      "マナーモードを解除し、着信音を最大音量で鳴らす",
      "スピーカーフォンにして大声でビデオ通話を楽しむ",
      "電車に乗ったら、スマホを線路に投げ捨てる"
    ],
    "optionsEn": [
      "Keep your phone on Manner Mode (silent) and completely refrain from voice calls.",
      "Turn off Manner Mode and set your ringtone volume to maximum.",
      "Use speakerphone mode to enjoy loud video calls with friends.",
      "Throw your phone onto the train tracks as soon as you board."
    ],
    "correctIndex": 0,
    "explanation": "日本の電車内は非常に静かです。周囲の乗客への配慮として、音を消す「マナーモード」にし、車内での音声通話は絶対にしないのが常識です。",
    "explanationEn": "Quietness is highly valued on Japanese commutes. Worshippers expect phones to be silent and voice calls to be handled on the platform."
  },
  "queuing-etiquette": {
    "question": "プラットホームで電車を待つ際、乗降ドアが開いたときの正しい乗車順序はどれですか？",
    "questionEn": "What is the correct boarding sequence when the train doors open on the platform?",
    "options": [
      "『降車優先』とし、降りる人を完全に通してから、並んだ順に進む",
      "ドアが開いた瞬間に、降りる人を押し退けて我先にと突入する",
      "並んでいる人を全員突き飛ばして、割り込んで最初に乗る",
      "乗降口の真ん中に立ち塞がり、降りる人をブロックする"
    ],
    "optionsEn": [
      "Prioritize exiting passengers first, let them pass completely, then board in queue order.",
      "Slam past exiting passengers to rush in the second the doors slide open.",
      "Push aside everyone in the queue and cut to the front of the line.",
      "Block the absolute center of the doorway to prevent anyone from exiting."
    ],
    "correctIndex": 0,
    "explanation": "「降車優先」は日本の鉄道の絶対的な大前提です。降りる乗客の進路を空けるためにドアの左右に避けて待ち、全員が降りてから綺麗に並んで入車します。",
    "explanationEn": "Arriving passengers must be allowed to step off completely first. Stand to the sides of the open doorway, then walk in sequentially."
  },
  "lost-and-found": {
    "question": "日本の電車の中に財布やスマートフォンを忘れてしまった場合、最初に取るべき最もスマートな行動はどれですか？",
    "questionEn": "If you forget your wallet or phone on a Japanese train, what is the smartest initial action to take?",
    "options": [
      "すぐに近くの『駅員（改札）』に、乗った時間や特徴を伝えて相談する",
      "諦めて警察官に「全額補償してくれ」と泣きつく",
      "電車の線路に飛び降りて、走って追いかける",
      "SNSで「日本の電車は最悪だ」と怒りの投稿をする"
    ],
    "optionsEn": [
      "Notify the nearest station staff immediately with your route, time, and item description.",
      "Give up and cry to the police demanding they refund your lost money.",
      "Jump down onto the tracks and run after the departing train.",
      "Post angry rants on social media calling the Japanese rail system terrible."
    ],
    "correctIndex": 0,
    "explanation": "日本の鉄道は落とし物のデータベース管理システムが非常に優秀です。すぐに駅員に「路線名」「乗車位置」「時間」「忘れたものの特徴」を伝えれば、非常に高い確率で見つかります。",
    "explanationEn": "Japanese rail networks use highly advanced real-time inventory systems. Inform staff at any gate, and they will track it down instantly."
  },
  "delay-certificate": {
    "question": "電車の運行が遅れた際に駅でもらえる『遅延証明書（ちえんしょうめいしょ）』とは何のためのものですか？",
    "questionEn": "What is the purpose of the 'Delay Certificate' issued by station staff?",
    "options": [
      "学校や会社に提出することで、遅刻を『公認・免除』してもらうため",
      "駅の中のコンビニで商品をすべて無料で購入するため",
      "次回の電車の運賃を100倍にして支払うためのペナルティカード",
      "電車の運転士を個人的に説教するための特別許可証"
    ],
    "optionsEn": [
      "To submit to your school or employer to excuse your lateness without penalty.",
      "To buy any products at the station convenience store for free.",
      "A penalty card requiring you to pay 100 times the fare next time.",
      "A special permit allowing you to personally scold the train driver."
    ],
    "correctIndex": 0,
    "explanation": "遅延証明書は、鉄道会社の責任で遅れが発生したことを証明する書類です。これがあれば学校や職場で「遅刻扱い」にされない社会的信用があります。",
    "explanationEn": "It is an official proof that the lateness was the train company's fault. Submitting it keeps your academic or employment record clean."
  },
  "escalator-side": {
    "question": "東京の駅のエスカレーターで立ち止まって乗る際、一般的に立つべき側はどちらですか？",
    "questionEn": "Which side of the escalator do people typically stand on in Tokyo?",
    "options": [
      "左側（ひだりがわ）に立ち、右側を急ぐ人のために空ける",
      "右側（みぎがわ）に立ち、左側を空ける",
      "ステップのど真ん中に大の字になって立つ",
      "エスカレーターのベルトの上にまたがって進む"
    ],
    "optionsEn": [
      "Stand on the left, leaving the right side open for walking.",
      "Stand on the right, leaving the left side open.",
      "Stand directly in the middle with your arms stretched wide.",
      "Sit on top of the moving rubber handrail to ride."
    ],
    "correctIndex": 0,
    "explanation": "東京周辺では「左立ち・右空け」が歴史的な習慣となっています（※大阪では逆に「右立ち・左空け」）。ただし、現在は安全確保のため「歩かずに両側立ち止まり」が公式に呼びかけられています。",
    "explanationEn": "Tokyo standard is stand-left, walk-right (Osaka is the reverse). However, for safety, rail operators currently recommend standing still on both sides."
  },
  "rush-hour": {
    "question": "朝の超満員のラッシュ時間帯に、リュックサックを背負ったまま乗車する際の正しいマナーはどれですか？",
    "questionEn": "What is the proper etiquette when boarding a packed rush-hour train with a backpack?",
    "options": [
      "リュックを前に抱える（前抱えにする）か、足元に置く",
      "リュックを背負ったまま体を激しく回転させて周囲を押しのける",
      "リュックのポケットを開けたままにし、中のものを周囲にぶつける",
      "リュックを電車の網棚に投げ上げ、他の人の頭に当てる"
    ],
    "optionsEn": [
      "Hold the backpack on your chest (front-carry) or place it down between your feet.",
      "Keep it on your back and spin your body violently to push surrounding commuters.",
      "Leave the zipper open and let internal items strike nearby passengers.",
      "Toss the bag onto the overhead rack, letting it strike other people's heads."
    ],
    "correctIndex": 0,
    "explanation": "背中にリュックを背負ったままだと、後ろの人に強くぶつかり非常に迷惑になります。胸の前に抱え込む（前抱え）か、座席の網棚に置くのがスマートなマナーです。",
    "explanationEn": "Carrying a bulky backpack on your back blocks paths and strikes passengers. Keep it in front of you or put it on the overhead luggage rack."
  },
  "shinkansen-trash": {
    "question": "新幹線（しんかんせん）を降りる際、自分が座っていた座席のゴミはどう処分すべきですか？",
    "questionEn": "How should you handle your trash when disembarking the Shinkansen bullet train?",
    "options": [
      "座席に置いたままにせず、すべて自分で持ち出してデッキの分別ゴミ箱へ捨てる",
      "座席前のポケットに力いっぱいねじ込んで隠す",
      "電車の床の上にばら撒いて立ち去る",
      "座席の下の隙間に押し込んでゴミ箱代わりにする"
    ],
    "optionsEn": [
      "Do not leave it at your seat; carry it to the lobby garbage bins between cars to discard.",
      "Stuff it forcefully inside the seat back pocket to hide it.",
      "Scatter it openly across the cabin floor and walk away.",
      "Push it underneath the seat frame to pretend it is a trash can."
    ],
    "correctIndex": 0,
    "explanation": "新幹線はお弁当やビールのゴミが出やすいですが、座席ポケット等に残すのはマナー違反です。必ず自分でゴミを持ち出し、各車両のデッキにあるゴミ箱に分別して捨てます。",
    "explanationEn": "Leaving bento trash at your seat is rude. Take it with you as you exit and place it in the sorted bins located in the deck hallway."
  },
  "talking-on-phone": {
    "question": "電車内で携帯電話に急な着信があった際、最もマナー違反にならないスマートな対応はどれですか？",
    "questionEn": "What is the smartest, non-disruptive response if your phone rings inside a train cabin?",
    "options": [
      "電話には出ず、メッセージで『今電車の中です』と返信するか、電源を切る",
      "大声で「もしもし！今電車だから静かにして！」と叫びながら通話する",
      "スピーカーフォンにして、周りの乗客にも会話に参加してもらう",
      "着信音が鳴り終わるまで、大音量で放置する"
    ],
    "optionsEn": [
      "Do not answer; quickly send a text saying 'I'm on the train right now' or reject the call.",
      "Answer and shout 'Hello! I'm on the train, so keep quiet!' at the top of your voice.",
      "Enable speakerphone so that neighboring passengers can join the call.",
      "Let the ringtone blast at maximum volume until the caller hangs up."
    ],
    "correctIndex": 0,
    "explanation": "車内での通話は絶対に禁止です。急な電話には出ず、すぐに切るか、「電車内です」等の自動テキストメッセージを送信するのがスマートな対応です。",
    "explanationEn": "Voice conversations on phones are forbidden inside carriages. Reject the call instantly or reply with a quick silent text."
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
    console.log('🚇 Starting Japan Train Hacks & Etiquette SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_train.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Train data file at src/data/seo_vocab_train.js');
        return 0;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_TRAIN;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#2ecc71'; // Train Green default

        const quiz = TRAIN_QUIZZES[slug] || {
            question: "日本の電車の正しい乗り方は？",
            questionEn: "What is the correct way to ride a train in Japan?",
            options: ["並んで順番に乗る", "割り込む", "ドアを叩く", "大声を出す"],
            optionsEn: ["Board in order", "Cut in line", "Bang the door", "Shout loud"],
            correctIndex: 0,
            explanation: "まず降りる人を優先し、プラットホームの線に沿って並んで乗車するのがマナーです。",
            explanationEn: "Wait for exiting passengers first, and line up along platform lines to board cleanly."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `日本の電車・地下鉄マナーと乗車ハック「${wordRaw}」の意味と実用英会話例文 | ${nameRaw} | Eagle Online`,
                description: `日本の電車、地下鉄、新幹線の乗り降りに必要な「${wordRaw}」の正しいマナー、Suica等のICカードハック、混雑時ルールを徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japan Train Etiquette "${wordRaw}" Meaning, Hacks & Phrases | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese train custom "${wordRaw}". Copy to clipboard, detailed English explanation, Suica/Pasmo hacks, and natural conversation examples for Tokyo subways and Shinkansen.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/transit/${slug}${lang.suffix}.html`; // Map to transit folder
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the Japanese train custom "${wordRaw}"?` : `電車乗車マナー「${wordRaw}」の意味は何ですか？`,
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
                "name": `Japanese Train Etiquette & Hacks: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Practical Japanese Transit Culture",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japan Subway Manners, Shinkansen Rules & Card Hacks" : "日本の電車や新幹線の正しい乗り降りの作法・ICカードチャージ・マナーモード",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/transit/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/transit/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/transit/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/transit/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/transit/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #0a1f10 0%, #010402 100%);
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
            text-shadow: 0 0 25px rgba(46, 204, 113, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #031406 100%);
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
            box-shadow: 0 6px 20px rgba(46, 204, 113, 0.25);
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
            background: linear-gradient(135deg, ${color} 0%, #031406 100%);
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
            box-shadow: 0 6px 20px rgba(46, 204, 113, 0.3);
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
            🚇 ${isEn ? `Transit Guide / ${item.category}` : `電車マナー / ${item.category}`}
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Transit Quiz' : '1問限定！電車マナークイズ'}</h2>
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

    console.log(`✅ Pre-rendered ${totalGenerated} Japan Train Hacks & Etiquette SEO pages successfully!`);
    return totalGenerated;
}


generateAll().catch(err => {
    console.error(err);
    process.exit(1);
});
