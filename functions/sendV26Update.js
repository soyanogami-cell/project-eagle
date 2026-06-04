/**
 * Version 2.6.2 Update Newsletter — Cloud Function
 * Sends a premium Japanese & English announcement about the new Kana Stroke Trainer and typing fixes.
 * 
 * Deploy:  npx firebase-tools deploy --only functions:sendV26Update
 * Dry-run: curl "https://<url>?mode=dry-run"
 * Send:    curl "https://<url>?mode=send"
 */
const { onRequest } = require("firebase-functions/v2/https");
const admin = require('firebase-admin');
const cors = require('cors')({ origin: true });

function buildV26UpdateHtml(displayName) {
    const name = displayName || 'Eagle Learner';
    return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin: 0; padding: 0; font-family: 'Helvetica Neue', Arial, sans-serif; background: #070816;">
<div style="max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #101124, #070816); border-radius: 28px; padding: 40px 30px; color: #fff; border: 2px solid rgba(255,255,255,0.06); box-shadow: 0 25px 50px rgba(0,0,0,0.6);">
    
    <!-- Logo & Header -->
    <div style="text-align: center; margin-bottom: 35px; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 25px;">
      <h1 style="font-size: 30px; margin: 0 0 10px; color: #fff; font-weight: 950; letter-spacing: -0.5px; background: linear-gradient(135deg, #00FF87, #00E5FF); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">🌸 Soya Project Eagle</h1>
      <p style="color: #00e5ff; font-size: 13px; margin: 0; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase;">Version 2.6.2 Major Upgrade Released! 🚀</p>
    </div>
    
    <!-- Greet -->
    <div style="font-size: 15px; line-height: 1.8; color: #cbd5e1; margin: 25px 0;">
      Hey <strong style="color: #00ff87;">${name}</strong>! 👋<br><br>
      We are thrilled to announce that **Version 2.6.2** of Soya Project Eagle is officially live! 🎉<br>
      We have deeply redesigned our core training canvas and resolved typing bugs to give you a truly premium learning flow.
      <br><br>
      Soya Project Eagle の**バージョン 2.6.2** が正式にリリースされました！🎉<br>
      今回のアップデートでは、なぞり書きキャンバスの徹底的な改善と、文字入力エンジンのバグ修正を行い、さらに快適で滑らかな学習をお届けします。
    </div>

    <!-- Feature 1: Kana Stroke Trainer Pro -->
    <div style="background: rgba(255,255,255,0.03); border-radius: 22px; padding: 25px; margin: 25px 0; border: 1px solid rgba(255,255,255,0.06); box-shadow: inset 0 4px 10px rgba(0,0,0,0.3);">
      <div style="font-size: 28px; margin-bottom: 12px;">🖌️</div>
      <div style="font-size: 18px; font-weight: 900; color: #00ff87; margin-bottom: 8px;">かな Stroke Trainer Pro — Butter-Smooth Canvas!</div>
      <div style="font-size: 14px; color: #94a3b8; line-height: 1.7; margin-bottom: 15px;">
        <strong>[EN]</strong> We have completely overhauled the drawing engine. Native non-passive touch events prevent iOS scroll conflicts, allowing you to draw smooth strokes instantly! Features highly contrastive Neon Green (#00FF87) & Cyan (#00E5FF) guidelines against a dark background for premium visibility. We also patched repetitive scoring coin exploits to ensure fair G-Coin progression!
      </div>
      <div style="font-size: 14px; color: #cbd5e1; line-height: 1.7; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 15px;">
        <strong>[JA] かななぞり書き練習が劇的に進化！</strong><br>
        iOSやモバイルのタッチイベント競合を完全にシャットアウトし、指やスタイラスペンで思い通りの書き心地を実現しました。暗い背景でも非常に見やすい蛍光ネオンカラーへとデザインを刷新。また、コイン連打荒稼ぎのバグを修正し、公正で楽しいゲーム体験を保証します！
      </div>
    </div>

    <!-- Feature 2: Typing Bug Patch -->
    <div style="background: rgba(255,255,255,0.03); border-radius: 22px; padding: 25px; margin: 25px 0; border: 1px solid rgba(255,255,255,0.06); box-shadow: inset 0 4px 10px rgba(0,0,0,0.3);">
      <div style="font-size: 28px; margin-bottom: 12px;">⌨️</div>
      <div style="font-size: 18px; font-weight: 900; color: #00e5ff; margin-bottom: 8px;">Flawless Romaji Typing ("no" → "の")</div>
      <div style="font-size: 14px; color: #94a3b8; line-height: 1.7; margin-bottom: 15px;">
        <strong>[EN]</strong> We fixed the keyboard input conversion engine where typing <strong>"no"</strong> prematurely turned into "んお" (n-o). Now, enjoy perfectly fluid typing for "の" and other Kana queries with zero conversion hiccups.
      </div>
      <div style="font-size: 14px; color: #cbd5e1; line-height: 1.7; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 15px;">
        <strong>[JA] ローマ字入力の自動変換をストレスフリーに</strong><br>
        「no」と入力した際に「んお」に誤変換されてしまっていた不具合を完全にパッチしました。これにより、日本語タイピングが流れるようにスムーズになり、入力ストレスが完全に解消されました。
      </div>
    </div>

    <!-- Button -->
    <div style="text-align: center; margin: 40px 0 20px;">
      <a href="https://soya-eagle-online.web.app" style="display: inline-block; padding: 18px 45px; background: linear-gradient(135deg, #00FF87, #00E5FF); color: #070816; text-decoration: none; border-radius: 30px; font-weight: 950; font-size: 16px; box-shadow: 0 10px 30px rgba(0,229,255,0.35); letter-spacing: 0.5px;">🦅 Try the New Experience Now!</a>
    </div>
    
    <!-- Footer -->
    <div style="font-size: 13px; color: #64748b; text-align: center; margin-top: 30px; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 20px;">
      Happy learning,<br>
      <strong style="color: #94a3b8;">Soya</strong> — Founder, Project Eagle
    </div>
  </div>
  <div style="text-align: center; margin-top: 30px; font-size: 12px; color: #475569;">
    <p>Soya Project Eagle — Language Learning Platform</p>
    <p>You received this email because you have an active account on Soya Project Eagle.</p>
    <p><a href="https://soya-eagle-online.web.app" style="color: #64748b; text-decoration: underline;">soya-eagle-online.web.app</a></p>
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
            from: 'Soya Project Eagle <soyanogami@soya-project-eagle.app>',
            to: [to],
            subject,
            html,
        }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(JSON.stringify(data));
    return data;
}

exports.sendV26Update = onRequest({ 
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

            // Get ALL users
            const usersSnap = await db.collection('users').get();

            const userDocs = usersSnap.docs.map(doc => ({
                id: doc.id,
                data: doc.data()
            }));

            // Build targets concurrently
            const targetsPromise = userDocs.map(async (docObj) => {
                const data = docObj.data;
                try {
                    let email = data.email;
                    let displayName = data.displayName || 'Eagle Learner';

                    if (!email) {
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
                            `🌸 Project Eagle v2.6.2 Major Upgrade: Butter-Smooth Kana Trainer & Flawless Typing!`,
                            buildV26UpdateHtml(target.displayName)
                        );
                        results.sent.push({ email: target.email, totalStudyDays: target.totalStudyDays });
                        // Rate limit: 300ms between emails to avoid API limit
                        await new Promise(r => setTimeout(r, 300));
                    } catch (err) {
                        results.failed.push({ email: target.email, error: err.message });
                    }
                }
            }

            res.json(results);
        } catch (error) {
            console.error('sendV26Update error:', error);
            res.status(500).json({ error: error.message });
        }
    });
});
