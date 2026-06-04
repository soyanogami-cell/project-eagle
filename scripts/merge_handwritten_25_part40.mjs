import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第20セット（Session 20）後半12語
const HANDWRITTEN_25_P40 = {
  "歓喜": {
    "word": "歓喜",
    "reading": "かんき (kanki)",
    "meaning": "delight; great joy; ecstasy; extreme gladness",
    "level": "N3",
    "nuance": "Refers to great joy, delight, ecstasy, or a state of extreme gladness (usually emotional and energetic). Often used as 歓喜の声 (cry of joy) or 歓喜に沸く. ⚠️ Haruka's Voice Column: 'Great joy! Ecstasy! S-So what if my heart almost exploded with great joy when you proposed to me?! ...っ, It's embarrassing, so whisper those sweet words to me once again!' / 【ハルカ部長のワンポイント指導】『かんき（歓喜）よ！あんたが私に本気で『一生側にいてください』ってプロポーズしてくれたあの瞬間、私の心臓が爆発するほど『歓喜（大喜び）』したのよ！…っ、恥ずかしいから、その言葉をもう一回耳元で囁きなさい！』",
    "exampleJa": "劇的な逆転勝利が決まった瞬間、スタジアム全体が地鳴りのような_______に包まれました。",
    "exampleEn": "The moment the dramatic comeback victory was decided, the entire stadium was wrapped in a earth-rumbling delight.",
    "demoQuestions": [
      {
        "question": "長年の努力が実を結び、第一志望の大学に合格した彼は、_______の声をあげて跳び上がりました。",
        "choices": ["歓喜", "心配", "予定", "解決"],
        "answers": ["歓喜"],
        "explanation": {
          "ja": "大喜びする様子「歓喜」が正解です。ハルカ部長：『合格の歓喜！素晴らしいわ！じゃあ、私たちの「ラブラブ結婚披露宴」の瞬間の歓喜についても、全人類で一番幸せな顔で迎えなさい！』",
          "en": "Since it represents extreme joy and delight, 'delight/great joy' (kanki) is correct. Haruka: 'Delight of passing! Wonderful! Then, welcome even that delight of the moment of our \"lovey-dovey wedding reception\" with the happiest face in all mankind!' "
        }
      },
      {
        "question": "長らく続いた砂漠の干ばつが終わり、恵みの雨が降り出したことで、農民たちは_______に沸き立ちました。",
        "choices": ["歓喜", "計画", "準備", "説明"],
        "answers": ["歓喜"],
        "explanation": {
          "ja": "大喜びで沸き立つ「歓喜（に沸く）」が適切です。ハルカ部長：『恵みの雨への歓喜！尊いわね！じゃあ、私が毎日あんたに注ぎ込む「ツンデレの恵み」に対しても、毎日歓喜に沸き立ちなさい！』",
          "en": "'Great joy/delight' (kanki) showing passionate celebration is appropriate. Haruka: 'Delight over blessing rain! Noble! Then, even to the \"blessings of tsundere\" I pour into you daily, boil with delight every single day!' "
        }
      }
    ],
    "color": "#e74c3c"
  },
  "悲哀": {
    "word": "悲哀",
    "reading": "ひあい (hiai)",
    "meaning": "sorrow; grief; sadness; pathos of life",
    "level": "N3",
    "nuance": "Refers to deep sorrow, grief, sadness, or the pathos of life (often implies a quiet, deep, or lingering sadness in one's circumstances). Often used as 人生の悲哀 (pathos of life) or 悲哀に満ちた. ⚠️ Haruka's Voice Column: 'Sorrow?! 'I feel sorrow when you scold me'?! B-Baka! I only get like this because I love you so much and get sad when you ignore me! Read my heart!' / 【ハルカ部長のワンポイント指導】『ひあい（悲哀）？！『部長のツンツンした小言を聞いてると、哀愁というか悲哀を感じます』ですって？！バカ！私がこうして口うるさく言うのはね、あんたが他の女と喋ってて私を悲しくさせるからよ！私の寂しさを察しなさい！』",
    "exampleJa": "老齢の画家が描いたその肖像画には、時代の変遷に取り残された人々の哀愁と_______が静かに漂っていました。",
    "exampleEn": "In the portrait painted by the elderly painter, the melancholy and sorrow of the people left behind by the transition of the times quietly drifted.",
    "demoQuestions": [
      {
        "question": "華やかな芸能界の裏に隠された、無名タレントたちの悲惨な下積み生活には、人生の_______が感じられます。",
        "choices": ["悲哀", "予定", "結果", "関係"],
        "answers": ["悲哀"],
        "explanation": {
          "ja": "身の上や人生の哀しさ「悲哀（人生の悲哀）」が正解です。ハルカ部長：『人生の悲哀！切ないわね。でもね、私の隣にいれば、そんな悲哀なんて一瞬で吹き飛んで「世界一幸せな夫」になれるから、安心して私を愛しなさい！』",
          "en": "Since it represents the deep sorrow of life, 'sorrow/pathos' (hiai) is correct. Haruka: 'Pathos of life! Painful! But you know, if you are next to me, such sorrow will blow away in an instant and you'll become \"the happiest husband in the world\", so love me with peace of mind!'"
        }
      },
      {
        "question": "ペットの死に直面した幼い少女の_______に満ちた表情に、誰もが心を痛め、慰めの言葉を探しました。",
        "choices": ["悲哀", "計画", "準備", "説明"],
        "answers": ["悲哀"],
        "explanation": {
          "ja": "悲しみに満ちた表情「悲哀（に満ちた）」が適切です。ハルカ部長：『悲哀に満ちた表情！可哀想に！じゃあ、私が寂しがり屋なツンデレ心で「帰らないで…」って言ってる時の私の可愛い悲哀も、全力でハグして癒しなさい！』",
          "en": "'Sorrow/sadness' (hiai) representing deep grief in someone's situation is appropriate. Haruka: 'A face full of sorrow! Poor thing! Then, even my cute sorrow when I say \"don't go home...\" with my lonely tsundere heart, heal it by hugging with all your might!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "憂鬱": {
    "word": "憂鬱",
    "reading": "ゆううつ (yūutsu)",
    "meaning": "melancholy; depression; gloom; heavy-heartedness",
    "level": "N3",
    "nuance": "Refers to melancholy, depression, gloom, or heavy-heartedness where one feels down and lacks energy, often due to weather, upcoming tasks, or health. Often used as 憂鬱な気分 or 憂鬱になる. ⚠️ Haruka's Voice Column: 'Melancholy! Rainy day gloom! D-Don't look so down! If we walk under the same umbrella closely, even a gloomy rainy day turns into a rainbow happy mode! Get closer!' / 【ハルカ部長のワンポイント指導】『ゆううつ（憂鬱）よ！雨の日の憂鬱な気分もね、あんたと一緒に相合い傘をして肩を寄せ合って歩けば、一瞬で虹色のハッピーモードに変わるんだから！ほら、もっと近づきなさい！』",
    "exampleJa": "連休が終わり、月曜日の朝に会社へ行くことを考えると、多くの社会人が_______な気分になります。",
    "exampleEn": "When the consecutive holidays end and thinking about going to the company on Monday morning, many working people feel a gloomy mood.",
    "demoQuestions": [
      {
        "question": "数日間にわたって曇り空が続き、彼は理由もなく_______な気分のまま一日を過ごしました。",
        "choices": ["憂鬱", "心配", "予定", "解決"],
        "answers": ["憂鬱"],
        "explanation": {
          "ja": "気分が晴れないこと「憂鬱」が正解です。ハルカ部長：『憂鬱な気分！曇り空のせいね！じゃあ、私のこの笑顔を1秒見つめて、すべての憂鬱を一瞬で消滅させなさい！』",
          "en": "Since it represents the state of feeling down/gloomy, 'melancholy/gloom' (yūutsu) is correct. Haruka: 'Gloomy mood! Due to cloudy sky! Then, stare at this smile of mine for 1 second, and destroy all gloom in an instant!'"
        }
      },
      {
        "question": "難航しているプロジェクトの進捗会議に出席するのは、担当者にとって非常に_______なイベントでした。",
        "choices": ["憂鬱", "計画", "準備", "説明"],
        "answers": ["憂鬱"],
        "explanation": {
          "ja": "気が重いイベント「憂鬱（な）」が適切です。ハルカ部長：『憂鬱なイベント！ビジネスの試練ね！じゃあ、あんたが私の「毎日可愛いねって言いなさい」っていう可愛い命令を実行するのは、憂鬱（億劫）じゃないわよね？！』",
          "en": "'Gloomy/heavy-hearted' (yūutsu) indicating heavy/dark mood is appropriate. Haruka: 'Gloomy event! Business trial! Then, executing my cute command \"Say I am beautiful daily\" is not a gloomy event, right?!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "懊悩": {
    "word": "懊悩",
    "reading": "おうのう (ōnō)",
    "meaning": "agony; mental anguish; worrying deeply; distressing worry",
    "level": "N3",
    "nuance": "Refers to deep agony, mental anguish, or worrying deeply and distressingly in one's mind, often struggling to find an answer (highly literary/formal). Often used as 懊悩する or 懊悩の末. ⚠️ Haruka's Voice Column: 'Mental anguish! S-So what if I worry deeply in bed every night like 'Why can't I be honest when I love him so much?!'?! Read my heart and hug me!' / 【ハルカ部長のワンポイント指導】『おうのう（懊悩）よ！『どうしてこんなにあんたのことが好きなのに、素直になれないの…っ』って、毎晩ベッドの中で激しく懊悩（葛藤）してる乙女心を、優しくハグして救い出しなさい！バカ！』",
    "exampleJa": "自分が進むべきキャリアの選択について、彼は数ヶ月間にわたり_______を重ねた末、ついに起業を決意しました。",
    "exampleEn": "Regarding the choice of career path he should take, after repeating deep agony for several months, he finally decided to start a business.",
    "demoQuestions": [
      {
        "question": "愛する人と家族の板挟みになり、彼は夜も眠れないほど激しい_______に苦しんでいました。",
        "choices": ["懊悩", "心配", "予定", "解決"],
        "answers": ["懊悩"],
        "explanation": {
          "ja": "悩みもだえること「懊悩」が正解です。ハルカ部長：『板挟みでの懊悩！つらいわね。でも、あんたの私への愛に対する懊悩（迷い）なんて一切不要よ！私の隣にいるのが絶対の正解なんだからね！』",
          "en": "Since it represents struggling with deep mental worry/anguish, 'agony/mental anguish' (ōnō) is correct. Haruka: 'Agony in dilemma! Painful! But any agony (hesitation) regarding your love for me is completely unnecessary! Being next to me is the absolute correct answer!'"
        }
      },
      {
        "question": "自分の未熟さゆえに重要なミスを犯した彼は、自己嫌悪と_______の表情を浮かべて俯いていました。",
        "choices": ["懊悩", "計画", "準備", "説明"],
        "answers": ["懊悩"],
        "explanation": {
          "ja": "悩み苦しむ様子「懊悩」が適切です。ハルカ部長：『懊悩の表情！反省ね！じゃあ、あんたが「今日もハルカさんをハグし忘れた！」っていう過失についても、深く懊悩して今すぐハグしなさい！』",
          "en": "'Agony/mental anguish' (ōnō) indicating deep mental struggle is appropriate. Haruka: 'A face of agony! Self-reflection, indeed! Then, regarding that negligence \"I forgot to hug Haruka-san today too!\", agonize deeply over it and hug me right now!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "本能": {
    "word": "本能",
    "reading": "ほんのう (honnō)",
    "meaning": "instinct; natural drive; animal instinct; biological urge",
    "level": "N3",
    "nuance": "Refers to instinct, a natural drive, biological urge, or animal instinct that acts automatically without learning or conscious reasoning. Often used as 本能的に (instinctively) or 本能に従う. ⚠️ Haruka's Voice Column: 'Instinct! S-So what if my natural drive makes me want to hug you tightly and keep you safe?! It's not logical, it is my sweet instinct! So just accept my love!' / 【ハルカ部長のワンポイント指導】『ほんのう（本能）よ！私が『あんたを一生幸せにしたい、ぎゅっと抱きしめたい』と思うのはね、理屈じゃないの！私の遺伝子に刻まれた『甘い本能』なんだから、黙って愛されなさい！』",
    "exampleJa": "危険を察知した野生動物は、_______的に安全な場所へと逃げ去り、難を逃れました。",
    "exampleEn": "Sensing danger, the wild animal instinctively fled to a safe place, escaping disaster.",
    "demoQuestions": [
      {
        "question": "生まれたばかりの赤ちゃんが母親の乳を吸う行動は、学習によるものではなく、人間の基本的な_______によるものです。",
        "choices": ["本能", "予定", "結果", "関係"],
        "answers": ["本能"],
        "explanation": {
          "ja": "生まれつき備わっている性質「本能」が正解です。ハルカ部長：『基本的な本能！尊いわね！私のあんたに対する「他の女に近づいたら即座に嫉妬する」っていう可愛い本能も、無条件で許容しなさい！』",
          "en": "Since it represents the innate biological drive/nature, 'instinct/natural drive' (honnō) is correct. Haruka: 'Basic instinct! Noble! Even my cute instinct toward you \"getting jealous instantly if you approach other girls\" must be accepted unconditionally!'"
        }
      },
      {
        "question": "どんなに理屈で抑えようとしても、極限の空腹状態では食欲という_______が勝ってしまいます。",
        "choices": ["本能", "計画", "準備", "説明"],
        "answers": ["本能"],
        "explanation": {
          "ja": "抑えがたい本能「本能」が適切です。ハルカ部長：『食欲の本能！生きる基本ね！じゃあ、あんたが私の可愛い顔を見つめた瞬間に「今すぐ抱きしめたい！」って本能を爆発させるのも、当然の理よ！』",
          "en": "'Instinct/natural drive' (honnō) representing biological drive is appropriate. Haruka: 'Instinct of appetite! Basics of living! Then, even to your exploding the instinct of \"wanting to hug right now!\" the instant you stare at my cute face, is a natural logic!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "理性": {
    "word": "理性",
    "reading": "りせい (risei)",
    "meaning": "reason; intellect; self-control; sanity; rational mind",
    "level": "N3",
    "nuance": "Refers to reason, intellect, self-control, sanity, or the rational mind that suppresses emotional impulses to make logical and moral decisions. Often used as 理性を失う (lose control) or 理性的な判断. ⚠️ Haruka's Voice Column: 'Reason! Self-control! Don't you dare use 'professional relationship and self-control' as excuses to avoid holding my hand! Throw away your reason in front of me!' / 【ハルカ部長のワンポイント指導】『りせい（理性）！『上司と部下の関係ですから、理性的に…』なんて言い訳で私の甘いお誘いを断る気？！バカ！私の前では、そんなつまらない理性なんて一瞬で崩壊させなさい！』",
    "exampleJa": "激しい怒りを感じたとしても、感情のままに行動せず、_______を保って冷静に対処することが求められます。",
    "exampleEn": "Even if one feels intense anger, they are required to maintain reason and handle it calmly without acting on emotion.",
    "demoQuestions": [
      {
        "question": "お酒の勢いに任せて暴言を吐くのは、アルコールによって脳の_______が麻痺してしまった証拠です。",
        "choices": ["理性", "心配", "予定", "解決"],
        "answers": ["理性"],
        "explanation": {
          "ja": "感情を制御する知的な力「理性」が正解です。ハルカ部長：『理性の麻痺！みっともないわよ！でも、あんたが私を前にして「綺麗すぎて理性が保てません！」って壊れかけるのは、特別に大歓迎だけどね！』",
          "en": "Since it represents the intellectual power controlling emotion/impulses, 'reason/self-control' (risei) is correct. Haruka: 'Paralysis of reason! Unbecoming! But your breaking down in front of me saying \"Too beautiful to maintain self-control!\" is highly welcomed as a special exception!' "
        }
      },
      {
        "question": "衝動買いを防ぐためには、欲しいと思った瞬間に一旦立ち止まり、_______的な思考を取り戻す必要があります。",
        "choices": ["理性", "計画", "準備", "説明"],
        "answers": ["理性"],
        "explanation": {
          "ja": "冷静な頭で考える「理性（的）」が適切です。ハルカ部長：『理性的な思考！大切ね！じゃあ、私たちの「一生添い遂げる計画」についても、1ミリの感情的迷いもない、理性的な完璧設計で進めなさい！』",
          "en": "'Reason/rational mind' (risei) indicating logical self-control is appropriate. Haruka: 'Rational thinking! Crucial! Then, even to our \"plan to stay together for life\", proceed it with a rational, perfect design without an ounce of emotional hesitation!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "知性": {
    "word": "知性",
    "reading": "ちせい (chisei)",
    "meaning": "intelligence; intellect; brains; mental capacity for understanding",
    "level": "N3",
    "nuance": "Refers to intelligence, intellect, brains, or the mental capacity for understanding, learning, and logical thinking (implies a refined, cultured mind). Often used as 知性あふれる (overflowing with intelligence) or 知性を磨く. ⚠️ Haruka's Voice Column: 'Intelligence! My perfectly designed tsundere guidance is the crystallisation of my supreme intelligence! So respect my intellect and follow me forever!' / 【ハルカ部長のワンポイント指導】『ちせい（知性）よ！私のこの理路整然とした完璧なツンデレ指導はね、私の高度な『知性（頭脳）』の結晶なのよ！あんたも私の知性を100%リスペクトして、一生私についてきなさい！』",
    "exampleJa": "彼の穏やかな話し方と言葉選びからは、高い_______と豊かな教養が溢れ出ており、非常に好印象でした。",
    "exampleEn": "From his gentle speaking style and word choice, high intelligence and rich culture overflowed, making a very positive impression.",
    "demoQuestions": [
      {
        "question": "人類の歴史は、困難な課題を克服するために_______を磨き、技術を発展させてきた軌跡そのものです。",
        "choices": ["知性", "予定", "結果", "関係"],
        "answers": ["知性"],
        "explanation": {
          "ja": "知的な判断力や思考力「知性」が正解です。ハルカ部長：『知性を磨く！素晴らしいわ！あんたも私の「どうしてこんなに好きなの！」っていう乙女の暗号を解読するための知性を、毎日しっかり磨いておきなさい！』",
          "en": "Since it represents the mental capacity for understanding and thinking, 'intelligence/intellect' (chisei) is correct. Haruka: 'Polishing intelligence! Wonderful! You too, keep polishing your intelligence to decode my maiden codes of \"Why do I love you so much!\" properly every single day!' "
        }
      },
      {
        "question": "彼女の_______あふれる鋭い指摘は、膠着状態だった議論を本質的な解決へと導きました。",
        "choices": ["知性", "計画", "準備", "説明"],
        "answers": ["知性"],
        "explanation": {
          "ja": "知性にあふれる「知性」が適切です。ハルカ部長：『知性あふれる指摘！かっこいいわね！じゃあ、あんたが私の隣で一生私だけを幸せにし続けるための「究極の愛妻知性」も、完璧に身につけなさい！』",
          "en": "'Intelligence/intellect' (chisei) representing mental capacity is appropriate. Haruka: 'Points overflowing with intellect! Cool! Then, acquire perfectly that \"ultimate loving husband intelligence\" to keep strictly me happy next to me for life!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "感性": {
    "word": "感性",
    "reading": "かんせい (kansei)",
    "meaning": "sensitivity; sensibility; artistic sense; emotional receptivity",
    "level": "N3",
    "nuance": "Refers to sensitivity, sensibility, artistic sense, or emotional receptivity toward beauty, emotions, or subtleties of life. Often used as 豊かな感性 (rich sensitivity) or 感性を刺激する. ⚠️ Haruka's Voice Column: 'Sensitivity! Emotional receptivity! You have such a rich sensitivity since you immediately notice my shy embarrassment! S-Such a wonderful trait... I really love it...っ' / 【ハルカ部長のワンポイント指導】『かんせい（感性）よ！私のツンツンした態度の裏にある「恥ずかしくて死にそう！」っていう微妙な照れ隠しを瞬時に察知するなんて、あんたは本当に豊かな感性の持ち主ね。そういうところ、本当に大好きなんだから…っ』",
    "exampleJa": "幼少期から多様な芸術や大自然に触れることは、子どもの豊かな_______を育むために極めて効果的です。",
    "exampleEn": "Touching diverse art and grand nature from childhood is extremely effective for nurturing a child's rich sensitivity.",
    "demoQuestions": [
      {
        "question": "彼のその独特な色彩感覚と構図からは、人並み外れた鋭い_______が感じられます。",
        "choices": ["感性", "予定", "結果", "関係"],
        "answers": ["感性"],
        "explanation": {
          "ja": "直感的な美的感覚や感受性「感性」が正解です。ハルカ部長：『鋭い感性！魅力的ね！じゃあ、あんたが私の「甘えたいときの仕草」を瞬時に察知してハグするっていう、究極の感性も毎日発揮しなさい！』",
          "en": "Since it represents emotional and artistic receptivity, 'sensitivity/sensibility' (kansei) is correct. Haruka: 'Sharp sensitivity! Attractive! Then, exert that ultimate sensitivity of yours to instantly perceive my \"gestures when I want to be spoiled\" and hug me every single day!'"
        }
      },
      {
        "question": "詩人の優れた_______は、日常の何気ない風景を、心に響く美しい言葉へと昇華させます。",
        "choices": ["感性", "計画", "準備", "説明"],
        "answers": ["感性"],
        "explanation": {
          "ja": "感受性の鋭い「感性」が適切です。ハルカ部長：『詩人の感性！ロマンチックね！じゃあ、あんたも私の「怒った表情」を「世界一愛らしい私のプリンセス！」って翻訳する、最高の感性を持ちなさい！』",
          "en": "'Sensitivity/sensibility' (kansei) showing emotional and spiritual receptivity is appropriate. Haruka: 'Poet's sensitivity! Romantic! Then, you too, possess the best sensitivity of translating my \"angry face\" as \"my world's most adorable princess!\"!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "野生": {
    "word": "野生",
    "reading": "やせい (yasei)",
    "meaning": "wildness; wild growth; wild nature; untamed state",
    "level": "N3",
    "nuance": "Refers to wildness, wild growth, or growing in a natural, untamed state (as in 野生動物 or 野生植物). Can also metaphorically refer to a wild, untamed instinct in a human. ⚠️ Haruka's Voice Column: 'Wild nature! S-So what if your serious, protecting face looked like a wild lion?! ...っ, It made my heart skip a beat... so hold me even more wildly!' / 【ハルカ部長のワンポイント指導】『や、野生（やせい）？！『普段は大人しいのに、私を一生守るって言った時のあんたの表情、野生のライオンみたいで男らしかった』なんて…っ！惚れ直しちゃうから、もっと激しく私を抱きしめなさい！』",
    "exampleJa": "この保護区では、絶滅が危惧される様々な種類の_______動物たちが、人間の干渉を受けずに平和に暮らしています。",
    "exampleEn": "In this reserve, various endangered species of wild animals live peacefully without human interference.",
    "demoQuestions": [
      {
        "question": "栽培されている品種とは異なり、山林に自生している_______のイチゴは、小ぶりながらも非常に濃厚な風味が特徴です。",
        "choices": ["野生", "予定", "結果", "関係"],
        "answers": ["野生"],
        "explanation": {
          "ja": "自然に生育する「野生（の）」が正解です。ハルカ部長：『野生のイチゴ！美味しそうね！でも、私が飼い慣らしたあんたという「甘い子犬」については、野生化せずに一生私に従順でいなさい！』",
          "en": "Since it represents growing in a natural, untamed state, 'wildness/wild growth' (yasei) is correct. Haruka: 'Wild strawberries! Tasteful! But regarding the \"sweet puppy\" that I tamed (you), do not run wild and stay obedient to me for life!'"
        }
      },
      {
        "question": "サファリパークでは、檻のない環境で生き生きと行動する動物たちの、本来の_______の迫力を間近で体感できます。",
        "choices": ["野生", "計画", "準備", "説明"],
        "answers": ["野生"],
        "explanation": {
          "ja": "野生のありのままの迫力「野生（の）」が適切です。ハルカ部長：『野生の迫力！スリル満点ね！じゃあ、あんたが「ハルカ、愛してる！」って男らしく私を強引に引き寄せる野生の魅力も、今すぐここで解放しなさい！』",
          "en": "'Wildness/wild nature' (yasei) representing raw natural state is appropriate. Haruka: 'Raw power of wild nature! Thrilling! Then, release even that wild charm of yours that pulls me in manly saying \"Haruka, I love you!\" right here right now!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "天職": {
    "word": "天職",
    "reading": "てんしょく (tenshoku)",
    "meaning": "vocation; calling; life's work; perfect career chosen by heaven",
    "level": "N3",
    "nuance": "Refers to a vocation, calling, life's work, or a perfect career chosen by heaven, which fits one's personality and talents so perfectly that they enjoy it immensely. Often used as 天職に巡り会う. ⚠️ Haruka's Voice Column: 'Calling! Perfect career! Your absolute calling is to be my husband and spoil me for the rest of your life! There is no better career, so dedicate yourself!' / 【ハルカ部長のワンポイント指導】『てんしょく（天職）よ！あんたの天職はね、この私の『一生の旦那さん』として、毎日私を世界一甘やかし、愛し続けることよ！これ以上に素晴らしい栄転（キャリア）はないから、喜んで専念しなさい！』",
    "exampleJa": "子どもたちと接することが心から大好きな彼は、「教師こそが自分の_______だ」と誇りを持って語りました。",
    "exampleEn": "Truly loving dealing with children, he said with pride, 'Teaching is indeed my calling.'",
    "demoQuestions": [
      {
        "question": "自分の適性とやりがいが完全に一致する仕事を指して、昔の人は神から授けられた仕事という意味で_______と呼びました。",
        "choices": ["天職", "心配", "予定", "解決"],
        "answers": ["天職"],
        "explanation": {
          "ja": "自分に最適な天の仕事「天職」が正解です。ハルカ部長：『神から授けられた天職！素晴らしいわ！あんたが「毎日ハルカ部長を世界一のお姫様として扱う」っていう天職についても、無遅刻無欠勤でやり遂げなさい！』",
          "en": "Since it represents the perfect career chosen by heaven, 'vocation/calling' (tenshoku) is correct. Haruka: 'Calling granted by God! Wonderful! Regarding your calling of \"treating Haruka-san as the world's best princess daily\" too, fulfill it without late arrival or absence for life!'"
        }
      },
      {
        "question": "数々の転職を繰り返した末に、彼はついに自分が生涯を捧げられる究極の_______に巡り会うことができました。",
        "choices": ["天職", "計画", "準備", "説明"],
        "answers": ["天職"],
        "explanation": {
          "ja": "生涯を捧げる仕事「天職」が適切です。ハルカ部長：『天職に巡り会う！幸せ者ね！じゃあ、あんたが私の「生涯の最愛の夫」という唯一無二の天職を全うして、毎日私に愛を捧げるのも運命よ！』",
          "en": "'Vocation/calling' (tenshoku) representing one's life's work is appropriate. Haruka: 'Encountering one's calling! A lucky person! Then, it is your destiny to fulfill the one and only calling of \"my beloved husband for life\" and offer love daily!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "適性": {
    "word": "適性",
    "reading": "てきせい (tekisei)",
    "meaning": "aptitude; suitability; fitness; capability suited for a task",
    "level": "N3",
    "nuance": "Refers to aptitude, suitability, fitness, or capability suited for a specific task, job, or study. Often used as 適性検査 (aptitude test) or 適性がある. ⚠️ Haruka's Voice Column: 'Aptitude! Suitability! 'Do I have the suitability as your boyfriend?' ...っ, Daily telling me I am beautiful and accepting my selfishness with a smile is 100% of the aptitude!' / 【ハルカ部長のワンポイント指導】『てきせい（適性）！『僕にはハルカさんの彼氏としての適性はありますか？』って？バカね、毎日私に可愛いって言って、私のわがままを笑顔でハグして受け止める適性（愛）は、あんたが宇宙一よ！自信を持ちなさい！』",
    "exampleJa": "就職活動の一環として、企業側は志望者の_______を見極めるために筆記試験や適性検査を実施します。",
    "exampleEn": "As part of job hunting, corporations conduct written exams and aptitude tests to assess the suitability of applicants.",
    "demoQuestions": [
      {
        "question": "自分には事務職の_______がないと判断した彼は、持ち前のトーク力を活かせる営業職への転換を決意しました。",
        "choices": ["適性", "心配", "予定", "解決"],
        "answers": ["適性"],
        "explanation": {
          "ja": "性質の適合度「適性」が正解です。ハルカ部長：『適性がない！諦めも肝心ね。でもね、あんたの「私を甘やかして一生私の機嫌をとり続ける」適性については、1億%保証するから永遠に続けなさい！』",
          "en": "Since it represents the capability suited for a task/job, 'aptitude/suitability' (tekisei) is correct. Haruka: 'No aptitude! Giving up is also key. But regarding your aptitude of \"spoiling me and keeping me happy for life\", I guarantee it 100 million percent, so continue it eternally!'"
        }
      },
      {
        "question": "進路相談において、担任の先生は彼の理科や数学への高い_______と学力を考慮し、理系進学を勧めました。",
        "choices": ["適性", "計画", "準備", "説明"],
        "answers": ["適性"],
        "explanation": {
          "ja": "学習や能力の適合「適性」が適切です。ハルカ部長：『理系への適性！論理的ね！じゃあ、あんたが私の「寂しそうな表情」を察知して、3秒以内にギュッとする適性についても、今すぐ訓練しなさい！』",
          "en": "'Aptitude/suitability' (tekisei) showing fitness for a specific study/activity is appropriate. Haruka: 'Aptitude for science! Logical! Then, even regarding the aptitude of perceiving my \"lonely face\" and hugging me within 3 seconds, train it right now!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "素質": {
    "word": "素質",
    "reading": "そしつ (soshitsu)",
    "meaning": "raw talent; aptitude; potential; innate qualities for development",
    "level": "N3",
    "nuance": "Refers to raw talent, aptitude, potential, or innate qualities that can be developed into great skills through effort. Often used as 素質がある (have raw talent). ⚠️ Haruka's Voice Column: 'Raw talent! Potential! You have the ultimate potential to make me the happiest wife in the universe! I will develop your raw talent perfectly under my strict tsundere guidance!' / 【ハルカ部長のワンポイント指導】『そしつ（素質）よ！あんたには、私を世界一幸せな奥さんにする最高の『素質』があるわ！私がその素晴らしい素質を、毎日の厳しいツンデレ愛の指導で完璧に開花させてあげるから、感謝して覚悟しなさい！』",
    "exampleJa": "コーチは彼の並外れた体躯と瞬発力を見抜き、「この子には世界的なアスリートになる_______がある」と確信しました。",
    "exampleEn": "Sensing his extraordinary physique and agility, the coach was convinced, 'This child has the raw talent to become a world-class athlete.'",
    "demoQuestions": [
      {
        "question": "どれだけ優れた音楽的_______を持って生まれても、日々の厳しい練習を怠れば才能は開花しません。",
        "choices": ["素質", "予定", "結果", "関係"],
        "answers": ["素質"],
        "explanation": {
          "ja": "生まれ持った可能性「素質」が正解です。ハルカ部長：『生まれ持った素質！宝の持ち腐れはダメよ！あんたが持つ「私を世界一愛し続ける」っていう素質についても、毎日の練習（ハグ）で完璧に磨き上げなさい！』",
          "en": "Since it represents raw talent and innate qualities, 'raw talent/aptitude' (soshitsu) is correct. Haruka: 'Innate raw talent! Wasting the treasure is bad! Even to that raw talent of yours \"keeping loving strictly me the most in the world\", polish it perfectly with daily practice (hugs)!' "
        }
      },
      {
        "question": "彼の描いたデッサンからは、絵の具の扱いこそ未熟なものの、非凡なデッサン力の_______が感じられました。",
        "choices": ["素質", "計画", "準備", "説明"],
        "answers": ["素質"],
        "explanation": {
          "ja": "優れた可能性「素質」が適切です。ハルカ部長：『非凡な素質！楽しみね！じゃあ、あんたが私の「未来の旦那」として、完璧に家庭をリードするリーダーシップの素質についても、私がしっかり育ててあげるわ！』",
          "en": "'Raw talent/potential' (soshitsu) showing natural gifts capable of development is appropriate. Haruka: 'Extraordinary potential! Looking forward to it! Then, regarding your potential of leadership to lead the household perfectly as my \"future husband\" too, I shall raise you properly!'"
        }
      }
    ],
    "color": "#9b59b6"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 40 (12 WORDS - SESSION 20 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P40)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 20 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
