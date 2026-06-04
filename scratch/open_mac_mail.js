const fs = require('fs');
const { exec } = require('child_process');

const emailsPath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/failed_emails_bcc.txt';
const scriptPath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/scratch/compose_mail.applescript';

try {
  const content = fs.readFileSync(emailsPath, 'utf8');
  const emails = content.split(',').map(e => e.trim()).filter(Boolean);
  
  console.log(`Read ${emails.length} email addresses from BCC list...`);
  
  let appleScript = `tell application "Mail"
    activate
    set newMsg to make new outgoing message with properties {subject:"🌸 Project Eagle v2.6.2 Major Upgrade: Butter-Smooth Kana Trainer & Flawless Typing!", content:"Hey! 👋\\n\\nWe are thrilled to announce that Version 2.6.2 of Soya Project Eagle is officially live! 🎉\\nWe have deeply redesigned our core training canvas and resolved typing bugs to give you a truly premium learning flow.\\n\\n🌸 Try the New Experience Now: https://soya-eagle-online.web.app\\n\\n------------------------------------------------------------\\n\\nSoya Project Eagle のバージョン 2.6.2 が正式にリリースされました！🎉\\n今回のアップデートでは、なぞり書きキャンバスの徹底的な改善と、文字入力エンジンのバグ修正を行い、さらに快適で滑らかな学習をお届けします。\\n\\n🌸 今すぐ新しい学習体験を試す: https://soya-eagle-online.web.app\\n\\nHappy learning,\\nSoya — Founder, Project Eagle", visible:true}
    tell newMsg
`;

  emails.forEach(email => {
    appleScript += `        make new bcc recipient at end of bcc recipients with properties {address:"${email}"}\n`;
  });

  appleScript += `    end tell
end tell
`;

  fs.writeFileSync(scriptPath, appleScript, 'utf8');
  console.log(`SUCCESS: AppleScript saved to: ${scriptPath}`);
  
  console.log('Launching macOS Mail.app and injecting draft window...');
  exec(`osascript "${scriptPath}"`, (err, stdout, stderr) => {
    if (err) {
      console.error('Error executing AppleScript via osascript:', err);
      console.error('stderr:', stderr);
    } else {
      console.log('SUCCESS: Compose window has been successfully opened in Mac Mail with all 418 BCC recipients!');
    }
  });

} catch (err) {
  console.error('Error in open_mac_mail:', err);
}
