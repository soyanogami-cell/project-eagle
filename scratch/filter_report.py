import json

files_of_interest = [
    "listening_quick_response_custom.js",
    "questions_n3_listening_grammar_old.js",
    "listening_expression_custom.js",
    "listening_task_custom.js",
    "listening_point_custom.js",
    "listening_overview_custom.js",
    "mock1_listening.js",
    "questions_n3_master_final.js"
]

with open("/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/scratch/n3_explanation_quality_report.json", "r") as f:
    report = json.load(f)

issues = report.get("issues", [])
filtered_issues = []

for issue in issues:
    file_name = issue.get("file")
    if file_name in files_of_interest:
        filtered_issues.append(issue)

print(f"Total issues found for files of interest: {len(filtered_issues)}")
counts = {}
for issue in filtered_issues:
    f = issue.get("file")
    counts[f] = counts.get(f, 0) + 1

for f, count in counts.items():
    print(f"  {f}: {count}")

# Print first few to inspect
for i in range(min(5, len(filtered_issues))):
    print(filtered_issues[i])
