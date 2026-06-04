const { onRequest } = require("firebase-functions/v2/https");
const { SitemapStream, streamToPromise } = require('sitemap');
const { Readable } = require('stream');
const admin = require('firebase-admin');

// Cache the sitemap in memory for 1 hour to reduce Firestore reads
let sitemapCache = null;
let lastCacheTime = 0;
const CACHE_DURATION_MS = 60 * 60 * 1000;

exports.generateSitemap = onRequest({ 
    region: "us-central1",
    invoker: "public",
    memory: "1GiB", // Increase memory to handle thousands of URLs
    serviceAccount: "soya-eagle-online@appspot.gserviceaccount.com"
}, async (req, res) => {
    // Basic caching to prevent overwhelming Firestore on rapid requests
    const now = Date.now();
    if (sitemapCache && (now - lastCacheTime < CACHE_DURATION_MS)) {
        res.header('Content-Type', 'application/xml');
        return res.send(sitemapCache);
    }

    try {
        const db = admin.firestore();
        const links = [];
        const baseUrl = 'https://soya-eagle-online.com';

        // 1. Static Pages
        links.push({ url: '/', changefreq: 'daily', priority: 1.0 });
        links.push({ url: '/app', changefreq: 'daily', priority: 0.9 });
        links.push({ url: '/about', changefreq: 'monthly', priority: 0.3 });
        links.push({ url: '/terms', changefreq: 'monthly', priority: 0.3 });
        links.push({ url: '/privacy', changefreq: 'monthly', priority: 0.3 });

        // 2. Guide & Syllabus Pages
        const guides = [
            'jlpt', 'toeic', 'kana', 'kana-en', 'jlpt-en', 'toeic-en', 
            'jlpt-n5-particles', 'jlpt-n5-particles-en',
            'jlpt-n5-conjugation', 'jlpt-n5-conjugation-en',
            'jlpt-n5-listening', 'jlpt-n5-listening-en',
            'jlpt-n5-grammar', 'jlpt-n5-grammar-en',
            'jlpt-n5-kanji', 'jlpt-n5-kanji-en',
            'jlpt-n5-vocab', 'jlpt-n5-vocab-en',
            'jlpt-n5-reading', 'jlpt-n5-reading-en',
            'jlpt-n5-numbers', 'jlpt-n5-numbers-en',
            'jlpt-n4-grammar', 'jlpt-n4-grammar-en',
            'jlpt-n4-keigo', 'jlpt-n4-keigo-en',
            'jlpt-n4-listening', 'jlpt-n4-listening-en',
            'jlpt-n4-kanji', 'jlpt-n4-kanji-en',
            'jlpt-n4-vocab', 'jlpt-n4-vocab-en',
            'jlpt-n4-reading', 'jlpt-n4-reading-en',
            'jlpt-n3-grammar', 'jlpt-n3-grammar-en',
            'jlpt-n3-reading', 'jlpt-n3-reading-en',
            'jlpt-n3-listening', 'jlpt-n3-listening-en',
            'jlpt-n3-kanji', 'jlpt-n3-kanji-en',
            'jlpt-n3-vocab', 'jlpt-n3-vocab-en',
            'jlpt-n2-grammar', 'jlpt-n2-grammar-en',
            'jlpt-n2-reading', 'jlpt-n2-reading-en',
            'jlpt-n2-listening', 'jlpt-n2-listening-en',
            'jlpt-n2-kanji', 'jlpt-n2-kanji-en',
            'jlpt-n2-vocab', 'jlpt-n2-vocab-en',
            'jlpt-n1-grammar', 'jlpt-n1-grammar-en',
            'jlpt-n1-reading', 'jlpt-n1-reading-en',
            'jlpt-n1-listening', 'jlpt-n1-listening-en',
            'jlpt-n1-kanji', 'jlpt-n1-kanji-en',
            'jlpt-n1-vocab', 'jlpt-n1-vocab-en',
            'jlpt-star-questions', 'jlpt-star-questions-en',
            'jlpt-text-grammar', 'jlpt-text-grammar-en',
            'jlpt-time-calculator', 'jlpt-time-calculator-en',
            'toeic-time-calculator', 'toeic-time-calculator-en',
            'jlpt-exam-tips', 'jlpt-exam-tips-en',
            'toeic-exam-tips', 'toeic-exam-tips-en',
            'jlpt-score-predictor', 'jlpt-score-predictor-en',
            'toeic-score-predictor', 'toeic-score-predictor-en',
            'jlpt-pressure-trainer', 'jlpt-pressure-trainer-en',
            'toeic-pressure-trainer', 'toeic-pressure-trainer-en',
            'jlpt-study-roadmap', 'jlpt-study-roadmap-en',
            'toeic-study-roadmap', 'toeic-study-roadmap-en',
            'toeic-part1', 'toeic-part1-en',
            'toeic-part2', 'toeic-part2-en',
            'toeic-part3', 'toeic-part3-en',
            'toeic-part4', 'toeic-part4-en',
            'toeic-part5', 'toeic-part5-en',
            'toeic-part6', 'toeic-part6-en',
            'toeic-part7', 'toeic-part7-en',
            'kana-hiragana', 'kana-hiragana-en',
            'kana-katakana', 'kana-katakana-en',
            'eiken', 'eiken-en',
            'eiken-grade5-vocab', 'eiken-grade5-vocab-en',
            'eiken-grade5-grammar', 'eiken-grade5-grammar-en',
            'eiken-grade5-listening', 'eiken-grade5-listening-en',
            'eiken-grade4-vocab', 'eiken-grade4-vocab-en',
            'eiken-grade4-grammar', 'eiken-grade4-grammar-en',
            'eiken-grade4-listening', 'eiken-grade4-listening-en',
            'eiken-grade3-vocab', 'eiken-grade3-vocab-en',
            'eiken-grade3-grammar', 'eiken-grade3-grammar-en',
            'eiken-grade3-reading', 'eiken-grade3-reading-en',
            'eiken-grade3-listening', 'eiken-grade3-listening-en',
            'eiken-gradepre2-vocab', 'eiken-gradepre2-vocab-en',
            'eiken-gradepre2-grammar', 'eiken-gradepre2-grammar-en',
            'eiken-gradepre2-reading', 'eiken-gradepre2-reading-en',
            'eiken-gradepre2-listening', 'eiken-gradepre2-listening-en',
            'eiken-grade2-vocab', 'eiken-grade2-vocab-en',
            'eiken-grade2-grammar', 'eiken-grade2-grammar-en',
            'eiken-grade2-reading', 'eiken-grade2-reading-en',
            'eiken-grade2-writing', 'eiken-grade2-writing-en',
            'eiken-grade2-listening', 'eiken-grade2-listening-en',
            'eiken-gradepre1-vocab', 'eiken-gradepre1-vocab-en',
            'eiken-gradepre1-grammar', 'eiken-gradepre1-grammar-en',
            'eiken-gradepre1-reading', 'eiken-gradepre1-reading-en',
            'eiken-gradepre1-listening', 'eiken-gradepre1-listening-en',
            'eiken-grade1-vocab', 'eiken-grade1-vocab-en',
            'eiken-grade1-grammar', 'eiken-grade1-grammar-en',
            'eiken-grade1-reading', 'eiken-grade1-reading-en',
            'eiken-grade1-listening', 'eiken-grade1-listening-en'
        ];
        guides.forEach(guide => {
            links.push({ url: `/guide/${guide}`, changefreq: 'weekly', priority: 0.8 });
        });

        // 3. Dynamic JLPT Vocab (Fetch from Firestore)
        const jlptSnap = await db.collection('seo_vocab_jlpt').get();
        jlptSnap.forEach(doc => {
            const word = doc.id;
            const jaUrl = `/guide/jlpt/vocab/${encodeURIComponent(word)}`;
            const enUrl = `/guide/jlpt/vocab/${encodeURIComponent(word)}-en`;

            // Japanese entry
            links.push({
                url: jaUrl,
                changefreq: 'monthly',
                priority: 0.6,
                links: [
                    { lang: 'ja', url: jaUrl },
                    { lang: 'en', url: enUrl },
                    { lang: 'x-default', url: jaUrl }
                ]
            });

            // English entry
            links.push({
                url: enUrl,
                changefreq: 'monthly',
                priority: 0.6,
                links: [
                    { lang: 'ja', url: jaUrl },
                    { lang: 'en', url: enUrl },
                    { lang: 'x-default', url: jaUrl }
                ]
            });
        });

        // 4. Dynamic TOEIC Vocab (Fetch from Firestore)
        const toeicSnap = await db.collection('seo_vocab_toeic').get();
        toeicSnap.forEach(doc => {
            links.push({ url: `/guide/toeic/vocab/${encodeURIComponent(doc.id)}`, changefreq: 'monthly', priority: 0.6 });
        });

        // 5. Dynamic Eiken Vocab (Fetch from Firestore)
        const eikenSnap = await db.collection('seo_vocab_eiken').get();
        eikenSnap.forEach(doc => {
            links.push({ url: `/guide/eiken/vocab/${encodeURIComponent(doc.id)}`, changefreq: 'monthly', priority: 0.6 });
        });

        // Generate the XML
        const stream = new SitemapStream({ 
            hostname: baseUrl,
            xmlns: {
                xhtml: true
            }
        });
        const xmlBuffer = await streamToPromise(Readable.from(links).pipe(stream));
        const xmlString = xmlBuffer.toString();

        // Update Cache
        sitemapCache = xmlString;
        lastCacheTime = now;

        res.header('Content-Type', 'application/xml');
        res.send(xmlString);
    } catch (error) {
        console.error('Error generating sitemap:', error);
        res.status(500).send('Error generating sitemap');
    }
});
