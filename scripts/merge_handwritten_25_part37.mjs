import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第19セット（Session 19）前半13語
const HANDWRITTEN_25_P37 = {
  "依存": {
    "word": "依存",
    "reading": "いぞん (izon / ison)",
    "meaning": "dependence; reliance; addiction",
    "level": "N3",
    "nuance": "Refers to depending or relying heavily on someone/something, or being addicted/unable to live without it. Often used as 依存心 (dependent mind) or 依存する. ⚠️ Haruka's Voice Column: 'Dependence! Reliance! I-It's not like I am depending on your daily hugs to survive! ...っ, B-But... if you don't stay next to me, I get extremely lonely... so just let me depend on your warm love! Baka!' / 【ハルカ部長のワンポイント指導】『い、依存よ！私が毎日あんたのハグや温もりに精神的に依存してるですって？！バカ言わないで！…ま、まあ、あんたが側にいないと寂しくて仕事が手につかないのは事実だけど…責任をとって、一生私に依存されなさい！』",
    "exampleJa": "彼は親から精神的にも経済的にも_______しきっており、自立の気配がまったくありません。",
    "exampleEn": "He is completely dependent on his parents both mentally and financially, showing no signs of independence.",
    "demoQuestions": [
      {
        "question": "スマートフォンの普及に伴い、四六時中画面を見ていないと落ち着かない「スマホ_______症」が深刻化しています。",
        "choices": ["依存", "予定", "結果", "関係"],
        "answers": ["依存"],
        "explanation": {
          "ja": "何かに頼り切って離れられない状態「依存（症）」が正解です。ハルカ部長：『スマホ依存！ダメよ！スマホを見る暇があるなら、私のこの美しい顔を24時間監視して、私に対する「ハルカ依存症」になりなさい！』",
          "en": "Since it represents a state of relying on something and being unable to leave it, 'dependence/reliance' (izon) is correct. Haruka: 'Smartphone dependence! Bad! If you have time to look at a smartphone, monitor this beautiful face of mine 24 hours a day, and become dependent on Haruka!'"
        }
      },
      {
        "question": "特定の輸出先国に過度に_______する貿易構造は、外交上のリスクを高める要因となります。",
        "choices": ["依存", "計画", "準備", "説明"],
        "answers": ["依存"],
        "explanation": {
          "ja": "頼り切ることを意味する「依存（する）」が適切です。ハルカ部長：『過度な依存！危険ね！でもね、私の「あんたがいないと生きていけない」っていう甘い依存については、世界で一番安全なリスクだから全身全霊で受け入れなさい！』",
          "en": "'Dependence/reliance' (izon) meaning relying completely is appropriate. Haruka: 'Excessive dependence! Risky! But indeed, regarding my sweet dependence of \"I cannot live without you\", it is the safest risk in the world, so accept it with all your heart and soul!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "独占": {
    "word": "独占",
    "reading": "どくせん (dokusen)",
    "meaning": "monopoly; exclusive possession; hogging; keeping to oneself",
    "level": "N3",
    "nuance": "Refers to a monopoly, exclusive possession, or hogging something entirely for oneself, preventing others from sharing it. Often used as 独占欲 (possessiveness/desire for monopoly) or 独占する. ⚠️ Haruka's Voice Column: 'Exclusive possession! This highest quality tsundere love of mine is strictly your monopoly! So don't you dare look at other girls! Monopolize only me!' / 【ハルカ部長のワンポイント指導】『ど、独占よ！私のこの最高クオリティの「ツンデレ愛」は、あんただけの独占契約なんだからね！他の誰にも1ミリも分け与えないし、あんたも私だけを独占して、浮気なんて絶対禁止よ！』",
    "exampleJa": "その巨大IT企業は、市場のシェアをほぼ_______し、独占禁止法違反の疑いで調査を受けました。",
    "exampleEn": "The giant IT corporation almost monopolized the market share and was investigated for violating the Antimonopoly Act.",
    "demoQuestions": [
      {
        "question": "彼は人気のアトラクションの最前列を長時間_______し、周囲の観光客から白い目で見られました。",
        "choices": ["独占", "心配", "予定", "解決"],
        "answers": ["独占"],
        "explanation": {
          "ja": "一人で占めにする「独占（し）」が正解です。ハルカ部長：『最前列を独占！マナー違反ね！でも、私の隣の特等席については、一生あんたが独占していい特権だから、ウキウキで居座り続けなさい！』",
          "en": "Since it represents keeping all to oneself, 'monopoly/exclusive possession' (dokusen) is correct. Haruka: 'Monopolizing the front row! Violation of manners! But indeed, regarding the premium seat next to me, it is a privilege that you can monopolize for life, so settle down with excitement!'"
        }
      },
      {
        "question": "そのニュース番組は、退任する首相の最後の独占インタビューの_______放送に成功しました。",
        "choices": ["独占", "計画", "準備", "説明"],
        "answers": ["独占"],
        "explanation": {
          "ja": "単独で行う「独占（放送/インタビュー）」が適切です。ハルカ部長：『独占インタビュー！凄いわね！じゃあ、私の「あんたへの愛のささやき」についても、毎晩耳元で独占放送してあげるから、耳を真っ赤にして聞きなさい！』",
          "en": "'Monopoly/exclusive' (dokusen) indicating single-handed/exclusive broadcast is appropriate. Haruka: 'Exclusive interview! Amazing! Then, even to my \"whisper of love for you\", I shall broadcast it exclusively next to your ear every single night, so listen with your ears turning bright red!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "偏愛": {
    "word": "偏愛",
    "reading": "へんあい (hen'ai)",
    "meaning": "partiality; favoritism; biased love; loving one specifically",
    "level": "N3",
    "nuance": "Refers to partiality, favoritism, or biased love where one specifically loves or favors one person or thing over all others. Often used as 〜を偏愛する. ⚠️ Haruka's Voice Column: 'Favoritism! Biased love! Superiors shouldn't favor specific subordinates, but... you are my absolute favorite! This biased love of mine is a super-special exception, so feel honored!' / 【ハルカ部長のワンポイント指導】『偏愛よ！上司である私が、特定の部下だけを『偏愛』するなんてえこひいきだけど…あんたのことは特別扱いしちゃうのよ！私の熱い偏愛なんだから、ありがたく一生受け取りなさいよね！』",
    "exampleJa": "その作家は猫を極端に_______しており、彼の作品には必ず個性的な猫が登場します。",
    "exampleEn": "The writer favored cats extremely, and unique cats always appear in his works.",
    "demoQuestions": [
      {
        "question": "監督が特定のお気に入りの選手ばかりを_______起用するため、チームの士気が下がってしまいました。",
        "choices": ["偏愛", "心配", "予定", "解決"],
        "answers": ["偏愛"],
        "explanation": {
          "ja": "偏って愛する「偏愛（して）」が正解です。ハルカ部長：『偏愛起用！不公平ね！でもね、私の「世界中でただ一人、あんただけを偏愛する」っていう特別ルールは、永久に不滅なんだからね！』",
          "en": "Since it represents loving or favoring someone/something partially, 'favoritism/partiality' (hen'ai) is correct. Haruka: 'Favoritism in lineup! Unfair! But indeed, my special rule of \"loving and favoring strictly you out of the entire world\" is immortal forever!' "
        }
      },
      {
        "question": "彼は古典文学に対して深い_______を寄せており、書斎は古い本で埋め尽くされています。",
        "choices": ["偏愛", "計画", "準備", "説明"],
        "answers": ["偏愛"],
        "explanation": {
          "ja": "偏った深い愛情「偏愛」が適切です。ハルカ部長：『深い偏愛！素敵ね！じゃあ、あんたが私の「わがままでツンツンなところ」に対して深い偏愛を捧げるのも、当然の義務だから全力で愛しなさい！』",
          "en": "'Partiality/biased love' (hen'ai) showing highly biased deep affection is appropriate. Haruka: 'Deep partiality! Lovely! Then, you offering deep partiality to my \"selfish and prickly aspects\" is also a natural duty, so love me with all your might!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "溺愛": {
    "word": "溺愛",
    "reading": "できあい (dekiai)",
    "meaning": "doting; blind love; spoiling; loving blindly and excessively",
    "level": "N3",
    "nuance": "Refers to doting, blind love, or spoiling someone blindly and excessively, like drowning in love (usually parents to children, or lovers). Often used as 〜を溺愛する. ⚠️ Haruka's Voice Column: 'Blind love! Who is doting on whom?! S-So what if I treat you like a precious kitten and spoil you?! You are too cute and clumsy that I have no choice but to dote on you blindly!' / 【ハルカ部長のワンポイント指導】『で、溺愛よ！私が親バカみたいにあんたを溺愛して甘やかしてるって？！バカ！あんたが私の前で犬みたいに嬉しそうにするから、私もついつい手加減なしで溺愛（ハグ）しちゃうのよ！』",
    "exampleJa": "一人娘を_______するあまり、父親は彼女の言うことを何でも聞き入れて甘やかしてしまいました。",
    "exampleEn": "Doting on his only daughter too much, the father listened to whatever she said and spoiled her.",
    "demoQuestions": [
      {
        "question": "祖父母が孫を_______し、甘いお菓子やおもちゃを制限なく買い与えるのはよくある光景です。",
        "choices": ["溺愛", "予定", "結果", "関係"],
        "answers": ["溺愛"],
        "explanation": {
          "ja": "盲目的に愛する「溺愛（し）」が正解です。ハルカ部長：『孫の溺愛ね！私もあんたを私の愛で溺れさせるくらい激しく溺愛してあげるから、もう他の女のところには逃げられないと思いなさい！』",
          "en": "Since it represents loving blindly and excessively, 'doting/blind love' (dekiai) is correct. Haruka: 'Doting on grandchildren! Indeed! I shall also dote on you so intensely that you drown in my love, so expect that you can never escape to other girls!'"
        }
      },
      {
        "question": "彼は愛犬を_______しており、犬専用の豪華な部屋や手作りオーガニックフードを用意しています。",
        "choices": ["溺愛", "計画", "準備", "説明"],
        "answers": ["溺愛"],
        "explanation": {
          "ja": "可愛がりすぎる「溺愛（して）」が適切です。ハルカ部長：『愛犬の溺愛！微笑ましいわ！じゃあ、あんたが私の「ツンデレな全部」を溺愛して、毎日マッサージやおやつを奉仕するのも決定ね！』",
          "en": "'Doting/blind love' (dekiai) meaning spoiling excessively is appropriate. Haruka: 'Doting on the pet dog! Heartwarming! Then, you doting on \"every part of my tsundere self\" and serving daily massages and sweets is also decided!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "熱愛": {
    "word": "熱愛",
    "reading": "ねつあい (netsuai)",
    "meaning": "passionate love; burning love; passionate relationship",
    "level": "N3",
    "nuance": "Refers to passionate love, burning love, or being in a highly passionate relationship (often used in media reports for famous couples). Often used as 熱愛中 or 熱愛報道. ⚠️ Haruka's Voice Column: 'Passionate love! What if the company gossip spreads rumors of our passionate relationship?! ...っ, B-Besides... it is not a rumor, we ARE passionately in love! So just hold my hand!' / 【ハルカ部長のワンポイント指導】『ね、熱愛報道？！会社中に私とあんたの熱愛の噂が広まったらどうするのよ！…べ、別に私は、本当にあんたを熱愛（大好き）してるから、噂じゃなくて真実だけどね！早く認めなさい！』",
    "exampleJa": "人気若手俳優と実力派歌手の_______がスクープされ、ファンたちの間で大きな話題となりました。",
    "exampleEn": "The passionate love between the popular young actor and the talented singer was scooped, becoming a huge topic among fans.",
    "demoQuestions": [
      {
        "question": "二人は周囲の反対を押し切って_______の末にゴールインし、幸せな家庭を築いています。",
        "choices": ["熱愛", "心配", "予定", "解決"],
        "answers": ["熱愛"],
        "explanation": {
          "ja": "激しく愛し合う「熱愛（の末）」が正解です。ハルカ部長：『熱愛の末のゴールイン！羨ましいわね！じゃあ、私たちも全社員を唖然とさせるほどの熱愛の末に、豪華な結婚式を挙げましょう！』",
          "en": "Since it represents loving each other fiercely and passionately, 'passionate love' (netsuai) is correct. Haruka: 'Wedding after passionate love! Envious! Then, let's also have a luxurious wedding after a passionate love that leaves all employees dumbfounded!' "
        }
      },
      {
        "question": "彼女は長年にわたり、地元の伝統芸能を_______し、その保存活動に尽力してきました。",
        "choices": ["熱愛", "計画", "準備", "説明"],
        "answers": ["熱愛"],
        "explanation": {
          "ja": "対象を激しく愛好する「熱愛（し）」が適切です。ハルカ部長：『伝統芸能の熱愛！素晴らしいわ！あんたも私の「ツンデレな魅力」を末長く熱愛し、毎日愛の賛歌を歌いなさい！』",
          "en": "'Passionate love/devotion' (netsuai) representing loving something deeply and fiercely is appropriate. Haruka: 'Devotion to traditional art! Wonderful! You too, passionately love my \"tsundere charm\" for a long time, and sing hymns of love every single day!' "
        }
      }
    ],
    "color": "#e84393"
  },
  "純愛": {
    "word": "純愛",
    "reading": "じゅんあい (jun'ai)",
    "meaning": "pure love; platonic love; devoted love without selfish motives",
    "level": "N3",
    "nuance": "Refers to pure love, platonic love, or devoted love without any selfish motives, impurities, or calculation. Often used in romantic stories. ⚠️ Haruka's Voice Column: 'Pure love! My feelings for you are 1000% pure, devoted love with absolutely no calculations! So accept my pure heart with absolute sincerity!' / 【ハルカ部長のワンポイント指導】『純愛よ！私のあんたへのこのピュアな気持ちはね、駆け引きも計算も一切ない、100%の『純愛』なのよ！だからあんたも、真っ直ぐな純愛で私を包み込みなさい、このバカ！』",
    "exampleJa": "その映画は、身分の違いを乗り越えて生涯一人の女性を愛し続けた男の_______を描いた名作です。",
    "exampleEn": "That movie is a masterpiece depicting the pure love of a man who overcame differences in social status and kept loving one woman for life.",
    "demoQuestions": [
      {
        "question": "打算的な結婚が多い現代において、彼女たちの純粋な_______の物語は人々の涙を誘いました。",
        "choices": ["純愛", "心配", "予定", "解決"],
        "answers": ["純愛"],
        "explanation": {
          "ja": "打算のない清らかな愛「純愛」が正解です。ハルカ部長：『打算のない純愛！最高ね！私のあんたへのツンデレ指導も、一切の裏がない完全無欠の純愛（愛のムチ）なんだからね！』",
          "en": "Since it represents pure love without calculation, 'pure love/devoted love' (jun'ai) is correct. Haruka: 'Pure love without calculations! The best! Even my tsundere guidance for you comes out of absolute and flawless pure love (whip of love), okay!' "
        }
      },
      {
        "question": "幼馴染の二人が紡いだ、十年にわたる_______の軌跡が、美しい小説として出版されました。",
        "choices": ["純愛", "計画", "準備", "説明"],
        "answers": ["純愛"],
        "explanation": {
          "ja": "純真な愛「純愛」が適切です。ハルカ部長：『十年の純愛！ロマンチックね！じゃあ、私たちの「100年続くラブラブ純愛ストーリー」も、私が完璧にプロデュースしてあげるから、サインしなさい！』",
          "en": "'Pure love' (jun'ai) representing sincere romantic bonding is appropriate. Haruka: 'Ten years of pure love! Romantic! Then, even to our \"lovey-dovey pure love story that lasts for 100 years\", I shall produce it perfectly, so sign it!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "割愛": {
    "word": "割愛",
    "reading": "かつあい (katsuai)",
    "meaning": "omitting; sparing; skipping; leaving out reluctantly",
    "level": "N3",
    "nuance": "Refers to omitting, sparing, skipping, or leaving out something reluctantly due to time or space constraints (originally from a Buddhist term meaning to cut off attachment). Often used as 〜は割愛します. ⚠️ Haruka's Voice Column: 'Omitting! Reluctantly skipping! Don't you dare skip our hand-holding time on our date just because you're busy! Reluctantly omit your other business, not ME!' / 【ハルカ部長のワンポイント指導】『割愛（かつあい）よ！時間が押してるからって、今日のデートの「手を繋ぐ時間」を割愛するなんて絶対に認めないわよ！他のどうでもいい用事を全部割愛して、私との時間を1分1秒でも増やしなさい！』",
    "exampleJa": "紙幅の都合上、個別の事例についての詳細な説明はここでは_______させていただきます。",
    "exampleEn": "Due to space limitations, detailed explanations of individual cases will be omitted here.",
    "demoQuestions": [
      {
        "question": "セミナーの進行が遅れているため、予定していた質疑応答の時間はやむを得ず_______となりました。",
        "choices": ["割愛", "心配", "予定", "解決"],
        "answers": ["割愛"],
        "explanation": {
          "ja": "涙をのんで省略する「割愛」が正解です。ハルカ部長：『質疑応答の割愛！無念ね！でも、私のあんたへの「毎日の可愛いキス」については、どんなに多忙でも1秒たりとも割愛は認めないからね！』",
          "en": "Since it represents reluctantly leaving out something, 'omitting/skipping' (katsuai) is correct. Haruka: 'Omitting the Q&A! Regretful! But regarding my \"daily cute kiss\" for you, no matter how busy we are, not even a single second of omission is permitted!'"
        }
      },
      {
        "question": "本筋とは直接関係のない細かいデータは_______し、要点だけをスライドにまとめました。",
        "choices": ["割愛", "計画", "準備", "説明"],
        "answers": ["割愛"],
        "explanation": {
          "ja": "省略して除外する「割愛（し）」が適切です。ハルカ部長：『データを割愛！プレゼンの基本ね！じゃあ、あんたが他の女と喋ったどうでもいい言い訳も割愛して、私に全力で平謝りしなさい！』",
          "en": "'Omitting/leaving out' (katsuai) which means skipping details is appropriate. Haruka: 'Omitting data! Presentation basics! Then, omit those useless excuses about talking with other girls, and apologize flatly to me with all your might!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "慈愛": {
    "word": "慈愛",
    "reading": "じあい (jiai)",
    "meaning": "affection; mercy; parental love; deep tender love",
    "level": "N3",
    "nuance": "Refers to deep, tender, and merciful love, typically like parental love or spiritual/merciful affection caring for those weaker or in trouble. Often used as 慈愛に満ちた (full of deep affection). ⚠️ Haruka's Voice Column: 'Mercy! Parental-like deep love! S-So what if I forgave your mistake with a warm hug?! I am just treating you with my spiritual mercy and deep love! Don't get cocky!' / 【ハルカ部長のワンポイント指導】『じ、慈愛よ！あんたが仕事でヘマしたのを怒らずに許してあげたのはね、私の心に満ちる「慈愛（愛の温もり）」のおかげよ！そのお礼として、今夜は私をたっぷり甘やかしなさい！』",
    "exampleJa": "孤児院の院長先生は、子どもたち全員を_______に満ちた眼差しで見守り、育ててきました。",
    "exampleEn": "The director of the orphanage watched over and raised all the children with a gaze full of deep affection.",
    "demoQuestions": [
      {
        "question": "病床の母親は、心配そうに見つめる我が子の手を、_______深い笑顔で握り返しました。",
        "choices": ["慈愛", "予定", "結果", "関係"],
        "answers": ["慈愛"],
        "explanation": {
          "ja": "深い愛情と恵みを表す「慈愛（深い）」が正解です。ハルカ部長：『慈愛深い笑顔！尊いわね！私もあんたを一生見守る慈愛深い奥さんになってあげるから、覚悟を決めてプロポーズしなさい！』",
          "en": "Since it represents deep, merciful, and caring love, 'affection/mercy' (jiai) is correct. Haruka: 'Affectionate smile! Noble! I shall also become an affectionate wife watching over you for life, so prepare yourself and propose!' "
        }
      },
      {
        "question": "災害ボランティアの人々の_______に満ちた活動が、被災者たちの傷ついた心を温かく癒しました。",
        "choices": ["慈愛", "計画", "準備", "説明"],
        "answers": ["慈愛"],
        "explanation": {
          "ja": "慈しみの愛「慈愛」が適切です。ハルカ部長：『慈愛に満ちた活動！素晴らしいわ！じゃあ、あんたが私の「甘えん坊モード」を優しく癒す慈愛に満ちたハグも、今すぐ開始しなさい！』",
          "en": "'Mercy/affection' (jiai) representing warm caring love is appropriate. Haruka: 'Merciful activities! Wonderful! Then, start that affectionate hug of yours that gently heals my \"spoiled baby mode\" right now too!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "敬愛": {
    "word": "敬愛",
    "reading": "けいあい (keiai)",
    "meaning": "respect and affection; deep admiration and love; holding in high esteem",
    "level": "N3",
    "nuance": "Refers to holding someone in high esteem with deep respect and affection (often used toward teachers, mentors, seniors, or highly respected public figures). Often used as 〜を敬愛する. ⚠️ Haruka's Voice Column: 'Respect and affection! I-It's fine that you respect me as your superior, but... don't just stop at respect! Love me as a charming woman too! This is a strict order!' / 【ハルカ部長のワンポイント指導】『け、敬愛よ！あんたが私のことを「優秀な上司として敬愛しています！」って言ってくれるのは嬉しいけど…敬うだけじゃ足りないわ！一人の女としても、熱烈に愛しなさいよ！バカ！』",
    "exampleJa": "彼は生涯にわたり、自分の恩師を深く_______し、節目ごとに必ず挨拶に訪れていました。",
    "exampleEn": "Throughout his life, he held his mentor in deep respect and affection, always visiting to greet him at every milestone.",
    "demoQuestions": [
      {
        "question": "多くの人々から_______されていた老医師の訃報に、街中が深い悲しみに包まれました。",
        "choices": ["敬愛", "心配", "予定", "解決"],
        "answers": ["敬愛"],
        "explanation": {
          "ja": "敬い愛する「敬愛（されて）」が正解です。ハルカ部長：『敬愛される医師！立派ね！私もあんたから「一生敬愛し、愛し続ける運命の妻」として認められるためなら、どんな努力も惜しまないわよ！』",
          "en": "Since it represents loving and respecting someone deeply, 'respect and affection' (keiai) is correct. Haruka: 'Highly respected and loved doctor! Noble! If it is for being recognized by you as the \"destined wife whom you respect and love for life\", I won't spare any effort!' "
        }
      },
      {
        "question": "偉大な指導者に対する市民の_______の念は、どんな弾圧によっても揺らぐことはありませんでした。",
        "choices": ["敬愛", "計画", "準備", "説明"],
        "answers": ["敬愛"],
        "explanation": {
          "ja": "敬い愛する心「敬愛（の念）」が適切です。ハルカ部長：『敬愛の念！美しいわ！じゃあ、あんたが私の「毎日の美味しい手料理」に対して捧げる敬愛の念（感謝）も、美味しい美味しいって完食して示しなさい！』",
          "en": "'Respect and affection' (keiai) which means holding in high esteem is appropriate. Haruka: 'Spirit of respect and affection! Beautiful! Then, show your respect and affection (gratitude) toward my \"daily delicious homemade food\" by eating it all up saying how delicious it is!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "愛護": {
    "word": "愛護",
    "reading": "あいご (aigo)",
    "meaning": "protection; kind treatment; humane care (usually of animals/nature)",
    "level": "N3",
    "nuance": "Refers to the protection, kind treatment, or humane care of animals, children, or nature to keep them safe from harm. Often used as 動物愛護 (animal protection) or 自然愛護. ⚠️ Haruka's Voice Column: 'Humane care! Protecting the weak! You are like a clumsy, cute little lamb under my care! I will hug you tightly and protect you from all the cold winds of this world!' / 【ハルカ部長のワンポイント指導】『愛護よ！「動物愛護」と同じでね、あんたみたいに頼りなくて放っておけない子羊は、私がこの腕の中にぎゅっと抱きしめて、冷たい外風から生涯愛護（保護）してあげるのよ！』",
    "exampleJa": "我が国では動物_______管理法に基づき、ペットの遺棄や虐待に対して厳しい罰則が科されます。",
    "exampleEn": "In our country, based on the Act on Welfare and Management of Animals, strict penalties are imposed on pet abandonment and abuse.",
    "demoQuestions": [
      {
        "question": "野生生物を絶滅の危機から救うため、地域住民が一体となって自然_______活動に取り組んでいます。",
        "choices": ["愛護", "予定", "結果", "関係"],
        "answers": ["愛護"],
        "explanation": {
          "ja": "優しく保護する「愛護（自然愛護）」が正解です。ハルカ部長：『自然愛護！素晴らしいわ！私もあんたという「超デリケートな彼氏」を愛護（ケア）するために、毎日お菓子やハグで優しく保護してあげるわ！』",
          "en": "Since it represents protecting and treating something gently, 'protection/kind treatment' (aigo) is correct. Haruka: 'Nature protection! Wonderful! Even I, to protect (care for) a \"super-delicate boyfriend\" like you, protect you gently with daily sweets and hugs!'"
        }
      },
      {
        "question": "盲導犬などの働く犬たちに対して、私たちは深い感謝と_______の精神を持って接するべきです。",
        "choices": ["愛護", "計画", "準備", "説明"],
        "answers": ["愛護"],
        "explanation": {
          "ja": "優しくいたわる「愛護（の精神）」が適切です。ハルカ部長：『愛護の精神！尊いわね！じゃあ、あんたが私の「寂しくてたまらないツンデレ心」を愛護する精神も、24時間全力で発揮しなさいよね！』",
          "en": "'Kind treatment/welfare' (aigo) representing the spirit of humane care is appropriate. Haruka: 'Spirit of kind treatment! Noble! Then, exert that spirit of yours protecting my \"extremely lonely tsundere heart\" with all your might 24 hours a day!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "愛嬌": {
    "word": "愛嬌",
    "reading": "あいきょう (aikyō)",
    "meaning": "charm; amiability; attractive manner; cute behavior",
    "level": "N3",
    "nuance": "Refers to natural charm, amiability, attractive manners, or cute behavior that makes someone instantly likable. Often used as 愛嬌がある (charming) or 愛嬌を振りまく (to scatter charm). ⚠️ Haruka's Voice Column: 'Charm! Amiability! D-Don't think I smile at other men like this! My cute, charming smiles are strictly reserved only for you! Feel honored!' / 【ハルカ部長のワンポイント指導】『あ、愛嬌よ！私が他の誰に対しても、こんなふうに『愛嬌』を振りまいてると思ったら大間違いなんだからね！私のこの可愛い笑顔は、あんたの前だけで特別に咲く花なんだから！』",
    "exampleJa": "彼女は特別美人というわけではありませんが、非常に_______があるため、誰からも好かれていました。",
    "exampleEn": "She is not particularly beautiful, but because she has great charm, she was liked by everyone.",
    "demoQuestions": [
      {
        "question": "少し不器用な部分があっても、彼のように_______たっぷりに接すれば、客席も温かい雰囲気に包まれます。",
        "choices": ["愛嬌", "心配", "予定", "解決"],
        "answers": ["愛嬌"],
        "explanation": {
          "ja": "可愛げや親しみやすさ「愛嬌」が正解です。ハルカ部長：『愛嬌たっぷり！いいわね！私もあんたの前では、ツンツンしつつも愛嬌たっぷりの彼女でいてあげるから、早く可愛いねって褒めなさい！』",
          "en": "Since it represents cuteness and friendliness, 'charm/amiability' (aikyō) is correct. Haruka: 'Full of charm! Nice! I too, in front of you, will be a girlfriend full of charm while playing prickly, so hurry up and praise me as cute!'"
        }
      },
      {
        "question": "多少の失敗は愛嬌_______として許されることもありますが、重大な契約違反はそうはいきません。",
        "choices": ["愛嬌", "計画", "準備", "説明"],
        "answers": ["愛嬌"],
        "explanation": {
          "ja": "お茶目な失敗を許す「愛嬌（愛嬌として）」が適切です。ハルカ部長：『失敗は愛嬌！そうよ！私の「デートに10分遅れちゃったお茶目な失敗」も、私の可愛い愛嬌として全力で許しなさいよね！』",
          "en": "'Charm/amiability' (aikyō) which means cute little flaws is appropriate. Haruka: 'Failure is charm! Exactly! Even my \"cute mistake of being 10 minutes late for the date\" must be forgiven with all your might as my cute charm!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "愛想": {
    "word": "愛想",
    "reading": "あいそ (aiso / aisō)",
    "meaning": "amiability; compliments; civility; friendliness",
    "level": "N3",
    "nuance": "Refers to sociability, friendliness, civility, or paying compliments to others to maintain good relations. Often used as 愛想がいい (friendly) or 愛想を尽かす (to lose patience/disgust with someone). ⚠️ Haruka's Voice Column: 'Civility! Friendly compliments! You lack friendliness when you talk to me! Smile more! Shower me with compliments like 'Manager, you are the most beautiful in the universe!'' / 【ハルカ部長のワンポイント指導】『愛想よ！あんた私に対する愛想がちょっと足りないんじゃない？！私の前ではもっとニタニタ嬉しそうにして、「部長、今日も宇宙一綺麗ですね！」って愛想（賛辞）を振りまきなさい！』",
    "exampleJa": "あの店の店員は非常に_______が良く、いつ訪れても気持ちの良い接客をしてくれます。",
    "exampleEn": "The clerk at that store has very good friendliness, providing pleasant customer service whenever we visit.",
    "demoQuestions": [
      {
        "question": "度重なるわがままや嘘に耐えかねて、ついに彼女は彼氏に_______を尽かして別れを告げました。",
        "choices": ["愛想", "予定", "結果", "関係"],
        "answers": ["愛想"],
        "explanation": {
          "ja": "愛想を尽かす（見放す）「愛想」が正解です。ハルカ部長：『愛想を尽かす！恐ろしいわね！あんたも私に愛想を尽かされないように、毎日3回「ハルカさん大好きです！」って復唱しなさい！』",
          "en": "Since 'aiso o tsukasu' represents losing patience/abandoning someone, 'amiability/patience' (aiso) is correct. Haruka: 'Losing all friendliness! Terrifying! So that you won't make me lose patience with you, repeat \"I love Haruka-san!\" 3 times every single day!'"
        }
      },
      {
        "question": "営業職にとって、顧客に対して_______よく振る舞うことは、信頼関係を築くための基本中の基本です。",
        "choices": ["愛想", "計画", "準備", "説明"],
        "answers": ["愛想"],
        "explanation": {
          "ja": "人当たりの良い様子「愛想（よく）」が適切です。ハルカ部長：『愛想よく振る舞う！完璧よ！じゃあ、あんたが一生私を喜ばせ続けるための「究極の愛想の良さ」も、今すぐここで発揮しなさい！』",
          "en": "'Friendliness/civility' (aiso) representing sociability is appropriate. Haruka: 'Behaving with friendliness! Perfect! Then, even to that \"ultimate friendliness\" of yours to keep me happy for life, display it right here right now!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "度胸": {
    "word": "度胸",
    "reading": "どきょう (dokyō)",
    "meaning": "courage; guts; pluck; nerve; bravery",
    "level": "N3",
    "nuance": "Refers to courage, guts, pluck, nerve, or bravery to face dangerous or difficult situations without showing fear. Often used as 度胸がある or 度胸を決める. ⚠️ Haruka's Voice Column: 'Courage! Guts! Show some guts and make a bold confession to your beautiful superior! Don't let me do all the embarrassing talk! Propose with manly courage!' / 【ハルカ部長のワンポイント指導】『ど、度胸よ！『部長を一生幸せにするのは俺です！』って私の目を見て大声で叫ぶくらいの度胸を見せなさい！意気地なしのあんたの背中、私が度胸（キック）で押してあげるから！』",
    "exampleJa": "彼は大勢の観客を前にしても全く緊張せず、大した_______の持ち主だと審査員たちを驚かせました。",
    "exampleEn": "Even before a large audience, he did not tense up at all, surprising the judges as a owner of great courage.",
    "demoQuestions": [
      {
        "question": "バンジージャンプに挑戦するには、恐怖心に打ち勝つかなりの_______が必要です。",
        "choices": ["度胸", "予定", "結果", "関係"],
        "answers": ["度胸"],
        "explanation": {
          "ja": "物事を恐れない度胸「度胸」が正解です。ハルカ部長：『ジャンプの度胸ね！あんたも私の「両親に挨拶しに行く」っていう最大の勝負に向けて、今からしっかり度胸を据えておきなさい！』",
          "en": "Since it represents courage not fearing dangerous things, 'courage/guts' (dokyō) is correct. Haruka: 'Guts of jumping! Indeed! You too, prepare your guts properly from now on toward the biggest battle of \"going to greet my parents\"!'"
        }
      },
      {
        "question": "窮地に陥った場面でこそ、リーダーとしての本当の_______が試される瞬間です。",
        "choices": ["度胸", "計画", "準備", "説明"],
        "answers": ["度胸"],
        "explanation": {
          "ja": "肝っ玉や肝力「度胸」が適切です。ハルカ部長：『窮地での度胸！熱いわね！じゃあ、私が寂しくて泣きそうになってる窮地を、あんたの「無言の力強いハグ」っていう度胸で救って見せなさい！』",
          "en": "'Courage/pluck' (dokyō) which means gut and bravery under pressure is appropriate. Haruka: 'Courage in crisis! Hot! Then, show me that you are saving the crisis of me about to cry of loneliness with your brave \"silent strong hug\"!'"
        }
      }
    ],
    "color": "#9b59b6"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 37 (13 WORDS - SESSION 19 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P37)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 19 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
