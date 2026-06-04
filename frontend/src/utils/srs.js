export const calculateSRS = (curInt = 0) => {
    const intervals = [1, 3, 7, 14, 30, 90];
    const nextIdx = intervals.findIndex(i => i > curInt);
    const days = nextIdx === -1 ? 180 : intervals[nextIdx];
    const d = new Date(); d.setDate(d.getDate() + days);
    return { nextReview: d.getTime(), interval: days };
};

export const getMemoryHP = (intervalDays, targetDays = 30, isGrammar = false) => {
    if (intervalDays <= 0) return 0;
    
    if (isGrammar) {
        // Idea 4: Grammar uses Cube Root curve. This gives a massive initial boost 
        // (e.g. interval=1/14 = 41%) to reward the initial "Aha!" logical understanding.
        const hp = Math.pow(intervalDays / targetDays, 1/3) * 100;
        return Math.min(100, Math.round(hp));
    }

    // Square root curve provides better mid-to-late visual pacing than Math.log for raw vocab
    const hp = (Math.sqrt(intervalDays) / Math.sqrt(targetDays)) * 100;
    return Math.min(100, Math.round(hp));
};
