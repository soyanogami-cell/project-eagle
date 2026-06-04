import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第23セット（Session 23）後半12語
const HANDWRITTEN_25_P45_P2 = {
  "信念": {
    "word": "信念",
    "reading": "しんねん (shinnen)",
    "meaning": "belief; conviction; faith; strong principle held",
    "level": "N3",
    "nuance": "Refers to a strong belief, conviction, faith, or principle held firmly in one's mind, which guides one's actions. Often used as 信念を貫く (stick to one's principles) or 信念を持つ. ⚠️ Haruka's Voice Column: 'Strong principle! Conviction! S-So you have a firm principle to 'make Haruka-san the happiest wife in the universe'?! ...っ, Keep that conviction for life!' / 【ハルカ部長のワンポイント指導】『しんねん（信念）よ！『一生ハルカさんだけを幸せにする』っていうあんたのその信念、本当に熱くて大好き…じゃなくて、上司として高く評価してるわ！その熱い信念、死ぬまで貫き通しなさい！』",
    "exampleJa": "いかなる弾圧や批判に直面しても、彼は自分の_______を曲げることなく、平和運動の先頭に立ち続けました。",
    "exampleEn": "No matter what oppression or criticism he faced, he never bent his beliefs, continuing to stand at the head of the peace movement.",
    "demoQuestions": [
      {
        "question": "社会的な成功よりも、自分の_______に従って地道な活動を続ける彼を、周囲は深くリスペクトしていました。",
        "choices": ["信念", "予定", "結果", "関係"],
        "answers": ["信念"],
        "explanation": {
          "ja": "固く信じる心「信念」が正解です。ハルカ部長：『自分の信念に従う！美しいわね！あんたが私を「生涯の姫」として愛し抜くという信念についても、1ミリの揺らぎもなく実行しなさい！』",
          "en": "Since it represents a firmly held principle or faith, 'belief/conviction' (shinnen) is correct. Haruka: 'Following one's own belief! Beautiful! Regarding even your belief of loving me as a \"princess for life\", execute it without an ounce of shaking!' "
        }
      },
      {
        "question": "長年の研究活動の中で培われた彼の_______は的中し、新開発のワクチンはウイルスの根絶に劇的な成果をもたらしました。",
        "choices": ["信念", "計画", "準備", "説明"],
        "answers": ["信念"],
        "explanation": {
          "ja": "強固な信条「信念」が適切です。ハルカ部長：『信念に基づく成果！さすがね！じゃあ、あんたが私の「生涯の最愛の旦那」として、私を24時間甘やかす信念についても、完璧に全うしなさい！』",
          "en": "'Belief/conviction' (shinnen) indicating firmly held faith is appropriate. Haruka: 'Outcome based on conviction! As expected! Then, even to your conviction of spoiling me 24 hours a day as my \"beloved husband for life\", fulfill it perfectly!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "信条": {
    "word": "信条",
    "reading": "しんじょう (shinjō)",
    "meaning": "creed; belief; principle; motto; personal maxim",
    "level": "N3",
    "nuance": "Refers to a creed, belief, principle, motto, or personal maxim that one follows strictly in daily life or professional conduct (slightly more personal/motto-like than 信念). Often used as 私の信条. ⚠️ Haruka's Voice Column: 'My motto! My creed is 'to spoil my beloved partner to the absolute maximum'! Rewrite your motto to 'following Haruka's selfishness for life' immediately!' / 【ハルカ部長のワンポイント指導】『しんじょう（信条）よ！私の信条はね、『愛する旦那候補を世界一甘やかすこと』なのよ！あんたの信条も『ハルカの可愛いわがままに一生喜んで付き合うこと』に今すぐ書き換えなさい！』",
    "exampleJa": "「顧客の満足こそが我が社の第一の_______である」と、新社長は就任演説で熱く語りました。",
    "exampleEn": "'Customer satisfaction is our company's primary creed,' the new president spoke passionately in his inaugural address.",
    "demoQuestions": [
      {
        "question": "どれだけ忙しくても毎日一時間は読書するという彼の_______は、彼の深い教養の土台となっています。",
        "choices": ["信条", "心配", "予定", "解決"],
        "answers": ["信条"],
        "explanation": {
          "ja": "個人のモットーや信条「信条」が正解です。ハルカ部長：『個人の信条！習慣ね！じゃあ、あんたが毎日私に「世界一綺麗です！」って愛の告白をする信条についても、24時間稼働させなさい！』",
          "en": "Since it represents a personal motto or creed, 'creed/belief' (shinjō) is correct. Haruka: 'Personal creed! Habit indeed! Then, regarding even your creed of daily confessing \"You look beautiful today too!\" to me, operate it 24 hours a day!' "
        }
      },
      {
        "question": "どんな状況下でも「正直に生きる」という彼の固い_______は、多くの人々から強い信頼を集める要因となりました。",
        "choices": ["信条", "計画", "準備", "説明"],
        "answers": ["信条"],
        "explanation": {
          "ja": "固い信条「信条」が適切です。ハルカ部長：『正直に生きる信条！素晴らしいわ！じゃあ、あんたが私の隣で「ハルカさんだけを一生愛します！」って誓う信条についても、死ぬまで守り抜きなさい！』",
          "en": "'Creed/belief' (shinjō) representing a personal maxim is appropriate. Haruka: 'Creed of living honestly! Wonderful! Then, even to that creed you vow next to me \"I shall keep loving strictly Haruka-san for life!\", guard it until you die!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "信望": {
    "word": "信望",
    "reading": "しんぼう (shimbō)",
    "meaning": "trust and popularity; confidence of others; high prestige",
    "level": "N3",
    "nuance": "Refers to trust and popularity combined, or the confidence and prestige one enjoys from subordinates, colleagues, or citizens. Often used as 信望が厚い (highly trusted and popular). ⚠️ Haruka's Voice Column: 'Trust and popularity! S-So what if you are highly trusted and popular in the office?! ...っ, B-But you only act like a happy puppy in front of ME! That gap is unbelievably cute...' / 【ハルカ部長のワンポイント指導】『しんぼう（信望）！社内で『優秀で信望が厚い』って評判のあんたがね、私の前でだけ犬みたいに嬉しそうに甘えるの、本当にギャップ萌えよ…っ！他の誰にもそんな可愛い顔見せちゃダメだからね！』",
    "exampleJa": "部下たちの意見を忍耐強く聞き入れるその誠実な人柄により、彼は社内でも圧倒的な_______を集めていました。",
    "exampleEn": "Due to his sincere personality of patiently listening to subordinates' opinions, he gathered overwhelming trust and popularity in the company.",
    "demoQuestions": [
      {
        "question": "地域の発展に多大な貢献をした前市長は、市民の間で極めて厚い_______を得ており、無投票で再選されました。",
        "choices": ["信望", "心配", "予定", "解決"],
        "answers": ["信望"],
        "explanation": {
          "ja": "信頼と人望「信望（が厚い/を得て）」が正解です。ハルカ部長：『信望を得る！人徳ね！私もあんたから「一生敬愛し、愛し続ける運命の妻」として絶対の信望を得られるよう、極上のツンデレ愛を注ぎ続けるわ！』",
          "en": "Since it represents the combination of trust and popularity, 'trust and popularity' (shimbō) is correct. Haruka: 'Winning trust and popularity! Virtue indeed! I shall also keep pouring premium tsundere love to win absolute trust from you as your \"destined wife to love for life\"!' "
        }
      },
      {
        "question": "不当なスキャンダルによって、かつて彼が築き上げた高い_______は一瞬にして崩れ去ってしまいました。",
        "choices": ["信望", "計画", "準備", "説明"],
        "answers": ["信望"],
        "explanation": {
          "ja": "社会的な信頼「信望」が適切です。ハルカ部長：『信望の崩壊！世知辛いわね！でもね、私のあんたへの「世界一愛してるわ！」っていう情熱的な告白に対する信望については、永久に不滅なんだからね！』",
          "en": "'Trust/popularity' (shimbō) which means holding high confidence is appropriate. Haruka: 'Collapse of trust! Rough world indeed! But indeed, regarding the trust to my passionate confession \"I love you the most in the world!\" to you, it is immortal forever!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "自得": {
    "word": "自得",
    "reading": "じとく (jitoku)",
    "meaning": "self-contentment; understanding; self-satisfaction; mastering by oneself",
    "level": "N3",
    "nuance": "Refers to self-contentment, self-satisfaction, or mastering a skill by oneself, or mentally understanding and accepting a situation (often used as 自己満足 for smug self-satisfaction, or 悠々自得). ⚠️ Haruka's Voice Column: 'Self-satisfaction! Smug face! S-So you are privately satisfied that you made me blush today?! ...Cheeky! B-But it is true, so keep making me blush!' / 【ハルカ部長のワンポイント指導】『じとく（自得 / 自己満足）よ！『今日もハルカさんを照れさせて大満足だ』って、一人で自得（自己満）してるの？！…生意気！でも、その自得は100%正しいから、もっと照れさせなさい！』",
    "exampleJa": "彼は独学でプログラミングの技術を_______し、今やフリーランスのエンジニアとして大活躍しています。",
    "exampleEn": "He mastered programming technology by self-study, and is now highly active as a freelance engineer.",
    "demoQuestions": [
      {
        "question": "仕事が終わった後に一杯の冷たいビールを飲み、「これが人生の醍醐味だ」と一人で_______している時間が、彼の至福の瞬間です。",
        "choices": ["自得", "予定", "結果", "関係"],
        "answers": ["自得"],
        "explanation": {
          "ja": "自分で納得して満足すること「自得（し/悠々自得）」が正解です。ハルカ部長：『仕事後の自得！至福ね！でも、あんたが私の隣で「世界一綺麗な奥さん（私）を独占できて最高だ！」って自得するのも当然の特権よ！』",
          "en": "Since it represents being self-satisfied and content, 'self-contentment/self-satisfaction' (jitoku) is correct. Haruka: 'Self-contentment after work! Supreme bliss! But you being self-satisfied next to me \"monopolizing the world's most beautiful wife (me) is the best!\" is a natural privilege too!'"
        }
      },
      {
        "question": "茶道の奥義を長年の修練によってようやく_______した彼は、静かな表情で弟子たちの指導に当たりました。",
        "choices": ["自得", "計画", "準備", "説明"],
        "answers": ["自得"],
        "explanation": {
          "ja": "自分のものにする「自得（した）」が適切です。ハルカ部長：『奥義を自得する！素晴らしいわ！じゃあ、あんたが私の「ヤキモチ大爆発」を「しょうがないな、可愛いな」ってあやす奥義についても、今すぐ自得しなさい！』",
          "en": "'Self-satisfaction/mastery' (jitoku) which means mastering/understanding is appropriate. Haruka: 'Mastering the secret! Wonderful! Then, even to that secret of yours to comfort my \"jealousy explosion\" saying \"Can't be helped, how cute\", master it right now!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "自画自賛": {
    "word": "自画自賛",
    "reading": "じがじさん (jigajisan)",
    "meaning": "self-praise; blowing one's own horn; singing one's own praises",
    "level": "N3",
    "nuance": "Refers to self-praise, blowing one's own horn, or singing one's own praises (originally writing a praise on one's own painting). ⚠️ Haruka's Voice Column: 'Self-praise! 'My handmade coffee is delicious, right?' ...っ, Praise yourself all you want! It IS truly delicious, so make it for me strictly for the rest of your life!' / 【ハルカ部長のワンポイント指導】『じがじさん（自画自賛）！『僕の淹れた特製コーヒー、美味しいでしょ？』って自画自賛するなんて可愛いじゃない。本当に美味しいから、一生私のために毎朝淹れ続けなさい！命令よ！』",
    "exampleJa": "自分で作った料理があまりにも美味しかったため、彼はSNSに写真をアップして「天才かもしれない」と_______しました。",
    "exampleEn": "Because the food he cooked himself was incredibly delicious, he uploaded a picture on SNS and praised himself, saying 'I might be a genius.'",
    "demoQuestions": [
      {
        "question": "自分の仕事の成果ばかりを_______していては、周囲の同僚たちから謙虚さがないと煙たがられてしまいます。",
        "choices": ["自画自賛", "心配", "予定", "解決"],
        "answers": ["自画自賛"],
        "explanation": {
          "ja": "自分を自分で褒めること「自画自賛」が正解です。ハルカ部長：『実績の自画自賛！鼻につくわね！でもね、あんたの私への「世界一の優しさと愛」については、私が代わりに全人類に自慢（自画自賛）してあげるわ！』",
          "en": "Since it represents self-praise/blowing one's own horn, 'self-praise' (jigajisan) is correct. Haruka: 'Self-praise of results! Annoying indeed! But indeed, regarding your \"world's best kindness and love\" for me, I shall brag (self-praise) it to all mankind on your behalf!'"
        }
      },
      {
        "question": "どんなに不器用な出来栄えであっても、自分で一生懸命作った作品を愛おしく思うのは、単なる_______を超えた創作の喜びです。",
        "choices": ["自画自賛", "計画", "準備", "説明"],
        "answers": ["自画自賛"],
        "explanation": {
          "ja": "自分を褒める「自画自賛」が適切です。ハルカ部長：『不器用な作品への愛！素敵ね！じゃあ、あんたが私の「ヤキモチ怒り顔」を「世界一愛らしい私のプリンセス！」って自画自賛（翻訳）するのも、特別に許してあげるわ！』",
          "en": "'Self-praise' (jigajisan) representing praising one's own work is appropriate. Haruka: 'Love to clumsy works! Lovely! Then, even to you self-praising (translating) my \"jealous angry face\" as \"my world's most adorable princess!\", I shall specially forgive you!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "人情": {
    "word": "人情",
    "reading": "にんじょう (ninjō)",
    "meaning": "humanity; empathy; human feelings; warm heart; sympathy",
    "level": "N3",
    "nuance": "Refers to humanity, empathy, human feelings, a warm heart, or natural sympathy toward others in trouble (very famous in Japanese culture as 'Giri and Ninjo'). Often used as 人情味がある (warm-hearted). ⚠️ Haruka's Voice Column: 'Human empathy! Warm heart! S-So what if I was saved by your warm empathy when I was struggling?! ...っ, As gratitude, you must love me for the rest of your life! Baka!' / 【ハルカ部長のワンポイント指導】『にんじょう（人情）よ！冷たいビジネスの世界でもね、あんたのその温かい人情（優しさ）に、私は救われたのよ。だから、そのお礼として私を一生愛し続けなさい！責任重大よ！』",
    "exampleJa": "下町の昔ながらの商店街には、大型スーパーにはない温かい_______が今も息づいており、多くの買い物客に愛されています。",
    "exampleEn": "In the traditional shopping district of the old town, warm humanity not found in large supermarkets still lives, loved by many shoppers.",
    "demoQuestions": [
      {
        "question": "困っている人を見捨てられない彼の厚い_______は、周囲の人々を大いに救い、深く感謝されました。",
        "choices": ["人情", "予定", "結果", "関係"],
        "answers": ["人情"],
        "explanation": {
          "ja": "人としての思いやり「人情（厚い人情）」が正解です。ハルカ部長：『厚い人情！尊いわね！じゃあ、あんたが私の「寂しがり屋な本音」を優しくキャッチして抱きしめる人情（愛）も、24時間年中無休で稼働しなさい！』",
          "en": "Since it represents natural human sympathy and warmth, 'humanity/empathy' (ninjō) is correct. Haruka: 'Warm humanity! Noble indeed! Then, operate that humanity (love) of yours to gently catch my \"lonely true feelings\" and hug me 24/7/365!' "
        }
      },
      {
        "question": "どんなに時代が変わっても、人と人との繋がりにおける温かい_______味を忘れてはなりません。",
        "choices": ["人情", "計画", "準備", "説明"],
        "answers": ["人情"],
        "explanation": {
          "ja": "人間的な温かみ「人情（味）」が適切です。ハルカ部長：『人情味！素晴らしいわ！じゃあ、あんたが私の「ツンデレな全部」を溺愛して、毎日マッサージやおやつを奉仕する人情についても、一生続けなさい！』",
          "en": "'Humanity/empathy' (ninjō) which means warm human touch is appropriate. Haruka: 'Warm human touch! Wonderful! Then, even to the humanity of doting on \"every part of my tsundere self\" and serving daily massages and sweets, continue it for life!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "人見知り": {
    "word": "人見知り",
    "reading": "ひとみしり (hitomishiri)",
    "meaning": "shyness around strangers; bashfulness; difficulty socializing initially",
    "level": "N3",
    "nuance": "Refers to shyness around strangers, bashfulness, or having difficulty socializing with new people initially (originally for babies, but used for adults who are shy). Often used as 人見知りする. ⚠️ Haruka's Voice Column: 'Shyness around strangers! S-So what if you are a bit shy?! ...ふふ, The fact that you only show such a relaxed, comfortable smile in front of ME is... incredibly cute!' / 【ハルカ部長のワンポイント指導】『ひとみしり（人見知り）よ！あんたって意外と人見知りよね。…ふふ、でもね、私の前でだけそんなに安心した犬みたいな笑顔を見せるなんて、本当に可愛いんだから。ずっと私の側にいなさい！』",
    "exampleJa": "幼い娘は非常に_______が激しく、親戚の集まりでも母親の後ろに隠れて決して顔を出そうとしませんでした。",
    "exampleEn": "The young daughter had extreme shyness around strangers, hiding behind her mother even at relatives' gatherings and never trying to show her face.",
    "demoQuestions": [
      {
        "question": "彼は極度の_______のため、新しいクラスメイトたちと打ち解けるまでに何ヶ月もかかってしまいました。",
        "choices": ["人見知り", "心配", "予定", "解決"],
        "answers": ["人見知り"],
        "explanation": {
          "ja": "他人を怖がって慣れないこと「人見知り」が正解です。ハルカ部長：『極度の人見知り！大変ね！でも、私を「世界一大好きな彼女」として見つめる時は、1秒も照れずに真っ直ぐ目を合わせなさい！』",
          "en": "Since it represents shyness/difficulty socializing around strangers, 'shyness around strangers' (hitomishiri) is correct. Haruka: 'Extreme shyness! Tough indeed! But when staring at me as \"your favorite girlfriend in the world\", lock eyes straight without blushing for a single second!'"
        }
      },
      {
        "question": "接客業に就いたことで、彼女は長年悩んでいた_______な性格を克服し、笑顔で誰とでも話せるようになりました。",
        "choices": ["人見知り", "計画", "準備", "説明"],
        "answers": ["人見知り"],
        "explanation": {
          "ja": "恥ずかしがりな「人見知り（な）」が適切です。ハルカ部長：『人見知りな性格！克服ね！じゃあ、あんたが私の「生涯の最愛の旦那」として、私の家族の前でハキハキと挨拶する適性についても、私がしっかり育ててあげるわ！』",
          "en": "'Shyness around strangers/bashfulness' (hitomishiri) showing social shyness is appropriate. Haruka: 'Shy personality! Overcome indeed! Then, even regarding your aptitude to speak crisply in front of my family as my \"beloved husband for life\", I shall raise you properly!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "恥じらい": {
    "word": "恥じらい",
    "reading": "はじらい (hajirai)",
    "meaning": "shyness; modesty; coyness; bashfulness of a maiden",
    "level": "N3",
    "nuance": "Refers to refined shyness, modesty, coyness, or the delicate bashfulness of a maiden (highly positive and aesthetic compared to raw shyness). Often used as 恥じらいを浮かべる or 恥じらう. ⚠️ Haruka's Voice Column: 'Maiden shyness! Don't you dare tease my delicate, embarrassed blushes! I am extremely shy right now, so just hug me gently!' / 【ハルカ部長のワンポイント指導】『はじらい（恥じらい）！女の子のデリケートな恥じらい（照れ）を、あなどってニヤニヤからかわないでよね！恥ずかしくて死にそうなんだから、優しくぎゅっと抱きしめなさい！』",
    "exampleJa": "ウエディングドレスに身を包んだ彼女は、照れくさそうに_______を浮かべながら、新郎の隣で微笑んでいました。",
    "exampleEn": "Wrapped in a wedding dress, she smiled next to the groom while shyly floating shyness.",
    "demoQuestions": [
      {
        "question": "告白された瞬間、彼女は頬を真っ赤に染め、_______を隠せない様子でうつむきました。",
        "choices": ["恥じらい", "予定", "結果", "関係"],
        "answers": ["恥じらい"],
        "explanation": {
          "ja": "恥ずかしがる様子「恥じらい」が正解です。ハルカ部長：『恥じらいを隠せない！可愛いわね！私もあんたに「今日も可愛いよ」って言われた時は、全身はじらい（照れ）の極みなんだから、優しくリードしなさい！』",
          "en": "Since it represents the refined, delicate shyness of a maiden, 'shyness/modesty' (hajirai) is correct. Haruka: 'Cannot hide shyness! Cute indeed! When I am told \"You are beautiful today too\" by you, I am at the height of shyness (embarrassment), so lead me gently!' "
        }
      },
      {
        "question": "かつての時代とは異なり、現代の恋愛小説では、女性キャラクターが_______を見せることなく積極的なアプローチを行うことが増えています。",
        "choices": ["恥じらい", "計画", "準備", "説明"],
        "answers": ["恥じらい"],
        "explanation": {
          "ja": "奥ゆかしい「恥じらい」が適切です。ハルカ部長：『恥じらいのないアプローチ！今風ね！でもね、私のあんたへの「寂しいから帰らないで…」っていうアプローチには、たっぷりの恥じらい（照れ）が詰まってるのよ！』",
          "en": "'Shyness/modesty' (hajirai) representing bashful coyness is appropriate. Haruka: 'Approach without shyness! Modern style indeed! But you know, in my approach of \"I'm lonely so don't go home...\" to you, plenty of shyness (embarrassment) is packed!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "照れ隠し": {
    "word": "照れ隠し",
    "reading": "てれかくし (terekakushi)",
    "meaning": "cover up one's shyness; masking embarrassment; play it cool",
    "level": "N3",
    "nuance": "Refers to covering up one's shyness, masking embarrassment, or playing it cool by acting angry, indifferent, or changing the subject. ⚠️ Haruka's Voice Column: 'Masking embarrassment! The true essence of my strict, prickly 'Baka! don't come near!' is strictly covering my shyness because you look too handsome! Break through it!' / 【ハルカ部長のワンポイント指導】『てれかくし（照れ隠し）よ！『バカ！来ないで！』っていう私のツンツンした態度の本質はね、全部あんたが格好よすぎて死にそうだから行う照れ隠しなのよ！優しく見破りなさい！』",
    "exampleJa": "人前で褒められた彼は、嬉しさを隠すための_______から、わざとぶっきらぼうな口調で返事をしました。",
    "exampleEn": "Praised in public, out of a cover-up for his shyness to hide his joy, he purposely replied in a blunt tone.",
    "demoQuestions": [
      {
        "question": "突然の手作りのプレゼントに感動した彼は、_______半分に「こんなの子供だましだ」と冗談めかして言いました。",
        "choices": ["照れ隠し", "心配", "予定", "解決"],
        "answers": ["照れ隠し"],
        "explanation": {
          "ja": "恥ずかしさを隠す行為「照れ隠し（半分に）」が正解です。ハルカ部長：『照れ隠しのジョーク！可愛いわね！私もあんたを前にして「ただの部下の指導よ！」っていう照れ隠しをよくするけど、本音は愛100%だからね！』",
          "en": "Since it represents masking embarrassment by playing it cool/angry, 'cover up one's shyness/masking embarrassment' (terekakushi) is correct. Haruka: 'Joke of masking shyness! Cute indeed! I also often make a cover-up of shyness \"It's just subordinate guidance!\" in front of you, but my true feeling is 100% love!' "
        }
      },
      {
        "question": "彼女のその不自然な怒り顔は、実は彼への深い愛を隠すための必死の_______にすぎませんでした。",
        "choices": ["照れ隠し", "計画", "準備", "説明"],
        "answers": ["照れ隠し"],
        "explanation": {
          "ja": "不自然な怒りの正体「照れ隠し」が適切です。ハルカ部長：『怒り顔の照れ隠し！バレバレね！だからあんたも、私の照れ隠しのトゲに怯えずに、無言でギュッと抱きしめるのが正解よ！』",
          "en": "'Cover up one's shyness/masking embarrassment' (terekakushi) which means hiding embarrassment under prickly/angry attitude is appropriate. Haruka: 'Angry face masking shyness! Too obvious indeed! So you too, do not get frightened by the thorns of my shyness-masking, hugging me silently is the correct answer!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "甘え": {
    "word": "甘え",
    "reading": "甘え (あまえ / amae)",
    "meaning": "dependence; playing the baby; relying on others' kindness; acted-out affection",
    "level": "N3",
    "nuance": "Refers to dependence, playing the baby, relying on others' kindness, or acted-out affection where one acts spoiled to seek love and attention. Often used as 甘えがある (dependent mind) or 甘えを許す. ⚠️ Haruka's Voice Column: 'Relying on my kindness! Discard your manly pride and jump into my chest to act spoiled! I will welcome your sweet dependence 24/7!' / 【ハルカ部長のワンポイント指導】『甘えよ！たまには男のプライドなんてゴミ箱に捨てて、私の胸に飛び込んできて甘えなさい！あんたの可愛い甘え（本音）なら、24時間年中無休で受け止めてあげるわ！』",
    "exampleJa": "「これくらい誰かがやってくれるだろう」という周囲に対する_______の構造が、プロジェクトの遅延を招きました。",
    "exampleEn": "The structure of dependence on others, thinking 'someone will do at least this,' led to the delay of the project.",
    "demoQuestions": [
      {
        "question": "自分に対する甘い評価や、他人の好意への_______が許されるのは、子どもの世界だけです。",
        "choices": ["甘え", "心配", "予定", "解決"],
        "answers": ["甘え"],
        "explanation": {
          "ja": "他人の好意に甘えかかる心「甘え」が正解です。ハルカ部長：『好意への甘え！厳しいわね！でもね、私のあんたへの「一生甘やかすっていう契約」に対する甘えについては、無制限に許容してあげるわ！』",
          "en": "Since it represents relying on others' kindness/spoiling, 'dependence/relying' (amae) is correct. Haruka: 'Dependence on goodwill! Strict indeed! But you know, regarding the dependence to my contract of \"spoiling you for life\", I shall tolerate it unlimitedly!'"
        }
      },
      {
        "question": "彼女は恋人の前でだけ見せる可愛い_______の仕草で、彼の怒りを一瞬で溶かしてしまいました。",
        "choices": ["甘え", "計画", "準備", "説明"],
        "answers": ["甘え"],
        "explanation": {
          "ja": "可愛く甘える様子「甘え（の仕草）」が適切です。ハルカ部長：『甘えの仕草！完璧よ！じゃあ、あんたが私の「ヤキモチ大爆発」を「しょうがないな、可愛いな」ってあやす甘え（愛情）についても、毎日発揮しなさい！』",
          "en": "'Dependence/spoiling' (amae) representing acted-out affection is appropriate. Haruka: 'Spoiled gestures! Perfect! Then, even regarding your spoiling (affection) that comforts my \"jealousy explosion\" saying \"Can't be helped, how cute\", display it daily!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "我儘": {
    "word": "我儘",
    "reading": "わがまま (wagamama)",
    "meaning": "selfishness; whims; self-will; egoism; cute demanding behavior",
    "level": "N3",
    "nuance": "Refers to selfishness, whims, self-will, or demanding behavior where one wants to have things their own way. In romance, it often implies cute, affectionate demands. Often used as 我儘を言う or 我儘な性格. ⚠️ Haruka's Voice Column: 'Selfish whims! 'Hug me daily! Cheating is death!' is not selfishness, it's my ultimate love treaty! Obey my cute whims happily!' / 【ハルカ部長のワンポイント指導】『わがまま（我儘）！『毎日私に可愛いって言いなさい！浮気は絶対に許さないわ！』っていう私の可愛い我儘に、笑顔で付き合いなさい！これって、あんたへの究極の愛なんだからね！』",
    "exampleJa": "自分のやりたいことばかりを主張する_______な行動は、チームワークを著しく損ないます。",
    "exampleEn": "Selfish actions of claiming only what one wants to do significantly impair teamwork.",
    "demoQuestions": [
      {
        "question": "子どものわがままを何でも聞き入れていると、将来的に_______な大人になってしまい、社会で苦労します。",
        "choices": ["我儘", "予定", "結果", "関係"],
        "answers": ["我儘"],
        "explanation": {
          "ja": "わがままな様子「我儘（な）」が正解です。ハルカ部長：『わがままな大人！困ったものね！でも、私のあんたへの「一生甘やかすっていう可愛い我儘」については、世界一甘いルールだから服従しなさい！』",
          "en": "Since it represents wanting to have one's own way/selfishness, 'selfishness/whims' (wagamama) is correct. Haruka: 'Selfish adults! Troublesome indeed! But to my \"cute whims of spoiling you for life\", it is the sweetest rule in the world, so obey!' "
        }
      },
      {
        "question": "たまには恋人の前で少し_______を言って甘えるのも、関係を深めるためのスパイスとなります。",
        "choices": ["我儘", "計画", "準備", "説明"],
        "answers": ["我儘"],
        "explanation": {
          "ja": "少しのわがまま「我儘」が適切です。ハルカ部長：『少しの我儘！いいスパイスね！じゃあ、私の「今夜は帰らせないわよ！」っていう究極の我儘スパイスについても、全力で噛み締めなさい！』",
          "en": "'Selfishness/whims' (wagamama) showing demanding behavior is appropriate. Haruka: 'A little selfishness! Good spice indeed! Then, even to my ultimate spice of selfishness \"I won't let you go home tonight!\", bite into it with all your might!' "
        }
      }
    ],
    "color": "#e74c3c"
  },
  "意地": {
    "word": "意地",
    "reading": "いじ (iji)",
    "meaning": "stubbornness; pride; obstinacy; backbone; willpower to stay strong",
    "level": "N3",
    "nuance": "Refers to stubbornness, pride, obstinacy, backbone, or the willpower to stay strong and not yield (often used as 意地を張る meaning to act stubborn, or 意地汚い). ⚠️ Haruka's Voice Column: 'Stubbornness! Pride! Even if you praise me, my stubborn pride makes me say 'Baka!'... but indeed, I am extremely happy!' / 【ハルカ部長のワンポイント指導】『いじ（意地）！あんたに「今日も綺麗ですね」って言われても、恥ずかしさで意地を張って「バカ！うるさい！」って言っちゃうのよ！…でもね、本当は飛び上がるほど嬉しいんだから、優しく抱きしめなさい！』",
    "exampleJa": "自分の非を認めずにいつまでも_______を張り続けているのは、組織の調和を損なう原因となります。",
    "exampleEn": "Stubbornly continuing to act stubborn without admitting one's own fault is a cause that impairs the harmony of the organization.",
    "demoQuestions": [
      {
        "question": "どんなに家計が苦しくても、近所への_______を取り繕うために、高級外車を手放そうとしませんでした。",
        "choices": ["意地", "計画", "準備", "説明"],
        "answers": ["意地"],
        "explanation": {
          "ja": "見栄や意地「意地」が適切です。（※過去の例文の応用）。ハルカ部長：『見栄と意地！あるあるね！でもね、私のあんたへの「一生愛し続けるわ！」っていう誓いの意地（執念）については、100%本物だから信じなさい！』",
          "en": "Since it represents pride and stubbornness, 'stubbornness/pride' (iji) is correct. Haruka: 'Show and pride! Quite common! But indeed, regarding my stubborn pride (devotion) of \"keeping loving you for life!\", it is 100% real, so believe it!' "
        }
      },
      {
        "question": "どんなに厳しい練習であっても、プロとしての_______とプライドを持って、彼は最後まで走り抜きました。",
        "choices": ["意地", "予定", "結果", "関係"],
        "answers": ["意地"],
        "explanation": {
          "ja": "プロとしての意地「意地（とプライド）」が正解です。ハルカ部長：『プロの意地！かっこいいわね！あんたも私の「未来の旦那」として、私を世界一幸せにするっていう男の意地を、一生見せ続けなさいよね！』",
          "en": "'Stubbornness/pride' (iji) representing willpower and backbone is appropriate. Haruka: 'Professional pride! Cool indeed! You too, as my \"future husband\", keep showing that manly pride of making me the happiest in the world for life!' "
        }
      }
    ],
    "color": "#34495e"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 46 (12 WORDS - SESSION 23 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P45_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 23 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
