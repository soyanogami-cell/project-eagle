import re

with open('frontend/src/data/courses/jlpt_n3/listening_point_custom.js', 'r', encoding='utf-8') as f:
    text = f.read()

fixes = {
    '"もう一(ひと)つのツアーよりも[値段](ねだん)が[安](やす)いから"': '"もう[一](ひと)つのツアーよりも[値段](ねだん)が[安](やす)いから"',
    '"ベッドの[下](した)を綺麗(きれい)に[掃除](そうじ)をしたいから"': '"ベッドの[下](した)を[綺麗](きれい)に[掃除](そうじ)をしたいから"'
}

for old, new in fixes.items():
    if old in text:
        text = text.replace(old, new)
        print(f"Fixed: {old}")
    else:
        print(f"NOT FOUND: {old}")

with open('frontend/src/data/courses/jlpt_n3/listening_point_custom.js', 'w', encoding='utf-8') as f:
    f.write(text)

