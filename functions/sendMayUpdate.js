/**
 * May 2026 Update Newsletter — Cloud Function (Resend)
 * 
 * Deploy: npx firebase-tools deploy --only functions:sendMayUpdate
 * Dry-run: curl "https://<url>?mode=dry-run"
 * Send:    curl "https://<url>?mode=send"
 */
const { onRequest } = require("firebase-functions/v2/https");
const admin = require('firebase-admin');
const cors = require('cors')({ origin: true });

function buildMayUpdateHtml(displayName) {
    const name = displayName || 'Eagle Learner';
    return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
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
    <div style="background: rgba(255,255,255,0.06); border-radius: 16px; padding: 20px; margin: 20px 0;">
      <div style="font-size: 22px; margin-bottom: 8px;">⌨️</div>
      <div style="font-size: 16px; font-weight: 900; color: #fff; margin-bottom: 8px;">Soya Eagle Typer (Beta)</div>
      <div style="font-size: 14px; color: #ccc; line-height: 1.7;">
        A brand-new typing platform that fuses vocabulary learning with speed typing. Cover A1 basics to C2 mastery (20,000+ words) using adaptive repetition and muscle memory. How high can you score?
      </div>
    </div>
    <div style="background: rgba(255,255,255,0.06); border-radius: 16px; padding: 20px; margin: 20px 0;">
      <div style="font-size: 22px; margin-bottom: 8px;">🎓</div>
      <div style="font-size: 16px; font-weight: 900; color: #fff; margin-bottom: 8px;">New Eiken Grade 3 &amp; 5 Courses</div>
      <div style="font-size: 14px; color: #ccc; line-height: 1.7;">
        By popular demand! Full mock exams covering Reading, Listening, and Conversation. Our completely overhauled listening UI now supports interactive dialogue scripts for smoother exam prep.
      </div>
    </div>
    <div style="background: rgba(255,255,255,0.06); border-radius: 16px; padding: 20px; margin: 20px 0;">
      <div style="font-size: 22px; margin-bottom: 8px;">🇯🇵</div>
      <div style="font-size: 16px; font-weight: 900; color: #fff; margin-bottom: 8px;">Massive JLPT N5 &amp; N3 Upgrades</div>
      <div style="font-size: 14px; color: #ccc; line-height: 1.7;">
        <strong style="color: #fff;">Universal Furigana (N5)</strong> — Ruby text across all materials, including listening<br>
        <strong style="color: #fff;">Companion Combo System</strong> — Chain correct answers: :) → XD!!!!!<br>
        <strong style="color: #fff;">Hybrid AI Audio</strong> — Ultra-realistic TTS (Google Neural2-B + Gemini Flash) for N5 listening
      </div>
    </div>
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

exports.sendMayUpdate = onRequest({ 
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

            // Get ALL users
            const usersSnap = await db.collection('users').get();

            const results = {
                mode,
                totalUsersMatched: usersSnap.size,
                skippedNoEmail: [],
                targets: [],
                sent: [],
                failed: []
            };

            for (const docSnap of usersSnap.docs) {
                const data = docSnap.data();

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
                            `🚀 Massive Update: Eagle Typer, Eiken Courses & More!`,
                            buildMayUpdateHtml(target.displayName)
                        );
                        results.sent.push(target.email);
                        // Rate limit: 500ms between emails
                        await new Promise(r => setTimeout(r, 500));
                    } catch (err) {
                        results.failed.push({ email: target.email, error: err.message });
                    }
                }
            }

            res.json(results);
        } catch (error) {
            console.error('sendMayUpdate error:', error);
            res.status(500).json({ error: error.message });
        }
    });
});
