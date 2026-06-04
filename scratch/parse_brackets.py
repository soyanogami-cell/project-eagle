def check_brackets(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    stack = []
    line_num = 1
    char_num = 0
    
    # Simple parser that ignores strings and comments
    in_string = False
    string_char = None
    in_comment = False
    comment_type = None  # 'inline' or 'block'
    
    for i, char in enumerate(content):
        char_num += 1
        if char == '\n':
            line_num += 1
            char_num = 0
            if in_comment and comment_type == 'inline':
                in_comment = False
                comment_type = None
                
        # Handle comments
        if in_comment:
            if comment_type == 'block' and char == '/' and content[i-1] == '*':
                in_comment = False
                comment_type = None
            continue
            
        # Handle strings
        if in_string:
            if char == string_char and content[i-1] != '\\':
                in_string = False
                string_char = None
            continue
            
        # Detect start of comments or strings
        if char == '/' and i+1 < len(content):
            if content[i+1] == '/':
                in_comment = True
                comment_type = 'inline'
                continue
            elif content[i+1] == '*':
                in_comment = True
                comment_type = 'block'
                continue
                
        if char in ["'", '"', '`']:
            in_string = True
            string_char = char
            continue
            
        # Match brackets
        if char in ['{', '[', '(']:
            stack.append((char, line_num, char_num, i))
        elif char in ['}', ']', ')']:
            if not stack:
                print(f"Error: Unmatched closing bracket '{char}' at line {line_num}, char {char_num}")
                return
            top, l, c, pos = stack.pop()
            if (char == '}' and top != '{') or (char == ']' and top != '[') or (char == ')' and top != '('):
                print(f"Error: Mismatched bracket '{char}' at line {line_num}, char {char_num} (matches '{top}' from line {l}, char {c})")
                return

    if stack:
        print(f"Error: {len(stack)} unclosed brackets left at the end of the file:")
        for top, l, c, pos in stack:
            print(f"  - Unclosed '{top}' from line {l}, char {c}")
    else:
        print("Success: All brackets match perfectly!")

if __name__ == '__main__':
    check_brackets('./frontend/src/components/KanjiSeoPage.js')
