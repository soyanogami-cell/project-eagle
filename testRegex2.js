const token = "感謝(かんしゃ)";
const kanjiMatch = token.match(/^([\u4e00-\u9faf\u3005]+)(?:\(([\u3040-\u309f]+)\))?$/) || token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
console.log(kanjiMatch);
