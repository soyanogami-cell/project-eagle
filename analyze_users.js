const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

// Load env vars
if (fs.existsSync('frontend/.env')) {
    const envConfig = dotenv.parse(fs.readFileSync('frontend/.env'));
    for (const k in envConfig) {
        process.env[k] = envConfig[k];
    }
}

function getFirebaseAccessToken() {
    try {
        const homeDir = require('os').homedir();
        const configPath = path.join(homeDir, '.config', 'configstore', 'firebase-tools.json');
        if (!fs.existsSync(configPath)) throw new Error('No config');
        const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
        return config.tokens.access_token;
    } catch (err) {
        console.error('Error reading Firebase token:', err.message);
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

async function main() {
    const accessToken = getFirebaseAccessToken();
    const projectId = 'soya-eagle-online';
    
    console.log('🔍 Fetching all users for statistical analysis...');
    const rawResults = await queryAllUsersREST(accessToken, projectId);
    const docs = rawResults.filter(r => r.document);
    
    console.log(`📊 Total Registered Users in Database: ${docs.length}`);
    
    const now = new Date();
    const jstOffset = 9 * 60 * 60 * 1000;
    const todayJSTStr = new Date(Date.now() + jstOffset).toISOString().split('T')[0];
    
    let totalFree = 0;
    let totalPremium = 0;
    
    // Segments
    let activeToday = 0;
    let activeLast3Days = 0;
    let activeLast7Days = 0;
    let highlyEngagedFree = 0; // totalStudyDays >= 5, not active today
    let moderatelyEngagedFree = 0; // totalStudyDays between 2 and 4
    let oneDayTrialFree = 0; // totalStudyDays == 1
    
    const targets = {
        last3Days: [],
        last7Days: [],
        highlyEngaged: [],
        moderatelyEngaged: []
    };
    
    for (const entry of docs) {
        const doc = entry.document;
        const fields = doc.fields || {};
        
        const isPremium = fields.isPremium ? fields.isPremium.booleanValue : false;
        const isPremiumForever = fields.isPremiumForever ? fields.isPremiumForever.booleanValue : false;
        const displayName = fields.displayName ? fields.displayName.stringValue : 'Eagle Learner';
        const totalStudyDays = fields.totalStudyDays ? parseInt(fields.totalStudyDays.integerValue || '0', 10) : 0;
        const lastActiveDate = fields.lastActiveDate ? fields.lastActiveDate.stringValue : '';
        const uid = doc.name.split('/').pop();
        
        if (isPremium || isPremiumForever) {
            totalPremium++;
            continue;
        }
        
        totalFree++;
        
        // Calculate date difference for active status
        let diffDays = 999;
        if (lastActiveDate) {
            const lastDate = new Date(`${lastActiveDate}T12:00:00Z`);
            const todayDate = new Date(`${todayJSTStr}T12:00:00Z`);
            diffDays = Math.floor((todayDate - lastDate) / (1000 * 60 * 60 * 24));
        }
        
        if (diffDays === 0) {
            activeToday++;
        } else if (diffDays > 0 && diffDays <= 3) {
            activeLast3Days++;
            targets.last3Days.push({ uid, displayName, lastActiveDate, totalStudyDays });
        } else if (diffDays > 3 && diffDays <= 7) {
            activeLast7Days++;
            targets.last7Days.push({ uid, displayName, lastActiveDate, totalStudyDays });
        }
        
        if (diffDays > 0) { // Not active today
            if (totalStudyDays >= 5) {
                highlyEngagedFree++;
                targets.highlyEngaged.push({ uid, displayName, lastActiveDate, totalStudyDays });
            } else if (totalStudyDays >= 2 && totalStudyDays <= 4) {
                moderatelyEngagedFree++;
                targets.moderatelyEngaged.push({ uid, displayName, lastActiveDate, totalStudyDays });
            } else if (totalStudyDays === 1) {
                oneDayTrialFree++;
            }
        }
    }
    
    console.log('\n📈 --- USER SEGMENTATION ANALYSIS ---');
    console.log(`👑 Premium/VIP Users: ${totalPremium}`);
    console.log(`🆓 Free Users: ${totalFree}`);
    console.log('\n--- Active Segments (Non-Premium) ---');
    console.log(`🟢 Active Today: ${activeToday}`);
    console.log(`🟡 Active in Last 3 Days (excluding today): ${activeLast3Days}`);
    console.log(`🟠 Active in Last 4-7 Days: ${activeLast7Days}`);
    console.log('\n--- Engagement Segments (Non-Premium & Not Active Today) ---');
    console.log(`🔥 Highly Engaged (Studied >= 5 days): ${highlyEngagedFree}`);
    console.log(`⚡ Moderately Engaged (Studied 2-4 days): ${moderatelyEngagedFree}`);
    console.log(`🌱 Tried 1 Day: ${oneDayTrialFree}`);
    
    console.log('\n💡 --- SEGMENTED RECOMMENDATIONS ---');
    console.log(`1. [RECOMMENDED] Active Last 3 Days: ${targets.last3Days.length} users`);
    console.log('   -> These users are highly active and have used the app within the last 72 hours. They have high momentum.');
    console.log(`2. [RECOMMENDED] Highly Engaged (>= 5 study days): ${targets.highlyEngaged.length} users`);
    console.log('   -> These users have a strong habit established (at least 5 days of study) and are very likely to buy a lifetime deal.');
    console.log(`3. Active Last 7 Days (excluding last 3): ${targets.last7Days.length} users`);
    console.log('   -> Standard interest segment.');
    
    // Save output statistics to a json file
    fs.writeFileSync('user_analysis.json', JSON.stringify({
        totalRegistered: docs.length,
        totalPremium,
        totalFree,
        activeToday,
        activeLast3Days,
        activeLast7Days,
        highlyEngagedFree,
        moderatelyEngagedFree,
        oneDayTrialFree,
        targets
    }, null, 2));
    console.log('\n💾 Saved detailed statistics to user_analysis.json');
}

main().catch(err => console.error(err));
