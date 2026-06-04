import urllib.request
import re
import os

chars = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんアイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン"

stroke_data = "const STROKE_DATA = {\n"

for char in chars:
    code = f"{ord(char):05x}"
    url = f"https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/{code}.svg"
    try:
        req = urllib.request.Request(url)
        with urllib.request.urlopen(req) as res:
            svg = res.read().decode('utf-8')
            paths = re.findall(r'<path[^>]*d="([^"]+)"', svg)
            if paths:
                stroke_data += f"  '{char}': [\n"
                for p in paths:
                    stroke_data += f"    '{p}',\n"
                stroke_data += f"  ],\n"
            else:
                print(f"No paths found for {char}")
    except Exception as e:
        print(f"Failed to fetch {char} ({code}): {e}")

stroke_data += "};\n\nexport default STROKE_DATA;\n"

with open('./frontend/src/data/courses/kana/stroke_data.js', 'w') as f:
    f.write(stroke_data)

print("Done updating stroke_data.js")
