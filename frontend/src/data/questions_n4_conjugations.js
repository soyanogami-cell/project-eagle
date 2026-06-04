// src/questions_n4_conjugations.js
export const n4_conjugations = [
  // --- 受身形 (Passive Form) ---
  {
      id: "n4_c_1",
      type: "conjugation",
      kanji: ["先生に褒められました。"],
      hiragana: ["せんせいにほめられました。"],
      english: ["I was praised by the teacher.", "I was praised"],
      baseVerb: "褒める (to praise)"
  ,
    "explanation": {
      "en": "This sentence uses the passive voice. The structure is [Noun A] に [Verb (passive form)]。It means that Noun A is the agent who performs the action, and the speaker (or the subject of the sentence) receives that action. It often implies a situation where something is done to you, sometimes without your will.",
      "ja": "誰かから動作を「される」受身形です。動作主を「〜に」で表します。"
    }},
  {
      id: "n4_c_2",
      type: "conjugation",
      kanji: ["犬に噛まれました。"],
      hiragana: ["いぬにかまれました。"],
      english: ["I was bitten by a dog.", "I was bitten"],
      baseVerb: "噛む (to bite)"
  ,
    "explanation": {
      "en": "Similar to the previous one, this is also the passive voice, often used when something negative or unexpected happens to the subject. The structure is [Noun A] に [Verb (passive form)]。It highlights that an action was performed on the subject by Noun A.",
      "ja": "望まない行為を「される」受身形。被害を受けた気持ちを表します。"
    }},
  
  // --- 使役形 (Causative Form) ---
  {
      id: "n4_c_3",
      type: "conjugation",
      kanji: ["子供を病院に行かせます。"],
      hiragana: ["こどもをびょういんにいかせます。"],
      english: ["I make/let my child go to the hospital.", "I will make them go"],
      baseVerb: "行く (to go)"
  ,
    "explanation": {
      "en": "This is the causative form, meaning \"to make/let someone do something.\" The structure is [Person A] は [Person B] を [Verb (causative form)]。Here, the speaker makes or allows their child to go to the hospital. It can imply permission or compulsion.",
      "ja": "誰かに何かを「させる」または「許可する」使役形です。"
    }},
  {
      id: "n4_c_4",
      type: "conjugation",
      kanji: ["学生に本を読ませます。"],
      hiragana: ["がくせいにほんをよませます。"],
      english: ["I make/let the students read the book.", "I will make them read"],
      baseVerb: "読む (to read)"
  ,
    "explanation": {
      "en": "Another example of the causative form. The structure is [Person A] は [Person B] に [Noun] を [Verb (causative form)]。It means the speaker makes or lets the students read the book. The nuance depends on context, often implying \"make\" when it\'s a teacher to students.",
      "ja": "誰かに何かをするよう指示したり、許したりする使役形です。"
    }},
  
  // --- 使役受身形 (Causative-Passive Form) ---
  {
      id: "n4_c_5",
      type: "conjugation",
      kanji: ["母に野菜を食べさせられました。"],
      hiragana: ["ははにやさいをたべさせられました。"],
      english: ["I was made to eat vegetables by my mother.", "I was made to eat"],
      baseVerb: "食べる (to eat)"
  ,
    "explanation": {
      "en": "This is the causative passive form, meaning \"to be made to do something.\" The structure is [Subject] は [Agent] に [Verb (causative passive form)]。It expresses that the subject was unwillingly forced by someone (the agent) to perform an action.",
      "ja": "誰かに無理やり何かを「させられる」使役受身形。不本意な気持ちを表します。"
    }},
  {
      id: "n4_c_6",
      type: "conjugation",
      kanji: ["先輩にお酒を飲まされました。"],
      hiragana: ["せんぱいにおさけをのまされました。"],
      english: ["I was forced to drink alcohol by my senior.", "I was made to drink"],
      baseVerb: "飲む (to drink)"
  ,
    "explanation": {
      "en": "This is also a causative passive sentence. It shows that the speaker was unwillingly forced by their senior (先輩) to drink alcohol. The form clearly conveys a sense of being compelled or having no choice in the action.",
      "ja": "誰かに望まないことを「させられる」使役受身形です。"
    }},
  
  // --- 条件形 (Conditional Form: ば) ---
  {
      id: "n4_c_7",
      type: "conjugation",
      kanji: ["春になれば、花が咲きます。"],
      hiragana: ["はるになれば、はながさきます。"],
      english: ["If it becomes spring, flowers will bloom.", "If it becomes"],
      baseVerb: "なる (to become)"
  ,
    "explanation": {
      "en": "This uses the conditional form 〜ば. It indicates that if the condition in the first clause is met, the event in the second clause will naturally occur or is a logical consequence. It is often used for natural phenomena or general truths.",
      "ja": "条件が成立すると自然に起こる結果を表す条件形です。"
    }},
  {
      id: "n4_c_8",
      type: "conjugation",
      kanji: ["安ければ、買います。"],
      hiragana: ["やすければ、かいます。"],
      english: ["If it is cheap, I will buy it.", "If it is cheap"],
      baseVerb: "安い (cheap)"
  ,
    "explanation": {
      "en": "This is another example of the 〜ば conditional, specifically for i-adjectives. 「安い」 becomes 「安ければ」. It means \"If it is cheap, then I will buy it.\" It shows a direct condition-result relationship for an action or decision.",
      "ja": "形容詞が条件の場合に使う「もし〜なら」という条件形です。"
    }},
  
  // --- 命令形・禁止形 (Imperative / Prohibitive Form) ---
  {
      id: "n4_c_9",
      type: "conjugation",
      kanji: ["早く走れ！"],
      hiragana: ["はやくはしれ！"],
      english: ["Run fast!", "Run!"],
      baseVerb: "走る (to run)"
  ,
    "explanation": {
      "en": "This is the imperative form, used to give strong commands or orders. It\'s often used by people in authority, or in emergency situations, or among close friends (especially by men). It can sound impolite if used incorrectly.",
      "ja": "相手に強く何かをするよう命じる「命令形」です。"
    }},
  {
      id: "n4_c_10",
      type: "conjugation",
      kanji: ["ここでタバコを吸うな！"],
      hiragana: ["ここでたばこをすうな！"],
      english: ["Do not smoke here!", "Do not smoke"],
      baseVerb: "吸う (to smoke)"
  ,
    "explanation": {
      "en": "This is the prohibitive form, used to strongly forbid someone from doing something. The structure is [Verb (plain form)] な。It\'s a very direct and often impolite way to say \"Do not do X!\" unless it\'s an official sign.",
      "ja": "相手に何かをしてはいけないと強く禁止する表現です。"
    }},
  {
      id: "n4_c_11",
      type: "conjugation",
      kanji: ["〜てもいいですか"],
      hiragana: ["〜てもいいですか"],
      english: ["Is it okay if I...?", "May I...?"],
      baseVerb: "may I"
  ,
    "explanation": {
      "en": "This is a common way to ask for permission. The structure is [Verb (te-form)] もいいですか。It means \"Is it alright if I do X?\" or \"May I do X?\". It\'s a polite and versatile phrase for requesting permission.",
      "ja": "何かをする許可を求める丁寧な質問の表現です。"
    }},
  {
      id: "n4_c_12",
      type: "conjugation",
      kanji: ["〜てはいけません"],
      hiragana: ["〜てはいけません"],
      english: ["You must not...", "Do not..."],
      baseVerb: "must not"
  ,
    "explanation": {
      "en": "This phrase is used to state a prohibition, meaning \"You must not do X\" or \"You are not allowed to do X.\" The structure is [Verb (te-form)] はいけません。It\'s a strong prohibition, more formal than 「〜てはだめです」.",
      "ja": "何かをしてはならないという、強い禁止を表す表現です。"
    }},
  {
      id: "n4_c_13",
      type: "conjugation",
      kanji: ["〜たことがある"],
      hiragana: ["〜たことがある"],
      english: ["I have the experience of (doing)...", "I have done..."],
      baseVerb: "have done"
  ,
    "explanation": {
      "en": "This grammar pattern is used to express that one has the experience of doing something at some point in the past. The structure is [Verb (ta-form)] ことがある。It\'s often translated as \"I have done X before.\"",
      "ja": "過去に何かの経験があることを表すときに使います。"
    }},
  {
      id: "n4_c_14",
      type: "conjugation",
      kanji: ["〜たり、〜たりする"],
      hiragana: ["〜たり、〜たりする"],
      english: ["do things like... and...", "do such things as"],
      baseVerb: "do things like"
  ,
    "explanation": {
      "en": "This pattern is used to list a few representative actions among many, often implying that other similar actions also occur. The structure is [Verb (ta-form)] り、[Verb (ta-form)] りする。It means \"do things like X and Y, etc.\"",
      "ja": "複数の動作を例として挙げ、様々なことをする様子を表します。"
    }},
  {
      id: "n4_c_15",
      type: "conjugation",
      kanji: ["〜ている"],
      hiragana: ["〜ている"],
      english: ["is doing (continuous state)"],
      baseVerb: "is doing"
  ,
    "explanation": {
      "en": "The 〜ている form has multiple uses. It can indicate an ongoing action (e.g., 走っている - is running), a continuous state (e.g., 結婚している - is married), or a habitual action (e.g., 毎日運動している - exercises every day).",
      "ja": "動作の進行、状態の継続、習慣などを表す形です。"
    }},
  {
      id: "n4_c_16",
      type: "conjugation",
      kanji: ["〜てある"],
      hiragana: ["〜てある"],
      english: ["has been done (resultant state)"],
      baseVerb: "has been done"
  ,
    "explanation": {
      "en": "This pattern indicates that an action has been completed, and its result is still present. It emphasizes the resultant state of an action, often implying that someone did it in preparation for something else. The verb is usually transitive.",
      "ja": "何かの動作が完了し、その結果が残っている状態を表します。"
    }},
  {
      id: "n4_c_17",
      type: "conjugation",
      kanji: ["〜ておく"],
      hiragana: ["〜ておく"],
      english: ["do something in advance"],
      baseVerb: "do in advance"
  ,
    "explanation": {
      "en": "This means to do something in advance, in preparation for a future event (e.g., 準備しておく - to prepare in advance), or to leave something as it is (e.g., そのままにしておく - to leave it as it is).",
      "ja": "将来のためにあらかじめ何かをする、という意味の表現です。"
    }},
  {
      id: "n4_c_18",
      type: "conjugation",
      kanji: ["〜てしまう"],
      hiragana: ["〜てしまう"],
      english: ['finish completely', 'or unfortunately'],
      baseVerb: "finish completely"
  ,
    "explanation": {
      "en": "This form has two main meanings: 1) to complete an action entirely (e.g., 食べきってしまう - to eat completely), or 2) to do something regrettable or unintentionally (e.g., 忘れてしまう - to forget by mistake/unfortunately).",
      "ja": "動作の完了や、残念ながら終わってしまったことを表します。"
    }},
  {
      id: "n4_c_19",
      type: "conjugation",
      kanji: ["〜てみる"],
      hiragana: ["〜てみる"],
      english: ["try doing (to see what happens)"],
      baseVerb: "try doing"
  ,
    "explanation": {
      "en": "This means to \"try doing something\" to see what the result or experience will be like. The structure is [Verb (te-form)] みる。It implies an experiment or an attempt to gain experience.",
      "ja": "試しに何かをやってみる、または経験してみることを表します。"
    }},
  {
      id: "n4_c_20",
      type: "conjugation",
      kanji: ["〜やすい"],
      hiragana: ["〜やすい"],
      english: ["easy to do"],
      baseVerb: "easy to do"
  ,
    "explanation": {
      "en": "This suffix indicates that something is easy to do or prone to doing. It attaches to the masu-stem of a verb. For example, 「食べやすい」 means \"easy to eat,\" and 「壊れやすい」 means \"easy to break.\"",
      "ja": "動詞に接続し、その動作が簡単であることを表します。"
    }},
  {
      id: "n4_c_21",
      type: "conjugation",
      kanji: ["〜にくい"],
      hiragana: ["〜にくい"],
      english: ["hard to do"],
      baseVerb: "hard to do"
  ,
    "explanation": {
      "en": "This grammar point expresses that an action is difficult or hard to perform. It indicates inherent difficulty or a situation making it challenging. You attach it to the masu-stem of verbs. For example, 「この本は読みにくい」 (This book is hard to read).",
      "ja": "何かをすることが難しい、やりにくいことを表します。動詞のマス形に接続します。"
    }},
  {
      id: "n4_c_22",
      type: "conjugation",
      kanji: ["〜すぎる"],
      hiragana: ["〜すぎる"],
      english: ['do too much', 'overly'],
      baseVerb: "too much"
  ,
    "explanation": {
      "en": "Used to express that an action or a state is excessive, meaning \'too much\' or \'overly\'. It suggests going beyond an appropriate limit. Connect it to the masu-stem of verbs, the stem of i-adjectives, or the stem of na-adjectives. For example, 「食べすぎるのは良くない」 (Eating too much is not good).",
      "ja": "何かをやりすぎたり、状態が行き過ぎることを表します。動詞や形容詞に接続します。"
    }},
  {
      id: "n4_c_23",
      type: "conjugation",
      kanji: ["〜そうだ (伝聞)"],
      hiragana: ["〜そうだ"],
      english: ["I heard that... (hearsay)"],
      baseVerb: "I heard that"
  ,
    "explanation": {
      "en": "This pattern is used to report something you\'ve heard from someone else, or information from a source like the news. It means \'I heard that...\' or \'It is said that...\'. Connect it to the plain form of verbs, adjectives, and nouns.",
      "ja": "人から聞いた情報やニュースを伝える時に使います。「〜だそうだ」のように接続します。"
    }},
  {
      id: "n4_c_24",
      type: "conjugation",
      kanji: ["〜そうだ (様態)"],
      hiragana: ["〜そうだ"],
      english: ["it looks like... (appearance)"],
      baseVerb: "it looks like"
  ,
    "explanation": {
      "en": "This grammar point expresses a judgment or conjecture based on what one sees or perceives. It means \'it looks like...\' or \'it appears that...\'. Attach it to the masu-stem of verbs, the stem of i-adjectives (remove い), or the stem of na-adjectives (remove な).",
      "ja": "見た目から判断して「〜そうだ」と推測する時に使います。動詞や形容詞に接続します。"
    }},
  {
      id: "n4_c_25",
      type: "conjugation",
      kanji: ["〜らしい"],
      hiragana: ["〜らしい"],
      english: ["it seems like (based on objective info)"],
      baseVerb: "it seems like"
  ,
    "explanation": {
      "en": "Used to express a conjecture or strong impression based on objective evidence, information, or typical characteristics. It means \'it seems like\' or \'it looks like\' and suggests something is typical or clearly appears to be a certain way. Attaches to the plain form.",
      "ja": "客観的な情報に基づいて、「〜らしい」と推測する時に使います。普通形に接続します。"
    }},
  {
      id: "n4_c_26",
      type: "conjugation",
      kanji: ["〜かもしれない"],
      hiragana: ["〜かもしれない"],
      english: ['might do', 'perhaps'],
      baseVerb: "might do"
  ,
    "explanation": {
      "en": "This phrase expresses possibility or probability, meaning \'might do\', \'perhaps\', or \'it\'s possible that\'. It indicates that something could happen or could be true, but it\'s not certain. Connect it to the plain form of verbs, adjectives, and nouns (add だ).",
      "ja": "何かが起こるかもしれない、そうかもしれないという可能性を表します。普通形に接続します。"
    }},
  {
      id: "n4_c_27",
      type: "conjugation",
      kanji: ["〜つもりだ"],
      hiragana: ["〜つもりだ"],
      english: ["intend to do"],
      baseVerb: "intend to"
  ,
    "explanation": {
      "en": "This grammar point clearly expresses one\'s intention or plan to do something. It indicates a firm decision or future plan. It means \'intend to do\' or \'plan to do\'. Connect it to the plain form of verbs (present tense).",
      "ja": "自分の意思や計画を表します。動詞の普通形に接続し、「〜するつもりだ」となります。"
    }},
  {
      id: "n4_c_28",
      type: "conjugation",
      kanji: ["〜ようと思う"],
      hiragana: ["〜ようとおもう"],
      english: ['I think I will do', 'I am planning to'],
      baseVerb: "I am planning to"
  ,
    "explanation": {
      "en": "This phrase expresses one\'s immediate or developing intention to do something. It\'s a softer expression of intention than 〜つもりだ, often used when deciding something on the spot or making tentative plans. Connect it to the volitional form of verbs (V-よう).",
      "ja": "自分の意志や計画を「〜しようと思う」と柔らかく伝えます。動詞の意志形に接続します。"
    }},
  {
      id: "n4_c_29",
      type: "conjugation",
      kanji: ["〜てあげる"],
      hiragana: ["〜てあげる"],
      english: ["do something for someone"],
      baseVerb: "do for someone (outward)"
  ,
    "explanation": {
      "en": "This expression indicates that the speaker or someone performs an action as a favor for someone else. It means \'to do something for someone\'. Use it when the action benefits the receiver. Connect it to the te-form of a verb.",
      "ja": "誰かが他の人のために何かをしてあげることを表します。動詞のテ形に接続します。"
    }},
  {
      id: "n4_c_30",
      type: "conjugation",
      kanji: ["〜てもらう"],
      hiragana: ["〜てもらう"],
      english: ["have someone do something for me"],
      baseVerb: "receive a favor"
  ,
    "explanation": {
      "en": "This expression indicates that the speaker or someone in their group receives a favor or service from someone else. It means \'to have someone do something for me/us\'. Use it when the action benefits the receiver. Connect it to the te-form of a verb.",
      "ja": "誰かに何かをしてもらうことを表します。自分や身内が恩恵を受けます。動詞のテ形に接続します。"
    }},
  {
      id: "n4_c_31",
      type: "conjugation",
      kanji: ["〜てくれる"],
      hiragana: ["〜てくれる"],
      english: ["someone does something for me"],
      baseVerb: "do for me (inward)"
  ,
    "explanation": {
      "en": "This expression indicates that someone (other than the speaker) performs an action as a favor for the speaker or someone in the speaker\'s in-group. It means \'someone does something for me/us\'. Connect it to the te-form of a verb.",
      "ja": "誰かが自分や身内のために何かをしてくれることを表します。動詞のテ形に接続します。"
    }},
  {
      id: "n4_c_32",
      type: "conjugation",
      kanji: ["〜なさい"],
      hiragana: ["〜なさい"],
      english: ["do... (polite command)"],
      baseVerb: "do (command)"
  ,
    "explanation": {
      "en": "This is a soft command or instruction, often used by parents to children or teachers to students. It\'s less forceful than the imperative form, conveying a gentle suggestion or order. It means \'do...\'. Attach it to the masu-stem of verbs.",
      "ja": "「〜しなさい」のように、命令や指示を柔らかく伝える時に使います。動詞のマス形に接続します。"
    }},
  {
      id: "n4_c_33",
      type: "conjugation",
      kanji: ["〜ばよかった"],
      hiragana: ["〜ばよかった"],
      english: ["I should have done..."],
      baseVerb: "should have done"
  ,
    "explanation": {
      "en": "This phrase expresses regret or a wish that one had done something differently in the past. It means \'I should have done...\' or \'I wish I had done...\'. Connect it to the conditional ば-form of verbs, i-adjectives, or na-adjectives/nouns.",
      "ja": "過去の行為に対して後悔や反省を表します。「〜すればよかった」のように使います。"
    }},
  {
      id: "n4_c_34",
      type: "conjugation",
      kanji: ["〜なくてもいい"],
      hiragana: ["〜なくてもいい"],
      english: ["you don't have to do..."],
      baseVerb: "don't have to do"
  ,
    "explanation": {
      "en": "This grammar point indicates that an action is not necessary or that it\'s permissible to not do something. It means \'you don\'t have to do...\' or \'it\'s okay not to do...\'. Connect it to the negative te-form of verbs (V-なくても).",
      "ja": "何かをする必要がないことや、しなくても良いことを表します。動詞の「〜なくても」に接続します。"
    }},
  {
      id: "n4_c_35",
      type: "conjugation",
      kanji: ["〜なら"],
      hiragana: ["〜なら"],
      english: ["if it is the case that..."],
      baseVerb: "if it is the case"
  ,
    "explanation": {
      "en": "This conditional form is used to set a condition based on a particular situation or topic that has just been mentioned. It often introduces advice, a suggestion, or a request. It means \'if it is the case that...\' or \'if (you\'re talking about)...\'.",
      "ja": "すでに提示された状況を条件にして、提案やアドバイスをする時に使います。"
    }},
  {
      id: "n4_c_36",
      type: "conjugation",
      kanji: ["〜と"],
      hiragana: ["〜と"],
      english: ["when/if (natural consequence)"],
      baseVerb: "if (natural consequence)"
  ,
    "explanation": {
      "en": "This conditional form expresses a condition that leads to a natural, habitual, or inevitable consequence. It means \'when/if\' and is used for things that are always true, like natural phenomena or regular occurrences. Connect it to the plain form.",
      "ja": "あることが起こると、いつも決まった結果になることを表します。動詞や形容詞の普通形に接続します。"
    }},
  {
      id: "n4_c_37",
      type: "conjugation",
      kanji: ["〜たら"],
      hiragana: ["〜たら"],
      english: ["when/if (completed condition)"],
      baseVerb: "if/when"
  ,
    "explanation": {
      "en": "This conditional form expresses a condition that, once completed, leads to a result or subsequent action. It means \'when/if (completed condition)\'. It can refer to both future and past situations. Connect it to the ta-form of verbs, i-adjectives, or na-adjectives/nouns.",
      "ja": "「〜したら」のように、ある動作や状態が完了した後のことを表します。タ形に接続します。"
    }},
  {
      id: "n4_c_38",
      type: "conjugation",
      kanji: ["〜のに"],
      hiragana: ["〜のに"],
      english: ["even though..."],
      baseVerb: "even though"
  ,
    "explanation": {
      "en": "This grammar point expresses a sense of contrast or disappointment, indicating that something happened or didn\'t happen despite a certain condition. It means \'even though...\' or \'despite the fact that...\'. Connect it to the plain form of verbs, adjectives, and nouns (add な).",
      "ja": "期待に反する結果や不満を表します。「〜なのに」のように、普通形に接続します。"
    }},
  {
      id: "n4_c_39",
      type: "conjugation",
      kanji: ["〜ため(に)"],
      hiragana: ["〜ため(に)"],
      english: ['for the sake of', 'in order to'],
      baseVerb: "in order to"
  ,
    "explanation": {
      "en": "This grammar point expresses purpose (\'in order to\') or reason (\'because of\', \'for the sake of\'). When followed by に, it usually indicates purpose. Without に, it can mean \'for the sake of\' or \'because of\'. Connects to plain form of verbs and nouns with の.",
      "ja": "目的（〜するために）や理由（〜のため）を表します。動詞や名詞に接続します。"
    }},
  {
      id: "n4_c_40",
      type: "conjugation",
      kanji: ["〜ように"],
      hiragana: ["〜ように"],
      english: ["so that... (goal)"],
      baseVerb: "so that"
  ,
    "explanation": {
      "en": "This grammar point expresses a goal or purpose, often concerning ability or a desired natural change. It means \'so that...\' or \'in such a way that...\'. It\'s frequently used with potential forms or verbs of change. Connects to the plain form of verbs.",
      "ja": "目的や目標を表します。「〜できるように」のように、普通形に接続します。"
    }},
  {
      id: "n4_c_41",
      type: "conjugation",
      kanji: ["〜予定だ"],
      hiragana: ["〜よていだ"],
      english: ["I plan to (schedule)"],
      baseVerb: "plan to (schedule)"
  ,
    "explanation": {
      "en": "This expresses a plan or schedule. It means something is planned or expected to happen. Attach to plain form verbs (Vる/Vない) or nouns (with の). Example: 明日、東京へ行く予定です (I plan to go to Tokyo tomorrow).",
      "ja": "計画や予定を表します。「〜するつもりだ」と似ていますが、より客観的な予定です。動詞の普通形や名詞に続きます。"
    }},
  {
      id: "n4_c_42",
      type: "conjugation",
      kanji: ["〜ところだ"],
      hiragana: ["〜ところだ"],
      english: ['about to do', 'just doing, just finished'],
      baseVerb: "just doing/finished"
  ,
    "explanation": {
      "en": "This expression indicates the timing of an action. It changes meaning based on the verb form: Vる for \"about to,\" Vている for \"doing right now,\" and Vた for \"just finished.\" Example: 今から食べるところです (I\'m about to eat now).",
      "ja": "動作のタイミングを表します。動詞の形によって、「今からすること」「今していること」「終わったばかりのこと」と意味が変わります。"
    }},
  {
      id: "n4_c_43",
      type: "conjugation",
      kanji: ["〜ばかりだ"],
      hiragana: ["〜ばかりだ"],
      english: ["have just finished doing"],
      baseVerb: "just finished"
  ,
    "explanation": {
      "en": "This means an action has just been completed very recently. It\'s often used when the recency of the action is important, or when something is still new from that action. Attaches to Vた form. Example: 彼は日本に来たばかりです (He has just come to Japan).",
      "ja": "ある動作が「終わったばかりだ」という状態を表します。Vた形に続きます。「Vたところだ」と似ていますが、その状態が続くニュアンスも。"
    }},
  {
      id: "n4_c_44",
      type: "conjugation",
      kanji: ["〜はずだ"],
      hiragana: ["〜はずだ"],
      english: ['it ought to be', 'it is expected to be'],
      baseVerb: "expected to be"
  ,
    "explanation": {
      "en": "This indicates a strong expectation or probability based on logical reasoning or information. It means \"it ought to be\" or \"it is expected to be.\" Attach to plain forms of verbs, adjectives, or nouns (with の). Example: 明日、晴れるはずです (It should be sunny tomorrow).",
      "ja": "何かの根拠に基づいた強い確信や推量を表します。「〜のはずがない」で否定も。動詞・い形容詞・な形容詞（な）・名詞（の）の普通形に続きます。"
    }},
  {
      id: "n4_c_45",
      type: "conjugation",
      kanji: ["〜かもしれない"],
      hiragana: ["〜かもしれない"],
      english: ['might', 'perhaps'],
      baseVerb: "might do"
  ,
    "explanation": {
      "en": "This expresses a possibility or uncertainty. It means \"might,\" \"perhaps,\" or \"maybe.\" Attach to plain forms of verbs, adjectives, or nouns (sometimes omitting だ for nouns/na-adjectives). Example: 雨が降るかもしれません (It might rain).",
      "ja": "可能性や不確実性を表します。「〜するかもしれない」のように、起こる可能性があることを示します。動詞・い形容詞・な形容詞・名詞の普通形に接続。"
    }},
  {
      id: "n4_c_46",
      type: "conjugation",
      kanji: ["お〜になる"],
      hiragana: ["お〜になる"],
      english: ["do respectfully (Sonkeigo)"],
      baseVerb: "respectful action"
  ,
    "explanation": {
      "en": "This is an honorific (Sonkeigo) form used to show respect when talking about a superior\'s action. It means \"to do (respectfully).\" Attach お to the V-masu stem and add になる. Example: 社長はもうお帰りになりました (The company president has already returned).",
      "ja": "尊敬語で、目上の人の動作や状態を敬って言うときに使います。「お〜になる」の形や、特別な尊敬語動詞（いらっしゃる等）があります。"
    }},
  {
      id: "n4_c_47",
      type: "conjugation",
      kanji: ["お〜する"],
      hiragana: ["お〜する"],
      english: ["do humbly (Kenjougo)"],
      baseVerb: "humble action"
  ,
    "explanation": {
      "en": "This is a humble (Kenjougo) form used to show respect by humbling one\'s own actions or actions directed towards a superior. It means \"to do (humbly).\" Attach お to the V-masu stem and add する. Example: 荷物をお持ちしましょうか (Shall I carry your luggage for you?).",
      "ja": "謙譲語で、自分の動作をへりくだって言うことで相手に敬意を表します。「お〜する」の形や、特別な謙譲語動詞（伺う等）があります。"
    }},
  {
      id: "n4_c_48",
      type: "conjugation",
      kanji: ["〜てほしい"],
      hiragana: ["〜てほしい"],
      english: ["want someone to do"],
      baseVerb: "want someone to do"
  ,
    "explanation": {
      "en": "This expresses your desire for someone else to perform an action. It means \"I want (someone) to do.\" Attach ほしい to the て-form of a verb. The person you want to do it is often implied or marked with に. Example: 宿題を手伝ってほしいです (I want you to help me with my homework).",
      "ja": "他の人に何かをしてほしいという願望を表します。「〜てほしくない」で否定も。動詞のて形に続きます。主体は「〜に」で示します。"
    }},
  {
      id: "n4_c_49",
      type: "conjugation",
      kanji: ["〜がる"],
      hiragana: ["〜がる"],
      english: ["(someone else) seems to want/feel"],
      baseVerb: "seems to feel"
  ,
    "explanation": {
      "en": "This suffix is used to describe another person\'s apparent feelings or desires, based on their behavior. It cannot be used for your own feelings. Attach to adjectives (remove い/な) or V-tai stem. Example: 彼はケーキを食べたがっています (He seems to want to eat cake).",
      "ja": "他の人が「〜したい」「〜と感じている」様子を表します。自分の感情には使いません。い形容詞やVたい形の「い」を取り、「〜がる」を付けます。"
    }},
  {
      id: "n4_c_50",
      type: "conjugation",
      kanji: ["〜させてください"],
      hiragana: ["〜させてください"],
      english: ["please let me do..."],
      baseVerb: "let me do"
  ,
    "explanation": {
      "en": "This is a polite request asking for permission to do something. It means \"Please let me do...\" or \"Please allow me to do...\" It uses the causative form of the verb followed by てください. Example: 私にやらせてください (Please let me do it).",
      "ja": "相手に許可を求め、何かをしたいという願望を表す丁寧な表現です。「私に〜させてほしい」という意味です。動詞の使役形に続きます。"
    }}
];
