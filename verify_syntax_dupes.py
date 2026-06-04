import re
import os

files = [
    './frontend/src/data/questions_n3_syntax_1.js',
    './frontend/src/data/questions_n3_syntax_2.js'
]

def strip_ruby(text):
    return re.sub(r'\([^)]+\)', '', text)

def clean(text):
    t = strip_ruby(text)
    return re.sub(r'[。、！？\s]', '', t)

for filepath in files:
    if not os.path.exists(filepath):
        continue
    with open(filepath, 'r') as f:
        content = f.read()

    # Find all question blocks conservatively
    blocks = re.findall(r'{\s*"id":\s*"(n3_s_\d+)".*?"display":\s*"([^"]+)".*?"choices":\s*\[(.*?)\]', content, re.DOTALL)
    for qid, display, choices_str in blocks:
        choices = re.findall(r'"([^"]+)"', choices_str)
        # Parse display "prefix ＿＿ ... ＿＿ suffix"
        match = re.search(r'^(.*?)[＿＿★].*[＿＿★](.*?)$', display)
        if match:
            prefix = match.group(1).strip()
            suffix = match.group(2).strip()
            
            suffix_clean = clean(suffix)
            prefix_clean = clean(prefix)

            # Suffix check
            for c in choices:
                c_clean = clean(c)
                if c_clean and suffix_clean.startswith(c_clean):
                    print(f"[Dupe Suffix] {qid}")
                    print(f"Choice: {c}")
                    print(f"Suffix: {suffix}")
                    print(f"Display: {display}")
                    print("---")
                    
            # Prefix check
            for c in choices:
                c_clean = clean(c)
                if c_clean and prefix_clean.endswith(c_clean):
                    print(f"[Dupe Prefix] {qid}")
                    print(f"Choice: {c}")
                    print(f"Prefix: {prefix}")
                    print(f"Display: {display}")
                    print("---")
