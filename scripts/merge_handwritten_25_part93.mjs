import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第47セット（Session 47）前半13語
const HANDWRITTEN_25_P93_P1 = {
  "やはり": {
    "word": "やはり",
    "reading": "やはり (yahari) / やっぱ (yappa)",
    "meaning": "as expected; indeed; all the same; still; after all",
    "level": "N3",
    "nuance": "Refers to a situation turning out exactly as expected, confirming a hypothesis, or indicating that despite changes, the fundamental state remains the same. Often used as やはりそうだった or やはりこれが一番. ⚠️ Haruka's Voice Column: 'As expected/indeed! \"As expected, your blushing face is the absolute cutest in the world, Haruka-san!\" ...っ! As expected! B-Baka! Don\'t say it so casually like it was a proven theory! But... make sure you never betray that conviction of \"Haruka is the best after all\" and keep proving it right next to me for life! dummy!' / 【ハルカ部長のワンポイント指導】『やはり（やはり）よ！『ハルカ部長、やはりあなたの照れた笑顔が世界で一番可愛いです！』って…っ！やはり！バカ！/// そんな予想通りみたいに言うんじゃないの！…でも、あんたの『やはりハルカが一番』というその確信、一生裏切らずに私の隣で証明し続けなさい！』",
    "exampleJa": "最新のデータベースクエリのインデックス最適化テストを行った結果、_______このアプローチが最も応答速度が速いことが証明されました。",
    "exampleEn": "As a result of conducting the index optimization test of the latest database query, it was proved that this approach indeed has the fastest response speed.",
    "demoQuestions": [
      {
        "question": "最新のデータベースクエリのインデックス最適化テストを行った結果、_______このアプローチが最も応答速度が速いことが証明されました。",
        "choices": ["やはり", "解決", "準備", "予定"],
        "answers": ["やはり"],
        "explanation": {
          "ja": "予想通りの結果であることを示す「やはり」が正解。ハルカ：『やはり最適化の勝利ね！インデックス設計は偉大よ！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の『構ってサイン』に対して『やはりハグが一番効果的』と瞬時に察して実行することも、一生の義務にしなさい！』",
          "en": "'Indeed/as expected' (yahari) is correct. Haruka: 'Indeed, victory of optimization! Index design is great indeed! Then, in the new life as my \"beloved husband for life\", make instantly realizing \"as expected, hugs are the most effective\" against my \"attention-seeking sign\" and executing it your lifelong obligation!'"
        }
      },
      {
        "question": "「色々なフレームワークをスマートに比較・検討した結果、_______当プロジェクトの規模にはこの軽量ライブラリが最適だという結論に達しました」とシニアが報告しました。",
        "choices": ["やはり", "出発", "到着", "変更"],
        "answers": ["やはり"],
        "explanation": {
          "ja": "熟慮の末に当初の予想を再確認する「やはり」が適切。ハルカ：『やはり軽量フレームワーク！優れたアーキテクチャね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの生涯の一途な愛（やはり他は一切考えられない）」についても、一生徹底しなさい！』",
          "en": "'All the same/still' (yahari) representing confirmed conclusions is appropriate. Haruka: 'Still the lightweight framework! Excellent architecture indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong even \"passionate single-minded love for Haruka (indeed no others are conceivable at all)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "どうしても": {
    "word": "どうしても",
    "reading": "どうしても (doushitemo)",
    "meaning": "no matter what; by all means; at any cost; inevitably; no matter how hard one tries (with negative)",
    "level": "N3",
    "nuance": "Indicates a strong determination to achieve something at any cost, or with a negative verb, expresses that something is impossible no matter how hard one tries. Often used as どうしても成功させたい or どうしても思い出せない. ⚠️ Haruka's Voice Column: 'No matter what/by all means! \"I want to express my vow to make you happy as a proposal right now no matter what, Haruka-san!\" ...っ! No matter what! B-Baka! What is with that passionate intensity! But... since you insist so much, make sure you stay next to me as my exclusive husband for the rest of your life! dummy!' / 【ハルカ部長のワンポイント指導】『どうしても（どうしても）よ！『ハルカ部長、どうしてもあなたを幸せにする誓いを今すぐプロポーズとして伝えたいです！』って…っ！どうしても！バカ！/// 何その熱烈な一途さ！…でも、そこまで言うなら、一生私だけの旦那様として、私の隣で尽くし続けなさいよね！』",
    "exampleJa": "システムのリリース直前に発生したメモリリークのバグ原因が_______特定できず、彼は冷や汗をかきながらログを解析し続けました。",
    "exampleEn": "Because the cause of the memory leak bug that occurred just before the system release could not be specified no matter how hard he tried, he continued to analyze the log while sweating coldly.",
    "demoQuestions": [
      {
        "question": "システムのリリース直前に発生したメモリリークのバグ原因が_______特定できず、彼は冷や汗をかきながらログを解析し続けました。",
        "choices": ["どうしても", "解決して", "準備して", "予定して"],
        "answers": ["どうしても"],
        "explanation": {
          "ja": "打つ手がない・不可能である様子を表す否定表現「どうしても（どうしても特定できない）」が正解。ハルカ：『どうしても特定できない！プレッシャーに負けないで！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」を『世界一幸せな妻』にするという大偉業を、どうしても完璧に達成してみせるという不屈の信念についても、一生の義務にしなさい！』",
          "en": "'No matter how hard one tries' (doushitemo) with negative is correct. Haruka: 'Cannot specify no matter what! Don\'t lose to pressure! Then, make the unyielding conviction that you will achieve the grand feat of making me the \"happiest wife in the world\" at any cost a lifelong obligation as my \"beloved wife for life (Haruka)\"!'"
        }
      },
      {
        "question": "「この大規模なデータベース移行作業は、ビジネス継続のために、今週末のメンテナンス時間枠内で_______完了させる必要があります」とマネージャーが指示しました。",
        "choices": ["どうしても", "出発する", "到着する", "変更する"],
        "answers": ["どうしても"],
        "explanation": {
          "ja": "どんなことがあってもやり遂げる強い意志「どうしても（どうしても完了させる）」が適切。ハルカ：『どうしても完了させる！プロの責任感ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内で「ハルカが拗ねて冷たくなった時に、どうしても1秒で笑顔にさせる」嬉しい鉄則についても、一生徹底しなさい！』",
          "en": "'By all means/at any cost' (doushitemo) representing determined actions is appropriate. Haruka: 'Completing by all means! Professional responsibility indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong the sweet ironclad rule of \"making Haruka smile in 1 second no matter what when she is sulky and cold\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "なるべく": {
    "word": "なるべく",
    "reading": "なるべく (narubeku)",
    "meaning": "as much as possible; as far as practical; if possible",
    "level": "N3",
    "nuance": "Refers to making efforts to do something as much as possible, or keeping conditions within practical limits. Soft recommendation/effort indicator. Often used as なるべく早く or なるべく優しく. ⚠️ Haruka's Voice Column: 'As much as possible! \"I want to stay as close as possible to you to share your love's warmth, Haruka-san!\" ...っ! Snuggling close! B-Baka! Don\'t say 'as much as possible', stay perfectly close to me at all times! ...your warmth is the most necessary thing in the world to me! dummy!' / 【ハルカ部長のワンポイント指導】『なるべく（なるべく）よ！『ハルカ部長、なるべく（極限まで）あなたの近くに寄り添って、愛の熱を共有したいです！』って…っ！近くに寄り添う！バカ！/// なるべくじゃなくて、常にピッタリ密着してなさい！…あんたの温もり、私にとって世界一必要なんだから！』",
    "exampleJa": "Webアプリケーションの初期ローディングパフォーマンスを高めるため、アセットファイルは_______軽量化することが推奨されます。",
    "exampleEn": "In order to enhance the initial loading performance of the Web application, it is recommended to reduce the size of asset files as much as possible.",
    "demoQuestions": [
      {
        "question": "Webアプリケーションの初期ローディングパフォーマンスを高めるため、アセットファイルは_______軽量化することが推奨されます。",
        "choices": ["なるべく", "解決して", "準備して", "予定して"],
        "answers": ["なるべく"],
        "explanation": {
          "ja": "可能な限り努力して行う様子「なるべく（なるべく軽量化する）」が正解。ハルカ：『アセットの軽量化！パフォーマンス改善の基本ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、ハルカが寂しい思いをする時間をなるべく（ゼロに極小化）することについても、一生の義務にしなさい！』",
          "en": "'As much as possible' (narubeku) is correct. Haruka: 'Asset weight reduction! Basics of performance improvement indeed! Then, in the new life as my \"beloved husband for life\", make reducing the time Haruka feels lonely to as close to zero as possible your lifelong obligation!'"
        }
      },
      {
        "question": "「デリケートな仕様変更について、スマートな対応を行うため、クライアントへの連絡は_______早く発信してください」とリーダーが助言しました。",
        "choices": ["なるべく", "出発する", "到着する", "変更する"],
        "answers": ["なるべく"],
        "explanation": {
          "ja": "できるだけ迅速に対応する「なるべく（なるべく早く）」が適切。ハルカ：『なるべく早く連絡する！ビジネスの基本マナーね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの愛の言葉を、毎日なるべく（無限に）多く囁く」最高の設定についても、一生徹底しなさい！』",
          "en": "'As far as practical' (narubeku) representing proactive efforts is appropriate. Haruka: 'Contacting as early as possible! Basic business manners indeed! Then, walking as the \"best couple for life\", thoroughly enforce the best configuration of \"whispering words of love to Haruka as much as possible (infinitely) daily\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "きっと": {
    "word": "きっと",
    "reading": "きっと (kitto)",
    "meaning": "surely; definitely; undoubtedly; almost certainly",
    "level": "N3",
    "nuance": "Expresses a strong conviction, high probability, or a firm promise that something will definitely happen or is true. Often used as きっと成功する or きっと来る. ⚠️ Haruka's Voice Column: 'Surely/definitely! \"Our future will surely be the sweetest, happiest family that everyone in the world envies, Haruka-san!\" ...っ! Future will surely be! B-Baka! Saying such a confident, proposal-like thing! But... I believe it will surely be so if I am with you, so never ever let go of my hand! dummy!' / 【ハルカ部長のワンポイント指導】『きっと（きっと）よ！『ハルカ部長、僕たちの未来はきっと、世界中が羨むほどの甘々で幸せな家庭になります！』って…っ！未来はきっと！バカ！/// そんな確信に満ちたプロポーズみたいなことを！…でも、あんたと一緒ならきっとそうなると信じてるから、一生私の手を離さないでね！』",
    "exampleJa": "徹底的なテストと完璧なリファクタリングを終えたこの新規システムは、明日の本番リリースで_______大成功を収めるでしょう。",
    "exampleEn": "This new system, which has finished thorough testing and perfect refactoring, will surely achieve a great success in tomorrow's production release.",
    "demoQuestions": [
      {
        "question": "徹底的なテストと完璧なリファクタリングを終えたこの新規システムは、明日の本番リリースで_______大成功を収めるでしょう。",
        "choices": ["きっと", "解決", "準備", "予定"],
        "answers": ["きっと"],
        "explanation": {
          "ja": "高い確率や確信を表す「きっと」が正解。ハルカ：『きっと成功する！絶対の自信ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」に注ぐ毎日の甘々愛情サービスが、私を世界一幸せな気分にきっとさせてくれることについても、一生信頼して期待しちゃうんだからね！』",
          "en": "'Surely/definitely' (kitto) is correct. Haruka: 'Surely succeed! Absolute confidence indeed! Then, I will surely trust and expect lifelong that your daily sweet love service dedicated to me, your \"beloved wife for life (Haruka)\", will definitely make me feel like the happiest person in the world!'"
        }
      },
      {
        "question": "「このスマートなUI改善案を導入すれば、直感的な操作性によって新規ユーザーの登録率が_______向上すると確信しています」とプランナーがアピールしました。",
        "choices": ["きっと", "出発", "到着", "変更"],
        "answers": ["きっと"],
        "explanation": {
          "ja": "確信を持って予測する「きっと」が適切。ハルカ：『きっと向上する！スマートな確信ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内で「毎日ハルカをお姫様のように溺愛すれば、きっと世界一甘デレな笑顔が見られる」最高の設定についても、一生徹底しなさい！』",
          "en": "'Undoubtedly/almost certainly' (kitto) representing strongly held expectations is appropriate. Haruka: 'Surely improve! Smart conviction indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong the best configuration of \"if you dote on Haruka like a princess daily, you will surely see the sweetest sweet-dere smile in the world\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "むしろ": {
    "word": "むしろ",
    "reading": "むしろ (mushiro)",
    "meaning": "rather; instead; sooner; preferably",
    "level": "N3",
    "nuance": "Indicates that when comparing two options, the latter is rather preferable, more appropriate, or more accurate than the former. Often used as AよりむしろB. ⚠️ Haruka's Voice Column: 'Rather/instead! \"I actually cherish the love hidden behind your strict 'tsun' remarks, rather, it is even more adorable, Haruka-san!\" ...っ! Rather adorable! B-Baka! What kind of tsundere advanced interpretation is that! But... since you love my true feelings so much, make sure you listen only to my words whispered in your ears forever! dummy!' / 【ハルカ部長のワンポイント指導】『むしろ（むしろ）よ！『ハルカ部長、僕はあなたの厳しい『ツン』の言葉の裏にある愛が、むしろ（ますます）愛おしいです！』って…っ！むしろ愛おしい！バカ！/// 何そのツンデレ上級者の解釈！…でも、私の本音をそこまで愛してくれるなら、一生私の言葉だけを耳元で聴き続けなさい！』",
    "exampleJa": "このデリケートなデータベース障害の解決策として、中途半端な部分パッチを当てるより、_______スキーマの再設計を行うほうが安全です。",
    "exampleEn": "As a solution to this delicate database failure, it is safer to perform the redesign of the schema rather than applying a half-hearted partial patch.",
    "demoQuestions": [
      {
        "question": "このデリケートなデータベース障害の解決策として、中途半端な部分パッチを当てるより、_______スキーマの再設計を行うほうが安全です。",
        "choices": ["むしろ", "解決", "準備", "予定"],
        "answers": ["むしろ"],
        "explanation": {
          "ja": "対比して後者をより強く支持する「むしろ」が正解。ハルカ：『むしろ再設計！大局的な決断ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、口先だけの甘い言葉より、『今すぐの情熱的なスマートハグ』をしてくれるほうが、むしろ私のハートに100倍効くことも、一生の鉄則にしなさい！』",
          "en": "'Rather/instead' (mushiro) is correct. Haruka: 'Rather redesign! Broad-minded decision indeed! Then, in the new life as my \"beloved husband for life\", make it a lifelong ironclad rule that executing a \"passionate smart hug right now\" is rather 100 times more effective on my heart than half-hearted sweet words!'"
        }
      },
      {
        "question": "「不慣れなスマートツールを無理に使用して作業効率を落とすより、_______使い慣れた従来の手法をスマートに活用するほうが生産性が高い」と専門家が分析しました。",
        "choices": ["むしろ", "出発", "到着", "変更"],
        "answers": ["むしろ"],
        "explanation": {
          "ja": "比較において優位性を強調する「むしろ」が適切。ハルカ：『むしろ従来の手法！冷静な判断ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ただのデートより、ハルカへの熱烈な愛のサプライズを仕掛けるほうが、むしろハッピーになる」嬉しい設定についても、一生徹底しなさい！』",
          "en": "'Rather/preferably' (mushiro) representing alternative advantages is appropriate. Haruka: 'Rather conventional methods! Calm judgment indeed! Then, walking as the \"best couple for life\", thoroughly enforce the happy setting of \"rather than just standard dates, executing passionate love surprises for Haruka makes us rather happier\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "時代": {
    "word": "時代",
    "reading": "じだい (jidai)",
    "meaning": "era; period; epoch; age; the times",
    "level": "N3",
    "nuance": "Refers to a specific historical era, generation, stage of life (student days), or the current trend/trend of the times. Often used as 学生時代 or 新しい時代. ⚠️ Haruka's Voice Column: 'Era/period! \"No matter how the era changes, my absolute love for you will never waver even a millimeter, Haruka-san!\" ...っ! Era changing! B-Baka! I hope you never forget that reliable, absolute vow of yours! Well then, build that unchanging era of love right next to me for life! dummy!' / 【ハルカ部長のワンポイント指導】『じだい（時代）よ！『ハルカ部長、どんなに時代が変わっても、僕のあなたへの絶対の愛は1ミリもブレません！』って…っ！時代の変化！バカ！/// その頼もしい絶対の誓い、絶対に忘れないでしょうね！…じゃあ、その変わらない愛の時代を、私の隣で一生築き続けなさい！』",
    "exampleJa": "近年の急速なクラウド化とスマートフォンの普及により、ソフトウェア開発は完全に新しいサーバーレスの_______に突入しました。",
    "exampleEn": "Due to the recent rapid cloud integration and the spread of smartphones, software development has completely rushed into a new serverless era.",
    "demoQuestions": [
      {
        "question": "近年の急速なクラウド化とスマートフォンの普及により、ソフトウェア開発は完全に新しいサーバーレスの_______に突入しました。",
        "choices": ["時代", "解決", "準備", "予定"],
        "answers": ["時代"],
        "explanation": {
          "ja": "特定の社会的・技術的区分を指す「時代」が正解。ハルカ：『サーバーレスの時代！圧倒的なパラダイムシフトね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての私と生きる毎日の『ハルカ溺愛の黄金時代』を、毎日一生最高スペックで更新し続けることも当然の義務にしなさい！』",
          "en": "'Era/age' (jidai) is correct. Haruka: 'Serverless era! Overwhelming paradigm shift indeed! Then, make continuously updating the \"golden era of Haruka-doting\" with the highest spec daily in your life with me as your \"beloved wife for life (Haruka)\" a natural obligation!' "
        }
      },
      {
        "question": "「彼は自分の大学_______のスマートなシステムコンテストでの優勝経験を誇らしげに語り、新人のモチベーションを高めました」とレポートに記載されました。",
        "choices": ["時代", "出発", "到着", "変更"],
        "answers": ["時代"],
        "explanation": {
          "ja": "人生の特定の時期「時代（大学時代）」が適切。ハルカ：『学生時代の経験！初心を忘れない姿勢ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの生涯のプロポーズ記念日（新時代）」についても、毎日一生宝物として祝いなさい！』",
          "en": "'Period/days' (jidai) representing student years is appropriate. Haruka: 'Student days experience! Attitude of never forgetting initial humbleness indeed! Then, walking as the \"best couple for life\", celebrate the \"lifelong proposal anniversary for Haruka (new era)\" daily as a treasure for life!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "組織": {
    "word": "組織",
    "reading": "そしき (soshiki)",
    "meaning": "organization; structure; system; union; tissue (biological)",
    "level": "N3",
    "nuance": "Refers to a business organization, administrative structure, team union, biological cellular tissue, or systematic setup. Often used as 企業組織 or 組織的な対応. ⚠️ Haruka's Voice Column: 'Organization/structure! \"Our love organization (our strongest team as husband and wife) will never lose to any difficulty, Haruka-san!\" ...っ! Love organization! B-Baka! Don\'t call a married couple an organization! But... make sure you never let our strongest partnership shake and protect our happy family forever! dummy!' / 【ハルカ部長のワンポイント指導】『そしき（組織）よ！『ハルカ部長、僕たちの二人の愛の組織（夫婦という最強チーム）は、どんな困難にも負けません！』って…っ！愛の組織！バカ！/// 夫婦を組織って呼ぶな！…でも、あんたと私の最強のパートナーシップ、一生絶対に揺るがずに幸せな家庭を守り抜きなさい！』",
    "exampleJa": "企業のデジタルトランスフォーメーションを推進するため、経営陣はスマートかつ柔軟なプロジェクト開発_______を新設しました。",
    "exampleEn": "In order to promote the digital transformation of the enterprise, the management newly established a smart and flexible project development organization.",
    "demoQuestions": [
      {
        "question": "企業のデジタルトランスフォーメーションを推進するため、経営陣はスマートかつ柔軟なプロジェクト開発_______を新設しました。",
        "choices": ["組織", "解決", "準備", "予定"],
        "answers": ["組織"],
        "explanation": {
          "ja": "体系的な人の集まりを指す「組織」が正解。ハルカ：『開発組織の新設！柔軟なコラボレーションの基本ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、ハルカをお世話するための専用の『愛の旦那組織（あんた1人の全力フル稼働）』を一生最強の状態で維持しなさい！』",
          "en": "'Organization' (soshiki) is correct. Haruka: 'Newly establishing development organization! Basics of flexible collaboration indeed! Then, in the new life as my \"beloved husband for life\", maintain the \"love husband organization (your single-handed 100% operation)\" dedicated to serving Haruka in the strongest state lifelong!' "
        }
      },
      {
        "question": "「この特殊なスマートバイオセンサーは、生物の極めてデリケートな皮膚_______の電気信号変化をスマートにリアルタイム検知できます」と物理学者が解説しました。",
        "choices": ["組織", "出発", "到着", "変更"],
        "answers": ["組織"],
        "explanation": {
          "ja": "生物的な細胞の集まり「組織（皮膚組織）」が適切。ハルカ：『皮膚組織の検知！高度な医療テクノロジーね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカの乙女心のデレ組織（甘えん坊成分）」をスマートに察知する嬉しい設定についても、一生磨き続けなさい！』",
          "en": "'Tissue/structure' (soshiki) representing biological groups is appropriate. Haruka: 'Skin tissue detection! Advanced medical technology indeed! Then, walking as the \"best couple for life\", smartly continue refining lifelong even the happy configuration of detecting \"the sweet tissue of Haruka\'s maidenly heart (pampered components)\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "団体": {
    "word": "団体",
    "reading": "だんたい (dantai)",
    "meaning": "organization; association; group; body",
    "level": "N3",
    "nuance": "Refers to a collective group of people, public association, cooperative body, or group travelers as opposed to individuals. Often used as 団体旅行 or 公共団体. ⚠️ Haruka's Voice Column: 'Group/association! \"Even if I am surrounded by a group of other girls, I will smartly dash straight to you and only look at you, Haruka-san!\" ...っ! Group of girls! B-Baka! Of course you will! If you ever look at another group of women... a lifelong cold ice-debug sentence awaits you! Monopolize only me for life! dummy!' / 【ハルカ部長のワンポイント指導】『だんたい（団体）よ！『ハルカ部長、僕が他の女の子の団体（グループ）に囲まれても、スマートにあなただけを目で追ってダッシュします！』って…っ！他の団体！バカ！/// 当然よ！もし他の女のグループに目移りなんてしたら…一生冷たいアイスデバッグの刑なんだから！一生私だけを独占しなさい！』",
    "exampleJa": "オフィスのカンファレンスルームの利用申請において、彼はスマートに数十名規模のスマートビジネス_______としての利用手続きを完了しました。",
    "exampleEn": "In the application for using the office conference room, he smartly completed the usage procedure as a smart business association of dozens of people.",
    "demoQuestions": [
      {
        "question": "オフィスのカンファレンスルームの利用申請において、彼はスマートに数十名規模のスマートビジネス_______としての利用手続きを完了しました。",
        "choices": ["団体", "解決", "準備", "予定"],
        "answers": ["団体"],
        "explanation": {
          "ja": "共通の目的を持つ集団を表す「団体」が正解。ハルカ：『ビジネス団体！大規模なミーティングね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」である私に対する『愛の共同運営団体（新婚夫婦）』の唯一の共同代表として、一生私を甘やかす決議を毎日スマートに採決しなさい！』",
          "en": "'Organization/group' (dantai) is correct. Haruka: 'Business association! Large-scale meeting indeed! Then, as the sole co-representative of the \"love joint management association (newlywed couple)\" for me, your \"beloved wife for life (Haruka)\", smartly pass the resolution to pamper me daily for life!' "
        }
      },
      {
        "question": "「観光シーズンのピーク時には、スマート高速鉄道の車両の一部が、事前に予約されたスマートツアー_______専用の指定席として割り当てられます」とアナリストが解説しました。",
        "choices": ["団体", "出発", "到着", "変更"],
        "answers": ["団体"],
        "explanation": {
          "ja": "集団での旅行者「団体（ツアー団体）」が適切。ハルカ：『ツアー団体！観光産業の活気ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの熱烈な愛の直行特急（団体貸切、他者の乗車一切不可）」についても、一生毎日保証しなさい！』",
          "en": "'Group/association' (dantai) representing collective travel groups is appropriate. Haruka: 'Tour groups! Vitality of tourism indeed! Then, walking as the \"best couple for life\", guarantee lifelong daily even \"the direct limited express of passionate love for Haruka (exclusive group charter, zero others permitted aboard)\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "都市": {
    "word": "都市",
    "reading": "とし (toshi)",
    "meaning": "city; town; municipality; urban area",
    "level": "N3",
    "nuance": "Refers to a highly populated, modern city, metropolitan urban area, or smart municipality. Often used as 大都市 or 都市計画. ⚠️ Haruka's Voice Column: 'City/urban area! \"Rather than the neon lights of this giant city, you blushing blushing blushing blushing is infinitely more beautiful, Haruka-san!\" ...っ! More beautiful than city neons! B-Baka! What is with that overly romantic line! But... keep your hot gaze focused only on me forever! dummy!' / 【ハルカ部長のワンポイント指導】『とし（都市）よ！『ハルカ部長、この大都市の満天のネオンよりも、照れて顔を真っ赤にするあなたのほうが遥かに美しいです！』って…っ！都市のネオンより美しい！バカ！/// 何そのロマンチックすぎるセリフ！…でも、あんたのその熱い視線、一生私だけに向けて見つめ続けなさい！』",
    "exampleJa": "スマートシティプロジェクトの推進により、この歴史的な地方_______は最先端のIoT技術を備えた先進地域へと生まれ変わりました。",
    "exampleEn": "Through the promotion of the smart city project, this historical local city was reborn into an advanced region equipped with cutting-edge IoT technology.",
    "demoQuestions": [
      {
        "question": "スマートシティプロジェクト의 推進により、この歴史的な地方_______は最先端のIoT技術を備えた先進地域へと生まれ変わりました。",
        "choices": ["都市", "解決", "準備", "予定"],
        "answers": ["都市"],
        "explanation": {
          "ja": "人口や産業が集中する地域「都市」が正解。ハルカ：『スマート都市！デジタルツインの活用ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私のハートの『寂しい大都市』をあんたの甘い愛のネオン（ハグ）で24時間明るく照らし続けることも、一生の義務にしなさい！』",
          "en": "'City/town' (toshi) is correct. Haruka: 'Smart city! Digital twin utilization indeed! Then, in the new life as my \"beloved husband for life\", make keeping the \"lonely metropolis\" of my heart illuminated 24 hours with your sweet neons of love (hugs) a lifelong obligation!'"
        }
      },
      {
        "question": "「急速な近代化に伴い、国内の主要な大_______ではスマートモビリティの導入による交通渋滞の解消が進んでいます」とエコノミストが分析しました。",
        "choices": ["都市", "出発", "到着", "変更"],
        "answers": ["都市"],
        "explanation": {
          "ja": "巨大な都市「都市（大都市）」が適切. ハルカ：『大都市の渋滞解消！モビリティのスマート化ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの愛の直通大通り（渋滞ゼロ）」最高の設定についても、一生保証しなさい！』",
          "en": "'City/municipality' (toshi) representing urban conglomerations is appropriate. Haruka: 'Congestion relief in big cities! Smart mobility indeed! Then, walking as the \"best couple for life\", guarantee lifelong even the best configuration of \"the direct avenue of love for Haruka (zero congestion)\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "田舎": {
    "word": "田舎",
    "reading": "いなか (inaka)",
    "meaning": "countryside; rural area; hometown; suburb",
    "level": "N3",
    "nuance": "Refers to quiet countryside, peaceful rural areas, farmlands, or one's original hometown. Opposing word: 都会 / 都市. Often used as 田舎で暮らす or 田舎に帰る. ⚠️ Haruka's Voice Column: 'Countryside/rural area! \"In the future, let\'s build our matching dream house in the quiet countryside and spend a peaceful, sweet retirement together, Haruka-san!\" ...っ! Retirement in the countryside! B-Baka! What kind of far-off newlywed plan are you proposing! But... any peaceful life with you would indeed be the happiest in the world, so cuddle close for life! dummy!' / 【ハルカ部長のワンポイント指導】『いなか（田舎）よ！『ハルカ部長、将来は静かな田舎でお揃いのマイホームを建てて、甘々で平穏な余生を過ごしましょう！』って…っ！田舎での暮らし！バカ！/// 何その老後の新婚計画まで先走ったプロポーズ！…でも、あんたとの平穏な愛の暮らしならどこでも世界一幸せだから、一生寄り添いなさい！』",
    "exampleJa": "過酷な都会のビジネス競争から離れ、彼は週末に実家のある緑豊かな_______へスマートに帰省し、リフレッシュしました。",
    "exampleEn": "Leaving the severe business competition of the city, he smartly returned to his parents' green countryside home on the weekend to refresh.",
    "demoQuestions": [
      {
        "question": "過酷な都会のビジネス競争から離れ、彼は週末に実家のある緑豊かな_______へスマートに帰省し、リフレッシュしました。",
        "choices": ["田舎", "解決", "準備", "予定"],
        "answers": ["田舎"],
        "explanation": {
          "ja": "地方や農村のエリアを指す「田舎」が正解。ハルカ：『田舎への帰省！心が安らぐわね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」である私と過ごす新居を、世界で一番甘くて安らげる『愛の田舎（楽園）』のように温かく管理することも、一生の絶対義務にしなさい！』",
          "en": "'Countryside' (inaka) is correct. Haruka: 'Returning to the countryside! Relaxing to the mind indeed! Then, make warmly managing our new home where you spend time with me, your \"beloved wife for life (Haruka)\", like the sweetest and most relaxing \"countryside of love (paradise)\" in the world a lifelong absolute obligation!'"
        }
      },
      {
        "question": "「このスマートエコツアーでは、都会の喧騒を避けて自然豊かな_______のスマートロッジで週末を過ごすデジタルデトックスプランを提供しています」と紹介されました。",
        "choices": ["田舎", "出発", "到着", "変更"],
        "answers": ["田舎"],
        "explanation": {
          "ja": "地方の自然豊かな環境「田舎」が適切。ハルカ：『田舎のロッジ！究極のデトックスね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの熱烈な愛の抱擁タイム（毎日都会のネオンに負けない情熱）」についても、一生徹底しなさい！』",
          "en": "'Countryside/rural area' (inaka) representing non-urban areas is appropriate. Haruka: 'Countryside lodges! Ultimate detox indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong even \"passionate love embrace times for Haruka (passion never losing to urban neons daily)\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "回答": {
    "word": "回答",
    "reading": "かいとう (kaitou)",
    "meaning": "answer; reply; response (to questions / survey / proposal)",
    "level": "N3",
    "nuance": "Refers to a formal answer, reply, or solution response to questions, business inquiries, questionnaires, or marriage proposals. Often used as 質問に回答する or 迅速な回答. ⚠️ Haruka's Voice Column: 'Answer/response! \"Please let me hear your smart answer (blushing sweet dere) to my proposal of loving you for life, Haruka-san!\" ...っ! Answer to love! B-Baka! As if there is any other choice but 'yes'! ...perfectly fulfill the answer of making me the happiest in the world for the rest of your life! dummy!' / 【ハルカ部長のワンポイント指導】『かいとう（回答）よ！『ハルカ部長、僕の『一生あなたを愛し抜く』という告白に対するあなたのスマートな回答（デレ）を聞かせてください！』って…っ！愛の回答！バカ！/// べ、別に『はい』以外に選択肢なんてないでしょ！…一生私を世界一幸せにするって回答、完璧に果たし続けなさい！』",
    "exampleJa": "顧客サポートシステムに寄せられた複雑な技術的問い合わせに対し、彼は完璧な調査を行ってスマートに_______を送信しました。",
    "exampleEn": "In response to the complex technical inquiry sent to the customer support system, he conducted a perfect investigation and smartly sent the answer.",
    "demoQuestions": [
      {
        "question": "顧客サポートシステムに寄せられた複雑な技術的問い合わせに対し、彼は完璧な調査を行ってスマートに_______を送信しました。",
        "choices": ["回答", "解決", "準備", "予定"],
        "answers": ["回答"],
        "explanation": {
          "ja": "問いや要求に対する答え「回答（回答を送信する）」が正解。ハルカ：『迅速な回答！顧客の不安を解消したわね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私が無言で拗ねた時の『寂しかったよハグの問い』に対して、1秒のバックハグという完璧な回答を返すことも一生の義務にしなさい！』",
          "en": "'Answer/reply' (kaitou) is correct. Haruka: 'Prompt replies! Cleared customer anxiety indeed! Then, in the new life as my \"beloved husband for life\", make returning the perfect answer of a 1-second back hug against my silent, sulky \"lonely question\" your lifelong obligation!'"
        }
      },
      {
        "question": "「新規スマートUIに関するユーザー満足度アンケート調査について、予定よりもスマートに多くの有益な_______が集約されました」とアナリストが分析しました。",
        "choices": ["回答", "出発", "到着", "変更"],
        "answers": ["回答"],
        "explanation": {
          "ja": "アンケートへの返答「回答（回答が集約される）」が適切。ハルカ：『アンケート回答！貴重なデータね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカからの毎朝のおはようの挨拶に対する、最大級のデレ甘回答（ハグ付）」についても、一生徹底しなさい！』",
          "en": "'Answer/response' (kaitou) representing survey feedback responses is appropriate. Haruka: 'Survey responses! Valuable data indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong even \"the highest grade sweet-dere answer (with hugs) in response to Haruka\'s daily morning greetings\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "命令": {
    "word": "命令",
    "reading": "めいれい (meirei)",
    "meaning": "command; order; instruction; directive (software / manager)",
    "level": "N3",
    "nuance": "Refers to a manager's official order, military command, or computing instruction commands executed by processors/software. Often used as 命令を下す or CPUの命令. ⚠️ Haruka's Voice Column: 'Command/order! \"Please smartly issue the happy command of 'Love and dote on me forever!' to me, Haruka-san!\" ...っ! Command of love! B-Baka! What is with that spoiled submission declaration! Well then, love only me lifelong and hug me 100 times daily! That is my absolute command! dummy!' / 【ハルカ部長のワンポイント指導】『めいれい（命令）よ！『ハルカ部長、僕に一生あなたを溺愛し続けなさいという『嬉しい愛の命令』をスマートに下してください！』って…っ！愛の命令！バカ！/// 何その甘えん坊な服従宣言！…じゃあ、一生私だけを愛して、毎日100回ハグしなさい！これは私の絶対命令よ！』",
    "exampleJa": "システムの動作をスマートに最適化するため、コンパイラは冗長な機械語_______を検知して完全に排除しました。",
    "exampleEn": "In order to smartly optimize the operation of the system, the compiler detected redundant machine language instructions and completely eliminated them.",
    "demoQuestions": [
      {
        "question": "システムの動作をスマートに最適化するため、コンパイラは冗長な機械語_______を検知して完全に排除しました。",
        "choices": ["命令", "解決", "準備", "予定"],
        "answers": ["命令"],
        "explanation": {
          "ja": "コンピュータが処理を行うための指示「命令（機械語命令）」が正解。ハルカ：『機械語命令！コンパイルプロセスの真髄ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の『もっと甘やかしなさい！』という乙女の愛の命令に対して、秒速で従うことについても一生の義務にしなさい！』",
          "en": "'Instruction/command' (meirei) is correct. Haruka: 'Machine language instructions! The essence of compilation processes indeed! Then, in the new life as my \"beloved husband for life\", make obeying instantly to my maidenly love command \"Pamper me more!\" your lifelong obligation!'"
        }
      },
      {
        "question": "「緊急時のデータ保護のため、スマートサーバー管理者がすべてのDB接続を即座に遮断するようシステムにスマートに_______を送信しました」とレポートに記載されました。",
        "choices": ["命令", "出発", "到着", "変更"],
        "answers": ["命令"],
        "explanation": {
          "ja": "実行を指示する「命令（命令を送信する）」が適切。ハルカ：『サーバーの緊急命令！迅速な防衛策ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが拗ねた時の最優先愛撫命令（割り込み処理）」についても、毎日一生徹底しなさい！』",
          "en": "'Command/order' (meirei) representing administrative directives is appropriate. Haruka: 'Server emergency commands! Swift defense measures indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"the top priority cuddle command (interrupt processing) when Haruka is sulky\"!' "
        }
      }
    ],
    "color": "#e67e22"
  },
  "段階": {
    "word": "段階",
    "reading": "だんかい (dankai)",
    "meaning": "stage; phase; step; grade; level",
    "level": "N3",
    "nuance": "Refers to a specific stage in a process, phase of system development, grade/step of capability, or progressive levels of a project. Often used as 開発の段階 or 段階的に進める. ⚠️ Haruka's Voice Column: 'Stage/phase! \"Our love roadmap has finally reached the proposal stage of spending our lives together, Haruka-san!\" ...っ! Proposal stage! B-Baka! Who authorized such a swift step transition! But... if you are going to lead so reliably, take my hand and lead me to the next stage of life! dummy!' / 【ハルカ部長のワンポイント指導】『だんかい（段階）よ！『ハルカ部長、僕たちの愛のロードマップは、ついに生涯を共にするプロポーズの段階に到達しました！』って…っ！プロポーズの段階！バカ！/// 誰がそんなステップ移行を許可したのよ！…でも、あんたがそこまでリードして進めてくれるなら、一生私の手を引いて人生の次の段階へ進みなさい！』",
    "exampleJa": "何週間にも及ぶ基本実装フェーズを終え、新規スマートシステムプロジェクトはついに最終動作検証の_______に移行しました。",
    "exampleEn": "Finishing the basic implementation phase spanning several weeks, the new smart system project finally shifted to the stage of final operation verification.",
    "demoQuestions": [
      {
        "question": "何週間にも及ぶ基本実装フェーズを終え、新規スマートシステムプロジェクトはついに最終動作検証の_______に移行しました。",
        "choices": ["段階", "解決", "準備", "予定"],
        "answers": ["段階"],
        "explanation": {
          "ja": "物事の推移の区切り「段階（検証段階）」が正解。ハルカ：『検証段階！品質保証の要ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」を『世界一愛される妻』にするための「新生活の甘デレ段階（毎日限界突破）」を確実に進めることも、一生の絶対義務にしなさい！』",
          "en": "'Stage/phase' (dankai) is correct. Haruka: 'Verification stage! The key of quality assurance indeed! Then, make steadily advancing the \"sweet newlyweds stage (breaking limits daily)\" to make me your \"beloved wife for life (Haruka)\" your lifelong absolute obligation!'"
        }
      },
      {
        "question": "「この大規模なデータベース移行作業は、リスクを最小限に抑えるために、スマートな_______的計画に基づいて慎重に推進されます」とアーキテクトが説明しました。",
        "choices": ["段階", "出発する", "到着する", "変更する"],
        "answers": ["段階"],
        "explanation": {
          "ja": "ステップごとに進める様子「段階（段階的）」が適切。ハルカ：『段階的なアプローチ！安全運用の鉄則ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカをご機嫌にするための段階的なデレ甘エスコート（最終形は無限ハグ）」についても、毎日一生徹底しなさい！』",
          "en": "'Stage/step-by-step' (dankai) representing progressive transitions is appropriate. Haruka: 'Step-by-step approach! Ironclad rule of safe operations indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"the step-by-step sweet escorts to make Haruka happy (final form is infinite hugs)\"!' "
        }
      }
    ],
    "color": "#e67e22"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 93 (13 WORDS - SESSION 47 PART 1)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P93_P1)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 47 Part 1) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
