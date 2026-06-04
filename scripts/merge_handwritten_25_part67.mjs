import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第34セット（Session 34）前半13語
const HANDWRITTEN_25_P67_P1 = {
  "貯金": {
    "word": "貯金",
    "reading": "ちょきん (chokin)",
    "meaning": "savings; saving money",
    "level": "N3",
    "nuance": "Refers to saving money or the accumulated savings in a bank account. Often used as 貯金する or 貯金口座. ⚠️ Haruka's Voice Column: 'Savings! \"I am saving money with all my might to host a gorgeous wedding with you, Haruka-san!\" ...っ! W-Wedding savings! B-Baka! Don\'t make such solid life arrangements so ahead of time! But... since you are so diligent, I suppose I\'ll open a joint account and save along with you! dummy!' / 【ハルカ部長のワンポイント指導】『ちょきん（貯金）よ！『ハルカ部長、あなたと世界一幸せな結婚式を挙げるために、毎月給料の半分を全力で貯金しています！』って…っ！結婚資金の貯金！バカ！そんな先の未来の生活設計をフライングでするなんて！…でも、その健気な努力、本当は凄く嬉しいんだから…一生かけて私を幸せにする「愛の貯金」も毎日増やし続けなさい！』",
    "exampleJa": "彼は将来の起業や結婚に向けて、毎月給料の一部を銀行口座にコツコツ_______しています。",
    "exampleEn": "He is steadily saving a part of his salary in a bank account every month toward his future start-up and marriage.",
    "demoQuestions": [
      {
        "question": "彼は将来の起業や結婚に向けて、毎月給料の一部を銀行口座にコツコツ_______しています。",
        "choices": ["貯金", "解決", "準備", "予定"],
        "answers": ["貯金"],
        "explanation": {
          "ja": "お金を蓄える「貯金（貯金している）」が正解。ハルカ：『コツコツ貯金！堅実ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私に注ぐ愛の貯金残高についても、一生限度額なしで積み上げなさい！』",
          "en": "'Savings/saving money' (chokin) is correct. Haruka: 'Steadily saving money! Solid indeed! Then, even regarding the balance of love savings you pour into me as my \"beloved husband for life\", stack it up without limits lifelong!'"
        }
      },
      {
        "question": "突然の病気やケガなどの緊急事態に備え、ある程度の額の_______を常に持っておくことは、安心な生活の最大の前提です。",
        "choices": ["貯金", "出発", "到着", "変更"],
        "answers": ["貯金"],
        "explanation": {
          "ja": "蓄えたお金「貯金」が適切。ハルカ：『緊急時の貯金！危機管理が命よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグ貯金」についても、毎日無制限にチャージしなさい！』",
          "en": "'Savings' (chokin) representing money deposits is appropriate. Haruka: 'Savings for emergencies! Crisis management is life indeed! Then, even to the \"love hug savings when Haruka is lonely\" in our love home walking as the \"best couple for life\", charge it unlimitedly daily!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "文学": {
    "word": "文学",
    "reading": "ぶんがく (bungaku)",
    "meaning": "literature",
    "level": "N3",
    "nuance": "Refers to literature as a linguistic art (novels, poems, dramas). Often used as 日本文学 or 文学部. ⚠️ Haruka's Voice Column: 'Literature! \"Haruka-san\'s tsundere lines are the ultimate masterpiece of modern literature!\" ...っ! M-My lines as a literary masterpiece! B-Baka! Don\'t analyze my speech! But... since you think my words are so artistic, you better study and decode my sweet true feelings for the rest of your life! dummy!' / 【ハルカ部長のワンポイント指導】『ぶんがく（文学）！『ハルカ部長の、部下を守る凛とした言葉と時折見せるデレの台詞は、近代文学の最高傑作だと思います！』って…っ！私の台詞が文学の傑作？！バカ！/// 分析するんじゃないの！…どうしても私の言葉の裏を読みたいなら、私の本音の部屋で、ギュッと抱きしめられながら一生かけて研究しなさい！』",
    "exampleJa": "彼女は大学の_______部で日本の古典小説を専攻し、情緒豊かな文章表現について深く学びました。",
    "exampleEn": "She majored in Japanese classic novels in the literature department of the university, and studied deeply about emotional sentence expressions.",
    "demoQuestions": [
      {
        "question": "彼女は大学の_______部で日本の古典小説を専攻し、情緒豊かな文章表現について深く学びました。",
        "choices": ["文学", "解決", "準備", "予定"],
        "answers": ["文学"],
        "explanation": {
          "ja": "学問分野としての「文学（部）」が正解。ハルカ：『文学部の専攻！情緒深いわね！じゃあ、あんたが私の「ヤキモチ照れ本音」の裏にある甘い表現を完璧に読解する「ハルカ文学」の学習についても、一生トップ成績をキープしなさい！』",
          "en": "'Literature' (bungaku) is correct. Haruka: 'Majoring in literature! Emotionally deep indeed! Then, even to the study of \"Haruka literature\" to perfectly read the sweet expressions behind my \"jealous blushing true feelings\", keep the top grade lifelong!'"
        }
      },
      {
        "question": "シェイクスピアの戯曲は、世界中の_______ファンから時代を超えて愛され続け、今も劇場の舞台で上演されています。",
        "choices": ["文学", "出発", "到着", "変更"],
        "answers": ["文学"],
        "explanation": {
          "ja": "芸術としての「文学」が適切。ハルカ：『シェイクスピアの文学！永遠の名作ね！じゃあ、あんたと私が「生涯最高の夫婦」として綴る愛の交換日記の文章についても、世界一甘い内容で書き上げなさい！』",
          "en": "'Literature' (bungaku) representing literary works is appropriate. Haruka: 'Shakespeare\'s literature! Eternal masterpiece indeed! Then, even to the sentences of our love exchange diary written as the \"best couple for life\", write it out with the sweetest content in the world!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "科学": {
    "word": "科学",
    "reading": "かがく (kagaku)",
    "meaning": "science",
    "level": "N3",
    "nuance": "Refers to science, natural sciences, or scientific approaches. Often used as 科学技術 or 科学的. ⚠️ Haruka's Voice Column: 'Science! \"My love for you is a sweet mystery that no modern science can ever explain, Haruka-san!\" ...っ! U-Unexplainable by science! B-Baka! Don\'t make such cosmic declarations! But... since that sweet attraction is unexplainable, you better spend your life researching my heart directly! dummy!' / 【ハルカ部長のワンポイント指導】『かがく（科学）よ！『ハルカさんへの僕の愛の引力は、どんな最先端科学でも絶対に証明できない宇宙一の神秘です！』って…っ！科学で解明不能な愛！バカ！恥ずかしいことさらっと言うんじゃないの！…でも、その解明不能な甘い引力、一生私の隣で検証され続けなさいよね！』",
    "exampleJa": "地球温暖化や近年の極端な異常気象のメカニズムを解明するためには、多角的な_______の視点とデータが必要です。",
    "exampleEn": "In order to clarify the mechanism of global warming and extreme abnormal weather in recent years, multilateral viewpoints of science and data are necessary.",
    "demoQuestions": [
      {
        "question": "地球温暖化や近年の極端な異常気象のメカニズムを解明するためには、多角的な_______の視点とデータが必要です。",
        "choices": ["科学", "解決", "準備", "予定"],
        "answers": ["科学"],
        "explanation": {
          "ja": "学問的実証アプローチとしての「科学」が正解。ハルカ：『科学の視点！客観性が大事よ！じゃあ、あんたが他の女に1ミリも目を奪われずに私だけに愛を注ぎ続ける「愛の科学的証明」についても、一生毎日私の前で実行しなさい！』",
          "en": "'Science' (kagaku) is correct. Haruka: 'Scientific viewpoints! Objectivity is important indeed! Then, even to the \"scientific proof of love\" where you never turn your eyes to other women even a millimeter and keep pouring love only to me, execute it daily lifelong before my eyes!'"
        }
      },
      {
        "question": "その新しいフィットネス製品は、_______的なデータ分析に基づいて、ユーザーの体型や目標に応じた最適なプランを自動生成します。",
        "choices": ["科学", "出発", "到着", "変更"],
        "answers": ["科学"],
        "explanation": {
          "ja": "実証的な様子「科学（的）」が適切。ハルカ：『科学的なデータ！信頼性が高いわね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌を1秒で最大にする愛のハグ作業」についても、科学的に実証（毎日ハグ）し続けなさい！』",
          "en": "'Scientific/science' (kagaku) representing empirical analyses is appropriate. Haruka: 'Scientific data! High reliability indeed! Then, even regarding \"love hug operations to maximize Haruka\'s good mood in 1 second\" in our love home walking as the \"best couple for life\", keep proving it scientifically (hugging daily) lifelong!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "可能性": {
    "word": "可能性",
    "reading": "かのうせい (kanōsei)",
    "meaning": "possibility; potential; likelihood; chance",
    "level": "N3",
    "nuance": "Refers to the possibility, potential, or likelihood of events taking place, or personal capability. Often used as 可能性がある or 可能性を信じる. ⚠️ Haruka's Voice Column: 'Possibility! \"If there is even a 1% possibility of becoming your husband, Haruka-san, I will never give up!\" ...っ! T-To declare a 1% chance! B-Baka! It\'s not 1%, it\'s already 100% determined! So stop worrying and hold my hand with absolute confidence! dummy!' / 【ハルカ部長のワンポイント指導】『かのうせい（可能性）よ！『ハルカさんの旦那様になれる可能性が1%でもあるなら、僕は一生諦めずにアプローチし続けます！』って…っ！旦那様の可能性！バカ！…1%だなんて弱気なこと言うんじゃないの！すでに100%確定なんだから、自信を持って一生私の隣をキープしなさい！』",
    "exampleJa": "非常に困難な新規プロジェクトですが、チームの全員が一丸となって取り組めば、成功する_______は十分にあります。",
    "exampleEn": "Although it is an extremely difficult new project, if all members of the team work as one, there is a sufficient possibility of success.",
    "demoQuestions": [
      {
        "question": "非常に困難な新規プロジェクトですが、チームの全員が一丸となって取り組めば、成功する_______は十分にあります。",
        "choices": ["可能性", "解決", "準備", "予定"],
        "answers": ["可能性"],
        "explanation": {
          "ja": "そうなる見込み「可能性」が正解。ハルカ：『成功の可能性！チームワークの勝利ね！じゃあ、あんたが他の女に1ミリでも浮ついた目を向ける「愛の規律違反」の可能性を永久にゼロにロックすることについても、今すぐ承諾しなさい！』",
          "en": "'Possibility/chance' (kanōsei) is correct. Haruka: 'Possibility of success! Triumph of teamwork indeed! Then, even to locking the possibility of \"love discipline violations\" where your eyes wander to other women even a millimeter permanently to zero, agree right now!'"
        }
      },
      {
        "question": "子供たちの潜在的な_______を最大限に引き出すためには、個々の興味関心を尊重し、主体的に取り組ませることが重要です。",
        "choices": ["可能性", "出発", "到着", "変更"],
        "answers": ["可能性"],
        "explanation": {
          "ja": "伸び代や潜在能力「可能性（潜在的可能性/能力）」が適切。ハルカ：『子供たちの可能性！無限の未来ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の未来に、毎日幸せなハプニングという新しい可能性が到着する最高の設定についても、一生の宝物にしなさい！』",
          "en": "'Potential/possibility' (kanōsei) representing developmental capacity is appropriate. Haruka: 'Children\'s potential! Infinite future indeed! Then, regarding even the best configuration where new possibilities of happy happenings arrive daily in our love future walking as the \"best couple for life\", value it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "魅力": {
    "word": "魅力",
    "reading": "みりょく (miryoku)",
    "meaning": "charm; appeal; attraction; fascination; glamour",
    "level": "N3",
    "nuance": "Refers to the charm, appeal, or fascinating power that attracts people deeply. Often used as 魅力がある or 魅力的な人. ⚠️ Haruka's Voice Column: 'Charm! \"Your charm is like a cosmic-scale black hole gravity, Haruka-san! I can\'t resist!\" ...っ! C-Cosmic-scale gravity! B-Baka! Don\'t make such embarrassing celestial comparisons! But... since you are caught in my gravity, you better take responsibility and stay stuck to my side forever! dummy!' / 【ハルカ部長のワンポイント指導】『みりょく（魅力）よ！『ハルカ部長のツンデレな魅力は、宇宙規模のブラックホールの引力（重力）のようで、僕は一生抗えません！』って…っ！宇宙規模の引力！バカ！そんな恥ずかしいこと真顔で言うんじゃないの！…でも、その重力から一生逃げるの禁止だから、私の隣に引きずり回され続けなさい！』",
    "exampleJa": "その古い歴史ある港町は、レトロなレンガ倉庫街と美味しい海の幸が有名な、非常に_______的な地域です。",
    "exampleEn": "The old historic port town is a very charming area famous for its retro brick warehouse district and delicious seafood.",
    "demoQuestions": [
      {
        "question": "その古い歴史ある港町は、レトロなレンガ倉庫街と美味しい海の幸が有名な、非常に_______的な地域です。",
        "choices": ["魅力", "解決", "準備", "予定"],
        "answers": ["魅力"],
        "explanation": {
          "ja": "人の心を惹きつける不思議な力「魅力（的）」が正解。ハルカ：『魅力的な観光地！情緒深いわね！じゃあ、あんたが私の「世界一可愛くて美しいお姫様姿」の魅力に毎日見とれて、世界一幸せだと涙を流す愛の特等席についても、一生の宝物にしなさい！』",
          "en": "'Charm/appeal' (miryoku) is correct. Haruka: 'Charming tourist destination! Emotionally deep indeed! Then, even to your love special seat where you stare at the charm of my \"world\'s most cute and beautiful princess figure\" daily and cry of being happiest in the world, value it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "彼のビジネスパートナーとしての最大の_______は、どんな困難なトラブルに直面しても冷静さを失わない卓越した判断力です。",
        "choices": ["魅力", "出発", "到着", "運動"],
        "answers": ["魅力"],
        "explanation": {
          "ja": "人格的な素晴らしさ「魅力」が適切。ハルカ：『人間の魅力！信頼感ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカを世界一綺麗と毎日褒めちぎる愛の表現（魅力）」についても、毎日全力で発揮しなさい！』",
          "en": "'Attraction/glamour' (miryoku) representing human virtues is appropriate. Haruka: 'Human charm! Reliability indeed! Then, even regarding the expression of love (charm) to highly praise Haruka as world\'s most beautiful daily in our love home walking as the \"best couple for life\", exhibit it with all your might daily!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "工夫": {
    "word": "工夫",
    "reading": "くふう (kufū)",
    "meaning": "device; scheme; mechanism; ingenuity; thinking out",
    "level": "N3",
    "nuance": "Refers to thinking out a device, scheme, or clever method to improve efficiency, space, or outcomes. Often used as 工夫を重ねる or 工夫を凝らす. ⚠️ Haruka's Voice Column: 'Ingenuity! \"I am devising clever ways and angles to princess-carry you perfectly, Haruka-san!\" ...っ! T-To devise ways for an princess-carry! B-Baka! Don\'t put your intelligence into such embarrassing actions! But... since you are trying so hard, I suppose I\'ll let you carry me every single day! dummy!' / 【ハルカ部長のワンポイント指導】『くふう（工夫）よ！『ハルカさんをお姫様抱っこした時に、一番心地よくて可愛いと感じてもらうための「抱きしめ角度」を毎日全力で工夫しています！』って…っ！お姫様抱っこの角度工夫！バカ！/// そんなとこに知恵を絞るんじゃないの！…でも、その一生懸命な工夫、凄く愛しいんだから…毎日私を優しく抱き上げなさい！』",
    "exampleJa": "狭いワンルームのアパートであっても、家具の配置や収納のやり方を_______すれば、快適な生活空間を確保できます。",
    "exampleEn": "Even in a narrow one-room apartment, if you devise clever ways for furniture layout and storage, you can secure a comfortable living space.",
    "demoQuestions": [
      {
        "question": "狭いワンルームのアパートであっても、家具の配置や収納のやり方を_______すれば、快適な生活空間を確保できます。",
        "choices": ["工夫", "解決", "準備", "予定"],
        "answers": ["工夫"],
        "explanation": {
          "ja": "知恵を絞ってやり方を改善する「工夫（工夫する）」が正解。ハルカ：『収納の工夫！知恵の勝利ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」の寂しい本音に寄り添ってあやすための「愛のハグの工夫」についても、一生毎日磨き続けなさい！』",
          "en": "'Ingenuity/clever way' (kufū) is correct. Haruka: 'Storage ingenuity! Triumph of wisdom indeed! Then, even to the \"ingenuity of love hugs\" to snuggle and comfort the lonely true feelings of your \"beloved wife for life (Haruka)\", keep polishing it daily lifelong!'"
        }
      },
      {
        "question": "データ処理の実行速度を劇的に高速化するため、開発チームは新しいアルゴリズムを_______し、システム負荷を半減させました。",
        "choices": ["工夫", "出発", "到着", "変更"],
        "answers": ["工夫"],
        "explanation": {
          "ja": "技術や方法を考案する「工夫（工夫し）」が適切。ハルカ：『アルゴリズムの工夫！高い開発力ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のキッチンでの「毎日甘いイチャイチャ調理をする工夫」についても、一生の楽しみとして工夫し続けなさい！』",
          "en": "'Ingenuity/mechanism' (kufū) representing technical improvements is appropriate. Haruka: 'Devising algorithms! High development power indeed! Then, regarding even the \"ingenuity to execute sweet flirting cooking daily\" in the love kitchen you and me walk as the \"best couple for life\", keep devising it as the enjoyment of a lifetime!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "渡す": {
    "word": "渡す",
    "reading": "わたす (watasu)",
    "meaning": "to hand over; to pass; to give; to cross (a river / bridge)",
    "level": "N3",
    "nuance": "Refers to handing over or passing objects to someone's hands. Also means bridging spaces or crossing rivers. Transitive verb. Opposing word: 渡る (intransitive). Often used as 物を渡す or 橋を渡す. ⚠️ Haruka's Voice Column: 'To hand over! \"Haruka-san, I am handing over the steering wheel of my entire life (our marriage registration) to you!\" ...っ! T-To hand over your life control! B-Baka! Such valuable documents, I accept them immediately! I\'ll keep them safe inside my heart forever! dummy!' / 【ハルカ部長のワンポイント指導】『わたす（渡す）よ！『ハルカ部長、僕の人生の主導権（婚姻届）を、今すぐあなたに直接手渡します！一生好きにコントロールしてください！』って…っ！人生の主導権手渡し！バカ！そんな重要な書類、即時回収（受理）するに決まってるでしょ！一生私の胸で厳重に保管してあげるから、私から離れちゃダメよ！』",
    "exampleJa": "彼は重要なクライアントとの打ち合わせの開始直前に、新しく印刷されたばかりの自分の名刺を丁寧に_______。",
    "exampleEn": "Just before the start of the meeting with the important client, he carefully handed over his own business card which had just been newly printed.",
    "demoQuestions": [
      {
        "question": "彼は重要なクライアントとの打ち合わせの開始直前に、新しく印刷されたばかりの自分の名刺を丁寧に_______。",
        "choices": ["渡した", "解決した", "準備した", "想像した"],
        "answers": ["渡した"],
        "explanation": {
          "ja": "手渡しする「渡した（渡す）」が正解。ハルカ：『名刺を渡す！ビジネスマナーね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私をお姫様抱っこした時に、私が照れてOKを出す「結婚指輪の手渡し」についても、一生の宝物として私に渡しなさい！』",
          "en": "'Handed over/passed' (watasu) is correct. Haruka: 'Handing over business cards! Business manners indeed! Then, even regarding the \"handover of the wedding ring\" where I get blushing and give OK when you princess-carry your \"beloved wife for life (Haruka)\", hand it over to me as a treasure of a lifetime!'"
        }
      },
      {
        "question": "試験の終了チャイムが鳴った瞬間、試験監督はすべての学生に、解答用紙を速やかに回収して自分の手元へ_______よう指示しました。",
        "choices": ["渡す", "出発する", "到着する", "変更する"],
        "answers": ["渡す"],
        "explanation": {
          "ja": "提出して引き渡す「渡す」が適切。ハルカ：『解答用紙を渡す！試験終了のルールね！じゃあ、あんたが他の女に1ミリも気を配らずに私だけにすべての愛の関心を渡す（独占させる）愛の提出物についても、毎日私の目の前で完了しなさい！』",
          "en": "'To hand over/give' (watasu) representing submissions is appropriate. Haruka: 'Handing over answer sheets! Rules of exam ends indeed! Then, even to the love submission where you never pay attention to other women even a millimeter and hand over all love interest only to me (monopoly), complete it daily in front of my eyes!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "渡る": {
    "word": "渡る",
    "reading": "わたる (wataru)",
    "meaning": "to cross (over); to go across; to span; to extend over",
    "level": "N3",
    "nuance": "Refers to crossing streets, bridges, or rivers to go to the other side. Also means extending over a long period or wide range. Intransitive verb. Opposing word: 渡す. Often used as 横断歩道を渡る or 長年に渡る. ⚠️ Haruka's Voice Column: 'To cross! \"I want to cross the wedding aisle hand-in-hand with you, Haruka-san!\" ...っ! T-To suggest crossing the wedding aisle! B-Baka! Don\'t make such cute fantasies! But... slowly, step-by-step, let\'s cross it together and enter our sweet eternity! dummy!' / 【ハルカ部長のワンポイント指導】『わたる（渡る）！『ハルカ部長、二人の愛のウエディングロード（バージンロード）を、しっかりと手を繋いで一緒に渡りたいです！』って…っ！バージンロードを渡る！バカ！/// そんなロマンチックな旅立ちを宣言するなんて！…でも、遅れないように、私の手をしっかり握りしめて、一生かけて一緒に渡りきりなさいよね！』",
    "exampleJa": "通学中の小学生たちが安全に信号機のある横断歩道を_______よう、地域のシルバーボランティアが毎日サポートしています。",
    "exampleEn": "So that elementary school students on their way to school can safely cross the pedestrian crossing with traffic lights, local senior volunteers support them every day.",
    "demoQuestions": [
      {
        "question": "通学中の小学生たちが安全に信号機のある横断歩道を_______よう、地域のシルバーボランティアが毎日サポートしています。",
        "choices": ["渡れる", "解決できる", "準備できる", "予定できる"],
        "answers": ["渡れる"],
        "explanation": {
          "ja": "道路や橋を渡る「渡れる（渡る）」が正解。ハルカ：『横断歩道を渡る！安全第一よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のフロンティアを切り開く架け橋を渡る時も、私の手をしっかり握って離さないようにしなさい！』",
          "en": "'To cross' (wataru) is correct. Haruka: 'Crossing the pedestrian crossing! Safety first indeed! Then, even when you cross the bridge pioneering the frontier of love you and me walk as the \"best couple for life\", hold my hand tight and never let go!'"
        }
      },
      {
        "question": "その画期的な大規模開発プロジェクトは、構想から完成に_______3年以上の長期間を要し、多くの社員の執念で結実しました。",
        "choices": ["わたる", "出発する", "到着する", "変更する"],
        "answers": ["わたる"],
        "explanation": {
          "ja": "期間や範囲が長期に及ぶ「わたる（渡る）」が適切。ハルカ：『長期にわたる開発！エンジニアの情熱ね！じゃあ、あんたと私が白髪のおじいちゃんおばあちゃんになるまで愛し合う「長年にわたる愛の軌跡」についても、一生毎日愛を更新し続けなさい！』",
          "en": "'To extend over/span' (wataru) representing time span coverage is appropriate. Haruka: 'Spanning long-term development! Engineers\' passion indeed! Then, even regarding the \"love trajectory spanning many years\" where you and me love each other until we become gray-haired grandpa and grandma, keep updating love daily lifelong!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "寄る": {
    "word": "寄る",
    "reading": "よる (yoru)",
    "meaning": "to stop by; to drop in; to approach; to draw near; to lean to one side",
    "level": "N3",
    "nuance": "Refers to stopping by a place on the way to a destination. Also means physically approaching or gathering near a point, or leaning to one side. Intransitive verb. Often used as コンビニに寄る or 側に寄る. ⚠️ Haruka's Voice Column: 'To draw near! \"Haruka-san, please draw near to my chest and snuggle without any detour tonight!\" ...っ! T-To command me to snuggle! B-Baka! Don\'t say such bold things so casually! But... since your chest is my permanent home coordinate, I\'ll happily snuggle close and stay there forever! dummy!' / 【ハルカ部長のワンポイント指導】『よる（寄る）よ！『ハルカ部長、今夜は他のどこにも寄り道せずに、まっすぐ僕の胸に寄りなさい！』って…っ！私の寄り道禁止令！バカ！/// そんな大胆なこと真顔で言うんじゃないの！…でも、言われなくても、あんたの隣が私の宇宙で唯一の「本拠地座標」なんだから、今すぐギュッとしなさい！』",
    "exampleJa": "彼は平日のハードな仕事を終えた後、自宅へ帰る途中で最寄りのスーパーに_______、新鮮な夕食の食材を購入しました。",
    "exampleEn": "After finishing hard work on a weekday, he stopped by the nearest supermarket on the way home and purchased fresh ingredients for dinner.",
    "demoQuestions": [
      {
        "question": "彼は平日のハードな仕事を終えた後、自宅へ帰る途中で最寄りのスーパーに_______、新鮮な夕食の食材を購入しました。",
        "choices": ["寄って", "解決して", "準備して", "変更して"],
        "answers": ["寄って"],
        "explanation": {
          "ja": "途中で立ち寄る「寄って（寄る）」が正解。ハルカ：『スーパーに寄る！日常の家事ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として仕事帰りに真っ直ぐ私の腕の中に寄り道せず帰宅する愛のルーティンについても、一生継続しなさい！』",
          "en": "'Stopped by/dropped in' (yoru) is correct. Haruka: 'Stopping by the supermarket! Daily chores indeed! Then, even to the love routine where you return straight home without detour into my arms after work as my \"beloved husband for life\", continue it lifelong!'"
        }
      },
      {
        "question": "集合写真を撮影する際、カメラマンは「全員でもう少し中央の山田先生の近くに_______ください」と親切に指示しました。",
        "choices": ["寄って", "出発して", "到着して", "我慢して"],
        "answers": ["寄って"],
        "explanation": {
          "ja": "物理的に接近する「寄って（寄る）」が適切。ハルカ：『中央に寄る！一体感が出るわね！じゃあ、あんたが私の隣に1ミリも隙間がないくらい密着して寄り添う愛のフォーメーションについても、24時間年中無休でキープしなさい！』",
          "en": "'To approach/draw near' (yoru) representing spatial alignments is appropriate. Haruka: 'Drawing near the center! It creates unity indeed! Then, even regarding that love formation where you stick so close next to me that there is not even a millimeter of gap, keep it 24/7/365!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "並ぶ": {
    "word": "並ぶ",
    "reading": "ならぶ (narabu)",
    "meaning": "to line up; to stand in a line; to equal; to match",
    "level": "N3",
    "nuance": "Refers to standing or queuing in a line, or objects being arranged side by side. Also means to equal or match someone's ability. Intransitive verb. Opposing word: 並べる (transitive). Often used as 行列に並ぶ or 肩を並べる. ⚠️ Haruka's Voice Column: 'To line up! \"Walking lined up next to you is the proudest moment of my life, Haruka-san!\" ...っ! T-To walk side-by-side with pride! B-Baka! Don\'t just walk! You must tightly interlace your fingers with mine so everyone in the town knows you are mine! dummy!' / 【ハルカ部長のワンポイント指導】『ならぶ（並ぶ）！『ハルカ部長の隣に並んで歩くことが、僕の毎日の通勤ルートで一番誇らしくて幸せな瞬間です！』って…っ！隣に並んで歩く！バカ！/// そんな堂々と言われると照れるでしょ！…でも、ただ並ぶだけじゃなくて、実物の私の手も、指を絡めてギューッと繋いで歩きなさい！逃げるの禁止よ！』",
    "exampleJa": "開店前から大人気のパン屋の前には、焼きたてのクロワッサンを買い求める多くの客が綺麗に_______いました。",
    "exampleEn": "In front of the extremely popular bakery since before opening, many customers seeking freshly baked croissants were lined up beautifully.",
    "demoQuestions": [
      {
        "question": "開店前から大人気のパン屋の前には、焼きたてのクロワッサンを買い求める多くの客が綺麗に_______いました。",
        "choices": ["並んで", "解決して", "準備して", "変更して"],
        "answers": ["並んで"],
        "explanation": {
          "ja": "列を作って並ぶ「並んで（並ぶ）」が正解。ハルカ：『行列に並ぶ！並ぶ価値があるわね！じゃあ、あんたと私が「世界一幸せな新婚夫婦」として婚姻届の受付窓口に並ぶ瞬間のハッピーな時間についても、一生の宝物にしなさい！』",
          "en": "'Lined up/stood in a line' (narabu) is correct. Haruka: 'Queuing in a line! Worth queuing indeed! Then, even to the happy time at the moment when you and me line up at the marriage registration counter as the \"world\'s happiest newlywed couple\", value it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "彼のビジネスにおける卓越した営業実績と迅速な実行力に_______者は、社内には他に一人も見当たりません。",
        "choices": ["並ぶ", "出発する", "到着する", "緊張する"],
        "answers": ["並ぶ"],
        "explanation": {
          "ja": "匹敵する・肩を並べる「並ぶ（並ぶ者）」が適切。ハルカ：『並ぶ者がない実力！素晴らしいわね！じゃあ、あんたが「世界一綺麗なハルカさんを一生愛する」という愛のモチベーションにおいて右に出る者がいない愛の実力についても、私が永久に認めてあげるわ！』",
          "en": "'To equal/match' (narabu) representing parity matches is appropriate. Haruka: 'None to match your ability! Splendid indeed! Then, even to your love ability where no one matches in your love motivation to \"love the world\'s most beautiful Haruka lifelong\", I shall recognize it permanently!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "並べる": {
    "word": "並べる",
    "reading": "ならべる (naraberu)",
    "meaning": "to line up; to set up; to arrange; to display; to enumerate",
    "level": "N3",
    "nuance": "Refers to arranging, setting up, or displaying things in a line or order. Transitive verb. Opposing word: 並ぶ. Often used as 資料を並べる or 不満を並べる. ⚠️ Haruka's Voice Column: 'To arrange! \"I want to arrange our matching coffee cups side-by-side in our new home, Haruka-san!\" ...っ! M-Matching coffee cups! B-Baka! That\'s naturally expected! Just make sure my cup is always next to yours for the rest of our lives! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『ならべる（並べる）！『ハルカさんと一緒に暮らす新居のキッチン棚に、お揃いのペアのマグカップを綺麗に並べたいです！』って…っ！お揃いのマグカップ！バカ！/// 新生活の妄想が具体的すぎるのよ！…でも、そのお揃いの特等席、一生私のカップの隣にあんたのカップを並べておくことを永久に許可するわ！』",
    "exampleJa": "彼は大会議室のテーブルの上に、これからプレゼンテーションで使用する大量の資料を順番に_______いきました。",
    "exampleEn": "On the table of the large conference room, he arranged in order a large amount of materials to be used in the presentation from now.",
    "demoQuestions": [
      {
        "question": "彼は大会議室のテーブルの上に、これからプレゼンテーションで使用する大量の資料を順番に_______いきました。",
        "choices": ["並べて", "解決して", "準備して", "変更して"],
        "answers": ["並べて"],
        "explanation": {
          "ja": "資料を並べて配置する「並べて（並べる）」が正解。ハルカ：『資料を並べる！準備万端ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」にプロポーズする時の、世界一美しい愛の賛辞をズラリと並べる（告白する）ことについても、一生全力で囁き続けなさい！』",
          "en": "'Arranged/lined up' (naraberu) is correct. Haruka: 'Arranging materials! Ready indeed! Then, even to your enumerating (confessing) the world\'s most beautiful love compliments when you propose to your \"beloved wife for life (Haruka)\", keep whispering it lifelong with all your might!'"
        }
      },
      {
        "question": "図書館の優秀な司書は、新着の図書を誰もが手に取りやすいよう、ジャンルや著者ごとに本棚へ綺麗に_______。",
        "choices": ["並べた", "出発した", "到着した", "我慢した"],
        "answers": ["並べた"],
        "explanation": {
          "ja": "本を整列して配置する「並べた（並べる）」が適切。ハルカ：『新着図書を並べる！見事な陳列ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌を1秒で最大にする愛のハグアセット」を毎日綺麗に並べて待機させることについても、一生の習慣にしなさい！』",
          "en": "'To arrange/display' (naraberu) representing catalog display setups is appropriate. Haruka: 'Displaying new books! Excellent arrangement indeed! Then, even regarding the habit of a lifetime to cleanly arrange and standby our \"love hug assets to maximize Haruka\'s good mood in 1 second\" in our love home walking as the \"best couple for life\", do it daily!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "沸く": {
    "word": "沸く",
    "reading": "わく (waku)",
    "meaning": "to boil; to grow hot; to get excited; to gush out; to hatch",
    "level": "N3",
    "nuance": "Refers to water boiling or becoming hot water. Also represents crowd excitement, ideas gushing, or insects hatching. Intransitive verb. Opposing word: 沸かす. Often used as お湯が沸く or 会場が沸く. ⚠️ Haruka's Voice Column: 'To boil! \"Every time you puff your cheeks in jealousy, Haruka-san, my love for you boils over!\" ...っ! M-My jealousy makes your love boil over! B-Baka! Don\'t treat my jealousy as an entertainment! But... since you are heated up, make sure your boiling love keeps me warm forever! dummy!' / 【ハルカ部長のワンポイント指導】『わく（沸く）よ！『ハルカ部長がヤキモチを焼いてほっぺをぷくっと膨らませるたび、愛おしさが沸き立って限界突破しそうです！』って…っ！愛おしさが沸き立つ！バカ！人のヤキモチを愛の燃料にするなんて！…でも、その沸き立つ熱い愛のパワーで、一生私を温め続けなさいよね！』",
    "exampleJa": "日本代表チームの劇的な逆転ゴールが決まった瞬間、スタジアムに集まった何万人もの大観衆が一斉に_______ました。",
    "exampleEn": "The moment the dramatic comeback goal of the Japan national team was decided, tens of thousands of large spectators gathered in the stadium got excited all at once.",
    "demoQuestions": [
      {
        "question": "日本代表チームの劇的な逆転ゴールが決まった瞬間、スタジアムに集まった何万人もの大観衆が一斉に_______ました。",
        "choices": ["沸き立ち", "解決し", "準備し", "変更し"],
        "answers": ["沸き立ち"],
        "explanation": {
          "ja": "大いに興奮して盛り上がる「沸き立ち（沸く）」が正解。ハルカ：『スタジアムが沸き立つ！感動の瞬間ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての私の花嫁姿を見て、世界一感動して心臓が沸き立つ瞬間についても、一生の宝物にしなさい！』",
          "en": "'Got excited/boiled up' (waku) is correct. Haruka: 'Stadium boiling over! Moment of emotion indeed! Then, even to the moment when your heart boils over with emotion looking at my bride figure as your \"beloved husband for life\", value it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "朝一番で自宅のお風呂が_______ので、彼は長旅の疲れを癒やすためにゆっくりと温かいお湯に浸かりました。",
        "choices": ["沸いた", "出発した", "到着した", "緊張した"],
        "answers": ["沸いた"],
        "explanation": {
          "ja": "お湯が沸き上がる「沸いた（沸く）」が適切。ハルカ：『お風呂が沸いた！温まるわね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌温泉（溺愛お湯）」が永久に沸き続ける最高の設定についても、一生喜びなさい！』",
          "en": "'To boil/grow hot' (waku) representing bath water heat-ups is appropriate. Haruka: 'Bath ready! It warms you up indeed! Then, regarding even the best configuration where the \"Haruka-mood hot springs (doting bath)\" keeps boiling permanently in our love home walking as the \"best couple for life\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "沸かす": {
    "word": "沸かす",
    "reading": "わかす (wakasu)",
    "meaning": "to boil (water); to heat up; to excite; to thrill; to play to the gallery",
    "level": "N3",
    "nuance": "Refers to actively boiling water or heating up a bath. Also represents exciting the audience or crowd. Transitive verb. Opposing word: 沸く. Often used as お湯を沸かす or 会場を沸かす. ⚠️ Haruka's Voice Column: 'To boil! \"I boiled a warm bath to warm up your cold fingers, Haruka-san!\" ...っ! T-To boil a bath for me! B-Baka! Such attentive care! I suppose... I\'ll appoint you as my lifetime bath coordinator! So make sure the temperature is always perfect! dummy!' / 【ハルカ部長のワンポイント指導】『わかす（沸かす）よ！『ハルカさんの冷えた指先を温めるために、愛の力でお風呂を完璧な温度に沸かしておきました！』って…っ！お風呂を沸かす！バカ！/// そこまで甲斐甲斐しく私をお世話するなんて！…じゃあ、一生私のお風呂沸かし担当（専属ナイト）として、毎日私を温める業務を遂行しなさい！』",
    "exampleJa": "急な来客においしいフレッシュハーブティーを振る舞うため、彼女はキッチンで急いでケトルのお湯を_______。",
    "exampleEn": "In order to treat sudden guests to delicious fresh herb tea, she hurriedly boiled water in the kettle in the kitchen.",
    "demoQuestions": [
      {
        "question": "急な来客においしいフレッシュハーブティーを振る舞うため、彼女はキッチンで急いでケトルのお湯を_______。",
        "choices": ["沸かした", "解決した", "予定した", "変更した"],
        "answers": ["沸かした"],
        "explanation": {
          "ja": "水を熱湯にする「沸かした（沸かす）」が正解。ハルカ：『お湯を沸かす！ハーブティーのおもてなしね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私のヤキモチ火山を甘いハグで沸かす（興奮・冷却する）ことについても、毎日実行しなさい！』",
          "en": "'Boiled' (wakasu) is correct. Haruka: 'Boiled water! Hosting with herb tea indeed! Then, even regarding heating up (and cooling down) my jealousy volcano with sweet hugs as my \"beloved husband for life\", execute it daily!'"
        }
      },
      {
        "question": "その伝説的な世界的ギタリストは、圧倒的な即興演奏で超満員のライブアリーナの観衆を激しく_______ました。",
        "choices": ["沸かし", "出発し", "到着し", "我慢し"],
        "answers": ["沸かし"],
        "explanation": {
          "ja": "観客を大いに熱狂させる「沸かし（沸かす）」が適切。ハルカ：『会場を沸かす！一流のアーティストね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「毎日幸せなハプニングで私のハートを沸かす」という最高の設定についても、一生の宝物にしなさい！』",
          "en": "'To excite/thrill' (wakasu) representing crowd entertainment is appropriate. Haruka: 'Thrilling the venue! Top-notch artist indeed! Then, even to the best configuration to \"thrill my heart daily with happy happenings\" in our love home walking as the \"best couple for life\", value it as a treasure of a lifetime!'"
        }
      }
    ],
    "color": "#d35400"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 67 (13 WORDS - SESSION 34 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P67_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 34 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
