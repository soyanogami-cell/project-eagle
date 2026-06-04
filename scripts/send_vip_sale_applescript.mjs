import { readFileSync, writeFileSync, existsSync } from 'fs';
import { spawn } from 'child_process';

const SENDER_EMAIL = 'soya.nogami@icloud.com';
const PROGRESS_FILE = 'scripts/sent_vip_progress.json';

/**
 * Builds the VIP Sale HTML email template from the Cloud Function sendVipSaleEmails.js
 */
function buildVipSaleHtml(displayName) {
    const name = displayName || 'Eagle Learner';
    return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin: 0; padding: 0; font-family: 'Helvetica Neue', Arial, sans-serif; background: #f0f2f5;">
<div style="max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #1a1a2e, #16213e); border-radius: 24px; padding: 40px 30px; color: #fff;">
    <div style="text-align: center; margin-bottom: 30px;">
      <h1 style="font-size: 28px; margin: 0 0 8px; color: #FFD700;">🦅✨ Soya Project Eagle</h1>
      <p style="color: #aaa; font-size: 14px; margin: 0;">Eagle PRO is Launching Soon!</p>
    </div>
    <div style="font-size: 15px; line-height: 1.8; color: #ddd; margin: 25px 0;">
      Hey <strong style="color: #fff;">${name}</strong>! 👋<br><br>
      Thank you for always using our AI-powered language platform.<br>
      Today, we have a <strong style="color: #FFD700;">very important and exciting announcement</strong> for you.<br><br>
      Soon, we will be officially launching <strong>"Eagle PRO"</strong>, our monthly premium subscription plan that unlocks the full potential of our platform!<br><br>
      To celebrate this upcoming launch, we are offering a <strong>massive, limited-time campaign</strong> exclusively for our active learners who have supported us.
    </div>
    <div style="background: rgba(52, 152, 219, 0.1); border-radius: 20px; padding: 25px; margin: 25px 0; border: 2px solid rgba(52, 152, 219, 0.3);">
      <div style="font-size: 18px; font-weight: 900; color: #3498db; margin-bottom: 10px; text-align: center;">
        🚀 Just Added: JLPT N2 Full Mock Exam!
      </div>
      <div style="font-size: 14px; color: #ccc; line-height: 1.8;">
        Great news! We have just released a <strong>Full, 107-question Serious Mock Exam</strong> for JLPT N2. Complete with Vocabulary, Grammar, Reading, and a fully narrated Listening section. Test your skills now and share your score on X (Twitter)! Best of all, this mock exam is currently <strong style="color: #fff;">100% Free</strong> to play!
      </div>
    </div>

    <div style="background: linear-gradient(135deg, rgba(255,215,0,0.1), rgba(255,165,0,0.05)); border-radius: 20px; padding: 25px; margin: 25px 0; border: 2px solid rgba(255,215,0,0.2);">
      <div style="font-size: 18px; font-weight: 900; color: #FFD700; margin-bottom: 15px; text-align: center;">
        👑 Limited-Time 'Lifetime VIP' Sale
      </div>
      <div style="font-size: 14px; color: #ccc; line-height: 1.8;">
        Before we transition to a monthly subscription model, we are offering Lifetime VIP access passes. With a simple one-time payment, you will get permanent, unlimited access to all current and future PRO features forever!
        <br><br>
        <span style="text-decoration: line-through; color: #888;">Regular Price: $299</span><br>
        <strong style="color: #FFD700; font-size: 18px;">🔥 Pre-Launch Special: $49.99 (One-time payment)</strong><br>
        <strong style="color: #ff6b6b;">⏳ Deadline: Until May 31, 2026 (11:59 PM JST)</strong><br>
        <strong style="color: #ff6b6b;">🚨 Strict Limit: Only 20 passes available! (1 pass claimed, exactly 19 remaining! The sale will close immediately once all passes are sold, even before the deadline.)</strong>
      </div>
    </div>

    <div style="background: rgba(255,255,255,0.05); border-radius: 16px; padding: 20px; margin: 25px 0;">
      <div style="font-size: 16px; font-weight: 900; color: #fff; margin-bottom: 12px;">✨ Lifetime VIP Benefits</div>
      <div style="font-size: 14px; color: #ccc; line-height: 1.8;">
        ✅ <strong style="color: #fff;">No monthly fees</strong> — Pay once, learn forever.
      </div>
    </div>

    <div style="background: rgba(255,100,100,0.1); border-radius: 16px; padding: 20px; border: 1px solid rgba(255,100,100,0.2); margin: 25px 0;">
      <div style="font-size: 14px; color: #fff; font-weight: bold; margin-bottom: 8px;">⚠️ Important Note Regarding Our Unique Ads (CPM)</div>
      <div style="font-size: 13px; color: #ccc; line-height: 1.6;">
        To provide you with high-quality AI learning, Soya Project Eagle incurs massive AI server costs every month. To help cover these costs without charging high subscription fees, we are adopting a proprietary advertising system called <strong>CPM (Cost Per Memory)</strong>, which we plan to fully roll out in the future. Unlike traditional display ads, this unique system is designed to integrate with your learning and memory cycles.<br><br>
        Because of this, <strong>these CPM (Cost Per Memory) ads will continue to be shown on the platform, even for Lifetime VIP members.</strong> This allows us to keep providing and improving our AI learning tools without charging prohibitive subscription fees. We deeply appreciate your understanding and support!
      </div>
    </div>

    <div style="font-size: 14px; line-height: 1.8; color: #ddd; text-align: center; margin: 20px 0;">
      Once we reach 20 buyers or the May 31 deadline passes, this one-time purchase option will be gone forever. This is your absolute best chance to invest in your language learning journey for life!
    </div>

    <div style="text-align: center; margin: 35px 0 20px;">
      <a href="https://soya-eagle-online.com" style="display: inline-block; padding: 18px 40px; background: linear-gradient(135deg, #FFD700, #FFA500); color: #1a1a2e; text-decoration: none; border-radius: 30px; font-weight: 900; font-size: 16px; box-shadow: 0 8px 25px rgba(255,165,0,0.4);">👉 Claim Your VIP Access for $49.99 Now</a>
      <div style="font-size: 12px; color: #aaa; margin-top: 10px;">(Before they run out!)</div>
    </div>

    <div style="font-size: 13px; color: #999; text-align: center; margin-top: 25px;">
      We are committed to continuously supporting your language learning journey.<br>
      Thank you for flying with Soya Project Eagle!
    </div>
  </div>
  <div style="text-align: center; margin-top: 30px; font-size: 12px; color: #666;">
    <p>Soya Project Eagle — Language Learning Platform</p>
    <p>You received this email because you have an account on Soya Project Eagle.</p>
    <p><a href="https://soya-eagle-online.com" style="color: #888;">soya-eagle-online.com</a></p>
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
 * Commands Apple Mail app to compose and send HTML email in the background from a specific sender account.
 */
async function sendHtmlEmailViaAppleMail(recipientEmail, displayName, subject, htmlContent, isVisible = false) {
    const escapedSubject = subject.replace(/"/g, '\\"');
    const escapedRecipient = recipientEmail.replace(/"/g, '\\"');
    // Escape backslashes first, then escape double quotes for AppleScript
    const escapedBody = htmlContent.replace(/\\/g, '\\\\').replace(/"/g, '\\"');

    const script = `
tell application "Mail"
    set theBody to "${escapedBody}"
    set theSubject to "${escapedSubject}"
    set theRecipient to "${escapedRecipient}"
    set theSender to "${SENDER_EMAIL}"
    
    try
        set newMessage to make new outgoing message with properties {subject:theSubject, visible:${isVisible ? 'true' : 'false'}, sender:theSender}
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
    const testEmailIndex = process.argv.indexOf('--test-send');
    const hasTestSend = testEmailIndex !== -1;
    
    // Parse custom delay if provided (default to 5000ms = 5s)
    let delayMs = 5000;
    const delayArgIndex = process.argv.indexOf('--delay');
    if (delayArgIndex !== -1 && delayArgIndex + 1 < process.argv.length) {
        const val = parseInt(process.argv[delayArgIndex + 1], 10);
        if (!isNaN(val) && val > 0) delayMs = val;
    }

    const emailSubject = "🚨 [Final Notice] ⏳ Soya Project Eagle — 'Lifetime VIP' Sale! Last 24 Hours! 👑";

    if (!isDryRun && !isSend && !hasTestSend) {
        console.log('👑 VIP Lifetime Sale Apple Mail HTML Delivery Engine');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('Usage:');
        console.log('  node scripts/send_vip_sale_applescript.mjs --dry-run             # List targets');
        console.log('  node scripts/send_vip_sale_applescript.mjs --test-send user@domain.com  # Send a single test email');
        console.log('  node scripts/send_vip_sale_applescript.mjs --send                # Launch campaign via Mail.app (5s default delay)');
        console.log('  node scripts/send_vip_sale_applescript.mjs --send --delay 10000 # Send with custom delay (e.g. 10s)');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        process.exit(0);
    }

    // Load master target list
    let allTargets = [];
    try {
        allTargets = JSON.parse(readFileSync('scripts/pro_targets.json', 'utf-8'));
    } catch (err) {
        console.error('❌ Error reading target list scripts/pro_targets.json:', err.message);
        process.exit(1);
    }

    // Filter targets for safety
    const validTargets = allTargets.filter(t => t.email && t.email.includes('@') && !t.email.includes('commmmmmmmm'));

    // Handle Test Send
    if (hasTestSend) {
        const targetEmail = process.argv[testEmailIndex + 1];
        if (!targetEmail || !targetEmail.includes('@')) {
            console.error('❌ Error: Please specify a valid email address for --test-send');
            process.exit(1);
        }

        console.log(`\n🧪 Sending test VIP Sale email to: ${targetEmail}`);
        console.log(`📤 Sending From Account: ${SENDER_EMAIL}`);
        console.log(`📧 Subject: ${emailSubject}`);
        
        const htmlContent = buildVipSaleHtml('Test Learner');
        const result = await sendHtmlEmailViaAppleMail(targetEmail, 'Test Learner', emailSubject, htmlContent, true);

        if (result.success) {
            console.log(`\n✅ Test email successfully composed and dispatched via Mail.app!`);
        } else {
            console.error(`\n❌ Failed to send test email:`, result.error);
        }
        process.exit(0);
    }

    // Load progress state
    let sentEmails = new Set();
    if (existsSync(PROGRESS_FILE)) {
        try {
            const data = JSON.parse(readFileSync(PROGRESS_FILE, 'utf-8'));
            sentEmails = new Set(data);
            console.log(`📝 Loaded VIP campaign sent progress state: ${sentEmails.size} emails already sent successfully.`);
        } catch (err) {
            console.warn(`⚠️ Warning: Could not parse ${PROGRESS_FILE}, starting fresh.`, err.message);
        }
    }

    // Filter out already sent emails
    const remainingTargets = validTargets.filter(t => !sentEmails.has(t.email));
    console.log(`\n🦅 VIP Lifetime Sale Apple Mail Campaign Engine`);
    console.log(`📧 Subject: ${emailSubject}`);
    console.log(`📤 Sending From Account: ${SENDER_EMAIL}`);
    console.log(`📊 Valid Loaded Targets: ${validTargets.length}`);
    console.log(`📊 Remaining Targets to Send: ${remainingTargets.length} / ${validTargets.length}`);
    console.log(`⏱️ Safety Delay: ${delayMs / 1000} seconds per email`);

    // Handle Dry Run
    if (isDryRun) {
        console.log(`\n🔍 DRY RUN - Listing remaining recipients`);
        console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
        remainingTargets.forEach((t, i) => {
            console.log(`  ${String(i + 1).padStart(3, ' ')}. ${t.displayName.padEnd(20, ' ')} (${t.email})`);
        });
        console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
        console.log(`✅ DRY RUN complete.`);
        console.log(`👉 Run --test-send to send a preview to yourself first.`);
        console.log(`👉 Run --send to launch the campaign via Apple Mail app.`);
        process.exit(0);
    }

    // Handle Full Send
    if (isSend) {
        if (remainingTargets.length === 0) {
            console.log('\n🎉 Campaign is already 100% complete! No remaining emails to send.');
            process.exit(0);
        }

        console.log(`\n⚠️  WARNING: Composing and sending ${remainingTargets.length} emails using Apple Mail app (Mail.app) in the background!`);
        console.log(`📤 Sender Account: ${SENDER_EMAIL}`);
        console.log(`⏳ Delay interval: ${delayMs / 1000} seconds per email (Safety anti-spam wait).`);
        console.log(`⏳ Launching in 5 seconds... Press Ctrl+C to cancel.`);
        await new Promise(r => setTimeout(r, 5000));

        console.log(`\n🚀 Dispatching via Apple Mail...`);
        let sentCount = 0;
        let failCount = 0;

        for (const target of remainingTargets) {
            const htmlContent = buildVipSaleHtml(target.displayName);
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

            // Wait safety delay to prevent Mail.app / SMTP spam blocks
            await new Promise(r => setTimeout(r, delayMs));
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
