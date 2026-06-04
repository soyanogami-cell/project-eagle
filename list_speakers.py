import re

def extract_speakers(filepath):
    speakers = set()
    try:
        with open(filepath, "r") as f:
            text = f.read()
            # Find "speaker": "..." or speaker: "..."
            matches = re.findall(r"speaker:\s*[\"']([^\"']+)[\"']", text)
            matches.extend(re.findall(r"\"speaker\":\s*[\"']([^\"']+)[\"']", text))
            for m in matches:
                speakers.add(m)
    except FileNotFoundError:
        pass
    return speakers

s1 = extract_speakers("frontend/src/data/courses/jlpt_n3/listening_task_custom.js")
s2 = extract_speakers("scripts/build_n3_custom_40.py")

print("All speakers:")
for s in sorted(list(s1.union(s2))):
    print(s)
