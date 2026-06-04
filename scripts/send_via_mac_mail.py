#!/usr/bin/env python3
import os
import sys
import json
import subprocess
import time
import argparse

# ==============================================================================
# Soya Project Eagle — macOS Native Mail delivery script
# 
# Usage:
#   python3 send_via_mac_mail.py --mode draft --type vip
#   python3 send_via_mac_mail.py --mode send --type comeback --emails failed_emails_bcc.txt
# ==============================================================================

def load_user_mappings():
    """Load users_export.json to map emails to displayNames."""
    mappings = {}
    json_path = "../users_export.json"
    if not os.path.exists(json_path):
        json_path = "users_export.json"
        
    if os.path.exists(json_path):
        try:
            with open(json_path, "r", encoding="utf-8") as f:
                data = json.load(f)
                users = data.get("users", [])
                for u in users:
                    email = u.get("email")
                    display_name = u.get("displayName") or "Eagle Learner"
                    if email:
                        mappings[email.lower().strip()] = display_name
            print(f"[Info] Loaded {len(mappings)} user mappings from users_export.json.")
        except Exception as e:
            print(f"[Warning] Failed to load users_export.json: {e}")
    else:
        print("[Info] users_export.json not found. Using default names.")
    return mappings

def get_failed_emails(file_path):
    """Parse comma-separated or newline-separated emails from a file."""
    emails = []
    if not os.path.exists(file_path):
        print(f"[Error] File not found: {file_path}")
        return emails
        
    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()
        # Handle comma-separated list
        if "," in content:
            raw_list = content.split(",")
        else:
            raw_list = content.splitlines()
            
        for item in raw_list:
            cleaned = item.strip().strip("'").strip('"')
            if cleaned and "@" in cleaned:
                emails.append(cleaned)
    return emails

def build_vip_html(name):
    return f"""<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f0f2f5;">
<div style="max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #1a1a2e, #16213e); border-radius: 24px; padding: 40px 30px; color: #fff;">
    <div style="text-align: center; margin-bottom: 30px;">
      <h1 style="font-size: 28px; margin: 0 0 8px; color: #FFD700;">🦅 Soya Project Eagle</h1>
      <p style="color: #aaa; font-size: 14px; margin: 0;">Founding Member Special Offer</p>
    </div>
    <div style="font-size: 15px; line-height: 1.8; color: #ddd; margin: 25px 0;">
      Hey <strong style="color: #fff;">{name}</strong>! 👋<br><br>
      Thank you for always supporting Soya Project Eagle.<br><br>
      We have just rolled out a **massive pre-launch update** (including the new JLPT N2 Serious Mock Exam and high-speed trainers) and are currently running our **Lifetime VIP Special Sale**!
    </div>
    
    <div style="background: linear-gradient(135deg, rgba(255,215,0,0.15), rgba(255,165,0,0.08)); border-radius: 20px; padding: 25px; margin: 25px 0; border: 2px solid rgba(255,215,0,0.3); box-shadow: 0 10px 20px rgba(0,0,0,0.25);">
      <div style="font-size: 18px; font-weight: 900; color: #FFD700; margin-bottom: 15px; text-align: center;">
        👑 Pre-Launch 'Lifetime VIP' Sale (Only 19 Spots Left!)
      </div>
      <div style="font-size: 14px; color: #ccc; line-height: 1.8;">
        Before we transition to a monthly subscription model ($4.99/mo), get permanent Lifetime VIP access with a simple one-time payment. Learn forever with zero ads and full access to JLPT, TOEIC, 英会話, and all AI features!<br><br>
        <strong style="color: #FFD700; font-size: 18px;">🔥 Pre-Launch Special: $49.99 (One-time payment)</strong><br>
        <strong style="color: #ff6b6b;">⏳ Deadline: Until May 31, 2026 (11:59 PM JST)</strong><br>
        <strong style="color: #ff6b6b;">🚨 Strict Limit: Only 20 passes total! (1 claimed, exactly 19 remaining! This sale will close immediately when sold out.)</strong>
      </div>
    </div>

    <div style="text-align: center; margin: 35px 0 20px;">
      <a href="https://soya-eagle-online.com/app/dashboard" style="display: inline-block; padding: 18px 40px; background: linear-gradient(135deg, #FFD700, #FFA500); color: #1a1a2e; text-decoration: none; border-radius: 30px; font-weight: 900; font-size: 16px; box-shadow: 0 8px 25px rgba(255,165,0,0.4);">👉 Claim Your VIP Access for $49.99 Now</a>
    </div>

    <div style="font-size: 13px; color: #999; text-align: center; margin-top: 25px;">
      Thank you for flying with Soya Project Eagle!<br>
      Soya — Founder, Project Eagle
    </div>
  </div>
</div>
</body>
</html>"""

def build_comeback_html(name):
    return f"""<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #0d1117;">
<div style="max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #1f2937, #111827); border-radius: 24px; padding: 40px 30px; color: #fff; border: 1px solid rgba(255,255,255,0.08);">
    <div style="text-align: center; margin-bottom: 35px;">
      <h1 style="font-size: 28px; margin: 0 0 8px; color: #fff; font-weight: 900;">🦅 Soya Project Eagle</h1>
      <p style="color: #38bdf8; font-size: 13px; margin: 0; font-weight: 800; text-transform: uppercase;">We Missed You! Major Innovations Inside 🚀</p>
    </div>
    
    <div style="font-size: 15px; line-height: 1.8; color: #cbd5e1; margin: 25px 0;">
      Hey <strong style="color: #f1f5f9;">{name}</strong>! 👋<br><br>
      It's been a while since your last session on Soya Project Eagle. We missed you!<br><br>
      To help you jumpstart your Japanese momentum, we've just rolled out our **biggest beginner-focused upgrade yet**. Log in now to claim a **100% Free Welcome Back Gift of 1,000G Coins** and try these amazing features:
    </div>

    <div style="background: rgba(255,255,255,0.04); border-radius: 20px; padding: 20px; margin: 20px 0; border: 1px solid rgba(255,255,255,0.06);">
      <strong style="color: #38bdf8; font-size: 16px;">⛩️ N5 Conjugation High-Speed Trainer</strong><br>
      Master verb conjugations in this high-octane 7-second flashcard challenge!
    </div>

    <div style="background: rgba(255,255,255,0.04); border-radius: 20px; padding: 20px; margin: 20px 0; border: 1px solid rgba(255,255,255,0.06);">
      <strong style="color: #ec4899; font-size: 16px;">🌸 Dynamic Romaji Furigana — Even for Hiragana!</strong><br>
      Perfect pronunciation guides pop up above all text. No alphabet barriers!
    </div>

    <div style="background: rgba(255,255,255,0.04); border-radius: 20px; padding: 20px; margin: 20px 0; border: 1px solid rgba(255,255,255,0.06);">
      <strong style="color: #f59e0b; font-size: 16px;">🍃 Mascot Companions & Free Feeding!</strong><br>
      Bond with your Shiba or Neko using our smooth flick treat physics!
    </div>

    <!-- VIP Sale Urgency Card -->
    <div style="background: linear-gradient(135deg, rgba(255,215,0,0.15), rgba(255,165,0,0.08)); border-radius: 20px; padding: 25px; margin: 25px 0; border: 2px solid rgba(255,215,0,0.3);">
      <div style="font-size: 18px; font-weight: 900; color: #FFD700; margin-bottom: 12px; text-align: center;">
        👑 Pre-Launch 'Lifetime VIP' Sale (Only 19 Spots Left!)
      </div>
      <div style="font-size: 14px; color: #cbd5e1; line-height: 1.8;">
        Get permanent, unlimited access to all PRO features forever for a simple one-time payment of $49.99! Ends May 31, 2026. Only 20 total spots available (1 claimed, 19 left!).
      </div>
    </div>

    <div style="text-align: center; margin: 35px 0 20px;">
      <a href="https://soya-eagle-online.com/app/dashboard" style="display: inline-block; padding: 18px 45px; background: linear-gradient(135deg, #38bdf8, #ec4899); color: #fff; text-decoration: none; border-radius: 30px; font-weight: 900; font-size: 16px; box-shadow: 0 10px 25px rgba(236,72,153,0.3);">🦅 Come Back & Claim Your 1000G!</a>
    </div>
    
    <div style="font-size: 13px; color: #64748b; text-align: center; margin-top: 30px;">
      Happy learning,<br>
      Soya — Founder, Project Eagle
    </div>
  </div>
</div>
</body>
</html>"""

def escape_applescript_string(s):
    """Escape quotes and backslashes for AppleScript."""
    return s.replace('\\', '\\\\').replace('"', '\\"').replace('\n', '\\n')

def send_via_mac_mail(to_email, subject, html_body, send_directly=False):
    """Interface with macOS Mail app using AppleScript via stdin piping."""
    escaped_subject = escape_applescript_string(subject)
    escaped_html = escape_applescript_string(html_body)
    action = "send" if send_directly else "save"
    
    # AppleScript to create a rich HTML message in macOS Mail
    applescript = f"""
    tell application "Mail"
        set newMessage to make new outgoing message with properties {{subject:"{escaped_subject}", visible:false}}
        tell newMessage
            make new to recipient at end of to recipients with properties {{address:"{to_email}"}}
            set html content to "{escaped_html}"
            {action}
        end tell
    end tell
    """
    
    try:
        # Pipe the AppleScript to stdin of osascript to avoid command line argument limits
        process = subprocess.run(
            ["osascript"],
            input=applescript,
            capture_output=True,
            text=True,
            check=True
        )
        return True, ""
    except subprocess.CalledProcessError as e:
        return False, e.stderr

def main():
    parser = argparse.ArgumentParser(description="Send Project Eagle campaign emails via macOS Mail app")
    parser.add_argument("--mode", choices=["draft", "send"], default="draft", help="Create as 'draft' or 'send' directly")
    parser.add_argument("--type", choices=["vip", "comeback"], default="vip", help="Email type (vip or comeback)")
    parser.add_argument("--emails", default="failed_emails_bcc.txt", help="Path to email list file")
    parser.add_argument("--limit", type=int, default=10, help="Limit number of emails to process at a time")
    parser.add_argument("--delay", type=float, default=1.0, help="Delay in seconds between emails")
    parser.add_argument("--skip", type=int, default=0, help="Number of emails to skip from the beginning")
    args = parser.parse_args()

    print("==================================================")
    print("      macOS Mail App — Native Email Sender        ")
    print("==================================================")
    print(f"Mode:  {args.mode.upper()}")
    print(f"Type:  {args.type.upper()}")
    print(f"File:  {args.emails}")
    print(f"Limit: {args.limit} emails")
    print(f"Delay: {args.delay} seconds")
    print(f"Skip:  {args.skip} emails")
    print("==================================================")

    # 1. Parse emails
    target_emails = get_failed_emails(args.emails)
    if not target_emails:
        print("[Error] No valid target emails found.")
        sys.exit(1)
    
    print(f"[Info] Found {len(target_emails)} target emails in {args.emails}.")
    
    # 2. Limit batch size for safety and skip already processed ones
    batch = target_emails[args.skip : args.skip + args.limit]
    print(f"[Info] Processing batch of {len(batch)} emails...")

    # 3. Load user mappings
    user_mappings = load_user_mappings()

    # 4. Loop and send
    success_count = 0
    fail_count = 0
    
    send_directly = (args.mode == "send")
    
    for email in batch:
        email_clean = email.lower().strip()
        display_name = user_mappings.get(email_clean, "Eagle Learner")
        
        # Select Subject & Template
        if args.type == "vip":
            subject = f"[Only 19 Spots Left!] Soya Project Eagle 🚀 Lifetime VIP Pre-Launch Sale"
            html_body = build_vip_html(display_name)
        else:
            subject = f"We missed you! 👋 Interactive Mascot Feeding & Free Treats! 🍃"
            html_body = build_comeback_html(display_name)
            
        print(f"-> Preparing email for {display_name} <{email}>...")
        
        success, error_msg = send_via_mac_mail(email, subject, html_body, send_directly)
        
        if success:
            print(f"   [SUCCESS] Created {args.mode} for {email}.")
            success_count += 1
        else:
            print(f"   [FAILED] Error: {error_msg.strip()}")
            fail_count += 1
            
        # Cooldown between AppleScript executions to prevent UI lockup
        time.sleep(args.delay)
    print("\n==================================================")
    print("                  Process Summary                  ")
    print("==================================================")
    print(f"Total Attempted: {len(batch)}")
    print(f"Success:         {success_count}")
    print(f"Failed:          {fail_count}")
    print("==================================================")
    if args.mode == "draft":
        print("[Tip] Check your macOS Mail app 'Drafts' folder to review and send them!")
    print("==================================================")

if __name__ == "__main__":
    main()
