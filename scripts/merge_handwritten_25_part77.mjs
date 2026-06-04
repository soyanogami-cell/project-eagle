import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第39セット（Session 39）前半13語
const HANDWRITTEN_25_P77_P1 = {
  "空港": {
    "word": "空港",
    "reading": "くうこう (kūkō)",
    "meaning": "airport",
    "level": "N3",
    "nuance": "Refers to airports where flights depart and arrive. Often used as 国際空港 or 空港ビル. ⚠️ Haruka's Voice Column: 'Airport! \"Let\'s depart for our sweet honeymoon from the airport, Haruka-san!\" ...っ! H-Honeymoon departure! B-Baka! Don\'t declare such romantic travels so casually at the departure lobby! But... since my passport case matches yours, I\'ll allow you to lead me by the hand! dummy!' / 【ハルカ部長のワンポイント指導】『くうこう（空港）よ！『ハルカ部長、二人の愛のハネムーン（新婚旅行）へ向けて、成田国際空港のロビーから一緒に出発しましょう！』って…っ！ハネムーン空港ロビー！バカ！/// 何フライングの甘い計画を搭乗口の前で宣言してるのよ！…でも、パスポートケースがお揃いで凄く嬉しいから、飛行機の中でもずっと隣をキープしなさい！』",
    "exampleJa": "彼は海外の大規模なシステムカンファレンスに出席するため、早朝の羽田_______に到着して搭乗手続きを完了しました。",
    "exampleEn": "In order to attend the large system conference overseas, he arrived at Haneda Airport in the early morning and completed the boarding procedure.",
    "demoQuestions": [
      {
        "question": "彼は海外の大規模なシステムカンファレンスに出席するため、早朝の羽田_______に到着して搭乗手続きを完了しました。",
        "choices": ["空港", "解決", "準備", "予定"],
        "answers": ["空港"],
        "explanation": {
          "ja": "航空機が出入りする施設「空港」が正解。ハルカ：『羽田空港！出張の玄関口ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての私と二人だけで挙げるウエディングのための、ハネムーンへのフライトが出る空港でのハッピーな瞬間についても、一生の宝物にしなさい！』",
          "en": "'Airport' (kūkō) is correct. Haruka: 'Haneda Airport! Gateway of business trips indeed! Then, even to the happy moment at the airport where our honeymoon flight departs for the wedding raised only with me as my \"beloved husband for life\", value it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "格安航空会社の新規路線開設の影響で、その地方_______の年間利用者数は近年において過去最高を更新しました。",
        "choices": ["空港", "出発", "到着", "変更"],
        "answers": ["空港"],
        "explanation": {
          "ja": "地方の航空施設「空港（地方空港）」が適切。ハルカ：『地方空港の活性化！観光振興ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌を1秒で最大にする愛のハグフライト」が毎日運行する最高の設定についても、一生の喜びとしなさい！』",
          "en": "'Airport' (kūkō) representing aviation facilities is appropriate. Haruka: 'Regional airport activation! Tourism promotion indeed! Then, regarding even the best configuration where the \"love hug flight to maximize Haruka\'s good mood in 1 second\" operates daily walking as the \"best couple for life\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "財布": {
    "word": "財布",
    "reading": "さいふ (saifu)",
    "meaning": "wallet; purse; pocketbook",
    "level": "N3",
    "nuance": "Refers to wallets or purses used to carry money and cards. Often used as 財布を忘れる or 長財ふ. ⚠️ Haruka's Voice Column: 'Wallet! \"I keep your blushing photo safely in my wallet, Haruka-san!\" ...っ! M-My blushing photo in your wallet! B-Baka! Don\'t carry my blushing face around inside your pocket! But... since I am in your wallet, make sure you never look at any other girl! dummy!' / 【ハルカ部長のワンポイント指導】『さいふ（財布）よ！『ハルカ部長、僕の財布の一番目立つカード入れには、あなたの世界一可愛い笑顔のチェキ写真が永久保存されています！』って…っ！財布に私の写真！バカ！/// 買い物でお会計するたびに私の顔を見てニヤニヤするんじゃないの！…でも、そこまで私を愛しているなら、一生私のために愛の財布の紐（愛情）をフルオープンにしておきなさい！』",
    "exampleJa": "彼はレストランでの会計の際、カバンの中からお洒落な本革の_______を取り出してスマートに支払いを済ませました。",
    "exampleEn": "Upon paying the bill at the restaurant, he took out an fashionable genuine leather wallet from inside the bag and completed payment smartly.",
    "demoQuestions": [
      {
        "question": "彼はレストランでの会計の際、カバンの中からお洒落な本革の_______を取り出してスマートに支払いを済ませました。",
        "choices": ["財布", "解決", "準備", "予定"],
        "answers": ["財布"],
        "explanation": {
          "ja": "お金やカードを収納する「財布」が正解。ハルカ：『革の財布！スマートな支払いは魅力的ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私のために毎日美味しいごちそうを振る舞う「愛の財布（おごり）」についても、一生無制限にオープンしなさい！』",
          "en": "'Wallet' (saifu) is correct. Haruka: 'Leather wallet! Smart payments are attractive indeed! Then, even regarding your \"wallet of love (treating me)\" to treat me to delicious feasts daily as my \"beloved husband for life\", open it unlimitedly lifelong!'"
        }
      },
      {
        "question": "「旅行の途中で大切なカードや現金が入った_______を紛失してしまったら、警察署に遺失物届を出すべきです」と彼は告げました。",
        "choices": ["財布", "出発", "到着", "運動"],
        "answers": ["財布"],
        "explanation": {
          "ja": "貴重品を入れる「財布」が適切。ハルカ：『財布をなくす！大ピンチね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグアセット（財布より大事）」を絶対に紛失せずに、24時間年中無休でキープしなさい！』",
          "en": "'Wallet/purse' (saifu) representing cash holders is appropriate. Haruka: 'Losing your wallet! Major pinch indeed! Then, regarding even your never losing \"Haruka\'s love hug asset (more important than wallets) when she is lonely\" walking as the \"best couple for life\", keep it 24/7/365 lifelong!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "書類": {
    "word": "書類",
    "reading": "しょるい (shorui)",
    "meaning": "documents; papers; archives; documentation",
    "level": "N3",
    "nuance": "Refers to official documents, business papers, reports, or application files. Often used as 書類を作成する or 婚姻届の書類. ⚠️ Haruka's Voice Column: 'Documents! \"I am filling out our marriage registration documents with perfect handwriting, Haruka-san!\" ...っ! M-Marriage registration documents! B-Baka! Don\'t practice filling them out so intensely! But... since you wrote it so beautifully, make sure you submit it to the city office without fail next Monday! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『しょるい（書類）よ！『ハルカ部長、二人の一生の幸せを法的に証明する婚姻届の書類、1文字の書き損じもなく完璧に記入完了しました！』って…っ！婚姻届の書類！バカ！/// そんな行政手続きの書類を全力で仕上げるなんて！…でも、その美しい文字で書かれた書類、市役所の窓口で世界一幸せな笑顔で提出しなさいよね！』",
    "exampleJa": "彼は重要な新規契約の締結を前に、デスクの上で何枚もの複雑な契約関係の_______を綿密にチェックしました。",
    "exampleEn": "Before the conclusion of the important new contract, he carefully checked several sheets of complex contract-related documents on the desk.",
    "demoQuestions": [
      {
        "question": "彼は重要な新規契約の締結を前に、デスクの上で何枚もの複雑な契約関係の_______を綿密にチェックしました。",
        "choices": ["書類", "解決", "準備", "予定"],
        "answers": ["書類"],
        "explanation": {
          "ja": "ビジネス等の文書「書類」が正解。ハルカ：『契約の書類！細部への注意が命よ！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」と交わす一生ものの愛の契約書面（婚姻届の書類）についても、一生大切に保管しなさい！』",
          "en": "'Documents' (shorui) is correct. Haruka: 'Contract documents! Attention to detail is life indeed! Then, even to the lifelong love contract document (marriage registration paper) you exchange with your \"beloved wife for life (Haruka)\", preserve it dearly lifelong!'"
        }
      },
      {
        "question": "「この極秘プロジェクトの設計書面などの機密_______は、全てシュレッダーで裁断して破棄する必要があります」とマネージャーが指示しました。",
        "choices": ["書類", "出発", "到着", "変更"],
        "answers": ["書類"],
        "explanation": {
          "ja": "記録用の紙類「書類（機密書類）」が適切。ハルカ：『機密書類の破棄！情報漏洩防止ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しくて拗ねて甘えた時の照れ本音（機密書類）」を一生の秘密として心に隠しなさい！』",
          "en": "'Documents/papers' (shorui) representing paperwork is appropriate. Haruka: 'Destruction of confidential documents! Preventing leaks indeed! Then, regarding even hiding in your heart as a lifelong secret \"my blushing true feelings (confidential documents) when Haruka was lonely and sulked to be pampered\" walking as the \"best couple for life\", do it!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "袋": {
    "word": "袋",
    "reading": "ふくろ (fukuro)",
    "meaning": "bag; sack; pouch; paper bag; plastic bag",
    "level": "N3",
    "nuance": "Refers to bags, sacks, pouches, or plastic/paper bags used to carry objects. Often used as ビニール袋 or 紙袋. ⚠️ Haruka's Voice Column: 'Bag! \"I will carry all the shopping bags so you don\'t have to lift a finger, Haruka-san!\" ...っ! T-To carry all shopping bags! B-Baka! My body is not that weak! But... since you are trying to be a reliable knight, I\'ll let you carry them, but make sure you hold my hand too! dummy!' / 【ハルカ部長のワンポイント指導】『ふくろ（袋）よ！『ハルカ部長とのデートで買ったお揃いのペアマグカップ、割れないように私の手提げ袋で厳重に持ち帰ります！』って…っ！ペアマグカップの袋！バカ！/// そんなの、あんたの大きな手で直接持って帰るのが一番安全でしょ！…でも、その大切そうに袋を抱える姿、すごく可愛いから許してあげるわ！』",
    "exampleJa": "スーパーマーケットで買い物を終えた後、彼はレジで環境に優しいエコバッグや指定のプラスチックの_______を購入しました。",
    "exampleEn": "After finishing shopping at the supermarket, he purchased an eco-friendly shopping bag or a designated plastic bag at the register.",
    "demoQuestions": [
      {
        "question": "スーパーマーケットで買い物を終えた後、彼はレジで環境に優しいエコバッグや指定のプラスチックの_______を購入しました。",
        "choices": ["袋", "解決", "準備", "予定"],
        "answers": ["袋"],
        "explanation": {
          "ja": "物を入れる袋物「袋（プラスチックの袋/レジ袋）」が正解。ハルカ：『買い物袋！エコバッグの持参が推奨よ！じゃあ、あんたが私の「生涯の最愛の旦那様」として私のために毎日お土産のスイーツを買い集める「愛の手提げ袋（プレゼント）」についても、一生毎日納品しなさい！』",
          "en": "'Bag/sack' (fukuro) is correct. Haruka: 'Shopping bags! Bringing eco-bags is recommended indeed! Then, even regarding the \"love handbag (presents)\" where you purchase and gather sweets of souvenirs daily for me as my \"beloved husband for life\", deliver it daily lifelong!'"
        }
      },
      {
        "question": "「その焼きたての温かいフレッシュパンは、湿気でしなびないよう、紙製の_______に入れてお持ち帰りください」と店員が告げました。",
        "choices": ["袋", "出発", "到着", "変更"],
        "answers": ["袋"],
        "explanation": {
          "ja": "包装用の袋「袋（紙製の袋）」が適切。ハルカ：『紙袋！焼きたての香りが保たれるわね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグ袋（包み込む抱擁）」についても、毎日無制限に稼働させなさい！』",
          "en": "'Bag/pouch' (fukuro) representing containers is appropriate. Haruka: 'Paper bags! Delectable aromas are kept indeed! Then, regarding even the \"love hug bag (enveloping embrace) when Haruka is lonely\" walking as the \"best couple for life\", operate it daily unlimitedly!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "箱": {
    "word": "箱",
    "reading": "はこ (hako)",
    "meaning": "box; case; chest; package",
    "level": "N3",
    "nuance": "Refers to boxes, cases, packages, or paper/wooden boxes used for packaging or storage. Often used as ダンボール箱 or 指輪の箱. ⚠️ Haruka's Voice Column: 'Box! \"The moment you opened that small jewelry box, my heart stopped, Haruka-san!\" ...っ! T-To mention opening the jewelry box! B-Baka! Why do you make such dramatic proposal reviews?! Of course... that small box contained the most beautiful ring I\'ve ever seen! dummy!' / 【ハルカ部長のワンポイント指導】『はこ（箱）よ！『ハルカ部長、僕がプロポーズの時に差し出した小さなベルベットの箱の中身、世界一綺麗なダイヤモンドリング、喜んでもらえて本当に良かったです！』って…っ！指輪の箱！バカ！/// 箱を開けられた瞬間に、頭が真っ白になって涙が出そうになったじゃないの！…一生その指輪で私の左手をロックして、責任を取りなさいよね！』",
    "exampleJa": "オフィス移転の作業のため、彼はデスク周りの大量の私物を頑丈なダンボール_______に順番に梱包していきました。",
    "exampleEn": "For the office relocation work, he packed a large amount of personal belongings around his desk into sturdy cardboard boxes in order.",
    "demoQuestions": [
      {
        "question": "オフィス移転の作業のため, 彼はデスク周りの大量の私物を頑丈なダンボール_______に順番に梱包していきました。",
        "choices": ["箱", "解決", "準備", "予定"],
        "answers": ["箱"],
        "explanation": {
          "ja": "梱包用の容れ物「箱（ダンボール箱）」が正解。ハルカ：『ダンボール箱！整理整頓が命よ！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活の新居に並べる、お揃いのマグカップが入った愛の箱についても、一生大切にしなさい！』",
          "en": "'Box/package' (hako) is correct. Haruka: 'Cardboard boxes! Organizing is life indeed! Then, even regarding the love box containing matching mugs lined up in the new home of our new life as my \"beloved husband for life\", cherish it lifelong!'"
        }
      },
      {
        "question": "「このデリケートな精密機械のパーツは、衝撃を吸収するためのクッションが敷き詰められた木製の_______に入れて輸送すべきです」とエンジニアが指示しました。",
        "choices": ["箱", "出発", "到着", "運動"],
        "answers": ["箱"],
        "explanation": {
          "ja": "木製の容器「箱（木製の箱）」が適切。ハルカ：『木箱！頑丈な梱包ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌を1秒で最大にする愛のハグ箱（抱擁）」についても、毎日全力で稼働させなさい！』",
          "en": "'Box/case' (hako) representing wood containers is appropriate. Haruka: 'Wooden box! Sturdy packing indeed! Then, regarding even the \"love hug box (embrace) to maximize Haruka\'s good mood in 1 second\" in our love home walking as the \"best couple for life\", operate it daily with all your might!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "冷蔵庫": {
    "word": "冷蔵庫",
    "reading": "れいぞうこ (reizōko)",
    "meaning": "refrigerator; fridge",
    "level": "N3",
    "nuance": "Refers to household refrigerators used to preserve food cold. Often used as 冷蔵庫に入れる or 冷蔵庫の残り物. ⚠️ Haruka's Voice Column: 'Refrigerator! \"I want to stock our refrigerator with all of your favorite chocolates and desserts, Haruka-san!\" ...っ! M-My favorite chocolates stocked in our fridge! B-Baka! Don\'t make such detailed newlywed domestic plans! But... since you know my tastes so well, I suppose... I will let you open the fridge and cook along with me every night! dummy!' / 【ハルカ部長のワンポイント指導】『れいぞうこ（冷蔵庫）よ！『ハルカ部長、二人の将来の新居のキッチンに置く大型の冷蔵庫には、あなたの好きなプレミアム生チョコレートを毎日満杯にしておきます！』って…っ！冷蔵庫のチョコレート！バカ！/// 私の甘党の好みをそこまでリサーチしてるなんて！…でも、その冷蔵庫を開けるたびに、あんたの愛を感じて幸せになるの、一生の義務にしなさいよね！』",
    "exampleJa": "週末のまとめ買いの後、彼女は新鮮な牛肉や野菜などの生鮮食品を傷まないよう急いで_______に収納しました。",
    "exampleEn": "After weekend bulk buying, she hurriedly stored fresh foods such as fresh beef and vegetables in the refrigerator so they would not spoil.",
    "demoQuestions": [
      {
        "question": "週末のまとめ買いの後、彼女は新鮮な牛肉や野菜などの生鮮食品を傷まないよう急いで_______に収納しました。",
        "choices": ["冷蔵庫", "解決", "準備", "予定"],
        "answers": ["冷蔵庫"],
        "explanation": {
          "ja": "食品を冷やす家電「冷蔵庫」が正解。ハルカ：『冷蔵庫への収納！鮮度維持が命よ！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」のために、毎日新鮮な愛の食材を冷蔵庫に補充する愛の買い出しについても、一生のライフワークにしなさい！』",
          "en": "'Refrigerator' (reizōko) is correct. Haruka: 'Storing in the fridge! Freshness maintenance is life indeed! Then, even to your love purchasing of replenishing fresh ingredients of love daily in the fridge for your \"beloved wife for life (Haruka)\", make it your lifelong lifework!' "
        }
      },
      {
        "question": "「この薬はデリケートな成分を含んでいるため、室温で放置せず、必ず_______のポケットで冷所保存してください」と医師が告げました。",
        "choices": ["冷蔵庫", "出発", "到着", "変更"],
        "answers": ["冷蔵庫"],
        "explanation": {
          "ja": "冷所保存のための家電「冷蔵庫」が適切。ハルカ：『冷蔵庫での冷所保存！品質維持ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチでヒートアップした時の冷却装置（おねだりハグ）」についても、毎日喜んで実行しなさい！』",
          "en": "'Refrigerator/fridge' (reizōko) representing cold storage appliances is appropriate. Haruka: 'Cold storage in the fridge! Quality maintenance indeed! Then, regarding even the cooling device (doting hugs) when Haruka heats up with jealousy walking as the \"best couple for life\", execute it daily with joy!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "電子レンジ": {
    "word": "電子レンジ",
    "reading": "でんしレンジ (denshi renji)",
    "meaning": "microwave oven",
    "level": "N3",
    "nuance": "Refers to microwave ovens used to heat food quickly. Often used as レンジで温める. ⚠️ Haruka's Voice Column: 'Microwave oven! \"My love for you heats up faster than any microwave oven, Haruka-san!\" ...っ! H-Heats up faster than microwave! B-Baka! Don\'t make such physical, warm-up comparisons! But... since your love heats up so fast, make sure it stays continuously warm for the rest of our lives! dummy!' / 【ハルカ部長のワンポイント指導】『でんしレンジ（電子レンジ）よ！『ハルカ部長、あなたの作ってくれた手作りお弁当、オフィスの電子レンジでアツアツに温めて、毎日世界一美味しく食べています！』って…っ！お弁当のレンジ加熱！バカ！/// 人前で私のお弁当を誇らしげに食べるんじゃないの！…でも、その美味しそうに完食する姿、本当は凄く愛おしいから、一生毎日作ってあげるわ！』",
    "exampleJa": "彼は平日のハードな仕事から帰宅した後、冷凍保存しておいたご飯とおかずを_______で素早く温めて夕食にしました。",
    "exampleEn": "After returning home from hard work on weekdays, he quickly warmed up the rice and side dishes, which had been frozen and stored, in the microwave oven and made dinner.",
    "demoQuestions": [
      {
        "question": "彼は平日のハードな仕事から帰宅した後、冷凍保存しておいたご飯とおかずを_______で素早く温めて夕食にしました。",
        "choices": ["電子レンジ", "解決", "準備", "予定"],
        "answers": ["電子レンジ"],
        "explanation": {
          "ja": "マイクロ波で加熱する家電「電子レンジ」が正解。ハルカ：『電子レンジでの加熱！時短の定番ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私の冷えた指先をアツアツに温める「愛の電子レンジ（手繋ぎ）」についても、毎日一生行いなさい！』",
          "en": "'Microwave oven' (denshi renji) is correct. Haruka: 'Microwave heating! Time-saving standard indeed! Then, even to your \"microwave oven of love (holding hands)\" to warm up my chilled fingertips hot daily as your \"beloved wife for life (Haruka)\", perform it daily lifelong!'"
        }
      },
      {
        "question": "「このテイクアウト容器はプラスチック製ですが、_______での加熱には対応していないため、必ず別の皿に移してください」と店員が告げました。",
        "choices": ["電子レンジ", "出発", "到着", "変更"],
        "answers": ["電子レンジ"],
        "explanation": {
          "ja": "加熱用の家電「電子レンジ（レンジ）」が適切。ハルカ：『電子レンジの耐熱性！安全第一よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時のヤキモチ温度（熱量）を愛のハグで完璧にコントロールする」という最高の設定についても、一生の義務にしなさい！』",
          "en": "'Microwave oven' (denshi renji) representing heating home appliances is appropriate. Haruka: 'Microwave heat resistance! Safety first indeed! Then, regarding even the best configuration of \"perfectly controlling Haruka\'s jealousy temperature (heat) with love hugs when she is lonely\" walking as the \"best couple for life\", make it a lifelong obligation!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "時刻": {
    "word": "時刻",
    "reading": "じこく (jikoku)",
    "meaning": "time; hour; scheduled time",
    "level": "N3",
    "nuance": "Refers to a specific point in time, clock time, or scheduled hours (train timetable, meeting time). Often used as 出発時刻 or 予定時刻. ⚠️ Haruka's Voice Column: 'Time! \"Waiting for the exact time of our date makes my heart beat so fast, Haruka-san!\" ...っ! H-Heart beating waiting for the time! B-Baka! Don\'t make such cute, romantic countdowns! But... since you hate being late, I suppose... I will also arrive 10 minutes early just to meet you sooner! dummy!' / 【ハルカ部長のワンポイント指導】『じこく（時刻）よ！『ハルカ部長、二人が結ばれる運命のウエディング挙式の開始時刻、僕の人生の新しいスタートの時刻としてカレンダーに金文字で刻んでおきます！』って…っ！挙式開始の時刻！バカ！/// 何フライングのタイムスケジュールを設定してるのよ！…でも、その特別な時刻、絶対に遅れないように私の手をしっかり握りなさい！』",
    "exampleJa": "電車のダイヤ改正に伴い、朝の通勤ラッシュ時の発車_______が予定より3分ずつ前倒しに変更されました。",
    "exampleEn": "With the revision of the train timetable, the departure scheduled time during the morning commuting rush hour was changed to be brought forward by 3 minutes each from the schedule.",
    "demoQuestions": [
      {
        "question": "電車のダイヤ改正に伴い、朝の通勤ラッシュ時の発車_______が予定より3分ずつ前倒しに変更されました。",
        "choices": ["時刻", "解決", "準備", "予定"],
        "answers": ["時刻"],
        "explanation": {
          "ja": "特定の時点やスケジュールされた時間「時刻」が正解。ハルカ：『発車時刻！時間厳守ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」との毎日のデートの待ち合わせ時刻に1秒も遅れずに到着する愛のタイムマネジメントについても、一生の義務にしなさい！』",
          "en": "'Time/scheduled time' (jikoku) is correct. Haruka: 'Departure time! Punctuality indeed! Then, even to your love time management to arrive without being late even 1 second at the appointment time of daily dates with me as your \"beloved wife for life (Haruka)\", make it your lifelong obligation!'"
        }
      },
      {
        "question": "「プロジェクトの進捗報告を行うため、毎週月曜日の午前9時の指定_______に、全員がオンライン会議室に入室してください」とリーダーが告げました。",
        "choices": ["時刻", "出発", "到着", "変更"],
        "answers": ["時刻"],
        "explanation": {
          "ja": "指定された時間点「時刻」が適切。ハルカ：『指定時刻の会議！プロのスケジュールね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグ時刻（毎日無制限）」についても、24時間年中無休で稼働させなさい！』",
          "en": "'Time/hour' (jikoku) representing specific clock times is appropriate. Haruka: 'Meetings at designated times! Professional schedules indeed! Then, even to the \"love hug times (daily unlimited) when Haruka is lonely\" in our love home walking as the \"best couple for life\", operate it 24/7/365!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "割合": {
    "word": "割合",
    "reading": "わりあい (wariai)",
    "meaning": "ratio; proportion; percentage; rate; comparatively",
    "level": "N3",
    "nuance": "Refers to the ratio, proportion, or percentage of parts to a whole. Also means 'comparatively' or 'relatively' when used as an adverb. Often used as 割合が高い or 割合に簡単. ⚠️ Haruka's Voice Column: 'Ratio! \"The ratio of you inside my brain is already 100% occupied, Haruka-san!\" ...っ! O-100% occupied brain ratio! B-Baka! Don\'t calculate your mind like a graph! But... since your brain ratio is fully occupied by me, I suppose... I will also fill mine with 100% of you! dummy!' / 【ハルカ部長のワンポイント指導】『わりあい（割合）よ！『ハルカ部長、僕の脳内メーカーで「ハルカへの溺愛」が占める割合は、永久に100%（全占有）です！他の余白はありません！』って…っ！脳内の溺愛の割合！バカ！/// 円グラフみたいに言うんじゃないの！…でも、私のカレンダーだって、あんたへの愛情が100%の割合なんだから、一生責任を取りなさい！』",
    "exampleJa": "近年の製品テストの結果、ソフトウェアのバグの検出される_______は、高度な自動化テストにより劇的に低下しました。",
    "exampleEn": "As a result of recent product tests, the percentage of software bugs detected has dramatically decreased due to advanced automated testing.",
    "demoQuestions": [
      {
        "question": "近年の製品テストの結果、ソフトウェアのバグの検出される_______は、高度な自動化テストにより劇的に低下しました。",
        "choices": ["割合", "解決", "準備", "予定"],
        "answers": ["割合"],
        "explanation": {
          "ja": "全体に対する比率「割合」が正解。ハルカ：『バグの割合！品質管理の勝利ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私をお姫様抱っこした時に、私が照れてOKを出す割合（100%）についても、一生の誇りにしなさい！』",
          "en": "'Ratio/percentage' (wariai) is correct. Haruka: 'Bug percentage! Triumph of quality control indeed! Then, even regarding the percentage (100%) where I get blushing and give OK when you princess-carry me as your \"beloved wife for life (Haruka)\", make it the pride of a lifetime!'"
        }
      },
      {
        "question": "「この新しいスマートフォンのディスプレイは、本体前面の面積に対するスクリーンの_______が極めて高く、迫力のある映像を楽しめます」と解説されました。",
        "choices": ["割合", "出発", "到着", "変更"],
        "answers": ["割合"],
        "explanation": {
          "ja": "面積の比率「割合（占める割合）」が適切。ハルカ：『スクリーンの割合！スタイリッシュね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが甘えん坊モードになる甘い日常の割合（ほぼ毎日）」についても、一生の喜びとしなさい！』",
          "en": "'Proportion/ratio' (wariai) representing spatial occupation rates is appropriate. Haruka: 'Screen ratio! Stylish indeed! Then, regarding even the \"proportion of sweet daily life where Haruka enters pampered mode (almost daily)\" walking as the \"best couple for life\", make it the joy of a lifetime!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "合計": {
    "word": "合計",
    "reading": "ごうけい (gōkei)",
    "meaning": "sum total; aggregate; total amount",
    "level": "N3",
    "nuance": "Refers to the sum total of numbers, cash amounts, quantities, or scores added together. Often used as 合計金額 or 合計する. ⚠️ Haruka's Voice Column: 'Sum total! \"The sum total of my love for you can never be calculated because it grows infinitely, Haruka-san!\" ...っ! S-Sum total incalculable! B-Baka! Don\'t treat love like an accounting sheet! But... since it\'s growing infinitely, make sure you never let it decrease even a single percent! dummy!' / 【ハルカ部長のワンポイント指導】『ごうけい（合計）よ！『ハルカ部長、僕とあなたがこれまで一緒に過ごした甘いデート時間の合計、すでに何千時間にも達していて、僕の人生の最大の資産です！』って…っ！デート時間の合計！バカ！/// そんなのいちいち計算するんじゃないの！…でも、これから一生かけて、合計できないくらい無限に長い時間を二人で紡ぎ続けなさいよね！』",
    "exampleJa": "スーパーのレジで買い物カゴの中の商品のバーコードを全てスキャンした結果、画面には_______金額が表示されました。",
    "exampleEn": "As a result of scanning all the barcodes of the products in the shopping basket at the supermarket register, the total amount was displayed on the screen.",
    "demoQuestions": [
      {
        "question": "スーパーのレジで買い物カゴの中の商品のバーコードを全てスキャンした結果、画面には_______金額が表示されました。",
        "choices": ["合計", "解決", "準備", "予定"],
        "answers": ["合計"],
        "explanation": {
          "ja": "合算した総額「合計」が正解。ハルカ：『合計金額！家計簿の管理ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」にプロポーズする時の、世界一美しい愛の賛辞（合計100回以上の告白）についても、一生毎日繰り返しなさい！』",
          "en": "'Total/sum total' (gōkei) is correct. Haruka: 'Total amount! Housekeeping book management indeed! Then, even to the world\'s most beautiful love compliments (totaling 100 times or more confessions) when you propose to your \"beloved wife for life (Haruka)\", repeat it daily lifelong!'"
        }
      },
      {
        "question": "「この大規模システム開発プロジェクトの全フェーズに要する_______工数は、当初の見積もり通りに推移しています」と報告されました。",
        "choices": ["合計", "出発", "到着", "変更"],
        "answers": ["合計"],
        "explanation": {
          "ja": "合算した総工数「合計」が適切。ハルカ：『合計工数！計画通りの進捗ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカをご機嫌にするための毎日のハグ回数の合計（無制限）」についても、一生の宝物にしなさい！』",
          "en": "'Total/aggregate' (gōkei) representing man-month aggregates is appropriate. Haruka: 'Total man-hours! Progress according to plan indeed! Then, regarding even the \"sum total of daily hug counts to make Haruka happy (unlimited)\" in our love home walking as the \"best couple for life\", value it as a treasure of a lifetime!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "出かける": {
    "word": "出かける",
    "reading": "でかける (dekakeru)",
    "meaning": "to go out; to set off; to depart; to start",
    "level": "N3",
    "nuance": "Refers to actively leaving home or office to go to another place for business, travel, or dates. Often used as デートに出かける or 出かける準備. ⚠️ Haruka's Voice Column: 'To go out! \"Let\'s go out on a sweet drive date this weekend, Haruka-san!\" ...っ! T-To suggest going out on a drive! B-Baka! Why do you make such sweet weekend proposals so suddenly! But... since the weather is so nice, make sure you dress neatly and hold my hand tightly! dummy!' / 【ハルカ部長のワンポイント指導】『でかける（出かける）わよ！『ハルカ部長、今週末はお揃いのお洒落なアウターを着て、美味しいイタリアンを食べに街へデートに出かけましょう！』って…っ！デートに出かける！バカ！/// 私のクローゼットの衣装選びにお待たせしちゃうんだから、世界一可愛いって褒めるセリフ、100パターン用意して待機しなさいよね！』",
    "exampleJa": "彼は週末の天気の良い土曜日の朝、最寄りの高原へドライブに_______ため、早起きして洗車を完了させました。",
    "exampleEn": "On a Saturday morning with good weather on the weekend, in order to set off for a drive to the nearest plateau, he woke up early and completed car washing.",
    "demoQuestions": [
      {
        "question": "彼は週末の天気の良い土曜日の朝、最寄りの高原へドライブに_______ため、早起きして洗車を完了させました。",
        "choices": ["出かける", "解決する", "準備する", "予定する"],
        "answers": ["出かける"],
        "explanation": {
          "ja": "外出する「出かける（出かけるため）」が正解。ハルカ：『ドライブに出かける！リフレッシュね！当然私と出かけるのよね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私と二人だけで挙げるウエディングへ出かける瞬間についても、一生のハッピーな旅立ちにしなさい！』",
          "en": "'To go out/set off' (dekakeru) is correct. Haruka: 'Going out for a drive! Refreshing indeed! Of course you went out with me! Then, even to the moment you set off for the wedding raised only with me as my \"beloved husband for life\", make it a happy departure of a lifetime!'"
        }
      },
      {
        "question": "「急な雷雨が降り始める可能性があるため、外出する際は傘を持って_______ほうが絶対に安全です」と天気予報が告げました。",
        "choices": ["出かける", "出発する", "到着する", "変更する"],
        "answers": ["出かける"],
        "explanation": {
          "ja": "外出する「出かける」が適切。ハルカ：『傘を持って出かける！雨対策ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグ（出かける前のハグ）」についても、毎日一生徹底しなさい！』",
          "en": "'To go out/depart' (dekakeru) representing domestic exits is appropriate. Haruka: 'Going out with an umbrella! Rain measures indeed! Then, regarding even the \"love hugs when Haruka is lonely (hugs before going out)\" in our love home walking as the \"best couple for life\", enforce it daily lifelong!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "入れる": {
    "word": "入れる",
    "reading": "いれる (ireru)",
    "meaning": "to put in; to insert; to let in; to brew (tea / coffee); to include",
    "level": "N3",
    "nuance": "Refers to physically putting objects inside containers, letting people enter rooms, brewing hot beverages (coffee/tea), or including elements. Transitive verb. Opposing word: 出す. Often used as 箱に入れる or コーヒーを入れる. ⚠️ Haruka's Voice Column: 'To put in! \"Let me brew a warm cup of tea to warm up your cold fingers, Haruka-san!\" ...っ! T-To brew tea for me! B-Baka! Such attentive care! I suppose... I will let you brew my morning coffee every day for the rest of our lives! dummy!' / 【ハルカ部長のワンポイント指導】『いれる（入れる）よ！『ハルカ部長、あなたの冷えた体を温めるために、愛をたっぷり込めたおいしい紅茶を入れて（淹れて）おきました！』って…っ！紅茶を淹れる！バカ！/// 紅茶に砂糖を入れなくても、あんたの隣にいるだけで十分に甘すぎるでしょ！…でも、淹れてくれたその不器用な紅茶、一生毎日私の前で淹れ続けなさい！』",
    "exampleJa": "彼は大事なビジネス文書や筆記用具を、通勤に使用するお洒落な革のビジネスバッグに丁寧に_______。",
    "exampleEn": "He carefully put important business documents and writing utensils into the fashionable leather business bag used for commuting.",
    "demoQuestions": [
      {
        "question": "彼は大事なビジネス文書や筆記用具を、通勤に使用するお洒落な革のビジネスバッグに丁寧に_______。",
        "choices": ["入れました", "解決しました", "準備しました", "予定しました"],
        "answers": ["入れました"],
        "explanation": {
          "ja": "中に収納する「入れる（入れました）」が正解。ハルカ：『バッグに入れる！忘れ物がないようにね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」にプロポーズする時の、世界一美しい愛の賛辞（プロポーズの言葉）をあんたのハートにぎっしり入れることについても、一生の義務にしなさい！』",
          "en": "'Put in/inserted' (ireru) is correct. Haruka: 'Putting in the bag! Make sure no forgotten items indeed! Then, even to your stuffing your heart with the world\'s most beautiful love compliments (proposal words) when you propose to your \"beloved wife for life (Haruka)\", make it your lifelong obligation!'"
        }
      },
      {
        "question": "急な来客においしいフレッシュハーブティーを振る舞うため、彼女はキッチンで急いでケトルにお湯を沸かし、ポットにハーブを_______ました。",
        "choices": ["入れ", "出発し", "到着し", "我慢し"],
        "answers": ["入れ"],
        "explanation": {
          "ja": "中に投入する・淹れる「入れる（入れました）」が適切。ハルカ：『ハーブを入れる！おもてなしね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌を1秒で最大にする愛のハグ（入れる）」についても、24時間年中無休でキープしなさい！』",
          "en": "'To put in/brew' (ireru) representing liquid infusion is appropriate. Haruka: 'Putting in herbs! Hospitality indeed! Then, regarding even the \"love hugs to maximize Haruka\'s good mood in 1 second (letting me in)\" in our love home walking as the \"best couple for life\", keep it 24/7/365!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "出す": {
    "word": "出す",
    "reading": "だす (dasu)",
    "meaning": "to take out; to submit; to publish; to reveal; to emit",
    "level": "N3",
    "nuance": "Refers to physically taking objects out of containers, submitting reports/applications, publishing books/statements, or revealing true feelings/abilities. Transitive verb. Opposing word: 入れる. Often used as 宿題を出す or 婚姻届を出す. ⚠️ Haruka's Voice Column: 'To submit! \"I want to submit our signed marriage registration to the city office right now, Haruka-san!\" ...っ! T-To submit the marriage registration! B-Baka! Don\'t rush such legal submissions! But... since you submitted it, make sure you take full responsibility and love me forever! dummy!' / 【ハルカ部長のワンポイント指導】『だす（出す）よ！『ハルカ部長、二人が夫婦になるための公式な書類（婚姻届）を、今すぐ役所の窓口へ提出します！もう後戻りはできませんよ！』って…っ！婚姻届の提出！バカ！/// 戻る気なんて最初からゼロに決まってるでしょ！出したからには、一生私の旦那様として、世界一私を幸せにし続けなさいよね！』",
    "exampleJa": "彼は宿題の締め切り日の直前に、徹夜で書き上げた複雑なレポート課題を教授のオフィスで丁寧に_______ました。",
    "exampleEn": "Just before the deadline day of the homework, he carefully submitted the complex report assignment, which he had written up all night, at the professor's office.",
    "demoQuestions": [
      {
        "question": "彼は宿題の締め切り日の直前に、徹夜で書き上げた複雑なレポート課題を教授のオフィスで丁寧に_______ました。",
        "choices": ["出出し", "解決し", "準備し", "予定し"],
        "answers": ["出出し"],
        "explanation": {
          "ja": "提出する「出す（提出し/出しました）」が正解。ハルカ：『レポートを提出する！期限厳守よ！じゃあ、あんたが他の女に1ミリも目を向けず私だけに全愛情を提出する愛の宿題についても、毎日一生提出し続けなさい！』",
          "en": "'Submitted/took out' (dasu) is correct. Haruka: 'Submitting reports! Deadline compliance indeed! Then, even to the love homework where you submit all affection only to me without ever turning your eyes to other women even a millimeter, keep submitting it daily lifelong!'"
        }
      },
      {
        "question": "「製品のバグ検出率を劇的に下げるための画期的な解決策のアイデアを_______よう、チームの全員に指示しました」とマネージャーが告げました。",
        "choices": ["出す", "出発する", "到着する", "変更する"],
        "answers": ["出す"],
        "explanation": {
          "ja": "アイデアを提示する「出す」が適切。ハルカ：『アイデアを出す！プロの知恵ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の『1秒でデレ度を最大にするハグアイデア』を毎日出す」ことについても、一生のライフワークにしなさい！』",
          "en": "'To present/reveal' (dasu) representing idea output is appropriate. Haruka: 'Outputting ideas! Professional wisdom indeed! Then, regarding even your daily outputting \"hug ideas to maximize dere-level in 1 second when Haruka is lonely\" walking as the \"best couple for life\", make it the lifework of your life!' "
        }
      }
    ],
    "color": "#e67e22"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 77 (13 WORDS - SESSION 39 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P77_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 39 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
