/**
 * May 2026 Update Newsletter — Send to ALL users
 * 
 * Usage:
 *   1. Dry run (check recipients):
 *      node scripts/send_may_update.mjs --dry-run
 *   2. Actually send:
 *      node scripts/send_may_update.mjs --send
 */

import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { createTransport } from 'nodemailer';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Firebase Admin Init
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
initializeApp({
    credential: applicationDefault(),
    projectId: 'soya-eagle-online'
});

const db = getFirestore();
const auth = getAuth();

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Gmail Config (App Password)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ⚠️ Set your Gmail address and App Password before sending
// https://myaccount.google.com/apppasswords
const GMAIL_USER = 'YOUR_GMAIL@gmail.com';
const GMAIL_APP_PASSWORD = 'YOUR_APP_PASSWORD';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Email Template — May 2026 Update
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function buildEmailHtml(displayName) {
    const name = displayName || 'Eagle Learner';
    return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: 'Helvetica Neue', Arial, sans-serif; background: #f0f2f5;">
<div style="max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: #1a1a2e; border-radius: 24px; padding: 40px 30px; color: #fff;">
    <div style="text-align: center; margin-bottom: 30px;">
      <h1 style="font-size: 28px; margin: 0 0 8px; color: #fff;">🦅 Soya Project Eagle</h1>
      <p style="color: #aaa; font-size: 14px; margin: 0;">May 2026 — Biggest Update Yet 🚀</p>
    </div>

    <div style="font-size: 15px; line-height: 1.8; color: #ddd; margin: 25px 0;">
      Hey <strong style="color: #fff;">${name}</strong>! 👋<br><br>
      We've been working hard to make your learning experience even better. Here's what's new this month:
    </div>

    <!-- Feature 1: Eagle Typer -->
    <div style="background: rgba(255,255,255,0.06); border-radius: 16px; padding: 20px; margin: 20px 0;">
      <div style="font-size: 22px; margin-bottom: 8px;">⌨️</div>
      <div style="font-size: 16px; font-weight: 900; color: #fff; margin-bottom: 8px;">Soya Eagle Typer (Beta)</div>
      <div style="font-size: 14px; color: #ccc; line-height: 1.7;">
        A brand-new typing platform that fuses vocabulary learning with speed typing. 
        Cover A1 basics to C2 mastery (20,000+ words) using adaptive repetition and muscle memory. 
        How high can you score?
      </div>
    </div>

    <!-- Feature 2: Eiken -->
    <div style="background: rgba(255,255,255,0.06); border-radius: 16px; padding: 20px; margin: 20px 0;">
      <div style="font-size: 22px; margin-bottom: 8px;">🎓</div>
      <div style="font-size: 16px; font-weight: 900; color: #fff; margin-bottom: 8px;">New Eiken Grade 3 & 5 Courses</div>
      <div style="font-size: 14px; color: #ccc; line-height: 1.7;">
        By popular demand! Full mock exams covering Reading, Listening, and Conversation. 
        Our completely overhauled listening UI now supports interactive dialogue scripts for smoother exam prep.
      </div>
    </div>

    <!-- Feature 3: JLPT UX -->
    <div style="background: rgba(255,255,255,0.06); border-radius: 16px; padding: 20px; margin: 20px 0;">
      <div style="font-size: 22px; margin-bottom: 8px;">🇯🇵</div>
      <div style="font-size: 16px; font-weight: 900; color: #fff; margin-bottom: 8px;">Massive JLPT N5 & N3 Upgrades</div>
      <div style="font-size: 14px; color: #ccc; line-height: 1.7;">
        <strong style="color: #fff;">Universal Furigana (N5)</strong> — Ruby text across all materials, including listening<br>
        <strong style="color: #fff;">Companion Combo System</strong> — Chain correct answers: :) → XD!!!!!<br>
        <strong style="color: #fff;">Hybrid AI Audio</strong> — Ultra-realistic TTS (Google Neural2-B + Gemini Flash) for N5 listening
      </div>
    </div>

    <!-- CTA -->
    <div style="text-align: center; margin: 35px 0 20px;">
      <a href="https://soya-eagle-online.com/app/dashboard" style="display: inline-block; padding: 16px 40px; background: linear-gradient(135deg, #FFD700, #FFA500); color: #1a1a2e; text-decoration: none; border-radius: 30px; font-weight: 900; font-size: 16px; box-shadow: 0 8px 20px rgba(255,165,0,0.3);">🦅 Try It Now</a>
    </div>

    <div style="font-size: 13px; color: #999; text-align: center; margin-top: 20px;">
      Happy studying,<br>
      <strong style="color: #ccc;">Soya</strong> — Founder, Project Eagle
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

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Main
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
async function main() {
    const isDryRun = process.argv.includes('--dry-run');
    const isSend = process.argv.includes('--send');

    if (!isDryRun && !isSend) {
        console.log('Usage:');
        console.log('  node scripts/send_may_update.mjs --dry-run   # Check recipients');
        console.log('  node scripts/send_may_update.mjs --send      # Actually send');
        process.exit(0);
    }

    console.log(`\n🦅 May 2026 Update Newsletter`);
    console.log(`   Mode: ${isDryRun ? '🔍 DRY RUN (preview only)' : '📧 SEND (actually sending)'}\n`);

    // 1. Get ALL users from Firestore
    console.log('📊 Fetching all users from Firestore...');
    const usersSnap = await db.collection('users').get();
    console.log(`   → Total user documents: ${usersSnap.size}\n`);

    // 2. Get email addresses from Firebase Auth
    const targets = [];

    for (const docSnap of usersSnap.docs) {
        const data = docSnap.data();

        try {
            const userRecord = await auth.getUser(docSnap.id);
            const email = userRecord.email;

            if (!email) {
                console.log(`   ⏭️  SKIP (no email): ${data.displayName || docSnap.id}`);
                continue;
            }

            targets.push({
                uid: docSnap.id,
                email: email,
                displayName: data.displayName || userRecord.displayName || 'Eagle Learner',
            });
        } catch (err) {
            console.log(`   ⚠️  AUTH ERROR (${docSnap.id}): ${err.message}`);
        }
    }

    console.log(`\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    console.log(`📧 Recipients: ${targets.length} users`);
    console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);

    targets.forEach((t, i) => {
        console.log(`  ${i + 1}. ${t.displayName} (${t.email})`);
    });

    if (isDryRun) {
        console.log(`\n✅ DRY RUN complete. Use --send to actually send.`);
        process.exit(0);
    }

    // 3. Send emails
    if (GMAIL_USER === 'YOUR_GMAIL@gmail.com') {
        console.log('\n❌ Error: Set GMAIL_USER and GMAIL_APP_PASSWORD at the top of this script.');
        process.exit(1);
    }

    const transporter = createTransport({
        service: 'gmail',
        auth: {
            user: GMAIL_USER,
            pass: GMAIL_APP_PASSWORD,
        },
    });

    let sentCount = 0;
    let failCount = 0;

    for (const target of targets) {
        try {
            await transporter.sendMail({
                from: `"🦅 Soya Project Eagle" <${GMAIL_USER}>`,
                to: target.email,
                subject: `🚀 Massive Update: Eagle Typer, Eiken Courses & More!`,
                html: buildEmailHtml(target.displayName),
            });

            sentCount++;
            console.log(`  ✅ Sent: ${target.email}`);

            // Rate limit: 1 second between emails
            await new Promise(r => setTimeout(r, 1000));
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
