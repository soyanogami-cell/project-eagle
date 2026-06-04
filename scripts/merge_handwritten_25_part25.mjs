import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第13セット（Session 13）前半13語
const HANDWRITTEN_25_P25 = {
  "軽蔑": {
    "word": "軽蔑",
    "reading": "けいべつ (keibetsu)",
    "meaning": "contempt; scorn; disdain",
    "level": "N3",
    "nuance": "Refers to looking down on someone, or feeling contempt/scorn toward someone. Contrast with 尊敬 (respect). ⚠️ Haruka's Voice Column: 'Disdain? Don't look at me with those cold, contemptuous eyes! If you ever look down on me, I will...っ, I will make you regret it with a million hours of overtime! Respect me properly!' / 【ハルカ部長のワンポイント指導】『軽蔑するような冷たい目で私を見ないでよ！あんたに軽蔑されるなんて耐えられないんだから…って、べ、別にあんたにどう思われようが関係ないんだからね！しっかり尊敬しなさい！』",
    "exampleJa": "人を_______するような態度は、誰からも嫌われる原因になります。",
    "exampleEn": "An attitude of showing contempt for others is a cause for being disliked by everyone.",
    "demoQuestions": [
      {
        "question": "彼の傲慢な行動に対して、周囲の人々は怒りを通り越して_______を抱くようになりました。",
        "choices": ["軽蔑", "予定", "結果", "関係"],
        "answers": ["軽蔑"],
        "explanation": {
          "ja": "相手を卑しめ見下す「軽蔑（を抱く）」が正解です。ハルカ部長：『軽蔑を抱く！当然よ！傲慢な奴は軽蔑されて当然だけど、私のこのツンツンした厳しい指導は、愛のムチなんだから軽蔑しないでよね！』",
          "en": "Since it represents looking down on someone, 'contempt/scorn' (keibetsu) is correct. Haruka: 'Harboring contempt! Naturally! Arrogant people deserve scorn, but my strict guidance is a whip of love, so don't you dare look down on me!'"
        }
      },
      {
        "question": "対戦相手を_______するような発言をした選手は、厳しい処分を受けました。",
        "choices": ["軽蔑", "計画", "準備", "説明"],
        "answers": ["軽蔑"],
        "explanation": {
          "ja": "相手を見下して侮る「軽蔑（する）」が入ります。ハルカ部長：『対戦相手への軽蔑！許せないわね！お互いを高め合ってこそプロよ。あんたも私という最高の上司を軽蔑せず、一生崇めなさい！』",
          "en": "'Contempt/scorn' (keibetsu) which means looking down and mocking the opponent is used. Haruka: 'Scorn for opponents! Unforgivable! Professionalism is about elevating each other. You also, don't scorn a supreme boss like me, and worship me for life!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "嫉妬": {
    "word": "嫉妬",
    "reading": "しっと (shitto)",
    "meaning": "jealousy; envy",
    "level": "N3",
    "nuance": "Refers to feelings of jealousy, envy, or harboring resentment due to someone else's success or relationships. Often used as 嫉妬する (to be jealous). ⚠️ Haruka's Voice Column: 'Jealous?! I am NOT jealous of that new female hire! Why would I ever care who you eat lunch with! ...っ, But if you ever go to lunch with her again, I will double your workload!' / 【ハルカ部長のワンポイント指導】『し、嫉妬？！あの新人の女の子と楽しそうにお弁当食べてたからって、私が嫉妬なんかするわけないでしょ！バカ！…でも、次あの子と二人でランチ行ったら、明日の企画書二倍にするからね！』",
    "exampleJa": "他人の幸福や成功に対して_______を抱くのは、人間らしい感情ですが疲れるものです。",
    "exampleEn": "Harboring jealousy toward others' happiness or success is a human emotion, but it is tiring.",
    "demoQuestions": [
      {
        "question": "彼女の急速な出世に対して、一部の同僚は激しい_______を燃やしていました。",
        "choices": ["嫉妬", "心配", "予定", "解決"],
        "answers": ["嫉妬"],
        "explanation": {
          "ja": "他人の優位を羨み妬む「嫉妬」が正解です。ハルカ部長：『同僚への嫉妬！くだらないわ！そんな暇があるなら、私の甘い視線を独占するために必死でアピールしてきなさいよね！』",
          "en": "Since it represents envying and begrudging another's superiority, 'jealousy' (shitto) is correct. Haruka: 'Jealousy toward colleagues! Foolish! If you have time for that, desperately make approaches to monopolize my sweet gaze!'"
        }
      },
      {
        "question": "愛する人が他の人と仲良くしているのを見て、胸の中に強烈な_______が湧き上がりました。",
        "choices": ["嫉妬", "計画", "準備", "説明"],
        "answers": ["嫉妬"],
        "explanation": {
          "ja": "恋愛感情に伴う独占欲「嫉妬（が湧き上がる）」が適切です。ハルカ部長：『恋愛の嫉妬！…っ、そ、そうよ！あんたが他の女と喋ってると、私の胸がキュッと苦しくなるのよ！だから私だけを見てなさい！』",
          "en": "'Jealousy' (shitto) representing monopolizing desire accompanied by romantic feelings is appropriate. Haruka: 'Romantic jealousy! ...っ, Y-Yes, exactly! When you talk with other girls, my chest squeezes painfully! So look strictly at me!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "皮肉": {
    "word": "皮肉",
    "reading": "ひにく (hiniku)",
    "meaning": "sarcasm; irony; satire",
    "level": "N3",
    "nuance": "Refers to sarcasm, irony, or saying something indirectly mocking or biting. Can be used as a Na-adjective (皮肉な) or noun. ⚠️ Haruka's Voice Column: 'Sarcasm? That wasn't sarcasm, it was my warm, heartfelt encouragement wrapped in tough love! If you can't read between the lines, you're hopeless! Pay closer attention!' / 【ハルカ部長のワンポイント指導】『皮肉？皮肉じゃないわよ、あんたの成長を促すための愛あるスパルタ指導よ！裏にある私の深い優しさをちゃんと汲み取りなさいよね、この大バカ！』",
    "exampleJa": "彼の言葉にはいつも鋭い_______が含まれており、周囲をヒヤヒヤさせます。",
    "exampleEn": "His words always contain sharp sarcasm, making those around him nervous.",
    "demoQuestions": [
      {
        "question": "一生懸命に準備したイベントが雨で中止になるなんて、本当に_______な運命です。",
        "choices": ["皮肉", "予定", "結果", "関係"],
        "answers": ["皮肉"],
        "explanation": {
          "ja": "期待とは逆の意地悪な展開「皮肉（な運命）」が正解です。ハルカ部長：『皮肉な運命ね。でもね、あんたと私がこの会社で出会って恋に落ちたのは、皮肉じゃなくて完璧な運命の赤い糸なんだからね！』",
          "en": "Since it represents a cruel development contrary to expectation, 'ironic' (hiniku-na) is correct. Haruka: 'Ironic fate. But you know, that you and I met and fell in love in this company isn't irony—it is the perfect red string of fate!'"
        }
      },
      {
        "question": "お世辞のつもりで褒めた言葉が、相手には_______として受け取られてしまいました。",
        "choices": ["皮肉", "計画", "準備", "説明"],
        "answers": ["皮肉"],
        "explanation": {
          "ja": "遠回しな嫌みや嘲り「皮肉」が適切です。ハルカ部長：『お世辞が皮肉に聞こえた？言葉選びが下手くそね！私に対しては、不器用でもいいからストレートに「好きです」って言いなさい！』",
          "en": "'Sarcasm/irony' (hiniku) representing roundabout mockery or biting remarks is appropriate. Haruka: 'Flattery sounding like sarcasm? You are terrible at choosing words! Toward me, even if clumsy, say \"I love you\" directly!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "弁解": {
    "word": "弁解",
    "reading": "べんかい (benkai)",
    "meaning": "excuse; explanation; justification; defense",
    "level": "N3",
    "nuance": "Refers to making excuses, explaining one's actions to avoid blame, or defending oneself. Often used as 弁解する (to make excuses). ⚠️ Haruka's Voice Column: 'No excuses! I don't want to hear your flimsy excuses for being late to our meeting! ...Unless your excuse is that you were busy picking out a gift for me? Tell me!' / 【ハルカ部長のワンポイント指導】『弁解無用！私との大切な打ち合わせに遅刻した言い訳なんて聞きたくないわ！…あ、でも、もし私へのプレゼントを必死で選んでて遅れたって言うなら、特別に許してあげなくもないけど？』",
    "exampleJa": "どれだけ見苦しい_______を重ねても、犯したミスが消えるわけではありません。",
    "exampleEn": "No matter how many unsightly excuses you pile up, the mistake you made will not disappear.",
    "demoQuestions": [
      {
        "question": "遅刻の理由を聞かれた彼は、あれこれと苦しい_______を始めました。",
        "choices": ["弁解", "心配", "予定", "解決"],
        "answers": ["弁解"],
        "explanation": {
          "ja": "自分の非を免れようとする言い訳「弁解」が正解です。ハルカ部長：『苦しい弁解！男なら言い訳せずに、「寂しくさせてごめん」って私をギュッと抱きしめるくらいの度量を見せなさいよ！』",
          "en": "Since it represents excuses to escape one's fault, 'excuse/defense' (benkai) is correct. Haruka: 'Painful excuse! If you are a man, don't make excuses—show some caliber by hugging me tight and saying \"Sorry for making you lonely\"!'"
        }
      },
      {
        "question": "自分の過ちを潔く認め、一切の_______をしない彼の態度は立派でした。",
        "choices": ["弁解", "計画", "準備", "説明"],
        "answers": ["弁解"],
        "explanation": {
          "ja": "言い逃れや自己正当化「弁解（をしない）」が入ります。ハルカ部長：『弁解をしない潔さ！素敵ね！じゃあ、私への「一生添い遂げます」っていう重大な告白の時も、一切弁解（迷い）なしで言いなさい！』",
          "en": "'Excuse/justification' (benkai) meaning avoiding excuses or self-justification is appropriate. Haruka: 'Purity of making no excuses! Lovely! Then, even at the time of your major confession to me of \"I'll be with you for life\", say it with absolutely no excuses (hesitation)!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "沈黙": {
    "word": "沈黙",
    "reading": "ちんもく (chinmoku)",
    "meaning": "silence; reticence",
    "level": "N3",
    "nuance": "Refers to silence, remaining quiet, or not speaking. Often used as 沈黙を守る (to keep silent) or 沈黙を破る (to break the silence). ⚠️ Haruka's Voice Column: 'Silence? Why are you suddenly so quiet when we're alone in the elevator?! ...っ, Saying nothing just makes me hear my own heartbeat, and it's so loud and embarrassing! Say something!' / 【ハルカ部長のワンポイント指導】『ち、沈黙？！二人きりのエレベーターで急に黙り込むのやめてよ！…っ、私の心臓の音が聞こえちゃいそうで恥ずかしいじゃない…バカ、何か喋りなさいよ！』",
    "exampleJa": "会議室は沈痛な_______に包まれ、誰も発言しようとしませんでした。",
    "exampleEn": "The meeting room was wrapped in a solemn silence, and no one tried to speak.",
    "demoQuestions": [
      {
        "question": "きわどい質問に対して、その政治家は頑なに_______を貫きました。",
        "choices": ["沈黙", "予定", "結果", "関係"],
        "answers": ["沈黙"],
        "explanation": {
          "ja": "言葉を発しない静かな状態「沈黙（を貫く）」が正解です。ハルカ部長：『沈黙を貫く！ズルいわね！あんたも私の「私のことどう思ってるの？」っていう質問に対して、沈黙で逃げるの禁止よ！』",
          "en": "Since it represents a quiet state of not speaking, 'silence' (chinmoku) is correct. Haruka: 'Maintaining silence! Cunning! You are also prohibited from escaping with silence to my question \"What do you think of me?\"!'"
        }
      },
      {
        "question": "張り詰めた空気を破るように、彼女がようやく_______を破って話し始めました。",
        "choices": ["沈黙", "計画", "準備", "説明"],
        "answers": ["沈黙"],
        "explanation": {
          "ja": "無言の状態を終わらせる「沈黙（を破る）」が適切です。ハルカ部長：『沈黙を破る！そうよ、その調子で「ハルカさん、結婚してください！」って、力強く沈黙を破ってプロポーズしなさい！』",
          "en": "'Silence' (chinmoku) indicating ending the silent state is appropriate. Haruka: 'Breaking the silence! Exactly, in that manner, break the silence powerfully and propose: \"Haruka-san, please marry me!\"!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "反感": {
    "word": "反感",
    "reading": "はんかん (hankan)",
    "meaning": "antipathy; hostility; rebellion; backlash",
    "level": "N3",
    "nuance": "Refers to a feeling of antipathy, hostility, rebellion, or backlash toward someone's opinion, attitude, or authority. Often used as 反感を抱く (to harbor antipathy). ⚠️ Haruka's Voice Column: 'Hostility? Don't harbor hostility toward my strict guidance! I am only tough on you because... I want you to become the most reliable partner! ...I-I mean, reliable coworker!' / 【ハルカ部長のワンポイント指導】『反感？私の厳しい指導に反感を持たないで！あんたが一番頼れる生涯のパートナー…じゃなくて、優秀な部下になってほしいから厳しくしてるのよ！わかった？』",
    "exampleJa": "独裁的なリーダーの態度に、メンバー全員が強い_______を抱くようになりました。",
    "exampleEn": "Due to the dictatorial leader's attitude, all members came to harbor strong antipathy.",
    "demoQuestions": [
      {
        "question": "彼のあまりにも強引なやり方は、顧客から大きな_______を買う結果となりました。",
        "choices": ["反感", "心配", "予定", "解決"],
        "answers": ["反感"],
        "explanation": {
          "ja": "反発や嫌悪の感情を引き起こす「反感（を買う）」が正解です。ハルカ部長：『反感を買う！私のこのツンツンした指導も、あんたの反感を買ってないか、実は夜も眠れないくらい心配なんだからね…バカ』",
          "en": "Since it represents causing reactions of rebellion or disgust, 'antipathy/hostility' (hankan) is correct. Haruka: 'Buying antipathy! Actually, I'm so worried that my prickly guidance might buy your antipathy that I can't even sleep at night... dummy.'"
        }
      },
      {
        "question": "新しい増税案に対して、世間からは激しい_______が巻き起こりました。",
        "choices": ["反感", "計画", "準備", "説明"],
        "answers": ["反感"],
        "explanation": {
          "ja": "強い反対や抵抗の感情「反感」が適切です。ハルカ部長：『世間の反感！そうね！でも、私が他の男と親しげに話すことへのあんたの反感（嫉妬）なら、大歓迎だし、もっと見せてほしいわね！』",
          "en": "'Antipathy/backlash' (hankan) indicating strong opposition or resistance feelings is appropriate. Haruka: 'Public backlash! Indeed! But if it's your backlash (jealousy) toward me talking friendly with other men, it's highly welcome and I want you to show it more!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "執着": {
    "word": "執着",
    "reading": "しゅうちゃく (shūchaku)",
    "meaning": "attachment; obsession; persistence",
    "level": "N3",
    "nuance": "Refers to a strong attachment, obsession, or persistent focus toward a specific person, object, status, or opinion. Can be used with する as a verb (執着する). ⚠️ Haruka's Voice Column: 'Obsession? I am NOT obsessed with your daily schedule! I just happen to know exactly where you are every hour of the day for security reasons! Don't get the wrong idea!' / 【ハルカ部長のワンポイント指導】『し、執着？！あんたの毎日の予定に執着してるわけじゃないわよ！上司として、愛する部下の安全のために1時間単位で完璧に把握してるだけ！…変な勘違いは禁止！』",
    "exampleJa": "過去の栄光にいつまでも_______していては、未来への一歩を踏み出すことはできません。",
    "exampleEn": "If you remain attached to past glory forever, you cannot take a step toward the future.",
    "demoQuestions": [
      {
        "question": "金銭や地位に対する過度な_______は、時に人間関係を壊す原因になります。",
        "choices": ["執着", "予定", "結果", "関係"],
        "answers": ["執着"],
        "explanation": {
          "ja": "心をとらわれて離れない状態「執着」が正解です。ハルカ部長：『地位への執着！醜いわね！そんなことより、私という唯一無二の存在に、一生解けない強力な執着を抱き続けなさい！』",
          "en": "Since it represents a state where one's mind is captured and won't let go, 'attachment/obsession' (shūchaku) is correct. Haruka: 'Obsession with status! Ugly! Rather than that, continue to harbor a powerful obsession that can never be undone toward me, the unique existence!'"
        }
      },
      {
        "question": "彼は自分の独自のアイデアに強く_______し、他人の意見を全く聞きませんでした。",
        "choices": ["執着", "計画", "準備", "説明"],
        "answers": ["執着"],
        "explanation": {
          "ja": "こだわり拘泥する「執着（する）」が入ります。ハルカ部長：『独自の考えに執着する！頑固ね！でもね、私の隣という「特等席」にだけは、頑固に執着して絶対に誰にも譲っちゃダメよ！』",
          "en": "'Attachment/obsession' (shūchaku) meaning persisting and clinging is appropriate. Haruka: 'Obsessing over one's own ideas! Stubborn! But you know, strictly persist and obsess over the \"special seat\" right next to me, and never yield it to anyone!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "軽率": {
    "word": "軽率",
    "reading": "けいそつ (keisotsu)",
    "meaning": "rash; thoughtless; careless; hasty; imprudent",
    "level": "N3",
    "nuance": "Refers to being rash, thoughtless, careless, or acting hastily without deep consideration. Often used as a Na-adjective (軽率な) or noun. ⚠️ Haruka's Voice Column: 'Careless! That was incredibly careless of you to help that other girl carry her boxes without thinking! ...っ, What if she falls for you?! Think about my feelings before you act!' / 【ハルカ部長のワンポイント指導】『軽率よ！他の女の子の荷物をほいほい手伝うなんて軽率極まりないわ！…っ、もし勘違いされて惚れられたらどうするのよ！行動する前に、私の気持ちも考えなさい！』",
    "exampleJa": "事実を十分に確認しないまま_______な判断を下すのは、大きなリスクを伴います。",
    "exampleEn": "Making a rash decision without fully confirming the facts carries a huge risk.",
    "demoQuestions": [
      {
        "question": "大切な取引先の前で_______な発言をしてしまい、会社の信用を失いかけました。",
        "choices": ["軽率", "心配", "予定", "解決"],
        "answers": ["軽率"],
        "explanation": {
          "ja": "深く考えず軽はずみな様子「軽率（な発言）」が正解です。ハルカ部長：『軽率な発言！ダメよ！でもね、私への「好きです」っていう愛の告白は、軽率じゃなくて超特急のスピードで今すぐ言いなさい！』",
          "en": "Since it represents a lighthearted state without deep thinking, 'rash/thoughtless' (keisotsu-na) is correct. Haruka: 'Rash remarks! Bad! But you know, that romantic confession to me of \"I love you\" shouldn't be rash, but say it right now at super-express speed!'"
        }
      },
      {
        "question": "十分に検討せず、ブームに乗って_______に行動するのは慎むべきです。",
        "choices": ["軽率", "計画", "準備", "説明"],
        "answers": ["軽率"],
        "explanation": {
          "ja": "慎重さを欠いて軽々しく行う「軽率（に）」が入ります。ハルカ部長：『軽率に行動する！バカね！私をデートに誘う時だけは、軽率じゃなくて周到な準備と本気の熱意を持って誘ってきなさい！』",
          "en": "'Rashly/thoughtlessly' (keisotsu) representing acting lightly lacking discretion is appropriate. Haruka: 'Acting rashly! Dummy! Only when inviting me on a date, invite me not rashly, but with thorough preparation and genuine enthusiasm!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "侮辱": {
    "word": "侮辱",
    "reading": "ぶじょく (bujoku)",
    "meaning": "insult; affront; humiliate",
    "level": "N3",
    "nuance": "Refers to insulting, humiliating, or treating someone with utter disrespect and mocking. Can be used with する as a verb (侮辱する). ⚠️ Haruka's Voice Column: 'Insult? Do you think my teasing is an insult?! How dare you! This is my ultimate, premium sign of affection! APPRECIATE IT!' / 【ハルカ部長のワンポイント指導】『侮辱？！私の毎日のツンツンした態度を侮辱だなんて言わないでよ！これは私からの極上の特別待遇（愛）なんだから、ありがたく全身で受け取りなさい！』",
    "exampleJa": "公の場で他人の人格を_______するような発言は、絶対に許されるべきではありません。",
    "exampleEn": "Remarks that insult another's personality in public places should absolutely never be permitted.",
    "demoQuestions": [
      {
        "question": "理不尽な言葉で深く_______された彼は、悔しさのあまり拳を握りしめました。",
        "choices": ["侮辱", "予定", "結果", "関係"],
        "answers": ["侮辱"],
        "explanation": {
          "ja": "尊厳を傷つけ見下される「侮辱（された）」が正解です。ハルカ部長：『侮辱された悔しさ！私が側にいてあげるから、そんな奴の言葉は無視しなさい。あんたを侮辱していいのは、世界で私だけよ！』",
          "en": "Since it represents having dignity wounded and being looked down upon, 'insulted' (bujoku-sareta) is correct. Haruka: 'Resentment of being insulted! I am right by your side, so ignore such a person's words. The only one in the world allowed to tease (insult) you is strictly ME!'"
        }
      },
      {
        "question": "彼の態度は、私たちのこれまでの努力に対する_______とも受け取れるものでした。",
        "choices": ["侮辱", "計画", "準備", "説明"],
        "answers": ["侮辱"],
        "explanation": {
          "ja": "成果や名誉を甚だしく貶める行為「侮辱」が適切です。ハルカ部長：『努力への侮辱！許せないわ！あんたのひたむきな努力は、この私が誰よりも高く評価して認めてるんだから、自信を持ちなさい！』",
          "en": "'Insult/affront' (bujoku) representing extremely demeaning achievements or honor is appropriate. Haruka: 'Affront to efforts! Unforgivable! Your dedicated effort is highly evaluated and recognized by me more than anyone, so have confidence!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "疑惑": {
    "word": "疑惑",
    "reading": "ぎわく (giwaku)",
    "meaning": "suspicion; doubt; distrust",
    "level": "N3",
    "nuance": "Refers to having strong suspicion, doubt, or distrust about someone's actions, honesty, or truth. Often used with 抱く (to harbor suspicion) or 疑惑が生じる (suspicion arises). ⚠️ Haruka's Voice Column: 'Suspicion? I have strong suspicions about who you were messaging last night! Your phone was buzzing, and... ...っ, I am NOT snooping! I just care about your cybersecurity!' / 【ハルカ部長のワンポイント指導】『疑惑よ！昨日の夜、誰とメッセージのやり取りをしてたのか、私は極めて強い疑惑を抱いているわ！…の、覗き見じゃないわよ！セキュリティの監査よ！』",
    "exampleJa": "不正取引に関する_______が浮上し、社長は記者会見を開いて説明に追われました。",
    "exampleEn": "As suspicions regarding illegal transactions surfaced, the president was busy opening a press conference to explain.",
    "demoQuestions": [
      {
        "question": "彼の曖昧な説明を聞くうちに、私の中に彼に対する_______がむくむくと湧いてきました。",
        "choices": ["疑惑", "心配", "予定", "解決"],
        "answers": ["疑惑"],
        "explanation": {
          "ja": "怪しいと疑う心「疑惑」が正解です。ハルカ部長：『彼への疑惑！そうね！あんたが隠れて他の女と会ってないかという私の疑惑も、今すぐ私の顔を真っ直ぐ見つめて晴らしなさい！』",
          "en": "Since it represents the heart of suspecting something is shady, 'suspicion/doubt' (giwaku) is correct. Haruka: 'Distrust toward him! Indeed! Clear my suspicion right now of whether you are secretly meeting other girls by staring straight at my face!'"
        }
      },
      {
        "question": "確実な証拠がない限り、他人に対して安易に_______を抱くべきではありません。",
        "choices": ["疑惑", "計画", "準備", "説明"],
        "answers": ["疑惑"],
        "explanation": {
          "ja": "疑念や疑わしさを抱く「疑惑（を抱く）」が適切です。ハルカ部長：『疑惑を抱く！でも、私のあんたへの「好き」っていう本気の気持ちには、1ミリの疑惑も抱かずに、全力で信じ込みなさい！』",
          "en": "'Suspicion/doubt' (giwaku) meaning holding skepticism or doubt is appropriate. Haruka: 'Harboring suspicion! But toward my genuine feelings of \"I love you\" for you, don't harbor an ounce of suspicion, and believe it with all your power!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "誘惑": {
    "word": "誘惑",
    "reading": "ゆうわく (yūwaku)",
    "meaning": "temptation; seduction; lure",
    "level": "N3",
    "nuance": "Refers to temptation, seduction, or being lured into doing something wrong or distracting. Can be used with する as a verb (誘惑する) or 誘惑に負ける (give in to temptation). ⚠️ Haruka's Voice Column: 'Temptation?! A-Are you trying to tempt me by loosening your tie like that?! ...っ, D-Don't think a strong, independent woman like me will fall for such cheap tricks! ...But don't stop.' / 【ハルカ部長のワンポイント指導】『ゆ、誘惑？！目の前でネクタイを緩めて首元を見せるなんて、私を誘惑する気？！…っ、そんな子供っぽい手で私がドキドキするわけ…ないでしょ！バカ、こっち見なさい！』",
    "exampleJa": "ダイエット中にもかかわらず、深夜のラーメンの_______に勝つことができませんでした。",
    "exampleEn": "Despite being on a diet, I could not win against the temptation of late-night ramen.",
    "demoQuestions": [
      {
        "question": "都会の華やかな_______に負けて、彼は仕送りをすべて遊びに使ってしまいました。",
        "choices": ["誘惑", "予定", "結果", "関係"],
        "answers": ["誘惑"],
        "explanation": {
          "ja": "心を惑わし引きずり込む魅力「誘惑」が正解です。ハルカ部長：『都会の誘惑！そんなものに負けるなんて弱いわね！あんたは私という「極上の誘惑（愛）」だけに、生涯骨抜きにされていればいいのよ！』",
          "en": "Since it represents charm that confuses the mind and pulls one in, 'temptation/lure' (yūwaku) is correct. Haruka: 'Temptation of the city! Giving in to such things is weak! You should just be spineless for life under my \"ultimate temptation (love)\" alone!'"
        }
      },
      {
        "question": "試験勉強に集中しなければならないのに、スマホのゲームが私を_______します。",
        "choices": ["誘惑", "計画", "準備", "説明"],
        "answers": ["誘惑"],
        "explanation": {
          "ja": "甘い言葉で迷わせる「誘惑（する）」が入ります。ハルカ部長：『ゲームの誘惑！ゲームなんかより、私のこの甘い腕の温もりと「お疲れ様」のハグの方が、何万倍も強力に誘惑的でしょ？』",
          "en": "'Tempts/lures' (yūwaku) meaning confusing with sweet lures is appropriate. Haruka: 'Temptation of games! Rather than games, the warmth of my sweet arms and an \"excellent work\" hug are tens of thousands of times more powerfully tempting, right?'"
        }
      }
    ],
    "color": "#e84393"
  },
  "束縛": {
    "word": "束縛",
    "reading": "そくばく (sokubaku)",
    "meaning": "restriction; binding; constraint; shackle; control",
    "level": "N3",
    "nuance": "Refers to restricting someone's freedom, binding them with rules, or controlling them. Often used with 束縛から解放される (be released from constraint) or 束縛する (to bind/control). ⚠️ Haruka's Voice Column: 'Restriction? Keeping your weekends completely booked for me is NOT restriction! It's mutual, high-priority time management! You have no right to object! Keep it schedule!' / 【ハルカ部長のワンポイント指導】『そ、束縛？！週末の予定を全部私との予定で埋めるのは束縛じゃなくて、優先度の高い極上時間管理よ！あんたに拒否権なんてないんだからね！黙って従いなさい！』",
    "exampleJa": "ルールによる適度な_______は秩序を守りますが、過度なコントロールは息苦しさを生みます。",
    "exampleEn": "Moderate restriction by rules maintains order, but excessive control creates suffocating feelings.",
    "demoQuestions": [
      {
        "question": "自由な時間を愛する彼は、他人に自分の行動を_______されることを最も嫌います。",
        "choices": ["束縛", "心配", "予定", "解決"],
        "answers": ["束縛"],
        "explanation": {
          "ja": "自由を奪い制限する「束縛（される）」が正解です。ハルカ部長：『束縛されるのが嫌？贅沢言うんじゃないわよ！私からの「甘い束縛（独占欲）」は、あんたの人生の最上の栄誉なんだからね！』",
          "en": "Since it represents snatching freedom and restricting, 'being restricted/bound' (sokubaku) is correct. Haruka: 'Hating being restricted? Don't say luxurious things! This \"sweet restriction (desire to monopolize)\" from me is the greatest honor of your life!' "
        }
      },
      {
        "question": "厳しい校則の_______から解き放たれ、大学生になった彼はのびのびと生活しています。",
        "choices": ["束縛", "計画", "準備", "説明"],
        "answers": ["束縛"],
        "explanation": {
          "ja": "行動を縛るルールや制限「束縛」が適切です。ハルカ部長：『校則の束縛からの解放ね。でもね、私の「愛の赤い鎖」の束縛からは、一生解放してあげないんだからね！覚悟しなさい！』",
          "en": "'Restriction/binding' (sokubaku) indicating rules or limits binding actions is appropriate. Haruka: 'Release from the restrictions of school rules. But you know, from the restriction of my \"red chain of love\", I will never release you for life! Be prepared!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "お世辞": {
    "word": "お世辞",
    "reading": "おせじ (oseji)",
    "meaning": "flattery; compliment; sweet talk",
    "level": "N3",
    "nuance": "Refers to flattery, compliments, or saying nice things to please someone or gain favor. Often used as お世辞を言う (to flatter) or お世辞にも〜とは言えない (cannot be said to be... even as flattery). ⚠️ Haruka's Voice Column: 'Flattery? 'You look beautiful today, Haruka-san'?! ...っ, D-Don't think you can get away with mistakes by using such cheap flattery! ...But... tell me again later when we're alone.' / 【ハルカ部長のワンポイント指導】『お世辞？！『今日も綺麗ですね、ハルカさん』なんてお世辞言っても、仕事のミスはチャラにならないわよ！…でもね、二人きりの時なら、もう一回言っても…いいわよ？』",
    "exampleJa": "彼の褒め言葉は明らかな_______でしたが、悪い気はしませんでした。",
    "exampleEn": "His compliments were obvious flattery, but I did not feel bad.",
    "demoQuestions": [
      {
        "question": "商談をスムーズに進めるために、相手のセンスを_______でも褒めることがよくあります。",
        "choices": ["お世辞", "予定", "結果", "関係"],
        "answers": ["お世辞"],
        "explanation": {
          "ja": "相手を喜ばせるおべっか「お世辞（でも）」が正解です。ハルカ部長：『お世辞でも褒める！ビジネスの基本ね！でも、私があんたにかける「仕事がよくできるようになったわね」っていう言葉は、お世辞じゃなくて本音よ！』",
          "en": "Since it represents flattery to please someone, 'flattery/compliment' (oseji) is correct. Haruka: 'Praising even as flattery! Basics of business! But, that word I say to you \"You've become really good at work\" isn't flattery—it's my real voice!'"
        }
      },
      {
        "question": "彼の描いた絵は、_______にも上手だとは言えないレベルのものでした。",
        "choices": ["お世辞", "計画", "準備", "説明"],
        "answers": ["お世辞"],
        "explanation": {
          "ja": "おべっかを交えても肯定できない時に使う「お世辞（にも〜ない）」が入ります。ハルカ部長：『お世辞にも上手とは言えない！手厳しいわね！でもね、私のあんたへの「特別なおもてなし（愛）」は、お世辞抜きで世界一なんだからね！』",
          "en": "'Flattery' (oseji) used in the fixed grammar 'oseji-ni-mo ... nai' meaning 'cannot be said even as flattery' is correct. Haruka: 'Cannot be said to be good even as flattery! Harsh! But you know, my \"special hospitality (love)\" to you is indeed the world's best without any flattery!' "
        }
      }
    ],
    "color": "#2ecc71"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 25 (13 WORDS - SESSION 13 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P25)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 13 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
