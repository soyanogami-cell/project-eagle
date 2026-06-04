/**
 * 課金お願いメール送信 Cloud Function (Resend版)
 * 
 * デプロイ: npx firebase-tools deploy --only functions:sendUpgradeEmails
 * dry-run:  curl "https://<url>?mode=dry-run"
 * 送信:     curl "https://<url>?mode=send"
 */
const { onRequest } = require("firebase-functions/v2/https");
const admin = require('firebase-admin');
const cors = require('cors')({ origin: true });

function buildEmailHtml(displayName, totalDays, streakDays) {
    const name = displayName || 'Eagle Learner';
    return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin: 0; padding: 0; font-family: 'Helvetica Neue', Arial, sans-serif; background: #f0f2f5;">
<div style="max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: #1a1a2e; border-radius: 24px; padding: 40px 30px; color: #fff;">
    <div style="text-align: center; margin-bottom: 30px;">
      <h1 style="font-size: 28px; margin: 0 0 8px; color: #fff;">🦅 Soya Project Eagle</h1>
      <p style="color: #aaa; font-size: 14px; margin: 0;">Your language journey matters to us</p>
    </div>
    <div style="font-size: 15px; line-height: 1.8; color: #ddd; margin: 25px 0;">
      Hey <strong style="color: #fff;">${name}</strong>!<br><br>
      Thank you for using Soya Project Eagle.<br>
      You've been studying for <strong style="color: #fff;">${totalDays} days</strong> — that's amazing! 🎉
    </div>
    <div style="display: flex; justify-content: center; gap: 20px; margin: 25px 0;">
      <div style="background: rgba(255,255,255,0.08); border-radius: 16px; padding: 15px 20px; text-align: center; flex: 1;">
        <div style="font-size: 2em; font-weight: 900; color: #FFD700;">🔥 ${totalDays}</div>
        <div style="font-size: 12px; color: #aaa; margin-top: 4px;">Total Study Days</div>
      </div>
      <div style="background: rgba(255,255,255,0.08); border-radius: 16px; padding: 15px 20px; text-align: center; flex: 1;">
        <div style="font-size: 2em; font-weight: 900; color: #FFD700;">👑 ${streakDays}</div>
        <div style="font-size: 12px; color: #aaa; margin-top: 4px;">Current Streak</div>
      </div>
    </div>
    <div style="background: rgba(255,215,0,0.08); border: 1px solid rgba(255,215,0,0.2); border-radius: 16px; padding: 20px; margin: 25px 0;">
      <div style="font-size: 15px; line-height: 1.8; color: #ddd;">
        <strong style="color: #FFD700;">💬 A message from the developer</strong><br><br>
        Hi, I'm Soya — the sole developer behind this app.<br><br>
        Every JLPT lesson, every Eiken mock exam, every TOEIC passage, every AI-powered listening exercise — I build and maintain all of it by myself. Unlike big-budget language apps, I don't have a team or investors backing me up.<br><br>
        If this app has helped you even a little, upgrading to <strong style="color: #fff;">Eagle PRO</strong> would mean the world to me. Your support directly funds new content, better features, and keeps this project alive. 🦅
      </div>
    </div>
    <div style="font-size: 15px; line-height: 1.8; color: #ddd; margin: 25px 0;">
      With <strong style="color: #fff;">Eagle PRO</strong>, you get:
    </div>
    <table width="100%" cellpadding="0" cellspacing="0" style="margin: 15px 0;">
      <tr>
        <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.06);">
          <span style="font-size: 24px;">🚫</span>
          <span style="font-size: 14px; color: #ccc; margin-left: 12px;"><strong style="color: #fff;">Zero ads</strong> — a clean, distraction-free experience</span>
        </td>
      </tr>
      <tr>
        <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.06);">
          <span style="font-size: 24px;">🦅</span>
          <span style="font-size: 14px; color: #ccc; margin-left: 12px;"><strong style="color: #fff;">Fund development</strong> — your support = new lessons &amp; features</span>
        </td>
      </tr>
      <tr>
        <td style="padding: 10px 0;">
          <span style="font-size: 24px;">💛</span>
          <span style="font-size: 14px; color: #ccc; margin-left: 12px;"><strong style="color: #fff;">Keep it free for others</strong> — help sustain the free tier too</span>
        </td>
      </tr>
    </table>
    <div style="text-align: center; margin: 30px 0;">
      <a href="https://soya-eagle-online.com/app/dashboard" style="display: inline-block; padding: 16px 40px; background: linear-gradient(135deg, #FFD700, #FFA500); color: #1a1a2e; text-decoration: none; border-radius: 30px; font-weight: 900; font-size: 16px;">✨ Support Eagle PRO</a>
    </div>
    <div style="font-size: 13px; color: #999; text-align: center; margin: 25px 0;">
      $4.99/mo · $49.99/yr (save 17%) · $299 Lifetime<br>
      Cancel anytime · Secure Stripe checkout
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

async function sendWithResend(apiKey, to, subject, html) {
    const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            from: 'Soya Project Eagle <noreply@soya-eagle-online.com>',
            to: [to],
            subject,
            html,
        }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(JSON.stringify(data));
    return data;
}

exports.sendUpgradeEmails = onRequest({ 
    region: "us-central1",
    timeoutSeconds: 300,
    memory: "512MiB",
    invoker: "public",
    secrets: ["RESEND_API_KEY"],
    serviceAccount: "soya-eagle-online@appspot.gserviceaccount.com"
}, async (req, res) => {
    cors(req, res, async () => {
        try {
            const mode = req.query.mode || req.body.mode || 'dry-run';
            const minDays = parseInt(req.query.minDays || '0', 10);
            const db = admin.firestore();
            const auth = admin.auth();

            // Fetch users based on minDays filter
            let usersSnap;
            if (minDays > 0) {
                usersSnap = await db.collection('users')
                    .where('totalStudyDays', '>=', minDays)
                    .get();
            } else {
                usersSnap = await db.collection('users').get();
            }

            const results = {
                mode,
                minDaysFilter: minDays,
                totalUsersMatched: usersSnap.size,
                skippedPremium: [],
                skippedNoEmail: [],
                targets: [],
                sent: [],
                failed: []
            };

            for (const docSnap of usersSnap.docs) {
                const data = docSnap.data();
                
                if (data.isPremium === true) {
                    results.skippedPremium.push({ uid: docSnap.id, name: data.displayName || 'N/A' });
                    continue;
                }

                try {
                    const userRecord = await auth.getUser(docSnap.id);
                    const email = userRecord.email;

                    if (!email) {
                        results.skippedNoEmail.push({ uid: docSnap.id, name: data.displayName || 'N/A' });
                        continue;
                    }

                    results.targets.push({
                        uid: docSnap.id,
                        email,
                        displayName: data.displayName || userRecord.displayName || 'Eagle Learner',
                        totalStudyDays: data.totalStudyDays || 0,
                        currentStudyStreak: data.currentStudyStreak || 0,
                        totalXp: data.totalXp || 0,
                    });
                } catch (err) {
                    results.skippedNoEmail.push({ uid: docSnap.id, name: data.displayName || 'N/A', error: err.message });
                }
            }

            if (mode === 'send') {
                const resendKey = process.env.RESEND_API_KEY;

                if (!resendKey) {
                    res.status(400).json({ 
                        error: 'RESEND_API_KEY secret not set.',
                        hint: 'Run: npx firebase-tools functions:secrets:set RESEND_API_KEY',
                        ...results 
                    });
                    return;
                }

                for (const target of results.targets) {
                    try {
                        await sendWithResend(
                            resendKey,
                            target.email,
                            `${target.displayName}, take your learning to the next level 🦅✨`,
                            buildEmailHtml(target.displayName, target.totalStudyDays, target.currentStudyStreak)
                        );
                        results.sent.push(target.email);
                        await new Promise(r => setTimeout(r, 500));
                    } catch (err) {
                        results.failed.push({ email: target.email, error: err.message });
                    }
                }
            }

            res.json(results);
        } catch (error) {
            console.error('sendUpgradeEmails error:', error);
            res.status(500).json({ error: error.message });
        }
    });
});
