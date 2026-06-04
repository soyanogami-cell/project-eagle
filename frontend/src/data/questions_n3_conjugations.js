// src/questions_n3_conjugations.js
export const n3_conjugations = [
  // --- 敬語 (Keigo / Honorifics & Humble) ---
  {
      id: "n3_c_1",
      type: "conjugation",
      kanji: ["先生がいらっしゃいます。"],
      hiragana: ["せんせいがいらっしゃいます。"],
      english: ["The teacher is here / is coming.", "The teacher is coming"],
      baseVerb: "来る／いる (Honorific of to come/be)"
  ,
        "explanation": { "en": "This is the honorific (尊敬語) form of います (to be) or きます (to come), used to show respect for someone of higher status. It means \"the teacher is present\" or \"the teacher is coming.\" You use it when talking about someone else\'s presence or arrival to show deference. Example: 田中先生は今、会議室にいらっしゃいます。", "ja": "います・きますの尊敬語で、目上の人が「いる」「来る」ことを表し、相手への敬意を示します。例：田中先生は今、会議室にいらっしゃいます。" }},
  {
      id: "n3_c_2",
      type: "conjugation",
      kanji: ["私がいたします。"],
      hiragana: ["わたしがいたします。"],
      english: ["I will do it.", "I will do it"],
      baseVerb: "する (Humble of to do)"
  ,
        "explanation": { "en": "This is the humble (謙譲語) form of します (to do). You use it when talking about your own actions to express humility and show respect to the listener or the person for whom you are performing the action. It means \"I will do it.\" Example: この仕事、私がいたします。", "ja": "しますの謙譲語で、「私がする」ことをへりくだって言う表現です。相手への敬意を示します。例：この仕事、私がいたします。" }},
  {
      id: "n3_c_3",
      type: "conjugation",
      kanji: ["資料を拝見しました。"],
      hiragana: ["しりょうをはいけんしました。"],
      english: ["I looked at the documents.", "I saw the documents"],
      baseVerb: "見る (Humble of to see)"
  ,
        "explanation": { "en": "This is the humble (謙譲語) form of 見ます (to see/look). You use it to express that you humbly looked at something, especially documents or items provided by someone you respect. It means \"I had the honor of seeing the documents.\" Example: お送りいただいた資料を拝見しました。", "ja": "見ますの謙譲語で、「（私が）見る」ことをへりくだって言う表現です。相手への敬意を示します。例：お送りいただいた資料を拝見しました。" }},
  {
      id: "n3_c_4",
      type: "conjugation",
      kanji: ["社長がおっしゃいました。"],
      hiragana: ["しゃちょうがおっしゃいました。"],
      english: ["The president said.", "The president said"],
      baseVerb: "言う (Honorific of to say)"
  ,
        "explanation": { "en": "This is the honorific (尊敬語) form of 言います (to say). You use it when talking about someone of higher status or someone you respect having said something. It shows deference to the speaker. It means \"the president said.\" Example: 社長が新しいプロジェクトについておっしゃいました。", "ja": "言いますの尊敬語で、目上の人が「言う」ことを表し、相手への敬意を示します。例：社長が新しいプロジェクトについておっしゃいました。" }},
  {
      id: "n3_c_5",
      type: "conjugation",
      kanji: ["お越しください。"],
      hiragana: ["おこしください。"],
      english: ["Please come (formal)."],
      baseVerb: "来る (Honorific of to come)"
  ,
        "explanation": { "en": "This is a very polite and honorific (尊敬語) way to ask someone to come. It literally means \"Please come\" and is used when inviting someone of higher status, a customer, or someone you want to show great respect to. Example: 来週、弊社のオフィスへぜひお越しください。", "ja": "越す（来る・行く）の尊敬語で、「来てください」の非常に丁寧な依頼表現です。目上の方への招待などに使います。例：来週、弊社のオフィスへぜひお越しください。" }},
  {
      id: "n3_c_6",
      type: "conjugation",
      kanji: ["ご存知ですか。"],
      hiragana: ["ごぞんじですか。"],
      english: ["Do you know? (formal)"],
      baseVerb: "知る (Honorific state of to know)"
  ,
        "explanation": { "en": "This is an honorific (尊敬語) way to politely ask \"Do you know?\" It\'s used to inquire about the listener\'s knowledge of something while showing respect. It\'s the polite form of 知る (shiru - to know). Example: このニュース、ご存知ですか。", "ja": "「知っていますか」の尊敬語で、相手に何かを知っているかどうかを丁寧に尋ねる表現です。例：このニュース、ご存知ですか。" }},
  {
      id: "n3_c_7",
      type: "conjugation",
      kanji: ["〜てたまらない"],
      hiragana: ["〜てたまらない"],
      english: ["cannot help but...", "unbearably..."],
      baseVerb: "unbearably"
  ,
        "explanation": { "en": "This expression indicates that a feeling or state is so strong that it\'s unbearable or uncontrollable. It means \"cannot help but feel...\" or \"unbearably...\" It attaches to the て-form of verbs or い-adjectives, or noun/な-adjective + で. Example: 暑くてたまらない。", "ja": "感情や状態が非常に強く、我慢できないほどである様子を表します。「〜て仕方が無い」と同じ意味です。例：暑くてたまらない。" }},
  {
      id: "n3_c_8",
      type: "conjugation",
      kanji: ["〜に違いない"],
      hiragana: ["〜にちがいない"],
      english: ["must be..."],
      baseVerb: "must be"
  ,
        "explanation": { "en": "This expression is used to indicate strong certainty or conviction about something. It means \"must be,\" \"surely,\" or \"without a doubt.\" It attaches to the plain form of verbs and adjectives, and directly to nouns. Example: 彼の話し方からすると、日本人であるに違いない。", "ja": "ある物事について、確信を持って「〜である」「〜だろう」と判断する気持ちを表します。「きっと〜だ」と同じ意味です。例：彼の話し方からすると、日本人であるに違いない。" }},
  
  // --- New Additions (22) ---
  { id: "n3_c_9", type: "conjugation", kanji: ["〜おかげで"], hiragana: ["〜おかげで"], english: ["thanks to..."], baseVerb: "thanks to" , explanation: { en: '〜おかげで (okage de) is used to express gratitude for a positive result that occurred due to someone\'s help or influence, or a favorable situation. It always implies a good outcome. It connects to plain form verbs/adjectives, or N+の. Example: 先生のおかげで、試験に合格できました。(Thanks to the teacher, I was able to pass the exam.)', ja: '良い結果が出た原因を示し、感謝の気持ちを表します。例：君のおかげで助かったよ。' }},
  { id: "n3_c_10", type: "conjugation", kanji: ["〜せいで"], hiragana: ["〜せいで"], english: ["because of... (negative result)"], baseVerb: "because of (fault)" , explanation: { en: '〜せいで (sei de) indicates that a negative result or undesirable situation occurred because of someone or something. It always implies a bad or problematic outcome, often expressing blame or regret. It connects to plain form verbs/adjectives, or N+の. Example: 寝坊したせいで、電車に乗り遅れてしまった。(Because I overslept, I missed the train.)', ja: '悪い結果や問題が起きた原因を示し、非難や不満を表します。例：雨のせいで中止になった。' }},
  { id: "n3_c_11", type: "conjugation", kanji: ["〜かわりに"], hiragana: ["〜かわりに"], english: ["instead of... / in exchange for..."], baseVerb: "instead of" , explanation: { en: '〜かわりに (kawari ni) can mean "instead of" doing one thing and doing another, or "in exchange for" something. It suggests a substitution or a trade-off. It connects to plain form verbs/adjectives, or N+の. Example: 休日の代わりに、平日に休みをとった。(I took a weekday off instead of a holiday.)', ja: '別のものと置き換えたり、交換したりする意味。例：ご飯の代わりにパンを食べた。' }},
  { id: "n3_c_12", type: "conjugation", kanji: ["〜に代わって"], hiragana: ["〜にかわって"], english: ["on behalf of... / in place of..."], baseVerb: "on behalf of" , explanation: { en: '〜に代わって (ni kawatte) expresses performing an action "on behalf of" someone else who is absent or unable to act, or "in place of" something else. It\'s often used in formal situations. It connects to a noun. Example: 社長に代わって、私がご挨拶いたします。(I will give a greeting on behalf of the president.)', ja: '誰かの代理として行動する、または別のものに取って代わることを表します。例：父に代わって出席する。' }},
  { id: "n3_c_13", type: "conjugation", kanji: ["〜くらい／ぐらい"], hiragana: ["〜くらい／ぐらい"], english: ["to the extent that... / about..."], baseVerb: "to the extent" , explanation: { en: '〜くらい／ぐらい (kurai/gurai) indicates the degree or extent of something, or an approximate amount/quantity. It can be used for comparison, to express a minimum degree, or simply to give an estimation. It connects to verbs, adjectives, and nouns. Example: 疲れて、立つこともできないくらいだ。(I\'m so tired, to the extent that I can\'t even stand up.)', ja: '程度や量のおおよそ、または程度がどのくらいかを表現します。例：子どもでもわかるくらい簡単だ。' }},
  { id: "n3_c_14", type: "conjugation", kanji: ["〜ほど"], hiragana: ["〜ほど"], english: ["to the extent that... / not as ~ as..."], baseVerb: "to the extent" , explanation: { en: '〜ほど (hodo) is similar to 〜くらい/ぐらい, indicating extent or degree. It\'s frequently used in negative sentences to express that something is "not as ~ as" expected or implied. It connects to verbs, adjectives, and nouns. Example: 昨日のテストは思ったほど難しくなかった。(Yesterday\'s test was not as difficult as I thought.)', ja: '程度を表す。また、否定形で「〜ほどではない」のように比較にも使います。例：思ったほど寒くない。' }},
  { id: "n3_c_15", type: "conjugation", kanji: ["〜ば〜ほど"], hiragana: ["〜ば〜ほど"], english: ["the more... the more..."], baseVerb: "the more... the more" , explanation: { en: '〜ば〜ほど (ba hodo) expresses a proportional relationship: as one condition changes (represented by the ば-form), another changes in direct response. It means "the more... the more...". It connects the conditional ば-form of a verb/adjective to its plain form. Example: 練習すればするほど、日本語が上手になる。(The more you practice, the better your Japanese becomes.)', ja: '前の事柄の程度が進むにつれて、後ろの事柄も進むことを表します。例：読めば読むほど面白い。' }},
  { id: "n3_c_16", type: "conjugation", kanji: ["〜として"], hiragana: ["〜として"], english: ["as a... / in the capacity of..."], baseVerb: "as" , explanation: { en: '〜として (toshite) indicates the role, capacity, qualification, or status of someone or something. It follows a noun, specifying what that noun functions as. Example: 彼はプロの音楽家として活動している。(He is active as a professional musician.)', ja: '資格、立場、役割、種類を表します。例：ボランティアとして働く。' }},
  { id: "n3_c_17", type: "conjugation", kanji: ["〜にとって"], hiragana: ["〜にとって"], english: ["for... / concerning..."], baseVerb: "for (someone)" , explanation: { en: '〜にとって (ni totte) expresses a viewpoint or perspective from a specific person, group, or entity. It means "for someone" or "from the perspective of someone," often used when stating opinions or relevance. It follows a noun. Example: 私にとって、家族は一番大切です。(For me, family is the most important.)', ja: 'ある人や物事にとってどうか、という立場や視点を表します。例：私にとって大切な思い出だ。' }},
  { id: "n3_c_18", type: "conjugation", kanji: ["〜について"], hiragana: ["〜について"], english: ["about... / concerning..."], baseVerb: "about" , explanation: { en: '〜について (ni tsuite) indicates the topic or subject of discussion, investigation, or thought. It means "about" or "concerning" something. It follows a noun, specifying the subject matter. Example: 日本の文化について発表します。(I will give a presentation about Japanese culture.)', ja: 'ある事柄の内容やテーマを指し、「〜に関して」という意味です。例：日本の歴史について学ぶ。' }},
  { id: "n3_c_19", type: "conjugation", kanji: ["〜に対して"], hiragana: ["〜にたいして"], english: ["towards... / against... / in contrast to..."], baseVerb: "towards" , explanation: { en: '〜に対して (ni taishite) can have several meanings: "towards" (an action directed at someone/something), "against" (opposition), or "in contrast to" (comparison). The specific nuance depends on the context. It follows a noun. Example: お客様に対して、丁寧な言葉を使います。(We use polite language towards customers.)', ja: '対象、相手、または対比の意味を表します。例：目上の人に対して敬語を使う。' }},
  { id: "n3_c_20", type: "conjugation", kanji: ["〜を通して／を通じて"], hiragana: ["〜をとおして／をつうじて"], english: ["through... / via... / throughout..."], baseVerb: "through" , explanation: { en: '〜を通して／を通じて (o tooshite/o tsuujite) means "through" a medium or channel, "via" someone or something, or "throughout" a period of time. It indicates the means, medium, or duration of an action or state. It follows a noun. Example: インターネットを通して、世界中の人と交流できる。(You can interact with people worldwide through the internet.)', ja: '手段、経路、期間の全体を表します。例：一年を通して花が咲く。' }},
  { id: "n3_c_21", type: "conjugation", kanji: ["〜ように"], hiragana: ["〜ように"], english: ["so that... / in such a way that..."], baseVerb: "so that" , explanation: { en: 'This grammar pattern expresses a purpose or a desired state, meaning \'so that...\' or \'in such a way that...\'. It\'s often used with potential forms or verbs indicating change. For example: 忘れ物をしないように、メモを書きました。(I wrote a memo so that I wouldn\'t forget anything.)', ja: '目的や望む状態を表し、「〜になるように」の意味。例：忘れ物をしないようにメモを書いた。' }},
  { id: "n3_c_22", type: "conjugation", kanji: ["〜ようになる"], hiragana: ["〜ようになる"], english: ["come to be that... / turn into..."], baseVerb: "come to do" , explanation: { en: 'This pattern indicates a change in state or ability over time, meaning \'come to be that...\' or \'turn into...\'. It often follows potential forms, showing a gradual development. For example: 日本語が話せるようになりました。(I came to be able to speak Japanese.)', ja: '状態や能力の変化を表し、「〜できるようになった」という意味。例：日本語が話せるようになった。' }},
  { id: "n3_c_23", type: "conjugation", kanji: ["〜ようにする"], hiragana: ["〜ようにする"], english: ["make an effort to... / make sure to..."], baseVerb: "make sure to" , explanation: { en: 'This expression means \'make an effort to...\' or \'make sure to...\', indicating a conscious effort or intention to do something regularly or to ensure something happens. For example: 毎日、運動するようにしています。(I make an effort to exercise every day.)', ja: '何かを習慣的にする、または必ず行う努力や意図を表す。例：毎日運動するようにしている。' }},
  { id: "n3_c_24", type: "conjugation", kanji: ["〜ことにする"], hiragana: ["〜ことにする"], english: ["decide to..."], baseVerb: "decide to" , explanation: { en: 'This pattern expresses a personal decision or resolution, meaning \'decide to...\'. It indicates that the speaker has made a choice about future actions or plans. For example: 来月から、禁煙することにしました。(I decided to quit smoking from next month.)', ja: '個人的な決定や決心を表し、「〜しようと決めた」という意味。例：来月から禁煙することにした。' }},
  { id: "n3_c_25", type: "conjugation", kanji: ["〜ことになっている"], hiragana: ["〜ことになっている"], english: ["it has been decided that... / it is a rule that..."], baseVerb: "it is a rule" , explanation: { en: 'This means \'it has been decided that...\' or \'it is a rule that...\'. It expresses a rule, custom, or a decision made by someone/something else, not the speaker. For example: この図書館では、本は2週間まで借りられることになっています。(In this library, books can be borrowed for up to two weeks.)', ja: '規則、習慣、または第三者によって決定された事柄を表す。例：本は2週間まで借りられることになっている。' }},
  { id: "n3_c_26", type: "conjugation", kanji: ["〜わけだ"], hiragana: ["〜わけだ"], english: ["no wonder... / it means that..."], baseVerb: "no wonder" , explanation: { en: 'This pattern is used to express a logical conclusion, realization, or to explain the reason for something, meaning \'no wonder...\' or \'it means that...\'. It connects a fact with a logical outcome. For example: 彼はアメリカに住んでいたから、英語が上手なわけだ。(He lived in America, so no wonder his English is good.)', ja: '当然の結論や理由を述べる時に使い、「つまり〜ということだ」の意味。例：彼が英語が上手なわけだ。' }},
  { id: "n3_c_27", type: "conjugation", kanji: ["〜わけがない"], hiragana: ["〜わけがない"], english: ["there is no way that... / it is impossible that..."], baseVerb: "no way" , explanation: { en: 'This expression means \'there is no way that...\' or \'it is impossible that...\', conveying a strong denial or impossibility based on logical reasoning. It indicates a firm conviction that something cannot be true. For example: あんなに簡単な問題が解けないわけがない。(There\'s no way I can\'t solve such a simple problem.)', ja: '論理的に考えてありえない、不可能だという強い否定を表す。例：簡単な問題が解けないわけがない。' }},
  { id: "n3_c_28", type: "conjugation", kanji: ["〜わけではない"], hiragana: ["〜わけではない"], english: ["it does not mean that... / it is not the case that..."], baseVerb: "not the case that" , explanation: { en: 'This pattern means \'it does not mean that...\' or \'it is not the case that...\'. It\'s used to partially deny something or to clarify that a statement is not entirely true, preventing misunderstanding. For example: 日本食は好きですが、毎日食べるわけではありません。(I like Japanese food, but it doesn\'t mean I eat it every day.)', ja: '全体を否定するのではなく、部分的に否定したり、誤解を解いたりする。例：毎日食べるわけではない。' }},
  { id: "n3_c_29", type: "conjugation", kanji: ["〜わけにはいかない"], hiragana: ["〜わけにはいかない"], english: ["cannot do... (for moral/social reasons)"], baseVerb: "cannot do (moral)" , explanation: { en: 'This means \'cannot do... (for moral/social reasons)\'. It expresses that one cannot do something due to social norms, obligations, or personal principles, even if they might want to. For example: 仕事があるから、遊びに行くわけにはいかない。(I have work, so I can\'t go play.)', ja: '社会的、道徳的、状況的な理由で「〜することはできない」と義務的に否定する。例：遊びに行くわけにはいかない。' }},
  { id: "n3_c_30", type: "conjugation", kanji: ["〜たばかりだ"], hiragana: ["〜たばかりだ"], english: ["just did... (subjective)"], baseVerb: "just did" , explanation: { en: 'This pattern indicates that an action has just been completed from the speaker\'s subjective viewpoint, meaning \'just did...\'. The emphasis is on the recency of the action, even if some objective time has passed. For example: 彼は日本に来たばかりなので、まだ日本語が話せません。(He just came to Japan, so he can\'t speak Japanese yet.)', ja: 'ある行為が終わったばかりであること、その直後であることを主観的に表す。例：日本に来たばかりだ。' }}
];
