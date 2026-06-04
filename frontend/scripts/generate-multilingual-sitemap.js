const fs = require('fs');
const path = require('path');

const sitemapPath = path.join(__dirname, '../public/sitemap.xml');

function run() {
  console.log('Starting sitemap.xml multilingual conversion...');

  if (!fs.existsSync(sitemapPath)) {
    console.error('Error: sitemap.xml not found at', sitemapPath);
    process.exit(1);
  }

  const rawXml = fs.readFileSync(sitemapPath, 'utf8');

  // Regex to extract all <url> elements
  const urlRegex = /<url>([\s\S]*?)<\/url>/g;
  const urls = [];
  let match;

  while ((match = urlRegex.exec(rawXml)) !== null) {
    const content = match[1];
    const locMatch = content.match(/<loc>(.*?)<\/loc>/);
    const changefreqMatch = content.match(/<changefreq>(.*?)<\/changefreq>/);
    const priorityMatch = content.match(/<priority>(.*?)<\/priority>/);

    if (locMatch) {
      urls.push({
        raw: match[0],
        loc: locMatch[1].trim(),
        changefreq: changefreqMatch ? changefreqMatch[1].trim() : 'monthly',
        priority: priorityMatch ? priorityMatch[1].trim() : '0.8'
      });
    }
  }

  console.log(`Successfully parsed ${urls.length} URLs from sitemap.xml`);

  // Create a quick lookup set for fast existence checks
  const locSet = new Set(urls.map(u => u.loc));

  // Determine pairs
  let pairedCount = 0;
  const processedUrls = urls.map(urlObj => {
    const loc = urlObj.loc;
    let jaLoc = '';
    let enLoc = '';

    if (loc.endsWith('-en')) {
      enLoc = loc;
      jaLoc = loc.slice(0, -3);
    } else {
      jaLoc = loc;
      enLoc = `${loc}-en`;
    }

    const hasEnPartner = locSet.has(enLoc);
    const hasJaPartner = locSet.has(jaLoc);

    let xhtmlLinks = '';
    if (hasEnPartner && hasJaPartner) {
      pairedCount++;
      xhtmlLinks = `\n    <xhtml:link rel="alternate" hreflang="ja" href="${jaLoc}" />` +
                   `\n    <xhtml:link rel="alternate" hreflang="en" href="${enLoc}" />` +
                   `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${jaLoc}" />`;
    } else {
      // Self fallback if no pair exists (e.g. static pages without translation)
      xhtmlLinks = `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${loc}" />`;
    }

    return `  <url>
    <loc>${urlObj.loc}</loc>${xhtmlLinks}
    <changefreq>${urlObj.changefreq}</changefreq>
    <priority>${urlObj.priority}</priority>
  </url>`;
  });

  // Reconstruct XML with the xhtml namespace
  const header = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">`;
  const footer = `\n</urlset>`;
  const newXml = header + '\n' + processedUrls.join('\n') + footer;

  fs.writeFileSync(sitemapPath, newXml, 'utf8');
  console.log(`Multilingual sitemap conversion complete!`);
  console.log(`Processed ${urls.length} URLs, with ${pairedCount} URLs mapped to active multilingual pairs.`);
}

run();
