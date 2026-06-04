const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

// Load environment variables from frontend/.env
if (fs.existsSync('frontend/.env')) {
    const envConfig = dotenv.parse(fs.readFileSync('frontend/.env'));
    for (const k in envConfig) {
        process.env[k] = envConfig[k];
    }
    console.log('✅ Loaded environment variables from frontend/.env');
} else {
    console.error('❌ frontend/.env file not found.');
    process.exit(1);
}

const RESEND_API_KEY = process.env.RESEND_API_KEY;
if (!RESEND_API_KEY) {
    console.error('❌ RESEND_API_KEY is not defined in frontend/.env');
    process.exit(1);
}

// ── Bypassing Admin SDK: Extract active credentials from Firebase CLI config ──
function getFirebaseAccessToken() {
    try {
        const homeDir = require('os').homedir();
        const configPath = path.join(homeDir, '.config', 'configstore', 'firebase-tools.json');
        
        if (!fs.existsSync(configPath)) {
            throw new Error(`Config file not found at: ${configPath}`);
        }
        
        const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
        const user = config.user;
        const tokens = config.tokens;
        
        if (!tokens || !tokens.refresh_token) {
            throw new Error('No active refresh token found in firebase-tools.json. Please run: npx firebase-tools login');
        }
        
        console.log(`👤 Identified Firebase User: ${user ? user.email : 'Unknown'}`);
        return {
            accessToken: tokens.access_token,
            email: user ? user.email : ''
        };
    } catch (err) {
        console.error('❌ Error reading Firebase CLI token:', err.message);
        console.error('👉 Please make sure you are logged in. Run: npx firebase-tools login');
        process.exit(1);
    }
}

// Fetch users matching query via Firestore REST API
async function queryFirestoreREST(accessToken, projectId, todayJST) {
    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents:runQuery`;
    
    // Structured Query: lastActiveDate == todayJST
    const queryPayload = {
        structuredQuery: {
            from: [{ collectionId: 'users' }],
            where: {
                fieldFilter: {
                    field: { fieldPath: 'lastActiveDate' },
                    op: 'EQUAL',
                    value: { stringValue: todayJST }
                }
            }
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
    
    const data = await res.json();
    if (!res.ok) {
        throw new Error(`Firestore query failed: ${JSON.stringify(data)}`);
    }
    return data;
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

// Fetch user email using Firebase Auth REST API (since Auth is not readable directly via Firestore REST)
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
    if (!res.ok) {
        throw new Error(JSON.stringify(data));
    }
    return data.users && data.users[0] ? data.users[0].email : null;
}

async function main() {
    const isDryRun = process.argv.includes('--send') ? false : true;
    
    // Calculate today's date in JST
    const jstOffset = 9 * 60 * 60 * 1000;
    const jstDate = new Date(Date.now() + jstOffset);
    const todayJST = jstDate.toISOString().split('T')[0];
    
    console.log(`📅 Target Date (JST Today): ${todayJST}`);
    console.log(`⚙️  Mode: ${isDryRun ? 'DRY-RUN (Simulating)' : 'SEND (Real emails)'}`);
    
    const projectId = 'soya-eagle-online';
    
    console.log('🔑 Extracting Firebase credentials...');
    const credentials = getFirebaseAccessToken();
    const accessToken = credentials.accessToken;
    console.log('✅ Access Token loaded successfully.');
    
    console.log('🔍 Querying active users in Firestore via REST...');
    const rawResults = await queryFirestoreREST(accessToken, projectId, todayJST);
    
    const matchedDocs = rawResults.filter(r => r.document);
    console.log(`📊 Matched users: ${matchedDocs.length}`);
    
    const targets = [];
    const skippedPremium = [];
    const skippedNoEmail = [];
    
    for (const entry of matchedDocs) {
        const doc = entry.document;
        const uid = doc.name.split('/').pop();
        const fields = doc.fields || {};
        
        const isPremium = fields.isPremium ? fields.isPremium.booleanValue : false;
        const isPremiumForever = fields.isPremiumForever ? fields.isPremiumForever.booleanValue : false;
        const displayName = fields.displayName ? fields.displayName.stringValue : 'Eagle Learner';
        
        // Skip already premium users
        if (isPremium === true || isPremiumForever === true) {
            skippedPremium.push({ uid, name: displayName });
            continue;
        }
        
        try {
            const email = await fetchUserEmailREST(accessToken, projectId, uid);
            
            if (!email) {
                skippedNoEmail.push({ uid, name: displayName });
                continue;
            }
            
            targets.push({
                uid,
                email,
                displayName
            });
        } catch (err) {
            skippedNoEmail.push({ uid, name: displayName, error: err.message });
        }
    }
    
    console.log(`👑 Skipped PRO/VIP Users: ${skippedPremium.length}`);
    console.log(`⚠️  Skipped Missing Email Users: ${skippedNoEmail.length}`);
    console.log(`🎯 Email Targets: ${targets.length}`);
    console.log('Targets:', targets.map(t => `${t.displayName} (${t.email})`));
    
    if (targets.length === 0) {
        console.log('🏁 No targets matching criteria. Exiting.');
        process.exit(0);
    }
    
    if (isDryRun) {
        console.log('\n🌟 Simulating complete! To send actual emails, append the "--send" argument:');
        console.log('   node send_emails_local.js --send');
        process.exit(0);
    }
    
    console.log('\n🚀 Starting email delivery via Resend API...');
    for (const target of targets) {
        try {
            console.log(`✉️  Sending email to: ${target.displayName} (${target.email})...`);
            await sendWithResend(
                RESEND_API_KEY,
                target.email,
                `🚨 [Final Notice] ⏳ Soya Project Eagle — 'Lifetime VIP' Sale! Last 24 Hours! 👑`,
                buildVipSaleHtml(target.displayName)
            );
            console.log(`   ✅ Sent successfully!`);
            // Add spacing between requests to be gentle on API limits
            await new Promise(r => setTimeout(r, 600));
        } catch (err) {
            console.error(`   ❌ Failed to send to ${target.email}:`, err.message);
        }
    }
    console.log('\n🎉 Finished email delivery process.');
    process.exit(0);
}

main().catch(err => {
    console.error('Fatal Error:', err);
    process.exit(1);
});
