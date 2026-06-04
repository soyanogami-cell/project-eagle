/**
 * Local Nodemailer Fallback Automator
 * Sends the Project Eagle v2.6.2 Update to failed users one-by-one using personal Gmail SMTP.
 * Addresses each user by their registered displayName!
 * 
 * Setup:
 * 1. Install nodemailer: npm install nodemailer
 * 2. Get a Gmail App Password:
 *    - Go to Google Account -> Security -> 2-Step Verification -> App Passwords
 *    - Generate an App Password for "Mail" (16 letters, e.g. "abcd efgh ijkl mnop")
 * 3. Set env variables or fill them in below.
 * 4. Run: GMAIL_USER="your-email@gmail.com" GMAIL_PASS="your-16-char-app-pass" node scratch/send_failed_via_nodemailer.js
 */

const fs = require('fs');
const nodemailer = require('nodemailer');

const logPath = '/Users/soyanogamimackbookairm5/.gemini/antigravity/brain/4306a463-db18-4a43-ac9c-08a2e013189d/.system_generated/tasks/task-561.log';

// Configuration
const GMAIL_USER = process.env.GMAIL_USER || 'YOUR_EMAIL@gmail.com';
const GMAIL_PASS = process.env.GMAIL_PASS || 'YOUR_GMAIL_APP_PASSWORD';
const SUBJECT = '🌸 Project Eagle v2.6.2 Major Upgrade: Butter-Smooth Kana Trainer & Flawless Typing!';
const DELAY_MS = 1500; // 1.5 seconds between emails to prevent spam filters

// HTML Template Builder
function buildV26UpdateHtml(displayName) {
    const name = displayName || 'Eagle Learner';
    return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin: 0; padding: 0; font-family: 'Helvetica Neue', Arial, sans-serif; background: #070816;">
<div style="max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #101124, #070816); border-radius: 28px; padding: 40px 30px; color: #fff; border: 2px solid rgba(255,255,255,0.06); box-shadow: 0 25px 50px rgba(0,0,0,0.6);">
    
    <!-- Logo & Header -->
    <div style="text-align: center; margin-bottom: 35px; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 25px;">
      <h1 style="font-size: 30px; margin: 0 0 10px; color: #fff; font-weight: 950; letter-spacing: -0.5px; background: linear-gradient(135deg, #00FF87, #00E5FF); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">🌸 Soya Project Eagle</h1>
      <p style="color: #00e5ff; font-size: 13px; margin: 0; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase;">Version 2.6.2 Major Upgrade Released! 🚀</p>
    </div>
    
    <!-- Greet -->
    <div style="font-size: 15px; line-height: 1.8; color: #cbd5e1; margin: 25px 0;">
      Hey <strong style="color: #00ff87;">${name}</strong>! 👋<br><br>
      We are thrilled to announce that **Version 2.6.2** of Soya Project Eagle is officially live! 🎉<br>
      We have deeply redesigned our core training canvas and resolved typing bugs to give you a truly premium learning flow.
      <br><br>
      Soya Project Eagle の**バージョン 2.6.2** が正式にリリースされました！🎉<br>
      今回のアップデートでは、なぞり書きキャンバスの徹底的な改善と、文字入力エンジンのバグ修正を行い、さらに快適で滑らかな学習をお届けします。
    </div>

    <!-- Feature 1: Kana Stroke Trainer Pro -->
    <div style="background: rgba(255,255,255,0.03); border-radius: 22px; padding: 25px; margin: 25px 0; border: 1px solid rgba(255,255,255,0.06); box-shadow: inset 0 4px 10px rgba(0,0,0,0.3);">
      <div style="font-size: 28px; margin-bottom: 12px;">🖌️</div>
      <div style="font-size: 18px; font-weight: 900; color: #00ff87; margin-bottom: 8px;">かな Stroke Trainer Pro — Butter-Smooth Canvas!</div>
      <div style="font-size: 14px; color: #94a3b8; line-height: 1.7; margin-bottom: 15px;">
        <strong>[EN]</strong> We have completely overhauled the drawing engine. Native non-passive touch events prevent iOS scroll conflicts, allowing you to draw smooth strokes instantly! Features highly contrastive Neon Green (#00FF87) & Cyan (#00E5FF) guidelines against a dark background for premium visibility. We also patched repetitive scoring coin exploits to ensure fair G-Coin progression!
      </div>
      <div style="font-size: 14px; color: #cbd5e1; line-height: 1.7; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 15px;">
        <strong>[JA] かななぞり書き練習が劇的に進化！</strong><br>
        iOSやモバイルのタッチイベント競合を完全にシャットアウトし、指やスタイラスペンで思い通りの書き心地を実現しました。暗い背景でも非常に見やすい蛍光ネオンカラーへとデザインを刷新。また、コイン連打荒稼ぎのバグを修正し、公正で楽しいゲーム体験を保証します！
      </div>
    </div>

    <!-- Feature 2: Typing Bug Patch -->
    <div style="background: rgba(255,255,255,0.03); border-radius: 22px; padding: 25px; margin: 25px 0; border: 1px solid rgba(255,255,255,0.06); box-shadow: inset 0 4px 10px rgba(0,0,0,0.3);">
      <div style="font-size: 28px; margin-bottom: 12px;">⌨️</div>
      <div style="font-size: 18px; font-weight: 900; color: #00e5ff; margin-bottom: 8px;">Flawless Romaji Typing ("no" → "の")</div>
      <div style="font-size: 14px; color: #94a3b8; line-height: 1.7; margin-bottom: 15px;">
        <strong>[EN]</strong> We fixed the keyboard input conversion engine where typing <strong>"no"</strong> prematurely turned into "んお" (n-o). Now, enjoy perfectly fluid typing for "の" and other Kana queries with zero conversion hiccups.
      </div>
      <div style="font-size: 14px; color: #cbd5e1; line-height: 1.7; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 15px;">
        <strong>[JA] ローマ字入力の自動変換をストレスフリーに</strong><br>
        「no」と入力した際に「んお」に誤変換されてしまっていた不具合を完全にパッチしました。これにより、日本語タイピングが流れるようにスムーズになり、入力ストレスが完全に解消されました。
      </div>
    </div>

    <!-- Button -->
    <div style="text-align: center; margin: 40px 0 20px;">
      <a href="https://soya-eagle-online.web.app" style="display: inline-block; padding: 18px 45px; background: linear-gradient(135deg, #00FF87, #00E5FF); color: #070816; text-decoration: none; border-radius: 30px; font-weight: 950; font-size: 16px; box-shadow: 0 10px 30px rgba(0,229,255,0.35); letter-spacing: 0.5px;">🦅 Try the New Experience Now!</a>
    </div>
    
    <!-- Footer -->
    <div style="font-size: 13px; color: #64748b; text-align: center; margin-top: 30px; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 20px;">
      Happy learning,<br>
      <strong style="color: #94a3b8;">Soya</strong> — Founder, Project Eagle
    </div>
  </div>
  <div style="text-align: center; margin-top: 30px; font-size: 12px; color: #475569;">
    <p>Soya Project Eagle — Language Learning Platform</p>
    <p>You received this email because you have an active account on Soya Project Eagle.</p>
    <p><a href="https://soya-eagle-online.web.app" style="color: #64748b; text-decoration: underline;">soya-eagle-online.web.app</a></p>
  </div>
</div>
</body>
</html>
`;
}

async function startSending() {
  if (GMAIL_USER === 'YOUR_EMAIL@gmail.com' || GMAIL_PASS === 'YOUR_GMAIL_APP_PASSWORD') {
    console.error('\n[ERROR] Please specify GMAIL_USER and GMAIL_PASS environment variables!');
    console.error('Example:');
    console.error('GMAIL_USER="soya.nogami@gmail.com" GMAIL_PASS="xxxx xxxx xxxx xxxx" node scratch/send_failed_via_nodemailer.js\n');
    process.exit(1);
  }

  console.log('Reading and parsing task log to extract failed targets...');
  const content = fs.readFileSync(logPath, 'utf8');
  const jsonStart = content.lastIndexOf('{"mode"');
  if (jsonStart === -1) {
    console.error('Could not find JSON output in log.');
    process.exit(1);
  }
  
  const jsonStrRaw = content.substring(jsonStart).trim();
  const jsonStr = jsonStrRaw.replace(/\r[\s\S]*?\n/g, "");
  const data = JSON.parse(jsonStr);

  const targets = data.targets || [];
  const sent = data.sent || [];
  const sentSet = new Set(sent.map(s => s.email.trim().toLowerCase()));

  // Extract users who failed to receive the email
  const failedUsers = [];
  const seenEmails = new Set();

  targets.forEach(target => {
    const emailClean = target.email.trim().toLowerCase();
    
    // Valid filtering checks
    if (!emailClean || !emailClean.includes('@') || emailClean.includes('commmmmmm') || emailClean.includes('example.com')) {
      return;
    }

    if (!sentSet.has(emailClean) && !seenEmails.has(emailClean)) {
      seenEmails.add(emailClean);
      failedUsers.push({
        email: target.email.trim(),
        displayName: target.displayName || 'Eagle Learner'
      });
    }
  });

  console.log(`\n========================================`);
  console.log(`Total matched users: ${targets.length}`);
  console.log(`Successfully sent in Cloud Function: ${sent.length}`);
  console.log(`Failed / unsent users to send locally: ${failedUsers.length}`);
  console.log(`========================================\n`);

  if (failedUsers.length === 0) {
    console.log('No failed users to process. Exiting.');
    return;
  }

  // Create transporter
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: GMAIL_USER,
      pass: GMAIL_PASS
    }
  });

  // Verify connection configuration
  console.log('Verifying SMTP connection with Google Mail servers...');
  try {
    await transporter.verify();
    console.log('SUCCESS: Connected to Gmail SMTP server!');
  } catch (err) {
    console.error('SMTP Connection failed:', err.message);
    process.exit(1);
  }

  console.log(`\nStarting safe delivery loop for ${failedUsers.length} users with ${DELAY_MS}ms rate-limiting delay...`);
  
  let successCount = 0;
  let errorCount = 0;

  for (let i = 0; i < failedUsers.length; i++) {
    const user = failedUsers[i];
    const indexStr = `[${i + 1}/${failedUsers.length}]`;
    
    try {
      await transporter.sendMail({
        from: `"Soya Project Eagle" <${GMAIL_USER}>`,
        to: user.email,
        subject: SUBJECT,
        html: buildV26UpdateHtml(user.displayName)
      });

      successCount++;
      console.log(`${indexStr} SUCCESS: Sent update email to ${user.email} (addressed as: "${user.displayName}")`);
    } catch (err) {
      errorCount++;
      console.error(`${indexStr} FAILED to send to ${user.email}. Error:`, err.message);
    }

    // Rate-limiting delay
    if (i < failedUsers.length - 1) {
      await new Promise(resolve => setTimeout(resolve, DELAY_MS));
    }
  }

  console.log(`\n========================================`);
  console.log(`DELIVERY PROCESS COMPLETED!`);
  console.log(`Successfully sent: ${successCount}`);
  console.log(`Failed: ${errorCount}`);
  console.log(`========================================\n`);
}

startSending().catch(err => {
  console.error('Fatal error during Nodemailer loop execution:', err);
});
