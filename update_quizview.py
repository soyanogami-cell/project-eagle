import re

with open("frontend/src/components/QuizView.js", "r") as f:
    content = f.read()

# Replace hideTopPlayer logic with ID logic just to be safe and explicit
content = content.replace(
    "{!question.hideTopPlayer && (",
    "{!(question.id && question.id.includes('_listen_')) && ("
)
content = content.replace(
    "{question.id && !question.hideTopPlayer ? (",
    "{question.id && !question.id.includes('_listen_') ? ("
)

with open("frontend/src/components/QuizView.js", "w") as f:
    f.write(content)
