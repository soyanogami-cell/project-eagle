# scratch/analyze_users.py
import json
from datetime import datetime

EXPORT_PATH = "/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/users_export.json"

def analyze():
    try:
        with open(EXPORT_PATH, 'r', encoding='utf-8') as f:
            data = json.load(f)
    except Exception as e:
        print(f"Error loading file: {e}")
        return

    users = data.get("users", [])
    total_users = len(users)
    print(f"Total Registered Users in Auth: {total_users}")

    # Sign-in activity analysis
    active_may_2026 = 0
    active_recent_30_days = 0
    
    # 2026-05-31 is the current date. Let's look at Unix timestamps in milliseconds.
    # May 1, 2026 is around 1777593600000 ms
    # May 31, 2026 is around 1780214400000 ms
    may_start_ms = 1777593600 * 1000
    
    for u in users:
        last_sig = int(u.get("lastSignedInAt", 0))
        if last_sig >= may_start_ms:
            active_may_2026 += 1

    print(f"Users signed in during May 2026: {active_may_2026}")
    print("--- First 15 emails for reference ---")
    for i, u in enumerate(users[:15]):
        email = u.get("email", "N/A")
        last_sig_dt = datetime.fromtimestamp(int(u.get("lastSignedInAt", 0)) / 1000.0).strftime('%Y-%m-%d %H:%M:%S')
        print(f"{i+1}. {email} (Last Active: {last_sig_dt})")

if __name__ == "__main__":
    analyze()
