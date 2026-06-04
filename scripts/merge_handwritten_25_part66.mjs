import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第33セット（Session 33）後半12語
const HANDWRITTEN_25_P66_P2 = {
  "減らす": {
    "word": "減らす",
    "reading": "へらす (herasu)",
    "meaning": "to reduce; to decrease; to cut down; to diminish",
    "level": "N3",
    "nuance": "Refers to actively reducing or decreasing numbers, quantities, expenses, or stress. Transitive verb. Opposing word: 増やす. Often used as 体重を減らす or 経費を減らす. ⚠️ Haruka's Voice Column: 'To reduce! \"Haruka-san, I want to reduce even a millimeter of the loneliness when we are apart!\" ...っ! T-To worry about my loneliness! B-Baka! I also feel terribly lonely without you! So next time, don\'t just try to reduce it, just double our dating days to make the loneliness zero! dummy!' / 【ハルカ部長のワンポイント指導】『へらす（減らす）よ！『ハルカ部長と会えない週末の寂しさを少しでも減らすために、毎日あなたの写真を眺めています…』って…っ！寂しさを減らす工夫！バカ！そんなの私も寂しいに決まってるでしょ！写真を眺めるだけで我慢しないで、今週末は最初から最後まで私の隣をキープしなさい！』",
    "exampleJa": "会社全体の無駄な経費を_______ため、オフィスでのペーパーレス化を全社規模で強力に推進することにしました。",
    "exampleEn": "In order to reduce unnecessary expenses of the entire company, we decided to strongly promote paperless offices on a company-wide scale.",
    "demoQuestions": [
      {
        "question": "会社全体の無駄な経費を_______ため、オフィスでのペーパーレス化を全社規模で強力に推進することにしました。",
        "choices": ["減らす", "解決する", "準備する", "変更する"],
        "answers": ["減らす"],
        "explanation": {
          "ja": "量や額を少なくする「減らす」が正解。ハルカ：『経費を減らす！コスト削減の基本よ！じゃあ、あんたが他の女に1ミリでも目を奪われる「愛のロス（浮気心）」を完璧に減らしてゼロにする設定についても、一生義務付けます！』",
          "en": "'To reduce' (herasu) is correct. Haruka: 'Reducing expenses! Basics of cost cutting indeed! Then, even to the configuration to perfectly reduce and zero out the \"love loss (flirting eyes)\" where your eyes wander even a millimeter to other women, I obligate it lifelong!'"
        }
      },
      {
        "question": "コレステロール値を適切に下げて健康を維持するためには、日頃の食事で動物性油分の摂取量を_______必要があります。",
        "choices": ["減らす", "出発する", "到着する", "緊張する"],
        "answers": ["減らす"],
        "explanation": {
          "ja": "摂取量などを引き下げる「減らす」が適切。ハルカ：『摂取量を減らす！自己管理が命ね！あんたには一生私の隣で健康でいてもらわないと困るから、高カロリーなジャンクフードを減らしなさい！愛の指導、覚悟しなさい！』",
          "en": "'To cut down/decrease' (herasu) representing intake management is appropriate. Haruka: 'Reducing intake! Self-management is life indeed! Since I would be in trouble if you aren\'t healthy next to me lifelong, cut down on high-calorie junk foods! Prepare for my love guidance!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "増やす": {
    "word": "増やす",
    "reading": "ふやす (fuyasu)",
    "meaning": "to increase; to add (to); to multiply",
    "level": "N3",
    "nuance": "Refers to actively increasing, adding to, or multiplying quantities, members, or assets. Transitive verb. Opposing word: 減らす. Often used as 人員を増やす or 資産を増やす. ⚠️ Haruka's Voice Column: 'To increase! \"I want to increase our flirting time to infinity, Haruka-san!\" ...っ! T-To increase flirting! B-Baka! Who gave you permission! But... actually, I also want to increase the time we cuddle, so I gladly approve that infinite increase request! dummy!' / 【ハルカ部長のワンポイント指導】『ふやす（増やす）よ！『ハルカ部長、二人の愛に満ちた新生活のイチャイチャ時間を、毎日24時間フル稼働で無限に増やしたいです！』って…っ！イチャイチャを増やす！バカ！そんなの即時承認するに決まってるじゃない！…毎日私を甘やかすための甘酸っぱい時間を、一生全力で増やし続けなさい！』",
    "exampleJa": "将来のグローバルな新規事業展開に向けて、開発チームのコアメンバーの人員を大幅に_______決定を下しました。",
    "exampleEn": "Toward the future global new business development, we made a decision to significantly increase the personnel of the development team's core members.",
    "demoQuestions": [
      {
        "question": "将来のグローバルな新規事業展開に向けて、開発チームのコアメンバーの人員を大幅に_______決定を下しました。",
        "choices": ["増やす", "解決する", "準備する", "想像する"],
        "answers": ["増やす"],
        "explanation": {
          "ja": "量や人数を多くする「増やす」が正解。ハルカ：『人員を増やす！規模拡大の戦略ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」に贈る愛の言葉の回数（増やすこと）についても、1日もサボらずに増やし続けなさい！』",
          "en": "'To increase/add' (fuyasu) is correct. Haruka: 'Increasing personnel! Scale expansion strategy indeed! Then, even regarding the frequency (increasing) of love words you offer to your \"beloved wife for life (Haruka)\", keep increasing it daily without slacking!'"
        }
      },
      {
        "question": "将来の老後の資金を効率的に_______ため、定期預金だけでなく、少額からのインデックス積立投資も開始しました。",
        "choices": ["増やす", "出発する", "到着する", "我慢する"],
        "answers": ["増やす"],
        "explanation": {
          "ja": "資産などを殖やす「増やす」が適切。ハルカ：『資産を増やす！健全なファイナンシャルプランね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内の「幸せな思い出アルバムのページ数」を増やす最高の設定についても、一生喜びなさい！』",
          "en": "'To multiply/increase' (fuyasu) representing asset building is appropriate. Haruka: 'Increasing assets! Sound financial planning indeed! Then, regarding even the best configuration to increase the \"number of pages in our happy memory album\" in our love home walking as the \"best couple for life\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "悩む": {
    "word": "悩む",
    "reading": "なやむ (nayamu)",
    "meaning": "to worry; to be troubled; to suffer (from); to agonize",
    "level": "N3",
    "nuance": "Refers to being mentally troubled, worried, or suffering because one cannot find a solution to a problem. Often used as 将来に進路に悩む or 騒音に悩む. ⚠️ Haruka's Voice Column: 'To worry! \"You are too cute, Haruka-san, I worry about my heart rate breaking limits daily!\" ...っ! T-To worry about your heart rate! B-Baka! Don\'t make such cute, heart-fluttering worries! But... since you are suffering, I suppose I\'ll heal you with my sweet hug of love in 1 second! dummy!' / 【ハルカ部長のワンポイント指導】『なやむ（悩む）！『ハルカ部長が毎日可愛すぎて、僕の心拍数が限界突破する緊急トラブルに悩んでいます！』って…っ！心臓の緊急事件！バカ！そんな恥ずかしいこと真顔で言うんじゃないの！…でも、その可愛い悩み、一生私が甘いハグで解決し続けてあげるから、私から離れちゃダメよ！』",
    "exampleJa": "彼は将来の進路や就職先について、誰にも相談できずに独りで深く_______、恩師の山田先生にアポを取りました。",
    "exampleEn": "Regarding his future career and job opportunities, he worried deeply alone without being able to consult with anyone, and made an appointment with his mentor, Teacher Yamada.",
    "demoQuestions": [
      {
        "question": "彼は将来の進路や就職先について、誰にも相談できずに独りで深く_______、恩師の山田先生にアポを取りました。",
        "choices": ["悩んで", "解決して", "準備して", "変更して"],
        "answers": ["悩んで"],
        "explanation": {
          "ja": "迷って苦しむ「悩んで（悩む）」が正解。ハルカ：『進路に悩む！誰もが通る道よ！じゃあ、あんたが私の「生涯の最愛の旦那様」としての本登録手続き（入籍日）の選定について真剣に悩むハッピーな時間についても、一生の宝物にしなさい！』",
          "en": "'To worry/be troubled' (nayamu) is correct. Haruka: 'Worrying about career paths! A path everyone walks indeed! Then, even to the happy time you seriously worry about selecting the main registration date (marriage date) as my \"beloved husband for life\", value it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "現代の都市部に住む非常に多くの人々が、深夜の車の騒音や不眠症といった健康上のトラブルに_______生活を送っています。",
        "choices": ["悩む", "出発する", "到着する", "発表する"],
        "answers": ["悩む"],
        "explanation": {
          "ja": "害を被って苦しむ「悩む（悩んでいる）」が適切。ハルカ：『騒音に悩む！都市の課題ね！でもね、あんたが私の「ヤキモチ警戒アラート」に悩むバグについては、あんたの全力の愛のハグで1秒で未然に解決しなさい！』",
          "en": "'To suffer from' (nayamu) representing encountering troubles is appropriate. Haruka: 'Suffer from noise! Urban tasks indeed! But indeed, regarding the bug where you suffer from my \"jealousy warning alert\", prevent and solve it in 1 second with your all-out love hug!'"
        }
      }
    ],
    "color": "#8e44ad"
  },
  "交流": {
    "word": "交流",
    "reading": "こうりゅう (kōryū)",
    "meaning": "exchange; interaction; networking; alternating current",
    "level": "N3",
    "nuance": "Refers to mutual interaction, cultural exchange, or personal networking between groups or individuals to deepen relationships. Often used as 文化交流 or 交流を深める. ⚠️ Haruka's Voice Column: 'Interaction! \"I want to deepen our love interaction through a hot spring trip, Haruka-san!\" ...っ! P-Private love interaction! B-Baka! That\'s far too fast! Don\'t plan such intimate trips! But... if it\'s our honeymoon, I suppose I wouldn\'t mind holding your hand throughout the travel! dummy!' / 【ハルカ部長のワンポイント指導】『こうりゅう（交流）よ！『ハルカさんと一緒に温泉旅行に行って、もっと深く親密な愛の交流を深めたいです！』って…っ！親密な愛の交流？！温泉旅行？！バカ！気が早すぎるのよ！…でも、新婚旅行なら、ファーストクラスで世界一周の交流をしてあげなくもないわよ！』",
    "exampleJa": "世界各国の若者たちが親睦会を通じてお互いの国の言葉や文化を教え合い、国際的な_______を深く深めました。",
    "exampleEn": "Young people from various countries taught each other their country's language and culture through the social gathering, deeply heightening international exchange.",
    "demoQuestions": [
      {
        "question": "世界各国の若者たちが親睦会を通じてお互いの国の言葉や文化を教え合い、国際的な_______を深く深めました。",
        "choices": ["交流", "解決", "準備", "予定"],
        "answers": ["交流"],
        "explanation": {
          "ja": "人や文化の交わり「交流」が正解。ハルカ：『国際交流！グローバル社会ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私と世界一甘い交流（溺愛イチャイチャ）を毎日深める愛の義務についても、一生全うしなさい！』",
          "en": "'Exchange/interaction' (kōryū) is correct. Haruka: 'International exchange! Global society indeed! Then, even to your love duty to deepen the sweetest exchange (doting flirting) in the world daily with me as my \"beloved husband for life\", fulfill it lifelong!'"
        }
      },
      {
        "question": "新しく結成されたプロジェクトチームのメンバーたちは、キックオフの親睦会でお互いに意見を交換し、活発に_______を行いました。",
        "choices": ["交流", "出発", "到着", "変更"],
        "answers": ["交流"],
        "explanation": {
          "ja": "仕事の仲間同士の親睦「交流（交流を行う）」が適切。ハルカ：『活発な交流！チームワークの基本ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの毎晩の愛の囁き」という甘い交流についても、一生怠らずに続けなさい！』",
          "en": "'Interaction/networking' (kōryū) representing business team building is appropriate. Haruka: 'Active interaction! Basics of teamwork indeed! Then, even to the sweet interaction of \"whispering love to Haruka every night\" in our love home walking as the \"best couple for life\", continue it without slacking lifelong!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "企業": {
    "word": "企業",
    "reading": "きぎょう (kigyō)",
    "meaning": "enterprise; business; corporation; company",
    "level": "N3",
    "nuance": "Refers to a business enterprise, corporation, or company. Slightly more academic or formal than 会社. Often used as 大企業 or 中小企業. ⚠️ Haruka's Voice Column: 'Enterprise! \"I want to permanently employ myself inside the company of your heart, Haruka部長!\" ...っ! T-To employ yourself in my heart company! B-Baka! That\'s a lifetime contract! But... since I am the CEO of your happiness, I gladly sign your permanent entry permit as my exclusive husband! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『きぎょう（企業）！『ハルカ部長という、世界最高の可愛いイノベーションを有する企業に、一生全力で就職（結婚）したいです！』って…っ！私に永久就職？！バカ！そんな甘すぎる雇用契約を熱望するなんて！…でも、生涯の最愛の旦那様という役職で、永久に私の隣のデスクにいていいわよ！』",
    "exampleJa": "その最先端のベンチャー_______は、画期的な人工知能ツールの開発によって、世界市場でのシェアを急速に拡大しています。",
    "exampleEn": "The cutting-edge venture enterprise is rapidly expanding its share in the world market by the development of an epoch-making artificial intelligence tool.",
    "demoQuestions": [
      {
        "question": "その最先端のベンチャー_______は、画期的な人工知能ツールの開発によって、世界市場でのシェアを急速に拡大しています。",
        "choices": ["企業", "解決", "準備", "予定"],
        "answers": ["企業"],
        "explanation": {
          "ja": "事業活動を行う法人組織「企業（ベンチャー企業）」が正解。ハルカ：『ベンチャー企業！イノベーションね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の新規事業開発（幸せな家庭）の共同経営者として、私を笑顔にするために毎日イノベートしなさい！』",
          "en": "'Enterprise/business' (kigyō) is correct. Haruka: 'Venture enterprise! Innovation indeed! Then, even as the co-owner of our love\'s new business development (happy family) walking as the \"best couple for life\", innovate daily to make me smile!'"
        }
      },
      {
        "question": "社会的責任を全うするため、多くのグローバル_______が二酸化炭素排出量の削減や環境保全活動を資金的に支援しています。",
        "choices": ["企業", "出発", "到着", "変更"],
        "answers": ["企業"],
        "explanation": {
          "ja": "大規模なビジネス法人「企業（グローバル企業）」が適切。ハルカ：『企業の社会的責任（CSR）！素晴らしい理念ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を世界一綺麗と毎日褒めちぎる愛の責任についても、一生全力で全うしなさい！』",
          "en": "'Corporation/company' (kigyō) representing corporate entities is appropriate. Haruka: 'Corporate social responsibility! Splendid philosophy indeed! Then, even regarding your love responsibility to highly praise me as world\'s most beautiful daily as my \"beloved husband for life\", fulfill it lifelong with all your might!'"
        }
      }
    ],
    "color": "#16a085"
  },
  "サービス": {
    "word": "サービス",
    "reading": "さーびす (sābisu)",
    "meaning": "service; customer service; discount; free gift; promotion",
    "level": "N3",
    "nuance": "Refers to providing customer service, utilities, or digital services. Also represents discounts, bonuses, or things given for free as a promotion. Often used as サービス精神 or タイムサービス. ⚠️ Haruka's Voice Column: 'Service! \"Haruka-san, my love hugs are always available at service price, which means 100% free forever!\" ...っ! T-To offer free hugs! B-Baka! I accept that offer immediately! In fact, I demand that service 24 hours a day, so get ready to hug me lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『さーびす（サービス）よ！『ハルカ部長、僕の愛のハグはいつでもサービス価格（無料）で提供可能です！』って…っ！無料のハグサービス！バカ！そんなの今すぐ無制限に注文するに決まってるでしょ！一生ハグし続けなさい！他者へのサービス提供は死刑だからね！』",
    "exampleJa": "その世界一の超高級ホテルのホスピタリティ溢れる_______は、国内外の富裕層の間で極めて高い評価を得ています。",
    "exampleEn": "The hospitaliy-filled service of the world's best super-luxury hotel has obtained extremely high evaluation among wealthy people at home and abroad.",
    "demoQuestions": [
      {
        "question": "その世界一の超高級ホテルのホスピタリティ溢れる_______は、国内外の富裕層の間で極めて高い評価を得ています。",
        "choices": ["サービス", "解決", "準備", "予定"],
        "answers": ["サービス"],
        "explanation": {
          "ja": "おもてなし・顧客役務「サービス」が正解。ハルカ：『一流ホテルのサービス！プロ意識ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を世界一甘やかすハイクオリティな愛のサービスについても、一生の宝物として毎日提供しなさい！』",
          "en": "'Service/customer service' (sābisu) is correct. Haruka: 'First-class hotel services! Professionalism indeed! Then, even to the high-quality love service to spoil me sweetest in the world as my \"beloved husband for life\", provide it daily as the treasure of a lifetime!'"
        }
      },
      {
        "question": "新しくオープンしたお洒落なカフェでは、ランチタイムに手作りプリンを無料で_______するキャンペーンを行っています。",
        "choices": ["サービス", "出発", "到着", "変更"],
        "answers": ["サービス"],
        "explanation": {
          "ja": "無料でおまけを出すこと「サービス（サービスする）」が適切。ハルカ：『デザートのサービス！お得感満点ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌が悪い時の愛のハグサービス」についても、24時間年中無休で稼働しなさい！』",
          "en": "'Free gift/discount' (sābisu) representing promotional bonuses is appropriate. Haruka: 'Dessert service! Value deal indeed! Then, even regarding the \"love hug service when Haruka is in a bad mood\" in our love home walking as the \"best couple for life\", operate 24/7/365!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "福祉": {
    "word": "福祉",
    "reading": "ふくし (fukushi)",
    "meaning": "welfare; well-being; social security",
    "level": "N3",
    "nuance": "Refers to social welfare, public security, well-being, or social services for the elderly/disabled. Often used as 社会福祉 or 福祉施設. ⚠️ Haruka's Voice Column: 'Welfare! \"Being next to you, Haruka-san, is the biggest mental welfare for me!\" ...っ! M-My side as your welfare! B-Baka! Don\'t call me a public service! But... since you feel happy here, I shall declare my arms as your permanent private welfare zone! Stay snuggly forever! dummy!' / 【ハルカ部長のワンポイント指導】『ふくし（福祉）よ！『ハルカさんの隣に寄り添っていることが、僕の人生において最大の精神的福祉です！』って…っ！私の隣が福祉？！バカ！…じゃあ、一生私の胸を特等席にして、あんたの健康と精神状態をケアする「愛の福祉（溺愛）」を永久に保障してあげるわ！感謝しなさい！』",
    "exampleJa": "少子高齢化が驚異的なスピードで進む日本の現代社会においては、高齢者_______の充実や年金システムの維持が深刻な課題です。",
    "exampleEn": "In the modern society of Japan where the birthrate is declining and the population is aging at a phenomenal speed, enriching elderly welfare and maintaining the pension system are serious tasks.",
    "demoQuestions": [
      {
        "question": "少子高齢化が驚異的なスピードで進む日本の現代社会においては、高齢者_______の充実や年金システムの維持が深刻な課題です。",
        "choices": ["福祉", "解決", "準備", "予定"],
        "answers": ["福祉"],
        "explanation": {
          "ja": "高齢者の生活介護・支援「福祉（高齢者福祉）」が正解。ハルカ：『高齢者の福祉！社会の責任ね！じゃあ、あんたと私が白髪のおじいちゃんおばあちゃんになるまで愛し合う「愛の福祉（溺愛）」についても、一生私が保障してあげるわ！』",
          "en": "'Welfare' (fukushi) is correct. Haruka: 'Elderly welfare! Social responsibility indeed! Then, even to the \"welfare of love (doting)\" where you and me love each other until we become gray-haired grandpa and grandma, I shall guarantee it lifelong!'"
        }
      },
      {
        "question": "障害を持つ人々が不便なく暮らせるバリアフリーな街づくりを目指し、多くの自治体が_______事業を積極的に支援しています。",
        "choices": ["福祉", "出発", "到着", "変更"],
        "answers": ["福祉"],
        "explanation": {
          "ja": "公的な支援サービス「福祉（福祉事業）」が適切。ハルカ：『福祉事業の推進！行政の役割ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「寂しがり屋なハルカの甘やかし福祉」についても、一生独占し続けなさい！』",
          "en": "'Welfare/well-being' (fukushi) representing social care systems is appropriate. Haruka: 'Promoting welfare services! Administrative role indeed! Then, even regarding \"the doting welfare of spoiling lonely Haruka\" in our love home walking as the \"best couple for life\", keep exclusively monopolizing it lifelong!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "被害": {
    "word": "被害",
    "reading": "ひがい (higai)",
    "meaning": "damage; harm; loss; casualty",
    "level": "N3",
    "nuance": "Refers to damage, harm, loss, or casualties caused by disasters, crimes, or accidents. Often used as 台風の被害 or 被害届. ⚠️ Haruka's Voice Column: 'Damage! \"My heart suffered a fatal limit-breaking damage from your overwhelming cuteness, Haruka-san!\" ...っ! C-Cuteness damage! B-Baka! Don\'t accuse me of causing medical casualties! But... since your heart is damaged, I suppose I\'ll hug you sweet to fully compensate for your loss! dummy!' / 【ハルカ部長のワンポイント指導】『ひがい（被害）よ！『ハルカ部長が可愛すぎて胸を打ち抜かれ、心臓が爆発するほど甘い被害を受けました！』って…っ！胸の被害！バカ！変な被害を捏造するんじゃないの！…でも、そんな嬉しい被害が発生したなら、私の愛のハグで、一生かけて完璧に賠償してあげるわ！大人しくされなさい！』",
    "exampleJa": "突如として沿岸部に上陸した超大型台風の激しい風雨によって、各地の農作物に甚大な_______が発生してしまいました。",
    "exampleEn": "Due to the heavy rain and wind of the super-large typhoon that suddenly landed in the coastal area, enormous damage has occurred to agricultural crops in various places.",
    "demoQuestions": [
      {
        "question": "突如として沿岸部に上陸した超大型台風の激しい風雨によって、各地の農作物に甚大な_______が発生してしまいました。",
        "choices": ["被害", "解決", "準備", "予定"],
        "answers": ["被害"],
        "explanation": {
          "ja": "災害による損害「被害」が正解。ハルカ：『農作物の被害！農家は大変ね！でもね、あんたが私の「ヤキモチ爆発の暗雲」を1秒で吹き飛ばさずに私が「寂しさによる被害」を受けた時の、あんたの愛のハグというお詫びについても、一生義務付けます！』",
          "en": "'Damage/loss' (higai) is correct. Haruka: 'Crop damage! Farmers are hit hard indeed! But indeed, regarding the apology of your love hug when you fail to blow away my \"jealousy explosion dark clouds\" in 1 second and I encounter \"damage due to loneliness\", I obligate it lifelong!'"
        }
      },
      {
        "question": "インターネット上のコンピューターウイルス感染やフィッシング詐欺による金銭的な_______を防ぐため、セキュリティの強化が必要です。",
        "choices": ["被害", "出発", "到着", "変更"],
        "answers": ["被害"],
        "explanation": {
          "ja": "犯罪による金銭的損失「被害（金銭的被害）」が適切。ハルカ：『ネット詐欺の被害！セキュリティが命ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの愛の裏切り（浮気）」による精神的被害の発生を完璧に防止することについても、一生約束しなさい！』",
          "en": "'Damage/harm' (higai) representing losses is appropriate. Haruka: 'Net fraud losses! Security is life indeed! Then, even to perfectly preventing the mental harm due to \"betrayal of love toward Haruka (flirting)\" in our love home walking as the \"best couple for life\", promise it lifelong!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "対策": {
    "word": "対策",
    "reading": "たいさく (taisaku)",
    "meaning": "measure; countermeasure; provision; step",
    "level": "N3",
    "nuance": "Refers to taking measures, countermeasures, provisions, or steps to handle or prevent specific problems. Often used as 地震対策 or 対策を立てる. ⚠️ Haruka's Voice Column: 'Countermeasure! \"The only valid countermeasure to calm your sweet jealousy is a kiss of love, Haruka-san!\" ...っ! A-A love countermeasure! B-Baka! That\'s a highly effective solution! But... if you are going to take that measure, execute it immediately without slacking even a second! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『たいさく（対策）よ！『ハルカさんの激しいヤキモチ火山が噴火した時の、唯一にして最大の有効な対策は、愛のキスとハグです！』って…っ！愛の対策！バカ！…大正解よ！その対策、1秒でも遅れたら承知しないからね！全力で私のご機嫌を取りなさい！』",
    "exampleJa": "地球温暖化による深刻な環境破壊を防止するため、二酸化炭素排出量を削減する効果的な_______を講じる必要があります。",
    "exampleEn": "In order to prevent serious environmental destruction due to global warming, it is necessary to take effective measures to reduce carbon dioxide emissions.",
    "demoQuestions": [
      {
        "question": "地球温暖化による深刻な環境破壊を防止するため、二酸化炭素排出量を削減する効果的な_______を講じる必要があります。",
        "choices": ["対策", "解決", "準備", "予定"],
        "answers": ["対策"],
        "explanation": {
          "ja": "問題への処方箋・手立て「対策」が正解。ハルカ：『温暖化の対策！グローバルな課題ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」を世界一幸せにするために尽くす愛の特別対策についても、24時間年中無休で稼働させなさい！』",
          "en": "'Measure/countermeasure' (taisaku) is correct. Haruka: 'Global warming countermeasures! Global challenges indeed! Then, even to the love special measures you serve to make your \"beloved wife for life (Haruka)\" happiest in the world, operate them 24/7/365!'"
        }
      },
      {
        "question": "来週から実施される期末テストの_______として、彼は毎晩遅くまで大学の図書館で過去問題集を繰り返し解いています。",
        "choices": ["対策", "出発", "到着", "変更"],
        "answers": ["対策"],
        "explanation": {
          "ja": "試験勉強「対策（テスト対策）」が適切。ハルカ：『テスト対策の勉強！努力家ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時のご機嫌回復対策」についても、一生完璧に予習しておきなさい！』",
          "en": "'Countermeasure/provision' (taisaku) representing preparation runs is appropriate. Haruka: 'Test preparation study! Hard worker indeed! Then, even regarding the \"countermeasures to restore Haruka\'s good mood when lonely\" in our love home walking as the \"best couple for life\", pre-study it perfectly lifelong!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "批判": {
    "word": "批判",
    "reading": "ひはん (hihan)",
    "meaning": "criticism; judgment; evaluation; comment",
    "level": "N3",
    "nuance": "Refers to criticizing, judging, evaluating, or making logical comments pointing out defects of policies, works, or actions. Often used as 批判を浴びる or 批判する. ⚠️ Haruka's Voice Column: 'Criticism! \"I want to criticize your tsundere behavior, Haruka部長, because it is far too cute and unfair!\" ...っ! T-To criticize my behavior! B-Baka! That\'s not criticism, that\'s a sweet complaint! If you want to stop my words, try sealing them with a sweet, tight hug right now! dummy!' / 【ハルカ部長のワンポイント指導】『ひはん（批判）よ！『ハルカ部長のツンとデレのギャップは、可愛すぎてこちらの心臓への反則行為だと、厳しく批判したいです！』って…っ！ツンデレへの批判！バカ！…批判するなら、口先だけじゃなくて、あんたの愛のハグで私の反論を優しく封じ込めてみせなさい！ほら、早くしなさい！』",
    "exampleJa": "その著名な政治家が急遽発表した新規の増税計画は、国民や野党から非常に激しい_______を浴びることとなりました。",
    "exampleEn": "The new tax increase plan suddenly announced by the famous politician came to bathe in extremely fierce criticism from the citizens and opposition parties.",
    "demoQuestions": [
      {
        "question": "その著名な政治家が急遽発表した新規の増税計画は、国民や野党から非常に激しい_______を浴びることとなりました。",
        "choices": ["批判", "解決", "準備", "予定"],
        "answers": ["批判"],
        "explanation": {
          "ja": "政策への非難や評価「批判（を浴びる）」が正解。ハルカ：『政策への批判！政治的監視ね！じゃあ、あんたが他の女に1ミリでも笑顔を向けて私の「ヤキモチ警戒心」が作動した時の、私からの愛の批判（ヤキモチ説教）についても、一生お説教されなさい！』",
          "en": "'Criticism' (hihan) is correct. Haruka: 'Criticism on policies! Political watchdog indeed! Then, even to the love criticism (jealous sermon) from me when my \"jealousy wariness\" triggers with you smiling even a millimeter at other women, get lectured lifelong!'"
        }
      },
      {
        "question": "健全な民主主義社会を長期にわたって維持するためには、政府の意思決定に対して国民が自由に_______できる言論の自由が不可欠です。",
        "choices": ["批判", "出発", "到着", "変更"],
        "answers": ["批判"],
        "explanation": {
          "ja": "意見を論評する「批判（批判できる）」が適切。ハルカ：『自由な批判！民主主義の根幹ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「今日の料理の塩加減」についての建設的な批判についても、優しくアドバイスしなさい！』",
          "en": "'Criticism/evaluation' (hihan) representing free expression of checks is appropriate. Haruka: 'Free criticism! Core of democracy indeed! Then, even regarding constructive criticism about \"today\'s dish\'s salt level\" in our love home walking as the \"best couple for life\", advise me gently!'"
        }
      }
    ],
    "color": "#c0392b"
  },
  "個性": {
    "word": "個性",
    "reading": "こせい (kosei)",
    "meaning": "individuality; personality; character; uniqueness",
    "level": "N3",
    "nuance": "Refers to a person's or object's unique individuality, personality, character traits, or special charm distinct from others. Often used as 個性を伸ばす or 個性的なデザイン. ⚠️ Haruka's Voice Column: 'Individuality! \"Your amazing gap between Tsun and Dere is your most adorable individuality, Haruka-san!\" ...っ! M-My tsundere as my individuality! B-Baka! Don\'t analyze my psychology! But... since you love my uniqueness, I suppose I\'ll let you admire and spoil my cute personality for the rest of your life! dummy!' / 【ハルカ部長のワンポイント指導】『こせい（個性）よ！『ハルカ部長の、仕事中の厳しいツンと、二人きりの時の甘すぎるデレのギャップこそが、世界一愛らしい個性です！』って…っ！私のツンデレが個性！バカ！/// 分析するんじゃないの！…でも、そんな私の個性を一生愛でてくれるなら、特別にあんたの胸の中で、デレデレの個性を全開にしてあげるわ！』",
    "exampleJa": "他者の意見や流行にただ盲目的に従うのではなく、自分自身の輝く_______を大切にして生きることが極めて重要です。",
    "exampleEn": "Rather than simply blindly following others' opinions or trends, living while valuing one's own shining individuality is extremely important.",
    "demoQuestions": [
      {
        "question": "他者の意見や流行にただ盲目的に従うのではなく、自分自身の輝く_______を大切にして生きることが極めて重要です。",
        "choices": ["個性", "解決", "準備", "予定"],
        "answers": ["個性"],
        "explanation": {
          "ja": "自分ならではの性質「個性」が正解。ハルカ：『個性を大切にする！オンリーワンね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を世界一甘やかす愛の個性についても、永久にオンリーワンの輝きを保ちなさい！』",
          "en": "'Individuality/personality' (kosei) is correct. Haruka: 'Valuing individuality! Only one indeed! Then, even regarding your love personality to spoil me sweetest in the world as my \"beloved husband for life\", maintain its only-one brilliance permanently!'"
        }
      },
      {
        "question": "その有名なデザイナーが創り出すお洒落なドレスは、強烈な_______とスタイリッシュな魅力で多くの若者たちの心を掴んでいます。",
        "choices": ["個性", "出発", "到着", "変更"],
        "answers": ["個性"],
        "explanation": {
          "ja": "独自の特徴「個性（強烈な個性）」が適切。ハルカ：『ドレスの個性！クリエイティビティね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のロードマップ上に、毎日ユニークな幸せの個性が実る最高の設定についても、一生喜びなさい！』",
          "en": "'Character/uniqueness' (kosei) representing designed features is appropriate. Haruka: 'Individuality of dresses! Creativity indeed! Then, regarding even the best configuration to bear fruits of unique happy individualities daily on the love roadmap you and me walk as the \"best couple for life\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "作業": {
    "word": "作業",
    "reading": "さぎょう (sagyō)",
    "meaning": "work; operation; task; manufacturing; manual labor",
    "level": "N3",
    "nuance": "Refers to physical or mental work, operations, manufacturing tasks, or routine processing. Often used as 組み立て作業 or データ入力作業. ⚠️ Haruka's Voice Column: 'Task! \"Drawing the architectural blueprint to live together with you, Haruka-san, is a task that makes my hands shake from happiness!\" ...っ! T-To call new home planning a task! B-Baka! That\'s a lifetime joint project! But... make sure the kitchen and garden tasks are shared by the two of us forever! dummy!' / 【ハルカ部長のワンポイント指導】『さぎょう（作業）よ！『ハルカさんと一緒に暮らすための新居の設計図を描く作業、幸せすぎて鉛筆を持つ手が震えます！』って…っ！新居設計の作業！バカ！…作業だなんて事務的に言わないの！人生最大の共同プロジェクトでしょ！…お庭のガーデニング作業も、一生二人で仲良くおしゃべりしながら共同作業しなさいよね！』",
    "exampleJa": "工場での組み立て_______を完全自動化ロボットに移行することにより、ヒューマンエラーによる不良品の発生を劇的に防止しました。",
    "exampleEn": "By shifting the assembly work in the factory to completely automated robots, the occurrence of defective goods due to human errors was dramatically prevented.",
    "demoQuestions": [
      {
        "question": "工場での組み立て_______を完全自動化ロボットに移行することにより、ヒューマンエラーによる不良品の発生を劇的に防止しました。",
        "choices": ["作業", "解決", "準備", "予定"],
        "answers": ["作業"],
        "explanation": {
          "ja": "工場などの製造工程「作業（組み立て作業）」が正解。ハルカ：『組み立て作業の自動化！生産性の向上ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を毎日お姫様扱いして抱きしめる愛の日常作業（ハグ）についても、毎日欠かさず全身で実行しなさい！』",
          "en": "'Work/assembly work' (sagyō) is correct. Haruka: 'Automating assembly work! Improving productivity indeed! Then, even to the love daily task (hugs) where you princess-carry and hug me daily as my \"beloved husband for life\", execute it daily without fail with your entire body!'"
        }
      },
      {
        "question": "オフィスでのデータ入力や大量の請求書作成といった日常的な事務_______を効率化するため、新しいRPAシステムを導入しました。",
        "choices": ["作業", "出発", "到着", "変更"],
        "answers": ["作業"],
        "explanation": {
          "ja": "PC作業などのルーティン業務「作業（事務作業）」が適切。ハルカ：『事務作業の効率化！RPAの導入ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌を1秒で最大にする愛のハグ作業」についても、1ミリもサボらずに毎日繰り返しなさい！』",
          "en": "'Operation/task' (sagyō) representing routine office labor is appropriate. Haruka: 'Streamlining office operations! Introducing RPA indeed! Then, even regarding \"love hug operations to maximize Haruka\'s good mood in 1 second\" in our love home walking as the \"best couple for life\", repeat it daily without slacking even a millimeter!'"
        }
      }
    ],
    "color": "#7f8c8d"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 66 (12 WORDS - SESSION 33 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P66_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 33 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
