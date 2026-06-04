import re
import glob

files = glob.glob('./frontend/src/data/questions_n3_reading_*.js')

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    blocks = re.findall(r"(id:\s*'([a-zA-Z0-9_]+)'[\s\S]*?(?:passage|sentence):\s*'([^']+)'[\s\S]*?pronunciation:\s*')([^']+)'", content)
    
    new_content = content
    for full_match, qid, pstr, kstr in blocks:
        # If there's Kanji in kstr, we must fix it
        kstr_new = kstr.replace("20日", "20にち")
        if kstr != kstr_new:
            old_str = full_match + kstr + "'"
            new_str = full_match + kstr_new + "'"
            new_content = new_content.replace(old_str, new_str)

    if content != new_content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {filepath}")
    else:
        print(f"No changes for {filepath}")

for filepath in files:
    process_file(filepath)
