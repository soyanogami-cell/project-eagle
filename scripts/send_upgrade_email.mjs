/**
 * 課金お願いメール送信スクリプト
 * 
 * 対象: 累計ログイン日数 >= 2日 かつ isPremium !== true のユーザー
 * 
 * 使い方:
 *   1. まず --dry-run で対象者を確認:
 *      node scripts/send_upgrade_email.mjs --dry-run
 *   2. 実際に送信:
 *      node scripts/send_upgrade_email.mjs --send
 */

import { initializeApp, cert, applicationDefault } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { createTransport } from 'nodemailer';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Firebase Admin 初期化
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
initializeApp({
    credential: applicationDefault(),
    projectId: 'soya-eagle-online'
});

const db = getFirestore();
const auth = getAuth();

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// メール設定 (Gmail App Password)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ⚠️ 実際に送信する場合は、Gmailのアプリパスワードを設定してください
// https://myaccount.google.com/apppasswords
const GMAIL_USER = 'YOUR_GMAIL@gmail.com';  // ← あなたのGmailアドレス
const GMAIL_APP_PASSWORD = 'YOUR_APP_PASSWORD';  // ← Gmailアプリパスワード

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// メールテンプレート
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function buildEmailHtml(displayName, totalDays, streakDays) {
    const name = displayName || 'Eagle Learner';
    return `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  body { margin: 0; padding: 0; font-family: 'Helvetica Neue', Arial, sans-serif; background: #f0f2f5; }
  .container { max-width: 600px; margin: 0 auto; padding: 20px; }
  .card { background: #1a1a2e; border-radius: 24px; padding: 40px 30px; color: #fff; }
  .header { text-align: center; margin-bottom: 30px; }
  .header h1 { font-size: 28px; margin: 0 0 8px; }
  .header p { color: #aaa; font-size: 14px; margin: 0; }
  .stats { display: flex; justify-content: center; gap: 20px; margin: 25px 0; }
  .stat { background: rgba(255,255,255,0.08); border-radius: 16px; padding: 15px 20px; text-align: center; flex: 1; }
  .stat .num { font-size: 2em; font-weight: 900; color: #FFD700; }
  .stat .label { font-size: 12px; color: #aaa; margin-top: 4px; }
  .message { font-size: 15px; line-height: 1.8; color: #ddd; margin: 25px 0; }
  .message strong { color: #fff; }
  .cta { text-align: center; margin: 30px 0; }
  .cta a { 
    display: inline-block; padding: 16px 40px; 
    background: linear-gradient(135deg, #FFD700, #FFA500); 
    color: #1a1a2e; text-decoration: none; border-radius: 30px; 
    font-weight: 900; font-size: 16px;
    box-shadow: 0 8px 20px rgba(255,165,0,0.3);
  }
  .features { margin: 25px 0; }
  .feature { display: flex; align-items: center; gap: 12px; padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.06); }
  .feature .emoji { font-size: 24px; }
  .feature .text { font-size: 14px; color: #ccc; }
  .footer { text-align: center; margin-top: 30px; font-size: 12px; color: #666; }
  .footer a { color: #888; }
</style>
</head>
<body>
<div class="container">
  <div class="card">
    <div class="header">
      <h1>🦅 Soya Project Eagle</h1>
      <p>あなたの学習を応援しています</p>
    </div>

    <div class="message">
      <strong>${name}</strong> さん、こんにちは！<br><br>
      いつも Soya Project Eagle をご利用いただきありがとうございます。<br>
      累計 <strong>${totalDays}日間</strong> の学習、本当に素晴らしいです！🎉
    </div>

    <div class="stats">
      <div class="stat">
        <div class="num">🔥 ${totalDays}</div>
        <div class="label">累計学習日数</div>
      </div>
      <div class="stat">
        <div class="num">👑 ${streakDays}</div>
        <div class="label">連続ストリーク</div>
      </div>
    </div>

    <div class="message">
      そんなあなたに、<strong>Eagle PRO</strong> をご紹介させてください。<br><br>
      PRO版にアップグレードすると、<strong>すべての広告が非表示</strong>になり、<br>
      学習だけに集中できる環境が手に入ります。
    </div>

    <div class="features">
      <div class="feature">
        <span class="emoji">🚫</span>
        <span class="text"><strong>広告完全非表示</strong> — 学習に100%集中</span>
      </div>
      <div class="feature">
        <span class="emoji">⚡</span>
        <span class="text"><strong>高速学習</strong> — 広告待ち時間ゼロ</span>
      </div>
      <div class="feature">
        <span class="emoji">🦅</span>
        <span class="text"><strong>開発者を応援</strong> — 新機能の開発を支援</span>
      </div>
    </div>

    <div class="cta">
      <a href="https://soya-eagle-online.com/app/dashboard">✨ Eagle PRO を見てみる</a>
    </div>

    <div class="message" style="font-size: 13px; color: #999; text-align: center;">
      月額 $4.99 / 年額 $49.99 (17%お得) / 永久VIP $299<br>
      いつでもキャンセル可能です。
    </div>
  </div>

  <div class="footer">
    <p>Soya Project Eagle — Language Learning Platform</p>
    <p>このメールは Soya Project Eagle に登録されたアカウントに送信されています。</p>
    <p><a href="https://soya-eagle-online.com">soya-eagle-online.com</a></p>
  </div>
</div>
</body>
</html>`;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// メイン処理
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
async function main() {
    const isDryRun = process.argv.includes('--dry-run');
    const isSend = process.argv.includes('--send');

    if (!isDryRun && !isSend) {
        console.log('使い方:');
        console.log('  node scripts/send_upgrade_email.mjs --dry-run   # 対象者の確認');
        console.log('  node scripts/send_upgrade_email.mjs --send      # 実際に送信');
        process.exit(0);
    }

    console.log(`\n🦅 Eagle PRO アップグレードメール送信ツール`);
    console.log(`   モード: ${isDryRun ? '🔍 DRY RUN (確認のみ)' : '📧 SEND (実際に送信)'}\n`);

    // 1. Firestoreから対象ユーザーを取得
    console.log('📊 Firestoreからユーザーデータを取得中...');
    const usersSnap = await db.collection('users')
        .where('totalStudyDays', '>=', 2)
        .get();

    console.log(`   → 累計2日以上のユーザー: ${usersSnap.size}人\n`);

    // 2. isPremiumでないユーザーをフィルタ & Firebase Authからメールアドレス取得
    const targets = [];

    for (const docSnap of usersSnap.docs) {
        const data = docSnap.data();
        
        // Premium ユーザーはスキップ
        if (data.isPremium === true) {
            console.log(`   ⏭️  SKIP (PRO済み): ${data.displayName || docSnap.id}`);
            continue;
        }

        // Firebase Auth からメールアドレスを取得
        try {
            const userRecord = await auth.getUser(docSnap.id);
            const email = userRecord.email;

            if (!email) {
                console.log(`   ⏭️  SKIP (メールなし): ${data.displayName || docSnap.id}`);
                continue;
            }

            targets.push({
                uid: docSnap.id,
                email: email,
                displayName: data.displayName || userRecord.displayName || 'Eagle Learner',
                totalStudyDays: data.totalStudyDays || 0,
                currentStudyStreak: data.currentStudyStreak || 0,
                totalXp: data.totalXp || 0,
            });
        } catch (err) {
            console.log(`   ⚠️  AUTH ERROR (${docSnap.id}): ${err.message}`);
        }
    }

    console.log(`\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    console.log(`📧 送信対象: ${targets.length}人`);
    console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);

    targets.forEach((t, i) => {
        console.log(`  ${i + 1}. ${t.displayName} (${t.email})`);
        console.log(`     累計: ${t.totalStudyDays}日 | ストリーク: ${t.currentStudyStreak}日 | XP: ${t.totalXp}`);
    });

    if (isDryRun) {
        console.log(`\n✅ DRY RUN 完了。実際に送信するには --send を使ってください。`);
        process.exit(0);
    }

    // 3. 実際にメール送信
    if (GMAIL_USER === 'YOUR_GMAIL@gmail.com') {
        console.log('\n❌ エラー: GMAIL_USER と GMAIL_APP_PASSWORD を設定してください。');
        console.log('   スクリプト上部の定数を編集してから再実行してください。');
        process.exit(1);
    }

    const transporter = createTransport({
        service: 'gmail',
        auth: {
            user: GMAIL_USER,
            pass: GMAIL_APP_PASSWORD,
        },
    });

    let sentCount = 0;
    let failCount = 0;

    for (const target of targets) {
        try {
            await transporter.sendMail({
                from: `"🦅 Soya Project Eagle" <${GMAIL_USER}>`,
                to: target.email,
                subject: `${target.displayName}さん、Eagle PRO で学習を加速しませんか？ 🦅✨`,
                html: buildEmailHtml(target.displayName, target.totalStudyDays, target.currentStudyStreak),
            });

            sentCount++;
            console.log(`  ✅ 送信完了: ${target.email}`);

            // レート制限対策: 1通ごとに1秒待機
            await new Promise(r => setTimeout(r, 1000));
        } catch (err) {
            failCount++;
            console.log(`  ❌ 送信失敗: ${target.email} — ${err.message}`);
        }
    }

    console.log(`\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    console.log(`📊 結果: 成功 ${sentCount}通 / 失敗 ${failCount}通`);
    console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);
}

main().catch(err => {
    console.error('❌ Fatal error:', err);
    process.exit(1);
});
