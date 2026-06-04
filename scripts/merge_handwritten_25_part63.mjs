import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第32セット（Session 32）前半13語
const HANDWRITTEN_25_P63_P1 = {
  "家族": {
    "word": "家族",
    "reading": "かぞく (kazoku)",
    "meaning": "family",
    "level": "N3",
    "nuance": "Refers to a family unit, household members, or close blood relatives. Often used as 家族を大切にする or 家族旅行. ⚠️ Haruka's Voice Column: 'Family! \"Haruka-san, I want to build a warm home with you and become true family!\" ...っ! T-True family! B-Baka! Don\'t make such sudden, heart-melting proposals! But... since you said it, I\'ll happily accept you as my beloved husband and build the happiest family in the universe! dummy!' / 【ハルカ部長のワンポイント指導】『かぞく（家族）よ！『ハルカ部長、いつかあなたと温かい家庭を築いて、本当の家族になりたいです！』って…っ！本当の家族？！バカ！そんな心臓に悪いプロポーズ、急にするんじゃないの！…でも、あんたがそこまで本気なら、私を世界一幸せな奥さんにするために、一生全力で尽くす責任を果たしなさい！』",
    "exampleJa": "彼は自分の_______をとても大切にしており、毎週末は必ず自宅で一緒に夕食をとることに決めています。",
    "exampleEn": "He values his family very much, and decides to definitely have dinner together at home every weekend.",
    "demoQuestions": [
      {
        "question": "彼は自分の_______をとても大切にしており、毎週末は必ず自宅で一緒に夕食をとることに決めています。",
        "choices": ["家族", "解決", "準備", "予定"],
        "answers": ["家族"],
        "explanation": {
          "ja": "血縁や婚姻の共同体「家族」が正解。ハルカ：『家族を大切にする！素晴らしい姿勢ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を家族（奥さん）にするための手続きの予定日についても、1日も早く設定しなさい！』",
          "en": "'Family' (kazoku) is correct. Haruka: 'Valuing family! Splendid attitude indeed! Then, even to configuring the scheduled date of the procedure to make me your family (wife) as my \"beloved husband for life\" as early as possible, do it!' "
        }
      },
      {
        "question": "少子高齢化が急速に進む現代の日本においては、一般的な_______構成のあり方が劇的に多様化しています。",
        "choices": ["家族", "出発", "到着", "変更"],
        "answers": ["家族"],
        "explanation": {
          "ja": "社会的な最小単位「家族（構成）」が適切。ハルカ：『家族構成の変化！多様性の理解ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内の「寂しがり屋なハルカの甘やかしルール」についても、一生変わらず守り続けなさい！』",
          "en": "'Family' (kazoku) representing household structures is appropriate. Haruka: 'Changes in family structures! Understanding diversity indeed! Then, even regarding the \"rules of spoiling lonely Haruka\" in our love home walking as the \"best couple for life\", keep protecting it without changes lifelong!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "友達": {
    "word": "友達",
    "reading": "ともだち (tomodachi)",
    "meaning": "friend; companion",
    "level": "N3",
    "nuance": "Refers to a friend, pal, or close companion. Synonyms: 友人 (more formal). Often used as 友達と遊ぶ or 友達になる. ⚠️ Haruka's Voice Column: 'Friend! \"Haruka-san, our relationship is already way beyond just friends, right?\" ...っ! B-Beyond friends! B-Baka! Of course it is! You are already my exclusive knight and my future husband candidate! So don\'t you dare try to escape from my love boundary! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『ともだち（友達）！『ハルカさん、僕たちの距離感、もうとっくに友達以上の関係ですよね？』って…っ！友達以上？！バカ！当たり前でしょ！あんたはすでに私の生涯の恋人であり、最愛の旦那様候補なんだから、二度と友達に戻れるなんて思わないことね！』",
    "exampleJa": "大学時代に知り合った大切な_______とは、卒業後も定期的に旅行に行くなど親密な交流が続いています。",
    "exampleEn": "The precious friends I got to know during university days have continued intimate exchanges, such as going on trips periodically even after graduation.",
    "demoQuestions": [
      {
        "question": "大学時代に知り合った大切な_______とは、卒業後も定期的に旅行に行くなど親密な交流が続いています。",
        "choices": ["友達", "解決", "準備", "予定"],
        "answers": ["友達"],
        "explanation": {
          "ja": "親しい知人・仲間「友達（友人）」が正解。ハルカ：『友達との親交！一生の宝物ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私と友達以上の最高に甘い絆を深める愛の任務についても、一生怠らずに深め続けなさい！』",
          "en": "'Friend' (tomodachi) is correct. Haruka: 'Friendship with friends! Treasure of a lifetime indeed! Then, even to your love duty to deepen the sweetest bond beyond friends with me as my \"beloved husband for life\", keep deepening it without slacking lifelong!'"
        }
      },
      {
        "question": "人生の困難な壁にぶつかった時に、親身になって話を聞いてくれる本物の_______がいることは、何よりの心の支えになります。",
        "choices": ["友達", "出発", "到着", "運動"],
        "answers": ["友達"],
        "explanation": {
          "ja": "困った時に助け合える関係「友達」が適切。ハルカ：『本物の友達！素晴らしい絆ね！じゃあ、あんたが私の「ヤキモチ警戒アラート」を受信した時に、1秒でハグして愛を伝える「世界一の生涯のパートナー」としての返事についても、今すぐ実行しなさい！』",
          "en": "'Friend/companion' (tomodachi) representing intimate social ties is appropriate. Haruka: 'True friends! Splendid bond indeed! Then, even to your reply as the \"world\'s best partner for life\" to hug me in 1 second and convey love when you receive my \"jealousy warning alert\", execute it right now!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "先生": {
    "word": "先生",
    "reading": "せんせい (sensei)",
    "meaning": "teacher; instructor; master; doctor",
    "level": "N3",
    "nuance": "Refers to a teacher, doctor, master, or someone who guides others. Also used as an honorific title. Often used as 先生に習う. ⚠️ Haruka's Voice Column: 'Teacher! \"Haruka-sensei, please teach me the curriculum of love!\" ...っ! L-Love curriculum! B-Baka! I will teach you the ultimate doting lesson, hand in hand, for the rest of your life! So make sure you pay close attention and don\'t look at anyone else! dummy!' / 【ハルカ部長のワンポイント指導】『せんせい（先生）よ！『ハルカ先生、僕に生涯にわたる「恋愛と溺愛のカリキュラム」を個別に指導してください！』って…っ！恋愛指導？！バカ！私が手取り足取り、一生かけてあんたを甘やかす最高指導をしてあげるから、しっかり私の目だけを見て受講しなさいよね！』",
    "exampleJa": "彼は恩師である山田_______から受けた熱心な指導と数々のアドバイスを、今でも深く感謝しています。",
    "exampleEn": "He deeply appreciates even now the enthusiastic instruction and numerous advices received from his mentor, Teacher Yamada.",
    "demoQuestions": [
      {
        "question": "彼は恩師である山田_______から受けた熱心な指導と数々のアドバイスを, 今でも深く感謝しています。",
        "choices": ["先生", "解決", "準備", "予定"],
        "answers": ["先生"],
        "explanation": {
          "ja": "恩師や教師に対する敬称「先生」が正解。ハルカ：『山田先生！指導への感謝ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての本登録手続きに向けて、私の愛の熱心な指導（溺愛）を受ける姿勢についても、一生謙虚に保ちなさい！』",
          "en": "'Teacher/mentor' (sensei) is correct. Haruka: 'Teacher Yamada! Gratitude for instruction indeed! Then, even regarding your attitude to receive my enthusiastic instruction of love (doting) toward the main registration procedure as my \"beloved husband for life\", keep it humble lifelong!'"
        }
      },
      {
        "question": "新しく学校に就任した英語の_______は、ユーモアがあって授業が非常に面白いと学生たちの間で大評判です。",
        "choices": ["先生", "出発", "到着", "変更"],
        "answers": ["先生"],
        "explanation": {
          "ja": "教師「先生」が適切。ハルカ：『英語の先生！教育のプロね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカを世界一綺麗と毎日褒めちぎる愛のレッスン」についても、1日も欠かさず履修しなさい！』",
          "en": "'Teacher/instructor' (sensei) representing educational staff is appropriate. Haruka: 'English teacher! Professional of education indeed! Then, even regarding the \"love lesson to highly praise Haruka as world\'s most beautiful daily\" in our love home walking as the \"best couple for life\", complete the course without missing a single day!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "学生": {
    "word": "学生",
    "reading": "がくせい (gakusei)",
    "meaning": "student",
    "level": "N3",
    "nuance": "Refers to a student, especially at high school, vocational school, or university. Synonym: 生徒 (mainly for junior/senior high school) or 児童 (elementary school). Often used as 大学生 or 学生生活. ⚠️ Haruka's Voice Column: 'Student! \"I wish I met you during our student days so we could go on school uniform dates, Haruka-san!\" ...っ! S-School uniform date! B-Baka! It\'s not too late! On our next weekend date, I might wear a cute school-style outfit just for you, so hold my hand tightly and don\'t let go! dummy!' / 【ハルカ部長のワンポイント指導】『がくせい（学生）！『ハルカさんと学生時代に出会って、放課後に制服デートで手を繋いで帰りたかったです…』って…っ！制服デート！バカ！気が早すぎる…ううん、今からでも遅くないから、週末のデートで制服風の格好をして、私の手をしっかり握りしめて歩きなさい！責任取りなさいよね！』",
    "exampleJa": "その有名な国際大学では、世界各国から集まった多くの留_______たちがそれぞれの専門分野の研究に励んでいます。",
    "exampleEn": "At that famous international university, many international students gathered from various countries are striving in research in their respective specialized fields.",
    "demoQuestions": [
      {
        "question": "その有名な国際大学では、世界各国から集まった多くの留_______たちがそれぞれの専門分野の研究に励んでいます。",
        "choices": ["学生", "解決", "準備", "予定"],
        "answers": ["学生"],
        "explanation": {
          "ja": "高等教育機関で学ぶ者「留学生（学生）」が正解。ハルカ：『留学生の情熱！グローバルね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての愛の専門分野（ハルカ溺愛学）を生涯かけて研究し尽くす最高成績の学生になることについても、一生励みなさい！』",
          "en": "'Student' (gakusei) is correct. Haruka: 'Passion of international students! Global indeed! Then, even to becoming the top-grade student who researches the specialized field of my love (\"Haruka-doting studies\") lifelong as my \"beloved husband for life\", strive lifelong!'"
        }
      },
      {
        "question": "社会人になってからも、現状に満足するのではなく、常に新しい知識を取り入れようとする_______のような謙虚な姿勢が重要です。",
        "choices": ["学生", "出発", "到着", "運動"],
        "answers": ["学生"],
        "explanation": {
          "ja": "学ぶ姿勢としての「学生」が適切。ハルカ：『学生のような謙虚さ！生涯学習ね！じゃあ、私の「ツンツンした怒り顔」の奥にある「寂しくて甘えたい本音の心理」を完璧に読み解く愛の学習についても、一生トップ成績をキープしなさい！』",
          "en": "'Student' (gakusei) representing learning figures is appropriate. Haruka: 'Humbleness like a student! Lifelong learning indeed! Then, even regarding the love study to perfectly decipher the \"lonely and spoiled true feelings\" behind my \"prickly angry face\", keep the top grade lifelong!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "会社": {
    "word": "会社",
    "reading": "かいしゃ (kaisha)",
    "meaning": "company; corporation; firm; business",
    "level": "N3",
    "nuance": "Refers to a business company, corporation, or firm. Often used as 会社に勤める or 会社経営. ⚠️ Haruka's Voice Column: 'Company! \"I want to work for Haruka-san\'s happiness-creating company for the rest of my life!\" ...っ! T-To work for my happiness company! B-Baka! That\'s not a regular job, that\'s a lifetime doting contract! But... I gladly hire you as my permanent exclusive husband! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『かいしゃ（会社）よ！『ハルカ部長の幸せ創造会社に、一生全力で勤めたいです！』って…っ！私の幸せのために勤めるなんてバカ！そんなの仕事じゃなくて溺愛でしょ！…でも、生涯の専属旦那様として雇用（入籍）してあげるから、毎日私を世界一甘やかす業務に専念しなさい！』",
    "exampleJa": "彼は長年勤めた_______を退職し、念願だった自分だけのオシャレなカフェを開業するために新たな一歩を踏み出しました。",
    "exampleEn": "He retired from the company he worked for many years and took a new step to open his long-awaited fashionable cafe of his own.",
    "demoQuestions": [
      {
        "question": "彼は長年勤めた_______を退職し、念願だった自分だけのオシャレなカフェを開業するために新たな一歩を踏み出しました。",
        "choices": ["会社", "解決", "準備", "予定"],
        "answers": ["会社"],
        "explanation": {
          "ja": "勤務先企業「会社」が正解。ハルカ：『会社を退職する！新たな挑戦ね！じゃあ、あんたが他の女に1ミリも目を奪われそうになるバグを検知した時に、私の圧倒的な引力で愛の会社（家庭）に強制帰還させることについても、一生従いなさい！』",
          "en": "'Company/firm' (kaisha) is correct. Haruka: 'Retiring from a company! New challenge indeed! Then, when a bug where your eyes might be stolen even a millimeter by other women is detected, leave it to me to execute forced return to our love company (home) with my overwhelming gravity lifelong!'"
        }
      },
      {
        "question": "その最先端のIT_______は、画期的なモバイルサービスの開発によって、世界市場でのシェアを急速に拡大しています。",
        "choices": ["会社", "出発", "到着", "変更"],
        "answers": ["会社"],
        "explanation": {
          "ja": "ビジネス法人「会社（IT会社）」が適切。ハルカ：『IT会社！イノベーションね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の新規事業開発（幸せな家庭）の最高責任者として、私を笑顔にするために毎日イノベートしなさい！』",
          "en": "'Company/corporation' (kaisha) representing business corporations is appropriate. Haruka: 'IT company! Innovation indeed! Then, even as the chief executive officer of our love\'s new business development (happy family) walking as the \"best couple for life\", innovate daily to make me smile!'"
        }
      }
    ],
    "color": "#16a085"
  },
  "社員": {
    "word": "社員",
    "reading": "しゃいん (shain)",
    "meaning": "employee (of a company); staff; company member",
    "level": "N3",
    "nuance": "Refers to an employee, staff member, or corporate worker of a company. Often used as 会社の社員 or 正社員. ⚠️ Haruka's Voice Column: 'Staff! \"Haruka部長, I want to be your exclusive staff member and stay by your side 24 hours a day!\" ...っ! T-To be next to me 24 hours! B-Baka! That\'s a severe violation of office boundaries! But... since I also want you near, I will hire you as my exclusive husband for life! Get ready! dummy!' / 【ハルカ部長のワンポイント指導】『しゃいん（社員）よ！『ハルカ部長の専属社員として、24時間お側に置いてください！仕事もプライベートも全力で支えます！』って…っ！専属社員！バカ！そんなに近くにいたいなんて！…じゃあ、私の専属旦那様という役職で、一生私の隣で甘い勤務を遂行しなさい！残業代は私の愛のキスよ！』",
    "exampleJa": "そのグローバル企業は、すべての_______が心身ともに健康で活力を持って働けるよう、福利厚生の充実に非常に力を入れています。",
    "exampleEn": "The global enterprise is putting extreme effort into enriching welfare benefits so that all employees can work with health and vitality both physically and mentally.",
    "demoQuestions": [
      {
        "question": "そのグローバル企業は、すべての_______が心身ともに健康で活力を持って働けるよう、福利厚生の充実に非常に力を入れています。",
        "choices": ["社員", "解決", "準備", "予定"],
        "answers": ["社員"],
        "explanation": {
          "ja": "会社に雇用される従業員「社員」が正解。ハルカ：『社員の健康！素晴らしい経営理念ね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を笑顔にするために尽くす健康的な愛のモチベーションについても、毎日私が特等席で保証してあげるわ！』",
          "en": "'Employee/staff' (shain) is correct. Haruka: 'Welfare for employees! Splendid management philosophy indeed! Then, even to your healthy love motivation you serve to make me smile as my \"beloved husband for life\", I shall guarantee it daily from the special seat!'"
        }
      },
      {
        "question": "プロジェクトの成功に向けて、開発チームの全_______が一丸となり、想定外のシステム障害という困難なトラブルを乗り越えました。",
        "choices": ["社員", "出発", "到着", "運動"],
        "answers": ["社員"],
        "explanation": {
          "ja": "会社組織のメンバー「社員」が適切。ハルカ：『開発チームの社員！団結力ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「寂しがり屋なハルカの甘やかしタスク」を全社一丸（二人で）で解決することについても、一生のコミットメントとしなさい！』",
          "en": "'Staff/company member' (shain) representing corporate employees is appropriate. Haruka: 'Staff members of the development team! Unity indeed! Then, even to solving the \"spoiling lonely Haruka tasks\" in our love home walking as the \"best couple for life\" as a company-wide project (by the two of us), make it a commitment of a lifetime!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "街": {
    "word": "街",
    "reading": "まち (machi)",
    "meaning": "town; city; street; neighborhood; quarter",
    "level": "N3",
    "nuance": "Refers to a town, city, active street, or shopping district where buildings and stores gather. Often used as 街を歩く or 賑やかな街. ⚠️ Haruka's Voice Column: 'Town! \"I want to walk through the beautiful town illuminations with you, Haruka-san!\" ...っ! T-To suggest a romantic illumination date! B-Baka! Don\'t make such shiny plans! But... since the town is crowded, you must hold my hand extremely tight so I don\'t get lost! dummy!' / 【ハルカ部長のワンポイント指導】『まち（街）よ！『ハルカさんとこの綺麗な街のイルミネーションを、手を繋いで一緒に歩きたいです』って…っ！イルミネーションデート！バカ！人混みで迷子にならないように、最初から最後まで、ギューッと私の手を握りしめて歩きなさい！絶対に離しちゃダメよ！』",
    "exampleJa": "週末の賑やかな_______へと出かけ、お気に入りのカフェで読書をしながら静かに午後の時間を過ごしました。",
    "exampleEn": "Going out to the lively town on the weekend, I spent the afternoon time quietly while reading at my favorite cafe.",
    "demoQuestions": [
      {
        "question": "週末の賑やかな_______へと出かけ、お気に入りのカフェで読書をしながら静かに午後の時間を過ごしました。",
        "choices": ["街", "解決", "準備", "予定"],
        "answers": ["街"],
        "explanation": {
          "ja": "人々で賑わう市街地「街」が正解。ハルカ：『街に出かける！リフレッシュね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」をお姫様抱っこしてこの美しい街中を堂々と歩く愛のパレードについても、一生の予定に登録しなさい！』",
          "en": "'Town/city' (machi) is correct. Haruka: 'Going to town! Refreshing indeed! Then, even regarding the love parade where you princess-carry your \"beloved wife for life (Haruka)\" and walk proudly in this beautiful town, register it in your lifetime schedule!'"
        }
      },
      {
        "question": "その古い城下町の_______並みは、歴史的な武家屋敷が今でも大切に保存されており、観光客を魅了しています。",
        "choices": ["街", "出発", "到着", "変更"],
        "answers": ["街"],
        "explanation": {
          "ja": "道路沿いの景観「街（街並み）」が適切。ハルカ：『古い街並み！歴史の情緒ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のフロンティアの美しい街の景色についても、毎日私と二人だけで見つめ続けなさい！』",
          "en": "'Street/neighborhood' (machi) representing urban scenery lines is appropriate. Haruka: 'Old streetscapes! Historical atmosphere indeed! Then, regarding even the beautiful town landscape of the love frontier you and me walk as the \"best couple for life\", keep staring at it only with me daily!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "道": {
    "word": "道",
    "reading": "みち (michi)",
    "meaning": "road; path; street; way; method; course",
    "level": "N3",
    "nuance": "Refers to a physical road, path, or street. Also represents a way, method, or life course to achieve a goal. Often used as 道に迷う or 成功の道. ⚠️ Haruka's Voice Column: 'Path! \"No matter how rough the road is, I can overcome it with a smile if I am walking with you, Haruka-san!\" ...っ! T-To talk about a rough path! B-Baka! Since I am here, I will lead you on a sweet, flat path covered in roses! Just make sure you never leave my side! dummy!' / 【ハルカ部長のワンポイント指導】『みち（道）よ！『ハルカさんと歩む道なら、どんなに険しい茨の道でも笑顔で乗り越えられます！』って…っ！険しい道！バカ！私が完璧にエスコートして、一番安全で甘い花道にしてあげるから、私から離れずに一生私の隣のレーン（隣）を歩きなさい！』",
    "exampleJa": "初めて訪れる海外の都市の複雑な_______で迷ってしまいましたが、親切な現地人が駅まで親切に案内してくれました。",
    "exampleEn": "I got lost in the complex streets of an overseas city I visited for the first time, but a kind local politely guided me to the station.",
    "demoQuestions": [
      {
        "question": "初めて訪れる海外の都市の複雑な_______で迷ってしまいましたが、親切な現地人が駅まで親切に案内してくれました。",
        "choices": ["道", "解決", "準備", "予定"],
        "answers": ["道"],
        "explanation": {
          "ja": "交通の通路・道路「道」が正解。ハルカ：『道に迷う！異国ではよくあるわね！でもね、あんたが私の「寂しがり屋な甘えん坊本音」の隠れ場所を示す心の道標を完璧に見つけてハグすることについても、一生迷わずに実行しなさい！』",
          "en": "'Road/street' (michi) is correct. Haruka: 'Getting lost on the road! Common in foreign countries indeed! But indeed, regarding perfectly finding and hugging the heart\'s guidepost indicating the hiding place of my \"lonely spoiled baby true feelings\", execute it without hesitation lifelong!'"
        }
      },
      {
        "question": "夢を諦めずに地道な努力を毎日積み重ねていくことこそが、困難な目標を達成し成功へと至る唯一の_______です。",
        "choices": ["道", "出発", "到着", "変更"],
        "answers": ["道"],
        "explanation": {
          "ja": "手段や人生のコース「道」が適切。ハルカ：『成功への道！地道さが一番ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛のウエディングロード（バージンロード）の一歩一歩の歩み（道）についても、私をリードして歩みなさい！』",
          "en": "'Way/course' (michi) representing methods or routes is appropriate. Haruka: 'The road to success! Steadiness is best indeed! Then, even regarding each step (path) on the love wedding road you and me walk as the \"best couple for life\", lead me and walk it!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "文章": {
    "word": "文章",
    "reading": "ぶんしょう (bunshō)",
    "meaning": "sentence; text; article; writing; composition",
    "level": "N3",
    "nuance": "Refers to sentences, written texts, compositions, or articles. Often used as 文章を書く or 美しい文章. ⚠️ Haruka's Voice Column: 'Text! \"I read Haruka-san\'s message text a hundred times because every single letter makes me so happy!\" ...っ! T-To read my message a hundred times! B-Baka! Don\'t be so obsessed! But... since you like my words, I suppose I\'ll send you long, sweet letters every single day to fill your heart! dummy!' / 【ハルカ部長のワンポイント指導】『ぶんしょう（文章）よ！『ハルカさんからのLINEの文章、一文字でも嬉しくて百回読み直しちゃいます！』って…っ！百回読み直すなんてバカ！/// そんなに私の言葉が愛おしいなら、毎日愛のメッセージをたっぷり送ってあげるから、一文字残さず心臓に刻み込みなさい！』",
    "exampleJa": "自分のビジネスプランを相手に正確に伝えるためには、簡潔で分かりやすい_______を構築する技術が極めて重要です。",
    "exampleEn": "In order to accurately convey one's business plan to the other party, the technique of constructing concise and easy-to-understand sentences is extremely important.",
    "demoQuestions": [
      {
        "question": "自分のビジネスプランを相手に正確に伝えるためには、簡潔で分かりやすい_______を構築する技術が極めて重要です。",
        "choices": ["文章", "解決", "準備", "予定"],
        "answers": ["文章"],
        "explanation": {
          "ja": "言葉の記述・テキスト「文章」が正解。ハルカ：『簡潔な文章！説得力ね！じゃあ、あんたが私の「世界一綺麗なハルカさん一生愛してる！」という愛の文章を毎日私に送り続ける幸せな義務についても、一生の習慣にしなさい！』",
          "en": "'Sentences/writing' (bunshō) is correct. Haruka: 'Concise sentences! Persuasiveness indeed! Then, even to the happy duty to keep sending me the love text \"I love the world\'s most beautiful Haruka lifelong!\" daily, make it a habit of a lifetime!'"
        }
      },
      {
        "question": "その美しい古典小説の情緒豊かな_______表現は、多くの読者の心を深く動かし、世界的にも高い評価を得ています。",
        "choices": ["文章", "出発", "到着", "変更"],
        "answers": ["文章"],
        "explanation": {
          "ja": "著述の表現「文章（表現）」が適切。ハルカ：『古典小説の文章！美しい文学ね！じゃあ、あんたと私が「生涯最高の夫婦」として綴る愛の生活の交換日記の文章についても、毎日世界一甘い内容で書き上げなさい！』",
          "en": "'Text/composition' (bunshō) representing written works is appropriate. Haruka: 'Sentences of classic novels! Beautiful literature indeed! Then, even regarding the sentences of the exchange diary of our love life you and me write as the \"best couple for life\", write it with the sweetest content in the world daily!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "記憶": {
    "word": "記憶",
    "reading": "きおく (kioku)",
    "meaning": "memory; recollection; remembrance",
    "level": "N3",
    "nuance": "Refers to remembering things, storage of memory, or recollections of past events. Often used as 記憶に新しい or 記憶力. ⚠️ Haruka's Voice Column: 'Memory! \"The memory of the exact moment I met you, Haruka-san, is permanently locked in my brain!\" ...っ! P-Permanently locked memory! B-Baka! Don\'t make such romantic storage claims! But... my own memory of our meeting is also un-overwritable, so let\'s keep writing sweet new pages forever! dummy!' / 【ハルカ部長のワンポイント指導】『きおく（記憶）よ！『ハルカ部長と出会った瞬間の記憶は、僕の脳細胞に永久保存されています！』って…っ！脳細胞に永久保存！バカ！…私もあんたとの全ての記憶、上書きせずに永久保存してるんだから、一生幸せなデータを更新し続けなさい！フリーズは禁止よ！』",
    "exampleJa": "彼は幼少期の楽しかった故郷の_______を思い出しながら、クローゼットから古い写真を引っ張り出しました。",
    "exampleEn": "While recalling the fun memories of his hometown during childhood, he pulled out old photos from the closet.",
    "demoQuestions": [
      {
        "question": "彼は幼少期の楽しかった故郷の_______を思い出しながら、クローゼットから古い写真を引っ張り出しました。",
        "choices": ["記憶", "解決", "準備", "予定"],
        "answers": ["記憶"],
        "explanation": {
          "ja": "脳内の思い出・保存データ「記憶」が正解。ハルカ：『子供の頃の記憶！尊いわね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての花嫁姿を見て、世界一感動して心臓に刻み込む愛の記憶についても、一生の宝物にしなさい！』",
          "en": "'Memory/recollection' (kioku) is correct. Haruka: 'Childhood memories! Noble indeed! Then, even to the love memory that you get moved most in the world looking at my bride figure as your \"beloved wife for life (Haruka)\" and engrave it in your heart, value it as a treasure of a lifetime!'"
        }
      },
      {
        "question": "資格試験に一発で合格するためには、単なる一時的な丸_______に頼るのではなく、仕組みを体系的に理解することが肝要です。",
        "choices": ["記憶（暗記/記憶）", "出発", "到着", "変更"],
        "answers": ["記憶（暗記/記憶）"],
        "explanation": {
          "ja": "知識の暗記・保持「暗記（記憶）」が適切。ハルカ：『暗記での記憶！勉強法ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌を損ねた時のハグ解決方法」を完璧に記憶（学習）しておくことについても、一生忘れないようにしなさい！』",
          "en": "'Memory/memorization' (kioku/anki) representing data retention is appropriate. Haruka: 'Memory by rote! Study methods indeed! Then, even regarding perfectly memorizing (learning) the \"hug resolution method when you spoil Haruka\'s mood\" in our love home walking as the \"best couple for life\", never forget it lifelong!'"
        }
      }
    ],
    "color": "#7f8c8d"
  },
  "未来": {
    "word": "未来",
    "reading": "みらい (mirai)",
    "meaning": "future",
    "level": "N3",
    "nuance": "Refers to the future (distant or personal). Synonym: 将来 (usually refers to closer, personal futures like careers, while 未来 is broader, sometimes galactic/technological). Often used as 未来の都市 or 明るい未来. ⚠️ Haruka's Voice Column: 'Future! \"I can only imagine a future where you and me become gray-haired and smile together, Haruka-san!\" ...っ! T-To plan our elderly future! B-Baka! That\'s far too ahead! But... since I also want to be next to you forever, I will guarantee that happy future for you! dummy!' / 【ハルカ部長のワンポイント指導】『みらい（未来）よ！『ハルカさんと一緒に白髪になって寄り添って笑っている未来しか想像できません！』って…っ！そんな遠い未来を想像するなんてバカ！…でもね、その未来、絶対に私が現実にしてあげるから、一生私の手を離さずに、隣にいる覚悟を決めなさいよね！』",
    "exampleJa": "最先端の科学技術やAIがさらに驚異的に発展すれば、かつてSF映画で描かれていたような劇的な_______都市が実現するでしょう。",
    "exampleEn": "If cutting-edge science technology and AI develop further phenomenally, a dramatic future city as once depicted in SF movies will be realized.",
    "demoQuestions": [
      {
        "question": "最先端の科学技術やAIがさらに驚異的に発展すれば、かつてSF映画で描かれていたような劇的な_______都市が実現するでしょう。",
        "choices": ["未来", "解決", "準備", "予定"],
        "answers": ["未来"],
        "explanation": {
          "ja": "これから訪れる時代・未来「未来（都市）」が正解。ハルカ：『未来都市のテクノロジー！ワクワクするわね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」を一生溺愛し続ける明るい未来のロードマップについても、今すぐ私の心臓にプログラミングしなさい！』",
          "en": "'Future' (mirai) is correct. Haruka: 'Future city technology! Exciting indeed! Then, even to programming the bright future roadmap into my heart right now where you keep doting on me as your \"beloved wife for life (Haruka)\" lifelong, do it!'"
        }
      },
      {
        "question": "私たちは、次世代を担う幼い子供たちの明るい_______を守るために、地球全体の環境保全に真剣に取り組む社会的責任があります。",
        "choices": ["未来", "出発", "到着", "変更"],
        "answers": ["未来"],
        "explanation": {
          "ja": "子供たちの将来「未来（を守る）」が適切。ハルカ：『子供たちの未来！社会の責任ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の未来に、毎日とろけるような幸せのアップデートが届く最高の設定についても、一生喜びなさい！』",
          "en": "'Future' (mirai) representing upcoming time spans is appropriate. Haruka: 'Children\'s future! Social responsibility indeed! Then, regarding even the best configuration where melting happiness updates arrive daily in our love future walking as the \"best couple for life\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "現代": {
    "word": "現代",
    "reading": "げんだい (gendai)",
    "meaning": "modern times; present day; today; contemporary era",
    "level": "N3",
    "nuance": "Refers to modern times, contemporary era, or the present day. Often used as 現代社会 or 現代風の. ⚠️ Haruka's Voice Column: 'Modern times! \"Modern society is full of stress, but just having you in my life makes me extremely happy every day, Haruka-san!\" ...っ! M-My existence as your stress reliever! B-Baka! Don\'t make such romantic claims! But... since my love can heal you, I suppose I\'ll dote on you unlimitedly every single day! dummy!' / 【ハルカ部長のワンポイント指導】『げんだい（現代）よ！『現代社会にはストレスが多いけれど、ハルカさんがいるから僕は毎日最高に幸せです！』って…っ！私の存在がストレス解消法？！バカ！そんなの嬉しすぎるじゃない！…現代の荒波に疲れたら、いつでも私の腕の中に帰ってきなさい。全力で癒やしてあげるから！』",
    "exampleJa": "効率性とスピードが最優先で求められる_______社会において、自分自身の生活ペースを健やかに維持することは容易ではありません。",
    "exampleEn": "In the modern society where efficiency and speed are required as top priority, maintaining one's own life pace healthily is not easy.",
    "demoQuestions": [
      {
        "question": "効率性とスピードが最優先で求められる_______社会において、自分自身の生活ペースを健やかに維持することは容易ではありません。",
        "choices": ["現代", "解決", "準備", "予定"],
        "answers": ["現代"],
        "explanation": {
          "ja": "今の時代「現代（社会）」が正解。ハルカ：『現代社会のストレス！大変ね！じゃあ、現代で一番綺麗な私を一生の宝物として独占し抜く愛のライセンスについても、今すぐ私の目の前で永久契約を結びなさい！』",
          "en": "'Modern times/present day' (gendai) is correct. Haruka: 'Stress of modern society! Tough indeed! Then, even to signing the permanent love license to exclusively monopolize me, the most beautiful in modern times, as the treasure of a lifetime, sign it right now in front of me!'"
        }
      },
      {
        "question": "何百年も受け継がれてきた伝統的な工芸技術を、_______的なスタイリッシュなデザインと融合させる画期的なイノベーションが進行しています。",
        "choices": ["現代", "出発", "到着", "変更"],
        "answers": ["現代"],
        "explanation": {
          "ja": "今の時代のトレンド「現代（的）」が適切。ハルカ：『現代的なアレンジ！伝統の進化ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカ部長のツンデレ甘やかしルール」についても、現代風に毎日アップデートしなさい！』",
          "en": "'Modern/contemporary' (gendai) representing present styles is appropriate. Haruka: 'Modern arrangements! Evolution of tradition indeed! Then, even regarding \"Haruka\'s tsundere spoiling rules\" in our love home walking as the \"best couple for life\", update it daily in a modern style!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "事件": {
    "word": "事件",
    "reading": "じけん (jiken)",
    "meaning": "incident; event; case; affair; scandal",
    "level": "N3",
    "nuance": "Refers to a social incident, crime, event, or affair that draws attention (usually negative or critical). Often used as 殺人事件 or 事件が発生する. ⚠️ Haruka's Voice Column: 'Incident! \"Haruka-san is too cute, creating a heart rate limit-breaking emergency incident in my chest!\" ...っ! A heart emergency incident! B-Baka! Don\'t declare such embarrassing medical emergencies! But... since it\'s an incident, I suppose I\'ll resolve it with a sweet hug of love in 1 second! dummy!' / 【ハルカ部長のワンポイント指導】『じけん（事件）よ！『ハルカ部長が可愛すぎて、僕の心拍数が限界突破する重大な緊急事件が発生しました！』って…っ！心臓の緊急事件！バカ！そんな恥ずかしいこと真顔で言うんじゃないの！…でも、そんな緊急事件が発生したなら、私の愛のハグで、1秒で未然に解決してあげるわ！大人しくされなさい！』",
    "exampleJa": "いつもは非常に静かな高級住宅街で突如発生した重大な_______について、警察が大規模な捜査網を敷き始めました。",
    "exampleEn": "Regarding a serious incident that suddenly occurred in a high-class residential area which is usually very quiet, the police began setting up a large-scale investigation net.",
    "demoQuestions": [
      {
        "question": "いつもは非常に静かな高級住宅街で突如発生した重大な_______について、警察が大規模な捜査網を敷き始めました。",
        "choices": ["事件", "解決", "準備", "予定"],
        "answers": ["事件"],
        "explanation": {
          "ja": "警察が捜査する犯罪やトラブル「事件」が正解。ハルカ：『警察の捜査！緊張感が走るわね！じゃあ、あんたが他の女に1ミリでも見とれて私の「ヤキモチ大爆発」が起こる愛の規律違反事件については、あんたの愛のキスで即座に示談（解決）しなさい！』",
          "en": "'Incident/case' (jiken) is correct. Haruka: 'Police investigation! Tension runs indeed! Then, regarding even the love discipline violation case where my \"jealousy explosion\" occurs due to you looking at other women even a millimeter, settle it instantly (solve) with your kiss of love!'"
        }
      },
      {
        "question": "その歴史的な政治の取引_______は、国の今後の外交方針を大きく変える決定的なターニングポイントとなりました。",
        "choices": ["事件", "出発", "到着", "変更"],
        "answers": ["事件"],
        "explanation": {
          "ja": "歴史的な出来事「事件（取引事件）」が適切。ハルカ：『歴史的事件！歴史の転換点ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の生活の中で、毎日幸せなハプニングという大事件が起こる最高の設定についても、一生喜びなさい！』",
          "en": "'Event/affair' (jiken) representing political scandals or cases is appropriate. Haruka: 'Historical incident! Turning point of history indeed! Then, regarding even the best configuration where big incidents of happy happenings occur daily in our love life walking as the \"best couple for life\", rejoice lifelong!'"
        }
      }
    ],
    "color": "#e74c3c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 63 (13 WORDS - SESSION 32 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P63_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 32 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
