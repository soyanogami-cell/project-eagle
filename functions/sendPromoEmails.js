/**
 * Bulk Promotional & Return Bonus Newsletter — Cloud Function (Resend)
 * 
 * デプロイ: ./frontend/node_modules/.bin/firebase deploy --only functions:sendPromoEmails
 * ドライラン: curl "https://<url>?mode=dry-run"
 * テスト送信: curl "https://<url>?mode=send&testEmail=your_email@example.com"
 * 本番分割送信 (例: 1日100通の上限回避用):
 *   Day 1: curl "https://<url>?mode=send&limit=100&offset=0&fromEmail=Soya+Nogami+<soyanogami@soya-project-eagle.app>"
 *   Day 2: curl "https://<url>?mode=send&limit=100&offset=100&fromEmail=Soya+Nogami+<soyanogami@soya-project-eagle.app>"
 */
const { onRequest } = require("firebase-functions/v2/https");
const admin = require('firebase-admin');
const cors = require('cors')({ origin: true });

function getPromoEmailHtml(segment, displayName) {
    const name = displayName || 'Eagle Learner';
    
    const baseHeader = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
            @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;700;900&family=Outfit:wght@400;700;900&display=swap');
            @keyframes pulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.05); }
                100% { transform: scale(1); }
            }
        </style>
    </head>
    <body style="margin: 0; padding: 0; font-family: 'Outfit', 'Noto Sans JP', sans-serif; background: #0c0806; color: #f1f2f6;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background: linear-gradient(135deg, #1b1310 0%, #0c0806 100%); border: 1px solid rgba(230, 126, 34, 0.15); padding: 40px 30px; text-align: center; border-radius: 24px; box-shadow: 0 20px 50px rgba(0,0,0,0.7);">
                <div style="font-size: 3.5rem; margin-bottom: 20px; display: inline-block;">🦅</div>
                <h1 style="color: #fff; font-size: 2.2rem; font-weight: 900; margin: 0 0 10px 0; letter-spacing: -0.5px; text-shadow: 0 0 20px rgba(230, 126, 34, 0.3);">Project Eagle</h1>
                <p style="color: #e67e22; font-size: 1.1rem; font-weight: bold; text-transform: uppercase; letter-spacing: 2px; margin-top: 0; margin-bottom: 30px;">Empowering Japanese Learners Worldwide</p>
                <hr style="border: 0; border-top: 1px solid rgba(255,255,255,0.08); margin: 30px 0;" />
    `;

    const baseFooter = `
                <hr style="border: 0; border-top: 1px solid rgba(255,255,255,0.08); margin: 30px 0;" />
                <p style="font-size: 0.82rem; color: rgba(255,255,255,0.35); line-height: 1.6; margin: 0 0 10px 0;">
                    本メールは Project Eagle 会員様へ送信しております。<br />
                    配信停止をご希望の場合は、アプリ内の設定画面より変更してください。
                </p>
                <div style="font-size: 0.8rem; color: rgba(255,255,255,0.2); letter-spacing: 0.5px; margin-top: 15px;">
                    © 2026 Project Eagle. All rights reserved.
                </div>
            </div>
        </div>
    </body>
    </html>
    `;

    if (segment === 'INACTIVE_BONUS_ELIGIBLE') {
        return `${baseHeader}
        <div style="text-align: left; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05); padding: 30px; border-radius: 16px;">
            <h2 style="color: #ff9f43; font-size: 1.5rem; margin-top: 0; font-weight: 800; line-height: 1.4;">お帰りなさい、${name}様！🌟</h2>
            <p style="color: #ebdcd1; font-size: 1.05rem; line-height: 1.8; margin-bottom: 20px;">
                ハルカ部長からあなたへメッセージが届いています！<br />
                <span style="color: #fff; font-style: italic; font-weight: bold; background: rgba(230, 126, 34, 0.1); padding: 4px 8px; border-radius: 4px; display: inline-block; margin-top: 5px;">
                    「お疲れ様です！最近学習ペースが落ちてしまっていますが、大丈夫ですか？諦めたらそこで試合終了ですよ！🌸」
                </span>
            </p>
            <p style="color: #ebdcd1; font-size: 1.05rem; line-height: 1.8; margin-bottom: 25px;">
                あなたの継続的な学びをサポートするため、今すぐアプリに戻ると**「1,000ゴールドの復帰ボーナス（Welcome Back Bonus）」**が特別に進呈されます！
            </p>
            <div style="background: rgba(230, 126, 34, 0.08); border-left: 4px solid #e67e22; padding: 20px; border-radius: 4px 12px 12px 4px; margin-bottom: 30px;">
                <h3 style="margin: 0 0 8px 0; color: #fff; font-size: 1.1rem; font-weight: bold;">🎁 特典の受け取り方</h3>
                <p style="margin: 0; color: #ebdcd1; font-size: 0.95rem; line-height: 1.6;">
                    下記のボタンからアプリを開き、ログインするだけで自動的に1,000ゴールドのポップアップが出現します！アバターの着せ替えやアイテム購入にぜひお役立てください！
                </p>
            </div>
            <div style="text-align: center; margin: 35px 0 20px;">
                <a href="https://soya-eagle-online.com/" style="background: linear-gradient(135deg, #e67e22 0%, #9e5110 100%); border: 1px solid rgba(255,255,255,0.15); color: #fff; font-weight: 900; font-size: 1.1rem; padding: 16px 35px; border-radius: 30px; text-decoration: none; display: inline-block; box-shadow: 0 8px 25px rgba(230, 126, 34, 0.35); text-transform: uppercase; letter-spacing: 0.5px;">
                    🎁 1,000G 特典を受け取って再開する
                </a>
            </div>
            <p style="color: rgba(255,255,255,0.4); font-size: 0.88rem; line-height: 1.6; font-style: italic; margin-top: 25px; border-top: 1px dashed rgba(255,255,255,0.08); padding-top: 15px;">
                ※本復帰ボーナスは、最終学習から7日以上空いているユーザー様がログインした際に自動的にお受け取りいただけます。
            </p>
        </div>
        ${baseFooter}`;
    } else {
        return `${baseHeader}
        <div style="text-align: left; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05); padding: 30px; border-radius: 16px;">
            <h2 style="color: #ffd32a; font-size: 1.5rem; margin-top: 0; font-weight: 800; line-height: 1.4;">熱心な学習者、${name}様！👑</h2>
            <p style="color: #ebdcd1; font-size: 1.05rem; line-height: 1.8; margin-bottom: 20px;">
                日頃より Project Eagle で熱心に学習を続けていただき、本当にありがとうございます！<br />
                あなたの日本語能力の成長は、湘北高校のように着実に高みへ向かっています。
            </p>
            <p style="color: #ebdcd1; font-size: 1.05rem; line-height: 1.8; margin-bottom: 25px;">
                今回は、日頃の圧倒的なサポートに感謝を込め、**5月31日 23:59限定**で締め切られる、超特別価格の**「創設メンバー永久VIPプラン」**の最終優待ご案内です。
            </p>
            <div style="background: rgba(255, 211, 42, 0.06); border-left: 4px solid #ffd32a; padding: 20px; border-radius: 4px 12px 12px 4px; margin-bottom: 30px;">
                <h3 style="margin: 0 0 8px 0; color: #fff; font-size: 1.1rem; font-weight: bold;">💎 永久VIP（生涯無制限アクセス）の特権</h3>
                <p style="margin: 0; color: #ebdcd1; font-size: 0.95rem; line-height: 1.6;">
                    ・<strong>追加の月額課金は一切なし！</strong>一度のアップグレードで生涯使い放題<br />
                    ・すべてのAI会話シナリオ、本格模擬試験、リスニングパックを無制限解放<br />
                    ・ストリーク自動修復機能や、VIP限定プレミアムキャラクターのアンロック
                </p>
            </div>
            <p style="color: #ebdcd1; font-size: 1.05rem; line-height: 1.8; margin-bottom: 25px;">
                5月31日を過ぎますと、この創設メンバー特別優待枠（永久VIP価格 $49.99）は完全に終了し、月額プランのみへと移行いたします。ぜひこの最高機にご検討ください。
            </p>
            <div style="text-align: center; margin: 35px 0 20px;">
                <a href="https://soya-eagle-online.com/" style="background: linear-gradient(135deg, #ffd32a 0%, #b8860b 100%); border: 1px solid rgba(255,255,255,0.15); color: #0c0806; font-weight: 900; font-size: 1.1rem; padding: 16px 35px; border-radius: 30px; text-decoration: none; display: inline-block; box-shadow: 0 8px 25px rgba(255, 211, 42, 0.35); letter-spacing: 0.5px;">
                    👑 永久VIP特権をアプリで確認する
                </a>
            </div>
            <p style="color: rgba(255,255,255,0.4); font-size: 0.88rem; line-height: 1.6; margin-top: 25px; border-top: 1px dashed rgba(255,255,255,0.08); padding-top: 15px;">
                ※アプリ内ダッシュボードの「期間限定ゴールドVIP」プロモーションバナーから直接Stripeチェックアウト画面へ移行できます。
            </p>
        </div>
        ${baseFooter}`;
    }
}

async function sendWithResend(apiKey, from, to, subject, html) {
    const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            from,
            to: [to],
            subject,
            html,
        }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(JSON.stringify(data));
    return data;
}

exports.sendPromoEmails = onRequest({ 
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
            const testEmail = req.query.testEmail || req.body.testEmail || null;
            const fromEmail = req.query.fromEmail || req.body.fromEmail || 'Soya Nogami <soyanogami@soya-project-eagle.app>';
            const limit = parseInt(req.query.limit || req.body.limit || '0', 10);
            const offset = parseInt(req.query.offset || req.body.offset || '0', 10);
            
            const db = admin.firestore();
            const auth = admin.auth();

            // Firestoreからすべてのユーザーを取得
            const usersSnap = await db.collection('users').get();
            const userDocs = usersSnap.docs.map(doc => ({
                id: doc.id,
                data: doc.data()
            }));

            // ターゲット情報の解決（並列処理）
            const targetsPromise = userDocs.map(async (docObj) => {
                const data = docObj.data;
                try {
                    let email = data.email;
                    let displayName = data.displayName || 'Eagle Learner';

                    if (!email) {
                        // キャッシュされていなければAuthから引く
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
                        studyDates: data.studyDates || [],
                        welcomeBackClaimed: data.welcomeBackClaimed || false,
                        isPremium: data.isPremium || false,
                        isPremiumForever: data.isPremiumForever || false
                    };
                } catch (err) {
                    return { error: err.message, uid: docObj.id };
                }
            });

            const resolvedTargets = await Promise.all(targetsPromise);

            const campaignList = [];
            const results = {
                mode,
                senderEmail: fromEmail,
                testEmailOverride: testEmail || 'None',
                limitApplied: limit,
                offsetApplied: offset,
                totalUsersMatched: userDocs.length,
                skippedPremium: 0,
                skippedNoEmail: 0,
                inactiveCount: 0,
                activeCount: 0,
                targets: [],
                sent: [],
                failed: []
            };

            for (const item of resolvedTargets) {
                if (item.error) {
                    results.skippedNoEmail++;
                    continue;
                }

                // すでにプレミアム課金済みのユーザーはスキップ
                if (item.isPremium === true || item.isPremiumForever === true) {
                    results.skippedPremium++;
                    continue;
                }

                // セグメント分けの判定 (最終学習履歴から7日以上空いているか)
                let isInactive = false;
                let daysSince = 999;
                let lastStudyText = "一度も学習履歴なし (Never)";

                if (item.studyDates && item.studyDates.length > 0) {
                    const sortedDates = [...item.studyDates].sort((a, b) => new Date(b) - new Date(a));
                    const latestStudy = new Date(sortedDates[0]);
                    lastStudyText = sortedDates[0];
                    
                    const diffTime = Date.now() - latestStudy.getTime();
                    daysSince = Math.floor(diffTime / (1000 * 60 * 60 * 24));
                    
                    if (daysSince >= 7) {
                        isInactive = true;
                    }
                } else {
                    isInactive = true;
                }

                const eligibleForBonus = isInactive && !item.welcomeBackClaimed;
                const segment = eligibleForBonus ? 'INACTIVE_BONUS_ELIGIBLE' : 'ACTIVE_LIFETIME_VIP_PROMO';

                if (eligibleForBonus) {
                    results.inactiveCount++;
                } else {
                    results.activeCount++;
                }

                const targetData = {
                    uid: item.uid,
                    email: item.email,
                    displayName: item.displayName,
                    segment,
                    daysSince,
                    lastStudyText
                };

                campaignList.push(targetData);
            }

            // 分割送信（ページネーション）の適用
            let activeCampaignList = campaignList;
            if (limit > 0) {
                activeCampaignList = campaignList.slice(offset, offset + limit);
            } else if (offset > 0) {
                activeCampaignList = campaignList.slice(offset);
            }

            // testEmailが指定されている場合の安全バイパスフィルタ
            if (testEmail) {
                activeCampaignList = campaignList.filter(t => t.email.toLowerCase() === testEmail.toLowerCase());
                if (activeCampaignList.length === 0) {
                    // 対象メールがFirestoreにない場合は検証用にダミー両セグメントを生成して送信
                    activeCampaignList = [
                        {
                            uid: 'test_inactive_uid',
                            email: testEmail,
                            displayName: 'Test Inactive Learner',
                            segment: 'INACTIVE_BONUS_ELIGIBLE',
                            daysSince: 14,
                            lastStudyText: '2026-05-12'
                        },
                        {
                            uid: 'test_active_uid',
                            email: testEmail,
                            displayName: 'Test Active Learner',
                            segment: 'ACTIVE_LIFETIME_VIP_PROMO',
                            daysSince: 2,
                            lastStudyText: '2026-05-24'
                        }
                    ];
                }
            }

            // 結果オブジェクトのターゲット一覧を設定
            results.targets = activeCampaignList.map(t => ({
                email: t.email,
                displayName: t.displayName,
                segment: t.segment,
                lastStudyText: t.lastStudyText
            }));

            // 送信モードの場合のみ Resend API を叩く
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

                for (const target of activeCampaignList) {
                    const subject = target.segment === 'INACTIVE_BONUS_ELIGIBLE' 
                        ? '【Project Eagle】お帰りなさい！今すぐ1,000ゴールドの復帰ボーナスを獲得しましょう！🎁'
                        : '【Project Eagle】5/31締切！「創設メンバー永久VIPプラン」生涯無制限アクセス特別優待のご案内 👑';

                    const htmlBody = getPromoEmailHtml(target.segment, target.displayName);

                    try {
                        await sendWithResend(resendKey, fromEmail, target.email, subject, htmlBody);
                        results.sent.push({ email: target.email, segment: target.segment });
                        // レートリミット保護のため送信毎に1000ms(1秒)スリープ
                        await new Promise(r => setTimeout(r, 1000));
                    } catch (err) {
                        results.failed.push({ email: target.email, segment: target.segment, error: err.message });
                    }
                }
            }

            res.json(results);
        } catch (error) {
            console.error('sendPromoEmails error:', error);
            res.status(500).json({ error: error.message });
        }
    });
});
