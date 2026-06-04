const fs = require('fs');
const logPath = '/Users/soyanogamimackbookairm5/.gemini/antigravity/brain/4306a463-db18-4a43-ac9c-08a2e013189d/.system_generated/tasks/task-561.log';

try {
  const content = fs.readFileSync(logPath, 'utf8');
  const jsonStart = content.lastIndexOf('{"mode"');
  if (jsonStart === -1) {
    console.error('No JSON start found');
    process.exit(1);
  }
  const jsonStr = content.substring(jsonStart).trim();
  console.log('Substring length:', jsonStr.length);
  
  // Let's inspect character at index 180188
  const errIndex = 180188;
  const contextRange = 50;
  const start = Math.max(0, errIndex - contextRange);
  const end = Math.min(jsonStr.length, errIndex + contextRange);
  
  console.log('Error context:');
  console.log('====================');
  console.log(jsonStr.substring(start, end));
  console.log('====================');
  
  // Print exact character codes around the error
  for (let i = errIndex - 5; i <= errIndex + 5; i++) {
    if (i >= 0 && i < jsonStr.length) {
      console.log(`Index ${i}: code ${jsonStr.charCodeAt(i)} ('${jsonStr[i]}')`);
    }
  }

} catch (err) {
  console.error(err);
}
