const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

// Load environment variables from frontend/.env
if (fs.existsSync('frontend/.env')) {
    const envConfig = dotenv.parse(fs.readFileSync('frontend/.env'));
    for (const k in envConfig) {
        process.env[k] = envConfig[k];
    }
}

const RESEND_API_KEY = process.env.RESEND_API_KEY;
if (!RESEND_API_KEY) {
    console.error('❌ RESEND_API_KEY is not defined in frontend/.env');
    process.exit(1);
}

function getFirebaseAccessToken() {
    try {
        const homeDir = require('os').homedir();
        const configPath = path.join(homeDir, '.config', 'configstore', 'firebase-tools.json');
        if (!fs.existsSync(configPath)) throw new Error('No config');
        const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
        return config.tokens.access_token;
    } catch (err) {
        console.error('❌ Error reading Firebase CLI token:', err.message);
        process.exit(1);
    }
}

async function queryAllUsersREST(accessToken, projectId) {
    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents:runQuery`;
    const queryPayload = {
        structuredQuery: {
            from: [{ collectionId: 'users' }]
        }
    };
    const res = await fetch(url, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(queryPayload)
    });
    return await res.json();
}

async function fetchUserEmailREST(accessToken, projectId, uid) {
    const url = `https://identitytoolkit.googleapis.com/v1/projects/${projectId}/accounts:lookup`;
    const res = await fetch(url, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ localId: [uid] })
    });
    const data = await res.json();
    return data.users && data.users[0] ? data.users[0].email : null;
}

function buildVipSaleHtml(displayName) {
    const name = displayName || 'Eagle Learner';
    return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin: 0; padding: 0; font-family: 'Helvetica Neue', Arial, sans-serif; background: #f0f2f5;">
<div style="max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #1a1a2e, #16213e); border-radius: 24px; padding: 40px 30px; color: #fff;">
    <div style="text-align: center; margin-bottom: 30px;">
      <h1 style="font-size: 28px; margin: 0 0 8px; color: #FFD700;">🦅✨ Soya Project Eagle</h1>
      <p style="color: #aaa; font-size: 14px; margin: 0;">Eagle PRO is Now Live!</p>
    </div>
    <div style="font-size: 15px; line-height: 1.8; color: #ddd; margin: 25px 0;">
      Hey <strong style="color: #fff;">${name}</strong>! 👋<br><br>
      Thank you for always using our AI-powered language platform.<br>
      Today, we have a <strong style="color: #FFD700;">very important and exciting announcement</strong> for you.<br><br>
      We have officially launched <strong>"Eagle PRO"</strong>, our monthly premium subscription plan that unlocks the full potential of our platform!<br><br>
      To celebrate this official launch, we are offering a <strong>massive, limited-time campaign</strong> exclusively for our active learners who have supported us.
    </div>
    <div style="background: rgba(52, 152, 219, 0.1); border-radius: 20px; padding: 25px; margin: 25px 0; border: 2px solid rgba(52, 152, 219, 0.3);">
      <div style="font-size: 18px; font-weight: 900; color: #3498db; margin-bottom: 10px; text-align: center;">
        🚀 Just Added: JLPT N2 Full Mock Exam!
      </div>
      <div style="font-size: 14px; color: #ccc; line-height: 1.8;">
        Great news! We have just released a <strong>Full, 107-question Serious Mock Exam</strong> for JLPT N2. Complete with Vocabulary, Grammar, Reading, and a fully narrated Listening section. Test your skills now and share your score on X (Twitter)! Best of all, this mock exam is currently <strong style="color: #fff;">100% Free</strong> to play!
      </div>
    </div>

    <div style="background: linear-gradient(135deg, rgba(255,215,0,0.1), rgba(255,165,0,0.05)); border-radius: 20px; padding: 25px; margin: 25px 0; border: 2px solid rgba(255,215,0,0.2);">
      <div style="font-size: 18px; font-weight: 900; color: #FFD700; margin-bottom: 15px; text-align: center;">
        👑 Limited-Time 'Lifetime VIP' Summer Sale
      </div>
      <div style="font-size: 14px; color: #ccc; line-height: 1.8;">
        Before we transition to a monthly subscription model, we are offering Lifetime VIP access passes. With a simple one-time payment, you will get permanent, unlimited access to all current and future PRO features forever!
        <br><br>
        <span style="text-decoration: line-through; color: #888;">Regular Price: $299</span><br>
        <strong style="color: #FFD700; font-size: 18px;">🔥 Summer Sale Special: $99.99 (One-time payment)</strong><br>
        <strong style="color: #ff6b6b;">⏳ Deadline: Limited-time Summer Campaign!</strong><br>
        <strong style="color: #ff6b6b;">🚨 Strict Limit: Available for a limited time only! Once the summer sale campaign closes, the one-time purchase option will be gone forever.</strong>
      </div>
    </div>

    <div style="background: rgba(255,255,255,0.05); border-radius: 16px; padding: 20px; margin: 25px 0;">
      <div style="font-size: 16px; font-weight: 900; color: #fff; margin-bottom: 12px;">✨ Lifetime VIP Benefits</div>
      <div style="font-size: 14px; color: #ccc; line-height: 1.8;">
        ✅ <strong style="color: #fff;">No monthly fees</strong> — Pay once, learn forever.
      </div>
    </div>

    <div style="background: rgba(255,100,100,0.1); border-radius: 16px; padding: 20px; border: 1px solid rgba(255,100,100,0.2); margin: 25px 0;">
      <div style="font-size: 14px; color: #fff; font-weight: bold; margin-bottom: 8px;">⚠️ Important Note Regarding Our Unique Ads (CPM)</div>
      <div style="font-size: 13px; color: #ccc; line-height: 1.6;">
        To provide you with high-quality AI learning, Soya Project Eagle incurs massive AI server costs every month. To help cover these costs without charging high subscription fees, we are adopting a proprietary advertising system called <strong>CPM (Cost Per Memory)</strong>, which we plan to fully roll out in the future. Unlike traditional display ads, this unique system is designed to integrate with your learning and memory cycles.<br><br>
        Because of this, <strong>these CPM (Cost Per Memory) ads will continue to be shown on the platform, even for Lifetime VIP members.</strong> This allows us to keep providing and improving our AI learning tools without charging prohibitive subscription fees. We deeply appreciate your understanding and support!
      </div>
    </div>

    <div style="font-size: 14px; line-height: 1.8; color: #ddd; text-align: center; margin: 20px 0;">
      Once this one-time purchase option closes, it will be gone forever. This is your absolute best chance to invest in your language learning journey for life!
    </div>

    <div style="text-align: center; margin: 35px 0 20px;">
      <a href="https://soya-eagle-online.com" style="display: inline-block; padding: 18px 40px; background: linear-gradient(135deg, #FFD700, #FFA500); color: #1a1a2e; text-decoration: none; border-radius: 30px; font-weight: 900; font-size: 16px; box-shadow: 0 8px 25px rgba(255,165,0,0.4);">👉 Claim Your VIP Access for $99.99 Now</a>
      <div style="font-size: 12px; color: #aaa; margin-top: 10px;">(Before they run out!)</div>
    </div>

    <div style="font-size: 13px; color: #999; text-align: center; margin-top: 25px;">
      We are committed to continuously supporting your language learning journey.<br>
      Thank you for flying with Soya Project Eagle!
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

async function main() {
    const isDryRun = process.argv.includes('--send') ? false : true;
    const projectId = 'soya-eagle-online';
    
    // JST date boundary
    const jstOffset = 9 * 60 * 60 * 1000;
    const jstDate = new Date(Date.now() + jstOffset);
    const todayJSTStr = jstDate.toISOString().split('T')[0];
    
    console.log(`📅 Target Date (JST Today): ${todayJSTStr}`);
    console.log(`⚙️  Mode: ${isDryRun ? 'DRY-RUN (Simulating)' : 'SEND (Real emails)'}`);
    
    console.log('🔑 Authenticating to Firestore...');
    const accessToken = getFirebaseAccessToken();
    console.log('✅ Auth successful.');
    
    console.log('🔍 Querying user records...');
    const rawResults = await queryAllUsersREST(accessToken, projectId);
    const docs = rawResults.filter(r => r.document);
    console.log(`📊 Total records found: ${docs.length}`);
    
    const targetsMap = new Map();
    let groupACount = 0;
    let groupBCount = 0;
    let groupCCount = 0;
    
    for (const entry of docs) {
        const doc = entry.document;
        const uid = doc.name.split('/').pop();
        const fields = doc.fields || {};
        
        const isPremium = fields.isPremium ? fields.isPremium.booleanValue : false;
        const isPremiumForever = fields.isPremiumForever ? fields.isPremiumForever.booleanValue : false;
        const displayName = fields.displayName ? fields.displayName.stringValue : 'Eagle Learner';
        const totalStudyDays = fields.totalStudyDays ? parseInt(fields.totalStudyDays.integerValue || '0', 10) : 0;
        const lastActiveDate = fields.lastActiveDate ? fields.lastActiveDate.stringValue : '';
        
        // Skip already premium
        if (isPremium || isPremiumForever) continue;
        
        // Calculate diff
        let diffDays = 999;
        if (lastActiveDate) {
            const lastDate = new Date(`${lastActiveDate}T12:00:00Z`);
            const todayDate = new Date(`${todayJSTStr}T12:00:00Z`);
            diffDays = Math.floor((todayDate - lastDate) / (1000 * 60 * 60 * 24));
        }
        
        // Skip today (we already sent today)
        if (diffDays === 0) continue;
        
        let matchesA = (diffDays > 0 && diffDays <= 3); // Group A: Active last 3 days
        let matchesB = (diffDays > 0 && totalStudyDays >= 5); // Group B: Engaged 5+ days, not active today
        let matchesC = (diffDays > 3 && diffDays <= 7); // Group C: Active 4-7 days
        
        if (matchesA || matchesB || matchesC) {
            if (matchesA) groupACount++;
            if (matchesB) groupBCount++;
            if (matchesC) groupCCount++;
            
            targetsMap.set(uid, {
                uid,
                displayName,
                groupA: matchesA,
                groupB: matchesB,
                groupC: matchesC
            });
        }
    }
    
    console.log(`📊 Targets breakdown (with overlaps):`);
    console.log(`   Group A (Active last 3 days): ${groupACount}`);
    console.log(`   Group B (Engaged >= 5 days): ${groupBCount}`);
    console.log(`   Group C (Active 4-7 days): ${groupCCount}`);
    console.log(`🎯 Total Unique Targets to send: ${targetsMap.size}`);
    
    if (targetsMap.size === 0) {
        console.log('🏁 No targets. Exiting.');
        process.exit(0);
    }
    
    // Resolve email addresses for unique targets
    const finalTargets = [];
    console.log('\n📧 Fetching email addresses from Firebase Auth...');
    
    let resolvedCount = 0;
    for (const [uid, target] of targetsMap.entries()) {
        try {
            const email = await fetchUserEmailREST(accessToken, projectId, uid);
            if (email) {
                finalTargets.push({
                    ...target,
                    email
                });
                resolvedCount++;
                if (resolvedCount % 10 === 0) console.log(`   Resolved ${resolvedCount}/${targetsMap.size} emails...`);
            }
        } catch (e) {
            // Silently skip or log
        }
    }
    
    console.log(`✅ Completed resolving email addresses. Total valid targets: ${finalTargets.length}`);
    
    if (isDryRun) {
        console.log('\n🌟 DRY-RUN Completed successfully!');
        console.log(`👉 Ready to send to ${finalTargets.length} unique learners.`);
        console.log('   To start the real email delivery, run:');
        console.log('   node send_emails_segments.js --send');
        process.exit(0);
    }
    
    console.log('\n🚀 Starting email delivery process via Resend API...');
    let successCount = 0;
    let failCount = 0;
    
    for (const target of finalTargets) {
        try {
            console.log(`✉️  Sending to: ${target.displayName} (${target.email}) [A:${target.groupA}, B:${target.groupB}, C:${target.groupC}]...`);
            await sendWithResend(
                RESEND_API_KEY,
                target.email,
                `🚨 [Final Notice] ⏳ Soya Project Eagle — 'Lifetime VIP' Sale! Last 24 Hours! 👑`,
                buildVipSaleHtml(target.displayName)
            );
            console.log(`   ✅ Sent!`);
            successCount++;
            await new Promise(r => setTimeout(r, 600)); // Sleep 600ms
        } catch (err) {
            console.error(`   ❌ Failed: ${err.message}`);
            failCount++;
        }
    }
    
    console.log(`\n🎉 Process finished. Sent: ${successCount}, Failed: ${failCount}`);
    process.exit(0);
}

main().catch(err => {
    console.error('Fatal Error:', err);
    process.exit(1);
});
