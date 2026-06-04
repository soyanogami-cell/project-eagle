import re

filepath = './frontend/src/data/questions_n3_reading_info.js'
with open(filepath, 'r', encoding='utf-8') as f:
    text = f.read()

# Extract each question block to examine question, explanation, and evidence_highlight
pattern = r'\{\s*id:\s*\'[^\']+\'[\s\S]*?(?:passage(?:_id|_order|\s*):\s*[\s\S]*?(?:explanation:\s*(?:\'[^\']+\'|"[^"]*"|`[^`]*`))[\s\S]*?evidence_highlight:\s*(?:\'[^\']+\'|\[[^\]]+\]|\"[^\"]*\"|`[^`]*`))[\s\S]*?\}'
# wait the regex is fragile. I'll just load the JS file.
