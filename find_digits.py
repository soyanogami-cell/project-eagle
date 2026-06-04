import re
import json

files = [
    './frontend/src/data/questions_n3_reading_short.js',
    './frontend/src/data/questions_n3_reading_mid.js',
    './frontend/src/data/questions_n3_reading_long.js',
    './frontend/src/data/questions_n3_reading_info.js'
]

for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    blocks = re.findall(r"(passage:[^\n]+)\n\s*(pronunciation:[^\n]+)", content)
    for p, pr in blocks:
        digits = re.findall(r'\d+', p)
        if digits:
            # Check if those same digits appear in the pronunciation
            # If not, print it out to see!
            has_all_digits = all(d in pr for d in digits)
            if not has_all_digits:
                print(f"File: {filepath}")
                print(f"  {p}")
                print(f"  {pr}")
                print("-" * 40)
