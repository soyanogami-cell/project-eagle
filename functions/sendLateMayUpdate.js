/**
 * Late May 2026 Update Newsletter — Cloud Function (Resend)
 * Prioritizes inactive users (lowest totalStudyDays first) and sends an English-only comeback-focused email.
 * 
 * Deploy:  ./frontend/node_modules/.bin/firebase deploy --only functions:sendLateMayUpdate
 * Dry-run: curl "https://<url>?mode=dry-run"
 * Send:    curl "https://<url>?mode=send"
 */
const { onRequest } = require("firebase-functions/v2/https");
const admin = require('firebase-admin');
const cors = require('cors')({ origin: true });

function buildLateMayUpdateHtml(displayName) {
    const name = displayName || 'Eagle Learner';
    return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin: 0; padding: 0; font-family: 'Helvetica Neue', Arial, sans-serif; background: #0d1117;">
<div style="max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #1f2937, #111827); border-radius: 24px; padding: 40px 30px; color: #fff; border: 1px solid rgba(255,255,255,0.08); box-shadow: 0 20px 40px rgba(0,0,0,0.5);">
    <div style="text-align: center; margin-bottom: 35px;">
      <h1 style="font-size: 28px; margin: 0 0 8px; color: #fff; font-weight: 900; letter-spacing: -0.5px;">🦅 Soya Project Eagle</h1>
      <p style="color: #38bdf8; font-size: 13px; margin: 0; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase;">We Missed You! Major Innovations Inside 🚀</p>
    </div>
    
    <div style="font-size: 15px; line-height: 1.8; color: #cbd5e1; margin: 25px 0;">
      Hey <strong style="color: #f1f5f9;">${name}</strong>! 👋<br><br>
      It's been a while since your last session on Soya Project Eagle. We missed having you fly with us! <br><br>
      To help you jumpstart your momentum, we've just rolled out our <strong>biggest beginner-focused upgrade yet</strong>. Whether you are starting from zero or ready to break through intermediate plateaus, this <strong>"Beginner Start-Dash Trio"</strong> was built specifically for your rapid success:
    </div>

    <!-- Feature 1: N5 Speed Trainer -->
    <div style="background: rgba(255,255,255,0.04); border-radius: 20px; padding: 25px; margin: 25px 0; border: 1px solid rgba(255,255,255,0.06);">
      <div style="font-size: 28px; margin-bottom: 12px;">⛩️</div>
      <div style="font-size: 18px; font-weight: 900; color: #38bdf8; margin-bottom: 8px;">N5 Conjugation High-Speed Trainer</div>
      <div style="font-size: 14px; color: #94a3b8; line-height: 1.7;">
        Conjugation is the absolute hardest part of Japanese. Master the 8 verb groups in this high-octane, 7-second flashcard challenge! Build instant reflexes, score high combos, and earn <strong>bonus G-Coins</strong>! Supports lightning-fast keyboard inputs [1]-[8] for PC users to maximize your speed.
      </div>
    </div>

    <!-- Feature 2: Dynamic Romaji Ruby -->
    <div style="background: rgba(255,255,255,0.04); border-radius: 20px; padding: 25px; margin: 25px 0; border: 1px solid rgba(255,255,255,0.06);">
      <div style="font-size: 28px; margin-bottom: 12px;">🌸</div>
      <div style="font-size: 18px; font-weight: 900; color: #ec4899; margin-bottom: 8px;">Dynamic Romaji Furigana — Even for Hiragana!</div>
      <div style="font-size: 14px; color: #94a3b8; line-height: 1.7;">
        Still learning Hiragana or Katakana? No problem! Our newly updated core engine automatically generates perfect Romaji rubies (pronunciation guides) above <strong>all Japanese text</strong>—even pure Hiragana expressions. Learn and speak real Japanese without any alphabet barriers!
      </div>
    </div>

    <!-- Feature 3: Interactive Mascot Feeding & Free Treats -->
    <div style="background: rgba(255,255,255,0.04); border-radius: 20px; padding: 25px; margin: 25px 0; border: 1px solid rgba(255,255,255,0.06);">
      <div style="font-size: 28px; margin-bottom: 12px;">🍃</div>
      <div style="font-size: 18px; font-weight: 900; color: #f59e0b; margin-bottom: 8px;">Mascot Companions & Free Feeding!</div>
      <div style="font-size: 14px; color: #94a3b8; line-height: 1.7;">
        Your loyal mascot companions (Eagle, Shiba Inu, Neko) are fully active! We've built an interactive, ultra-smooth <strong>drag-and-flick treat physics engine</strong> so you can throw snacks and watch them eat! Even better, we've added a <strong>100% Free Leaf (練習用の葉っぱ)</strong> so everyone can feed and bond with their companions with 0G coins!
      </div>
    </div>

    <!-- VIP Lifetime Sale Urgency Banner -->
    <div style="background: linear-gradient(135deg, rgba(255,215,0,0.15), rgba(255,165,0,0.08)); border-radius: 20px; padding: 25px; margin: 25px 0; border: 2px solid rgba(255,215,0,0.3); box-shadow: 0 10px 20px rgba(0,0,0,0.25);">
      <div style="font-size: 18px; font-weight: 900; color: #FFD700; margin-bottom: 12px; text-align: center;">
        👑 Pre-Launch 'Lifetime VIP' Sale (Only 19 Spots Left!)
      </div>
      <div style="font-size: 14px; color: #cbd5e1; line-height: 1.8;">
        Before we transition to a monthly subscription model ($4.99/mo), we are offering an exclusive <strong>Lifetime VIP Access Pass</strong>! With a single one-time payment, get permanent, unlimited access to all basic and advanced courses (JLPT N5-N1, TOEIC, Eiken, AI Speaking) forever!
        <br><br>
        <strong style="color: #FFD700; font-size: 16px;">🔥 Pre-Launch Special: $49.99 (One-time payment)</strong><br>
        <strong style="color: #ff6b6b;">⏳ Deadline: Until May 31, 2026 (11:59 PM JST)</strong><br>
        <strong style="color: #ff6b6b;">🚨 Strict Limit: Only 20 passes total! (1 claimed, exactly 19 remaining! This sale will close immediately when sold out.)</strong>
      </div>
    </div>

    <div style="text-align: center; margin: 40px 0 20px;">
      <a href="https://soya-eagle-online.com/app/dashboard" style="display: inline-block; padding: 18px 45px; background: linear-gradient(135deg, #38bdf8, #ec4899); color: #fff; text-decoration: none; border-radius: 30px; font-weight: 900; font-size: 16px; box-shadow: 0 10px 25px rgba(236,72,153,0.3); letter-spacing: 0.5px;">🦅 Come Back & Try It Now!</a>
    </div>
    
    <div style="font-size: 13px; color: #64748b; text-align: center; margin-top: 30px; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 20px;">
      Happy learning,<br>
      <strong style="color: #94a3b8;">Soya</strong> — Founder, Project Eagle
    </div>
  </div>
  <div style="text-align: center; margin-top: 30px; font-size: 12px; color: #475569;">
    <p>Soya Project Eagle — Language Learning Platform</p>
    <p>You received this email because you have an active account on Soya Project Eagle.</p>
    <p><a href="https://soya-eagle-online.com" style="color: #64748b; text-decoration: underline;">soya-eagle-online.com</a></p>
  </div>
</div>
</body>
</html>
`;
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

exports.sendLateMayUpdate = onRequest({ 
    region: "us-central1",
    timeoutSeconds: 540,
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

            // Get ALL users to sort and filter
            const usersSnap = await db.collection('users').get();

            const userDocs = usersSnap.docs.map(doc => ({
                id: doc.id,
                data: doc.data()
            }));

            // SORT: Prioritize inactive users (lowest totalStudyDays first)
            // If totalStudyDays is undefined or missing, treat as 0 (highest priority/least active)
            userDocs.sort((a, b) => {
                const daysA = typeof a.data.totalStudyDays === 'number' ? a.data.totalStudyDays : 0;
                const daysB = typeof b.data.totalStudyDays === 'number' ? b.data.totalStudyDays : 0;
                return daysA - daysB;
            });

            // Build targets concurrently to avoid massive loop delays and connection timeouts
            const targetsPromise = userDocs.map(async (docObj) => {
                const data = docObj.data;
                try {
                    // Check if email is already in Firestore to avoid Google Auth API calls entirely
                    let email = data.email;
                    let displayName = data.displayName || 'Eagle Learner';

                    if (!email) {
                        // Fallback to Auth API if email is not cached in Firestore doc
                        const userRecord = await auth.getUser(docObj.id);
                        email = userRecord.email;
                        displayName = data.displayName || userRecord.displayName || 'Eagle Learner';
                    }

                    if (!email) {
                        return { error: 'No email found', uid: docObj.id };
                    }

                    return {
                        uid: docObj.id,
                        email,
                        displayName,
                        totalStudyDays: typeof data.totalStudyDays === 'number' ? data.totalStudyDays : 0
                    };
                } catch (err) {
                    return { error: err.message, uid: docObj.id };
                }
            });

            const resolvedTargets = await Promise.all(targetsPromise);

            const results = {
                mode,
                totalUsersMatched: userDocs.length,
                skippedNoEmail: [],
                targets: [],
                sent: [],
                failed: []
            };

            for (const item of resolvedTargets) {
                if (item.error) {
                    results.skippedNoEmail.push({ uid: item.uid, name: 'N/A', error: item.error });
                } else {
                    results.targets.push(item);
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
                            `We missed you! 👋 Interactive Mascot Feeding & Free Treats! 🍃`,
                            buildLateMayUpdateHtml(target.displayName)
                        );
                        results.sent.push({ email: target.email, totalStudyDays: target.totalStudyDays });
                        // Rate limit: 500ms between emails
                        await new Promise(r => setTimeout(r, 500));
                    } catch (err) {
                        results.failed.push({ email: target.email, error: err.message });
                    }
                }
            }

            res.json(results);
        } catch (error) {
            console.error('sendLateMayUpdate error:', error);
            res.status(500).json({ error: error.message });
        }
    });
});
