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

// 12 Bilingual High-Quality Quizzes for Otaku & Anime Pilgrimage Etiquette
const OTAKU_QUIZZES = {
  "seichijunrei": {
    "question": "アニメの舞台となった場所を訪れる「聖地巡礼」において、絶対に守らなければならない最重要ルールはどれでしょうか？",
    "questionEn": "What is the absolute, most important rule when going on an anime pilgrimage (Seichi Junrei)?",
    "options": [
      "アニメに登場する全てのシーンと同じアングルで24時間撮影し続けること",
      "聖地は生活空間であることが多いため、住民のプライバシーを守り、私有地への無断立入や無断撮影を絶対に避けること",
      "地元の道路の真ん中に立ち止まって大人数でポーズを決めること",
      "近くの商店でキャラクターグッズを無料で譲ってくれるよう要求すること"
    ],
    "optionsEn": [
      "To spend 24 hours taking photos from the exact same angles seen in the anime",
      "To respect local privacy, avoid trespassing on private property, and never take photos of locals/residences without permission",
      "To block the middle of public streets with a large group to strike anime poses",
      "To demand free character goods from nearby local shops"
    ],
    "correctIndex": 1,
    "explanation": "多くの聖地は一般の人が生活する静かな住宅街や通学路です。私有地への無断立ち入りや、住民・子供たちを無断で撮影する行為は重大な違法行為・マナー違反となります。",
    "explanationEn": "Since many holy sites are ordinary residential zones, respecting the privacy of locals is the absolute rule. Never trespass or photograph residents or schools without permission."
  },
  "comiket": {
    "question": "世界最大の同人誌即売会「コミケ（コミックマーケット）」に参加する際、参加者が持つべき正しい精神はどれでしょうか？",
    "questionEn": "What is the core spirit that all participants must embrace at Comiket?",
    "options": [
      "「お金を支払っているお客様」として、過剰なサービスを強く要求する姿勢",
      "欲しいものを手に入れるためなら、夜間に徹夜で列に並ぶことを厭わない姿勢",
      "「お客様」は一人もおらず、主催者・サークル・一般参加者全員が対等な「参加者」であるという精神",
      "気に入った作品があれば、許可なくすべてコピーしてネットに公開する精神"
    ],
    "optionsEn": [
      "Demanding extreme luxury services as a high-paying 'guest/customer'",
      "Being determined to camp out overnight on public streets to secure rare loot",
      "Embracing the spirit that there are no 'customers'—all staff, creators, and general attendees are equal 'Participants'",
      "Copying and publishing every single Doujinshi artwork online without creators' permission"
    ],
    "correctIndex": 2,
    "explanation": "コミケには商業的な「お客様」は存在せず、ボランティアスタッフ、出展サークル、一般来場者全員がイベントを成功させるための対等な「参加者」として協力し合うのが唯一無二の伝統ルールです。",
    "explanationEn": "Comiket maintains a strict peer principle: everyone is a peer 'Participant' (Sankasha) helping run the event, not a catered 'customer' (Okyakusama)."
  },
  "akihabara": {
    "question": "オタクの聖地「秋葉原」を安全かつ楽しく散策する上で、最も重要な自己防衛マナーはどれでしょうか？",
    "questionEn": "What is the most critical safety rule for enjoying your stroll in Akihabara?",
    "options": [
      "路上でティッシュを配っている人全員に話しかけて友達になる",
      "免税店での購入時にパスポートの提示を頑なに拒否する",
      "路上の高額な中古フィギュアを値札を見ずに大人買いする",
      "路上で過剰にアピールしてくる怪しいコンセプトカフェの客引き（キャッチ）や絵画販売は無視して立ち去る"
    ],
    "optionsEn": [
      "To stop and try to make friends with every single tissue distributor on the street",
      "To stubbornly refuse showing your passport at duty-free shop counters",
      "To buy expensive retro figures from the street without looking at price tags",
      "To completely ignore and walk away from suspicious street touts promoting shady cafes or high-pressure art showrooms"
    ],
    "correctIndex": 3,
    "explanation": "秋葉原の路上では、近年ボッタクリのコンセプトカフェや、高額な絵画を売りつける悪質な客引き（キャッチ）が存在します。怪しい声かけは一切無視して通り過ぎるのが基本ルールです。",
    "explanationEn": "Beware of street touts promoting shady cafes or high-pressure art sales in Akihabara. Simply ignore them and walk away to protect yourself."
  },
  "cosplay": {
    "question": "コスプレイベントに参加する際、衣装の着用に関して絶対に厳守すべきルールはどれでしょうか？",
    "questionEn": "What is the absolute, non-negotiable rule regarding costume dressing at Japanese cosplay events?",
    "options": [
      "自宅からコスプレ衣装を着たままで電車やバスなどの公共交通機関を利用して会場に向かう",
      "必ず普段着（私服）で会場に行き、イベント公式が用意した「専用更衣室」を利用して着替える",
      "会場外の近くの一般の多目的トイレを長時間占有してメイクや着替えを完了させる",
      "衣装を破いてキャラクターのダメージ表現を周囲にアピールしながら街中を走り回る"
    ],
    "optionsEn": [
      "To ride commuter trains and buses in your full cosplay outfit directly from your hotel/home",
      "To travel in normal casual clothes and change strictly inside the venue's designated official 'dressing room'",
      "To monopolize nearby public restrooms outside the venue for hours to complete your makeup and outfit",
      "To run around public streets tearing your costume to show off dramatic damage effects"
    ],
    "correctIndex": 1,
    "explanation": "日本のコスプレイベントでは、コスプレ衣装を着たままの来場・帰宅は重大なルール違反となります。一般の方を驚かせたり、衣装の装飾品が通行人の邪魔になるのを防ぐため、必ず会場内の専用更衣室を使用します。",
    "explanationEn": "Traveling to and from venues in cosplay is strictly forbidden in Japan. Always travel in normal clothes and change only inside the official dressing room."
  },
  "otagei": {
    "question": "ライブやアニソンコンサートで「ヲタ芸（サイリウムダンス）」を踊る際、最優先すべきマナーはどれでしょうか？",
    "questionEn": "What is the highest priority etiquette when practicing 'Otagei' lightstick dancing at concert venues?",
    "options": [
      "他の観客の視界やスペースを妨げないよう、会場ごとのレギュレーション（公式ルール）を事前に確認し、周囲に配慮して行う",
      "隣の人に肘やペンライトがぶつかっても気にせず、自分の感情を100%爆発させて暴れ回る",
      "会場の照明が真っ暗になった瞬間に、公式ルールで禁止された超高輝度サイリウム（大閃光など）を何十本も同時に折って投げる",
      "アーティストの歌声をかき消す大音量の罵声を叫び続ける"
    ],
    "optionsEn": [
      "To check the venue's official regulations beforehand and perform carefully without blocking nearby attendees' views or hitting them",
      "To ignore nearby people even if your elbows or lightsticks hit them, fully exploding your emotions and thrashing around",
      "To snap dozens of banned ultra-bright chemical lightsticks simultaneously and throw them when the venue goes dark",
      "To keep screaming loud abusive words that completely drown out the artist's vocals"
    ],
    "correctIndex": 0,
    "explanation": "多くのライブ会場では、怪我や視野妨害を防ぐため、激しい動きのヲタ芸や超高輝度ペンライトの使用が禁止または制限されています。会場独自のルール（レギュレーション）を必ず守るのが一流のオタクエチケットです。",
    "explanationEn": "Many Japanese live venues strictly regulate intense dancing or ultra-bright lights to prevent injuries and view blocking. Respect the official guidelines."
  },
  "figurehunting": {
    "question": "中古ショップなどの「レンタルショーケース（ガラスケース）」内のフィギュアを購入したい場合、正しい手続きはどれでしょうか？",
    "questionEn": "How do you correctly purchase an item nested inside Akihabara's 'Rental Showcases'?",
    "options": [
      "ガラスケースの扉を自分で無理やりこじ開けて中身をレジに持っていく",
      "ケースを大声で叩いて中のオーナー（出品者）が直接現れるのを待つ",
      "ショーケースの「番号」と、商品に貼られた「アルファベット（記号）」をメモして店員に開錠を依頼する",
      "ショーケースごと抱えてレジまで運び、重さで清算する"
    ],
    "optionsEn": [
      "Forcibly pry open the glass case yourself and take the items straight to the register",
      "Pound the glass loudly and wait for the individual product owner to magically appear",
      "Write down the showcase 'number' and the product's 'alphabet code,' then ask the shop staff to unlock the case",
      "Carry the entire heavy showcase to the checkout counter to pay by total weight"
    ],
    "correctIndex": 2,
    "explanation": "レンタルショーケースは個人が委託販売しているため、商品の特定が必須です。ケース番号（例: A-15）と、商品に付いた値札の記号（例: 商品コードなど）を紙に書くか店員に見せることで、スムーズに取り出してもらえます。",
    "explanationEn": "Rental showcases host products from individual collectors. Jot down the showcase number and the product code letter to tell the staff at the counter."
  },
  "anisongkara": {
    "question": "仲間とアニソンカラオケ（アニカラ）を歌う際、最も非難されるマナー違反行為はどれでしょうか？",
    "questionEn": "Which act is considered extremely bad manners during an anime song karaoke party?",
    "options": [
      "他の人が歌っている時は手拍子や合いの手を入れ、スマホばかり見ずに一緒に盛り上げる",
      "他の人がまだ歌っていない曲を勝手に割り込んで連続で予約し、マイクを独占して一人で歌い続ける",
      "他の人の選曲に合わせて、サビを一緒に綺麗なハモりでハミングする",
      "歌う順番を交代し、みんなが均等にマイクを握れるよう配慮する"
    ],
    "optionsEn": [
      "Clapping hands, joining the chorus rhythm, and focusing on the singer rather than checking your mobile phone",
      "Hogging the remote control, registering multiple songs in a row before others can, and monopolizing the microphone",
      "Humming along in harmony during the chorus in a gentle tone that matches the main singer",
      "Rotating the singing turns fairly so that all group members get equal microphone time"
    ],
    "correctIndex": 1,
    "explanation": "カラオケは全員で楽しむ社交場です。リモコンを独占して連続で何曲も自分の曲を入れる行為や、マイクを離さない「マイクハグ（マイク独占）」は重大なマナー違反とみなされます。",
    "explanationEn": "Karaoke is a shared social experience. Hogging the remote control to register a string of your own songs in a row is considered highly selfish."
  },
  "maidcafe": {
    "question": "メイドカフェに入店しておもてなしを楽しむ際、絶対にやってはいけない「禁止マナー」はどれでしょうか？",
    "questionEn": "Which act is strictly forbidden and considered a severe taboo in concept maid cafes?",
    "options": [
      "キャスト（メイド）を許可なく無断で写真撮影したり、連絡先を聞いたり、体に触れること",
      "メイドがおまじない（萌え萌えキュンなど）を唱える際、一緒に手振りをして楽しむこと",
      "テーブルチャージ（席料）が発生することを事前に把握して支払うこと",
      "提供された可愛いオムライスの上にケチャップで絵を描いてもらうこと"
    ],
    "optionsEn": [
      "Taking unauthorized photos/videos of the maids, asking for private contacts, or touching them",
      "Doing the hand gestures together when the maids cast cute magical spells on your food",
      "Understanding and settling the hourly table charge billed to you upon checkout",
      "Asking the maid to draw a cute ketchup picture on top of your served omelet rice"
    ],
    "correctIndex": 0,
    "explanation": "メイドカフェの最大のルールは「キャストのプライバシー保護と安全確保」です。メイドの無断撮影、お触り、ナンパ（連絡先を聞く）は即退店・警察への通報対象となります。記念撮影は公式メニューのチェキで行いましょう。",
    "explanationEn": "To ensure staff safety, taking photos/videos of the maids, touching them, or asking for private contacts is strictly forbidden and will get you blacklisted."
  },
  "mangacafe": {
    "question": "マンガ喫茶やインターネットカフェのブース内（個室）で過ごす際、厳守すべきエチケットはどれでしょうか？",
    "questionEn": "What is the crucial etiquette rule when spending time inside a private booth at a Japanese manga cafe?",
    "options": [
      "ヘッドホンをつけず、PCのYouTubeの音量を最大にしてアニメを鑑賞する",
      "ブース内で大きな声で何時間も友達と電話や音声チャットで通話する",
      "漫画喫茶は非常に静かな「休憩スペース」であるため、防音ではないブース内ではイヤホンを使用し、大声での私語や通話は絶対に行わないこと",
      "ドリンクバーのコップを数十個ブース内に溜め込み、そのままゴミ箱の横に放置して立ち去る"
    ],
    "optionsEn": [
      "Watching loud anime on your PC speakers at maximum volume without using headphones",
      "Chatting loudly on your mobile phone or voice channels for hours inside your booth",
      "Using headphones and strictly avoiding loud talking/phone calls since manga cafes are silent resting sanctuaries",
      "Hoarding dozens of drink cups inside your booth and walking away leaving them piled up"
    ],
    "correctIndex": 2,
    "explanation": "マンガ喫茶の個室（ブース）は天井が開いていることが多く、音が漏れやすい構造です。他のお客さんが睡眠や読書に集中できるよう、イヤホン/ヘッドホンを使い、静かに静粛を守るのが絶対マナーです。",
    "explanationEn": "Manga cafe booths are generally open at the top, allowing sound to escape easily. Respect others by using headphones and keeping absolute silence."
  },
  "gachapon": {
    "question": "カプセルトイ「ガチャガチャ」を回して中身を取り出した後、空になった「プラスチックカプセル」の正しい処分マナーはどれでしょうか？",
    "questionEn": "What is the correct way to dispose of the empty plastic shell after turning a Gachapon machine?",
    "options": [
      "カプセルをマシンの上に放置するか、道路の脇にポイ捨てする",
      "店舗内に必ず設置されている「カプセル専用の回収BOX（ゴミ箱）」に綺麗に捨てる",
      "ポケットに詰め込んで近くの自動販売機の空き缶入れに無理やりねじ込む",
      "次の人のために、空のカプセルを自販機の取り出し口の奥に戻しておく"
    ],
    "optionsEn": [
      "Leave the capsule directly on top of the machine or throw it away on the street side",
      "Discard it neatly into the dedicated 'capsule recycling collection bins' located inside the store",
      "Stuff it into your pocket and jam it into a nearby vending machine's can bin",
      "Return the empty capsule deep into the dispenser slot to prank the next person"
    ],
    "correctIndex": 1,
    "explanation": "カプセルはお店側で回収してプラスチックリサイクルに回されます。ガチャガチャ専門店やコーナーには必ず専用のカプセル回収箱が設置されているため、そこへ捨てるのが唯一無二の美しいマナーです。",
    "explanationEn": "Always drop your empty capsule directly into the shop's dedicated recycling bin. The shells are collected to be recycled systematically."
  },
  "collabocafe": {
    "question": "人気作品とタイアップした「コラボカフェ」に行く際、事前に把握しておくべき最大の確認事項はどれでしょうか？",
    "questionEn": "What is the most crucial prerequisite to know before trying to visit a temporary collaboration cafe?",
    "options": [
      "ほとんどのコラボカフェはオンラインでの「事前予約制（または抽選制）」であり、当日に直接店舗に行っても入店できない可能性が極めて高いこと",
      "店舗のメニューは全て無料で、注文すれば食べ放題であること",
      "他のアニメファンの席を奪って自分の好きなキャラクターの席に座り直す権利があること",
      "ランダムノベルティ（コースターなど）は貰ったその場で気に入らなければ店員に投げて返して良いこと"
    ],
    "optionsEn": [
      "Most cafes operate on a strict online 'advance reservation/lottery system,' meaning you cannot enter walk-in on the spot",
      "Everything on the themed menu is completely free and works as an all-you-can-eat buffet",
      "You are legally allowed to push other fans aside to hijack their tables close to character cutouts",
      "You can throw unwanted random coasters back at the waitstaff if you dislike the design"
    ],
    "correctIndex": 0,
    "explanation": "コラボカフェは期間限定かつファンが殺到するため、ほぼ100%が事前予約制（抽選）です。公式WEBサイトで事前にチケットを確保するか、先着予約を行っておくのが鉄則となります。",
    "explanationEn": "Due to massive popularity, collaboration cafes require advanced booking/lottery online. Checking slot availability online beforehand is a must."
  },
  "otakuslangs": {
    "question": "オタクが推し活で頻繁に使う「尊い（Toutoi）」というスラングの正しい意味はどれでしょうか？",
    "questionEn": "What is the correct meaning of the popular otaku slang word 'Toutoi' (尊い)?",
    "options": [
      "その作品の単行本（コミックス）の販売価格が非常に高額であること",
      "キャラクターやカップリングの描写が美しすぎて神聖であり、言葉を失うほど最高であるという深い感情表現",
      "公式のイベントやグッズ販売が中止になって悲しんでいる状態",
      "他のオタクと激しい喧嘩をして自分が勝利したことを誇る言葉"
    ],
    "optionsEn": [
      "That the latest manga volumes are priced extremely high at retail stores",
      "A deep expression of adoration when a character or relationship is so precious and beautiful that you are speechless",
      "A sad state of mourning due to the cancellation of official concerts or limited goods sales",
      "A victorious battle cry boasting that you won a massive debate with fellow otaku"
    ],
    "correctIndex": 1,
    "explanation": "「尊い（とうとい）」は、キャラクターのビジュアル、尊顔、言動、関係性が「あまりにも素晴らしく神々しい」ため、感情が限界に達して言葉が追いつかない状態を示す、現代の推し活における最重要スラングです。",
    "explanationEn": "'Toutoi' translates to 'precious' or 'sublime.' It is the ultimate expression of emotional overload when your favorite character is too beautiful to handle."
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
    console.log('🦅 Starting Otaku Culture & Anime Pilgrimage SEO Pages Pre-rendering (Phase 2)...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_otaku.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Otaku Culture data file at src/data/seo_vocab_otaku.js');
        return;
    }

    const module = await import(dataPath);
    const vocabData = module.SEO_VOCAB_OTAKU;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word; // JP word/title
        const nameRaw = item.name; // details name
        const color = item.color || '#ff007f'; // Cyber Pink default

        const quiz = OTAKU_QUIZZES[slug] || {
            question: "日本のサブカルチャーに関する正しい作法は？",
            questionEn: "What is correct otaku manners in Japan?",
            options: ["楽しくイベントに参加する", "大声を出す", "無断撮影をする", "マナーを守らない"],
            optionsEn: ["Enjoy the event nicely", "Shout out loud", "Take photos without permission", "Ignore the rules"],
            correctIndex: 0,
            explanation: "マナーを守ってみんなで楽しくイベントに参加するのが最良の作法です。",
            explanationEn: "Enjoying the event harmoniously while respecting regulations is the best manner."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `日本のオタク文化と聖地巡礼マナー「${wordRaw}」の正しい作法・歴史・会話例文 | ${nameRaw} | Eagle Online`,
                description: `世界中のアニメファン必見！日本のサブカルチャー・オタク用語・聖地巡礼マナー「${wordRaw}」の正しい作法、やってはいけないタブー、文化的起源、日常英訳対話例文を完備。日本のコンテンツをディープに愉しみましょう！`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Japanese Otaku Culture & Anime Pilgrimage: "${wordRaw}" Etiquette, Taboos & Subculture Guides | ${nameRaw} | Eagle Online`,
                description: `A comprehensive guide to Japanese Otaku culture, Akihabara shopping, and Anime Pilgrimage etiquette: "${wordRaw}". Master correct subculture manners, critical event taboos, historical roots, and useful daily daily dialogue cards.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/otaku/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            // Construct JSON-LD schemas
            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the significance of "${wordRaw}" in Japanese Otaku culture?` : `日本のオタク・サブカルチャーにおける「${wordRaw}」の意味と起源は何ですか？`,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": isEn ? item.meaningEn : item.meaning
                        }
                    },
                    {
                        "@type": "Question",
                        "name": isEn ? `What are the critical etiquette rules or taboos for "${wordRaw}"?` : `「${wordRaw}」で絶対に避けるべきタブーやイベントでのマナーは何ですか？`,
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
                "name": `Otaku Culture & Anime Pilgrimage Guide: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Intermediate / Advanced Conversational & Subculture Study",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japanese Otaku Culture, Anime Pilgrimage Etiquette & Subculture Phrases" : "日本のオタク文化・聖地巡礼マナー・サブカルチャー日本語表現",
                "provider": {
                    "@type": "Organization",
                    "name": "Project Eagle",
                    "sameAs": "https://soya-eagle-online.com"
                },
                "url": `https://soya-eagle-online.com/guide/otaku/${slug}`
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
    <link rel="canonical" href="https://soya-eagle-online.com/guide/otaku/${slug}"/>
    <link rel="alternate" hreflang="ja" href="https://soya-eagle-online.com/guide/otaku/${slug}"/>
    <link rel="alternate" hreflang="en" href="https://soya-eagle-online.com/guide/otaku/${slug}-en"/>
    <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/otaku/${slug}"/>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;950&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/index.css" />
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #1f0515 0%, #080105 100%);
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
            border: 1px solid #00d2d3;
            color: #00d2d3;
            margin-bottom: 20px;
            box-shadow: 0 0 10px rgba(0,210,211,0.1);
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
            background: linear-gradient(90deg, #ff007f, #00d2d3);
        }
        .kaomoji-display {
            font-size: 3.2rem;
            font-weight: 950;
            margin: 24px 0;
            color: #fff;
            text-shadow: 0 0 25px rgba(255, 0, 127, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, #ff007f 0%, #2f0015 100%);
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
            box-shadow: 0 6px 20px rgba(255, 0, 127, 0.25);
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
            color: #00d2d3;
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
            border-left: 4px solid #ff007f;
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
            border-color: #00d2d3;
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
            color: #ff007f;
            text-align: right;
            margin-top: 8px;
        }
        .toast-notification {
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%) translateY(100px);
            background: linear-gradient(135deg, #1f0211 0%, #0a0005 100%);
            border: 1px solid #00d2d3;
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
            background: rgba(10, 10, 10, 0.45);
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
            background: linear-gradient(90deg, #ff007f, #00d2d3);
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
            background: linear-gradient(135deg, #ff007f 0%, #2f0015 100%);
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
            box-shadow: 0 6px 20px rgba(255, 0, 127, 0.3);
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
            border-color: #00d2d3;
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
            👾 ${isEn ? `Otaku Culture / ${item.category}` : `オタク文化 / ${item.category}`}
        </span>

        <!-- Hero copy-paste panel -->
        <div class="hero-panel">
            <h1 style="font-size: 1.8rem; font-weight: 950; margin: 0 0 8px 0; letter-spacing: -0.3px; color: #fff;">
                ${wordRaw}
            </h1>
            <p style="font-size: 1.15rem; font-weight: 800; color: #00d2d3; margin-top: 4px; margin-bottom: 24px;">
                ${nameRaw}
            </p>

            <div class="kaomoji-display" id="copy-target">${wordRaw}</div>

            <button class="copy-button" onclick="copySlang()">
                📋 <span>${isEn ? 'Copy Otaku Word / Slang' : 'コピペ用にオタク用語をコピー'}</span>
            </button>
        </div>

        <!-- Description Card -->
        <div class="content-card">
            <h2 class="card-h2">🎮 ${isEn ? 'Subculture Meaning & Concept' : 'オタク的意味と解説'}</h2>
            <p class="card-text">
                ${isEn ? item.meaningEn : item.meaning}
            </p>
        </div>

        <!-- Origin Card -->
        <div class="content-card">
            <h2 class="card-h2">📜 ${isEn ? 'Historical Roots & Origins' : 'サブカルチャーの起源・ルーツ'}</h2>
            <p class="card-text">
                ${isEn ? item.originEn : item.origin}
            </p>
        </div>

        <!-- How to Use Card (Etiquette & Taboos) -->
        <div class="content-card">
            <h2 class="card-h2">🚨 ${isEn ? 'Etiquette, Rules & Taboos' : '正しいイベント作法と避けるべきタブー'}</h2>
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
            <h2 class="card-h2" style="color: #00d2d3;">❓ ${isEn ? 'Bilingual Otaku Quiz' : '1問限定！和サブカルクイズ'}</h2>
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
                <a href="${OFFICIAL_DOMAIN}/" class="quiz-cta-btn" style="background: linear-gradient(135deg, #ff007f 0%, #2f0015 100%); display: inline-block; padding: 14px 30px; border-radius: 14px; text-decoration: none; color: #fff; font-weight: 800; text-align: center; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: all 0.2s ease;">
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
        <div class="banner-avatar">🌸</div>
        <div class="banner-body">
            <div class="banner-title">${isEn ? 'Explore Akihabara with Haruka! 👾' : 'ハルカ部長と秋葉原へ聖地巡礼！ 👾'}</div>
            <div class="banner-text">${isEn ? 'Try the Akihabara Figure Hunting story with Haruka in Story Mode!' : 'ストーリーモードでハルカ部長と一緒に激レアフィギュアを探し出そう！'}</div>
        </div>
        <a href="${OFFICIAL_DOMAIN}/" class="banner-cta-btn">
            ${isEn ? 'Start Story' : 'ストーリーを体験する'}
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

    console.log(`🎉 Generated ${totalGenerated} static otaku dictionary HTML files!`);
}

generateAll().catch(err => {
    console.error('❌ Error during otaku pages generation:', err);
});
