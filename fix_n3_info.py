import re

filepath = './frontend/src/data/questions_n3_reading_info.js'
with open(filepath, 'r') as f:
    content = f.read()

# Replace typos in pronunciation strings
replacements = {
    "ごまえのぶ": "ごぜんのぶ",
    "うつじかん": "うけつけじかん",
    "みなが・たいじゅう": "しんちょう・たいじゅう"
}

for old, new in replacements.items():
    content = content.replace(old, new)

with open(filepath, 'w') as f:
    f.write(content)

print("INFO JS UPDATED")
