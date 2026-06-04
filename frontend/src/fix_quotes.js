const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, 'data');
const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.js'));

files.forEach(file => {
  const filePath = path.join(dataDir, file);
  let content = fs.readFileSync(filePath, 'utf-8');
  
  // Replace `\']` with `\'` when inside a word (like `president\']s` -> `president\'s`)
  // Wait, no. The `]` was inserted incorrectly at the end of the first quote.
  // The line originally looked like: english: "Something's wrong."
  // Someone tried to wrap it in an array: english: ['Something's wrong.']
  // And doing so caused: english: ['Something\']s wrong.',
  // So replacing `\']s` with `\'s` and ensuring the end has `']` 
  
  // Let's do a smarter approach:
  // Match `english: ['...` until the end of the line, and clean up the brackets if there are stray `]`.
  
  let modified = false;
  
  // Let's just fix the known instances in n1.js since it's breaking the build.
  let lines = content.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes("english: ['") && lines[i].includes("\\']")) {
      // it looks like: english: ['There is no way anyone would believe such a silly rumor.'],
      // or english: ['If it is the president\']s decision, ...',
      
      // We know there's a stray `]` right after `\\'` 
      // Replace `\\']` with `\\'`
      let originalLine = lines[i];
      let newLine = lines[i].replace(/\\'\]/g, "\\'");
      
      // But now we removed the closing `]`. We need to add it before the last comma if it was an array.
      // E.g. english: ['If it is the president\'s decision, we have no choice but to follow it.', answers:
      // Wait, look at line 404:
      // english: ['If it is the president\']s decision, we have no choice but to follow it.', answers:
      // New line becomes: english: ['If it is the president\'s decision, we have no choice but to follow it.', answers:
      // BUT `english:` array is now missing its closing `]`.
      
      // Let's find where the english array's string ends. It ends at the next `', ` or `',}`
      newLine = newLine.replace(/',\s*answers:/g, "'], answers:");
      newLine = newLine.replace(/',\s*explanation:/g, "'], explanation:");
      
      // What if it ends at the end of the array inside english? Like `english: ['...'],`
      // Well if the initial array had `\']`, the real end of the string has just `',`
      
      if (newLine !== originalLine) {
        // Also check if we need to add `]` at the end of the string.
        // E.g., `english: ['...']`
        // We can just use regex on the whole file instead.
      }
    }
  }
});
