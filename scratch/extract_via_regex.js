const fs = require('fs');

const logPath = '/Users/soyanogamimackbookairm5/.gemini/antigravity/brain/4306a463-db18-4a43-ac9c-08a2e013189d/.system_generated/tasks/task-561.log';
const outputPath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/failed_emails_bcc.txt';

try {
  const content = fs.readFileSync(logPath, 'utf8');
  
  // Find where the JSON starts
  const jsonStart = content.lastIndexOf('{"mode"');
  if (jsonStart === -1) {
    console.error('Could not find JSON output in log.');
    process.exit(1);
  }
  
  const jsonStr = content.substring(jsonStart).trim();
  
  // Let's find sections using string indexes
  const targetsIdx = jsonStr.indexOf('"targets":[');
  const sentIdx = jsonStr.indexOf('"sent":[');
  const failedIdx = jsonStr.indexOf('"failed":[');
  
  if (targetsIdx === -1 || sentIdx === -1 || failedIdx === -1) {
    console.error('Could not find all sections in JSON.');
    process.exit(1);
  }
  
  // Extract substrings for each section
  const targetsStr = jsonStr.substring(targetsIdx, sentIdx);
  const sentStr = jsonStr.substring(sentIdx, failedIdx);
  const failedStr = jsonStr.substring(failedIdx);
  
  // Helper to extract emails using regex
  function extractEmails(str) {
    const emails = [];
    const regex = /"email"\s*:\s*"([^"]+)"/g;
    let match;
    while ((match = regex.exec(str)) !== null) {
      emails.push(match[1].trim());
    }
    return emails;
  }
  
  const targets = extractEmails(targetsStr);
  const sent = extractEmails(sentStr);
  const failed = extractEmails(failedStr);
  
  console.log(`Targets extracted: ${targets.length}`);
  console.log(`Sent extracted: ${sent.length}`);
  console.log(`Failed extracted: ${failed.length}`);
  
  // Let's determine unsent/failed emails.
  // Any email in targets that is not in sent, or any email in failed.
  const sentSet = new Set(sent);
  const failedEmailsSet = new Set(failed);
  
  targets.forEach(email => {
    if (!sentSet.has(email)) {
      failedEmailsSet.add(email);
    }
  });
  
  // Filter out fake or corrupt emails
  const finalEmails = [...failedEmailsSet]
    .map(email => email.trim())
    .filter(email => {
      // Basic check
      if (!email || !email.includes('@')) return false;
      // Skip fake testing domains if any
      if (email.includes('commmmmmm') || email.includes('example.com')) return false;
      return true;
    });
  
  console.log(`Total unique failed/unsent emails calculated: ${finalEmails.length}`);
  
  // Save as comma-separated list
  fs.writeFileSync(outputPath, finalEmails.join(', '), 'utf8');
  console.log(`SUCCESS: Saved ${finalEmails.length} failed/unsent emails to: ${outputPath}`);
  
} catch (err) {
  console.error('Error running regex extraction:', err);
}
