#!/usr/bin/env python3
import os
import sys
import json
import time
import requests
import argparse

# Config
JSON_PATH = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/scratch_days_2.json'
ENV_PATH = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/.env'
FROM_EMAIL = 'Soya - Project Eagle <noreply@soya-eagle-online.com>'
SUBJECT = '⌛ [Final 12 Hours] Founding Member Lifetime VIP & 10,000G Closing Bonus!'

def load_resend_api_key():
    # 1. Check system environment variables first
    key = os.environ.get('RESEND_API_KEY')
    if key and key != 're_your_api_key_here':
        return key
        
    # 2. Check frontend/.env file
    if os.path.exists(ENV_PATH):
        try:
            with open(ENV_PATH, 'r', encoding='utf-8') as f:
                for line in f:
                    if line.strip().startswith('RESEND_API_KEY='):
                        val = line.strip().split('=', 1)[1].strip()
                        if val and val != 're_your_api_key_here':
                            return val
        except Exception as e:
            print(f"⚠️ Failed to read .env file: {e}")
            
    return None

def build_html_body(display_name):
    name = display_name if display_name else 'Eagle Learner'
    return f"""<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Founding Member Lifetime VIP</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #070814; color: #ffffff; -webkit-font-smoothing: antialiased;">
  <div style="max-width: 600px; margin: 0 auto; padding: 30px 15px;">
    
    <!-- Premium Envelope Card -->
    <div style="background: linear-gradient(135deg, #0e111d 0%, #151a2e 100%); border: 2px solid #fbbf24; border-radius: 32px; padding: 45px 35px; box-shadow: 0 30px 60px rgba(0, 0, 0, 0.6), 0 0 50px rgba(251, 191, 36, 0.15); color: #ffffff;">
      
      <!-- Top Header Badge -->
      <div style="text-align: center; margin-bottom: 30px;">
        <span style="background: #ff3d00; color: #ffffff; padding: 6px 14px; border-radius: 12px; font-size: 11px; font-weight: 900; text-transform: uppercase; letter-spacing: 1.5px; box-shadow: 0 4px 15px rgba(255, 61, 0, 0.4);">
          🔥 5月31日 最終日セール / LAST DAY OFFER
        </span>
      </div>

      <!-- Emoji Icon -->
      <div style="font-size: 55px; text-align: center; margin-bottom: 20px; filter: drop-shadow(0 0 15px rgba(251, 191, 36, 0.3));">
        👑🦅✨
      </div>

      <!-- Title -->
      <h1 style="font-size: 26px; font-weight: 950; text-align: center; background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin: 0 0 10px 0; letter-spacing: -0.5px;">
        Founding Member Lifetime VIP
      </h1>
      
      <p style="text-align: center; color: #a5b4fc; font-size: 14px; font-weight: 700; margin: 0 0 35px 0; text-transform: uppercase; letter-spacing: 1px;">
        Only 18 Spots Left Worldwide! / 残り18枠限定！
      </p>

      <!-- GREET (English) -->
      <div style="font-size: 15px; line-height: 1.7; color: #cbd5e1; margin-bottom: 30px; border-left: 4px solid #fbbf24; padding-left: 15px;">
        Hey <strong style="color: #ffffff;">{name}</strong>! 👋<br><br>
        Thank you so much for your amazing dedication to learning on Project Eagle!<br><br>
        Today, May 31st at 23:59 JST, our pre-launch <strong>"Founding Member Lifetime VIP"</strong> offer ($49.99, one-time payment) will officially end. We are down to our <strong>LAST 18 SPOTS</strong>!
      </div>

      <!-- BONUS CARD (English) -->
      <div style="background: linear-gradient(135deg, rgba(251, 191, 36, 0.12) 0%, rgba(245, 158, 11, 0.04) 100%); border: 1.5px solid #fbbf24; border-radius: 20px; padding: 22px; margin-bottom: 35px; box-shadow: 0 8px 25px rgba(251, 191, 36, 0.08);">
        <span style="font-size: 15px; font-weight: 950; color: #fbbf24; display: block; margin-bottom: 8px;">
          🎁 EXCLUSIVE CLOSING BONUS!
        </span>
        <div style="font-size: 13px; color: #e2e8f0; line-height: 1.6; font-weight: 700;">
          🟢 Upgrade today and get <strong>10,000 Bonus Gold (10,000G)</strong> instantly!<br>
          <span style="font-size: 12px; color: #94a3b8; font-weight: 500;">
            *Spend instantly on outfits, companions, or music packs in the shop.
          </span>
        </div>
      </div>

      <!-- SEPARATOR -->
      <div style="border-top: 1px solid rgba(255, 255, 255, 0.08); margin: 35px 0;"></div>

      <!-- GREET (Japanese) -->
      <div style="font-size: 15px; line-height: 1.75; color: #cbd5e1; margin-bottom: 30px; border-left: 4px solid #fbbf24; padding-left: 15px;">
        <strong>{name} 様</strong> 👋<br><br>
        いつも Project Eagle で熱心に学習いただき、本当にありがとうございます！<br><br>
        本日、5月31日（日）23:59 をもちまして、アプリ正式リリース前の「創設メンバー限定・永久VIPライフタイム会員権」の特別オファー（$49.99、一度の支払いで一生使い放題）の販売を終了いたします。<br>
        残り枠数は、いよいよ<strong>【最後の18枠】</strong>となりました。
      </div>

      <!-- BONUS CARD (Japanese) -->
      <div style="background: linear-gradient(135deg, rgba(251, 191, 36, 0.12) 0%, rgba(245, 158, 11, 0.04) 100%); border: 1.5px solid #fbbf24; border-radius: 20px; padding: 22px; margin-bottom: 35px; box-shadow: 0 8px 25px rgba(251, 191, 36, 0.08);">
        <span style="font-size: 15px; font-weight: 950; color: #fbbf24; display: block; margin-bottom: 8px;">
          🎁 最終日駆け込み購入限定特典！
        </span>
        <div style="font-size: 13px; color: #e2e8f0; line-height: 1.6; font-weight: 700;">
          🟢 永久VIPにアップグレードされた方全員に、ショップでアバターや相棒、BGMの購入にすぐ使える<strong>【10,000ボーナスゴールド（10,000G）】</strong>を即時自動プレゼント！<br>
          <span style="font-size: 12px; color: #94a3b8; font-weight: 500;">
            *決済完了後、アプリを起動した際に10,000Gが自動的に加算されます。
          </span>
        </div>
      </div>

      <!-- Call To Action Button -->
      <div style="text-align: center; margin: 40px 0 25px;">
        <a href="https://soya-eagle-online.web.app/" target="_blank" style="display: inline-block; padding: 20px 45px; background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%); color: #0e111d; text-decoration: none; border-radius: 24px; font-weight: 950; font-size: 17px; box-shadow: 0 15px 35px rgba(245, 158, 11, 0.35); letter-spacing: 0.5px; transition: transform 0.2s ease;">
          👑 永久VIP権を獲得する / Get Lifetime Access 👉
        </a>
      </div>

      <p style="text-align: center; font-size: 12px; color: #ff7043; font-weight: 800; margin: 15px 0 0 0;">
        ⏳ タイムセール終了まで：本日 5月31日 23:59 JST
      </p>

      <!-- SEPARATOR -->
      <div style="border-top: 1px solid rgba(255, 255, 255, 0.08); margin: 40px 0 20px 0;"></div>
      
      <!-- Footer -->
      <div style="font-size: 13px; color: #64748b; text-align: center; line-height: 1.6;">
        Happy learning,<br>
        <strong style="color: #94a3b8; font-size: 14px;">Soya</strong> — Founder, Project Eagle
      </div>

    </div>

    <!-- Small Legal Footer -->
    <div style="text-align: center; margin-top: 30px; font-size: 11px; color: #475569; line-height: 1.6;">
      <p style="margin: 0 0 5px 0;">Soya Project Eagle — Language Learning Platform</p>
      <p style="margin: 0 0 5px 0;">You received this email because you have studied on Soya Project Eagle.</p>
      <p style="margin: 0;"><a href="https://soya-eagle-online.web.app" style="color: #64748b; text-decoration: underline;">soya-eagle-online.web.app</a></p>
    </div>

  </div>
</body>
</html>
"""

def main():
    parser = argparse.ArgumentParser(description="Send final rush campaign emails to highly active users via Resend API")
    parser.add_argument('--send', action='store_true', help="Send emails immediately")
    parser.add_argument('--test-email', type=str, help="Send a single test email to this address")
    
    args = parser.parse_args()
    
    if not args.send and not args.test_email:
        print("❌ Error: You must specify --send or --test-email <email>")
        parser.print_help()
        sys.exit(1)
        
    api_key = load_resend_api_key()
    if not api_key:
        print("❌ Error: RESEND_API_KEY not found in environment variables or frontend/.env file!")
        print("💡 Please set RESEND_API_KEY environment variable or write it inside frontend/.env:")
        print("   RESEND_API_KEY=re_xxxxxx")
        sys.exit(1)
        
    # Read targets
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

    # Filter targets
    final_targets = []
    seen_emails = set()
    
    for t in targets:
        email = t.get('email', '').strip()
        name = t.get('displayName', '').strip()
        
        if not email or '@' not in email:
            continue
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

    # Test override
    if args.test_email:
        print(f"🧪 TEST MODE: Target overridden to test email: {args.test_email}")
        final_targets = [{
            'email': args.test_email.strip(),
            'displayName': 'Test Eagle Learner'
        }]

    print(f"🎯 Verified targets to process: {len(final_targets)}")
    if not final_targets:
        print("⚠️ No valid targets found to send. Exiting.")
        sys.exit(0)

    # Sending via Resend API
    url = "https://api.resend.com/emails"
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json"
    }

    print(f"\n🚀 Starting Resend API delivery loop for {len(final_targets)} users...")
    success_count = 0
    fail_count = 0
    
    for i, target in enumerate(final_targets):
        email = target['email']
        name = target['displayName']
        index_str = f"[{i+1}/{len(final_targets)}]"
        
        payload = {
            "from": FROM_EMAIL,
            "to": email,
            "subject": SUBJECT,
            "html": build_html_body(name)
        }
        
        try:
            # Resend onboarding domain limitation fallback check:
            # If using sandbox onboarding@resend.dev, it only works if target matches resend registered address.
            # But since we have configured noreply@soya-eagle-online.com, it assumes active verified domain.
            response = requests.post(url, headers=headers, json=payload, timeout=10)
            res_data = response.json()
            
            if response.status_code == 200 or response.status_code == 201:
                success_count += 1
                email_id = res_data.get('id', 'N/A')
                print(f"{index_str} ✅ SUCCESS: Sent to {email} (ID: {email_id})")
            else:
                fail_count += 1
                err_msg = res_data.get('message', response.text)
                # Onboarding domain fallback alert check
                if "onboarding@resend.dev" in err_msg or "restrict" in err_msg.lower():
                    print(f"{index_str} ⚠️ API LIMITATION ALERT: If you are using Resend onboarding sandbox API key,")
                    print(f"   you must verify your domain 'soya-eagle-online.com' or change FROM address to 'onboarding@resend.dev'")
                print(f"{index_str} ❌ FAILED to send to {email}. Status: {response.status_code}. Error: {err_msg}")
        except Exception as e:
            fail_count += 1
            print(f"{index_str} 💥 CRITICAL ERROR sending to {email}: {e}")
            
        # Tiny delay to comply with API rate limits (Resend permits up to 10/s easily on standard, but let's be graceful)
        time.sleep(0.1)

    print(f"\n========================================")
    print(f"📊 RESEND DELIVERY SUMMARY")
    print(f"✅ Successfully sent: {success_count}")
    print(f"❌ Failed / Rejected: {fail_count}")
    print(f"========================================\n")
    
    if fail_count > 0:
        print("💡 Note: If you encountered permission/domain errors, make sure:")
        print("  1. Your Resend API key is active and has Sending permissions.")
        print("  2. 'soya-eagle-online.com' is fully verified inside your Resend.com dashboard.")
        print("  3. Or, for sandbox testing, use 'onboarding@resend.dev' as sender and register destination email in Resend dashboard.")

if __name__ == '__main__':
    main()
