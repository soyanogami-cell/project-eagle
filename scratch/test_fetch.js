async function run() {
    try {
        console.log("Fetching soya-eagle-online.com/guide/jlpt...");
        const res = await fetch('https://soya-eagle-online.com/guide/jlpt');
        console.log("Status:", res.status);
        console.log("Status Text:", res.statusText);
        console.log("Headers:", Object.fromEntries(res.headers.entries()));
        const text = await res.text();
        console.log("Length:", text.length);
        console.log("Preview:", text.slice(0, 300));
    } catch (e) {
        console.error("Error:", e);
    }
}

run();
