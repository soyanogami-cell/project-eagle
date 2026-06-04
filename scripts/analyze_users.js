const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '..', 'users_export.json');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

const now = Date.now();
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

let active7 = 0;
let dormant7 = 0;
let dormant30 = 0;
let neverLoggedIn = 0;

const dormantEmails = [];

data.users.forEach(user => {
    if (!user.lastSignedInAt) {
        neverLoggedIn++;
        return;
    }
    
    // lastSignedInAt is usually a string of milliseconds
    const lastLogin = parseInt(user.lastSignedInAt, 10);
    const diff = now - lastLogin;

    if (diff <= SEVEN_DAYS_MS) {
        active7++;
    } else {
        dormant7++;
        if (user.email) dormantEmails.push(user.email);
        if (diff > THIRTY_DAYS_MS) {
            dormant30++;
        }
    }
});

console.log('📊 Firebase User Analysis');
console.log('=========================');
console.log(`Total Registered Users: ${data.users.length}`);
console.log(`🔥 Active (Last 7 Days): ${active7}`);
console.log(`💤 Dormant (> 7 Days): ${dormant7}`);
console.log(`   (of which > 30 Days): ${dormant30}`);
console.log(`👻 Never Logged In: ${neverLoggedIn}`);
console.log('=========================');

if (dormantEmails.length > 0) {
    const csvPath = path.join(__dirname, '..', 'dormant_emails_list.csv');
    fs.writeFileSync(csvPath, dormantEmails.join('\n'));
    console.log(`\n✅ Saved ${dormantEmails.length} dormant emails to dormant_emails_list.csv`);
    console.log(`Example emails: ${dormantEmails.slice(0, 3).join(', ')} ...`);
}
