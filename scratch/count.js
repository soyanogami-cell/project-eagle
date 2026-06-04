import { SEO_VOCAB_N5 } from '../frontend/src/data/jlpt_seo/seo_vocab_n5.js';
import { SEO_VOCAB_N4 } from '../frontend/src/data/jlpt_seo/seo_vocab_n4.js';
import { SEO_VOCAB_N3 } from '../frontend/src/data/jlpt_seo/seo_vocab_n3.js';
import { SEO_VOCAB_N2 } from '../frontend/src/data/jlpt_seo/seo_vocab_n2.js';
import { SEO_VOCAB_N1 } from '../frontend/src/data/jlpt_seo/seo_vocab_n1.js';

const allKeys = {};
const duplicates = [];

function checkKeys(obj, level) {
  for (const key of Object.keys(obj)) {
    if (allKeys[key]) {
      duplicates.push({ key, firstLevel: allKeys[key], currentLevel: level });
    } else {
      allKeys[key] = level;
    }
  }
}

checkKeys(SEO_VOCAB_N5, 'N5');
checkKeys(SEO_VOCAB_N4, 'N4');
checkKeys(SEO_VOCAB_N3, 'N3');
checkKeys(SEO_VOCAB_N2, 'N2');
checkKeys(SEO_VOCAB_N1, 'N1');

console.log('Total unique keys:', Object.keys(allKeys).length);
console.log('Total duplicates found:', duplicates.length);
if (duplicates.length > 0) {
  console.log('Sample duplicates:', duplicates.slice(0, 10));
}
