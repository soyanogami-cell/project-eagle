import sys

filepath = './frontend/src/data/questions_n3_reading_long.js'
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

replacements = [
    ("question: '多くの人が失敗をポジティブに受け止められないのはなぜか。',", "question: '多くの 人が 失敗を ポジティブに 受け止められない のは なぜか。',"),
    ("question: 'エジソンの例から分かることは何か。',", "question: 'エジソンの 例 から 分かる ことは 何か。',"),
    ("question: '筆者は日本の教育のどのような点を問題だと考えているか。',", "question: '筆者は 日本の 教育の どのような 点を 問題だ と 考えているか。',"),
    ("question: '筆者がこの文章で最も言いたいことは何か。',", "question: '筆者が この 文章で 最も 言いたい ことは 何か。',"),
    ("question: '技術の発展によってどのような変化が起きているか。',", "question: '技術の 発展に よって どのような 変化が 起きているか。',"),
    ("question: '筆者が「不安を感じている」のはどのようなことか。',", "question: '筆者が 「不安を 感じている」 のは どのような ことか。',"),
    ("question: '筆者が「何気ない会話」の例として挙げていることは何か。',", "question: '筆者が 「何気ない 会話」の 例として 挙げている ことは 何か。',"),
    ("question: '若い世代が本を読まない理由として挙げられているのはどれか。',", "question: '若い 世代が 本を 読まない 理由として 挙げられている のは どれか。',"),
    ("question: '読書によって育つ「共感力」とは何か。',", "question: '読書に よって 育つ 「共感力」とは 何か。',"),
    ("question: '筆者は動画についてどう思っているか。',", "question: '筆者は 動画に ついて どう 思っているか。',"),
    ("question: 'SNSを見て落ち込んでしまう原因は何か。',", "question: 'SNSを 見て 落ち込んで しまう 原因は 何か。',"),
    ("question: 'SNSの投稿が実際の生活と異なる理由は何か。',", "question: 'SNSの 投稿が 実際の 生活と 異なる 理由は 何か。',"),
    ("question: 'SNSの良い面として述べられていることは何か。',", "question: 'SNSの 良い 面として 述べられている ことは 何か。',"),
    ("question: '言語学習でどの方法でも共通して大切なことは何か。',", "question: '言語学習で どの 方法 でも 共通して 大切な ことは 何か。',"),
    ("question: '短期間で集中的に勉強することについて、筆者はどう考えているか。',", "question: '短期間で 集中的に 勉強 する ことに ついて、筆者は どう 考えているか。',"),
    ("question: '「完璧にできなくても楽しむこと」とはどういう意味か。',", "question: '「完璧に できなくても 楽しむ こと」とは どういう 意味か。',"),
    ("question: '筆者は「勉強は学生の時にするもの」という考えについてどう思っているか。',", "question: '筆者は 「勉強は 学生の 時に する もの」と いう 考えに ついて どう 思っているか。',"),
    ("question: '大人になってから学ぶことができるようになった理由は何か。',", "question: '大人に なって から 学ぶ ことが できる ように なった 理由は 何か。',"),
    ("question: '定年後に大学に入った人の例は、どういう考え方を示しているか。',", "question: '定年後に 大学に 入った 人の 例は、どういう 考え方を 示しているか。',"),
    ("question: '和食がユネスコに登録されたのはいつか。',", "question: '和食が ユネスコに 登録 された のは いつか。',"),
    ("question: '日本人の食生活にどのような変化が起きているか。',", "question: '日本人の 食生活に どのような 変化が 起きているか。',"),
    ("question: '海外で和食が人気な理由は何か。',", "question: '海外で 和食が 人気な 理由は 何か。',")
]

count = 0
for orig, new in replacements:
    if orig in content:
        content = content.replace(orig, new)
        count += 1
    else:
        print("Not found:", orig)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print(f"Replaced {count} items in long.js")
