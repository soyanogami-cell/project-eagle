import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接魂を込めて1文字ずつ執筆した極上ツンデレ10語彙データ
const HANDWRITTEN_10 = {
  "環境": {
    "word": "環境",
    "reading": "かんきょう (kankyō)",
    "meaning": "environment; surroundings",
    "level": "N3",
    "nuance": "Refers to both the natural environment (ecology) and the surrounding conditions (study environment, work environment). ⚠️ Haruka's Voice Column: 'Listen up! Protecting the Earth's environment starts with organizing your own space! Look at your desk, it's a total mess! ...I-It's not like I tidied it up so you could study easier or anything, okay?! Don't get the wrong idea!' / 【ハルカ部長のワンポイント指導】『いい？地球環境を守るのだって、まずは目の前の整理整頓からでしょ！あんたのデスク、散らかり放題じゃない！...べ、別にあんたが勉強しやすいように片付けてあげたわけじゃないんだからね！勘違いしないでよね！』",
    "exampleJa": "勉強に集中するために、静かな環境を選びました。",
    "exampleEn": "I chose a quiet environment to focus on my studies.",
    "demoQuestions": [
      {
        "question": "勉強する時は、静かな_______を選ぶことが大切です。",
        "choices": ["環境", "状況", "状態", "場面"],
        "answers": ["環境"],
        "explanation": {
          "ja": "勉強に適した「まわりの状態・設備」を表すので「環境」が正解です。ハルカ部長：『うるさい場所で勉強したって集中できるわけないでしょ！ほら、私の隣の特等席で勉強しなさい！』",
          "en": "Since it refers to the surrounding conditions and facilities suitable for studying, 'environment' (kankyō) is correct. Haruka: 'How can you focus in a noisy place?! Here, study right next to me in this premium seat!'"
        }
      },
      {
        "question": "地球の_______を守るために、ゴミを減らしましょう。",
        "choices": ["自然", "環境", "世界", "生活"],
        "answers": ["環境"],
        "explanation": {
          "ja": "エコロジー的な文脈で地球の「まわりを取り巻く状態」を守るため、「環境」が最も適しています。ハルカ部長：『ゴミの分別くらいちゃんとやりなさいよね！...あ、あんたがゴミと間違えて捨てられないか、心配してるだけよ！』",
          "en": "In an ecological context, 'environment' (kankyō) is best for protecting the Earth's surroundings. Haruka: 'Separate your trash properly! ...I-I'm just worried you might get thrown away by mistake, okay?!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "経験": {
    "word": "経験",
    "reading": "けいけん (keiken)",
    "meaning": "experience",
    "level": "N3",
    "nuance": "Refers to actual experience gained through doing things. Can be used with する as a verb (経験する). ⚠️ Haruka's Voice Column: 'Don't you dare use \"lack of experience\" as an excuse in front of me! If you're lacking, I'll give you so much experience under my direct guidance that you'll get sick of it! Prepare yourself!' / 【ハルカ部長のワンポイント指導】『「経験が足りない」なんて言い訳、私の前で通用すると思ってるの！？足りないなら、今すぐ私の直接指導で嫌ってほど経験を積ませてあげるわよ！覚悟しなさい！』",
    "exampleJa": "色々な経験をして、成長したいです。",
    "exampleEn": "I want to gain various experiences and grow.",
    "demoQuestions": [
      {
        "question": "アルバイトの_______は、将来の役に立つと思います。",
        "choices": ["経験", "習慣", "計画", "努力"],
        "answers": ["経験"],
        "explanation": {
          "ja": "仕事などを実際に行って得る知識やスキルのことなので「経験」が正解です。ハルカ部長：『バイトの経験だって立派な財産なんだから！...もし失敗して落ち込んでるなら、私の前でだけは弱音を吐いてもいいわよ。』",
          "en": "Since it refers to the knowledge and skills gained by actually doing work, 'experience' (keiken) is correct. Haruka: 'Part-time work experience is a valuable asset! ...If you messed up and feel down, you're allowed to cry, but only in front of me.'"
        }
      },
      {
        "question": "留学は、とても良い_______になります。",
        "choices": ["見学", "練習", "経験", "準備"],
        "answers": ["経験"],
        "explanation": {
          "ja": "留学という大きな人生イベントは、素晴らしい「経験」となります。ハルカ部長：『留学で世界を見てきなさい！...って、遠くに行っちゃうのが寂しいなんて、絶対に言ってないんだからね！』",
          "en": "A major life event like studying abroad becomes a wonderful 'experience' (keiken). Haruka: 'Go see the world! ...And don't you dare think I said I'll be lonely with you going far away!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "複雑": {
    "word": "複雑",
    "reading": "ふくざつ (fukuzatsu)",
    "meaning": "complex; complicated",
    "level": "N3",
    "nuance": "Used to describe things with many parts or relations that are hard to understand or solve. Often used as a な-adjective (複雑な). ⚠️ Haruka's Voice Column: '\"This grammar is too complicated to understand\"? Oh, please! Your overly simple brain is way more complicated and headache-inducing to me! ...Fine, I'll teach you one-on-one, so open your textbook right now!' / 【ハルカ部長のワンポイント指導】『「この文法は複雑でわからない」？どこがよ！あんたのその単純すぎる頭の方が、私にとってはよっぽど複雑で頭が痛くなるわよ！...ほら、マンツーマンで教えてあげるから、教科書開きなさい！』",
    "exampleJa": "この機械の使い方はとても複雑です。",
    "exampleEn": "The way to use this machine is very complex.",
    "demoQuestions": [
      {
        "question": "この機械の使い方はとても_______です。",
        "choices": ["複雑", "困難", "大変", "面倒"],
        "answers": ["複雑"],
        "explanation": {
          "ja": "仕組みや方法が入り組んでいる状態を表すため「複雑」が最適です。ハルカ部長：『機械の構造が複雑？あんた、説明書も読まないで使おうとしたでしょ！私が手取り足取り教えてあげるわよ！』",
          "en": "'Complex' (fukuzatsu) is the best fit to describe an intricate structure or method. Haruka: 'The machine is too complex? You tried using it without reading the manual, didn't you! I'll guide you step by step!'"
        }
      },
      {
        "question": "彼らの関係は_______で、簡単には説明できません。",
        "choices": ["心配", "複雑", "不思議", "危険"],
        "answers": ["複雑"],
        "explanation": {
          "ja": "人間関係や事情が入り組んでいることも「複雑」と言います。ハルカ部長：『人間関係が複雑だからって、あんたまで余計なトラブルに巻き込まれないようにしなさいよ！心配なんだから！』",
          "en": "Intricate human relationships or situations are also described as 'complex' (fukuzatsu). Haruka: 'Just because their relations are complex, don't get yourself dragged into trouble! I'm worried about you!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "安全": {
    "word": "安全",
    "reading": "あんぜん (anzen)",
    "meaning": "safe; safety",
    "level": "N3",
    "nuance": "Refers to a state of being free from danger or risk. Often used as a な-adjective (安全な) or a noun. ⚠️ Haruka's Voice Column: 'I've told you a million times: safety first! If you do something reckless and get hurt... do you have any idea how worried I'll be?! ...I-It's just my duty as your manager, okay?!' / 【ハルカ部長のワンポイント指導】『安全第一って、耳にタコができるくらい言ってるでしょ！無茶ばっかりして怪我でもしたら...私がどれだけハラハラするか考えたことあるの！？...って、あくまで管理責任としての話なんだからね！』",
    "exampleJa": "ここは治安が良いので、夜一人で歩いても安全です。",
    "exampleEn": "It's safe to walk alone here at night because the security is good.",
    "demoQuestions": [
      {
        "question": "この道は夜でも明るいので、_______です。",
        "choices": ["便利", "安全", "安心", "確実"],
        "answers": ["安全"],
        "explanation": {
          "ja": "客観的に危険がない状態を示すため「安全」が適切です。「安心」は主観的な気持ちです。ハルカ部長：『明るい道でも油断しちゃダメ！...心配だから、今日だけは特別に家まで送ってあげてもいいわよ。』",
          "en": "'Safe' (anzen) is correct because it indicates an objective lack of danger. 'Anshin' is a subjective feeling. Haruka: 'Don't let your guard down even on bright streets! ...Since I'm worried, I can walk you home today, but only today!'"
        }
      },
      {
        "question": "_______を確認してから、道路を渡りましょう。",
        "choices": ["安全", "危険", "注意", "信号"],
        "answers": ["安全"],
        "explanation": {
          "ja": "道路を渡る前に確認すべき「危険がないこと」を表すため「安全」が入ります。ハルカ部長：『左右をちゃんと見なさい！ほら、危ないから私の袖を掴んでおきなさいよね！』",
          "en": "To represent the 'absence of danger' that must be confirmed before crossing, 'safety' (anzen) is used. Haruka: 'Look left and right properly! Here, it's dangerous, so hold onto my sleeve!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "相談": {
    "word": "相談",
    "reading": "そうだん (sōdan)",
    "meaning": "consultation; discussion",
    "level": "N3",
    "nuance": "Refers to talking with someone to get advice or make a decision. Can be used with する as a verb (相談する). ⚠️ Haruka's Voice Column: 'I-If you have something on your mind, don't bottle it up—consult me! ...I-It's not like I'm curious about your private life, okay?! I'm only listening because it might affect your work!' / 【ハルカ部長のワンポイント指導】『な、悩み事があるなら、一人で抱え込んでないで相談しなさいよね！...べ、別にあんたのプライベートに興味があるわけじゃないわよ！仕事に支障が出たら困るから、聞いてあげるだけ！』",
    "exampleJa": "進路について、両親に相談しました。",
    "exampleEn": "I consulted my parents about my career path.",
    "demoQuestions": [
      {
        "question": "進路について、先生に_______しました。",
        "choices": ["質問", "相談", "連絡", "意見"],
        "answers": ["相談"],
        "explanation": {
          "ja": "意見を求めたり話し合ったりすることなので「相談」が正解です。ハルカ部長：『先生に相談するのもいいけど...一番の相談相手は、目の前にいる私でしょ！頼りなさいよね！』",
          "en": "Since it means seeking opinions or discussing matters, 'consultation' (sōdan) is correct. Haruka: 'It's fine to consult teachers... but the best person to consult is right in front of you! Rely on me!'"
        }
      },
      {
        "question": "困ったときは、誰かに_______したほうがいいです。",
        "choices": ["相談", "案内", "紹介", "応援"],
        "answers": ["相談"],
        "explanation": {
          "ja": "問題解決のために他者に話を持ちかける行為なので「相談」が入ります。ハルカ部長：『困ったときに相談できないなんて、水臭いわよ！あんたの悩みなら、私が全部受け止めてあげるから！』",
          "en": "It means bringing a problem to someone to solve it, so 'consultation' (sōdan) is the correct choice. Haruka: 'Not consulting me when you're in trouble is so distant! If it's your worries, I will accept them all!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "努力": {
    "word": "努力",
    "reading": "どりょく (doryoku)",
    "meaning": "effort; exertion; endeavor",
    "level": "N3",
    "nuance": "Refers to continuous, hard-working effort made to achieve a goal. Can be used with する as a verb (努力する). ⚠️ Haruka's Voice Column: 'Did you honestly think I wouldn't notice you working so hard in secret? ...I see everything, even when you think I'm not looking. So... don't push yourself so hard that you collapse, alright?' / 【ハルカ部長のワンポイント指導】『あんたが陰で必死に努力してることくらい、私が気付かないとでも思ってるの？...見てないようで、ちゃんと見てるんだから。だから...あんまり無理しすぎて倒れたりしないでよね。』",
    "exampleJa": "毎日努力を続ければ、必ず実を結びます。",
    "exampleEn": "If you keep making an effort every day, it will surely bear fruit.",
    "demoQuestions": [
      {
        "question": "夢をかなえるためには、毎日の_______が必要です。",
        "choices": ["準備", "努力", "経験", "計画"],
        "answers": ["努力"],
        "explanation": {
          "ja": "目標のために心身を使って励む持続的な行動を指すため「努力」が正解です。ハルカ部長：『夢に向かって努力するあんたの姿、嫌いじゃないわよ...って、今のセリフは忘れなさい！早く勉強に戻る！』",
          "en": "It refers to the continuous hard work toward a goal, so 'effort' (doryoku) is correct. Haruka: 'I don't dislike seeing you make an effort for your dreams... Wait, forget what I just said! Back to studying, now!'"
        }
      },
      {
        "question": "彼は_______が実って、試験に合格しました。",
        "choices": ["勉強", "努力", "希望", "成功"],
        "answers": ["努力"],
        "explanation": {
          "ja": "「努力が実る（実を結ぶ）」は非常によく使われるコロケーションです。ハルカ部長：『合格おめでとう！あんたの努力が報われて、私...本当に嬉しいの。あ、違う！私の指導が良かったからよ！』",
          "en": "'Effort bears fruit' (doryoku ga minoru) is a very common collocation. Haruka: 'Congrats on passing! Your effort paid off, and I'm... really happy. Ah, no! It's because my instruction was superb!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "失敗": {
    "word": "失敗",
    "reading": "しっぱい (shippai)",
    "meaning": "failure; mistake",
    "level": "N3",
    "nuance": "Refers to failing at a task or making a mistake. Can be used with する as a verb (失敗する). ⚠️ Haruka's Voice Column: 'How long are you going to look like it's the end of the world over just one failure?! Until you stand back up, I'll push your back as many times as it takes! So, look up already!' / 【ハルカ部長のワンポイント指導】『一回の失敗くらいで、いつまで世界が終わったような顔してんのよ！あんたが立ち上がるまで、私が何度だって背中を押してあげるわよ！だから、さっさと前を向きなさい！』",
    "exampleJa": "失敗を恐れずに挑戦することが大切です。",
    "exampleEn": "It is important to challenge yourself without fearing failure.",
    "demoQuestions": [
      {
        "question": "テストで_______してしまい、とても残念でした。",
        "choices": ["失敗", "後悔", "苦労", "緊張"],
        "answers": ["失敗"],
        "explanation": {
          "ja": "結果が上手くいかなかったことを表すため「失敗」が正解です。ハルカ部長：『失敗は成功の母って言うでしょ！今回のミス、私が一緒に復習してあげるから早く涙を拭きなさい！』",
          "en": "Since it represents the outcome not going well, 'failure' (shippai) is correct. Haruka: 'Failure is the mother of success! I'll review this mistake with you, so wipe those tears away quickly!'"
        }
      },
      {
        "question": "_______を恐れずに、新しいことに挑戦してください。",
        "choices": ["失敗", "危険", "不安", "困難"],
        "answers": ["失敗"],
        "explanation": {
          "ja": "挑戦の対義として「失敗」を恐れない態度が推奨される文脈です。ハルカ部長：『失敗したって、私がフォローしてあげるんだから心配いらないわよ！思い切りやりなさい！』",
          "en": "In this context, not fearing 'failure' (shippai) is recommended as the opposite of challenging. Haruka: 'Even if you fail, I'll back you up, so don't worry! Give it your all!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "我慢": {
    "word": "我慢",
    "reading": "がまん (gaman)",
    "meaning": "patience; endurance; self-control",
    "level": "N3",
    "nuance": "Refers to enduring physical pain, emotional distress, or suppressing desires. Can be used with する as a verb (我慢する). ⚠️ Haruka's Voice Column: 'If it hurts, stop holding it in! That's a bad habit of yours, bottling up everything on your own... No one's going to blame you for showing weakness in front of me!' / 【ハルカ部長のワンポイント指導】『辛いなら、我慢ばっかりしてんじゃないわわよ！あんたの悪い癖ね、何でも一人で抱え込んで...。私の前でくらい、弱音を吐いたって、誰もあんたを責めたりしないんだから！』",
    "exampleJa": "痛いのを我慢して、最後まで走りきりました。",
    "exampleEn": "I endured the pain and ran to the very end.",
    "demoQuestions": [
      {
        "question": "お腹が痛かったが、会議が終わるまで_______した。",
        "choices": ["我慢", "辛抱", "遠慮", "緊張"],
        "answers": ["我慢"],
        "explanation": {
          "ja": "体の痛みや欲求をこらえる行為を指すため「我慢」が正解です。ハルカ部長：『体調が悪いなら我慢せずに言いなさい！会議なんてどうでもいい、あんたの体が最優先よ！』",
          "en": "Since it refers to tolerating physical pain or desires, 'endurance' (gaman) is correct. Haruka: 'If you feel unwell, don't hold it in! The meeting doesn't matter, your body is top priority!'"
        }
      },
      {
        "question": "眠いのを_______して、遅くまで勉強しました。",
        "choices": ["我慢", "禁止", "停止", "遠慮"],
        "answers": ["我慢"],
        "explanation": {
          "ja": "眠気（欲求・状態）を抑えこむため「我慢」が入ります。ハルカ部長：『夜遅くまで我慢して勉強するなんて...偉いけど、体は壊さないでね。ほら、温かいココア淹れてあげたから。』",
          "en": "To suppress sleepiness (desire/state), 'control' (gaman) is used. Haruka: 'Studying late while enduring sleepiness... you're admirable, but don't ruin your health. Here, I made you some hot cocoa.'"
        }
      }
    ],
    "color": "#34495e"
  },
  "緊張": {
    "word": "緊張",
    "reading": "きんちょう (kinchō)",
    "meaning": "nervousness; tension",
    "level": "N3",
    "nuance": "Refers to physical or emotional tension/nervousness, especially before a big event. Can be used with する as a verb (緊張する). ⚠️ Haruka's Voice Column: 'W-Why are you staring back into my eyes like that... My face is red? That's just because you're standing so close, making me nervous—Wait, no it's not! It's just because the AC is set way too high in this room!' / 【ハルカ部長のワンポイント指導】『な、何よ、私の目を見つめ返してきて...。顔が赤い？それはあんたがそんな間近にいるから緊張してるだけで...って、違うわよ！この部屋のエアコンの温度設定が高すぎるだけなんだから！』",
    "exampleJa": "発表の直前は、とても緊張しました。",
    "exampleEn": "Just before the presentation, I was extremely nervous.",
    "demoQuestions": [
      {
        "question": "大勢の人の前で話すときは、とても_______します。",
        "choices": ["緊張", "心配", "遠慮", "感動"],
        "answers": ["緊張"],
        "explanation": {
          "ja": "人前で体が硬くなったり不安になったりする状態なので「緊張」が正解です。ハルカ部長：『緊張するなら、客席をカボチャだと思いなさい！...ダメなら、私だけを見つめて話しなさいよね！』",
          "en": "Since it is a state of stiffening or feeling anxious in front of people, 'nervousness' (kinchō) is correct. Haruka: 'If you're nervous, imagine the audience as pumpkins! ...If that fails, just look at me while speaking!'"
        }
      },
      {
        "question": "初めてのデートで、彼は_______していた。",
        "choices": ["心配", "緊張", "混乱", "興奮"],
        "answers": ["緊張"],
        "explanation": {
          "ja": "初デート特有のこわばりやドキドキを表現するため「緊張」が最適です。ハルカ部長：『デートで緊張？...ふ、ふん、あんたが私の前で緊張してカチコチになってる姿、ちょっと可愛いかもね。』",
          "en": "'Nervousness' (kinchō) is best to express the stiffness or heart-pounding specific to a first date. Haruka: 'Nervous on a date? ...Hphm, seeing you all stiff and nervous in front of me is actually a bit cute.'"
        }
      }
    ],
    "color": "#d35400"
  },
  "約束": {
    "word": "約束",
    "reading": "やくそく (yakusoku)",
    "meaning": "promise; appointment",
    "level": "N3",
    "nuance": "Refers to a promise or an appointment/engagement made with someone. Can be used with する as a verb (約束する). ⚠️ Haruka's Voice Column: 'Don't you dare forget our promise tomorrow! If you're late... I'll never forgive you! ...I-It's not like I want to see you early or anything, okay?! I just hate when my schedule gets messed up!' / 【ハルカ部長のワンポイント指導】『明日の約束、絶対に忘れないでよね！もし遅刻なんかしたら...一生許さないんだから！...べ、別にあんたに早く会いたいわけじゃないわよ！予定が狂うのが嫌なだけなんだから！』",
    "exampleJa": "友達と映画に行く約束をしました。",
    "exampleEn": "I made a promise to go to the movies with my friend.",
    "demoQuestions": [
      {
        "question": "友達と映画に行く_______をしました。",
        "choices": ["約束", "予定", "計画", "相談"],
        "answers": ["約束"],
        "explanation": {
          "ja": "友達と映画に行く約束をした、という文脈なので「約束」が最適です。「予定」も入りますが、「する」と結びついて「約束をする」が最も自然です。ハルカ部長：『約束は絶対よ！私との約束を破ったら...どうなるか、分かってるでしょうね？（睨みつつ照れる）』",
          "en": "In the context of committing with a friend, 'promise/appointment' (yakusoku) is best. Haruka: 'Promises are absolute! If you break your promise with me... you know what will happen, right? (glaring while blushing)'"
        }
      },
      {
        "question": "一度した_______は、守らなければなりません。",
        "choices": ["ルール", "約束", "予定", "意見"],
        "answers": ["約束"],
        "explanation": {
          "ja": "「約束を守る」は最も一般的な組み合わせ（コロケーション）です。ハルカ部長：『約束を守るのは人として当然！...あんたが私との約束を大事に守ってくれるの、密かに嬉しいんだからね。』",
          "en": "'Keeping a promise' (yakusoku o mamoru) is the most common collocation. Haruka: 'Keeping promises is basic human decency! ...Though I'm secretly glad you cherish your promises with me.'"
        }
      }
    ],
    "color": "#e84393"
  }
};

async function main() {
  console.log('🚀 MERGING ANTIGRAVITY\'S HIGH-QUALITY HANDWRITTEN 10 WORDS');

  const targetFilePath = path.join(process.cwd(), 'frontend', 'src', 'data', 'jlpt_seo', 'seo_vocab_n3.js');
  console.log('Reading file:', targetFilePath);
  let rawContent = fs.readFileSync(targetFilePath, 'utf8');

  // JS オブジェクトから純粋な JSON 部分を抽出
  let jsonStr = rawContent.substring(rawContent.indexOf('{'));
  if (jsonStr.trim().endsWith('};')) {
    jsonStr = jsonStr.substring(0, jsonStr.lastIndexOf('}')) + '}';
  }

  const existingData = JSON.parse(jsonStr);

  // 極上10語をマージ
  let upgradeCount = 0;
  for (const [key, val] of Object.entries(HANDWRITTEN_10)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    upgradeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${upgradeCount} handwritten words into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
