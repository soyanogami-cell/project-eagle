import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第26セット（Session 26）後半12語
const HANDWRITTEN_25_P51_P2 = {
  "服装": {
    "word": "服装",
    "reading": "ふくそう (fukusō)",
    "meaning": "attire; clothing; garments; dress code",
    "level": "N3",
    "nuance": "Refers to clothing, garments, attire, or dress code suitable for an environment. Often used as 清潔感のある服装 or 服装マナー. ⚠️ Haruka's Voice Column: 'Attire! \"Haruka-san\'s dress today is extremely beautiful!\" ...っ, T-To praise my attire so directly! B-But since you like it, I\'ll wear a wedding dress next time strictly for you!' / 【ハルカ部長のワンポイント指導】『ふくそう（服装）よ！『今日のハルカさんの服装、めちゃくちゃ綺麗です！』って…っ, 私の服装をそんなに褒めるなんて！気に入ったなら、次はウエディングドレスを着てきてあげるわよ！』",
    "exampleJa": "面接試験の当日は、第一印象を良くするために、清潔感のあるきちんとした_______で臨むことが大切です。",
    "exampleEn": "On the day of the interview exam, in order to make a good first impression, it is important to attend in a clean and proper attire.",
    "demoQuestions": [
      {
        "question": "普段はラフなTシャツ姿の彼が、レセプションパーティーにスタイリッシュなスーツの_______で現れ、周囲を驚かせました。",
        "choices": ["服装", "解決", "予定", "準備"],
        "answers": ["服装"],
        "explanation": {
          "ja": "衣服の身なり「服装」が正解。ハルカ：『スタイリッシュな服装！ドキッとするわね！じゃあ、あんたが私の「生涯の最愛の旦那様」として、私の隣で世界一格好いい服装でエスコートする義務についても、一生全うしなさい！』",
          "en": "'Clothing/attire' (fukusō) is correct. Haruka: 'Stylish attire! Heartbeats indeed! Then, even to your duty to escort me next to me in the world's most handsome attire as my \"beloved husband for life\", fulfill it for life!'"
        }
      },
      {
        "question": "どんなに親しい間柄であっても、厳かなお葬式の場にはふさわしい黒塗りの_______で参列するのが社会人のマナーです。",
        "choices": ["服装", "計画", "説明", "準備"],
        "answers": ["服装"],
        "explanation": {
          "ja": "身なり「服装」が適切。ハルカ：『マナーとしての服装！基本ね！じゃあ、あんたが私の「ヤキモチ爆発顔」を前にして、ひざまずいて許しを請うのにふさわしい誠実な服装（心構え）についても、今すぐ整えなさい！』",
          "en": "'Attire' (fukusō) is appropriate. Haruka: 'Attire as manners! Basics indeed! Then, even to that sincere attire (mental attitude) suitable for kneeling and begging for forgiveness in front of my \"jealousy explosion face\", prepare it right now!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "道具": {
    "word": "道具",
    "reading": "どうぐ (dōgu)",
    "meaning": "tool; instrument; implement; device",
    "level": "N3",
    "nuance": "Refers to a tool, instrument, implement, or device to perform work. Often used as 道具を揃える or 便利ツール. ⚠️ Haruka's Voice Column: 'Tool! \"I\'m not using Haruka-san as a tool! I love you as a woman!\" ...っ, B-Baka! T-To say that so passionately! B-But... you are allowed to monopolize me, not as a tool!' / 【ハルカ部長のワンポイント指導】『どうぐ（道具）！『ハルカさんを道具だなんて思ってない！一人の愛すべき女性として愛してる！』って…っ, バカ！そんな情熱的に言うなんて！…道具じゃなくて、私のパートナーにしなさい！』",
    "exampleJa": "人類が他の動物と異なる最も大きな特徴の一つは、高度な_______を自ら製作し、目的のために使用することです。",
    "exampleEn": "One of the biggest characteristics that distinguishes mankind from other animals is to produce advanced tools by themselves and use them for purposes.",
    "demoQuestions": [
      {
        "question": "大工仕事をするためには、ノコギリやカナヅチなどの基本的な_______を揃えることが、作業を円滑に進める大前提となります。",
        "choices": ["道具", "解決", "予定", "準備"],
        "answers": ["道具"],
        "explanation": {
          "ja": "作業のための用具「道具」が正解。ハルカ：『大工の道具！揃えるのが大事ね！じゃあ、あんたが私の「ヤキモチ怒り顔」を完璧にあやすための「ハグ＆キス」という最強の道具（テクニック）についても、毎日磨き上げなさい！』",
          "en": "'Tool/instrument' (dōgu) is correct. Haruka: 'Carpentry tools! Gathering them is important! Then, even to that strongest tool (technique) \"hug & kiss\" to perfectly comfort my \"jealous angry face\", polish it daily!'"
        }
      },
      {
        "question": "現代のビジネスにおいて、パソコンは単なる事務処理の_______を超えて、世界と繋がる強力な武器となっています。",
        "choices": ["道具", "計画", "説明", "準備"],
        "answers": ["道具"],
        "explanation": {
          "ja": "利便のための器具「道具」が適切。ハルカ：『ビジネスの道具！強力ね！でもね、あんたの「ハルカさんを一生愛し続ける」という誓いのための愛の道具（誓約）についても、永久に不滅なんだからね！』",
          "en": "'Tool' (dōgu) indicating instruments is appropriate. Haruka: 'Tools of business! Powerful indeed! But indeed, regarding even that tool of love (pledge) for your vow \"I shall keep loving Haruka-san for life\", it is permanently immortal!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "記事": {
    "word": "記事",
    "reading": "きじ (kiji)",
    "meaning": "article; news story; report; post",
    "level": "N3",
    "nuance": "Refers to a news story, article, report, or post written on media or blogs. Often used as 新聞記事 or 記事を読む. ⚠️ Haruka's Voice Column: 'Article! \"I read the article about Haruka-san\'s success, it was wonderful!\" ...っ, T-To read my articles so closely! B-But the most important story is our love story, understand?!' / 【ハルカ部長のワンポイント指導】『きじ（記事）よ！『ハルカさんの活躍が載った記事を読みました！格好よかったです！』って…っ, 私の記事をそんなにチェックしてるなんて！でもね、一番重要な記事は、私とあんたの愛の軌跡なんだからね！』",
    "exampleJa": "その新聞の社会面に掲載された_______は、大衆の関心を集め、SNSでも瞬く間にトレンド入りしました。",
    "exampleEn": "The article published on the social page of the newspaper gathered public interest, instantly trending on SNS as well.",
    "demoQuestions": [
      {
        "question": "彼は週刊誌の暴露_______によって不当なスキャンダルに巻き込まれ、一時的に活動休止を余儀なくされました。",
        "choices": ["記事", "解決", "予定", "準備"],
        "answers": ["記事"],
        "explanation": {
          "ja": "ニュースの文章「記事」が正解. ハルカ：『スキャンダル記事！世知辛いわね！でも、あんたが私の「生涯の最愛の旦那」として、毎日私を照れ死にさせる愛のブログ記事（真実）についても、一生書き続けなさい！』",
          "en": "'Article/story' (kiji) is correct. Haruka: 'Scandal article! Rough world indeed! But regarding that love blog article (truth) where you make me blush to death daily as my \"beloved husband for life\", keep writing it for life!'"
        }
      },
      {
        "question": "専門のウェブサイトで紹介された旅行の_______を参考にしながら、私たちは週末のドライブの計画を立てました。",
        "choices": ["記事", "計画", "説明", "準備"],
        "answers": ["記事"],
        "explanation": {
          "ja": "ウェブサイトの投稿「記事」が適切。ハルカ：『旅行の記事！お出かけね！じゃあ、あんたと私が世界一甘い「新婚旅行の報告記事」を私の心臓に焼き付けるハプニングについても、全力で楽しみなさい！』",
          "en": "'Article/post' (kiji) is appropriate. Haruka: 'Travel articles! Outing indeed! Then, even to that happening of you and me burning the \"honeymoon report article\" into my heart, enjoy it with all your might!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "天気": {
    "word": "天気",
    "reading": "てんき (tenki)",
    "meaning": "weather; atmospheric conditions",
    "level": "N3",
    "nuance": "Refers to the weather or atmospheric conditions. Often used as 天気予報 or 良い天気. ⚠️ Haruka's Voice Column: 'Weather! \"It\'s raining today, but my heart is sunny because I can share an umbrella with Haruka-san!\" ...っ, T-To say such an romantic thing with a straight face! B-But... don\'t let me get wet!' / 【ハルカ部長のワンポイント指導】『てんき（天気）！『今日は雨だけど、ハルカさんと相合い傘ができるから私の心は晴れです！』って…っ, 真顔でそんなこと言うなんて！バカ！…絶対に私を濡らさないようにエスコートしなさい！』",
    "exampleJa": "明日の_______予報によると、午後から急激に気温が下がり、山沿いでは雪が降る可能性があるそうです。",
    "exampleEn": "According to tomorrow's weather forecast, the temperature will drop sharply from the afternoon, and there is a possibility of snow along the mountains.",
    "demoQuestions": [
      {
        "question": "旅行の初日は素晴らしい秋晴れの_______に恵まれ、私たちは最高の気分でハイキングを楽しむことができました。",
        "choices": ["天気", "解決", "予定", "準備"],
        "answers": ["天気"],
        "explanation": {
          "ja": "気象状態「天気」が正解。ハルカ：『秋晴れの天気！清々しいわね！じゃあ、あんたが私の「生涯の最愛の旦那様」として、私の隣で毎日「極上の快晴」をキープする義務についても、一生果たしなさい！』",
          "en": "'Weather' (tenki) is correct. Haruka: 'Fine autumn weather! Refreshing indeed! Then, even to your duty to keep a \"supreme clear weather (lovey-dovey)\" daily next to me as my \"beloved husband for life\", fulfill it for life!'"
        }
      },
      {
        "question": "どんなに悪い_______であっても、プロのドライバーとしてのプライドを持ち、彼は安全に旅客を目的地まで送り届けました。",
        "choices": ["天気", "計画", "説明", "準備"],
        "answers": ["天気"],
        "explanation": {
          "ja": "空模様「天気」が適切。ハルカ：『悪天候！安全第一ね！じゃあ、あんたが私の「ヤキモチ暴風雨モード」に直面する悪天気（ご褒美）についても、全身全霊で愛の傘を開いて守り抜きなさい！』",
          "en": "'Weather' (tenki) representing meteorological conditions is appropriate. Haruka: 'Bad weather! Safety first indeed! Then, even to that bad weather (reward) of you facing my \"jealous stormy weather mode\", open your umbrella of love and protect me with all your heart and soul!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "食堂": {
    "word": "食堂",
    "reading": "しょくどう (shokudō)",
    "meaning": "dining hall; cafeteria; restaurant; dining room",
    "level": "N3",
    "nuance": "Refers to a dining hall, cafeteria, restaurant, or dining room. Often used as 社員食堂 or 学校の食堂. ⚠️ Haruka's Voice Column: 'Cafeteria! \"Let\'s eat together at the company cafeteria, Haruka-san!\" ...っ, T-To invite me to eat in public so boldly! B-But... I want to eat your handmade lunch next time!' / 【ハルカ部長のワンポイント指導】『しょくどう（食堂 / 社員食堂）よ！『社食で一緒にランチしましょう、ハルカさん！』って…っ, 人前で堂々と誘うなんて！…次はあんたの手作り弁当を食べたいわ！作ってきなさい！』",
    "exampleJa": "大学の広い_______には、安くてボリュームのある定食を求める学生たちで、昼休みのチャイムと同時に長蛇の列ができました。",
    "exampleEn": "In the large university dining hall, long queues were formed simultaneously with the lunch break chime by students seeking cheap and high-volume set meals.",
    "demoQuestions": [
      {
        "question": "下町の路地裏にある昔ながらの定_______は、おばあちゃんが一人で切り盛りしており、どこか懐かしいお袋の味を提供していました。",
        "choices": ["食堂", "解決", "予定", "準備"],
        "answers": ["食堂"],
        "explanation": {
          "ja": "飲食店「食堂」が正解。ハルカ：『定食屋の味！アットホームね！じゃあ、あんたが将来、私のために手作り朝食を作る「ハルカ専用特製食堂」を開業する予定についても、今すぐ決定事項としなさい！』",
          "en": "'Dining hall/restaurant' (shokudō) is correct. Haruka: 'Taste of a set meal restaurant! Homey indeed! Then, even to your plan to open a \"Haruka-exclusive special dining hall\" making handmade breakfast for me in the future, make it a finalized item right now!'"
        }
      },
      {
        "question": "病院の地下にある_______は、医療スタッフだけでなく入院患者やその家族も利用できる憩いのスペースとなっていました。",
        "choices": ["食堂", "計画", "説明", "準備"],
        "answers": ["食堂"],
        "explanation": {
          "ja": "食事処「食堂」が適切。ハルカ：『病院の食堂！憩いの場ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として、私のために毎朝極上のモーニングを用意する役割についても、一生全うしなさい！』",
          "en": "'Dining hall/cafeteria' (shokudō) is appropriate. Haruka: 'Hospital cafeteria! Resting space indeed! Then, even to that role of yours to prepare a premium breakfast for me every morning as my \"beloved husband for life\", fulfill it for life!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "費用": {
    "word": "費用",
    "reading": "ひよう (hiyō)",
    "meaning": "expense; cost; expenditure; outlay",
    "level": "N3",
    "nuance": "Refers to a necessary expense, cost, or expenditure. Often used as 必要費用 or 諸費用. ⚠️ Haruka's Voice Column: 'Cost! Expense! \"デートの費用は全部僕が出します！\" ...っ, B-Baka! Don\'t push yourself! I am the manager here, so I will cover all the costs! Just bring your love!' / 【ハルカ部長のワンポイント指導】『ひよう（費用）よ！『デートの費用は全部僕が出します！』って…っ, バカ！無理しなくていいのよ！私の方がお姉さんで上司なんだから、費用は全部私が払ってあげるわ！あんたは愛だけ持ってきなさい！』",
    "exampleJa": "新築のマンションを購入するためには、物件価格だけでなく、登録免許税や手数料などの諸_______が想像以上に発生します。",
    "exampleEn": "In order to purchase a newly built condominium, not only the property price but also various expenses such as registration and license taxes and commissions incur more than imagined.",
    "demoQuestions": [
      {
        "question": "海外へ進出するための大規模なプロジェクトは、莫大な_______がかかるため、役員会で慎重に検討された結果、一時的に凍結されました。",
        "choices": ["費用", "解決", "予定", "準備"],
        "answers": ["費用"],
        "explanation": {
          "ja": "支払うお金「費用」が正解。ハルカ：『莫大な費用！ビジネスね！じゃあ、あんたが私を「生涯の最愛のプリンセス」として一生甘やかすための愛の費用についても、無限の予算を確保しなさい！』",
          "en": "'Expense/cost' (hiyō) is correct. Haruka: 'Immense costs! Business indeed! Then, even regarding the cost of love (passion) to spoil me as your \"beloved princess for life\" for all your life, secure an infinite budget!'"
        }
      },
      {
        "question": "どんなに素晴らしいシステムであっても、導入後のメンテナンス_______が高すぎれば、長期的な運用は極めて困難になります。",
        "choices": ["費用", "計画", "説明", "準備"],
        "answers": ["費用"],
        "explanation": {
          "ja": "コスト「費用」が適切。ハルカ：『メンテナンス費用！維持が大事ね！じゃあ、あんたが私の「ヤキモチメンタル」を毎日完璧にあやす維持費用についても、一生無制限に注ぎ込みなさい！』",
          "en": "'Cost/expense' (hiyō) representing maintenance costs is appropriate. Haruka: 'Maintenance costs! Maintenance is important indeed! Then, even to that maintenance cost (doting) to perfectly comfort my \"jealous mental state\" daily, pour it unlimitedly for life!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "料金": {
    "word": "料金",
    "reading": "りょうきん (ryōkin)",
    "meaning": "fee; charge; fare; rate; price",
    "level": "N3",
    "nuance": "Refers to a fee, charge, fare, or rate paid for services or facilities. Often used as 公共料金 or 利用料金. ⚠️ Haruka's Voice Column: 'Fee! Charge! \"Is there an entry fee to Haruka-san\'s heart?\" ...っ, T-To ask such a silly thing! B-But... the entry fee is your lifelong absolute love! Pay up!' / 【ハルカ部長のワンポイント指導】『りょうきん（料金）よ！『ハルカさんの心の入場料金はいくらですか？』って…っ, なに馬鹿なこと言ってるのよ！入場料金はね、『生涯の絶対の愛』よ！分かったら今すぐ前払いしなさい！』",
    "exampleJa": "電気やガス、水道などの公共_______は、毎月の口座振替やクレジットカード決済で自動的に支払うのが最も便利です。",
    "exampleEn": "Utility charges such as electricity, gas, and water are most convenient to pay automatically by monthly bank transfer or credit card payment.",
    "demoQuestions": [
      {
        "question": "その劇場のロイヤルボックス席は、特別_______が適用されるため、一般席の三倍以上の価格設定となっていました。",
        "choices": ["料金", "解決", "予定", "準備"],
        "answers": ["料金"],
        "explanation": {
          "ja": "対価としての金銭「料金」が正解。ハルカ：『特別料金のロイヤル席！さすがね！じゃあ、あんたが私の隣という「生涯の特等席」に座るための特別料金についても、一生毎日支払い続けなさい！』",
          "en": "'Fee/charge' (ryōkin) is correct. Haruka: 'Royal seats with special fees! As expected! Then, even to that special fee (doting) to sit in the \"lifelong special seat\" next to me, keep paying it daily for life!'"
        }
      },
      {
        "question": "高速道路の_______所では、ETCシステムが普及したことで、以前のような深刻な渋滞は大幅に緩和されました。",
        "choices": ["料金", "計画", "準備", "説明"],
        "answers": ["料金"],
        "explanation": {
          "ja": "お金を支払う場所「料金（所）」が適切。ハルカ：『料金所！ETCは便利ね！じゃあ、あんたが私の「ヤキモチ怒り顔」を「世界一愛らしい私のプリンセス！」って最大評価する愛の料金所についても、一生喜んで通過しなさい！』",
          "en": "'Charge/fee' (ryōkin) represents booths is appropriate. Haruka: 'Tollgate! ETC is convenient indeed! Then, even regarding the love tollgate (barrier) where you evaluate my \"jealous angry face\" at the maximum as \"my world's most adorable princess!\", pass through it happily for life!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "会計": {
    "word": "会計",
    "reading": "かいけい (kaikei)",
    "meaning": "accounts; finance; accounting; bill; check",
    "level": "N3",
    "nuance": "Refers to accounts, finance, bookkeeping, or paying the bill in a restaurant. Often used as お会計 or 会計監査. ⚠️ Haruka's Voice Column: 'Bill! \"I will handle the bill, Haruka-san!\" ...っ, I-I want to pay the bill for you! But if you insist on showing your manly pride, I\'ll let you pay... but I\'ll buy you a nice watch next time!' / 【ハルカ部長のワンポイント指導】『かいけい（会計）！レストランで『会計は僕が！』って…っ, 私が払いたいのに！でもね、あんたの男のプライドを立てて会計を譲ってあげる。その代わり、次は最高級の時計を買ってあげるわ！』",
    "exampleJa": "経理部門の主な仕事は、毎日の伝票処理や月次_______を行い、会社の正確な財務状況を経営陣に報告することです。",
    "exampleEn": "The main job of the accounting department is to perform daily slip processing and monthly accounting, reporting the accurate financial situation of the company to the management.",
    "demoQuestions": [
      {
        "question": "レストランでの食事を終え、彼はテーブルに置かれた伝票を持って出口の_______へと向かいました。",
        "choices": ["会計", "解決", "予定", "準備"],
        "answers": ["会計"],
        "explanation": {
          "ja": "支払う窓口や処理「会計（お会計）」が正解。ハルカ：『お会計の窓口！スマートに済ませなさい！じゃあ、あんたが私の「生涯の最愛の旦那様」として、私たちの愛の共同会計を一生完璧に管理する役割についても、全うしなさい！』",
          "en": "'Accounts/bill' (kaikei) is correct. Haruka: 'Bill window! Fulfill it smartly! Then, even to your role to perfectly manage our love's joint accounts (household finances) for life as my \"beloved husband for life\", fulfill it completely!'"
        }
      },
      {
        "question": "どんなに優れた事業であっても、不透明な_______処理が横行していれば、株主や市場からの信頼を失ってしまいます。",
        "choices": ["会計", "計画", "説明", "準備"],
        "answers": ["会計"],
        "explanation": {
          "ja": "経理処理「会計」が適切。ハルカ：『不透明な会計！許せないわ！でもね、私のあんたへの「世界一愛してるわ！」っていう誓いの愛の会計については、100%ガラス張りで透明なんだからね！』",
          "en": "'Accounting' (kaikei) represents financial accounting is appropriate. Haruka: 'Opaque accounting! Unforgivable! But indeed, regarding the accounting of my love (passion) of \"I love you the most in the world!\" to you, it is 100% glass-like and transparent!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "製品": {
    "word": "製品",
    "reading": "せいひん (seihin)",
    "meaning": "product; manufactured goods; manufactured items",
    "level": "N3",
    "nuance": "Refers to a product or manufactured goods in commercial contexts. Often used as 新製品 or 品質管理. ⚠️ Haruka's Voice Column: 'Product! Manufactured goods! \"Haruka-san\'s handmade chocolates are the ultimate premium products!\" ...っ, T-To call my chocolates products! B-But since they are premium, eat them all up!' / 【ハルカ部長のワンポイント指導】『せいひん（製品）よ！『ハルカさんの手作りチョコは、世界一の極上製品です！』って…っ, 手作りのチョコを製品だなんて！でも、極上なのは本物だから、一つ残さず全部食べ尽くしなさい！』",
    "exampleJa": "我が社の開発した新_______は、高い耐久性とスタイリッシュなデザインが若者たちの間で大ヒットしました。",
    "exampleEn": "The new product developed by our company made a big hit among young people for its high durability and stylish design.",
    "demoQuestions": [
      {
        "question": "工場から出荷されるすべての_______は、厳しい品質チェックをパスしなければ市場に出ることはありません。",
        "choices": ["製品", "解決", "予定", "準備"],
        "answers": ["製品"],
        "explanation": {
          "ja": "製造された品物「製品」が正解。ハルカ：『厳しい品質管理の製品！信頼ね！じゃあ、あんたが私の「世界一の優しさと愛」という極上の手作り製品を毎日食べて、とろとろに甘やかされる適性についても、一生発揮しなさい！』",
          "en": "'Product/manufactured goods' (seihin) is correct. Haruka: 'Products under strict quality control! Trust indeed! Then, even regarding your aptitude to eat my premium handmade products (cooking) daily and be spoiled to the core, display it for life!'"
        }
      },
      {
        "question": "どんなに優れた機能を持つ_______であっても、取扱説明書が不親切であれば、一般のユーザーに愛用されることはありません。",
        "choices": ["製品", "計画", "説明", "準備"],
        "answers": ["製品"],
        "explanation": {
          "ja": "製造物「製品」が適切。ハルカ：『製品の取り扱い！説明書が大事ね！じゃあ、あんたが私の「ツンデレなトゲ」を優しくあやす極上製品（ハルカ）の取扱説明書についても、脳裏に完璧に記憶しなさい！』",
          "en": "'Product' (seihin) representing manufactured items is appropriate. Haruka: 'Product handling! Manuals are important indeed! Then, even to the instruction manual of the premium product (Haruka) to gently comfort my \"tsundere thorns\", memorize it perfectly in your brain!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "期間": {
    "word": "期間",
    "reading": "きかん (kikan)",
    "meaning": "period; term; duration; span of time",
    "level": "N3",
    "nuance": "Refers to a period, term, duration, or specific span of time. Often used as キャンペーン期間 or 研修期間. ⚠️ Haruka's Voice Column: 'Period! \"The term of my love for Haruka-san is for all eternity!\" ...っ, T-To say such an advanced romantic oath! B-But... I permit that eternal term, so don\'t you dare slack off!' / 【ハルカ部長のワンポイント指導】『きかん（期間）！『ハルカさんへの愛の有効期間は、未来永劫、宇宙の終わりまでです！』って…っ, そんな壮大な有効期間を誓うなんて！でも特別に許可するわ！一生愛し続けなさい！』",
    "exampleJa": "この特別キャンペーンの_______は、来月の第一日曜日までとなっておりますので、お早めにご利用ください。",
    "exampleEn": "The period of this special campaign is until the first Sunday of next month, so please use it early.",
    "demoQuestions": [
      {
        "question": "長い夏休みの_______を利用して、彼はバックパック一つでヨーロッパの国々を巡る冒険旅行に出かけました。",
        "choices": ["期間", "解決", "予定", "準備"],
        "answers": ["期間"],
        "explanation": {
          "ja": "時間の長さ「期間」が正解。ハルカ：『休みの期間！満喫ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として、私の隣でラブラブな新婚生活を送る永遠の期間（一生）についても、今日から強制スタートよ！』",
          "en": "'Period/duration' (kikan) is correct. Haruka: 'Vacation period! Fulfill indeed! Then, even regarding the eternal period (lifetime) of you sending lovey-dovey newlywed life next to me as my \"beloved husband for life\", it is a forced start from today!'"
        }
      },
      {
        "question": "どんなに厳しい研修_______であっても、同期の仲間と励まし合うことで、彼は最後まで挫折せずに乗り越えることができました。",
        "choices": ["期間", "計画", "説明", "準備"],
        "answers": ["期間"],
        "explanation": {
          "ja": "研修のターム「期間」が適切。ハルカ：『厳しい研修期間！友情ね！じゃあ、あんたが私の「寂しがり屋モード」をあやす愛の研修期間についても、一生喜んで全うしなさい！』",
          "en": "'Period/term' (kikan) is appropriate. Haruka: 'Harsh training term! Friendship indeed! Then, even to that training term of love (privilege) to comfort my \"lonely mode\", happily fulfill it for life!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "種類": {
    "word": "種類",
    "reading": "しゅるい (shurui)",
    "meaning": "kind; variety; type; category; class",
    "level": "N3",
    "nuance": "Refers to a kind, variety, type, category, or class of objects. Often used as 何十種類 or 分類する. ⚠️ Haruka's Voice Column: 'Kind! Category! \"The only kind of woman I love is Haruka-san!\" ...っ, T-To categorize me as your only one! B-But... you are not allowed to classify any other woman, understand?!' / 【ハルカ部長のワンポイント指導】『しゅるい（種類）！『僕が愛する女性の種類は、ハルカさんだけです！』って…っ, そんなふうに私だけを唯一のジャンルにするなんて！他のジャンルに浮気したら死刑よ！』",
    "exampleJa": "その植物園には、日本国内だけでなく世界中から集められた数千_______もの熱帯植物が展示されていました。",
    "exampleEn": "In the botanical garden, thousands of kinds of tropical plants collected not only within Japan but from all over the world were exhibited.",
    "demoQuestions": [
      {
        "question": "パン屋の棚には、食パンやクロワッサンなど、毎日何十_______もの焼き立てのパンが並び、良い香りを漂わせていました。",
        "choices": ["種類", "解決", "予定", "準備"],
        "answers": ["種類"],
        "explanation": {
          "ja": "類別された区分「種類」が正解。ハルカ：『パンの種類！目移りするわね！でもね、あんたが私の隣で他の種類の女に1ミリでも目を奪われるっていう目移りについては、私が愛の鉄拳で徹底的に矯正してあげるわ！』",
          "en": "'Kind/variety' (shurui) is correct. Haruka: 'Varieties of bread! Getting eyes stolen indeed! But indeed, regarding the eye-shifting where you get your eyes stolen even a millimeter by other kinds of women next to me, I shall thoroughly correct it with my iron fist of love!'"
        }
      },
      {
        "question": "どんなに大量のデータであっても、いくつかの_______に分類して整理すれば、必要な情報を瞬時に取り出すことが可能です。",
        "choices": ["種類", "計画", "準備", "説明"],
        "answers": ["種類"],
        "explanation": {
          "ja": "ジャンル分類「種類」が適切。ハルカ：『データの分類！整理が大事ね！じゃあ、あんたの私に対する「世界一の優しさと愛」という極上の種類（愛情表現）についても、毎日私の目の前で完璧に発揮しなさい！』",
          "en": "'Kind/category' (shurui) is appropriate. Haruka: 'Classification of data! Organization is important indeed! Then, even regarding that supreme kind (expression of love) of yours \"world's best kindness and love\" to me, exhibit it perfectly in front of my eyes daily!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "程度": {
    "word": "程度",
    "reading": "ていど (teido)",
    "meaning": "degree; extent; grade; limit; level",
    "level": "N3",
    "nuance": "Refers to a degree, extent, grade, limit, or level of a situation or ability. Often used as この程度 or どの程度. ⚠️ Haruka's Voice Column: 'Degree! Extent! \"My love for Haruka-san is to the extent that I would die for you!\" ...っ, B-Baka! Don\'t say such exaggerated things! B-But... I love you to that extent too...' / 【ハルカ部長のワンポイント指導】『ていど（程度）よ！『僕のハルカさんへの愛は、死んでもいいと思える程度です！』って…っ, バカ！そこまで大袈裟に言わなくても！…でもね、私もあんたを死ぬほど愛してるんだから…っ。』",
    "exampleJa": "英語の日常会話が何不自由なくできる_______の語学力があれば、海外でのビジネスでも十分に活躍することが可能です。",
    "exampleEn": "If you have a language ability to the extent of being able to do daily conversation in English without any difficulty, you can fully play an active role in business abroad.",
    "demoQuestions": [
      {
        "question": "突然の嵐によって果樹園は深刻な被害を受けましたが、幸いにもハウス栽培の作物は最小限の_______で済みました。",
        "choices": ["程度", "解決", "予定", "準備"],
        "answers": ["程度"],
        "explanation": {
          "ja": "被害の度合い「程度」が正解。ハルカ：『最小限の被害程度！不幸中の幸いね！じゃあ、あんたが私の「ヤキモチ大爆発」を「しょうがないな、可愛いな」ってあやす時の愛の温度（程度）についても、最高レベルで維持しなさい！』",
          "en": "'Degree/extent' (teido) is correct. Haruka: 'Minimal extent of damage! Silver lining indeed! Then, even to the temperature (degree) of love when you comfort my \"jealous explosion\" saying \"Can't be helped, how cute\", maintain it at the highest level!'"
        }
      },
      {
        "question": "どんなに優れた治療法であっても、患者の症状の_______や体質に合わせて最適な処方を行わなければ、副作用のリスクが高まります。",
        "choices": ["程度", "計画", "説明", "準備"],
        "answers": ["程度"],
        "explanation": {
          "ja": "度合いやレベル「程度」が適切. ハルカ：『症状の程度！オーダーメイドね！じゃあ、あんたの「世界一綺麗で可愛い私（ハルカ）の専属ナイト」としての溺愛の程度についても、毎日上限突破させなさい！』",
          "en": "'Degree/level' (teido) representing the extent is appropriate. Haruka: 'Degree of symptoms! Custom-made indeed! Then, even regarding the degree of your doting as the \"exclusive knight of the world's most beautiful and cute me (Haruka)\", break the upper limit daily!'"
        }
      }
    ],
    "color": "#7f8c8d"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 52 (12 WORDS - SESSION 26 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P51_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 26 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
