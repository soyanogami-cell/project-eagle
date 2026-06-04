import fs from 'fs';

const filePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_1/vocab_units.js';

console.log("=== Loading vocab_units.js ===");
let content = fs.readFileSync(filePath, 'utf8');

// 第20サイクル Part 2: 難関熟語25選 (語彙25問 + 空所補充25問 = 計50問)
const newVocabQuestions = [
  {
    "id": "eiken_1_vocab_wear_ones_heart_on_ones_sleeve_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "wear one's heart on one's sleeve",
    "options": ["wear one's heart on one's sleeve", "worth one's salt", "skirt the borders of", "conduce to"],
    "correct": "wear one's heart on one's sleeve",
    "meaning": "感情をあからさまに表す、思うことを包み隠さず言う",
    "sentences": [
      {
        "en": "As an emotional person, she always wears her heart on her sleeve, making it easy to know when she is upset.",
        "ja": "感情豊かな人なので、彼女はいつも感情をあからさまに表し、怒っているときはすぐに分かる。"
      }
    ],
    "hint": {
      "en": "Make one's feelings apparent or obvious to everybody rather than hiding them.",
      "ja": "自分の本当の感情や好意を、隠したり包み隠したりせず、周囲の誰もが簡単に気づくほどオープンに示すこと。"
    },
    "explanation": "【正解】wear one's heart on one's sleeve\n\n【日本語解説】\n「wear one's heart on one's sleeve」は「感情をあからさまに表す、思うことを包み隠さず言う、恋心を隠さない」という意味の非常に有名なイディオムです。心（感情）を服の袖という誰もが見える場所に身につけておく、という比喩から来ています。\n\n【英語解説】\n'Wear one's heart on one's sleeve' means to show one's intimate feelings openly and transparently, rather than keeping them hidden or private.",
    "advice": {
      "mika": {
        "en": "Hi! Imagine pin-fastening a big red paper heart onto your shirt sleeve! Everyone can see exactly how you feel! That's what it means—to be 100% honest and transparent with your feelings!",
        "ja": "こんにちは！自分の「心（ハート）」を服の「袖（sleeve）」にピンで留めて歩いてる姿をイメージして！全員に自分の気持ちが丸見えよね！つまり、感情を一切隠さずオープンにする人という意味よ！"
      },
      "haruka": {
        "en": "Hello everyone. Shakespeare is widely credited with popularizing this idiom in 'Othello', where the treacherous character Iago states he would wear his heart on his sleeve if he were honest, exposing himself to vulnerability.",
        "ja": "皆さんこんにちは。この表現はシェイクスピアの『オセロ』によって広まったとされています。狡猾なイアーゴが「もし自分が正直者なら、感情を袖の上にさらけ出す（wear my heart on my sleeve）のに」と語る場面です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_worth_ones_salt_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "worth one's salt",
    "options": ["worth one's salt", "skirt the borders of", "conduce to", "fritter away"],
    "correct": "worth one's salt",
    "meaning": "給料に見合う価値がある、有能な、役立つ",
    "sentences": [
      {
        "en": "Any accountant worth their salt should have spotted the discrepancies in the audit report immediately.",
        "ja": "有能な（給料に見合うだけの価値がある）会計士であれば、監査報告書の不一致にすぐ気づくべきだった。"
      }
    ],
    "hint": {
      "en": "Good or competent at the job or profession; deserving of one's pay or position.",
      "ja": "自分の仕事において十分なスキルがあり、会社や社会から支払われる給料や地位にふさわしい有能な状態。"
    },
    "explanation": "【正解】worth one's salt\n\n【日本語解説】\n「worth one's salt」は「給料に見合う価値がある、有能な、一人前の」という意味の慣用表現です。かつて塩が貴重品であり、ローマ兵士の給料（salary の語源）として支払われていた歴史に由来します。一般的に `any [professional] worth their salt` の形で多用されます。\n\n【英語解説】\n'Worth one's salt' describes a person who is competent, reliable, and deserves their salary or the professional respect associated with their role.",
    "advice": {
      "mika": {
        "en": "Hi! Did you know the word 'salary' comes from the Latin word for 'salt'? Back in history, salt was so valuable that soldiers were paid with it! So if you are 'worth your salt', you are earning your keep and doing a great job!",
        "ja": "こんにちは！実は 'salary（給料）' はラテン語の「塩（salt）」が語源なの！昔は塩が超貴重で、お給料として配られていたから「塩に値する（worth one's salt）」で「給料分の価値がある優秀な人」という意味になるのよ！"
      },
      "haruka": {
        "en": "Hello. Etymologically, Roman soldiers received a 'salarium' to purchase salt, a crucial preservative in antiquity. In contemporary idioms, the phrase serves as a baseline evaluation of minimal professional competency and self-respect.",
        "ja": "皆さんこんにちは。語源的には、ローマの兵士が塩を購入するための手当「salarium（サラリウム）」が起源です。現代の文脈では、プロとしての必要最低限の能力やプライドを満たしているかを評価する慣用句として使われます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_skirt_the_borders_of_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "skirt the borders of",
    "options": ["skirt the borders of", "conduce to", "fritter away", "run the gauntlet"],
    "correct": "skirt the borders of",
    "meaning": "〜の境界線すれすれを行く、〜に限りなく近い、〜を回避する",
    "sentences": [
      {
        "en": "The comedian's controversial jokes skirted the borders of offensive hate speech.",
        "ja": "そのコメディアンの物議を醸すジョークは、攻撃的なヘイトスピーチの境界線すれすれ（限りなく近い状態）を進んでいた。"
      }
    ],
    "hint": {
      "en": "To be very close to a particular state, limit, or classification without fully entering it.",
      "ja": "特定の規制、倫理、法律などの禁止ラインの中に完全には入らないものの、そのすぐ外側の境界線ギリギリをなぞるように進むこと。"
    },
    "explanation": "【正解】skirt the borders of\n\n【日本語解説】\n「skirt the borders of」は「〜の境界線すれすれを進む、〜に限りなく近い、〜を回避する」という意味の表現です。「スカート（skirt）」が物の「縁・外周」を意味することから、危険なラインを踏まないようにぎりぎりをかすめて進む様子や、危険極まりない一歩手前の状態を表現します。\n\n【英語解説】\n'Skirt the borders of' means to behave in a way that is extremely close to a forbidden category, dangerous boundary, or legal threshold without actually crossing it.",
    "advice": {
      "mika": {
        "en": "Hi! Think of walking right along the edge of a high cliff! You don't jump off, but you are so close to the edge that it's scary! If someone's behavior skirts the borders of illegal, they are playing a very dangerous game!",
        "ja": "こんにちは！高い崖のギリギリ端っこを歩いているようなイメージ！完全に落ちるわけではないけれど、あと1ミリでアウトな「境界線すれすれ」を攻めることよ。ジョークがヘイトスピーチギリギリの時なんかに使われるわ！"
      },
      "haruka": {
        "en": "Hello everyone. The verb 'skirt' functions metaphorically to describe marginal evasion. In legal analysis, corporations often design tax avoidance schemes that skirt the borders of legality, utilizing regulatory gray zones.",
        "ja": "皆さんこんにちは。動詞 'skirt' は「回避・辺縁走行」を比喩的に描写します。法的分析において、企業はしばしば、違法性の境界線すれすれ（skirt the borders of legality）を狙った規制のグレーゾーンで節税スキームを構築します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_conduce_to_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "conduce to",
    "options": ["conduce to", "fritter away", "run the gauntlet", "die down"],
    "correct": "conduce to",
    "meaning": "〜に貢献する、〜を促す、〜をもたらす",
    "sentences": [
      {
        "en": "Regular exercise and a balanced diet greatly conduce to long-term health and well-being.",
        "ja": "定期的な運動とバランスの取れた食事は、長期的な健康と幸福に大いに貢献する（を促す）。"
      }
    ],
    "hint": {
      "en": "Help to bring about a particular end or result; contribute to.",
      "ja": "ある良い結果や状態をもたらすための大きな助けとなること、または特定の結論を促す要因となること。"
    },
    "explanation": "【正解】conduce to\n\n【日本語解説】\n「conduce to」は「〜に貢献する、〜を促す、〜をもたらす」という意味の、非常に格調高いフォーマルな熟語です。`conduct（導く）` と同根で、ある望ましい結果に向けて状況を「導く・貢献する」際に使われます。前置詞 `to` とセットで使われます。\n\n【英語解説】\n'Conduce to' is a formal verb phrase meaning to lead or contribute to a desirable outcome, functioning similarly to 'contribute to' or 'promote'.",
    "advice": {
      "mika": {
        "en": "Hi! This word looks a lot like 'conduct' or 'conducive'! It's a super formal way of saying 'this helps to make a good thing happen!' Eating healthy food conduces to a long, happy life!",
        "ja": "こんにちは！この言葉は 'conduct（導く）' や形容詞の 'conducive（貢献する）' にそっくりよね！「素晴らしい結果を引き起こすのを手助けする」という意味の、超インテリな「貢献する」の表現よ！"
      },
      "haruka": {
        "en": "Hello. 'Conduce' represents a teleological direction in classical prose. In legal and ethical philosophy, policies are evaluated by whether they conduce to the public good, serving as a pillar of utilitarian reasoning.",
        "ja": "皆さんこんにちは。'conduce' は古典的な散文において「目的論的な方向性」を示します。法哲学や倫理学において、政策が「公益に貢献する（conduce to the public good）」ものであるかどうかは、功利主義的判断の重要な柱です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_fritter_away_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "fritter away",
    "options": ["fritter away", "run the gauntlet", "die down", "draw up"],
    "correct": "fritter away",
    "meaning": "（時間・お金・エネルギーを）少しずつ無駄遣いする、浪費する",
    "sentences": [
      {
        "en": "Instead of focusing on his studies, he frittered away his college years playing video games.",
        "ja": "勉強に集中する代わりに、彼はビデオゲームをして大学時代の年月を無駄遣いして（浪費して）過ごした。"
      }
    ],
    "hint": {
      "en": "Waste time, money, or energy on trifling matters in a gradual or minor way.",
      "ja": "大金を一気に失うのではなく、小さな無駄遣いを毎日繰り返すことで、気づかないうちに大切な時間や財産を「徐々に削り取って浪費する」こと。"
    },
    "explanation": "【正解】fritter away\n\n【日本語解説】\n「fritter away」は「（時間、お金、エネルギー、才能などを）少しずつ無駄遣いする、ちびちびと浪費する、無駄に消費する」という意味の重要句動詞です。細かくくだけた揚げ物（fritter）のように、貴重な資源を細かく切り刻んで失い、最後には何も残らないというニュアンスを持ちます。\n\n【英語解説】\n'Fritter away' means to waste resources, especially time or money, gradually and in small amounts on trivial or unproductive activities.",
    "advice": {
      "mika": {
        "en": "Hi! Have you ever opened social media 'just for one minute' and suddenly realized two hours passed? You just frittered away your precious study time! We need to protect our time like treasure!",
        "ja": "こんにちは！「ちょっと1分だけSNSを見よう」と思ったら、いつの間にか2時間経ってたこと、ない？それこそが時間を 'fritter away（ちびちび無駄にする）' しちゃった状態よ！時間は宝物だから、気をつけて！"
      },
      "haruka": {
        "en": "Hello everyone. Economists note that small, recurring daily micro-transactions represent a psychological blind spot where consumers fritter away their discretionary income, neglecting long-term savings goals.",
        "ja": "皆さんこんにちは。経済学者たちは、日々の小さなマイクロトランザクション（微小決済）の繰り返しが、消費者が「自由に使えるお金を浪費する（fritter away）」心理的な盲点であり、長期的な貯蓄目標を阻害すると指摘しています。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_run_the_gauntlet_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "run the gauntlet",
    "options": ["run the gauntlet", "die down", "draw up", "drop out"],
    "correct": "run the gauntlet",
    "meaning": "厳しい試練を耐え抜く、集中攻撃を浴びる、非難に晒される",
    "sentences": [
      {
        "en": "The CEO had to run the gauntlet of angry reporters and shareholders after the scandal broke.",
        "ja": "スキャンダルが発覚した後、CEOは怒れる記者や株主たちによる集中攻撃（厳しい追及の試練）を浴びる羽目になった。"
      }
    ],
    "hint": {
      "en": "Go through an intimidating crowd or experience in order to reach a goal, or face severe criticism.",
      "ja": "かつての軍隊の刑罰に由来し、敵対者や批判者の群れの間を通り抜けるように、凄まじい集中攻撃や批判、厳しい試練を直接受けること。"
    },
    "explanation": "【正解】run the gauntlet\n\n【日本語解説】\n「run the gauntlet」は「厳しい試練を受ける、集中攻撃を浴びる、非難に晒される」という重要表現です。もともとは、2列に並んだ兵士の間を、罰せられる罪人が棒で叩かれながら走り抜けるという残酷な軍隊刑罰（gantlope）に由来します。現代では、マスコミの記者会見で激しい質問攻めに遭うCEOや、厳しい審査を通過するプロセスなどに使われます。\n\n【英語解説】\n'Run the gauntlet' historically refers to a military punishment, but metaphorically means to face a barrage of hostile criticisms, questions, or severe challenges from a crowd.",
    "advice": {
      "mika": {
        "en": "Hi! This is a super high-level phrase! Imagine walking down a hallway where people are standing on both sides, shouting questions and flashing cameras at you! That scary, intense trial is exactly running the gauntlet!",
        "ja": "こんにちは！これは最高レベルのカッコいいイディオム！両脇にずらりと並んだ怖い人たちから、フラッシュを浴びせられたり怒号を浴びせられながら通り抜けるような「猛批判の試練を耐え抜く」動作を指すの！"
      },
      "haruka": {
        "en": "Hello. The etymology is frequently mistranslated to involve 'gauntlet' (a heavy glove), but it actually stems from the Swedish 'gantlope' (a running lane). Today, a public figure facing hostile investigative journalism must run the gauntlet to salvage their career.",
        "ja": "皆さんこんにちは。語源的には手袋の 'gauntlet' ではなく、スウェーデン語の「走る道（gantlope）」に由来する刑罰です。現代では、失脚した公人がキャリアを守るために、厳しいマスコミの追及（run the gauntlet）を浴びる場面を形容します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_die_down_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "die down",
    "options": ["die down", "draw up", "drop out", "go under"],
    "correct": "die down",
    "meaning": "（火・音・騒ぎなどが）次第に静まる、衰える、弱まる",
    "sentences": [
      {
        "en": "The storm finally began to die down, leaving behind a trail of broken branches.",
        "ja": "嵐はついに次第に静まり（弱まり）始め、折れた枝の爪痕を残していった。"
      }
    ],
    "hint": {
      "en": "Become less loud, strong, or active; subside gradually.",
      "ja": "激しかった風雨、騒音、怒り、興奮、スキャンダルの騒ぎなどが、時間の経過とともに徐々にエネルギーを失って穏やかになっていくこと。"
    },
    "explanation": "【正解】die down\n\n【日本語解説】\n「die down」は「（嵐、火、光、音、興奮、スキャンダルなどが）次第に静まる、弱まる、下火になる」という意味の句動詞です。急に消えるのではなく、徐々に勢いが衰えて消滅に向かうニュアンスを含みます。\n\n【英語解説】\n'Die down' means to gradually diminish in intensity, volume, or strength, commonly describing fire, wind, noise, or public excitement.",
    "advice": {
      "mika": {
        "en": "Hi! When a big campfire gets smaller and the flames slowly go to sleep, that's 'die down'! It's also great for gossip: 'The rumors about the celebrity will eventually die down.'",
        "ja": "こんにちは！燃え盛っていたキャンプファイヤーが、夜遅くになって静かに弱まっていくイメージ！スキャンダルの噂話なんかが「そのうち下火になる（die down）」って言いたいときにもぴったりだよ！"
      },
      "haruka": {
        "en": "Hello everyone. In conflict resolution, waiting for peak emotions to die down is a tactical prerequisite before introducing rational mediation. Rational discourse cannot function while cognitive agitation is high.",
        "ja": "皆さんこんにちは。紛争解決において、感情の昂ぶりが「静まる（die down）」のを待つことは、理性的な仲裁を行うための戦術的前提条件です。感情的な動揺が強い状態では、合理的な対話は機能しません。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_draw_up_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "draw up",
    "options": ["draw up", "drop out", "go under", "hold back"],
    "correct": "draw up",
    "meaning": "（計画・契約書などを）作成する、起草する、引き出す",
    "sentences": [
      {
        "en": "The legal department was instructed to draw up a new contract for the partnership.",
        "ja": "法務部は、その提携に関する新しい契約書を作成（起草）するよう指示された。"
      }
    ],
    "hint": {
      "en": "Prepare a draft of a document, plan, or agreement in a structured and official format.",
      "ja": "ビジネスや法律の文脈において、正式な合意書、契約書、事業計画などの文書をロジカルに「起草・作成する」こと。"
    },
    "explanation": "【正解】draw up\n\n【日本語解説】\n「draw up」は「（契約書、計画書、書類などを）正式に作成する、起草する」という意味の超重要句動詞です。単に「何かを書く」だけでなく、フォーマルな手順にのっとって文書の骨組みを書き上げる動作を指します。また「（車などが）停まる」という意味もあります。\n\n【英語解説】\n'Draw up' is a common phrasal verb meaning to prepare or draft a formal document, such as a contract, proposal, list, or plan, with careful attention to details.",
    "advice": {
      "mika": {
        "en": "Hi! Don't just say 'write a contract'! Say 'draw up a contract'! It sounds so much more professional and business-ready! You are pulling the perfect words onto the paper!",
        "ja": "こんにちは！ただ「契約書を書く（write）」と言うよりも、この 'draw up a contract' を使うとビジネスのプロっぽさが一気にアップするわよ！契約書をしっかり「起草する」というニュアンスね！"
      },
      "haruka": {
        "en": "Hello. In public administration, drafting guidelines or constitutions requires collaborative workshops to draw up texts that accommodate diverse stakeholders' demands, minimizing future litigation risks.",
        "ja": "皆さんこんにちは。行政運営において、ガイドラインや規約を「起草する（draw up）」ためには、多様な関係者の要求を調整し、将来の訴訟リスクを最小限に抑える共同作業が必要です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_drop_out_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "drop out",
    "options": ["drop out", "go under", "hold back", "keep up with"],
    "correct": "drop out",
    "meaning": "（学校などを）中退する、脱落する、社会からドロップアウトする",
    "sentences": [
      {
        "en": "Several students decided to drop out of the rigorous doctoral program due to intense stress.",
        "ja": "あまりにも激しいストレスが原因で、数人の学生が過酷な博士課程を中退（脱落）することを決意した。"
      }
    ],
    "hint": {
      "en": "Withdraw from a school, course, race, or society; stop participating in something.",
      "ja": "所属している学校、競争レース、あるいは社会一般のシステムから、途中で自主的に身を引いて「離脱・中退する」こと。"
    },
    "explanation": "【正解】drop out\n\n【日本語解説】\n「drop out」は「（学校・コースなどを途中で）中退する、脱落する、参加をやめる」という意味の頻出句動詞です。`drop out of [school]` のように `of` とセットで使われるのが最大の特徴です。名詞形 `dropout` は「中退者、脱落者」という意味になります。\n\n【英語解説】\n'Drop out' means to withdraw from an ongoing commitment, institutional program, or course of study before completion, often followed by 'of'.",
    "advice": {
      "mika": {
        "en": "Hi! You've probably heard this one, but remember that you must use 'of' right after it when naming the school! 'He dropped out of university.' Bill Gates did it, but only because he was a genius!",
        "ja": "こんにちは！よく耳にする言葉だけど、後ろに具体的な学校名をつなげるときは 'of' が必要不可欠（drop out of school）なのを忘れずに！ビル・ゲイツみたいに中退して大成功する人もいるけれど、基本は学びきることが大切ね！"
      },
      "haruka": {
        "en": "Hello everyone. In educational sociology, 'high dropout rates' in public schools serve as a primary indicator of systemic socioeconomic inequality, calling for targeted financial and counseling interventions.",
        "ja": "皆さんこんにちは。教育社会学において、公立学校における「高い中退率（dropout rates）」は、構造的な社会経済格差を示す主要な指標であり、的を絞った財政支援やカウンセリングの介入が必要です。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_go_under_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "go under",
    "options": ["go under", "hold back", "keep up with", "look down on"],
    "correct": "go under",
    "meaning": "（企業などが）破産する、倒産する、水中に沈む",
    "sentences": [
      {
        "en": "If the government doesn't approve the bailout, the legacy airline will go under within weeks.",
        "ja": "政府が救済措置を承認しなければ、その老舗航空会社は数週間以内に倒産（破産）するだろう。"
      }
    ],
    "hint": {
      "en": "Go bankrupt; fail financially; sink below the surface of water.",
      "ja": "ビジネスが資金繰りに行き詰まり、存続できなくなって「破産・倒産する」こと。または物理的に水面下に沈み込んでいくこと。"
    },
    "explanation": "【正解】go under\n\n【日本語解説】\n「go under」は「（企業、銀行などが）倒産する、破産する」あるいは「（船などが）沈没する、意識を失う」という意味の句動詞です。経済的な荒波の中で、水没して消えていくようなイメージから、破綻を意味する定番ビジネス英語として使われます。\n\n【英語解説】\n'Go under' means to fail completely or go bankrupt in business, or physically to sink beneath the surface of water.",
    "advice": {
      "mika": {
        "en": "Hi! Think of a ship sinking below the ocean waves! A business going under is drowning in debt and can't keep its head above water anymore! A sad but super common economic phrase!",
        "ja": "こんにちは！大波に飲み込まれて船が海の底へ沈んでいくイメージ！借金で溺れてしまって、これ以上ビジネスを続けられない「倒産」状態を表すの。経済ニュースで本当によく見かけるフレーズよ！"
      },
      "haruka": {
        "en": "Hello. During macroeconomic contractions, small and medium enterprises are the first to go under due to cash flow vulnerabilities. Government subsidies aim to mitigate this rate to preserve structural employment.",
        "ja": "皆さんこんにちは。マクロ経済の収縮期において、中小企業はキャッシュフローの脆弱性から最も早く「倒産（go under）」します。政府の助成金は、雇用を守るためにこの倒産率を抑えることを目的としています。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_hold_back_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "hold back",
    "options": ["hold back", "keep up with", "look down on", "make up for"],
    "correct": "hold back",
    "meaning": "（感情などを）抑える、制止する、ためらう、隠す",
    "sentences": [
      {
        "en": "She tried hard to hold back her tears during the emotional farewell ceremony.",
        "ja": "彼女は、感動的な送別会の間、涙を抑えようと（流すまいと）必死に努力した。"
      }
    ],
    "hint": {
      "en": "Hesitate to act or speak, or restrain an emotion, progress, or information.",
      "ja": "自分の感情、涙、笑い、あるいは進歩や秘密の情報を、前に出さないように「内側にギュッと引きとどめてコントロールする」こと。"
    },
    "explanation": "【正解】hold back\n\n【日本語解説】\n「hold back」は「（感情・涙などを）抑える、こらえる」あるいは「（秘密などを）隠す、ためらう、発達を妨げる」という意味の多機能句動詞です。感情のダムが決壊しないように手前に「引き留める」イメージです。\n\n【英語解説】\n'Hold back' means to restrain or suppress an emotion, prevent someone or something from progressing, or withhold information or secrets.",
    "advice": {
      "mika": {
        "en": "Hi! When you are watching a sad movie but don't want your friends to see you crying, you pinch your nose and hold back your tears! That struggle of self-control is exactly this phrase!",
        "ja": "こんにちは！泣ける映画を友達と見てるとき、「絶対に泣き顔を見られたくない！」と鼻をつまんで涙をこらえる（hold back tears）ことってあるよね！あの自己コントロールの闘いがまさにこれよ！"
      },
      "haruka": {
        "en": "Hello everyone. In neurological studies, the prefrontal cortex is evaluated as the executive center responsible for holding back emotional impulses. In economics, high uncertainty causes firms to hold back capital investment.",
        "ja": "皆さんこんにちは。神経科学において、前頭前野は感情的衝動を「抑制する（hold back）」責任を負う実行中枢として評価されます。また経済においては、不確実性が高まると企業は設備投資を「手控える（hold back）」ようになります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_keep_up_with_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "keep up with",
    "options": ["keep up with", "look down on", "make up for", "pass away"],
    "correct": "keep up with",
    "meaning": "（流行やライバルに）遅れずについていく、最新情報を追う",
    "sentences": [
      {
        "en": "With technology changing so rapidly, it is hard to keep up with the latest software trends.",
        "ja": "テクノロジーが急速に変化しているため、最新のソフトウェアのトレンドに遅れずについていくのは困難である。"
      }
    ],
    "hint": {
      "en": "Stay at the same level or pace as someone or something; maintain knowledge of current events.",
      "ja": "ライバルのスピードや、急速に移り変わる流行・最新ニュースと同じ高水準・スピードを維持して、「遅れることなく追従し続ける」こと。"
    },
    "explanation": "【正解】keep up with\n\n【日本語解説】\n「keep up with」は「〜に遅れずについていく、〜の流行を追い続ける、〜と連絡を取り合う」という意味の頻出イディオムです。ペースが早い対象（技術、ファッション、ニュースなど）に置いてけぼりにされないように必死についていく状況を指します。\n\n【英語解説】\n'Keep up with' means to move or progress at the same rate as someone or something, or to remain informed about rapidly changing news and trends.",
    "advice": {
      "mika": {
        "en": "Hi! Think of running a marathon next to a super-fast athlete. You are sweating and pushing hard to keep up with them! Don't let the rapid trends leave you behind—keep up with your daily vocabulary practice!",
        "ja": "こんにちは！めちゃくちゃ足の速いマラソン選手と並んで走っているイメージ！相手のスピードから脱落しないように必死に走る（keep up with）の。英語の勉強も、日々の流行に遅れずについていこうね！"
      },
      "haruka": {
        "en": "Hello. In information science, the phenomenon of cognitive overload is caused by the biological limitation of humans trying to keep up with infinite algorithmic data feeds. Selective digital detoxification is highly recommended.",
        "ja": "皆さんこんにちは。情報科学において、認知の過負荷（キャパオーバー）は、無限のアルゴリズムデータに「遅れまいとする（keep up with）」人間の生理的限界によって引き起こされます。選択的なデジタルデトックスが強く推奨されます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_look_down_on_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "look down on",
    "options": ["look down on", "make up for", "pass away", "pass out"],
    "correct": "look down on",
    "meaning": "〜を軽蔑する、見下す、自分より劣っていると見なす",
    "sentences": [
      {
        "en": "It is highly arrogant to look down on others simply because they do not have a college degree.",
        "ja": "大学の学位を持っていないからという理由だけで、他人を見下す（軽蔑する）のは非常に傲慢である。"
      }
    ],
    "hint": {
      "en": "Regard someone or something as feeling superior; despise; consider inferior.",
      "ja": "他者に対して自分が知的・階級的・道徳的に優位にあると錯覚し、相手を「劣ったものとして上から目線で軽蔑する」こと。"
    },
    "explanation": "【正解】look down on\n\n【日本語解説】\n「look down on」は「〜を軽蔑する、見下す」という意味の句動詞です。物理的に上から見下ろすのではなく、心理的な傲慢さから他者を格下扱いする態度を指します。対義語は `look up to（〜を尊敬する）` です。\n\n【英語解説】\n'Look down on' is a phrasal verb meaning to view someone as inferior, showing an arrogant or patronizing attitude toward them.",
    "advice": {
      "mika": {
        "en": "Hi! This is the exact opposite of 'look up to' (which means to respect someone)! To 'look down on' someone is super rude—it means you think you are richer, smarter, or better than them. Let's always treat everyone with respect!",
        "ja": "こんにちは！大好きな先輩を「尊敬する（look up to）」の真逆の言葉よ！「あいつは自分より下だ」と鼻で笑うような、悲しい「見下す（look down on）」態度を指すの。誰に対してもリスペクトを忘れたくないわね！"
      },
      "haruka": {
        "en": "Hello everyone. Socio-economic stratification often engenders cognitive classism, where elite demographics look down on blue-collar vocations, ignoring the foundational role these physical workers play in stabilizing society.",
        "ja": "皆さんこんにちは。社会経済的階層化はしばしば階級的偏見を生み出し、エリート層が現場労働者の職業を「見下す（look down on）」現象が発生しますが、これは社会を安定させている現場労働者の本質的役割を無視しています。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_make_up_for_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "make up for",
    "options": ["make up for", "pass away", "pass out", "put off"],
    "correct": "make up for",
    "meaning": "〜の埋め合わせをする、償う、補う",
    "sentences": [
      {
        "en": "He bought her a beautiful bouquet of flowers to make up for forgetting her birthday.",
        "ja": "彼は彼女の誕生日を忘れてしまったことの埋め合わせをする（償う）ために、美しい花束を買った。"
      }
    ],
    "hint": {
      "en": "Compensate for something lost, missed, or deficient; atone for a mistake.",
      "ja": "過去に犯してしまった過失、遅れ、あるいは不足している要素に対して、別の良い行動や対価を提供することで「バランスをとって補う・回復させる」こと。"
    },
    "explanation": "【正解】make up for\n\n【日本語解説】\n「make up for」は「〜の埋め合わせをする、償う、補う」という意味の必須熟語です。損害やミス（不足分）を埋めてフラットにするための「補償・補填」の動作を指します。'compensate for' の親しみやすい類義語です。\n\n【英語解説】\n'Make up for' means to compensate for a bad situation, mistake, or deficit by providing something positive in return.",
    "advice": {
      "mika": {
        "en": "Hi! If you accidentally ruin a friend's book, you buy them a new one plus some chocolate to make up for your mistake! It's all about balancing the scale and making things right again!",
        "ja": "こんにちは！友達の本をうっかり汚しちゃったとき、新しい本とチョコを買って「ごめんね！」って謝るイメージ！やらかしちゃったマイナスを、プラスの行動で「埋め合わせる（make up for）」ということね！"
      },
      "haruka": {
        "en": "Hello. In carbon offsetting schemes, corporations invest in reforestation projects to make up for their industrial greenhouse gas emissions, though environmental critics question the physical equivalence of these offset metrics.",
        "ja": "皆さんこんにちは。カーボンオフセットにおいて、企業は産業活動による温室効果ガス排出の「埋め合わせ（make up for）」として植林事業に投資しますが、環境保護活動家はその実質的な等価性に疑念を呈しています。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_pass_away_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "pass away",
    "options": ["pass away", "pass out", "put off", "put up with"],
    "correct": "pass away",
    "meaning": "他界する、亡くなる、逝去する",
    "sentences": [
      {
        "en": "The elderly statesman passed away peacefully in his sleep, surrounded by his family.",
        "ja": "その高齢の政治家は、家族に囲まれながら、眠るように穏やかに他界した（亡くなった）。"
      }
    ],
    "hint": {
      "en": "A polite, gentle, and indirect way to say that someone has died.",
      "ja": "「死ぬ（die）」という直接的な単語が持つ生々しさや残酷さを避け、厳粛かつマイルドに「亡くなる・この世を去る」と表現する言い換え。"
    },
    "explanation": "【正解】pass away\n\n【日本語解説】\n「pass away」は「他界する、亡くなる、逝去する」という意味の非常に上品な婉曲表現です（euphemism）。ダイレクトな 'die' よりも、遺族への配慮や故人への敬意を示すために、公式な死亡ニュースや葬儀の場でほぼ例外なく使われます。\n\n【英語解説】\n'Pass away' is a widely accepted, polite euphemism for 'to die', showing respect and softening the emotional impact of death.",
    "advice": {
      "mika": {
        "en": "Hi! Never say 'He died' when talking directly to a grieving friend! It sounds too harsh. Always use the sweet, respectful 'pass away' to show your deep sympathy!",
        "ja": "こんにちは！大切な人を亡くして悲しんでいる友達に対して、直接的な 'die' を使うのはショックが強すぎるわ。お悔やみを言うときは、必ず優しくて敬意のこもった 'pass away' を使ってね！"
      },
      "haruka": {
        "en": "Hello everyone. The social preference for euphemisms like 'pass away' over 'die' illustrates how human culture historically conceptualizes mortality. It reframes the physical cessation of life as a spiritual transition or journey.",
        "ja": "皆さんこんにちは。「死ぬ」という即物的な表現よりも「他界する（pass away）」という婉曲表現が社会的に好まれるのは、死に対する人類の歴史的な捉え方を示しています。物理的終焉を、霊的な移行や旅路として再構成するのです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_pass_out_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "pass out",
    "options": ["pass out", "put off", "put up with", "run out of"],
    "correct": "pass out",
    "meaning": "意識を失う、気絶する、配る",
    "sentences": [
      {
        "en": "The heat in the crowded subway was so intense that one passenger passed out.",
        "ja": "混雑した地下鉄の中の熱気が凄まじかったため、乗客の1人が意識を失った（気絶した）。"
      }
    ],
    "hint": {
      "en": "Become unconscious for a short time, for example because of high heat, exhaustion, or illness.",
      "ja": "貧血、熱中症、極度の疲労、あるいはアルコールの過剰摂取などによって、脳のコントロールを失い「一時的に気絶する」こと。または書類などを「配布する」こと。"
    },
    "explanation": "【正解】pass out\n\n【日本語解説】\n「pass out」は「気絶する、意識を失う」あるいは「配布する（distribute）」という意味の句動詞です。急激な体調不良や泥酔によって、シャットダウンするように倒れる様子を表現します。※「他界する（pass away）」や「スルーする（pass up）」と混同しやすいので注意してください。\n\n【英語解説】\n'Pass out' commonly means to lose consciousness temporarily due to heat, lack of oxygen, dehydration, or extreme intoxication. It can also mean to distribute papers or flyers.",
    "advice": {
      "mika": {
        "en": "Hi! Oh no! If you drink too much at a party or stand in the boiling sun for too long, you might pass out! It's different from 'pass away'—if you pass out, you wake up soon, thank goodness!",
        "ja": "こんにちは！真夏の炎天下でずーっと立っていたりすると、脳貧血でクラクラ〜ッとなって「気絶しちゃう（pass out）」ことがあるわよね！'pass away（他界する）' と字面が似ているけれど、こっちは意識が戻るから安心して！"
      },
      "haruka": {
        "en": "Hello. In medical contexts, passing out is clinically referred to as 'syncope'. It is a transient loss of consciousness caused by temporary cerebral hypoperfusion, requiring rapid elevation of the patient's legs to restore blood flow.",
        "ja": "皆さんこんにちは。医学において、「気絶する（pass out）」ことは臨床的に「シンコペ（失神）」と呼ばれます。脳への一時的な血流低下によって生じる一過性の意識喪失であり、回復には足を高くして血流を戻すことが求められます。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_put_off_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "put off",
    "options": ["put off", "put up with", "run out of", "set off"],
    "correct": "put off",
    "meaning": "延期する、後回しにする、嫌悪感を持たせる",
    "sentences": [
      {
        "en": "You shouldn't put off going to the dentist if you have a persistent toothache.",
        "ja": "歯の痛みが続いているなら、歯医者に行くのを延期する（後回しにする）べきではない。"
      }
    ],
    "hint": {
      "en": "Postpone an event or activity, or cause someone to dislike something or feel discouraged.",
      "ja": "予定していたスケジュールを後日に移動させて「延期する」こと。または不快な見た目や臭いで人に「嫌悪感を持たせる・シラけさせる」こと。"
    },
    "explanation": "【正解】put off\n\n【日本語解説】\n「put off」は「（予定などを）延期する、後回しにする」あるいは「（人を）嫌がらせる、避ける」という意味の超重要句動詞です。`postpone` や `procrastinate（先延ばしにする）` の日常語として頻出します。また、不衛生な態度が原因で異性を「冷めさせる」場合などにも `put off` が使われます。\n\n【英語解説】\n'Put off' means to delay or postpone a planned event, or to discourage someone from liking or doing something.",
    "advice": {
      "mika": {
        "en": "Hi! Stop procrastinating! 'Put off' is the ultimate phrase for lazy days when you say, 'I'll do my homework tomorrow!' Doing that too much is a bad habit, so let's do it today!",
        "ja": "こんにちは！「宿題は明日にしよ〜っと！」って後回しにすること、ない？あの「先延ばしにする（put off）」ことよ！日常会話でも試験でも本当によく出るから、絶対にマスターしておこうね！"
      },
      "haruka": {
        "en": "Hello everyone. Psychological studies on procrastination reveal that putting off tasks is not a failure of time management, but rather an emotional regulation problem, where the individual seeks immediate relief from task-related anxiety.",
        "ja": "皆さんこんにちは。先延ばし（putting off）に関する心理学研究によると、これは時間管理の失敗ではなく、タスクに伴う不安やストレスから一時的に逃れようとする「感情制御の問題」であると分析されています。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_put_up_with_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "put up with",
    "options": ["put up with", "run out of", "set off", "stand out"],
    "correct": "put up with",
    "meaning": "〜に耐える、我慢する、嫌なことを嫌々受け入れる",
    "sentences": [
      {
        "en": "I cannot put up with the constant loud music from the neighbor's apartment anymore.",
        "ja": "隣のアパートから鳴り響き続ける大音量の音楽には、もうこれ以上耐えられない（我慢できない）。"
      }
    ],
    "hint": {
      "en": "Tolerate or accept something difficult or unpleasant without complaining.",
      "ja": "不愉快な状況、騒音、不満、あるいは人のわがままなどに対して、文句を言わずにグッと我慢して「耐え忍ぶ」こと。"
    },
    "explanation": "【正解】put up with\n\n【日本語解説】\n「put up with」は「〜に耐える、我慢する、容認する」という意味の、英語学習で最重要とされる3語構成の句動詞です。不快な状況を「抱え込み、それに付き合う（tolerate）」というニュアンスを含みます。\n\n【英語解説】\n'Put up with' is a highly common three-word phrasal verb meaning to tolerate, endure, or bear an unpleasant situation or person without complaining.",
    "advice": {
      "mika": {
        "en": "Hi! This is a massive test favorite! 'Put up with' has three words, but it means exactly the same as 'tolerate' or 'bear'! When your sibling is being super noisy but you have to stay quiet, you are putting up with them!",
        "ja": "こんにちは！試験での遭遇率ナンバーワンの超重要3語熟語！難関単語の 'tolerate（我慢する）' と完全にイコールよ！うるさい兄弟が騒いでいるのをグッと我慢して耐えている状態を指すの！"
      },
      "haruka": {
        "en": "Hello. In workplace psychology, the threshold of what employees are willing to put up with regarding toxic leadership has drastically lowered. This shift drives high turnover and demands organizational modernization.",
        "ja": "皆さんこんにちは。職場心理学において、劣悪な上司の態度に対して従業員が「耐えよう（put up with）」とする限界値は、近年大幅に低下しています。これが離職率を高め、組織の近代化を促す原因となっています。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_run_out_of_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "run out of",
    "options": ["run out of", "set off", "stand out", "take after"],
    "correct": "run out of",
    "meaning": "〜を使い果たす、切らす、ストックがなくなる",
    "sentences": [
      {
        "en": "The mountain climbers had to shorten their trip because they ran out of food and fresh water.",
        "ja": "登山家たちは、食料と新鮮な水を使い果たした（切らした）ため、旅を短縮しなければならなかった。"
      }
    ],
    "hint": {
      "en": "Use up one's supply of something, leaving none left.",
      "ja": "持っていたストックや資源が底を尽き、手元に残高がゼロになってしまうこと。"
    },
    "explanation": "【正解】run out of\n\n【日本語解説】\n「run out of」は「〜を使い果たす、切らす」という意味の非常に一般的な句動詞です。`run out` が「無くなる・切れる」という状態を表し、`of` の後ろに無くなった資源（水、お金、時間、アイデアなど）を置くことで、何が空っぽになったのかを具体的に示します。\n\n【英語解説】\n'Run out of' means to completely deplete the supply of something necessary, such as time, money, materials, or patience.",
    "advice": {
      "mika": {
        "en": "Hi! When your phone battery hits 1% or you have zero milk in the fridge, you are running out of power or milk! It's one of the most useful daily English expressions ever!",
        "ja": "こんにちは！スマホのバッテリーが1%になったり、冷蔵庫を開けたら牛乳が空っぽだったりしたとき！その「ストック切れ・使い果たし」を表す超お役立ち表現よ！試験でも必須よ！"
      },
      "haruka": {
        "en": "Hello everyone. Under ecological economics, resource depletion models predict that human industry will eventually run out of rare earth metals unless closed-loop recycling infrastructures are standardized globally.",
        "ja": "皆さんこんにちは。環境経済学において、資源枯渇モデルは、資源循環型のリサイクルインフラが世界的に標準化されない限り、人類の産業はいずれレアアースを「使い果たす（run out of）」と予測しています。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_set_off_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "set off",
    "options": ["set off", "stand out", "take after", "take over"],
    "correct": "set off",
    "meaning": "出発する、〜を引き起こす、誘発する、爆発させる",
    "sentences": [
      {
        "en": "They packed their bags early in the morning and set off on their journey across the continent.",
        "ja": "彼らは早朝に荷物をまとめ、大陸横断の旅に出発した（旅立った）。"
      }
    ],
    "hint": {
      "en": "Begin a journey, or cause a bomb or alarm to explode/sound, or trigger a reaction.",
      "ja": "新しい旅路や移動を「出発する」こと。またはアラームを鳴らしたり、事件・アレルギー反応を「引き起こす・トリガーする」こと。"
    },
    "explanation": "【正解】set off\n\n【日本語解説】\n「set off」は「（旅などに）出発する」あるいは「（爆弾・アラームなどを）爆発させる、鳴らす」「（事件・反応などを）引き起こす、誘発する」という意味の句動詞です。静止していた状態から、一気にエネルギーを「外へ放出して動かす（off）」イメージを持ちます。\n\n【英語解説】\n'Set off' has several meanings: to begin a long journey, to trigger an alarm or explosive device, or to cause a chain reaction or strong emotional response.",
    "advice": {
      "mika": {
        "en": "Hi! This word has a cool active image! You can set off on a vacation, or you can accidentally set off the fire alarm by burning your toast! It's all about pushing a button to start a big reaction!",
        "ja": "こんにちは！勢いよくスタートを切るアクティブなイメージよ！「旅行へ出発する」というハッピーな意味もあれば、トーストを焦がして「火災報知器を鳴らしちゃう（set off）」という突発的な意味もあるのよ！"
      },
      "haruka": {
        "en": "Hello. In systemic risk analysis, a localized bank failure can set off a systemic liquidity crisis across the entire financial network if trust is not restored immediately through swift fiscal intervention.",
        "ja": "皆さんこんにちは。システムリスク分析において、迅速な財政介入によって信用が回復されない限り、地方銀行の破綻は金融ネットワーク全体に「流動性危機を誘発する（set off）」恐れがあります。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_stand_out_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "stand out",
    "options": ["stand out", "take after", "take over", "turn down"],
    "correct": "stand out",
    "meaning": "際立つ、著しく目立つ、突出している",
    "sentences": [
      {
        "en": "Her exceptional leadership skills made her stand out from the other candidates for the promotion.",
        "ja": "彼女の卓越したリーダーシップスキルのおかげで、彼女は昇進候補の他のメンバーの中でひときわ際立っていた（目立っていた）。"
      }
    ],
    "hint": {
      "en": "Be easily noticeable or prominent, especially for being much better than others.",
      "ja": "集団や一般的な背景の中から、突出した実力や個性によって、誰の目にも明らかなほど「ひときわ際立って目立つ」こと。"
    },
    "explanation": "【正解】stand out\n\n【日本語解説】\n「stand out」は「際立つ、目立つ、群を抜く」という意味の超重要句動詞です。並んでいる状態から「一歩前に突き出て立っている（stand out）」というイメージから、他者よりも圧倒的に優れている様子や、奇抜で視覚的に目立つ様子を表現します。\n\n【英語解説】\n'Stand out' means to be highly visible, easily noticed, or clearly superior relative to a surrounding group or background.",
    "advice": {
      "mika": {
        "en": "Hi! Imagine wearing a bright yellow neon dress at a formal black-tie dinner! You will absolutely stand out! In school and career, having unique skills will make you stand out from the crowd in a great way!",
        "ja": "こんにちは！全員が黒のスーツを着ているパーティーで、一人だけネオンイエローのドレスを着ている姿を想像して！絶対に「めちゃくちゃ目立つ（stand out）」でしょ？強みを持って周りから一歩抜け出そう！"
      },
      "haruka": {
        "en": "Hello everyone. In evolutionary biology, specific visual traits are selected to stand out to attract mates or deter predators, a mechanism known as aposematism or warning coloration in toxic species.",
        "ja": "皆さんこんにちは。進化生物学において、配偶者を引きつけたり捕食者を威嚇するために、特定の視覚的特徴が「際立つ（stand out）」ように選択されます。これは毒を持つ生物における「警告色（aposematism）」として知られるメカニズムです。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_take_after_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "take after",
    "options": ["take after", "take over", "turn down", "wind up"],
    "correct": "take after",
    "meaning": "（親や親族に）似ている、生き写しである",
    "sentences": [
      {
        "en": "He really takes after his father in both his artistic talent and quiet temperament.",
        "ja": "彼は芸術的な才能と穏やかな気質の双方において、本当に父親に似ている（そっくりだ）。"
      }
    ],
    "hint": {
      "en": "Resemble a parent or relative in appearance, character, or behavior.",
      "ja": "外見、性格、癖、あるいは才能などの遺伝的特徴において、自分の親や年長の親族に「そっくりである」「生き写しである」こと。"
    },
    "explanation": "【正解】take after\n\n【日本語解説】\n「take after」は「（親や親族に）似ている」という意味の重要句動詞です。単に「似ている（resemble）」だけでなく、血のつながりがある上の世代（親など）の背中を「追いかけて引き継ぐ」というニュアンスを含みます。※主に「性格や能力」の遺伝に多く使われます。\n\n【英語解説】\n'Take after' is a phrasal verb meaning to resemble a family member (usually a parent) in physical appearance, personality traits, or cognitive abilities.",
    "advice": {
      "mika": {
        "en": "Hi! Don't use 'resemble' all the time! 'Take after' is the perfect, friendly idiom when people say, 'Oh, you have your mother's beautiful smile!' It's all about family genetics!",
        "ja": "こんにちは！「お父さんにそっくりだね！」って言いたいとき、堅い 'resemble' よりこの 'take after' を使うとすごく自然でネイティブっぽいよ！容姿だけじゃなく「頑固な性格」が似てるときにも使われるわ！"
      },
      "haruka": {
        "en": "Hello. In developmental genetics, the debate over how much children take after their parents regarding cognitive traits involves complex calculations of heritability, parsing environmental variables from biological inheritance.",
        "ja": "皆さんこんにちは。発達遺伝学において、子供が認知的能力の面でどれほど親に「似る（take after）」かという議論は、環境変数と遺伝的要因を注意深く分類する、複雑な遺伝率の計算を伴います。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_take_over_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "take over",
    "options": ["take over", "turn down", "wind up", "wear one's heart on one's sleeve"],
    "correct": "take over",
    "meaning": "（役職や支配権を）引き継ぐ、買収する、乗っ取る",
    "sentences": [
      {
        "en": "The vice president is scheduled to take over the company when the founder retires next month.",
        "ja": "来月創業者が出家して退任する際、副社長が会社を引き継ぐ（経営を引き継ぐ）予定である。"
      }
    ],
    "hint": {
      "en": "Assume control of something, such as a business, state, role, or responsibility.",
      "ja": "前の担当者や企業から、コントロール権、責任、役職、あるいは企業支配権を「譲り受けて自分の管理下に置く」こと。"
    },
    "explanation": "【正解】take over\n\n【日本語解説】\n「take over」は「（仕事や会社などを）引き継ぐ、引き受ける、買収する、乗っ取る」という意味の超重要句動詞です。M&Aの「買収（takeover）」の名詞形としても重要で、支配権の移行を表現する際のマストハブ表現です。\n\n【英語解説】\n'Take over' means to assume control or leadership of a business, position, task, or territory from someone else.",
    "advice": {
      "mika": {
        "en": "Hi! When you are playing a video game and get tired, you hand the controller to your friend and say, 'Here, take over!' That transition of control is exactly this phrase! Super common in corporate news!",
        "ja": "こんにちは！ゲームで遊んでいて疲れたとき、コントローラーを友達に渡して「はい、交代して！（take over）」って言うのと同じイメージ！ビジネスでは「会社を引き継ぐ」「買収する」という大きな意味になるよ！"
      },
      "haruka": {
        "en": "Hello everyone. In corporate finance, a hostile takeover occurs when an acquiring entity attempts to take over a target firm by purchasing shares directly from stockholders, bypassing board approval.",
        "ja": "皆さんこんにちは。コーポレートファイナンスにおいて、敵対的買収（hostile takeover）は、買収企業がターゲット企業の取締役会の承認を得ず、株主から直接株式を買い集めて「会社を乗っ取ろう（take over）」とする行為を指します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_turn_down_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "turn down",
    "options": ["turn down", "wind up", "wear one's heart on one's sleeve", "worth one's salt"],
    "correct": "turn down",
    "meaning": "（提案や要求を）断る、却下する、音量を下げる",
    "sentences": [
      {
        "en": "She had to turn down the job offer because the salary was too low.",
        "ja": "給料が低すぎたため、彼女はその仕事のオファーを断ら（却下せ）ざるを得なかった。"
      }
    ],
    "hint": {
      "en": "Reject an offer, invitation, or application, or reduce the volume, heat, or flow of something.",
      "ja": "提示された魅力的なオファーや招待、提案を「拒絶する、断る」こと。またはテレビやクーラーの出力を「下げる」こと。"
    },
    "explanation": "【正解】turn down\n\n【日本語解説】\n「turn down」は「（オファーや提案などを）断る、却下する」あるいは「（音量や火力を）下げる」という意味の最重要句動詞です。`reject` や `decline` の日常的かつ強力な類義語として使われます。\n\n【英語解説】\n'Turn down' means to reject or decline an offer, request, or application, or physically to decrease the volume, temperature, or intensity of a device.",
    "advice": {
      "mika": {
        "en": "Hi! You can turn down the music when it's too loud, or you can turn down a job offer when the salary isn't good enough! It's one of those amazing phrases with two totally different, super-useful meanings!",
        "ja": "こんにちは！テレビの音がうるさいから「音を下げる（turn down）」という意味と、仕事のオファーを「断る（turn down）」という、全く違う2つの意味があるの！どちらも日常で絶対に使うから覚えておいてね！"
      },
      "haruka": {
        "en": "Hello. In credit risk assessments, banks will systematically turn down mortgage applications if the applicant's debt-to-income ratio exceeds standardized risk parameters, protecting the institution's capital adequacy.",
        "ja": "皆さんこんにちは。与信リスク評価において、申請者の債務対収入比率が標準リスク基準を超えている場合、銀行は自己資本比率を保護するために、住宅ローンの申請をシステマティックに「却下（turn down）」します。"
      }
    }
  },
  {
    "id": "eiken_1_vocab_wind_up_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 語彙選択",
    "question": "wind up",
    "options": ["wind up", "wear one's heart on one's sleeve", "worth one's salt", "skirt the borders of"],
    "correct": "wind up",
    "meaning": "結局〜になる、最後には〜に至る、終わりにする、ネジを巻く",
    "sentences": [
      {
        "en": "If you keep spending money so recklessly, you will wind up completely broke.",
        "ja": "そんなに無謀にお金を使い続けていたら、最後には（結局）無一文になってしまうぞ。"
      }
    ],
    "hint": {
      "en": "Find oneself in a particular situation or place, typically an unpleasant one, as a result of a series of events.",
      "ja": "様々な行動やアクシデントの結果として、最終的に想定していなかった特定の状況や場所に「行き着く・結局〜になる」こと。"
    },
    "explanation": "【正解】wind up\n\n【日本語解説】\n「wind up」は「結局〜になる（end up）」あるいは「（会議などを）終わりにする、ネジを巻く」「人を怒らせる」という意味の句動詞です。ぐるぐると糸を巻いていって、最後にキュッと結びつくイメージから、行動の最終到達点（好ましくない結果であることが多い）を示します。\n\n【英語解説】\n'Wind up' means to end up in a particular state, situation, or location after a series of decisions or events. It can also mean to conclude a meeting, or to annoy someone intentionally.",
    "advice": {
      "mika": {
        "en": "Hi! 'Wind up' is like a spiral path! You walk and walk, and eventually, you 'wind up' in a surprising place! It's very similar to 'end up'—like 'I winded up getting lost in Tokyo!' (Note: past tense is 'wound up'!)",
        "ja": "こんにちは！ぐるぐる巻きの道を歩いていって、最終的に「こんな場所に行き着いちゃった！（wound up）」というニュアンス。'end up' とほぼ同じ意味よ！過去形が 'wound up（ワウンドアップ）' になる不規則変化に注意！"
      },
      "haruka": {
        "en": "Hello everyone. In corporate bankruptcy proceedings, to 'wind up' a company refers to the formal liquidation of its assets to settle outstanding debts with creditors before the legal dissolution of the corporate entity.",
        "ja": "皆さんこんにちは。会社法において、会社を「清算・解散する（wind up）」とは、法人が消滅する前に、未払いの債務を整理するために会社の資産を公式に換価処分（清算）する手続きを指します。"
      }
    }
  },

  // -------------------------------------------------------------
  // ここから短文空所補充 (25問)
  // -------------------------------------------------------------
  {
    "id": "eiken_1_fill_in_wear_ones_heart_on_ones_sleeve_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "As an emotional person, she always _______, making it easy to know when she is upset.",
    "options": ["wears her heart on her sleeve", "is worth her salt", "skirts the borders of", "conduces to"],
    "correct": "wears her heart on her sleeve",
    "meaning": "感情をあからさまにする",
    "sentences": [
      {
        "en": "As an emotional person, she always wears her heart on her sleeve, making it easy to know when she is upset.",
        "ja": "感情豊かな人なので、彼女はいつも感情をあからさまに表し、怒っているときはすぐに分かる。"
      }
    ],
    "hint": {
      "en": "She is 'emotional' and it is 'easy to know' how she feels. She does not hide her emotions.",
      "ja": "「感情豊かな人（emotional person）」であり、「怒っているときなどがすぐに分かる（easy to know when she is upset）」という説明から、彼女が自分の感情を一切隠さず「オープンに表現している」状態を指す熟語を選びます。"
    },
    "explanation": "【正解】wears her heart on her sleeve\n\n【日本語解説】\n「感情がすぐ顔や態度に出る（wears her heart on her sleeve）ので、怒っているとすぐにバレる」という、人の性格や心理描写における完璧なイディオムの適用です。\n\n【英語解説】\n'Wears her heart on her sleeve' is correct because the context describes an emotionally transparent person whose feelings are easily readable.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the clues: 'emotional person' and 'easy to know when she is upset'. If she can't hide her feelings, she is definitely wearing her heart on her sleeve! A classic English character description!",
        "ja": "こんにちは！ヒントは 'emotional person' と 'easy to know（簡単に分かる）'。喜怒哀楽がぜんぶ表に出ちゃう素直な人を表す最高のイディオム 'wear one's heart on one's sleeve' が大正解よ！"
      },
      "haruka": {
        "en": "Hello. This sentence highlights the interpersonal vulnerability of wearing one's heart on one's sleeve. In highly competitive corporate environments, maintaining emotional poker face is often preferred to prevent tactical exploitation.",
        "ja": "皆さんこんにちは。この文は、感情を露骨にする（wear one's heart on one's sleeve）ことの対人関係における脆さを描いています。競争の激しいビジネス環境では、交渉相手に手の内を読まれないよう、感情を表に出さないポーカーフェイスが好まれることが多いです。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_worth_ones_salt_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Any accountant _______ should have spotted the discrepancies in the audit report immediately.",
    "options": ["worth their salt", "skirting the borders of", "conducing to", "frittering away"],
    "correct": "worth their salt",
    "meaning": "有能な、給料に値する",
    "sentences": [
      {
        "en": "Any accountant worth their salt should have spotted the discrepancies in the audit report immediately.",
        "ja": "有能な（給料に見合うだけの価値がある）会計士であれば、監査報告書の不一致にすぐ気づくべきだった。"
      }
    ],
    "hint": {
      "en": "The sentence states that 'any competent accountant' who is good at their job must find the errors quickly.",
      "ja": "「プロの会計士たるもの（Any accountant...）」、有能で給料分の仕事をこなす者であれば、報告書の矛盾（discrepancies）に即座に気づくべきだった（should have spotted）という文脈です。"
    },
    "explanation": "【正解】worth their salt\n\n【日本語解説】\n「プロとして『一人前の・有能な（worth their salt）』会計士であれば、監査資料のミスに一瞬で気づくべきだった」という、専門職としての最低限の能力水準を問う定番の文脈です。\n\n【英語解説】\n'Worth their salt' is the correct idiomatic phrase, qualifying 'accountant' to mean competent and deserving of professional status.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the structure: 'Any [professional] _______ should have...'. This is the absolute signature structure for 'worth their salt'! It means 'if they are actually good at their job'!",
        "ja": "こんにちは！`Any [職業] worth their salt should...`（〜たるもの、一人前なら当然...すべきだ）は、この熟語が使われる鉄板の構文よ！テストに出たら一瞬で解けるようにパターンを覚えよう！"
      },
      "haruka": {
        "en": "Hello everyone. The phrase functions as an evaluative conditional. In professional ethics, declaring that a practitioner is 'worth their salt' implies they meet the rigorous baseline standards established by their governing guild or licensing board.",
        "ja": "皆さんこんにちは。この表現はプロとしての能力を評価する条件文として機能します。専門職倫理において、実践者が「給料に値する（worth their salt）」と言うことは、公的なライセンス委員会が定める厳格な基準を満たしていることを含意します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_skirt_the_borders_of_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The comedian's controversial jokes _______ offensive hate speech.",
    "options": ["skirted the borders of", "conduced to", "frittered away", "ran the gauntlet of"],
    "correct": "skirted the borders of",
    "meaning": "〜の境界線すれすれを行く",
    "sentences": [
      {
        "en": "The comedian's controversial jokes skirted the borders of offensive hate speech.",
        "ja": "そのコメディアンの物議を醸すジョークは、攻撃的なヘイトスピーチの境界線すれすれ（限りなく近い状態）を進んでいた。"
      }
    ],
    "hint": {
      "en": "The jokes were 'controversial' and extremely close to being classified as 'offensive hate speech', but didn't quite cross the line.",
      "ja": "ジョークが「物議を醸す（controversial）」ものであり、完全にアウトな「攻撃的ヘイトスピーチ（offensive hate speech）」の領域に限りなく近いグレーゾーンを攻めていたことを示します。"
    },
    "explanation": "【正解】skirted the borders of\n\n【日本語解説】\n「物議を醸すコメディアンのジョークが、ヘイトスピーチという禁止ラインの『境界線すれすれ（skirted the borders of）』を攻めていた」という、表現の自由や放送倫理に関する現代的な文脈です。\n\n【英語解説】\n'Skirted the borders of' is correct because it describes language or behavior that stays on the edge of offensive or illegal limits without actually crossing over.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'controversial jokes' and 'hate speech'. He didn't get arrested, but his jokes were so close to the bad zone! He was skirting the borders of danger!",
        "ja": "こんにちは！ヒントは「物議を醸すジョーク」と「ヘイトスピーチ」。完全にアウトではないけれど、あと一歩で炎上・違法になるような危険な境界線上を歩く動作を 'skirt the borders of' と言うのよ！"
      },
      "haruka": {
        "en": "Hello. In media studies, analyzing how satire skirts the borders of slander reveals the evolving public consensus on acceptable discourse. Comedians test these social limits, serving as cultural barometers.",
        "ja": "皆さんこんにちは。メディア研究において、風刺が「誹謗中傷の境界線すれすれ（skirts the borders of slander）」を行く様子を分析することは、許容される言説に関する社会の合意の変遷を明らかにします。コメディアンは社会の限界値を試すバロメーターなのです。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_conduce_to_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Regular exercise and a balanced diet greatly _______ long-term health and well-being.",
    "options": ["conduce to", "fritter away", "run the gauntlet of", "die down"],
    "correct": "conduce to",
    "meaning": "〜に貢献する、〜を促す",
    "sentences": [
      {
        "en": "Regular exercise and a balanced diet greatly conduce to long-term health and well-being.",
        "ja": "定期的な運動とバランスの取れた食事は、長期的な健康と幸福に大いに貢献する（を促す）。"
      }
    ],
    "hint": {
      "en": "Good habits like exercise and healthy food 'help to promote' or 'lead to' good health.",
      "ja": "「運動と食事（exercise and diet）」という良い習慣が、最終的な「健康と幸福（health and well-being）」という好ましい状態を「引き起こすのを助ける・貢献する」という文脈です。"
    },
    "explanation": "【正解】conduce to\n\n【日本語解説】\n「運動と理にかなった食生活が、長期的な健康（long-term health）に『大いに貢献する・もたらす（conduce to）』」という、健康科学や医学論文における非常に格調高い表現です。\n\n【英語解説】\n'Conduce to' is correct here as a formal transitive verb phrase meaning to bring about or contribute to a desirable state of health.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the preposition 'to' after the blank! 'Conduce to' is a very formal, beautiful academic phrase. It's much classier than just saying 'contribute to'!",
        "ja": "こんにちは！空所の直後にある前置詞 'to' が強力な道しるべ！「健康に大いに貢献する（conduce to）」は、'contribute to' の超フォーマルな親戚として、英検1級の読解問題で威力を発揮するわよ！"
      },
      "haruka": {
        "en": "Hello everyone. In public health policy briefs, linguistic precision is paramount. Utilizing 'conduce to' clarifies that the lifestyle interventions are positive contributing factors rather than singular, simplistic direct causes.",
        "ja": "皆さんこんにちは。公衆衛生の政策書において、言葉の正確性は極めて重要です。'conduce to' を使用することで、生活習慣の介入が、単一の直接的要因ではなく「複合的に貢献する好ましい要因」であることを明確に表現できます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_fritter_away_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Instead of focusing on his studies, he _______ his college years playing video games.",
    "options": ["frittered away", "ran the gauntlet of", "died down", "drew up"],
    "correct": "frittered away",
    "meaning": "少しずつ無駄にする、浪費する",
    "sentences": [
      {
        "en": "Instead of focusing on his studies, he frittered away his college years playing video games.",
        "ja": "勉強に集中する代わりに、彼はビデオゲームをして大学時代の年月を無駄遣いして（浪費して）過ごした。"
      }
    ],
    "hint": {
      "en": "He wasted 'his college years' on a trivial activity ('playing video games') instead of studying.",
      "ja": "「勉強に集中する代わりに（Instead of focusing on studies）」、「ゲームをして（playing video games）」、せっかくの「大学生活の数年間（college years）」を「無駄に浪費してしまった」というネガティブな文脈です。"
    },
    "explanation": "【正解】frittered away\n\n【日本語解説】\n「学業を無視して、ゲーム三昧の生活で大学の4年間を『少しずつ浪費してしまった（frittered away）』」という、時間の無駄遣いに対する反省や批判の完璧な文脈です。\n\n【英語解説】\n'Frittered away' is correct because it describes the gradual, minor wasting of a valuable resource (time) on unproductive activities.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'playing video games' instead of studying. Day by day, hour by hour, his college years disappeared! That slow, chibichibi waste of time is exactly what it means to 'fritter away'!",
        "ja": "こんにちは！ヒントは「勉強する代わりにゲーム三昧」。毎日少しずつ時間を垂れ流して、気付いたら大学生活が終わっちゃった…という「ちびちびした時間の浪費」を 'fritter away' と言うの！気を引き締めないとね！"
      },
      "haruka": {
        "en": "Hello. In developmental psychology, the inability to delay gratification leads students to fritter away critical periods of skill acquisition on instant-gratification loops, compromising their long-term professional prospects.",
        "ja": "皆さんこんにちは。発達心理学において、欲求充足を先延ばしにする能力の欠如は、学生が「技術習得の重要な時期を浪費する（fritter away）」ことにつながり、長期的なキャリアの見通しを損なう原因になります。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_run_the_gauntlet_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The CEO had to _______ of angry reporters and shareholders after the scandal broke.",
    "options": ["run the gauntlet", "die down", "draw up", "drop out"],
    "correct": "run the gauntlet",
    "meaning": "非難の嵐に晒される、厳しい追及を受ける",
    "sentences": [
      {
        "en": "The CEO had to run the gauntlet of angry reporters and shareholders after the scandal broke.",
        "ja": "スキャンダルが発覚した後、CEOは怒れる記者や株主たちによる集中攻撃（厳しい追及の試練）を浴びる羽目になった。"
      }
    ],
    "hint": {
      "en": "The CEO had to face a terrifying group of 'angry reporters and shareholders' asking hard questions.",
      "ja": "「スキャンダル発覚後（after the scandal broke）」、怒り狂った「記者や株主たち（angry reporters and shareholders）」の猛烈な質問攻めやフラッシュの嵐の中を通り抜け、厳しい「集中攻撃に耐え抜かなければならなかった」状況を指します。"
    },
    "explanation": "【正解】run the gauntlet\n\n【日本語解説】\n「不祥事の後、経営トップが怒れる記者会見や株主総会の『厳しい追及の集中砲火を浴びた（run the gauntlet of...）』」という、企業の危機管理やスキャンダル報道における超重要・高難度の慣用表現です。\n\n【英語解説】\n'Run the gauntlet' is correct because it metaphorically describes facing a hostile barrage of criticism and tough questions from a crowd.",
    "advice": {
      "mika": {
        "en": "Hi! Notice the preposition 'of' after the blank: 'run the gauntlet of [angry people]'. This is the absolute classic pattern for this high-level idiom! Master it and sound like an executive!",
        "ja": "こんにちは！空所の直後にある前置詞 'of' が手がかり！`run the gauntlet of [怒っている人々]` という形は、メディアやビジネス英語のニュースで本当によく使われる鉄板のパターンよ！"
      },
      "haruka": {
        "en": "Hello everyone. For public figures, running the gauntlet represents a brutal but necessary performative trial in democratic societies. Evading this scrutiny altogether is often perceived as an admission of guilt, exacerbating the crisis.",
        "ja": "皆さんこんにちは。公人にとって、非難の嵐に晒されること（running the gauntlet）は、民主主義社会における過酷ですが不可避なパフォーマンス的試練です。この精査を完全に回避することは罪の承認とみなされ、危機を悪化させます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_die_down_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The storm finally began to _______, leaving behind a trail of broken branches.",
    "options": ["die down", "draw up", "drop out", "go under"],
    "correct": "die down",
    "meaning": "次第に静まる、弱まる",
    "sentences": [
      {
        "en": "The storm finally began to die down, leaving behind a trail of broken branches.",
        "ja": "嵐はついに次第に静まり（弱まり）始め、折れた枝の爪痕を残していった。"
      }
    ],
    "hint": {
      "en": "The violent 'storm' was finally getting weaker and quieter.",
      "ja": "激しかった「嵐（storm）」が、ようやくピークを越えて「徐々に勢力を弱め、静まっていった」ことを表す句動詞が入ります。"
    },
    "explanation": "【正解】die down\n\n【日本語解説】\n「激しい風雨の嵐（storm）が、ついに『静まり（die down）』始め、街路樹の枝が折れるなどの被害を残した」という、気象や災害描写の最も基本的な文脈です。\n\n【英語解説】\n'Die down' is the correct phrasal verb, describing the gradual weakening and calming of an atmospheric disturbance (the storm).",
    "advice": {
      "mika": {
        "en": "Hi! When the wind stops howling and the heavy rain slowly turns into a light drizzle, the storm is dying down! It's the perfect natural expression for weather shifts!",
        "ja": "こんにちは！台風や嵐が去って、ゴーゴーという風の音が消え、雨がだんだん弱くなっていくあの瞬間！自然現象が「穏やかになる・静まる」様子を表す一番自然な英語が 'die down' よ！"
      },
      "haruka": {
        "en": "Hello. In meteorology, as a low-pressure system moves away or loses its thermal energy source, wind speeds decrease. We describe this thermodynamic stabilization as the storm dying down, a transition preceding damage assessment.",
        "ja": "皆さんこんにちは。気象学において、低気圧が遠ざかるか熱エネルギー源を失うと、風速が低下します。この熱力学的な安定化プロセスを、嵐が「静まる（die down）」と表現し、その後に被害状況の確認が行われます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_draw_up_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The legal department was instructed to _______ a new contract for the partnership.",
    "options": ["draw up", "drop out", "go under", "hold back"],
    "correct": "draw up",
    "meaning": "起草する、作成する",
    "sentences": [
      {
        "en": "The legal department was instructed to draw up a new contract for the partnership.",
        "ja": "法務部は、その提携に関する新しい契約書を作成（起草）するよう指示された。"
      }
    ],
    "hint": {
      "en": "The 'legal department' was told to 'write and prepare' a formal document ('a new contract').",
      "ja": "「法務部門（legal department）」が仕事として「新しい契約書（new contract）」を「正式に起草・作成する」という指示（instructed）を受けたことを説明しています。"
    },
    "explanation": "【正解】draw up\n\n【日本語解説】\n「企業の法務部が、新たな業務提携のための契約書を『起草・作成する（draw up）』」という、企業間取引や法務実務における完璧なビジネス英語の文脈です。\n\n【英語解説】\n'Draw up' is correct because it specifically refers to the formal process of drafting official agreements, laws, or contracts.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the key word: 'legal department' and 'contract'. Legal teams don't just scribble notes—they formally 'draw up' contracts with lots of precise clauses! An essential business collocation!",
        "ja": "こんにちは！ヒントは 'legal department（法務部）' と 'contract（契約書）'。ビジネス書類をただ書くだけでなく、法的に有効なフォーマットで「起草する」という時に 'draw up' が100%の相棒になるのよ！"
      },
      "haruka": {
        "en": "Hello everyone. In corporate transactions, the initial drafting stage is critical. The legal team must draw up the document in a manner that preempts ambiguities, ensuring that the contractual obligations are clear and legally binding.",
        "ja": "皆さんこんにちは。企業間取引において、最初の起草段階は極めて重要です。法務チームは、将来の曖昧性を排除し、契約義務が明確かつ法的拘束力を持つように文書を「起草する（draw up）」必要があります。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_drop_out_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Several students decided to _______ the rigorous doctoral program due to intense stress.",
    "options": ["drop out of", "go under", "hold back", "keep up with"],
    "correct": "drop out of",
    "meaning": "〜を中退する、脱落する",
    "sentences": [
      {
        "en": "Several students decided to drop out of the rigorous doctoral program due to intense stress.",
        "ja": "あまりにも激しいストレスが原因で、数人の学生が過酷な博士課程を中退（脱落）することを決意した。"
      }
    ],
    "hint": {
      "en": "The students chose to 'leave' or 'stop participating in' the difficult PhD course because of stress.",
      "ja": "「深刻なストレス（intense stress）」のために、非常に厳しい「博士課程（doctoral program）」を途中で諦めて「辞める・中退する」という判断を下した生徒たちの状況を表します。"
    },
    "explanation": "【正解】drop out of\n\n【日本語解説】\n「あまりの過酷さとストレスから、大学院の博士課程を『中退する（drop out of）』決断をした学生がいた」という、高等教育や学術界のメンタルヘルス課題に関する標準的な文脈です。※選択肢で `drop out of` となっているため、前置詞が補完されています。\n\n【英語解説】\n'Drop out of' is the correct phrasal verb here, meaning to formally withdraw from a academic program or school before finishing.",
    "advice": {
      "mika": {
        "en": "Hi! Stress in a PhD program is no joke! When the pressure gets too high, some students choose to 'drop out of' the school. Notice how 'out' and 'of' work together before 'the doctoral program'!",
        "ja": "こんにちは！博士課程のプレッシャーは想像を絶する厳しさ！途中で「中退する」という時には、後ろに 'of' を伴う 'drop out of' がぴったり当てはまるわ。文法の接続もしっかりチェックしてね！"
      },
      "haruka": {
        "en": "Hello. Academic retention research shows that the attrition rate in stem doctoral programs is heavily correlated with systemic isolation. Supporting graduate students' mental health is vital to prevent them from dropping out.",
        "ja": "皆さんこんにちは。学業継続に関する研究によると、科学技術分野の博士課程における退学率は、構造的な孤立感と強く相関しています。大学院生のメンタルヘルス支援は、彼らの「中退（drop out）」を防ぐために不可欠です。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_go_under_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "If the government doesn't approve the bailout, the legacy airline will _______ within weeks.",
    "options": ["go under", "hold back", "keep up with", "look down on"],
    "correct": "go under",
    "meaning": "倒産する、破産する",
    "sentences": [
      {
        "en": "If the government doesn't approve the bailout, the legacy airline will go under within weeks.",
        "ja": "政府が救済措置を承認しなければ、その老舗航空会社は数週間以内に倒産（破産）するだろう。"
      }
    ],
    "hint": {
      "en": "If there is no financial help ('bailout') from the state, the famous airline company will 'go bankrupt'.",
      "ja": "「政府の公的資金救済（government bailout）」が得られなければ、その大手有名航空会社（legacy airline）が資金ショートを起こして「破産・倒産してしまう」という危機的状況を説明する表現です。"
    },
    "explanation": "【正解】go under\n\n【日本語解説】\n「公的救済（bailout）が得られなければ、航空会社が数週間以内に『倒産する（go under）』」という、国家による市場介入や大型倒産危機を報じる経済ニュースの超定番文脈です。\n\n【英語解説】\n'Go under' is the correct phrasal verb representing business bankruptcy and total financial collapse.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'bailout' (government money to save a company)! If you need a bailout but don't get it, your company is going to 'go under'—bankrupt and closed forever!",
        "ja": "こんにちは！最大のヒントは 'bailout（政府による救済融資）'！これを貰えなければ、老舗の大きな会社であっても数週間で「倒産（go under）」してしまうという、リアルな経済ニュースのシチュエーションね！"
      },
      "haruka": {
        "en": "Hello everyone. The collapse of a legacy carrier is a major socio-economic event. Governments often provide bailouts to prevent them from going under, as the sudden loss of aviation infrastructure can trigger systemic regional recession.",
        "ja": "皆さんこんにちは。大手航空会社の経営破綻は重大な社会経済的打撃です。航空インフラの突然の喪失は地域的な不況を誘発するため、政府は航空会社が「倒産する（go under）」のを防ぐために公的救済を施すことが多いです。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_hold_back_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "She tried hard to _______ her tears during the emotional farewell ceremony.",
    "options": ["hold back", "keep up with", "look down on", "make up for"],
    "correct": "hold back",
    "meaning": "（涙などを）こらえる、抑える",
    "sentences": [
      {
        "en": "She tried hard to hold back her tears during the emotional farewell ceremony.",
        "ja": "彼女は、感動的な送別会の間、涙を抑えようと（流すまいと）必死に努力した。"
      }
    ],
    "hint": {
      "en": "She fought hard to 'prevent' her 'tears' from falling during a sad goodbye party.",
      "ja": "「感動的なお別れの式典（emotional farewell ceremony）」で、彼女が流れそうになる自分の「涙（tears）」を「溢れ出さないように必死にこらえた・抑えた」という、人の感情コントロールを表現する定番文脈です。"
    },
    "explanation": "【正解】hold back\n\n【日本語解説】\n「感動的な送別会において、涙を必死にこらえる（hold back her tears）」という、極めて一般的な英語表現のコロケーションです。`hold back tears` は絶対に覚えるべき表現です。\n\n【英語解説】\n'Hold back' is correct here because it means to suppress or control a strong emotional impulse, in this case, tears.",
    "advice": {
      "mika": {
        "en": "Hi! The clue is 'tears'! In English, tears are almost always 'held back' when people try to stay strong and not cry in public! Practice this beautiful phrase!",
        "ja": "こんにちは！後ろにある目的語 'tears（涙）' が最大のシグナルよ！人前で泣くのを必死に我慢して耐えるとき、英語では絶対に 'hold back tears' という表現を使うの！感情を抑えるという意味の定番よ！"
      },
      "haruka": {
        "en": "Hello. Suppressing lacrimation, or 'holding back tears', requires significant autonomic nervous system control. In interpersonal communication, showing vulnerability by not holding back tears can sometimes foster deeper social bonds.",
        "ja": "皆さんこんにちは。涙をこらえる（holding back tears）行為は、自律神経系の強い制御を必要とします。対人コミュニケーションにおいては、あえて涙をこらえず脆さをさらけ出すことが、かえって深い信頼関係を築くこともあります。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_keep_up_with_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "With technology changing so rapidly, it is hard to _______ the latest software trends.",
    "options": ["keep up with", "look down on", "make up for", "pass away"],
    "correct": "keep up with",
    "meaning": "遅れずについていく",
    "sentences": [
      {
        "en": "With technology changing so rapidly, it is hard to keep up with the latest software trends.",
        "ja": "テクノロジーが急速に変化しているため、最新のソフトウェアのトレンドに遅れずについていくのは困難である。"
      }
    ],
    "hint": {
      "en": "The technology changes 'rapidly', so it's difficult to 'stay updated' and not get left behind by the trends.",
      "ja": "「テクノロジーが激しいスピードで進化している（technology changing so rapidly）」ため、最新の「ソフトウェアのトレンド（software trends）」に「置いていかれず、しっかり追随し続ける」のが難しいと述べています。"
    },
    "explanation": "【正解】keep up with\n\n【日本語解説】\n「進化の速い技術トレンドに、遅れることなく情報収集してついていく（keep up with trends）」という、ITビジネスや現代社会のスピード感を論じるためのマストフレーズです。\n\n【英語解説】\n'Keep up with' is the correct phrasal verb, meaning to maintain the same pace of knowledge and awareness as a rapidly advancing topic.",
    "advice": {
      "mika": {
        "en": "Hi! Think of the fast-paced digital world! Every day there is a new app or AI tool! Trying to learn them all is tough—you are struggling to keep up with them! A super common daily phrase!",
        "ja": "こんにちは！毎日新しいAIツールやアプリが登場する現代社会！あの猛スピードの進化に「遅れずについていく（keep up with）」ことの大変さを表す、超頻出の超重要イディオムよ！"
      },
      "haruka": {
        "en": "Hello everyone. The continuous pressure to keep up with ephemeral digital paradigms is a major source of modern workplace anxiety. Organizations must establish structured learning frameworks to support their staff.",
        "ja": "皆さんこんにちは。常に新しいデジタル技術に「遅れまいとする（keep up with）」プレッシャーは、現代の職場における大きなストレス源です。企業は社員を支援するための学習システムを構築すべきです。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_look_down_on_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "It is highly arrogant to _______ others simply because they do not have a college degree.",
    "options": ["look down on", "make up for", "pass away", "pass out"],
    "correct": "look down on",
    "meaning": "〜を見下す、軽蔑する",
    "sentences": [
      {
        "en": "It is highly arrogant to look down on others simply because they do not have a college degree.",
        "ja": "大学の学位を持っていないからという理由だけで、他人を見下す（軽蔑する）のは非常に傲慢である。"
      }
    ],
    "hint": {
      "en": "The sentence criticizes an 'arrogant' behavior of treating people without a 'college degree' as inferior.",
      "ja": "「大卒の学位を持っていない（do not have a college degree）」という理由だけで、他人を「見下す・劣っていると見なして軽蔑する」のは「極めて傲慢である（highly arrogant）」と非難しています。"
    },
    "explanation": "【正解】look down on\n\n【日本語解説】\n「学歴の有無だけで、他人を『見下す・軽蔑する（look down on）』のは許しがたい傲慢である」という、社会的な公平性や差別問題に関する論説の完璧な文脈です。\n\n【英語解説】\n'Look down on' is correct here as it refers to holding a superior, condescending, or patronizing view toward others.",
    "advice": {
      "mika": {
        "en": "Hi! The key clue is 'arrogant' (proud and rude) and treating people poorly just because of a degree. Belittling others like that is exactly what it means to 'look down on' someone! Be kind to everyone!",
        "ja": "こんにちは！ヒントは「傲慢な（arrogant）」という強い批判の言葉！学歴などを理由に、他人を自分より下だと鼻で笑う「見下す（look down on）」態度を厳しく批判している文脈よ！"
      },
      "haruka": {
        "en": "Hello. The moral critique of academic elitism is a major sociological discourse. Condemning those who look down on non-academic backgrounds is essential to building an inclusive and egalitarian labor market.",
        "ja": "皆さんこんにちは。学歴至上主義への倫理的批判は、社会学の主要テーマです。学術的バックグラウンドを持たない人々を「見下す（look down on）」姿勢を排することは、公平な労働市場の構築に欠かせません。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_make_up_for_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "He bought her a beautiful bouquet of flowers to _______ forgetting her birthday.",
    "options": ["make up for", "pass away", "pass out", "put off"],
    "correct": "make up for",
    "meaning": "〜の埋め合わせをする、償う",
    "sentences": [
      {
        "en": "He bought her a beautiful bouquet of flowers to make up for forgetting her birthday.",
        "ja": "彼は彼女の誕生日を忘れてしまったことの埋め合わせをする（償う）ために、美しい花束を買った。"
      }
    ],
    "hint": {
      "en": "He bought 'flowers' as a positive action to balance out the bad mistake of 'forgetting her birthday'.",
      "ja": "「彼女の誕生日を忘れた（forgetting her birthday）」という大失態のマイナスを解消するために、「美しい花束を購入する（bought a beautiful bouquet of flowers）」というプラスの行動で「埋め合わせをする」という文脈です。"
    },
    "explanation": "【正解】make up for\n\n【日本語解説】\n「誕生日を忘れたことの埋め合わせをする（make up for forgetting her birthday）ために花を買った」という、人間関係や日常生活における非常に微笑ましく、かつ頻出するイディオムの適用です。\n\n【英語解説】\n'Make up for' is the correct phrasal verb, meaning to compensate or apologize for a past error through a positive gesture.",
    "advice": {
      "mika": {
        "en": "Hi! Oh boy, forgetting a birthday is a dangerous mistake! He had to buy the most beautiful flowers to save his relationship and make up for it! Don't forget your loved ones' special days!",
        "ja": "こんにちは！誕生日を忘れるなんて大ピンチ！そのマイナスを帳消しにするために、キレイなお花を買って必死に「埋め合わせ（make up for）」をしているのね。誠意を行動で示すシチュエーションよ！"
      },
      "haruka": {
        "en": "Hello everyone. In behavioral economics, a positive transaction (the flowers) is utilized to offset the psychological deficit of a relational violation (forgetting the anniversary). This acts as a repair mechanism in social contracts.",
        "ja": "皆さんこんにちは。行動経済学において、記念日を忘れるという人間関係の損失に対し、花を贈るという代替価値を提供することで、心理的赤字を「埋め合わせる（make up for）」修復メカニズムが働いています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_pass_away_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The elderly statesman _______ peacefully in his sleep, surrounded by his family.",
    "options": ["passed away", "passed out", "put off", "put up with"],
    "correct": "passed away",
    "meaning": "他界した、亡くなった",
    "sentences": [
      {
        "en": "The elderly statesman passed away peacefully in his sleep, surrounded by his family.",
        "ja": "その高齢の政治家は、家族に囲まれながら、眠るように穏やかに他界した（亡くなった）。"
      }
    ],
    "hint": {
      "en": "The elderly statesman died in a gentle, peaceful way ('in his sleep') while his family watched.",
      "ja": "「高齢の政治家（elderly statesman）」が、「家族に囲まれながら眠るように穏やかに（peacefully in his sleep...）」その「生涯を閉じた・亡くなった」ことを、敬意を込めて上品に表現する言葉が入ります。"
    },
    "explanation": "【正解】passed away\n\n【日本語解説】\n「高齢の国家元首・政治家が、家族に看取られながら穏やかに他界した（passed away）」という、公的な死亡アナウンスや訃報の完璧な文脈です。\n\n【英語解説】\n'Passed away' is correct as the polite, respectful, and standard euphemism used to describe the death of an individual.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the gentle, peaceful description: 'peacefully in his sleep'. When someone dies in such a quiet, honorable way, we always use the polite verb 'passed away' instead of the harsh 'died'!",
        "ja": "こんにちは！「家族に囲まれて眠るように穏やかに」という表現があるから、お悔やみの場にふさわしい、最も丁寧な「他界された（passed away）」を選ぶのが完璧な正解よ！"
      },
      "haruka": {
        "en": "Hello. In political rhetoric and journalism, the announcement of a historic figure's death requires strict linguistic decorum. Using 'passed away' honors the statesman's service and maintains public dignity during national mourning.",
        "ja": "皆さんこんにちは。歴史的偉人の死去を報じる際、報道機関には厳格な品位が求められます。「他界した（passed away）」を用いることで、故人の功績を称え、国家的な服喪期間における品格を保ちます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_pass_out_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The heat in the crowded subway was so intense that one passenger _______.",
    "options": ["passed out", "put off", "put up with", "ran out of"],
    "correct": "passed out",
    "meaning": "意識を失った、気絶した",
    "sentences": [
      {
        "en": "The heat in the crowded subway was so intense that one passenger passed out.",
        "ja": "混雑した地下鉄の中の熱気が凄まじかったため、乗客の1人が意識を失った（気絶した）。"
      }
    ],
    "hint": {
      "en": "The subway was extremely hot and 'crowded', causing someone to lose consciousness and collapse.",
      "ja": "「超満員の満員電車（crowded subway）」と「耐え難い猛暑・熱気（heat so intense）」のせいで、乗客の一人が耐えきれずに「その場でバタンと気絶してしまった」状況を説明します。"
    },
    "explanation": "【正解】passed out\n\n【日本語解説】\n「混雑した地下鉄内の猛烈な熱気のせいで、乗客の1人が『意識を失って倒れた（passed out）』」という、熱中症や貧血事故に関する完璧な定番文脈です。\n\n【英語解説】\n'Passed out' is correct as the phrasal verb representing a temporary loss of consciousness due to physical stress, heat, or lack of oxygen.",
    "advice": {
      "mika": {
        "en": "Hi! Crowded trains in summer are so scary! If it's too hot and there is no fresh air, you might feel dizzy and pass out! Remember to stay hydrated and take care of yourself!",
        "ja": "こんにちは！夏のギュウギュウ詰めの満員電車って本当に息苦しいよね！酸素不足と熱気でクラクラして、乗客が「気絶しちゃった（passed out）」という、日常のトラブルで頻出する表現よ！"
      },
      "haruka": {
        "en": "Hello everyone. The physical combination of high ambient temperatures, carbon dioxide accumulation, and orthostatic stress in enclosed transit networks commonly induces vasovagal syncope, colloquially known as passing out.",
        "ja": "皆さんこんにちは。密閉された交通機関における高温、二酸化炭素の蓄積、起立性ストレスの物理的組み合わせは、血管迷走神経性失神、通称「気絶（passing out）」を誘発しやすい条件を形成します。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_put_off_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "You shouldn't _______ going to the dentist if you have a persistent toothache.",
    "options": ["put off", "put up with", "run out of", "set off"],
    "correct": "put off",
    "meaning": "延期する、後回しにする",
    "sentences": [
      {
        "en": "You shouldn't put off going to the dentist if you have a persistent toothache.",
        "ja": "歯の痛みが続いているなら、歯医者に行くのを延期する（後回しにする）べきではない。"
      }
    ],
    "hint": {
      "en": "You should not 'postpone' or delay your medical checkup when your tooth really hurts.",
      "ja": "「ずっと歯が痛い（persistent toothache）」にもかかわらず、恐怖や面倒くささから、歯科に行くのを「先延ばしにする（going to the dentist）」べきではない、とアドバイスしています。"
    },
    "explanation": "【正解】put off\n\n【日本語解説】\n「痛みが引かないなら、歯医者に行くのを『先延ばしにすべきではない（shouldn't put off going...）』」という、健康管理や生活習慣への賢明なアドバイスの文脈です。`put off [doing something]` の動名詞を伴う文法構造が特徴です。\n\n【英語解説】\n'Put off' is correct because it is followed by the gerund 'going', representing the postponement of a necessary medical consultation.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the grammar clue: 'going' (gerund)! 'Put off' is followed by the '-ing' form when you delay doing a task! Don't put off your studies either, okay?",
        "ja": "こんにちは！文法的な最大のポイントは、空所の後ろにある 'going'（動名詞）よ！「〜することを先延ばしにする」と言うとき、`put off [doing]` という形になるのが超重要試験ポイント！しっかり覚えてね！"
      },
      "haruka": {
        "en": "Hello. Dental anxiety frequently causes patients to put off essential treatments, resulting in progressive decay. Modern clinical psychology focuses on de-sensitization techniques to mitigate this avoidant behavior.",
        "ja": "皆さんこんにちは。歯科恐怖症は、患者が必要な治療を「先延ばしにする（put off）」原因となり、結果として病状を悪化させます。現代の臨床心理学では、この回避行動を和らげるための脱感作療法が取り入れられています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_put_up_with_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "I cannot _______ the constant loud music from the neighbor's apartment anymore.",
    "options": ["put up with", "run out of", "set off", "stand out"],
    "correct": "put up with",
    "meaning": "〜に耐える、我慢する",
    "sentences": [
      {
        "en": "I cannot put up with the constant loud music from the neighbor's apartment anymore.",
        "ja": "隣のアパートから鳴り響き続ける大音量の音楽には、もうこれ以上耐えられない（我慢できない）。"
      }
    ],
    "hint": {
      "en": "The speaker is completely exhausted by the 'constant loud music' and cannot 'tolerate' it anymore.",
      "ja": "「隣人の部屋からの絶え間ない大音量音楽（constant loud music）」という最悪の環境に対して、「もうこれ以上（anymore）は『我慢できない・耐えられない』」と怒りを爆発させている文脈です。"
    },
    "explanation": "【正解】put up with\n\n【日本語解説】\n「隣の部屋からの度重なる騒音に、これ以上は『我慢できない（cannot put up with）』」という、アパートの近隣騒音トラブルにおける最も一般的な表現の適用です。\n\n【英語解説】\n'Put up with' is the correct three-word phrasal verb meaning to tolerate or endure a highly frustrating and unpleasant situation.",
    "advice": {
      "mika": {
        "en": "Hi! Loud neighbors are the worst! If they keep playing music at midnight, you will eventually lose your temper and say, 'I can't put up with this noise anymore!' An absolute must-know phrase for everyday life!",
        "ja": "こんにちは！夜中の騒音おばさんや大音量スピーカーには本当にイライラしちゃうよね！「もう限界、これ以上は我慢できない！（cannot put up with anymore）」と叫びたい時に使う、超頻出熟語よ！"
      },
      "haruka": {
        "en": "Hello everyone. Environmental noise pollution is a significant physiological stressor. When citizens are forced to put up with excessive decibels, it disrupts sleep architecture, potentially elevating systemic cortisol levels.",
        "ja": "皆さんこんにちは。環境騒音は深刻な生理学的ストレス要因です。市民が過度なデシベルに「耐える（put up with）」ことを強制されると、睡眠構造が破壊され、全身のコルチゾール（ストレスホルモン）濃度が上昇する危険性があります。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_run_out_of_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The mountain climbers had to shorten their trip because they _______ food and fresh water.",
    "options": ["ran out of", "set off", "stood out", "took after"],
    "correct": "ran out of",
    "meaning": "〜を使い果たした、切らした",
    "sentences": [
      {
        "en": "The mountain climbers had to shorten their trip because they ran out of food and fresh water.",
        "ja": "登山家たちは、食料と新鮮な水を使い果たした（切らした）ため、旅を短縮しなければならなかった。"
      }
    ],
    "hint": {
      "en": "They had to cut their journey short because they had 'no food or water left' in their bags.",
      "ja": "登山隊が「旅程を短縮せざるを得なかった（had to shorten their trip）」理由として、生命維持に不可欠な「食料や新鮮な水（food and fresh water）」を「すべて使い果たしてしまった・切らしてしまった」ことを指します。"
    },
    "explanation": "// 【正解】ran out of\n\n【日本語解説】\n「食料や水を完全に切らしてしまった（ran out of food and water）ため、登山を途中で切り上げて下山せざるを得なかった」という、冒険や極限状態でのサバイバルに関する完璧な文脈です。\n\n【英語解説】\n'Ran out of' is the correct past tense phrasal verb, meaning the climbers completely exhausted their survival supplies.",
    "advice": {
      "mika": {
        "en": "Hi! Imagine being high up on a freezing mountain and realized you have zero food left! That's a huge emergency! You 'ran out of' supplies! Past tense is 'ran', don't forget!",
        "ja": "こんにちは！山の上でリュックを開けたら、お水も食べ物も全部ゼロになっていた…想像するだけで青ざめる大ピンチ！その「使い果たした」状態を 'ran out of' で表すの。過去形だから 'ran' よ！"
      },
      "haruka": {
        "en": "Hello. In expedition logistics, calculating the exact burn rate of calories and water is paramount. Running out of critical provisions at high altitudes induces rapid physical exhaustion, drastically increasing cognitive errors and fatality rates.",
        "ja": "皆さんこんにちは。遠征のロジスティクスにおいて、カロリーや水の消費率を正確に算出することは最優先事項です。高高度で物資を「使い果たす（running out of）」ことは、急激な肉体疲労を招き、判断ミスや致死率を跳ね上げます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_set_off_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "They packed their bags early in the morning and _______ on their journey across the continent.",
    "options": ["set off", "stood out", "took after", "took over"],
    "correct": "set off",
    "meaning": "出発した、旅立った",
    "sentences": [
      {
        "en": "They packed their bags early in the morning and set off on their journey across the continent.",
        "ja": "彼らは早朝に荷物をまとめ、大陸横断の旅に出発した（旅立った）。"
      }
    ],
    "hint": {
      "en": "The travelers 'packed their bags' and began their massive 'journey' early in the morning.",
      "ja": "「荷造りを済ませて（packed their bags）」、「大陸横断の壮大な旅へ（on their journey...）」とあることから、彼らが元気に「出発した・旅立った」ことを示す表現を選びます。"
    },
    "explanation": "【正解】set off\n\n【日本語解説】\n「早朝に準備をして、大陸横断の長い旅路へ『出発した（set off on...）』」という、旅行記やアドベンチャー小説の冒頭を飾る最も標準的で美しい文脈です。`set off on a journey` は王道の組み合わせです。\n\n【英語解説】\n'Set off' is correct as it means to begin a journey or start traveling, frequently paired with the preposition 'on'.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the key combo: 'set off on their journey'! 'Set off on' is the ultimate high-level way to say you are starting a grand, exciting trip! Much better than just saying 'started'!",
        "ja": "こんにちは！ヒントは 'journey（旅）' と前置詞の 'on'！`set off on a journey` で「旅に出発する」という超王道のコロケーションになるの！ただ 'started' と言うより、ずっとワクワク感が出るわね！"
      },
      "haruka": {
        "en": "Hello everyone. The phrasal verb 'set off' conveys a distinct volitional initiation. In literature, the physical act of setting off marks the transition from the domestic 'known' world to the 'unknown' adventure, establishing the narrative arc.",
        "ja": "皆さんこんにちは。'set off' は明確な意志を持った「旅立ち」を表現します。文学において、出発する（setting off）という物理的行為は、慣れ親しんだ日常から未知の冒険世界への移行を象徴し、物語の骨組みを作ります。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_stand_out_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "Her exceptional leadership skills made her _______ from the other candidates for the promotion.",
    "options": ["stand out", "take after", "take over", "turn down"],
    "correct": "stand out",
    "meaning": "際立つ、ひときわ目立つ",
    "sentences": [
      {
        "en": "Her exceptional leadership skills made her stand out from the other candidates for the promotion.",
        "ja": "彼女の卓越したリーダーシップスキルのおかげで、彼女は昇進候補の他のメンバーの中でひときわ際立っていた（目立っていた）。"
      }
    ],
    "hint": {
      "en": "Her amazing skills made her 'easily noticeable' and clearly 'much better' than the other rivals.",
      "ja": "「卓越したリーダーシップ能力（exceptional leadership skills）」のおかげで、昇進（promotion）を競う「他の候補者たちから一歩抜け出して、ひときわ際立って優秀に見えた」ことを表します。"
    },
    "explanation": "【正解】stand out\n\n【日本語解説】\n「圧倒的なスキルによって、他の多くのライバル候補者の中から『ひときわ際立っていた（stand out from...）』」という、人事評価や就職活動における極めて標準的な文脈です。`stand out from` も王道のパターンです。\n\n【英語解説】\n'Stand out' is correct because it means to be highly prominent, distinctive, and clearly superior relative to a comparative group.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the preposition: 'stand out from the other candidates'! That 'from' is your gold medal clue! If you want a promotion, you have to stand out from everyone else by doing awesome work!",
        "ja": "こんにちは！空所の後ろにある前置詞 'from' に注目！`stand out from [ライバル]` で「他の大勢からひときわ際立つ」という、ビジネス試験やキャリア英語の超重要コロケーションよ！絶対覚えて！"
      },
      "haruka": {
        "en": "Hello. In organizational management, individuals who stand out are often marked for accelerated career paths. However, human resource systems must ensure that evaluation metrics are objective to prevent subjective bias.",
        "ja": "皆さんこんにちは。組織管理において、ひときわ際立った有能さを示す人物（who stand out）は、早期プロモーションの対象となります。しかし、主観的なバイアスを防ぐために、評価基準は客観的でなければなりません。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_take_after_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "He really _______ his father in both his artistic talent and quiet temperament.",
    "options": ["takes after", "takes over", "turns down", "winds up"],
    "correct": "takes after",
    "meaning": "〜にそっくりだ、似ている",
    "sentences": [
      {
        "en": "He really takes after his father in both his artistic talent and quiet temperament.",
        "ja": "彼は芸術的な才能と穏やかな気質の双方において、本当に父親に似ている（そっくりだ）。"
      }
    ],
    "hint": {
      "en": "He inherited the 'artistic talent' and 'quiet temperament' from his father, resembling him deeply.",
      "ja": "彼が「芸術的才能（artistic talent）」と「静かな気質（quiet temperament）」の両方において、「彼の父親（his father）」から特徴を引き継いで「そっくりである・よく似ている」ことを表します。"
    },
    "explanation": "【正解】takes after\n\n【日本語解説】\n「芸術の才能と物静かな性格のどちらも、彼はお父さんに『そっくりだ（takes after）』」という、親子の性格的・遺伝的類似を述べる完璧な文脈です。\n\n【英語解説】\n'Takes after' is the correct phrasal verb, indicating that a child resembles a parent in behavioral traits and talent.",
    "advice": {
      "mika": {
        "en": "Hi! Look at the clues: 'artistic talent' and 'quiet temperament' compared to 'his father'. Resembling a parent's character or skills is the absolute definition of 'taking after' them! What genetic traits do you take after your parents?",
        "ja": "こんにちは！ヒントは「お父さん」と「芸術の才能・静かな性格」。親から素晴らしい才能や気質を受け継いで「そっくり！」と言うときには、この 'take after' が唯一無二の正解よ！"
      },
      "haruka": {
        "en": "Hello everyone. The degree to which children take after their parental figures is a focal point of behavioral genetics. Modern research utilizing twins separated at birth reveals a staggering genetic component in temperament stability.",
        "ja": "皆さんこんにちは。子供がどれほど両親に「似る（take after）」かというテーマは、行動遺伝学の中心課題です。出生直後に別々に育てられた一卵性双生児の研究は、気質の安定性における驚くべき遺伝的寄与度を明らかにしています。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_take_over_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "The vice president is scheduled to _______ the company when the founder retires next month.",
    "options": ["take over", "turn down", "wind up", "wear her heart on her sleeve"],
    "correct": "take over",
    "meaning": "〜を引き継ぐ、経営権を継承する",
    "sentences": [
      {
        "en": "The vice president is scheduled to take over the company when the founder retires next month.",
        "ja": "来月創業者が出家して退任する際、副社長が会社を引き継ぐ（経営を引き継ぐ）予定である。"
      }
    ],
    "hint": {
      "en": "The vice president will 'assume control and leadership' of the business after the founder leaves.",
      "ja": "「創業者が来月引退する（founder retires next month）」ため、「副社長（vice president）」がその「会社の支配権や経営の責任を引き継ぐ」という予定（is scheduled to）を説明しています。"
    },
    "explanation": "【正解】take over\n\n【日本語解説】\n「創業者が引退するに伴い、副社長が会社の経営権を『引き継ぐ（take over）』ことになっている」という、企業承継やコーポレートガバナンスにおける超頻出の文脈です。\n\n【英語解説】\n'Take over' is correct because it represents assuming the control, ownership, or leadership of an organization or role from a predecessor.",
    "advice": {
      "mika": {
        "en": "Hi! The giant clue is 'founder retires' and 'vice president'. When the big boss leaves and the next person steps up to run the show, they are taking over the business! A crucial word for M&A and business news!",
        "ja": "こんにちは！最大のヒントは 'founder retires（創業者引退）' と 'vice president（副社長）'！前任者から会社のトップとしての責任や権力を「引き継ぐ」という、超重要なビジネス英語よ！"
      },
      "haruka": {
        "en": "Hello. Business succession planning is a vital structural safeguard. When a new executive is set to take over, a comprehensive transitional audit is performed to ensure the preservation of shareholder equity and strategic alignment.",
        "ja": "皆さんこんにちは。事業承継計画は、組織の健全な防衛策です。新たな経営者が経営を「引き継ぐ（take over）」際、株主価値の保全と戦略の整合性を担保するために、徹底的な移行期監査が実施されます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_turn_down_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "She had to _______ the job offer because the salary was too low.",
    "options": ["turn down", "wind up", "wear her heart on her sleeve", "worth her salt"],
    "correct": "turn down",
    "meaning": "断る、辞退する",
    "sentences": [
      {
        "en": "She had to turn down the job offer because the salary was too low.",
        "ja": "給料が低すぎたため、彼女はその仕事のオファーを断ら（却下せ）ざるを得なかった。"
      }
    ],
    "hint": {
      "en": "She chose to 'reject' the job invitation because the money they offered was not enough.",
      "ja": "「給料があまりにも安すぎた（salary was too low）」ため、提示されていた「雇用のオファー（job offer）」を彼女が泣く泣く、あるいはキッパリと「断った（had to...）」と述べています。"
    },
    "explanation": "【正解】turn down\n\n【日本語解説】\n「条件面（給料）が低かったため、就職のオファーを『断った（turn down）』」という、キャリア選択や就職活動における最も標準的な句動詞の適用です。\n\n【英語解説】\n'Turn down' is correct here as it is the standard phrasal verb meaning to reject or decline an offer or proposal.",
    "advice": {
      "mika": {
        "en": "Hi! Don't accept a low salary! Know your worth! When she said 'No thank you' to the bad offer, she turned it down! 'Turn down' is so friendly but professional—much warmer than 'reject'!",
        "ja": "こんにちは！条件が合わないときに「結構です」とオファーを「辞退する・断る」動作ね！冷たい響きの 'reject' よりも、ビジネスではこの 'turn down' の方がずっとよく使われるわよ！"
      },
      "haruka": {
        "en": "Hello everyone. Labor market dynamics dictate that highly qualified applicants will turn down offers that fall below competitive price-clearing rates. This forces corporations to elevate compensation packages to capture premier talent.",
        "ja": "皆さんこんにちは。労働市場のダイナミクスにより、優秀な志願者は、市場競争力のない低い条件のオファーを「辞退（turn down）」します。これにより、企業は一流の人材を獲得するために報酬パッケージを引き上げる必要に迫られます。"
      }
    }
  },
  {
    "id": "eiken_1_fill_in_wind_up_20",
    "type": "vocab",
    "mode": "EN_TO_JP",
    "examSection": "VOCAB",
    "taskLabel": "1級 短文空所補充",
    "question": "If you keep spending money so recklessly, you will _______ completely broke.",
    "options": ["wind up", "wear your heart on your sleeve", "be worth your salt", "skirt the borders of"],
    "correct": "wind up",
    "meaning": "結局〜になる、最後には〜に行き着く",
    "sentences": [
      {
        "en": "If you keep spending money so recklessly, you will wind up completely broke.",
        "ja": "そんなに無謀にお金を使い続けていたら、最後には（結局）無一文になってしまうぞ。"
      }
    ],
    "hint": {
      "en": "If you waste your money, your 'final situation or destination' will be having zero dollars.",
      "ja": "「あまりにも無謀にお金を使い続けている（keep spending money so recklessly）」と、その無駄遣いの最終的な結果として「最後には無一文（completely broke）という最悪の状況に陥る」という警告です。"
    },
    "explanation": "【正解】wind up\n\n【日本語解説】\n「そんな無謀なお金の使い方をしていると、最後には完全に自己破産・無一文になってしまうぞ（wind up completely broke）」という、アドバイスや警告における極めて自然な表現の適用です。`wind up [adjective]` は「結局〜という状態に陥る」という意味になります。\n\n【英語解説】\n'Wind up' is correct as the phrasal verb meaning to end up in a specific state or situation (in this case, broke) due to one's actions.",
    "advice": {
      "mika": {
        "en": "Hi! Oh no, don't waste your cash! If you keep buying useless things, you will wound up with zero yen! 'Wind up [adjective/prepositional phrase]' is a super common way to warn someone about bad future results!",
        "ja": "こんにちは！お財布の紐が緩すぎると大変なことになるよ！「最後には一文無し（completely broke）という悲しい状態に行き着く」という警告ね。'wind up + 形容詞' の形は、望まない結果の終着点を表す超定番表現よ！"
      },
      "haruka": {
        "en": "Hello. In behavioral counseling, practitioners highlight that chronic financial impulsivity leads individuals to wind up in systemic debt cycles. Structured budgetary intervention is vital to disrupt this self-destructive loop.",
        "ja": "皆さんこんにちは。行動カウンセリングにおいて、慢性的な金銭的衝動性は、個人が最終的に「債務の悪循環に陥る（wind up）」主因として指摘されます。この自滅的ループを断ち切るためには、計画的な予算管理の介入が必要です。"
      }
    }
  }
];

console.log("=== Injecting Vocab (Cycle 20 Part 2) into vocab_units.js ===");

// 1. eiken_1_vocab_questions の末尾に newVocabQuestions を挿入する
const vocabAnchor = 'export const eiken_1_fill_in_blank_questions = [';
const vocabIndex = content.indexOf(vocabAnchor);

if (vocabIndex === -1) {
  console.error("Error: Could not find eiken_1_fill_in_blank_questions anchor in the file.");
  process.exit(1);
}

const lastBracketIndex = content.lastIndexOf('];', vocabIndex);
if (lastBracketIndex === -1) {
  console.error("Error: Could not find the closing bracket for eiken_1_vocab_questions.");
  process.exit(1);
}

const vocabString = ",\n" + newVocabQuestions.map(q => JSON.stringify(q, null, 4)).join(",\n");
content = content.slice(0, lastBracketIndex) + vocabString + "\n" + content.slice(lastBracketIndex);

// 2. eiken_1_fill_in_blank_questions の末尾に newFillInQuestions を挿入する
const fillInAnchor = 'export const eiken_1_all_questions = [';
const fillInIndex = content.indexOf(fillInAnchor);

if (fillInIndex === -1) {
  console.error("Error: Could not find eiken_1_all_questions anchor in the file.");
  process.exit(1);
}

const lastBracketIndexFillIn = content.lastIndexOf('];', fillInIndex);
if (lastBracketIndexFillIn === -1) {
  console.error("Error: Could not find the closing bracket for eiken_1_fill_in_blank_questions.");
  process.exit(1);
}

// 空所補充問題はnewVocabQuestionsの後半25問（インデックス25以降）です
const newFillInQuestions = newVocabQuestions.slice(25);
const fillInString = ",\n" + newFillInQuestions.map(q => JSON.stringify(q, null, 4)).join(",\n");
content = content.slice(0, lastBracketIndexFillIn) + fillInString + "\n" + content.slice(lastBracketIndexFillIn);

console.log("=== Writing updated content back to vocab_units.js ===");
fs.writeFileSync(filePath, content, 'utf8');
console.log("✅ Successfully injected Cycle 20 Part 2 (50 questions with explanations) into vocab_units.js!");
