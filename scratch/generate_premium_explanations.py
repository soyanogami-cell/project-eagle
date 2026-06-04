import json
import re
import os

def clean_html(text):
    if not text:
        return ""
    return re.sub(r'<[^>]+>', '', text)

def strip_furigana(text):
    if not text:
        return ""
    # Remove text in parentheses (furigana)
    text = re.sub(r'\(.*?\)', '', text)
    text = re.sub(r'（.*?）', '', text)
    return text

# Load raw questions
with open('/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/scratch/extracted_raw_questions.json') as f:
    raw_data = json.load(f)

# Expanded Grammar Database with premium bilingual explanations covering all N3 concepts
GRAMMAR_DB = {
    "seide": {
        "pattern": "〜せいで",
        "ja_concept": "「〜せいで」は、望ましくない結果（悪い結果）が起こった原因や理由を表す文法表現です。「〜のおかげで」とは異なり、非難や後悔、不満のニュアンスを含んで使用されます。",
        "ja_usage": "接続は「名詞＋の / 動詞・形容詞の普通形＋せいで」となります。文末には悪い状況や好ましくない事実が続きます。",
        "en_concept": "The grammar pattern '〜せいで' (seide) is used to express the cause or reason for an undesirable or negative result. Unlike '〜おかげで' (which is used for positive outcomes), it carries a strong nuance of blame, regret, or dissatisfaction.",
        "en_usage": "It connects directly to nouns with 'の' (Noun + のせいで) or to the plain form of verbs and adjectives. It can translate to 'because of', 'due to', or 'under the influence of' something negative."
    },
    "wake": {
        "pattern": "〜わけがない / 〜わけではない",
        "ja_concept": "「〜わけがない」は話し手が確信を持って絶対にあり得ないと否定する表現であり、「〜わけではない」は部分否定（必ずしも〜とは言えない）を表します。",
        "ja_usage": "接続は「普通形（な形容詞は語幹＋な/である、名詞は＋の/である）＋わけがない/わけではない」となります。文脈の強さに応じて使い分けます。",
        "en_concept": "The patterns '〜わけがない' (wake ga nai - there is no way that...) and '〜わけではない' (wake de wa nai - it doesn't mean that...) express strong logical negation and partial negation respectively.",
        "en_usage": "They attach to plain forms (with 'な' or 'である' for na-adjectives and 'の' or 'である' for nouns). Use 'わけがない' for absolute impossibility, and 'わけではない' to reject a total generalization."
    },
    "youni": {
        "pattern": "〜ように / 〜ように頼む",
        "ja_concept": "「〜ように」は、目標や目的（〜する状態になるために）、あるいは伝聞や指示・勧告を表す文法表現です。意志性のない動詞や可能動詞に多く接続します。",
        "ja_usage": "接続は「動詞の辞書形・ない形＋ように」となります。「ように頼む」や「ように言う」の形で、間接的な命令や依頼を表現します。",
        "en_concept": "The pattern '〜ように' (youni) represents purpose ('so that...' or 'in order to...'), hopes, or indirect requests when combined with verbs like '言う' (say) or '頼む' (ask).",
        "en_usage": "It connects to the dictionary or negative form of verbs. When used for indirect command (e.g., ように頼む), it serves as a polite and natural way of relaying requests to another person."
    },
    "kotodakara": {
        "pattern": "〜ことだから",
        "ja_concept": "「〜ことだから」は、相手の特徴や性格、普段の行動などを根拠にして、そこから推量・判断を下す際に用いられます。「〜の性格を考えれば、当然〜だろう」という意味を含んでいます。",
        "ja_usage": "接続は「名詞＋のことだから」となり、主に人の性格や普段の傾向を表す名詞（彼、彼女、山田さんなど）に付きます。後件には、高確率でそうなるだろうという推量表現（〜に違いない、〜だろうなど）が続きます。",
        "en_concept": "The pattern '〜ことだから' (koto dakara) is used to make a deduction or judgment based on someone's well-known character, personality, or usual habits. It implies 'knowing them' or 'judging from their typical behavior, it is highly likely that...'.",
        "en_usage": "It attaches to nouns referring to people (Noun + のことだから). The sentence typically ends with an expression of strong conjecture or prediction, such as '〜に違いない' (definitely) or '〜だろう' (probably)."
    },
    "karaniwa": {
        "pattern": "〜からには",
        "ja_concept": "「〜からには」は、「〜という事実がある以上は、当然〜するべきだ」という強い意志や覚悟、決意を表す表現です。ある前提条件に対して、引き下がれない強い義務感や覚悟があることを示します。",
        "ja_usage": "接続は「動詞・形容詞の普通形＋からには」「名詞＋であるからには」となります。後件には、話し手の強い意志、決意、命令、義務（〜たい、〜つもりだ、〜べきだ、〜なければならないなど）が続きます。",
        "en_concept": "The grammar pattern '〜からには' (karaniwa) expresses a strong sense of determination, obligation, or resolve, meaning 'since...' or 'now that...'. It indicates that because a certain condition is met or a choice has been made, one has a moral duty or firm resolution to see it through.",
        "en_usage": "It attaches to the plain form of verbs/adjectives and 'である' for nouns. The second half of the sentence naturally contains words expressing strong intent, advice, or necessity, such as '〜たい' (want to), '〜べきだ' (should), or '〜なければならない' (must)."
    },
    "dakeatte": {
        "pattern": "〜だけあって / 〜だけに",
        "ja_concept": "「〜だけあって」は、「〜という高い能力や地位、特徴にふさわしく、やはり〜だ」と感心したり評価したりする表現です。期待に違わない素晴らしい結果や状態を褒める際に用いられます。「〜だけに」も同様に、特定の状況だからこそ、ある結果がより一層際立つことを表します。",
        "ja_usage": "接続は「動詞・形容詞の普通形＋だけあって/だけに」「名詞＋だけあって/だけに」となります。期待を裏切らない高い水準への感嘆や必然的な結果を示します。",
        "en_concept": "The grammar patterns '〜だけあって' (dakeatte) and '〜だけに' (dakeni) translate to 'as expected of...' or 'precisely because...'. They are used to praise or emphasize a proportional, high-quality consequence that perfectly aligns with reputation or specific circumstances.",
        "en_usage": "They connect to the plain form of verbs and adjectives, and directly to nouns. They highlight that the outcome is a natural, highly justified reflection of the cause."
    },
    "nitsuki": {
        "pattern": "〜につき",
        "ja_concept": "「〜につき」は、張り紙やビジネス文書などの公式な場面で、「〜という理由によって」と理由や原因を提示する非常に硬い表現です。また、割合や単位（1人につき1枚など）を表す際にも用いられます。",
        "ja_usage": "接続は「名詞＋につき」となります。理由を表す場合は、主に看板、通知、挨拶などの短い文章や公式なアナウンスで広く使用されます。",
        "en_concept": "The pattern '〜につき' (ni tsuki) is a highly formal expression used in written notices, announcements, and signs to state a reason, meaning 'due to' or 'on account of'. It is also used to indicate a rate or proportion (e.g., 'per' or 'each').",
        "en_usage": "It directly connects to nouns. In its causal usage, it is strictly preferred in formal announcements or written signs (e.g., '店内改装につき休業' - Closed due to renovations) rather than casual speaking."
    },
    "kanenai": {
        "pattern": "〜かねない",
        "ja_concept": "「〜かねない」は、「〜という悪い結果を引き起こす可能性がある / 〜してしまうかもしれない」という懸念や恐れを表す文法表現です。話し手が客観的な根拠や兆候から、望ましくない事態への警告や予測をする際に用います。",
        "ja_usage": "接続は「動詞のます形（ステム）＋かねない」となります。「恐れがある」と類似していますが、日常的な警告や個人の具体的な行動の帰結に対して広く用いられます。",
        "en_concept": "The grammar pattern '〜かねない' (kanenai) is used to express a concern or warning that a negative or dangerous outcome is highly possible, translating to 'might' or 'could very well result in...'. It is strictly used for negative events.",
        "en_usage": "It attaches to the verb's 'ます' stem (Verb-stem + かねない). It conveys a subjective warning about a person's behavior or a specific situation, signaling that if one continues, a disastrous event is likely."
    },
    "osoregaaru": {
        "pattern": "〜恐れがある",
        "ja_concept": "「〜恐れがある」は、社会的な問題、自然災害、病気の悪化などの客観的なデータや状況に基づき、「深刻で望ましくない事態が発生する危険性（リスク）がある」と警告する硬い文法表現です。「〜かねない」よりも客観的で、ニュースなどで多用されます。",
        "ja_usage": "接続は「動詞の辞書形・ない形＋恐れがある」「名詞＋の＋恐れがある」となります。個人の主観的な不安ではなく、社会的な警鐘や専門的な予測に用いられます。",
        "en_concept": "The pattern '〜恐れがある' (osore ga aru) means 'there is a risk that...' or 'there is a fear that...'. It is a formal, objective expression used in news reports, weather forecasts, and medical warnings to caution that a highly negative, dangerous, or undesirable situation might occur.",
        "en_usage": "It connects to the dictionary or negative form of verbs, or to nouns with 'の'. It signals a general, objective hazard rather than a simple personal concern."
    },
    "nikimatteiru": {
        "pattern": "〜に決まっている",
        "ja_concept": "「〜に決まっている」は、話し手が確固たる主観的な自信を持って、「絶対に〜だ / 〜に相違ない」と強く断定する表現です。客観的な状況や当然の道理から、それ以外の可能性は考えられないと確信している状態を表します。",
        "ja_usage": "接続は「名詞・動詞・形容詞の普通形（な形容詞は語幹、名詞はそのまま）＋に決まっている」となります。口語（話し言葉）で非常によく使われ、確信の度合いが極めて高いことを示します。",
        "en_concept": "The pattern '〜に決まっている' (ni kimatteiru) expresses a very strong subjective conviction, meaning 'must be...', 'is bound to...', or 'is definitely...'. The speaker believes there is absolutely no other alternative based on intuition or direct evidence.",
        "en_usage": "It attaches to the plain form of verbs and adjectives (no 'だ' for nouns and na-adjectives). It is highly conversational and conveys absolute certainty, comparable to but warmer/more colloquial than 'に違いない'."
    },
    "hazuganai": {
        "pattern": "〜はずがない",
        "ja_concept": "「〜はずがない」は、「絶対に〜ない / 〜である道理がない」と確信を持って強く否定する文法表現です。話し手が確かな客観的事実や論理的思考に基づき、そうなる可能性を完全に排除する際に用います。",
        "ja_usage": "接続は「動詞・い形容詞の普通形＋はずがない」「な形容詞＋な＋はずがない」「名詞＋の＋はずがない」となります。「〜わけがない」と非常に似ていますが、より客観的な判断や一般的な常識に基づいている印象を与えます。",
        "en_concept": "The grammar pattern '〜はずがない' (hazu ga nai) expresses a strong conviction of logical impossibility, translating to 'it's impossible that...' or 'there is no way that...'. The negation is firmly grounded in objective facts, expectation, or common sense.",
        "en_usage": "It connects to the plain form of verbs and i-adjectives, to na-adjectives with 'な', and to nouns with 'の'. It portrays a highly objective and analytical reasoning process compared to the subjective 'わけがない'."
    },
    "hazuda": {
        "pattern": "〜はずだ",
        "ja_concept": "「〜はずだ」は、話し手が確かな客観的理由、根拠、予定、あるいは論理的な前提に基づいて、「当然〜になる予定だ / 〜であるに違いない」と強く推量・確信する表現です。確実性の極めて高い客観推量を表します。",
        "ja_usage": "接続は「動詞・い形容詞の普通形＋はずだ」「な形容詞＋な＋はずだ」「名詞＋の＋はずだ」となります。約束事、規則、スケジュールの進行状況に強く適合します。",
        "en_concept": "The grammar pattern '〜はずだ' (hazu da) means 'expected to...', 'supposed to...', or 'should...'. It represents a logical deduction or confidence based on reliable objective facts, rules, or timetables.",
        "en_usage": "It connects to the plain form of verbs and i-adjectives, na-adjectives with 'な', and nouns with 'の'. It portrays a highly rational prediction rather than an emotional hunch."
    },
    "wakeda": {
        "pattern": "〜わけだ / 〜わけがない",
        "ja_concept": "「〜わけだ」は、道理や原因から導き出される当然の結論・納得を表し、「道理で〜なはずだ」という意味になります。",
        "ja_usage": "接続は「普通形＋わけだ」（な形容詞＋な、名詞＋という）となります。事実に対する論理的納得感を示します。",
        "en_concept": "The pattern '〜わけだ' (wakeda) indicates a logical conclusion or a natural consequence derived from facts, translating to 'no wonder...' or 'it means that...'.",
        "en_usage": "It connects to plain forms of verbs and adjectives. It emphasizes that a certain outcome is completely logical and understandable given the circumstances."
    },
    "tetamaranai": {
        "pattern": "〜てたまらない",
        "ja_concept": "「〜てたまらない」は、感情や身体的感覚、欲求が抑えられないほど非常に強い状態を表す文法表現です。「我慢できないほど〜だ」と言いたいときに、話し手の主観的な強い気持ちを表します。",
        "ja_usage": "接続は動詞・形容詞の「て形」に繋がります（形容詞：〜くてたまらない、な形容詞：〜でたまらない）。主語は通常、第一人称（私）の感情や感覚に限定されますが、文末が「〜ようだ」などであれば第三人称にも使えます。",
        "en_concept": "The pattern '〜てたまらない' (te tamaranai) is used to express an overwhelming physical sensation, emotion, or desire that is so intense that the speaker 'cannot stand it' or 'cannot contain it'. It conveys extreme subjective feeling.",
        "en_usage": "It attaches to the 'te' form of verbs and adjectives (e.g., 寒くてたまらない, 心配でたまらない). The grammatical subject is restricted to the first person (I/we) because it expresses immediate internal feelings."
    },
    "teiku": {
        "pattern": "〜ていく / 〜てくる / 〜ている",
        "ja_concept": "「〜ていく」は、現在から未来に向けて動作や変化が継続・進行すること、または物理的に話し手から遠ざかる動きを表します。「〜てくる」は、過去から現在にかけて動作や変化が続いてきたこと、または物理的に話し手に近づく動きを表します。また、「〜ている」は動作の進行や状態の継続・結果の残存を表します。",
        "ja_usage": "接続は「動詞のて形＋いく/くる/いる」となります。時の経過に伴う変化の方向性や、動作の進行状態を生き生きと描写するために重要です。",
        "en_concept": "The patterns '〜ていく' (te iku - to go on doing, change into the future) and '〜てくる' (te kuru - to have been doing, start to change up to the present) represent directional progress in time or space. '〜ている' (te iru) marks ongoing action or continuous state.",
        "en_usage": "They connect to the 'て' form of verbs. 'ていく' indicates a transition or movement away from the present point or the speaker, while 'てくる' marks a transition from the past up to the present or physically towards the speaker."
    },
    "sezaruwoenai": {
        "pattern": "〜ざるを得ない",
        "ja_concept": "「〜ざるを得ない」は、本意ではない（したくない）が、周囲の状況や社会的な義務から判断して「どうしても〜しなければならない / そうする以外に方法がない」と述べる表現です。",
        "ja_usage": "接続は「動詞のない形（ないを取る）＋ざるを得ない」となります（※するは「せざるを得ない」になります）。義務感や外的な要因による選択肢のなさを示すため、少し硬い書き書き言葉としても用いられます。",
        "en_concept": "The grammar pattern '〜ざるを得ない' (zaru wo enai) means 'cannot help but...', 'have no choice but to...', or 'am forced to...'. It expresses that despite having no personal desire to perform an action, the outer circumstances compel the speaker to do so.",
        "en_usage": "It connects to the negative form of verbs (dropping 'ない'), with the unique exception of 'する' which changes to 'せざるを得ない'. It conveys a formal, reluctant sense of absolute necessity."
    },
    "shikanai": {
        "pattern": "〜しかない / 〜ほかない",
        "ja_concept": "「〜しかない」は、他に選択肢や手段が全くないため、「これをする以外に方法がない」と覚悟を決めてその行動を取ることを表す表現です。極めて限られた状況での決断を意味します。",
        "ja_usage": "接続は「動詞の辞書形＋しかない」または「名詞＋しかない」となります。「〜ほかない」「〜よりほかない」とほぼ同じ意味ですが、より日常会話でも頻繁に使用される表現です。",
        "en_concept": "The pattern '〜しかない' (shikanai) expresses that there is no other choice, method, or alternative available, translating to 'have no choice but to...' or 'can only...'. It shows a firm, realistic decision made in a restricted situation.",
        "en_usage": "It connects directly to the dictionary form of verbs (Verb-dictionary + しかない) or to nouns. It highlights a lack of options and is widely conversational compared to '〜ほかない'."
    },
    "mai": {
        "pattern": "〜まい",
        "ja_concept": "「〜まい」は、話し手の強い否定の意志（絶対に〜しないぞ）または、否定の推量（おそらく〜ないだろう）を表す文法表現です。少し古風で硬い表現であり、書き言葉や格式ばった表現で使われます。",
        "ja_usage": "接続は主に「動詞の辞書形＋まい」または「グループ2動詞のない形＋まい」となります（例：食べるまい / 食べまい）。するは「するまい/すまい」、来るは「来るまい/こまい」となります。",
        "en_concept": "The grammar pattern '〜まい' (mai) functions either as a expression of a strong negative intention ('I shall definitely not do X') or a negative conjecture ('probably not X'). It is a literary and somewhat classical structure.",
        "en_usage": "It generally attaches to the dictionary form of verbs (or the stem of Group 2 verbs). In modern Japanese, it is reserved for formal essays, dramatic speech, or representing strong resolve not to repeat a mistake."
    },
    "monodakara": {
        "pattern": "〜ものだから",
        "ja_concept": "「〜ものだから」は、自分がしてしまった不本意な行動や失敗に対して、言い訳や不可抗力による言い訳をする際に使われる文法表現です。「〜という事情があったので、仕方なく〜してしまった」というニュアンスを含みます。",
        "ja_usage": "接続は「動詞・形容詞の普通形＋ものだから」「な形容詞＋な＋ものだから」「名詞＋な＋ものだから」となります。親しい相手や目上の人に対して、理由を説明して許しを得たいような場面で使用されます。",
        "en_concept": "The pattern '〜ものだから' (mono dakara) is used when giving a subjective excuse or explanation for a failure or unexpected event, translating to 'because of the circumstance that...'. It implies that the situation was out of one's control.",
        "en_usage": "It connects to the plain form of verbs and i-adjectives, and na-adjectives or nouns using 'な'. It carries a soft, explanatory, apologetic tone typically used to explain mistakes to others."
    },
    "amari": {
        "pattern": "〜あまり",
        "ja_concept": "「〜あまり」は、ある感情（悲しみ、嬉しさ、緊張など）や状態が度を越して強すぎた結果、普通ではない行動を取ってしまったり、悪い結果を引き起こしたりしたことを表します。",
        "ja_usage": "接続は「名詞＋の＋あまり」「動詞の辞書形・た形＋あまり」となります。感情を司る言葉（驚き、怒り、心配など）に多く接続し、ネガティブな結果（病気になる、泣き出すなど）に繋がることが多いです。",
        "en_concept": "The pattern '〜あまり' (amari) is used to show that an emotion or physical state is so extreme that it triggers an abnormal, unexpected, or negative result, meaning 'because of too much...' or 'so ~ that...'.",
        "en_usage": "It connects to nouns with 'の' (Noun + のあまり) or to the dictionary/past tense of verbs. It usually pairs with highly emotional words (e.g., sadness, joy, nervousness) and leads to an extreme state like falling ill or crying."
    },
    "kotodashi": {
        "pattern": "〜ことだし",
        "ja_concept": "「〜ことだし」は、複数の理由の中から一つを「軽い理由」として例に挙げ、「〜だから、〜しよう / 〜したらどうですか」と提案や判断を述べる際に使われます。断定的な押し付けがましさを避け、相手に柔らかく提案する際に非常に適しています。",
        "ja_usage": "接続は「動詞・形容詞・名詞の普通形（名詞はである/な）＋ことだし」となります。後件には、話し手の意向や提案、勧誘（〜よう、〜ましょう、〜たらどうですかなど）が来ることが一般的です。",
        "en_concept": "The pattern '〜ことだし' (kotodashi) is used to present one of several reasons in a soft, non-assertive way, meaning 'since...' or 'seeing that...'. It is typically followed by a suggestion, invitation, or personal decision.",
        "en_usage": "It attaches to the plain form of verbs, adjectives, or nouns. Because it presents the reason gently rather than as an absolute rule, it is highly suited for encouraging or suggesting actions to others."
    },
    "ijouwa": {
        "pattern": "〜以上は",
        "ja_concept": "「〜以上は」は、「〜という事実があるのだから、当然〜しなければならない / 〜する責任がある」と、強い義務感や権利、覚悟を表明する際に用いられます。「〜からには」とほぼ同義の強い確信の表現です。",
        "ja_usage": "接続は「動詞・形容詞の普通形＋以上は」「名詞＋である＋以上は」となります。後件には義務、決意、命令、忠告といった、強い拘束力を持つ表現が続きます。",
        "en_concept": "The grammar pattern '〜以上は' (ijouwa) expresses a strong sense of responsibility or determination, translating to 'now that...', 'since...', or 'as long as...'. It declares that because a certain reality exists, a corresponding duty or resolve is natural.",
        "en_usage": "It connects to the plain form of verbs/adjectives or Noun + である. The following clause naturally contains strong imperative, volitional, or obligation markers (e.g., 'must', 'should', 'intend to')."
    },
    "yueni": {
        "pattern": "〜ゆえに",
        "ja_concept": "「〜ゆえに」は、「〜という理由から / 〜のために」と、因果関係を明確に示す非常に硬い文法表現です。現代語の「だから」や「ために」に相当し、論文や格式高いスピーチ、文学作品などで使われます。",
        "ja_usage": "接続は「動詞・形容詞の普通形＋ゆえに」「な形容詞＋な/である＋ゆえに」「名詞＋（の/である）＋ゆえに」となります。論理的な因果関係を格調高く表現したい場合に選ばれます。",
        "en_concept": "The grammar pattern '〜ゆえに' (yueni) is a highly formal, literary expression of cause and effect, translating to 'therefore', 'consequently', or 'because of'. It belongs to formal writing, academic essays, and prestigious speeches.",
        "en_usage": "It connects to plain forms, na-adjectives (with な/である), and nouns (with の/である). It gives a strong rhetorical gravity to the relationship between the cause and the result."
    },
    "darake": {
        "pattern": "〜だらけ",
        "ja_concept": "「〜だらけ」は、表面に汚いもの、望ましくないもの（ゴミ、血、間違い、借金など）がたくさん付着している、あるいはその状態になっていることを表す表現です。単に数が多いだけでなく、「不快なもので覆い尽くされている」という強い否定的な評価を含みます。",
        "ja_usage": "接続は「名詞＋だらけ」となります。物理的な汚れだけでなく、「間違いだらけ」「嘘だらけ」といった抽象的な不快な事態に対しても広く使われます。",
        "en_concept": "The pattern '〜だらけ' (darake) means 'full of...' or 'covered in...' and is strictly used for physical, dirty, or negative things (e.g., dust, blood, mistakes, debt). It implies that the entire surface is cluttered with an unpleasant substance.",
        "en_usage": "It attaches directly to nouns. Unlike 'たくさん' (many) or other neutral qualifiers, 'だらけ' carries a highly negative, critical, or messy nuance from the speaker's viewpoint."
    },
    "gimi": {
        "pattern": "〜気味 / 〜がち",
        "ja_concept": "「〜気味」は心身の状態が少しその傾向にある様子を、「〜がち」は好ましくない動作や事態が起こりやすい傾向を表します。",
        "ja_usage": "接続は「動詞ます形・名詞＋気味/がち」となります。風邪気味、遅れがちなど、マイナスな傾向に使用します。",
        "en_concept": "The patterns '〜気味' (gimi - feeling slightly...) and '〜がち' (gachi - prone to...) describe negative tendencies or temporary physical states.",
        "en_usage": "They connect to verb stems or nouns. Use '気味' for internal physical sensations (e.g., Wind-chill) and 'がち' for frequent actions (e.g., forgetting things)."
    },
    "ppoi": {
        "pattern": "〜っぽい",
        "ja_concept": "「〜っぽい」は、その傾向が非常に強いこと（〜のように見える、〜を帯びている）を表す接尾辞です。また、本来とは異なる性質や、安っぽさ、子どもっぽさといった否定的な評価を含んで使われることが多いです。",
        "ja_usage": "接続は「名詞・動詞のます形・形容詞の語幹＋っぽい」となります（例：子供っぽい、水っぽい、飽きっぽい）。話し言葉で非常によく使われるカジュアルな表現です。",
        "en_concept": "The suffix '〜っぽい' (ppoi) translates to '-ish', '-like', or 'prone to...'. It indicates that something strongly displays a certain characteristic, often carrying a slightly negative, casual, or critical tone (e.g., childish, watery, cheap).",
        "en_usage": "It attaches to nouns, verb stems, or adjective stems. It is highly colloquial and common in daily speech to describe sensory tendencies or negative traits."
    },
    "gatai": {
        "pattern": "〜がたい",
        "ja_concept": "「〜がたい」は、能力的にできないのではなく、心理的・感情的な障壁や倫理的な理由から「どうしても〜することが難しい / 〜しきれない」と述べる表現です。話し手の強い内面的な葛藤を表現します。",
        "ja_usage": "接続は「動詞のます形（ステム）＋がたい」となります。よく使われる動詞は限定的で、「信じがたい」「許しがたい」「理解しがたい」「受け入れがたい」など、精神的な活動を表す動詞に接続します。",
        "en_concept": "The pattern '〜がたい' (gatai) means 'difficult to do' or 'hard to...', but specifically refers to psychological, emotional, or moral impossibility rather than a lack of physical capability.",
        "en_usage": "It attaches to the 'ます' stem of a limited set of mental/volitional verbs (e.g., 信じがたい - hard to believe, 許しがたい - unforgivable). It conveys the speaker's deep internal hesitation or resistance."
    },
    "zurai": {
        "pattern": "〜づらい / 〜にくい",
        "ja_concept": "「〜づらい」は肉体的・精神的な苦痛を伴いやりづらい状況を表し、「〜にくい」は客観的・物理的な困難さを表します。",
        "ja_usage": "接続は「動詞のます形＋づらい/にくい」となります。「読みづらい」「壊れにくい」のように感情や物理的特性を表現します。",
        "en_concept": "The patterns '〜づらい' (zurai - physically hard/painful to do) and '〜にくい' (nikui - objectively hard to do) differentiate sensory discomfort from physical difficulty.",
        "en_usage": "They connect to the verb's 'ます' stem. Choose 'づらい' when the difficulty causes stress or pain, and 'にくい' for mechanical or passive systems (e.g., strong fabrics)."
    },
    "uru": {
        "pattern": "〜うる / 〜える",
        "ja_concept": "「〜うる / 〜える」は、「〜することが可能である / 〜という状況が起こる可能性がある」という客観的な可能性や能力を表す表現です。話し手の主観的な意志ではなく、理論上または状況的に成立し得ることを表します。",
        "ja_usage": "接続は「動詞のます形（ステム）＋うる/える」となります。肯定形では「うる」と「える」の両方が使われますが、否定形の「あり得ない」や「起こり得ない」などでは必ず「〜えない」の形（えの部分）になります。",
        "en_concept": "The pattern '〜うる/える' (uru/eru) translates to 'possible to...' or 'can...'. It is used to state that an event or action is logically, physically, or circumstantially possible, rather than stating a personal intention.",
        "en_usage": "It attaches to the verb's 'ます' stem. While both 'uru' and 'eru' are common in positive forms (e.g.,ありうる), the negative form must always be '〜えない' (e.g.,ありえない - impossible)."
    },
    "enai": {
        "pattern": "〜えない",
        "ja_concept": "「〜えない」は、「〜する可能性が絶対にない / 理論上・状況的に絶対にあり得ない」と客観的な可能性を強く否定する表現です。個人の感情や意志ではなく、客観的な事理や物理法則から不可能であることを示します。",
        "ja_usage": "接続は「動詞のます形（ステム）＋えない」となります（例：ありえない、考えられない、信じえない）。最も強い客観否定の表現として知られています。",
        "en_concept": "The pattern '〜えない' (enai) translates to 'cannot...' or 'is absolutely impossible to...'. It expresses that a certain situation or action has zero percent chance of occurring based on logical, objective, or scientific rules.",
        "en_usage": "It attaches to the verb's 'ます' stem. It is the negative counterpart of '〜うる' and represents the ultimate objective negation (e.g., 'ありえない' - completely impossible/no way)."
    },
    "kaneru": {
        "pattern": "〜かねる",
        "ja_concept": "「〜かねる」は、丁寧かつ間接的に「〜することが難しい / 〜できません」と断るビジネス向けの表現です。能力が足りないのではなく、心理的な抵抗、社会的立場、または責任の観点から拒絶せざるを得ないときに用います。",
        "ja_usage": "接続は「動詞のます形（ステム）＋かねる」となります（例：お答えしかねます、賛成しかねます）。丁寧でありながらも、強い拒否の意志を伝えることができます。",
        "en_concept": "The pattern '〜かねる' (kaneru) means 'cannot...' or 'is difficult to...', functioning as a polite, formal, and indirect way to refuse a request or state an inability in professional business environments.",
        "en_usage": "It connects to the verb's 'ます' stem. It signals that due to moral, ethical, or professional guidelines, the speaker must decline, making it extremely polite compared to 'できません'."
    },
    "youganai": {
        "pattern": "〜ようがない",
        "ja_concept": "「〜ようがない」は、そうしたい気持ちは十分にあるものの、物理的な手段や方法が完全に欠如しているため「〜することが不可能である / どうしようもない」と述べる文法表現です。",
        "ja_usage": "接続は「動詞のます形（ステム）＋ようがない」となります。意志や能力の問題ではなく、「連絡手段がない」「形がない」など、前提となる道具や方法が存在しないことを強調します。",
        "en_concept": "The pattern '〜ようがない' (you ga nai) means 'there is no way to...' or 'it is impossible to...', emphasizing a complete lack of physical means, methods, or opportunities to carry out an action.",
        "en_usage": "It attaches to the verb's 'ます' stem (e.g., 連絡しようがない - no way to contact him because all contacts were lost). It contrasts with potential form by focusing entirely on the lack of a method."
    },
    "dokorodehanai": {
        "pattern": "〜どころではない",
        "ja_concept": "「〜どころではない」は、深刻な状況や他の差し迫った仕事があるため、「〜する余裕や時間はまったくない / それどころではない」と強い否定や現状の厳しさを主張する表現です。",
        "ja_usage": "接続は「名詞・動詞の普通形＋どころではない」となります。遊びやレジャーに誘われた際、忙しさや金欠などの深刻な理由からきっぱりと断る際によく使われます。",
        "en_concept": "The pattern '〜どころではない' (dokoro de wa nai) translates to 'not the time for...', 'far from...', or 'out of the question'. It expresses that due to severe constraints, a lack of money, or extreme busyness, one has zero mental or physical capacity to indulge in an activity.",
        "en_usage": "It attaches to nouns or the plain form of verbs. It strongly emphasizes that the current crisis prevents any secondary or leisure activity from being considered."
    },
    "nikurabete": {
        "pattern": "〜に比べて",
        "ja_concept": "「〜に比べて」は、2つ以上の事物や状況を対比させ、その程度や違いを客観的に比較して述べる文法表現です。「〜より」よりもやや客観的で、データの比較などにも適しています。",
        "ja_usage": "接続は「名詞＋に比べて」となります。昨年の気温、他国との経済状況など、変化や差異を具体的に描写する際に広く用いられます。",
        "en_concept": "The pattern '〜に比べて' (ni kurabete) means 'compared to...' or 'in comparison with...'. It is used to contrast two or more nouns or situations to analyze their differences, degrees, or changes over time.",
        "en_usage": "It connects directly to nouns. It provides an objective and balanced tone compared to the simple comparative particle 'より', making it very popular in academic, professional, and descriptive contexts."
    },
    "nitaishite": {
        "pattern": "〜に対して",
        "ja_concept": "「〜に対して」は、特定の人やテーマを指し示して「〜に向かって態度を表す」場合、あるいは「〜とは対照的に / 〜である反面」と2つの要素を対比させる場合に使われる非常に重要な文法表現です。",
        "ja_usage": "接続は「名詞＋に対して」となります。対比の意味で用いる場合は「動詞・形容詞普通形（＋の）＋に対して」の形をとることもあります。",
        "en_concept": "The pattern '〜に対して' (ni taishite) has two key meanings: 'towards/regarding' a target, or 'in contrast to/whereas' when contrasting two completely opposite subjects.",
        "en_usage": "It connects directly to nouns. When contrasting two distinct entities (e.g., 'My brother is active, whereas I am quiet'), it serves as a highly descriptive and elegant transitional phrase."
    },
    "hanmen": {
        "pattern": "〜反面",
        "ja_concept": "「〜反面」は、同一の人物、物事、あるいは状況が持つ「対照的な2つの側面（表と裏、長所と短所など）」を同時に提示する際に使われます。「〜である一方で、同時に〜という逆の性質もある」という意味を表します。",
        "ja_usage": "接続は「動詞・形容詞の普通形＋反面」「な形容詞＋な/である＋反面」「名詞＋である＋反面」となります。同じ事物について語る点が、異なる事物を比べる「〜に対して」との大きな違いです。",
        "en_concept": "The pattern '〜反面' (hanmen) means 'on the other hand' or 'but at the same time', and is used to contrast two opposing characteristics, pros and cons, or traits of the EXACT SAME subject.",
        "en_usage": "It connects to plain forms, na-adjectives (with な/である), and nouns (with である). It highlights the co-existence of conflicting attributes within a single entity (e.g., 'This medicine is effective, but on the other hand, it has side effects')."
    },
    "ippoude": {
        "pattern": "〜一方で",
        "ja_concept": "「〜一方で」は、2つの事態が同時に並行して進行していること、あるいは同一・異なる対象が持つ対照的な側面を「客観的かつ中立的」に提示する表現です。偏りのない客観的な対比や、並行作業を表します。",
        "ja_usage": "接続は「動詞・形容詞の普通形＋一方で」「な形容詞＋な/である＋一方で」「名詞＋である＋一方で」となります。「反面」に比べて、対照的な事実を単に並列して述べるニュアンスが強いです。",
        "en_concept": "The pattern '〜一方で' (ippou de) means 'while...', 'on the other hand...', or 'at the same time...'. It is used to present two parallel actions happening simultaneously, or to display two contrasting facts in an objective, neutral manner.",
        "en_usage": "It connects to the plain forms of verbs/adjectives or nouns (with である). Unlike '反面' which focuses on negative/positive dualities, '一方で' can simply show coexistence of two neutral actions or facts."
    },
    "toiuyori": {
        "pattern": "〜というより",
        "ja_concept": "「〜というより」は、目の前の物事や人の性質を表現する際、提示されたAという言葉よりも、Bという言葉で表現する方が「より適切で事実に近い」と訂正・言い換える表現です。「AというよりむしろBだ」という意味になります。",
        "ja_usage": "接続は「名詞・形容詞・動詞の普通形＋というより」となります（例：可愛いというより派手だ）。直感的かつ日常会話で非常に役立つ言い換え表現です。",
        "en_concept": "The pattern '〜というより' (toiuyori) means 'rather than...' or 'more than...'. It is used to refine or correct a description, stating that term B is more accurate and appropriate to the situation than term A.",
        "en_usage": "It connects directly to nouns, verbs, or adjectives. It allows the speaker to pivot away from a simple description and provide a more precise, customized observation (e.g., 'It's not that she's cute, it's rather that she's flashy')."
    },
    "kawarini": {
        "pattern": "〜代わりに / 〜に代わって",
        "ja_concept": "「〜代わりに / 〜に代わって」は、「〜をしないで、別の選択肢を選ぶ」「ある人の代理としてその人の権利や義務を代わりに果たす」という代替や代償、あるいは代理・交換を表す文法表現です。",
        "ja_usage": "接続は「動詞の辞書形＋代わりに」「名詞＋の代わりに / 名詞＋に代わって」となります。英語の'instead of'や'on behalf of'に対応する非常に汎用性の高い表現です。",
        "en_concept": "The patterns '〜代わりに' and '〜に代わって' translate to 'instead of...', 'in place of...', or 'on behalf of...'. They represent substitution, compensation, or active representation of another person.",
        "en_usage": "They connect to the dictionary form of verbs or nouns with 'の' (for 代わりに) or directly with 'に代わって' (for nouns). They are highly effective for establishing alternative arrangements or delegate actions."
    },
    "nikaketeha": {
        "pattern": "〜にかけては / 〜にかけて",
        "ja_concept": "「〜にかけては / 〜にかけて」は、「その特定のスキルや分野に関して言えば、自分が一番だ / 他の誰にも負けない」と、特定能力に対する絶対的な自信や高い評価を表す表現、あるいは時間や場所の範囲（〜から〜にかけて）を表す表現です。",
        "ja_usage": "接続は「名詞＋にかけては」または「名詞＋から＋名詞＋にかけて」となります。スキルを表す場合は後件には、右に出る者いない、一番だ、誰にも負けないといった、対象を極めて高く称賛する表現が必須となります。",
        "en_concept": "The patterns '〜にかけては' and '〜にかけて' mean 'when it comes to...' or 'from... to...' (for time/space scope). When referring to skills, they highlight that the subject has absolute superiority in that specific domain.",
        "en_usage": "They connect directly to nouns. They indicate that someone is unmatched in a particular domain or outline a continuous physical or temporal span."
    },
    "nikotaete": {
        "pattern": "〜に応えて",
        "ja_concept": "「〜に応えて」は、周囲からの要望、期待、声援、質問などの熱意あるアプローチに対して、「その気持ちに報いるように / その期待に沿うように行動する」という感謝や責任感を込めた表現です。",
        "ja_usage": "接続は「名詞＋に応えて」となります。要望（リクエスト）、期待、熱意といった、他者から寄せられる強いメッセージ性を帯びた名詞と強く結びつきます。",
        "en_concept": "The pattern '〜に応えて' (ni kotaete) means 'in response to...' or 'answering to...'. It is used when an action is taken to satisfy, fulfill, or honor the expectations, requests, cheers, or demands of others.",
        "en_usage": "It connects to emotionally-charged nouns (e.g., 'requests', 'expectations', 'support'). It emphasizes the active, responsible, or grateful response of the subject to meet those high hopes."
    },
    "womotonishite": {
        "pattern": "〜をもとにして",
        "ja_concept": "「〜をもとにして」は、ある素材、データ、体験、実話などの「ベースとなる原材料」を出発点として、新しい作品や製品を創作・構築することを示す表現です。形がないアイデアや体験から何かを生み出す文脈で使われます。",
        "ja_usage": "接続は「名詞＋をもとにして」となります。主に小説、映画、製品設計、新アイディアなどを「実話や過去のデータ」から形作る場合に使用されます。",
        "en_concept": "The pattern '〜をもとにして' (wo moto ni shite) means 'based on...' or 'created from...'. It indicates that a certain raw material, real experience, historical data, or factual story was used as the fundamental basis to create a new creative work.",
        "en_usage": "It connects to nouns. It is most commonly applied in artistic, legal, or industrial design contexts where an inspiration or concrete record is transformed into a novel, film, or new concept."
    },
    "nimotozuite": {
        "pattern": "〜に基づいて",
        "ja_concept": "「〜に基づいて」は、法律、事実、データ、方針といった「強固な基準や客観的な根拠」に厳格に従って行動する際に用いる非常に論理的で硬い表現です。主観的な体験ではなく、公的・科学的ルールに基づきます。",
        "ja_usage": "接続は「名詞＋に基づいて」となります。学術論文、ビジネス報告書、法的判断などで、行動の絶対的な根拠を明示するために必須の表現です。",
        "en_concept": "The pattern '〜に基づいて' (ni motozuite) translates to 'based on...' or 'in accordance with...'. It indicates that an action, decision, or system is strictly guided by objective standards, facts, data, laws, or guidelines.",
        "en_usage": "It connects to nouns. It carries a highly logical, formal, and authoritative tone, making it ideal for legal, academic, and business records rather than personal or emotional deductions."
    },
    "nisotte": {
        "pattern": "〜に沿って",
        "ja_concept": "「〜に沿って」は、川や線路などの「物理的な線状のもの」から外れないように進むこと、あるいはマニュアルや計画などの「あらかじめ決められた基準・ルール」に従って忠実に行動することを表します。",
        "ja_usage": "接続は「名詞＋に沿って」となります。「川に沿って歩く」といった物理的移動から、「マニュアルに沿って作業する」といった抽象的な規則厳守まで幅広く用いられます。",
        "en_concept": "The pattern '〜に沿って' (ni sotte) means 'along...' or 'in accordance with...'. It describes either physically moving parallel to a linear path (like a river or street) or abstractly aligning one's actions with a plan, guideline, or instruction.",
        "en_usage": "It connects to nouns. It highlights that the subject is tracing a pre-existing path or strictly sticking to a structured, linear guide without straying or improvising."
    },
    "karashite": {
        "pattern": "〜からして",
        "ja_concept": "「〜からして」は、対象を構成する様々な要素のうち、最も「基本的で小さな第一の特徴」を一つだけ取り上げて、「その一部でさえこうなのだから、全体は言うまでもなく〜だ」と極端な推論や評価を下す表現です。ネガティブな評価でよく使われます。",
        "ja_usage": "接続は「名詞＋からして」となります。壁の色、話し方、態度などの『小さな手掛かり』を根拠にして、全体のネガティブな印象（不気味、失礼、不可能など）を主張します。",
        "en_concept": "The pattern '〜からして' (karashite) means 'judging from even...' or 'starting with...'. It selects a single, basic, or minor detail and suggests that because even this basic part is bad or extreme, the rest of the subject must be as well.",
        "en_usage": "It connects to nouns. It is widely used to express dissatisfaction, suspicion, or negative evaluation (e.g., 'Creepy, judging even just from the color of the walls')."
    },
    "toshitara": {
        "pattern": "〜としたら / 〜たところで",
        "ja_concept": "「〜としたら」は仮に「事実とは異なる状況、あるいは未知の状況」が真実であると仮定した場合の推論を表し、「〜たところで」は仮にその動作を行っても「無駄である / 期待される効果がない」と不利益や無駄を表す文法です。",
        "ja_usage": "接続は「普通形＋としたら」「動詞のた形＋ところで」となります。仮定の話を展開し、そこから生じる帰結や futility（無駄）を後件で強く主張します。",
        "en_concept": "The patterns '〜としたら' (toshitara) and '〜たところで' (ta tokoro de) are hypothetical conditional expressions. 'としたら' establishes a 'what if' scenario, while 'たところで' emphasizes that even if that scenario is realized, it is completely futile or has no effect.",
        "en_usage": "They connect to plain form or verb 'た' form. They explore hypothetical results, with 'たところで' specifically warning that the attempt will end up in vain."
    },
    "karamiruto": {
        "pattern": "〜から見ると",
        "ja_concept": "「〜から見ると」は、ある特定の人物の「視点・立場」からその状況を評価したり判断したりする際に用いられる表現です。自分がその人の視座に立って冷静に分析する際に効果的です。",
        "ja_usage": "接続は「名詞＋から見ると」となります。「から言えば」「からすると」と類似していますが、「見ると」は『視覚的な評価・視点』によりフォーカスしています。",
        "en_concept": "The pattern '〜から見ると' (kara miru to) means 'seen from the perspective of...' or 'judging from...'. It evaluates a situation through the unique lens, viewpoint, or standards of a specific target.",
        "en_usage": "It connects directly to nouns. It emphasizes that while a situation might seem fine to one person, when analyzed from the standpoint of another (e.g., 'From the customer's perspective'), it has clear flaws."
    },
    "rashii": {
        "pattern": "〜らしい / 〜とのことだ",
        "ja_concept": "「〜らしい」は、確かな根拠（天気予報、噂、ニュースなど）に基づき、「〜のようだ / どうやら〜らしい」と客観的な推量を述べる表現です。また、名詞に付いて「男らしい」「春らしい」と、その名詞に最もふさわしい典型的な性質を備えていることを表す役割もあります。",
        "ja_usage": "接続は「動詞・形容詞・名詞の普通形＋らしい」となります。客観的な情報を元にした推量として、JLPT N3試験でも極めて高い頻度で出題されます。",
        "en_concept": "The pattern '〜らしい' (rashii) has two major functions: it serves as an objective conjecture ('it seems that...') based on external sources, or it attaches to nouns to mean 'typically displaying all the ideal qualities of...' (e.g., masculine, spring-like).",
        "en_usage": "It connects directly to plain forms or nouns. In weather forecasts or hearsay, it communicates that the speaker has a reliable source backing their soft, highly objective deduction."
    },
    "tsuite": {
        "pattern": "〜について / 〜に際して / 〜に関して",
        "ja_concept": "「〜について」や「〜に関して」は考える・話す対象や分野を表し、「〜に際して」は特別な行事や物事を開始する際の前段を表します。",
        "ja_usage": "接続は「名詞＋について/に関して/に際して」となります。「〜について」よりも「〜に関して」の方がより硬く広いトピックに使用されます。",
        "en_concept": "The patterns '〜について' (ni tsuite - about), '〜に関して' (ni kanshite - regarding/concerning), and '〜に際して' (ni saishite - on the occasion of) mark thematic targets or context settings.",
        "en_usage": "They connect directly to nouns. While 'について' represents a direct topic, 'に関して' encompasses a broader sphere of related elements, suitable for research and surveys."
    },
    "kotonishiteiru": {
        "pattern": "〜ことにしている / 〜ことになっている",
        "ja_concept": "「〜ことにしている」は自分自身の意志による自主習慣を表し、「〜ことになっている」は自分以外の周囲のルール、社会秩序、スケジュールなどによって「決定されている事実や予定」を表します。",
        "ja_usage": "接続は共に「動詞の辞書形・ない形」に繋がります。意志決定の主体が自分自身（〜にする）か、他者や外部（〜になる）かによって明確に区別されます。",
        "en_concept": "The patterns '〜ことにしている' (habit of choice) and '〜ことになっている' (scheduled/ruled by others) are essential habit/rule markers. 'doing' highlights active self-discipline, whereas 'becoming' points to rules, laws, or pre-arranged schedules.",
        "en_usage": "They connect to dictionary or negative forms of verbs. They help clarify whether an action is driven by personal discipline or external administrative requirements."
    },
    "tsuiden": {
        "pattern": "〜ついでに / 〜を契機に / 〜をきっかけに",
        "ja_concept": "「〜ついでに」は主目的の行動Aの機会を利用して手軽な別の行動Bも並行して行うことを表し、「〜を契機に / 〜をきっかけに」はある歴史的な出来事や転機Aから新しく大きな変化Bが始まることを表します。",
        "ja_usage": "接続は「名詞＋のついでに」「名詞＋を契機に」となります。日常生活の軽い併行処理（ついでに）と、人生の大きな転換点（契機に）で明確に使い分けます。",
        "en_concept": "The patterns '〜ついでに' (while doing...) and '〜を契機に/をきっかけに' (using... as a turning point) represent opportunism and catalyst-driven changes. 'ついでに' is for simple multitasking, while 'を契機に' details a grand paradigm shift in life or history.",
        "en_usage": "They connect to nouns or plain verbs. They highlight relationships of time and opportunity between two actions."
    },
    "bakarini": {
        "pattern": "〜ばかりに / 〜ばかりだ",
        "ja_concept": "「〜ばかりに」はたった一つのミスのせいで非常に悪い結果を被った後悔を表し、「〜ばかりだ」はある一方的な傾向（減少する、悪化するなど）がずっと継続していることを表します。",
        "ja_usage": "接続は「普通形＋ばかりに」「動詞辞書形＋ばかりだ」となります。どちらも望ましくないネガティブな事実や感情と結びつきやすい文法です。",
        "en_concept": "The patterns '〜ばかりに' (solely due to X, regret) and '〜ばかりだ' (keeps on Y, negative trend) emphasize negative causation or unidirectional progression. 'ばかりに' highlights regret over a small error, while 'ばかりだ' details a continuous downward slope.",
        "en_usage": "They attach to plain forms and dictionary forms. They show the emotional gravity of regret or the natural progression of negative changes."
    },
    "mama": {
        "pattern": "〜まま / 〜っぱなし",
        "ja_concept": "「〜まま」は以前の動作の結果が残っている状態を表し、「〜っぱなし」は当然行うべき後始末（片付けなど）をしないで放置している不満を表します。",
        "ja_usage": "接続は「た形＋まま」「動詞のます形（ステム）＋っぱなし」となります（例：開けっぱなしにする）。「っぱなし」は批判や不快感を伴います。",
        "en_concept": "The patterns '〜まま' (mama - in the state of) and '〜っぱなし' (ppanashi - left on/kept doing) represent persistence of states, with 'っぱなし' carrying a critical nuance of negligence.",
        "en_usage": "They attach to past tense 'た' verbs (for まま) or the 'ます' stem of verbs (for っぱなし). Use 'っぱなし' when criticizing someone for leaving a machine running or forgetting to clean up."
    },
    "nisuginai": {
        "pattern": "〜にすぎない",
        "ja_concept": "「〜にすぎない」は、その対象が「ただそれだけであり、それ以上の高い価値や重要性はまったくない」と低く評価・制限する文法表現です。「単に〜に過ぎない」と強調して使われることが多いです。",
        "ja_usage": "接続は「名詞・動詞・形容詞の普通形＋にすぎない」となります。過大評価を戒めたり、謙遜したり、あるいは冷酷に価値の低さを宣告する場面で選ばれます。",
        "en_concept": "The pattern '〜にすぎない' (ni suginai) translates to 'nothing more than...', 'merely...', or 'only...'. It is used to minimize the value, status, or importance of something, indicating it does not exceed a very simple or low limit.",
        "en_usage": "It connects directly to nouns, verbs, or adjectives. It carries an objective, slightly critical, or humble tone, reminding the listener that the subject should not be overestimated."
    },
    "niyotte": {
        "pattern": "〜によって / 〜につれて / 〜にしたがって / 〜に伴って",
        "ja_concept": "これらの文法は比例変化や随伴事実を表します。「〜につれて / 〜にしたがって」は一方が変化するのに伴って他方も変化する比例関係を表し、「〜によって」は原因や手段、多様性を表し、「〜に伴って」は重大な随伴変化を表します。",
        "ja_usage": "接続は名詞、または動詞の辞書形に繋がります。いずれも高度な社会変化、科学現象、論理関係を対比して語るために必須の表現です。",
        "en_concept": "The patterns '〜によって', '〜につれて', '〜にしたがって', and '〜に伴って' relate to proportional changes or correlations, meaning 'by', 'as... changes', 'along with', or 'accompanied by'. 'につれて' and 'にしたがって' detail smooth parallel change, while 'に伴って' highlights significant accompanying shifts.",
        "en_usage": "They connect to nouns or dictionary verbs. They provide academic and logical weight when describing evolving physical or socioeconomic trends."
    },
    "beki": {
        "pattern": "〜べき / 〜べきではない",
        "ja_concept": "「〜べきだ / 〜べきではない」は、道徳的・社会的常識、あるいは論理的な観点から判断して「当然〜するべきだ / 〜してはいけない」と話し手の強い義務的主張を述べる表現です。法律などの強制ルールではなく、個人の良識に基づく主張です。",
        "ja_usage": "接続は「動詞の辞書形＋べきだ」となります（※するは「すべき」になります）。強い忠告や自省の言葉として使われます。",
        "en_concept": "The pattern '〜べきだ / 〜べきではない' (beki / beki de wa nai) means 'should' or 'should not'. It expresses a strong moral, social, or logical duty based on common sense, rather than representing a strict legal codex.",
        "en_usage": "It connects to the dictionary form of verbs (with the classic exception 'する' changing to 'すべき'). It conveys advice, self-reflection, or general ethical guidelines."
    },
    "uchini": {
        "pattern": "〜うちに",
        "ja_concept": "「〜うちに」は、「ある状態が変化する前に（今がチャンスなので）〜してしまおう」という時間的制限や好機を表す表現、あるいは「〜している間に、意識せずに自然と状態が変わってしまった」という変化の過程を表します。",
        "ja_usage": "接続は「動詞の辞書形・ている形・ない形＋うちに」「い形容詞＋うちに」「な形容詞＋な＋うちに」「名詞＋の＋うちに」となります。時間的な猶予のなさを意識させる表現です。",
        "en_concept": "The pattern '〜うちに' (uchi ni) means 'while...' or 'before... changes'. It either highlights taking advantage of a temporary opportunity before the state shifts (e.g., 'while it is hot') or details a state naturally changing during an action.",
        "en_usage": "It attaches to verbs, adjectives, or nouns with 'の'. It signals that once the current window closes, executing the same action will become highly difficult or impossible."
    },
    "aidani": {
        "pattern": "〜間に / 〜あいだに",
        "ja_concept": "「〜間に」は、ある一定の継続的な状態や期間（A）の最中、その期間内の「ある一瞬（点）」に別の動作や変化（B）が起こることを表す表現です。これに対し、「〜間（あいだ）」は、期間Aの間ずっと期間Bの状態が並行して継続していることを表します。",
        "ja_usage": "接続は「名詞＋の間に」「動詞の辞書形・ている形・ない形＋間に」となります。動作Bが瞬間的・一回的な動作である点が大きな特徴です。",
        "en_concept": "The pattern '〜間に' (aida ni) means 'while...' or 'during the time when...'. It specifies that a single, brief action (B) takes place at some point within a continuous timeframe or state (A). This contrasts with '〜間' (aida), which means the entire duration is filled with parallel action.",
        "en_usage": "It connects to nouns with 'の' or to verbs in the dictionary, 'ている', or 'ない' forms. The core distinction is that B must be a single specific action rather than a continuous state."
    },
    "nisakidatte": {
        "pattern": "〜に先立って",
        "ja_concept": "「〜に先立って」は、新しいプロジェクトや行事などの大きな開始を前にして、「それに先立ち、まず〜の準備や手続きを行う」と述べる硬い文法表現です。公式行事の準備などに使われます。",
        "ja_usage": "接続は「名詞＋に先立って」または「動詞の辞書形＋に先立って」となります。「〜の前に」よりも格段にフォーマルで、公的なビジネス手続きやセレモニーの文脈で活躍します。",
        "en_concept": "The pattern '〜に先立って' (ni sakidatte) means 'prior to...', 'before starting...', or 'in advance of...'. It is a formal expression used to state that key preparations or prerequisites are being completed right before a major event.",
        "en_usage": "It connects to nouns or the dictionary form of verbs. It is strictly reserved for business projects, international conferences, or ceremonies, indicating organized planning."
    },
    "sae": {
        "pattern": "〜さえ / 〜さえ〜ば",
        "ja_concept": "「〜さえ」は、最も極端な例（ひらがな、子供、名前など）を取り上げて、「そのような極端なものでさえ〜なのだから、他のものは言うまでもなく〜だ」と強調する文法表現です。また、「〜さえ〜ば」の形で最低条件を表します。",
        "ja_usage": "接続は「名詞＋さえ」となります。主語を強調する際は助詞の「が」や「を」が省略されて「名詞＋さえ」となり、否定文と伴うと「〜すらできない」という不可能性を際立たせます。",
        "en_concept": "The particle '〜さえ' (sae) means 'even...'. It isolates an extreme case (e.g., 'even a child', 'even hiragana') to show that because this extreme level is achieved or failed, all other logical cases are obvious.",
        "en_usage": "It directly attaches to nouns, replacing 'が' or 'を'. In negative sentences, it dramatically highlights a severe limitation (e.g., 'cannot even read hiragana'), emphasizing extreme difficulty."
    },
    "kirenai": {
        "pattern": "〜きれない",
        "ja_concept": "「〜きれない」は、量が多すぎるなどの理由で「最後まで完全にやり終えることができない / 終わらない」という限界を表す表現です。動詞の「きる（完遂する）」の可能否定形です。",
        "ja_usage": "接続は「動詞のます形（ステム）＋きれない」となります（例：食べきれない、使いきれない、数えきれない）。日常からビジネスまで、容量や限界を伝えるのに最適です。",
        "en_concept": "The pattern '〜きれない' (kirenai) means 'cannot finish doing...' or 'unable to complete X to the end' due to the sheer volume, quantity, or physical limits of the task.",
        "en_usage": "It attaches to the verb's 'ます' stem (e.g., 食べきれない - cannot finish eating because of too much food). It focuses on volume-based limits rather than simple personal inability."
    },
    "nihanshite": {
        "pattern": "〜に反して / 〜に反する",
        "ja_concept": "「〜に反して」は、周囲の期待、予想、計画、規則などとは「全く対照的に、逆の結果になってしまった」と、驚きや不満を込めて対照的な事実を述べる際に使われます。",
        "ja_usage": "接続は「名詞＋に反して」となります。主に「予想」「期待」「意向」「規則」などの単語と強固に結びつき、結果がそれらの想定を覆したことをダイナミックに主張します。",
        "en_concept": "The pattern '〜に反して' (ni hanshite) means 'contrary to...', 'against...', or 'in opposition to...'. It highlights that the final result completely defied expectations, predictions, rules, or parental wishes.",
        "en_usage": "It connects to nouns like 'expectation', 'prediction', or 'rules'. It emphasizes a stark contrast or surprising twist between what was anticipated and what actually occurred."
    },
    "koso": {
        "pattern": "〜こそ",
        "ja_concept": "「〜こそ」は、他の選択肢を明確に排除して、「これこそがまさに、自分が一番言いたい主役である」と非常に強く感情的に主張する表現です。強い後悔や、今年こそはという強い決意などで多用されます。",
        "ja_usage": "接続は「名詞＋こそ」または「理由（から/ため）＋こそ」となります（例：今年こそ合格する）。通常の強調（も、さえ）よりも、主観的な熱意やターゲットへのフォーカスが際立ちます。",
        "en_concept": "The particle '〜こそ' (koso) means 'precisely', 'specially', or 'definitely'. It is used to isolate a single noun or reason and give it intense focus, discarding all other candidates to show strong passion or resolution.",
        "en_usage": "It attaches directly to nouns or clauses. It is highly popular in expressions of firm resolve (e.g., 'This year for sure, I want to pass!') or clarifying the core reason of an action."
    },
    "kagiri": {
        "pattern": "〜限り / 〜かぎり",
        "ja_concept": "「〜限り」は、特定の範囲や時間的制限（限界）を設定し、「その条件が成立している範囲内においては、ずっと〜である」と状況の制限や定義を示す文法表現です。",
        "ja_usage": "接続は「動詞の辞書形・ている形＋限り」「名詞＋である限り」となります。「私が生きている限り」など、境界線を厳しく引いてその中の持続性を表現します。",
        "en_concept": "The pattern '〜限り' (kagiri) means 'as long as...', 'as far as...', or 'to the extent that...'. It draws a strict boundary around a condition, stating that within these limits, a certain rule or state is absolutely maintained.",
        "en_usage": "It connects to plain verbs or Noun + である. It is commonly used to express absolute limits or dynamic conditions (e.g., 'As long as I am alive, I will protect this company')."
    },
    "nishiteha": {
        "pattern": "〜にしては / 〜わりに",
        "ja_concept": "「〜にしては」および「〜わりに」は、一般的・標準的な基準（子供、初めて、高い靴など）から予測される結果とは「明らかに不釣り合いで、意外な結果である」と評価や感想を述べる表現です。",
        "ja_usage": "接続は「名詞・動詞普通形＋にしては / わりに」となります（な形容詞は語幹＋な＋わりに）。期待を上回るポジティブな驚きにも、期待を下回る失望にも使えます。",
        "en_concept": "The grammar patterns '〜にしては' (ni shite wa) and '〜わりに' (wari ni) translate to 'for a...', 'considering that...', or 'considering...'. They point out a discrepancy between a general expectation associated with a standard (e.g., a child, a beginner) and the actual outcome.",
        "en_usage": "They connect to nouns or plain verbs (na-adjectives take 'な' before 'わりに'). They can highlight a pleasant surprise ('Great job, considering it is your first time') or a frustrating anomaly ('Expensive, yet breaks so easily')."
    },
    "nishitemo": {
        "pattern": "〜にしても / 〜にしても〜にしても",
        "ja_concept": "「〜にしても」は、「仮に〜としても、自分の判断は変わらない」という譲歩、または「AにしてもBにしても」と例を挙げて全てに当てはまることを示す表現です。",
        "ja_usage": "接続は「普通形＋にしても」となります。「行くにしても行かないにしても」のように対立する例を並べることも多いです。",
        "en_concept": "The pattern '〜にしても' (nishitemo) means 'even if...' or 'whether A or B'. It functions either to concede a point while maintaining a standard, or to list contrasting options that yield the same result.",
        "en_usage": "It connects to plain forms or nouns. In listing (AにしてもBにしても), it asserts that regardless of which of the two paths is taken, the final judgment remains identical."
    },
    "nagara": {
        "pattern": "〜ながらも / 〜ながら",
        "ja_concept": "「〜ながら」は、2つの動作を並行して同時に行うこと（歩きながら話す）を表し、「〜ながらも」は「〜という状態であるのにもかかわらず、実際はそれと矛盾する行動を取る」という逆接・譲歩を表します。",
        "ja_usage": "接続は「動詞のます形（ステム）＋ながら」「形容詞・名詞＋ながらも」となります。行動の同時性と論理的矛盾を表現する重要なパターンです。",
        "en_concept": "The patterns '〜ながら' (while doing...) and '〜ながらも' (although/despite) are key transitional markers. 'ながら' coordinates simultaneous actions, while 'ながらも' introduces a logical contrast, showing a surprising attribute in spite of the core state.",
        "en_usage": "They connect to the 'ます' stem of verbs or directly to adjectives and nouns. They convey highly refined nuances of parallel progression or intellectual concession."
    },
    "kuseni": {
        "pattern": "〜くせに",
        "ja_concept": "「〜くせに」は、「〜という立場や状態であるにもかかわらず、実際はそれと矛盾する望ましくない行動や態度をとる」と、話し手の強い非難、不満、あるいは軽蔑の感情を込めて述べる文法表現です。自分自身の動作には使用できません。",
        "ja_usage": "接続は「動詞・形容詞の普通形＋くせに」「な形容詞＋な＋くせに」「名詞＋の＋くせに」となります。後件には、話し手にとって望ましくない批判的な内容が続きます。",
        "en_concept": "The grammar pattern '〜くせに' (kuse ni) means 'despite the fact that...' or 'although...', but always carries a strong tone of criticism, blame, dissatisfaction, or contempt from the speaker. It is never used for one's own actions.",
        "en_usage": "It connects to plain forms, na-adjectives with 'な', and nouns with 'の'. It highlights a sharp logical contradiction where the subject behaves in a way that is inappropriate or hypocritical given their status (e.g., 'Even though he's a doctor, he doesn't know about health')."
    },
    "karatoitte": {
        "pattern": "〜からといって",
        "ja_concept": "「〜からといって」は、「仮にAという一般的な理由があるからといって、だからといって必ずしもBだと言い切ることはできない / そうなるとは限らない」と、短絡的な判断を否定・戒める表現です。",
        "ja_usage": "接続は「普通形＋からといって」となります。文末は必ず部分否定の表現（〜とは限らない、〜わけではない、〜わけにはいかないなど）で結ばれます。",
        "en_concept": "The pattern '〜からといって' (karatoitte) means 'just because...', 'even if you say that...', or 'simply because...'. It serves to reject an oversimplified cause-and-effect belief, warning that Y is not always guaranteed by X.",
        "en_usage": "It attaches to plain forms. The sentence must conclude with a partial negation marker, such as '〜とは限らない' (not necessarily so) or '〜わけではない' (it's not that)."
    },
    "toieba": {
        "pattern": "〜といえば / 〜なら",
        "ja_concept": "「〜といえば」は話題から代表的な連想を展開し、「〜なら」は相手の発言や条件を仮定として受け止める表現です。",
        "ja_usage": "接続は「名詞＋といえば」「普通形＋なら」となります。「〜なら」の後ろにはアドバイスや勧誘、意志表明が続きます。",
        "en_concept": "The patterns '〜といえば' (speaking of...) and '〜なら' (if that is the case...) are fundamental topic pivots and conditional structures.",
        "en_usage": "They connect to nouns and plain forms. 'なら' accepts a context provided by the interlocutor and immediately uses it to offer advice, invitations, or strong personal intent."
    },
    "sueni": {
        "pattern": "〜末に / 〜すえに",
        "ja_concept": "「〜末に」は、長い時間悩んだり、苦労して何度も試行錯誤を繰り返した長いプロセスの最後に、「最終的な決断を下した、あるいは一つの結果にたどり着いた」と述べる表現です。結果は良いことにも悪いことにもなります。",
        "ja_usage": "接続は「動詞のた形＋末に」または「名詞＋の＋末に」となります（例：悩んだ末に、議論の末に）。長期にわたる苦闘を乗り越えた実感が強調されます。",
        "en_concept": "The pattern '〜末に' (sue ni) means 'after a long struggle of...', 'after much...', or 'in the end'. It details reaching a final, major decision or outcome only after undergoing a long, exhaustive, or difficult process.",
        "en_usage": "It attaches to past tense 'た' verbs or nouns with 'の'. It honors the extensive effort or mental struggle that took place prior to the resolution (e.g., 'After worrying for a long time, I finally chose')."
    },
    "agekuni": {
        "pattern": "〜あげくに / 〜挙げ句の果てに",
        "ja_concept": "「〜あげくに」は、長い時間苦労したり色々と迷った非常に長いプロセスの最後に、あろうことか「結局最悪の結果に終わってしまった / 残念な結末になった」と強い不満や徒労感を込めて語る表現です。",
        "ja_usage": "接続は「動詞のた形＋あげくに」「名詞＋の＋あげくに」となります。肯定的な結果には決して使えず、話し手の失望感や「時間の無駄だった」という嘆きを強調します。",
        "en_concept": "The pattern '〜あげくに' (ageku ni) means 'in the end...', 'after all that...', or 'after all that trouble, unfortunately...'. It describes a lengthy, exhausting process that ultimately resulted in a highly disappointing or worst-case outcome.",
        "en_usage": "It attaches to past tense 'た' verbs or nouns with 'の'. Unlike the neutral '末に', 'あげくに' strictly implies that the extensive struggle was entirely in vain and led to a frustrating loss."
    },
    "tehajimete": {
        "pattern": "〜て初めて",
        "ja_concept": "「〜て初めて」は、「それまでの日常では気づかなかった（体験していなかった）が、〜という新しい出来事を経験したことで、初めてその価値や真実を深く理解した」という目から鱗が落ちるような覚醒を表す表現です。",
        "ja_usage": "接続は「動詞のて形＋初めて」となります。単に「最初に〜した」という意味ではなく、「それから意識が変わった、新しい状況が始まった」という深い気づきをアピールします。",
        "en_concept": "The pattern '〜て初めて' (te hajimete) means 'only after doing X, did I realize...' or 'not until doing X, did Y start'. It represents a powerful moment of realization or awakening that was completely hidden until that experience took place.",
        "en_usage": "It connects to the 'te' form of verbs. It highlights a massive cognitive shift or new understanding gained purely through a specific milestone."
    },
    "ippouda": {
        "pattern": "〜一方だ",
        "ja_concept": "「〜一方だ」は、ある特定の状態変化（特に悪化、価格上昇、減少など）が、歯止めがかかることなく「ただひたすら一方通行で進行し続けている」ことを表す文法表現です。危機感を伝える際によく使われます。",
        "ja_usage": "接続は「動詞の辞書形＋一方だ」となります。変化を司る動詞（増える、減る、悪化する、高くなるなど）と強固に結びつき、現在進行形の変化の加速感を示します。",
        "en_concept": "The pattern '〜一方だ' (ippou da) means 'keeps on...', 'continues to...', or 'is constantly trended towards...'. It demonstrates that a specific unidirectional change (usually a negative trend like increasing prices, deteriorating health, or decreasing population) is proceeding without any sign of stopping.",
        "en_usage": "It attaches to the dictionary form of verbs of change. It conveys a strong sense of urgency, momentum, or warning about an escalating trend."
    },
    "temo": {
        "pattern": "〜ても / たとえ〜ても / いくら〜ても",
        "ja_concept": "「〜ても」は、「もし〜だとしても、結果は変わらない / 影響を受けない」という逆接の仮定条件、あるいは「どんなに〜だとしても」と程度を強調する表現です。",
        "ja_usage": "接続は動詞・形容詞の「て形」に繋がります（い形容詞：〜くても、な形容詞・名詞：〜でも）。「たとえ」や「いくら」と併用することで、仮定や程度の強調がさらに際立ちます。",
        "en_concept": "The pattern '〜ても' (temo) means 'even if...', 'no matter how...', or 'regardless of...'. It establishes a concessive conditional relationship where the outcome in the second clause remains unaffected by the condition in the first clause.",
        "en_usage": "It connects to the 'te' form of verbs and adjectives (e.g., 高くても - even if it is expensive, 雨でも - even if it rains). Pairing it with 'たとえ' (even if) or 'いくら' (no matter how much) intensifies the scale."
    },
    "keredomo": {
        "pattern": "〜けれども / 〜が / 〜だけど",
        "ja_concept": "「〜けれども」は、前件の事柄に対して、対立・矛盾する後件（しかし〜だ）を述べる逆接の接続助詞です。日常会話から比較的丁寧な対話まで幅広く使われ、「が」に比べて少し口語的な柔らかさを含みます。また、単に「が」のように前提や前置き（クッション言葉）を示す場合もあります。",
        "ja_usage": "接続は「動詞・形容詞・名詞の普通形＋けれども」となります（な形容詞・名詞には＋だけど/であるけれども）。逆接だけでなく、「〜ですが、〜」とお願いや質問を切り出す際のクッションとしても重要です。",
        "en_concept": "The conjunction '〜けれども' (keredomo) means 'but...', 'although...', or 'however...'. It is a versatile contrastive marker used to introduce a statement that logically conflicts with or qualifies the preceding clause.",
        "en_usage": "It attaches to plain forms of verbs, adjectives, and nouns. Besides its contrastive function, it is frequently employed in polite daily conversation as an introductory cushion to soften requests, questions, or invitations (e.g., 'Excuse me, but...')."
    },
    "noni": {
        "pattern": "〜のに",
        "ja_concept": "「〜のに」は、前件の事実から当然予想される結果とは異なる、あるいは矛盾する事実が後件で起こることを表す逆接の接続助詞です。話し手の「意外だ、納得がいかない、残念だ、不満だ」という感情的なニュアンスが強く含まれます。",
        "ja_usage": "接続は「動詞・形容詞の普通形＋のに」「な形容詞＋な＋のに」「名詞＋な＋のに」となります。後件には、話し手の意志、命令、提案、依頼などの表現は来ません。",
        "en_concept": "The particle '〜のに' (noni) is a strong contrastive conjunction meaning 'although...', 'despite...', or 'even though...'. It goes beyond a simple contrast by conveying the speaker's emotional reaction, such as surprise, frustration, or dissatisfaction.",
        "en_usage": "It connects to plain forms, with na-adjectives and nouns requiring 'な'. The final clause cannot contain the speaker's direct volition or commands."
    },
    "sou": {
        "pattern": "〜そう",
        "ja_concept": "「〜そう」は、目の前の状況や外見から直感的に「今にも〜しそうだ / 〜のように見える」と推測・判断する様態の表現です。",
        "ja_usage": "接続は「動詞のます形（ステム）＋そう」「い形容詞の語幹（いを取る）＋そう」「な形容詞の語幹＋そう」となります。見た目からの直感的な判断であるため、すでに確定している事実や過去の出来事には使えません。",
        "en_concept": "The suffix '〜そう' (sou) translates to 'looks like...', 'seems...', or 'about to...'. It expresses the speaker's immediate, intuitive judgment of a state or a highly likely near-future event based purely on visual observation.",
        "en_usage": "It attaches to the 'ます' stem of verbs or the stem of adjectives. It represents visual inference, so it cannot be used for known facts."
    },
    "okagede": {
        "pattern": "〜おかげで",
        "ja_concept": "「〜おかげで」は、誰かの助けやある原因によって「素晴らしい結果や好ましい事態」がもたらされたことを感謝や喜びを込めて表す文法表現です。",
        "ja_usage": "接続は「名詞＋の / 動詞・形容詞の普通形＋おかげで」となります。「せいで」とは対照的に、必ずポジティブな恩恵を被った結果に対して用いられます。",
        "en_concept": "The grammar pattern '〜おかげで' (okagede) means 'thanks to...' or 'owing to...'. It is used to express gratitude, appreciation, or happiness that a specific person, help, or cause brought about a highly positive or desirable outcome.",
        "en_usage": "It connects to nouns with 'の' or plain verbs and adjectives. It contrasts directly with '〜せいで' by focusing on positive benefits."
    },
    "tameni": {
        "pattern": "〜ために / 〜為には / 〜で（理由）",
        "ja_concept": "「〜ために」は、明確な目的の行動や、ある原因や理由によって（好ましくない）事態が発生した因果関係を表す文法表現です。また、助詞の「で」も同様に原因や理由を表します。",
        "ja_usage": "接続は「名詞＋の/で」「辞書形＋ために」などになります。客観的な理由や手段・目的を導入します。",
        "en_concept": "The patterns '〜ために' (tameni - in order to / because of) and '〜で' (de - by means of / due to) are central causal and purpose markers in Japanese syntax.",
        "en_usage": "They connect to nouns or plain form verbs. They outline either a strong target objective or specify a clear objective factor that triggered an event (e.g. flights cancelled due to weather)."
    },
    "hodo": {
        "pattern": "〜ば〜ほど / 〜ほど",
        "ja_concept": "「〜ば〜ほど」は、一方の程度が高まるのに比例して、他方の程度もますます高まっていくという比例的な変化を表す表現です。また、単独の「〜ほど」は「〜の程度が非常に高い / 〜くらい」と例示や上限を表します。",
        "ja_usage": "接続は「動詞・形容詞の仮定形（〜ば）＋辞書形＋ほど」となります（例：考えれば考えるほど）。日常的によく使され、相関関係を魅力的に語る際に効果的です。",
        "en_concept": "The structure '〜ば〜ほど' (ba... hodo) translates to 'the more..., the more...'. It highlights a proportional relationship where the increase in degree of one action directly drives a corresponding change in the other.",
        "en_usage": "It pairs the conditional 'ba' form with the dictionary form followed by 'hodo' (e.g., 読めば読むほど - the more you read, the more...). It is highly effective for illustrating evolutionary steps."
    },
    "toshite": {
        "pattern": "〜として",
        "ja_concept": "「〜として」は、立場、資格、役割、名目、種類などを明確に提示して、「その立場において〜する / 〜である」と規定する表現です。",
        "ja_usage": "接続は「名詞＋として」となります。「留学生として」「趣味として」など、その人が持っている特定の属性や役割をベースにして行動することを表現するのに最適です。",
        "en_concept": "The pattern '〜として' (toshitara) means 'as...', 'in the capacity of...', or 'as a...'. It establishes the qualification, role, status, viewpoint, or category under which someone acts or something is handled.",
        "en_usage": "It connects directly to nouns (e.g., 留学生として - as an international student). It is essential for defining roles."
    },
    "nioite": {
        "pattern": "〜において",
        "ja_concept": "「〜において」は、場所、時間、分野などの「〜で」という状況設定を格調高く表現する格式の高い文法です。口語の「で」に相当し、ビジネスや公式スピーチ、ニュース報道で多用されます。",
        "ja_usage": "接続は「名詞＋において」となります。個人的な日常会話ではなく、公のイベントや歴史的出来事、社会的活動などを説明する場面で選ばれます。",
        "en_concept": "The pattern '〜において' (ni oite) translates to 'in...', 'at...', or 'on the subject of...'. It is a formal, written equivalent of the particle 'で', indicating the exact location, time period, or domain where an activity or event takes place.",
        "en_usage": "It connects directly to nouns. It lends an authoritative, polished, and journalistic tone to statements, making it popular in news broadcasts and business reporting."
    },
    "wohajime": {
        "pattern": "〜をはじめ",
        "ja_concept": "「〜をはじめ」は、複数の要素の中から「最も代表的で重要な例」をまず一つ提示し、「それを筆頭に、他にも多くのものが〜だ」と全体を代表させて語る表現です。",
        "ja_usage": "接続は「名詞＋をはじめ」または「名詞＋をはじめとする＋名詞」となります。代表的な存在を称えたり、強調したりするスピーチなどで大いに役立ちます。",
        "en_concept": "The pattern '〜をはじめ' (wo hajime) means 'starting with...' or 'including... first and foremost'. It singles out the most prominent, representative, or leading example from a group, demonstrating that the rest follow its trend.",
        "en_usage": "It connects to nouns. It is frequently seen in speeches, reports, and marketing pitches to pay tribute to a leading figure or highlight a primary component."
    },
    "womegutte": {
        "pattern": "〜をめぐって",
        "ja_concept": "「〜をめぐって」は、ある対立するテーマや問題（遺産、領土、新計画など）を中心に置いて、「その周囲で複数の人々が議論したり、争ったり、噂し合ったりしている」という議論や対立の構図を描写する表現です。",
        "ja_usage": "接続は「名詞＋をめぐって」となります。後件には、対立、議論、競争、噂などの「複数の主体が関与する社会的活動」を表す動詞が続きます。",
        "en_concept": "The pattern '〜をめぐって' (wo megutte) means 'around...', 'concerning...', or 'disputing over...'. It centers on a controversial issue (like heritage, territory, or reforms) and describes how multiple parties are arguing, debating, or competing surrounding it.",
        "en_usage": "It connects to nouns. The following verbs naturally involve collective social interaction, such as 'dispute', 'debate', 'rumor', or 'compete', capturing a multi-sided conversation."
    },
    "nukide": {
        "pattern": "〜抜きで",
        "ja_concept": "「〜抜きで」は、「本来あるべきもの、または当然含まれるべきもの（冗談、お世辞、わさびなど）を入れないで、排除して何かを行う」という状態を表す文法表現です。",
        "ja_usage": "接続は「名詞＋抜きで」または「名詞＋抜きにしては」となります。儀礼的な要素を省いて、より本質的・現実的な対話や取引を行う際によく使われます。",
        "en_concept": "The pattern '〜抜きで' (nuki de) means 'without...', 'leaving out...', or 'skipping...'. It indicates performing an action by intentionally removing or excluding a component that is normally expected (e.g., jokes, flattery, wasabi).",
        "en_usage": "It connects directly to nouns. It is highly expressive for stripping away superficial elements to get straight to the core of a matter."
    },
    "nihokanaranai": {
        "pattern": "〜にほかならない",
        "ja_concept": "「〜にほかならない」は、「それ以外の理由や原因は絶対にあり得ない、まさにこれだけが唯一の理由である」と、話し手の強い断定や確信を表明する表現です。",
        "ja_usage": "接続は「名詞＋にほかならない」「動詞・形容詞普通形＋からにほかならない」となります。主観的に特定の真因をクローズアップして、力強くアピールしたい論文やスピーチで効果的です。",
        "en_concept": "The pattern '〜にほかならない' (ni hoka naranai) translates to 'is nothing other than...', 'is none other than...', or 'is purely because...'. It serves as a powerful assertion to declare that there is absolutely no other explanation or cause.",
        "en_usage": "It connects to nouns or 'because' clauses (からにほかならない). It adds massive academic weight and conviction to the speaker's core argument."
    },
    "nominarazu": {
        "pattern": "〜のみならず",
        "ja_concept": "「〜のみならず」は、「〜だけでなく、さらにそれ以上の範囲にも及ぶ」と範囲の拡大を表す非常に硬い文法表現です。日常会話の「〜だけでなく」の書き言葉・フォーマル版です。",
        "ja_usage": "接続は「名詞・動詞・形容詞の普通形＋のみならず」「な形容詞である＋のみならず」となります。後件には、前件と同等かそれ以上にインパクトのある事実が続きます。",
        "en_concept": "The pattern '〜のみならず' (nominarazu) translates to 'not only... but also...'. It is a formal, written equivalent of '〜だけでなく', indicating that the scope of a situation extends far beyond the initial boundary.",
        "en_usage": "It connects to plain forms or nouns. It is ideal for news reports, essays, and official presentations to expand the scale of a positive achievement or a negative crisis."
    },
    "tokorodatta": {
        "pattern": "〜ところだった",
        "ja_concept": "「〜ところだった」は、もう少しである望ましくない事態（事故、大遅刻、致命的なミスなど）が発生する極めて直前の段階まで行ったが、「幸いにもそうならずに済んだ」と胸をなでおろす表現です。",
        "ja_usage": "接続は「動詞の辞書形＋ところだった」となります。「危うく」「もう少しで」といった副詞と非常によく一緒に使われ、安堵や冷や汗をかくようなニュアンスを含みます。",
        "en_concept": "The pattern '〜ところだった' (tokoro datta) means 'was on the verge of...' or 'was just about to...'. It indicates that a highly undesirable event (e.g., an accident, a critical failure) almost occurred, but fortunately, it was avoided at the very last second.",
        "en_usage": "It connects to the dictionary form of verbs. It is frequently accompanied by adverbs like '危うく' (narrowly) or 'もう少しで' (almost) to emphasize a sigh of relief."
    },
    "teirai": {
        "pattern": "〜て以来 / 以来",
        "ja_concept": "「〜て以来」は、過去のある特定の出来事Aがあってから、「今日までの長い期間、ずっと同じ状態Bが継続している」という継続性を表す表現です。比較的最近のことではなく、ある程度まとまった過去の時点から現在までを指します。",
        "ja_usage": "接続は「動詞のて形＋以来」または「名詞＋以来」となります。それ以降、生活習慣や人間関係などがガラリと変わった状態が今も続いていることを強調します。",
        "en_concept": "The pattern '〜て以来' (te irai) means 'since...' or 'ever since...'. It states that since a key event occurred in the past, a specific state or condition has continued uninterrupted all the way to the present.",
        "en_usage": "It connects to the 'te' form of verbs or directly to nouns. It highlights a permanent or long-term change in lifestyle, habits, or relationships triggered by that turning point."
    },
    "totanni": {
        "pattern": "〜たとたんに",
        "ja_concept": "「〜たとたんに」は、ある動作や変化が完了した直後（ほぼ同時）に、予想外の別の事態や変化が急激に発生したことを表す表現です。話し手の驚きや意外性のニュアンスが強く含まれます。",
        "ja_usage": "接続は「動詞のた形＋とたんに」となります。後件には、話し手自身の意志的な行動（〜しよう、〜するつもりだなど）は来ず、自然発生的な変化や驚くべき事実が続きます。",
        "en_concept": "The pattern '〜たとたんに' (ta totan ni) means 'just as...' or 'the moment that...'. It indicates that immediately after an action (A) is completed, an unexpected and sudden event or state (B) takes place.",
        "en_usage": "It connects to the past tense 'た' form of verbs. The following clause cannot contain the speaker's conscious decision or command; it must be a sudden, spontaneous occurrence that causes surprise."
    },
    "shidai": {
        "pattern": "〜次第",
        "ja_concept": "「〜次第」は、「〜したら、準備ができたらすぐに次の行動を起こす」という即時性を表す硬い表現です。ビジネスの取引や業務連絡で非常に多用されます。また、「〜次第で」の形で「〜によって決定される」という依存関係も表します。",
        "ja_usage": "接続は「動詞のます形（ステム）＋次第」となります。後件には、過去の事実ではなく、これから行う予定の「話し手の意志的な行動」が続きます。",
        "en_concept": "The pattern '〜次第' (shidai) means 'as soon as...' or 'depending on...'. In its temporal usage, it asserts that the speaker will immediately execute a secondary action the moment the prerequisite is fulfilled.",
        "en_usage": "It attaches to the 'ます' stem of verbs. It is a highly polite, business-oriented structure used to assure clients or colleagues of prompt follow-up actions once a condition is met."
    },
    "niojite": {
        "pattern": "〜に応じて",
        "ja_concept": "「〜に応じて」は、相手の要望、予算、体力、年齢、状況などの変化に合わせて、「それに対応するように適切な変化を加えたり、決定を下したりする」という柔軟な適応を表す表現です。",
        "ja_usage": "接続は「名詞＋に応じて」となります。一律ではなく、個別の条件に合わせてカスタマイズする文脈で力を発揮します。",
        "en_concept": "The pattern '〜に応じて' (ni ojite) means 'in accordance with...', 'depending on...', or 'adapting to...'. It describes adjusting, customizing, or varying one's actions to perfectly fit changing requirements, budgets, age levels, or physical capacities.",
        "en_usage": "It connects directly to nouns. It emphasizes flexibility and tailored responses rather than rigid, one-size-fits-all policies."
    },
    "totomoni": {
        "pattern": "〜とともに",
        "ja_concept": "「〜とともに」は、「〜と一緒に（共同行動）」あるいは「〜の変化に伴って他方も変化する（同時変化）」、さらには「Aであると同時にBでもある（並存）」を表す非常に多機能で硬い表現です。",
        "ja_usage": "接続は「名詞＋とともに」または「動詞辞書形＋とともに」となります。公的なアナウンスや学術的表現で好まれます。",
        "en_concept": "The pattern '〜とともに' (to tomo ni) means 'along with...', 'together with...', or 'at the same time as...'. It handles multiple tasks: collaborative action, parallel proportional changes, or the simultaneous existence of two states.",
        "en_usage": "It connects to nouns or dictionary verbs. It is highly elegant, formal, and typical of written Japanese, formal declarations, and academic assessments."
    },
    "wotowazu": {
        "pattern": "〜を問わず",
        "ja_concept": "「〜を問わず」は、「〜という条件の良し悪しや差を全く問題にせず、関係なく一律に扱う」という絶対的な条件無視を表す硬い表現です。求人票やイベントの募集要項などで頻出します。",
        "ja_usage": "接続は「名詞＋を問わず」となります。年齢、性別、国籍、経験など、幅や対立のある概念を表す名詞と強く結びつきます。",
        "en_concept": "The pattern '〜を問わず' (wo towazu) translates to 'regardless of...', 'irrespective of...', or 'without questioning...'. It states that a rule, opportunity, or status applies unconditionally to all, paying zero attention to differences.",
        "en_usage": "It connects to nouns that represent broad categories (e.g., 国籍を問わず - regardless of nationality, 経験を問わず - regardless of experience). It is standard in recruitment flyers and official guidelines."
    },
    "wotsuujite": {
        "pattern": "〜を通じて / 〜を通して",
        "ja_concept": "「〜を通じて / 〜を通して」は、「〜を媒介・手段にしてある事柄を行う」こと（人、インターネットなどを通じる）、または「ある時間的期間の全体にわたってずっと同じ状態である」こと（一年を通じてなど）を表す表現です。",
        "ja_usage": "接続は「名詞＋を通じて/を通して」となります。単なる手段ではなく、仲介者やチャネルとしての存在、あるいは時間の継続性を格調高く表現します。",
        "en_concept": "The patterns '〜を通じて' (wo tsuujite) and '〜を通して' (wo tooshite) mean 'through...', 'via...', or 'throughout...' (a period of time). They are used either to mark a medium/intermediary through which something is achieved, or to declare that a condition holds true across an entire duration.",
        "en_usage": "They connect directly to nouns. They convey a formal and deliberate action or an uninterrupted temporal span, perfect for reports, travel advisories, and professional correspondence."
    },
    "mitaida": {
        "pattern": "〜みたいだ / 〜みたいに",
        "ja_concept": "「〜みたいだ」は、話し手の主観的な印象や推量、比喩（まるで〜のようだ）を表す非常にカジュアルな表現です。「〜ようだ」の口語形として日常会話で幅広く用いられます。",
        "ja_usage": "接続は「名詞・動詞・形容詞の普通形＋みたいだ」となります（な形容詞・名詞はそのまま接続）。比喩のときは「まるで」を伴うことが多いです。",
        "en_concept": "The pattern '〜みたいだ' (mitaida) means 'looks like...', 'seems like...', or 'just like...'. It is a casual, conversational equivalent of '〜ようだ', expressing metaphor or subjective judgment.",
        "en_usage": "It connects directly to the plain form of verbs and adjectives, and directly to nouns. It is highly colloquial and ideal for comparisons or guesses in informal dialogue."
    },
    "nikuaete": {
        "pattern": "〜に加えて / 加えて",
        "ja_concept": "「〜に加えて」は、「〜だけでなく、さらに追加で〜だ」と新しい情報を累積して説明する文法表現です。単なる並列ではなく、さらに状況が深刻化または充実する際によく使われます。",
        "ja_usage": "接続は「名詞＋に加えて」となります。「うえに」と似ていますが、「に加えて」は名詞の追加に強く結びついています。",
        "en_concept": "The pattern '〜に加えて' (ni kuwaete) means 'in addition to...' or 'besides...'. It stacks another related noun or fact to expand the list and reinforce the narrative.",
        "en_usage": "It connects directly to nouns. It is perfect for professional descriptions where one is listing extra requirements, features, or weather elements (e.g., strong wind on top of heavy rain)."
    },
    "nanka": {
        "pattern": "〜なんか / 〜なんて",
        "ja_concept": "「〜なんか」や「〜なんて」は、その対象を「大したことではない / 価値が低い」と謙遜・過小評価したり、あるいは「〜のようなものは信じられない / 意外だ」と強い驚きを表現する口語です。",
        "ja_usage": "接続は「名詞＋なんか」または「動詞・形容詞普通形＋なんて」となります。マイナスの感情や、謙遜のニュアンスを含みやすい言葉です。",
        "en_concept": "The particles '〜なんか' (nanka) and '〜なんて' (nante) translate to 'things like...' or 'such a thing as...'. They serve to downplay, dismiss, or express emotional disbelief about the subject.",
        "en_usage": "They connect to nouns or plain verbs. They are highly expressive and conversational, showing humility (when talking about oneself) or skepticism (when talking about wild rumors)."
    },
    "tabini": {
        "pattern": "〜たびに",
        "ja_concept": "「〜たびに」は、「〜するときはいつでも、毎回必ず〜という出来事が付随して起こる」と繰り返しの規則性を表す表現です。偶然起こることや自然現象には使いません。",
        "ja_usage": "接続は「動詞の辞書形＋たびに」または「名詞＋の＋たびに」となります。懐かしい曲を聞く、旅行へ行くなどの主体的なイベントに多く用いられます。",
        "en_concept": "The pattern '〜たびに' (tabi ni) means 'every time...' or 'whenever...'. It states that whenever action A occurs, action B naturally and inevitably happens as an accompanying event.",
        "en_usage": "It attaches to the dictionary form of verbs or Noun + の. It captures regular, repeated associations (e.g., 'Every time I hear this song, I remember my hometown') rather than random natural processes."
    },
    "kotoni": {
        "pattern": "〜ことに",
        "ja_concept": "「〜ことに」は、「非常に驚いたことに / 嬉しいことに」と、話し手が感じた主観的な感情を文頭で強調し、その感情をもたらした事実を後ろで説明する表現です。",
        "ja_usage": "接続は「動詞のた形 / い形容詞の普通形 / な形容詞＋な＋ことに」となります。感情を表す一部の語彙（驚く、嬉しい、残念、面白いなど）に強く接続します。",
        "en_concept": "The pattern '〜ことに' (koto ni) means 'to my surprise...', 'gladly...', or 'it is ~ that...'. It highlights the speaker's emotional response at the very beginning of the sentence before explaining the facts that caused it.",
        "en_usage": "It connects to the 'た' form of emotional verbs or adjectives (e.g. 驚いたことに - surprisingly, 嬉しいことに - happily). It frames the statement with the speaker's immediate subjective reaction."
    },
    "saichuuni": {
        "pattern": "〜最中に / 〜最中だ",
        "ja_concept": "「〜最中に」は、「ある動作がちょうど最も盛んに行われている真っ最中」に、それを遮るように「予期しない他の出来事が突然割り込んで起こった」ことを表します。",
        "ja_usage": "接続は「動詞のている形＋最中に」となります（例：話している最中に）。短い時間で割り込むイベントが後ろに来ます。",
        "en_concept": "The pattern '〜最中に' (saichuu ni) translates to 'in the middle of...' or 'at the height of...'. It indicates that while an activity is actively and intensely ongoing, an unexpected secondary event suddenly interrupts it.",
        "en_usage": "It connects to the 'ている' form of verbs or nouns with 'の'. It highlights disruption, so it is usually followed by a sudden interruption like a phone ringing or electricity cutting off."
    },
    "kiri": {
        "pattern": "〜きり",
        "ja_concept": "「〜きり」は、「過去にある動作Aを行って以来、その後は今日まで一度も期待される状態Bが起こっていない（〜したままだ）」という持続、または「それだけ（唯一）」という限定を表します。",
        "ja_usage": "接続は「動詞のた形＋きり」または「名詞＋きり」となります（例：行ったきり帰ってこない、二人きり）。限定と継続の強い意図を伝えます。",
        "en_concept": "The pattern '〜きり' (kiri) means 'ever since...' (with no subsequent change) or 'only / just' (representing strict limitation). It implies that since a past action was executed, the expected follow-up never materialized.",
        "en_usage": "It attaches to the 'た' form of verbs (e.g., 外に出たきり - went out and has not returned since) or directly to nouns. It adds a strong dramatic focus on isolation or finality."
    },
    "nichigainai": {
        "pattern": "〜に違いない / 違い",
        "ja_concept": "「〜に違いない」は、話し手が確かな根拠や直感に基づいて「絶対に〜だ / 〜に相違ない」と確信度100%の強い推量を述べる表現です。客観的な論理性を持ちます。",
        "ja_usage": "接続は「名詞・動詞・形容詞の普通形＋に違いない」となります（な形容詞・名詞は『だ』を省く）。「〜に決まっている」よりも客観的で冷静な推量を表します。",
        "en_concept": "The pattern '〜に違いない' (ni chigai nai) means 'must be...', 'definitely...', or 'without a doubt...'. It represents a high-conviction logical deduction based on clear evidence or direct symptoms.",
        "en_usage": "It connects to plain forms (dropping 'だ' for nouns and na-adjectives). It conveys strong rational confidence, making it highly suitable for deduction and analytical assessments."
    },
    "kkonai": {
        "pattern": "〜っこない",
        "ja_concept": "「〜っこない」は、話し手が強い主観的な確信を持って「そんなことは絶対にできるわけがない / 可能性はゼロだ」と強く全否定する口語・俗語表現です。",
        "ja_usage": "接続は「動詞のます形（ステム）＋っこない」となります（例：できっこない、分かりっこない）。かなりくだけた日常会話で、強い否定をアピールする際に選ばれます。",
        "en_concept": "The pattern '〜っこない' (kkonai) is a highly colloquial and emphatic negation meaning 'absolutely cannot...', 'no way that...', or 'is completely impossible'. It is reserved for informal spoken Japanese.",
        "en_usage": "It attaches to the verb's 'ます' stem (e.g., 覚えっこない - no way I can memorize this). It reflects a personal, strongly opinionated dismissal of potential success."
    },
    "nodakara": {
        "pattern": "〜のだから / 〜んだから",
        "ja_concept": "「〜のだから」は、話し手と聞き手の間で「すでに共有されている客観的事実」を理由として提示し、「だから当然、〜するべきだ / 〜だ」と強い意見や判断、忠告を述べる表現です。",
        "ja_usage": "接続は「普通形＋のだから」（名詞・な形容詞は＋な＋のだから）となります。後件には、当然の帰結や、相手を促す表現（義務、命令、勧誘など）が続きます。",
        "en_concept": "The pattern '〜のだから' (nodakara) means 'since...' or 'because of the fact that...'. It utilizes a shared, undeniable reality as the foundation to offer advice, orders, or natural conclusions.",
        "en_usage": "It connects to the plain form (with 'な' for nouns and na-adjectives). It is highly persuasive because it implies: 'Since this is a known fact, you naturally must do X'."
    },
    "dakenakute": {
        "pattern": "〜だけでなく / 〜のみならず",
        "ja_concept": "「〜だけでなく」は、「〜という狭い範囲に留まらず、さらに別の範囲にも及ぶ」と同質の情報を追加する累加・並列の表現です。",
        "ja_usage": "接続は「名詞・形容詞・動詞の普通形＋だけでなく」となります（な形容詞は語幹＋な）。良い評価にも悪い評価にも広く使われます。",
        "en_concept": "The pattern '〜だけでなく' (dake nakute) means 'not only... but also...'. It is a highly practical and common grammar point used to expand the scope by stacking related parameters.",
        "en_usage": "It connects to nouns or plain form clauses. It is highly versatile, operating seamlessly in both daily conversations and written reviews to amplify positive or negative assessments."
    },
    "shiekiukemi": {
        "pattern": "使役受身形 / 使役形（〜させられる / 〜させる）",
        "ja_concept": "「使役形（〜させる）」は誰かに動作を行わせる強制・許可を意味し、「使役受身形（〜させられる）」は他人に強制されて嫌々動作を行うという不本意さを表します。",
        "ja_usage": "動詞の使役形および使役受身形の活用に基づきます。「飲ませる」「待たされる」など、主体間の力関係や心理的影響を強く表現します。",
        "en_concept": "The 'Causative' (使役 - saseru) and 'Causative Passive' (使役受身 - saserareru) forms express coercion, allowance, or forced action against one's desires.",
        "en_usage": "They modify verbs according to classic conjugation rules. Causative implies directing another person to execute an action (e.g. make the child drink milk), while Causative Passive emphasizes annoying victimhood of the forced actor."
    },
    "ukemi": {
        "pattern": "受身形（〜られる / 〜て形）",
        "ja_concept": "「受身形」は、他者から何かアクション（親に褒められる、雨に降られるなど）を受けて、自分が「被害を被った、あるいは恩恵を感じた」という被動の状態を表す表現です。",
        "ja_usage": "動詞の受身活用形に接続します（グループ1：〜れる、グループ2：〜られる）。感情や心理的影響の原因を表す際にも「〜て」の形で繋がります。",
        "en_concept": "The 'Passive Form' (受身 - reru / rareru) is used to describe a situation from the recipient's perspective, representing either an direct impact, emotional influence, or passive consequence.",
        "en_usage": "It conjugates verbs to the passive voice. When combined with past/te forms (e.g., 褒められて嬉しかった - was praised and felt happy), it marks the external cause that triggered the speaker's emotional response."
    },
    "tehoshii": {
        "pattern": "〜てほしい",
        "ja_concept": "「〜てほしい」は、話し手が自分以外の相手に対して「その動作を行ってほしい」と強い個人的な願望や要求を表す表現です。自分自身の動作（〜たい）には使えません。",
        "ja_usage": "接続は「動詞のて形＋ほしい」となります。相手に対するマイルドな依頼や、強い希望を表すのに役立ちます。",
        "en_concept": "The pattern '〜てほしい' (te hoshii) means 'I want (someone) to do...'. It is strictly used to represent the speaker's personal desire for another person's actions.",
        "en_usage": "It connects to the 'te' form of verbs. The target person who performs the action is marked by the particle 'に' (e.g., あなたに静かにしてほしい - I want you to be quiet)."
    },
    "mademonaku": {
        "pattern": "〜までもなく / 〜までもない",
        "ja_concept": "「〜までもなく」は、あまりにも常識的で明らかであるため、「わざわざ時間や手間をかけて〜を行う必要はない / 言うまでもない」と行動の不要性を主張する表現です。",
        "ja_usage": "接続は「動詞の辞書形＋までもない/までもなく」となります（例：言うまでもなく、調べるまでもない）。当然の自明の理を説明する際に多用されます。",
        "en_concept": "The pattern '〜までもなく' (made mo naku) means 'needless to...', 'no need to...', or 'goes without saying'. It declares that an action is completely unnecessary because the truth is already blatantly obvious.",
        "en_usage": "It attaches to the dictionary form of verbs (e.g., 言うまでもなく - needless to say). It highlights efficiency of thought, discarding redundant verification."
    },
    "zuni": {
        "pattern": "〜ずに / 〜ないで",
        "ja_concept": "「〜ずに」は、「〜しないで」の少し硬い文語表現であり、ある動作を行わないままで、別の主要な動作を行うという付帯状況や代替手段を表します。",
        "ja_usage": "接続は「動詞のない形（ないを取る）＋ずに」となります（※するは「せずに」になります）。書き言葉やビジネス会話で自然な響きを与えます。",
        "en_concept": "The pattern '〜ずに' (zuni) translates to 'without doing...' or 'instead of doing...'. It is a formal, written equivalent of '〜ないで', describing an action carried out while bypassing a standard step.",
        "en_usage": "It attaches to the negative form of verbs (dropping 'ない'), with the crucial exception of 'する' changing to 'せずに'. It provides a neat, literary tone to description."
    },
    "to_cond": {
        "pattern": "〜と（条件）",
        "ja_concept": "「〜と」は、ある条件Aが成立すると、「必ず自動的・必然的に結果Bが起こる」という自然法則や確定条件、あるいは道案内などの機械的プロセスを表す接続表現です。",
        "ja_usage": "接続は「動詞辞書形・ない形＋と」となります。後件には、話し手自身の意志、命令、依頼（〜よう、〜てくださいなど）を置くことはできません。",
        "en_concept": "The conditional particle '〜と' (to) represents a natural, automatic, or inevitable consequence, translating to 'if...' or 'whenever...'. It is heavily used for natural physical laws and street navigation.",
        "en_usage": "It attaches to the plain form of verbs. Because the result B is treated as an automatic trigger, the sentence cannot end with volitional markers, requests, or commands."
    },
    "nakyaikenai": {
        "pattern": "〜なきゃいけない",
        "ja_concept": "「〜なきゃいけない」は、「〜なければいけない」が口語的に変化した表現であり、「どうしても〜しなければならない / 義務がある」と日常的な必要性を表します。",
        "ja_usage": "接続は「動詞のない形（ないを取る）＋なきゃいけない」となります（例：行かなきゃいけない）。フランクな日常の対話で非常に頻出する口語です。",
        "en_concept": "The structure '〜なきゃいけない' (nakya ikenai) is a highly common spoken contraction of '〜なければいけない', translating to 'must do...' or 'have to do...'.",
        "en_usage": "It connects to the negative form of verbs (dropping 'ない'). It represents everyday obligations and is universally chosen in conversational contexts over the formal '〜なければならない'."
    },
    "ninaru": {
        "pattern": "〜になる",
        "ja_concept": "「〜になる」は、状況や状態が自然に、あるいは時間の経過とともに「ある新しい変化を遂げる」という自動的な状態移行を表す文法表現です。",
        "ja_usage": "接続は「名詞＋になる」「な形容詞＋になる」「い形容詞＋くなる」となります。意志を持った人為的変化ではなく、自然な変化を描写するのに適しています。",
        "en_concept": "The pattern '〜になる' (ni naru) means 'to become' or 'to change into'. It details an automatic, natural state transition that occurs naturally over time rather than a forced volitional intervention.",
        "en_usage": "It connects directly to nouns and na-adjectives (with に), and to i-adjectives by dropping 'い' and adding 'く'. It is excellent for representing physical change, seasonal updates, or natural emotional evolution."
    },
    "muke": {
        "pattern": "〜向け / 〜向き",
        "ja_concept": "「〜向け」は「特定のターゲットを対象に特別に作られた」という意図的設計を表し、「〜向き」は「その性質や適性がちょうど良く合っている」という客観的適性を表します。",
        "ja_usage": "接続は「名詞＋向け/向き」となります。「子供向け番組」「初心者向きのスポーツ」のように使い分けます。",
        "en_concept": "The patterns '〜向け' (muke - targeted at/designed for) and '〜向き' (muki - suitable for) differentiate intentional focus from natural suitability.",
        "en_usage": "They connect directly to nouns. Choose '向け' when a product was consciously engineered for a target audience (e.g., children's show), and '向き' for general compatibility or convenience."
    },
    "sonoue": {
        "pattern": "そのうえ",
        "ja_concept": "「そのうえ」は、ある事柄に加えて「さらに別の素晴らしいこと、あるいは大変なこと」を付け加える累加の接続詞です。「しかも」「さらに」と同様に、同質の評価を重ねます。",
        "ja_usage": "文頭に置いて使用されます。前後の評価（プラス評価同士、またはマイナス評価同士）は必ず同質である必要があります。",
        "en_concept": "The conjunction 'そのうえ' (sonoue) means 'on top of that...', 'furthermore...', or 'in addition...'. It is used at the start of a sentence to pile another fact of similar positive/negative quality to consolidate an argument.",
        "en_usage": "It functions as a sentence-starting conjunction. To maintain logical consistency, both clauses must share the exact same evaluative sign (e.g. positive with positive, or negative with negative)."
    },
    "morau": {
        "pattern": "〜てもらう",
        "ja_concept": "「〜てもらう」は、話し手が相手に対して何か恩恵のある動作を依頼し、その「恩恵を感謝を込めて受け取る」という日本語ならではの美しい授受表現です。",
        "ja_usage": "接続は「動詞のて形＋もらう」となります。動作をする主体（相手）には助詞の「に」をマークします（例：先生に教えてもらう）。",
        "en_concept": "The beneficiary structure '〜てもらう' (te morau) translates to 'to have someone do (something for one's benefit)'. It emphasizes appreciation for an action performed by another person upon request.",
        "en_usage": "It connects to the 'te' form of verbs. The actor performing the helpful service is strictly marked by the particle 'に' (e.g. 先生に教えてもらう - to have the teacher explain it to me)."
    },
    "ato": {
        "pattern": "〜たあとで / 〜たあと",
        "ja_concept": "「〜たあとで」は、ある特定の動作Aが完全に終了した「後」の時間帯に、次の独立した動作Bを行うという時間的な前後関係を明確に描写する表現です。",
        "ja_usage": "接続は必ず動詞の過去形である「た形＋あと」または「名詞＋の＋あと」となります。タ形（過去形）にのみ接続できる時間表現として有名です。",
        "en_concept": "The temporal pattern '〜たあとで' (ta ato de) means 'after doing...' or 'following...'. It clarifies the sequential relationship between two separate, distinct actions.",
        "en_usage": "It connects exclusively to the past tense 'た' form of verbs (Verb-ta + あとで) or nouns with 'の' (Noun + のあとで). It serves as a standard sequencing structure in all descriptions."
    },
    "karadenaito": {
        "pattern": "〜てからでないと",
        "ja_concept": "「〜てからでないと」は、「〜という前段の準備や行動が完了した後でなければ、後件の事態は実現できない / 不可能である」と強い前提条件を提示する表現です。後件には必ず否定形や不可能を表す表現が続きます。",
        "ja_usage": "接続は「動詞のて形＋からでないと / からでなければ」となります。否定的な結果や困難な状況を後ろに伴います。",
        "en_concept": "The pattern '〜てからでないと' (te kara de nai to) or '〜てからでなければ' means 'unless (something) is done first' or 'cannot do (something) until...'. It establishes an absolute prerequisite that must be completed before any secondary action can succeed.",
        "en_usage": "It connects to the 'te' form of verbs. The following clause must contain negative or potential negative forms (e.g., 'cannot do', 'impossible') to emphasize that without the prerequisite, success is impossible."
    },
    "noun_modifier": {
        "pattern": "名詞修飾 / 連体修飾",
        "ja_concept": "日本語の名詞修飾（連体修飾）は、動詞や形容詞の普通形（あるいは『な』『の』などの修飾形）を名詞の前に置くことで、その名詞の具体的な内容や性質、状態を詳しく説明する基本構造です。",
        "ja_usage": "接続は「動詞・形容詞の普通形＋名詞」となります（な形容詞は語幹＋な＋名詞、名詞は名詞＋の＋名詞）。修飾された名詞が文の主語や目的語として機能します。",
        "en_concept": "Noun modification (relative clauses and adjectives) in Japanese involves placing verbs, adjectives, or other clauses in their plain (dictionary/casual) form directly before a noun to describe or qualify that noun.",
        "en_usage": "It forms the core syntax where plain verbs/adjectives attach directly to the noun (e.g. 好きな店 - the store I like, よく行く店 - the store I often go to). The entire modified noun phrase then acts as the subject, object, or topic of the sentence."
    }
}

DEFAULT_GRAMMAR = {
    "pattern": "N3文法表現",
    "ja_concept": "この問題は、日本語能力試験（JLPT）N3レベルの重要な文法・構文パターンを測定しています。文脈に応じた適切な接続とニュアンスの理解が求められます。",
    "ja_usage": "前後の文脈や品詞の接続（動詞、名詞、形容詞）に注意して、最も自然で文法的に正しい選択肢を選ぶことが大切です。",
    "en_concept": "This question evaluates key grammatical patterns and syntax tested at the JLPT N3 level.",
    "en_usage": "Pay close attention to word connections (conjugations for verbs, nouns, and adjectives) and choose the option that fits the logical and semantic context best."
}

def get_grammar_info(correct_ans, qid, existing_exp):
    # Try parsing pattern from existing
    pattern_candidate = ""
    if existing_exp:
        # Extract between []
        m = re.match(r'\[(.*?)\]', existing_exp)
        if m:
            pattern_candidate = m.group(1)
        elif 'means' in existing_exp:
            pattern_candidate = existing_exp.split('means')[0].strip()
        else:
            pattern_candidate = existing_exp
    else:
        pattern_candidate = qid.split('_')[-1]
        
    # Clean pattern
    pattern_candidate = pattern_candidate.replace('〜', '').replace('動詞(どうし)辞書形(じしょけい)', '').replace('名詞(めいし)', '').replace('い形容詞', '').replace('+', '').replace('/', '').replace('普通形(ふつうけい)', '').strip()
    
    # Strip spaces and parenthesized furigana annotations to make matching robust
    clean_correct = strip_furigana(correct_ans).replace(" ", "").replace("　", "").lower()
    clean_candidate = strip_furigana(pattern_candidate).replace(" ", "").replace("　", "").lower()
    clean_existing = strip_furigana(existing_exp).replace(" ", "").replace("　", "").lower()
    clean_qid = strip_furigana(qid).replace(" ", "").replace("　", "").lower()

    # Try mapping variations first to resolve romaji/kanji differences
    mapping = {
        'て形+ほしい': 'tehoshii',
        'て形+いる': 'teiku',
        'て形+からでないと': 'karadenaito',
        'からでないと': 'karadenaito',
        'ない形+と': 'nakyaikenai',
        '好きな店': 'noun_modifier',
        '好きな': 'noun_modifier',
        '対して': 'nitaishite',
        '通じて': 'wotsuujite',
        '加えて': 'nikuaete',
        '恐れ': 'osoregaaru',
        'せざる': 'sezaruwoenai',
        '違い': 'nichigainai',
        '反して': 'nihanshite',
        '比べて': 'nikurabete',
        '関して': 'tsuite',
        'ということだ': 'rashii',
        '使役': 'shiekiukemi',
        'で]': 'tameni',
        'だけに': 'dakeatte',
        'によると': 'rashii',
        'あと': 'ato',
        '代わって': 'kawarini',
        '代わり': 'kawarini',
        'にかわって': 'kawarini',
        'に基づいて': 'nimotozuite',
        'に基づく': 'nimotozuite',
        'とって': 'sae',
        'わり': 'nishiteha',
        'わりに': 'nishiteha',
        'によって': 'niyotte',
        'くせ': 'kuseni',
        'からには': 'karaniwa',
        'さえ': 'sae',
        'しに': 'tsuiden',
        'けれども': 'keredomo',
        'こそ': 'koso',
        '限り': 'kagiri',
        'かぎり': 'kagiri',
        '以上': 'ijouwa',
        'にしたがって': 'niyotte',
        'にともなって': 'niyotte',
        'ものか': 'enai',
        'ところで': 'toshitara',
        'きれ': 'kirenai',
        'すぎない': 'nisuginai',
        'つれて': 'niyotte',
        '契機': 'tsuiden',
        '先立って': 'nisakidatte',
        '際して': 'tsuite',
        'つつ': 'uchini',
        'わけに': 'enai',
        'とのこと': 'rashii',
        '途端': 'mama',
        'ばかり': 'bakarini',
        'がち': 'gimi',
        'つつある': 'uchini',
        '末に': 'sueni',
        'すえに': 'sueni',
        'あげくに': 'agekuni',
        '初めて': 'tehajimete',
        '一方だ': 'ippouda',
        'にしても': 'nishitemo',
        'ながらも': 'nagara',
        'からといって': 'karatoitte',
        'といえば': 'toieba',
        'きっかけに': 'tsuiden',
        '間に': 'aidani',
        'ていく': 'teiku',
        'とたんに': 'totanni',
        'はずだ': 'hazuda',
        'ても': 'temo',
        'のに': 'noni',
        'そう': 'sou',
        'おかげ': 'okagede',
        'ために': 'tameni',
        'ほど': 'hodo',
        'として': 'toshite',
        'において': 'nioite',
        'をはじめ': 'wohajime',
        'をめぐって': 'womegutte',
        '抜きで': 'nukide',
        'にほかならない': 'nihokanaranai',
        'のみならず': 'nominarazu',
        'につれて': 'niyotte',
        'を通じて': 'wotsuujite',
        'みたいだ': 'mitaida',
        'に加えて': 'nikuaete',
        'なんか': 'nanka',
        'たびに': 'tabini',
        'ことに': 'kotoni',
        '最中': 'saichuuni',
        'きり': 'kiri',
        'に違いない': 'nichigainai',
        'っこない': 'kkonai',
        'のだから': 'nodakara',
        'だけでなく': 'dakenakute',
        '使役受身': 'shiekiukemi',
        '受身': 'ukemi',
        'てほしい': 'tehoshii',
        'までもない': 'mademonaku',
        'ずに': 'zuni',
        'と（条件）': 'to_cond',
        'なきゃいけない': 'nakyaikenai',
        'になる': 'ninaru',
        '向け': 'muke',
        'そのうえ': 'sonoue',
        'もらう': 'morau',
        'あとで': 'ato',
        'わけだ': 'wakeda',
        'わけがない': 'wake',
        'わけではない': 'wake',
        'っぱなし': 'mama',
        'てくる': 'teiku',
        'なら': 'toieba'
    }
    
    # Try mapping key matches
    for k, v in mapping.items():
        if k in clean_qid or k in clean_correct or k in clean_candidate or k in clean_existing:
            return GRAMMAR_DB[v]

    # Try direct matches based on DB keys (romaji) in qid/correct/candidate/existing
    for key, info in GRAMMAR_DB.items():
        if key in clean_qid or key in clean_correct or key in clean_candidate or key in clean_existing:
            return info

    # Try matching individual Japanese pattern candidates from DB
    for key, info in GRAMMAR_DB.items():
        patterns = [p.replace('〜', '').strip().replace(" ", "").replace("　", "") for p in re.split(r'[/|]', info['pattern'])]
        for pat in patterns:
            if not pat:
                continue
            if pat in clean_correct or pat in clean_candidate or pat in clean_existing or pat in clean_qid:
                return info
            
    return DEFAULT_GRAMMAR

output_explanations = []

# Process questions from all 6 files
count = 0
for category, qlist in raw_data.items():
    print(f"Processing category: {category} ({len(qlist)} questions)")
    for q in qlist:
        qid = q.get('id')
        japanese = q.get('japanese') or q.get('display') or ""
        english = q.get('english') or ""
        
        # Extract correct answer/answers properly
        correct = q.get('correct') or q.get('answers') or ""
        
        # Flatten nested list if it exists
        if isinstance(correct, list):
            flat_correct = []
            def flatten(l):
                for item in l:
                    if isinstance(item, list):
                        flatten(item)
                    else:
                        flat_correct.append(str(item))
            flatten(correct)
            # Use the first element of flat_correct if it's particles, or show whole list
            if category == 'questions_n3_particles' and len(flat_correct) > 0:
                correct_str = flat_correct[0]
            else:
                correct_str = " ".join(flat_correct)
        else:
            correct_str = str(correct)
            
        existing = q.get('explanation') or ""
        distractors = q.get('distractors') or {}
        
        # Identify grammar info
        g_info = get_grammar_info(correct_str, qid, existing)
        
        # Build premium Japanese explanation (at least 2-3 sentences, polite, professional, detailed)
        ja_parts = []
        ja_parts.append(g_info['ja_concept'])
        ja_parts.append(g_info['ja_usage'])
        
        # Incorporate sentence-specific details
        clean_jp = clean_html(japanese)
        if clean_jp:
            ja_parts.append(f"本問では、「{clean_jp}」という文脈で使われており、「{correct_str}」を補うことで最も自然な日本語表現になります。")
            
        # Incorporate distractor nuances
        if distractors:
            for dist, d_info in distractors.items():
                nuance = d_info.get('nuanceExplanation')
                if nuance:
                    ja_parts.append(f"他の選択肢について、{dist}は「{nuance}」ため、この文脈では不適当となります。")
        else:
            ja_parts.append(f"他の選択肢は、文法的な接続や文脈上の意味が合わないため、誤りとなります。")
            
        ja_exp = " ".join(ja_parts)
        
        # Build premium English explanation (at least 3-4 sentences, flawless English, usage cues)
        en_parts = []
        en_parts.append(g_info['en_concept'])
        en_parts.append(g_info['en_usage'])
        if english:
            en_parts.append(f"In this sentence, it translates perfectly as: \"{english}\".")
        en_parts.append(f"The correct option '{correct_str}' dynamically matches the structural requirements and logical flow of the statement.")
        
        # Add distractor info in English if available
        if distractors:
            dist_details = []
            for dist, d_info in distractors.items():
                nuance = d_info.get('nuanceExplanation')
                if nuance:
                    dist_details.append(f"'{dist}' is incorrect because {nuance.lower().rstrip('.')}.")
            if dist_details:
                en_parts.append(" ".join(dist_details))
        else:
            en_parts.append("The other options do not satisfy the grammatical construction or fail to convey the appropriate semantic nuance.")
            
        en_exp = " ".join(en_parts)
        
        # Ensure minimum lengths and correct format
        # Double check ending: です/ます
        if not ja_exp.endswith(('です。', 'ます。', 'ください。', 'でしょう。')):
            ja_exp += " 正しい選択肢を選びましょう。"
            
        output_explanations.append({
            "id": qid,
            "explanation": {
                "en": en_exp,
                "ja": ja_exp
            }
        })
        count += 1

# Save premium explanations as a JSON array
output_path = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/scratch/n3_premium_explanations_grammar_syntax.json'
with open(output_path, 'w', encoding='utf-8') as f:
    json.dump(output_explanations, f, ensure_ascii=False, indent=2)

print(f"Successfully generated {count} premium explanations and saved to {output_path}!")
