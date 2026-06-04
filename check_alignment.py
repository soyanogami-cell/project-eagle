import re, json
with open('frontend/src/data/courses/jlpt_n3/listening_overview_custom.js', 'r') as f:
    text = f.read()

# Try to parse the JS as JSON by stripping the export
json_text = text.replace('export const listeningOverviewData = ', '').strip()
if json_text.endswith(';'):
    json_text = json_text[:-1]

# It might not be strict JSON (unquoted keys). We'll use a regex approach instead.
blocks = text.split('"id": "')
if len(blocks) == 1:
    blocks = text.split('id: "')

for block in blocks[1:]:
    id_match = block.split('"', 1)[0]
    
    script_match = re.search(r'(?:"script"|script):\s*\[([\s\S]*?)\]\s*,', block)
    options_match = re.search(r'(?:"options"|options):\s*\[(.*?)\]', block, re.DOTALL)
    
    if script_match and options_match:
        script_text = script_match.group(1)
        options_text = options_match.group(1)
        
        # Extract script lines that are spoken options (一番, 二番, etc)
        spoken_options = []
        for m in re.finditer(r'(?:"text"|text):\s*"([^"]+)"', script_text):
            t = m.group(1)
            if t.startswith("一番。") or t.startswith("二番。") or t.startswith("三番。") or t.startswith("四番。"):
                spoken_options.append(t)
                
        # Extract options array
        options = re.findall(r'"(.*?)"', options_text)
        
        # Check alignment
        for i, spoken in enumerate(spoken_options):
            if i < len(options):
                expected = ["一番。", "二番。", "三番。", "四番。"][i] + options[i]
                if spoken != expected:
                    print(f"Misalignment in {id_match}:")
                    print(f"  Spoken: {spoken}")
                    print(f"  Option array expects: {expected}")
    else:
        print(f"Could not parse {id_match}")
