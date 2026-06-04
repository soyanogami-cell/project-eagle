export const n4_mock2_grammar_reading = [
    // ==========================================
    // 問題1: 文法形式の判断 (Grammar Form) — 15問
    // 「（　）に何を入れますか」
    // ==========================================
    {
        id: "n4_mock2_gr_01",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "この教科書は漢字が多いので、少し読み（　　）です。",
        choices: ["やすい", "にくい", "はじめ", "すぎ"],
        answer: "にくい",
        explanation: {
            en: "The correct choice is 'にくい' (difficult to do). The grammar pattern '[Verb Stem] + にくい' expresses that performing an action is difficult or troublesome. Sentence translation: 'Because this textbook has a lot of kanji, it is a bit difficult to read.' 'やすい' means easy to do. 'はじめ' means start doing. 'すぎ' means to do excessively.",
            ja: "「〜しにくい（動詞のます形＋にくい）」は、その動作をすることが難しいことや、困難を伴うことを表す文法です。漢字が多いため「読みにくい」とするのが文脈上適切です。他の選択肢：「やすい（容易である）」「はじめ（開始する）」「すぎ（過剰である）」は意味が合いません。"
        }
    },
    {
        id: "n4_mock2_gr_02",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "さっきお昼ご飯を食べ（　　）なので、まだお腹がいっぱいです。",
        choices: ["たばかり", "たところ", "るばかり", "るところ"],
        answer: "たばかり",
        explanation: {
            en: "The correct choice is 'たばかり' (just finished doing). The grammar pattern '[Verb Past Form] + ばかり' indicates that very little time has passed since the action was completed. Sentence translation: 'Since I have just eaten lunch a moment ago, my stomach is still full.' 'たところ' is also used for immediate completion, but 'たばかり' emphasizes the subjective feeling of recency much better here, and it connects naturally with 'なので' (whereas 'たところなので' is grammatically possible but less idiomatic in this standard N4 context). 'るばかり' and 'るところ' are dictionary-form connections indicating future or progressive actions, which contradict 'さっき' (a moment ago).",
            ja: "動作が完了した直後であることを表す「〜たばかり（動詞のた形＋ばかり）」が適切です。文頭に「さっき（つい先ほど）」とあるため、過去形である「食べた」に接続します。文全体の意味は「先ほどお昼ご飯を食べたばかりなので、まだ満腹です」となります。辞書形に接続する「るばかり」「るところ」は時制が合いません。"
        }
    },
    {
        id: "n4_mock2_gr_03",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "誕生日に、友達が私にプレゼントを郵送して（　　）ました。",
        choices: ["あげ", "もらい", "くれ", "やり"],
        answer: "くれ",
        explanation: {
            en: "The correct choice is 'くれ' (from 'くれる' - to give to me/my inner circle). The grammar pattern '[Verb Te-form] + くれる' indicates that someone else did a favor for the speaker, structured as '[Giver] が 私に [Verb Te-form] くれる'. Sentence translation: 'On my birthday, my friend sent me a present by mail.' 'あげ' (to give to others) would mean the speaker gave it to the friend. 'もらい' (to receive a favor) would require the particle 'に' after the friend ('友達に...もらいました'). 'やり' (to give to animals/plants/juniors) is inappropriate.",
            ja: "他者（友達）が自分（私に）に恩恵のある動作をしてくれたことを表すため、「〜てくれる（郵送してくれました）」の形になります。主語が「友達が」、受ける対象が「私に」であるため「くれ」が正解です。「あげました」は自分が相手に与える場合、「もらいました」は「友達『に』郵送して『もらい』ました」という助詞構成の時に用います。"
        }
    },
    {
        id: "n4_mock2_gr_04",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "今朝の満員電車の中で、誰かに足を踏（　　）て、とても痛かったです。",
        choices: ["ませ", "まれ", "させ", "られ"],
        answer: "まれ",
        explanation: {
            en: "The correct choice is 'まれ' (passive form indicator for Group 1 verbs). The verb '踏む' (fumu - to step on) conjugates to its passive form '踏まれる' (fumareru), yielding '踏まれて' in the te-form. This is an adversity passive showing the speaker was negatively affected. Sentence translation: 'Inside the crowded train this morning, someone stepped on my foot, and it was very painful.' 'ませ' / 'させ' indicate causatives (making someone step). 'られ' is the passive indicator for Group 2 verbs, whereas '踏む' is a Group 1 verb.",
            ja: "「満員電車の中で、誰かに足を踏まれた（被害の受身）」という文脈です。「踏む（グループ1）」の受身形は「踏まれる（て形：踏まれて）」となるため、「まれ」を入れます。「踏む」の語幹「ま」の後に繋ぐことで「踏まれて」となります。他の選択肢：「ませ」「させ」は使役（〜させる）であり、「られ」はグループ2の受身接続用なので間違いです。"
        }
    },
    {
        id: "n4_mock2_gr_05",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "厳しい先生は、毎日学生にたくさんの作文を書（　　）ます。",
        choices: ["せ", "まれ", "させ", "られ"],
        answer: "せ",
        explanation: {
            en: "The correct choice is 'せ' (causative form indicator for Group 1 verbs). The verb '書く' (kaku - to write) conjugates to its causative form '書かせる' (kakaseru) by changing the 'u' sound to 'a' and adding 'せる' (kaka + se + masu). Sentence translation: 'The strict teacher makes the students write many essays every day.' 'させ' is the causative suffix for Group 2 or irregular verbs (e.g. 食べさせる, させる), while '書く' is Group 1. 'まれ' and 'られ' are passive indicators.",
            ja: "先生が学生に文章の執筆を強制・指示している「使役（〜に〜を書かせる）」の表現です。動詞「書く（グループ1）」の使役形は「書かせる（丁寧形：書かせます）」です。空欄の前が「書（か）」となっているため、直後に「せ」を入れて「書かせます」とします。グループ2用の「させ」や、受身用の「まれ」「られ」は誤りです。"
        }
    },
    {
        id: "n4_mock2_gr_06",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "とても珍しそうな食べ物ですね。一口食べて（　　）たいです。",
        choices: ["み", "おき", "しまっ", "おい"],
        answer: "み",
        explanation: {
            en: "The correct choice is 'み' (forming '食べてみたい' - want to try eating). The grammar pattern '[Verb Te-form] + みる' means to try doing something to see how it turns out. Combined with 'たい' (want to), it becomes '食べてみたい'. Sentence translation: 'That food looks very rare, doesn't it? I would like to try eating a bite.' 'おき' (preparation: ておく), 'しまっ' (completion/regret: てしまう), and 'おい' (not a standard auxiliary) do not fit the trial context.",
            ja: "試しにその行動をする「〜てみる」と、希望の「〜たい」が組み合わさった「〜てみたい（食べてみたい）」が入ります。「食べて」の後に「み」を補うことで「食べてみたい」となります。他の選択肢：「おき（ておく：事前準備）」「しまっ（てしまう：完了・残念）」は意味が合いません。"
        }
    },
    {
        id: "n4_mock2_gr_07",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "明日お客さんが来ますから、今日のうちに部屋を片付けて（　　）ましょう。",
        choices: ["おき", "み", "しまい", "いき"],
        answer: "おき",
        explanation: {
            en: "The correct choice is 'おき' (forming '片付けておきましょう' - let's tidy up in advance). The grammar pattern '[Verb Te-form] + おく' (te oku) indicates performing an action beforehand in preparation for a future event. Sentence translation: 'Because guests are coming tomorrow, let's tidy up the room today in advance.' 'み' (to try doing), 'しまい' (to complete/regret), and 'いき' (to go on doing) do not fit this anticipatory context.",
            ja: "明日の来客に備えて、事前準備をする文脈ですので「〜ておく（動詞て形＋おく）」が適当です。「片付けておく」の意志・提案の形として「片付けておきましょう」とするために「おき」が入ります。他の補助動詞「みる」「しまう」「いく」は準備のニュアンスを持ちません。"
        }
    },
    {
        id: "n4_mock2_gr_08",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "空が黒い雲でいっぱいになって、今にも雨が降り（　　）そうです。",
        choices: ["そう", "やす", "にし", "おわ"],
        answer: "そう",
        explanation: {
            en: "The correct choice is 'そう' (forming '降りそうです' - it looks like it will rain). The grammar pattern '[Verb Stem] + そうだ' expresses immediate conjecture about a physical state or event that is about to occur. Sentence translation: 'The sky has filled with black clouds, and it seems like it will start raining at any moment.' '今にも' (at any moment) strongly collocates with '〜そうです'. 'やす' (easy to do), 'にし' (incorrect), and 'おわ' (finish doing) do not match the immediate conjectural context.",
            ja: "今にもその状況が起こりそうな目撃情報を伝える様態の「〜そうだ（〜そうです）」が適切です。「降り（動詞のます形語幹）」に「そう」を繋いで「降りそうです」とします。「今にも（今すぐにも）」という副詞が「〜そうです」と強く呼応します。他の選択肢は文脈に適合しません。"
        }
    },
    {
        id: "n4_mock2_gr_09",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "天気予報によると、明日は午後から激しい雨が（　　）そうです。",
        choices: ["降る", "降り", "降って", "降った"],
        answer: "降る",
        explanation: {
            en: "The correct choice is '降る' (dictionary/plain form of '降る' - to rain). The hearsay grammar pattern '[Verb Plain Form] + そうだ' (I heard that...) is used to report information from a source, which is indicated here by '天気予報によると' (according to the weather forecast). Sentence translation: 'According to the weather forecast, it is said that it will rain heavily tomorrow starting from the afternoon.' '降り' (stem form) would yield '降りそうだ' (it looks like it will rain), which cannot be used for reported future forecasts. '降って' and '降った' are incorrect connections here.",
            ja: "伝聞（他人から聞いた話・ニュースの伝達）を表す「〜そうだ」の文法です。情報源を示す「天気予報によると」があるため、直前には動詞の普通形（降る）が接続します。文全体の意味は「天気予報によると、明日は午後から激しい雨が降るそうです（ということだ）」です。様態（〜しそう）の「降り（連用形）」と混同しないように注意しましょう。"
        }
    },
    {
        id: "n4_mock2_gr_10",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "私はいつもラジオを聞き（　　）勉強をしています。",
        choices: ["ながら", "てから", "たり", "ついでに"],
        answer: "ながら",
        explanation: {
            en: "The correct choice is 'ながら' (while doing). The grammar pattern '[Verb Stem] + ながら' indicates performing two actions simultaneously, with the main focus on the second action. Sentence translation: 'I always study while listening to the radio.' 'てから' (after doing) would mean doing one after the other. 'たり' (doing things like...) requires '聞いたり'. 'ついでに' (while I'm at it) is not used with a raw verb stem like '聞き'.",
            ja: "二つの動作を同時に行うことを表す「〜ながら（動詞のます形＋ながら）」が正解です。「聞き（聞くのます形）」の後に「ながら」を置いて「聞きながら勉強する」とします。他の選択肢：「てから（順番）」「たり（〜たり〜たりする）」「ついでに（機会の利用：辞書形に接続するため「聞くついでに」となる）」は接続または意味が合いません。"
        }
    },
    {
        id: "n4_mock2_gr_11",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "木村さんはさっき駅を出たので、もうすぐここに着く（　　）です。",
        choices: ["はず", "つもり", "こと", "よう"],
        answer: "はず",
        explanation: {
            en: "The correct choice is 'はず' (forming 'はずです' - should be / expected to). The grammar pattern '[Verb Plain Form] + はずだ' expresses a strong logical conviction based on reliable evidence ('さっき駅を出た' - he left the station a moment ago). Sentence translation: 'Since Mr. Kimura left the station a moment ago, he should arrive here very soon.' 'つもり' (intention), 'こと' (matter), and 'よう' (looks like) do not convey this logical certainty.",
            ja: "確実な根拠（さっき駅を出た）に基づいて、「当然〜になるに違いない」と確信する客観的な推量を表す「〜はずだ（〜はずです）」が正解です。文全体の意味は「木村さんはさっき駅を出たのだから、もうすぐここに着くはずです」となります。他の選択肢：「つもり（個人の意志）」「こと（事実・経験）」「よう（五感による推量）」は、論理的な確信を表すこの文脈には不適当です。"
        }
    },
    {
        id: "n4_mock2_gr_12",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "風邪をひかない（　　）に、暖かくして寝てください。",
        choices: ["ように", "ために", "ことに", "ものに"],
        answer: "ように",
        explanation: {
            en: "The correct choice is 'ように' (in order that / so that). The grammar pattern 'ように' is used to express a purpose or goal when preceded by a potential verb, non-controllable verb, or negative verb ('ひかない' - not catch). Sentence translation: 'Please keep warm and sleep so that you don't catch a cold.' 'ために' (in order to) is used exclusively with active, controllable verbs (e.g. '買うために'). 'ことに' and 'ものに' are not used for expressing purpose.",
            ja: "目的（ある状態の実現や、望まない状態の回避）を表す「〜ように」が正解です。前接する「風邪をひかない」は無意志の否定形であるため、「ために」ではなく「ように」を接続します。意志をコントロールできる辞書形（〜するために）のケースとしっかり区別しましょう。他の選択肢「ことに」「ものに」は目的を表す接続がありません。"
        }
    },
    {
        id: "n4_mock2_gr_13",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "友達から借りた大切な本を、雨で濡らし（　　）ました。",
        choices: ["てしまい", "ておき", "てみ", "てくれ"],
        answer: "てしまい",
        explanation: {
            en: "The correct choice is 'てしまい' (forming '濡らしてしまいました' - ended up wetting). The grammar pattern '[Verb Te-form] + しまう' indicates the complete completion of an action, but in many contexts, it expresses regret, embarrassment, or an accidental negative outcome. Sentence translation: 'I ended up getting the precious book I borrowed from my friend wet in the rain (to my regret).' The other auxiliary forms ('ておき' - in advance, 'てみ' - try doing, 'てくれ' - do a favor) are contextually inappropriate.",
            ja: "不注意による過失や残念な結果に対する話し手の「後悔・遺憾」の気持ちを表す「〜てしまう（〜てしまいました）」が適しています。「濡らし（濡らす）」のて形「濡らして」＋「しまいました」の接続です。他の補助動詞「ておく（準備）」「てみる（試行）」「てくれる（恩恵）」は、借りた本を雨で濡らしたという好ましくない結果に対して適当ではありません。"
        }
    },
    {
        id: "n4_mock2_gr_14",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "そのパソコン、安く（　　）たら、買いたいです。",
        choices: ["あっ", "かっ", "しっ", "なっ"],
        answer: "なっ",
        explanation: {
            en: "The correct choice is 'なっ' (forming '安くなったら' - if it becomes cheap). The conditional '〜たら' form of I-adjectives is created by changing the final 'い' to 'かったら'. Thus, '安い' becomes '安かったら' (yasu + kat + tara). Since the prompt is '安く（　）たら', it must be '安くなったら' (if it becomes cheap) using the verb 'なる' (to become) in its conditional form 'なったら'. Therefore, 'なっ' is the correct drop-in for '安く（なっ）たら'!",
            ja: "文脈は「安く（なったら）買いたいです（条件の変化による仮定）」となります。い形容詞「安い」の連用形「安く」に動詞「なる（なったら）」を繋げることで「安くなったら」となり、「安くなる（価格が下落する）ならば」という仮定条件を形成します。い形容詞を直接条件にする場合は「安かったら」となりますが、本文は「安く」とあるため「なったら（なっ）」が正解です。"
        }
    },
    {
        id: "n4_mock2_gr_15",
        examSection: "GRAMMAR_READING",
        type: "grammar",
        taskLabel: "文法形式",
        question: "どれだけ難しく（　　）、最後まであきらめずに頑張ります。",
        choices: ["ても", "たら", "ば", "と"],
        answer: "ても",
        explanation: {
            en: "The correct choice is 'ても' (forming '難しくても' - even if it is difficult). The concessive conditional pattern '〜ても' (even if / no matter how...) is used to show that a condition does not change the outcome. Paired with 'どれだけ' (no matter how much / how), '難しくても' is correct. Sentence translation: 'No matter how difficult it is, I will do my best without giving up until the end.' 'たら' (if), 'ば' (if), and 'と' (when/if) are standard conditional forms that do not fit the concessive 'no matter how' structure.",
            ja: "逆説の仮定条件（たとえ〜であっても）を表す「〜ても（形容詞の連用形く＋ても）」が正解です。文頭の「どれだけ（どんなに）」という程度を強調する副詞と呼応して、「どれだけ難しくても」という強い覚悟を示します。他の選択肢：「たら」「ば」「と」はいずれも順説の条件文（もし〜なら）を形成するため、この逆説の文脈には適合しません。"
        }
    },
    // ==========================================
    // 問題2: 文の組み立て (Sentence Assembly) — 5問
    // 「＿＿に何を入れますか」
    // ==========================================
    {
        id: "n4_mock2_gr_16",
        examSection: "GRAMMAR_READING",
        type: "syntax",
        taskLabel: "文の組み立て",
        display: "私は ＿＿　＿＿　★　＿＿ もらいました。",
        question: "私は ___ ___ _★_ ___ もらいました。",
        choices: ["先生に", "本を", "貸して", "英語の"],
        answers: ["先生に", "英語の", "本を", "貸して"],
        answer: "本を",
        correctOrder: [0, 3, 1, 2],
        explanation: {
            en: "The correct sentence order is: '私は 先生に(0) 英語の(3) 本を(1) 貸して(2) もらいました。' (I had the teacher lend me an English book). Grammatical breakdown: The structure '[Beneficiary] は [Giver] に [Verb Te-form] もらう' means to receive the favor of someone doing an action. Here, '先生に' is the giver. '英語の' modifies '本を' (direct object), and '貸して' (te-form of '貸す' - to lend) connects to 'もらいました'. The third position (★) is filled by '本を' (Choice '本を').",
            ja: "正しい並び順は「私は 【先生に(0)】 【英語の(3)】 【★ 本を(1)】 【貸して(2)】 もらいました」となります。「〜に〜を貸してもらう」という授受表現の構文に基づきます。修飾語の「英語の」が「本を」の直前に配置されます。★（3番目の空欄）に入るのは「本を」です。"
        }
    },
    {
        id: "n4_mock2_gr_17",
        examSection: "GRAMMAR_READING",
        type: "syntax",
        taskLabel: "文の組み立て",
        display: "あそこは ＿＿　＿＿　★　＿＿ 店です。",
        question: "あそこは ___ ___ _★_ ___ 店です。",
        choices: ["とても", "おいしい", "有名な", "ケーキが"],
        answers: ["とても", "有名な", "ケーキが", "おいしい"],
        answer: "ケーキが",
        correctOrder: [0, 2, 3, 1],
        explanation: {
            en: "The correct sentence order is: 'あそこは とても(0) 有名な(2) ケーキが(3) おいしい(1) 店です。' (That is a very famous shop where the cakes are delicious). Grammatical breakdown: 'とても有名な' (very famous) modifies '店' (shop), but let's look at the connection: 'とても有名な' directly modifies '店' or is part of a larger noun phrase. Let's arrange: 'あそこは [とても 有名な] [ケーキが おいしい] 店です' (That is a [very famous] shop [where cakes are delicious]). The word 'おいしい' modifies '店'. 'ケーキが' is the subject inside the relative clause modifying '店'. Thus, the order is [とても] [有名な] [ケーキが] [おいしい] 店です. The third position (★) is filled by 'ケーキが'.",
            ja: "正しい並び順は「あそこは 【とても(0)】 【有名な(2)】 【★ ケーキが(3)】 【おいしい(1)】 店です」となります。「とても有名な」という修飾語と、「ケーキがおいしい」という名詞修飾節（連体修飾節）が「店」に繋がります。★に入るのは「ケーキが」です。"
        }
    },
    {
        id: "n4_mock2_gr_18",
        examSection: "GRAMMAR_READING",
        type: "syntax",
        taskLabel: "文の組み立て",
        display: "日本に ＿＿　＿＿　★　＿＿ と思います。",
        question: "日本に ___ ___ _★_ ___ と思います。",
        choices: ["勉強したい", "日本語を", "いる", "間に"],
        answers: ["いる", "間に", "日本語を", "勉強したい"],
        answer: "日本語を",
        correctOrder: [2, 3, 1, 0],
        explanation: {
            en: "The correct sentence order is: '日本に いる(2) 間に(3) 日本語を(1) 勉強したい(0) と思います。' (I think I want to study Japanese while I am in Japan). Grammatical breakdown: '[Verb Dictionary Form] + 間に' means 'while doing / during the time when...'. So 'いる間に' (while being) fits. Then '日本語を勉強したい' (want to study Japanese) is the main intent, which connects to the belief '〜と思います'. The third position (★) is filled by '日本語を' (Choice '日本語を').",
            ja: "正しい並び順は「日本に 【いる(2)】 【間に(3)】 【★ 日本語を(1)】 【勉強したい(0)】 と思います」となります。「日本にいる（状態）」＋「間に（期間の限定）」＋「日本語を勉強したい（意志）」の構成です。★に入るのは「日本語を」です。"
        }
    },
    {
        id: "n4_mock2_gr_19",
        examSection: "GRAMMAR_READING",
        type: "syntax",
        taskLabel: "文の組み立て",
        display: "もし ＿＿　＿＿　★　＿＿ 出かけます。",
        question: "もし ___ ___ _★_ ___ 出かけます。",
        choices: ["雨が", "なければ", "降って", "いな"],
        answers: ["雨が", "降って", "いな", "なければ"],
        answer: "いな",
        correctOrder: [0, 2, 3, 1],
        explanation: {
            en: "The correct sentence order is: 'もし 雨が(0) 降って(2) いな(3) ければ(1) 出かけます。' (If it is not raining, I will go out). Grammatical breakdown: 'もし' (if) anticipates a conditional clause. '雨が降っている' (it is raining) is negated to '雨が降っていない' (it is not raining). The conditional '〜たら' or '〜ば' form of 'いない' is 'いなければ'. Splitting this gives: '雨が' + '降って' + 'いな' + 'ければ'. The third position (★) is filled by 'いな' (Choice 'いな').",
            ja: "正しい並び順は「もし 【雨が(0)】 【降って(2)】 【★ いな(3)】 【ければ(1)】 出かけます」となります。「雨が降っている」の否定形「降っていない」を仮定形（〜ば）にすることで「降っていなければ」となります。★に入るのは「いな」です。"
        }
    },
    {
        id: "n4_mock2_gr_20",
        examSection: "GRAMMAR_READING",
        type: "syntax",
        taskLabel: "文の組み立て",
        display: "この川は ＿＿　＿＿　★　＿＿ 危険です。",
        question: "この川は ___ ___ _★_ ___ 危険です。",
        choices: ["泳ぐ", "深い", "ので", "のは"],
        answers: ["深い", "ので", "泳ぐ", "のは"],
        answer: "泳ぐ",
        correctOrder: [1, 2, 0, 3],
        explanation: {
            en: "The correct sentence order is: 'この川は 深い(1) ので(2) 泳ぐ(0) のは(3) 危険です。' (Because this river is deep, swimming in it is dangerous). Grammatical breakdown: '[Adjective/Verb Plain Form] + ので' indicates a cause or reason (because it is deep). '泳ぐのは' (swimming [as a topic/subject]) is the nominalized phrase ('泳ぐ' + noun-maker 'の' + topic marker 'は') which is described as '危険です' (dangerous). The third position (★) is filled by '泳ぐ' (Choice '泳ぐ').",
            ja: "正しい並び順は「この川は 【深い(1)】 【ので(2)】 【★ 泳ぐ(0)】 【のは(3)】 危険です」となります。原因「深いので」が先にあり、主語句「泳ぐのは」が危険という結論に繋がります。★に入るのは「泳ぐ」です。"
        }
    },
    // ==========================================
    // 問題3: 文章の文法 (Grammar in Passage) — 5問
    // ==========================================
    {
        id: "n4_mock2_gr_21",
        examSection: "GRAMMAR_READING",
        type: "grammar_passage",
        taskLabel: "文章の文法",
        passage: "日本語のスピーチ大会\n\n先週の日曜日、私は日本語のスピーチ大会に出場しました。留学生が10人集まって、それぞれの夢や日本での生活についてスピーチをしました。\n\n私はとても緊張（　1　）が、一生懸命に練習したことを思い出して、大きな声で話しました。私の順番のとき、客席にいたクラスメイトたちがたくさん手を振って応援（　2　）くれました。そのおかげで、途中で諦めないで最後までスピーチをすることが（　3　）。\n\n賞をもらうことはできませんでしたが、大会の後は、みんなで近くのレストランへおいしい料理を（　4　）に行きました。クラスメイトとたくさん話して、本当に楽しかったです。この大会に参加したことは、私にとって素晴らしい（　5　）になったと思います。また来年もぜひ挑戦したいです。",
        question: "（1）に入る最もよいものを、1・2・3・4から一つえらびなさい。",
        choices: ["しました", "し始めました", "しすぎました", "しそうでした"],
        answer: "しました",
        explanation: {
            en: "The correct choice is 'しました' (past polite form of 'する' - to do). The passage context states: '私はとても緊張（しました）が...' (I was very nervous, but...). '緊張する' (kinjō suru) means to get nervous, and its past form '緊張しました' fits the description of a completed past event. 'し始めました' (started to get nervous), 'しすぎました' (got too nervous - which would make it hard to speak well at all, contradicting the positive effort), and 'しそうでした' (looked like getting nervous) are grammatically possible but less natural than the simple state declaration.",
            ja: "過去の出来事を記述しており、「緊張した（緊張しました）」という事実を述べる文脈であるため、単純過去形の「しました」が正解です。他の選択肢：「し始めました（開始の強調）」「しすぎました（度を超したことになり、その後の立派なスピーチと矛盾する）」「しそうでした（緊張しそうだったが実際はしなかったという響きになり不適切）」"
        }
    },
    {
        id: "n4_mock2_gr_22",
        examSection: "GRAMMAR_READING",
        type: "grammar_passage",
        taskLabel: "文章の文法",
        passage: "日本語のスピーチ大会\n\n先週の日曜日、私は日本語のスピーチ大会に出場しました。留学生が10人集まって、それぞれの夢や日本での生活についてスピーチをしました。\n\n私はとても緊張（　1　）が、一生懸命に練習したことを思い出して、大きな声で話しました。私の順番のとき、客席にいたクラスメイトたちがたくさん手を振って応援（　2　）くれました。そのおかげで、途中で諦めないで最後までスピーチをすることが（　3　）。\n\n賞をもらうことはできませんでしたが、大会の後は、みんなで近くのレストランへおいしい料理を（　4　）に行きました。クラスメイトとたくさん話して、本当に楽しかったです。この大会に参加したことは、私にとって素晴らしい（　5　）になったと思います。また来年もぜひ挑戦したいです。",
        question: "（2）に入る最もよいものを、1・2・3・4から一つえらびなさい。",
        choices: ["して", "させて", "されて", "しなくて"],
        answer: "して",
        explanation: {
            en: "The correct choice is 'して' (te-form of 'する' - to do). Paired with the auxiliary verb 'くれました' (did the favor of), 'してくれました' means they did the favor of supporting/cheering. Sentence context: '...classmates waved their hands and supported me.' 'させて' (causative), 'されて' (passive), and 'しなくて' (negative te-form) do not match the benefactive '〜てくれる' structure.",
            ja: "クラスメイトが「（私のために）応援してくれた」という恩恵表現「動詞て形＋くれる（〜てくれました）」の接続です。「応援する」のて形は「応援して」ですので、「して」が正解です。使役の「させて」、受身の「されて」、否定の「しなくて」は恩恵の文脈に合いません。"
        }
    },
    {
        id: "n4_mock2_gr_23",
        examSection: "GRAMMAR_READING",
        type: "grammar_passage",
        taskLabel: "文章の文法",
        passage: "日本語のスピーチ大会\n\n先週の日曜日、私は日本語のスピーチ大会に出場しました。留学生が10人集まって、それぞれの夢や日本での生活についてスピーチをしました。\n\n私はとても緊張（　1　）が、一生懸命に練習したことを思い出して、大きな声で話しました。私の順番のとき、客席にいたクラスメイトたちがたくさん手を振って応援（　2　）くれました。そのおかげで、途中で諦めないで最後までスピーチをすることが（　3　）。\n\n賞をもらうことはできませんでしたが、大会の後は、みんなで近くのレストランへおいしい料理を（　4　）に行きました。クラスメイトとたくさん話して、本当に楽しかったです。この大会に参加したことは、私にとって素晴らしい（　5　）になったと思います。また来年もぜひ挑戦したいです。",
        question: "（3）に入る最もよいものを、1・2・3・4から一つえらびなさい。",
        choices: ["できました", "ありました", "見せました", "終わりました"],
        answer: "できました",
        explanation: {
            en: "The correct choice is 'できました' (past polite form of 'できる' - to be able to). The grammar pattern '[Verb Dictionary Form] + ことができる' indicates ability or possibility. Sentence context: 'Thanks to that, I was able to do my speech until the end without giving up halfway.' The other choices ('ありました', '見せました', '終わりました') are not grammatically compatible with the nominalized potential construction '〜することができる'.",
            ja: "可能表現「〜ことができる（〜ことができました）」を作るための「できました」が正解です。「スピーチを最後までやり遂げることができた」という話者の能力・達成を記述しています。他の「ありました」「見せました」「終わりました」は「〜ことができる」の構文を形成しません。"
        }
    },
    {
        id: "n4_mock2_gr_24",
        examSection: "GRAMMAR_READING",
        type: "grammar_passage",
        taskLabel: "文章の文法",
        passage: "日本語のスピーチ大会\n\n先週の日曜日、私は日本語のスピーチ大会に出場しました。留学生が10人集まって、それぞれの夢や日本での生活についてスピーチをしました。\n\n私はとても緊張（　1　）が、一生懸命に練習したことを思い出して、大きな声で話しました。私の順番のとき、客席にいたクラスメイトたちがたくさん手を振って応援（　2　）くれました。そのおかげで、途中で諦めないで最後までスピーチをすることが（　3　）。\n\n賞をもらうことはできませんでしたが、大会の後は、みんなで近くのレストランへおいしい料理を（　4　）に行きました。クラスメイトとたくさん話して、本当に楽しかったです。この大会に参加したことは、私にとって素晴らしい（　5　）になったと思います。また来年もぜひ挑戦したいです。",
        question: "（4）に入る最もよいものを、1・2・3・4から一つえらびなさい。",
        choices: ["食べ", "食べて", "食べる", "食べよう"],
        answer: "食べ",
        explanation: {
            en: "The correct choice is '食べ' (stem form of '食べる' - to eat). The grammar pattern '[Verb Stem] + に行く/来る' expresses purpose of movement (go/come in order to do X). Sentence context: '...we went to a nearby restaurant in order to eat delicious food.' Therefore, '食べに行きました' is correct. The other choices ('食べて', '食べる', '食べよう') do not connect with the motion purpose particle 'に'.",
            ja: "移動の目的（〜するために行く）を表す「〜に行く（動詞のます形語幹＋に＋行く）」の文法です。「食べる」のます形は「食べます」であり、その語幹「食べ」に「に」を接続させて「食べに行きました」とします。他の選択肢「食べて（て形）」「食べる（辞書形）」「食べよう（意向形）」は目的の「に」に直接接続しません。"
        }
    },
    {
        id: "n4_mock2_gr_25",
        examSection: "GRAMMAR_READING",
        type: "grammar_passage",
        taskLabel: "文章の文法",
        passage: "日本語のスピーチ大会\n\n先週の日曜日、私は日本語のスピーチ大会に出場しました。留学生が10人集まって、それぞれの夢や日本での生活についてスピーチをしました。\n\n私はとても緊張（　1　）が、一生懸命に練習したことを思い出して、大きな声で話しました。私の順番のとき、客席にいたクラスメイトたちがたくさん手を振って応援（　2　）くれました。そのおかげで、途中で諦めないで最後までスピーチをすることが（　3　）。\n\n賞をもらうことはできませんでしたが、大会の後は、みんなで近くのレストランへおいしい料理を（　4　）に行きました。クラスメイトとたくさん話して、本当に楽しかったです。この大会に参加したことは、私にとって素晴らしい（　5　）になったと思います。また来年もぜひ挑戦したいです。",
        question: "（5）に入る最もよいものを、1・2・3・4から一つえらびなさい。",
        choices: ["けいけん", "じゅんび", "こうつう", "しゅくだい"],
        answer: "けいけん",
        explanation: {
            en: "The correct choice is 'けいけん' (経験 - experience). Sentence context: 'I think participating in this contest became a wonderful experience for me.' 'けいけん' perfectly describes an enriching life event. 'じゅんび' means preparation. 'こうつう' means traffic. 'しゅくだい' means homework.",
            ja: "体験を通じて得られた有意義な無形資産を表す「けいけん（経験）」が正解です。「スピーチ大会への出場が素晴らしい経験になった」と述べています。他の選択肢：「じゅんび（準備）」「こうつう（交通）」「しゅくだい（宿題）」は、成長や思い出として心に残ったものを指す語彙として文脈に適合しません。"
        }
    },
    // ==========================================
    // 問題4: 内容理解・短文 (Short Passages) — 4問
    // ==========================================
    {
        id: "n4_mock2_gr_26",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（短文）",
        passage: "田中さんへ\n今日の午後3時からのミーティングですが、山田先生のご都合が悪くなったため、明日の午前10時に変更になりました。場所は同じ第2会議室です。資料は今日の夕方までに私の机の上に置いておいてください。よろしくお願いします。\n佐藤より",
        question: "佐藤さんは田中さんに、何を一番早くしてほしいと言っていますか。",
        choices: [
            "今日の午後3時に第2会議室に行くこと。",
            "明日の午前10時に佐藤さんの机に行くこと。",
            "ミーティングの資料を今日の夕方までに置くこと。",
            "山田先生にミーティングの変更を連絡すること。"
        ],
        answer: "ミーティングの資料を今日の夕方までに置くこと。",
        explanation: {
            en: "The correct choice is Option 3: 'Placing the meeting materials by this evening.' The text states: 'ミーティングですが、明日の午前10時に変更になりました' (The meeting has been changed to tomorrow at 10 AM). Therefore, going to the meeting room today (Option 1) is no longer required. The prompt then asks what to do first/earliest. The written instruction is: '資料は今日の夕方までに私の机の上に置いておいてください' (As for the materials, please place them on my desk by this evening). This is the only active task given to Tanaka with a deadline ('今日の夕方まで' - by this evening), which is earlier than the meeting tomorrow. Thus, Option 3 is correct.",
            ja: "佐藤さんの連絡内容を確認します。本来本日午後3時だった会議は「明日午前10時」に変更されました。そのため、今日やるべきアクションは「資料を今日の夕方までに私の机の上に置いておくこと」です。これが唯一の依頼事項であり、期限が「今日の夕方まで」と最先になっています。よって、選択肢3が正解です。"
        }
    },
    {
        id: "n4_mock2_gr_27",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（短文）",
        passage: "このアパートでは、ごみを出す曜日が決まっています。「もえるごみ」は毎週火曜日と金曜日の午前8時までに出してください。「もえないごみ」は第2・第4水曜日だけ出すことができます。それ以外の曜日にごみを出すと、近所の人に迷惑になりますので、絶対にやめてください。",
        question: "このアパートで、「もえないごみ」はいつ出すことができますか。",
        choices: [
            "毎週火曜日と金曜日の午前8時まで。",
            "毎週水曜日の午前8時まで。",
            "毎月第2と第4の水曜日。",
            "毎日いつでも出すことができます。"
        ],
        answer: "毎月第2と第4の水曜日。",
        explanation: {
            en: "The correct choice is Option 3: 'The 2nd and 4th Wednesday of every month.' The text states: '「もえないごみ」は第2・第4水曜日だけ出すことができます' (Non-burnable trash can only be discarded on the 2nd and 4th Wednesdays). This matches Option 3. Option 1 describes the rule for burnable trash ('もえるごみ').",
            ja: "本文に「『もえないごみ』は第2・第4水曜日だけ出すことができます」と書かれています。このため、「毎月第2と第4の水曜日（選択肢3）」が正しいゴミ出しの日になります。毎週水曜日（選択肢2）や火金（選択肢1：これはもえるゴミのルール）は誤りです。"
        }
    },
    {
        id: "n4_mock2_gr_28",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（短文）",
        passage: "「さくら図書館」では、初めて本を借りるとき、利用カードを作る必要があります。カードの作成には、名前と今の住所が証明できるもの（健康保険証や在留カードなど）が必要です。また、カードの有効期限は3年間ですので、期限が切れたら新しく更新手続きをしてください。",
        question: "さくら図書館で新しくカードを作りたいとき、何を持っていく必要がありますか。",
        choices: [
            "健康保険証か在留カードなど、名前と住所がわかるもの。",
            "古い利用カードと新しい写真1枚。",
            "お金（手数料）と印鑑（はんこ）。",
            "何も持っていかなくても、その場で作ることができます。"
        ],
        answer: "健康保険証か在留カードなど、名前と住所がわかるもの。",
        explanation: {
            en: "The correct choice is Option 1: 'Something that proves your name and address, such as a health insurance card or residence card.' The text states: 'カードの作成には、名前と今の住所が証明できるもの（健康保険証や在留カードなど）が必要です' (To make the card, something that proves your name and current address, such as a health insurance card or residence card, is required). This matches Option 1 exactly.",
            ja: "本文の第2文に「カードの作成には、名前と今の住所が証明できるもの（健康保険証や在留カードなど）が必要です」と明確に記載されています。したがって、選択肢1が正解です。写真やはんこ、手数料などの記述はありません。"
        }
    },
    {
        id: "n4_mock2_gr_29",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（短文）",
        passage: "私は、先週の誕生日に新しいデジタルカメラを買いました。スマートフォンのカメラも便利ですが、新しいカメラで撮った写真はとてもきれいで、まるでプロが撮ったようです。今週末は、このカメラを持って近くの公園へ満開の桜を撮りに行くつもりです。",
        question: "この人が今週末にしようと思っていることは何ですか。",
        choices: [
            "新しいデジタルカメラを買うこと。",
            "スマートフォンで桜の写真を撮ること。",
            "新しいデジタルカメラを持って公園へ桜を撮りに行くこと。",
            "プロのカメラマンに写真を習いに行くこと。"
        ],
        answer: "新しいデジタルカメラを持って公園へ桜を撮りに行くこと。",
        explanation: {
            en: "The correct choice is Option 3: 'Going to the park with the new digital camera to photograph cherry blossoms.' The text states: '今週末は、このカメラを持って近くの公園へ満開の桜を撮りに行くつもりです' (This weekend, I plan to take this camera and go to a nearby park to take photos of the cherry blossoms in full bloom). Option 1 is wrong because the camera was already bought last week ('先週の誕生日に新しいデジタルカメラを買いました'). Option 2 is wrong because they plan to use the new camera ('このカメラを持って'), not a smartphone.",
            ja: "最終文に「今週末は、このカメラ（＝先週買ったデジタルカメラ）を持って近くの公園へ満開の桜を撮りに行くつもりです」と著者の予定が書かれています。これに合致するのは選択肢3です。カメラの購入（選択肢1）はすでに先週終わっています。スマートフォンの使用（選択肢2）は、新しいカメラとの比較対象であり今週末の予定ではありません。"
        }
    },
    // ==========================================
    // 問題5: 内容理解・中文 (Medium Passages) — 4問
    // ==========================================
    {
        id: "n4_mock2_gr_30",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（中文）",
        passage: "私は、先週の土曜日に地域のボランティア活動に初めて参加しました。活動の内容は、近くの「ひまわり公園」のごみ拾いと草むしりです。朝の9時から11時までの2時間、近所の人たち約20人と一緒に汗を流しました。\n\n最初は、知らない人ばかりで少し緊張しましたが、一緒にごみを拾っているうちに、「最近暖かくなりましたね」とか「どこから来たんですか」といった簡単な会話が始まり、だんだん楽しくなってきました。活動が終わった後は、みんなで冷たいお茶を飲みながら、地域の歴史についてお年寄りから面白いお話を聞きました。\n\n今まで、私は近所の人と挨拶をする機会がほとんどありませんでしたが、この活動のおかげで、たくさんの人と知り合うことができました。街もきれいになって、心もすっきりしました。これからも毎月参加しようと思っています。",
        question: "この人がボランティア活動に参加して、最もよかったと思っていることは何ですか。",
        choices: [
            "朝の9時から11時までたくさん体を動かして健康になったこと。",
            "「ひまわり公園」のごみを拾って、お金をたくさんもらったこと。",
            "ボランティアを通じて、近所の人たちと知り合いになれたこと。",
            "お年寄りから地域の歴史について講義をみっちり受けたこと。"
        ],
        answer: "ボランティアを通じて、近所の人たちと知り合いになれたこと。",
        explanation: {
            en: "The correct choice is Option 3: 'Getting to know many neighbors through the volunteering activity.' In the final paragraph, the author writes: '今まで、私は近所の人と挨拶をする機会がほとんどありませんでしたが、この活動のおかげで、たくさんの人と知り合うことができました' (Until now, I rarely had opportunities to greet neighbors, but thanks to this activity, I was able to get to know many people). This is presented as the primary positive outcome. Option 2 is incorrect because volunteering is unpaid ('お金をもらった' is wrong). Option 4 exaggerates the casual conversation over tea as a strict lecture.",
            ja: "最終段落の「今まで、私は近所の人と挨拶をする機会がほとんどありませんでしたが、この活動のおかげで、たくさんの人と知り合うことができました」という記述から、人との繋がりが得られたことが最大のメリットとして描かれています。したがって、選択肢3が正解です。ボランティア活動は無償のためお金（選択肢2）はもらっていません。歴史の話は冷たいお茶を飲みながら「面白いお話を聞いた」のであり、講義（選択肢4）ではありません。"
        }
    },
    {
        id: "n4_mock2_gr_31",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（中文）",
        passage: "私は、先週の土曜日に地域のボランティア活動に初めて参加しました。活動の内容は、近くの「ひまわり公園」のごみ拾いと草むしりです。朝の9時から11時までの2時間、近所の人たち約20人と一緒に汗を流しました。\n\n最初は、知らない人ばかりで少し緊張しましたが、一緒にごみを拾っているうちに、「最近暖かくなりましたね」とか「どこから来たんですか」といった簡単な会話が始まり、だんだん楽しくなってきました。活動が終わった後は、みんなで冷たいお茶を飲みながら、地域の歴史についてお年寄りから面白いお話を聞きました。\n\n今まで、私は近所の人と挨拶をする機会がほとんどありませんでしたが、この活動のおかげで、たくさんの人と知り合うことができました。街もきれいになって、心もすっきりしました。これからも毎月参加しようと思っています。",
        question: "このボランティア活動の様子について、本文と合っているものはどれですか。",
        choices: [
            "活動の最初から、全員がとても仲良く大声で話していました。",
            "最初は緊張しましたが、一緒に作業するうちに会話が生まれて楽しくなりました。",
            "作業の途中で雨が降ってきたので、ごみ拾いは中止になりました。",
            "この活動は年に1回だけ行われる、珍しいイベントです。"
        ],
        answer: "最初は緊張しましたが、一緒に作業するうちに会話が生まれて楽しくなりました。",
        explanation: {
            en: "The correct choice is Option 2: 'Although they were nervous at first, as they worked together, conversations started and it became fun.' The second paragraph states: '最初は、知らない人ばかりで少し緊張しましたが、一緒にごみを拾っているうちに...簡単な会話が始まり、だんだん楽しくなってきました' (At first, I was a bit nervous with only strangers, but while we were picking up trash together, simple conversations started and it gradually became fun). This matches Option 2 perfectly. Option 3 is wrong because there is no mention of rain. Option 4 is wrong because the author says 'これからも毎月参加しようと思っています' (I plan to participate every month from now on), implying it's a monthly event.",
            ja: "第2段落冒頭の「最初は、知らない人ばかりで少し緊張しましたが、一緒にごみを拾っているうちに…簡単な会話が始まり、だんだん楽しくなってきました」という心の変化の描写と完全に合致する選択肢2が正解です。雨による中止（選択肢3）の記述はありません。著者が「これからも毎月参加しよう」と決意しているため、年1回（選択肢4）というのも誤りです。"
        }
    },
    {
        id: "n4_mock2_gr_32",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（中文）",
        passage: "高校生の私は、最近料理を習い始めました。先生は、私の祖母です。祖母は昔、小さな食堂を開いていたので、料理がとても上手です。私は子供の頃から祖母の作る卵焼きが大好きで、いつか自分で同じものを作れるようになりたいと思っていました。\n\n毎週日曜日の午後、私は祖母の家へ行って、台所でマンツーマンのレッスンを受けています。最初は、包丁の持ち方や野菜の切り方といった基本から始まりました。祖母は「焦らなくていいよ。怪我をしないのが一番大切だからね」と笑顔で教えてくれます。先週、ついに念願の卵焼きに挑戦しました。形は少し崩れてしまいましたが、味は祖母の作ったものにとても近くて、本当に感動しました。\n\n今度の週末は、いつも働いてくれている両親のために、私が卵焼きと簡単な夕ご飯を作ってあげようと計画しています。喜んでくれると嬉しいです。",
        question: "この人が料理を習い始めたきっかけ（理由）は何ですか。",
        choices: [
            "将来、自分で小さな食堂を開く夢があるから。",
            "祖母のようなプロの料理人になり、学校を辞めるため。",
            "子供の頃から大好きだった祖母の卵焼きを、自分で作れるようになりたかったから。",
            "両親に「料理が下手だから習いなさい」と言われたから。"
        ],
        answer: "子供の頃から大好きだった祖母の卵焼きを、自分で作れるようになりたかったから。",
        explanation: {
            en: "The correct choice is Option 3: 'Because they wanted to be able to make the grandmother's rolled omelet, which they loved since childhood, by themselves.' The first paragraph states: '私は子供の頃から祖母の作る卵焼きが大好きで、いつか自分で同じものを作れるようなりたいと思っていました' (I loved the tamagoyaki my grandmother made since I was a child, and wanted to be able to make the same thing myself someday). This matches Option 3 exactly. Option 1 is wrong because it was the grandmother who ran a diner, not the author's declared career path. Option 4 is not mentioned in the text.",
            ja: "第1段落後半の「私は子供の頃から祖母の作る卵焼きが大好きで、いつか自分で同じものを作れるようになりたいと思っていました」という記述から、習い始めた目的が「祖母の卵焼きの習得」であることがわかります。したがって、選択肢3が正解です。食堂経営（選択肢1）は祖母の過去の経歴であり本人の夢ではありません。両親に言われて（選択肢4）という動機も書かれていません。"
        }
    },
    {
        id: "n4_mock2_gr_33",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "内容理解（中文）",
        passage: "高校生の私は、最近料理を習い始めました。先生は、私の祖母です。祖母は昔、小さな食堂を開いていたので、料理がとても上手です。私は子供の頃から祖母の作る卵焼きが大好きで、いつか自分で同じものを作れるようになりたいと思っていました。\n\n毎週日曜日の午後、私は祖母の家へ行って、台所でマンツーマンのレッスンを受けています。最初は、包丁の持ち方や野菜の切り方といった基本から始まりました。祖母は「焦らなくていいよ。怪我をしないのが一番大切だからね」と笑顔で教えてくれます。先週、ついに念願の卵焼きに挑戦しました。形は少し崩れてしまいましたが、味は祖母の作ったものにとても近くて、本当に感動しました。\n\n今度の週末は、いつも働いてくれている両親のために、私が卵焼きと簡単な夕ご飯を作ってあげようと計画しています。喜んでくれると嬉しいです。",
        question: "この人は、今度の週末に何をすることを計画していますか。",
        choices: [
            "祖母の家へ行って、新しいデザートの作り方を習うこと。",
            "両親のために、卵焼きと簡単な夕ご飯を作ること。",
            "友達を呼んで、家で卵焼きのパーティーを開くこと。",
            "祖母が昔やっていた食堂へ食事に行くこと。"
        ],
        answer: "両親のために、卵焼きと簡単な夕ご飯を作ること。",
        explanation: {
            en: "The correct choice is Option 2: 'Making rolled omelets and a simple dinner for their parents.' The final paragraph states: '今度の週末は、いつも働いてくれている両親のために、私が卵焼きと簡単な夕ご飯を作ってあげようと計画しています' (This coming weekend, I am planning to make rolled omelets and a simple dinner for my parents, who are always working). This matches Option 2 exactly.",
            ja: "最終段落の「今度の週末は、いつも働いてくれている両親のために、私が卵焼きと簡単な夕ご飯を作ってあげようと計画しています」という記述の通り、選択肢2の「両親のために卵焼きと簡単な夕飯を作ること」が正解になります。その他の選択肢（祖母からデザートを習う、友達とパーティー、食堂に行く）は週末の予定ではありません。"
        }
    },
    // ==========================================
    // 問題6: 情報検索 (Information Retrieval) — 2問
    // ==========================================
    {
        id: "n4_mock2_gr_34",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "情報検索",
        passage: "「ひまわり日本語教室」のご案内\n\n外国人のための、安くて楽しい日本語教室です。自分のレベルに合ったクラスを選んでください。\n\n■期間: 9月1日 ～ 12月20日\n■クラスと時間:\n・Aクラス（初めての人）: 毎週土曜日 午前10時 ～ 12時\n・Bクラス（簡単な会話ができる人）: 毎週日曜日 午前10時 ～ 12時\n・Cクラス（仕事で日本語を使う人）: 毎週日曜日 午後2時 ～ 4時\n\n■料金（4ヶ月分）:\n・大人（高校生以上）: 4,000円\n・子ども（中学生以下）: 2,000円\n\n■注意:\n・申し込みは、8月25日までに事務室に申込書とお金を持ってきてください。\n・一度払ったお金は返すことができません。",
        question: "簡単な日本語の日常会話ができる高校生の留学生が、日曜日の午前中に授業を受けたいです。どのクラスになりますか。また、料金はいくらですか。",
        choices: [
            "Aクラスで、料金は4,000円です。",
            "Bクラスで、料金は4,000円です。",
            "Bクラスで、料金は2,000円です。",
            "Cクラスで、料金は2,000円です。"
        ],
        answer: "Bクラスで、料金は4,000円です。",
        explanation: {
            en: "The correct choice is Option 2: 'B class, and the fee is 4,000 yen.' Let's analyze based on the criteria: 1) Class Selection: The student 'can do simple daily conversation' ('簡単な会話ができる') and wants to study on 'Sunday morning' ('日曜日午前中'). According to the table, B Class runs on '毎週日曜日 午前10時〜12時' (Every Sunday 10 AM to 12 PM) and is for '簡単な会話ができる人' (People who can do simple conversation). Thus, B Class is correct. 2) Fee Calculation: The student is a high school student ('高校生'). Under '料金', high school students and above are categorized as '大人（高校生以上）': 4,000 yen. Therefore, the class is B, and the fee is 4,000 yen, matching Option 2.",
            ja: "情報検索の問題です。条件を順番に確認していきましょう。1) クラスの選択：高校生は「簡単な会話ができる」レベルで、「日曜日午前中」の受講を希望しています。一覧を見ると、Bクラスが「簡単な会話ができる人」「毎週日曜日 午前10時〜12時」となっており、条件に完全合致しています。2) 料金の計算：受講生は「高校生」です。料金区分を見ると「大人（高校生以上）は4,000円」となっています（中学生以下が子ども料金）。そのため、料金は4,000円になります。合わせると「Bクラスで料金は4,000円（選択肢2）」が正解です。"
        }
    },
    {
        id: "n4_mock2_gr_35",
        examSection: "GRAMMAR_READING",
        type: "reading",
        taskLabel: "情報検索",
        passage: "「ひまわり日本語教室」のご案内\n\n外国人のための、安くて楽しい日本語教室です。自分のレベルに合ったクラスを選んでください。\n\n■期間: 9月1日 ～ 12月20日\n■クラスと時間:\n・Aクラス（初めての人）: 毎週土曜日 午前10時 ～ 12時\n・Bクラス（簡単な会話ができる人）: 毎週日曜日 午前10時 ～ 12時\n・Cクラス（仕事で日本語を使う人）: 毎週日曜日 午後2時 ～ 4時\n\n■料金（4ヶ月分）:\n・大人（高校生以上）: 4,000円\n・子ども（中学生以下）: 2,000円\n\n■注意:\n・申し込みは、8月25日までに事務室に申込書とお金を持ってきてください。\n・一度払ったお金は返すことができません。",
        question: "申し込み手続きについて、本文の内容と合っているものはどれですか。",
        choices: [
            "お金は、授業が始まった9月1日以降に支払えばよいです。",
            "8月25日までに、事務室に申込書とお金を持っていく必要があります。",
            "申し込みをした後でキャンセルした場合、お金は全額戻ってきます。",
            "申込書は郵送でのみ受け付けており、お金は銀行で振り込みます。"
        ],
        answer: "8月25日までに、事務室に申込書とお金を持っていく必要があります。",
        explanation: {
            en: "The correct choice is Option 2: 'It is necessary to bring the application form and money to the office by August 25.' The first bullet point under '注意' (Caution) states: '申し込みは、8月25日までに事務室に申込書とお金を持ってきてください' (For application, please bring the application form and money to the office by August 25). This directly matches Option 2. Analysis of incorrect choices: Option 1 is wrong because payment must be made by Aug 25. Option 3 is wrong because the second bullet states: '一度払ったお金は返すことができません' (Money once paid cannot be returned). Option 4 contradicts the manual walk-in instruction.",
            ja: "注意書きの第1項目「申し込みは、8月25日までに事務室に申込書とお金を持ってきてください」という記述から、選択肢2の「8月25日までに事務室に申込書とお金を持っていく必要がある」が正解です。他の選択肢の検証：選択肢1の「9月1日以降に支払う」は期限（8/25）に遅れるため誤りです。選択肢3の「お金は全額戻ってくる」は注意書きの「一度払ったお金は返すことができません（返金不可）」と矛盾します。選択肢4の郵送・銀行振込限定というルールは書かれておらず、直接持参とされています。"
        }
    }
];
