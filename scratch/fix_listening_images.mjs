import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const targetFile = path.join(__dirname, '..', 'frontend', 'src/data/courses/eiken_4/mock1_listening.js');

let content = fs.readFileSync(targetFile, 'utf8');

// Regex replace for each ID eiken4_mock1_l_01 to eiken4_mock1_l_25
for (let i = 1; i <= 25; i++) {
    const idStr = `eiken4_mock1_l_${String(i).padStart(2, '0')}`;
    // Find the object with that ID and replace its image field
    const regex = new RegExp(`("id"\\s*:\\s*"${idStr}"[^}]+?"image"\\s*:\\s*")[^"]+?(")`);
    content = content.replace(regex, `$1/assets/images/eiken4_mock1/${idStr}.png$2`);
}

fs.writeFileSync(targetFile, content, 'utf8');
console.log("🎉 Successfully updated all eiken4 Part 1 question images to eiken4_mock1_l_01.png ~ 25.png!");
