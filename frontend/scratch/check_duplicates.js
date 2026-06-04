import { SEO_VOCAB_EIKEN_GRADE5 } from '../src/data/eiken_seo/seo_vocab_eiken_grade5.js';
import { SEO_VOCAB_EIKEN_GRADE4 } from '../src/data/eiken_seo/seo_vocab_eiken_grade4.js';
import { SEO_VOCAB_EIKEN_GRADE3 } from '../src/data/eiken_seo/seo_vocab_eiken_grade3.js';
import { SEO_VOCAB_EIKEN_PRE2 } from '../src/data/eiken_seo/seo_vocab_eiken_pre2.js';
import { SEO_VOCAB_EIKEN_GRADE2 } from '../src/data/eiken_seo/seo_vocab_eiken_grade2.js';

import { SEO_VOCAB_TOEIC_LEVEL500 } from '../src/data/toeic_seo/seo_vocab_toeic_level500.js';
import { SEO_VOCAB_TOEIC_LEVEL600 } from '../src/data/toeic_seo/seo_vocab_toeic_level600.js';
import { SEO_VOCAB_TOEIC_LEVEL700 } from '../src/data/toeic_seo/seo_vocab_toeic_level700.js';
import { SEO_VOCAB_TOEIC_LEVEL800 } from '../src/data/toeic_seo/seo_vocab_toeic_level800.js';
import { SEO_VOCAB_TOEIC_LEVEL900 } from '../src/data/toeic_seo/seo_vocab_toeic_level900.js';

function analyze(name, sources) {
  const allKeys = [];
  const validKeys = [];
  const lowerValidKeys = new Set();

  for (const src of sources) {
    for (const [key, vocab] of Object.entries(src)) {
      allKeys.push(key);
      if (key.match(/^\d+$/) || !vocab || typeof vocab !== 'object' || !vocab.word) {
        continue;
      }
      validKeys.push(key);
      lowerValidKeys.add(key.toLowerCase());
    }
  }

  const uniqueValidKeys = new Set(validKeys);

  console.log(`=== ${name} ===`);
  console.log(`Total Keys (including invalid ones): ${allKeys.length}`);
  console.log(`Valid Keys (passing filter): ${validKeys.length}`);
  console.log(`Unique Valid Keys (JS Set): ${uniqueValidKeys.size}`);
  console.log(`Unique Valid Keys Lowercase (JS Set): ${lowerValidKeys.size}`);
}

analyze('EIKEN', [
  SEO_VOCAB_EIKEN_GRADE2,
  SEO_VOCAB_EIKEN_PRE2,
  SEO_VOCAB_EIKEN_GRADE3,
  SEO_VOCAB_EIKEN_GRADE4,
  SEO_VOCAB_EIKEN_GRADE5
]);

analyze('TOEIC', [
  SEO_VOCAB_TOEIC_LEVEL900,
  SEO_VOCAB_TOEIC_LEVEL800,
  SEO_VOCAB_TOEIC_LEVEL700,
  SEO_VOCAB_TOEIC_LEVEL600,
  SEO_VOCAB_TOEIC_LEVEL500
]);
