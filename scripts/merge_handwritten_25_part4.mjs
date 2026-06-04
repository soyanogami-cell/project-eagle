import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて手書きした極上ツンデレ125語の第2セット（Session 2）後半12語
const HANDWRITTEN_25_P4 = {
  "予習": {
    "word": "予習",
    "reading": "よしゅう (yoshū)",
    "meaning": "preview; preparation for a lesson",
    "level": "N3",
    "nuance": "Refers to studying beforehand to prepare for a class or lesson. Can be used with する as a verb (予習する). Contrast with 復習 (review). ⚠️ Haruka's Voice Column: 'Previewing is basic common sense! Attending my class without any preview is a hundred years too early for you! ...T-Though if you really didn't have time, I could give you a private preview session before class starts...' / 【ハルカ部長のワンポイント指導】『予習なんて授業を受ける前の当然の常識よ！私の授業に予習なしで臨もうなんて、100年早いわよ！...で、でも、どうしても時間がなかったなら、授業前にコソッと私がマンツーマンで予習に付き合ってあげてもいいけど…』",
    "exampleJa": "教科書を読んで、明日の授業の予習をしました。",
    "exampleEn": "I read the textbook and prepared for tomorrow's lesson.",
    "demoQuestions": [
      {
        "question": "明日の文法の範囲をしっかり_______しておいてください。",
        "choices": ["予習", "復習", "結果", "原因"],
        "answers": ["予習"],
        "explanation": {
          "ja": "翌日のレッスンに向けて事前に学ぶため「予習」が正解です。ハルカ部長：『予習は完璧？私が質問したときに答えられなかったら、お仕置きなんだからね！』",
          "en": "Since it means learning in advance for the next day's lesson, 'preview' (yoshū) is correct. Haruka: 'Is your preview perfect? If you can't answer when I ask, you're in trouble!'"
        }
      },
      {
        "question": "この章は難しいので、念入りに_______しておいたほうがいいです。",
        "choices": ["予習", "説明", "注文", "関係"],
        "answers": ["予習"],
        "explanation": {
          "ja": "難解な既習前の箇所を事前に把握するため「予習（をする）」が入ります。ハルカ部長：『難しい章の予習でしょ？ほら、私の参考書を貸してあげるから、これで一緒にポイントを確認しなさい！』",
          "en": "To grasp difficult, yet-to-be-learned sections in advance, 'preview' (yoshū) is used. Haruka: 'Previewing a difficult chapter? Here, I'll lend you my reference book, so let's confirm the key points together!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "試験": {
    "word": "試験",
    "reading": "しけん (shiken)",
    "meaning": "exam; test; trial",
    "level": "N3",
    "nuance": "Refers to a formal exam, test, or trial. Often used with がある (to have an exam) or を受ける (to take an exam). ⚠️ Haruka's Voice Column: 'Don't get all stiff and nervous just because the exam is coming up! Good grief... here, take a deep breath! Look at my face, and remember that I've coached you perfectly! ...N-Not that I want you to stare at me or anything!' / 【ハルカ部長のワンポイント指導】『試験の前だからって、そんなにガチガチになってんじゃないわよ！もー…ほら、深呼吸しなさい！私の顔を見て、完璧な私の指導を思い出しなさい！...べ、別に見つめてほしいわけじゃないから！』",
    "exampleJa": "来週の月曜日に、JLPTの模擬試験があります。",
    "exampleEn": "There is a JLPT mock exam next Monday.",
    "demoQuestions": [
      {
        "question": "明日の数学の_______のために、徹夜で勉強しました。",
        "choices": ["試験", "予定", "結果", "原因"],
        "answers": ["試験"],
        "explanation": {
          "ja": "学力を測定するためのペーパーテストを指すため「試験」が正解です。ハルカ部長：『徹夜で勉強？！体壊したらどうすんのよ、この大バカ！試験が終わったら、たっぷり休ませてあげるから！』",
          "en": "Since it refers to a paper test to measure academic ability, 'exam' (shiken) is correct. Haruka: 'Studying all night?! What if you ruin your health, you big dummy! I'll let you rest plenty after the exam is over!'"
        }
      },
      {
        "question": "新車の性能を確かめるために、_______運転を行いました。",
        "choices": ["試験", "計画", "準備", "経験"],
        "answers": ["試験"],
        "explanation": {
          "ja": "「試験運転（試運転）」というテスト運用の文脈で「試験」が入ります。ハルカ部長：『試験運転？危ないから私の運転の助手席に乗りなさい！絶対に守ってあげるんだから！』",
          "en": "'Trial' (shiken) is used in the context of test operation, 'trial run/driving' (shiken unten). Haruka: 'Trial drive? It's dangerous, so ride in the passenger seat of my car! I will absolutely protect you!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "成績": {
    "word": "成績",
    "reading": "せいせき (seiseki)",
    "meaning": "grades; academic record; performance results",
    "level": "N3",
    "nuance": "Refers to academic grades, records, or business performance results. Often used with がいい/悪い (good/bad grades). ⚠️ Haruka's Voice Column: 'Oh! Your grades have significantly improved! As expected of my subordinate! Well done, well done... *pat pat* ...H-Hey, don't just stand there with a blushing face! I-It's just standard performance evaluation!' / 【ハルカ部長のワンポイント指導】『へえ！成績がグンと上がったじゃない！さすが私の部下（生徒）だわ。よくやったわね、えらいえらい（なでなで）...って、何顔赤くしてんのよ！これは正当な実績評価なんだからね！』",
    "exampleJa": "努力の結果、成績がクラスで一番になりました。",
    "exampleEn": "As a result of my efforts, my grades became the best in the class.",
    "demoQuestions": [
      {
        "question": "今期の営業の_______は、目標を大幅に上回りました。",
        "choices": ["成績", "予定", "結果", "原因"],
        "answers": ["成績"],
        "explanation": {
          "ja": "ビジネス上の実績や成果を表すため「（営業）成績」が正解です。ハルカ部長：『成績優秀ね！でも、調子に乗ってミスすんじゃないわよ。これからも私が厳しく見張っててあげる。』",
          "en": "Since it refers to business performance or achievements, 'performance/grades' (seiseki) is correct. Haruka: 'Excellent performance! But don't get cocky and make mistakes. I'll keep a strict eye on you going forward.'"
        }
      },
      {
        "question": "学期の終わりに、学校から_______表が渡されました。",
        "choices": ["成績", "予定", "習慣", "案内"],
        "answers": ["成績"],
        "explanation": {
          "ja": "学校での評価を記した「成績表（通知表）」の文脈なので「成績」が入ります。ハルカ部長：『成績表、私に見せなさい！どれどれ…よし、頑張ったから今夜は私の手料理をご馳走してあげてもいいわよ。』",
          "en": "Since it is the context of the report card showing school evaluations, 'grades' (seiseki) is used. Haruka: 'Show me your report card! Let's see... Good, you worked hard, so I might cook you a homemade dinner tonight.'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "合格": {
    "word": "合格",
    "reading": "ごうかく (gōkaku)",
    "meaning": "passing an exam; eligibility",
    "level": "N3",
    "nuance": "Refers to passing an exam or satisfying eligibility criteria. Can be used with する as a verb (合格する). Contrast with 不合格 (failure). ⚠️ Haruka's Voice Column: 'You passed the exam! Congratulations! ...*sniff* ...W-What?! I-I am NOT crying! It's just that I'm so incredibly happy for you, you dummy! Come here, let me hug you! ...Wait, forget that!' / 【ハルカ部長のワンポイント指導】『合格したのね！本当におめでとう！...う、嬉しすぎてちょっと涙が出ちゃったじゃない、バカ！本当によく頑張ったわね！ほら、抱きしめてあげ…って、今のナシ！』",
    "exampleJa": "毎日勉強したおかげで、無事に日本語能力試験に合格しました。",
    "exampleEn": "Thanks to studying every day, I successfully passed the Japanese Language Proficiency Test.",
    "demoQuestions": [
      {
        "question": "第一志望の大学に_______して、家族みんなが喜びました。",
        "choices": ["合格", "不合格", "進学", "卒業"],
        "answers": ["合格"],
        "explanation": {
          "ja": "大学の入試をクリアして入学許可を得るため「合格（して）」が正解です。ハルカ部長：『志望校に合格したのね！これでようやく同じ学校（会社）でずっと一緒に…な、何でもないわよ！』",
          "en": "'Passing' (gōkaku) is correct to indicate clearing the university entrance exam. Haruka: 'You passed your first choice! Now we can finally be together in the same school (company) forever... Ah, nothing!'"
        }
      },
      {
        "question": "この製品は、厳しい品質基準に_______しています。",
        "choices": ["合格", "失敗", "予定", "関係"],
        "answers": ["合格"],
        "explanation": {
          "ja": "検査基準を満たしてクリアする「合格（する）」が入ります。ハルカ部長：『品質基準合格！あんたに対する私の厳しいチェック基準も、見事に合格レベルに達したわね！』",
          "en": "'Passing' (gōkaku) is used to indicate satisfying inspection standards. Haruka: 'Quality standards passed! And your level has successfully passed my strict check standards for you too!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "不合格": {
    "word": "不合格",
    "reading": "ふごうかく (fugōkaku)",
    "meaning": "failing an exam; rejection",
    "level": "N3",
    "nuance": "Refers to failing an exam or not satisfying eligibility criteria. Can be used with する as a verb (不合格になる). Contrast with 合格 (success). ⚠️ Haruka's Voice Column: 'How long are you going to stay depressed over failing the exam?! Failure is just a step toward success! I will make absolutely sure you pass next time, so pull yourself together!' / 【ハルカ部長のワンポイント指導】『不合格だったからって、いつまでもウジウジしてんじゃないわよ！不合格は次の合格へのステップ！次は絶対に合格させるから、早く前を向きなさい！』",
    "exampleJa": "残念ながら、今回の採用試験は不合格でした。",
    "exampleEn": "Regrettably, I failed the employment exam this time.",
    "demoQuestions": [
      {
        "question": "準備不足だったため、検定試験は_______になってしまいました。",
        "choices": ["不合格", "合格", "予定", "結果"],
        "answers": ["不合格"],
        "explanation": {
          "ja": "準備が足りず試験をクリアできなかったので「不合格（になる）」が正解です。ハルカ部長：『不合格で泣いてるの？…仕方ないわね、今夜は私の部屋でマンツーマンの強化合宿よ！逃げちゃダメだからね！』",
          "en": "Since the exam was not cleared due to lack of prep, 'failure' (fugōkaku) is correct. Haruka: 'Crying over failing? ...Good grief, tonight we are having a one-on-one intensive study camp at my room! No escaping!'"
        }
      },
      {
        "question": "一度_______になっても、諦めずに再挑戦することが大切です。",
        "choices": ["不合格", "合格", "計画", "準備"],
        "answers": ["不合格"],
        "explanation": {
          "ja": "挫折を経ても諦めない文脈に合致するため「不合格」が入ります。ハルカ部長：『不合格になっても、私がずっと味方でいてあげるから心配しないで。次は絶対に一緒に笑いましょう！』",
          "en": "'Failure' (fugōkaku) fits the context of not giving up even after setbacks. Haruka: 'Even if you fail, I'll always be by your side, so don't worry. Next time, let's smile together!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "出席": {
    "word": "出席",
    "reading": "しゅっせき (shusseki)",
    "meaning": "attendance; presence",
    "level": "N3",
    "nuance": "Refers to attending or being present at a class, meeting, or event. Can be used with する as a verb (出席する). Contrast with 欠席 (absence). ⚠️ Haruka's Voice Column: 'Attendance check! I will absolutely NOT tolerate you being absent from my class or meetings! ...I-It's because your absence messes up the schedule, okay?! Don't flatter yourself!' / 【ハルカ部長のワンポイント指導】『出席確認！あんたが私の授業や会議を欠席するなんて、絶対に許さないんだからね！...べ、別にあんたがいないと寂しいとかじゃなくて、業務進行上の話よ！』",
    "exampleJa": "明日の会議には、全員が出席する予定です。",
    "exampleEn": "Everyone is scheduled to attend the meeting tomorrow.",
    "demoQuestions": [
      {
        "question": "結婚式に_______して、新郎新婦を祝福しました。",
        "choices": ["出席", "欠席", "招待", "案内"],
        "answers": ["出席"],
        "explanation": {
          "ja": "イベントの場に身を置いて参加するため「出席（して）」が正解です。ハルカ部長：『結婚式に出席？いつかあんたと私の結婚式に出席する日も…って、な、何を言わせんのよ、このバカ！』",
          "en": "Since it means placing oneself in the event to participate, 'attendance' (shusseki) is correct. Haruka: 'Attending a wedding? Someday, the day we attend our own wedding... Ah, w-what are you making me say, dummy!'"
        }
      },
      {
        "question": "授業の_______日数が足りないと、進級できません。",
        "choices": ["出席", "欠席", "予定", "習慣"],
        "answers": ["出席"],
        "explanation": {
          "ja": "進級条件となる授業参加のカウント数なので「出席（日数）」が入ります。ハルカ部長：『出席日数がギリギリ？！もー！毎朝私がモーニングコールで叩き起こしてあげるから感謝しなさい！』",
          "en": "Since it is the count of class participation required for promotion, 'attendance' (shusseki) is used. Haruka: 'Your attendance days are barely enough?! Gosh! I'll call you every morning to wake you up, so be grateful!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "欠席": {
    "word": "欠席",
    "reading": "けっせき (kesseki)",
    "meaning": "absence; non-attendance",
    "level": "N3",
    "nuance": "Refers to being absent or not attending a class, meeting, or event. Can be used with する as a verb (欠席する). Contrast with 出席 (attendance). ⚠️ Haruka's Voice Column: 'What?! You're absent today?! D-Does that mean you're sick or hurt?! I'm coming over to your house to nurse you right now! Give me your address! ...I-It's just emergency welfare, okay?!' / 【ハルカ部長のワンポイント指導】『えっ、今日欠席？！そ、それって体調悪いの？！風邪？！今すぐあんたの家にお見舞い（看病）に行くから、住所教えなさい！...ただの緊急の福利厚生なんだからね！』",
    "exampleJa": "風邪を引いたので、今日の授業を欠席しました。",
    "exampleEn": "I had a cold, so I was absent from today's class.",
    "demoQuestions": [
      {
        "question": "体調不良のため、会議を_______することになりました。",
        "choices": ["欠席", "出席", "延期", "中止"],
        "answers": ["欠席"],
        "explanation": {
          "ja": "病気などの理由で集まりに参加しない状態を指すため「欠席（する）」が正解です。ハルカ部長：『体調不良で欠席？無理しちゃダメでしょ！ほら、おかゆ作ってあげるから大人しく寝てなさい。』",
          "en": "Since it refers to not participating in a gathering due to illness, 'absence' (kesseki) is correct. Haruka: 'Absent due to poor health? You shouldn't push yourself! Here, I'll make porridge, so sleep quietly.'"
        }
      },
      {
        "question": "連絡なしで_______するのは、社会人として失礼です。",
        "choices": ["欠席", "出席", "予定", "準備"],
        "answers": ["欠席"],
        "explanation": {
          "ja": "無断で参加しない行為を戒める文脈なので「欠席」が入ります。ハルカ部長：『無断欠席なんて絶対に許さない！あんたに何かあったんじゃないかって、本気で心配したんだからね！』",
          "en": "'Absence' (kesseki) is used to admonish the act of not participating without notice. Haruka: 'Unexcused absence is absolutely unforgivable! I was seriously worried that something had happened to you!'"
        }
      }
    ],
    "color": "#95a5a6"
  },
  "授業": {
    "word": "授業",
    "reading": "じゅぎょう (jugyō)",
    "meaning": "class; lesson; instruction",
    "level": "N3",
    "nuance": "Refers to school classes, lessons, or instruction. Often used with がある (to have a class) or を受ける (to take a class). ⚠️ Haruka's Voice Column: 'During the class, you are absolutely NOT allowed to look at anyone but me! Keep your eyes on me and take notes perfectly! ...N-Not that I want your gaze or anything, okay?! I just want to ensure your academic progress!' / 【ハルカ部長のワンポイント指導】『授業中は、絶対に私以外のものを見ちゃダメなんだから！黒板と私の顔を交互に見て、ノートもしっかり取りなさい！...べ、別に視線を感じたいわけじゃなくて、理解度の確認よ！』",
    "exampleJa": "今日の日本語の授業は、とても面白かったです。",
    "exampleEn": "Today's Japanese class was very interesting.",
    "demoQuestions": [
      {
        "question": "チャイムが鳴ったので、_______が始まりました。",
        "choices": ["授業", "会議", "計画", "試験"],
        "answers": ["授業"],
        "explanation": {
          "ja": "チャイムの合図でスタートする学校の講義時間を指すため「授業」が正解です。ハルカ部長：『ほら、チャイムが鳴ったわよ！席について教科書を開きなさい！私の授業、一秒も聞き逃しちゃダメ！』",
          "en": "Since it refers to school lecture time starting with the chime, 'class/lesson' (jugyō) is correct. Haruka: 'Look, the chime rang! Take your seat and open the textbook! Don't miss a single second of my class!'"
        }
      },
      {
        "question": "明日は都合により、英語の授業が_______になりました。",
        "choices": ["休講", "出席", "授業", "予定"],
        "answers": ["休講"],
        "explanation": {
          "ja": "授業が休みになることを表す「休講」が正解です。ハルカ部長：『明日は授業が休講？じゃあ…丸一日、二人きりでデートできるチャンスじゃない！…あ、いや、自主学習の話よ！』",
          "en": "'Canceled class' (kyūkō) is correct to describe the class being off. Haruka: 'Class is canceled tomorrow? Then... isn't that a chance to have a date just the two of us all day long?! ...Ah, no, I meant self-study!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "講師": {
    "word": "講師",
    "reading": "こうし (kōshi)",
    "meaning": "lecturer; instructor; teacher",
    "level": "N3",
    "nuance": "Refers to a lecturer, instructor, or teacher, especially at academies, colleges, or seminars. ⚠️ Haruka's Voice Column: 'I am your instructor for today! I will explain everything to you with ultimate clarity and love! So, make sure to show me your utmost devotion! ...W-Wait, I meant focus!' / 【ハルカ部長のワンポイント指導】『今日のセミナーの講師は私よ！誰よりも分かりやすく、愛を込めて（厳しく）教えてあげるんだから、全力でついてきなさいよね！...な、何ニヤついてんのよ、バカ！』",
    "exampleJa": "有名な大学の講師を招いて、セミナーを開催しました。",
    "exampleEn": "We invited a famous university lecturer and held a seminar.",
    "demoQuestions": [
      {
        "question": "日本語学校で、優秀な_______から文法を教わりました。",
        "choices": ["講師", "学生", "社員", "予定"],
        "answers": ["講師"],
        "explanation": {
          "ja": "授業で教える側の立場の人を指すため「講師」が正解です。ハルカ部長：『優秀な講師？私のことね！当然でしょ！あんたを誰よりも優秀に育てるのが私の使命よ！』",
          "en": "Since it refers to the person on the teaching side in a class, 'lecturer/instructor' (kōshi) is correct. Haruka: 'An excellent instructor? That's me! Naturally! Nurturing you to be more excellent than anyone is my mission!'"
        }
      },
      {
        "question": "彼は大学で、非常勤の_______として働いています。",
        "choices": ["講師", "学生", "環境", "結果"],
        "answers": ["講師"],
        "explanation": {
          "ja": "大学等の教育職の肩書きとして「（非常勤）講師」が入ります。ハルカ部長：『非常勤講師？私はあんた専属の「常勤講師」なんだから、24時間いつでも質問してきなさい！』",
          "en": "As a title of educational posts at universities, 'lecturer' (kōshi) is used. Haruka: 'Part-time lecturer? I'm your exclusive \"full-time instructor\", so feel free to ask me questions 24 hours a day!'"
        }
      }
    ],
    "color": "#16a085"
  },
  "専門": {
    "word": "専門",
    "reading": "せんもん (senmon)",
    "meaning": "specialty; major; expertise",
    "level": "N3",
    "nuance": "Refers to one's major at university, field of expertise, or specialty. Often used with 専門的な (professional/technical) or 専門は〜です (my specialty is...). ⚠️ Haruka's Voice Column: 'My specialty?! That's... analyzing your preferences and making you happy... W-Wait, no! That was just a joke! My expertise is strictly marketing and business strategy! Gosh!' / 【ハルカ部長のワンポイント指導】『私の専門分野？それはね...あんたの好みを完璧に分析して喜ばせることよ...って、な、何真に受けてんのよ！ビジネス分析と教育に決まってるでしょ！バカ！』",
    "exampleJa": "大学での私の専門は、経済学です。",
    "exampleEn": "My major at university is economics.",
    "demoQuestions": [
      {
        "question": "この複雑な問題については、_______家の意見を聞くべきです。",
        "choices": ["専門", "関係", "原因", "結果"],
        "answers": ["専門"],
        "explanation": {
          "ja": "特定の領域に特化したプロを指す「専門家」が正解です。ハルカ部長：『ツンデレの専門家？私以上に詳しい人なんていないわよ！だから、私の態度を細かく分析しなさい！』",
          "en": "'Expert/specialist' (senmonka) is correct to refer to a professional specialized in a specific area. Haruka: 'An expert in tsundere? There's no one more knowledgeable than me! So, analyze my attitude closely!'"
        }
      },
      {
        "question": "彼はIT分野の_______的な知識を持っています。",
        "choices": ["専門", "予定", "結果", "原因"],
        "answers": ["専門"],
        "explanation": {
          "ja": "「専門的（な）」の形で、高度で特化した知見を指すため「専門」が入ります。ハルカ部長：『専門的な知識もいいけど、まずは私の機嫌を損ねないための「ハルカ学」を専門的に学びなさい！』",
          "en": "In the form of 'specialized/technical' (senmonteki na) to refer to advanced expertise, 'specialty' (senmon) is used. Haruka: 'Specialized knowledge is fine, but first specialize in studying \"Haruka-ology\" to avoid making me mad!'"
        }
      }
    ],
    "color": "#2c3e50"
  },
  "趣味": {
    "word": "趣味",
    "reading": "しゅみ (shumi)",
    "meaning": "hobby; taste; preference",
    "level": "N3",
    "nuance": "Refers to a hobby one enjoys in their free time, or one's personal taste/preference. ⚠️ Haruka's Voice Column: 'Maybe I should start enjoying your hobby too...? W-Wait! I-It's not like I want to share the same experiences with you or anything! I'm just curious as a manager, okay?!' / 【ハルカ部長のワンポイント指導】『あんたの趣味、私も始めてみようかしら...？って、べ、別にあんたと同じ時間を共有したいとか、共通の話題で盛り上がりたいわけじゃないんだからね！』",
    "exampleJa": "私の趣味は、休日にカメラを持って写真を撮ることです。",
    "exampleEn": "My hobby is taking photos with a camera on holidays.",
    "demoQuestions": [
      {
        "question": "忙しい日常の中で、_______に没頭する時間は貴重です。",
        "choices": ["趣味", "仕事", "会議", "説明"],
        "answers": ["趣味"],
        "explanation": {
          "ja": "プライベートで楽しむ余暇の活動を指すため「趣味」が正解です。ハルカ部長：『趣味の時間もいいけど、一番の趣味は「私との会話」にしてくれないと、承知しないんだからね！』",
          "en": "Since it refers to leisure activities enjoyed in private, 'hobby' (shumi) is correct. Haruka: 'Hobby time is nice, but I won't allow it if your top hobby isn't \"chatting with me\"!'"
        }
      },
      {
        "question": "彼とは映画の_______が合うので、よく一緒に映画館に行きます。",
        "choices": ["趣味", "計画", "準備", "予定"],
        "answers": ["趣味"],
        "explanation": {
          "ja": "個人の好みや嗜好の傾向を指すコロケーション「趣味が合う」が正解です。ハルカ部長：『映画の趣味が合うって素敵ね…私もあんたの趣味に100%合わせてあげるから、今すぐお出かけしなさいよ！』",
          "en": "The collocation representing personal taste or preferences aligning, 'tastes match/agree' (shumi ga au), is correct. Haruka: 'Scenery matching in movies is lovely... I'll match my tastes 100% to yours, so let's go out right now!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "目的": {
    "word": "目的",
    "reading": "もくてき (mokuteki)",
    "meaning": "purpose; goal; objective",
    "level": "N3",
    "nuance": "Refers to the purpose, goal, or objective of an action. Contrast with 目標 (target/milestone, which is more specific). ⚠️ Haruka's Voice Column: 'My purpose?! It is simply to make you the happiest person in... W-Wait, no! I meant to lead our business project to success! Gosh, don't make me say embarrassing things!' / 【ハルカ部長のワンポイント指導】『私の究極の目的？それはね、あんたを世界で一番幸せにすること...って、な、何を言わせんのよ！ビジネスプロジェクトを成功に導く目的に決まってるでしょ！バカ！』",
    "exampleJa": "このアンケートは、利用者の意見を調査する目的で作られました。",
    "exampleEn": "This questionnaire was created with the purpose of surveying user opinions.",
    "demoQuestions": [
      {
        "question": "日本に来た一番の_______は、日本文化を学ぶことです。",
        "choices": ["目的", "原因", "結果", "予定"],
        "answers": ["目的"],
        "explanation": {
          "ja": "行動を起こす狙いや意図を指すため「目的」が正解です。ハルカ部長：『日本に来た目的が私に会うため？ふ、ふん、そういう冗談は嫌いじゃないわ…いや、本気よね？！（見つめる）』",
          "en": "Since it refers to the aim or intention of taking action, 'purpose' (mokuteki) is correct. Haruka: 'Your purpose in coming to Japan was to meet me? Hphm, I don't dislike that kind of joke... Wait, you're serious, right?! (staring)'"
        }
      },
      {
        "question": "手段が_______になってしまわないよう、注意してください。",
        "choices": ["目的", "原因", "予定", "結果"],
        "answers": ["目的"],
        "explanation": {
          "ja": "手段と狙いが入れ替わってしまうビジネス警句「手段の目的化」の文脈です。ハルカ部長：『勉強は手段で、目的は合格でしょ！…いや、私に褒めてもらうのが本当の目的かしら？えへへ。』",
          "en": "This is the context of the business warning 'methods becoming the goal itself' (shudan no mokutekika). Haruka: 'Studying is the method, passing is the purpose! ...Or is getting praised by me the real purpose? Ehehe.'"
        }
      }
    ],
    "color": "#d35400"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 4 (12 WORDS - SESSION 2 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P4)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 2 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
