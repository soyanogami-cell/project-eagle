import fs from 'fs';

['frontend/src/data/questions_n3_syntax_1.js', 'frontend/src/data/questions_n3_syntax_2.js'].forEach(f => {
    let text = fs.readFileSync(f, 'utf8');
    
    // We want to find unclosed double quotes.
    // The pattern is: A line starting with space + "explanation": " [some text]
    // Followed by a newline.
    // Followed by another line ending with " or ",
    
    let lines = text.split('\n');
    for (let i = 0; i < lines.length - 1; i++) {
        let line = lines[i];
        let nextLine = lines[i+1];
        
        // If line has an odd number of double quotes, it's missing a closing quote.
        let numQuotes = (line.match(/"/g) || []).length;
        // In this file, escaped quotes \" don't exist.
        if (numQuotes % 2 !== 0) {
            // Unclosed string. It means the newline here should literally be \n.
            // Merge this line and next line with \n
            lines[i] = line + '\\n' + nextLine;
            lines.splice(i+1, 1);
            i--; // re-check if it spanned 3 lines
        }
    }
    
    fs.writeFileSync(f, lines.join('\n'), 'utf8');
    console.log(`Fixed ${f}`);
});
