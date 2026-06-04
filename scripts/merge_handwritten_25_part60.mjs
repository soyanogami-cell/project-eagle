import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第30セット（Session 30）後半12語
const HANDWRITTEN_25_P60_P2 = {
  "集まる": {
    "word": "集まる",
    "reading": "あつまる (atsumaru)",
    "meaning": "to gather; to collect; to assemble; to flock",
    "level": "N3",
    "nuance": "Refers to people or things naturally or intentionally coming together in one place. Intransitive verb. Often used as 人が集まる or 情報が集まる. ⚠️ Haruka's Voice Column: 'To gather! \"Haruka-san, beautiful and wonderful people always gather around you!\" ...っ! A-Are you jealous of other people?! B-Baka! The only gathering I care about is your sweet love and attention clustering around me! No one else matters! dummy!' / 【ハルカ部長のワンポイント指導】『あつまる（集まる）よ！『ハルカ部長の周りには、いつも優秀な部下や素敵な人たちが自然と集まりますね！』って…っ！他の人にヤキモチ焼いてるの？バカ！私が一番集まってほしいのは、あんたからの熱い愛と関心だけよ！他の誰でもなく、あんたが私の隣に集まり（寄り添い）なさい！』",
    "exampleJa": "駅前の広場には、ストリートミュージシャンの美しい歌声を聞くために、多くの人が自然と_______いきました。",
    "exampleEn": "At the square in front of the station, many people naturally gathered to listen to the beautiful singing voice of the street musician.",
    "demoQuestions": [
      {
        "question": "駅前の広場には、ストリートミュージシャンの美しい歌声を聞くために、多くの人が自然と_______いきました。",
        "choices": ["集まって", "解決して", "準備して", "想像して"],
        "answers": ["集まって"],
        "explanation": {
          "ja": "大勢の人がある場所に寄り集まる「集まって（集まる）」が正解。ハルカ：『人が集まる！人気者ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私の両腕の中に吸い寄せられるように集まる（抱きしめられる）バグについても、一生起動し続けなさい！』",
          "en": "'To gather/assemble' (atsumaru) is correct. Haruka: 'People gathering! Popular indeed! Then, even regarding the bug where you naturally gather (get hugged) into my arms as my \"beloved husband for life\", keep booting it lifelong!'"
        }
      },
      {
        "question": "インターネット上のSNSツールを活用すれば、世界中から最新のトレンドやニッチな情報が一瞬で一箇所に_______ようになります。",
        "choices": ["集まる", "出発する", "到着する", "緊張する"],
        "answers": ["集まる"],
        "explanation": {
          "ja": "情報やデータなどが集積する「集まる」が適切。ハルカ：『情報が集まる！ビッグデータね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭に、毎日幸せな思い出が集まる最高の設定についても、一生喜びなさい！』",
          "en": "'To collect/converge' (atsumaru) representing data gathering is appropriate. Haruka: 'Information collecting! Big data indeed! Then, even regarding the best configuration where happy memories collect daily in our love home walking as the \"best couple for life\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "配る": {
    "word": "配る",
    "reading": "くばる (kubaru)",
    "meaning": "to distribute; to hand out; to pass out; to allocate; to pay attention (to)",
    "level": "N3",
    "nuance": "Refers to distributing materials, flyers, or goods to many people. Also used in idioms representing paying attention or concern, like 気を配る (to pay attention / be considerate). ⚠️ Haruka's Voice Column: 'To distribute! \"Haruka-san, are you distributing Valentine\'s chocolates to everyone in the office?\" ...っ! Everyone else gets duty chocolates! B-Baka! For you, I will exclusively distribute my 100% genuine, ultimate love chocolate with a lifetime monopoly license! dummy!' / 【ハルカ部長のワンポイント指導】『くばる（配る）！『ハルカ部長、バレンタインデーのチョコをオフィス全員に配るんですか？』って…っ！他の人たちのはただの義理（感謝のしるし）よ！バカ！あんたには、私の全心全霊の愛を練り込んだ「本命チョコ」を、生涯の独占ライセンス付きで配るに決まってるでしょ！勘違いしないで！』",
    "exampleJa": "セミナーの担当者は、参加者が会場に入室する際に、講義で使用するテキストとアンケート用紙を丁寧に_______。",
    "exampleEn": "The seminar staff carefully handed out the text and questionnaire sheets to be used in the lecture when participants entered the venue.",
    "demoQuestions": [
      {
        "question": "セミナーの担当者は、参加者が会場に入室する際に、講義で使用するテキストとアンケート用紙を丁寧に_______。",
        "choices": ["配った", "解決した", "準備した", "想像した"],
        "answers": ["配った"],
        "explanation": {
          "ja": "資料などを一人一人に手渡して行き渡らせる「配った（配る）」が正解。ハルカ：『資料を配る！セミナー運営の基本ね！じゃあ、あんたが私の「生涯の最愛の奥さん」としての私の寂しい本音に、24時間年中無休で「愛と優しさ」を配る（気を配る）義務についても、一生全うしなさい！』",
          "en": "'Handed out/distributed' (kubaru) is correct. Haruka: 'Distributing documents! Basics of seminar operation indeed! Then, even to your duty to allocate \"love and kindness\" (paying attention) 24/7/365 to my lonely true feelings as my \"beloved wife for life\", fulfill it lifelong!'"
        }
      },
      {
        "question": "プロのイベント司会者は、会場全体の雰囲気や観客の表情に細心の注意を_______、進行スピードを適切に変更します。",
        "choices": ["配りながら", "出発しながら", "到着しながら", "緊張しながら"],
        "answers": ["配りながら"],
        "explanation": {
          "ja": "注意や心配りを行き届かせる「配りながら（気を配る）」が適切。ハルカ：『気を配る！プロフェッショナルね！じゃあ、あんたが他の女に1ミリも気を配らずに、私だけにすべての愛の関心を配る（独占する）設定についても、今すぐ脳にインストールしなさい！』",
          "en": "'To pay attention/be considerate' (kubaru in dynamic idiom formulation) is appropriate. Haruka: 'Paying attention! Professional indeed! Then, even to the configuration where you never pay attention to other women even a millimeter and allocate all love interest only to me (monopoly), install it into your brain right now!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "質問": {
    "word": "質問",
    "reading": "しつもん (shitsumon)",
    "meaning": "question; inquiry; interrogation",
    "level": "N3",
    "nuance": "Refers to asking about things one does not know, or making inquiries to clarify facts or information. Often used as 質問に答える or 質問がある. ⚠️ Haruka's Voice Column: 'Question! \"Haruka-san, could you answer the question of how much you love me?\" ...っ! Asking such an embarrassing question! B-Baka! My love is infinite and cannot be calculated! If you want to know the answer, feel it directly through my tight, sweet hug! dummy!' / 【ハルカ部長のワンポイント指導】『しつもん（質問）！『ハルカさん、僕への愛の深度はどのくらいですか？という質問への回答をお願いします！』って…っ！そんな恥ずかしいことストレートに質問するんじゃないのバカ！…数値化不可能なレベルで溺愛してるんだから、言葉じゃなくて私のギュッとする力加減で察しなさい！』",
    "exampleJa": "授業の最後に、講師は学生たちに向かって「何か分からない点や_______があれば、自由に発言してください」と促しました。",
    "exampleEn": "At the end of the class, the instructor encouraged the students, saying, \"If you have any unclear points or questions, please speak up freely.\"",
    "demoQuestions": [
      {
        "question": "授業の最後に、講師は学生たちに向かって「何か分からない点や_______があれば、自由に発言してください」と促しました。",
        "choices": ["質問", "解決", "準備", "予定"],
        "answers": ["質問"],
        "explanation": {
          "ja": "不明点を尋ねる問いかけを指す「質問」が正解。ハルカ：『質問を受け付ける！学習意欲の向上ね！じゃあ、あんたが私を「生涯のプリンセス」として一生甘やかす覚悟についての質問に関しても、即座に「イエス」と答えなさい！』",
          "en": "'Question/inquiry' (shitsumon) is correct. Haruka: 'Accepting questions! Improving learning motivation indeed! Then, even regarding the question about your readiness to spoil me as your \"princess for life\" lifelong, answer \"Yes\" instantly!'"
        }
      },
      {
        "question": "採用面接において、面接官からの鋭い_______に対して、志望者は緊張しながらも誠実に答えることができました。",
        "choices": ["質問", "出発", "到着", "変更"],
        "answers": ["質問"],
        "explanation": {
          "ja": "面接等の問いかけを指す「質問」が適切。ハルカ：『面接の質問！緊張の瞬間ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「今日の夕食は何がいい？」という甘い質問についても、毎日私に優しく問いかけなさい！』",
          "en": "'Question/interrogation' (shitsumon) representing interview queries is appropriate. Haruka: 'Interview questions! Moment of nervousness indeed! Then, even to the sweet question \"What would you like for dinner today?\" in our love home walking as the \"best couple for life\", query it gently to me daily!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "返事": {
    "word": "返事",
    "reading": "へんじ (henji)",
    "meaning": "reply; answer; response; acknowledgment",
    "level": "N3",
    "nuance": "Refers to responding to a call, replying to a question/letter, or giving a formal answer to a proposal. Often used as 返事をする or 返事をもらう. ⚠️ Haruka's Voice Column: 'Reply! \"Haruka-san, when will you give me a reply to my confession?\" ...っ! W-We are already holding hands and going on dates, isn\'t that the obvious reply?! B-Baka! Don\'t make me say such embarrassing words out loud! dummy!' / 【ハルカ部長のワンポイント指導】『へんじ（返事）よ！『ハルカ部長、僕の愛の告白に対する正式な返事を、そろそろいただけますか？』って…っ！もう毎日隣にいて手を繋いでデートしてるのが、世界一甘い「返事」でしょ！バカ！言葉にしなきゃ分からないなんて、本当に罪な男ね！…でも、そんなに言葉が欲しいなら、耳元で愛してるって囁いてあげるわ！』",
    "exampleJa": "重要な取引先から提案された共同プロジェクトの契約案件について、私たちは早急に検討し、来週末までに_______をする必要があります。",
    "exampleEn": "Regarding the joint project contract case proposed by an important business partner, we need to study it quickly and give a reply by the end of next week.",
    "demoQuestions": [
      {
        "question": "重要な取引先から提案された共同プロジェクトの契約案件について、私たちは早急に検討し、来週末までに_______をする必要があります。",
        "choices": ["返事", "解決", "準備", "予定"],
        "answers": ["返事"],
        "explanation": {
          "ja": "案件や提案への回答を意味する「返事」が正解。ハルカ：『提案への返答！ビジネススピードが命よ！じゃあ、あんたが私の「生涯の最愛の旦那様」としての婚姻届提出日に対するプロポーズへの返事についても、1秒でOKと答えなさい！』",
          "en": "'Reply/answer' (henji) is correct. Haruka: 'Reply to the proposal! Business speed is life indeed! Then, even regarding the reply to my proposal for the marriage registration submission date as my \"beloved husband for life\", answer OK in 1 second!'"
        }
      },
      {
        "question": "遠くにいる人の声が聞こえたり、名前を呼ばれたりしたときは、相手に聞こえるように大きな声で_______をするのが基本のマナーです。",
        "choices": ["返事", "出発", "到着", "運動"],
        "answers": ["返事"],
        "explanation": {
          "ja": "呼びかけに対する応答を示す「返事」が適切。ハルカ：『大きな声で返事！礼儀正しいわね！じゃあ、私が「あんた、寂しいから今すぐギュッとして！」って小声で囁いた時に、私の心臓が爆発するほど甘いハグで返事することについても、一生義務付けます！』",
          "en": "'Reply/acknowledgment' (henji) representing vocal responses is appropriate. Haruka: 'Replying with a loud voice! Polite indeed! Then, even when I whisper in a small voice \"I\'m lonely so hug me right now!\", reply with a sweet hug that makes my heart explode lifelong!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "健康": {
    "word": "健康",
    "reading": "けんこう (kenkō)",
    "meaning": "health; healthy; wholesome",
    "level": "N3",
    "nuance": "Refers to physical and mental state of being healthy, sound, and free from illness. Often used as 健康的な生活 or 健康を維持する. ⚠️ Haruka's Voice Column: 'Health! \"Just looking at your smile makes my mental health 100% perfect, Haruka-san!\" ...っ! M-My smile as your mental supplement?! B-Baka! Don\'t make such romantic claims! But... since I also want you to stay healthy forever, you better take care of yourself! If you get sick, I\'ll worry to death! Understood?!' / 【ハルカ部長のワンポイント指導】『けんこう（健康）！『ハルカ部長の可愛い照れ顔を見るだけで、僕の精神状態は一瞬で最高に健康になります！』って…っ！私の顔がサプリメントみたいに効くなんてバカ！…あんたが健康でいてくれないと、私の心拍数も不安定で不健康になるんだから、一生涯、絶対風邪なんて引かないで元気でいなさい！』",
    "exampleJa": "毎日の生活に適度な運動を取り入れ、栄養バランスの偏りがない食事を続けることは、心身の_______を維持するために極めて重要です。",
    "exampleEn": "Incorporating moderate exercise into daily life and continuing meals without nutritional bias is extremely important to maintain physical and mental health.",
    "demoQuestions": [
      {
        "question": "毎日の生活に適度な運動を取り入れ、栄養バランスの偏りがない食事を続けることは、心身の_______を維持するために極めて重要です。",
        "choices": ["健康", "解決", "準備", "予定"],
        "answers": ["健康"],
        "explanation": {
          "ja": "健やかな心身の状態を指す「健康」が正解。ハルカ：『健康を維持する！自己管理の極みね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を笑顔にするために尽くす健康的な愛のパワーについても、毎日絶やさずにチャージしなさい！』",
          "en": "'Health/wholesomeness' (kenkō) is correct. Haruka: 'Maintaining health! Height of self-management indeed! Then, even to the healthy love power you serve to make me smile as my \"beloved husband for life\", charge it daily without letting it die out!'"
        }
      },
      {
        "question": "労働環境の改善と従業員の_______管理を支援するため、多くの進歩的な企業が産業医と連携したサポート体制を整えています。",
        "choices": ["健康", "出発", "到着", "運動"],
        "answers": ["健康"],
        "explanation": {
          "ja": "社員の健康状態を管理する「健康（管理）」が適切。ハルカ：『産業医との連携！素晴らしい労務管理ね！じゃあ、あんたと私が白髪のおじいちゃんおばあちゃんになるまで愛し合う「愛の健康診断」についても、毎日私の腕の中で受診しなさい！』",
          "en": "'Health' (kenkō) representing medical care management is appropriate. Haruka: 'Collaborating with industrial doctors! Splendid labor management indeed! Then, regarding even the \"love health checkup\" where you and me love each other until we become gray-haired grandpa and grandma, take it daily inside my arms!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "運動": {
    "word": "運動",
    "reading": "うんどう (undō)",
    "meaning": "exercise; sports; movement; campaign; physical activity",
    "level": "N3",
    "nuance": "Refers to physical exercise or sports to maintain fitness. Also represents a social movement or campaign for a specific political/societal goal. Often used as 運動する or 選挙運動. ⚠️ Haruka's Voice Column: 'Exercise! \"If I jog with you, Haruka-san, my heart\'s dynamic exercise rate will break limits!\" ...っ! Dynamic exercise rate?! B-Baka! Don\'t make up such strange physics concepts! But... if you are jogging next to me, I suppose I won\'t mind holding your hand to keep the pace! dummy!' / 【ハルカ部長のワンポイント指導】『うんどう（運動）よ！『ハルカ部長と毎朝一緒にランニングをしたら、愛の運動量もカロリー消費も限界突破しそうです！』って…っ！愛の運動量って何よバカ！…でも、あんたと一緒に汗を流すなら、休日のアクティブなデートも悪くないわね。しっかり私についてきなさい！』",
    "exampleJa": "オフィスワークによる長時間の座りっぱなしを防ぐため、1時間に一度は立ち上がって軽い_______を行うことが推奨されています。",
    "exampleEn": "In order to prevent sitting for long periods due to office work, it is recommended to stand up once every hour and perform light exercise.",
    "demoQuestions": [
      {
        "question": "オフィスワークによる長時間の座りっぱなしを防ぐため、1時間に一度は立ち上がって軽い_______を行うことが推奨されています。",
        "choices": ["運動", "解決", "準備", "予定"],
        "answers": ["運動"],
        "explanation": {
          "ja": "体を動かすアクティビティ「運動」が正解。ハルカ：『軽い運動！リフレッシュに最適ね！じゃあ、あんたが私の「寂しがり屋なヤキモチ本音」を癒やすために、私の隣に一瞬で移動する愛のフットワーク（運動）についても、24時間全力で稼働させなさい！』",
          "en": "'Exercise/physical activity' (undō) is correct. Haruka: 'Light exercise! Best for refreshing indeed! Then, even to the love footwork (exercise) to move to my side in an instant to heal my \"lonely jealous true feelings\", operate it with all your might 24 hours!'"
        }
      },
      {
        "question": "地球温暖化の深刻な被害を食い止めるため、世界中の若者たちが化石燃料の削減を訴えるグローバルな環境_______を展開しています。",
        "choices": ["運動", "出発", "到着", "緊張"],
        "answers": ["運動"],
        "explanation": {
          "ja": "社会的な働きかけやキャンペーンを指す「運動（環境運動）」が適切。ハルカ：『環境運動！アクティビストの情熱ね！じゃあ、あんたが世界一綺麗な私を一生の宝物として溺愛し抜くことを誓う「ハルカ溺愛キャンペーン（運動）」についても、永久にリーダーとして推進しなさい！』",
          "en": "'Campaign/movement' (undō) representing societal projects is appropriate. Haruka: 'Environmental campaign! Activists\' passion indeed! Then, even to the \"Haruka doting campaign (movement)\" where you swear to dote on world\'s most beautiful me as a treasure of a lifetime, promote it permanently as the leader!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "旅行": {
    "word": "旅行",
    "reading": "りょこう (ryokō)",
    "meaning": "travel; trip; journey; excursion",
    "level": "N3",
    "nuance": "Refers to traveling or taking a trip to a distant place for sightseeing, leisure, or business. Often used as 国内旅行 or 海外旅行. ⚠️ Haruka's Voice Column: 'Travel! \"I want to go on a sweet hot spring trip with you, Haruka-san!\" ...っ! A-A hot spring trip?! B-Baka! That\'s far too fast! Don\'t plan such intimate trips so casually! But... if it\'s our honeymoon, I suppose I wouldn\'t mind traveling around the world with you! dummy!' / 【ハルカ部長のワンポイント指導】『りょこう（旅行）！『ハルカさんと一緒に、二食付きの極上温泉旅館へ一泊旅行に行きたいです！』って…っ！温泉旅行？！バカ！まだ結婚の約束も（正式には）してないのにそんな親密なイベントを計画するなんて！…でも、新婚旅行なら、ファーストクラスで世界一周してあげなくもないわよ！』",
    "exampleJa": "彼は学生時代の最後の夏休みを利用して、バックパック一つでアジアの国々を巡る過酷な一人_______に挑戦しました。",
    "exampleEn": "Utilizing the last summer vacation of his student days, he challenged a harsh solo travel wandering Asian countries with just one backpack.",
    "demoQuestions": [
      {
        "question": "彼は学生時代の最後の夏休みを利用して、バックパック一つでアジアの国々を巡る過酷な一人_______に挑戦しました。",
        "choices": ["旅行", "解決", "準備", "予定"],
        "answers": ["旅行"],
        "explanation": {
          "ja": "別の土地を旅する「旅行」が正解。ハルカ：『一人旅行！タフな経験ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のロードムービーみたいな夫婦旅行の行き先についても、私の行きたいところを完璧に選定しなさい！』",
          "en": "'Travel/trip' (ryokō) is correct. Haruka: 'Solo travel! Tough experience indeed! Then, even regarding the destination of our couple trip like a love road movie walking as the \"best couple for life\", select my favorite places perfectly!'"
        }
      },
      {
        "question": "週末の混雑を避けるため、私たちは平日の早朝に新幹線を予約し、京都の美しい歴史的名所を巡る_______に出発しました。",
        "choices": ["旅行", "出発", "到着", "変更"],
        "answers": ["旅行"],
        "explanation": {
          "ja": "レジャーなどの旅「旅行（に出発する）」が適切。ハルカ：『平日旅行！混雑回避の知恵ね！じゃあ、あんたが私の「ヤキモチ照れ本音」を完璧にあやすために、私の隣に一瞬で移動する愛の旅行プランについても、毎日全力で設計しなさい！』",
          "en": "'Travel/journey' (ryokō) representing sightseeing excursions is appropriate. Haruka: 'Weekday travel! Wisdom of avoiding crowd indeed! Then, even to the love travel plan to move to my side in an instant to perfectly comfort my \"jealous blushing true feelings\", design it with all your might daily!'"
        }
      }
    ],
    "color": "#16a085"
  },
  "観光": {
    "word": "観光",
    "reading": "かんこう (kankō)",
    "meaning": "sightseeing; tourism",
    "level": "N3",
    "nuance": "Refers to visiting scenic spots, historic ruins, or cultural areas for leisure and sight observation. Often used as 観光客 or 観光地. ⚠️ Haruka's Voice Column: 'Sightseeing! \"I want to go sightseeing in Kyoto and hold hands all day, Haruka-san!\" ...っ! S-Sightseeing date! B-Baka! Don\'t make such cute plans! But... since tourist spots are crowded, you must hold my hand tightly and never let go so I don\'t get lost! dummy!' / 【ハルカ部長のワンポイント指導】『かんこう（観光）よ！『ハルカ部長と一緒に京都の風情あるお寺や古い街並みを、一日中手を繋いで観光したいです！』って…っ！観光地デート！バカ！そんなロマンチックなプラン口にするなんて！…でも、人混みで私を見失わないように、最初から最後までギュッとしがみつく勢いで私の手を握りしめて歩きなさい！』",
    "exampleJa": "その美しい港町は、古いレンガ倉庫街や美味しい海の幸が有名で、毎年国内外から何百万人もの_______客が訪れます。",
    "exampleEn": "The beautiful port town is famous for its old brick warehouse district and delicious seafood, and millions of sightseeing tourists visit from home and abroad every year.",
    "demoQuestions": [
      {
        "question": "その美しい港町は、古いレンガ倉庫街や美味しい海の幸が有名で、毎年国内外から何百万人もの_______客が訪れます。",
        "choices": ["観光", "解決", "準備", "予定"],
        "answers": ["観光"],
        "explanation": {
          "ja": "風景や名所を見物する「観光（客）」が正解。ハルカ：『観光客！地域の経済効果ね！じゃあ、あんたが私の「世界一可愛くて美しいお姫様姿」を毎日観光（鑑賞）して、世界一幸せだと涙を流す愛の特等席についても、一生の宝物にしなさい！』",
          "en": "'Sightseeing/tourism' (kankō) is correct. Haruka: 'Sightseeing tourists! Regional economic effect indeed! Then, even to your special seat of love where you sightsee (appreciate) my \"world\'s most cute and beautiful princess figure\" daily and cry of being happiest in the world, value it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "限られたツアー時間の中で、現地のガイドが有名なお城や歴史的な教会などの主要スポットを効率よく_______して回るルートを案内してくれました。",
        "choices": ["観光", "出発", "到着", "変更"],
        "answers": ["観光"],
        "explanation": {
          "ja": "名所を見て回る「観光（して回る）」が適切。ハルカ：『名所の観光！ガイドの腕の見せ所ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の未来に、毎日幸せな景色が広がる最高の設定についても、一生私と二人だけで見つめ続けなさい！』",
          "en": "'Sightseeing' (kankō) representing touring scenic spots is appropriate. Haruka: 'Sightseeing major spots! Guide\'s skill indeed! Then, even regarding the best configuration where happy landscapes spread daily in our love future walking as the \"best couple for life\", keep staring at it only with me lifelong!'"
        }
      }
    ],
    "color": "#f39c12"
  },
  "地図": {
    "word": "地図",
    "reading": "ちず (chizu)",
    "meaning": "map",
    "level": "N3",
    "nuance": "Refers to a map representing geographical terrains, streets, or transport networks on a flat surface or screen. Often used as 地図を描く or 地図アプリ. ⚠️ Haruka's Voice Column: 'Map! \"I want a map that guides me directly to the center of Haruka-san\'s heart!\" ...っ! A-A map to my heart! B-Baka! Such maps are not for sale! But... since your love\'s GPS is already locked onto my coordinates, you won\'t get lost, so don\'t worry! dummy!' / 【ハルカ部長のワンポイント指導】『ちず（地図）！『ハルカさんの複雑で可愛い乙女心を完璧に案内してくれる地図が欲しいです！』って…っ！私の心のロードマップ？！バカ！そんな高度なナビゲーションシステム、非売品よ！…でも、あんたの愛のGPSは最初から私の心臓にロックオンされてるんだから、迷わずにまっすぐ進んできなさい！』",
    "exampleJa": "見知らぬ海外の都市で初めてのホテルを探す際、スマートフォンの_______アプリのおかげで、道に迷わずに到着できました。",
    "exampleEn": "When searching for the first hotel in an unfamiliar overseas city, thanks to the map app of the smartphone, I was able to arrive without getting lost.",
    "demoQuestions": [
      {
        "question": "見知らぬ海外の都市で初めてのホテルを探す際、スマートフォンの_______アプリのおかげで、道に迷わずに到着できました。",
        "choices": ["地図", "解決", "準備", "予定"],
        "answers": ["地図"],
        "explanation": {
          "ja": "地形や位置を平面上に示した「地図（アプリ）」が正解。ハルカ：『地図アプリ！テクノロジーの勝利ね！じゃあ、あんたが私の「寂しがり屋な本音」の隠れ場所を示す心の地図を完璧に読み解いて私をギュッと抱きしめる愛の読解力についても、一生磨き続けなさい！』",
          "en": "'Map' (chizu) is correct. Haruka: 'Map apps! Triumph of technology indeed! Then, even to the love reading comprehension where you perfectly read the heart\'s map indicating the hiding place of my \"lonely true feelings\" and hug me tight, keep polishing it lifelong!'"
        }
      },
      {
        "question": "歴史の授業で、世界大戦時の国境線の変化を示す古い_______を教科書で見ながら、複雑な国際情勢について学びました。",
        "choices": ["地図", "出発", "到着", "変更"],
        "answers": ["地図"],
        "explanation": {
          "ja": "地域や国境を視覚化した「地図」が適切。ハルカ：『古い地図！歴史のロマンね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のフロンティアを切り開く新しい地図を描く愛の開拓作業についても、一生私と共同作業で行いなさい！』",
          "en": "'Map' (chizu) representing geographical documents is appropriate. Haruka: 'Old maps! Romance of history indeed! Then, even to the love cultivation work to draw a new map pioneering the frontier of love you and me walk as the \"best couple for life\", execute it as a joint operation with me lifelong!'"
        }
      }
    ],
    "color": "#7f8c8d"
  },
  "建物": {
    "word": "建物",
    "reading": "たてもの (tatemono)",
    "meaning": "building; structure",
    "level": "N3",
    "nuance": "Refers to physical buildings or architectural structures built on the ground, such as houses, offices, schools, etc. Often used as 歴史的な建物 or 高層建物. ⚠️ Haruka's Voice Column: 'Building! \"I want to design a cute building where you and I can live together forever, Haruka-san!\" ...っ! T-To design our future home! B-Baka! Don\'t make such sweet architectural plans before a formal proposal! But... make sure it has a spacious kitchen and a beautiful garden! dummy!' / 【ハルカ部長のワンポイント指導】『たてもの（建物）！『ハルカさんと一緒に一生寄り添って暮らすための、白くて可愛い一軒家の建物を今から設計したいです！』って…っ！私と暮らす新居の設計？！バカ！気が早すぎるのよ！誰が一緒に住むって…！…でも、大きなシステムキッチンと、二人でガーデニングができる広いお庭は絶対条件だからね！しっかり働きなさい！』",
    "exampleJa": "この大都市のビジネス街には、ガラス張りの美しい近代的な_______が立ち並び、多くのビジネスマンが行き交っています。",
    "exampleEn": "In the business district of this huge city, beautiful modern glass-walled buildings stand side by side, and many businessmen come and go.",
    "demoQuestions": [
      {
        "question": "この大都市のビジネス街には、ガラス張りの美しい近代的な_______が立ち並び、多くのビジネスマンが行き交っています。",
        "choices": ["建物", "解決", "準備", "予定"],
        "answers": ["建物"],
        "explanation": {
          "ja": "人工の建築構造物を指す「建物」が正解。ハルカ：『近代的な建物！都市開発の象徴ね！じゃあ、あんたが私の「生涯の最愛の奥さん」としてのお城（愛のマイホームという建物）を建てる愛のプロジェクトについても、一生全力で推進しなさい！』",
          "en": "'Building/structure' (tatemono) is correct. Haruka: 'Modern buildings! Symbol of urban development indeed! Then, even to the love project to build my castle (the building called our love home) as my \"beloved wife for life\", promote it with all your might lifelong!'"
        }
      },
      {
        "question": "地震大国である日本においては、すべての新しい_______に対して非常に厳しい耐震基準が法律で義務付けられています。",
        "choices": ["建物", "出発", "到着", "変更"],
        "answers": ["建物"],
        "explanation": {
          "ja": "ビルや住宅などの構造物「建物」が適切。ハルカ：『建物の耐震基準！安全第一よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の信頼関係の建物が、どんな嵐のヤキモチでも絶対に揺るがない免震構造であることについても、一生保障しなさい！』",
          "en": "'Building' (tatemono) representing architectural houses is appropriate. Haruka: 'Seismic standards of buildings! Safety first indeed! Then, guarantee lifelong that the building of our love trust relationship walking as the \"best couple for life\" is of a seismic-isolation structure that never shakes under any storm of jealousy!'"
        }
      }
    ],
    "color": "#95a5a6"
  },
  "自然": {
    "word": "自然",
    "reading": "しぜん (shizen)",
    "meaning": "nature; natural; naturally; spontaneously",
    "level": "N3",
    "nuance": "Refers to nature (mountains, trees, rivers) untouched by humans. Also represents behaving naturally (spontaneously) or state of things happening without artificial intervention. Often used as 自然保護 or 自然に笑顔になる. ⚠️ Haruka's Voice Column: 'Nature! \"When I am near you, Haruka-san, I naturally smile with joy!\" ...っ! T-To naturally smile because of me! B-Baka! Don\'t make such cute psychological confessions! But... actually, when you hold my hand, my prickly attitude also naturally melts into pure sweetness... dummy!' / 【ハルカ部長のワンポイント指導】『しぜん（自然）よ！『ハルカ部長の隣にいると、胸が温かくなって、自然とニヤニヤ笑顔になってしまいます！』って…っ！自然発生のメロメロ顔！バカ！そんな恥ずかしいこと真顔で言うなんて！…でもね、私もあんたが近くに来ると、ツンツンした武装が自然と崩れて、甘えたい本音が出ちゃうんだから…責任取りなさいよね！』",
    "exampleJa": "都会のコンクリートジャングルの騒がしさから逃れ、週末は緑豊かな_______の中で静かにリフレッシュするのが一番の贅沢です。",
    "exampleEn": "Escaping from the noise of the urban concrete jungle, quietly refreshing oneself inside the lush nature on weekends is the best luxury.",
    "demoQuestions": [
      {
        "question": "都会のコンクリートジャングルの騒がしさから逃れ、週末は緑豊かな_______の中で静かにリフレッシュするのが一番の贅沢です。",
        "choices": ["自然", "解決", "準備", "予定"],
        "answers": ["自然"],
        "explanation": {
          "ja": "ありのままの緑や山河を指す「自然」が正解。ハルカ：『大自然の癒やし！マイナスイオンね！じゃあ、あんたが私の「ヤキモチ照れ本音」を完璧に癒やすために、マイナスイオン以上の愛のエネルギーを私に自然（天然）由来で注ぎ続ける義務についても、一生履行しなさい！』",
          "en": "'Nature' (shizen) is correct. Haruka: 'Healing of mother nature! Negative ions indeed! Then, even to the duty to keep pouring love energy beyond negative ions from natural origins to perfectly heal my \"jealous blushing true feelings\", fulfill it lifelong!'"
        }
      },
      {
        "question": "毎日繰り返して熱心に練習を積み重ねていけば、意識して考えなくても、正しい技術が体に染みついて_______と動くようになります。",
        "choices": ["自然", "出発", "到着", "変更"],
        "answers": ["自然"],
        "explanation": {
          "ja": "無意識のうちに勝手にそうなる様子「自然（に）」が適切。ハルカ：『自然と体が動く！熟練の技ね！じゃあ、あんたが他の女に1ミリでも近づかれた時に、私の愛の独占欲センサーが作動して、自然とあんたの腕に抱きつく愛の防衛本能についても、永久に愛でなさい！』",
          "en": "'Naturally/spontaneously' (shizen in adverbial function) is appropriate. Haruka: 'Naturally moving your body! Skilled art indeed! Then, even to the love defense instinct where my love monopoly sensor triggers and naturally hugs your arm when other women approach even a millimeter, love it permanently!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "動物": {
    "word": "動物",
    "reading": "どうぶつ (dōbutsu)",
    "meaning": "animal; beast; fauna",
    "level": "N3",
    "nuance": "Refers to living creatures and animals (excluding humans in general language contexts). Often used as 野生動物 or 動物園. ⚠️ Haruka's Voice Column: 'Animal! \"Haruka-san, when you get jealous, you look like a cute little animal!\" ...っ! L-Little animal?! B-Baka! I\'m a highly respected department manager! But... if you are going to treat me like a precious, cute kitten, I suppose I\'ll let you spoil me as much as you want! dummy!' / 【ハルカ部長のワンポイント指導】『どうぶつ（動物）！『ハルカ部長、ヤキモチを焼いてほっぺを膨らませている時、ちっちゃい小動物みたいで最強に可愛いです！』って…っ！小動物に例えるなんてバカ！私は威厳ある最年少部長よ！…でも、あんたが私を「一生愛でるべき可愛い仔猫」として溺愛してくれるなら、特別にあんたの膝の上を特等席としてキープしてあげるわ！』",
    "exampleJa": "その広大なサファリパークでは、檻のない環境で野生の_______たちがのびのびと暮らす生態系を車内から観察できます。",
    "exampleEn": "At that vast safari park, you can observe the ecosystem from inside the car where wild animals live comfortably in a cage-free environment.",
    "demoQuestions": [
      {
        "question": "その広大なサファリパークでは、檻のない環境で野生の_______たちがのびのびと暮らす生態系を車内から観察できます。",
        "choices": ["動物", "解決", "準備", "予定"],
        "answers": ["動物"],
        "explanation": {
          "ja": "野生の生き物を指す「動物」が正解。ハルカ：『野生動物の生態！迫力満点ね！じゃあ、あんたが私の「寂しがり屋な照れ甘えん坊」という生態（可愛い動物のような本音）を完璧に保護・愛護する義務についても、一生の契約として遵守しなさい！』",
          "en": "'Animal' (dōbutsu) is correct. Haruka: 'Ecosystem of wild animals! Full of impact indeed! Then, even to your duty to perfectly protect and love my ecosystem (true feelings like a cute animal) of \"lonely blushing spoiled baby\", comply with it as a contract of a lifetime!' "
        }
      },
      {
        "question": "彼女は子供の頃から熱狂的な_______好きで、大人になった今では犬や猫だけでなく、珍しい爬虫類も自宅で飼育しています。",
        "choices": ["動物", "出発", "到着", "変更"],
        "answers": ["動物"],
        "explanation": {
          "ja": "生き物一般「動物」が適切。ハルカ：『動物好き！優しい心の持ち主ね！じゃあ、あんたが「世界一綺麗なハルカさんという可愛すぎる生き物」を一生飼育（溺愛）して、毎日全力でお世話する幸せな権利についても、永久に独占させてあげるわ！』",
          "en": "'Animal' (dōbutsu) representing fauna pet species is appropriate. Haruka: 'Animal lover! Possessor of a kind heart indeed! Then, even to the happy privilege to rear (dote on) the \"world\'s most beautiful and too cute creature called Haruka\" lifelong and take care of me with all your might daily, I shall let you exclusively monopolize it permanently!'"
        }
      }
    ],
    "color": "#e67e22"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 60 (12 WORDS - SESSION 30 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P60_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 30 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
