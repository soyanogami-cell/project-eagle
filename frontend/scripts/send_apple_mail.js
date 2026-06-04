const fs = require('fs');
const { exec } = require('child_process');

const LOG_FILE_PATH = '/Users/soyanogamimackbookairm5/.gemini/antigravity/brain/16bfd492-1f75-4fc0-97d1-08163655f364/.system_generated/tasks/task-3067.log';
const SENDER_EMAIL = 'soyanogami@soya-project-eagle.app';
const SEND_INTERVAL_MS = 1000; // 1 second interval (FORCE mode)

// Sleep helper
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

function getInactiveTemplate(name) {
    return `🦅 Project Eagle

"Hey there! I noticed your Japanese study streak has slowed down lately. Don't give up now—the game isn't over until the final buzzer! 🌸"
(A quick message from Manager Haruka)

Welcome back, ${name}! 🌟

Thank you so much for being a part of Project Eagle. 

To help you jumpstart your Japanese learning journey and keep your streak alive, we’ve credited a special "1,000 Gold Welcome Back Bonus" to your account!

🎁 How to claim your bonus:
Simply open the app via the link below and log in. Your 1,000 Gold bonus pop-up will appear automatically! You can use it to customize your avatar or unlock premium items.

👉 Open the App & Resume Learning: https://soya-eagle-online.com/

---
*Note: This Welcome Back Bonus is automatically granted to learners who haven't logged in for 7 or more days upon their next login.

© 2026 Project Eagle. All rights reserved.`;
}

function getActiveTemplate(name) {
    return `👑 Project Eagle — Lifetime VIP Plan: Founding Member Invitation

Hello, superstar learner ${name}! 👑

Thank you so much for your amazing dedication to learning Japanese with Project Eagle! Your progress is soaring higher and higher every single day.

To show our deepest gratitude for your incredible support, we are thrilled to invite you to join our exclusive "Founding Member Lifetime VIP Plan." This special offer is available only until May 31 at 23:59 (JST).

💎 Lifetime VIP (Unlimited Lifetime Access) Privileges:
・Zero monthly subscriptions! Pay once, use forever.

Please note that after May 31, this Founding Member special offer ($49.99 for lifetime access) will end permanently, and we will transition to monthly subscription plans only. Don't miss this one-time chance!

👉 Open the App & Upgrade to Lifetime VIP: https://soya-eagle-online.com/

---
*Note: You can upgrade directly by tapping the "Limited Time Gold VIP" promotional banner on your app dashboard to proceed to the secure Stripe checkout.

© 2026 Project Eagle. All rights reserved.`;
}

const { spawn } = require('child_process');

// Function to trigger Apple Mail via AppleScript securely via stdin
function sendEmailViaAppleMail(recipient, subject, body) {
    return new Promise((resolve, reject) => {
        // Use JSON.stringify to perfectly format string literals for AppleScript
        const appleScript = `
        tell application "Mail"
            set newMessage to make new outgoing message with properties {subject:${JSON.stringify(subject)}, content:${JSON.stringify(body)}, sender:${JSON.stringify(SENDER_EMAIL)}, visible:false}
            tell newMessage
                make new to recipient with properties {address:${JSON.stringify(recipient)}}
                send
            end tell
        end tell
        `;

        const child = spawn('osascript', []);
        let stdout = '';
        let stderr = '';

        child.stdout.on('data', (data) => { stdout += data; });
        child.stderr.on('data', (data) => { stderr += data; });

        child.on('close', (code) => {
            if (code !== 0) {
                reject(new Error(stderr.trim() || `osascript exited with code ${code}`));
            } else {
                resolve(stdout);
            }
        });

        child.stdin.write(appleScript);
        child.stdin.end();
    });
}

async function runLocalCampaign() {
    const isDryRun = process.env.DRY_RUN === 'true' || process.argv.includes('--dry-run');

    console.log("🦅 ===================================================");
    console.log("🦅 Project Eagle - Local Apple Mail Campaign Recovery");
    console.log(`🦅 Mode: ${isDryRun ? '🔍 DRY RUN (Simulating only)' : '🚀 LIVE SEND (Triggering Apple Mail)'}`);
    console.log(`🦅 Target Sender: ${SENDER_EMAIL}`);
    console.log(`🦅 Safety Interval: ${SEND_INTERVAL_MS / 1000}s`);
    console.log("🦅 ===================================================");

    try {
        console.log("⏳ Step 1: Reading logs from previous campaign...");
        const logContent = fs.readFileSync(LOG_FILE_PATH, 'utf8');
        
        // Find JSON block start
        const jsonStart = logContent.indexOf('{"mode":');
        if (jsonStart === -1) {
            throw new Error("Could not find campaign JSON inside task log.");
        }
        
        const jsonStr = logContent.substring(jsonStart).trim();
        
        // Parse arrays using regex to handle potential bad characters robustly
        const extractArray = (arrayName) => {
            const regex = new RegExp(`"${arrayName}"\\s*:\\s*\\[([\\s\\S]*?)\\]\\s*(?:,\\s*"|\\})`);
            const match = jsonStr.match(regex);
            if (!match || !match[1]) return [];
            return match[1].match(/\{[^{}]*?\}/g) || [];
        };

        const targetItemsRaw = extractArray('targets');
        const sentItemsRaw = extractArray('sent');

        console.log(`\n✅ Loaded ${targetItemsRaw.length} targets and ${sentItemsRaw.length} sent logs.`);

        const targets = targetItemsRaw.map(t => {
            try {
                // Remove potential control characters inside strings to avoid JSON errors
                const clean = t.replace(/[\u0000-\u001F\u007F-\u009F]/g, "");
                return JSON.parse(clean);
            } catch (e) {
                return null;
            }
        }).filter(Boolean);

        const sentEmails = new Set(sentItemsRaw.map(s => {
            try {
                const clean = s.replace(/[\u0000-\u001F\u007F-\u009F]/g, "");
                return JSON.parse(clean).email.toLowerCase();
            } catch (e) {
                return null;
            }
        }).filter(Boolean));

        // Find failed targets
        const failedTargets = targets.filter(t => !sentEmails.has(t.email.toLowerCase()));

        console.log(`📊 Campaign Analysis:`);
        console.log(` - 👥 Total Targets: ${targets.length}`);
        console.log(` - ✅ Already Successfully Sent: ${sentEmails.size}`);
        console.log(` - ⏳ Remaining to Send: ${failedTargets.length}`);

        if (failedTargets.length === 0) {
            console.log("🎉 Outstanding! All targets have already received emails. Nothing to send.");
            process.exit(0);
        }

        console.log(`\n⏳ Step 2: Beginning Apple Mail ${isDryRun ? 'simulation' : 'dispatch'} loop with ${SEND_INTERVAL_MS / 1000}-second interval...`);

        let successCount = 0;
        let failedCount = 0;

        for (let i = 0; i < failedTargets.length; i++) {
            const target = failedTargets[i];
            const subject = target.segment === 'INACTIVE_BONUS_ELIGIBLE' 
                ? '【Project Eagle】Welcome back! Claim your 1,000 Gold Welcome Bonus now! 🎁'
                : '【Project Eagle】Deadline May 31! Exclusive Lifetime VIP Plan for Founding Members 👑';

            const body = target.segment === 'INACTIVE_BONUS_ELIGIBLE'
                ? getInactiveTemplate(target.displayName)
                : getActiveTemplate(target.displayName);

            console.log(`\n[${i+1}/${failedTargets.length}] ${isDryRun ? '🔍 [DRY RUN]' : '🚀 [SEND]'} Target: ${target.displayName} <${target.email}>`);
            console.log(`   - Segment: ${target.segment} | Last active: ${target.lastStudyText}`);

            try {
                if (isDryRun) {
                    console.log(`   ✅ [DRY RUN SUCCESS] Outgoing message compiled. (Sender: ${SENDER_EMAIL})`);
                    successCount++;
                } else {
                    // Rate limit spacing out
                    if (i > 0) {
                        console.log(`   ⏳ Sleeping for ${SEND_INTERVAL_MS / 1000}s...`);
                        await sleep(SEND_INTERVAL_MS);
                    }

                    await sendEmailViaAppleMail(target.email, subject, body);
                    console.log(`   🚀 [SUCCESS] Apple Mail queued successfully!`);
                    successCount++;
                }
            } catch (err) {
                console.error(`   ❌ [FAILED] Apple Mail rejected queue:`, err.message);
                failedCount++;
            }
        }

        console.log("\n===================================================");
        console.log("📊 LOCAL APPLE MAIL CAMPAIGN STATUS SUMMARY:");
        console.log(` - Remaining Candidates: ${failedTargets.length}`);
        console.log(` - Successfully Dispatched: ${successCount}`);
        console.log(` - Failures/Errors: ${failedCount}`);
        console.log(` - Dry Run Simulated: ${isDryRun ? 'YES' : 'NO'}`);
        console.log("===================================================\n");
        process.exit(0);

    } catch (error) {
        console.error("❌ Critical Error running local recovery campaign:", error.message);
        process.exit(1);
    }
}

runLocalCampaign();
