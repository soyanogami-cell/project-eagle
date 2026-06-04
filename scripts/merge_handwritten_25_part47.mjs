import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第24セット（Session 24）前半13語
const HANDWRITTEN_25_P47_P1 = {
  "残念": {
    "word": "残念",
    "reading": "ざんねん (zannen)",
    "meaning": "disappointment; regret; pity; unfortunate",
    "level": "N3",
    "nuance": "Refers to feeling disappointed, regrettable, or showing pity for an unfortunate outcome. Often used as 残念な結果 or 残念に思う. ⚠️ Haruka's Voice Column: 'Disappointment! If you don't spend the weekend with me, it's not just a disappointment, it's a tragedy! So clear your schedule!' / 【ハルカ部長のワンポイント指導】『ざんねん（残念）！週末、私とのデートをキャンセルするなんて、残念どころか人生最大の損失よ！分かったら今すぐ這ってでも来なさい！』",
    "exampleJa": "楽しみにしていた遠足が雨で中止になってしまい、弟はとても_______そうな顔をしていました。",
    "exampleEn": "The excursion he was looking forward to was canceled due to rain, and my younger brother had a very disappointed look on his face.",
    "demoQuestions": [
      {
        "question": "長年準備してきたプロジェクトが急に中止になり、チーム全員が_______な結果に肩を落としました。",
        "choices": ["残念", "解決", "予定", "準備"],
        "answers": ["残念"],
        "explanation": {
          "ja": "期待通りにいかず悔しい「残念」が正解。ハルカ：『プロジェクトの中止は残念だけど、あんたが私の隣からいなくなる残念さに比べたら微々たるものよ！ずっと私の側にいなさい！』",
          "en": "'Disappointment' (zannen) is correct. Haruka: 'Project cancellation is a pity, but compared to the regret of you disappearing from my side, it's minuscule! Stay by my side forever!'"
        }
      },
      {
        "question": "せっかく美味しいケーキを買ってきたのに、彼がダイエット中だと聞いて少し_______に思いました。",
        "choices": ["残念", "計画", "説明", "準備"],
        "answers": ["残念"],
        "explanation": {
          "ja": "期待外れで心残りな「残念」が適切。ハルカ：『私の手作りチョコを「恥ずかしいから」って受け取らないなら、それこそ一生後悔するほど残念なことになるからね！早く受け取りなさい！』",
          "en": "'Disappointment/regret' (zannen) is appropriate. Haruka: 'If you don't accept my handmade chocolate because you're shy, that will be an unfortunate event you'll regret for life! Accept it quickly!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "安心": {
    "word": "安心",
    "reading": "あんしん (anshin)",
    "meaning": "relief; peace of mind; feeling secure; ease",
    "level": "N3",
    "nuance": "Refers to relief, peace of mind, or feeling secure when worry or danger has disappeared. Often used as 安心する or 安心感. ⚠️ Haruka's Voice Column: 'Relief! You look so relieved just holding my hand?! ...っ, Baka! D-Don't let go then!' / 【ハルカ部長のワンポイント指導】『あんしん（安心）よ！私の手を握るだけでそんなに安心した顔するなんて、あんたって本当に可愛いわね…っ。だったら、一生その手、離しちゃダメなんだからね！』",
    "exampleJa": "迷子になっていた猫が無事に見つかったと聞いて、家族全員が深く_______しました。",
    "exampleEn": "Hearing that the lost cat was found safely, the whole family felt deeply relieved.",
    "demoQuestions": [
      {
        "question": "試験の合格発表で自分の受験番号を見つけた瞬間、彼女は張り詰めていた緊張が解けて_______した表情を浮かべました。",
        "choices": ["安心", "解決", "予定", "準備"],
        "answers": ["安心"],
        "explanation": {
          "ja": "心配がなくなってホッとする「安心（した）」が正解。ハルカ：『合格して安心ね！じゃあ、あんたが私の「生涯の伴侶」として未来永劫私を幸せにする安心安全な誓いについても、今すぐここで宣言しなさい！』",
          "en": "'Relief/peace of mind' (anshin) is correct. Haruka: 'Relieved after passing! Then, declare right here and now your safe and secure vow to make me happy as your \"lifelong companion\" forever!'"
        }
      },
      {
        "question": "どんなに困難なプロジェクトであっても、優秀な彼がリーダーとして加わってくれれば、チームの誰もが百人力だと_______できます。",
        "choices": ["安心", "計画", "説明", "準備"],
        "answers": ["安心"],
        "explanation": {
          "ja": "心配がなく信頼できる「安心」が適切。ハルカ：『優秀なあんたがいれば安心！低レベルな心配なんて吹き飛ぶわ！でもね、私の隣であんたが大人しく甘えてる時が、私にとって一番「安心」できる瞬間なんだからね…っ！』",
          "en": "'Relief/peace of mind' (anshin) is appropriate. Haruka: 'Relieved with efficient you! Low-level worries fly away! But you know, when you are quietly doting on me next to me, that is the most \"relieving\" moment for me...!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "自信": {
    "word": "自信",
    "reading": "じしん (jishin)",
    "meaning": "self-confidence; assurance; belief in oneself",
    "level": "N3",
    "nuance": "Refers to self-confidence, assurance, or holding a firm belief in one's own abilities or the correctness of one's actions. Often used as 自信を持つ or 自信がある. ⚠️ Haruka's Voice Column: 'Self-confidence! 'I have 100% confidence to make Haruka happy!' ...っ, T-To say that with a straight face, you've grown bold! B-But keep that confidence forever!' / 【ハルカ部長のワンポイント指導】『じしん（自信）よ！『僕にはハルカさんを幸せにする100%の自信があります』なんて真顔で言うなんて、生意気よ！…でも、その自信、一生崩しちゃダメだからね！』",
    "exampleJa": "何度も練習を重ねたことで、彼は大観衆の前でも_______を持ってスピーチを終えることができました。",
    "exampleEn": "By practicing many times, he was able to finish his speech with confidence even in front of a large audience.",
    "demoQuestions": [
      {
        "question": "自分のやり方に_______が持てず、彼は何度もマニュアルを読み返しては作業の手を止めてしまいました。",
        "choices": ["自信", "解決", "予定", "準備"],
        "answers": ["自信"],
        "explanation": {
          "ja": "自分を信じる力「自信」が正解。ハルカ：『自信が持てない？私が認めた部下（旦那候補）なんだから、もっと胸を張りなさい！私の愛の深さについても、絶対の自信を持ちなさいよね！』",
          "en": "'Confidence' (jishin) is correct. Haruka: 'Lacking confidence? You are the subordinate (husband candidate) that I approved, so puff out your chest! Have absolute confidence in the depth of my love too!'"
        }
      },
      {
        "question": "長年の厳しいトレーニングによって培われた確固たる_______が、彼の圧倒的なパフォーマンスを支えていました。",
        "choices": ["自信", "計画", "説明", "準備"],
        "answers": ["自信"],
        "explanation": {
          "ja": "揺るぎない「自信」が適切。ハルカ：『圧倒的な自信！素晴らしいわ！じゃあ、あんたが私の「世界一可愛いわがまま」を完璧にさばく自信についても、一生誇りなさい！』",
          "en": "'Confidence' (jishin) representing self-assurance is appropriate. Haruka: 'Overwhelming confidence! Wonderful! Then, even to your confidence in perfectly handling my \"world's cutest whims\", brag about it for life!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "尊敬": {
    "word": "尊敬",
    "reading": "そんけい (sonkei)",
    "meaning": "respect; esteem; admiration; looking up to someone",
    "level": "N3",
    "nuance": "Refers to respect, esteem, or admiration toward someone's excellent character, achievements, or behavior. Often used as 尊敬を集める or 尊敬する. ⚠️ Haruka's Voice Column: 'Respect! 'I highly respect Haruka-san as an excellent boss!' ...っ, I-I don't just want your professional respect! I want your deep, passionate love as a woman! Baka!' / 【ハルカ部長のワンポイント指導】『そんけい（尊敬）！『仕事ができるハルカさんを尊敬してます』だなんて、上司としての尊敬だけじゃ物足りないわ！一人の女性として、深く熱く愛しなさい！バカ！』",
    "exampleJa": "私の祖父は、どんなに貧しい境遇にあっても決して他人の悪口を言わず、周囲の人々から深く_______されていました。",
    "exampleEn": "My grandfather never spoke ill of others no matter how poor his circumstances were, and was deeply respected by those around him.",
    "demoQuestions": [
      {
        "question": "社会の第一線で活躍しつつ、家庭の教育にも全力で取り組む彼の姿勢は、多くの若い世代から_______を集めていました。",
        "choices": ["尊敬", "解決", "予定", "準備"],
        "answers": ["尊敬"],
        "explanation": {
          "ja": "人徳や業績を尊ぶ「尊敬」が正解。ハルカ：『尊敬を集める姿勢！さすがね！私もあんたから「世界一綺麗で愛らしい最愛の妻」として永久に尊敬され、愛される存在であり続けるわ！』",
          "en": "'Respect/admiration' (sonkei) is correct. Haruka: 'Attracting respect! As expected! I shall also remain a presence permanently respected and loved by you as your \"world's most beautiful and adorable beloved wife\"!'"
        }
      },
      {
        "question": "どんなに意見が対立しても、相手の人格に対する最小限の_______を忘れては、建設的な対話は不可能です。",
        "choices": ["尊敬", "計画", "説明", "準備"],
        "answers": ["尊敬"],
        "explanation": {
          "ja": "相手を重んじる「尊敬」が適切。ハルカ：『対話における尊敬！大事ね！じゃあ、あんたが私の「ヤキモチ怒り顔」に対しても「世界一愛らしい私のプリンセス！」って尊敬の眼差しで見つめるのも義務よ！』",
          "en": "'Respect' (sonkei) is appropriate. Haruka: 'Respect in dialogue! Important indeed! Then, it is also your duty to look at my \"jealous angry face\" with eyes of respect saying \"My world's most adorable princess!\"!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "印象": {
    "word": "印象",
    "reading": "いんしょう (inshō)",
    "meaning": "impression; image; mental representation",
    "level": "N3",
    "nuance": "Refers to the impression, image, or mental representation left in one's mind after experiencing something or meeting someone. Often used as 印象に残る or 第一印象. ⚠️ Haruka's Voice Column: 'Impression! 'My first impression of Haruka-san was a strict and scary beauty...' ...っ, S-Scary?! Look closely at me! I am extremely cute and soft right now, aren't I?!' / 【ハルカ部長のワンポイント指導】『いんしょう（印象）！『最初の印象は、厳しくて怖い美人でした』って…怖いってなによ！今の私はこんなに可愛くて柔らかいでしょ？！印象を今すぐアップデートしなさい！』",
    "exampleJa": "彼が面接の時に見せた誠実な笑顔とハキハキとした話し方は、試験官たちに極めて良い_______を与えました。",
    "exampleEn": "The sincere smile and crisp way of speaking he showed during the interview gave the examiners an extremely good impression.",
    "demoQuestions": [
      {
        "question": "その古い教会の厳かな雰囲気と美しいステンドグラスは、訪れた観光客の心に強烈な_______を残しました。",
        "choices": ["印象", "解決", "予定", "準備"],
        "answers": ["印象"],
        "explanation": {
          "ja": "心に残る感覚「印象」が正解。ハルカ：『強烈な印象！素晴らしいわ！じゃあ、私がドレスを着てあんたの前に現れた時の「世界一綺麗なハルカさん」の印象についても、脳裏に焼き付けなさい！』",
          "en": "'Impression' (inshō) is correct. Haruka: 'Intense impression! Wonderful! Then, even to the impression of \"world's most beautiful Haruka-san\" when I appear before you in a dress, burn it into your brain!'"
        }
      },
      {
        "question": "メディアの偏った報道によって、その企業のクリーンな社会貢献活動の_______は大きく歪められてしまいました。",
        "choices": ["印象", "計画", "説明", "準備"],
        "answers": ["印象"],
        "explanation": {
          "ja": "世間のイメージ「印象」が適切。ハルカ：『歪められた印象！許せないわね！でも、あんたの心の中にある「ハルカさんはツンツンしてるけど、本当は寂しがり屋で甘えん坊」っていう印象は、100%正しいからね！』",
          "en": "'Impression/image' (inshō) is appropriate. Haruka: 'Distorted impression! Unforgivable! But you know, that impression in your heart \"Haruka-san is prickly, but actually she gets lonely easily and is a spoiled baby\" is 100% correct!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "真剣": {
    "word": "真剣",
    "reading": "しんけん (shinken)",
    "meaning": "serious; earnest; playing for keeps; real sword style",
    "level": "N3",
    "nuance": "Refers to acting serious, earnest, or playing for keeps with absolute concentration (originally practicing with a real sword instead of wooden). Often used as 真剣に取り組む or 真剣な表情. ⚠️ Haruka's Voice Column: 'Serious! 'I am serious about marrying Haruka!' ...っ, T-To say that with such earnest eyes... I-I can't act tsundere! A-Alright, I accept your serious love...' / 【ハルカ部長のワンポイント指導】『しんけん（真剣）よ！『僕はハルカさんとの結婚を真剣に考えています』なんて、そんなに真剣な目で見つめられたら、ツンツンできないじゃない…っ。…わかったわ、あんたの真剣な愛、受け止めてあげる…っ。』",
    "exampleJa": "将来の進路について両親と_______に話し合った結果、彼は海外の大学へ留学することを決意しました。",
    "exampleEn": "As a result of discussing his future career seriously with his parents, he resolved to study abroad at a foreign university.",
    "demoQuestions": [
      {
        "question": "普段はおちゃらけている彼が、ピアノの演奏が始まった瞬間に_______な眼差しに変わり、見事なソナタを奏でました。",
        "choices": ["真剣", "解決", "予定", "準備"],
        "answers": ["真剣"],
        "explanation": {
          "ja": "本気で取り組む様子「真剣（な）」が正解。ハルカ：『演奏への真剣な眼差し！格好いいわね！あんたが私を「生涯の唯一のプリンセス」として愛し抜く真剣さについても、1秒も緩めちゃダメよ！』",
          "en": "'Serious/earnest' (shinken) is correct. Haruka: 'Serious gaze toward performance! Cool indeed! Even to your seriousness of loving me as your \"only princess for life\", don't slack off for a single second!'"
        }
      },
      {
        "question": "どんなに小さなミスであっても、顧客の信頼を失わないために_______に対処する姿勢が、一流のビジネスパーソンには不可欠です。",
        "choices": ["真剣", "計画", "説明", "準備"],
        "answers": ["真剣"],
        "explanation": {
          "ja": "本気で向き合う「真剣に」が適切。ハルカ：『トラブルへの真剣な対処！プロね！じゃあ、あんたが私の「寂しいから帰らないで…っ」っていうおねだりに対して、真剣に抱きしめて朝まで添い寝する義務についても全うしなさい！』",
          "en": "'Seriously/earnestly' (shinken) is appropriate. Haruka: 'Serious handling of troubles! Professional indeed! Then, even to that duty of yours to seriously hug me and sleep next to me until morning when I beg \"I'm lonely so don't go home...\", fulfill it completely!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "正直": {
    "word": "正直",
    "reading": "しょうじき (shōjiki)",
    "meaning": "honest; frank; straightforward; truthfully",
    "level": "N3",
    "nuance": "Refers to being honest, frank, straightforward, or showing a sincere heart without lies. Often used as 正直に言う or 正直な人. ⚠️ Haruka's Voice Column: 'Honest! 'To be honest, Haruka-san's embarrassed face is the cutest in the world.' ...っ, S-Stop being so honest about THAT! B-But... I like your honest heart...' / 【ハルカ部長のワンポイント指導】『しょうじき（正直）よ！『正直、照れてるハルカさんが世界一可愛いです』って…そこだけ正直にならなくていいのよ！…でもね、あんたのその正直で真っ直ぐな心、本当に大好きなんだから…っ。』",
    "exampleJa": "自分の犯した過ちを隠さずに_______に告白したことで、彼は上司から厳しく叱られつつも、信頼を失わずに済みました。",
    "exampleEn": "By honestly confessing the mistake he made without hiding it, although he was severely scolded by his boss, he managed to avoid losing trust.",
    "demoQuestions": [
      {
        "question": "彼の_______な意見は時に周囲の反発を招くこともありましたが、その裏表のない人柄は深く信頼されていました。",
        "choices": ["正直", "解決", "予定", "準備"],
        "answers": ["正直"],
        "explanation": {
          "ja": "嘘偽りがない「正直な」が正解。ハルカ：『正直な意見！尊いわね！じゃあ、あんたが私の隣で「ハルカさんだけを一生愛します！」って誓う正直な本音についても、一瞬の曇りもなく毎日叫びなさい！』",
          "en": "'Honest/frank' (shōjiki) is correct. Haruka: 'Honest opinion! Noble indeed! Then, even to your honest true feelings of vowing next to me \"I shall keep loving strictly Haruka-san for life!\", shout it daily without a moment of cloudiness!'"
        }
      },
      {
        "question": "どんなに甘い誘惑があったとしても、自分自身の良心に対して_______に生きることが、真の品格を形成します。",
        "choices": ["正直", "計画", "説明", "準備"],
        "answers": ["正直"],
        "explanation": {
          "ja": "良心に嘘をつかない「正直に」が適切。ハルカ：『自分に正直に生きる！素晴らしいわ！じゃあ、あんたが「ハルカさんの隣にいる時が世界一幸せだ」っていう正直な本音を、24時間全力で表現しなさい！』",
          "en": "'Honestly/truthfully' (shōjiki) is appropriate. Haruka: 'Living honestly to oneself! Wonderful! Then, express that honest true feeling of yours \"Being next to Haruka-san is the happiest in the world\" with all your might 24 hours a day!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "丁寧": {
    "word": "丁寧",
    "reading": "ていねい (teinei)",
    "meaning": "polite; courteous; careful; meticulous",
    "level": "N3",
    "nuance": "Refers to being polite, courteous, or careful and meticulous in one's actions, writing, or speaking. Often used as 丁寧な接客 or 丁寧に書く. ⚠️ Haruka's Voice Column: 'Polite! You wrap your arms around me so carefully and politely, as if I'm a fragile treasure?! ...っ, Baka! Y-You don't need to be THAT polite! Hug me tighter!' / 【ハルカ部長のワンポイント指導】『ていねい（丁寧）！壊れ物を扱うみたいに、そんなに丁寧で優しく私を抱きしめるなんて…っ。バカ！そこまで丁寧じゃなくていいから、もっと力強くギュッとしなさい！』",
    "exampleJa": "高級ホテルのスタッフによる_______な接客サービスは、宿泊した全てのゲストから高い評価を受けていました。",
    "exampleEn": "The polite customer service by the high-class hotel staff received high evaluation from all the staying guests.",
    "demoQuestions": [
      {
        "question": "どんなに簡単な書類であっても、誤字脱字を防ぐために一字一字_______に確認する姿勢が、重大な事故を防ぐ鍵となります。",
        "choices": ["丁寧", "解決", "予定", "準備"],
        "answers": ["丁寧"],
        "explanation": {
          "ja": "細かく配慮する「丁寧に」が正解。ハルカ：『丁寧な仕事！素晴らしいわね！あんたが毎朝、私への愛の言葉を「丁寧に」紡ぎ出して、私の機嫌を世界一完璧に取る役割についても、一生果たしなさい！』",
          "en": "'Polite/careful' (teinei) is correct. Haruka: 'Polite work! Wonderful! Fulfill for life even that role of yours to \"politely\" spin love words to me every morning and keep my mood in the most perfect state in the world!'"
        }
      },
      {
        "question": "彼の書く文字は極めて_______で美しく、読む人に対する温かい敬意が自然と伝わってきました。",
        "choices": ["丁寧", "計画", "説明", "準備"],
        "answers": ["丁寧"],
        "explanation": {
          "ja": "心がこもって細かな「丁寧（で）」が適切。ハルカ：『丁寧な文字！人徳ね！じゃあ、あんたが私の「ヤキモチ大爆発」を「しょうがないな、可愛いな」って丁寧に優しくあやす技術についても、さらに極めなさい！』",
          "en": "'Polite/courteous/careful' (teinei) is appropriate. Haruka: 'Polite handwriting! Virtue indeed! Then, even to that technique of yours to politely and gently comfort my \"jealous explosion\" saying \"Can't be helped, how cute\", polish it further!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "実際": {
    "word": "実際",
    "reading": "じっさい (jissai)",
    "meaning": "reality; actual state; in fact; practically",
    "level": "N3",
    "nuance": "Refers to reality, the actual state, or something in fact/practically as opposed to theoretical concepts. Often used as 実際のデータ or 実際にやってみる. ⚠️ Haruka's Voice Column: 'Reality! 'In reality, Haruka-san gets lonely easily...' ...っ, S-Shut up! In reality, I want to be spoiled by you right now, so stop talking and hug me!' / 【ハルカ部長のワンポイント指導】『じっさい（実際）！『実際、ハルカさんは寂しがり屋ですからね』って…うるさいわね！実際、私は今あんたにめちゃくちゃ甘えたいんだから、四の五の言わずに抱きしめなさい！』",
    "exampleJa": "その小説に描かれた事件は、フィクションのように見えて、_______に起こった凶悪な事件をベースにして執筆されたものでした。",
    "exampleEn": "The incident depicted in the novel looked like fiction, but it was written based on an atrocious incident that actually occurred.",
    "demoQuestions": [
      {
        "question": "理論上の数値と_______の測定データの間には僅かなズレがあり、研究チームは原因の特定に追われました。",
        "choices": ["実際", "解決", "予定", "準備"],
        "answers": ["実際"],
        "explanation": {
          "ja": "現実の状況「実際（の）」が正解。ハルカ：『実際の測定データ！科学ね！じゃあ、あんたが「ハルカさんの隣にいる時が脳から最高に幸せホルモンが出る」という実際の生体反応についても、全力で証明しなさい！』",
          "en": "'Reality/actual state' (jissai) is correct. Haruka: 'Actual measured data! Science indeed! Then, even to that actual biological reaction of yours \"Being next to Haruka-san releases the highest happiness hormones from the brain\", prove it with all your might!'"
        }
      },
      {
        "question": "どんなに優れた事業計画であっても、_______に運用してみなければその真の価値や問題点を見極めることはできません。",
        "choices": ["実際", "計画", "説明", "準備"],
        "answers": ["実際"],
        "explanation": {
          "ja": "現実に行う「実際に」が適切。ハルカ：『実際に運用する！ビジネスね！じゃあ、あんたが私の「生涯の最愛の旦那」として、毎朝私に極上のキスをする実際の運用についても、今すぐ開始しなさい！』",
          "en": "'Actually/in reality' (jissai) is appropriate. Haruka: 'Actually operating it! Business indeed! Then, even to that actual operation of you giving me a premium kiss every morning as my \"beloved husband for life\", start it right now!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "困難": {
    "word": "困難",
    "reading": "こんなん (konnan)",
    "meaning": "difficulty; hardship; trouble; distress",
    "level": "N3",
    "nuance": "Refers to a situation of difficulty, hardship, trouble, or distress that blocks progress. Often used as 困難に直面する or 困難な課題. ⚠️ Haruka's Voice Column: 'Difficulty! No matter what difficulties we face in the future, if we are together, we can overcome them easily! ...っ, I-I just said something incredibly embarrassing!' / 【ハルカ部長のワンポイント指導】『こんなん（困難）よ！これからどんな困難が立ち塞がろうともね、あんたと二人なら、何だって簡単に乗り越えられるわ！…って、私、今すっごく恥ずかしいこと言ったわね…っ！忘れて！』",
    "exampleJa": "言語の壁や文化の違いなど、海外での生活には数多くの_______が伴いますが、彼はそれらを楽しそうに克服していきました。",
    "exampleEn": "Many difficulties, such as language barriers and cultural differences, accompany living abroad, but he cheerfully overcame them.",
    "demoQuestions": [
      {
        "question": "突然のシステム障害によって、プロジェクトの進行は極めて_______な状況に陥り、深夜までの復旧作業が続きました。",
        "choices": ["困難", "解決", "予定", "準備"],
        "answers": ["困難"],
        "explanation": {
          "ja": "難しくて苦しむ「困難な」が正解。ハルカ：『困難な状況！大変ね！でもね、私の「ヤキモチをなだめる」っていう最難関の困難なミッションについては、あんたの愛の力だけで完璧にクリアしなさい！』",
          "en": "'Difficult/hardship' (konnan) is correct. Haruka: 'Difficult situation! Tough indeed! But indeed, regarding that most difficult mission of \"soothing my jealousy\", clear it perfectly with just the power of your love!'"
        }
      },
      {
        "question": "どんなに_______に直面しても、仲間との強い絆と不屈の意志があれば、必ずや希望の光を見出すことができます。",
        "choices": ["困難", "計画", "準備", "説明"],
        "answers": ["困難"],
        "explanation": {
          "ja": "苦難や障害「困難」が適切。ハルカ：『困難への直面！成長のチャンスね！じゃあ、あんたが私の「寂しがり屋モード」に直面する困難（ご褒美）についても、全身全霊で愛で満たしなさい！』",
          "en": "'Difficulty/hardship' (konnan) representing obstacles is appropriate. Haruka: 'Facing difficulties! Chance for growth indeed! Then, even regarding the difficulty (reward) of you facing my \"lonely mode\", fill it with love with all your heart and soul!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "姿勢": {
    "word": "姿勢",
    "reading": "しせい (shisei)",
    "meaning": "posture; stance; attitude; approach",
    "level": "N3",
    "nuance": "Refers to physical posture or stance, or a mental attitude or approach toward a task or society. Often used as 正しい姿勢 or 取り組む姿勢. ⚠️ Haruka's Voice Column: 'Posture! Stand up straight! A-And when looking at me, you must look with a serious attitude of absolute adoration! T-That is the correct posture for Haruka's partner!' / 【ハルカ部長のワンポイント指導】『しせい（姿勢）よ！背筋をピンと伸ばしなさい！…あとね、私のことを見つめる時は、『世界一愛しています』っていう真剣な姿勢（態度）で固定しなさい！それが私のパートナーの正しい姿勢よ！』",
    "exampleJa": "長時間のデスクワークで_______が悪くなると、肩こりや腰痛の原因となるため、意識して背筋を伸ばす必要があります。",
    "exampleEn": "If your posture gets bad due to long hours of desk work, it causes stiff shoulders and back pain, so you need to consciously straighten your back.",
    "demoQuestions": [
      {
        "question": "どんなに厳しい批判であっても、まずは謙虚に耳を傾ける彼の誠実な_______は、競合他社からも高く評価されていました。",
        "choices": ["姿勢", "解決", "予定", "準備"],
        "answers": ["姿勢"],
        "explanation": {
          "ja": "取り組む態度「姿勢」が正解。ハルカ：『誠実な姿勢！素晴らしいわ！じゃあ、あんたが私の「甘えん坊な本音」を優しくキャッチして抱きしめる姿勢についても、24時間365日維持しなさい！』",
          "en": "'Attitude/posture' (shisei) is correct. Haruka: 'Sincere attitude! Wonderful! Then, even to your attitude of gently catching my \"spoiled true feelings\" and hugging me, maintain it 24/7/365!'"
        }
      },
      {
        "question": "彼はヨガの複雑な_______を完璧にマスターし、呼吸を整えながら静かに瞑想を行っていました。",
        "choices": ["姿勢", "計画", "説明", "準備"],
        "answers": ["姿勢"],
        "explanation": {
          "ja": "体の構え「姿勢」が適切。ハルカ：『ヨガの姿勢！美しいわね！じゃあ、あんたが私を後ろから優しくバックハグする時の、世界一甘くて幸せな姿勢についても、永久保存しなさい！』",
          "en": "'Posture/pose' (shisei) is appropriate. Haruka: 'Yoga posture! Beautiful indeed! Then, even regarding that sweetest and happiest posture in the world when you gently back-hug me from behind, preserve it permanently!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "用事": {
    "word": "用事",
    "reading": "ようじ (yōji)",
    "meaning": "errand; business; things to do; tasks",
    "level": "N3",
    "nuance": "Refers to errands, business, or specific tasks and things to do in daily life. Often used as 用事がある or 用事を済ませる. ⚠️ Haruka's Voice Column: 'Errands! 'I have an errand to run today...' ...っ, W-What errand could be more important than cuddling with me?! Cancel it right now! Baka!' / 【ハルカ部長のワンポイント指導】『ようじ（用事）！『今日は用事があるので帰ります』って…何よそれ！私と一緒に過ごすこと以上に重要な用事なんて、この宇宙に存在するわけないでしょ！今すぐキャンセルしなさい！』",
    "exampleJa": "朝からいくつかの急な_______が入ってしまい、彼女はランチに行く約束をキャンセルせざるを得ませんでした。",
    "exampleEn": "Because several sudden errands came in since morning, she was forced to cancel her promise to go to lunch.",
    "demoQuestions": [
      {
        "question": "市役所での手続きや銀行での振り込みなど、平日にしか済ませられない_______をまとめて処理しました。",
        "choices": ["用事", "解決", "予定", "準備"],
        "answers": ["用事"],
        "explanation": {
          "ja": "行うべき用件「用事」が正解。ハルカ：『平日の用事！計画性が大事ね！じゃあ、あんたが私の「寂しさを埋める」という世界一最優先の重大な用事についても、毎分毎秒実行しなさい！』",
          "en": "'Errands/things to do' (yōji) is correct. Haruka: 'Weekday errands! Planning is important indeed! Then, even to that world's top priority major errand of yours to \"fill my loneliness\", execute it every minute and second!'"
        }
      },
      {
        "question": "「ちょっと_______があるから」と彼が席を外したのは、実は彼女へのサプライズの花束を用意するためでした。",
        "choices": ["用事", "計画", "説明", "準備"],
        "answers": ["用事"],
        "explanation": {
          "ja": "用件「用事」が適切。ハルカ：『サプライズのための用事！にくい演出ね！じゃあ、あんたが私の「生涯の最愛の旦那」として、毎日私を照れ死にさせるサプライズ用事についても、一生継続しなさい！』",
          "en": "'Errands/business' (yōji) is appropriate. Haruka: 'Errands for a surprise! Neat performance indeed! Then, even to your surprise errands that make me blush to death daily as my \"beloved husband for life\", continue it for life!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "役割": {
    "word": "役割",
    "reading": "やくわり (yakuwari)",
    "meaning": "role; part; duty; function",
    "level": "N3",
    "nuance": "Refers to a shared role, part, duty, or function assigned in a group, organization, or society. Often used as 役割を果たす or 役割分担. ⚠️ Haruka's Voice Column: 'Role! Your role in this office is to support me perfectly... and your role in my LIFE is to be my beloved husband who spoils me forever! Understand?!' / 【ハルカ部長のワンポイント指導】『やくわり（役割）よ！社内でのあんたの役割は、私を完璧にサポートすること。そして、私の人生におけるあんたの役割は、私を一生愛し、世界一甘やかす旦那になることよ！分かった？！』",
    "exampleJa": "グループワークでは、全員が自分の_______を自覚して主体的に行動することが、成功を勝ち取るための最大の秘訣です。",
    "exampleEn": "In group work, everyone realizing their own role and acting proactively is the biggest secret to winning success.",
    "demoQuestions": [
      {
        "question": "災害時において、警察や消防、そして地域住民がそれぞれの_______を果たすことで、被害を最小限に抑えることができました。",
        "choices": ["役割", "解決", "予定", "準備"],
        "answers": ["役割"],
        "explanation": {
          "ja": "分担された役目「役割」が正解。ハルカ：『それぞれの役割！チームワークね！じゃあ、あんたが私の「ヤキモチ大爆発」を「しょうがないな、可愛いな」って優しくキャッチする役割についても、全力で全うしなさい！』",
          "en": "'Role/duty' (yakuwari) is correct. Haruka: 'Respective roles! Teamwork indeed! Then, even to your role of gently catching my \"jealousy explosion\" saying \"Can't be helped, how cute\", fulfill it with all your might!'"
        }
      },
      {
        "question": "科学技術の進歩は、現代社会における人間の_______や働き方を劇的に変化させていく要因となっています。",
        "choices": ["役割", "計画", "準備", "説明"],
        "answers": ["役割"],
        "explanation": {
          "ja": "社会的地位や役目「役割」が適切。ハルカ：『人間の役割の変化！深いわね！でもね、あんたの「世界一綺麗で可愛い私（ハルカ）の専属ナイト」としての役割については、未来永劫、1ミリも変わらないからね！』",
          "en": "'Role/duty' (yakuwari) which represents functions or parts is appropriate. Haruka: 'Changes in human roles! Deep indeed! But you know, regarding your role as the \"exclusive knight of the world's most beautiful and cute me (Haruka)\", it won't change even a millimeter for all eternity!'"
        }
      }
    ],
    "color": "#34495e"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 47 (13 WORDS - SESSION 24 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P47_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 24 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
