import fs from 'fs';

function linkFollowups(basePath, followPath) {
    let baseStr = fs.readFileSync(basePath, 'utf8');
    let followStr = fs.readFileSync(followPath, 'utf8');

    // Get all followup IDs
    const followIds = [...followStr.matchAll(/id:\s*"([^"]+)"/g)].map(m => m[1]);
    
    // We want to find each base id in the base file, then find its block, and inject the followUpQuestionId into the FIRST distractor.
    // Base IDs usually look like: id: "n3_g1_021"
    const baseIds = [...baseStr.matchAll(/id:\s*"([^"]+)"/g)].map(m => m[1]);

    let modifiedContext = baseStr;

    for (let bid of baseIds) {
        // Find if this base has a followup
        // Often followup IDs are like "n3_g1_021_followup_xxxxx"
        const matchedFollowup = followIds.find(fid => fid.startsWith(bid + "_followup"));
        
        if (matchedFollowup) {
            // Check if baseStr already has "followUpQuestionId" near this block.
            // We can locate the block of this bid
            const blockRegex = new RegExp(`id:\\s*"${bid}"[\\s\\S]*?distractors:\\s*\\{\\s*"[^"]+":\\s*\\{`, 'g');
            modifiedContext = modifiedContext.replace(blockRegex, (match) => {
                // If it already has followUpQuestionId, skip
                if (match.includes("followUpQuestionId")) {
                    return match;
                }
                // Inject the followUpQuestionId at the start of the first distractor object
                return match + `\n                followUpQuestionId: "${matchedFollowup}",\n`;
            });
        }
    }

    fs.writeFileSync(basePath, modifiedContext, 'utf8');
    console.log('Linked followups for:', basePath);
}

linkFollowups('./frontend/src/data/questions_n3_grammar_v1.js', './frontend/src/data/questions_n3_grammar_v1_followup.js');
linkFollowups('./frontend/src/data/questions_n3_grammar_v2.js', './frontend/src/data/questions_n3_grammar_v2_followup.js');

