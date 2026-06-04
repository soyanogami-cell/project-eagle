/**
 * Eagle PRO Launch Email — Cloud Function (Resend)
 * 
 * デプロイ: npx firebase-tools deploy --only functions:sendProLaunchEmails
 * dry-run:  curl "https://<url>?mode=dry-run"
 * 送信:     curl "https://<url>?mode=send"
 */
const { onRequest } = require("firebase-functions/v2/https");
const admin = require('firebase-admin');
const cors = require('cors')({ origin: true });

function buildProLaunchHtml(displayName) {
    const name = displayName || 'Eagle Learner';
    return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin: 0; padding: 0; font-family: 'Helvetica Neue', Arial, sans-serif; background: #f0f2f5;">
<div style="max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #1a1a2e, #16213e); border-radius: 24px; padding: 40px 30px; color: #fff;">
    <div style="text-align: center; margin-bottom: 30px;">
      <h1 style="font-size: 28px; margin: 0 0 8px; color: #FFD700;">🦅✨ Eagle PRO</h1>
      <p style="color: #aaa; font-size: 14px; margin: 0;">The ultimate learning experience is here.</p>
    </div>
    <div style="font-size: 15px; line-height: 1.8; color: #ddd; margin: 25px 0;">
      Hey <strong style="color: #fff;">${name}</strong>! 👋<br><br>
      Thank you for being part of the Soya Project Eagle community.<br>
      Today, we're thrilled to announce the official launch of <strong style="color: #FFD700;">Eagle PRO</strong>!
    </div>
    <div style="background: linear-gradient(135deg, rgba(255,215,0,0.1), rgba(255,165,0,0.05)); border-radius: 20px; padding: 25px; margin: 25px 0; border: 2px solid rgba(255,215,0,0.2);">
      <div style="font-size: 18px; font-weight: 900; color: #FFD700; margin-bottom: 15px; text-align: center;">
        ✨ What PRO Gives You
      </div>
      <div style="font-size: 14px; color: #ccc; line-height: 2;">
        ✅ <strong style="color: #fff;">Zero Ads</strong> — No more distractions while you study<br>
        ✅ <strong style="color: #fff;">Focus Mode</strong> — A clean, distraction-free learning environment<br>
        ✅ <strong style="color: #fff;">PRO Badge</strong> — A shiny 👑 crown on your profile<br>
        ✅ <strong style="color: #fff;">Support Development</strong> — Your subscription fuels new features
      </div>
    </div>
    <div style="font-size: 16px; font-weight: 900; color: #fff; text-align: center; margin-bottom: 20px;">
      💰 Choose the Plan That's Right for You
    </div>
    <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: separate; border-spacing: 0 10px;">
      <tr><td style="background: rgba(52,152,219,0.1); border-radius: 16px; padding: 18px 20px; border: 2px solid rgba(52,152,219,0.3);">
        <span style="font-size: 28px; vertical-align: middle;">📅</span>
        <span style="font-size: 15px; font-weight: 900; color: #fff; margin-left: 15px;">Monthly</span>
        <span style="font-size: 20px; font-weight: 900; color: #3498db; float: right;">$4.99<span style="font-size: 12px; font-weight: 700;">/month</span></span>
      </td></tr>
      <tr><td style="background: rgba(155,89,182,0.1); border-radius: 16px; padding: 18px 20px; border: 2px solid rgba(155,89,182,0.3);">
        <span style="font-size: 28px; vertical-align: middle;">⭐</span>
        <span style="font-size: 15px; font-weight: 900; color: #fff; margin-left: 15px;">Annual</span>
        <span style="background: #9b59b6; color: #fff; padding: 3px 8px; border-radius: 8px; font-size: 11px; font-weight: 900; margin-left: 8px;">Save 17%</span>
        <span style="font-size: 20px; font-weight: 900; color: #9b59b6; float: right;">$49.99<span style="font-size: 12px; font-weight: 700;">/year</span></span>
      </td></tr>
      <tr><td style="background: linear-gradient(135deg, rgba(255,215,0,0.15), rgba(255,165,0,0.1)); border-radius: 16px; padding: 18px 20px; border: 3px solid rgba(255,215,0,0.4);">
        <span style="font-size: 28px; vertical-align: middle;">👑</span>
        <span style="font-size: 15px; font-weight: 900; color: #FFD700; margin-left: 15px;">Lifetime VIP</span>
        <span style="background: #f39c12; color: #fff; padding: 3px 8px; border-radius: 8px; font-size: 11px; font-weight: 900; margin-left: 8px;">Best Value</span>
        <span style="font-size: 20px; font-weight: 900; color: #f39c12; float: right;">$299<span style="font-size: 12px; font-weight: 700;"> one-time</span></span>
      </td></tr>
    </table>
    <div style="text-align: center; margin: 35px 0 20px;">
      <a href="https://soya-eagle-online.com/app/dashboard" style="display: inline-block; padding: 18px 50px; background: linear-gradient(135deg, #FFD700, #FFA500); color: #1a1a2e; text-decoration: none; border-radius: 30px; font-weight: 900; font-size: 18px; box-shadow: 0 8px 25px rgba(255,165,0,0.4);">🦅 Upgrade to PRO Now</a>
    </div>
    <div style="text-align: center; margin-bottom: 25px;">
      <span style="font-size: 13px; color: #888;">🔒 Secure payment via Stripe · Cancel anytime</span>
    </div>
    <div style="background: rgba(255,255,255,0.05); border-radius: 16px; padding: 20px; margin: 25px 0;">
      <div style="font-size: 16px; font-weight: 900; color: #fff; margin-bottom: 12px;">🆕 What's New</div>
      <div style="font-size: 14px; color: #ccc; line-height: 1.8;">
        🏫 <strong style="color: #fff;">Soya Eagle School</strong> — Grade 1 curriculum complete! Japanese, Math, Music, Life Studies &amp; Art with full interactive audio<br>
        ⌨️ <strong style="color: #fff;">Eagle Typer</strong> — AI-powered typing platform for vocabulary mastery<br>
        🎓 <strong style="color: #fff;">Eiken Grade 3 &amp; 5</strong> — Full mock exams now available<br>
        🎧 <strong style="color: #fff;">JLPT N5 Listening</strong> — Ultra-realistic hybrid AI audio for exam prep
      </div>
    </div>
    <div style="font-size: 13px; color: #999; text-align: center; margin-top: 25px;">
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

exports.sendProLaunchEmails = onRequest({ 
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
            const db = admin.firestore();
            const auth = admin.auth();

            const usersSnap = await db.collection('users').get();

            const results = {
                mode,
                totalUsers: usersSnap.size,
                skippedPremium: [],
                skippedNoEmail: [],
                targets: [],
                sent: [],
                failed: []
            };

            for (const docSnap of usersSnap.docs) {
                const data = docSnap.data();
                
                // Skip already premium users
                if (data.isPremium === true || data.isPremiumForever === true) {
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
                            `✨ Introducing Eagle PRO — Ad-free learning is here! 🦅`,
                            buildProLaunchHtml(target.displayName)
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
            console.error('sendProLaunchEmails error:', error);
            res.status(500).json({ error: error.message });
        }
    });
});
