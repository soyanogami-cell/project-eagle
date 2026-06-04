# scratch/analyze_days.py
import json

def analyze():
    for days in [5, 10]:
        path = f"scratch_days_{days}.json"
        try:
            with open(path, 'r', encoding='utf-8') as f:
                data = json.load(f)
            total = data.get('totalUsersMatched', 0)
            skipped_prem = len(data.get('skippedPremium', []))
            targets = len(data.get('targets', []))
            print(f"--- Segment (>= {days} Study Days) ---")
            print(f"Total Users: {total}")
            print(f"Premium/VIP: {skipped_prem}")
            print(f"Target Free Users: {targets}")
        except Exception as e:
            print(f"Error parsing {path}: {e}")
    print("-------------------------------------")

if __name__ == "__main__":
    analyze()
