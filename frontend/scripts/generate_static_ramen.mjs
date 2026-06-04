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

const RAMEN_QUIZZES = {
  "ramen-slurp": {
    "question": "日本のラーメンや麺類を食べる際、音を立ててすする『ズズッ』という行為について、日本での正しい認識はどれですか？",
    "questionEn": "What is the correct understanding of slurping noodles loudly ('Susuru') in Japan?",
    "options": [
      "料理の香りを高めて美味しく味わうための正しい食べ方であり、店主への無言の賛辞である",
      "絶対にやってはいけない重大なマナー違反であり、警察に通報される",
      "スープを周囲の人に吹きかけるための攻撃的な行為である",
      "麺を一本ずつちぎって食べるための準備運動である"
    ],
    "optionsEn": [
      "It is a highly encouraged technique to release the noodle aroma and show unspoken appreciation to the chef.",
      "It is a serious violation of manners that will get you reported to the local police.",
      "It is an aggressive gesture designed to splash hot soup onto other nearby customers.",
      "It is a stretching exercise performed to break each noodle strand into small pieces."
    ],
    "correctIndex": 0,
    "explanation": "日本では、麺をすすることで空気と一緒に香りが鼻に抜け、風味が劇的に高まります。また、作ってくれた料理人に対する「美味しい！」という感謝を示すスマートな作法です。",
    "explanationEn": "Slurping aerates the noodles and broth together, cooled slightly while enhancing wheat aromas. It is also an unspoken compliment meaning 'This is delicious!' to the chef."
  },
  "kaedama-rule": {
    "question": "博多とんこつラーメンなどで定番の、スープを残したまま麺をおかわりする『替え玉』の正しい頼み方はどれですか？",
    "questionEn": "What is the correct way to order a 'Kaedama' noodle refill?",
    "options": [
      "一杯目の麺を食べ終える少し前に、スープをしっかりと残した状態で注文する",
      "スープを完全に飲み干して、丼をピカピカにしてから注文する",
      "他の席の人のスープを奪い取ってから注文する",
      "替え玉が届いたら、そのまま頭の上に乗せて帰宅する"
    ],
    "optionsEn": [
      "Order it just before finishing your first serving, ensuring you save plenty of soup in your bowl.",
      "Drink all the soup first and lick the bowl sparkling clean before asking for more.",
      "Steal the hot broth from a stranger sitting next to you before ordering.",
      "Once the refill arrives, balance it on top of your head and walk straight home."
    ],
    "correctIndex": 0,
    "explanation": "替え玉は「麺だけ」が追加されるため、スープが残っていないと食べられません。麺が残り少なくなったタイミングで、好みの硬さを指定して頼むのが博多流です。",
    "explanationEn": "Kaedama only provides a fresh serving of dry noodles, so you must keep your leftover broth in the bowl. Order it when a few bites remain, specifying your preferred hardness."
  },
  "renge-spoon": {
    "question": "ラーメンを食べる際、スープ用スプーンである『レンゲ』を使って洋服への汁ハネを完璧に防ぐスマートなテクニックはどれですか？",
    "questionEn": "What is the smart technique to use the 'Renge' spoon to prevent soup splattering on your clothes?",
    "options": [
      "箸で持ち上げた麺を一度レンゲの中にくるくると小さくまとめて乗せ、ミニラーメンを作ってから食べる",
      "レンゲを口にくわえて、両手を離してスープを吹き飛ばす",
      "レンゲの柄の先端に麺を引っ掛けて、パチンコのように口に向かって発射する",
      "レンゲにスープを溜めて、お互いにかけ合って遊ぶ"
    ],
    "optionsEn": [
      "Place a small bundle of noodles into the Renge spoon first, creating a mini-bite with broth before eating it.",
      "Clamp the spoon in your mouth, release both hands, and blow the soup out like a windstorm.",
      "Hook noodles onto the tip of the handle and launch them toward your mouth like a slingshot.",
      "Fill the spoon with broth and throw it at each other to enjoy the meal."
    ],
    "correctIndex": 0,
    "explanation": "持ち上げた麺を一度レンゲに収め、少量のスープと一緒にしてから食べることで、麺が跳ねてスープが服に飛ぶのを防ぐことができます。非常に上品でスマートな食べ方です。",
    "explanationEn": "By gathering a small portion of noodles into your Renge and dipping it in the broth, you create a stable mini-bowl bite that completely avoids messy splashes on your shirt."
  },
  "soup-finish": {
    "question": "ラーメンの極上のスープを最後の一滴まで飲み干す行為（完飲）について、正しい理解はどれですか？",
    "questionEn": "What is the correct understanding of drinking the soup to the last drop ('Kan-in')?",
    "options": [
      "必須ではないが、料理人に対する『最高に美味しかった！』という究極の感謝の意思表示になる",
      "必ず行わなければならないルールであり、残すと罰金を取られる",
      "スープを飲み干したら、丼を店員に向かって力強く投げつけなければならない",
      "スープを飲み干すのはマナー違反であり、店主に非常に嫌がられる"
    ],
    "optionsEn": [
      "While not mandatory, it is the ultimate non-verbal sign of appreciation to the chef for a life-changing bowl.",
      "It is a strict law, and you will be fined or charged extra if you leave even a single drop of broth.",
      "After finishing, you must throw the heavy ceramic bowl forcefully at the chef to show satisfaction.",
      "It is considered extremely bad manners, and the chef will feel highly insulted."
    ],
    "correctIndex": 0,
    "explanation": "健康を考慮して残すのも自由ですが、スープを最後まで飲み干す「完飲（かんいん）」は、何十時間もダシを取った職人に対して「この上ない賛辞」となり、非常に喜ばれます。",
    "explanationEn": "Leaving broth is fine for health reasons. However, drinking it clean is an optional, deeply respected act of showing the kitchen 'This broth was absolutely masterfully crafted!'"
  },
  "ticket-machine": {
    "question": "日本の多くのラーメン店で採用されている、食券機の正しい使い方の手順はどれですか？",
    "questionEn": "What is the correct sequence of steps to use a Japanese ramen ticket vending machine?",
    "options": [
      "まずお金（現金等）を入れてから、食べたいメニューのボタンを押し、食券とお釣りを受け取る",
      "ボタンを壊れるまで何度も連打してから、最後にお金を投げ入れる",
      "チケットを購入せず、直接厨房に入って現金を調理師のポケットにねじ込む",
      "食券機を揺らして、中からラーメンが出てくるのを待つ"
    ],
    "optionsEn": [
      "Insert your cash (or tap card) first, press the buttons for your desired meal/toppings, and collect tickets and change.",
      "Hammer the buttons repeatedly until they break, then toss some coins at the machine as you walk past.",
      "Bypass the machine entirely, walk straight into the hot kitchen, and stuff cash into the chef's pocket.",
      "Shake the heavy machine vigorously and wait for a hot bowl of ramen to fall out of the bottom slot."
    ],
    "correctIndex": 0,
    "explanation": "日本の食券機は「先にお金を入れる」ことでボタンが点灯し、選択できるようになります。購入した食券は席に着いたらスタッフに渡してください。",
    "explanationEn": "Inserting cash first activates the glowing selection buttons. Collect your printed tickets and any change, sit down at your counter, and present the tickets to the staff."
  },
  "counter-seating": {
    "question": "狭いラーメン屋のカウンター席で、他の客と一緒に快適に過ごすための暗黙のマナーはどれですか？",
    "questionEn": "Which of the following is an unspoken courtesy at a cramped ramen counter seat?",
    "options": [
      "荷物は足元のフック等にまとめ、使用したお冷のピッチャーや調味料はすぐに元の台（上段）に戻す",
      "カウンターの上に大きなリュックを積み上げて、隣の人の視界を完全に遮断する",
      "使い終わったコショウやニンニクをすべて自分のポケットに入れて持ち帰る",
      "隣のお客さんの肩に肘を乗せて、ラーメンを食べさせてもらう"
    ],
    "optionsEn": [
      "Keep luggage stored under your seat and return shared water pitchers or spices to their ledge immediately.",
      "Stack huge bags directly on the counter to block your neighbor's vision and eating space.",
      "Pocket all the counter's free garlic and white pepper spices to take home as free souvenirs.",
      "Rest your elbow on your neighbor's shoulder and have them feed you noodles with their chopsticks."
    ],
    "correctIndex": 0,
    "explanation": "限られたスペースを全員で分け合う「お互い様」の精神が大切です。卓上調味料やピッチャーは、自分が使い終わったら次の人がすぐに使えるように元の位置に戻すのが基本です。",
    "explanationEn": "Ramen counters rely on mutual space sharing. Return pitchers and garlic to the elevated ledge immediately after use, keeping the eating surface clean and open for all."
  },
  "quick-eat": {
    "question": "ラーメンが提供されたら、アツアツのうちに集中して10〜15分程度で素早く食べるのが良いとされる最大の理由は何ですか？",
    "questionEn": "Why is it highly recommended to eat your ramen quickly (within 10-15 minutes) once served?",
    "options": [
      "時間が経つと麺がスープを吸いすぎて『伸びて』しまい、食感と風味が台無しになるのを防ぐため",
      "早く食べないと、丼の底から温泉が噴き出して爆発するため",
      "ラーメンを3分以上見つめていると、店員に丼を取り上げられる法律があるため",
      "ゆっくり食べると、店主が横に座って説教を始めるため"
    ],
    "optionsEn": [
      "It prevents the delicate noodles from absorbing too much soup and getting soggy ('Nobiru'), losing their springy bite.",
      "If you do not eat fast enough, a hot volcanic spring will erupt from the bottom and explode.",
      "There is a national traffic law stating that looking at ramen for over 3 minutes results in instant confiscation.",
      "If you chew slowly, the chef will sit right next to you and start lecturing you on life choices."
    ],
    "correctIndex": 0,
    "explanation": "ラーメンの細麺や生麺は、スープの中で刻一刻と水分を吸って伸びてしまいます。職人が完璧なコシで仕上げてくれた瞬間を逃さず、アツアツのうちにすすり切るのが最大の礼儀であり美味しく食べるコツです。",
    "explanationEn": "Noodles quickly soften and lose their texture in boiling broth. Digging in immediately ensures you savor them at peak springiness, respecting the kitchen's split-second preparation."
  },
  "ramen-styles": {
    "question": "日本のラーメンの『四大基本スープ（四大味）』に該当する正しい組み合わせはどれですか？",
    "questionEn": "What are the core styles that make up the 'Four Great Broths' of Japanese ramen?",
    "options": [
      "醤油（Shoyu）、味噌（Miso）、塩（Shio）、豚骨（Tonkotsu）",
      "カレー、コーンスープ、カルピス、ウーロン茶",
      "マヨネーズ、ケチャップ、醤油、マスタード",
      "チリソース、ココナッツ、トムヤム、すき焼き"
    ],
    "optionsEn": [
      "Shoyu (Soy Sauce), Miso (Fermented Soy), Shio (Salt), and Tonkotsu (Pork Bone).",
      "Curry, Corn Chowder, Calpis, and Oolong Tea.",
      "Mayonnaise, Tomato Ketchup, Soy Sauce, and Yellow Mustard.",
      "Sweet Chili, Creamy Coconut, Tom Yum, and Sweet Sukiyaki."
    ],
    "correctIndex": 0,
    "explanation": "日本のラーメンは、大別して醤油、味噌、塩、そして骨を煮込んで作るクリーミーな豚骨（とんこつ）の4つがベースとなっています。それぞれに地域独特の麺や具材が組み合わさります。",
    "explanationEn": "Shoyu, Miso, Shio, and Tonkotsu form the foundational pillars of Japanese ramen broths. Each has distinct regional roots, boiling times, and ideal noodle shapes."
  },
  "gyoza-side": {
    "question": "ラーメンの定番サイドメニューである『餃子（ギョーザ）』を食べる際、日本で人気の卓上調味料のブレンド比率やハックはどれですか？",
    "questionEn": "What is the classic table custom for making a dipping sauce for your Gyoza?",
    "options": [
      "【お酢：6、醤油：3、ラー油：1】の黄金比率で作るか、さっぱりした【酢＋コショウ】で食べる",
      "お冷の水を餃子の上から全部ぶっかけてふやかしてから食べる",
      "醤油とお酢を1リットルずつ混ぜて、スープのように全部飲み干す",
      "コショウを一缶丸ごと餃子に振りかけて真っ黒にする"
    ],
    "optionsEn": [
      "Mix vinegar (60%), soy sauce (30%), and chili oil (10%), or try the popular tangy 'Vinegar + Black Pepper' hack.",
      "Pour a glass of ice water directly over the crispy pan-fried skins to make them soggy before eating.",
      "Mix a liter of soy sauce and vinegar in a huge bowl and drink it like a rich, salty soup.",
      "Empty an entire tin of ground black pepper over the gyoza until they are completely pitch black."
    ],
    "correctIndex": 0,
    "explanation": "醤油、お酢、ラー油をお好みの比率で混ぜるのが定番ですが、近年は【お酢＋ブラックペッパー】だけで食べる「酢コショウ」スタイルも、肉の脂っこさが引き締まって非常に美味しいと絶賛されています。",
    "explanationEn": "While the [6:3:1] vinegar-soy-chili oil blend is the classic golden ratio, dipping gyoza in vinegar mixed with generous black pepper ('Su-Kosho') is a famous foodie hack."
  },
  "garlic-hack": {
    "question": "ラーメンを食べている途中で、卓上の調味料を加えてスープの風味を変化させるテクニックを何と呼びますか？",
    "questionEn": "What is the technique of adding table condiments halfway through your ramen to transform the flavor called?",
    "options": [
      "味変（あじへん - Aji-hen）",
      "麺替え（めんがえ - Mengae）",
      "器変（うつわへん - Utsuwahen）",
      "汁捨て（しるすて - Shirusute）"
    ],
    "optionsEn": [
      "Aji-hen (Flavor/Taste Transformation).",
      "Men-gae (Noodle Swap).",
      "Utsuwa-hen (Bowl Replacement).",
      "Shiru-sute (Broth Discarding)."
    ],
    "correctIndex": 0,
    "explanation": "後半になってからニンニクや紅生姜、ゴマ、お酢などを投入し、スープのニュアンスをがらりと変える行為を「味変（あじへん）」と呼び、ラーメン愛好家の間で深く愛されています。",
    "explanationEn": "Adding spices or fresh raw garlic midway is called 'Aji-hen'. It lets you appreciate the chef's pure original recipe first, then enjoy a customized second act."
  },
  "cold-ramen": {
    "question": "冷たく冷やした極太麺を、別皿の濃厚な温かいスープにディップして食べる人気のラーメンスタイルは何ですか？",
    "questionEn": "What is the famous ramen style where cold, thick noodles are dipped into a separate bowl of concentrated hot broth?",
    "options": [
      "つけ麺（つけめん - Tsukemen）",
      "冷やし中華（ひやしちゅうか - Hiyashi Chuka）",
      "素麺（そうめん - Somen）",
      "油そば（あぶらそば - Abura Soba）"
    ],
    "optionsEn": [
      "Tsukemen (Dipping Noodles).",
      "Hiyashi Chuka (Cold Chinese Noodles).",
      "Somen (Ultra-thin cold noodles).",
      "Abura Soba (Soupless oil noodles)."
    ],
    "correctIndex": 0,
    "explanation": "「つけ麺（Tsukemen）」は、冷水でキュッと締めた極太麺のしっかりしたコシと、それに負けない超濃厚なダシスープのコントラストを楽しむ人気のジャンルです。",
    "explanationEn": "Tsukemen features separate bowls: cold shock-cooled chewy thick noodles, and rich piping-hot dipping broth, highly popular for highlighting wheat textures."
  },
  "ramen-water": {
    "question": "日本の多くのラーメン屋でお冷（水）を飲む際、一般的に守るべき合理的なルールはどれですか？",
    "questionEn": "What is the standard self-service water system at most Japanese ramen shops?",
    "options": [
      "お水は基本的に『セルフサービス』であり、自分でコップを取って給水器や卓上ピッチャーから注ぐ",
      "スタッフが水を注いでくれるまで、怒りの声を上げてテーブルを叩き続ける",
      "卓上にあるピッチャーのフタを開けて、ラッパ飲みで一気に直飲みする",
      "水は有料なので、持参したコーラを店内のコップに注いで飲む"
    ],
    "optionsEn": [
      "Water is 'self-service'; you grab a cup and fill it yourself from the table pitcher or dispenser machine.",
      "Wait silently for the staff to pour it, and pound the table with anger if they take more than 10 seconds.",
      "Open the lid of the shared 2-liter counter pitcher and chug it directly like a sports bottle.",
      "Water costs extra, so bring your own soda cans and empty them into the shop's plastic glasses."
    ],
    "correctIndex": 0,
    "explanation": "多くの店ではお水はセルフサービスです。コップやピッチャーが卓上に置かれており、自分で自由に注ぎます。人件費を抑えて美味しいラーメンを安く提供するための工夫です。",
    "explanationEn": "Casual shops run on thin margins and fast turnaround. Pouring your own cold water from pitchers keeps operation costs low and food prices friendly."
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
    console.log('🍜 Starting Ramen & Noodle Etiquette SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_ramen.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Ramen data file at src/data/seo_vocab_ramen.js');
        return 0;
    }

    const module = await import(`file://${dataPath}`);
    const vocabData = module.SEO_VOCAB_RAMEN;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#e67e22'; // Ramen Orange

        const quiz = RAMEN_QUIZZES[slug] || {
            question: "ラーメンの正しい食べ方は？",
            questionEn: "What is the correct way to eat ramen?",
            options: ["温かいうちに早く食べる", "麺を全部残す", "大声で歌う", "スープを全部こぼす"],
            optionsEn: ["Eat quickly while hot", "Leave all the noodles", "Sing out loud", "Spill all the broth"],
            correctIndex: 0,
            explanation: "麺が伸びる前にアツアツのうちに食べるのが正しいマナーです。",
            explanationEn: "Eating the noodles quickly while hot prevents them from getting soggy and is the best manners."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `ラーメン・麺類の正しい食べ方マナー「${wordRaw}」の意味と実用会話例文 | ${nameRaw} | Eagle Online`,
                description: `日本のラーメンやうどん、つけ麺での「${wordRaw}」の正しい作法、すする音の意味、替え玉やレンゲの使い方、スープ完飲マナーを徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Ramen & Noodle Dining Etiquette "${wordRaw}" Meaning, Hacks & Phrases | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese ramen custom "${wordRaw}". Copy to clipboard, detailed English explanation, Kaedama refills, Renge hacks, and natural conversation examples.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/dining/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            ensureDirectoryExistence(fullOutputPath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the Japanese ramen custom "${wordRaw}"?` : `ラーメンの食事マナー「${wordRaw}」の意味は何ですか？`,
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
                "name": `Japanese Ramen & Noodle Etiquette: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Practical Japanese Dining Culture",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japan Ramen Manners, Kaedama Refills & Noodle Slurping" : "ラーメンのすする音の意味・替え玉の頼み方・レンゲのスマートな使い方",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/dining/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/dining/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/dining/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/dining/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/dining/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #2b1d0c 0%, #030201 100%);
            color: #f5f6fa;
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
            text-shadow: 0 0 25px rgba(230, 126, 34, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #170904 100%);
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
            box-shadow: 0 6px 20px rgba(230, 126, 34, 0.25);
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

        /* CVR Floating Banner */
        .cvr-floating-banner {
            position: fixed;
            bottom: 24px;
            left: 24px;
            right: 24px;
            background: rgba(15, 6, 2, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #1a0904 100%);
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
            box-shadow: 0 6px 20px rgba(230, 126, 34, 0.3);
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
            🍜 ${isEn ? `Dining Guide / ${item.category}` : `グルメマナー / ${item.category}`}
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Dining Quiz' : '1問限定！ラーメン・麺類マナー検定'}</h2>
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
                <p class="feedback-explanation" id="feedback-explanation" style="font-size: 1.02rem; line-height: 1.6; color: #cbd5e1; margin: 0;"></p>
            </div>
        </div>

        <!-- Cross Links -->
        <div style="margin-top: 50px;">
            <h3 style="font-size: 1.2rem; font-weight: 900; color: #fff; margin-bottom: 20px; letter-spacing: -0.2px;">
                ${isEn ? '🚀 Level Up Your Japanese Offline!' : '🚀 併せて学習したいコンテンツ'}
            </h3>
            <div class="cross-links-grid">
                ${crossLinksHtml}
            </div>
        </div>

        <div class="footer">
            © 2026 Project Eagle - Online Interactive Japanese Learning Hub.
        </div>
    </div>

    <!-- CVR Conversion Funnel Banner (Scroll Activation) -->
    <div class="cvr-floating-banner" id="cvr-banner">
        <span class="banner-avatar">🦅</span>
        <div class="banner-body">
            <h4 class="banner-title">${isEn ? 'Want to master 10,000+ real Japanese phrases?' : '1万通りのネイティブ英語＆日本語フレーズを学びませんか？'}</h4>
            <p class="banner-text">${isEn ? 'Sign up for Soya Eagle Online VIP. Get personalized feedback, real-time AI roleplays, and premium listener packs.' : 'プロのネイティブによる音声講義、日常会話、リアルタイムAIによる超実戦ロールプレイングで圧倒的な表現力を習得。'}</p>
        </div>
        <a href="/guide/special/mindfulness/zen/intro${lang.suffix}.html" class="banner-cta-btn">${isEn ? 'Unlock Lifetime VIP →' : '特別VIP体験プランを見る →'}</a>
    </div>

    <script>
        function copyOnomato() {
            const copyText = document.getElementById("copy-target").innerText;
            navigator.clipboard.writeText(copyText).then(() => {
                const toast = document.createElement("div");
                toast.className = "toast-notification";
                toast.innerHTML = \`✨ <span>\${'${isEn}' === 'true' ? 'Copied successfully!' : 'クリップボードにコピーしました！'}</span>\`;
                document.body.appendChild(toast);
                
                setTimeout(() => toast.classList.add("show"), 10);
                setTimeout(() => {
                    toast.classList.remove("show");
                    setTimeout(() => toast.remove(), 400);
                }, 2200);
            }).catch(err => {
                console.error("Could not copy text: ", err);
            });
        }

        const correctAnswerIndex = ${quiz.correctIndex};
        const explanationJa = \`${quiz.explanation.replace(/`/g, '\\`').replace(/\${/g, '\\${')}\`;
        const explanationEn = \`${quiz.explanationEn.replace(/`/g, '\\`').replace(/\${/g, '\\${')}\`;
        const isLanguageEn = ${isEn};

        let hasAnswered = false;

        function checkAnswer(selectedIndex) {
            if (hasAnswered) return;
            hasAnswered = true;

            const btns = document.querySelectorAll(".quiz-option-btn");
            btns.forEach((btn, idx) => {
                btn.disabled = true;
                if (idx === correctAnswerIndex) {
                    btn.classList.add("correct");
                } else if (idx === selectedIndex) {
                    btn.classList.add("incorrect");
                }
            });

            const feedbackPanel = document.getElementById("quiz-feedback");
            const feedbackIcon = document.getElementById("feedback-icon");
            const feedbackTitle = document.getElementById("feedback-title");
            const feedbackExpl = document.getElementById("feedback-explanation");

            feedbackPanel.style.display = "block";
            feedbackExpl.innerText = isLanguageEn ? explanationEn : explanationJa;

            if (selectedIndex === correctAnswerIndex) {
                feedbackIcon.innerText = "🎉";
                feedbackTitle.innerText = isLanguageEn ? "Excellent! Correct Answer." : "大正解！すばらしい！";
                feedbackTitle.style.color = "#2ecc71";
            } else {
                feedbackIcon.innerText = "😢";
                feedbackTitle.innerText = isLanguageEn ? "Oops! Incorrect." : "残念！不正解です。";
                feedbackTitle.style.color = "#e74c3c";
            }

            // Scroll feedback into view smoothly
            setTimeout(() => {
                feedbackPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 100);
        }

        // CVR Banner Scroll Activation
        window.addEventListener('scroll', () => {
            const banner = document.getElementById('cvr-banner');
            // Show banner after scrolling 300px
            if (window.scrollY > 300) {
                banner.classList.add('show');
            } else {
                banner.classList.remove('show');
            }
        });
    </script>
</body>
</html>
`;

            fs.writeFileSync(fullOutputPath, html, 'utf8');
            totalGenerated++;
        }
    }
    console.log(`✅ Pre-rendered ${totalGenerated} Ramen dining pages.`);
    return totalGenerated;
}


generateAll().catch(err => {
    console.error(err);
    process.exit(1);
});
