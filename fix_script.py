with open("scripts/build_n3_custom_audio_gemini_v2.py", "r") as f:
    lines = f.readlines()

new_lines = []
for line in lines:
    if line.startswith("tests = "):
        new_lines.append('tests = [t for t in tasks if t["id"] in ["n3_listen_task_custom_029", "n3_listen_task_custom_030"]]\n')
    else:
        new_lines.append(line)

with open("scripts/build_n3_custom_audio_gemini_v2.py", "w") as f:
    f.writelines(new_lines)
