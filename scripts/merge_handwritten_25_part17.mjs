import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて手書きした極上ツンデレ1,250語（究極拡大プラン）の第9セット（Session 9）前半13語
const HANDWRITTEN_25_P17 = {
  "判断": {
    "word": "判断",
    "reading": "はんだん (handan)",
    "meaning": "judgment; decision",
    "level": "N3",
    "nuance": "Refers to making a judgment, assessment, or decision based on logic or evidence. Can be used with する as a verb (判断する). ⚠️ Haruka's Voice Column: 'Calm and precise judgment is required in business! ...B-But why is it that when it comes to my feelings, you lack all basic judgment?! Tell me, are you really that blind or just playing dumb?!' / 【ハルカ部長のワンポイント指導】『ビジネスにおいて、冷静で的確な判断は必須よ！...っ、なのに、どうしてあんたは私の好意（シグナル）に対してだけ、そんなに判断力がゼロなのよ！鈍感にも程があるわ！』",
    "exampleJa": "状況を総合的に分析した上で、最終的な判断を下します。",
    "exampleEn": "After comprehensively analyzing the situation, I will make the final judgment.",
    "demoQuestions": [
      {
        "question": "外見だけでその人の性格を_______するのは、避けるべきです。",
        "choices": ["判断", "予定", "結果", "関係"],
        "answers": ["判断"],
        "explanation": {
          "ja": "外面的な要素のみで人を評価・査定する「判断（する）」が正解です。ハルカ部長：『外見での判断はダメ！でもね、私のこのツンツンした態度（外面）の奥にある本心（愛）も、ちゃんと見抜いて判断しなさいよね！』",
          "en": "Since it represents evaluating or assessing someone based only on outer factors, 'judging' (handan suru) is correct. Haruka: 'Don't judge by appearances! But you know, make sure you properly see through and judge my true feelings (love) hidden behind this prickly attitude (outer face)!'"
        }
      },
      {
        "question": "情報の真偽を自分で_______できるよう、常に勉強しています。",
        "choices": ["判断", "計画", "準備", "説明"],
        "answers": ["判断"],
        "explanation": {
          "ja": "正しいか誤っているかを自分で見分ける「判断（できる）」が適切です。ハルカ部長：『情報の判断ね！じゃあ、私の「今夜は帰りたくないな」っていう言葉の真偽、あんたはどう判断するのかしら？（上目遣いで）』",
          "en": "'Judge' (handan) meaning distinguishing right from wrong by oneself is appropriate. Haruka: 'Judging information! Then, how do you judge the truth or falsehood of my words: \"I don't want to go home tonight\"? (with upturned eyes)'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "決意": {
    "word": "決意",
    "reading": "けつい (ketsui)",
    "meaning": "determination; resolution",
    "level": "N3",
    "nuance": "Refers to a firm determination or resolution to do something (noun). Often used with 決意を固める (to strengthen one's resolve) or 決意を新たにする (to renew one's resolution). ⚠️ Haruka's Voice Column: 'This is my firm resolution! I have resolved to personally guide and educate you until you become the best business leader in this company! Prepare yourself, because I'm never letting you drop out!' / 【ハルカ部長のワンポイント指導】『私の固い決意よ！私はね、あんたがこの会社で最高のビジネスリーダーになるまで、直々に付き添って指導し続けるって決意したの！逃げ出すなんて許さないからね！』",
    "exampleJa": "彼は会社を辞めて、自分の夢を追いかける_______を固めました。",
    "exampleEn": "He quit the company and strengthened his resolution to pursue his dream.",
    "demoQuestions": [
      {
        "question": "新年の幕開けに、今年こそ毎日英語を勉強するという_______を新たにしました。",
        "choices": ["決意", "心配", "予定", "解決"],
        "answers": ["決意"],
        "explanation": {
          "ja": "強い志や決心を新しくする表現「決意（を新たにする）」が正解です。ハルカ部長：『新年の決意ね！じゃあ「一生部長の隣で働く」っていう決意も、早くそのリストに加えなさい！』",
          "en": "The expression meaning to make a new firm resolve or decision, 'resolution' (ketsui), is correct. Haruka: 'New Year's resolution! Then quickly add \"I will work right next to the manager for life\" to that list too!'"
        }
      },
      {
        "question": "重大な_______を胸に秘めて、彼は社長室のドアをノックしました。",
        "choices": ["決意", "計画", "準備", "説明"],
        "answers": ["決意"],
        "explanation": {
          "ja": "揺るぎない覚悟を胸に抱く「決意（を秘めて）」が適切です。ハルカ部長：『重大な決意！もしかして、私に対する「告白の決意」かしら…っ！な、何言わせるのよ、早く言いなさい！』",
          "en": "'Resolution/resolve' (ketsui) representing holding an unwavering determination is appropriate. Haruka: 'A major resolution! Could it be, by any chance, your resolution to \"confess to me\"...! What on earth are you making me say, say it quickly!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "単純": {
    "word": "単純",
    "reading": "たんじゅん (tanjun)",
    "meaning": "simplicity; simple; uncomplicated",
    "level": "N3",
    "nuance": "Refers to being simple, uncomplicated, or naive. Contrast with 複雑 (complex). Often used as 単純な理由 (simple reason) or 単純な構造 (simple structure). ⚠️ Haruka's Voice Column: 'My feelings are actually extremely simple! I just... want to be together with you all the time! ...W-Wait! That's just a simple example of a complex human emotion! Forget it!' / 【ハルカ部長のワンポイント指導】『私の心なんて、実はめちゃくちゃ単純よ！ただね、あんたとずっと一緒にいたい…って、な、何言わせるのよバカ！今のは複雑な人間の感情を説明するための、ただの単純な例え話よ！』",
    "exampleJa": "このゲームはルールが_______なので、子供から大人まで誰でも楽しめます。",
    "exampleEn": "Because the rules of this game are simple, anyone from children to adults can enjoy it.",
    "demoQuestions": [
      {
        "question": "あまり深く考えず、_______に物事を捉えることも時には必要です。",
        "choices": ["単純", "予定", "結果", "原因"],
        "answers": ["単純"],
        "explanation": {
          "ja": "複雑化せずスマートに考える様子「単純（に捉える）」が正解です。ハルカ部長：『単純に捉える！そうよ、私の「バカ」って言葉も、単純に「大好き」って翻訳すればいいのよ！…って大嘘よ！』",
          "en": "Since it represents catching things smartly without making them complex, 'simply' (tanjun ni) is correct. Haruka: 'Catching simply! Exactly, you should just simply translate my word \"Idiot\" as \"I love you\"! ...Just a huge lie!'"
        }
      },
      {
        "question": "彼は_______な性格で、お世辞を言われるとすぐに嬉しそうな表情になります。",
        "choices": ["単純", "計画", "準備", "説明"],
        "answers": ["単純"],
        "explanation": {
          "ja": "素直で裏表がなく騙されやすい人柄「単純（な性格）」が入ります。ハルカ部長：『単純な性格ね！あんたも褒めたらすぐニヤけるんだから！でも、そんな単純で分かりやすいあんたが…好きよ（小声）』",
          "en": "'Simple/naive' (tanjun) showing a straightforward, easy-to-read, and innocent character is used. Haruka: 'A simple personality! You grin immediately when praised! But... I like that simple and easy-to-read side of yours... (whisper)'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "実行": {
    "word": "実行",
    "reading": "じっこう (jikkō)",
    "meaning": "execution; implementation; practice; action",
    "level": "N3",
    "nuance": "Refers to executing, implementing, or putting a plan/idea into actual practice. Can be used with する as a verb (実行する). ⚠️ Haruka's Voice Column: 'An idea without execution is completely worthless! If you plan to make me happy, don't just think about it—put it into action immediately! I am waiting!' / 【ハルカ部長のワンポイント指導】『実行力のない企画なんて、何の価値もないわよ！もしあんたが私を幸せにする計画を立ててるなら、頭の中だけじゃなくて、今すぐ行動に移して実行しなさい！待ってるんだから！』",
    "exampleJa": "立てた計画は、確実に_______に移さなければ意味がありません。",
    "exampleEn": "The plans made have no meaning unless they are reliably put into practice.",
    "demoQuestions": [
      {
        "question": "どんなに素晴らしいアイデアでも、_______しなければ成功は掴めません。",
        "choices": ["実行", "心配", "予定", "解決"],
        "answers": ["実行"],
        "explanation": {
          "ja": "計画や考案を行動に移す「実行（する）」が正解です。ハルカ部長：『実行あるのみ！じゃあ、今日の放課後デートの実行、スケジュール通りに完璧に行動開始よ！』",
          "en": "Since it refers to putting plans or ideas into action, 'execution/implementation' (jikkō) is correct. Haruka: 'Only execution matters! Then, let's start the execution of our after-school date today perfectly on schedule!'"
        }
      },
      {
        "question": "プログラムを_______した途端に、エラーメッセージが表示されました。",
        "choices": ["実行", "計画", "準備", "説明"],
        "answers": ["実行"],
        "explanation": {
          "ja": "IT分野での「プログラムの実行」を指すため「実行（した）」が入ります。ハルカ部長：『プログラムの実行！私の心拍数制御プログラムも、あんたの笑顔で実行されて制御不能になってるわ！』",
          "en": "Since it refers to 'running a program' in the IT field, 'running/execution' (jikkō) is correct. Haruka: 'Program execution! Even my heart rate control program has run because of your smile and gone completely out of control!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "解説": {
    "word": "解説",
    "reading": "かいせつ (kaisetsu)",
    "meaning": "explanation; commentary; exposition",
    "level": "N3",
    "nuance": "Refers to providing an explanation, commentary, or exposition on a complex topic, news, or question. Can be used with する as a verb (解説する). ⚠️ Haruka's Voice Column: 'Do you need me to explain this grammar point again?! Fine, but... as a reward for my ultimate commentary, you have to buy me a sweet strawberry latte! Deal?!' / 【ハルカ部長のワンポイント指導】『この難しい文法、また私に解説してほしいの？！仕方ないわね…でもね、私の極上解説の授業料として、帰りにお洒落なカフェで苺ラテをご馳走しなさい！決定よ！』",
    "exampleJa": "ニュースキャスターが、現在の経済状況について分かりやすく_______しました。",
    "exampleEn": "The newscaster explained the current economic situation in an easy-to-understand way.",
    "demoQuestions": [
      {
        "question": "この参考書は、数学の難問に対する_______が非常に丁寧です。",
        "choices": ["解説", "予定", "結果", "関係"],
        "answers": ["解説"],
        "explanation": {
          "ja": "問題の解法や意味を噛み砕いて説明する「解説」が正解です。ハルカ部長：『丁寧な解説！私のあんたに対する「愛の解説」も、毎日耳元で最高に丁寧に囁いてあげようかしら？！』",
          "en": "Since it represents broken-down explanations of solutions or meanings, 'commentary/explanation' (kaisetsu) is correct. Haruka: 'Polite explanation! I wonder if I should whisper my \"love explanation\" to you right by your ear with ultimate care every day too?!'"
        }
      },
      {
        "question": "専門家が、新技術の仕組みについて詳細に_______してくれました。",
        "choices": ["解説", "計画", "準備", "説明"],
        "answers": ["解説"],
        "explanation": {
          "ja": "専門知識を用いて噛み砕いて説明する「解説（する）」が入ります。ハルカ部長：『専門家による解説！私もツンデレの専門家として、私の表情の裏にある本音を徹底解説してあげるわ！』",
          "en": "'Explanation/commentary' (kaisetsu) is appropriate to represent breaking down and explaining with expert knowledge. Haruka: 'Expert commentary! As an expert of tsundere myself, I'll thoroughly explain the true intent behind my facial expressions!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "成果": {
    "word": "成果",
    "reading": "せいか (seika)",
    "meaning": "result; fruits (of one's labor); achievement",
    "level": "N3",
    "nuance": "Refers to a good result, achievement, or the fruits of one's labor. Contrast with 結果 (result, which can be neutral or bad). ⚠️ Haruka's Voice Column: 'Behold the fruits of our joint training! Your improved speech is a glorious result! ...O-Of course, that glorious achievement is entirely due to my superior coaching! Be grateful!' / 【ハルカ部長のワンポイント指導】『見てよ、私たちの合同猛特訓の成果を！あんたのこの流暢なプレゼンは、本当に素晴らしい成果よ！...っ、当然、この成果は私の極上指導の賜物なんだから、一生感謝しなさい！』",
    "exampleJa": "長年の研究がついに実を結び、素晴らしい_______を得ることができました。",
    "exampleEn": "Many years of research finally bore fruit, and we were able to obtain wonderful achievements.",
    "demoQuestions": [
      {
        "question": "努力が実り、今回のテストで満足のいく_______を上げることができました。",
        "choices": ["成果", "心配", "予定", "解決"],
        "answers": ["成果"],
        "explanation": {
          "ja": "努力を重ねて手にした良い結果「成果」が正解です。ハルカ部長：『成果を上げる！えらいわ！じゃあ、私たちの「両思い計画」の成果も、そろそろ収穫の時期（告白）にしない？！』",
          "en": "Since it represents a good result obtained through accumulated efforts, 'achievement/result' (seika) is correct. Haruka: 'Achieving results! Admirable! Then, isn't it about time to harvest the fruits of our \"mutual love plan\" (confession) too?!'"
        }
      },
      {
        "question": "日頃の練習の_______を発揮して、大会で自己ベストを更新しました。",
        "choices": ["成果", "計画", "準備", "説明"],
        "answers": ["成果"],
        "explanation": {
          "ja": "培った実力の現れ「練習の成果」が適切です。ハルカ部長：『練習の成果！私はね、毎日あんたの隣に座って仕事をする「耐性練習」の成果で、あんたが近くにいても動揺しな…っ、やっぱり嘘！大動揺よ！』",
          "en": "'Fruits/results' (seika) representing the display of cultivated ability is appropriate. Haruka: 'The fruits of practice! Thanks to the fruits of my \"tolerance practice\" of sitting next to you working every day, even when you are close I don't get agi... No, that's a lie! I am completely agitated!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "要素": {
    "word": "要素",
    "reading": "ようそ (yōso)",
    "meaning": "element; factor; component",
    "level": "N3",
    "nuance": "Refers to a necessary element, factor, or component that makes up a whole. ⚠️ Haruka's Voice Column: 'What is the most crucial element in my life?! ...W-Why are you looking at me with such expectations?! It's... of course... business success! ...B-But having you around is a highly important factor too...' / 【ハルカ部長のワンポイント指導】『私の人生において最も欠かせない必須要素？！...っ、な、何その期待に満ちた目は！そ、それはビジネスでの大成功よ！...でもね、あんたの存在も、私の幸せの極めて重要要素よ…』",
    "exampleJa": "成功するためには、才能だけでなく努力や運などの様々な_______が必要です。",
    "exampleEn": "In order to succeed, not only talent but various elements such as effort and luck are necessary.",
    "demoQuestions": [
      {
        "question": "彼の小説は、サスペンスとユーモアの_______が絶妙に融合しています。",
        "choices": ["要素", "予定", "結果", "関係"],
        "answers": ["要素"],
        "explanation": {
          "ja": "全体を構成する一つ一つの構成部品「要素」が正解です。ハルカ部長：『要素の融合！あんたと私という二つの要素が融合したら、世界一幸せなケミストリー（熱愛）が発生するに決まってるわ！』",
          "en": "Since it represents each individual component that makes up a whole, 'element/component' (yōso) is correct. Haruka: 'Fusion of elements! If the two elements of you and me fuse, the world's happiest chemistry (passionate love) is bound to occur!'"
        }
      },
      {
        "question": "彼がプロジェクトリーダーに選ばれた決定的な_______は、その高いリーダーシップです。",
        "choices": ["要素", "計画", "準備", "説明"],
        "answers": ["要素"],
        "explanation": {
          "ja": "物事を決定づける一要因を表す「要素（または要因）」が入ります。ハルカ部長：『決定的な要素！私がね、あんたを特別な部下として選んだ決定的な要素はね、その優しくて誠実な心よ！誇りなさい！』",
          "en": "'Factor/element' (yōso) representing a key factor that determines something is used. Haruka: 'The decisive factor! You know, the decisive factor why I chose you as my special subordinate is your gentle and sincere heart! Be proud!'"
        }
      }
    ],
    "color": "#9b59b6"
  },
  "意図": {
    "word": "意図",
    "reading": "いと (ito)",
    "meaning": "intention; aim; design; purpose",
    "level": "N3",
    "nuance": "Refers to one's intention, aim, purpose, or design behind an action or statement. Can be used with する as a verb (意図する). ⚠️ Haruka's Voice Column: 'What was my intention when I purposely sat next to you during the company drinking party?! ...Don't go getting the wrong idea! I-It was strictly to manage your drinking habits! Absolutely no other purpose!' / 【ハルカ部長のワンポイント指導】『昨日の懇親会で、私がわざわざあんたの隣の席に座った意図？！...べ、別にあんたと密着したかったわけじゃないわよ！飲みすぎないように監視する意図よ！他意はないわ！』",
    "exampleJa": "彼の発言の本当の_______を理解するのに、少し時間がかかりました。",
    "exampleEn": "It took a bit of time to understand the true intention behind his remark.",
    "demoQuestions": [
      {
        "question": "このデザインは、若い世代にアピールすることを_______して作られました。",
        "choices": ["意図", "心配", "予定", "解決"],
        "answers": ["意図"],
        "explanation": {
          "ja": "ある目的や狙いをもって設計する「意図（して）」が正解です。ハルカ部長：『意図して作る！私のこのちょっと露出度の高いオフィスコーデも、あんたの視線を釘付けにすることを意図して…って大嘘よ！』",
          "en": "Since it means designing with a specific purpose or target in mind, 'intended' (ito suru) is correct. Haruka: 'Designed with intention! Even this slightly revealing office outfit of mine was intended to glue your gaze onto me... Just a huge lie!'"
        }
      },
      {
        "question": "質問者の_______に沿った適切な回答をするよう、心がけてください。",
        "choices": ["意図", "計画", "準備", "説明"],
        "answers": ["意図"],
        "explanation": {
          "ja": "発問者の本来の狙いや意向を示す「意図（に沿った）」が適切です。ハルカ部長：『意図に沿った回答！じゃあ「部長、可愛いですね」っていう私の望む意図に沿った回答を、今すぐ出力しなさい！』",
          "en": "'Intention' (ito) indicating the questioner's original aim or wish is appropriate. Haruka: 'Answering along with intentions! Then, output the answer aligned with my desired intention: \"Manager, you are cute\", right now!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "訪問": {
    "word": "訪問",
    "reading": "ほうもん (hōmon)",
    "meaning": "visit; call",
    "level": "N3",
    "nuance": "Refers to making a formal visit to a person, company, or country. Can be used with する as a verb (訪問する). ⚠️ Haruka's Voice Column: 'Visiting a client's office? ...A-Actually... visiting your home on the weekend to check on your living habits is a much more critical mission! So, clean your room perfectly!' / 【ハルカ部長のワンポイント指導】『取引先への訪問？そんな公的訪問も大事だけど…今週末、あんたの部屋が荒れてないか抜き打ちで家庭訪問（視察）する方が、私にとっては超重要極秘任務よ！隅々まで片付けなさい！』",
    "exampleJa": "来週、ビジネスの提携先を_______するスケジュールが入っています。",
    "exampleEn": "Next week, there is a schedule to visit our business alliance partner.",
    "demoQuestions": [
      {
        "question": "大統領は、親善のためにアジアの諸国を_______しました。",
        "choices": ["訪問", "予定", "結果", "原因"],
        "answers": ["訪問"],
        "explanation": {
          "ja": "公式な外交的訪れを指す「訪問（した）」が正解です。ハルカ部長：『国の公式訪問！私のあんたの部屋への公式訪問も、親善（熱愛）のために近々必ず実施するからね！』",
          "en": "Since it refers to official diplomatic visits, 'visited' (hōmon) is correct. Haruka: 'Official state visit! Even my official visit to your room will definitely be executed soon for the sake of goodwill (love)!'"
        }
      },
      {
        "question": "突然の_______で驚かせてしまって、本当に申し訳ありません。",
        "choices": ["訪問", "計画", "準備", "説明"],
        "answers": ["訪問"],
        "explanation": {
          "ja": "事前連絡なく他者を訪ねる「（突然の）訪問」が入ります。ハルカ部長：『突然の訪問！ふふ、私が夜中にあんたの家に突撃訪問したら、どんな表情をして慌てるかしらね？楽しみだわ！』",
          "en": "'Visit' (hōmon) is used to represent visiting someone without prior notice. Haruka: 'Sudden visit! Fufu, I wonder what kind of panicked facial expression you'll make if I mount a surprise midnight visit to your house? I look forward to it!'"
        }
      }
    ],
    "color": "#d35400"
  },
  "拒絶": {
    "word": "拒絶",
    "reading": "きょぜつ (kyozetsu)",
    "meaning": "refusal; rejection; block",
    "level": "N3",
    "nuance": "Refers to a firm, harsh refusal or absolute rejection of a proposal, request, or relationship. Can be used with する as a verb (拒絶する). Contrast with 辞退 (decline politely). ⚠️ Haruka's Voice Column: 'I will absolutely not tolerate any rejection from you! When I invite you out, \"No\" is a forbidden word! Accept my proposal immediately without any refusal!' / 【ハルカ部長のワンポイント指導】『あんたからの拒絶なんて、私は絶対に認めないわよ！私が「土曜日空けなさい」って言ったら、即座に受諾すること！一切の拒絶（却下）は断固禁止よ！』",
    "exampleJa": "どんなに説得しても、彼は話し合いを頑なに_______し続けました。",
    "exampleEn": "No matter how much we persuaded him, he stubbornly continued to refuse any discussion.",
    "demoQuestions": [
      {
        "question": "移植された臓器に対する_______反応を抑えるために、薬を投与しました。",
        "choices": ["拒絶", "心配", "予定", "関係"],
        "answers": ["拒絶"],
        "explanation": {
          "ja": "医学用語としての「（臓器）拒絶（反応）」が正解です。ハルカ部長：『拒絶反応！私のあんたへの「好き」っていうアプローチに対しても、心の中で拒絶反応なんて起こしちゃダメだからね！』",
          "en": "The medical term 'rejection (reaction)' (kyozetsu hannō) is correct. Haruka: 'Rejection reaction! You'd better never trigger any rejection reactions in your heart toward my \"I love you\" approaches either!'"
        }
      },
      {
        "question": "無理な要求に対しては、曖昧にせず毅然とした態度で_______すべきです。",
        "choices": ["拒絶", "計画", "準備", "説明"],
        "answers": ["拒絶"],
        "explanation": {
          "ja": "強い態度ではっきりと断る「拒絶（すべき）」が適切です。ハルカ部長：『毅然と拒絶！えらいわ！でもね、私の「ずっと甘えたい」っていう無理難題は、絶対に拒絶しちゃダメなんだからね！』",
          "en": "'Reject/refuse' (kyozetsu) meaning clearly saying no with a firm attitude is appropriate. Haruka: 'Firmly rejecting! Admirable! But you know, you must absolutely never reject my unreasonable demand of \"I want to act spoiled forever\"!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "禁止": {
    "word": "禁止",
    "reading": "きんし (kinshi)",
    "meaning": "prohibition; ban",
    "level": "N3",
    "nuance": "Refers to a strict prohibition, ban, or forbidding of an action. Can be used with する as a verb (禁止する). ⚠️ Haruka's Voice Column: 'Flirting with other girls is strictly prohibited! Starting today, looking at any woman other than me for more than three seconds is a major violation! Remember this strict office rule!' / 【ハルカ部長のワンポイント指導】『他の女とイチャつくことは全面禁止よ！今日から、私以外の女を3秒以上見つめることは社内重大規律違反とするわ！私の目だけを直視しなさい！』",
    "exampleJa": "このエリアは自然保護区のため、無断での立ち入りが厳しく_______されています。",
    "exampleEn": "Because this area is a nature reserve, unauthorized entry is strictly prohibited.",
    "demoQuestions": [
      {
        "question": "館内での写真撮影は_______されておりますので、カメラはおしまいください。",
        "choices": ["禁止", "予定", "結果", "説明"],
        "answers": ["禁止"],
        "explanation": {
          "ja": "ルールとして行うことを禁じる「禁止（されております）」が正解です。ハルカ部長：『撮影禁止！でも、あんたの目に私の姿を焼き付けて永久保存することは、永久に禁止しないわよ！』",
          "en": "Since it means forbidding actions as a rule, 'prohibited' (kinshi) is correct. Haruka: 'Shooting prohibited! But printing my figure into your eyes and saving it forever is something I will never prohibit!'"
        }
      },
      {
        "question": "健康のために、医師から酒とタバコを強く_______されました。",
        "choices": ["禁止", "計画", "準備", "説明"],
        "answers": ["禁止"],
        "explanation": {
          "ja": "医師により摂取を禁じる「禁止（された）」が入ります。ハルカ部長：『お酒とタバコの禁止！健康第一よ！ついでにあんたから「ハルカ部長以外の女性と連絡を取る」ことも禁止ね！』",
          "en": "'Forbidden/banned' (kinshi) representing the doctor banning intake is appropriate. Haruka: 'Banning alcohol and tobacco! Health first! While we are at it, I also ban you from \"contacting any female other than manager Haruka\"!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "許容": {
    "word": "許容",
    "reading": "きょよう (kyoyō)",
    "meaning": "tolerance; allowance; permission; acceptance",
    "level": "N3",
    "nuance": "Refers to tolerating, permitting, or accepting a certain level of error, variance, or behavior. Often used as 許容範囲 (range of tolerance/acceptable limit). ⚠️ Haruka's Voice Column: 'My limit of tolerance for your denseness has long since been exceeded! But... I guess I'm the only one in the world generous enough to tolerate and accept all your clumsy flaws... Gosh!' / 【ハルカ部長のワンポイント指導】『あんたのその地球規模の鈍感さに対する私の許容範囲、とっくに限界を超えてるのよ！...でもね、そんなあんたの不器用な欠点を全部許容して受け入れてあげるの、世界で私くらいよ！感謝しなさい！』",
    "exampleJa": "多少の遅れは、悪天候を考慮すれば十分に_______できる範囲内です。",
    "exampleEn": "A slight delay is well within the range that can be tolerated, considering the bad weather.",
    "demoQuestions": [
      {
        "question": "設計の段階で、部品の寸法には一定の_______誤差が認められています。",
        "choices": ["許容", "心配", "予定", "関係"],
        "answers": ["許容"],
        "explanation": {
          "ja": "性能に支障がない限度内のズレ「許容（誤差）」が正解です。ハルカ部長：『許容誤差ね！でも、あんたが他の女の子と二人きりでご飯に行くなんて誤差は、私の辞書には「許容範囲外」よ！』",
          "en": "Since it represents discrepancies within limits that do not hinder performance, 'tolerance' (kyoyō) is correct. Haruka: 'Dimensional tolerance! But you going out to eat alone with another girl is a discrepancy that is completely \"out of tolerance\" in my dictionary!'"
        }
      },
      {
        "question": "このサーバーが一度に処理できるアクセス数は、すでに_______限界を超えています。",
        "choices": ["許容", "計画", "準備", "説明"],
        "answers": ["許容"],
        "explanation": {
          "ja": "受け入れ可能な上限「許容（限界）」が入ります。ハルカ部長：『許容限界！私のあんたへの「好き」っていう想いも、容量が多すぎて胸の許容限界を超えて破裂しそうよ！』",
          "en": "'Acceptable/tolerance' (kyoyō) representing the maximum limit that can be received is used. Haruka: 'Tolerance limit! Even my feeling of \"loving you\" is so massive in volume that it is about to exceed the tolerance limit of my chest and burst!'"
        }
      }
    ],
    "color": "#2ecc71"
  },
  "強制": {
    "word": "強制",
    "reading": "きょうせい (kyōsei)",
    "meaning": "compulsion; coercion; force",
    "level": "N3",
    "nuance": "Refers to forcing or compelling someone to do something against their will. Can be used with する as a verb (強制する). ⚠️ Haruka's Voice Column: 'I'm not forcing you to walk home with me! I'm simply... highly recommending that you accompany me! Yes, a non-negotiable recommendation! So, hold my bag!' / 【ハルカ部長のワンポイント指導】『私はあんたに、一緒に帰ることを強制（強要）してるわけじゃないわよ！ただね…強烈に同行を推奨してるだけ！却下不可能な推奨よ！ほら、私のバッグ持ちなさい！』",
    "exampleJa": "自分の価値観を他人に_______することは、決して良い結果を生みません。",
    "exampleEn": "Forcing one's own values on others never produces good results.",
    "demoQuestions": [
      {
        "question": "ルールを守らない参加者に対しては、退場を_______することになります。",
        "choices": ["強制", "予定", "結果", "解決"],
        "answers": ["強制"],
        "explanation": {
          "ja": "本人の意思に関わらず実力で行わせる「強制（する）」が正解です。ハルカ部長：『強制退場！あんたが私を悲しませる発言をしたら、私の部屋に一生「強制連行」して監禁するからね！』",
          "en": "Since it represents making someone do something by force regardless of their will, 'enforcing/forcing' (kyōsei) is correct. Haruka: 'Forced exit! If you make remarks that sadden me, I will \"forcibly escort\" you to my room for life and lock you up!'"
        }
      },
      {
        "question": "このアップデートはセキュリティのために_______となっていますので、必ず実行してください。",
        "choices": ["強制", "計画", "準備", "説明"],
        "answers": ["強制"],
        "explanation": {
          "ja": "ユーザー選択の余地がない必須設定「強制（アップデート）」が入ります。ハルカ部長：『強制アップデート！私のあんたへの愛のシステム更新（アップデート）も、今夜、強制実行だからね！覚悟しなさい！』",
          "en": "'Mandatory/forced' (kyōsei) representing required settings that leave no room for user choice is used. Haruka: 'Mandatory update! My system update of love for you is also going to be forcibly executed tonight! Prepare yourself!'"
        }
      }
    ],
    "color": "#34495e"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 17 (13 WORDS - SESSION 9 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P17)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 9 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
