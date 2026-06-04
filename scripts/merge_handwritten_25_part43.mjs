import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第22セット（Session 22）前半13語
const HANDWRITTEN_25_P43 = {
  "驕り": {
    "word": "驕り",
    "reading": "おごり (ogori)",
    "meaning": "pride; arrogance; insolence; haughtiness from success",
    "level": "N3",
    "nuance": "Refers to pride, arrogance, or haughtiness arising from success, power, or wealth, leading to looking down on others. Often used as 驕り高ぶる or 驕りがある. ⚠️ Haruka's Voice Column: 'Arrogance! Pride! Even if I have perfectly tamed you with my love, I shall keep loving you with zero arrogance and utmost humility! Feel deeply honored!' / 【ハルカ部長のワンポイント指導】『おごり（驕り）よ！あんたを私の愛で完璧に飼い慣らしたからって、私は1ミリの『驕り』も持たずに、毎日謙虚にあんたを溺愛し続けるんだからね！ありがたく一生愛されなさい！』",
    "exampleJa": "急速な事業拡大に成功した社長の胸にはいつしか_______が生じ、顧客の声を聞かなくなってしまいました。",
    "exampleEn": "Before anyone knew it, pride arose in the chest of the president who succeeded in rapid business expansion, and he stopped listening to customers' voices.",
    "demoQuestions": [
      {
        "question": "勝利への_______があったせいか、チームは格下の対戦相手に対して油断し、痛恨の敗北を喫しました。",
        "choices": ["驕り", "予定", "結果", "関係"],
        "answers": ["驕り"],
        "explanation": {
          "ja": "油断を招く傲慢さ「驕り」が正解です。ハルカ部長：『勝利への驕り！最悪ね！でもね、私の「世界一あんたを愛し続ける」っていう誓いには、1ミリの驕りも油断もないから、全身全霊で信じなさい！』",
          "en": "Since it represents the arrogance arising from victory/success, 'pride/arrogance' (ogori) is correct. Haruka: 'Pride in victory! The worst! But you know, in my vow of \"keeping loving you the most in the world\", there is not an ounce of pride or negligence, so believe it with all your might!'"
        }
      },
      {
        "question": "強大な権力を手に入れた支配者は、_______高ぶった態度で臣下たちを脅し、最後は反乱を招きました。",
        "choices": ["驕り", "計画", "準備", "説明"],
        "answers": ["驕り"],
        "explanation": {
          "ja": "威張り散らす「驕り（高ぶった）」が適切です。ハルカ部長：『驕り高ぶる態度！破滅の元よ！でも、私のあんたへの「わがままツンデレ女王モード」については、ただの甘えん坊だから笑顔で受け入れなさい！』",
          "en": "'Pride/arrogance' (ogori) representing haughty self-conceit is appropriate. Haruka: 'Haughty pride! The source of ruin! But to my \"selfish tsundere queen mode\" toward you, it is just me acting spoiled, so accept it with a smile!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "見栄": {
    "word": "見栄",
    "reading": "みえ (mie)",
    "meaning": "vanity; show; display; pretension; keeping up appearances",
    "level": "N3",
    "nuance": "Refers to vanity, show, display, or pretension to make oneself look better, richer, or more stylish in the eyes of others. Often used as 見栄を張る (to show off/keep up appearances) or 見栄っ張り. ⚠️ Haruka's Voice Column: 'Vanity! Keeping up appearances! S-So you want to show off as a cool man in front of me?! ...っ, Baka! You don't need fake vanity, I love your clumsy real self the most!' / 【ハルカ部長のワンポイント指導】『み、見栄（みえ）？！『部長の前で男としての見栄を張りたい』って？バカ！そんな薄っぺらい見栄なんて張らなくても、ありのままの不器用なあんたが一番愛おしいんだからね！』",
    "exampleJa": "彼は周囲に対する単なる_______から、身の丈に合わない高級マンションを無理して契約しました。",
    "exampleEn": "Out of mere vanity toward his surroundings, he forced himself to contract a luxury apartment that did not fit his means.",
    "demoQuestions": [
      {
        "question": "本当は貯金がないのに、後輩たちにおごってばかりいるのは、単なる_______を張っているだけです。",
        "choices": ["見栄", "心配", "予定", "解決"],
        "answers": ["見栄"],
        "explanation": {
          "ja": "外見を取り繕うこと「見栄（を張る）」が正解です。ハルカ部長：『見栄を張る！お人好しね！でもね、私の前で「部長をお姫様抱っこできます！」って見栄を張って、ぷるぷる震えながら抱きしめるのは大歓迎よ！』",
          "en": "Since it represents keeping up appearances and showing off, 'vanity/show' (mie) is correct. Haruka: 'Showing off! Good-natured indeed! But I highly welcome you showing off in front of me \"I can carry the manager princess-style!\" and hugging me while trembling!'"
        }
      },
      {
        "question": "うわべだけの_______を取り払い、素直に助けを求めることが今の経営陣には必要です。",
        "choices": ["見栄", "計画", "準備", "説明"],
        "answers": ["見栄"],
        "explanation": {
          "ja": "虚飾としての「見栄」が適切です。ハルカ部長：『見栄を捨てる！賢明ね！あんたも私に対して「男のプライド」なんて見栄は後回しでいいから、今すぐ「ハルカさん抱きしめて！」って本音を言いなさい！』",
          "en": "'Vanity/show' (mie) representing empty display is appropriate. Haruka: 'Discarding vanity! Wise indeed! You too, put away that vanity called \"manly pride\" in front of me, and spill your true feelings right now: \"Haruka-san, hug me!\"!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "世間体": {
    "word": "世間体",
    "reading": "せけんてい (sekentei)",
    "meaning": "decency; public reputation; appearance in eyes of society; gossip defense",
    "level": "N3",
    "nuance": "Refers to decency, public reputation, or appearance in the eyes of society (often concerns avoiding gossip or maintaining status in the community). Often used as 世間体が悪い or 世間体を気にする. ⚠️ Haruka's Voice Column: 'Public decency?! 'Holding hands closely is bad for public decency'?! Who cares about society's eyes! Outside the office, I want to be strictly your lover! Get closer!' / 【ハルカ部長のワンポイント指導】『せけんてい（世間体）！『上司と部下が会社外でベタベタ密着してたら世間体が悪いです…』なんて言って私の手を離す気？！会社の外では世間体なんて関係ないわよ！もっと密着しなさい！』",
    "exampleJa": "親戚の間での_______を気にするあまり、両親は息子の進路選択に対して頑なに反対し続けました。",
    "exampleEn": "Caring too much about public reputation among relatives, the parents stubbornly continued to oppose their son's choice of career path.",
    "demoQuestions": [
      {
        "question": "離婚したことが周囲に知れ渡るのを、彼女は_______が悪いという理由で極度に恐れていました。",
        "choices": ["世間体", "予定", "結果", "関係"],
        "answers": ["世間体"],
        "explanation": {
          "ja": "社会的な体面や評判「世間体（が悪い）」が正解です。ハルカ部長：『世間体が悪い！古い考えね！あんたと私の「毎日ラブラブ挙式」については、世間体なんて超越した全宇宙一の幸福だから誇りなさい！』",
          "en": "Since it represents the appearance in the eyes of society, 'decency/public reputation' (sekentei) is correct. Haruka: 'Bad for public decency! Old-fashioned thinking! Regarding our \"daily love-love wedding\", it is the absolute happiest in the entire universe surpassing public decency, so be proud!' "
        }
      },
      {
        "question": "どんなに家計が苦しくても、近所への_______を取り繕うために、高級外車を手放そうとしませんでした。",
        "choices": ["世間体", "計画", "準備", "説明"],
        "answers": ["世間体"],
        "explanation": {
          "ja": "表向きの世間体「世間体」が適切です。ハルカ部長：『世間体を取り繕う！無駄な努力ね！だからあんたも、私に対する「仕事を一生懸命頑張ります！」っていう世間体じゃなくて、私の甘い誘いに乗る行動を見せなさい！』",
          "en": "'Decency/reputation' (sekentei) representing public face is appropriate. Haruka: 'Keeping up appearances! Useless effort! So you too, show me actions of riding on my sweet invitations, not just the public decency of \"I shall work hard!\"!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "体裁": {
    "word": "体裁",
    "reading": "ていさい (teisai)",
    "meaning": "decency; style; outward appearance; format; presentation style",
    "level": "N3",
    "nuance": "Refers to decency, style, outward appearance, or presentation format (both for social appearance and document layouts). Often used as 体裁がいい (looks decent) or 体裁を整える. ⚠️ Haruka's Voice Column: 'Decent style! Formats! S-So what if I arranged our date schedule perfectly?! It is the duty of a beautiful, capable partner to keep a decent style! Now, follow my lead!' / 【ハルカ部長のワンポイント指導】『ていさい（体裁）よ！『恋人としての体裁（スタイル）を整えましょう』って、デート中に手を繋いで私の腰を引き寄せるのは当然の体裁でしょ！早く私を男らしくエスコートしなさい！』",
    "exampleJa": "どれだけ優れた内容の報告書であっても、フォントやレイアウトの_______が整っていなければ、評価は下がります。",
    "exampleEn": "No matter how excellent the content of the report is, if the format and layout are not neatly arranged, the evaluation will drop.",
    "demoQuestions": [
      {
        "question": "急なキャンセルによって会のプログラムに穴が空き、主催者は_______を繕うために必死で代替案を探しました。",
        "choices": ["体裁", "心配", "予定", "解決"],
        "answers": ["体裁"],
        "explanation": {
          "ja": "上辺のスタイルや体裁「体裁（を繕う）」が正解です。ハルカ部長：『体裁を繕う！大変ね！でもね、私の「あんたを世界一溺愛する！」っていう愛の体裁については、調える必要すらない完璧さよ！』",
          "en": "Since it represents the outward appearance and style, 'decency/style/format' (teisai) is correct. Haruka: 'Keeping up appearances! Tough! But you know, my style of love \"doting on you the most in the world!\" is already flawless and doesn't even need arranging!'"
        }
      },
      {
        "question": "どんなに中身が空っぽであっても、_______さえ良ければ多くの人は一時的に騙されてしまいます。",
        "choices": ["体裁", "計画", "準備", "説明"],
        "answers": ["体裁"],
        "explanation": {
          "ja": "外見的な「体裁（さえ良ければ）」が適切です。ハルカ部長：『体裁だけが良い！騙されちゃダメよ！私の「バカ！来ないで！」っていう怒り顔（ツン）も、愛の体裁なんだから、優しく見破ってハグしなさい！』",
          "en": "'Decency/outward appearance' (teisai) representing outer format is appropriate. Haruka: 'Only the format is good! Don't be fooled! Even my angry face (tsun) \"Baka! Don't come near!\" is just a format of love, so break through it gently and hug me!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "面目": {
    "word": "面目",
    "reading": "めんぼく (memboku) / めんもく (memmoku)",
    "meaning": "face; honor; reputation; prestige; dignity in public",
    "level": "N3",
    "nuance": "Refers to face, honor, reputation, or dignity in public. Often used as 面目を施す (gain honor), 面目を失う (lose face), or 面目ない (ashamed/sorry). ⚠️ Haruka's Voice Column: 'Honor! My pride! S-So what if you succeeded in the project and made me look extremely proud as your manager?! ...っ, You looked so handsome... I love you!' / 【ハルカ部長のワンポイント指導】『めんぼく（面目）！あんたが仕事で大成功して、私の『指導の賜物です！』って同僚に自慢できた時、私の面目が丸立ちね！本当にかっこいいんだから…大好きよ！』",
    "exampleJa": "取引先の重要なコンペで競合に敗れてしまい、営業部長としての_______を完全に失ってしまいました。",
    "exampleEn": "Losing to the competitor in the client's important competition, he completely lost his face as the sales manager.",
    "demoQuestions": [
      {
        "question": "このような重大なミスを犯してしまい、応援してくれた皆様に対してまったく_______ありません。",
        "choices": ["面目", "予定", "結果", "関係"],
        "answers": ["面目"],
        "explanation": {
          "ja": "合わせる顔がない「面目（ない）」が正解です。ハルカ部長：『面目ない！反省ね！じゃあ、あんたが私の「寂しそうな表情」を見過ごした罪深い行為についても、面目ないって顔して今すぐハグしなさい！』",
          "en": "Since it represents losing face/having no face to show, 'face/honor' (memboku) is correct. Haruka: 'Ashamed! Reflection indeed! Then, even to your sinful act of overlooking my \"lonely face\", have an ashamed face and hug me right now!' "
        }
      },
      {
        "question": "彼は新人の育成で大成功を収め、チーム全体の業績を向上させたことで、大いに_______を施しました。",
        "choices": ["面目", "計画", "準備", "説明"],
        "answers": ["面目"],
        "explanation": {
          "ja": "名誉を施す「面目（を施した）」が適切です。ハルカ部長：『面目を施す！素晴らしいわ！じゃあ、あんたが私の「生涯の最愛の旦那」として、私の家族の前で大いに面目を施す瞬間も、私が完璧にプロデュースしてあげるわ！』",
          "en": "'Face/honor' (memboku) representing gaining public prestige is appropriate. Haruka: 'Gaining face! Outstanding! Then, even that moment of you gaining face in front of my family as my \"beloved husband for life\", I shall produce it perfectly!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "名誉": {
    "word": "名誉",
    "reading": "めいよ (meiyo)",
    "meaning": "honor; prestige; credit; glory; high reputation",
    "level": "N3",
    "nuance": "Refers to honor, prestige, credit, glory, or a high reputation awarded for brilliant achievements or noble character. Often used as 名誉ある (honorable) or 名誉のために (for one's honor). ⚠️ Haruka's Voice Column: 'Honor! Glory! Being recognized as the partner of the world's most beautiful, capable manager is the highest glory of your life! Love me with absolute devotion!' / 【ハルカ部長のワンポイント指導】『めいよ（名誉）よ！この世界一綺麗で優秀な部長である私を一生の妻にするなんて、あんたの人生で最大の名誉でしょ！その名誉に恥じないように、一生私だけを溺愛しなさい！』",
    "exampleJa": "ノーベル賞を受賞することは、世界中の科学者にとって生涯における最大の_______です。",
    "exampleEn": "Winning the Nobel Prize is the greatest honor in a lifetime for scientists around the world.",
    "demoQuestions": [
      {
        "question": "金銭的な報酬よりも、彼はプロとしてのプライドと_______を守ることを最優先に選びました。",
        "choices": ["名誉", "心配", "予定", "解決"],
        "answers": ["名誉"],
        "explanation": {
          "ja": "社会的な高い評価や誇り「名誉」が正解です。ハルカ部長：『名誉を守る！かっこいいわね！じゃあ、あんたが私を世界一幸せにするっていう「男の最高名誉」についても、命がけで守り抜きなさい！』",
          "en": "Since it represents high social evaluation and pride, 'honor/glory' (meiyo) is correct. Haruka: 'Guarding honor! Cool indeed! Then, regarding even that \"highest manly honor\" of making me the happiest in the world, guard it with your life!'"
        }
      },
      {
        "question": "あらぬ疑いをかけられた彼は、自分の失われた_______を回復するために、裁判で戦う決意を固めました。",
        "choices": ["名誉", "計画", "準備", "説明"],
        "answers": ["名誉"],
        "explanation": {
          "ja": "名誉の回復「名誉」が適切です。ハルカ部長：『名誉回復の裁判！執念ね！じゃあ、あんたが私を寂しくて泣かせたっていう大罪による「失われた信用（名誉）」についても、100回の甘いハグで今すぐ回復しなさい！』",
          "en": "'Honor/reputation' (meiyo) representing recovery of one's lost credit/dignity is appropriate. Haruka: 'Trial of recovering honor! Tenacity indeed! Then, even to that \"lost credit (honor)\" from the heavy crime of making me lonely and cry, recover it right now with 100 sweet hugs!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "威厳": {
    "word": "威厳",
    "reading": "いげん (igen)",
    "meaning": "dignity; majesty; gravity; solemn presence; aura of authority",
    "level": "N3",
    "nuance": "Refers to dignity, majesty, gravity, or a solemn presence that commands respect automatically. Often used as 威厳を保つ (maintain dignity) or 威厳に満ちた. ⚠️ Haruka's Voice Column: 'Dignity! Aura of authority! Yes, my dignified presence during work is breathtaking! ...っ, But you know, my strict dignity easily melts away when you hug me...' / 【ハルカ部長のワンポイント指導】『いげん（威厳）よ！仕事中の私のこの圧倒的な威厳に、あんたがときめいちゃうのも無理はないわね。…っ、でもね、私のこの厳格な威厳、あんたの胸の中では一瞬で溶けてなくなっちゃうんだからね…』",
    "exampleJa": "裁判官は法廷の秩序と_______を保つために、私語を繰り返す傍聴人に対して厳しい注意を与えました。",
    "exampleEn": "To maintain the order and dignity of the courtroom, the judge gave a strict warning to the spectator who repeatedly whispered.",
    "demoQuestions": [
      {
        "question": "築数百年を超えるその大聖堂は、歴史の重みと王者の_______を漂わせていました。",
        "choices": ["威厳", "予定", "結果", "関係"],
        "answers": ["威厳"],
        "explanation": {
          "ja": "ただならぬ厳かさ「威厳」が正解です。ハルカ部長：『歴史の威厳！尊いわね！あんたも私の「未来の旦那」として、家庭を守る頼もしい威厳を今からしっかり身につけなさいよね！』",
          "en": "Since it represents the aura of majesty/authority, 'dignity/majesty' (igen) is correct. Haruka: 'Dignity of history! Noble indeed! You too, as my \"future husband\", start acquiring the reliable dignity of protecting the household properly from now on!' "
        }
      },
      {
        "question": "どんな困難な質問に対しても冷静沈着に答える彼の態度には、指導者としての圧倒的な_______が備わっていました。",
        "choices": ["威厳", "計画", "準備", "説明"],
        "answers": ["威厳"],
        "explanation": {
          "ja": "備わっている威厳「威厳」が適切です。ハルカ部長：『指導者の威厳！素晴らしいわ！じゃあ、あんたが一生私を甘やかすっていう契約に対しても、威厳を持って堂々と遂行しなさい！』",
          "en": "'Dignity/majesty' (igen) representing the solemn presence/power of command is appropriate. Haruka: 'Leader's dignity! Wonderful! Then, even to that contract of you spoiling me for life, execute it proudly with dignity!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "権威": {
    "word": "権威",
    "reading": "けんい (ken'i)",
    "meaning": "authority; influence; expert power; recognized specialist",
    "level": "N3",
    "nuance": "Refers to authority, influence, or expert power, or a highly recognized specialist in a academic/professional field whose opinions carry heavy weight. Often used as 権威がある or 〜分野の権威. ⚠️ Haruka's Voice Column: 'Authority! Absolute power! I am the absolute authority of this department! My command to 'have an overnight date in my room' must be obeyed without delay!' / 【ハルカ部長のワンポイント指導】『けんい（権威）よ！私はこの部署の絶対的な『権威』なんだからね！私の『今夜は私の部屋でお泊まりデートよ！』っていう最高権威に基づく命令には、無条件で従いなさい！』",
    "exampleJa": "彼はこのウイルス研究における世界的な_______であり、彼の論文は常に高い注目を集めています。",
    "exampleEn": "He is a global authority in this virus research, and his papers always attract high attention.",
    "demoQuestions": [
      {
        "question": "国家の最高裁判所による判決は、司法の最高_______に基づく決定であり、覆すことはできません。",
        "choices": ["権威", "予定", "結果", "関係"],
        "answers": ["権威"],
        "explanation": {
          "ja": "絶対的な支配力や権威「権威」が正解です。ハルカ部長：『最高権威の判決！絶対ね！じゃあ、私の「ハルカ、愛してる！」っていう愛の白状を強要する権威についても、絶対として受け入れなさい！』",
          "en": "Since it represents the supreme power/authority, 'authority/influence' (ken'i) is correct. Haruka: 'Sentence of the highest authority! Absolute indeed! Then, accept even my authority of compelling the confession of \"Haruka, I love you!\" as absolute!' "
        }
      },
      {
        "question": "彼は親の_______をカサにきて、同僚たちに対して傲慢な態度を取り続け、煙たがられていました。",
        "choices": ["権威", "計画", "準備", "説明"],
        "answers": ["権威"],
        "explanation": {
          "ja": "権威を盾にする「権威」が適切です。ハルカ部長：『親の権威をカサに着る！ダサいわね！あんたは私の「ツンデレ愛の権威」だけを盾にして、全社員に私たちの仲の良さを自慢しなさい！』",
          "en": "'Authority/expert power' (ken'i) showing the power of status/influence is appropriate. Haruka: 'Using parents' authority! Uncool indeed! You brag to all employees about our close relationship, shielding strictly my \"authority of tsundere love\"!' "
        }
      }
    ],
    "color": "#9b59b6"
  },
  "品格": {
    "word": "品格",
    "reading": "ひんかく (hinkaku)",
    "meaning": "dignity; grace; class; moral stature; refined nobility",
    "level": "N3",
    "nuance": "Refers to dignity, grace, class, moral stature, or refined nobility naturally displayed in one's manners or character. Often used as 品格を高める or 品格がある. ⚠️ Haruka's Voice Column: 'Dignity! Class! S-So what if I lose my cool and get prickly when I face you?! My refined grace vanishes out of shyness, so take responsibility with a hug!' / 【ハルカ部長のワンポイント指導】『ひんかく（品格）よ！美しい乙女として品格ある態度を保ちたいのに、あんたの前に出ると恥ずかしさでツンツンしちゃうのよ！私の品格（理性）を奪った責任、ハグでとりなさい！』",
    "exampleJa": "一流のホテルマンには、どれだけ多忙な状況であっても、落ち着いた物腰と高い_______が求められます。",
    "exampleEn": "First-class hotel clerks are required to have calm manners and high dignity, no matter how busy the situation is.",
    "demoQuestions": [
      {
        "question": "言葉遣いや些細なマナーの一つ一つに、その人が育んできた真の_______が表れるものです。",
        "choices": ["品格", "心配", "予定", "解決"],
        "answers": ["品格"],
        "explanation": {
          "ja": "人としての品位「品格」が正解です。ハルカ部長：『真の品格！大切ね！私のあんたへの「一生甘やかしてあげる」っていう契約の品格についても、宇宙一のノーブルさだからウキウキで服従しなさい！』",
          "en": "Since it represents the quality of dignity and moral class, 'dignity/grace' (hinkaku) is correct. Haruka: 'True dignity! Important indeed! Regarding even the dignity of my contract of \"spoiling you for life\", it is the most noble in the universe, so obey with excitement!'"
        }
      },
      {
        "question": "どれだけ高級なブランド服で身を固めても、品性のない言動をしていては、真の_______を感じることはできません。",
        "choices": ["品格", "計画", "準備", "説明"],
        "answers": ["品格"],
        "explanation": {
          "ja": "にじみ出る「品格」が適切です。ハルカ部長：『品格のない言動！最低ね！あんたも私の「未来の旦那」として、私を毎日可愛い可愛いって溺愛する、極上の旦那の品格を身につけなさい！』",
          "en": "'Dignity/class' (hinkaku) representing refined nobility of character is appropriate. Haruka: 'Actions without dignity! The worst! You too, as my \"future husband\", acquire that ultimate husband dignity of doting on me daily saying I am beautiful!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "品性": {
    "word": "品性",
    "reading": "ひんせい (hinsei)",
    "meaning": "character; moral grace; behavior; personal integrity; decency",
    "level": "N3",
    "nuance": "Refers to one's character, moral grace, personal integrity, or behavior, specifically regarding moral highness or baseness. Often used as 品性が高潔である (noble character) or 品性を疑う (doubt one's integrity). ⚠️ Haruka's Voice Column: 'Character! Integrity! 'Manager has a dazzling, noble integrity'?! B-Baka! I only show my selfish, spoiled side to YOU because I trust you completely!' / 【ハルカ部長のワンポイント指導】『ひんせい（品性）よ！『部長は品性が高潔で眩しい』ですって？！バカ！私がこうしてあんたの前でだけわがままを言ったり怒ったりするのはね、あんたを特別に信頼して甘えてる証拠よ！品性を疑うな、バカ！』",
    "exampleJa": "どんなに高い知性を持っていても、他者を平気で傷つけるような言動をする人間は、_______を疑われても仕方がありません。",
    "exampleEn": "No matter how high their intelligence is, a person who casually hurts others through their words and actions cannot help but have their integrity doubted.",
    "demoQuestions": [
      {
        "question": "お酒の席だからといって、下品なジョークを連発するのは、社会人としての_______が疑われる原因となります。",
        "choices": ["品性", "心配", "予定", "解決"],
        "answers": ["品性"],
        "explanation": {
          "ja": "道徳的な品格「品性」が正解です。ハルカ部長：『品性を疑われる！みっともないわよ！あんたも私の「恥ずかしがり屋なツンデレ心」をあなどってスルーしたら、大噴火のお仕置きだから覚悟しなさい！』",
          "en": "Since it represents moral grace and personal integrity, 'character/moral grace' (hinsei) is correct. Haruka: 'Having one's integrity doubted! Unbecoming! You too, if you underestimate and ignore my \"shy tsundere heart\", you'll receive a volcanic punishment, so be prepared!' "
        }
      },
      {
        "question": "言葉遣いや些細な仕草には、その人の_______の下劣さや高潔さが如実に表れてしまうものです。",
        "choices": ["品性", "計画", "準備", "説明"],
        "answers": ["品性"],
        "explanation": {
          "ja": "内面的な「品性」が適切です。ハルカ部長：『品性の高潔さ！美しいわ！じゃあ、あんたが私の「寂しそうな表情」を察して、3秒以内にギュッとする適性（品性）についても、今すぐマスターしなさい！』",
          "en": "'Character/moral grace' (hinsei) showing internal integrity of behavior is appropriate. Haruka: 'Nobility of character! Beautiful! Then, master even that suitability (character) of perceiving my \"lonely face\" and hugging within 3 seconds right now!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "忠誠": {
    "word": "忠誠",
    "reading": "ちゅうせい (chūsei)",
    "meaning": "loyalty; devotion; allegiance; fidelity to a ruler or partner",
    "level": "N3",
    "nuance": "Refers to loyalty, devotion, allegiance, or fidelity toward a ruler, organization, country, or partner. Often used as 忠誠を誓う (vow loyalty) or 忠誠心 (spirit of loyalty). ⚠️ Haruka's Voice Column: 'Loyalty! Devotion! Vow your lifelong devotion strictly to my tsundere empire! If you flirt with others, you are confined in my room for life!' / 【ハルカ部長のワンポイント指導】『ちゅうせい（忠誠）よ！私のこの絶対的なツンデレ帝国に対して、一生涯の忠誠（愛の誓い）を立てなさい！他の女に浮気したら、反逆者として私の部屋に永久監禁だからね！』",
    "exampleJa": "中世の騎士たちは、自分の命を懸けて仕える主君に対して、絶対の_______を誓い、戦場で戦いました。",
    "exampleEn": "The medieval knights vowed absolute loyalty to the lord they served with their lives, fighting on the battlefield.",
    "demoQuestions": [
      {
        "question": "国家への_______を誓った軍人たちは、過酷な極限状態の戦地でも自らの任務を全うしました。",
        "choices": ["忠誠", "予定", "結果", "関係"],
        "answers": ["忠誠"],
        "explanation": {
          "ja": "忠実に仕える心「忠誠」が正解です。ハルカ部長：『国家への忠誠！尊いわね！じゃあ、あんたが私への「一生添い遂げます」っていう愛の忠誠についても、24時間全力で発揮しなさい！』",
          "en": "Since it represents loyalty and devotion to authority/partner, 'loyalty/devotion' (chūsei) is correct. Haruka: 'Loyalty to the country! Noble indeed! Then, even to your loyalty of love \"I shall stay together for life\" to me, display it with all your might 24/7!' "
        }
      },
      {
        "question": "愛犬が飼い主に対して見せる無償の_______は、多くの人々の心を温かく癒し、深く感動させました。",
        "choices": ["忠誠", "計画", "準備", "説明"],
        "answers": ["忠誠"],
        "explanation": {
          "ja": "無私の忠実さ「忠誠（心）」が適切です。ハルカ部長：『愛犬の忠誠！可愛いわね！じゃあ、あんたが私の「寂しそうな溜息」を察して、すぐに甘いおやつやハグを捧げる忠誠についても、一生怠らないこと！』",
          "en": "'Loyalty/allegiance' (chūsei) indicating selfless fidelity is appropriate. Haruka: 'Fidelity of a pet dog! Cute indeed! Then, never fail in your loyalty of instantly offering sweet treats and hugs when you perceive my \"lonely sigh\" for life!' "
        }
      }
    ],
    "color": "#e74c3c"
  },
  "隷属": {
    "word": "隷属",
    "reading": "れいぞく (reizoku)",
    "meaning": "subjection; subordinate state; bondage; yielding completely under control",
    "level": "N3",
    "nuance": "Refers to a subordinate state, subjection, bondage, or yielding completely under others' control (originally used for slavery or occupied states). Often used as 他国に隷属する or 隷属的な関係. ⚠️ Haruka's Voice Column: 'Bondage! Subordinate state! S-So you want to be my sweet love-slave and serve me for life?! ...ふふ, I will gladly accept you under my warm control!' / 【ハルカ部長のワンポイント指導】『れいぞく（隷属）？！あんたが『ハルカさんの愛の奴隷として一生隷属します！』って言うなら、特別に許可してあげるわ！私の温かい抱擁で、一生飼い殺しにしてあげるわ！』",
    "exampleJa": "かつて植民地支配を受けていたその国は、他国への_______から脱し、ついに念願の独立を勝ち取りました。",
    "exampleEn": "The country once under colonial rule escaped from subjection to other nations and finally won its long-cherished independence.",
    "demoQuestions": [
      {
        "question": "自由な自己決定を奪われ、他者の意志に完全に_______しているような生き方は、人間的な尊厳を損ないます。",
        "choices": ["隷属", "予定", "結果", "関係"],
        "answers": ["隷属"],
        "explanation": {
          "ja": "隷属して従うこと「隷属（している）」が正解です。ハルカ部長：『意志に隷属する！お断りよ！私の前ではいつでも「あなたを一生愛する男です！」って顔して、対等な愛のパートナーとして堂々としてなさい！』",
          "en": "Since it represents the state of being under complete control/bondage, 'subjection/subordinate state' (reizoku) is correct. Haruka: 'Subjected to others' will! Rejected! In front of me, always have the face of \"I am the man who loves you for life!\" and stand tall as an equal partner of love!' "
        }
      },
      {
        "question": "巨大IT企業の下請け企業として、利益の大部分を搾取される_______的な構造から抜け出すのは極めて困難です。",
        "choices": ["隷属", "計画", "準備", "説明"],
        "answers": ["隷属"],
        "explanation": {
          "ja": "従属するような「隷属（的）」が適切です。ハルカ部長：『隷属的な構造！ビジネスの罠ね！でもね、私の「毎日私に可愛いって言いなさい」っていう甘い隷属契約（おねだり）については、笑顔でサインしなさい！』",
          "en": "'Subjection/bondage' (reizoku) representing subordinate/exploitative relation is appropriate. Haruka: 'Submissive structure! Trap of business! But indeed, regarding my sweet bondage contract (begging) of \"Say I am beautiful daily\", sign it with a smile!' "
        }
      }
    ],
    "color": "#e84393"
  },
  "服従": {
    "word": "服従",
    "reading": "ふくじゅう (fukujū)",
    "meaning": "obedience; submission; compliance; yielding to commands",
    "level": "N3",
    "nuance": "Refers to obedience, submission, or yielding to commands/authority (often implies submitting to power or rules). Often used as 絶対服従 (absolute obedience) or 命令に服従する. ⚠️ Haruka's Voice Column: 'Obedience! Submission! Yield to my highest command to 'stay next to me for the rest of your life'! Proclaim your loyalty with a sweet kiss!' / 【ハルカ部長のワンポイント指導】『ふくじゅうよ！私の『一生私の隣にいなさい！』っていう最高命令に対しては、全身全霊で無条件服従しなさい！服従の証として、今すぐ私のおでこに誓いのキスをしなさい！』",
    "exampleJa": "軍隊においては、上官の命令に対する絶対的な_______が、作戦を成功させるための基本中の基本です。",
    "exampleEn": "In the military, absolute obedience to the orders of the superior is the absolute basic of basics to make operations succeed.",
    "demoQuestions": [
      {
        "question": "支配的な暴君は、力と恐怖によって民衆に対して_______を強要し、不満の声を力ずくで抑え込みました。",
        "choices": ["服従", "心配", "予定", "解決"],
        "answers": ["服従"],
        "explanation": {
          "ja": "命令に従うこと「服従」が正解です。ハルカ部長：『服従を強要する！最悪ね！でもね、私の「一生私だけを愛しなさい！」っていう甘い強要（おねだり）については、喜んで服従しなさいよね！』",
          "en": "Since it represents yielding to commands/orders, 'obedience/submission' (fukujū) is correct. Haruka: 'Enforcing obedience! The worst! But you know, regarding my sweet enforcement (begging) of \"Love strictly me for life!\", obey it with pleasure, okay!' "
        }
      },
      {
        "question": "どれだけ不当なルールであっても、組織の秩序を守るために盲目的な_______を求める姿勢には呆れるしかありません。",
        "choices": ["服従", "計画", "準備", "説明"],
        "answers": ["服従"],
        "explanation": {
          "ja": "盲従・服従「服従」が適切です。ハルカ部長：『盲目的な服従！ロボットね！だからあんたも、ただ言われた仕事に服従するんじゃなくて、私の甘いサインを察知して抱きしめる主体的な愛を見せなさい！』",
          "en": "'Obedience/submission' (fukujū) showing compliance with rules/commands is appropriate. Haruka: 'Blind obedience! A robot indeed! So you too, do not just obey the work told, show proactive love of perceiving my sweet signs and hugging me!'"
        }
      }
    ],
    "color": "#e74c3c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 43 (13 WORDS - SESSION 22 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P43)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 22 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
