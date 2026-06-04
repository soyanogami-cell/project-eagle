import os
with open('frontend/src/data/courses/jlpt_n3/listening_point_custom.js', 'r', encoding='utf-8') as f:
    text = f.read()

fixes = {
    'ポケットに入れていた私の財布をどこかで落としたことに気がついたんです。': '自分の財布を落としたことに気づいたんです。',
    'スポーツそのものを純粋に楽しむ心を忘れないようにしてきたからです。': 'このスポーツそのものを楽しむ心を忘れないようにしてきたからです。'
}

for old, new in fixes.items():
    if old in text:
        text = text.replace(f'hint_keyword: "{old}"', f'hint_keyword: "{new}"')
        
with open('frontend/src/data/courses/jlpt_n3/listening_point_custom.js', 'w', encoding='utf-8') as f:
    f.write(text)
