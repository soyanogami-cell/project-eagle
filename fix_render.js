const fs = require('fs');

const filepath = './frontend/src/utils/textUtils.js';
let content = fs.readFileSync(filepath, 'utf8');

// Revert regex back to not capturing 【...】
const oldRegex = "const regex = /(\\[[^\\]]+\\]\\([^)]+\\)|【[^】]+】|[\\u4e00-\\u9faf\\u3005]+(?:\\([\\u3040-\\u309f]+\\))?|[\\u30a0-\\u30ffー]+|___+|(?:です|ます|ました|ません|でした|だ|じゃありません|ではありません|ください|ましょう|ませんか)(?=[。、！？!?]*$)|[。、！？!?\\s\\n]+|[\\u3040-\\u309f]+|[a-zA-Z0-9'’]+)/g;";
const newRegex = "const regex = /(\\[[^\\]]+\\]\\([^)]+\\)|[\\u4e00-\\u9faf\\u3005]+(?:\\([\\u3040-\\u309f]+\\))?|[\\u30a0-\\u30ffー]+|___+|(?:です|ます|ました|ません|でした|だ|じゃありません|ではありません|ください|ましょう|ませんか)(?=[。、！？!?]*$)|[。、！？!?\\s\\n]+|[\\u3040-\\u309f]+|[a-zA-Z0-9'’]+)/g;";
content = content.replace(oldRegex, newRegex);

// Remove the hardcoded token.startsWith('【') block
content = content.replace(/\/\/ Idea 5: Render 【】 blocks distinctively[\s\S]*?display: 'inline-block'[\s\S]*?}}>[\s\S]*?{token}[\s\S]*?<\/span>[\s\S]*?\);[\s\S]*?}[\s\S]*?/, "");

// Modify elements loop to add stateful bracket styling
// We need to find: `const elements = tokens.map((token, i) => {`
// And add `let inBracket = false;` right before it.

const mapStart = "const elements = tokens.map((token, i) => {";
const mapReplacement = "let inBracket = false;\n    const elements = tokens.map((token, i) => {\n        if (token.includes('【')) inBracket = true;\n        const isBracketText = inBracket;\n        if (token.includes('】')) inBracket = false;";

content = content.replace(mapStart, mapReplacement);

// Now wherever it returns <ruby> or <span>, we must inject color logic
// Let's replace `let color = 'inherit';` with `let color = isBracketText ? 'var(--primary)' : 'inherit';`
content = content.replace("let color = 'inherit';", "let color = isBracketText ? 'var(--primary)' : 'inherit';");
content = content.replace("let fw = 'inherit';", "let fw = isBracketText ? '900' : 'inherit';");

// And maybe for the <span> return at the bottom:
// `return <span key={i} style={{ color: color, fontWeight: fw }}>{token}</span>;`
// We want the brackets to form a visual pill box? No, just bold blue is enough, it aligns with standard JLPT formatting nicely.

fs.writeFileSync(filepath, content);
console.log("Updated textUtils.js");
