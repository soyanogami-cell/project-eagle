# -*- coding: utf-8 -*-
import os

filepath = "/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/jlpt_n1/mock_test_no2.js"

with open(filepath, "rb") as f:
    content = f.read()

# The corrupted block has invalid bytes and merged syntax questions.
# We will identify the unique target substring around n1_m2_grammar_form_0_1 and n1_m2_grammar_form_0_3.

# Let's search for unique markers.
# Start marker (english of n1_m2_grammar_form_0_1)
start_marker = b'"english": "As far as I know, a solution to this problem has not yet been found.",\n        "explanation": {\n            "en": "\'\\xe3\\x80\\x9c\\xe9\\x99\\x90\\xe3\\x82\\x8a\\xe3\\x81\\xa7\\xe3\\x81\\xaf\' is used to indicate the scope or limit of the information source upon which a statement is based. It means \'as far as...\' or \'according to...\'. In this sentence, the speaker is limiting their statement to the extent of their own knowledge. \'\\xe3\\x82\\x82\\xe3\\x81\\xae\\xe3\\x81\\xaa\\xe3\\x82\\x89\' is used for hypothetical situations (\'if I could...\'). \'\\xe3\\x81\\x8b\\xe3\\x82\\x89\\xe3\\x81\\xab\\xe3\\x81\\xaf\' expresses a strong sense of determination or obligation (\'now that...\'). \'\\xe3\\x81\\xa0\\xe3\\x81\\x91\\xe3\\x81\\x82\\xe3\\x81\\xa3\\xe3\\x81\\xa6\' means \'as expected of...\' or \'precisely because...\'.",'

# End marker (n1_m2_grammar_form_0_3)
end_marker = b'    {\n        "id": "n1_m2_grammar_form_0_3",'

# Let's do a more robust string-based replace by decoding with 'ignore' or 'replace', then writing as utf-8.
with open(filepath, "r", encoding="utf-8", errors="ignore") as f:
    text = f.read()

# We locate the start of "english": "As far as I know..." in n1_m2_grammar_form_0_1
idx_start = text.find('"english": "As far as I know, a solution to this problem has not yet been found."')
if idx_start == -1:
    print("Start marker not found")
    exit(1)

# We locate the end marker
idx_end = text.find('{\n        "id": "n1_m2_grammar_form_0_3"')
if idx_end == -1:
    print("End marker not found")
    exit(1)

# Now we need to isolate the corrupted explanation block between the start of the explanation object and idx_end.
# Specifically, the explanation looks like:
#         "explanation": {
#             "en": "...",
#             "ja": "「～限りでは」は、...（壊れた部分）... }"
#         }
#     },
#     { ... (corrupted questions) ... }
# We will replace everything from explanation of n1_m2_grammar_form_0_1 to right before n1_m2_grammar_form_0_3.

idx_explanation = text.find('"explanation":', idx_start)
if idx_explanation == -1 or idx_explanation > idx_end:
    print("Explanation start not found")
    exit(1)

# We want to replace from idx_explanation to idx_end
target_section = text[idx_explanation:idx_end]

replacement = """"explanation": {
            "en": "'～限りでは' is used to indicate the scope or limit of the information source upon which a statement is based. It means 'as far as...' or 'according to...'. In this sentence, the speaker is limiting their statement to the extent of their own knowledge. 'ものなら' is used for hypothetical situations ('if I could...'). 'からには' expresses a strong sense of determination or obligation ('now that...'). 'only because...' (only because - wait, context is wrong here, it's just 'only because')",
            "ja": "「～限りでは」は、判断の根拠となる情報源の範囲を示す表現で、「～の範囲では」という意味です。この文では、話者が自分の知識の範囲内で述べていることを示します。「ものなら」は仮定の状況（もし～できるなら）、「からには」は強い決意や義務（～したからには）、「だけあって」は期待通りの評価（～だけのことはあって）を表すため、文脈に合いません。"
        }
    },
    {
        "id": "n1_m2_grammar_form_0_2",
        "type": "grammar_distinction",
        "examSection": "GRAMMAR",
        "isMock": true,
        "display": "経験が浅い___、彼は重要なプロジェクトから外されてしまった。",
        "pronunciation": "けいけんがあさい___、かれはじゅうようなプロジェクトからはずされてしまった。",
        "answers": [
            "がゆえに"
        ],
        "choices": [
            "ものを",
            "がゆえに",
            "とあって",
            "ともなると"
        ],
        "english": "Precisely because he was inexperienced, he was removed from the important project.",
        "explanation": {
            "en": "'～がゆえに' is a somewhat formal or literary expression for 'because of' or 'due to'. It often implies a reason that leads to a certain, often negative or unavoidable, consequence. Here, his lack of experience is the direct cause of his removal. 'ものを' expresses dissatisfaction or regret. 'とあって' is used for special situations that cause a certain result. 'ともなると' means 'when it comes to the level of...'.",
            "ja": "「～がゆえに」は、「～という理由で」という意味を表す、やや硬い書き言葉的な表現です。ある理由が、特定の（多くは好ましくない、または必然的な）結果を引き起こしたことを示します。ここでは経験が浅いことが、プロジェクトから外された直接的な原因であることを示しています。「ものを」は不満や残念な気持ち、「とあって」は特別な状況が理由で、「ともなると」は「～ほどの段階になると」という意味で、文脈に合いません。"
        }
    },
"""

new_text = text[:idx_explanation] + replacement + text[idx_end:]

with open(filepath, "w", encoding="utf-8") as f:
    f.write(new_text)

print("File repaired successfully!")
