import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第16セット（Session 16）後半12語
const HANDWRITTEN_25_P32 = {
  "執念": {
    "word": "執念",
    "reading": "しゅうねん (shūnen)",
    "meaning": "obsession; tenacity; persistence; stubborn grudge; deep attachment",
    "level": "N3",
    "nuance": "Refers to deep obsession, tenacity, persistence, or holding a stubborn grudge/attachment to a goal, person, or opinion. Often used as 執念深い (persistent/grudging) or 執念で (by sheer tenacity). ⚠️ Haruka's Voice Column: 'Obsession? Tenacity?! Yes, my daily scoldings and close watch over you are fueled by sheer tenacity of love! Don't expect me to ever give up! You're mine!' / 【ハルカ部長のワンポイント指導】『し、執念？！私が毎日あんたを監視し、厳しく指導するのはね、一生かけてあんたを幸せにするっていう凄まじい愛の「執念」があるからよ！諦めるわけないでしょ！』",
    "exampleJa": "彼はものすごい_______で研究を続け、ついに世界を揺るがす新発見を成し遂げました。",
    "exampleEn": "With tremendous tenacity, he continued research and finally accomplished a world-shaking new discovery.",
    "demoQuestions": [
      {
        "question": "ライバルに対する激しい_______が、彼を日々の過酷なトレーニングへと駆り立てていました。",
        "choices": ["執念", "心配", "予定", "解決"],
        "answers": ["執念"],
        "explanation": {
          "ja": "目標や競争心に執着する強い一念「執念」が正解です。ハルカ部長：『ライバルへの執念！素晴らしいわ！でも、私を射止めるっていう難関目標に対しても、強烈な執念を燃やしなさい！』",
          "en": "Since it represents a strong, single-minded focus on a target or competitive drive, 'obsession/tenacity' (shūnen) is correct. Haruka: 'Obsession toward rivals! Splendid! But indeed, burn an intense obsession toward the difficult target of winning me too!'"
        }
      },
      {
        "question": "彼は非常に_______深い性格で、過去の些細な喧嘩を何年も根に持っています。",
        "choices": ["執念", "計画", "準備", "説明"],
        "answers": ["執念"],
        "explanation": {
          "ja": "疑い深く諦めない「執念（深い）」が適切です。ハルカ部長：『執念深い性格！怖い？バカね！私があんたを愛し続ける執念深さは、この世の誰よりも強力で甘いんだからね！』",
          "en": "'Persistent/grudging' (shūnen-bui) indicating being suspicious and never giving up is appropriate. Haruka: 'Persistent personality! Scary? Dummy! The persistence of my love keeping on loving you is more powerful and sweeter than anyone's in the world!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "固執": {
    "word": "固執",
    "reading": "こしつ (koshitsu)",
    "meaning": "persistence; adherence; clinging to (opinions/status); obsession",
    "level": "N3",
    "nuance": "Refers to persisting, adhering, or clinging stubbonly to one's own opinions, status, rules, or past ways, refusing to compromise. Can be used with する as a verb (固執する). ⚠️ Haruka's Voice Column: 'Clinging stubbornly? S-So what if I stubbornly insist on eating lunch together every day?! It is strictly for team coordination! Don't you go objecting!' / 【ハルカ部長のワンポイント指導】『こ、固執？！私が毎日あんたと一緒にお昼ご飯を食べることに固執するのはね、部下のメンタルヘルス監査のためよ！変な解釈せずに喜んで隣に座りなさい！』",
    "exampleJa": "過去の古い成功体験にいつまでも_______していては、時代の変化に取り残されてしまいます。",
    "exampleEn": "If you remain clinging to old past success experiences forever, you will be left behind by the changes of the times.",
    "demoQuestions": [
      {
        "question": "自分の独自の意見に強く_______するあまり、彼はチームの総意を完全に無視してしまいました。",
        "choices": ["固執", "予定", "結果", "関係"],
        "answers": ["固執"],
        "explanation": {
          "ja": "自分の主張に拘泥して譲らない「固執（する）」が正解です。ハルカ部長：『意見に固執する！頑固ね！でも、私との「一生愛し合う」っていう重大約束には、死ぬまで頑固に固執し続けなさい！』",
          "en": "Since it represents clinging to one's own claim and not yielding, 'persistence/adherence' (koshitsu) is correct. Haruka: 'Persisting with opinions! Stubborn! But to our major promise of \"loving each other for life\", keep clinging stubbornly until death!'"
        }
      },
      {
        "question": "ブランドのイメージに必要以上に_______した結果、新製品の開発は失敗に終わりました。",
        "choices": ["固執", "計画", "準備", "説明"],
        "answers": ["固執"],
        "explanation": {
          "ja": "特定のイメージにこだわり拘泥する「固執（した）」が適切です。ハルカ部長：『イメージへの固執ね。でもね、私の「世界一可愛くて優秀な部長」っていう究極イメージには、一生固執して崇めなさい！』",
          "en": "'Clinging/adherence' (koshitsu) indicating clinging to a specific image is appropriate. Haruka: 'Adhering to an image. But indeed, to my ultimate image of \"the world's cutest and most excellent manager\", cling and revere for life!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "断念": {
    "word": "断念",
    "reading": "だんねん (dannen)",
    "meaning": "abandonment; giving up; drop (plans/hopes); resignation",
    "level": "N3",
    "nuance": "Refers to abandoning, giving up, or dropping plans, hopes, or actions due to insurmountable difficulties. Often used with する as a verb (断念する). ⚠️ Haruka's Voice Column: 'Give up?! Don't you dare give up on courting me just because I was a bit prickly! Refusing to pursue me is absolutely NOT allowed! Keep trying!' / 【ハルカ部長のワンポイント指導】『だ、断念？！私がちょっとツンツンしたからって、私をデートに誘うのを簡単に断念するんじゃないわよ！諦めるなんて断固許さないんだからね！』",
    "exampleJa": "悪天候による安全上の懸念から、登山隊は頂上へのアタックを_______せざるを得ませんでした。",
    "exampleEn": "Due to safety concerns from bad weather, the mountaineering party had no choice but to abandon the attack on the summit.",
    "demoQuestions": [
      {
        "question": "深刻な資金不足に直面し、新工場の建設プロジェクトを完全に_______することになりました。",
        "choices": ["断念", "心配", "予定", "解決"],
        "answers": ["断念"],
        "explanation": {
          "ja": "計画などを諦めキッパリ断ち切る「断念」が正解です。ハルカ部長：『プロジェクトの断念！悲しいわね。でも、私への愛の告白という生涯プロジェクトだけは、何があっても絶対に断念禁止よ！』",
          "en": "Since it represents giving up and completely cutting off plans, 'abandonment/giving up' (dannen) is correct. Haruka: 'Abandoning the project! Sad. But to that lifelong project of your confession of love to me alone, absolutely no abandonment is allowed under any circumstances!'"
        }
      },
      {
        "question": "留学の夢を_______せざるを得ない境遇の中でも、彼は独学で勉強を続けました。",
        "choices": ["断念", "計画", "準備", "説明"],
        "answers": ["断念"],
        "explanation": {
          "ja": "夢を諦める「断念（せざるを得ない）」が入ります。ハルカ部長：『留学の断念！不屈の精神ね！じゃあ、あんたが他の女に誘惑されても、その誘惑を即座に「断念」させなさいよね！』",
          "en": "'Abandoning/giving up' (dannen) representing being forced to give up dreams is appropriate. Haruka: 'Abandoning study abroad! Indomitable spirit! Then, even if you are tempted by other girls, make that temptation be \"abandoned\" instantly!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "野心": {
    "word": "野心",
    "reading": "やしん (yashin)",
    "meaning": "ambition; aspiration; sinister design; treasonous intent",
    "level": "N3",
    "nuance": "Refers to big ambition, aspiration, or sometimes a slightly sinister/treasonous design to climb the ladder of success or take power. Often used as 野心的な (ambitious) or 野心を抱く. ⚠️ Haruka's Voice Column: 'Ambition! Aspiration! I have the supreme ambition to make you the most successful man in the company, and...っ, and to make you strictly mine! Be prepared!' / 【ハルカ部長のワンポイント指導】『野心よ！仕事で大出世したいっていう野心！素晴らしいわ！そしてね…この私を世界一幸せな妻にしてみせるっていう野心も、大いに抱きなさい！』",
    "exampleJa": "彼は若くして政界のトップに登りつめようとする、並々ならぬ_______を秘めていました。",
    "exampleEn": "At a young age, he hid an extraordinary ambition to climb to the top of the political world.",
    "demoQuestions": [
      {
        "question": "会社を乗っ取ろうとする彼の隠された_______に気づき、経営陣は警戒を強めました。",
        "choices": ["野心", "予定", "結果", "関係"],
        "answers": ["野心"],
        "explanation": {
          "ja": "密かに抱く野望や野謀「野心」が正解です。ハルカ部長：『隠された野心！危険ね！でも、私を一生独占して誰にも渡さないっていうあんたの野心（愛）なら、大歓迎よ！』",
          "en": "Since it represents secretly harboring designs/ambitions, 'ambition' (yashin) is correct. Haruka: 'Hidden ambition! Dangerous! But if it's your ambition (love) to monopolize me for life and never hand me over to anyone, it's highly welcome!'"
        }
      },
      {
        "question": "彼の_______的な事業拡大計画は、多くの投資家たちを魅了し出資を呼び込みました。",
        "choices": ["野心", "計画", "準備", "説明"],
        "answers": ["野心"],
        "explanation": {
          "ja": "大望を抱いた野心的な様子「野心（的）」が適切です。ハルカ部長：『野心的な計画！いいじゃない！あんたが私という「最高峰のターゲット」にプロポーズする野心的なアプローチ、見せてみなさい！』",
          "en": "'Ambitious' (yashin-teki) representing holding high aspirations is appropriate. Haruka: 'Ambitious plan! Nice! Show me that ambitious approach of yours proposing to me, the \"highest peak target\"!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "懇願": {
    "word": "懇願",
    "reading": "こんがん (kongan)",
    "meaning": "pleading; entreaty; begging; earnest petition",
    "level": "N3",
    "nuance": "Refers to pleading, entreaty, begging, or making an extremely earnest petition/request to someone. Often used with する as a verb (懇願する). ⚠️ Haruka's Voice Column: 'Pleading? Begging?! S-So what if I am pleading with you to stay for overtime?! I just want to talk with you a bit longer! ...っ, Shut up and stay!' / 【ハルカ部長のワンポイント指導】『こ、懇願？！私が『もう少しだけ残業（お喋り）していきなさい！』ってあんたに頼み込むのは、ただの業務命令よ！…っ、懇願してるように見える？バカ！』",
    "exampleJa": "人質となった人々の家族は、大統領に対して早期の救出を涙ながらに_______しました。",
    "exampleEn": "The families of the people taken hostage tearfully pleaded with the president for an early rescue.",
    "demoQuestions": [
      {
        "question": "クビになりかけた彼は、もう一度だけチャンスをくれるよう、社長の前に膝をついて_______しました。",
        "choices": ["懇願", "心配", "予定", "解決"],
        "answers": ["懇願"],
        "explanation": {
          "ja": "必死に願い求める「懇願（した）」が正解です。ハルカ部長：『必死に懇願する！身を低くするのね。あんたも私に「一生僕の側にいてください！」って、男らしく懇願しにきなさい！』",
          "en": "Since it represents earnestly begging, 'pleading/begging' (kongan) is correct. Haruka: 'Earnestly pleading! Bowing low, I see. You must also come to plead to me manly: \"Please stay by my side for life!\"!'"
        }
      },
      {
        "question": "彼の熱意に溢れる_______に心を打たれ、頑固だった地主も土地の売却に応じました。",
        "choices": ["懇願", "計画", "準備", "説明"],
        "answers": ["懇願"],
        "explanation": {
          "ja": "熱烈な願い「懇願」が適切です。ハルカ部長：『熱意ある懇願！素晴らしいわ！じゃあ、私の「今週末のデート、絶対に来てね」っていう可愛い懇願（愛のわがまま）にも、笑顔で応えなさい！』",
          "en": "'Pleading/entreaty' (kongan) representing passionate pleading is appropriate. Haruka: 'Pleading with enthusiasm! Splendid! Then, respond to my cute pleading (love's selfishness) of \"You must come to this weekend's date, okay\" with a smile too!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "自立": {
    "word": "自立",
    "reading": "じりつ (jiritsu)",
    "meaning": "independence; self-reliance; standing on one's own feet",
    "level": "N3",
    "nuance": "Refers to independence, self-reliance, or standing on one's own feet financially or mentally. Often used as 精神的自立 (mental independence) or 自立する. ⚠️ Haruka's Voice Column: 'Independence! Self-reliance! Standing on your own feet is important, but...っ, but don't think you can ever become independent from ME! You are permanently bound to my love!' / 【ハルカ部長のワンポイント指導】『自立しなさい！社会人として自立するのは当然よ！…でもね、私の「お世話（愛）」からの自立なんかは絶対に許さないから！一生私の隣で甘やかされなさい！』",
    "exampleJa": "親元を離れて一人暮らしを始めることは、若者が精神的に_______するための大きな一歩です。",
    "exampleEn": "Leaving parents and starting to live alone is a big step for young people to become mentally independent.",
    "demoQuestions": [
      {
        "question": "彼女は経済的な_______を果たすため、昼夜を問わず必死に働き、資格を取得しました。",
        "choices": ["自立", "心配", "予定", "解決"],
        "answers": ["自立"],
        "explanation": {
          "ja": "他人に頼らず独り立ちする「自立」が正解です。ハルカ部長：『経済的自立！素晴らしいわ！じゃあ、あんたが私の「生涯の夫」として私を養うための自立心も、今から激しく育てなさい！』",
          "en": "Since it represents standing on one's own feet without relying on others, 'independence/self-reliance' (jiritsu) is correct. Haruka: 'Economic independence! Splendid! Then, foster intensely the independent mind to feed me as my \"lifelong husband\" from now on too!'"
        }
      },
      {
        "question": "子供たちの_______心を育てるためには、親が過保護に何でも先回りして助けるのを避けるべきです。",
        "choices": ["自立", "計画", "準備", "説明"],
        "answers": ["自立"],
        "explanation": {
          "ja": "独り立ちしようとする心「自立（心）」が適切です。ハルカ部長：『自立心を育てる！そうよ！でもね、私のあんたに対する「愛の過保護（甘やかし）」は、例外として全身で受け入れなさい！』",
          "en": "'Independence/self-reliance' (jiritsu) heart tending to stand on one's own is correct. Haruka: 'Fostering independence! Exactly! But indeed, receive my \"overprotection of love (spoiling)\" toward you with your whole body as an exception!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "孤立": {
    "word": "孤立",
    "reading": "こりつ (koritsu)",
    "meaning": "isolation; helplessness; being stranded; friendless",
    "level": "N3",
    "nuance": "Refers to isolation, helplessness, being stranded physically, or feeling friendless/isolated in a group. Often used with する as a verb (孤立する). ⚠️ Haruka's Voice Column: 'Stranded? Isolated?! I will NEVER let you be isolated or helpless! If the whole world turns against you, I will stand right next to you and fight! You are never alone!' / 【ハルカ部長のワンポイント指導】『こ、孤立？！あんたを職場でも人生でも絶対に孤立（一人ぼっち）になんかさせないわよ！もし世界中が敵になっても、私はあんたの味方で隣にいてあげるから、安心しなさい！』",
    "exampleJa": "豪雪によって道路が完全に寸断され、山間部の集落は一瞬にして_______状態となりました。",
    "exampleEn": "Due to the heavy snow, roads were completely severed, and the village in the mountainous area instantly fell into a state of isolation.",
    "demoQuestions": [
      {
        "question": "傲慢な態度を取り続けたせいで、彼は職場の中で完全に_______してしまいました。",
        "choices": ["孤立", "予定", "結果", "関係"],
        "answers": ["孤立"],
        "explanation": {
          "ja": "周囲から切り離されて一人になる「孤立（して）」が正解です。ハルカ部長：『職場の孤立！自業自得ね！でもね、あんたが私の隣という「特等席」に孤立（私だけを独占）するのは、大いに推奨するわ！』",
          "en": "Since it represents being severed from surroundings and becoming alone, 'isolation' (koritsu) is correct. Haruka: 'Isolation in the workplace! Serves him right! But you being isolated (monopolizing me) in the \"special seat\" next to me is highly recommended!'"
        }
      },
      {
        "question": "国際的な協調を無視し、自分勝手な政策を押し通す国は、国際社会で_______を深めることになります。",
        "choices": ["孤立", "計画", "準備", "説明"],
        "answers": ["孤立"],
        "explanation": {
          "ja": "味方がなく一人ぼっちになる「孤立（を深める）」が入ります。ハルカ部長：『国際的な孤立！当然ね！でもね、私の「愛の鎖」でがんじがらめになって、他人の誘惑から孤立（防御）されなさい！』",
          "en": "'Isolation' (koritsu) indicating having no allies and being stranded is appropriate. Haruka: 'International isolation! Naturally! But indeed, be bound tightly with my \"chains of love\" and be isolated (protected) from others' temptations!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "連帯": {
    "word": "連帯",
    "reading": "れんたい (rentai)",
    "meaning": "solidarity; joint responsibility; bond; cooperation",
    "level": "N3",
    "nuance": "Refers to solidarity, joint responsibility, a strong cooperative bond, or mutual cooperation among members. Often used as 連帯感 (feeling of solidarity) or 連帯責任 (joint responsibility). ⚠️ Haruka's Voice Column: 'Joint responsibility?! Yes! Our lives and hearts are bound by the ultimate joint responsibility of love! If you fail, I fail! If you're happy, I'm happy! Squeeze my hand!' / 【ハルカ部長のワンポイント指導】『連帯よ！私たちの人生と運命は、すでに完璧に「連帯（運命共同体）」してるんだからね！あんたの幸せは私の幸せ、私の寂しさはあんたの責任よ！わかった？！』",
    "exampleJa": "未曾有の大災害に直面し、被災地の人々を支援するための_______の輪が全国に広がりました。",
    "exampleEn": "Facing the unprecedented major disaster, a circle of solidarity to support the people in the disaster area spread nationwide.",
    "demoQuestions": [
      {
        "question": "チーム全員が一丸となって課題をクリアすることで、メンバー間の強固な_______感が生まれました。",
        "choices": ["連帯", "心配", "予定", "解決"],
        "answers": ["連帯"],
        "explanation": {
          "ja": "仲間としての強い結びつき「連帯（感）」が正解です。ハルカ部長：『強固な連帯感！素晴らしいわ！じゃあ、あんたと私の「生涯ラブラブ連帯感」も、毎日のハグで強力にアップデートしなさい！』",
          "en": "Since it represents a strong bond as allies, 'solidarity' (rentai) is correct. Haruka: 'Strong feeling of solidarity! Splendid! Then, update our \"lifelong love-love solidarity\" powerfully with daily hugs too!'"
        }
      },
      {
        "question": "一人の部下の上限違反のミスについて、部門長以下全員が_______責任を取ることになりました。",
        "choices": ["連帯", "計画", "準備", "説明"],
        "answers": ["連帯"],
        "explanation": {
          "ja": "共同で責任を負う「連帯（責任）」が入ります。ハルカ部長：『連帯責任ね！厳しいけど当然よ！じゃあ、あんたが他の女に見とれた罪も、私と一緒に反省（お仕置きハグ）する連帯責任よ！』",
          "en": "'Joint/solidary' (rentai) responsibility sharing accountability together is appropriate. Haruka: 'Joint responsibility! Harsh but natural! Then, that crime of yours staring at other girls is also a joint responsibility to reflect (punishment hug) with me!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "団結": {
    "word": "団結",
    "reading": "だんけつ (danketsu)",
    "meaning": "unity; union; combination; joining forces; banding together",
    "level": "N3",
    "nuance": "Refers to unity, joining forces, banding together, or combining strength as a group to achieve a common goal or face a crisis. Often used as 団結する (to band together) or 団結力. ⚠️ Haruka's Voice Column: 'Unity! Joining forces! You and me banding together makes us the most invincible force in the universe! Absolutely nothing can break our sweet union!' / 【ハルカ部長のワンポイント指導】『団結よ！あんたの力と私の美貌・知性が団結すれば、この世界に成し遂げられないことなんて何もないわ！最強の二人になろうって言ってるのよ、バカ！』",
    "exampleJa": "強大な敵に立ち向かうため、バラバラだった各勢力が一致_______して立ち上がりました。",
    "exampleEn": "In order to face the powerful enemy, the scattered forces unified and stood up together.",
    "demoQuestions": [
      {
        "question": "この困難なプロジェクトを成功させるためには、メンバー全員の固い_______が必要です。",
        "choices": ["団結", "予定", "結果", "関係"],
        "answers": ["団結"],
        "explanation": {
          "ja": "力を一つに合わせる強い結びつき「団結」が正解です。ハルカ部長：『固い団結！そうよ！あんたと私の「愛の固い団結」は、全宇宙のどのブラックホールよりも強力に結ばれてるんだからね！』",
          "en": "Since it represents combining strength as one, 'unity/union' (danketsu) is correct. Haruka: 'Firm unity! Exactly! Our \"firm unity of love\" is tied more powerfully than any black hole in the entire universe!' "
        }
      },
      {
        "question": "チームの_______力を高めるために、毎週末に社内親睦会を催すことが決定しました。",
        "choices": ["団結", "計画", "準備", "説明"],
        "answers": ["団結"],
        "explanation": {
          "ja": "まとまり団結する力「団結（力）」が適切です。ハルカ部長：『団結力を高める！素晴らしいわ！じゃあ、私たちの夫婦の団結力を高めるための「甘いお家デート」も、毎週末必ず開催しなさい！』",
          "en": "'Unity/union' (danketsu) indicating binding force is appropriate. Haruka: 'Elevating unity! Splendid! Then, strictly host a \"sweet home date\" every single weekend to elevate our couple's unity too!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "協調": {
    "word": "協調",
    "reading": "きょうちょう (kyōchō)",
    "meaning": "cooperation; conciliation; harmony; coordination",
    "level": "N3",
    "nuance": "Refers to cooperation, coordination, conciliation, or working in harmony with others to achieve mutual goals (often written as 協調性). Often used as 協調する (to cooperate). ⚠️ Haruka's Voice Column: 'Cooperation! Harmony! You need to show absolute coordination with my weekend date plans! Helping each other and loving each other is the ultimate harmony!' / 【ハルカ部長のワンポイント指導】『協調よ！チームの協調性が最も重要よ！だからあんたも、私の「今週末は映画館に行きましょう」っていう提案に対して、最高の協調性（大賛成）を示しなさい！』",
    "exampleJa": "個人の主張を押し通すだけでなく、周囲と_______して進める姿勢が社会人には求められます。",
    "exampleEn": "Not just pushing one's individual claims, but an attitude of cooperating and advancing with surroundings is required for society members.",
    "demoQuestions": [
      {
        "question": "彼は優秀な技術者ですが、やや_______性に欠ける点があり、チーム作業で衝突することがあります。",
        "choices": ["協調", "心配", "予定", "解決"],
        "answers": ["協調"],
        "explanation": {
          "ja": "周囲と協力してうまくやれる性質「協調（性）」が正解です。ハルカ部長：『協調性に欠ける！ダメよ！あんたは私に対してだけは、100億%の協調性（愛のシンクロ）を発揮し続けなさい！』",
          "en": "Since it represents the trait of cooperating with others, 'cooperation/harmony' (kyōchō) is correct. Haruka: 'Lacking cooperativeness! Bad! Strictly toward me, you must keep displaying 10 billion percent of cooperativeness (synced love)!'"
        }
      },
      {
        "question": "急激な為替の変動を抑えるため、先進各国の中央銀行が_______して市場介入を行いました。",
        "choices": ["協調", "計画", "準備", "説明"],
        "answers": ["協調"],
        "explanation": {
          "ja": "歩調を合わせて協力する「協調（して）」が適切です。ハルカ部長：『協調介入ね！大人の判断よ！じゃあ、私たちの「ラブラブ結婚生活」の維持に向けても、毎日熱く協調して支え合いましょう！』",
          "en": "'Cooperation/concert' (kyōchō) representing cooperating in step is appropriate. Haruka: 'Cooperative intervention! Adult judgment! Then, toward maintaining our \"lovey-dovey married life\", let's cooperatively support each other passionately every day!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "調和": {
    "word": "調和",
    "reading": "ちょうわ (chōwa)",
    "meaning": "harmony; balance; accord; blending in; agreement",
    "level": "N3",
    "nuance": "Refers to harmony, balance, accord, or blending in beautifully with surroundings (colors, environment, opinions, or human relations). Often used as 調和が取れている (be well-balanced/harmonious) or 調和する (to harmonize). ⚠️ Haruka's Voice Column: 'Harmony! Balance! The blend between your clumsy, hardworking self and my beautiful, perfect self is the most supreme harmony in the universe! We are a perfect match!' / 【ハルカ部長のワンポイント指導】『調和よ！あんたの不器用で一生懸命なところと、私の完璧で美しいところが合わさるの。これが全宇宙で最も至高の「調和（ベストカップル）」なのよ！完璧なペアなんだから、胸を張りなさい！』",
    "exampleJa": "新しいオフィスビルは、周囲の自然な景観と見事に_______するように設計されています。",
    "exampleEn": "The new office building is designed to beautifully harmonize with the surrounding natural landscape.",
    "demoQuestions": [
      {
        "question": "色彩の_______が取れた美しい絵画は、見る人の心を深く和ませてくれます。",
        "choices": ["調和", "予定", "結果", "関係"],
        "answers": ["調和"],
        "explanation": {
          "ja": "バランスよくまとまった状態「調和（が取れた）」が正解です。ハルカ部長：『色彩の調和ね！ロマンチックだわ！じゃあ、あんたと私の「夫婦としての精神の調和」も、これ以上ないほど美しく保ち続けなさい！』",
          "en": "Since it represents a well-balanced, unified state, 'harmony/balance' (chōwa) is correct. Haruka: 'Color harmony! Romantic! Then, maintain our \"harmony of spirit as a couple\" so beautifully that nothing else can top it!'"
        }
      },
      {
        "question": "近代的な建物が古い街並みに美しく_______している様子は、観光客を引きつける大きな魅力です。",
        "choices": ["調和", "計画", "準備", "説明"],
        "answers": ["調和"],
        "explanation": {
          "ja": "美しく溶け込む「調和（している）」が適切です。ハルカ部長：『街並みへの調和！素敵ね！あんたが私の部屋の家具に美しく調和（同居）する日も、もう間も近くなんだから、心の準備をしておきなさい！』",
          "en": "'Harmonize/blend' (chōwa) indicating blending in beautifully is appropriate. Haruka: 'Harmonizing with the streetscape! Lovely! The day you beautifully harmonize (cohabit) with my room's furniture is indeed coming close, so prepare your heart!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "強欲": {
    "word": "強欲",
    "reading": "ごうよく (gōyoku)",
    "meaning": "greedy; avaricious; covetous; insatiable desire",
    "level": "N3",
    "nuance": "Refers to being extremely greedy, avaricious, covetous, or having an insatiable desire for money, status, or love. Often used as 強欲な (greedy). ⚠️ Haruka's Voice Column: 'Greedy? Insatiable? Yes, my desire to monopolize 100% of your time, attention, and love is indeed extremely greedy! And I will never compromise! Bear it!' / 【ハルカ部長のワンポイント指導】『ごう、強欲よ！あんたの毎日の時間、視線、愛情のすべてを100%独占したいっていう私のこの欲求はね、とてつもなく強欲なのよ！そして絶対に妥協しないから、覚悟して私に尽くしなさい！』",
    "exampleJa": "金銭に対する_______な追求のせいで、彼は長年の信頼関係をすべて失ってしまいました。",
    "exampleEn": "Due to his greedy pursuit of money, he lost all of his long-standing relationships of trust.",
    "demoQuestions": [
      {
        "question": "どれだけ富を手に入れても満足できない_______な社長の姿勢に、従業員たちは愛想を尽かしました。",
        "choices": ["強欲", "心配", "予定", "解決"],
        "answers": ["強欲"],
        "explanation": {
          "ja": "欲張りで満足しない「強欲（な）」が正解です。ハルカ部長：『強欲な姿勢！醜いわね！富より愛よ！でも、私があんたの愛を強欲に貪り求めるのは、愛の証明なんだから喜んで差し出しなさい！』",
          "en": "Since it represents being greedy and never satisfied, 'greedy/avaricious' (gōyoku-na) is correct. Haruka: 'Greedy stance! Ugly! Love over wealth! But me greedily seeking your love is proof of love, so happily offer it!'"
        }
      },
      {
        "question": "彼のその行動は、権力に対するあくなき_______さから出たものでした。",
        "choices": ["強欲", "計画", "準備", "説明"],
        "answers": ["強欲"],
        "explanation": {
          "ja": "飽くなき強欲さ「強欲（さ）」が適切です。ハルカ部長：『権力への強欲さね。でも、あんたが「ハルカ部長を世界一幸せにするぞ！」っていう強欲な熱意を持つなら、私は全力で応援してあげるわ！』",
          "en": "'Greed/avarice' (gōyoku) indicating insatiable greed is appropriate. Haruka: 'Greed for power. But if you hold that greedy enthusiasm of \"I will make manager Haruka the happiest in the world!\", I shall support you with all my might!'"
        }
      }
    ],
    "color": "#e74c3c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 32 (12 WORDS - SESSION 16 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P32)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 16 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
