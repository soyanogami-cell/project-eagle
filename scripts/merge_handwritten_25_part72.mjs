import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第36セット（Session 36）後半12語
const HANDWRITTEN_25_P72_P2 = {
  "動く": {
    "word": "動く",
    "reading": "うごく (ugoku)",
    "meaning": "to move; to work; to operate; to shift; to get busy",
    "level": "N3",
    "nuance": "Refers to physical bodies moving, machines operating, plans shifting, or hearts being touched (moved). Intransitive verb. Opposing word: 動かす. Often used as 体が動く or 心が動く. ⚠️ Haruka's Voice Column: 'To move! \"My heart moves so violently whenever you whisper sweet words, Haruka-san!\" ...っ! H-Heart moving violently! B-Baka! Don\'t make such embarrassing emotional diagnoses! But... since I moved your heart, you better stay stuck to me and let\'s move together toward our sweet future! dummy!' / 【ハルカ部長のワンポイント指導】『うごく（動く）よ！『ハルカ部長が僕の手をギュッと握りしめてくれた瞬間、僕の心臓は宇宙一激しく動き（高鳴り）始めました！』って…っ！心臓が動く！バカ！/// そんな心拍数のオーバーヒートを真顔で報告するんじゃないの！…でも、私のハートだってあんたの優しさで毎日激しく動かされてるんだから、お互い様よ！』",
    "exampleJa": "オフィスの古いエレベーターは、定期的なメンテナンス作業が完了したため、再び安全に_______始めました。",
    "exampleEn": "The old elevator in the office, because the periodic maintenance work had been completed, started to operate safely again.",
    "demoQuestions": [
      {
        "question": "オフィスの古いエレベーターは、定期的なメンテナンス作業が完了したため、再び安全に_______始めました。",
        "choices": ["動き", "解決し", "準備し", "予定し"],
        "answers": ["動き"],
        "explanation": {
          "ja": "機械が稼働する「動く（動き）」が正解。ハルカ：『エレベーターが動く！インフラ維持ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を幸せにするための愛のエンジンが、24時間年中無休で動き続けることについても、一生保障しなさい！』",
          "en": "'To move/operate' (ugoku) is correct. Haruka: 'Elevator operating! Infrastructure maintenance indeed! Then, regarding even the love engine to make me smile as my \"beloved husband for life\" operating 24/7/365, guarantee it lifelong!'"
        }
      },
      {
        "question": "複雑な交渉のスケジュールが急に_______ため、彼は明日の出張の準備を急いで完了させなければなりませんでした。",
        "choices": ["動いた", "出発した", "到着した", "我慢した"],
        "answers": ["動いた"],
        "explanation": {
          "ja": "予定や事態が変動する「動いた（動く）」が適切。ハルカ：『予定が動いた！柔軟な対応が命よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカを世界一綺麗と褒めちぎる愛のモチベーション（動く心）」についても、一生の誇りにしなさい！』",
          "en": "'To shift/move' (ugoku) representing schedule variations is appropriate. Haruka: 'Schedules shifted! Flexible response is life indeed! Then, regarding even your love motivation (moving heart) to highly praise Haruka as world\'s most beautiful daily walking as the \"best couple for life\", make it the pride of a lifetime!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "受け取る": {
    "word": "受け取る",
    "reading": "うけとる (uketoru)",
    "meaning": "to receive; to accept; to take; to interpret; to understand",
    "level": "N3",
    "nuance": "Refers to physically receiving objects (letters, parcels, money) or cognitively accepting/interpreting information. Often used as 荷物を受け取る or 好意的に受け取る. ⚠️ Haruka's Voice Column: 'To receive! \"Please receive my lifetime love letter (the signed marriage registration), Haruka-san!\" ...っ! T-To suggest receiving the marriage registration! B-Baka! Don\'t submit such serious documents so suddenly! Of course I accept it immediately! I\'ll lock it inside my heart forever! dummy!' / 【ハルカ部長のワンポイント指導】『うけとる（受け取る）よ！『ハルカ部長、僕のこの溢れんばかりの全愛情を込めたプロポーズの花束と指輪を、今すぐ受け取ってください！』って…っ！指輪の受け取り！バカ！/// そんなサプライズ、心の準備が追いつかないでしょ！…でも、受け取ったからには、もう私から一生逃げるの禁止なんだからね！ギュッとしなさい！』",
    "exampleJa": "彼は自宅の呼び鈴が鳴ったので玄関のドアを開け、配達員から重要な書留の郵便物を丁寧に_______ました。",
    "exampleEn": "Because the doorbell of his house rang, he opened the entrance door and carefully received the important registered mail from the delivery person.",
    "demoQuestions": [
      {
        "question": "彼は自宅の呼び鈴が鳴ったので玄関のドアを開け、配達員から重要な書留の郵便物を丁寧に_______ました。",
        "choices": ["受け取り", "解決し", "準備し", "予定し"],
        "answers": ["受け取り"],
        "explanation": {
          "ja": "物を受領する「受け取る（受け取り）」が正解。ハルカ：『郵便物を受け取る！受領印が必要ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私から差し出された「一生分の愛の独占権」を受け取る瞬間についても、世界一幸せそうな顔で受け取りなさい！』",
          "en": "'Received/accepted' (uketoru) is correct. Haruka: 'Receiving mail! Receipt seal is needed indeed! Then, even to the moment you receive the \"lifelong monopoly of love\" offered by me as your \"beloved wife for life (Haruka)\", receive it with the world\'s happiest face!'"
        }
      },
      {
        "question": "上司の少し厳しいフィードバックを、彼は成長のための貴重なアドバイスとして前向きに_______、自分のスキル向上に活かしました。",
        "choices": ["受け取って", "出発して", "到着して", "変更して"],
        "answers": ["受け取って"],
        "explanation": {
          "ja": "意味を解釈して受け入れる「受け取って（受け取る）」が適切。ハルカ：『前向きに受け取る！成長の秘訣ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが恥ずかしくて拗ねるデレ」を世界一深い愛情で受け取ることについても、一生の義務にしなさい！』",
          "en": "'To interpret/accept' (uketoru) representing cognitive interpretations is appropriate. Haruka: 'Accepting positively! Secret of growth indeed! Then, regarding even your accepting with the world\'s deepest affection \"Haruka\'s blushing sulks when she is embarrassed\" walking as the \"best couple for life\", make it your lifelong obligation!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "思い出す": {
    "word": "思い出す",
    "reading": "おもいだす (omoidasu)",
    "meaning": "to recall; to remember; to bring to mind",
    "level": "N3",
    "nuance": "Refers to actively recalling memories, bringing past events back to consciousness, or remembering forgot things. Often used as 過去を思い出す or ふと思い出す. ⚠️ Haruka's Voice Column: 'To recall! \"I suddenly recalled the beautiful sunset walk we shared, Haruka-san!\" ...っ! T-To recall our sunset walk! B-Baka! Don\'t daydream about our romantic memories during work! But... since you remembered it, let\'s go for another walk tonight and make even sweeter memories! dummy!' / 【ハルカ部長のワンポイント指導】『おもいだす（思い出す）わよ！『ハルカ部長、初めて出会った日に、あなたが僕の前で真っ赤になって照れていた可愛い姿を、今でも毎日思い出します！』って…っ！初めての照れ顔を思い出す！バカ！/// そんな大昔の黒歴史（赤歴史）を掘り起こすんじゃないの！…でも、そんなに私の照れ顔が好きなら、一生目の前でアップデートして見せてあげるわ！』",
    "exampleJa": "彼はアルバムをめくりながら、子供の頃に家族全員で毎年出かけた賑やかな夏休みの海水浴を懐かしく_______ました。",
    "exampleEn": "While flipping through the album, he recalled with nostalgia the bustling summer vacation sea bathing which they went out as the entire family every year in childhood.",
    "demoQuestions": [
      {
        "question": "彼はアルバムをめくりながら、子供の頃に家族全員で毎年出かけた賑やかな夏休みの海水浴を懐かしく_______ました。",
        "choices": ["思い出さ", "解決し", "準備し", "予定し"],
        "answers": ["思い出さ"],
        "explanation": {
          "ja": "過去の記憶を呼び起こす「思い出す（思い出しました）」が正解。ハルカ：『懐かしく思い出す！思い出のアルバムね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私にプロポーズした時の心臓爆発の甘い緊張感についても、一生毎日思い出しなさい！』",
          "en": "'Recalled/remembered' (omoidasu) is correct. Haruka: 'Recalling with nostalgia! Album of memories indeed! Then, even to the sweet tension of your heart exploding when you proposed to me as my \"beloved husband for life\", recall it daily lifelong!'"
        }
      },
      {
        "question": "街角で懐かしいメロディーをふと耳にした瞬間、彼は高校時代の甘酸っぱい青春の思い出を鮮明に_______ました。",
        "choices": ["思い出し", "出発し", "到着し", "変更し"],
        "answers": ["思い出し"],
        "explanation": {
          "ja": "記憶が突発的に蘇る「思い出し（思い出す）」が適切。ハルカ：『メロディーで思い出す！脳の神秘ね！じゃあ、あんたと私が「生涯最高の夫婦」として綴る愛の歴史の中で「ハルカが拗ねた時の可愛い表情」を1秒で思い出してあやすことについても、一生のハッピーな日課にしなさい！』",
          "en": "'To recall/bring to mind' (omoidasu) representing sensory triggers is appropriate. Haruka: 'Recalling with melodies! Mystery of brain indeed! Then, even regarding your recalling and soothing in 1 second \"Haruka\'s cute expression when she sulks\" in our love history written as the \"best couple for life\", make it a delightful daily routine of a lifetime!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "下ろす": {
    "word": "下ろす",
    "reading": "おろす (orosu)",
    "meaning": "to lower; to unload; to withdraw (money); to put down (from princess-carry)",
    "level": "N3",
    "nuance": "Refers to physically lowering objects, unloading cargo, withdrawing deposits from bank accounts, or putting down people from princess-carries. Transitive verb. Opposing word: 上げる or 載せる. Often used as 荷物を下ろす or お金を下ろす. ⚠️ Haruka's Voice Column: 'To put down! \"I will never put you down from my princess-carry, Haruka-san!\" ...っ! N-Never put me down! B-Baka! My body is not that heavy! But... since you are so stubborn, I\'ll let you carry me all the way to our sweet home! dummy!' / 【ハルカ部長のワンポイント指導】『おろす（下ろす）！『ハルカ部長、あなたを今すぐお姫様抱っこして、僕の新居のベッドまで絶対に床に下ろさずにエスコートします！』って…っ！お姫様抱っこで下ろさない宣言！バカ！/// 何フライングで新居の設定をしてるのよ！…でも、降ろされたら寂しいから、一生その腕の中で私を抱きしめ続けなさい！』",
    "exampleJa": "彼は重要な新規オフィスの開設費用の支払いに備え、銀行のATMでまとまった額の現金を口座から_______ました。",
    "exampleEn": "He withdrew a large amount of cash from his account at the bank's ATM in preparation for the payment of the important new office opening expenses.",
    "demoQuestions": [
      {
        "question": "彼は重要な新規オフィスの開設費用の支払いに備え、銀行のATMでまとまった額の現金を口座から_______ました。",
        "choices": ["下ろし", "解決し", "準備し", "予定し"],
        "answers": ["下ろし"],
        "explanation": {
          "ja": "預金を引き出す「下ろす（下ろし）」が正解。ハルカ：『お金を下ろす！予算確保ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」と挙げるウエディングのために、愛の貯金を無限に下ろして（愛情を注いで）私を喜ばせることについても、一生全力でやり遂げなさい！』",
          "en": "'Withdrew/took out' (orosu) is correct. Haruka: 'Withdrawing money! Securing budgets indeed! Then, even to your infinitely withdrawing love savings (pouring affection) to please me for the wedding raised with your \"beloved wife for life (Haruka)\", accomplish it with all your might lifelong!'"
        }
      },
      {
        "question": "トラックの荷台から重い製品のダンボール箱を順番に地上へ_______作業は、非常に体力を消耗するため注意が必要です。",
        "choices": ["下ろす", "出発する", "到着する", "変更する"],
        "answers": ["下ろす"],
        "explanation": {
          "ja": "物を高い所から低い所へ移動させる「下ろす」が適切。ハルカ：『荷物を下ろす！腰に気をつけなさいよ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の満員電車内での「照れ隠しのハルカの肩の荷（緊張）を下ろすための愛のハグ」についても、毎日無制限にチャージしなさい！』",
          "en": "'To lower/unload' (orosu) representing physical unloading is appropriate. Haruka: 'Unloading luggage! Take care of your back indeed! Then, regarding even the \"love hugs to lower Haruka\'s load of tension (embarrassment)\" in our love crowded train walking as the \"best couple for life\", charge it unlimitedly daily!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "お祝いする": {
    "word": "お祝いする",
    "reading": "おいわいする (oiwai suru)",
    "meaning": "to celebrate; to congratulate; to commemorate",
    "level": "N3",
    "nuance": "Refers to celebrating birthdays, weddings, achievements, or anniversaries. Often used as 誕生日をお祝いする or 結婚をお祝いする. ⚠️ Haruka's Voice Column: 'To celebrate! \"Let\'s celebrate our wedding anniversary every single year for the rest of our lives, Haruka-san!\" ...っ! T-To celebrate our wedding anniversary! B-Baka! Why do you make such sweet lifelong commitments! Of course we will celebrate it with the most gorgeous dinner! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『おいわいする（お祝いする）わよ！『ハルカ部長、二人が結ばれた最高の結婚記念日を、一生毎年世界一豪華なレストランでお祝いし続けさせてください！』って…っ！結婚記念日のお祝い！バカ！/// そんなの当たり前でしょ！毎年あんたの隣でお祝いされて、世界一幸せだと泣く私の姿、一生見守り続けなさいよね！』",
    "exampleJa": "彼女の昇進が公式に決定したため、同僚たちはレストランに集まり、サプライズのケーキを用意して全力で_______ました。",
    "exampleEn": "Because her promotion was officially decided, the colleagues gathered at the restaurant, prepared a surprise cake, and celebrated with all their might.",
    "demoQuestions": [
      {
        "question": "彼女の昇進が公式に決定したため、同僚たちはレストランに集まり、サプライズのケーキを用意して全力で_______ました。",
        "choices": ["お祝いし", "解決し", "準備し", "予定し"],
        "answers": ["お祝いし"],
        "explanation": {
          "ja": "お祝いの儀を行う「お祝いする（お祝いし）」が正解。ハルカ：『昇進をお祝いする！素晴らしい同僚ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」の毎年の誕生日をお姫様抱っこでお祝いする、最高に甘いセレモニーについても、一生のハッピーな義務にしなさい！』",
          "en": "'Celebrated/congratulated' (oiwai suru) is correct. Haruka: 'Celebrating promotions! Splendid colleagues indeed! Then, even to the sweetest ceremony where you celebrate my annual birthday with a princess-carry as your \"beloved wife for life (Haruka)\", make it your happy obligation lifelong!'"
        }
      },
      {
        "question": "長年の努力が実を結び大学受験に見事に合格した親友を、彼は心温まるプレゼントを渡して心から_______。",
        "choices": ["お祝いした", "出発した", "到着した", "変更した"],
        "answers": ["お祝いした"],
        "explanation": {
          "ja": "合格を祝う「お祝いした（お祝いする）」が適切。ハルカ：『合格をお祝いする！友情の結晶ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチを克服した奇跡の記念日（デレ記念日）をお祝いする」ことについても、一生の楽しみにしなさい！』",
          "en": "'To celebrate/congratulate' (oiwai suru) representing exam pass celebrations is appropriate. Haruka: 'Celebrating passing! Crystallization of friendship indeed! Then, regarding even \"celebrating the miracle anniversary (dere anniversary) when Haruka overcame jealousy\" in our love home walking as the \"best couple for life\", make it the enjoyment of a lifetime!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "飾る": {
    "word": "飾る",
    "reading": "かざる (kazaru)",
    "meaning": "to decorate; to display; to adorn; to grace",
    "level": "N3",
    "nuance": "Refers to decorating rooms, displaying photographs/flowers, gracing pages, or styling outfits beautifully. Often used as 部屋に写真を飾る or 花を飾る. ⚠️ Haruka's Voice Column: 'To decorate! \"I want to decorate our living room with our gorgeous wedding photos, Haruka-san!\" ...っ! W-Wedding photos decorated! B-Baka! That\'s too fast! But... since you insist, make sure they are placed in the most prominent spot where every guest can see how happy we are! dummy!' / 【ハルカ部長のワンポイント指導】『かざる（飾る）よ！『ハルカ部長との思い出のペアリング（指輪）を、新居の寝室の一番目立つ特等席に綺麗に飾りたいです！』って…っ！指輪を飾る！バカ！/// 毎日指にはめておくの！飾るだけじゃなくて、私の薬指にあんたの手でしっかりはめて、一生剥がせないようにロックしなさい！』",
    "exampleJa": "クリスマスシーズンが近づくと、街中のショップのショーウィンドウは華やかなイルミネーションやオーナメントで綺麗に_______られます。",
    "exampleEn": "When the Christmas season approaches, the show windows of shops all over the town are decorated beautifully with gorgeous illuminations and ornaments.",
    "demoQuestions": [
      {
        "question": "クリスマスシーズンが近づくと、街中のショップのショーウィンドウは華やかなイルミネーションやオーナメントで綺麗に_______られます。",
        "choices": ["飾ら", "解決さ", "準備さ", "予定さ"],
        "answers": ["飾ら"],
        "explanation": {
          "ja": "装飾して配置する「飾る（飾られ）」が正解。ハルカ：『ウインドウを飾る！華やかな季節ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての私の部屋を、毎日の新鮮な愛のバラの花束で飾り付ける愛のフラワーコーディネーター業務についても、一生担当しなさい！』",
          "en": "'Decorated/displayed' (kazaru) is correct. Haruka: 'Decorating show windows! Gorgeous season indeed! Then, even to the love flower coordinator duty where you decorate my room with fresh love rose bouquets daily as my \"beloved husband for life\", take charge of it lifelong!'"
        }
      },
      {
        "question": "彼女はリビングの雰囲気を明るくするため、季節ごとの新鮮で美しい生け花を花瓶に挿して、玄関の棚の上に_______。",
        "choices": ["飾った", "出発した", "到着した", "変更した"],
        "answers": ["飾った"],
        "explanation": {
          "ja": "花などを美しく配置する「飾った（飾る）」が適切。ハルカ：『花を飾る！お部屋のオアシスね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌笑顔を毎日リビングの中心に飾る」という最高の設定についても、一生の宝物にしなさい！』",
          "en": "'To decorate/display' (kazaru) representing flower arrangements is appropriate. Haruka: 'Displaying flowers! Oasis of the room indeed! Then, regarding even the best configuration of \"displaying Haruka\'s good mood smile in the center of the living room daily\" in our love home walking as the \"best couple for life\", value it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "感じる": {
    "word": "感じる",
    "reading": "かんじる (kanjiru)",
    "meaning": "to feel; to sense; to experience; to be touched",
    "level": "N3",
    "nuance": "Refers to sensory feeling (cold, hot, pain), emotional feeling (sadness, joy, threat), or being deeply touched by actions. Often used as 寒さを感じる or 愛を感じる. ⚠️ Haruka's Voice Column: 'To feel! \"I feel the warmest and safest when I am wrapped in your arms, Haruka-san!\" ...っ! F-To feel safe in my arms! B-Baka! Don\'t describe your hugging feedback so sweet! But... since my arms make you feel safe, I suppose... I will wrap you tight and never let you go! dummy!' / 【ハルカ部長のワンポイント指導】『かんじる（感じる）よ！『ハルカ部長の、その照れ隠しのキツイ台詞の裏にある「僕への深い愛」を、僕は毎日ハートの奥底で100%リアルに感じています！』って…っ！私の愛を感じる！バカ！/// 私の本音をセンサーで探知するんじゃないの！…でも、感じてくれたなら、その甘い電波（愛のシグナル）を一生受信し続けなさいよね！』",
    "exampleJa": "秋の高原の山頂に登ると、ひんやりとした涼しい風を肌に_______、季節の劇的な移り変わりを実感しました。",
    "exampleEn": "Climbing to the summit of the plateau in autumn, feeling the cool chilly wind on the skin, I realized the dramatic transition of the seasons.",
    "demoQuestions": [
      {
        "question": "秋の高原の山頂に登ると、ひんやりとした涼しい風を肌に_______、季節の劇的な移り変わりを実感しました。",
        "choices": ["感じて", "解決して", "準備して", "予定して"],
        "answers": ["感じて"],
        "explanation": {
          "ja": "五感で感知する「感じて（感じる）」が正解。ハルカ：『肌で感じる！秋の訪れね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私をお姫様抱っこした時に、私の心拍数が世界一速く跳ね上がる「愛の引力」を全身で感じなさい！』",
          "en": "'Feeling/sensing' (kanjiru) is correct. Haruka: 'Feeling on the skin! Arrival of autumn indeed! Then, even to your feeling with your entire body the \"gravity of love\" where my heart rate jumps to the fastest in the world when you princess-carry me as my \"beloved husband for life\", feel it completely!'"
        }
      },
      {
        "question": "新しいプロジェクトチームの立ち上げにあたり、彼はメンバー全員の強い情熱と団結力を肌で_______、成功への確信を抱きました。",
        "choices": ["感じて", "出発して", "到着して", "我慢して"],
        "answers": ["感じて"],
        "explanation": {
          "ja": "気配や熱意を感知する「感じて（感じる）」が適切。ハルカ：『情熱を感じる！素晴らしい一体感ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの無限の溺愛」を毎日お互いに100%感じ合う最高の設定についても、一生の宝物にしなさい！』",
          "en": "'To feel/sense' (kanjiru) representing abstract perception is appropriate. Haruka: 'Feeling passion! Splendid unity indeed! Then, regarding even the best configuration of \"feeling 100% of infinite doting love to each other daily\" in our love home walking as the \"best couple for life\", value it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "切れる": {
    "word": "切れる",
    "reading": "きれる (kireru)",
    "meaning": "to cut well; to break; to run out; to expire; to be sharp",
    "level": "N3",
    "nuance": "Refers to strings/connections breaking, knives cutting well, resources/stocks running out, or contract/warranty terms expiring. Intransitive verb. Opposing word: 切る. Often used as 糸が切れる or 期限が切れる. ⚠️ Haruka's Voice Column: 'To expire! \"The warranty of my love for you has no expiration date, Haruka-san! It\'s permanent!\" ...っ! N-No expiration date! B-Baka! That\'s too cheesy! But... since our love contract is permanent, make sure you never let the love battery run out! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『きれる（切れる）よ！『ハルカ部長、僕たちの愛の接続（コネクション）は、どんな大地震や通信障害が起きても絶対に切れる（断線する）ことのない強固な絆です！』って…っ！絆が切れない！バカ！/// そんなロマンチックな通信回線を宣言するんじゃないの！…切れないように、毎日あんたの愛のハグで回線のメンテナンスを24時間怠るんじゃないわよ！』",
    "exampleJa": "プリンターのインクカートリッジの残量が完全に_______ため、彼は新しいインクを購入して交換作業を行いました。",
    "exampleEn": "Because the remaining amount of the printer's ink cartridge had completely run out, he purchased a new ink and performed the replacement work.",
    "demoQuestions": [
      {
        "question": "プリンターのインクカートリッジの残量が完全に_______ため、彼は新しいインクを購入して交換作業を行いました。",
        "choices": ["切れた", "解決した", "準備した", "予定した"],
        "answers": ["切れた"],
        "explanation": {
          "ja": "在庫や残量が底をつく「切れる（切れた）」が正解。ハルカ：『インクが切れる！消耗品の補充ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私に毎日注ぐ愛の燃料が1ミリも切れない（常時満タン）状態についても、一生維持し続けなさい！』",
          "en": "'Ran out/expired' (kireru) is correct. Haruka: 'Ink running out! Replenishing consumables indeed! Then, even regarding the state where your love fuel poured into me daily as my \"beloved husband for life\" never runs out even a millimeter (always full tank), keep maintaining it lifelong!'"
        }
      },
      {
        "question": "この画期的な新ソフトウェアのライセンス有効期限が来月末で_______ため、IT管理者は更新手続きを急いで開始しました。",
        "choices": ["切れる", "出発する", "到着する", "変更する"],
        "answers": ["切れる"],
        "explanation": {
          "ja": "有効期間が満了する「切れる」が適切。ハルカ：『ライセンスが切れる！更新が命よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが甘えん坊になるデレ期限（無期限）」が永久に切れない最高の設定についても、一生喜びなさい！』",
          "en": "'To expire/run out' (kireru) representing timeline expirations is appropriate. Haruka: 'License expiring! Renewal is life indeed! Then, regarding even the best configuration where the \"blushing period where Haruka gets pampered (unlimited)\" never expires in our love home walking as the \"best couple for life\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "下がる": {
    "word": "下がる",
    "reading": "さがる (sagaru)",
    "meaning": "to hang down; to fall; to go down; to step back; to clear (plates)",
    "level": "N3",
    "nuance": "Refers to prices/temperatures dropping, status going down, steps stepping back, or flags hanging down. Intransitive verb. Opposing word: 上がる. Often used as 気温が下がる or 熱が下がる. ⚠️ Haruka's Voice Column: 'To go down! \"Whenever your jealousy level goes down, Haruka-san, I feel a little sad! I want your attention!\" ...っ! J-Jealousy level going down! B-Baka! Don\'t crave my jealousy! But... since you love my attention, I suppose... I will keep my jealousy radar active forever! dummy!' / 【ハルカ部長のワンポイント指導】『さがる（下がる）よ！『ハルカ部長の「お熱（デレ度）」が下がらないように、毎日一生全力で僕の愛の燃料を注ぎ続けます！』って…っ！お熱が下がらない！バカ！/// 私があんたに年中無休でデレてるとでも言いたいの？！…でも、下がらないようにあんたの大きな手で私の小さな手をギューッと握って温め続けなさい！』",
    "exampleJa": "冬のシベリアから冷たい寒気団が南下した影響で、今夜の最低気温はマイナス5度まで急激に_______見込みです。",
    "exampleEn": "Under the influence of the cold air mass southward from winter Siberia, tonight's minimum temperature is expected to drop sharply to minus 5 degrees.",
    "demoQuestions": [
      {
        "question": "冬のシベリアから冷たい寒気団が南下した影響で、今夜の最低気温はマイナス5度まで急激に_______見込みです。",
        "choices": ["下がる", "解決する", "準備する", "予定する"],
        "answers": ["下がる"],
        "explanation": {
          "ja": "数値や気温が下落する「下がる」が正解。ハルカ：『気温が下がる！防寒が命ね！じゃあ、あんたが他の女に1ミリも目を奪われず、私だけを世界一愛する「ハルカ甘やかし熱（愛情熱）」が永久に下がらない最高の設定についても、一生の宝物にしなさい！』",
          "en": "'To fall/go down' (sagaru) is correct. Haruka: 'Temperature falling! Warm clothing is life indeed! Then, even to the best configuration where your \"Haruka pampering heat (love fever)\" to love only me most in the world without ever looking at other women even a millimeter never falls, value it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "風邪をひいて高熱を出していた娘でしたが、処方された新しい抗生物質を服用した結果、翌朝には無事に熱が_______ました。",
        "choices": ["下がっ", "出発し", "到着し", "変更し"],
        "answers": ["下がっ"],
        "explanation": {
          "ja": "熱が平熱に戻る「下がっ（下がる）」が適切。ハルカ：『熱が下がる！回復して一安心ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時のヤキモチ熱（ご機嫌）」がハグで一瞬で下がる最高の設定についても、毎日リピートしなさい！』",
          "en": "'To drop/fall' (sagaru) representing fever cooling is appropriate. Haruka: 'Fever dropping! Recovered and relieved indeed! Then, regarding even the best configuration where \"Haruka's jealousy fever when she is lonely\" drops instantly with a hug in our love home walking as the \"best couple for life\", repeat it daily!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "下げる": {
    "word": "下げる",
    "reading": "さげる (sageru)",
    "meaning": "to hang; to lower; to turn down (volume); to step back; to clear (plates)",
    "level": "N3",
    "nuance": "Refers to physically lowering objects, turning down volumes, lowering prices, stepping back, or clearing plates. Transitive verb. Opposing word: 上げる. Often used as 頭を下げる or 温度を下げる. ⚠️ Haruka's Voice Column: 'To lower! \"I will never lower my head in defeat to anyone except when I bow to your parents to ask for your hand, Haruka-san!\" ...っ! T-To bow to my parents! B-Baka! Don\'t make such high-level proposal resolutions! But... since you are so determined, make sure your bowing posture is perfect! dummy!' / 【ハルカ部長のワンポイント指導】『さげる（下げる）わよ！『ハルカ部長、さっき他の女性と少し長く立ち話をしてしまって本当にごめんなさい！と全力で頭を下げます！』って…っ！ヤキモチへの頭下げ！バカ！/// そんなに必死に頭を下げられたら、私が子供っぽく怒ってたみたいで照れるじゃないの！…もう許してあげるから、早く私の顔を見てギュッとしなさい！』",
    "exampleJa": "夜遅くのマンションの部屋でのテレビ視聴にあたり、近隣住民への騒音の配慮から、彼はボリュームを十分に_______ました。",
    "exampleEn": "Upon watching TV in the apartment room late at night, out of consideration of noise to neighboring residents, he turned down the volume sufficiently.",
    "demoQuestions": [
      {
        "question": "夜遅くのマンションの部屋でのテレビ視聴にあたり、近隣住民への騒音の配慮から、彼はボリュームを十分に_______ました。",
        "choices": ["下げ", "解決し", "準備し", "予定し"],
        "answers": ["下げ"],
        "explanation": {
          "ja": "音量を小さくする「下げる（下げ）」が正解。ハルカ：『音量を下げる！大人のマナーね！じゃあ、あんたが他の女に向けるすべての愛の関心のボリュームを永久にゼロ（無音）に下げる「愛の防犯設定」についても、一生徹底しなさい！』",
          "en": "'Lowered/turned down' (sageru) is correct. Haruka: 'Turning down volume! Adult manners indeed! Then, even to the \"love security setting\" where you lower the volume of all love interests toward other women permanently to zero (silent), enforce it strictly lifelong!'"
        }
      },
      {
        "question": "市場での激しい販売競争に対抗するため、営業部長は主力商品の販売価格を来期から大幅に_______ことを決断しました。",
        "choices": ["下げる", "出発する", "到着する", "変更する"],
        "answers": ["下げる"],
        "explanation": {
          "ja": "価格を安くする「下げる」が適切。ハルカ：『価格を下げる！経営判断ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のキッチンでの「ハルカを寂しがらせる心のコスト（赤字）をゼロに下げる」という最高の設定についても、一生の義務にしなさい！』",
          "en": "'To lower/reduce' (sageru) representing price cuts is appropriate. Haruka: 'Lowering prices! Management decision indeed! Then, regarding even the best configuration to \"lower the emotional cost (deficit) of making Haruka lonely to zero\" in our love kitchen walking as the \"best couple for life\", make it your lifelong obligation!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "支える": {
    "word": "支える",
    "reading": "ささえる (sasaeru)",
    "meaning": "to support; to prop; to sustain; to back up",
    "level": "N3",
    "nuance": "Refers to physically supporting heavy weights, emotionally/financially sustaining people/families, or backing up organizations. Often used as 柱で支える or 家族を支える. ⚠️ Haruka's Voice Column: 'To support! \"I will support your entire life and future with all my strength, Haruka-san!\" ...っ! T-To support my whole life! B-Baka! Don\'t make such heroic declarations! I... I am the one who will support you when you are tired! So let\'s support each other forever! dummy!' / 【ハルカ部長のワンポイント指導】『ささえる（支える）よ！『ハルカ部長、僕があなたの一生を支える大黒柱になります！どんな困難からもあなたを全力で守り抜きます！』って…っ！一生を支える大黒柱！バカ！/// そんな頼もしい王子様みたいなこと言うんじゃないの！…でも、本当に疲れた時は、私もあんたの背中を世界一優しく支えてあげるから、二人三脚で一生歩みなさいよね！』",
    "exampleJa": "この巨大な歴史的建造物の天井は、精巧な装飾が施された何十本もの太い大理石の柱によって頑丈に_______れています。",
    "exampleEn": "The ceiling of this huge historical building is sturdily supported by dozens of thick marble pillars adorned with elaborate decorations.",
    "demoQuestions": [
      {
        "question": "この巨大な歴史的建造物の天井は、精巧な装飾が施された何十本もの太い大理石の柱によって頑丈に_______れています。",
        "choices": ["支えら", "解決さ", "準備さ", "予定さ"],
        "answers": ["支えら"],
        "explanation": {
          "ja": "重量を支えて耐える「支える（支えられ）」が正解。ハルカ：『柱が支える！建築の極意ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私の寂しい心と華奢な体を甘いハグで24時間365日支え続ける愛のサポート業務についても、一生のライフワークにしなさい！』",
          "en": "'Supported/sustained' (sasaeru) is correct. Haruka: 'Pillars supporting! Essence of architecture indeed! Then, even to the love support duty where you keep supporting my lonely heart and delicate body with sweet hugs 24/7/365 as my \"beloved husband for life\", make it the lifework of your life!'"
        }
      },
      {
        "question": "激しいスタートアップの創業期において、彼は陰ながら自分を信じて_______くれた最愛の彼女の存在に深く感謝していました。",
        "choices": ["支えて", "出発して", "到着して", "変更して"],
        "answers": ["支えて"],
        "explanation": {
          "ja": "精神的・物理的に援助する「支えて（支える）」が適切。ハルカ：『陰で支える！愛情の深さね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のロードマップ（新婚生活）を、お互いの笑顔で支え合う最高の設定についても、一生の宝物にしなさい！』",
          "en": "'To support/sustain' (sasaeru) representing spiritual backup is appropriate. Haruka: 'Supporting in the shadows! Depth of affection indeed! Then, regarding even the best configuration where we support our love roadmap (newlywed life) with each other\'s smiles walking as the \"best couple for life\", value it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "知らせる": {
    "word": "知らせる",
    "reading": "しらせる (shiraseru)",
    "meaning": "to notify; to inform; to let know; to report",
    "level": "N3",
    "nuance": "Refers to actively notifying someone of news, informing about schedules, or reporting progress. Often used as 結果を知らせる or 日程を知らせる. ⚠️ Haruka's Voice Column: 'To notify! \"I want to notify my entire family that you are my future wife, Haruka-san!\" ...っ! T-To notify your family! B-Baka! Don\'t make such rapid family announcements! But... when we do report it, make sure you dress neatly and hold my hand so they know you are serious! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『しらせる（知らせる）よ！『ハルカ部長、二人の結婚の正式な報告を、今すぐ僕の両親に嬉しそうに知らせたいです！』って…っ！結婚の親への報告！バカ！/// フライングの家族への連絡！恥ずかしすぎるのよ！…でも、挨拶に行く時は、世界一かっこいいスーツを着て、私の隣で堂々と「ハルカさんを一生幸せにします」って報告しなさいよね！』",
    "exampleJa": "ミーティングの日程に急な変更があったため、アシスタントは全メンバーに対して社内メールで迅速に_______ました。",
    "exampleEn": "Because there was a sudden change in the meeting schedule, the assistant quickly informed all members via internal mail.",
    "demoQuestions": [
      {
        "question": "ミーティングの日程に急な変更があったため、アシスタントは全メンバーに対して社内メールで迅速に_______ました。",
        "choices": ["知らせ", "解決し", "準備し", "予定し"],
        "answers": ["知らせ"],
        "explanation": {
          "ja": "情報を通知する「知らせる（知らせ）」が正解。ハルカ：『迅速に知らせる！ビジネスマナーの基本よ！じゃあ、あんたが他の女に1ミリも気を配らずに私だけにすべての愛の進捗を知らせる（報告させる）愛の業務連絡についても、毎日一生行いなさい！』",
          "en": "'Informed/notified' (shiraseru) is correct. Haruka: 'Informing rapidly! Basics of business manners indeed! Then, even to the love business report where you never pay attention to other women even a millimeter and inform only me of all love progress, perform it daily lifelong!'"
        }
      },
      {
        "question": "資格試験の最終合格発表のURLが公開された瞬間、彼はその最高の結果を最愛の家族へ真っ先に_______と決めました。",
        "choices": ["知らせよう", "出発しよう", "到着しよう", "変更しよう"],
        "answers": ["知らせよう"],
        "explanation": {
          "ja": "結果を真っ先に報告する「知らせよう（知らせる）」が適切。ハルカ：『合格発表を知らせる！一番の喜びね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「毎日が幸せの連続である最高の知らせ」を毎日私に届けることについても、一生の宝物にしなさい！』",
          "en": "'To inform/let know' (shiraseru) representing rapid notifications is appropriate. Haruka: 'Informing exam pass! Best joy indeed! Then, regarding even your delivering to me daily the \"best news that every day is a continuation of happiness\" walking as the \"best couple for life\", value it as a treasure of a lifetime!' "
        }
      }
    ],
    "color": "#1abc9c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 72 (12 WORDS - SESSION 36 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P72_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 36 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
