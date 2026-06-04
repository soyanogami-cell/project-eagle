import re

files = [
    './frontend/src/data/questions_n3_reading_long.js',
    './frontend/src/data/questions_n3_reading_info.js'
]

# We want to remove all spaces (but preserve \n) specifically inside the 'pronunciation' field if it matches our 9 new passages.
# Actually, wait. ANY space in 'pronunciation' that isn't in 'passage' will cause length mismatch!
# In N3 reading, the original AI generated 'pronunciation' NEVER used spaces for separation.
# Is it safe to just remove all spaces (both full width and half width) from ALL pronunciation strings?
# Wait! What if passage has "English text " with a space? "10: 00"?
# Let's just strip spaces ONLY from the passages we modified! Or just strip spaces if it causes a mismatch.

for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    blocks = re.findall(r"(passage:\s*'([^']+)'[\s\S]*?pronunciation:\s*'([^']+)')", content)
    
    modified = False
    for full_match, pstr, kstr in blocks:
        # Check if length would mismatch
        def pad(s):
            s = re.sub(r'([。、！？!?\n])', r' \1 ', s)
            s = re.sub(r'\s+', ' ', s)
            return s.strip()
        
        pWords = pad(pstr).split(' ')
        kWords = pad(kstr).split(' ')
        
        if len(pWords) != len(kWords):
            # Try removing all spaces from kStr
            new_kstr = kstr.replace(' ', '').replace('　', '')
            new_kWords = pad(new_kstr).split(' ')
            if len(pWords) == len(new_kWords):
                content = content.replace(f"pronunciation: '{kstr}'", f"pronunciation: '{new_kstr}'")
                modified = True
            else:
                # If it STILL mismatches, we have a bigger problem!
                # Wait... maybe pstr has spaces explicitly?
                print(f"Still mismatched even without spaces! P:{len(pWords)} K:{len(new_kWords)}")
                print(pstr[:30])

    if modified:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)

print("Fixed space mismatches!")
