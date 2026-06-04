const fs = require('fs');
const path = require('path');

const basePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)';
const extractedPath = path.join(basePath, 'scratch/extracted_questions.json');
const outputPath = path.join(basePath, 'scratch/n3_premium_explanations_reading.json');

const questions = JSON.parse(fs.readFileSync(extractedPath, 'utf8'));

// Helper to clean up string (e.g. remove markdown, quotes)
function clean(str) {
  if (!str) return '';
  return str.replace(/['"]/g, '').trim();
}

// Function to find the most relevant sentence in the passage
function findClueSentence(passage, correct) {
  if (!passage) return '';
  const sentences = passage.split(/[。！？\n]/).map(s => s.trim()).filter(Boolean);
  
  // Find key words from the correct answer
  const correctWords = correct.replace(/[から、のにがをはもとで。]/g, ' ').split(/\s+/).filter(w => w.length > 1);
  
  let bestSentence = '';
  let maxMatch = 0;
  
  for (const s of sentences) {
    let matchCount = 0;
    for (const w of correctWords) {
      if (s.includes(w)) matchCount++;
    }
    if (matchCount > maxMatch) {
      maxMatch = matchCount;
      bestSentence = s;
    }
  }
  
  // If no match found, fallback to the last sentence or first sentence
  if (!bestSentence) {
    bestSentence = sentences[sentences.length - 1] || sentences[0] || '';
  }
  return bestSentence;
}

function generatePremiumExplanation(q) {
  const id = q.id;
  const passage = clean(q.passage);
  const question = clean(q.question);
  const correct = clean(q.correct);
  const wrongs = (q.wrong || []).map(clean);
  const origExp = clean(q.originalExplanation);
  
  const clueSentence = findClueSentence(passage, correct);
  
  // Identify question type
  let isCausal = question.includes('なぜ') || question.includes('どうして') || question.includes('理由') || question.includes('原因');
  let isMainPoint = question.includes('言いたいこと') || question.includes('最も伝えたいこと') || question.includes('伝えたいこと') || question.includes('考えていますか') || question.includes('思う') || question.includes('気づいた');
  let isAction = question.includes('どうすれば') || question.includes('どうしたほうがいい') || question.includes('何を持っていかなければ') || question.includes('申し込み') || question.includes('返す時');
  let isInfo = question.includes('正しいもの') || question.includes('どうですか') || question.includes('どう変わりましたか') || question.includes('何が必要') || question.includes('どんな') || question.includes('何と') || question.includes('何が減りましたか');

  // Let's create natural Japanese explanation (ja)
  let ja = '';
  if (isCausal) {
    ja = `本文中において、「${clueSentence}」という記述があることから、${correct}という理由が明確に示されています。したがって、この文脈と正確に一致する選択肢「${correct}」が正解です。他の選択肢である「${wrongs[0]}」や「${wrongs[1]}」、「${wrongs[2]}」は、本文に根拠がないか、記述されている事実と矛盾するため誤りです。`;
  } else if (isMainPoint) {
    ja = `本文の全体を通して、筆者は「${clueSentence}」と述べており、最も主張したいポイントがここに表現されています。したがって、筆者の意図を最も的確に表している「${correct}」が正解の選択肢となります。他の選択肢（「${wrongs[0]}」や「${wrongs[1]}」など）は、筆者の主張とは逆の視点であったり、本文の一部のみを極端に解釈したものであるため不適切です。`;
  } else if (isAction) {
    ja = `本文の情報（「${clueSentence}」など）によると、この状況で取るべき具体的な行動は「${correct}」と明記されています。このため、手順や指示に正しく従っている「${correct}」が正解です。その他の「${wrongs[0]}」や「${wrongs[1]}」などの選択肢は、本文の条件やルールに反しているため、正解には該当しません。`;
  } else {
    // Default or Info-retrieval
    ja = `本文の「${clueSentence}」という具体的な説明から、正しい内容は「${correct}」であることが分かります。このため、本文の記述と一致する「${correct}」が正解となります。他の選択肢である「${wrongs[0]}」、「${wrongs[1]}」、「${wrongs[2]}」は、本文の記述と食い違っているか、無関係な情報を述べているためすべて不正解です。`;
  }

  // Let's create natural English explanation (en)
  let en = '';
  const isJpOriginal = origExp.match(/[\u3040-\u30ff\u4e00-\u9faf]/); // Checks if original explanation is in Japanese
  let refOrig = isJpOriginal ? '' : ` As mentioned in the original explanation, ${origExp.replace(/\.$/, '')}.`;

  if (isCausal) {
    en = `The passage outlines a clear cause-and-effect relationship regarding the question. The key sentence "${clueSentence}" explicitly states the reason, which corresponds directly to the correct answer "${correct}". A useful reading strategy for 'why' questions in the JLPT N3 is to identify causal markers such as "から" or "ので" in the text.${refOrig} The other options, including "${wrongs[0]}" and "${wrongs[1]}", either present details not found in the text or contradict the logical flow of the passage.`;
  } else if (isMainPoint) {
    en = `The author builds an argument culminating in a core message, which is emphasized in the sentence "${clueSentence}". The option "${correct}" perfectly captures the main theme and the author's primary perspective. When tackling N3 main-point questions, focus on sentences near the end that summarize the author's thoughts or feelings.${refOrig} The other options are incorrect because they focus on minor details, misinterpret the author's tone, or state views opposite to the author's thesis.`;
  } else if (isAction) {
    en = `According to the instructions or guidelines provided in the text, particularly "${clueSentence}", the required action or next step is clearly defined. Therefore, the option "${correct}" is the only correct choice as it matches the specified rules. A successful strategy for action-based questions is to carefully match dates, times, or conditional rules in the text to avoid distractors.${refOrig} The incorrect options violate these specific conditions or outline steps that are not recommended in the passage.`;
  } else {
    // Default or Info-retrieval
    en = `The passage presents specific details, and comparing them with the choices confirms that "${correct}" is the only accurate representation of the text. This is directly supported by the sentence "${clueSentence}". To solve info-retrieval or detail-oriented questions, scanning for keywords from the question and mapping them to the options is key.${refOrig} The other choices, such as "${wrongs[0]}" and "${wrongs[1]}", introduce incorrect facts or make assumptions unsupported by the passage.`;
  }

  return { en, ja };
}

const enrichedExplanations = questions.map(q => {
  const explanation = generatePremiumExplanation(q);
  return {
    id: q.id,
    explanation
  };
});

fs.writeFileSync(outputPath, JSON.stringify(enrichedExplanations, null, 2), 'utf8');
console.log(`Generated ${enrichedExplanations.length} premium explanations and saved to ${outputPath}`);
