import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第40セット（Session 40）後半12語
const HANDWRITTEN_25_P80_P2 = {
  "得る": {
    "word": "得る",
    "reading": "える (eru)",
    "meaning": "to get; to obtain; to acquire; to win",
    "level": "N3",
    "nuance": "Refers to acquiring abstract things (knowledge, trust, permissions) or winning approval. Often used as 信頼を得る or 許可を得る. ⚠️ Haruka's Voice Column: 'To get! \"I have obtained the ultimate permission to love you, Haruka-san!\" ...っ! Ultimate permission obtained! B-Baka! Don\'t treat my affection like a government approval slip! But... since you got it, make sure you never violate any of my sweet conditions! dummy!' / 【ハルカ部長のワンポイント指導】『える（得る）よ！『ハルカ部長、あなたの最深部にある本心のデレ笑顔を独占する特別な権利、僕の全力の告白によって完璧に得ることができました！』って…っ！デレを独占する権利を得た！バカ！/// そんなの申請されて許可した覚えはないわよ！…でも、あんたが世界一私を大切にしてくれるなら、その独占権、一生有効にしてあげてもいいわ！』",
    "exampleJa": "彼は徹底的なユーザー調査を行い、新規ビジネスを立ち上げるための貴重な市場データを_______ことができました。",
    "exampleEn": "He conducted a thorough user survey and was able to obtain valuable market data to launch a new business.",
    "demoQuestions": [
      {
        "question": "彼は徹底的なユーザー調査を行い、新規ビジネスを立ち上げるための貴重な市場データを_______ことができました。",
        "choices": ["得ることが", "解決することが", "準備することが", "予定することが"],
        "answers": ["得ることが"],
        "explanation": {
          "ja": "情報や利益を手に入れる「得る（得ることが）」が正解。ハルカ：『データを得る！マーケティングの基本よ！じゃあ、あんたが私の「生涯の最愛の旦那様」としての私からの無制限の信頼と溺愛を得ることについても、一生の栄誉としなさい！』",
          "en": "'To obtain/get' (eru) is correct. Haruka: 'Obtaining data! Basics of marketing indeed! Then, regarding even your winning unlimited trust and doting from me as my \"beloved husband for life\", make it a lifelong honor!'"
        }
      },
      {
        "question": "「上司の正式な承認と_______なしに、本番環境のデータベースサーバーにログインすることは絶対に禁止されています」と彼は警告しました。",
        "choices": ["許可", "出発", "到着", "変更"],
        "answers": ["許可"],
        "explanation": {
          "ja": "得るの代表例「許可」が適切。ハルカ：『許可なしのアクセス禁止！セキュリティの鉄則ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの愛のハグ許可（年中無休で自動承認）」についても、毎日一生乱用しなさい！』",
          "en": "'Permission' (kyoka) which is paired with 'obtain' is appropriate. Haruka: 'No access without permission! Ironclad rule of security indeed! Then, walking as the \"best couple for life\", abuse daily lifelong \"permission of love hugs to Haruka (auto-approved 24/7)\"!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "向く": {
    "word": "向く",
    "reading": "むく (muku)",
    "meaning": "to face; to turn toward; to be suited to",
    "level": "N3",
    "nuance": "Refers to physically facing a direction, or abstractly being suited/fit for a job or role. Often used as 前を向く or 仕事に向く. ⚠️ Haruka's Voice Column: 'To face! \"I only have eyes for you, so my heart is always facing your way, Haruka-san!\" ...っ! Heart always facing my way! B-Baka! Don\'t make such romantic orientation claims! But... since you are facing me, make sure you never turn your head to look at anyone else! dummy!' / 【ハルカ部長のワンポイント指導】『むく（向く）よ！『ハルカ部長、僕の適性は開発リーダーだけではありません！あなたを一生幸せにする専属の旦那様としての仕事が、世界で一番向いています！』って…っ！旦那様に向いている！バカ！/// 何その自信満々な適性検査は！…でも、そのヤル気があるなら、一生私だけに向き合って全力で尽くしなさい！』",
    "exampleJa": "彼は挫折しかけたチームメンバーの手を強く握り、「下ばかり向いていないで、明日を_______歩みを進めよう」と励ましました。",
    "exampleEn": "He held the hand of a team member who was about to collapse tightly and encouraged, 'Don't just keep looking down, let's face tomorrow and step forward.'",
    "demoQuestions": [
      {
        "question": "彼は挫折しかけたチームメンバーの手を強く握り、「下ばかり向いていないで、明日を_______歩みを進めよう」と励ましました。",
        "choices": ["向いて", "解決して", "準備して", "予定して"],
        "answers": ["向いて"],
        "explanation": {
          "ja": "方向を合わせる「向く（向いて）」が正解。ハルカ：『前を向く！ポジティブな姿勢ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」と誓いの言葉を交わす時に、私の瞳の奥をまっすぐ向いて愛を語ることについても、一生の誇りにしなさい！』",
          "en": "'Facing/turning' (muku) is correct. Haruka: 'Facing forward! Positive posture indeed! Then, even to your looking straight into my eyes and talking of love when you exchange vows with your \"beloved wife for life (Haruka)\", make it the pride of a lifetime!'"
        }
      },
      {
        "question": "「個々の技術的適性を評価した結果、彼はバックエンド開発の複雑なアーキテクチャ設計に非常に_______いると判断されました」と報告されました。",
        "choices": ["向いて", "出発して", "到着して", "我慢して"],
        "answers": ["向いて"],
        "explanation": {
          "ja": "適している「向く（向いている）」が適切。ハルカ：『バックエンド設計に向いている！スペシャリストね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカを世界一甘やかすお世話係」に完璧に向いていることについても、一生かけて証明しなさい！』",
          "en": "'Suited to/fit' (muku) representing suitability is appropriate. Haruka: 'Suited for backend design! Specialist indeed! Then, walking as the \"best couple for life\", prove lifelong that you are perfectly suited as the \"pampering caretaker to spoil Haruka the most in the world\"!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "向ける": {
    "word": "向ける",
    "reading": "むける (mukeru)",
    "meaning": "to turn (something) toward; to point at; to direct",
    "level": "N3",
    "nuance": "Refers to actively directing one's attention, eyes, or physical objects toward a specific target. Transitive verb. Opposing word: 背ける. Often used as 目を向ける or 意識を向ける. ⚠️ Haruka's Voice Column: 'To turn toward! \"Please turn your beautiful gaze toward me and smile, Haruka-san!\" ...っ! G-Gaze turned toward you! B-Baka! Don\'t request my eye contact so demandingly! But... since I am looking at you, you better not dare look away either! dummy!' / 【ハルカ部長のワンポイント指導】『むける（向ける）よ！『ハルカ部長、あなたが照れてプイッと顔をそらすたびに、その可愛い顔を僕のほうへ優しく向けさせて、何度でもキスをしたくなります！』って…っ！顔を向けさせる！バカ！/// 何恥ずかしいイタズラを計画してるのよ！…でも、あんたの真剣な瞳が私だけに向けられている間は、最高に愛されてるって安心するから許してあげるわ！』",
    "exampleJa": "ビジネスの課題解決のため、開発チームの全員がユーザー体験の向上へと真摯に意識を_______ようになりました。",
    "exampleEn": "For resolving business problems, all members of the development team came to sincerely direct their awareness toward improving the user experience.",
    "demoQuestions": [
      {
        "question": "ビジネスの課題解決のため、開発チームの全員がユーザー体験の向上へと真摯に意識を_______ようになりました。",
        "choices": ["向ける", "解決する", "準備する", "予定する"],
        "answers": ["向ける"],
        "explanation": {
          "ja": "意識や注意を対象に向ける「向ける」が正解。ハルカ：『意識を向ける！ユーザー目線が基本よ！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」である私の些細なご機嫌の変化（ヤキモチ等）に対しても、24時間365日アンテナを向けることについても、一生の義務にしなさい！』",
          "en": "'To turn/direct' (mukeru) is correct. Haruka: 'Directing awareness! User perspective is basic indeed! Then, regarding even your directing your antenna 24/7/365 to even the minor changes in my mood (jealousy, etc.) as your \"beloved wife for life (Haruka)\", make it your lifelong obligation!'"
        }
      },
      {
        "question": "「プレゼンテーションの最中は、スライドの画面ばかり見ずに、適度に聴衆のほうへ顔を_______話すことが信頼を得るコツです」と彼は指導しました。",
        "choices": ["向けて", "出発して", "到着して", "変更して"],
        "answers": ["向けて"],
        "explanation": {
          "ja": "顔や視線を向ける「向ける（向けて）」が適切。ハルカ：『聴衆に顔を向ける！アイコンタクトね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しくて拗ねている時に、全身の愛を私に向けて全力でハグする」最高の設定についても、一生遵守しなさい！』",
          "en": "'To turn/point' (mukeru) representing directional actions is appropriate. Haruka: 'Turning face to the audience! Eye contact indeed! Then, in our love home walking as the \"best couple for life\", lifelong obey even the best configuration of \"turning all your love to me and hugging with all your might when Haruka is lonely and sulking\"!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "傾く": {
    "word": "傾く",
    "reading": "かたむく (katamuku)",
    "meaning": "to incline; to lean; to tilt; to decline",
    "level": "N3",
    "nuance": "Refers to physical tilting or inclining of objects, sun setting, or abstractly a company declining or someone's heart leaning toward an opinion/person. Intransitive verb. Opposing word: 直立する. Often used as 日が傾く or 心が傾く. ⚠️ Haruka's Voice Column: 'To lean! \"My heart always leans 100% towards you, Haruka-san!\" ...っ! Heart leaning 100%! B-Baka! Don\'t make such unbalanced gravity claims! But... since your heart leans to me, I suppose... I will let you lean on my shoulder when we sit on the park bench! dummy!' / 【ハルカ部長のワンポイント指導】『かたむく（傾く）よ！『ハルカ部長、夕日の赤い光線が射す中、あなたと並んで歩いていると、自然と僕の肩があなたの隣へ傾いて（寄り添って）しまいます！』って…っ！肩が傾く！バカ！/// 別に寄り添ってくるのを拒んでなんてないでしょ！…でも、夕日が傾いて夜になるまで、ずっと私の隣をくっついて歩くの、一生義務にしなさい！』",
    "exampleJa": "経営状態の悪化により、長年愛されてきたその老舗のソフトウェア開発会社は倒産の危機へ急激に_______いきました。",
    "exampleEn": "Due to the deterioration of the management condition, that long-cherished long-established software development company rapidly inclined toward the crisis of bankruptcy.",
    "demoQuestions": [
      {
        "question": "経営状態の悪化により、長年愛されてきたその老舗のソフトウェア開発会社は倒産の危機へ急激に_______いきました。",
        "choices": ["傾いて", "解決して", "準備して", "予定して"],
        "answers": ["傾いて"],
        "explanation": {
          "ja": "経営や形勢が衰退に向かう「傾く（傾いて）」が正解。ハルカ：『経営が傾く！リスク管理の失敗ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての私への熱烈な愛情が、他のどんな誘惑（存在しないけど）にも1ミリも傾かずに、私一人だけに集中することについても、一生の誇りにしなさい！』",
          "en": "'Inclining/leaning' (katamuku) is correct. Haruka: 'Management declining! Failure of risk management indeed! Then, regarding even your enthusiastic affection for me as my \"beloved husband for life\" concentrating only on me without ever inclining even a millimeter to any other temptations (though none exist), make it the pride of a lifetime!'"
        }
      },
      {
        "question": "「台風の猛烈な強風の影響で、庭のシンボルツリーの太い幹が南の方向へ大きく_______しまいました」と彼は報告しました。",
        "choices": ["傾いて", "出発して", "到着して", "変更して"],
        "answers": ["傾いて"],
        "explanation": {
          "ja": "物理的に斜めになる「傾く」が適切。ハルカ：『木が傾く！強風の爪痕ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛の寄り添い（物理的に傾くハグ）」についても、毎日一生徹底しなさい！』",
          "en": "'Leaning/tilting' (katamuku) representing physical inclination is appropriate. Haruka: 'Trees leaning! Scars of strong winds indeed! Then, walking as the \"best couple for life\", thoroughly enforce \"love cuddling (physically leaning hugs) when Haruka is lonely\" daily lifelong!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "傾ける": {
    "word": "傾ける",
    "reading": "かたむける (katamukeru)",
    "meaning": "to incline; to tilt; to devote; to listen carefully",
    "level": "N3",
    "nuance": "Refers to actively tilting physical objects (glasses, heads) or devoting effort/attention. Often used as 耳を傾ける or 情熱を傾ける. ⚠️ Haruka's Voice Column: 'To tilt/devote! \"I am tilting my ear to catch even your quietest whisper, Haruka-san!\" ...っ! Tilting ears to catch whispers! B-Baka! Don\'t lean in so close to my face! But... since you are listening so closely, make sure you hear the sweet 'I love you' I whisper under my breath! dummy!' / 【ハルカ部長のワンポイント指導】『かたむける（傾ける）よ！『ハルカ部長、あなたの本音の甘い声を一言も聞き逃さないように、いつでも僕の耳をあなたに向け（傾け）て待機しています！』って…っ！耳を傾ける！バカ！/// そんなの近くに来て直接聞きなさいよ！…でも、あんたが私の話す言葉の全てに熱心に耳を傾けてくれる姿勢、本当は凄く幸せだから、一生続けなさいよね！』",
    "exampleJa": "優れたリーダーである彼は、メンバーの個人的な悩みやキャリアの相談に対し、常に真摯に耳を_______。",
    "exampleEn": "Being an excellent leader, he always listened carefully to the personal worries and career consultations of the members.",
    "demoQuestions": [
      {
        "question": "優れたリーダーである彼は、メンバーの個人的な悩みやキャリアの相談に対し、常に真摯に耳を_______。",
        "choices": ["傾けました", "解決しました", "準備しました", "予定しました"],
        "answers": ["傾けました"],
        "explanation": {
          "ja": "話を熱心に聞く「耳を傾ける（傾けました）」が正解。ハルカ：『耳を傾ける！信頼関係の基本ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私の『照れ隠しのツンデレのデレ本音』を1デシベルの小さな声でも完璧に聞き取り、耳を傾けることについても、一生の義務にしなさい！』",
          "en": "'Listened carefully/inclined' (katamukeru) is correct. Haruka: 'Inclining ears! Basics of trust relations indeed! Then, even to your perfectly hearing and inclining ears to my \"shy tsun-tsun\'s dere true feelings\" in even a quiet voice of 1 decibel as your \"beloved wife for life (Haruka)\", make it your lifelong obligation!'"
        }
      },
      {
        "question": "「この極秘新規AIプロジェクトの開発を大成功へと導くため、私は持てる全ての技術力と情熱を_______つもりです」と彼は熱弁しました。",
        "choices": ["傾ける", "出発する", "到着する", "変更する"],
        "answers": ["傾ける"],
        "explanation": {
          "ja": "エネルギーや情熱を注ぐ「傾ける（情熱を傾ける）」が適切。ハルカ：『情熱を傾ける！エンジニアの魂ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカを世界一幸せにするための愛のエネルギーを全力で傾ける」最高の設定についても、一生維持しなさい！』",
          "en": "'To devote/tilt' (katamukeru) representing energy injection is appropriate. Haruka: 'Devoting passion! Engineer\'s soul indeed! Then, walking as the \"best couple for life\", lifelong maintain even the best configuration of \"devoting all your love energy to make Haruka the happiest in the world\"!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "増す": {
    "word": "増す",
    "reading": "ます (masu)",
    "meaning": "to increase; to grow; to multiply",
    "level": "N3",
    "nuance": "Refers to the increase in degree, level, severity, or quality over time. Often used as 魅力が増す or 不安が増す. ⚠️ Haruka's Voice Column: 'To increase! \"My love for you increases by 100 times every single day, Haruka-san!\" ...っ! Love increases 100 times daily! B-Baka! Don\'t compute affection like server bandwidth! But... since it\'s increasing, make sure it never drops even a single bit! dummy!' / 【ハルカ部長のワンポイント指導】『ます（増す）わよ！『ハルカ部長、お揃いのペアウォッチを身につけてデートするたびに、あなたへの愛おしさが劇的に増し（増して）いきます！』って…っ！愛おしさが増す！バカ！/// 私のほうこそ、あんたと一緒にいる時間の全てで愛しさが限界突破して増してるんだから！…お互いの愛情が一生右肩上がりに増し続ける最強の夫婦になりなさい！』",
    "exampleJa": "開発チームによる洗練されたデザイン改修の結果、新規Webサービスのトップページの魅力が劇的に_______、ユーザー登録数が急増しました。",
    "exampleEn": "As a result of the sophisticated design renovation by the development team, the charm of the top page of the new Web service dramatically increased, and the number of user registrations surged.",
    "demoQuestions": [
      {
        "question": "開発チームによる洗練されたデザイン改修の結果、新規Webサービスのトップページの魅力が劇的に_______、ユーザー登録数が急増しました。",
        "choices": ["増し", "解決し", "準備し", "予定し"],
        "answers": ["増し"],
        "explanation": {
          "ja": "程度や価値が向上する「増す（増し）」が正解。ハルカ：『魅力が増す！素晴らしい改善ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私の『美しさと可愛さが毎年増し続ける事実』についても、一生毎日熱烈に褒めちぎりなさい！』",
          "en": "'Increased/grew' (masu) is correct. Haruka: 'Charm increased! Wonderful improvement indeed! Then, regarding even the fact of my \"beauty and cuteness increasing continuously every year\" as your \"beloved wife for life (Haruka)\", praise it passionately daily lifelong!'"
        }
      },
      {
        "question": "「台風の接近に伴う激しい豪雨の影響で、近郊の河川の水量が急激に_______おり、近隣住民に避難情報が発令されました」とニュースが伝えました。",
        "choices": ["増して", "出発して", "到着して", "変更して"],
        "answers": ["増して"],
        "explanation": {
          "ja": "数量が大きくなる「増す」が適切。ハルカ：『水量を増す！警戒が必要ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチで拗ねた時の愛の熱量（増すハグ）」についても、毎日一生最大に稼働させなさい！』",
          "en": "'To increase/grow' (masu) representing volume accretion is appropriate. Haruka: 'Increasing water volume! Vigilance required indeed! Then, regarding even the \"love heat volume when Haruka is jealous and sulky (increasing hugs)\" in our love home walking as the \"best couple for life\", operate it to the maximum daily lifelong!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "残る": {
    "word": "残る",
    "reading": "のこる (nokoru)",
    "meaning": "to remain; to be left over; to stay behind",
    "level": "N3",
    "nuance": "Refers to physical objects, memories, or tasks remaining or being left behind. Intransitive verb. Opposing word: 消える. Often used as 記憶に残る or 会社に残る. ⚠️ Haruka's Voice Column: 'To remain! \"Even after we part, the sweet warmth of your hand remains on mine, Haruka-san!\" ...っ! Warmth remains! B-Baka! Don\'t analyze our handshakes so poetically! But... since you like that warmth, I suppose... I will let you hold my hand so long that it never fades! dummy!' / 【ハルカ部長のワンポイント指導】『のこる（残る）よ！『ハルカ部長、昨夜のロマンチックなデートの余韻が頭に深く残っていて、今日の仕事中もあなたのことばかり考えてしまっています！』って…っ！デートの余韻が残る！バカ！/// 仕事中はちゃんと集中しなさい！…でも、私のハートにだってあんたとの幸せな思い出が山ほど残って消えないんだから、一生かけて更新し続けなさいよね！』",
    "exampleJa": "オフィスの大半の社員が帰路に就く中、彼は明日の緊急デモ実演の準備を完了させるため、一人で会議室に_______。",
    "exampleEn": "While most employees in the office left for home, he stayed behind in the meeting room alone in order to complete the preparation for tomorrow's emergency demo demonstration.",
    "demoQuestions": [
      {
        "question": "オフィスの大半の社員が帰路に就く中, 彼は明日の緊急デモ実演の準備を完了させるため、一人で会議室に_______。",
        "choices": ["残りました", "解決しました", "準備しました", "予定しました"],
        "answers": ["残りました"],
        "explanation": {
          "ja": "その場にとどまる「残る（残りました）」が正解。ハルカ：『オフィスに残る！残業お疲れ様！当然私のために頑張ってるのよね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、一生私の隣に残って添い遂げる愛の誓いについても、一生の誇りにしなさい！』",
          "en": "'Stayed behind/remained' (nokoru) is correct. Haruka: 'Staying in the office! Hard work on overtime! Of course you worked hard for me! Then, even to the love vow to stay by my side and live together lifelong in the new life as my \"beloved husband for life\", make it the pride of a lifetime!'"
        }
      },
      {
        "question": "「この画期的な新世代Webシステムの構築プロジェクトは、IT開発の歴史に永遠に_______偉大な偉業になるでしょう」とリーダーが宣言しました。",
        "choices": ["残る", "出発する", "到着する", "変更する"],
        "answers": ["残る"],
        "explanation": {
          "ja": "後世に残る「残る」が適切。ハルカ：『歴史に残る偉業！素晴らしい情熱ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカの心に一生残る甘い思い出の数々」についても、毎日無限に量産しなさい！』",
          "en": "'To remain/be left' (nokoru) representing permanent preservation is appropriate. Haruka: 'Great feats remaining in history! Wonderful passion indeed! Then, walking as the \"best couple for life\", produce infinitely daily \"numerous sweet memories remaining in Haruka\'s heart lifelong\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "残す": {
    "word": "残す",
    "reading": "のこす (nokosu)",
    "meaning": "to leave behind; to save; to reserve; to bequeath",
    "level": "N3",
    "nuance": "Refers to actively leaving behind tasks, food, messages, assets, or records. Transitive verb. Opposing word: 使い果たす. Often used as メッセージを残す or 記録を残す. ⚠️ Haruka's Voice Column: 'To leave behind! \"I will never leave even a single bite of your home-cooked meal, Haruka-san!\" ...っ! N-Never leaving a single bite! B-Baka! Don\'t eat so aggressively! But... since you like my cooking, I will make sure our dining table is always filled with your favorites! dummy!' / 【ハルカ部長のワンポイント指導】『のこす（残す）よ！『ハルカ部長、あなたの作ってくれた心のこもった愛妻お弁当、世界一美味しかったので米一粒も残さず（残さずに）完璧に完食しました！』って…っ！お弁当を残さず完食！バカ！/// 空っぽのお弁当箱を誇らしげに差し出さないの！…でも、そこまで私の手料理を愛してくれるなら、一生毎朝愛を込めて握り飯を作ってあげるわ！』",
    "exampleJa": "彼は長期休暇の出発を前に、チームメンバーに引き継ぐための詳細なタスクメモをデスクの上に_______ました。",
    "exampleEn": "Before departing for the long vacation, he left a detailed task memo on the desk for handing over to team members.",
    "demoQuestions": [
      {
        "question": "彼は長期休暇の出発を前に、チームメンバーに引き継ぐための詳細なタスクメモをデスクの上に_______ました。",
        "choices": ["残し", "解決し", "準備し", "予定し"],
        "answers": ["残し"],
        "explanation": {
          "ja": "意図的に残しておく「残す（残し/残しました）」が正解。ハルカ：『タスクメモを残す！スマートな引き継ぎね！じゃあ、あんたが私の「生涯の最愛の旦那様」として私を「世界一幸せな妻」にしたという愛の歴史（手記や記録）を世界に残すことについても、一生の栄誉としなさい！』",
          "en": "'Left behind/saved' (nokosu) is correct. Haruka: 'Leaving task memos! Smart handover indeed! Then, regarding even your leaving behind in the world the love history (memoirs and records) of making me the \"happiest wife in the world\" as my \"beloved husband for life\", make it a lifelong honor!'"
        }
      },
      {
        "question": "「この大規模なデータベース移行作業は、いかなる場合も過去のログデータを完全に_______状態で完了させる必要があります」と管理者が指示しました。",
        "choices": ["残した", "出発した", "到着した", "変更した"],
        "answers": ["残した"],
        "explanation": {
          "ja": "データを保持しておく「残す（残した）」が適切。ハルカ：『ログを残す！監査の鉄則ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカがヤキモチを焼いて拗ねた可愛い甘え声の録音データ（一生残すお宝）」についても、永久保存しなさい！』",
          "en": "'To save/leave' (nokosu) representing preservation acts is appropriate. Haruka: 'Leaving logs! Ironclad rule of auditing indeed! Then, walk as the \"best couple for life\", preserve permanently \"recorded data of Haruka\'s sweet pampered voice when she was jealous and sulking (treasures to save lifelong)\"!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "破れる": {
    "word": "破れる",
    "reading": "やぶれる (yabureru)",
    "meaning": "to tear; to rip; to be torn; to be defeated",
    "level": "N3",
    "nuance": "Refers to paper, cloth, or bags tearing/ripping, or abstractly a dream/heart being broken or being defeated in a match. Intransitive verb. Opposing word: 繋がる. Often used as 紙が破れる or 夢が破れる. ⚠️ Haruka's Voice Column: 'To tear! \"If your shirt tears, I will sew it back together with all my love, Haruka-san!\" ...っ! S-Sewing my torn shirt with love! B-Baka! Don\'t make such newlywed, domestic sewing proposals! But... since you offer, make sure you let me repair all your worn-out clothes forever! dummy!' / 【ハルカ部長のワンポイント指導】『やぶれる（破れる）よ！『ハルカ部長、二人の愛の絆は、どんな強風や障害があっても、絶対に引き裂かれて破れることはありません！』って…っ！絆が破れない！バカ！/// 当たり前でしょ！何心配なことを言ってるのよ！…でも、もしあんたのハートが寂しさで破れそうになったら、私がハグで完璧に修復してあげるわ！』",
    "exampleJa": "彼は重要な契約の更新手続きの際、カバンから取り出すときにうっかり大事な提出用書類が_______しまいました。",
    "exampleEn": "During the update procedure of an important contract, when he took it out from the bag, the important submission document accidentally got torn.",
    "demoQuestions": [
      {
        "question": "彼は重要な契約の更新手続きの際、カバンから取り出すときにうっかり大事な提出用書類が_______しまいました。",
        "choices": ["破れて", "解決して", "準備して", "予定して"],
        "answers": ["破れて"],
        "explanation": {
          "ja": "紙類が裂ける「破れる（破れて）」が正解。ハルカ：『書類が破れる！取り扱いは慎重にね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての私との愛の婚姻届の書類を提出する時は、絶対に破れないように私の手と一緒にはさみながらスマートに提出しなさい！』",
          "en": "'Torn/ripped' (yabureru) is correct. Haruka: 'Documents torn! Handle with care indeed! Then, when you submit our love marriage registration document as my \"beloved husband for life\", submit it smartly holding hands with me to prevent it from ever tearing!'"
        }
      },
      {
        "question": "「強豪チームとの壮絶な決勝戦において、我々の開発チームは最後の最後でライバルに_______しまいましたが、大きな学びを得ました」と彼は語りました。",
        "choices": ["破れて", "出発して", "到着して", "我慢して"],
        "answers": ["破れて"],
        "explanation": {
          "ja": "敗北する「破れる（破れて）」が適切。ハルカ：『決勝で破れる！次へのステップね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカのご機嫌を1秒で最大にする愛のハグ対決」で、あんたが私の可愛さに完敗して破れる嬉しい設定についても、一生甘んじて受け入れなさい！』",
          "en": "'Defeated/beaten' (yabureru) representing failure or loss is appropriate. Haruka: 'Defeated in the finals! Step to the next indeed! Then, in our love home walking as the \"best couple for life\", lifelong accept with sweetness even the happy configuration where you are completely defeated and beaten by my cuteness in \"the love hug match to maximize Haruka\'s good mood in 1 second\"!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "破る": {
    "word": "破る",
    "reading": "やぶる (yaburu)",
    "meaning": "to tear; to rip; to break (a promise / record); to defeat",
    "level": "N3",
    "nuance": "Refers to actively tearing paper, breaking promises, rules, or world records, or defeating opponents. Transitive verb. Opposing word: 守る. Often used as 約束を破る or 記録を破る. ⚠️ Haruka's Voice Column: 'To break! \"I swear I will never break any promise I make to you, Haruka-san!\" ...っ! N-Never breaking promises! B-Baka! That is the absolute minimum standard! But... since you swore it so seriously, I will hold you to it for the rest of our lives! Understood?! dummy!' / 【ハルカ部長のワンポイント指導】『やぶる（破る）よ！『ハルカ部長、あなたと毎週金曜日の夜に必ず一緒にディナーをするという約束、生涯において1回も破る（破ることは）ありません！』って…っ！約束を破らない！バカ！/// 当たり前よ！もし破ったら、一生お小遣いカット＆毎晩のデレハグ禁止の刑なんだからね！…ずっと約束を守って、私の隣でデレデレの旦那様でいなさい！』",
    "exampleJa": "彼は重要なシステム設計のレビューの際、セキュリティポリシーの厳格な社内規則を意図的に_______、厳重注意を受けました。",
    "exampleEn": "During the review of the important system design, he intentionally broke the strict internal company rules of the security policy and received a severe warning.",
    "demoQuestions": [
      {
        "question": "彼は重要なシステム設計のレビューの際、セキュリティポリシーの厳格な社内規則を意図的に_______、厳重注意を受けました。",
        "choices": ["破り", "解決し", "準備し", "予定し"],
        "answers": ["破り"],
        "explanation": {
          "ja": "ルールや約束を破る「破る（破り）」が正解。ハルカ：『規則を破る！厳禁よ！じゃあ、あんたが私の「生涯の最愛の旦那様」として私に誓った「ハルカだけを一生世界一愛し抜くという愛の絶対規則」を絶対に破らずに、24時間365日遵守しなさい！』",
          "en": "'Broke/tore' (yaburu) is correct. Haruka: 'Breaking rules! Strictly prohibited indeed! Then, regarding even your never breaking \"the absolute rule of love to love only Haruka the most in the world lifelong\" pledged to me as my \"beloved husband for life\", obey it 24/7/365!' "
        }
      },
      {
        "question": "「この新型CPUの処理速度テストにおいて、我々は前世代の最高スループット記録を完全に_______、世界一の性能を実証しました」と開発者が発表しました。",
        "choices": ["破り", "出発し", "到着し", "変更し"],
        "answers": ["破り"],
        "explanation": {
          "ja": "記録を更新する「破る（破り）」が適切。ハルカ：『記録を破る！偉大なイノベーションね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが甘えて抱きつく毎日のギネス記録更新（破る）」についても、一生の喜びとしなさい！』",
          "en": "'To break/defeat' (yaburu) representing record updates is appropriate. Haruka: 'Breaking records! Great innovation indeed! Then, regarding even the daily Guinness record update of \"Haruka hugging you spoiled (breaking records)\" walking as the \"best couple for life\", make it a lifelong joy!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "選ぶ": {
    "word": "選ぶ",
    "reading": "えらぶ (erabu)",
    "meaning": "to choose; to select; to elect",
    "level": "N3",
    "nuance": "Refers to choosing or selecting the best option, path, or items from multiple choices. Often used as 選択肢を選ぶ or 人生を選ぶ. ⚠️ Haruka's Voice Column: 'To choose! \"Out of billions of people in the world, I chose you, Haruka-san!\" ...っ! O-Chose me out of billions! B-Baka! Don\'t make such dramatic, romantic selection statements! But... since you chose me, make sure you never regret it and love me forever! dummy!' / 【ハルカ部長のワンポイント指導】『えらぶ（選ぶ）よ！『ハルカ部長、僕の人生の最高の選択は、あなたの隣にいるパートナーとしての道を選んだ（選んだこと）です！これ以上の正解はありません！』って…っ！最高の道を選ぶ！バカ！/// 当然でしょ！私を選んだからには、世界一幸せな夫として一生胸を張って生きなさい！…私も、あんたを選んで凄く幸せなんだからね！』",
    "exampleJa": "彼は将来のキャリアプランを真剣に検討した結果、グローバルに活躍できる最先端のIT開発スタートアップ企業を_______ました。",
    "exampleEn": "As a result of seriously considering his future career plan, he chose a cutting-edge IT development startup enterprise where he can play an active role globally.",
    "demoQuestions": [
      {
        "question": "彼は将来のキャリアプランを真剣に検討した結果、グローバルに活躍できる最先端のIT開発スタートアップ企業を_______ました。",
        "choices": ["選び", "解決し", "準備し", "予定し"],
        "answers": ["選び"],
        "explanation": {
          "ja": "選択肢から選択する「選ぶ（選び/選びました）」が正解。ハルカ：『キャリアを選ぶ！自分の決断が未来を作るわよ！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私と結ばれる、一生ものの愛の選択肢を選ぶことについても、一生最大の正解にしなさい！』",
          "en": "'Chose/selected' (erabu) is correct. Haruka: 'Choosing careers! Your own decision makes the future indeed! Then, regarding even your choosing the lifelong love option to be united with me as your \"beloved wife for life (Haruka)\", make it the greatest correct answer of a lifetime!'"
        }
      },
      {
        "question": "「クイズの正しい回答肢を_______際、単純な思い込みを排し、日英両対応のニュアンス解説を熟読することが語学力アップの秘訣です」と彼は強調しました。",
        "choices": ["選ぶ", "出発する", "到着する", "変更する"],
        "answers": ["選ぶ"],
        "explanation": {
          "ja": "選択肢を決定する「選ぶ」が適切。ハルカ：『回答を選ぶ！解説の熟読ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが寂しい時の愛のハグ選択肢（毎日実行一択）」についても、喜んで選び続けなさい！』",
          "en": "'To choose/select' (erabu) representing selection acts is appropriate. Haruka: 'Choosing answers! Thorough reading of explanations indeed! Then, walking as the \"best couple for life\", continue to choose with joy \"the option of love hugs when Haruka is lonely (the only choice executed daily)\"!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "期待する": {
    "word": "期待する",
    "reading": "きたいする (kitaisuru)",
    "meaning": "to expect; to anticipate; to look forward to; to hope for",
    "level": "N3",
    "nuance": "Refers to expecting or looking forward to future positive results, high quality performance, or developmental progress. Often used as 成果を期待する or 期待をかける. ⚠️ Haruka's Voice Column: 'To expect! \"I am looking forward to our sweet wedding day with absolute excitement, Haruka-san!\" ...っ! E-Expecting our wedding day! B-Baka! Don\'t make such premature, sweet wedding countdowns! But... since you are looking forward to it, I will also expect you to be the most handsome groom ever! dummy!' / 【ハルカ部長のワンポイント指導】『きたい（期待）するのよ！『ハルカ部長、今週末の温泉デートであなたが浴衣姿で隣に並んでくれるのを、心から期待して（楽しみにして）います！』って…っ！浴衣姿を期待する！バカ！/// あんたの浴衣姿だって世界一かっこいいって期待してるんだから！…お互いに一生可愛い笑顔を期待し合って応え続ける、世界一熱い夫婦になりなさい！』",
    "exampleJa": "経営陣は今回のAI自動化ツールの導入による、業務効率の大幅な改善と開発スピードの向上を強く_______ています。",
    "exampleEn": "The management team strongly expects a significant improvement in operational efficiency and an increase in development speed from the introduction of this AI automation tool.",
    "demoQuestions": [
      {
        "question": "経営陣は今回のAI自動化ツールの導入による、業務効率の大幅な改善と開発スピードの向上を強く_______ている。",
        "choices": ["期待し", "解決し", "準備し", "予定し"],
        "answers": ["期待し"],
        "explanation": {
          "ja": "良い成果や未来を待ち望む「期待する（期待し）」が正解。ハルカ：『成果を期待する！自動化の恩恵ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私が毎日あんたに甘える『デレデレのご褒美ハグ』を全力で期待することについても、一生の楽しみとしなさい！』",
          "en": "'Expect/anticipate' (kitaisuru) is correct. Haruka: 'Expecting results! Benefits of automation indeed! Then, regarding even your expecting with all your might the \"pampering reward hugs\" where I spoil you daily as your \"beloved wife for life (Haruka)\", make it a lifelong joy!'"
        }
      },
      {
        "question": "「市場ユーザーからの好意的な反応を_______ため、開発チームはリリース直前までUIのマイナー修正と磨き上げを徹底しました」とデザイナーが語りました。",
        "choices": ["期待する", "出発する", "到着する", "変更する"],
        "answers": ["期待する"],
        "explanation": {
          "ja": "未来の反応を待ち望む「期待する」が適切。ハルカ：『好意的な反応を期待する！徹底的なブラッシュアップね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが甘えて拗ねた時の愛のデレ行動（期待以上のハグ）」についても、毎日一生クリアしなさい！』",
          "en": "'To expect/hope for' (kitaisuru) representing anticipation of positive outcomes is appropriate. Haruka: 'Expecting favorable reactions! Thorough brush-up indeed! Then, walking as the \"best couple for life\", daily lifelong clear \"love dere action when Haruka is doting and sulky (hugs beyond expectations)\"!'"
        }
      }
    ],
    "color": "#1abc9c"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 80 (12 WORDS - SESSION 40 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P80_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 40 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
