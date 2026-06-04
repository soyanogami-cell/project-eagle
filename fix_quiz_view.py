import re

filepath = './frontend/src/components/QuizView.js'
with open(filepath, 'r') as f:
    content = f.read()

# Replace .replace(/\s+/g, '') with .replace(/[^\S\n]+/g, '')
content = content.replace(".replace(/\\s+/g, '')", ".replace(/[^\\S\\n]+/g, '')")

# Replace .replace(/\s+/g, ' ') with .replace(/[^\S\n]+/g, ' ')
content = content.replace(".replace(/\\s+/g, ' ')", ".replace(/[^\\S\\n]+/g, ' ')")

# Also add lineHeight: '2.2' to the container for ReadingQuestionView
# It currently has: lineHeight: '1.8', fontSize: '1.25em'
content = content.replace("lineHeight: '1.8', fontSize: '1.25em'", "lineHeight: '2.2', fontSize: '1.25em'")

with open(filepath, 'w') as f:
    f.write(content)
