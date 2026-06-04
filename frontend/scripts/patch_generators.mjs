import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FRONTEND_DIR = path.resolve(__dirname, '..');
const SCRIPTS_DIR = path.resolve(FRONTEND_DIR, 'scripts');

console.log('🛠 Starting static generators execution patch...');

const files = fs.readdirSync(SCRIPTS_DIR);
let patchedCount = 0;

for (const file of files) {
    if (file.startsWith('generate_static_') && file.endsWith('.mjs')) {
        const filePath = path.join(SCRIPTS_DIR, file);
        let content = fs.readFileSync(filePath, 'utf8');

        // Check if it defines generateAll but does not invoke it
        const hasGenerateAllDefinition = content.includes('async function generateAll()');
        const hasInvocation = content.includes('generateAll().catch');

        if (hasGenerateAllDefinition && !hasInvocation) {
            console.log(`⚡️ Patching execution trigger for: ${file}`);
            content += `\n\ngenerateAll().catch(err => {\n    console.error(err);\n    process.exit(1);\n});\n`;
            fs.writeFileSync(filePath, content, 'utf8');
            patchedCount++;
        }
    }
}

console.log(`\n🎉 Patch completed! Patched ${patchedCount} static generators successfully.`);
