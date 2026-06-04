/**
 * Mascot Haruka Major Update Newsletter via Mac Mail.app (AppleScript)
 * Sends native emails from soyanogami@soya-project-eagle.app to ALL users.
 * 
 * Usage:
 *   1. Dry run (preview recipients):
 *      node scripts/send_haruka_update_email_mac.mjs --dry-run
 *   2. Actually send from 1st user:
 *      node scripts/send_haruka_update_email_mac.mjs --send
 *   3. Resume sending from user N (e.g. index 60 onwards):
 *      node scripts/send_haruka_update_email_mac.mjs --send --skip 60
 */
import { spawn } from 'child_process';
import { readFileSync } from 'fs';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Configurations
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const SENDER_EMAIL = 'soyanogami@soya-project-eagle.app';
const EMAIL_SUBJECT = '🎁 Surprise Present: Cute Tsundere Mascot Haruka is now 100% FREE! (Plus Premium Pro Audio)';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Email Plaintext Template (highly delivery-friendly and beautifully structured)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function buildEmailBody(displayName) {
    const name = displayName || 'Eagle Learner';
    return `Hey ${name}! 👋

We hope your language learning journey with Project Eagle is going great!

Today, we are thrilled to announce an absolutely beautiful major update to one of our most popular features: 
Tsundere HR Manager Companion "Haruka"! 💖

We've made some premium changes to make your study sessions more fun and interactive:

1. 🎁 Haruka Mascot is now 100% FREE!
To celebrate this update, we have slashed the price of Haruka from 10,000G to 0G!
Any user can now head to the Avatar Shop, unlock her for free, and equip her as your study companion.

2. 🎙️ Premium Anime Voice (Gemini 2.5 Pro TTS)
We have completely regenerated Haruka's entire voice dataset using Google's state-of-the-art Gemini 2.5 Pro TTS (Aoede model). All robotic tones have been removed, delivering ultra-cute, natural, and high-fidelity Japanese voice-actress quality!

3. 🎌 JLPT N5-N1 & Conversational Course Support!
Haruka is no longer just for TOEIC! She now automatically detects if you are studying JLPT (N5 to N1) or conversational courses. She will cheer, scold, and react to your answers with specialized, newly-recorded Japanese-learning tsundere phrases!

Let's meet Haruka and boost your study now! 🦅
👉 https://soya-eagle-online.web.app

Thank you for being a part of Project Eagle. We have many more exciting updates coming soon!

Happy studying,
Soya — Founder, Project Eagle
https://soya-eagle-online.web.app

--------------------------------------------------
Soya Project Eagle — Premium Language Learning Platform
You are receiving this email because you have a registered account on Eagle Online.`;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function sendEmailViaMailApp(toEmail, subject, body) {
    return new Promise((resolve, reject) => {
        const appleScript = `
tell application "Mail"
    set newMessage to make new outgoing message with properties {subject:${JSON.stringify(subject)}, content:${JSON.stringify(body)}, visible:false}
    tell newMessage
        set sender to ${JSON.stringify(SENDER_EMAIL)}
        make new to recipient with properties {address:${JSON.stringify(toEmail)}}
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
            if (code === 0) {
                resolve({ stdout, stderr });
            } else {
                reject(new Error(`osascript exited with code ${code}. Stderr: ${stderr}`));
            }
        });

        child.stdin.write(appleScript);
        child.stdin.end();
    });
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Main Loop
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
async function main() {
    const isDryRun = process.argv.includes('--dry-run');
    const isSend = process.argv.includes('--send');
    
    // Parse skip argument if any
    const skipIndexArg = process.argv.indexOf('--skip');
    let skipCount = 0;
    if (skipIndexArg !== -1 && process.argv[skipIndexArg + 1]) {
        skipCount = parseInt(process.argv[skipIndexArg + 1], 10) || 0;
    }

    if (!isDryRun && !isSend) {
        console.log('Usage:');
        console.log('  node scripts/send_haruka_update_email_mac.mjs --dry-run             # Check recipients');
        console.log('  node scripts/send_haruka_update_email_mac.mjs --send                # Send from beginning');
        console.log('  node scripts/send_haruka_update_email_mac.mjs --send --skip 60       # Send skipping first 60 users');
        process.exit(0);
    }

    console.log(`\n🦅 Eagle Online — Mac Mail.app (AppleScript) Email Campaign`);
    console.log(`   Sender: ${SENDER_EMAIL}`);
    console.log(`   Mode: ${isDryRun ? '🔍 DRY RUN (preview only)' : '📧 SEND (actually sending via Mail.app)'}\n`);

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

    const targets = allTargets.slice(skipCount);

    console.log(`\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    console.log(`📧 Total Unique Users: ${allTargets.length}`);
    console.log(`⏩ Skipping Already Sent: ${skipCount} users`);
    console.log(`📧 Remaining Active Recipients to Send: ${targets.length} users`);
    console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);

    // Limit preview output to avoid console flooding
    const previewLimit = 30;
    targets.slice(0, previewLimit).forEach((t, i) => {
        console.log(`  ${skipCount + i + 1}. ${t.displayName} (${t.email})`);
    });
    if (targets.length > previewLimit) {
        console.log(`  ... and ${targets.length - previewLimit} more users.`);
    }

    if (isDryRun) {
        console.log(`\n✅ DRY RUN complete. Use --send to actually send.`);
        process.exit(0);
    }

    // 3. Send emails via Mail.app loop
    let sentCount = 0;
    let failCount = 0;

    console.log('🚀 Starting Mail.app dispatch sequence...\n');

    for (let i = 0; i < targets.length; i++) {
        const target = targets[i];
        const currentIndex = skipCount + i + 1;
        try {
            const body = buildEmailBody(target.displayName);
            await sendEmailViaMailApp(target.email, EMAIL_SUBJECT, body);

            sentCount++;
            console.log(`  ✅ [${currentIndex}/${allTargets.length}] Sent to: ${target.email}`);

            // 2.5 seconds interval to let macOS Mail.app queue and process nicely without overloading macOS scripting bridge
            await new Promise(r => setTimeout(r, 2500));
        } catch (err) {
            failCount++;
            console.log(`  ❌ Failed: [${currentIndex}/${allTargets.length}] ${target.email} — ${err.message}`);
        }
    }

    console.log(`\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    console.log(`📊 Campaign Complete: ${sentCount} sent / ${failCount} failed`);
    console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);
}

main().catch(err => {
    console.error('❌ Fatal error:', err);
    process.exit(1);
});
