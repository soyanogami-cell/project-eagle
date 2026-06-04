# scratch/analyze_june_campaign_targets.py
import json
import os
from datetime import datetime

AUTH_EXPORT_PATH = "/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/users_export.json"
SENT_LIST_PATH = "/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/scratch_days_2.json"

def analyze():
    # 1. Load already sent users (51 users)
    sent_emails = set()
    if os.path.exists(SENT_LIST_PATH):
        try:
            with open(SENT_LIST_PATH, 'r', encoding='utf-8') as f:
                data = json.load(f)
                targets = data.get('targets', [])
                for t in targets:
                    email = t.get('email', '').strip().lower()
                    if email:
                        sent_emails.add(email)
            print(f"Loaded {len(sent_emails)} already sent users from scratch_days_2.json.")
        except Exception as e:
            print(f"Error loading sent users: {e}")
    else:
        print("Warning: scratch_days_2.json not found!")

    # 2. Load all users from auth export
    if not os.path.exists(AUTH_EXPORT_PATH):
        print(f"Error: {AUTH_EXPORT_PATH} not found!")
        return

    try:
        with open(AUTH_EXPORT_PATH, 'r', encoding='utf-8') as f:
            auth_data = json.load(f)
    except Exception as e:
        print(f"Error loading auth export: {e}")
        return

    users = auth_data.get("users", [])
    print(f"Total Auth Users: {len(users)}")

    # 3. Filter active users in May 2026, excluding already sent users
    # May 1, 2026 is 1777593600000 ms
    may_start_ms = 1777593600 * 1000
    
    new_active_targets = []
    seen_emails = set()

    for u in users:
        email = u.get("email", "").strip()
        last_sig = int(u.get("lastSignedInAt", 0))
        
        if not email or '@' not in email:
            continue
        if 'example.com' in email or 'commmmmmm' in email:
            continue
            
        email_lower = email.lower()
        if email_lower in seen_emails:
            continue
        seen_emails.add(email_lower)
        
        # Check if active in May 2026
        if last_sig >= may_start_ms:
            # Exclude already sent
            if email_lower not in sent_emails:
                new_active_targets.append({
                    "email": email,
                    "lastSignedInAt": last_sig
                })

    print(f"New active users found (signed in during May 2026, excluding sent 51): {len(new_active_targets)}")
    
    print("\n--- Sample of 10 new active targets ---")
    for i, t in enumerate(new_active_targets[:10]):
        dt = datetime.fromtimestamp(t['lastSignedInAt'] / 1000.0).strftime('%Y-%m-%d %H:%M:%S')
        print(f"{i+1}. {t['email']} (Last Active: {dt})")

if __name__ == "__main__":
    analyze()
