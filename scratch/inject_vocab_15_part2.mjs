import fs from 'fs';

const filePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_1/vocab_units.js';
let fileContent = fs.readFileSync(filePath, 'utf8');

console.log("=== Injecting 15th Cycle Vocab Questions Part 2 (25 Idioms) ===");

const marker = 'export const eiken_1_fill_in_blank_questions';
const markerIndex = fileContent.indexOf(marker);

if (markerIndex === -1) {
    throw new Error("Could not find the target fill_in_blank marker in the file.");
}

const vocabSub = fileContent.substring(0, markerIndex);
const closingBracketIndex = vocabSub.lastIndexOf('];');

if (closingBracketIndex === -1) {
    throw new Error("Could not find the closing bracket of vocab questions.");
}

// 追記する熟語クイズ25問の完全データ（IDサフィックス: _15）
const newIdioms = [
    {
        "id": "eiken_1_vocab_shed_light_on_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "shed light on",
        "options": ["〜を明らかにする、解明する、光を当てる", "〜を覆い隠す、秘密にする", "〜を無視する、軽んじる", "〜を物理的に破壊する、台無しにする"],
        "correct": "〜を明らかにする、解明する、光を当てる",
        "hint": "💡 品詞: idiom (熟語) / 暗闇に光を当てることで、謎や難解な問題を「明らかにする」表現",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜を明らかにする、解明する、光を当てる\n【例文】Recent DNA evidence helped to shed light on the mysterious disappearance of the historical figure.\n【訳】最近のDNA鑑定の証拠は、その歴史的人物の謎の失踪を解明する（明らかにする）のに役立った。\n\n💡【プロのアドバイス】\n'reveal' や 'clarify' の非常に格調高い比喩的熟語で、学術論文（shed light on the mechanism = メカニズムを解明する）や捜査の文脈で多用されます。"
    },
    {
        "id": "eiken_1_vocab_give_rise_to_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "give rise to",
        "options": ["〜を引き起こす、生じさせる、誘発する", "〜を防止する、予防する", "〜を隠蔽する、もみ消す", "〜を解決する、収拾する"],
        "correct": "〜を引き起こす、生じさせる、誘発する",
        "hint": "💡 品詞: idiom (熟語) / ある出来事や状況が、次の新たな事態や噂、議論などを「引き起こす」こと",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜を引き起こす、生じさせる、誘発する\n【例文】The sudden change in policy is likely to give rise to intense public debate.\n【訳】政策の突然の変更は、激しい公の議論を引き起こす（生じさせる）可能性が高い。\n\n💡【プロのアドバイス】\n'cause' や 'lead to'、'trigger' の知的で客観的な同義語です。社会現象や問題の発生などを論理的に分析する文脈で頻出します。"
    },
    {
        "id": "eiken_1_vocab_keep_pace_with_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "keep pace with",
        "options": ["〜と歩調を合わせる、遅れずについていく", "〜を追い抜く、凌駕する", "〜から遠ざかる、見捨てる", "〜を妨げる、邪魔する"],
        "correct": "〜と歩調を合わせる、遅れずについていく",
        "hint": "💡 品詞: idiom (熟語) / 急速な進歩や変化のペース（pace）に「遅れることなく並んで進む」こと",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜と歩調を合わせる、遅れずについていく\n【例文】Traditional companies must adapt quickly to keep pace with technological advancements.\n【訳】伝統的な企業は、技術の進歩に遅れずについていく（歩調を合わせる）ために、迅速に適応しなければならない。\n\n💡【プロのアドバイス】\n'keep up with' と同様ですが、より「競争や速度の維持」の論理に踏み込んだビジネス・社会問題用の重要表現です。"
    },
    {
        "id": "eiken_1_vocab_come_to_grips_with_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "come to grips with",
        "options": ["〜と真剣に取り組む、向き合う、対処する", "〜を無視する、放棄する、逃避する", "〜を歓迎する、手放しで喜ぶ", "〜を物理的に破壊する、粉砕する"],
        "correct": "〜と真剣に取り組む、向き合う、対処する",
        "hint": "💡 品詞: idiom (熟語) / これまで避けていた難解な課題や現実に対して、しっかりと「対峙し、理解して解決へ動き出す」こと",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜と真剣に取り組む、向き合う、理解して対処する\n【例文】The organization is finally coming to grips with the reality of climate change.\n【訳】その組織は、気候変動の現実についに真剣に取り組む（正面から向き合う）ようになっている。\n\n💡【プロのアドバイス】\n単なる作業的な 'deal with' を超え、知的な理解と強い意志を伴って「長年の大難問に本気で取り組む」という、英語圏のエリートが最も好むイディオムの一つです。"
    },
    {
        "id": "eiken_1_vocab_run_the_risk_of_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "run the risk of",
        "options": ["〜の危険を冒す、〜という悪結果を招く恐れがある", "〜の利益を得る、チャンスを掴む", "〜を安全に避ける、回避する", "〜を公式に保証する、確約する"],
        "correct": "〜の危険を冒す、〜という悪結果を招く恐れがある",
        "hint": "💡 品詞: idiom (熟語) / ある軽率な、あるいは避けられない決定によって「好ましくない重大な危機に直面する可能性がある」こと",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜の危険を冒す、〜という悪結果を招く恐れがある\n【例文】If the company does not innovate, it runs the risk of becoming obsolete.\n【訳】もしその企業が革新を行わなければ、時代遅れになる（淘汰される）危険を冒す（恐れがある）ことになる。\n\n💡【プロのアドバイス】\n'risk [doing]' や 'take a chance' の客観的な論理表現で、リスクマネジメントや経営分析、医療のリスク評価で絶大な頻度を誇ります。"
    },
    {
        "id": "eiken_1_vocab_pay_tribute_to_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "pay tribute to",
        "options": ["〜に敬意を表する、賛辞を送る、称える", "〜を厳しく批判する、告発する", "〜に罰金を支払う、弁済する", "〜を過小評価する、無視する"],
        "correct": "〜に敬意を表する、賛辞を送る、称える",
        "hint": "💡 品詞: idiom (熟語) / 偉大な功績や死者に対して、公の場やスピーチで「最大限の敬意や賛辞、感謝」を表明すること",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜に敬意を表する、賛辞を送る、称える\n【例文】The prime minister paid tribute to the dedication of the healthcare workers during the pandemic.\n【訳】首相は、パンデミックの間における医療従事者たちの献身に敬意を表した（賛辞を送った）。\n\n💡【プロのアドバイス】\n公式セレモニー、受賞式、あるいは追悼スピーチ（eulogy）における極めて上品で公式な「敬意の表明」を意味します。"
    },
    {
        "id": "eiken_1_vocab_take_precedence_over_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "take precedence over",
        "options": ["〜より優先される、優先順位が高い", "〜より劣る、後回しにされる", "〜と完全に一致する、並行する", "〜に依存する、左右される"],
        "correct": "〜より優先される、優先順位が高い",
        "hint": "💡 品詞: idiom (熟語) / 重要度や緊急性において、他の物事より「前（precede）に置かれる、優先される」こと",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜より優先される、優先順位が高い\n【例文】In emergency response, saving human lives must take precedence over protecting property.\n【訳】緊急対応において、人命救助は財産の保護よりも優先されなければならない。\n\n💡【プロのアドバイス】\n'be more important than' や 'have priority over' の最もアカデミックで格式高い表現です。優先順位（precedence）の概念を語るコア熟語です。"
    },
    {
        "id": "eiken_1_vocab_fall_short_of_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "fall short of",
        "options": ["〜に達しない、及ばない、不足する", "〜を遥かに超える、上回る", "〜と完全に一致する、適合する", "〜を激しく批判する、攻撃する"],
        "correct": "〜に達しない、及ばない、不足する",
        "hint": "💡 品詞: idiom (熟語) / 期待、目標、基準、あるいは予算などのレベルに「届かない、ショートする」こと",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜に達しない、及ばない、不足する\n【例文】Unfortunately, the quarterly sales figures fell short of our original expectations.\n【訳】残念ながら、四半期の売上数値は私たちの当初の期待には及ばなかった（達しなかった）。\n\n💡【プロのアドバイス】\n期待や予想に「届かなかった」ことを冷静に評価する定番フレーズです。対義語は 'meet' や 'exceed'（超える）です。"
    },
    {
        "id": "eiken_1_vocab_bear_fruit_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "bear fruit",
        "options": ["実を結ぶ、成果を上げる、成功する", "失敗する、挫折する、水の泡になる", "花が咲く、始まりを迎える", "衰退する、消滅する"],
        "correct": "実を結ぶ、成果を上げる、成功する",
        "hint": "💡 品詞: idiom (熟語) / 長年の努力や研究、準備が植物のように「最終的に豊かな果実（成果）を実らせる」こと",
        "explanation": "【品詞】idiom (熟語)\n【意味】実を結ぶ、成果を上げる、成功する\n【例文】After years of intensive research, the scientist's hard work finally began to bear fruit.\n【訳】何年にもわたる徹底的な研究の後、その科学者の努力はついに実を結び始めた（成果を上げ始めた）。\n\n💡【プロのアドバイス】\n'succeed' や 'be successful' の洗練された比喩的表現で、ビジネスのプロジェクトや学問の努力を称える美しいイディオムです。"
    },
    {
        "id": "eiken_1_vocab_play_a_pivotal_role_in_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "play a pivotal role in",
        "options": ["〜において極めて重要な役割を果たす、中心的な役割を担う", "〜において無関係である、影響を与えない", "〜の障害となる、邪魔をする", "〜をただちに中止する、打ち切る"],
        "correct": "〜において極めて重要な役割を果たす、中心的な役割を担う",
        "hint": "💡 品詞: idiom (熟語) / 物事の展開や勝敗を決定づける「要（pivot）」となる最大の役割を演じる（play）こと",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜において極めて重要な役割を果たす、中心的な役割を担う\n【例文】The regional bank played a pivotal role in funding the local infrastructure project.\n【訳】その地方銀行は、地域のインフラ計画への資金提供において、極めて重要な（決定的な）役割を果たした。\n\n💡【プロのアドバイス】\n'play an important role' の最上位互換表現です。スピーキングやライティングで「彼（これ）が要だった」とアピールする強力な武器になります。"
    },
    {
        "id": "eiken_1_vocab_cast_doubt_on_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "cast doubt on",
        "options": ["〜に疑念を投げかける、疑問視する", "〜を完全に信じる、確信する", "〜を証明する、裏付ける", "〜を無視する、棚上げにする"],
        "correct": "〜に疑念を投げかける、疑問視する",
        "hint": "💡 品詞: idiom (熟語) / 既存の説やデータ、証拠に対して、影（cast）を落とすように「本当なのかと疑問を抱かせる」こと",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜に疑念を投げかける、疑問視する\n【例文】The new scientific study cast doubt on the safety of the widely used food additive.\n【訳】その新しい科学的調査は、広く使用されている食品添加物の安全性に疑念を投げかけた。\n\n💡【プロのアドバイス】\n'call into question' や 'challenge' に匹敵する知的表現です。これまでの常識や前提を揺るがすデータが出現した文脈で絶大な頻度を誇ります。"
    },
    {
        "id": "eiken_1_vocab_bring_to_light_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "bring to light",
        "options": ["〜を明るみに出す、暴露する、解明する", "〜を闇に葬る、隠蔽する", "〜を無視する、黙殺する", "〜を物理的に燃やす、焼却する"],
        "correct": "〜を明るみに出す、暴露する、解明する",
        "hint": "💡 品詞: idiom (熟語) / これまで暗闇に隠されていた重大な真実や秘密を「光の当たる場所へ連れてくる（明らかにする）」こと",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜を明るみに出す、暴露する、解明する\n【例文】The investigative journalist worked tirelessly to bring the corruption scandal to light.\n【訳】その調査ジャーナリストは、汚職スキャンダルを明るみに出す（暴露する）ために精力的に働いた。\n\n💡【プロのアドバイス】\n'reveal' や 'expose'、'uncover' の上品な表現です。不正の告発や、失われた歴史的真実の発見などで多用されます。"
    },
    {
        "id": "eiken_1_vocab_gain_ground_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "gain ground",
        "options": ["支持を得る、優勢になる、勢力を増す", "支持を失う、劣勢になる、後退する", "土地を購入する、開拓する", "中立を保つ、静観する"],
        "correct": "支持を得る、優勢になる、勢力を増す",
        "hint": "💡 品詞: idiom (熟語) / 戦争で地面（ground）を勝ち取って前進する様子から転じ、新しいアイデアや理論、政党が「大衆の支持を集めて優勢になる」こと",
        "explanation": "【品詞】idiom (熟語)\n【意味】支持を得る、優勢になる、勢力を増す\n【例文】The belief in clean energy alternatives has continued to gain ground globally.\n【訳】クリーンな代替エネルギーへの信念は、世界的に支持を得（優勢になり）続けている。\n\n💡【プロのアドバイス】\n'become more popular' や 'win support' の非常に知的なイディオムです。対義語は 'lose ground'（劣勢になる）です。"
    },
    {
        "id": "eiken_1_vocab_lose_ground_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "lose ground",
        "options": ["支持を失う、劣勢になる、勢力を失う", "支持を得る、優勢になる、前進する", "土地を売却する、失う", "安全を確保する、防衛する"],
        "correct": "支持を失う、劣勢になる、勢力を失う",
        "hint": "💡 品詞: idiom (熟語) / 戦争で陣地（ground）を奪われて後退する比喩から、競合他社や反対勢力に対して「支持や市場シェア、優位性を失う」こと",
        "explanation": "【品詞】idiom (熟語)\n【意味】支持を失う、劣勢になる、勢力を失う\n【例文】Our domestic products are losing ground to cheaper foreign imports.\n【訳】我が国の国産製品は、安価な海外からの輸入品に対してシェア（支持）を失いつつある。\n\n💡【プロのアドバイス】\n'gain ground' の完全な対義イディオムです。ビジネスのシェア競争や、政治的な世論調査、科学理論の衰退などで多用されます。"
    },
    {
        "id": "eiken_1_vocab_strike_a_balance_between_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "strike a balance between",
        "options": ["〜の間でバランスを取る、妥協点を見出す", "〜のどちらか一方を極端に選択する", "〜の対立を激化させる、対抗する", "〜の双方を完全に破棄する、無視する"],
        "correct": "〜の間でバランスを取る、妥協点を見出す",
        "hint": "💡 品詞: idiom (熟語) / 対立する2つの極端な選択肢（例：仕事と私生活）の間で、天秤を叩いて（strike）ちょうど良い「均衡点」を見つけること",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜の間でバランスを取る、妥協点を見出す\n【例文】Working parents often struggle to strike a balance between career and family.\n【訳】働く親たちは、キャリアと家庭の間でバランスを取る（妥協点を見出す）ことにしばしば苦心する。\n\n💡【プロのアドバイス】\n'find a compromise' の極めて知的で肯定的な代替イディオムです。エッセイライティングやスピーキングの「結論部分」で完璧な説得力を発揮します。"
    },
    {
        "id": "eiken_1_vocab_make_headway_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "make headway",
        "options": ["前進する、進捗を遂げる、障害を克服して進む", "後退する、停滞する、行き詰まる", "頭痛を覚える、体調を崩す", "計画を急遽変更する"],
        "correct": "前進する、進捗を遂げる、障害を克服して進む",
        "hint": "💡 品詞: idiom (熟語) / 船が逆風や荒波に抗って前方の進路（headway）を「切り拓いて前進する」比喩から、困難な状況下で進捗をあげること",
        "explanation": "【品詞】idiom (熟語)\n【意味】前進する、進捗を遂げる、進む\n【例文】The police have made significant headway in their investigation of the complex case.\n【訳】警察は、その複雑な事件の捜査において、重要な前進（進捗）を遂げた。\n\n💡【プロのアドバイス】\n'make progress' のより臨場感と困難克服のニュアンスを含んだ高度表現です。'make headway with / in [something]' の形で好まれます。"
    },
    {
        "id": "eiken_1_vocab_take_for_granted_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "take for granted",
        "options": ["〜を当然のことと思う、〜のありがたみを忘れる", "〜を奇跡と感謝する、重んじる", "〜を強く疑う、信用しない", "〜を公式に承認する、許可する"],
        "correct": "〜を当然のことと思う、〜のありがたみを忘れる",
        "hint": "💡 品詞: idiom (熟語) / すでに手元にある安全、平和、愛情などを、失う可能性を考えずに「あって当然のもの」と錯覚すること",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜を当然のことと思う、〜のありがたみを忘れる\n【例文】We should never take our freedom and health for granted.\n【訳】私たちは、自らの自由や健康を決して当然のことと思って（ありがたみを忘れて）はならない。\n\n💡【プロのアドバイス】\n'take [something] for granted'（〜を当然と思う）は極めて一般的な口語・文語表現です。日常会話から社会の論説まで幅広く浸透しています。"
    },
    {
        "id": "eiken_1_vocab_lose_sight_of_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "lose sight of",
        "options": ["〜を見失う、忘れる、軽視する", "〜をはっきりと目撃する、視界にとらえる", "〜を執拗に追求する、追跡する", "〜を注意深く保護する、監視する"],
        "correct": "〜を見失う、忘れる、軽視する",
        "hint": "💡 品詞: idiom (熟語) / 日常の細かな業務や目先の利益に囚われ、最も重要な「本来の目的や大局」を視界（sight）から失ってしまうこと",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜を見失う、忘れる、軽視する\n【例文】In our drive for profit, we must not lose sight of our original ethical principles.\n【訳】利益の追求の中で、私たちは本来の倫理的原則を見失っては（忘れては）ならない。\n\n💡【プロのアドバイス】\n'forget' や 'ignore' の非常に感情的・知的なメタファー表現です。'lose sight of the main goal'（本質的目標を見失う）などのフレーズはエッセイの警告文で極めて効果的です。"
    },
    {
        "id": "eiken_1_vocab_reap_the_benefits_of_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "reap the benefits of",
        "options": ["〜の恩恵を享受する、利益を得る、努力の果実を収穫する", "〜の代償を支払う、痛い目を見る", "〜の計画を妨害する、阻止する", "〜を他人に譲渡する、寄付する"],
        "correct": "〜の恩恵を享受する、利益を得る、努力の果実を収穫する",
        "hint": "💡 品詞: idiom (熟語) / 農業で豊かな作物を「収穫する（reap）」比喩から、これまでの賢明な投資や努力の「恩恵（benefits）を完璧に受け取る」こと",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜の恩恵を享受する、利益を得る、収穫する\n【例文】Individuals who exercise regularly will eventually reap the benefits of a healthy lifestyle.\n【訳】定期的に運動する個人は、最終的に健康的なライフスタイルの恩恵を享受する（収穫を得る）ことになる。\n\n💡【プロのアドバイス】\n'enjoy the advantages of' を文学的・能動的にした表現です。長期的な努力やインフラ投資の成功などを肯定的に評価する文脈で使われます。"
    },
    {
        "id": "eiken_1_vocab_set_the_stage_for_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "set the stage for",
        "options": ["〜のお膳立てをする、舞台を整える、〜の端緒となる", "〜を直前に台無しにする、破滅させる", "〜の発表を永久に延期する", "〜を徹底的に模倣する、再現する"],
        "correct": "〜のお膳立てをする、舞台を整える、〜の端緒となる",
        "hint": "💡 品詞: idiom (熟語) / 役者が登場する前に劇場で「舞台（stage）のセットを整える」比喩から、大変化や次の歴史的展開が起こるための「完璧な前提条件を作る」こと",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜のお膳立てをする、舞台を整える、〜の端緒となる\n【例文】The newly signed economic treaty is expected to set the stage for unprecedented regional growth.\n【訳】新たに署名された経済条約は、前例のない地域の成長へのお膳立てをする（舞台を整える）と期待されている。\n\n💡【プロのアドバイス】\n'pave the way for'（〜への道を開く）に酷似した大局表現です。歴史的合意、科学的大発見の前提、あるいは紛争の勃発など、大イベントの「下地作り」を表現します。"
    },
    {
        "id": "eiken_1_vocab_take_account_of_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "take account of",
        "options": ["〜を考慮に入れる、酌量する、計算に入れる", "〜を完全に無視する、計算から除外する", "〜を公式に告発する、提訴する", "〜を他人に説明する、報告する"],
        "correct": "〜を考慮に入れる、酌量する、計算に入れる",
        "hint": "💡 品詞: idiom (熟語) / 意思決定や分析を行う際に、ある重要な要素や条件を「無視せずに計算・評価の一部に入れる」こと",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜を考慮に入れる、酌量する、計算に入れる\n【例文】The urban planner must take account of rapid population growth when designing new roads.\n【訳】都市計画者は、新しい道路を設計する際、急速な人口増加を考慮に入れなければならない。\n\n💡 =【プロのアドバイス】\n'consider' や 'take [something] into consideration / account' の上品な表現で、客観的な分析や要件定義の論考で多用されます。"
    },
    {
        "id": "eiken_1_vocab_put_an_end_to_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "put an end to",
        "options": ["〜を終わらせる、〜に終止符を打つ、廃止する", "〜を新しく開始する、創設する", "〜を意図的に引き延ばす、遅延させる", "〜を陰でこっそり支援する"],
        "correct": "〜を終わらせる、〜に終止符を打つ、廃止する",
        "hint": "💡 品詞: idiom (熟語) / 長年続いてきた悪い習慣、不正、戦争、あるいは非効率な制度などを、強い決意をもって「終了させる（終止符を打つ）」こと",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜を終わらせる、〜に終止符を打つ、廃止する\n【例文】The new law was specifically designed to put an end to corporate tax evasion.\n【訳】その新しい法律は、企業の脱税行為に終止符を打つ（終わらせる）ために特別に設計された。\n\n💡【プロのアドバイス】\n'stop' や 'abolish' をより能動的・力強くしたイディオムです。悪習や不正を根絶する文脈で強力な説得力を持ちます。"
    },
    {
        "id": "eiken_1_vocab_stand_to_reason_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "stand to reason",
        "options": ["理にかなっている、当然である、論理的に自明である", "矛盾している、荒唐無稽である、理不尽である", "激しい議論を引き起こす", "誰にも理解できない"],
        "correct": "理にかなっている、当然である、論理的に自明である",
        "hint": "💡 品詞: idiom (熟語) / 提示された前提から考えて、その結論になることが「理性（reason）に照らして誰の目にも明らかで当然である」こと",
        "explanation": "【品詞】idiom (熟語)\n【意味】理にかなっている、当然である、論理的に自明である\n【例文】It stands to reason that if you do not study, you will not pass the difficult exam.\n【訳】勉強しなければ、その難関試験に合格しないのは当然である（理にかなっている）。\n\n💡【プロのアドバイス】\n'It stands to reason that [clause]'（〜なのは論理的当然である）の形で文頭で使われ、相手の反論を封じる極めて論理的で強力なフレーズです。"
    },
    {
        "id": "eiken_1_vocab_go_hand_in_hand_with_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "go hand in hand with",
        "options": ["〜と密接に関連している、並行する、〜と切り離せない", "〜と激しく対立する、矛盾する", "〜の後に続いて遅れる", "〜を完全に破壊する"],
        "correct": "〜と密接に関連している、並行する、〜と切り離せない",
        "hint": "💡 品詞: idiom (熟語) / 二人が「手を取り合って（hand in hand）一緒に歩む」様子から、2つの現象や事実が常にセットで発生し密接に関連していること",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜と密接に関連している、並行する、〜と切り離せない\n【例文】Economic prosperity usually goes hand in hand with increased investments in education.\n【訳】経済的繁栄は、通常、教育への投資の増加と密接に関連している（切り離せない）。\n\n💡【プロのアドバイス】\n'be closely linked to' の非常に美しい文学的・論理的イディオムで、因果関係や相関関係をエレガントに論述する際に好まれます。"
    },
    {
        "id": "eiken_1_vocab_comply_with_15",
        "type": "idiom",
        "mode": "EN_TO_JP",
        "examSection": "VOCAB",
        "taskLabel": "1級 必須熟語",
        "question": "comply with",
        "options": ["〜に従う、遵守する、満たす", "〜に違反する、拒絶する", "〜を激しく批判する、告発する", "〜を大幅に延期する"],
        "correct": "〜に従う、遵守する、満たす",
        "hint": "💡 品詞: idiom (熟語) / 法律、命令、安全基準、あるいは契約上の要件に対して「それに完璧に従い（comply）違反しない」こと",
        "explanation": "【品詞】idiom (熟語)\n【意味】〜に従う、遵守する、満たす\n【例文】All imported medical devices must strictly comply with national safety regulations.\n【訳】すべての輸入医療機器は、国の安全基準を厳格に遵守しなければ（従わなければ）ならない。\n\n💡【プロのアドバイス】\n'obey' や 'follow'、'conform to' に代わる、ビジネス・コンプライアンス（法令遵守）や法務の絶対最重要表現です。"
    }
];

// closingBracketIndex から先を置換する
const insertion = ",\n" + newIdioms.map(q => JSON.stringify(q, null, 4)).join(",\n");
const result = fileContent.substring(0, closingBracketIndex) + insertion + fileContent.substring(closingBracketIndex);

fs.writeFileSync(filePath, result, 'utf8');
console.log("SUCCESS: Injected 25 idioms successfully!");
