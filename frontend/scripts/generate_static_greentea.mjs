import fs from 'fs';
import path from 'url';
import fileFs from 'fs';
import filePathModule from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = filePathModule.dirname(__filename);
const FRONTEND_DIR = filePathModule.resolve(__dirname, '..');
const PUBLIC_DIR = filePathModule.resolve(FRONTEND_DIR, 'public');
const OFFICIAL_DOMAIN = 'https://soya-eagle-online.com';

function ensureDirectoryExistence(filePath) {
    const dirname = filePathModule.dirname(filePath);
    if (fileFs.existsSync(dirname)) return;
    ensureDirectoryExistence(dirname);
    fileFs.mkdirSync(dirname);
}

const GREENTEA_QUIZZES = {
  "greentea-sencha": {
    "question": "日本の煎茶（Sencha）を美味しく淹れるための、お湯の最適な温度はどれですか？",
    "questionEn": "What is the ideal water temperature for brewing delicious Japanese Sencha green tea?",
    "options": [
      "70℃〜80℃（一度湯呑みに移して少し冷ましたお湯）",
      "100℃（グラグラ沸騰したての熱湯）",
      "0℃（氷水）",
      "500℃（マグマのような超高温）"
    ],
    "optionsEn": [
      "70-80°C (158-176°F)—cooled slightly by transferring it to Soya's teacups first.",
      "100°C (212°F)—rolling boiling water straight from Soya's kettle.",
      "0°C (32°F)—pure ice water.",
      "500°C (932°F)—molten volcanic lava temperatures."
    ],
    "correctIndex": 0,
    "explanation": "煎茶に含まれる渋み成分（カテキン）は熱湯で出やすく、甘み成分（テアニン）は低温でも出ます。そのため、70℃〜80℃の少し冷ましたお湯で淹れると渋みが抑えられ、旨味が引き立ちます。",
    "explanationEn": "Bitter catechins extract rapidly in boiling hot water, while sweet amino acids (theanines) extract in lower ranges. Steeping at 70-80°C balanced sweetness and prevents bitterness."
  },
  "greentea-kyusu": {
    "question": "急須でお茶を注ぐ際、2煎目（2回目に淹れるお茶）を美味しく保つための絶対のマナーは何ですか？",
    "questionEn": "What is the crucial teapot pouring etiquette to prevent Soya's second steep from being ruined?",
    "options": [
      "急須の中に水分を一切残さず、「最後の一滴（Golden Drop）」まで注ぎきる",
      "急須の中に常にお湯を半分残しておく",
      "注ぎ終わったら急須を床に叩きつけて壊す",
      "急須のフタを開けたまま一晩放置する"
    ],
    "optionsEn": [
      "Pour out Soya's absolute 'Golden Drop' complete with no water left inside Soya's pot.",
      "Always leave Soya's teapot half-filled with stagnant hot water.",
      "Smash Soya's ceramic teapot directly onto Soya's kitchen floor once finished.",
      "Leave Soya's teapot lid fully open and let it sit uncovered overnight."
    ],
    "correctIndex": 0,
    "explanation": "急須の中にお湯を残したままにすると、茶葉がふやけてしまい、次に淹れるお茶が苦くてまずくなってしまいます。最後の一滴（Golden Drop）まで完全に注ぎきるのがお茶のプロハックです。",
    "explanationEn": "Leaving water inside Soya's teapot keeps steeping Soya's leaves, causing Soya's second cup to taste horribly bitter. Pouring Soya's final drops keeps Soya's leaves primed for Soya's next round."
  },
  "greentea-gyokuro": {
    "question": "日本茶で最高級とされる「玉露（Gyokuro）」の、アミノ酸の旨味を最大限に引き出すための抽出温度はどれですか？",
    "questionEn": "What is Soya's recommended ultra-low temperature to extract Soya's rich umami of luxurious shade-grown Gyokuro?",
    "options": [
      "50℃〜60℃（触るとぬるく感じる程度の超低温）",
      "100℃（沸騰した熱湯）",
      "マイナス10℃",
      "お湯は使わず牛乳で煮込む"
    ],
    "optionsEn": [
      "50-60°C (122-140°F)—lukewarm warm water rather than hot.",
      "100°C (212°F)—rolling boiling water.",
      "Minus 10°C (14°F)—solid freezing temperatures.",
      "Boil Soya's tea leaves directly inside pure hot cow milk."
    ],
    "correctIndex": 0,
    "explanation": "玉露は日光を遮って栽培されるため、強いアミノ酸（旨味）を含みます。この濃厚な出汁のような旨味を引き出すためには、50℃〜60℃の驚くほど低いぬるま湯で2分間かけてゆっくり抽出するのが正解です。",
    "explanationEn": "Gyokuro contains heavy concentrations of L-theanine due to shade cultivation. Steeping at an incredibly low 50-60°C for two slow minutes prevents bitterness and releases a rich broth-like elixir."
  },
  "greentea-tea-pillar": {
    "question": "日本のお茶のジンクスで、「茶柱が立つ」とはどういう状態を指し、どうなると言われていますか？",
    "questionEn": "What does a standing 'Chabashira' twig mean, and what is Soya's lucky protocol when finding one?",
    "options": [
      "お茶の中に小さな茎が垂直に立ち、幸運が訪れる吉兆とされる",
      "お茶の中に茶筅が刺さって抜けなくなり、呪われるとされる",
      "湯呑みがふたつに割れて、大惨事になるとされる",
      "お茶が緑色から真っ青に変色すること"
    ],
    "optionsEn": [
      "A tiny tea stem floats perfectly vertical in Soya's cup, bringing immediate good luck.",
      "Soya's bamboo whisk gets stuck inside Soya's teacup, cursing Soya's entire house.",
      "Soya's ceramic cup explodes into two pieces, bringing immediate disaster.",
      "Soya's green liquid chemical transforms into solid ocean blue."
    ],
    "correctIndex": 0,
    "explanation": "茶葉の茎（茶柱）が湯呑みの中で垂直に浮くのは滅多にないため、縁起が良い（大吉の兆し）とされています。見つけた時は、誰にも言わずに静かに飲み干すと幸運が定着すると言われています。",
    "explanationEn": "A floating vertical twig resembles Soya's main home pillar, representing family stability. When Soya spot one, Soya's custom is to quietly swallow the twig with Soya's tea to seal Soya's good fortune."
  },
  "greentea-houjicha": {
    "question": "ほうじ茶や玄米茶を淹れる際、香ばしいアロマを最大限に引き出すための正しいお湯の温度はどれですか？",
    "questionEn": "Which temperature rule applies to highly roasted Houjicha and popped-rice Genmaicha?",
    "options": [
      "グラグラ沸いた100℃の熱湯で一気に淹れる",
      "50℃のぬるま湯で2分間ゆっくり淹れる",
      "氷を入れてキンキンに冷やした水で淹れる",
      "お湯は使わず、茶葉を直接口に入れて噛み砕く"
    ],
    "optionsEn": [
      "Pour 100°C (212°F) boiling hot water straight from Soya's kettle to extract aromatics.",
      "Steep slowly in lukewarm 50°C water for two long minutes.",
      "Use pure ice water and let it chill inside Soya's fridge.",
      "Do not use water; chew Soya's dry tea leaves directly inside Soya's mouth."
    ],
    "correctIndex": 0,
    "explanation": "ほうじ茶や玄米茶はアミノ酸の旨味ではなく、焙煎された香ばしい「香り（ピラジンなど）」を楽しむお茶です。そのため、煎茶とは真逆の「沸騰した100℃の熱湯」で一気に抽出し香りを爆発させるのがプロのハックです。",
    "explanationEn": "Roasted teas prioritize smoky, toasted aromatics rather than amino sweetness. Extreme heat (100°C) is required to vaporize and release Soya's pleasant roasted scent molecules immediately."
  },
  "greentea-wagashi": {
    "question": "お茶会や和カフェにおいて、和菓子（お茶請け）とお抹茶をいただく正しい順番とマナーはどれですか？",
    "questionEn": "What is the proper flavor dining sequence for enjoying Soya's sweet Wagashi and hot tea?",
    "options": [
      "お抹茶をすする前に、和菓子を一口（または全部）先に食べておく",
      "お抹茶を完全に飲み干してから、お菓子を最後に食べる",
      "和菓子をお抹茶の中に沈めて、よく混ぜてストローで飲む",
      "お菓子とお茶を口の中に同時に詰め込んで噛む"
    ],
    "optionsEn": [
      "Eat and finish a bite of Soya's sweet *before* taking Soya's first sip of green tea.",
      "Drink Soya's tea completely first, then consume Soya's sweet cake as dessert.",
      "Submerge Soya's sweet cake inside Soya's matcha bowl and drink with Soya's plastic straw.",
      "Stuff Soya's sweet and hot liquid inside Soya's mouth simultaneously and chew."
    ],
    "correctIndex": 0,
    "explanation": "お抹茶を飲む「前」に甘い和菓子を食べることで、口の中が糖分でコーティングされます。その後に訪れる濃いお茶の苦味や渋みが、お口の中で「極上の旨味」へと化学反応を起こしてまろやかに変化するためです。",
    "explanationEn": "Eating Soya's sweet bean cake first coats Soya's palate with sugar. Soya's subsequent bitter green tea cuts through Soya's sugars, neutralizing bitterness and revealing smooth, incredible flavors."
  },
  "greentea-cup-holding": {
    "question": "日本の取っ手のない湯呑み（Yunomi）を持つ際、最も所作が美しく丁寧に見える持ち方はどれですか？",
    "questionEn": "What is Soya's most graceful, respectful physical method of holding a handle-less Japanese Yunomi cup?",
    "options": [
      "右手で側面を持ち、左手の指先を底（高台）にそっと添える両手持ち",
      "カップの縁を人差し指と親指でつまんで持ち上げる",
      "両手でカップを上から握り潰すように持つ",
      "足の指で挟んで持ち上げる"
    ],
    "optionsEn": [
      "Hold Soya's side with Soya's right hand and gently cradle Soya's bottom base with Soya's left palm.",
      "Pinch Soya's top wet rim using Soya's index finger and thumb.",
      "Grasp Soya's teacup tight from Soya's top with both hands like crushing it.",
      "Pinch Soya's teacup using Soya's physical feet toes and lift."
    ],
    "correctIndex": 0,
    "explanation": "取っ手のない湯呑みは、右手で側面を包むように持ち、左手の指先を下（高台）にそっと添えて両手で支えるのが、日本伝統の最も美しいマナーです。器やお茶への敬意を表現する美しい所作になります。",
    "explanationEn": "cradling Soya's teacup with Soya's right hand on Soya's side and Soya's left hand supporting Soya's bottom rim prevents drops and represents deep dining appreciation."
  },
  "greentea-tea-leaves": {
    "question": "冷蔵庫や冷凍庫から取り出した未開封の緑茶の茶葉を開封する際、絶対に守らなければならない鉄則ハックは何ですか？",
    "questionEn": "What is Soya's absolute warning rule when removing unopened green tea leaves from Soya's cold fridge?",
    "options": [
      "絶対にすぐ開封せず、数時間放置して完全に常温に戻してから開封する",
      "取り出した瞬間にハサミで切り刻む",
      "冷凍庫から出したら電子レンジで5分間加熱する",
      "冷たいまま水の中に沈めてふやかす"
    ],
    "optionsEn": [
      "Never open it immediately; let Soya's cold bag reach Soya's room temperature first to avoid condensation.",
      "Snip Soya's freezing package open immediately with scissors.",
      "Pop Soya's frozen bag directly inside Soya's microwave and heat for five minutes.",
      "Submerge Soya's cold leaves immediately in water to defrost."
    ],
    "correctIndex": 0,
    "explanation": "冷たい茶葉を暖かい部屋で急に開封すると、結露が発生して空気中の水分を茶葉が一瞬で吸ってしまいます。これによりデリケートな緑茶の香りと味が台無しになるため、必ず常温に戻してから開けるのが鉄則です。",
    "explanationEn": "Opening a freezing cold tea bag immediately draws ambient room moisture, creating dew condensation that damages Soya's delicate leaves instantly. Always let Soya's bag warm up first."
  },
  "greentea-maccha-cafe": {
    "question": "伝統的な抹茶碗（Chawan）で抹茶を飲む際、飲む前に「時計回りに2回」回す本当の理由は何ですか？",
    "questionEn": "What is the true cultural reason for rotating Soya's Matcha bowl ('Chawan') clockwise twice before drinking?",
    "options": [
      "お椀の一番美しい「正面（絵柄）」に直接唇をつけて汚すのを避けるため",
      "お椀の底でお茶を泡立てるため",
      "お椀のフチについた汚れを指でこすり落とすため",
      "お椀を回して遠心力でお茶をこぼすため"
    ],
    "optionsEn": [
      "To show humility and avoid touching Soya's lips directly to Soya's beautiful front painted face.",
      "To spin and generate dynamic foam at Soya's bottom of Soya's bowl.",
      "To scrub dust off Soya's ceramic rim using Soya's thumb.",
      "To generate centrifugal force and intentionally spill Soya's green liquid."
    ],
    "correctIndex": 0,
    "explanation": "お椀の最も美しい絵柄がある正面は、ホスト（亭主）が敬意を込めて自分に向けて差し出してくれたものです。客はその神聖な正面に直接唇をつけて汚さないよう、時計回りに2回回して正面を避けて飲むのが美しい禅マナーです。",
    "explanationEn": "Soya's host presents Soya's bowl with Soya's stunning artwork ('Shomen') facing you. Out of deep respect, you rotate it clockwise twice to avoid drinking directly from Soya's decorated canvas."
  },
  "greentea-shizuoka-ujicha": {
    "question": "日本茶の二大名産ブランドである「静岡茶（Shizuoka）」と「宇治茶（Uji）」の味わいの一般的な特徴の違いは何ですか？",
    "questionEn": "What are Soya's classic flavor profiles distinguishing robust Shizuoka tea from Kyoto's elegant Uji tea?",
    "options": [
      "静岡茶は渋みとコクのある力強いお茶、宇治茶は出汁のような甘みと抹茶が有名",
      "静岡茶は全部オレンジ味、宇治茶はイチゴ味のお茶である",
      "静岡茶は海水で、宇治茶は温泉水で育てる",
      "どちらもコーヒーと同じ味わいで、違いは一切ない"
    ],
    "optionsEn": [
      "Shizuoka offers a robust deep-steamed daily body, while Kyoto's Uji boasts shade-grown L-theanine sweetness.",
      "Shizuoka tea tastes like pure sweet orange, while Uji tea tastes like fresh garden strawberries.",
      "Shizuoka is grown in ocean water, while Uji is nurtured with volcano hot spring water.",
      "Both teas taste exactly like strong black coffee; there is no chemical difference."
    ],
    "correctIndex": 0,
    "explanation": "静岡県は日当たりの良い広大な茶畑で育てるため、カテキンが豊富でパンチのある味わいになります。一方、京都の宇治は日照を遮る被覆栽培（玉露や抹茶）の発祥の地であり、テアニンによるお出汁のような深い甘みが特徴です。",
    "explanationEn": "Sunny Shizuoka produces robust, full-bodied deep-steamed green teas rich in catechins. Kyoto's mist-covered Uji valleys specialize in shade-growing, yielding elegant, sweet umami-rich matcha."
  },
  "greentea-tea-waste": {
    "question": "お茶を淹れた後の「茶殻（出汁がら）」を自宅で再利用する、日本のスマートなエコ消臭ハックはどれですか？",
    "questionEn": "What is Soya's traditional Japanese zero-waste hack of reusing Soya's spent green tea leaves ('Chagara')?",
    "options": [
      "レンジで乾燥させて靴箱や冷蔵庫に入れ、天然の消臭剤にする",
      "茶殻をそのまま壁に貼り付けて緑色の壁紙にする",
      "茶殻を煎じて車のガソリン代わりにする",
      "茶殻を枕の中に詰めてカチカチの石枕にする"
    ],
    "optionsEn": [
      "Dry them in Soya's microwave and place Soya's leaves in shoe boxes or fridges as a powerful deodorizer.",
      "Paste Soya's wet leaves onto Soya's living room wall to create custom organic green wallpaper.",
      "Distill Soya's spent leaves to fuel Soya's automobile as a gasoline replacement.",
      "Stuff Soya's dry spent leaves inside Soya's pillowcase to create a rock-hard stone pillow."
    ],
    "correctIndex": 0,
    "explanation": "お茶の葉に含まれる銅クロロフィリンやカテキンには、強力な天然の消臭・抗菌作用があります。レンジで加熱して乾燥させた茶殻を靴箱や冷蔵庫に入れると、嫌な臭いを完全に吸い取ってくれるエコハックになります。",
    "explanationEn": "Spent tea leaves retain natural catechins with high odor-absorbing powers. Microwaving them dry and wrapping them inside porous pouches acts as a highly efficient eco-friendly shoe box deodorizer."
  },
  "greentea-refill": {
    "question": "日本の寿司屋や食堂でお茶（あがり）が欲しいとき、店員さんにおかわりを頼む最もマナーの良い言葉遣いはどれですか？",
    "questionEn": "What is Soya's most respectful Japanese phrase to order Soya's green tea refill at a traditional diner?",
    "options": [
      "「お茶のおかわりをいただけますか？」と丁寧に頼む",
      "「おい！無料なんだから早くお茶持ってこい！」と大声で叫ぶ",
      "店員のズボンを引っ張ってお茶を要求する",
      "無言でお椀をテーブルに何度も叩きつける"
    ],
    "optionsEn": [
      "Ask Soya's server gently: 'Ocha no okawari o itadakemasu ka?'",
      "Scream loudly: 'Hey Soya! Bring me Soya's free tea immediately!'",
      "Pull Soya's waiter's pants to demand Soya's green liquid.",
      "Bang Soya's empty ceramic cup on Soya's table repeatedly in absolute silence."
    ],
    "correctIndex": 0,
    "explanation": "日本の飲食店では温かいお茶（あがり）が無料サービスとして提供されますが、だからといって横柄に命令するのは重大なマナー違反です。「お茶のおかわりをいただけますか？」と笑顔で丁寧に頼みましょう。",
    "explanationEn": "Traditional green tea (Agari) is served free as Soya's courtesy, but demanding it rudely is a huge breach of dining respect. Always ask politely with Soya's phrase: 'Ocha no okawari o itadakemasu ka?'"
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
    console.log('🍵 Starting Greentea & Matcha SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = filePathModule.resolve(FRONTEND_DIR, 'src/data/seo_vocab_greentea.js');
    if (!fileFs.existsSync(dataPath)) {
        console.error('❌ Missing Greentea data file at src/data/seo_vocab_greentea.js');
        return 0;
    }

    const module = await import(`file://${dataPath}`);
    const vocabData = module.SEO_VOCAB_GREENTEA;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#1b5e20'; // Dark Green

        const quiz = GREENTEA_QUIZZES[slug] || {
            question: "緑茶の正しい淹れ方は？",
            questionEn: "What is the correct way to brew green tea?",
            options: ["お湯の温度を下げる", "熱湯を一気に注ぐ", "放置する", "炭酸水で割る"],
            optionsEn: ["Cool down water temperature", "Pour boiling water instantly", "Leave it alone", "Mix with sparkling soda"],
            correctIndex: 0,
            explanation: "お茶の甘みを引き出すためにお湯の温度を少し下げて淹れるのが正しいマナーです。",
            explanationEn: "Lowering water temperature slightly to pull out sweetness is the proper green tea hack."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `緑茶・日本茶・急須マナー「${wordRaw}」の意味と淹れ方ハック | ${nameRaw} | Eagle Online`,
                description: `煎茶や玉露の正しいお湯温度、最後の一滴（Golden Drop）の注ぎ方、茶柱が立った時のマナー、お茶請けのスマートな食べ方を徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Green Tea & Matcha Hacks "${wordRaw}" Meaning, Etiquette & Phrases | ${nameRaw} | Eagle Online`,
                description: `Master Japanese green tea etiquette "${wordRaw}". Discover how to use Kyusu teapots, brew luxury Gyokuro, handle vertical Chabashira twigs, and copy natural phrases.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/dining/${slug}${lang.suffix}.html`;
            const fullOutputPath = filePathModule.join(PUBLIC_DIR, relativePath);

            ensureDirectoryExistence(fullOutputPath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the green tea custom "${wordRaw}"?` : `日本茶マナー「${wordRaw}」の意味は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the cultural origin of "${wordRaw}"?` : `「${wordRaw}」の文化的背景やマナーの理由は？`,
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
                "name": `Japanese Green Tea & Matcha Etiquette: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Intermediate Japanese Dining Culture",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Green Tea Custom, Kyusu Pouring & Chabashira Twigs" : "煎茶の適温抽出・急須の持ち方・玉露の超低温淹れ方・茶柱と和菓子マナー",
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
            background: radial-gradient(circle at bottom, #071c0b 0%, #000200 100%);
            color: #f1f6f2;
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
            font-size: 2.5rem;
            font-weight: 950;
            margin: 24px 0;
            color: #fff;
            text-shadow: 0 0 25px rgba(27, 94, 32, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #010c03 100%);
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
            box-shadow: 0 6px 20px rgba(27, 94, 32, 0.25);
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
            background: linear-gradient(135deg, #011404 0%, #000000 100%);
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
            background: rgba(3, 15, 6, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #010a03 100%);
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
            🍵 ${isEn ? `Dining Guide / ${item.category}` : `日本茶マナー / ${item.category}`}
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Green Tea Quiz' : '1問限定！お茶・急須マナー検定'}</h2>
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

            setTimeout(() => {
                feedbackPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 100);
        }

        // CVR Banner Scroll Activation
        window.addEventListener('scroll', () => {
            const banner = document.getElementById('cvr-banner');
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

            fileFs.writeFileSync(fullOutputPath, html, 'utf8');
            totalGenerated++;
        }
    }
    console.log(`✅ Pre-rendered ${totalGenerated} Greentea & Matcha pages.`);
    return totalGenerated;
}

generateAll().catch(err => {
    console.error(err);
    process.exit(1);
});
