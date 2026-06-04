import { spawn } from 'child_process';

const TEST_RECIPIENT = 'nnno1999@gmail.com';
const SUBJECT = '🧪 [TEST APPLE MAIL HTML] Gorgeous Glassmorphic Verification';

const HTML_CONTENT = `<!DOCTYPE html>
<html>
<body style="background-color: #090d16; color: #cbd5e1; font-family: sans-serif; padding: 20px;">
  <div style="background: linear-gradient(135deg, #121b2d, #0b101b); border-radius: 20px; padding: 30px; border: 1px solid rgba(56, 189, 248, 0.2);">
    <h1 style="color: #ffffff; margin: 0 0 10px;">🦅 Soya Project Eagle</h1>
    <p style="color: #38bdf8; font-weight: bold; margin: 0 0 20px;">Apple Mail Direct HTML Automation Test</p>
    <div style="background: rgba(255,215,0,0.1); border-radius: 12px; padding: 15px; border: 1px solid rgba(255, 215, 0, 0.3);">
      <strong style="color: #ffd700;">✨ Hello Soya!</strong><br>
      This is a gorgeous glassmorphic HTML email sent directly from your macOS Mail app in the background.
    </div>
  </div>
</body>
</html>`;

function runAppleScript(scriptText) {
    return new Promise((resolve, reject) => {
        const proc = spawn('osascript', []);
        let stdout = '';
        let stderr = '';
        
        proc.stdout.on('data', data => stdout += data.toString());
        proc.stderr.on('data', data => stderr += data.toString());
        
        proc.on('close', code => {
            if (code === 0) {
                resolve(stdout.trim());
            } else {
                reject(new Error(stderr.trim()));
            }
        });
        
        proc.stdin.write(scriptText);
        proc.stdin.end();
    });
}

async function test() {
    console.log('🧪 Starting Apple Mail HTML Stdin AppleScript test...');
    
    const escapedSubject = SUBJECT.replace(/"/g, '\\"');
    const escapedRecipient = TEST_RECIPIENT.replace(/"/g, '\\"');
    // Escape backslashes first, then escape double quotes
    const escapedBody = HTML_CONTENT.replace(/\\/g, '\\\\').replace(/"/g, '\\"');

    const script = `
tell application "Mail"
    set theBody to "${escapedBody}"
    set theSubject to "${escapedSubject}"
    set theRecipient to "${escapedRecipient}"
    
    set newMessage to make new outgoing message with properties {subject:theSubject, visible:false}
    
    tell newMessage
        set html content to theBody
        make new to recipient at end of to recipients with properties {address:theRecipient}
        send
    end tell
end tell
`;

    try {
        const result = await runAppleScript(script);
        console.log('📡 AppleScript Execution Result:', result);
        console.log('🎉 Success! Check Mail.app Outbox/Sent folder.');
    } catch (err) {
        console.error('❌ AppleScript failed:', err.message);
    }
}

test();
