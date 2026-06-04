const AudioContext = require('web-audio-api').AudioContext;
const ctx = new AudioContext();
const gain = ctx.createGain();
gain.gain.setValueAtTime(0, Math.max(0, ctx.currentTime - 0.01));
console.log("OK");
