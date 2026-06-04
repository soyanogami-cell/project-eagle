const fs = require('fs');
const files = ['questions_n4_syntax.js', 'questions_n4_particles.js', 'questions_n4_reading.js'];
files.forEach(f => {
  const p = 'frontend/src/data/' + f;
  let c = fs.readFileSync(p, 'utf-8');
  // Match `\\'` and replace it with `\'`
  c = c.replace(/\\\\'/g, "\\'");
  fs.writeFileSync(p, c);
});
