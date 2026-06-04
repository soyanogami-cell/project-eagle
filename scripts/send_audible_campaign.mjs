import { createTransport } from 'nodemailer';
import { readFileSync } from 'fs';

const GMAIL_USER = 'nnno1999@gmail.com';
const GMAIL_APP_PASSWORD = 'yvpkfugmrvtoawqh'; // Use the same app password

function buildEmailHtml(displayName) {
    const name = displayName || 'Eagle Learner';
    return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="color-scheme" content="light only">
<style>
  :root { color-scheme: light only; }
  @media (prefers-color-scheme: dark) {
    body, .email-body { background-color: #ffffff !important; color: #1a1a2e !important; }
  }
</style>
</head>
<body style="margin: 0; padding: 0; font-family: 'Helvetica Neue', Arial, sans-serif; background-color: #ffffff; color: #1a1a2e;">
<div style="max-width: 600px; margin: 0 auto; padding: 20px; background-color: #ffffff;" class="email-body">

  <!-- Header -->
  <div style="text-align: center; padding: 30px 20px; background-color: #1a1a2e; border-radius: 20px 20px 0 0;">
    <h1 style="font-size: 28px; margin: 0 0 8px; color: #1DA1F2;">🎧 7-Day Listening Challenge</h1>
    <p style="color: #cccccc; font-size: 14px; margin: 0; font-weight: 600;">Level up your ears with Project Eagle</p>
  </div>

  <!-- Main Content -->
  <div style="background-color: #ffffff; padding: 30px 25px; border-left: 1px solid #e0e0e0; border-right: 1px solid #e0e0e0;">
    <p style="font-size: 16px; line-height: 1.8; color: #333333; margin: 0 0 20px;">
      Hey <strong style="color: #1a1a2e;">${name}</strong>! 👋<br><br>
      Are you struggling to catch what native speakers are saying? You're not alone.<br>
      To help you break through this plateau, we are launching the <strong>7-Day Shadowing Challenge</strong> inside Project Eagle!
    </p>

    <div style="background-color: #f0f7ff; border-radius: 12px; padding: 20px; margin: 20px 0; border: 2px solid #1DA1F2;">
      <p style="font-size: 16px; font-weight: 900; color: #0056b3; margin: 0 0 10px;">🔥 The Challenge:</p>
      <p style="font-size: 15px; color: #444444; line-height: 1.8; margin: 0;">
        For the next 7 days, dedicate just 15 minutes a day to shadowing native audio.<br>
        We've added a special recommendation in your Dashboard to help you get started with the best audio materials available.
      </p>
    </div>

    <!-- CTA Button -->
    <div style="text-align: center; margin: 30px 0 20px;">
      <a href="https://soya-eagle-online.com/app/dashboard" style="display: inline-block; padding: 18px 40px; background-color: #1DA1F2; color: #ffffff; text-decoration: none; border-radius: 30px; font-weight: 900; font-size: 16px;">👉 Go to Dashboard to Start</a>
    </div>
    
    <p style="text-align: center; font-size: 14px; color: #666666; margin: 0;">
      Log in now to see the special banner and join the challenge!
    </p>
  </div>

  <!-- Footer -->
  <div style="background-color: #f8f9fa; padding: 20px; border-radius: 0 0 20px 20px; text-align: center; border: 1px solid #e0e0e0; border-top: none;">
    <p style="font-size: 14px; color: #666666; margin: 0 0 5px;">Happy studying,</p>
    <p style="font-size: 14px; color: #333333; font-weight: 900; margin: 0 0 15px;">Soya — Founder, Project Eagle</p>
  </div>

</div>
</body>
</html>`;
}

async function main() {
    const allTargets = JSON.parse(readFileSync('scripts/pro_targets.json', 'utf-8'));
    
    // We will send to a batch of 50 users for this test to avoid hitting Gmail limits immediately
    // If the conversion is good, we can send to the rest tomorrow.
    const targets = allTargets.slice(0, 50);
    
    console.log(`\n🦅 7-Day Listening Challenge — Gmail Direct Send`);
    console.log(`📧 Total Targets: ${targets.length}\n`);

    const transporter = createTransport({
        service: 'gmail',
        auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
        pool: true,
        maxConnections: 1,
        maxMessages: 50
    });

    try {
        await transporter.verify();
        console.log('✅ SMTP connection verified!\n');
    } catch (err) {
        console.error('❌ SMTP connection failed:', err.message);
        process.exit(1);
    }

    let sentCount = 0;
    let failCount = 0;

    for (const target of targets) {
        try {
            await transporter.sendMail({
                from: `"🦅 Soya Project Eagle" <${GMAIL_USER}>`,
                to: target.email,
                subject: `🔥 Are you ready for the 7-Day Listening Challenge?`,
                html: buildEmailHtml(target.displayName),
            });
            sentCount++;
            console.log(`  ✅ [${sentCount}/${targets.length}] ${target.email}`);
            
            // Wait 5 seconds between emails
            await new Promise(r => setTimeout(r, 5000));
        } catch (err) {
            failCount++;
            console.log(`  ❌ Failed: ${target.email} — ${err.message}`);
        }
    }

    console.log(`\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    console.log(`📊 Results: ${sentCount} sent / ${failCount} failed`);
    console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);
}

main().catch(err => { console.error('❌ Fatal:', err); process.exit(1); });
