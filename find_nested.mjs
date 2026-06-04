import fs from 'fs';
import path from 'path';

const dataDir = './frontend/src/data';
const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.js') || f.endsWith('.json'));

let foundNested = 0;

for (const file of files) {
  const code = fs.readFileSync(path.join(dataDir, file), 'utf8');
  // Simple regex to find arrays inside arrays: [ [
  if (code.match(/\[\s*\[/)) {
    console.log(`Found potential nested array in: ${file}`);
    foundNested++;
  }
}

console.log(`Total files with potential nested arrays: ${foundNested}`);
