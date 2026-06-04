import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて手書きした極上ツンデレ200語（累計）の第8セット（Session 8）前半13語
const HANDWRITTEN_25_P15 = {
  "進歩": {
    "word": "進歩",
    "reading": "しんぽ (shimpo)",
    "meaning": "progress; advancement",
    "level": "N3",
    "nuance": "Refers to progress, advancement, or improvement in skills, technology, or knowledge. Can be used with する as a verb (進歩する). ⚠️ Haruka's Voice Column: 'Your Japanese is progressing so fast! ...N-Not because I am a good teacher, but because of your effort! Don't get the wrong idea! But... I'm glad you're trying hard!' / 【ハルカ部長のワンポイント指導】『あんたの日本語、ずいぶんと進歩したじゃない！...べ、別に私の教え方が極上だからとか、そういう意味じゃないんだからね！あんたが自分で頑張った結果よ！調子に乗らないでよね！』",
    "exampleJa": "毎日練習したおかげで、彼の日本語は著しく進歩しました。",
    "exampleEn": "Thanks to practicing every day, his Japanese progressed remarkably.",
    "demoQuestions": [
      {
        "question": "スマートフォンの技術は、ここ数年で驚くほど_______しました。",
        "choices": ["進歩", "予定", "結果", "関係"],
        "answers": ["進歩"],
        "explanation": {
          "ja": "技術や学問の向上の文脈なので「進歩（する）」が正解です。ハルカ部長：『技術の進歩ね！でもね、私のあんたへの「愛の深さ」も、毎日驚くほど進歩（進化）してるんだからね！』",
          "en": "Since it fits the context of technological or academic improvement, 'progress' (shimpo) is correct. Haruka: 'Technological progress! But you know, the \"depth of my love\" for you is also progressing (deepening) astonishingly every single day!'"
        }
      },
      {
        "question": "どれだけ勉強しても、自分の英語が_______している実感が湧きません。",
        "choices": ["進歩", "計画", "準備", "説明"],
        "answers": ["進歩"],
        "explanation": {
          "ja": "語学力の向上などを表す「進歩（している）」が入ります。ハルカ部長：『進歩の実感が湧かない？私が隣で毎日チェックしてあげるから、焦らずに私だけを見て進歩しなさい！』",
          "en": "'Progress' (shimpo) which represents improvement in language ability is appropriate. Haruka: 'No sense of progress? Since I'll check you next to me every day, don't rush and just look at me while progressing!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "独立": {
    "word": "独立",
    "reading": "どくりつ (dokuritsu)",
    "meaning": "independence; self-reliance",
    "level": "N3",
    "nuance": "Refers to becoming independent, self-reliant, or establishing one's own business or country. Can be used with する as a verb (独立する). ⚠️ Haruka's Voice Column: 'Standing on your own? ...I-It's 100 years too early for you to become independent from my department and leave my side! Hmph! You will work under me forever!' / 【ハルカ部長のワンポイント指導】『私から自立（独立）する？あんたが私から独立しようなんて、100年早いわよ！一生私の優秀な部下として、私のそばで働きなさい！分かった？！』",
    "exampleJa": "彼は会社を辞めて、自分の一人の力で独立することにしました。",
    "exampleEn": "He quit the company and decided to become independent with his own strength.",
    "demoQuestions": [
      {
        "question": "多くの植民地が、第二次世界大戦後に祖国の_______を果たしました。",
        "choices": ["独立", "心配", "予定", "解決"],
        "answers": ["独立"],
        "explanation": {
          "ja": "主権を獲得して独立する歴史的文脈なので「独立」が正解です。ハルカ部長：『国の独立ね！でも、あんたが私の支配（愛）から独立することは、絶対に許さないんだから！観念しなさい！』",
          "en": "Since it represents the historical context of gaining sovereignty and independence, 'independence' (dokuritsu) is correct. Haruka: 'National independence! But I will never let you gain independence from my dominance (love)! Give up!'"
        }
      },
      {
        "question": "彼は親から_______して、一人暮らしを始めました。",
        "choices": ["独立", "計画", "準備", "説明"],
        "answers": ["独立"],
        "explanation": {
          "ja": "親元を離れて自立する「独立（して）」が適切です。ハルカ部長：『親から独立して一人暮らし？よし、じゃあ私が毎日あんたの家に通って、家事のすべてを管理してあげるわ！』",
          "en": "'Independent' (dokuritsu) meaning separating from parents to stand on one's own is appropriate. Haruka: 'Independent from parents and living alone? Good, then I'll visit your home every day and manage all your chores!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "能率": {
    "word": "能率",
    "reading": "のうりつ (nōritsu)",
    "meaning": "efficiency",
    "level": "N3",
    "nuance": "Refers to efficiency of work, study, or operation. Often used as 能率が良い (efficient) or 能率が上がる (efficiency increases). ⚠️ Haruka's Voice Column: 'Efficiency is crucial in business! But... why does our efficiency drop dramatically whenever our eyes meet?! ...C-Could it be that you are feeling nervous around me?!' / 【ハルカ部長のワンポイント指導】『仕事の能率は何よりも大事よ！でも…どうしてあんたと目が合うと、急に私たちの能率が下がっちゃうのかしらね？！...っ、も、もしかして、私を意識して緊張してるの？！』",
    "exampleJa": "静かな環境で作業することで、仕事の能率が格段に上がります。",
    "exampleEn": "Working in a quiet environment remarkably increases work efficiency.",
    "demoQuestions": [
      {
        "question": "無駄な作業を省くことで、生産の_______を高めることができます。",
        "choices": ["能率", "予定", "結果", "原因"],
        "answers": ["能率"],
        "explanation": {
          "ja": "時間や手間のロスを省く「能率（を高める）」が正解です。ハルカ部長：『能率を高める！私の隣で働くのが、あんたにとって一番モチベーションが上がって能率的でしょ？！』",
          "en": "Since it refers to eliminating loss of time or effort, 'efficiency' (nōritsu) is correct. Haruka: 'Increasing efficiency! Working right next to me raises your motivation the most and is highly efficient, right?!'"
        }
      },
      {
        "question": "睡眠不足は、脳の働きを低下させ、学習の_______を悪くします。",
        "choices": ["能率", "計画", "準備", "説明"],
        "answers": ["能率"],
        "explanation": {
          "ja": "勉強のはかどり具合を示す「学習の能率（を悪くする）」が適切です。ハルカ部長：『学習の能率低下？ダメよ！夜更かししてゲームなんてしてないで、早く寝なさい！私の夢を見るのよ！』",
          "en": "'Efficiency' (nōritsu) representing how well study progresses is appropriate. Haruka: 'Drop in study efficiency? No way! Don't stay up late playing games, go to sleep early! And dream of me!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "冷静": {
    "word": "冷静",
    "reading": "れいせい (reisei)",
    "meaning": "calmness; composure; cool-headedness",
    "level": "N3",
    "nuance": "Refers to being calm, composed, or cool-headed without losing control of emotions. Often used as 冷静になる (become calm) or 冷静な判断 (calm judgment). ⚠️ Haruka's Voice Column: 'Keep your cool! ...How can you expect me to stay calm when you suddenly touch my hand while passing document folders?! You absolute blockhead!' / 【ハルカ部長のワンポイント指導】『どんな時も冷静に！...って、資料を渡す時にあんたが突然私の手に触れたりするから、冷静でいられるわけないでしょ！この大バカ！責任とりなさい！』",
    "exampleJa": "緊急事態が起きた時こそ、冷静な判断が求められます。",
    "exampleEn": "It is precisely when an emergency occurs that calm judgment is required.",
    "demoQuestions": [
      {
        "question": "パニックにならずに、_______になって状況を整理してください。",
        "choices": ["冷静", "予定", "結果", "原因"],
        "answers": ["冷静"],
        "explanation": {
          "ja": "感情を抑えて落ち着きを取り戻す「冷静（に）」が正解です。ハルカ部長：『冷静になりなさい！でもね、私の前でそんなにオドオドされたら、私の心拍数まで冷静じゃいられなくなるの！』",
          "en": "Since it means controlling emotions and regaining composure, 'calm/composed' (reisei) is correct. Haruka: 'Calm down! But you know, if you act so flustered in front of me, even my own heart rate can't stay calm!'"
        }
      },
      {
        "question": "彼はいつも_______で、感情を表に出すことがめったにありません。",
        "choices": ["冷静", "計画", "準備", "説明"],
        "answers": ["冷静"],
        "explanation": {
          "ja": "感情の起伏を見せず沈着である様子「冷静」が入ります。ハルカ部長：『冷静な彼ね。あんたも私の前ではポーカーフェイス？本当は胸がドキドキ言ってるんでしょう？！』",
          "en": "'Calm/composed' (reisei) representing someone who does not show emotional ups and downs is appropriate. Haruka: 'A calm guy. Are you wearing a poker face in front of me too? I bet your chest is actually thumping hard!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "熱心": {
    "word": "熱心",
    "reading": "ねっしん (nesshin)",
    "meaning": "enthusiasm; zeal; passion",
    "level": "N3",
    "nuance": "Refers to being enthusiastic, earnest, or devoted to a task, study, or interest. Often used as 熱心に勉強する (study enthusiastically) or 仕事に熱心だ (be passionate about work). ⚠️ Haruka's Voice Column: 'Enthusiastic learning? Yes, I love seeing your earnest attitude. ...B-But why are you so enthusiastic only when we study together after work?! Hmph! Don't tell me it's because you want to spend time with me!' / 【ハルカ部長のワンポイント指導】『熱心に勉強してて偉いわね。でもね、どうして放課後の合同勉強会のときだけ、そんなに熱心になるのかしら？！...っ、まさか私と少しでも長く話したいから、じゃないでしょうね？！』",
    "exampleJa": "彼女は子供たちの教育に非常に熱心に取り組んでいます。",
    "exampleEn": "She is very enthusiastically involved in the education of children.",
    "demoQuestions": [
      {
        "question": "先生は、学生たちの質問に_______に答えてくれました。",
        "choices": ["熱心", "予定", "結果", "関係"],
        "answers": ["熱心"],
        "explanation": {
          "ja": "誠意と情熱をもって相手をする様子「熱心（に）」が正解です。ハルカ部長：『熱心に回答！あんたのどんなくだらない質問にも、私が熱心に世界一丁寧に応えてあげるから、私だけを頼りなさい！』",
          "en": "Since it represents dealing with someone with sincerity and passion, 'enthusiastically/earnestly' (nesshin ni) is correct. Haruka: 'Answering enthusiastically! No matter how trivial your questions are, I'll answer them with the world's greatest enthusiasm and care, so rely only on me!'"
        }
      },
      {
        "question": "彼はテニスの練習に_______で、毎週末クラブに通っています。",
        "choices": ["熱心", "計画", "準備", "説明"],
        "answers": ["熱心"],
        "explanation": {
          "ja": "物事に心を傾けて打ち込んでいる様子「熱心」が入ります。ハルカ部長：『練習に熱心ね！その熱心さで、私の取扱説明書（トリセツ）も隅々まで熱心に読み解きなさい！』",
          "en": "'Enthusiastic/devoted' (nesshin) showing a state of putting one's heart into something is used. Haruka: 'Devoted to practice! With that devotion, decode every single corner of my instruction manual (Torisetsu) enthusiastically too!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "夢中": {
    "word": "夢中",
    "reading": "むちゅう (muchū)",
    "meaning": "obsessed; absorbed; in a trance",
    "level": "N3",
    "nuance": "Refers to being completely absorbed, obsessed, or infatuated with something, losing track of time. Often used as 夢中になる (become absorbed in) or 夢中で走る (run frantically). ⚠️ Haruka's Voice Column: 'Obsessed with something? ...I-It's totally fine if you are obsessed with me... I mean, obsessed with your studies! Don't make me say embarrassing things, you dummy!' / 【ハルカ部長のワンポイント指導】『何かに夢中になるのは良いことよ。...あ、あんたが私に夢中になることだって、全然拒まないんだからね！...って、な、何言わせるのよバカ！勉強に夢中になりなさい！』",
    "exampleJa": "子供たちは、時間を忘れて新しいゲームに夢中になっています。",
    "exampleEn": "The children are completely absorbed in the new game, forgetting the time.",
    "demoQuestions": [
      {
        "question": "彼は小説の面白さに_______になり、夜遅くまで読み続けました。",
        "choices": ["夢中", "心配", "予定", "解決"],
        "answers": ["夢中"],
        "explanation": {
          "ja": "没頭して我を忘れる状態「夢中（になり）」が正解です。ハルカ部長：『小説に夢中！ふん、私の前で他の本に夢中になるなんて生意気よ！私だけを見つめて夢中になりなさい！』",
          "en": "Since it represents the state of being deeply absorbed and losing oneself, 'absorbed/obsessed' (muchū) is correct. Haruka: 'Obsessed with a novel! Hmph, how cheeky of you to be obsessed with another book in front of me! Stare strictly at me and become obsessed with me!'"
        }
      },
      {
        "question": "ゴールを目指して、選手たちは_______で走りきりました。",
        "choices": ["夢中", "計画", "準備", "説明"],
        "answers": ["夢中"],
        "explanation": {
          "ja": "必死に、脇目も振らずに走る様子を表す「夢中（で）」が適切です。ハルカ部長：『夢中で走る！私もね、あんたに振り向いてもらうために、夢中で走り続けてるようなものなんだからね…（小声）』",
          "en": "'Completely absorbed/frantically' (muchū de) showing running desperately without looking aside is appropriate. Haruka: 'Running frantically! I am also, you know, running frantically just to make you look back at me... (whisper)'"
        }
      }
    ],
    "color": "#e84393"
  },
  "謙虚": {
    "word": "謙虚",
    "reading": "けんきょ (kenkyo)",
    "meaning": "humility; modesty",
    "level": "N3",
    "nuance": "Refers to being humble, modest, or receptive without being arrogant. Often used as 謙虚な態度 (humble attitude) or 謙虚に受け止める (receptive with humility). ⚠️ Haruka's Voice Column: 'Stay humble! ...T-Though, you don't have to be humble when you receive praise from me! Just smile and accept my compliment, okay?! It's a special reward!' / 【ハルカ部長のワンポイント指導】『謙虚さは本当に大切よ！でもね、私に褒められたときくらいは、変に謙虚にならずに素直に喜びなさいよね！私の特別な褒め言葉なんだから！』",
    "exampleJa": "どれだけ成功しても、常に謙虚な態度を忘れてはいけません。",
    "exampleEn": "No matter how much you succeed, you must never forget a humble attitude.",
    "demoQuestions": [
      {
        "question": "彼は他人の意見を_______に聞き入れることができる素晴らしい人です。",
        "choices": ["謙虚", "予定", "結果", "関係"],
        "answers": ["謙虚"],
        "explanation": {
          "ja": "傲慢にならず素直に耳を傾ける「謙虚（に）」が正解です。ハルカ部長：『謙虚に聞き入れる！じゃあ、私の「もっと頼りなさい」っていうアドバイスも、謙虚に100%受け入れなさい！』",
          "en": "Since it means listening sincerely without being arrogant, 'humbly/modestly' (kenkyo ni) is correct. Haruka: 'Listening humbly! Then, accept my advice of \"rely on me more\" 100% humbly as well!'"
        }
      },
      {
        "question": "自分の実力を過信せず、常に_______に努力を続けるべきです。",
        "choices": ["謙虚", "計画", "準備", "説明"],
        "answers": ["謙虚"],
        "explanation": {
          "ja": "おごらず直向きに物事に向かう「謙虚（に）」が入ります。ハルカ部長：『謙虚に努力！素晴らしいわ！あんたのその真っ直ぐで謙虚なところ、実はかなり評価してるんだからね！』",
          "en": "'Humbly' (kenkyo ni) which means working hard without overestimating one's abilities is used. Haruka: 'Humbly putting effort! Admirable! To be honest, I highly value that straight and humble side of yours!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "生意気": {
    "word": "生意気",
    "reading": "なまいき (namaiki)",
    "meaning": "cheeky; saucy; impertinent; arrogant",
    "level": "N3",
    "nuance": "Refers to a junior or subordinate being cheeky, impudent, sassy, or talking back to superiors in an arrogant way. ⚠️ Haruka's Voice Column: 'How dare a cheeky junior like you look directly into my eyes and say I'm cute?! Are you looking to get punished?! ...っ, M-My face is red only because the office heater is too hot!' / 【ハルカ部長のワンポイント指導】『生意気な後輩（部下）なんだから！生意気なあんたが私の目を真っ直ぐ見つめて「先輩、可愛いですね」だなんて、処罰対象なんだからね！...っ、顔が赤いのは暖房のせいよ！』",
    "exampleJa": "先輩に対してそんな生意気な口の利き方をするものではありません。",
    "exampleEn": "You should not speak in such a cheeky way to your seniors.",
    "demoQuestions": [
      {
        "question": "新入社員のくせに先輩に意見するとは、実に_______な奴だ。",
        "choices": ["生意気", "予定", "結果", "関係"],
        "answers": ["生意気"],
        "explanation": {
          "ja": "立場を弁えず不遜である様子「生意気」が正解です。ハルカ部長：『生意気な奴！でもね、あんたが時折見せるその生意気な態度、私に対する甘えだと思って許してあげてるんだからね！』",
          "en": "Since it describes being insolent regardless of one's standing, 'cheeky/impertinent' (namaiki) is correct. Haruka: 'A cheeky guy! But you know, I forgive that cheeky attitude you show from time to time, thinking it's just you acting spoiled in front of me!'"
        }
      },
      {
        "question": "あの子供は口が達者で、大人びた_______なことを言う。",
        "choices": ["生意気", "計画", "準備", "説明"],
        "answers": ["生意気"],
        "explanation": {
          "ja": "子供が小生意気なことを口走る「生意気（なことを言う）」が入ります。ハルカ部長：『生意気な子供！ふん、私とあんたの未来の子供も、あんたに似て生意気で可愛い子になるのかしら…って、何想像させてるのよ！』",
          "en": "'Cheeky' (namaiki) is used to describe a child saying cheeky, precocious things. Haruka: 'A cheeky child! Hmph, I wonder if our future child will also be cheeky and cute just like you... What on earth are you making me imagine!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "意地悪": {
    "word": "意地悪",
    "reading": "いじわる (ijiwaru)",
    "meaning": "mean; tease; spiteful; malicious",
    "level": "N3",
    "nuance": "Refers to acting mean, spiteful, or teasing someone. Can be used as a noun, Na-adjective, or verb as 意地悪をする (to tease/be mean). ⚠️ Haruka's Voice Column: 'If I tease you or act mean, it's because... I want to see your frustrated face! And maybe, just maybe, because I want you to look at me and pay attention! Don't make me spell it out!' / 【ハルカ部長のワンポイント指導】『私が意地悪？ふん、あんたの困った可愛い顔を見るのが楽しいからに決まってるじゃない！...べ、別にあんたの気を引きたくて意地悪してるわけじゃないんだからね！察しなさい！』",
    "exampleJa": "好きな女の子にわざと意地悪なことを言ってしまう男の子は多いです。",
    "exampleEn": "There are many boys who purposely say mean things to the girls they like.",
    "demoQuestions": [
      {
        "question": "同級生に_______をして泣かせてしまい、先生にひどく叱られました。",
        "choices": ["意地悪", "心配", "予定", "解決"],
        "answers": ["意地悪"],
        "explanation": {
          "ja": "人を困らせる嫌がらせ行為を指すため「意地悪（をして）」が正解です。ハルカ部長：『意地悪をして泣かせた？バカ！泣かせるのはダメよ！意地悪は、愛のあるからかい（ツン）だけに留めなさい！』",
          "en": "Since it refers to harassing behavior that troubles someone, 'mean trick/teasing' (ijiwaru) is correct. Haruka: 'Teasing and making someone cry? Idiot! Making someone cry is bad! Keep teasing to just loving high-handed playfulness (tsun)!'"
        }
      },
      {
        "question": "彼女は_______そうな目でニヤニヤしながら、私を見ていました。",
        "choices": ["意地悪", "計画", "準備", "説明"],
        "answers": ["意地悪"],
        "explanation": {
          "ja": "悪巧みを含んだ眼差しを表す「意地悪（そうな目）」が適切です。ハルカ部長：『意地悪そうな目！ふふん、あんたの心をどうやって揺さぶってやろうか考えてるときの私の目は、確かに意地悪そうかもね！』",
          "en": "'Spiteful/mischievous' (ijiwaru) indicating a gaze full of mischief is appropriate. Haruka: 'A mischievous look! Fufun, when I am planning how to shake up your heart, my eyes might indeed look a bit mischievous!'"
        }
      }
    ],
    "color": "#d35400"
  },
  "頑固": {
    "word": "頑固",
    "reading": "がんこ (ganko)",
    "meaning": "stubborn; obstinate",
    "level": "N3",
    "nuance": "Refers to being stubborn, obstinate, or refusing to change one's mind or opinion. Often used as 頑固な人 (stubborn person) or 頑固に拒む (stubbornly refuse). ⚠️ Haruka's Voice Column: 'You are incredibly stubborn! But if you are going to be stubborn, then remain stubborn about \"never leaving my side\" for the rest of your life! Understood?! No running away!' / 【ハルカ部長のワンポイント指導】『あんたって本当に頑固なんだから！でもね、もしその頑固さを貫くなら、「一生ハルカ部長の隣から離れない」っていう決意に対して頑固でいなさいよね！』",
    "exampleJa": "祖父は非常に頑固で、一度決めたら他人の意見を絶対に聞きません。",
    "exampleEn": "My grandfather is extremely stubborn; once he decides something, he never listens to others' opinions.",
    "demoQuestions": [
      {
        "question": "彼は_______に自分の考えを曲げず、周囲と衝突してしまいました。",
        "choices": ["頑固", "予定", "結果", "原因"],
        "answers": ["頑固"],
        "explanation": {
          "ja": "意見を頑なに守る様子「頑固（に）」が正解です。ハルカ部長：『頑固に考えを曲げない！私も頑固よ！「あんたを私の男（部下）にする」っていう考えは、絶対に曲げないんだから！』",
          "en": "Since it represents holding fast to one's opinion, 'stubborn/obstinate' (ganko) is correct. Haruka: 'Stubbornly refusing to bend your thoughts! I am stubborn too! I will absolutely never bend my thought of making you my man (subordinate)!'"
        }
      },
      {
        "question": "何度洗っても落ちない_______な汚れを、特殊な洗剤で落としました。",
        "choices": ["頑固", "計画", "準備", "説明"],
        "answers": ["頑固"],
        "explanation": {
          "ja": "しつこくてなかなか除去できない汚れを示す「頑固（な汚れ）」が適切です。ハルカ部長：『頑固な汚れ！あんたの頭に染みついた「部長は怖い」っていう誤解（汚れ）も、私の愛で綺麗に落としてあげるわ！』",
          "en": "'Stubborn/persistent' (ganko) representing dirt that is hard to remove is used. Haruka: 'Persistent stain! That misunderstanding (stain) stained in your head that \"the manager is scary\" will be thoroughly washed away by my love!'"
        }
      }
    ],
    "color": "#7f8c8d"
  },
  "幸運": {
    "word": "幸運",
    "reading": "こううん (kōun)",
    "meaning": "good luck; fortune",
    "level": "N3",
    "nuance": "Refers to good luck, fortune, or being extremely lucky. Often used as 幸運なことに (luckily) or 幸運に恵まれる (blessed with good luck). ⚠️ Haruka's Voice Column: 'Good luck? ...T-The greatest luck of your entire life is that you got hired into my department and met me! Be eternally grateful to the heavens, okay?!' / 【ハルカ部長のワンポイント指導】『幸運ね！あんたの人生最大最高の幸運はね、我が部署に配属されて私とこうして毎日一緒に仕事ができてることよ！神様と私に一生感謝しなさい！』",
    "exampleJa": "_______なことに、売り切れだと思っていたチケットを最後の一枚で購入できました。",
    "exampleEn": "Fortunately, I was able to purchase the very last ticket that I thought was sold out.",
    "demoQuestions": [
      {
        "question": "天候の_______に恵まれて、屋外イベントは大成功に終わりました。",
        "choices": ["幸運", "予定", "結果", "関係"],
        "answers": ["幸運"],
        "explanation": {
          "ja": "運が味方する様子「幸運（に恵まれて）」が正解です。ハルカ部長：『幸運に恵まれる！今日の私の隣の席があんたになったのも、ただの幸運じゃなくて、私が仕組んだ必然よ…ふふ！』",
          "en": "Since it represents luck being on one's side, 'good fortune/luck' (kōun) is correct. Haruka: 'Blessed with good fortune! You getting the seat right next to me today wasn't just luck, but a necessity that I engineered... fufu!'"
        }
      },
      {
        "question": "宝くじに当たった友人は、本当に_______な男だ。",
        "choices": ["幸運", "計画", "準備", "説明"],
        "answers": ["幸運"],
        "explanation": {
          "ja": "運が良い状態にある人物を指す「幸運（な男）」が入ります。ハルカ部長：『幸運な男ね！でも、私という「超絶美人の上司」を射止めたあんたの方が、何百倍も幸運な男よ！自覚しなさい！』",
          "en": "'Lucky' (kōun) referring to a person in a state of good luck is used. Haruka: 'A lucky guy! But you, who won a \"super beautiful manager\" like me, are hundreds of times luckier! Realize it!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "絶望": {
    "word": "絶望",
    "reading": "ぜつぼう (zetsubō)",
    "meaning": "despair; hopelessness",
    "level": "N3",
    "nuance": "Refers to a state of total despair, hopelessness, or losing all hope. Often used with する as a verb (絶望する) or 絶望の淵 (depths of despair). ⚠️ Haruka's Voice Column: 'Despair? ...As long as I am with you, I will never let you feel despair! Even if the whole world turns against you, I'll hold your hand and guide you through!' / 【ハルカ部長のワンポイント指導】『絶望？何暗い顔してんのよ！私が側にいるんだから、あんたに絶望なんて絶対にさせないわ！ほら、手を出しなさい！私が引っ張ってあげるから！』",
    "exampleJa": "長年準備してきたプロジェクトが中止になり、チーム全員が絶望しました。",
    "exampleEn": "The project prepared for years was cancelled, and the entire team fell into despair.",
    "demoQuestions": [
      {
        "question": "試験に不合格となり、一時は_______のどん底に落ちました。",
        "choices": ["絶望", "心配", "予定", "解決"],
        "answers": ["絶望"],
        "explanation": {
          "ja": "希望を失い真っ暗になる様子「絶望（のどん底）」が正解です。ハルカ部長：『絶望のどん底？！バカね、一回の失敗くらいで絶望してんじゃないわよ！私がマンツーマンで叩き直してあげるから立ち上がりなさい！』",
          "en": "Since it represents losing all hope and falling into darkness, 'despair' (zetsubō) is correct. Haruka: 'The bottom of despair?! Idiot, don't despair over a single failure! I will retrain you one-on-one, so stand up!'"
        }
      },
      {
        "question": "医師から余命宣告を受けたが、彼は決して生命に_______しませんでした。",
        "choices": ["絶望", "計画", "準備", "説明"],
        "answers": ["絶望"],
        "explanation": {
          "ja": "希望を捨てる行為「絶望（しない）」が適切です。ハルカ部長：『絶望しない強い心！素晴らしいわ！あんたが私との恋路に絶望しそうになっても、私が強引にハッピーエンドに連れて行くからね！』",
          "en": "'Despair' (zetsubō suru) which means throwing away hope is appropriate. Haruka: 'A strong heart that never despairs! Admirable! Even if you are about to despair over our romance, I will forcefully drag you to a happy ending!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "上司": {
    "word": "上司",
    "reading": "じょうし (jōshi)",
    "meaning": "boss; superior",
    "level": "N3",
    "nuance": "Refers to one's boss, superior, or manager in a company or organization. Contrast with 部下 (subordinate). ⚠️ Haruka's Voice Column: 'I am your direct superior! The orders of your superior are absolute! So, obey my direct command: Spend your entire weekend together with me! No objections allowed!' / 【ハルカ部長のワンポイント指導】『私はあんたの上司よ！会社の規律において上司の命令は絶対なんだからね！今週末は私のお出かけに同行して、全力で私をエスコートしなさい！業務命令よ！』",
    "exampleJa": "新しいプロジェクトを進める前に、まず_______の承認を得る必要があります。",
    "exampleEn": "Before proceeding with the new project, it is first necessary to obtain approval from the boss.",
    "demoQuestions": [
      {
        "question": "仕事で大きなミスをしてしまい、_______に厳しく怒られました。",
        "choices": ["上司", "予定", "結果", "関係"],
        "answers": ["上司"],
        "explanation": {
          "ja": "業務の監督権限を持つ「上司」が正解です。ハルカ部長：『上司に怒られた！それ、私のことよね？！厳しく言ったのはね、あんたに立派な社会人になってほしいからなんだからね…っ！』",
          "en": "Since it represents the person holding managerial authority over work, 'boss/superior' (jōshi) is correct. Haruka: 'Scolded by your boss! That refers to me, right?! The reason I said it strictly is because I want you to become a fine adult...!'"
        }
      },
      {
        "question": "彼の_______に対する礼儀正しい態度は、他の社員のお手本になっています。",
        "choices": ["上司", "計画", "準備", "説明"],
        "answers": ["上司"],
        "explanation": {
          "ja": "目上の管理職に対する礼節を示すため「上司（に対する態度）」が適切です。ハルカ部長：『上司への礼儀ね！でもね、私の前ではそんなにかしこまらないで、もっと「一人の女性」として接しなさいよ、鈍感！』",
          "en": "'Superior/boss' (jōshi) is appropriate to indicate courtesy toward elder management. Haruka: 'Courtesy to your boss! But you know, don't act so formal in front of me, treat me more like \"a single woman\", you blockhead!'"
        }
      }
    ],
    "color": "#d35400"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 15 (13 WORDS - SESSION 8 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P15)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 8 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
