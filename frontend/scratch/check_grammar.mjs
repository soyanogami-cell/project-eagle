import { n5_syntax } from '../src/data/questions_n5_syntax.js';
import { n5_particles } from '../src/data/questions_n5_particles.js';
import { n4_syntax } from '../src/data/questions_n4_syntax.js';
import { n4_particles } from '../src/data/questions_n4_particles.js';
import { n3_grammar_v1 } from '../src/data/questions_n3_grammar_v1.js';
import { n3_grammar_v2 } from '../src/data/questions_n3_grammar_v2.js';

const ALL = [
  { name: 'n5_syntax', data: n5_syntax },
  { name: 'n5_particles', data: n5_particles },
  { name: 'n4_syntax', data: n4_syntax },
  { name: 'n4_particles', data: n4_particles },
  { name: 'n3_grammar_v1', data: n3_grammar_v1 },
  { name: 'n3_grammar_v2', data: n3_grammar_v2 }
];

for (const group of ALL) {
  const withBase = group.data.filter(g => g && g.id && g.baseGrammar);
  console.log(`${group.name}: Total ${group.data.length}, with baseGrammar: ${withBase.length}`);
  if (withBase.length > 0) {
    console.log(`  Sample:`, withBase[0]);
  }
}
