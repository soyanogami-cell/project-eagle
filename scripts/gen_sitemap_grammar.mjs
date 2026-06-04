import fs from 'fs';
import path from 'path';

const slugifyGrammar = (str) => {
    if (!str) return '';
    return str.replace(/〜/g, '').replace(/\//g, '-').replace(/（/g, '').replace(/）/g, '').replace(/\(/g, '').replace(/\)/g, '').trim();
};

const FILES = [
    { file: 'questions_n5_syntax.js', level: 'n5' },
    { file: 'questions_n5_particles.js', level: 'n5' },
    { file: 'questions_n4_syntax.js', level: 'n4' },
    { file: 'questions_n4_particles.js', level: 'n4' },
    { file: 'questions_n3_grammar_v1.js', level: 'n3' },
    { file: 'questions_n3_grammar_v2.js', level: 'n3' }
];

const sitemapPath = path.join(process.cwd(), 'frontend', 'public', 'sitemap.xml');
let sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
let sitemapAdditions = '';
let count = 0;

for (const { file, level } of FILES) {
    const filePath = path.join(process.cwd(), 'frontend', 'src', 'data', file);
    if (!fs.existsSync(filePath)) {
        console.log(`Skipping ${file} (not found)`);
        continue;
    }
    const content = fs.readFileSync(filePath, 'utf8');
    
    // Simple regex to extract baseGrammar values
    const regex = /baseGrammar:\s*["']([^"']+)["']/g;
    let match;
    while ((match = regex.exec(content)) !== null) {
        const bg = match[1];
        const slug = encodeURIComponent(slugifyGrammar(bg));
        const url = `https://soya-eagle-online.com/guide/grammar/${level}/${slug}`;
        
        // Check if url already in sitemap
        if (!sitemapContent.includes(url)) {
            sitemapAdditions += `  <url><loc>${url}</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>\n`;
            count++;
        }
    }
}

if (count > 0) {
    sitemapContent = sitemapContent.replace('</urlset>', sitemapAdditions + '</urlset>');
    fs.writeFileSync(sitemapPath, sitemapContent);
    console.log(`✅ Appended ${count} new Grammar SEO URLs to sitemap.xml!`);
} else {
    console.log(`No new URLs to append (already added or none found).`);
}
