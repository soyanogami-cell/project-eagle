import re

files = ['frontend/src/data/questions_n5_syntax.js', 'frontend/src/data/questions_n4_syntax.js']

for fp in files:
    with open(fp, 'r') as f:
        content = f.read()
    
    # allow quotes around keys, and allow english to be string OR array
    pattern = re.compile(r'(?:"id"|id)\s*:\s*"([^"]+)"[\s\S]*?(?:"english"|english)\s*:\s*(?:\[([\s\S]*?)\]|"([^"]+)")[\s\S]*?(?:"hiragana"|hiragana)\s*:\s*"([^"]+)"')
    matches = pattern.findall(content)
    print(f"Found {len(matches)} in {fp}")
    if matches:
        print("Example ID:", matches[0][0])
