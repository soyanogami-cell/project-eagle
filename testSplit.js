const regex = /(\[[^\]]+\]\([^)]+\)|[\u4e00-\u9faf\u3005]+(?:\([\u3040-\u309f]+\))?|[\u30a0-\u30ffー]+|___+|(?:です|ます|ました|ません|でした|だ|じゃありません|ではありません|ください|ましょう|ませんか)(?=[。、！？!?]*$)|[。、！？!?\s\n]+|[\u3040-\u309f]+|[a-zA-Z0-9'’]+)/g;

function renderTokens(text) {
    const tokens = text.split(regex).filter(Boolean);
    console.log(tokens);
}
renderTokens("本当に[感謝](かんしゃ)[申](もう)し[上](あ)げます。");
