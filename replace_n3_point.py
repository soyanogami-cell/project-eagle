import re

with open('frontend/src/data/questions_n3_listening.js', 'r', encoding='utf-8') as f:
    text = f.read()

# Replace export const n3_listening_point = [ ... ];
# with custom import
pattern = re.compile(r'export const n3_listening_point = \[\s*[\s\S]*?\];', re.MULTILINE)
replacement = "import { n3_listening_point as custom_point } from './courses/jlpt_n3/listening_point_custom.js';\nexport const n3_listening_point = custom_point;"

new_text = pattern.sub(replacement, text, count=1)

with open('frontend/src/data/questions_n3_listening.js', 'w', encoding='utf-8') as f:
    f.write(new_text)

print("Replacement successful.")
