import re

with open("scripts/build_n3_custom_audio_gemini_v2.py", "r") as f:
    content = f.read()

content = content.replace(
    r"q_match = re.search(r'question:\s*\"(.*?)\"', block)",
    r"q_match = re.search(r'(?:\"question\"|question):\s*\"(.*?)\"', block)"
)

# Fix script match to properly grab lines even if indented differently
content = content.replace(
    r"script_match = re.search(r'script:\s*\[([\s\S]*?)\]\s*,', block)",
    r"script_match = re.search(r'(?:\"script\"|script):\s*\[([\s\S]*?)\]\s*,', block)"
)

with open("scripts/build_n3_custom_audio_gemini_v2.py", "w") as f:
    f.write(content)
