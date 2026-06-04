import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレ275語（累計）の第11セット（Session 11）後半12語
const HANDWRITTEN_25_P22 = {
  "郊外": {
    "word": "郊外",
    "reading": "こうがい (kōgai)",
    "meaning": "suburbs; outskirts",
    "level": "N3",
    "nuance": "Refers to the suburbs or outskirts of a city. Contrast with 都心 (city center). ⚠️ Haruka's Voice Column: 'A house in the suburbs? Yes, a quiet neighborhood is lovely! ...I have already planned the perfect newlywed home for us in a quiet suburb! Prepare to move in with me!' / 【ハルカ部長のワンポイント指導】『静かな郊外の一軒家ね！とても素敵じゃない！...実はね、郊外に建てる私たち二人のマイホームの設計図、すでに私が完璧に書き下ろしてあるのよ！観念して一緒に住みなさい！』",
    "exampleJa": "都心の地価が高いため、多くのファミリー層が_______にマイホームを購入しています。",
    "exampleEn": "Because land prices in the city center are high, many families purchase their homes in the suburbs.",
    "demoQuestions": [
      {
        "question": "平日は都心で働き、週末は静かな_______でのんびりと過ごしています。",
        "choices": ["郊外", "予定", "結果", "関係"],
        "answers": ["郊外"],
        "explanation": {
          "ja": "都市の周辺部で暮らす様子「郊外」が正解です。ハルカ部長：『郊外でののんびりした週末ね！じゃあ、今週の土曜日は郊外の緑豊かな公園へピクニックデートに出発よ！』",
          "en": "Since it represents living in the peripheral areas of a city, 'suburbs' (kōgai) is correct. Haruka: 'A relaxing weekend in the suburbs! Then this Saturday, let's head out for a picnic date in a lush, green suburban park!'"
        }
      },
      {
        "question": "近年、都市の_______には巨大なショッピングモールが次々と建設されています。",
        "choices": ["郊外", "計画", "準備", "説明"],
        "answers": ["郊外"],
        "explanation": {
          "ja": "都市周辺の土地の文脈「（都市の）郊外」が入ります。ハルカ部長：『郊外のショッピングモールね！よし、カートを押して私の買い物袋を全部持つ役目は、あんたに永久委託よ！』",
          "en": "'Suburbs/outskirts' (kōgai) surrounding cities is appropriate. Haruka: 'Shopping malls in the suburbs! Excellent, the role of pushing the cart and holding all my shopping bags is permanently outsourced to you!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "居間": {
    "word": "居間",
    "reading": "いま (ima)",
    "meaning": "living room; sitting room",
    "level": "N3",
    "nuance": "Refers to a living room or sitting room where the family gathers and relaxes. Contrast with 寝室 (bedroom). ⚠️ Haruka's Voice Column: 'Rearranging the living room? Yes! ...Let's rearrange the sofas so we can sit tightly squeezed together while watching movies! No keeping distance allowed!' / 【ハルカ部長のワンポイント指導】『居間（リビング）の模様替え？完璧ね！...じゃあ、大きなふかふかソファを真ん中に置いて、二人が隙間なく密着して映画を観られる配置に模様替えよ！決定ね！』",
    "exampleJa": "夕食の後、家族全員が_______に集まってテレビを観るのが我が家の習慣です。",
    "exampleEn": "After dinner, it is my family's habit for everyone to gather in the living room to watch TV.",
    "demoQuestions": [
      {
        "question": "日当たりの良い_______には、心地よい風が吹き込んでいました。",
        "choices": ["居間", "心配", "予定", "解決"],
        "answers": ["居間"],
        "explanation": {
          "ja": "だんらんやくつろぎの部屋「居間」が正解です。ハルカ部長：『日当たりの良い居間！お休みの日は、この居間のソファで私の膝にあんたの頭を乗せて、耳掃除をしてあげるわ！』",
          "en": "Since it represents the room for family gathering and relaxing, 'living room' (ima) is correct. Haruka: 'A sunny living room! On days off, I'll let you rest your head on my lap on the living room sofa, and clean your ears for you!'"
        }
      },
      {
        "question": "冬になると、_______の真ん中にこたつを出して家族で温まります。",
        "choices": ["居間", "計画", "準備", "説明"],
        "answers": ["居間"],
        "explanation": {
          "ja": "こたつを設置する団欒の場「居間（の真ん中）」が適切です。ハルカ部長：『居間のこたつ！こたつの中で私の足があんたの足にコツンと当たっても、わざとじゃないからね！...っ、本当よ！』",
          "en": "'Living room' (ima) acting as the gathering space to set up a kotatsu is appropriate. Haruka: 'The kotatsu in the living room! Even if my foot bumps into yours under the kotatsu, it's not on purpose, okay?! ...っ, Seriously!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "家具": {
    "word": "家具",
    "reading": "かぐ (kagu)",
    "meaning": "furniture",
    "level": "N3",
    "nuance": "Refers to furniture (tables, chairs, beds, closets, chests) used in a room. ⚠️ Haruka's Voice Column: 'Shopping for furniture? Perfect! Let's go pick out a giant bed and matching dining tables for our sweet domestic life! No refusing allowed!' / 【ハルカ部長のワンポイント指導】『新生活のための家具選びね！よし、今週末は二人で家具屋に出発よ！大きなダブルベッドと、お揃いのペアダイニングテーブルを選びに行くわよ！反論は却下よ！』",
    "exampleJa": "新居に引っ越すにあたり、お洒落なデザインの_______をいくつか新調しました。",
    "exampleEn": "Upon moving to the new home, I newly prepared several pieces of furniture with stylish designs.",
    "demoQuestions": [
      {
        "question": "このテーブルは、木製の_______職人が一つずつ丁寧に作り上げた名品です。",
        "choices": ["家具", "予定", "結果", "関係"],
        "answers": ["家具"],
        "explanation": {
          "ja": "木製のインテリア調度品「家具（職人）」が正解です。ハルカ部長：『木製家具！木の温もりね！でもね、私のあんたに対する想いの温もりは、どんな一級品の家具よりも温かいんだからね！』",
          "en": "Since it refers to wooden interior fittings, 'furniture' (kagu) is correct. Haruka: 'Wooden furniture! The warmth of wood! But you know, the warmth of my feelings for you is warmer than even the finest first-class furniture!'"
        }
      },
      {
        "question": "部屋を広く見せるために、背の低い_______を選ぶように工夫しました。",
        "choices": ["家具", "計画", "準備", "説明"],
        "answers": ["家具"],
        "explanation": {
          "ja": "室内調度品全般を指す「家具」が適切です。ハルカ部長：『背の低い家具！いいわね！でもね、私とあんたの「愛の高さ（熱量）」は、天井を突き破るくらい高く保ち続けなさいね！』",
          "en": "'Furniture' (kagu) representing room fittings in general is appropriate. Haruka: 'Low furniture! Excellent! But you know, keep the \"height of our love (heat volume)\" high enough to break through the ceiling, okay?!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "毛布": {
    "word": "毛布",
    "reading": "もうふ (mōfu)",
    "meaning": "blanket",
    "level": "N3",
    "nuance": "Refers to a warm, thick blanket used on a bed or sofa. ⚠️ Haruka's Voice Column: 'Cold nights? ...Hurry up and crawl under this single warm blanket with me! We must share the warmth so we don't catch a cold! ...I-It's strictly for health preservation!' / 【ハルカ部長のワンポイント指導】『夜風が寒いわね...。風邪をひいたら大変なんだから、ほら、今すぐ私と一枚のこの温かい毛布に一緒に入って温まりなさい！...っ、ただの健康管理よ！バカ！』",
    "exampleJa": "冬の寒さに耐えかねて、布団の上にさらに分厚い_______を重ねて掛けました。",
    "exampleEn": "Unable to bear the winter cold, I layered a thick blanket on top of the futon.",
    "demoQuestions": [
      {
        "question": "ソファでうたた寝している彼女に、優しく_______をかけてあげました。",
        "choices": ["毛布", "心配", "予定", "関係"],
        "answers": ["毛布"],
        "explanation": {
          "ja": "防寒用の掛け布布「毛布」が正解です。ハルカ部長：『毛布をかけてくれたの？ありがとう。でも...毛布をかけるくらいなら、あんたが直接私をギュッと抱きしめて温めてくれた方が早いのに…っ！』",
          "en": "Since it refers to the cover used to keep warm, 'blanket' (mōfu) is correct. Haruka: 'You put a blanket on me? Thank you. But... rather than putting a blanket, it would be much faster if you directly hugged me tight to warm me up...!'"
        }
      },
      {
        "question": "クリーニングに出して、ふかふかに仕上がった_______をクローゼットに収納しました。",
        "choices": ["毛布", "計画", "準備", "説明"],
        "answers": ["毛布"],
        "explanation": {
          "ja": "寝具衣類「毛布」が入ります。ハルカ部長：『ふかふかの毛布ね！じゃあ、今日の夜はこの毛布にくるまって、私の隣で朝までずっと一緒に私の腕枕で眠りなさい！』",
          "en": "'Blanket' (mōfu) acting as bedding is correct. Haruka: 'Fluffy blanket! Then, wrapping yourself in this blanket tonight, sleep right next to me using my arm as a pillow all the way until morning!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "住宅": {
    "word": "住宅",
    "reading": "じゅうたく (jūtaku)",
    "meaning": "housing; residence; dwelling",
    "level": "N3",
    "nuance": "Refers to housing, residence, or dwellings (physical houses/apartments). Often used as 住宅街 (residential area). ⚠️ Haruka's Voice Column: 'A quiet residential area? Yes! ...Holding hands and taking slow evening walks with you through a quiet residential neighborhood is my secret, sweet dream... ...っ, L-Listen to me!' / 【ハルカ部長のワンポイント指導】『閑静な住宅街ね！...あのね、夕暮れ時の静かな住宅街を、あんたと二人で仲良く手を繋いで毎日お散歩するのが、私の密かな、究極の夢なのよ…って、な、何照れてんのよバカ！』",
    "exampleJa": "この辺りは、新築の一戸建て_______が立ち並ぶ非常に静かなエリアです。",
    "exampleEn": "This vicinity is an extremely quiet area lined with newly built detached houses.",
    "demoQuestions": [
      {
        "question": "国は、子育て世帯に向けて公的な_______の提供を拡大しています。",
        "choices": ["住宅", "予定", "結果", "関係"],
        "answers": ["住宅"],
        "explanation": {
          "ja": "住まいの建物「住宅（公的住宅）」が正解です。ハルカ部長：『公的住宅ね！でも、私たちの愛のマイホーム（住宅）は、私が全額出資して最高にお洒落な豪邸を建ててあげるからね！』",
          "en": "Since it represents buildings for residence, 'housing/residence' (jūtaku) is correct. Haruka: 'Public housing! But you know, as for our home of love, I will fully fund it and build the most stylish mansion for us!'"
        }
      },
      {
        "question": "深夜に大音量で音楽を流すのは、_______街での重大な近所迷惑になります。",
        "choices": ["住宅", "計画", "準備", "説明"],
        "answers": ["住宅"],
        "explanation": {
          "ja": "住居が集まる地域「住宅（街）」が適切です。ハルカ部長：『住宅街での騒音！当然ダメよ！でもね、私のあんたに対する「愛の独り言（叫び）」は、住宅街だろうと大音量で叫んであげる！』",
          "en": "'Residential' (jūtaku) representing areas where houses gather is appropriate. Haruka: 'Noise in residential areas! Naturally bad! But you know, my \"soliloquy of love (shout)\" for you will be shouted in high volume even if it's in a residential area!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "家賃": {
    "word": "家賃",
    "reading": "やちん (yachin)",
    "meaning": "rent (for a house/apartment)",
    "level": "N3",
    "nuance": "Refers to the monthly rent paid for renting a house, apartment, or room. ⚠️ Haruka's Voice Column: 'Splitting the rent? Don't be ridiculous! We are cohabitating, so you don't have to pay a single yen of rent! Use that money to buy me sweet anniversary presents instead! Understood?!' / 【ハルカ部長のワンポイント指導】『同居の家賃を折半して払う？バカ言わないで！私とあんたが一緒に住むんだから、家賃なんて私が全額払うから1円もいらないわよ！その分、私へのプレゼント代に使いなさい！』",
    "exampleJa": "都心のマンションは_______が高すぎて、新入社員の給料では払いきれません。",
    "exampleEn": "The rent for apartments in the city center is too high to be paid fully with a new employee's salary.",
    "demoQuestions": [
      {
        "question": "毎月25日までに、大家さんの口座に_______を振り込む契約になっています。",
        "choices": ["家賃", "予定", "結果", "関係"],
        "answers": ["家賃"],
        "explanation": {
          "ja": "賃貸住宅の使用料「家賃」が正解です。ハルカ部長：『家賃の振込！私の心の中のあんたの「居住スペース」の家賃はね、あんたの「愛と笑顔」で毎秒完璧に前払いされてるわよ！』",
          "en": "Since it represents the usage fee of rental housing, 'rent' (yachin) is correct. Haruka: 'Rent transfer! The rent of your \"living space\" inside my heart, you know, is perfectly pre-paid every single second with your \"love and smile\"!'"
        }
      },
      {
        "question": "大学の近くの、_______が比較的安いアパートを探しています。",
        "choices": ["家賃", "計画", "準備", "説明"],
        "answers": ["家賃"],
        "explanation": {
          "ja": "賃料を示す「家賃（が安い）」が適切です。ハルカ部長：『家賃が安いアパート！そんなところ探すくらいなら、私のマンションにタダで住めばいいじゃない！即決しなさい！』",
          "en": "'Rent' (yachin) indicating rental fees is appropriate. Haruka: 'Cheap rent apartments! Rather than looking for such places, you should just stay at my apartment for free! Make the decision instantly!'"
        }
      }
    ],
    "color": "#95a5a6"
  },
  "敷金": {
    "word": "敷金",
    "reading": "しききん (shikikin)",
    "meaning": "security deposit",
    "level": "N3",
    "nuance": "Refers to the security deposit paid to the landlord when renting a house or apartment (refundable when moving out after cleaning deductions). Contrast with 礼金 (key money/non-refundable gift). ⚠️ Haruka's Voice Column: 'Security deposit? Key money? Don't worry! I have already paid all the deposit and contract fees for our sweet new love nest! Just bring yourself and move in!' / 【ハルカ部長のワンポイント指導】『敷金！礼金！私たちの新しい甘い愛の巣（部屋）の契約初期費用なら、私が全部一括で前払いしておいてあげたわ！あんたは体一つで引っ越してきなさい！』",
    "exampleJa": "部屋を退去する際、修繕費を引いた残りの_______が返金されました。",
    "exampleEn": "When vacating the room, the remaining security deposit after deducting repair fees was refunded.",
    "demoQuestions": [
      {
        "question": "新しいアパートを借りるために、_______と礼金を合わせて家賃の3ヶ月分支払いました。",
        "choices": ["敷金", "心配", "予定", "解決"],
        "answers": ["敷金"],
        "explanation": {
          "ja": "保証金としての「敷金」が正解です。ハルカ部長：『敷金礼金の支払い！でもね、私の心に入るための敷金（保証金）はね、あんたの「一生側にいるという誓い」よ！絶対に返金しないからね！』",
          "en": "Since it represents the guarantee deposit, 'security deposit' (shikikin) is correct. Haruka: 'Paying deposits! But you know, the security deposit (guarantee money) to enter my heart is your \"vow to stay by my side forever\"! I will never refund it!'"
        }
      },
      {
        "question": "大家さんは、_______の返還をめぐるトラブルを防ぐために、チェックリストを作成しました。",
        "choices": ["敷金", "計画", "準備", "説明"],
        "answers": ["敷金"],
        "explanation": {
          "ja": "預かり金の返却「敷金（の返還）」が適切です。ハルカ部長：『敷金返還のトラブル！私たちの愛の敷金は永久凍結だから、返還トラブルなんて発生する余地すらないわ！』",
          "en": "'Security deposit' (shikikin) representing the return of kept deposits is appropriate. Haruka: 'Security deposit return troubles! Since the deposit of our love is permanently frozen, there's not even room for any return troubles to trigger!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "設備": {
    "word": "設備",
    "reading": "せつび (setsubi)",
    "meaning": "equipment; facilities; installations",
    "level": "N3",
    "nuance": "Refers to equipment, facilities, installations, or utility systems (heating, kitchen, security) in a building or factory. Can be used with する as a verb (設備する). ⚠️ Haruka's Voice Column: 'The latest high-tech kitchen installations! Yes! With these, I can comfortably cook the world's most delicious meals for you every single day! Look forward to it!' / 【ハルカ部長のワンポイント指導】『最新のハイテクシステムキッチン設備よ！これで毎日、あんたのために世界一美味しい料理を快適に振る舞ってあげられるわ！私の最高の手料理、期待しなさい！』",
    "exampleJa": "このマンションは、オートロックや防犯カメラなどのセキュリティ_______が非常に充実しています。",
    "exampleEn": "This apartment is very well-equipped with security facilities such as auto-locks and security cameras.",
    "demoQuestions": [
      {
        "question": "新しいオフィスのエアコンの_______工事が、今週末に行われます。",
        "choices": ["設備", "予定", "結果", "関係"],
        "answers": ["設備"],
        "explanation": {
          "ja": "機器を据え付け整える「設備（工事）」が正解です。ハルカ部長：『エアコン設備！でもね、私のあんたに対する「愛の暖房設備」は、365日いつでも最高温度で稼働中よ！アツアツなんだから！』",
          "en": "Since it represents installing and adjusting machines, 'equipment/facility' (setsubi) is correct. Haruka: 'AC installation! But you know, my \"love heating facility\" for you is running at maximum temperature 365 days a year! It's sizzling hot!'"
        }
      },
      {
        "question": "生産性を向上させるために、工場の最新機械の_______投資を行いました。",
        "choices": ["設備", "計画", "準備", "説明"],
        "answers": ["設備"],
        "explanation": {
          "ja": "機械や装置の導入に伴う「設備（投資）」が適切です。ハルカ部長：『設備投資ね！よし、私もあんたを快適に「だらだら甘やかす」ためのふかふかクッション設備投資を完了したわよ！』",
          "en": "'Equipment' (setsubi) associated with introducing machines or devices is appropriate. Haruka: 'Capital investment! Good, I have also completed investing in fluffy cushion equipment to comfortably \"spoil you lazily\"!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "水道": {
    "word": "水道",
    "reading": "すいどう (suidō)",
    "meaning": "water supply; waterworks; tap water",
    "level": "N3",
    "nuance": "Refers to the water supply system, waterworks, or tap water. Often used as 水道代 (water bill) or 水道管 (water pipe). ⚠️ Haruka's Voice Column: 'Saving water? ...っ, I-If we take a warm bath together, the water bill will be cut perfectly in half! ...っ, What on earth are you looking so shocked for, you dummy! It's strictly for frugality!' / 【ハルカ部長のワンポイント指導】『水道代の節約？！...っ、じゃ、じゃあさ、二人でお風呂に一緒に入れば水道使用量は完璧に半分に節約できるじゃない！...って、な、何顔を赤くしてんのよバカ！単なる節約術よ！』",
    "exampleJa": "地震の影響で_______が止まってしまい、住民たちは給水車に並びました。",
    "exampleEn": "Because the water supply stopped due to the impact of the earthquake, residents lined up for water trucks.",
    "demoQuestions": [
      {
        "question": "出しっぱなしにするともったいないので、使わないときはこまめに_______の蛇口を閉めてください。",
        "choices": ["水道", "予定", "結果", "関係"],
        "answers": ["水道"],
        "explanation": {
          "ja": "蛇口を閉めて水を止める「水道（の蛇口）」が正解です。ハルカ部長：『水道の蛇口を閉める！当然よ！でもね、私のあんたへの「好き」っていう愛の蛇口は、壊れてるから一生閉まらないわよ！』",
          "en": "Since it means shutting the tap to stop water, 'water supply/tap' (suidō) is correct. Haruka: 'Shutting the water tap! Naturally! But you know, my tap of love that says \"I love you\" to you is broken, so it will never shut for life!'"
        }
      },
      {
        "question": "今月の_______光熱費の請求書を確認して、支出を計算しました。",
        "choices": ["水道", "計画", "準備", "説明"],
        "answers": ["水道"],
        "explanation": {
          "ja": "光熱費と並ぶインフラ料金「水道（光熱費）」が入ります。ハルカ部長：『水道光熱費！大丈夫、私と同居したら、あんたの水道光熱費の負担はゼロよ！私の愛というインフラが全部賄うから！』",
          "en": "'Water' (suidō) is correct to represent the infrastructure utility bill alongside heating/electricity. Haruka: 'Water and utility bills! Don't worry, once you live with me, your share of utility bills is zero! My infrastructure of love will cover everything!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "換気": {
    "word": "換気",
    "reading": "かんき (kanki)",
    "meaning": "ventilation; air change",
    "level": "N3",
    "nuance": "Refers to ventilating a room or changing the air by opening windows or running fans. Can be used with する as a verb (換気する). ⚠️ Haruka's Voice Column: 'Ventilate the room immediately! ...W-Wait! If you open the windows too wide, the warm smell of your presence that I secretly love will blow away in the wind... ...っ, N-Nothing! Forget it!' / 【ハルカ部長のワンポイント指導】『空気がこもるから部屋を換気しなさい！...っ、あ、でも待って！窓を開けすぎたら、部屋に残ってる私の大好きなあんたの温かい香りが、風で消えちゃうじゃない...って、な、何でもないわよ！』",
    "exampleJa": "感染症を予防するために、1時間に1回、窓を開けて_______を行っています。",
    "exampleEn": "In order to prevent infectious diseases, we open the windows once an hour to perform ventilation.",
    "demoQuestions": [
      {
        "question": "冬でも、閉めきった部屋の_______をしっかり行うことが健康維持につながります。",
        "choices": ["換気", "心配", "予定", "解決"],
        "answers": ["換気"],
        "explanation": {
          "ja": "室内の空気を新鮮な外気と入れ替える「換気」が正解です。ハルカ部長：『部屋の換気！でもね、私のあんたへの熱いパッション（熱気）は、どれだけ換気したって絶対に冷めやしないんだから！』",
          "en": "Since it means replacing indoor air with fresh outdoor air, 'ventilation' (kanki) is correct. Haruka: 'Ventilating the room! But you know, my hot passion (heat) for you will absolutely never cool down no matter how much you ventilate!'"
        }
      },
      {
        "question": "この部屋は窓がないため、_______扇を常に回し続ける必要があります。",
        "choices": ["換気", "計画", "準備", "説明"],
        "answers": ["換気"],
        "explanation": {
          "ja": "空気を排出するファン「換気（扇）」が入ります。ハルカ部長：『換気扇を回す！よし、じゃあ換気扇の下で二人でコッソリ甘い内緒話をしましょ！音がうるさいから、もっと近くに寄りなさい！』",
          "en": "'Ventilation' (kanki) to represent the fan that exhausts air is appropriate. Haruka: 'Running the ventilation fan! Good, then let's whisper sweet secrets secretly under the ventilation fan! The noise is loud, so come much closer!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "日常": {
    "word": "日常",
    "reading": "にちじょう (nichijō)",
    "meaning": "daily routine; everyday life; ordinary days",
    "level": "N3",
    "nuance": "Refers to one's daily routine, everyday life, or ordinary days. Often used as 日常生活 (daily life) or 日常会話 (everyday conversation). ⚠️ Haruka's Voice Column: 'An ordinary daily routine? Yes! ...Honestly, spending these quiet, ordinary days working right next to you is the single most precious treasure of my entire life... ...っ, Don't make me repeat it!' / 【ハルカ部長のワンポイント指導】『あんたと過ごすこの何気ない日常ね！...実はね、毎日あんたの隣でこうして平凡な日常を過ごせることが、私にとっては世界で一番かけがえのない宝物なのよ…って、な、何言わせんのよ！忘れて！』",
    "exampleJa": "旅行のような非_______的な体験も素晴らしいですが、平凡な_______の幸せを忘れてはいけません。",
    "exampleEn": "While extraordinary experiences like traveling are wonderful, you must never forget the happiness of ordinary daily life.",
    "demoQuestions": [
      {
        "question": "この英会話スクールでは、_______会話に焦点を当てた実践的なレッスンを行っています。",
        "choices": ["日常", "予定", "結果", "関係"],
        "answers": ["日常"],
        "explanation": {
          "ja": "日々用いる会話表現「日常（会話）」が正解です。ハルカ部長：『日常会話！じゃあ、私たちの間だけの甘い日常会話（「愛してるよ」「私もよ」）も、今すぐ流暢に喋るレッスン開始よ！』",
          "en": "Since it refers to conversational expressions used in daily life, 'everyday/daily' (nichijō) is correct. Haruka: 'Everyday conversation! Then, let's start practical lessons to fluently speak our own sweet everyday conversation (\"I love you\", \"Me too\") right now!'"
        }
      },
      {
        "question": "忙しい_______生活から抜け出して、週末は温泉でリフレッシュしました。",
        "choices": ["日常", "計画", "準備", "説明"],
        "answers": ["日常"],
        "explanation": {
          "ja": "毎日の規則的な繰り返し「日常（生活）」が適切です。ハルカ部長：『日常から抜け出す！いいわね！じゃあ、二人で日常から完全に抜け出して、南の島へ愛の逃避行に出かけましょ！』",
          "en": "'Daily/everyday' (nichijō) representing the regular repetition of everyday is appropriate. Haruka: 'Escaping daily life! Excellent! Then, let's escape daily life completely together and head out on a romantic elopement to a southern island!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "近郊": {
    "word": "近郊",
    "reading": "きんこう (kinkō)",
    "meaning": "environs; suburbs; outskirts; neighboring areas",
    "level": "N3",
    "nuance": "Refers to the environs, neighboring areas, or near suburbs of a city. Similar to 郊外 but emphasizes being relatively close to the city center. ⚠️ Haruka's Voice Column: 'Neighboring suburbs? Yes, easy access is great! ...Let's go on a lovely shopping date to a beautiful neighboring suburb this weekend! It's an absolute manager command!' / 【ハルカ部長のワンポイント指導】『都市近郊ね！交通の便が良くて住みやすいエリアよ！...よし、週末は近郊の大きなアウトレットへ二人でお買い物デートね！全力で私を楽しませなさい！』",
    "exampleJa": "東京の_______には、自然豊かでありながら通勤に便利な街が数多くあります。",
    "exampleEn": "In the environs of Tokyo, there are many towns that are convenient for commuting while being rich in nature.",
    "demoQuestions": [
      {
        "question": "週末を利用して、日帰りでソウルの_______にある温泉地を訪ねました。",
        "choices": ["近郊", "予定", "結果", "関係"],
        "answers": ["近郊"],
        "explanation": {
          "ja": "都市のすぐ近くの周辺地域「近郊」が正解です。ハルカ部長：『ソウル近郊の温泉！いいわね！でもね、私の心に一番近い「ハートの最近郊」の温泉地に滞在できるのは、生涯あんただけよ！』",
          "en": "Since it refers to peripheral areas located very close to a city, 'environs/outskirts' (kinkō) is correct. Haruka: 'Hot springs in the environs of Seoul! Lovely! But you know, staying in the \"nearest environs of my heart\" is a privilege limited strictly to you for life!'"
        }
      },
      {
        "question": "地元の農家が、大阪の_______で栽培された新鮮な野菜を直売所で販売していました。",
        "choices": ["近郊", "計画", "準備", "説明"],
        "answers": ["近郊"],
        "explanation": {
          "ja": "都市の近辺を示す「近郊（で栽培された）」が適切です。ハルカ部長：『近郊で栽培された新鮮な野菜！身体に良いわ！私が愛情たっぷりに調理してあげるから、美味しく食べなさいね！』",
          "en": "'Neighboring/environs' (kinkō) representing proximity to the city is correct. Haruka: 'Fresh vegetables cultivated in the neighboring area! Good for health! Since I will cook them with lots of love, eat them deliciously!'"
        }
      }
    ],
    "color": "#1abc9c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 22 (12 WORDS - SESSION 11 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P22)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 11 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
