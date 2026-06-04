import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて手書きした極上ツンデレ125語の第3セット（Session 3）前半13語
const HANDWRITTEN_25_P5 = {
  "目標": {
    "word": "目標",
    "reading": "もくひょう (mokuhyō)",
    "meaning": "goal; target; objective",
    "level": "N3",
    "nuance": "Refers to a specific target, milestone, or goal (often numerical or tangible). Contrast with 目的 (purpose, which is the abstract reason). ⚠️ Haruka's Voice Column: 'Setting a clear target is the secret to success! My current target? It's to make you the most capable employee under my direct guidance! ...N-Not that I want to keep you by my side forever or anything! Don't get the wrong idea!' / 【ハルカ部長のワンポイント指導】『明確な目標を立てることは成功への第一歩よ！私の今の目標？それは、あんたを私の下で誰よりも優秀な人材に育てることよ！...べ、別にあんたをずっと手元に置いておきたいわけじゃないからね！勘違いしないで！』",
    "exampleJa": "今年の目標は、JLPT N3に高得点で合格することです。",
    "exampleEn": "My goal for this year is to pass the JLPT N3 with a high score.",
    "demoQuestions": [
      {
        "question": "来月の売上_______を達成するために、新しい戦略を立てました。",
        "choices": ["目標", "原因", "結果", "予定"],
        "answers": ["目標"],
        "explanation": {
          "ja": "数値的・具体的なめあてを指すため「（売上）目標」が正解です。ハルカ部長：『来月の目標達成に向けて、全力で突っ走るわよ！遅れないよう、私の背中をしっかり見てついてきなさい！』",
          "en": "Since it refers to a numerical or specific milestone, '(sales) target' (mokuhyō) is correct. Haruka: 'We are running at full speed toward next month's goal! Watch my back closely and keep up!'"
        }
      },
      {
        "question": "_______に向かって一歩一歩進むことが、成功への道です。",
        "choices": ["目標", "予定", "説明", "準備"],
        "answers": ["目標"],
        "explanation": {
          "ja": "目指すべき標的に向かって進むため「目標」が入ります。ハルカ部長：『目標を見失いそうになったら、いつでも私の顔を見なさい！私がいつだってあんたの道標になってあげるから！』",
          "en": "'Target/goal' (mokuhyō) is used as it means moving toward a landmark. Haruka: 'If you're about to lose sight of your goal, just look at my face! I will always be your guidepost!'"
        }
      }
    ],
    "color": "#16a085"
  },
  "自由": {
    "word": "自由",
    "reading": "じゆう (jiyū)",
    "meaning": "freedom; liberty; free",
    "level": "N3",
    "nuance": "Refers to a state of being free, without restriction. Often used as a な-adjective (自由な) or a noun. ⚠️ Haruka's Voice Column: 'You want complete freedom? Fine! You can do whatever you like! ...But... if you choose to walk away from me... I-I'll be extremely lonely... W-What?! Just shut up and stay where you are!' / 【ハルカ部長のワンポイント指導】『自由になりたいの？いいわよ！あんたの好きなようにしなさい！...でも...もしあんたが私の目の届かないところに行っちゃったら...わ、私は凄く寂しい...って、な、何言わせるのよ、バカ！ここにいなさい！』",
    "exampleJa": "週末は自由な時間があるので、のんびり過ごします。",
    "exampleEn": "I have free time on weekends, so I spend it relaxing.",
    "demoQuestions": [
      {
        "question": "この国では、言論の_______が保障されています。",
        "choices": ["自由", "予定", "結果", "原因"],
        "answers": ["自由"],
        "explanation": {
          "ja": "制限されない権利としての「（言論の）自由」が正解です。ハルカ部長：『言論の自由ね！でもね、私の前で「部長が可愛い」って言う自由だけは制限させてもらうわ…照れるから！』",
          "en": "Since it refers to unrestricted rights, 'freedom (of speech)' (jiyū) is correct. Haruka: 'Freedom of speech! But I will restrict your freedom to say \"the manager is cute\" in front of me... because it makes me blush!'"
        }
      },
      {
        "question": "自分の意見を_______に発言できる環境が理想的です。",
        "choices": ["自由", "心配", "遠慮", "丁寧"],
        "answers": ["自由"],
        "explanation": {
          "ja": "「自由に（発言する）」の形で、気兼ねなく行う様子を示すため「自由」が最適です。ハルカ部長：『自由に意見を言いなさい！あんたの発言なら、どんな些細なことでも私は真剣に耳を傾けるから！』",
          "en": "In the form of 'freely' (jiyū ni) to show doing something without restraint, 'free' (jiyū) is best. Haruka: 'Speak your mind freely! If it's your opinion, I will listen seriously to every tiny detail!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "平和": {
    "word": "平和",
    "reading": "へいわ (heiwa)",
    "meaning": "peace; harmony",
    "level": "N3",
    "nuance": "Refers to a state of peace, tranquility, or harmony, without conflict or war. Often used as a な-adjective (平和な) or a noun. ⚠️ Haruka's Voice Column: 'World peace is wonderful, isn't it? ...But, more than global harmony, the peaceful, quiet days spent drinking tea together with you at this office are what I cherish the absolute most! ...N-Not that it's a date or anything!' / 【ハルカ部長のワンポイント指導】『世界平和って本当に素晴らしいわよね。...でもね、地球の平和も大事だけど、このオフィスであんたと二人でお茶を飲みながら過ごす平和な時間が、私にとって一番大切なの。…って、勘違いすんじゃないわよ！』",
    "exampleJa": "戦争のない、平和な世界を築くことが大切です。",
    "exampleEn": "It is important to build a peaceful world without war.",
    "demoQuestions": [
      {
        "question": "私たちは、争いのない_______な暮らしを望んでいます。",
        "choices": ["平和", "危険", "不安", "複雑"],
        "answers": ["平和"],
        "explanation": {
          "ja": "争いや危険がない穏やかな暮らしなので「平和（な）」が正解です。ハルカ部長：『平和な毎日を送るためにも、今日の仕事を完璧に終わらせなさいよね！そしたら特別に一緒にお茶してあげる！』",
          "en": "Since it refers to a calm life without conflicts or danger, 'peaceful' (heiwa na) is correct. Haruka: 'To spend a peaceful day, finish today's work perfectly! If you do, I'll specially have tea with you!'"
        }
      },
      {
        "question": "地球の_______を守るために、国際的な協力が必要です。",
        "choices": ["平和", "予定", "結果", "原因"],
        "answers": ["平和"],
        "explanation": {
          "ja": "国際社会における安全と無衝突の状態を示す「平和」が入ります。ハルカ部長：『国際的な協力もいいけど、まずは私とあんたの平和な協力関係（パートナーシップ）を深めるのが先でしょ！』",
          "en": "To indicate the state of safety and non-conflict in international society, 'peace' (heiwa) is used. Haruka: 'Global cooperation is fine, but deepening the peaceful partnership between you and me comes first!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "文化": {
    "word": "文化",
    "reading": "ぶんか (bunka)",
    "meaning": "culture; civilization",
    "level": "N3",
    "nuance": "Refers to the culture, civilization, or customs of a nation or society. Often used with がある (to have culture) or に触れる (to experience culture). ⚠️ Haruka's Voice Column: 'Japanese culture is profound, isn't it? ...W-What?! \"The manager's tsundere attitude is the best part of Japanese culture\"?! N-No it isn't! Gosh, stop saying weird things during business meetings!' / 【ハルカ部長のワンポイント指導】『日本の伝統文化って本当に奥深いのよ。...って、ええっ？！「部長のツンデレこそが日本最高の文化」？！し、仕事のミーティング中に変なこと言うんじゃないわよ！照れるじゃない！』",
    "exampleJa": "留学を通して、異国の文化に触れることができました。",
    "exampleEn": "Through studying abroad, I was able to experience a foreign culture.",
    "demoQuestions": [
      {
        "question": "京都には、日本の伝統的な_______が今も息づいています。",
        "choices": ["文化", "計画", "準備", "説明"],
        "answers": ["文化"],
        "explanation": {
          "ja": "世代を超えて受け継がれる生活様式や精神性を表すため「文化」が正解です。ハルカ部長：『京都の文化を一緒に体験しに行かない？お寺を巡って、最後に美味しい抹茶パフェを食べるの！…出張の合間よ！』",
          "en": "Since it refers to the lifestyle and spirituality passed down through generations, 'culture' (bunka) is correct. Haruka: 'Want to go experience Kyoto's culture together? We'll tour temples and end with a delicious matcha parfait! ...It's during a business trip break!'"
        }
      },
      {
        "question": "様々な国の_______を理解することは、国際社会において重要です。",
        "choices": ["文化", "予定", "結果", "原因"],
        "answers": ["文化"],
        "explanation": {
          "ja": "各社会特有の習慣や価値観を示すため「文化」が入ります。ハルカ部長：『異文化理解は大切ね。あんたも私の「怒り（ツン）」という名の文化的な愛情表現を、もっと深く理解しなさい！』",
          "en": "Since it represents the customs and values specific to each society, 'culture' (bunka) is used. Haruka: 'Understanding different cultures is important. You, too, must understand my cultural expression of affection named \"anger (tsun)\" much more deeply!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "歴史": {
    "word": "歴史",
    "reading": "れきし (rekishi)",
    "meaning": "history",
    "level": "N3",
    "nuance": "Refers to the history of a country, organization, or event. Often used with がある (to have a history) or を学ぶ (to learn history). ⚠️ Haruka's Voice Column: 'History is a record of human progress. ...And from this day forward, you and I are going to write a new page of our own history together! ...W-Wait, I meant the history of our business department! Got it?!' / 【ハルカ部長のワンポイント指導】『歴史を学ぶことは、過去の偉人の知恵を学ぶことよ。...そして、今日からあんたと私で、新しい歴史の１ページを刻んでいくんだから！...って、べ、別に深い意味じゃないわよ！部署の売上実績の歴史よ！』",
    "exampleJa": "この建物は、100年以上の歴史があります。",
    "exampleEn": "This building has a history of more than 100 years.",
    "demoQuestions": [
      {
        "question": "日本の_______について書かれた本を読みました。",
        "choices": ["歴史", "予定", "結果", "原因"],
        "answers": ["歴史"],
        "explanation": {
          "ja": "過去の出来事の積み重ねや変遷を示すため「歴史」が正解です。ハルカ部長：『歴史のテスト対策？私がつきっきりで暗記問題のクイズを出してあげるわ！間違えたらデコピンだからね！』",
          "en": "Since it shows the accumulation and transitions of past events, 'history' (rekishi) is correct. Haruka: 'Prepping for a history test? I'll stay with you and give you memory quizzes! If you get it wrong, you get a forehead flick!'"
        }
      },
      {
        "question": "この古いお寺は、非常に長い_______を持っています。",
        "choices": ["歴史", "計画", "準備", "説明"],
        "answers": ["歴史"],
        "explanation": {
          "ja": "「歴史を持つ（がある）」の形で、時間の経過による価値を示す表現が最適です。ハルカ部長：『長い歴史があるお寺ね。私たちも、10年、50年、100年と、ずっと一緒に…な、何言わせるのよ！仕事の話！』",
          "en": "In the form of 'have a history' (rekishi o motsu) to show value accumulated over time, 'history' is best. Haruka: 'A temple with a long history. We, too, for 10, 50, 100 years, together forever... W-What are you making me say! Work talk!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "政治": {
    "word": "政治",
    "reading": "せいじ (seiji)",
    "meaning": "politics; government",
    "level": "N3",
    "nuance": "Refers to politics, governance, or policy-making in a nation or region. Often used with 政治家 (politician) or 政治的な (political). ⚠️ Haruka's Voice Column: 'You should pay attention to politics! A citizen must understand governance! ...But, who cares about the national assembly, my own \"political policy\" in this department is to look after you with ultimate dedication! Understand?!' / 【ハルカ部長のワンポイント指導】『大人ならもっと政治に関心を持ちなさい！...でもね、国会がどうこうより、この部署における私の最大の政治方針は、あんたを完璧に指導して成長させることなんだから！しっかりついてきなさい！』",
    "exampleJa": "若者も、国の政治にもっと関心を持つべきです。",
    "exampleEn": "Young people should also show more interest in the country's politics.",
    "demoQuestions": [
      {
        "question": "ニュースで、新しい政府の_______について解説していました。",
        "choices": ["政治", "予定", "結果", "原因"],
        "answers": ["政治"],
        "explanation": {
          "ja": "国家の統治に関する活動を指すため「政治」が正解です。ハルカ部長：『政治のニュースって難しい？私がかみ砕いて、あんたが理解するまで隣で解説してあげるわよ！感謝しなさい！』",
          "en": "Since it refers to activities related to governing a country, 'politics' (seiji) is correct. Haruka: 'Politics news is hard? I'll break it down and explain it right next to you until you understand! Be grateful!'"
        }
      },
      {
        "question": "彼は大学で、法律と_______について研究しています。",
        "choices": ["政治", "計画", "準備", "説明"],
        "answers": ["政治"],
        "explanation": {
          "ja": "学問分野としての「政治（学）」を構成する言葉なので「政治」が入ります。ハルカ部長：『法律と政治の研究？私はあんたの心理の研究の方がずっと興味あるわよ…嘘よ、聞かなかったことにしなさい！』",
          "en": "As a word making up the academic field of 'politics' (seiji), 'politics' is used. Haruka: 'Researching law and politics? I'm way more interested in researching your psychology... Lies, forget you heard that!'"
        }
      }
    ],
    "color": "#2c3e50"
  },
  "経済": {
    "word": "経済",
    "reading": "けいざい (keizai)",
    "meaning": "economy; economics",
    "level": "N3",
    "nuance": "Refers to the economy, financial conditions, or the academic study of economics. Often used with 経済的な (economical/financial). ⚠️ Haruka's Voice Column: 'The economy is constantly changing. But, no matter how much the financial market fluctuates, the absolute high value of my feelings for you will never, ever experience a recession! Got it?!' / 【ハルカ部長のワンポイント指導】『世界経済は常に揺れ動いているわ。...でもね、どんなに景気の波があろうと、あんたに対する私の好意の価値は、永遠に大好景気のままだからね！絶対に不況なんか訪れないから！』",
    "exampleJa": "大学で経済について勉強しています。",
    "exampleEn": "I am studying economics at university.",
    "demoQuestions": [
      {
        "question": "来期の日本_______の成長率が予測されました。",
        "choices": ["経済", "政治", "予定", "結果"],
        "answers": ["経済"],
        "explanation": {
          "ja": "社会的な生産・流通・消費活動を指すため「（日本）経済」が正解です。ハルカ部長：『経済の成長も大事だけど、あんたのビジネスマンとしての急成長も、私が責任を持って保証してあげるわ！』",
          "en": "Since it refers to social production, distribution, and consumption activities, 'economy' (keizai) is correct. Haruka: 'Economic growth is important, but I will personally guarantee your rapid growth as a businessman!'"
        }
      },
      {
        "question": "この車は燃料費が安く、とても_______的です。",
        "choices": ["経済", "政治", "予定", "準備"],
        "answers": ["経済"],
        "explanation": {
          "ja": "費用が抑えられておトク（省エネ・安価）な様子を指す「経済的（な）」が入ります。ハルカ部長：『経済的な車ね！二人でドライブに行くときのガソリン代も半分で済むわね…あ、いや、経費削減の話！』",
          "en": "'Economical' (keizaiteki na) is used to describe saving money or energy. Haruka: 'An economical car! The gasoline cost when we go drive together will be halved... Ah, no, I meant company expense cutting!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "社会": {
    "word": "社会",
    "reading": "しゃかい (shakai)",
    "meaning": "society; public",
    "level": "N3",
    "nuance": "Refers to society, the public, or the community. Also used to refer to 'working world' as in 社会人 (working member of society). ⚠️ Haruka's Voice Column: 'Surviving in this harsh society is not easy. But, don't worry! No matter what happens out there in the world, I will always be your safe haven! So... rely on me more!' / 【ハルカ部長のワンポイント指導】『この厳しい現代社会を生き抜くのは簡単じゃないわ。...でもね、社会がどれだけ冷たくたって、私がいつだってあんたの味方で、あんたの帰る場所になってあげるから！心配しないで！』",
    "exampleJa": "大学を卒業して、いよいよ社会人になります。",
    "exampleEn": "I will graduate from university and finally become a working member of society.",
    "demoQuestions": [
      {
        "question": "ボランティア活動を通して、_______に貢献したいです。",
        "choices": ["社会", "予定", "結果", "原因"],
        "answers": ["社会"],
        "explanation": {
          "ja": "人々が形成する共同体や公衆全体を指すため「社会（に貢献）」が正解です。ハルカ部長：『社会貢献ね、素晴らしいわ！でも、一番身近な社会である「私の部署」への貢献も全力でお願いね！』",
          "en": "Since it refers to the community or the entire public formed by people, 'society' (shakai) is correct. Haruka: 'Contributing to society is wonderful! But make sure to contribute to the closest society, \"my department\", with all your might!'"
        }
      },
      {
        "question": "_______のルールを守ることは、人として当然です。",
        "choices": ["社会", "計画", "準備", "説明"],
        "answers": ["社会"],
        "explanation": {
          "ja": "共同社会における規範を示すため「社会（のルール）」が入ります。ハルカ部長：『社会のルールを守るのは当然！そして「私との約束」を守るのも絶対に当然なんだからね！分かった？！』",
          "en": "To indicate norms in a cooperative community, 'society' (shakai) is used. Haruka: 'Keeping society's rules is basic! And keeping \"your promises with me\" is also absolutely basic! Got it?!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "国際": {
    "word": "国際",
    "reading": "こくさい (kokusai)",
    "meaning": "international",
    "level": "N3",
    "nuance": "Refers to relations or cooperation between nations. Often used in compound words like 国際会議 (intl conference) or 国際的な (international). ⚠️ Haruka's Voice Column: 'We are living in an era of international globalization! ...W-What?! \"The manager's beauty is of international class\"?! S-Shut up! What are you blabbering about during work hours!' / 【ハルカ部長のワンポイント指導】『これからの時代は国際的な視野を持たなさい！...って、何よ？！「部長の美しさは国際規格」ですって？！バ、バカ！仕事中にそんなこと言って、本気で照れるじゃない！』",
    "exampleJa": "将来、国際的なビジネスに携わりたいです。",
    "exampleEn": "I want to be involved in international business in the future.",
    "demoQuestions": [
      {
        "question": "成田は、多くの国の飛行機が行き交う_______空港です。",
        "choices": ["国際", "国内", "予定", "結果"],
        "answers": ["国際"],
        "explanation": {
          "ja": "複数の国家間を結ぶ拠点空港を指すため「国際（空港）」が正解です。ハルカ部長：『国際空港へ出張の見送り？寂しそうな顔するんじゃないわよ！私だって、すぐに帰ってくるんだから！』",
          "en": "Since it refers to a hub airport connecting multiple countries, 'international' (kokusai) is correct. Haruka: 'Seeing me off at the international airport? Don't make a sad face! I'll be back really soon anyway!'"
        }
      },
      {
        "question": "この問題の解決には、_______的な協力が不可欠です。",
        "choices": ["国際", "国内", "予定", "準備"],
        "answers": ["国際"],
        "explanation": {
          "ja": "地球規模・他国間の枠組みを示す表現「国際的（な）」が適切です。ハルカ部長：『国際協力もいいけど、私とあんたの「二人だけの協力関係」もしっかり深めなさいよね！』",
          "en": "'International' (kokusai) is appropriate to show a global or multi-nation framework. Haruka: 'Global cooperation is fine, but make sure to deeply cultivate the \"cooperation between just the two of us\"!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "災害": {
    "word": "災害",
    "reading": "さいがい (saigai)",
    "meaning": "disaster; calamity",
    "level": "N3",
    "nuance": "Refers to disasters (natural or man-made) causing damage. Often used with 災害対策 (disaster countermeasures) or 災害が発生する (a disaster occurs). ⚠️ Haruka's Voice Column: 'Disasters can strike without warning! If a disaster ever happens, do NOT leave my side! I will protect you no matter what, so hold onto my hand tightly!' / 【ハルカ部長のワンポイント指導】『災害はいつ襲ってくるかわからないんだから！もしもの時、絶対に私から離れちゃダメよ！私が全力であんたを守ってあげるから、私の手を強く握ってなさい！』",
    "exampleJa": "万が一の災害に備えて、非常食を準備しておきました。",
    "exampleEn": "I prepared emergency food in case of a disaster.",
    "demoQuestions": [
      {
        "question": "大雨によって、各地で大きな_______が発生しました。",
        "choices": ["災害", "予定", "結果", "原因"],
        "answers": ["災害"],
        "explanation": {
          "ja": "自然現象などによってもたらされた甚大な被害を示すため「災害」が正解です。ハルカ部長：『大雨の災害対策は完璧？帰れなくなったら…仕方ないわね、私の部屋に泊まっていきなさい！』",
          "en": "Since it indicates severe damage brought about by natural phenomena, 'disaster' (saigai) is correct. Haruka: 'Are the heavy rain disaster measures perfect? If you can't go home... good grief, stay at my room!'"
        }
      },
      {
        "question": "地震などの_______に対する避難訓練を行いました。",
        "choices": ["災害", "計画", "準備", "説明"],
        "answers": ["災害"],
        "explanation": {
          "ja": "地震や台風などの総称（自然災害）としての「災害」が入ります。ハルカ部長：『避難訓練よ！私の手をしっかり繋いで！これは訓練なんだから、照れてる場合じゃないでしょ！』",
          "en": "'Disaster' (saigai) is used as a general term for earthquakes, typhoons, etc. (natural disasters). Haruka: 'It's an evacuation drill! Hold my hand tightly! It's a drill, so there's no time to be blushing!'"
        }
      }
    ],
    "color": "#d35400"
  },
  "地震": {
    "word": "地震",
    "reading": "じしん (jishin)",
    "meaning": "earthquake",
    "level": "N3",
    "nuance": "Refers specifically to earthquakes. Often used with 地震が起きる (an earthquake occurs) or 強い地震 (a strong earthquake). ⚠️ Haruka's Voice Column: 'E-Earthquake?! W-Whoa! ...A-Are you okay?! ...M-My heart is pounding like an earthquake, but that's just because I was startled, okay?! It's not because you hugged me to protect me!' / 【ハルカ部長のワンポイント指導】『き、地震？！キャッ！...あ、あんた無事？！...私の心臓が地震みたいにドキドキしてるのは、ただ驚いたからだからね！あんたが庇って抱きしめてくれたからじゃないからね！』",
    "exampleJa": "昨日、関東地方で震度4の地震がありました。",
    "exampleEn": "There was an earthquake of seismic intensity 4 in the Kanto region yesterday.",
    "demoQuestions": [
      {
        "question": "突然激しい_______が起きて、机の下に隠れました。",
        "choices": ["地震", "台風", "火事", "事故"],
        "answers": ["地震"],
        "explanation": {
          "ja": "地面が揺れる現象（激しい揺れ）を指すため「地震」が正解です。ハルカ部長：『地震が起きたらまず頭を守るのよ！ほら、私のヘルメットも半分貸してあげるから近くにいなさい！』",
          "en": "Since it refers to the phenomenon of the ground shaking (severe tremor), 'earthquake' (jishin) is correct. Haruka: 'Protect your head first when an earthquake hits! Here, I'll share my helmet, so stay close!'"
        }
      },
      {
        "question": "この国は_______が多いので、建物の耐震補強が重要です。",
        "choices": ["地震", "災害", "予定", "結果"],
        "answers": ["地震"],
        "explanation": {
          "ja": "耐震補強（揺れへの対策）を必要とする自然現象なので「地震」が入ります。ハルカ部長：『地震対策は万全よ！でも、あんたのその鈍感な心へのアプローチ対策は、どうすればいいのよ…』",
          "en": "Since it is a natural phenomenon that requires earthquake reinforcement, 'earthquake' (jishin) is used. Haruka: 'Earthquake measures are perfect! But how on earth should I prepare measures for approaching your dense heart...'"
        }
      }
    ],
    "color": "#c0392b"
  },
  "津波": {
    "word": "津波",
    "reading": "つなみ (tsunami)",
    "meaning": "tsunami; tidal wave",
    "level": "N3",
    "nuance": "Refers to huge sea waves caused by undersea earthquakes or volcanic eruptions. Often used with 津波警報 (tsunami warning) or 津波が押し寄せる (a tsunami rushes in). ⚠️ Haruka's Voice Column: 'If undersea earthquakes trigger a tsunami warning, run to high ground immediately! Don't look back! ...And make sure to grab my hand and drag me along, okay?! Don't you dare leave me behind!' / 【ハルカ部長のワンポイント指導】『地震の後に津波警報が出たら、今すぐ高いところに逃げるのよ！後ろを振り返っちゃダメ！...で、私の手もしっかり握って一緒に連れていきなさいよ！置いてったら許さないんだから！』",
    "exampleJa": "大きな地震の後、海岸地域に津波警報が発表されました。",
    "exampleEn": "After the large earthquake, a tsunami warning was issued for coastal areas.",
    "demoQuestions": [
      {
        "question": "地震の揺れを感じたら、すぐに_______から避難してください。",
        "choices": ["津波", "台風", "事故", "予定"],
        "answers": ["津波"],
        "explanation": {
          "ja": "地震後に海岸部へ襲いかかる波の被害から逃げるため「津波」が正解です。ハルカ部長：『津波の恐ろしさを舐めちゃダメよ！ほら、すぐに私の車に乗りなさい！高台まで一気に飛ばすわよ！』",
          "en": "Since it means escaping from the damage of waves that strike coastal areas after an earthquake, 'tsunami' (tsunami) is correct. Haruka: 'Don't underestimate the terror of a tsunami! Quick, get in my car! I'll speed up to high ground!'"
        }
      },
      {
        "question": "巨大な_______が海岸沿いの町に押し寄せました。",
        "choices": ["津波", "災害", "結果", "原因"],
        "answers": ["津波"],
        "explanation": {
          "ja": "海から町へと襲いかかる波（押し寄せる波）の主語として「津波」が入ります。ハルカ部長：『津波が引くまで絶対に私の部屋から出ちゃダメ！あんたの安全は、私が24時間監視して守るから！』",
          "en": "As the subject of waves that strike the town from the sea, 'tsunami' (tsunami) is used. Haruka: 'Never leave my room until the tsunami recedes! I'll monitor and protect your safety 24 hours a day!'"
        }
      }
    ],
    "color": "#2980b9"
  },
  "火事": {
    "word": "火事",
    "reading": "かじ (kaji)",
    "meaning": "fire; conflagration",
    "level": "N3",
    "nuance": "Refers to an accidental fire. Often used with 火事が起きる (a fire breaks out) or 火事になる (to catch fire). ⚠️ Haruka's Voice Column: 'Fire safety is paramount! ...W-What?! \"The manager's burning glare is hot like a fire\"?! S-Shut up! If my heart catches fire because of you... you're going to take full responsibility, okay?!' / 【ハルカ部長のワンポイント指導】『火の用心！絶対に火事を起こしちゃダメよ！...って、何よ？！「部長の燃えるような視線の方が熱い」？！ば、バカ！私の心に火をつけた責任、一生かけて取りなさいよね！』",
    "exampleJa": "近所で火事があり、消防車が何台も集まりました。",
    "exampleEn": "There was a fire in the neighborhood, and several fire engines gathered.",
    "demoQuestions": [
      {
        "question": "たばこの不始末から_______が発生することが多いです。",
        "choices": ["火事", "台風", "地震", "事故"],
        "answers": ["火事"],
        "explanation": {
          "ja": "失火や不注意によって建物などが燃える災害を指すため「火事」が正解です。ハルカ部長：『タバコの不始末なんて最低よ！火事の恐ろしさを叩き込んであげるわ！』",
          "en": "Since it refers to a disaster where buildings burn due to mismanaged fire or carelessness, 'fire' (kaji) is correct. Haruka: 'Neglecting cigarette fires is the worst! I'll beat the dread of fire into you!'"
        }
      },
      {
        "question": "_______を発見したら、すぐに「火事だ！」と大声で叫んでください。",
        "choices": ["火事", "予定", "結果", "原因"],
        "answers": ["火事"],
        "explanation": {
          "ja": "周囲に知らせるべき燃え盛る事態「火事」が入ります。ハルカ部長：『火事を発見したら大声で叫びなさい！そして真っ先に私を抱えて逃げなさい！これは命令よ！』",
          "en": "To indicate the burning situation that must be alerted to surroundings, 'fire' (kaji) is used. Haruka: 'If you spot a fire, shout loudly! And carry me and run first! This is an order!'"
        }
      }
    ],
    "color": "#e74c3c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 5 (13 WORDS - SESSION 3 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P5)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 3 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
