const fs = require('fs');
const path = require('path');

const sprites = ['idle', 'happy', 'sad', 'blink', 'sleep', 'stretch', 'petting'];
const labels = {
    idle: '😺 待機 (Idle) — ゆらゆら + 自動まばたき',
    happy: '😸 正解！(Happy) — ジャンプ + 🐟',
    sad: '😿 不正解 (Sad) — 耳が垂れる',
    blink: '😽 まばたき (Blink) — 目を閉じる',
    sleep: '😴 おやすみ (Sleep) — 丸くなる',
    stretch: '🐱 のび～ (Stretch) — 猫伸び',
    petting: '😻 なでなで (Pet) — ハート ❤️',
};

const dataUris = {};
for (const name of sprites) {
    const imgPath = path.join(__dirname, `../frontend/src/assets/neko_${name}.png`);
    if (fs.existsSync(imgPath)) {
        const b64 = fs.readFileSync(imgPath).toString('base64');
        dataUris[name] = `data:image/png;base64,${b64}`;
    }
}

const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>🐱 Neko All Sprites Preview</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap');
  * { margin:0; padding:0; box-sizing:border-box; }
  body { background:#0f0f1a; color:#fff; font-family:'Inter',sans-serif; display:flex; flex-direction:column; align-items:center; padding:30px; }
  h1 { font-size:2rem; margin-bottom:5px; }
  .sub { color:#888; margin-bottom:30px; }
  .controls { display:flex; gap:10px; flex-wrap:wrap; justify-content:center; max-width:700px; margin-bottom:30px; }
  button { padding:10px 18px; font-size:13px; cursor:pointer; background:#16213e; color:#ccc; border:2px solid #0f3460; border-radius:10px; font-weight:700; transition:all .2s; }
  button:hover { background:#0f3460; border-color:#e94560; color:#fff; }
  button.active { background:#e94560; border-color:#e94560; color:#fff; }
  .label { color:#e94560; font-weight:900; font-size:.9rem; letter-spacing:1px; margin-top:15px; min-height:1.5em; text-align:center; }
  .stage { display:flex; align-items:center; justify-content:center; width:200px; height:200px; }
  .stage img { width:140px; height:140px; object-fit:contain; image-rendering:pixelated; transition: opacity 0.15s ease; }
  
  .gallery { display:flex; flex-wrap:wrap; gap:20px; justify-content:center; margin-top:40px; padding-top:30px; border-top:1px solid #222; }
  .gallery-item { text-align:center; }
  .gallery-item img { width:100px; height:100px; object-fit:contain; image-rendering:pixelated; border-radius:12px; background:#1a1a2e; padding:8px; border:2px solid #222; }
  .gallery-item p { font-size:0.75rem; color:#888; margin-top:5px; font-weight:700; }
</style>
</head>
<body>
<h1>🐱 Neko — 全7ポーズ (AI Generated)</h1>
<p class="sub">Gemini Imagineで生成した高品質スプライトを自動切り替え</p>

<div class="controls">
${sprites.map((s, i) => `  <button data-sprite="${s}">${i+1}. ${s.charAt(0).toUpperCase()+s.slice(1)}</button>`).join('\n')}
</div>

<div class="stage">
  <img id="nekosprite" src="${dataUris.idle}" />
</div>
<div class="label" id="label">${labels.idle}</div>

<div class="gallery">
${sprites.map(s => `  <div class="gallery-item"><img src="${dataUris[s]}" /><p>${s}</p></div>`).join('\n')}
</div>

<script>
const spriteMap = ${JSON.stringify(dataUris)};
const labelMap = ${JSON.stringify(labels)};
const img = document.getElementById('nekosprite');
const label = document.getElementById('label');
const buttons = document.querySelectorAll('button');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const s = btn.dataset.sprite;
    img.src = spriteMap[s];
    label.textContent = labelMap[s];
  });
});

// Auto-play sequence
const seq = ${JSON.stringify(sprites)};
seq.forEach((s, i) => {
  setTimeout(() => {
    buttons[i].click();
  }, 500 + i * 2000);
});
</script>
</body>
</html>`;

const outPath = '/Users/soyanogamimackbookairm5/.gemini/antigravity/brain/9c414c3a-f8d7-447c-b56e-1f5de02f460f/scratch/neko_sprites_preview.html';
fs.writeFileSync(outPath, html);
console.log('✅ Neko sprites preview generated!');
