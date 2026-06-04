import re
file_paths = ["frontend/src/data/questions_n3_syntax_1.js", "frontend/src/data/questions_n3_syntax_2.js"]

replacements = {
    "毎日 いきている": "まいにち いきている",
    "自由に": "じゆうに",
    "１日で": "いちにちで",
    "犬 を": "いぬ を",
    "わけには 限らない": "わけには かぎらない",
    "何曜日だっけ？": "なんようびだっけ？",
    "８時に": "はちじに",
}

for fp in file_paths:
    with open(fp, "r") as f:
        content = f.read()
    
    for old, new in replacements.items():
        content = content.replace(old, new)
        
    with open(fp, "w") as f:
        f.write(content)

print("Fixed!")
