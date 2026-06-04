#!/usr/bin/env python3
import os
import sys
import json
import subprocess
import argparse

# Config
JSON_PATH = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/scratch_days_2.json'
SCRIPT_DIR = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/scratch'
APPLESCRIPT_PATH = os.path.join(SCRIPT_DIR, 'send_final_rush_emails.applescript')

SUBJECT = '⌛ [Final 12 Hours] Founding Member Lifetime VIP & 10,000G Closing Bonus!'

def build_body(display_name):
    name = display_name if display_name else 'Eagle Learner'
    return f"""Hey {name}! 👋

Thank you so much for your amazing dedication to learning on Project Eagle!

Today, May 31st at 23:59 JST, our pre-launch "Founding Member Lifetime VIP" offer ($49.99, one-time payment) will officially end.
We are down to our LAST 18 SPOTS!

To thank you for being an active learner, we have added an exclusive closing bonus:
🎁 Upgrade to Lifetime VIP today and get 10,000 Bonus Gold (10,000G) instantly!

*This is a clean, gold-only bonus. The gold is automatically added to your profile when you open the app after purchase.

⌛ Deadline: Tonight at 23:59 JST (Time is running out!)
Don\'t miss this one-time chance before we transition to monthly subscriptions (Eagle PRO).

▼ Upgrade to Lifetime VIP (Stripe Checkout)
https://soya-eagle-online.web.app/

------------------------------------------------------------

{name} 様 👋

いつも Project Eagle で熱心に学習いただき、本当にありがとうございます！

本日、5月31日（日）23:59 をもちまして、アプリ正式リリース前の「創設メンバー限定・永久VIPライフタイム会員権」の特別オファー（$49.99、一度の支払いで一生使い放題）の販売を終了いたします。
残り枠数は、いよいよ【最後の18枠】となりました。

これまで熱心に学習を続けてくださったあなたへ感謝を込めて、特別な駆け込み特典をご用意いたしました。
🎁 本日永久VIPにアップグレードされた方全員に、ショップでアバターや相棒、BGMの購入にすぐ使える【10,000ボーナスゴールド（10,000G）】を即時自動プレゼント！

*決済完了後、アプリを起動した際に10,000Gが自動的に加算されます。

⌛ セール終了：本日 23:59 まで（残り時間わずか！）
月額制（Eagle PRO）へ移行する前の、最初で最後のこの機会をぜひお見逃しなく！

▼ 永久VIPへアップグレードする
https://soya-eagle-online.web.app/

Happy learning,
Soya — Founder, Project Eagle"""

def escape_applescript_string(s):
    return s.replace('\\', '\\\\').replace('"', '\\"').replace('\n', '\\n')

def main():
    parser = argparse.ArgumentParser(description="Send final rush campaign emails to highly active users via Mail.app")
    parser.add_argument('--draft', action='store_true', help="Generate and save emails in Drafts folder instead of sending")
    parser.add_argument('--send', action='store_true', help="Send emails immediately")
    parser.add_argument('--test-email', type=str, help="Send a single test email to this address instead of targeting everyone")
    
    args = parser.parse_args()
    
    if not args.draft and not args.send and not args.test_email:
        print("❌ Error: You must specify --draft, --send, or --test-email <email>")
        parser.print_help()
        sys.exit(1)
        
    if args.draft and args.send:
        print("❌ Error: Cannot use --draft and --send together. Choose one.")
        sys.exit(1)

    print("📖 Loading target users from scratch_days_2.json...")
    try:
        with open(JSON_PATH, 'r', encoding='utf-8') as f:
            data = json.load(f)
    except Exception as e:
        print(f"❌ Failed to load target users: {e}")
        sys.exit(1)

    targets = data.get('targets', [])
    skipped_premium = data.get('skippedPremium', [])
    
    print(f"✨ Found {len(targets)} potential target users.")
    print(f"ℹ️ (Skipped {len(skipped_premium)} users who already have premium.)")

    # Filter targets
    final_targets = []
    seen_emails = set()
    
    for t in targets:
        email = t.get('email', '').strip()
        name = t.get('displayName', '').strip()
        
        # Validations
        if not email or '@' not in email:
            continue
        # Skip obviously broken test addresses
        if 'example.com' in email or 'commmmmmm' in email:
            continue
            
        email_lower = email.lower()
        if email_lower in seen_emails:
            continue
            
        seen_emails.add(email_lower)
        final_targets.append({
            'email': email,
            'displayName': name
        })

    # Test mode override
    if args.test_email:
        print(f"🧪 TEST MODE: Target overridden to single test email: {args.test_email}")
        final_targets = [{
            'email': args.test_email.strip(),
            'displayName': 'Test Eagle Learner'
        }]

    print(f"🎯 Total verified active targets to process: {len(final_targets)}")
    if not final_targets:
        print("⚠️ No valid targets found to send. Exiting.")
        sys.exit(0)

    # Generate AppleScript content
    print("✍️ Generating bulk AppleScript...")
    
    applescript_lines = ['tell application "Mail"']
    
    for i, target in enumerate(final_targets):
        email = target['email']
        name = target['displayName']
        
        escaped_subject = escape_applescript_string(SUBJECT)
        escaped_body = escape_applescript_string(build_body(name))
        
        applescript_lines.append(f'    -- Email {i+1}: {email}')
        
        # properties: visible = False so it doesn't open windows everywhere
        if args.draft:
            applescript_lines.append(f'    set newMsg to make new outgoing message with properties {{subject:"{escaped_subject}", content:"{escaped_body}", visible:false}}')
            applescript_lines.append('    tell newMsg')
            applescript_lines.append(f'        make new to recipient at end of to recipients with properties {{address:"{email}"}}')
            applescript_lines.append('    end tell')
            applescript_lines.append('    save newMsg -- Save to Drafts')
        else:
            applescript_lines.append(f'    set newMsg to make new outgoing message with properties {{subject:"{escaped_subject}", content:"{escaped_body}", visible:false}}')
            applescript_lines.append('    tell newMsg')
            applescript_lines.append(f'        make new to recipient at end of to recipients with properties {{address:"{email}"}}')
            applescript_lines.append('    end tell')
            applescript_lines.append('    send newMsg -- Send immediately')
            
        applescript_lines.append('')
        
    applescript_lines.append('end tell')
    applescript_content = '\n'.join(applescript_lines)

    # Write AppleScript to disk
    try:
        os.makedirs(SCRIPT_DIR, exist_ok=True)
        with open(APPLESCRIPT_PATH, 'w', encoding='utf-8') as f:
            f.write(applescript_content)
        print(f"✅ AppleScript successfully written to: {APPLESCRIPT_PATH}")
    except Exception as e:
        print(f"❌ Failed to write AppleScript: {e}")
        sys.exit(1)

    # Run the AppleScript via osascript
    mode_str = "DRAFT / SAVE" if args.draft else "SEND IMMEDIATELY"
    print(f"🚀 Executing osascript in {mode_str} mode...")
    
    try:
        result = subprocess.run(['osascript', APPLESCRIPT_PATH], capture_output=True, text=True, check=True)
        print("🎉 Execution completed successfully!")
        if result.stdout:
            print(f"Stdout:\n{result.stdout}")
        
        if args.draft:
            print(f"📂 Checked {len(final_targets)} mail drafts successfully saved inside your Mail.app's Drafts folder!")
        else:
            print(f"🚀 Successfully sent {len(final_targets)} emails via Mail.app in the background!")
            
    except subprocess.CalledProcessError as e:
        print(f"❌ osascript execution failed with exit code {e.returncode}")
        if e.stdout:
            print(f"Stdout:\n{e.stdout}")
        if e.stderr:
            print(f"Stderr:\n{e.stderr}")
        print("💡 Please make sure Mail.app is open, authorized under Automation Permissions, and has a configured email account.")
        sys.exit(1)

if __name__ == '__main__':
    main()
