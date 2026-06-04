# scratch/analyze_query.py
import json

LOG_PATH = "/Users/soyanogamimackbookairm5/.gemini/antigravity/brain/37be4586-66d3-4759-934c-71e94e727da5/.system_generated/tasks/task-88.log"

def analyze():
    try:
        with open(LOG_PATH, 'r', encoding='utf-8') as f:
            content = f.read().strip()
            
            # Find the JSON block in the output
            # (sometimes it might have stdout decoration around it, so let's extract the JSON part)
            start_idx = content.find('{')
            end_idx = content.rfind('}') + 1
            if start_idx != -1 and end_idx != -1:
                json_str = content[start_idx:end_idx]
                data = json.loads(json_str)
            else:
                data = json.loads(content)
    except Exception as e:
        print(f"Error parsing task log: {e}")
        return

    print("--- LIVE CLOUD FUNCTION USER METRICS ---")
    print(f"Total Active Users Matched (totalStudyDays >= 1): {data.get('totalUsersMatched', 0)}")
    print(f"Skipped Premium Users: {len(data.get('skippedPremium', []))}")
    print(f"Skipped No-Email Users: {len(data.get('skippedNoEmail', []))}")
    print(f"Target Active Free Users (VIP Candidates): {len(data.get('targets', []))}")
    print("----------------------------------------")
    
    # List a few premium users for reference
    skipped_premium = data.get('skippedPremium', [])
    if skipped_premium:
        print("\nPremium Users (Already have Premium or Lifetime VIP):")
        for i, u in enumerate(skipped_premium[:10]):
            print(f"  - UID: {u.get('uid')} | Name: {u.get('name')}")
    else:
        print("\nNo Premium Users found in the skipped list.")

if __name__ == "__main__":
    analyze()
