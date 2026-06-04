import { n5_syntax } from '../src/data/questions_n5_syntax.js';
import { n5_particles } from '../src/data/questions_n5_particles.js';
import { n4_syntax } from '../src/data/questions_n4_syntax.js';
import { n4_particles } from '../src/data/questions_n4_particles.js';
import { n3_grammar_v1 } from '../src/data/questions_n3_grammar_v1.js';
import { n3_grammar_v2 } from '../src/data/questions_n3_grammar_v2.js';
import { n2_grammar_distinction_v2 } from '../src/data/questions_n2_grammar_distinction_v2.js';
import { n1_grammar_dist_v2 } from '../src/data/questions_n1_grammar_dist_v2.js';

const ALL = [
  { level: 'n5', name: 'n5_syntax', data: n5_syntax },
  { level: 'n5', name: 'n5_particles', data: n5_particles },
  { level: 'n4', name: 'n4_syntax', data: n4_syntax },
  { level: 'n4', name: 'n4_particles', data: n4_particles },
  { level: 'n3', name: 'n3_grammar_v1', data: n3_grammar_v1 },
  { level: 'n3', name: 'n3_grammar_v2', data: n3_grammar_v2 },
  { level: 'n2', name: 'n2_grammar_distinction_v2', data: n2_grammar_distinction_v2 },
  { level: 'n1', name: 'n1_grammar_dist_v2', data: n1_grammar_dist_v2 }
];

let total = 0;
for (const group of ALL) {
  // We can generate pages for any question that has id and either baseGrammar OR correct answer (as grammar keyword)
  // Let's filter items that are valid for SEO (they have id, english, explanation)
  const validForSeo = group.data.filter(g => g && g.id && g.english && g.explanation);
  console.log(`${group.name} (Level: ${group.level}): Total ${group.data.length}, valid for SEO: ${validForSeo.length}`);
  if (validForSeo.length > 0) {
    const item = validForSeo[0];
    const key = item.baseGrammar || item.correct || (item.answers && item.answers[0]);
    console.log(`  Sample Key: "${key}", ID: "${item.id}"`);
  }
  total += validForSeo.length;
}

console.log(`\nGrand Total Valid Grammar Questions for SEO: ${total}`);
console.log(`Total Pages (Japanese + English): ${total * 2}`);
