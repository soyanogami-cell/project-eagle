import fs from 'fs';
import readline from 'readline';

const logPath = '/Users/soyanogamimackbookairm5/.gemini/antigravity/brain/5f5413ce-ebb0-4195-8c5c-933b09a39292/.system_generated/logs/transcript.jsonl';
const targetLineNumber = 1260; // 1-indexed

async function main() {
    const fileStream = fs.createReadStream(logPath);
    const rl = readline.createInterface({
        input: fileStream,
        crlfDelay: Infinity
    });

    let currentLine = 0;
    for await (const line of rl) {
        currentLine++;
        if (currentLine === targetLineNumber) {
            console.log(`Found line ${targetLineNumber}. Parsing...`);
            try {
                const parsed = JSON.parse(line);
                console.log(`Source: ${parsed.source}, Type: ${parsed.type}`);
                
                // tool_calls から replace_file_content の arguments を探す
                if (parsed.tool_calls) {
                    for (const call of parsed.tool_calls) {
                        console.log(`Tool Name: ${call.name}`);
                        if (call.args && call.args.ReplacementContent) {
                            fs.writeFileSync('scratch/extracted_replacement.txt', call.args.ReplacementContent);
                            console.log('Saved ReplacementContent to scratch/extracted_replacement.txt');
                        } else {
                            // もし arguments が文字列でラップされている場合
                            const args = typeof call.args === 'string' ? JSON.parse(call.args) : call.args;
                            if (args.ReplacementContent) {
                                fs.writeFileSync('scratch/extracted_replacement.txt', args.ReplacementContent);
                                console.log('Saved ReplacementContent to scratch/extracted_replacement.txt');
                            } else {
                                console.log('ReplacementContent not found in args', Object.keys(args));
                            }
                        }
                    }
                } else {
                    console.log('No tool_calls on this line.');
                    // もし content に含まれている場合
                    if (parsed.content) {
                        fs.writeFileSync('scratch/extracted_content.txt', parsed.content);
                        console.log('Saved content to scratch/extracted_content.txt');
                    }
                }
            } catch (err) {
                console.error('Error parsing line:', err);
                // パースしきれないかもしれないので、生テキストをダンプ
                fs.writeFileSync('scratch/raw_line_1260.txt', line);
                console.log('Saved raw line to scratch/raw_line_1260.txt');
            }
            break;
        }
    }
}

main().catch(console.error);
