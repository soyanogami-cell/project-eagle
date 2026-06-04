"""Add ruby annotations to listening_overview_custom.js question fields"""

RUBY_MAP = {
    "女の人は何について話していますか。": "[女](おんな)の[人](ひと)は[何](なに)について[話](はな)していますか。",
    "男の人は何について話していますか。": "[男](おとこ)の[人](ひと)は[何](なに)について[話](はな)していますか。",
    "会社で、男の人は主に何について話していますか。": "[会社](かいしゃ)で、[男](おとこ)の[人](ひと)は[主](おも)に[何](なに)について[話](はな)していますか。",
    "男の学生は、主に何について話していますか。": "[男](おとこ)の[学生](がくせい)は、[主](おも)に[何](なに)について[話](はな)していますか。",
    "男の人は、主に何について話していますか。": "[男](おとこ)の[人](ひと)は、[主](おも)に[何](なに)について[話](はな)していますか。",
    "男の人が一番言いたいことは何ですか。": "[男](おとこ)の[人](ひと)が[一番](いちばん)[言](い)いたいことは[何](なん)ですか。",
    "女の人が一番言いたいことは何ですか。": "[女](おんな)の[人](ひと)が[一番](いちばん)[言](い)いたいことは[何](なん)ですか。",
    "女の学生は、何について話していますか。": "[女](おんな)の[学生](がくせい)は、[何](なに)について[話](はな)していますか。",
    "このアナウンスで、一番伝えたいことは何ですか。": "このアナウンスで、[一番](いちばん)[伝](つた)えたいことは[何](なん)ですか。",
    "女の学生は主に何について話していますか。": "[女](おんな)の[学生](がくせい)は[主](おも)に[何](なに)について[話](はな)していますか。",
    "女の人は、何について話していますか。": "[女](おんな)の[人](ひと)は、[何](なに)について[話](はな)していますか。",
    "二人は主に何について話していますか。": "[二人](ふたり)は[主](おも)に[何](なに)について[話](はな)していますか。",
}

path = './frontend/src/data/courses/jlpt_n3/listening_overview_custom.js'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# Skip lines that already have ruby (like line 631)
import re
count = 0
for old, new in RUBY_MAP.items():
    # Only replace instances that don't already have ruby markers
    # Find all occurrences and replace only those without brackets
    positions = []
    start = 0
    while True:
        idx = content.find(old, start)
        if idx == -1:
            break
        # Check if this occurrence already has ruby (look for [ before it on same line)
        line_start = content.rfind('\n', 0, idx) + 1
        line = content[line_start:idx]
        if '[' not in old:  # original has no brackets = no ruby yet
            positions.append(idx)
        start = idx + len(old)

    for pos in reversed(positions):
        content = content[:pos] + new + content[pos + len(old):]
        count += 1

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f"Updated {count} question instances with ruby annotations.")
