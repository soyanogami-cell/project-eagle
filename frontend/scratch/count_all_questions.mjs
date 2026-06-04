import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '../src/data');

const files = fs.readdirSync(DATA_DIR);
console.log('Analyzing potential quiz question data sources inside src/data...\n');

let grandTotal = 0;

for (const file of files) {
  if (file.startsWith('questions_') && file.endsWith('.js')) {
    const filePath = path.join(DATA_DIR, file);
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      
      // Match typical exports: export const name = [ ... ]
      const exportMatches = content.match(/export\s+const\s+(\w+)\s*=\s*\[/g);
      if (exportMatches) {
        // Count how many objects are defined in the array roughly by counting ID patterns or object patterns
        // Or we can dynamically import the file and count it!
        // To be extremely precise, let's dynamically import it.
        const fileUri = `file://${filePath}`;
        const module = await import(fileUri);
        
        let fileCount = 0;
        for (const key of Object.keys(module)) {
          const exportData = module[key];
          if (Array.isArray(exportData)) {
            const validItems = exportData.filter(item => item && item.id);
            fileCount += validItems.length;
          }
        }
        
        if (fileCount > 0) {
          console.log(` - ${file}: found ${fileCount} valid quiz questions`);
          grandTotal += fileCount;
        }
      }
    } catch (e) {
      // Some files might fail import due to syntax or other imports, let's catch silently
    }
  }
}

console.log(`\nGrand Total Potential Quiz Questions: ${grandTotal}`);
console.log(`Total Pages (Japanese + English): ${grandTotal * 2} pages`);
console.log(`Projected Total SEO URLs: ${grandTotal * 2} URLs`);
