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

const UNIQUE_HOTEL_QUIZZES = {
  "capsule-locker": {
    "question": "カプセルホテルでの大きな荷物の収納ルールはどれですか？",
    "questionEn": "What is the luggage storage rule at a Japanese capsule hotel?",
    "options": [
      "専用の鍵付きロッカー（またはフロント横）に預け、カプセル内には最小限の貴重品のみを持ち込む",
      "カプセルの中に無理やり全部詰め込んで寝るスペースをゼロにする",
      "ホテルの外の道路にスーツケースを放置しておく",
      "近くのゴミ箱にスーツケースを捨てる"
    ],
    "optionsEn": [
      "Store everything in your designated key-locked locker (or front desk) and take only small valuables to your pod.",
      "Force all massive suitcases into your sleeping pod until you have zero space to sleep.",
      "Leave all your expensive luggage lying on the public street outside the hotel.",
      "Dump your suitcases in the nearest public trash bin to lighten your load."
    ],
    "correctIndex": 0,
    "explanation": "カプセルホテルの寝床スペースは限られているため、スーツケースなどの大きな荷物はチェックイン時に渡される専用の鍵付きロッカーか、フロント横の荷物置き場に預けるのが絶対のルールです。",
    "explanationEn": "Sleeping pods are compact and designed purely for rest. Keeping heavy bags in your designated key-locked locker or at the front desk keeps the sleeping quarters clean, safe, and spacious."
  },
  "capsule-silent": {
    "question": "カプセルホテルの客室フロアで、他の宿泊客の安眠を守るための鉄則ルールは何ですか？",
    "questionEn": "What is the strict rule to protect other guests' sleep on capsule hotel pod floors?",
    "options": [
      "声を出して会話せず、通話はロビーで行い、動画を見る時は必ずイヤホンを着ける",
      "カプセルの中で大声で歌の練習をする",
      "友達と大声で電話しながら走り回る",
      "爆音のスピーカーで映画を上映する"
    ],
    "optionsEn": [
      "Never speak out loud, take all phone calls in the lobby, and always wear headphones for videos.",
      "Practice singing opera songs at the top of your lungs inside your plastic pod.",
      "Run around the corridors while chatting loudly on speakerphone with friends.",
      "Host a movie screening using loud external speakers in your open sleeping cabin."
    ],
    "correctIndex": 0,
    "explanation": "カプセルホテルは防音壁がなく、カーテンやロールスクリーンで仕切られているだけなので、声や足音が非常に響きます。そのため、寝室フロアは完全な「静音エリア」となっています。",
    "explanationEn": "Sleeping pods have open roll-down screens rather than solid, soundproof doors. Enforcing absolute silence and using headphones protects everyone's peace and rest."
  },
  "capsule-sauna": {
    "question": "カプセルホテルに併設されていることの多い、旅行の疲れを極限まで癒せる大人気の無料・格安施設は何ですか？",
    "questionEn": "Which highly popular facility is commonly included inside Japanese capsule hotels to relieve travel fatigue?",
    "options": [
      "豪華な大浴場や本格的なフィンランド式サウナ・水風呂",
      "個人の寝室に備え付けられたプライベートの巨大ジャグジー",
      "ホテル専用の超大型ウォータースライダーと流れるプール",
      "部屋の中に設置された本格的なボーリングレーン"
    ],
    "optionsEn": [
      "A massive, luxurious communal bath and a professional Finnish sauna with a cold plunge pool.",
      "A giant private jacuzzi bath built directly inside your individual sleeping pod.",
      "A massive hotel-exclusive water slide park and a lazy river on the sleeping floor.",
      "A full-sized professional bowling lane installed directly inside each guest room."
    ],
    "correctIndex": 0,
    "explanation": "個々のカプセルにシャワーがない代わりに、多くのカプセルホテル（特に男性用・女性用特化型）は豪華なスパ・大浴場や本格サウナ・水風呂を完備しており、サウナ目的で宿泊する客も非常に多いです。",
    "explanationEn": "Since individual pods lack private bathrooms, capsule hotels construct magnificent public spas and saunas. Achieving a state of total body-mind wellness ('Totounu') through sauna sessions is a top hotel hack."
  },
  "love-hotel-entry": {
    "question": "日本のラブホテルを誰とも顔を合わせずにスマートに利用できるプライバシー保護システムはどれですか？",
    "questionEn": "Which privacy protection system allows you to check in and pay at Japanese love hotels without facing anyone?",
    "options": [
      "ロビーのタッチパネルで空き部屋を選び、退室時は自動精算機で決済する仕組み",
      "受付スタッフと1時間じっくり面談して家族構成や経歴を説明する手続き",
      "宿泊客全員の名前と顔写真をロビーの掲示板に貼り出すルール",
      "玄関で大声で自分の名前を叫んでから入室する手続き"
    ],
    "optionsEn": [
      "Selecting a room on a lobby touch panel and paying at an automated room/lobby kiosk.",
      "Undergoing a 1-hour interview with staff about your family tree and career history.",
      "Posting every guest's full name and mugshot photo on the lobby noticeboard.",
      "Screaming your full name at the top of your lungs at the entrance before stepping inside."
    ],
    "correctIndex": 0,
    "explanation": "ラブホテルではプライバシー保護が徹底されており、ロビーの光る部屋パネルをタッチして部屋を確定し、精算も自動精算機で行うため、スタッフや他の客と一切遭遇せずに利用できます。",
    "explanationEn": "Built around complete discretion, love hotels utilize automated room-selection touch panels and in-room or lobby automated payment kiosks to ensure you never have to make eye contact with staff."
  },
  "hotel-amenity": {
    "question": "日本のホテルロビーにある「アメニティバー」からアイテムを持ち帰る際のスマートなマナーはどれですか？",
    "questionEn": "What is the correct etiquette when selecting toiletries from a hotel lobby 'Amenity Bar'?",
    "options": [
      "自分の滞在中に部屋で実際に使う分だけを選んで持ち帰る",
      "無料なのでダンボール1箱分すべて掴んで家に持ち帰る",
      "他の客が取れないようにアメニティバーの棚ごと自分の部屋に隠す",
      "アメニティバーの化粧水をすべて床にぶちまける"
    ],
    "optionsEn": [
      "Select only the items you will actually use in your room during your stay.",
      "Scoop up the entire stock in a cardboard box to bring home for future years.",
      "Hide the entire wooden lobby amenity shelving unit inside your room so others get nothing.",
      "Unscrew all the herbal skin lotion bottles and dump them onto the lobby floor."
    ],
    "correctIndex": 0,
    "explanation": "アメニティバーは、無駄なプラスチック廃棄を抑えるために必要な分だけを客が選ぶシステムです。無料であっても欲張らず、滞在中に使う分だけを取るのがスマートなエチケットです。",
    "explanationEn": "Amenity bars minimize plastic waste by letting guests choose only what they require. Selecting only what you will use during your actual stay is the gold standard of Japanese travel etiquette."
  },
  "yukata-pajamas": {
    "question": "一般的な「ビジネスホテル」において、部屋に用意された館内着（パジャマ・浴衣）を着たまま移動して良い範囲はどこですか？",
    "questionEn": "What is the standard boundary for wearing your provided pajamas/robes inside a Japanese 'Business Hotel'?",
    "options": [
      "客室と大浴場の往復のみが原則で、ロビーや朝食会場への着用はマナー違反が多い",
      "館内着を着たままホテルの外のスーパーや渋谷のスクランブル交差点へ出かける",
      "朝食ビュッフェやチェックインロビーを含め、全館どこでも館内着で過ごして良い",
      "館内着を着て近くのオフィスビルで面接を受ける"
    ],
    "optionsEn": [
      "Generally only allowed between your room and the communal bath—not in the lobby or breakfast hall.",
      "Walk out of the hotel wearing the thin pajamas to shop at supermarkets or cross Shibuya Crossing.",
      "Wear the loose robes anywhere including the main morning breakfast buffet and the front lobby.",
      "Attend a professional corporate job interview at a nearby office building wearing the pajamas."
    ],
    "correctIndex": 0,
    "explanation": "カプセルホテルや和風温泉旅館では全館で館内着（作務衣や浴衣）が許可されていますが、一般的なビジネスホテルでは、パジャマやスリッパのままロビーやレストランに行くのはマナー違反とされているケースが多いので注意が必要です。",
    "explanationEn": "While traditional ryokans and modern capsule hotels encourage robes everywhere, western-style business hotels restrict pajamas to your room and the route to the shared bath."
  },
  "check-out-key": {
    "question": "朝のチェックアウト時、フロントに行列ができている場合に便利なスマートチェックアウト方法はどれですか？",
    "questionEn": "Which fast check-out method bypasses busy morning front-desk queues at Japanese hotels?",
    "options": [
      "フロント前の専用ボックスにルームキーを投函するだけで完了する「エクスプレスチェックアウト」",
      "ロビーで叫んで「私は今から出ます！」と宣言して鍵を遠くに投げる方法, フロントを飛び越えて自分でパソコンを操作して予約データを消す行為",
      "鍵を持ったまま黙って帰宅し、あとで郵送する行為"
    ],
    "optionsEn": [
      "Dropping your room key directly into the designated 'Express Check-Out Box' in the lobby.",
      "Screaming 'I am leaving now!' in the middle of the lobby and chucking the key card across the room.",
      "Jumping over the counter to access the hotel PC database and delete your registration yourself.",
      "Taking the key home in your pocket and mailing it back to the hotel a few weeks later."
    ],
    "correctIndex": 0,
    "explanation": "事前決済が完了している場合、多くのホテルでは「エクスプレス・チェックアウトボックス」にカードキーを入れるだけでチェックアウトが完了し、並ぶ手間が省けます。",
    "explanationEn": "If your room charges are paid in full, you can bypass morning lines by dropping your card key into the Key Return Box, completing check-out in a single second."
  },
  "ryokan-futon": {
    "question": "伝統的な温泉旅館で、夕食に出かけている間に部屋の畳の上に布団が敷かれるおもてなしサービスは何ですか？",
    "questionEn": "What is the Ryokan service where bedding is laid out in your room while you are away at dinner?",
    "options": [
      "布団敷きサービス（仲居さんやスタッフが留守中にセットしてくれる）",
      "自分で押し入れから布団を引きずり出し、壁に叩きつけて平らにするセルフサービス",
      "カプセルをヘリコプターで運んできて部屋の中にクレーンで設置するサービス",
      "部屋の天井からパラシュートで布団が自動落下してくるシステム"
    ],
    "optionsEn": [
      "Futon turn-down service (staff quietly prepare your bedding on the tatami mats while you dine).",
      "Dragging the mattress out of the closet yourself and smashing it flat against the paper walls.",
      "Dropping a plastic sleeping capsule from a helicopter into the center of your tatami room.",
      "An automated ceiling-trap system that drops folded quilts via parachute onto the floor."
    ],
    "correctIndex": 0,
    "explanation": "温泉旅館では、宿泊客が夕食を食べている間（またはお風呂に入っている間）に、プロのスタッフが手際よく座卓を動かして、畳の上にふかふかの布団を美しくセットしてくれる「布団敷き」のおもてなしがあります。",
    "explanationEn": "In traditional Japanese Ryokans, staff perform a turn-down service during your dinner time, arranging the low tables and spreading fluffy futon mattresses so you can immediately relax after dining."
  },
  "shoeless-hotel": {
    "question": "館内全体が「土足厳禁」となっている和モダンなホテルや旅館での正しい対応はどれですか？",
    "questionEn": "What is the correct protocol when staying at a 'strictly shoeless' Japanese hotel or ryokan?",
    "options": [
      "入り口のロッカーで靴を脱ぎ、スリッパや裸足（または靴下）で館内を過ごす",
      "靴を履いたまま廊下を思いきり走り回り、泥を畳に擦り付ける",
      "靴をビニール袋に入れて頭の上に乗せて歩く",
      "靴を履いていないと命に関わるため、警察を呼ぶ"
    ],
    "optionsEn": [
      "Remove street shoes at the entrance lockers and walk in slippers, socks, or clean bare feet.",
      "Run around the corridors with muddy street shoes on, scraping soil onto the woven tatami.",
      "Wrap your shoes in a plastic grocery bag and balance them on top of your head as you walk.",
      "Call the local police immediately, claiming it is an emergency that you cannot wear outdoor boots."
    ],
    "correctIndex": 0,
    "explanation": "一部の高級旅館や和風ホテル（ドーミーインなど）では、入り口の玄関で靴を脱いで下駄箱に入れ、館内はスリッパや靴下（あるいは畳の上を裸足）で歩くことで、自宅のような清潔感と究極のリラックス感を味わうシステムを採用しています。",
    "explanationEn": "Many Japanese-style hotels utilize a 'shoe-free' zone starting directly past the entrance threshold. Storing street shoes in lockers ensures the floors remain pristine, clean, and comfortable."
  },
  "love-hotel-exit": {
    "question": "一般的なラブホテル（Love Hotel）における、入室後の「外出ルール」に関する注意点はどれですか？",
    "questionEn": "What is the critical 'going-out' rule once you check inside a Japanese love hotel room?",
    "options": [
      "一度入室するとチェックアウト時まで原則外出できず、ドアを開けて外に出ると自動で精算画面になる",
      "3分おきにコンビニに買い出しに行くために自由にドアを開閉して良い",
      "外出するたびにフロントに婚姻届を提出しなければならないルール",
      "外出の際は部屋のすべての家具をロープで背中に背負って持ち出すルール"
    ],
    "optionsEn": [
      "Once inside, you cannot step outside the hotel; opening the door to exit triggers checkout/payment.",
      "Open and close the main door every 3 minutes to buy single items at the convenience store.",
      "Submit a government marriage certificate to the reception counter each time you go outside.",
      "Carry all the heavy bedroom furniture tied onto your back with ropes whenever you step out."
    ],
    "correctIndex": 0,
    "explanation": "ラブホテルは防犯とプライバシー、自動精算の観点から「一度入室したら途中外出不可（外出すると自動でチェックアウト）」というルールが一般的です。入室前にコンビニで夜食や飲み物をすべて買ってから入るのが鉄則です。",
    "explanationEn": "Most love hotels utilize a one-way security lock system; opening the outer door to leave will automatically conclude your session and lock you out. Buying all drinks and snacks at a convenience store first is the golden rule."
  },
  "capsule-alarm": {
    "question": "カプセルホテルの寝床（カプセル内）で、朝起きる際のアラーム（目覚まし）に関するマナーは何ですか？",
    "questionEn": "What is the morning alarm etiquette inside your capsule hotel pod?",
    "options": [
      "スピーカー音でのアラームは厳禁で、スマホのバイブレーション機能か枕の下の振動を利用する",
      "巨大な目覚まし時計をセットし、最大音量でフロア全体に鳴り響かせる",
      "時間になったらカプセルの壁を力いっぱい叩いて「起きろ！」と叫ぶ",
      "朝5時にラッパを吹いて全員を起こす"
    ],
    "optionsEn": [
      "Loud sound alarms are strictly forbidden; use vibration mode only and keep the phone under your pillow.",
      "Set an industrial alarm clock to maximum volume to wake up the entire building simultaneously.",
      "Slam your fists against the thin plastic walls while screaming 'Wake up!' to notify others.",
      "Blow a metal military bugle at exactly 5:00 AM in the corridor to wake everyone up."
    ],
    "correctIndex": 0,
    "explanation": "カプセル内は非常に音が響きやすく、他の宿泊客の快適な睡眠を守るため、音による目覚ましは厳禁です。マナーモード（完全バイブのみ）に設定し、スマホを枕の下に入れるなどして自分だけに伝わる振動で起きるのがエチケットです。",
    "explanationEn": "The thin plastic/curtain walls of sleeping pods leak sound easily. Using loud ringing alarms will wake up dozens of neighboring guests. Set your phone to vibrate and keep it under your pillow."
  },
  "hotel-delivery": {
    "question": "日本のホテル滞在中に、Amazonなどのネットショップで購入した商品をホテルで受け取るための正しいやり方はどれですか？",
    "questionEn": "What is the correct way to receive online packages (e.g., from Amazon) at a Japanese hotel?",
    "options": [
      "送付先にホテルの住所を書き、氏名欄に自分の名前とチェックイン日（Check-in Date）を明記し、事前にホテルに連絡する",
      "住所に「日本のどこかのホテル」とだけ書き、届くのをロビーで24時間座って待つ",
      "偽名を使って注文し、ホテルのフロントに予告なしで送りつける",
      "配送トラックが来たら道路に飛び出してトラックを力ずくで止める"
    ],
    "optionsEn": [
      "Ship to the hotel address, adding your full guest name and Check-in Date, and email the hotel in advance.",
      "Address the package to 'Some hotel in Japan' and wait in the lobby 24/7 hoping it arrives.",
      "Order under a fake secret name without notifying the hotel desk, letting them reject it.",
      "Run into the middle of the road when you see the courier truck and force it to stop."
    ],
    "correctIndex": 0,
    "explanation": "ホテル宛にネット通販で荷物を送る場合、必ず送り先にホテルの正確な住所とホテル名を記載し、宛名の自分の名前の後ろに「チェックイン日」を書き添えておきます。さらに、事前にホテルへ荷物が届く旨をメールで通知しておくのが最もスマートで確実なハックです。",
    "explanationEn": "To receive packages at a hotel, enter the exact hotel address, add your registered guest name and checkout/check-in date to the name field, and send a courtesy email notification to the front desk ahead of time."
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
    console.log('🏨 Starting Capsule & Unique Hotel Stay SEO Pages Pre-rendering...');
    let totalGenerated = 0;

    const dataPath = path.resolve(FRONTEND_DIR, 'src/data/seo_vocab_unique_hotel.js');
    if (!fs.existsSync(dataPath)) {
        console.error('❌ Missing Unique Hotel data file at src/data/seo_vocab_unique_hotel.js');
        return 0;
    }

    const module = await import(`file://${dataPath}`);
    const vocabData = module.SEO_VOCAB_UNIQUE_HOTEL;

    for (const [slug, item] of Object.entries(vocabData)) {
        const wordRaw = item.word;
        const nameRaw = item.name;
        const color = item.color || '#3498db'; // Default Elegant Hotel Blue

        const quiz = UNIQUE_HOTEL_QUIZZES[slug] || {
            question: "カプセルホテルでのマナーは？",
            questionEn: "What is the capsule hotel etiquette?",
            options: ["静かに過ごす", "大声で叫ぶ", "暴れる", "何もしない"],
            optionsEn: ["Keep quiet", "Scream loudly", "Go wild", "Do nothing"],
            correctIndex: 0,
            explanation: "他の人の安眠を守るため、静かに過ごすのが鉄則です。",
            explanationEn: "To protect other guests' sleep, keeping quiet is the strict rule."
        };

        const languages = [
            { 
                code: 'ja', 
                suffix: '', 
                title: `カプセル・ラブホテル等のユニーク宿泊マナー「${wordRaw}」の意味と実用会話例文 | ${nameRaw} | Eagle Online`,
                description: `日本のカプセルホテル、サウナ、温泉旅館、ラブホテルでの「${wordRaw}」の正しいマナー、チェックイン・アウトハック、土足厳禁、荷物受け取り方を徹底解説。`
            },
            { 
                code: 'en', 
                suffix: '-en', 
                title: `Capsule & Love Hotel Etiquette "${wordRaw}" Meaning, Hacks & Phrases | ${nameRaw} | Eagle Online`,
                description: `Learn the essential Japanese accommodation custom "${wordRaw}". Copy to clipboard, detailed English explanation, capsule locker rules, Ryokan futons, and natural conversation examples.`
            }
        ];

        for (const lang of languages) {
            const isEn = lang.code === 'en';
            const relativePath = `guide/hotel/${slug}${lang.suffix}.html`;
            const fullOutputPath = path.join(PUBLIC_DIR, relativePath);

            ensureDirectoryExistence(fullOutputPath);

            const crossLinksHtml = getRecommendationLinks(lang.code);

            const faqSchema = {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": isEn ? `What is the Japanese accommodation custom "${wordRaw}"?` : `日本の宿泊マナー「${wordRaw}」の意味は何ですか？`,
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
                "name": `Japanese Capsule & Unique Hotel Etiquette: ${wordRaw}`,
                "description": isEn ? item.meaningEn : item.meaning,
                "educationalLevel": "Practical Japanese Accommodation Culture",
                "inLanguage": ["ja", "en"],
                "teaches": isEn ? "Japan Capsule Hotel, Love Hotel Checkout & Ryokan Futons" : "カプセルホテルのロッカー・消音ルール・サウナ・大浴場・ラブホ無人精算・ビジネスホテルの館内着境界線",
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
    
    <style>
        body {
            background: radial-gradient(circle at bottom, #0d1b2a 0%, #010409 100%);
            color: #f0f4f8;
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
            text-shadow: 0 0 25px rgba(52, 152, 219, 0.35);
            font-family: 'Noto Sans JP', sans-serif;
            letter-spacing: 1px;
            word-break: break-all;
        }
        .copy-button {
            background: linear-gradient(135deg, ${color} 0%, #031424 100%);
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
            box-shadow: 0 6px 20px rgba(52, 152, 219, 0.25);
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
            background: linear-gradient(135deg, #030e1c 0%, #000205 100%);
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
            background: rgba(3, 10, 18, 0.45);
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
            background: linear-gradient(135deg, ${color} 0%, #031424 100%);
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
            box-shadow: 0 6px 20px rgba(52, 152, 219, 0.3);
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
            🏨 ${isEn ? `Hotel Guide / ${item.category}` : `宿泊マナー / ${item.category}`}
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
            <h2 class="card-h2" style="color: ${color};">❓ ${isEn ? 'Bilingual Hotel Quiz' : '1問限定！ユニーク宿泊マナー検定'}</h2>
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

            fs.writeFileSync(fullOutputPath, html, 'utf8');
            totalGenerated++;
        }
    }
    console.log(`✅ Pre-rendered ${totalGenerated} Unique hotel & capsule stay pages.`);
    return totalGenerated;
}


generateAll().catch(err => {
    console.error(err);
    process.exit(1);
});
