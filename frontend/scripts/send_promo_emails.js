const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs } = require('firebase/firestore');
const { Resend } = require('resend');

// Load environment configuration
require('dotenv').config({ path: './.env.local' });
require('dotenv').config();

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID
};

// Initialize Firebase client
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Check configuration
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const isDryRun = process.env.DRY_RUN === 'true' || process.argv.includes('--dry-run');

// Delay helper for rate-limiting
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// 5/31 deadline configuration
const VIP_DEADLINE_STR = "2026年5月31日 23:59まで";

async function runCampaign() {
    console.log("🦅 ===================================================");
    console.log("🦅 Project Eagle - Bulk Promotional Email Campaign");
    console.log(`🦅 Mode: ${isDryRun ? '🔍 DRY RUN (Simulating only - No emails will be sent)' : '🚀 LIVE PRODUCTION (Emails will be sent)'}`);
    console.log("🦅 ===================================================");

    if (!RESEND_API_KEY || RESEND_API_KEY === 're_your_api_key_here') {
        if (!isDryRun) {
            console.error("❌ Error: Missing RESEND_API_KEY in environment variables (.env).");
            console.error("   To run in dry-run mode, try: DRY_RUN=true node scripts/send_promo_emails.js");
            process.exit(1);
        } else {
            console.log("⚠️  Note: RESEND_API_KEY is not set, but continuing due to DRY RUN.");
        }
    }

    const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null;

    try {
        console.log("⏳ Step 1: Fetching all registered users from Firestore...");
        const querySnapshot = await getDocs(collection(db, "users"));
        const users = [];

        for (const docSnap of querySnapshot.docs) {
            const data = docSnap.data();
            users.push({
                uid: docSnap.id,
                email: data.email,
                displayName: data.displayName || "Eagle Learner",
                studyDates: data.studyDates || [],
                welcomeBackClaimed: data.welcomeBackClaimed || false,
                isPremium: data.isPremium || false
            });
        }
        console.log(`✅ Retrieved ${users.length} users successfully.`);

        console.log("\n⏳ Step 2: Running target segmentation and analytics...");
        let inactiveCount = 0;
        let activeCount = 0;
        let premiumSkipped = 0;
        let missingEmailSkipped = 0;

        const campaignList = [];

        for (const user of users) {
            if (!user.email) {
                missingEmailSkipped++;
                continue;
            }

            if (user.isPremium) {
                premiumSkipped++;
                continue; // Skip already paid VIP members
            }

            // Determine if user is Inactive (7+ days since last study date)
            let isInactive = false;
            let lastStudyText = "一度も学習履歴なし (Never)";
            let daysSince = 999;

            if (user.studyDates && user.studyDates.length > 0) {
                // Sort dates to find the latest study day
                const sortedDates = [...user.studyDates].sort((a, b) => new Date(b) - new Date(a));
                const latestStudy = new Date(sortedDates[0]);
                lastStudyText = sortedDates[0];
                
                const diffTime = Date.now() - latestStudy.getTime();
                daysSince = Math.floor(diffTime / (1000 * 60 * 60 * 24));
                
                if (daysSince >= 7) {
                    isInactive = true;
                }
            } else {
                // Users with no study history at all are also treated as inactive to prompt first action
                isInactive = true;
            }

            // Check if they already claimed their return bonus
            const eligibleForBonus = isInactive && !user.welcomeBackClaimed;

            if (eligibleForBonus) {
                inactiveCount++;
                campaignList.push({
                    user,
                    segment: 'INACTIVE_BONUS_ELIGIBLE',
                    daysSince,
                    lastStudyText
                });
            } else {
                activeCount++;
                campaignList.push({
                    user,
                    segment: 'ACTIVE_LIFETIME_VIP_PROMO',
                    daysSince,
                    lastStudyText
                });
            }
        }

        console.log(`📊 Segmentation Report:`);
        console.log(` - 👥 Eligible Inactive Users (1,000G Nudge): ${inactiveCount}`);
        console.log(` - 👥 Active Users (Lifetime VIP Promo): ${activeCount}`);
        console.log(` - 👑 Skipped (Already VIP Premium): ${premiumSkipped}`);
        console.log(` - ⚠️  Skipped (Missing Email Address): ${missingEmailSkipped}`);
        console.log(` - 📧 Total Emails Scheduled: ${campaignList.length}`);

        console.log("\n⏳ Step 3: Compiling personalized HTML email templates...");
        
        // Define beautiful, high-converting HTML templates
        const getTemplate = (segment, name) => {
            const baseHeader = `
            <div style="font-family: 'Outfit', 'Noto Sans JP', sans-serif; background: #0c0806; color: #f1f2f6; padding: 40px 20px; text-align: center; border-radius: 20px; box-shadow: 0 10px 40px rgba(0,0,0,0.6);">
                <div style="font-size: 3.5rem; margin-bottom: 20px; animation: pulse 2s infinite;">🦅</div>
                <h1 style="color: #fff; font-size: 2.2rem; font-weight: 900; margin: 0 0 10px 0; letter-spacing: -0.5px; text-shadow: 0 0 20px rgba(230, 126, 34, 0.45);">Project Eagle</h1>
                <p style="color: #e67e22; font-size: 1.15rem; font-weight: bold; text-transform: uppercase; letter-spacing: 2px; margin-top: 0;">Empowering Japanese Learners Worldwide</p>
                <hr style="border: 0; border-top: 1px solid rgba(255,255,255,0.08); margin: 30px 0;" />
            `;

            const baseFooter = `
                <hr style="border: 0; border-top: 1px solid rgba(255,255,255,0.08); margin: 30px 0;" />
                <p style="font-size: 0.82rem; color: rgba(255,255,255,0.3); line-height: 1.6; margin: 0 0 10px 0;">
                    本メールは Project Eagle 会員様へ送信しております。<br />
                    お心当たりのない場合や配信停止をご希望の場合は、アプリ内の設定画面より変更してください。
                </p>
                <div style="font-size: 0.8rem; color: rgba(255,255,255,0.15); letter-spacing: 0.5px; margin-top: 15px;">
                    © 2026 Project Eagle. All rights reserved.
                </div>
            </div>
            `;

            if (segment === 'INACTIVE_BONUS_ELIGIBLE') {
                return `${baseHeader}
                <div style="text-align: left; background: rgba(255,255,255,0.01); border: 1px solid rgba(255,255,255,0.05); padding: 30px; border-radius: 16px;">
                    <h2 style="color: #ff9f43; font-size: 1.5rem; margin-top: 0; font-weight: 800;">お帰りなさい、${name}様！🌟</h2>
                    <p style="color: #ebdcd1; font-size: 1.05rem; line-height: 1.8; margin-bottom: 20px;">
                        ハルカ部長からあなたへメッセージが届いています！<br />
                        <strong>「お疲れ様です！最近学習ペースが落ちてしまっていますが、大丈夫ですか？諦めたらそこで試合終了ですよ！🌸」</strong>
                    </p>
                    <p style="color: #ebdcd1; font-size: 1.05rem; line-height: 1.8; margin-bottom: 25px;">
                        あなたのストリーク（継続学習記録）を守り、さらなる挑戦をサポートするため、今すぐアプリに戻ると**「1,000ゴールドの復帰ボーナス（Welcome Back Bonus）」**が特別に進呈されます！
                    </p>
                    <div style="background: rgba(230, 126, 34, 0.1); border-left: 4px solid #e67e22; padding: 20px; border-radius: 4px 12px 12px 4px; margin-bottom: 30px;">
                        <h3 style="margin: 0 0 8px 0; color: #fff; font-size: 1.1rem; font-weight: bold;">🎁 特典の受け取り方</h3>
                        <p style="margin: 0; color: #ebdcd1; font-size: 0.95rem; line-height: 1.5;">
                            下記のボタンからアプリを開き、ログインするだけで自動的に1,000ゴールドのポップアップが出現します！アバターの着せ替えやアイテム購入にお役立てください！
                        </p>
                    </div>
                    <div style="text-align: center; margin: 30px 0;">
                        <a href="https://soya-eagle-online.com/" style="background: linear-gradient(135deg, #e67e22 0%, #200f02 100%); border: 1px solid rgba(255,255,255,0.15); color: #fff; font-weight: 900; font-size: 1.15rem; padding: 16px 40px; border-radius: 16px; text-decoration: none; display: inline-block; box-shadow: 0 4px 20px rgba(230, 126, 34, 0.3); transition: transform 0.2s;">
                            🎁 1,000G ボーナスを受け取って学習を再開する
                        </a>
                    </div>
                    <p style="color: rgba(255,255,255,0.5); font-size: 0.9rem; line-height: 1.6; font-style: italic; margin-top: 25px; border-top: 1px dashed rgba(255,255,255,0.08); padding-top: 15px;">
                        ※本復帰ボーナスは最終学習から7日以上空いているユーザー様がログインした際に自動的にお受け取りいただけます。
                    </p>
                </div>
                ${baseFooter}`;
            } else {
                return `${baseHeader}
                <div style="text-align: left; background: rgba(255,255,255,0.01); border: 1px solid rgba(255,255,255,0.05); padding: 30px; border-radius: 16px;">
                    <h2 style="color: #ffd32a; font-size: 1.5rem; margin-top: 0; font-weight: 800;">熱心な学習者、${name}様！👑</h2>
                    <p style="color: #ebdcd1; font-size: 1.05rem; line-height: 1.8; margin-bottom: 20px;">
                        日頃より Project Eagle での熱心な学習を続けていただき、本当にありがとうございます！<br />
                        あなたの日本語能力の成長は、湘北高校のように着実に高みへ向かっています。
                    </p>
                    <p style="color: #ebdcd1; font-size: 1.05rem; line-height: 1.8; margin-bottom: 25px;">
                        今回は、日頃の圧倒的なサポートに感謝を込め、**${VIP_DEADLINE_STR}限定**で締め切られる、超特別価格の**「創設メンバー永久VIPプラン」**のご案内です。
                    </p>
                    <div style="background: rgba(255, 211, 42, 0.08); border-left: 4px solid #ffd32a; padding: 20px; border-radius: 4px 12px 12px 4px; margin-bottom: 30px;">
                        <h3 style="margin: 0 0 8px 0; color: #fff; font-size: 1.1rem; font-weight: bold;">💎 永久VIP（生涯無制限アクセス）の特権</h3>
                        <p style="margin: 0; color: #ebdcd1; font-size: 0.95rem; line-height: 1.6;">
                            ・月額課金は一切なし！一度のアップグレードで生涯にわたり全機能が使い放題<br />
                            ・すべてのAI会話シナリオ、模擬試験、リスニングパック、プレミアム着せ替えを制限なく解放<br />
                            ・ストリーク自動修復機能や、VIP限定プレミアムキャラクターのアンロック
                        </p>
                    </div>
                    <p style="color: #ebdcd1; font-size: 1.05rem; line-height: 1.8; margin-bottom: 25px;">
                        5月31日を過ぎますと、創設メンバー特別優待枠（永久VIP価格）は完全に終了し、月額プランのみへと移行いたします。ぜひこの機会にご検討ください。
                    </p>
                    <div style="text-align: center; margin: 30px 0;">
                        <a href="https://soya-eagle-online.com/" style="background: linear-gradient(135deg, #ffd32a 0%, #201a02 100%); border: 1px solid rgba(255,255,255,0.15); color: #0c0806; font-weight: 900; font-size: 1.15rem; padding: 16px 40px; border-radius: 16px; text-decoration: none; display: inline-block; box-shadow: 0 4px 20px rgba(255, 211, 42, 0.35); transition: transform 0.2s;">
                            👑 アプリを開いて永久VIP特権を確認する
                        </a>
                    </div>
                    <p style="color: rgba(255,255,255,0.5); font-size: 0.9rem; line-height: 1.6; margin-top: 25px; border-top: 1px dashed rgba(255,255,255,0.08); padding-top: 15px;">
                        ※アプリ内ダッシュボードの「期間限定ゴールドVIP」プロモーションバナーから直接Stripeチェックアウト画面へ移行できます。
                    </p>
                </div>
                ${baseFooter}`;
            }
        };

        console.log("\n⏳ Step 4: Initiating bulk sending loop with rate limit prevention...");
        let successCount = 0;
        let failedCount = 0;

        // Default sandbox sender address for Resend.
        // NOTE: For live domains, once domain is verified on Resend, change 'onboarding@resend.dev' to 'noreply@soya-eagle-online.com'
        const fromEmail = 'Project Eagle <onboarding@resend.dev>';

        for (let i = 0; i < campaignList.length; i++) {
            const { user, segment, daysSince, lastStudyText } = campaignList[i];
            const subject = segment === 'INACTIVE_BONUS_ELIGIBLE' 
                ? '【Project Eagle】お帰りなさい！今すぐ1,000ゴールドの復帰ボーナスを獲得しましょう！🎁'
                : '【Project Eagle】5/31締切！「創設メンバー永久VIPプラン」生涯無制限アクセス特別優待のご案内 👑';

            const htmlBody = getTemplate(segment, user.displayName);

            console.log(`\n[${i+1}/${campaignList.length}] Targeting user: ${user.displayName} <${user.email}>`);
            console.log(`   - Segment: ${segment} (Last study: ${lastStudyText}, Days since: ${daysSince === 999 ? 'Never' : daysSince})`);

            if (isDryRun) {
                console.log(`   🔍 [DRY RUN SUCCESS] Email compiled perfectly.`);
                console.log(`      Subject: ${subject}`);
                console.log(`      Body length: ${htmlBody.length} characters`);
                successCount++;
            } else {
                try {
                    // Safe 350ms delay between API requests to gracefully respect Resend's free tier rate limits (10 emails/sec)
                    await sleep(350);

                    const data = await resend.emails.send({
                        from: fromEmail,
                        to: user.email,
                        subject: subject,
                        html: htmlBody
                    });

                    console.log(`   🚀 [LIVE SEND SUCCESS] Email dispatched. Resend ID: ${data.id || 'N/A'}`);
                    successCount++;
                } catch (err) {
                    console.error(`   ❌ [LIVE SEND FAILED] Error dispatching to <${user.email}>:`, err.message);
                    failedCount++;
                }
            }
        }

        console.log("\n===================================================");
        console.log("📊 FINAL CAMPAIGN CAMPAIGN STATUS:");
        console.log(` - Total Candidates: ${campaignList.length}`);
        console.log(` - Success/Dispatched: ${successCount}`);
        console.log(` - Failures/Errors: ${failedCount}`);
        console.log(` - Dry Run Simulated: ${isDryRun ? 'YES' : 'NO'}`);
        console.log("===================================================\n");
        process.exit(0);

    } catch (e) {
        console.error("❌ Critical Error running marketing email campaign:", e);
        process.exit(1);
    }
}

runCampaign();
