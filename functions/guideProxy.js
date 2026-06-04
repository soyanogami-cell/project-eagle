const { onRequest } = require("firebase-functions/v2/https");
const admin = require('firebase-admin');

exports.guideProxy = onRequest({ invoker: "public" }, async (req, res) => {
    try {
        // 1. Decode URL path to handle raw Japanese characters
        // 2. Normalize to NFD because macOS local file system reads and uploads in NFD form
        let relativePath = decodeURIComponent(req.path).normalize('NFD');

        // Remove leading slash if present
        if (relativePath.startsWith('/')) {
            relativePath = relativePath.slice(1);
        }
        
        let gcsPath = relativePath;
        // Map empty path or directory slash to index.html
        if (!gcsPath || gcsPath === 'guide' || gcsPath === 'guide/') {
            gcsPath = 'guide/index.html';
        } else if (gcsPath.endsWith('/')) {
            gcsPath += 'index.html';
        } else {
            // Check if there is a file extension
            const parts = gcsPath.split('/');
            const lastPart = parts[parts.length - 1];
            if (!lastPart.includes('.')) {
                // Clean SEO URLs: Check if appending '.html' exists in GCS first
                const cleanHtmlPath = gcsPath + '.html';
                const bucket = admin.storage().bucket();
                const [htmlExists] = await bucket.file(cleanHtmlPath).exists();
                if (htmlExists) {
                    gcsPath = cleanHtmlPath;
                } else {
                    gcsPath += '/index.html';
                }
            }
        }

        const bucket = admin.storage().bucket();
        const file = bucket.file(gcsPath);

        const [exists] = await file.exists();
        if (!exists) {
            console.warn(`[guideProxy] File not found in GCS: ${gcsPath}. Falling back to React SPA index.html...`);
            try {
                const response = await fetch('https://soya-eagle-online.com/index.html');
                if (response.ok) {
                    const html = await response.text();
                    res.setHeader('Content-Type', 'text/html; charset=utf-8');
                    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate'); // Do not cache fallback index.html
                    return res.send(html);
                }
            } catch (fetchErr) {
                console.error('[guideProxy] Error fetching index.html fallback:', fetchErr);
            }
            return res.status(404).send('Not Found');
        }

        const [metadata] = await file.getMetadata();
        
        // Match standard MIME types correctly
        let contentType = metadata.contentType || 'text/html';
        if (gcsPath.endsWith('.html')) {
            contentType = 'text/html; charset=utf-8';
        } else if (gcsPath.endsWith('.css')) {
            contentType = 'text/css';
        } else if (gcsPath.endsWith('.js')) {
            contentType = 'application/javascript';
        } else if (gcsPath.endsWith('.json')) {
            contentType = 'application/json';
        } else if (gcsPath.endsWith('.png')) {
            contentType = 'image/png';
        } else if (gcsPath.endsWith('.jpg') || gcsPath.endsWith('.jpeg')) {
            contentType = 'image/jpeg';
        } else if (gcsPath.endsWith('.svg')) {
            contentType = 'image/svg+xml';
        }

        res.setHeader('Content-Type', contentType);
        res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800'); // 1 day client cache, 7 days CDN cache

        if (gcsPath.endsWith('.html')) {
            // Buffer HTML content to inject our highly-converting dynamic CTA banner
            try {
                const [content] = await file.download();
                let html = content.toString('utf8');

                // Determine language based on GCS path
                const isEnglish = gcsPath.includes('-en.html') || gcsPath.includes('/en/');
                const ctaHtml = buildCtaHtml(isEnglish);

                // Inject CTA before closing body tag
                if (html.includes('</body>')) {
                    html = html.replace('</body>', ctaHtml + '</body>');
                } else {
                    html += ctaHtml;
                }

                return res.send(html);
            } catch (err) {
                console.error('[guideProxy] Error downloading and processing HTML:', err);
                if (!res.headersSent) {
                    res.status(500).send('Internal Server Error');
                }
            }
        } else {
            // Stream non-HTML static assets (images, CSS, JS) directly for maximum throughput
            file.createReadStream()
                .on('error', (err) => {
                    console.error('[guideProxy] Error streaming GCS file:', err);
                    if (!res.headersSent) {
                        res.status(500).send('Internal Server Error');
                    }
                })
                .pipe(res);
        }
    } catch (error) {
        console.error('[guideProxy] Error in guideProxy handler:', error);
        if (!res.headersSent) {
            res.status(500).send('Internal Server Error');
        }
    }
});

/**
 * Builds a highly-optimized, localized premium glassmorphic CTA banner to inject dynamically.
 */
function buildCtaHtml(isEnglish) {
    const title = isEnglish ? "💡 Practice with AI!" : "💡 学んだら、すぐに実践！";
    const desc = isEnglish 
        ? "Don't just read. Practice speaking this grammar with our interactive AI coach for free!" 
        : "この記事の表現を、Project EagleのAIコーチと無料でスピーキング練習してみませんか？";
    const PeLiveBadge = isEnglish ? "Live" : "リアルタイムAI";
    const btnText = isEnglish ? "Try AI Speaking 👉" : "今すぐAIスピーキングに挑戦 👉";
    const closeBtnText = "×";
    
    return `
<!-- Project Eagle Dynamic CTA Banner -->
<div id="pe-dynamic-cta-banner" style="
    position: fixed;
    bottom: 24px;
    left: 50%;
    transform: translateX(-50%) translateY(150px);
    width: 92%;
    max-width: 680px;
    background: rgba(22, 33, 62, 0.92);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 2px solid rgba(255, 215, 0, 0.25);
    border-radius: 20px;
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.5), inset 0 0 20px rgba(255, 215, 0, 0.05);
    padding: 16px 24px;
    box-sizing: border-box;
    z-index: 99999;
    display: flex;
    align-items: center;
    justify-content: space-between;
    transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.6s ease;
    opacity: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
">
    <div style="flex: 1; margin-right: 20px; text-align: left;">
        <h4 style="margin: 0 0 4px; font-size: 15px; font-weight: 900; color: #FFD700; display: flex; align-items: center;">
            ${title}
            <span style="
                display: inline-flex;
                align-items: center;
                gap: 4px;
                background: rgba(16, 185, 129, 0.15);
                color: #10B981;
                font-size: 10px;
                padding: 2px 6px;
                border-radius: 6px;
                margin-left: 8px;
                font-weight: 700;
                border: 1px solid rgba(16, 185, 129, 0.3);
            ">
                <span style="
                    display: inline-block;
                    width: 6px;
                    height: 6px;
                    background: #10B981;
                    border-radius: 50%;
                    animation: pePulse 1.5s infinite;
                "></span>
                ${PeLiveBadge}
            </span>
        </h4>
        <p style="margin: 0; font-size: 12.5px; color: #e2e8f0; line-height: 1.5; font-weight: 500;">
            ${desc}
        </p>
    </div>
    <div style="display: flex; align-items: center; gap: 12px;">
        <a href="https://soya-eagle-online.com?ref=seo_guide" style="
            display: inline-block;
            white-space: nowrap;
            padding: 10px 18px;
            background: linear-gradient(135deg, #FFD700, #FFA500);
            color: #16213e;
            text-decoration: none;
            border-radius: 12px;
            font-size: 13px;
            font-weight: 900;
            box-shadow: 0 6px 18px rgba(255, 165, 0, 0.3);
            transition: transform 0.2s ease, box-shadow 0.2s ease;
        " onmouseover="this.style.transform='scale(1.03)'; this.style.boxShadow='0 8px 22px rgba(255,165,0,0.45)'" 
           onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='0 6px 18px rgba(255, 165, 0, 0.3)'">
            ${btnText}
        </a>
        <button onclick="closePeBanner()" style="
            background: rgba(255, 255, 255, 0.1);
            border: none;
            color: #94a3b8;
            font-size: 18px;
            cursor: pointer;
            width: 26px;
            height: 26px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background 0.2s ease, color 0.2s ease;
            outline: none;
        " onmouseover="this.style.background='rgba(255, 255, 255, 0.2)'; this.style.color='#fff'"
           onmouseout="this.style.background='rgba(255, 255, 255, 0.1)'; this.style.color='#94a3b8'">
            ${closeBtnText}
        </button>
    </div>
</div>

<style>
@keyframes pePulse {
    0% { transform: scale(0.9); opacity: 0.6; }
    50% { transform: scale(1.1); opacity: 1; }
    100% { transform: scale(0.9); opacity: 0.6; }
}
</style>

<script>
    // Reveal banner with slide-up and fade-in animation after 2.5s delay (optimal reading time)
    setTimeout(function() {
        var banner = document.getElementById('pe-dynamic-cta-banner');
        if (banner && !localStorage.getItem('pe_cta_hidden')) {
            banner.style.transform = 'translateX(-50%) translateY(0)';
            banner.style.opacity = '1';
        }
    }, 2500);

    function closePeBanner() {
        var banner = document.getElementById('pe-dynamic-cta-banner');
        if (banner) {
            banner.style.transform = 'translateX(-50%) translateY(150px)';
            banner.style.opacity = '0';
            // Remember user preference to hide it permanently
            localStorage.setItem('pe_cta_hidden', 'true');
        }
    }
</script>
`;
}
