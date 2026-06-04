/**
 * TOEIC Reading Score Estimator
 * 
 * Estimates the user's TOEIC Reading score (5-495) based on:
 * - Current session accuracy
 * - Historical performance across levels (localStorage)
 * - Level-specific weighting
 * 
 * Only used when course === 'toeic_reading'
 */

// Score bands by level (based on official ETS score conversion tables)
const LEVEL_BANDS = {
    500: { floor: 100, ceiling: 250 },
    600: { floor: 200, ceiling: 330 },
    700: { floor: 280, ceiling: 390 },
    800: { floor: 350, ceiling: 440 },
    900: { floor: 400, ceiling: 495 },
};

// Extract level number from category string (e.g., "level_800_p5" → 800)
function extractLevel(category) {
    const m = category?.match(/level_(\d+)/);
    return m ? parseInt(m[1]) : null;
}

// Load historical TOEIC performance from localStorage
function loadHistory() {
    try {
        const raw = localStorage.getItem('toeic_score_history');
        return raw ? JSON.parse(raw) : {};
    } catch {
        return {};
    }
}

// Save updated performance to localStorage
function saveHistory(history) {
    try {
        localStorage.setItem('toeic_score_history', JSON.stringify(history));
    } catch { /* ignore */ }
}

/**
 * Update history with current session results and return estimated score
 * 
 * @param {string} category - e.g., "level_800_p5"
 * @param {Array} sessionHistory - array of { isCorrect: boolean }
 * @returns {{ estimatedScore: number, level: number, accuracy: number, trend: string, breakdown: object }}
 */
export function estimateToeicScore(category, sessionHistory) {
    const level = extractLevel(category);
    if (!level || !sessionHistory || sessionHistory.length === 0) return null;

    const correctCount = sessionHistory.filter(h => h.isCorrect).length;
    const accuracy = correctCount / sessionHistory.length;

    // Load & update history
    const history = loadHistory();
    if (!history[level]) {
        history[level] = { sessions: 0, totalCorrect: 0, totalQuestions: 0 };
    }
    history[level].sessions++;
    history[level].totalCorrect += correctCount;
    history[level].totalQuestions += sessionHistory.length;
    history[level].lastAccuracy = Math.round(accuracy * 100);
    history[level].lastDate = new Date().toISOString().slice(0, 10);
    saveHistory(history);

    // Calculate weighted score from ALL levels with data
    let weightedSum = 0;
    let weightTotal = 0;
    const breakdown = {};

    for (const [lvl, data] of Object.entries(history)) {
        const lvlNum = parseInt(lvl);
        const band = LEVEL_BANDS[lvlNum];
        if (!band || data.totalQuestions === 0) continue;

        const lvlAccuracy = data.totalCorrect / data.totalQuestions;
        // Map accuracy to score within this level's band
        const lvlScore = band.floor + (band.ceiling - band.floor) * Math.min(lvlAccuracy, 1.0);

        // Higher levels get more weight (reflects TOEIC's adaptive scoring logic)
        const weight = lvlNum / 500; // 500→1.0, 600→1.2, 700→1.4, 800→1.6, 900→1.8

        weightedSum += lvlScore * weight;
        weightTotal += weight;

        breakdown[lvlNum] = {
            accuracy: Math.round(lvlAccuracy * 100),
            sessions: data.sessions,
            estimatedBand: `${Math.round(band.floor)}-${Math.round(band.ceiling)}`,
            contribution: Math.round(lvlScore),
        };
    }

    const estimatedScore = weightTotal > 0 ? Math.round(weightedSum / weightTotal) : 0;

    // Clamp to valid range
    const clampedScore = Math.max(5, Math.min(495, estimatedScore));

    // Determine trend based on recent vs historical accuracy
    const levelData = history[level];
    let trend = 'stable';
    if (levelData.sessions > 1) {
        const historicalAccuracy = (levelData.totalCorrect - correctCount) / (levelData.totalQuestions - sessionHistory.length);
        if (accuracy > historicalAccuracy + 0.1) trend = 'up';
        else if (accuracy < historicalAccuracy - 0.1) trend = 'down';
    }

    return {
        estimatedScore: clampedScore,
        level,
        accuracy: Math.round(accuracy * 100),
        trend,
        breakdown,
        sessions: Object.values(history).reduce((s, d) => s + d.sessions, 0),
    };
}

/**
 * Get a motivational message based on score
 */
export function getScoreMessage(score) {
    if (score >= 450) return { emoji: '🦅', message: '圧倒的実力！900点超えの可能性大', color: '#FFD700' };
    if (score >= 400) return { emoji: '🦉', message: '素晴らしい！800点台の実力です', color: '#4ECDC4' };
    if (score >= 350) return { emoji: '🐥', message: '順調！700点台に到達しています', color: '#45B7D1' };
    if (score >= 280) return { emoji: '🐣', message: '成長中！600点台の実力です', color: '#96CEB4' };
    if (score >= 200) return { emoji: '🥚', message: '基礎固め中。500点台を目指そう', color: '#A8E6CF' };
    return { emoji: '📚', message: '始めたばかり。継続が力なり！', color: '#B8B8B8' };
}

/**
 * Get the grade label for a score range
 */
export function getScoreGrade(score) {
    if (score >= 455) return 'S';
    if (score >= 400) return 'A';
    if (score >= 350) return 'B';
    if (score >= 280) return 'C';
    if (score >= 200) return 'D';
    return 'E';
}

/**
 * Get current estimated score and historical analysis from saved history (without modifying it)
 * 
 * @returns {{ estimatedScore: number, breakdown: object, sessions: number, history: object }}
 */
export function getCurrentToeicEstimation() {
    const history = loadHistory();
    if (!history || Object.keys(history).length === 0) return null;

    let weightedSum = 0;
    let weightTotal = 0;
    const breakdown = {};
    let totalSessions = 0;

    for (const [lvl, data] of Object.entries(history)) {
        const lvlNum = parseInt(lvl);
        const band = LEVEL_BANDS[lvlNum];
        if (!band || data.totalQuestions === 0) continue;

        const lvlAccuracy = data.totalCorrect / data.totalQuestions;
        const lvlScore = band.floor + (band.ceiling - band.floor) * Math.min(lvlAccuracy, 1.0);
        const weight = lvlNum / 500; // 500->1.0, 600->1.2, 700->1.4, 800->1.6, 900->1.8

        weightedSum += lvlScore * weight;
        weightTotal += weight;
        totalSessions += data.sessions;

        breakdown[lvlNum] = {
            accuracy: Math.round(lvlAccuracy * 100),
            sessions: data.sessions,
            estimatedBand: `${Math.round(band.floor)}-${Math.round(band.ceiling)}`,
            contribution: Math.round(lvlScore),
            lastDate: data.lastDate,
        };
    }

    const estimatedScore = weightTotal > 0 ? Math.round(weightedSum / weightTotal) : 0;
    const clampedScore = Math.max(5, Math.min(495, estimatedScore));

    return {
        estimatedScore: clampedScore,
        breakdown,
        sessions: totalSessions,
        history,
    };
}

