import os
import glob

old_chunk = """for cat in categories:
    start = cat["start"]
    end = cat["end"]
    theme = cat["theme"]
    count = end - start + 1
    
    prompt = prompt_base.format(theme=theme, start=start, end=end, count=count)
    
    print(f"\\nGenerating {start:03d}-{end:03d} ({theme})...")
    
    retries = 3
    for attempt in range(retries):
        try:
            response = model.generate_content(prompt, request_options={"timeout": 180})
            data = json.loads(response.text)
            
            if len(data) > 0:
                print(f"  -> Successfully generated {len(data)} words.")
                all_words.extend(data)
                break
            else:
                print(f"  -> Warning: Generated empty list. Retrying...")
        except Exception as e:
            print(f"  -> Error on attempt {attempt+1}: {e}")
            time.sleep(2)"""

new_chunk = """for cat in categories:
    cat_start = cat["start"]
    cat_end = cat["end"]
    theme = cat["theme"]
    
    for chunk_start in range(cat_start, cat_end + 1, 20):
        chunk_end = min(chunk_start + 19, cat_end)
        count = chunk_end - chunk_start + 1
        
        prompt = prompt_base.format(theme=theme, start=chunk_start, end=chunk_end, count=count)
        
        print(f"\\nGenerating {chunk_start:03d}-{chunk_end:03d} ({theme})...")
        
        retries = 5
        for attempt in range(retries):
            try:
                response = model.generate_content(prompt, request_options={"timeout": 180})
                data = json.loads(response.text)
                
                if len(data) > 0:
                    print(f"  -> Successfully generated {len(data)} words.")
                    all_words.extend(data)
                    break
                else:
                    print(f"  -> Warning: Generated empty list. Retrying...")
            except Exception as e:
                print(f"  -> Error on attempt {attempt+1}: {e}")
                time.sleep(5)"""

for filepath in glob.glob("scripts/gen_*_vocab_pro_31_part2.py"):
    with open(filepath, "r") as f:
        content = f.read()
    
    # 1. Swap model to 3.1 Pro
    content = content.replace('model_name="gemini-2.5-flash"', 'model_name="gemini-3.1-pro-preview"')
    content = content.replace('model_name="gemini-1.5-flash"', 'model_name="gemini-3.1-pro-preview"')
    
    # 2. Swap the loop chunk
    content = content.replace(old_chunk, new_chunk)
    
    with open(filepath, "w") as f:
        f.write(content)
        
    print(f"Updated {filepath}")
