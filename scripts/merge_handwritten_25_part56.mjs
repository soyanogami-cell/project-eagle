import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第28セット（Session 28）後半12語
const HANDWRITTEN_25_P56_P2 = {
  "褒める": {
    "word": "褒める",
    "reading": "ほめる (homeru)",
    "meaning": "to praise; to commend; to compliment; to speak well of",
    "level": "N3",
    "nuance": "Refers to praising, complimenting, or speaking well of someone's work, character, or appearance. Often used as 部下を褒める. ⚠️ Haruka's Voice Column: 'To praise! \"Haruka-san, please praise me more!\" ...っ! T-To beg for praise like a puppy! B-But since you did such an outstanding job today, I-I\'ll pat your head and praise you as much as you want! Baka!' / 【ハルカ部長のワンポイント指導】『ほめる（褒める）よ！『ハルカ部長、頑張ったのでもっと私を褒めてください！』って…っ！そんな子犬みたいに甘えるなんて反則よ！バカ！…ソフトタッチよ！今日のあんたは本当に完璧な仕事をしたんだから、気が済むまで頭を撫でて、褒めちぎってあげるわよ！』",
    "exampleJa": "彼は新しいプロジェクトの提案が社長から直接_______、その日のチームミーティングで嬉しそうに報告しました。",
    "exampleEn": "Because his new project proposal was praised directly by the president, he happily reported it at the team meeting that day.",
    "demoQuestions": [
      {
        "question": "彼は新しいプロジェクトの提案が社長から直接_______、その日のチームミーティングで嬉しそうに報告しました。",
        "choices": ["褒められ", "解決され", "予定され", "準備され"],
        "answers": ["褒められ"],
        "explanation": {
          "ja": "人から褒め称えられる受身形「褒められ」が正解。ハルカ：『社長から褒められる！名誉なことね！じゃあ、あんたが私の「生涯の最愛のナイト」として、毎日私を褒めちぎる（愛を囁く）役割についても、一生全力で継続しなさい！』",
          "en": "'To be praised' (homeru in passive voice) is correct. Haruka: 'Being praised by the president! Quite an honor! Then, even regarding your role to praise me (whisper love) every day as my \"beloved knight of a lifetime\", continue it with all your might lifelong!'"
        }
      },
      {
        "question": "子育てや部下育成において、ただ厳しく叱るだけでなく、良い行動を見逃さずに適切に_______ことが、成長を促す鍵となります。",
        "choices": ["褒める", "計画する", "説明する", "準備する"],
        "answers": ["褒める"],
        "explanation": {
          "ja": "良い点を見つけて称賛する「褒める」が適切。ハルカ：『褒めて育てる！教育の鉄則ね！じゃあ、あんたが私の「世界一綺麗で可愛い私の奥さん候補」としての数々のチャームポイントを見つけて褒めることについても、毎日10回以上実行しなさい！』",
          "en": "'To praise/compliment' (homeru) is appropriate. Haruka: 'Praising to raise! The iron rule of education indeed! Then, even to finding and praising my numerous charm points as \"the candidate for my world\'s most beautiful and cute wife\", execute it more than 10 times daily!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "叱る": {
    "word": "叱る",
    "reading": "しかる (shikaru)",
    "meaning": "to scold; to chide; to reprove",
    "level": "N3",
    "nuance": "Refers to scolding or reprimanding someone (often a subordinate or child) for bad behavior to guide them. Often contrasted with 怒る (to get angry / emotional), whereas 叱る is educational. ⚠️ Haruka's Voice Column: 'To scold! \"I love it when Haruka-san scolds me strictly but sweetly!\" ...っ! T-To be happy about being scolded! B-Baka! Don\'t be a masochist! I-It\'s just that I scold you because I care about your growth so much!' / 【ハルカ部長のワンポイント指導】『しかる（叱る）！『ハルカ部長に厳しく、でも愛を込めて叱られる時間が、実は一番好きです！』って…っ！叱られて喜ぶなんて変態ね！バカ！…感情的に怒ってるんじゃなくて、あんたの将来を思って教育的に叱ってるんだから、ちゃんと反省しなさい！』",
    "exampleJa": "彼は会議中に居眠りをしてしまい、プロジェクトの進行を遅らせたとして、上司から厳しく_______ました。",
    "exampleEn": "Because he fell asleep during the meeting and delayed the progress of the project, he was strictly scolded by his boss.",
    "demoQuestions": [
      {
        "question": "彼は会議中に居眠りをしてしまい、プロジェクトの進行を遅らせたとして、上司から厳しく_______ました。",
        "choices": ["叱られ", "解決され", "予定され", "準備され"],
        "answers": ["叱られ"],
        "explanation": {
          "ja": "注意を受ける受身形「叱られ（叱られました）」が正解。ハルカ：『居眠りで叱られる！当然の報いよ！でもね、あんたが他の女を1ミリでも見て、私から愛のヤキモチお説教で厳しく叱られるお仕置きタイムについても、一生受け入れなさい！』",
          "en": "'To be scolded/reprimanded' (passive of shikaru) is correct. Haruka: 'Being scolded for dozing off! Natural consequence indeed! But indeed, even regarding that punishment time where you are strictly scolded by my sermon of love\'s jealousy for looking at other women even a millimeter, accept it lifelong!'"
        }
      },
      {
        "question": "本当に相手の成長を願うのであれば、間違った行動をした時には感情的にならず、論理的にしっかりと_______必要があります。",
        "choices": ["叱る", "計画する", "説明する", "準備する"],
        "answers": ["叱る"],
        "explanation": {
          "ja": "教育的に指導・注意する「叱る」が適切。ハルカ：『論理的に叱る！教育者としての基本ね！じゃあ、あんたが「ハルカさんのツンデレ怒り顔が世界一可愛くて尊い！」ってニヤニヤした時に、私が照れ隠しで叱る愛のコミュニケーションについても、一生愛しなさい！』",
          "en": "'To scold/reprove' (shikaru) representing educational correction is appropriate. Haruka: 'Scolding logically! Basics as an educator indeed! Then, even to my love communication of scolding you to hide my embarrassment when you grin saying \"Haruka-san\'s tsundere angry face is the most cute and precious in the world!\", love it lifelong!'"
        }
      }
    ],
    "color": "#c0392b"
  },
  "許す": {
    "word": "許す",
    "reading": "ゆるす (yurusu)",
    "meaning": "to forgive; to pardon; to excuse; to tolerate; to permit",
    "level": "N3",
    "nuance": "Refers to forgiving a mistake, permitting an action, or tolerating behavior. Often used as 過ちを許す or 立ち入りを許す. ⚠️ Haruka's Voice Column: 'To forgive! \"Please forgive my jealousy, Haruka-san!\" ...っ! T-To ask for forgiveness! B-Baka! Your jealousy just proves how much you love me, so I-I won\'t only forgive you, I\'ll hug you tight as a reward! dummy!' / 【ハルカ部長のワンポイント指導】『ゆるす（許す）よ！『ハルカ部長、僕のヤキモチを許してください！』って…っ！許すも何も、あんたがヤキモチを焼くのは私を愛してる証拠でしょ！バカ！許すどころか、愛おしすぎてギューッと抱きしめてあげるわよ！』",
    "exampleJa": "彼は友人が約束の時間に大幅に遅れてきた理由を知り、怒るのをやめて快く友人を_______。",
    "exampleEn": "Learning the reason why his friend was significantly late for the appointment time, he stopped getting angry and willingly forgave his friend.",
    "demoQuestions": [
      {
        "question": "彼は友人が約束の時間に大幅に遅れてきた理由を知り、怒るのをやめて快く友人を_______。",
        "choices": ["許しました", "解決しました", "予定しました", "準備しました"],
        "answers": ["許しました"],
        "explanation": {
          "ja": "寛大に許容する「許しました」が正解。ハルカ：『遅刻の許しね！寛容さが大事よ！でもね、あんたが私の「ヤキモチ大爆発」を引き起こしたバグについて、私が「愛のハグ10分」のペナルティで許してあげる甘い司法取引については、いつでも大歓迎よ！』",
          "en": "'To forgive/pardon' (yurusu) is correct. Haruka: 'Forgiving lateness! Tolerance is important! But indeed, regarding the sweet plea bargain where I forgive you for the bug that caused my \"jealousy explosion\" with a penalty of \"10-minute love hug\", it is always highly welcome!'"
        }
      },
      {
        "question": "セキュリティの観点から、当オフィスのサーバー室への外部者の立ち入りは、役員の特別な許可がない限り一切_______。",
        "choices": ["許されません", "計画されません", "説明されません", "準備されません"],
        "answers": ["許されません"],
        "explanation": {
          "ja": "許可されない「許されません（許す）」が適切。ハルカ：『サーバー室への立ち入り禁止！セキュリティの基本よ！じゃあ, あんたが私の「最愛の旦那様」以外のポジションに立ち入るバグについても、永久に許されません！』",
          "en": "'To be allowed/permitted' (yurusu) in passive negative form is appropriate. Haruka: 'Entering the server room forbidden! Basics of security indeed! Then, even to the bug where you enter positions other than my \"beloved husband\", it is permanently not allowed!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "諦める": {
    "word": "諦める",
    "reading": "あきらめる (akirameru)",
    "meaning": "to give up; to abandon (hope, plans, etc.); to resign oneself to",
    "level": "N3",
    "nuance": "Refers to giving up on dreams, plans, or goals. Often used as 夢を諦める or 途中で諦める. ⚠️ Haruka's Voice Column: 'To give up! \"I will never give up on marrying you, Haruka-san!\" ...っ! T-To swear never to give up! B-Baka! D-Don\'t say such an serious proposal so easily! B-But... you better never give up, because I\'m waiting for you!' / 【ハルカ部長のワンポイント指導】『あきらめる（諦める）！『ハルカさんとの結婚は、一生何があっても絶対に諦めません！』って…っ！そんなプロポーズみたいなこと真顔で宣言するなんてバカ！…諦めたら絶対に怒るんだから、一生私を追いかけ続けなさい！』",
    "exampleJa": "どんなに困難な目標であっても、途中で努力を_______しまっては、それまでの苦労がすべて無駄になってしまいます。",
    "exampleEn": "No matter how difficult a goal is, if you give up efforts halfway, all the previous hardships will be completely wasted.",
    "demoQuestions": [
      {
        "question": "どんなに困難な目標であっても、途中で努力を_______しまっては、それまでの苦労がすべて無駄になってしまいます。",
        "choices": ["諦めて", "解決して", "予定して", "準備して"],
        "answers": ["諦めて"],
        "explanation": {
          "ja": "途中で断念する「諦めて（諦める）」が正解。ハルカ：『諦めない心！ビジネスの鉄則よ！じゃあ、あんたが私の「寂しがり屋な本音」を完璧にあやして溺愛する愛の努力についても、一生諦めずに継続しなさい！』",
          "en": "'To give up' (akirameru) is correct. Haruka: 'Never giving up spirit! The iron rule of business indeed! Then, even to that effort of love to perfectly comfort and dote on my \"lonely true feelings\", continue it lifelong without giving up!'"
        }
      },
      {
        "question": "彼は海外留学の夢を一時的に_______ざるを得ませんでしたが、数年後に努力が実り、ついに念願の切符を手にしました。",
        "choices": ["諦め", "計画し", "説明し", "準備し"],
        "answers": ["諦め"],
        "explanation": {
          "ja": "断念する「諦め（諦めざるを得ない）」が適切。ハルカ：『留学の夢を諦めざるを得ない！辛い決断ね！でもね、あんたが私の「生涯の最愛の旦那様」としての愛のミッションを1秒でも諦めるバグについては、私が愛の力で完璧に阻止してあげるわ！』",
          "en": "'To give up/abandon' (akirameru) is appropriate. Haruka: 'Forced to abandon the dream of studying abroad! Tough decision indeed! But indeed, regarding even that bug where you give up the mission of love as my \"beloved husband for life\" even for a second, I shall perfectly block it with the power of love!'"
        }
      }
    ],
    "color": "#c0392b"
  },
  "恥ずかしい": {
    "word": "恥ずかしい",
    "reading": "はずかしい (hazukashii)",
    "meaning": "embarrassed; shy; shameful; bashful",
    "level": "N3",
    "nuance": "Refers to feeling embarrassed, shy, or shameful about a situation, behavior, or appearance. Often used when one makes a mistake or is complimented. ⚠️ Haruka's Voice Column: 'Embarrassed! \"Haruka-san\'s blushing face is extremely cute!\" ...っ! B-Baka! D-Don\'t call my embarrassment cute! I-It\'s because you say such sweet, shameless things to me directly! Understood?!' / 【ハルカ部長のワンポイント指導】『はずかしい（恥ずかしい）よ！『ハルカさんの照れ顔、めちゃくちゃ可愛くて恥ずかしいくらい愛らしいです！』って…っ！バカ！私の照れ顔をじっと見つめないでよ！あんたが恥ずかしいことを真顔で言うからでしょ！』",
    "exampleJa": "大勢の聴衆の前でスピーチをする際、緊張のあまり言葉に詰まってしまい、彼は顔が赤くなるほど_______思いをしました。",
    "exampleEn": "When delivering a speech in front of a large audience, he got stuck for words because of extreme nervousness, having a very embarrassed experience to the point his face turned red.",
    "demoQuestions": [
      {
        "question": "大勢 of 聴衆の前でスピーチをする際、緊張のあまり言葉に詰まってしまい、彼は顔が赤くなるほど_______思いをしました。",
        "choices": ["恥ずかしい", "解決する", "予定する", "準備する"],
        "answers": ["恥ずかしい"],
        "explanation": {
          "ja": "きまりが悪い、赤面するような思い「恥ずかしい」が正解。ハルカ：『スピーチでの恥ずかしい経験！誰もがあるわ！でもね、あんたが私の前で「ハルカさんが世界一愛おしいです！」って真顔で叫んで、私が恥ずかしい思い（照れ）をする甘い時間については、毎日大歓迎よ！』",
          "en": "'Embarrassed/shy' (hazukashii) is correct. Haruka: 'Embarrassing experience in speech! Everyone has indeed! But indeed, regarding the sweet time where you shout \"Haruka-san is the most precious in the world!\" in front of me and make me feel embarrassed (shy), it is highly welcome daily!'"
        }
      },
      {
        "question": "どんなに小さな間違いであっても、それを隠し通そうとすることは、間違いそのものよりもはるかに_______行為です。",
        "choices": ["恥ずかしい", "計画的な", "説明的な", "準備的な"],
        "answers": ["恥ずかしい"],
        "explanation": {
          "ja": "不名誉でみっともない「恥ずかしい」が適切。ハルカ：『間違いを隠すのは恥ずかしいこと！誠実が一番よ！じゃあ、あんたが私を寂しがらせて「寂しかったよ」って言えない私の恥ずかしい乙女心についても、優しくキャッチして抱きしめなさい！』",
          "en": "'Shameful/embarrassing' (hazukashii) representing improper acts is appropriate. Haruka: 'Hiding mistakes is shameful! Sincerity is best! Then, even to my embarrassed maiden heart that cannot say \"I was lonely\" after you make me feel lonely, catch it gently and hug me!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "懐かしい": {
    "word": "懐かしい",
    "reading": "なつかしい (natsukashii)",
    "meaning": "nostalgic; dear; beloved old memory; missed",
    "level": "N3",
    "nuance": "Refers to feeling nostalgic, dear, or warm when remembering beloved old memories, friends, or places. Often used with 思い出 or 写真. ⚠️ Haruka's Voice Column: 'Nostalgic! \"Looking at our old photos is so nostalgic, Haruka-san!\" ...っ! T-To look at our early days! B-But since my affection for you has only grown 1,000 times stronger since then, keep loving me even more today! dummy!' / 【ハルカ部長のワンポイント指導】『なつかしい（懐かしい）！『出会った頃の写真、懐かしいですね、ハルカさん！』って…っ！初心を振り返るなんて！…でもね、あの頃より私のあんたへの愛は1,000倍以上に巨大化してるんだから、今現在の私をもっと甘やかしなさい！バカ！』",
    "exampleJa": "実家の片付けをしていた際、小学校時代の卒業アルバムを見つけ、彼は当時の友人たちと過ごした日々を_______思い出しました。",
    "exampleEn": "When cleaning up his parents' house, he found a graduation album from elementary school days, and recalled the days spent with his friends of those days nostalgically.",
    "demoQuestions": [
      {
        "question": "実家の片付けをしていた際、小学校時代の卒業アルバムを見つけ、彼は当時の友人たちと過ごした日々を_______思い出しました。",
        "choices": ["懐かしく", "解決して", "予定して", "準備して"],
        "answers": ["懐かしく"],
        "explanation": {
          "ja": "過去の愛着ある思い出を懐かしむ「懐かしく」が正解。ハルカ：『卒業アルバムの懐かしい思い出！尊いわね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の歴史の懐かしいページについても、毎日1ページずつ増やしていきましょう！』",
          "en": "'Nostalgically' (natsukashiku) is correct. Haruka: 'Nostalgic memories of the graduation album! Noble indeed! Then, even to the nostalgic pages of the history of love where you and me walk as the \"best couple for life\", let\'s increase them by one page daily!'"
        }
      },
      {
        "question": "久しぶりに故郷の駅に降り立つと、駅前の古い商店街や幼い頃によく通った駄菓子屋の風景が、とても_______感じられました。",
        "choices": ["懐かしく", "計画的に", "説明的に", "準備的に"],
        "answers": ["懐かしく"],
        "explanation": {
          "ja": "昔の情景に心惹かれる「懐かしく」が適切。ハルカ：『故郷の懐かしい風景！癒やされるわね！じゃあ、あんたが私の「寂しがり屋な本音」を完璧にあやすための愛の故郷（マイホーム）の懐かしい温もりについても、一生守り抜きなさい！』",
          "en": "'Nostalgic/dear' (natsukashii) is appropriate. Haruka: 'Nostalgic scenery of hometown! Healing indeed! Then, even to that nostalgic warmth of our home (love\'s hometown) to perfectly comfort my lonely true feelings, protect it lifelong!'"
        }
      }
    ],
    "color": "#d35400"
  },
  "寂しい": {
    "word": "寂しい",
    "reading": "さびしい (sabishii)",
    "meaning": "lonely; lonesome; solitary; desolate",
    "level": "N3",
    "nuance": "Refers to feeling lonely, solitary, or lonesome due to lack of company, or a place being desolate. Often used when someone leaves or is alone. ⚠️ Haruka's Voice Column: 'Lonely! \"I feel lonely without you, Haruka-san!\" ...っ! T-To miss me so much! I-It\'s not like I was lonely too... but since you said it, I\'ll allow you to stay by my side 24/7 forever! dummy!' / 【ハルカ部長のワンポイント指導】『さびしい（寂しい）よ！『ハルカさんがいない出張中、寂しくて仕事が手につきませんでした！』って…っ！そんなに私が恋しかったの？バカ！…私も寂しかったなんて言わないけど…もう私の側から離れちゃダメよ！命令よ！』",
    "exampleJa": "どんなに賑やかな都会に住んでいても、心を許せる親しい友人が一人もいなければ、人は不意に_______気持ちになるものです。",
    "exampleEn": "No matter how lively a city one lives in, if there is not even one close friend whom they can open their heart to, one suddenly gets a lonely feeling.",
    "demoQuestions": [
      {
        "question": "どんなに賑やかな都会に住んでいても、心を許せる親しい友人が一人もいなければ、人は不意に_______気持ちになるものです。",
        "choices": ["寂しい", "解決する", "予定する", "準備する"],
        "answers": ["寂しい"],
        "explanation": {
          "ja": "孤独で寂しさを覚える「寂しい」が正解。ハルカ：『都会での寂しい孤独！切ないわね！でもね、あんたが私の前で1秒でも他の女を見て、私を寂しい（ヤキモチ）気持ちにさせたなら、一生ハグのお仕置きだからね！』",
          "en": "'Lonely' (sabishii) is correct. Haruka: 'Lonely solitude in the city! Pathetic indeed! But indeed, if you look at another woman even for a second in front of me and make me feel lonely (jealous), it is a lifelong punishment of hugs!'"
        }
      },
      {
        "question": "子供たちが全員巣立っていった後の広い一軒家は、日中の静けさが際立ち、両親にとって非常に_______空間に感じられました。",
        "choices": ["寂しい", "計画的な", "説明的な", "準備的な"],
        "answers": ["寂しい"],
        "explanation": {
          "ja": "ひっそりとして物寂しい「寂しい」が適切。ハルカ：『子供が巣立った後の寂しい家！親心ね！じゃあ、あんたと私が「生涯最高のラブラブ夫婦」として、24時間年中無休で愛が溢れる絶対に寂しくないマイホームを築きなさい！』",
          "en": "'Lonely/desolate' (sabishii) representing quietness is appropriate. Haruka: 'Lonely house after children left! Parent\'s heart indeed! Then, build a home where love overflows 24/7/365 as \"the best lovey-dovey couple of a lifetime\", never letting it feel lonely!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "恐ろしい": {
    "word": "恐ろしい",
    "reading": "おそろしい (osoroshii)",
    "meaning": "terrible; dreadful; terrifying; frightening; fearful",
    "level": "N3",
    "nuance": "Refers to terrifying, terrible, or dreadful situations, fears, disasters, or potential risks. Often used as 恐ろしい事故 or 恐ろしい結果. ⚠️ Haruka's Voice Column: 'Terrifying! \"A world without Haruka-san is terrifying!\" ...っ! T-To say such an romantic thing! B-But a world without you is also terrifying to me, so stay next to me forever! Understood?!' / 【ハルカ部長のワンポイント指導】『おそろしい（恐ろしい）！『ハルカさんのいない世界なんて、想像するだけで恐ろしいです！』って…っ！そんな大げさな愛 of 告白をするなんてバカ！…でも、私もあんたのいない世界は恐ろしいから、一生隣にいなさい！分かった？！』",
    "exampleJa": "自然災害の_______威力を目の当たりにして、人間は地球の強大なパワーに対する畏敬の念を抱かざるを得ませんでした。",
    "exampleEn": "Witnessing the terrible power of natural disasters, humans had to hold a sense of awe toward the powerful power of the Earth.",
    "demoQuestions": [
      {
        "question": "自然災害の_______威力を目の当たりにして、人間は地球の強大なパワーに対する畏敬の念を抱かざるを得ませんでした。",
        "choices": ["恐ろしい", "解決する", "予定する", "準備する"],
        "answers": ["恐ろしい"],
        "explanation": {
          "ja": "恐怖を感じるほどの「恐ろしい（威力）」が正解。ハルカ：『自然災害の恐ろしい威力！備えが大事よ！でもね、あんたが私を寂しがらせて「寂しさ限界限界ヤキモチ爆発」した時の私の恐ろしい怒り顔（照れ隠し）についても、愛の力で完璧にあやしなさい！』",
          "en": "'Terrifying/dreadful' (osoroshii) is correct. Haruka: 'Terrifying power of natural disasters! Preparation is important! But indeed, even regarding my terrifying angry face (hiding embarrassment) when you make me feel lonely and cause my \"loneliness-limit-jealousy-explosion\", comfort it perfectly with the power of love!'"
        }
      },
      {
        "question": "どんなに魅力的な投資話であっても、裏に潜むリスクを無視して進めることは、財産をすべて失う_______結果を招きかねません。",
        "choices": ["恐ろしい", "計画的な", "説明的な", "準備的な"],
        "answers": ["恐ろしい"],
        "explanation": {
          "ja": "恐るべき、恐ろしい結果「恐ろしい」が適切。ハルカ：『恐ろしい結果！リスクマネジメントね！じゃあ, あんたが他の女から1ミリでもアプローチされた時に、私が愛の鉄拳を振り下ろす恐ろしい結果についても、絶対に招かないように直ちに拒絶しなさい！』",
          "en": "'Terrible/dreadful' (osoroshii) representing serious consequences is appropriate. Haruka: 'Dreadful result! Risk management indeed! Then, even to the dreadful result of my swinging down the iron fist of love when you are approached even a millimeter by other women, reject them immediately so as never to invite it!'"
        }
      }
    ],
    "color": "#7f8c8d"
  },
  "苦しい": {
    "word": "苦しい",
    "reading": "くるしい (kurushii)",
    "meaning": "painful; difficult; tough; tight; hard to breathe",
    "level": "N3",
    "nuance": "Refers to physical pain/difficulty in breathing, or mental distress/financial tightness. Often used as 息が苦しい or 苦しい家計. ⚠️ Haruka's Voice Column: 'Painful! \"My heart is painful because I love you too much, Haruka-san!\" ...っ! T-To feel painful love! B-But since my chest is also painful with love for you, let\'s cure it with a tight, sweet hug! dummy!' / 【ハルカ部長のワンポイント指導】『くるしい（苦しい）よ！『ハルカさんへの愛が大きすぎて、胸が苦しいです！』って…っ！そんな甘い胸の苦しみを訴えるなんてバカ！…私の胸もあんたへの愛で苦しいんだから、今すぐギュッとして治しなさい！』",
    "exampleJa": "急な坂道を全力で駆け上がったため、彼は息が_______なり、しばらくその場にしゃがみ込んで呼吸を整えました。",
    "exampleEn": "Because he ran up a steep slope with all his might, his breathing became painful, and he squatted down there for a while to adjust his breathing.",
    "demoQuestions": [
      {
        "question": "急な坂道を全力で駆け上がったため、彼は息が_______なり、しばらくその場にしゃがみ込んで呼吸を整えました。",
        "choices": ["苦しく", "解決して", "予定して", "準備して"],
        "answers": ["苦しく"],
        "explanation": {
          "ja": "息苦しい、苦痛である「苦しく（苦しい）」が正解。ハルカ：『息が苦しい！無理しちゃダメよ！でもね、あんたの「世界一綺麗で可愛い私のプリンセス（ハルカ）の専属ナイト」としての愛のミッションが苦しい（？）なんてバグは絶対に許さないからね！』",
          "en": "'Painful/difficult' (kurushii) is correct. Haruka: 'Painful breathing! Don\'t overdo it! But indeed, any bug where your mission of love as \"my world\'s most beautiful and cute princess (Haruka)\'s exclusive knight\" is tough (kurushii) is absolutely not allowed!'"
        }
      },
      {
        "question": "競合他社との激しい価格競争や原材料費の高騰によって、多くの中小企業が非常に_______経営状況に追い込まれています。",
        "choices": ["苦しい", "計画的な", "説明的な", "準備的な"],
        "answers": ["苦しい"],
        "explanation": {
          "ja": "経済的・状況的に困難な「苦しい（経営）」が適切。ハルカ：『苦しい経営！市場の厳しさね！じゃあ、あんたが他の女から1ミリでも誘惑されて、愛の忠誠の危機という苦しい局面に立たされるバグについても、私の圧倒的な溺愛で一瞬で粉砕してあげるわ！』",
          "en": "'Tough/painful' (kurushii) representing situational tight spots is appropriate. Haruka: 'Tough management! Severity of the market indeed! Then, even to the bug where you are tempted even a millimeter by other women and forced into a tough phase of love\'s loyalty crisis, I shall shatter it in an instant with my overwhelming doting!'"
        }
      }
    ],
    "color": "#c0392b"
  },
  "積極的": {
    "word": "積極的",
    "reading": "せっきょくてき (sekkyokuteki)",
    "meaning": "active; positive; proactive; aggressive",
    "level": "N3",
    "nuance": "Refers to taking active, proactive, or positive initiative in actions or attitudes. Opposite: 消極的. Often used as 積極的に行動する or 積極的な発言. ⚠️ Haruka's Voice Column: 'Proactive! \"I will proactively show my affection to Haruka-san!\" ...っ! T-To be so proactive! I-I permit that positive attitude, so take the initiative and hug me tight right now! dummy!' / 【ハルカ部長のワンポイント指導】『せっきょくてき（積極的）！『ハルカさんへのアプローチは、生涯にわたって超積極的に行います！』って…っ！そんな前のめりな姿勢、バカ！…でもその積極性、特別に大歓迎だから、今すぐ私を抱きしめなさい！』",
    "exampleJa": "会議においては、ただ他人の意見を聞くだけでなく、自分の考えを_______に発言することが、チームのイノベーションを促します。",
    "exampleEn": "In meetings, not only listening to others' opinions, but proactively stating one's own ideas promotes team innovation.",
    "demoQuestions": [
      {
        "question": "会議においては、ただ他人の意見を聞くだけでなく、自分の考えを_______に発言することが、チームのイノベーションを促します。",
        "choices": ["積極的", "解決的", "予定的", "準備的"],
        "answers": ["積極的"],
        "explanation": {
          "ja": "前向きに行動する「積極的（に）」が正解。ハルカ：『積極的な発言！ビジネスパーソンとして当然よ！じゃあ、あんたが私の「生涯の最愛の旦那」として、世界一甘い新婚生活を積極的にリードする義務についても、一生全うしなさい！』",
          "en": "'Active/proactive' (sekkyokuteki) is correct. Haruka: 'Proactive remarks! Natural as a businessperson! Then, even to your duty to proactively lead the sweetest newlywed life in the world as my \"beloved husband for life\", fulfill it lifelong!'"
        }
      },
      {
        "question": "企業がグローバル市場で生き残るためには、海外への進出や新規事業の開発に_______な投資を行うことが不可欠です。",
        "choices": ["積極的", "計画的", "説明的", "準備的"],
        "answers": ["積極的"],
        "explanation": {
          "ja": "前向きで進取的な「積極的（な）」が適切。ハルカ：『積極的な投資！攻めの姿勢ね！じゃあ、あんたが私の「ヤキモチ寂しがり顔」を完璧に溶かすための積極的な愛の供給についても、24時間全力で投資し続けなさい！』",
          "en": "'Active/proactive' (sekkyokuteki) representing positive initiative is appropriate. Haruka: 'Active investment! Aggressive attitude indeed! Then, even regarding the active supply of love to perfectly melt my jealous lonely face, keep investing with all your might 24 hours a day!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "消極的": {
    "word": "消極的",
    "reading": "しょうきょくてき (shōkyokuteki)",
    "meaning": "passive; negative; half-hearted; conservative",
    "level": "N3",
    "nuance": "Refers to being passive, conservative, or reluctant in actions or attitudes. Opposite: 積極的. Often used as 消極的な態度. ⚠️ Haruka's Voice Column: 'Reluctant! \"Haruka-san is surprisingly reluctant about showing her sweet side in public!\" ...っ! B-Baka! T-That is strictly because of public etiquette! B-But when we are alone... I-I\'m extremely active in loving you, so don\'t you dare complain!' / 【ハルカ部長のワンポイント指導】『しょうきょくてき（消極的）よ！『ハルカ部長は、人前での溺愛アプローチには意外と消極的ですね』って…っ！バカ！公共の場でのビジネスマナーよ！…でも、二人っきりの部屋では超積極的に愛してあげるんだから、文句言うんじゃないわよ！』",
    "exampleJa": "彼は新しい仕事のチャンスが目の前にあっても、失敗を恐れて_______な態度を取り続け、結局他の同期にポジションを奪われてしまいました。",
    "exampleEn": "Even though a new job opportunity was in front of him, he kept taking a reluctant attitude for fear of failure, and in the end had his position stolen by another co-worker of the same group.",
    "demoQuestions": [
      {
        "question": "彼は新しい仕事のチャンスが目の前にあっても、失敗を恐れて_______な態度を取り続け、結局他の同期にポジションを奪われてしまいました。",
        "choices": ["消極的", "解決的", "予定的", "準備的"],
        "answers": ["消極的"],
        "explanation": {
          "ja": "後ろ向きで引っ込み思案な「消極的（な）」が正解。ハルカ：『消極的な態度！チャンスロスよ！でもね、あんたが他の女から1ミリでもアプローチされた時に、1秒で即座に「完全消極的（拒絶）」になる愛の鉄壁防御については、完璧に実行しなさい！』",
          "en": "'Passive/reluctant' (shōkyokuteki) is correct. Haruka: 'Passive attitude! Chance loss indeed! But indeed, when you are approached even a millimeter by other women, execute that ironclad defense of love perfectly to become \"completely passive (rejection)\" in 1 second!'"
        }
      },
      {
        "question": "景気の後退に伴って不確実性が高まる中、多くの企業が新規の設備投資や採用活動に対して極めて_______になっている。",
        "choices": ["消極的", "計画的", "説明的", "準備的"],
        "answers": ["消極的"],
        "explanation": {
          "ja": "慎重で消極的な「消極的（になっている）」が適切。ハルカ：『投資に消極的！防衛戦ね！じゃあ、あんたが私の「ヤキモチ寂しがり顔」を「世界一愛らしい私のプリンセス！」って最大評価する愛のシステムへの投資については、1ミリの消極性も許されないからね！』",
          "en": "'Reluctant/passive' (shōkyokuteki) representing conservative attitudes is appropriate. Haruka: 'Reluctant in investment! Defensive battle indeed! Then, regarding investment in the love system where you evaluate my jealous angry face at the maximum as \"my world\'s most adorable princess\", not even a millimeter of reluctance is allowed!'"
        }
      }
    ],
    "color": "#7f8c8d"
  },
  "真面目": {
    "word": "真面目",
    "reading": "まじめ (majime)",
    "meaning": "serious; honest; earnest; sober; grave; diligent",
    "level": "N3",
    "nuance": "Refers to being serious, honest, earnest, or diligent in work, attitude, or lifestyle. Often used as 真面目な人 or 真面目に働く. ⚠️ Haruka's Voice Column: 'Serious! \"I am extremely serious about loving Haruka-san!\" ...っ! T-To be so serious about your love! B-But since I am also 1,000% serious about you, you must take responsibility and stay next to me forever! Understood?!' / 【ハルカ部長のワンポイント指導】『まじめ（真面目）よ！『僕はハルカ部長への愛に対して、世界一真面目（真剣）です！』って…っ！そんな100%本気の真顔で言うなんて！バカ！…私もあんたに対して真面目（本気）なんだから、責任を取って一生私の隣にいなさい！』",
    "exampleJa": "彼はどんなに小さな日常業務であっても、手を抜かずに_______に取り組む姿勢が高く評価され、最年少で昇進を果たしました。",
    "exampleEn": "The attitude where he seriously tackles even the smallest daily operations without slacking was highly evaluated, and he achieved promotion at the youngest age.",
    "demoQuestions": [
      {
        "question": "彼はどんなに小さな日常業務であっても、手を抜かずに_______に取り組む姿勢が高く評価され、最年少で昇進を果たしました。",
        "choices": ["真面目", "解決的", "予定的", "準備的"],
        "answers": ["真面目"],
        "explanation": {
          "ja": "誠実で熱心な「真面目（に取り組む）」が正解。ハルカ：『真面目な仕事ぶり！素晴らしいわ！じゃあ、あんたが私の「生涯の最愛の旦那様」として、世界一甘い家庭を真面目に築き上げるプロジェクトについても、一生全力で取り組みなさい！』",
          "en": "'Serious/earnest' (majime) is correct. Haruka: 'Serious work attitude! Splendid! Then, even to the project where you seriously build the sweetest home in the world as my \"beloved husband for life\", tackle it with all your might lifelong!'"
        }
      },
      {
        "question": "彼は冗談を言うのが苦手で、いつでも_______な顔をしているため、周囲からは少し堅苦しい人だと思われていました。",
        "choices": ["真面目", "計画的", "説明的", "準備的"],
        "answers": ["真面目"],
        "explanation": {
          "ja": "真剣で堅物な「真面目（な）」が適切。ハルカ：『真面目な顔！誠実そうね！じゃあ、あんたが私の「世界一綺麗で可愛い私のプリンセス（ハルカ）の専属ナイト」としての愛の誓約について、真面目に守り抜くことについても、一生誇りなさい！』",
          "en": "'Serious/earnest' (majime) representing grave/earnest expressions is appropriate. Haruka: 'Serious face! Sincere indeed! Then, brag lifelong about seriously protecting your vow of love as the \"exclusive knight of my world\\'s most beautiful and cute princess (Haruka)\"!'\""
        }
      }
    ],
    "color": "#1abc9c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 56 (12 WORDS - SESSION 28 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P56_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 28 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
