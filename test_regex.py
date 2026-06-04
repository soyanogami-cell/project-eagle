import re

bWord = "平成20年に"
kWord = "へいせいにじゅうねんに"
# Regex: ^(.+?).*?(.+?)に$
pattern = re.compile(r"^(.+?).*?(.+?)に$")
match = pattern.match(kWord)
if match:
    print(f"Match 1: {match.group(1)}")
    print(f"Match 2: {match.group(2)}")
else:
    print("No match")
