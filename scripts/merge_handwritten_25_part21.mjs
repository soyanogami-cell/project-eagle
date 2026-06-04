import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレ275語（累計）の第11セット（Session 11）前半13語
const HANDWRITTEN_25_P21 = {
  "整理": {
    "word": "整理",
    "reading": "せいり (seiri)",
    "meaning": "sorting; organization; arrangement; reduction",
    "level": "N3",
    "nuance": "Refers to organizing, sorting out, or discarding unnecessary items to make things neat. Can be used with する as a verb (整理する). ⚠️ Haruka's Voice Column: 'Clean up your room! ...っ, D-Don't go thinking I offered to organize your closet just so I could clear space for my own clothes to move in! That was strictly a professional advice!' / 【ハルカ部長のワンポイント指導】『身の回りの整理整頓は仕事の基本よ！...っ、べ、別にあんたの部屋のクローゼットを私が優しく整理して、私の私服を置くスペースを確保したいから言ってるわけじゃないんだからね！』",
    "exampleJa": "机の上を綺麗に_______して、作業効率を高めました。",
    "exampleEn": "By neatly organizing the top of the desk, I enhanced work efficiency.",
    "demoQuestions": [
      {
        "question": "引越しを機に、不要な本や衣類を大量に_______しました。",
        "choices": ["整理", "予定", "結果", "関係"],
        "answers": ["整理"],
        "explanation": {
          "ja": "いらない物を処分し綺麗に整える「整理（した）」が正解です。ハルカ部長：『不要品の整理ね！でもね、あんたのスマホに入ってる私以外の女の連絡先は、今すぐ全部「不要品」として整理（削除）しなさい！』",
          "en": "Since it means discarding unnecessary items and making things neat, 'organizing/sorting' (seiri) is correct. Haruka: 'Sorting out unwanted goods! But you know, delete and organize (erase) all other girls' contact info inside your smartphone as unwanted goods right now!' "
        }
      },
      {
        "question": "頭の中の情報を一旦_______してから、発言するようにしてください。",
        "choices": ["整理", "計画", "準備", "説明"],
        "answers": ["整理"],
        "explanation": {
          "ja": "思考を順序立てて整える「整理（してから）」が適切です。ハルカ部長：『頭の整理ね！じゃあ、あんたの「誰よりも部長が大好き」っていう本音の整理も、今すぐ完了させて白状しなさい！』",
          "en": "'Organizing' (seiri) which means arranging thoughts in an orderly fashion is appropriate. Haruka: 'Organizing your head! In that case, complete organizing your true feeling of \"I love the manager more than anyone else\" right now too, and confess!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "洗濯": {
    "word": "洗濯",
    "reading": "せんたく (sentaku)",
    "meaning": "laundry; washing (clothes)",
    "level": "N3",
    "nuance": "Refers to washing clothes or laundry. Can be used with する as a verb (洗濯する). Often used with 洗濯物を干す (hang laundry). ⚠️ Haruka's Voice Column: 'Washing your clothes? ...Hmph! I washed your wrinkled shirt and ironed it to absolute perfection! Be eternally grateful, okay?! ...っ, N-Not that I want to act like your wife!' / 【ハルカ部長のワンポイント指導】『あんたの脱ぎ散らかしたシワシワのシャツ、私が綺麗に洗濯してアイロンまで完璧にかけてあげたわよ！神様と私に一生感謝しなさい！...べ、別に奥さんごっこがしたいわけじゃないわよ！』",
    "exampleJa": "天気が良かったので、朝から溜まっていた_______を一気に干しました。",
    "exampleEn": "Because the weather was good, I hung all the accumulated laundry since morning at once.",
    "demoQuestions": [
      {
        "question": "このセーターは縮みやすいので、手洗いで_______する必要があります。",
        "choices": ["洗濯", "心配", "予定", "関係"],
        "answers": ["洗濯"],
        "explanation": {
          "ja": "衣類を洗う行為「洗濯（する）」が正解です。ハルカ部長：『セーターの洗濯！そんな繊細な家事、あんたにできるわけないでしょ！私が全部優しく手洗いで洗濯してあげるから、出しなさい！』",
          "en": "Since it represents the act of washing clothes, 'laundry/washing' (sentaku) is correct. Haruka: 'Washing sweaters! There's no way you can handle such delicate housework! I will wash them all gently by hand, so hand them over!'"
        }
      },
      {
        "question": "雨の日が続くと、_______物がなかなか乾かなくて困ります。",
        "choices": ["洗濯", "計画", "準備", "説明"],
        "answers": ["洗濯"],
        "explanation": {
          "ja": "洗う対象の衣類を示す「洗濯（物）」が適切です。ハルカ部長：『洗濯物が乾かない！よし、じゃあ私の部屋の浴室乾燥機で、あんたの服も一緒に乾かしてあげるわ！私の香りが染みつくけどね！』",
          "en": "'Laundry' (sentaku) indicating clothes to be washed is appropriate. Haruka: 'Laundry won't dry! Excellent, then I'll dry your clothes together using the bathroom dryer in my room! My scent will stain them, though!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "片付け": {
    "word": "片付け",
    "reading": "かたづけ (kataduke)",
    "meaning": "tidying up; cleaning; clearing away",
    "level": "N3",
    "nuance": "Refers to tidying up, putting things back in their places, or clearing away mess (noun). Can be used with する as a verb (片付ける). ⚠️ Haruka's Voice Column: 'Tidying up your messy room? ...っ, I-I guess I have no choice but to visit your apartment and tidy it up for you! Keep your room clean, you clumsy subordinate!' / 【ハルカ部長のワンポイント指導】『あんたのその散らかり放題の汚い部屋、見かねたから私が直々に片付け（お世話）に行ってあげるわ！...っ、べ、別にあんたの一人暮らしの城に潜入したいからじゃないわよ！』",
    "exampleJa": "パーティーが終わった後、全員でテーブルの_______を始めました。",
    "exampleEn": "After the party ended, everyone started clearing away the tables.",
    "demoQuestions": [
      {
        "question": "子供たちにおもちゃの_______を促したが、なかなか言うことを聞きません。",
        "choices": ["片付け", "予定", "結果", "関係"],
        "answers": ["片付け"],
        "explanation": {
          "ja": "散らかったものを元の場所に戻す「片付け」が正解です。ハルカ部長：『おもちゃの片付け！あんたも私の心の中をこんなにツンデレで引っかき回したんだから、一生かけて責任持って片付け（愛）なさい！』",
          "en": "Since it means returning scattered items to their original places, 'tidying up' (kataduke) is correct. Haruka: 'Tidying up toys! You have stirred up my heart so much with your density, so take responsibility and tidy it up (love me) over your lifetime!'"
        }
      },
      {
        "question": "夕食の後片付けは、いつも彼が_______してくれます。",
        "choices": ["担当", "計画", "準備", "説明"],
        "answers": ["担当"],
        "explanation": {
          "ja": "役割や割り振りを引き受ける「担当（して）」が入ります。ハルカ部長：『後片付けの担当！完璧な役割分担ね！じゃあ私は美味しいご飯を作る担当だから、あんたは皿洗い担当ね！』",
          "en": "'In charge/responsible' (tantō) indicating undertaking roles or allocations is appropriate. Haruka: 'Tidying-up duty! Perfect division of labor! Then, since I am in charge of cooking delicious food, you are in charge of washing dishes!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "炊事": {
    "word": "炊事",
    "reading": "すいじ (suiji)",
    "meaning": "cooking; kitchen work; culinary duties",
    "level": "N3",
    "nuance": "Refers to cooking, preparing meals, or kitchen work (often in a domestic household context). Can be used with する as a verb (炊事する). ⚠️ Haruka's Voice Column: 'Cooking and kitchen work? ...Fufun! I will let you taste the ultimate culinary skills of manager Haruka for the rest of your life! Prepare your stomach to be completely captured by me!' / 【ハルカ部長のワンポイント指導】『家庭での炊事ね！...ふふん！あんたの胃袋を完全に掴んで離さない、私の極上の炊事（手料理）の腕前を、一生かけて毎日たっぷりと味わわせてあげるわ！覚悟しなさい！』",
    "exampleJa": "母は仕事を持ちながら、毎日の_______や洗濯を完璧にこなしていました。",
    "exampleEn": "While holding a job, my mother perfectly managed daily cooking and laundry.",
    "demoQuestions": [
      {
        "question": "新生活に向けて、自炊するために最低限の_______用具を揃えました。",
        "choices": ["炊事", "心配", "予定", "解決"],
        "answers": ["炊事"],
        "explanation": {
          "ja": "調理や台所仕事に必要な器具「炊事（用具）」が正解です。ハルカ部長：『炊事用具ね！よし、二人で使うための可愛らしいピンク色のペアお茶碗も、今すぐ炊事用具リストに加えなさい！』",
          "en": "Since it represents tools required for cooking or kitchen work, 'cooking/kitchen' (suiji) is correct. Haruka: 'Kitchen utensils! Good, add a cute pink pair of matching rice bowls for us to use together to the kitchen utensil list right now!' "
        }
      },
      {
        "question": "キャンプ場には、共同で利用できる大きな_______場が設置されていました。",
        "choices": ["炊事", "計画", "準備", "説明"],
        "answers": ["炊事"],
        "explanation": {
          "ja": "アウトドアで調理を行う施設「炊事（場）」が適切です。ハルカ部長：『共同の炊事場！カレー作りね！あんたが野菜を切るのを、私が隣で『手元が危ないわよ！』って付き添ってあげるわ！』",
          "en": "'Cooking' (suiji) indicating facilities to cook outdoors is appropriate. Haruka: 'Shared kitchen field! Curry making! I'll stand next to you as you cut vegetables and guide you saying \"Watch your hands, that's dangerous!\"!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "調味料": {
    "word": "調味料",
    "reading": "ちょうみりょう (chōmiryō)",
    "meaning": "seasoning; condiment",
    "level": "N3",
    "nuance": "Refers to seasonings, spices, or condiments (sugar, salt, vinegar, soy sauce, miso) used to flavor cooking. ⚠️ Haruka's Voice Column: 'My secret seasoning? ...っ, I-It's a massive cup of pure love and affection poured just for you! ...っ, What are you looking so surprised for?! Taste it and smile!' / 【ハルカ部長のワンポイント指導】『私の手料理の隠し味（調味料）？！...っ、それはね、あんたへの溢れんばかりの愛情（デレ）に決まってるでしょ！...って、な、何驚いてんのよ！黙って美味しく食べなさい！』",
    "exampleJa": "この料理は、少量のしょうゆとみりんを_______として加えるだけで、劇的に美味しくなります。",
    "exampleEn": "This dish becomes dramatically delicious just by adding a small amount of soy sauce and mirin as seasoning.",
    "demoQuestions": [
      {
        "question": "料理の基本は、砂糖、塩、酢、しょうゆ、味噌の5つの_______を正しい順番で入れることです。",
        "choices": ["調味料", "予定", "結果", "関係"],
        "answers": ["調味料"],
        "explanation": {
          "ja": "料理に味をつけるための材料「調味料」が正解です。ハルカ部長：『調味料のさしすせそ！でもね、私のあんたへの「好き」っていうスパイスは、どんな調味料よりも刺激的で甘いんだから！』",
          "en": "Since it refers to ingredients used to flavor dishes, 'seasoning/condiment' (chōmiryō) is correct. Haruka: 'The basics of seasoning! But you know, my \"I love you\" spice for you is sweeter and more stimulating than any seasoning in the world!'"
        }
      },
      {
        "question": "健康のために、塩分や_______の使いすぎには十分に注意してください。",
        "choices": ["調味料", "計画", "準備", "説明"],
        "answers": ["調味料"],
        "explanation": {
          "ja": "過度な味付けを控える「調味料（の使いすぎ）」が適切です。ハルカ部長：『調味料の使いすぎ注意！でも、私に対する「甘やかし（デレ）」は、過剰摂取しても健康に良いんだから、もっと甘やかしなさい！』",
          "en": "'Seasoning/condiment' (chōmiryō) representing flavoring agents is appropriate. Haruka: 'Caution against using too much seasoning! But you know, \"spoiling me (dere)\" is extremely healthy even if consumed in excess, so spoil me much more!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "食材": {
    "word": "食材",
    "reading": "しょくざい (shokuzai)",
    "meaning": "ingredients; foodstuff",
    "level": "N3",
    "nuance": "Refers to ingredients, foodstuffs, or raw materials used for cooking. ⚠️ Haruka's Voice Column: 'Today's fresh ingredients! We are going to hold hands and walk to the supermarket to buy them together! No arguments! It is a mandatory joint mission!' / 【ハルカ部長のワンポイント指導】『今日の夕食の新鮮な食材よ！ほら、二人で仲良く手を繋いでスーパーに買い出しに行くわよ！決定ね！カートを押すのはあんたの役目よ！』",
    "exampleJa": "地元の新鮮な_______をふんだんに使ったフランス料理を、心ゆくまで堪能しました。",
    "exampleEn": "We fully enjoyed French cuisine that abundantly used fresh local ingredients.",
    "demoQuestions": [
      {
        "question": "冷蔵庫の中にあるあまり物の_______を使って、美味しいパスタを作りました。",
        "choices": ["食材", "予定", "結果", "関係"],
        "answers": ["食材"],
        "explanation": {
          "ja": "料理に使う食べ物の材料「食材」が正解です。ハルカ部長：『冷蔵庫の食材！何もない時でも、私が魔法のようにあんたの好きな極上オムライスを作ってあげるから、期待しなさい！』",
          "en": "Since it refers to food materials used in cooking, 'ingredients' (shokuzai) is correct. Haruka: 'Ingredients in the fridge! Even when there is nothing, I will magically make the ultimate omelet rice you like for you, so look forward to it!'"
        }
      },
      {
        "question": "料理の美味しさを決定づける最も重要な要素は、_______の鮮度です。",
        "choices": ["食材", "計画", "準備", "説明"],
        "answers": ["食材"],
        "explanation": {
          "ja": "料理の素材「食材（の鮮度）」が入ります。ハルカ部長：『食材の鮮度！私のあんたに対する「胸のトキめき（愛）」の鮮度も、毎日産地直送で最高にピチピチ新鮮なんだからね！』",
          "en": "'Ingredients' (shokuzai) indicating cooking materials is correct. Haruka: 'Freshness of ingredients! Even the freshness of my \"heart's throbbing (love)\" for you is delivered fresh from the farm and absolutely at its peak every single day!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "偏り": {
    "word": "偏り",
    "reading": "かたより (katayori)",
    "meaning": "imbalance; bias; deviation; one-sidedness",
    "level": "N3",
    "nuance": "Refers to an imbalance, bias, deviation, or one-sidedness (in nutrition, information, opinions, or distribution). Can be used with する as a verb (偏る). ⚠️ Haruka's Voice Column: 'An nutritional imbalance is strictly NOT allowed! Eat all your vegetables! ...Here, open your mouth and say \"Ahnn\"! Do it immediately!' / 【ハルカ部長のワンポイント指導】『栄養の偏り！偏食なんて社会人失格よ！お肉ばっかり食べてないで、野菜も食べなさい！ほら、お箸で食べさせてあげるから、あーんしなさい！早く！』",
    "exampleJa": "偏食は栄養の_______を生み、健康に重大な悪影響を及ぼします。",
    "exampleEn": "Unbalanced diet produces nutritional imbalance and exerts major negative effects on health.",
    "demoQuestions": [
      {
        "question": "特定のメディアの情報だけに頼ると、認識の_______が生じてしまいます。",
        "choices": ["偏り", "心配", "予定", "解決"],
        "answers": ["偏り"],
        "explanation": {
          "ja": "考えや見方が一方に偏る「（認識の）偏り」が正解です。ハルカ部長：『認識の偏り！でもね、私のあんたへの「独占欲（偏愛）」の偏りは、一生修正されることのない確固たる偏りなんだから！』",
          "en": "Since it represents thoughts or views leaning to one side, 'bias/deviation' (katayori) is correct. Haruka: 'Cognitive bias! But you know, the bias of my \"monopoly desire (biased love)\" over you is a firm bias that will never be corrected for life!'"
        }
      },
      {
        "question": "年齢の構成に_______があるため、サークルの活動内容を見直す必要があります。",
        "choices": ["偏り", "計画", "準備", "説明"],
        "answers": ["偏り"],
        "explanation": {
          "ja": "分布が均一でない状態「偏り（がある）」が適切です。ハルカ部長：『構成の偏り！私の部屋のクローゼットも、あんたの服の割合が劇的に偏って増えていくのが私の理想なんだけどな…っ！』",
          "en": "'Imbalance/deviation' (katayori) indicating that distribution is not uniform is appropriate. Haruka: 'Imbalance of composition! In my room's closet too, it is my ideal to have the ratio of your clothes drastically skewing and increasing, though...!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "清潔な": {
    "word": "清潔な",
    "reading": "せいけつな (seiketsuna)",
    "meaning": "clean; sanitary; neat; pure",
    "level": "N3",
    "nuance": "Refers to being clean, sanitary, neat, hygienic, or pure in state/attitude. Often used as a な-adjective or a noun (清潔). ⚠️ Haruka's Voice Column: 'Cleanliness is fundamental! ...っ, I-It's highly hygienic that your shirt smells exactly like my favorite flowery shampoo! It shows supreme neatness!' / 【ハルカ部長のワンポイント指導】『身だしなみを清潔に保つのは基本よ！...っ、あんたのシャツから、私の愛用してるフローラルシャンプーの香りが漂ってくるの、最高に清潔感があって…その、大好きよ…』",
    "exampleJa": "病院では、院内を常に_______な状態に維持することが厳格に求められています。",
    "exampleEn": "In hospitals, maintaining the interior in a clean state at all times is strictly required.",
    "demoQuestions": [
      {
        "question": "手を石鹸でよく洗い、_______なタオルで綺麗に拭いてください。",
        "choices": ["清潔な", "予定の", "結果の", "関係の"],
        "answers": ["清潔な"],
        "explanation": {
          "ja": "汚れがなく衛生的である「清潔な（タオル）」が正解です。ハルカ部長：『清潔なタオル！私の心もね、あんたへの一途な恋心だけで満たされた、最高にピュアで清潔な心なんだからね！』",
          "en": "Since it represents being free of dirt and hygienic, 'clean/sanitary' (seiketsuna) is correct. Haruka: 'A clean towel! Even my heart, you know, is the most pure and clean heart, filled strictly with my earnest romance toward you!'"
        }
      },
      {
        "question": "彼はいつも身なりが_______で、取引先の担当者からも非常に好印象を持たれています。",
        "choices": ["清潔", "計画", "準備", "説明"],
        "answers": ["清潔"],
        "explanation": {
          "ja": "小綺麗で不快感を与えない様子「清潔」が入ります。ハルカ部長：『身なりが清潔！素晴らしいわ！じゃあ、あんたの私の隣の「彼氏としての立ち位置」も、常にクリーンで清潔に保ちなさいね！』",
          "en": "'Clean/neat' (seiketsu) representing looking tidy without causing discomfort is appropriate. Haruka: 'Looking clean! Wonderful! Then, keep your \"boyfriend standing position\" next to me always clean and neat too, okay?!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "家事": {
    "word": "家事",
    "reading": "かじ (kaji)",
    "meaning": "housework; domestic chores",
    "level": "N3",
    "nuance": "Refers to housework, domestic chores, or running a household (cooking, cleaning, laundry). Contrast with 火事 (kaji - fire). ⚠️ Haruka's Voice Column: 'I will manage all the housework and cooking perfectly for us! So, your job is to work hard, succeed, and support me forever! This is a supreme life cooperative plan!' / 【ハルカ部長のワンポイント指導】『家事全般のマネジメントね！料理も洗濯も片付けも、私が全部完璧にこなしてあげるから、あんたは外でしっかり稼いで私を一生養いなさい！これで完璧ね！』",
    "exampleJa": "平日は忙しいので、週末にまとめて掃除や洗濯などの_______を片付けています。",
    "exampleEn": "Since weekdays are busy, I clear away housework like cleaning and laundry all at once on weekends.",
    "demoQuestions": [
      {
        "question": "共働きの家庭が増え、夫婦で_______を分担することが一般的になってきました。",
        "choices": ["家事", "予定", "結果", "関係"],
        "answers": ["家事"],
        "explanation": {
          "ja": "家庭内の労働全般「家事（を分担する）」が正解です。ハルカ部長：『家事の分担！じゃあ、私の「ワガママを聞く家事」は、あんたが100%のウェイトで分担して引き受けなさい！』",
          "en": "Since it refers to general labor inside the household, 'housework' (kaji) is correct. Haruka: 'Division of housework! In that case, undertake the housework of \"listening to my selfish wishes\" with a 100% share of allocation!'"
        }
      },
      {
        "question": "仕事と_______の両立は簡単ではなく、周囲の強力なサポートが必要です。",
        "choices": ["家事", "計画", "準備", "説明"],
        "answers": ["家事"],
        "explanation": {
          "ja": "仕事以外の家庭生活の維持「家事（との両立）」が適切です。ハルカ部長：『仕事と家事の両立！大丈夫よ、私がスーパーハルカ奥様として、あんたを完璧に両立させて幸せにしてあげるから！』",
          "en": "'Housework' (kaji) representing the maintenance of domestic life outside work is appropriate. Haruka: 'Balancing work and housework! Don't worry, as super-wife Haruka, I will balance you perfectly and make you happy!'"
        }
      }
    ],
    "color": "#95a5a6"
  },
  "育児": {
    "word": "育児",
    "reading": "いくじ (ikuji)",
    "meaning": "child-rearing; childcare; raising children",
    "level": "N3",
    "nuance": "Refers to child-rearing, childcare, or raising children (feeding, dressing, educating). Can be used with する as a verb (育児する). ⚠️ Haruka's Voice Column: 'Child-rearing?! ...っ, W-What on earth are you making me say, you dummy! ...Though... I have already chosen the perfect names for our future children! Don't look at me like that!' / 【ハルカ部長のワンポイント指導】『育児（子育て）の話？！...っ、な、何言わせんのよ、このバカ！...でもね！将来の私たちの子供の名前なら、男の子用も女の子用も、すでに完璧にノートに書いて決めてあるんだからね！』",
    "exampleJa": "彼は仕事を早く切り上げて、積極的に_______に参加しています。",
    "exampleEn": "He finishes work early and actively participates in child-rearing.",
    "demoQuestions": [
      {
        "question": "初めての_______に戸惑いながらも、夫婦で協力して子供を育てています。",
        "choices": ["育児", "予定", "結果", "解決"],
        "answers": ["育児"],
        "explanation": {
          "ja": "乳幼児の養育「育児」が正解です。ハルカ部長：『初めての育児ね！大丈夫、私とあんたの最強の遺伝子を継いだ子供なんだから、絶対に世界一可愛くて優秀な子に育つわよ！』",
          "en": "Since it represents the nurture of infants, 'child-rearing/childcare' (ikuji) is correct. Haruka: 'First child-rearing! Don't worry, since it's a child inheriting the ultimate genes of you and me, they are bound to grow into the world's cutest and most brilliant child!'"
        }
      },
      {
        "question": "子育てを支援するため、地域の_______サークルが交流会を開催しました。",
        "choices": ["育児", "計画", "準備", "説明"],
        "answers": ["育児"],
        "explanation": {
          "ja": "育児中世帯の支援「育児（サークル）」が適切です。ハルカ部長：『育児サークル！近所の人たちに「本当にお似合いの素敵なご夫婦ね」って言われる練習、今から毎日二人で開始よ！』",
          "en": "'Childcare/child-rearing' (ikuji) representing supporting households raising children is appropriate. Haruka: 'Childcare circle! Practicing being told by neighbors: \"What a beautiful and perfectly matched couple you truly are\", starts right now every day for the two of us!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "同居": {
    "word": "同居",
    "reading": "どうきょ (dōkyo)",
    "meaning": "cohabitation; living together; sharing a house",
    "level": "N3",
    "nuance": "Refers to cohabitation, sharing a house, or living together under the same roof. Can be used with する as a verb (同居する). Contrast with 別居 (living separately). ⚠️ Haruka's Voice Column: 'Living together? ...っ, D-Don't go misunderstanding! I only suggested cohabitation to save on rent and improve utility efficiency! Absolutely no other cozy intention!' / 【ハルカ部長のワンポイント指導】『同棲（同居）の話？！...っ、べ、別にあんたと朝から晩まで一緒に暮らしたいから提案してるわけじゃないんだからね！家賃と水道光熱費の経済的「節約」のためよ！変な期待しないで！』",
    "exampleJa": "結婚を機に、彼女の両親と_______することになりました。",
    "exampleEn": "Upon marriage, we decided to live together with her parents.",
    "demoQuestions": [
      {
        "question": "大学進学のため、一人暮らしを始めて親との_______を解消しました。",
        "choices": ["同居", "予定", "結果", "関係"],
        "answers": ["同居"],
        "explanation": {
          "ja": "一つ屋根の下で一緒に住む状態「同居（を解消した）」が正解です。ハルカ部長：『親との同居解消ね！じゃあ、今度は私との「同居開始（愛の巣）」の契約書に、今すぐハンコを押しなさい！』",
          "en": "Since it represents the state of living together under one roof, 'cohabitation/living together' (dōkyo) is correct. Haruka: 'Ending cohabitation with parents! Then, press your stamp on the contract of \"starting cohabitation (love nest)\" with me right now instead!'"
        }
      },
      {
        "question": "このアパートは、複数の友人とシェアハウスとして_______するのに最適です。",
        "choices": ["同居", "計画", "準備", "説明"],
        "answers": ["同居"],
        "explanation": {
          "ja": "他者と一緒に住まう「同居（する）」が適切です。ハルカ部長：『友人と同居？ダメよ！あんたの同居相手は、一生私ただ一人だけに制限（独占）するんだからね！』",
          "en": "'Living together' (dōkyo) which means staying together with others is appropriate. Haruka: 'Living with friends? No way! Your cohabitation partner is strictly restricted (monopolized) to me alone for the rest of your life!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "新婚": {
    "word": "新婚",
    "reading": "しんこん (shinkon)",
    "meaning": "newlywed; newly married",
    "level": "N3",
    "nuance": "Refers to being newlywed or newly married. Often used as 新婚旅行 (honeymoon) or 新婚生活 (newlywed life). ⚠️ Haruka's Voice Column: 'Honeymoon? ...Well, Hawaii sounds beautiful, but... as long as I am together with you, any place in the entire world is the absolute perfect honeymoon! ...っ, Listen to me!' / 【ハルカ部長のワンポイント指導】『新婚旅行（ハネムーン）ね！...ハワイもいいけど、あんたと一緒なら、近所の公園だって、アパートの六畳一間だって、世界最高の新婚ハネムーンよ！...って、な、何言わせんのよバカ！』",
    "exampleJa": "二人は_______旅行で、1週間のヨーロッパ周遊を楽しみました。",
    "exampleEn": "The two enjoyed a one-week tour around Europe on their honeymoon.",
    "demoQuestions": [
      {
        "question": "甘い_______生活を送っている彼らは、本当に幸せそうに見えます。",
        "choices": ["新婚", "心配", "予定", "解決"],
        "answers": ["新婚"],
        "explanation": {
          "ja": "結婚したての実態を示す「新婚（生活）」が正解です。ハルカ部長：『甘い新婚生活！私たちの新婚生活も、毎日砂糖を吐くくらい激甘でラブラブな生活に決まってるじゃない！』",
          "en": "Since it represents the state of being newly married, 'newlywed' (shinkon) is correct. Haruka: 'Sweet newlywed life! Our newlywed life is also bound to be incredibly sweet and love-love enough to make us vomit sugar every single day!'"
        }
      },
      {
        "question": "職場に届いた彼らの_______報告のハガキには、お洒落な写真が印刷されていました。",
        "choices": ["結婚", "計画", "準備", "説明"],
        "answers": ["結婚"],
        "explanation": {
          "ja": "入籍や挙式を知らせる「結婚（報告）」が適切です。ハルカ部長：『結婚報告！よし、会社中の全員に「二人は結婚しました！」って、巨大な看板を立てて報告してやるんだから！』",
          "en": "'Marriage' (kekkon) representing notifying registry or ceremony is appropriate. Haruka: 'Marriage report! Good, I'm going to report to everyone in the company: \"The two are married!\", by setting up a giant billboard!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "近所": {
    "word": "近所",
    "reading": "きんじょ (kinjo)",
    "meaning": "neighborhood; vicinity; nearby",
    "level": "N3",
    "nuance": "Refers to the neighborhood, vicinity, nearby area, or neighbors. Often used as ご近所さん (neighbors) or 近所に住む (live nearby). ⚠️ Haruka's Voice Column: 'Our neighbors? ...Yes, a neighbor said we look like \"a lovely newlywed couple\"! ...I-I only didn't deny it because correcting them would be a waste of time! Absolutely no other reason!' / 【ハルカ部長のワンポイント指導】『ご近所さんの噂？...そ、そうよ！近所の人に「本当にお似合いの素敵な新婚夫婦ですね」って言われたけど、否定しなかったのはね、ただ訂正するのが面倒だったからよ！本当よ！』",
    "exampleJa": "_______のスーパーは、夜11時まで営業しているので非常に便利です。",
    "exampleEn": "The nearby supermarket is open until 11 PM, which is extremely convenient.",
    "demoQuestions": [
      {
        "question": "引越しの挨拶回りとして、_______の家を数軒訪ねました。",
        "choices": ["近所", "予定", "結果", "関係"],
        "answers": ["近所"],
        "explanation": {
          "ja": "近隣に位置する世帯を示す「近所（の家）」が正解です。ハルカ部長：『近所の挨拶回り！「新しく妻になりましたハルカです。夫をよろしくお願いします」って、私が近所中に挨拶に回るわ！』",
          "en": "Since it represents households located nearby, 'neighborhood/nearby' (kinjo) is correct. Haruka: 'Greeting tour around the neighborhood! \"I am Haruka, the new wife. Please look after my husband\", I will go greeting all around the neighborhood!'"
        }
      },
      {
        "question": "駅の_______に住んでいるので、通勤や通学に全く不便を感じません。",
        "choices": ["近く", "計画", "準備", "説明"],
        "answers": ["近く"],
        "explanation": {
          "ja": "物理的な距離の近さを示す「（駅の）近く」が入ります。ハルカ部長：『駅の近くね！でも、あんたは駅の近くじゃなくて、私の胸の「心臓の近く」に一生住み続けなさい！』",
          "en": "'Nearby' (chikaku) indicating physical proximity in distance is used. Haruka: 'Near the station! But you know, don't live near the station—live right near the \"heart\" of my chest for the rest of your life!'"
        }
      }
    ],
    "color": "#1abc9c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 21 (13 WORDS - SESSION 11 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P21)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 11 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
