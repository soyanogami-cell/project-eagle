const fs = require('fs');
const path = require('path');

const logPath = '/Users/soyanogamimackbookairm5/.gemini/antigravity/brain/4306a463-db18-4a43-ac9c-08a2e013189d/.system_generated/tasks/task-561.log';
const outputPath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/failed_emails_bcc.txt';

try {
  const content = fs.readFileSync(logPath, 'utf8');
  
  // Find JSON output in curl log
  const jsonStart = content.lastIndexOf('{"mode"');
  if (jsonStart === -1) {
    console.error('Could not find JSON output in log.');
    process.exit(1);
  }
  
  const jsonStrRaw = content.substring(jsonStart).trim();
  // Clean curl progress meter corruptions (lazy match carriage returns ending in a newline)
  const jsonStr = jsonStrRaw.replace(/\r[\s\S]*?\n/g, "");
  const data = JSON.parse(jsonStr);
  
  console.log(`Total matched users: ${data.totalUsersMatched}`);
  console.log(`Sent count in log: ${data.sent ? data.sent.length : 0}`);
  console.log(`Failed count in log: ${data.failed ? data.failed.length : 0}`);
  
  let failedEmails = [];
  
  if (data.failed && data.failed.length > 0) {
    failedEmails = data.failed.map(f => f.email);
  }
  
  // Any target that didn't succeed is treated as failed/unsent
  if (data.targets && data.targets.length > 0) {
    const sentSet = new Set((data.sent || []).map(s => s.email));
    data.targets.forEach(t => {
      if (!sentSet.has(t.email)) {
        failedEmails.push(t.email);
      }
    });
  }
  
  // Unique valid email filtering
  const uniqueFailed = [...new Set(failedEmails)]
    .map(email => email.trim())
    .filter(email => email && email.includes('@') && !email.includes('commmmmmm')); // Skip fake domains/typos
  
  console.log(`Extracted total failed/unsent emails: ${uniqueFailed.length}`);
  
  // Save as comma-separated string
  fs.writeFileSync(outputPath, uniqueFailed.join(', '), 'utf8');
  console.log(`SUCCESS: Saved BCC email targets to: ${outputPath}`);
  
} catch (err) {
  console.error('Error running extraction:', err);
}
