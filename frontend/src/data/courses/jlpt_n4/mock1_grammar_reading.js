export const n4_mock1_grammar_reading = [
    // ==========================================
    // 問題1: 文法形式の判断 (Grammar Form) — 15問
    // 「（　）に何を入れますか」
    // ==========================================
    {
        id: "n4_mock1_gr_01",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "ケーキをたくさん食べたので、もうおなかがいっぱいで（　　）。",
        choices: ["食べられません", "食べさせません", "食べません", "食べさせられません"],
        answer: "食べられません",
        explanation: {
            en: "The correct choice is '食べられません' (cannot eat), which is the negative potential form of the verb '食べる' (to eat). Sentence translation: 'Since I ate a lot of cake, my stomach is already full and I cannot eat anymore.' The other choices are: '食べさせません' (causative negative: do not make/let eat), '食べません' (simple negative: do not eat), and '食べさせられません' (causative-passive negative: cannot be made to eat).",
            ja: "「食べることができない」という可能の否定を表すために、グループ2動詞である「食べる」の可能形「食べられる」の否定形「食べられません」を使います。文全体の意味は「ケーキをたくさん食べたので、もうおなかがいっぱいで（これ以上）食べられません」です。他の選択肢：「食べさせません（使役否定）」「食べません（単純否定）」「食べさせられません（使役受身否定）」は、いずれもこの文脈（満腹による不可能）には合いません。"
        }
    },
    {
        id: "n4_mock1_gr_02",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "宿題を全部（　　）しまったので、今から遊びに行きます。",
        choices: ["やって", "やれて", "やらせて", "やらなくて"],
        answer: "やって",
        explanation: {
            en: "The correct choice is 'やって' (te-form of 'やる' - to do). The grammar pattern '〜てしまう' (te-form + shimau) indicates the complete completion of an action (to finish doing completely). Sentence translation: 'Because I have completely finished all my homework, I am going out to play now.' The other choices are: 'やれて' (potential te-form: being able to do), 'やらせて' (causative te-form: let/make do), and 'やらなくて' (negative te-form: without doing), which do not combine with 'しまった' to express the completion of an action.",
            ja: "動作の完了（完全に終わらせたこと）を表す文法「〜てしまう」の形を作るために、動詞「やる」のて形である「やって」を接続させます。文全体の意味は「宿題を全部やってしまった（終わらせた）ので、今から遊びに行きます」です。他の選択肢：「やれて（可能て形）」「やらせて（使役て形）」「やらなくて（否定て形）」は、動作の完了を表現する「〜てしまう」に正しく接続しません。"
        }
    },
    {
        id: "n4_mock1_gr_03",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "私は弟に大切にしていたおもちゃを（　　）。",
        choices: ["こわしました", "こわさせました", "こわされました", "こわしてもらいました"],
        answer: "こわされました",
        explanation: {
            en: "The correct choice is 'こわされました' (was broken), which is the past polite passive form of 'こわす' (to break). The sentence structure 'A は B に [Object] を [Passive Verb]' represents adversity passive (indirect/suffering passive), where A is negatively affected by B's action. Sentence translation: 'My toy that I was treasuring was broken by my younger brother.' The other choices are: 'こわしました' (active: broke), 'こわさせました' (causative: made him break), and 'こわしてもらいました' (benefactive: had him break for my benefit, which is highly unnatural here).",
            ja: "「私は弟に〜おもちゃを（こわされた）」という受け身（特に、迷惑を被る「被害の受身」）の文法構造です。「こわす（壊す）」の受身形「こわされる」の過去形「こわされました」が適切です。他の選択肢：「こわしました（能動態）」「こわさせました（使役態）」「こわしてもらいました（恩恵を受ける表現）」は、助詞「私は弟に〜おもちゃを」という構文と意味的に整合しません。"
        }
    },
    {
        id: "n4_mock1_gr_04",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "母は子どもに野菜を（　　）。",
        choices: ["食べました", "食べさせました", "食べられました", "食べてもらいました"],
        answer: "食べさせました",
        explanation: {
            en: "The correct choice is '食べさせました' (made/let eat), which is the past polite causative form of '食べる' (to eat). The structure '[Causer] は [Causee] に [Object] を [Causative Verb]' indicates making or letting someone do an action. Sentence translation: 'The mother made her child eat vegetables.' The other choices are: '食べました' (active: ate), '食べられました' (passive/potential: was eaten / could eat), and '食べてもらいました' (received the favor of eating, which would imply the child did the mother a favor by eating, less fitting than causative here).",
            ja: "母親が子どもに野菜を食べるよう指示・強制したという使役（〜に〜を〜させる）を表すため、「食べる」の使役形「食べさせる」の過去形「食べさせました」が入ります。文全体の意味は「母親は子どもに野菜を食べさせました（野菜を食べるように仕向けた）」です。他の選択肢：「食べました（子ども自身ではなく母親が食べたことになる）」「食べられました（受身または可能）」「食べてもらいました（子どもが野菜を食べることが母親への恩恵になるという不自然なニュアンス）」は文脈に合いません。"
        }
    },
    {
        id: "n4_mock1_gr_05",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "このスープはとても（　　）そうですね。いいにおいがします。",
        choices: ["おいしい", "おいしくて", "おいし", "おいしさ"],
        answer: "おいし",
        explanation: {
            en: "The correct choice is 'おいし' (stem form of 'おいしい'). The grammar pattern '〜そうだ' (looks like / seems) for expressing conjectural appearance or impression requires dropping the final 'い' of I-adjectives. Thus, 'おいしい' becomes 'おいしそう'. Sentence translation: 'This soup looks very delicious, doesn't it? It has a nice smell.' The other options ('おいしい', 'おいしくて', 'おいしさ') are incorrect grammatical connections for this pattern.",
            ja: "五感や見た目から判断する様態の表現「〜そうだ（〜そうですね）」に、い形容詞の「おいしい」を接続するルールです。い形容詞を「〜そうだ」に繋ぐときは、語尾の「い」を取り除きます（おいしい → おいし）。したがって「おいしそう」が正解です。他の選択肢：「おいしいそう（伝聞の意味なら可だが、今回は「いいにおい」という現場の判断なので不可）」「おいしくてそう」「おいしさそう（名詞化）」は文法的に誤りです。"
        }
    },
    {
        id: "n4_mock1_gr_06",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "もし時間があった（　　）、映画を見に行きませんか。",
        choices: ["と", "なら", "ば", "ら"],
        answer: "ら",
        explanation: {
            en: "The correct choice is 'ら' (forming 'あったら', the past conditional form '〜たら' of 'ある'). The adverb 'もし' (if) strongly pairs with the '〜たら' conditional pattern. Sentence translation: 'If there is time, would you like to go see a movie together?' The other choices: 'と' (creates 'あったと', meaning 'even if' or 'heard that'), 'なら' (requires dictionary/noun form), and 'ば' (requires provisional form 'あれば', not 'あったば') do not fit grammatically.",
            ja: "仮定の条件文（もし〜なら）を作る表現「〜たら」の一部となる「ら」が正解です。「あった（動詞あるの過去形）」＋「ら」で「あったら」となります。文頭の副詞「もし」と呼応してよく使われます。他の選択肢：「と（もし時間があったと: 文法的に繋がらない）」「なら（時間があるなら、なら可）」「ば（あれば、なら可。あったば、は不可）」は接続のルールから外れます。"
        }
    },
    {
        id: "n4_mock1_gr_07",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "大学に入る（　　）に、一生懸命勉強しています。",
        choices: ["ように", "ために", "ことに", "ものに"],
        answer: "ために",
        explanation: {
            en: "The correct choice is 'ために' (for the sake of / in order to). The grammar pattern '[Verb Dictionary Form] + ために' indicates a conscious purpose or goal of the speaker, where the verb is controllable (entering college is an active goal). Sentence translation: 'I am studying hard in order to enter college.' 'ように' (in order that / so that) is used for non-controllable verbs, potential forms, or negative forms (e.g., '入れるように'). 'ことに' and 'ものに' do not express purpose.",
            ja: "目的（〜を達成するために）を表す「〜ために」が正解です。前接する「大学に入る」という動作は話し手の意志でコントロール可能な動詞（意志動詞）の辞書形であるため、「ために」を接続します。他の選択肢：「ように」は状態の実現や可能（大学に入れるように、など）や無意志動詞の時に使うためここでは不適切です。「ことに」「ものに」は目的を表す文法ではありません。"
        }
    },
    {
        id: "n4_mock1_gr_08",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "薬を飲んだ（　　）、かぜがよくなりません。",
        choices: ["から", "ので", "のに", "ても"],
        answer: "のに",
        explanation: {
            en: "The correct choice is 'のに' (even though / despite). The grammar pattern '[Verb Plain Form] + のに' expresses that the outcome is contrary to expectation, often carrying a nuance of regret or complaint. Sentence translation: 'Even though I took medicine, my cold is not getting better.' 'から' and 'ので' express cause/reason ('because'), which would contradict the negative outcome. 'ても' (even if) would require the te-form ('飲んでも') rather than the past plain form ('飲んだのに').",
            ja: "期待される結果と相反する事実（逆説・不満）を表す「〜のに」が入ります。薬を飲んだら「よくなる」のが普通ですが、「よくならない」という予想外の残念な結果になっています。他の選択肢：「から（理由）」「ので（理由）」は前後の辻褄が合いません。「ても（逆説仮定）」は「薬を飲んでも（て形＋も）」の形で接続する必要があるため、過去形の「飲んだ」の直後には置けません。"
        }
    },
    {
        id: "n4_mock1_gr_09",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "パーティーの前に、飲み物を買っ（　　）おきましょう。",
        choices: ["て", "で", "ては", "では"],
        answer: "て",
        explanation: {
            en: "The correct choice is 'て' (forming '買っておきましょう' - let's buy in advance). The grammar pattern '[Verb Te-Form] + おく' (te oku) indicates performing an action beforehand in preparation for a future event or maintaining a state. Sentence translation: 'Let's buy drinks in advance before the party.' 'で' is used for verbs ending in 'む', 'ぶ', 'ぬ' (like '飲んでおく'), but '買う' conjugated to its te-form is '買って' (katte), which ends in 'て'. 'ては' and 'では' are used for conditions or prohibitions and do not fit here.",
            ja: "あらかじめ準備や手配をしておくことを表す補助動詞「〜ておく」の接続問題です。動詞「買う」のて形は「買って（促音便）」ですので、直後に「て」を入れて「買っておきましょう」とします。他の選択肢：「で（飲んでおく、など濁音化する場合）」「ては／では（〜てはいけない、などの別表現）」は接続および文脈として不適当です。"
        }
    },
    {
        id: "n4_mock1_gr_10",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "道が分からなかったので、警察官に教えて（　　）。",
        choices: ["あげました", "もらいました", "くれました", "さしあげました"],
        answer: "もらいました",
        explanation: {
            en: "The correct choice is 'もらいました' (received the favor of). The grammar pattern '[Verb Te-Form] + もらう' (te morau) means to have someone do a favor for the speaker, structured as '[Beneficiary] は [Giver] に [Verb Te-Form] もらう'. Sentence translation: 'Because I didn't know the way, I had a police officer tell me (the way).' If 'くれました' were used, the subject would have to be the police officer ('警察官『が』教えてくれました'). 'あげました' and 'さしあげました' mean the speaker did a favor for the police officer, which is incorrect.",
            ja: "話し手自身が「主語（私は）」であり、相手（警察官に）から恩恵を伴う動作を受けたため、「〜てもらう（教えてもらいました）」が正解になります。他の選択肢：「あげました／さしあげました」だと自分が警察官に道を教えたことになってしまいます。「くれました」にする場合は、主語が警察官になるため「警察官『が』教えてくれました」という構文にしなければなりません。"
        }
    },
    {
        id: "n4_mock1_gr_11",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "田中さんは病気の（　　）です。顔色が悪いですから。",
        choices: ["そう", "よう", "らしい", "はず"],
        answer: "よう",
        explanation: {
            en: "The correct choice is 'よう' (forming '病気のようです' - it seems he is sick). The grammar pattern '〜ようだ' (seems like / looks like) is used when the speaker makes a subjective conjecture based on reliable sensory evidence (in this case, '顔色が悪い' - looking pale). When connecting a noun to 'よう', 'の' is required: 'Noun + の + よう'. Sentence translation: 'Mr. Tanaka seems to be sick. Because he looks pale.' 'そう' (looks like) cannot connect directly with 'Noun + の' (it would be '病気そうだ' without 'の', and even then, '病気そうだ' is less common than '病気のようだ'). 'らしい' (hearsay/typicalness) connects directly as '病気らしい' (no 'の'). 'はず' means expectation/certainty ('病気のはずです' - he should be sick), but 'よう' represents the visual judgment much better here.",
            ja: "「顔色が悪い」という目で見える情報をもとに、話し手が主観的に推量する表現「〜ようだ（〜ようです）」が適しています。名詞「病気」に接続する際、「名詞＋の＋よう」となるルールがあるため、「病気のよう」が正解です。他の選択肢：「そう（名詞＋そうは不可。「病気そうだ」なら可能だが、基本的には「〜のようだ」が自然）」「らしい（名詞に直接接続するため「病気らしい」となる）」「はず（病気のはずだ、だと確信度の高い推量になり「顔色が悪いから」というその場の推測とは若干ずれます）」"
        }
    },
    {
        id: "n4_mock1_gr_12",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "来月から、毎朝ジョギング（　　）ことにしました。",
        choices: ["します", "して", "する", "した"],
        answer: "する",
        explanation: {
            en: "The correct choice is 'する' (dictionary form of 'する' - to do). The grammar pattern '〜ことにする' (to decide to make it a rule to do...) requires the dictionary form (or negative plain form '〜ない') of a verb. Sentence translation: 'I have decided to jog every morning starting next month.' The other choices ('します', 'して', 'した') are incorrect grammatical forms to precede 'ことにしました'.",
            ja: "意志決定を表す文法「〜ことにする（〜ことにしました）」の直前には、動詞の辞書形（または否定の「〜ない」形）を接続するルールがあります。したがって「する」が正解です。文全体の意味は「来月から、毎朝ジョギングをすることを（自分で）決めました」です。他の選択肢：「します（丁寧形）」「して（て形）」「した（過去形）」は接続ルール上、置くことができません。"
        }
    },
    {
        id: "n4_mock1_gr_13",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "彼は昨日アメリカへ行ったから、今日ここにいる（　　）がない。",
        choices: ["つもり", "よう", "はず", "こと"],
        answer: "はず",
        explanation: {
            en: "The correct choice is 'はず' (forming 'はずがない' - there is no way / it is impossible that...). The grammar pattern '〜はずがない' expresses a strong logical certainty that something is absolutely not the case, based on concrete facts ('昨日アメリカへ行った' - he went to America yesterday). Sentence translation: 'Since he went to America yesterday, there is no way he is here today.' 'つもり' (intention), 'よう' (appearance), and 'こと' (matter) do not form this strong logical negation pattern.",
            ja: "ある客観的事実に基づき、「絶対にそんなことはあり得ない」と強く確信する表現「〜はずがない（〜はずはありません）」が適しています。「昨日アメリカに行った」という事実がある以上、「今日ここにいるわけがない」と推論するのは当然です。他の選択肢：「つもり（意志）」「よう（様態・比喩）」「こと（事実・経験）」は、いずれも「〜がない」と結びついて強い否定の推量を表す文脈を作りません。"
        }
    },
    {
        id: "n4_mock1_gr_14",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "このアパートは駅に近い（　　）、家賃も安いし、とても便利です。",
        choices: ["で", "し", "から", "と"],
        answer: "し",
        explanation: {
            en: "The correct choice is 'し' (forming '近いし' - close, and...). The grammar pattern '〜し、〜し' is used to list multiple reasons or features that lead to a conclusion ('とても便利です' - very convenient). Sentence translation: 'This apartment is close to the station, and the rent is cheap, so it's very convenient.' 'で' is for connecting nouns/na-adjectives. 'から' (because) would make it '近いから' (because it's close), but since there's another 'し' in '家賃も安いし', using 'し' in both parallel clauses is grammatically correct and natural. 'と' (if/when) does not list reasons.",
            ja: "複数の理由や利点を列挙して結論（とても便利です）に繋げる並列・理由の助詞「し」が正解です。「駅に近いし、家賃も安いし」と呼応させて使います。他の選択肢：「で（い形容詞の連用中止形は「近くて」になるため「近いで」は誤り）」「から（理由が一つだけなら「近いから」で良いが、後ろに「安いし」とあるため並列の「し」が最適）」「と（条件）」"
        }
    },
    {
        id: "n4_mock1_gr_15",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "この靴、デザインがいいですね。一度（　　）もいいですか。",
        choices: ["はいてみて", "はいていて", "はいておいて", "はいてしまって"],
        answer: "はいてみて",
        explanation: {
            en: "The correct choice is 'はいてみて' (from 'はいてみる' - to try wearing / try on). The grammar pattern '〜てみる' means 'to try doing something' to see what it's like. Combined with '〜てもいいですか' (May I do...?), it forms '〜てみてもいいですか' (May I try doing...?). Sentence translation: 'These shoes have a great design. May I try wearing them once?' The other options are: 'はいていて' (to be wearing), 'はいておいて' (to wear in advance), and 'はいてしまって' (to completely wear/finish wearing), which do not fit the context of trying on shoes in a shop.",
            ja: "「試しに〜してみる」を表す「〜てみる」のて形「〜てみて」が正解です。「一度はいてみる（試着する）」＋「〜てもいいですか（許可）」の組み合わせで「はいてみてもいいですか」となります。他の選択肢：「はいていて（進行・状態）」「はいておいて（事前の準備）」「はいてしまって（完了・残念）」は、いずれも「試着させてほしい」という文脈に合いません。"
        }
    },
    // ==========================================
    // 問題2: 文の組み立て (Sentence Assembly) — 5問
    // 「＿＿に何を入れますか」
    // ==========================================
    {
        id: "n4_mock1_gr_16",
        examSection: "GRAMMAR_READING",
        type: "syntax",
        taskLabel: "文の組み立て",
        display: "この仕事は ＿＿　＿＿　★　＿＿ 大変です。",
        question: "この仕事は ___ ___ _★_ ___ 大変です。",
        choices: ["難しいですが", "あるので", "ときどき", "面白いことも"],
        answers: ["ときどき", "難しいですが", "面白いことも", "あるので"],
        answer: "面白いことも",
        correctOrder: [2, 0, 3, 1],
        explanation: {
            en: "The correct sentence order is: 'この仕事は ときどき(2) 難しいですが(0) 面白いことも(3) あるので(1) 大変です。' (This work is sometimes difficult, but because there are also interesting aspects, it's intense). Grammatical breakdown: 'ときどき' (sometimes) modifies '難しいですが' (it is difficult, but). Then '面白いことも' (interesting things also) pairs with 'あるので' (because there is/are). The third position (★) is filled by '面白いことも' (Choice 4 in 1-based indexing, or Choice '面白いことも').",
            ja: "正しい並び順は「この仕事は 【ときどき(2)】 【難しいですが(0)】 【★ 面白いことも(3)】 【あるので(1)】 大変です」となります。「ときどき難しい」と「面白いこともある」という対比構造を「〜ですが」で繋ぎ、その理由「〜あるので」が「大変です」に繋がります。★（3番目の空欄）に入るのは「面白いことも」です。"
        }
    },
    {
        id: "n4_mock1_gr_17",
        examSection: "GRAMMAR_READING",
        type: "syntax",
        taskLabel: "文の組み立て",
        display: "きのうの夜は ＿＿　＿＿　★　＿＿ 寝られませんでした。",
        question: "きのうの夜は ___ ___ _★_ ___ 寝られませんでした。",
        choices: ["気になって", "あまり", "隣の部屋の", "音が"],
        answers: ["隣の部屋の", "音が", "気になって", "あまり"],
        answer: "気になって",
        correctOrder: [2, 3, 0, 1],
        explanation: {
            en: "The correct sentence order is: 'きのうの夜は 隣の部屋の(2) 音が(3) 気になって(0) あまり(1) 寝られませんでした。' (Last night, I couldn't sleep very well because I was bothered by the noise from the next room). Grammatical breakdown: '隣の部屋の' (of the next room) modifies '音が' (noise [subject]). '気になって' (being bothered/concerned about [cause]) connects to the adverb 'あまり' (not very much [requires negative]) which modifies the potential negative verb '寝られませんでした' (could not sleep). The third position (★) is filled by '気になって' (Choice '気になって').",
            ja: "正しい並び順は「きのうの夜は 【隣の部屋の(2)】 【音が(3)】 【★ 気になって(0)】 【あまり(1)】 寝られませんでした」となります。騒音の原因である「隣の部屋の音が気になって」が理由となり、部分否定の「あまり〜ない」へと続きます。★に入力するのは「気になって」です。"
        }
    },
    {
        id: "n4_mock1_gr_18",
        examSection: "GRAMMAR_READING",
        type: "syntax",
        taskLabel: "文の組み立て",
        display: "田中さんが ＿＿　＿＿　★　＿＿ 知りませんか。",
        question: "田中さんが ___ ___ _★_ ___ 知りませんか。",
        choices: ["どこに", "か", "いる", "今"],
        answers: ["今", "どこに", "いる", "か"],
        answer: "いる",
        correctOrder: [3, 0, 2, 1],
        explanation: {
            en: "The correct sentence order is: '田中さんが 今(3) どこに(0) いる(2) か(1) 知りませんか。' (Do you know where Mr. Tanaka is now?). Grammatical breakdown: This is an embedded question (indirect question) pattern: '[Question Word] + Verb Plain Form + か + 知る/分かる'. Here, '今' (now) and 'どこに' (where) are followed by the plain verb 'いる' (is/exists) and the question particle 'か'. The third position (★) is filled by 'いる' (Choice 'いる').",
            ja: "正しい並び順は「田中さんが 【今(3)】 【どこに(0)】 【★ いる(2)】 【か(1)】 知りませんか」となります。疑問詞「どこに」を含む節を名詞節化する「〜か（間接疑問）」の接続ルールに基づき、動詞の普通形「いる」の後に「か」を置きます。★に入るのは「いる」です。"
        }
    },
    {
        id: "n4_mock1_gr_19",
        examSection: "GRAMMAR_READING",
        type: "syntax",
        taskLabel: "文の組み立て",
        display: "このボタンを ＿＿　＿＿　★　＿＿ 動きます。",
        question: "このボタンを ___ ___ _★_ ___ 動きます。",
        choices: ["と", "押す", "機械が", "自動で"],
        answers: ["押す", "と", "機械が", "自動で"],
        answer: "機械が",
        correctOrder: [1, 0, 2, 3],
        explanation: {
            en: "The correct sentence order is: 'このボタンを 押す(1) と(0) 機械が(2) 自動で(3) 動きます。' (If you press this button, the machine will move automatically). Grammatical breakdown: '[Verb Dictionary Form] + と' indicates a natural consequence or automatic action (when/if you do X, Y happens). The subject of the second clause is '機械が' (the machine [subject]) and it moves '自動で' (automatically). The third position (★) is filled by '機械が' (Choice '機械が').",
            ja: "正しい並び順は「このボタンを 【押す(1)】 【と(0)】 【★ 機械が(2)】 【自動で(3)】 動きます」となります。「〜と」は、その条件を行うと必ず後ろの事象が起こるという確定条件を表します。★に入るのは「機械が」です。"
        }
    },
    {
        id: "n4_mock1_gr_20",
        examSection: "GRAMMAR_READING",
        type: "syntax",
        taskLabel: "文の組み立て",
        display: "すみません、＿＿　＿＿　★　＿＿ 教えていただけませんか。",
        question: "すみません、___ ___ _★_ ___ 教えていただけませんか。",
        choices: ["行き方を", "図書館までの", "ちょっと", "詳しい"],
        answers: ["図書館までの", "詳しい", "行き方を", "ちょっと"],
        answer: "行き方を",
        correctOrder: [1, 3, 0, 2],
        explanation: {
            en: "The correct sentence order is: 'すみません、図書館までの(1) 詳しい(3) 行き方を(0) ちょっと(2) 教えていただけませんか。' (Excuse me, could you please show me the detailed way to the library?). Grammatical breakdown: '図書館までの' (up to the library) modifies the noun phrase '詳しい行き方' (detailed way of going). '行き方を' is the direct object of the polite request verb '教えていただけませんか' (could you please teach/show me?). 'ちょっと' (a bit / just) is an adverbial softener. The third position (★) is filled by '行き方を' (Choice '行き方を').",
            ja: "正しい並び順は「すみません、【図書館までの(1)】 【詳しい(3)】 【★ 行き方を(0)】 【ちょっと(2)】 教えていただけませんか」となります。「図書館までの詳しい行き方」という名詞句が目的語（〜を）となり、「ちょっと（和らげる表現）」を挟んで依頼に繋がります。★に入るのは「行き方を」です。"
        }
    },
    // ==========================================
    // 問題3: 文章の文法 (Grammar in Passage) — 5問
    // ==========================================
    {
        id: "n4_mock1_gr_21",
        examSection: "GRAMMAR_READING",
        type: "grammar_passage",
        taskLabel: "文章の文法",
        passage: "私の日本での生活\n\n私が日本へ来てから、もう半年が（　1　）。最初は、日本語がよく分からなくて、とても大変でした。特に、スーパーでアルバイトを（　2　）ときは、お客さんが言っていることが聞き取れなくて、何度も失敗してしまいました。\n\n店の先輩は、私が困っていると、いつも（　3　）くれました。先輩は「最初はだれでもそうだよ。心配しなくてもいいよ」と言ってくれました。その言葉を聞いて、私はとてもうれしくなりました。\n\n最近は、仕事にも（　4　）きました。お客さんとも、簡単な会話ができるようになりました。アルバイトは大変ですが、日本語の勉強になるし、日本の文化を知ることもできるので、これからも（　5　）と思います。",
        question: "（1）に入る最もよいものを、1・2・3・4から一つえらびなさい。",
        choices: ["おわります", "します", "たちます", "あります"],
        answer: "たちます",
        explanation: {
            en: "The correct choice is 'たちます' (from '経つ' - to pass/elapse [of time]). Sentence context: 'It has already been half a year since I came to Japan.' The verb '経つ' (tatsu) specifically refers to the elapsing of time. The other options: 'おわります' (to finish), 'します' (to do), and 'あります' (to exist/have) are not used to collocate with a period of time to mean 'time has passed'.",
            ja: "時間が経過・推移することを日本語では「（時間が）経つ（たつ）」と言います。文脈は「日本へ来てから、もう半年が経ちます（経過しました）」となるため、「たちます」が正解です。他の選択肢：「おわります（終了する）」「します（行う）」「あります（存在する）」は、時間の経過を表す表現として不適当です。"
        }
    },
    {
        id: "n4_mock1_gr_22",
        examSection: "GRAMMAR_READING",
        type: "grammar_passage",
        taskLabel: "文章の文法",
        passage: "私の日本での生活\n\n私が日本へ来てから、もう半年が（　1　）。最初は、日本語がよく分からなくて、とても大変でした。特に、スーパーでアルバイトを（　2　）ときは、お客さんが言っていることが聞き取れなくて、何度も失敗してしまいました。\n\n店の先輩は、私が困っていると、いつも（　3　）くれました。先輩は「最初はだれでもそうだよ。心配しなくてもいいよ」と言ってくれました。その言葉を聞いて、私はとてもうれしくなりました。\n\n最近は、仕事にも（　4　）きました。お客さんとも、簡単な会話ができるようになりました。アルバイトは大変ですが、日本語の勉強になるし、日本の文化を知ることもできるので、これからも（　5　）と思います。",
        question: "（2）に入る最もよいものを、1・2・3・4から一つえらびなさい。",
        choices: ["はじめる", "はじめた", "はじめるのに", "はじめて"],
        answer: "はじめた",
        explanation: {
            en: "The correct choice is 'はじめた' (past form of 'はじめる' - to start). The grammar pattern '[Verb Past Form] + とき' (toki) is used here because it describes a past state/action that had already commenced when the subsequent events occurred (experiencing difficulty at the point of having started the part-time job). Sentence context: 'Especially when I started working part-time at the supermarket, I couldn't understand what customers were saying.' 'はじめる' (dictionary form) would imply the period before starting the job, which is incorrect.",
            ja: "過去の特定の出来事や一連の過去の経験について言及しているため、動詞の過去（た）形に「とき」を接続する「〜たとき（はじめたとき）」が適切です。すでにアルバイトを開始した時点における過去の出来事（失敗談）を語っています。他の選択肢：「はじめる（辞書形＋ときは、開始する前の段階を指す）」「はじめるのに（目的・用途など）」「はじめて（て形）」は文法・文脈上合いません。"
        }
    },
    {
        id: "n4_mock1_gr_23",
        examSection: "GRAMMAR_READING",
        type: "grammar_passage",
        taskLabel: "文章の文法",
        passage: "私の日本での生活\n\n私が日本へ来てから、もう半年が（　1　）。最初は、日本語がよく分からなくて、とても大変でした。特に、スーパーでアルバイトを（　2　）ときは、お客さんが言っていることが聞き取れなくて、何度も失敗してしまいました。\n\n店の先輩は、私が困っていると、いつも（　3　）くれました。先輩は「最初はだれでもそうだよ。心配しなくてもいいよ」と言ってくれました。その言葉を聞いて、私はとてもうれしくなりました。\n\n最近は、仕事にも（　4　）きました。お客さんとも、簡単な会話ができるようになりました。アルバイトは大変ですが、日本語の勉強になるし、日本の文化を知ることもできるので、これからも（　5　）と思います。",
        question: "（3）に入る最もよいものを、1・2・3・4から一つえらびなさい。",
        choices: ["手伝って", "手伝わせて", "手伝われて", "手伝わなくて"],
        answer: "手伝って",
        explanation: {
            en: "The correct choice is '手伝って' (te-form of '手伝う' - to help). The grammar pattern '〜てくれる' indicates that someone else does a favor for the speaker. Here, the senior coworker ('先輩') did the favor of helping the speaker ('私'). Sentence context: 'The senior staff at the shop always helped me when I was in trouble.' The other options are: '手伝わせて' (causative: making me help), '手伝われて' (passive), and '手伝わなくて' (negative), which are grammatically and contextually incorrect.",
            ja: "話し手が困っているときに、他者（先輩）が親切に何かをしてくれた（恩恵を与えてくれた）という文脈であるため、「動詞のて形＋くれる（〜てくれました）」の形になります。「手伝う」のて形は「手伝って」です。他の選択肢：「手伝わせて（使役て形）」「手伝われて（受身て形）」「手伝わなくて（否定て形）」は、先輩が自主的に助けてくれたという恩恵の文脈に合いません。"
        }
    },
    {
        id: "n4_mock1_gr_24",
        examSection: "GRAMMAR_READING",
        type: "grammar_passage",
        taskLabel: "文章の文法",
        passage: "私の日本での生活\n\n私が日本へ来てから、もう半年が（　1　）。最初は、日本語がよく分からなくて、とても大変でした。特に、スーパーでアルバイトを（　2　）ときは、お客さんが言っていることが聞き取れなくて、何度も失敗してしまいました。\n\n店の先輩は、私が困っていると、いつも（　3　）くれました。先輩は「最初はだれでもそうだよ。心配しなくてもいいよ」と言ってくれました。その言葉を聞いて、私はとてもうれしくなりました。\n\n最近は、仕事にも（　4　）きました。お客さんとも、簡単な会話ができるようになりました。アルバイトは大変ですが、日本語の勉強になるし、日本の文化を知ることもできるので、これからも（　5　）と思います。",
        question: "（4）に入る最もよいものを、1・2・3・4から一つえらびなさい。",
        choices: ["慣れて", "慣れさせて", "慣れられて", "慣れると"],
        answer: "慣れて",
        explanation: {
            en: "The correct choice is '慣れて' (te-form of '慣れる' - to get used to). The auxiliary pattern '〜てくる' indicates a gradual change from the past up to the present (or a process beginning to manifest). Sentence context: 'Recently, I've gradually gotten used to my job as well.' '慣れてきました' perfectly fits this gradual adaptation. The other options: '慣れさせて' (causative), '慣れられて' (passive), and '慣れると' (if/when get used to) do not fit the auxiliary verb 'きました'.",
            ja: "状態の変化が過去から現在にかけて進行・出現してきたことを表す表現「〜てくる（〜てきました）」に接続します。「慣れる」のて形である「慣れて」を繋ぐことで、「だんだん仕事に適応してきた」という変化のプロセスを表します。他の選択肢：「慣れさせて（使役）」「慣れられて（受身・可能）」「慣れると（条件形）」は、補助動詞「〜きました」に繋げることができません。"
        }
    },
    {
        id: "n4_mock1_gr_25",
        examSection: "GRAMMAR_READING",
        type: "grammar_passage",
        taskLabel: "文章の文法",
        passage: "私の日本での生活\n\n私が日本へ来てから、もう半年が（　1　）。最初は、日本語がよく分からなくて、とても大変でした。特に、スーパーでアルバイトを（　2　）ときは、お客さんが言っていることが聞き取れなくて、何度も失敗してしまいました。\n\n店の先輩は、私が困っていると、いつも（　3　）くれました。先輩は「最初はだれでもそうだよ。心配しなくてもいいよ」と言ってくれました。その言葉を聞いて、私はとてもうれしくなりました。\n\n最近は、仕事にも（　4　）きました。お客さんとも、簡単な会話ができるようになりました。アルバイトは大変ですが、日本語の勉強になるし、日本の文化を知ることもできるので、これからも（　5　）と思います。",
        question: "（5）に入る最もよいものを、1・2・3・4から一つえらびなさい。",
        choices: ["がんばりなさい", "がんばらせたい", "がんばろう", "がんばれる"],
        answer: "がんばろう",
        explanation: {
            en: "The correct choice is 'がんばろう' (volitional form of 'がんばる' - to do one's best). The grammar pattern '[Volitional Form] + と思う' expresses the speaker's current intention or resolve for the future. Sentence context: '...so I think I will continue to do my best in the future as well.' The other options are: 'がんばりなさい' (imperative command: do your best!), 'がんばらせたい' (want to make someone do their best), and 'がんばれる' (potential: can do one's best), which do not collocate with '〜と思います' to express personal intent.",
            ja: "話し手自身のこれからの決意・意志を表す文法「（意向形）〜う／よう＋と思う（〜うと思います）」を用います。「がんばる」の意向形は「がんばろう」です。文全体の意味は「これからも頑張り続けようと思っています」です。他の選択肢：「がんばりなさい（目下への命令）」「がんばらせたい（他人に努力させたい）」「がんばれる（可能形）」は、「〜と思います」と接続して自身の今後の決意を述べる表現にはなりません。"
        }
    },
    // ==========================================
    // 問題4: 内容理解・短文 (Short Passages) — 4問
    // ==========================================
    {
        id: "n4_mock1_gr_26",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（短文）",
        passage: "田中さんへ\n明日の会議の資料ですが、今日の午後5時までに、私の机の上に置いておいてください。もし、間に合わない場合は、メールで送ってください。よろしくお願いします。\n山田",
        question: "山田さんは田中さんに、今日の午後5時までに何をしてほしいと言っていますか。",
        choices: [
            "会議の資料を山田さんの机の上に置くこと。",
            "会議の資料をメールで送ること。",
            "会議の資料を山田さんの机の上に置くか、メールで送ること。",
            "会議の資料が間に合わないとメールで連絡すること。"
        ],
        answer: "会議の資料を山田さんの机の上に置くこと。",
        explanation: {
            en: "The correct choice is Option 1: 'Placing the meeting materials on Yamada's desk.' The passage states: '明日の会議の資料ですが、今日の午後5時までに、私の机の上に置いておいてください' (As for the materials for tomorrow's meeting, please place them on my desk by 5:00 PM today). Placing it on the desk is the primary request. Yamada adds: 'もし、間に合わない場合は、メールで送ってください' (If you can't make it in time, please send them by email) as an alternative condition ONLY if the deadline cannot be met. Therefore, the primary thing he wants Tanaka to do is to place them on his desk.",
            ja: "山田さんの第一の指示・希望は「今日の午後5時までに、私の机の上に置いておいてください」です。「メールで送る」という指示は、「もし、間に合わない場合は」という例外的な条件がついた代替案（第二希望）です。そのため、基本として要求しているアクションは「山田さんの机の上に会議の資料を置くこと」になります。選択肢3は同列の選択肢のように書いてあるため不適切であり、選択肢4は連絡そのものを求めているわけではないため誤りです。"
        }
    },
    {
        id: "n4_mock1_gr_27",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（短文）",
        passage: "この図書館では、本を借りるとき、カードが必要です。カードを作るするには、名前と住所がわかるもの（運転免許証など）を持ってきてください。外国人の場合は、在留カードも必要です。カードは、その日に作ることができます。",
        question: "外国人がこの図書館でカードを作るとき、何が必要ですか。",
        choices: [
            "運転免許証だけです。",
            "名前と住所がわかるものと在留カードです。",
            "在留カードだけです。",
            "名前と住所がわかるものだけです。"
        ],
        answer: "名前と住所がわかるものと在留カードです。",
        explanation: {
            en: "The correct choice is Option 2: 'Something that shows your name and address, AND a residence card.' The text states: 'カードを作るには、名前と住所がわかるもの（運転免許証など）を持ってきてください' (To make a card, please bring something that shows your name and address [such as a driver's license]). It then adds: '外国人の場合は、在留カードも必要です' (In the case of foreigners, a residence card is ALSO required). The particle 'も' indicates addition, meaning foreigners need BOTH the standard identification showing name and address AND their residence card.",
            ja: "本文では、カード作成の基本要件として「名前と住所がわかるもの（運転免許証など）」を求めており、さらに外国人に対しては「在留カードも必要です」と記述しています。「も」は追加を表すため、外国人の場合は「名前と住所がわかるもの」と「在留カード」の両方が必要になります。そのため、どちらか一方だけを挙げている他の選択肢は間違いです。"
        }
    },
    {
        id: "n4_mock1_gr_28",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（短文）",
        passage: "来週の土曜日、町で大きなお祭りがあります。いろいろな国の料理の店が出たり、歌やダンスのショーがあったりして、とてもにぎやかです。雨が降っても、体育館の中で行われますから、中止にはなりません。",
        question: "このお祭りについて、正しいものはどれですか。",
        choices: [
            "雨が降ったら、お祭りは中止になります。",
            "お祭りでは、いろいろな国の料理が食べられます。",
            "お祭りは体育館の中だけで行われます。",
            "お祭りは来週の毎日あります。"
        ],
        answer: "お祭りでは、いろいろな国の料理が食べられます。",
        explanation: {
            en: "The correct choice is Option 2: 'At the festival, you can eat dishes from various countries.' The passage says: 'いろいろな国の料理の店が出たり...して、とてもにぎやかです' (Shops selling food from various countries will open... making it very lively). Analysis of incorrect choices: Option 1 is wrong because the text says '雨が降っても...中止にはなりません' (Even if it rains... it will not be cancelled). Option 3 is wrong because the gym ('体育館の中') is only used as a backup 'if it rains' ('雨が降っても、体育館の中で行われます'), not the sole location under normal conditions. Option 4 is wrong because the festival is only on 'next Saturday' ('来週の土曜日'), not every day next week.",
            ja: "本文の「いろいろな国の料理の店が出たり」という記述から、選択肢2の「いろいろな国の料理が食べられます」が正しいと判断できます。他の選択肢の検証：選択肢1は「雨が降っても…中止にはなりません」と矛盾するため誤りです。選択肢3は「雨が降っても（雨天時は）体育館の中で行われます」とあるだけで、最初から体育館の中だけで行われるわけではないため誤りです。選択肢4は「来週の土曜日」とあるため、「毎日ある」は誤りです。"
        }
    },
    {
        id: "n4_mock1_gr_29",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（短文）",
        passage: "私は犬を飼いたいです。でも、私の住んでいるアパートは、ペットを飼ってはいけないことになっています。だから、休みの日に、よくペットショップへ行って、かわいい犬や猫を見ています。いつか、ペットが飼える広い家に引っ越したいです。",
        question: "この人はどうして犬を飼うことができませんか。",
        choices: [
            "犬が好きではないからです。",
            "アパートが狭いからです。",
            "アパートでペットを飼うことが禁止されているからです。",
            "ペットショップに犬がいないからです。"
        ],
        answer: "アパートでペットを飼うことが禁止されているからです。",
        explanation: {
            en: "The correct choice is Option 3: 'Because keeping pets is prohibited in the apartment.' The passage explicitly states: 'でも、私の住んでいるアパートは、ペットを飼ってはいけないことになっています' (However, the apartment where I live is designated as a place where you must not keep pets). The pattern '〜てはいけないことになっている' indicates a formal rule or regulation. Analysis of incorrect choices: Option 1 is wrong because the author 'wants to keep a dog' ('犬を飼いたいです'). Option 2 is wrong because although the author wishes to move to a 'spacious house' ('広い家') in the future, the direct present reason they cannot keep a dog is the apartment rule, not the size. Option 4 is not mentioned.",
            ja: "本文に「私の住んでいるアパートは、ペットを飼ってはいけないことになっています」と明確な規則が書かれています。この「〜てはいけないことになっている」は規則や法律による禁止を表すため、選択肢3の「ペットを飼うことが禁止されているから」が正解です。他の選択肢：選択肢1は「犬を飼いたい」と矛盾します。選択肢2は「広い家に引っ越したい」とありますが直接の禁止理由ではありません。選択肢4はペットショップに見に行っている記述があり事実と異なります。"
        }
    },
    // ==========================================
    // 問題5: 内容理解・中文 (Medium Passages) — 4問
    // ==========================================
    {
        id: "n4_mock1_gr_30",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（中文）",
        passage: "木村です。\n先週の日曜日、友達の鈴木さんと一緒に、高尾山に登りました。新宿から電車で1時間ぐらいで着きました。高尾山は、あまり高くない山なので、子どもからお年寄りまで、たくさんの人が楽しむことができます。\n私たちは、ケーブルカーを使わないで、歩いて山を登ることにしました。天気も良くて、景色がとてもきれいでした。山の頂上で食べたお弁当は、本当においしかったです。\n帰りは疲れていたので、ケーブルカーに乗りました。短い時間でしたが、とても楽しい一日でした。また違う季節にも行ってみたいです。",
        question: "木村さんたちは、どうやって山を登りましたか。",
        choices: [
            "行きも帰りもケーブルカーを使いました。",
            "行きは歩いて、帰りはケーブルカーを使いました。",
            "行きはケーブルカーを使って、帰りは歩きました。",
            "行きも帰りも歩きました。"
        ],
        answer: "行きは歩いて、帰りはケーブルカーを使いました。",
        explanation: {
            en: "The correct choice is Option 2: 'They walked on the way up, and used the cable car on the way back.' The text states: '私たちは、ケーブルカーを使わないで、歩いて山を登ることにしました' (We decided to climb the mountain on foot without using the cable car) for the ascent, and '帰りは疲れていたので、ケーブルカーに乗りました' (On the way back, we were tired so we took the cable car) for the descent. This clearly matches Option 2.",
            ja: "山を登る（行き）については「ケーブルカーを使わないで、歩いて山を登ることにしました」とあり、下りる（帰り）については「帰りは疲れていたので、ケーブルカーに乗りました」と記述されています。よって「行きは歩いて、帰りはケーブルカーを使った」という選択肢2が完全に合致しています。"
        }
    },
    {
        id: "n4_mock1_gr_31",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（中文）",
        passage: "木村です。\n先週の日曜日、友達の鈴木さんと一緒に、高尾山に登りました。新宿から電車で1時間ぐらいで着きました。高尾山は、あまり高くない山なので、子どもからお年寄りまで、たくさんの人が楽しむことができます。\n私たちは、ケーブルカーを使わないで、歩いて山を登ることにしました。天気も良くて、景色がとてもきれいでした。山の頂上で食べたお弁当は、本当においしかったです。\n帰りは疲れていたので、ケーブルカーに乗りました。短い時間でしたが、とても楽しい一日でした。また違う季節にも行ってみたいです。",
        question: "この文章の内容と合っているものはどれですか。",
        choices: [
            "高尾山は、電車で行くのが難しい山です。",
            "木村さんは、山の頂上で何も食べませんでした。",
            "高尾山は、お年寄りには難しい山です。",
            "木村さんは、また高尾山に行きたいと思っています。"
        ],
        answer: "木村さんは、また高尾山に行きたいと思っています。",
        explanation: {
            en: "The correct choice is Option 4: 'Kimura wants to go to Mount Takao again.' The last sentence of the passage is: 'また違う季節にも行ってみたいです' (I would like to try going again in a different season). This indicates an intention to return. Analysis of incorrect choices: Option 1 is wrong because they arrived easily in about 1 hour by train from Shinjuku ('新宿から電車で1時間ぐらいで着きました'). Option 2 is wrong because they ate lunch boxes ('山の頂上で食べたお弁当は、本当においしかったです'). Option 3 is wrong because the text says even children and the elderly can enjoy it ('子どもからお年寄りまで、たくさんの人が楽しむことができます').",
            ja: "本文の最終行にある「また違う季節にも行ってみたいです」という記述から、選択肢4の「また高尾山に行きたいと思っている」が正解です。他の選択肢の検証：選択肢1は「新宿から電車で1時間ぐらいで着きました」とあり簡単に行けるため間違いです。選択肢2は「山の頂上で（お弁当を）食べた」ので間違いです。選択肢3は「子どもからお年寄りまで…楽しむことができます」とあり難しくないため間違いです。"
        }
    },
    {
        id: "n4_mock1_gr_32",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（中文）",
        passage: "最近、私は料理教室に通い始めました。毎週水曜日の夜、仕事が終わってから行っています。教室では、日本の家庭料理を習うことができます。先週は、肉じゃがの作り方を習いました。\n先生はとても親切で、料理が下手な私にも、分かりやすく教えてくれます。教室には、私と同じように、料理を習いたいと思っている人がたくさん来ています。いろいろな人と話すのも楽しいです。\n今度の週末、教室で習った肉じゃがを、家族に作ってあげようと思っています。みんなが「おいしい」と言ってくれるといいなあ。",
        question: "この人は、どうして料理教室が楽しいと思っていますか。",
        choices: [
            "先生が厳しくて、料理が上手になるからです。",
            "毎週水曜日の夜に、家族と会えるからです。",
            "いろいろな人と話せるし、先生が親切だからです。",
            "仕事の後で、おいしい料理が食べられるからです。"
        ],
        answer: "いろいろな人と話せるし、先生が親切だからです。",
        explanation: {
            en: "The correct choice is Option 3: 'Because they can talk to various people, and the teacher is kind.' The passage states: '先生はとても親切で...分かりやすく教えてくれます' (The teacher is very kind and teaches in an easy-to-understand way) and 'いろいろな人と話すのも楽しいです' (Talking to various people is also fun). These reasons match Option 3 perfectly. Analysis of incorrect choices: Option 1 is wrong because the teacher is 'kind' ('親切'), not 'strict' ('厳しい'). Option 2 is wrong because they attend the class on Wednesday nights after work, not meeting their family. Option 4 is not listed as a reason why the class is enjoyable.",
            ja: "本文の第2段落に「先生はとても親切で、料理が下手な私にも、分かりやすく教えてくれます」および「いろいろな人と話すのも楽しいです」という楽しさの理由が明確に書かされています。これら2つの要素を満たしている選択肢3が正解です。他の選択肢：選択肢1の「先生が厳しい」は「親切」と矛盾します。選択肢2は毎週水曜日の夜は「料理教室に行っている」ため家族と会える時間ではありません。選択肢4は仕事の後で料理を習っていますが、楽しさの直接的根拠として書かれていません。"
        }
    },
    {
        id: "n4_mock1_gr_33",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（中文）",
        passage: "最近、私は料理教室に通い始めました。毎週水曜日の夜、仕事が終わってから行っています。教室では、日本の家庭料理を習うことができます。先週は、肉じゃがの作り方を習いました。\n先生はとても親切で、料理が下手な私にも、分かりやすく教えてくれます。教室には、私と同じように、料理を習いたいと思っている人がたくさん来ています。いろいろな人と話すのも楽しいです。\n今度の週末、教室で習った肉じゃがを、家族に作ってあげようと思っています。みんなが「おいしい」と言ってくれるといいなあ。",
        question: "この人は、今度の週末に何をしようと思っていますか。",
        choices: [
            "また料理教室へ行きます。",
            "家族のために肉じゃがを作ります。",
            "先生に肉じゃがの作り方を聞きます。",
            "教室の友達と食事をします。"
        ],
        answer: "家族のために肉じゃがを作ります。",
        explanation: {
            en: "The correct choice is Option 2: 'Make Nikujaga (meat and potato stew) for their family.' The last paragraph says: '今度の週末、教室で習った肉じゃがを、家族に作ってあげようと思っています' (This coming weekend, I am thinking of making the Nikujaga I learned at the school for my family). This matches Option 2 exactly. The pattern '〜てあげる' indicates doing a favor for someone else (in this case, their family).",
            ja: "最終段落の「今度の週末、教室で習った肉じゃがを、家族に作ってあげようと思っています」という記述の通り、選択肢2の「家族のために肉じゃがを作ります」が正解です。その他の選択肢（また教室に行く、作り方を聞く、友達と食事をする）は週末の予定として書かれていません。"
        }
    },
    // ==========================================
    // 問題6: 情報検索 (Information Retrieval) — 2問
    // ==========================================
    {
        id: "n4_mock1_gr_34",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "情報検索",
        passage: "「さくら市民プール」夏休みのご案内\n\n市民の皆さんのための、安くて楽しいプールです！\n\n■期間: 7月20日（土）～ 8月31日（土）\n■時間: 午前9時 ～ 午後5時\n　（入場は午後4時30分まで）\n■休み: 毎週月曜日\n　（月曜日が祝日の場合は開いていて、次の日の火曜日が休みになります）\n\n■料金:\n・大人（高校生以上）: 400円\n・子ども（小・中学生）: 200円\n・小学生になっていない子ども: 無料\n\n■注意:\n・小学生以下の子どもは、必ず大人と一緒に入ってください。\n・プールの中では、帽子をかぶってください。帽子は100円で借りることもできます。",
        question: "8月12日（月・祝日）に、自分（大人）と高校生の息子、小学生 of 娘の3人でプールに行きます。料金は全部でいくらかかりますか。",
        choices: ["600円", "800円", "1000円", "この日は休みなので行けません。"],
        answer: "1000円",
        explanation: {
            en: "The correct choice is Option 3: '1000 yen.' Let's calculate based on the rules: 1) Opening Check: The pool is closed on Mondays ('毎週月曜日'), BUT with an exception: '月曜日が祝日の場合は開いていて、次の日の火曜日が休みになります' (If Monday is a holiday, it is open, and the following Tuesday will be closed). Since August 12 is a Monday AND a holiday ('月・祝日'), the pool is OPEN. 2) Rate Calculation: '自分' (Adult): 400 yen. '高校生の息子': categorized under '大人（高校生以上）' (Adult [High school students and above]): 400 yen. '小学生の娘': categorized under '子ども（小・中学生）' (Child [Elementary/Junior high students]): 200 yen. Total: 400 + 400 + 200 = 1000 yen.",
            ja: "情報検索の問題です。手順に沿って確認しましょう。1) 休館日の判定：通常は「毎週月曜日」が休みですが、「月曜日が祝日の場合は開いていて、次の日の火曜日が休みになります」とあります。8月12日は「月・祝日」であるため、プールは開いています。2) 料金の計算：「自分（大人）」＝400円。「高校生の息子」＝高校生以上は「大人」料金なので400円。「小学生の娘」＝「子ども（小・中学生）」料金なので200円。合計：400円 ＋ 400円 ＋ 200円 ＝ 1000円となります。よって、選択肢3が正解です。"
        }
    },
    {
        id: "n4_mock1_gr_35",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "情報検索",
        passage: "「さくら市民プール」夏休みのご案内\n\n市民の皆さんのための、安くて楽しいプールです！\n\n■期間: 7月20日（土）～ 8月31日（土）\n■時間: 午前9時 ～ 午後5時\n　（入場は午後4時30分まで）\n■休み: 毎週月曜日\n　（月曜日が祝日の場合は開いていて、次の日の火曜日が休みになります）\n\n■料金:\n・大人（高校生以上）: 400円\n・子ども（小・中学生）: 200円\n・小学生になっていない子ども: 無料\n\n■注意:\n・小学生以下の子どもは、必ず大人と一緒に入ってください。\n・プールの中では、帽子をかぶってください。帽子は100円で借りることもできます。",
        question: "中学生のグループだけでプールに行くことができますか。また、泳ぐときには何が必要ですか。",
        choices: [
            "行けません。必ず大人と一緒に行く必要があります。",
            "行けます。帽子が必要です。",
            "行けます。帽子は必要ありません。",
            "行けません。帽子を借りなければなりません。"
        ],
        answer: "行けます。帽子が必要です。",
        explanation: {
            en: "The correct choice is Option 2: 'They can go. A swimming cap is required.' Let's check the rules under '注意' (Notice): Rule 1: '小学生以下の子どもは、必ず大人と一緒に入ってください' (Children of elementary school age or below must enter with an adult). Since junior high school students ('中学生') are older than elementary school students, this restriction does not apply to them. They can go by themselves. Rule 2: 'プールの中では、帽子をかぶってください' (Please wear a cap in the pool). A swimming cap is strictly required. Therefore, they can go, and a cap is required, which matches Option 2.",
            ja: "注意書きのルールを照らし合わせます。1) 入場制限について：「小学生以下の子どもは、必ず大人と一緒に入ってください」とあります。中学生は「小学生以下」に含まれない（小学生より上の年齢）ため、大人同伴でなくてもグループだけでプールに入場可能です。2) 必要な持ち物について：「プールの中では、帽子をかぶってください」とあるため、泳ぐときには帽子（スイミングキャップ）が必須です。したがって、「行けます。帽子が必要です」と記載された選択肢2が正解です。"
        }
    }
];
