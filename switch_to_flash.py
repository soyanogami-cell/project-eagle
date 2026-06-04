import os
import glob

for filepath in glob.glob("scripts/gen_*_vocab_pro_31_part2.py"):
    with open(filepath, "r") as f:
        content = f.read()
    
    content = content.replace('gemini-1.5-flash', 'gemini-2.5-flash')
    
    with open(filepath, "w") as f:
        f.write(content)
    print(f"Updated {filepath}")
