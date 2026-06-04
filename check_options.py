import re
with open('frontend/src/data/courses/jlpt_n3/listening_overview_custom.js', 'r') as f:
    text = f.read()

blocks = text.split('id: "')
if len(blocks) == 1:
    blocks = text.split('"id": "')

for block in blocks[1:]:
    id_match = block.split('"', 1)[0]
    
    options_match = re.search(r'(?:"options"|options):\s*\[(.*?)\]', block, re.DOTALL)
    correct_match = re.search(r'(?:"correctAnswer"|correctAnswer):\s*"(.*?)"', block)
    
    if options_match and correct_match:
        options_text = options_match.group(1)
        # extract strings from options_text
        options = re.findall(r'"(.*?)"', options_text)
        correct = correct_match.group(1)
        
        if correct not in options:
            print(f"Error in {id_match}: correct answer '{correct}' not in options {options}")
        else:
            # print index
            pass
            # print(f"OK {id_match}: correct answer is option {options.index(correct) + 1}")
    else:
        print(f"Could not parse {id_match}")
