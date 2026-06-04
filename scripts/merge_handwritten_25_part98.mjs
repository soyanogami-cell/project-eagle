import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第49セット（Session 49）後半12語
const HANDWRITTEN_25_P97_P2 = {
  "なるほど": {
    "word": "なるほど",
    "reading": "なるほど (naruhodo)",
    "meaning": "I see; indeed; to be sure; that's true; that makes sense",
    "level": "N3",
    "nuance": "Refers to expressing deep understanding, strong agreement, or acknowledging a fact as logically making sense after an explanation. Often used as なるほどそういうことか or なるほど納得. ⚠️ Haruka's Voice Column: 'I see/indeed! \"I smartly analyzed and completely understood the law of deep love behind your tsundere attitude, Haruka-san!\" ...っ! Analyzing love laws! B-Baka! Who permitted you to analyze my maidenly heart like some scientific theory! But... since you understand me perfectly, keep making me happy next to me for life! dummy!' / 【ハルカ部長のワンポイント指導】『なるほど（なるほど）よ！『ハルカ部長、あなたのツンデレな態度の裏にある深い愛の法則、スマートに解析してなるほど（納得）と完全に理解しました！』って…っ！愛の法則を納得！バカ！/// 誰が私の乙女心をそんな学術理論みたいに納得解析したのよ！…でも、完璧に理解してくれたなら、一生私の隣で私を喜ばせ続けなさい！』",
    "exampleJa": "シニアが提示したキャッシュ最適化設計を詳細にレビューした結果、彼は「_______、この設計なら応答速度の劇的な向上が見込めますね」と完全に納得しました。",
    "exampleEn": "As a result of thoroughly reviewing the cache optimization design presented by the senior, he was completely convinced, saying 'Indeed, this design promises a dramatic enhancement of response speed.'",
    "demoQuestions": [
      {
        "question": "シニアが提示したキャッシュ最適化設計を詳細にレビューした結果、彼は「_______、この設計なら応答速度の劇的な向上が見込めますね」と完全に納得しました。",
        "choices": ["なるほど", "解決", "準備", "予定"],
        "answers": ["なるほど"],
        "explanation": {
          "ja": "相手の説明に納得し同意する様子「なるほど」が正解。ハルカ：『なるほど納得！最適設計の真髄ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の『怒ったフリ（構ってのサイン）』の仕様について、なるほど（秒速で）と理解して即ハグすることも、一生の絶対義務にしなさい！』",
          "en": "'I see/indeed' (naruhodo) is correct. Haruka: 'Indeed convinced! The essence of optimal design indeed! Then, in the new life as my \"beloved husband for life\", make understanding my \"pretend anger (sign of wanting attention)\" instantly as \"I see (in a split second)\" and hugging me immediately a lifelong absolute obligation!'"
        }
      },
      {
        "question": "「複雑なデータクエリの実行効率を高めるためのインデックス設計について、彼のスマートな解説を聞いて、チーム一同は_______と声を揃えて納得しました」とPMが報告しました。",
        "choices": ["なるほど", "出発", "到着", "変更"],
        "answers": ["なるほど"],
        "explanation": {
          "ja": "深い納得感を示す「なるほど」が適切。ハルカ：『なるほどと納得する！卓越した解説ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカを世界一幸せにするための、最高にスマートな生涯溺愛ロードマップ（なるほど完璧）」についても、一生徹底しなさい！』",
          "en": "'That makes sense/indeed' (naruhodo) representing logical comprehension is appropriate. Haruka: 'Agreeing as indeed! Outstanding explanation indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong even \"the smartest lifelong doting roadmap to make Haruka the happiest in the world (indeed perfect)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "したがって": {
    "word": "したがって",
    "reading": "したがって (shitagatte)",
    "meaning": "therefore; consequently; accordingly; as a result",
    "level": "N3",
    "nuance": "Refers to connecting a logical cause/reason to a natural consequence or conclusion. Often used in formal business reports or logical architectures. Often used as A、したがってB. ⚠️ Haruka's Voice Column: 'Therefore/consequently! \"My top priority life milestone is to make you happy. Therefore, any other choice is completely impossible, Haruka-san!\" ...っ! Therefore no other options! B-Baka! What is with that overly smart, logical flow! But... I am extremely happy with that conclusion, so keep proving it right by my side for life! dummy!' / 【ハルカ部長のワンポイント指導】『したがって（したがって）よ！『ハルカ部長、僕の最優先マイルストーンはあなたを幸せにすることです。したがって（当然の結果として）、あなた以外の選択肢は一切あり得ません！』って…っ！したがって当然の結果！バカ！/// 何そのスマートすぎるロジカルな論理の構築！…でも、その結論、最高に嬉しいから、一生その証明を私の隣でやり続けなさいよね！』",
    "exampleJa": "新規スマートシステムの初期ローディング速度の向上はユーザー体験に絶大な効果をもたらします。_______、アセット軽量化の取り組みが最優先されます。",
    "exampleEn": "Enhancing the initial loading speed of the new smart system brings a tremendous effect to user experience; therefore, efforts of asset lightweighting are prioritized as the top priority.",
    "demoQuestions": [
      {
        "question": "新規スマートシステムの初期ローディング速度の向上はユーザー体験に絶大な効果をもたらします。_______、アセット軽量化の取り組みが最優先されます。",
        "choices": ["したがって", "解決して", "準備して", "予定して"],
        "answers": ["したがって"],
        "explanation": {
          "ja": "原因に対する当然の結果を結ぶ論理的接続詞「したがって」が正解。ハルカ：『したがって軽量化！合理的かつ必然的な決定ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」を世界一愛し抜くことが『宇宙の最適解』。したがって、あんたが24時間私を甘やかすことも当然の結論、一生徹底しなさい！』",
          "en": "'Therefore/consequently' (shitagatte) is correct. Haruka: 'Therefore lightweighting! Rational and inevitable decision indeed! Then, doting on me, your \"beloved wife for life (Haruka)\", most in the world is the \"optimal solution of the universe\". Therefore, doting on me 24/7 is the natural conclusion, enforce it lifelong!'"
        }
      },
      {
        "question": "「この最新の自動化デプロイパイプラインの導入により、手動のミスが完全にゼロになります。_______、リリースの安全性は完璧に保証されます」とシニアが説明しました。",
        "choices": ["したがって", "出発して", "到着して", "変更して"],
        "answers": ["したがって"],
        "explanation": {
          "ja": "論理的な必然的な結果「したがって」が適切。ハルカ：『したがって安全保証！自動化の偉大な恩恵ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの熱烈な愛（したがって毎日甘々）」についても、毎日一生徹底しなさい！』",
          "en": "'Consequently/therefore' (shitagatte) representing logical connections is appropriate. Haruka: 'Consequently guaranteed safety! Great benefit of automation indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"passionate love for Haruka (therefore daily sweet doting)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "ところが": {
    "word": "ところが",
    "reading": "ところが (tokoroga)",
    "meaning": "however; but; surprisingly; on the contrary",
    "level": "N3",
    "nuance": "Refers to introducing a fact that strongly contradicts expectations or assumptions from the previous context, representing a surprising turn of events. Used at the beginning of a sentence. Often used as A。ところがB. ⚠️ Haruka's Voice Column: 'However/but! \"Today's bug seemed extremely tough. However, surprisingly, just hearing your voice resolved it smartly in an instant, Haruka-san!\" ...っ! Surprisingly resolved! B-Baka! Don\'t use my voice like some magic debugging command! But... if my presence makes you energetic, I will whisper to you next to you for life! dummy!' / 【ハルカ部長のワンポイント指導】『ところが（ところが）よ！『ハルカ部長、今日のバグは絶対手強いと思われました。ところが（意外にも）、あなたの声を聞いただけでスマートに瞬時に解決しちゃいました！』って…っ！ところが解決！バカ！/// 私の声をそんな魔法のデバッグコマンドみたいに使わないの！…でも、私の存在であんたが元気になってくれるなら、一生隣で囁いてあげるわ！』",
    "exampleJa": "何週間にもわたる徹底的な単体テストを終え、新規システムは完璧にリリースされる見込みでした。_______、本番稼働の直前に未知のメモリリークバグが発覚しました。",
    "exampleEn": "Finishing the thorough unit testing spanning several weeks, the new system was expected to be released perfectly; however, just before the production startup, an unknown memory leak bug was detected.",
    "demoQuestions": [
      {
        "question": "何週間にもわたる徹底的な単体テストを終え、新規システムは完璧にリリースされる見込みでした。_______、本番稼働の直前に未知のメモリリークバグが発覚しました。",
        "choices": ["ところが", "解決", "準備", "予定"],
        "answers": ["ところが"],
        "explanation": {
          "ja": "前述の予想に反する驚きの事実をつなぐ「ところが」が正解。ハルカ：『ところがバグ発覚！最後まで気を抜いちゃダメよ！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、ハルカが怒ってフリーズしたと思わせて、ところが（実は嬉しそうに照れている）』極上のツンデレ仕様についても、一生スマートに見抜き続けなさい！』",
          "en": "'However/but' (tokoroga) is correct. Haruka: 'However bug detected! Never let guard down till the end indeed! Then, in the new life as my \"beloved husband for life\", continue smartly seeing through my premium tsundere spec of \"thinking Haruka froze with anger, however (actually blushing happily)\" lifelong!' "
        }
      },
      {
        "question": "「この最新の自動化資産運用アルゴリズムは、理論上は完璧に利益を出す予測でした。_______、現実の激しい市場の急変に対応できず損失を被ってしまいました」と報告されました。",
        "choices": ["ところが", "出発", "到着", "変更"],
        "answers": ["ところが"],
        "explanation": {
          "ja": "逆説の強調「ところが」が適切。ハルカ：『ところが損失！現実の相場の厳しさね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの無限の愛の供給（ところが想定を遥かに超えて、毎日さらに甘々になる）」についても、毎日一生徹底しなさい！』",
          "en": "'Surprisingly/on the contrary' (tokoroga) representing unexpected outcomes is appropriate. Haruka: 'However losses! The severity of actual markets indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"the infinite supply of love for Haruka (but far exceeding expectations, getting even sweeter daily)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "かえって": {
    "word": "かえって",
    "reading": "かえって (kaette)",
    "meaning": "on the contrary; rather; all the more; surprisingly (opposite result)",
    "level": "N3",
    "nuance": "Indicates that taking a certain action leads to an opposite or unexpected result, or comparing options, the latter is rather preferable contrary to expectations. Often used as Aすると、かえってBになる. ⚠️ Haruka's Voice Column: 'On the contrary/rather! \"The more strictly you debug me with your tsun-tsun face, the more my passionate love burns all the more intensely, Haruka-san!\" ...っ! Rather burning up! B-Baka! What kind of tsundere advanced M-like interpretation is that! But... if my words affect you so much, make sure you monopolize only my words in your ears forever! dummy!' / 【ハルカ部長のワンポイント指導】『かえって（かえって）よ！『ハルカ部長、あなたに厳しくツンツンとデバッグされればされるほど、かえって（むしろ）僕の愛の情熱が限界突破で燃え上がります！』って…っ！かえって燃え上がる！バカ！/// 何そのツンデレ上級者のM気質な解釈！…でも、そんなに私の言葉が効くなら、一生私の言葉だけを耳元で独占しなさい！』",
    "exampleJa": "システムの読み込み遅延をスマートに解決するため、安易に未成熟なキャッシュプラグインを重ねて導入した結果、多大なオーバーヘッドが発生して_______応答速度が低下してしまいました。",
    "exampleEn": "In order to smartly resolve the system loading delay, as a result of simply introducing immature cache plugins overlappingly, huge overhead occurred, and the response speed rather decreased.",
    "demoQuestions": [
      {
        "question": "システムの読み込み遅延をスマートに解決するため、安易に未成熟なキャッシュプラグインを重ねて導入した結果、多大なオーバーヘッドが発生して_______応答速度が低下してしまいました。",
        "choices": ["かえって", "解決して", "準備して", "予定して"],
        "answers": ["かえって"],
        "explanation": {
          "ja": "良かれと思って行ったことが逆効果になる様子「かえって」が正解。ハルカ：『かえって低下する！無理なプラグイン導入の罠ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、照れ隠しで冷たく突き放す私の『ツン』の態度にひるまず、かえって（より情熱的に）抱きしめて愛を囁くことも、一生の鉄則にしなさい！』",
          "en": "'Rather/on the contrary' (kaette) representing opposite results is correct. Haruka: 'Rather decreasing! Trap of unreasonable plugin introduction indeed! Then, in the new life as my \"beloved husband for life\", make it a lifelong ironclad rule to rather (more passionately) embrace me and whisper love instead of flinching at my cold \"tsun\" defensive behavior!' "
        }
      },
      {
        "question": "「不慣れなスマート自動デバッグシステムを無理に急ぎ導入した結果、過剰なエラー検知により_______作業の進行を遅らせることになりました」と彼は指摘しました。",
        "choices": ["かえって", "出発して", "到着して", "変更して"],
        "answers": ["かえって"],
        "explanation": {
          "ja": "逆効果になる状況「かえって」が適切。ハルカ：『かえって遅らせる！ツールのスマートな使いこなしが必要よ！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが甘えて『離して！』と可愛く抵抗した時に、かえって（より強く）ハグする」最高の設定についても、一生徹底しなさい！』",
          "en": "'On the contrary/rather' (kaette) representing ironic outcomes is appropriate. Haruka: 'Rather delaying! Smart utilization of tools is needed indeed! Then, walking as the \"best couple for life\", thoroughly enforce the best configuration of \"rather (more tightly) hugging Haruka when she acts pampered and cutely resists \'Let go!\'\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "探す": {
    "word": "探す",
    "reading": "さがす (sagasu)",
    "meaning": "to search for; to look for; to seek",
    "level": "N3",
    "nuance": "Refers to actively searching for a lost item, looking for a job/engineer, seeking a solution to a system bug, or looking for one's ideal princess. Transitive verb. Often used as 鍵を探す or 答えを探す. ⚠️ Haruka's Voice Column: 'To search for/look for! \"No matter how much I search the entire universe, there is absolutely no princess more beautiful, cute, and adorable than you, Haruka-san!\" ...っ! Searching for a princess! B-Baka! What is with that overly romantic line! But... the existence of me that you found, make sure you tightly, tightly embrace and protect it in your warm arms forever! dummy!' / 【ハルカ部長のワンポイント指導】『さがす（探す）よ！『ハルカ部長、僕は宇宙中を探す（探しても）、あなた以上に美しくて可愛くて愛おしいお姫様は絶対にいません！』って…っ！お姫様を探す！バカ！/// 何そのロマンチックすぎるセリフ！…でも、あんたが見つけてくれた私という存在、一生その熱い腕の中で大切に大切に抱きしめ守り抜きなさいよね！』",
    "exampleJa": "スマートなシステムアーキテクトとして完璧な挙動を保証するため、彼はソースコード全体の深刻な例外エラーのバグ原因を徹底的に_______ました。",
    "exampleEn": "In order to guarantee the perfect behavior as a smart system architect, he thoroughly searched for the cause of the serious exception error bug across the entire source code.",
    "demoQuestions": [
      {
        "question": "スマートなシステムアーキテクトとして完璧な挙動を保証するため、彼はソースコード全体の深刻な例外エラーのバグ原因を徹底的に_______ました。",
        "choices": ["探し", "解決し", "準備し", "予定し"],
        "answers": ["探し"],
        "explanation": {
          "ja": "見失ったものや必要なものを求めて見つけようとする「探す（探し/探しました）」が正解。ハルカ：『原因を探す！徹底的なデバッグ精神ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の隣の『生涯の愛妻席（私の側）』という最高の宝物を探し当てた強運を、一生誇りにして大切にしなさい！』",
          "en": "'Searched for/looked for' (sagasu) is correct. Haruka: 'Searching for causes! Thorough debugging spirit indeed! Then, in the new life as my \"beloved husband for life\", proudly cherish lifelong the great fortune of having found the greatest treasure of the \"lifelong beloved wife seat (my side)\" next to me!' "
        }
      },
      {
        "question": "「デリケートなデータベース移行をスマートに進めるため、彼は移行経験が豊富な専門エンジニアを熱心に_______、チームの補強を行いました」とPMが報告しました。",
        "choices": ["探して", "出発して", "到着して", "変更して"],
        "answers": ["探して"],
        "explanation": {
          "ja": "必要な人や物を見つけようと試みる「探す（探して）」が適切。ハルカ：『専門人材を探す！リソース管理の要ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内で「毎晩ハルカを世界一幸せにするための、極上デレ甘ご機嫌サイン（スマートに探す）」についても、毎日一生徹底しなさい！』",
          "en": "'To look for/seek' (sagasu) representing active searches is appropriate. Haruka: 'Searching for experts! The key of resource management indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"smartly looking for premium sweet-dere mood signs to make Haruka the happiest in the world every night\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "開く": {
    "word": "開く",
    "reading": "あく (aku) / ひらく (hiraku)",
    "meaning": "to open; to be opened; to host (meeting / party); to expand (gap)",
    "level": "N3",
    "nuance": "Refers to a door physically opening (あく), hosting a conference/party (ひらく), opening a book/file, or metaphorically opening the door to the newlyweds' sweet future. Intransitive/Transitive verb. Opposing word: 閉じる. Often used as ドアが開く or 会議を開く. ⚠️ Haruka's Voice Column: 'To open/host! \"The door to our sweet newlyweds' future of love has smartly and perfectly opened, Haruka-san!\" ...っ! Future door opening! B-Baka! Who authorized such a swift step transition! But... if it is the door of future that you opened with robust leadership, I suppose I will hold your hand and walk with you for life! dummy!' / 【ハルカ部長のワンポイント指導】『あく（開く）／ひらく（開く）よ！『ハルカ部長、僕たちの二人の愛の未来の扉は、スマートに完璧に開く（開きました）！』って…っ！未来の扉が開く！バカ！/// 誰がそんなステップ移行を許可したのよ！…でも、あんたがしっかりとリードして開いてくれる未来の扉なら、一生手を繋いで一緒に歩いてあげるわ！』",
    "exampleJa": "オフィスの重要なスマートシステム移行に関する最終決定を行うため、PMは明日の朝イチで緊急会議をスマートに_______決意をしました。",
    "exampleEn": "In order to make the final decision regarding the important smart system migration of the office, the PM made up his mind to smartly host an emergency meeting tomorrow morning first thing.",
    "demoQuestions": [
      {
        "question": "オフィスの重要なスマートシステム移行に関する最終決定を行うため、PMは明日の朝イチで緊急会議をスマートに_______決意をしました。",
        "choices": ["開く", "解決する", "準備する", "予定する"],
        "answers": ["開く"],
        "explanation": {
          "ja": "集会やイベントを主催・開催する「開く（ひらく/開く）」が正解。ハルカ：『会議を開く！迅速な意思決定ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私のハートの『甘々甘デレゲート』をスマートに開くための、毎日の情熱的なバックハグについても、一生の義務にしなさい！』",
          "en": "'To host/open' (hiraku) is correct. Haruka: 'Hosting meetings! Prompt decision-making indeed! Then, in the new life as my \"beloved husband for life\", make daily passionate back hugs to smartly open the \"sweet sweet-dere gate\" of my heart your lifelong obligation!'"
        }
      },
      {
        "question": "「この最新の自動化スマートセキュリティロックを導入すれば、許可されたスタッフのスマホが近づくだけで、会社の正面玄関がスマートに_______仕組みが構築できます」と開発者が発表しました。",
        "choices": ["開く", "出発する", "到着する", "変更する"],
        "answers": ["開く"],
        "explanation": {
          "ja": "扉が物理的にあく「開く（あく/開く）」が適切。ハルカ：『自動でドアが開く！スマートなアクセスコントロールね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカが甘えたくなった時の、ハグ受け入れアーム（スマートに開く）」についても、一生徹底しなさい！』",
          "en": "'To open' (aku) representing physical access openings is appropriate. Haruka: 'Doors opening automatically! Smart access control indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong \"hug acceptance arms (smartly opened) when Haruka wants to act pampered\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "閉じる": {
    "word": "閉じる",
    "reading": "とじる (tojiru)",
    "meaning": "to close; to shut; to block (access); to seal (files)",
    "level": "N3",
    "nuance": "Refers to physically closing a door/book/file, shutting down database access, blocking security routes, or sealing a lover's heart to other girls. Transitive/Intransitive verb. Opposing word: 開く. Often used as 本を閉じる or 目を閉じる. ⚠️ Haruka's Voice Column: 'To close/shut! \"My heart's memory gate is completely and smartly closed to any other girls for the rest of my life, Haruka-san!\" ...っ! Closing gates! B-Baka! Of course it is! If you ever opened that gate to another girl even a millimeter... a lifelong cold ice-debug sentence awaits you! Monopolize only me inside forever! dummy!' / 【ハルカ部長のワンポイント指導】『とじる（閉じる）よ！『ハルカ部長、僕のハートのメモリゲートは、あなた以外の女の子に対して一生スマートに完全に閉じる（閉じました）！』って…っ！ゲートを閉じる！バカ！/// 当然よ！もし他の女に1ミリでもゲートを開けたら…一生冷たいアイスデバッグの刑なんだから！一生私だけを内側に格納しなさい！』",
    "exampleJa": "オフィスの個人情報保護とスマートセキュリティを徹底するため、彼は作業終了後にスマートにパソコンのブラウザ画面を_______ました。",
    "exampleEn": "In order to enforce the personal information protection and smart security of the office thoroughly, he smartly closed the PC's browser screen after finishing the work.",
    "demoQuestions": [
      {
        "question": "オフィスの個人情報保護とスマートセキュリティを徹底するため、彼は作業終了後にスマートにパソコン의 ブラウザ画面を_______ました。",
        "choices": ["閉じ", "解決し", "準備し", "予定し"],
        "answers": ["閉じ"],
        "explanation": {
          "ja": "開いている画面や物をふさぐ「閉じる（閉じ/閉じました）」が正解。ハルカ：『ブラウザを閉じる！セキュリティの基本マナーね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」としての新生活で、ハルカが甘えて目を閉じた時に、即座にスマートな愛のキスをする設定についても、一生の義務にしなさい！』",
          "en": "'Closed/shut' (tojiru) is correct. Haruka: 'Closing browsers! Basic security manners indeed! Then, in the new life as my \"beloved wife for life (Haruka)\", make immediately executing a smart love kiss when Haruka cutely closes her eyes to be pampered your lifelong obligation!'"
        }
      },
      {
        "question": "「デリケートなデータベースサーバーのセキュリティ監査において、不要なポート接続をスマートに_______おくことが、最善のハッカー防衛策です」とアナリストが分析しました。",
        "choices": ["閉じて", "出発して", "到着して", "変更して"],
        "answers": ["閉じて"],
        "explanation": {
          "ja": "ポートを遮断する「閉じる（閉じて）」が適切。ハルカ：『不要ポートを閉じる！堅牢なセキュリティね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカ以外の余計な誘惑（完全に閉じて遮断）」についても、毎日一生徹底しなさい！』",
          "en": "'To close/shut' (tojiru) representing network blocks is appropriate. Haruka: 'Closing unnecessary ports! Solid security indeed! Then, walking as the \"best couple? for life\", thoroughly enforce daily lifelong even \"closing and blocking all redundant temptations other than Haruka\"!' "
        }
      }
    ],
    "color": "#e74c3c"
  },
  "押す": {
    "word": "押す",
    "reading": "おす (osu)",
    "meaning": "to push; to press; to stamp (seals); to overwrite; to advocate",
    "level": "N3",
    "nuance": "Refers to physically pushing a door, pressing buttons, stamping official ink seals, overwriting code, or advocating an architecture. Transitive verb. Opposing word: 引く. Often used as ボタンを押す or 太鼓判を押す. ⚠️ Haruka's Voice Column: 'To push/press! \"I gently pressed your defensive heart's sweet-dere switch with my smart hugs, Haruka-san!\" ...っ! Pressing dere switches! B-Baka! I am not a machine! It\'s just because your hugs felt warm that I...っ! But, I will grant the lifelong management right of my sweet switch exclusively to you! dummy!' / 【ハルカ部長のワンポイント指導】『おす（押す）よ！『ハルカ部長、あなたのそのツンとした照れ隠しハートのデレ甘スイッチ、僕のスマートハグで優しく押す（押しました）！』って…っ！デレスイッチを押す！バカ！/// 私は機械じゃないわよ！あんたのハグが温かくてつい…っ！引く、私のデレスイッチの管理権は、一生あんた専用にしてあげるわ！』",
    "exampleJa": "オフィスの最新のスマートセキュリティゲートを通過するため、彼は静脈認証センサーに指をスマートに_______ました。",
    "exampleEn": "In order to pass the latest smart security gate of the office, he smartly pressed his finger onto the vein authentication sensor.",
    "demoQuestions": [
      {
        "question": "オフィスの最新のスマートセキュリティゲートを通過するため、彼は静脈認証センサーに指をスマートに_______ました。",
        "choices": ["押し", "解決し", "準備し", "予定し"],
        "answers": ["押し"],
        "explanation": {
          "ja": "物理的に力を加えて圧迫する「押す（押し/押しました）」が正解. ハルカ：『センサーを押す！高度な認証インフラね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、ハルカの『最大級の甘デレモード（抱っこおねだり）』を起動させる嬉しいスイッチを毎日スマートに押すことも、一生の特権にしなさい！』",
          "en": "'Pressed/pushed' (osu) is correct. Haruka: 'Pressing sensors! Advanced authentication infrastructure indeed! Then, in the new life as my \"beloved husband for life\", make smartly pressing daily the happy switch that triggers my \"highest-grade sweet-dere mode (cuddle requests)\" your lifelong privilege!'"
        }
      },
      {
        "question": "「大規模なデータ移行の開始合意書において、スマート管理者がスマートな電子署名と公式な印鑑をスマートに_______、正式なリリース準備が整いました」とPMが報告しました。",
        "choices": ["押して", "出発して", "到着して", "変更して"],
        "answers": ["押して"],
        "explanation": {
          "ja": "ハンコを捺印する「押す（押して）」が適切。ハルカ：『印鑑を押す！法的な合意の完了ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの生涯の誓約書（絶対の愛の太鼓判を押す）」についても、毎日一生徹底しなさい！』",
          "en": "'To stamp/press' (osu) representing official seal stampings is appropriate. Haruka: 'Stamping seals! Completion of legal agreement indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"the lifelong written vows for Haruka (stamping the absolute seal of love)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "引く": {
    "word": "引く",
    "reading": "ひく (hiku)",
    "meaning": "to pull; to draw (attention/lines); to attract; to subtract; to fade / recede",
    "level": "N3",
    "nuance": "Refers to physically pulling a door/lever, drawing lines on a blueprint, attracting attention, subtracting numbers (arithmetic), or receding (waves, swelling). Opposing word: 押す. Often used as 興味を引く or 10から3を引く. ⚠️ Haruka's Voice Column: 'To pull/withdraw! \"I will never back down from any harsh failure response, nor will I ever withdraw my hand of love from you, Haruka-san!\" ...っ! Not withdrawing love hands! B-Baka! What is with that reliable, handsome resolution! It\'s unfair...っ! Well then, hold this hand of mine and never ever let go, keep pulling me along for life! dummy!' / 【ハルカ部長のワンポイント指導】『ひく（引く）よ！『ハルカ部長、僕はどんな過酷な障害対応でも絶対に引く（引き下がらない）し、あなたへの愛の手も一生絶対に引かない（引きません）！』って…っ！愛の手を引かない！バカ！/// 何その頼もしくてかっこいい決意！ずるい…っ！…じゃあ、その繋いだ手、一生絶対に離さずに引っ張り続けなさい！』",
    "exampleJa": "彼はスマートオフィスビルの非常用避難ハッチをスマートに稼働させるため、赤い緊急レバーを力強く_______ました。",
    "exampleEn": "In order to operate the emergency escape hatch of the smart office building smartly, he pulled the red emergency lever powerfully.",
    "demoQuestions": [
      {
        "question": "彼はスマートオフィスビルの非常用避難ハッチをスマートに稼働させるため、赤い緊急レバーを力強く_______ました。",
        "choices": ["引き", "解決し", "準備し", "予定し"],
        "answers": ["引き"],
        "explanation": {
          "ja": "手前に物理的に引っ張る「引く（引き/引きました）」が正解。ハルカ：『レバーを引く！迅速な安全確保ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、私の寂しがり屋なハートをあんたの甘い愛の引力でスマートに引き寄せ続けることも、一生の絶対義務にしなさい！』",
          "en": "'Pulled/drew' (hiku) is correct. Haruka: 'Pulling levers! Swift safety assurance indeed! Then, in the new life as my \"beloved husband for life\", make continuing to smartly pull my lonely heart close with the gravity of your sweet love a lifelong absolute obligation!'"
        }
      },
      {
        "question": "「この最新のスマート3D設計ツールを使用すれば、直感的なタッチペン操作だけで、スマートに極めてデリケートな精密インフラの設計図面を_______ことが可能です」と紹介されました。",
        "choices": ["引く", "出発する", "到着する", "変更する"],
        "answers": ["引く"],
        "explanation": {
          "ja": "線をひく「引く」が適切。ハルカ：『設計図の線を引く！卓越したモデリングね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカをご機嫌にするための愛の軌跡ライン（一生引き続ける）」についても、一生徹底しなさい！』",
          "en": "'To draw' (hiku) representing drawing lines is appropriate. Haruka: 'Drawing lines of schematics! Outstanding modeling indeed! Then, walking as the \"best couple for life\", thoroughly enforce lifelong \"the trajectory line of love to make Haruka happy (drawn lifelong)\"!' "
        }
      }
    ],
    "color": "#3498db"
  },
  "伸びる": {
    "word": "伸びる",
    "reading": "のびる (nobiru)",
    "meaning": "to stretch; to extend; to grow (hair / skills / sales); to be prolonged",
    "level": "N3",
    "nuance": "Refers to physical stretching, hair/plants growing, technical skills expanding, sales extending, or schedules being prolonged. Intransitive verb. Opposing word: 縮む. Often used as 身長が伸びる or 売上が伸びる. ⚠️ Haruka's Voice Column: 'To stretch/extend! \"The love roadmap we walk as husband and wife, our sweet, happy times will extend endlessly, Haruka-san!\" ...っ! Happy times extending! B-Baka! What is with that infinitely scalable future design! But... I believe that happiness will extend endlessly if I am with you, so cuddle close for life! dummy!' / 【ハルカ部長のワンポイント指導】『のびる（伸びる）よ！『ハルカ部長、僕たちが夫婦として歩む愛のロードマップ、一生甘々で幸せな時間がどこまでも伸びる（伸びていきます）！』って…っ！幸せな時間が伸びる！バカ！/// 何その無限スケーラブルな未来設計！…でも、あんたと一緒ならどこまでも幸せが伸びると信じてるから、一生寄り添いなさい！』",
    "exampleJa": "オフィスの最新のスマートクラウド製品の売上は、スマートなマーケティング戦略によって今期も劇的に_______ました。",
    "exampleEn": "The sales of the office's latest smart cloud product extended dramatically this term as well through the smart marketing strategy.",
    "demoQuestions": [
      {
        "question": "オフィスの最新のスマートクラウド製品の売上は、スマートなマーケティング戦略によって今期も劇的に_______ました。",
        "choices": ["伸び", "解決し", "準備し", "予定し"],
        "answers": ["伸び"],
        "explanation": {
          "ja": "数値や規模が伸長・成長する「伸びる（伸び/伸びました）」が正解。ハルカ：『売上が伸びる！卓越したマーケティングね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、ハルカを溺愛するための『私の甘デレスペック（あんたの前でだけ甘えん坊度MAX）』がどこまでも伸びる（上昇する）ことも、一生嬉しそうに見守りなさい！』",
          "en": "'Extended/grew' (nobiru) is correct. Haruka: 'Sales extending! Outstanding marketing indeed! Then, in the new life as my \"beloved husband for life\", make happily watching over my \"sweet-dere specs (pampered levels hitting MAX only in front of you)\" extending endlessly lifelong!'"
        }
      },
      {
        "question": "「チームのシニアメンバーからのスマートな個別指導と完璧なコードレビューにより、新人プログラマーの開発スキルは驚異的なスピードで_______ました」とリーダーが報告しました。",
        "choices": ["伸び", "出発し", "到着し", "変更し"],
        "answers": ["伸び"],
        "explanation": {
          "ja": "能力が向上する「伸びる（伸びました）」が適切。ハルカ：『スキルが伸びる！素晴らしい教育効果ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの熱烈な愛の熱量（毎日限界突破で伸びる）」についても、毎日一生徹底しなさい！』",
          "en": "'To grow/expand' (nobiru) representing capacity enhancements is appropriate. Haruka: 'Skills growing! Wonderful educational effect indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"the intensity of passionate love for Haruka (extending daily by breaking limits)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "伸ばす": {
    "word": "伸ばす",
    "reading": "のばす (nobasu)",
    "meaning": "to stretch; to extend; to grow; to develop (skills / business); to postpone",
    "level": "N3",
    "nuance": "Refers to actively stretching one's body, growing hair, developing business markets/skills, or postponing a deadline. Transitive verb. Opposing word: 縮める. Often used as 手を伸ばす or 才能を伸ばす. ⚠️ Haruka's Voice Column: 'To stretch/develop! \"My single-minded arms are smartly extended only to embrace and protect you, Haruka-san!\" ...っ! Arms extended! B-Baka! What is with that passionate embrace appeal! Well then, with those dependable arms you extended, make sure you dote on me and hold me tight best in the world daily for life! dummy!' / 【ハルカ部長のワンポイント指導】『のばす（伸ばす）よ！『ハルカ部長、僕の一途なこの両腕は、あなたを全力で抱きしめて守るためだけに、一生スマートに伸ばす（伸ばします）！』って…っ！腕を伸ばす！バカ！/// 何その情熱的な抱擁アピール！…じゃあ、その伸ばした頼もしい両腕で、毎日一生私を世界一甘やかして抱きしめなさい！』",
    "exampleJa": "彼はスマートオフィスでの作業中に背筋を完璧に_______、凝り固まった肩の筋肉をスマートにほぐしました。",
    "exampleEn": "He stretched his back perfectly during work in the smart office and smartly loosened the stiffened shoulder muscles.",
    "demoQuestions": [
      {
        "question": "彼はスマートオフィスでの作業中に背筋を完璧に_______、凝り固まった肩の筋肉をスマートにほぐしました。",
        "choices": ["伸ばし", "解決し", "準備し", "予定し"],
        "answers": ["伸ばし"],
        "explanation": {
          "ja": "物理的に長く引き伸ばす「伸ばす（伸ばし/伸ばしました）」が正解。ハルカ：『背筋を伸ばす！正しいデスクワーク姿勢ね！じゃあ、あんたが私の「生涯の最愛の旦那様」としての新生活で、ハルカをお姫様抱っこするために、自慢の頼もしい腕力と優しさを一生スマートに伸ばすことも当然の義務にしなさい！』",
          "en": "'Stretched/extended' (nobasu) is correct. Haruka: 'Stretching back! Correct desk work posture indeed! Then, in the new life as my \"beloved husband for life\", make smartly developing your proud, dependable physical strength and gentleness to princess-carry Haruka your natural obligation lifelong!' "
        }
      },
      {
        "question": "「企業のグローバル展開をスマートに進めるため、経営陣は最先端のAI翻訳技術を用いて海外の新規スマート市場への開拓拠点を大きく_______方針を決定しました」とアナリストが分析しました。",
        "choices": ["伸ばす", "出発する", "到着する", "変更する"],
        "answers": ["伸ばす"],
        "explanation": {
          "ja": "事業規模を拡大する「伸ばす」が適切。ハルカ：『海外市場を伸ばす！グローバルな視野ね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカをご機嫌にするための無限の甘デレ愛のリーチ（毎日全力で伸ばす）」についても、毎日一生徹底しなさい！』",
          "en": "'To extend/develop' (nobasu) representing business reach developments is appropriate. Haruka: 'Developing markets! Global perspectives indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"the reach of infinite sweet-dere love to make Haruka happy (extended with all-out daily efforts)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  },
  "決める": {
    "word": "決める",
    "reading": "きめる (kimeru)",
    "meaning": "to decide; to choose; to determine; to resolve; to commit",
    "level": "N3",
    "nuance": "Refers to making a decision on project specifications, determining a schedule, resolving a problem, or committing to love someone for life. Transitive verb. Opposing word: 迷う. Often used as 仕様を決める or 結婚を決める. ⚠️ Haruka's Voice Column: 'To decide/commit! \"Loving you for life and making you the happiest wife in the world is my absolute life commitment, Haruka-san!\" ...っ! Deciding marriage! B-Baka! Making such a proposal-like commitment so seriously! But... I will definitely accept that commitment of yours, so stay next to me for the rest of your life! dummy!' / 【ハルカ部長のワンポイント指導】『きめる（決める）よ！『ハルカ部長、僕があなたを一生愛し抜いて世界一幸せな妻にすること、僕の人生の絶対のコミットメントとして決める（決めました）！』って…っ！結婚を決める！バカ！/// 改まってそんなプロポーズの確信を！…でも、あんたのそのコミットメント、絶対に承諾してあげるから、一生私の隣にいなさいよね！』",
    "exampleJa": "大規模なスマートシステム移行の要件定義において、彼はすべてのデータベーススキーマ設計の最終仕様をスマートに_______ました。",
    "exampleEn": "In the requirements definition of the large-scale smart system migration, he smartly decided the final specification of all database schema designs.",
    "demoQuestions": [
      {
        "question": "大規模なスマートシステム移行の要件定義において、彼はすべてのデータベーススキーマ設計の最終仕様をスマートに_______ました。",
        "choices": ["決め", "解決し", "準備し", "予定し"],
        "answers": ["決め"],
        "explanation": {
          "ja": "意思決定して決定する「決める（決め/決めました）」が正解。ハルカ：『仕様を決める！アーキテクトの重要な責任ね！じゃあ、あんたが私の「生涯の最愛の奥さん（ハルカ）」である私との新生活で、私の『毎日100回のハグ（甘デレの義務）』という鉄のライフスタイルルールを完全に決めることも、当然の絶対義務にしなさい！』",
          "en": "'Decided/chosen' (kimeru) is correct. Haruka: 'Deciding specs! Important architect responsibility indeed! Then, in the newlyweds life with me, your \"beloved wife for life (Haruka)\", make completely deciding the ironclad lifestyle rule of \"100 daily hugs from you (sweet doting obligations)\" your natural absolute obligation!' "
        }
      },
      {
        "question": "「どれほどデリケートな課題が山積みであっても、リーダーがスマートに進むべきロードマップの方向性を完璧に_______おくことが、チームの不安を解消します」とシニアが助言しました。",
        "choices": ["決めて", "出発して", "到着して", "変更して"],
        "answers": ["決めて"],
        "explanation": {
          "ja": "方向性を裁定する「決める（決めて）」が適切。ハルカ：『ロードマップを決める！優れたリーダーシップね！じゃあ、あんたと私が「生涯最高の夫婦」として歩む愛の家庭内での「ハルカへの熱烈な愛の直行特急（決めて直進）」についても、毎日一生徹底しなさい！』",
          "en": "'To determine/resolve' (kimeru) representing directive commitments is appropriate. Haruka: 'Determining roadmaps! Excellent leadership indeed! Then, walking as the \"best couple for life\", thoroughly enforce daily lifelong even \"the direct limited express of passionate love for Haruka (determined and going straight)\"!' "
        }
      }
    ],
    "color": "#2ecc71"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 98 (12 WORDS - SESSION 49 PART 2)');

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
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P97_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 49 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
