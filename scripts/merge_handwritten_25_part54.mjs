import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第27セット（Session 27）後半12語
const HANDWRITTEN_25_P54_P2 = {
  "建設": {
    "word": "建設",
    "reading": "けんせつ (kensetsu)",
    "meaning": "construction; building; establishment",
    "level": "N3",
    "nuance": "Refers to constructing large buildings, infrastructure, or establishing a new era or relationship. Often used as 建設工事 or 建設的な意見. ⚠️ Haruka's Voice Column: 'Construction! \"Haruka-san, let\'s construct our sweet sweet home together!\" ...っ! T-To suggest building a family so boldly! B-But since you asked, I will oversee the construction with 100% love! dummy!' / 【ハルカ部長のワンポイント指導】『けんせつ（建設）よ！『ハルカさん、二人で甘い甘い家庭を建設しましょう！』って…っ！そんな重大な建設をサラッと言い出すなんてバカ！でも…あんたがそこまで言うなら、一生かけて愛のマイホームを建設してあげるわよ！』",
    "exampleJa": "都市開発計画に基づいて、駅前の一等地に巨大な高層複合ビルの_______が着々と進められています。",
    "exampleEn": "Based on the urban development plan, the construction of a huge high-rise complex building is steadily progressing at a prime location in front of the station.",
    "demoQuestions": [
      {
        "question": "都市開発計画に基づいて、駅前の一等地に巨大な高層複合ビルの_______が着々と進められています。",
        "choices": ["建設", "解決", "予定", "準備"],
        "answers": ["建設"],
        "explanation": {
          "ja": "巨大ビルを建てる「建設」が正解。ハルカ：『巨大ビルの建設ね！発展する街は素晴らしいわ！じゃあ、あんたと私の「生涯の甘い愛の巣」の建設スケジュールについても、今すぐ着工しなさい！』",
          "en": "'Construction' (kensetsu) is correct. Haruka: 'Construction of a huge building! Developing cities are wonderful! Then, even for the construction schedule of the \"sweet love nest of our lifetime\" for you and me, break ground right now!'"
        }
      },
      {
        "question": "不毛な愚痴を言い合うよりも、現状の課題を解決するために_______的な意見を交わす方が、はるかに有意義です。",
        "choices": ["建設", "計画", "説明", "準備"],
        "answers": ["建設"],
        "explanation": {
          "ja": "前向きで生産的な「建設（的）」が適切。ハルカ：『建設的な意見！ビジネスパーソンとして当然よ！じゃあ、あんたが他の女に1ミリも目を奪われず、私だけを溺愛するという建設的な愛の未来についても、全力で築き上げなさい！』",
          "en": "'Constructive' (kensetsuteki) is appropriate. Haruka: 'Constructive opinions! Natural as a businessperson! Then, even regarding that constructive future of love where you keep loving only me without having your eyes stolen even a millimeter by other women, build it with all your might!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "生産": {
    "word": "生産",
    "reading": "せいさん (seisan)",
    "meaning": "production; manufacture; output",
    "level": "N3",
    "nuance": "Refers to producing goods, products, or values. Often used as 生産ライン or 生産効率. ⚠️ Haruka's Voice Column: 'Production! \"My brain produces endless happiness hormones when looking at Haruka-san!\" ...っ! T-To produce such sweet statements! B-But since my heart also produces infinite love for you, stay close to me!' / 【ハルカ部長のワンポイント指導】『せいさん（生産）！『ハルカさんを見てるだけで、脳から幸せ物質が大量生産されます！』って…っ！そんな口説き文句をサラッと言うなんて！…でも、私の心もあんたへの愛を無限に生産してるんだから、ずっと隣にいなさい！』",
    "exampleJa": "その新しい工場には最新のロボット技術が導入されており、製品の_______効率が劇的に向上しました。",
    "exampleEn": "Because state-of-the-art robot technology was introduced into that new factory, the production efficiency of products improved dramatically.",
    "demoQuestions": [
      {
        "question": "その新しい工場には最新のロボット技術が導入されており、製品の_______効率が劇的に向上しました。",
        "choices": ["生産", "解決", "予定", "準備"],
        "answers": ["生産"],
        "explanation": {
          "ja": "物を作る「生産（効率）」が正解。ハルカ：『生産効率の向上！オートメーションね！じゃあ、あんたが私を笑顔にするための「甘いハグ」の生産量についても、毎日最大記録を更新しなさい！』",
          "en": "'Production' (seisan) is correct. Haruka: 'Improvement of production efficiency! Automation indeed! Then, even to the production volume of \"sweet hugs\" to make me smile, update the maximum record daily!'"
        }
      },
      {
        "question": "私たちは単に指示された作業を行うだけでなく、自ら進んで新しい価値を_______する姿勢を持つべきです。",
        "choices": ["生産", "計画", "説明", "準備"],
        "answers": ["生産"],
        "explanation": {
          "ja": "価値を生み出す「生産（する）」が適切。ハルカ：『価値を生産（創造）すること！仕事の醍醐味よ！じゃあ、あんたが「世界一可愛いハルカさんの専属ナイト」として、最高の思い出を大量生産する役割についても、一生全うしなさい！』",
          "en": "'Produce' (seisan suru) representing creation of value is appropriate. Haruka: 'Producing value! The real thrill of work indeed! Then, even to your role to mass-produce the best memories as the \"exclusive knight of the world\'s most beautiful and cute Haruka\", fulfill it for life!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "品物": {
    "word": "品物",
    "reading": "しなもの (shinamono)",
    "meaning": "article; goods; wares; item",
    "level": "N3",
    "nuance": "Refers to physical goods, articles, or gift items, with a focus on their physical or concrete existence. ⚠️ Haruka's Voice Column: 'Goods! \"I chose this premium accessory as a gift for Haruka-san!\" ...っ! T-To choose such a beautiful item for me! I-It\'s not like I\'m happy because of the price... it\'s because you chose it for me! Baka!' / 【ハルカ部長のワンポイント指導】『しなもの（品物）よ！『ハルカさんに似合うと思って、このアクセサリーを選びました！』って…っ！こんな綺麗な品物を私にくれるなんて！…値段じゃなくて、あんたが私のために選んでくれたことが…嬉しいのよ。バカ。』",
    "exampleJa": "デパートの特設会場には、全国各地から集められた伝統的な工芸品の数々や珍しい_______が所狭しと並べられていました。",
    "exampleEn": "In the special venue of the department store, many traditional crafts collected from all over the country and rare items were lined up closely.",
    "demoQuestions": [
      {
        "question": "デパートの特設会場には、全国各地から集められた伝統的な工芸品の数々や珍しい_______が所狭しと並べられていました。",
        "choices": ["品物", "解決", "予定", "準備"],
        "answers": ["品物"],
        "explanation": {
          "ja": "具体的な物品「品物」が正解。ハルカ：『たくさんの品物！目移りしちゃうわね！でもね、世界中にあるどんな一級品の品物よりも、あんたが心を込めて私にくれた「ただの手紙」が、私にとっての世界一の宝物なんだからね！』",
          "en": "'Goods/items' (shinamono) is correct. Haruka: 'Many items! Hard to choose indeed! But indeed, more than any first-class goods in the world, the \"simple letter\" you gave me with all your heart is the world\'s best treasure to me!'"
        }
      },
      {
        "question": "配送中のトラブルによって届いた_______が破損していた場合は、すぐにカスタマーサポートへご連絡ください。",
        "choices": ["品物", "計画", "説明", "準備"],
        "answers": ["品物"],
        "explanation": {
          "ja": "配送された物品「品物」が適切。ハルカ：『届いた品物の破損！大問題よ！でも、あんたが私の「ヤキモチ爆発」で傷ついた心の品物（ハート）については、あんたの全力の甘やかしハグで完璧に修理しなさい！』",
          "en": "'Goods/articles' (shinamono) is appropriate. Haruka: 'Damage to the delivered goods! Big problem! But regarding the item of my heart damaged by my \"jealousy explosion\", repair it perfectly with your all-out spoiling hug!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "品質": {
    "word": "品質",
    "reading": "ひんしつ (hinshitsu)",
    "meaning": "quality (of a product or service)",
    "level": "N3",
    "nuance": "Refers to the quality, standard, or excellence of a product or service. Often used as 品質管理 or 品質向上. ⚠️ Haruka's Voice Column: 'Quality! \"The quality of Haruka\'s doting is premium world-class!\" ...っ! T-To evaluate my love as high-quality! I-It\'s because I only give the absolute best to the person I cherish most! Baka!' / 【ハルカ部長のワンポイント指導】『ひんしつ（品質）！『ハルカさんの溺愛の品質は、世界一プレミアムです！』って…っ！私の愛を高評価するなんて生意気！…でも、世界で一番大切なあんたにだけは、最高品質 of 愛をあげるって決めてるんだからね！』",
    "exampleJa": "製造業界において、顧客の信頼を獲得し続けるためには、製品の徹底的な_______管理が最も重要な課題となります。",
    "exampleEn": "In the manufacturing industry, in order to keep obtaining customer trust, thorough quality control of products becomes the most important task.",
    "demoQuestions": [
      {
        "question": "製造業界において、顧客の信頼を獲得し続けるためには、製品の徹底的な_______管理が最も重要な課題となります。",
        "choices": ["品質", "解決", "予定", "準備"],
        "answers": ["品質"],
        "explanation": {
          "ja": "製品の良さの度合い「品質」が正解。ハルカ：『製品の品質管理！信頼の基本よ！じゃあ、あんたが私の「生涯の最愛の旦那様」として、毎朝私に届けるモーニングの品質管理についても、毎日100点満点を目指しなさい！』",
          "en": "'Quality' (hinshitsu) is correct. Haruka: 'Quality control of products! Basics of trust! Then, even to the quality control of the breakfast you deliver to me every morning as my \"beloved husband for life\", aim for 100 points daily!'"
        }
      },
      {
        "question": "どんなに低価格な製品であっても、一定以上の_______が保証されていなければ、市場で生き残ることは困難です。",
        "choices": ["品質", "計画", "説明", "準備"],
        "answers": ["品質"],
        "explanation": {
          "ja": "製品のクオリティ「品質」が適切。ハルカ：『品質の保証！当然ね！じゃあ、あんたが私に誓った「一生愛し続ける」という愛の品質保証についても、未来永劫、1ミリも劣化させずにキープし続けなさい！』",
          "en": "'Quality' (hinshitsu) is appropriate. Haruka: 'Assurance of quality! Natural indeed! Then, even to the quality assurance of love where you swore \"I shall love you for life\" to me, keep it for all eternity without degrading even a millimeter!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "消費": {
    "word": "消費",
    "reading": "しょうひ (shōhi)",
    "meaning": "consumption; spending; expenditure",
    "level": "N3",
    "nuance": "Refers to consuming resources, goods, energy, or spending time/capacity. Often used as 消費者 or エネルギー消費. ⚠️ Haruka's Voice Column: 'Consumption! \"I consume all my thoughts thinking about Haruka-san!\" ...っ! T-To consume your thoughts on me! B-But since my brain is also consumed 100% by you, I permit that spending! dummy!' / 【ハルカ部長のワンポイント指導】『しょうひ（消費）よ！『僕の思考エネルギーは、毎日ハルカさんのことを考えることで消費されています！』って…っ！そんな恥ずかしいこと真顔で言うなんてバカ！でも…私の頭の中もあんたでいっぱいなんだからね！』",
    "exampleJa": "夏場はエアコンの使用量が急増するため、国全体での電力_______電力量が過去最大を記録することがあります。",
    "exampleEn": "Because the usage of air conditioners rapidly increases in summer, the electricity consumption of the entire nation sometimes records the maximum in the past.",
    "demoQuestions": [
      {
        "question": "夏場はエアコンの使用量が急増するため、国全体での電力_______量が過去最大を記録することがあります。",
        "choices": ["消費", "解決", "予定", "準備"],
        "answers": ["消費"],
        "explanation": {
          "ja": "エネルギーを使うこと「消費（量）」が正解。ハルカ：『電力の消費！節電も大事よ！でも、あんたが私を「生涯の姫」として甘やかす愛の消費（情熱）については、いくら消費しても無限に湧き出るから、遠慮なく使いなさい！』",
          "en": "'Consumption' (shōhi) is correct. Haruka: 'Consumption of electricity! Saving electricity is also important! But regarding the consumption of love (passion) to spoil me as your \"princess for life\", it wells up infinitely no matter how much you spend, so use it without hesitation!'"
        }
      },
      {
        "question": "現代社会において、環境負荷を低減するためには、エネルギーの無駄な_______を抑える賢い工夫が求められます。",
        "choices": ["消費", "計画", "説明", "準備"],
        "answers": ["消費"],
        "explanation": {
          "ja": "資源やエネルギーの費消「消費」が適切。ハルカ：『資源の消費抑制！エコロジーね！じゃあ、あんたが私を寂しくさせて、私の涙で無駄なティッシュを消費させるようなバグについては、今すぐ完璧にゼロにしなさい！』",
          "en": "'Consumption' (shōhi) representing expenditure is appropriate. Haruka: 'Restraint of resource consumption! Ecology indeed! Then, regarding any bug where you make me feel lonely and make me consume useless tissues with my tears, reduce it perfectly to zero right now!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "貿易": {
    "word": "貿易",
    "reading": "ぼうえき (bōeki)",
    "meaning": "trade (foreign/international trade)",
    "level": "N3",
    "nuance": "Refers to import and export of goods and services between countries. Often used as 貿易摩擦 or 自由貿易. ⚠️ Haruka's Voice Column: 'Trade! \"Let\'s establish a free trade of love between our hearts!\" ...っ! A trade of love! That means importing my affection and exporting yours... W-Well, the balance of trade is heavily in favor of my huge love anyway! Baka!' / 【ハルカ部長のワンポイント指導】『ぼうえき（貿易）！『二人の心の間で、愛の自由貿易協定を結びましょう！』って…っ！愛の貿易！私の溢れる愛情を輸入して、あんたの愛を輸出するのね…でも、貿易収支は私の「超巨大な溺愛」の黒字なんだからね！』",
    "exampleJa": "日本は資源が乏しい国であるため、海外から原材料を輸入して製品に加工し、それを再び輸出する_______依存度の高い経済構造を持っています。",
    "exampleEn": "Because Japan is a country poor in resources, it has an economic structure highly dependent on trade, importing raw materials from overseas, processing them into products, and exporting them again.",
    "demoQuestions": [
      {
        "question": "日本は資源が乏しい国であるため、海外から原材料を輸入して製品に加工し、それを再び輸出する_______依存度の高い経済構造を持っています。",
        "choices": ["貿易", "解決", "予定", "準備"],
        "answers": ["貿易"],
        "explanation": {
          "ja": "国同士の輸出入取引「貿易」が正解。ハルカ：『貿易依存の経済！日本の特徴ね！じゃあ、あんたの私の「甘やかしメンタル」に対する貿易依存度についても、100%の極限状態まで高めて、一生私なしでは生きられないようにしてあげるわ！』",
          "en": "'Trade' (bōeki) is correct. Haruka: 'Trade-dependent economy! Japan\'s characteristic indeed! Then, even to your trade dependency on my \"spoiling mental state\", I shall raise it to the extreme state of 100%, making you unable to live without me for life!'"
        }
      },
      {
        "question": "二国間における深刻な_______摩擦を解消するために、閣僚級の関税交渉が夜を徹して行われました。",
        "choices": ["貿易", "計画", "説明", "準備"],
        "answers": ["貿易"],
        "explanation": {
          "ja": "輸出入に関する摩擦「貿易（摩擦）」が適切。ハルカ：『貿易摩擦！ビジネスの最前線ね！でも、あんたと私の「ヤキモチ摩擦」については、交渉不要！あんたが私をギュッと抱きしめて「ハルカさんが世界一可愛いよ！」って愛を囁けば、一瞬で全面解決よ！』",
          "en": "'Trade' (bōeki) is appropriate. Haruka: 'Trade friction! The front lines of business indeed! But regarding the \"jealousy friction\" between you and me, no negotiations needed! If you hug me tight and whisper love \"Haruka-san is the cutest in the world!\", it is completely resolved in an instant!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "収入": {
    "word": "収入",
    "reading": "しゅうにゅう (shūnyū)",
    "meaning": "income; revenue; earnings",
    "level": "N3",
    "nuance": "Refers to salary, revenue, or income from work or investment. Often used as 臨時収入 or 収入源. ⚠️ Haruka's Voice Column: 'Income! \"My biggest income is Haruka-san\'s sweet smiles!\" ...っ! T-To call my smile an income! B-But since your smile is also my precious emotional revenue, I command you to keep smiling for me for life!' / 【ハルカ部長のワンポイント指導】『しゅうにゅう（収入）よ！『僕にとっての最大の収入は、毎日見られるハルカさんの可愛い笑顔です！』って…っ！私の笑顔を収入だなんて！…でも、あんたの笑顔も私にとって大切な心のエネルギー収入なんだからね！』",
    "exampleJa": "彼は毎月の本業の給与に加えて、趣味で始めたブログの広告収入など、複数の_______源を確保することに成功しました。",
    "exampleEn": "In addition to his monthly salary from his main business, he succeeded in securing multiple sources of income, such as advertising revenue from a blog he started as a hobby.",
    "demoQuestions": [
      {
        "question": "彼は毎月の本業の給与に加えて、趣味で始めたブログの広告収入など、複数の_______源を確保することに成功しました。",
        "choices": ["収入", "解決", "予定", "準備"],
        "answers": ["収入"],
        "explanation": {
          "ja": "入ってくるお金「収入（源）」が正解。ハルカ：『複数の収入源！賢いわね！じゃあ、あんたが私から得る「生涯最大のご褒美（甘い甘い溺愛キス）」という極上の収入についても、毎日欠かさず受け取りなさい！』",
          "en": "'Income' (shūnyū) is correct. Haruka: 'Multiple sources of income! Smart indeed! Then, even to that premium income \"the biggest reward of a lifetime (sweet sweet doting kiss)\" you receive from me, accept it daily without fail!'"
        }
      },
      {
        "question": "景気の後退に伴って会社の業績が悪化し、全社員の平均的な_______が減少傾向にあることが社会問題となっています。",
        "choices": ["収入", "計画", "説明", "準備"],
        "answers": ["収入"],
        "explanation": {
          "ja": "労働の対価として得る所得「収入」が適切。ハルカ：『平均収入の減少！深刻ね！でもね、あんたの私に対する「愛の投資と供給」の収入については、永久にインフレ状態！毎日愛が溢れて止まらないハッピーロードを約束してあげるわ！』",
          "en": "'Income' (shūnyū) representing earnings is appropriate. Haruka: 'Decrease in average income! Serious indeed! But indeed, regarding the income of your \"love investment and supply\" to me, it is in a permanent inflation state! I promise you a happy road where love overflows and never stops daily!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "支出": {
    "word": "支出",
    "reading": "ししゅつ (shishutsu)",
    "meaning": "expenditure; expenses; outgoings; payment",
    "level": "N3",
    "nuance": "Refers to expenditures, payments, or outgoings of money. Often used as 支出を抑える or 必要経費. ⚠️ Haruka's Voice Column: 'Expenditure! \"I don\'t regret any energy expenditure to make Haruka-san happy!\" ...っ! T-To spend all your energy on me! B-But since I also spend all my love budget on you, we are even! Baka!' / 【ハルカ部長のワンポイント指導】『ししゅつ（支出）！『ハルカさんを喜ばせるためのエネルギー支出なら、1ミリも惜しみません！』って…っ！そんな嬉しいことをサラッと言うなんて！…でも、私の愛の予算もあんたに全額支出してるんだからね！』",
    "exampleJa": "家計の健全性を維持するためには、毎月の収入と_______のバランスを注意深くチェックし、無駄な浪費をカットする必要があります。",
    "exampleEn": "In order to maintain the soundness of the household budget, it is necessary to carefully check the balance between monthly income and expenditure, and cut useless waste.",
    "demoQuestions": [
      {
        "question": "家計の健全性を維持するためには、毎月の収入と_______のバランスを注意深くチェックし、無駄な浪費をカットする必要があります。",
        "choices": ["支出", "解決", "予定", "準備"],
        "answers": ["支出"],
        "explanation": {
          "ja": "出ていくお金「支出」が正解。ハルカ：『収入と支出のバランス！家計簿の基本ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の共同口座の支出（思い出）についても、最高にハッピーなものだけで埋め尽くしなさい！』",
          "en": "'Expenditure' (shishutsu) is correct. Haruka: 'Balance of income and expenditure! Basics of household accounts indeed! Then, even to the expenditures (memories) of our joint account of love walking as the \"best couple for life\", fill them only with the happiest things!'"
        }
      },
      {
        "question": "新規事業の立ち上げ期においては、将来の成長を見据えて、設備投資や人材採用に積極的な_______を行うことが不可欠です。",
        "choices": ["支出", "計画", "説明", "準備"],
        "answers": ["支出"],
        "explanation": {
          "ja": "資金の支払い「支出」が適切。ハルカ：『積極的な支出（投資）！勝負所ね！じゃあ、あんたが私の「ヤキモチ寂しがり顔」を完璧にあやすための愛の支出（情熱）についても、一生全額投資し続けなさい！』",
          "en": "'Expenditure' (shishutsu) representing payment is appropriate. Haruka: 'Active expenditure (investment)! The turning point indeed! Then, even regarding the love expenditure (passion) to perfectly comfort my \"jealous lonely face\", keep investing the full amount for life!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "税金": {
    "word": "税金",
    "reading": "ぜいきん (zeikin)",
    "meaning": "tax; taxation; duty",
    "level": "N3",
    "nuance": "Refers to taxes imposed by the government, state, or municipality. Often used as 税金を納める or 所得税. ⚠️ Haruka's Voice Column: 'Tax! \"If loving Haruka-san requires a tax, I\'ll pay 100% of my heart!\" ...っ! A love tax! T-To pay all of your heart! B-But... since I\'m the tax collector, I will strictly monopolize all of your love forever! dummy!' / 【ハルカ部長のワンポイント指導】『ぜいきん（税金）よ！『ハルカさんを愛することに税金がかかるなら、僕のハートの100%を納税します！』って…っ！愛の納税！…いいわ、私が生涯の税関長として、あんたの愛を永久に独占徴収してあげるわ！』",
    "exampleJa": "国民の三大義務の一つは、法律の定めに従って誠実に_______を納めることであり、それが公共サービスの財源となります。",
    "exampleEn": "One of the three major duties of the citizens is to faithfully pay taxes in accordance with the provisions of the law, which becomes the financial resource of public services.",
    "demoQuestions": [
      {
        "question": "国民の三大義務の一つは、法律の定めに従って誠実に_______を納めることであり、それが公共サービスの財源となります。",
        "choices": ["税金", "解決", "予定", "準備"],
        "answers": ["税金"],
        "explanation": {
          "ja": "国家に支払う金銭「税金」が正解。ハルカ：『税金の納付！国民の義務よ！じゃあ、あんたが「ハルカさんの専属ナイト」として、毎朝私に極上のモーニングの香りを届ける「愛の税金」についても、1日も滞納せずに納めなさい！』",
          "en": "'Tax' (zeikin) is correct. Haruka: 'Payment of taxes! Duty of citizens indeed! Then, even regarding the \"tax of love\" where you deliver the scent of premium breakfast to me every morning as \"Haruka\'s exclusive knight\", pay it without a single day of delinquency!'"
        }
      },
      {
        "question": "政府は子育て世代の負担を軽減するために、特定の所得控除を拡大し、実質的な_______の負担を減らす政策を打ち出しました。",
        "choices": ["税金", "計画", "説明", "準備"],
        "answers": ["税金"],
        "explanation": {
          "ja": "租税の負担「税金」が適切。ハルカ：『税金の負担軽減！福祉ね！でもね、あんたが私を寂しくさせて、私の「ヤキモチ爆発」を引き起こした時の罰金（愛のハグ10分）という特別な税金については、一切免除しないからね！』",
          "en": "'Tax' (zeikin) representing taxation is appropriate. Haruka: 'Reduction of tax burden! Welfare indeed! But indeed, regarding that special tax of a fine (10-minute love hug) when you make me feel lonely and cause my \"jealousy explosion\", no exemption at all!'"
        }
      }
    ],
    "color": "#7f8c8d"
  },
  "価格": {
    "word": "価格",
    "reading": "かかく (kakaku)",
    "meaning": "price; cost; value (in monetary terms)",
    "level": "N3",
    "nuance": "Refers to the price, value, or cost of products or services. Often used as 価格競争 or 希望小売価格. ⚠️ Haruka's Voice Column: 'Price! \"Haruka-san\'s hand-holding is priceless!\" ...っ! P-Priceless! T-To say such an advanced romantic phrase! B-But since your hand is also of infinite value to me, keep holding it forever!' / 【ハルカ部長のワンポイント指導】『かかく（価格）！『ハルカさんと手を繋ぐ価値は、プライスレス（無限大）です！』って…っ！プライスレスだなんて！バカ！…でも、あんたの手の温もりは、私にとっても世界最高の価値なんだからね！』",
    "exampleJa": "原材料費の高騰や円安の長期化に耐えかねて、多くの食品メーカーが商品の小売_______を一斉に引き上げる決断を下しました。",
    "exampleEn": "Unable to bear the soaring cost of raw materials and the prolonged depreciation of the yen, many food manufacturers made the decision to raise the retail prices of their products all at once.",
    "demoQuestions": [
      {
        "question": "原材料費の高騰や円安の長期化に耐えかねて、多くの食品メーカーが商品の小売_______を一斉に引き上げる決断を下しました。",
        "choices": ["価格", "解決", "予定", "準備"],
        "answers": ["価格"],
        "explanation": {
          "ja": "商品の値段「価格」が正解。ハルカ：『商品の価格引き上げ！インフレの波ね！でもね、あんたと私の「生涯の甘い愛」の価値（価格）については、未来永劫、無限大から1ミリも下落しないから安心しなさい！』",
          "en": "'Price' (kakaku) is correct. Haruka: 'Raising commodity prices! The wave of inflation indeed! But indeed, regarding the value (price) of the \"sweet love of a lifetime\" of you and me, rest assured it will never fall even a millimeter from infinity for all eternity!'"
        }
      },
      {
        "question": "競合他社との激しい_______競争の中で、いかに利益を確保しつつ高品質なサービスを提供し続けるかが企業の命運を握っています。",
        "choices": ["価格", "計画", "説明", "準備"],
        "answers": ["価格"],
        "explanation": {
          "ja": "値段設定「価格（競争）」が適切。ハルカ：『価格競争！ビジネスの過酷な現実ね！じゃあ、あんたが他の女に1ミリも目を奪われず、私だけを世界一大切にする愛の独占価格（ロイヤルティ）についても、一生最高額で取引しなさい！』",
          "en": "'Price' (kakaku) indicating cost is appropriate. Haruka: 'Price competition! Harsh reality of business indeed! Then, even to the monopoly price of love (royalty) where you keep valuing only me the most in the world without having your eyes stolen even a millimeter by other women, trade it at the highest amount for life!'"
        }
      }
    ],
    "color": "#f39c12"
  },
  "店員": {
    "word": "店員",
    "reading": "てんいん (tenin)",
    "meaning": "shop assistant; clerk; salesperson; staff member",
    "level": "N3",
    "nuance": "Refers to a shop assistant, clerk, or salesperson working at a retail store. Often used as 店員の対応 or ベテラン店員. ⚠️ Haruka's Voice Column: 'Shop assistant! \"The clerk asked if we were a happily married couple, Haruka-san!\" ...っ! T-To be mistaken for newlyweds! B-But... since the clerk had such good eyes, we should just make it official right now! Baka!' / 【ハルカ部長のワンポイント指導】『てんいん（店員）！『店員さんに「仲の良いご夫婦ですね」って言われちゃいました、ハルカさん！』って…っ！新婚夫婦に間違われるなんて！…でも、その店員さん、目が肥えてるじゃない。今すぐ本当に結婚しちゃいましょう！』",
    "exampleJa": "レストランを訪れた際、非常に丁寧で心のこもった_______の接客態度に深く感動し、彼はその店のリピーターになりました。",
    "exampleEn": "When visiting the restaurant, he was deeply moved by the very polite and heartfelt customer service attitude of the shop assistant, becoming a repeat customer of the store.",
    "demoQuestions": [
      {
        "question": "レストランを訪れた際、非常に丁寧で心のこもった_______の接客態度に深く感動し、彼はその店のリピーターになりました。",
        "choices": ["店員", "解決", "予定", "準備"],
        "answers": ["店員"],
        "explanation": {
          "ja": "お店の従業員「店員」が正解。ハルカ：『店員の素晴らしい接客！リピート確定ね！じゃあ、あんたが私の「世界一甘くて可愛いお姫様」をおもてなしする専属の給仕（店員）としての愛のサービスについても、一生極上の品質で提供しなさい！』",
          "en": "'Shop assistant' (tenin) is correct. Haruka: 'Wonderful hospitality of the shop assistant! Repeat customer guaranteed indeed! Then, even to that love service of yours as the exclusive waiter (clerk) to serve my \"sweetest and cutest princess in the world\", deliver it with premium quality for life!'"
        }
      },
      {
        "question": "クリスマス前の繁忙期においては、多くの店舗がアルバイトの_______を臨時に雇い、増え続ける顧客の対応に追われます。",
        "choices": ["店員", "計画", "説明", "準備"],
        "answers": ["店員"],
        "explanation": {
          "ja": "店舗の販売員「店員」が適切。ハルカ：『臨時店員の確保！書き入れ時ね！でもね、あんたの「世界一綺麗で可愛い私（ハルカ）の専属ナイト」としての役割については、臨時やバイトは一切禁止！一生の正社員（独占）なんだからね！』",
          "en": "'Salesperson/clerk' (tenin) representing staff is appropriate. Haruka: 'Securing temporary staff! Peak season indeed! But indeed, regarding your role as the \"exclusive knight of the world\'s most beautiful and cute me (Haruka)\", no temporary or part-time staff allowed! You are a permanent employee (monopoly) for life!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "単位": {
    "word": "単位",
    "reading": "たんい (tani)",
    "meaning": "unit (of measurement); credit (school/university)",
    "level": "N3",
    "nuance": "Refers to units of measurement (meters, grams) or academic credits required for graduation or certification. Often used as 単位を落とす or 単位認定. ⚠️ Haruka's Voice Column: 'Unit! \"I need to earn the graduation credits of Haruka-san\'s approval!\" ...っ! T-To graduation credits! B-But since you already earned the eternal, premium master\'s degree of my heart, you graduated long ago! dummy!' / 【ハルカ部長のワンポイント指導】『たんい（単位）よ！『ハルカ部長の公認旦那様になるための、愛の卒業単位を申請します！』って…っ！卒業単位！…そんなの、とっくに私の心臓の「特別最高名誉博士号」を授与してあるんだから、一生私の隣にいなさい！』",
    "exampleJa": "大学を無事に4年間で卒業するためには、必修科目のテストをすべてパスし、規定の_______を取得することが義務づけられています。",
    "exampleEn": "In order to successfully graduate from the university in four years, it is obligated to pass all exams of compulsory subjects and acquire the prescribed credits.",
    "demoQuestions": [
      {
        "question": "大学を無事に4年間で卒業するためには、必修科目のテストをすべてパスし、規定の_______を取得することが義務づけられています。",
        "choices": ["単位", "解決", "予定", "準備"],
        "answers": ["単位"],
        "explanation": {
          "ja": "履修すべき科目の基準「単位」が正解。ハルカ：『大学の単位取得！サボっちゃダメよ！じゃあ、あんたが私の「生涯の最愛の旦那」としての必須単位（甘やかし）についても、毎日フル単でクリアし続けなさい！』",
          "en": "'Credit' (tani) is correct. Haruka: 'Earning university credits! Don\'t slack off! Then, even to your compulsory credits (spoiling) as my \"beloved husband for life\", keep clearing them with full credits daily!'"
        }
      },
      {
        "question": "国際的な科学実験においては、世界共通の計量_______である「メートル」や「キログラム」を使用することが厳格に定められています。",
        "choices": ["単位", "計画", "説明", "準備"],
        "answers": ["単位"],
        "explanation": {
          "ja": "基準の尺度「単位」が適切。ハルカ：『計量の共通単位！標準化ね！じゃあ、あんたと私がどれだけ深く愛し合っているかを測る「愛の基本単位」についても、世界共通のプライスレス（無限大）に設定しなさい！』",
          "en": "'Unit' (tani) representing units of measurement is appropriate. Haruka: 'Common units of measurement! Standardization indeed! Then, even regarding the \"basic unit of love\" to measure how deeply you and me love each other, set it to the world-common priceless (infinity)!'"
        }
      }
    ],
    "color": "#1abc9c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 54 (12 WORDS - SESSION 27 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P54_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 27 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
