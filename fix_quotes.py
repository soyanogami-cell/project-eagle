with open("frontend/src/data/courses/jlpt_n3/listening_point_custom.js", "r", encoding="utf-8") as f:
    text = f.read()

# Replace sequence of backslash backslash quote (which is what caused the syntax error)
# with just single quotes.
text = text.replace('\\\\"', "'")

with open("frontend/src/data/courses/jlpt_n3/listening_point_custom.js", "w", encoding="utf-8") as f:
    f.write(text)

