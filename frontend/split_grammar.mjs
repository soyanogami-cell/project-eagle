import fs from 'fs';
import path from 'path';

function splitFile(inFile, outFile, baseExportName, followUpExportName) {
    if (!fs.existsSync(inFile)) {
        console.log(`File not found: ${inFile}`);
        return;
    }
    
    let content = fs.readFileSync(inFile, 'utf8');
    let followUps = [];
    
    // Find followUpQuestion: {
    let startIndex;
    while ((startIndex = content.indexOf('followUpQuestion: {')) !== -1) {
        let braceCount = 0;
        let p = startIndex + 'followUpQuestion: '.length;
        let startObj = p;
        
        while (p < content.length) {
            if (content[p] === '{') braceCount++;
            else if (content[p] === '}') braceCount--;
            
            p++;
            
            if (braceCount === 0) {
                break;
            }
        }
        
        let endObj = p;
        let objStr = content.substring(startObj, endObj);
        
        // Extract the ID to create followUpQuestionId
        let idMatch = objStr.match(/id:\s*"([^"]+)"/);
        let id = idMatch ? idMatch[1] : `unknown_${Date.now()}`;
        
        followUps.push(objStr);
        
        // Replace in original content
        let before = content.substring(0, startIndex);
        let after = content.substring(endObj);
        
        // Check if there's a preceding comma or newline logic to clean up
        content = before + `followUpQuestionId: "${id}"` + after;
    }
    
    fs.writeFileSync(inFile, content, 'utf8');
    console.log(`Updated ${inFile}`);
    
    if (followUps.length > 0) {
        let outContent = `// ${outFile}
export const ${followUpExportName} = [
${followUps.map(f => '    ' + f.trim()).join(',\n\n')}
];
`;
        fs.writeFileSync(outFile, outContent, 'utf8');
        console.log(`Created ${outFile} with ${followUps.length} followups.`);
    } else {
        console.log(`No followups found in ${inFile}.`);
    }
}

splitFile('./src/data/questions_n3_grammar_v1.js', './src/data/questions_n3_grammar_v1_followup.js', 'n3_grammar_v1', 'n3_grammar_v1_followup');
splitFile('./src/data/questions_n3_grammar_v2.js', './src/data/questions_n3_grammar_v2_followup.js', 'n3_grammar_v2', 'n3_grammar_v2_followup');
