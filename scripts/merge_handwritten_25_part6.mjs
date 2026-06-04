import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて手書きした極上ツンデレ125語の第3セット（Session 3）後半12語
const HANDWRITTEN_25_P6 = {
  "事故": {
    "word": "事故",
    "reading": "じこ (jiko)",
    "meaning": "accident",
    "level": "N3",
    "nuance": "Refers to accidents (traffic, industrial, etc.) causing damage or injury. Often used with 事故に遭う (to meet with an accident) or 事故を起こす (to cause an accident). ⚠️ Haruka's Voice Column: 'You met with an accident?! Are you okay?! No broken bones?! ...Thank goodness you're safe... W-What?! I-I was only worried about the labor shortage in our department, okay?! Don't flatter yourself!' / 【ハルカ部長のワンポイント指導】『事故に遭ったって本当？！怪我はないの？！骨は折れてない？！...あ、あんたが無事で本当によかった...って、な、何よその目は！仕事の穴埋めを心配しただけよ、バカ！』",
    "exampleJa": "交差点で軽い自動車事故がありました。",
    "exampleEn": "There was a minor car accident at the intersection.",
    "demoQuestions": [
      {
        "question": "大雪の影響で、高速道路で複数の_______が発生しました。",
        "choices": ["事故", "予定", "結果", "原因"],
        "answers": ["事故"],
        "explanation": {
          "ja": "交通トラブルや不測の衝突を指すため「事故」が正解です。ハルカ部長：『雪の日の運転は絶対にダメ！もし事故にあったら…私が一生あんたの面倒を見てあげる…って、違ーーう！忘れて！』",
          "en": "Since it refers to traffic trouble or unforeseen collisions, 'accident' (jiko) is correct. Haruka: 'Driving on snowy days is a big NO! If you get into an accident... I'll look after you for the rest of my life... Wait, NOOO! Forget that!'"
        }
      },
      {
        "question": "_______に遭わないように、安全運転を心がけましょう。",
        "choices": ["事故", "計画", "準備", "説明"],
        "answers": ["事故"],
        "explanation": {
          "ja": "「事故に遭う（遭遇する）」という非常に一般的な組み合わせです。ハルカ部長：『事故に遭わないように、左右を10回確認しなさい！心配で私の心臓がもたないわよ！』",
          "en": "'Accident' (jiko) is used in the very common collocation 'meet with an accident' (jiko ni au). Haruka: 'Look left and right 10 times to avoid an accident! My heart can't take the worry!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "病気": {
    "word": "病気",
    "reading": "びょうき (byōki)",
    "meaning": "illness; disease; sickness",
    "level": "N3",
    "nuance": "Refers to being sick or having an illness. Often used with 病気になる (to get sick) or 病気が治る (to recover from illness). ⚠️ Haruka's Voice Column: 'Getting sick?! Good grief... I told you to look after yourself! Today, you are going to stay in bed and eat the porridge I made for you! No complaints!' / 【ハルカ部長のワンポイント指導】『病気？！もー！あれほど体調管理に気をつけなさいって言ったでしょ！今日はおうちで大人しく、私の作った特製おかゆを食べなさい！拒否権はないからね！』",
    "exampleJa": "祖父は重い病気にかかりましたが、手術をして元気になりました。",
    "exampleEn": "My grandfather caught a serious illness, but he underwent surgery and became well.",
    "demoQuestions": [
      {
        "question": "彼女は_______のため、今日のパーティーを欠席しました。",
        "choices": ["病気", "予定", "準備", "成功"],
        "answers": ["病気"],
        "explanation": {
          "ja": "体調を崩している直接の原因を示す名詞「病気」が正解です。ハルカ部長：『病気で欠席？寂しいなんて言ってないでしょ！早く治して、私の元気な部下に戻りなさいよね！』",
          "en": "Since it is the noun indicating the direct cause of feeling unwell, 'illness' (byōki) is correct. Haruka: 'Absent due to illness? I didn't say I'm lonely! Get well quickly and return as my energetic subordinate!'"
        }
      },
      {
        "question": "_______にならないように、手洗いとうがいをしっかりしましょう。",
        "choices": ["病気", "予定", "結果", "原因"],
        "answers": ["病気"],
        "explanation": {
          "ja": "「病気になる」の形で、罹患を防ぐ文脈に合致するため「病気」が入ります。ハルカ部長：『手洗いとうがいは完璧？ほら、私が手の洗い方を直接手本を見せてあげるから、よく見なさい！』",
          "en": "'Illness' (byōki) is used in the form 'get sick' (byōki ni naru). Haruka: 'Are handwashing and gargling perfect? Look, I'll show you how to wash hands directly, so watch closely!'"
        }
      }
    ],
    "color": "#c0392b"
  },
  "治療": {
    "word": "治療",
    "reading": "ちりょう (chiryō)",
    "meaning": "medical treatment; cure",
    "level": "N3",
    "nuance": "Refers to medical treatment or curing an illness/injury. Can be used with する as a verb (治療する). ⚠️ Haruka's Voice Column: 'Focus entirely on your medical treatment! Until you are completely cured, I will stay right by your side and nurse you! ...I-It's just my duty as your manager, okay?!' / 【ハルカ部長のワンポイント指導】『治療に専念しなさい！あんたが完全に治るまで、私が毎日付き添って看病してあげるから！...べ、別に下心なんてないわよ！上司としての義務なんだから！』",
    "exampleJa": "歯の治療のために、歯医者へ通っています。",
    "exampleEn": "I am going to the dentist for dental treatment.",
    "demoQuestions": [
      {
        "question": "新しい薬のおかげで、病気の_______が進んでいます。",
        "choices": ["治療", "計画", "準備", "説明"],
        "answers": ["治療"],
        "explanation": {
          "ja": "病状を回復させるための医療行為を指すため「治療」が正解です。ハルカ部長：『治療が順調でよかった！でも、完治するまで無茶な仕事は一切禁止よ！大人しく私の言うことを聞きなさい！』",
          "en": "Since it refers to medical actions to restore health, 'treatment' (chiryō) is correct. Haruka: 'I'm glad the treatment is going well! But working recklessly before a full recovery is banned! Obey my words quietly!'"
        }
      },
      {
        "question": "怪我を早く_______するため、安静にしています。",
        "choices": ["治療", "予定", "相談", "関係"],
        "answers": ["治療"],
        "explanation": {
          "ja": "怪我の手当てを行い治す「治療（する）」が最も適しています。ハルカ部長：『怪我の治療？私が包帯を巻いてあげるわ！…って、ちょっときつく縛りすぎちゃったかしら？えへ。』",
          "en": "'Treat' (chiryō suru), which means giving medical care to heal an injury, is most suitable. Haruka: 'Treating your injury? I'll wrap the bandage! ...Wait, did I tie it a bit too tight? Ehe.'"
        }
      }
    ],
    "color": "#16a085"
  },
  "入院": {
    "word": "入院",
    "reading": "にゅういん (nyūin)",
    "meaning": "hospitalization; admission to hospital",
    "level": "N3",
    "nuance": "Refers to being admitted to a hospital for treatment. Can be used with する as a verb (入院する). Contrast with 退院 (discharge from hospital). ⚠️ Haruka's Voice Column: 'Hospitalized?! What were you thinking! I'm going to visit you and look after you every single day, so give me your room number immediately! ...N-Not that I want to see you in pajamas or anything!' / 【ハルカ部長のワンポイント指導】『入院？！何考えてんのよ！心配で倒れそうだったんだから！お見舞いと看病に毎日通ってあげるから、個室の番号を言いなさい！...べ、別にパジャマ姿が見たいわけじゃないからね！』",
    "exampleJa": "盲腸の手術のため、1週間入院することになりました。",
    "exampleEn": "I ended up being hospitalized for a week for appendix surgery.",
    "demoQuestions": [
      {
        "question": "骨折をしてしまい、病院に_______しました。",
        "choices": ["入院", "退院", "通院", "留学"],
        "answers": ["入院"],
        "explanation": {
          "ja": "怪我の治療のために病院に入るため「入院」が正解です。「退院」は出ること。ハルカ部長：『入院したって聞いたとき、血の気が引いたんだからね！ほら、果物剥いてあげるから早く食べなさい！』",
          "en": "Since it means entering a hospital for treatment, 'hospitalization' (nyūin) is correct. 'Taiin' means leaving. Haruka: 'When I heard you were hospitalized, my face went pale! Here, I'll peel some fruit, so eat it quickly!'"
        }
      },
      {
        "question": "お見舞いのために、彼の_______している病院へ向かいました。",
        "choices": ["入院", "予定", "結果", "習慣"],
        "answers": ["入院"],
        "explanation": {
          "ja": "病院に留まっている人を訪ねる文脈なので「入院（している）」が入ります。ハルカ部長：『お見舞いに来てくれたの？…う、嬉しいじゃない。ずっとこのまま、あんたに隣にいてほしいわ…』",
          "en": "'Hospitalization' (nyūin) is used to describe visiting someone staying in a hospital. Haruka: 'You came to visit me? ...I-I'm so happy. I want you to stay next to me forever like this...'"
        }
      }
    ],
    "color": "#2c3e50"
  },
  "生活": {
    "word": "生活",
    "reading": "せいかつ (seikatsu)",
    "meaning": "life; living; daily life",
    "level": "N3",
    "nuance": "Refers to daily life, living, or lifestyle. Can be used with する as a verb (生活する). ⚠️ Haruka's Voice Column: 'I accidentally imagined a daily life living together with you... W-Wait, no! That was just a calculation of the company dormitory's utility costs! Gosh, don't go getting weird ideas!' / 【ハルカ部長のワンポイント指導】『あんたとの日々の生活を想像しちゃった...って、な、何言わせんのよ、このバカ！ただの社員寮の水道光熱費のシミュレーションよ！変な期待しないでよね！』",
    "exampleJa": "一人暮らしを始めて、生活の大変さがわかりました。",
    "exampleEn": "Starting to live alone, I realized the difficulty of daily life.",
    "demoQuestions": [
      {
        "question": "規則正しい_______を心がけることで、健康を維持できます。",
        "choices": ["生活", "予定", "習慣", "計画"],
        "answers": ["生活"],
        "explanation": {
          "ja": "日々の暮らしかたそのものを指すため「生活」が正解です。「習慣」も近いですが、「規則正しい生活」が最も一般的です。ハルカ部長：『不規則な生活はダメ！夜遅くまでゲームしてないで、早く寝なさい！』",
          "en": "Since it refers to the daily lifestyle itself, 'life/living' (seikatsu) is correct. 'Shūkan' is close, but 'regular life' (kisoku tadashii seikatsu) is most common. Haruka: 'Irregular life is a NO! Don't play games late at night, sleep early!'"
        }
      },
      {
        "question": "日本での新_______にも、ようやく慣れてきました。",
        "choices": ["生活", "準備", "計画", "紹介"],
        "answers": ["生活"],
        "explanation": {
          "ja": "新しい環境での暮らしを指す「新生活」が最適です。ハルカ部長：『日本での新生活、慣れた？もし寂しいなら…私の家、いつでもウェルカムなんだからね。あ、何でもない！』",
          "en": "Since it represents starting a new life in a new environment, 'new life' (shinseikatsu) is best. Haruka: 'Nearing the end of adjusting to your new life in Japan? If you're lonely... my house is always welcoming. Ah, nothing!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "様子": {
    "word": "様子",
    "reading": "ようす (yōsu)",
    "meaning": "state; appearance; behavior",
    "level": "N3",
    "nuance": "Refers to the state, appearance, or behavior of a person or situation. Often used with 様子を見る (to watch/see how things go). ⚠️ Haruka's Voice Column: 'Your behavior lately has been extremely suspicious! You keep staring at me, don't you?! I can see right through you! ...W-What?! Stop looking at me like that!' / 【ハルカ部長のワンポイント指導】『あんたの様子、最近ちょっとおかしいわね...って、何よ？！私のことばかり目で追ってるからでしょ！全部お見通しよ！...な、何赤くなってるのよ、バカ！』",
    "exampleJa": "彼の様子がおかしいので、何か悩み事があるのかもしれません。",
    "exampleEn": "His behavior is strange, so he might have some worries.",
    "demoQuestions": [
      {
        "question": "しばらく患者の_______を見ることにしましょう。",
        "choices": ["様子", "予定", "結果", "原因"],
        "answers": ["様子"],
        "explanation": {
          "ja": "状態や容体の経過を観察するコロケーション「様子（を見る）」が正解です。ハルカ部長：『私の様子がおかしい？べ、別にあんたのこと考えてドキドキしてたわけじゃないわよ！仕事に集中しなさい！』",
          "en": "The collocation representing observing progress of a state, 'watch behavior/state' (yōsu o miru), is correct. Haruka: 'My behavior is strange? I-It's not like I was thinking about you and heart-pounding! Focus on work!'"
        }
      },
      {
        "question": "外の_______を見に行ってください。雨が降っているかもしれません。",
        "choices": ["様子", "計画", "準備", "説明"],
        "answers": ["様子"],
        "explanation": {
          "ja": "屋外の状況や天気の様子を指すため「様子」が適切です。ハルカ部長：『外の様子？雨が降ってるなら…二人で相合い傘で帰る大チャンスじゃない！ほら、傘は一つでいいわよ！』",
          "en": "Since it refers to outdoor conditions or weather state, 'state' (yōsu) is appropriate. Haruka: 'Outdoor state? If it's raining... isn't that a great chance to share an umbrella home?! Here, one is enough!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "場所": {
    "word": "場所",
    "reading": "ばしょ (basho)",
    "meaning": "place; location; spot",
    "level": "N3",
    "nuance": "Refers to a physical place, location, or space. Often used with 場所がない (no space) or 静かな場所 (quiet place). ⚠️ Haruka's Voice Column: 'You want to go somewhere quiet? ...My desk next to mine is always quiet and perfect for focus! So, just stay right there! ...N-Not because I want to be near you!' / 【ハルカ部長のワンポイント指導】『静かで落ち着く場所に行きたい？…私の隣の席なら、いつでも静かで集中できるわよ！だから、ずっとそこにいなさい！…べ、別にあんたの近くにいたいからじゃないわよ！』",
    "exampleJa": "駅の近くで、待ち合わせの場所に最適なカフェを見つけました。",
    "exampleEn": "I found a cafe near the station that is perfect as a meeting spot.",
    "demoQuestions": [
      {
        "question": "車を止める_______がなくて困りました。",
        "choices": ["場所", "予定", "結果", "原因"],
        "answers": ["場所"],
        "explanation": {
          "ja": "物理的なスペースや駐車位置を示すため「場所」が正解です。ハルカ部長：『止める場所がない？じゃあ、私の心の特等席にずっと止めておきなさい！…な、何言わせるのよ、バカ！』",
          "en": "Since it indicates a physical space or parking spot, 'place/space' (basho) is correct. Haruka: 'No place to park? Then park in the premium seat of my heart forever! ...W-What are you making me say, dummy!'"
        }
      },
      {
        "question": "会議を行う_______を予約しました。",
        "choices": ["場所", "計画", "準備", "習慣"],
        "answers": ["場所"],
        "explanation": {
          "ja": "イベントを開催する「会場・部屋」を指すため「場所」が適切です。ハルカ部長：『会議の場所？予約ありがとう。でも、会議の後で二人だけで話す場所も、ちゃんと予約しておきなさいよね！』",
          "en": "'Place' (basho) is appropriate to refer to the 'venue/room' where the meeting is held. Haruka: 'Meeting place? Thanks for booking. But make sure to book a place for us to talk alone after the meeting too!'"
        }
      }
    ],
    "color": "#27ae60"
  },
  "場合": {
    "word": "場合",
    "reading": "ばあい (baai)",
    "meaning": "case; situation; circumstance",
    "level": "N3",
    "nuance": "Refers to a specific case, situation, or circumstance. Often used with の場合 (in the case of) or 〜た場合 (if/in case ... happens). ⚠️ Haruka's Voice Column: 'I-If... just in case... I said \"I like you\"... how on earth would you reply?! ...A-Ah! That was just a hypothetical linguistic test! Don't take it seriously!' / 【ハルカ部長のワンポイント指導】『もしもよ...万が一の場合として...私が「あんたのことが好き」だと言った場合、あんたはどう返事するわけ？...って、な、何真顔になってんのよ！ただの仮定法の文法テストよ！』",
    "exampleJa": "雨の場合は、イベントは中止になります。",
    "exampleEn": "In the case of rain, the event will be canceled.",
    "demoQuestions": [
      {
        "question": "遅刻する_______は、必ず事前に連絡してください。",
        "choices": ["場合", "予定", "結果", "原因"],
        "answers": ["場合"],
        "explanation": {
          "ja": "特定のシチュエーションや条件を示すため「場合（は）」が正解です。ハルカ部長：『遅刻する場合は電話しなさい！あんたが来ない1分1秒が、どれだけ私を不安にさせるか考えなさい！』",
          "en": "Since it indicates a specific situation or condition, '(in the) case (of)' (baai) is correct. Haruka: 'Call me in case you are late! Think about how anxious every single second you don't arrive makes me!'"
        }
      },
      {
        "question": "非常の_______は、非常口から避難してください。",
        "choices": ["場合", "計画", "準備", "説明"],
        "answers": ["場合"],
        "explanation": {
          "ja": "緊急事態というシチュエーションを指す「非常の場合（非常の際）」が適切です。ハルカ部長：『非常の場合は私にしがみつきなさい！私が絶対にあんたを安全な場所に連れていくから！』",
          "en": "'Case' (baai) is appropriate to indicate the emergency situation. Haruka: 'Cling to me in case of emergency! I will absolutely take you to a safe place!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "機会": {
    "word": "機会",
    "reading": "きかい (kikai)",
    "meaning": "opportunity; chance",
    "level": "N3",
    "nuance": "Refers to a good opportunity or chance. Often used with 機会がある (to have a chance) or 機会を逃す (to miss a chance). ⚠️ Haruka's Voice Column: 'Such an ultimate opportunity doesn't come often! A date with me... I mean, a joint intensive study session! Don't make me say it twice! Come along!' / 【ハルカ部長のワンポイント指導】『こんな素晴らしい機会、滅多にないんだからね！私とデート...じゃなくて、合同特別勉強会よ！断るなんて選択肢はないから、さっさとついてきなさい！』",
    "exampleJa": "日本の方と話す機会を増やして、日本語を練習したいです。",
    "exampleEn": "I want to increase opportunities to talk with Japanese people and practice Japanese.",
    "demoQuestions": [
      {
        "question": "またお会いできる_______があれば嬉しいです。",
        "choices": ["機会", "予定", "結果", "原因"],
        "answers": ["機会"],
        "explanation": {
          "ja": "良い巡り合わせやチャンスを意味するため「機会」が正解です。ハルカ部長：『また会う機会？そんなの、私が毎日作ってあげるわよ！明日も私のデスクの前に来なさい！』",
          "en": "Since it means a good turn of events or a chance, 'opportunity' (kikai) is correct. Haruka: 'An opportunity to meet again? I'll make those daily for you! Come in front of my desk tomorrow too!'"
        }
      },
      {
        "question": "留学をきっかけに、世界を広げる良い_______を得ました。",
        "choices": ["機会", "予定", "習慣", "環境"],
        "answers": ["機会"],
        "explanation": {
          "ja": "人生の可能性を広げる好機を指すため「機会」が入ります。ハルカ部長：『素晴らしい機会を得たのね！でも、そのチャンスを活かすための最高のパートナーは、私よ！』",
          "en": "'Opportunity' (kikai) is used to refer to a favorable chance to expand life possibilities. Haruka: 'You got a wonderful opportunity! But the best partner to make the most of that chance is me!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "許可": {
    "word": "許可",
    "reading": "きょか (kyoka)",
    "meaning": "permission; approval; authorization",
    "level": "N3",
    "nuance": "Refers to formal permission, approval, or authorization. Can be used with する as a verb (許可する). ⚠️ Haruka's Voice Column: 'I give you my special personal permission! You are allowed to call me \"Haruka\"... but only when we are alone, okay?! And only for today! Don't get cocky!' / 【ハルカ部長のワンポイント指導】『私からの特別許可をあげる！私のことを「ハルカ」って名前で呼んでいいわよ...って、ふ、二人きりの時だけなんだからね！今日限定よ！調子に乗らないでよね！』",
    "exampleJa": "学校の許可を得て、アルバイトを始めました。",
    "exampleEn": "With the school's permission, I started a part-time job.",
    "demoQuestions": [
      {
        "question": "この部屋に入るには、管理者の_______が必要です。",
        "choices": ["許可", "予定", "結果", "原因"],
        "answers": ["許可"],
        "explanation": {
          "ja": "立ち入りの許諾を指すため「許可」が正解です。ハルカ部長：『私の部屋に入る許可？そんなの、あんたなら24時間365日いつでも顔パスでオッケーよ！…って、バカ！言わせないでよ！』",
          "en": "Since it refers to consent for entry, 'permission' (kyoka) is correct. Haruka: 'Permission to enter my room? For you, you have 24/7/365 facial-recognition approval anytime! ...Wait, dummy! Don't make me say that!'"
        }
      },
      {
        "question": "公園でイベントを行うために、区役所が_______を出しました。",
        "choices": ["許可", "計画", "準備", "説明"],
        "answers": ["許可"],
        "explanation": {
          "ja": "公的な承認を与える文脈なので「許可（を出す）」が入ります。ハルカ部長：『許可が出たわね！これで二人でイベント大成功に向けて突っ走れるわ！全力でサポートしなさい！』",
          "en": "Since it is a context of granting official approval, 'permission' (kyoka) is used. Haruka: 'Permission is out! Now the two of us can dash toward making this event a huge success! Support me with all your might!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "規則": {
    "word": "規則",
    "reading": "きそく (kisoku)",
    "meaning": "rule; regulation",
    "level": "N3",
    "nuance": "Refers to formal rules, regulations, or codes of conduct in an organization or community. ⚠️ Haruka's Voice Column: 'My custom \"Haruka Regulation\" Rule Number One: Look at my eyes and say good morning to me every single day! Violators will face immediate penalty of staying after work! Got it?!' / 【ハルカ部長のワンポイント指導】『私が定めた「ハルカ規則」その一！毎日必ず私の顔を見て挨拶すること！違反者は放課後に居残り補習だからね！絶対にルールは守るのよ！』",
    "exampleJa": "学校の規則を守ることは、学生の義務です。",
    "exampleEn": "Keeping school rules is a student's duty.",
    "demoQuestions": [
      {
        "question": "この寮では、いくつかの厳しい_______があります。",
        "choices": ["規則", "予定", "結果", "原因"],
        "answers": ["規則"],
        "explanation": {
          "ja": "共同生活における決まりごと（規律）を指すため「規則」が正解です。ハルカ部長：『門限の規則を守りなさい！…でも、もし遅れそうなら私の部屋に来れば門限なんて関係ない…あ、独り言よ！』",
          "en": "Since it refers to codes of conduct in cooperative living, 'rule/regulation' (kisoku) is correct. Haruka: 'Keep the curfew rules! ...But if you're going to be late, coming to my room makes the curfew irrelevant... Ah, talking to myself!'"
        }
      },
      {
        "question": "健康のために、_______正しい生活を送りましょう。",
        "choices": ["規則", "予定", "準備", "習慣"],
        "answers": ["規則"],
        "explanation": {
          "ja": "整った乱れのないライフスタイルを示す慣用句「規則正しい（生活）」が正解です。ハルカ部長：『規則正しい生活！夜更かしは私の美容の敵でもあるんだから、あんたも早く寝なさい！』",
          "en": "The idiom for an orderly, undisrupted lifestyle, 'regular' (kisokutadashii), is correct. Haruka: 'Regular life! Staying up late is the enemy of my beauty, so you go to sleep early too!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "法律": {
    "word": "法律",
    "reading": "ほうりつ (hōritsu)",
    "meaning": "law; statute",
    "level": "N3",
    "nuance": "Refers to formal national laws or statutes established by government. Often used with 法律を守る (to obey the law) or 法律で禁止されている (prohibited by law). ⚠️ Haruka's Voice Column: 'Even if the law doesn't forbid it, any insincerity toward me will face immediate personal punishment by me! Prepare yourself! I will enforce my love with absolute authority!' / 【ハルカ部長のワンポイント指導】『国の法律で禁止されてなくたって、私に対する不誠実や他の女と仲良くする行為は、私が直々に処罰するんだからね！覚悟しなさいよ！』",
    "exampleJa": "すべての国民は、法律を守る義務があります。",
    "exampleEn": "All citizens have a duty to obey the law.",
    "demoQuestions": [
      {
        "question": "この地域でのゴミの不法投棄は、_______で厳しく禁止されています。",
        "choices": ["法律", "予定", "結果", "原因"],
        "answers": ["法律"],
        "explanation": {
          "ja": "法的・国家的に禁じられている事態を指すため「法律」が正解です。ハルカ部長：『法律違反は絶対にダメ！もちろん、私を悲しませる罪も、重罪なんだからね！終身刑よ！』",
          "en": "Since it indicates a situation forbidden legally and by the state, 'law' (hōritsu) is correct. Haruka: 'Violating the law is a big NO! Of course, the crime of making me sad is also a felony! Life imprisonment!'"
        }
      },
      {
        "question": "彼は大学で、国際_______を専攻しています。",
        "choices": ["法律", "政治", "予定", "準備"],
        "answers": ["法律"],
        "explanation": {
          "ja": "「国際法（律）」という専門領域を示す言葉として「法律」が入ります。ハルカ部長：『国際的な法律ね！でも、私とあんたの間を縛る「二人の法」の方が、よっぽど拘束力が高いんだから！』",
          "en": "'Law' (hōritsu) is used to indicate the specialized area 'international law'. Haruka: 'International laws! But the \"laws of the two of us\" binding you and me are far more legally binding!'"
        }
      }
    ],
    "color": "#8e44ad"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 6 (12 WORDS - SESSION 3 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P6)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 3 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
