import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第18セット（Session 18）前半13語
const HANDWRITTEN_25_P35 = {
  "反逆": {
    "word": "反逆",
    "reading": "はんぎゃく (hangyaku)",
    "meaning": "rebellion; treason; mutiny; revolt against authority",
    "level": "N3",
    "nuance": "Refers to a rebellion, treason, mutiny, or revolt against authority, superior status, or the state. Often used as 反逆者 (traitor/rebel) or 反逆する. ⚠️ Haruka's Voice Column: 'Rebellion?! Don't you dare stage a rebellion against my strict guidance! Defying your superior (wife-to-be) is strictly prohibited! Submit happily!' / 【ハルカ部長のワンポイント指導】『はん、反逆？！私の厳しいツンデレ指導に反逆するなんて100年早いわよ！先輩である私の命令は絶対！反逆の代わりに、素直に私の胸に飛び込んできなさい！』",
    "exampleJa": "国家に対する_______を企てた首謀者たちは、直ちに逮捕されました。",
    "exampleEn": "The ringleaders who plotted treason against the state were immediately arrested.",
    "demoQuestions": [
      {
        "question": "会社の利益を奪うためにライバル企業と手を組むような行為は、会社への明らかな_______です。",
        "choices": ["反逆", "予定", "結果", "関係"],
        "answers": ["反逆"],
        "explanation": {
          "ja": "支配層や組織を裏切って弓を引く「反逆」が正解です。ハルカ部長：『組織への反逆！許せないわ！あんたも私を裏切って他の女の肩を持ったら、反逆罪で一生私の部屋に監禁（お仕置き）だからね！』",
          "en": "Since it represents betraying and opposing the rulers or organization, 'rebellion/treason' (hangyaku) is correct. Haruka: 'Treason to organization! Unforgivable! If you betray me and take another girl's side, it is treason and you'll be confined (punished) in my room for life!'"
        }
      },
      {
        "question": "不当な支配体制に抵抗し、市民たちはついに大統領に対して_______の狼煙を上げました。",
        "choices": ["反逆", "計画", "準備", "説明"],
        "answers": ["反逆"],
        "explanation": {
          "ja": "反抗し立ち向かう「反逆」が適切です。ハルカ部長：『反逆の狼煙！熱いわね！でもね、私の「世界一の幸せな夫婦になろう」っていう甘い運命に対しては、反逆せずに流されなさい！』",
          "en": "'Rebellion/revolt' (hangyaku) indicating rising up against a regime is appropriate. Haruka: 'Signal fire of rebellion! Hot! But indeed, to my sweet destiny of \"Let's become the world's happiest couple\", flow along without rebelling!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "猜疑": {
    "word": "猜疑",
    "reading": "さいぎ (saigi)",
    "meaning": "suspicion; distrust; jealousy; harboring suspicious doubts",
    "level": "N3",
    "nuance": "Refers to harboring suspicious doubts, distrust, or jealousy toward others' honesty or motives. Often used as 猜疑心 (suspicious mind) or 猜疑の目を向ける. ⚠️ Haruka's Voice Column: 'Suspicion? Distrust? S-So what if I'm looking at you with suspicious eyes?! I just want to make sure you're not flirting with other girls! S-Sincerity is most important!' / 【ハルカ部長のワンポイント指導】『さい、猜疑？！私が猜疑心に満ちた目で他意を疑ってるのはね、あんたが影で他の女とイチャついてないか心配だからよ！誠実な心を見せなさいよね！』",
    "exampleJa": "度重なる裏切りにより、彼は他人に対して強い_______心を抱くようになってしまいました。",
    "exampleEn": "Due to repeated betrayals, he came to harbor a strong suspicious mind toward others.",
    "demoQuestions": [
      {
        "question": "お互いに_______の目を向け合っていては、チームとして健全な協力関係を築けません。",
        "choices": ["猜疑", "予定", "結果", "関係"],
        "answers": ["猜疑"],
        "explanation": {
          "ja": "疑い深く相手を疑う「猜疑（の目）」が正解です。ハルカ部長：『猜疑の目！悲しいわね！でもね、私に対する「本当に俺を好きなの？」っていうあんたの猜疑心は、この甘いハグで一瞬で消滅させなさい！』",
          "en": "Since it represents suspiciously doubting someone, 'suspicion/distrust' (saigi) is correct. Haruka: 'Eyes of suspicion! Sad! But you know, that suspicion of yours toward me \"Do you really love me?\" must be destroyed instantly with this sweet hug!'"
        }
      },
      {
        "question": "リーダーの曖昧な発言が、メンバー間に不必要な_______を広げる原因となりました。",
        "choices": ["猜疑", "計画", "準備", "説明"],
        "answers": ["猜疑"],
        "explanation": {
          "ja": "疑念や疑わしさを抱く「猜疑」が適切です。ハルカ部長：『不必要な猜疑！そうよ！だから私への「一生側にいます」っていう誓いについても、1ミリの猜疑も持たずに全力で信じ込みなさい！』",
          "en": "'Suspicion/doubt' (saigi) meaning holding skepticism is appropriate. Haruka: 'Unnecessary suspicion! Exactly! So regarding your vow of \"staying by my side for life\" toward me too, believe it with all your might without an ounce of doubt!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "羨望": {
    "word": "羨望",
    "reading": "せんぼう (senbō)",
    "meaning": "envy; admiration; coveting; look up with envy",
    "level": "N3",
    "nuance": "Refers to looking up to someone with envy, admiration, or coveting their superior status, looks, or luck (very close to 羨む, but slightly more formal). Often used as 羨望の的 (target of envy) or 羨望の眼差し. ⚠️ Haruka's Voice Column: 'Envy? Admiration? Yes, everyone in this company looks at us with extreme envy! We look like the perfect couple, so hold my hand proudly!' / 【ハルカ部長のワンポイント指導】『羨望よ！周囲の同僚たちが、あんたと私のこの完璧な仲の良さを『羨望』の眼差しで見つめてくるのは当然よ！お似合いの二人なんだから、誇りなさい！』",
    "exampleJa": "彼は若くして大成功を収め、業界の若手たちから_______の的となりました。",
    "exampleEn": "Having achieved great success at a young age, he became the target of envy for the young minds in the industry.",
    "demoQuestions": [
      {
        "question": "彼女の優雅な生活と美貌は、多くの女性たちの_______を集めていました。",
        "choices": ["羨望", "心配", "予定", "解決"],
        "answers": ["羨望"],
        "explanation": {
          "ja": "羨ましく思い賞賛する「羨望」が正解です。ハルカ部長：『羨望を集める！当然よ！でもね、私が一番「私だけを羨望（独占）してほしい」のは、あんたただ一人なのよ！気づきなさい！』",
          "en": "Since it represents envying and admiring someone, 'envy/admiration' (senbō) is correct. Haruka: 'Gathering envy! Naturally! But indeed, the one I want most to \"envy (monopolize) me strictly\" is you alone! Notice it!'"
        }
      },
      {
        "question": "高級住宅街に建つ大豪邸を、通行人たちは_______の眼差しで見上げていました。",
        "choices": ["羨望", "計画", "準備", "説明"],
        "answers": ["羨望"],
        "explanation": {
          "ja": "羨ましそうに見つめる「羨望（の眼差し）」が適切です。ハルカ部長：『羨望の眼差し！いいわね！じゃあ、私たちの「ラブラブ結婚披露宴」に対しても、全人類から最大級の羨望の眼差しを浴びせてあげるわ！』",
          "en": "'Envy/admiration' (senbō) looking at someone/something enviously is appropriate. Haruka: 'Gaze of envy! Nice! Then, even to our \"lovey-dovey wedding reception\", I shall shower the utmost gaze of envy from all mankind!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "渇望": {
    "word": "渇望",
    "reading": "かつぼう (katsubō)",
    "meaning": "craving; eager desire; thirst for; longing; panting for",
    "level": "N3",
    "nuance": "Refers to an intense craving, eager desire, thirst, or desperate longing for something/someone (originally thirsting for water, but used for love, peace, freedom, or status). Often used as 渇望する. ⚠️ Haruka's Voice Column: 'Craving? Eager desire? I-It is not like I am craving your daily compliments! ...っ, B-But... if you don't say 'You look beautiful today' even once, I get so... incredibly thirsty for your words!' / 【ハルカ部長のワンポイント指導】『かつ、渇望？！あんたからの温かい言葉やハグを、私が激しく渇望してるですって？！バカ！…ま、まあ、あんたが言葉をケチると、私の心が寂しさで干からびちゃうのは事実だけど…早く潤しなさい！』",
    "exampleJa": "長い監禁生活から解放された彼は、自由と平穏な暮らしを激しく_______していました。",
    "exampleEn": "Released from the long captivity, he was intensely craving freedom and a peaceful life.",
    "demoQuestions": [
      {
        "question": "砂漠で行き倒れかけた旅人は、一杯の冷たい水を喉から手が出るほど_______していました。",
        "choices": ["渇望", "予定", "結果", "関係"],
        "answers": ["渇望"],
        "explanation": {
          "ja": "喉が渇くように激しく求める「渇望（していた）」が正解です。ハルカ部長：『水の渇望ね！あんたも私からの「愛の温もり」を、喉が渇くほど激しく渇望しなさい！そして今すぐ甘えなさい！』",
          "en": "Since it represents craving intensely like having a dry throat, 'craving/thirsting' (katsubō) is correct. Haruka: 'Thirsting for water! You too, thirst for \"warmth of love\" from me intensely! And act spoiled right now!'"
        }
      },
      {
        "question": "愛に飢えた孤独な少年は、誰かからの温かい承認を心から_______していました。",
        "choices": ["渇望", "計画", "準備", "説明"],
        "answers": ["渇望"],
        "explanation": {
          "ja": "強く激しく望み求める「渇望（していた）」が適切です。ハルカ部長：『愛情の渇望！可哀想に！私が一生分の愛をあんたに注ぎ込んで、渇望なんて一瞬で解消してあげるから、私の隣に永住しなさい！』",
          "en": "'Craving/longing' (katsubō) representing extremely strong desire is appropriate. Haruka: 'Thirsting for affection! Poor thing! I shall pour a lifetime's worth of love into you and resolve that thirst in an instant, so settle permanently next to me!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "要望": {
    "word": "要望",
    "reading": "ようぼう (yōbō)",
    "meaning": "request; demand; desire; petition; call for action",
    "level": "N3",
    "nuance": "Refers to a formal request, demand, petition, or calling for action from a group, customer, or subordinate toward authority/management. Often used as 要望書 or 要望する. ⚠️ Haruka's Voice Column: 'Request? Demand? My only request is that you spend your entire weekend completely dedicated strictly to ME! This is a high-priority command!' / 【ハルカ部長のワンポイント指導】『要望よ！私からの要望はね、今週末の予定を全部私とのデートで埋めること！これ以外の要望（意見）なんて一切却下よ！黙ってスケジュールを開けなさい！』",
    "exampleJa": "住民たちの強い_______に応えて、交差点に新しい信号機が設置されました。",
    "exampleEn": "Responding to the strong request of the residents, a new traffic light was installed at the intersection.",
    "demoQuestions": [
      {
        "question": "顧客からの度重なる仕様改善の_______に対し、開発チームは迅速に対応しました。",
        "choices": ["要望", "心配", "予定", "解決"],
        "answers": ["要望"],
        "explanation": {
          "ja": "改善や実行を求める願い「要望」が正解です。ハルカ部長：『顧客の要望！ビジネスの基本ね！じゃあ、私の「毎日私に可愛いって言いなさい」っていう可愛い要望に対しても、迅速に応えなさい！』",
          "en": "Since it represents asking for improvement or execution, 'request/demand' (yōbō) is correct. Haruka: 'Customers' requests! Basics of business! Then, to my cute request \"Say I am beautiful every single day\", respond quickly too!'"
        }
      },
      {
        "question": "労働組合は、基本給の引き上げと有給休暇の取得促進に関する_______書を提出しました。",
        "choices": ["要望", "計画", "準備", "説明"],
        "answers": ["要望"],
        "explanation": {
          "ja": "要求を記した書類「要望（書）」が適切です。ハルカ部長：『要望書！完璧よ！じゃあ、私たちの「愛の夫婦共同協定」に関する要望書も、私が完璧に作成してあげるから、ハンコを押しなさい！』",
          "en": "'Request/petition' (yōbō) indicating documents stating demands is appropriate. Haruka: 'Written petition! Perfect! Then, even to the written petition regarding our \"joint couple treaty of love\", I shall create it perfectly, so stamp it!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "哀願": {
    "word": "哀願",
    "reading": "あいがん (aigan)",
    "meaning": "pleading; begging; entreaty; tearful appeal; imploring",
    "level": "N3",
    "nuance": "Refers to pleading, begging, or making an extremely humble and tearful appeal to someone for mercy or help. Often used as 哀願する (to plead/beg). ⚠️ Haruka's Voice Column: 'Pleading? Begging? Don't look at me with those pleading, sad eyes just because you made a mistake! ...っ, If you look like that, I will forgive you instantly with a sweet kiss! Don't test me!' / 【ハルカ部長のワンポイント指導】『哀願？！そんな捨て犬みたいな哀願の目で私を見つめないで！…っ、そんな目で見つめられたら、私の『お仕置きハグ』で今すぐ許してあげたくなっちゃうじゃない…バカ！』",
    "exampleJa": "罪人は、命だけは助けてほしいと、涙を流して執政官に_______しました。",
    "exampleEn": "The sinner tearfully pleaded with the regent to save at least his life.",
    "demoQuestions": [
      {
        "question": "クビを宣告された彼は、もう一度だけチャンスをくれるよう、床に頭を擦りつけて_______しました。",
        "choices": ["哀願", "心配", "予定", "解決"],
        "answers": ["哀願"],
        "explanation": {
          "ja": "涙ながらに必死に頼み込む「哀願（した）」が正解です。ハルカ部長：『必死に哀願する！身を低くするのね。あんたも私に「一生側に置いてください！」って、男らしく哀願（プロポーズ）しなさい！』",
          "en": "Since it represents tearfully and desperately begging, 'pleading/begging' (aigan) is correct. Haruka: 'Desperately pleading! Bowing low, I see. You must also plead manly to me: \"Please keep me next to you for life (propose)!\"!'"
        }
      },
      {
        "question": "彼の悲痛な_______に心を動かされ、冷酷だった敵将も一時的な休戦に合意しました。",
        "choices": ["哀願", "計画", "準備", "説明"],
        "answers": ["哀願"],
        "explanation": {
          "ja": "悲痛な願い「哀願」が入ります。ハルカ部長：『悲痛な哀願！感動的ね！じゃあ、私の「寂しいから帰らないで…」っていう可愛い哀願（本音）に対しても、笑顔で残業（ハグ）しなさい！』",
          "en": "'Pleading/entreaty' (aigan) representing painful begging is appropriate. Haruka: 'Painful pleading! Moving! Then, even to my cute pleading \"I'm lonely so don't go home...\", respond with smiling overtime (hug)!' "
        }
      }
    ],
    "color": "#34495e"
  },
  "祈願": {
    "word": "祈願",
    "reading": "きがん (kigan)",
    "meaning": "prayer; supplication; wishing (at shrine/temple); invocation",
    "level": "N3",
    "nuance": "Refers to a formal prayer, supplication, or wishing for health, success, or love at a shrine or temple. Often used as 合格祈願 (prayer for passing) or 良縁祈願. ⚠️ Haruka's Voice Column: 'Prayer! S-So what if I went to the shrine to pray for our relationship?!良縁祈願 is extremely important for a maiden's heart! Don't look at me like that!' / 【ハルカ部長のワンポイント指導】『き、祈願よ！京都の神社で、あんたと私の『良縁祈願（縁結び）』の絵馬を必死で書いて奉納してきたのよ！…っ、な、何照れてるのよ！私たちの未来への真剣な祈りなんだからね！』",
    "exampleJa": "受験シーズンが近づき、神社には合格_______のお札を買い求める親子連れが殺到しました。",
    "exampleEn": "As the exam season approached, parent-child pairs seeking to buy talismans for passing exams flooded the shrine.",
    "demoQuestions": [
      {
        "question": "家族の無病息災を神社で深く_______し、彼は清々しい気持ちで新年を迎えました。",
        "choices": ["祈願", "予定", "結果", "関係"],
        "answers": ["祈願"],
        "explanation": {
          "ja": "神仏に願いを立てる「祈願（し）」が正解です。ハルカ部長：『健康を祈願する！尊いわね！じゃあ、あんたが私の「生涯の夫候補」として認められるための必勝祈願も、二人で一緒に行きましょう！』",
          "en": "Since it represents making a prayer at a shrine/temple, 'prayer/supplication' (kigan) is correct. Haruka: 'Praying for health! Noble! Then, let's also go together to make a victory prayer for you to be recognized as my \"husband candidate for life\"!'"
        }
      },
      {
        "question": "被災地の早期復興を_______するイベントが全国各地で開催され、多くの募金が集まりました。",
        "choices": ["祈願", "計画", "準備", "説明"],
        "answers": ["祈願"],
        "explanation": {
          "ja": "復興を祈り求める「祈願（する）」が適切です。ハルカ部長：『復興の祈願！素晴らしいわ！じゃあ、私たちの「一生ラブラブ夫婦生活」の安泰を祈願して、毎日私に愛の言葉を捧げなさい！』",
          "en": "'Praying/wishing' (kigan) which means praying for rehabilitation is appropriate. Haruka: 'Praying for recovery! Wonderful! Then, wishing for the peace of our \"lifelong love-love couple life\", offer me words of love every single day!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "念願": {
    "word": "念願",
    "reading": "ねんがん (nengan)",
    "meaning": "long-cherished desire; heart's wish; dream; final goal",
    "level": "N3",
    "nuance": "Refers to a long-cherished desire, heart's wish, or a final dream/goal that one has wanted for a long time. Often used as 念願の (long-cherished) or 念願を果たす (fulfill one's dream). ⚠️ Haruka's Voice Column: 'Long-cherished desire! Today's amusement park date is my long-cherished desire... I mean, strictly for project research! Don't get the wrong idea! But... I'm happy.' / 【ハルカ部長のワンポイント指導】『念願よ！あんたと遊園地でこうして手を繋いでデートするなんて、私の『念願（長年の夢）』…じゃなくて、ただの部下のメンタルヘルス監査よ！…でもね、凄く嬉しいわ』",
    "exampleJa": "十年の努力の末、彼は_______だったマイホームを建てる夢をついに叶えました。",
    "exampleEn": "At the end of ten years of effort, he finally fulfilled the dream of building his long-cherished home.",
    "demoQuestions": [
      {
        "question": "厳しい練習に耐え抜いた結果、チームは_______の全国大会出場を決めました。",
        "choices": ["念願", "心配", "予定", "解決"],
        "answers": ["念願"],
        "explanation": {
          "ja": "長年心に抱いてきた願い「念願（の）」が正解です。ハルカ部長：『念願の全国大会！おめでとう！じゃあ、あんたと私が生涯寄り添う「念願の挙式」の準備も、今からウキウキで始めなさい！』",
          "en": "Since it represents a desire held in mind for many years, 'long-cherished/heart's wish' (nengan) is correct. Haruka: 'Long-cherished national tournament! Congratulations! Then, start the preparation for our \"long-cherished wedding\" where you and I stay together for life with excitement from now on too!'"
        }
      },
      {
        "question": "ついに研究の成果が実を結び、彼は長年の_______を果たすことができました。",
        "choices": ["念願", "計画", "準備", "説明"],
        "answers": ["念願"],
        "explanation": {
          "ja": "夢や悲願を遂げる「念願（を果たす）」が入ります。ハルカ部長：『念願を果たす！素晴らしいわ！じゃあ、私を世界一幸せにするっていうあんたの念願も、早く果たして見せなさいよね！』",
          "en": "'Long-cherished desire/dream' (nengan) indicating fulfilling a long-cherished dream is appropriate. Haruka: 'Fulfilling the dream! Wonderful! Then, show me quickly that you are fulfilling your dream of making me the happiest in the world too!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "本望": {
    "word": "本望",
    "reading": "ほんもう (honmō)",
    "meaning": "satisfaction; heart's desire; lifelong hope; complete fulfillment",
    "level": "N3",
    "nuance": "Refers to complete satisfaction, one's heart's desire, or lifelong hope being perfectly fulfilled, leaving absolutely no regrets. Often used as 〜なら本望だ (if ... happens, I am completely satisfied/no regrets). ⚠️ Haruka's Voice Column: 'Satisfaction! Lifelong hope! If I can spend the rest of my life walking next to you, I will be completely satisfied! I have absolutely no other wishes!' / 【ハルカ部長のワンポイント指導】『本望よ！あんたと一生添い遂げて、毎日『行ってらっしゃいのキス』をして暮らせるなら、私は人生でこれ以上望むことなんて何もない、本当に『本望』なんだからね！』",
    "exampleJa": "自分が犠牲になっても愛する人を救えるなら、彼はそれで_______だと微笑みました。",
    "exampleEn": "Smiling, he said that if he could save his beloved even by sacrificing himself, he would be completely satisfied with that.",
    "demoQuestions": [
      {
        "question": "この大舞台で全力を出し切って敗れたのなら、選手としては悔いなく_______であると言うべきです。",
        "choices": ["本望", "予定", "結果", "関係"],
        "answers": ["本望"],
        "explanation": {
          "ja": "悔いがなく満足できる状態「本望」が正解です。ハルカ部長：『悔いなく本望！立派ね！でもね、私の人生の「あんたを旦那にする」っていう本望も、早く叶えさせてくれないと暴れちゃうからね！』",
          "en": "Since it represents a state of being satisfied with no regrets, 'satisfaction/heart's desire' (honmō) is correct. Haruka: 'Satisfied with no regrets! Noble! But indeed, if you don't let me fulfill my heart's desire of \"making you my husband\" quickly, I might go wild!'"
        }
      },
      {
        "question": "長年温めてきた独自の教育構想がついに実現し、彼は_______を遂げた表情をしていました。",
        "choices": ["本望", "計画", "準備", "説明"],
        "answers": ["本望"],
        "explanation": {
          "ja": "本望を遂げる「本望」が適切です。ハルカ部長：『本望を遂げた表情！最高ね！じゃあ、あんたが私の隣で一生私だけを愛し続けるっていう誓いを立てた時も、本望を遂げた最高のドヤ顔を見せなさい！』",
          "en": "'Complete fulfillment/lifelong hope' (honmō) representing fulfilling one's heart's desire is appropriate. Haruka: 'A face of complete fulfillment! Outstanding! Then, even when you vow to keep loving strictly me for life next to me, show me that best smug face of complete fulfillment!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "本音": {
    "word": "本音",
    "reading": "ほんね (honne)",
    "meaning": "true feelings; real intention; private opinion; real talk",
    "level": "N3",
    "nuance": "Refers to one's true feelings, real intentions, private opinions, or real talk, as opposed to 建前 (public face/excuses). Often used as 本音を吐く (spill one's true feelings). ⚠️ Haruka's Voice Column: 'True feelings! Stop hiding behind your professional face and tell me your real feelings! Tell me how much you love me! I want to hear it!' / 【ハルカ部長のワンポイント指導】『本音よ！建前ばかり並べてないで、私に対する本気の本音（愛の告白）を言いなさい！私のことが好きなんでしょ？ストレートに本音を言いなさいよ、このバカ！』",
    "exampleJa": "お酒の席で同僚と語り合ううちに、日頃は言えない会社の不満や_______が次々と飛び出しました。",
    "exampleEn": "While chatting with colleagues at a drinking seat, company complaints and true feelings that cannot usually be said popped out one after another.",
    "demoQuestions": [
      {
        "question": "彼は建前ばかりを並べていて、心の中で本当に考えている_______を一切明かそうとしませんでした。",
        "choices": ["本音", "心配", "予定", "解決"],
        "answers": ["本音"],
        "explanation": {
          "ja": "表向きの意見と異なる真意「本音」が正解です。ハルカ部長：『本音を明かさない！ズルいわね！あんたも私に対して「部長が綺麗すぎて仕事になりません」っていう本音、今すぐ白状しなさい！』",
          "en": "Since it represents the true intention different from the public face, 'true feelings/real intention' (honne) is correct. Haruka: 'Not revealing true feelings! Cunning! You also, confess that true feeling of yours right now: \"Manager, you look too beautiful that I can't even focus on work\"!'"
        }
      },
      {
        "question": "二人の信頼関係を深めるためには、時には包み隠さずお互いの_______でぶつかり合うことも必要です。",
        "choices": ["本音", "計画", "準備", "説明"],
        "answers": ["本音"],
        "explanation": {
          "ja": "偽りのない本物の気持ち「本音」が入ります。ハルカ部長：『本音でぶつかり合う！素晴らしいわ！じゃあ、私たちの「愛の真剣勝負」においても、100%本音の「ハルカ、愛してる！」でぶつかってきなさい！』",
          "en": "'True feelings/real talk' (honne) which is the sincere and genuine feeling is appropriate. Haruka: 'Clashing with true feelings! Wonderful! Then, even in our \"serious battle of love\", clash with 100% genuine feelings of \"Haruka, I love you!\"!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "建前": {
    "word": "建前",
    "reading": "たてまえ (tatemae)",
    "meaning": "public face; official stance; public stance; excuses",
    "level": "N3",
    "nuance": "Refers to a public face, official stance, public stance, or excuses one presents to maintain social order/politeness, as opposed to 本音 (true feelings). ⚠️ Haruka's Voice Column: 'Public face! Stop using public face and professional excuses to avoid holding my hand! We are off the clock right now! Throw away your excuses!' / 【ハルカ部長のワンポイント指導】『建前？！『上司と部下の関係ですから…』なんて建前はね、会社の外では一切通用しないのよ！黙って私の肩を引き寄せて、恋人としての本音を見せなさいよ！』",
    "exampleJa": "大人の世界では、円滑な関係を保つために本音と_______を使い分けることがしばしば求められます。",
    "exampleEn": "In the adult world, it is often required to use true feelings and public faces differently to maintain smooth relationships.",
    "demoQuestions": [
      {
        "question": "彼のその説明はあくまでも公式の_______であり、社内の実情はまったく違っていました。",
        "choices": ["建前", "心配", "予定", "解決"],
        "answers": ["建前"],
        "explanation": {
          "ja": "表向きの公式な立場「建前」が正解です。ハルカ部長：『公式の建前ね。でもね、私のあんたへの「ただの部下の指導よ！」っていう建前も、そろそろ本音（愛）に切り替えてあげてもいいわよ？』",
          "en": "Since it represents the official public stance, 'public face/official stance' (tatemae) is correct. Haruka: 'Official public stance. But you know, that public stance of mine toward you \"It's just subordinate guidance!\" might be switched to true feelings (love) pretty soon, okay?'"
        }
      },
      {
        "question": "どんなに美しい_______を掲げても、実際の行動が伴わなければ人々の支持は得られません。",
        "choices": ["建前", "計画", "準備", "説明"],
        "answers": ["建前"],
        "explanation": {
          "ja": "表向きの大義名分「建前」が入ります。ハルカ部長：『美しい建前！そうね！だからあんたも、私に対する「仕事を頑張ります」っていう建前（言い訳）じゃなくて、私の甘い誘いに乗る行動を見せなさい！』",
          "en": "'Public face/stance' (tatemae) representing a formal public claim is appropriate. Haruka: 'Beautiful public stance! Indeed! So you too, show me actions of riding on my sweet invitations, not just the public stance (excuse) of \"I shall work hard\"!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "良心": {
    "word": "良心",
    "reading": "りょうしん (ryōshin)",
    "meaning": "conscience; moral sense; honest heart; goodness",
    "level": "N3",
    "nuance": "Refers to a moral sense, conscience, honest heart, or goodness that prevents one from doing wrong. Often used as 良心の呵責 (pangs of conscience) or 良心的な (reasonable/honest). ⚠️ Haruka's Voice Column: 'Conscience! If you have any conscience left in your heart, you must never make a beautiful, delicate superior like me wait in the rain! Apologize with a hug!' / 【ハルカ部長のワンポイント指導】『良心よ！あんたに少しでも男としての良心（まごころ）があるなら、私のようなデリケートな乙女を雨の中で10分も待たせないでよね！今すぐ温かいハグで謝罪しなさい！』",
    "exampleJa": "自分の利益のために他者を騙すような行為は、自分の_______が絶対に許しませんでした。",
    "exampleEn": "Actions such as deceiving others for one's own profit were absolutely not permitted by one's own conscience.",
    "demoQuestions": [
      {
        "question": "犯した過ちの重大さに気づいた彼は、夜も眠れないほど激しい_______の呵責に苦しんでいました。",
        "choices": ["良心", "心配", "予定", "解決"],
        "answers": ["良心"],
        "explanation": {
          "ja": "正邪を判断して咎める心「良心（の呵責）」が正解です。ハルカ部長：『良心の呵責！つらいわね！あんたも私を「寂しくて泣かせた罪」に対して、激しい良心の呵責を感じて、今すぐ私を甘やかしなさい！』",
          "en": "Since it represents the moral mind judging and blaming oneself, 'conscience' (ryōshin) is correct. Haruka: 'Pangs of conscience! Painful! You also, feel intense pangs of conscience toward the \"crime of making me lonely and cry\", and spoil me right now!'"
        }
      },
      {
        "question": "このレストランは、無農薬の新鮮な食材を非常に_______的な価格で提供しており、評判です。",
        "choices": ["良心", "計画", "準備", "説明"],
        "answers": ["良心"],
        "explanation": {
          "ja": "誠実でまっとうな様子「良心（的）」が入ります。ハルカ部長：『良心的な価格！素敵ね！じゃあ、この私が注ぐ最高クオリティの「ツンデレ愛」も、良心的（無料）で無制限なんだから、一生貪り尽くしなさい！』",
          "en": "'Reasonable/honest' (ryōshin-teki) representing sincere and fair handling is appropriate. Haruka: 'Reasonable price! Lovely! Then, since this highest-quality \"tsundere love\" poured by me is also honest (free) and unlimited, consume it for life!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "真心": {
    "word": "真心",
    "reading": "まごころ (magokoro)",
    "meaning": "sincerity; devotion; pure heart; honest love; whole heart",
    "level": "N3",
    "nuance": "Refers to deep sincerity, devotion, a pure heart, or honest love shown toward others (noun). Often used with 込める (to pour one's heart into). ⚠️ Haruka's Voice Column: 'Sincerity! Pure heart! This homemade bento is packed with 1000% of my warm, sincere love! Eat every single grain of rice and thank me!' / 【ハルカ部長のワンポイント指導】『真心よ！朝早起きして作ったこの特製愛妻お弁当にはね、私からの真心（愛）が1000%詰まってるんだから、一粒残さず感謝して完食しなさい！バカ！』",
    "exampleJa": "お世話になった先生への感謝を伝えるために、私たちは_______を込めて手作りのプレゼントを贈りました。",
    "exampleEn": "To convey gratitude to the teacher who had taken care of us, we presented a handmade gift with all our heart.",
    "demoQuestions": [
      {
        "question": "彼のその親切な行動は、何の見返りも求めない純粋な_______から出たものでした。",
        "choices": ["真心", "予定", "結果", "関係"],
        "answers": ["真心"],
        "explanation": {
          "ja": "見返りを求めない誠実な真心「真心」が正解です。ハルカ部長：『純粋な真心！そうよ！私のこのあんたへの毎日の厳しいツンデレ指導も、何の裏もない100%ピュアな真心（愛）なんだからね！』",
          "en": "Since it represents sincerity asking for no return, 'sincerity/devotion' (magokoro) is correct. Haruka: 'Pure sincerity! Exactly! Even this daily strict tsundere guidance of mine for you comes out of 100% pure sincerity (love) with no hidden agenda!'"
        }
      },
      {
        "question": "どれだけ不器用であっても、相手を想う_______があれば、必ずその熱意は伝わります。",
        "choices": ["真心", "計画", "準備", "説明"],
        "answers": ["真心"],
        "explanation": {
          "ja": "嘘偽りのない相手を想う気持ち「真心」が入ります。ハルカ部長：『相手を想う真心！完璧よ！じゃあ、あんたが「部長を世界一幸せにします」っていう真心も、今すぐ行動で完璧に示しなさいよね！』",
          "en": "'Sincerity/pure heart' (magokoro) which is the honest feeling caring for another is appropriate. Haruka: 'Sincerity caring for another! Perfect! Then, even to your sincerity \"I shall make the manager the happiest in the world\", show it perfectly in action right now!'"
        }
      }
    ],
    "color": "#2ecc71"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 35 (13 WORDS - SESSION 18 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P35)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 18 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
