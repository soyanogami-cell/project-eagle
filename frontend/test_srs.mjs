import { calculateSRS, getMemoryHP } from './src/utils/srs.js';

function simulate(oldInterval, multiplier) {
    let rawNewInterval = calculateSRS(oldInterval).interval;
    let newInterval = rawNewInterval;
    if (multiplier < 1) {
        const recoveryMultiplier = Math.max(0.6, multiplier);
        newInterval = Math.max(oldInterval + 1, Math.round(oldInterval + (rawNewInterval - oldInterval) * recoveryMultiplier));
    }
    const hpOld = getMemoryHP(oldInterval);
    const hpNew = getMemoryHP(newInterval);
    console.log(`oldInt=${oldInterval}, rawNew=${rawNewInterval}, newInt=${newInterval} | hpOld=${hpOld}%, hpNew=${hpNew}%, diff=+${hpNew-hpOld}%`);
}

console.log("=== Multiplier 0.5 (Recovery 0.6) ===");
for (let i=0; i<=30; i++) {
    simulate(i, 0.5);
}
console.log("=== Multiplier 1.0 (Full Recovery) ===");
for (let i=0; i<=30; i++) {
    simulate(i, 1.0);
}
