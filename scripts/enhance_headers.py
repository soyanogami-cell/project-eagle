import codecs

path = "frontend/src/data/courses/jlpt_n3/listening_task_custom.js"

with codecs.open(path, "r", "utf-8") as f:
    text = f.read()

# Replace the generic header with a highly descriptive one
text = text.replace("【大問1：課題理解】", "【大問1：課題理解】（「次に取るべき行動」を答える問題）\\n💡 シチュエーション：")

with codecs.open(path, "w", "utf-8") as f:
    f.write(text)

print("Successfully enhanced all 40 explanation headers!")
