import re

with open('frontend/src/data/courses/jlpt_n3/listening_point_custom.js', 'r', encoding='utf-8') as f:
    text = f.read()

replacements = {
    "n3_listen_point_custom_011": "急に教室のエアコンが壊れちゃったみたいで",
    "n3_listen_point_custom_013": "当日の朝は、普段飲んでいる薬でも、絶対に飲んではいけません。",
    "n3_listen_point_custom_014": "夜中でも大型のトラックがビュンビュン走るから、その音がうるさくて、全然よく眠れない",
    "n3_listen_point_custom_015": "ポケットに入れていた私の財布をどこかで落としたことに気がついたんです。",
    "n3_listen_point_custom_018": "スポーツそのものを純粋に楽しむ心を忘れないようにしてきたからです。",
    "n3_listen_point_custom_020": "実は、来週まったく同じシリーズの新しいモデルが発売されるらしくて",
    "n3_listen_point_custom_023": "実は、最近うちで飼っている犬の具合があまりよくなくて",
    "n3_listen_point_custom_025": "一番嬉しいのはお昼ご飯がついていることなの。",
    "n3_listen_point_custom_027": "新しく来た先生の授業が、なんだかつまらないのよね。",
    "n3_listen_point_custom_029": "今週末にインターネットで注文した大きな本棚が届くんだ。",
    "n3_listen_point_custom_030": "来週から二人暮らし用の今よりずっと大きなベッドを買う予定なんです。",
    "n3_listen_point_custom_033": "昨日から少し胃の調子が悪くてね。",
    "n3_listen_point_custom_034": "あの人気店だと、注文してから軽く20分は待たされるから、絶対に会議の時間に間に合わないわよ。",
    "n3_listen_point_custom_036": "３階の部屋にしか、その専用の機械（プロジェクター）が置いてないことに気づいたのよ。",
    "n3_listen_point_custom_038": "普通の洗濯では落ちない特殊な油のシミがございまして",
    "n3_listen_point_custom_039": "先月その映画の元の話になった原作の小説を読んだんだけど",
    "n3_listen_point_custom_040": "自然の心地よい風を感じながら音楽を聴けるなんて、最高じゃない？"
}

# A robust way: find the exact current hint and replace it.
ids = list(dict.fromkeys(re.findall(r'n3_listen_point_custom_\d{3}', text)))

for task_id in ids:
    if task_id in replacements:
        idx = text.find(f'"{task_id}"')
        if idx == -1: idx = text.find(task_id)
        end_idx = text.find('},', idx)
        if end_idx == -1: end_idx = text.find('}', idx)
        
        block = text[idx:end_idx]
        
        # Extract existing hint
        hq = re.search(r'hint_keyword\s*:\s*"(.*?)"', block)
        if hq:
            old_hint = hq.group(1)
            new_hint = replacements[task_id]
            # Replace in text exactly
            text = text.replace(f'hint_keyword: "{old_hint}"', f'hint_keyword: "{new_hint}"')
            print(f"Replaced {task_id}")

with open('frontend/src/data/courses/jlpt_n3/listening_point_custom.js', 'w', encoding='utf-8') as f:
    f.write(text)

