import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第31セット（Session 31）前半13語
const HANDWRITTEN_25_P61_P1 = {
  "植物": {
    "word": "植物",
    "reading": "しょくぶつ (shokubutsu)",
    "meaning": "plant; vegetation; flora",
    "level": "N3",
    "nuance": "Refers to plants, vegetation, and flora in general. Often used as 観葉植物 or 植物園. ⚠️ Haruka's Voice Column: 'Plant! \"Haruka-san, I want to become the office ornamental plant that you water and stroke every day!\" ...っ! T-To suggest becoming a plant! B-Baka! Don\'t make such weird vegetative requests! If you want my care, just remain a human and stay by my side so I can cherish you directly! dummy!' / 【ハルカ部長のワンポイント指導】『しょくぶつ（植物）よ！『ハルカ部長が毎日大切に育てているオフィスの観葉植物になりたいです！』って…っ！植物になりたいなんてバカ！そんなの毎日私が水やりしてナデナデ…っ！/// コホン！バカ！植物なんかにならなくても、人間として私の隣で、一生大切に愛でられていればいいのよ！分かった？！』",
    "exampleJa": "庭にさまざまな種類の温帯_______を植えて、四季折々の風情を楽しみます。",
    "exampleEn": "Planting various types of temperate plants in the garden, we enjoy the seasonal taste.",
    "demoQuestions": [
      {
        "question": "庭にさまざまな種類の温帯_______を植えて、四季折々の風情を楽しみます。",
        "choices": ["植物", "解決", "準備", "予定"],
        "answers": ["植物"],
        "explanation": {
          "ja": "草木全般を指す「植物」が正解。ハルカ：『植物を植える！緑は心を豊かにするわね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私の心に愛の種を植えて、幸せな大輪の花を咲かせる植物の育成についても、一生頑張りなさい！』",
          "en": "'Plant/vegetation' (shokubutsu) is correct. Haruka: 'Planting plants! Green enriches the heart indeed! Then, even regarding the nurturing of the plant where you, as my \"beloved husband for life\", plant seeds of love in my heart and make huge happy flowers bloom, strive lifelong!'"
        }
      },
      {
        "question": "理科の授業で、光合成を行う代表的な_______の生態について学びました。",
        "choices": ["植物", "出発", "到着", "変更"],
        "answers": ["植物"],
        "explanation": {
          "ja": "生物学的な分類としての「植物」が適切。ハルカ：『光合成をする植物！地球の肺ね！じゃあ、あんたが私の「寂しがり屋な本音」を完璧にあやすために、私の隣で常に「愛のエネルギー」を供給し続ける愛の光合成（ハグ）についても、24時間年中無休で稼働させなさい！』",
          "en": "'Plant/flora' (shokubutsu) representing biological green species is appropriate. Haruka: 'Photosynthesizing plants! Earth\'s lungs indeed! Then, even to your love photosynthesis (hugs) that constantly supply \"love energy\" next to me to perfectly comfort my \"lonely true feelings\", operate it 24/7/365!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "果物": {
    "word": "果物",
    "reading": "くだもの (kudamono)",
    "meaning": "fruit",
    "level": "N3",
    "nuance": "Refers to edible fruits grown on trees or plants. Often used as 季節の果物 or 果物屋. ⚠️ Haruka's Voice Column: 'Fruit! \"Haruka-san, you are like a sweet and sour strawberry, a very cute fruit!\" ...っ! T-To compare me to a sweet fruit! B-Baka! Don\'t say such sweet things so easily! But... since you think I\'m delicious, I\'ll let you taste my ultimate sweetness exclusively for life! dummy!' / 【ハルカ部長のワンポイント指導】『くだもの（果物）よ！『ハルカさんは、イチゴみたいに甘酸っぱくて可愛い果物ですね！』って…っ！甘酸っぱい果物？！バカ！そんな美味しそうだと言うなら、あんただけに一生独占して味あわせてあげるから、他所見しないでよね！』",
    "exampleJa": "朝食のデザートとして、ビタミンが豊富な季節の_______を食べるのが日課です。",
    "exampleEn": "Eating vitamin-rich seasonal fruits as breakfast dessert is my daily routine.",
    "demoQuestions": [
      {
        "question": "朝食のデザートとして、ビタミンが豊富な季節の_______を食べるのが日課です。",
        "choices": ["果物", "解決", "準備", "予定"],
        "answers": ["果物"],
        "explanation": {
          "ja": "食用のくだものを指す「果物」が正解。ハルカ：『果物を食べる！ビタミン補給ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を笑顔にするために尽くす愛の果実（溺愛）についても、毎日完食しなさい！』",
          "en": "'Fruit' (kudamono) is correct. Haruka: 'Eating fruits! Vitamin supply indeed! Then, even regarding the fruit of love (doting) you serve to make me smile as my \"beloved husband for life\", finish eating it daily!'"
        }
      },
      {
        "question": "その南国の島では、日本では珍しいトロピカルな_______が市場に溢れています。",
        "choices": ["果物", "出発", "到着", "変更"],
        "answers": ["果物"],
        "explanation": {
          "ja": "果実類「果物」が適切。ハルカ：『南国の果物！マンゴーとか美味しいわよね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のロードマップ上に、毎日甘酸っぱい幸せなハプニングという果物が実る設定についても、一生喜びなさい！』",
          "en": "'Fruit' (kudamono) representing tree crops is appropriate. Haruka: 'Southern fruits! Mangoes are delicious indeed! Then, regarding even the configuration where fruits of sweet and sour happy happenings bear daily on the love roadmap you and me walk as the \"best couple for life\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "野菜": {
    "word": "野菜",
    "reading": "やさい (yasai)",
    "meaning": "vegetable",
    "level": "N3",
    "nuance": "Refers to herbaceous plants grown and eaten as food. Often used as 温野菜 or 生野菜. ⚠️ Haruka's Voice Column: 'Vegetable! \"If it is your cooking, Haruka-san, I can even eat my hated green pepper vegetables!\" ...っ! T-To overcome your picky eating for my cooking! B-Baka! Don\'t act like a spoiled child! But... since you said it, I\'ll make delicious dishes with lots of love and vegetables for you every single day! dummy!' / 【ハルカ部長のワンポイント指導】『やさい（野菜）よ！『ハルカさんの手料理なら、大の苦手なピーマンの野菜でも全部完食できます！』って…っ！そんな子供みたいな好き嫌いを私の手料理で克服するなんてバカ！…でも、あんたが私の作った料理を美味しそうに食べる姿を見るの、嫌いじゃないわ…残さず綺麗に食べなさいよ！』",
    "exampleJa": "健康的な身体を作るためには、毎日の食事で新鮮な_______を十分に摂取する必要があります。",
    "exampleEn": "In order to build a healthy body, it is necessary to sufficiently ingest fresh vegetables in the daily meals.",
    "demoQuestions": [
      {
        "question": "健康的な身体を作るためには、毎日の食事で新鮮な_______を十分に摂取する必要があります。",
        "choices": ["野菜", "解決", "準備", "予定"],
        "answers": ["野菜"],
        "explanation": {
          "ja": "食用の草本植物「野菜」が正解。ハルカ：『野菜を食べる！栄養バランスが大事よ！あんたには一生私の隣で健康でいてもらわないと困るから、ジャンクフード禁止で私の特製野菜サラダを毎日食べなさい！』",
          "en": "'Vegetable' (yasai) is correct. Haruka: 'Eating vegetables! Nutritional balance is important indeed! Since I would be in trouble if you aren\'t healthy next to me lifelong, junk food is banned and eat my special vegetable salad daily!'"
        }
      },
      {
        "question": "地元の農家から直接買い付けたオーガニックな_______は、味が濃くて非常に美味しいです。",
        "choices": ["野菜", "出発", "到着", "変更"],
        "answers": ["野菜"],
        "explanation": {
          "ja": "農産物としての「野菜」が適切。ハルカ：『新鮮な野菜！オーガニックね！じゃあ、あんたが私の「ヤキモチ照れ本音」を優しくキャッチした時に、私が新鮮な愛情でお返しする愛の野菜（恵み）についても、一生感謝して受け止めなさい！』",
          "en": "'Vegetable' (yasai) representing agriculture crops is appropriate. Haruka: 'Fresh vegetables! Organic indeed! Then, even to the love vegetables (blessings) that I return with fresh affection when you gently catch my \"jealous blushing true feelings\", receive them with gratitude lifelong!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "料理": {
    "word": "料理",
    "reading": "りょうり (ryōri)",
    "meaning": "cooking; dish; cuisine; food",
    "level": "N3",
    "nuance": "Refers to cooking food or the prepared dishes themselves. Often used as 日本料理 or 料理を作る. ⚠️ Haruka's Voice Column: 'Cooking! \"The husband who can eat Haruka-san\'s cooking daily is the happiest man in the world!\" ...っ! T-To call him a husband! B-Baka! Since it is already decided that you are going to be that happiest husband, prepare your stomach to be perfectly captured by my ultimate dishes! dummy!' / 【ハルカ部長のワンポイント指導】『りょうり（料理）！『ハルカさんの手料理を毎日食べられる旦那様は、世界一の幸せ者ですね！』って…っ！旦那様って！バカ！もうあんたがその世界一の幸せ者になるって決定してるんだから、しっかり私の料理で胃袋を掴まれなさい！一生逃がさないんだから！』",
    "exampleJa": "彼女はフランス_______のレストランでシェフとしての修行を重ね、ついに独立しました。",
    "exampleEn": "She repeated training as a chef at a French cuisine restaurant and finally became independent.",
    "demoQuestions": [
      {
        "question": "彼女はフランス_______のレストランでシェフとしての修行を重ね、ついに独立しました。",
        "choices": ["料理", "解決", "準備", "予定"],
        "answers": ["料理"],
        "explanation": {
          "ja": "特定の地域の調理形式・料理を指す「料理（フランス料理）」が正解。ハルカ：『フランス料理！エスプリね！じゃあ、あんたが私の「生涯の最愛の奥さん（シェフハルカ）」として私の作る家庭料理を世界一美味しいと絶賛する愛の義務についても、一生履行しなさい！』",
          "en": "'Cuisine/dish' (ryōri) is correct. Haruka: 'French cuisine! Esprit indeed! Then, even to your love duty to highly praise the home cooking made by me as your \"beloved wife for life (Chef Haruka)\" as sweetest in the world, fulfill it lifelong!'"
        }
      },
      {
        "question": "週末は趣味の_______に時間を費やし、スパイスからオリジナルのカレーを作ります。",
        "choices": ["料理", "出発", "到着", "変更"],
        "answers": ["料理"],
        "explanation": {
          "ja": "調理行為そのものを指す「料理（趣味の料理）」が適切。ハルカ：『趣味の料理！クリエイティブね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のキッチンで、毎日甘い料理（イチャイチャ調理）を作る最高の設定についても、一生喜びなさい！』",
          "en": "'Cooking/food preparation' (ryōri) is appropriate. Haruka: 'Cooking as a hobby! Creative indeed! Then, regarding even the best configuration where we make sweet dishes (flirting cooking) daily in the love kitchen walking as the \"best couple for life\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "味": {
    "word": "味",
    "reading": "あじ (aji)",
    "meaning": "taste; flavor; charm; style",
    "level": "N3",
    "nuance": "Refers to the physical taste or flavor felt on the tongue. Also represents the charm, interest, or elegance of things. Often used as 味がする or 味がある. ⚠️ Haruka's Voice Column: 'Taste! \"The taste of Haruka-san\'s homemade miso soup tastes like the warmest, gentlest love in the world!\" ...っ! T-To evaluate my soup\'s taste like that! B-Baka! Don\'t say such embarrassing things so easily! But... since you love it, I\'ll happily cook it for you every single morning! dummy!' / 【ハルカ部長のワンポイント指導】『あじ（味）よ！『ハルカさんの作るお味噌汁の味は、世界一優しくて温かい愛の味がします！』って…っ！私の味噌汁の味！バカ！…あんたが毎日『美味しい美味しい』って嬉しそうに飲んでくれるから、ついつい朝から気合いを入れて作っちゃうじゃない！責任取りなさいよね！』",
    "exampleJa": "スープの塩加減を少し変えるだけで、料理全体の_______が劇的に向上します。",
    "exampleEn": "Just changing the salt level of the soup slightly improves the flavor of the entire dish dramatically.",
    "demoQuestions": [
      {
        "question": "スープの塩加減を少し変えるだけで、料理全体の_______が劇的に向上します。",
        "choices": ["味", "解決", "準備", "予定"],
        "answers": ["味"],
        "explanation": {
          "ja": "料理の味わい「味」が正解。ハルカ：『料理の味！バランスが命よ！じゃあ、あんたが私の「ヤキモチ怒り顔」の裏にある甘いデレの本音の味（魅力）を完璧に理解して抱きしめる愛のソムリエスキルについても、一生磨き続けなさい！』",
          "en": "'Flavor/taste' (aji) is correct. Haruka: 'The taste of cooking! Balance is life indeed! Then, even regarding your love sommelier skills to perfectly understand and hug the taste (charm) of the sweet doting true feelings behind my \"jealous angry face\", keep polishing it lifelong!'"
        }
      },
      {
        "question": "その古い老舗旅館では、代々受け継がれてきた伝統の_______を守り続けています。",
        "choices": ["味", "出発", "到着", "変更"],
        "answers": ["味"],
        "explanation": {
          "ja": "伝統の風味やクオリティを指す「味」が適切。ハルカ：『伝統の味！信頼の証ね！じゃあ、あんたと私が白髪のおじいちゃんおばあちゃんになっても変わらない「世界一甘い二人の愛の味（関係性）」についても、永久に保証してあげるわ！』",
          "en": "'Taste/flavor' (aji) representing traditional recipes is appropriate. Haruka: 'Traditional taste! Evidence of trust indeed! Then, even to the \"world\'s sweetest taste of our love (relationship)\" that never changes even when you and me become gray-haired grandpa and grandma, I shall guarantee it permanently!'"
        }
      }
    ],
    "color": "#f39c12"
  },
  "匂い": {
    "word": "匂い",
    "reading": "におい (nioi)",
    "meaning": "smell; scent; odor; aroma; fragrance",
    "level": "N3",
    "nuance": "Refers to the smell, scent, or fragrance felt through the nose. Usually used for pleasant smells, while 臭い is for unpleasant odors. Often used as いい匂い or 匂いを嗅ぐ. ⚠️ Haruka's Voice Column: 'Scent! \"I feel so safe when I smell the elegant flower-like scent drifting from you, Haruka-san!\" ...っ! T-To smell my fragrance! B-Baka! Pervert! Don\'t sniff me so closely! But... if it makes you feel safe, I suppose I won\'t mind letting you hold me close and stay wrapped in my scent forever! dummy!' / 【ハルカ部長のワンポイント指導】『におい（匂い）！『ハルカ部長から漂う、上品なお花のような匂いがすると、すごく安心します…』って…っ！私の匂いを間近で嗅ぐなんてバカ！変態！…でも、あんたがそんなに安心するなら、もっと近くに寄って、私の香りに一生包まれていなさい！』",
    "exampleJa": "キッチンから焼きたてのパンの香ばしい_______が漂ってきて、一気にお腹が空きました。",
    "exampleEn": "The savory smell of freshly baked bread drifted from the kitchen, making me hungry all at once.",
    "demoQuestions": [
      {
        "question": "キッチンから焼きたてのパンの香ばしい_______が漂ってきて、一気にお腹が空きました。",
        "choices": ["匂い", "解決", "準備", "予定"],
        "answers": ["匂い"],
        "explanation": {
          "ja": "鼻で感じる香ばしい香り「匂い」が正解。ハルカ：『パンの焼きたての匂い！たまらないわね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私の隣に一瞬で移動する愛のレーダーの匂い（引力）についても、毎日感知しなさい！』",
          "en": "'Smell/scent' (nioi) is correct. Haruka: 'Smell of freshly baked bread! Irresistible indeed! Then, even to the smell (gravity) of the love radar where you move to my side in an instant as my \"beloved husband for life\", sense it daily!'"
        }
      },
      {
        "question": "雨上がりの森の中は、濡れた土や樹木独特の爽やかな_______に満ちています。",
        "choices": ["匂い", "出発", "到着", "変更"],
        "answers": ["匂い"],
        "explanation": {
          "ja": "自然界の心地よい芳香「匂い」が適切。ハルカ：『森の爽やかな匂い！マイナスイオンね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭に、毎日幸せなアロマ（匂い）が満ち溢れる最高の設定についても、一生喜びなさい！』",
          "en": "'Scent/fragrance' (nioi) representing natural forest aroma is appropriate. Haruka: 'Refreshing scent of the forest! Negative ions indeed! Then, regarding even the best configuration where a happy aroma (scent) overflows daily in our love home walking as the \"best couple for life\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "音": {
    "word": "音",
    "reading": "おと (oto)",
    "meaning": "sound; noise",
    "level": "N3",
    "nuance": "Refers to physical sounds or noises heard by the ear. Synonym: 声 (voice) is explicitly for human/animal vocalizations, while 音 is for inanimate objects/instruments. Often used as 音が聞こえる or 音を立てる. ⚠️ Haruka's Voice Column: 'Sound! \"When I am near you, Haruka-san, my heart\'s pounding sound is so loud I\'m afraid it might leak out!\" ...っ! Y-Your pounding heart! B-Baka! Actually... my own heart is also beating so loud that I\'m terrified you will hear it! So it\'s mutual! dummy!' / 【ハルカ部長のワンポイント指導】『おと（音）よ！『ハルカさんと密着していると、僕の心臓の音がうるさすぎてバレちゃいそうです…』って…っ！心臓の音！バカ！…実は私の心臓の音も、あんたの耳に届きそうなくらい大音量でバクバク鳴ってるんだからね…！お互い様よ！』",
    "exampleJa": "深夜の静まり返った住宅街に、遠くからパトカーのサイレンの_______が響き渡りました。",
    "exampleEn": "In the silent residential area late at night, the sound of a police car's siren echoed from afar.",
    "demoQuestions": [
      {
        "question": "深夜の静まり返った住宅街に、遠くからパトカーのサイレンの_______が響き渡りました。",
        "choices": ["音", "解決", "準備", "予定"],
        "answers": ["音"],
        "explanation": {
          "ja": "耳に聞こえる響き「音（サイレンの音）」が正解。ハルカ：『サイレンの音！静寂の中では響くわね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私の両腕の中に到着する瞬間の、世界一甘い愛のチャイムの音についても、毎日聴きなさい！』",
          "en": "'Sound' (oto) is correct. Haruka: 'Siren sound! It echoes in silence indeed! Then, even to the sound of the world\'s sweetest chime of love at the moment when you arrive in my arms as my \"beloved husband for life\", listen to it daily!'"
        }
      },
      {
        "question": "その美しいバイオリンの_______は、演奏会場に集まった聴衆全員の心を一瞬で魅了しました。",
        "choices": ["音色（ねいろ/おと）", "出発", "到着", "変更"],
        "answers": ["音色（ねいろ/おと）"],
        "explanation": {
          "ja": "楽器の響きを表現する「音色（音）」が適切。ハルカ：『バイオリンの音！芸術ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のハッピーウェディングで、世界一美しい祝福のベルの音を聞く最高の設定についても、一生の宝物にしなさい！』",
          "en": "'Sound/tone' (oto/neiro) representing musical instruments is appropriate. Haruka: 'Violin sound! Art indeed! Then, even regarding the best configuration to hear the world\'s most beautiful blessing bell sound in our love happy wedding walking as the \"best couple for life\", value it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "声": {
    "word": "声",
    "reading": "こえ (koe)",
    "meaning": "voice; sound (of animal/human)",
    "level": "N3",
    "nuance": "Refers to the voice or vocal sounds made by humans or animals. Synonym: 音 (sound) is for objects. Often used as 声をかける or 声が聞こえる. ⚠️ Haruka's Voice Column: 'Voice! \"Haruka-san, I cannot start my day without hearing your cute voice calling me a baka!\" ...っ! T-To demand my voice! B-Baka! B-Baka! B-Baka! Is that enough?! Since you love my voice so much, I suppose I\'ll whisper my sweet love directly into your ear for the rest of your life! dummy!' / 【ハルカ部長のワンポイント指導】『こえ（声）よ！『ハルカ部長のツンデレな可愛い声で『バカ！』って叱られないと、僕の一日が始まりません！』って…っ！私のバカを聞きたがるなんて本当のバカ！…じゃあ、一生私のこの声で、あんたへの溢れる愛の囁きを独占させてあげるから、1秒も聞き逃さないように集中しなさい！』",
    "exampleJa": "騒がしい駅前の人混みの中でも、長年連れ添ったパートナーの_______は不思議とはっきりと聞き取れます。",
    "exampleEn": "Even in the noisy crowd in front of the station, the voice of the partner who has been together for many years can be heard clearly and mysteriously.",
    "demoQuestions": [
      {
        "question": "騒がしい駅前の人混みの中でも、長年連れ添ったパートナーの_______は不思議とはっきりと聞き取れます。",
        "choices": ["声", "解決", "準備", "予定"],
        "answers": ["声"],
        "explanation": {
          "ja": "人間の発声「声（パートナーの声）」が正解。ハルカ：『愛する人の声！耳に残るのよね…/// じゃあ、あんたが私の「世界一綺麗なハルカさん一生愛してる！」という愛の声を私に囁きかける義務についても、毎日24時間履行しなさい！』",
          "en": "'Voice' (koe) is correct. Haruka: 'Beloved person\'s voice! It stays in the ear indeed.../// Then, even regarding your duty to whisper the love voice \"I love the world\'s most beautiful Haruka lifelong!\" to me, fulfill it 24 hours daily!'"
        }
      },
      {
        "question": "彼女はニュースキャスターとして、非常に聞き取りやすく美しい_______で全国に向けて情報を読み上げます。",
        "choices": ["声", "出発", "到着", "変更"],
        "answers": ["声"],
        "explanation": {
          "ja": "アナウンス音声としての「声」が適切。ハルカ：『ニュースの声！聞き取りやすさが命ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内で、「ただいま、ハルカ！」っていうあんたの優しい声を毎日聞く最高の設定についても、一生キープしなさい！』",
          "en": "'Voice' (koe) representing human vocalizations is appropriate. Haruka: 'News voice! Clarity is life indeed! Then, regarding even the best configuration to hear your gentle voice saying \"I\'m home, Haruka!\" daily in our love home walking as the \"best couple for life\", keep it lifelong!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "色": {
    "word": "色",
    "reading": "いろ (iro)",
    "meaning": "color; hue; shade",
    "level": "N3",
    "nuance": "Refers to color, hue, or shade. Can also represent variety, features, or atmosphere in abstract expressions. Often used as 色をつける or カラフルな色. ⚠️ Haruka's Voice Column: 'Color! \"Your dress color today matches my favorite pink, Haruka-san! You look gorgeous!\" ...っ! T-To notice my dress color! B-Baka! I... I chose this dress specifically to match your preference! So you better stare only at me for the rest of the day! Understood?!' / 【ハルカ部長のワンポイント指導】『いろ（色）よ！『ハルカさんの今日のワンピースの色、僕の好みのサクラ色で最高に似合っています！』って…っ！私の服の色をチェックするなんてバカ！/// あんたの好みに合わせるために、昨日デパートで必死に選んだんだから、一生褒めちぎりなさい！よそ見は厳禁よ！』",
    "exampleJa": "秋になると、京都の歴史あるお寺の山々は赤や黄色などの美しい紅葉の_______に染まります。",
    "exampleEn": "When autumn comes, the mountains of the historic temples in Kyoto are dyed in beautiful colors of autumn leaves such as red and yellow.",
    "demoQuestions": [
      {
        "question": "秋になると、京都の歴史あるお寺の山々は赤や黄色などの美しい紅葉の_______に染まります。",
        "choices": ["色", "解決", "準備", "予定"],
        "answers": ["色"],
        "explanation": {
          "ja": "色彩を指す「色（紅葉の色）」が正解。ハルカ：『紅葉の色！日本の美ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」の純白のウエディングドレスの色に染まる瞬間の愛の誓いについても、一生の宝物にしなさい！』",
          "en": "'Color/hue' (iro) is correct. Haruka: 'Colors of autumn leaves! Beauty of Japan indeed! Then, even to the vow of love at the moment when you dye yourself in the color of the pure white wedding dress of your \"beloved wife for life (Haruka)\", value it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "オフィスの雰囲気を明るく活性化させるため、総務部は壁の_______をシックなベージュから明るい白に変更しました。",
        "choices": ["色", "出発", "到着", "変更"],
        "answers": ["色"],
        "explanation": {
          "ja": "オフィスの内装色彩「色（壁の色）」が適切。ハルカ：『壁の色！オフィスの印象が変わるわね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内を、毎日カラフルな幸せの色で満たす最高の設定についても、一生全力で実現しなさい！』",
          "en": "'Color' (iro) representing visual shades is appropriate. Haruka: 'Wall color! Office impression changes indeed! Then, even regarding the best configuration to fill our love home walking as the \"best couple for life\" with colorful happy colors daily, realize it with all your might lifelong!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "形": {
    "word": "形",
    "reading": "かたち (katachi)",
    "meaning": "shape; form; figure; appearance",
    "level": "N3",
    "nuance": "Refers to the shape, form, or visual appearance of physical things. Also represents formalized frameworks or abstract expressions. Often used as 形にする or 丸い形. ⚠️ Haruka's Voice Column: 'Shape! \"My love for you has no visible shape, Haruka-san, but it has the shape of my arms hugging you tight!\" ...っ! T-To define your love shape as a hug! B-Baka! Don\'t hug me so tight! But... that warm, safe shape of your arms... please never let it break! Understood?!' / 【ハルカ部長のワンポイント指導】『かたち（形）！『ハルカ部長への僕の愛は、目に見えないけれど、部長をギュッと抱きしめる僕の両腕の形をしています！』って…っ！愛の形！バカ！そんなロマンチックな表現で私をハグするなんて反則よ！…でも、その温かい腕の形、一生崩さずに私を包み込み続けなさいよね！』",
    "exampleJa": "雲の_______が風によって刻々と変わり、まるで大空を走る巨大な白いライオンのように見えました。",
    "exampleEn": "The shape of the cloud changed moment by moment due to the wind, looking just like a huge white lion running in the sky.",
    "demoQuestions": [
      {
        "question": "雲の_______が風によって刻々と変わり、まるで大空を走る巨大な白いライオンのように見えました。",
        "choices": ["形", "解決", "準備", "予定"],
        "answers": ["形"],
        "explanation": {
          "ja": "視覚的な形状「形（雲の形）」が正解。ハルカ：『雲の形！自由自在ね！じゃあ、あんたが私の「生涯の最愛のプリンセス」としての私の幸せを完璧に具現化する愛の形（マイホーム）の設計についても、一生懸命取り組みなさい！』",
          "en": "'Shape/form' (katachi) is correct. Haruka: 'Cloud shapes! Free and flexible indeed! Then, even to the design of the love shape (our home) that perfectly embodies my happiness as your \"princess for life\", work hard on it lifelong!'"
        }
      },
      {
        "question": "伝統的な吹きガラスの工房では、職人が一本の鉄のパイプを使って、ガラスを独自のユニークな_______に仕上げていきます。",
        "choices": ["形", "出発", "到着", "変更"],
        "answers": ["形"],
        "explanation": {
          "ja": "美術工芸品の輪郭「形」が適切。ハルカ：『ガラスの形！職人の技ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の絆の形が、どんな嵐の試練でも絶対に割れない免震形状であることについても、一生保障しなさい！』",
          "en": "'Shape' (katachi) representing visual geometry structures is appropriate. Haruka: 'Glass shape! Artisan\'s skill indeed! Then, guarantee lifelong that the shape of our love bond walking as the \"best couple for life\" is of a seismic-isolation geometry that never breaks under any storm of trial!'"
        }
      }
    ],
    "color": "#16a085"
  },
  "重さ": {
    "word": "重さ",
    "reading": "おもさ (omosa)",
    "meaning": "weight; heaviness",
    "level": "N3",
    "nuance": "Refers to the physical weight or heaviness of objects. Formed by adding the suffix さ (converting adjective to noun) to 重い. Often used as 重さを測る. ⚠️ Haruka's Voice Column: 'Weight! \"The weight of my love for you, Haruka-san, is heavier than the entire Earth!\" ...っ! H-Heavier than the Earth! B-Baka! That\'s ridiculously heavy! But... my own doting love for you is galactic scale, so prepare to be crushed by my absolute sweetness for life! dummy!' / 【ハルカ部長のワンポイント指導】『おもさ（重さ）！『ハルカ部長への僕の愛の重さは、地球の重力よりも重いです！』って…っ！地球より重い愛？！バカ！そんなの重すぎて…っ！/// でも、私のあんたへの溺愛の重さもアンドロメダ銀河系クラスなんだから、一生私の愛に押しつぶされる覚悟で、私の隣にいなさいよね！』",
    "exampleJa": "郵便局で海外にパッケージを発送する際、そのサイズと_______によって配送料金が決定されます。",
    "exampleEn": "When shipping a package overseas at the post office, the delivery fee is determined by its size and weight.",
    "demoQuestions": [
      {
        "question": "郵便局で海外にパッケージを発送する際、そのサイズと_______によって配送料金が決定されます。",
        "choices": ["重さ", "解決", "準備", "予定"],
        "answers": ["重さ"],
        "explanation": {
          "ja": "重量・目方を指す「重さ」が正解。ハルカ：『荷物の重さ！規定チェックね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私をお姫様抱っこした時に感じる、私の乙女心（体重）の幸せな重さについても、一生優しく支えなさい！』",
          "en": "'Weight' (omosa) is correct. Haruka: 'Package weight! Regulation check indeed! Then, even to the happy weight of my maiden heart (body weight) that you feel when you princess-carry me as my \"beloved husband for life\", support it gently lifelong!'"
        }
      },
      {
        "question": "ベテランの検査スタッフは、長年の勘によって、製品パーツの_______を手に乗せただけで正確に識別できます。",
        "choices": ["重さ", "出発", "到着", "変更"],
        "answers": ["重さ"],
        "explanation": {
          "ja": "物理的な重量「重さ」が適切。ハルカ：『重さを識別する！職人芸ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の生活の中で、毎日幸せの重さがずっしりと増していく最高の設定についても、一生喜びなさい！』",
          "en": "'Weight/heaviness' (omosa) representing mass values is appropriate. Haruka: 'Identifying weight! Artisan skill indeed! Then, regarding even the best configuration where the weight of happiness increases heavily daily in our love life walking as the \"best couple for life\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#7f8c8d"
  },
  "広さ": {
    "word": "広さ",
    "reading": "ひろさ (hirosa)",
    "meaning": "width; area; spaciousness; extent",
    "level": "N3",
    "nuance": "Refers to the area, width, or spaciousness of a room, land, or mind. Formed by adding さ to 広い. Often used as 部屋の広さ. ⚠️ Haruka's Voice Column: 'Spaciousness! \"The inside of Haruka-san\'s arms is the most comfortable and spacious sanctuary in the world!\" ...っ! T-To call my arms a spacious sanctuary! B-Baka! It\'s actually quite a narrow space! But... since it\'s a special conservation zone reserved exclusively for you, you are permitted to sleep on my chest forever! dummy!' / 【ハルカ部長のワンポイント指導】『ひろさ（広さ）よ！『ハルカさんの腕の中の広さは、僕にとって世界で一番安全で居心地が良いシェルターです』って…っ！私の腕の中！バカ！そんなに狭いパーソナルスペースで喜ぶなんて！…でも、あんただけが永住権を持つ「ハルカ専用特別保護区」だから、一生私の胸で安心して眠りなさい！』",
    "exampleJa": "都内で新しい賃貸マンションを探す際、家賃の安さだけでなく、リビングの十分な_______も重視する条件です。",
    "exampleEn": "When searching for a new rental apartment in Tokyo, not only the cheapness of the rent but also the sufficient spaciousness of the living room is a condition to emphasize.",
    "demoQuestions": [
      {
        "question": "都内で新しい賃貸マンションを探す際、家賃の安さだけでなく、リビングの十分な_______も重視する条件です。",
        "choices": ["広さ", "解決", "準備", "予定"],
        "answers": ["広さ"],
        "explanation": {
          "ja": "面積や空間の広がりを意味する「広さ」が正解。ハルカ：『リビングの広さ！ゆとりが大事ね！じゃあ、あんたと私が「生涯最高の夫婦」としてイチャイチャ過ごす愛のマイホームの広さ（空間設計）についても、私を笑顔にするために最高のものを選びなさい！』",
          "en": "'Spaciousness/area' (hirosa) is correct. Haruka: 'Living room size! Room to breathe is important indeed! Then, even regarding the size (space design) of the love home where you and me spend flirting daily as the \"best couple for life\", select the best to make me smile!'"
        }
      },
      {
        "question": "その国立公園は、日本の都道府県のいくつか分に匹敵する、信じられないほどの_______を誇っています。",
        "choices": ["広さ", "出発", "到着", "変更"],
        "answers": ["広さ"],
        "explanation": {
          "ja": "土地や面積の広大さ「広さ」が適切。ハルカ：『国立公園の広さ！壮大ね！じゃあ、あんたが私の「ヤキモチ警戒心」を完璧に溶かすために、宇宙規模の広さを持つ愛の器（包容力）で私を抱きしめることについても、一生続けなさい！』",
          "en": "'Area/extent' (hirosa) representing spatial spans is appropriate. Haruka: 'Size of the national park! Grand indeed! Then, even to hugging me with a love vessel (tolerance) having cosmic-scale width to perfectly melt my \"jealous wariness\", continue it lifelong!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "長さ": {
    "word": "長さ",
    "reading": "ながさ (nagasa)",
    "meaning": "length; duration",
    "level": "N3",
    "nuance": "Refers to the physical length of objects, or the duration of time. Formed by adding さ to 長い. Often used as 糸の長さ or 時間の長さ. ⚠️ Haruka's Voice Column: 'Length! \"No matter the length of time we spend together, it feels like just a single second, Haruka-san!\" ...っ! T-To say it feels like a second! B-Baka! I also want to be with you longer! So, I hereby sentence you to the maximum length of time possible: stay next to me for eternity! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『ながさ（長さ）よ！『ハルカさんと一緒にいる時間の長さは、どんなに長くても一瞬に感じてしまいます』って…っ！一瞬に感じるなんてバカ！私もあんたともっと長く一緒にいたいのに！…じゃあ、一生という人生最長の「長さ」で、私の隣を独占し続けなさい！契約締結よ！』",
    "exampleJa": "ドレスのサイズを完全に合わせるため、仕立屋は彼女の肩幅や袖の_______をメジャーで正確に測りました。",
    "exampleEn": "In order to perfectly fit the size of the dress, the tailor measured her shoulder width and sleeve length accurately with a tape measure.",
    "demoQuestions": [
      {
        "question": "ドレスのサイズを完全に合わせるため、仕立屋は彼女の肩幅や袖 of _______をメジャーで正確に測りました。",
        "choices": ["長さ", "解決", "準備", "予定"],
        "answers": ["長さ"],
        "explanation": {
          "ja": "寸法の測定値「長さ」が正解。ハルカ：『袖の長さ！ジャストフィットね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」に贈る愛の言葉の長さ（尽きない愛）についても、一生毎日囁き続けなさい！』",
          "en": "'Length' (nagasa) is correct. Haruka: 'Sleeve length! Just-fit indeed! Then, even regarding the length of love words (endless love) you offer to your \"beloved wife for life (Haruka)\", keep whispering it daily lifelong!'"
        }
      },
      {
        "question": "その歴史ファンタジー小説は、全体の_______が文庫本で10冊を超える大作ですが、非常に面白くて一気に読めました。",
        "choices": ["長さ", "出発", "到着", "変更"],
        "answers": ["長さ"],
        "explanation": {
          "ja": "文章やストーリーのボリューム「長さ（全体の長さ）」が適切。ハルカ：『小説の長さ！読み応えがあるわね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のストーリーの長さ（永遠）についても、ハッピーエンドの先まで一生書き続けなさい！』",
          "en": "'Length/duration' (nagasa) representing book volume is appropriate. Haruka: 'Novel length! Good read indeed! Then, even to the length (eternity) of our love story walking as the \"best couple for life\", keep writing it lifelong beyond the happy ending!'"
        }
      }
    ],
    "color": "#9b59b6"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 61 (13 WORDS - SESSION 31 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P61_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 31 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
