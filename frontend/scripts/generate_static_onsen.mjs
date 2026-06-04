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

const ONSEN_QUIZZES = {
  "onsen-rule": {
    "question": "日本の温泉や銭湯で、湯船に入る前に必ず最初に行わなければならない最も重要なマナーはどれですか？",
    "questionEn": "What is the absolute first action you must take before stepping into a Japanese communal bath?",
    "options": [
      "洗い場でシャワーやシャンプーを使って、全身の頭と体をきれいに洗う",
      "水着に着替えてゴーグルを装着する",
      "お湯の温度を測るために温度計を沈める",
      "バスタオルを全身に巻いてそのまま入る"
    ],
    "optionsEn": [
      "Sit at the washing station and wash your body and hair thoroughly with soap first.",
      "Change into swimwear and put on swimming goggles.",
      "Submerge a thermometer to check the temperature of the water.",
      "Wrap a large bath towel around your body and jump directly inside."
    ],
    "correctIndex": 0,
    "explanation": "温泉の湯船は全員で共有する神聖な場所です。必ずお湯に入る前に、洗い場で全身を洗って綺麗にしてから入るのが絶対の大前提マナーです。",
    "explanationEn": "Communal baths are shared zones. Worshippers must always sit at the washing stalls and scrub themselves clean before soaking in the pure water."
  },
  "onsen-towel": {
    "question": "体を拭くための小タオル（手ぬぐい）の温泉での正しい取り扱いはどれですか？",
    "questionEn": "What is the correct way to handle your hand towel while soaking in an onsen?",
    "options": [
      "湯船のお湯には絶対に入れず、頭の上に乗せるか、浴槽のフチの岩に置く",
      "湯船の中でタオルを絞って、顔にかけながら浸かる",
      "湯船の中でタオルを大きく振り回してお湯を冷ます",
      "他の人の顔をタオルで拭いてあげる"
    ],
    "optionsEn": [
      "Never let it touch the water; place it on top of your head or on the dry stone ledge.",
      "Squeeze the soapy towel inside the bathwater and place it over your face.",
      "Wring and wave the wet towel vigorously inside the water to cool it down.",
      "Use the wet towel to wipe the faces of other strangers around you."
    ],
    "correctIndex": 0,
    "explanation": "小タオルをお湯に入れると、石鹸成分や繊維がお湯に混ざって汚れてしまうため、お湯に浸けるのは絶対NGです。頭の上に乗せるのが日本の定番スタイルです。",
    "explanationEn": "Even clean towels are considered external contaminants. Balance it on your head or leave it on the stone ledge to prevent fibers from dissolving."
  },
  "onsen-hair": {
    "question": "長い髪の毛を持った人が温泉に入る際の、正しいエチケットはどれですか？",
    "questionEn": "What is the correct etiquette for bathers with long hair at an onsen?",
    "options": [
      "お湯に髪がつかないように、ゴムやピンで高い位置にしっかりと結び上げる",
      "髪の毛をお湯に浸して、シャンプーの残りを洗い流す",
      "お湯の中で長い髪を激しく振り回して周囲の人を脅かす",
      "髪の毛をすべて抜いてから入る"
    ],
    "optionsEn": [
      "Tie it up securely with a hair band or clip to prevent it from touching the water.",
      "Submerge your hair in the bathwater to rinse off remaining shampoo bubbles.",
      "Whip your long hair around in the water to startle nearby guests.",
      "Shave off all your hair completely before entering the bathhouse."
    ],
    "correctIndex": 0,
    "explanation": "お湯の中に髪の毛が浮遊するのは非常に不衛生で嫌がられます。ショートヘア以外の髪の長い人は、ゴム等で髪を高い位置にまとめるのが絶対ルールです。",
    "explanationEn": "Hair floating in shared bathwater is highly unhygienic. Keep it tied up in a bun or wear a shower cap to respect other guests."
  },
  "onsen-tattoo": {
    "question": "タトゥー（刺青）が入っている人が日本の温泉を楽しむための、最もスマートなハックはどれですか？",
    "questionEn": "What is the smartest hack for travellers with tattoos to enjoy Japanese hot springs?",
    "options": [
      "耐水性のカバーシールで覆い隠すか、個室の『貸切家族風呂』を予約する",
      "タトゥーがないフリをして、堂々と大浴場に突入する",
      "タトゥーの上に油性マジックでアンパンマンの絵を描いてごまかす",
      "タトゥーを完全に剥がす手術を入浴の10分前に行う"
    ],
    "optionsEn": [
      "Use skin-colored waterproof patches to cover them, or book a private rentable bath (Kashikiri).",
      "Pretend you do not have ink and dash straight into the crowded public bath.",
      "Scribble cartoon characters over your tattoos with markers to disguise them.",
      "Perform a surgical skin removal 10 minutes prior to dipping."
    ],
    "correctIndex": 0,
    "explanation": "日本の多くの大浴場はタトゥー禁止です。小さなタトゥーならドラッグストア等のカバーシールで隠し、大きい場合はプライベートな「貸切風呂（家族風呂）」を予約するのが最も安全な解決法です。",
    "explanationEn": "Standard public baths ban ink due to historical mob associations. Cover small pieces with skin-toned tape, or book private family tubs."
  },
  "sento-culture": {
    "question": "温泉（自然湧出）と銭湯（共同浴場）の、決定的な違いは何ですか？",
    "questionEn": "What is the primary difference between an Onsen and a Sento?",
    "options": [
      "温泉は地中から湧き出た天然の温泉水であり、銭湯は主に街中の人工の温水である",
      "温泉は必ず屋外にしかなく、銭湯は室内でしかお湯に入れない",
      "温泉ではシャンプーが禁止されており、銭湯ではお湯を飲むことが許されている",
      "温泉は男性専用であり、銭湯は女性専用である"
    ],
    "optionsEn": [
      "Onsen uses natural volcanic spring water; Sento uses artificially heated city tap water.",
      "Onsen is strictly outdoors; Sento only exists inside dark indoor rooms.",
      "Onsen forbids shampoo usage; Sento encourages drinking the bathwater.",
      "Onsen is strictly for gentlemen; Sento is strictly for ladies."
    ],
    "correctIndex": 0,
    "explanation": "温泉（Onsen）は成分を含んだ大自然の恵みですが、銭湯（Sento）は街中の住民のために人工の水を沸かしたコミュニティ浴場です。銭湯は富士山のペンキ壁画などが名物です。",
    "explanationEn": "Onsens tap mineral-rich volcanic underground aquifers. Sentos are local bathhouses using heated regular tap water, beloved by neighborhood locals."
  },
  "onsen-milk": {
    "question": "お風呂上がりに脱衣所で牛乳を一気に飲む際、昭和から続く『正しい日本のポーズ』とされるのはどれですか？",
    "questionEn": "Which is the classic retro Japanese pose when chugging milk after a hot bath?",
    "options": [
      "片手を腰（骨盤）に当てて、上を向きながら一気に飲み干す",
      "四つん這いになり、犬のようにお皿から直接飲む",
      "目を閉じて、逆立ちをしながらストローで吸い上げる",
      "牛乳瓶を地面に叩きつけて割ってから、床のミルクを舐める"
    ],
    "optionsEn": [
      "Stand tall, place one hand firmly on your hip, tilt your head back, and chug.",
      "Get on all fours and lap the milk directly from a saucer like a puppy.",
      "Perform a headstand with closed eyes and draw it through a straw.",
      "Smash the glass bottle onto the floor and lick the milk off the tiles."
    ],
    "correctIndex": 0,
    "explanation": "お風呂上がりに「片手を腰に当てて、瓶のコーヒー牛乳やフルーツ牛乳を上を向いて飲む」のは、昭和の銭湯から続く、日本人共通の最高に粋なスタイルです。",
    "explanationEn": "Placing one hand on your hip and tilting your head back to chug cold coffee/fruit milk is the legendary, universally loved Sento posture."
  },
  "kakenyu": {
    "question": "浴槽に入る直前に、体に急にお湯をかけて慣らす『かけ湯』の正しいやり方はどれですか？",
    "questionEn": "What is the correct way to perform 'Kakenyu' right before stepping into the hot spring?",
    "options": [
      "桶でお湯をすくい、心臓から遠い足先から肩の順に数回かける",
      "冷たい水を一気に頭から浴びて、氷のように体を冷やす",
      "お湯を口にいっぱい含んで、周囲の人に噴水のように吹きかける",
      "かけ湯の石の鉢の中に直接入り込んで浸かる"
    ],
    "optionsEn": [
      "Scoop hot water with a basin and splash it starting from your toes up to your shoulders.",
      "Pour a bucket of freezing ice water directly over your head to chill down.",
      "Fill your mouth with the water and spray it like a fountain at other bathers.",
      "Climb directly into the small Kakenyu stone basin and sit inside."
    ],
    "correctIndex": 0,
    "explanation": "「かけ湯」は、汚れの最終カットと、お湯の温度に心臓を慣らす健康上のステップです。足先など、心臓から遠い順に優しくかけるのが正しい作法です。",
    "explanationEn": "Splashing starting from your extremities (toes, legs) works your body's circulation up to the hot temperature, avoiding sudden shocks."
  },
  "yukata-rule": {
    "question": "旅館やホテルで提供される『浴衣（ゆかた）』を着る際、絶対に守らなければならない合わせ方のルールはどれですか？",
    "questionEn": "What is the absolute golden rule when wrapping a 'Yukata' robe around your body?",
    "options": [
      "左側の生地が上になるように重ねる（左前）",
      "右側の生地が上になるように重ねる（右前）",
      "前を重ねず、完全に開いた状態ではだけさせて歩く",
      "浴衣を逆さまにして、足から頭を通して着る"
    ],
    "optionsEn": [
      "Wrap the left side of the fabric over the right side (Left over Right).",
      "Wrap the right side of the fabric over the left side (Right over Left).",
      "Keep the front completely open and let it drift behind you.",
      "Wear the yukata upside down by inserting your feet through the neck opening."
    ],
    "correctIndex": 0,
    "explanation": "浴衣は「左前（左の衿が上）」が絶対ルールです。逆の「右前（右の衿が上）」にすると「亡くなった人（死者）の着付け」になってしまうため、深刻なタブーです。",
    "explanationEn": "'Left over Right' is for the living. Wrapping the right side over the left is reserved strictly for corpses at Shinto/Buddhist funerals."
  },
  "dry-body": {
    "question": "お風呂から上がり、脱衣所（Locker Room）に戻るドアの手前で行うべき重要なマナーはどれですか？",
    "questionEn": "What must you do right before stepping past the glass door back into the locker room?",
    "options": [
      "浴室の中で、持っている小タオルを絞って全身の水滴をしっかりと拭き取る",
      "濡れた体のまま全力で脱衣所に走り込み、スライディングをする",
      "濡れた髪を激しく振り回して、脱衣所の壁を濡らす",
      "脱衣所の扇風機に向かって、濡れた体を押し当てる"
    ],
    "optionsEn": [
      "Use your wrung-out hand towel to dry off your body thoroughly while still inside the wet area.",
      "Sprint directly out onto the changing room mats while dripping wet and do a slide.",
      "Whip your soaking wet hair around to coat the changing room walls with water.",
      "Press your dripping wet body directly against the public electric fans."
    ],
    "correctIndex": 0,
    "explanation": "脱衣所の床を濡らすのは深刻なマナー違反です。浴室の出口の手前で立ち止まり、持っているタオルを硬く絞って水気をしっかり拭き取ってから脱衣所に出ます。",
    "explanationEn": "Locker rooms are shared dry spaces. Stepping out soaking wet turns mats soggy and slippery. Pre-wipe your skin in the wet zone first."
  },
  "onsen-drink": {
    "question": "お酒（アルコール）を大量に飲んだ後の入浴が、厳しく禁止されている最大の理由はどれですか？",
    "questionEn": "Why is soaking in hot onsen waters strictly banned after drinking alcohol?",
    "options": [
      "急激な血圧変動により脳貧血や心臓発作を引き起こし、溺死する危険が非常に高いため",
      "酔っ払って大声で歌うと、温泉の妖精が怒って消えてしまうため",
      "お酒の匂いでお湯の温泉成分がすべて中和されて真水に戻ってしまうため",
      "温泉に酔っ払いが入ると、お湯がビールに変化して法律違反になるため"
    ],
    "optionsEn": [
      "It causes severe blood pressure fluctuations, leading to heart attacks or drowning.",
      "If you sing while drunk, the spring spirits will get angry and disappear.",
      "The smell of alcohol neutralizes the volcanic minerals and turns the spring into plain water.",
      "Drunk bathers chemically convert the thermal water into beer, violating alcohol tax laws."
    ],
    "correctIndex": 0,
    "explanation": "飲酒後の入浴は極めて危険です。アルコールと熱いお湯の相乗効果で急激な低血圧や不整脈を誘発し、命に関わる事故に繋がるため、完全な禁忌とされています。",
    "explanationEn": "Soaking after drinking alcohol dilates blood vessels excessively, causing sudden fainting, cardiac arrest, or fatal drowning accidents."
  },
  "rotenburo": {
    "question": "天井がなく大自然に囲まれた屋外で入浴する、人気の温泉タイプを何と呼びますか？",
    "questionEn": "What is the famous outdoor natural hot spring surrounded by nature called?",
    "options": [
      "露天風呂（ろてんぶろ）",
      "五右衛門風呂（ごえもんぶろ）",
      "電気風呂（でんきぶろ）",
      "サウナ風呂（さうなぶろ）"
    ],
    "optionsEn": [
      "Rotenburo (Outdoor/Open-air bath).",
      "Goemonburo (Iron kettle bath).",
      "Denkiburo (Electric pulse bath).",
      "Saunaburo (Sauna bath)."
    ],
    "correctIndex": 0,
    "explanation": "「露天風呂（Rotenburo）」は、外の爽快な風や景色（雪、紅葉、星空）を楽しみながら、体はお湯でポカポカ温まる、日本の温泉の醍醐味です。",
    "explanationEn": "Rotenburo refers to outdoor open-air baths. The contrast of cool outdoor air on your face and hot mineral water on your body is heavenly."
  },
  "omiyage-onsen": {
    "question": "温泉地のお土産として大人気の、自宅のお風呂で温泉の効能を楽しめる粉末を何と呼びますか？",
    "questionEn": "What is the popular volcanic mineral bath powder sold as an onsen souvenir called?",
    "options": [
      "湯の華（ゆのはな）/ 入浴剤（にゅうよくざい）",
      "葛湯（くずゆ）/ 飲む温泉",
      "味の素（あじのもと）/ うま味粉末",
      "洗濯用洗剤（せんたくようせんざい）"
    ],
    "optionsEn": [
      "Yunohana / Nyuyokuzai (Onsen mineral crystals / Bath salts).",
      "Kuzuyu / Drinking spring powder.",
      "Ajinomoto / MSG Umami powder.",
      "Sentaku-yo Senzai (Laundry detergent powder)."
    ],
    "correctIndex": 0,
    "explanation": "「湯の華（Yunohana）」は天然の温泉成分が結晶化したもので、家庭のお風呂に入れるだけで本格的な温泉の香りと成分（乳白色など）を再現できます。",
    "explanationEn": "Yunohana is solidified mineral deposits harvested directly from volcanic hot springs, letting you enjoy onsen benefits back in your home."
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
    console.log('♨️ Starting Onsen & Sento Etiquette SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_onsen.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Onsen data file at src/data/seo_vocab_onsen.js');
        return 0;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_ONSEN;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#e67e22'; // Onsen Orange default

        const quiz = ONSEN_QUIZZES[slug] || {
            question: "温泉の正しい入り方は？",
            questionEn: "What is the correct way to bathe in an onsen?",
            options: ["体を洗ってから入る", "タオルをお湯に入れる", "騒ぐ", "服を着たまま入る"],
            optionsEn: ["Wash body first", "Put towel in water", "Shout loud", "Wear clothes inside"],
            correctIndex: 0,
            explanation: "温泉に入る前は洗い場で体を完全に洗い、タオルをお湯につけないのが正しいマナーです。",
            explanationEn: "Always wash your body beforehand and keep your towel completely out of the shared bathwater."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `温泉・銭湯の正しい入り方マナー「${wordRaw}」の意味と実用英会話例文 | ${nameRaw} | Eagle Online`,
                description: `日本の温泉、銭湯、旅館での「${wordRaw}」の正しい作法、タオルの扱い、タトゥー対策、スマートなマナー会話例文を徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Onsen & Sento Bath Etiquette "${wordRaw}" Meaning, Hacks & Phrases | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese hot spring custom "${wordRaw}". Copy to clipboard, detailed English explanation, tattoo covers, and natural conversation examples for traditional Ryokan and Sento.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/ryokan/${slug}${lang.suffix}.html`; // Map to ryokan folder
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the Japanese onsen custom "${wordRaw}"?` : `温泉入浴マナー「${wordRaw}」の意味は何ですか？`,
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
                "name": `Japanese Onsen & Sento Etiquette: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Practical Japanese Bathing Culture",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japan Onsen Manners, Sento Rules & Tattoo Hacks" : "温泉や銭湯の正しい入浴の作法・体を洗う順番・タトゥー隠しシールの使い方",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/ryokan/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/ryokan/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/ryokan/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/ryokan/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/ryokan/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #2c1a0e 0%, #040201 100%);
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
            text-shadow: 0 0 25px rgba(230, 126, 34, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #1e0903 100%);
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
            background: linear-gradient(135deg, ${color} 0%, #1e0903 100%);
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
            ♨️ ${isEn ? `Bath Guide / ${item.category}` : `温泉・銭湯マナー / ${item.category}`}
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Bathing Quiz' : '1問限定！温泉・銭湯クイズ'}</h2>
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

    console.log(`✅ Pre-rendered ${totalGenerated} Onsen & Sento Etiquette SEO pages successfully!`);
    return totalGenerated;
}


generateAll().catch(err => {
    console.error(err);
    process.exit(1);
});
