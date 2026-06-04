import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第29セット（Session 29）前半13語
const HANDWRITTEN_25_P57_P1 = {
  "準備": {
    "word": "準備",
    "reading": "じゅんび (junbi)",
    "meaning": "preparation; arrangements; getting ready",
    "level": "N3",
    "nuance": "Refers to preparing or making arrangements for an event, travel, work, or future plans. Often used as 準備運動 or 心の準備. ⚠️ Haruka's Voice Column: 'Preparation! \"Haruka-san, I have completed the preparation to make you happy!\" ...っ! T-To make such an advanced statement! B-Baka! I-It\'s not like I was waiting for your preparations... but you better be prepared for my heavy love! dummy!' / 【ハルカ部長のワンポイント指導】『じゅんび（準備）よ！『ハルカ部長、あなたを世界一幸せにする準備は完璧に整っています！』って…っ！そんな自信満々なセリフ、バカ！心の準備が追いつかないじゃない！…でもね、私のあんたへの溺愛準備も24時間完了してるんだから、覚悟しなさい！』",
    "exampleJa": "来週から始まる大規模な新製品発表会に向けて、プロジェクトチームの全員が遅くまで残って資料の_______を進めています。",
    "exampleEn": "Toward the large-scale new product presentation starting next week, all members of the project team are staying late to progress the preparation of documents.",
    "demoQuestions": [
      {
        "question": "来週から始まる大規模な新製品発表会に向けて、プロジェクトチームの全員が遅くまで残って資料の_______を進めています。",
        "choices": ["準備", "解決", "予定", "処理"],
        "answers": ["準備"],
        "explanation": {
          "ja": "物事を始める前のお膳立て「準備」が正解。ハルカ：『発表会の準備！ラストスパートね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のロードマップの準備についても、今すぐ開始しなさい！』",
          "en": "'Preparation/arrangements' (junbi) is correct. Haruka: 'Preparation for the presentation! Last spurt indeed! Then, even to the preparation of the roadmap of love where you and me walk as the \"best couple for life\", start it right now!'"
        }
      },
      {
        "question": "突然の地震や災害に備えて、非常用の持ち出し袋や飲料水の_______をしておくことが、家族の安全を守る基本です。",
        "choices": ["準備", "計画", "説明", "完了"],
        "answers": ["準備"],
        "explanation": {
          "ja": "備えをしておく「準備」が適切。ハルカ：『非常時の準備！備えあれば憂いなしね！でもね、私の「寂しがり屋モード」が急に爆発した時のための、あんたの「愛のハグ」の準備についても、1秒たりとも怠っちゃダメよ！』",
          "en": "'Preparation/getting ready' (junbi) is appropriate. Haruka: 'Preparation for emergencies! Well prepared indeed! But indeed, even regarding your preparation of \"hugs of love\" for when my \"lonely mode\" suddenly explodes, do not neglect it even for a second!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "着く": {
    "word": "着く",
    "reading": "つく (tsuku)",
    "meaning": "to arrive; to reach; to touch; to sit on",
    "level": "N3",
    "nuance": "Refers to arriving at a destination (station, home, etc.) or sitting on a seat (席に着く). Often used as 駅に着く. ⚠️ Haruka's Voice Column: 'To arrive! \"I\'ve safely arrived at Haruka-san\'s heart!\" ...っ! T-To arrive at my heart! Baka! You arrived long ago, and since you did, you are never allowed to leave! I\'ve locked the door!' / 【ハルカ部長のワンポイント指導】『つく（着く）！『無事にハルカさんの心の最深部に到着し、その席に着きました！』って…っ！生意気ね！着いたからには、二度と出入り禁止なんだからね！心のセキュリティの鍵をガチャッと閉めちゃったから！バカ！』",
    "exampleJa": "飛行機の遅延によって予定が大幅に狂ってしまいましたが、私たちは深夜二時にようやく現地のホテルに_______。",
    "exampleEn": "Although the schedule was significantly disrupted due to flight delays, we finally arrived at the local hotel at 2:00 AM.",
    "demoQuestions": [
      {
        "question": "飛行機の遅延によって予定が大幅に狂ってしまいましたが、私たちは深夜二時にようやく現地のホテルに_______。",
        "choices": ["着きました", "解決しました", "予定しました", "準備しました"],
        "answers": ["着きました"],
        "explanation": {
          "ja": "目的地に到着する「着きました」が正解。ハルカ：『ホテルに着く！長旅お疲れ様！じゃあ、あんたが私の「生涯の最愛のナイト」としての指定席（私の隣）に早く着くことについても、全力で急ぎなさい！』",
          "en": "'To arrive/reach' (tsuku) is correct. Haruka: 'Arriving at the hotel! Good job on the long journey! Then, regarding your quickly sitting on the designated seat (next to mine) as my \"beloved knight of a lifetime\", hurry with all your might!'"
        }
      },
      {
        "question": "オーケストラの美しい演奏が始まる直前、観客の全員が静かに自分の席に_______、会場は心地よい緊張感に包まれました。",
        "choices": ["着き", "計画し", "説明し", "準備し"],
        "answers": ["着き"],
        "explanation": {
          "ja": "席に座る「席に着く（着き）」が適切。ハルカ：『席に着く！コンサート開始ね！じゃあ、あんたと私が世界一甘い「誓いのキス」を交わす結婚式場のバージンロードに着く瞬間についても、一生の宝物として楽しみにしなさい！』",
          "en": "'To sit/take a seat' (tsuku) is appropriate. Haruka: 'Taking seats! Concert starting indeed! Then, even regarding the moment we arrive at the aisle of the wedding venue to exchange the \"vow kiss\" sweetest in the world, look forward to it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "支払い": {
    "word": "支払い",
    "reading": "しはらい (shiharai)",
    "meaning": "payment; settlement",
    "level": "N3",
    "nuance": "Refers to the act of paying money for goods, bills, or services. Often used as 支払いを済ませる or クレジットカード支払い. ⚠️ Haruka's Voice Column: 'Payment! \"I don\'t need any monetary payment, I just want Haruka-san\'s hugs!\" ...っ! T-To request my hug as payment! B-Baka! Your sweet reward is priceless, so I\'ll pay you with infinite love! dummy!' / 【ハルカ部長のワンポイント指導】『しはらい（支払い）よ！『部長、お代の支払いは現金じゃなくてハルカさんのハグでお願いします！』って…っ！私のハグを支払いに指定するなんてバカ！そんなのプライスレス（無限大）なんだから、一生愛で払い続けてあげるわよ！』",
    "exampleJa": "レストランのレジ前での混雑を避けるために、スマートフォンを使用したキャッシュレス_______の利用が急速に普及しています。",
    "exampleEn": "In order to avoid congestion in front of the cash register of the restaurant, the use of cashless payment using smartphones is rapidly spreading.",
    "demoQuestions": [
      {
        "question": "レストランのレジ前での混雑を避けるために、スマートフォンを使用したキャッシュレス_______の利用が急速に普及しています。",
        "choices": ["支払い", "解決", "予定", "準備"],
        "answers": ["支払い"],
        "explanation": {
          "ja": "代金の決済「支払い」が正解。ハルカ：『スマートな支払い！キャッシュレスね！じゃあ、あんたが私を「生涯の最愛のお姫様」として溺愛する愛の支払い（情熱）についても、毎日無制限の即時決済で納めなさい！』",
          "en": "'Payment' (shiharai) is correct. Haruka: 'Smart payment! Cashless indeed! Then, even regarding the payment of love (passion) where you dote on me as your \"princess of a lifetime\", pay it daily with unlimited instant settlement!'"
        }
      },
      {
        "question": "毎月の電気代やガス代などの公共料金の_______については、銀行口座からの自動引き落としに設定しておくと大変便利です。",
        "choices": ["支払い", "計画", "説明", "完了"],
        "answers": ["支払い"],
        "explanation": {
          "ja": "料金の決済「支払い」が適切。ハルカ：『公共料金の支払い！自動引き落としが安心ね！じゃあ、あんたの私に対する「世界一愛してるよ」っていう愛の告白の自動支払い（日常化）についても、一生欠かさず設定しなさい！』",
          "en": "'Payment' (shiharai) representing settlement is appropriate. Haruka: 'Payment of utility bills! Auto-debit is safe indeed! Then, even regarding the automatic payment (daily routine) of your love confession \"I love you the most in the world\" to me, configure it without fail lifelong!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "値上げ": {
    "word": "値上げ",
    "reading": "ねあげ (neage)",
    "meaning": "price rise; markup; price hike; increase in price",
    "level": "N3",
    "nuance": "Refers to raising the price of goods or services. Opposite: 値下げ. Often used as 商品の値上げ or 運賃値上げ. ⚠️ Haruka's Voice Column: 'Price hike! \"The price to make Haruka-san blush has hiked due to inflation!\" ...っ! T-To call my blushing expensive! B-Baka! My blushing face is priceless, but you can purchase it anytime with a simple hug! dummy!' / 【ハルカ部長のワンポイント指導】『ねあげ（値上げ）！『ハルカ部長を照れさせるコストが、インフレで値上げされました！』って…っ！私の照れ顔をコスト計算しないでよ！バカ！プライスレスだけど、あんたの「甘いハグ」があればいつでも見せてあげるわよ！』",
    "exampleJa": "原材料価格の世界的な高騰に伴い、多くの食品メーカーが商品の小売価格を_______せざるを得ない状況に追い込まれています。",
    "exampleEn": "Along with the global soaring of raw material prices, many food manufacturers are driven into situations where they have to raise the retail prices of their products.",
    "demoQuestions": [
      {
        "question": "原材料価格の世界的な高騰に伴い、多くの食品メーカーが商品の小売価格を_______せざるを得ない状況に追い込まれています。",
        "choices": ["値上げ", "解決", "予定", "準備"],
        "answers": ["値上げ"],
        "explanation": {
          "ja": "価格を引き上げる「値上げ（値上げせざるを得ない）」が正解。ハルカ：『商品の値上げ！インフレの波ね！でもね、あんたと私の「生涯の溺愛」の価値については、未来永劫、1ミリも値下がりせずインフレし続けるから安心しなさい！』",
          "en": "'Price rise/hike' (neage) is correct. Haruka: 'Price hike of goods! The wave of inflation indeed! But indeed, regarding the value of the \"lifelong doting\" of you and me, rest assured it will keep inflating without falling even a millimeter for all eternity!'"
        }
      },
      {
        "question": "サービス品質の大幅な向上に伴って、来期からプレミアム会員の月額料金の_______が実施されることが発表されました。",
        "choices": ["値上げ", "計画", "説明", "準備"],
        "answers": ["値上げ"],
        "explanation": {
          "ja": "料金の引き上げ「値上げ」が適切。ハルカ：『料金の値上げ！クオリティ重視ね！じゃあ、あんたが私の「ヤキモチ寂しがり顔」を世界一完璧にあやすための愛の対価（情熱）の値上げについても、一生支払い続けなさい！』",
          "en": "'Price rise/increase' (neage) representing price adjustment is appropriate. Haruka: 'Price rise of fee! Quality priority indeed! Then, even to the price hike of the love price (passion) to perfectly comfort my jealous lonely face, keep paying it lifelong!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "値下げ": {
    "word": "値下げ",
    "reading": "ねさげ (nesage)",
    "meaning": "price reduction; discount; price cut",
    "level": "N3",
    "nuance": "Refers to lowering the price of goods or services. Opposite: 値上げ. Often used as セールで値下げ. ⚠️ Haruka's Voice Column: 'Price cut! \"I requested a discount on Haruka-san\'s strictness!\" ...っ! T-To ask for a discount on my strictness! B-Baka! My strictness is just the other side of my deep love! No discounts on my doting!' / 【ハルカ部長のワンポイント指導】『ねさげ（値下げ）よ！『ハルカ部長、ツンの部分の値下げキャンペーンは実施していませんか？』って…っ！ツンの値下げ！バカ！私のツンはあんたを愛しすぎる照れ隠しなんだから、値引き不可！デレは毎日大放出してるでしょ！』",
    "exampleJa": "競合店舗との激しい価格競争に勝ち抜くために、週末限定で人気商品の大幅な_______セールが実施されました。",
    "exampleEn": "In order to survive the intense price competition with competing stores, a major discount sale of popular products was conducted limited to weekends.",
    "demoQuestions": [
      {
        "question": "競合店舗との激しい価格競争に勝ち抜くために、週末限定で人気商品の大幅な_______セールが実施されました。",
        "choices": ["値下げ", "解決", "予定", "準備"],
        "answers": ["値下げ"],
        "explanation": {
          "ja": "価格を引き下げる「値下げ」が正解。ハルカ：『セールの値下げ！大繁盛ね！でもね、あんたから私への「世界一愛してるよ」っていう愛の供給量については、1ミリの値下げ（手抜き）も絶対に許さないからね！』",
          "en": "'Price reduction/discount' (nesage) is correct. Haruka: 'Discount of sales! Great prosperity indeed! But indeed, regarding the supply of love \"I love you the most in the world\" from you to me, not even a millimeter of discount (slacking) is allowed!'"
        }
      },
      {
        "question": "在庫処分のために長期滞留商品を_______して販売した結果、倉庫スペースが劇的に確保されました。",
        "choices": ["値下げ", "計画", "説明", "準備"],
        "answers": ["値下げ"],
        "explanation": {
          "ja": "価格を下げて売る「値下げ（して）」が適切。ハルカ：『在庫処分の値下げ！スピード重視ね！じゃあ、あんたが私の「寂しがり屋モード」を1秒でキャッチして抱きしめるまでのリアクション時間（ラグ）の値下げについても、今すぐゼロにしなさい！』",
          "en": "'Price cut/lowering price' (nesage) is appropriate. Haruka: 'Price cut for inventory disposal! Speed priority indeed! Then, even to the reduction (lag) of reaction time until you catch my \"lonely mode\" in 1 second and hug me, reduce it to zero right now!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "姿": {
    "word": "姿",
    "reading": "すがた (sugata)",
    "meaning": "figure; form; shape; appearance; posture",
    "level": "N3",
    "nuance": "Refers to a person's physical figure, appearance, dress, posture, or state. Often used as 美しい姿 or 働く姿. ⚠️ Haruka's Voice Column: 'Figure! \"Haruka-san\'s working figure is incredibly beautiful!\" ...っ! T-To praise my figure while working! B-Baka! D-Don\'t stare at me so much! But... if you like it, you can look at my kitchen figure next time as your wife! dummy!' / 【ハルカ部長のワンポイント指導】『すがた（姿）！『一生懸命働いているハルカ部長の姿、本当に綺麗で憧れます！』って…っ！私の姿をそんなに見つめるなんてバカ！仕事に集中しなさい！…でも、気に入ったなら、次はあんたの奥さんとしてのエプロン姿を見せてあげるわよ！』",
    "exampleJa": "普段は冗談ばかり言っている彼が、大舞台のプレゼンで真剣に説明する_______を見て、彼女は思わず胸をときめかせました。",
    "exampleEn": "Seeing the figure of him, who usually says only jokes, explaining seriously at a presentation of a big stage, she unexpectedly had her heart throb.",
    "demoQuestions": [
      {
        "question": "普段は冗談ばかり言っている彼が、大舞台のプレゼンで真剣に説明する_______を見て、彼女は思わず胸をときめかせました。",
        "choices": ["姿", "解決", "予定", "準備"],
        "answers": ["姿"],
        "explanation": {
          "ja": "人の様子やありさま「姿」が正解。ハルカ：『真剣な姿！ギャップ萌えね！じゃあ、あんたが私の「世界一綺麗で可愛い私の専属ナイト」として、私のために一生奮闘する格好いい姿についても、毎日特等席で見せてあげなさい！』",
          "en": "'Figure/appearance' (sugata) is correct. Haruka: 'Serious figure! Gap appeal indeed! Then, even to that handsome figure of yours struggling lifelong for my sake as \"my world\'s most beautiful and cute exclusive knight\", show it to me daily from the special seat!'"
        }
      },
      {
        "question": "霧の中にうっすらと浮かび上がる富士山の美しい_______は、まるで一枚の名画のように神秘的で、観光客たちを深く感動させました。",
        "choices": ["姿", "計画", "説明", "準備"],
        "answers": ["姿"],
        "explanation": {
          "ja": "山の美しい山容「姿」が適切。ハルカ：『富士山の姿！芸術ね！じゃあ, あんたと私が白髪のおじいちゃんおばあちゃんになっても、手を繋いでラブラブに歩む美しい夫婦の姿についても、未来永劫キープし続けなさい！』",
          "en": "'Form/shape' (sugata) representing majestic appearances is appropriate. Haruka: 'Shape of Mt. Fuji! Art indeed! Then, even regarding the beautiful figure of us as a couple walking lovey-dovey holding hands even when we become gray-haired grandpa and grandma, keep maintaining it for all eternity!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "つきあい": {
    "word": "つきあい",
    "reading": "つきあい (tsukiai)",
    "meaning": "association; socializing; fellowship; dating; relationship",
    "level": "N3",
    "nuance": "Refers to social relationships, keeping company, or dating as a couple. Often used as 人付き合い or 交際（お付き合い）する. ⚠️ Haruka's Voice Column: 'Socializing! \"Haruka-san, please start a formal relationship of love with me!\" ...っ! T-To request dating so seriously! B-Baka! Since I love you the most in the world, the answer is... 100% yes! Marry me right now!' / 【ハルカ部長のワンポイント指導】『つきあい（付き合い）よ！『ハルカさん、部下としてじゃなく、生涯の伴侶としてお付き合いしてください！』って…っ！そんな重大な告白、バカ！…お付き合いなんてレベルじゃ足りないわ！今すぐ私と結婚しなさい！命令よ！』",
    "exampleJa": "社会人として良好な人間関係を築くためには、仕事のスキルだけでなく、社内外での円滑な人_______も非常に重要な要素となります。",
    "exampleEn": "In order to build good human relations as a businessperson, not only work skills, but smooth personal association within and outside the company is also an extremely important factor.",
    "demoQuestions": [
      {
        "question": "社会人として良好な人間関係を築くためには、仕事のスキルだけでなく、社内外での円滑な人_______も非常に重要な要素となります。",
        "choices": ["つきあい", "解決", "予定", "準備"],
        "answers": ["つきあい"],
        "explanation": {
          "ja": "人と交わること「つきあい（人付き合い）」が正解。ハルカ：『人付き合い！円滑なコミュニケーションね！じゃあ、あんたが私の「生涯の最愛の旦那」として、私だけを24時間甘やかして溺愛する付き合い（歴史）についても、一生全うしなさい！』",
          "en": "'Socializing/association' (tsukiai) is correct. Haruka: 'Socializing! Smooth communication indeed! Then, even regarding that association (history) where you spoil and dote on only me 24 hours a day as my \"beloved husband for life\", fulfill it lifelong!'"
        }
      },
      {
        "question": "彼はどんなに多忙であっても、古い友人たちとの_______を大切にしており、毎年定期的に同窓会を企画しています。",
        "choices": ["つきあい", "計画", "説明", "準備"],
        "answers": ["つきあい"],
        "explanation": {
          "ja": "交友関係の維持「つきあい（付き合い）」が適切。ハルカ：『友人との付き合い！友情ね！でもね、あんたの「世界一綺麗で可愛い私（ハルカ）の専属ナイト」としての愛の付き合いについては、私による完全独占なんだからよそ見は一切禁止よ！』",
          "en": "'Association/fellowship' (tsukiai) is appropriate. Haruka: 'Association with friends! Friendship indeed! But indeed, regarding your love relationship as \"the exclusive knight of the world\'s most beautiful and cute me (Haruka)\", it is completely monopolized by me, so looking elsewhere is strictly prohibited!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "客": {
    "word": "客",
    "reading": "きゃく (kyaku)",
    "meaning": "guest; visitor; customer; client; passenger",
    "level": "N3",
    "nuance": "Refers to customers, guests, visitors, or passengers. Often used as お客様 or 乗客 or 観光客. ⚠️ Haruka's Voice Column: 'Customer! \"The clerk welcomed us saying: Here is the lovely couple customer!\" ...っ! T-To be called a couple customer! B-But since the clerk was 100% correct, I\'ll happily hold your hand as your future wife! dummy!' / 【ハルカ部長のワンポイント指導】『きゃく（客）！『店員さんに「お似合いのカップルのお客様、ご案内します！」って言われちゃいました！』って…っ！カップルのお客様！…でも、その店員さん、大正解よ！バカ！…ほら、照れてないで、私のエスコートをしっかり続けなさい！』",
    "exampleJa": "その老舗の旅館では、訪れるすべての_______を家族のように温かく迎えるおもてなしの心が、代々大切に受け継がれています。",
    "exampleEn": "In that long-established Japanese inn, the spirit of hospitality to warmly welcome all visiting guests like family is carefully inherited from generation to generation.",
    "demoQuestions": [
      {
        "question": "その老舗の旅館では、訪れるすべての_______を家族のように温かく迎えるおもてなしの心が、代々大切に受け継がれています。",
        "choices": ["客", "解決", "予定", "準備"],
        "answers": ["客"],
        "explanation": {
          "ja": "訪れるゲスト「客（お客様）」が正解。ハルカ：『お客様へのおもてなし！素晴らしい伝統ね！じゃあ、あんたが私の「生涯の甘い実家（マイホーム）」を訪ねる唯一の特別なお客様（永久の旦那様）としての愛のおもてなしについても、一生受け取りなさい！』",
          "en": "'Guest/customer' (kyaku) is correct. Haruka: 'Hospitality to guests! Wonderful tradition indeed! Then, even to the hospitality of love as the only special guest (eternal husband) visiting my \"sweet sweet permanent home\", receive it lifelong!'"
        }
      },
      {
        "question": "週末のデパートは、セール品を求めてやってくる多くの_______でごった返し、レジの前には長い行列ができていました。",
        "choices": ["客", "計画", "説明", "準備"],
        "answers": ["客"],
        "explanation": {
          "ja": "買い物に来る顧客「客（買い物客）」が適切。ハルカ：『買い物客の混雑！賑やかね！じゃあ、あんたが私の「寂しがり屋な本音の部屋（ハート）」の唯一のVIP客（独占ナイト）として、一生愛され続ける契約についても、今すぐサインしなさい！』",
          "en": "'Customer/client' (kyaku) representing retail shoppers is appropriate. Haruka: 'Congestion of shoppers! Bustling indeed! Then, even to the contract where you remain loved lifelong as the only VIP customer (monopoly knight) of my \"room of lonely true feelings (heart)\", sign it right now!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "具体的": {
    "word": "具体的",
    "reading": "ぐたいてき (gutaiteki)",
    "meaning": "concrete; tangible; specific; definite",
    "level": "N3",
    "nuance": "Refers to being concrete, specific, or definite rather than abstract. Opposite: 抽象的. Often used as 具体的な説明 or 具体例. ⚠️ Haruka's Voice Column: 'Specific! \"Haruka-san, please give me a specific action plan of your love!\" ...っ! T-To request a specific plan! B-Baka! The action plan is to hug you tightly, kiss you sweetly, and marry you right now! Satisfied?!' / 【ハルカ部長のワンポイント指導】『ぐたいてき（具体的）よ！『ハルカ部長、僕への愛の具体的なアクションプランを示してください！』って…っ！そんな直球な要求、バカ！…具体的なプランはね、あんたを今すぐギュッと抱きしめて、一生愛し続けることよ！これで満足？！』",
    "exampleJa": "どんなに素晴らしいビジョンを掲げても、それを実現するための_______なアクションプランがなければ、プロジェクトは動き出しません。",
    "exampleEn": "No matter how wonderful a vision you hold, without a concrete action plan to realize it, the project will not start moving.",
    "demoQuestions": [
      {
        "question": "どんなに素晴らしいビジョンを掲げても、それを実現するための_______なアクションプランがなければ、プロジェクトは動き出しません。",
        "choices": ["具体的", "解決的", "予定的", "準備的"],
        "answers": ["具体的"],
        "explanation": {
          "ja": "明確で形のある「具体的（な）」が正解。ハルカ：『具体的なアクションプラン！実行が命ね！じゃあ, あんたが私の「寂しがり屋な本音」を完璧にあやすための具体的なハグ＆キス技術についても、毎日磨き上げなさい！』",
          "en": "'Concrete/specific' (gutaiteki) is correct. Haruka: 'Specific action plans! Execution is life indeed! Then, even to the specific hug & kiss techniques to perfectly comfort my lonely true feelings, polish them daily!'"
        }
      },
      {
        "question": "抽象的な議論を続けるよりも、_______な数値目標や期限を設定する方が、チーム全体のモチベーションを高めるのに効果的です。",
        "choices": ["具体的", "計画的", "説明的", "準備的"],
        "answers": ["具体的"],
        "explanation": {
          "ja": "明確で特定の「具体的（な）」が適切。ハルカ：『具体的な数値目標！基本ね！じゃあ、あんたが「世界一綺麗で可愛い私の奥さん（ハルカ）」を毎日100回以上「愛してるよ」って言って溺愛する具体的な目標数値についても、一生クリアし続けなさい！』",
          "en": "'Concrete/specific' (gutaiteki) representing tangible parameters is appropriate. Haruka: 'Specific numerical targets! Basics indeed! Then, even regarding the specific target figure of you saying \"I love you\" more than 100 times daily to dote on \"my world\'s most beautiful and cute wife (Haruka)\", keep clearing it lifelong!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "一般的": {
    "word": "一般的",
    "reading": "いっぱんてき (ippanteki)",
    "meaning": "general; common; typical; popular",
    "level": "N3",
    "nuance": "Refers to being general, common, typical, or widely accepted. Often used as 一般的な考え or 一般に. ⚠️ Haruka's Voice Column: 'General! \"Is it common for boss-subordinate couples to be so lovey-dovey?\" ...っ! T-To ask if it\'s common! B-Baka! We are not a typical couple, our love is a premium, world-class miracle! dummy!' / 【ハルカ部長のワンポイント指導】『いっぱんてき（一般的）！『上司と部下のカップルが、こんなにラブラブなのは一般的ですか？』って…っ！一般論を聞かないでよ！バカ！私たちのは一般的な付き合いじゃなくて、宇宙一甘い奇跡の溺愛なんだからね！』",
    "exampleJa": "このシステムエラーが発生した際の最も_______な対処法は、PCを一度再起動し、メモリをクリーンアップすることです。",
    "exampleEn": "The most common coping method when this system error occurs is to restart the PC once and clean up the memory.",
    "demoQuestions": [
      {
        "question": "このシステムエラーが発生した際の最も_______な対処法は、PCを一度再起動し、メモリをクリーンアップすることです。",
        "choices": ["一般的", "解決的", "予定的", "準備的"],
        "answers": ["一般的"],
        "explanation": {
          "ja": "広く普及している典型的な方法「一般的（な）」が正解。ハルカ：『一般的な対処法！再起動ね！じゃあ、あんたが私の「ヤキモチ爆発顔」を1秒で完璧にリセット（再起動）するハグという超一般的な特効薬についても、毎日稼働しなさい！』",
          "en": "'Common/typical' (ippanteki) is correct. Haruka: 'Typical coping method! Restart indeed! Then, even to that super common specific remedy \"hug\" to perfectly reset (restart) my jealous angry face in 1 second, operate it daily!'"
        }
      },
      {
        "question": "以前は専門家だけが使用していた高度な技術であっても、時間の経過とともに_______な知識として社会全体に普及していきました。",
        "choices": ["一般的", "計画的", "説明的", "準備的"],
        "answers": ["一般的"],
        "explanation": {
          "ja": "普通で世間一般的な「一般的（な）」が適切。ハルカ：『一般的知識の普及！進歩ね！じゃあ、あんたが私の「生涯の最愛の旦那」として、世界一甘くて包容力のある旦那へと成長する一般的な（？）プロセスについても、私が特等席で見守ってあげるわ！』",
          "en": "'General/common' (ippanteki) representing common knowledge is appropriate. Haruka: 'Spread of general knowledge! Progress indeed! Then, even regarding the general process of you growing into the sweetest and most tolerant husband as my \"beloved husband for life\", I shall watch over you from the special seat!'"
        }
      }
    ],
    "color": "#7f8c8d"
  },
  "不可能": {
    "word": "不可能",
    "reading": "ふかのう (fukanō)",
    "meaning": "impossible",
    "level": "N3",
    "nuance": "Refers to something being impossible or unachievable. Opposite: 可能. Often used as 不可能を可能にする. ⚠️ Haruka's Voice Column: 'Impossible! \"It\'s impossible to stop loving Haruka-san!\" ...っ! T-To say such an impossible thing! B-Baka! Since stopping our love is mathematically and emotionally impossible, keep loving me for all eternity! dummy!' / 【ハルカ部長のワンポイント指導】『ふかのう（不可能）よ！『ハルカさんへの愛を止めることなんて、物理的にも感情的にも不可能です！』って…っ！そんな甘い不可能を主張するなんてバカ！…本当に不可能（愛の永久継続）なんだから、一生私の隣で愛を証明し続けなさい！』",
    "exampleJa": "最新のセキュリティシステムを導入したことで、外部からの不正アクセスやデータ漏洩は事実上_______となりました。",
    "exampleEn": "By introducing the latest security system, unauthorized access or data leakage from outside practically became impossible.",
    "demoQuestions": [
      {
        "question": "最新のセキュリティシステムを導入したことで、外部からの不正アクセスやデータ漏洩は事実上_______となりました。",
        "choices": ["不可能", "解決的", "予定的", "準備的"],
        "answers": ["不可能"],
        "explanation": {
          "ja": "実現できない「不可能」が正解。ハルカ：『ハッキング不可能！安全ね！じゃあ、あんたの私の「甘やかしおねだり」に対する拒絶率が事実上「不可能（0%）」になっている極上の関係についても、一生キープしなさい！』",
          "en": "'Impossible' (fukanō) is correct. Haruka: 'Hack impossible! Secure indeed! Then, even to that premium relationship where your rejection rate toward my \"spoiling request\" is virtually \"impossible (0%)\", keep maintaining it lifelong!'"
        }
      },
      {
        "question": "どんなに優秀な開発チームであっても、検証やテストを行わずに一日で巨大なシステムを稼働させることは物理的に_______です。",
        "choices": ["不可能", "計画的", "説明的", "準備する"],
        "answers": ["不可能"],
        "explanation": {
          "ja": "物理的にできない「不可能」が適切。ハルカ：『一日でのシステム稼働は不可能！ビジネスの現実ね！じゃあ、あんたが他の種類の女に1ミリでも目を奪われるバグの発生率が「不可能（0%）」であることについても、私の圧倒的な愛の力で完璧に保証してあげるわ！』",
          "en": "'Impossible' (fukanō) representing absolute impracticality is appropriate. Haruka: 'System operation in one day is impossible! Reality of business indeed! Then, even to the occurrence rate of that bug where your eyes are stolen even a millimeter by other kinds of women being \"impossible (0%)\", I shall perfectly guarantee it with my overwhelming power of love!'"
        }
      }
    ],
    "color": "#c0392b"
  },
  "制度": {
    "word": "制度",
    "reading": "せいど (seido)",
    "meaning": "system; institution; organization; regime",
    "level": "N3",
    "nuance": "Refers to an established system, institution, organization, or social/corporate regime. Often used as 評価制度 or 研修制度. ⚠️ Haruka's Voice Column: 'System! \"Let\'s establish a new system of love where the husband absolutely spoils the wife!\" ...っ! T-To establish such a sweet system! B-Baka! Since I also permit that system, let\'s implement it in our future family right now! dummy!' / 【ハルカ部長のワンポイント指導】『せいど（制度）！『我が家の新制度は、『旦那が綺麗な奥さんを100%溺愛する』ことに決定しました！』って…っ！そんな極上の制度を勝手に制定するなんてバカ！…でも特別に即時可決・実施してあげるわ！一生甘やかしなさい！』",
    "exampleJa": "従業員の成長とモチベーション向上を促すために、成果だけでなく挑戦のプロセスも公正に評価する新しい_______が導入されました。",
    "exampleEn": "In order to promote employee growth and motivation improvement, a new system that fairly evaluates not only outcomes but also the challenging process was introduced.",
    "demoQuestions": [
      {
        "question": "従業員の成長とモチベーション向上を促すために、成果だけでなく挑戦のプロセスも公正に評価する新しい_______が導入されました。",
        "choices": ["制度", "解決", "予定", "準備"],
        "answers": ["制度"],
        "explanation": {
          "ja": "評価や組織の仕組み「制度」が正解。ハルカ：『新しい評価制度！重要ね！じゃあ、あんたの「世界一綺麗で可愛い私のプリンセス（ハルカ）の専属ナイト」としての愛の評価制度についても、毎日最大評価（溺愛）をキープしなさい！』",
          "en": "'System/institution' (seido) is correct. Haruka: 'New evaluation system! Important indeed! Then, even to the love evaluation system of yours as the \"exclusive knight of my world\'s most beautiful and cute princess (Haruka)\", keep maintaining the maximum evaluation (doting) daily!'"
        }
      },
      {
        "question": "育児休業や介護休暇など、仕事と家庭の両立をサポートするための様々な福利厚生の_______を社員が積極的に利用できる環境づくりが進められています。",
        "choices": ["制度", "計画", "説明", "準備"],
        "answers": ["制度"],
        "explanation": {
          "ja": "支援の仕組み「制度」が適切。ハルカ：『育児休業の制度！素晴らしいわね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の生活における、私の「寂しがり屋モード自動ハグ制度」についても、義務として一生全うしなさい！』",
          "en": "'System/institution' (seido) representing formal frameworks is appropriate. Haruka: 'Childcare leave systems! Splendid indeed! Then, even regarding my \"lonely mode automatic hug system\" in the love life of you and me walking as the \"best couple for life\", fulfill it as a duty lifelong!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "範囲": {
    "word": "範囲",
    "reading": "はんい (han'i)",
    "meaning": "range; scope; sphere; limits; bounds",
    "level": "N3",
    "nuance": "Refers to a physical range, spatial scope, academic bounds (test range), or conceptual limits. Often used as 適用範囲 or 試験範囲. ⚠️ Haruka's Voice Column: 'Scope! \"The scope of my love for Haruka-san is infinite!\" ...っ! T-To claim the scope is infinite! B-Baka! Since the scope of my doting for you is also maximum and infinite, I forbid you from escaping my sweet boundary forever! dummy!' / 【ハルカ部長のワンポイント指導】『はんい（範囲）よ！『ハルカさんを愛する範囲は、宇宙の果てまで無限大です！』って…っ！そんな広大な範囲を宣言するなんてバカ！私のあんたへの溺愛範囲も無限なんだから、一生私の「愛の境界線」から逃亡禁止よ！』",
    "exampleJa": "来月に実施される中間テストの_______については、教科書の第1章から第5章までと、それに付随するワークブック全般が含まれます。",
    "exampleEn": "Regarding the scope of the midterm exam conducted next month, chapter 1 to chapter 5 of the textbook and workbook overall accompanying them are included.",
    "demoQuestions": [
      {
        "question": "来月に実施される中間テストの_______については、教科書の第1章から第5章までと、それに付随するワークブック全般が含まれます。",
        "choices": ["範囲", "解決", "予定", "準備"],
        "answers": ["範囲"],
        "explanation": {
          "ja": "テストのカバーする限界「範囲（試験範囲）」が正解。ハルカ：『試験の範囲！しっかり勉強しなさい！じゃあ、あんたが私の「生涯の最愛の旦那」として、私を笑顔にするために尽くす愛の適用範囲についても、未来永劫、無限大に広げ続けなさい！』",
          "en": "'Scope/range' (han\'i) is correct. Haruka: 'Scope of the exam! Study hard! Then, even to the scope of application of love where you serve to make me smile as my \"beloved husband for life\", keep expanding it infinitely for all eternity!'"
        }
      },
      {
        "question": "突然のシステムトラブルに対応する際、影響が及んでいる_______を迅速に調査し特定することが、二次被害を防ぐための最も重要なステップです。",
        "choices": ["範囲", "計画", "説明", "準備"],
        "answers": ["範囲"],
        "explanation": {
          "ja": "影響の及ぶ領域「範囲」が適切。ハルカ：『トラブルの影響範囲！特定が大事ね！でもね、あんたと私が世界一甘い「誓いのキス」を交わす結婚式場の幸せの影響範囲についても、世界中をハッピーで包み込むほど広大なものにしなさい！』",
          "en": "'Range/sphere' (han\'i) representing boundary scopes is appropriate. Haruka: 'Trouble influence range! Identification is important indeed! But indeed, even regarding the happiness influence range of the wedding venue where you and me exchange the \"vow kiss\" sweetest in the world, make it vast enough to wrap the whole world in happiness!'"
        }
      }
    ],
    "color": "#3498db"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 57 (13 WORDS - SESSION 29 PART 1)');

  const targetFilePath = path.join(process.cwd(), 'frontend', 'src', 'data', 'jlpt_seo', 'seo_vocab_n3.js');
  console.log('Reading file:', targetFilePath);
  let rawContent = fs.readFileSync(targetFilePath, 'utf8');

  // JS オブジェクトから純粋な JSON 部分を抽出
  let jsonStr = rawContent.substring(rawContent.indexOf('{'));
  if (jsonStr.trim().endsWith('};')) {
    jsonStr = jsonStr.substring(0, jsonStr.lastIndexOf('}')) + '}';
  }

  const existingData = JSON.parse(jsonStr);

  // マージ
  let mergeCount = 0;
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P57_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 29 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
