import re

files = [
    "frontend/src/data/courses/jlpt_n3/listening_task_custom.js",
    "scripts/build_n3_custom_40.py"
]

replacements = {
    # Q013
    r'"speaker": "図書館の人"': r'"speaker": "図書館員（男性）"',
    r"speaker:\s*'図書館の人'": r"speaker: '図書館員（男性）'",
    r"speaker:\s*\"図書館の人\"": r"speaker: \"図書館員（男性）\"",
    # Q015
    r'"speaker": "小林君"': r'"speaker": "小林さん（女性）"',
    r"speaker: '小林君'": r"speaker: '小林さん（女性）'",
    r'speaker: "小林君"': r'speaker: "小林さん（女性）"',
    # Q017
    r'"speaker": "寮の学生"': r'"speaker": "寮の学生（女性）"',
    r"speaker: '寮の学生'": r"speaker: '寮の学生（女性）'",
    r'speaker: "寮の学生"': r'speaker: "寮の学生（女性）"',
    r'"speaker": "管理人"': r'"speaker": "管理人（男性）"',
    r"speaker: '管理人'": r"speaker: '管理人（男性）'",
    r'speaker: "管理人"': r'speaker: "管理人（男性）"',
    # Q018
    r'"speaker": "学生課の職員"': r'"speaker": "学生課の職員（男性）"',
    r"speaker: '学生課の職員'": r"speaker: '学生課の職員（男性）'",
    r'speaker: "学生課の職員"': r'speaker: "学生課の職員（男性）"',
    # Q022
    r'"speaker": "郵便局員"': r'"speaker": "郵便局員（男性）"',
    r"speaker: '郵便局員'": r"speaker: '郵便局員（男性）'",
    r'speaker: "郵便局員"': r'speaker: "郵便局員（男性）"',
    # Q023
    r'"speaker": "病院の受付"': r'"speaker": "病院の受付（女性）"',
    r"speaker: '病院の受付'": r"speaker: '病院の受付（女性）'",
    r'speaker: "病院の受付"': r'speaker: "病院の受付（女性）"',
    # Q024
    r'"speaker": "若い女の店員"': r'"speaker": "店員（若い女性）"',
    r"speaker: '若い女の店員'": r"speaker: '店員（若い女性）'",
    r'speaker: "若い女の店員"': r'speaker: "店員（若い女性）"',
    # Q025
    r'"speaker": "警察官"': r'"speaker": "警察官（男性）"',
    r"speaker: '警察官'": r"speaker: '警察官（男性）'",
    r'speaker: "警察官"': r'speaker: "警察官（男性）"',
    # Q026
    r'"speaker": "市役所の職員"': r'"speaker": "市役所の職員（男性）"',
    r"speaker: '市役所の職員'": r"speaker: '市役所の職員（男性）'",
    r'speaker: "市役所の職員"': r'speaker: "市役所の職員（男性）"',
    # Q028
    r'"speaker": "サポートセンター"': r'"speaker": "オペレーター（女性）"',
    r"speaker: 'サポートセンター'": r"speaker: 'オペレーター（女性）'",
    r'speaker: "サポートセンター"': r'speaker: "オペレーター（女性）"',
    # Q029
    r'"speaker": "美容師"': r'"speaker": "美容師（女性）"',
    r"speaker: '美容師'": r"speaker: '美容師（女性）'",
    r'speaker: "美容師"': r'speaker: "美容師（女性）"',
    # Q030
    r'"speaker": "管理所の人"': r'"speaker": "管理所の人（男性）"',
    r"speaker: '管理所の人'": r"speaker: '管理所の人（男性）'",
    r'speaker: "管理所の人"': r'speaker: "管理所の人（男性）"',
}

for filepath in files:
    try:
        with open(filepath, "r") as f:
            content = f.read()
            
        for old, new in replacements.items():
            content = re.sub(old, new, content)
            
        with open(filepath, "w") as f:
            f.write(content)
        print(f"Updated {filepath}")
    except Exception as e:
        print(f"Error {filepath}: {e}")
