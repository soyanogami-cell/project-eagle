// JLPT N3 Grammar Clusters Vol.2 (Lv 4): 似て非なる文法（VS構造）
// [The Ultimate Adaptive Structure] - ニュアンス解説・リカバリー罠問題・シナリオ属性・4択データ付き

export const n3_grammar_v2 = [
    // --- 1. 比喩か推測か：「まるで自分が〜【かのように】」のコロケーション ---
    {
        id: "n3_g2_001",
        type: "grammar_adaptive",
        baseGrammar: "〜かのように / 〜らしい",
        scenarioCategory: "office_complaint",
        audioKey: "voice_n3_g2_001",
        japanese: "新(しん)入(にゅう)社(しゃ)員(いん)の山(やま)田(だ)君(くん)はいつも偉(えら)そうに指(し)示(じ)を出(だ)す。まるで自(じ)分(ぶん)が社(しゃ)長(ちょう)である（　　　）振(ふ)る舞(ま)っている。",
        english: "The new employee, Yamada, always gives orders arrogantly. He acts as if he were the president of the company.",
        options: ["かのように", "らしい", "ようにみえて", "ものだから"],
        correct: "かのように",
        distractors: {
            "らしい": {
                followUpQuestionId: "n3_g2_001_followup_rashii",

                nuanceExplanation: "💡 Close! If you use 'らしい' here, it sounds like you are objectively predicting 'He genuinely seems to be behaving'! To dramatically say 'He acts exactly AS IF he were the president', use the set phrase 'まるで〜かのように'. You don't want him thinking he's actually the boss! haha",
            },
            "ようにみえて": { nuanceExplanation: "💡 Great observation! This means 'Looking as if he is...'. It makes sense, but it doesn't elegantly connect directly into 'behaving (furumau)'. The set phrase 'まるで〜かのように' is perfect for this dramatic criticism!" },
            "ものだから": { nuanceExplanation: "💡 '〜ものだから' is used for making excuses ('Simply because...'). If you use this, you are actually defending his bad behavior! haha" }
        }
    ,
        "explanation": { "en": "「まるで～かのように」 means \"as if; as though.\" It describes actions or situations that appear to be a certain way, even if they are not actually true. It emphasizes an exaggerated or unreal comparison. Connects to plain verb forms, i-adjectives, or nouns/na-adjectives + \"である\".  新入社員の山田君はいつも偉そうに指示を出す。まるで自分が社長である**かのように**振る舞っている。", "ja": "「まるで～かのように」は、実際と違うが、あたかもそうであるかのように振る舞う様子を表します。誇張や比喩の表現です。  新入社員の山田君はいつも偉そうに指示を出す。まるで自分が社長である**かのように**振る舞っている。" }},

    // --- 2. 行動の対象かテーマか：「【どんな人に】対して接する」のコロケーション ---
    {
        id: "n3_g2_002",
        type: "grammar_adaptive",
        baseGrammar: "〜に対して / 〜について",
        scenarioCategory: "friend_praise",
        audioKey: "voice_n3_g2_002",
        japanese: "田(た)中(なか)さんは、どんな人(ひと)に（　　　）も優(やさ)しく丁(てい)寧(ねい)な言(こと)葉(ば)で接(せっ)する素(す)晴(ば)らしい人(ひと)だ。",
        english: "Mr. Tanaka is a wonderful person who treats absolutely anyone with kindness and polite words.",
        options: ["対して", "ついて", "とって", "かけて"],
        correct: "対して",
        distractors: {
            "ついて": {
                followUpQuestionId: "n3_g2_002_followup_tsuite",

                nuanceExplanation: "💡 A very common trap! '〜について' is used when talking or thinking 'ABOUT' a topic/information. Since Tanaka is interacting directly WITH someone, you must use '〜に対して' (toward). You can't just talk 'about' the customers! haha",
            },
            "とって": { nuanceExplanation: "💡 Oh no! '〜にとって' means 'from the perspective of' (e.g., 'From my perspective, Tanaka is wonderful'). It doesn't work to show the target of Tanaka's kindness." },
            "かけて": { nuanceExplanation: "💡 '〜にかけて' means 'throughout' a time or space (from Monday to Tuesday, etc). It doesn't connect logically here!" }
        }
    ,
        "explanation": { "en": "「～に対して（も）」 indicates the target or recipient of an action or emotion. When used with 「も」, it emphasizes that the action applies to absolutely *anyone* or *anything* in that category, without exception. It expresses a broad scope.  田中さんは、どんな人に**対して**も優しく丁寧な言葉で接する素晴らしい人だ。", "ja": "「～に対して（も）」は、行為や感情の対象を示します。「も」が付くと、例外なくその対象に当てはまることを強調する表現です。  田中さんは、どんな人に**対して**も優しく丁寧な言葉で接する素晴らしい人だ。" }},

    // --- 3. 組織のルール vs 個人の習慣：「【規則で】〜ことになっている」の絶対的縛り ---
    {
        id: "n3_g2_003",
        type: "grammar_adaptive",
        baseGrammar: "〜ことになっている / 〜ことにしている",
        scenarioCategory: "corporate_rules",
        audioKey: "voice_n3_g2_003",
        japanese: "工(こう)場(じょう)の規(き)則(そく)で、毎(まい)朝(あさ)9時(じ)から社(しゃ)員(いん)全(ぜん)員(いん)でラジオ体(たい)操(そう)をする（　　　）。",
        english: "According to the factory rules, it is mandatory that all employees do morning exercises together at 9 AM.",
        options: ["ことになっている", "ことにしている", "はずになっている", "わけにしている"],
        correct: "ことになっている",
        distractors: {
            "ことにしている": {
                followUpQuestionId: "n3_g2_003_followup_kotonishiteiru",

                nuanceExplanation: "💡 Close! 'ことにしている' is for personal habits you decided yourself (like jogging every day). But this is a factory rule! If you use this, it sounds like each employee personally decided to do gymnastics on their own! haha Use 'ことになっている' for strict group rules.",
            },
            "はずになっている": { nuanceExplanation: "💡 This would mean 'It is expected to happen', which lacks the strong 'This is the mandatory rule' nuance that factory rules usually carry." },
            "わけにしている": { nuanceExplanation: "💡 Nice try, but 'わけにする' doesn't exist as a grammar structure in Japanese! Keep it simple with 'ことになっている'." }
        }
    ,
        "explanation": { "en": "「～ことになっている」 expresses something that has been decided or established as a rule, custom, or schedule. It implies an external decision, not the speaker\'s personal will. It translates to \"it has been decided that,\" \"it is a rule that,\" or \"it\'s supposed to be.\"  工場の規則で、毎朝9時から社員全員でラジオ体操をする**ことになっている**。", "ja": "「～ことになっている」は、規則、習慣、予定など、外部によって決められたことを表します。話者個人の意思ではないニュアンスです。  工場の規則で、毎朝9時から社員全員でラジオ体操をする**ことになっている**。" }},

    // --- 4. 覚悟・決意の接続：「決めた【からには】諦めない」のコロケーション ---
    {
        id: "n3_g2_004",
        type: "grammar_adaptive",
        baseGrammar: "〜からには / 〜おかげで",
        scenarioCategory: "personal_resolve",
        audioKey: "voice_n3_g2_004",
        japanese: "一(いち)度(ど)やると決(き)めた（　　　）、どんなに辛(つら)くても最(さい)後(ご)まで絶(ぜっ)対(たい)に諦(あきら)めないつもりだ。",
        english: "Now that I have decided to do it, I have absolutely no intention of giving up until the end, no matter how hard it is.",
        options: ["からには", "おかげで", "ためには", "とたんに"],
        correct: "からには",
        distractors: {
            "おかげで": {
                followUpQuestionId: "n3_g2_004_followup_karaniwa",
 nuanceExplanation: "💡 '〜おかげで' is used to show gratitude for a good result ('Thanks to...'). You can't use it to express your own strong future determination to not give up! Unless you are thanking your past self, maybe? haha" },
            "ためには": { nuanceExplanation: "💡 This implies 'In order to decide, I won't give up'. But you already decided! '〜からには' properly means 'Now that I have committed to it'." },
            "とたんに": { nuanceExplanation: "💡 '〜とたんに' means an unexpected event happened right after. 'Right after I decided, I naturally refused to give up' doesn't quite sound like the strong battle cry we want!" }
        }
    ,
        "explanation": { "en": "「～からには」 means \"now that; since; so long as.\" It expresses that once a certain condition or decision has been met, a strong resolve or natural consequence follows. It implies a sense of obligation or determination stemming from that initial condition.  一度やると決めた**からには**、どんなに辛くても最後まで絶対に諦めないつもりだ。", "ja": "「～からには」は、「～以上は」「～なのだから」という意味で、ある条件や決定が成立した以上、強い決意や当然の結果が続くことを表します。  一度やると決めた**からには**、どんなに辛くても最後まで絶対に諦めないつもりだ。" }},

    // --- 5. 状態の変化前 vs はっきりした期間：「温かい【うちに】食べる」の絶対的縛り ---
    {
        id: "n3_g2_005",
        type: "grammar_adaptive",
        baseGrammar: "〜うちに / 〜間に",
        scenarioCategory: "dining_hospitality",
        audioKey: "voice_n3_g2_005",
        japanese: "せっかく作(つく)ってくれた料(りょう)理(り)だから、温(あたた)かい（　　　）食(た)べましょう。",
        english: "Since they took the trouble to cook for us, let's eat it while it's still warm.",
        options: ["うちに", "間に", "からには", "おかげで"],
        correct: "うちに",
        distractors: {
            "間に": {
                followUpQuestionId: "n3_g2_005_followup_aidani",
 nuanceExplanation: "💡 '〜間に' is generally used with clear timeframes (from 1:00 to 2:00) or actions with a defined start and end. When talking about states that will change naturally (like food getting cold), '〜うちに' is the standard phrase!" }
        }
    ,
        "explanation": { "en": "「～うちに」 means \"while; during.\" It indicates that an action should be taken or a state exists within a certain period or before a condition changes. It implies making the most of a limited time or opportunity. Connects to verbs, い-adjectives, or nouns.  せっかく作ってくれた料理だから、温かい**うちに**食べましょう。", "ja": "「～うちに」は、ある期間や状態が変わる前に、ある行動をするべきだ、という意味です。動詞の辞書形や「い形容詞＋うちに」などに接続します。  せっかく作ってくれた料理だから、温かい**うちに**食べましょう。" }},

    // --- 6. 毎回の習慣か、ついでか：「出張の【たびに】」 ---
    {
        id: "n3_g2_006",
        type: "grammar_adaptive",
        baseGrammar: "〜たびに / 〜ついでに",
        scenarioCategory: "family_habits",
        audioKey: "voice_n3_g2_006",
        japanese: "主(しゅ)人(じん)は出(しゅっ)張(ちょう)に行(い)く（　　　）必(かなら)ずお土(みやげ)を買(か)ってきてくれる。",
        english: "Every time my husband goes on a business trip, he always brings back a souvenir without fail.",
        options: ["たびに", "ついでに", "途中で", "どころか"],
        correct: "たびに",
        distractors: {
            "ついでに": {
                followUpQuestionId: "n3_g2_006_followup_tsuiden",

                nuanceExplanation: "💡 Good guess! '〜ついでに' means doing a secondary action on the side. But because of '必ず' (always/without fail), we want to emphasize 'every single time this happens'. Therefore, '〜たびに' is the perfect fit!",
            },
            "途中で": { nuanceExplanation: "💡 '途中で' just means 'on the way'. It completely misses the emphasis on 'always actively bringing back a souvenir' as a recurring habit." },
            "どころか": { nuanceExplanation: "💡 '〜どころか' means 'Far from it...'. It would mean he doesn't even go on business trips at all!" }
        }
    ,
        "explanation": { "en": "「～たびに」 means \"every time; whenever.\" It indicates that a certain action or event always occurs whenever a specific condition is met or a certain situation arises. It describes a repeated, habitual pattern.  主人は出張に行く**たびに**必ずお土産を買ってきてくれる。", "ja": "「～たびに」は、「～する時はいつも」という意味で、ある出来事が起こる度に、別の出来事が繰り返し起こることを表します。  主人は出張に行く**たびに**必ずお土産を買ってきてくれる。" }},

    // --- 7. さらならる付加 VS マイナスの原因 ---
    {
        id: "n3_g2_007",
        type: "grammar_adaptive",
        baseGrammar: "〜ばかりか / 〜ばかりに",
        scenarioCategory: "extreme_situations",
        audioKey: "voice_n3_g2_007",
        japanese: "あの新(あたら)しいレストランは、料(りょう)理(り)がマズい（　　　）、店(てん)員(いん)の態(たい)度(ど)まですごく悪(わる)かった。",
        english: "That new restaurant not only had terrible food, but the staff's attitude was awful too.",
        options: ["ばかりか", "ばかりに", "からには", "にもかかわらず"],
        correct: "ばかりか",
        distractors: {
            "ばかりに": {
                followUpQuestionId: "n3_g2_007_followup_bakarini",

                nuanceExplanation: "💡 It's so easy to mix these up! '〜ばかりに' means 'Simply because of X, a terrible result happened'. Here, we are linking two bad points together ('Not only is the food bad, but ALSO...'). So '〜ばかりか' is what you need!",
            },
            "にもかかわらず": { nuanceExplanation: "💡 This means 'Despite the fact that...'. It would mean the attitude was bad DESPITE the food being bad, which makes no sense logically! haha" },
            "からには": { nuanceExplanation: "💡 '〜からには' means 'Now that...'. 'Now that the food is bad, the attitude is bad!' - this sounds like the staff is taking revenge on the customers!" }
        }
    ,
        "explanation": { "en": "「～ばかりか」 means \"not only... but also (even).\" It\'s used to add another surprising or undesirable fact or situation to an already mentioned negative one, emphasizing that the situation is even worse than initially stated.  あの新しいレストランは、料理がマズい**ばかりか**、店員の態度まですごく悪かった。", "ja": "「～ばかりか」は、「～だけでなく、その上～も」という意味で、既に悪い状況に加えて、さらに悪い事実や状況があることを強調する表現です。  あの新しいレストランは、料理がマズい**ばかりか**、店員の態度まですごく悪かった。" }},

    // --- 8. 放置した悪い状態 VS そのままの状態 ---
    {
        id: "n3_g2_008",
        type: "grammar_adaptive",
        baseGrammar: "〜っぱなし / 〜まま",
        scenarioCategory: "house_rules",
        audioKey: "voice_n3_g2_008",
        japanese: "ちょっと！使(つか)ったハサミを出(だ)し（　　　）にしないで、ちゃんと元(もと)の場(ば)所(しょ)に戻(もど)してよ。",
        english: "Hey! Don't leave the scissors lying around; put them back where they belong.",
        options: ["っぱなし", "まま", "きり", "としたら"],
        correct: "っぱなし",
        distractors: {
            "まま": {
                followUpQuestionId: "n3_g2_008_followup_mama",

                nuanceExplanation: "💡 The meaning makes total sense! But '〜っぱなし' carries a stronger negative/critical nuance when someone irresponsibly neglects the expected follow-up (like leaving water running, or not puting things back). Mom is usually angry when using 'っぱなし'! haha",
            },
            "きり": { nuanceExplanation: "💡 Close! '〜きり' means doing something once and never returning (e.g. 'He left and hasn't returned since'). You can't use it for scissors!" },
            "としたら": { nuanceExplanation: "💡 '〜としたら' means 'If we assume that...'. Let's focus on cleaning up the scissors first! haha" }
        }
    ,
        "explanation": { "en": "「～っぱなし」 means \"leaving something in a certain state; leaving something as it is.\" It implies that an action was done and then left unfinished, often with a nuance of carelessness or neglect. It attaches to the masu-stem of verbs.  ちょっと！使ったハサミを出し**っぱなし**にしないで、ちゃんと元の場所に戻してよ。", "ja": "「～っぱなし」は、ある動作をした後、その状態のまま放置していることを表します。不注意や無頓着な気持ちが込められています。  ちょっと！使ったハサミを出し**っぱなし**にしないで、ちゃんと元の場所に戻してよ。" }},

    // --- 9. 確信 VS 単なる〜だけだ ---
{
    id: "n3_g2_009",
        type: "grammar_adaptive",
            baseGrammar: "〜に違いない / 〜にすぎない",
                scenarioCategory: "investigation",
                    japanese: "防(ぼう)犯(はん)カメラの映(えい)像(ぞう)を見(み)れば、犯(はん)人(にん)はあの男(おとこ)である（　　　）。",
                        english: "Looking at the security camera footage, there's absolutely no doubt that man is the culprit.",
                            options: ["に違いない", "にすぎない", "までもない", "わけがない"],
                                correct: "に違いない",
                                    distractors: {
        "にすぎない": {
                followUpQuestionId: "n3_g2_009_followup_nisuginai",

            nuanceExplanation: "💡 Oh no! '〜にすぎない' means 'nothing more than / just merely'. If you say 'He is merely the culprit', you sound way too calm about catching a criminal! The speaker is confident, so 'に違いない' (no doubt) is the right choice.",
        },
        "までもない": { nuanceExplanation: "💡 This means 'There is no need to even do X' (e.g. 'No need to explain'). It doesn't connect grammatically to 'being the culprit'!" },
        "わけがない": { nuanceExplanation: "💡 If you use 'わけがない', you are firmly declaring 'There is NO WAY he is the culprit!' The poor security camera footage is being completely ignored! haha" }
    }
,
        "explanation": { "en": "「～に違いない」 means \"must be; I\'m sure that; there\'s no doubt that.\" It expresses a strong conviction or certainty about something based on evidence, reasoning, or logical conclusion. It\'s a subjective judgment.  防犯カメラの映像を見れば、犯人はあの男である**に違いない**。", "ja": "「～に違いない」は、状況や根拠から考えて、きっとそうだ、間違いない、と強く確信していることを表します。  防犯カメラの映像を見れば、犯人はあの男である**に違いない**。" }},

// --- 10. 仮定 VS 逆接仮定：たとえ〜でも ---
{
    id: "n3_g2_010",
        type: "grammar_adaptive",
            baseGrammar: "〜としたら / 〜としても",
                scenarioCategory: "hypothetical_debate",
                    japanese: "いくらお腹(なか)が空(す)いていた（　　　）、人(ひと)のケーキを勝(かっ)手(て)に食(た)べるのは良(よ)くないよ。",
                        english: "No matter how hungry you might have been, it's not good to eat someone else's cake without asking.",
                            options: ["としても", "としたら", "として", "からして"],
                                correct: "としても",
                                    distractors: {
        "としたら": {
                followUpQuestionId: "n3_g2_010_followup_toshitara",

            nuanceExplanation: "💡 Very close! '〜としたら' sets up a normal 'If' hypothesis. But look at the 'いくら (no matter how)' at the start! To match that and say 'EVEN IF we assume X', you absolutely need '〜としても'.",
        },
        "として": { nuanceExplanation: "💡 '〜として' is used for a role or perspective ('As a teacher...'). 'As a hungry stomach' doesn't quite work!" },
        "からして": { nuanceExplanation: "💡 This means 'starting even from ~', usually followed by negative evaluations. 'Starting even from the hunger, you shouldn't eat cake'... makes no sense! haha" }
    }
,
        "explanation": { "en": "「～にしても」 means \"even if; even though; no matter how.\" It acknowledges a situation or fact but then expresses a judgment or opinion that contradicts or qualifies it. It implies that the acknowledged fact doesn\'t justify a certain action or consequence.  いくらお腹が空いていた**にしても**、人のケーキを勝手に食べるのは良くないよ。", "ja": "「～にしても」は、「～だとしても」という意味で、ある事実を認めながらも、その状況ではなお不適切だという意見を述べる際に使われます。  いくらお腹が空いていた**にしても**、人のケーキを勝手に食べるのは良くないよ。" }},

// --- 11. 手段・原因 VS 伝聞の出処 ---
{
    id: "n3_g2_011",
        type: "grammar_adaptive",
            baseGrammar: "〜によって / 〜によると",
                scenarioCategory: "news_report",
                    japanese: "新(しん)聞(ぶん)のニュース（　　　）、来(らい)年(ねん)から消(しょう)費(ひ)税(ぜい)がさらに上(あ)がるそうだ。",
                        english: "According to the news in the paper, it seems the consumption tax will be raised further starting next year.",
                            options: ["によると", "によって", "について", "にとって"],
                                correct: "によると",
                                    distractors: {
        "によって": {
                followUpQuestionId: "n3_g2_011_followup_niyotte",

            nuanceExplanation: "💡 This is a classic N3 trap! '〜によって' usually means 'due to X' or 'by means of X'. When you are quoting a source of information (like the news) that leads to hearsay ('〜そうだ / it seems'), you must use '〜によると' (According to...).",
        },
        "について": { nuanceExplanation: "💡 This means 'about'. You wouldn't say 'About the news, taxes will rise'!" },
        "にとって": { nuanceExplanation: "💡 This means 'from the perspective of'. Taxes rising might be bad 'for' us, but the news itself doesn't have an opinion! haha" }
    }
,
        "explanation": { "en": "「～によると」 means \"according to.\" It\'s used when quoting or citing the source of information, such as news, reports, or someone\'s statement. It indicates that the speaker is conveying information obtained from elsewhere.  新聞のニュース**によると**、来年から消費税がさらに上がるそうだ。", "ja": "「～によると」は、情報源を述べる際に使います。「～の話では」「～で聞くところでは」という意味で、他から得た情報を伝える表現です。  新聞のニュース**によると**、来年から消費税がさらに上がるそうだ。" }},

// --- 12. 絶対〜ない強い否定 VS 〜するのは良くない ---
{
    id: "n3_g2_012",
        type: "grammar_adaptive",
            baseGrammar: "〜わけがない / 〜べきではない",
                scenarioCategory: "logical_deduction",
                    japanese: "あんなに真面目な高橋君が、そんなひどい嘘をつく（　　　）よ！",
                    hiragana: "あんなにまじめなたかはしくんが、そんなひどいうそをつく（　　　）よ！",
                    english: "There is absolutely no way that earnest Takahashi would tell such a terrible lie!",
                    options: ["わけがない", "べきではない", "に違いない", "かもしれない"],
                    correct: "わけがない",
                    distractors: {
                        "べきではない": {
                            followUpQuestionId: "n3_g2_012_followup_beki",
                            nuanceExplanation: "💡 '〜べきではない' is a moral judgment meaning 'You should not do ~'. So if you use it here, you're saying 'Takahashi SHOULD naturally lie, but he shouldn't right now!' haha The speaker is denying the possibility entirely, so 'わけがない' (no way!) is correct."
                        },
                        "に違いない": { nuanceExplanation: "💡 'に違いない' expresses absolute confidence ('He definitely lied!'). But you just called him earnest! Defend your friend!" },
                        "かもしれない": { nuanceExplanation: "💡 'He might have lied' – This is way too weak of a defense for someone you say is so earnest! Be more confident with 'わけがない'!" }
    }
,
        "explanation": { "en": "「～はずがない」 means \"there is no way that ~; cannot possibly ~.\" It expresses strong negation or disbelief, indicating that something is highly improbable or impossible based on common sense, evidence, or the speaker\'s judgment.  あんなに真面目な高橋君が、そんなひどい嘘をつく**はずがない**よ！", "ja": "「～はずがない」は、「～なわけがない」という意味で、常識や状況から考えて、絶対にありえないことを強く否定する表現です。  あんなに真面目な高橋君が、そんなひどい嘘をつく**はずがない**よ！" }},

// --- 13. 〜したあとで・準備として VS 〜する間に ---
{
    id: "n3_g2_013",
        type: "grammar_adaptive",
            baseGrammar: "〜うえで / 〜うちに",
                scenarioCategory: "important_decisions",
                    japanese: "ご契(けい)約(やく)の件(けん)は、家(か)族(ぞく)とよく相(そう)談(だん)した（　　　）、お返(へん)事(じ)いたします。",
                        options: ["うえで", "うちに", "ついでに", "最中に"],
                            correct: "うえで",
                                distractors: {
        "うちに": {
                followUpQuestionId: "n3_g2_013_followup_uchini",

            nuanceExplanation: "💡 Very common mistake! '〜うちに' means 'while a certain state persists'. But look at the verb '相談した (past tense)'. To say 'Subsequent to completing X, I will do Y', the formal combination is 'V-ta + うえで'.",
        },
        "ついでに": { nuanceExplanation: "💡 '〜ついでに' means 'doing Y casually on the side'. 'I consulted my family, and on the side, I'll sign this major contract'... That's way too casual for a big business decision! haha" },
        "最中に": { nuanceExplanation: "💡 '〜最中' means 'Right in the exact middle'. Replying to a contract RIGHT in the middle of a family meeting is pretty impressive multitasking! Use 'うえで' (after concluding) instead." }
    }
,
        "explanation": { "en": "「～上で」 means \"after (doing something); upon (doing something).\" It indicates that one action is thoroughly completed and then, based on the results or consideration of that first action, the next action is taken. Often used for careful decision-making processes.  ご契約の件は、家族とよく相談した**上で**、お返事いたします。", "ja": "「～上で」は、「～てから」という意味で、ある行動を十分に行ってから、その結果や判断に基づいて次の行動をとることを表します。  ご契約の件は、家族とよく相談した**上で**、お返事いたします。" }},

// --- 14. 比例的変化 VS 交代 ---
{
    id: "n3_g2_014",
        type: "grammar_adaptive",
            baseGrammar: "〜にともなって / 〜に代わって",
                scenarioCategory: "social_trends",
                    japanese: "経(けい)済(ざい)の成(せい)長(ちょう)（　　　）、人(ひと)々(びと)の生(せい)活(かつ)スタイルも大(おお)きく変(か)わってきた。",
                        english: "As the economy grew, people's lifestyles have also changed greatly alongside it.",
                            options: ["にともなって", "に代わって", "に先立って", "にしても"],
                                correct: "にともなって",
                                    distractors: {
        "に代わって": {
            followUpQuestionId: "n3_g2_014_followup_nikawatte",
            nuanceExplanation: "💡 '~ ni kawatte' means 'in place of / instead of' someone or something. To express a proportional change where B changes as a result of A changing, you must use '~ ni tomonatte' (as / along with)."
        },
        "に先立って": {
            followUpQuestionId: "n3_g2_014_followup_nisakidatte",
            nuanceExplanation: "💡 'に先立って' means 'Prior to'. Here the economy already grew causing lifestyle changes! 'に先立って' breaks the logical timeline."
        },
        "にしても": { nuanceExplanation: "💡 Means 'even if', breaking the logic." }
    }
,
        "explanation": { "en": "「～に伴って」 means \"along with; as a result of; accompanying.\" It indicates that one thing changes or occurs alongside another, suggesting a correlation or consequence. Often used for gradual or continuous changes.  経済の成長**に伴って**、人々の生活スタイルも大きく変わってきた。", "ja": "「～に伴って」は、あることが起こると、それに合わせて別のことも起こる、という意味です。変化や関連性を表します。  経済の成長**に伴って**、人々の生活スタイルも大きく変わってきた。" }},

// --- 15. 〜が一番だ強調 VS 〜すら ---
{
    id: "n3_g2_015",
        type: "grammar_adaptive",
            baseGrammar: "〜こそ / 〜さえ",
                scenarioCategory: "effort_victory",
                    japanese: "毎(まい)日(にち)の地(じ)道(みち)な努(ど)力(りょく)（　　　）が、最(さい)後(ご)に大(おお)きな成(せい)功(こう)につながるのだ。",
                        english: "It is the very steady daily effort that leads to huge success in the end.",
                            options: ["こそ", "さえ", "まで", "ばかり"],
                                correct: "こそ",
                                    distractors: {
        "さえ": {
                followUpQuestionId: "n3_g2_015_followup_sae",

            nuanceExplanation: "💡 This is tricky! '〜さえ' gives an extreme example meaning 'even' (e.g., 'even a child knows'). But here, we want to strongly emphasize 'IT IS THIS EXACT THING (and nothing else) that leads to success'. For that dramatic emphasis, '〜こそ' is the king!",
        },
        "まで": { nuanceExplanation: "💡 '〜まで' means 'to the extent of' or 'until'. It doesn't connect beautifully with the subject marker 'が' to show who the true hero of success is!" },
        "ばかり": { nuanceExplanation: "💡 '〜ばかり' means 'only'. 'Only daily effort leads to success' technically makes sense, but it lacks the passionate 'IT IS PRECISELY THIS!' drama of 'こそ'!" }
    }
,
        "explanation": { "en": "「～こそ」 is an emphatic particle meaning \"it is precisely ~ that; indeed; certainly.\" It strongly emphasizes the preceding word or phrase, highlighting it as the essential or most important element, often in contrast to others.  毎日の地道な努力**こそ**が、最後に大きな成功につながるのだ。", "ja": "「～こそ」は、前にある言葉を強調する助詞で、「～がまさに」「～以外にはない」という意味を持ちます。特に重要であることを示します。  毎日の地道な努力**こそ**が、最後に大きな成功につながるのだ。" }},

// --- 16. ピークの中断 VS 別の行動の機会利用 ---
{
    id: "n3_g2_016",
        type: "grammar_adaptive",
            baseGrammar: "〜最中に / 〜ついでに",
                scenarioCategory: "bad_timing",
                    japanese: "大(だい)事(じ)なスピーチをしている（　　　）、急(きゅう)に停(てい)電(でん)でマイクが使(つか)えなくなった。",
                        english: "Right in the exact middle of giving an important speech, there was a sudden power outage and the mic stopped working.",
                            options: ["最中に", "ついでに", "ために", "おかげで"],
                                correct: "最中に",
                                    distractors: {
        "ついでに": {
                followUpQuestionId: "n3_g2_016_followup",

            nuanceExplanation: "💡 '〜ついでに' means 'doing Y as a secondary action while purposely doing X'. A sudden power outage isn't a convenient chore you planned to do on the side! haha The outage is a bad interruption at a critical moment, so use '〜最中に'.",
        }
    }
,
        "explanation": { "en": "This expression, 「〜最中に」, indicates that an unexpected event occurred precisely in the middle of another action or situation. It emphasizes the timing of the interruption, suggesting something happened while a particular activity was underway. You can use it with the -ている form of a verb or with a noun followed by の. For example: 大事なスピーチをしている**最中に**、急に停電でマイクが使えなくなった。", "ja": "ある行動の真っ最中に、予期せぬ出来事が起こったことを表します。動作の途中に何かがあった、という強調です。" }},

// --- 17. Half-finished vs Cannot finish entirely ---
{
    id: "n3_g2_017",
        type: "grammar_adaptive",
            baseGrammar: "〜かけだ / 〜きれない",
                scenarioCategory: "food_leftovers",
                    japanese: "テーブルの上(うえ)に、昨日(きのう)兄(あに)が飲(の)み（　　　）のジュースが置(お)いてある。",
                    audioText: "テーブルのうえに、きのうあにがのみ（　　　）のジュースがおいてある。",
                        english: "On the table, there is a half-drank juice that my older brother was drinking yesterday.",
                            options: ["かけ", "きれない", "つつある", "まま"],
                                correct: "かけ",
                                    distractors: {
        "きれない": {
                followUpQuestionId: "n3_g2_017_followup",

            nuanceExplanation: "💡 '〜きれない' means 'unable to finish completely due to its massive size or limits' (e.g. 'too much food to eat'). To simply describe a noun physically sitting there in a 'halfway done' state, attach '〜かけ' to the verb stem (nomi-kake).",
        },
        "つつある": { nuanceExplanation: "💡 '〜つつある' is a very formal expression for 'is slowly changing right now'. 'The juice is slowly drinking...'—Wait, the juice is alive?! haha" },
        "まま": { nuanceExplanation: "💡 'まま' means 'left as is'. But you can't attach it directly to the masu-stem of a verb (飲みまま is grammatically incorrect). It has to be 飲んだまま!" }
    }
,
        "explanation": { "en": "This grammar point, 「〜かけの」, is formed by attaching 「かけ」 to a verb stem. It describes a state where an action has been started but is not yet finished. It often implies that the item or action is left incomplete or half-done. For example: テーブルの上に、昨日兄が飲み**かけ**のジュースが置いてある。", "ja": "動詞のます形について、その動作が途中で中断された状態を表します。まだ終わっていないことを示します。" }},

// --- 18. Current continued change vs Will change from now ---
{
    id: "n3_g2_018",
        type: "grammar_adaptive",
            baseGrammar: "〜つつある / 〜ていく",
                scenarioCategory: "social_changes",
                    japanese: "データを確(かく)認(にん)すると、今(いま)まさに電(でん)子(し)マネーの利(り)用(よう)者(しゃ)が増(ふ)え（　　　）あるのがわかる。",
                        english: "Looking at the data, you can see that the number of e-money users is gradually increasing right at this very moment.",
                            options: ["つつ", "てい", "ながら", "がちで"],
                                correct: "つつ",
                                    distractors: {
        "てい": {
                followUpQuestionId: "n3_g2_018_followup",

            nuanceExplanation: "💡 Careful here! To use '〜ていく' (it will keep increasing from now on), the structure MUST be '増え[ていく]'. Since the prompt only gives the verb stem '増え', you have to connect it to '〜つつある' (増えつつある) to express the slow, ongoing progression right now!",
        },
        "ながら": { nuanceExplanation: "💡 '〜ながら' means 'while doing two things at once'. Is the number of users doing its homework while increasing? haha" },
        "がちで": { nuanceExplanation: "💡 '〜がち' means 'tends to happen (usually negative)', like 'tends to get sick'. The number of users doesn't 'tend to increase' as a bad habit!" }
    }
,
        "explanation": { "en": "「〜つつある」 expresses that something is gradually progressing or changing. It signifies an ongoing process or trend, often seen in formal or written contexts. It indicates a continuous, slow transformation over time and attaches to the stem form of a verb. For example: データを確(かく)認(にん)すると、今(いま)まさに電(でん)子(し)マネーの利(り)用(よう)者(しゃ)が増(ふ)え**つつ**あるのがわかる。", "ja": "変化がゆっくりと進行中であることを示します。徐々に～している、という意味で、堅い表現です。" }},

// --- 19. In exchange for vs Despite the fact that / Criticism ---
{
    id: "n3_g2_019",
        type: "grammar_adaptive",
            baseGrammar: "〜代わりに / 〜くせに",
                scenarioCategory: "work_agreements",
                    japanese: "休(やす)みの日(ひ)に仕(し)事(ごと)を手(て)伝(つだ)ってあげる（　　　）、夜(よる)はおいしい焼(や)肉(にく)を奢(おご)ってね！",
                        english: "In exchange for helping you with your work on my day off, you better treat me to delicious yakiniku tonight!",
                            options: ["代わりに", "くせに", "とおりに", "うえに"],
                                correct: "代わりに",
                                    distractors: {
        "くせに": {
                followUpQuestionId: "n3_g2_019_followup",

            nuanceExplanation: "💡 Wait! '〜くせに' carries deep blame or criticism ('Even though you did X...'). If you use it here, you're saying 'Even though I helped you with your work, treat me to meat!'. Why are you so angry at them while asking for a favor?! haha Use '〜代わりに' to negotiate a fair exchange.",
        },
        "とおりに": { nuanceExplanation: "💡 This means 'exactly as'. 'Exactly as I helped you, buy me meat!' doesn't make grammatical sense." },
        "うえに": { nuanceExplanation: "💡 '〜うえに' means 'Not only A, but also B'. 'Not only did I help you, but treat me to meat!' Wait, you're ordering them around after helping them?! Let's suggest it as a trade instead with '代わりに'!" }
    }
,
        "explanation": { "en": "This phrase, 「〜かわりに」, means \"in exchange for\" or \"as a substitute for.\" It indicates that one action or item is given or done in return for another. It can also imply doing something instead of another option. It can attach to verbs/い-adjectives/な-adjectives in plain form, or nouns with の. For example: 休みの日(ひ)に仕事を手伝ってあげる**かわりに**、夜はおいしい焼肉を奢ってね！", "ja": "あることの代償や交換として、別のことを行う際に使います。「～する代わりに、～する」という関係を表します。" }},

// --- 20. Thanks to / Positive vs Because of / Negative blame ---
{
    id: "n3_g2_020",
        type: "grammar_adaptive",
            baseGrammar: "〜おかげで / 〜せいで",
                scenarioCategory: "gratitude",
                    japanese: "先(せん)輩(ぱい)が丁(てい)寧(ねい)に教(おし)えてくれた（　　　）、仕(し)事(ごと)のミスがぐっと減(へ)りました。",
                        english: "Thanks to you teaching me so carefully, senpai, my mistakes at work have drastically decreased.",
                            options: ["おかげで", "せいで", "からには", "あまりに"],
                                correct: "おかげで",
                                    distractors: {
        "せいで": {
                followUpQuestionId: "n3_g2_020_followup",

            nuanceExplanation: "💡 Oh no! '〜せいで' is used to BLAME someone for a terrible result. A decrease in mistakes is a wonderfully positive outcome! If you say 'せいで', it sounds like you are being sarcastic and actually hate the senior's advice! haha Always use '〜おかげで' for gratitude.",
        },
        "からには": { nuanceExplanation: "💡 This expresses determination ('Since the senior taught me, I will...'). 'I will decrease my mistakes' is good, but 'mistakes decreased' is a state that already happened." },
        "あまりに": { nuanceExplanation: "💡 '〜あまりに' means 'so much that...'. 'Because the senior taught me SO much, my mistakes decreased' kind of makes sense in English, but grammatically in Japanese it's incomplete without a feeling or emotion attached!" }
    }
,
        "explanation": { "en": "「〜おかげで」 is used to express gratitude for a positive result that occurred due to someone\'s actions or a particular situation. It connects a cause (often positive) to its beneficial effect, emphasizing that the good outcome was thanks to something. It attaches to verbs/い-adjectives/な-adjectives in plain form, or nouns with の. For example: 先輩が丁寧に教えてくれた**おかげで**、仕事のミスがぐっと減りました。", "ja": "何か良いことが起こった原因や理由を示す際に使います。その結果に感謝する気持ちが含まれます。" }},
    // --- 21. 直後の劇的な変化（時間）：「〜とたんに」 ---
    {
        id: "n3_g2_021",
        type: "grammar_adaptive",
        baseGrammar: "〜とたんに",
        scenarioCategory: "daily_surprise",
        audioKey: "voice_n3_surprise_01",
        japanese: "ドアを開けた（　　　）、強い風が吹き込んできた。",
        hiragana: "ドアをあけた（　　　）、つよいかぜがふきこんできた。",
        english: "As soon as I opened the door, a strong wind blew in.",
        options: ["とたんに", "かのように", "うちに", "最中に"],
        correct: "とたんに",
        distractors: {
            "かのように": {
                followUpQuestionId: "n3_g2_021_followup_totanni",

                nuanceExplanation: "💡 'かのように' means 'As if' (e.g., as if it were a dream). You actually opened the door, it's not a simile!"
            },
            "うちに": {
                nuanceExplanation: "💡 'うちに' means 'while' (a continuous state). But a strong wind blowing in is a sudden, dramatic action that happens right after opening, which makes 'とたんに' perfect!"
            },
            "最中に": {
                nuanceExplanation: "💡 '最中に' means 'Right in the middle of doing something'. You already fully opened the door."
            }
        }
    ,
        "explanation": { "en": "「〜とたん」 means \"as soon as\" or \"the moment.\" It signifies that an action or event immediately follows another, often unexpectedly or abruptly. It is usually used with a past tense verb (た形) before it, indicating a swift, direct cause-and-effect relationship. For example: ドアを開けた**とたん**、強い風が吹き込んできた。", "ja": "ある動作や事態が起こった直後に、別の事態がすぐに発生したことを表します。意外性を含みます。" }},

    // --- 22. 空間・時間のおおまかな範囲：「〜から〜にかけて」 ---
    {
        id: "n3_g2_022",
        type: "grammar_adaptive",
        baseGrammar: "〜から〜にかけて",
        scenarioCategory: "news_weather",
        audioKey: "voice_n3_weather_02",
        japanese: "明日は東京（　　　）、大雨になるでしょう。",
        hiragana: "あしたはとうきょう（　　　）、おおあめになるでしょう。",
        english: "Tomorrow, it will likely rain heavily from Tokyo spanning over to Osaka.",
        options: ["から大阪にかけて", "から大阪まで", "として大阪として", "にとって大阪にとって"],
        correct: "から大阪にかけて",
        distractors: {
            "から大阪まで": {
                followUpQuestionId: "n3_g2_022_followup_nikakete",

                nuanceExplanation: "💡 Very close! '〜から〜まで' means exactly from point A to point B. However, for weather forecasts where the area is rough and spans across a general region, '〜にかけて' is the standard professional phrasing."
            },
            "として大阪として": {
                nuanceExplanation: "💡 'として' means 'As' (e.g., As a teacher). You can't use it for geographical spans."
            },
            "にとって大阪にとって": {
                nuanceExplanation: "💡 'にとって' means 'From the perspective/importance of X'. That doesn't describe where rain is falling!"
            }
        }
    ,
        "explanation": { "en": "「〜から〜にかけて」 indicates a range, usually in terms of location or time. It means \"from...to...\" or \"over the period/region of...\". It implies a general spread or extent rather than precise, fixed boundaries. It connects two nouns specifying the start and end of the range. For example: 明日は東京**から大阪にかけて**、大雨になるでしょう。", "ja": "場所や時間など、ある範囲のおおよそ全体にわたることを示します。出発点から終点までの広がりを表します。" }},

    // --- 23. 前提条件の強調：「〜てからでないと」 ---
    {
        id: "n3_g2_023",
        type: "grammar_adaptive",
        baseGrammar: "〜てからでないと",
        scenarioCategory: "business_formal",
        audioKey: "voice_n3_formal_02",
        japanese: "この契約書は、社長に確認し（　　　）、サインできません。",
        hiragana: "このけいやくしょは、しゃちょうにかくにんし（　　　）、サインできません。",
        english: "I cannot sign this contract until after I have confirmed with the president.",
        options: ["てからでないと", "たうえで", "たあげくに", "て以来"],
        correct: "てからでないと",
        distractors: {
            "たうえで": {
                followUpQuestionId: "n3_g2_023_followup_tekaradenaito",

                nuanceExplanation: "💡 '〜た上で' means 'After doing X'. It is positive (e.g., Confirmation -> THEN sign). But the sentence ends in a negative 'サインできません' (cannot sign). Therefore, you need '〜てからでないと' (Unless I do X, I cannot do Y)."
            },
            "たあげくに": {
                nuanceExplanation: "💡 '〜あげくに' means 'After a long, painful process, finally (a bad result)'. Like 'After fighting for hours, we got divorced'. It's totally wrong for a normal business procedure!"
            },
            "て以来": {
                nuanceExplanation: "💡 'て以来' means 'Ever since doing X, things have continued like this'. You haven't confirmed it yet!"
            }
        }
    ,
        "explanation": { "en": "This phrase, 「〜てからでなければ」, means \"cannot do (X) unless/until (Y) is done.\" It expresses that a certain action (X) is impossible or not allowed unless a preceding condition (Y) has been fulfilled first. It highlights a necessary prerequisite. For example: この契約書は、社長に確認し**てからでなければ**、サインできません。", "ja": "ある行動や状況が整わなければ、次の行動ができないことを示します。必須の条件を表す表現です。" }},

    // --- 24. 唯一の絶対条件：「〜さえ〜ば」 ---
    {
        id: "n3_g2_024",
        type: "grammar_adaptive",
        baseGrammar: "〜さえ〜ば",
        scenarioCategory: "friends_chat",
        audioKey: "voice_n3_friends_07",
        japanese: "スマホ（　　　）、他に何もいらないよ。",
        hiragana: "スマホ（　　　）、ほかになにもいらないよ。",
        english: "As long as I have a smartphone, I don't need anything else.",
        options: ["さえあれば", "こそあれば", "しかないから", "ばかりか"],
        correct: "さえあれば",
        distractors: {
            "こそあれば": {
                followUpQuestionId: "n3_g2_024_followup_saeba",

                nuanceExplanation: "💡 'こそ' is to emphasize something as the absolute best ('This YEAR for sure!'). 'さえ〜ば' is the legendary grammar pair meaning 'If ONLY this one condition is met (everything else is fine)'."
            },
            "しかないから": {
                nuanceExplanation: "💡 If you used this, it would be 'スマホしかない' (I only have a smartphone). You are trying to say 'IF I have it, that's enough', so use 'ば' (if)!"
            },
            "ばかりか": {
                nuanceExplanation: "💡 'ばかりか' means 'Not only that, but also...'. It doesn't connect to conditional statements."
            }
        }
    ,
        "explanation": { "en": "「〜さえあれば」 emphasizes that only one condition or item is necessary and sufficient for something to be complete or satisfactory. It means \"as long as there is (X), nothing else is needed.\" It highlights the minimum requirement for a desired outcome. For example: スマホ**さえあれば**、他に何もいらないよ。", "ja": "ある条件や物事だけが満たされれば、それで十分である、他に何も必要ないという気持ちを表します。" }},

    // --- 25. 逆接の仮定（譲歩）：「〜にしても」 ---
    {
        id: "n3_g2_025",
        type: "grammar_adaptive",
        baseGrammar: "〜にしても",
        scenarioCategory: "daily_complaint",
        audioKey: "voice_n3_complaint_04",
        japanese: "遅れるとは聞いていたが、それに（　　　）遅すぎる！もう1時間も待っている。",
        hiragana: "おくれるとはきいていたが、それに（　　　）おそすぎる！もう1じかんもまっている。",
        english: "I heard you were going to be late, but even so, this is too late! I've been waiting an hour already.",
        options: ["にしても", "にしては", "くせに", "かわりに"],
        correct: "にしても",
        distractors: {
            "にしては": {
                followUpQuestionId: "n3_g2_025_followup_nishitemo",

                nuanceExplanation: "💡 'にしては' is used when there's an expected standard ('For a beginner, he is actually good'). When saying 'Even taking that excuse into account, it's still unacceptable!', 'にしても' is the fiery response."
            },
            "くせに": {
                nuanceExplanation: "💡 'それにくせに' is grammatically incorrect. You would say 'そのくせに'."
            },
            "かわりに": {
                nuanceExplanation: "💡 'かわりに' means 'Instead'. 'Instead of that, it's too late' doesn't make any sense here!"
            }
        }
    ,
        "explanation": { "en": "「それにしても」 is an idiomatic expression meaning \"even so\" or \"even considering that.\" It\'s used to express that something is still excessive, surprising, or unacceptable despite a previously acknowledged fact. It often conveys a sense of strong disapproval or astonishment. For example: 遅れるとは聞いていたが、それに**しても**遅すぎる！もう1時間も待っている。", "ja": "前の文の内容を考慮しても、その状況がやはり程度を超えている、と驚きや不満を表すときに使います。" }},

    // --- 26. 基準とのズレ（意外性）：「〜にしては」 ---
    {
        id: "n3_g2_026",
        type: "grammar_adaptive",
        baseGrammar: "〜にしては",
        scenarioCategory: "daily_surprise",
        audioKey: "voice_n3_surprise_02",
        japanese: "彼は日本に来てまだ半年（　　　）、日本語がとてもペラペラだ。",
        hiragana: "かれはにほんにきてまだはんとし（　　　）、にほんごがとてもペラペラだ。",
        english: "Considering he has only been in Japan for half a year, his Japanese is extremely fluent.",
        options: ["にしては", "にしても", "くせに", "にかけては"],
        correct: "にしては",
        distractors: {
            "にしても": {
                followUpQuestionId: "n3_g2_026_followup_nishiteha",

                nuanceExplanation: "💡 '半年だにしても' is grammatically clunky. 'にしても' (Even if it is X) implies X is an extreme condition. Six months is definitely short, so we use '〜にしては' (Considering the low standard of 6 months... he's amazing!)."
            },
            "くせに": {
                nuanceExplanation: "💡 '半年のくせに' is deeply insulting! 'くせに' is used to blame people. If you use it here, it sounds like you are incredibly angry that his Japanese is good! You should be praising him!"
            },
            "にかけては": {
                nuanceExplanation: "💡 '〜にかけては' means 'When it comes to the skill of X'. 'When it comes to the skill of half a year' makes absolutely no sense! To say 'Considering it has only been X', use '〜にしては'."
            }
        }
    ,
        "explanation": { "en": "「〜にしては」 means \"considering (X), (Y is unexpectedly...).\" It expresses a contrast between an expectation based on a certain standard or condition, and the actual outcome, which is often surprising or goes beyond what was expected. It attaches to nouns or verbs/adjectives in plain form. For example: 彼は日本に来てまだ半年**にしては**、日本語がとてもペラペラだ。", "ja": "ある基準や状況から考えると、予想外の程度や状態であることを表します。普通とは違う、という驚きの気持ちです。" }},

    // --- 27. 事実に対する逆接：「〜にもかかわらず」 ---
    {
        id: "n3_g2_027",
        type: "grammar_adaptive",
        baseGrammar: "〜にもかかわらず",
        scenarioCategory: "office_thanks",
        audioKey: "voice_n3_thanks_02",
        japanese: "外はひどい雪である（　　　）、本日は当イベントにお越しいただきありがとうございます。",
        hiragana: "そとはひどいゆきである（　　　）、ほんじつはとうイベントにおこしいただきありがとうございます。",
        english: "Despite the fact that there is terrible snow outside, thank you so much for coming to our event today.",
        options: ["にもかかわらず", "にしては", "くせに", "ながら"],
        correct: "にもかかわらず",
        distractors: {
            "にしては": {
                followUpQuestionId: "n3_g2_027_followup_nimokakawarazu",

                nuanceExplanation: "💡 'にしては' evaluates a standard ('For a snowy day, a lot of people came'). Here, you are just politely thanking them 'Despite the harsh factual condition'."
            },
            "くせに": {
                nuanceExplanation: "💡 'ひどい雪のくせに' sounds like you are insulting the snow! 'You stupid snow!'"
            },
            "ながら": {
                nuanceExplanation: "💡 'ながら' can mean 'although', but '雪であるながら' is grammatically unnatural. 'にもかかわらず' is the beautiful, professional standard for formal greetings."
            }
        }
    ,
        "explanation": { "en": "「〜にもかかわらず」 means \"despite\" or \"regardless of.\" It\'s used to indicate that something happened or is true, even though there was a condition that would normally prevent it. It often conveys a sense of surprise or highlights a fact contrary to expectations. It attaches to plain form verbs/adjectives or nouns. For example: 外はひどい雪である**にもかかわらず**、本日は当イベントにお越しいただきありがとうございます。", "ja": "ある事実や状況があるにもかかわらず、それとは逆の事柄が起こったことを表します。予想外の展開を示します。" }},

    // --- 28. 状態のままの逆接：「〜ながら（も）」 ---
    {
        id: "n3_g2_028",
        type: "grammar_adaptive",
        baseGrammar: "〜ながら（も）",
        scenarioCategory: "office_greetings",
        audioKey: "voice_n3_formal_03",
        japanese: "残念（　　　）、今回のプロジェクトは中止することに決定いたしました。",
        hiragana: "ざんねん（　　　）、こんかいのプロジェクトはちゅうしすることにけっていいたしました。",
        english: "Although it is truly regrettable, it has been decided to cancel this project.",
        options: ["ながら", "にもかかわらず", "くせに", "反面"],
        correct: "ながら",
        distractors: {
            "にもかかわらず": {
                followUpQuestionId: "n3_g2_028_followup_nagara",

                nuanceExplanation: "💡 '残念にもかかわらず' doesn't work. When you want to say 'While holding this feeling, I must announce...', '残念ながら' (Unfortunately...) is the legendary fixed phrase in Japanese business!"
            },
            "くせに": {
                nuanceExplanation: "💡 '残念なくせに' literally means 'Even though you are an idiot for being sorry!' NEVER use this in an announcement!"
            },
            "反面": {
                nuanceExplanation: "💡 '反面' shows two sides of a coin. 'It is regrettable, but on the other hand...' is weird logic."
            }
        }
    ,
        "explanation": { "en": "「残念ながら」 is a common fixed expression meaning \"unfortunately\" or \"although it is regrettable.\" It is used to express regret when delivering bad news or stating something undesirable. It serves as a polite way to introduce an unfavorable fact or decision. For example: 残念**ながら**、今回のプロジェクトは中止することに決定いたしました。", "ja": "「残念ながら」は、残念な気持ちはあるが、事実はこうであると述べる際の慣用表現です。残念な結果を伝えるときに使います。" }},

    // --- 29. 極端な理由の否定：「〜からといって」 ---
    {
        id: "n3_g2_029",
        type: "grammar_adaptive",
        baseGrammar: "〜からといって",
        scenarioCategory: "daily_friends",
        audioKey: "voice_n3_friends_08",
        japanese: "お金がたくさんある（　　　）、絶対に幸せだとは限らないよ。",
        hiragana: "おかねがたくさんある（　　　）、ぜったいにしあわせだとはかぎらないよ。",
        english: "Just because you have a lot of money, it doesn't necessarily mean you will definitely be happy.",
        options: ["からといって", "にもかかわらず", "にしては", "反面"],
        correct: "からといって",
        distractors: {
            "にもかかわらず": {
                followUpQuestionId: "n3_g2_029_followup_karatoitte",

                nuanceExplanation: "💡 'にもかかわらず' means 'Despite the fact'. It's used for actual events ('Despite having money, he bought nothing'). The sentence here is discussing a general philosophy, so 'Just because X (からといって), it's not always Y' is the perfect pair!"
            },
            "にしては": {
                nuanceExplanation: "💡 'にしては' is for evaluating standards. 'For a guy with a lot of money, he's happy' doesn't make sense!"
            },
            "反面": {
                nuanceExplanation: "💡 '反面' (on the other hand) doesn't connect beautifully with 'とは限らない' (not necessarily)."
            }
        }
    ,
        "explanation": { "en": "「〜からといって」 is used to deny a logical conclusion based on a premise. It means \"just because (X), it doesn\'t necessarily mean (Y).\" It suggests that one should not jump to conclusions or assume an automatic outcome from a given condition. It attaches to plain form verbs/adjectives or nouns with だ. For example: お金がたくさんある**からといって**、絶対に幸せだとは限らないよ。", "ja": "ある事実や状況があっても、必ずしもそうとは限らない、という反論や注意を促す表現です。" }},

    // --- 30. 話題の提示と連想：「〜というと／といえば」 ---
    {
        id: "n3_g2_030",
        type: "grammar_adaptive",
        baseGrammar: "〜というと／といえば",
        scenarioCategory: "daily_chat",
        audioKey: "voice_n3_chat_01",
        japanese: "日本の春（　　　）、やはり満開の桜ですね！",
        hiragana: "にほんのはる（　　　）、やはりまんかいのさくらですね！",
        english: "Speaking of spring in Japan, it absolutely has to be the cherry blossoms in full bloom!",
        options: ["といえば", "といっても", "としたら", "をきっかけに"],
        correct: "といえば",
        distractors: {
            "といっても": {
                followUpQuestionId: "n3_g2_030_followup_toieba",

                nuanceExplanation: "💡 'といっても' means 'Even though you call it X (It's actually small/weak)'. That means 'You call it spring, but it's cold!' That's the opposite of enjoying the cherry blossoms!"
            },
            "としたら": {
                nuanceExplanation: "💡 'としたら' means 'If we assume'. We don't have to assume Japanese spring exists, it definitely happens every year!"
            },
            "をきっかけに": {
                nuanceExplanation: "💡 'をきっかけに' means 'Triggered by'. You don't trigger the cherry blossoms just by saying 'spring'."
            }
        }
    ,
        "explanation": { "en": "「〜といえば」 is used to introduce a related topic that comes to mind when something is mentioned. It means \"speaking of...\" or \"when it comes to...\". It\'s a natural way to shift or expand on a conversation, often bringing up a typical or representative example. It attaches to nouns or phrases. For example: 日本の春**といえば**、やはり満開の桜ですね！", "ja": "前の話題に関連して、そういえば、と思い出したことを話したり、その話題で代表的なものを挙げたりする時に使います。" }},

    // --- 31. 特別な時・機会：「〜に際して／にあたって」 ---
    {
        id: "n3_g2_031",
        type: "grammar_adaptive",
        baseGrammar: "〜に際して",
        scenarioCategory: "business_formal",
        audioKey: "voice_n3_formal_04",
        japanese: "新しいビルの工事を始める（　　　）、近所の皆様にご挨拶をしました。",
        hiragana: "あたらしいビルのこうじをはじめる（　　　）、きんじょのみなさまにごあいさつをしました。",
        english: "On the occasion of / Prior to starting the construction of the new building, we greeted everyone in the neighborhood.",
        options: ["に際して", "ついでに", "最中に", "うちに"],
        correct: "に際して",
        distractors: {
            "ついでに": {
                followUpQuestionId: "n3_g2_031_followup_nisaishite",

                nuanceExplanation: "💡 '工事を始めるついでに' means 'Since I was already starting construction, I just casually greeted them while I was at it'. This is incredibly disrespectful to the neighbors! Use formal 'に際して'."
            },
            "最中に": {
                nuanceExplanation: "💡 '最中に' means 'Right in the middle of'. If you greet them while you are already aggressively building, it's too late!"
            },
            "うちに": {
                nuanceExplanation: "💡 'うちに' means 'While the state remains' (e.g. while it's warm). It doesn't connect beautifully to a formal event start."
            }
        }
    ,
        "explanation": { "en": "The grammar pattern 「～に際して（にさいして）」 means \"on the occasion of\" or \"at the time of\" a significant event. It expresses that something happens when a particular event or situation takes place. It\'s often used for formal or important occasions. Structure: Vる形 / N + に際して.", "ja": "「～に際して」は、ある特別なことや大切な出来事を行う「その時」を表します。通常、やや改まった場面で使われます。例：新しいビルの工事を始める**に際して**、近所の皆様にご挨拶をしました。" }},

    // --- 32. 変化の始まり・動機：「〜をきっかけに」 ---
    {
        id: "n3_g2_032",
        type: "grammar_adaptive",
        baseGrammar: "〜をきっかけに",
        scenarioCategory: "daily_discovery",
        audioKey: "voice_n3_discovery_03",
        japanese: "入院したこと（　　　）、彼はタバコをやめて健康に気をつけるようになった。",
        hiragana: "にゅういんしたこと（　　　）、かれはタバコをやめてけんこうにきをつけるようになった。",
        english: "Triggered by his hospitalization, he quit smoking and started taking care of his health.",
        options: ["をきっかけに", "に際して", "末に", "にかけては"],
        correct: "をきっかけに",
        distractors: {
            "に際して": {
                followUpQuestionId: "n3_g2_032_followup_wokikkakeni",

                nuanceExplanation: "💡 'に際して' is for formal, planned events (like weddings or construction). Hospitalization is usually a sudden accident, not a planned formal occasion!"
            },
            "末に": {
                nuanceExplanation: "💡 '末に' means 'at the end of a long struggle'. While being in the hospital is a struggle, 'きっかけ' clearly explains WHY he changed his behavior."
            },
            "にかけては": {
                nuanceExplanation: "💡 'にかけては' means 'When it comes to the specific skill of X'. 'When it comes to the skill of being hospitalized' makes it sound like he's a professional patient!"
            }
        }
    ,
        "explanation": { "en": "The grammar pattern 「～を機に（をきに）」 means \"taking the opportunity of\" or \"triggered by.\" It indicates that a significant change or new action started because of a specific past event or situation. It implies using that event as a turning point. Structure: N + を機に.", "ja": "「～を機に」は、ある出来事をきっかけやチャンスとして、状況が大きく変わることを表します。例：入院したこと**を機に**、彼はタバコをやめて健康に気をつけるようになった。" }},

    // --- 33. 長い過程の後の結果：「〜末に」 ---
    {
        id: "n3_g2_033",
        type: "grammar_adaptive",
        baseGrammar: "〜末に",
        scenarioCategory: "friends_chat",
        audioKey: "voice_n3_friends_09",
        japanese: "何時間も迷った（　　　）、やっぱりこの青い車を買うことに決めた！",
        hiragana: "なんじかんもまよった（　　　）、やっぱりこのあおいくるまをかうことにきめた！",
        english: "After agonizing over it for hours, at the end of it all, I finally decided to buy this blue car!",
        options: ["末に", "あげくに", "とたんに", "かわりに"],
        correct: "末に",
        distractors: {
            "あげくに": {
                followUpQuestionId: "n3_g2_033_followup_sueni",

                nuanceExplanation: "💡 Wait! 'あげくに' is only used when the final result is BAD (e.g. 'After fighting for hours, we broke up'). Finally deciding to buy a cool car is a GOOD thing, so gently use '〜末に' (sue ni)!"
            },
            "とたんに": {
                nuanceExplanation: "💡 'とたんに' means 'the exact second after'. If you agonized for hours, it wasn't an instant trigger!"
            },
            "かわりに": {
                nuanceExplanation: "💡 'かわりに' implies compensation. 'Instead of agonizing over it, I bought it' would mean you DIDN'T agonize over it!"
            }
        }
    ,
        "explanation": { "en": "The grammar pattern 「～あげく」 means \"after a long and often difficult process, eventually resulting in...\" It implies that a lot of effort, trouble, or time was spent, and the final outcome, often negative or with a sense of regret/satisfaction, is reached. Structure: Vた形 / Nの + あげく.", "ja": "「～あげく」は、様々な困難や長い時間を費やした結果、多くの場合、良くない結果になったことを表します。例：何時間も迷った**あげく**、やっぱりこの青い車を買うことに決めた！" }},

    // --- 34. 長い過程の後の残念な結果：「〜あげく（に）」 ---
    {
        id: "n3_g2_034",
        type: "grammar_adaptive",
        baseGrammar: "〜あげく（に）",
        scenarioCategory: "daily_trouble",
        audioKey: "voice_n3_trouble_07",
        japanese: "彼とは3回もデートの約束をキャンセルされた（　　　）、音信不通になってしまった。",
        hiragana: "かれとは3かいもデートのやくそくをキャンセルされた（　　　）、おんしんふつうになってしまった。",
        english: "After he canceled our date promises three times, in the bitter end, we lost all contact.",
        options: ["あげくに", "末に", "をきっかけに", "からといって"],
        correct: "あげくに",
        distractors: {
            "末に": {
                followUpQuestionId: "n3_g2_034_followup_agekuni",

                nuanceExplanation: "💡 '末に' can be used for good OR bad results, but when expressing sheer frustration and complaining about a terrible outcome after a lot of trouble, '〜あげくに' captures that pure salty emotion!"
            },
            "をきっかけに": {
                nuanceExplanation: "💡 This sounds too neutral, as if the cancellations were just an objective trigger. 'あげくに' perfectly translates to 'After all that nonsense, it ended terribly'."
            },
            "からといって": {
                nuanceExplanation: "💡 'からといって' means 'Just because...'. It doesn't connect to a devastating final result like 'lost all contact'."
            }
        }
    ,
        "explanation": { "en": "The grammar pattern 「～末（すえ）」 means \"after a long process or many difficulties, eventually leading to a certain outcome.\" Similar to 「あげく」, it emphasizes the culmination of a long process. It can be used for both positive and negative results, often implying a sense of finality. Structure: Vた形 / Nの + 末.", "ja": "「～末（すえ）」は、長い時間や様々なプロセスを経た結果、最終的にある結論や状況に至ったことを表します。例：彼とは3回もデートの約束をキャンセルされた**末**、音信不通になってしまった。" }},

    // --- 35. ギリギリで回避された事態：「〜ところだった」 ---
    {
        id: "n3_g2_035",
        type: "grammar_adaptive",
        baseGrammar: "〜ところだった",
        scenarioCategory: "daily_surprise",
        audioKey: "voice_n3_surprise_03",
        japanese: "危ない！もう少しで車にひかれる（　　　）よ。気をつけて！",
        hiragana: "あぶない！もうすこしでくるまにひかれる（　　　）よ。きをつけて！",
        english: "Watch out! You were just about to / almost got run over by a car. Be careful!",
        options: ["ところだった", "わけだった", "はずだった", "べきだった"],
        correct: "ところだった",
        distractors: {
            "わけだった": {
                followUpQuestionId: "n3_g2_035_followup_tokorodatta",

                nuanceExplanation: "💡 'わけだった' implies a logical deduction. You aren't logically deducing getting hit by a car, you ALMOST literally got hit!"
            },
            "はずだった": {
                nuanceExplanation: "💡 'ひかれるはずだった' means 'According to the schedule, you were supposed to get hit by a car.' That is absolutely terrifying!"
            },
            "べきだった": {
                nuanceExplanation: "💡 'ひかれるべきだった' translates to 'You totally deserved/needed to get hit by a car.' Never say this to your friend! 'ところだった' translates perfectly to 'You ALMOST did'."
            }
        }
    ,
        "explanation": { "en": "The grammar pattern 「～ところだった」 means \"was just about to\" or \"almost happened.\" It indicates that a situation or event, often an undesirable one, was very close to occurring but was narrowly avoided. Structure: Vる形 + ところだった.", "ja": "「～ところだった」は、もう少しで何か（主に良くないこと）が起こりそうだったが、寸前で避けられたことを表します。例：危ない！もう少しで車にひかれる**ところだった**よ。気をつけて！" }}
,
    // --- 36. 過去のある時点からずっと：「〜て以来」 ---
    {
        id: "n3_g2_036",
        type: "grammar_adaptive",
        baseGrammar: "〜て以来",
        scenarioCategory: "daily_chat",
        audioKey: "voice_n3_chat_02",
        japanese: "大学を卒業し（　　　）、彼とは一度も会っていない。",
        hiragana: "だいがくをそつぎょうし（　　　）、かれとはいちどもあっていない。",
        english: "Ever since graduating from university, I haven't met him even once.",
        options: ["て以来", "てからでないと", "たあげくに", "た末に"],
        correct: "て以来",
        distractors: {
            "てからでないと": {
                followUpQuestionId: "n3_g2_036_followup_teirai",

                nuanceExplanation: "💡 'てからでないと' means 'Until I do X, I cannot do Y' (e.g. Until I graduate, I cannot meet him). This doesn't make sense chronologically! '〜て以来' clearly means 'ever since that point in the past'."
            },
            "たあげくに": {
                nuanceExplanation: "💡 '卒業したあげくに' means 'After the long, terrible struggle of graduating, finally (something bad)'. That's a very strange way to talk about graduation!"
            },
            "た末に": {
                nuanceExplanation: "💡 '卒業した末に' means 'At the end of graduating'. Not a natural fit for establishing a starting point in time."
            }
        }
    ,
        "explanation": { "en": "The grammar pattern 「～て以来（いらい）」 means \"ever since\" or \"since X happened, Y has continued.\" It indicates that a certain state or action has been continuously maintained from a specific point in the past up to the present. Structure: Vて形 + 以来.", "ja": "「～て以来」は、ある出来事があってから、その状態がずっと続いていることを表します。過去のある時点が始まりです。例：大学を卒業し**て以来**、彼とは一度も会っていない。" }},

    // --- 37. 次の行動への即時移行（ビジネス）：「〜次第」 ---
    {
        id: "n3_g2_037",
        type: "grammar_adaptive",
        baseGrammar: "〜次第",
        scenarioCategory: "business_formal",
        audioKey: "voice_n3_formal_05",
        japanese: "詳しい日程が決まり（　　　）、すぐにご連絡いたします。",
        hiragana: "くわしいにっていがきまり（　　　）、すぐにごれんらくいたします。",
        english: "As soon as the detailed schedule is decided, we will contact you immediately.",
        options: ["次第", "とたんに", "最中に", "つつある"],
        correct: "次第",
        distractors: {
            "とたんに": {
                followUpQuestionId: "n3_g2_037_followup_shidai",

                nuanceExplanation: "💡 'とたんに' also means 'as soon as', but it's used for sudden, surprising PAST events (e.g., 'As soon as I stood up, I felt dizzy'). For future business actions, '〜次第' (sh次第) is the gold standard."
            },
            "最中に": {
                nuanceExplanation: "💡 '決まり最中に' is grammatically incorrect. It also means 'Right in the middle of deciding', but you need to wait until the decision is FINISHED to contact them!"
            },
            "つつある": {
                nuanceExplanation: "💡 '決まりつつある' means 'It is currently in the process of being decided'. You can't say 'It is being decided, I will contact you immediately'."
            }
        }
    ,
        "explanation": { "en": "The grammar pattern 「～次第（しだい）」 means \"as soon as\" or \"immediately after.\" It indicates that a subsequent action will be taken promptly after the completion of a preceding action. It is often used in formal or business contexts. Structure: Vます形（語幹） + 次第.", "ja": "「～次第（しだい）」は、前の行動が終わったら、すぐに次の行動を行うことを表します。ビジネスなど丁寧な場面で使われます。例：詳しい日程が決まり**次第**、すぐにご連絡いたします。" }},

    // --- 38. 条件・状況に合わせる：「〜に応じて」 ---
    {
        id: "n3_g2_038",
        type: "grammar_adaptive",
        baseGrammar: "〜に応じて",
        scenarioCategory: "business_service",
        audioKey: "voice_n3_service_01",
        japanese: "お客様の予算（　　　）、いくつかのプランをご提案いたします。",
        hiragana: "おきゃくさまのよさん（　　　）、いくつかのプランをごていあんいたします。",
        english: "We will propose several plans in accordance with / depending on the customer's budget.",
        options: ["に応じて", "に対して", "に先立って", "を問わず"],
        correct: "に応じて",
        distractors: {
            "に対して": {
                followUpQuestionId: "n3_g2_038_followup_niojite",

                nuanceExplanation: "💡 '予算に対して' means 'towards the budget' or 'in contrast to the budget'. To say 'matching the scale/needs of X', use '〜に応じて'."
            },
            "に先立って": {
                nuanceExplanation: "💡 '予算に先立って' means 'prior to the budget'. Chronologically weird!"
            },
            "を問わず": {
                nuanceExplanation: "💡 '予算を問わず' means 'Regardless of the budget'. If you don't care about their budget, why are you offering different plans? You'll bankrupt them!"
            }
        }
    ,
        "explanation": { "en": "The grammar pattern 「～に応じて（におうじて）」 means \"in accordance with,\" \"depending on,\" or \"in response to.\" It expresses that something is done or changes to match a particular condition, request, or situation. Structure: N + に応じて.", "ja": "「～に応じて」は、状況や相手の要望に合わせて、それに合うように行動や変化をすることを表します。例：お客様の予算**に応じて**、いくつかのプランをご提案いたします。" }},

    // --- 39. 同時進行／変化にともなう：「〜とともに」 ---
    {
        id: "n3_g2_039",
        type: "grammar_adaptive",
        baseGrammar: "〜とともに",
        scenarioCategory: "news_report",
        audioKey: "voice_n3_news_05",
        japanese: "スマートフォンの普及（　　　）、私たちの生活は大きく変わった。",
        hiragana: "スマートフォンのふきゅう（　　　）、わたしたちのせいかつはおおきくかわった。",
        english: "Along with the spread of smartphones, our lives have changed significantly.",
        options: ["とともに", "を通じて", "にしては", "くせに"],
        correct: "とともに",
        distractors: {
            "を通じて": {
                followUpQuestionId: "n3_g2_039_followup_totomoni",

                nuanceExplanation: "💡 '普及を通じて' means 'Via the medium of the spread'. It's clunky. When describing two massive things changing simultaneously, '〜とともに' (Along with) is beautiful."
            },
            "にしては": {
                nuanceExplanation: "💡 '普及にしては' means 'Considering it's a spread...'. Doesn't make sense for a news report."
            },
            "くせに": {
                nuanceExplanation: "💡 '普及くせに' (Even though it's spreading [insult]). Totally inappropriate!"
            }
        }
    ,
        "explanation": { "en": "The grammar pattern 「～に伴って（にともなって）」 means \"along with,\" \"as X happens, Y also happens,\" or \"due to.\" It indicates that one event or change occurs simultaneously with, or as a result of, another event or change. Structure: N + に伴って / Vる形 + に伴って.", "ja": "「～に伴って」は、あることが起こると、それに合わせて別のことも変化したり起こったりすることを表します。例：スマートフォンの普及**に伴って**、私たちの生活は大きく変わった。" }},

    // --- 40. 比例する変化：「〜につれて」 ---
    {
        id: "n3_g2_040",
        type: "grammar_adaptive",
        baseGrammar: "〜につれて",
        scenarioCategory: "daily_observation",
        audioKey: "voice_n3_obs_03",
        japanese: "山を高く登る（　　　）、気温がどんどん下がってきた。",
        hiragana: "やまをたかくのぼる（　　　）、きおんがどんどんさがってきた。",
        english: "As we climb higher up the mountain, the temperature has steadily dropped.",
        options: ["につれて", "において", "にかかわらず", "に際して"],
        correct: "につれて",
        distractors: {
            "において": {
                followUpQuestionId: "n3_g2_040_followup_nitsurete",

                nuanceExplanation: "💡 '登るにおいて' is grammatically incorrect. 'において' connects to Nouns (e.g., '山において' = On the mountain). To show a proportional change (as X happens, Y changes), use '〜につれて'."
            },
            "にかかわらず": {
                nuanceExplanation: "💡 '登るにかかわらず' means 'Regardless of climbing'. But climbing is the EXACT reason it's getting cold!"
            },
            "に際して": {
                nuanceExplanation: "💡 '登るに際して' means 'Prior to climbing'. You haven't climbed yet, but the temperature is already dropping? Weird!"
            }
        }
    ,
        "explanation": { "en": "The grammar pattern 「～につれて」 means \"as X happens, Y also changes proportionally.\" It expresses a continuous, gradual change where two things change in parallel. As one condition progresses or changes, another condition also changes accordingly. Structure: Vる形 / N + につれて.", "ja": "「～につれて」は、ある変化が進むのに比例して、別の変化も進むことを表します。二つの事柄が共に変化します。例：山を高く登る**につれて**、気温がどんどん下がってきた。" }},

    // --- 41. 期間全体・手段：「〜を通じて／通して」 ---
    {
        id: "n3_g2_041",
        type: "grammar_adaptive",
        baseGrammar: "〜を通じて/通して",
        scenarioCategory: "travel_guide",
        audioKey: "voice_n3_travel_02",
        japanese: "この島は1年（　　　）、とても暖かくて過ごしやすいです。",
        hiragana: "このしまは1ねん（　　　）、とてもあたたかくてすごしやすいです。",
        english: "This island is very warm and easy to live on throughout the entire year.",
        options: ["を通じて", "にかけて", "において", "とともに"],
        correct: "を通じて",
        distractors: {
            "にかけて": {
                followUpQuestionId: "n3_g2_041_followup_wotsuujite",

                nuanceExplanation: "💡 '1年にかけて' doesn't quite work because 'にかけて' needs a starting point ('春から冬にかけて' = from spring to winter). For an entire ongoing period, '1年を通じて' (throughout the year) is standard."
            },
            "において": {
                nuanceExplanation: "💡 '1年において' means 'At the time of 1 year'. It doesn't capture the 'from start to finish' continuous feeling of '通して/通じて'."
            },
            "とともに": {
                nuanceExplanation: "💡 '1年とともに' (Along with 1 year). The island isn't developing a relationship with the year!"
            }
        }
    ,
        "explanation": { "en": "The grammar pattern 「～を通して（をとおして）」 means \"throughout\" a certain period. It indicates that something continues or exists for the entirety of the specified duration. It can also mean \"via\" or \"through\" a medium. Structure: N (期間) + を通して.", "ja": "「～を通して（とおして）」は、ある期間の「ずっと」「全体にわたって」という意味を表します。期間を表す名詞につきます。例：この島は1年**を通して**、とても暖かくて過ごしやすいです。" }},

    // --- 42. 条件を問題にしない：「〜を問わず」 ---
    {
        id: "n3_g2_042",
        type: "grammar_adaptive",
        baseGrammar: "〜を問わず",
        scenarioCategory: "business_notice",
        audioKey: "voice_n3_notice_02",
        japanese: "このスポーツクラブは、年齢や性別（　　　）、誰でも楽しめます。",
        hiragana: "このスポーツクラブは、ねんれいやせいべつ（　　　）、だれでもたのしめます。",
        english: "This sports club can be enjoyed by anyone, regardless of age or gender.",
        options: ["を問わず", "に応じて", "にもかかわらず", "をもとに"],
        correct: "を問わず",
        distractors: {
            "に応じて": {
                followUpQuestionId: "n3_g2_042_followup_wotowazu",

                nuanceExplanation: "💡 '性別に応じて' means 'Depending on gender'. This implies the club actively discriminates or separates people by gender! 'を問わず' (Without questioning/regardless of) is the inclusive option."
            },
            "にもかかわらず": {
                nuanceExplanation: "💡 '年齢にもかかわらず' means 'Despite their age'. It sounds like you are surprised old people can play sports! 'を問わず' is much more polite."
            },
            "をもとに": {
                nuanceExplanation: "💡 '年齢をもとに' (Based on age). Again, implies strict division."
            }
        }
    ,
        "explanation": { "en": "The grammar pattern 「～にかかわらず」 means \"regardless of\" or \"irrespective of.\" It expresses that something is true or possible without being affected by a certain condition, situation, or factor. The outcome or action remains the same no matter the condition. Structure: N + にかかわらず.", "ja": "「～にかかわらず」は、ある条件や状況があるかどうかに関係なく、何かが成り立つことを表します。条件を問わない意味です。例：このスポーツクラブは、年齢や性別**にかかわらず**、誰でも楽しめます。" }},

    // --- 43. 事前に行うこと：「〜に先立って」 ---
    {
        id: "n3_g2_043",
        type: "grammar_adaptive",
        baseGrammar: "〜に先立って",
        scenarioCategory: "business_event",
        audioKey: "voice_n3_event_02",
        japanese: "新しい映画の公開（　　　）、主演俳優のインタビューが行われた。",
        hiragana: "あたらしいえいがのこうかい（　　　）、しゅえんはいゆうのインタビューがおこなわれた。",
        english: "Prior to the release of the new movie, an interview with the leading actor was conducted.",
        options: ["に先立って", "次第", "とたんに", "反面"],
        correct: "に先立って",
        distractors: {
            "次第": {
                followUpQuestionId: "n3_g2_043_followup_nisakidatte",

                nuanceExplanation: "💡 '公開次第' means 'As soon as it is released'. But promotional interviews happen BEFORE the release to hype it up! Therefore, 'に先立って' (Prior to) is the correct timeline."
            },
            "とたんに": {
                nuanceExplanation: "💡 '公開とたんに' means 'The exact millisecond it was released'. Interviews take a bit longer than that!"
            },
            "反面": {
                nuanceExplanation: "💡 '公開反面' makes absolutely no sense!"
            }
        }
    ,
        "explanation": { "en": "The grammar pattern 「～に先立って（にさきだって）」 means \"prior to,\" \"before,\" or \"in advance of.\" It indicates that an action or event takes place before a main, often important or formal, event as a preparation or preliminary step. Structure: N + に先立って / Vる形 + に先立って.", "ja": "「～に先立って」は、重要な出来事が行われる「その前」に、準備として何かを行うことを表します。フォーマルな表現です。例：新しい映画の公開**に先立って**、主演俳優のインタビューが行われた。" }},

    // --- 44. 場所・場面・分野：「〜において」 ---
    {
        id: "n3_g2_044",
        type: "grammar_adaptive",
        baseGrammar: "〜において",
        scenarioCategory: "news_formal",
        audioKey: "voice_n3_news_06",
        japanese: "国際会議は、来月東京（　　　）開催される予定です。",
        hiragana: "こくさいかいぎは、らいげつとうきょう（　　　）かいさいされるよていです。",
        english: "The international conference is scheduled to be held in Tokyo next month.",
        options: ["において", "に先立って", "を通じて", "にともなって"],
        correct: "において",
        distractors: {
            "に先立って": {
                followUpQuestionId: "n3_g2_044_followup_nioite",

                nuanceExplanation: "💡 '東京に先立って' means 'Prior to Tokyo'. Tokyo is a city, not an event you can happen before!"
            },
            "を通じて": {
                nuanceExplanation: "💡 '東京を通じて' means 'Via the medium of Tokyo'. Conferences are held 'IN/AT' a location, which formally translates to '〜において'."
            },
            "にともなって": {
                nuanceExplanation: "💡 '東京にともなって' (Along with Tokyo). Tokyo isn't moving with the conference!"
            }
        }
    ,
        "explanation": { "en": "The grammar pattern 「～にて」 is a more formal or written equivalent of the particle 「で」, indicating a place or means. It is commonly used in official announcements, invitations, or formal written Japanese to specify the location where an event will take place. Structure: N (場所/手段) + にて.", "ja": "「～にて」は、場所や手段を表す「で」の、より丁寧で改まった表現です。主に書き言葉や公式の場面で使われます。例：国際会議は、来月東京**にて**開催される予定です。" }},

    // --- 45. 代表例を挙げる：「〜をはじめ」 ---
    {
        id: "n3_g2_045",
        type: "grammar_adaptive",
        baseGrammar: "〜をはじめ",
        scenarioCategory: "school_speech",
        audioKey: "voice_n3_speech_01",
        japanese: "校長先生（　　　）、諸先生方、3年間本当にありがとうございました。",
        hiragana: "こうちょうせんせい（　　　）、しょせんせいがた、3ねんかんほんとうにありがとうございました。",
        english: "Starting with the principal, to all the teachers, thank you very much for these three years.",
        options: ["をはじめ", "において", "を問わず", "に代わって"],
        correct: "をはじめ",
        distractors: {
            "において": {
                followUpQuestionId: "n3_g2_045_followup_wohajime",

                nuanceExplanation: "💡 '校長先生において' means 'At the location of the principal'. The principal is a person, not a building!"
            },
            "を問わず": {
                nuanceExplanation: "💡 '校長先生を問わず' (Regardless of the principal). You are ignoring the principal at graduation? So rude!"
            },
            "に代わって": {
                nuanceExplanation: "💡 '校長先生に代わって' (On behalf of the principal). If you say this, YOU are pretending to be the principal thanking everyone else!"
            }
        }
    ,
        "explanation": { "en": "The grammar pattern 「～をはじめ」 means \"starting with,\" \"including,\" or \"first and foremost.\" It is used to give a prominent example from a group of items, implying that there are other similar items included. It highlights the most representative member. Structure: N + をはじめ.", "ja": "「～をはじめ」は、多くの物事の中から代表的な例を挙げ、それ以外にも同様のものが含まれることを表します。例：校長先生**をはじめ**、諸先生方、3年間本当にありがとうございました。" }},

    // --- 46. 囲む・巡る問題：「〜をめぐって」 ---
    {
        id: "n3_g2_046",
        type: "grammar_adaptive",
        baseGrammar: "〜をめぐって",
        scenarioCategory: "news_report",
        audioKey: "voice_n3_news_07",
        japanese: "新しいビルの建設計画（　　　）、住民と会社が対立している。",
        hiragana: "あたらしいビルのけんせつけいかく（　　　）、じゅうみんとかいしゃがたいりつしている。",
        english: "Surrounding the issue of the new building's construction plan, the residents and the company are in conflict.",
        options: ["をめぐって", "を通じて", "に際して", "に伴って"],
        correct: "をめぐって",
        distractors: {
            "を通じて": {
                followUpQuestionId: "n3_g2_046_followup_womegutte",

                nuanceExplanation: "💡 '計画を通じて対立する' translates to 'They are fighting VIA the plan'. It's weird. They are fighting ABOUT the plan. '〜をめぐって' (Surrounding/Concerning X) is perfectly used for conflicts/debates!"
            },
            "に際して": {
                nuanceExplanation: "💡 '計画に際して対立' (Prior to the plan, they fought). While possible, '〜をめぐって' specifically captures the 'center of the debate' nuance."
            },
            "に伴って": {
                nuanceExplanation: "💡 '計画に伴って対立' (Along with the plan, conflict). A bit passive. They are actively arguing OVER it!"
            }
        }
    ,
        "explanation": { "en": "「をめぐって/をめぐり」 means \"surrounding\" or \"concerning.\" It\'s used to indicate that a particular noun (often an issue, plan, or event) is the central point of a discussion, conflict, or controversy. The dispute revolves around this specific topic. You\'ll often see it with words like \"問題\" (problem), \"計画\" (plan), or \"改革\" (reform).", "ja": "「をめぐって」は、ある事柄が争いや議論の中心であることを表します。問題や計画など、話題の中心となる名詞と使います。" }},

    // --- 47. 当然あるべきものを省く：「〜抜きで」 ---
    {
        id: "n3_g2_047",
        type: "grammar_adaptive",
        baseGrammar: "〜抜きで",
        scenarioCategory: "friends_chat",
        audioKey: "voice_n3_friends_10",
        japanese: "今日は仕事の話は（　　　）、楽しく飲みましょう！",
        hiragana: "きょうはしごとのはなしは（　　　）、たのしくのみましょう！",
        english: "Today, leaving out talk about work, let's just drink and have fun!",
        options: ["抜きで", "かわりに", "次第", "を問わず"],
        correct: "抜きで",
        distractors: {
            "かわりに": {
                followUpQuestionId: "n3_g2_047_followup_nukide",

                nuanceExplanation: "💡 '仕事の話の代わりに' means 'Instead of talking about work... (we will talk about something else)'. But '抜きで' (Leaving X out) has a much stronger, cheerful 'No work allowed!' vibe."
            },
            "次第": {
                nuanceExplanation: "💡 '仕事の話は次第' -> 'Work talk is as soon as'. Grammar fail!"
            },
            "を問わず": {
                nuanceExplanation: "💡 '仕事の話を問わず' (Regardless of work talk). Since you EXPLICITLY don't want to talk about it, you should ban it completely with '抜きで'!"
            }
        }
    ,
        "explanation": { "en": "「抜きにして/抜きで」 means \"leaving out\" or \"excluding.\" It\'s used when you want to intentionally omit or set aside a specific thing (like a topic, person, or item) from a discussion, activity, or situation. It suggests doing something without involving that particular element, often to enjoy or focus on something else.", "ja": "「抜きにして」は、ある物事や話を対象から除外して行動する意味です。話題にせず、または含まないで進める場合に使います。" }},

    // --- 48. 確定的な結論（硬い表現）：「〜にほかならない」 ---
    {
        id: "n3_g2_048",
        type: "grammar_adaptive",
        baseGrammar: "〜にほかならない",
        scenarioCategory: "business_meeting",
        audioKey: "voice_n3_meeting_05",
        japanese: "今回の成功は、チーム全員の努力の結果（　　　）。",
        hiragana: "こんかいのせいこうは、チームぜんいんのどりょくのけっか（　　　）。",
        english: "This time's success is nothing other than the result of the entire team's efforts.",
        options: ["にほかならない", "に過ぎない", "に決まっている", "に違いない"],
        correct: "にほかならない",
        distractors: {
            "に過ぎない": {
                followUpQuestionId: "n3_g2_048_followup_nihokanaranai",

                nuanceExplanation: "💡 Oh no! '〜に過ぎない' means 'It is MERELY.../ Nothing more than (insignificant)'. If you say 'merely the team's effort', you are insulting everyone! Praise them powerfully with 'にほかならない' (It is absolutely nothing but)!"
            },
            "に決まっている": {
                nuanceExplanation: "💡 '努力の結果に決まっている' sounds a bit casual and arrogant ('Obviously it's our effort!'). 'にほかならない' is the formal, humble, professional way to say it."
            },
            "に違いない": {
                nuanceExplanation: "💡 'に違いない' is a confident guess ('It must be the team's effort'). But you know for a fact it was their effort! State it as an undeniable truth with 'にほかならない'."
            }
        }
    ,
        "explanation": { "en": "「にほかならない」 means \"nothing other than\" or \"none other than.\" This phrase emphasizes that something is absolutely and exclusively a particular thing or the direct cause/reason for it. It\'s used to express a strong conclusion or certainty about the nature of something, leaving no room for doubt.", "ja": "「にほかならない」は、「～である」と強く断定し、それ以外ではないと強調します。原因や理由を結論として述べる際に使われます。" }},

    // --- 49. AだけでなくBも：「〜のみならず」 ---
    {
        id: "n3_g2_049",
        type: "grammar_adaptive",
        baseGrammar: "〜のみならず",
        scenarioCategory: "news_tech",
        audioKey: "voice_n3_tech_01",
        japanese: "このエーアイ技術は、日本国内（　　　）、世界中で注目されている。",
        hiragana: "このエーアイぎじゅつは、にほんこくない（　　　）、せかいじゅうでちゅうもくされている。",
        english: "This AI technology is drawing attention not only domestically in Japan, but also all over the world.",
        options: ["のみならず", "ばかりに", "からいうと", "にかけては"],
        correct: "のみならず",
        distractors: {
            "ばかりに": {
                followUpQuestionId: "n3_g2_049_followup_nominarazu",

                nuanceExplanation: "💡 '〜ばかりに' means 'Simply because of X (a terrible result happened)'. Being noticed around the world is a great thing! To say 'Not only X, but also Y', use '〜のみならず'."
            },
            "からいうと": {
                nuanceExplanation: "💡 '国内からいうと' (Judging from domestic Japan). The sentence doesn't end with a judgment, it ends with a fact of global attention!"
            },
            "にかけては": {
                nuanceExplanation: "💡 '国内にかけては' would imply 'When it comes to the skill of Japan'. Meaningless here!"
            }
        }
    ,
        "explanation": { "en": "「にとどまらず」 means \"not limited to\" or \"not only.\" It\'s used to indicate that something extends beyond a certain scope, area, or group, implying a wider reach or greater impact than initially stated. It suggests that the situation is more extensive than just the first noun, affecting a broader context.", "ja": "「にとどまらず」は、ある範囲にとどまらず、さらに広範囲に及ぶことを表します。最初の範囲よりも広い影響があることを示します。" }},

    // --- 50. 嫌だがそうするしかない：「〜ざるを得ない」 ---
    {
        id: "n3_g2_050",
        type: "grammar_adaptive",
        baseGrammar: "〜ざるを得ない",
        scenarioCategory: "office_apology",
        audioKey: "voice_n3_apology_02",
        japanese: "会社の業績が悪化しているため、ボーナスを減らさ（　　　）状況だ。",
        hiragana: "かいしゃのぎょうせきがあっかしているため、ボーナスをへらさ（　　　）じょうきょうだ。",
        english: "Because the company's performance is worsening, we are in a situation where we cannot help but / have no choice but to easily reduce bonuses.",
        options: ["ざるを得ない", "ずにはいられない", "っこない", "かねる"],
        correct: "ざるを得ない",
        distractors: {
            "ずにはいられない": {
                followUpQuestionId: "n3_g2_050_followup_zaruwoenai",

                nuanceExplanation: "💡 This means 'I can't stop myself from doing it because of my strong emotions' (e.g. I couldn't help but laugh). If a boss says 'I can't stop myself from cutting your bonus!', employees will riot! Use 'ざるを得ない' (forced to do by circumstance)."
            },
            "っこない": {
                nuanceExplanation: "💡 '減らしっこない' means 'There's no way we will cut it!'. Sadly, the first half of the sentence says performance is bad, so they ARE cutting it."
            },
            "かねる": {
                nuanceExplanation: "💡 '減らしかねる' means 'I politely refuse to cut the bonus'. If only all bosses felt that way! Unfortunately, circumstances dictate 'ざるを得ない'."
            }
        }
    ,
        "explanation": { "en": "「ざるを得ない」 means \"cannot help but\" or \"have no choice but to.\" This expression conveys that one is compelled or forced to do something against their will or due to unavoidable circumstances. It indicates a strong sense of obligation or necessity, even if the action is undesirable or regrettable.", "ja": "「ざるを得ない」は、本意ではないが、状況上そうするしかない、避けられない義務を表す表現です。" }}

];
