import fs from 'fs';
import path from 'path';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Load .env
const envPath = path.join(process.cwd(), '.env');
const envStr = fs.readFileSync(envPath, 'utf8');
const lines = envStr.split('\n');
let apiKey = '';
for (const line of lines) {
    if (line.startsWith('GOOGLE_API_KEY=')) {
        apiKey = line.split('=')[1].trim();
    }
}

const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

const TOEIC_WORDS = [
    'accommodate', 'accordingly', 'accurately', 'address', 'adhere', 'alleviate', 'allocate', 'alternative', 'announce', 'anticipate', 
    'apologize', 'apparatus', 'apparently', 'applicant', 'appoint', 'appraisal', 'appreciate', 'appropriate', 'approval', 'approximately', 
    'assignment', 'attach', 'attend', 'authorization', 'available', 'awareness', 'beneficial', 'board', 'budget', 'candidate', 
    'capacity', 'catalog', 'catering', 'certification', 'collaborate', 'colleague', 'commence', 'commission', 'commute', 'comparable', 
    'compatible', 'compensation', 'compile', 'comply', 'comprehensive', 'compromise', 'conceal', 'conclude', 'conduct', 'confidential', 
    'confirm', 'consecutive', 'consensus', 'consequence', 'considerably', 'consistently', 'constraint', 'construct', 'consult', 'contractor', 
    'contribute', 'convention', 'convince', 'corporate', 'correspond', 'counterpart', 'crucial', 'currently', 'defective', 'deficit', 
    'delegate', 'delete', 'deliberately', 'demonstrate', 'departure', 'designate', 'determine', 'diagnose', 'directory', 'discrepancy', 
    'dispatch', 'display', 'disposal', 'dispute', 'disrupt', 'distribute', 'diversity', 'draft', 'duplicate', 'eligible', 
    'emphasize', 'encounter', 'endorse', 'enhance', 'enroll', 'ensure', 'enterprise', 'enthusiastic', 'entitle', 'evaluate', 
    'exceed', 'exceptional', 'exclusive', 'executive', 'exhibit', 'expand', 'expedite', 'expenditure', 'expertise', 'expiration', 
    'explicitly', 'facility', 'feasibility', 'feature', 'fluctuate', 'forecast', 'formerly', 'foster', 'foundation', 'franchise', 
    'frequently', 'fulfill', 'generate', 'guarantee', 'guidelines', 'headquarters', 'hesitation', 'hospitality', 'illustrate', 'implement', 
    'implication', 'implicitly', 'incentive', 'incorporate', 'incur', 'indicate', 'indispensable', 'individual', 'initial', 'initiative', 
    'innovation', 'inquiry', 'inspect', 'installation', 'institution', 'instruction', 'insurance', 'integrate', 'intend', 'interaction', 
    'interference', 'inventory', 'investigate', 'invoice', 'itinerary', 'justify', 'launch', 'lease', 'liability', 'logical', 
    'logistics', 'lucrative', 'machinery', 'maintenance', 'mandatory', 'manual', 'manufacturer', 'margin', 'merchandise', 'merger', 
    'modify', 'negotiate', 'notify', 'objective', 'obligation', 'observe', 'obsolete', 'obtain', 'occupation', 'occur', 
    'opponent', 'opportunity', 'oppose', 'optimistic', 'ordinance', 'orientation', 'outcome', 'outstanding', 'overall', 'overdue', 
    'overview', 'participant', 'peak', 'penalty', 'pending', 'perceive', 'permission', 'personnel', 'persuade', 'pertain', 
    'phase', 'portfolio', 'potential', 'precaution', 'preliminary', 'premise', 'prerequisite', 'prescription', 'preservation', 'primarily', 
    'priority', 'procedure', 'proceed', 'proficient', 'profit', 'prohibit', 'prominent', 'promote', 'proposal', 'prospective', 
    'protocol', 'qualify', 'quotation', 'rapidly', 'receipt', 'recognize', 'recommendation', 'recruit', 'reference', 'register', 
    'reimburse', 'relevant', 'reliable', 'relocate', 'reluctant', 'reminder', 'remit', 'renovation', 'representative', 'reputation', 
    'requirement', 'reserve', 'resident', 'resign', 'resolve', 'respective', 'respond', 'resume', 'retain', 'retrieve', 
    'revenue', 'revise', 'routine', 'sequence', 'significantly', 'specifically', 'specify', 'sponsor', 'strategy', 'submit', 
    'subscribe', 'subsequent', 'substantial', 'substitute', 'successive', 'sufficient', 'summarize', 'supervise', 'supplement', 'survey', 
    'tentative', 'terminate', 'unanimous', 'undergo', 'update', 'valid', 'vendor', 'verify', 'warranty', 'withdraw', 'yield'
]; // 231 words

const colors = ['#3498db', '#e74c3c', '#2ecc71', '#f1c40f', '#e67e22', '#9b59b6', '#34495e', '#1abc9c', '#d35400', '#27ae60'];

async function processBatch(wordBatch) {
    const prompt = `You are an expert TOEIC English teacher for Japanese students. Generate JSON data for the following TOEIC vocabulary words: ${wordBatch.join(', ')}
For each word, generate an object with this EXACT structure (output valid JSON ONLY, no markdown formatting, keys are the exact English words):

{
  "accommodate": {
    "word": "accommodate",
    "partOfSpeech": "verb (動詞)",
    "meaning": "収容する、要望に応える",
    "nuance": "TOEICでは「ホテルの宿泊」だけでなく、「（客の）要望や要求に応える」という意味でPart 7によく出題されます。",
    "synonyms": ["adjust to", "suit", "cater to"],
    "exampleEn": "The new conference room can accommodate up to 500 people.",
    "exampleJa": "新しい会議室は最大500人を収容できます。",
    "demoQuestions": [
      { 
        "question": "The hotel staff is trained to _______ special requests from guests.", 
        "choices": ["accommodate", "accommodating", "accommodates", "accommodation"], 
        "answers": ["accommodate"], 
        "explanation": { 
          "ja": "toの後は動詞の原形が続きます。「特別な要望に応える」という意味でaccommodateが正解です。", 
          "en": "Follow 'to' with the base form of the verb." 
        } 
      },
      { 
        "question": "We are happy to _______ your schedule changes.", 
        "choices": ["accommodate", "complain", "refuse", "ignore"], 
        "answers": ["accommodate"], 
        "explanation": { 
          "ja": "文脈的に「スケジュールの変更に応じる（対応する）」が自然です。", 
          "en": "Context requires a positive response to a schedule change." 
        } 
      }
    ],
    "color": "#3498db"
  }
}

Rules:
- The top level MUST be a single JSON object containing keys for each word in the requested batch.
- Provide EXACTLY 2 demoQuestions (Part 5 style) for each word.
- 'nuance' should be 1-2 sentences in Japanese explaining how it appears in the TOEIC test.
- Assign a random hex color from this list to the 'color' property: ${colors.join(', ')}
- OUTPUT PURE JSON. NO BACKTICKS. NO \`\`\`json. JUST THE { ... }
`;

    try {
        const result = await model.generateContent(prompt);
        let text = result.response.text().trim();
        if (text.startsWith('\`\`\`json')) {
            text = text.substring(7);
        }
        if (text.startsWith('\`\`\`')) {
            text = text.substring(3);
        }
        if (text.endsWith('\`\`\`')) {
            text = text.substring(0, text.length - 3);
        }
        return JSON.parse(text);
    } catch (e) {
        console.error("Failed to process batch", wordBatch, e);
        return null;
    }
}

async function run() {
    const BATCH_SIZE = 10;
    let allData = {};
    
    console.log(`Starting generation for ${TOEIC_WORDS.length} TOEIC words...`);
    
    for (let i = 0; i < TOEIC_WORDS.length; i += BATCH_SIZE) {
        const batch = TOEIC_WORDS.slice(i, i + BATCH_SIZE);
        console.log(`Processing batch ${Math.floor(i/BATCH_SIZE) + 1}/${Math.ceil(TOEIC_WORDS.length/BATCH_SIZE)}: ${batch[0]} ...`);
        
        const data = await processBatch(batch);
        if (data) {
            allData = { ...allData, ...data };
        }
        
        // Wait a bit to avoid rate limits
        await new Promise(r => setTimeout(r, 2000));
    }
    
    // Create new file
    const seoFilePath = path.join(process.cwd(), 'frontend', 'src', 'data', 'seo_toeic_vocab.js');
    let newContent = 'export const SEO_TOEIC_VOCAB = {\n';
    
    const keys = Object.keys(allData);
    for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        newContent += `  '${key}': ${JSON.stringify(allData[key], null, 4).replace(/\n/g, '\n  ')}${i < keys.length - 1 ? ',' : ''}\n`;
    }
    newContent += '};\n';
    
    // Write
    fs.writeFileSync(seoFilePath, newContent);
    console.log(`Successfully created seo_toeic_vocab.js with ${keys.length} words`);
    
    // Update sitemap
    const sitemapPath = path.join(process.cwd(), 'frontend', 'public', 'sitemap.xml');
    let sitemap = fs.readFileSync(sitemapPath, 'utf8');
    
    let sitemapAdditions = '';
    for (const key of keys) {
        sitemapAdditions += `  <url><loc>https://soya-eagle-online.com/guide/toeic/vocab/${key}</loc><changefreq>monthly</changefreq><priority>0.9</priority></url>\n`;
    }
    
    sitemap = sitemap.replace('</urlset>', sitemapAdditions + '</urlset>');
    fs.writeFileSync(sitemapPath, sitemap);
    console.log('Successfully updated sitemap.xml');
}

run();
