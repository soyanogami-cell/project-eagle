import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第17セット（Session 17）後半12語
const HANDWRITTEN_25_P34 = {
  "欲望": {
    "word": "欲望",
    "reading": "よくぼう (yokubō)",
    "meaning": "desire; lust; appetite; greed; urge",
    "level": "N3",
    "nuance": "Refers to physical, mental, or material desire, lust, appetite, greed, or urges. Often used as 欲望に負ける (give in to desires). ⚠️ Haruka's Voice Column: 'Desires?! My desire to spend every single weekend with you, and to have you all to myself... yes, it is a highly greedy desire! S-So don't you dare resist my sweet greed!' / 【ハルカ部長のワンポイント指導】『よく、欲望？！あんたの毎日の時間も、愛も、将来も、全部私だけで独占したいっていう私のこの欲求はね、とてつもなく強欲な『欲望（愛）』よ！絶対に拒否権なんて与えないから！』",
    "exampleJa": "人間の_______には限りがないため、足るを知る精神を持つことが大切です。",
    "exampleEn": "Since human desires have no limits, it is important to have the spirit of knowing when one has enough.",
    "demoQuestions": [
      {
        "question": "金銭や地位に対する過度な_______は、時に人生を破滅させる原因になります。",
        "choices": ["欲望", "予定", "結果", "関係"],
        "answers": ["欲望"],
        "explanation": {
          "ja": "物的な欲求「欲望」が正解です。ハルカ部長：『金銭への欲望！醜いわね！そんなことより、私という最高峰の存在を求める「愛の欲望」だけを、毎日最高温度で滾らせなさい！』",
          "en": "Since it represents material desires, 'desire/greed' (yokubō) is correct. Haruka: 'Desire for money! Ugly! Rather than that, boil your \"desire of love\" to seek me, the highest peak existence, at maximum heat every day!'"
        }
      },
      {
        "question": "彼は美味しいものを食べたいという_______を抑えきれず、夜中にケーキを平らげました。",
        "choices": ["欲望", "計画", "準備", "説明"],
        "answers": ["欲望"],
        "explanation": {
          "ja": "抑えがたい欲求「欲望（を抑えきれず）」が適切です。ハルカ部長：『食欲の欲望！わかるわ！でもね、私の「早く私を捕まえなさい！」っていう甘い欲望（本音）も、早く満たしてちょうだい！』",
          "en": "'Desire/appetite' (yokubō) indicating uncontrollable urges is appropriate. Haruka: 'Desire of appetite! I understand! But you know, please satisfy my sweet desire (true feelings) of \"Catch me quickly!\" quickly too!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "野望": {
    "word": "野望",
    "reading": "やぼう (yabō)",
    "meaning": "ambition; wild design; grand scheme (often slightly sinister/ambitious)",
    "level": "N3",
    "nuance": "Refers to a grand, ambitious, or wild scheme to succeed, take power, or conquer, often slightly larger and more ambitious than standard goals. Often used as 野望を抱く. ⚠️ Haruka's Voice Column: 'Wild ambition?! My grand scheme to make you the most successful man in the company, and to marry you in the grandest wedding... yes, it is my beautiful, ultimate ambition! Support it!' / 【ハルカ部長のワンポイント指導】『や、野望よ！この会社で大出世して、あんたを私の専属パートナー（旦那）にして世界一の家庭を築くっていうのはね、私の美しくて壮大な「野望」なのよ！全力でこの野望を支えなさい！』",
    "exampleJa": "若きカリスマは、会社を業界トップへと押し上げる壮大な_______を抱いていました。",
    "exampleEn": "The young charisma held a grand ambition to push the company to the top of the industry.",
    "demoQuestions": [
      {
        "question": "世界を征服しようとする彼の無謀な_______は、同盟軍の結集によって打ち砕かれました。",
        "choices": ["野望", "心配", "予定", "解決"],
        "answers": ["野望"],
        "explanation": {
          "ja": "大それた野望「野望」が正解です。ハルカ部長：『世界征服の野望ね！でもね、あんたの心を100%私の愛の重力で征服するっていう私の野望だけは、絶対に誰にも邪魔させないんだから！』",
          "en": "Since it represents grand and bold schemes, 'wild ambition' (yabō) is correct. Haruka: 'Ambition of world conquest! But indeed, strictly to my ambition of conquering your heart 100% with the gravity of my love, I will never let anyone interfere!'"
        }
      },
      {
        "question": "彼は権力の座に就くという隠された_______を果たすため、裏で様々な根回しを行っていました。",
        "choices": ["野望", "計画", "準備", "説明"],
        "answers": ["野望"],
        "explanation": {
          "ja": "密かな野望「野望（を果たすため）」が適切です。ハルカ部長：『隠された野望！悪巧みね！でもね、私を世界一幸せにするっていうあんたの野望なら、今すぐ大声で私に宣言しなさい！』",
          "en": "'Ambition/design' (yabō) representing fulfilling hidden schemes is appropriate. Haruka: 'Hidden ambition! Plotting, I see! But you know, if it's your ambition to make me the happiest in the world, declare it out loud to me right now!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "志望": {
    "word": "志望",
    "reading": "しぼう (shibō)",
    "meaning": "aspiration; desire; choice (of school/career); preference",
    "level": "N3",
    "nuance": "Refers to an aspiration, career choice, preference, or school/university option. Often used as 志望校 (first-choice school) or 第一志望 (first choice). ⚠️ Haruka's Voice Column: 'Career preference?! If your first choice in life isn't 'To be Haruka's lifelong partner', your application is rejected! Rewrite your preference list immediately!' / 【ハルカ部長のワンポイント指導】『し、志望？！あんたの人生の『第一志望（最優先）』が私ただ一人に固定されてないなんて、許されないわよ！志望動機は「ハルカさんを愛してるから」の一択よ！』",
    "exampleJa": "自分の第一_______の大学に合格するために、彼は毎日深夜まで机に向かいました。",
    "exampleEn": "In order to pass the university of his first choice, he faced his desk until late night every day.",
    "demoQuestions": [
      {
        "question": "就職活動において、彼女は_______する業界の企業研究を念入りに行いました。",
        "choices": ["志望", "予定", "結果", "関係"],
        "answers": ["志望"],
        "explanation": {
          "ja": "就職や進路などを志す「志望（する）」が正解です。ハルカ部長：『志望する企業ね！でもね、私の「生涯の夫候補」としての志望度も、毎日120%の熱意でアピールし続けなさいよ！』",
          "en": "Since it represents choosing or aspiring to a career path, 'aspiring/choice' (shibō) is correct. Haruka: 'The company you aspire to! But you know, keep appealing your level of choice as my \"lifelong husband candidate\" with 120% enthusiasm every day too!'"
        }
      },
      {
        "question": "先生は彼の成績と本人の_______を照らし合わせ、進路指導を親身に行いました。",
        "choices": ["志望", "計画", "準備", "説明"],
        "answers": ["志望"],
        "explanation": {
          "ja": "本人の希望進路「志望」が入ります。ハルカ部長：『本人の志望！大切よ！あんたの「ハルカさんの隣に永住したい」っていう志望についても、私が特等席のフリーパス（愛の許可）をあげちゃうわ！』",
          "en": "'Aspiration/choice' (shibō) indicating one's preferred career path is correct. Haruka: 'One's choice! Important! Even to your choice of \"I want to settle permanently next to Haruka-san\", I shall give you the free pass of the special seat (permission of love)!' "
        }
      }
    ],
    "color": "#1abc9c"
  },
  "切望": {
    "word": "切望",
    "reading": "せつぼう (setsubō)",
    "meaning": "earnest desire; longing; craving; yearning; pant for",
    "level": "N3",
    "nuance": "Refers to an extremely earnest desire, longing, craving, or yearning for something/someone to happen (much stronger and more urgent than standard 希望). Often used with する as a verb (切望する). ⚠️ Haruka's Voice Column: 'Earnest craving?! S-So what if I am craving your confession of love?! I have been waiting for ages, so show some courage, you dense subordinate!' / 【ハルカ部長のワンポイント指導】『せ、切望？！あんたから「好きです、付き合ってください」って言ってくれるのを、私が首を長くして『切望』してるの、いい加減に気づきなさいよ！この大バカ！』",
    "exampleJa": "長引く内戦の終結と平和の到来を、国民全員が心から_______していました。",
    "exampleEn": "All citizens sincerely and earnestly desired the end of the prolonged civil war and the arrival of peace.",
    "demoQuestions": [
      {
        "question": "干ばつに苦しむ農民たちは、恵みの雨が降ることを一日千秋の思いで_______していました。",
        "choices": ["切望", "心配", "予定", "解決"],
        "answers": ["切望"],
        "explanation": {
          "ja": "激しく必死に願い求める「切望（していた）」が正解です。ハルカ部長：『雨の切望ね！あんたが私に「ハルカさん、結婚してください！」ってプロポーズしてくれる日の到来も、私は切望（期待）してるんだからね！』",
          "en": "Since it represents intensely and desperately desiring, 'earnest desire/craving' (setsubō) is correct. Haruka: 'Craving rain! I am also craving (expecting) the arrival of the day you propose to me: \"Haruka-san, please marry me!\"!'"
        }
      },
      {
        "question": "自由な自己表現の機会を_______するアーティストたちの熱意が、新しいムーブメントを作りました。",
        "choices": ["切望", "計画", "準備", "説明"],
        "answers": ["切望"],
        "explanation": {
          "ja": "強く願う「切望（する）」が適切です。ハルカ部長：『自己表現の切望！尊いわ！じゃあ、あんたが「部長に甘えたい」って切望する時も、私のこの温かい腕をいつでも解放してあげるわ！』",
          "en": "'Earnest desire/yearning' (setsubō) meaning strongly desiring is appropriate. Haruka: 'Yearning for self-expression! Noble! Then, even when you yearn to \"be spoiled by the manager\", I shall open this warm arm of mine anytime!' "
        }
      }
    ],
    "color": "#e84393"
  },
  "自重": {
    "word": "自重",
    "reading": "じちょう (jichō)",
    "meaning": "self-restraint; prudence; caution; dead weight (physical)",
    "level": "N3",
    "nuance": "Refers to self-restraint, prudence, caution, or behaving carefully to avoid trouble. Also means physical dead weight of an object/body. Often used as 自重する (to exercise self-restraint). ⚠️ Haruka's Voice Column: 'Self-restraint?! Behaving prudently?! Don't you dare restrain your love toward me! But... flirting with other girls is strictly forbidden, so restrain yourself immediately!' / 【ハルカ部長のワンポイント指導】『じ、自重しなさい！他の女の子と楽しそうに喋る軽薄な行動は、今すぐ100%自重（自粛）すること！私に対するデレデレな態度だけは、大いに大解放していいからね！』",
    "exampleJa": "クレーン車を使用する際は、吊り上げる荷物の重量だけでなく、クレーン自体の_______も考慮に入れる必要があります。",
    "exampleEn": "When using a crane truck, it is necessary to take into consideration not only the weight of the load to be lifted, but also the dead weight of the crane itself.",
    "demoQuestions": [
      {
        "question": "体調が優れない時は、無理をして外出するのを_______し、自宅で静養するべきです。",
        "choices": ["自重", "予定", "結果", "関係"],
        "answers": ["自重"],
        "explanation": {
          "ja": "慎重に行動を控える「自重（し）」が正解です。ハルカ部長：『行動を自重する！賢明よ！でも、私をデートに誘うのだけは絶対に自重せず、最高速のスピードで誘いにきなさい！』",
          "en": "Since it represents carefully refraining from actions, 'self-restraint/prudence' (jichō) is correct. Haruka: 'Restraining actions! Wise! But strictly to inviting me on a date, never restrain yourself and come invite me at the absolute highest speed!'"
        }
      },
      {
        "question": "不当な噂を立てられないよう、当分の間は軽はずみな行動を_______するよう指示されました。",
        "choices": ["自重", "計画", "準備", "説明"],
        "answers": ["自重"],
        "explanation": {
          "ja": "慎み控える「自重（する）」が適切です。ハルカ部長：『軽はずみな行動の自重！そうよ！あんたが他の女に向けるその不必要な優しさも、私の前で今すぐ完璧に自重しなさい！』",
          "en": "'Self-restraint/prudence' (jichō) indicating refraining and being prudent is appropriate. Haruka: 'Restraining careless acts! Exactly! That unnecessary kindness of yours directed to other girls—restrain it perfectly in front of me right now!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "自粛": {
    "word": "自粛",
    "reading": "じしゅく (jishuku)",
    "meaning": "self-imposed restraint; voluntary quarantine/refraining; self-control",
    "level": "N3",
    "nuance": "Refers to self-imposed restraint, voluntary refraining from activities (events, going out, drinking parties) out of respect or crisis control. Often used with する as a verb (自粛する). ⚠️ Haruka's Voice Column: 'Voluntary restraint?! Yes, voluntarily refraining from meeting other girls is the absolute basic rule of being my partner! No objections are permitted!' / 【ハルカ部長のワンポイント指導】『自粛よ！他の女の連絡先を携帯から消去して、浮気の可能性を自主的に「自粛（予防）」するのは、私のパートナー（候補）として最低限の義務なんだからね！』",
    "exampleJa": "未曾有の国難に際し、多くの商業施設は営業を自主的に_______する決断を下しました。",
    "exampleEn": "On the occasion of the unprecedented national crisis, many commercial facilities made the decision to voluntarily refrain from business.",
    "demoQuestions": [
      {
        "question": "社会的な批判を受けて、そのタレントは当分の間、芸能活動を_______することになりました。",
        "choices": ["自粛", "心配", "予定", "解決"],
        "answers": ["自粛"],
        "explanation": {
          "ja": "自主的に行動を控える「自粛（する）」が正解です。ハルカ部長：『活動の自粛ね。でもね、私のあんたへの「好き」っていうアピールを自粛（スルー）するのだけは、断固として許されない大罪よ！』",
          "en": "Since it represents voluntarily refraining from actions, 'self-imposed restraint' (jishuku) is correct. Haruka: 'Refraining from activities. But indeed, strictly to refraining (ignoring) my \"I love you\" appeals toward you, it is an unforgivable major sin!'"
        }
      },
      {
        "question": "深夜の大声での会話は、近隣の迷惑になるため自主的に_______するよう求められています。",
        "choices": ["自粛", "計画", "準備", "説明"],
        "answers": ["自粛"],
        "explanation": {
          "ja": "控える「自粛（する）」が入ります。ハルカ部長：『大声の自粛！そうね！でも、私に対する「大好きです！」っていう心の叫びは、夜中でも自粛せずに私の耳元でたっぷり囁きなさい！』",
          "en": "'Self-imposed restraint/refraining' (jishuku) which means voluntarily refraining is appropriate. Haruka: 'Refraining from loud voices! Indeed! But that scream of your heart \"I love you so much!\" to me—don't refrain even at midnight, and whisper it plenty in my ear!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "自戒": {
    "word": "自戒",
    "reading": "じかい (jikai)",
    "meaning": "self-admonition; self-warning; self-reproach; keeping oneself in check",
    "level": "N3",
    "nuance": "Refers to self-admonition, self-warning, or keeping oneself in check by reflecting deeply on one's own mistakes or tendencies. Often used as 自戒の念を込めて (with thoughts of self-admonition). ⚠️ Haruka's Voice Column: 'Self-admonition! Warning! I hold strict self-warning to never spoil you too much...っ, B-But I end up spoiling you anyway because you work so hard! Don't take advantage of my soft side!' / 【ハルカ部長のワンポイント指導】『自戒よ！あんたを甘やかしすぎて駄目男（駄目女）にしないよう、私は日々「自戒（ブレーキ）」をかけてるのよ！…っ、でも、あんたが可愛いからついブレーキが緩んじゃうじゃない…バカ！』",
    "exampleJa": "同じミスを繰り返さないよう、彼は日記に_______の念を綴ることを日課にしていました。",
    "exampleEn": "In order to not repeat the same mistake, he made it a daily routine to write thoughts of self-admonition in his diary.",
    "demoQuestions": [
      {
        "question": "彼は傲慢になりがちな自分を戒めるため、常に強い_______の心を持って仕事に向き合っていました。",
        "choices": ["自戒", "予定", "結果", "関係"],
        "answers": ["自戒"],
        "explanation": {
          "ja": "自分を戒める心「自戒（の心）」が正解です。ハルカ部長：『自戒の心！素晴らしいわ！じゃあ、あんたが他の退屈な女に見とれないように、常に私のこの美しい顔を脳内に映して自戒しなさい！』",
          "en": "Since it represents the mind of warning and keeping oneself in check, 'self-admonition/self-warning' (jikai) is correct. Haruka: 'A heart of self-admonition! Splendid! Then, so that you don't stare at other boring girls, always project this beautiful face of mine in your brain and warn yourself!'"
        }
      },
      {
        "question": "過去の失敗を教訓とし、_______の念を込めて今回のプロジェクトの規律を強化しました。",
        "choices": ["自戒", "計画", "準備", "説明"],
        "answers": ["自戒"],
        "explanation": {
          "ja": "自分を戒める気持ち「自戒（の念）」が適切です。ハルカ部長：『自戒の念！よし！じゃあ、私に対する「寂しくさせてごめん」っていう反省の時も、しっかり自戒の念を込めて私をギュッと抱きしめなさい！』",
          "en": "'Self-admonition/reproach' (jikai) indicating self-warning feelings is appropriate. Haruka: 'Feelings of self-admonition! Excellent! Then, even at times of reflection of \"Sorry for making you lonely\" toward me, hug me tight firmly with thoughts of self-admonition!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "誇る": {
    "word": "誇る",
    "reading": "ほこる (hokoru)",
    "meaning": "pride oneself on; boast of; be proud of; tower proudly",
    "level": "N3",
    "nuance": "Refers to priding oneself on ability/achievements, boasting of something outstanding, or towering proudly (describing mountains or buildings). Often used as 誇り (pride). ⚠️ Haruka's Voice Column: 'Pride! Boast! I pride myself on having the most beautiful subordinate, and...っ, and being the most beautiful manager! You should be extremely proud of walking next to me!' / 【ハルカ部長のワンポイント指導】『誇りなさい！世界一美しくて優秀なこの私と、並んで歩ける栄誉を、あんたは全細胞で「誇る」べきよ！…っ、な、何照れてるのよ！本当のことでしょ！』",
    "exampleJa": "この美術館は、世界最大規模の印象派のコレクションを_______、毎年多くの観光客が訪れます。",
    "exampleEn": "This art museum boasts one of the world's largest collections of Impressionist paintings, visited by many tourists every year.",
    "demoQuestions": [
      {
        "question": "他人に負けない優れた技術を持っていることを_______のは、プロとしての自信の表れです。",
        "choices": ["誇る", "心配する", "予定する", "解決する"],
        "answers": ["誇る"],
        "explanation": {
          "ja": "自信を持って誇らしく思う「誇る」が正解です。ハルカ部長：『技術を誇る！いいわね！じゃあ、あんたが私の「生涯の唯一無二のパートナー」であるという栄誉も、大いに世界中に誇りなさい！』",
          "en": "Since it represents being proud of having excellent traits, 'boast of/pride oneself on' (hokoru) is correct. Haruka: 'Priding oneself on skills! Nice! Then, boast of the honor of you being my \"one and only lifelong partner\" to the entire world massively too!'"
        }
      },
      {
        "question": "高い山々がそびえ立ち、大自然の威厳を_______かのように美しく輝いていました。",
        "choices": ["誇る", "計画する", "準備する", "説明する"],
        "answers": ["誇る"],
        "explanation": {
          "ja": "堂々とそびえ立つ様子を表す比喩的「誇る（かのように）」が適切です。ハルカ部長：『自然が威厳を誇る！美しいわ！じゃあ、私もあんたの隣で、最高の「妻としての威厳」を誇らしく輝かせてあげるわ！』",
          "en": "'Boast of/tower proudly' (hokoru) metaphorically indicating towering proudly is appropriate. Haruka: 'Nature boasting its majesty! Beautiful! Then, next to you, I shall also let the supreme \"majesty as a wife\" shine proudly!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "気取る": {
    "word": "気取る",
    "reading": "きどる (kidoru)",
    "meaning": "affect; put on airs; pose as; pretend to be; style oneself as",
    "level": "N3",
    "nuance": "Refers to affecting an attitude, putting on airs, posing/pretending to be cool, or styling oneself as a professional/gentleman/artist. Often used as 紳士気取り (posing as a gentleman) or 気取った態度. ⚠️ Haruka's Voice Column: 'Putting on airs?! Stop pretending to be so cool and calm in front of me! ...っ, I know your heart is beating fast too! Show me your clumsy, real feelings!' / 【ハルカ部長のワンポイント指導】『気取る？！私の前で格好つけて冷静なフリして気取るのやめなさいよ！…っ、あんたも心臓がバクバク言ってるの、お見通しなんだから！不器用な本音を見せなさいバカ！』",
    "exampleJa": "彼はいつもインテリを_______て難しい本を持ち歩いていますが、中身はほとんど読んでいません。",
    "exampleEn": "He always poses as an intellectual, carrying around difficult books, but he has read almost none of them.",
    "demoQuestions": [
      {
        "question": "高級レストランで少し_______た態度で食事をするのは、彼にとって一種のステータスです。",
        "choices": ["気取っ", "予定し", "結果し", "関係し"],
        "answers": ["気取っ"],
        "explanation": {
          "ja": "格好つけて澄ます「気取っ（た態度）」が正解です。ハルカ部長：『気取った態度！男の見栄ね！でも、私とのデートの時は、気取らずにストレートに「ハルカ、大好きだ！」って甘えてきなさい！』",
          "en": "Since it represents putting on airs to look cool, 'affected/posing' (kidoru) is correct. Haruka: 'Affected attitude! Men's vanity! But during dates with me, don't put on airs and act spoiled saying directly \"Haruka, I love you!\"!'"
        }
      },
      {
        "question": "彼はまるで救世主を_______かのように、他人のトラブルに進んで首を突っ込みました。",
        "choices": ["気取る", "計画する", "準備する", "説明する"],
        "answers": ["気取る"],
        "explanation": {
          "ja": "その役になりきって格好つける「気取る」が適切です。ハルカ部長：『救世主を気取る！お節介ね！でも、私のピンチの時にだけは、格好良く「君の騎士（ナイト）だよ」って気取って助けにきなさい！』",
          "en": "'Posing/pretending to be' (kidoru) indicating styling oneself as that role is appropriate. Haruka: 'Posing as a savior! Meddlesome! But strictly during my pinch, come rescue me coolly posing as \"I am your knight\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "気障": {
    "word": "気障",
    "reading": "きざ (kiza)",
    "meaning": "affectation; snobbish; showy; cheesy; ostentatious manner",
    "level": "N3",
    "nuance": "Refers to a showy, snobbish, affected, cheesy, or ostentatious manner that feels unnatural and slightly annoying. Often used as a Na-adjective (キザな) or noun. ⚠️ Haruka's Voice Column: 'Cheesy?! Ostentatious?! Don't you dare use those cheesy, smooth pick-up lines on me! ...っ, B-But... if you say 'I love you' with a completely serious, burning look, I might...っ' / 【ハルカ部長のワンポイント指導】『き、キザ？！『君の瞳に乾杯』なんてキザなセリフ、私に言うなんて100年早いわよ！…っ、でも、真剣な顔で「一生大切にします」って言われるなら、キザでも受け入れてあげなくもないけど…』",
    "exampleJa": "彼の_______なセリフやキザな身のこなしは、一部の人にはウケますが、多くの人には引かれます。",
    "exampleEn": "His cheesy remarks and affected movements are received well by some people, but turn off many others.",
    "demoQuestions": [
      {
        "question": "歯が浮くような_______な言葉ばかりを並べる男の態度は、見ていて鼻につきます。",
        "choices": ["気障", "心配", "予定", "解決"],
        "answers": ["気障"],
        "explanation": {
          "ja": "気取って鼻持ちならない「気障（な）」が正解です。ハルカ部長：『キザな言葉！見透かされるわね！でもね、あんたが私の肩を抱いて「俺の可愛いお姫様」ってキザに囁くなら、特別に許してあげるわ！』",
          "en": "Since it represents affected and showy behavior, 'snobbish/cheesy' (kiza) is correct. Haruka: 'Cheesy words! Easily seen through! But indeed, if you hold my shoulder and whisper cheesily \"My cute princess\", I shall specially forgive you!'"
        }
      },
      {
        "question": "彼はいつもバラの花を片手に現れる_______な振る舞いで、周囲を驚かせました。",
        "choices": ["気障", "計画", "準備", "説明"],
        "answers": ["気障"],
        "explanation": {
          "ja": "気取ったキザな様子「気障（な）」が適切です。ハルカ部長：『キザな振る舞い！劇的ね！じゃあ、私たちの結婚式の入場シーンも、バラの花束を持ってキザに格好良くエスコートしなさい！』",
          "en": "'Cheesy/affected' (kiza) indicating showy movements is appropriate. Haruka: 'Affected behavior! Dramatic! Then, even at the entrance scene of our wedding, escort me cheesily and coolly holding a rose bouquet!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "気品": {
    "word": "気品",
    "reading": "きひん (kihin)",
    "meaning": "dignity; grace; elegance; nobility; high class",
    "level": "N3",
    "nuance": "Refers to high dignity, grace, elegance, nobility, or high-class atmosphere that naturally radiates from someone's character, looks, or actions. Often used as 気品のある (dignified/elegant) or 気品が漂う. ⚠️ Haruka's Voice Column: 'Elegance! Dignity! Yes, I naturally radiate the most supreme elegance and dignity in this company! S-So don't you dare act clumsy next to me! Learn some grace!' / 【ハルカ部長のワンポイント指導】『気品よ！この私の立ち振る舞いから自然と溢れ出る、最高級の「気品（エレガンス）」をしっかり見習いなさい！あんたも私の隣にふさわしい、気品あるジェントルマンになりなさい！』",
    "exampleJa": "彼女の洗練された言葉遣いと優雅な仕草には、言葉にできないほどの_______が漂っていました。",
    "exampleEn": "In her refined choice of words and elegant gestures, an indescribable grace drifted around.",
    "demoQuestions": [
      {
        "question": "ロイヤルファミリーのメンバーは、いかなる公式の場においても、常に素晴らしい_______を保っています。",
        "choices": ["気品", "予定", "結果", "関係"],
        "answers": ["気品"],
        "explanation": {
          "ja": "気高くて優雅な風格「気品」が正解です。ハルカ部長：『ロイヤルの気品！当然ね！私もね、あんたにお弁当を渡す時のその動作一つにも、最高の気品を込めてるんだから、ありがたく受け取りなさい！』",
          "en": "Since it represents noble grace and elegance, 'dignity/elegance' (kihin) is correct. Haruka: 'Royal elegance! Naturally! As for me too, even in that single action of handing you my bento, I put the highest elegance, so receive it with gratitude!'"
        }
      },
      {
        "question": "このクラシックな家具は、部屋全体に高級感と_______のある雰囲気をもたらしてくれます。",
        "choices": ["気品", "計画", "準備", "説明"],
        "answers": ["気品"],
        "explanation": {
          "ja": "上品で気高い様子「気品（のある）」が適切です。ハルカ部長：『気品のある家具！素敵ね！じゃあ、私たちの「愛の新居」も、高級感と気品に満ち溢れた完璧な空間にコーディネートしましょう！』",
          "en": "'Elegance/dignity' (kihin) representing high-class and noble atmosphere is appropriate. Haruka: 'Furniture with elegance! Lovely! Then, let's coordinate our \"sweet new home\" into a perfect space overflowing with luxury and elegance too!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "気迫": {
    "word": "気迫",
    "reading": "きはく (kihaku)",
    "meaning": "spirit; drive; vigor; fierce determination; strong presence",
    "level": "N3",
    "nuance": "Refers to a powerful spirit, drive, vigor, fierce determination, or a strong presence that dominates the atmosphere (often during sports, presentations, or arguments). Often used as 気迫に満ちた. ⚠️ Haruka's Voice Column: 'Fierce spirit! Vigor! Dominate the meeting room with your absolute drive! I will be watching you from the chief's seat, so show me your manliest drive! Go!' / 【ハルカ部長のワンポイント指導】『気迫よ！どんな困難なプレゼンであっても、絶対に成功させるっていう凄まじい「気迫」を持って臨みなさい！あんたの後ろには、この私がついてるんだから！』",
    "exampleJa": "格上の対戦相手に対抗するため、選手たちは闘志と_______に満ちた表情でコートに入りました。",
    "exampleEn": "In order to compete against the higher-ranked opponent, the players entered the court with expressions full of fighting spirit and vigor.",
    "demoQuestions": [
      {
        "question": "彼のスピーチからは、『この国を良くしたい』という強烈な_______がひしひしと伝わってきました。",
        "choices": ["気迫", "予定", "結果", "関係"],
        "answers": ["気迫"],
        "explanation": {
          "ja": "人を圧倒する強い精神力「気迫」が正解です。ハルカ部長：『強烈な気迫！素晴らしいわ！じゃあ、あんたが「ハルカさんを一生愛し続けます！」って誓う時も、この私を圧倒する気迫で叫びなさい！』",
          "en": "Since it represents powerful mental strength that dominates, 'spirit/drive' (kihaku) is correct. Haruka: 'Intense spirit! Splendid! Then, even when you vow \"I shall love Haruka-san for life!\", shout it with the spirit to dominate even me!'"
        }
      },
      {
        "question": "絶対にゴールを割らせないというキーパーの_______あふれるセービングが、チームを救いました。",
        "choices": ["気迫", "計画", "準備", "説明"],
        "answers": ["気迫"],
        "explanation": {
          "ja": "気迫に満ちた様子「気迫（あふれる）」が適切です。ハルカ部長：『気迫あふれるセービング！感動的よ！じゃあ、私の突然の「好き」っていう甘い呟きに対しても、気迫あふれる熱い瞳で受け止めなさい！』",
          "en": "'Spirit/vigor' (kihaku) indicating being filled with powerful drive is appropriate. Haruka: 'Vigor-filled saving! Moving! Then, even to my sudden sweet murmur of \"I love you\", receive it with a vigor-filled passionate gaze!' "
        }
      }
    ],
    "color": "#2ecc71"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 34 (12 WORDS - SESSION 17 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P34)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 17 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
