import { readFileSync, writeFileSync, existsSync } from 'fs';

const API_KEY = 're_V9WmKUUX_BgLSnC3ojMY9RR19zqXtKVuD';
const SENDER_EMAIL = 'soya@soya-eagle-online.com';
const PROGRESS_FILE = 'scripts/sent_summer_sale_resend_progress.json';

/**
 * Builds the Summer Sale 2026 HTML email template
 */
function buildSummerSaleHtml(displayName) {
    const name = displayName || 'Eagle Learner';
    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="dark only">
  <style>
    :root { color-scheme: dark only; }
    body { background-color: #0b0f19 !important; color: #f3f4f6 !important; }
    @media (prefers-color-scheme: light) {
      body { background-color: #0b0f19 !important; color: #f3f4f6 !important; }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; font-family: 'Helvetica Neue', Arial, sans-serif; background-color: #0b0f19; color: #f3f4f6;">
<div style="max-width: 600px; margin: 0 auto; padding: 20px; background-color: #0b0f19;">
  <div style="background: linear-gradient(135deg, #0e111d 0%, #161a29 100%); border-radius: 28px; padding: 40px 30px; border: 2px solid #e67e22; box-shadow: 0 20px 50px rgba(0,0,0,0.35);">
    
    <!-- Header/Logo -->
    <div style="text-align: center; margin-bottom: 35px;">
      <span style="font-size: 3rem; display: block; margin-bottom: 10px;">🌻</span>
      <h1 style="font-size: 30px; font-weight: 900; margin: 0 0 8px; color: #ffffff; letter-spacing: -1px;">🦅 Soya Project Eagle</h1>
      <div style="display: inline-block; background: linear-gradient(135deg, rgba(230, 126, 34, 0.2) 0%, rgba(230, 126, 34, 0.08) 100%); border: 1px solid rgba(230, 126, 34, 0.45); border-radius: 50px; padding: 6px 18px; font-size: 12px; font-weight: 900; color: #feb47b; text-transform: uppercase; letter-spacing: 1px;">
        ☀️ Summer Campaign 2026
      </div>
    </div>

    <!-- Main greeting -->
    <div style="font-size: 15px; line-height: 1.8; color: #d1d5db; margin: 25px 0;">
      Hi <strong style="color: #ffffff;">${name}</strong>! 👋<br><br>
      Thank you for being a dedicated active learner on Soya Project Eagle.<br><br>
      As we prepare to transition our AI-powered language platform into a standard monthly subscription model later this year, we have an <strong>unprecedented official announcement</strong> for you today.<br><br>
      We are officially launching the <strong>🌻 Summer Sale 2026: Lifetime VIP Pass Campaign</strong>!
    </div>

    <!-- Highlights Banner -->
    <div style="background: rgba(230, 126, 34, 0.08); border-radius: 20px; padding: 25px; margin: 25px 0; border: 2px solid rgba(230, 126, 34, 0.35);">
      <div style="font-size: 18px; font-weight: 950; color: #feb47b; margin-bottom: 12px; text-align: center;">
        👑 The Ultimate Lifetime VIP Pass
      </div>
      <div style="font-size: 14px; color: #cbd5e1; line-height: 1.8;">
        Get permanent, unlimited access to all premium learning modules, full mock exams, and advanced AI features forever with a single, one-time payment. <strong>No monthly fees, no renewals, ever!</strong>
        <br><br>
        <span style="text-decoration: line-through; color: #6b7280; font-size: 13px; margin-right: 8px;">Regular Price: $299.00</span><br>
        <strong style="color: #ffffff; font-size: 15px;">🔥 Special Summer Price: </strong>
        <strong style="color: #feb47b; font-size: 20px; font-weight: 950;">$99.99 (One-time payment)</strong><br><br>
        <strong style="color: #ff8a8a;">⏳ Ultimate Deadline: June 30, 2026 (23:59 JST)</strong><br>
        <strong style="color: #ff8a8a;">🚨 Exclusive Limit: Strictly limited to 100 users worldwide!</strong>
      </div>
    </div>

    <!-- Features list -->
    <div style="background: rgba(255, 255, 255, 0.03); border-radius: 20px; padding: 25px; margin: 25px 0; border: 1px solid rgba(255,255,255,0.06);">
      <div style="font-size: 16px; font-weight: 900; color: #ffffff; margin-bottom: 15px;">✨ What is Unlocked with VIP?</div>
      <div style="font-size: 14px; color: #cbd5e1; line-height: 1.9; margin-bottom: 10px;">
        🎁 <strong style="color: #fff;">Huge 5,000G Gold Drop</strong> — Unlocks premium companion evolutions, custom voice lines, and store themes instantly. (Actually auto-grants <strong>10,000G</strong> upon claim as a secret summer gift!)
      </div>

      <div style="font-size: 14px; color: #cbd5e1; line-height: 1.9;">
        🚀 <strong style="color: #fff;">Zero Monthly Subscriptions</strong> — Invest in your language learning journey once, reap the benefits for life.
      </div>
    </div>

    <!-- Scarcity warning -->
    <div style="font-size: 14px; line-height: 1.8; color: #cbd5e1; text-align: center; margin: 30px 0 20px; font-weight: bold;">
      Once all 100 Summer VIP Passes are claimed, this one-time purchase page will be permanently disabled, and the platform will transition to the standard $14.99/month model. Don't miss out on this lifetime deal!
    </div>

    <!-- CTA Button -->
    <div style="text-align: center; margin: 35px 0 20px;">
      <a href="https://soya-eagle-online.web.app" style="display: inline-block; padding: 20px 45px; background: linear-gradient(135deg, #ff7e5f 0%, #feb47b 100%); color: #ffffff; text-decoration: none; border-radius: 35px; font-weight: 900; font-size: 16px; box-shadow: 0 10px 25px rgba(230,126,34,0.35); text-transform: uppercase; letter-spacing: 0.5px;">👉 Claim Lifetime VIP for $99.99</a>
      <div style="font-size: 12px; color: #9ca3af; margin-top: 12px;">(Sale shuts down immediately when 100 passes are sold!)</div>
    </div>

    <!-- Footer note -->
    <div style="font-size: 12px; color: #6b7280; text-align: center; margin-top: 35px; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 25px;">
      Thank you for being an indispensable part of our learning flight!<br>
      — Soya Project Eagle Team
    </div>
  </div>
  
  <div style="text-align: center; margin-top: 30px; font-size: 12px; color: #4b5563;">
    <p>Soya Project Eagle — Premium Language Learning Platform</p>
    <p>You received this email because you registered an account on soya-eagle-online.web.app</p>
    <p><a href="https://soya-eagle-online.web.app" style="color: #6b7280; text-decoration: underline;">soya-eagle-online.web.app</a></p>
  </div>
</div>
</body>
</html>`;
}

/**
 * Sends a single email via Resend API using direct fetch with custom timeout and retries.
 */
async function sendEmailWithRetry(recipientEmail, displayName, subject, html, maxRetries = 2) {
    let attempt = 0;
    while (attempt <= maxRetries) {
        try {
            const response = await fetch('https://api.resend.com/emails', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${API_KEY}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    from: `Soya (Project Eagle) <${SENDER_EMAIL}>`,
                    to: [recipientEmail],
                    subject: subject,
                    html: html
                }),
                signal: AbortSignal.timeout(10000) // 10 second timeout
            });

            if (response.status === 429) {
                console.log(`  ⚠️ Rate limit (429) encountered. Backing off...`);
                await new Promise(r => setTimeout(r, 5000));
                attempt++;
                continue;
            }

            const data = await response.json();

            if (response.ok) {
                return { success: true, id: data.id };
            } else {
                throw new Error(data.message || `HTTP ${response.status}`);
            }
        } catch (err) {
            attempt++;
            if (attempt > maxRetries) {
                return { success: false, error: err.message };
            }
            console.log(`  🔄 Retrying [${attempt}/${maxRetries}] for ${recipientEmail} due to: ${err.message}...`);
            await new Promise(r => setTimeout(r, 2000));
        }
    }
    return { success: false, error: 'Max retries reached' };
}

async function main() {
    const isDryRun = process.argv.includes('--dry-run');
    const isSend = process.argv.includes('--send');
    const testEmailIndex = process.argv.indexOf('--test-email');
    const testEmail = testEmailIndex !== -1 ? process.argv[testEmailIndex + 1] : null;

    const emailSubject = "🌻 [Summer Sale 2026] 👑 Lifetime VIP Pass is now officially available! (Limited to 100 members) ☀️";

    if (!isDryRun && !isSend && !testEmail) {
        console.log('🌻 Summer Sale 2026 Resend API Delivery Engine');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('Usage:');
        console.log('  node scripts/send_summer_sale_email_resend.mjs --dry-run             # List targets');
        console.log('  node scripts/send_summer_sale_email_resend.mjs --test-email <email>  # Send a single test email');
        console.log('  node scripts/send_summer_sale_email_resend.mjs --send                # Launch campaign via Resend API (600ms rate delay)');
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

    // Filter targets for basic safety
    let validTargets = allTargets.filter(t => t.email && t.email.includes('@') && !t.email.includes('commmmmmmmm'));

    // Load Firebase Auth export data for activity filtering
    let userMap = new Map();
    try {
        const authData = JSON.parse(readFileSync('users_export.json', 'utf-8'));
        if (authData && Array.isArray(authData.users)) {
            for (const user of authData.users) {
                if (user.localId) {
                    userMap.set(user.localId, {
                        createdAt: user.createdAt ? parseInt(user.createdAt, 10) : 0,
                        lastSignedInAt: user.lastSignedInAt ? parseInt(user.lastSignedInAt, 10) : 0,
                        email: user.email
                    });
                }
            }
            console.log(`📊 Loaded ${userMap.size} user accounts from Firebase Auth export for activity filtering.`);
        }
    } catch (err) {
        console.warn(`⚠️ Warning: Could not read or parse users_export.json: ${err.message}`);
        console.warn(`⚠️ Target filtering for new/active users will be skipped.`);
    }

    // Apply active/new user filter (30 days)
    const THRESHOLD_MS = 30 * 24 * 60 * 60 * 1000; // 30 days
    const now = Date.now();
    const totalBeforeFiltering = validTargets.length;
    let excludedCount = 0;

    if (userMap.size > 0) {
        validTargets = validTargets.filter(t => {
            const authUser = userMap.get(t.uid);
            if (!authUser) {
                excludedCount++;
                return false;
            }
            
            const isNew = (now - authUser.createdAt) <= THRESHOLD_MS;
            const isActive = (now - authUser.lastSignedInAt) <= THRESHOLD_MS;
            
            if (isNew || isActive) {
                return true;
            }
            excludedCount++;
            return false;
        });
        console.log(`🎯 Active/New User Filter applied (30 days threshold):`);
        console.log(`   - Excluded: ${excludedCount} users (inactive or old)`);
        console.log(`   - Remaining Active Targets: ${validTargets.length} / ${totalBeforeFiltering} (${((validTargets.length / totalBeforeFiltering) * 100).toFixed(1)}%)`);
    }

    // Handle Test Send
    if (testEmail) {
        if (!testEmail.includes('@')) {
            console.error('❌ Error: Please specify a valid email address for --test-email');
            process.exit(1);
        }

        console.log(`\n🧪 Sending test Summer Sale email to: ${testEmail}`);
        console.log(`📤 Sending From: ${SENDER_EMAIL}`);
        console.log(`📧 Subject: ${emailSubject}`);
        
        const htmlContent = buildSummerSaleHtml('Test Learner');
        const result = await sendEmailWithRetry(testEmail, 'Test Learner', emailSubject, htmlContent);

        if (result.success) {
            console.log(`\n✅ Test email successfully dispatched via Resend! (ID: ${result.id})`);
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
            console.log(`📝 Loaded sent progress state: ${sentEmails.size} emails already sent successfully.`);
        } catch (err) {
            console.warn(`⚠️ Warning: Could not parse ${PROGRESS_FILE}, starting fresh.`, err.message);
        }
    }

    // Filter out already sent emails
    const remainingTargets = validTargets.filter(t => !sentEmails.has(t.email));
    console.log(`\n🌻 Summer Sale Resend API Campaign Engine`);
    console.log(`📧 Subject: ${emailSubject}`);
    console.log(`📤 Sending From Account: ${SENDER_EMAIL}`);
    console.log(`📊 Valid Loaded Targets: ${validTargets.length}`);
    console.log(`📊 Remaining Targets to Send: ${remainingTargets.length} / ${validTargets.length}`);
    console.log(`⏱️ Safety Delay: 0.6 seconds per email`);

    // Handle Dry Run
    if (isDryRun) {
        console.log(`\n🔍 DRY RUN - Listing remaining recipients`);
        console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
        remainingTargets.slice(0, 50).forEach((t, i) => {
            console.log(`  ${String(i + 1).padStart(3, ' ')}. ${t.displayName.padEnd(20, ' ')} (${t.email})`);
        });
        if (remainingTargets.length > 50) {
            console.log(`  ... and ${remainingTargets.length - 50} more targets.`);
        }
        console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
        console.log(`✅ DRY RUN complete.`);
        console.log(`👉 Run --test-email <your_email> to send a preview to yourself first.`);
        console.log(`👉 Run --send to launch the campaign via Resend API.`);
        process.exit(0);
    }

    // Handle Full Send
    if (isSend) {
        if (remainingTargets.length === 0) {
            console.log('\n🎉 Campaign is already 100% complete! No remaining emails to send.');
            process.exit(0);
        }

        console.log(`\n⚠️  WARNING: Dispatched real Summer Sale emails to ${remainingTargets.length} active users!`);
        console.log(`📤 Sending From: ${SENDER_EMAIL}`);
        console.log(`⏳ Delay interval: 0.6 seconds per email (Resend rate limit protection).`);
        console.log(`⏳ Launching in 5 seconds... Press Ctrl+C to cancel.`);
        await new Promise(r => setTimeout(r, 5000));

        console.log(`\n🚀 Dispatched via Resend API...`);
        let sentCount = 0;
        let failCount = 0;

        for (const target of remainingTargets) {
            const htmlContent = buildSummerSaleHtml(target.displayName);
            const result = await sendEmailWithRetry(target.email, target.displayName, emailSubject, htmlContent);

            if (result.success) {
                sentCount++;
                sentEmails.add(target.email);
                
                try {
                    writeFileSync(PROGRESS_FILE, JSON.stringify(Array.from(sentEmails), null, 2));
                } catch (writeErr) {
                    console.error(`⚠️ Failed to write progress state file:`, writeErr.message);
                }

                console.log(`  ✅ Sent [${sentCount}/${remainingTargets.length}]: ${target.email} (ID: ${result.id})`);
            } else {
                failCount++;
                console.log(`  ❌ Failed [${failCount}]: ${target.email} — ${result.error}`);
            }

            // Wait safety rate-limit delay
            await new Promise(r => setTimeout(r, 600));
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
