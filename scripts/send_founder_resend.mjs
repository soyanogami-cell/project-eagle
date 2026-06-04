import { Resend } from 'resend';
import { readFileSync } from 'fs';

// Initialize Resend
const resend = new Resend('re_V9WmKUUX_BgLSnC3ojMY9RR19zqXtKVuD');

const SENDER_EMAIL = 'soya@soya-eagle-online.com'; 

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

  <div style="text-align: center; padding: 30px 20px; background-color: #1a1a2e; border-radius: 20px 20px 0 0;">
    <h1 style="font-size: 28px; margin: 0 0 8px; color: #FFD700;">👑 Founding Member</h1>
    <p style="color: #cccccc; font-size: 14px; margin: 0; font-weight: 600;">Soya Special Offer - Limited to 20 Users</p>
  </div>

  <div style="background-color: #ffffff; padding: 30px 25px; border-left: 1px solid #e0e0e0; border-right: 1px solid #e0e0e0;">
    <p style="font-size: 16px; line-height: 1.8; color: #333333; margin: 0 0 20px;">
      Hey <strong style="color: #1a1a2e;">${name}</strong>! 👋<br><br>
      Thank you for studying with Soya Project Eagle.<br>
      We are about to officially launch <strong>Eagle PRO</strong>, a premium monthly subscription that removes all ads and unlocks advanced features.
    </p>

    <div style="background-color: #fffbf0; border-radius: 12px; padding: 20px; margin: 20px 0; border: 2px solid #FFD700;">
      <p style="font-size: 16px; font-weight: 900; color: #F39C12; margin: 0 0 10px;">🔥 Lifetime VIP Access (No Monthly Fees)</p>
      <p style="font-size: 15px; color: #444444; line-height: 1.8; margin: 0;">
        Before we switch to the monthly pricing model, we are offering a <strong>Lifetime VIP Pass</strong> to our early supporters.<br><br>
        Pay <strong>$49.99 (One-time)</strong> today, and you will get Eagle PRO for life. <strong>No monthly fees, ever.</strong><br><br>
        <em>*This offer is strictly limited to the first 20 users.</em>
      </p>
    </div>

    <div style="text-align: center; margin: 30px 0 20px;">
      <a href="https://soya-eagle-online.com/app/dashboard" style="display: inline-block; padding: 18px 40px; background-color: #111111; color: #FFD700; text-decoration: none; border-radius: 30px; font-weight: 900; font-size: 16px;">👑 Get Lifetime VIP Access</a>
    </div>
    
    <p style="text-align: center; font-size: 14px; color: #666666; margin: 0;">
      Log in to your Dashboard to claim your spot before it's gone!
    </p>
  </div>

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
    
    console.log(`\n👑 Founding Member Launch — Resend API`);
    console.log(`📧 Total Targets: ${allTargets.length}`);
    console.log(`📤 Sending From: ${SENDER_EMAIL}\n`);

    let sentCount = 0;
    let failCount = 0;

    // Resend free tier rate limit is 2 requests per second.
    // We MUST send sequentially and wait 600ms between each request.
    for (const target of allTargets) {
        try {
            const { data, error } = await resend.emails.send({
                from: `Soya (Project Eagle) <${SENDER_EMAIL}>`,
                to: target.email,
                subject: `🔥 Only 20 Spots: Get Lifetime VIP Access for $49.99`,
                html: buildEmailHtml(target.displayName),
            });
            
            if (error) {
                failCount++;
                console.log(`  ❌ Failed: ${target.email} — ${error.message}`);
            } else {
                sentCount++;
                console.log(`  ✅ Sent [${sentCount}]: ${target.email}`);
            }
        } catch (err) {
            failCount++;
            console.log(`  ❌ Failed: ${target.email} — ${err.message}`);
        }
        
        // Wait 600ms to stay under 2 requests per second limit
        await new Promise(r => setTimeout(r, 600));
    }

    console.log(`\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    console.log(`📊 Results: ${sentCount} sent / ${failCount} failed`);
    console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);
}

main().catch(err => { console.error('❌ Fatal:', err); process.exit(1); });
