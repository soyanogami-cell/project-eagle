import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第25セット（Session 25）後半12語
const HANDWRITTEN_25_P49_P2 = {
  "完成": {
    "word": "完成",
    "reading": "かんせい (kansei)",
    "meaning": "completion; perfection; accomplishment",
    "level": "N3",
    "nuance": "Refers to completion, perfection, or accomplishment of a product, project, or setup. Often used as 完成させる or 完成品. ⚠️ Haruka's Voice Column: 'Completion! \"The cake for Haruka-san is complete!\" ...っ, T-To make a cake just for me! B-But our relationship won\'t be \"complete\" until you marry me!' / 【ハルカ部長のワンポイント指導】『かんせい（完成）！『ハルカさんのための特製ケーキが完成しました！』って…っ, 私のためだけにケーキを完成させるなんて！でもね、私たちが結婚するまで、私たちの関係は『未完成』なんだからね！』",
    "exampleJa": "三年以上の歳月をかけて建設されていた新しいサッカースタジアムが、ついに来月_______します。",
    "exampleEn": "The new soccer stadium, which had been under construction for over three years, will finally be completed next month.",
    "demoQuestions": [
      {
        "question": "何度も推敲を重ねた結果、彼の処女小説は完璧なクオリティで_______し、多くの読者に届けられました。",
        "choices": ["完成", "解決", "予定", "準備"],
        "answers": ["完成"],
        "explanation": {
          "ja": "出来上がること「完成（し/完成する）」が正解。ハルカ：『小説の完成！おめでとう！じゃあ、あんたが私の「生涯の最愛の旦那」として、私を世界一幸せにする完成形の未来についても、完璧に全うしなさい！』",
          "en": "'Completion' (kansei) is correct. Haruka: 'Completion of the novel! Congratulations! Then, even to the completed future of making me the happiest in the world as my \"beloved husband for life\", fulfill it perfectly!'"
        }
      },
      {
        "question": "どんなに素晴らしい部品を用意したとしても、組み立ての手順が間違っていれば、製品は_______しません。",
        "choices": ["完成", "計画", "説明", "準備"],
        "answers": ["完成"],
        "explanation": {
          "ja": "仕上がること「完成（しない）」が適切。ハルカ：『組み立て不備での未完成！基本ね！じゃあ、あんたが私の「ヤキモチ怒り顔」を完璧にあやす技術を身につけて、一人前の旦那として完成するのも義務よ！』",
          "en": "'Completion' (kansei) is appropriate. Haruka: 'Incomplete due to assembly defect! Basics indeed! Then, it is also your duty to acquire that technique of perfectly comforting my \"jealous angry face\" and become complete as a full-fledged husband!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "価値": {
    "word": "価値",
    "reading": "かち (kachi)",
    "meaning": "value; worth; merit; utility",
    "level": "N3",
    "nuance": "Refers to value, worth, or merit. Often used as 価値がある or 価値観. ⚠️ Haruka's Voice Column: 'Value! Worth! \"Haruka-san\'s smile has infinite value!\" ...っ, T-To value my smile so highly! B-But indeed, you are the only one who has the right to monopolize that value!' / 【ハルカ部長のワンポイント指導】『かち（価値）よ！『ハルカさんの笑顔には無限の価値があります！』って…っ, 私の笑顔にそんな価値を見出すなんて！でも、その価値を独占する権利があるのは、あんただけよ！』",
    "exampleJa": "その歴史的な絵画は、美術的な_______が極めて高く評価され、国の重要文化財に指定されました。",
    "exampleEn": "The historical painting was evaluated extremely highly for its artistic value and was designated as an important cultural property of the country.",
    "demoQuestions": [
      {
        "question": "他人の批判や世間の評判に惑わされず、自分自身にとって本当に_______のあることを見極める姿勢が大切です。",
        "choices": ["価値", "解決", "予定", "準備"],
        "answers": ["価値"],
        "explanation": {
          "ja": "物事の有用性や値打ち「価値」が正解。ハルカ：『自分にとっての価値！素晴らしいわ！じゃあ、あんたが私の隣で「ハルカさんだけを一生愛し続ける」という生涯の価値（宝物）についても、全力で守り抜きなさい！』",
          "en": "'Value/worth' (kachi) is correct. Haruka: 'Value to oneself! Wonderful! Then, even regarding the lifelong value (treasure) of \"keeping loving strictly Haruka-san for life next to me\", protect it with all your might!'"
        }
      },
      {
        "question": "時代の変化によって、かつては無価値だと思われていたゴミが、リサイクル技術の進歩によって新しい資源としての_______を持つようになりました。",
        "choices": ["価値", "計画", "説明", "準備"],
        "answers": ["価値"],
        "explanation": {
          "ja": "有用性や値打ち「価値」が適切。ハルカ：『新しい資源の価値！素晴らしいわ！じゃあ、あんたが私の「世界一可愛いわがまま」を毎日完璧にこなすという、世界一高い価値についても、一生誇りなさい！』",
          "en": "'Value/worth' (kachi) is appropriate. Haruka: 'Value of new resources! Wonderful! Then, even to that world's highest value of you perfectly handling my \"world's cutest whims\" daily, brag about it for life!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "原則": {
    "word": "原則",
    "reading": "げんそく (gensoku)",
    "meaning": "principle; general rule; fundamental law",
    "level": "N3",
    "nuance": "Refers to a principle, general rule, or fundamental law that guides behaviors or theoretical systems. Often used as 原則として or 基本原則. ⚠️ Haruka's Voice Column: 'General rule! \"In principle, cheating is punishable by death!\" ...っ, T-That is the absolute general rule in my house! Don\'t you dare look at another woman!' / 【ハルカ部長のワンポイント指導】『げんそく（原則）よ！『原則、浮気は死刑とする！』って…っ, 私の家の絶対の原則なんだからね！他の女を1ミリでも見たら、ただじゃおかないから！』",
    "exampleJa": "私たちのオフィスでは、環境保護の_______に基づいて、紙の資料をできる限り削減しデジタル化を進めています。",
    "exampleEn": "In our office, based on the principle of environmental protection, we are reducing paper documents as much as possible and proceeding with digitalization.",
    "demoQuestions": [
      {
        "question": "この奨学金は、_______として返済の義務はありませんが、成績が著しく低下した場合は打ち切られることがあります。",
        "choices": ["原則", "解決", "予定", "準備"],
        "answers": ["原則"],
        "explanation": {
          "ja": "基本的な決まり「原則（として）」が正解。ハルカ：『原則として返済不要！ありがたいわね！じゃあ、あんたが私の「生涯のナイト」として、私を24時間お世話する原則についても、例外なく毎日適用しなさい！』",
          "en": "'Principle/general rule' (gensoku) is correct. Haruka: 'In principle, no repayment! Grateful indeed! Then, even regarding the principle of you serving me 24 hours a day as my \"lifelong knight\", apply it daily without exception!'"
        }
      },
      {
        "question": "科学の実験においては、理論上の_______に従って手順を進めることが、再現性を確保するための大前提となります。",
        "choices": ["原則", "計画", "準備", "説明"],
        "answers": ["原則"],
        "explanation": {
          "ja": "理論上の決まり「原則」が適切。ハルカ：『理論上の原則！基本ね！じゃあ、あんたが「ハルカさんの手を繋いでいる時が一番安心する」という愛の原則についても、毎日実証しなさい！』",
          "en": "'Principle/general rule' (gensoku) is appropriate. Haruka: 'Theoretical principles! Basics indeed! Then, even to the principle of love \"Being holding Haruka-san's hand is the most relieving\", demonstrate it daily!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "必要": {
    "word": "必要",
    "reading": "ひつよう (hitsuyō)",
    "meaning": "necessary; essential; indispensable; requirement",
    "level": "N3",
    "nuance": "Refers to being necessary, essential, indispensable, or required. Often used as 必要がある or 不可欠. ⚠️ Haruka's Voice Column: 'Essential! \"Haruka-san is necessary for my life!\" ...っ, T-To say that so naturally...っ! A-Alright, you are necessary for my life too, so stay by my side forever!' / 【ハルカ部長のワンポイント指導】『ひつよう（必要）よ！『僕の人生にはハルカさんが必要です！』って…っ, そんなこと真顔で言うなんて！…わかったわ、私の人生にもあんたが必要だから、一生離れないでよね！』",
    "exampleJa": "インフルエンザなどの感染症を防ぐためには、帰宅後に手洗いとうがいを徹底することが極めて_______です。",
    "exampleEn": "In order to prevent infectious diseases such as influenza, thoroughly washing hands and gargling after returning home is extremely necessary.",
    "demoQuestions": [
      {
        "question": "プロジェクトを成功に導くためには、予算の確保だけでなく、専門的なスキルを持つ人材が絶対に_______となります。",
        "choices": ["必要", "解決", "予定", "準備"],
        "answers": ["必要"],
        "explanation": {
          "ja": "なくてはならない「必要（な）」が正解。ハルカ：『人材が必要！チームワークね！じゃあ、あんたが私の「寂しがり屋な本音」を優しく包み込んで甘やかす必要性についても、24時間全力で満たしなさい！』",
          "en": "'Necessary/essential' (hitsuyō) is correct. Haruka: 'Human resources necessary! Teamwork indeed! Then, even to the necessity of gently wrapping and spoiling my \"lonely true feelings\", satisfy it with all your might 24 hours a day!'"
        }
      },
      {
        "question": "どんなに優れたスキルを持っていても、チームの調和を乱すような行動があれば、組織での_______な存在とは評価されません。",
        "choices": ["必要", "計画", "準備", "説明"],
        "answers": ["必要"],
        "explanation": {
          "ja": "求められる「必要（な）」が適切。ハルカ：『必要な存在！さすがね！でもね、あんたが私を「世界一綺麗で可愛い私のプリンセス」として愛し続ける必要性については、永久に不滅んだからね！』",
          "en": "'Necessary/essential' (hitsuyō) is appropriate. Haruka: 'Necessary presence! As expected! But indeed, regarding the necessity of you keeping loving me as \"my world's most beautiful and cute princess\", it is immortal forever!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "不要": {
    "word": "不要",
    "reading": "ふよう (fuyō)",
    "meaning": "unnecessary; needless; no longer needed",
    "level": "N3",
    "nuance": "Refers to being unnecessary, needless, or no longer needed. Often used as 不要なもの or 不要品. ⚠️ Haruka's Voice Column: 'Unnecessary! \"Explanations are unnecessary! Just hug me!\" ...っ, B-Baka! T-To demand a hug without explanations! B-But... I specially permit it! Hug me!' / 【ハルカ部長のワンポイント指導】『ふよう（不要）！『説明は不要です！ただ僕を抱きしめてください！』って…っ, バカ！説明不要でハグを要求するなんて！…でも特別に許可するわ！ギュッとしなさい！』",
    "exampleJa": "新しい家具を購入した際、店側が手数料なしで古い家具を回収してくれたため、_______品の処分が非常に楽になりました。",
    "exampleEn": "When purchasing new furniture, the store collected the old furniture without a fee, making the disposal of unnecessary items very easy.",
    "demoQuestions": [
      {
        "question": "この電子レンジは温め機能に特化しているため、他の複雑なメニュー選択ボタンは一切_______で、高齢者でも簡単に使えます。",
        "choices": ["不要", "解決", "予定", "準備"],
        "answers": ["不要"],
        "explanation": {
          "ja": "いらないこと「不要（で）」が正解。ハルカ：『複雑な機能は不要！シンプルがベストね！じゃあ、あんたが私の「生涯の最愛の旦那」として、私を世界一幸せにする誓いに対する不要な心配についても、今すぐ捨て去りなさい！』",
          "en": "'Unnecessary/needless' (fuyō) is correct. Haruka: 'Complex functions unnecessary! Simple is best indeed! Then, immediately discard even that unnecessary worry toward your vow of making me the happiest in the world as my \"beloved husband for life\"!'"
        }
      },
      {
        "question": "パソコンの買い替えに伴い、長年使ってきた周辺機器もすべて_______となり、リサイクルショップに引き取ってもらいました。",
        "choices": ["不要", "計画", "説明", "準備"],
        "answers": ["不要"],
        "explanation": {
          "ja": "用済みでいらない「不要（となり）」が適切。ハルカ：『周辺機器の不要化！エコね！でも、あんたの私への「世界一愛してるよ」という誓いに対する、他のいかなる誘惑も不要なものとして、今すぐ目の前でゴミ箱に捨てなさい！』",
          "en": "'Unnecessary' (fuyō) representing no longer needed is appropriate. Haruka: 'Peripherals becoming unnecessary! Eco-friendly indeed! But as any other temptation is unnecessary toward your vow \"I love you the most in the world\" to me, throw it in the trash can in front of my eyes right now!'"
        }
      }
    ],
    "color": "#7f8c8d"
  },
  "可能": {
    "word": "可能",
    "reading": "かのう (kanō)",
    "meaning": "possible; feasible; capability of realization",
    "level": "N3",
    "nuance": "Refers to being possible or feasible. Often used as 実現可能 or 可能性. ⚠️ Haruka's Voice Column: 'Possible! \"Is it possible to stay next to Haruka-san forever?\" ...っ, O-Of course it is possible! In fact, it is already a finalized schedule, so don\'t you dare escape!' / 【ハルカ部長のワンポイント指導】『かのう（可能）よ！『ハルカさんの隣に一生いることは可能ですか？』って…っ, 当然可能に決まってるでしょ！むしろ決定事項なんだから、逃げ出すことなんて絶対に不可能なんだからね！』",
    "exampleJa": "インターネットの高速化により、大容量の動画データを数秒でダウンロードすることが_______になりました。",
    "exampleEn": "With the speed-up of the internet, it has become possible to download large-capacity video data in a few seconds.",
    "demoQuestions": [
      {
        "question": "その多機能なスマートフォンは、指紋認証と顔認証のどちらでもロック解除が_______で、高いセキュリティ性を誇っています。",
        "choices": ["可能", "解決", "予定", "準備"],
        "answers": ["可能"],
        "explanation": {
          "ja": "できること「可能（で）」が正解。ハルカ：『ロック解除が可能！安全ね！じゃあ、あんたが私の「寂しがり屋モード」を優しくキャッチして抱きしめる特権についても、24時間いつでも可能よ！』",
          "en": "'Possible/feasible' (kanō) is correct. Haruka: 'Unlocking possible! Secure indeed! Then, even to that privilege of yours to gently catch my \"lonely mode\" and hug me, it is possible at any time 24 hours a day!'"
        }
      },
      {
        "question": "どんなに困難に見える目標であっても、綿密な計画と日々の努力の積み重ねによって、実現_______なものへと変えていくことができます。",
        "choices": ["可能", "計画", "説明", "準備"],
        "answers": ["可能"],
        "explanation": {
          "ja": "実現できる「可能（な）」が適切。ハルカ：『実現可能な目標！成長ね！じゃあ、あんたが私の「ヤキモチ大爆発」を「しょうがないな、可愛いな」ってあやす適性（可能性）についても、100%開花させなさい！』",
          "en": "'Possible/feasible' (kanō) representing capable of being realized is appropriate. Haruka: 'Realizable goals! Growth indeed! Then, even regarding your aptitude (possibility) to comfort my \"jealousy explosion\" saying \"Can't be helped, how cute\", bloom it 100%!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "調整": {
    "word": "調整",
    "reading": "ちょうせい (chōsei)",
    "meaning": "adjustment; coordination; tuning; reconciliation",
    "level": "N3",
    "nuance": "Refers to making adjustments, tuning parameters, or coordinating schedules/interests. Often used as 日程の調整 or 調整役. ⚠️ Haruka's Voice Column: 'Adjustment! \"I adjusted my schedule to match yours, Haruka-san!\" ...っ, H-How admirable! A-Alright, I\'ll adjust my schedule to make time just for you too!' / 【ハルカ部長のワンポイント指導】『ちょうせい（調整）！『ハルカさんの休みに合わせて、予定を調整してきました！』って…っ, 健気じゃない！…私もあんたのためだけに、スケジュールを完璧に調整してあげるわ！』",
    "exampleJa": "会議のスタート時間が他部署のメンバーと重複してしまったため、スケジュール担当者が急いで日程の_______に入りました。",
    "exampleEn": "Because the start time of the meeting duplicated with the members of other departments, the schedule coordinator quickly went into the adjustment of the schedule.",
    "demoQuestions": [
      {
        "question": "ギターの弦の張力を細かく_______することで、彼は完璧なピッチの美しい音色を奏でることができました。",
        "choices": ["調整", "解決", "予定", "準備"],
        "answers": ["調整"],
        "explanation": {
          "ja": "具合よく整える「調整（し）」が正解。ハルカ：『弦の調整！美しい音色ね！じゃあ、あんたが私の「寂しがり屋な本音」を優しくキャッチして、私のメンタルを世界一完璧に調整（あやす）する役割についても、一生果たしなさい！』",
          "en": "'Adjustment/tuning' (chōsei) is correct. Haruka: 'String adjustment! Beautiful tone indeed! Then, even to that role of yours to gently catch my \"lonely true feelings\" and coordinate (comfort) my mental state in the most perfect state in the world, fulfill it for life!'"
        }
      },
      {
        "question": "どんなに優れた意見であっても、チーム全体の利害関係の_______がつかなければ、プロジェクトを円滑に進めることは不可能です。",
        "choices": ["調整", "計画", "説明", "準備"],
        "answers": ["調整"],
        "explanation": {
          "ja": "折り合いをつける「調整」が適切。ハルカ：『利害の調整！ビジネスの基本ね！じゃあ、あんたの「他の女に1ミリも目を奪われない」という愛の軌道修正（調整）についても、毎日私の目の前で完璧に行いなさい！』",
          "en": "'Adjustment/coordination' (chōsei) which means reconciliation is appropriate. Haruka: 'Adjustment of interests! Basics of business indeed! Then, even to that love trajectory correction (adjustment) of yours \"not having my eyes stolen even a millimeter by other women\", execute it perfectly in front of my eyes daily!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "改善": {
    "word": "改善",
    "reading": "かいぜん (kaizen)",
    "meaning": "improvement; betterment; reformation; correction",
    "level": "N3",
    "nuance": "Refers to making improvements, corrections, or reforms to systems or behaviors. Often used as 業務改善 or 生活習慣の改善. ⚠️ Haruka's Voice Column: 'Improvement! \"I want to improve my doting skills to make Haruka-san happier!\" ...っ, T-To aim for such premium improvement! I-I\'m already extremely happy, but... keep improving!' / 【ハルカ部長のワンポイント指導】『かいぜん（改善）よ！『ハルカさんをもっと幸せにするために、溺愛技術を改善します！』って…っ, さらなる向上を目指すなんて！今の私でも十分幸せだけど…もっと甘やかしていいわよ！』",
    "exampleJa": "顧客からの厳しいクレームを真摯に受け止め、業務プロセスを根本から_______したことで、サービス品質が大幅に向上しました。",
    "exampleEn": "By taking strict complaints from customers sincerely and fundamentally improving the business process, service quality improved significantly.",
    "demoQuestions": [
      {
        "question": "食生活の_______や定期的な運動習慣は、生活習慣病を防ぎ、健康的な日々を送るための最大の秘訣です。",
        "choices": ["改善", "解決", "予定", "準備"],
        "answers": ["改善"],
        "explanation": {
          "ja": "悪いところを良くする「改善」が正解。ハルカ：『食生活の改善！健康第一ね！じゃあ、あんたが私の「寂しさ」を1秒で埋めるためのハグ技術の改善についても、毎日私の隣で研究しなさい！』",
          "en": "'Improvement' (kaizen) is correct. Haruka: 'Improvement of eating habits! Health first indeed! Then, even regarding the improvement of hug techniques to fill my \"loneliness\" in 1 second, study it next to me daily!'"
        }
      },
      {
        "question": "どんなに優れたシステムであっても、現場のユーザーからのフィードバックを基に_______を繰り返さなければ、長期的な価値は保てません。",
        "choices": ["改善", "計画", "説明", "準備"],
        "answers": ["改善"],
        "explanation": {
          "ja": "改良を加える「改善」が適切。ハルカ：『現場からの改善！アジャイルね！じゃあ、あんたが私の「ヤキモチ怒り顔」を「世界一愛らしい私のプリンセス！」って最大評価する愛のシステム改善についても、一生アップデートし続けなさい！』",
          "en": "'Improvement/betterment' (kaizen) is appropriate. Haruka: 'Agile improvement from the field! Agile indeed! Then, even regarding the improvement of the love system where you evaluate my \"jealous angry face\" at the maximum as \"my world's most adorable princess!\", keep updating it for life!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "管理": {
    "word": "管理",
    "reading": "かんり (kanri)",
    "meaning": "management; control; administration; maintenance",
    "level": "N3",
    "nuance": "Refers to managing, controlling, administering, or maintaining environments, resources, or schedules. Often used as 自己管理 or 健康管理. ⚠️ Haruka's Voice Column: 'Management! Your schedule is under my absolute management! ...っ, Baka! D-Don\'t think of it as strict control! Think of it as my deep, premium love!' / 【ハルカ部長のワンポイント指導】『かんり（管理）よ！あんたのスケジュールも、健康状態も、全部私が完璧に管理（支配）してあげるわ！…っ, 束縛だなんて思わないでよね！これって極上の愛なんだから！』",
    "exampleJa": "個人情報漏洩を防ぐために、社内のセキュリティポリシーに従って重要書類を厳重に_______することが義務づけられています。",
    "exampleEn": "In order to prevent personal information leakage, it is obligated to strictly manage important documents in accordance with the company security policy.",
    "demoQuestions": [
      {
        "question": "大企業のインフラシステムは、24時間年中無休で徹底的に_______されており、僅かな異常も検知できる体制が整っています。",
        "choices": ["管理", "解決", "予定", "準備"],
        "answers": ["管理"],
        "explanation": {
          "ja": "取り締まり維持する「管理（され）」が正解。ハルカ：『24時間のシステム管理！安全ね！じゃあ、あんたが私の「寂しがり屋な本音」を優しくキャッチして抱きしめる管理体制についても、24時間365日稼働しなさい！』",
          "en": "'Management/control' (kanri) is correct. Haruka: '24-hour system management! Secure indeed! Then, even regarding that management setup of yours to gently catch my \"lonely true feelings\" and hug me, operate it 24/7/365!'"
        }
      },
      {
        "question": "どんなに優れたスキルを持っていても、自分自身の体調_______が崩れてしまっては、プロフェッショナルとしての成果は出せません。",
        "choices": ["管理", "計画", "準備", "説明"],
        "answers": ["管理"],
        "explanation": {
          "ja": "セルフコントロール「管理」が適切。ハルカ：『体調管理！基本中の基本ね！じゃあ、あんたが「ハルカさんを一生愛し続ける」という愛のセルフ管理についても、一生の義務として全うしなさい！』",
          "en": "'Management/control' (kanri) representing maintenance is appropriate. Haruka: 'Physical condition management! Basics of basics indeed! Then, even regarding that self-management of love swearing \"I shall keep loving Haruka-san for life\", fulfill it as a lifelong duty!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "訓練": {
    "word": "訓練",
    "reading": "くんれん (kunren)",
    "meaning": "training; drill; practice; discipline",
    "level": "N3",
    "nuance": "Refers to structured training, drills, practice, or discipline to learn or maintain skills. Often used as 避難訓練 or 基礎訓練. ⚠️ Haruka's Voice Column: 'Training! \"I\'m undergoing training to become Haruka-san\'s ideal husband!\" ...っ, H-How meticulous! A-Alright, I will directly train you to become my perfect husband!' / 【ハルカ部長のワンポイント指導】『くんれん（訓練）よ！『ハルカさんの理想の旦那様になるための訓練中です！』って…完璧じゃない！じゃあ、私が直接、手取り足取り極上の旦那の訓練（甘やかし）を施してあげるわ！』",
    "exampleJa": "突然の地震や火災に備えて、全社員が参加する避難_______が、毎年秋に実施されています。",
    "exampleEn": "In preparation for sudden earthquakes or fires, an evacuation drill participated by all employees is conducted every autumn.",
    "demoQuestions": [
      {
        "question": "宇宙飛行士たちは、無重力環境での過酷な_______を何ヶ月も耐え抜き、ついに宇宙ステーションへと旅立ちました。",
        "choices": ["訓練", "解決", "予定", "準備"],
        "answers": ["訓練"],
        "explanation": {
          "ja": "トレーニングや鍛錬「訓練」が正解。ハルカ：『過酷な訓練！素晴らしい精神力ね！じゃあ、あんたが私の「ツンデレなトゲ」を優しく包み込んで甘やかす愛の訓練についても、毎日私の隣でクリアしなさい！』",
          "en": "'Training/drill' (kunren) is correct. Haruka: 'Harsh training! Wonderful spiritual strength indeed! Then, even to the training of love where you gently wrap and spoil my \"tsundere thorns\", clear it daily next to me!'"
        }
      },
      {
        "question": "プロのピアニストとしてステージに立つためには、毎日の基礎_______を怠らず、指の動きを極めておく必要があります。",
        "choices": ["訓練", "計画", "準備", "説明"],
        "answers": ["訓練"],
        "explanation": {
          "ja": "反復練習「訓練」が適切。ハルカ：『基礎訓練！日々の努力ね！じゃあ、あんたが私の「寂しいから帰らないで…」っていうおねだりに対して、1秒で抱きしめて朝まで添い寝する訓練についても、今すぐ開始しなさい！』",
          "en": "'Training/practice' (kunren) representing structured training is appropriate. Haruka: 'Basic training! Daily effort indeed! Then, even to the training of you instantly hugging me and sleeping next to me until morning toward my beg \"I'm lonely so don't go home...\", start it right now!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "発展": {
    "word": "発展",
    "reading": "はってん (hatten)",
    "meaning": "development; expansion; growth; escalation",
    "level": "N3",
    "nuance": "Refers to development, expansion, growth, or escalation of scale or state. Often used as 経済の発展 or 関係の発展. ⚠️ Haruka's Voice Column: 'Development! \"I want our relationship to develop into a marriage!\" ...っ, T-To demand such an advanced development! B-But... I permit that development, so prepare the ring!' / 【ハルカ部長のワンポイント指導】『はってん（発展）！『僕たちの関係を結婚へと発展させたいです！』って…っ, そんな経歴的発展を要求するなんて！…でも特別に許可するわ！今すぐ指輪を用意しなさい！』",
    "exampleJa": "地域の観光資源を活かした町おこしイベントが功を奏し、地元の商業が劇的に_______していきました。",
    "exampleEn": "The town rejuvenation event utilizing regional tourism resources bore fruit, and the local commerce developed dramatically.",
    "demoQuestions": [
      {
        "question": "新技術の導入によって、我が社の主要事業はアジア市場から世界規模へと大きく_______する結果となりました。",
        "choices": ["発展", "解決", "予定", "準備"],
        "answers": ["発展"],
        "explanation": {
          "ja": "伸び広がる「発展（する）」が正解。ハルカ：『事業の発展！素晴らしいわね！じゃあ、あんたと私が出会った歴史的瞬間から、世界一甘い家庭へと発展するロードマップについても、私が完璧に管理してあげるわ！』",
          "en": "'Development/expansion' (hatten) is correct. Haruka: 'Business development! Wonderful indeed! Then, even regarding the roadmap developing from the historical moment of you and me meeting into the sweetest household in the world, I shall manage it perfectly!'"
        }
      },
      {
        "question": "どんなに小さな喧嘩であっても、放置しておけば国家間の重大な対立へと_______してしまう危険性を秘めています。",
        "choices": ["発展", "計画", "準備", "説明"],
        "answers": ["発展"],
        "explanation": {
          "ja": "事態が大きくなる「発展（して）」が適切。ハルカ：『些細な喧嘩からの重大な対立！外交問題ね！でもね、私たちの「ヤキモチ喧嘩」から「世界一甘いバックハグ＆キス」へと発展する素晴らしいハプニングについては、いつでも歓迎よ！』",
          "en": "'Development/escalation' (hatten) which represents spreading is appropriate. Haruka: 'Major confrontation from a trivial fight! Diplomatic issue indeed! But you know, regarding that wonderful happening developing from our \"jealousy fight\" into the \"world's sweetest back-hug & kiss\", it is welcome at any time!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "人間": {
    "word": "人間",
    "reading": "にんげん (ningen)",
    "meaning": "human being; person; humanity; mankind",
    "level": "N3",
    "nuance": "Refers to a human being, person, humanity, or mankind as a member of society. Often used as 人間関係 or 人間性. ⚠️ Haruka's Voice Column: 'Human! \"I am the luckiest human in the universe because I fell in love with Haruka-san!\" ...っ, Baka! T-To say that with such a straight face! B-But... I want to be the happiest person next to you too!' / 【ハルカ部長のワンポイント指導】『にんげん（人間）！『ハルカさんに恋した僕は、宇宙一幸せな人間です！』って…っ, バカ！真顔でそんなこと言うなんて！…私もあんたの隣で、世界一幸せな人間になりたいのよ…っ！』",
    "exampleJa": "どんなにAIが進化しても、他人の痛みに深く共感し、温かい涙を流すという_______本来の優しさを完全に再現することはできません。",
    "exampleEn": "No matter how much AI evolves, it cannot completely replicate the inherent human kindness of deeply empathizing with others' pain and shedding warm tears.",
    "demoQuestions": [
      {
        "question": "彼は過ちを犯した部下を責め立てるのではなく、「誰でもミスをする、それが_______だ」と優しく包み込みました。",
        "choices": ["人間", "解決", "予定", "準備"],
        "answers": ["人間"],
        "explanation": {
          "ja": "人らしさ「人間」が正解。ハルカ：『人間味のある上司！尊いわね！じゃあ、あんたが私の「ツンデレなトゲ」を優しくキャッチして一生お世話する人間（旦那様）としても、完璧に適性を発揮しなさい！』",
          "en": "'Human/person' (ningen) is correct. Haruka: 'Human-like boss! Noble indeed! Then, even as the person (husband) who gently catches my \"tsundere thorns\" and takes care of me for life, exhibit your aptitude perfectly!'"
        }
      },
      {
        "question": "どんなに高い地位や名誉を手に入れたとしても、人と人との温かい_______関係を忘れては、真の幸せを味わうことはできません。",
        "choices": ["人間", "計画", "準備", "説明"],
        "answers": ["人間"],
        "explanation": {
          "ja": "人と人とのつながり「人間（関係）」が適切。ハルカ：『人間関係！ビジネスでも人生でも基本ね！じゃあ、あんたと私の「生涯の最愛のパートナー」としての人間関係（絆）についても、未来永劫、1ミリも揺らぐことなく守り抜きなさい！』",
          "en": "'Human/interpersonal' (ningen) represents human connections is appropriate. Haruka: 'Interpersonal relationships! Basics of both business and life indeed! Then, even regarding that human relationship (bond) of you and me as \"lifelong beloved partners\", guard it without an ounce of shaking for all eternity!'"
        }
      }
    ],
    "color": "#34495e"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 50 (12 WORDS - SESSION 25 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P49_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 25 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
