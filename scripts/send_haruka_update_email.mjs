/**
 * Mascot Haruka Major Anime Voice & JLPT Expansion Newsletter — Send to ALL users via users_export.json
 * 
 * Usage:
 *   1. Dry run (check recipients):
 *      node scripts/send_haruka_update_email.mjs --dry-run
 *   2. Actually send:
 *      node scripts/send_haruka_update_email.mjs --send
 */

import { createTransport } from 'nodemailer';
import { readFileSync } from 'fs';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Gmail Config (App Password)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const GMAIL_USER = 'nnno1999@gmail.com';
const GMAIL_APP_PASSWORD = 'yvpkfugmrvtoawqh';
const SENDER_EMAIL = 'soyanogami@soya-project-eagle.app';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Email Template
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function buildEmailHtml(displayName) {
    const name = displayName || 'Eagle Learner';
    return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light only">
<style>
  :root { color-scheme: light only; }
  @media (prefers-color-scheme: dark) {
    body, .email-body { background-color: #ffffff !important; color: #1a1a2e !important; }
  }
</style>
</head>
<body style="margin: 0; padding: 0; font-family: 'Helvetica Neue', Arial, sans-serif; background-color: #f4f6f9; color: #1a1a2e;">
<div style="max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f4f6f9;" class="email-body">

  <!-- Header (Glowing Cyber Neon Pink/Purple Theme) -->
  <div style="text-align: center; padding: 40px 20px; background: linear-gradient(135deg, #1e1b4b, #311042); border-radius: 24px 24px 0 0; box-shadow: inset 0 0 20px rgba(255, 0, 128, 0.2);">
    <h1 style="font-size: 32px; margin: 0 0 8px; color: #ff007f; font-weight: 900; letter-spacing: 1px; text-shadow: 0 0 10px rgba(255,0,128,0.5);">💖 Haruka Update!</h1>
    <p style="color: #e2e8f0; font-size: 15px; margin: 0; font-weight: 600; letter-spacing: 0.5px;">Cute Tsundere HR Manager Mascot is now 100% FREE! 🎁</p>
  </div>

  <!-- Main Content (Premium Light White Card) -->
  <div style="background-color: #ffffff; padding: 35px 25px; border-left: 1px solid #e2e8f0; border-right: 1px solid #e2e8f0; border-bottom: 1px solid #e2e8f0; border-radius: 0 0 24px 24px; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">

    <!-- Greeting -->
    <p style="font-size: 16px; line-height: 1.8; color: #334155; margin: 0 0 24px;">
      Hey <strong style="color: #0f172a;">${name}</strong>! 👋<br><br>
      We hope your language learning journey is going great! 
      Today, we are launching an absolutely beautiful major update to one of our most popular features: **Tsundere HR Manager Companion "Haruka"**!
    </p>

    <!-- Feature 1: 100% Free Unlock -->
    <div style="background-color: #fff1f2; border-radius: 18px; padding: 22px; margin: 20px 0; border: 1.5px solid #ffe4e6;">
      <span style="font-size: 26px; float: left; margin-right: 12px; margin-top: 4px;">🎁</span>
      <div style="overflow: hidden;">
        <h3 style="font-size: 16px; font-weight: 900; color: #9f1239; margin: 0 0 6px;">Haruka Mascot is now 100% FREE!</h3>
        <p style="font-size: 13.5px; color: #881337; line-height: 1.7; margin: 0;">
          To celebrate this update, we have slashed the price of Haruka from **10,000G to 0G**! 
          Any user can now head to the Avatar Shop, unlock her for free, and equip her to accompany your daily study.
        </p>
      </div>
    </div>

    <!-- Feature 2: Gemini 2.5 Pro High-Fi Voice -->
    <div style="background-color: #f5f3ff; border-radius: 18px; padding: 22px; margin: 20px 0; border: 1.5px solid #ede9fe;">
      <span style="font-size: 26px; float: left; margin-right: 12px; margin-top: 4px;">🎙️</span>
      <div style="overflow: hidden;">
        <h3 style="font-size: 16px; font-weight: 900; color: #5b21b6; margin: 0 0 6px;">Premium Anime Voice (Gemini 2.5 Pro TTS)</h3>
        <p style="font-size: 13.5px; color: #4c1d95; line-height: 1.7; margin: 0;">
          We have completely regenerated Haruka's entire 16-voice dataset using Google's state-of-the-art **Gemini 2.5 Pro TTS**! 
          All robotic tones have been removed, delivering professional voice-actress quality. 
          Enjoy incredibly smooth, natural, and ultra-cute tsundere Japanese audio!
        </p>
      </div>
    </div>

    <!-- Feature 3: JLPT & Conversational Support -->
    <div style="background-color: #f0fdf4; border-radius: 18px; padding: 22px; margin: 20px 0; border: 1.5px solid #dcfce7;">
      <span style="font-size: 26px; float: left; margin-right: 12px; margin-top: 4px;">🎌</span>
      <div style="overflow: hidden;">
        <h3 style="font-size: 16px; font-weight: 900; color: #166534; margin: 0 0 6px;">JLPT N5-N1 &amp; Conversational Support!</h3>
        <p style="font-size: 13.5px; color: #14532d; line-height: 1.7; margin: 0;">
          Haruka is no longer just for TOEIC! She now automatically detects if you are studying **JLPT (N5 to N1)** or other conversational courses. 
          She will cheer, scold, and react to your answers with specialized, newly-recorded Japanese-learning tsundere phrases!
        </p>
      </div>
    </div>

    <!-- CTA Button -->
    <div style="text-align: center; margin: 35px 0 20px;">
      <a href="https://soya-eagle-online.web.app" style="display: inline-block; padding: 18px 45px; background: linear-gradient(135deg, #ff007f, #7928ca); color: #ffffff; text-decoration: none; border-radius: 30px; font-weight: 900; font-size: 16.5px; box-shadow: 0 8px 25px rgba(255, 0, 127, 0.35); letter-spacing: 0.5px;">🦅 Meet Haruka &amp; Study Now!</a>
    </div>

    <div style="font-size: 14px; color: #64748b; text-align: center; margin-top: 30px; border-top: 1px solid #f1f5f9; padding-top: 25px;">
      Happy studying,<br>
      <strong style="color: #0f172a; font-size: 15px;">Soya</strong> — Founder, Project Eagle
    </div>
  </div>

  <!-- Footer -->
  <div style="text-align: center; padding: 25px 20px; font-size: 11px; color: #94a3b8; line-height: 1.6;">
    <p style="margin: 0 0 4px;">Soya Project Eagle — Premium Language Learning Platform</p>
    <p style="margin: 0 0 10px;">You are receiving this email because you have a registered account on Eagle Online.</p>
    <p style="margin: 0;"><a href="https://soya-eagle-online.web.app" style="color: #6366f1; text-decoration: none; font-weight: bold;">soya-eagle-online.web.app</a></p>
  </div>

</div>
</body>
</html>`;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Main
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
async function main() {
    const isDryRun = process.argv.includes('--dry-run');
    const isSend = process.argv.includes('--send');

    if (!isDryRun && !isSend) {
        console.log('Usage:');
        console.log('  node scripts/send_haruka_update_email.mjs --dry-run   # Check recipients');
        console.log('  node scripts/send_haruka_update_email.mjs --send      # Actually send');
        process.exit(0);
    }

    console.log(`\n🦅 Eagle Online — Haruka Tsundere Mascot & JLPT Audio Major Update Email Campaign`);
    console.log(`   Mode: ${isDryRun ? '🔍 DRY RUN (preview only)' : '📧 SEND (actually sending)'}\n`);

    // 1. Get targets from users_export.json
    console.log('📊 Loading users from users_export.json...');
    let usersData;
    try {
        const rawFile = readFileSync('users_export.json', 'utf-8');
        usersData = JSON.parse(rawFile);
    } catch (e) {
        console.error('❌ Failed to read users_export.json:', e.message);
        process.exit(1);
    }

    const rawUsers = usersData.users || [];
    console.log(`   → Loaded ${rawUsers.length} raw user accounts.`);

    // 2. Parse and filter targets (ensure email exists, unique)
    const allTargets = [];
    const seenEmails = new Set();

    for (const rawUser of rawUsers) {
        const email = rawUser.email;
        if (!email) continue;
        
        const cleanEmail = email.trim().toLowerCase();
        if (cleanEmail.includes('yopmail.com') || cleanEmail.includes('example.com') || cleanEmail.includes('test.com')) {
            continue;
        }

        if (seenEmails.has(cleanEmail)) continue;
        seenEmails.add(cleanEmail);

        allTargets.push({
            email: cleanEmail,
            displayName: rawUser.displayName || 'Eagle Learner'
        });
    }

    // Since this is a brand new campaign, we send to everyone (SKIP_COUNT = 0)
    const SKIP_COUNT = 0;
    const targets = allTargets.slice(SKIP_COUNT);

    console.log(`\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    console.log(`📧 Total Unique Users: ${allTargets.length}`);
    console.log(`⏩ Skipping Already Sent: ${SKIP_COUNT} users`);
    console.log(`📧 Remaining Active Recipients to Send: ${targets.length} users`);
    console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);

    // Limit preview output to avoid console flooding
    const previewLimit = 30;
    targets.slice(0, previewLimit).forEach((t, i) => {
        console.log(`  ${i + 1}. ${t.displayName} (${t.email})`);
    });
    if (targets.length > previewLimit) {
        console.log(`  ... and ${targets.length - previewLimit} more users.`);
    }

    if (isDryRun) {
        console.log(`\n✅ DRY RUN complete. Use --send to actually send.`);
        process.exit(0);
    }

    // 3. Send emails
    const transporter = createTransport({
        service: 'gmail',
        auth: {
            user: GMAIL_USER,
            pass: GMAIL_APP_PASSWORD,
        },
        pool: true,
        maxConnections: 1,
        maxMessages: 50
    });

    // Verify SMTP connection
    try {
        await transporter.verify();
        console.log('✅ Gmail SMTP connection verified successfully!\n');
    } catch (err) {
        console.error('❌ Gmail SMTP connection failed:', err.message);
        process.exit(1);
    }

    let sentCount = 0;
    let failCount = 0;

    for (const target of targets) {
        try {
            await transporter.sendMail({
                from: `"🦅 Soya Project Eagle" <${SENDER_EMAIL}>`,
                to: target.email,
                subject: `🎁 Surprise Present: Cute Tsundere Mascot Haruka is now 100% FREE! (Plus Premium Pro Audio)`,
                html: buildEmailHtml(target.displayName),
            });

            sentCount++;
            console.log(`  ✅ [${sentCount}/${targets.length}] Sent to: ${target.email}`);

            // Rate limit: 2 seconds between emails to prevent Gmail throttling and spam flags
            await new Promise(r => setTimeout(r, 2000));
        } catch (err) {
            failCount++;
            console.log(`  ❌ Failed: ${target.email} — ${err.message}`);
        }
    }

    console.log(`\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    console.log(`📊 Results: ${sentCount} sent / ${failCount} failed`);
    console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);
}

main().catch(err => {
    console.error('❌ Fatal error:', err);
    process.exit(1);
});
