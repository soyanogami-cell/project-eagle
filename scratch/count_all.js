import fs from 'fs';
import path from 'path';

import { SEO_VOCAB_N5 } from '../frontend/src/data/jlpt_seo/seo_vocab_n5.js';
import { SEO_VOCAB_N4 } from '../frontend/src/data/jlpt_seo/seo_vocab_n4.js';
import { SEO_VOCAB_N3 } from '../frontend/src/data/jlpt_seo/seo_vocab_n3.js';
import { SEO_VOCAB_N2 } from '../frontend/src/data/jlpt_seo/seo_vocab_n2.js';
import { SEO_VOCAB_N1 } from '../frontend/src/data/jlpt_seo/seo_vocab_n1.js';

import { SEO_VOCAB_EIKEN_GRADE5 } from '../frontend/src/data/eiken_seo/seo_vocab_eiken_grade5.js';
import { SEO_VOCAB_EIKEN_GRADE4 } from '../frontend/src/data/eiken_seo/seo_vocab_eiken_grade4.js';
import { SEO_VOCAB_EIKEN_GRADE3 } from '../frontend/src/data/eiken_seo/seo_vocab_eiken_grade3.js';
import { SEO_VOCAB_EIKEN_PRE2 } from '../frontend/src/data/eiken_seo/seo_vocab_eiken_pre2.js';
import { SEO_VOCAB_EIKEN_GRADE2 } from '../frontend/src/data/eiken_seo/seo_vocab_eiken_grade2.js';

import { SEO_VOCAB_TOEIC_LEVEL500 } from '../frontend/src/data/toeic_seo/seo_vocab_toeic_level500.js';
import { SEO_VOCAB_TOEIC_LEVEL600 } from '../frontend/src/data/toeic_seo/seo_vocab_toeic_level600.js';
import { SEO_VOCAB_TOEIC_LEVEL700 } from '../frontend/src/data/toeic_seo/seo_vocab_toeic_level700.js';
import { SEO_VOCAB_TOEIC_LEVEL800 } from '../frontend/src/data/toeic_seo/seo_vocab_toeic_level800.js';
import { SEO_VOCAB_TOEIC_LEVEL900 } from '../frontend/src/data/toeic_seo/seo_vocab_toeic_level900.js';

console.log('--- JLPT ---');
console.log('N5:', Object.keys(SEO_VOCAB_N5).length);
console.log('N4:', Object.keys(SEO_VOCAB_N4).length);
console.log('N3:', Object.keys(SEO_VOCAB_N3).length);
console.log('N2:', Object.keys(SEO_VOCAB_N2).length);
console.log('N1:', Object.keys(SEO_VOCAB_N1).length);

console.log('--- EIKEN ---');
console.log('Grade 5:', Object.keys(SEO_VOCAB_EIKEN_GRADE5).length);
console.log('Grade 4:', Object.keys(SEO_VOCAB_EIKEN_GRADE4).length);
console.log('Grade 3:', Object.keys(SEO_VOCAB_EIKEN_GRADE3).length);
console.log('Grade Pre-2:', Object.keys(SEO_VOCAB_EIKEN_PRE2).length);
console.log('Grade 2:', Object.keys(SEO_VOCAB_EIKEN_GRADE2).length);

console.log('--- TOEIC ---');
console.log('Level 500:', Object.keys(SEO_VOCAB_TOEIC_LEVEL500).length);
console.log('Level 600:', Object.keys(SEO_VOCAB_TOEIC_LEVEL600).length);
console.log('Level 700:', Object.keys(SEO_VOCAB_TOEIC_LEVEL700).length);
console.log('Level 800:', Object.keys(SEO_VOCAB_TOEIC_LEVEL800).length);
console.log('Level 900:', Object.keys(SEO_VOCAB_TOEIC_LEVEL900).length);
