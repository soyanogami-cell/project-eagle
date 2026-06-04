const fs = require('fs');
const { exec } = require('child_process');

const logPath = '/Users/soyanogamimackbookairm5/.gemini/antigravity/brain/4306a463-db18-4a43-ac9c-08a2e013189d/.system_generated/tasks/task-561.log';
const scriptPath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/scratch/send_mac_mail_individual.applescript';

const SUBJECT = '🌸 Project Eagle v2.6.2 Major Upgrade: Butter-Smooth Kana Trainer & Flawless Typing!';

function buildBody(displayName) {
    const name = displayName || 'Eagle Learner';
    return `Hey ${name}! 👋\n\nWe are thrilled to announce that Version 2.6.2 of Soya Project Eagle is officially live! 🎉\nWe have deeply redesigned our core training canvas and resolved typing bugs to give you a truly premium learning flow.\n\n🌸 Try the New Experience Now: https://soya-eagle-online.web.app\n\n------------------------------------------------------------\n\nSoya Project Eagle のバージョン 2.6.2 が正式にリリースされました！🎉\n今回のアップデートでは、なぞり書きキャンバスの徹底的な改善と、文字入力エンジンのバグ修正を行い、さらに快適で滑らかな学習をお届けします。\n\n🌸 今すぐ新しい学習体験を試す: https://soya-eagle-online.web.app\n\nHappy learning,\nSoya — Founder, Project Eagle`;
}

// Escape string for AppleScript double quotes and newlines
function escapeAppleScriptString(str) {
    return str
        .replace(/\\/g, '\\\\')
        .replace(/"/g, '\\"')
        .replace(/\n/g, '\\n');
}

try {
  console.log('Reading and parsing task log to extract failed targets...');
  const content = fs.readFileSync(logPath, 'utf8');
  const jsonStart = content.lastIndexOf('{"mode"');
  if (jsonStart === -1) {
    console.error('Could not find JSON output in log.');
    process.exit(1);
  }
  
  const jsonStrRaw = content.substring(jsonStart).trim();
  const jsonStr = jsonStrRaw.replace(/\r[\s\S]*?\n/g, "");
  const data = JSON.parse(jsonStr);

  const targets = data.targets || [];
  const sent = data.sent || [];
  const sentSet = new Set(sent.map(s => s.email.trim().toLowerCase()));

  const failedUsers = [];
  const seenEmails = new Set();

  targets.forEach(target => {
    const emailClean = target.email.trim().toLowerCase();
    
    if (!emailClean || !emailClean.includes('@') || emailClean.includes('commmmmmm') || emailClean.includes('example.com')) {
      return;
    }

    if (!sentSet.has(emailClean) && !seenEmails.has(emailClean)) {
      seenEmails.add(emailClean);
      failedUsers.push({
        email: target.email.trim(),
        displayName: target.displayName || 'Eagle Learner'
      });
    }
  });

  console.log(`Failed / unsent users to send individually: ${failedUsers.length}`);

  if (failedUsers.length === 0) {
    console.log('No failed users. Exiting.');
    process.exit(0);
  }

  console.log('Generating bulk AppleScript for individual emails...');
  
  let appleScript = 'tell application "Mail"\n';
  
  failedUsers.forEach((user, index) => {
    const escapedBody = escapeAppleScriptString(buildBody(user.displayName));
    const escapedSubject = escapeAppleScriptString(SUBJECT);
    
    appleScript += `    -- Email ${index + 1}: ${user.email}\n`;
    appleScript += `    set newMsg to make new outgoing message with properties {subject:"${escapedSubject}", content:"${escapedBody}", visible:false}\n`;
    appleScript += `    tell newMsg\n`;
    appleScript += `        make new to recipient at end of to recipients with properties {address:"${user.email}"}\n`;
    appleScript += `    end tell\n`;
    appleScript += `    send newMsg\n\n`;
  });
  
  appleScript += 'end tell\n';

  fs.writeFileSync(scriptPath, appleScript, 'utf8');
  console.log(`SUCCESS: Bulk AppleScript saved to: ${scriptPath}`);
  console.log('\n[INSTRUCTIONS] to start automatic individual background sending via Mac Mail app:');
  console.log(`Run: osascript "${scriptPath}"`);

} catch (err) {
  console.error('Error generating Mac Mail individual sender:', err);
}
