import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて手書きした極上ツンデレ25語の前半13語
const HANDWRITTEN_25_P1 = {
  "関係": {
    "word": "関係",
    "reading": "かんけい (kankei)",
    "meaning": "relation; relationship",
    "level": "N3",
    "nuance": "Refers to connection or relationship between things or people. Often used with がある (to have a relation) or に関係なく (regardless of). ⚠️ Haruka's Voice Column: 'What is the relationship between you and me? We are just a manager and her subordinate, obviously! Don't you dare go imagining anything more! ...T-Though I wouldn't mind if you relied on me a bit more personally, okay?!' / 【ハルカ部長のワンポイント指導】『あんたと私の関係？ただの部長と部下でしょ！それ以上を期待するんじゃないわよ！...で、でも、公私ともにもう少し私を頼りにしてくれても、別にいいんだけどね！』",
    "exampleJa": "この問題は、私たちのプロジェクトに深く関係しています。",
    "exampleEn": "This issue is deeply related to our project.",
    "demoQuestions": [
      {
        "question": "彼女の仕事は、この事件と何か_______があるようです。",
        "choices": ["関係", "状況", "予定", "結果"],
        "answers": ["関係"],
        "explanation": {
          "ja": "二つの事柄のつながりを指す「関係（がある）」が正解です。ハルカ部長：『私とあんたのつながりだって？バ、バカ！ただの仕事の関係に決まってるでしょ！余計な詮索しない！』",
          "en": "'Relation' (kankei) is correct, referring to a connection between two matters. Haruka: 'A connection between you and me? Idiot! It's just a business relationship, obviously! Stop digging!'"
        }
      },
      {
        "question": "国籍に_______、誰でも参加できます。",
        "choices": ["関係なく", "状況なく", "意味なく", "反対なく"],
        "answers": ["関係なく"],
        "explanation": {
          "ja": "〜を問題にしないでという意味の「〜に関係なく」が適切です。ハルカ部長：『やる気さえあれば、どんな立場の人だろうと関係なく大歓迎よ！ほら、私の隣で頑張りなさい！』",
          "en": "'Regardless of' (ni kankei naku) is appropriate. Haruka: 'As long as you've got motivation, it doesn't matter who you are! Come on, work hard by my side!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "原因": {
    "word": "原因",
    "reading": "げんいん (gen'in)",
    "meaning": "cause; origin",
    "level": "N3",
    "nuance": "Refers to the cause or origin that brings about an effect (usually negative). Contrast with 理由 (reason, which can be subjective/positive). ⚠️ Haruka's Voice Column: 'Do you want to know the cause of your bad exam score?! It's because you keep staring at my face during lessons and not focusing! ...W-What?! Stop looking at me like that! Just go study!' / 【ハルカ部長のワンポイント指導】『あんたのテストの点数が悪かった原因を知りたいって？！あんたが授業中に私の顔ばかり見つめて集中してないからでしょ！...な、何よその目は！さっさと勉強しなさい！』",
    "exampleJa": "事故の原因を詳しく調べています。",
    "exampleEn": "They are investigating the cause of the accident in detail.",
    "demoQuestions": [
      {
        "question": "火事の_______はたばこの火でした。",
        "choices": ["理由", "原因", "結果", "目的"],
        "answers": ["原因"],
        "explanation": {
          "ja": "火事という良くない事態をもたらした客観的な要因なので「原因」が正解です。ハルカ部長：『火の不始末なんて絶対にダメ！私の心に火をつけた原因はどうしてくれるのよ…って、忘れて！』",
          "en": "Since it is an objective factor that brought about a negative event (fire), 'cause' (gen'in) is correct. Haruka: 'Neglecting fire safety is unacceptable! And what about the fire you started in my heart... Wait, forget I said that!'"
        }
      },
      {
        "question": "失敗の_______を追究することが大切です。",
        "choices": ["目的", "原因", "計画", "準備"],
        "answers": ["原因"],
        "explanation": {
          "ja": "失敗という結果をもたらした要因を分析するため「原因」が入ります。ハルカ部長：『失敗の原因から目を背けちゃダメ！私が一緒に分析してあげるから、早く立ち上がりなさい！』",
          "en": "To analyze the factor that led to the failure, 'cause' (gen'in) is used. Haruka: 'Don't turn away from the cause of failure! I'll analyze it with you, so stand back up already!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "結果": {
    "word": "結果",
    "reading": "けっか (kekka)",
    "meaning": "result; outcome",
    "level": "N3",
    "nuance": "Refers to the outcome of an action or event. Contrast with 原因 (cause). Can also be used as a conjunction 'as a result'. ⚠️ Haruka's Voice Column: 'Results are everything! ...But, that doesn't mean I don't care about your efforts. I've been watching you work hard all this time, okay?! ...N-Not that I have a crush on you or anything! Don't flatter yourself!' / 【ハルカ部長のワンポイント指導】『ビジネスでは結果がすべてよ！...でも、あんたがどれだけ頑張ってきたか、そのプロセスも私はちゃんと知ってるから。努力は裏切らないわ！...べ、別にあんたを特別視してるわけじゃないわよ！』",
    "exampleJa": "努力した結果、見事に試験に合格しました。",
    "exampleEn": "As a result of my efforts, I passed the exam beautifully.",
    "demoQuestions": [
      {
        "question": "長時間の議論の_______、新しい計画が決まりました。",
        "choices": ["原因", "経過", "結果", "目的"],
        "answers": ["結果"],
        "explanation": {
          "ja": "議論を経て至った結末を表すため「結果」が正解です。ハルカ部長：『二人の話し合いの結果、今日は私の奢りでご飯に行くことに決定しました！断る権利はないからね！』",
          "en": "Since it refers to the outcome reached after discussions, 'result' (kekka) is correct. Haruka: 'As a result of our discussion, it's decided that I'm treating you to dinner tonight! You have no right to refuse!'"
        }
      },
      {
        "question": "試験の_______が届くまで、とても不安です。",
        "choices": ["結果", "原因", "予定", "案内"],
        "answers": ["結果"],
        "explanation": {
          "ja": "試験の成否や得点などの合否結果を指すため「結果」が入ります。ハルカ部長：『試験の結果がどうであれ、あんたが頑張ったのは知ってるから。もしダメなら、私が慰めてあげる。』",
          "en": "To represent the passing or failing grade of the exam, 'result' (kekka) is used. Haruka: 'Whatever the exam result, I know how hard you worked. If you fail, I'll comfort you.'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "方法": {
    "word": "方法",
    "reading": "ほうほう (hōhō)",
    "meaning": "method; way; means",
    "level": "N3",
    "nuance": "Refers to the concrete method or way of doing something. Often interchangeable with やり方 but slightly more formal. ⚠️ Haruka's Voice Column: 'You don't know the proper study method?! Good grief... I have no choice then. I will teach you step-by-step under my personal guidance, so come over to my desk right now! Don't make me repeat myself!' / 【ハルカ部長のワンポイント指導】『勉強の方法がわからない？もー、仕方ないわね。手取り足取り教えてあげるから、今すぐ私のデスクの隣に来なさい！何度も言わせないでよね！』",
    "exampleJa": "この漢字を覚える良い方法はありませんか。",
    "exampleEn": "Is there a good method to memorize this kanji?",
    "demoQuestions": [
      {
        "question": "問題を解決するための良い_______を考えてください。",
        "choices": ["方法", "原因", "結果", "予定"],
        "answers": ["方法"],
        "explanation": {
          "ja": "問題をクリアするためのアプローチ・やり方を指すため「方法」が正解です。ハルカ部長：『問題の解決方法に悩んでるの？私に相談すれば一発なのに、意地張らないの！』",
          "en": "Since it refers to the approach or way to clear a problem, 'method' (hōhō) is correct. Haruka: 'Struggling with the solution method? You could solve it instantly by asking me, so stop being stubborn!'"
        }
      },
      {
        "question": "日本語が上手になる_______を教えてください。",
        "choices": ["習慣", "方法", "理由", "経験"],
        "answers": ["方法"],
        "explanation": {
          "ja": "上達するための手段やテクニックを指すため「方法」が適切です。ハルカ部長：『日本語上達の方法？私と毎日日本語でたくさんお喋りすることよ！ほら、今日も話しなさい！』",
          "en": "Since it refers to the means or techniques for improvement, 'method' (hōhō) is appropriate. Haruka: 'The method to master Japanese? Chatting with me in Japanese every day! Now, start talking!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "景色": {
    "word": "景色",
    "reading": "けしき (keshiki)",
    "meaning": "scenery; landscape",
    "level": "N3",
    "nuance": "Refers to the visual scenery or view, usually of nature or townscapes. ⚠️ Haruka's Voice Column: 'Wow, the scenery from this window is beautiful... Wait, what?! Were you staring at my profile instead of the view?! D-Dumbass! What are you looking at! Look forward, forward!' / 【ハルカ部長のワンポイント指導】『この窓からの景色、本当に綺麗ね...って、何よ？！景色じゃなくて私の横顔を見てたですって？！ば、バカ！どこ見てんのよ！前を向きなさい！前を！』",
    "exampleJa": "山の上から見た景色は最高でした。",
    "exampleEn": "The scenery seen from the top of the mountain was the best.",
    "demoQuestions": [
      {
        "question": "窓から見える秋の_______はとても美しいです。",
        "choices": ["様子", "景色", "状態", "場面"],
        "answers": ["景色"],
        "explanation": {
          "ja": "自然や風景を目で見たときの広がりを表すため「景色」が正解です。ハルカ部長：『秋の景色が綺麗だからって、ぼーっとしてないで仕事（勉強）しなさいよね！後で一緒に見るんだから！』",
          "en": "'Scenery' (keshiki) is correct as it describes the expanse of nature or landscape as seen by the eyes. Haruka: 'Don't just daydream because the autumn view is pretty! Do your work! We can look at it together later!'"
        }
      },
      {
        "question": "この町は、海と山の美しい_______で有名です。",
        "choices": ["背景", "景色", "様子", "環境"],
        "answers": ["景色"],
        "explanation": {
          "ja": "その土地が誇る景観を指すため「景色」が入ります。ハルカ部長：『こんな綺麗な景色、一人で見たってつまらないでしょ。私が一緒にいてあげるから感謝しなさい！』",
          "en": "To represent the landscape that the region is proud of, 'scenery' (keshiki) is used. Haruka: 'Looking at such pretty scenery alone is boring. I'll stay with you, so be grateful!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "季節": {
    "word": "季節",
    "reading": "きせつ (kisetsu)",
    "meaning": "season",
    "level": "N3",
    "nuance": "Refers to the four seasons (春・夏・秋・冬) or specific periods like the rainy season. ⚠️ Haruka's Voice Column: 'A new season is beginning... If only the seasons I spend with you could continue forever... W-Wait! I didn't mean anything weird! I just meant our work schedule!' / 【ハルカ部長のワンポイント指導】『新しい季節が始まるわね。あんたと一緒に過ごす季節が、これからもずっと続けばいいのに...って、な、何言わせるのよ！ただの仕事のスケジュールの話だからね！』",
    "exampleJa": "日本には美しい四つの季節があります。",
    "exampleEn": "Japan has four beautiful seasons.",
    "demoQuestions": [
      {
        "question": "私は果物が美味しい秋という_______が一番好きです。",
        "choices": ["期間", "季節", "時間", "様子"],
        "answers": ["季節"],
        "explanation": {
          "ja": "春夏秋冬という一年の区切りを指すため「季節」が正解です。ハルカ部長：『秋の季節が好きなの？確かに美味しいものがたくさんあって…別にあんたと焼き芋を半分こしたいわけじゃないわよ！』",
          "en": "Since it refers to the divisions of the year (Spring, Summer, Autumn, Winter), 'season' (kisetsu) is correct. Haruka: 'You like autumn? True, there's lots of delicious food... Not that I want to share a baked sweet potato with you or anything!'"
        }
      },
      {
        "question": "_______の変わり目は風邪を引きやすいので注意してください。",
        "choices": ["季節", "状態", "様子", "気分"],
        "answers": ["季節"],
        "explanation": {
          "ja": "時期の移り変わりを表すコロケーション「季節の変わり目」が適切です。ハルカ部長：『季節の変わり目に体調崩すなんて許さないんだから！温かくして寝なさいよ、バカ。』",
          "en": "The common collocation 'change of seasons' (kisetsu no kawarime) is appropriate. Haruka: 'I won't forgive you if you catch a cold during the change of seasons! Keep warm and sleep, dummy.'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "将来": {
    "word": "将来",
    "reading": "しょうらい (shōrai)",
    "meaning": "future (usually personal)",
    "level": "N3",
    "nuance": "Refers to the near or distant future of a person or society. Contrast with 未来 (mirai, which is broader/cosmic). ⚠️ Haruka's Voice Column: 'Your dream for the future? ...Whether I'm in that future or not... W-Wait! Don't take it the wrong way! I just mean whether you'll remain my subordinate or not! Gosh, you're dense!' / 【ハルカ部長のワンポイント指導】『あんたの将来の夢は？...その将来設計に、私がいるかどうか...って、そ、そういう意味じゃないわよ！私の優秀な部下として残るかどうかってこと！もう、バカ！』",
    "exampleJa": "将来は通訳になりたいと思っています。",
    "exampleEn": "I want to become an interpreter in the future.",
    "demoQuestions": [
      {
        "question": "_______の夢について作文を書きました。",
        "choices": ["将来", "過去", "昨日", "予定"],
        "answers": ["将来"],
        "explanation": {
          "ja": "個人のこれからの展望を示すため「将来（の夢）」が正解です。ハルカ部長：『将来の夢に向かって、今できる努力を完璧にやりなさいよね！私が毎日尻を叩いてあげるから！』",
          "en": "To indicate one's personal outlook moving forward, 'future' (shōrai) is correct. Haruka: 'Make effort perfectly for your future dreams! I'll be here daily to keep you on track!'"
        }
      },
      {
        "question": "科学技術は_______もっと進歩するでしょう。",
        "choices": ["将来", "過去", "以前", "予定"],
        "answers": ["将来"],
        "explanation": {
          "ja": "これから訪れる時間を指す言葉として「将来」が入ります。ハルカ部長：『将来、どんなに技術が進んでも、私の直接指導の厳しさと愛は変わらないんだからね！』",
          "en": "To represent the time yet to come, 'future' (shōrai) is used. Haruka: 'No matter how much technology advances in the future, the strictness and love of my guidance will never change!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "増える": {
    "word": "増える",
    "reading": "ふえる (fueru)",
    "meaning": "to increase; to multiply",
    "level": "N3",
    "nuance": "Intransitive verb representing an increase in quantity, size, or number. (Transitive: 増やす - to increase). ⚠️ Haruka's Voice Column: 'Every time your vocabulary weak points increase, the time I spend teaching you increases too... N-Not that I enjoy spending time with you or anything, okay?! It's just my job!' / 【ハルカ部長のワンポイント指導】『あんたの苦手な単語が増えるたびに、私が放課後に指導する時間も増えるのよね...。そ、それが内心嬉しいなんて、絶対に思ってないんだから！勘違いしないでよね！』",
    "exampleJa": "この町は、年々観光客が増えています。",
    "exampleEn": "The number of tourists in this town is increasing year by year.",
    "demoQuestions": [
      {
        "question": "最近、スマートフォンの利用者が_______います。",
        "choices": ["増えて", "減って", "続いて", "始まって"],
        "answers": ["増えて"],
        "explanation": {
          "ja": "数や量が増加している状態を表す自動詞「増える（増えて）」が正解です。ハルカ部長：『スマホの利用者が増えても、あんたは勉強中にスマホを触っちゃダメ！私だけを見てなさい！』",
          "en": "The intransitive verb 'increase' (fueru) is correct to describe the rising number or quantity. Haruka: 'Even if smartphone users increase, you aren't allowed to touch yours during study! Eyes on me!'"
        }
      },
      {
        "question": "やることが多すぎて、やさしいミスが_______しまいました。",
        "choices": ["増えて", "減って", "落ちて", "消えて"],
        "answers": ["増えて"],
        "explanation": {
          "ja": "ミスが多くなってしまったという文脈に合致するため「増えて」が入ります。ハルカ部長：『ミスが増えるなんて言語道断！焦らないように、私が手取り足取り確認してあげるわよ！』",
          "en": "'Increase' (fueru) fits the context of making more mistakes. Haruka: 'Increasing your mistakes is out of the question! To prevent panic, I will double-check everything with you step-by-step!'"
        }
      }
    ],
    "color": "#16a085"
  },
  "減る": {
    "word": "減る",
    "reading": "へる (heru)",
    "meaning": "to decrease; to diminish",
    "level": "N3",
    "nuance": "Intransitive verb representing a decrease in quantity or number. (Transitive: 減らす - to reduce). ⚠️ Haruka's Voice Column: 'Look at that! Your study mistakes have decreased! Well done, I'm proud of you... W-What are you grinning for?! Don't expect me to pet your head or anything! ...Unless you really want me to...' / 【ハルカ部長のワンポイント指導】『やったじゃない、ミスの数が明らかに減ったわね！よく頑張ったわ、えらいえらい...って、ニヤニヤすんじゃないわよ！頭を撫でてあげるなんて言ってないからね！』",
    "exampleJa": "人口が減ると、色々な社会問題が起こります。",
    "exampleEn": "When the population decreases, various social problems occur.",
    "demoQuestions": [
      {
        "question": "貯金が_______いくのを見るのは悲しいです。",
        "choices": ["減って", "増えて", "続いて", "上がって"],
        "answers": ["減って"],
        "explanation": {
          "ja": "量や額が少なくなっていく様子を表す自動詞「減る（減って）」が正解です。ハルカ部長：『お金が減るのは悲しい？だったら、無駄遣いしないで私との将来のために…って、ただの貯蓄の勧めよ！』",
          "en": "The intransitive verb 'decrease' (heru) is correct to describe a shrinking quantity or amount. Haruka: 'Losing money makes you sad? Then don't waste it, save it for our future... I mean, just regular financial advice!'"
        }
      },
      {
        "question": "しっかり準備したおかげで、本番の緊張が_______。",
        "choices": ["減った", "増えた", "起きた", "消えた"],
        "answers": ["減った"],
        "explanation": {
          "ja": "緊張の度合いが低下したことを示す「減った」が適切です。「消えた」も口語であり得ますが、度合いを表す表現としては「減った」が優位です。ハルカ部長：『私の指導のおかげで緊張が減った？ふ、ふん、感謝しなさいよね！』",
          "en": "'Decreased' (herutta) is appropriate to show a reduction in the degree of nervousness. Haruka: 'Your nervousness decreased thanks to my coaching? Hphm, make sure you show proper gratitude!'"
        }
      }
    ],
    "color": "#c0392b"
  },
  "続く": {
    "word": "続く",
    "reading": "つづく (tsuduku)",
    "meaning": "to continue; to last",
    "level": "N3",
    "nuance": "Intransitive verb meaning to go on without interruption or to remain in existence. (Transitive: 続ける - to continue). ⚠️ Haruka's Voice Column: 'If only this quiet time together could continue forever... W-Wait, no! I meant this peaceful office environment! Don't go getting weird ideas, you blockhead!' / 【ハルカ部長のワンポイント指導】『二人の穏やかな時間が、これからもずっと続けばいいのに...って、な、何を言わせるのよ！仕事の集中状態が続くって意味に決まってるでしょ、このお馬鹿さん！』",
    "exampleJa": "この雨は明日まで続くそうです。",
    "exampleEn": "They say this rain will continue until tomorrow.",
    "demoQuestions": [
      {
        "question": "良い天気が_______といいですね。",
        "choices": ["続くと", "始まると", "終わると", "変わると"],
        "answers": ["続くと"],
        "explanation": {
          "ja": "状態がそのまま継続することを表す自動詞「続く（続くと）」が正解です。ハルカ部長：『良い天気が続くといいね。ねえ、天気がいいし、今週末どこか行かない？...って、視察の話よ！』",
          "en": "The intransitive verb 'continue' (tsuduku) is correct to represent maintaining a state. Haruka: 'It would be nice if the good weather continues. Hey, since it's nice, want to go somewhere this weekend? ...I mean a field inspection!'"
        }
      },
      {
        "question": "彼らの友情は、大人になってもずっと_______。",
        "choices": ["続いた", "終わった", "減った", "伝わった"],
        "answers": ["続いた"],
        "explanation": {
          "ja": "関係が長く持続したことを表す「続いた」が適切です。ハルカ部長：『友情が大人になっても続くのって素敵ね。あんたと私のこの絆だって、絶対に続かせるんだから！』",
          "en": "'Continued' (tsuduku) is appropriate to show a long-lasting relationship. Haruka: 'Friendship lasting into adulthood is lovely. And you can bet I'll make sure our bond lasts too!'"
        }
      }
    ],
    "color": "#27ae60"
  },
  "比べる": {
    "word": "比べる",
    "reading": "くらべる (kuraberu)",
    "meaning": "to compare",
    "level": "N3",
    "nuance": "Transitive verb meaning to compare two or more things to find differences or similarities. Often used as AとBを比べる. ⚠️ Haruka's Voice Column: 'Don't you dare compare me with anyone else! Obviously, I'm the most perfect! ...I-It's just that I want to be the absolute best in your eyes, okay?! Stop making me say embarrassing things!' / 【ハルカ部長のワンポイント指導】『他の女性と私を比べないでよね！私の方が完璧に決まってるでしょ！...あんたの中で、私が一番でありたいだけなの。もう、恥ずかしいこと言わせないで！』",
    "exampleJa": "去年と比べて、今年はかなり暖かいです。",
    "exampleEn": "Compared to last year, it is quite warm this year.",
    "demoQuestions": [
      {
        "question": "二つの商品を_______、どちらにするか決めました。",
        "choices": ["比べて", "相談して", "予定して", "関係して"],
        "answers": ["比べて"],
        "explanation": {
          "ja": "物事を対照して比較する行為を表すため「比べて」が正解です。ハルカ部長：『他の人と私を比べたって無駄よ！私ほどあんたの面倒を見てあげる人、世界中探したっていなんだから！』",
          "en": "'Compare' (kuraberu) is correct as it describes contrasting things. Haruka: 'It's useless to compare me to others! You won't find anyone in the whole world who looks after you like I do!'"
        }
      },
      {
        "question": "東京は、他の都市に_______家賃が高いです。",
        "choices": ["比べて", "説明して", "遠慮して", "案内して"],
        "answers": ["比べて"],
        "explanation": {
          "ja": "「〜に比べて」の形で比較の基準を示す表現が正解です。ハルカ部長：『私の家賃と比べてあんたの家賃は安すぎ！...いっそ、私の広い部屋に引っ越してくる？なんてね！』",
          "en": "The pattern 'compared to' (ni kurabete) is correct. Haruka: 'Your rent is way too cheap compared to mine! ...Why don't you just move into my spacious room? Just kidding!'"
        }
      }
    ],
    "color": "#2980b9"
  },
  "表現": {
    "word": "表現",
    "reading": "ひょうげん (hyōgen)",
    "meaning": "expression; representation",
    "level": "N3",
    "nuance": "Refers to expressing feelings, thoughts, or ideas through words, art, or actions. Can be used with する as a verb (表現する). ⚠️ Haruka's Voice Column: 'That way of expressing your gratitude... it's a bit too straightforward and embarrassing! Gosh, stop teasing me! My face is not red, it's just the lighting!' / 【ハルカ部長のワンポイント指導】『あんたのその真っ直ぐな感謝の表現...ちょっとストレートすぎて照れるじゃない！もう、からかわないでよね！顔が赤いのは照明のせいよ！』",
    "exampleJa": "言葉で自分の気持ちを上手く表現できません。",
    "exampleEn": "I cannot express my feelings well in words.",
    "demoQuestions": [
      {
        "question": "この絵は、作者の孤独をよく_______しています。",
        "choices": ["表現", "計画", "準備", "説明"],
        "answers": ["表現"],
        "explanation": {
          "ja": "内面的な感情やテーマをアウトプットする行為なので「表現」が正解です。ハルカ部長：『自分の想いを表現するのは素晴らしいわ！あんたも私への愛を全力で表現してみなさい！…冗談よ！』",
          "en": "Since it means outputting inner emotions or themes, 'expression' (hyōgen) is correct. Haruka: 'Expressing your feelings is wonderful! Now, try expressing your love for me with all your might! ...Just kidding!'"
        }
      },
      {
        "question": "日本語には、英語に直しにくい独特な_______がたくさんあります。",
        "choices": ["言葉", "表現", "意味", "文字"],
        "answers": ["表現"],
        "explanation": {
          "ja": "言語化された言い回しや表現スタイルを指すため「表現」が最適です。ハルカ部長：『日本語のツンデレ表現は奥深いのよ！あんたもしっかり私のセリフのニュアンスを学びなさい！』",
          "en": "'Expression' (hyōgen) is best to refer to a phrasing or style of language. Haruka: 'Japanese tsundere expressions are profound! Make sure you learn the nuances of my lines properly!'"
        }
      }
    ],
    "color": "#8e44ad"
  },
  "伝える": {
    "word": "伝える",
    "reading": "つたえる (tsutayeru)",
    "meaning": "to convey; to report; to transmit",
    "level": "N3",
    "nuance": "Transitive verb meaning to pass on messages, information, traditions, or feelings to others. ⚠️ Haruka's Voice Column: 'Are my true feelings being conveyed to you...? W-Wait! I meant my work instructions! Do not go imagining anything weird! Gosh, you're hopeless!' / 【ハルカ部長のワンポイント指導】『私の本当の気持ち、ちゃんとあんたに伝わってるかしら...？って、な、何驚いてんのよ！仕事の業務指示のことに決まってるでしょ！変な誤解しないでよね！』",
    "exampleJa": "彼に、明日の会議の時間を伝えてください。",
    "exampleEn": "Please convey the meeting time for tomorrow to him.",
    "demoQuestions": [
      {
        "question": "自分の気持ちを言葉で相手に_______のは難しいです。",
        "choices": ["伝える", "説明する", "案内する", "紹介する"],
        "answers": ["伝える"],
        "explanation": {
          "ja": "メッセージや想いを届ける自動詞的な対象伝達なので「伝える」が正解です。ハルカ部長：『想いを伝えるのが難しい？だったら、言葉じゃなくて態度で示しなさいよ。たとえば…手を繋ぐとか。』",
          "en": "Since it represents delivering a message or feeling to someone, 'convey' (tsutayeru) is correct. Haruka: 'Hard to convey your feelings? Then show me through your actions, not words. For example... holding hands.'"
        }
      },
      {
        "question": "母に「よろしく」と_______ください。",
        "choices": ["伝えて", "話して", "教えて", "相談して"],
        "answers": ["伝えて"],
        "explanation": {
          "ja": "伝言を託す決まり文句「伝えてください」が正解です。ハルカ部長：『お母様によろしく伝えるの？う、嬉しくて緊張しちゃう…って、別に挨拶くらい普通にするわよ！』",
          "en": "The set phrase for passing on regards, 'convey' (tsutayeru), is correct. Haruka: 'Conveying regards to your mother? I'm so happy yet nervous... Wait, it's just a normal greeting!'"
        }
      }
    ],
    "color": "#d35400"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 1 (13 WORDS)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
