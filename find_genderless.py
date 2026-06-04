import re

def check_file(filepath):
    results = {}
    try:
        with open(filepath, "r") as f:
            content = f.read()
            # Split by tasks roughly
            tasks = re.split(r'id:\s*[\"\'](n3_listen_task_custom_\d+)[\"\']', content)
            if len(tasks) == 1:
                tasks = re.split(r'\"id\":\s*[\"\'](n3_listen_task_custom_\d+)[\"\']', content)
            
            for i in range(1, len(tasks), 2):
                task_id = tasks[i]
                task_body = tasks[i+1]
                
                # find all speakers
                speakers = re.findall(r"speaker:\s*[\"']([^\"']+)[\"']", task_body)
                speakers.extend(re.findall(r"\"speaker\":\s*[\"']([^\"']+)[\"']", task_body))
                
                genderless = []
                for s in speakers:
                    if "男" not in s and "女" not in s and "父" not in s and "母" not in s and "妻" not in s and "夫" not in s:
                        genderless.append(s)
                if genderless:
                    results[task_id] = list(set(genderless))
    except Exception as e:
        print("Error", e)
    return results

r1 = check_file("frontend/src/data/courses/jlpt_n3/listening_task_custom.js")
r2 = check_file("scripts/build_n3_custom_40.py")

all_r = {**r1, **r2}
for k, v in sorted(all_r.items()):
    print(f"{k}: {', '.join(v)}")
