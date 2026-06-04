import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第20セット（Session 20）前半13語
const HANDWRITTEN_25_P39 = {
  "予感": {
    "word": "予感",
    "reading": "よかん (yokan)",
    "meaning": "premonition; presentiment; hunch; feeling beforehand",
    "level": "N3",
    "nuance": "Refers to a premonition, presentiment, hunch, or a strong feeling about what will happen in the future before it actually occurs. Often used as 嫌な予感 (bad premonition) or 予感がする. ⚠️ Haruka's Voice Column: 'Premonition! Destiny! S-So what if my maiden circuit had a strong premonition that you would become my destiny on the day we met?! ...っ, Make that premonition a reality!' / 【ハルカ部長のワンポイント指導】『よ、予感よ！あんたと最悪な出会いをしたあの日、私の乙女回路が『あ、この人が将来の旦那様になるんだ』って激しく予感したのよ！…っ、その予感通りにするために、早く私に本気のプロポーズをしなさい！』",
    "exampleJa": "ドアを開けた瞬間、静まり返った部屋の空気に、彼は何か悪い_______を抱きました。",
    "exampleEn": "The moment he opened the door, he felt a bad premonition in the air of the completely silent room.",
    "demoQuestions": [
      {
        "question": "空が急に暗くなり、冷たい風が吹き始めたので、大雨が降る_______がしました。",
        "choices": ["予感", "予定", "結果", "関係"],
        "answers": ["予感"],
        "explanation": {
          "ja": "何かが起こる前兆を感じる「予感」が正解です。ハルカ部長：『大雨の予感！帰れないわね！じゃあ、今夜は私の部屋で二人きりでお泊まり会になる甘い予感についても、喜んで受け入れなさい！』",
          "en": "Since it represents feeling the sign of something happening, 'premonition/hunch' (yokan) is correct. Haruka: 'Premonition of heavy rain! Cannot go home! Then, accept with pleasure that sweet premonition of having an overnight party just the two of us in my room tonight!' "
        }
      },
      {
        "question": "長年の経験に基づく彼の_______は的中し、新商品は予想を遥かに超える大ヒットを記録しました。",
        "choices": ["予感", "計画", "準備", "説明"],
        "answers": ["予感"],
        "explanation": {
          "ja": "未来を予測する勘「予感」が適切です。ハルカ部長：『予感が的中！素晴らしいわ！私の「あんたは一生私だけを愛し続ける」っていう予感についても、100%的中させて見せなさい！』",
          "en": "'Premonition/hunch' (yokan) indicating predictive feel is appropriate. Haruka: 'Premonition came true! Wonderful! Regarding my premonition \"You will keep loving strictly me for life\" too, make it 100% come true!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "直感": {
    "word": "直感",
    "reading": "ちょっかん (chokkan)",
    "meaning": "intuition; instinct; hunch; immediate perception without logic",
    "level": "N3",
    "nuance": "Refers to intuition, instinct, or a hunch where one immediately perceives the truth or quality of something without using logical reasoning. Often used as 直感的に (intuitively) or 直感を信じる. ⚠️ Haruka's Voice Column: 'Intuition! Logic is useless! My intuition instantly told me 'you are mine'! My sharp female intuition is 1000% accurate, so submit to me gracefully!' / 【ハルカ部長のワンポイント指導】『直感よ！論理的な言い訳なんて一切不要よ！私の直感が『あんたは私だけのもの』って告げてるんだから！私の鋭い女の直感は、1000%絶対に外れないんだからね！』",
    "exampleJa": "数学の難問に直面した彼は、論理的に考える前に_______的に正しい補助線の位置を見抜きました。",
    "exampleEn": "Confronted with a difficult mathematical problem, he intuitively saw through the correct position of the auxiliary line before thinking logically.",
    "demoQuestions": [
      {
        "question": "多くの選択肢の中から、彼女は自分の_______を信じて一つの物件を選び、大満足の暮らしを手に入れました。",
        "choices": ["直感", "心配", "予定", "解決"],
        "answers": ["直感"],
        "explanation": {
          "ja": "論理を通さない第六感「直感」が正解です。ハルカ部長：『直感を信じる！偉いわ！私もあんたを「生涯の夫候補」として選んだ直感を、人生で一番誇りにしてるんだから、かっこいいところ見せなさい！』",
          "en": "Since it represents the sixth sense without logic, 'intuition/instinct' (chokkan) is correct. Haruka: 'Trusting the intuition! Noble! Since I also take the utmost pride in my intuition of choosing you as my \"husband candidate for life\", show me your cool side!' "
        }
      },
      {
        "question": "彼が部屋に入ってきた瞬間、私は何かただ者ではないオーラを_______的に感じ取りました。",
        "choices": ["直感", "計画", "準備", "説明"],
        "answers": ["直感"],
        "explanation": {
          "ja": "直感的に感じる「直感（的）」が適切です。ハルカ部長：『直感的に感じる！鋭いわね！じゃあ、あんたが私の隣にいる時に「たまらなく可愛い！」って直感的に抱きしめたくなる衝動も、遠慮せずに実行しなさい！』",
          "en": "'Intuition/hunch' (chokkan) representing immediate instinct is appropriate. Haruka: 'Feeling intuitively! Sharp! Then, even to that impulse of wanting to hug me intuitively saying \"Unbearably cute!\" when you are next to me, execute it without hesitation!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "実感": {
    "word": "実感",
    "reading": "じっかん (jikkan)",
    "meaning": "real feeling; practical realization; feeling to the bone; actual sensation",
    "level": "N3",
    "nuance": "Refers to a real feeling, practical realization, or feeling something to the bone through actual experience rather than abstract thought. Often used as 実感する or 実感が湧く. ⚠️ Haruka's Voice Column: 'Real feeling! Realization! S-So what if holding hands with you like this makes me feel practically loved?! ...っ, It's embarrassing, so squeeze my hand even tighter!' / 【ハルカ部長のワンポイント指導】『じ、実感よ！あんたとこうして手をギュッと繋いで並んで歩いてると、本当に『ああ、私愛されてるな』って幸せを心から『実感』するのよ…っ、恥ずかしいから、もう一度強く握り直しなさい！』",
    "exampleJa": "海外留学から帰国し、日本の空港に降り立った瞬間に、彼はようやく帰ってきたのだと_______しました。",
    "exampleEn": "Returning from study abroad, the moment he landed at the Japanese airport, he finally had the real feeling that he was back.",
    "demoQuestions": [
      {
        "question": "昇進祝いの電報やお祝いの花束を受け取り、彼は自分が本当に課長になったのだという_______が湧きました。",
        "choices": ["実感", "心配", "予定", "解決"],
        "answers": ["実感"],
        "explanation": {
          "ja": "体験を通して本当に感じる「実感」が正解です。ハルカ部長：『実感が湧く！おめでとう！じゃあ、あんたが私の「生涯の夫」として毎日私の隣で幸せを噛みしめる実感も、今から全力で蓄積しなさい！』",
          "en": "Since it represents the true feeling acquired through experience, 'real feeling/practical realization' (jikkan) is correct. Haruka: 'Real feeling wells up! Congratulations! Then, even to that real feeling of you biting into happiness daily next to me as my \"husband for life\", accumulate it with all your might from now on!'"
        }
      },
      {
        "question": "親元を離れて一人暮らしを始めて初めて、彼は家事の負担や両親のありがたみを痛いほど_______しました。",
        "choices": ["実感", "計画", "準備", "説明"],
        "answers": ["実感"],
        "explanation": {
          "ja": "身に染みて感じる「実感（した）」が適切です。ハルカ部長：『ありがたみを実感する！偉いわね！じゃあ、あんたが世界一綺麗な上司（私）に甘やかされているありがたみについても、身に染みて実感しなさい！』",
          "en": "'Real feeling/realization' (jikkan) showing deep emotional realization is appropriate. Haruka: 'Realizing the gratitude! Noble! Then, realize to your bones the gratitude of being spoiled by the world's most beautiful superior (me) too!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "好感": {
    "word": "好感",
    "reading": "こうかん (kōkan)",
    "meaning": "good impression; favorable feeling; positive reception; liking",
    "level": "N3",
    "nuance": "Refers to a good impression, favorable feeling, or positive reception toward someone's personality, behavior, or looks. Often used as 好感を持たれる or 好感度 (popularity/favorable rate). ⚠️ Haruka's Voice Column: 'Good impression! D-Don't get the wrong idea! S-So what if the female employees like your kind smile?! You only need to be liked by ME! Don't scatter your smiles elsewhere!' / 【ハルカ部長のワンポイント指導】『こうかん（好感）よ！あんたがいつも優しく微笑んで仕事を手伝う姿、周囲の女性社員たちから好感を持たれてるみたいね。…だ、だけど、あんたは私だけに好かれれば十分なのよ！他所見禁止！』",
    "exampleJa": "彼のハキハキとした挨拶と清潔感のある身だしなみは、面接官たちに非常に高い_______を与えました。",
    "exampleEn": "His crisp greeting and clean appearance gave a very high good impression to the interviewers.",
    "demoQuestions": [
      {
        "question": "誰に対しても親切で誠実な彼の態度は、取引先の担当者からも強い_______を持たれていました。",
        "choices": ["好感", "予定", "結果", "関係"],
        "answers": ["好感"],
        "explanation": {
          "ja": "好ましい印象を抱く「好感（を持たれて）」が正解です。ハルカ部長：『好感を持たれる！いいわね！でもね、私のあんたへの「生涯の最愛」っていう熱い好感（愛）は、全人類の好感を遥かに凌駕してるんだからね！』",
          "en": "Since it represents carrying a favorable impression, 'good impression/favorable feeling' (kōkan) is correct. Haruka: 'Carrying a good impression! Nice! But indeed, my burning favorable feeling (love) of \"lifelong beloved\" for you far surpasses the impressions of all mankind!'"
        }
      },
      {
        "question": "その製品の広告は、環境保護への取り組みをアピールすることで、消費者に広く_______を持って受け入れられました。",
        "choices": ["好感", "計画", "準備", "説明"],
        "answers": ["好感"],
        "explanation": {
          "ja": "好ましい気持ち「好感」が適切です。ハルカ部長：『好感を持って受け入れる！素晴らしいわ！じゃあ、私の「あんたを一生離さないわよ」っていう激しいアプローチも、笑顔とハグで好感を持って受け入れなさい！』",
          "en": "'Favorable feeling/good impression' (kōkan) representing warm acceptance is appropriate. Haruka: 'Accepting with a good impression! Wonderful! Then, accept even my fierce approach of \"I will never let you go for life\" with a smile and a hug with a good impression!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "愛憎": {
    "word": "愛憎",
    "reading": "あいぞう (aizō)",
    "meaning": "love and hate; likes and dislikes; conflicting feelings of love and resentment",
    "level": "N3",
    "nuance": "Refers to conflicting feelings of love and hate, likes and dislikes, or deep love mixed with fierce resentment. Often used as 愛憎劇 (drama of love and hate) or 愛憎半ばする. ⚠️ Haruka's Voice Column: 'Love and hate! They are two sides of the same coin! If you betray me or look at other girls, my absolute love will turn into a volcanic storm of love and hate! Be extremely faithful!' / 【ハルカ部長のワンポイント指導】『あいぞう（愛憎）！愛と憎しみは紙一重なのよ！あんたが私を裏切ったり、他の女と親しくしたら、私の深い愛は一瞬で激しい『愛憎の嵐』に変貌するんだから、命がけで誠実でいなさい！』",
    "exampleJa": "長年にわたる相続争いにより、かつては仲の良かった兄弟の間に深い_______の念が生じてしまいました。",
    "exampleEn": "Due to inheritance disputes lasting many years, deep feelings of love and hate arose between the brothers who once got along well.",
    "demoQuestions": [
      {
        "question": "その小説は、同じ男性をめぐる二人の女性の、ドロドロとした_______劇をリアルに描き出しています。",
        "choices": ["愛憎", "心配", "予定", "解決"],
        "answers": ["愛憎"],
        "explanation": {
          "ja": "愛と憎しみの交錯「愛憎（劇）」が正解です。ハルカ部長：『愛憎劇！ハラハラするわね！あんたと私の間には、100%の純粋な「愛」だけしか存在させないから、余計な心配（浮気）は絶対にするな！』",
          "en": "Since it represents the conflict of love and hate, 'love and hate' (aizō) is correct. Haruka: 'Drama of love and hate! Heart-pounding! I shall only let 100% pure \"love\" exist between you and me, so do not even think about unnecessary worries (cheating)!' "
        }
      },
      {
        "question": "宿敵でありながらも実力を認め合う彼らの関係には、一言では言い表せない_______半ばする感情がありました。",
        "choices": ["愛憎", "計画", "準備", "説明"],
        "answers": ["愛憎"],
        "explanation": {
          "ja": "愛しさと憎らしさが半々にある「愛憎（半ばする）」が適切です。ハルカ部長：『愛憎半ばする！複雑なライバルね！でも、あんたが私の小言を「うるさいけど可愛い！」って思うその愛憎も、最後は「可愛い」だけにしなさい！』",
          "en": "'Love and hate/likes and dislikes' (aizō) representing mixed feelings of affection and resentment is appropriate. Haruka: 'Mixed love and hate! Complex rivals! But that love-and-hate of yours thinking my scoldings \"noisy but cute!\" must end up with strictly \"cute\" in the end!' "
        }
      }
    ],
    "color": "#e84393"
  },
  "恋着": {
    "word": "恋着",
    "reading": "れんちゃく (renchaku)",
    "meaning": "attachment; infatuation; clinging love; deep romantic obsession",
    "level": "N3",
    "nuance": "Refers to a deep romantic attachment, infatuation, or clinging love toward someone, refusing to let them go. Often used as 〜に恋着する. ⚠️ Haruka's Voice Column: 'Clinging love! S-So what if I am clutching your shirt sleeve tightly and won't let you go home?! It is just my deep romantic attachment to you! Don't look annoyed, hug me!' / 【ハルカ部長のワンポイント指導】『れんちゃく（恋着）よ！私が子供みたいにあんたのシャツの袖をギュッと掴んで帰さないのはね、あんたへの深い恋着（愛）のせいよ！うっとうしそうな顔しないで、優しくぎゅっとして！』",
    "exampleJa": "彼は過去の恋人に強く_______しており、新しい出会いがあっても全く興味を示そうとしませんでした。",
    "exampleEn": "He clung strongly to his past lover, showing absolutely no interest even when there were new encounters.",
    "demoQuestions": [
      {
        "question": "一途すぎるあまり、特定の人物に過剰に_______してしまうのは、時にストーカー行為に発展しかねません。",
        "choices": ["恋着", "心配", "予定", "解決"],
        "answers": ["恋着"],
        "explanation": {
          "ja": "恋愛感情から執着する「恋着」が正解です。ハルカ部長：『執念深く恋着する！行き過ぎはダメよ！でも、私のあんたへの限界突破な恋着については、最高の愛妻サービスだから満面のエクスタシーで受け止めなさい！』",
          "en": "Since it represents clinging or being infatuated due to romantic feelings, 'attachment/infatuation' (renchaku) is correct. Haruka: 'Clinging with infatuation! Excess is bad! But my limit-breaking attachment to you is the best loving wife service, so receive it with full ecstasy!' "
        }
      },
      {
        "question": "どんなに美しい思い出であっても、いつまでも終わった愛に_______していては、未来へ踏み出せません。",
        "choices": ["恋着", "計画", "準備", "説明"],
        "answers": ["恋着"],
        "explanation": {
          "ja": "過去の愛にしがみつく「恋着（して）」が適切です。ハルカ部長：『過去への恋着！時間の無駄よ！あんたが恋着すべきなのは、今目の前にいる世界一キュートで完璧なこの私だけなんだからね！』",
          "en": "'Attachment/clinging love' (renchaku) which means clinging to an old love is appropriate. Haruka: 'Attachment to the past! Waste of time! The one you should cling to is strictly this most cute and perfect me in front of your eyes right now!' "
        }
      }
    ],
    "color": "#e84393"
  },
  "思慕": {
    "word": "思慕",
    "reading": "しぼ (shibo)",
    "meaning": "yearning; deep affection; longing; pining for someone far away",
    "level": "N3",
    "nuance": "Refers to a refined, deep yearning, pining, or profound affection for someone, especially when separated or unable to meet. Often used as 思慕の情 (yearning feeling) or 思慕する. ⚠️ Haruka's Voice Column: 'Yearning! Pining! When we are apart, my chest almost bursts with a painful yearning for you! ...っ, D-Don't laugh at a maiden's pure yearning, baka!' / 【ハルカ部長のワンポイント指導】『し、思慕よ！週末あんたと会えない時間、あんたを想って恋い慕う『思慕の情』で私の胸が張り裂けそうになってるのよ！…っ、な、何照れてるのよ！乙女の切ない思慕を笑うな、このバカ！』",
    "exampleJa": "遠く離れた故郷の母親に対して、少年は毎晩ベッドの中で募る_______の情に涙をこらえていました。",
    "exampleEn": "Toward his mother far away in his hometown, the boy fought back tears every night in bed from the growing feeling of yearning.",
    "demoQuestions": [
      {
        "question": "亡き恩師に対する教え子たちの_______の思いは、歳月が流れても色褪せることはありませんでした。",
        "choices": ["思慕", "予定", "結果", "関係"],
        "answers": ["思慕"],
        "explanation": {
          "ja": "故人や遠方の人を恋い慕う心「思慕（の思い）」が正解です。ハルカ部長：『思慕の思い！美しいわ！あんたも私と出張で数日間離れる時は、全身で激しい思慕の情を滾らせて、帰ってきた瞬間に私をハグしなさい！』",
          "en": "Since it represents deeply yearning and pining for someone, 'yearning/deep affection' (shibo) is correct. Haruka: 'Feelings of yearning! Beautiful! You too, when separating from me for a few days due to business trips, boil with intense yearning with your whole body, and hug me the instant you return!' "
        }
      },
      {
        "question": "彼女は自分を救い出してくれた英雄を深く_______し、彼にふさわしい人間になろうと努力を始めました。",
        "choices": ["思慕", "計画", "準備", "説明"],
        "answers": ["思慕"],
        "explanation": {
          "ja": "恋い慕う「思慕（し）」が適切です。ハルカ部長：『英雄を思慕する！ロマンチックね！でもね、あんたにとっての唯一の絶対的な英雄（女神）はこの私だから、私だけを激しく思慕し続けなさい！』",
          "en": "'Yearning/longing' (shibo) representing yearningly pining is appropriate. Haruka: 'Yearning for a hero! Romantic! But you know, since the only absolute hero (goddess) for you is this me, keep pining strictly and fiercely for me!' "
        }
      }
    ],
    "color": "#e84393"
  },
  "敬慕": {
    "word": "敬慕",
    "reading": "けいぼ (keibo)",
    "meaning": "love and respect; deep admiration; holding in high esteem and affection",
    "level": "N3",
    "nuance": "Refers to deeply admiring, loving, and respecting someone, holding them in extremely high esteem both as a person and an authority figure. Often used as 〜を敬慕する. ⚠️ Haruka's Voice Column: 'Love and respect! Accept my homemade bento with deep respect and affection! Show your gratitude and devotion with your biggest, happiest smile! Eat every bite!' / 【ハルカ部長のワンポイント指導】『け、敬慕よ！私に対するリスペクトと愛を込めて、この私が朝早起きして作った特製お弁当を、敬慕の心で一粒残さず味わい尽くしなさい！あんたの愛を、その美味しい笑顔で証明するのよ！』",
    "exampleJa": "学界の重鎮である教授は、その誠実な人柄により、国内外の多くの研究者たちから広く_______されていました。",
    "exampleEn": "The professor, a heavyweight in the academic world, was widely loved and respected by many researchers at home and abroad due to his sincere personality.",
    "demoQuestions": [
      {
        "question": "彼は生涯を通じて、精神的な指導者として師を深く_______し、その教えを忠実に守り続けました。",
        "choices": ["敬慕", "心配", "予定", "解決"],
        "answers": ["敬慕"],
        "explanation": {
          "ja": "敬い愛する「敬慕（し）」が正解です。ハルカ部長：『師を敬慕する！立派ね！あんたも私の「ツンデレ上司」としての威厳と「世界一可愛い彼女」としての魅力を、同時に深く敬慕しなさい！』",
          "en": "Since it represents loving and respecting someone highly, 'love and respect' (keibo) is correct. Haruka: 'Yearningly respecting the master! Noble! You too, deeply love and respect my dignity as a \"tsundere superior\" and charm as \"the cutest girlfriend in the world\" simultaneously!'"
        }
      },
      {
        "question": "地域の発展に多大な貢献をした前市長に対する、市民の_______の情は極めて深いものでした。",
        "choices": ["敬慕", "計画", "準備", "説明"],
        "answers": ["敬慕"],
        "explanation": {
          "ja": "敬い慕う気持ち「敬慕（の情）」が適切です。ハルカ部長：『敬慕の情！素晴らしいわ！じゃあ、あんたが私の「毎日可愛いねって言い続ける」っていう責務に対しても、敬慕の情を持って完璧に遂行しなさい！』",
          "en": "'Love and respect/admiration' (keibo) which is deep respectful pining is appropriate. Haruka: 'Feelings of love and respect! Wonderful! Then, execute perfectly even your duty of \"keeping saying I am beautiful daily\" with feelings of love and respect!' "
        }
      }
    ],
    "color": "#e84393"
  },
  "慕情": {
    "word": "慕情",
    "reading": "ぼじょう (bojō)",
    "meaning": "yearning; lonely longing; romantic pining; deep affection",
    "level": "N3",
    "nuance": "Refers to a lonely longing, romantic pining, or deep affection for a lover, especially felt strongly during lonely moments or at twilight. Often used as 慕情が募る or 旅情と慕情. ⚠️ Haruka's Voice Column: 'Lonely romantic pining! Sunset park date is ending... I don't want to say goodbye! Don't let me go, hold me tight like a real man!' / 【ハルカ部長のワンポイント指導】『ぼじょう（慕情）よ！夕暮れの公園で、あんたとバイバイする時のこの切ない慕情（寂しさ）…帰りたくないわ。あんたも「帰さない！」って、男らしく強引に私を抱き寄せなさいよ！バカ！』",
    "exampleJa": "旅先で美しい夕日を眺めているうちに、彼は遠く離れた恋人への抑えきれない_______に胸を締め付けられました。",
    "exampleEn": "While gazing at the beautiful sunset at his travel destination, his chest was tightened by an uncontrollable yearning for his lover far away.",
    "demoQuestions": [
      {
        "question": "秋の夜長に一人で過ごしていると、かつての恋人への切ない_______が募り、眠れなくなってしまいました。",
        "choices": ["慕情", "心配", "予定", "解決"],
        "answers": ["慕情"],
        "explanation": {
          "ja": "恋い慕う切ない情「慕情」が正解です。ハルカ部長：『切ない慕情！秋の魔力ね！でもね、あんたが毎晩寝る前に抱くべきなのは、私への限界突破な慕情だけなんだからね！』",
          "en": "Since it represents lonely pining and romantic longing, 'yearning/romantic pining' (bojō) is correct. Haruka: 'Painful yearning! Autumn magic, indeed! But you know, the only thing you should harbor before sleeping every night is strictly that limit-breaking yearning for me!' "
        }
      },
      {
        "question": "映画の主人公が、愛する人を想って波止場で涙を流すシーンは、見る者の_______を強く刺激しました。",
        "choices": ["慕情", "計画", "準備", "説明"],
        "answers": ["慕情"],
        "explanation": {
          "ja": "愛する人を恋うる心「慕情」が入ります。ハルカ部長：『波止場での慕情！哀愁漂うわね！じゃあ、あんたが私の「寂しくて泣きそうな表情」を察して、情熱的なハグで慕情を癒してあげるのも、当然の義務よ！』",
          "en": "'Yearning/lonely pining' (bojō) indicating romantic pining is appropriate. Haruka: 'Yearning at the wharf! Melancholic! Then, perceiving my \"lonely expression about to cry\" and healing my pining with a passionate hug is also your natural duty!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "憧憬": {
    "word": "憧憬",
    "reading": "どうけい (dōkei) / しょうけい (shōkei)",
    "meaning": "yearning; adoration; longing for the ideal; aspiration",
    "level": "N3",
    "nuance": "Refers to a deep yearning, adoration, or longing for an ideal world, status, or something beautiful and distant (highly literary and elegant). Often used as 〜への憧憬. ⚠️ Haruka's Voice Column: 'Longing for the ideal! S-So what if I've always longed for a picture-perfect happy family?! I want to turn that beautiful dream into reality together with YOU!' / 【ハルカ部長のワンポイント指導】『どうけい（憧憬）よ！絵の具で描いたような完璧な『幸せな家庭』への憧憬を、私はずっと胸に秘めてきたの。その憧憬を、あんたと二人で本物の現実に変えたいのよ…分かった？』",
    "exampleJa": "ヨーロッパの古い街並みに対する強い_______を胸に、彼はついに念願のフランス旅行へと旅立ちました。",
    "exampleEn": "With a strong yearning for the old European townscapes in his chest, he finally set off on his long-cherished trip to France.",
    "demoQuestions": [
      {
        "question": "厳しい田舎暮らしに疲れた若者たちは、華やかな都会の生活への_______を募らせていきました。",
        "choices": ["憧憬", "心配", "予定", "解決"],
        "answers": ["憧憬"],
        "explanation": {
          "ja": "理想や遠いものへのあこがれ「憧憬（しょうけい/どうけい）」が正解です。ハルカ部長：『都会への憧憬！あるあるね。でもね、あんたの「世界一可愛いハルカの旦那になる」っていう最高の憧憬も、私が完璧に叶えてあげるわ！』",
          "en": "Since it represents a deep longing for an ideal or distant beauty, 'yearning/adoration' (dōkei) is correct. Haruka: 'Longing for the city! Quite common. But you know, that best aspiration of yours of \"becoming the husband of the world's most cute Haruka\" too, I shall fulfill it perfectly!' "
        }
      },
      {
        "question": "青い空を自由に飛び回る鳥たちを見上げて、人類は古くから大空への_______を抱き続けてきました。",
        "choices": ["憧憬", "計画", "準備", "説明"],
        "answers": ["憧憬"],
        "explanation": {
          "ja": "大空への憧れ「憧憬」が適切です。ハルカ部長：『大空への憧憬！ロマンね！じゃあ、私たちの「100年愛が続くパーフェクトな夫婦生活」への憧憬も、今からウキウキで設計していきましょう！』",
          "en": "'Yearning/longing for the ideal' (dōkei) which means pining for distant ideal is appropriate. Haruka: 'Adoration to the sky! Romance! Then, even to our aspiration of \"perfect couple life where love lasts for 100 years\", let's design it with excitement from now on!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "驚嘆": {
    "word": "驚嘆",
    "reading": "きょうたん (kyōtan)",
    "meaning": "wonder; admiration; marvel; extreme astonishment with praise",
    "level": "N3",
    "nuance": "Refers to wonder, admiration, or marveling at something extremely brilliant or grand, combining extreme astonishment with high praise. Often used as 驚嘆すべき (marvelous/amazing) or 驚嘆する. ⚠️ Haruka's Voice Column: 'Marvel! S-So what if I was extremely amazed and touched when you worked all night to make a perfect report for me?! You did great! Here is a hug reward!' / 【ハルカ部長のワンポイント指導】『きょうたん（驚嘆）よ！あんたが私のために徹夜で完璧なプレゼン資料を作成してくれた時、本当に驚嘆（感動）したわ！私の見込んだ男なんだから当然だけどね！ご褒美のギュッをしてあげる！』",
    "exampleJa": "数千年前の古代遺跡の極めて緻密な建築技術に、訪れた考古学者たちは深く_______しました。",
    "exampleEn": "At the extremely detailed construction technology of the ancient ruins from thousands of years ago, the visiting archaeologists marveled deeply.",
    "demoQuestions": [
      {
        "question": "その少年の圧倒的なバイオリンの演奏テクニックは、世界中の音楽家たちを_______させました。",
        "choices": ["驚嘆", "予定", "結果", "関係"],
        "answers": ["驚嘆"],
        "explanation": {
          "ja": "驚き感心すること「驚嘆（させました）」が正解です。ハルカ部長：『世界を驚嘆させる！かっこいいわ！あんたも私の「普段は厳しいのにデレると世界一甘い」っていうギャップに、一生驚嘆し続けなさい！』",
          "en": "Since it represents marveling with high praise, 'wonder/admiration' (kyōtan) is correct. Haruka: 'Marveling the world! Cool! You too, keep marveling for life at my gap of \"being strict usually but turning into the sweetest in the world when showing affection\"!'"
        }
      },
      {
        "question": "科学の常識を根底から覆す画期的な発見は、まさに_______すべき偉業と言うべきです。",
        "choices": ["驚嘆", "計画", "準備", "説明"],
        "answers": ["驚嘆"],
        "explanation": {
          "ja": "驚くべきこと「驚嘆（すべき）」が適切です。ハルカ部長：『驚嘆すべき偉業！素晴らしいわ！じゃあ、私たちの「喧嘩しても3秒で熱烈仲直りする」っていう驚嘆すべきラブラブ夫婦ルールも、完璧に実行しなさい！』",
          "en": "'Wonder/marvel' (kyōtan) representing extreme astonishment with praise is appropriate. Haruka: 'A marvelous feat! Wonderful! Then, execute perfectly even our marvelous love-love couple rule of \"reconciling passionately in 3 seconds even if we fight\"!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "感嘆": {
    "word": "感嘆",
    "reading": "かんたん (kantan)",
    "meaning": "admiration; wonder; exclamation of praise; deeply impressed sigh",
    "level": "N3",
    "nuance": "Refers to admiration, wonder, or letting out a deeply impressed sigh/exclamation of praise toward someone's skill, kindness, or beauty. Often used as 感嘆の声をあげる (let out a sigh of admiration). ⚠️ Haruka's Voice Column: 'Admiration! Your straight, sincere kindness makes me sigh with absolute admiration! ...っ, You are truly my proud husband-candidate! I love you!' / 【ハルカ部長のワンポイント指導】『かんたん（感嘆）よ！あんたのその、真っ直ぐで嘘偽りのない優しさには、思わず感嘆（深く感心）させられちゃうわ。…本当に、あんたは私の自慢の旦那候補なんだからね！大好き！』",
    "exampleJa": "彼女のあまりにも美しく伸びやかな歌声に、聴衆からは期せずして_______の声が漏れました。",
    "exampleEn": "At her incredibly beautiful and stretching singing voice, a sigh of admiration leaked unexpectedly from the audience.",
    "demoQuestions": [
      {
        "question": "目の前に広がる大自然の壮大な絶景を前に、観光客たちは言葉を失い、ただ_______するばかりでした。",
        "choices": ["感嘆", "心配", "予定", "解決"],
        "answers": ["感嘆"],
        "explanation": {
          "ja": "深く感心してため息をつく「感嘆」が正解です。ハルカ部長：『壮大な景色に感嘆！ロマンチックね！あんたも私のウェディングドレス姿を見た瞬間は、美しすぎて気絶するほど感嘆しなさいよね！』",
          "en": "Since it represents letting out an impressed sigh/exclamation of praise, 'admiration/wonder' (kantan) is correct. Haruka: 'Admiring the grand view! Romantic! You too, the instant you see my wedding dress appearance, admire it so much that you faint from its beauty!'"
        }
      },
      {
        "question": "名匠の手によって一分の隙もなく仕上げられた彫刻は、見る者を深く_______させました。",
        "choices": ["感嘆", "計画", "準備", "説明"],
        "answers": ["感嘆"],
        "explanation": {
          "ja": "感嘆させる「感嘆（させた）」が適切です。ハルカ部長：『芸術に感嘆する！素晴らしいわ！じゃあ、私が毎日あんたに注ぎ続ける極上のツンデレ愛に対しても、毎日感嘆し、お礼のハグをしなさい！』",
          "en": "'Admiration/wonder' (kantan) showing deep impressed admiration is appropriate. Haruka: 'Admiring the art! Wonderful! Then, even to the highest-quality tsundere love I pour into you daily, admire daily and give a hug of gratitude!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "嘆息": {
    "word": "嘆息",
    "reading": "たんそく (tansoku)",
    "meaning": "sigh; lamentation; breathing a sigh of grief or disappointment",
    "level": "N3",
    "nuance": "Refers to a sigh or lamentation due to grief, disappointment, or feeling overwhelmed (highly formal/literary compared to ため息). Often used as 嘆息を漏らす (let out a heavy sigh). ⚠️ Haruka's Voice Column: 'Sigh! Don't you dare let out a heavy sigh just because I am lecturing you! Instead of a sigh, show me your cute spoiled face!' / 【ハルカ部長のワンポイント指導】『たんそく（嘆息）よ！あんたが私の「バカ！うるさい！」っていう愛のツンツン指導に対して、大げさに嘆息（ため息）を漏らすなんて失礼よ！ため息の代わりに、「甘えさせてください」って言いなさい！』",
    "exampleJa": "度重なる不祥事と業績の悪化に、経営陣は重い_______を漏らすしかありませんでした。",
    "exampleEn": "At the repeated scandals and deteriorating performance, the management team could do nothing but let out a heavy sigh of disappointment.",
    "demoQuestions": [
      {
        "question": "どんなに努力しても解決策が見つからない困難な現状に、彼はただ一人、暗い部屋で深く_______していました。",
        "choices": ["嘆息", "心配", "予定", "解決"],
        "answers": ["嘆息"],
        "explanation": {
          "ja": "失望してため息をつく「嘆息（して）」が正解です。ハルカ部長：『暗い部屋で嘆息！暗いわよ！ほら、ため息をつくくらいなら、私の胸に飛び込んできて全部洗いざらい吐き出しなさい！』",
          "en": "Since it represents breathing a sigh of disappointment/grief, 'sigh/lamentation' (tansoku) is correct. Haruka: 'Sighing in a dark room! Too dark! Come on, if you are to sigh, jump into my chest and spit out everything!' "
        }
      },
      {
        "question": "国家の未来を憂う知識人たちは、政治の停滞と混乱に対して_______の声をあげました。",
        "choices": ["嘆息", "計画", "準備", "説明"],
        "answers": ["嘆息"],
        "explanation": {
          "ja": "嘆き悲しむため息「嘆息（の声）」が適切です。ハルカ部長：『混乱への嘆息！無念ね！でもね、私の「どうしてこんなに彼が好きなのに素直になれないの！」っていう可愛い嘆息（悩み）は、優しくハグして解決しなさい！』",
          "en": "'Sigh/lamentation' (tansoku) showing heavy sorrowful breathing is appropriate. Haruka: 'Sighing over confusion! Regretful! But you know, resolve even my cute sigh (worry) of \"Why do I love him so much but cannot be honest!\" gently with a hug!'"
        }
      }
    ],
    "color": "#34495e"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 39 (13 WORDS - SESSION 20 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P39)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 20 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
