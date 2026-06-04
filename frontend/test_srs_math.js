const { calculateSRS, getMemoryHP } = require('./src/utils/srs');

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

for (let i=0; i<=30; i++) {
    simulate(i, 0.5);
    simulate(i, 1.0);
}
