const Jimp = require('jimp');
const fs = require('fs');
const path = require('path');

const ARTIFACT_DIR = '/Users/soyanogami/.gemini/antigravity/brain/38726fe7-ee9a-4b59-a6b5-64748d3f62ae/';

async function scanImages() {
    const files = fs.readdirSync(ARTIFACT_DIR).filter(f => f.endsWith('.png') || f.endsWith('.jpg'));
    
    // Sort by modification time to find the newest
    files.sort((a, b) => fs.statSync(path.join(ARTIFACT_DIR, b)).mtime.getTime() - fs.statSync(path.join(ARTIFACT_DIR, a)).mtime.getTime());

    for (const file of files.slice(0, 5)) { // Check top 5 newest
        const img = await Jimp.read(path.join(ARTIFACT_DIR, file));
        console.log(`Image: ${file} | Width: ${img.getWidth()}px | Height: ${img.getHeight()}px`);
    }
}

scanImages().catch(console.error);
