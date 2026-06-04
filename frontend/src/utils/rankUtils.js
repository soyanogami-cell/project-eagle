export const getRankBadge = (xp) => {
    if (xp < 500) {
        return { emoji: "🥚", title: "タマゴ級 (Mystic Egg)", currentFloor: 0, nextThreshold: 500, className: "pixel-eagle" };
    } else if (xp < 2000) {
        return { emoji: "🐣", title: "ヒナ級 (Novice Chick)", currentFloor: 500, nextThreshold: 2000, className: "pixel-eagle" };
    } else if (xp < 5000) {
        return { emoji: "🦉", title: "フクロウ級 (Wise Owl)", currentFloor: 2000, nextThreshold: 5000, className: "pixel-eagle" };
    } else if (xp < 10000) {
        return { emoji: "🦅", title: "イーグル級 (Sky Eagle)", currentFloor: 5000, nextThreshold: 10000, className: "pixel-eagle" };
    } else {
        return { emoji: "🌌", title: "不死鳥級 (Cosmic Phoenix)", currentFloor: 10000, nextThreshold: 999999, className: "pixel-eagle" };
    }
};
