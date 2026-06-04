require('dotenv').config({path: './frontend/.env'});
const key = process.env.REACT_APP_GEMINI_API_KEY;

async function check() {
    console.log("Checking v1beta...");
    let r1 = await fetch('https://generativelanguage.googleapis.com/v1beta/models?key=' + key);
    let d1 = await r1.json();
    if(d1.models) d1.models.filter(m => m.name.includes('audio') || m.name.includes('gemini-2.5') || m.name.includes('gemini-2.0')).forEach(m => console.log('v1beta: ' + m.name));
    else console.log("v1beta error:", d1);

    console.log("\nChecking v1alpha...");
    let r2 = await fetch('https://generativelanguage.googleapis.com/v1alpha/models?key=' + key);
    let d2 = await r2.json();
    if(d2.models) d2.models.filter(m => m.name.includes('audio') || m.name.includes('gemini-2.5') || m.name.includes('gemini-2.0')).forEach(m => console.log('v1alpha: ' + m.name));
    else console.log("v1alpha error:", d2);
}
check();
