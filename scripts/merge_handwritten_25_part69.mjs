import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第35セット（Session 35）前半13語
const HANDWRITTEN_25_P69_P1 = {
  "過ごす": {
    "word": "過ごす",
    "reading": "すごす (sugosu)",
    "meaning": "to spend (time); to pass (time)",
    "level": "N3",
    "nuance": "Refers to spending a specific period of time or passing time under certain conditions. Often used as 時間を過ごす or 週末を過ごす. ⚠️ Haruka's Voice Column: 'To spend time! \"I want to spend every single second of my life together with you, Haruka-san!\" ...っ! T-To spend all your life with me! B-Baka! Don\'t make such a sudden lifelong binding contract! But... since I also hate spending even a single second without you, hold my hand tightly and don\'t let go! dummy!' / 【ハルカ部長のワンポイント指導】『すごす（過ごす）よ！『ハルカ部長、僕のこれからの人生のすべての時間を、あなたの隣で一緒に過ごしたいです！』って…っ！一生を共に過ごす！バカ！/// そんな重大な人生契約のフライングをするなんて！…でも、私もあんたのいない退屈な時間なんて1秒も過ごしたくないんだから、私の手を一生離さずに握りしめていなさい！』",
    "exampleJa": "彼は週末の余暇を大好きな本を読んだり、最愛の彼女と甘い時間を_______してリフレッシュしています。",
    "exampleEn": "He refreshes himself by reading his favorite books or spending sweet time with his beloved girlfriend during weekend leisure.",
    "demoQuestions": [
      {
        "question": "彼は週末の余暇を大好きな本を読んだり、最愛の彼女と甘い時間を_______してリフレッシュしています。",
        "choices": ["過ごす", "解決する", "準備する", "予定する"],
        "answers": ["過ごす"],
        "explanation": {
          "ja": "時間を消費して生きる「過ごす（過ごして）」が正解。ハルカ：『最愛の彼女と過ごす時間！当然私との時間よね！じゃあ、あんたが一生の毎分毎秒を私の溺愛で埋め尽くして過ごす愛の特別スケジュールについても、今すぐ受け入れなさい！』",
          "en": "'To spend time' (sugosu) is correct. Haruka: 'Time spent with your beloved girlfriend! Of course that means time with me! Then, even regarding that special love schedule where you spend every minute and second of your lifetime filled with my doting love, accept it right now!'"
        }
      },
      {
        "question": "南の島のリゾートで優雅な休暇を_______ために、彼は数ヶ月前から一生懸命に仕事を終わらせて有給休暇を取得しました。",
        "choices": ["過ごす", "出発する", "到着する", "変更する"],
        "answers": ["過ごす"],
        "explanation": {
          "ja": "休暇を過ごす「過ごす」が適切。ハルカ：『リゾートで休暇を過ごす！羨ましいわね！じゃあ、あんたと私が「生涯最高の夫婦」として愛のハネムーンを過ごすための、世界一甘いトラベルプランについても、一生かけて実現しなさい！』",
          "en": "'To spend/pass' (sugosu) representing holiday stays is appropriate. Haruka: 'Spending vacation at a resort! Enviable indeed! Then, regarding even the sweetest travel plan in the world to spend our love honeymoon as the \"best couple for life\", realize it over a lifetime!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "預ける": {
    "word": "預ける",
    "reading": "あずける (azukeru)",
    "meaning": "to deposit; to leave with; to entrust",
    "level": "N3",
    "nuance": "Refers to giving money, objects, or responsibility to someone to look after or keep safely. Transitive verb. Opposing word: 預かる. Often used as 荷物を預ける or 銀行にお金を預ける. ⚠️ Haruka's Voice Column: 'To deposit! \"Haruka-san, I am depositing my entire future and heart into your hands!\" ...っ! T-To deposit your heart! B-Baka! Don\'t say such heavy, sweet things! But... since I am the ultimate reliable banker of your life, I will lock your heart inside my chest and protect it forever! dummy!' / 【ハルカ部長のワンポイント指導】『あずける（預ける）よ！『ハルカ部長、僕のすべての将来と、燃えるようなこのハートを、あなたの両手に直接預けます！』って…っ！ハートの預け入れ！バカ！/// そんな重くて甘いものをさらっと託すんじゃないの！…でも、私の愛の金庫は宇宙一強固なんだから、あんたのハートを一生厳重に保管してあげるわ！』",
    "exampleJa": "出張に向かう前に、彼は重いスーツケースを駅のロッカーやホテルのフロントに一時的に_______。",
    "exampleEn": "Before heading out for the business trip, he temporarily left his heavy suitcase at the station locker or hotel front desk.",
    "demoQuestions": [
      {
        "question": "出張に向かう前に、彼は重いスーツケースを駅のロッカーやホテルのフロントに一時的に_______。",
        "choices": ["預けた", "解決した", "準備した", "予定した"],
        "answers": ["預けた"],
        "explanation": {
          "ja": "保管を依頼して引き渡す「預けた（預ける）」が正解。ハルカ：『荷物を預ける！スマートね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」に自分の人生の主導権を全部預けるという、一生ものの愛の契約についても、今すぐハンコを押しなさい！』",
          "en": "'Deposited/left with' (azukeru) is correct. Haruka: 'Leaving luggage! Smart indeed! Then, even to the lifelong love contract where you deposit the entire initiative of your life to your \"beloved wife for life (Haruka)\", stamp your seal right now!'"
        }
      },
      {
        "question": "大切な愛犬を信頼できるペットホテルに_______、彼は数日間の出張業務を全力でこなし、無事に帰宅しました。",
        "choices": ["預けて", "出発して", "到着して", "変更して"],
        "answers": ["預けて"],
        "explanation": {
          "ja": "世話を頼んで託す「預けて（預ける）」が適切。ハルカ：『ペットを預ける！信頼が一番ね！じゃあ、あんたが他のどんな女にもハートの片鱗すら預けず、私だけに100%全財産（全愛情）を預ける愛の防犯設定についても、一生徹底しなさい！』",
          "en": "'To deposit/entrust' (azukeru) representing pet boarding is appropriate. Haruka: 'Entrusting pets! Trust is number one indeed! Then, even regarding the love security setting where you never entrust even a fragment of your heart to any other women and deposit 100% of your total assets (total affection) only to me, enforce it strictly lifelong!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "預かる": {
    "word": "預かる",
    "reading": "あずかる (azukaru)",
    "meaning": "to keep; to take care of; to receive on deposit; to be entrusted with",
    "level": "N3",
    "nuance": "Refers to receiving objects, money, or responsibilities from someone and keeping or looking after them. Intransitive-like transitive verb. Opposing word: 預ける. Often used as お荷物をお預かりします or 鍵を預かる. ⚠️ Haruka's Voice Column: 'To take care of! \"Haruka-san, please take care of my house keys and my life!\" ...っ! M-My house keys! B-Baka! Don\'t make such domestic declarations! But... since I am holding your keys, I suppose I\'ll have to wait at home to welcome you back every single day! dummy!' / 【ハルカ部長のワンポイント指導】『あずかる（預かる）よ！『ハルカ部長、僕の部屋の鍵と、これからの人生を丸ごと預かって、僕の専属の奥様になってください！』って…っ！部屋の鍵と人生の預かり！バカ！/// そんなプロポーズみたいなこと！…でも、預かったからには、毎日あんたが「ただいま」って帰ってくるのを、世界一可愛いエプロン姿で待っていてあげるから、覚悟しなさい！』",
    "exampleJa": "ホテルの優秀なスタッフは、チェックイン前の客の重い手荷物をフロントで快く_______。",
    "exampleEn": "The excellent hotel staff cheerfully took care of the heavy hand luggage of the guests before check-in at the front desk.",
    "demoQuestions": [
      {
        "question": "ホテルの優秀なスタッフは、チェックイン前の客の重い手荷物をフロントで快く_______。",
        "choices": ["預かった", "解決した", "準備した", "予定した"],
        "answers": ["預かった"],
        "explanation": {
          "ja": "預かって保管する「預かった（預かる）」が正解。ハルカ：『手荷物を預かる！おもてなしね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての私から預かった「世界一傷つきやすくて甘えん坊なハルカの心」についても、一生傷つけずに全力で抱きしめ続けなさい！』",
          "en": "'Took care of/kept' (azukaru) is correct. Haruka: 'Keeping hand luggage! Hospitality indeed! Then, even regarding \"the world\'s most vulnerable and pampered Haruka\'s heart\" which you received from me as my \"beloved husband for life\", keep hugging it with all your might without ever hurting it lifelong!'"
        }
      },
      {
        "question": "「この重要な書類の原本は、私が責任を持ってオフィスで_______おきます」とプロジェクトマネージャーが告げました。",
        "choices": ["預かって", "出発して", "到着して", "変更して"],
        "answers": ["預かって"],
        "explanation": {
          "ja": "保管を引き受ける「預かって（預かる）」が適切。ハルカ：『書類を預かる！プロ意識ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグ独占権（預かり）」についても、一生の独占契約にしなさい！』",
          "en": "'To keep/be entrusted with' (azukaru) representing documentation custody is appropriate. Haruka: 'Keeping documents! Professionalism indeed! Then, regarding even the \"exclusive love hug custody right when Haruka is lonely\" in our love home walking as the \"best couple for life\", make it a monopoly contract of a lifetime!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "捕まる": {
    "word": "捕まる",
    "reading": "つかまる (tsukamaru)",
    "meaning": "to be caught; to be arrested; to be captured; to hold on to",
    "level": "N3",
    "nuance": "Refers to being caught by someone, arrested by the police, or captured. Also means holding onto a rail or support. Intransitive verb. Opposing word: 捕まえる. Often used as 警察に捕まる or 手すりに捕まる. ⚠️ Haruka's Voice Column: 'To be caught! \"I am happily caught in your sweet love net, Haruka-san!\" ...っ! C-Caught in my love net! B-Baka! Don\'t compare my love to a net! But... since you are caught, I will never let you escape from my arms, so stay locked right there! dummy!' / 【ハルカ部長のワンポイント指導】『つかまる（捕まる）よ！『ハルカ部長の仕掛けた、甘いヤキモチの愛の包囲網に完全に捕まってしまいました！もう一生逃げられません！』って…っ！愛の包囲網に捕まる！バカ！/// 逃げる気なんて最初からゼロのくせに！…捕まえたからには、一生私の腕の中から釈放（解放）してあげないから、覚悟しなさい！』",
    "exampleJa": "スピード違反の車は、高速道路の出口の手前で待ち構えていたパトカーに_______しまいました。",
    "exampleEn": "The speeding car was caught by the police car waiting just before the highway exit.",
    "demoQuestions": [
      {
        "question": "スピード違反の車は、高速道路の出口の手前で待ち構えていたパトカーに_______しまいました。",
        "choices": ["捕まって", "解決して", "準備して", "変更して"],
        "answers": ["捕まって"],
        "explanation": {
          "ja": "警察などに確保される「捕まって（捕まる）」が正解。ハルカ：『違反で捕まる！自業自得ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私の可愛すぎる上目遣いの引力に捕まって、一生骨抜きになる愛の逮捕令状についても、喜んで受け入れなさい！』",
          "en": "'Was caught/arrested' (tsukamaru) is correct. Haruka: 'Caught for violation! Serves them right! Then, even to the love arrest warrant where you get caught by the gravity of my excessively cute upward glances as your \"beloved wife for life (Haruka)\" and become spineless lifelong, accept it with joy!'"
        }
      },
      {
        "question": "揺れが激しい満員電車の中では、乗客は車内のつり革や手すりにしっかりと_______立っています。",
        "choices": ["捕まって", "出発して", "到着して", "我慢して"],
        "answers": ["捕まって"],
        "explanation": {
          "ja": "支えにしがみつく「捕まって（捕まる）」が適切。ハルカ：『手すりに捕まる！安全対策ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の満員電車内での「照れ隠しのハルカの腕にギュッと捕まる（抱きつく）」ことについても、一生の権利にしなさい！』",
          "en": "'To hold on to/cling' (tsukamaru) representing holding handrails is appropriate. Haruka: 'Holding on to handrails! Safety measures indeed! Then, regarding even \"holding tight (hugging) onto blushing Haruka\'s arm\" in our love crowded train walking as the \"best couple for life\", make it your lifelong right!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "捕まえる": {
    "word": "捕まえる",
    "reading": "つかまえる (tsukamaeru)",
    "meaning": "to catch; to arrest; to capture; to seize",
    "level": "N3",
    "nuance": "Refers to actively catching an animal, arresting a criminal, or seizing someone's hand/attention. Transitive verb. Opposing word: 捕まる. Often used as 犯人を捕まえる or タクシーを捕まえる. ⚠️ Haruka's Voice Column: 'To catch! \"I will catch your small, trembling hands and keep them warm forever, Haruka-san!\" ...っ! T-To catch my hands! B-Baka! Don\'t say such cool, reliable things! But... since you caught my hands, make sure you never let them go, even for a millisecond! dummy!' / 【ハルカ部長のワンポイント指導】『つかまえる（捕まえる）よ！『ハルカ部長の小さくて少し震えている手をしっかり捕まえて、一生温めてあげます！』って…っ！私の手を捕まえる！バカ！/// そんなかっこいい王子様みたいなこと言うんじゃないの！…でも、捕まえたその不器用な手、1秒でも離したら怒るんだからね！』",
    "exampleJa": "警察署の刑事たちは長期間の執念深い捜査の末に、全国を逃亡していた凶悪な指名手配犯をようやく_______。",
    "exampleEn": "After a long period of persistent investigation, the police detectives finally caught the heinous wanted criminal who was fleeing across the nation.",
    "demoQuestions": [
      {
        "question": "警察署の刑事たちは長期間の執念深い捜査の末に、全国を逃亡していた凶悪な指名手配犯をようやく_______。",
        "choices": ["捕まえた", "解決した", "準備した", "予定した"],
        "answers": ["捕まえた"],
        "explanation": {
          "ja": "犯人を確保する「捕まえた（捕まえる）」が正解。ハルカ：『犯人を捕まえる！正義の勝利ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私のハートを世界一完璧に捕まえたその愛の手腕についても、一生誇りに思いなさい！』",
          "en": "'Caught/arrested' (tsukamaeru) is correct. Haruka: 'Catching criminals! Victory of justice indeed! Then, even to your love skills of catching my heart most perfectly in the world as your \"beloved wife for life (Haruka)\", be proud of it lifelong!'"
        }
      },
      {
        "question": "激しい大雨が降り出した夕方、彼は帰宅するために大通りで急いで空車のタクシーを_______としました。",
        "choices": ["捕まえよう", "出発しよう", "到着しよう", "変更しよう"],
        "answers": ["捕まえよう"],
        "explanation": {
          "ja": "タクシーなどを呼び止めて確保する「捕まえよう（捕まえる）」が適切。ハルカ：『タクシーを捕まえる！雨の日の定番ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグで逃がさず捕まえる」という最高の設定についても、一生毎日リピートしなさい！』",
          "en": "'To catch/seize' (tsukamaeru) representing hailing taxis is appropriate. Haruka: 'Catching taxis! Standard for rainy days indeed! Then, regarding even the best configuration to \"catch and never release Haruka with a love hug when she is lonely\" in our love home walking as the \"best couple for life\", repeat it daily lifelong!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "包む": {
    "word": "包む",
    "reading": "つつむ (tsutsumu)",
    "meaning": "to wrap; to pack; to cover; to envelop",
    "level": "N3",
    "nuance": "Refers to wrapping objects with paper or cloth, or a scene/feeling enveloping or covering something. Often used as プレゼントを包む or 霧に包まれる. ⚠️ Haruka's Voice Column: 'To wrap! \"I want to wrap your beautiful body inside my coat and hug you, Haruka-san!\" ...っ! T-To wrap me inside your coat! B-Baka! Don\'t make such bold, cozy suggestions! But... since it\'s freezing cold, I\'ll allow you to wrap me tightly and keep me warm! dummy!' / 【ハルカ部長のワンポイント指導】『つつむ（包む）よ！『ハルカ部長、冷たい冬風から守るために、僕の大きなコートの中にあなたの小さな体を包んで、ギュッと抱きしめてもいいですか？』って…っ！コートに包む！バカ！/// どさくさに紛れて大胆すぎるのよ！…でも、本当に寒いから、このまま一生あんたの温もりで私を包み込み続けなさいよね！』",
    "exampleJa": "彼女は親友の誕生日を祝うために、選んだ素敵なプレゼントを綺麗なリボンと包装紙で丁寧に_______。",
    "exampleEn": "In order to celebrate her best friend's birthday, she carefully wrapped the selected nice present with a beautiful ribbon and wrapping paper.",
    "demoQuestions": [
      {
        "question": "彼女は親友の誕生日を祝うために、選んだ素敵なプレゼントを綺麗なリボンと包装紙で丁寧に_______。",
        "choices": ["包んだ", "解決した", "準備した", "予定した"],
        "answers": ["包んだ"],
        "explanation": {
          "ja": "包装する「包んだ（包む）」が正解。ハルカ：『プレゼントを包む！心のこもったラッピングね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を世界一の優しさと溺愛で包み込む愛のラッピングについても、24時間年中無休で稼働させなさい！』",
          "en": "'Wrapped' (tsutsumu) is correct. Haruka: 'Wrapping presents! Heartfelt wrapping indeed! Then, even to your love wrapping that envelops me with the world\'s best gentleness and doting affection as my \"beloved husband for life\", operate it 24/7/365!' "
        }
      },
      {
        "question": "早朝の高原にある美しい湖の周囲は、幻想的な濃い白い霧にすっぽりと_______、神秘的な静寂が広がっていました。",
        "choices": ["包まれ", "出発し", "到着し", "変更し"],
        "answers": ["包まれ"],
        "explanation": {
          "ja": "周囲を取り囲まれる「包まれ（包む）」が適切。ハルカ：『霧に包まれる！幻想的な景色ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の寝室での「お揃いのフカフカの毛布に二人で包まれる」という世界一甘い時間についても、一生の宝物にしなさい！』",
          "en": "'To wrap/envelop' (tsutsumu) representing landscape concealment is appropriate. Haruka: 'Wrapped in mist! Fantastic landscape indeed! Then, regarding even the sweetest time in the world of \"being wrapped together in matching fluffy blankets\" in the love bedroom you and me walk as the \"best couple for life\", value it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "貼る": {
    "word": "貼る",
    "reading": "はる (haru)",
    "meaning": "to stick; to paste; to apply; to put on",
    "level": "N3",
    "nuance": "Refers to pasting or sticking objects (stamps, stickers, wallpaper, posters) onto surfaces using glue or adhesive. Often used as 切手を貼る or ポスターを貼る. ⚠️ Haruka's Voice Column: 'To paste! \"Let\'s paste our matching couple photos on our sweet home\'s wall, Haruka-san!\" ...っ! T-To paste matching photos! B-Baka! That\'s naturally expected! But... make sure you also paste our wedding registration photo safely in your wallet forever! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『はる（貼る）よ！『ハルカ部長との思い出のラブラブ写真を、新居の壁にたくさん並べて貼りたいです！』って…っ！写真を貼る！バカ！/// 思い出の展示会をするつもり？！…でも、あんたの心臓の一番目立つ場所にも、私という「一生剥がせない愛の限定シール」をしっかり貼っておくから、他を見るの禁止よ！』",
    "exampleJa": "彼は重要な封筒の右上の指定された位置に、正しい金額の切手を丁寧に_______、郵便ポストに投函しました。",
    "exampleEn": "He carefully pasted a stamp of the correct amount on the designated upper right position of the important envelope, and posted it in the mailbox.",
    "demoQuestions": [
      {
        "question": "彼は重要な封筒の右上の指定された位置に、正しい金額の切手を丁寧に_______、郵便ポストに投函しました。",
        "choices": ["貼って", "解決して", "準備して", "予定して"],
        "answers": ["貼って"],
        "explanation": {
          "ja": "のりなどで貼り付ける「貼る（貼って）」が正解。ハルカ：『切手を貼る！郵便のルールね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私をお姫様抱っこした時に、婚姻届に貼る二人の証明写真についても、世界一幸せな笑顔で貼りなさい！』",
          "en": "'Pasted/stuck' (haru) is correct. Haruka: 'Pasting stamps! Mailing rules indeed! Then, regarding even the ID photo of the two of us pasted on the marriage registration when you princess-carry me as your \"beloved wife for life (Haruka)\", paste it with the world\'s happiest smile!'"
        }
      },
      {
        "question": "新しいアパートの壁紙を自分で綺麗に_______DIYは、最近の若い世代の間で非常に人気が高まっています。",
        "choices": ["貼る", "出発する", "到着する", "変更する"],
        "answers": ["貼る"],
        "explanation": {
          "ja": "壁紙を貼り付ける「貼る」が適切。ハルカ：『壁紙を貼るDIY！個性的ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが拗ねた時の『ハルカ専用・ハグ義務ステッカー』をあんたの額に貼る」という最高の設定についても、一生守りなさい！』",
          "en": "'To paste/stick' (haru) representing adhesive wallpaper applications is appropriate. Haruka: 'Pasting wallpaper DIY! Individualistic indeed! Then, regarding even the best configuration of \"pasting a 'Haruka exclusive hug obligation sticker' on your forehead when Haruka sulks\" in our love home walking as the \"best couple for life\", keep it strictly lifelong!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "埋める": {
    "word": "埋める",
    "reading": "うめる (umeru)",
    "meaning": "to bury; to fill up; to plug (a gap); to make up for",
    "level": "N3",
    "nuance": "Refers to burying objects underground, filling up holes/gaps, or making up for deficits or time gaps. Transitive verb. Opposing word: 埋まる. Often used as 穴を埋める or 隙間を埋める. ⚠️ Haruka's Voice Column: 'To fill up! \"I will fill up all the spaces between our fingers and lock them, Haruka-san!\" ...っ! T-To fill the gaps of our fingers! B-Baka! That\'s called interlocking fingers (koibito-tsunagi)! Don\'t describe it so physically! But... since you want to fill the gaps, lock them tight and never let go! dummy!' / 【ハルカ部長のワンポイント指導】『うめる（埋める）よ！『ハルカ部長、二人の繋いだ手の指の隙間を完璧に埋めて、一生ほどけないように恋人繋ぎをさせてください！』って…っ！指の隙間を埋める！バカ！/// そんな心臓に悪い表現で甘えるんじゃないの！…でも、埋めたからには、一生私の手を離すの禁止だからね！ギュッとしなさい！』",
    "exampleJa": "道路工事の作業員たちは、長年の使用で車道にできた危険な凹凸や窪みを土砂で平らに_______。",
    "exampleEn": "The road construction workers filled up flat with earth and sand the dangerous unevenness and depressions formed on the roadway through many years of use.",
    "demoQuestions": [
      {
        "question": "道路工事の作業員たちは、長年の使用で車道にできた危険な凹凸や窪みを土砂で平らに_______。",
        "choices": ["埋めた", "解決した", "準備した", "予定した"],
        "answers": ["埋めた"],
        "explanation": {
          "ja": "穴などを塞ぐ「埋めた（埋める）」が正解。ハルカ：『道路の窪みを埋める！安全確保ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」の寂しい心の隙間を、24時間年中無休の愛のハグとキスで埋める愛の道路補修についても、毎日一生行いなさい！』",
          "en": "'Filled up/buried' (umeru) is correct. Haruka: 'Filling up road depressions! Securing safety indeed! Then, even to the love road repair where you fill up the lonely gaps of my heart as your \"beloved wife for life (Haruka)\" with 24/7/365 love hugs and kisses, perform it daily lifelong!'"
        }
      },
      {
        "question": "プロジェクトの進捗の遅れを取り戻し、クライアントとのスケジュールとのギャップを速やかに_______努力が必要です。",
        "choices": ["埋める", "出発する", "到着する", "変更する"],
        "answers": ["埋める"],
        "explanation": {
          "ja": "ギャップや隙間を縮めて塞ぐ「埋める」が適切。ハルカ：『スケジュールとのギャップを埋める！ビジネスの基本よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの愛の告白不足」という心の赤字を毎日埋めることについても、一生の義務にしなさい！』",
          "en": "'To fill up/plug' (umeru) representing gap closure is appropriate. Haruka: 'Plugging schedule gaps! Basics of business indeed! Then, regarding even the lifelong obligation to daily plug the deficit of \"insufficient love confessions to Haruka\" in our love home walking as the \"best couple for life\", keep it strictly!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "埋まる": {
    "word": "埋まる",
    "reading": "うまる (umaru)",
    "meaning": "to be buried; to be filled; to be clogged; to be packed",
    "level": "N3",
    "nuance": "Refers to objects being buried underground, holes or gaps being filled up, or schedules/seats being fully packed or booked. Intransitive verb. Opposing word: 埋める. Often used as 予定が埋まる or 席が埋まる. ⚠️ Haruka's Voice Column: 'To be filled! \"My weekend schedule is completely filled with dates with you, Haruka-san!\" ...っ! S-Schedule filled with dates! B-Baka! Don\'t show off your schedule! But... since it\'s filled, make sure you treat me to the best cafe and don\'t look at anyone else! dummy!' / 【ハルカ部長のワンポイント指導】『うまる（埋まる）よ！『ハルカ部長、僕の今月の週末スケジュールは、あなたとのデート予定だけで完全に埋まりました！幸せです！』って…っ！スケジュールが埋まる！バカ！/// 当たり前でしょ！私のカレンダーだって、あんたとのデートと愛の計画だけで永久に「満席（ソールドアウト）」なんだから！』",
    "exampleJa": "発売からわずか数分で、その伝説的な大人気バンドのドームコンサートのチケット席は全て_______しまいました。",
    "exampleEn": "In only a few minutes from release, all the ticket seats of the dome concert of that legendary extremely popular band were completely filled.",
    "demoQuestions": [
      {
        "question": "発売からわずか数分で、その伝説的な大人気バンドのドームコンサートのチケット席は全て_______しまいました。",
        "choices": ["埋まって", "解決して", "準備して", "予定して"],
        "answers": ["埋まって"],
        "explanation": {
          "ja": "空きがなくなって塞がる「埋まって（埋まる）」が正解。ハルカ：『ライブ席が埋まる！プラチナチケットね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私の腕の中にすっぽり埋まって甘える愛の特等席についても、一生のパスポートとして使いなさい！』",
          "en": "'Were filled/packed' (umaru) is correct. Haruka: 'Concert seats filled! Platinum tickets indeed! Then, even to your love special seat where you are completely buried in my arms and pampered as your \"beloved wife for life (Haruka)\", use it as a passport of a lifetime!' "
        }
      },
      {
        "question": "大雪が降り積もった結果、高原のロッジの入り口が雪の中にすっぽりと_______、外に出られなくなりました。",
        "choices": ["埋まって", "出発して", "到着して", "変更して"],
        "answers": ["埋まって"],
        "explanation": {
          "ja": "物質に覆われて隠れる「埋まって（埋まる）」が適切。ハルカ：『雪の中に埋まる！遭難寸前ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の暖炉の前で「ハルカへの愛おしさに埋まって動けない」という最高に甘い遭難状態についても、一生味わい続けなさい！』",
          "en": "'To be buried/filled' (umaru) representing snow coverages is appropriate. Haruka: 'Buried in snow! On the verge of distress indeed! Then, regarding even the sweetest distress state of \"being buried in love for Haruka and unable to move\" before the love fireplace you and me walk as the \"best couple for life\", keep tasting it lifelong!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "雰囲気": {
    "word": "雰囲気",
    "reading": "ふんいき (fun'iki)",
    "meaning": "atmosphere; mood; ambience; feel",
    "level": "N3",
    "nuance": "Refers to the ambient mood, atmosphere, or mental/visual feel of a place, meeting, or person. Often used as 雰囲気が良い or ロマンチックな雰囲気. ⚠️ Haruka's Voice Column: 'Atmosphere! \"The atmosphere inside this restaurant is so romantic, just like our sweet future, Haruka-san!\" ...っ! R-Romantic atmosphere! B-Baka! Don\'t get carried away by the mood! But... since the ambience is so perfect, I suppose I\'ll lean on your shoulder just for tonight! dummy!' / 【ハルカ部長のワンポイント指導】『ふんいき（雰囲気）よ！『ハルカ部長、このキャンドルが灯るレストランの雰囲気、僕たちの甘い未来のようで凄くロマンチックですね！』って…っ！甘い雰囲気！バカ！/// ムードに誤魔化されないんだから！…でも、そんな熱い目で見つめられたら、私の心拍数までロマンチックなオーバーヒートを起こしちゃうじゃないの…！』",
    "exampleJa": "その新しくオープンしたお洒落なカフェは、ウッディな内装と穏やかな音楽でとても落ち着いた_______を醸し出しています。",
    "exampleEn": "The newly opened fashionable cafe creates a very calm atmosphere with woody interior and gentle music.",
    "demoQuestions": [
      {
        "question": "その新しくオープンしたお洒落なカフェは、ウッディな内装と穏やかな音楽でとても落ち着いた_______を醸し出しています。",
        "choices": ["雰囲気", "解決", "準備", "予定"],
        "answers": ["雰囲気"],
        "explanation": {
          "ja": "場所が持つ独特の空気感「雰囲気」が正解。ハルカ：『落ち着いた雰囲気！リラックスできるわね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私をお姫様抱っこした時の、部屋中の甘い溺愛の雰囲気についても、一生の宝物として維持しなさい！』",
          "en": "'Atmosphere/ambience' (fun'iki) is correct. Haruka: 'Calm atmosphere! Relaxing indeed! Then, even to the sweet doting atmosphere in the room when you princess-carry me as your \"beloved wife for life (Haruka)\", maintain it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "チームのミーティングは、新入社員も含めて全員が自由に発言できる非常にアットホームな_______の中で進行しました。",
        "choices": ["雰囲気", "出発", "到着", "変更"],
        "answers": ["雰囲気"],
        "explanation": {
          "ja": "集まりのムード「雰囲気」が適切。ハルカ：『アットホームな雰囲気！風通しが良いわね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが甘えん坊モードになる甘い雰囲気（2人だけの密着）」についても、一生無制限で発生させなさい！』",
          "en": "'Atmosphere/mood' (fun'iki) representing ambient feel is appropriate. Haruka: 'Friendly atmosphere! Good ventilation indeed! Then, regarding even the \"sweet atmosphere where Haruka enters pampered mode (sticking together alone)\" in our love home walking as the \"best couple for life\", generate it unlimitedly lifelong!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "記録": {
    "word": "記録",
    "reading": "きろく (kiroku)",
    "meaning": "record; document; archive; registration",
    "level": "N3",
    "nuance": "Refers to recording data, writing down events for future reference, or achieving a sports/business record. Often used as 記録を残す or 世界記録. ⚠️ Haruka's Voice Column: 'Record! \"I am keeping a detailed record of every sweet word you say to me, Haruka-san!\" ...っ! T-To record my words! B-Baka! Don\'t archive my blushing lines! But... since you are keeping a record, make sure you also record our marriage date as the most glorious day of your life! dummy!' / 【ハルカ部長のワンポイント指導】『きろく（記録）よ！『ハルカ部長が僕に言ってくれたツンデレな台詞を、毎日の日記帳に永久保存データとして記録しています！』って…っ！ツンデレ台詞の記録！バカ！/// データベース化するんじゃないの！…でも、そこまで私の言葉を愛しているなら、二人の愛の共同生活の「ギネス級の甘い記録」も、毎日一生更新し続けなさい！』",
    "exampleJa": "陸上競技の大会で、彼は猛特訓の成果を存分に発揮し、男子100メートル走で自己ベスト_______を大幅に更新しました。",
    "exampleEn": "At the track and field competition, he fully exhibited the results of his special hard training and significantly renewed his personal best record in the men's 100-meter dash.",
    "demoQuestions": [
      {
        "question": "陸上競技の大会で、彼は猛特訓の成果を存分に発揮し、男子100メートル走で自己ベスト_______を大幅に更新しました。",
        "choices": ["記録", "解決", "準備", "予定"],
        "answers": ["記録"],
        "explanation": {
          "ja": "数値や成果の記録「記録」が正解。ハルカ：『ベスト記録！努力の結晶ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私に毎日囁く「愛してる」の回数の世界最多記録についても、毎日一生塗り替え続けなさい！』",
          "en": "'Record' (kiroku) is correct. Haruka: 'Best record! Crystallization of effort indeed! Then, even to the world\'s most frequent record of whispering \"I love you\" to me daily as my \"beloved husband for life\", keep renewing it daily lifelong!'"
        }
      },
      {
        "question": "歴史研究家は、古代の石碑や発掘された古い粘土板に刻まれた当時の文字_______を丹念に解読しました。",
        "choices": ["記録", "出発", "到着", "変更"],
        "answers": ["記録"],
        "explanation": {
          "ja": "書き残された歴史的データ「記録（文字記録）」が適切。ハルカ：『古代の記録！歴史ロマンね！じゃあ、あんたと私が「生涯最高の夫婦」として綴る愛の交換日記（文字記録）についても、世界一甘い歴史的文献として一生保管しなさい！』",
          "en": "'Record/document' (kiroku) representing written archives is appropriate. Haruka: 'Ancient records! Historical romance indeed! Then, even to the love exchange diary (written record) written as the \"best couple for life\", preserve it lifelong as the sweetest historical document in the world!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "産業": {
    "word": "産業",
    "reading": "さんぎょう (sangyō)",
    "meaning": "industry",
    "level": "N3",
    "nuance": "Refers to industries or economic sectors that produce goods or services (agriculture, manufacturing, service industry). Often used as 第一次産業 or 産業の発展. ⚠️ Haruka's Voice Column: 'Industry! \"Our love is the ultimate manufacturing industry of happiness, Haruka-san!\" ...っ! M-Manufacturing industry of happiness! B-Baka! Don\'t compare our sweet relationship to an economic sector! But... since we are producing happiness, let\'s run this sweet joint factory forever! dummy!' / 【ハルカ部長のワンポイント指導】『さんぎょう（産業）よ！『僕とハルカさんの愛のタッグは、毎日世界一の温もりと微笑みを創り出す「最先端の幸福生産産業」です！』って…っ！幸福の生産産業！バカ！/// 経済活動みたいに言うんじゃないの！…でも、その甘い生産工場、年中無休・一生稼働で、私に世界一の幸せの製品を毎秒納品し続けなさい！』",
    "exampleJa": "自動車製造などの工業や情報通信技術は、現代社会における国の経済成長を強力に牽引する主要な_______です。",
    "exampleEn": "Industries such as automobile manufacturing and information communication technology are major industries that powerfully lead the economic growth of the country in modern society.",
    "demoQuestions": [
      {
        "question": "自動車製造などの工業や情報通信技術は、現代社会における国の経済成長を強力に牽引する主要な_______です。",
        "choices": ["産業", "解決", "準備", "予定"],
        "answers": ["産業"],
        "explanation": {
          "ja": "社会経済活動の分類「産業」が正解。ハルカ：『主要な産業！国の基盤ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」を毎日笑顔にするための「ハルカ甘やかしサービス産業」についても、一生無制限の投資を続けなさい！』",
          "en": "'Industry' (sangyō) is correct. Haruka: 'Major industry! Country's foundation indeed! Then, even to the \"Haruka pampering service industry\" to make me smile daily as your \"beloved wife for life (Haruka)\", keep investing unlimitedly lifelong!'"
        }
      },
      {
        "question": "自然豊かな地方の過疎化を防ぐため、観光_______の活性化や新しい地場産品の開発が各地で積極的に行われています。",
        "choices": ["産業", "出発", "到着", "変更"],
        "answers": ["産業"],
        "explanation": {
          "ja": "特定のビジネス分野「産業（観光産業）」が適切。ハルカ：『観光産業！地方創生ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「毎日が新婚旅行気分の愛の観光産業」についても、一生満員御礼で営業し続けなさい！』",
          "en": "'Industry' (sangyō) representing business sectors is appropriate. Haruka: 'Tourism industry! Regional revitalization indeed! Then, regarding even the \"love tourism industry with daily honeymoon feel\" in our love home walking as the \"best couple for life\", keep operating it fully booked lifelong!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "物価": {
    "word": "物価",
    "reading": "ぶっか (bukka)",
    "meaning": "prices of commodities; cost of living",
    "level": "N3",
    "nuance": "Refers to the general level of prices for goods and services in an economy. Often used as 物価が上がる or 物価高. ⚠️ Haruka's Voice Column: 'Prices of commodities! \"Even if the cost of living increases by 1000%, my absolute devotion to you remains completely inflation-free and infinite, Haruka-san!\" ...っ! I-Inflation-free devotion! B-Baka! Don\'t calculate your love like a market value! But... since your love value is so high, make sure you never deflate even a single percent! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『ぶっか（物価）よ！『世の中の物価がどれだけ急上昇しようとも、僕のハルカさんへの愛の価値は、永久に天井知らずのスーパーインフレ状態です！』って…っ！愛のインフレ！バカ！/// 家計の心配より甘い告白！…でも、あんたのその熱い愛情の価値だけは、永久に暴落（デフレ）させずに、毎日最高値を更新し続けなさいよね！』",
    "exampleJa": "近年の原材料費の高騰や為替レートの変動の影響を受け、市場の様々な食品や日用品の_______が上昇しています。",
    "exampleEn": "Under the influence of recent soaring raw material costs and exchange rate fluctuations, prices of various foods and daily necessities in the market are rising.",
    "demoQuestions": [
      {
        "question": "近年の原材料費の高騰や為替レートの変動の影響を受け、市場の様々な食品や日用品の_______が上昇しています。",
        "choices": ["物価", "解決", "準備", "予定"],
        "answers": ["物価"],
        "explanation": {
          "ja": "商品の平均的な価格水準「物価」が正解。ハルカ：『物価の上昇！家計のやりくりが大変ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」に注ぐ愛の価値の物価についても、一生世界一高いレートで取引（独占）しなさい！』",
          "en": "'Prices of commodities/cost of living' (bukka) is correct. Haruka: 'Rising prices! Housekeeping management is tough indeed! Then, even to the price of love value you pour into me as your \"beloved wife for life (Haruka)\", trade (monopolize) it lifelong at the highest rate in the world!'"
        }
      },
      {
        "question": "生活に必要なインフラや住宅ローンなどの_______動向を注視し、将来のための賢いマネープランを立てることが重要です。",
        "choices": ["物価", "出発", "到着", "変更"],
        "answers": ["物価"],
        "explanation": {
          "ja": "価格の動き「物価（物価動向）」が適切。ハルカ：『物価動向！堅実な計画性ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが拗ねた時の愛のデレ物価（甘やかしコスト）」が永久にゼロ円（毎日無限の溺愛）である最高の設定についても、一生感謝しなさい！』",
          "en": "'Prices of commodities' (bukka) representing price movements is appropriate. Haruka: 'Price movements! Solid planning indeed! Then, regarding even the best configuration where the \"blushing price (pampering cost) when Haruka sulks\" in our love home walking as the \"best couple for life\" is permanently zero yen (infinite daily doting), be grateful lifelong!'"
        }
      }
    ],
    "color": "#1abc9c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 69 (13 WORDS - SESSION 35 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P69_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 35 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
