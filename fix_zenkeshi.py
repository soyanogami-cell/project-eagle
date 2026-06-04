with open('frontend/src/data/courses/jlpt_n3/listening_task_custom.js', 'r', encoding='utf-8') as f:
    text = f.read()

text = text.replace('"[部屋](へや)の[電気](でんき)を[全消](ぜんけ)して[待](ま)つ"', '"[部屋](へや)の[電気](でんき)を[全部](ぜんぶ)[消](け)して[待](ま)つ"')

with open('frontend/src/data/courses/jlpt_n3/listening_task_custom.js', 'w', encoding='utf-8') as f:
    f.write(text)

print("Fixed!")
