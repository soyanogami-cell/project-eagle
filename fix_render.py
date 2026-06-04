import re

filepath = './frontend/src/utils/textUtils.js'
with open(filepath, 'r') as f:
    content = f.read()

oldRegex = r"const regex = /\(\\[[^\\]]+\\]\\\([^)]+\\\)|【[^】]+】|\[\\u4e00-\\u9faf\\u3005\]\+\(\?:\\\(\[\\u3040-\\u309f\]\+\\\)\)\?|\[\\u30a0-\\u30ffー\]\+|___\+|\(\?:です\|ます\|ました\|ません\|でした\|だ\|じゃありません\|ではありません\|ください\|ましょう\|ませんか\)\(\?=\[。、！？!\?\]\*\$\)\|\[。、！？!\?\\s\\n\]\+|\[\\u3040-\\u309f\]\+|\[a-zA-Z0-9'’\]\+\)/g;"
newRegex = r"const regex = /(\[[^\]]+\]\([^)]+\)|[\u4e00-\u9faf\u3005]+(?:\([\u3040-\u309f]+\))?|[\u30a0-\u30ffー]+|___+|(?:です|ます|ました|ません|でした|だ|じゃありません|ではありません|ください|ましょう|ませんか)(?=[。、！？!?]*$)|[。、！？!?\s\n]+|[\u3040-\u309f]+|[a-zA-Z0-9'’]+)/g;"
content = content.replace("const regex = /(\\[[^\\]]+\\]\\([^)]+\\)|【[^】]+】|[\\u4e00-\\u9faf\\u3005]+(?:\\([\\u3040-\\u309f]+\\))?|[\\u30a0-\\u30ffー]+|___+|(?:です|ます|ました|ません|でした|だ|じゃありません|ではありません|ください|ましょう|ませんか)(?=[。、！？!?]*$)|[。、！？!?\\s\\n]+|[\\u3040-\\u309f]+|[a-zA-Z0-9'’]+)/g;", newRegex)

# Remove the block
content = re.sub(r'// Idea 5: Render 【】 blocks distinctively.*?return <span key=\{i\} style=\{\{ color: color, fontWeight: fw \}\}>\{token\}</span>;', 
                 r'return <span key={i} style={{ color: color, fontWeight: fw }}>{token}</span>;', 
                 content, flags=re.DOTALL)

# Add stateful variables
mapStart = "const elements = tokens.map((token, i) => {"
mapReplacement = """let inBracket = false;
    const elements = tokens.map((token, i) => {
        if (token.includes('【')) inBracket = true;
        const isBracketText = inBracket;
        if (token.includes('】')) inBracket = false;"""

content = content.replace(mapStart, mapReplacement)

content = content.replace("let color = 'inherit';", "let color = isBracketText ? 'var(--primary)' : 'inherit';")
content = content.replace("let fw = 'inherit';", "let fw = isBracketText ? '900' : 'inherit';")

with open(filepath, 'w') as f:
    f.write(content)
