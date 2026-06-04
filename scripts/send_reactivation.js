/**
 * Project Eagle — Reactivation Email Campaign
 * Sends personalized emails to dormant users via Resend API.
 * 
 * Usage: RESEND_API_KEY=re_xxx node scripts/send_reactivation.js
 * 
 * Safety: 
 *   - DRY RUN by default (prints emails without sending)
 *   - Pass --send flag to actually send
 *   - 1-second delay between emails to respect rate limits
 */

const fs = require('fs');
const path = require('path');
const { Resend } = require('resend');

// ── Config ──────────────────────────────────────────────
const API_KEY = process.env.RESEND_API_KEY;
const DRY_RUN = !process.argv.includes('--send');
const FROM = 'Project Eagle <onboarding@resend.dev>';
const APP_URL = 'https://soya-eagle-online.com';

if (!API_KEY) {
    console.error('❌ Missing RESEND_API_KEY. Usage: RESEND_API_KEY=re_xxx node scripts/send_reactivation.js [--send]');
    process.exit(1);
}

const resend = new Resend(API_KEY);

// ── Load & segment users ────────────────────────────────
const dataPath = path.join(__dirname, '..', 'users_export.json');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

const now = Date.now();
const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;
const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;

const lightDormant = []; // 7-30 days
const heavyDormant = []; // 30+ days

data.users.forEach(user => {
    if (!user.email || !user.lastSignedInAt) return;
    const diff = now - parseInt(user.lastSignedInAt, 10);
    if (diff > THIRTY_DAYS) {
        heavyDormant.push(user.email);
    } else if (diff > SEVEN_DAYS) {
        lightDormant.push(user.email);
    }
});

console.log(`📊 Segmentation Results:`);
console.log(`   Light dormant (7-30 days): ${lightDormant.length}`);
console.log(`   Heavy dormant (30+ days):  ${heavyDormant.length}`);
console.log(`   Total to send:             ${lightDormant.length + heavyDormant.length}`);
console.log(`   Mode: ${DRY_RUN ? '🧪 DRY RUN (add --send to actually send)' : '🚀 LIVE SEND'}`);
console.log('');

// ── Email templates ─────────────────────────────────────

function lightDormantEmail(to) {
    return {
        from: FROM,
        to,
        subject: 'New on Eagle: Typing Mode, Daily Roulette & more 🦅',
        html: `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 560px; margin: 0 auto; color: #333;">
    <h2 style="color: #1a1a2e;">Hey! 👋</h2>
    <p>Quick update — we've shipped some big features since you last logged in:</p>
    <ul style="line-height: 2;">
        <li>⌨️ <strong>Eagle Typer</strong> — test your vocabulary typing speed & get ranked</li>
        <li>🎰 <strong>Daily Login Roulette</strong> — spin for free coins every day</li>
        <li>📈 <strong>Study Heatmap</strong> — visualize your 90-day activity</li>
        <li>🏅 <strong>Achievement Wall</strong> — unlock 15 badges</li>
    </ul>
    <p>Your learning data is still saved. Pick up right where you left off:</p>
    <p style="text-align: center; margin: 30px 0;">
        <a href="${APP_URL}" style="background: linear-gradient(135deg, #667eea, #764ba2); color: #fff; padding: 16px 40px; border-radius: 30px; text-decoration: none; font-weight: 900; font-size: 16px; display: inline-block;">
            Resume Learning →
        </a>
    </p>
    <p style="color: #666;">— Soya, Creator of Project Eagle 🦅</p>
    <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
    <p style="font-size: 11px; color: #999; text-align: center;">
        You're receiving this because you signed up for Project Eagle.<br>
        If you no longer wish to receive emails, simply ignore this message.
    </p>
</div>`
    };
}

function heavyDormantEmail(to) {
    return {
        from: FROM,
        to,
        subject: '🎁 We miss you — here\'s 1,000 free coins',
        html: `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 560px; margin: 0 auto; color: #333;">
    <h2 style="color: #1a1a2e;">Hi there! 🎁</h2>
    <p>It's Soya from <strong>Project Eagle</strong>. It's been a while!</p>
    <p>A lot has changed since your last visit — we now have a <strong>typing game</strong>, <strong>daily challenges</strong>, <strong>achievement badges</strong>, and a whole new shop with themes and accessories.</p>
    <p style="background: linear-gradient(135deg, #fff3cd, #ffeaa7); border: 2px solid #f39c12; border-radius: 16px; padding: 20px; text-align: center; font-size: 18px; font-weight: 900; color: #1a1a2e;">
        🪙 Log in this week and get <span style="color: #e67e22; font-size: 24px;">1,000 FREE coins</span>!
    </p>
    <p style="text-align: center; margin: 30px 0;">
        <a href="${APP_URL}" style="background: linear-gradient(135deg, #f39c12, #e67e22); color: #fff; padding: 16px 40px; border-radius: 30px; text-decoration: none; font-weight: 900; font-size: 16px; display: inline-block;">
            Claim Your 1,000 Coins →
        </a>
    </p>
    <p style="color: #666;">— Soya, Creator of Project Eagle 🦅</p>
    <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
    <p style="font-size: 11px; color: #999; text-align: center;">
        You're receiving this because you signed up for Project Eagle.<br>
        If you no longer wish to receive emails, simply ignore this message.
    </p>
</div>`
    };
}

// ── Send ────────────────────────────────────────────────
async function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function sendAll() {
    let sent = 0;
    let errors = 0;

    // Light dormant
    console.log(`\n📨 Sending to ${lightDormant.length} light-dormant users...`);
    for (const email of lightDormant) {
        const msg = lightDormantEmail(email);
        if (DRY_RUN) {
            console.log(`  [DRY] → ${email} | Subject: ${msg.subject}`);
        } else {
            try {
                await resend.emails.send(msg);
                sent++;
                console.log(`  ✅ ${sent}. ${email}`);
            } catch (e) {
                errors++;
                console.error(`  ❌ ${email}: ${e.message}`);
            }
            await sleep(1000); // 1-sec delay between sends
        }
    }

    // Heavy dormant
    console.log(`\n📨 Sending to ${heavyDormant.length} heavy-dormant users...`);
    for (const email of heavyDormant) {
        const msg = heavyDormantEmail(email);
        if (DRY_RUN) {
            console.log(`  [DRY] → ${email} | Subject: ${msg.subject}`);
        } else {
            try {
                await resend.emails.send(msg);
                sent++;
                console.log(`  ✅ ${sent}. ${email}`);
            } catch (e) {
                errors++;
                console.error(`  ❌ ${email}: ${e.message}`);
            }
            await sleep(1000);
        }
    }

    console.log(`\n${'═'.repeat(50)}`);
    if (DRY_RUN) {
        console.log(`🧪 DRY RUN complete. ${lightDormant.length + heavyDormant.length} emails would be sent.`);
        console.log(`   Run with --send flag to actually send.`);
    } else {
        console.log(`✅ Campaign complete! Sent: ${sent}, Errors: ${errors}`);
    }
}

sendAll();
