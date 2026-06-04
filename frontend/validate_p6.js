const fs = require('fs');
const content = fs.readFileSync('src/data/courses/toeic_reading/level_500.js', 'utf8');

// Regex matches the array export for part6_unit1
const p6match = content.match(/export const part6_unit1 = (\[[\s\S]*?\]);\n/);
if (p6match) {
    let p6data;
    try {
        eval('p6data = ' + p6match[1]);
        let errors = 0;
        p6data.forEach(q => {
            q.blanks.forEach(b => {
                if (!b.options.includes(b.correct)) {
                    console.error(`ERROR in ${q.id} ${b.id}: correct answer "${b.correct}" not found in options [${b.options.join(',')}]`);
                    errors++;
                }
            });
        });
        if (errors === 0) console.log('All correct answers match an option perfectly!');
    } catch (e) {
        console.error('Eval error', e);
    }
} else {
    console.log('Array not found.');
}
