import { readFileSync, writeFileSync, existsSync } from 'fs';
import { spawn } from 'child_process';

const SENDER_EMAIL = 'soya@soya-eagle-online.com';
const PROGRESS_FILE = 'scripts/sent_progress.json';

/**
 * Builds a premium, highly aesthetic glassmorphic HTML email template.
 * Integrates the brand-new JLPT N4 Premium Academy release along with Soya's active Lifetime VIP Pre-Launch Sale.
 */
function buildN4UpdateEmailHtml(displayName) {
    const name = displayName || 'Eagle Learner';
    return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="color-scheme" content="dark only">
<style>
  :root { color-scheme: dark only; }
  body {
    background-color: #090d16 !important;
    color: #cbd5e1 !important;
  }
  @media (prefers-color-scheme: light) {
    body { background-color: #090d16 !important; color: #cbd5e1 !important; }
  }
</style>
</head>
<body style="margin: 0; padding: 0; font-family: 'Helvetica Neue', Arial, sans-serif; background-color: #090d16; color: #cbd5e1;">
<div style="max-width: 600px; margin: 0 auto; padding: 20px; background-color: #090d16;">
 
  <!-- Outer Glass Card -->
  <div style="background: linear-gradient(135deg, #121b2d, #0b101b); border-radius: 24px; padding: 40px 30px; color: #cbd5e1; border: 1px solid rgba(56, 189, 248, 0.15); box-shadow: 0 20px 40px rgba(0,0,0,0.6);">
    
    <!-- Brand Header -->
    <div style="text-align: center; margin-bottom: 35px;">
      <h1 style="font-size: 28px; margin: 0 0 8px; color: #ffffff; font-weight: 900; letter-spacing: -0.5px;">🦅 Soya Project Eagle</h1>
      <p style="color: #38bdf8; font-size: 13px; margin: 0; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase;">Premium Academy & VIP Updates 🚀</p>
    </div>
    
    <!-- Greeting & Intro -->
    <div style="font-size: 15px; line-height: 1.8; color: #cbd5e1; margin: 25px 0;">
      Dear <strong style="color: #ffffff;">${name}</strong>, 👋<br><br>
      We are absolutely thrilled to bring you one of our most highly requested updates yet. Today, we are officially opening the gates to the brand-new <strong>JLPT N4 Premium Academy (N4プレミアム特訓センター)</strong>!<br><br>
      If you have already conquered the basics of N5, this is your perfect roadmap to mastering natural, fluent, and practical intermediate Japanese.
    </div>

    <!-- VIP Sale Highlight Section (Sleek Diamond Card) -->
    <div style="background: linear-gradient(135deg, rgba(255, 215, 0, 0.08), rgba(255, 165, 0, 0.04)); border-radius: 20px; padding: 25px; margin: 25px 0; border: 2px solid rgba(255, 215, 0, 0.3); box-shadow: 0 10px 20px rgba(255,215,0,0.05);">
      <div style="font-size: 18px; font-weight: 900; color: #ffd700; margin-bottom: 12px; text-align: center; letter-spacing: 0.5px;">
        👑 SPECIAL PRE-LAUNCH OFFER: Lifetime VIP Pass
      </div>
      <div style="font-size: 14px; color: #cbd5e1; line-height: 1.8; margin-bottom: 15px;">
        Before we officially launch <strong>"Eagle PRO"</strong> (our monthly premium subscription plan that unlocks the full platform), we are offering an exclusive, permanent <strong>Lifetime VIP Pass</strong> to our early supporters!
        <br><br>
        <span style="text-decoration: line-through; color: #64748b;">Regular Price: $299</span><br>
        <strong style="color: #ffd700; font-size: 17px;">🔥 Pre-Launch Special: $49.99 (One-time payment)</strong><br>
        <strong style="color: #f87171;">⏳ Deadline: Until May 31, 2026 (11:59 PM JST)</strong><br>
        <strong style="color: #f87171;">🚨 Strict Limit: Only 20 passes available!</strong> (This sale closes immediately once 20 passes are sold.)
      </div>
      
      <!-- Benefits List -->
      <div style="background: rgba(0,0,0,0.2); border-radius: 12px; padding: 15px 20px; border: 1px solid rgba(255, 215, 0, 0.1);">
        <div style="font-size: 14px; font-weight: 800; color: #ffffff; margin-bottom: 10px;">✨ Lifetime VIP Benefits:</div>
        <div style="font-size: 13px; color: #94a3b8; line-height: 1.7;">
          ✅ <strong style="color: #ffffff;">No monthly fees</strong> — Pay once, learn forever.<br>
          ✅ <strong style="color: #ffffff;">All Courses Unlimited</strong> — JLPT (N5-N1), TOEIC, Conversational English.<br>
          ✅ <strong style="color: #ffffff;">All PRO Features</strong> — AI Speaking, Adaptive Learning.<br>
          ✅ <strong style="color: #ffffff;">Exclusive Badge</strong> — A shiny "👑 VIP Eagle" badge on your profile.
        </div>
      </div>

      <!-- CPM Ads Note -->
      <div style="margin-top: 15px; font-size: 11px; color: #64748b; line-height: 1.5; border-top: 1px solid rgba(255, 215, 0, 0.15); padding-top: 12px;">
        ⚠️ <strong>Important Note:</strong> Soya Project Eagle incurs massive monthly AI costs. To support this platform without charging high fees, we use an integrated <strong>CPM (Cost Per Memory)</strong> ad system. To ensure sustainable operations, these integrated memory ads will continue to be shown even for VIP members. Thank you for your support!
      </div>
    </div>

    <div style="font-size: 15px; line-height: 1.8; color: #cbd5e1; margin: 25px 0;">
      Alongside our VIP sale, we've combined beautiful, responsive design with advanced audio and interactive visual feedback to bring you three brand-new, premium gamified activities inside the N4 Academy:
    </div>

    <!-- Feature 1: Pitch Accent Lab -->
    <div style="background: rgba(255,255,255,0.03); border-radius: 20px; padding: 25px; margin: 25px 0; border: 1px solid rgba(56, 189, 248, 0.1);">
      <div style="font-size: 28px; margin-bottom: 12px;">🎤</div>
      <div style="font-size: 18px; font-weight: 900; color: #38bdf8; margin-bottom: 8px;">Pitch Accent Lab</div>
      <div style="font-size: 14px; color: #94a3b8; line-height: 1.7; margin: 0;">
        Unlock the secrets of beautiful and natural Tokyo-dialect pronunciation with our advanced interactive reference tools.
        <ul style="margin: 8px 0 0; padding-left: 20px; color: #94a3b8;">
          <li style="margin-bottom: 6px;"><strong style="color: #cbd5e1;">Intermediate N4 Vocabulary:</strong> Learn standard accent patterns for essential daily words like <em>れきし</em> (History), <em>つごう</em> (Schedule), and <em>きせつ</em> (Season).</li>
          <li><strong style="color: #cbd5e1;">Interactive Vector Visualizer:</strong> Study and compare pitch accent drops (High vs. Low levels) with our gorgeous, color-coded interactive graphics and crystal-clear model audio guides.</li>
        </ul>
      </div>
    </div>

    <!-- Feature 2: Ambient Listening Trainer -->
    <div style="background: rgba(255,255,255,0.03); border-radius: 20px; padding: 25px; margin: 25px 0; border: 1px solid rgba(236, 72, 153, 0.1);">
      <div style="font-size: 28px; margin-bottom: 12px;">🎧</div>
      <div style="font-size: 18px; font-weight: 900; color: #ec4899; margin-bottom: 8px;">Ambient Listening Trainer</div>
      <div style="font-size: 14px; color: #94a3b8; line-height: 1.7; margin: 0;">
        Step outside the quiet classroom and train your ears to understand Japanese in realistic, busy environments!
        <ul style="margin: 8px 0 0; padding-left: 20px; color: #94a3b8;">
          <li style="margin-bottom: 6px;"><strong style="color: #cbd5e1;">Immersive Soundscapes:</strong> Listen to custom-mixed, high-fidelity backdrops like bustling restaurant chatter (chatter), train rumblings, or peaceful rain showers.</li>
          <li><strong style="color: #cbd5e1;">Practical Quizzes:</strong> Answer N4 comprehension questions while learning to isolate key information from background noise, preparing you perfectly for real-life conversations.</li>
        </ul>
      </div>
    </div>

    <!-- Feature 3: Japan Travel Quest -->
    <div style="background: rgba(255,255,255,0.03); border-radius: 20px; padding: 25px; margin: 25px 0; border: 1px solid rgba(245, 158, 11, 0.1);">
      <div style="font-size: 28px; margin-bottom: 12px;">🗺️</div>
      <div style="font-size: 18px; font-weight: 900; color: #f59e0b; margin-bottom: 8px;">Japan Travel Quest</div>
      <div style="font-size: 14px; color: #94a3b8; line-height: 1.7; margin: 0;">
        Embark on a scenic railway journey across Japan's regions in a fun, interactive Sugoroku-style vocabulary adventure.
        <ul style="margin: 8px 0 0; padding-left: 20px; color: #94a3b8;">
          <li><strong style="color: #cbd5e1;">Explore Regional Checkpoints:</strong> Solve intermediate vocabulary challenges to clear local train stations, unlock travel achievements, and complete your map of Japan!</li>
        </ul>
      </div>
    </div>

    <!-- System Performance updates -->
    <div style="border-top: 1px solid rgba(255,255,255,0.08); margin-top: 35px; padding-top: 25px;">
      <h3 style="font-size: 16px; font-weight: 800; color: #ffffff; margin: 0 0 12px; text-transform: uppercase; letter-spacing: 0.5px;">⚡ System-wide UI & Performance Upgrades</h3>
      <p style="font-size: 14px; color: #94a3b8; line-height: 1.7; margin: 0;">
        Alongside the N4 release, we have rolled out massive internal optimizations to make your entire learning experience smoother than ever:
      </p>
      <ul style="margin: 10px 0 0; padding-left: 20px; color: #94a3b8; font-size: 14px; line-height: 1.7;">
        <li style="margin-bottom: 6px;"><strong style="color: #cbd5e1;">Instant Modal Loading:</strong> Both N4 and N5 Premium Academy mini-activities now mount and launch instantly on click with pristine transition animations.</li>
        <li><strong style="color: #cbd5e1;">Audio Leak Prevention:</strong> We have upgraded our Web Audio controls, resolving background sound leaks and ensuring a quiet, uninterrupted transition between different exercises.</li>
      </ul>
    </div>

    <!-- CTA Button -->
    <div style="text-align: center; margin: 40px 0 25px;">
      <a href="https://soya-eagle-online.web.app/app/dashboard" style="display: inline-block; padding: 18px 45px; background: linear-gradient(135deg, #FFD700, #FFA500); color: #1a1a2e; text-decoration: none; border-radius: 30px; font-weight: 900; font-size: 16px; box-shadow: 0 10px 25px rgba(255,165,0,0.3); letter-spacing: 0.5px;">👑 Claim Your Lifetime VIP Access ($49.99)</a>
    </div>

    <!-- Closing -->
    <div style="font-size: 14px; line-height: 1.8; color: #cbd5e1; margin-top: 35px;">
      Stepping into the intermediate (JLPT N4) level is a major milestone that opens up a whole new world of casual conversations, media, and travel experiences in Japan. Open your dashboard today, secure your Lifetime VIP spot, and begin your next great learning chapter!<br><br>
      Thank you for letting us be a part of your Japanese learning journey. As always, feel free to reach out with any feedback!
    </div>
    
    <!-- Signoff Signature -->
    <div style="font-size: 13px; color: #64748b; text-align: center; margin-top: 40px; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 25px;">
      Warm regards,<br>
      <strong style="color: #94a3b8;">The project-eagle Team</strong>
    </div>
  </div>

  <!-- Footer -->
  <div style="text-align: center; margin-top: 30px; font-size: 11px; color: #475569; line-height: 1.6;">
    <p style="margin: 0 0 5px;">Soya Project Eagle — Language Learning Platform</p>
    <p style="margin: 0 0 5px;">You received this email because you have an active account on Soya Project Eagle.</p>
    <p style="margin: 0;"><a href="https://soya-eagle-online.web.app" style="color: #64748b; text-decoration: underline;">soya-eagle-online.web.app</a></p>
  </div>
</div>
</body>
</html>`;
}

/**
 * Spawns osascript process and pipes AppleScript to its stdin for execution.
 */
function runAppleScript(scriptText) {
    return new Promise((resolve, reject) => {
        const proc = spawn('osascript', []);
        let stdout = '';
        let stderr = '';
        
        proc.stdout.on('data', data => stdout += data.toString());
        proc.stderr.on('data', data => stderr += data.toString());
        
        proc.on('close', code => {
            if (code === 0) {
                resolve(stdout.trim());
            } else {
                reject(new Error(stderr.trim()));
            }
        });
        
        proc.stdin.write(scriptText);
        proc.stdin.end();
    });
}

/**
 * Commands Apple Mail app to compose and send HTML email in the background (visible: false).
 */
async function sendHtmlEmailViaAppleMail(recipientEmail, displayName, subject, htmlContent) {
    const escapedSubject = subject.replace(/"/g, '\\"');
    const escapedRecipient = recipientEmail.replace(/"/g, '\\"');
    // Escape backslashes first, then escape double quotes for AppleScript
    const escapedBody = htmlContent.replace(/\\/g, '\\\\').replace(/"/g, '\\"');

    const script = `
tell application "Mail"
    set theBody to "${escapedBody}"
    set theSubject to "${escapedSubject}"
    set theRecipient to "${escapedRecipient}"
    
    try
        set newMessage to make new outgoing message with properties {subject:theSubject, visible:false}
        tell newMessage
            set html content to theBody
            make new to recipient at end of to recipients with properties {address:theRecipient}
            send
        end tell
        return "SUCCESS"
    on error errMsg
        return "ERROR: " & errMsg
    end try
end tell
`;

    try {
        const result = await runAppleScript(script);
        if (result.startsWith('ERROR:')) {
            return { success: false, error: result.replace('ERROR:', '').trim() };
        }
        return { success: true };
    } catch (err) {
        return { success: false, error: err.message };
    }
}

async function main() {
    const isDryRun = process.argv.includes('--dry-run');
    const isSend = process.argv.includes('--send');
    
    const emailSubject = "🚀 JLPT N4 Premium Academy is Live + Exclusive 'Lifetime VIP' Sale! 👑";

    if (!isDryRun && !isSend) {
        console.log('🦅 N4 Premium Academy Apple Mail HTML Delivery Engine');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('Usage:');
        console.log('  node scripts/send_n4_academy_newsletter_applescript.mjs --dry-run   # List remaining targets');
        console.log('  node scripts/send_n4_academy_newsletter_applescript.mjs --send      # Launch campaign via Mail.app (15s delay)');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        process.exit(0);
    }

    // Load target user list
    let allTargets = [];
    try {
        allTargets = JSON.parse(readFileSync('scripts/pro_targets.json', 'utf-8'));
    } catch (err) {
        console.error('❌ Error reading target list scripts/pro_targets.json:', err.message);
        process.exit(1);
    }

    // Filter targets for safety
    const validTargets = allTargets.filter(t => t.email && t.email.includes('@') && !t.email.includes('commmmmmmmm'));

    // Load progress state
    let sentEmails = new Set();
    if (existsSync(PROGRESS_FILE)) {
        try {
            const data = JSON.parse(readFileSync(PROGRESS_FILE, 'utf-8'));
            sentEmails = new Set(data);
            console.log(`📝 Loaded sent progress state: ${sentEmails.size} emails already sent successfully.`);
        } catch (err) {
            console.warn(`⚠️ Warning: Could not parse ${PROGRESS_FILE}, starting fresh.`, err.message);
        }
    }

    // Filter out already sent emails
    const remainingTargets = validTargets.filter(t => !sentEmails.has(t.email));
    console.log(`\n🦅 JLPT N4 Premium Academy Apple Mail Campaign Engine`);
    console.log(`📧 Subject: ${emailSubject}`);
    console.log(`📊 Valid Loaded Targets: ${validTargets.length}`);
    console.log(`📊 Remaining Targets to Send: ${remainingTargets.length} / ${validTargets.length}`);

    // Handle Dry Run
    if (isDryRun) {
        console.log(`\n🔍 DRY RUN - Listing remaining recipients`);
        console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
        remainingTargets.forEach((t, i) => {
            console.log(`  ${String(i + 1).padStart(3, ' ')}. ${t.displayName.padEnd(20, ' ')} (${t.email})`);
        });
        console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
        console.log(`✅ DRY RUN complete.`);
        console.log(`👉 Run --send to launch the campaign via Apple Mail app (15-second safety delay).`);
        process.exit(0);
    }

    // Handle Full Send
    if (isSend) {
        if (remainingTargets.length === 0) {
            console.log('\n🎉 Campaign is already 100% complete! No remaining emails to send.');
            process.exit(0);
        }

        console.log(`\n⚠️  WARNING: Composing and sending ${remainingTargets.length} emails using Apple Mail app in the background!`);
        console.log(`⏳ Delay interval: 15 seconds per email (Safety anti-spam wait).`);
        console.log(`⏳ Launching in 5 seconds... Press Ctrl+C to cancel.`);
        await new Promise(r => setTimeout(r, 5000));

        console.log(`\n🚀 Dispatched via Apple Mail!`);
        let sentCount = 0;
        let failCount = 0;

        for (const target of remainingTargets) {
            const htmlContent = buildN4UpdateEmailHtml(target.displayName);
            const result = await sendHtmlEmailViaAppleMail(target.email, target.displayName, emailSubject, htmlContent);

            if (result.success) {
                sentCount++;
                sentEmails.add(target.email);
                
                // Write progress state in real-time
                try {
                    writeFileSync(PROGRESS_FILE, JSON.stringify(Array.from(sentEmails), null, 2));
                } catch (writeErr) {
                    console.error(`⚠️ Failed to write progress state file:`, writeErr.message);
                }

                console.log(`  ✅ Sent [${sentCount}/${remainingTargets.length}]: ${target.email} via Apple Mail`);
            } else {
                failCount++;
                console.log(`  ❌ Failed [${failCount}]: ${target.email} — ${result.error}`);
            }

            // Wait exactly 15 seconds as requested to prevent spam blocking
            await new Promise(r => setTimeout(r, 15000));
        }

        console.log(`\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
        console.log(`📊 Dispatch Results: ${sentCount} successfully sent / ${failCount} failed`);
        console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);
    }
}

main().catch(err => {
    console.error('❌ Fatal error in script execution:', err);
    process.exit(1);
});
